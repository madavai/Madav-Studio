// A link to a view and "See the detail", as the page has them: the made script with their rules, then the two old files that make the rules, hand in what they ask of the page, and hang them. The form of a link is a promise; its letters are held in packages/ground-links/test/view-link-forms.test.ts.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

type Any = any;
const old = new URL('../../../old-studio/', import.meta.url), text = (f: string) => fs.readFileSync(new URL(f, old), 'utf8'), plain = (v: unknown) => JSON.parse(JSON.stringify(v) ?? 'null');
const filters = { clean: (v: unknown) => (Array.isArray(v) ? v.map(String) : null), rule: () => false };
const CODE = 'eyJmIjp7Im1vbnRocyI6W10sIkYiOnsiZDAiOlsiYSJdfX0sInQiOiJTZWNvbmQifQ', view = { f: { months: [], F: { d0: ['a'] } }, t: 'Second' };

// The scripts in the page's order, on a page that stands at `hash`, or on none. `home`: the code's own home is there (a downloaded presentation has not got it).
function page(on: { page?: boolean; file?: boolean; hash?: string; home?: boolean; state?: Any; portal?: Any } = {}) {
  const log: Any[] = [], hear: Record<string, (() => void)[]> = {}, later: (() => void)[] = [], w: Any = { PORTAL: on.portal ?? { filters, said: { say: (t: string) => log.push(`said: ${t}`) } } }; w.window = w;
  if (on.page) {
    const here = { hash: on.hash ?? '', protocol: 'https:', get href() { return `https://studio.example.com/app/${here.hash}`; } }; w.location = here; w.history = { state: on.state ?? null, replaceState(s: Any, _t: string, u: string) { w.history.state = s; log.push(['address', plain(s), u]); if (u[0] === '#') here.hash = u; } };
    w.document = { documentElement: { hasAttribute: () => !!on.file }, addEventListener: (n: string, f: () => void) => (hear[n] ??= []).push(f), removeEventListener: (n: string, f: () => void) => { hear[n] = hear[n]!.filter((x) => x !== f); } };
    w.addEventListener = (n: string, f: () => void) => (hear[n] ??= []).push(f); w.setTimeout = (f: () => void) => later.push(f);
  }
  vm.createContext(w); const run = (f: string) => vm.runInContext(text(`templates/${f}`), w, { filename: f });
  if (on.home !== false) run('anywhere-description-cleaned-written.js'); if (on.home !== false) w.PORTAL.anywhere = w.PORTAL.cutAnywhereDescriptionCleanedWritten;
  run('chapters-view-shown-linked.js'); run('chapters.js'); run('viewlink.js');
  return { w, P: w.PORTAL as Any, log, hear, tell: (n: string) => (hear[n] ?? []).slice().forEach((f) => f()), wait: () => later.splice(0).forEach((f) => f()) };
}

