// A made script stands in the old page and in every downloaded file, so it runs in every browser the old scripts run in: it asks for nothing they do not
// ask for. One function a browser does not have, and the whole script is gone, and with it every screen that asks for what it hangs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const OLD = fileURLToPath(new URL('../../../old-studio/templates/', import.meta.url));
const CARRIED = fileURLToPath(new URL('../src/carried/', import.meta.url));
const under = (dir: string): string[] => (fs.existsSync(dir) ? fs.readdirSync(dir, { recursive: true }) as string[] : []);
const made = under(OLD).filter((f) => f.endsWith('.js')).map((f) => ({ file: f, text: fs.readFileSync(path.join(OLD, f), 'utf8') })).filter((f) => f.text.startsWith('// Made by tools/bridge.mjs'));

// What came to the browsers after 2019, and no old script counts on.
const GONE = `
  for (const k of ['hasOwn', 'groupBy']) delete Object[k];
  for (const k of ['at', 'findLast', 'findLastIndex', 'toReversed', 'toSorted', 'toSpliced', 'with']) delete Array.prototype[k];
  for (const k of ['at', 'replaceAll', 'isWellFormed', 'toWellFormed']) delete String.prototype[k];
  for (const k of ['any', 'withResolvers']) delete Promise[k];
  for (const k of ['WeakRef', 'FinalizationRegistry', 'AggregateError', 'structuredClone']) delete globalThis[k];
`;
const NEWER = [/\?\.[A-Za-z_$[(]/, /\?\?/, /\|\|=|&&=/, /\bstatic\s*\{/, /[^\w$"]#[a-z]\w*/, /\bimport\(/, /\bawait\b/, /\(\?<[=!]/, /\bhasOwn\b/];

test('every carried file has its made script here', () => {
  assert.deepEqual(made.map((f) => f.file.split(path.sep).join('/')).sort(), under(CARRIED).filter((f) => f.endsWith('.ts')).map((f) => f.split(path.sep).join('/').replace(/\.ts$/, '.js')).sort());
});

for (const { file, text } of made) {
  test(`${file} runs in a browser of 2019, and hangs every name it carries`, () => {
    const names = JSON.parse(/"carried": (\[[^\]]*\])/.exec(text)![1]!) as string[];
    assert.ok(names.length, 'it carries a name');
    const page = vm.createContext({});
    vm.runInContext(GONE, page);
    // The homes its names hang under are there, as on the page: their own script stands before it.
    vm.runInContext(`globalThis.PORTAL = {}; for (const n of ${JSON.stringify(names)}) { let at = PORTAL; for (const s of n.split('.').slice(0, -1)) at = at[s] = at[s] || {}; }`, page);
    vm.runInContext(text, page, { filename: file });
    for (const n of names) assert.equal(vm.runInContext(`typeof PORTAL.${n} !== 'undefined'`, page), true, `${n} is hung`);
    const code = text.replace(/^\s*\/\/[^\n]*$/gm, '').replace(/([{,] ?)"\?\?"(?=:)/g, '$1""').replace(/\(\?:#x\(/g, '(?:x(');      // the text "??" as the name of an entry (a word a person writes for what is not known yet) is no sign
    for (const mark of NEWER) assert.doesNotMatch(code, mark, `${file} is written in what an older browser cannot read`);
  });
}
