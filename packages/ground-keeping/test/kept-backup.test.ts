// A backup made by one build is put back by another, also one of years ago: the names that go along, the document's form, its file's name and what counts as a backup stand here written out, letter by letter.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { workBackup, type Backup } from '../src/index.ts';

const NOW = '2027-01-01T09:30:05.250Z';
// a small store whose names stand in an order, which may be full, refused, or stop after so many askings
function page(small: Record<string, string> = {}, o: { refused?: boolean; stops?: number; workspace?: ((doc: unknown) => unknown) | null } = {}) {
  const m = new Map(Object.entries(small)), log: string[] = []; let asked = 0;
  const ask = (what: string): void => { log.push(what); if (o.stops !== undefined && ++asked > o.stops) throw new Error('It stops.'); };
  const set = workBackup({
    small: () => { if (o.refused) throw new Error('The browser refuses it.'); return { get length() { ask('length'); return m.size; }, key: (i) => { ask(`key ${i}`); return [...m.keys()][i] ?? null; }, getItem: (k) => { ask(`get ${k}`); return m.get(k) ?? null; }, setItem: () => { throw new Error('nothing is written here'); }, removeItem: () => { throw new Error('nothing is removed here'); } }; },
    now: () => NOW, apart: () => o.workspace ?? null,
    renamed: (k) => (k.indexOf('dtc-') !== 0 ? k : k === 'dtc-portal:flow' ? 'portal.flow' : k.indexOf('dtc-portal:') === 0 ? `portal.edit:${k.slice(11)}` : k === 'dtc-theme' ? 'portal-theme' : `portal.${k.slice(4)}`),
  });
  return { set, log };
}

test('which names go along: every name that begins with "portal." or "portal-", but "portal-normal", in the order of the alphabet', () => {
  const { set } = page({ 'portal.slides': '1', other: '2', 'portal-theme': '3', 'portal-normal': '4', portal: '5', 'my.portal.x': '6', 'portal.actions': '7', 'portal-normal2': '8' });
  assert.deepEqual(set.keys(), ['portal-normal2', 'portal-theme', 'portal.actions', 'portal.slides']);
});
test('a store that is refused names nothing; one that stops halfway gives what was found until then', () => {
  assert.deepEqual(page({ 'portal.a': '1' }, { refused: true }).set.keys(), []);
  assert.deepEqual(page({ 'portal.b': '1', 'portal.a': '2', 'portal.c': '3' }, { stops: 4 }).set.keys(), ['portal.a', 'portal.b']);
});
test('what is held under them is taken as it lies; a store that stops there is not caught, so no half backup is made', () => {
  const now = page({ 'portal.slides': '[1]', x: 'y', 'portal-theme': 'dark' }); assert.deepEqual(now.set.held(), { 'portal-theme': 'dark', 'portal.slides': '[1]' });
  assert.deepEqual(now.log.slice(-2), ['get portal-theme', 'get portal.slides']); assert.deepEqual(page({ 'portal.a': '1' }, { refused: true }).set.held(), {});
  assert.throws(() => page({ 'portal.a': '1' }, { stops: 3 }).set.held(), /It stops\./);
});
test('the document: kind, v, when, app, local, kept, in this order, and its file\'s name', () => {
  const { set } = page(); assert.equal(JSON.stringify(set.form('Madav Studio', { 'portal.slides': '[]' }, { 'page:ab': { n: 1 } })), `{"kind":"portal.backup","v":1,"when":"${NOW}","app":"Madav Studio","local":{"portal.slides":"[]"},"kept":{"page:ab":{"n":1}}}`);
  assert.equal(set.fileName('madav-studio'), 'madav-studio-backup-2027-01-01.json');
});
test('what it counts, each under the name it is kept under', () => {
  const { set } = page(), doc = (local: Record<string, string>, kept: Record<string, unknown>, head?: unknown): Backup => ({ kind: 'portal.backup', when: NOW, local, kept, head }), n = (d: Backup): number[] => set.count(d).map((x) => x[1]);
  assert.deepEqual(set.count(doc({ 'portal.company': '{}', 'portal.slides': '[1,2,3]', 'portal.widgets': '{"a":1,"b":2}', 'portal.saved-filters': '{"a":1}', 'portal.actions': '[1,2]' }, { 'page:ab': 1, 'page:cd': 1, company: 1, 'company|x': 1, 'theme:a': 1, chargeback: 1, hero: 1 }, { sections: { own: [1, 2] } })),
    [['Design themes', 1], ['Uploaded files', 3], ['Pages from files', 2], ['Sections of your own', 2], ['Slides of your own', 3], ['Pages with KPIs arranged', 2], ['Saved filters', 1], ['Actions and decisions', 2]]);
  assert.deepEqual(n(doc({}, {})), [0, 0, 0, 0, 0, 0, 0, 0]); assert.deepEqual(n(doc({ 'portal.company': '{}' }, {})), [1, 0, 0, 0, 0, 0, 0, 0]); assert.deepEqual(n(doc({}, { company: 1 })), [1, 0, 0, 0, 0, 0, 0, 0]); assert.deepEqual(n(doc({}, { 'company|example': 1 })), [1, 0, 0, 0, 0, 0, 0, 0]);
  assert.deepEqual(n(doc({ 'portal.slides': '{x', 'portal.widgets': '[', 'portal.saved-filters': '5', 'portal.actions': '{"length":4}' }, {})), [0, 0, 0, 0, 0, 0, 0, 0], 'what cannot be read counts as none'); assert.deepEqual(n(doc({ 'portal.slides': '"abc"', 'portal.widgets': '"abc"', 'portal.saved-filters': 'null' }, {})), [0, 0, 0, 0, 0, 0, 0, 0], 'nor does a text');
});

