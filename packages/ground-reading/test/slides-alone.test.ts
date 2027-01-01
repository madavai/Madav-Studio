// What holds for the reader of a presentation slide and the reading of a whole presentation beyond their answers: the page has one reader and not two, no file of theirs holds a colour,
// also none without its sign, and the old lines hand in the very colours these files held.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

const SRC = new URL('../src/', import.meta.url), OLD = new URL('../../../old-studio/templates/', import.meta.url), src = (f: string) => fs.readFileSync(new URL(f, SRC), 'utf8'), old = (f: string) => fs.readFileSync(new URL(f, OLD), 'utf8');
const files = fs.readdirSync(SRC).filter((f) => /^(brand|deckread)-/.test(f));

// Six letters of sixteen by themselves in a text: a colour as the presentation format writes one. The six noughts put before a shape's number, so that it has six letters, are none.
const BARE = /(["'`])[0-9A-Fa-f]{6}\1/;
test('no file of the two readers holds a colour as the format writes one, without its sign', () => {
  assert.equal(files.length, 9);
  for (const f of files) src(f).split('\n').forEach((l, i) => assert.doesNotMatch(l.replace('("000000" + (+it.sp).toString(36))', ''), BARE, `${f}, line ${i + 1}`));
  for (const l of ['var PRESET = { black: "000000" };', "back = colour.bg1 || 'FFFFFF'", '["accent1", "3F6C8F"]']) assert.match(l, BARE);
  for (const l of ['"2D5ABB26-0587-4C30"', 'c & 1 ? 0xEDB88320 : c', '"accent"', '"#" + hex']) assert.doesNotMatch(l, BARE);
});

test('the old lines hand in the colours a file means where it says none, and the fourteen the format names, letter for letter', () => {
  const brand = old('brand.js'), deck = old('deckread.js');
  for (const t of [brand, deck]) for (const [name, c] of [['BLACK', '#000000'], ['WHITE', '#FFFFFF'], ['PLAIN', 'FFFFFF']]) assert.ok(t.includes(`${name}: "${c}"`), `${name} is ${c}`);
  assert.ok(brand.includes('GLOW: "#FFC000"') && deck.includes('ACCENT: "3F6C8F"'));
  assert.deepEqual(new Function(`return ${/NAMED: (\{[^}]*\})/.exec(brand)![1]}`)(), {
    black: '000000', white: 'FFFFFF', red: 'FF0000', green: '008000', blue: '0000FF', gray: '808080', grey: '808080', yellow: 'FFFF00', orange: 'FFA500', silver: 'C0C0C0', navy: '000080', darkGreen: '006400', ltGray: 'D3D3D3', dkGray: 'A9A9A9',
  });
  assert.deepEqual(new Function(`return ${/THEME: (\[\[.*?\]\])/.exec(deck)![1]}`)(), [
    ['dk1', '20262D'], ['lt1', 'FFFFFF'], ['dk2', '3B4753'], ['lt2', 'F1F4F6'], ['accent1', '3F6C8F'], ['accent2', 'C27A45'], ['accent3', '5F8A62'], ['accent4', 'A98A3D'], ['accent5', '77619A'], ['accent6', '4C939B'], ['hlink', '2B6CA8'], ['folHlink', '6B5B8C'],
  ]);
});

test('the page has one reader of a slide: the reading of a whole presentation is handed it, and brings in its types alone', () => {
  for (const f of files.filter((n) => n.startsWith('deckread-'))) for (const m of src(f).matchAll(/^import (type )?.*from '\.\/(brand-[\w-]+)\.ts';$/gm)) assert.ok(m[1], `${f} brings in ${m[2]} as a type`);
  const made = fs.readdirSync(OLD).filter((f) => f.endsWith('.js')), holds = (mark: string) => made.filter((f) => old(f).includes(mark));
  assert.deepEqual(holds('packages/ground-reading/src/brand-slide-drawn.ts'), ['brand-names-words-colours.js'], 'the reader stands in one script of the page');
  assert.deepEqual(holds('packages/ground-reading/src/deckread-slide-whole.ts'), ['deckread-sentences-left-out.js']);
  assert.deepEqual([old('brand.js').split('.slideReader(').length, old('deckread.js').split('.presentationRead(').length, old('deckread.js').includes('core: B.core')], [2, 2, true], 'each is made once, and the second is handed the first');
});

test('nothing but a maker stands at the top of these files, so no made script that has nothing to do with them gets another name', () => {
  for (const f of files) assert.deepEqual([...src(f).matchAll(/^(?:export )?(?:async )?(?:function|var|let|const|class) ([\w$]+)/gm)].map((m) => m[1]!.length > 9), [true], f);
});
