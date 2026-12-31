// The period each line of a page falls in, where a chart counts its date by the year, quarter, month, week or day. Values in, values out: the page's columns and
// lists are handed in once an engine; what can change while the page runs is asked each time.

export interface Grouped { at: Int32Array; keys: string[]; n: number }
export interface TimesAsk {
  C: Record<string, number>; D: { dims: Record<string, readonly any[]> }; X: { M?: readonly string[] };      // a column's place in a line, the names of a column, the page's months
  DIM: Record<string, { tm?: { k: string; g: string; w?: string } }>;                              // a grouping; `tm`: a date field `k` by its period `g`
  tmDays(field: string): ((line: any) => number | null) | null;                                    // a line -> the day its date gave
  lag(): boolean;                                                                                   // is a chart drawn a year back
  periods(): { day(day: number): string; key(date: any, period: string): any; of(key: any, way?: string): string };
  once<T>(rows: readonly unknown[], key: string, work: () => T): T;
}

export function timesRules(ask: TimesAsk) {
  var C = ask.C, D = ask.D, X = ask.X, DIM = ask.DIM;
  // The period of a line under such a key, each day and month worked out once.
  function tmFn(dim: string): (line: any) => string | null {
    var PE = ask.periods(), p = DIM[dim]!.tm!, day = p.g === "w" || p.g === "d" ? ask.tmDays(p.k) : null, col = C[p.k]!, names = p.k === "month" ? null : D.dims[p.k]!, seen = new Map<unknown, string>(), lag = ask.lag();
    return function (r: any) {
      var n = day ? day(r) : null, raw = n == null ? r[col] : null, id = n == null ? "m" + raw : Math.floor(n), v, b: any; if (n == null && raw == null) return null;
      v = seen.get(id); if (v === undefined) { b = n != null ? PE.day(id as number) : names ? names[raw] : typeof raw === "number" ? (X.M || [])[raw] : raw; if (lag && n != null) b = (+b.slice(0, 4) + 1) + b.slice(4); v = PE.of(PE.key(b, p.g), p.w); seen.set(id, v); } return v;      // (`lag`: a year before under its own days, the lens)
    };
  }
  // The page's lines as that period's members, for a sum down the columns (`colsOf`): once per list of every line
  function tmGroup(every: readonly any[], dim: string): Grouped {
    return ask.once(every, "tm|" + dim, function () {
      var f = tmFn(dim), at = new Int32Array(every.length), keys: string[] = [], ix = new Map<string, number>(), i, v, n; for (i = 0; i < every.length; i++) { v = f(every[i]); if (v == null) { at[i] = -1; continue; } n = ix.get(v); if (n === undefined) { n = keys.length; ix.set(v, n); keys.push(v); } at[i] = n; }
      return { at: at, keys: keys, n: keys.length };
    });
  }
  return { tmFn: tmFn, tmGroup: tmGroup };
}
