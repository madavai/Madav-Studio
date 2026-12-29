import assert from 'node:assert/strict';
import { test } from 'node:test';
import { level, order, said, start, trail, txt } from '../src/index.ts';
import { asBefore } from './old-answers.ts';

const page = { dims: [['month', 'Month'], ['region', 'Region'], ['country', 'Country']], months: ['2026-01', '2026-02'] };

test('the levels of a chart dived into are as the old lines made them, value by value', () => {
  assert.ok(asBefore('dive-grouping-comes-next', { level, order, said, start, trail, txt }) > 520);
});
test('a chart opens at its own grouping, and goes down through the others, the months and every line', () => {
  assert.equal(start({ dims: ['country'] }, page), 'country');
  assert.deepEqual(order({ dims: ['country'] }, page, ['country']), ['region', 'month', '']);
  assert.deepEqual(order({ dims: ['month'] }, page, ['month']), ['region', 'country', ''], 'the months are no grouping, and are not tried twice');
});
test('a level is narrowed by the steps taken, and leaves the chart it came from as it was', () => {
  const d = { form: 'ring', dims: ['country'], f: {}, title: 'Sales', tab: 'Main' }, was = JSON.stringify(d);
  const l = level(d, 'region', [{ k: 'country', n: 'Italy' }], { months: [], F: {} });
  assert.deepEqual([l.d.form, l.d.dims, l.d.title, 'tab' in l.d, l.view.F], ['ring', ['region'], '', false, { country: ['Italy'] }]);
  assert.equal(JSON.stringify(d), was);
});
