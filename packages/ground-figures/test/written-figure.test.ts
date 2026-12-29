import assert from 'node:assert/strict';
import { test } from 'node:test';
import { at, count, ease, write } from '../src/index.ts';
import { asBefore } from './old-answers.ts';

test('a written figure is read and written as the old lines did, value by value', () => {
  assert.ok(asBefore('written-figure', { at, count, ease, write }) > 200);
});

test('another number is written the way the figure was, and at the end the very text stands', () => {
  const c = count('$1,234.50 M');
  assert.deepEqual(c, { pre: '$', end: 1234.5, dec: 2, sep: true, post: ' M', text: '$1,234.50 M' });
  assert.equal(write(c, 9876543.219), '$9,876,543.22 M');
  assert.equal(at(c, 1), '$1,234.50 M');
  assert.equal(at(c, 0), '$0.00 M');
  assert.equal(count('no figure'), null);
});