test('the names hang where they hung, in their order, on a page and without one', () => {
  const N = page().P, D = page({ page: true }).P, F = page({ page: true, file: true, home: false }).P, pure = ['MOST', 'clean', 'code', 'read', 'of', 'address', 'base', 'take', 'put'];
  assert.deepEqual(Object.keys(N.viewlink), pure); assert.deepEqual(Object.keys(D.viewlink), [...pure, 'here', 'catch', 'behind', 'on']); assert.deepEqual(Object.keys(F.viewlink), pure);
  assert.deepEqual(Object.keys(N.chapters), ['view', 'on']); for (const P of [D, F]) assert.deepEqual(Object.keys(P.chapters), ['view', 'on', 'go', 'back', 'first', 'now']);
});
test('nothing of the page is asked while the scripts load: none of it has to be there yet', () => {
  const asked: string[] = [], watch = new Proxy({} as Any, { get: (o, k) => { if (!(k in o) && !String(k).startsWith('cut')) asked.push(String(k)); return o[k]; } }); page({ portal: watch, home: false }); assert.deepEqual(asked, []);
});
test('what is asked of the page is looked for at each asking', () => {
  const { P } = page({ portal: {}, home: false }); assert.equal(P.chapters.on('slide'), true); assert.deepEqual(plain(P.chapters.view({ f: { d0: ['a'] } }, null, 1)), { months: [], F: { d0: ['a'] } });
  P.core = { tab: null, row: () => { throw new Error('asked before its table is there'); } }; assert.equal(P.chapters.on('slide'), true);
  P.core = { tab: {}, row: (k: string) => k === 'chap', surface: (s: string) => `<${s}>`, allowed: (k: string, s: string) => `${k} ${s}` }; assert.equal(P.chapters.on('dash'), 'chap <dash>'); P.core.row = () => null; assert.equal(P.chapters.on('dash'), true);
  P.filters = { rule: (v: Any) => !!v.last, clean: (v: unknown) => v }; P.sviews = { fOf: (f: Any) => ['kept', f] }; assert.deepEqual(plain(P.chapters.view({ f: { d0: { last: 3 } } }, null, 1)), ['kept', { months: [], F: { d0: { last: 3 } } }]);
  assert.deepEqual(plain(P.viewlink.clean({ f: { F: { d0: 'x' } } })), { f: { months: [], F: { d0: 'x' } } }); P.filters.clean = () => null; assert.deepEqual(plain(P.viewlink.clean({ f: { F: { d0: 'x' } } })), { f: { months: [], F: {} } });
});
test('a page without the home of the code writes no link and reads none, and does once it is there', () => {
  const { P } = page({ home: false }); assert.equal(P.viewlink.code(view), ''); assert.equal(P.viewlink.read(CODE), null); assert.equal(P.viewlink.address('https://studio.example.com/', 'page-abcd', view), ''); assert.equal(P.viewlink.base({ protocol: 'blob:', own: 'https://own.example.com/' }), '');
  P.anywhere = page().P.anywhere; assert.equal(P.viewlink.code(view), CODE); assert.deepEqual(plain(P.viewlink.read(CODE)), view); assert.equal(P.viewlink.base({ protocol: 'blob:', own: 'https://own.example.com/' }), 'https://own.example.com/');
});
test('an address that holds a view is caught as the script loads: the plain address stands, and the page is handed the view once', () => {
  const { P, log } = page({ page: true, hash: `#page-abcd?view=${CODE}` }); assert.deepEqual(log, [['address', { view9: CODE }, '#page-abcd']]); assert.deepEqual(plain(P.viewlink.take('page-abcd')), view); assert.equal(P.viewlink.take('page-abcd'), null);
  assert.equal(P.viewlink.here(), 'https://studio.example.com/app/'); P.viewlink.behind(); assert.deepEqual(log[1], ['address', null, 'https://studio.example.com/app/#page-abcd']);
});
test('read again it shows again, a broken link says so, one for a dashboard that is not here too, and a second link takes its place', () => {
  const again = page({ page: true, hash: '#page-abcd', state: { view9: CODE } }); assert.deepEqual(plain(again.P.viewlink.take('page-abcd')), view);
  const broken = page({ page: true, hash: '#page-abcd?view=e' }); broken.wait(); assert.deepEqual(broken.log, [['address', null, '#page-abcd'], 'said: This link could not be read whole: the page opens as it does by itself.']);
  const gone = page({ page: true, hash: `#page-abcd?view=${CODE}` }); gone.P.shell = { shown: { h: 'home' } }; gone.tell('portal:route'); gone.wait(); assert.equal(gone.log[1], 'said: The dashboard of this link is not in this browser.'); assert.equal(gone.P.viewlink.take('page-abcd'), null);
  gone.w.location.hash = `#page-wxyz?view=${CODE}`; gone.tell('hashchange'); assert.deepEqual(plain(gone.P.viewlink.take('page-wxyz')), view);
});
test('a downloaded presentation catches nothing and hears nothing of an address', () => {
  const { P, log, hear } = page({ page: true, file: true, home: false, hash: `#page-abcd?view=${CODE}` }); assert.deepEqual(log, []); assert.equal(P.viewlink.take('page-abcd'), null); assert.equal((hear.hashchange ?? []).length, 1);      // the one is that of the way back
});
test('the rules are read before both files that ask them, and every file that carries one carries them', () => {
  const html = text('templates/shell.html'), tag = (id: string) => new RegExp(`<script id="${id}" data-part>([\\s\\S]*?)</script>`).exec(html)!, chapters = tag('shell-chapters'), kpi = tag('view-lib-kpi');
  assert.equal(chapters[1]!.trim(), '/*@include chapters-view-shown-linked.js*/\n/*@include chapters.js*/'); assert.ok(chapters.index < kpi.index); assert.ok(kpi[1]!.includes('/*@include viewlink.js*/'));
  const row = (f: string) => text('engine/scripts.json').split('\n').find((l) => l.includes(`"file": "${f}"`))!; for (const f of ['chapters-view-shown-linked.js', 'viewlink.js']) assert.doesNotMatch(row(f), /viewer|handed|asked/);      // a downloaded dashboard has neither
});
