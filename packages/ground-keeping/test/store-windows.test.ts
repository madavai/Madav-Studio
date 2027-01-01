// What a person typed and what they kept is never lost in silence: a page loaded again, one that went away while the browser was busy, two windows, a store that is full, one that is refused, a private window.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Browser, quiet, Window } from './browser.ts';

type Raw = any;
const keys = (b: Browser): string[] => [...b.base('portal.data').rows.keys()].sort(), base = { base: '1', when: '2026-05-02T10:00:00.000Z' }, later = { ...base, when: '2026-05-02T10:05:00.000Z' }, typing = (got: Raw): Raw => got && got.parts.flat();
const A = (title: string, when = title): Raw => ({ when, data: { rows: [[1], [2], [3]], title } }), fails = async (p: Promise<unknown>): Promise<string> => p.then(() => '', (e) => e.message);

test('typing is found again after the page is loaded again, its own before what another closed window left', async () => {
  const b = new Browser(), w = new Window(b), v = new Window(b); await w.store.unsaved.put('page:a', base, 0, ['mine']); await v.store.unsaved.put('page:a', later, 0, ['theirs']); await v.store.unsaved.put('page:a', later, 0, ['theirs']);
  w.close(); v.close(); assert.deepEqual(typing(await new Window(b, {}, w.visit).store.unsaved.get('page:a', '1')), ['mine']); assert.deepEqual(typing(await new Window(b).store.unsaved.get('page:a', '1')), ['theirs']);
});
test('of a thing that is another one since, only what stands under its very name is given', async () => {
  const b = new Browser(), w = new Window(b); await w.store.unsaved.put('page:a', base, 0, ['one']); w.close(); const v = new Window(b); assert.deepEqual(typing(await v.store.unsaved.get('page:a', () => '2')), ['one']); await v.store.unsaved.aside('page:a');
  assert.equal(await v.store.unsaved.get('page:a', '2'), null); assert.deepEqual(typing(await v.store.unsaved.get('page:a', '1')), ['one']);
});
test('a page that goes away while the store is busy: its last words are found by the next one, after those kept before', async () => {
  const b = new Browser(), w = new Window(b); await w.store.unsaved.put('page:a', base, 0, ['one']); b.held = true; void w.store.unsaved.put('page:a', later, 1, ['two'], 1); await quiet(); w.close(); b.base('portal.data').drop(); b.let();
  const v = new Window(b, {}, w.visit); assert.deepEqual(await v.store.unsaved.get('page:a', '1'), { head: { ...later, by: (await v.store.unsaved.head('page:a', '1')).by }, parts: [['one'], ['two']] }); assert.ok(![...b.small.keys()].some((k) => k.startsWith('unsaved.last.')));
});
test('what an open window keeps is given to no other, and nobody lets it go; once it is shut it is', async () => {
  const b = new Browser(), w = new Window(b), v = new Window(b); await w.store.unsaved.put('page:a', base, 0, ['mine']); assert.equal(await v.store.unsaved.get('page:a', '1'), null); assert.deepEqual((await v.store.unsaved.heads()).map((x) => [x.id, x.live]), [['page:a', true]]);
  await v.store.unsaved.drop('page:a'); assert.deepEqual(keys(b), ['unsaved:page:a#000000|/app', 'unsaved:page:a|/app']); w.close(); assert.deepEqual(typing(await v.store.unsaved.get('page:a', '1')), ['mine']); await v.store.unsaved.drop('page:a'); assert.deepEqual(keys(b), []);
});
// An old fault, carried as it was and written down for after the move: where `nextTo` is meant another rule is asked, and its error is passed over. Nothing is lost by it: the words wait.
test('words written as a page went away wait while another open window has typing on the same thing, and come once it is gone', async () => {
  const b = new Browser(), w = new Window(b), v = new Window(b); let asked = 0; await w.store.unsaved.put('page:a', base, 0, ['first']); void v.store.unsaved.put('page:a', later, -1, ['second'], 1); await quiet(); v.close();
  const slot = [...b.small.keys()].find((k) => k.startsWith('unsaved.last.'))!, n = new Window(b, { beside: () => { asked += 1; throw new TypeError('text is not a function'); } }, v.visit); assert.equal(await n.store.unsaved.get('page:a', '1'), null); assert.ok(asked > 0); assert.ok(b.small.has(slot));
  w.close(); assert.deepEqual(typing(await n.store.unsaved.get('page:a', '1')), ['first', 'second']); assert.ok(!b.small.has(slot));
});
test('a full store: nothing is written by half, earlier versions make room, and lost words are said to be lost', async () => {
  const b = new Browser(), w = new Window(b); await w.store.keep(A('a'), 'page:a'); const before = keys(b); b.room = 420; assert.equal(await fails(w.store.keep({ when: '2', data: { rows: [['x'.repeat(300)]] } }, 'page:b')), 'QuotaExceededError'); assert.deepEqual(keys(b), before);
  b.come = 'late'; b.base('portal.data').rows.set('was:page:a~1|/app', 'x'.repeat(200)); await w.store.keep(A('b'), 'page:b'); assert.ok(!keys(b).includes('was:page:a~1|/app') && keys(b).includes('page:b|/app'));
  const c = new Browser(), v = new Window(c); c.most = 200; assert.equal(v.store.unsaved.room(), false); c.held = true; void v.store.unsaved.put('page:a', { ...base, bar: 'x' }, 0, ['y'.repeat(300)], 1); await quiet(); const [[, slot]] = [...c.small] as [[string, string]], t = JSON.parse(slot);
  assert.deepEqual([t.lost, t.head.lost, t.acts, 'bar' in t.head], [1, 1, [], false]);
});
test('a small store that is refused: typing and files are kept in the database all the same', async () => {
  const b = new Browser(), w = new Window(b); b.refused = true; assert.equal(w.store.unsaved.room(), false); assert.equal(await w.store.unsaved.put('page:a', base, 0, ['one'], 1), true); assert.deepEqual(typing(await w.store.unsaved.get('page:a', '1')), ['one']);
  await w.store.unsaved.drop('page:a'); assert.deepEqual(await w.store.keep(null, 'hero', { join: () => ({ v: 1 }) }), { v: 1 }); assert.deepEqual(keys(b), ['hero|/app']);
});
test('a private window, which has no database: nothing is there, and a save says why it is not kept', async () => {
  const b = new Browser(), w = new Window(b); b.none = true; const why = 'This browser does not let the page keep files here (a private window, or storage switched off or full).';
  assert.equal(await w.store.kept('team'), null); assert.equal(w.store.unread('team'), true); assert.equal(await fails(w.store.keep({ when: '1' }, 'team')), why); assert.equal(await fails(w.store.kept('team', 1)), 'no store'); assert.equal(await w.store.unsaved.get('page:a', '1'), null); assert.deepEqual(await w.store.unsaved.heads(), []); assert.equal(await fails(w.store.keep(A('a'), 'page:a')), 'no store');
});
test('a record whose reading failed is written over and taken away by nobody until it has been read', async () => {
  const b = new Browser(), w = new Window(b); await w.store.keep({ when: '1' }, 'team'); b.fails = true; assert.equal(await w.store.kept('team'), null); b.fails = false; const no = 'This has not been read yet. It is still kept, and nothing was changed.'; assert.equal(w.store.NOTREAD, no);
  assert.deepEqual([await fails(w.store.keep({ when: '2' }, 'team')), await fails(w.store.forget('team'))], [no, no]); assert.deepEqual(await w.store.kept('team'), { when: '1' }); assert.equal(await fails(w.store.keep({ when: '2' }, 'team')), '');
});
test('a copy that is behind another window\'s writing is not written over it', async () => {
  const b = new Browser(), w = new Window(b), v = new Window(b); await w.store.keep(A('a'), 'page:a'); const mine = await w.store.kept('page:a'), theirs = await v.store.kept('page:a'); assert.equal(await v.store.behind('page:a', theirs.data), false); await w.store.keep(A('b'), 'page:a', { on: mine.data });
  assert.equal(await v.store.behind('page:a', theirs.data), true); assert.equal(await fails(v.store.keep(A('c'), 'page:a', { on: theirs.data })), 'behind'); assert.equal((await v.store.kept('page:a')).data.title, 'b'); assert.equal(await fails(w.store.keep(A('d'), 'page:a', { on: mine.data })), '');
});
test('a save that changes no row writes the head alone; other rows, or another window\'s writing in between, write all of it', async () => {
  const b = new Browser(), w = new Window(b), r = A('a'), put = (): number => b.log.filter((l) => l.startsWith('put page:a')).length; await w.store.keep(r, 'page:a'); b.log = []; await w.store.keep({ when: '2', data: { ...r.data, title: 'b' } }, 'page:a'); assert.equal(put(), 1); assert.ok(w.did.includes('headPut'));
  await new Window(b).store.keep(A('c'), 'page:a'); b.log = []; await w.store.keep({ when: '3', data: { ...r.data, title: 'd' } }, 'page:a'); assert.equal(put(), 3); b.log = []; await w.store.keep({ when: '4', data: { rows: [[7]], title: 'e' } }, 'page:a'); assert.equal(put(), 2); assert.deepEqual(keys(b), ['page:a#0|/app', 'page:a|/app']); assert.deepEqual((await new Window(b).store.kept('page:a')).data.rows, [[7]]);
});
test('in an artifact the newest copy is moved to the one place, and an older one is never taken away unread', async () => {
  const b = new Browser(), r = b.base('portal.data').rows, at = { inArtifact: true, path: '/v3' }, cut = (when: string): Raw => ({ when, data: { rows: { n: 1, parts: 1 } } }); for (const [k, v] of Object.entries({ 'page:a|/v1': cut('2026-01-01'), 'page:a#0|/v1': [['old']], 'page:a|/v2': cut('2026-02-01'), 'page:a#0|/v2': [['new']], 'team|/v1': { when: '2026-01-01', n: 1 }, 'team|artifact': { when: '2026-03-01', n: 2 } })) r.set(k, v);
  const w = new Window(b, at); assert.deepEqual((await w.store.kept('page:a')).data.rows, [['new']]); assert.equal((await w.store.kept('team')).n, 2); assert.deepEqual(keys(b), ['page:a#0|/v1', 'page:a#0|artifact', 'page:a|/v1', 'page:a|artifact', 'team|/v1', 'team|artifact']); assert.equal(w.touched, 1);
  await w.store.forget('page:a'); assert.deepEqual(keys(b), ['team|/v1', 'team|artifact']);
});
test('a backup: everything by its kind, and all of it put back in the place of what stands', async () => {
  const b = new Browser(), w = new Window(b); await w.store.keep(A('a'), 'page:a'); await w.store.keep({ when: '1' }, 'team'); await w.store.unsaved.put('page:a', base, 0, ['typed']); const all = await w.store.everything(); assert.deepEqual(Object.keys(all).sort(), ['page:a', 'team']); assert.deepEqual(all['page:a'].data.rows, [[1], [2], [3]]);
  const c = new Browser(), v = new Window(c); await v.store.keep({ when: '9' }, 'hero'); await v.store.keep({ when: '9', data: { rows: [[1], [2], [3], [4], [5]] } }, 'page:a'); c.base('portal.data').rows.set('hero|/other', 1); await v.store.restore(all); assert.deepEqual(keys(c), ['hero|/other', 'page:a#0|/app', 'page:a#1|/app', 'page:a|/app', 'team|/app']); assert.deepEqual((await v.store.kept('page:a')).data.rows, [[1], [2], [3]]);
});
test('a newer page wants the database: it is let go, and opened again when something is asked', async () => {
  const b = new Browser(), w = new Window(b); await w.store.keep({ when: '1' }, 'team'); b.base('portal.data').onversionchange!(); assert.equal(b.base('portal.data').closed, 1); b.log = []; assert.deepEqual(await w.store.kept('team'), { when: '1' }); assert.equal(b.log[0], 'open portal.data uploads');
});
