# Fact check: road-traffic-deaths

Claims to check: the README lede, "What stands out" and caveats, the `description` and the view (title, description, labels), and the quoted terms against `archive/who-data-terms.txt`.

Rebuild from the archive: `node scripts/build.mjs` (must leave `data/` unchanged). Recompute the numbers yourself from the CSVs.

Independent cross-check from the archive: in `archive/RS_198.json.gz`, SpatialDim GLOBAL, Dim1 SEX_BTSX gives 19.3 (2000) and 15.2 (2023); EUR 15.5 and 6.5; NOR 2023 2.0. In `RS_196.json.gz`, CHN 248,099 and IND 205,894. Live: https://www.who.int/data/gho/data/indicators/indicator-details/GHO/estimated-road-traffic-death-rate-(per-100-000-population)

Claims not in the data: NHTSA's count of about 41,000 US road deaths in 2023 (NHTSA, Traffic Safety Facts, 2023 data: 40,901 deaths); WHO's 30-day definition and adjustment method.
