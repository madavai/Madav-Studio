// As `asBefore`, for rules that answer later: each kept question is asked and waited for, one after the other, and then compared.
import fs from 'node:fs';
import { asBefore } from './old-answers.ts';

type Any = any;
const ODD: Record<string, unknown> = { 'NaN': NaN, 'Infinity': Infinity, '-Infinity': -Infinity, '-0': -0, 'undefined': undefined };
const back = (v: Any): Any => (Array.isArray(v) ? v.map(back) : v && typeof v === 'object' ? ('is' in v ? (v.is === 'object' ? Object.fromEntries(Object.entries(v.of).map(([k, x]) => [k, back(x)])) : ODD[v.is]) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, back(x)]))) : v);

export async function laterAsBefore(piece: string, api: Record<string, (...given: Any[]) => Promise<Any>>): Promise<number> {
  const kept = JSON.parse(fs.readFileSync(new URL(`./old/${piece}.json`, import.meta.url), 'utf8')) as Record<string, [Any[], Any][]>, said: Record<string, Any[]> = {};
  for (const [name, cases] of Object.entries(kept)) {
    said[name] = [];
    for (const [given] of cases) said[name].push(await api[name]!(...given.map(back)).then((v) => () => v, (e: Error) => () => { throw e; }));
  }
  return asBefore(piece, Object.fromEntries(Object.keys(api).map((n) => [n, () => said[n]!.shift()()])));
}
