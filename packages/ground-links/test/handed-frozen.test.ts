// The old lines were not strict, these are: a write into a record somebody froze would stop here where it was passed over. One rule writes into what it is handed, `calledNext`, and no other; nobody freezes a record.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kept, sides, read, type Story } from './stories.ts';

const freeze = (v: any, on = new Set()): any => { if (v && typeof v === 'object' && !on.has(v)) { on.add(v); Object.values(v).forEach((x) => freeze(x, on)); Object.freeze(v); } return v; };
test('only calledNext writes into what it is handed', () => {
  const wrote = new Set<string>();
  for (const [fn, l] of Object.entries(kept('links'))) for (const s of l as Story[]) {
    if (s[2] && (s[2] as any)['~'] === 'stops') continue; const a = read(s[1]) as any[]; if (a[1] && a[1].$same) a[1] = a[0]; if (a[2] && a[2].$tab) { const t = a[2].$tab; a[2] = (id: string) => t[id]; }
    a.forEach((x) => freeze(x));
    try { sides.links(s[0])[fn]!(...a); } catch (e) { assert.ok(e instanceof TypeError); wrote.add(fn); }
  }
  assert.deepEqual([...wrote], ['calledNext']);
});
