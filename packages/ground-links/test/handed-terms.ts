// What the rules of a term that names another source are handed in the tests: the one formula engine, made with them as the page makes it, and made-up places that know the sources (a World, plain values, so it can stand in a kept file).
import { formulaEngine } from '@madav-studio/ground-formulas';
import { sourceTerms, type Gone, type Letters, type Listed, type TermHost } from '../src/index.ts';

type Any = any;
// `past`, `shapes`, `letters`, `keys`: not there where that place has no such question; `none`: no place knows the sources, as in a downloaded file
export interface World { none?: 1; list: Listed[]; past?: Gone[]; shapes?: Record<string, string>; letters?: Record<string, Letters | null>; keys?: Record<string, string> }
export type Question = [world: number, rule: string, handed: Any[], answer: string];

export function host(w: World): TermHost | null {
  if (w.none) return null; const h: TermHost = { list: () => w.list };
  if (w.past) h.past = () => w.past!; if (w.shapes) h.shape = (id) => w.shapes![id]!; if (w.letters) h.letters = (id) => w.letters![id] ?? null; if (w.keys) h.key = (id, key) => w.keys![key] ?? key;
  return h;
}
// The links first, then the engine with them, then the engine's own readers handed back: the order of the page.
export function made(links: (ask: { at: Any }) => Any = sourceTerms): { at: Any; T: Any; engine: Any } {
  const at: Any = { host: null, read: null }, T = links({ at });
  const engine: Any = formulaEngine({ at, units: () => undefined, late: () => undefined, rules: () => undefined, now: () => [2027, 0, 2, 7, 0, 0], time: () => 0,
    farOf: T.farOf, farSay: T.farSay, areaOf: T.areaOf, FAR_AT: T.FAR_AT, NAME1: T.NAME1, sheetSay: T.sheetSay, farHome: T.farHome, farSpoken: T.farSpoken });
  T.reads(engine.inner); return { at, T, engine };
}
// A function that is handed in, by its name in a kept question: what a place gives for an area after its cells moved, and for a sheet named in a formula.
const GIVEN: Record<string, (...a: Any[]) => Any> = {
  down: (area: string) => area.replace(/\d+/g, (n) => String(+n + 1)), stays: () => false, asItWas: () => null, gone: () => '#REF!', nothing: () => undefined, apart: () => 'HSTACK(B2:B3,$D$2:$D$3)', broken: () => 'HSTACK(B2,foo)', open: () => 'HSTACK()',
  told: (...a: Any[]) => `<${a.join('|')}>`, some: (name: string, last: string, area: string) => (last || area.length > 4 ? `${last}.${name}!${area}` : null),
};
const handed = (a: Any): Any => (a && typeof a === 'object' && typeof a.given === 'string' ? GIVEN[a.given] : a);
// The answer as text, with what JSON has no word for, and an error by its words.
export function answer(made: { at: Any; T: Any }, world: World, rule: string, args: Any[]): string {
  made.at.host = host(world);
  try { return JSON.stringify(made.T[rule](...args.map(handed)), (_k, v) => (v === undefined ? { '~': 'nothing' } : v)) ?? '~nothing'; } catch (e) { return `stops: ${(e as Error).message}`; }
}
