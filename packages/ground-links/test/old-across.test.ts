// Saved views and formulas across sources answer as the old Studio's own lines did: each kept question is here because one broken place of the two pieces is seen by it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { A, V, ask, said } from './handed-across.ts';

const kept = JSON.parse(fs.readFileSync(new URL('./old/across.json', import.meta.url), 'utf8')) as [rule: string, handed: any[], answer: string][];
const back = (v: any): any => (v && typeof v === 'object' && v['~'] === 'nothing' ? undefined : v);

test('every rule is asked', () => {
  assert.deepEqual([...new Set(kept.map((q) => q[0]))].sort(), Object.keys(ask).sort());
  assert.deepEqual([...Object.keys(A), ...Object.keys(V)].sort(), [...Object.keys(ask).filter((k) => k !== 'listedViews'), 'listed', 'same'].sort());
});
for (const rule of Object.keys(ask)) test(`${rule}: as before`, () => { for (const q of kept) if (q[0] === rule) assert.equal(said(rule, q[1].map(back)), q[2], JSON.stringify(q[1]).slice(0, 500)); });
