// The looks used last, as they stand in a person's browser, letter by letter, and what a store that is full or refused leaves of them.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { looksUsedLast, type LookUsed } from '../src/index.ts';
import { Page } from './handed.ts';

const KEY = 'portal.lately';
const made = (was?: unknown, raw = false): { page: Page; lately: (put?: LookUsed) => LookUsed[]; LOOK: RegExp; text: () => string | undefined } => {
  const page = new Page(); if (was !== undefined) page.stores.small.set(KEY, raw ? String(was) : JSON.stringify(was)); const set = looksUsedLast({ small: page.small }); return { page, ...set, text: () => page.stores.small.get(KEY) };
};

test('what is kept: pairs of a look and its value, the newest first, under portal.lately', () => {
  const now = made(); assert.deepEqual(now.lately(), []); assert.deepEqual(now.page.log, ['small get portal.lately'], 'a look at the list writes nothing');
  now.lately(['f.b', 1]); now.lately(['f.fill', 'acc']); assert.equal(now.text(), '[["f.fill","acc"],["f.b",1]]'); assert.deepEqual(made('[["f.fill","acc"],["f.b",1]]', true).lately(), [['f.fill', 'acc'], ['f.b', 1]]);
});
test('which names are looks: each of them, and nothing near them', () => {
  const YES = ['f.b', 'f.i', 'f.u', 'f.s', 'f.al', 'f.an', 'f.font', 'f.pt', 'f.wrap', 'f.ind', 'f.fill', 'f.c', 'f.hl', 'f.fw', 'f.case', 'f.dir', 'f.list', 'f.lh', 'nf.k', 'nf.p', 'nf.d', 'nf.cur', 'nf.th', 'nf.ng', 'cv.k', 'cs', 'bd'], { LOOK } = made();
  for (const k of YES) { assert.ok(LOOK.test(k), k); assert.deepEqual(made([[k, 1]]).lately(), [[k, 1]], k); } for (const k of YES) for (const no of [`x${k}`, `${k}x`, k.replace('.', '-'), k.toUpperCase()]) if (!YES.includes(no)) { assert.ok(!LOOK.test(no), no); assert.deepEqual(made([[no, 1]]).lately(), [], no); }
});
test('what is no look, or no value, is dropped as the list is read', () => {
  const eighty = 'x'.repeat(80); assert.deepEqual(made([['f.b', 1], ['f.b'], ['f.b', 1, 2], 'cs', null, ['cs', null], ['cs', true], ['cs', { a: 1 }], ['cs', eighty], ['cs', `${eighty}x`], ['bd', ''], ['nf.d', 0]]).lately(), [['f.b', 1], ['cs', eighty], ['bd', ''], ['nf.d', 0]]);
  for (const odd of ['', '{', 'null', '{"a":1}', '3', '"cs"']) assert.deepEqual(made(odd, true).lately(), [], odd); const at = made(); assert.deepEqual(at.lately(['f.pt', NaN]), [['f.pt', NaN]]); assert.deepEqual(at.lately(), [], 'a figure that is none is gone once it is read again');
});
test('the same choice again goes to the front; another value of a figure takes the place of the one before', () => {
  assert.deepEqual(made([['f.b', 1], ['f.c', 'tx'], ['f.c', 'b2']]).lately(['f.c', 'b2']), [['f.c', 'b2'], ['f.b', 1], ['f.c', 'tx']]); assert.deepEqual(made([['f.c', 'tx']]).lately(['f.c', 'b2']), [['f.c', 'b2'], ['f.c', 'tx']]);
  for (const k of ['f.pt', 'f.ind', 'f.lh', 'nf.d']) assert.deepEqual(made([[k, 1], ['f.b', 1], [k, 2]]).lately([k, 3]), [[k, 3], ['f.b', 1]], k);
});
test('twenty-four are kept, and past them the newest of each kind', () => {
  const list: LookUsed[] = Array.from({ length: 23 }, (_, i) => ['f.c', `c${i}`]); assert.equal(made([...list, ['f.c', 'last']]).lately(['f.hl', 'x']).length, 24, 'the twenty-fifth of a kind that stands before is gone');
  assert.deepEqual(made([...list, ['cs', 'a'], ['cs', 'b'], ['bd', 'c']]).lately(['f.hl', 'x']).slice(23), [['f.c', 'c22'], ['cs', 'a'], ['bd', 'c']]); assert.equal(made([...list, ['f.hl', 'old']]).lately(['f.hl', 'x']).length, 24, 'nor one of the kind chosen now'); const now = made(list); now.lately(['f.hl', 'x']); assert.equal(JSON.parse(now.text()!).length, 24); assert.equal(now.lately(['cs', 'a']).length, 24);
});
test('a store that is full, or refused, loses nothing of what was chosen now, and stops nothing', () => {
  const full = made([['f.b', 1]]); full.page.mode = 'full'; assert.deepEqual(full.lately(['cs', 'a']), [['cs', 'a'], ['f.b', 1]]); assert.equal(full.text(), '[["f.b",1]]', 'what was kept stays as it was');
  const shut = made([['f.b', 1]]); shut.page.mode = 'refused'; assert.deepEqual(shut.lately(), []); assert.deepEqual(shut.lately(['cs', 'a']), [['cs', 'a']]); assert.deepEqual(shut.page.log, ['small refused', 'small refused', 'small refused']); shut.page.mode = ''; assert.deepEqual(shut.lately(), [['f.b', 1]], 'asked anew each time');
});
