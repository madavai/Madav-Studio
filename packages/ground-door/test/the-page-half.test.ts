// The trail as the page writes it, by the very lines of shell/shared.js: what this part says and what the old lines keep doing round it. Each story is told with the lines as they stood and as they stand.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { type Act, made, NOW, OLD, type Story, tell } from './the-page-half.ts';

type Raw = any;
const both = (s: Story): string[] => { const was = tell(OLD, s), now = tell(NOW, s); assert.deepEqual(now, was); return now; };
// what stands at the end: the lines, and those that wait to be sent
const end = (log: string[]): Raw[] => JSON.parse(/^stands (.*) unsent /.exec(log.filter((l) => l.startsWith('stands ')).pop()!)![1]!);
const run = (acts: Act[], more: Partial<Story> = {}): { log: string[]; end: Raw[] } => { const log = both({ acts, ...more }); return { log, end: end(log) }; };
const line = (n: number): Raw => ({ at: new Date(Date.UTC(2027, 0, 1, 0, 0, n)).toISOString(), what: `Change ${n}`, page: 'home', who: '' });
const part = (log: string[], act: string): string[] => { const i = log.findIndex((l) => l.startsWith(`- ["${act}"`)); return log.slice(i + 1, log.findIndex((l, k) => k > i && l.startsWith('stands '))); };

test('a change is written: the four names of a line and its mark, in that order, under `portal.trail`', () => {
  const r = run([['who', 'a@example.com'], ['write', 'Slide changed: Slide 2', 'slide-walksl01']]);
  assert.equal(JSON.stringify(r.end), '[{"at":"2027-01-02T09:00:00.000Z","what":"Slide changed: Slide 2","page":"slide-walksl01","who":"a@example.com","id":"t1cou5c71q"}]');
  assert.deepEqual(part(r.log, 'write'), ['FILE', 'HOSTED', 'clock', 'who', 'unsent', 'unsent', 'unsent', 'unsent', 'small store', `keep portal.trail ${JSON.stringify(r.end)}`, 'soon', 'gives undefined']);
  assert.match(r.log.at(-1)!, /the same 0$/, 'what waits to be sent is the very line that stands');
});
test('the same change twice within a minute is one line; after it, on another page or in other words it is two', () => {
  const w: Act = ['write', 'A change', 'home'];
  assert.equal(run([w, ['wait', 59999], w]).end.length, 1); assert.equal(run([w, ['wait', 60000], w]).end.length, 2); assert.equal(run([w, ['write', 'A change', 'slide-1']]).end.length, 2); assert.equal(run([w, ['write', 'Another', 'home'], w]).end.length, 3);
  const again = run([['who', 'x'], w, ['at', '#a'], w]).log, last = again.lastIndexOf('- ["write","A change","home"]'); assert.deepEqual(again.slice(last + 1, -1), ['FILE', 'HOSTED', 'clock', 'gives undefined'], 'the second keeps nothing and sends nothing');
});
test('a text of more than 160 letters is cut; an empty one writes nothing, and the page is read before that', () => {
  const r = run([['write', 'x'.repeat(161), 'home'], ['write', 'x'.repeat(200), 'home']]); assert.equal(r.end.length, 1); assert.equal(r.end[0].what.length, 160);
  for (const t of ['', null, undefined, 0]) { const e = run([['write', t]]); assert.equal(e.end.length, 0); assert.deepEqual(part(e.log, 'write'), ['FILE', 'HOSTED', 'hash', 'clock', 'gives undefined']); }
});
test('the 201st line: the oldest goes, and so it does of those that wait to be sent', () => {
  const acts: Act[] = []; for (let i = 0; i < 201; i++) acts.push(['write', `Change ${i}`, 'home']); const r = run(acts);
  assert.equal(r.end.length, 200); assert.equal(r.end[0].what, 'Change 200'); assert.equal(r.end[199].what, 'Change 1'); assert.equal(JSON.parse(/unsent (.*) the same/.exec(r.log.at(-1)!)![1]!).length, 200);
  assert.equal(run([['write', 'New', 'home']], { kept: JSON.stringify(Array.from({ length: 200 }, (_, i) => line(i))) }).end.length, 200);
});
test('nothing in a downloaded file; at a host nothing without words', () => {
  assert.deepEqual(part(run([['write', 'A change', 'home']], { file: true }).log, 'write'), ['FILE', 'gives undefined']);
  assert.deepEqual(part(run([['write', '']], { hosted: true }).log, 'write'), ['FILE', 'HOSTED', 'gives undefined']); assert.equal(run([['write', 'A change', 'home']], { hosted: true }).end.length, 1);
});
test('what was kept is read as it lies: no list is an empty trail, a line without what or when is left out, one that stands twice stands twice', () => {
  for (const kept of [null, '', '{broken', 'null', '5', '"text"', '{"at":"x","what":"y"}']) assert.deepEqual(run([], { kept }).end, [], String(kept));
  const r = run([], { kept: JSON.stringify([line(1), { at: 'x' }, { what: 'x' }, null, line(2), line(1)]) }); assert.deepEqual(r.end.map((t) => t.what), ['Change 1', 'Change 2', 'Change 1']); assert.equal(r.end[0].id, r.end[2].id);
  assert.equal(run([], { kept: JSON.stringify(Array.from({ length: 240 }, (_, i) => line(i))) }).end.length, 200);
});
test('a small store that refuses is passed over, as it is read and as it is written, and the store everyone shares is asked all the same', () => {
  for (const small of ['no name', 'no read', 'full'] as const) { const r = run([['write', 'A change', 'home'], ['clear', 0]], { small, kept: JSON.stringify([line(1)]) }), w = part(r.log, 'write'); assert.ok(w.includes('soon') && w.indexOf('soon') > w.indexOf('small store'), small); assert.equal(r.end.length, small === 'full' ? 1 : 0); }
});
test('two tabs: what the other keeps is taken, each line once, the newest first; the way is said as the script loads, after what was kept is read', () => {
  const r = run([['write', 'Here', 'home'], ['tab reads'], ['tab', [line(1), line(3), line(1), { at: 'x' }, line(2)]]]); assert.deepEqual(r.end.map((t) => t.what), ['Change 3', 'Change 2', 'Change 1']);
  assert.deepEqual(r.log.slice(0, 3), ['small store', 'read portal.trail', 'tabs: portal.trail ["whole","now","clean","take"] true']); assert.deepEqual(run([['tab', null]], { kept: JSON.stringify([line(1)]) }).end, []);
});
test('a line cleared by hand goes, with its twin, and what waits to be sent loses the very line alone; where the trail is shared nothing is cleared', () => {
  const two = JSON.stringify([line(1), line(2), line(1)]); assert.deepEqual(run([['clear', 2]], { kept: two }).end.map((t) => t.what), ['Change 2']);
  assert.match(run([['write', 'Here', 'home'], ['clear', 0]]).log.at(-1)!, /^stands \[\] unsent \[\]/); assert.match(run([['write', 'Here', 'home'], ['clear other']]).log.at(-1)!, /^stands \[\] unsent \[\{/, 'another object with the same mark waits on');
  const shared = run([['store on', true], ['clear', 0]], { kept: two }); assert.equal(shared.end.length, 3); assert.deepEqual(part(shared.log, 'clear'), ['shared']);
});
test('before the store everyone shares is there, nothing waits for it', () => { assert.equal(run([['write', 'Here', 'home'], ['clear', 0]], { unsent: false }).end.length, 0); });
test('made-up stories, 1,500 of them, asking by asking', () => { for (let i = 0; i < 1500; i++) both(made(i)); });
