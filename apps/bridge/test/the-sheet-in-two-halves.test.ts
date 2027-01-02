// The sheet stands in two halves (step 43): the rules a downloaded file carries, and those the app alone has. Both have moved into packages/ground-sheet, each into a
// script of its own, and the old cells.js makes the two and hands each what it asks of the other. These hold that the two are one: each name either asks of the other is
// there, what is remembered is remembered once, and no line of the left-out half goes into a file.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { cellsSheet } from '@madav-studio/ground-sheet';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url)), OLD = `${ROOT}old-studio/templates/`;
const read = (f: string): string => fs.readFileSync(OLD + f, 'utf8'), cells = read('cells.js'), made = read('cells-table-rules.js'), alone = read('cells-app-alone.js'), half = fs.readFileSync(`${ROOT}packages/ground-sheet/src/cells-app-alone.ts`, 'utf8'), bare = (t: string): string => t.replace(/^\s*\/\/.*$/gm, '');
const OUT = /\/\*app<\*\/([\s\S]*?)\/\*>app\*\//g, leftOut = [...cells.matchAll(OUT)].map((x) => x[1]).join('\n') + half;
const canvas = execFileSync(process.env.PYTHON ?? 'python3', ['-m', 'engine.parts', 'canvas.js'], { cwd: `${ROOT}old-studio`, encoding: 'utf8', maxBuffer: 1 << 27 });
type Any = any;
// The old scripts in a page of their own, as the page has them or as a downloaded file carries them.
function page(file: boolean): Any {
  const box = vm.createContext({ console }); vm.runInContext('globalThis.window = globalThis; globalThis.PORTAL = { SIGNS: { EUR: "€" }, theme: {} };', box);
  for (const t of [read('canvas-model-rounding.js'), made, ...(file ? [canvas.replace(OUT, '')] : [alone, canvas]), read('morefns.js'), read('morefns-handed.js'), read('names-value-named-ordered.js'), read('names.js'), read('grid-pasted-text-split.js'), read('grid.js')]) vm.runInContext(t, box);
  return vm.runInContext('PORTAL', box);
}
const whole = page(false), X = whole.cells;
const sheet = (rows: string[][], more: object = {}): Any => X.sheet({ rows: rows.map((r) => r.map((t) => (t.startsWith('=') ? { t: '', fm: t } : { t }))), pc: 1, ...more });

