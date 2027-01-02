// What the old Studio's own lines answered, recorded before they were taken away: `old/<piece>.json`, a function's name → [what it is given, what it answered]. Each question
// stands there because a break of the piece, at one place, is seen by it.
import assert from 'node:assert/strict';
import fs from 'node:fs';

// A value JSON cannot hold is written as { "is": "NaN" }, and a thing with a name `is` of its own as { "is": "object", "of": [[name, value]] }.
const ODD: Record<string, unknown> = { NaN: NaN, Infinity: Infinity, '-Infinity': -Infinity, '-0': -0, undefined: undefined };
type Any = any;
export function back(v: Any): Any {
  if (Array.isArray(v)) return v.map(back);
  if (!v || typeof v !== 'object') return v;
  if (Object.hasOwn(v, 'is')) return v.is === 'object' ? Object.fromEntries(v.of.map(([k, x]: [string, Any]) => [k, back(x)])) : ODD[v.is];
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, back(x)]));
}
export function written(v: Any): Any {
  if (v === undefined) return { is: 'undefined' };
  if (typeof v === 'number') return isFinite(v) && !Object.is(v, -0) ? v : { is: Object.is(v, -0) ? '-0' : String(v) };
  if (Array.isArray(v)) return Array.from(v, written);
  if (!v || typeof v !== 'object') return v;
  const own = Object.entries(v).map(([k, x]) => [k, written(x)] as const);
  return Object.hasOwn(v, 'is') ? { is: 'object', of: own } : Object.fromEntries(own);
}
export const frozen = <T>(v: T): T => { if (v && typeof v === 'object' && !Object.isFrozen(v)) { Object.freeze(v); Object.values(v).forEach(frozen); } return v; };

export type Kept = Record<string, [given: Any[], answer: Any][]>;
export const kept = (piece: string): Kept => JSON.parse(fs.readFileSync(new URL(`./old/${piece}.json`, import.meta.url), 'utf8'));

// Asks each function what the old one was asked. The answer has to be the same letter for letter, its names in the same order; an error has to say the same.
// It gives the number of answers compared.
export function asBefore(piece: string, asked: Readonly<Record<string, Any>>, writes: readonly string[] = []): number {
  let compared = 0;
  for (const [name, cases] of Object.entries(kept(piece))) {
    assert.ok(cases.length, `${name} has its old answers`);
    for (const [given, answer] of cases) for (const hold of writes.includes(name) ? [(v: Any) => v] : [(v: Any) => v, frozen]) {      // once more with all it is given frozen: a cleaner writes into nothing it is handed
      let now: Any;
      try { now = written(asked[name](...hold(back(given)))); } catch (e) { now = { stops: (e as Error).message }; }
      assert.equal(JSON.stringify(now), JSON.stringify(answer), `${name}(${JSON.stringify(given)})`);
      compared += 1;
    }
  }
  return compared;
}
// Cleans each old answer once more with the same rest of the question, and holds that it stays as it is. It gives the number of things cleaned.
export function onceMore(piece: string, asked: Readonly<Record<string, Any>>, cleaners: readonly string[]): number {
  let n = 0;
  for (const name of cleaners) for (const [given, answer] of kept(piece)[name]!) {
    if (!answer || typeof answer !== 'object' || 'stops' in answer || answer.is === 'undefined') continue;
    assert.equal(JSON.stringify(written(asked[name](back(answer), ...back(given.slice(1))))), JSON.stringify(answer), `${name}, once more: ${JSON.stringify(given)}`);
    n += 1;
  }
  return n;
}
