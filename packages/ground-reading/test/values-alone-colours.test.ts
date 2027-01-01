// No file of this part holds a colour: a colour of the app is the House theme's, and one a file brings is read from the file. What a reader compares with (black, which a cell keeps
// as no colour) and the names of colours are handed in by who calls it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

// A colour written by hand: a sign with three, four, six or eight figures of sixteen, or the name of a way to write one with its bracket.
const COLOUR = /(?<![&\w])#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b|\b(?:rgba?|hsla?)\(/;

test('no file of the part holds a colour, in its code or in a note', () => {
  const src = new URL('../src/', import.meta.url), files = fs.readdirSync(src).filter((f) => f.endsWith('.ts'));
  for (const f of ['sheetbook-workbook-read.ts', 'wordsin-copied-words.ts', 'sketch-strokes-read.ts', 'pictures-brought-in.ts']) assert.ok(files.includes(f), `${f} is read`);
  for (const f of files) fs.readFileSync(new URL(f, src), 'utf8').split('\n').forEach((l, i) => assert.doesNotMatch(l, COLOUR, `${f}, line ${i + 1}`));
});

test('a colour laid into a line is seen, however it is written, and a sign of markup is none', () => {
  for (const l of ["if (c === '#000000') c = '';", 'var WHITE = "#fff";', 'f.fill = "rgba(0, 0, 0, 0.5)";', "// the glow's #FFC000"]) assert.match(l, COLOUR);
  for (const l of ['/&(#x[0-9a-f]+|#[0-9]+);/', 'href = "#x"', '"&#8226;"', 'return "#" + c.join("");']) assert.doesNotMatch(l, COLOUR);
});
