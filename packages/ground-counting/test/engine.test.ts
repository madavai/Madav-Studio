// The rules one chart engine makes for its page: the lines a chart counts, their sums and order, the period of each line, which period is over.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { linesRules, notedRules, timesRules, type Cube } from '../src/index.ts';
import { linesAsked, notedAsked, timesAsked } from './handed-engine.ts';
import { asBefore } from './old-answers.ts';

test('the period of each line is as the old lines had it, value by value', () => {
  assert.ok(asBefore('times-period-line', timesAsked(timesRules)) >= 5);
});
test('which period is over, and what can only grow, are as the old lines had them, value by value', () => {
  assert.ok(asBefore('noted-period-over-whether', notedAsked(notedRules)) >= 25);
});
test('the lines let through, their sums and their order are as the old lines had them, value by value', () => {
  assert.ok(asBefore('lines-let-through-sums', linesAsked(linesRules, timesRules)) >= 130);
});
test('a chart drawn a year back does not stop at a table of sums that is shared and frozen', () => {
  const { yearPut } = linesAsked(linesRules, timesRules), d = { form: 'columns', m: 'amount', dims: ['shop'] };
  // the kept sums (`cube`) are frozen: the old lines, which were not strict, passed over the write without a word
  assert.deepEqual((yearPut(d, [1, 2], [1, 2, 3, 4, 5], {}) as Cube).gap, {});
  assert.deepEqual((yearPut({ ...d, dims: ['month'] }, [1], [1, 2, 3, 4, 5], {}) as Cube).gap, { '2025-01': 1, '2025-12': 1, '2026-01': 1, '2026-03': 1 });
});
