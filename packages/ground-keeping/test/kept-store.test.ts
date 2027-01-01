// What a person has saved in this browser opens the same: the names of the databases, every form of a key, and the form of what is kept under it, letter by letter. They stand written out here and are
// never made from the code. Each is looked at both ways: what is written now, and what stood there already, found again. A test that is red here means: somebody's work would not be found again.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Browser, quiet, Window } from './browser.ts';

type Raw = any;
const rows = (b: Browser, name = 'portal.data'): Record<string, Raw> => Object.fromEntries([...b.base(name).rows].sort(([a], [z]) => (a < z ? -1 : 1))), lay = (b: Browser, o: Record<string, Raw>, name = 'portal.data'): void => { for (const [k, v] of Object.entries(o)) b.base(name).rows.set(k, v); };
const A = { when: '2026-05-02T10:00:00.000Z', data: { rows: [['Lyon', 4], ['Oslo', 6], ['Rome', 9]], title: 'Cities', checks: 2 } };
const HEAD = { when: '2026-05-02T10:00:00.000Z', data: { rows: { n: 3, parts: 2, v: 'm1' }, title: 'Cities', checks: 2 }, tile: { n: 3 }, health: { on: 2 } };
const IN_PARTS = { 'page:abcd|/app': HEAD, 'page:abcd#0|/app': [['Lyon', 4], ['Oslo', 6]], 'page:abcd#1|/app': [['Rome', 9]] }, WHOLE = { ...HEAD, data: A.data };
const typed = { base: '1', when: '2026-05-02T10:00:00.000Z' };

