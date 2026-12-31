// What a sheet says, whole: each sentence by its name, in English and as the app's own list says it in French and Spanish. The old lines were asked the same before they
// were taken away; of each table and language a print is kept, for no sentence of the app stands twice.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { test } from 'node:test';
import * as front from '../src/index.ts';
import { appWords, COLUMN_WHY, SHEET_WHY, speaker, type AppFrame, type Said } from '../src/index.ts';

const LANGS = ['en', 'fr', 'es'] as const;
const app = appWords({ short: 'Example', productShort: 'Studio', words: (text) => text });
const lists = Object.entries(front).filter(([name]) => /_WORDS$/.test(name) && !/^(JUDGE|MASTER|NEWER)/.test(name)).map(([, list]) => list as readonly Said[]);
const frames = Object.entries(front).filter(([name]) => /_FRAMES$/.test(name) && !/^(REGISTER|NOTICE)/.test(name)).map(([, list]) => list as readonly AppFrame[]);
// Every sentence of a table as a person reads it in one language; `{a}` is a cell there.
export function said(table: Readonly<Record<string, string>>, lang: (typeof LANGS)[number]): [string, string][] {
  const voice = speaker({ now: () => lang, words: (text: string) => text } as never); voice.take(app.words, app.frames, app.notes, app.placed);
  for (const list of lists) voice.more(list); for (const list of frames) voice.more([], list); voice.again();
  return Object.entries(table).map(([key, text]) => { const t = text.replace('{a}', 'B7'); return [key, lang === 'en' ? text : voice.say(t) ?? '']; });
}
const print = (v: unknown): string => createHash('sha256').update(JSON.stringify(v)).digest('hex');
const old = JSON.parse(fs.readFileSync(new URL('./old/cells-sentences.json', import.meta.url), 'utf8')) as Record<string, { count: number; prints: Record<string, string> }>;

test('every sentence of a sheet reads as before, in all three languages', () => {
  for (const [name, table] of Object.entries({ SHEET_WHY, COLUMN_WHY })) {
    assert.equal(Object.keys(table).length, old[name]!.count, name);
    for (const lang of LANGS) assert.equal(print(said(table, lang)), old[name]!.prints[lang], `${name} in ${lang}: a sentence, its name or its place is another one`);
  }
});
// One has never had its French and Spanish, an old fault: "That is not a colour this sheet can use." reads in English in all three.
const ENGLISH_ALONE: Record<string, string[]> = { SHEET_WHY: ['colour'], COLUMN_WHY: [] };
test('none stands in English where another language is in use, but for the one that always did', () => {
  for (const [name, table] of Object.entries({ SHEET_WHY, COLUMN_WHY })) for (const lang of ['fr', 'es'] as const) {
    const bare = said(table, lang).filter(([key, t]) => !t || t === table[key]!.replace('{a}', 'B7')).map(([key]) => key); assert.deepEqual(bare, ENGLISH_ALONE[name], `${name} in ${lang}`);
  }
});
