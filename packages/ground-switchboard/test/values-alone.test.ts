// Values in, values out: no piece of this part asks for the page, for what the browser keeps, for the network, for a clock or for chance. Two old checks held
// this for the text of core.js and register.js (check-core, check-register); what has left those files is read here now.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

const NEVER = [
  'document', 'window', 'localStorage', 'indexedDB', 'querySelector', 'addEventListener', 'innerHTML', 'setTimeout', 'requestAnimationFrame', 'fetch', 'performance', 'Date', 'Math.random',
];
// The project's own reader of a script: its names, its signs and its texts, each by itself, and no note. So a sentence may say "Date", and a note "window".
const { words } = await import(new URL('../../../tools/bridge-names.mjs', import.meta.url).href) as { words: (text: string, file: string) => { k: string; v: string }[] };

// What a file asks for of these.
function asks(text: string): string[] {
  const w = words(text, '');
  const code = w.map((t) => (t.k === 'id' || t.k === 'sign' ? t.v : t.k === 'template' ? ` ${t.v} ` : ' ')).join('\n').replaceAll('\n.\n', '.');      // a text with ${...} in it is read whole
  return NEVER.filter((n) => new RegExp(`(^|[^\\w$])${n.replace('.', '\\.')}(?![\\w$])`).test(code));
}

test('no file of the part asks for a page, a store, the network, a clock or chance', () => {
  const src = new URL('../src/', import.meta.url), files = fs.readdirSync(src).filter((f) => f.endsWith('.ts'));
  assert.ok(files.length > 2 && files.includes('index.ts'), 'every file of src/ is read');
  for (const f of files) assert.deepEqual(asks(fs.readFileSync(new URL(f, src), 'utf8')), [], f);
});

test('the reading finds each of them in code, and none in a sentence or a note', () => {
  for (const n of NEVER) {
    assert.deepEqual(asks(`const a = 1;\nexport const f = () => ${n}(a);`), [n]);
    assert.deepEqual(asks('export const f = (a) => `at ${' + n + '(a)}`;'), [n], `${n}, inside a text`);
    assert.deepEqual(asks(`// ${n}\n/* ${n}() */\nexport const said = ["Open the ${n}", '${n}'], ${n.replace('.', '')}s = 1;`), []);
  }
});
