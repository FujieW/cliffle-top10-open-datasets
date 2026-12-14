/**
 * Zero-dependency fuzzy answer matcher & cliff scoring helper
 * Used in Top-10 cliff trivia practice games such as https://cliffleunlimited.com/
 */

export function normalizeAnswer(raw) {
  return String(raw || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/^the\s+/, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = i;
    for (let j = 1; j <= b.length; j++) {
      const next = a[i - 1] === b[j - 1]
        ? dp[j - 1]
        : 1 + Math.min(dp[j - 1], dp[j], prev);
      dp[j - 1] = prev;
      prev = next;
    }
    dp[b.length] = prev;
  }
  return dp[b.length];
}

/**
 * Match a player's guess against a list's Top-10 items and #11-#12 near misses.
 * @param {object} list - A Top-10 list object conforming to top10-list.schema.json
 * @param {string} guess - Raw player input
 * @param {'classic'|'hard'} mode - Scoring mode ('classic' or 'hard')
 */
export function evaluateCliffGuess(list, guess, mode = 'classic') {
  const query = normalizeAnswer(guess);
  if (!query) {
    return { status: 'empty', points: 0, matched: null };
  }

  const allEntries = [
    ...list.items.map((item) => ({ ...item, bucket: 'top10' })),
    ...(list.near_misses || []).map((item) => ({ ...item, bucket: 'near_miss' })),
  ];

  // Pass 1: exact normalized match against primary name or aliases
  let hit = allEntries.find((entry) => {
    const candidates = [entry.name, ...(entry.aliases || [])].map(normalizeAnswer);
    return candidates.includes(query);
  });

  // Pass 2: gentle typo tolerance (edit distance <= 1 for short names, <= 2 for >= 7 chars)
  if (!hit && query.length >= 4) {
    const maxDist = query.length >= 7 ? 2 : 1;
    let best = null;
    let bestDist = Infinity;
    for (const entry of allEntries) {
      for (const cand of [entry.name, ...(entry.aliases || [])].map(normalizeAnswer)) {
        if (Math.abs(cand.length - query.length) > maxDist) continue;
        const d = levenshtein(query, cand);
        if (d <= maxDist && d < bestDist) {
          bestDist = d;
          best = entry;
        }
      }
    }
    hit = best;
  }

  if (!hit) {
    return { status: 'fall', points: 0, matched: null };
  }

  if (hit.bucket === 'near_miss') {
    return { status: 'near_miss', points: 0, matched: hit };
  }

  // Scoring rules
  let points = hit.rank;
  if (mode === 'hard') {
    if (hit.rank <= 5) {
      points = 0; // Ranks #1-#5 are too safe in Hard Mode
    } else if (hit.rank === 10) {
      points = 15; // Exact #10 cliff-edge bonus
    }
  }

  return {
    status: points > 0 ? 'scored' : 'too_safe',
    points,
    matched: hit,
  };
}
