// The name a page's answers are kept under is worked out in packages/ground-keeping; the old view of a page (views/sheet.js) makes it and hands in what is the page's. These hold, with the two real scripts of the page, what the part's own tests cannot see:
// the old lines hand in the right things, none of them is asked as the scripts load, and each is asked anew at each call, for the shell hangs most of them long after these scripts were read.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

type Raw = any;
const read = (f: string): string => fs.readFileSync(new URL(`../../../old-studio/templates/${f}`, import.meta.url), 'utf8');
const MADE = 'views/lib/sheet-joined-source.js', OLD = 'views/sheet.js', NAME = 'mark01.<[["n"],["n"],[],"",null,[],null,[[{"to":"plan"},"mark02"]],["g:[[\\"x\\"]]"]]>';
const head = (): Raw => ({ title: 'Sales', rows: { v: 'mark01' }, cols: ['n'], sums: ['n'], dims: { g: ['x'] }, links: [{ to: 'plan' }] });

// The view as the page makes it, on a page that holds nothing else yet, and every question to the shared name written down.
function view() {
  const asked: string[] = [], home: Raw = {}, el = (): Raw => ({ appendChild() {}, className: '' });
  const P = new Proxy(home, { get: (o, k) => { asked.push(String(k)); return o[k]; } }); let make: Raw = null; home.view = (name: string, f: Raw) => { assert.equal(name, 'sheet'); make = f; };
  const box = vm.createContext({ document: { createElement: el }, location: { hash: '' }, setTimeout, Date }); vm.runInContext('var window = this;', box); box.PORTAL = P;
  vm.runInContext(read(MADE), box); vm.runInContext(read(OLD), box); assert.deepEqual([...new Set(asked)], ['view'], 'as the scripts load, nothing but their own home'); asked.length = 0;
  return { home, asked, make: () => { make({ getElementById: el }, {}); return [...new Set(asked.splice(0))]; } };
}
// What the page holds once it is all there. `read`: what was read ahead; `drawn`: the page as its engine was handed it.
function page(home: Raw) {
  const read: unknown[][] = [], drawn: Raw[] = [], sources: Raw = { ab12: head(), plan: { rows: { v: 'mark02' } } }, state: Record<string, string> = { ab12: 'reading' };
  const own = (me: () => Raw, f: (...a: Raw[]) => Raw) => function (this: unknown, ...a: Raw[]) { assert.equal(this, me(), 'asked of the one it stands on'); return f(...a); };
  home.ingest = { mark: own(() => home.ingest, (rows) => (rows.length ? 'mark03' : '')) }; home.ledger = { print: (v: unknown) => (typeof v === 'string' ? `<${v}>` : JSON.stringify(v)), once: (_: unknown, _k: string, f: () => string) => f() };
  home.sources = { PART: 100000, derive: own(() => home.sources, (b) => b), calledBy: () => [], dayAt: () => -1, renamed: () => null }; home.keptAnswers = { lines: own(() => home.keptAnswers, (...a) => { read.push(a); }) };
  home.shell = { pages: { data: (id: string) => sources[id] ?? null, state: (id: string) => state[id] ?? '', load: () => new Promise(() => {}) } }; home.figures = {}; home.names = {}; home.kpiLiveOf = () => ({ waking: '' });
  home.kpiHost = { described: () => ({ C: {}, DIMS: ['g'], measures: {} }), page: (o: Raw) => { drawn.push(o); } }; return { read, drawn, sources, state };
}

