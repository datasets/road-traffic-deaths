# Provenance

Retrieved 2026-12-12 by `scripts/fetch.mjs`. No key or login. Every request sends `User-Agent: datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`. Terms were read before the download (see Licence). The fetch script follows `github.com/datasets/obesity-tobacco-alcohol-by-country`.

## What was fetched

All from WHO's own Global Health Observatory (GHO) OData API, https://ghoapi.azureedge.net/api (the producer). Indicator codes found with `/api/Indicator` (name search "road"). Stored gzipped as `{"value": [...]}` with the columns `IndicatorCode, SpatialDimType, SpatialDim, ParentLocationCode, TimeDim, Dim1, NumericValue, Low, High, Comments, Date`.

| File here | Source | Notes |
|---|---|---|
| `RS_198.json.gz` | /api/RS_198 | Estimated road traffic death rate (per 100 000 population), 2000-2023, by sex (SEX_BTSX, SEX_MLE, SEX_FMLE), for 185 countries, 6 WHO regions, 4 World Bank income groups and the world; 14,112 rows; WHO's `Date` on every row is 2026-10-15. |
| `RS_196.json.gz` | /api/RS_196 | Estimated number of road traffic deaths, 2021, 195 countries (Global status report on road safety 2023; WHO `Date` 2024-04-15). |
| `dimension-*.json.gz` | /api/DIMENSION/<name>/DimensionValues | Names of countries, WHO regions and income groups. |
| `indicators.json.gz` | /api/Indicator (the two codes) | Indicator names. |
| `who-data-terms-and-conditions.html`, `who-copyright-licensing.html` | who.int pages | The terms, for provenance. Checked for embedded keys or tokens: none found. |
| `who-data-terms.txt` | extracted from the terms page | Copied from obesity-tobacco-alcohol-by-country (extracted 2026-12-04); the terms page fetched today is archived beside it. |

`sources.json` records each URL, size, sha256 and retrieval date.

## Choices

- RS_198 is the SDG 3.6.1 death rate. The age-standardised series (`SDGROADAGE`) and the alcohol-related series were left out.
- Values are WHO's `NumericValue`, `Low` and `High`, unchanged.
- RS_196 (counts) exists only for 2021 in the API; it is kept as its own table and not combined with the rates.

## What the build does

`scripts/build.mjs` writes the three CSVs. Checks (the build stops if any fails): indicator codes and sex codes as expected; every rate between 0 and 200; each place-year has all three sex values exactly once; 185 countries x 24 years (2000-2023) with no gaps; 24 world rows; every code has a name; the 2021 country deaths sum to 1.1-1.3 million; every rate inside its own uncertainty range.

## Licence

WHO Data Policy, Terms and conditions for datasets (full text in `who-data-terms.txt`): use "for public health purposes", attribution to WHO and the countries, only minimal alteration, no sale, no use with the promotion of a commercial enterprise, no implied endorsement. Not an open licence; Rufus OKed semi-closed sources such as WHO on 2026-12-04 (Factory `raw/2026-12-04-closed-sources-ok.md`); same terms as obesity-tobacco-alcohol-by-country.
