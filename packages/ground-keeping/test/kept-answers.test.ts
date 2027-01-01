// A page's answers between visits: the database, its store, the names and the form of what stands in it, letter by letter, and when it is read and written. What is written out here is never made from the code.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answersKept, printOf, type AnswersAsk } from '../src/index.ts';
import { Browser, quiet } from './browser.ts';

type Raw = any;
const DB = 'portal.answers', LAST = 'last-readings';
const TAGS: Record<string, string> = { 'view-lib-kpi': 'js/view-lib-kpi.0123456789.js', 'shell-exact': 'js/shell-exact.abcdef0123.js' }, CODE = '178xskt1d034h1-1n';
// A page over one browser: its waits stand still until a test lets them go, and every asking is written down beside the database's own.
function page(b: Browser, o: Partial<AnswersAsk> = {}): { K: ReturnType<typeof answersKept>; waits: [() => void, number][]; go: () => Promise<void>; names: unknown[] } {
  const waits: [() => void, number][] = [], names: unknown[] = [];
  const K = answersKept({ open: b.open, later: (run, ms) => waits.push([run, ms]), text: (id) => TAGS[id] ?? null, named: () => true, name: (list, root) => { names.push([list, root]); }, pages: () => [{ id: 'ab12' }], ...o });
  return { K, waits, names, go: async () => { for (const [run] of waits.splice(0)) run(); await quiet(); } };
}
const rows = (b: Browser): Record<string, Raw> => Object.fromEntries(b.base(DB).rows);
const laid = (what: Record<string, Raw>): Browser => { const b = new Browser(); for (const [k, v] of Object.entries(what)) b.base(DB).rows.set(k, v); return b; };

