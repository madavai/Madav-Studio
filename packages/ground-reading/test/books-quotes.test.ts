// A workbook may write its values between single quotes as well as double ones, and such a file is read all the same: the answers of the old Studio's own lines
// (`old/workbook-single-quotes.json`), of a workbook with every value in single quotes, some of them with a double quote inside.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as part from '../src/index.ts';
import { questions } from './handed-books.ts';
import { asBefore } from './old-answers.ts';

const ask = questions(part);
test('a workbook that writes its values in single quotes is read as one that writes them in double ones', async () => {
  assert.equal(await asBefore('workbook-single-quotes', { book: ask.book!, sheet: ask.sheet!, table: ask.table! }), 4);
});
