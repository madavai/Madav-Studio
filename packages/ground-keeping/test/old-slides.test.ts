// A person's slides and two tabs: each rule answers as the old Studio's own lines did (`old/slides.json`, asked of them before they were taken away), and says what it said.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { slidePieces } from './handed-slides.ts';
import { told, type Came, type Story } from './stories.ts';

const all = JSON.parse(fs.readFileSync(new URL('./old/slides.json', import.meta.url), 'utf8')) as Record<string, [Story, Came[]][]>;
test('both pieces have their old answers', () => { assert.deepEqual(Object.keys(all).sort(), Object.keys(slidePieces).sort()); });
for (const [piece, make] of Object.entries(slidePieces)) test(`${piece}: as before`, () => {
  for (const [story, came] of all[piece]!) assert.deepEqual(JSON.parse(JSON.stringify(told(story, make))), came, JSON.stringify(story));
  assert.ok(all[piece]!.length > 15);
});
