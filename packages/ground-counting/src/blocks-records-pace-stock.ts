// Lights on a board, the pace a day, and how many days a stock lasts. No clock is read: the days come from the months themselves.
import { monthOf, r3, whole, type Figures, type Row, type Told } from './blocks-figures.ts';
import { civil } from './blocks-forecast-outlier.ts';

export type Light = 'ok' | 'warn' | 'bad';
export interface Lights { by: 'tg' | 'rank'; st: Record<string, Light> }

// Ten members at most. Against a target: at or over it, from 90% of it, under that. Else by rank of the latest figure: the top third, the middle, the bottom.
export function lampOf(q: Told, F: Figures): Lights {
  const rows = F.rows.slice(0, 10), n = F.months.length, fig = (r: Row): number => (n >= 1 ? r.v[n - 1] || 0 : whole(r)), out: Record<string, Light> = {};
  if (q && q.tg! > 0) { const tg = q.tg!; rows.forEach((r) => { const v = fig(r); out[r.n] = v >= tg ? 'ok' : v >= tg * 0.9 ? 'warn' : 'bad'; }); return { by: 'tg', st: out }; }
  const R = rows.map((r, i) => ({ n: r.n, v: fig(r), i })).sort((a, b) => b.v - a.v || a.i - b.i), N = R.length;
  R.forEach((x, j) => { out[x.n] = j < Math.ceil(N / 3) ? 'ok' : j < N - Math.floor(N / 3) ? 'warn' : 'bad'; });
  return { by: 'rank', st: out };
}

// How many days a month has; 0 for what is no month.
export function monthDays(key: string | null | undefined): number {
  const m = monthOf(key || '');
  return m ? civil(+m[1]!, +m[2]! + 1, 1) - civil(+m[1]!, +m[2]!, 1) : 0;
}

export interface Rate {
  day: number;                              // the latest month's figure over its days
  per: number;                              // the same a day, else a week, else that month: the first that reaches one
  span: 'day' | 'week' | 'month';
  days: number;
  month: string;
  v: number;
  s: string;
}
export function rateOf(F: Figures): Rate | null {
  const n = F.months.length, key = n ? F.months[n - 1]! : '', d = monthDays(key);
  if (!d) return null;
  const v = F.tot.v[n - 1] || 0, day = v / d, big = Math.abs(day), span = big >= 1 || !v ? 'day' : big * 7 >= 1 ? 'week' : 'month', per = span === 'day' ? day : span === 'week' ? day * 7 : v;
  return { day: r3(day), per: r3(per), span, days: d, month: F.names[n - 1] || key, v, s: F.tot.s[n - 1] || '' };
}

// Days of stock: what is on hand (the target typed, else the whole) over the pace a day of the last three months.
export function stockOf(q: Told, F: Figures): { on: number; pace: number; days: number } | null {
  const n = F.months.length, a = Math.max(0, n - 3);
  let sum = 0, m = 0;
  if (!n) return null;
  for (let j = a; j < n; j++) { const d = monthDays(F.months[j]); if (d) { sum += (F.tot.v[j] || 0) / d; m++; } }
  if (!m) return null;
  const pace = sum / m, on = q && q.tg! > 0 ? q.tg! : Math.max(0, F.all.v);
  if (!(pace > 0) || !(on > 0)) return null;
  return { on, pace: r3(pace), days: Math.round(on / pace * 10) / 10 };
}
