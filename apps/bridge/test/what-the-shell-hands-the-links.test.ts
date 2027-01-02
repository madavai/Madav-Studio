// Saved views and formulas across sources stand in packages/ground-links since step 54; the two stores, the address, the sources the shell holds and the drawing stay in `shell/archive.js` and `shell/documents.js`.
// The two old stretches are run here as they stand, with the made script before them and small stand-ins for what the shell has round them: what is read and written, in which order, and with which word an address is refused.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

type Any = any;
const OLD = new URL('../../../old-studio/templates/', import.meta.url), read = (f: string): string => fs.readFileSync(new URL(f, OLD), 'utf8'), made = read('shell-keeping-rules.js');
function stretch(f: string, from: string, to: string): string { const t = read(f), i = t.indexOf(from), j = t.indexOf(to, i); assert.ok(i >= 0 && j > i, `${f}: the stretch is found`); return t.slice(i, j); }
const json = (v: unknown): unknown => JSON.parse(JSON.stringify(v ?? null));

function views(o: { small?: Record<string, string>; visit?: Record<string, string>; hash?: string; file?: boolean; refuse?: string }): Any {
  const log: string[] = [], store = (n: string, s: Record<string, string>) => ({ getItem: (k: string) => { log.push(`${n} reads ${k}`); if (o.refuse === n) throw new Error('refused'); return s[k] ?? null; }, setItem: (k: string, v: string) => { log.push(`${n} keeps ${k}`); s[k] = v; }, removeItem: (k: string) => { log.push(`${n} lets go ${k}`); delete s[k]; } });
  const small = { ...o.small }, visit = { ...o.visit }, ears: Any[] = [], at = { hash: o.hash ?? '#home', reload: () => log.push('loads afresh') }, PORTAL: Any = { shell: {} };
  const box = vm.createContext({ PORTAL, FILE: !!o.file, localStorage: store('small', small), sessionStorage: store('visit', visit), location: at, history: { back: () => log.push('goes back') }, say: (t: string) => log.push(`says ${t}`), window: { PORTAL, addEventListener: (k: string, f: Any) => { log.push(`hears ${k}`); ears.push(f); } } });
  vm.runInContext(made, box); vm.runInContext(stretch('shell/archive.js', '  var BM_KEY = ', '  // ---- keyboard shortcuts'), box); return { B: PORTAL.shell.bookmarks, log, small, visit, at, go: (h: string) => { at.hash = h; ears[0](); } };
}
const kept = JSON.stringify({ e1: { at: '#page-ab12', key: 'page-ab12', page: 'Sales', views: [{ id: 'view1', name: 'March', st: 1, f: { months: ['2026-03'] }, tab: 't2' }] } }), older = JSON.stringify([{ id: 'old1', name: 'Older', at: '#page-cd34', eng: 'e2' }, { id: 'x' }]);

test('a saved view: read, listed, opened by its address, and given to the page that opens', () => {
  const one = views({ small: { 'portal.widgets': kept, 'portal.bookmarks': older } });
  assert.deepEqual(one.log, ['small reads portal.bookmarks', 'visit reads portal.bm-go', 'visit lets go portal.bm-go', 'hears hashchange']); assert.deepEqual(json(one.B.list().map((b: Any) => [b.id, b.name, b.at])), [['view1', 'March', '#page-ab12'], ['old1', 'Older', '#page-cd34']]);
  one.log.length = 0; one.go('#bm-view1'); assert.deepEqual(one.log, ['small reads portal.widgets', 'visit keeps portal.bm-go', 'loads afresh']); assert.equal(one.at.hash, '#page-ab12');
  const next = views({ small: one.small, visit: one.visit, hash: '#page-ab12' }); assert.deepEqual(json(next.B.filters('page-ab12')), { months: ['2026-03'] }); assert.deepEqual(json(next.B.engine('e1')), { tab: 't2', vid: 'view1' }); assert.equal(next.visit['portal.bm-go'], undefined);
  const other = views({ small: one.small, visit: one.visit, hash: '#page-cd34' }); assert.equal(other.B.filters('page-ab12'), null);
});
test('a view that is there no longer is said, and the way back is taken; another address is not heard', () => {
  const one = views({}); one.log.length = 0; one.go('#bm-gone1'); assert.deepEqual(one.log, ['small reads portal.widgets', 'says This saved view is no longer in this browser.', 'goes back']); one.log.length = 0; one.go('#page-ab12'); assert.deepEqual(one.log, []);
});
test('an older bookmark goes to its page once; a store that refuses and a downloaded file have none', () => {
  const one = views({ small: { 'portal.bookmarks': older } }); assert.equal(one.B.legacy('e2').length, 1); assert.equal(one.small['portal.bookmarks'], '[]'); assert.equal(one.B.legacy('e2').length, 0);
  assert.deepEqual(json(views({ small: { 'portal.widgets': kept }, refuse: 'small' }).B.list()), []); const file = views({ small: { 'portal.widgets': kept, 'portal.bookmarks': older }, file: true }); assert.deepEqual(json(file.B.list()), []); assert.equal(file.B.can, false);
});

