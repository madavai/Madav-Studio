import assert from 'node:assert/strict';
import { test } from 'node:test';
import { inUnit, ofUnit, unit, UNITS } from '../src/index.ts';
import { asBefore } from './old-answers.ts';

test('lengths in a unit answer as the old lines did, value by value', () => {
  assert.ok(asBefore('units', { inUnit, ofUnit, unit }) > 110);
  assert.deepEqual(UNITS, ['in', 'cm', 'pt']);
});

test('a length typed in a unit is said again as it was typed', () => {
  assert.equal(inUnit(1, 'cm'), 2.54);
  assert.equal(inUnit(0.98, 'cm'), 2.5);
  assert.equal(inUnit(1.43, 'cm', 3.64), 3.64);
  for (let i = 1; i <= 4000; i += 1) {
    const typed = i / 100, kept = Math.round(ofUnit(typed, 'cm') * 100) / 100;
    assert.equal(inUnit(kept, 'cm', typed), typed);
  }
});
