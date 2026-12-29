// What the old Studio's own lines answered, recorded before they were taken away: `old/<piece>.json`, a function's name → [what it is given, what it answered].
// The tables of words are too large to stand twice: `old/tables.json` holds of each how many texts it has, and a print of all of them.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { exact } from '@madav-studio/ground-figures';

type Any = any;
// A value JSON cannot hold is written as { "is": "NaN" }; what a place hands in (how it writes a figure, a name, a month) by the name it has here.
const ODD: Record<string, unknown> = {
  'NaN': NaN, 'Infinity': Infinity, '-Infinity': -Infinity, '-0': -0, 'undefined': undefined,
  brackets: (v: Any) => '[' + v + ']', pair: (k: Any, v: Any) => k + '=' + v, upper: (t: Any) => String(t).toUpperCase(), month: (m: Any) => 'M' + m, nothing: () => '',
  thrown: () => { throw new Error('no month'); }, second: (k: Any) => (k === 'b' ? '' : 'by ' + k), yes: () => true, no: () => false, twelve: () => 12, own: () => ['Shop', 'West'],
  word: exact.word, field: (e: Any) => 'F' + (e.k || e.g || ''), value: (x: Any) => 'V' + (x.k || ''), only: (e: Any) => e.o || '', cuts: (e: Any) => e.top > 3,
};
const back = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(back);
  if (v && typeof v === 'object') return 'is' in v ? ODD[v.is as string] : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, back(x)]));
  return v;
};
const kept = (piece: string): Any => JSON.parse(fs.readFileSync(new URL(`./old/${piece}.json`, import.meta.url), 'utf8'));

// Asks each function what the old one was asked, and says every answer that is another one. It gives the number of answers compared.
export function asBefore(piece: string, asked: Readonly<Record<string, (...given: never[]) => unknown>>): number {
  const old = kept(piece) as Record<string, [unknown[], unknown][]>;
  assert.deepEqual(Object.keys(old).sort(), Object.keys(asked).sort(), 'every function of the piece has its old answers');
  let compared = 0;
  for (const [name, cases] of Object.entries(old)) {
    for (const [given, answer] of cases) {
      let now: unknown;
      try { now = asked[name]!(...(back(given) as never[])); } catch (e) { now = { error: (e as Error).message }; }
      assert.deepStrictEqual(now, back(answer), `${name}(${JSON.stringify(given)})`);
      compared += 1;
    }
  }
  return compared;
}

// A table as it is kept above: how many texts it holds, and a print of all of it, letter by letter and in its order.
function print(table: unknown): [number, string] {
  let texts = 0;
  const walk = (x: unknown): void => { if (typeof x === 'string') texts += 1; else if (x && typeof x === 'object' && !(x instanceof RegExp)) Object.values(x).forEach(walk); };
  walk(table);
  return [texts, createHash('sha256').update(JSON.stringify(table, (_, x) => (x instanceof RegExp ? String(x) : x))).digest('hex')];
}
export function tablesAsBefore(tables: Readonly<Record<string, unknown>>): void {
  const old = kept('tables') as Record<string, [number, string]>;
  assert.deepEqual(Object.keys(tables).sort(), Object.keys(old).sort(), 'every table has its old print');
  for (const [name, table] of Object.entries(tables)) assert.deepEqual(print(table), old[name], `${name}: a word of it, or its order, is another one`);
}
