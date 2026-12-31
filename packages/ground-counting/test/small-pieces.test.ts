import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  BESIDE_FORMS, BESIDE_MORE, NOTICE_KINDS, PLAY_KEYS, PLAY_SPEEDS, PLAY_USUAL, besideCube, besideKeep, besideOn, besideRest, besideYears, noticeFind, noticeOver, noticePick, orderBegin, orderKept, orderLaid,
  playClean, playFrame, playKeyOf, playMonths, playName, playNext, playPlace, playSecs, thenNowClean, thenNowName, thenNowPeriods, thenNowPick, type Counted, type Measure,
} from '../src/index.ts';
import { naming, periods as rule } from './handed.ts';
import { asBefore } from './old-answers.ts';

test('then and now: the periods offered and the two chosen are as the old lines had them, value by value', () => {
  assert.ok(asBefore('thennow-years-months-may', { clean: thenNowClean, name: thenNowName, periods: thenNowPeriods, pick: thenNowPick }) >= 15);
});
test('playing through time: the months of a frame and every act answer as the old lines did, value by value', () => {
  assert.ok(asBefore('timeplay-months-frame-shows', { playClean, playFrame, playKeyOf, playMonths, playName, playNext, playPlace, playSecs }) >= 60);
  assert.deepEqual([PLAY_SPEEDS, PLAY_USUAL, PLAY_KEYS], [[0.5, 1, 2, 3], 1, { k: 'play', r: 'replay', ',': 'back', '.': 'fwd', j: 'jump', t: 'bar' }]);
});
test('measures and years beside each other are counted as the old lines did, value by value', () => {
  assert.ok(asBefore('beside-figures-several-measures', {
    besideOn, besideYears,
    besideKeep: (list: unknown, m: unknown, known: string[]) => besideKeep(list, m, (k) => known.includes(k)),
    besideCube: (q: Counted, L: { m: Measure; v1: Record<string, unknown> }[]) => { let names; const o = besideCube(q, L, (n) => { names = n; }); return [o, names, q]; },
    besideRest: (q: Counted, keys: string[]) => { const f = besideRest(q); return f && keys.map(f); },
  }) >= 13);
  assert.deepEqual([BESIDE_FORMS, BESIDE_MORE], [{ columns: 1, bars: 1, line: 1, area: 1, radar: 1 }, 2]);
});
test('the names of the measures are handed over before they are filled in, new ones for every drawing', () => {
  const seen: Record<string, string>[] = [], q: Counted = { m: { label: 'Sales' }, v1: {}, keys1: [] };
  for (const label of ['Cost', 'Units']) besideCube(q, [{ m: { label }, v1: {} }], (n) => { assert.deepEqual(n, {}); seen.push(n); });
  assert.deepEqual(seen, [{ '=0': 'Sales', '=1': 'Cost' }, { '=0': 'Sales', '=1': 'Units' }]);
});
test('a spike, a dip, a record, a run broken and the period that is over: as the old lines said, value by value', () => {
  assert.ok(asBefore('notice-counts-spike-record', { noticeFind, noticePick, noticeOver: (stamps: unknown[], g: unknown) => noticeOver(stamps, g, rule) }) >= 80);
  assert.deepEqual(NOTICE_KINDS, ['spike', 'dip', 'high', 'low', 'breakUp', 'breakDown']);
});
test("an order of one's own is begun, laid and kept as the old lines did, value by value", () => {
  assert.ok(asBefore('sortcard-order-begun-laid', { orderKept, orderBegin: (l: string[]) => orderBegin(l, naming), orderLaid: (own: string[], now: string[]) => orderLaid(own, now, naming) }) >= 14);
});
test("over time a chart's own notice comes before a stronger one of a member; else the member speaks", () => {
  const months = ['2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06'], F = { months, tot: { v: [10, 10, 10, 10, 10, 11] }, rows: [{ n: 'Italy', v: [1, 1, 1, 1, 1, 9] }] };
  assert.deepEqual([noticePick(F, true)!.kind, noticePick(F, true)!.who, noticePick(F)!.kind, noticePick(F)!.who], ['high', undefined, 'spike', 'Italy']);
});
