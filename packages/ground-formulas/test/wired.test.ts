// Controllers that follow each other by a formula answer as the old Studio's own lines did, question by question (`old/wired.json`): the questions were chosen by breaking the
// piece at one place at a time. A question that works a formula out names who does it, the one engine ("real") or a stand-in, and its answer says too how often that one was asked.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { wired } from '../src/index.ts';
import { F } from './engine-stands-in.ts';
import { asBefore } from './old-answers.ts';

type Any = any;
const last = (v: unknown): Any => [[0, 0, 0, 0, 0, { v }]];      // the result stands behind the five places of the inputs
const WORKS: Record<string, (q: Any) => Any> = {
  real: F.tcalc, none: () => null, empty: () => [], big: () => last(Infinity), nought: () => last(-0),
  notes: (q) => last(q.rows[0].slice(0, 5).reduce((n: number, c: Any) => n + (parseFloat(c.t) || 0), 0)),
  // a figure made of every letter it is handed, so a cell written another way is another answer
  letters: (q) => last(q.rows[0].reduce((n: number, c: Any, i: number) => (n * 31 + [...`${i}${c.t}|${c.fm ?? ''}`].reduce((m, x) => m + x.codePointAt(0)!, 0)) % 1000003, q.rows.length)),
};
// Asked with one of them, how often it was asked beside the answer.
const counted = (ask: (works: Any) => unknown, who: Any): unknown => { let asked = 0; const works = typeof who === 'string' ? WORKS[who] : undefined; if (typeof who === 'string') assert.ok(works, who); const answer = ask(works && ((q: Any) => { asked += 1; return works(q); })); return [answer, asked]; };

test('controllers that follow each other by a formula answer as before, and ask the engine as often', async () => {
  const compared = await asBefore('wired', {
    clean: (...a: Any[]) => wired.clean(a[0], a[1], a[2]), make: (...a: Any[]) => wired.make(a[0], a[1]), opOf: (...a: Any[]) => wired.opOf(a[0], a[1]), words: (...a: Any[]) => wired.words(a[0], a[1]),
    value: (...a: Any[]) => counted((works) => wired.value(a[0], a[1], works), a[2]), follow: (...a: Any[]) => counted((works) => wired.follow(a[0], a[1], a[2], works), a[3]),
  } as Any);
  assert.ok(compared >= 100);
});

test('what it offers: which controllers, which operations, how many inputs, under the old names in the old order', () => {
  assert.deepEqual(Object.keys(wired), ['KINDS', 'OPS', 'NIN', 'clean', 'make', 'opOf', 'words', 'value', 'follow']);
  assert.deepEqual([wired.KINDS, wired.NIN], [['slider', 'dial', 'stepper'], 5]);
  assert.deepEqual(wired.OPS, [['mul', '*', '\u00d7'], ['add', '+', '+'], ['sub', '-', '\u2212'], ['div', '/', '\u00f7']]);
});

const model = (gw: number) => [{ id: 'price', ck: 'slider', lo: 0, hi: 100, at: 12 }, { id: 'volume', ck: 'slider', lo: 0, hi: 200, at: 50 }, { id: 'revenue', ck: 'slider', lo: 0, hi: 20000, at: 600, wf: { fm: '=A1*B1', in: ['price', 'volume'], gw } }];
test('price times volume is revenue: whichever is moved, the others follow', () => {
  assert.deepEqual(wired.follow(model(1), 'price', 20, F.tcalc), { revenue: 1000 });
  assert.deepEqual(wired.follow(model(1), 'revenue', 1200, F.tcalc), { volume: 100 });
  assert.deepEqual(wired.follow(model(0), 'revenue', 1200, F.tcalc), { price: 24 });
  assert.equal(wired.words('=A1*B1', ['Price', 'Volume']), 'Price \u00d7 Volume');
});

test('the engine is asked once for a moved input, and at most 62 times for a moved result', () => {
  let asked = 0; const works = (q: Any): Any => { asked += 1; return F.tcalc(q); };
  wired.follow(model(1), 'price', 20, works); assert.equal(asked, 1);
  asked = 0; wired.follow(model(1), 'revenue', 1234, works); assert.equal(asked, 62);
  asked = 0; wired.follow(model(1), 'volume', 7, undefined); wired.follow([], 'price', 20, works); assert.equal(asked, 0);
});

test('nothing it is handed is changed, and nothing is remembered between two questions', () => {
  const freeze = (v: Any): Any => { if (v && typeof v === 'object') { Object.freeze(v); Object.values(v).forEach(freeze); } return v; };
  const L = freeze(model(1)), first = wired.follow(L, 'price', 20, F.tcalc); wired.follow(L, 'revenue', 9, F.tcalc);
  assert.deepEqual(wired.follow(L, 'price', 20, F.tcalc), first); assert.deepEqual(wired.clean(L[2].wf, null, 'revenue'), { fm: '=A1*B1', in: ['price', 'volume'], gw: 1 });
});
