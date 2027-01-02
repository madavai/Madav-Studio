// Three old files hand the page to what moved into packages/ground-keeping (step 53): `unsaved.js` its store, timer, clock and chance, `leftas.js` its two stores, `dbopen.js` the browser's database.
// The part's own tests cannot see what is handed in. Here the real scripts of the page are read on an empty page, in their order, and each thing of the page is looked at as it is asked.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const read = (file: string): string => fs.readFileSync(new URL(`../../../${file}`, import.meta.url), 'utf8'), old = (file: string): string => read(`old-studio/templates/${file}`);
const { names } = JSON.parse(read('apps/bridge/src/names.json')) as { names: Record<string, { offers: string[]; moved: string[]; asks: string[] }> }, shell = old('shell.html');
const page = (before: string, ...files: string[]) => { const box = vm.createContext({ log: [] as string[] }), run = (code: string): any => vm.runInContext(code, box); run(`globalThis.window = globalThis; globalThis.PORTAL = {}; ${before}`); for (const f of files) run(old(f)); return { run, log: box.log as string[] }; };
const flush = async (): Promise<void> => { for (let i = 0; i < 20; i += 1) await null; };

test('unsaved.js: the store is asked anew each time, and the page that goes away writes the last words at once', async () => {
  const { run, log } = page(`globalThis.HEARD = {}; globalThis.addEventListener = (k, f) => { log.push('hears ' + k); HEARD[k] = f; }; globalThis.document = { visibilityState: 'visible', addEventListener: globalThis.addEventListener };
    globalThis.setTimeout = (f, ms) => { log.push('later ' + ms); return 5; }; globalThis.clearTimeout = (t) => { log.push('forget ' + t); }; Math.random = () => 0.5;
    const store = (n) => ({ settle: () => log.push(n + ' settles'), room: () => true, put: (...a) => { log.push(n + ' put ' + JSON.stringify(a.slice(2)) + ' ' + Object.keys(a[1])); return Promise.resolve(true); }, get: () => Promise.resolve(null), drop: () => {}, aside: () => Promise.resolve() });
    PORTAL.ingest = { unsaved: store('first') }; PORTAL.sources = { when: (w) => 'on ' + w.slice(0, 10) }; globalThis.store = store;`, 'unsaved-sheet-typed-changes.js', 'unsaved.js');
  assert.deepEqual(log.splice(0), ['hears pagehide', 'hears visibilitychange', 'first settles'], 'what is done as the script loads, in its order'); assert.equal(run('Object.keys(PORTAL.unsaved).join()'), 'keeper,leaving,since,typed,mark,part,replay');
  run(`globalThis.W = ['Li']; globalThis.K = PORTAL.unsaved.keeper({ id: 'a', base: '1', take: (p) => { const n = p.reduce((a, x) => a + x.n, 0); return n === W.length ? null : { keep: p.length, acts: W.slice(n), n: W.length - n }; }, redo() {} }); PORTAL.unsaved.leaving((going) => log.push('told ' + going)); K.soon(); PORTAL.ingest.unsaved = store('second');`);
  assert.deepEqual(log.splice(0), ['forget 0', 'later 500']); run('HEARD.pagehide()'); assert.deepEqual(log.splice(0), ['forget 5', 'second put [0,["Li"],true,null] when,base,by', 'told true']);
  await flush(); run(`W.push('Lille'); HEARD.visibilitychange()`); assert.deepEqual(log.splice(0), [], 'the page is seen: nothing'); run(`document.visibilityState = 'hidden'; HEARD.visibilitychange()`); assert.deepEqual(log.splice(0), ['forget 5', 'second put [1,["Lille"],false] when,base,by', 'told false']);
  assert.equal(run(`PORTAL.unsaved.since({ when: new Date().toISOString() }) === String(new Date().getHours()).padStart(2, '0') + ':' + String(new Date().getMinutes()).padStart(2, '0')`), true); assert.match(run(`PORTAL.unsaved.since({ when: '2020-03-03T12:00:00.000Z' })`), /^on 2020-03-03, \d\d:\d\d$/); run('delete PORTAL.ingest; K.now(); K.back()');
});
test('leftas.js: each store by its own name, the presses of a person counted, and nothing of it in a downloaded file', () => {
  const before = (file: boolean): string => `globalThis.document = { documentElement: { hasAttribute: (n) => ${file} && n === 'data-file' } }; globalThis.HEARD = {}; globalThis.addEventListener = (k, f, first) => { log.push(k + ' ' + first); HEARD[k] = f; };
    for (const n of ['localStorage', 'sessionStorage']) { const m = {}; Object.defineProperty(globalThis, n, { get() { log.push(n); return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; log.push('set ' + k); }, removeItem: (k) => { delete m[k]; } }; } }); }`;
  const { run, log } = page(before(false), 'keeping-app-alone.js', 'leftas.js'); assert.deepEqual(log.splice(0), ['pointerdown true', 'keydown true', 'drop true'], 'no store is asked as it loads'); assert.equal(run('Object.keys(PORTAL.leftAs).join()'), 'hand,read,keep,stands,drop');
  run(`PORTAL.viewlink = { clean(v) { return this === PORTAL.viewlink && v ? { t: v.t } : null; }, behind() { log.push('behind'); } }; HEARD.keydown(); HEARD.pointerdown(); HEARD.drop();`); assert.equal(run('PORTAL.leftAs.hand()'), 3);
  run(`PORTAL.leftAs.stands('a', { v: { t: 'x' }, p: '', d: 't' })`); assert.deepEqual(log.splice(0), ['sessionStorage', 'sessionStorage', 'set portal.left']); run(`PORTAL.leftAs.drop('a')`); assert.deepEqual(log.splice(0), ['localStorage', 'localStorage']); assert.equal(run(`JSON.stringify(PORTAL.leftAs.read('a'))`), '{"v":{"t":"x","p":""},"d":"t"}');
  const file = page(before(true), 'leftas.js'); assert.deepEqual([file.log, file.run('Object.keys(PORTAL).join()')], [[], '']); assert.match(old('leftas.js'), /^\/\*app<\*\/\n[\s\S]*\n\/\*>app\*\/\n$/, 'the whole file stands between the marks a downloaded file leaves out'); assert.equal(old('leftas.js').split('app<*/').length, 2);
});
test('dbopen.js: the browser\'s database is asked by its two names inside the one try, in a tag that hands it to a downloaded presentation', async () => {
  const open = async (lay: string): Promise<string[]> => { const { run, log } = page(lay, 'dbopen-browser-database-opened.js', 'dbopen.js'); assert.deepEqual(log, [], 'nothing is asked as it loads'); run(`PORTAL.dbOpen('portal.data', ['uploads']).then((o) => log.push('came ' + Object.keys(o) + ' ' + o.made), (e) => log.push('failed ' + e.message))`); await flush(); return log; };
  const base = (name: string): string => `const q = {}; const IDB = { open(...a) { if (this !== IDB) throw new Error('asked of nobody'); log.push('open ' + a); Promise.resolve().then(() => { q.result = { createObjectStore: (s) => log.push('store ' + s) }; q.onupgradeneeded(); q.onsuccess(); }); return q; } }; Object.defineProperty(globalThis, 'indexedDB', { get() { log.push('asked'); ${name} } });`;
  assert.deepEqual(await open(base('return IDB;')), ['asked', 'asked', 'open portal.data,1', 'store uploads', 'came d,made true']); assert.deepEqual(await open(''), ['failed no store']); assert.deepEqual([...new Set(await open(base(`throw new Error('refused');`)))], ['asked', 'failed refused'], 'refused by its name: it is not asked to open');      // (a stand-in page asks a name that throws several times over)
  assert.ok(shell.includes('<script id="shell-dbopen" data-part>\n/*@include dbopen-browser-database-opened.js*/\n/*@include dbopen.js*/\n</script>')); assert.deepEqual(names.cutDbopenBrowserDatabaseOpened, { offers: [], moved: ['dbopen-browser-database-opened.js'], asks: ['dbopen.js'] }); assert.deepEqual(names.dbOpen!.offers, ['dbopen.js']);
});
