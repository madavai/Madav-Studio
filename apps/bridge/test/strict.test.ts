// Every made script is strict, as the old scripts are: a write to what may not be written stops with an error and is never passed over without a word.
// It is strict inside its own function alone: one script of the page holds several files, and the old ones beside it stay as they are.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const OLD = fileURLToPath(new URL('../../../old-studio/templates/', import.meta.url));
const made = (fs.readdirSync(OLD, { recursive: true }) as string[]).filter((f) => f.endsWith('.js'))
  .map((f) => ({ file: f, text: fs.readFileSync(path.join(OLD, f), 'utf8') })).filter((f) => f.text.startsWith('// Made by tools/bridge.mjs'));

// Is it strict? A function called plainly has no `this` there, and the page's own elsewhere.
const ASKED = '(function () { return this === undefined; })()';
// The script on a page that has the homes its names hang under, with the question asked at the end of its own function, and again after it.
function strictness(text: string): { inside: unknown; after: unknown } {
  const page = vm.createContext({});
  const names = JSON.parse(/"carried": (\[[^\]]*\])/.exec(text)![1]!) as string[];
  vm.runInContext(`globalThis.PORTAL = {}; for (const n of ${JSON.stringify(names)}) { let at = PORTAL; for (const s of n.split('.').slice(0, -1)) at = at[s] = at[s] || {}; }`, page);
  const end = text.lastIndexOf('})();');
  vm.runInContext(`${text.slice(0, end)}globalThis.inside = ${ASKED};\n${text.slice(end)}globalThis.after = ${ASKED};\n`, page);
  return { inside: vm.runInContext('inside', page), after: vm.runInContext('after', page) };
}

test('there are made scripts to look at, and a script that is not strict is seen', () => {
  assert.ok(made.length > 0);
  for (const { file, text } of made) {
    const loose = text.replace('  "use strict";\n', '');
    assert.notEqual(loose, text, `${file} says that it is strict`);
    assert.deepEqual(strictness(loose), { inside: false, after: false }, file);
    assert.deepEqual(strictness(`"use strict";\n${loose}`), { inside: true, after: true }, `${file}: said outside its function, it would reach the script beside it`);
  }
});

for (const { file, text } of made) {
  test(`${file} is strict, and nothing beside it becomes strict`, () => {
    assert.deepEqual(strictness(text), { inside: true, after: false });
  });
}

// The two places where the old lines stopped with an error, and the made script went on while it was not strict (step 302). They were found by asking
// the old lines and the made scripts more than 350,000 questions; every other answer was the same.
const hung = (file: string): Record<string, (...given: unknown[]) => unknown> => {
  const page = vm.createContext({});
  vm.runInContext(made.find((f) => f.file === file)!.text, page);
  return Object.values(vm.runInContext('PORTAL', page) as object)[0] as Record<string, (...given: unknown[]) => unknown>;
};
const stops = { name: 'TypeError', message: /^Cannot create property/ };

test('the next grouping of what is no description of a chart (a text, a figure) stops with an error again', () => {
  const { level } = hung('dive-grouping-comes-next.js');
  for (const none of ['a text', '', 5, true]) assert.throws(() => level!(none, 'region', []), stops);
  assert.equal((level!({ form: 'pie' }, 'region', []) as { d: { form: string } }).d.form, 'pie', 'and a description is answered');
});

test('a word of trade the build has as a bare word, given in French or Spanish alone, stops with an error again', () => {
  const { terms } = hung('brand-names-words-colours.js');
  assert.throws(() => terms!({ coe: { fr: 'centre' } }, { coe: 'CoE' }), stops);
  assert.throws(() => terms!({ coe: { es: 'centro' } }, { coe: 'CoE' }), stops);
  assert.equal(JSON.stringify(terms!({ coe: { fr: 'centre' } }, { coe: { one: 'CoE', many: 'CoEs' } })), '{"coe":{"one":"CoE","many":"CoEs","fr":{"one":"centre","many":"centres"}}}', 'and a word with its plural is answered');
});
