// The forms that are kept or stand in an address, and the limits, of saved views and of formulas across sources: what an older build wrote must be read by this one.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { A, V, rules } from './handed-across.ts';

test("a saved view's address, and no other", () => {
  for (const [a, id] of [['#bm-ab12', 'ab12'], ['#bm-ab12cd34ef56', 'ab12cd34ef56'], ['#bm-ab1', ''], ['#bm-ab12cd34ef567', ''], ['#bm-AB12', ''], ['#page-ab12', ''], ['x#bm-ab12', ''], ['#bm-ab12 ', ''], ['', '']] as const) assert.equal(V.named(a), id, a);
});
test('a bookmark of the older kind: an id, a name and the address of a page; the first sixty', () => {
  const one = (n: number) => ({ id: `view${1000 + n}`, name: 'Mine', at: '#page-ab12', eng: 'e1' }), many = Array.from({ length: 70 }, (_, i) => one(i));
  assert.deepEqual(V.counted(many), many.slice(0, 60)); assert.deepEqual(V.counted([one(1), { ...one(2), name: 5 }, { ...one(3), at: 'page' }, { ...one(4), id: 'x' }, null, { ...one(5), id: 12345 }]).map((b) => b.id), ['view1001', 12345]);
});
test('the views the pages keep, each with every field the page that opens reads', () => {
  const out: any[] = []; V.listed(out, { engine1: { at: '#page-ab12', key: 'page-ab12', page: 'Sales', views: [{ id: 'ab12', name: 'Année "1"', st: 1, f: { months: ['2026-01'] }, tab: 't1' }, { id: 'cd34', name: 'Plain', f: { months: [] }, tab: 't1' }] } });
  assert.equal(JSON.stringify(out), '[{"id":"ab12","vid":"ab12","name":"Année \\"1\\"","at":"#page-ab12","key":"page-ab12","page":"Sales","eng":"engine1","now":{"months":["2026-01"]},"tab":"t1"},{"id":"cd34","vid":"cd34","name":"Plain","at":"#page-ab12","key":"page-ab12","page":"Sales","eng":"engine1","now":null,"tab":""}]');
});
test('a view kept without a tab opens with none, in words and not as nothing', () => {
  const out: any[] = []; V.listed(out, { e: { at: '#p', views: [{ id: 'ab12', st: 1 }] } }); assert.deepEqual([out[0].tab, out[0].name, out[0].key, out[0].page], ['', '', '', '']); assert.deepEqual(V.opens({ eng: 'e' }, 'e'), { tab: '', vid: '' });
});
test('a view waits for its own page alone, and is given to it by its key or its engine', () => {
  const v = { at: '#page-ab12', key: 'k', eng: 'e', now: null, tab: 't', vid: 'v' }; assert.equal(V.waiting(v, '#page-ab12'), v); assert.equal(V.waiting(v, '#home'), null); assert.equal(V.waiting('text', '#home'), null);
  assert.deepEqual(V.filters(v, 'k'), { months: [], F: {} }); assert.deepEqual(V.filters({ ...v, now: { F: 1 } }, 'e'), { F: 1 }); assert.equal(V.filters(v, 'other'), null); assert.deepEqual(V.opens(v, 'e'), { tab: 't', vid: 'v' }); assert.equal(V.opens(v, 'k'), null); assert.equal(V.opens(null, 'e'), null);
});
test('what was worked out of a source holds while its rows, its words and its own columns are the very ones', () => {
  const rows = [[1]], typed = [['1']], d = { rows, typed, calc: [{ id: 'a' }], look: { order: ['a'] } }, m = A.mark(d); assert.equal(A.same(m, A.mark({ ...d })), true);
  for (const other of [{ ...d, rows: [[1]] }, { ...d, typed: [['1']] }, { ...d, calc: [] }, { ...d, keys: { a: 'b' } }, { ...d, look: {} }, {}]) assert.equal(A.same(m, A.mark(other)), false, JSON.stringify(other));
  assert.equal(A.same(null, null), false); assert.equal(A.same(m, null), false); assert.equal(A.same(null, m), false); assert.equal(A.mark(undefined), null);
});
test('the letters of a page whose columns were moved, with a column of the reader\'s own', () => {
  const d = { cols: ['m0', 'm1'], labels: { m0: 'Price', m1: 'Year' }, calc: [{ kind: 'calc', id: 'z1' }], look: { order: ['m1', 'fz1', 'm0'] } };
  assert.deepEqual(A.letters(d, ['Price', 'Year'], rules, (i) => i), { kept: [1, -1, 0], shown: [2, 0, -1] }); assert.equal(A.letters({ ...d, calc: undefined, look: {} }, ['Price', 'Year'], rules, (i) => i), null);
});
test('the limits of one term: the columns a sheet can have, and four million cells', () => {
  assert.equal(A.over([0, 1e9, 16383, 16383], 1e6), false); assert.equal(A.over([0, 0, 16384, 16384], 1), true); assert.equal(A.over([0, 3999999, 0, 0], 4e6), false); assert.equal(A.over([0, 4000000, 0, 0], 4000001), true); assert.equal(A.over([0, 1e9, 0, 1], 1999999), false); assert.equal(A.over([0, 1e9, 0, 1], 2e6), true);      // (one row more than there is is counted, as it always was)
});
test('why an address is refused is said only where the last change of shape was the one it was written for, or held until then', () => {
  const s = { told: { was: 'aaaaa11111', now: 'aaaaa22222', why: 'Rows moved.' }, past: [{ w: 'aaaaa00000', out: [] }] };
  for (const [now, w, told] of [['aaaaa22222', 'aaaaa11111', 'Rows moved.'], ['aaaaa22222', 'aaaaa00000', 'Rows moved.'], ['aaaaa22222', 'zzzzz11111', ''], ['aaaaa33333', 'aaaaa11111', '']] as const) assert.deepEqual(A.moved(s, now, w), { why: 'moved', told }); assert.deepEqual(A.moved(undefined, '', undefined), { why: 'moved', told: '' });
});
test('two sources of one name are told apart in the order of the list, and a tab says its source, its name and its place', () => {
  const pages = [{ id: 'a', title: 'Plan' }, { id: 'b', title: 'plan', tab: { of: 'S', name: 'Jan' } }, { id: 'c', title: 'PLAN', tab: { of: 'S', name: undefined } }], l = A.listed(pages, {}, (id, title) => ({ id, name: String(title), cols: [] }), () => ['b', 'c']);
  assert.deepEqual(l, [{ id: 'a', name: 'Plan', cols: [] }, { id: 'b', name: 'plan (2)', cols: [], book: 'S', tab: 'Jan', no: 0 }, { id: 'c', name: 'PLAN (3)', cols: [], book: 'S', tab: '', no: 1 }]);
});
test('a reader is named by its tab where it stands in the same source, and a tab without a name by nothing', () => {
  const pages = [{ id: 'a', title: 'Budget, Jan', tab: { of: 'S', name: 'Jan' } }, { id: 'b', title: 'Budget, Feb', tab: { of: 'S', name: undefined } }, { id: 'c', title: 'Other' }];
  assert.deepEqual(A.followed('a', { tabs: ['b', 'c'], pages: ['c', 'gone'] }, pages), { tabs: ['Other'], pages: ['Other'], apart: true }); assert.deepEqual(A.followed('b', { tabs: ['a'], pages: [] }, pages), { tabs: ['Jan'], pages: [], apart: false });
  assert.deepEqual(A.readers([{ id: 'b', name: 'Budget, Feb', cols: ['x', 'y'], cells: false }, { id: 'c', name: 'Other', cols: [], cells: true }], 'a', pages), [{ said: 'These columns read it. They keep their last figures until they are changed:', lines: [': x, y'] }, { said: 'These read its cells. Their formulas say #REF! until it is put back or they are changed:', lines: ['Other'] }]); assert.deepEqual(A.readers([], 'a', pages), []);
});
test("a slide's kept words read a source by a column or by a cell, with its mark or without", () => {
  for (const [w, yes] of [["='#aa11'[m0]", true], ["='#aa11'!B2", true], ["='#aa11~k3x9'!B2", true], ["='#aa119'!B2", false], ["='#bb22'!B2", false], ['', false], ["'#aa11' as words", false]] as const) assert.equal(A.within(JSON.stringify({ fm: w }), 'aa11'), yes, w);
});
