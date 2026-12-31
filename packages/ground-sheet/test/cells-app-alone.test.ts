import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import type { Raw } from '@madav-studio/ground-figures';
import { cellsAppAlone, cellsSheet } from '../src/index.ts';
import { whole } from './handed-alone.ts';
import { play } from './handed-sheet.ts';
import type { Story, Told } from './handed-sheet.ts';

const X = whole();
const cell = (t: string): object => (t.startsWith('=') ? { t: '', fm: t } : { t });
const sheet = (rows: string[][], more: object = {}): Raw => X.sheet({ rows: rows.map((r) => r.map(cell)), pc: 1, head: 1, ...more });
const box = (r0: number, r1: number, c0: number, c1: number): Raw => ({ r0, r1, c0, c1 });

// Each story is a sheet, acts upon it, and rules asked of it at the end. What is kept is what the old lines answered after each (`handed-sheet.ts`, `play`).
test('the rules of the app alone answer as the old lines did, story by story', () => {
  const stories = JSON.parse(fs.readFileSync(new URL('./old/cells-app-alone.json', import.meta.url), 'utf8')) as [Story & { less?: Raw }, Told[]][]; assert.ok(stories.length > 300);
  for (const [story, told] of stories) assert.deepStrictEqual(play(whole(story.less), story), told, JSON.stringify(story));
});
test('an act gives a new sheet and leaves the one it was given as it was', () => {
  const s = sheet([['A', 'B'], ['x', '1'], ['y', '2'], ['x', '1']]), was = JSON.stringify(s);
  for (const a of [{ k: 'tie', what: 'row', box: box(1, 2, 0, 0) }, { k: 'carry', from: box(1, 1, 0, 1), to: [3, 0] }, { k: 'lay', from: box(1, 1, 0, 1), to: [2, 0], only: 'words' }, { k: 'once', cols: [0, 1] }, { k: 'caps', cols: [0], as: 'up' }]) { const to = X.act(s, a); assert.notEqual(to, s, a.k); assert.equal(JSON.stringify(s), was, a.k); }
});
test('the two halves keep one mark of what changed, one count of visits and one list of acts', () => {
  const s = sheet([['A', 'B'], ['1', '=A2'], ['2', '=A3']]); X.act(s, { k: 'put', at: [1, 0], t: '5' }); assert.deepEqual(X.hit, [box(1, 1, 0, 0)]);
  X.act(s, { k: 'tie', what: 'row', box: box(1, 2, 0, 0) }); assert.equal(X.hit, false, 'a group changes no word'); X.act(s, { k: 'take', of: s }); assert.equal(X.hit, null, 'another sheet: all of it changed');
  X.act(s, { k: 'carry', from: box(1, 1, 0, 0), to: [2, 0], copy: 1 }); assert.deepEqual(X.hit.length, 1); const at = X.visits(); X.ahead(s, { k: 'trim', cols: [0] }); assert.ok(X.visits() > at);
  assert.ok(X.WORKS.sum); for (const k of ['tie', 'untie', 'fold', 'carry', 'lay', 'slide', 'take', 'trim', 'caps', 'gaps', 'parts', 'alike', 'once']) assert.equal(typeof X.ACTS[k], 'function', k);
});
test('rows folded away are out of sight for the sheet, and it goes without where these rules are not there', () => {
  const tied = X.act(sheet([['A', 'S'], ['1', '=SUBTOTAL(109,A2:A4)'], ['2', ''], ['4', '']]), { k: 'tie', what: 'row', box: box(2, 2, 0, 0) }); assert.equal(X.shows(tied, 1, 1), '7');
  assert.equal(X.shows(X.act(tied, { k: 'fold', what: 'row', at: [2, 2], shut: 1 }), 1, 1), '5');
  const alone = cellsSheet({ canvas: () => ({ LIMITS: { long: 40 } }), formula: () => ({ fills: () => false }), rules: () => ({}), SAY: {}, TIDIES: {}, chance: () => 0, page: {} } as Raw) as Raw; assert.equal(alone.ACTS.tie, undefined); assert.equal(alone.AWAY(alone.blank(2, 2)), null);
});
test('two made sets know nothing of each other', () => {
  const Y = whole(), s = sheet([['A'], ['1'], ['2'], ['3']]), tie = { k: 'tie', what: 'row', box: box(1, 2, 0, 0) }, at = Y.visits(); X.act(s, tie); assert.equal(Y.visits(), at); Y.act(s, { k: 'put', at: [1, 0], t: '9' }); X.act(s, tie); assert.equal(X.hit, false); assert.notEqual(Y.hit, false);
});
test('an old fault, kept: what stayed in its place after a sort is not said where it is two figures or more', () => {
  const sum = (r: number): string => `=SUM($A$2:A${r})`, by = { k: 'sort', by: [{ c: 0 }], head: 1 }; let why = '';
  assert.equal(X.stayed(sheet([['A', 'B'], ['3', sum(2)], ['1', sum(3)], ['2', 'x'], ['4', sum(5)]]), by), '1 typed figure in B stayed in its place.');
  try { X.stayed(sheet([['A', 'B'], ['3', sum(2)], ['1', sum(3)], ['2', 'x'], ['5', 'y'], ['4', sum(6)]]), by); } catch (e) { why = `${(e as Error).name}: ${(e as Error).message}`; } assert.equal(why, 'ReferenceError: apartBy3 is not defined');
});
test('a sheet of 20,000 rows: what is drawn is asked for the lines in view, never for all of them', () => {
  const s = X.act(X.blank(20000, 4), { k: 'set', v: { head: 1 } }); X.draws(s, 9000, 1, {}); const at = X.visits(); for (let r = 9000; r < 9030; r++) X.draws(s, r, 1, {}); assert.ok(X.visits() - at < 3000, `${X.visits() - at} values`);
});
test('it takes its names from the made sheet and keeps none that is given another value', () => {
  const made = Object.keys(cellsSheet({ SAY: {}, TIDIES: {}, chance: () => 0 } as Raw)), text = fs.readFileSync(new URL('../src/cells-app-alone.ts', import.meta.url), 'utf8'), taken = /const \{([^}]*)\} = SHEET;/.exec(text)![1]!.match(/\w+/g)!;
  assert.equal(typeof cellsAppAlone, 'function'); assert.ok(taken.length > 150); assert.deepEqual(taken.filter((n) => !made.includes(n)), []); for (const n of ['hit', 'AWAY', 'visits', 'theirs']) assert.ok(!taken.includes(n), n);
});
