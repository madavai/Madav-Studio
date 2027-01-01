// Every piece answers as the old Studio's own lines did: what it gives, what it asks of the stores and in which order, and what stands in them after.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kept, pieces, told } from './stories.ts';

const all = kept();
test('every piece has its old answers', () => { assert.deepEqual(Object.keys(all).sort(), Object.keys(pieces).sort()); });
for (const [piece, make] of Object.entries(pieces)) test(`${piece}: as before`, () => {
  for (const [story, came] of all[piece]!) assert.deepEqual(JSON.parse(JSON.stringify(told(story, make))), came, JSON.stringify(story));
  assert.ok(all[piece]!.length > 5);
});
