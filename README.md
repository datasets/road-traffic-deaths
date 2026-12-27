About 1.2 million people died on the world's roads in 2021, by the World Health Organization's estimate: one death every 27 seconds. This dataset gives WHO's estimated road traffic death rate for 185 countries from 2000 to 2023, for men and women, with the world, WHO's six regions and the World Bank income groups, plus WHO's estimated number of deaths by country for 2021.

## What stands out

- **The world rate fell by a fifth; Europe's by more than half.** Road deaths per 100,000 people fell from 19.3 in 2000 to 15.2 in 2023 worldwide. Europe went from 15.5 to 6.5, Africa from 26.3 to 19.3, and the Americas from 15.9 to 15.3, after a dip to 12.8 in 2020 that has since been undone. The world rate has also crept up since 2020, when it was 14.2.
- **Where you live changes the odds enormously.** In 2023 the lowest rates were in the Maldives (0.9 deaths per 100,000), Singapore (1.4) and Norway (2.0); the UK had 2.5 and Japan 2.7. WHO's highest estimates are for North Korea (54), Haiti (42), Ghana (37), Nepal and Micronesia (36 each) and Kenya (35). Low-income countries average 22.5, high-income ones 8.7.
- **A few countries cut their death rate by four fifths or more:** Brunei, the United Arab Emirates, Mauritania, Iceland and Singapore. 65 of the 185 countries at least halved their rate between 2000 and 2023. Japan fell from 12.6 to 2.7, South Korea from 25.9 to 5.9 and Russia from 30.5 to 8.1. In 36 countries the rate rose, including Kenya (23 to 35), Bangladesh (12 to 20) and Paraguay (9 to 21).
- **Men are three times as likely to die.** Worldwide 22.8 men and 7.4 women per 100,000 died on the roads in 2023.
- **China and India account for two in five deaths.** WHO estimates 248,000 road deaths in China and 206,000 in India in 2021, out of 1.16 million.

## Data

- `data/road-deaths-by-country.csv`: one row per country and year, 185 countries x 24 years (2000 to 2023) = 4,440 rows. The death rate per 100,000 people with WHO's uncertainty range, and the rate for men and for women.
- `data/road-deaths-aggregates.csv`: the same for the world, the six WHO regions and four World Bank income groups (264 rows). `level` says which; do not add levels together.
- `data/road-deaths-2021.csv`: WHO's estimated number of road deaths in 195 countries in 2021, with the uncertainty range.

## Caveats

- **These are WHO's modelled estimates, not police counts.** WHO builds them from death registration where it is good, adjusted for under-reporting, and models the rest; its definition, based on the cause of death, has no time limit, while police counts usually take deaths within 30 days of the crash. The rates have wide ranges in some countries (`deaths_per_100k_low` and `_high`), and for a few they disagree with national figures: WHO puts the US at 18.4 per 100,000 in 2023, while the US road-safety agency NHTSA counted 40,901 deaths within 30 days, 12.2 per 100,000. The gap comes from different definitions and methods; for a single country's trend, national sources are usually the better guide.
- **The two series come from different WHO releases.** The rates (indicator RS_198) were last updated by WHO in October 2026; the 2021 death counts (RS_196) come from the Global status report on road safety 2023 and do not match the rates exactly.

## Source and licence

World Health Organization, Global Health Observatory (GHO), via the GHO OData API, retrieved 12 December 2026: indicators `RS_198` (estimated road traffic death rate per 100,000 population) and `RS_196` (estimated number of road traffic deaths). See `archive/PROVENANCE.md`.

Terms: WHO's [Data Policy, Terms and conditions](https://www.who.int/about/policies/publishing/data-policy/terms-and-conditions) for datasets. They allow use of the data "for public health purposes", require attribution, allow only minimal alteration of tables and figures (anything more needs WHO's prior written authorization), and do not allow sale or transfer to third parties outside that use, use "in conjunction with the promotion of a commercial enterprise", or implying WHO endorsement. The full text is in `archive/who-data-terms.txt`. This is not an open licence: check the terms before reuse, and ask WHO for permission for uses they do not cover. This is DataHub's reshaping of WHO data, not a WHO product, and WHO does not endorse it.

Please cite: WHO, Global Health Observatory: estimated road traffic death rate (RS_198) and estimated number of road traffic deaths (RS_196), accessed 12 December 2026, with thanks to the countries that provided the underlying data.

## Upkeep

Frozen snapshot of WHO's data retrieved on 12 December 2026. `scripts/fetch.mjs` downloads it again and `scripts/build.mjs` rebuilds the three CSVs with checks.
