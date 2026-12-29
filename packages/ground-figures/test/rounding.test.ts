import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fixed, int, n } from '../src/index.ts';
import { asBefore } from './old-answers.ts';

test('rounding answers as the old lines did, value by value', () => {
  assert.ok(asBefore('rounding', { fixed, int, n }) > 170);
});

test('the exact value is rounded, a tie to the even digit, as Python does', () => {
  assert.deepEqual([fixed(0.5, 0), fixed(1.5, 0), fixed(2.5, 0), fixed(-2.5, 0)], ['0', '2', '2', '-2']);
  assert.equal(fixed(2.675, 2), '2.67', '2.675 is held as a little less');
  assert.deepEqual([n(1.25), n(2), n(-0.0001)], ['1.25', '2', '0']);
  assert.throws(() => int('x'), /not a number: x/);
});
