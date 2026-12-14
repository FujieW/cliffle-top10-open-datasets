import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { evaluateCliffGuess } from './fuzzy-matcher.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.resolve(__dirname, '../datasets/sample-top10-lists.json');
const payload = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

let errors = 0;
const seenIds = new Set();

for (const list of payload.lists) {
  if (seenIds.has(list.id)) {
    console.error(`[FAIL] Duplicate list id: ${list.id}`);
    errors++;
  }
  seenIds.add(list.id);

  if (!Array.isArray(list.items) || list.items.length !== 10) {
    console.error(`[FAIL] ${list.id}: expected 10 items`);
    errors++;
    continue;
  }

  for (let i = 0; i < 10; i++) {
    if (list.items[i].rank !== i + 1) {
      console.error(`[FAIL] ${list.id}: expected rank ${i + 1}, got ${list.items[i].rank}`);
      errors++;
    }
  }

  if (!list.source_url?.startsWith('https://') || !list.license) {
    console.error(`[FAIL] ${list.id}: missing source_url or license`);
    errors++;
  }

  if (!Array.isArray(list.near_misses) || list.near_misses.length < 1) {
    console.error(`[FAIL] ${list.id}: expected at least 1 near_miss (#11+)`);
    errors++;
  }
}

// Smoke-test the fuzzy matcher on geo-001
const geo001 = payload.lists.find((l) => l.id === 'geo-001');
const tests = [
  ['Mexico', 'classic', 'scored', 10],
  ['México', 'hard', 'scored', 15],
  ['USA', 'hard', 'too_safe', 0],
  ['Ethiopia', 'classic', 'near_miss', 0],
  ['Atlantis', 'classic', 'fall', 0],
];

for (const [guess, mode, expStatus, expPoints] of tests) {
  const res = evaluateCliffGuess(geo001, guess, mode);
  if (res.status !== expStatus || res.points !== expPoints) {
    console.error(`[FAIL] Matcher test (${guess}, ${mode}): got`, res);
    errors++;
  }
}

if (errors > 0) {
  process.exit(1);
}

console.log(`[OK] Validated ${payload.lists.length} sample Top-10 lists and ${tests.length} fuzzy-matcher tests.`);
