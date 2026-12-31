// The rules of a source and of a chart's engine: a figure asked once, the lines as columns, names, filters, the profile, checks, names matched, a newer file, business rules, pivots.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as part from '../src/index.ts';
import * as asked from './handed-rules.ts';
import { laterAsBefore } from './old-answers-later.ts';
import { asBefore } from './old-answers.ts';

const made = asked.rulesOf(part);

test('a figure is asked once, and is the same figure, as the old lines had it, value by value', () => {
  assert.ok(asBefore('ledger', asked.ledgerAsked(part.ledgerBook)) >= 40);
});
test('the lines as columns are added in the same order, as the old lines had it, value by value', () => {
  assert.ok(asBefore('columns', asked.columnsAsked(made.columns)) >= 20);
});
test('a name is its figure, its look and its place in an order, as the old lines had it, value by value', () => {
  assert.ok(asBefore('names', asked.namesAsked(made.names)) >= 60);
});
test('a filter lets the same rows through, as the old lines had it, value by value', () => {
  assert.ok(asBefore('filters', asked.filtersAsked(made.filters)) >= 80);
});
test('the facts of a table and what is off in it are as the old lines had them, value by value', () => {
  assert.ok(asBefore('profile', asked.profileAsked(made.profile)) >= 60);
});
test('what a column should hold, and the rows that do not, are as the old lines had them, value by value', () => {
  assert.ok(asBefore('datarules', asked.datarulesAsked(made.datarules, made.profile)) >= 35);
});
test('a name written otherwise finds the same right name, as the old lines had it, value by value', () => {
  assert.ok(asBefore('masters', asked.mastersAsked(made.masters)) >= 40);
});
test('business rules are run, said and read as the old lines had them, value by value', () => {
  assert.ok(asBefore('judge', asked.judgeAsked(made.judge)) >= 150);
});
test('a pivot is worked out as the old lines had it, value by value', () => {
  assert.ok(asBefore('pivot', asked.pivotAsked(made.pivot)) >= 80);
});
test('two states of a source are compared as the old lines had it, value by value', async () => {
  assert.ok(await laterAsBefore('newer', asked.newerAsked(made.newer)) >= 12);
});

test('one ledger remembers for all who ask it, and another knows nothing of it', () => {
  const L = part.ledgerBook(), rows = [[1]]; let work = 0; const count = () => { work += 1; return { v: work }; };
  assert.equal(L.once(rows, 'sum', count), L.once(rows, 'sum', count)); assert.equal(work, 1);
  part.ledgerBook().once(rows, 'sum', count); assert.equal(work, 2, 'so the page may make one alone');
  L.lists = false; L.once(rows, 'sum', count); assert.equal(work, 3, 'the switch is heard while the page runs');
});
test('the exact adding, a sign of money and the shape of a value are asked each time, for they may come later', () => {
  let S: { S: number } | null = null; const K = part.columnsRules({ exact: () => S }), rows = [[0.1], [0.2]];
  assert.equal(K.units(rows, 0), null); S = { S: 10000 }; assert.deepEqual([...K.units(rows, 0)!], [1000, 2000]);
  let form: ((t: string) => string) | null = null; const D = part.dataRules({ words: asked.words, form: () => form, empty: () => null, did: () => {} }), T = { rows: [[0]], cols: ['a'], dims: { a: ['x1'] } }, check = [{ kind: 'pattern', col: 'a', pattern: 'A' }];
  assert.equal(D.check(T, check)[0]!.n, 0); form = made.profile.form; assert.equal(D.check(T, check)[0]!.n, 1);
});
test('a downloaded file has no answer for a figure of another unit, and stops there as before', () => {
  const P = part.profileRules({ words: asked.words, add: (a, x) => a + x, header: String });
  assert.equal(P.of({ rows: [[1]], cols: ['m'], sums: ['m'] }).cols[0]!.sum, 1);
  assert.throws(() => P.of({ rows: [[null]], cols: ['m'], sums: ['m'] }), TypeError);
});
