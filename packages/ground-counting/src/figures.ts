// The rules of right figures: an empty cell is no value, never 0; how an average, a count or a smallest is worked out, and what a calculation makes of a chart's figures.
// Values in, values out; the engine's charts, its averaged measures and a downloaded file all ask the same rules.
// A figure read from a file keeps a blank as null: a sum adds nothing for it, an average leaves it out, a count of values does not count it.
// Exact adding is handed in (`ask`). Which figure a group's label shows stands with the chart.

export type State = any;                                              // a value being worked out line by line: only its own way reads it
export interface Way { name: string; word?(v: unknown): string; add(state: State, v: unknown): State; val(state: State): number | null }
export type Figures = Record<string, number | null | undefined>;      // a member -> its figure; blank: null
export interface Series { keys1: string[]; v1: any; m?: any; total?: any }      // members in their order, their figures, their measure and their whole
// How a figure is written: a share, a change in percent, a change of a measure; `so`: a year so far worked out by its own days, asked by the change on the year before.
export interface Written { pct?: any; spct?: any; signed?: any; so?: ((keys: string[]) => Figures) | null | undefined }
export interface WrittenOne extends Written { at(months: Record<string, number>): number | null | undefined; year(m: string): string; mon(m: string): string }      // `at`: the whole of those months
export interface OneFigure { v: number | null; m: any; sub: string }
export interface FiguresAsk { exact?: { add(a: any, x: any): number } | null | undefined }      // none: added as plain numbers

