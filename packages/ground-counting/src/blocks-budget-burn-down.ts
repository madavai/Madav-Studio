// What a budget, a burn-down, a break-even and a pace to a target say of a block's figures: running totals and rules of thumb, no clock.
import { monthOf, nice, r3, whole, type Figures, type Row, type Told } from './blocks-figures.ts';

const CARDS = 24;       // the busiest month's whole is this many cards
const MON3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// The first words of a member's name that say a status: to do, doing, done.
const STATUS = [/^(to ?do|backlog|new|open|queued|planned|waiting)\b/i, /^(doing|in progress|progress|active|in review|review|testing|started|working)\b/i, /^(done|closed|resolved|complete|completed|finished|shipped)\b/i];
const added = (l: (number | null)[]): number => l.reduce<number>((s, v) => s + (v || 0), 0);

// A running total as it runs: a month below zero brings it down.
export function runOf(v: (number | null | undefined)[]): number[] { let c = 0; return v.map((x) => { c += x || 0; return r3(c); }); }

export interface Burn { high: number; scope: number; left: number[]; ideal: number[]; end: number; ahead: boolean }
// What is left of the scope (the target typed, else a round figure above the whole) month by month, and the line that ends at nothing on time.
export function burnOf(q: Told, F: Figures): Burn | null {
  const n = F.months.length;
  if (n < 2) return null;
  const run = runOf(F.tot.v), scope = q && q.tg! > 0 ? q.tg! : nice(run[n - 1]! * 1.2);
  if (!(scope > 0)) return null;
  const left = run.map((c) => r3(Math.max(0, scope - c))), ideal = F.months.map((_, j) => r3(scope * (1 - (j + 1) / n)));
  return { high: Math.max.apply(null, left.concat([scope])), scope, left, ideal, end: left[n - 1]!, ahead: left[n - 1]! <= ideal[n - 1]! + 1e-9 };
}

// A member read as a status by the first words of its name: 0 to do, 1 doing, 2 done, -1 none of them.
export function statusOf(nm: unknown): number {
  for (let c = 0; c < STATUS.length; c++) if (STATUS[c]!.test(String(nm).trim())) return c;
  return -1;
}

export interface Board {
  cols: { c: number; n: string }[];
  by: number[][];          // what a column can show as cards, month by month
  real: number[][];        // what it holds, said over it
  cards: number[][];
  per: number;             // what a card is worth
  n: number;
}
// null where fewer than two members, or fewer than half of them, are statuses, or all stand in one column.
export function cardsOf(F: Figures): Board | null {
  const R = F.rows.map((r) => ({ r, c: statusOf(r.n) })).filter((x) => x.c >= 0), cols: number[] = [];
  if (R.length < 2 || R.length * 2 < F.rows.length) return null;
  R.forEach((x) => { if (cols.indexOf(x.c) < 0) cols.push(x.c); });
  if (cols.length < 2) return null;
  cols.sort();
  const n = Math.max(1, F.months.length), real: number[][] = [];
  for (let j = 0; j < n; j++) real.push(cols.map((c) => R.filter((x) => x.c === c).reduce((a, x) => a + (F.months.length ? x.r.v[j] || 0 : whole(x.r)), 0)));
  const by = real.map((b) => b.map((v) => Math.max(0, v)));
  const busy = Math.max.apply(null, by.map((b) => b.reduce((a, v) => a + v, 0)).concat([1e-9])), per = busy / CARDS;
  return { cols: cols.map((c) => ({ c, n: R.filter((x) => x.c === c)[0]!.r.n })), by, real, cards: by.map((b) => b.map((v) => Math.round(v / per))), per: r3(per), n };
}

// The month m months after a key, "Mar 2027".
function monthOn(key: string | undefined, m: number): string {
  const M = monthOf(key || '');
  if (!M) return '';
  const t = +M[1]! * 12 + (+M[2]! - 1) + m;
  return MON3[t % 12] + ' ' + Math.floor(t / 12);
}

