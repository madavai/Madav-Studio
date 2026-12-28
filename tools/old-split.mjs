// How the old Studio's checks are split over several machines, so that the parts together are exactly the whole.
// Every machine works out its own part from the same files, so no list is handed about: a new check is in a part by itself, and none is in two.
// The totals and the times stand in tools/old-split.json. tools/old-red.mjs and tools/old-walk.mjs run a part, tools/old-sum.mjs adds the parts up.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const SPLIT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'old-split.json');
export const readSplit = (file = SPLIT) => JSON.parse(fs.readFileSync(file, 'utf8'));

export const PROGRAMS = ['python3 tools/tokens.py --check', 'node tools/check-fictional.mjs', 'node tools/check-parts.mjs', 'node tools/check-start.js'];
export const PAGE = 'python3 -m engine build';

// The unit check files that are run: all but those left out by name, because they test the old rule pages (`left` in tools/old-red-known.json).
export function unitFiles(old, known) {
  const left = known.filter((k) => k.left).map((k) => k.unit);
  return fs.readdirSync(path.join(old, 'tests')).filter((f) => /^test_.*\.py$/.test(f)).map((f) => f.slice(0, -3)).filter((f) => !left.includes(f)).sort();
}
export const pressedPoints = (old) => JSON.parse(fs.readFileSync(path.join(old, 'tests/points.json'), 'utf8')).points.filter((p) => p.press).map((p) => p.id);

// The points are pressed twenty in one browser. The groups are made before the split, so a point stands beside the same others in every run.
export function inGroups(ids, size = 20) {
  const groups = [];
  for (let i = 0; i < ids.length; i += size) groups.push(ids.slice(i, i + size));
  return groups;
}

// "3/8" is the third part of eight. Anything else is refused.
export function readPart(text) {
  const [, part, of] = (text ?? '1/1').match(/^(\d+)\/(\d+)$/)?.map(Number) ?? [];
  if (!(part >= 1 && part <= of)) throw new Error(`--part ${text}: it is written 3/8, the third part of eight`);
  return { part, of };
}

// All shares of a list: the longest first, each to the machine that has least to do so far. The same list gives the same shares everywhere.
export function shares(items, of, seconds = () => 1) {
  const out = Array.from({ length: of }, () => ({ load: 0, items: [] }));
  const order = items.map((item, i) => ({ item, i, s: seconds(item) })).sort((a, b) => b.s - a.s || a.i - b.i);
  for (const o of order) {
    const least = out.reduce((a, b) => (b.load < a.load ? b : a));
    least.items.push(o.item);
    least.load += o.s;
  }
  return out.map((o) => o.items);
}

// One machine's share of one kind of check, by the times that are written down for that kind.
export function shareOf(kind, items, { part, of }, nameOf = (x) => x, split = readSplit()) {
  if (of === 1) return items;
  const s = split.seconds?.[kind] ?? {};
  return shares(items, of, (x) => s[nameOf(x)] ?? s.each ?? 1)[part - 1];
}
