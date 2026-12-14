# Verified Wikipedia Datasets & Sources

All 100 launch lists in the **[Cliffle Archive](https://cliffleunlimited.com/archive)** are adapted from English Wikipedia tables under **CC BY-SA 4.0**, with each list pinned to a fixed revision ID (`source_revision`) and verification date (`verified_date`).

For the full sitewide attribution table, visit [About Cliffle Unlimited — Sources & Editorial Method](https://cliffleunlimited.com/about#sources).

---

## Category Breakdown (100 Launch Lists)

| Category | Count | Example Live Quiz Pages |
| :--- | :---: | :--- |
| **Geography** | 25 | [Most Populous Countries](https://cliffleunlimited.com/list/most-populous-countries) · [Largest Countries by Land Area](https://cliffleunlimited.com/list/largest-countries-by-land-area) · [Largest U.S. States by Area](https://cliffleunlimited.com/list/largest-us-states-by-area) · [Most Populous U.S. States](https://cliffleunlimited.com/list/most-populous-us-states) · [Highest Mountains on Earth](https://cliffleunlimited.com/list/highest-mountains-on-earth) |
| **Sports** | 20 | [Paris 2024 Olympics Medal Table](https://cliffleunlimited.com/list/paris-2024-olympics-medal-table) · [2022 FIFA World Cup Standings](https://cliffleunlimited.com/list/2022-fifa-world-cup-standings) |
| **History** | 20 | [First U.S. Presidents](https://cliffleunlimited.com/list/first-us-presidents) · [First People in Space](https://cliffleunlimited.com/list/first-people-in-space) |
| **Pop Culture** | 20 | [Best-Selling Nintendo Switch Games](https://cliffleunlimited.com/list/best-selling-nintendo-switch-games) · [Billboard Year-End Hot 100 (2024)](https://cliffleunlimited.com/list/billboard-year-end-hot-100-2024) |
| **Science** | 15 | [Largest Solar System Bodies](https://cliffleunlimited.com/list/largest-solar-system-bodies) |

---

## Why We Store Near-Misses (`#11` and `#12`)

Standard trivia datasets discard everything past `#10`. In cliff trivia, however, `#11` and `#12` are the most emotionally memorable guesses a player can make. Storing `near_misses` in `schema/top10-list.schema.json` lets the client immediately display the exact rank and measured figure whenever a player falls one spot past the cliff.

## Sample Dataset & Automated Validation

The GitHub repository [`FujieW/cliffle-top10-open-datasets`](https://github.com/FujieW/cliffle-top10-open-datasets) ships 8 complete revision-pinned sample lists (`datasets/sample-top10-lists.json`) and a zero-dependency Node.js validator (`examples/validate-dataset.mjs`) that enforces:

- Exact sequential ranks `1..10`
- Non-empty `aliases` arrays for every item
- At least one `#11+` `near_misses` record
- Valid `https://` `source_url` and `license` fields
