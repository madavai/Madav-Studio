// The logo's rule stands twice: here, for the page, and in the store at the web address, which takes its file as it lies. The two are one rule: the same text, letter for letter,
// once the types are off, and the same answer on every logo. So nothing comes in by one door that the other keeps out.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { test } from 'node:test';
import { logoCleaner } from '../src/index.ts';
import { kept } from './old-answers.ts';

const file = (path: string): string => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const STORE = file('../../../old-studio/functions/api/store.js'), HERE = file('../src/filelook-logo-cleaner.ts');
const BEGIN = "// ---- the logo's rule: begin", END = "// ---- the logo's rule: end ----";
// The type notes of the rule, by their names alone. One that is not named here stays in the text, and the two are then not the same.
const TYPES = /\??: (?:string|number|Raw|Names|Marks|Tag|Read|Attr|Pair)(?:\[\])?(?: \| null)?(?= = |[,;)]| \{)/g;
// What stands between the two marks; the first mark's own line, which says where the other one is, left out.
function rule(text: string, pad: string): string {
  const a = text.indexOf(BEGIN), b = text.indexOf(END);
  assert.ok(a >= 0 && b > a, 'both marks are there');
  return text.slice(a, b).split('\n').slice(1).map((l) => (l.startsWith(pad) ? l.slice(pad.length) : l)).join('\n');
}
const one = (store: string, here: string): boolean => rule(store, '') === rule(here, '  ').replace(TYPES, '');
// `a` in the rule changed to `b`, wherever else in the file it stands too
function was(text: string, a: string, b: string): string {
  const i = text.indexOf(BEGIN), j = text.indexOf(END), part = text.slice(i, j);
  assert.equal(part.split(a).length, 2, a); return text.slice(0, i) + part.replace(a, () => b) + text.slice(j);
}

