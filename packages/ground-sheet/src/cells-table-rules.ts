// The rules of every table, on a slide, on a dashboard and in a data source: its merged and hidden cells, colour by value, its filters, its groups with
// their totals, what each cell says, words found and given way, and a table made before per cents had one meaning, read the new way.
// Two closed sets of rules stand under them: how a figure and a day are read and written (`figuresDates`), and the cleaners (`cellsCleaners`). The three
// ask each other through `given`, which also holds what the canvas and the page hand in. Nothing is kept here between two calls but that.
import { cellsCleaners } from '@madav-studio/ground-values';
import { figuresDates, flat } from '@madav-studio/ground-figures';
import type { Cell, Figure, FiguresAsk, FormulaRules, Loose, Raw, Said, SignSaid, Table } from '@madav-studio/ground-figures';
import type { CleanersAsk } from '@madav-studio/ground-values';

// Which rows and columns are hidden by hand, and how many; for each cell the cell that shows there ([row, column]).
export interface Hidden { r: Record<number, 1>; c: Record<number, 1>; nr: number; nc: number }
export type Cover = [row: number, column: number][][];
// Which rows show: `n` of `of`, `on` how many filters act, on which columns; `hid` rows hidden by hand; `merged`: a cell over several rows, so no row is left out.
export interface Shown { rows: boolean[]; n: number; of: number; on: number; cols: Record<number, string>; hid?: number; merged?: boolean }
// A group of rows, from `a` to before `b`, by the words they share, with the cells of its own row; `shutRow`: the rows that shut groups leave out.
export interface Group { a: number; b: number; key: string; n: number; shut: boolean; cells: Cell[] }
export interface Groups extends Array<Group> { shutRow: Record<number, 1> }
// A column coloured by value: its figures a row, the least, the most and the largest of them, and what each row's cell is.
export interface Lit { r: Raw; k: string; vals: (Figure | null)[]; lo: number; hi: number; big: number; on: Raw[]; thr?: number | null; many?: (words: string) => number }
// A value a column's filter offers: its words, as the cell shows them, how many rows hold it, and what it is put in order by.
export interface Value { t: string; say: string; n: number; k: string }
// What is looked for: whether words hold it, and the words with it given way.
export interface Match { cell?: boolean; hit(t: unknown): boolean; put(t: unknown, by: string): string }
// What a rule of the app's filter asks of a cell's words.
export interface Asked { name(t: unknown): string; val(t: unknown): number | null; day(t: unknown): number | string | null; top?: string; now?: string; at?: (row: number) => string }
type Read = { own: boolean; h: boolean; was: { t: string; x: Figure | null; v: number | null }; v: number | null; t: string; per: boolean };

// What the canvas hands in (`reads`), asked when a rule is first used, for the canvas reads its parts in order.
export type FromCanvas = Pick<CleanersAsk, 'LIMITS' | 'CELLS' | 'isObj' | 'num' | 'whole' | 'words' | 'colour' | 'fmt' | 'runs'> & Pick<FiguresAsk, 'RUNS_ON' | 'tres'> & {
  orderOf(asked: { keys: string[] }): number[];                       // the app's one rule of an order: which place comes first, second ...
};
// What the sheet hands in as the rules are made: which columns are averaged and which are added up (its own rules), a table's styles and signs (drawing, not of
// the ground), and what the page holds, asked each time: some of it comes later, some never does.
export interface TableAsk {
  averagedIn(q: Table, column: number): boolean; averagesOf(q: Table): number[]; addedOf(q: Table): number[] | undefined;
  readonly HAIR: number; readonly FIRM: number; readonly RULE: number; readonly TSTYLES: CleanersAsk['TSTYLES']; readonly TSTYLE: Loose; signOf(s: string): string;
  readonly page: FiguresAsk['page'] & CleanersAsk['page'] & { kpiHost(): Loose | undefined; cells(): Raw; formula(): FormulaRules };
}
type Held = FromCanvas & TableAsk & FiguresAsk & CleanersAsk;

