import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FN_ABOUT, FN_EXAMPLE, fnReasons, HOW_KINDS, HOW_PARTS, HOW_TAKES } from '../src/index.ts';
import { asBefore } from './old-answers.ts';

test('why a formula fails is said as before, reason by reason', () => {
  assert.equal(asBefore('fpicks', fnReasons((r, c) => 'R' + r + 'C' + c) as never), 256);
  assert.equal(fnReasons(() => 'B2').lies!(['lies', 1, 1, 0, 0]), 'There is something in the way: B2 belongs to the answer of B2.');
});

test('every function that is explained has an example, its parts, and one place in the list', () => {
  const names = Object.keys(FN_ABOUT), listed = HOW_KINDS.flatMap((g) => [...g[2]]);
  assert.deepEqual(names.filter((n) => !FN_EXAMPLE[n]), []);
  assert.deepEqual(names.filter((n) => listed.filter((x) => x === n).length !== 1), []);
  const words = new Set(Object.values(HOW_PARTS).flatMap((p) => p.match(/[a-z]+/g) ?? []));
  assert.deepEqual([...words].filter((w) => !HOW_TAKES[w]), []);
});
