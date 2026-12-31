import assert from 'node:assert/strict';
import { test } from 'node:test';
import { REGISTER_FRAMES, WORK_HOW, workRows, workSay, type WorkWays } from '../src/index.ts';
import { asBefore } from './old-answers.ts';

const F: Readonly<Record<string, Readonly<Record<string, string>>>> = REGISTER_FRAMES;
// The recorded questions name the register's sentences by their language, so that they do not stand here a hundred times.
const say = (w: unknown, o?: WorkWays): unknown => workSay(w, o && typeof o.frames === 'string' && F[o.frames] ? { ...o, frames: F[o.frames] } : o);
const w = { v: '€55.2M', how: 'sum', m: 'Amount', n: 1284, file: '2026.xlsx', when: '2026-01 to 2026-10', f: ['Year: 2026', 'Region: West'] };

test('a figure\'s working is said as before, value by value', () => {
  assert.equal(asBefore('working', { workRows, workSay: say as (...given: never[]) => unknown }), 641);
});

test('the ways a figure is counted, each with its sentence in three languages', () => {
  assert.deepEqual(WORK_HOW, ['sum', 'avg', 'count', 'ratio', 'is']);
  for (const l of ['en', 'fr', 'es']) assert.equal(new Set(WORK_HOW.map((how) => workSay({ ...w, how }, { frames: F[l], lang: l }).lines[0])).size, 5, l);
});

test('its own filters are said as its own, none as none, and six at the most', () => {
  const last = (more: object): string => workSay({ ...w, ...more }, { frames: F.en }).lines.at(-1)!;
  assert.equal(last({}), 'Filters in force: Year: 2026 · Region: West.');
  assert.equal(last({ own: true }), 'Its own filters, whatever the page says: Year: 2026 · Region: West.');
  assert.equal(last({ f: [] }), 'Filters in force: none.');
  assert.equal(last({ f: ['1', '', '2', '3', '4', '5', '6', '7'] }), 'Filters in force: 1 · 2 · 3 · 4 · 5 · 6.');
});

test('no markup and no unseen sign of a name passes', () => {
  assert.deepEqual(workSay({ v: '<b>1</b>', m: 'x\u0007<i>', n: 2, how: 'bogus' }, { frames: F.en }).lines[0], 'b 1 /b = the sum of x i over 2 rows.');
});

test('a place without a name in a sentence stays as it is written', () => {
  assert.equal(workSay(w, { frames: { workSum: '{} {v}{none}' } }).lines[0], '{} €55.2M');
});
