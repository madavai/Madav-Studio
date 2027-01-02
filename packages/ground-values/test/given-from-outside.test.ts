// The two cleaners that stand at a door from outside, a description handed in and a drawing someone gives, beside what the old Studio's own lines answered; and each asked
// once more of what it gave.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { descriptionCleaner, drawingsCleaner } from '../src/index.ts';
import { asBefore, kept, written } from './old-answers.ts';

const D = descriptionCleaner(), G = drawingsCleaner();
const PIECES = {
  'assist-cleaner-description': { asked: D, gives: ['one', 'many', 'isNum', 'plural', 'loose', 'clean', 'keyed', 'words', 'tileWords', 'shape', 'csv'], writes: [], answers: 598 },
  'brand-cleaner-drawings': { asked: G, gives: ['clean', 'drawing', 'filesRule'], writes: ['filesRule'], answers: 450 },
} as const;

for (const [piece, { asked, gives, writes, answers }] of Object.entries(PIECES)) {
  test(`${piece}: it gives these names, and every function of it has its old answers`, () => {
    assert.deepEqual(Object.keys(asked), gives);
    assert.deepEqual(Object.keys(kept(piece)), gives);
  });
  test(`${piece}: every answer is the old one, letter for letter`, () => { assert.ok(asBefore(piece, asked, writes) >= answers, 'every kept question is asked'); });
}

const said = (v: unknown): string => JSON.stringify(written(v));
// A text is cut at its limit after its ends are trimmed, so one cut right behind a blank loses that blank the next time, and nothing after that. It is so in the old lines.
const ends = (v: unknown): unknown => JSON.parse(JSON.stringify(v), (_, x) => (typeof x === 'string' ? x.trimEnd() : x));
test('a description cleaned once more stays as it is, and nothing more is left out of it', () => {
  let n = 0, blank = 0;
  for (const [, answer] of kept('assist-cleaner-description')['clean']!) {
    const d = answer?.d; if (!d) continue;
    const hand = (x: typeof d) => (x.make === 'tile' ? { make: 'tile', tile: x } : x), again = D.clean(hand(d));
    assert.equal(said(again.d), said(ends(d))); assert.deepEqual(again.left, []); n += 1; if (said(again.d) !== said(d)) blank += 1;
    assert.equal(said(D.clean(hand(again.d!)).d), said(again.d));
  }
  for (const [, t] of kept('assist-cleaner-description')['keyed']!) if (t && !t.is) { assert.equal(said(D.keyed(t)), said(ends(t))); n += 1; }
  assert.ok(n > 60 && blank > 0 && blank < 8, `${n} things, ${blank} of them cut behind a blank`);
});
test('a drawing read again gives itself, by both rules, and so does a record', () => {
  let n = 0;
  for (const name of ['clean', 'drawing'] as const) for (const [, answer] of kept('brand-cleaner-drawings')[name]!) if (answer && !answer.stops && !answer.includes('<function')) { assert.equal(G[name](answer), answer); n += 1; }
  for (const [, rec] of kept('brand-cleaner-drawings')['filesRule']!) if (rec && typeof rec === 'object' && !('stops' in rec) && !('is' in rec)) { const s = said(rec); assert.equal(said(G.filesRule(rec)), s); n += 1; }
  assert.ok(n > 100, `${n} things`);
});
// An old fault, carried as it was and the same in the store: every list of the rule is a plain object, so it knows one name nobody wrote into it. Whoever mends it changes this
// test and both texts.
test('the one name that is on no list and is found: an attribute of it stops the reading, an element of it comes out as a word', () => {
  assert.throws(() => G.clean('<svg><g constructor="1"/></svg>'), /an\.toLowerCase is not a function/);
  assert.equal(G.clean('<svg><constructor onload="x()" fill="red">a<script>b</script></constructor></svg>'), '<svg><function Object() { [native code] } fill="red">a</function Object() { [native code] }></svg>');
});
