import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as front from '../src/index.ts';
import { asBefore } from './old-answers.ts';

const { handleSays, line, masterFill, masterLang, masterSay, newerLine, newerSay, noticeSay, pivotField, pivotNarrows, pivotNotes, pivotSays, pivotValue, say } = front;

test('every sentence is the old one, value by value', () => {
  assert.equal(asBefore('handle', { handleSays }), 140);
  assert.equal(asBefore('notice', { noticeSay }), 288);
  assert.equal(asBefore('pivot', { pivotValue, pivotField, pivotNotes, pivotSays, pivotNarrows }), 423);
  assert.equal(asBefore('profile', { say, line }), 160);
  assert.equal(asBefore('masters', { masterLang, masterFill, masterSay }), 204);
  assert.equal(asBefore('newer', { newerSay, newerLine }), 243);
});

test('a what-if and a plan', () => {
  assert.equal(handleSays({ kind: 'plan', n: 1, total: 12 }), 'Plan, not data: 1 move · the total stays 12');
  assert.equal(handleSays({ total: 10, real: 12 }), 'What if 10 · really 12, −2');
});

test('what is off in a table, and a column in one line', () => {
  assert.equal(say({ kind: 'below', t: 'a', key: 'm0', label: 'cost', n: 1, sum: -4 })!.text, '1 row with cost below zero');
  assert.equal(line({ key: 'c', kind: 'dim', n: 9, empty: 2, distinct: 3, first: '', last: '', below: 0, min: null, max: null }), '2 empty · 3 values');
});

test('a notice speaks the language of the frames it is handed, else English', () => {
  const x = { kind: 'dip', m: 'Q4 26', v: '7', p: 0.25, n: 4, g: 'q' };
  assert.equal(noticeSay(x, 'Sales'), 'Sales: Q4 26 dropped to 7, 25% below the average of the 4 quarters before.');
  assert.equal(noticeSay(x, 'Ventes', { lang: 'fr', frames: { ntDip: '{t} : {m} tombe à {v}, {p} sous {b}.', ntQ: 'T', ntBq: 'les {n} trimestres' } }), 'Ventes : T4 26 tombe à 7, 25\u00a0% sous les 4 trimestres.');
});

test('a notice of a kind that is none says nothing, also where every object has something by that name', () => {
  for (const kind of ['constructor', 'toString', '__proto__', 'hasOwnProperty', 'other']) assert.equal(noticeSay({ kind, m: 'May', v: 1, n: 3 }, 'Sales'), '', kind);
});

test('names matched to a list, and what a newer file changed', () => {
  assert.equal(masterSay('head', { n: 0 }, { lang: 'fr' }), front.MASTER_WORDS.fr.noNames);
  assert.equal(masterSay('again', { holds: [], gone: [['a', 'A'], ['b', 'A']] }), '0 accepted names hold · 1 right name is no longer in the list', 'a right name that left is counted once');
  assert.deepEqual(newerLine({ finds: [{ kind: 'rows-in', n: 2 }, { kind: 'cols-out', n: 1 }] }), [{ own: '2' }, ' new rows', ', ', { own: '1' }, ' column is gone']);
});
