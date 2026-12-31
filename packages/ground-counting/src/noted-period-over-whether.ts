// Which period of a page's lines is over, and whether a chart's figure can only grow until its period ends: what the line under a chart is told by. Values in,
// values out: the page's columns, lists and measures are handed in once an engine, the rest is asked each time.

type Loose = Record<string, any>;
type Figure = (line: any) => unknown;
export interface NotedAsk {
  C: Record<string, number>; D: { dims?: Record<string, readonly any[]> }; DIMS: readonly { key: string }[]; MEAS: Record<string, Loose>;      // a column's place in a line, a column's names, the groupings, the measures
  pvFig(measure: Loose): Figure | null; tmOwn(field: string): string; tmDays(field: string): ((line: any) => number | null) | null;
  bookData(): readonly any[] | null | undefined; ntSpan(d: Loose, field: string): readonly any[] | null;      // every line of the source; those under the filters on time alone
  value(figure: unknown): number | null; once<T>(rows: readonly unknown[], key: string, work: () => T): T;
  ready(): boolean; over(stamps: readonly string[], period: string): string | null; day(day: number): string;      // are the rules of a period and of a remark there
}

export function notedRules(ask: NotedAsk) {
  var C = ask.C, D = ask.D, DIMS = ask.DIMS, MEAS = ask.MEAS;
  function ntDays(k: string): readonly any[] | null { return k === "month" ? null : (D.dims || {})[k] || []; }
  // the measures a chart's figure is worked out from, each as it stands by itself; "" one whose rows hold no figure of their own (people, IDs, rows counted): every row counts
  function ntBases(d: Loose): string[] { return [d.m].concat(d.op ? d.mb : d.per || []).map(function (k) { var m = MEAS[k]; if (m && m.way) { k = m.base; m = MEAS[k]; } return m && !m.way && ask.pvFig(m) ? k : ""; }).filter(function (k, i, a) { return a.indexOf(k) === i; }); }
  // the last period over, by each period, of the lines that hold a figure of the measure `b`
  function ntLast(rows: readonly any[], k: string, b: string): Record<string, string> {
    return ask.once(rows, "ntlast|" + k + "|" + b, function () { var l = ntStamps(rows, k, b ? ask.pvFig(MEAS[b]!) : null), o: Record<string, string> = {}; ["d", "w", "m", "q", "y"].forEach(function (g) { var p = ask.over(l, g); if (p !== null) o[g] = p; }); return o; });
  }
  // whether a chart's figure can only grow until its period ends: a count, or a sum of a measure whose rows hold nothing below nought anywhere in the source; never an average, a rate, a
  // smallest or largest, a figure worked out from others. What such a figure has reached in a period that is not over is true already
  function ntGrow(d: Loose): boolean {
    var m = MEAS[d.m], f: any, all: any, val = ask.value; if (!m || d.op || (d.per && d.per.length) || m.made || m.join) return false; if (m.way) return m.way === "count" || m.way === "diff"; if (m.ratio || m.avg) return false;
    if (m.people || m.ids || m.one || m.count || d.m === "rows") return true; f = ask.pvFig(m); all = ask.bookData(); if (!f || !m.sum || !all) return false;
    return ask.once(all, "ntgrow|" + d.m, function () { var i, n = all.length, c = typeof m.colsum === "number" ? m.colsum : typeof m.of === "function" ? null : m.col;
      if (typeof c === "number") { for (i = 0; i < n; i++) if (all[i][c] < 0) return { up: false }; } else for (i = 0; i < n; i++) if (val(f(all[i]))! < 0) return { up: false }; return { up: true }; }).up;      // (its plain column, the same figure: no call a row, of 250,000)
  }
  function ntOver(keys: readonly string[]): Record<string, Record<string, Record<string, string>>> {
    var out: Record<string, Record<string, Record<string, string>>> = {}, all = ask.bookData(), some: any; if (!all || !ask.ready()) return out;
    ["month"].concat(DIMS.map(function (x) { return x.key; })).forEach(function (k) { if (out[k] || C[k] === undefined || !ask.tmOwn(k)) return; some = ask.ntSpan({}, k) || all; out[k] = {}; [""].concat(keys).forEach(function (b) { if (!b || (MEAS[b] && !MEAS[b]!.way && ask.pvFig(MEAS[b]!))) out[k]![b] = ntLast(some, k, b); }); });
    return out;
  }
  // the days, else the months, that lines with a figure (`fig`) hold in a date field, each once
  function ntStamps(rows: readonly any[], k: string, fig?: ((line: any) => unknown) | null): string[] {
    var f = ask.tmDays(k), col = C[k]!, names = ntDays(k), seen: Record<string, number> = {}, i, n, v, val = ask.value; for (i = 0; i < rows.length; i++) { n = f ? f(rows[i]) : null; v = n == null ? rows[i][col] : "d" + Math.floor(n); if (v != null && seen[v] === undefined && (!fig || val(fig(rows[i])) !== null)) seen[v] = 1; }
    return Object.keys(seen).map(function (x) { return f && x.charAt(0) === "d" ? ask.day(+x.slice(1)) : names ? String(names[x as any]) : x; });
  }
  // what is asked of several measures: the first of them that ends ends it. "" nothing is over, null no bound
  function ntLeast(l: readonly (string | null | undefined)[]): string | null { return l.reduce<string | null>(function (a, b) { return b == null ? a : a === null || b < a ? b : a; }, null); }
  return { ntDays: ntDays, ntBases: ntBases, ntLast: ntLast, ntGrow: ntGrow, ntOver: ntOver, ntStamps: ntStamps, ntLeast: ntLeast };
}
