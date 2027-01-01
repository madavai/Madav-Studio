// The corners of the store that no made-up story reaches: each is a way work could be lost, or written twice, without a word.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Browser, quiet, Window } from './browser.ts';

type Raw = any;
const keys = (b: Browser): string[] => [...b.base('portal.data').rows.keys()].sort(), base = { base: '1', when: '2026-05-02T10:00:00.000Z' }, fails = async (p: Promise<unknown>): Promise<string> => p.then(() => '', (e) => e.message), parts = (got: Raw): Raw => got && got.parts;
const slot = (b: Browser, o: Raw, name = 'unsaved.last.w1.page:a'): string => { b.small.set(name, JSON.stringify({ id: 'page:a', head: base, keep: 0, acts: ['late'], ...o })); return name; };

test('a head that says its record is cut another way: all of it is written, never the head alone', async () => {
  const places: Record<string, (c: Raw) => Raw> = { 'a grouping': (c) => ({ dims: { g: c } }), typed: (c) => ({ typed: c }), 'the rows of its sheet': (c) => ({ sheet: { rows: c } }), 'a list of its sheet': (c) => ({ sheet: { names: c } }), 'values made': (c) => ({ made: { c1: c } }) }, cut = { n: 9, parts: 1, cut: 0 };
  for (const [name, at] of Object.entries(places)) for (const [other, whole] of [[cut, false], [{ ...cut, n: 8 }, true], [{ ...cut, parts: 2 }, true], [[1], true]] as [Raw, boolean][]) {
    const b = new Browser(), w = new Window(b); b.base('portal.data').rows.set('page:a|/app', { when: '1', data: { rows: { n: 3, parts: 2, v: 'm1' }, ...at(cut) } }).set('page:a#0|/app', [1, 2]).set('page:a#1|/app', [3]);
    const got = await w.store.kept('page:a'); b.log = []; await w.store.keep({ when: '2', data: { ...got.data, ...at(other) } }, 'page:a'); assert.equal(b.log.some((l) => l.startsWith('put page:a#0')), whole, `${name} ${JSON.stringify(other)}`);
  }
});
test('a long grouping that changed is written, though the rows are the same list', async () => {
  const b = new Browser(), w = new Window(b), r = { when: '1', data: { rows: [1, 2, 3], dims: { g: ['a', 'b', 'c'] } } }; await w.store.keep(r, 'page:a'); await w.store.keep({ when: '2', data: { ...r.data, dims: { g: ['a', 'b', 'd'] } } }, 'page:a'); assert.deepEqual((await new Window(b).store.kept('page:a')).data, { rows: [1, 2, 3], dims: { g: ['a', 'b', 'd'] } });
});
test('the rule of the earlier versions keeps with the same transaction, and asks for no room twice', async () => {
  const b = new Browser(), w = new Window(b), T = w.store.versions; await w.store.keep({ when: '1' }, 'team'); assert.deepEqual(await T.tx('readonly', (st) => st.get(T.key('team'))), { when: '1' }); b.come = 'there'; b.room = 10; b.log = [];
  assert.equal(await fails(T.tx('readwrite', (st) => st.put('x'.repeat(50), 'x'), true)), 'QuotaExceededError'); assert.ok(!b.log.includes('room')); assert.equal(await fails(T.tx('readwrite', (st) => st.put('x'.repeat(50), 'x'))), 'QuotaExceededError'); assert.ok(b.log.includes('room'));
});
test('no room, and the rule of the versions fails: the save says that there is no room', async () => {
  const b = new Browser(), w = new Window(b, { versions: () => ({ room: () => Promise.reject(new Error('lost')) }) }); b.room = 10; assert.equal(await fails(w.store.keep({ when: 'x'.repeat(50) }, 'team')), 'QuotaExceededError');
});
test('a save that waits for the rule of the versions is done when it says so', async () => {
  const b = new Browser(), w = new Window(b); b.base('portal.data').rows.set('page:a|/app', { when: '1', made: { k: 'save' }, data: { rows: [] } }); b.come = 'late'; await w.store.keep({ when: '2', data: { rows: [1] } }, 'page:a'); assert.ok(b.log.includes('late')); assert.equal(b.base('portal.data').rows.get('page:a|/app').when, '2');
  const c = new Browser(), v = new Window(c); c.base('portal.data').rows.set('page:a|/app', { when: '1', made: { k: 'save' }, data: { rows: [] } }); assert.equal(await fails(v.store.keep({ when: '2', data: { rows: [1] } }, 'page:a')), 'kept'); assert.equal(c.base('portal.data').rows.get('page:a|/app').when, '1');
});
test('what a save was told once it is not told again: a second try with the same words is its own', async () => {
  const b = new Browser(), w = new Window(b), v = new Window(b), r = (n: string): Raw => ({ when: n, data: { rows: [1] } }); await w.store.keep(r('1'), 'page:a'); const old = await v.store.kept('page:a'), o: Raw = { on: old.data }; await w.store.keep(r('2'), 'page:a'); assert.equal(await fails(v.store.keep(r('3'), 'page:a', o)), 'behind'); o.on = (await v.store.kept('page:a')).data; assert.equal(await fails(v.store.keep(r('3'), 'page:a', o)), '');
});
test('a list of rows says the mark of the writing it was read from or written by, and another one none', async () => {
  const b = new Browser(), w = new Window(b), r = { when: '1', data: { rows: [1, 2, 3] } }; await w.store.keep(r, 'page:a'); const { v } = b.base('portal.data').rows.get('page:a|/app').data.rows, got = await new Window(b).store.kept('page:a'); assert.ok(v); assert.deepEqual([w.store.mark(r.data.rows), w.store.versions.held(r.data.rows), w.store.mark([1, 2, 3]), w.store.mark(got.data.rows), w.store.mark(null), w.store.mark('x')], [v, v, '', '', '', '']);
});
test('a joining is handed nothing at all where nothing stands', async () => { let was: Raw = 'not asked'; await new Window(new Browser()).store.keep(null, 'hero', { join: (x: Raw) => { was = x; return null; } }); assert.equal(was, null); });
test('a reading that fails without a word says that nothing was read', async () => { const w = new Window(new Browser(), { open: () => Promise.reject(undefined) }); assert.equal(await fails(w.store.kept('team', 1)), w.store.NOTREAD); assert.equal(await w.store.kept('team'), null); });

