// The one table and its switches: every answer the old Studio gave, and the few rules said in words.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { switchboard } from '../src/index.ts';
import type { Raw } from '../src/index.ts';
import { answer, cleanSect, read, write } from './handed.ts';

const kept: Raw[] = read(fs.readFileSync(new URL('./old/core.json', import.meta.url), 'utf8'));
for (const f of [...new Set(kept.map((x) => x.q.f))]) {
  test(`${f} answers as the old Studio did`, () => {
    for (const x of kept.filter((k) => k.q.f === f)) assert.equal(write(answer('core', x.q)), write(x.was), write(x.q));
  });
}

const words = (name: string) => ({ en: { name }, fr: { name }, es: { name } });
const TABLE = { groups: [{ id: 'g', words: { en: 'G' } }], rows: [
  { id: 'text', group: 'g', words: words('Text'), slides: 'on', dashboards: 'on', tool: 'text', rail: 1, at: ['slide'] },
  { id: 'head', group: 'g', words: words('Head'), slides: 'on', dashboards: 'on', offAt: ['slides'] },
  { id: 'later', group: 'g', words: words('Later'), slides: 'later:X1', dashboards: 'none' } ] };

test('before a table is taken in, no capability stands anywhere, and the rail is empty', () => {
  const S = switchboard({ company: () => null, cleanSect });
  assert.equal(S.tab, null);
  assert.equal(S.allowed('text', 'slides'), false);
  assert.deepEqual(S.rail('slide'), []);
  assert.deepEqual(S.rows(), []);
});

test('the switches in use are asked of the company each time, never remembered', () => {
  let company: Raw = null;
  const S = switchboard({ company: () => company, cleanSect });
  S.take(TABLE);
  assert.equal(S.allowed('text', 'slides'), true);
  company = { admin: { text: ['slides'] } };
  assert.equal(S.allowed('text', 'slides'), false);
  assert.equal(S.allowed('text', 'dashboards'), true);
  assert.deepEqual(S.rail('slide'), [{ id: 'text', k: 'text', on: false }]);
  company = { admin: {} };
  assert.equal(S.allowed('text', 'slides'), true);
});

test('a switch that starts off is switched on by being named, and what stands nowhere is never on', () => {
  const S = switchboard({ company: () => null, cleanSect });
  S.take(TABLE);
  assert.equal(S.allowed('head', 'slides'), false);
  assert.equal(S.allowed('head', 'slides', S.set({}, 'head', 'slides', true)), true);
  assert.equal(S.allowed('head', 'dashboards'), true);
  assert.equal(S.allowed('later', 'slides'), false);
  assert.deepEqual(S.state('later', 'slides'), { is: 'later', step: 'X1' });
});

test('the table is held in what was made: another one knows nothing of it, and a table laid there is the one asked', () => {
  const A = switchboard({ company: () => null, cleanSect });
  const B = switchboard({ company: () => null, cleanSect });
  assert.equal(A.take(TABLE), A.tab);
  assert.equal(B.tab, null);
  B.tab = A.tab;
  assert.equal(B.allowed('text', 'slides'), true);
  B.tab = null;
  assert.equal(B.allowed('text', 'slides'), false);
});

test('a row that was added to the table as it lies there is found', () => {
  const S = switchboard({ company: () => null, cleanSect });
  const table = S.take(TABLE);
  assert.equal(S.row('new'), null);
  table.rows.push({ ...table.rows[0]!, id: 'new' });
  assert.equal(S.row('new')?.id, 'new');
  assert.equal(S.allowed('new', 'slide'), true);
});
