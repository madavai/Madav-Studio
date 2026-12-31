// Two functions are handed to a moved rule as they are, once, while the page loads, and not as a question asked each time: a question would be one call more for every
// figure a chart adds up. That is right only while nothing puts another function in their place afterwards. The list of names says who hangs what; it is held by the build.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

const read = (file: string): string => fs.readFileSync(new URL(`../../../${file}`, import.meta.url), 'utf8');
const { names } = JSON.parse(read('apps/bridge/src/names.json')) as { names: Record<string, { offers: string[]; moved: string[] }> };
const LISTS = JSON.parse(read('old-studio/engine/scripts.json')) as { page: { handed?: number; files: { file: string; viewer?: number; parts?: { file: string; viewer?: number }[] }[] }[] };
const hangs = (name: string): string[] => [...(names[name]?.offers ?? []), ...(names[name]?.moved ?? [])];

test('the exact adding is hung by one script alone, and no other gives it another value', () => {
  assert.deepEqual(hangs('exact'), ['exact.js']);
  assert.deepEqual(hangs('exact.add'), ['exact.for-ground-counting.js']);
});

test('the order "as in the data" is hung with its home, by one script alone', () => {
  assert.deepEqual(hangs('plot'), ['views/lib/widgets/plot.js']);
  assert.deepEqual(hangs('plot.inData'), [], 'nobody hangs it by itself');
});

test('each stands before the script that hands it on, in the page and in a downloaded file', () => {
  const files = LISTS.page.flatMap((s) => s.files).flatMap((f) => f.parts ?? [f]), at = (file: string): number => files.findIndex((f) => f.file === file), place = (file: string): number => files[at(file)]?.viewer ?? NaN;
  for (const [first, then] of [
    ['exact.js', 'exact.for-ground-counting.js'], ['exact.for-ground-counting.js', 'views/lib/widgets/figures.js'], ['views/lib/widgets/plot.js', 'views/lib/widgets/order.js'],
    ['views/lib/widgets-figures-rules-right.js', 'views/lib/widgets/figures.js'], ['views/lib/widgets-order-members-stand.js', 'views/lib/widgets/order.js'],
  ] as const) {
    assert.ok(at(first) >= 0 && at(first) < at(then), `${first} before ${then}, in the page`);
    assert.ok(place(first) < place(then), `${first} before ${then}, in a downloaded file`);
  }
});

test('they are handed as they are: no function round them, so a figure costs no call more', () => {
  assert.match(read('old-studio/templates/views/lib/widgets/figures.js'), /figuresRules\(\{ exact: PORTAL\.exact \? \{ add: PORTAL\.exact\.add \} : null \}\)/);
  assert.match(read('old-studio/templates/views/lib/widgets/order.js'), /orderRules\(\{ inData: PORTAL\.plot\.inData \}\)/);
});
