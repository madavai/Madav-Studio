import assert from 'node:assert/strict';
import { test } from 'node:test';
import { alikeFaces, changedRows, diffCompare, diffLooks, inOrder, matchHeads, ownFormula, rowKey, sortedWay } from '../src/index.ts';
import { ask, flat, slices } from './handed.ts';
import { asBefore } from './old-answers.ts';

const heads = (a: unknown[], b: unknown[]) => matchHeads(a, b, ask.sources.labelled);

test('rows and columns of two states are matched as the old lines did, value by value', () => {
  assert.ok(asBefore('versions-rows-columns-two', {
    matchHeads: heads, inOrder, ownFormula, alikeFaces,
    sortedWay: (l: unknown[]) => sortedWay(l.length, (i) => l[i]),
    rowKey: (row: unknown[], side: 0 | 1, M: ReturnType<typeof heads>, fx: (string | null)[] | null) => rowKey(row, side, M, fx && ((c) => (fx[c] === undefined ? '' : fx[c]!))),
    // the keys of both, then what changed between them, a cell counted where its words differ
    changedRows: (was: unknown[], now: unknown[], a: unknown[][], b: unknown[][]) => {
      const M = heads(was, now), A = a.map((r) => rowKey(r, 0, M)), B = b.map((r) => rowKey(r, 1, M));
      const c = changedRows(A, B, (i, j) => { const p = A[i]!.split('\u0001'), q = B[j]!.split('\u0001'); return p.filter((x, k) => x !== q[k]).length; }, M);
      return [M, A, B, { ...c, rows: { ...c.rows, from: [...c.rows!.from] } }];
    },
  }) >= 44);
});
test('two states of a sheet are compared as the old lines did, value by value: counts, looks, steps, rows, columns and what stood before', () => {
  assert.ok(asBefore('versdiff-two-states-sheet', { diffCompare: (was: object, now: object) => flat(diffCompare(was, now, slices, ask)), diffLooks: (was: object | null, now: object | null) => diffLooks(was, now, null, null, ask) }) >= 86);
});
test('a row dragged is moved, a row sorted is sorted, a formula that reads its own row is the same one further down', () => {
  const M = heads(['a'], ['a']), c = (a: string[], b: string[]) => changedRows(a, b, () => 1, M);
  assert.deepEqual([c(['x', 'y', 'z'], ['y', 'z', 'x']).moved, c(['x', 'y'], ['x', 'n', 'y']).in.rows, c(['x', 'y'], ['y']).out.rows], [1, 1, 1]);
  assert.equal(ownFormula('=A2+B$1', 1, true), ownFormula('=A9+B$1', 8, true));
  assert.deepEqual([sortedWay(3, (i) => ['1', '2', '10'][i]), sortedWay(3, (i) => ['b', 'a', '0'][i]), sortedWay(2, () => 'x')], [1, -1, 0]);
});

// The small cases no kept question sees (the review of step 39).
test('two records read the same only where their looks and the kinds of their columns do; the order merged cells are listed in says nothing', () => {
  assert.equal(alikeFaces({ look: { hold: 1 } }, { look: { hold: 2 } }), false);
  assert.equal(alikeFaces({ kinds: { a: 'sum' } }, { kinds: { a: 'avg' } }), false);
  assert.equal(alikeFaces({ sheet: { mg: [[1, 0, 1, 2], [4, 0, 2, 1]] } }, { sheet: { mg: [[4, 0, 2, 1], [1, 0, 1, 2]] } }), true);
});
test('a look: checks that changed are said, a number format stays under a new look, and the order of names says nothing', () => {
  const d = { cols: ['a', 'b'], labels: { a: 'Shop', b: 'Sales' }, rows: [['x', '1']], typed: [['Shop', 'Sales'], ['x', '1']] };
  const names = (was: object, now: object) => diffLooks({ ...d, ...was }, { ...d, ...now }, null, null, ask).flatMap((l) => l.names);
  assert.deepEqual(names({ checks: [1] }, { checks: [2] }), ['Checks']);
  const money = { wr: [[1, { nf: '$' }]] };
  assert.deepEqual(names({ sheet: money }, { sheet: money, look: { wear: { b: { f: { b: 1 } } } } }), ['Bold']);
  assert.deepEqual(names({ look: { wear: { b: { nf: { k: 'cur', d: 2 } } } } }, { look: { wear: { b: { nf: { d: 2, k: 'cur' } } } } }), []);
});
