import assert from 'node:assert/strict';
import { test } from 'node:test';
import { apart, bucketOf, burnOf, cardsOf, civil, drainOf, evenOf, lampOf, monthDays, paceOf, quads, rateOf, runOf, snowOf, statusOf, stockOf, type Figures } from '../src/index.ts';
import { asBefore } from './old-answers.ts';

test('budget, burn-down, break-even and pace answer as the old lines did, value by value', () => {
  assert.ok(asBefore('blocks-budget-burn-down', { bucketOf, burnOf, cardsOf, drainOf, evenOf, paceOf, runOf, snowOf, statusOf }) > 460);
});
test('lights, the pace a day and days of stock answer as the old lines did, value by value', () => {
  assert.ok(asBefore('blocks-records-pace-stock', { lampOf, monthDays, rateOf, stockOf }) > 200);
});
test('the outlier, the corners and the days of the calendar answer as the old lines did, value by value', () => {
  assert.ok(asBefore('blocks-forecast-outlier', { apart, civil, quads }) > 220);
});

const F = (tot: number[], rows: Figures['rows'] = []): Figures => ({
  m: 'Sales', months: tot.map((_, i) => `2026-0${i + 1}`), names: tot.map((_, i) => `month ${i + 1}`), rows, tot: { v: tot, s: tot.map(String) }, all: { v: tot.reduce((a, b) => a + b, 0), s: '' },
});

test('a budget is spent, runs out or lasts', () => {
  assert.equal(drainOf({ tg: 100 }, F([40, 70, 10]))!.by, 'spent');
  assert.equal(drainOf({ tg: 100 }, F([40, 70, 10]))!.at, 'month 2');
  assert.deepEqual([drainOf({ tg: 100 }, F([20, 20, 20]))!.months, drainOf({ tg: 100 }, F([20, 20, 20]))!.at], [2, 'May 2026']);
  assert.equal(drainOf({ tg: 100 }, F([20, -20]))!.by, 'lasts');
});
test('the first month a running total reaches the target; the pace the year needs', () => {
  assert.equal(evenOf({ tg: 50 }, F([20, 20, 20]))!.at, 2);
  assert.equal(evenOf({ tg: 500 }, F([20, 20, 20]))!.at, -1);
  assert.deepEqual([paceOf({ tg: 480 }, F([20, 20, 20]))!.on, paceOf({ tg: 480 }, F([20, 20, 20]))!.need], [false, 46.667]);
});
test('days come from the months themselves, a leap year too', () => {
  assert.deepEqual(['2024-02', '2026-02', '1900-02', '2000-02', '2026-12', 'x'].map(monthDays), [29, 28, 28, 29, 31, 0]);
  assert.equal(civil(2026, 13, 1), civil(2027, 1, 1));
});

// Members with one month's figure each.
const members = (...l: [string, number][]): Figures => F([l.reduce((a, [, v]) => a + v, 0)], l.map(([n, v]) => ({ n, v: [v], s: [String(v)] })));

test('the lights against a target: at it, from nine tenths of it, under that', () => {
  assert.deepEqual(lampOf({ tg: 100 }, members(['a', 100], ['b', 99], ['c', 90], ['d', 89])).st, { a: 'ok', b: 'warn', c: 'warn', d: 'bad' });
});
test('the lights by rank: equal figures keep their order, and ten members at most have one', () => {
  assert.deepEqual(lampOf(null, members(['a', 5], ['b', 5], ['c', 5], ['d', 5])).st, { a: 'ok', b: 'ok', c: 'warn', d: 'bad' });
  assert.equal(Object.keys(lampOf(null, members(...Array.from({ length: 11 }, (_, i): [string, number] => [`m${i}`, i]))).st).length, 10);
});
test('a board: members of one status stand in one column, and half of the members have to be statuses', () => {
  const half: [string, number][] = [['To do', 3], ['Backlog', 1], ['Done', 4], ['Italy', 9], ['Spain', 9], ['France', 9]];
  const b = cardsOf(members(...half))!;
  assert.deepEqual([b.cols, b.real, b.cards, b.per], [[{ c: 0, n: 'To do' }, { c: 2, n: 'Done' }], [[4, 4]], [[12, 12]], 0.333]);
  assert.equal(cardsOf(members(...half, ['Greece', 9])), null);
});
test('a snowball needs a total above zero at its end, and more than its last month', () => {
  assert.deepEqual([snowOf(F([5, 5, -10])), snowOf(F([0, 0, 7]))], [null, null]);
});
test('a rate is said for the first of a day, a week or the month that reaches one', () => {
  assert.deepEqual([4, 5, 31].map((v) => rateOf(F([v]))!.span), ['month', 'week', 'day']);
});
test('a burn-down that ends at nothing is on time; one that leaves a little is not', () => {
  assert.deepEqual([burnOf({ tg: 100 }, F([50, 50]))!.ahead, burnOf({ tg: 100 }, F([50, 49.95]))!.ahead], [true, false]);
});
test('a pace that ends right at the target is on; months with no date count twelve at most', () => {
  assert.deepEqual([240, 241].map((tg) => paceOf({ tg }, F([20, 20, 20]))!.on), [true, false]);
  const none = Array.from({ length: 14 }, (_, i) => `q${i}`), p = paceOf({ tg: 999 }, { ...F(none.map(() => 10)), months: none, names: none })!;
  assert.deepEqual([p.so, p.end, p.done, p.need, p.short, p.year], [140, 140, 12, 0, 859, '']);
});
test('a budget that lasts whole months is not said to last one more', () => {
  assert.equal(drainOf({ tg: 4.2 }, F([0.7, 0.7, 0.7]))!.months, 3);
});
