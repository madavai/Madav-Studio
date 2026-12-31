// A formula taken apart into choices, written back and said, and how each formula works, as the old Studio's lines answered: `old/fpicks.json`, `old/fhow.json`.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { answer, cards } from './asked-picks.ts';
import { F, how, picks } from './engine-stands-in.ts';

type Any = any;
const old = (f: string): Any => JSON.parse(fs.readFileSync(new URL(`./old/${f}.json`, import.meta.url), 'utf8'));

for (const [file, least] of [['fpicks', 150], ['fhow', 25]] as const) test(`${file}: every kept question is answered as the old lines answered it`, () => {
  const { asked } = old(file); assert.ok(asked.length > least); for (const [name, given, was] of asked) assert.deepEqual(answer([name, given]), was, `${name}(${JSON.stringify(given)})`);
});
test('the cards are the old ones, each with its words, its parts and its lists', () => { assert.deepEqual(cards(), old('fpicks').cards); });
test('what a card writes is read again as that card, with the very same parts', () => {
  const P = picks(); let read = 0;
  for (const [name, [p]] of old('fpicks').asked) if (name === 'write' && p.k && P.cards.some((c: Any) => c.k === p.k) && P.full(p)) { const text = P.write(p), q = P.parts(text); if (q && q.k === p.k) { assert.equal(P.write(q), text); read += 1; } }
  for (const c of P.cards) if (c.parts.every((q: Any) => q.k === 'cells')) { const p = { k: c.k, vals: c.parts.map(() => 'B2:B9') }, q = P.parts(P.write(p)); assert.deepEqual([q?.k, q?.vals], [p.k, p.vals], c.k); read += 1; }
  assert.ok(read > 3);
});
test('every function the engine knows has its sentence, its example and its parts, and stands in the search', () => {
  const P = picks(), H = how(); for (const n of F.all as string[]) assert.ok(P.about(n) && P.example(n) && Array.isArray(H.parts(n)), n);
  assert.deepEqual(H.used('=SUM(IF(A1,1,2))+"MAX("&zz(1)'), ['SUM', 'IF']); assert.ok(H.list.said.every((t: unknown[]) => t.length === 3));
});
