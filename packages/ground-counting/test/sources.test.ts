import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sourcesRules } from '../src/index.ts';
import { byValues, standing } from './handed.ts';
import { asBefore } from './old-answers.ts';

const rules = sourcesRules(standing);
const frozen = <T>(v: T): T => { if (v && typeof v === 'object') { Object.freeze(v); Object.values(v).forEach(frozen); } return v; };

test("own columns, a sheet's changes, its headings and a source's health answer as the old lines did, value by value", () => {
  assert.ok(asBefore('sources-columns-changes-headings', byValues(rules)) > 260);
});
// A record may be kept for good by whoever hands it in: nothing here writes into it.
test('no rule writes into what it is handed', () => {
  const d = frozen({ title: 'T', cols: ['c', 'm', 'n'], dims: { c: ['Italy', '$5'] }, sums: ['m', 'n'], labels: { c: 'Country', m: 'Sales', n: 'Units' }, avg: ['n'], face: { c: 1 }, filters: ['c'], filed: { m: 'Sales %' }, said: ['m'], look: { tot: { f3: 'avg' }, per: { m: 1 } }, checks: [1],
    calc: [{ id: '1', name: 'Per unit', kind: 'calc', op: '/', a: 'm', b: 'n' }, { id: '2', name: 'Area', kind: 'group', of: 'c', map: { Italy: 'South' } }, { id: '3', name: 'Ratio', kind: 'fm', is: 'avg', fm: '={m}/{n}' }, { id: '4', name: 'Size', kind: 'band', of: 'm', edges: [10] }], made: { 3: [2, null] }, rows: [[0, 10, 5, '10 x'], [1, null, 0, null]] });
  const t = rules.derive(d);
  assert.deepEqual([t.cols, t.rows], [['c', 'm', 'n', 'f1', 'g2', 'f3', 'g4'], [[0, 10, 5, 2, 0, 2, 1, '10 x'], [1, null, 0, null, 1, null, 2, null]]]);
  for (const f of [() => rules.brief(d), () => rules.health(d), () => rules.isRate(d.calc[0]!, d), () => rules.divided(d.calc[2], d), () => rules.handKind(d, 'm'), () => rules.edits(frozen([['a'], ['1']]), frozen([['a'], ['2']])), () => rules.editsKept(frozen({ source: { edits: { cells: 1, by: {} } } }), d, frozen({ cells: 1, at: [['Sales', 'Sales', 1]] }))]) assert.doesNotThrow(f);
});
test('a division is told from any other formula', () => {
  assert.deepEqual(rules.ratio('=100*{a}/({b}*4)'), { a: 'a', b: 'b', n: 100, m: 4 });
  for (const f of ['={a}*{b}', '={a}/2', '={a}/{b}+1', '={a}/{b}/{c}', '=({a}/{b}', '={a}/{b}*0']) assert.equal(rules.ratio(f), null, f);
});
test('a rule asks the page each time, for some of it comes later', () => {
  let there = false; const late = sourcesRules({ ...standing, page: () => there, datarules: () => (there ? standing.datarules() : null) }), d = { cols: ['a'], sums: ['a'], dims: {}, rows: [[1]], checks: [1] }, c = { id: '1', kind: 'calc', name: 'Price', op: '-', a: 'a' };
  assert.deepEqual([late.isRate(c, d), late.health(d)], [false, null]); there = true;
  assert.deepEqual([late.isRate(c, d), late.health(d)], [true, { pass: 1, found: 0 }]);
});
test('a save asks of the very cells that read otherwise whether a formula changed them, by their rows in both sheets', () => {
  const asked: number[][] = [], was = [['Shop', 'Sales'], ['a', '1'], ['b', '2'], ['c', '3'], ['d', '4']], now = [['Shop', 'Sales'], ['a', '1'], ['b', '7'], ['c', '8'], ['d', '4']];
  const e = rules.edits(was, now, { follows: (...at) => { asked.push(at); return at[0] === 3; } });
  assert.deepEqual([asked, e.cells], [[[2, 1, 2, 1], [3, 1, 3, 1]], 1]);
});
test('a source holds as many rows as its list, or as its head says', () => {
  assert.deepEqual([rules.rowsOf({ rows: [[1], [2], [3]] }), rules.rowsOf({ rows: { n: 7, parts: 1 } }), rules.rowsOf(null)], [3, 7, 0]);
});