export interface Drain { budget: number; left: number[]; pace: number; by: 'spent' | 'lasts' | 'runs'; at: string | undefined; months: number }
// A budget that drains: spent, and since when; else in how many months it runs out at the pace of the last three; else it lasts.
export function drainOf(q: Told, F: Figures): Drain | null {
  const n = F.months.length;
  if (!n) return null;
  const run = runOf(F.tot.v), budget = q && q.tg! > 0 ? q.tg! : nice(run[n - 1]! * 1.2);
  if (!(budget > 0)) return null;
  const left = run.map((c) => r3(budget - c)), a = Math.max(0, n - 3), pace = added(F.tot.v.slice(a)) / (n - a);
  let out = -1;
  for (let j = n - 1; j >= 0 && left[j]! <= 0; j--) out = j;      // spent, and not above nothing again since: a month below zero gives some back
  if (out >= 0) return { budget, left, pace: r3(pace), by: 'spent', at: F.names[out], months: 0 };
  if (!(pace > 0)) return { budget, left, pace: 0, by: 'lasts', at: '', months: 0 };
  const m = Math.ceil(left[n - 1]! / pace - 1e-9), on = monthOn(F.months[n - 1], m);
  return { budget, left, pace: r3(pace), by: 'runs', at: on || '', months: m };
}

export interface Even { A: number[]; B: number[]; an: string; bn: string; at: number; month: string | undefined; by: 'target' | 'rows' }
// Where a running total first reaches the target typed, else the first member's the second's; -1 where it never does.
export function evenOf(q: Told, F: Figures): Even | null {
  const n = F.months.length;
  if (n < 2) return null;
  let A: number[], B: number[], an: string, bn: string;
  if (q && q.tg! > 0) { A = runOf(F.tot.v); B = F.months.map(() => q.tg!); an = F.m; bn = ''; }
  else { if (F.rows.length < 2) return null; A = runOf(F.rows[0]!.v); B = runOf(F.rows[1]!.v); an = F.rows[0]!.n; bn = F.rows[1]!.n; }
  let at = -1;
  for (let j = 0; j < n; j++) if (A[j]! >= B[j]! - 1e-9) { at = j; break; }
  return { A, B, an, bn, at, month: at >= 0 ? F.names[at] : '', by: q && q.tg! > 0 ? 'target' : 'rows' };
}

// The running total, and its growth a month from the first above zero to the last, compounded.
export function snowOf(F: Figures): { run: number[]; grow: number; last: number; high: number } | null {
  const n = F.months.length;
  if (n < 2) return null;
  const run = runOf(F.tot.v), i0 = run.findIndex ? run.findIndex((c) => c > 0) : -1;
  if (i0 < 0 || i0 >= n - 1 || !(run[n - 1]! > 0)) return null;
  const g = Math.pow(run[n - 1]! / run[i0]!, 1 / (n - 1 - i0)) - 1;
  return { run, grow: r3(g), last: run[n - 1]!, high: Math.max.apply(null, run) };
}

export interface Pace { so: number; per: number; end: number; tg: number; on: boolean; done: number; need: number; short: number; year: string }
// The latest month's year so far, its pace a month and where that ends the year; short of the target: how much a month is needed, or how much is missing.
export function paceOf(q: Told, F: Figures): Pace | null {
  const n = F.months.length;
  if (!n) return null;
  const M = monthOf(F.months[n - 1]);
  let a = 0;
  if (M) { for (let j = n - 1; j >= 0; j--) { const K = monthOf(F.months[j]); if (!K || K[1] !== M[1]) break; a = j; } }
  const done = M ? Math.min(12, +M[2]!) : Math.min(12, n - a), so = added(F.tot.v.slice(a));
  if (!(so > 0)) return null;
  const per = so / Math.max(1, n - a), end = so + per * (12 - done), tg = q && q.tg! > 0 ? q.tg! : nice(end), on = end >= tg - 1e-9, rest = 12 - done;
  return { so: r3(so), per: r3(per), end: r3(end), tg, on, done, need: on || !rest ? 0 : r3((tg - so) / rest), short: on || rest ? 0 : r3(tg - so), year: M ? M[1]! : '' };
}

// The first member pours in, the second leaks out: what is kept, month by month.
export function bucketOf(F: Figures): { inn: Row; out: Row; kept: number[]; max: number } | null {
  const n = F.months.length;
  if (n < 2 || F.rows.length < 2) return null;
  const I = F.rows[0]!, O = F.rows[1]!;
  let c = 0;
  const kept = F.months.map((_, j) => { c += (I.v[j] || 0) - (O.v[j] || 0); return r3(c); });
  return { inn: I, out: O, kept, max: Math.max.apply(null, kept.map(Math.abs).concat([1e-9])) };
}
