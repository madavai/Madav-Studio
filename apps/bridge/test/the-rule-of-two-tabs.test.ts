// The rule of two tabs (packages/ground-keeping, join.ts) remembers what every other tab told it, so the page has one of it: one old line makes it, once, as it loads, right after the made script that brings it.
// Neither goes into a downloaded file: the shell asks for the rule there, finds none and goes on, as before. So it is hung by the old line and not by the bridge, which would have to give it along.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const read = (file: string): string => fs.readFileSync(new URL(`../../../${file}`, import.meta.url), 'utf8'), MADE = 'keeping-app-alone.js', LINE = 'join.js';
const { names } = JSON.parse(read('apps/bridge/src/names.json')) as { names: Record<string, { offers: string[]; moved: string[]; asks: string[] }> };
const ELEVEN = ['three', 'wire', 'whole', 'order', 'pictures', 'files', 'sameFile', 'sameFiles', 'same', 'change', 'tabs'];

test('the page has one rule: made once by one old line, the same to everybody who asks, with its eleven names in their order', () => {
  const box = vm.createContext({}), run = (code: string): unknown => vm.runInContext(code, box);
  run(`globalThis.window = globalThis; globalThis.PORTAL = {}; for (const n of ['document', 'localStorage', 'sessionStorage', 'indexedDB', 'setTimeout', 'addEventListener', 'fetch', 'navigator']) Object.defineProperty(globalThis, n, { get() { throw new Error(n + ' is asked for while the script loads'); } });`);
  const before = run('Object.getOwnPropertyNames(globalThis).join()'); run(read(`old-studio/templates/${MADE}`));
  run('globalThis.made = 0; PORTAL.cutKeepingAppAlone.joinRules = ((f) => function () { made += 1; return f.apply(this, arguments); })(PORTAL.cutKeepingAppAlone.joinRules);'); run(read(`old-studio/templates/${LINE}`));
  assert.equal(run('made'), 1); assert.equal(run('PORTAL.join === PORTAL.join && PORTAL.join.tabs === PORTAL.join.tabs'), true); assert.equal(run('made'), 1, 'asked for again, it is not made again'); assert.equal(run('Object.keys(PORTAL.join).join()'), ELEVEN.join());
  assert.equal(run('Object.keys(PORTAL).join()'), 'cutKeepingAppAlone,join', 'nothing else is hung'); assert.equal(run('Object.getOwnPropertyNames(globalThis).filter((n) => n !== "made").join()'), before, 'and no name of the page is added');
});
test('in a check without a page it hangs on the shared name as the old file did', () => {
  const window = {} as { PORTAL?: { join?: object } }; new Function('window', 'globalThis', read(`old-studio/templates/${MADE}`) + read(`old-studio/templates/${LINE}`))(window, window); assert.deepEqual(Object.keys(window.PORTAL!.join!), ELEVEN);
});
test('one line alone hangs it and makes it, right after the made script, in a tag that hands it to no file', () => {
  assert.deepEqual([names.join!.offers, names.join!.moved], [[LINE], []]); assert.ok(names.cutKeepingAppAlone!.asks.includes(LINE));
  const old = fs.readdirSync(new URL('../../../old-studio/templates/', import.meta.url), { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.js') && f !== MADE); assert.ok(old.length > 300); assert.deepEqual(old.filter((f) => read(`old-studio/templates/${f}`).includes('joinRules(')), [LINE]);
  assert.ok(read('old-studio/templates/shell.html').includes(`<script id="shell-join">\n/*@include ${MADE}*/\n/*@include ${LINE}*/\n</script>`), 'no data-part: never in a downloaded presentation');
  const row = (JSON.parse(read('old-studio/engine/scripts.json')) as { page: { script: string; files: Record<string, unknown>[] }[] }).page.find((s) => s.script === 'shell-join')!; assert.deepEqual(row.files[1], { file: LINE }, 'and in no list of what a downloaded dashboard takes');
});
