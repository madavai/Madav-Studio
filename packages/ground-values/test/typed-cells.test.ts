// A table of typed cells beside what the old Studio's own lines answered; its limits by hand; and the one thing it remembers, the last paste.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sets } from './handed-typed.ts';
import { asBefore, kept } from './old-answers.ts';

const PIECE = 'grid-pasted-text-split', T = sets()[PIECE], FUNCTIONS = ['table', 'line1', 'plain', 'paste', 'more', 'less'];
const same = (a: unknown, b: unknown, why?: string) => assert.equal(JSON.stringify(a), JSON.stringify(b), why), LIM = { rows: 50, cols: 12 };
// What a text pasted into an empty table gives, with nothing remembered.
const given = (text: unknown, lim = LIM) => { T.pasted(); return T.paste([], 0, 0, text, lim); };

test('it gives these names, and every function of it has its old answers', () => {
  assert.deepEqual(Object.keys(T), [...FUNCTIONS, 'pasted']); assert.deepEqual(Object.keys(kept(PIECE)).sort(), [...FUNCTIONS].sort());
  assert.ok(asBefore(PIECE, T) >= 80, 'every kept question is asked');
});

test('a table: three by three when none came, as wide as its widest row, a copy, and never past the place\'s limits', () => {
  for (const none of [[], null, undefined, {}]) same(T.table(none, LIM), [['', '', ''], ['', '', ''], ['', '', '']]); same(T.table([], { rows: 2, cols: 1 }), [[''], ['']]);
  same(T.table([['a'], ['b', 'c'], [], null], LIM), [['a', ''], ['b', 'c'], ['', ''], ['', '']]); same(T.table([['a', 'b', 'c'], ['d'], ['e']], { rows: 2, cols: 2 }), [['a', 'b'], ['d', '']]);
  const was = [['a'], ['b', 'c']]; T.table(was, LIM); same(was, [['a'], ['b', 'c']]);
});

test('a cell: 32,767 letters, a new line one mark, every line of it without its spare blanks', () => {
  for (const n of [32766, 32767, 32768]) { assert.equal(T.plain('x'.repeat(n)).length, Math.min(n, 32767)); assert.equal(T.plain('x\n' + 'y'.repeat(n - 2)).length, Math.min(n, 32767)); }
  for (const [v, out] of [[' a  b ', 'a b'], ['a\r\nb', 'a\nb'], ['a\rb', 'a\nb'], ['a\rb\rc\r\nd', 'a\nb\nc\nd'], [' a \n\n  b  c ', 'a\n\nb c'], ['\n\na\n', 'a'], ['a\tb', 'a b'], [null, ''], [undefined, ''], [0, '0'], [false, 'false'], ['a\r\r\nb', 'a\n\nb']] as const) assert.equal(T.plain(v), out, JSON.stringify(v));
  assert.equal(T.line1(' a \n b  c '), 'a b c');
});

