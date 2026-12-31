// The rarer functions and those that fill several cells answer as the old Studio's lines did: `old/morefns.json` and `old/fillfns.json`, each formula with the grid it reads and the old answer.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { fillingFunctions, laterFunctions } from '../src/index.ts';
import { asked, F, hand } from './engine-stands-in.ts';

type Any = any;
const old = (f: string): Any => JSON.parse(fs.readFileSync(new URL(`./old/${f}.json`, import.meta.url), 'utf8')), FNS = F.inner.FNS as Record<string, Any>;

for (const [file, least] of [['morefns', 500], ['fillfns', 180]] as const) test(`${file}: every kept formula answers what the old lines answered`, () => {
  const { grids, asked: kept } = old(file); assert.ok(kept.length > least);
  for (const [formula, grid, was] of kept) assert.deepEqual(asked(formula, grids[grid]), was, `${formula} over grid ${grid}`);
});

// A piece of a formula whose size is told, for the lines that say how large their answer can be.
const sized = (s: [number, number]): Any => ({ k: 'rng', s }), lit = (v: number): Any => ({ k: 'n', v, s: [1, 1] }), none = { k: 'nil', s: [1, 1] };
const END = 1e9, written = (x: Any, no: number): number => (!x || x.k === 'nil' ? no : x.k === 'n' ? Math.max(1, Math.abs(Math.trunc(x.v))) : END);
const SETS: Any[][] = [[sized([6, 1]), sized([4, 3]), sized([2, 2]), sized([1, 1])], [sized([1, 5]), lit(2), lit(3), lit(1)], [lit(4), none, lit(2)], [sized([3, 2]), none, sized([1, 4]), lit(0)], [sized([END, 1]), sized([1, 1]), lit(1), lit(9)], [lit(2), sized([5, 1])], [sized([7, 2])]];

test('each function stands in the table as it did: how many values it takes, how they are given, its name in a file, which take a range, how large its answer can be', () => {
  const lines = old('lines') as Record<string, unknown>; assert.deepEqual([...F.after].filter((n: string) => !lines[n]), []); assert.equal(Object.keys(lines).length, F.after.length);
  for (const [name, was] of Object.entries(lines)) {
    const [least, most, rule, giving, file, takes, like, size] = FNS[name]!;
    const now = [least, most, rule ? 1 : 0, giving ?? null, file ?? null, typeof takes === 'function' ? [0, 1, 2, 3, 4, 5].map((i) => !!takes(i)) : takes ?? null, typeof like === 'function' ? 1 : like ?? null, size ? SETS.map((A) => { try { return size(A.slice(0, most), (x: Any) => (x ? x.s : [1, 1]), written); } catch { return 'stops'; } }) : null];
    assert.deepEqual(JSON.parse(JSON.stringify(now)), was, name);
  }
});

test('a link is opened by the one rule that is handed in, and by nothing else', () => {
  const told: string[] = [], opened: string[] = [];
  const link = laterFunctions({ web: (address) => { told.push(address); return address.startsWith('https:') ? address : ''; } })(hand).HYPERLINK![2]!, ask = (...v: string[]): unknown => link(v, ((x: Any) => x) as Any, { web: (u: string) => opened.push(u) } as Any, {} as Any);
  assert.equal(ask('https://example.com', 'Open'), 'Open'); assert.equal(ask('javascript:x'), 'javascript:x'); assert.deepEqual([told, opened], [['https://example.com', 'javascript:x'], ['https://example.com']]);
});

test('no name stands in both sets, so the second never takes the place of a rule of the first', () => {
  const a = Object.keys(laterFunctions({ web: () => '' })(hand)), b = Object.keys(fillingFunctions(hand)); assert.deepEqual(a.filter((n) => b.includes(n)), []); assert.deepEqual([...a, ...b].sort(), [...F.after].sort());
});
