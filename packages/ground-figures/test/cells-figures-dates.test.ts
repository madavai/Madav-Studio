import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { figuresDates, flat } from '../src/index.ts';
import { handed, questions } from './handed.ts';
import { asBefore } from './old-answers.ts';

const rules = figuresDates(handed);

test('a table\'s figures and dates are read and written as the old lines did it, value by value', () => {
  assert.ok(asBefore('cells-figures-dates', questions(rules)) > 600);
});
test('three letters are money only where they name one: every currency the reader of a file knows, and no other word', () => {
  const coins = 'EUR USD GBP JPY CNY INR KRW BRL CAD AUD MXN NZD HKD ILS VND PHP TWD CHF SEK NOK DKK PLN CZK HUF ZAR SGD TRY AED SAR IDR THB MYR EGP NGN'.split(' ');
  for (const c of coins) assert.deepEqual([rules.tnum(`5 ${c}`)?.suf, rules.tnum(`${c} 5`)?.pre], [` ${c}`, `${c} `]);
  for (const c of ['SKU', 'ABC', 'EU', 'USDT', 'eur']) assert.deepEqual([rules.tnum(`5 ${c}`), rules.tnum(`${c} 5`)], [null, null], c);
});
test('a figure written by its form reads back as the same figure', () => {
  for (const v of [0, 1, -1, 12.5, 1234.5, -0.25, 1e6]) for (const nf of [{ k: 'num', d: 2 }, { k: 'pct', d: 2 }, { k: 'cur', d: 2, cur: 'EUR' }]) assert.equal(rules.tnum(rules.tfmt(v, nf))?.v, v, `${v} ${nf.k}`);
});
test('a day is the same day however it was typed, and is written as its form says', () => {
  for (const t of ['2026-12-12', '12/12/2026', '12 Dec 2026', 'Dec 12, 2026', '12 décembre 2026', '12 de diciembre de 2026']) assert.equal(rules.tdate(t)?.v, 46368, t);
  assert.deepEqual(['d', 'n', 'm', 'q', 'l', 'w'].map((p) => rules.tdfmt(46368, p)), ['12 Dec 2026', '12/12/2026', 'Dec 2026', 'Q4 2026', '12 December 2026', 'Sat 12 Dec 2026']);
});
test('the signs of money are looked through once for one table of signs, and anew for another', () => {
  let asked = 0; const table = (s: string) => ({ get USD() { asked += 1; return s; } }), first = table('$'), second = table('¤'); let now = first;
  const r = figuresDates({ ...handed, page: { ...handed.page, SIGNS: () => now } });
  r.tnum('$5'); r.tnum('$6'); assert.equal(asked, 1); now = second; assert.equal(r.tnum('¤5')?.v, 5); assert.equal(asked, 2);
});
test('a new line in a cell reads as a space', () => { assert.deepEqual([flat('a \n b'), flat('a b'), flat('a\n\nb')], ['a b', 'a b', 'a b']); });
test('they name no page, no store, no network, no chance and no clock', () => {
  assert.doesNotMatch(fs.readFileSync(new URL('../src/cells-figures-dates.ts', import.meta.url), 'utf8').replace(/^\s*\/\/.*$/gm, ''), /\b(document|window|globalThis|PORTAL|localStorage|querySelector|addEventListener|performance|setTimeout|fetch)\b|\bDate\.now\b|\bnew Date\(\s*\)|\bMath\.random\b/);
});