test('a text\'s fingerprint: the same signs as before', () => {
  for (const [t, print] of [['', 'k4n83c7h0j2b-0'], ['a', 'm8735310ae7sx-1'], ['ab', 'm1bnh312fly6q-2'], ['é\u0001', '101p5bff9tipr-2'], ['x'.repeat(40), '14s1e061c1akgp-14']] as const) assert.equal(printOf(t), print);
});
test('the database is asked for as the page is made, and only for the last readings', () => {
  const b = new Browser(); page(b); assert.deepEqual(b.log, ['open portal.answers a'], 'before anything else of the page runs');
});
test('an answer is kept under the name of its lines and its filters, in one record a block, and found by the next visit', async () => {
  const b = new Browser(), one = page(b); await quiet(); one.K.load('kpi', 'kpi:x'); await quiet(); one.K.put('kpi:x|north', 'sum', { v1: { a: 1 } }); one.K.put('kpi:x', 'count', 0);
  assert.deepEqual(one.waits.map((w) => w[1]), [1500], 'one writing for both, a second and a half later'); assert.deepEqual(rows(b), {}); await one.go();
  assert.deepEqual(rows(b), { kpi: { root: 'kpi:x', a: { 'kpi:x|north\u0002sum': { v1: { a: 1 } }, 'kpi:x\u0002count': 0 } } });
  const two = page(b); two.K.load('kpi', 'kpi:x'); assert.equal(two.K.get('kpi:x', 'count'), undefined, 'not before it has been read'); await quiet(); assert.deepEqual(two.K.get('kpi:x|north', 'sum'), { v1: { a: 1 } }); assert.equal(two.K.get('kpi:x', 'count'), 0); assert.equal(two.K.get('kpi:x', 'other'), undefined); assert.equal(two.K.get('kpi:y', 'count'), undefined);
  assert.deepEqual(two.K.state('kpi'), { ready: true, n: 2 }); assert.equal(two.K.state('none'), null); assert.equal(two.waits.length, 0, 'what was read is not written again');
});
test('only the block that has a new answer is written, and each time anew', async () => {
  const b = new Browser(), p = page(b); await quiet(); p.K.load('one', 'r1'); p.K.load('two', 'r2'); p.K.load('bare', ''); await quiet(); p.K.put('r2|f', 's', 2); await p.go(); assert.deepEqual(rows(b), { two: { root: 'r2', a: { 'r2|f\u0002s': 2 } } }); assert.equal(p.K.get('r1|f', 's'), undefined);
  b.log.length = 0; p.K.put('r1', 's', 1); assert.equal(p.waits.length, 1, 'a second writing has its own wait'); await p.go(); assert.deepEqual(b.log, ['open portal.answers a', 'readwrite', 'put one {"root":"r1","a":{"r1\\u0002s":1}}', 'close portal.answers']);
  p.K.put('|f', 's', null); p.K.put('|f', 't', { v1: null, cell: 'x' }); await p.go(); assert.deepEqual(rows(b).bare, { root: '', a: { '|f\u0002s': null, '|f\u0002t': { v1: null, cell: 'x' } } }, 'a name that is its filters alone, and an answer that is nothing');
});
test('a record under another name of lines is not believed, and is replaced', async () => {
  const b = laid({ kpi: { root: 'kpi:old', a: { 'kpi:new\u0002s': 9 } } }), p = page(b); p.K.load('kpi', 'kpi:new'); await quiet(); assert.equal(p.K.get('kpi:new', 's'), undefined); p.K.put('kpi:new', 's', 1); await p.go(); assert.deepEqual(rows(b), { kpi: { root: 'kpi:new', a: { 'kpi:new\u0002s': 1 } } });
  for (const odd of [null, 'x', { root: 'kpi:new' }, { root: 'kpi:new', a: 'x' }]) { const q = page(laid({ kpi: odd })); q.K.load('kpi', 'kpi:new'); await quiet(); assert.deepEqual(q.K.state('kpi'), { ready: true, n: 0 }); }
});
test('what was worked out while the record was read stands before what was kept', async () => {
  const p = page(laid({ kpi: { root: 'r', a: { 'r\u0002s': 'kept', 'r\u0002t': 'kept' } } })); p.K.load('kpi', 'r'); p.K.put('r', 's', 'now'); await quiet(); assert.equal(p.K.get('r', 's'), 'now'); assert.equal(p.K.get('r', 't'), 'kept'); p.K.put('r', 't', 'later'); assert.equal(p.K.get('r', 't'), 'kept', 'the first answer stays');
  const two = page(laid({ kpi: { root: 'r', a: { 'r\u0002s': 1 } } })); two.K.load('kpi', 'r'); two.K.load('kpi', 'r2'); await quiet(); assert.deepEqual(two.K.state('kpi'), { ready: true, n: 0 }, 'an answer for lines that are others by now is dropped');
});
test('three hundred answers a block, and none of more than six thousand cells', async () => {
  const p = page(new Browser()); p.K.load('kpi', 'r'); await quiet(); const cells = (n: number): Raw => Object.fromEntries(Array.from({ length: n }, (_, i) => [`c${i}`, i]));
  p.K.put('r', 'big', { cell: cells(6001) }); p.K.put('r', 'three', { v1: cells(2000), v2: cells(2000), cell: cells(2001) }); assert.equal(p.K.state('kpi')!.n, 0); p.K.put('r', 'fits', { v1: cells(2000), v2: cells(2000), cell: cells(2000) }); assert.equal(p.K.state('kpi')!.n, 1);
  for (let i = 0; i < 400; i += 1) p.K.put('r', `s${i}`, i); assert.equal(p.K.state('kpi')!.n, 300); assert.equal(p.K.get('r', 's298'), 298); assert.equal(p.K.get('r', 's299'), undefined); p.K.put('nobody', 's', 1); assert.equal(p.K.get('nobody', 's'), undefined);
});
test('a file\'s lines: their name is the page, what they were made of and the engine\'s code', async () => {
  const b = new Browser(), p = page(b), list = [1], ROOT = `page-ab12:m1.a-b:${CODE}`; await quiet(); assert.equal(p.K.lines('page-ab12', 'm1.a-b', list), ROOT); assert.deepEqual(p.names, [[list, ROOT]]); assert.deepEqual(p.waits.map((w) => w[1]), [8000]);
  const asked = b.log.length; assert.equal(p.K.lines('page-ab12', 'm1.a-b'), ROOT); assert.equal(p.names.length, 1, 'read ahead, without a list, nothing is named'); assert.equal(b.log.length, asked + 0, 'the same lines are read once'); await quiet(); p.K.lines('page-ab12', 'm2', list); assert.equal(b.log.filter((l) => l.startsWith('open')).length, 3, 'other lines are read anew'); assert.equal(p.waits.length, 1, 'the old ones are looked for once a visit');
  for (const [id, made] of [['', 'm'], ['a b', 'm'], ['x'.repeat(61), 'm'], ['page-a', ''], ['page-a', 'm/1'], ['page-a', 'm'.repeat(201)]] as const) assert.equal(p.K.lines(id, made, list), '', `${id} ${made}`); assert.equal(p.K.lines('x'.repeat(60), 'm'.repeat(200)), `${'x'.repeat(60)}:${'m'.repeat(200)}:${CODE}`);
  assert.equal(page(new Browser(), { named: () => false }).K.lines('page-ab12', 'm1', list), '', 'without a ledger there is no name');
});
test('the engine\'s code: both scripts, one of them, or none', () => {
  const at = (tags: Record<string, string>): string => page(new Browser(), { text: (id) => tags[id] ?? null }).K.lines('p', 'm').slice(4); assert.equal(at({ 'view-lib-kpi': 'text of it' }), '1b3rcu719cq4c8-b'); assert.equal(at({}), '0'); assert.equal(at({ 'shell-exact': '' }), '1jiw9c14v5xa2-1', 'a script without a text is not none'); let asked = 0; const p = page(new Browser(), { text: () => { asked += 1; return 'a'; } }); p.K.lines('p', 'm'); p.K.lines('q', 'm'); assert.equal(asked, 2, 'asked once');
});
test('the record of a page that is gone is let go, once a visit; the last readings and what is in hand stay', async () => {
  const b = laid({ 'page-ab12': { root: 'a', a: {} }, 'page-gone': { root: 'b', a: {} }, kpi: { root: 'c', a: {} }, [LAST]: { p: {} } }), p = page(b); await quiet(); p.K.load('kpi', 'c'); p.K.lines('page-new1', 'm'); await p.go(); assert.equal(b.log.filter((l) => l === 'readwrite').length, 1); assert.deepEqual(Object.keys(rows(b)).sort(), ['kpi', LAST, 'page-ab12'].sort());
  const c = laid({ 'page-gone': { root: 'b', a: {} } }), q = page(c, { pages: () => { throw new Error('not yet'); } }); q.K.lines('page-new1', 'm'); await q.go(); assert.deepEqual(Object.keys(rows(c)), ['page-gone'], 'where the pages cannot be asked nothing goes');
});
test('the last readings: one record, last-readings, each page\'s key, cleaned as it is read and as it is kept', async () => {
  const b = laid({ [LAST]: { p: { 'page-a': { rem: 'k1', al: [1] }, 'bad !': { rem: 'k' }, 'page-b': { rem: 'no good!' }, 'page-c': null, 'page-d': { rem: 5 } } } }), p = page(b); assert.equal(p.K.reading('page-a'), null); assert.deepEqual(p.K.readState(), { ready: false, n: 0 }); await quiet(); assert.deepEqual(p.K.reading('page-a'), { rem: 'k1' }); assert.deepEqual(p.K.readState(), { ready: true, n: 1 });
  p.K.read('page-a', { rem: 'k1', more: 2 }); assert.equal(p.waits.length, 0, 'the same is not written'); p.K.read('page-e', { rem: 'k2', x: 1 }); p.K.read('a b', { rem: 'k' }); assert.deepEqual(p.waits.map((w) => w[1]), [1500]); await p.go(); assert.deepEqual(rows(b), { [LAST]: { p: { 'page-a': { rem: 'k1' }, 'page-e': { rem: 'k2' } } } });
  p.K.read('page-a', null); await p.go(); assert.deepEqual(rows(b)[LAST], { p: { 'page-e': { rem: 'k2' } } }); p.K.read('page-e', { rem: '' }); await p.go(); assert.deepEqual(rows(b)[LAST], { p: {} });
});
test('the form of a name in the last readings: sixty letters and not one more, and no other sign in front or behind, read or kept', async () => {
  const L = 'x'.repeat(60), M = 'x'.repeat(61), Y = 'y'.repeat(60), Z = 'z'.repeat(60), odd: Record<string, Raw> = { [M]: { rem: 'k' }, '!a': { rem: 'k' }, 'a!': { rem: 'k' }, long: { rem: M }, front: { rem: '!k' }, behind: { rem: 'k!' } };
  const b = laid({ [LAST]: { p: { [L]: { rem: L }, ...odd } } }), p = page(b); await quiet(); for (const k of Object.keys(odd)) assert.equal(p.K.reading(k), null, `read: ${k}`); assert.deepEqual(p.K.reading(L), { rem: L }); assert.deepEqual(p.K.readState(), { ready: true, n: 1 });
  for (const [k, v] of Object.entries(odd)) { p.K.read(k, v); assert.equal(p.K.reading(k), null, `kept: ${k}`); } assert.equal(p.waits.length, 0, 'nothing of it is written');
  p.K.read(Y, { rem: Z }); await p.go(); assert.deepEqual(rows(b)[LAST], { p: { [L]: { rem: L }, [Y]: { rem: Z } } });
});
test('two hundred readings, the ones written last', async () => {
  const many = (n: number, at = 0): Raw => Object.fromEntries(Array.from({ length: n }, (_, i) => [`p${i + at}`, { rem: 'k' }])), b = laid({ [LAST]: { p: many(205) } }), p = page(b); await quiet(); assert.equal(p.K.readState().n, 200); assert.equal(p.K.reading('p4'), null); assert.ok(p.K.reading('p5'));
  const few = page(laid({ [LAST]: { p: many(150) } })); await quiet(); few.K.read('new', { rem: 'k' }); assert.equal(few.K.readState().n, 151); p.K.read('p5', { rem: 'k9' }); p.K.read('new', { rem: 'k' }); assert.equal(p.K.readState().n, 200); assert.equal(p.K.reading('p6'), null, 'the oldest goes'); assert.ok(p.K.reading('p5'), 'one written again is the newest');
});
test('a reading kept before the database has answered waits for it, and stands before what was there', async () => {
  const b = laid({ [LAST]: { p: { 'page-a': { rem: 'old' }, 'page-b': { rem: 'k' } } } }), p = page(b); p.K.read('page-a', { rem: 'new' }); assert.equal(p.waits.length, 0); await quiet(); assert.deepEqual(p.waits.map((w) => w[1]), [1500]); await p.go(); assert.deepEqual(rows(b)[LAST], { p: { 'page-a': { rem: 'new' }, 'page-b': { rem: 'k' } } });
});
test('no database, one that cannot be begun, one that fails, one that is full: nothing is said, and everything is worked out as before', async () => {
  for (const how of ['none', 'stuck', 'fails', 'full'] as const) {
    const b = new Browser(); if (how === 'full') b.room = 0; else b[how] = true; const p = page(b); await quiet(); assert.deepEqual(p.K.readState(), { ready: true, n: 0 }, how); p.K.load('kpi', 'r'); await quiet(); assert.deepEqual(p.K.state('kpi'), { ready: true, n: 0 }, how); p.K.put('r', 's', 5); p.K.read('page-a', { rem: 'k' }); p.K.lines('page-a', 'm'); await p.go(); assert.equal(p.K.get('r', 's'), 5, `${how}: the visit has it`); assert.deepEqual(p.K.reading('page-a'), { rem: 'k' }); assert.deepEqual(rows(b), {});
    assert.equal(b.log.filter((l) => l.startsWith('close')).length >= (how === 'none' ? 0 : 5), true, `${how}: what was opened is closed`);
  }
});
test('each asking opens the database and closes it', async () => { const b = new Browser(), p = page(b); await quiet(); p.K.load('kpi', 'r'); await quiet(); assert.deepEqual(b.log, ['open portal.answers a', 'readonly', 'get last-readings', 'close portal.answers', 'open portal.answers a', 'readonly', 'get kpi', 'close portal.answers']); });
