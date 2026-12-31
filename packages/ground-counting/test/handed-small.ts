// What the eight small pieces (a stack, sliders, periods, a board, a dragged mark, what is remarkable, an order, right figures) were handed when their answers were
// recorded, and how each is asked. The recorded answers hold for these alone.
import type * as part from '../src/index.ts';

type Loose = Record<string, any>;
type Part = typeof part;

const isObj = (v: any): v is Loose => !!v && typeof v === 'object' && !Array.isArray(v);
const text = (t: any, n: number): string => (typeof t === 'string' || typeof t === 'number' ? String(t).replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n) : '');

// How a board and its rows are cleaned: board.js keeps it until the cleaners move.
const START: part.BoardColumn[] = [['Keep', 0], ['Grow', 10], ['Cut', -100]];
const boardCols = (bd: any): part.BoardColumn[] => {
  const c: part.BoardColumn[] = [], seen: Loose = {};
  if (isObj(bd) && Array.isArray(bd.c)) for (const x of bd.c.slice(0, 20)) {
    if (!Array.isArray(x) || c.length >= 5) continue;
    const n = text(x[0], 24), p = Math.round(+x[1]);
    if (!n || !isFinite(p) || seen[n.toLowerCase()]) continue;
    seen[n.toLowerCase()] = 1; c.push([n, Math.max(-100, Math.min(200, p))]);
  }
  return c.length >= 2 ? c : START.map((x) => [x[0], x[1]]);
};
const boardRow = (r: any): part.BoardRow => {
  const o: part.BoardRow = { p: {}, at: '' };
  if (isObj(r) && isObj(r.p)) for (const k of Object.keys(r.p)) { const v = Math.round(+r.p[k]); if (text(k, 120) && v >= 1 && v <= 4) o.p[text(k, 120)] = v; }
  if (isObj(r) && typeof r.at === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.at)) o.at = r.at;
  return o;
};
const boardCol = (r: unknown, card: unknown, n?: number): number => { const v = boardRow(r).p[text(card, 120)] || 0; return v < (n || 3) ? v : 0; };

// How a name, a figure and a person's marks are cleaned: handle.js keeps it until the cleaners move.
const one = (t: any): string => String(t == null ? '' : t).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
const fin = (v: any): number => (isFinite(+v) ? +v : 0);
const marks = (m: any): Record<string, number> => {
  const out: Record<string, number> = {};
  if (isObj(m)) for (const k of Object.keys(m)) { const p = Math.max(-50, Math.min(50, Math.round(fin(m[k])))); if (one(k) && p && out[one(k)] === undefined) out[one(k)] = p; }
  return out;
};
// The exact adding, for figures of at most four places.
export const add = (a: any, x: any): number => { const b = a == null ? 0 : a, nx = Math.round(x * 10000), nb = Math.round(b * 10000); return nx / 10000 === x && nb / 10000 === b ? (nb + nx) / 10000 : b + x; };
export const inData = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
export const farTitle = (q: any): string => `Far ${q.kpi.title}`;

export function made(p: Part) {
  return {
    stack: p.stackRules, fileplay: p.fileplayRules, periods: p.periodRules, board: p.boardRules({ cols: boardCols, row: boardRow, col: boardCol }), handle: p.handleRules({ one, fin, marks }),
    remark: p.remarkRules({ farTitle: () => farTitle }), order: p.orderRules({ inData }), figures: p.figuresRules({ exact: { add } }),
  };
}

const whole = (v: number): string => `w${Math.round(v * 1000) / 1000}`;
const written = (so?: unknown): Loose => ({
  pct: 'share', spct: 'percent', signed: (m: unknown) => ({ signed: m }), so: so ? (ks: string[]) => Object.fromEntries(ks.map((k, i) => [k, so === 2 && i % 3 === 2 ? null : i * 3])) : undefined,
  at: (o: Loose) => (Object.keys(o).length === 5 ? null : Object.keys(o).reduce((t, k) => t + (+k.slice(0, 4) - 2000) * (1 + +k.slice(5)) * o[k], 0)), year: (m: string) => `Y${m.slice(0, 4)}`, mon: (m: string) => `M${m.slice(5)}`,
});

export function smallAsked(m: ReturnType<typeof made>): Record<string, Record<string, (...given: any[]) => unknown>> {
  const F: Loose = m.figures, O: Loose = m.order, H: Loose = m.handle, P: Loose = m.periods;
  return {
    stack: { ...m.stack }, fileplay: { ...m.fileplay }, board: { ...m.board },
    periods: { ...Object.fromEntries(Object.entries(P).filter(([, f]) => typeof f === 'function')), GROUPS: () => P.GROUPS },
    handle: { NMOVE: () => H.NMOVE, what: (q: unknown, o: Loose | null) => H.what(q, o && o.named ? { ...o, name: (k: string) => `n ${k}` } : o), moves: H.moves, pour: H.pour, poured: H.poured, table: H.table, under: H.under },
    remark: { KINDS: () => m.remark.KINDS, F0: () => m.remark.F0, facts: m.remark.facts, sig: m.remark.sig, name: m.remark.name },
    order: {
      HOWS: () => [O.HOWS, O.ALL], clean: (d: unknown) => O.clean(d, (k: string) => k === 'm'), plain: O.plain, for2: O.for2, which: O.which, moved: O.moved,
      sort: (keys: string[], d: unknown, val: Loose, by: Loose | null, names: Loose, sorter: unknown, hand: unknown) =>
        O.sort(keys, d, { val: (k: string) => val[k], by: by ? (k: string) => by[k] : undefined, name: (k: string) => (k in names ? names[k] : k), sorter: sorter ? (a: string, b: string) => (a < b ? 1 : a > b ? -1 : 0) : undefined, hand }),
    },
    figures: {
      value: F.value, each: F.each, meanOf: F.meanOf, overOf: F.overOf, mid: F.mid, worked: F.worked, hollow: F.hollow, pairs: F.pairs, none: F.none,
      said: (v: number) => F.said(v, whole), nice: (v: number) => F.nice(v, whole),
      mean: (list: unknown[]) => list.reduce((a: unknown, v) => F.mean(a, v), undefined), over: (list: unknown[]) => list.reduce((a: unknown, p) => F.over(a, p), undefined),
      way: (g: string, list: unknown[], asWord?: unknown) => { const W = F.way(g); if (!W) return W; let a: unknown; for (const v of list) a = W.add(a, asWord && W.word ? W.word(v) : v); return [W.name, W.val(a), g === 'diff' || g === 'avg' ? 0 : a]; },
      had: (rows: unknown[], none?: unknown) => F.had(rows, (r: any) => String(r[0]), none ? null : (r: any) => r[1]),
      derive: (c: unknown, q: Loose, so?: unknown) => [F.derive(c, q, written(so)) === q, q],
      deriveFrozen: (c: unknown, q: Loose, so?: unknown) => [F.derive(c, Object.freeze(q), written(so)) === q, q],
      one: (c: unknown, q: Loose, all: unknown) => F.one(c, q, all, written()),
    },
  };
}