export function figuresRules(ask: FiguresAsk) {
  // a figure or null: null, undefined, "", a text that is not a number and NaN are no value
  function value(v: unknown): number | null {
    if (v === null || v === undefined || v === "") return null;
    var x = typeof v === "number" ? v : typeof v === "string" && /^\s*[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?\s*$/.test(v) ? +v : NaN;
    return isFinite(x) ? x : null;
  }
  // the one question of every list of single rows, in the page and in a downloaded file: does it show this measure, each row with its own figure. What is added up stands there,
  // and a division that is no rate by its name (`m.each`); a rate never stands in them
  function each(m: any): boolean { return !!m && !!(m.sum || m.each); }
  // a column that is one division: the running state [what stands over the line, what stands under it] with one line's pair added (null: that line has no figure and counts in neither);
  // `p` may be such a state itself. `overOf`: the one by the other, `k` the plain number the column was multiplied by; null where nothing stands under the line
  function over(a: any, p: any): number[] { a = a || [0, 0]; if (!p) return a; var add = ask.exact ? ask.exact.add : function (x: number, y: number) { return x + y; }; a[0] = add(a[0], p[0]); a[1] = add(a[1], p[1]); return a; }
  function overOf(a: any, k?: number): number | null { return a && a[1] ? a[0] * (k === undefined ? 1 : k) / a[1] : null; }
  // an average's running state [sum, count of values] with `v` added; a blank changes nothing; `v` may be such a state itself
  function mean(a: any, v: any): number[] { a = a || [0, 0]; if (Array.isArray(v)) { a[0] += v[0]; a[1] += v[1]; return a; } var x = value(v); if (x !== null) { a[0] += x; a[1]++; } return a; }
  // the ways a value is worked out other than its sum: `add` one line's figure (null: none) to a running state, `val` its figure, the pivot's for the same lines
  var WAYS: Record<string, Way> = {
    avg: { name: "Average of ", add: function (a: any, v: any) { a = a || [undefined, 0]; var x = value(v); if (x !== null) { a[0] = ask.exact ? ask.exact.add(a[0], x) : (a[0] || 0) + x; a[1]++; } return a; }, val: function (a: any) { return a && a[1] ? a[0] / a[1] : null; } },
    count: { name: "Count of ", add: function (a: any, v: any) { return (a || 0) + (value(v) === null ? 0 : 1); }, val: function (a: any) { return a || 0; } },
    diff: { name: "Different ", word: function (v: any) { return "\u0001" + v; }, add: function (a: any, v: any) { a = a || new Map(); var x = typeof v === "string" && v.charAt(0) === "\u0001" ? v : value(v); if (x !== null) a.set(x, 1); return a; }, val: function (a: any) { return a ? a.size : 0; } },
    min: { name: "Smallest ", add: function (a: any, v: any) { var x = value(v); return x === null ? (a === undefined ? null : a) : a == null || x < a ? x : a; }, val: function (a: any) { return a == null ? null : a; } },
    max: { name: "Largest ", add: function (a: any, v: any) { var x = value(v); return x === null ? (a === undefined ? null : a) : a == null || x > a ? x : a; }, val: function (a: any) { return a == null ? null : a; } } };
  // an average under a hundred that is no whole figure, in words: "46.7", under the pointer "46.67"; null: it is written as its measure is
  function mid(v: any, far?: unknown): string | null { return typeof v === "number" && Math.abs(v) < 100 && v % 1 ? (far ? v.toFixed(2).replace(/0$/, "") : v.toFixed(1)) : null; }
  function way(g: string): Way | null { return WAYS[g] || null; }
  function meanOf(a: any): number | null { return a && a[1] ? a[0] / a[1] : null; }
  // the members that hold a figure at all, a member -> 1 (`key` a line's member, `of` its figure): one whose cells are all empty is no figure, never 0;
  // null without `of` (a measure that is no figure of one line)
  function had<R>(rows: readonly R[], key: (r: R) => string, of?: ((r: R) => unknown) | null): Record<string, number> | null { if (!of) return null; var has: Record<string, number> = {}; rows.forEach(function (r) { if (value(of(r)) !== null) has[key(r)] = 1; }); return has; }
  // a rate's or a share's own figure in words: two decimals under ten, one under a hundred, whole from there, one below one by the rule of a small figure (`whole`: how the page writes a figure)
  function said(v: number, whole: (v: number) => string): string { var a = Math.abs(v); return a >= 100 || a < 1 ? whole(v) : v.toFixed(a >= 10 ? 1 : 2).replace(/\.?0+$/, ""); }
  // a measure worked out from two totals: "per" a divided by b, "sub" less, "mul" times, "pct" as a percent of; null where nothing divides
  function worked(op: string, a: any, b: any): number | null { a = a || 0; b = b || 0; return op === "sub" ? ask.exact!.add(a, -b) : op === "mul" ? a * b : b ? (op === "pct" ? a / b * 100 : a / b) : null; }
  // is such a 0 no figure at all: worked out of a first part (or, of a product, either part) that has none; a map asks it of every country, so that one without a figure never stands as 0
  function hollow(op: string, v: unknown, a: unknown, b: unknown): boolean { return v === 0 && (a == null || (op === "mul" && b == null)); }
  // how such a figure is written, without its sign: whole from ten thousand, else three figures
  function nice(v: number, whole: (v: number) => string): string { var a = Math.abs(v); return a >= 1e4 ? whole(a) : a >= 100 ? a.toFixed(0) : a >= 10 ? a.toFixed(1) : a && a < 1 ? whole(a) : a.toFixed(2); }
  function last(k: string): string { return (+k.slice(0, 4) - 1) + k.slice(4); }      // the same month a year before
  // whether anything is compared at all among these periods: the one before ("prev"), the same a year before ("yoy"; of the last one alone: "lasty"), both sides of a year so far ("far": "a" and "b")
  function pairs(how: string, keys: readonly string[]): boolean { return how === "lasty" ? keys.length > 0 && keys.indexOf(last(keys[keys.length - 1])) >= 0 : how === "yoy" ? keys.some(function (k) { return keys.indexOf(last(k)) >= 0; }) : how === "far" ? keys.indexOf("a") >= 0 && keys.indexOf("b") >= 0 : keys.length > 1; }
  // a calculation over the members of `q`, their order as they stand: run, share, ma3, ma6, ytd, ytdy, prev, prevp, yoy, yoyp. It writes `v1`, `keys1`, `m` and `total` of `q` anew.
  // Sums that may not be written into (the ledger freezes what it keeps) stay as they are
  function derive(c: string | null | undefined, q: Series, K: Written): Series {
    var keys = q.keys1, v = q.v1, out: any = {}, m = q.m, add = ask.exact!.add, num = function (a: any) { return a || 0; }; if (!c) return q;
    var into: any = Object.isFrozen(q) ? {} : q;      // where the answer is written
    if (c === "run") { var s = 0; keys.forEach(function (k) { s = add(s, num(v[k])); out[k] = s; }); }
    else if (c === "share") { keys.forEach(function (k) { out[k] = q.total && v[k] != null ? v[k] / q.total * 100 : null; }); into.m = K.pct; into.total = q.total ? 100 : null; }
    else if (c === "ma3" || c === "ma6") {
      var w = c === "ma3" ? 3 : 6;
      keys.forEach(function (k, i) { out[k] = null; if (i < w - 1) return; var t = 0, cnt = 0; for (var j = i - w + 1; j <= i; j++) if (v[keys[j]] != null) { t = add(t, v[keys[j]]); cnt++; } if (cnt) out[k] = t / cnt; });
      into.total = null; into.keys1 = keys.filter(function (k) { return out[k] != null; });
    }
    else if (c === "ytd" || c === "ytdy") {
      var run: any = {}, yr = "", acc = 0, so = c === "ytdy" && K.so ? K.so(keys) : null; keys.forEach(function (k) { if (k.slice(0, 4) !== yr) { yr = k.slice(0, 4); acc = 0; } acc = add(acc, num(v[k])); run[k] = so ? so[k] : acc; });
      if (c === "ytd") out = run;
      else { keys.forEach(function (k) { var was = run[last(k)]; out[k] = was == null || run[k] == null ? null : add(run[k], -was); }); into.m = K.signed(m); into.keys1 = keys.filter(function (k) { return out[k] != null; }); }
      into.total = null;
    }
    else {
      var pct = c === "prevp" || c === "yoyp";
      keys.forEach(function (k, i) {
        var was = c === "prev" || c === "prevp" ? (i ? v[keys[i - 1]] : null) : v[last(k)];
        out[k] = was == null || v[k] == null ? null : pct ? (was ? (v[k] / was - 1) * 100 : null) : add(v[k], -was);
      });
      into.m = pct ? K.spct : K.signed(m); into.total = null;
      if (c === "yoy" || c === "yoyp") into.keys1 = keys.filter(function (k) { return out[k] != null || v[last(k)] === null || (v[k] === null && v[last(k)] !== undefined); });      // months with nothing a year before have no change to show; one whose figure is blank on either side stands there and says that it has none
    }
    into.v1 = out; return q;
  }
  // the same of one figure (`q` its months, `all` its whole): avg, prev, prevp, yoy, yoyp
  function one(c: string, q: Series, all: number | null | undefined, K: WrittenOne): OneFigure {
    var m = q.m, ks = q.keys1, end = ks[ks.length - 1]; function change(a: any, b: any, pct: unknown) { return a == null || b == null ? null : pct ? (a ? (b / a - 1) * 100 : null) : b - a; }
    if (c === "avg") return { v: ks.length && all != null ? all / ks.length : null, m: m, sub: "average of " + ks.length + (ks.length === 1 ? " month" : " months") };
    if (c === "prev" || c === "prevp") {
      if (ks.length < 2) return { v: null, m: m, sub: "needs two months under these filters" };
      return { v: change(q.v1[ks[ks.length - 2]], q.v1[end], c === "prevp"), m: c === "prevp" ? K.spct : K.signed(m), sub: K.year(end) + " on " + K.mon(ks[ks.length - 2]) };
    }
    if (!end) return { v: null, m: m, sub: "" };
    var year = end.slice(0, 4), now: Record<string, number> = {}, was: Record<string, number> = {}, before = String(+year - 1); ks.forEach(function (k) { if (k.slice(0, 4) === year) { now[k] = 1; was[before + k.slice(4)] = 1; } });
    var a = K.at(was), b = K.at(now); if (a == null) return { v: null, m: m, sub: "no lines from " + before + " under these filters" };
    return { v: change(a, b, c === "yoyp"), m: c === "yoyp" ? K.spct : K.signed(m), sub: year + " to date on the same months of " + before };
  }
  // why a calculation has nothing to show; `by`: it runs over quarters, weeks ..., not over months
  function none(c: string, by?: unknown): string { return c === "yoy" || c === "yoyp" || c === "ytdy" ? "No lines from a year before under these filters, so there is no change to show." : c === "ma3" || c === "ma6" ? "A moving average of " + (c === "ma3" ? 3 : 6) + (by ? " needs that many of them under these filters." : " months needs that many months under these filters.") : ""; }
  return { worked: worked, hollow: hollow, nice: nice, derive: derive, pairs: pairs, one: one, none: none, value: value, way: way, mid: mid, mean: mean, meanOf: meanOf, each: each, over: over, overOf: overOf, had: had, said: said };
}
