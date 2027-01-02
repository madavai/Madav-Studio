// The kept questions and what the old Studio's own lines answered (`old/links.json`, `old/tiles.json`): [which of the page's rules is missing, what is handed, what came, what was left in what was handed].
// What JSON has no word for is written as { "~": "undefined" } or { "~": "NaN" }.
import fs from 'node:fs';
import * as tiles from '../src/anywhere-description-cleaned-written.ts';
import { sourceLinks } from '../src/index.ts';
import { handed } from './handed.ts';

export type Story = [off: number, args: unknown[], came: unknown, after?: unknown[]];
export const kept = (file: string): Record<string, Story[]> => JSON.parse(fs.readFileSync(new URL(`./old/${file}.json`, import.meta.url), 'utf8'));
type Side = Record<string, (...args: unknown[]) => unknown>;
const OFF = [{}, { formula: true }, { farTitle: true }, { powered: true }, { names: true }];      // what a page may lack

export function read(v: any): any {
  if (Array.isArray(v)) return v.map(read); if (v === null || typeof v !== 'object') return v; if ('~' in v) return v['~'] === 'undefined' ? undefined : Number(v['~']);
  const o: Record<string, unknown> = {}; for (const k of Object.keys(v)) o[k] = read(v[k]); return o;
}
export function written(v: any): any {
  if (v === undefined) return { '~': 'undefined' }; if (typeof v === 'number' && !Number.isFinite(v)) return { '~': String(v) }; if (v === null || typeof v !== 'object') return v;
  if (Array.isArray(v)) return Array.from(v, written); const o: Record<string, unknown> = {}; for (const k of Object.keys(v)) o[k] = written(v[k]); return o;
}
// what a rule says, and what it left in what it was handed
export function told(rules: Side, fn: string, [, given]: Story): { came: unknown; after: unknown[] } {
  const a = read(given) as any[]; if (a[1] && a[1].$same) a[1] = a[0]; if (a[2] && a[2].$tab) { const t = a[2].$tab; a[2] = (id: string) => t[id]; }
  a.forEach((x, i) => { if (x && x.$pack !== undefined) a[i] = tiles.pack(x.$pack); });
  let came: unknown; try { came = written(rules[fn]!(...a)); } catch (e) { came = { '~': 'stops', of: (e as Error).constructor.name }; }
  return { came, after: written(a) };
}
export const sides = { links: (off: number): Side => sourceLinks(handed(undefined, OFF[off])) as unknown as Side, tiles: (): Side => tiles as unknown as Side };
