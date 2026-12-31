// How much of a file is read, and what is said of one that holds more: each limit asked right at it and one past it. The answers are the old Studio's own.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as own from '../src/index.ts';
import { questions } from './handed.ts';

type Any = any;
const ask = questions() as Record<string, (...given: Any[]) => Any>;
const picture = (long: number): string => 'data:image/png;base64,' + 'A'.repeat(long - 22), LINE = '<path d="M0 0L9 9"/>', FORM = '<path d="M0 0L9 9L3 1Z"/>', svg = (inside: string): string => `<svg>${inside}</svg>`;
const why = (text: string, as: string): unknown => ask.svg!(text, as).why;

test('a picture of up to 700,000 letters comes along with its slide', async () => {
  for (const [long, came] of [[700000, 1], [700001, 0]] as const) for (const deck of [await ask.md!(`# a\n![p](${picture(long)})`), await ask.html!(`<h1>a</h1><img src="${picture(long)}">`)]) assert.equal(deck.slides[0].blocks.length, came);
});
test('sixty slides are read, and what is beyond is said once', async () => {
  for (const [n, left] of [[60, []], [61, ['slides']], [75, ['slides']]] as const) for (const deck of [await ask.md!('# s\nx\n'.repeat(n)), await ask.html!('<h1>s</h1><p>x</p>'.repeat(n))]) { assert.equal(deck.slides.length, 60); assert.deepEqual(deck.left, left); }
});
test('a drawing is refused in words where it is too large or too detailed', () => {
  const large = 'This drawing is larger than 400 KB: choose a simpler file.', much = 'This drawing is too detailed: choose a simpler file.', icon = 'This drawing is too detailed for an icon: choose a simpler file.', shape = 'This drawing is too detailed for a shape: up to 4000 points.';
  const room = (long: number): string => svg(LINE + ' '.repeat(long - 11 - LINE.length)), route = (points: number): string => svg(`<path d="M0 0${'L1 2L3 5'.repeat((points - 1) >> 1)}${(points - 1) % 2 ? 'L9 9' : ''}"/>`);
  assert.equal(room(400000).length, 400000); assert.equal(why(room(400000), 'icon'), undefined); assert.equal(why(room(400001), 'icon'), large);
  assert.equal(why(svg(LINE + '<g/>'.repeat(19997)), 'icon'), undefined); assert.equal(why(svg(LINE + '<g/>'.repeat(19998)), 'icon'), much);
  assert.equal(why(svg(FORM.repeat(200)), 'icon'), undefined); assert.equal(why(svg(FORM.repeat(201)), 'icon'), icon); assert.equal(why(svg(FORM.repeat(256)), 'shape'), undefined); assert.equal(why(svg(FORM.repeat(257)), 'shape'), shape);
  assert.equal(why(route(4000), 'shape'), undefined); assert.equal(why(route(4001), 'shape'), shape); assert.equal(why(route(12000), 'icon'), undefined); assert.equal(why(route(24000), 'icon'), icon);
});
test('a copy is cut to what a table holds, and what was left out is counted', () => {
  const rows = (n: number): Any => ask.paste!(`<table>${'<tr><td>9</td></tr>'.repeat(n)}</table>`).said, cols = (n: number): Any => ask.paste!(`<table><tr>${'<td>9</td>'.repeat(n)}</tr></table>`).said;
  assert.deepEqual([rows(60).cutR, rows(61).cutR, rows(2050).cutR, rows(2050).rows], [0, 1, 1941, 60]); assert.deepEqual([cols(12).cutC, cols(13).cutC, cols(420).cutC, cols(420).cols], [0, 1, 388, 12]);
});
test('a fault while the language is looked for stops no file: it is heard as an error of the page, the workbook is read as English, and the place that answered before answers again', () => {
  const at: Any = { host: { before: true }, read: { RUNS_ON: [[], [], [], []], MON: [], tnum: () => null } }, heard: string[] = [], reject = Promise.reject;
  const { tongues } = own.workbookLanguage({ at, come: () => { throw new Error('a fault'); }, some: () => false, engine: { MAYBE: /TEXT/, TONGUES: {}, tongue: () => null, fmShift: String } as Any });
  Promise.reject = ((e: Error) => { heard.push(e.message); return Promise.resolve(); }) as Any;
  try { assert.deepEqual(tongues([{ list: [[0, 0, 'TEXT(A1,"mmmm")', null]], rows: [['mai']], at: [0], n: 1, m: 1 }]), [{ id: 'en', still: [] }]); } finally { Promise.reject = reject; }
  assert.deepEqual([at.host, heard], [{ before: true }, ['a fault']]);
});
test('of a long column forty formulas are read for its language, then one for each new answer in words, up to a year of them', () => {
  const read = (n: number, word: (i: number) => string): number => {
    let asked = 0; const at: Any = { host: null, read: { RUNS_ON: [[], [], [], []], MON: [], tnum: () => null } };
    const { tongues } = own.workbookLanguage({ at, come: () => { asked += 1; return { fm: '', ff: 1, why: '' }; }, some: () => false, engine: { MAYBE: /TEXT/, TONGUES: {}, tongue: () => null, fmShift: String } as Any });
    tongues([{ list: Array.from({ length: n }, (_, i) => [i, 1, `TEXT(A${i + 1},"mmmm")`, null]), rows: Array.from({ length: n }, (_, i) => ['', word(i)]), at: Array.from({ length: n }, (_, i) => i), n, m: 2 }]); return asked;
  };
  assert.deepEqual([read(40, () => 'mai'), read(100, () => 'mai'), read(100, (i) => `mai ${i % 50}`), read(500, (i) => `mai ${i}`)], [40, 40, 50, 366]);
});
