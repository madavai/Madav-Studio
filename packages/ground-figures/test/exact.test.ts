import assert from 'node:assert/strict';
import { test } from 'node:test';
import { exact } from '../src/index.ts';
import { asBefore } from './old-answers.ts';

test('a figure, a share and an amount are written as the old lines wrote them, value by value', () => {
  assert.ok(asBefore('exact', exact as never) > 460);
});

test('as many decimals as four figures hold, and never 0 for what is not', () => {
  const said = [1.6, 12.35, 2, 100.4, 1234.5, 1970651, 0.75, -0.4, 0.00002].map(exact.plain);
  assert.deepEqual(said, ['1.6', '12.35', '2', '100.4', '1,235', '1,970,651', '0.75', '-0.4', '0.00002']);
});

test('money, thousands, brackets and shares', () => {
  assert.equal(exact.shape(-1234.5, { nf: 'acc', cur: '$', dec: 2 }), '($1,234.50)');
  assert.equal(exact.shape(1234.5, { nf: 'k' }), '1.2K');
  assert.equal(exact.shape(12, { tail: ' h' }), '12 h');
  assert.equal(exact.shape(null, {}), '–');
  assert.deepEqual([exact.pct(-12.4), exact.pct(0.02), exact.pct(100)], ['-12%', '0.02%', '100%']);
  assert.deepEqual([exact.cell(0.004), exact.cell(12.345), exact.cell(null)], [0.004, 12.35, '']);
});