test('the rule is one text in the store and here, letter for letter, but for the types', () => {
  assert.ok(rule(STORE, '').length > 12000);
  assert.equal(rule(HERE, '  ').replace(TYPES, ''), rule(STORE, ''));
  assert.equal(rule(STORE, '').replace(TYPES, ''), rule(STORE, ''), 'nothing of the rule itself looks like a type');
  assert.equal(rule(HERE, '  ').match(TYPES)!.length, 40, 'the type notes, counted');
  assert.equal(STORE.split(BEGIN).length, 2); assert.equal(HERE.split(BEGIN).length, 2); assert.equal(STORE.split(END).length, 2); assert.equal(HERE.split(END).length, 2);
});
// The pattern is held to the language's own reading: what Node takes off as a type it writes as blanks, place for place. So the pattern takes off every type note of the rule
// and nothing that is no type: words in a pattern or a text of the rule that only look like a note (`nonce: string)`) stay, and the two texts are then not the same.
test('the pattern takes off what the language itself reads as a type, and nothing else', () => {
  const a = HERE.indexOf(BEGIN), b = HERE.indexOf(END), blank = (text: string): string => text.slice(a, b).replace(TYPES, (m) => ' '.repeat(m.length));
  assert.equal(blank(HERE), stripTypeScriptTypes(HERE, { mode: 'strip' }).slice(a, b));
  for (const [was, now] of [['|download|xmlns|nonce)$/', '|download|xmlns|nonce: string)$/'], ['expression|cross-fade)', 'expression|cross-fade: string)'], ['"url(" + v + ")";', '"url(" + v + ": string)";']] as const) {
    const odd = HERE.replace(was, () => now); assert.notEqual(odd, HERE, was);
    assert.notEqual(blank(odd), stripTypeScriptTypes(odd, { mode: 'strip' }).slice(a, b), now);
  }
});
test('the comparison sees a letter more or less on either side, and a type it does not know', () => {
  assert.ok(one(STORE, HERE));
  const CHANGES = [
    ['animateMotion mpath set', 'animateMotion mpath set script'], ['feTurbulence animate ', 'feTurbulence '], ['LG_MAX = 8 * 1048576', 'LG_MAX = 8 * 1048577'], ['attrs.length < 200', 'attrs.length <= 200'], ['deep > 3 ?', 'deep > 4 ?'],
    ['LG_MEMO.length > 24', 'LG_MEMO.length > 25'], ['/^on/.test(n)', '/^onx/.test(n)'], ['|download|xmlns|nonce)$/', '|download|xmlns)$/'], ['/^#[^\\s"\'()<>\\\\]+$/.test(v)) out +=', '/^#?[^\\s"\'()<>\\\\]+$/.test(v)) out +='],
    ['(png|apng|jpe?g|webp|gif|svg\\+xml)', '(png|apng|jpe?g|webp|gif|bmp|svg\\+xml)'], ['iframe: 1, ', ''], ['if (ln !== "svg") continue;', ''], ['This page is too large for a logo.', 'This page is too large for a logo'],
  ] as const;
  for (const [a, b] of CHANGES) {
    assert.equal(one(was(STORE, a, b), HERE), false, `in the store: ${b}`); assert.equal(one(STORE, was(HERE, a, b)), false, `here: ${b}`);
    assert.ok(one(was(STORE, a, b), was(HERE, a, b)), 'on both sides it is one rule again');
  }
  const typed = 'function lgEsc(v: string): string {';
  for (const t of ['function lgEsc(v: unknown): string {', 'function lgEsc(v: string | undefined): string {', 'function lgEsc(v: Loose): string {', 'function lgEsc(v: string = "a"): string {', 'function lgEsc(v?: any): string {',
    'function lgEsc<T>(v: string): string {', 'function lgEsc(v: string): any {', 'function lgEsc(v: string): string | null | undefined {']) assert.equal(one(STORE, was(HERE, typed, t)), false, t);
  assert.equal(one(STORE, was(HERE, 'lgRead(t, deep + 1)', 'lgRead(t, deep + 1)!')), false, 'no sign that says "it is there"');
  assert.equal(one(STORE, was(HERE, 'r = deep > 3 ? {} :', 'r = deep > 3 ? {} as Read :')), false, 'no "as"');
});
test('the store and this part give one answer on every logo', () => {
  type Ask = (src: unknown) => string;
  const store = new Function(`"use strict";\n${rule(STORE, '')}\nreturn lgSrc;`)() as Ask, here = logoCleaner().logoSrc as Ask;
  const said = (f: Ask, v: unknown): string => { try { return JSON.stringify(f(v)); } catch (e) { return 'stops: ' + (e as Error).message; } };
  const url = (t: string): string => 'data:image/svg+xml;base64,' + Buffer.from(t).toString('base64');
  const all = kept('filelook-logo-cleaner'), srcs: unknown[] = [...all['logoSrc']!.map(([given]) => given[0]), ...all['htmlLogo']!.map(([given]) => url(String(given[0])))];
  for (const s of ['<script ', '<g>', '<a "', '<x></x>', '<g/>', '<style>a{b:url(x)}</style>']) srcs.push(url('<svg>' + s.repeat(5000) + '<circle r="2"/></svg>'));
  let drawn = 0;
  for (const v of srcs) { const a = said(here, v); assert.equal(a, said(store, v), String(v).slice(0, 200)); if (a.length > 40) drawn += 1; }
  assert.ok(srcs.length > 50 && drawn > 40, `${srcs.length} logos, ${drawn} of them drawn`);
});
// The page has the rule from here alone: the old script takes the set once and hangs its three names, and holds no reading of its own beside it.
test('the old script takes the rule from this part, and keeps none of its own', () => {
  const old = file('../../../old-studio/templates/filelook.js');
  assert.ok(old.includes('\n  var LOGO = P.cutFilelookLogoCleaner.logoCleaner();\n'));
  assert.ok(old.includes('P.filelook = { keptRules: { "@files": LOGO.filesRule }, htmlLogo: LOGO.htmlLogo, logoSrc: LOGO.logoSrc, kit:'));
  assert.equal(old.split('LOGO').length, 5, 'taken once, and asked for its three names');
  for (const own of ['LG_', 'lgRead', 'lgSrc', 'lgData', 'function htmlLogo', 'function filesRule', 'atob', "the logo's rule: begin"]) assert.ok(!old.includes(own), own);
});
