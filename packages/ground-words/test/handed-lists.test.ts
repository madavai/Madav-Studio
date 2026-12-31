import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { test } from 'node:test';
import { FCARD_WORDS, FILLS_FRAMES, FILLS_WORDS, SHOW_FRAMES, SHOW_WORDS } from '../src/index.ts';

// The lists the card Formula and the show hand to the app's dictionary: how many lines each had in the old Studio, and a print of all of them.
const old = JSON.parse(fs.readFileSync(new URL('./old/handed-lists.json', import.meta.url), 'utf8')) as Record<string, [number, string]>;
const lists = { FCARD_WORDS, FILLS_WORDS, FILLS_FRAMES, SHOW_WORDS, SHOW_FRAMES };
const print = (list: readonly unknown[]): string => createHash('sha256').update(JSON.stringify(list, (_, x) => (x instanceof RegExp ? String(x) : x))).digest('hex');

test('every list is the old one, letter by letter and in its order', () => {
  assert.deepEqual(Object.keys(lists), Object.keys(old));
  for (const [name, list] of Object.entries(lists)) assert.deepEqual([list.length, print(list)], old[name], `${name}: a word of it, or its order, is another one`);
});

test('a word stands in all three languages', () => {
  for (const list of [FCARD_WORDS, FILLS_WORDS, SHOW_WORDS]) for (const said of list) assert.ok(said.length === 3 && said.every((t) => typeof t === 'string' && t), said[0]);
});

test('a sentence with an address, a figure or a name in it has its place in French and in Spanish, and only the kinds the dictionary knows', () => {
  for (const [pattern, said, kind] of [...FILLS_FRAMES, ...SHOW_FRAMES]) {
    const places = new RegExp(pattern.source + '|').exec('')!.length - 1;
    assert.ok(said.length === 2 && [...said].every((t) => [...t.matchAll(/\$(\d)/g)].every((m) => +m[1]! <= places)), String(pattern));
    assert.ok(kind === undefined || kind === 'own' || kind === 1, String(pattern));
  }
  assert.ok(SHOW_FRAMES.some(([p, , kind]) => p.test('Go to Our year') && kind === 'own'), 'a slide\'s name stays as it was given');
});
