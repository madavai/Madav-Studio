import assert from 'node:assert/strict';
import { test } from 'node:test';
import { stamp } from '../src/index.ts';

const now = new Date(2026, 11, 29, 9, 0);

test('the day, the month in words and the hour; the year only where it is another one', () => {
  assert.deepEqual(stamp.rows([{ at: new Date(2026, 11, 23, 22, 40), name: 'Orders' }], now), [{ t: '23 December, 22:40', name: 'Orders' }]);
  assert.deepEqual(stamp.rows([{ at: new Date(2025, 0, 1, 0, 5), name: 'Orders' }], now), [{ t: '1 January 2025, 00:05', name: 'Orders' }]);
});

test('every month has its name', () => {
  const said = Array.from({ length: 12 }, (_, m) => stamp.rows([{ at: new Date(2026, m, 9, 7, 3) }], now)[0]!.t);
  assert.deepEqual(said, ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((m) => `9 ${m}, 07:03`));
});

test('each source once, the newest first; a time that is none, nought or before 1970 is not named', () => {
  const list = [
    { at: new Date(2026, 5, 1, 8, 0), name: 'Old' }, { at: new Date(2026, 5, 2, 8, 0), name: 'New' }, { at: new Date(2026, 5, 1, 8, 0), name: 'Old' },
    { at: 'x', name: 'Bad' }, { at: 0, name: 'Nought' }, { at: -5, name: 'Before' }, { name: 'None' }, null, undefined,
  ];
  assert.deepEqual(stamp.rows(list, now), [{ t: '2 June, 08:00', name: 'New' }, { t: '1 June, 08:00', name: 'Old' }]);
  for (const none of [null, undefined, {}, 'x', []]) assert.deepEqual(stamp.rows(none, now), []);
});
