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
