// A table's Total row and its column of change: totals, averages and counts of what a table shows, one rule for a dashboard, a slide and a downloaded file.
// Values in, values out.

type Figure = number | null | undefined;
type Figures = Readonly<Record<string, Figure>>;                      // a member -> its figure; blank: null
type Had = Readonly<Record<string, unknown>> | null | undefined;      // the members that hold a figure at all
export interface Change { a: Record<string, number>; b: Record<string, number>; had: Record<string, number>; none: Record<string, number> }
export interface Column<R> { val(row: R): unknown; fig?: ((row: R) => unknown) | undefined }      // `fig`: the figure as it is shown, where `val` is not

function figureOf<R>(c: Column<R>, r: R): number | null { var v = c.fig ? c.fig(r) : c.val(r); return typeof v === "number" && isFinite(v) ? v : null; }

// Whether the members that hold a figure must be known: a rule colours them, or the Total row averages or counts them.
export function tableCounts(d: { cv?: readonly unknown[] | null; tot?: string }): boolean { return !!((d.cv && d.cv.length) || d.tot === "avg" || d.tot === "count"); }
// What a total row says of one map of figures: their sum (`tot`, the whole's own, where the measure does not add up) or their average.
export function tableWhole(kind: string, ks: readonly string[], map: Figures, tot: Figure, adds: unknown, had: Had): Figure {
  var n = 0, t = 0; if (kind === "count") return null; if (kind === "sum" && !adds) return tot;
  ks.forEach(function (k) { if (map[k] == null || (kind === "avg" && (k === "~" || (had && !had[k])))) return; n++; t += map[k]!; }); return !n ? null : kind === "avg" ? t / n : t;
}
// The months a change is told between: a month a member has no line in is 0; one with nothing in both, or with a blank figure in one, has no change.
export function tableChange(ks: readonly string[], a: Figures, b: Figures, had: Had): Change { var o: Change = { a: {}, b: {}, had: {}, none: {} }; ks.forEach(function (k) { if (a[k] === null || b[k] === null) { o.none[k] = 1; return; } if (a[k] == null && b[k] == null) return; o.a[k] = a[k] || 0; o.b[k] = b[k] || 0; if (!had || had[k]) o.had[k] = 1; }); return o; }
export function tableSeen(a: number, d: number | null | undefined, least: number): boolean { return !!d && (Math.abs(d) >= least || Math.abs(a) < 1 || Math.abs(a + d) < 1); }      // is a change of `d` from `a` said? A small one among large figures is not, one of figures below one always is
// That change in words, with its share of `a`.
export function tableMoved(a: number, d: number | null | undefined, least: number, signed: (d: number) => string, pct: (share: number) => string): string { return d == null ? "\u2013" : tableSeen(a, d, least) ? signed(d) + (a ? "  " + (d >= 0 ? "\u25b2" : "\u25bc") + pct(Math.abs(d / a * 100)) : "  new") : ""; }
// How many of the rows hold a figure; "~", the rest together, is no member.
export function tableCount<R extends { k: string }>(c: Column<R>, list: readonly R[]): number { return list.filter(function (r) { return r.k !== "~" && figureOf(c, r) != null; }).length; }
