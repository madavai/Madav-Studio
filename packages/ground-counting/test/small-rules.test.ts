// A stack's parts, sliders, periods, a board to decide at, a dragged mark, what is remarkable, the order of members and the rules of right figures.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as part from '../src/index.ts';
import { add, made, smallAsked } from './handed-small.ts';
import { asBefore } from './old-answers.ts';

const m = made(part), asked = smallAsked(m), F = m.figures, P = m.periods;

for (const [piece, least, says] of [
  ['stack', 10, "where a stack's parts begin and end"], ['fileplay', 5, 'what the sliders make of a figure'], ['periods', 70, 'which period a day stands in, and how it is written'],
  ['board', 8, "a board's columns, its totals and its decision"], ['handle', 30, 'a what-if on a mark and money poured'], ['remark', 30, 'what is remarkable, and its sentence'],
  ['order', 35, "the order of a chart's members"], ['figures', 110, 'how right figures are worked out'],
] as const) test(`${says}: as the old lines had it, value by value`, () => { assert.ok(asBefore(piece, asked[piece]!) >= least); });

test('every day of four hundred years has its number, and the next one follows it', () => {
  assert.deepEqual([P.day(61), P.day(46112), P.day(46112.9)], ['1900-03-01', '2026-03-31', '2026-03-31']);
  let was = P.day(-36522), week = P.key(was, 'w');
  assert.equal(was, '1800-01-01');
  for (let n = -36521; n <= 146100 - 36521; n += 1) {
    const now = P.day(n), its = P.key(now, 'w');
    assert.equal(P.next(was), now, `after ${was}`);
    if (its !== week) assert.equal(P.next(week), its, `the week after ${week}`);
    was = now; week = its;
  }
  assert.deepEqual([P.key('2026-01-01', 'w'), P.key('2027-01-01', 'w'), P.key('2024-12-30', 'w')], ['2026-W01', '2026-W53', '2025-W01']);
});

test('an average that is nought is a figure, and a member without one is none', () => {
  assert.deepEqual([F.meanOf([0, 4]), F.meanOf([0, 0]), F.meanOf(undefined), F.way('avg')!.val([0, 4])], [0, null, null, 0]);
  assert.equal(F.way('diff')!.word!('Lyon'), '\u0001Lyon', 'a word is told apart from a figure');
  assert.equal(F.way('diff')!.val(['7', 7, '\u00017'].reduce((a: unknown, v) => F.way('diff')!.add(a, v), undefined)), 2);
});

test('without the exact adding, figures are added as plain numbers', () => {
  const plain = part.figuresRules({}), avg = plain.way('avg')!;
  assert.deepEqual([[2, 4], [3, 5]].reduce((a: any, p) => plain.over(a, p), undefined), [5, 9]);
  assert.deepEqual([2, null, 5].reduce((a: unknown, v) => avg.add(a, v), undefined), [7, 2]);
  assert.throws(() => plain.worked('sub', 1, 2), TypeError); assert.equal(plain.worked('per', 1, 2), 0.5);
  const log: unknown[] = [], exact = part.figuresRules({ exact: { add: (a, x) => { log.push(x); return add(a, x); } } });
  exact.derive('run', { keys1: ['a', 'b'], v1: { a: 0.1, b: 0.2 } }, {}); assert.deepEqual(log, [0.1, 0.2], 'a running total is added exactly');
});

test('an order by another figure needs that figure, also where a page has a measure of any name', () => {
  assert.deepEqual(m.order.clean({ sort: 'by' }, () => true), {}); assert.deepEqual(m.order.clean({ sort: 'by', sb: 'm1' }, () => true), { sort: 'by', sb: 'm1' });
});

test('a calculation writes into the sums it is handed, and leaves those that may not be written into as they are', () => {
  const sums = () => ({ keys1: ['2025-01', '2025-02'], v1: { '2025-01': 10, '2025-02': 15 }, m: 'cost', total: 25 as number | null });
  for (const c of ['run', 'share', 'ma3', 'ytd', 'ytdy', 'prev', 'prevp', 'yoy', 'yoyp']) {
    const kept = Object.freeze(sums()); assert.equal(F.derive(c, kept, { signed: () => '' }), kept); assert.deepEqual(kept, sums(), `${c}, kept sums`);
    const open = sums(); assert.equal(F.derive(c, open, { signed: () => '' }), open); assert.notDeepEqual(open, sums(), `${c}, open sums`);
  }
});

test('the largest of small figures is remarkable too, and a long name is cut', () => {
  const says = (F: unknown, name?: string) => m.remark.facts([{ id: 't', name, F }]).map((f) => f.said);
  assert.deepEqual(says({ rows: [{ n: 'Lyon', v: [0.4], s: ['0.4'] }, { n: 'Paris', v: [0.3] }] }, 'Cost'), ['Lyon alone is more than half of Cost: 57%.']);
  assert.deepEqual(says({ rows: [{ n: 'Lyon', v: [0] }, { n: 'Paris', v: [-2] }] }, 'Cost'), [], 'nothing above nought, nothing said');
  assert.deepEqual(says({ rows: [{ n: 'Lyon', v: [0] }, { n: 'Paris', v: [0] }], all: { v: 5 } }, 'Cost'), [], 'a whole without a part above nought');
  assert.deepEqual(says({ m: 'c'.repeat(90), rows: [{ n: 'Lyon', v: [3] }, { n: 'Paris', v: [1] }] }), [`Lyon alone is more than half of ${'c'.repeat(80)}: 75%.`]);
});

test("a chart's title is asked each time, and only of a chart without a name of its own", () => {
  let far: ((q: any) => unknown) | undefined, times = 0;
  const r = part.remarkRules({ farTitle: () => { times += 1; return far; } }), chart = { k: 'chart', kpi: { title: 'Cost' } };
  assert.equal(r.name(chart), 'Cost'); far = () => 'Cost by city'; assert.equal(r.name(chart), 'Cost by city');
  assert.equal(r.name({ ...chart, nm: 'Mine' }), 'Mine'); assert.equal(r.name({ ...chart, k: 'blk' }), 'Cost'); assert.equal(times, 2);
});