const S = (o: Any): string => JSON.stringify(o);
function across(pages: Record<string, Any>): Any {
  const box = vm.createContext({ Promise, log: [] }); vm.runInContext(`var window = globalThis, pagesData = ${S(pages)}, pgLost = { lost1: 1 }, mounted = {}, current = '', location = { hash: '' }, document = { documentElement: { hasAttribute: function () { return false; } } }, HOST, made = 0, IN = null;
    function setTimeout() {} function pgStood(id, d) { log.push('lays ' + id); return d.sheet0; } function pgLoad(id) { log.push('reads ' + id); return new Promise(function () {}); } function pgApart() { return Object.keys(pagesData).map(function (k) { return { id: k, title: pagesData[k].name }; }); } function pgList() { return pgApart(); } function pgNone() { return false; } function tbIds(id) { return [id]; } function el(t, a) { return [t, a.class || '', a.text]; }
    var PORTAL = { cells: { rows: function (s) { return s.n; }, cols: function (s) { return s.h.length; }, shows: function (s, r, c) { return s.h[c]; }, colId: function (s, i) { return i; }, area: function (s, a, b, c, d) { made++; return [a, b, c, d]; }, raw: function (s, r, c) { return s.h[c]; } },
      sources: { loops: function (own, id) { return own === id; }, keyNow: function (d, k) { return d.cols.indexOf(k) >= 0 ? k : ''; }, loaded: function (d) { return !d.head0; }, columnOf: function (d, k) { made++; return { vals: [k] }; }, labelled: function (h) { return h; }, ownKey: function (c) { return 'f' + c.id; }, look: { clean: function (l) { return { order: l && l.order }; } }, shapeOf: function (d) { return (d && d.source || {}).shape || ''; }, pastFits: function () { return false; }, offered: function (id, t) { return { id: id, name: t, cols: [] }; }, gone: function () { return []; } },
      formula: { farFits: function (w, n) { return (w || '') === n; }, away: function (h) { HOST = h; }, fars: function () { return []; } } };`, box);
  vm.runInContext(made, box); vm.runInContext(stretch('shell/documents.js', '  // ---- a formula that reads another data source, by its headings', '  function pgDerived('), box); return { HOST: vm.runInContext('HOST', box), log: vm.runInContext('log', box), made: () => vm.runInContext('made', box), box };
}
const sheet = { h: ['Name', 'Price'], n: 4 }, base = { name: 'Rates', cols: ['d0', 'm0'], labels: { d0: 'Name', m0: 'Price' }, rows: [[1]], sheet0: sheet, source: { shape: 's1', told: { was: 's0', now: 's1', why: 'Rows moved.' } } };
const pages = { rates: base, lost1: { ...base, head0: 1 }, late1: { ...base, head0: 1 }, drawn: { ...base, of: 'rates' }, moved: { ...base, look: { order: ['m0', 'd0'] } }, rates2: { ...base, name: 'rates' } };

test('an area of another source is refused with its word, the first that fits, and made once while nothing of it changed', () => {
  const { HOST, log, made: count, box } = across(pages), B = [1, 1, 1, 1], why = (id: string, box4: number[], own: string | null, mark?: string): Any => json(HOST.area(id, box4, own, mark));
  assert.deepEqual(why('rates', B, 'rates', 's1'), { why: 'loop' }); assert.deepEqual(why('nobody', B, null, 's1'), { why: 'gone' }); assert.deepEqual(why('drawn', B, null, 's1'), { why: 'gone' }); assert.deepEqual(why('rates', B, null, 'off'), { why: 'order' });
  assert.deepEqual(why('rates', B, null, 's0'), { why: 'moved', told: 'Rows moved.' }); assert.deepEqual(why('rates', B, null, 's9'), { why: 'moved', told: '' }); assert.deepEqual(why('lost1', B, null, 's1'), { why: 'lost' }); assert.deepEqual(why('late1', B, null, 's1'), { why: 'reading' }); assert.deepEqual([...log], ['reads late1']);
  assert.deepEqual(why('rates', [0, 1, 16384, 16384], null, 's1'), { why: 'lost' }); const one = HOST.area('rates', B, null, 's1'); assert.deepEqual(json(one), { g: [1, 1, 1, 1] }); assert.equal(HOST.area('rates', B, null, 's1'), one); assert.equal(count(), 1); assert.deepEqual([...log], ['reads late1', 'lays rates']);
  vm.runInContext('pagesData.rates.rows = [[2]];', box); assert.notEqual(HOST.area('rates', B, null, 's1'), one); assert.equal(count(), 2);
});
test('a column, the letters of a page and the list of sources, as the formulas ask them', () => {
  const { HOST } = across(pages); assert.deepEqual(json(HOST.column('rates', 'm0', null)), { vals: ['m0'] }); assert.equal(HOST.column('rates', 'm0', null), HOST.column('rates', 'm0', null)); assert.deepEqual(json(HOST.column('rates', 'm9', null)), { why: 'nocol' });
  assert.equal(HOST.letters('rates'), null); assert.deepEqual(json(HOST.letters('moved')), { kept: [1, 0], shown: [1, 0] }); assert.deepEqual(json(HOST.letters('moved')), json(HOST.letters('moved'))); assert.deepEqual(json(HOST.list().map((s: Any) => s.name)), ['Rates', 'Rates (2)', 'Rates (3)', 'Rates (4)', 'rates (5)']);
});
