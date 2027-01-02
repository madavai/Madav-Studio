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
// An old fault, carried as it was and the same in the store: every list of the rule is a plain object, so it knows two names nobody wrote into it. Whoever mends it changes this
// test and both texts.
test('the two names that are on no list and are found: an attribute of either stops the reading, an element of the first comes out as words', () => {
  for (const name of ['constructor', '__proto__', 'Constructor']) assert.throws(() => G.clean(`<svg><g ${name}="1"/></svg>`), /an\.toLowerCase is not a function/, name);
  assert.equal(G.clean('<svg><g toString="1" valueOf="1"/></svg>'), '<svg><g/></svg>', 'no other name of that kind is found');
  assert.equal(G.clean('<svg><constructor onload="x()" fill="red">a<script>b</script></constructor></svg>'), '<svg><function Object() { [native code] } fill="red">a</function Object() { [native code] }></svg>');
});

// The lists of the drawing's rule, written out once more: a name lost from one of them takes a part of somebody's emblem away, and no kept question need hold it.
const list = (text: string): string[] => text.trim().split(/\s+/);
const ELEMENTS = list(`svg g defs title desc path rect circle ellipse line polyline polygon text tspan linearGradient radialGradient stop clipPath mask use
  filter feGaussianBlur feOffset feMerge feMergeNode feColorMatrix feFlood feComposite feBlend feDropShadow`);
const PROPERTIES = list(`fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset opacity
  stop-color stop-opacity font-family font-size font-weight font-style text-anchor dominant-baseline letter-spacing word-spacing display visibility clip-path clip-rule
  mask filter color paint-order vector-effect flood-color flood-opacity`);
const ATTRIBUTES = list(`id class style x y x1 y1 x2 y2 cx cy r rx ry d points width height viewBox preserveAspectRatio transform offset gradientUnits gradientTransform spreadMethod fx fy fr
  textLength lengthAdjust dx dy rotate href xlink:href xmlns xmlns:xlink version clipPathUnits maskUnits maskContentUnits filterUnits primitiveUnits stdDeviation in in2 result
  values type mode operator k1 k2 k3 k4 color-interpolation-filters aria-hidden role focusable`);
const KEPT_ELEMENTS = list('image pattern textPath'), KEPT_ATTRIBUTES = list('data-part data-fr patternUnits patternContentUnits patternTransform xml:space');      // what a kept drawing may hold beside these
const VALUES: Record<string, string> = { id: 'emb-a', style: 'fill:a', href: '#emb-a', 'xlink:href': '#emb-a', xmlns: 'http://www.w3.org/2000/svg', 'xmlns:xlink': 'http://www.w3.org/1999/xlink' };
// What stands inside a drawing, read by both rules: an emblem's, and a kept drawing's.
const both = (inner: string): [emblem: string, kept: string] => [G.clean(`<svg>${inner}</svg>`), G.drawing(inner)];
const through = (inner: string, out: string, what: string): void => { assert.deepEqual(both(inner), [`<svg>${out}</svg>`, out], what); };

test('every element, attribute and property of the lists comes through, in its own letters whatever it was given in', () => {
  assert.deepEqual([ELEMENTS, PROPERTIES, ATTRIBUTES, KEPT_ELEMENTS, KEPT_ATTRIBUTES].map((l) => new Set(l).size), [30, 33, 59, 3, 6]);
  for (const e of ELEMENTS) for (const given of [e, e.toUpperCase()]) through(`<${given}/>`, `<${e}/>`, e);
  for (const p of PROPERTIES) { through(`<g ${p.toUpperCase()}="a"/>`, `<g ${p}="a"/>`, p); through(`<g style="${p.toUpperCase()}:a"/>`, `<g style="${p}:a"/>`, `${p}, in a style`); }
  for (const a of ATTRIBUTES) { const v = VALUES[a] ?? 'a'; through(`<g ${a.toUpperCase()}="${v}"/>`, `<g ${a}="${v}"/>`, a); }
  for (const e of KEPT_ELEMENTS) assert.equal(G.drawing(`<${e.toUpperCase()}/>`), `<${e}/>`, e);
  for (const a of KEPT_ATTRIBUTES) assert.equal(G.drawing(`<g ${a.toUpperCase()}="a"/>`), `<g ${a}="a"/>`, a);
});
test('no name that acts comes through, whatever its value: it is the name that is refused', () => {
  for (const e of list('a script style foreignObject iframe object embed animate animateMotion animateTransform set handler switch symbol marker feImage img link base')) {
    through(`<${e}/><g/>`, '<g/>', e); through(`<${e}>a</${e}><g/>`, '<g/>', `${e}, with what it holds`);
  }
  for (const a of list('onload onclick onerror onbegin onfocus src srcdoc action formaction begin to from by attributeName xml:base target ping download tabindex data-x')) through(`<g ${a}="a" x="a"/>`, '<g x="a"/>', a);
  for (const p of list('position inset z-index cursor behavior background background-image content list-style-image -moz-binding')) through(`<g style="${p}:a;fill:a"/>`, '<g style="fill:a"/>', p);
  for (const e of KEPT_ELEMENTS) assert.equal(G.clean(`<svg><${e}/><g/></svg>`), '<svg><g/></svg>', `${e}, in an emblem`);
  for (const a of KEPT_ATTRIBUTES) assert.equal(G.clean(`<svg><g ${a}="a" x="a"/></svg>`), '<svg><g x="a"/></svg>', `${a}, in an emblem`);
});
