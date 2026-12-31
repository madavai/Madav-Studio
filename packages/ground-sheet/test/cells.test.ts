import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import type { Raw } from '@madav-studio/ground-figures';
import { made, play, print } from './handed-sheet.ts';
import type { Story, Told } from './handed-sheet.ts';

const X = made() as Raw;
const sheet = (rows: string[][], more: object = {}): Raw => X.sheet({ rows: rows.map((r) => r.map((t) => (t.startsWith('=') ? { t: '', fm: t } : { t }))), pc: 1, ...more });
const box = (r0: number, r1: number, c0: number, c1: number): Raw => ({ r0, r1, c0, c1 });

// Each story is a sheet, acts upon it, and what is asked of it at the end. What is kept is what the old lines answered after each: the words of what cannot be done, a print
// over all the sheet says of itself, and how many values were visited for it.
test('a sheet answers as the old lines did, story by story', () => {
  const stories = JSON.parse(fs.readFileSync(new URL('./old/cells.json', import.meta.url), 'utf8')) as [Story, Told[]][]; assert.ok(stories.length > 500);
  for (const [story, told] of stories) assert.deepStrictEqual(play(made(), story), told, JSON.stringify(story));
});
test('an act gives a new sheet and leaves the one it was given as it was', () => {
  const s = sheet([['A', 'B'], ['1', '=A2+1'], ['3', '4']], { head: 1 }), was = JSON.stringify(s); let to = X.act(s, { k: 'put', at: [1, 0], t: '9' });
  assert.deepEqual(X.said(to), [['A', 'B'], ['9', '10'], ['3', '4']]); to = X.act(to, { k: 'insert', what: 'row', at: 1 }); assert.equal(X.raw(to, 2, 1), '=A3+1');
  assert.equal(JSON.stringify(s), was); assert.deepEqual(X.said(s), [['A', 'B'], ['1', '2'], ['3', '4']]);
});
test('a sheet of 100,000 rows: a cell typed visits a band of it, never the sheet', () => {
  let s = X.blank(100000, 20); s = X.act(s, { k: 'put', at: [70000, 3], t: 'x' }); const at = X.visits(); s = X.act(s, { k: 'put', at: [70001, 3], t: 'y' });
  assert.ok(X.visits() - at < 2000, `${X.visits() - at} values`); assert.equal(X.shows(s, 70001, 3), 'y'); assert.equal(s.bands.length, Math.ceil(100000 / 256));
});
test('what an act changed is marked once: set outside it is read inside, and set inside it is read outside', () => {
  const s = sheet([['=A3', '=DICE()'], ['', ''], ['5', '']]), calc = X.calc(s); X.shows(s, 0, 0); const to = X.next(s, {});
  X.hit = false; X.carry(s, to); assert.equal(X.hit, false); assert.equal(X.calc(to), calc, 'nothing changed: the same results go on'); assert.equal(calc.mark(), 0, 'and none is worked out anew');
  X.hit = [box(2, 2, 0, 0)]; const more = X.next(to, {}); X.carry(to, more); assert.equal(X.calc(more), calc); assert.equal(calc.mark(), 1, 'a cell changed: what read it is worked out anew');
  X.hit = null; const other = X.next(more, {}); X.carry(more, other); assert.notEqual(X.calc(other), calc, 'nobody says what changed: all is');
  X.ACTS.put(s, { at: [1, 1], t: '3' }); assert.deepEqual(X.hit, [box(1, 1, 1, 1)]); X.ACTS.look(s, { box: box(0, 0, 0, 0), f: { b: 1 } }); assert.equal(X.hit, false);
});
test('the rows folded away are asked of whoever says them, each time', () => {
  const Y = made() as Raw, s = Y.sheet({ rows: [['a'], ['b'], ['c'], ['d']], pc: 1 }), out = (): number[] => [0, 1, 2, 3].map((r) => Y.leftOut(s, r)); assert.equal(Y.AWAY(s), null); assert.deepEqual(out(), [0, 0, 0, 0]);
  Y.AWAY = () => [[1, 2]]; assert.deepEqual(out(), [0, 2, 2, 0]); Y.AWAY = () => null; assert.deepEqual(out(), [0, 0, 0, 0]);
});
test('what is remembered is one thing on both sides', () => {
  const s = sheet([['A'], ['1']]), at = X.visits(); X.see(5); assert.equal(X.visits(), at + 5, 'one count'); X.shows(sheet([['=A2'], ['1']]), 0, 0); assert.ok(X.visits() >= at + 5);
  assert.ok(!X.CALC.has(s)); const K = X.calc(s); assert.equal(X.CALC.get(s), K); const mine = { at: () => ({ v: 7, t: 'seven' }), over: () => null }, f = sheet([['=A2'], ['']]); X.CALC.set(f, mine); assert.equal(X.shows(f, 0, 0), 'seven');
  X.ACTS.mark = (y: Raw) => X.next(y, { marked: 1 }); assert.equal(X.act(s, { k: 'mark' }).marked, 1); delete X.ACTS.mark;
  X.WORKS.letters = (each: Raw) => { let n = 0; each((c: Raw) => { n += c.t.length; }); return n; }; assert.equal(X.inBand(sheet([['ab'], ['c']]), 0, 0, 0, 1, 'letters'), 3);
  const t = X.next(f, {}); X.TWIN.set(t, f); assert.equal(X.calc(t), X.calc(f), 'a sheet as it shows is worked out as the sheet it shows');
});
test('two sheets\' rules know nothing of each other', () => {
  const Y = made() as Raw, s = sheet([['=A2'], ['1']]); X.shows(s, 0, 0); assert.ok(X.CALC.has(s)); assert.ok(!Y.CALC.has(s)); Y.hit = null; X.hit = false; assert.equal(Y.hit, null); const at = Y.visits(); X.see(9); assert.equal(Y.visits(), at);
});
test('chance is handed in, once as the rules are made, and asked no more', () => {
  let asked = 0; const Y = made(() => { asked++; return 0.5; }) as Raw, s = Y.sheet({ rows: [[{ t: '', fm: '=DICE()' }], ['']], pc: 1 }); assert.equal(asked, 1);
  const a = Y.act(s, { k: 'put', at: [1, 0], t: 'x' }), b = Y.act(a, { k: 'put', at: [1, 0], t: 'y' }); assert.equal(asked, 1); assert.equal(Number(Y.shows(b, 0, 0)), Number(Y.shows(a, 0, 0)) + 1); assert.equal(Number(Y.shows(a, 0, 0)), 0x80000001);
  assert.equal(Y.shows(Y.act(b, { k: 'look', box: box(1, 1, 0, 0), f: { b: 1 } }), 0, 0), Y.shows(b, 0, 0), 'a look throws nothing');
});
test('a print tells two answers apart', () => { assert.notEqual(print([1, null]), print([null, 1])); assert.notEqual(print({ a: NaN }), print({ a: null })); assert.equal(print(undefined), print(undefined)); });
