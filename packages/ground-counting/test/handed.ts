// What the old lines were handed when their answers were recorded: small rules that stand in for parts which have not moved. The recorded answers hold for these alone.
import type { Ask, Difference, Naming, Periods, Slices, SourceAsk, sourcesRules } from '../src/index.ts';

// A day's or a month's period, as the rule of periods names it.
export const periods: Periods = {
  key(day, g) {
    const y = day.slice(0, 4), m = Number(day.slice(5, 7));
    if (g === 'y') return y;
    if (g === 'q') return `${y}-Q${Math.ceil(m / 3)}`;
    if (g === 'w') { const t = new Date(`${day}T00:00:00Z`); return new Date(t.getTime() - ((t.getUTCDay() + 6) % 7) * 86400000).toISOString().slice(0, 10); }
    return g === 'd' ? day : day.slice(0, 7);
  },
};
// Names by their letters; an empty cell of a file is the name "Not given", which says nothing.
export const naming: Naming = {
  filters: { bare: (name) => (name === 'Not given' ? '' : name) },
  names: { places: (_first, names) => new Map([...names].sort().map((n, i) => [n, i])) },
};
// What a comparison of two states asks of the data sources and the formulas, in short: names as they are, an address as a sheet writes it.
export const ask: Ask = {
  sources: {
    ownKey: (c) => (c.kind === 'calc' || c.kind === 'fm' ? 'f' : 'g') + c.id,
    rowsOf: (d) => (d.rows as unknown[]).length,
    headAt: (d) => d.source?.head ?? 0,
    rowsAt: (d) => d.sheet?.at ?? null,
    labelled: (head) => { const had: Record<string, number> = {}; return head.map((t, i) => { const n = t.trim() || `Column ${i + 1}`; had[n] = (had[n] ?? 0) + 1; return had[n] === 1 ? n : `${n} ${had[n]}`; }); },
    look: { clean: (l, keys) => (l.order ? { order: [...l.order.filter((k: string) => keys.includes(k)), ...keys.filter((k) => !l.order.includes(k))] } : {}) },
    renamed: (d) => ({ labels: { ...d.labels, ...d.names } }),
    cells: (d, o) => [...(o.head ? [d.cols.map((c: string) => d.labels[c] ?? c)] : []), ...d.rows.slice(o.from, o.to).map((r: unknown[]) => r.map((v) => (v == null ? '' : String(v))))],
    laidOver: (k) => (r, c) => (k.ov ?? []).some(([r0, c0, n, m]: number[]) => r >= r0! && r < r0! + n! && c >= c0! && c < c0! + m! && (r !== r0 || c !== c0)),
    formula: (d, key) => { const c = (d.calc ?? []).find((x: { id: string }) => key.endsWith(x.id)); return c?.fm ? { say: [c.fm] } : null; },
  },
  formula: { addr: (r, c) => String.fromCharCode(65 + c) + (r + 1), spoken: (t) => t.toLowerCase() },
};
// Many rows in one run, and an answer that is there at once.
type Now<T> = { then<U>(f: (v: T) => U | Now<U>): Now<U>; v: T };
const now = <T>(v: T): Now<T> => ({ v, then: (f) => { const x = f(v) as { then?: unknown }; return (x && typeof x.then === 'function' ? x : now(x)) as Now<never>; } });
export const slices = ((n: number, size: number, step: (from: number, to: number) => void) => { for (let a = 0; a < n; a += size) step(a, Math.min(n, a + size)); return now(0); }) as unknown as Slices;
// All a difference says, written flat: its counts, looks and steps, each row and column, and what stood in every cell before.
export function flat(given: unknown): unknown {
  const d = (given as Now<Difference>).v, keys = [...'abcdefgh', 'f1', 'g2', '#0', '#1', '#2'], rows = Array.from({ length: 14 }, (_, r) => r), some = (l: [unknown, unknown][]) => l.filter((x) => x[1]);
  return { counts: d.counts, looks: d.looks, steps: d.steps, rows: some(rows.map((r) => [r, d.row(r)])), cols: some(keys.map((c) => [c, d.col(c)])), before: rows.flatMap((r) => some(keys.map((c) => [r + c, d.before(r, c)]))), names: keys.map(d.name),
    gone: rows.flatMap((r) => d.row(r)?.out ?? []).map((i) => d.gone(i)) };
}
// What the rules of a data source ask of the source and the page, in short.
export const standing: SourceAsk = {
  ownKey: ask.sources.ownKey,
  keyNow: (d, key) => (d.cols.includes(key) ? key : d.keys?.[key]),
  renamed: (d) => (d.names ? { ...d, labels: { ...d.labels, ...d.names } } : d),
  fmStands: (d, c) => (String(c.fm).match(/\{([^}]+)\}/g) ?? []).every((k) => d.cols.includes(k.slice(1, -1))),
  perKept: (d, key) => d.forms?.[key]?.k === 'pct',
  written: (name) => (name == null || name === 'Not given' ? '' : String(name)),
  page: () => true,
  rated: (name, o) => /rate|price/i.test(name) || (o.op === '/' && !(o.two && o.amount)),
  signed: (name) => /^\$/.test(String(name)),
  namesAt: (rows) => { const full = rows.map((r) => r.filter((t) => t !== '' && t != null).length); return full.indexOf(Math.max(...full)); },
  wides: () => true, wide: (t) => /^=SORT/.test(String(t)), before: (t) => /OLD/.test(String(t)), colAZ: (n) => String.fromCharCode(65 + n),
  first: (groupings, rows) => groupings.find((g) => g.n > 1 && g.n < rows)?.k ?? '',
  once: (_rows, _key, make) => make(),
  datarules: () => ({ check: (table, checks) => (checks as unknown[]).map((c) => [c, table.rows.length, table.cols.length]), clean: (l) => (Array.isArray(l) ? l.filter(Boolean) : []), health: (l) => ({ pass: (l as unknown[]).length, found: 0 }) }),
};
// The same rules asked with values alone, so that a question can be kept: what is handed in as a function, or given back as one, is written out over a small sheet.
export function byValues(r: ReturnType<typeof sourcesRules>) {
  const grid = <T>(f: (row: number, column: number) => T): T[][] => [0, 1, 2, 3, 4, 5].map((i) => [0, 1, 2, 3].map((j) => f(i, j)));
  return {
    ranges: r.ranges, chosen: r.chosen, hand: r.hand, perOf: r.perOf, perMade: r.perMade, handKind: r.handKind, isRate: r.isRate, ratio: r.ratio, divided: r.divided, derive: r.derive, beside: r.beside, labelled: r.labelled, piled: r.piled, piledSaid: r.piledSaid,
    twins: r.twins, anewHolds: r.anewHolds, twinsSaid: r.twinsSaid, headLow: r.headLow, rowsAt: r.rowsAt, headAt: r.headAt, fillsKept: r.fillsKept, refilled: r.refilled, sameFormula: r.sameFormula, headFirst: r.headFirst, headRow: r.headRow, editsKept: r.editsKept, editsSaid: r.editsSaid,
    edited: r.edited, replaceSaid: r.replaceSaid, editedSaid: r.editedSaid, brief: r.brief, briefOf: r.briefOf, rowsOf: r.rowsOf, issuesOf: r.issuesOf, health: r.health, healthOf: r.healthOf,
    links: (d: object | null, others: Record<string, object> | null) => r.links(d, others && ((id: string) => others[id])),
    alike: (a: unknown, b: unknown) => { const f = r.alike(a, b); return grid(f); },
    edits: (a: unknown, b: unknown, o?: { top?: number; end?: number; formulas?: [number, number][] } | null) => r.edits(a, b, o && { ...o, ...(o.formulas ? { follows: (_r0: number, _c0: number, r1: number, c1: number) => o.formulas!.some(([i, j]) => i === r1 && j === c1) } : {}) }),
    laidOver: (k: object | null) => { const f = r.laidOver(k); return grid(f); },
    headless: (rows: unknown[][], h: number, word: string | undefined, known: string[] | null, holds: number[]) => r.headless(rows, h, { ...(word ? { word } : {}), ...(known ? { known: (c: number) => known[c] ?? '' } : {}), holds: (c: number) => holds.includes(c) }),
    said: () => [r.PILED, r.PILED_ADD, r.PILED_DOWN, r.KEEP_MINE],
  };
}
