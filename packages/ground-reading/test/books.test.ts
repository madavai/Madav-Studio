// The reader of a spreadsheet file, of copied words, of rough strokes, and the rule of a picture answer what the old Studio's own lines answered (`old/*.json`), value by value.
// Each kept question was chosen because one place of the piece, broken by itself, changes its answer. Every question is asked twice: what is handed in is not changed by a reading.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as part from '../src/index.ts';
import { questions } from './handed-books.ts';
import { asBefore } from './old-answers.ts';

const ask = questions(part), some = (...names: string[]) => Object.fromEntries(names.map((n) => [n, (...given: never[]) => {
  const before = JSON.stringify(given), one = ask[n]!(...given), two = ask[n]!(...given);
  return Promise.all([one, two]).then(([a, b]) => { assert.equal(JSON.stringify(given), before, `${n}: what was handed in is as it was`); assert.deepStrictEqual(b, a, `${n}: asked again, the same answer`); return a; });
}]));
test('a spreadsheet file is read into the same sheets, and a range of it makes the same table', async () => { assert.ok(await asBefore('workbook', some('book', 'sheet', 'table', 'peek', 'grid', 'range', 'say', 'figure', 'signs')) > 60); });
test('words copied from another program are the same values of a text', async () => { assert.ok(await asBefore('words', some('words', 'plain', 'cells', 'parts')) > 50); });
test('rough strokes are read as the same drawings', async () => { assert.ok(await asBefore('sketch', some('stroke', 'groups', 'drawings', 'lists')) > 50); });
test('a picture is taken or refused by the same rule, in the same words', async () => { assert.ok(await asBefore('pictures', some('kind', 'why', 'rules', 'text', 'no')) > 20); });
