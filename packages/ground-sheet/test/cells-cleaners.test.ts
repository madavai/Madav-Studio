import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Raw } from '@madav-studio/ground-figures';
import { cellsTableRules } from '../src/index.ts';
import { canvas, questions, sheet } from './handed.ts';
import { asBefore } from './old-answers.ts';

const rules = cellsTableRules(sheet); rules.reads(() => canvas);
const only = (names: string[]) => Object.fromEntries(Object.entries(questions(rules)).filter(([n]) => names.includes(n)));

test('what is kept of a cell, a rule, a filter and a table is what the old cleaners kept, value by value', () => {
  assert.ok(asBefore('cells-cleaners', only(['nfOf', 'cvOf', 'edgeOf', 'cellOf', 'table', 'dvOf', 'flOf', 'monthKey', 'dayAlone', 'tkeys'])) > 225);
});
test('a table cleaned once more stays as it is', () => {
  const t = rules.table({ rows: [[{ t: 'Name' }, { t: 'Share', nf: { k: 'pct' } }], [{ t: 'North', cs: 9 }], [{ t: 'South' }, { t: '25%', nf: { k: 'pct', d: 1 } }]], head: 1, total: true, cv: [{ c: 1, k: 'bars' }], fr: 1, fl: [{ c: 0, k: 'v', v: ['North'] }], zz: 5 });
  assert.deepEqual(rules.table(t), t); assert.equal('zz' in t, false); assert.equal(t.rows[1]!.length, 2);
});
test('nothing that is no value of a table comes through: a script, a function, a word it does not know', () => {
  const t = rules.table({ rows: [[{ t: 'a', onclick: 'x()', f: { b: 1, zz: 2 }, r: 'button', html: '<b>' }]], st: 'toString', script: 'x()', ln: { s: '<script>' } } as Raw);
  assert.deepEqual(t, { rows: [[{ t: 'a', f: { b: 1 } }]], pc: 1 });
});
