// The name of a page's answers, and those answers read ahead, as the old Studio's own lines gave them: what came, what was asked of the page and in which order. Recorded from lines 26-35 of views/sheet.js before they moved; each story was kept because it sees a break of the piece.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { pageAnswersNamed } from '../src/index.ts';
import { told } from './page-name-stories.ts';

const kept = JSON.parse(fs.readFileSync(new URL('./old/page-names.json', import.meta.url), 'utf8')) as [unknown, unknown[]][];

test('every kept story has its old answer', () => {
  assert.ok(kept.length >= 30); for (const [story, came] of kept) assert.deepEqual(told(story, pageAnswersNamed), came, JSON.stringify(story));
});
test('a source nobody may write into gives the same: nothing it is handed is changed', () => {
  for (const [story, came] of kept) assert.deepEqual(told(story, pageAnswersNamed, true), came, JSON.stringify(story));
});
test('the stories reach what there is to ask', () => {
  const asked = new Map<string, number>(); for (const [, came] of kept) for (const line of came as [string, ...unknown[]][]) asked.set(line[0], (asked.get(line[0]) ?? 0) + 1);
  for (const what of ['mark', 'ledger', 'part', 'derive', 'kept', 'ahead', 'page', 'print', 'once', '->', 'stops']) assert.ok((asked.get(what) ?? 0) > 1, what); assert.ok(kept.some(([, came]) => came.some((l) => (l as Record<number, { made?: string } | null>)[1]?.made)));
});
