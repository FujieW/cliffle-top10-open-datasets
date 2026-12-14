# Fuzzy Answer Matching & Related Daily Games

A major pain point in browser trivia games is losing a streak to punctuation, accents, or official vs. colloquial country names. The zero-dependency matcher in `examples/fuzzy-matcher.js` powers client-side answer verification on **[Cliffle Unlimited](https://cliffleunlimited.com/)**.

---

## Normalization & Typo Tolerance Pipeline

1. **Unicode NFD Diacritic Stripping**: `"México"` and `"Türkiye"` normalize cleanly to `"mexico"` and `"turkiye"`.
2. **Leading Article & Punctuation Cleanup**: Removes leading `"the "` and strips non-alphanumeric characters.
3. **Curated Alias Lookup**: Checks both primary display names and `aliases` (e.g., `"US"`, `"USA"`, `"America"`, `"United States of America"`).
4. **Bounded Levenshtein Fallback**: Accepts edit distance `<= 1` for 4–6 character answers and `<= 2` for `>= 7` character answers so minor keyboard slips never trigger an unfair cliff fall.

---

## Related Browser Trivia & Daily `-dle` Games

Looking for more ad-free, no-login browser trivia experiences beyond Top-10 cliff lists?

- **[Games Like Cliffle](https://cliffleunlimited.com/games-like-cliffle)**: Curated comparison of free browser trivia, ranking, and `-dle` puzzle games you can play with no signup.
- **[Hooked Unlimited](https://cliffleunlimited.com/hooked-unlimited)**: Our companion 3-clue ocean trivia & sea-creature guessing game — play endless rounds directly in your browser.
- **[Cliffle Unlimited Homepage](https://cliffleunlimited.com/)**: Jump straight back into Endless Mode or start a fresh 7-List Run.
