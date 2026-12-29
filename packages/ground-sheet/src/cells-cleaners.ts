// The cleaners of a table: what is kept or handed on of a cell, its form, its edges, a rule of colour by value, a filter, a list, and of the table round
// them, is values that these rules know, and nothing else. What they do not know is left out, and never guessed.
// It stands by itself: what it needs of others is handed in (`ask`), and others use only what `cellsCleaners` gives.
import type { Cell, Day, Form, Loose, Raw, Table } from '@madav-studio/ground-figures';

// An edge of a cell (0: none), a rule of colour by value, a filter, and a list or a tick, each of one column (`c`), by its kind (`k`).
export interface Edge { c: string; w?: number; d?: string }
export interface Rule { c: number; k: string; [more: string]: any }
export interface Filter { c: number; k: string; v?: string[]; a?: any; b?: any; n?: number; r?: any }
export interface Offer { c: number; k: string; v?: string[] }
// The most a table holds: its rows and columns, the letters of a cell and of a formula. A sheet of any size hands in its own as `L`.
export interface Limits { rows: number; cols: number; cell: number; fm: number; [more: string]: number }

export interface CleanersAsk {
  readonly LIMITS: Limits; readonly CELLS: readonly string[];         // the most a table holds, and the roles a cell may have
  isObj(v: unknown): boolean;                                         // the canvas's own cleaners of one value: an object, a figure, a whole figure, words, a colour, a look, runs
  num(v: unknown, lo: number, hi: number): number | undefined; whole(v: unknown, lo: number, hi: number): number | undefined;
  words(v: unknown, most: number): string; colour(v: unknown): string | undefined; fmt(v: unknown): Raw; runs(v: unknown, full: string, most: number): Raw;
  readonly TPARTS: readonly string[]; readonly CELL_F: readonly string[]; readonly SIDES: readonly string[];      // a table's switches, the names of a cell's look, its four sides
  readonly TSTYLES: readonly (readonly [string, ...unknown[]])[]; readonly TSTYLE: Loose;                         // the styles a table may have, by name
  readonly DAY0: number; tdate(text: unknown): Day | null;            // how a day is counted, and read
  tbody(q: Raw): [number, number]; tmend(o: Raw, L?: Raw): Raw;       // where a table's figures stand, and a table made before per cents had one meaning, read the new way
  readonly page: { goal(): Loose | undefined; filters(): Loose | undefined };      // the one rule of a goal and the one of a filter
}

