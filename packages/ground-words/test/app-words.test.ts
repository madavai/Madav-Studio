import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { test } from 'node:test';
import { appWords, type AppCompany } from '../src/index.ts';

// What the old script handed over is too large to stand twice: of each hundred lines a print is kept, so a word that is another one is found near its place.
type Kept = Readonly<Record<'words' | 'frames' | 'placed', { count: number; prints: string[] }>> & { notes: number };
const old = JSON.parse(fs.readFileSync(new URL('./old/app-words.json', import.meta.url), 'utf8')) as Kept;
const print = (lines: readonly unknown[]): string => createHash('sha256').update(JSON.stringify(lines, (_, x) => (x instanceof RegExp ? String(x) : x))).digest('hex').slice(0, 24);
const company: AppCompany = { short: 'Example', productShort: 'Studio', words: (text, lang, re) => `${text}|${lang}|${re}` };
const app = appWords(company);

test('the app\'s words and frames are the old ones, letter by letter and in their order', () => {
  for (const what of ['words', 'frames', 'placed'] as const) {
    const lines = app[what];
    assert.equal(lines.length, old[what].count, what);
    old[what].prints.forEach((p, i) => assert.equal(print(lines.slice(i * 100, i * 100 + 100)), p, `${what} ${i * 100 + 1} to ${i * 100 + 100}, the first of them ${String(lines[i * 100]![0])}`));
  }
  assert.equal(app.notes, old.notes, 'so many frames are tried before a text is read sentence by sentence');
});

test('a word stands in all three languages, and none is empty', () => {
  for (const said of app.words) assert.ok(said.length === 3 && said.every((t) => typeof t === 'string' && t), said[0]);
});

test('a frame has French and Spanish, a kind the dictionary knows, and no place its pattern does not have', () => {
  const KINDS = [undefined, true, 'all', 'm', 'name', 'own', 1, 2, 3];
  for (const [pattern, said, kind] of app.frames) {
    const places = new RegExp(pattern.source + '|').exec('')!.length - 1, both = typeof said === 'string' ? [said, said] : said;
    assert.ok(both.length === 2 && both.every((t) => t && [...t.matchAll(/\$(\d)/g)].every((m) => +m[1]! >= 1 && +m[1]! <= places)), String(pattern));
    assert.ok(KINDS.includes(kind), `${String(pattern)}: ${String(kind)}`);
  }
  for (const [pattern, said, place] of app.placed) assert.ok(said.length === 2 && place.startsWith('.'), String(pattern));
});

test('the company\'s names stand in its sentences, and its words of trade are put into the patterns as patterns', () => {
  assert.ok(app.words.some((w) => w[0] === 'Time at Example' && w[1] === 'Ancienneté chez Example' && w[2] === 'Antigüedad en Example'));
  assert.ok(app.words.some((w) => w[0] === 'Inside the Studio'));
  const asked: unknown[][] = [];
  const own = appWords({ ...company, words: (...given) => { asked.push(given); return given[0].replace('{coe}', 'centre'); } });
  assert.equal(asked.length, 4);
  assert.ok(asked.every((a) => a[1] === 'en' && a[2] === true));
  assert.ok(own.frames.some(([p]) => p.test('Lyon is the largest centre, with 12% of the amount.')));
});

test('the lists are made anew each time, so nobody changes them for another', () => {
  const one = appWords(company);
  one.words.length = 0; one.frames.length = 0; one.placed.length = 0;
  assert.equal(appWords(company).words.length, old.words.count);
  assert.equal(appWords(company).placed.length, old.placed.count);
});
