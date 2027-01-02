// The view a chart shows, as its page is opened with it, and where "See the detail" stands. What is written here was asked of the old lines first.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { charts } from './handed-views.ts';

// `C`: nobody keeps views yet, so the part's own stand-in answers. `K`: who keeps views answers, and gives back what it is handed
const C = charts(), K = charts({ keeps: (f) => f as never }), lens = (v: unknown) => ({ get: () => v }), at = { months: ['2026-01'], F: { d0: ['North'], d1: ['A'] } }, last = { last: 3, of: 'month' };
const say = (v: unknown) => JSON.stringify(v);

test('a chart that stands apart shows its own filters', () => {
  assert.equal(say(C.view({ f: { d0: ['South', '', null, 7], month: ['2026-02'] } }, lens(at), 1)), '{"months":["2026-02"],"F":{"d0":["South","7"]}}');
  assert.deepEqual(C.view({ f: { d0: [] } }, lens(at), 1), at);                                       // none of its own that counts: the view it stands in
});
test('one that does not stand apart: its own over the view it stands in, and its own where both name a column', () => {
  assert.equal(say(C.view({ f: { d0: ['South'] } }, lens(at))), '{"months":["2026-01"],"F":{"d0":["South"],"d1":["A"]}}');
  assert.equal(say(C.view({ f: { month: ['2026-09'] } }, lens(at), 0)), '{"months":["2026-09"],"F":{"d0":["North"],"d1":["A"]}}');
  assert.equal(say(C.view({ f: { d2: ['x'] } }, lens({ months: [], F: { month: ['2026-03'], d0: ['North'] } }))), '{"months":[],"F":{"d2":["x"],"month":["2026-03"],"d0":["North"]}}');
  assert.equal(say(C.view({ f: { month: ['2026-09'] } }, lens({ months: [], F: { month: ['2026-03'] } }))), '{"months":["2026-09"],"F":{}}');
  assert.equal(say(C.view({ f: { d0: ['South'] } }, lens({}))), '{"months":[],"F":{"d0":["South"]}}'); assert.equal(say(C.view({ f: { d0: ['South'] } }, null)), '{"months":[],"F":{"d0":["South"]}}');
});
test('one with no filters of its own: the view it stands in, or nothing', () => {
  for (const kpi of [null, undefined, {}, { f: null }, { f: ['x'] }, { f: 'x' }, { f: {} }]) assert.deepEqual(C.view(kpi, lens(at), 1), at);
  for (const l of [null, undefined, {}, { get: 1 }, lens(null), lens({ months: [], F: {} }), lens({ F: { d5: 'x' }, months: 'x' }), { get: () => { throw new Error('no'); } }]) assert.equal(C.view({}, l), null);
});
test('a view that stops as it is asked for leaves the chart its own filters', () => { assert.deepEqual(C.view({ f: { d0: ['South'] } }, { get: () => { throw new Error('no'); } }), { months: [], F: { d0: ['South'] } }); });
test('a rule stays a rule where somebody keeps views, a list is cleaned', () => {
  assert.equal(say(K.view({ f: { d0: last, d1: ['B', null], month: last } }, lens(at), 1)), '{"months":[],"F":{"d0":{"last":3,"of":"month"},"d1":["B"],"month":{"last":3,"of":"month"}}}');
  assert.equal(say(K.view({ f: { month: last } }, lens(at))), '{"months":[],"F":{"month":{"last":3,"of":"month"},"d0":["North"],"d1":["A"]}}');      // its own rule of months, not the months of the view
  assert.equal(say(K.view({ f: { d0: 'x', d1: 5 } }, lens(at), 1)), say(at)); assert.equal(K.view({}, lens(at)), at);      // the view it stands in is handed on as it is
});
test('without who keeps views the part\'s stand-in keeps lists alone', () => {
  assert.equal(C.view({ f: { d0: last } }, lens(at), 1), null); assert.equal(say(C.view({ f: { d0: last, d1: ['B'] } }, null, 1)), '{"months":[],"F":{"d1":["B"]}}');
  const L = charts(); L.on.keeps = () => ({ months: ['later'], F: {} }); assert.equal(say(L.view({}, lens(at))), '{"months":["later"],"F":{}}');      // looked for at each asking
});
test('which columns count: 80 letters of A-Z, a-z, 0-9 and _ . : -, and 200 members', () => {
  const long = 'k'.repeat(80); assert.equal(say(C.view({ f: { 'a b': ['x'], 'd0.x:y-1_': ['y'], [long]: ['1'], [`${long}k`]: ['1'], Z: ['z'], 'é': ['x'], '': ['x'] } }, null, 1)), `{"months":[],"F":{"d0.x:y-1_":["y"],"${long}":["1"],"Z":["z"]}}`);
  const got = C.view({ f: { d0: Array.from({ length: 201 }, (_, i) => i) } }, null, 1)!; assert.equal((got.F.d0 as string[]).length, 200); assert.equal((got.F.d0 as string[])[199], '199');
});
test('nothing that is handed in is changed', () => {
  const own = Object.freeze({ f: Object.freeze({ d0: Object.freeze(['South']) }) }), view = Object.freeze({ months: Object.freeze(['2026-01']), F: Object.freeze({ d1: Object.freeze(['A']) }) });
  assert.equal(say(K.view(own, lens(view))), '{"months":["2026-01"],"F":{"d0":["South"],"d1":["A"]}}');
});
test('"See the detail" stands where the switchboard says so, asked in this order; where there is none, or no such row, it stands', () => {
  const D = charts(); assert.equal(D.on.allowed, undefined); assert.equal(D.made.on('slide'), 'yes'); assert.deepEqual(D.heard, ['core', 'row chap', 'surface slide', 'allowed chap <slide>']);
  assert.equal(charts({ allowed: false }).made.on('dash'), false);
  const N = charts({ row: null }); assert.equal(N.made.on('dash'), true); assert.deepEqual(N.heard, ['core', 'row chap']); const M = charts({ core: false }); assert.equal(M.made.on('slide'), true); assert.deepEqual(M.heard, ['core']);
  M.on.core = true; assert.equal(M.made.on('slide'), 'yes');                                            // one that comes later is found
});
test('no question is asked as the rules are made', () => { assert.deepEqual(charts().heard, []); });
