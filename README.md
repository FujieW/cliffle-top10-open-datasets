# Cliffle Top-10 Open Datasets & Fuzzy Matcher (CC BY-SA 4.0 · JSON Schema)

Open-source JSON schema, editorial verification standard, curated CC BY-SA 4.0 Wikipedia Top-10 trivia sample datasets, and a zero-dependency JavaScript fuzzy answer matcher for **Top-10 "cliff" risk-and-trivia games**.

This specification and dataset pipeline powers the free, browser-based practice game at **[Cliffle Unlimited](https://cliffleunlimited.com/)** (100+ verified Top-10 lists, zero ads on the game board, no account required):

- **Endless & 7-List Classic Runs**: [Cliffle Unlimited](https://cliffleunlimited.com/) — play infinite rounds with 1 Scout check per list, near-miss `#11–#12` callouts, and daily leaderboards
- **High-Stakes Timed Variant**: [Cliffle Hard Mode](https://cliffleunlimited.com/hard-mode) — 30-second shot clock, no Scout lifeline, `#1–#5` score `0` pts, `#6–#9` score `6–9` pts, and `#10` earns `15` pts
- **Full 100-List Directory**: [Cliffle Archive](https://cliffleunlimited.com/archive) — filterable catalog across Geography (25), Sports (20), History (20), Pop Culture (20), and Science (15)
- **Rules & Edge Strategy**: [How to Play Cliffle](https://cliffleunlimited.com/how-to-play) — scoring thresholds, Scout timing, and cliff-edge decision strategy
- **Related Daily Trivia**: [Games Like Cliffle](https://cliffleunlimited.com/games-like-cliffle) & [Hooked Unlimited](https://cliffleunlimited.com/hooked-unlimited) (free 3-clue ocean trivia game)
- **Full Revision Log**: [Source Directory & Editorial Method](https://cliffleunlimited.com/about#sources)

> **Independence Notice**: Cliffle Unlimited (`cliffleunlimited.com`) and this open dataset repository are independent, fan-made projects inspired by the Top-10 cliff trivia mechanic. They are not affiliated with or endorsed by `cliffle.net`.

---

## Repository Structure

```text
cliffle-top10-open-datasets/
├── datasets/
│   └── sample-top10-lists.json      # 8 verified CC BY-SA 4.0 sample lists (Geography & Science)
├── schema/
│   └── top10-list.schema.json       # JSON Schema (Draft 2020-12) for Top-10 cliff trivia lists
├── examples/
│   ├── fuzzy-matcher.js             # Zero-dependency alias + Levenshtein matcher & cliff scorer
│   └── validate-dataset.mjs         # Node.js integrity validator & smoke tests
└── LICENSE                          # Dual license: MIT (code) + CC BY-SA 4.0 (datasets)
```

---

## 1. The Top-10 Cliff Mechanic & Scoring Spec

In a Top-10 cliff trivia quiz, each prompt defines an **objective, measurable ranking** (population, land area, atomic number, Olympic medals, box office, etc.):

| Guess Rank | Classic / Endless Mode | [Cliffle Hard Mode](https://cliffleunlimited.com/hard-mode) | Outcome |
| :---: | :---: | :---: | :--- |
| `#1` – `#5` | `1` – `5` pts | **`0` pts** (Too safe) | Safe on classic; penalized in Hard Mode |
| `#6` – `#9` | `6` – `9` pts | `6` – `9` pts | High-value cliff zone |
| **`#10`** | **`10` pts** | **`15` pts** (Edge bonus) | Perfect cliff-edge score |
| `#11` – `#12` | `0` pts | `0` pts | **Near-Miss Fall** (reveals exact `#11`/`#12` value) |
| `#13+` / Unlisted | `0` pts | `0` pts | Fell off the cliff |

---

## 2. Dataset Editorial Standards

Every list published in the [Cliffle Archive](https://cliffleunlimited.com/archive) must satisfy five verification rules before shipping:

1. **Measurable, non-subjective metrics only** — No subjective polls ("best movies of all time"). Every ranking has an explicit unit (`metric_label`) and cutoff date.
2. **Fixed Wikipedia revision pinning** — Each list stores `source_name`, `source_url`, `source_revision` (exact Wikipedia `oldid`), `license` (`CC BY-SA 4.0`), and `verified_date`.
3. **Complete alias coverage** — Every ranked item includes normalized common names, official names, abbreviations, and accented spellings in `aliases` (e.g., `["US", "USA", "United States of America", "America"]`).
4. **Near-miss `#11–#12` entries** — Storing positions `#11` and `#12` allows the UI to tell players when they fell off the cliff by a single spot (for example, guessing *Ethiopia* `#11` on world population right below *Mexico* `#10`).
5. **Deterministic client-side evaluation** — All normalization, alias checks, and typo tolerance run locally in the browser with zero backend latency.

---

## 3. Sample Verified Lists Included (`datasets/sample-top10-lists.json`)

The sample bundle includes **8 complete, revision-pinned lists** across Geography and Science. You can inspect the raw JSON locally or play the live standalone quiz pages below:

| ID | Category | List Title | Metric | Difficulty | Live Playable Quiz |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `geo-001` | Geography | Most Populous Countries in the World | Population · July 2023 | Easy | [Play `geo-001`](https://cliffleunlimited.com/list/most-populous-countries) |
| `geo-006` | Geography | Largest Countries by Land Area | Land area (km²) | Easy | [Play `geo-006`](https://cliffleunlimited.com/list/largest-countries-by-land-area) |
| `geo-010` | Geography | Largest U.S. States by Area | Total area (sq mi / km²) | Easy | [Play `geo-010`](https://cliffleunlimited.com/list/largest-us-states-by-area) |
| `geo-011` | Geography | Most Populous U.S. States | Population · U.S. Census | Easy | [Play `geo-011`](https://cliffleunlimited.com/list/most-populous-us-states) |
| `sci-001` | Science | Elements with the Lowest Atomic Numbers | Atomic number (Z) | Easy | [Browse Science Archive](https://cliffleunlimited.com/archive) |
| `sci-003` | Science | Densest Elements (Hydrogen to Uranium) | Density (g/cm³) | Medium | [Browse Science Archive](https://cliffleunlimited.com/archive) |
| `sci-006` | Science | Most Abundant Elements in Earth's Crust | Mass fraction (ppm / %) | Medium | [Browse Science Archive](https://cliffleunlimited.com/archive) |
| `sci-007` | Science | Largest Solar System Bodies by Radius | Mean radius (km) | Easy | [Play `sci-007`](https://cliffleunlimited.com/list/largest-solar-system-bodies) |

Additional featured standalone pages live on the site include [Highest Mountains on Earth](https://cliffleunlimited.com/list/highest-mountains-on-earth), [First U.S. Presidents](https://cliffleunlimited.com/list/first-us-presidents), [First People in Space](https://cliffleunlimited.com/list/first-people-in-space), [Paris 2024 Olympics Medal Table](https://cliffleunlimited.com/list/paris-2024-olympics-medal-table), [2022 FIFA World Cup Standings](https://cliffleunlimited.com/list/2022-fifa-world-cup-standings), [Best-Selling Nintendo Switch Games](https://cliffleunlimited.com/list/best-selling-nintendo-switch-games), and [Billboard Year-End Hot 100 (2024)](https://cliffleunlimited.com/list/billboard-year-end-hot-100-2024).

---

## 4. Quick Start & Validation (Node.js 18+)

Zero npm dependencies required. Run the schema validator and fuzzy-matcher smoke tests directly:

```bash
node examples/validate-dataset.mjs
```

Expected output:

```text
[OK] Validated 8 sample Top-10 lists and 5 fuzzy-matcher tests.
```

### Using the Fuzzy Matcher in Your Own Trivia Project

```js
import { evaluateCliffGuess } from './examples/fuzzy-matcher.js';

// Handles diacritics ("México"), aliases ("USA"), and minor typos
const classicResult = evaluateCliffGuess(geo001, 'México', 'classic');
// -> { status: 'scored', points: 10, matched: { rank: 10, name: 'Mexico', ... } }

const hardResult = evaluateCliffGuess(geo001, 'USA', 'hard');
// -> { status: 'too_safe', points: 0, matched: { rank: 3, name: 'United States', ... } }

const nearMiss = evaluateCliffGuess(geo001, 'Ethiopia', 'classic');
// -> { status: 'near_miss', points: 0, matched: { rank: 11, name: 'Ethiopia', ... } }
```

---

## 5. Contributing Corrections or New Top-10 Lists

Data changes over time (new census releases, new box office records, updated sports records). If you spot an outdated rank or want to propose a verifiable Top-10 table:

1. Ensure the source is an English Wikipedia table (CC BY-SA 4.0) or public-domain dataset (CC0) with a fixed revision ID.
2. Include all 10 ranked items plus `#11` and `#12` in `near_misses` along with common aliases.
3. Run `node examples/validate-dataset.mjs` and open a Pull Request or Issue.

---

## License

- **Code, Schema & Scripts** (`examples/`, `schema/`): [MIT License](./LICENSE)
- **Curated Top-10 Trivia Datasets** (`datasets/`): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), adapted from English Wikipedia with per-list revision attribution.
