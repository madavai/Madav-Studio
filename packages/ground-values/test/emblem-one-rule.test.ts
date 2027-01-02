// The emblem's rule stands twice: here, for the page, and in the store at the web address, which takes its file as it lies. The two are one rule: the same text, letter for letter,
// once the types are off, and the same answer on every drawing. So nothing comes in by one door that the other keeps out.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { drawingsCleaner } from '../src/index.ts';
import { kept, written } from './old-answers.ts';

const file = (path: string): string => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const STORE = file('../../../old-studio/functions/api/store.js'), HERE = file('../src/brand-cleaner-drawings.ts');
// The type notes of the rule, by their names alone. One that is not named here stays in the text, and the two are then not the same.
const TYPES = /\??: (?:string|number|Raw|Names|Marks|Tag|Rule|Attr)(?:\[\])?(?: \| null)?(?= = |[,;)]| \{)/g;
// What stands between the two marks; the first mark's own line, which says where the other one is, left out.
function rule(text: string, pad: string): string {
  const a = text.indexOf("// ---- the emblem's rule: begin"), b = text.indexOf("// ---- the emblem's rule: end ----");
  assert.ok(a >= 0 && b > a, 'both marks are there');
  return text.slice(a, b).split('\n').slice(1).map((l) => (l.startsWith(pad) ? l.slice(pad.length) : l)).join('\n');
}
const one = (store: string, here: string): boolean => rule(store, '') === rule(here, '  ').replace(TYPES, '');

test('the rule is one text in the store and here, letter for letter, but for the types', () => {
  assert.ok(rule(STORE, '').length > 7000);
  assert.equal(rule(HERE, '  ').replace(TYPES, ''), rule(STORE, ''));
  assert.equal(rule(STORE, '').replace(TYPES, ''), rule(STORE, ''), 'nothing of the rule itself looks like a type');
});
test('the comparison sees a letter more or less on either side, and a type it does not know', () => {
  const was = (text: string, a: string, b: string): string => {      // `a` in the rule changed to `b`, wherever else in the file it stands too
    const i = text.indexOf("// ---- the emblem's rule: begin"), j = text.indexOf("// ---- the emblem's rule: end ----"), part = text.slice(i, j);
    assert.equal(part.split(a).length, 2, a); return text.slice(0, i) + part.replace(a, () => b) + text.slice(j);
  };
  assert.ok(one(STORE, HERE));
  for (const [a, b] of [['feDropShadow', 'feDropShadow script'], ['EM_DEEP = 40', 'EM_DEEP = 41'], ['/^#[\\w.-]+$/', '/^#?[\\w.-]+$/'], ['if (!EL[ln] || ', 'if ('], ['attrs.length < 200', 'attrs.length <= 200']] as const) {
    assert.equal(one(was(STORE, a, b), HERE), false, `in the store: ${b}`); assert.equal(one(STORE, was(HERE, a, b)), false, `here: ${b}`);
    assert.ok(one(was(STORE, a, b), was(HERE, a, b)), 'on both sides it is one rule again');
  }
  for (const t of ['emId(id: unknown)', 'emId(id: string | undefined)', 'emId(id: Loose)', 'emId(id: string = "a")', 'emId(id?: any)', 'emId<T>(id: string)']) assert.equal(one(STORE, was(HERE, 'emId(id: string)', t)), false, t);
});
test('the store and this part give one answer on every drawing', () => {
  const store = new Function(`"use strict";\n${rule(STORE, '')}\nreturn emClean;`)() as (svg: unknown) => string, here = drawingsCleaner().clean;
  const said = (f: (svg: unknown) => string, v: unknown): string => { try { return JSON.stringify(written(f(v))); } catch (e) { return 'stops: ' + (e as Error).message; } };
  const svgs: unknown[] = kept('brand-cleaner-drawings')['clean']!.map(([given]) => given[0]);
  for (const s of ['<script ', '<g>', '<a "', '<x></x>', '<g/>']) svgs.push('<svg>' + s.repeat(25000) + '<circle r="2"/></svg>');
  for (const v of svgs) assert.equal(said(here, v), said(store, v), String(v).slice(0, 200));
  assert.ok(svgs.length > 140);
});
