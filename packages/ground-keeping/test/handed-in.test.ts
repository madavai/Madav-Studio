// What `values-alone.test.ts` does not name, for it is older than this part: the visit's store, the keys of a database, the address, the browser's locks and what tells the page. Each is handed in by the old line that stays.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

const { words } = await import(new URL('../../../tools/bridge-names.mjs', import.meta.url).href) as { words: (text: string, file: string) => { k: string; v: string }[] };
const NEVER = ['sessionStorage', 'IDBKeyRange', 'location', 'CustomEvent', 'Event', 'dispatchEvent', 'BroadcastChannel', 'requestIdleCallback', 'cancelIdleCallback', 'setInterval', 'clearTimeout', 'queueMicrotask', 'self', 'Worker', 'eval', 'Function'];
const asks = (text: string): string[] => { const own = new Set(words(text, '').filter((t) => t.k === 'id').map((t) => t.v)); return NEVER.filter((n) => own.has(n)); };

test('no file of the part asks for any of them', () => {
  const src = new URL('../src/', import.meta.url), files = fs.readdirSync(src).filter((f) => f.endsWith('.ts')); assert.ok(files.length > 7);
  for (const f of files) assert.deepEqual(asks(fs.readFileSync(new URL(f, src), 'utf8')), [], f);
});
test('the reading finds each of them in code, and none in a text or a note', () => {
  for (const n of NEVER) { assert.deepEqual(asks(`export const f = () => ${n}(1);`), [n]); assert.deepEqual(asks(`// ${n}\nexport const said = '${n}';`), []); }
});
