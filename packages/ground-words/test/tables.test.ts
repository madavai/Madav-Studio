import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as front from '../src/index.ts';
import { tablesAsBefore } from './old-answers.ts';

test('every table of words is the old one, letter by letter and in its order', () => {
  const { CLOCKS, CLOCK_PER, FAR_WHY, FILTER_OLD, FILTER_READY, FILTER_TIMES, FILTERWAY_FRAMES, FILTERWAY_WORDS, FN_ABOUT, FN_EXAMPLE, FN_WHY } = front;
  const { HOW_ASKS, HOW_CARDS, HOW_GROUPS, HOW_KIND, HOW_KINDS, HOW_MEND, HOW_MORE, HOW_PARTS, HOW_TAKES, JUDGE_WORDS, LEFT_OUT, MASTER_LANGS, MASTER_WORDS, NEWER_WORDS, NOTICE_FRAMES, OPS } = front;
  const { SHEET_FRAMES, SHEET_WORDS } = front;
  tablesAsBefore({
    CLOCKS, CLOCK_PER, FAR_WHY, FILTER_OLD, FILTER_READY, FILTER_TIMES, FILTERWAY_FRAMES, FILTERWAY_WORDS, FN_ABOUT, FN_EXAMPLE, FN_WHY,
    HOW_ASKS, HOW_CARDS, HOW_GROUPS, HOW_KIND, HOW_KINDS, HOW_MEND, HOW_MORE, HOW_PARTS, HOW_TAKES, JUDGE_WORDS, LEFT_OUT, MASTER_LANGS, MASTER_WORDS, NEWER_WORDS, NOTICE_FRAMES, OPS,
    SHEET_FRAMES, SHEET_WORDS, 'dyeWords()': front.dyeWords(),
  });
});

test('a word stands in all three languages wherever a table has three', () => {
  const lists: readonly (readonly [string, readonly (readonly string[])[]])[] = [
    ['the sheet', front.SHEET_WORDS], ['the filter', front.FILTERWAY_WORDS], ['what changed', front.NEWER_WORDS], ['the colours', front.dyeWords()], ['the card of formulas', front.HOW_MORE],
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
