// The edges of what is kept, each at the limit and one past it; the months a saved copy is told by; and the texts of a copy.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ownIcons, type OwnIcon } from '../src/index.ts';
import { Page, pieces } from './handed.ts';

const page = new Page(), icons = ownIcons({ small: page.small, longest: 48, again: () => {} }), shape = (t: string, more: unknown[] = []): unknown => ({ n: 'u-a', s: [[0, t], ...more] }), line = (n: number): string => 'M'.padEnd(n, '1'), lines = (v: unknown): number | null => icons.clean(v)?.s?.length ?? null;
test('an icon: 48 letters a name, 60 a word, 300,000 a picture', () => {
  assert.ok(icons.clean({ n: `u-${'a'.repeat(46)}`, s: [[0, 'M1']] })); assert.equal(icons.clean({ n: `u-${'a'.repeat(47)}`, s: [[0, 'M1']] }), null);
  assert.equal(icons.clean({ n: 'u-a', t: 'x'.repeat(61), s: [[0, 'M1']] })!.t.length, 60); assert.equal(icons.clean({ n: 'u-a', t: ' \n ', s: [[0, 'M1']] })!.t, 'My icon');
  const at = (n: number): OwnIcon | null => icons.clean({ n: 'u-a', src: 'data:image/png;base64,'.padEnd(n, 'A') }); assert.equal(at(300000)!.src!.length, 300000); assert.equal(at(300001), null);
  assert.deepEqual(icons.clean({ n: 'y-a', t: 'B', src: 'data:image/webp;base64,AA==', s: [[0, 'M1']], more: 1 }), { n: 'y-a', t: 'B', src: 'data:image/webp;base64,AA==' }, 'a picture keeps no outlines, and nothing else goes along');
});
test('an icon: 200 outlines, 60,000 letters each, 120,000 together', () => {
  assert.equal(lines(shape(line(60000))), 1); assert.equal(lines(shape(line(60001))), null); assert.equal(lines(shape('M1', [[1, line(60001)], [1, 'M2']])), 2, 'the one too long alone is left out');
  assert.equal(lines(shape(line(60000), [[1, line(60000)]])), 2); assert.equal(lines(shape(line(60000), [[1, line(60000)], [1, 'M']])), 2); assert.equal(lines(shape(line(60000), [[1, line(59999)], [1, 'M']])), 3);
  assert.equal(lines({ n: 'u-a', s: Array.from({ length: 201 }, () => [0, 'M1']) }), 200); assert.equal(lines({ n: 'u-a', s: [...Array.from({ length: 200 }, () => [2, 'M1']), [0, 'M1']] }), null, 'the first two hundred are looked at');
  assert.deepEqual(icons.clean({ n: 'u-a', t: 'A', s: [[1, 'M1', 'more']] })!.s, [[1, 'M1']]); for (const n of ['u-a-1b5', 'y-0-9z']) assert.ok(icons.clean({ n, s: [[0, 'M1']] }), n); for (const t of ['BcYz', 'by05', 'q7+/', 'nmNM=']) assert.ok(icons.clean({ n: 'u-a', src: `data:image/png;base64,${t}` }), t);
  for (const t of ['a M1', 'M1;', 'm1', '']) assert.equal(lines(shape(t)), null, t);
});
test('sixty icons are kept and put back; of somebody else\'s document those that are one\'s own alone', () => {
  const many = (n: number): unknown[] => Array.from({ length: n }, (_, i) => ({ n: `u-i${i}`, t: 'T', s: [[0, 'M1']] })); assert.equal(icons.MOST, 60); page.stores.small.set('portal.icons-own', JSON.stringify({ list: many(61) })); assert.equal(icons.list().length, 60);
  assert.equal(icons.rule({ list: many(61) }).list.length, 60); assert.deepEqual(icons.rule({ list: [{ n: 'y-a', s: [[0, 'M1']] }, null, 5] }), { v: 1, list: [] }); assert.deepEqual(icons.rule(null), { v: 1, list: [] });
  assert.equal(icons.named('u-i3', `  ${'w'.repeat(61)}`), true); assert.equal(icons.list()[3]!.t, 'w'.repeat(60)); assert.ok(!page.stores.small.get('portal.icons-own')!.includes('w'.repeat(61)), 'what is kept is no longer either'); assert.equal(icons.oneLine('a\u0000\u001f<<b>\n c', 9), 'a b c'); assert.equal(icons.oneLine('a0b1fc', 9), 'a0b1fc'); assert.equal(icons.oneLine(5, 9), '');
});
const copy = pieces.copy!(page) as Record<string, (...given: any[]) => any>;
test('a saved copy: a day by its month\'s short name, the same day by its hour alone, each part of the day in two figures', () => {
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; assert.equal(copy.at!(Infinity, 0), ''); MON.forEach((m, i) => assert.equal(copy.at!(Date.UTC(2026, i, 9, 7, 5), Date.UTC(2027, i, 9)), `9 ${m}, 07:05`));
  assert.equal(copy.at!(Date.UTC(2026, 4, 9, 23, 59), Date.UTC(2026, 4, 9)), '23:59'); assert.equal(copy.at!(Date.UTC(2026, 4, 9, 23, 59), Date.UTC(2026, 4, 10)), '9 May, 23:59'); assert.equal(copy.at!(Date.UTC(2026, 4, 9, 1, 2), Date.UTC(2026, 5, 9)), '9 May, 01:02');
});
test('a saved copy: the waiting times, also where the time came as a text', () => {
  assert.equal(copy.quiet, 3000); assert.equal(copy.safety, 300000); assert.equal(copy.limit, 4194304);
  assert.equal(copy.due!({ now: '1000', first: '1000' }), 3000); assert.equal(copy.due!({ now: 1000, first: '1000', last: '2000' }), 4000); assert.equal(copy.due!({ now: 0, first: 1000, last: 1000, failed: '5000' }), 65000); assert.equal(copy.due!({ first: '5' }), 3005); assert.equal(copy.due!({ now: 'x', first: 1000 }), 4000, 'a time that is none counts as nought');
  assert.equal(copy.way!('4194304'), 'multipart'); assert.equal(copy.way!('4194305'), 'resumable'); assert.equal(copy.device!({ coarse: true, short: '599' }).kind, 'phone'); assert.equal(copy.device!({ coarse: true, short: '600' }).label, 'a tablet');
});
test('a saved copy: a name of forty letters, and no dash at either end', () => {
  const name = (k: string): string => copy.split!({ datasets: { [k]: 1 } }).parts[0].name; assert.match(name('--ab--'), /^data-ab-[0-9a-f]{8}\.json$/); assert.match(name('x'.repeat(50)), /^data-x{40}-[0-9a-f]{8}\.json$/); assert.match(name('é'), /^data--[0-9a-f]{8}\.json$/); assert.notEqual(name('a b'), name('a-b'));
  assert.equal(copy.join!({ datasets: { a: { part: 5 } } }, { 5: '1' }), null, 'a part is named by a text, or the copy is not whole');
});
