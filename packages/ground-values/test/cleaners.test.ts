// Each cleaner beside what the old Studio's own lines answered, and each asked once more of what it gave.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { boardCards } from '../src/index.ts';
import { chart, notes, tables } from './handed.ts';
import { asBefore, kept, onceMore } from './old-answers.ts';

const PIECES = {
  'board-cleaning-moving-cards': { asked: boardCards(), gives: ['COLS', 'clean', 'cols', 'names', 'rules', 'parse', 'row', 'table', 'col', 'move', 'next'], cleaners: ['clean', 'row', 'table'], answers: 150 },
  'callouts-kept-note-notes': { asked: notes(), gives: ['LIM', 'clean', 'ways'], cleaners: ['clean'], answers: 34 },
  'tabletools-chart-cleaner': { asked: chart(), gives: ['chartPlain', 'plain'], cleaners: ['chartPlain'], answers: 52 },
  'cells-cleaners': { asked: tables(), gives: ['NFS', 'CVS', 'NF_P', 'NF_NG', 'NF_FR', 'CV_OP', 'HOUR', 'FLS', 'MO', 'nfOf', 'cvOf', 'edgeOf', 'cellOf', 'table', 'tidy', 'tkeys', 'dvOf', 'dayAlone', 'monthKey', 'flOf'], cleaners: ['nfOf', 'cvOf', 'edgeOf', 'cellOf', 'table', 'tidy', 'dvOf', 'flOf'], answers: 550 },
} as const;

for (const [piece, { asked, gives, cleaners, answers }] of Object.entries(PIECES)) {
  test(`${piece}: it gives these names, and every function of it has its old answers`, () => {
    assert.deepEqual(Object.keys(asked), gives);
    assert.deepEqual(Object.keys(kept(piece)).sort(), gives.filter((n) => typeof (asked as Record<string, unknown>)[n] === 'function').sort());
  });
  test(`${piece}: every answer is the old one, letter for letter`, () => { assert.ok(asBefore(piece, asked, ['tkeys']) >= answers); });
  test(`${piece}: a thing cleaned once more stays as it is`, () => { assert.ok(onceMore(piece, asked, cleaners) > 8); });
}