export function cellsCleaners(ask: CleanersAsk) {
  // The kinds of a form, and of a rule of colour by value; which dates, which ways below zero, which fractions a form may name.
  var NFS = ["num", "cur", "pct", "short", "date", "acc", "text", "sci", "frac", "dur", "own"], CVS = ["scale", "bars", "hi", "icons", "top", "dup", "spark", "goal"];
  var NF_P = ["d", "n", "m", "q", "t", "dt", "w", "l", "s"], NF_NG = ["r", "b", "rb"], NF_FR = ["99", "2", "4", "8", "10"];
  // How a cell's figure is written. The figure itself is kept as it was typed.
  function nfOf(v: Raw): Form | null {
    if (!ask.isObj(v) || NFS.indexOf(v.k) < 0) return null; var o: Form = { k: v.k }, d = ask.whole(v.d, 0, 6);
    if (v.k === "text") return o;
    if (v.k === "date") { o.p = NF_P.indexOf(v.p) >= 0 ? v.p : "d"; return o; }
    if (v.k === "frac") o.p = NF_FR.indexOf(v.p) >= 0 ? v.p : "99"; else if (v.k === "dur") { if (v.p === "s") o.p = "s"; } else if (d !== undefined) o.d = d;
    if (v.k !== "acc" && NF_NG.indexOf(v.ng) >= 0) o.ng = v.ng;
    if (v.th === 0 && /^(num|cur|acc|own)$/.test(v.k)) o.th = 0;
    if (v.k === "own") (["pre", "suf"] as const).forEach(function (k) { var t = ask.words(v[k], 20).replace(/\n/g, " "); if (t) o[k] = t; });
    if (/^(cur|short|acc)$/.test(v.k) && typeof v.cur === "string" && /^[A-Z]{3}$/.test(v.cur)) o.cur = v.cur;
    if (v.h === 1) o.h = 1;                                           // a table made before step TE1d: its formulas and its total read this cell as they did (`tmend`)
    return o;
  }
  // A rule of colour by value, of one column: a scale, bars, a figure or words that are met (`hi`), arrows or dots, the largest, those met more than once, a small line
  // of the row's figures (`f`: the column it starts from), and by a goal (typed, `a`, or the row's own in another column, `f`; `low`: lower is better).
  var CV_OP = ["gt", "lt", "bt", "has"];
  function cvOf(r: Raw, cols: number, L?: Raw): Rule | null {
    L = ask.isObj(L) ? L : ask.LIMITS;
    if (!ask.isObj(r) || CVS.indexOf(r.k) < 0 || typeof r.c !== "number" || r.c !== Math.floor(r.c) || r.c < 0 || r.c >= cols) return null;
    var x: Rule = { c: r.c, k: r.k }, col = ask.colour(r.col), fin = function (v: Raw) { return typeof v === "number" && isFinite(v) ? Math.max(-1e15, Math.min(1e15, v)) : undefined; };
    if (col) x.col = col;
    if (r.k === "hi") {
      if (CV_OP.indexOf(r.op) < 0) return null; x.op = r.op;
      if (r.op === "has") { var w = typeof r.w === "string" ? ask.words(r.w, 60).trim() : ""; if (!w) return null; x.w = w; return x; }
      var a = fin(r.a); if (a === undefined) return null; x.a = a;
      if (r.op === "bt") { var b = fin(r.b); if (b === undefined) return null; if (b < a) { x.a = b; b = a; } x.b = b; }
      return x;
    }
    if (r.k === "icons") { x.s = r.s === "dots" ? "dots" : "arrows"; delete x.col; return x; }
    if (r.k === "spark") { x.s = r.s === "bar" ? "bar" : "line"; var f0 = ask.whole(r.f, 0, cols - 1); if (f0 !== undefined && f0 !== r.c) x.f = f0; return x; }
    if (r.k === "goal") {                                             // by goal: the goal typed (`a`) or the row's own in another column (`f`), lower is better (`low`), the two borders in per cent (`g`)
      var fg = ask.whole(r.f, 0, cols - 1), ag = fin(r.a), gb = ask.page.goal() ? ask.page.goal()!.clean({ form: "figure", gb: r.g }).gb : r.g; delete x.col;
      if (fg !== undefined && fg !== r.c) x.f = fg; else if (ag !== undefined) x.a = ag; if (r.low === 1 || r.low === true) x.low = 1; if (gb) x.g = gb; return x;
    }
    if (r.k === "top") { var n = ask.whole(r.n, 1, L.rows); x.n = n === undefined ? 3 : n; if (r.low === 1 || r.low === true) x.low = 1; return x; }
    return x;
  }
  // A cell's edge: none, or a line's colour, its width in points where it is not 1, and its dash.
  function edgeOf(e: Raw): 0 | Edge | undefined {
    if (e === 0) return 0; if (!ask.isObj(e)) return undefined;
    var c = ask.colour(e.c); if (!c) return undefined;
    var o: Edge = { c: c }, w = ask.num(e.w, 0.25, 6); if (w !== undefined && w !== 1) o.w = w; if (e.d === "dash" || e.d === "dot") o.d = e.d;
    return o;
  }
  // A cell: its words, their runs, its role, how far it reaches, its look, its form, its formula and its edges. A cell with a formula has no words with a look of
  // their own: its words are its result (`ff`: the result a file saved; `ol`: the words of an answer that fills several cells).
  function cellOf(c: Raw, L?: Raw): Cell {
    if (!ask.isObj(c)) return { t: "" }; L = ask.isObj(L) ? L : ask.LIMITS;
    var full = ask.words(c.t, 100000), t = full.slice(0, L.cell || ask.LIMITS.cell), q: Cell = { t: t }, rn = ask.runs(c.runs, full, t.length);
    if (rn) q.runs = rn; if (ask.CELLS.indexOf(c.r) >= 0) q.r = c.r;
    var cs = ask.whole(c.cs, 1, L.cols), rs = ask.whole(c.rs, 1, L.rows); if (cs! > 1) q.cs = cs; if (rs! > 1) q.rs = rs;
    var f = ask.fmt(c.f), cf: Loose = {};
    if (f) ask.CELL_F.forEach(function (k) { if (f[k] !== undefined && !(k === "al" && f[k] === "justify") && !(k === "dir" && f[k] === "h") && !(k === "wrap" && f[k] !== "on") && !(k === "ind" && !f[k])) cf[k] = f[k]; });
    if (cf.fill2 && (!cf.fill || cf.fill === "none")) delete cf.fill2;      // a second colour needs a first
    if (Object.keys(cf).length) q.f = cf;
    var nf = nfOf(c.nf); if (nf) q.nf = nf;                               // how its figure is written
    var fm = typeof c.fm === "string" ? ask.words(c.fm, ask.LIMITS.fm).replace(/\n/g, " ").trim() : "";
    if (/^=./.test(fm)) { q.fm = fm; delete q.runs; if (c.ff === 1 || c.ff === true) q.ff = 1; else if (c.fa) q.fa = 1; if (!q.ff && Array.isArray(c.ol)) { var ol = c.ol.slice(0, L.rows).map(function (r: Raw) { return (Array.isArray(r) ? r : []).slice(0, L.cols).map(function (t) { return ask.words(t, L.cell || ask.LIMITS.cell); }); }); if (ol.length && ol[0].length && ol.length * ol[0].length > 1 && ol.every(function (r: Raw) { return r.length === ol[0].length; })) q.ol = ol; } }      // the words of an answer that fills several cells, as they were last worked out
    if (ask.isObj(c.bd)) { var bd: Loose = {}; ask.SIDES.forEach(function (s) { var e = edgeOf(c.bd[s]); if (e !== undefined) bd[s] = e; }); if (Object.keys(bd).length) q.bd = bd; }
    return q;
  }
  // A table whole: read the new way from here on (`pc`), every row as wide as the table, merged cells cut at its edge and never over one another.
  function table(o: Raw): Table { o = o.pc === 1 ? o : ask.tmend(o); var out = tidy(o); out.pc = 1; return out; }      // read the new way from here on (`pc`)
  function tidy(o: Raw, L?: Raw): Table {
    L = ask.isObj(L) ? L : ask.LIMITS;
    var out: Loose = {}, rows: Cell[][] = (Array.isArray(o.rows) ? o.rows : []).slice(0, L.rows).map(function (r: Raw) { return (Array.isArray(r) ? r : []).slice(0, L.cols).map(function (c) { return cellOf(c, L); }); });
    var cols = Math.max.apply(null, [1].concat(rows.map(function (r) { return r.length; })));
    if (!rows.length) rows = [[]];
    rows.forEach(function (r) { while (r.length < cols) r.push({ t: "" }); });
    var under = rows.map(function (r) { return r.map(function () { return false; }); });
    rows.forEach(function (r, ri) {
      r.forEach(function (c, ci) {
        if (under[ri][ci]) { r[ci] = { t: "" }; return; }
        var cs = Math.min(c.cs || 1, cols - ci), rs = Math.min(c.rs || 1, rows.length - ri), free = true, i, j;
        for (i = ri; i < ri + rs && free; i++) for (j = ci; j < ci + cs; j++) if (under[i][j]) { free = false; break; }
        if (!free) { cs = 1; rs = 1; }
        if (cs > 1) c.cs = cs; else delete c.cs; if (rs > 1) c.rs = rs; else delete c.rs;
        for (i = ri; i < ri + rs; i++) for (j = ci; j < ci + cs; j++) if (i !== ri || j !== ci) under[i][j] = true;
      });
    });
    out.rows = rows;
    return tkeys(o, out, rows.length, cols, L) as Table;
  }
  // The table's own values beside its cells, cleaned from `o` onto `out` for `n` rows by `cols` columns: its switches, style, widths and heights, colour by value,
  // filters, what is hidden, its groups, lists and ticks, how its columns are totalled, its link. `L`: the most a list or a merge may name (none: a table's own).
  function tkeys(o: Raw, out: Loose, n: number, cols: number, L?: Raw): Loose {
    L = ask.isObj(L) ? L : ask.LIMITS; var B: [number, number];
    ask.TPARTS.forEach(function (k) { if (o[k] === 0 || o[k] === 1 || o[k] === true || o[k] === false) out[k] = o[k] ? 1 : 0; });
    if (typeof o.st === "string" && o.st !== ask.TSTYLES[0][0] && Object.prototype.hasOwnProperty.call(ask.TSTYLE, o.st)) out.st = o.st;      // its style (the first one is no style kept)
    if (Array.isArray(o.cw)) { var cw: number[] = []; for (var i = 0; i < cols; i++) { var v = ask.num(o.cw[i], 0, 60); cw.push(v === undefined ? 0 : v); } if (cw.some(function (v) { return v > 0; })) out.cw = cw; }
    if (Array.isArray(o.rh)) { var rh: number[] = []; for (var k = 0; k < n; k++) { var h = ask.num(o.rh[k], 0, 60); rh.push(h === undefined ? 0 : h); } if (rh.some(function (v) { return v > 0; })) out.rh = rh; }
    if (o.fit === "shrink" || o.fit === "none") out.fit = o.fit;
    if (Array.isArray(o.cpad) && o.cpad.length === 4) { var cp = o.cpad.map(function (v: Raw) { return ask.num(v, 0, 1); }); if (cp.every(function (v: Raw) { return v !== undefined; })) out.cpad = cp; }
    if (Array.isArray(o.cv)) {
      var cv: Rule[] = [], had: Loose = {};
      o.cv.slice(0, 2 * L.cols).forEach(function (r: Raw) { var x = cvOf(r, cols, L); if (!x || had[x.c]) return; had[x.c] = 1; cv.push(x); });
      cv.sort(function (a, b) { return a.c - b.c; }); if (cv.length) out.cv = cv;
    }
    if (((o.fr === 1 || o.fr === true) && out.head) || o.fr === 2) {
      out.fr = o.fr === 2 ? 2 : 1;
      if (Array.isArray(o.fl)) {
        var fl: Filter[] = [], hadF: Loose = {};
        o.fl.slice(0, 2 * L.cols).forEach(function (r: Raw) { var x = flOf(r, cols, L); if (x && !hadF[x.c]) { hadF[x.c] = 1; fl.push(x); } });
        fl.sort(function (a, b) { return a.c - b.c; }); if (fl.length) out.fl = fl;
      }
    }
    if ((o.fzr === 1 || o.fzr === true) && out.head) out.fzr = 1;
    if (o.fd === 1 || o.fd === true) out.fd = 1;                     // its filters filter the page it stands on (a slide's table since step AF-E1; a dashboard's tile keeps the same word beside its table)
    if (o.fzc === 1 || o.fzc === true) out.fzc = 1;
    var idx = function (a: Raw, hi: number) { var seen: Loose = {}, x: number[] = []; (Array.isArray(a) ? a : []).slice(0, 2 * L.rows).forEach(function (v) { var w = ask.whole(v, 0, hi); if (w === v && !seen[w!]) { seen[w!] = 1; x.push(w!); } }); return x.sort(function (a1, b1) { return a1 - b1; }); };
    B = ask.tbody({ rows: { length: n }, head: out.head || out.fr, total: out.total });
    var hr = idx(o.hr, n - 1).filter(function (i) { return i >= B[0] && i < B[1]; }); if (hr.length) out.hr = hr;
    var hc = idx(o.hc, cols - 1); if (hc.length && hc.length < cols) out.hc = hc;
    if (ask.isObj(o.gb) && ask.whole(o.gb.c, 0, cols - 1) === o.gb.c) {
      var gb: { c: number; shut?: string[] } = { c: o.gb.c }, sh: string[] = [], seenS: Loose = {};
      (Array.isArray(o.gb.shut) ? o.gb.shut : []).slice(0, L.rows).forEach(function (t: Raw) { if (typeof t !== "string") return; t = ask.words(t, (L.cell || ask.LIMITS.cell)).trim(); if (!seenS["~" + t]) { seenS["~" + t] = 1; sh.push(t); } });
      if (sh.length) gb.shut = sh; out.gb = gb;
    }
    if (Array.isArray(o.ad)) out.ad = idx(o.ad, cols - 1);      // and those that say they are added up
    if (Array.isArray(o.av)) out.av = idx(o.av, cols - 1);      // its averaged columns, as a downloaded file says them: never kept in the app, which asks the rule
    if (Array.isArray(o.dv)) {
      var dv: Offer[] = [], hadD: Loose = {};
      o.dv.slice(0, 2 * L.cols).forEach(function (r: Raw) { var x = dvOf(r, cols, L); if (x && !hadD[x.c]) { hadD[x.c] = 1; dv.push(x); } });
      dv.sort(function (a, b) { return a.c - b.c; }); if (dv.length) out.dv = dv;
    }
    if (Array.isArray(o.kd)) {      // its columns a person says are added up ("sum") or averaged ("avg"), one a column
      var kd: { c: number; k: string }[] = [], hadK: Loose = {};
      o.kd.slice(0, 2 * L.cols).forEach(function (r: Raw) { if (!ask.isObj(r) || (r.k !== "sum" && r.k !== "avg") || ask.whole(r.c, 0, cols - 1) !== r.c || hadK[r.c]) return; hadK[r.c] = 1; kd.push({ c: r.c, k: r.k }); });
      kd.sort(function (a, b) { return a.c - b.c; }); if (kd.length) out.kd = kd;
    }
    if (ask.isObj(o.ln) && typeof o.ln.s === "string" && /^[a-z0-9]{4,12}$/.test(o.ln.s)) { out.ln = { s: o.ln.s }; if (typeof o.ln.h === "string" && /^[a-z0-9]{1,16}$/.test(o.ln.h)) out.ln.h = o.ln.h; var lc = (Array.isArray(o.ln.c) ? o.ln.c : []).filter(function (x: Raw) { return Array.isArray(x) && typeof x[0] === "string" && /^(month|[dm]\d{1,4})$/.test(x[0]) && typeof x[1] === "string"; }).slice(0, L.cols).map(function (x: Raw) { return [x[0], x[1].replace(/\s+/g, " ").trim().slice(0, 120)]; }); if (lc.length) out.ln.c = lc; }
    return out;
  }
  // A list (thirty values at the most, each once) or a tick in a column's cells.
  function dvOf(r: Raw, cols: number, L?: Raw): Offer | null {
    L = ask.isObj(L) ? L : ask.LIMITS;
    if (!ask.isObj(r) || (r.k !== "list" && r.k !== "tick") || ask.whole(r.c, 0, cols - 1) !== r.c) return null;
    var x: Offer = { c: r.c, k: r.k };
    if (r.k === "list") { var seen: Loose = {}; x.v = []; (Array.isArray(r.v) ? r.v : []).slice(0, 60).forEach(function (t: Raw) { if (typeof t !== "string") return; t = ask.words(t, (L.cell || ask.LIMITS.cell)).replace(/\n/g, " ").trim(); if (!t || seen["~" + t.toLowerCase()] || x.v!.length >= 30) return; seen["~" + t.toLowerCase()] = 1; x.v!.push(t); }); if (!x.v!.length) return null; }
    return x;
  }
  // An hour at the end of a day's words; the kinds of a filter: the values it shows, figures greater, less or between, the largest, months, a rule of the app's one
  // filter (`r`), colours (`dye`); a month as a filter names it.
  var HOUR = /[ T]\d{1,2}:\d{2}(:\d{2})?$/, FLS = ["v", "gt", "lt", "bt", "top", "mo", "r", "dye"], MO = /^\d{4}-(0[1-9]|1[0-2])$/;
  function dayAlone(t: string): string { return t.replace(HOUR, ""); }      // a day's words without its hour
  // The month a day, a month or a quarter stands in ("2026-03"), or nothing.
  function monthKey(t: unknown): string { var x = ask.tdate(t), d; if (!x || (x.time && !x.day)) return ""; d = new Date(ask.DAY0 + Math.floor(x.v + 1e-9) * 864e5); return d.getUTCFullYear() + "-" + (d.getUTCMonth() < 9 ? "0" : "") + (d.getUTCMonth() + 1); }
  // One filter of a table, as values; "bt" and "mo" may leave one end open.
  function flOf(r: Raw, cols: number, L?: Raw): Filter | null {
    L = ask.isObj(L) ? L : ask.LIMITS;
    if (!ask.isObj(r) || FLS.indexOf(r.k) < 0 || typeof r.c !== "number" || r.c !== Math.floor(r.c) || r.c < 0 || r.c >= cols) return null;
    var x: Filter = { c: r.c, k: r.k };
    if (r.k === "v") {
      if (!Array.isArray(r.v)) return null; var seen: Loose = {}; x.v = [];
      r.v.slice(0, L.rows).forEach(function (t: Raw) { if (typeof t !== "string") return; t = ask.words(t, (L.cell || ask.LIMITS.cell)).trim(); if (seen["~" + t]) return; seen["~" + t] = 1; x.v!.push(t); });
      return x;
    }
    if (r.k === "r") { var F9 = ask.page.filters(); x.r = F9 ? F9.clean(r.r) : null; if (Array.isArray(x.r)) return { c: r.c, k: "v", v: x.r.map(F9!.bare) }; return x.r ? x : null; }      // a rule of the app's one rule of a filter
    if (r.k === "dye") { x.v = (Array.isArray(r.v) ? r.v : []).filter(function (t: Raw, i: number, l: Raw[]) { return typeof t === "string" && /^[gliw]:[#\w]{1,24}$/.test(t) && l.indexOf(t) === i; }).slice(0, 60); return x.v!.length ? x : null; }      // the colours a cell wears
    if (r.k === "top") { var nn = ask.whole(r.n, 1, L.rows); if (nn === undefined) return null; x.n = nn; return x; }
    var end = function (v: Raw) { return r.k === "mo" ? (MO.test(v) ? v : undefined) : typeof v === "number" && isFinite(v) ? Math.max(-1e15, Math.min(1e15, v)) : undefined; }, a = end(r.a), b = r.k === "bt" || r.k === "mo" ? end(r.b) : undefined;
    if (a === undefined && b === undefined) return null; if (a !== undefined && b !== undefined && b < a) { var t0 = a; a = b; b = t0; }
    if (a !== undefined) x.a = a; if (b !== undefined) x.b = b;
    return x;
  }
  return { NFS, CVS, NF_P, NF_NG, NF_FR, CV_OP, HOUR, FLS, MO, nfOf, cvOf, edgeOf, cellOf, table, tidy, tkeys, dvOf, dayAlone, monthKey, flOf };
}
