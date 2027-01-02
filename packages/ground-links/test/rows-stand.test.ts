// Whether the rows of a newer file stand where they stood (`stoodBy`: 0 they do, 1 they do not, 3 another sheet), by which headings they are named, and which rows alone are not followed (`apartRows`). A mistake here shows the figure of another row.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sourceLinks } from '../src/index.ts';
import { handed } from './handed.ts';

const L = sourceLinks(handed()), sheet = (rows: unknown[][], at?: number[], more = {}) => ({ typed: rows, cols: rows[0]!.map((_, i) => `c${i}`), source: {}, ...(at ? { sheet: { at } } : {}), ...more });
const A = [['Name', 'Cost'], ['Rent', '1'], ['Water', '2'], ['Power', '3']], by = (a: unknown[][], b = a) => { const q = L.stoodBy(sheet(a), sheet(b)); return [q.went, q.by && q.by.join()]; };

test('a figure changed or a row put under the last one moves nothing; a row moved, put in between or taken out does', () => {
  assert.deepEqual(by(A, [A[0]!, ['Rent', '9'], A[2]!, A[3]!, ['Staff', '4']]), [0, 'Name']); assert.deepEqual(by(A, [A[0]!, A[2]!, A[1]!, A[3]!]), [1, 'Name']); assert.deepEqual(by(A, [A[0]!, A[1]!, ['New', '0'], A[2]!, A[3]!]), [1, 'Name']); assert.deepEqual(by(A, A.slice(0, 3)), [1, 'Name']);
});
test('a row filled in where an empty one stood moves the rows, over the last one and not under it', () => {
  const gap = sheet(A, [0, 1, 2, 4]); assert.equal(L.stoodBy(gap, sheet([A[0]!, A[1]!, A[2]!, ['New', '5'], A[3]!])).went, 1); assert.equal(L.stoodBy(gap, sheet([...A, ['New', '5']], [0, 1, 2, 4, 5])).went, 0); assert.equal(L.stoodBy(gap, gap).went, 0);
  const first = sheet(A, [0, 2, 3, 4]); assert.equal(L.stoodBy(first, sheet([A[0]!, ['New', '5'], ...A.slice(1)])).went, 1); assert.equal(L.stoodBy(sheet(A.slice(0, 2), [0, 2]), sheet([A[0]!, ['New', '5'], A[1]!])).went, 1);
});
test('another heading, or one that is gone, is another sheet; an empty one past the last column is none; the headings in another row moved', () => {
  assert.equal(L.stoodBy(sheet(A), sheet([['Name', 'Price'], ...A.slice(1)])).went, 3); assert.equal(L.stoodBy(sheet(A), sheet(A.map((r) => r.slice(0, 1)))).went, 3); assert.equal(L.stoodBy(sheet(A), sheet(A.map((r) => [...r, 'x']))).went, 0);
  const wide = A.map((r) => [...r, '']); assert.equal(L.stoodBy(sheet(wide), sheet(A)).went, 0); assert.deepEqual(L.apartRows(sheet([...wide, ['Total', '6', ''], ['Total', '6', '']]), sheet([...A, ['Total', '6'], ['Total', '6']])), [4, 5]);
  assert.equal(L.stoodBy(sheet(A), sheet(A, [1, 2, 3, 4])).went, 1); assert.equal(L.stoodBy(sheet(A), { ...sheet(A), cols: [] }).went, 3); assert.equal(L.stoodBy(null, sheet(A)).went, 3); assert.equal(L.stoodBy(null, null).went, 0);
});
test('a column that only counts the rows names none, but beside a year on its left it is a quarter', () => {
  const n = (h: string, rows: unknown[][]) => by([[h, 'No', 'Name', 'Cost'], ...rows]); assert.deepEqual(n('Group', [['x', '1', 'a', '5'], ['x', '2', 'b', '6'], ['x', '3', 'c', '7']]), [0, 'Group,Name']); assert.deepEqual(n('Year', [['2025', '1', 'a', '5'], ['2025', '2', 'b', '6'], ['2025', '3', 'c', '7']]), [0, 'Year,No,Name']);
  assert.deepEqual(by([['No', 'Name', 'Cost'], ['1', 'a', '5'], ['2', 'b', '5'], ['3', 'c', '5']]), [0, 'Name']); assert.deepEqual(by([['No', 'Name', 'Cost'], ['#1.', 'a', '5'], ['#2.', 'b', '5']]), [0, 'Name']); assert.deepEqual(by([['No', 'Name', 'Cost'], ['2', 'a', '5'], ['3', 'b', '5']]), [0, 'No,Name']);
});
test('one row alone is named by all of its cells but the last', () => { assert.deepEqual(by([['A', 'B', 'C', 'D'], ['x', 'y', '', '7']]), [0, 'A,B']); assert.deepEqual(by([['A', 'B', 'C'], ['', 'y', '7']]), [0, 'A,B']); assert.deepEqual(by([['A'], ['x']]), [0, 'A']); });
test('a name that stands twice is said, of the old file or of the newer one', () => {
  const two = [['Name', 'Cost'], ['Rent', '1'], ['Rent', '1']]; assert.deepEqual(L.stoodBy(sheet(two), sheet(two)), { went: 0, by: null, twice: 'Rent' }); assert.equal(L.stoodBy(sheet(A), sheet([...A, ['Power', '3']])).twice, 'Power'); assert.equal(L.stoodBy(sheet([['No', 'Cost'], ['5', '1'], ['5', '1']]), sheet([['No', 'Cost'], ['5', '1'], ['5', '1']])).twice, '5');
});
test('where nothing names them, each row has to be the very same', () => {
  const two = [['Name', 'Cost'], ['Rent', '1'], ['Rent', '1']]; assert.equal(L.stoodBy(sheet(two), sheet([two[0]!, two[1]!, ['Rent', '2']])).went, 1); const wide = two.map((r) => [...r, '']); assert.equal(L.stoodBy(sheet(wide), sheet(two)).went, 0); assert.equal(L.stoodBy(sheet(two), sheet(two.map((r, i) => [...r, i ? 'z' : 'New']))).went, 0);
});
test("the next year's rows are never taken for this year's: words beside a period that moved on by one number in every row", () => {
  const q = (a: string[], h = 'Plan') => [['Quarter', h, 'Cost'], ...a.map((x, i) => [`Q${i + 1}`, x, '5'])], is = (a: string[], b: string[]) => by(q(a), q(b)); assert.deepEqual(is(['Room 25', 'Room 25'], ['Room 26', 'Room 26']), [1, 'Quarter,Plan']); assert.deepEqual(is(['Room 25', 'Room 25'], ['Room 26', 'Room 27']), [0, 'Quarter']);
  assert.deepEqual(is(['5 of 25', '6 of 25'], ['5 of 26', '6 of 26']), [1, 'Quarter,Plan']); assert.deepEqual(is(['5 of 25', '6 of 25'], ['6 of 25', '6 of 26']), [0, 'Quarter']); assert.deepEqual(is(['Room 25', ''], ['Room 26', '']), [1, 'Quarter,Plan']); assert.deepEqual(is(['Room 25', 'x'], ['Room 26', 'Room 1']), [0, 'Quarter']);
  assert.deepEqual(is(['25', '25'], ['26', '26']), [0, 'Quarter']); assert.deepEqual(is(['Room', 'Room'], ['Hall', 'Hall']), [0, 'Quarter']); assert.deepEqual(by([['Plan', 'Name'], ['Room 25', 'a'], ['Room 25', 'b']], [['Plan', 'Name'], ['Room 26', 'a'], ['Room 26', 'b']]), [1, 'Plan,Name']);
});
test('rows of a name that stands twice are the only ones not followed, where every other stands where it stood', () => {
  const T = [...A, ['Total', '6'], ['Total', '6']], ap = (a: unknown[][], b: unknown[][], at?: number[], to?: number[]) => L.apartRows(sheet(a, at), sheet(b, to)); assert.deepEqual(ap(T, [A[0]!, ['Rent', '8'], ...T.slice(2), ['Staff', '1']]), [4, 5]); assert.equal(ap(A, A), null); assert.equal(ap(T, [T[0]!, T[2]!, T[1]!, ...T.slice(3)]), null);
  assert.deepEqual(ap(T, T, [0, 1, 2, 3, 5, 6], [0, 1, 2, 3, 5, 6]), [5, 6]); assert.equal(ap(T, [...T.slice(0, 4), ['New', '1'], ...T.slice(4)], [0, 1, 2, 3, 5, 6]), null); assert.equal(ap([['Name', 'Cost'], ['Total', '1'], ['Total', '1']], [['Name', 'Cost'], ['Total', '1'], ['Total', '1']]), null);
  assert.equal(ap([['Q', 'Cost'], ['Q1', '1'], ['Total', '1'], ['Total', '1']], [['Q', 'Cost'], ['Q1', '1'], ['Total', '1'], ['Total', '1']]), null); assert.equal(ap([['Name', 'Cost'], ['5', '1'], ...T.slice(4)], [['Name', 'Cost'], ['5', '1'], ...T.slice(4)]), null);
  const y = (n: string) => [['Name', 'Year', 'Cost'], ['Rent', n, '1'], ['Total', n, '1'], ['Total', n, '1']]; assert.deepEqual(ap(y('25'), y('25')), [2, 3]); assert.equal(ap(y('25'), y('26')), null);
});
test('a sheet kept as its table says the same as one kept as its words', () => {
  const T = (rows: unknown[][], more = {}) => ({ cols: ['month', 'd0', 'm0', 'x1'], labels: { month: 'Month', d0: 'Name', m0: 'Cost' }, sums: ['m0'], dims: { d0: ['Rent', 'Water', null] }, rows, ...more }), a = [['2026-01', 0, 5, 7], ['2026-01', 1, 6, 8]];
  assert.deepEqual(L.stoodBy(T(a), T([['2026-01', 0, 9, 1], ['2026-01', 1, null, 2]])), { went: 0, by: ['Month', 'Name'], twice: '2026-01' }); assert.equal(L.stoodBy(T(a), T([a[1]!, a[0]!])).went, 1); assert.equal(L.stoodBy(T(a), T([...a, [null, 2, 1, 1]])).went, 0); assert.equal(L.stoodBy(T(a), T(a, { labels: { month: 'Month', d0: 'Name', m0: 'Cost', x1: 'More' } })).went, 3);
  assert.equal(L.stoodBy(T(a), T(a, { sums: undefined })).went, 0); assert.equal(L.stoodBy({ ...T(a), cols: undefined }, T(a)).went, 3); assert.equal(L.stoodBy({ ...T(a), rows: { n: 2, parts: 1 } }, T(a)).went, 3);
  assert.equal(L.stoodBy({ typed: [['Only']], cols: ['c0'], source: { whole: true } }, { typed: [['Only']], cols: ['c0'], source: { whole: true } }).went, 0); assert.equal(L.stoodBy({ typed: [['Only']], cols: ['c0'], source: {} }, sheet(A)).went, 3); assert.equal(L.stoodBy({ typed: [['Only']], cols: ['c0'] }, sheet(A)).went, 3);
  const none = { typed: [['a', null], ['b', '5']], cols: [], source: {} }; assert.deepEqual(L.stoodBy(none, none), { went: 0, by: [''], twice: '' });
});
test('spaces round a word and a cell with nothing in it are no other name', () => {
  assert.deepEqual(by(A, [A[0]!, [' Rent ', '1'], A[2]!, A[3]!]), [0, 'Name']); assert.equal(L.stoodBy(sheet([['Name', 'Kind'], ['Rent', null], ['Rent', 'x']]), sheet([['Name', 'Kind'], ['Rent', ''], ['Rent', 'x']])).went, 0);
  const t = (v: unknown) => ({ cols: ['d9', 'm0'], labels: { m0: 'Cost' }, sums: ['m0'], dims: { d9: ['Rent', 'Water'] }, rows: [[0, 1], [1, 2], [v, 3]] }); assert.deepEqual(L.stoodBy(t(null), t(7)), { went: 0, by: ['d9'], twice: '' });
});
test('a heading that is a figure is said as its digits, and a period may be a figure', () => {
  assert.deepEqual(by([['2025', 'Cost'], ['Rent', '1'], ['Water', '2']]), [0, '2025']); const q = (n: number) => [['Quarter', '2024', 'Cost'], ['1', `Room ${n}`, '5'], ['3', `Room ${n}`, '5']]; assert.deepEqual(by(q(25), q(26)), [1, 'Quarter,2024']);
});
test('a row put in between the last two is seen where others are not followed', () => {
  const T = [...A, ['Total', '6'], ['Total', '6']], at = [0, 1, 2, 3, 5, 7]; assert.deepEqual(L.apartRows(sheet(T, at), sheet(T, at)), [5, 7]); assert.equal(L.apartRows(sheet(T, at), sheet([...T.slice(0, 5), ['New', '1'], T[5]!], [0, 1, 2, 3, 5, 6, 7])), null);
});
