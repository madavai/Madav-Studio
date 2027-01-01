// A data source kept in parts: the head and the parts as they stand in a person's browser, letter by letter, and the limits at which a list is cut. What is written out here is never made from the code.
// A test that is red here means: a large source kept before would open with its rows in a wrong place, or not at all.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sourceParts } from '../src/index.ts';

type Raw = any;
const S = sourceParts(), many = (n: number, of: unknown): Raw[] => new Array(n).fill(of), sizes = (r: Raw): number[] => S.cut(r).parts.map((p) => p.length), text = (v: unknown): string => JSON.stringify(v);
const source = (data: Raw): Raw => ({ id: 'ab12cd34', title: 'Sales', data, source: { name: 'sales.csv' } });

test('the head of a source and its parts, as they are kept', () => {
  const r = source({ cols: ['g', 'm0'], rows: [['North', 1], ['South', 2]], dims: { g: ['North', 'South'] }, typed: [['North', '1'], ['South', '2']], sheet: { w: [3, 4], rows: [[{ v: 1 }]], fm: [[0, 1, '=A1']] }, words: { m0: [0] }, labels: { m0: 'Sales' } });
  const HEAD = '{"id":"ab12cd34","title":"Sales","data":{"cols":["g","m0"],"rows":{"n":2,"parts":1},"dims":{"g":["North","South"]},"typed":{"n":2,"parts":1},"sheet":{"w":[3,4],"rows":{"n":1,"parts":1},"fm":[[0,1,"=A1"]]},"words":{"m0":[0]},"labels":{"m0":"Sales"}},"source":{"name":"sales.csv"}}';
  const PARTS = '[[["North",1],["South",2]],[["North","1"],["South","2"]],[[{"v":1}]]]', before = text(r), c = S.cut(r);
  assert.equal(text(c.head), HEAD); assert.equal(text(c.parts), PARTS); assert.equal(S.pieces(JSON.parse(HEAD)), 3); assert.equal(text(S.whole(JSON.parse(HEAD), JSON.parse(PARTS))), before, 'the same keys in the same order');
  assert.equal(text(r), before, 'nothing handed in is changed'); assert.equal(c.parts[0]![0], r.data.rows[0], 'a part holds the rows themselves, no copy');
});
test('the order of the parts: the rows, the groupings by their place, the cells as typed, the sheet\'s rows, its twelve lists, the words, what a formula made', () => {
  const LISTS = ['fm', 'f', 'at', 'nf', 'bd', 'runs', 'r', 'mg', 'hr', 'wr', 'ov', 'fa'], long = 25001;
  assert.deepEqual(S.SHEET_LISTS, LISTS); assert.deepEqual(S.MAPS, ['words', 'made']); assert.equal(S.PART, 100000);
  const sheet: Raw = { rows: many(2, ['rows']) }; for (const j of [...LISTS].reverse()) sheet[j] = many(long, j);
  const r = source({ made: { c1: many(long, 'made c1') }, words: { m1: many(long, 'words m1'), m0: many(long, 'words m0'), m2: [1] }, sheet, typed: many(2, ['typed']), dims: { b: many(100001, 'b'), a: many(100000, 'a'), c: many(100001, 'c') }, rows: many(2, ['r']), cols: ['x'] });
  const c = S.cut(r), ORDER = ['r', 'b', 'b', 'c', 'c', 'typed', 'rows', ...LISTS, 'words m1', 'words m0', 'made c1'];
  assert.deepEqual(c.parts.map((p) => (Array.isArray(p[0]) ? p[0][0] : p[0])), ORDER); assert.equal(S.pieces(c.head), ORDER.length);
  assert.deepEqual(Object.keys(c.head.data), ['made', 'words', 'sheet', 'typed', 'dims', 'rows', 'cols']); assert.deepEqual(c.head.data.dims.b, { n: 100001, parts: 2 }); assert.equal(c.head.data.dims.a, r.data.dims.a, 'a grouping no longer than a piece stays in the head');
  assert.deepEqual(c.head.data.words, { m1: { n: long, parts: 1 }, m0: { n: long, parts: 1 }, m2: [1] }); assert.deepEqual(c.head.data.sheet.fa, { n: long, parts: 1 });
  const bulk = S.bulk(r), d = r.data; assert.deepEqual(bulk.length, ORDER.length - 2); assert.ok([d.rows, d.dims.b, d.dims.c, d.typed, d.sheet.rows, ...LISTS.map((j) => d.sheet[j]), d.words.m1, d.words.m0, d.made.c1].every((l, i) => l === bulk[i]), 'the very lists');
  const w = S.whole(c.head, c.parts); assert.equal(text(w), text(r)); assert.deepEqual(Object.keys(w.data.sheet), Object.keys(sheet));
});
test('how many rows a piece holds: 1,250,000 cells, never more than 100,000 rows, never under one', () => {
  const at = (cols: number, rows: number, o: Raw = {}): number[] => sizes(source({ cols: many(cols, 'c'), rows: many(rows, [1]), ...o }));
  assert.deepEqual(at(12, 100000), [100000]); assert.deepEqual(at(12, 100001), [100000, 1]); assert.deepEqual(at(13, 100000), [96153, 3847]); assert.deepEqual(at(50, 50001), [25000, 25000, 1]); assert.deepEqual(at(0, 100001), [100000, 1]);
  assert.deepEqual(at(138889, 9), [8, 1], 'nine such rows are one cell too many'); assert.deepEqual(at(1250001, 2), [1, 1], 'a row wider than a piece is a piece'); assert.deepEqual(sizes(source({ rows: many(25001, many(50, 1)) })), [25000, 1], 'without a list of columns the first row says how wide it is'); assert.deepEqual(sizes(source({ rows: [null, 1] })), [2]);
});
test('the cells as typed by the widest of their first fifty rows, a sheet\'s by a quarter of it', () => {
  const at = (typed: Raw[]): number[] => sizes(source({ cols: ['a'], rows: [[1]], typed })).slice(1), sheet = (rows: Raw[]): number[] => sizes(source({ cols: ['a'], rows: [[1]], sheet: { rows } })).slice(1), wide = many(500000, 1);
  assert.deepEqual(at([wide, [], []]), [2, 1]); assert.deepEqual(at([...many(49, []), wide]), many(25, 2)); assert.deepEqual(at([...many(50, []), wide]), [51], 'the fifty-first is not looked at'); assert.deepEqual(at(many(625001, 'a')), [625001], 'a row that is no list is one cell');
  assert.deepEqual(sheet([many(200000, 1), [], []]), [1, 1, 1]); assert.deepEqual(sheet([many(156250, 1), [], []]), [2, 1]); assert.deepEqual(sheet([many(400000, 1), []]), [1, 1]); assert.deepEqual(at([many(1250001, 1), []]), [1, 1]);
});
test('a list of a sheet and of the words is cut past 25,000, in pieces of 100,000', () => {
  const at = (n: number): Raw => S.cut(source({ cols: ['a'], rows: [[1]], sheet: { fm: many(n, 1) }, made: { c: many(n, 1) } })), short = at(25000), one = at(25001), two = at(100001);
  assert.equal(short.parts.length, 1); assert.equal(short.head.data.sheet.fm.length, 25000); assert.equal(short.head.data.made.c.length, 25000); assert.deepEqual(one.parts.map((p: Raw) => p.length), [1, 25001, 25001]); assert.deepEqual(two.parts.map((p: Raw) => p.length), [1, 100000, 1, 100000, 1]);
  assert.deepEqual(two.head.data, { cols: ['a'], rows: { n: 1, parts: 1 }, sheet: { fm: { n: 100001, parts: 2 } }, made: { c: { n: 100001, parts: 2 } } }); assert.equal(S.whole(two.head, two.parts).data.sheet.fm.length, 100001);
});
test('a record that has no rows, or is kept as one value, is its own head and whole as it is', () => {
  for (const r of [null, 'x', { id: 'a' }, { data: null }, { data: 'x' }, source({ rows: [] }), source({ of: 'x', typed: [[1]] }), source({ rows: 'x' })]) { const c = S.cut(r); assert.equal(c.head, r); assert.deepEqual(c.parts, []); assert.equal(S.pieces(r), 0); assert.equal(S.whole(r, [[1]]), r); assert.deepEqual(S.bulk(r), []); }
  const old = source({ rows: [[1]], cols: ['a'] }); assert.equal(S.whole(old, []), old); assert.equal(S.pieces(old), 0);
});
test('a record with nothing where a list could be is cut and put together as it is', () => {
  for (const no of [null, undefined, 0, 'x', ['a']]) { const r = source({ cols: ['a'], rows: [[1], [2]], dims: no, typed: no, sheet: no, words: no, made: no }), c = S.cut(r); if (no && typeof no === 'object') { delete r.data.typed; delete c.head.data.typed; c.parts.splice(1); } assert.deepEqual(c.parts, [[[1], [2]]], String(no)); assert.equal(S.pieces(c.head), 1); assert.deepEqual(S.whole(c.head, c.parts).data.rows, [[1], [2]]); assert.equal(S.whole(c.head, c.parts).data.dims, no); }
});
test('what is no cut stands as it is: a list, a text, half a mark', () => {
  for (const v of [null, undefined, 0, 'x', [], { n: 1 }, { parts: 1 }, { n: -1, parts: 1 }, { n: 1, parts: -1 }, {}]) assert.equal(S.isCut(v), false, text(v)); for (const v of [{ n: 0, parts: 0 }, { n: 5, parts: 1, v: 'x' }]) assert.equal(S.isCut(v), true);
  const head = source({ rows: { n: 2, parts: 1, v: 'v1' }, dims: ['a'], typed: null, sheet: { rows: null, fm: [1], w: 2 }, words: null, made: { c: [3] } });
  assert.equal(S.pieces(head), 1); assert.deepEqual(S.whole(head, [[[1], [2]]]).data, { rows: [[1], [2]], dims: ['a'], typed: null, sheet: { rows: null, fm: [1], w: 2 }, words: null, made: { c: [3] } });
});
test('the rows are what the parts hold: a part that is missing makes them fewer, and the head\'s own count is not believed over them', () => {
  const w = S.whole(source({ cols: ['a'], rows: { n: 3, parts: 2 }, dims: { g: { n: 2, parts: 1 } } }), [[[1], [2]], undefined as Raw, ['x', 'y']]); assert.deepEqual(w.data.rows, [[1], [2]]); assert.deepEqual(w.data.dims.g, ['x', 'y'], 'the list after it is still in its own place');
  assert.deepEqual(S.whole(source({ rows: { n: 1, parts: 1 } }), [[[1], [2]], [[9]]]).data.rows, [[1], [2]], 'a part one too many is left alone');
});
test('two pages that each make the rule do not share its lists', () => { const a = sourceParts(); a.SHEET_LISTS.push('zz'); assert.equal(sourceParts().SHEET_LISTS.length, 12); });
