import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { cellsTableRules } from '../src/index.ts';
import { canvas, questions, sheet } from './handed.ts';
import { asBefore } from './old-answers.ts';

const made = () => { const r = cellsTableRules(sheet); r.reads(() => canvas); return r; };
const rules = made(), CLEANERS = ['nfOf', 'cvOf', 'edgeOf', 'cellOf', 'table', 'dvOf', 'flOf', 'monthKey', 'dayAlone', 'tkeys'];
const rows = (...r: string[][]) => r.map((x) => x.map((t) => ({ t })));

test('the rules of a table answer as the old lines did, value by value', () => {
  assert.ok(asBefore('cells-table-rules', Object.fromEntries(Object.entries(questions(rules)).filter(([n]) => !CLEANERS.includes(n)))) > 340);
});
test('what is offered is what the old scope offered: ninety-four names', () => {
  assert.equal(Object.keys(rules).length, 94);
  for (const n of ['tnum', 'tdate', 'tdays', 'tfmt', 'roundUp', 'tview', 'tbody', 'tfig', 'hundred', 'averagesOf', 'addedOf', 'figWords']) assert.equal(typeof rules[n as keyof typeof rules], 'function', n);
});
test('the canvas is asked when a rule is first used, never before, once it is whole, and anew when it is handed in again', () => {
  let asked = 0, whole = false; const r = cellsTableRules(sheet); r.reads(() => { asked += 1; return whole ? canvas : { ...canvas, RUNS_ON: undefined as never }; });
  assert.equal(asked, 0); assert.equal(r.hundred(0.25), 25); assert.equal(asked, 0, 'a rule that asks nothing of the canvas does not wake it');
  r.tnum('5'); r.tnum('5'); assert.equal(asked, 2, 'asked again until its last part is there'); whole = true; r.tnum('5'); r.tnum('5'); assert.equal(asked, 3);
  r.reads(() => { asked += 10; return canvas; }); r.tnum('5'); assert.equal(asked, 13);
});
test('two tables\' rules know nothing of each other', () => {
  const other = cellsTableRules(sheet); other.reads(() => ({ ...canvas, LIMITS: { ...canvas.LIMITS, rows: 1 } }));
  assert.deepEqual([other, rules].map((r) => r.table({ rows: rows(['a'], ['b']) }).rows.length), [1, 2]);
});
test('a filter leaves rows out, the total adds up those that show, and a group says its own', () => {
  const q = { rows: rows(['Name', 'Sales'], ['North', '10'], ['South', '5'], ['North', '2'], ['', '']), head: 1, total: 1, fr: 1, fl: [{ c: 0, k: 'v', v: ['North'] }] };
  assert.deepEqual(rules.tshow(q).rows, [true, true, false, true, true]);
  assert.equal(rules.tsay(rules.tview(q)).at(-1)![1]!.t, '12');
  assert.deepEqual([...rules.tgroups({ ...q, fl: [], gb: { c: 0 } })].map((g) => [g.key, g.cells[1]!.t]), [['North', '10'], ['South', '5'], ['North', '2']]);
});
test('a table made before per cents had one meaning shows what it showed', () => {
  const old = { rows: [[{ t: 'Share' }], [{ t: '25', nf: { k: 'pct' } }], [{ t: '12.5', nf: { k: 'pct' } }]], head: 1 }, t = rules.table(old);
  assert.deepEqual(rules.tsay(t).map((r) => r[0]!.t), ['Share', '25%', '12.5%']); assert.equal(rules.tfig(t.rows[1]![0]!)!.v, 0.25);
});
test('the part names no page, no store, no network, no chance and no clock', () => {
  const src = new URL('../src/', import.meta.url), files = fs.readdirSync(src); assert.ok(files.length >= 3);
  for (const f of files) assert.doesNotMatch(fs.readFileSync(new URL(f, src), 'utf8').replace(/^\s*\/\/.*$/gm, ''), /\b(document|window|globalThis|PORTAL|localStorage|querySelector|addEventListener|performance|setTimeout|fetch)\b|\bDate\.now\b|\bnew Date\(\s*\)|\bMath\.random\b/, f);
});
