// Build the CSVs in data/ from the WHO GHO files in archive/ (see scripts/fetch.mjs).
//   node scripts/build.mjs
//
// data/road-deaths-by-country.csv   estimated road traffic death rate per 100,000, by country and year (RS_198)
// data/road-deaths-aggregates.csv   the same for the world, WHO regions and World Bank income groups
// data/road-deaths-2021.csv         estimated number of road traffic deaths by country, 2021 (RS_196)
// Values are WHO's NumericValue, Low and High, unchanged. The build stops if a check fails.

import { readFileSync, writeFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const load = (f) => JSON.parse(gunzipSync(readFileSync(join(ROOT, "archive", f))).toString("utf8")).value;
const names = (f) => new Map(load(f).map((x) => [x.Code, x.Title]));
const country = names("dimension-COUNTRY.json.gz");
const region = names("dimension-REGION.json.gz");
const income = names("dimension-WORLDBANKINCOMEGROUP.json.gz");
const fail = (m) => { throw new Error(m); };

const rate = load("RS_198.json.gz");
const SEX = { SEX_BTSX: "", SEX_MLE: "_men", SEX_FMLE: "_women" };
const rows = new Map();
for (const x of rate) {
  if (x.IndicatorCode !== "RS_198") fail(`indicator ${x.IndicatorCode}`);
  if (!(x.Dim1 in SEX)) fail(`sex ${x.Dim1}`);
  if (typeof x.NumericValue !== "number" || x.NumericValue < 0 || x.NumericValue > 200) fail(`value ${JSON.stringify(x)}`);
  const k = `${x.SpatialDimType}|${x.SpatialDim}|${x.TimeDim}`;
  if (!rows.has(k)) rows.set(k, { type: x.SpatialDimType, code: x.SpatialDim, year: x.TimeDim, parent: x.ParentLocationCode ?? "" });
  const r = rows.get(k), s = SEX[x.Dim1];
  if (r[`rate${s}`] !== undefined) fail(`duplicate ${k} ${x.Dim1}`);
  r[`rate${s}`] = x.NumericValue;
  if (s === "") { r.rate_low = x.Low ?? ""; r.rate_high = x.High ?? ""; }
}
for (const [k, r] of rows) if (["rate", "rate_men", "rate_women"].some((c) => r[c] === undefined)) fail(`incomplete sex set ${k}`);

const esc = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const write = (file, objs) => {
  const cols = Object.keys(objs[0]);
  writeFileSync(join(ROOT, "data", file), [cols.join(","), ...objs.map((o) => cols.map((c) => esc(o[c] ?? "")).join(","))].join("\n") + "\n");
  console.log(`${file}: ${objs.length} rows`);
};
const byYear = (a, b) => a.name.localeCompare(b.name) || a.year - b.year;

const countries = [...rows.values()].filter((r) => r.type === "COUNTRY").map((r) => ({
  iso3: r.code, country: country.get(r.code) ?? fail(`no name for ${r.code}`), who_region: region.get(r.parent) ?? fail(`no region ${r.parent}`),
  year: r.year, deaths_per_100k: r.rate, deaths_per_100k_low: r.rate_low, deaths_per_100k_high: r.rate_high,
  deaths_per_100k_men: r.rate_men, deaths_per_100k_women: r.rate_women,
})).map((o) => ({ ...o, name: o.country })).sort(byYear).map(({ name, ...o }) => o);

const LEVEL = { GLOBAL: "world", REGION: "WHO region", WORLDBANKINCOMEGROUP: "World Bank income group" };
const ORDER = { GLOBAL: 0, REGION: 1, WORLDBANKINCOMEGROUP: 2 };
const aggs = [...rows.values()].filter((r) => r.type !== "COUNTRY")
  .sort((a, b) => ORDER[a.type] - ORDER[b.type] || a.code.localeCompare(b.code) || a.year - b.year)
  .map((r) => ({
    code: r.code, name: r.type === "GLOBAL" ? "World" : (region.get(r.code) ?? income.get(r.code) ?? fail(`no name ${r.code}`)),
    level: LEVEL[r.type], year: r.year, deaths_per_100k: r.rate, deaths_per_100k_low: r.rate_low, deaths_per_100k_high: r.rate_high,
    deaths_per_100k_men: r.rate_men, deaths_per_100k_women: r.rate_women,
  }));

const n2021 = load("RS_196.json.gz").map((x) => {
  if (x.IndicatorCode !== "RS_196" || x.SpatialDimType !== "COUNTRY" || x.TimeDim !== 2021) fail(`RS_196 shape ${JSON.stringify(x)}`);
  return { iso3: x.SpatialDim, country: country.get(x.SpatialDim) ?? fail(`no name ${x.SpatialDim}`), year: 2021, deaths: x.NumericValue, deaths_low: x.Low ?? "", deaths_high: x.High ?? "" };
}).sort((a, b) => b.deaths - a.deaths);

// Checks
const years = new Set(countries.map((r) => r.year));
if (years.size !== 24 || Math.min(...years) !== 2000 || Math.max(...years) !== 2023) fail(`years ${[...years]}`);
if (new Set(countries.map((r) => r.iso3)).size !== 185) fail("expected 185 countries");
if (countries.length !== 185 * 24) fail("expected a full country-year grid");
if (aggs.filter((r) => r.level === "world").length !== 24) fail("world rows");
if (aggs.filter((r) => r.level === "WHO region").length !== 6 * 24) fail("WHO region rows");
if (aggs.filter((r) => r.level === "World Bank income group").length !== 4 * 24) fail("income group rows");
if (n2021.length < 190 || new Set(n2021.map((r) => r.iso3)).size !== n2021.length) fail("2021 counts: too few or duplicate countries");
for (const r of n2021) if (!(r.deaths >= 0) || (r.deaths_low !== "" && !(r.deaths_low <= r.deaths && r.deaths <= r.deaths_high))) fail(`2021 count ${r.iso3}`);
const total = n2021.reduce((s, r) => s + r.deaths, 0);
if (total < 1.1e6 || total > 1.3e6) fail(`2021 deaths total ${total}`);
for (const r of [...countries, ...aggs]) if (r.deaths_per_100k_low !== "" && !(r.deaths_per_100k_low <= r.deaths_per_100k && r.deaths_per_100k <= r.deaths_per_100k_high)) fail(`bounds ${r.name ?? r.country} ${r.year}`);

write("road-deaths-by-country.csv", countries);
write("road-deaths-aggregates.csv", aggs);
write("road-deaths-2021.csv", n2021);
