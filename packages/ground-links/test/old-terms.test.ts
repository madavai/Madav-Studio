// A term that names another source or tab answers as the old Studio's own lines did, letter by letter: each kept question is here because one broken place of the piece is seen by it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { answer, made, type Question, type World } from './handed-terms.ts';

const kept = JSON.parse(fs.readFileSync(new URL('./old/terms.json', import.meta.url), 'utf8')) as { worlds: World[]; questions: Question[] };
const side = made(), rules = [...new Set(kept.questions.map((q) => q[1]))];
// What JSON has no word for stands in a kept question by its name.
const back = (a: any): any => (a && typeof a === 'object' && a.given === 'nothing at all' ? undefined : a);

test('every rule is asked', () => { assert.deepEqual(Object.keys(side.T).filter((k) => typeof side.T[k] === 'function' && k !== 'reads').sort(), rules.sort()); });
for (const rule of rules) test(`${rule}: as before`, () => {
  for (const q of kept.questions) if (q[1] === rule) assert.equal(answer(side, kept.worlds[q[0]]!, rule, q[2].map(back)), q[3], JSON.stringify([q[2], kept.worlds[q[0]]]).slice(0, 600));
});
