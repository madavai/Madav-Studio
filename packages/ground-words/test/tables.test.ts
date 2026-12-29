import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as front from '../src/index.ts';
import { tablesAsBefore } from './old-answers.ts';

test('every table of words is the old one, letter by letter and in its order', () => {
  const { CLOCKS, CLOCK_PER, FILTER_OLD, FILTER_READY, FILTER_TIMES, HOW_ASKS, HOW_CARDS, HOW_GROUPS, HOW_KIND } = front;
  const { HOW_KINDS, HOW_MEND, HOW_MORE, HOW_PARTS, HOW_TAKES, LEFT_OUT, OPS } = front;
  tablesAsBefore({
    CLOCKS, CLOCK_PER, FILTER_OLD, FILTER_READY, FILTER_TIMES, HOW_ASKS, HOW_CARDS, HOW_GROUPS, HOW_KIND,
    HOW_KINDS, HOW_MEND, HOW_MORE, HOW_PARTS, HOW_TAKES, LEFT_OUT, OPS, 'dyeWords()': front.dyeWords(),
  });
});

test('a word stands in all three languages wherever a table has three', () => {
  for (const [name, list] of [['the colours', front.dyeWords()], ['the card of formulas', front.HOW_MORE]] as const) {
    for (const said of list) assert.ok(said.length === 3 && said.every((t) => typeof t === 'string' && t), `${name}: ${said[0]}`);
  }
});

test('the list of colours is made anew each time, so nobody changes it for another', () => {
  const list = front.dyeWords();
  list.length = 0;
  assert.equal(front.dyeWords().length, 38);
});
