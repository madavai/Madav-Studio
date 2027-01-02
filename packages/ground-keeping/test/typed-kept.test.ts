// What is typed and not saved is kept as it was by the old lines: what is asked of the store, in which order, at which turn of the chain of answers, and what is said of it.
// `old/typed-left-database.json` was written by the old file (`old-studio/templates/unsaved.js` before step 53). An answer that differs is somebody's last words lost.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { unsavedKept } from '../src/index.ts';
import { askOf, story, told, type Act } from './handed-typing.ts';

const OLD = JSON.parse(fs.readFileSync(new URL('old/typed-left-database.json', import.meta.url), 'utf8')).typed as Record<string, string[]>;
const tell = (acts: Act[], seed = 1): Promise<string[]> => told({ seed, acts }, (page) => unsavedKept(askOf(page)));
const puts = (log: string[]): string[] => log.filter((l) => / (put|drop|aside) /.test(l)), all = 'mhf';

test('each kept story is told as the old lines told it, every asking at its turn', async () => {
  const n = Object.keys(OLD); assert.equal(n.length, 15); for (const k of n) assert.deepEqual(await told(story(Number(k)), (page) => unsavedKept(askOf(page))), OLD[k], `story ${k}`);
});
test('nothing is asked as it is made', () => { const no = (): never => { throw new Error('It is asked.'); }; assert.deepEqual(Object.keys(unsavedKept({ store: no, later: no, forget: no, written: no, chance: no, at: no, today: no, day: no })), ['keeper', 'leaving', 'left', 'since']); });
test('a page that goes away in the middle of typing writes the last words at once: one asking, in the same turn, nothing waited for', async () => {
  const log = await tell([['open', 'a', '1', all], ['type', 0, 'Li'], ['wait', 499], ['type', 0, 'Lille'], ['left', true]]), w = puts(log);
  assert.equal(w.length, 1, 'the half second was not over, so nothing was written before'); assert.match(w[0]!, /^@\d+\.0 put a \{"when":"2026-03-03T12:00:00\.499Z","base":"1","by":"\w+"\} 0 \["Li","Lille"\] true "\(nothing\)"$/);
  assert.deepEqual(log.slice(log.findIndex((l) => / > type 0 Lille| > type \[0,"Lille"\]/.test(l)) + 1).map((l) => l.replace(/^@\d+\./, '').replace(/ put .*/, ' put').replace(/ t\d+$/, '')), ['0 forget', '0 store', '0 held 0', '0 take 0 0 0', '0 head 0', '0 put', '0 > left [true] "(nothing)"'], 'the timer, the store, whether it may, what came, its name, the writing: in this order, all in turn 0');
});
test('what was sent and not confirmed yet goes along as the page goes away, and a confirmed part never twice', async () => {
  const late = puts(await tell([['mood', 'never'], ['open', 'a', '1', all], ['type', 0, 'one'], ['wait', 500], ['word', 0, 'two'], ['left', true]])); assert.match(late[1]!, / 0 \["one","two"\] true/, 'the store had not said it is in: both');
  const sure = puts(await tell([['mood', 'good'], ['open', 'a', '1', all], ['type', 0, 'one'], ['wait', 500], ['word', 0, 'two'], ['left', true]])); assert.match(sure[1]!, / 1 \["two"\] true/, 'it was in: the last words alone, after the first part');
});
test('while the store is still asked what was kept, what is typed goes after it, whatever that is', async () => {
  const w = puts(await tell([['mood', 'never'], ['open', 'a', '1', all], ['back', 0, true], ['type', 0, 'new'], ['left', true]])); assert.equal(w.length, 1); assert.match(w[0]!, / -1 \["new"\] true "\(nothing\)"$/);
});
test('all of it undone: what was kept goes, also as the page goes away', async () => {
  for (const going of [true, false]) assert.match(puts(await tell([['open', 'a', '1', all], ['type', 0, 'one'], ['wait', 500], ['undo', 0, 1], ['left', going]]))[1]!, / drop a$/);
});
test('another window wrote there meanwhile: all of this one\'s is written, never its parts after the other\'s', async () => {
  const w = puts(await tell([['open', 'a', '1', all], ['type', 0, 'one'], ['wait', 500], ['word', 0, 'two'], ['no', 'put', true], ['now', 0], ['no', 'put', false], ['wait', 600]])); assert.match(w[1]!, / 1 \["two"\] false/); assert.match(w[2]!, / 0 \["one","two"\] false/);
});
test('no room: said once, and a name alone that could not be written is written again', async () => {
  const log = await tell([['mood', 'bad'], ['open', 'a', '1', all], ['bar', 0, 1], ['now', 0], ['now', 0], ['mood', 'good'], ['now', 0]]); assert.equal(puts(log).length, 3); assert.deepEqual(log.filter((l) => / full 0/.test(l)).map((l) => l.replace(/^\S+ /, '')), ['full 0 true', 'full 0 false']);
});
test('let go while what was kept is done again: it ends with nothing, and nothing is written', async () => {
  const log = await tell([['kept', 'a', { head: { base: '1', by: 'x' }, parts: [['k']] }], ['open', 'a', '1', all], ['slow', 0, 2], ['back', 0, true], ['over', 0, false], ['wait', 0], ['wait', 600]], 7); assert.ok(log.some((l) => /redo 0/.test(l))); assert.match(log.find((l) => / came 0 /.test(l))!, / came 0 $/); assert.deepEqual(puts(log), []);
});
test('what was kept and could not be marked as this window\'s is written whole', async () => {
  const w = puts(await tell([['kept', 'a', { head: { base: '1', by: 'x', lost: 1, name: 'N' }, parts: [['k'], ['l']] }], ['open', 'a', '1', all], ['no', 'put', true], ['back', 0, true], ['no', 'put', false], ['wait', 600]], 7));
  assert.match(w[0]!, /put a \{"base":"1","by":"\w+","lost":"\(nothing\)","name":"N"\} 2 \[\] false x$/, 'the head as it was, this window\'s now, and whose it was till then');
});
test('what was kept and could not be marked for want of room is written whole as there is room again', async () => {
  const w = puts(await tell([['kept', 'a', { head: { base: '1', by: 'x' }, parts: [['k'], ['l']] }], ['open', 'a', '1', all], ['slow', 0, 1], ['back', 0, true], ['mood', 'bad'], ['wait', 0], ['mood', 'good'], ['wait', 600]], 7)); assert.match(w[0]!, / 2 \[\] false x$/); assert.match(w[1]!, / 0 \["k","l"\] false "\(nothing\)"$/);
});
test('whoever listens is told after the keepers wrote, one that stops holds up nobody, and one that left is not told', async () => {
  const log = await tell([['open', 'a', '1', all], ['ear', 0, true], ['ear', 1, false], ['ear', 2, false], ['word', 0, 'w'], ['deaf', 1], ['left', true]]), at = (r: RegExp): number => log.findIndex((l) => r.test(l));
  assert.ok(at(/ put a/) > 0 && at(/ put a/) < at(/ ear 0 true/) && at(/ ear 0 true/) < at(/ ear 2 true/)); assert.equal(at(/ ear 1 true/), -1);
});
test('from when it is, in words: two figures each, another day with its day', async () => {
  const words = (await tell([['since', '2026-03-03T10:10:00Z'], ['since', '2026-03-03T09:09:59Z'], ['since', '2026-03-02T12:00:00Z'], ['since', '2025-03-03T12:00:00Z'], ['since', '2026-04-03T12:00:00Z'], ['since', 'x']])).map((l) => l.replace(/^.*\] /, ''));
  assert.deepEqual(words, ['10:10', '09:09', 'the day 2026-03-02, 12:00', 'the day 2025-03-03, 12:00', 'the day 2026-04-03, 12:00', 'the day x, NaN:NaN']);
});
test('brought back, and the page goes away before the store has said whose the words are now: the last words go with whose they were, or the store takes them for another window\'s', async () => {
  const w = puts(await tell([['kept', 'a', { head: { base: '1', by: 'x' }, parts: [['k'], ['l']] }], ['open', 'a', '1', all], ['slow', 0, 1], ['back', 0, true], ['mood', 'never'], ['wait', 0], ['word', 0, 'n'], ['left', true]], 7));
  assert.equal(w.length, 2); assert.match(w[0]!, / 2 \[\] false x$/); assert.match(w[1]!, / 2 \["n"\] true x$/);
});
