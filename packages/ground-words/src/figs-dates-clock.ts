// A clock figure's words: the time since a slide opened, the days left to a date, today's date, the time now, a rate by a stated rule. The moment is
// handed in: there is no clock here.
import type { Lang } from './languages.ts';

export const CLOCKS = ['open', 'left', 'date', 'time', 'rate'];
export const CLOCK_PER: Readonly<Record<string, number>> = { s: 1, m: 60, h: 3600, d: 86400 };      // the units of a rate, in seconds
const DAY = /^(\d{4})-(\d{2})-(\d{2})$/;
const MONTHS: Readonly<Record<Lang, readonly string[]>> = { en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  fr: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"] };

export interface ClockFigure { ck: string; to?: unknown; r?: unknown; per?: string }
export interface Moment { ms?: number; open?: number; y?: number; mo?: number; d?: number; h?: number; mi?: number }      // `open`: when the slide opened

const isObj = (v: unknown): v is object => !!v && typeof v === 'object' && !Array.isArray(v);
// A day's number from the civil calendar (days since 1 March of year 0), so two dates are subtracted with no clock.
function dayNo(y: number, m: number, d: number): number {
  y -= m <= 2 ? 1 : 0;
  const era = Math.floor(y / 400), yoe = y - era * 400, doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1;
  return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
}
const two = (n: number): string => (n < 10 ? '0' : '') + n;
function group(n: number, lang: Lang): string {
  const sep = lang === 'fr' ? '\u202f' : lang === 'es' ? '.' : ',';
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}

// Nothing where it is no clock figure, or no moment is given.
export function clock(fg?: ClockFigure | null, at?: Moment | null, lang?: string): string {
  if (!isObj(fg) || CLOCKS.indexOf(fg.ck) < 0 || !isObj(at)) return '';
  const L = (MONTHS[lang as Lang] ? lang : 'en') as Lang, gone = Math.max(0, Math.floor(((+at.ms! || 0) - (+at.open! || 0)) / 1000));
  if (fg.ck === 'open') { const hh = Math.floor(gone / 3600), mm = Math.floor((gone % 3600) / 60), ss = gone % 60; return hh ? hh + ':' + two(mm) + ':' + two(ss) : mm + ':' + two(ss); }
  if (fg.ck === 'time') return two(+at.h! || 0) + ':' + two(+at.mi! || 0);
  if (fg.ck === 'date') {
    const mn = MONTHS[L][Math.max(1, Math.min(12, +at.mo! || 1)) - 1], d = +at.d! || 1, y = +at.y! || 2000;
    return L === 'es' ? d + ' de ' + mn + ' de ' + y : d + ' ' + mn + ' ' + y;
  }
  if (fg.ck === 'left') {
    const m = DAY.exec(String(fg.to || ''));
    return m ? String(Math.max(0, dayNo(+m[1]!, +m[2]!, +m[3]!) - dayNo(+at.y! || 2000, +at.mo! || 1, +at.d! || 1))) : '';
  }
  const per = CLOCK_PER[fg.per!] || 1, r = typeof fg.r === 'number' ? fg.r : 1;
  return group(Math.floor(r * gone / per), L);
}
