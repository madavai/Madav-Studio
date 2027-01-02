// The forms a person's whole work is kept in, written out one by one: a letter changed here is work that does not open, or a dashboard that looks changed on every device. And what a made-up question does not reach.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { documentsPutAway, earlierVersions, ownWorkCarried, workspaceDocument, type OwnWorkAsk } from '../src/index.ts';
import { NOW, texts } from './handed-document.ts';

type Raw = any;
const D = workspaceDocument({ chance: () => 0.5, written: () => '2026-12-31T10:00:00.000Z', product: () => 'Madav Studio', rules: () => ({}) });
const HEAD = { v: 1, id: 'abcdef', name: 'N', made: 'm', changed: 'c', sections: { order: [], own: [], hidden: [], place: {} } };

test('the document: its name, its kind, its 26 parts in their order', () => {
  assert.deepEqual([D.KEY, D.KIND, D.V, D.OWN_MAX], ['portal.workspace', 'portal.workspace', 1, 48]);
  assert.equal(D.PARTS.map(([p, k]) => `${p}=${k}`).join(' '), 'company=portal.company admin=portal.admin site=portal.site themes=portal.themes pages=portal.pages slides=portal.slides canvas=portal.canvas layouts=portal.slide-layouts decks=portal.decks shelf=portal.shelf templates=portal.templates conversations=portal.assist '
    + 'arrangements=portal.widgets measures=portal.measures filters=portal.saved-filters bookmarks=portal.bookmarks labels=portal-labels show=portal.show notes=portal.notes story=portal.story actions=portal.actions activity=portal.trail slideviews=portal.slide-views settings.text=portal-prefs settings.face=portal-theme settings.language=portal.lang');
  assert.equal(Object.keys(D.doc({}, {}, HEAD)).join(), 'kind,v,id,name,made,changed,when,app,sections,settings,datasets,files,more', 'a document’s own names, in their order');
});
test('what is this device’s alone never goes into the document: 27 names, and whatever two tabs say to each other', () => {
  const alone = 'portal-normal portal.file-notes portal-whole portal.apart portal.workspace portal.bm-go portal.wall portal.presenter portal.recent portal.tpl-company portal.editor portal.icon-last portal.panel portal.quick portal.sums portal.offers portal.colour-last portal.dividers portal.watch portal.drive-keep portal.mine portal.canvas-db portal.canvas-new portal.saveas-said portal.unsaved portal.bringing portal.left'.split(' ');
  assert.equal(alone.length, 27); for (const k of [...alone, 'portal.pages-by', 'portal-by']) assert.equal(D.LOCAL(k), true, k);
  for (const k of [...D.PARTS.map((p) => p[1]), 'portal.newer', 'portal.by', 'portal.pages-byx', 'portal.example']) assert.equal(D.LOCAL(k), false, k);
  for (const [k, is] of [['portal.x', true], ['portal-x', true], ['portalx', false], ['my.portal.x', false], ['other', false]] as const) assert.equal(D.OWN.test(k), is, k);
});
test('a backup of every kind is read, an older one under the names of today, a later one is refused', () => {
  const local = { 'dtc-pages': '[1]', 'dtc-portal:flow': '1', 'dtc-portal:home': '2', 'portal.mine': 'x', 'dtc-workspace': '{"id":"abcdef1","name":"Mine"}' };
  for (const kind of ['portal.backup', 'dtc-backup']) { const a = D.apart({ kind, local, kept: { 'page:a': 1 } })!; assert.deepEqual(a.local, { 'portal.pages': '[1]', 'portal.flow': '1', 'portal.edit:home': '2' }); assert.deepEqual([a.head.id, a.head.name, a.kept], ['abcdef1', 'Mine', { 'page:a': 1 }]); }
  for (const kind of ['portal.workspace', 'dtc-workspace']) assert.deepEqual(D.apart({ kind, v: 1, pages: [1], settings: { face: 'dark' } })!.local, { 'portal.pages': '[1]', 'portal-theme': 'dark' });
  assert.equal(D.apart({ kind: 'portal.workspace', v: 2 }), null); assert.equal(D.apart({ kind: 'other', v: 1 }), null);
});
test('there and back: what is kept is the document, and the document is what is kept', () => {
  const loc = { 'portal.pages': '[{"id":"a1"}]', 'portal.canvas': '{"a":1}', 'portal-theme': 'dark', 'portal.lang': 'fr', 'portal.newer': '{"b":2}', 'portal.decks': '5' }, kept = { 'page:a1': { data: 1 }, company: { logo: 1 }, 'deckend:cover-abcd': { a: 1 } };
  const d = D.doc(loc, kept, HEAD), a = D.apart(JSON.parse(JSON.stringify(d)))!; assert.deepEqual(a.local, loc); assert.deepEqual(a.kept, kept); assert.deepEqual(Object.keys(d.files), ['company', 'deckend:cover-abcd'], 'files apart from figures'); assert.equal(a.head.id, 'abcdef');
});
test('a file’s own bytes are left as they are; a value JSON has no word for is counted and left out', () => {
  const b = new Float64Array([NaN, 1]), a = D.clean({ local: {}, kept: { a: { b, n: NaN, f: () => 1 } } })!; assert.equal(a.kept.a.b, b); assert.ok(Number.isNaN(b[0])); assert.equal(a.out, 2); assert.equal(D.clean({ local: {}, kept: { a: b.buffer } })!.out, 0);
  const B = new Blob(['x']); assert.equal(D.clean({ local: {}, kept: { a: B } })!.kept.a, B); const own = Object.defineProperty({ ok: 1 }, '__proto__', { value: { bad: 1 }, enumerable: false, configurable: true, writable: true }); assert.equal(D.clean({ local: {}, kept: { a: own } })!.out, 1);
});
test('the mark of a piece, letter by letter: the same for every browser, drive and device', () => {
  const p = { key: 'page-a1', ids: ['a1'], recs: ['page:a1'] }, loc = { 'portal.pages': '[{"id":"a1","title":"Sales","seen":"2026-12-30"}]', 'portal.widgets': '{"page-a1":{"b":2,"a":[1,null]},"page-b2":1}' };
  assert.equal(D.markOf(D.parts(p, null, loc), [D.said({ name: 'sales.xlsx', when: '2026-12-01' })]), 'md7sb727w23f'); assert.equal(D.pieceOf(['a1'], loc).mark, '9p4ahdd7qxtn');
  const other = { 'portal.widgets': '{"page-b2":1,"page-a1":{"a":[1,null],"b":2}}', 'portal.pages': '[{"seen":"2027-01-01","title":"Sales","id":"a1"}]' }; assert.equal(D.markOf(D.parts(p, null, other), ['sales.xlsx|2026-12-01']), 'md7sb727w23f', 'whatever order it was written in, whenever it was last opened');
  assert.equal(D.markOf({}, ['', '']), ''); assert.equal(D.said(null), ''); assert.deepEqual(D.pieceOf(['a1'], { 'portal.mine': '{"a1":1}', 'portal.shelf': '[{"id":"a1"}]' }), { local: {}, mark: '' }, 'what was carried last, and what is put away, is no part of it');
});
test('put away: seven days, thirty for what holds figures, its own number up to a year', () => {
  const S = documentsPutAway({ small: texts({}, '', []), file: false, now: () => NOW, read: Date.parse, written: (ms) => new Date(ms).toISOString(), text: (v) => String(v), placed: /^deck-/ });
  assert.deepEqual([S.days, S.daysOf('source'), S.daysOf('deck'), S.term({ days: 12 })], [7, 30, 7, 12]); assert.equal(S.left({ when: new Date(NOW - 6.5 * 864e5).toISOString() }), 1); assert.equal(S.left({ when: new Date(NOW - 7 * 864e5).toISOString() }), 0);
  const doc = {}, kept: string[] = [], K = documentsPutAway({ small: texts({}, '', kept), file: false, now: () => NOW, read: Date.parse, written: (ms) => new Date(ms).toISOString(), text: (v) => String(v ?? ''), placed: /^deck-/ }); assert.equal(K.keep({ archived: [{ key: 'deck-a', kind: 'deck', name: 'A', when: '2026-12-31', doc }] }), true);
  assert.equal(kept[0], 'set portal.shelf {"v":1,"archived":[{"key":"deck-a","kind":"deck","name":"A","note":"","when":"2026-12-31T00:00:00.000Z","doc":{}}],"deleted":[]}'); assert.equal(K.keep({}), true); assert.equal(kept[1], 'remove portal.shelf', 'an empty shelf leaves nothing behind');
  const F = documentsPutAway({ small: () => { throw new Error('asked'); }, file: true, now: () => NOW, read: Date.parse, written: String, text: String, placed: /./ }); assert.equal(F.keep({}), false); assert.deepEqual(F.read(), { v: 1, archived: [], deleted: [] }, 'a downloaded file asks for nothing');
});
const at = (t: Raw, back: number): Raw => { const d = new Date(t); d.setDate(d.getDate() - back); return Number.isNaN(+d) ? null : { year: d.getFullYear(), month: d.getMonth(), date: d.getDate(), hour: 0, minute: 0 }; };
const V = earlierVersions({ store: () => ({}) as Raw, sources: () => ({ SHEET_LISTS: ['w'], MAPS: ['said'] }) as Raw, small: texts({}, '', []), between: () => null, now: () => 1000, written: () => 'now', chance: () => 0.5, read: Date.parse, time: (t) => +new Date(t), day: at });
test('earlier versions: thirty days, their name in the store, a day in the reader’s own hours', () => {
  assert.deepEqual([V.DAYS, V.WAS], [30, 'was:']); assert.equal(V.dayOf(new Date(2026, 0, 5, 23, 59)), '2026-01-05'); assert.equal(V.dayOf(new Date(2026, 9, 10)), '2026-10-10'); assert.equal(V.dayOf('no day'), '');
  assert.deepEqual(V.keep([{ id: 'a', at: new Date(2026, 11, 29, 9).toISOString(), left: new Date(2026, 11, 30, 0, 1).toISOString() }], new Date(2026, 11, 31, 23)).keep.length, 1, 'what stood until yesterday stays');
});
test('a part is looked for within 2,000 entries of its place, and no further; four look-alikes at the most', () => {
  const part = [['first'], ['last']], far = (n: number): Raw[] => Array.from({ length: n }, (_, i) => [`r${i}`]), from = (l: Raw[], old: Raw[][] = [part, [['end']]], per = 9): string => V.recut(old, l, per).filter((x) => x.from >= 0).map((x) => x.from).join();
  assert.equal(from([...far(2000), ...part, ['x'], ['y']]), '0'); assert.equal(from([...far(2001), ...part, ['x'], ['y']]), '');
  const like = (): Raw[] => [['a'], ['no'], ['z']], tail: Raw[] = [['a'], ['yes'], ['z']]; assert.equal(from([['q'], ...like(), ...like(), ...like(), ...tail, ['w'], ['w']], [tail, [['end']]], 2), '0', 'the fourth is still read'); assert.equal(from([['q'], ...like(), ...like(), ...like(), ...like(), ...tail, ['w'], ['w']], [tail, [['end']]], 2), '', 'the fifth is not');
});
test('a list cut too small by many changes is cut evenly again: more than twice the even parts and two', () => {
  const asks = (sizes: number[]): number => {      // parts of these many rows stand in the store, and the first row is changed; four rows are an even part
    const n = sizes.reduce((a, x) => a + x, 0), rows = Array.from({ length: n }, (_, i) => [i]), put: Raw[] = [], q = (v: Raw): Raw => { const r: Raw = { result: v }; queueMicrotask(() => r.onsuccess?.()); return r; }, next = rows.map((r, i) => (i === 0 ? ['new'] : r)), even = (l: Raw[]): Raw[][] => Array.from({ length: Math.ceil(l.length / 4) }, (_, i) => l.slice(i * 4, i * 4 + 4));
    const W = earlierVersions({ store: () => ({}) as Raw, sources: () => ({ SHEET_LISTS: [], MAPS: [], bulk: (r: Raw) => [r.data.rows], rowsOf: () => n }) as Raw, small: texts({}, '', []), between: () => null, now: () => 1, written: () => '2026-12-31T10:00:00.000Z', chance: () => 0.5, read: Date.parse, time: Number, day: at });
    const was = { data: { rows: { n, parts: sizes.length, v: 'm', names: sizes.map((_, i) => `p${i}`), cuts: [sizes] } } }, T: Raw = { tail: '', key: (k: string) => k, cut: (_: string, r: Raw) => ({ head: { ...r, data: { rows: { n, parts: even(r.data.rows).length } } }, parts: even(r.data.rows) }), mark: () => 'm', held: () => 'm', did: () => {}, drop: (_: Raw, __: string, from: number) => put.push(['drop', from]) };
    W.put({ get: (k: string) => q(k === 'a' ? was : undefined), put: (v: Raw, k: string) => put.push([k, v]), delete: () => {} }, T, 'a', { data: { rows: next } }, { was: { data: { rows } } }); return new Promise((ok) => { setTimeout(() => ok(put.find(([k]) => k === 'a')[1].data.rows.cuts[0].length), 5); }) as Raw;
  };
  return Promise.all([asks([1, 1, 1, 1, 1, 1, 1, 2]), asks([1, 1, 1, 1, 1, 1, 1, 1, 1])]).then((n) => assert.deepEqual(n, [8, 3]));
});
test('no room is told once, and a store that refuses says nothing of it', () => {
  const log: string[] = [], W = (mood: string): Raw => earlierVersions({ store: () => ({}) as Raw, sources: () => ({}) as Raw, small: texts({ 'portal.versions': '1' }, mood, log), between: () => null, now: () => 1, written: () => '2026-12-31T10:00:00.000Z', chance: () => 0.5, read: Date.parse, time: Number, day: at }); const a = W('');
  assert.deepEqual([a.told(), a.told(), W('refused').told()], [true, false, false]); assert.deepEqual(log, ['get portal.versions', 'remove portal.versions', 'get portal.versions', 'remove portal.versions']);
});
const own = (o: Partial<OwnWorkAsk> = {}): ReturnType<typeof ownWorkCarried> => ownWorkCarried({ small: texts({}, '', []), you: () => 'ann', say: () => {}, pages: () => [], keeps: () => null, kept: () => null, ...o });
test('a kind is sent where it changed here, taken where the store holds a newer one, else left', () => {
  const W = own(), was = { at: 's1', sig: W.sign('a') }, turn = (...a: Parameters<typeof W.turn>): string => W.turn(...a).act;
  assert.equal(turn(null, 'a', '', true), 'send', 'the first time, what is here'); assert.equal(turn(null, '', '', true), '', 'nothing anywhere'); assert.equal(turn(null, '', 's1', true), 'take', 'the first time, what another device carried'); assert.equal(turn(was, 'b', 's1', true), 'send'); assert.equal(turn(was, 'b', 's2', true), 'send', 'changed here and there: sent, and the store joins it'); assert.equal(turn(was, '', 's2', true), 'send', 'taken away here');
  assert.equal(turn(was, 'a', 's1', true), ''); assert.equal(turn(was, 'a', 's2', true), 'take'); assert.equal(turn(was, 'a', 's2', false), '', 'a kind that is carried up alone'); assert.equal(turn(was, 'a', '', true), ''); assert.equal(W.turn(was, 'b', '', true).sig, W.sign('b')); assert.equal(W.turn(was, 'a', 's2', true).sig, was.sig);
});
test('what is sent, what is remembered after, and the words of a refusal', () => {
  const W = own(), txt = (v: Raw): string => `<${v}>`; assert.deepEqual([W.sent([1], null), W.sent(null, { at: 's1', sig: '' })], [{ v: [1], base: '' }, { v: null, base: 's1' }]); assert.deepEqual(W.holds({ at: 's2', v: 5 }, txt, 'mine'), { at: 's2', sig: 'mine' }); assert.deepEqual(W.holds({ at: 's2', v: 5 }, txt, null), { at: 's2', sig: W.sign('<5>') }); assert.deepEqual(W.holds({ at: 's2', v: 5 }, txt, ''), { at: 's2', sig: '' });
  assert.equal(W.refused({ status: 413 }), 'Some of your own work is too large for your store: it stays in this browser.'); for (const j of [null, undefined, {}, { status: 500 }]) assert.equal(W.refused(j), ''); assert.equal(W.REC, 'portal.mine'); assert.equal(W.sign('abc'), '3.375fut'); assert.equal(W.sign(null), '0.45h');
});
test('what was carried for somebody else is not taken for this person’s: another name signed in starts anew', () => {
  const kept = { 'portal.mine': '{"you":"ann","k":{"boards":{"at":"s1","sig":"1.a"}}}' }, rec = (you: string): Raw => own({ small: texts(kept, '', []), you: () => you }).rec();
  assert.deepEqual(rec('ann').k, { boards: { at: 's1', sig: '1.a' } }); assert.deepEqual(rec('ben'), { you: 'ben', k: {} });
});
test('a source is carried with when it was set aside only where it was', async () => {
  const out = (await own({ pages: () => [{ id: 'a', when: 'w', title: 'A' }, { id: 'b', when: 'w', title: 'B', aside: 't' }], keeps: () => ({ typed: () => true, older: (p: Raw) => !!p.aside }), kept: () => () => Promise.resolve({ data: 1 }) }).sources())!;
  assert.deepEqual(out, { a: { at: 'w', title: 'A', file: '', data: 1 }, b: { at: 'w', title: 'B', file: '', data: 1, aside: 't' } });
});
test('an older backup that holds a name twice: what stands under the name of today wins, whichever came first', () => {
  for (const local of [{ 'portal.pages': '[2]', 'dtc-pages': '[1]' }, { 'dtc-pages': '[1]', 'portal.pages': '[2]' }]) assert.deepEqual(D.apart({ kind: 'dtc-backup', local, kept: {} })!.local, { 'portal.pages': '[2]' });
});
test('a document laid beside that has no default design theme keeps its band under its own name', () => {
  assert.deepEqual(D.beside({ local: {}, kept: { hero: { a: 1 } }, head: HEAD }), { hero: { a: 1 } });
});
test('a save that makes no version leaves no part behind that no version names', async () => {
  const put: string[] = [], now = '2026-12-31T10:00:00.000Z', was = { data: { rows: { n: 2, parts: 2, v: 'm', names: ['p0', 'p1'], cuts: [[1, 1]] } } }, index = [{ id: 'v1', at: now, left: now, made: null, rows: 2, names: ['p1'] }], stands: Raw = { a: was, 'was:a': index, 'a#0': [[1]], 'a#1': [[2]] };
  const W = earlierVersions({ store: () => ({}) as Raw, sources: () => ({ SHEET_LISTS: [], MAPS: [], bulk: (r: Raw) => [r.data.rows], rowsOf: () => 2 }) as Raw, small: texts({}, '', []), between: () => null, now: () => 1, written: () => now, chance: () => 0.5, read: Date.parse, time: (t) => +new Date(t), day: at });
  const T: Raw = { tail: '', key: (k: string) => k, cut: (_: string, r: Raw) => ({ head: { data: { rows: { n: 2, parts: 2 } } }, parts: r.data.rows.map((x: Raw) => [x]) }), mark: () => 'm', held: () => '', did: () => {}, drop: () => {} };
  await new Promise<void>((ok) => { W.put({ get: (k: string) => { const r: Raw = { result: stands[k] }; queueMicrotask(() => r.onsuccess?.()); return r; }, put: (_: Raw, k: string) => put.push(k), delete: () => {} }, T, 'a', { data: { rows: [[8], [9]] } }, {}, () => ok()); });
  assert.deepEqual(put.filter((k) => k.startsWith('was:a#')), ['was:a#p1'], 'the part the version names is kept for it, the other is not');
});
