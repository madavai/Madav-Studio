// The chart's smaller rules: filters and what-ifs, a press on a mark, countries, a goal, a table's totals, a joined source.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as part from '../src/index.ts';
import { dctlAsked, fillAsked, goalAsked, sheetAsked, tableAsked } from './handed-chart.ts';
import { asBefore } from './old-answers.ts';

test('a line passes its filters, and a what-if makes the factor, as the old lines had it, value by value', () => {
  assert.ok(asBefore('dctl-does-line-pass', dctlAsked(part)) >= 20);
  const { dctlSet, dctlOnly, dctlJoin } = part;
  assert.ok(asBefore('dctl-press-mark', { dctlSet, dctlOnly, dctlJoin }) >= 5);
});
test('the lines that pass are worked out once for one list and one set of filters', () => {
  const rows = [['n'], ['s']], keys: string[] = [], once: part.Once = (_l, key, work) => { keys.push(key); return work(); };
  assert.deepEqual(part.dctlKeep(rows, { shop: 0 }, { shop: { s: 1, n: 0 } }, '', once), [['s']]);
  assert.equal(part.dctlKeep(rows, { shop: 0 }, {}, '', once), rows, 'without a filter it is the very list');
  assert.deepEqual(keys, ['keep||shop@0:s']);
});
test('a name is matched to its country, and the figures fall into five steps, as the old lines had it, value by value', () => {
  assert.ok(asBefore('fillmap-name-matched-country', fillAsked(part)) >= 20);
  assert.equal(part.FILL_COUNT, 5);
});
test('a figure is near its goal, nearly there or behind, as the old lines had it, value by value', () => {
  assert.ok(asBefore('goal-borders-change-same', goalAsked(part.goalRules)) >= 80);
});
test("whether less is better is asked of a measure's name each time", () => {
  let less = false; const g = part.goalRules({ less: () => less });
  assert.equal(g.low({}, 'Cost'), false); less = true; assert.equal(g.low({}, 'Cost'), true);
});
test("a table's total, average, count and change are as the old lines had them, value by value", () => {
  assert.ok(asBefore('tablook-totals-averages-changes', tableAsked(part)) >= 20);
});
test('the figures of a joined source are as the old lines had them, value by value', () => {
  assert.ok(asBefore('sheet-figures-joined-source', sheetAsked(part)) >= 10);
});
