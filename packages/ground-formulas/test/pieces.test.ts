// Every piece answers as the old Studio's own lines did, question by question: the questions were chosen by breaking the piece at one place at a time.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cardFirstRows, cardHeadings, columnWorks, digits, formulaTyped, livingFigures, typed, typedChanges, workbookFormulas } from '../src/index.ts';
import { book, bookByValues } from './handed-book.ts';
import { cardByValues, handed, type CardGiven } from './handed-card.ts';
import { cellRules, formulaTypedByValues, living, livingByValues, sheet, typedByValues, worksByValues } from './handed.ts';
import { asBefore } from './old-answers.ts';

test("a living sentence's figures are found, read and worked out as before", async () => { assert.ok(await asBefore('living-figures-read-worked', livingByValues(livingFigures(living))) >= 43); });
test('a column made by a formula is worked out for every row as before, in parts', async () => { assert.ok(await asBefore('sheetface-column-formula-worked', worksByValues(digits, columnWorks)) >= 18); });
test("a sheet's typed changes are written and done again as before", async () => { assert.ok(await asBefore('unsaved-sheet-typed-changes', typedByValues(typed, typedChanges)) >= 22); });
test('a formula typed into a cell, and what is said of it, are as before', async () => { assert.ok(await asBefore('tabletools-formula-typed-said', formulaTypedByValues(formulaTyped(cellRules))) >= 34); });
test("a workbook's formulas come in, are said anew and are told as before", async () => { assert.ok(await asBefore('sources-workbook-formulas', bookByValues(workbookFormulas)) >= 180); });

test("a formula's card offers the headings and values, takes a click, and tries the first rows as before", async () => { assert.ok(await asBefore('fcard-headings-first-rows', cardByValues(cardHeadings, cardFirstRows)) >= 143); });
test('a cell between two tables belongs to the one at its left, also where the other is nearer', () => {
  const table = (c0: number, head: string) => ({ r: 0, a: 1, b: 2, c0, c1: c0, heads: [head], keys: [], figs: [] });
  for (const c of [1, 2, 3]) {
    const g: CardGiven = { sheet: [['Country', '', '', '', 'Price'], ['Italy', '', '', '', '1'], ['Peru', '', '', '', '2']], tables: [table(0, 'Country'), table(4, 'Price')], cur: { r: 1, c, text: '' }, card: null, vals: [] };
    assert.deepEqual(cardHeadings(handed(g).heads).at()!.own!.heads, ['Country']);
  }
});
test('a long count goes on by itself, tells the place once, and is given up when the formula is another one', () => {
  const g: CardGiven = { sheet: [['Country', 'Sales', '', '', 'Country', 'Price'], ['Italy', '1', '', '', 'Italy', '2'], ['Peru', '3', '', '', 'Peru', '4']], cur: { r: 1, c: 3, text: '' }, found: [1, 1, 2],
    tables: [{ r: 0, a: 1, b: 2, c0: 0, c1: 2, heads: ['Country', 'Sales', ''], keys: [], figs: [] }, { r: 0, a: 1, b: 2, c0: 4, c1: 5, heads: ['Country', 'Price'], keys: [], figs: [] }],
    card: { k: 'find', parts: [{ k: 'col' }, { k: 'col', of: 0 }, { k: 'mine', of: 1 }, { k: 'else', list: ['Not found'] }] }, vals: ['$F$2:$F$3', '$E$2:$E$3', 'A2', '""'] };
  const h = handed(g), rows = cardFirstRows({ ...h.rows, headings: cardHeadings(h.heads) }), told = () => h.asked.filter((x) => x === 'again').length;
  assert.equal(rows.found(), 'Counting\u2026'); h.waits.shift()!(); assert.equal(told(), 0); h.waits.shift()!(); assert.equal(told(), 1);
  assert.equal(rows.found(), 'Found for 1 row, not for 1.'); assert.equal(h.waits.length, 0);
  h.hand.vals = ['$F$2:$F$3', '$E$2:$E$3', 'A2', '"Not found"']; assert.equal(rows.found(), 'Counting\u2026');
  h.hand.vals = ['$F$2:$F$3', '$E$2:$E$3', 'B2', '""']; rows.found(); const waiting = h.waits.length; h.waits.shift()!(); assert.equal(h.waits.length, waiting - 1); assert.equal(told(), 1);
});
test('a long column waits after every 20,000 rows, and gives an answer for each', async () => {
  for (const [n, waits] of [[19999, 0], [20000, 0], [20001, 1], [40000, 1], [40001, 2]] as const) {
    const [out, calc, waited] = await worksByValues(digits, columnWorks).works({ rows: Array(n).fill([1]), data: { a: Array(n).fill(3) }, calc: [{ id: '1', name: 'Twice', kind: 'fm', fm: '={a}*2' }] });
    assert.deepEqual([out['1'].length, out['1'][0], out['1'].at(-1), calc[0].is, waited], [n, 3, 3, 'sum', waits]);
  }
});
test('what is written and what is done again ask one memory: a set made for another page knows nothing of it', () => {
  const X = sheet({ now: 0, by: 0 }), one = typedChanges(X), two = typedChanges(X), start = { rows: [['a']], steps: [] };
  const a = X.act(start, { k: 'put', at: [0, 0], t: 'b' }), b = X.act(a, { k: 'paste', at: [1, 0], of: a });
  one.part([], b.steps); two.part([], a.steps);
  const again = X.act(b, { k: 'paste', at: [2, 0], of: b }), kept = one.part([], b.steps)!;
  assert.deepEqual(one.part([kept], again.steps)!.acts[0]!.from0, { at: 2 });
  assert.deepEqual(typedChanges(X).part([kept], again.steps)!.acts[0]!.from0, { table: { rows: b.rows } });
});
test('the engine and the sheet are asked each time, for they may come later', () => {
  let there = false; const ask = book({}), f = workbookFormulas({ ...ask, formula: () => (there ? ask.formula() : null) });
  const d = { cols: ['a'], words: [['A'], ['1']] }, fm = { list: [[1, 0, '=B1']], rows: [0, 1], cols: [0] };
  assert.equal(f.formulas(d, fm), null); there = true;
  assert.deepEqual(f.formulas(d, fm)!.sheet, { v: 2, fm: [[1, 0, '=B1']] });
});
