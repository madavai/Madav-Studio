// The carrying itself: what a moved part offers hangs on the old shared name, and only what existed.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { carry } from '../src/index.ts';

const add = (a: number, b: number): number => a + b;
const list = (carried: string[], dropped: string[] = [], where: string[] = []) => ({ from: 'carried/sums.ts', carried, dropped, where });

test('an old script finds a moved function under the name it had', () => {
  const shared: Record<string, unknown> = { views: {} };
  carry(shared, { sums: { add } }, list(['sums']));
  assert.equal((shared.sums as { add: typeof add }).add(2, 3), 5);
  assert.deepEqual(Object.keys(shared), ['views', 'sums']);
});

test('a name under another name hangs where it hung, and its home must stand first', () => {
  const shared: Record<string, unknown> = { shell: { lang: 'en' } };
  carry(shared, { 'shell.add': add }, list(['shell.add']));
  assert.equal((shared.shell as { add: typeof add }).add(1, 1), 2);
  assert.throws(() => carry({}, { 'shell.add': add }, list(['shell.add'])), /"shell.add" cannot be hung, because "shell" is not there yet/);
});

test('both a name and what hangs under it: the name first, whatever the order they are written in', () => {
  const shared: Record<string, unknown> = {};
  carry(shared, { 'sums.add': add, sums: {} }, list(['sums.add', 'sums']));
  assert.equal((shared.sums as { add: typeof add }).add(4, 4), 8);
});

test('a name that is not on the list is refused, and the sentence names it', () => {
  const shared: Record<string, unknown> = {};
  assert.throws(() => carry(shared, { sums: { add }, brandNew: add }, list(['sums'])), /"brandNew" is not on the list of what existed/);
  assert.deepEqual(shared, {}, 'and nothing was hung');
});

test('a name an old script still asks for, and the moved part does not offer: refused, and the sentence names it', () => {
  assert.throws(() => carry({}, { sums: { add } }, list(['sums', 'half'])), /"half" is still asked for by an old script, and the moved part does not offer it/);
});

test('a name nobody asks for any more is on the list and is no longer hung', () => {
  const shared: Record<string, unknown> = {};
  carry(shared, { sums: { add }, spare: add }, list(['sums'], ['spare']));
  assert.deepEqual(Object.keys(shared), ['sums']);
});

test('what a home already holds under the name is written over, as the old script did: a place kept by null, and a working default', () => {
  const kept: Record<string, unknown> = { history: { moved: null } };
  carry(kept, { 'history.moved': add }, list(['history.moved'], [], ['history.moved']));
  assert.equal((kept.history as { moved: typeof add }).moved(1, 2), 3);
  const byDefault: Record<string, unknown> = { bringin: { seam: { folder: { offer: () => 'the default' } } } };
  carry(byDefault, { 'bringin.seam.folder': { offer: () => 'the folder' } }, list(['bringin.seam.folder']));
  assert.equal((byDefault.bringin as { seam: { folder: { offer: () => string } } }).seam.folder.offer(), 'the folder');
});

test('without the shared name there is nothing to hang on', () => {
  assert.throws(() => carry(undefined, { sums: { add } }, list(['sums'])), /the old shared name is not there/);
});

test('a name its old script hung only where its home stood is hung the same way: there where the home is, silently absent where it is not', () => {
  const add1 = (a: number, b: number): number => a + b;
  const withHome: Record<string, unknown> = { history: {} };
  carry(withHome, { said: add1, 'history.moved': add1 }, list(['said', 'history.moved'], [], ['history.moved']));
  assert.deepEqual(Object.keys(withHome.history as object), ['moved']);
  const without: Record<string, unknown> = {};
  carry(without, { said: add1, 'history.moved': add1 }, list(['said', 'history.moved'], [], ['history.moved']));
  assert.deepEqual(Object.keys(without), ['said'], 'the home is not made up, and nothing is thrown');
  assert.throws(() => carry({}, { said: add1, 'history.moved': add1 }, list(['said', 'history.moved'])), /"history.moved" cannot be hung/, 'a name that was hung without that condition still fails loudly');
});
