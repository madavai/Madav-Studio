// How a dashboard was left, told as stories: one or two tabs of a browser over one small store, each with a store of its own visit, the stores full or refused at times, a person's presses between.
// Every asking of a store is written down in its order, with what came back. The link's own cleaner is as plain as it can be here; the real one stands in another file and is handed in by name.
import type { LeftAsk, SmallStore } from '../src/index.ts';
import { dice } from './handed-typing.ts';

export interface Left { hand(): number; read(key: string): unknown; keep(key: string, l: any, hand: unknown): void; stands(key: string, l: any): void; drop(key: string, gone?: unknown): void }
export interface Tab { tab(): SmallStore; own(): SmallStore; link(): { clean(v: unknown): Record<string, any> | null; behind(): void }; press(): void; hand(): number }
type Act = [tab: number, what: string, ...of: any[]];
const plain = (v: unknown): string => JSON.stringify(v, (_k, x) => (x === undefined ? '(nothing)' : x)) ?? '(nothing)', short = (t: string): string => (t.length > 400 ? `${t.slice(0, 60)}… ${t.length}` : t);
export const clean = (v: unknown): Record<string, any> | null => { const q = v as Record<string, any> | null; if (!q || typeof q !== 'object' || Array.isArray(q)) return null; const out: Record<string, any> = {}; for (const k of ['f', 'l', 't', 'w', 'n', 'c']) if (q[k] !== undefined && q[k] !== null) out[k] = q[k]; return Object.keys(out).length ? out : null; };

export function story(seed: number): Act[] {
  const d = dice(seed ^ 0x2545f491), pick = <T>(l: readonly T[]): T => l[Math.floor(d() * l.length)]!, key = (): string => pick(['page-a', 'page-a', 'page-b', 'toString', '__proto__', 'constructor']), out: Act[] = [];
  const view = (): unknown => { const v: Record<string, unknown> = {}; if (d() < 0.6) { v.f = { months: [], F: { city: pick([['Oslo'], ['Lyon', 'Bern']]) } }; if (d() < 0.5) v.l = { city: 'City' }; } if (d() < 0.5) v.t = pick(['', 'Costs']); if (d() < 0.4) { v.w = pick(['', 'ab12']); if (d() < 0.5) v.n = 'Mine'; } if (d() < 0.3) v.c = { month: 3 }; if (d() < 0.1) v.p = 'of the view'; return v; };
  const left = (): unknown => (d() < 0.06 ? pick([null, undefined, {}, { v: null }]) : { v: view(), p: pick(['', 'p1', 'p2', undefined, 'x'.repeat(90)]), d: pick(['f', 't', 'w', 'c', 'ft', 'fwc', 'ftwc', '', 'z']) });
  if (d() < 0.25) out.push([0, 'lies', pick(['small', 'visit']), pick(['', '{', 'null', '[]', '5', '"x"', '{"page-a":5}', '{"page-a":{"t":"Costs","d":"t","p":7}}', '{"page-a":{"t":"Costs","d":"ftwcf"}}', '{"page-a":{"d":"f"},"page-b":{"t":"","d":"t","p":"q"}}', '{"page-a":null}'])]);
  for (let n = 3 + Math.floor(d() * 14); n > 0; n -= 1) { const t = d() < 0.7 ? 0 : 1, x = d(); out.push(x < 0.38 ? [t, 'keep', key(), left(), pick([true, false, false])] : x < 0.6 ? [t, 'read', key()] : x < 0.72 ? [t, 'stands', key(), d() < 0.3 ? null : left()] : x < 0.82 ? [t, 'drop', key(), pick([true, false, undefined])] : x < 0.88 ? [t, 'press'] : x < 0.92 ? [t, 'hand'] : [t, 'mode', pick(['', '', 'full', 'refused', 'visit full', 'visit refused', 'both refused'])]); }
  return out;
}
export function told(acts: Act[], make: (tab: Tab) => Left): string[] {
  const log: string[] = [], small = new Map<string, string>(), visits = [new Map<string, string>(), new Map<string, string>()]; let mode = '';
  const tabs = visits.map((visit, i) => {
    const store = (which: 'small' | 'visit', m: Map<string, string>): SmallStore => {
      const at = which === 'small' ? '' : 'visit '; if (mode === `${at}refused` || mode === 'both refused') { log.push(`${i} ${which} refused`); throw new Error('The browser refuses it.'); } log.push(`${i} ${which}`);
      return { getItem: (k) => { log.push(`get ${k}`); return m.get(k) ?? null; }, setItem: (k, t) => { log.push(short(`set ${k} ${t}`)); if (mode === `${at}full`) throw new Error('No room.'); m.set(k, t); }, removeItem: (k) => { log.push(`remove ${k}`); m.delete(k); } };
    };
    let presses = 0; const tab: Tab = { tab: () => store('visit', visit), own: () => store('small', small), link: () => { log.push('link'); return { clean: (v) => { log.push(short(`clean ${plain(v)}`)); return clean(v); }, behind: () => { log.push('behind'); } }; }, press: () => { presses += 1; }, hand: () => presses };
    return { tab, L: make(tab) };
  });
  for (const [i, what, ...of] of acts) {
    const { tab, L } = tabs[i]!; log.push(short(`> ${i} ${what} ${plain(of)}`));
    if (what === 'mode') mode = of[0]; else if (what === 'press') tab.press(); else if (what === 'lies') (of[0] === 'small' ? small : visits[0]!).set('portal.left', of[1]);
    else { const given = plain(of); try { log.push(`= ${plain((L as unknown as Record<string, (...a: unknown[]) => unknown>)[what]!(...of))}`); } catch (e) { log.push(`! ${(e as Error).name}`); } if (plain(of) !== given) log.push('what was handed in is changed'); }
  }
  return log.concat(short([...small].join(' ')), visits.map((v) => short([...v].join(' '))));
}
export const askOf = (tab: Tab): LeftAsk => ({ tab: tab.tab, own: tab.own, link: tab.link, hand: tab.hand });