test('the database portal.data with its one store uploads, and a file of a kind under <kind>|<path>', async () => {
  const b = new Browser(), w = new Window(b); await w.store.keep({ when: '1', data: 5 }, 'team'); await w.store.keep({ when: '2', data: 6 });
  assert.equal(b.log.find((l) => l.startsWith('open')), 'open portal.data uploads'); assert.deepEqual(rows(b), { 'chargeback|/app': { when: '2', data: 6 }, 'team|/app': { when: '1', data: 5 } });
  const c = new Browser(); lay(c, { 'team|/app': { when: '1', data: 5 }, 'team|/other': { when: '9', data: 0 }, 'chargeback|/app': { when: '2', data: 6 } }); const v = new Window(c);
  assert.deepEqual([await v.store.kept('team'), await v.store.kept()], [{ when: '1', data: 5 }, { when: '2', data: 6 }]);
});
test('a source: its head under page:<id>|<path>, its parts under page:<id>#<n>|<path>', async () => {
  const b = new Browser(), w = new Window(b); await w.store.keep(A, 'page:abcd'); const now = rows(b), mark = now['page:abcd|/app'].data.rows.v;
  assert.match(mark, /^[a-z0-9]{9,20}$/); now['page:abcd|/app'].data.rows.v = 'm1'; assert.deepEqual(now, IN_PARTS);
  const c = new Browser(); lay(c, { ...IN_PARTS, 'was:page:abcd|/app': [{ id: '1' }], 'unsaved:page:abcd|/app': typed }); const v = new Window(c);
  assert.deepEqual(await v.store.kept('page:abcd'), WHOLE); assert.deepEqual(await v.store.head('page:abcd'), HEAD); assert.deepEqual(await v.store.everything(), { 'page:abcd': WHOLE });
});
test('a source kept whole before there were parts opens, and is cut the next time it is kept', async () => {
  const b = new Browser(); lay(b, { 'page:abcd|/app': A }); const w = new Window(b), got = await w.store.kept('page:abcd'); assert.deepEqual(got, A); assert.deepEqual(rows(b), { 'page:abcd|/app': A });
  await w.store.keep(got, 'page:abcd'); assert.deepEqual(Object.keys(rows(b)), ['page:abcd#0|/app', 'page:abcd#1|/app', 'page:abcd|/app']); assert.deepEqual((await new Window(b).store.kept('page:abcd')).data, A.data);
});
test('in an artifact every key ends in |artifact', async () => {
  const b = new Browser(), w = new Window(b, { inArtifact: true, path: '/v2' }); await w.store.keep({ when: '1' }, 'team'); assert.deepEqual(Object.keys(rows(b)), ['team|artifact']); assert.equal(w.store.versions.tail, '|artifact');
});
test('the older database dtc-portal-data is moved into portal.data once, and goes', async () => {
  const b = new Browser(), old = { 'team|/app': { when: '1' }, 'page:abcd|/app': A, 'hero|/other': { when: '2' } }; lay(b, old, 'dtc-portal-data'); const w = new Window(b);
  assert.deepEqual(await w.store.kept('team'), { when: '1' }); assert.deepEqual(rows(b), old); assert.ok(!b.bases.has('dtc-portal-data')); assert.equal(b.log.filter((l) => l === 'unmake dtc-portal-data').length, 1);
  // another window, and this one loaded again, look for it no more
  b.log = []; lay(b, { 'team|/app': { when: '0' } }, 'dtc-portal-data'); assert.deepEqual(await new Window(b).store.kept('team'), { when: '1' }); assert.ok(!b.log.some((l) => l.includes('dtc-portal-data'))); assert.deepEqual(rows(b), old);
});
test('the older database is not let go where its records could not be written', async () => {
  const b = new Browser(); lay(b, { 'team|/app': { when: '1', data: 'x'.repeat(500) } }, 'dtc-portal-data'); b.room = 100; assert.equal(await new Window(b).store.kept('team'), null);
  assert.deepEqual(rows(b, 'dtc-portal-data'), { 'team|/app': { when: '1', data: 'x'.repeat(500) } }); assert.deepEqual(rows(b), {});
});
test('typed and not saved: unsaved:<id>|<path>, its parts unsaved:<id>#<six figures>|<path>', async () => {
  const b = new Browser(), w = new Window(b); assert.equal(await w.store.unsaved.put('page:abcd', typed, 0, [{ k: 'put', t: 'Nice' }]), true); assert.equal(await w.store.unsaved.put('page:abcd', typed, 1, [{ k: 'put', t: 'Metz' }]), true);
  const { by } = rows(b)['unsaved:page:abcd|/app']; assert.match(by, /^[a-z0-9]{8}$/); assert.deepEqual(rows(b), { 'unsaved:page:abcd#000000|/app': [{ k: 'put', t: 'Nice' }], 'unsaved:page:abcd#000001|/app': [{ k: 'put', t: 'Metz' }], 'unsaved:page:abcd|/app': { ...typed, by } });
  const c = new Browser(); lay(c, { 'unsaved:page:abcd|/app': { ...typed, by: 'w1' }, 'unsaved:page:abcd#000000|/app': [1], 'unsaved:page:abcd#000001|/app': [2], 'unsaved:page:abcd|/other': { ...typed, by: 'w2' }, 'unsaved:page:abcd#000002|/other': [3] });
  assert.deepEqual(await new Window(c).store.unsaved.get('page:abcd', '1'), { head: { ...typed, by: 'w1' }, parts: [[1], [2]] });
});
test('beside another window\'s it stands under unsaved:<id>~<mark>, and put aside under unsaved:<id>~<the figures of its time>', async () => {
  const b = new Browser(), w = new Window(b), v = new Window(b); await w.store.unsaved.put('page:abcd', typed, 0, [1]); assert.equal(await v.store.unsaved.put('page:abcd', typed, 0, [2]), false); assert.equal(await v.store.unsaved.put('page:abcd', typed, 0, [2]), true);
  const mine = /unsaved\.last\.([a-z0-9]{8})/.exec([...v.locks].join())![1]; assert.deepEqual(Object.keys(rows(b)), [`unsaved:page:abcd#000000|/app`, `unsaved:page:abcd|/app`, `unsaved:page:abcd~${mine}#000000|/app`, `unsaved:page:abcd~${mine}|/app`]);
  await w.store.unsaved.aside('page:abcd'); assert.deepEqual(Object.keys(rows(b)), ['unsaved:page:abcd~20260502100000000#000000|/app', 'unsaved:page:abcd~20260502100000000|/app', `unsaved:page:abcd~${mine}#000000|/app`, `unsaved:page:abcd~${mine}|/app`]);
});
test('a page that goes away: unsaved.last.<mark>.<id>, room beside it in unsaved.room, its marks in unsaved.window', async () => {
  const b = new Browser(), w = new Window(b); b.held = true; void w.store.unsaved.put('page:abcd', typed, 0, [{ t: 'Nice' }], 1); await quiet(); const mark = /unsaved\.last\.([a-z0-9]{8})/.exec([...w.locks].join())![1]!;
  assert.deepEqual([...b.small.keys()], ['unsaved.room', `unsaved.last.${mark}.page:abcd`]); assert.equal(b.small.get('unsaved.room'), ' '.repeat(65536)); assert.deepEqual([...w.visit], [['unsaved.window', mark]]); assert.ok(b.locks.has(`unsaved.last.${mark}`));
  assert.equal(b.small.get(`unsaved.last.${mark}.page:abcd`), `{"id":"page:abcd","head":{"base":"1","when":"2026-05-02T10:00:00.000Z","by":"${mark}"},"keep":0,"acts":[{"t":"Nice"}],"mine":[]}`);
});
for (const name of ['portal.unsaved', 'unsaved.last.w1.page:abcd']) test(`what an older page wrote as it went away is found again: ${name}`, async () => {
  const b = new Browser(), w = new Window(b); b.small.set(name, `{"id":"page:abcd","head":{"base":"1","when":"2026-05-02T10:00:00.000Z"},"keep":0,"acts":[{"t":"Nice"}]}`);
  assert.deepEqual(await w.store.unsaved.get('page:abcd', '1'), { head: typed, parts: [[{ t: 'Nice' }]] }); assert.ok(!b.small.has(name)); assert.deepEqual(rows(b), { 'unsaved:page:abcd#000000|/app': [{ t: 'Nice' }], 'unsaved:page:abcd|/app': typed });
});
test('the other windows are told of a record of files: portal.records-by, the kind and a word', async () => {
  const b = new Browser(), w = new Window(b); lay(b, { 'hero|/app': { objs: [1] } }); assert.deepEqual(await w.store.keep(null, 'hero', { join: (was: Raw) => ({ objs: [...was.objs, 2] }) }), { objs: [1, 2] }); assert.deepEqual(rows(b), { 'hero|/app': { objs: [1, 2] } }); assert.match(b.small.get('portal.records-by')!, /^hero [a-z0-9]{8}$/);
});
test('a source taken away goes with its parts and its earlier versions, was:<kind>, and nothing else does', async () => {
  const b = new Browser(), stay = { 'page:abcde|/app': { when: '1' }, 'was:page:abcde~1|/app': 1, 'page:abcd|/other': { when: '1' }, 'was:page:abcd|/other': 1, 'team|/app': 1 }; lay(b, { ...IN_PARTS, 'was:page:abcd|/app': [1], 'was:page:abcd~1|/app': 1, 'was:page:abcd#x|/app': 1, ...stay });
  await new Window(b).store.forget('page:abcd'); assert.deepEqual(rows(b), stay);
});