test('the view is made before anything of this is there, and asks for none of it then', () => {
  const v = view(), asked = v.make(); for (const k of ['ingest', 'ledger', 'sources', 'keptAnswers', 'shell']) assert.ok(!asked.includes(k), k); assert.ok(asked.includes('cutSheetJoinedSource'));
});
test('what is hung later is asked: the answers of a page whose rows are still read are read ahead under its name', () => {
  const v = view(); v.make(); const p = page(v.home); v.home.sheetWake('page-ab12'); assert.deepEqual(p.read, [['page-ab12', NAME]]);
});
test('the page that is drawn has the very name that was read ahead', () => {
  const v = view(), p = page(v.home); v.make(); v.home.sheetWake('page-ab12'); p.state.ab12 = ''; v.home.sheetWake('page-ab12'); assert.deepEqual(JSON.parse(JSON.stringify(p.drawn.map((o) => o.lines))), [{ id: 'page-ab12', made: NAME }]); assert.deepEqual(p.read, [['page-ab12', NAME]]);
});
test('each of them that is not there yet stops nothing and keeps nothing; the next call finds it', () => {
  for (const k of ['ingest', 'ledger', 'sources', 'keptAnswers']) {
    const v = view(); v.make(); const p = page(v.home), was = v.home[k]; if (k === 'ingest') p.sources.ab12.rows = [[1]]; v.home[k] = undefined; v.home.sheetWake('page-ab12'); assert.deepEqual(p.read, [], `${k} is not there`);
    v.home[k] = was; p.sources.cd34 = p.sources.ab12; p.state.cd34 = 'reading'; v.home.sheetWake('page-cd34'); assert.deepEqual(p.read, [['page-cd34', k === 'ingest' ? NAME.replace('mark01', 'mark03') : NAME]], `${k} came later`);
  }
  for (const [k, less] of [['ingest', {}], ['ledger', {}], ['keptAnswers', {}]] as [string, Raw][]) { const v = view(); v.make(); const p = page(v.home); if (k === 'ingest') p.sources.ab12.rows = [[1]]; v.home[k] = less; v.home.sheetWake('page-ab12'); assert.deepEqual(p.read, [], `${k} without what is asked of it`); }
});
test('a store that gives no mark, or cannot be asked for one, leaves the drawn page without a name, and the page is drawn', () => {
  for (const ingest of [undefined, {}, { mark: () => '' }]) { const v = view(), p = page(v.home); v.make(); p.sources.ab12.rows = [[1]]; p.state.ab12 = ''; v.home.ingest = ingest; v.home.sheetWake('page-ab12'); assert.deepEqual(p.drawn.map((o) => o.lines), [null]); }
});
test('another one in its place is asked from then on', () => {
  const v = view(); v.make(); const p = page(v.home), wake = (): unknown => { const id = `x${100 + p.read.length}`; p.sources[id] = p.sources.ab12; p.state[id] = 'reading'; v.home.sheetWake(`page-${id}`); return p.read.at(-1)?.[1]; }; assert.equal(wake(), NAME);
  v.home.ledger = { print: () => 'other', once: () => '' }; assert.equal(wake(), 'mark01.other'); v.home.sources.derive = (b: Raw) => ({ ...b, cols: [...b.cols, 'more'] }); v.home.ledger = { print: (t: unknown) => String(t), once: () => 'o' }; assert.match(String(wake()), /^mark01\.\[\["n","more"\],.*\["g:o"\]\]$/);
  v.home.sources.PART = 0; p.sources.ab12.dims.g = { length: 1 }; assert.match(String(wake()), /\["g:"\]\]$/); p.sources.ab12.dims.g = ['x', 'y']; v.home.sources.PART = 1; assert.match(String(wake()), /\["g:"\]\]$/, 'how long a part is'); v.home.sources.PART = 2; assert.match(String(wake()), /\["g:o"\]\]$/);
  p.sources.ab12.rows = [[1]]; v.home.ingest = { mark: () => 'mark09' }; assert.match(String(wake()), /^mark09\./); const last: unknown[] = []; v.home.keptAnswers = { lines: (id: string) => last.push(id) }; wake(); assert.equal(last.length, 1);
});
test('kept answers that stop are heard, a source that cannot be worked out is not', () => {
  const v = view(); v.make(); const p = page(v.home); v.home.sources.derive = () => { throw new Error('a column that is gone'); }; v.home.sheetWake('page-ab12'); assert.deepEqual(p.read, []);
  const w = view(); w.make(); page(w.home); w.home.keptAnswers.lines = () => { throw new Error('the kept answers stop'); }; assert.throws(() => w.home.sheetWake('page-ab12'), /the kept answers stop/);
});
