// Where a rule stops: how deep it looks, how many letters of a name it keeps, and which keys and addresses are none of its own.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sourceLinks } from '../src/index.ts';
import { handed } from './handed.ts';

const L = sourceLinks(handed()), long = 'n'.repeat(300), deep = (v: unknown, n: number, list = false): unknown => { for (let i = 0; i < n; i++) v = list && i % 2 ? [v] : { in: v }; return v; };
const rec = (more: Record<string, unknown> = {}) => ({ title: 'S', cols: ['d0', 'm0'], labels: { d0: 'Region', m0: 'Cost' }, sums: ['m0'], dims: { d0: ['North'] }, rows: [], ...more });
const use = (o: Record<string, unknown>, key = 'd0', r = rec()) => L.uses({ id: 'ab12', cols: [{ key, kind: key === 'd0' ? 'dim' : 'sum' }, { key: 'fc1', kind: 'sum', own: 'c1' }] }, key, { recs: { ab12: r, cd34: rec({ title: long, links: [{ id: 'l1', to: 'ab12', a: 'd0', b: 'd0' }], reads: [{ at: 'd0', to: 'ab12', key: 'd0' }], labels: { d0: long, m0: 'Cost' } }) }, ...o })!;

test('kept values are looked through sixteen deep, lists counted too, and no further', () => {
  for (const list of [false, true]) { assert.deepEqual(L.elsewhere(deep({ from: 'page-ab12' }, 16, list)), { ab12: 1 }); assert.deepEqual(L.elsewhere(deep({ from: 'page-ab12' }, 17, list)), {}); }
  const at = (n: number, list: boolean) => use({ places: [{ href: '#s', name: 'P', doc: '', v: { from: 'page-ab12', kpi: deep({ m: 'd0' }, n, list) } }] }).places.length;
  for (const list of [false, true]) { assert.equal(at(16, list), 1); assert.equal(at(17, list), 0); }
  assert.equal(use({ places: [{ href: '#s', v: { from: 'page-ab12', kpi: deep({ f: { F: deep({ f: { d0: 1 } }, 1) } }, 15) } }] }).places.length, 0);
});
test('a page is a source only under its own address', () => {
  assert.deepEqual(L.elsewhere([{ from: 'page-ab12' }, { from: 'xpage-cd34' }, { from: 'page-ef56-x' }, { from: 'page-abc' }, { from: 'page-0123456789abc' }, { from: 'home' }]), { ab12: 1 });
  assert.equal(use({ open: { ab12: [{ id: 't1', kpi: { m: 'd0' } }] }, places: [{ href: '#s', name: 'P', v: { from: 'page-ab12', std: 't1' } }] }).places.length, 1);
});
test('names are kept to their length', () => {
  const o = { pages: [{ id: 'ab12', name: long }, { id: 'cd34', name: '' }], kept: { 'page-ab12': { v: 2, cur: 'Main', views: [{ name: 'Main', items: [{ type: 'kpi', id: 't1', tab: long, title: long, m: 'd0' }] }, { name: long, items: [{ type: 'kpi', m: 'd0' }] }] } }, places: [{ href: '#s', name: long, doc: long, v: { from: 'page-ab12', name: long, kpi: { m: 'd0' } } }] };
  const u = use(o, 'd0', rec({ calc: [{ id: 'c1', kind: 'group', of: 'd0', name: long }, { id: 'c1', kind: 'calc', a: 'd0', name: long }] })), n = (s: string): number => { assert.match(s, /^n*$/); return s.length; };
  const b = u.dashboards[0]; assert.deepEqual([n(b.name), n(b.tabs[0].tab), n(b.charts[0]), n(b.views[0])], [120, 60, 120, 80]); assert.deepEqual([n(u.places[0].name), n(u.places[0].doc), n(u.places[0].what[0].name)], [120, 120, 120]);
  assert.deepEqual([n(u.columns[0].name), n(u.joins[0].name), n(u.formulas[0].name), n(u.formulas[0].cols[0])], [120, 120, 120, 120]);
  assert.equal(n(L.heads('a', long, rec()).title), 120); assert.equal(n(L.offered('a', long, rec()).name), 120); assert.equal(n(L.linkable(null, [{ id: 'b', title: long, cols: [] }, { id: 'b', title: long, cols: [{ key: 'd0', label: 'Region', kind: 'dim' }] }]).offers.map((x) => x.title).join('')), 0);
  assert.equal(n(L.linkable({ id: 'a', title: '', cols: [{ key: 'd0', label: 'Region', kind: 'dim' }] }, [{ id: 'b', title: long, cols: [{ key: 'd0', label: 'Region', kind: 'dim' }] }]).offers[0]!.title), 120);
  const k = L.known([{ at: 'd0', to: 'cd34', key: 'd0' }, { at: 'd0', to: 'cd34', key: '!' }], { cd34: rec({ title: long, labels: { d0: long, m0: 'Cost' } }) }, () => ({ tab: long, book: long })); assert.deepEqual([n(k[0]!.name), n(k[0]!.head), n(k[1]!.name), n(k[1]!.tab), n(k[1]!.book)], [120, 120, 120, 120, 12]);
  assert.equal(n(L.calledBy(rec({ called: [{ d0: long }] }))[0]!.d0!), 120); assert.equal(n(L.adopt({ calc: [{ id: 'c1', kind: 'calc', name: long }] }, { title: 'B', calc: [{ id: 'c1', kind: 'group', name: long }] }).base.calc[1].name), 100);
  assert.equal(L.stoodSaid({ went: 1, by: [long], twice: long }).match(/n{30,}/g)!.map((s) => s.length).join(), '40,40'); assert.equal(n(L.gone({ ab12: { reads: [{ to: 'cd34', key: 'zz', name: 'x', head: 'h' }] }, cd34: rec({ title: long }) })[0]!.name), 120);
});
test('two hundred renames at most, and only under the keys of a column', () => {
  const names = Object.fromEntries(Array.from({ length: 250 }, (_, i) => [`d${i}`, { from: 'a', to: 'b' }])); assert.equal(Object.keys(L.names({ names })).length, 200);
  const one = { from: 'a', to: 'b' }; assert.deepEqual(Object.keys(L.names({ names: { month: one, xmonth: one, months: one, m1: one, xm1: one, m1x: one, d12345: one, d1234: one } })), ['month', 'm1', 'd1234']);
});
test('a key is changed whole, or by its start where that ends in an underscore', () => {
  assert.deepEqual(L.rekey(['d0', 'xd0', 'd0x', 'j_a', 'j_', 'xj_a'], { d0: 'd1', j_: 'k_' }), ['d1', 'xd0', 'd0x', 'k_a', 'k_', 'xj_a']); assert.deepEqual(L.rekey(['a_bc', 'a_b'], { a_b: 'z' }), ['a_bc', 'z']);
});
test("a new id stands after every id that is a column's own", () => {
  const c = (id: string, name: string) => ({ id, kind: 'group', of: name, name }); const ids = L.adopt({ calc: [c('c1', 'A'), c('xc7', 'B'), c('c8x', 'C'), c('c3', 'D')] }, { calc: [c('c1', 'E'), c('c3', 'F')] }).base.calc.map((x: { id: string }) => x.id);
  assert.deepEqual(ids, ['c1', 'xc7', 'c8x', 'c3', 'c4', 'c5']);
});
test('a name that begins as a formula does is refused, and no other', () => { assert.equal(L.naming([], 'd0', 'a=b').why, ''); assert.notEqual(L.naming([], 'd0', ' =b').why, ''); });
test('what is read and gone is told once, each column of each source by itself', () => {
  const r = (to: string, key: string) => ({ to, key, name: 'N', head: 'H' }); assert.deepEqual(L.gone({ ab12: { reads: [r('cd34', 'd0'), r('cd34', 'd0'), r('cd3', '4d0'), { to: 'ef56', key: 'd0', name: 'N' }] }, gh78: { reads: [r('cd34', 'd0')] } }).map((x) => `${x.id} ${x.key}`), ['cd34 d0', 'cd3 4d0']);
});
test('what a dashboard opens with: its one arrangement kept the older way, a filter of its view that no list shows, and the name a tile opens with', () => {
  const at = (kept: unknown, open?: unknown) => use({ pages: [{ id: 'ab12', name: 'A' }], kept: { 'page-ab12': kept }, open: open ? { ab12: open } : {} }).dashboards[0];
  assert.deepEqual(at({ cur: 'x', items: [{ type: 'kpi', m: 'd0', title: 'T' }] }).charts, ['T']); assert.equal(at({ v: 3, star: 'v1', views: [{ id: 'v1', items: [], shown: [], f: { d0: ['North'] } }] }).filter, true); assert.equal(at({ v: 3, star: 'v1', views: [{ id: 'v1', items: [], shown: [], f: { m0: 1 } }] }), undefined);
  const opens = [{ id: 't1', name: 'Opens', kpi: { m: 'd0' } }]; assert.deepEqual(at({ v: 2, cur: 'M', views: [{ name: 'M', items: [{ type: 'kpi', id: 't1', m: 'd0' }] }] }, opens).charts, ['']); assert.deepEqual(at({ v: 2, cur: 'M', views: [{ name: 'M', items: [{ id: 't1' }] }] }, opens).charts, ['Opens']);
});
test('with no key to change the value is given back as it is, never copied', () => { const v = { a: ['d0'] }; assert.equal(L.rekey(v, {}), v); assert.notEqual(L.rekey(v, { d1: 'd2' }), v); });
test('every sign that cannot be seen goes from a name', () => { assert.equal(L.tidy('a\u200bb\u00adc\ufeffd'), 'abcd'); });
test('a column as a formula reads it: a figure typed with its power of ten in the first column too, and a month only where it is one', () => {
  assert.deepEqual(L.columnOf({ cols: ['m0', 'd0'], labels: { m0: 'Cost', d0: 'Region' }, sums: ['m0'], dims: { d0: ['N'] }, rows: [[1000, 0]], typed: [['Cost', 'Region'], ['1e3', 'N']], calc: [] }, 'm0').vals, [1000]);
  assert.deepEqual(L.columnOf({ cols: ['month'], labels: {}, sums: [], dims: {}, month: 'month', rows: [['2026-03'], ['12026-03'], ['2026-031'], [null]], calc: [] }, 'month').vals, ['Mar 2026', null, null, null]);
});
test('who reads a column is found by the key it was read under before', () => { const recs = { ab12: rec({ keys: { old1: 'd0' } }), cd34: rec({ reads: [{ at: 'm0', to: 'ab12', key: 'old1' }] }) }; assert.deepEqual(L.readBy('ab12', recs, 'd0'), [{ id: 'cd34', name: 'S', cols: ['Cost'], cells: false }]); assert.deepEqual(L.readBy('ab12', recs, 'm0'), []); });