test('the browser\'s list of locks fails, or is none: what was typed is found all the same', async () => {
  for (const locks of [(): Raw => undefined, (): Raw => ({}), (): Raw => { throw new Error('refused'); }, (): Raw => ({ query: () => Promise.reject(new Error('lost')), request: (_n: string, act: () => Raw) => Promise.resolve().then(act) })]) {
    const b = new Browser(); await new Window(b, { locks }).store.unsaved.put('page:a', base, 0, ['one']); slot(b, { id: 'x' }, 'unsaved.last.w1.x'); const w = new Window(b, { locks }); assert.deepEqual(parts(await w.store.unsaved.get('page:a', '1')), [['one']]); assert.deepEqual(parts(await w.store.unsaved.get('x', '1')), [['late']]);
  }
});
test('the locks of two builds are the same: each window\'s own, and the one that puts away', async () => {
  const b = new Browser(), w = new Window(b); slot(b, {}); await w.store.unsaved.get('page:a', '1'); assert.deepEqual(b.log.filter((l) => l.startsWith('lock')).map((l) => l.replace(/[a-z0-9]{8}$/, '<mark>')), ['lock unsaved.last.<mark>', 'lock unsaved.last.put']);
});
test('a window remembers the last seven marks it had, and its own', async () => {
  const b = new Browser(), w = new Window(b, {}, new Map([['unsaved.window', 'a1,a2,a3,a4,a5,a6,a7,a8']])); w.store.unsaved.room(); assert.match(w.visit.get('unsaved.window')!, /^a2,a3,a4,a5,a6,a7,a8,[a-z0-9]{8}$/);
});
test('words written as a page went away are put after those kept, once, though they are met twice', async () => {
  const b = new Browser(), w = new Window(b); await w.store.unsaved.put('page:a', base, 0, ['one']); w.close(); const name = slot(b, { keep: -1 }), text = b.small.get(name)!, v = new Window(b); assert.deepEqual(parts(await v.store.unsaved.get('page:a', '1')), [['one'], ['late']]); assert.deepEqual(keys(b), ['unsaved:page:a#000000|/app', 'unsaved:page:a#000001|/app', 'unsaved:page:a|/app']); b.small.set(name, text); assert.deepEqual(parts(await v.store.unsaved.get('page:a', '1')), [['one'], ['late']]); assert.ok(!b.small.has(name));
});
test('a slot without a mark, where another one\'s words stand, goes beside them', async () => {
  const b = new Browser(), w = new Window(b); await w.store.unsaved.put('page:a', base, 0, ['one']); slot(b, {}); await w.store.unsaved.settle(); assert.deepEqual(keys(b), ['unsaved:page:a#000000|/app', 'unsaved:page:a|/app', 'unsaved:page:a~0#000000|/app', 'unsaved:page:a~0|/app']);
});
test('what stands beside is found by its name alone too', async () => {
  const b = new Browser(), w = new Window(b), v = new Window(b); await w.store.unsaved.put('page:a', base, 0, ['one']); await v.store.unsaved.put('page:a', base, 0, ['two']); await v.store.unsaved.put('page:a', base, 0, ['two']); v.close(); assert.deepEqual(parts(await new Window(b).store.unsaved.get('page:a')), [['two']]);
});
test('a slot that cannot be read goes, and nothing is written from it', async () => {
  for (const text of ['{}', 'null', '{"id":"page:a"}', '{"id":"page:a","head":{"base":"1"}}', '{"id":"page:a","head":{"base":"1"},"acts":5}', '{"head":{"base":"1"},"acts":[]}']) { const b = new Browser(), w = new Window(b); b.small.set('unsaved.last.w1.page:a', text); await w.store.unsaved.settle(); await quiet(); assert.deepEqual([keys(b), b.small.has('unsaved.last.w1.page:a')], [[], false], text); }
});
test('a summary that could not be written stops nothing', async () => { const b = new Browser(), w = new Window(b); b.fails = true; assert.equal(await w.store.tile('page:a', { n: 1 }), null); assert.equal(await w.store.marked('page:a', 'r1'), null); assert.equal(await w.store.head('page:a'), null); assert.equal(await w.store.behind('page:a', {}), false); });
test('a record whose parts an earlier version may name is not written before the rule of the versions has come', async () => {
  const b = new Browser(), w = new Window(b), d = b.base('portal.data').rows; d.set('page:a|/app', { when: '1', data: { rows: { n: 1, parts: 1, v: 'm1', names: ['x'] } } }).set('page:a#0|/app', [1]); assert.equal(await fails(w.store.keep({ when: '2', data: { rows: [2] } }, 'page:a')), 'kept'); assert.deepEqual([d.get('page:a|/app').when, b.base('portal.data').rows.get('page:a#0|/app')], ['1', [1]]);
});
test('put aside, all its parts go along', async () => {
  const b = new Browser(), w = new Window(b); for (const [i, t] of ['one', 'two', 'three'].entries()) await w.store.unsaved.put('page:a', base, i, [t]); await w.store.unsaved.aside('page:a'); w.close(); const [head] = await new Window(b).store.unsaved.heads(); assert.equal(head!.id, 'page:a~20260502100000000'); assert.deepEqual(keys(b).filter((k) => k.includes('#')).map((k) => k.slice(-11)), ['000000|/app', '000001|/app', '000002|/app'].map((k) => k.slice(-11)));
});
test('the last words of a window are put after its own typing, not after that of another one, and where it says no marks after the newest', async () => {
  for (const [mine, into] of [[['w1'], 'page:a'], [undefined, 'page:a~w2']] as const) {
    const b = new Browser(), d = b.base('portal.data').rows; d.set('unsaved:page:a|/app', { ...base, by: 'w1' }).set('unsaved:page:a~w2|/app', { ...base, when: '2026-05-02T10:09:00.000Z', by: 'w2' }); slot(b, { keep: -1, mine }); await new Window(b).store.unsaved.settle(); assert.deepEqual(keys(b).filter((k) => k.includes('#')), [`unsaved:${into}#000000|/app`]);
  }
});
test('typing that was let go with the thing itself is written where the thing stands again; what was let go beside another one goes beside it again', async () => {
  const b = new Browser(), w = new Window(b), v = new Window(b), two = async (): Promise<boolean[]> => [await v.store.unsaved.put('page:a', base, 0, ['two']), await v.store.unsaved.put('page:a', base, 0, ['two'])]; await w.store.unsaved.put('page:a', base, 0, ['one']); assert.deepEqual(await two(), [false, true]); await v.store.unsaved.drop('page:a'); assert.deepEqual(await two(), [false, true]);
  await w.store.unsaved.drop('page:a', 1); assert.deepEqual(keys(b), []); assert.equal(await v.store.unsaved.get('page:a', '1'), null); assert.equal(await v.store.unsaved.put('page:a', base, 0, ['two']), true); assert.deepEqual(keys(b), ['unsaved:page:a#000000|/app', 'unsaved:page:a|/app']);
});
test('typing taken over from a closed window and gone on with is let go whole', async () => {
  const b = new Browser(), w = new Window(b), v = new Window(b); await w.store.unsaved.put('page:a', base, 0, ['one']); w.close(); const got = await v.store.unsaved.get('page:a', '1'); assert.equal(await v.store.unsaved.put('page:a', base, 1, ['two'], 0, got!.head.by), true); await v.store.unsaved.drop('page:a'); assert.deepEqual(keys(b), []);
});
test('a summary and the count of the checks are written only where none stands, and the rules of a source never by a copy that is behind', async () => {
  const b = new Browser(), w = new Window(b), d = (): Raw => b.base('portal.data').rows.get('page:a|/app'); b.base('portal.data').rows.set('page:a|/app', { when: '1', tile: { n: 1 }, health: { on: 1 }, data: { rows: [1], source: { file: 'f' } } }); const old = await w.store.kept('page:a'); await w.store.tile('page:a', { n: 2 }, { on: 2 }); assert.deepEqual([d().tile, d().health], [{ n: 1 }, { on: 1 }]);
  await w.store.marked('page:a', 'r1', old.data); assert.deepEqual(d().data.source, { file: 'f', ruled: 'r1' }); d().when = '2'; await w.store.marked('page:a', 'r2', old.data); assert.equal(d().data.source.ruled, 'r1');
});
