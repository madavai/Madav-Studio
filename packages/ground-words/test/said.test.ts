import assert from 'node:assert/strict';
import { test } from 'node:test';
import { boardSays, checkFound, checkSaid, checksHead, filterGone, filterSays, period } from '../src/index.ts';
import { asBefore } from './old-answers.ts';

test('the foot of a board, a check and a filter are said as before, value by value', () => {
  assert.equal(asBefore('board', { boardSays }), 150);
  assert.equal(asBefore('datarules', { checkSaid, checkFound, checksHead }), 110);
  assert.equal(asBefore('filters', { filterGone, filterSays, period }), 343);
});

test('the foot of a board, in the three languages and in English for any other', () => {
  assert.equal(boardSays({ now: 100, after: 90 }, { lang: 'fr', at: '2026-12-29' }), 'Maintenant 100 · après le tableau 90, −10 · Décidé le 2026-12-29');
  assert.equal(boardSays({ now: 1, after: 1 }, { lang: 'de' }), 'Now 1 · after the board 1, 0 · Not decided');
});

test('a check and what it found', () => {
  assert.equal(checkSaid({ kind: 'between', col: 'Price', min: 1, max: 9 }), 'Price is between 1 and 9');
  assert.deepEqual([checkFound({ n: 1 }), checkFound({ n: 14 }), checkFound({ n: 0 })], ['1 row', '14 rows', '']);
  assert.equal(checksHead({ pass: 3, found: 0 }), 'All checks pass');
});

test('a filter, its ready times, and the months a figure covers', () => {
  assert.equal(filterSays({ top: 5, not: 1, in: ['a', 'b', 'c'] }, { kept: 6 }), 'the 5 largest, 6 with ties, all but 3 chosen');
  assert.equal(filterSays({ last: 1, of: 'day' }, { old: true }), 'Newest day', '"today" is said only where it is true');
  assert.equal(period(['a', 'b', 'c'], { b: 1, c: 1 }, (m) => m.toUpperCase()), 'B to C');
});