const read = (doc: unknown, workspace: ((doc: unknown) => unknown) | null = null) => page({}, { workspace }).set.read(typeof doc === 'string' ? doc : JSON.stringify(doc));
test('what is a backup where there is no workspace: kind "portal.backup" or the older "dtc-backup", with its two lists', () => {
  for (const kind of ['portal.backup', 'dtc-backup']) { const got = read({ kind, v: 1, when: NOW, app: 'x', local: { 'portal.slides': '[1]' }, kept: { a: 1 } }); assert.equal(got.ok, true, kind); assert.deepEqual(got.doc, { kind, v: 1, when: NOW, app: 'x', local: { 'portal.slides': '[1]' }, kept: { a: 1 } }); }
  for (const no of ['{', '', 'null', '5', '[]', '"x"', { kind: 'portal.workspace', local: {}, kept: {} }, { kind: 'portal.kpis', local: {}, kept: {} }, { kind: 'dtc-kpis' }, { kind: 'portal.backup', local: {} }, { kind: 'portal.backup', kept: {} }, { kind: 'portal.backup', local: [], kept: {} }, { kind: 'portal.backup', local: {}, kept: [] }, { kind: 'portal.backup', local: 'x', kept: {} }, { kind: 'portal.backup', local: {}, kept: 5 }]) assert.equal(read(no).ok, false, JSON.stringify(no));
});
test('with a workspace its own way takes the document apart, and what it says is none is none', () => {
  const got = read({ kind: 'portal.workspace', v: 3, more: 1 }, (d) => ({ when: 'then', local: { 'portal.a': '1' }, kept: { b: 2 }, head: { n: (d as { v: number }).v } }));
  assert.deepEqual(got, { doc: { kind: 'portal.workspace', when: 'then', local: { 'portal.a': '1' }, kept: { b: 2 }, head: { n: 3 } }, ok: true });
  assert.equal(read({ kind: 'portal.backup', local: {}, kept: {} }, () => null).ok, false); const seen: unknown[] = []; read('{x', (d) => { seen.push(d); return null; }); assert.deepEqual(seen, [null], 'a file that says nothing is asked about too');
});
test('older names are read under the names of today; what stands under today\'s name comes first, and only texts of the app\'s own are taken', () => {
  const old = { kind: 'dtc-backup', local: { 'dtc-slides': '[1]', 'dtc-portal:flow': '[2]', 'dtc-portal:vision': '{}', 'dtc-theme': 'dark', 'dtc-lang': 'fr', 'portal.lang': 'es', evil: 'x', 'portal.n': 5, 'portal.o': { a: 1 } }, kept: {} };
  assert.equal(JSON.stringify(read(old).doc.local), '{"portal.slides":"[1]","portal.flow":"[2]","portal.edit:vision":"{}","portal-theme":"dark","portal.lang":"es"}');
  assert.deepEqual(read({ kind: 'portal.backup', local: { 'portal.lang': 'es', 'dtc-lang': 'fr' }, kept: {} }).doc.local, { 'portal.lang': 'es' }, 'in whichever order they stand');
});
test('a backup made and read again is what was held', () => {
  const held = { 'portal.slides': '[{"id":"a"}]', 'portal-theme': 'dark', 'portal.lang': 'fr' }, made = page(held).set, got = read(JSON.stringify(made.form('x', made.held(), { 'page:ab': { rows: [[1]] } })));
  assert.equal(got.ok, true); assert.deepEqual(got.doc.local, held); assert.deepEqual(got.doc.kept, { 'page:ab': { rows: [[1]] } });
});