test('a pasted text: one cell\'s text is none, a cell in quotes is one cell, and what does not fit is left out and said', () => {
  for (const one of ['', null, undefined, 'a', 'a b', 'a\n', 'a\r\n\r\n', '\n', '"a b"', '\r', 'a\rb']) assert.equal(given(one), null, JSON.stringify(one));
  same(given('a\tb\nc'), { cells: [['a', 'b'], ['c', '']], at: [1, 0], rows: 2, cut: false }); same(given('a\tb\r\nc\td\r\n\r\n'), { cells: [['a', 'b'], ['c', 'd']], at: [1, 0], rows: 2, cut: false }); same(given('a\rb\tc')!.cells, [['a', ''], ['b', 'c']]); same(given('a\t')!.cells, [['a', '']]); same(given('a\n\nb')!.cells, [['a'], [''], ['b']]);
  for (const [text, cells] of [['"a\tb"\tc', [['a b', 'c']]], ['"l1\nl2"\tc\nd', [['l1\nl2', 'c'], ['d', '']]], ['"x""y"\tz', [['x"y', 'z']]], ['a"b"\tc', [['a"b"', 'c']]], ['"open\tc', [['"open', 'c']]], ['"a"b\tc', [['"a"b', 'c']]], ['""\t""', [['', '']]], ['a\t"b"', [['a', 'b']]], ['"a"\n"b"', [['a'], ['b']]], ['\t"a"', [['', 'a']]], ['"a"\t\t"b"', [['a', '', 'b']]]] as const) same(given(text)!.cells, cells, JSON.stringify(text));
  same(T.paste([['1', '2'], ['3', '4']], 1, 1, 'a\tb\nc', LIM), { cells: [['1', '2', ''], ['3', 'a', 'b'], ['', 'c', '']], at: [2, 1], rows: 2, cut: false }); same(T.paste([['1']], 2, 1, 'a\tb', LIM)!.cells, [['1', '', ''], ['', '', ''], ['', 'a', 'b']]);
  same(given('a\tb\tc\nd\ne', { rows: 2, cols: 2 }), { cells: [['a', 'b'], ['d', '']], at: [1, 0], rows: 3, cut: true }); same(given('a\tb\nc', { rows: 2, cols: 2 })!.cut, false); same(given('a\tb\tc', { rows: 2, cols: 2 })!.cut, true); same(given('a\nb\nc', { rows: 2, cols: 2 })!.cut, true);
  const was = [['1']]; T.paste(was, 0, 0, 'a\tb', LIM); same(was, [['1']], 'the table that was is not touched');
});

test('the last paste into an empty table is remembered until the sheet says it is done, and no other', () => {
  const text = 'a\tb\nc\td', first = given(text); assert.equal(T.paste([], 0, 0, text, { ...LIM }), first, 'the very same answer'); assert.equal(T.paste([], 0, 0, text, LIM), first);
  assert.notEqual(T.paste([], 0, 0, text, { rows: 49, cols: 12 }), first); const told = given(text); assert.notEqual(given(text), told, 'let go'); const again = T.paste([], 0, 0, text, LIM); assert.notEqual(T.paste([], 0, 0, text, { rows: 50, cols: 11 }), again);
  const held = given(text); for (const [cells, r, c] of [[[['x']], 0, 0], [[], 1, 0], [[], 0, 1]] as const) assert.notEqual(T.paste(cells.map((x) => [...x]), r, c, text, LIM), held); assert.equal(T.paste([], 0, 0, text, LIM), held, 'a paste into a table that holds something is not remembered');
  assert.notEqual(T.paste([], 0, 0, text + 'x', LIM), held); assert.notEqual(T.paste([], 0, 0, text, LIM), held, 'one paste is remembered, the last'); const two = sets()[PIECE]; assert.notEqual(two.paste([], 0, 0, text, LIM), T.paste([], 0, 0, text, LIM), 'each table has a memory of its own');
});

test('a row and a column more, up to the place\'s limits; one less, down to one', () => {
  const g = [['a', 'b'], ['c', 'd']]; same(T.more(g, 'row', LIM), [['a', 'b'], ['c', 'd'], ['', '']]); same(T.more(g, 'col', LIM), [['a', 'b', ''], ['c', 'd', '']]); same(T.more(g, undefined, LIM), [['a', 'b'], ['c', 'd'], ['', '']]);
  assert.equal(T.more(g, 'row', { rows: 2, cols: 9 }), null); assert.equal(T.more(g, 'col', { rows: 9, cols: 2 }), null); assert.equal(T.more(g, 'row', { rows: 3, cols: 2 })!.length, 3); assert.equal(T.more(g, 'col', { rows: 2, cols: 3 })![0]!.length, 3);
  same(T.less(g, 'row', 0), [['c', 'd']]); same(T.less(g, 'col', 1), [['a'], ['c']]); same(T.less(g, 'col', 0), [['b'], ['d']]); assert.equal(T.less([['a', 'b']], 'row', 0), null); assert.equal(T.less([['a'], ['b']], 'col', 0), null); same(g, [['a', 'b'], ['c', 'd']]);
});
