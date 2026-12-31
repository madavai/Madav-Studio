// What a chart counts: the lines its page's filters and its own let through, their sums a member of each grouping, and the order those members stand in. Values
// in, values out: the page's columns, lists and measures are handed in once an engine; what can change while the page runs is asked each time.

type Loose = Record<string, any>;
type Line = any[];
type Want = ((sums: Loose) => Loose | null) | null;                  // of the members' sums, those to keep apart
type Sums = { all: any; r1: Loose; r2: Loose; cell: Loose; n1: Loose };
export interface Group { at: Int32Array; keys: string[]; n: number }      // the lines as one column's members: a line -> its member's place
export interface Cube { m?: any; by: string; by2: string; keys1: string[]; keys2: string[]; v1: Loose; v2: Loose; cell: Loose; total: any; count: number; ms?: Loose; gap?: Loose; gap2?: Loose; gapc?: Loose }
export interface Owned { rows: Line[]; run: any; dead: any; said: any; miss: any; gone: any; alone: boolean; apart: boolean; foot: boolean; steer: string[] }
export interface RuleIo { [more: string]: any }
export interface OwnIo {
  rules(rows: Line[]): RuleIo; once<T>(rows: readonly unknown[], key: string, work: () => T): T; has(k: string): boolean; col(k: string): number | undefined;
  label(k: string): string; many(k: string): string; find(k: string, name: string): any; called(k: string, name: string): string; words(k: string, rule: any): string;
}
export interface LinesAsk {
  // the page: a column's place in a line, its data, its groupings, its measures, its months, its own ways of saying a name, and what is on now
  C: Record<string, number>; D: { dims: Record<string, readonly any[]>; personIds?: any; rows?: Line[] }; DIM: Record<string, Loose>; MEAS: Record<string, Loose>; MI: Record<string, number>; X: Loose; env: Loose;
  ONCE: Record<string, unknown>; NODIM: Record<string, unknown>; SEP: string;
  eff(def: Loose): Loose | null; inner(def: Loose, more: Loose): Loose; has(o: unknown, k: any): boolean; num(v: any): number; size(o: object): number; XA(a: any, b: any): any;
  lens(): any; over(): any; steer(): { k: string } | null; bareCur(): any; steered(def: Loose, rows: Line[]): Line[] | null; derive(def: Loose, q: Cube): void; bookData(): Line[] | null | undefined;
  isT(dim: string): boolean; tmFn(dim: string): (line: Line) => any; tmGroup(every: Line[], dim: string): Group; pvFig(m: Loose): ((line: Line) => any) | null; VDIMS(): Record<string, (rows: Line[], m: any) => (line: Line) => any>;
  // the memory of what was worked out, the lines as columns, how a figure is read, the order
  once<T>(rows: readonly unknown[], key: string, work: () => T): T; did(what: string): void; sig(of: unknown): string; CUBES: { ask(rows: readonly unknown[], sig: string, work: () => Loose): Loose };
  columns: any; exactOn(): number; value(v: unknown): number | null; had(rows: Line[], key: unknown, of: unknown): Loose | null; hollow(op: string, v: any, a: number | null, b: number | null): boolean;
  sort(keys: string[], d: Loose, o: Loose): string[]; plain(d: Loose): boolean; for2(d: Loose): Loose; inData(a: string, b: string): number;
  sorter(names: string[], by: unknown): any; by(dim: unknown): any; several(names: string[], sep: string, by: unknown[]): any; ordered(keys: string[], name: (k: string) => string, by: unknown): string[];
  // the filters, and the days of the page
  says(rule: any, o: Loose): string; daily(rule: any): boolean; dayNo(day: any): any; filterOwn(rows: Line[], f: unknown, xf: unknown, io: OwnIo, each?: unknown): any;
  dayWords(day: any): string; today(): string; present(): any; dayIn(day: number | null, month: any, x: unknown): any; newest(rows: Line[], day: (line: Line) => number | null, k: string): string;
}