test('each name either half asks of the other is there', () => {
  const given = new Set(Object.keys(cellsSheet({ SAY: {}, TIDIES: {}, chance: () => 0 } as Any))), taken = [...new Set([...[...(bare(cells) + bare(half)).matchAll(/\bSHEET\.(\w+)/g)].map((x) => x[1]!), .../const \{([^}]*)\} = SHEET;/.exec(half)![1]!.match(/\w+/g)!])];
  assert.ok(taken.length > 200); assert.deepEqual(taken.filter((n) => !given.has(n)), []); assert.deepEqual([...given].filter((n) => !taken.includes(n)), [], 'and none is given that nobody takes');
  const src = bare(fs.readFileSync(`${ROOT}packages/ground-sheet/src/cells.ts`, 'utf8')), asked = [...new Set([...src.matchAll(/\bapp\.(\w+)/g)].map((x) => x[1]!))].sort();
  const handed = [.../theirs: \{([^}]*)\}/.exec(half)![1]!.match(/\w+/g)!].sort(); assert.ok(asked.length > 30); assert.deepEqual(handed, asked);
});
test('what is given another value while the page runs is taken back by nobody: it is asked where it stands', () => {
  const src = bare(fs.readFileSync(`${ROOT}packages/ground-sheet/src/cells.ts`, 'utf8')), code = (bare(cells) + bare(half)).replace(/ \/\/ .*$/gm, ''), given = cellsSheet({ SAY: {}, TIDIES: {}, chance: () => 0 } as Any) as Any;
  // a function of the part is never given another value: the types refuse it. What is left is its lists and what it remembers, all but two in capitals
  const values = Object.keys(given).filter((n) => /^[A-Z][A-Z0-9]*$/.test(n) && n !== 'AWAY'); assert.ok(values.length >= 10, values.join());
  for (const n of values) for (const [where, text] of [['the part', src], ['cells.js', code]] as const) assert.ok([...text.matchAll(new RegExp(`(?<![\\w.$])${n}(?:: [^=;]+)? = (?!=)`, 'g'))].length <= 1, `${n} is given another value in ${where}`);
  for (const n of ['hit', 'AWAY']) { assert.equal(typeof Object.getOwnPropertyDescriptor(given, n)!.set, 'function'); assert.doesNotMatch(code, new RegExp(`\\b${n} = SHEET\\.${n}\\b`)); }
  assert.doesNotMatch(code, /(?<![\w.$"])hit\b(?!["\w:])|(?<![\w.$"])AWAY\b(?!["\w:])/, 'neither is asked by its bare name');
});
test('a downloaded file carries no line of the half it leaves out', () => {
  const names = [...leftOut.matchAll(/^ {2}function (\w+)\(/gm)].map((x) => x[1]!); assert.ok(names.length > 100);
  const own = made.replace(/\n {2}\/\/ packages\/ground-formulas\/src\/formula\.ts\n[\s\S]*?(?=\n {2}\/\/ packages\/)/, ''); assert.ok(own.length < made.length, 'the formula engine, which stands in the same script, has names of its own');
  assert.deepEqual(names.filter((n) => new RegExp(`^ {4}function ${n}\\(`, 'm').test(own)), []);
  const inFile = page(true).cells; for (const n of ['draws', 'plan', 'tables', 'totals', 'trial', 'ahead', 'ties']) { assert.equal(typeof X[n], 'function', n); assert.equal(inFile[n], undefined, n); }
  assert.equal(inFile.shows(inFile.sheet({ rows: [[{ t: '2' }, { t: '', fm: '=A1*3' }]], pc: 1 }), 0, 1), '6');
});
test('one count of what is visited: both halves add to it', () => {
  const s = sheet([['A', 'B'], ['1', '2'], ['3', '4']], { head: 1 }); let at = X.visits(); X.act(s, { k: 'put', at: [1, 0], t: '9' }); assert.ok(X.visits() > at, 'an act of the part');
  at = X.visits(); X.ahead(s, { k: 'trim', cols: [0] }); assert.ok(X.visits() > at, 'what a tidying would do, counted by the left-out half');
});
test('one mark of what an act changed: set by either half, read by the other', () => {
  const s = sheet([['A', 'By chance', 'Sum'], ['1', '=RAND()', '=A2+1'], ['2', '', ''], ['3', '', '']], { head: 1 }), was = [X.shows(s, 1, 1), X.shows(s, 1, 2)];
  const tied = X.act(s, { k: 'tie', what: 'row', box: { r0: 1, r1: 2, c0: 0, c1: 0 } }); assert.notEqual(tied, s);
  assert.equal(X.shows(tied, 1, 1), was[0], 'a group made by the left-out half changes no word, and the part keeps every result');
  const put = X.act(tied, { k: 'put', at: [1, 0], t: '5' }); assert.equal(X.shows(put, 1, 2), '6', 'a cell typed in the part is worked out again'); assert.notEqual(X.shows(put, 1, 1), was[0]);
  const carried = X.act(put, { k: 'carry', from: { r0: 1, r1: 1, c0: 0, c1: 0 }, to: [3, 0], copy: 1 }); assert.equal(X.shows(carried, 3, 0), '5'); assert.equal(X.shows(carried, 1, 2), '6');
  const grouped = X.act(sheet([['A', 'S'], ['1', '=SUM(A2:A4)'], ['2', ''], ['3', '']], { head: 1 }), { k: 'tie', what: 'row', box: { r0: 1, r1: 2, c0: 0, c1: 0 } }); assert.equal(X.shows(grouped, 1, 1), '6');
  const more = X.act(grouped, { k: 'insert', what: 'row', at: 2 }), typed = X.act(more, { k: 'put', at: [2, 0], t: '10' }); assert.equal(X.shows(typed, 1, 1), '16', 'a row put in by the part, its group grown by the left-out half');
});
test('rows folded by the left-out half are out of sight for the part', () => {
  const s = sheet([['A', 'S'], ['1', '=SUBTOTAL(109,A2:A4)'], ['2', ''], ['4', '']], { head: 1 }), tied = X.act(s, { k: 'tie', what: 'row', box: { r0: 2, r1: 2, c0: 0, c1: 0 } }); assert.equal(X.shows(tied, 1, 1), '7');
  assert.equal(X.shows(X.act(tied, { k: 'fold', what: 'row', at: [2, 2], shut: 1 }), 1, 1), '5');
});
test('one list of acts and of what a column is read for: the left-out half adds its own to the part\'s', () => {
  const s = sheet([['A'], [' x '], ['y']], { head: 1 }), to = X.act(s, { k: 'trim', cols: [0] }); assert.equal(JSON.stringify(X.said(to)), '[["A"],["x"],["y"]]');
  const file = page(true).cells, t = file.sheet({ rows: [[{ t: ' x ' }]] }); assert.equal(file.act(t, { k: 'trim', cols: [0] }), t, 'in a downloaded file it is not there, and nothing is done');
});
