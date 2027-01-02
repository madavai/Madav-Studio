// The seven cleaners of step 59 beside what the old Studio's own lines answered, and each asked once more of what it gave.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sets } from './handed-kept.ts';
import { asBefore, kept, written } from './old-answers.ts';

const P = sets();
const PIECES = {
  'collect-piece-cleaned': { gives: ['MAX', 'one', 'sig', 'clean', 'has', 'add', 'drop', 'empty', 'keeping', 'pages', 'says', 'tile'], cleaners: ['clean', 'one', 'drop', 'empty', 'keeping'], answers: 140 },
  'hero-band-kept': { gives: ['bandGround'], cleaners: [], answers: 40 },
  'filters-filter-cleaned': { gives: ['clean', 'rule', 'figure'], cleaners: ['clean'], answers: 140 },
  'handle-marks-person-moved': { gives: ['LIM', 'NM', 'one', 'fin', 'pct', 'by', 'marks'], cleaners: ['marks'], answers: 50 },
  'judge-rules-cleaned': { gives: ['clean', 'loose', 'cond', 'tree', 'flat', 'levels', 'val', 'named', 'texts'], cleaners: ['clean', 'loose', 'cond', 'tree', 'texts'], answers: 230 },
  'masters-was-accepted-cleaned': { gives: ['clean', 'take', 'accept', 'leave', 'add', 'entries', 'listed'], cleaners: ['clean', 'take', 'accept', 'leave', 'add'], answers: 90 },
  'newer-kept-comparison-cleaned': { gives: ['clean', 'keep'], cleaners: ['clean', 'keep'], answers: 100 },
} as const;
const CHANGES = ['drop', 'empty', 'keeping', 'take', 'accept', 'leave', 'add'];      // they give a whole thing back, which is cleaned once more by `clean`
const said = (v: unknown): string => JSON.stringify(written(v));
// A text is cut at its limit after its ends are trimmed, so one cut right behind a blank loses that blank the next time, and nothing after that. It is so in the old lines.
const ends = (v: unknown): unknown => JSON.parse(JSON.stringify(v), (_, x) => (typeof x === 'string' ? x.trimEnd() : x));

for (const [piece, { gives, cleaners, answers }] of Object.entries(PIECES)) {
  const asked = P[piece as keyof typeof P] as Record<string, any>;
  test(`${piece}: it gives these names, and every function of it has its old answers`, () => {
    assert.deepEqual(Object.keys(asked), gives);
    assert.deepEqual(Object.keys(kept(piece)).sort(), gives.filter((n) => typeof asked[n] === 'function').sort());
  });
  test(`${piece}: every answer is the old one, letter for letter`, () => { assert.ok(asBefore(piece, asked) >= answers, 'every kept question is asked'); });
  if (cleaners.length) test(`${piece}: a thing cleaned once more stays as it is`, () => {
    let n = 0;
    for (const name of cleaners) for (const [given, answer] of kept(piece)[name]!) {
      if (!answer || typeof answer !== 'object' || 'stops' in answer || 'is' in answer) continue;
      const again = CHANGES.includes(name) ? asked['clean'](answer) : asked[name](answer, ...given.slice(1).map((x: any) => (x && x.is === 'undefined' ? undefined : x)));
      assert.ok([said(answer), said(ends(answer))].includes(said(again)), `${name}, once more: ${JSON.stringify(given)}: ${said(again)}`); n += 1;
    }
    assert.ok(n > 4, `${n} things`);
  });
}
