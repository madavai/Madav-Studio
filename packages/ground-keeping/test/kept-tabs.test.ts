// Two tabs of one browser: which places of a dashboard's tiles are one value, and what stays of a slide, a cover or a closing that one tab deleted while the other was changing it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { tabsJoined, type OpenSlide } from '../src/index.ts';

const made = (): { set: ReturnType<typeof tabsJoined>; said: () => number } => { let n = 0; return { set: tabsJoined({ said: () => { n += 1; } }), said: () => n }; };
const open = (id: string, changed = true): OpenSlide => ({ id, end: null, changed }), end = (which: string, deck: string, changed = true): OpenSlide => ({ id: '', end: [`${which}-${deck}`, which, deck], changed });
const freeze = <T>(v: T): T => { if (v && typeof v === 'object') { Object.values(v).forEach(freeze); Object.freeze(v); } return v; };      // what is handed in is never written into

test('of a dashboard\'s tiles each value of a tile is one (its place, what it is grouped by) but its look, which is joined within; and so are a view\'s filters and the values beside them', () => {
  const { set } = made(); for (const yes of ['/page-a/views/v1/items/t1/x', '/page-a/views/v1/items/t1/dims', '/page-a/views/v1/items/t1/fxx', '/page-a/inbox/v1/items/t1/w', '/page-a/views/v1/f', '/page-a/views/v1/vs', '/page-a/views/v1/ct', '/page-a/views/v1/th', '/page-a/inbox/t1']) assert.equal(set.tile(yes), true, yes);
  for (const no of ['/page-a/views/v1/items/t1/fx', '/page-a/views/v1/items/t1', '/page-a/views/v1/items/t1/x/y', '/page-a/views/v1', '/page-a/views/v1/name', '/page-a', '/page-a/inbox', '', 'page-a/views/v1/f']) assert.equal(set.tile(no), false, no);
});
test('a slide deleted there and changed here is kept where it stood, and that is said once; the presentation it stood in keeps it too, unsaid', () => {
  const now = made(), mine = freeze([{ id: 'aa' }, { id: 'bb', title: 'Mine' }, { id: 'cc' }]), got = freeze([{ id: 'aa' }, { id: 'cc' }, { id: 'dd' }]); assert.deepEqual(now.set.hold(open('bb'), true, got, mine), [{ id: 'aa' }, { id: 'bb', title: 'Mine' }, { id: 'cc' }, { id: 'dd' }]); assert.equal(now.said(), 1);
  assert.deepEqual(now.set.hold(open('cc'), true, freeze([]), mine), [{ id: 'cc' }], 'at the end where the list is shorter'); assert.equal(now.said(), 2);
  const decks = freeze([{ id: 'd1', slides: ['aa', 'bb', 'cc'] }, { id: 'd2', slides: [] }]); assert.deepEqual(now.set.hold(open('bb'), false, freeze([{ id: 'd1', slides: ['cc', 'aa'], title: 'T' }, { id: 'd2', slides: ['x'] }]), decks), [{ id: 'd1', slides: ['cc', 'bb', 'aa'], title: 'T' }, { id: 'd2', slides: ['x'] }]); assert.equal(now.said(), 2);
});
test('a cover or a closing deleted there and changed here stands again, and that is said', () => {
  for (const which of ['cover', 'closing']) { const now = made(), mine = freeze([{ id: 'd1', slides: [], [which]: { objs: [1] } }]), got = freeze([{ id: 'd1', slides: ['aa'], [which]: { objs: [2], off: 1 } }, { id: 'd2', slides: [], [which]: { off: 1 } }]);
    assert.deepEqual(now.set.hold(end(which, 'd1'), false, got, mine), [{ id: 'd1', slides: ['aa'], [which]: { objs: [2] } }, { id: 'd2', slides: [], [which]: { off: 1 } }]); assert.equal(now.said(), 1); }
});
test('the list of the other tab is taken as it came, the very same one, where there is nothing to keep', () => {
  const now = made(), mine = freeze([{ id: 'aa' }]), got = freeze([{ id: 'bb' }]), decks = freeze([{ id: 'd1', slides: ['aa'], cover: { off: 1 } }]), there = freeze([{ id: 'd1', slides: ['aa'], cover: { off: 1 } }]);
  for (const [what, T, line, g, m] of [['nothing is open', null, true, got, mine], ['only open, nothing made on it', open('aa', false), true, got, mine], ['it stands there', open('aa'), true, mine, mine], ['it was not here', open('zz'), true, got, mine], ['its presentation has it', open('aa'), false, there, decks], ['a cover has no place among the slides', end('cover', 'd1'), true, got, mine], ['the cover was off here', end('cover', 'd1'), false, there, decks], ['another presentation', end('cover', 'd9'), false, there, decks]] as [string, OpenSlide | null, boolean, any[], any[]][]) assert.equal(now.set.hold(T, line, g, m), g, what);
  const stands = freeze([{ id: 'd1', slides: [], cover: { a: 1 } }]); assert.deepEqual(now.set.hold(end('cover', 'd1'), false, stands, stands), stands); assert.equal(now.said(), 0);
});
