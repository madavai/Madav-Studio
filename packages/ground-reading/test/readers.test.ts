// The five readers answer what the old Studio's own lines answered (`old/*.json`), value by value. Each kept question was chosen because one place of the piece, broken by itself, changes its answer.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { page, questions } from './handed.ts';
import { asBefore } from './old-answers.ts';

const ask = questions(), some = (...names: string[]) => Object.fromEntries(names.map((n) => [n, ask[n]!]));
test('a drawing file is read into the same outlines, or refused in the same words', async () => { assert.ok(await asBefore('drawing', some('svg')) > 150); });
test('cells copied from a spreadsheet make the same table, with the same look', async () => { assert.ok(await asBefore('pasted', some('paste', 'decl', 'hat')) > 150); });
test('a text and a web page make the same slides, and a file is told by what it holds', async () => { assert.ok(await asBefore('deck', some('md', 'html', 'kind', 'cut')) > 100); });
test("a file's formula is taken in the same, or keeps its figure for the same reason", async () => { assert.ok(await asBefore('taken', some('come', 'here', 'kept', 'bare', 'placed', 'names')) > 250); });
test('a workbook writes its months in the same language', async () => { assert.ok(await asBefore('language', some('tongues')) > 40); });

test('the small reader of markup in these tests reads what it is asked', () => {
  const p = page('<title>T</title><body><h1>a<b>c</b></h1><img src="x.png"><ul><li>1<li>2</ul>'); assert.equal(p.title, 'T'); assert.equal(p.querySelector('h1,h2').textContent, 'ac'); assert.equal(p.querySelector('img').getAttribute('src'), 'x.png'); assert.equal(p.body.children.length, 3);
});
