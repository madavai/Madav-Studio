import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as front from '../src/index.ts';
import { tablesAsBefore } from './old-answers.ts';

const { QUICKBAR_WORDS, REGISTER_DATA, REGISTER_FRAMES, REGISTER_PHRASE, SORTCARD_FRAMES, SORTCARD_WORDS, SOURCEOUT_FRAMES, SOURCEOUT_WORDS } = front;
const { SOURCEPAPER_FRAMES, SOURCEPAPER_WORDS, TCARDS_FRAMES, TCARDS_WORDS, TGUIDE_WORDS, VERSDIFF_FRAMES, VERSDIFF_WORDS } = front;
const moreTables = {
  QUICKBAR_WORDS, REGISTER_DATA, REGISTER_FRAMES, REGISTER_PHRASE, SORTCARD_FRAMES, SORTCARD_WORDS, SOURCEOUT_FRAMES, SOURCEOUT_WORDS,
  SOURCEPAPER_FRAMES, SOURCEPAPER_WORDS, TCARDS_FRAMES, TCARDS_WORDS, TGUIDE_WORDS, VERSDIFF_FRAMES, VERSDIFF_WORDS,
};

test('every table of words is the old one, letter by letter and in its order', () => {
  const { CLOCKS, CLOCK_PER, FAR_WHY, FILTER_OLD, FILTER_READY, FILTER_TIMES, FILTERWAY_FRAMES, FILTERWAY_WORDS, FN_ABOUT, FN_EXAMPLE, FN_WHY } = front;
  const { HOW_ASKS, HOW_CARDS, HOW_GROUPS, HOW_KIND, HOW_KINDS, HOW_MEND, HOW_MORE, HOW_PARTS, HOW_TAKES, JUDGE_WORDS, LEFT_OUT, MASTER_LANGS, MASTER_WORDS, NEWER_WORDS, NOTICE_FRAMES, OPS } = front;
  const { SHEET_FRAMES, SHEET_WORDS } = front;
  tablesAsBefore({
    CLOCKS, CLOCK_PER, FAR_WHY, FILTER_OLD, FILTER_READY, FILTER_TIMES, FILTERWAY_FRAMES, FILTERWAY_WORDS, FN_ABOUT, FN_EXAMPLE, FN_WHY,
    HOW_ASKS, HOW_CARDS, HOW_GROUPS, HOW_KIND, HOW_KINDS, HOW_MEND, HOW_MORE, HOW_PARTS, HOW_TAKES, JUDGE_WORDS, LEFT_OUT, MASTER_LANGS, MASTER_WORDS, NEWER_WORDS, NOTICE_FRAMES, OPS,
    SHEET_FRAMES, SHEET_WORDS, 'dyeWords()': front.dyeWords(),
    ...moreTables,
  });
});

test('a word stands in all three languages wherever a table has three', () => {
  const lists: readonly (readonly [string, readonly (readonly string[])[]])[] = [
    ['the sheet', front.SHEET_WORDS], ['the filter', front.FILTERWAY_WORDS], ['what changed', front.NEWER_WORDS], ['the colours', front.dyeWords()], ['the card of formulas', front.HOW_MORE],
    ['the quick bar', QUICKBAR_WORDS], ['the order of rows', SORTCARD_WORDS], ['handed on', SOURCEOUT_WORDS], ['on paper', SOURCEPAPER_WORDS],
    ['the cards', TCARDS_WORDS], ['which card opens', TGUIDE_WORDS], ['two versions', VERSDIFF_WORDS],
  ];
  for (const [name, list] of lists) for (const said of list) assert.ok(said.length === 3 && said.every((t) => typeof t === 'string' && t), `${name}: ${said[0]}`);
  for (const words of [front.JUDGE_WORDS, front.MASTER_WORDS]) {
    const keys = (o: unknown): unknown => (o && typeof o === 'object' && !Array.isArray(o) ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, keys(v)]).sort()) : typeof o);
    assert.deepEqual(keys(words.fr), keys(words.en));
    assert.deepEqual(keys(words.es), keys(words.en));
  }
});

test('the list of colours is made anew each time, so nobody changes it for another', () => {
  const list = front.dyeWords();
  list.length = 0;
  assert.equal(front.dyeWords().length, 38);
});

test('a sentence with a figure or a name in it has its place in French and in Spanish, and only the kinds the dictionary knows', () => {
  for (const frames of [SORTCARD_FRAMES, SOURCEOUT_FRAMES, SOURCEPAPER_FRAMES, TCARDS_FRAMES, VERSDIFF_FRAMES]) {
    for (const [pattern, said, kind] of frames) {
      const places = new RegExp(pattern.source + '|').exec('')!.length - 1;
      const all = Array.from({ length: places }, (_, i) => `$${i + 1}`);
      assert.ok(said.length === 2 && said.every((t) => all.every((p) => t.includes(p))), String(pattern));
      assert.ok(kind === undefined || kind === 'own', String(pattern));
    }
  }
  assert.deepEqual(TCARDS_FRAMES.map((f) => f[2]), ['own', 'own', 'own'], 'a name a person gave stays as it is written');
});

test('the words of the register have the same names in every language, and a pattern the same places', () => {
  const places = (t: string): string[] => [...new Set(t.match(/\{\w+\}/g) ?? [])].sort();
  for (const l of ['fr', 'es'] as const) {
    assert.deepEqual(Object.keys(REGISTER_FRAMES[l]), Object.keys(REGISTER_FRAMES.en));
    assert.deepEqual(Object.keys(REGISTER_PHRASE[l]), Object.keys(REGISTER_PHRASE.en));
    for (const [k, t] of Object.entries(REGISTER_FRAMES.en)) assert.deepEqual(places(REGISTER_FRAMES[l][k]!), places(t), `${k}, ${l}`);
  }
  for (const [k, d] of Object.entries(REGISTER_DATA)) assert.ok(d.en && d.fr && d.es && d.w >= 0, k);
});
