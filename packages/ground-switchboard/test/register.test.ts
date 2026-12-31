// What every capability says of itself: every answer the old Studio gave, and how a register is taken in.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { descriptions } from '../src/index.ts';
import type { Raw } from '../src/index.ts';
import { answer, read, WORDS, write } from './handed.ts';

const kept: Raw[] = read(fs.readFileSync(new URL('./old/register.json', import.meta.url), 'utf8'));
for (const f of [...new Set(kept.map((x) => x.q.f))]) {
  test(`${f} answers as the old Studio did`, () => {
    for (const x of kept.filter((k) => k.q.f === f)) assert.equal(write(answer('register', x.q)), write(x.was), write(x.q));
  });
}

test('the switchboard is asked for as a register is taken in, and may be absent', () => {
  let core: Raw;
  const taken: Raw[] = [];
  const D = descriptions({ words: () => WORDS, core: () => core });
  assert.equal(D.reg, null);
  assert.equal(D.take({ caps: [], core: { rows: [] } }), D.reg);
  core = { take: (raw: Raw) => { taken.push([raw, D.reg]); } };
  D.take({ caps: [], core: { rows: [1] } });
  D.take(null);
  D.take({ caps: [] });
  assert.deepEqual(taken.map((x) => x[0]?.rows ?? x[0]), [[1], null, undefined]);
  assert.ok(taken[0][1], 'the register is held before the switchboard is handed its table');
  assert.equal(D.words('x'), null);
});

test('what a register brings of its own goes before the words handed in', () => {
  const D = descriptions({ words: () => WORDS, core: () => null });
  assert.equal(D.take({ caps: [] }).frames.en['mo'], 'A frame of its own');
  const reg = D.take({ caps: [], frames: { en: { mo: 'Mine' } } });
  assert.equal(reg.frames.en['mo'], 'Mine');
  assert.equal(reg.frames.en['sep'], '');
  assert.deepEqual(Object.keys(reg.data), ['figure']);
});
