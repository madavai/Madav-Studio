// Values in, values out: no piece of this part asks for the page, for what the browser keeps, for the network, for a clock or for chance. The old checks held
// this for each piece as long as it stood in its old file; its lines are read here now.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

const NEVER = [
  'document', 'window', 'localStorage', 'indexedDB', 'querySelector', 'addEventListener', 'innerHTML', 'setTimeout', 'requestAnimationFrame', 'fetch', 'performance', 'Date', 'Math.random',
  'DOMParser', 'XMLHttpRequest', 'navigator', 'globalThis', 'PORTAL', 'Temporal', 'DateTimeFormat', 'crypto', 'process', 'getTimezoneOffset', 'getFullYear', 'getMonth', 'getDate', 'getDay', 'getHours', 'getMinutes', 'getSeconds',
];
// `Date` is a clock and a calendar. Two uses of the calendar are allowed, for they ask for nothing: Date.UTC(…), by itself or as new Date(Date.UTC(…)), and new Date(DAY0 + a number of days * 864e5) closed at once, a day counted from the first one, which is handed in: as DAY0, or asked where it was handed in, as ask.DAY0. Every other one can tell the time of now or the reader's own time zone.
const CLOCK = /(^|[^\w$])Date(?=[^\w$]|$)(?!\.UTC\n\()(?<!(?:^|\n)new\nDate(?=\n\(\n(?:Date\.UTC\n\(|(?:ask\.)?DAY0\n\+\n(?:\w+|Math\.floor\n\(\n[^(),]*\))\n\*\n \n\))))/;
// The project's own reader of a script: its names, its signs and its texts, each by itself, and no note. So a sentence may say "Date", and a note "window".
const { words } = await import(new URL('../../../tools/bridge-names.mjs', import.meta.url).href) as { words: (text: string, file: string) => { k: string; v: string }[] };

// What a file asks for of these.
function asks(text: string): string[] {
  const w = words(text, '');
  const code = w.map((t) => (t.k === 'id' || t.k === 'sign' ? t.v : t.k === 'template' ? ` ${t.v} ` : ' ')).join('\n').replaceAll('\n.\n', '.');      // a text with ${...} in it is read whole
  return NEVER.filter((n) => (n === 'Date' ? CLOCK : new RegExp(`(^|[^\\w$])${n.replace('.', '\\.')}(?=[^\\w$]|$)`)).test(code));
}

test('no file of the part asks for a page, a store, the network, a clock or chance', () => {
  const src = new URL('../src/', import.meta.url), files = fs.readdirSync(src).filter((f) => f.endsWith('.ts'));
  assert.ok(files.length > 1 && files.includes('index.ts'), 'every file of src/ is read');
  for (const f of files) assert.deepEqual(asks(fs.readFileSync(new URL(f, src), 'utf8')), [], f);
});

test('the reading finds each of them in code, and none in a sentence or a note', () => {
  for (const n of NEVER) {
    assert.deepEqual(asks(`const a = 1;\nexport const f = () => ${n}(a);`), [n]);
    assert.deepEqual(asks('export const f = (a) => `at ${' + n + '(a)}`;'), [n], `${n}, inside a text`);
    assert.deepEqual(asks(`// ${n}\n/* ${n}() */\nexport const said = ["Open the ${n}", '${n}'], ${n.replace('.', '')}s = 1;`), []);
  }
});

test('a given day is reckoned with by Date.UTC alone, and no way to the day of now passes', () => {
  for (const day of ['new Date(Date.UTC(y, 0, 1)).getUTCDate()', 'Date.UTC(1900, 0, 1)', 'new Date(Date.UTC(y, 0, 1)).getTime() - Date.UTC(y, 1, 1)', 'new Date(DAY0 + y * 864e5).getUTCDay()', 'new Date(DAY0 + Math.floor(y + 1e-9) * 864e5).getUTCDate()']) assert.deepEqual(asks(`export const f = (y) => ${day};`), [], day);
  for (const now of ['Date.now()', 'new Date()', 'new Date', 'Date()', 'new Date(5)', 'new Date(DAY0)', 'new Date(DAY0, y)', 'new Date(DAY0 + y, 1)', 'new Date(DAY0 + y * 864e5, 1)', 'new Date(DAY0 + "")', 'new Date(y + DAY0)', 'Date(DAY0 + y)', 'new Date(y, 0, 1)', 'new Date(...y)', '[Date]', 'Date["now"]()', 'new (Date)()', 'Date.UTC', '+new Date() + +new Date(Date.UTC(y, 0, 1))']) assert.deepEqual(asks(`export const f = (y) => ${now};`), ['Date'], now);
  assert.deepEqual(asks('export const f = (y) => new Date(Date.UTC(y, 0, 1)).getDate();'), ['getDate']);
});

test('the first day may be asked where it was handed in, and no other name or figure may stand there', () => {
  for (const day of ['new Date(ask.DAY0 + y * 864e5).getUTCDay()', 'new Date(ask.DAY0 + Math.floor(y + 1e-9) * 864e5).getUTCMonth()', 'new Date(ask.DAY0 + Math.floor(x.v + 1e-9) * 864e5)']) assert.deepEqual(asks(`export const f = (y) => ${day};`), [], day);
  for (const now of ['new Date(ask.NOW + y * 864e5)', 'new Date(ask.day0 + y * 864e5)', 'new Date(task.DAY0 + y * 864e5)', 'new Date(given.DAY0 + y * 864e5)', 'new Date(ask.DAY0.at + y * 864e5)', 'new Date(ask.DAY01 + y * 864e5)', 'new Date(ask["DAY0"] + y * 864e5)', 'new Date(ask.DAY0() + y * 864e5)', 'new Date(46000 + y * 864e5)', 'new Date(46000)', 'new Date(ask.DAY0)', 'new Date(ask.DAY0 + y)', 'new Date(ask.DAY0 + y, 1)', 'new Date(ask.DAY0 + y * 864e5, 1)', 'new Date(y + ask.DAY0)', 'new Date(ask.DAY0 - y * 864e5)', 'Date(ask.DAY0 + y * 864e5)', 'Date.now', 'Date.now()', 'new Date()', 'new Date']) assert.deepEqual(asks(`export const f = (y) => ${now};`), ['Date'], now);
});