export function linesRules(ask: LinesAsk) {
  var C = ask.C, D = ask.D, DIM = ask.DIM, MEAS = ask.MEAS, MI = ask.MI, X = ask.X, env = ask.env, ONCE = ask.ONCE, NODIM = ask.NODIM, SEP = ask.SEP, eff = ask.eff, has = ask.has, XA = ask.XA;
  // The lines a KPI counts: what the page's filters let through, then the KPI's own filters (kept by name, so they hold
  // when new data arrives). A filter none of whose values is in the data is said, never silently dropped.
  // a filter kept as a rule (PORTAL.filters, step FL1) in words, on a grouping or a figure of this page
  function ruleSays(v: any): string { return ask.says(v, { month: X.monYear, day: function (t: any) { return ask.dayWords(ask.dayNo(t)); }, old: ask.daily(v) && newest2() < ask.today(), num: function (n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 6 }); }, by: function (k: string) { return MEAS[k] ? MEAS[k]!.label : ""; } }); }
  function ruleBy(k: string): string | undefined { return MEAS[k] ? k : Object.keys(MEAS).filter(function (x) { return MEAS[x]!.sum && x !== "rows"; })[0]; }      // the figure "the largest" counts by: the one it names, else the page's first
  // the months, the names and the figures a rule is worked out by, on a list of lines
  function ruleIo(rows: Line[]): RuleIo {
    var of = function (r: Line, k: string) { return r[C[k]!]; }, amount = function (r: Line, k: string): number | null { var M = MEAS[k], v = M ? (typeof M.of === "function" ? M.of(r) : M.col !== undefined ? r[M.col] : null) : null; return Array.isArray(v) ? (v[1] ? v[0] / v[1] : null) : typeof v === "number" ? v : null; };
    return { F: {}, months: function () { return Object.keys(MI).sort(); }, now: ask.present(), names: function (k: string) { return (D.dims[k] || []).map(function (n: unknown) { return n == null ? "" : String(n); }); }, rows: rows, of: of, val: function (r: Line, k: string, x: unknown) { return k === "month" ? ask.dayIn(dayOf2(r), r[C.month!], x) : amount(r, k); }, top: newest2(), today: ask.today(),
      by: function (k: string) { var m = ruleBy(k); return function (r: Line) { return m ? amount(r, m) || 0 : 1; }; } };
  }
  // the day of a line, and the newest one of the page (step FL2, B25): a filter of days on a tile, on a slide, and the one of another dashboard laid on this source
  function dayOf2(r: Line): number | null { var f = env.day && env.day("month"); return f ? f(r) : null; }
  function newest2(): string { var c = env.cur() || {}, l = c.every || c.rows || []; return C.month !== undefined && env.day && env.day("month") ? ask.newest(l, dayOf2, "month") : ""; }
  // the lines between two ends of days (`x`, as `settle` gives them), beside whatever months are chosen
  function daysOnly(rows: Line[], x: { lo: number; hi: number } | null | undefined): Line[] { return !x ? rows : ask.once(rows, "days|" + x.lo + "|" + x.hi, function () { return rows.filter(function (r) { var v = ask.dayIn(dayOf2(r), r[C.month!], x); return v !== null && v >= x.lo && v <= x.hi; }); }); }
  // what the one rule of a tile's own filters (the app's and a downloaded page's) asks of this page
  var OWNIO: OwnIo = { rules: function (rows) { return ruleIo(rows); }, once: function (rows, key, work) { return ask.once(rows, key, work); },      // the same lines and filter: the same list (plan step PF4)
    has: function (k) { return DIM[k] ? C[k] !== undefined : !!MEAS[k]; }, col: function (k) { return C[k]; }, label: function (k) { return (DIM[k] || MEAS[k])!.label; }, many: function (k) { return DIM[k]!.many; },
    find: function (k, nm) { if (k === "month") return has(MI, nm) ? nm : null; var i = D.dims[k] ? D.dims[k]!.indexOf(nm) : -1; return i < 0 ? null : i; }, called: function (k, nm) { return k === "month" ? X.monYear(nm) : nm; }, words: function (k, v) { return ruleSays(v); } };
  function ruled(rows: Line[], fs: Loose): Line[] { return ask.filterOwn(rows, fs, null, OWNIO).rows; }      // the lines a set of rules lets through (column -> rule)
  // (step FL1b, point B29: only when it says so, `ap`; else the page's filters reach it too, and for a column both name its own counts)
  function apart(def: Loose): boolean { return !!def.ap && Object.keys(def.f || {}).length > 0 && !def._top; }
  // `past` ("month"): its lines whatever month stands, pressed on the page, laid on it by a controller or kept as its own filter, and under every other filter all the same, its own first (step DW1, the point F626, decision 10122): what
  // a month before, a year before, a goal of last year and two months chosen are counted from
  // `list`: of these months alone, what ranks worked out among them all (a year before); without it, and with `each`, in each month by itself. `each` may name the periods
  // ({ key, of(line) }, widgets/apiece.js; step R-Filter-3): then each of those by itself, or, with `run`, the year so far at each of them (`run` of what is handed back)
  function own(def: Loose, past0?: string, list?: string[] | null, each?: any): Owned {
    var LENS = ask.lens(), OVER = ask.over();                         // the view a chart stands under, and what is laid on it: each is given another value from outside, never while its lines are chosen
    if (past0 && def.f && def.f[past0]) { var f0: Loose = {}; Object.keys(def.f).forEach(function (k) { if (k !== past0) f0[k] = def.f[k]; }); def = Object.assign({}, def, { f: f0 }, def.ap && !Object.keys(f0).length ? { _ap: 1 } : null); }
    // The owner (24 December 2026, the mock of step FL1): a page's filter reaches a tile with a filter of its own too; "Stands apart"
    // sets it aside, and it then counts every line under its own filters alone, as every such tile did before.
    // (a tile with no filter of its own that follows a controller by its month, plan step CT1c: `_top`, the month is laid on top of
    // the page's filters, observation 238 "Adds on top"; the controller it follows says its month, not the cockpit's)
    var c0: any = OVER && OVER.bare ? ask.bareCur() : env.cur(), mine = apart(def) || !!def._ap, alone = mine && !!c0.every, but = (def._top ? [] : Object.keys(def.f || {})).concat(past0 || []).concat(past0 && !(def.f && def.f.month) ? "~days" : []), past = c0.loose || c0.without, rows = alone ? c0.every : def._top && c0.free && !past0 ? c0.free("month") : but.length && past ? past(but) : c0.rows;
    if (!alone && (def.form === "slicer" || def.form === "timeline") && c0.without && def.dims[0]) rows = c0.without(but.concat(def.dims[0]));      // a slicer keeps every member, the chosen ones lit
    // a chart drawn under a view of its own (a slide's: plan step S14): every line of the page, under the clicks made where it stands,
    // then its own filters; never the page's. The same rule as a dashboard's (step OF1; since FL1b a chart that stands apart alone is
    // passed by: the slide's page filters and a click on another chart's mark narrow every other)
    if (LENS) { alone = true; var all0 = c0.every || c0.rows || []; rows = mine ? all0 : LENS.rows(all0, def.form === "slicer" || def.form === "timeline" ? but.concat(def.dims[0] || []) : def._top ? "month" : but); }
    else if (OVER && !mine) rows = OVER.rows(rows, (def.form === "slicer" || def.form === "timeline" ? but.concat(def.dims[0] || []) : but));
    var st9 = mine || but.indexOf("month") >= 0 ? null : ask.steered(def, rows); if (st9) rows = st9;      // another chart of this page steers (plan step CT7)
    var all9 = rows; if (list) rows = ask.once(rows, "months|" + list.join(","), function () { return all9.filter(function (r: any) { return list.indexOf(r[C.month]) >= 0; }); });
    var o9 = ask.filterOwn(rows, def.f, def.xf, OWNIO, list ? undefined : each && (each.of || each.plain) ? each : past0 || each ? C.month : undefined);
    return { rows: o9.rows, run: o9.run, dead: o9.dead, said: o9.said, miss: o9.miss, gone: o9.gone, alone: alone, apart: mine, foot: !def._top, steer: st9 ? ["Month: " + X.monYear(ask.steer()!.k) + ", steered by the pointer"] : [] };      // `foot`: a filter of its own is said under the drawing; a month a controller laid on top is not one
  }
  function yearBack(def: Loose, o: { rows: Line[] }): { was: Line[]; rows: Line[] } | null {
    var LENS = ask.lens(); if (!def._yb || !LENS || C.month === undefined) return null; var d0: Loose = {}, c = C.month!, L0: any = null, was: Line[] = [];
    Object.keys(def).forEach(function (k) { d0[k] = def[k]; });
    if (apart(def) || (def.f && def.f.month)) { d0.f = {}; Object.keys(def.f).forEach(function (k) { d0.f[k] = def.f[k]; }); d0.f.month = def._yb; was = own(d0).rows; }
    else { L0 = LENS.get(); LENS.put({ months: def._yb, F: L0 && L0.F || {} }); try { was = own(d0).rows; } finally { LENS.put(L0 || {}); } }
    var on: Loose = {}; def._yb.forEach(function (k: any) { on[k] = 1; });
    return { was: was, rows: ask.once(o.rows, "yb|" + def._yb.join(","), function () {
      var out: Line[] = []; o.rows.forEach(function (r) { var k = String(r[c]), n = (+k.slice(0, 4) + 1) + k.slice(4), r2; if (!on[n]) return; r2 = r.slice(); r2[c] = n; out.push(r2); }); return out; }) };
  }
  // its sums `q` set under the places of `was` (the chart as it stands): the same months in the same order, `q.gap` those with nothing a year before
  function yearPut(def: Loose, q: Cube, was: Line[]): void {
    var a = cube(was, def, 0, 0), raw = q.v1, i = def.dims.some(ask.isT) ? 0 : -1, g1: Loose = {}, g2: Loose = {}, on: Loose = {};
    if (i >= 0) q.keys1 = a.keys1; ask.derive(def, q); ask.derive(def, a); if (i >= 0) q.keys1 = a.keys1;
    q.keys1.forEach(function (k) { if (raw[k] == null || q.v1[k] == null) { g1[k] = 1; if (!Object.isFrozen(q.v1)) q.v1[k] = null; } });
    if (i >= 0 && q.keys1.every(function (k) { return g1[k]; })) q.keys1 = [];      // nothing at all a year before: said in words, as a chart alone says it
    if (def.split && ask.isT(def.split)) { q.keys2 = a.keys2; Object.keys(q.cell).forEach(function (k) { on[k.slice(k.lastIndexOf("|") + 1)] = 1; }); q.keys2.forEach(function (b) { if (!on[b]) g2[b] = 1; }); }
    q.gap = g1; q.gap2 = g2;
  }
  // The members a line or an area leaves empty (step HF9, point F435; decision 10031): those with no figure (`cube0` tells it, once for every form), a gap in the line
  // and never a point at 0; handed on as the lens a year before hands its empty places (`q.gap`, F135), a split line's own cells as `q.gapc` ("member|part").
  // A nought typed is a figure and stays a point at 0; a part with no line at all stays as it was; of several measures beside each other each has its own. What
  // a calculation has no figure for (no month before, one side of a change empty) is a gap too
  function blanks(def: Loose, q: Cube): void {
    if (!q || q.gap) return; var g: Loose = {}, gc: Loose = {}, any = false;
    if (q.keys2 && q.keys2.length) q.keys1.forEach(function (a) { q.keys2!.forEach(function (b) { var v = q.cell[a + "|" + b]; if (v === null || (q.ms && v === undefined)) { gc[a + "|" + b] = 1; any = true; } }); });
    q.keys1.forEach(function (k) { if (k !== "~" && (q.ms ? q.keys2!.every(function (b) { return gc[k + "|" + b]; }) : q.v1[k] == null)) { g[k] = 1; any = true; } });
    if (any) { q.gap = g; q.gapc = gc; }
  }
  // person -> the one member of a dimension they stand under: that of their latest month in these lines, and there the one with the most hours
  function home(rows: Line[], dim: string): Loose {
    var best: Record<string, { mi: number; by: Loose; order: any[] }> = {}, col = C[dim]!, out: Loose = {};
    rows.forEach(function (r) {
      var p = r[C.person!]; if (!D.personIds![p]) return;
      var mi = MI[r[C.month!]]!, b = best[p] || (best[p] = { mi: -1, by: {}, order: [] });
      if (mi > b.mi) { b.mi = mi; b.by = {}; b.order = []; }
      if (mi === b.mi) { if (!has(b.by, r[col])) { b.by[r[col]] = 0; b.order.push(r[col]); } b.by[r[col]] = XA(b.by[r[col]], r[C.hours!]); }
    });
    Object.keys(best).forEach(function (p) { var b = best[p]!, top = b.order[0]; b.order.forEach(function (k) { if (b.by[k] > b.by[top]) top = k; }); out[p] = top; });
    return out;
  }
  function keyFn(rows: Line[], dim: string, m: any): ((line: Line) => any) | null {
    if (!dim) return null; if (DIM[dim] && DIM[dim]!.tm) return ask.tmFn(dim); var VDIMS = ask.VDIMS(); if (VDIMS[dim]) return VDIMS[dim]!(rows, m);      // a pivot's level of rows or columns, asked for a measure that is not a line's own figure (step PT1)
    var col = C[dim]!;
    if (m.people && ONCE[dim]) { var at = home(rows, dim), pc = C.person!; return function (r) { return has(at, r[pc]) ? at[r[pc]] : null; }; }
    return function (r) { return r[col]; };
  }
  // The figures of a KPI: per member of its dimension(s), and in all. keep1 / keep2: how many members to keep apart, largest
  // first; the rest are counted together as "~" (All others), counted properly (a person in two of them counts once).
  // Asked once per list of lines and question (plan step PF4; the deep review's D1): the lines are a list the filters made once
  // (`dctlKeep`), so the same lines are the same list and a figure asked of them again is the kept answer, an exact
  // copy (`CUBES`, this page's book of sums). A measure joined from another page's data (`join`) can change while the lines stay:
  // asked every time, as before.
  function cube(rows: Line[], def: Loose, keep1?: number, keep2?: number): Cube {
    ask.did("cube");                                      // counted for the budgets (plan step PF11)
    var m = eff(def);
    if (!m || m.join || !Array.isArray(rows)) return cube0(rows, def, keep1, keep2);
    var q: Loose = {}; Object.keys(def || {}).forEach(function (k) { if (k !== "id") q[k] = def[k]; });
    var out = ask.CUBES.ask(rows, ask.sig(["cube", q, keep1 || 0, keep2 || 0]), function () { var c = cube0(rows, def, keep1, keep2) as Loose, o: Loose = {}; Object.keys(c).forEach(function (k) { if (k !== "m") o[k] = c[k]; }); return o; }) as Cube;
    out.m = m; return out;                                            // the measure itself, never a copy of it
  }
  // the lines as columns (plan step PF4; the deep review's D2): a measure that is a column's plain sum (`colsum`, or
  // `one`: one a line), grouped by columns of plain values, is added down the column in the lines' own order, the engine's own step
  // `(a || 0) + x`, so every sum is the same number (since plan step PF9 as whole ten-thousandths, exactly, as the exact adding adds
  // line by line); anything else (people counted once, a ratio, a formula, lines not of this page's
  // list) is counted line by line. Hands back the running sums as the line-by-line loop leaves them, or null.
  function colsOf(rows: Line[], m: Loose, dims: string[], by2: string, t1want: Want, t2want: Want): Sums | null {
    var K = ask.columns, every = (D && D.rows) || ask.bookData(); if (!K || !K.on || !Array.isArray(every) || !rows.length) return null;      // the page's list of every line: a built-in page's `D.rows`, a block's or a file's page's own (step SP3)
    if (!(typeof m.colsum === "number" || m.one) || m.people) return null;
    var XS = !m.one ? ask.exactOn() : 0;      // exact decimals (plan step PF9): the column as whole ten-thousandths
    var v = m.one ? null : XS ? K.units(every, m.colsum) : K.figure(every, m.colsum); if (!m.one && !v) return null;
    function g(dim: string): Group | null { if (DIM[dim] && DIM[dim]!.tm) return ask.tmGroup(every!, dim); var c = C[dim]; if (typeof c !== "number") return null; var x = K.group(every!, c); return x && x.keys.every(function (k: any) { return k.indexOf("|") < 0; }) ? x : null; }
    var G1: Group | null = null, G2: Group | null = null, i: number;
    if (dims.length === 1) { G1 = g(dims[0]!); if (!G1) return null; }
    else if (dims.length > 1) {
      var gs = dims.map(g) as Group[]; if (gs.some(function (x) { return !x; })) return null;
      G1 = ask.once(every, "cols*" + dims.join(","), function () {
        var at = new Int32Array(every!.length), keys: string[] = [], seen = new Map<number, number>(), j, k, c, nm;
        for (i = 0; i < every!.length; i++) {
          k = 0; nm = ""; for (j = 0; j < gs.length; j++) { c = gs[j]!.at[i]!; if (c < 0) { k = -1; break; } k = k * (gs[j]!.n + 1) + c; nm += (j ? SEP : "") + gs[j]!.keys[c]; }
          if (k < 0) { at[i] = -1; continue; } c = seen.get(k); if (c === undefined) { c = keys.length; seen.set(k, c); keys.push(nm); } at[i] = c;
        }
        return { at: at, keys: keys, n: keys.length };
      });
    }
    if (by2) { G2 = g(by2); if (!G2) return null; }
    var ln = K.lines(every, rows); if (!ln) return null;
    function name(G: Group, R: number, x: number): string { return x === R ? "~" : G.keys[x]!; }
    function topOf(G: Group | null, want: Want): Uint8Array | null {                                         // the members to keep apart, as the line-by-line `top` finds them
      if (!G || !want) return null;
      var t = K.sums({ ln: ln, v: v, unit: XS, a1: G.at, n1: G.n }), acc: Loose = {};
      t.o1.forEach(function (x: any) { acc[G.keys[x]!] = t.s1[x]; });
      var keep = want(acc); if (!keep) return null;
      var set = new Uint8Array(G.n + 1); G.keys.forEach(function (k, x) { if (keep![k]) set[x] = 1; }); return set;
    }
    var rest1 = topOf(G1, t1want), rest2 = topOf(G2, t2want);
    var S = K.sums({ ln: ln, v: v, unit: XS, a1: G1 ? G1.at : null, n1: G1 ? G1.n : 0, a2: G2 ? G2.at : null, n2: G2 ? G2.n : 0, rest1: rest1, rest2: rest2 });
    var r1: Loose = {}, r2: Loose = {}, cell: Loose = {}, n1: Loose = {};
    if (G1) { S.o1.forEach(function (x: any) { r1[name(G1!, S.R1, x)] = S.s1[x]; }); for (i = 0; i < G1.n; i++) if (S.n1seen[i]) n1[G1.keys[i]!] = 1; }
    if (G2) { S.o2.forEach(function (x: any) { r2[name(G2!, S.R2, x)] = S.s2[x]; }); S.co.forEach(function (ck: any) { var a = Math.floor(ck / S.n2), b = ck - a * S.n2; cell[(G1 ? name(G1, S.R1, a) : "") + "|" + name(G2!, S.R2, b)] = S.cell.get(ck); }); }
    return { all: S.seen ? S.all : undefined, r1: r1, r2: r2, cell: cell, n1: n1 };
  }
  // the members of one grouping, or of several together ("*"), in the order a chart asks . `ordName`: a member as the hand's list keeps it,
  // its name in the data, so it stays that member's after a newer file; time goes first where the first of several groupings is a date
  function ordName(ds: readonly string[], k: unknown): string { return String(k).split(SEP).map(function (p, j) { return ask.isT(ds[j]!) || k === "~" ? p : String(((D.dims || {})[ds[j]!] || [])[p as any] == null ? p : D.dims[ds[j]!]![p as any]); }).join(" \u00b7 "); }
  function ordered(rows: Line[], def: Loose, d2: Loose, dim: string, ds: string[], keys: string[], vals: Loose): string[] {
    var by: Loose | null = null, one = ds.length === 1; if (d2.sort === "by" && MEAS[d2.sb]) by = cube(rows, ask.inner(def, { form: "bars", m: d2.sb, ag: undefined, per: "", op: "", mb: "", uname: "", unit: "", dims: ds }), 0, 0).v1;
    var nm = function (k: string): string { return d2.sort === "hand" ? ordName(ds, k) : one ? String(X.name(dim, k)) : k.split(SEP).map(function (p, j) { return ask.isT(ds[j]!) ? p : X.name(ds[j]!, p); }).join(SEP); };
    var l = ask.sort(keys, d2, { val: function (k: string) { return vals[k]; }, by: by && function (k: string) { return by![k]; }, name: nm, sorter: one ? ask.sorter(keys.map(nm), ask.by(DIM[dim])) : d2.sort === "name" ? ask.several(keys.map(nm), SEP, ds.map(function (d) { return ask.isT(d) ? 0 : ask.by(DIM[d]); })) : null, hand: (d2.hand || {})[dim] });
    if (!one && ask.isT(ds[0]!) && d2.sort !== "hand" && d2.sort !== "name") { var at: Record<string, number> = {}; l.forEach(function (k, i) { at[k] = i; }); l.sort(function (x, y) { var a = x.split(SEP)[0]!, b = y.split(SEP)[0]!; return x === "~" ? 1 : y === "~" ? -1 : a < b ? -1 : a > b ? 1 : at[x]! - at[y]!; }); }
    return l;
  }
  function cube0(rows: Line[], def: Loose, keep1?: number, keep2?: number): Cube {
    ask.did("cube0");
    var m = eff(def)!, dims: string[] = NODIM[def.form] ? [] : def.dims, by = dims.length === 1 ? dims[0]! : dims.length ? "*" : "", by2: string = dims.length ? def.split : "";
    // several dimensions: a member is one combination of them (its key: the members' keys joined)
    var mk = def.twice && m.people ? { people: false } : m;      // twice: a person stands in every group they have lines in, never moved to the one they are in now (plan step OL-5: the pages' own count)
    var fns = dims.map(function (k) { return keyFn(rows, k, mk); }), k2 = keyFn(rows, by2, mk), i: number, r, a, b;
    var k1 = !fns.length ? null : fns.length === 1 ? fns[0]! : function (r: Line) { var out = "", v; for (var j = 0; j < fns.length; j++) { v = fns[j]!(r); if (v == null) return null; out += (j ? SEP : "") + v; } return out; };
    function pick(acc: Loose, keep: number): Loose | null {                                        // of the members' sums, those to keep apart, or null for all of them
      var low = def.tl && def.top === keep, list = Object.keys(acc).map(function (k) { return [k, m.val(acc[k])] as [string, any]; }).sort(function (x, y) { return low ? (x[1] == null ? Infinity : x[1]) - (y[1] == null ? Infinity : y[1]) : ask.num(y[1]) - ask.num(x[1]); });
      if (list.length <= keep + 1) return null;
      var set: Loose = {}; list.slice(0, keep).forEach(function (x) { set[x[0]] = 1; }); return set;
    }
    function top(kf: ((line: Line) => any) | null, dim: string, keep: number | undefined): Loose | null {                                     // the members to keep apart, or null for all of them
      if (!kf || !keep || ask.isT(dim)) return null;
      var acc: Loose = {}, k; for (i = 0; i < rows.length; i++) { k = kf(rows[i]); if (k != null) acc[k] = m.add(acc[k], rows[i]!); }
      return pick(acc, keep);
    }
    var want1 = k1 && keep1 && !ask.isT(by) ? function (acc: Loose) { return pick(acc, keep1); } : null, want2 = k2 && keep2 && !ask.isT(by2) ? function (acc: Loose) { return pick(acc, keep2); } : null;
    var CL = colsOf(rows, m, dims, by2, want1, want2), all: any, r1: Loose = {}, r2: Loose = {}, cell: Loose = {}, n1: Loose = {};
    if (CL) { ask.did("cubeCols"); all = CL.all; r1 = CL.r1; r2 = CL.r2; cell = CL.cell; n1 = CL.n1; }      // counted: this pass ran down the columns (step SP3; tools/perf/large.js)
    else {
      var t1 = top(k1, by, keep1), t2 = top(k2, by2, keep2);
      for (i = 0; i < rows.length; i++) {
        r = rows[i]!; a = k1 ? k1(r) : ""; b = k2 ? k2(r) : "";
        if (a == null || b == null) continue;                         // a line of no person, where people are counted
        if (k1) n1[a] = 1;
        if (t1 && !t1[a]) a = "~"; if (t2 && !t2[b]) b = "~";
        all = m.add(all, r);
        if (k1) r1[a] = m.add(r1[a], r);
        if (k2) { r2[b] = m.add(r2[b], r); cell[a + "|" + b] = m.add(cell[a + "|" + b], r); }
      }
    }
    var v1: Loose = {}, v2: Loose = {}, vc: Loose = {};
    Object.keys(r1).forEach(function (k) { v1[k] = m.val(r1[k]); }); Object.keys(r2).forEach(function (k) { v2[k] = m.val(r2[k]); }); Object.keys(cell).forEach(function (k) { vc[k] = m.val(cell[k]); });
    // a blank is no 0 (step HF9, point F435): a member, a part or a whole that has lines and not one figure in them has no figure, `null`, as an average
    // of nothing has; every reader of a cube knows it so. Asked only where a 0 stands and the measure has an empty cell at all
    var of = def.op ? null : ask.pvFig(MEAS[def.m]!), none = function (M: Loose) { return Object.keys(M).some(function (k) { return M[k] === 0; }); }, sum0 = all === undefined ? null : m.val(all);
    if (of && (sum0 === 0 || none(v1) || none(v2) || none(vc)) && ask.once(rows, "empty|" + def.m, function () { return rows.some(function (r) { return ask.value(of!(r)) === null; }); })) {
      var h1: Loose = {}, h2: Loose = {}, hc: Loose = {}, h0 = false; rows.forEach(function (r) {
        if (ask.value(of!(r)) === null) return; var a = k1 ? k1(r) : "", b = k2 ? k2(r) : ""; if (a == null || b == null) return;
        if (!has(v1, a)) a = "~"; if (!has(v2, b)) b = "~"; h0 = true; h1[a] = 1; h2[b] = 1; hc[a + "|" + b] = 1; });
      ([[v1, h1], [v2, h2], [vc, hc]] as [Loose, Loose][]).forEach(function (x) { Object.keys(x[0]).forEach(function (k) { if (x[0][k] === 0 && !x[1][k]) x[0][k] = null; }); }); if (sum0 === 0 && !h0) sum0 = null;
    }
    if (def.op && (def.form === "map" || def.form === "fmap") && none(v1)) {      // a map alone asks it of a figure worked out of two, either map alike (step R-Drawn-2, point F407): 0 out of an empty cell is no country's figure
      var ha = ask.had(rows, k1, ask.pvFig(MEAS[def.m]!)), hb = ask.had(rows, k1, ask.pvFig(MEAS[def.mb]!)); Object.keys(v1).forEach(function (k) { if (ask.hollow(def.op, v1[k], ha && !ha[k] ? null : 1, hb && !hb[k] ? null : 1)) v1[k] = null; });
    }
    function order(vals: Loose, dim: string, d2: Loose): string[] {
      var sort = d2.sort, keys = Object.keys(vals).filter(function (k) { return k !== "~"; }); if (!ask.isT(dim) && !ask.plain(d2)) return ordered(rows, def, d2, dim, dim === "*" ? dims : [dim], Object.keys(vals), vals);
      if (ask.isT(dim)) keys.sort();
      else if (sort === "data") keys.sort(ask.inData);      // as the rows have them, a new member at its own place among them (step OP1)
      else if (dim === "*" && ask.isT(dims[0]!) && sort !== "name") keys.sort(function (x, y) { var a = x.split(SEP)[0]!, b = y.split(SEP)[0]!; return a < b ? -1 : a > b ? 1 : ask.num(vals[y]) - ask.num(vals[x]); });
      else if (sort === "name") keys = ask.ordered(keys, function (k: string) { return dim === "*" ? k.split(SEP).map(function (p, j) { return ask.isT(dims[j]!) ? p : X.name(dims[j]!, p); }).join(SEP) : String(X.name(dim, k)); }, dim === "*" ? function (l: string[]) { return ask.several(l, SEP, dims.map(function (d) { return ask.isT(d) ? 0 : ask.by(DIM[d]); })); } : ask.by(DIM[dim]));      // the one order of names (step VF2); a combination: its first grouping's own order, then the next one's (step FL2, D36)
      else keys.sort(function (x, y) { return (vals[y] == null ? -Infinity : vals[y]) - (vals[x] == null ? -Infinity : vals[x]); });
      if (has(vals, "~")) keys.push("~");
      return keys;
    }
    return { m: m, by: by, by2: by2, keys1: k1 ? order(v1, by, def) : [], keys2: k2 ? order(v2, by2, ask.for2(def)) : [], v1: v1, v2: v2, cell: vc,
      total: sum0, count: ask.size(n1) };
  }
  return { ruleSays: ruleSays, ruleBy: ruleBy, ruleIo: ruleIo, daysOnly: daysOnly, OWNIO: OWNIO, ruled: ruled, apart: apart, own: own, yearBack: yearBack, yearPut: yearPut, blanks: blanks, keyFn: keyFn, cube: cube, ordName: ordName };
}
