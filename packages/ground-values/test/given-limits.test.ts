// The limits too large for a kept question, each at itself and one past it, and what the cleaner of drawings remembers. The old lines answer all of it the same way.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { descriptionCleaner, drawingsCleaner } from '../src/index.ts';

const D = descriptionCleaner(), G = drawingsCleaner();
const times = (text: string, piece: string): number => text.split(piece).length - 1;

test('a description: 20,000 rows are drawn, and one more is said and left out', () => {
  const rows = (n: number) => D.clean({ make: 'dashboard', columns: ['Row'], rows: Array.from({ length: n }, (_, i) => ['r' + i]) });
  for (const n of [19999, 20000]) { const c = rows(n); assert.equal(c.d!['rows'].length, n); assert.deepEqual(c.left, []); }
  const c = rows(20001);
  assert.equal(c.d!['rows'].length, 20000); assert.deepEqual([c.d!['rows'][0], c.d!['rows'][19999]], [['r0'], ['r19999']]);
  assert.deepEqual(c.left, ['Only the first 20,000 rows are drawn.']);
});
test('a drawing: 2,200,000 letters of an emblem are read, and a longer one gives nothing', () => {
  const svg = (n: number) => '<svg><g/>' + ' '.repeat(n - 15) + '</svg>';
  assert.equal(svg(2200000).length, 2200000); assert.equal(G.clean(svg(2200000)), '<svg><g/></svg>'); assert.equal(G.clean(svg(2200001)), '');
});
test('a drawing: 8,000,000 letters of a kept drawing are read, its frame counted, and a longer one gives nothing', () => {
  const inner = (n: number) => '<image/>' + ' '.repeat(n - 11 - 8);      // the frame it is read in is 11 letters
  assert.equal(G.drawing(inner(8000000)), '<image/>'); assert.equal(G.drawing(inner(8000001)), '');
});
test('a drawing: 20,000 elements come through, the drawing itself counted, and what follows is left out', () => {
  const n = (k: number) => times(G.clean('<svg>' + '<g/>'.repeat(k) + '</svg>'), '<g/>');
  assert.deepEqual([19998, 19999, 20000].map(n), [19998, 19999, 19999]);
  assert.equal(G.clean('<svg>' + '<g/>'.repeat(19999) + '<g>a<rect/></g></svg>'), '<svg>' + '<g/>'.repeat(19999) + '</svg>', 'an element past the limit goes with all it holds');
});
test('a drawing: a value of 200,000 letters is kept, and a longer one is left out', () => {
  const g = (k: number) => G.clean(`<svg><path d="${'1'.repeat(k)}"/></svg>`).length;
  assert.deepEqual([g(200000), g(200001)], ['<svg><path d=""/></svg>'.length + 200000, '<svg><path/></svg>'.length]);
});
test('a long text that never ends costs its length and no more', () => {
  for (const s of ['<script ', '<g>', '<a "', '<x></x>', '<!--', '<![CDATA[', '<a>', '</a>', '<g ', "<g a='"]) { const at = Date.now(); G.clean('<svg>' + s.repeat(60000)); assert.ok(Date.now() - at < 4000, s); }
});
test('the 48 drawings read last are remembered, each once; the 49th sends the oldest away', () => {
  const H = drawingsCleaner(), nth = (i: number) => `<path d="M${i}" onload="x()"/>`, gives = (i: number) => `<path d="M${i}"/>`, old = String.prototype.indexOf; let asked = 0;
  const reads = (i: number): boolean => {      // whether the drawing was read again: a remembered one is given without a look at its text
    asked = 0; String.prototype.indexOf = function (this: string, ...a: [string, number?]) { asked += 1; return old.apply(this, a); };
    try { assert.equal(H.drawing(nth(i)), gives(i)); } finally { String.prototype.indexOf = old; }
    return asked > 0;
  };
  for (let i = 1; i <= 48; i++) assert.equal(reads(i), true, `${i}, the first time`);
  for (let i = 1; i <= 48; i++) assert.equal(reads(i), false, `${i}, remembered`);
  assert.equal(reads(49), true); assert.equal(reads(2), false, 'the second is there still'); assert.equal(reads(1), true, 'the first has gone'); assert.equal(reads(2), true, 'and now the second, for the first is back');
  assert.equal(drawingsCleaner().drawing(nth(1)), gives(1));
});
