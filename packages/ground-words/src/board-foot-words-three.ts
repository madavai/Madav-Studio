// The line under a board to decide at: what its figure is now, what it is after the board, and the day it was decided.
import type { Lang } from './languages.ts';

const num = (v: unknown): number => (typeof v === 'number' && isFinite(v) ? v : 0);
const W: Readonly<Record<Lang, { now: string; aft: string; on: string; not: string }>> = {
  en: { now: 'Now', aft: 'after the board', on: 'Decided on', not: 'Not decided' },
  fr: { now: 'Maintenant', aft: 'après le tableau', on: 'Décidé le', not: 'Pas décidé' },
  es: { now: 'Ahora', aft: 'tras el tablero', on: 'Decidido el', not: 'Sin decidir' },
};

export interface BoardWays { lang?: string; fmt?: (v: number) => string; at?: string }      // `at`: the day it was decided

export function boardSays(f?: { now?: unknown; after?: unknown } | null, o?: BoardWays | null): string {
  o = o || {};
  const w = W[o.lang as Lang] || W.en, fmt = typeof o.fmt === 'function' ? o.fmt : (v: number) => String(Math.round(v)), ch = num(f && f.after) - num(f && f.now);
  return w.now + ' ' + fmt(num(f && f.now)) + ' \u00b7 ' + w.aft + ' ' + fmt(num(f && f.after)) + ', ' + (ch > 0 ? '+' : ch < 0 ? '\u2212' : '') + fmt(Math.abs(ch)) + ' \u00b7 ' + (o.at ? w.on + ' ' + o.at : w.not);
}