export function cellsTableRules(ask: TableAsk) {
  var from: (() => FromCanvas) | null = null, got = false, given = Object.assign({}, ask) as { -readonly [K in keyof Held]: Held[K] };
  function ready() {
    if (got) return; var H = from!();
    given.LIMITS = H.LIMITS; given.CELLS = H.CELLS; given.RUNS_ON = H.RUNS_ON; given.isObj = H.isObj; given.num = H.num; given.whole = H.whole; given.words = H.words; given.colour = H.colour; given.fmt = H.fmt; given.runs = H.runs; given.orderOf = H.orderOf; given.tres = H.tres;
    got = !!given.RUNS_ON;      // asked again until the last part of the canvas is there
  }
  var figures = figuresDates(given), cleaners = cellsCleaners(given);
  var MON = figures.MON, DAY0 = figures.DAY0, hundred = figures.hundred, isPer = figures.isPer, tdec = figures.tdec, tperIn = figures.tperIn, signed = figures.signed, respell = figures.respell,
    tnum = figures.tnum, tfig = figures.tfig, tkey = figures.tkey, tfmt = figures.tfmt, tdate = figures.tdate, tbody = figures.tbody, said1 = figures.said1, tsum0 = figures.tsum0, tadd = figures.tadd,
    tsumOf = figures.tsumOf, tword = figures.tword, thow = figures.thow, FORMULA = figures.FORMULA;
  var CVS = cleaners.CVS, FLS = cleaners.FLS, HOUR = cleaners.HOUR, MO = cleaners.MO, tidy = cleaners.tidy, dayAlone = cleaners.dayAlone, monthKey = cleaners.monthKey;
  var TMIN = 0.15;                                                   // the least a column that shares what is left is given, in inches
  var TPAD = [0.05, 0.08, 0.05, 0.08];                               // a cell's margins where the table says none (`cpad`: top, right, bottom, left, in inches)
  // A table's switches: a header row, banded rows, a total row, a first and a last column, banded columns.
  var TPARTS = ["head", "band", "total", "fcol", "lcol", "bcol"];     // a table's switches: a header row, banded rows, a total row, a first and a last column, banded columns
  // The names of a cell's own look, and its four edges.
  var CELL_F = ["font", "pt", "fw", "b", "i", "u", "s", "c", "hl", "case", "al", "an", "lh", "fill", "fill2", "dir", "list", "wrap", "ind"], SIDES = ["t", "r", "b", "l"];
  // How high and how wide words stand at an angle, in letters' heights.
  function slant(t: unknown): number { return Math.round((String(t || "").length * 0.52 + 1.25) * 7.0711) / 10; }
  // The rows and columns hidden by hand, as they act: no row where a cell reaches across rows, no column a merged cell reaches across, and one column always shows.
  function thid(q: Raw): Hidden {
    var R = Array.isArray(q.rows) ? q.rows : [], n = R.length, m = n ? R[0].length : 0, out: Hidden = { r: {}, c: {}, nr: 0, nc: 0 }, i, j;
    if (!n || (!Array.isArray(q.hr) && !Array.isArray(q.hc))) return out;
    var span: Loose = {}, tall = false;
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) { var c = R[i][j] || {}; if ((c.rs || 1) > 1) tall = true; for (var k = 1; k < (c.cs || 1); k++) { span[j + k] = 1; span[j + k - 1] = 1; } }
    var B = tbody(q);
    if (!tall) (q.hr || []).forEach(function (r: number) { if (r >= B[0] && r < B[1] && !out.r[r]) { out.r[r] = 1; out.nr++; } });
    (q.hc || []).forEach(function (c: number) { if (c >= 0 && c < m && !span[c] && !out.c[c] && out.nc < m - 1) { out.c[c] = 1; out.nc++; } });
    return out;
  }
  // For each cell the cell that shows there: itself, or the merged cell it lies under.
  function tcover(q: Raw): Cover {
    var rows: Cell[][] = Array.isArray(q.rows) ? q.rows : [], m: Raw[][] = rows.map(function (r) { return r.map(function () { return null; }); });
    rows.forEach(function (r, ri) {
      r.forEach(function (c, ci) {
        if (m[ri][ci]) return;
        for (var i = ri; i < Math.min(rows.length, ri + (c.rs || 1)); i++) for (var j = ci; j < Math.min(r.length, ci + (c.cs || 1)); j++) if (!m[i][j]) m[i][j] = [ri, ci];
      });
    });
    return m;
  }
  // A table made before "25%" was the figure 0.25 (it has no mark `pc`), read once the new way: what it shows stays, word for word.
  // - A plain figure under a per cent form gets its sign, so its figure is 0.25. A formula is not touched: its result was a per cent already.
  // - A form says `h` (in hundredths, as before) where the new reading would show or work out another figure.
  // - What names those words goes along: a filter's values, the groups shut, a list's values. A limit is divided by 100 where that lets the same cells through.
  // - What no reading gives again: a filter by condition is kept as the values it showed, a total as the words it showed.
  function tmend(o: Raw, L?: Raw): Raw {
    var R0: Raw[] = given.isObj(o) && Array.isArray(o.rows) ? o.rows : [], per = function (c: Raw) { return given.isObj(c) && ((given.isObj(c.nf) && c.nf.k === "pct") || String(c.t || "").indexOf("%") >= 0 || String(c.fm || "").indexOf("%") >= 0); };
    if (!R0.some(function (r) { return Array.isArray(r) && r.some(per); })) return o;
    var q = tidy(o, L), R = q.rows, B = tbody(q), m = R[0].length, n = R.length, cov = tcover(q), reads = FORMULA().columns(q), i, j: number;
    var own = function (i: number, j: number) { return cov[i]![j]![0] === i && cov[i]![j]![1] === j; }, foot = function (i: number) { return !!q.total && n > 1 && i === n - 1; };
    var was = given.tres(q).rows.map(function (r) { return r.map(function (c) { var t = String(c.t || ""), x = tnum(t); return { t: t, x: x, v: !x ? null : x.pct ? hundred(x.v) : x.v }; }); });
    for (j = 0; j < m; j++) {
      var ticks = (q.dv || []).some(function (r: Raw) { return r.c === j && r.k === "tick"; }), bare: Raw = [], had: Loose = {};
      var worded = (q.fl || []).some(function (f: Raw) { return f.c === j && f.k === "v"; }) || (q.cv || []).some(function (r: Raw) { return r.c === j && r.k === "dup"; }) || (!!q.gb && q.gb.c === j);
      for (i = 0; i < n; i++) had[was[i][j].t.trim()] = 1;
      for (i = 0; i < n; i++) {
        var c: Raw = R[i][j], x = was[i][j].x, k = c.nf && c.nf.k; if (!own(i, j) || !k || k === "date" || (typeof c.fm === "string" && !c.ff)) continue;
        if (k !== "pct") { if (x && x.pct) c.nf.h = 1; continue; }
        if ((x && x.pct) || (ticks && i >= B[0] && i < B[1])) continue;
        if (!x) { if (!foot(i)) bare.push(c); continue; }
        var to = signed(c.t, x); if (worded && had[to.trim()]) to = to.replace("%", " %");      // the same figure typed both ways is two values of a filter still
        respell(c, to); if (c.nf.d == null && tnum(to)!.d !== x.d) c.nf.d = x.d; bare.push(c); bare.any = 1;
      }
      if (bare.any && (reads[j] || q.ln)) bare.forEach(function (c: Raw) { c.nf.h = 1; });
    }
    var T = given.tres(q).rows, cells = function (c: number) {
      var out: Read[] = []; for (var i = B[0]; i < B[1]; i++) { var a = cov[i][c], y = T[a[0]][a[1]], x = tnum(y.t); out.push({ own: own(i, c), h: y.r === "h", was: was[a[0]][a[1]], v: x ? x.v : null, t: String(y.t || "").trim(), per: (!!y.nf && y.nf.k === "pct") || (!!x && x.pct) }); } return out;
    };
    var lets = function (r: Raw, v: number | null, k: number) { var o = r.op || r.k; return v !== null && (o === "gt" ? v > r.a / k : o === "lt" ? v < r.a / k : v >= r.a / k && v <= r.b / k); };
    var limit = function (r: Raw, l: Read[]) {                                     // a limit read the way that lets the same cells through; whether one does
      var same = function (k: number) { return l.every(function (y) { return lets(r, y.was.v, 1) === lets(r, y.v, k); }); }, k = !l.some(function (y) { return y.per; }) || (!same(100) && same(1)) ? 1 : 100, ok = same(k);
      if (ok || r.op) { r.a /= k; if (r.b != null) r.b /= k; } return ok;
    };
    var said = function (list: string[], l: Read[]) {                                   // words as the cells that held them say them now
      var out: string[] = []; list.forEach(function (v) {
        var held = l.filter(function (y) { return y.was.t.trim() === v; }), x = held.length ? null : tnum(v);
        (held.length ? held.map(function (y) { return y.t; }) : [x && !x.pct && l.length && l.every(function (y) { return y.per; }) ? signed(v, x) : v]).forEach(function (t) { if (out.indexOf(t) < 0) out.push(t); });
      }); return out;
    };
    (q.cv || []).forEach(function (r: Raw) { if (r.k === "hi" && r.op !== "has") limit(r, cells(r.c).filter(function (y) { return y.own && !y.h; })); });
    if (q.fl) q.fl = q.fl.map(function (f: Raw) {
      var l = cells(f.c); if (f.k === "v") { f.v = said(f.v, l); return f; }
      var figs = function (at: (y: Read) => number | null) { return l.map(at).filter(function (v) { return v !== null; }); }, old = function (y: Read) { return y.was.v; }, now = function (y: Read) { return y.v; }, t0 = f.k === "top" ? flTop(f, figs(old)) : 0, t1 = f.k === "top" ? flTop(f, figs(now)) : 0;
      var let0 = function (y: Read) { return f.k === "top" ? y.was.v !== null && y.was.v >= t0 : lets(f, y.was.v, 1); };
      return (f.k === "top" ? l.every(function (y) { return let0(y) === (y.v !== null && y.v >= t1); }) : limit(f, l)) ? f : { c: f.c, k: "v", v: said(l.filter(let0).map(function (y) { return y.was.t.trim(); }), l) };
    });
    (q.dv || []).forEach(function (r: Raw) { if (r.k === "list") r.v = said(r.v, cells(r.c)); });
    if (q.gb && q.gb.shut) q.gb.shut = said(q.gb.shut, cells(q.gb.c));
    if (q.total && n > 1) for (var S = tshow(q).rows, z = 0; z < m; z++) {
      var tc = R[n - 1][z], S0 = tsum0(), S1 = tsum0(), d0 = 0; if (!own(n - 1, z) || said1(T[n - 1][z])) continue;
      for (i = B[0]; i < B[1]; i++) if (own(i, z) && S[i]) { var y = T[i][z], w = was[i][z]; tadd(S1, y); if (w.x) d0 = Math.max(d0, y.nf && y.nf.d != null ? y.nf.d : w.x.d), tadd(S0, { t: w.t, nf: y.nf && Object.assign({}, y.nf, { h: undefined }) }, Object.assign({}, w.x, { v: w.v })); }
      if (!(S1 = tsumOf(S1) as Raw)) continue;
      var nf: Raw = tc.nf || S0.like!.nf, p = nf && nf.k !== "date" ? nf.k === "pct" : S0.like!.x.pct, old = tfmt({ v: p ? S0.v / 100 : S0.v, d: d0, pre: S0.like!.x.pre, suf: S0.like!.x.suf, pct: p, grp: S0.grp }, nf && nf.k !== "date" ? Object.assign({}, nf, { d: nf.d != null ? nf.d : nf.k === "short" ? undefined : d0 }) : null);
      if (tc.nf && tword(tc, null, S1 as Raw).t !== old) tc.nf.h = 1;
      if (tword(tc, null, S1 as Raw).t !== old) { delete tc.nf; tc.t = old; }
    }
    return q;
  }
  // What every cell of a table says, its column's total in the total row: read by the drawing, the presentation file and the editing screen, so they agree.
  function tsay(q: Raw, o?: SignSaid | null): Said[][] {
    q = given.tres(q);                                                      // every formula's result as its cell's words
    var R = Array.isArray(q.rows) ? q.rows : [], n = R.length, m = n ? R[0].length : 0, cov = tcover(q), B = tbody(q), sums: Raw[] = [], out: Said[][] = [], TK: Loose = {}, i, j;
    (Array.isArray(q.dv) ? q.dv : []).forEach(function (r: Raw) { if (r && r.k === "tick") TK[r.c] = 1; });
    var own = function (r: number, c: number) { return cov[r]![c]![0] === r && cov[r]![c]![1] === c; };
    if (q.total && n > 1) for (j = 0; j < m; j++) {                    // a column's total
      var S = tsum0(), cnt = 0, x0, T1;
      for (i = B[0]; i < B[1] && S.all; i++) { var c = R[i][j]; if (own(i, j) && !(c.sub && (!c.subShut || c.gkey != null))) { x0 = c.sa ? Object.assign(tfig(c)!, { v: c.sa[0], d: c.sa[2] }) : undefined; tadd(S, c, x0); cnt += c.sa ? c.sa[1] : said1(c) ? 1 : 0; } }      // a group's row of subtotals counts only where its group is shut
      T1 = tsumOf(S); if (T1 && cnt && given.averagedIn(q, j)) ttavg(T1, cnt); sums.push(T1);      // a column that is averaged has its average here, as in a data source's Total row
    }
    for (i = 0; i < n; i++) { out.push([]); for (j = 0; j < m; j++) out[i]!.push(tword(R[i][j], o, own(i, j) && i === n - 1 ? sums[j] : null, TK[j] && i >= B[0] && i < B[1] && own(i, j))); }
    out.forEach(function (l, i) {                                     // each total and each group's figure says how it is made, where that is not what everybody expects
      var foot = q.total && n > 1 && i === n - 1; if (foot || l.some(function (s) { return s.sub === 1; })) l.forEach(function (s, j) {
        var c = R[i][j], k = s.sub === 1 ? (c.sa ? "avg" : /\S/.test(s.t) ? "sum" : "") : !foot || !own(i, j) ? "" : s.total ? (s.avg ? "avg" : "sum") : c.fh || "";      // (`fh`: its formula is the column's own sum or average, said as it was worked out)
        k = k && (Array.isArray(q.ad) ? (k === "avg" ? k : q.ad.indexOf(j) >= 0 ? "sum" : "") : thow(k === "avg", q.head && R[0][j] ? R[0][j].t : "", s.t)); if (k) s.how = k;
      });
    });
    return out;
  }

  // The columns a small line in a cell reads: from its `f` to the column next to it; none said, the columns of figures right before it, else right after it.
  function sparkCols(q: Raw, r: Raw): [number, number] {
    var R = q.rows, B = tbody(q);
    return sparkAt(r.c, R[0].length, r.f, function (j) { var any = false; for (var i = B[0]; i < B[1]; i++) { var t = String(R[i][j].t || "").trim(); if (!t) continue; if (!tfig(R[i][j])) return false; any = true; } return any; });
  }
  function sparkAt(c: number, m: number, f: unknown, fig: (column: number) => boolean): [number, number] {
    if (typeof f === "number" && f >= 0 && f < m && f !== c) return f < c ? [f, c - 1] : [c + 1, f];
    var a = c; while (a > 0 && fig(a - 1)) a--; if (a < c) return [a, c - 1];
    var b = c; while (b < m - 1 && fig(b + 1)) b++; return b > c ? [c + 1, b] : [c, c];
  }
  // Colour by value: a cell's figure and its words as the rules compare them (a heading cell has none), and the last figure of the largest ones.
  function cvFig(c: Cell): Figure | null { return c.r !== "h" ? tfig(c) : null; }
  function cvKey(c: Cell): string { return c.r !== "h" ? flat(String(c.t || "")).trim().toLowerCase() : ""; }
  function cvThr(r: Raw, fs: number[]): number | null { fs.sort(function (x, y) { return r.low ? x - y : y - x; }); return fs.length ? fs[Math.min(Math.max(1, r.n || 3), fs.length) - 1]! : null; }
  var GOALS: Loose = { g: "ok", a: "near", r: "behind" };
  // What one cell is under its column's rule: lit, an arrow or a dot, a small line, a goal's mark, or nothing. `F`: its column's facts; `pts`: the row's figures.
  function cvLit(r: Raw, F: Raw, c: Cell, pts?: Raw): Raw {
    if (r.k === "hi") {
      if (c.r === "h") return undefined;
      var t3 = String(c.t || ""), k3 = tkey(c), f3 = t3.trim() ? tnum(k3) || tdate(k3) : null;
      return r.op === "has" ? flat(t3).toLowerCase().indexOf(String(r.w || "").toLowerCase()) >= 0 && !!r.w : !!f3 && (r.op === "gt" ? f3.v > r.a : r.op === "lt" ? f3.v < r.a : f3.v >= r.a && f3.v <= r.b);
    }
    if (r.k === "dup") { var k5 = cvKey(c); return k5 && F.many(k5) > 1 ? true : undefined; }
    if (r.k === "spark") {                                            // the row's figures, from its left, in the columns of its range
      if (pts.length < (r.s === "bar" ? 1 : 2)) return undefined;
      var plo = Math.min.apply(null, pts), phi = Math.max.apply(null, pts); if (r.s === "bar") { plo = Math.min(0, plo); phi = Math.max(0, phi); }
      return { s: r.s === "bar" ? "bar" : "line", v: pts.map(function (z: number) { return phi > plo ? (z - plo) / (phi - plo) : 0.5; }), z: phi > plo ? (0 - plo) / (phi - plo) : 0 };
    }
    var x = r.k === "top" || r.k === "icons" || r.k === "goal" ? cvFig(c) : null; if (!x) return undefined;
    if (r.k === "goal") {                                             // the one rule of a figure and its goal; no goal in this row: nothing
      var g0 = pts ? (pts.length ? pts[0] : null) : r.a, w0 = g0 == null ? null : given.page.goal()!.rate(x.v, g0, !!r.low, r.g);
      return w0 ? { s: GOALS[w0.tone], lv: ({ g: "up", a: "flat", r: "down" } as Loose)[w0.tone], say: w0.word } : undefined;
    }
    if (r.k === "top") return F.thr !== null ? (r.low ? x.v <= F.thr : x.v >= F.thr) : undefined;
    var w3 = F.hi > F.lo ? (x.v - F.lo) / (F.hi - F.lo) : 0.5, lv = w3 >= 2 / 3 - 1e-9 ? "up" : w3 <= 1 / 3 + 1e-9 ? "down" : "flat";
    return { s: r.s === "dots" ? "dot" : lv, lv: lv };
  }
  // Colour by value of a whole table: for each column with a rule its figures, their least and most, and what each cell is.
  function tcv(q: Raw): Record<number, Lit> {
    q = given.tres(q); var R = q.rows, m = R[0].length, cov = tcover(q), B = tbody(q), out: Raw = {};
    var own = function (i: number, j: number) { return cov[i]![j]![0] === i && cov[i]![j]![1] === j; };
    (Array.isArray(q.cv) ? q.cv : []).forEach(function (r: Raw) {
      if (!given.isObj(r) || CVS.indexOf(r.k) < 0 || !(r.c >= 0 && r.c < m) || out[r.c]) return;
      var F: Lit = out[r.c] = { r: r, k: r.k, vals: [], lo: Infinity, hi: -Infinity, big: 0, on: [] }, fs: number[] = [], cnt: Loose = {}, i, j;
      for (i = B[0]; i < B[1]; i++) { var x = own(i, r.c) ? cvFig(R[i][r.c]) : null; F.vals[i] = x; if (x) { F.lo = Math.min(F.lo, x.v); F.hi = Math.max(F.hi, x.v); F.big = Math.max(F.big, Math.abs(x.v)); fs.push(x.v); } }
      if (r.k === "scale" || r.k === "bars") return;
      if (r.k === "top") F.thr = cvThr(r, fs);
      if (r.k === "dup") { for (i = B[0]; i < B[1]; i++) { var k4 = own(i, r.c) ? cvKey(R[i][r.c]) : ""; if (k4) cnt["~" + k4] = (cnt["~" + k4] || 0) + 1; } F.many = function (k: string) { return cnt["~" + k] || 0; }; }
      var rng = r.k === "spark" ? sparkCols(q, r) : r.k === "goal" && r.f != null && r.f < m ? [r.f, r.f] : null;
      for (i = B[0]; i < B[1]; i++) {
        var pts: Raw = null; if (rng) { pts = []; for (j = rng[0]; j <= rng[1]; j++) { if (j === r.c || !own(i, j)) continue; var x5 = tfig(R[i][j]); if (x5) pts.push(x5.v); } }
        if (r.gl) pts = r.gl[i] == null ? [] : [r.gl[i]];
        if ((rng && r.k === "spark") || own(i, r.c)) F.on[i] = cvLit(r, F, R[i][r.c], pts);
      }
    });
    return out;
  }

  // What a rule of the app's one filter asks of a cell's words: its name, its figure as the column writes one (`nf`), its day. A month or a quarter by itself is one.
  function flAsks(nf?: Raw): Asked {
    return { name: function (t: unknown) { return String(t).trim(); }, val: function (t: unknown) { var x = tnum(String(nf ? tkey({ t: String(t), nf: nf }) : t).trim()); return x ? x.v : null; },
      day: function (t: Raw) { var x = tdate(t), k; if (!x || (x.time && !x.day)) return null; if (x.day) return x.v; k = monthKey(t); return /q/i.test(t) ? k.slice(0, 5) + "Q" + Math.ceil(+k.slice(5) / 3) : k; } };
  }
  // Which of `rows` such a rule lets through (`at(row)`: a cell's words).
  function flRule(f: Raw, at: (row: number) => string, rows: number[]): Record<number, 1> {      // of a table's few rows: which of `rows` it lets through (`at(row)` a cell's words)
    var P9 = given.page, A: Asked = flAsks(null), hi: number | null = null; rows.forEach(function (r) { var d = P9.filters()!.daysOf(A.day(at(r))); if (d && (hi === null || d[0] > hi)) hi = d[0]; });
    A.top = hi === null ? "" : new Date(DAY0 + Math.floor(hi + 1e-9) * 864e5).toISOString().slice(0, 10); A.now = P9.kpiHost() && P9.kpiHost()!.today ? P9.kpiHost()!.today() : ""; A.at = at;
    var ok = P9.filters()!.sieve(f.r, A), l = f.r.most || f.r.over ? rows : rows.filter(function (r) { return ok(at(r)); }), k = f.r.most || f.r.over || f.r.top ? P9.filters()!.rank(f.r, l, A) : null, on: Record<number, 1> = {}; l.forEach(function (r) { if (!k || k.ok(r)) on[r] = 1; }); return on;
  }
  // The least figure of the largest `n`; and whether a filter lets a cell's words through. A month among the values lets every day of it through, a day its hours.
  function flTop(f: Raw, figs: number[]): number { figs.sort(function (a, b) { return b - a; }); return figs.length ? figs[Math.min(Math.max(1, f.n | 0), figs.length) - 1]! : Infinity; }
  function flTest(f: Raw, top?: Raw): (words: string) => boolean {
    if (f.k === "v") {      // a month among the values ("2026-02") lets every day of it through, and a day its hours
      var v: Loose = {}, any = Array.isArray(f.v), mo = false; (any ? f.v : []).forEach(function (t: string) { v["~" + t] = 1; mo = mo || MO.test(t); });
      return function (t) { return any && (v["~" + t] === 1 || (mo && v["~" + monthKey(t)] === 1) || (HOUR.test(t) && v["~" + dayAlone(t)] === 1)); };
    }
    if (f.k === "mo") return function (t) { var m = monthKey(t); return !!m && (f.a === undefined || m >= f.a) && (f.b === undefined || m <= f.b); };
    return function (t) { var x = tnum(t); return !!x && (f.k === "gt" ? x.v > f.a : f.k === "lt" ? x.v < f.a : f.k === "bt" ? (f.a === undefined || x.v >= f.a) && (f.b === undefined || x.v <= f.b) : x.v >= top); };
  }
  // Which rows show: the header and the total row always, the others where every filter lets them and no hand hid them. `fl`: filters laid over the kept ones.
  // Where a merged cell reaches across rows no row is left out.
  function tshow(q: Raw, fl?: Raw): Shown {
    q = given.tres(q);
    var R = Array.isArray(q.rows) ? q.rows : [], n = R.length, m = n ? R[0].length : 0, B = tbody(q), F = fl !== undefined ? fl : q.fl, i, j;
    var show: boolean[] = R.map(function () { return true; }), out: Shown = { rows: show, n: Math.max(0, B[1] - B[0]), of: Math.max(0, B[1] - B[0]), on: 0, cols: {} };
    var HID = thid(q); if (HID.nr) { out.hid = HID.nr; for (i in HID.r) show[+i] = false; out.n -= HID.nr; }      // rows hidden by hand show no more than rows filtered out
    if (!q.fr || !q.head || !Array.isArray(F) || !F.length) return out;
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) if ((R[i][j].rs || 1) > 1) { out.merged = true; return out; }
    var cov = tcover(q), key = function (r: number, c: number) { var a = cov[r]![c]!, q1 = R[a[0]][a[1]]; return String(cond ? tkey(q1) : q1.t || "").trim(); }, cond = false;
    F.forEach(function (f: Raw) {
      cond = f && f.k !== "v" && f.k !== "mo"; if (!given.isObj(f) || FLS.indexOf(f.k) < 0 || !(f.c >= 0 && f.c < m) || out.cols[f.c] !== undefined) return;
      out.cols[f.c] = f.k; out.on++;
      if (f.k === "dye") { var s9 = given.page.cells().sheet(q), on8: Loose = {}; given.page.cells().dyed(s9, f.c, f.v).forEach(function (r: number) { on8[r] = 1; }); for (i = B[0]; i < B[1]; i++) if (!on8[i]) show[i] = false; return; }
      if (f.k === "r") { if (!given.page.filters() || !f.r) return; var rs: number[] = []; for (i = B[0]; i < B[1]; i++) if (show[i]) rs.push(i); var on9 = flRule(f, function (r) { return key(r, f.c); }, rs); rs.forEach(function (r) { show[r] = !!on9[r]; }); return; }
      var figs: number[] = []; if (f.k === "top") for (i = B[0]; i < B[1]; i++) { var x0 = tnum(key(i, f.c)); if (x0) figs.push(x0.v); }
      var ok = flTest(f, f.k === "top" ? flTop(f, figs) : Infinity);
      for (i = B[0]; i < B[1]; i++) if (show[i] && !ok(key(i, f.c))) show[i] = false;
    });
    out.n = 0; for (i = B[0]; i < B[1]; i++) if (show[i]) out.n++;
    return out;
  }
  // The table as it shows, read as any table is: `of` and `oc` the place each row and column had, `sub` the group whose own row stands there (`of` -1).
  // `o.shut`: the groups shut for the moment, else the kept ones.
  function tview(q: Raw, fl?: Raw, o?: Raw): Raw {
    q = given.tres(q);                                                      // worked out on the whole table, before any row is left out
    o = o || {};
    var S = tshow(q, fl), of: number[] = [], v: Loose = {}, i, sub: (Group | null)[] = [], G = tgroups(q, S, o.shut);
    var subAt: Record<number, Group> = {}; G.forEach(function (g) { subAt[g.a] = g; });
    for (i = 0; i < S.rows.length; i++) {
      if (subAt[i]) { of.push(-1); sub.push(subAt[i]); }
      if (S.rows[i] && !(G.shutRow && G.shutRow[i])) { of.push(i); sub.push(null); }
    }
    Object.keys(q).forEach(function (k) { v[k] = q[k]; });
    var H = thid(q).c, oc: number[] = [], m = q.rows[0] ? q.rows[0].length : 0; for (i = 0; i < m; i++) if (!H[i]) oc.push(i);
    var cellAt = function (r: number, k: number) { var g = sub[k]; return g ? g.cells[oc[r]!] : q.rows[of[k]!][oc[r]!]; };
    v.rows = of.map(function (r, k) { return oc.map(function (c, x) { return cellAt(x, k); }); });
    if (Array.isArray(q.rh)) v.rh = of.map(function (r) { return r >= 0 ? q.rh[r] || 0 : 0; });
    if (oc.length < m) {                                              // the columns that show: their widths, and the rules that name a column by its place
      if (Array.isArray(q.cw)) v.cw = oc.map(function (c) { return q.cw[c] || 0; });
      var at = function (c: number) { return oc.indexOf(c); };
      ["cv", "dv", "kd"].forEach(function (k) { if (Array.isArray(q[k])) { v[k] = q[k].filter(function (r: Raw) { return at(r.c) >= 0; }).map(function (r: Raw) { var x = Object.assign({}, r, { c: at(r.c) }); if (r.f != null) { if (at(r.f) >= 0) x.f = at(r.f); else { delete x.f; if (r.k === "goal") x.gl = of.map(function (i) { var y = i >= 0 ? tfig(q.rows[i][r.f]) : null; return y ? y.v : null; }); } } return x; }); if (!v[k].length) delete v[k]; } });      // a goal's column that is hidden still says the goals (`gl`)
    }
    var AV = given.averagesOf(q); v.av = oc.map(function (c, x) { return AV.indexOf(c) >= 0 ? x : -1; }).filter(function (x) { return x >= 0; }); if (Array.isArray(q.ad)) v.ad = oc.map(function (c, x) { return q.ad.indexOf(c) >= 0 ? x : -1; }).filter(function (x) { return x >= 0; });      // the view's own columns that are averaged
    delete v.hr; delete v.hc; delete v.gb;
    v.of = of; v.oc = oc; v.sub = sub; v.shown = S;
    return v;
  }
  // A group's total, cell by cell; a sum as its average, with two decimals more at the most (`sa` keeps the sum and how many, so a total over a shut group averages the
  // rows and never the averages); and a cell of the group's own row.
  function tgadd(s0: Raw, c: Cell): Raw { var f = tfig(c)!; s0 = s0 || { v: 0, d: 0, like: { nf: c.nf }, x: f }; s0.v += f.v; s0.d = Math.max(s0.d, tdec(f, s0.x.pct)); s0.n = (s0.n || 0) + 1; if (f.grp) s0.grp = true; return s0; }
  function tavg(o: Raw, n: number, pct?: unknown): Raw { o.sa = [o.v, n, o.d]; o.v /= n; for (var i = 0; i < 2; i++) { var k = Math.pow(10, o.d + (pct ? 2 : 0)); if (Math.abs(o.v * k - Math.round(o.v * k)) <= 1e-9) break; o.d++; } return o; }
  function ttavg(t: Raw, n: number): Raw { return tavg(t, n, isPer(t.like.x, t.like.nf) || t.like.x.pct); }      // the same of a column's total
  function tgavg(s0: Raw): Raw { return tavg(s0, s0.n, s0.x.pct); }
  function tgcell(g: Raw, key: unknown, S2?: Raw): Raw {
    var y: Cell = { t: "", sub: 1, f: { fw: 600 } }; if (g.shut) y.subShut = 1;
    if (key) { y.t = g.key || "—"; y.gkey = g.key; y.gn = g.n; }
    else if (S2) { var lx = S2.x; y.t = tfmt({ v: Math.round(S2.v * 1e9) / 1e9, d: S2.d, pre: lx.pre, suf: lx.suf, pct: lx.pct, grp: S2.grp }, null); y.r = "v"; if (S2.like.nf) y.nf = S2.like.nf; if (S2.sa) y.sa = S2.sa; if (S2.dv) y.dv = 1; }
    return y;
  }
  // A table's rows grouped by a column: each run of rows with the same words there is a group with a row of its own over it, its totals of the rows that show.
  function tgroups(q: Raw, S?: Shown | null, shut?: unknown): Groups {
    var out = [] as unknown as Groups; out.shutRow = {};
    if (!given.isObj(q.gb)) return out;
    q = given.tres(q); S = S || tshow(q);
    var R = q.rows || [], m = R[0] ? R[0].length : 0, c = q.gb.c, B = tbody(q), i, j, SH = Array.isArray(shut) ? shut : q.gb.shut || [];
    if (!(c >= 0 && c < m) || S.merged) return out;
    for (i = 0; i < R.length; i++) for (j = 0; j < m; j++) if ((R[i][j].rs || 1) > 1) return out;
    var key = function (r: number) { return String(R[r][c].t || "").trim(); }, said = function (x: Raw) { return /\S/.test(x.t || ""); };
    for (i = B[0]; i < B[1];) { var k0 = key(i), e: number = i; while (e < B[1] && key(e) === k0) e++; out.push({ a: i, b: e, key: k0 } as Group); i = e; }
    var adds: boolean[] = []; for (j = 0; j < m; j++) { var any = false, all = true; for (i = B[0]; i < B[1]; i++) { var x = R[i][j]; if (!said(x)) continue; if (!tfig(x) || (x.nf && x.nf.k === "date")) { all = false; break; } any = true; } adds.push(j !== c && any && all); }
    out.forEach(function (g) {
      g.shut = SH.indexOf(g.key) >= 0; g.n = 0;
      var sums: Raw[] = adds.map(function () { return null; });
      for (i = g.a; i < g.b; i++) { if (g.shut) out.shutRow[i] = 1; if (!S!.rows[i]) continue; g.n++; for (j = 0; j < m; j++) if (adds[j] && said(R[i][j])) sums[j] = tgadd(sums[j], R[i][j]); }
      g.cells = R[g.a].map(function (cell: Cell, j2: number) { return tgcell(g, j2 === c, sums[j2] && given.averagedIn(q, j2) ? tgavg(sums[j2]) : sums[j2]); });
    });
    return out;
  }
  // A column's values for its filter's list, from the rows the other filters show, in the app's one order.
  function tvals(q: Raw, c: number, fl?: Raw): Value[] {
    q = given.tres(q);
    var F = fl !== undefined ? fl : q.fl, rest = (Array.isArray(F) ? F : []).filter(function (f) { return given.isObj(f) && f.c !== c; });
    var S = tshow(q, rest), B = tbody(q), R = q.rows || [], cov = tcover(q), SAY = tsay(q), seen: Loose = {}, out: Value[] = [];
    if (!(c >= 0 && R[0] && c < R[0].length)) return out;
    for (var i = B[0]; i < B[1]; i++) {
      if (!S.rows[i]) continue;
      var a = cov[i][c], t = String(R[a[0]][a[1]].t || "").trim();
      if (seen["~" + t]) { seen["~" + t].n++; continue; }
      seen["~" + t] = { t: t, say: String(SAY[a[0]][a[1]].t || "").trim(), n: 1, k: tkey(R[a[0]][a[1]]) }; out.push(seen["~" + t]);
    }
    return given.orderOf({ keys: out.map(function (x) { return x.k; }) }).map(function (k) { return out[k]!; });      // in the order of the app's one rule (`order`)
  }

  function tlow(t: unknown): string { return String(t == null ? "" : t).toLowerCase(); }
  // What is looked for: `o` { whole: whole words alone, cell: the whole cell, caps: capitals as typed }; none said, any part of the words. null: nothing.
  function tmatch(w: Raw, o?: Raw): Match | null {
    w = flat(String(w == null ? "" : w)); if (!w) return null; o = given.isObj(o) ? o : {};
    var low = o.caps ? w : tlow(w), rx = new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "(?: |\\s*\\n\\s*)"), o.caps ? "g" : "gi"), letter = o.whole ? /[\p{L}\p{N}_]/u : null;
    var alone = function (t: string, at: number, len: number) { return !letter || (!letter.test(t.charAt(at - 1)) && !letter.test(t.charAt(at + len))); };
    if (o.cell) return { cell: true, hit: function (t: Raw) { t = flat(String(t == null ? "" : t)); return (o.caps ? t : tlow(t)) === low; }, put: function (t: Raw, by: string) { return this.hit(t) ? by : String(t || ""); } };
    return {
      hit: function (t: Raw) { t = flat(String(t == null ? "" : t)); if (!o.caps) t = tlow(t); for (var at = t.indexOf(low); at >= 0; at = t.indexOf(low, at + 1)) if (alone(t, at, low.length)) return true; return false; },
      put: function (t: Raw, by: string) { return String(t || "").replace(rx, function (m0, at, all) { return alone(all, at, m0.length) ? by : m0; }); }
    };
  }
  function tfind(q: Raw, w: unknown, o?: Raw): [number, number][] {
    var R = q.rows || [], M = tmatch(w, o), out: [number, number][] = [], cov: Cover; if (!M) return out; cov = tcover(q);
    R.forEach(function (row: Cell[], i: number) { row.forEach(function (c, j) { if (cov[i][j][0] !== i || cov[i][j][1] !== j) return; if (M!.hit(typeof c.fm === "string" ? c.fm : c.t)) out.push([i, j]); }); });
    return out;
  }
  function trepl(q: Raw, w: unknown, by: unknown, at?: [number, number] | null, o?: Raw): number {
    var M = tmatch(w, o), n = 0; if (!M) return 0;
    (at ? [at] : tfind(q, w, o)).forEach(function (a) { var c = q.rows[a[0]] && q.rows[a[0]][a[1]]; if (c && treplOne(c, M!, by)) { n++; if (typeof c.fm !== "string") tperIn(c, c.nf); } });
    return n;
  }
  // One cell's words, runs or formula with what was found given way; true when it changed. `most`: the letters a cell holds, where more than a table's.
  function treplOne(c: Cell, M: Match, by: Raw, most?: number): boolean {      // `most` the letters a cell holds where they are more than a slide's
    by = given.words(String(by == null ? "" : by), (most || given.LIMITS.cell)).replace(/\n/g, " ");
    if (typeof c.fm === "string") { var f = M.put(c.fm, by).slice(0, given.LIMITS.fm); if (f === c.fm) return false; if (/^=./.test(f)) { c.fm = f; delete c.ff; } else { delete c.fm; delete c.ff; c.t = f.slice(0, (most || given.LIMITS.cell)); } return true; }
    if (M.cell && Array.isArray(c.runs) && c.runs.length) { if (!M.hit(c.t)) return false; c.runs = by ? [Object.assign({}, c.runs[0], { t: by })] : []; if (!by) delete c.runs; var had = c.t; c.t = by; return by !== had; }      // the whole cell: its first run's look stays
    if (Array.isArray(c.runs) && c.runs.length) { var was = c.t; c.runs.forEach(function (r) { r.t = M.put(r.t, by); }); c.runs = c.runs.filter(function (r) { return r.t; }); c.t = c.runs.map(function (r) { return r.t; }).join("").slice(0, (most || given.LIMITS.cell)); if (!c.runs.length) delete c.runs; return c.t !== was; }
    var t = M.put(c.t, by).slice(0, (most || given.LIMITS.cell)); if (t === c.t) return false; c.t = t; return true;
  }

  // What is hidden, grouped, listed or totalled follows its rows and columns through a change. `was`: the cells as they stood. True when one of them changed.
  function tkeep(q: Raw, was: unknown[][]): boolean {
    var R = q.rows || [], n = R.length, m = n ? R[0].length : 0, n0 = was.length, m0 = n0 ? was[0]!.length : 0, i, j;
    if (!n0 || typeof Map !== "function" || !(q.hr || q.hc || q.gb || q.dv || q.kd)) return false;
    var now = new Map<unknown, [number, number]>(); for (i = 0; i < n; i++) for (j = 0; j < m; j++) now.set(R[i][j], [i, j]);
    var most = function (list: number[]) { var cnt: Loose = {}, best = -1, bn = 0; list.forEach(function (v) { cnt[v] = (cnt[v] || 0) + 1; if (cnt[v] > bn) { bn = cnt[v]; best = v; } }); return best; };
    var rm: number[] = [], cm: number[] = [];
    for (i = 0; i < n0; i++) { var h: number[] = []; for (j = 0; j < m0; j++) { var p = now.get(was[i][j]); if (p) h.push(p[0]); } rm.push(h.length ? most(h) : n === n0 ? i : -1); }
    for (j = 0; j < m0; j++) { var h2: number[] = []; for (i = 0; i < n0; i++) { var p2 = now.get(was[i][j]); if (p2) h2.push(p2[1]); } cm.push(h2.length ? most(h2) : m === m0 ? j : -1); }
    var before = JSON.stringify([q.hr, q.hc, q.gb, q.dv, q.kd]), list = function (a: number[], map: number[]) { var out: number[] = []; a.forEach(function (v) { var x = map[v]; if (x >= 0 && out.indexOf(x) < 0) out.push(x); }); return out.sort(function (a1, b1) { return a1 - b1; }); };
    if (Array.isArray(q.hr)) { q.hr = list(q.hr, rm); if (!q.hr.length) delete q.hr; }
    if (Array.isArray(q.hc)) { q.hc = list(q.hc, cm); if (!q.hc.length) delete q.hc; }
    if (given.isObj(q.gb)) { var g = cm[q.gb.c]; if (g >= 0) q.gb.c = g; else delete q.gb; }
    ["dv", "kd"].forEach(function (k) { if (!Array.isArray(q[k])) return; q[k] = q[k].map(function (r: Raw) { var c = cm[r.c]; return c >= 0 ? Object.assign({}, r, { c: c }) : null; }).filter(Boolean); if (!q[k].length) delete q[k]; });
    return JSON.stringify([q.hr, q.hc, q.gb, q.dv, q.kd]) !== before;
  }
  given.NFS = cleaners.NFS; given.DAY0 = DAY0; given.tdate = tdate; given.tbody = tbody; given.tmend = tmend; given.TPARTS = TPARTS; given.CELL_F = CELL_F; given.SIDES = SIDES;
  function on<F extends (...what: any[]) => any>(f: F): F { return function () { ready(); return f.apply(null, arguments as unknown as any[]); } as unknown as F; }
  return {
    reads: function (fn: () => FromCanvas) { from = fn; got = false; },
    TMIN: TMIN, TPAD: TPAD, HAIR: ask.HAIR, FIRM: ask.FIRM, RULE: ask.RULE, TSTYLES: ask.TSTYLES, TSTYLE: ask.TSTYLE, TPARTS: TPARTS, CELL_F: CELL_F, SIDES: SIDES, NFS: cleaners.NFS,
    CVS: cleaners.CVS, signOf: ask.signOf, NF_P: cleaners.NF_P, NF_NG: cleaners.NF_NG, NF_FR: cleaners.NF_FR, CV_OP: cleaners.CV_OP, FLS: cleaners.FLS, MON: figures.MON, DAY0: figures.DAY0,
    figWords: figures.figWords, nfOf: on(cleaners.nfOf), cvOf: on(cleaners.cvOf), edgeOf: on(cleaners.edgeOf), cellOf: on(cleaners.cellOf), table: on(cleaners.table), tmend: on(tmend),
    hundred: figures.hundred, isPer: figures.isPer, tper: on(figures.tper), tperIn: on(figures.tperIn), isPerCol: on(figures.isPerCol), tkeys: on(cleaners.tkeys), dvOf: on(cleaners.dvOf),
    flOf: on(cleaners.flOf), flAsks: on(flAsks), thid: on(thid), tcover: on(tcover), moneySigns: on(figures.moneySigns), tnum: on(figures.tnum), figTyped: on(figures.figTyped),
    figField: figures.figField, tfig: on(figures.tfig), tkey: on(figures.tkey), slant: slant, roundUp: on(figures.roundUp), apartBy3: on(figures.apartBy3), curSign: on(figures.curSign),
    tfmt: on(figures.tfmt), nfShown: on(figures.nfShown), monthOf: on(figures.monthOf), dayNo: on(figures.dayNo), tdate: on(figures.tdate), tdays: on(figures.tdays),
    tunticked: on(figures.tunticked), tdfmt: on(figures.tdfmt), tdOf: on(figures.tdOf), tbody: on(figures.tbody), ttick: on(figures.ttick), tsay: on(tsay), tfact0: figures.tfact0,
    tfact: on(figures.tfact), tsumOf: figures.tsumOf, tword: on(figures.tword), sparkCols: on(sparkCols), sparkAt: sparkAt, cvFig: on(cvFig), cvKey: cvKey, cvThr: cvThr, cvLit: on(cvLit),
    tcv: on(tcv), flTop: flTop, flTest: on(flTest), monthKey: on(cleaners.monthKey), dayAlone: cleaners.dayAlone, tgadd: on(tgadd), tgavg: on(tgavg), ttavg: on(ttavg),
    averagesOf: on(function (q: Table) { return given.averagesOf(given.tres(q)); }), addedOf: on(function (q: Table) { return given.addedOf(given.tres(q)); }), footOf: figures.footOf,
    footAs: figures.footAs, thow: on(figures.thow), tgcell: on(tgcell), tmatch: on(tmatch), treplOne: on(treplOne), tshow: on(tshow), tview: on(tview), tgroups: on(tgroups), tvals: on(tvals),
    tfind: on(tfind), trepl: on(trepl), tkeep: on(tkeep),
  };
}
