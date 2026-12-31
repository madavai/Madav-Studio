// The table itself: the groups and rows as the old register held them, and how they are laid back into a register that is taken in.
// A table this long is held by a print, so that its words do not stand twice. Who adds a row or changes a switch on purpose writes the print anew.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import TABLE from '../src/register-table.json' with { type: 'json' };
import { descriptions, switchboard } from '../src/index.ts';
import type { Raw } from '../src/index.ts';
import { cleanSect, WORDS } from './handed.ts';

const print = (v: unknown): string => createHash('sha256').update(JSON.stringify(v)).digest('hex');
function made(): { S: ReturnType<typeof switchboard>; D: ReturnType<typeof descriptions> } {
  const S = switchboard({ company: () => null, cleanSect });
  return { S, D: descriptions({ words: () => WORDS, core: () => S }) };
}

test('the groups and the rows are the old register\'s, letter by letter and in its order', () => {
  assert.equal(TABLE.core.groups.length, 5);
  assert.equal(TABLE.core.rows.length, 81);
  assert.equal(print(TABLE.core.groups), '23d05298cc7d8e6aafe4262b6c750db719d27240a4a60c1d7a8de9764ff23b39');
  assert.equal(print(TABLE.core.rows), '06fe0db4917f1cb0d26240ac51d6f2220bd503ff7b2ecbfba429f62d205704ec');
});

test('a register that brings no rows is given them before it is cleaned: every group and all rows, cleaned as the old Studio did', () => {
  const { S, D } = made();
  D.take({ caps: [], core: { sects: [{ id: 'own', at: 1 }] } });
  assert.deepEqual(S.rows().map((r) => r.id), TABLE.core.rows.map((r) => r.id));
  assert.equal(print(S.groups()), '23d05298cc7d8e6aafe4262b6c750db719d27240a4a60c1d7a8de9764ff23b39');
  assert.equal(print(S.rows()), '9f1af465c657d06c07362f87d2e602e8dc47d92ff4ce9213bab8ed54a5fe0ae6');
  assert.deepEqual(S.tab?.sects.map((x) => x.id), ['own']);
});

test('rows and groups a register brings itself go before them, and one with no table at all gives none', () => {
  const { S, D } = made();
  D.take({ caps: [], core: { groups: [{ id: 'g', words: { en: 'G' } }], rows: [] } });
  assert.deepEqual([S.groups().length, S.rows().length], [1, 0]);
  for (const raw of [{ caps: [] }, { caps: [], core: null }, { caps: [], core: [] }, null, 'x'] as Raw[]) {
    D.take(raw);
    assert.deepEqual(S.tab, { groups: [], rows: [], sects: [] });
  }
});

test('what is taken in is a copy: a row changed there changes neither the table nor the next one', () => {
  const { S, D } = made(), before = print(TABLE);
  D.take({ caps: [], core: {} });
  S.rows()[0]!.caps.push('block:other');
  S.rows()[0]!.words.en.name = 'Other';
  S.rows().pop();
  assert.equal(print(TABLE), before);
  D.take({ caps: [], core: {} });
  assert.equal(print(S.rows()), '9f1af465c657d06c07362f87d2e602e8dc47d92ff4ce9213bab8ed54a5fe0ae6');
});

test('no name stands twice, every row has its group, and the rail\'s places are 1, 2, 3 ...', () => {
  const rows: Raw[] = TABLE.core.rows, groups = TABLE.core.groups.map((g) => g.id);
  assert.equal(new Set(rows.map((r) => r.id)).size, rows.length);
  for (const r of rows) assert.ok(groups.includes(r.group), r.id);
  assert.deepEqual(rows.filter((r) => r.rail).map((r) => r.rail).sort((a, b) => a - b), rows.filter((r) => r.rail).map((_, i) => i + 1));
});
