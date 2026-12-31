// The rules of some 150 rarer functions: addresses in words, statistics, days, loans, units, patterns in words, sums over a list with conditions. Each is a line of the
// engine's one table of functions (`FnLine`), worked out by the published definition of a spreadsheet's functions and by nothing else.
// The first screen asks none of them, so they are handed to the engine later, once; until then a cell that needs one keeps the words it had. What a rule asks of the
// engine (a value as a figure, a range in order, a day) is the engine's own (`Hand`), never a second reader here. Values in, values out: the day and the chance a rule needs
// come from the engine too. Which way was taken where the definition leaves a choice stands in old-studio/docs/reference/data-formula.md.
import type { Failed, Hand, FnLine, FnLines, Loose, Table, Tree, Work } from './engine.ts';

// What the page has to say: the address of a link where it is one the app opens, "" where it is none.
export interface LaterAsk { web(address: string): string }

export function laterFunctions(ask: LaterAsk): (H: Hand) => FnLines { return function (H) {
  var fE = H.fE, isE = H.isE, isR = H.isR, fNum = H.fNum, fStr = H.fStr, fBool = H.fBool, fOne = H.fOne, fInt = H.fInt, XL = "_xlfn.", ROWS = 1048576, COLS = 16384, L: FnLines = {};
  function bad(A: Loose[]) { for (var i = 0; i < A.length; i++) if (isE(A[i])) return A[i]; return null; }      // the first error among values
  function given(A: Loose[], i: Loose) { return A.length > i && A[i] !== null && A[i].k !== "nil"; }      // whether a value was written there

  // ---- Finding
  // so many rows and columns from a place, as the engine reads a reference; past the last row or column a sheet can have: none
  function cellsAt(r: Loose, c: Loose, h: Loose, w: Loose, asked?: Loose): Tree | Failed {      // (`asked`: 1 so many rows, 2 so many columns were asked by their number, 3 both: as many as that, though it is every one a sheet can have)
    if (r < 0 || c < 0 || h < 1 || w < 1 || r + h > ROWS || c + w > COLS) return fE("#REF!"); var e = function (all: Loose, r: Loose, c: Loose) { return { k: "ref", all: all, r: r, c: c, ar: true, ac: true }; };
    if (h === ROWS && !(asked & 1)) return { k: "rng", a: e("col", 0, c), b: e("col", 1e9, c + w - 1) }; if (w === COLS && !(asked & 2)) return { k: "rng", a: e("row", r, 0), b: e("row", r + h - 1, 1e9) };
    return h * w === 1 ? { k: "ref", r: r, c: c, ar: true, ac: true, loose: 1 } : { k: "rng", a: e(undefined, r, c), b: e(undefined, r + h - 1, c + w - 1), loose: 1 };
  }
  // the cells a value names: { far: the sheet's term | null, r, c, h, w }, an error, or null where it is no reference. INDEX names the cell it finds
  function named(x: Loose, ev: Work, T: Table): Loose {
    x = T.real(x); var p = x.k === "far" ? x.p : x, a, b, B, q, r, c; if (x.k === "err") return fE(x.v, null, x.why);
    if (x.k === "fn" && x.n === "INDEX" && x.args.length > 1) {
      q = named(x.args[0], ev, T); if (!q || isE(q)) return q; r = fInt(fOne(ev(x.args[1]))); c = given(x.args, 2) ? fInt(fOne(ev(x.args[2]))) : null; if (isE(r)) return r; if (isE(c)) return c;
      if (c === null) { if (q.h === 1 && q.w > 1) { c = r; r = 1; } else c = q.w === 1 ? 1 : 0; } if (r < 0 || c < 0) return fE("#VALUE!"); if (r > q.h || c > q.w) return fE("#REF!");
      return { far: q.far, r: q.r + (r ? r - 1 : 0), c: q.c + (c ? c - 1 : 0), h: r ? 1 : q.h, w: c ? 1 : q.w };
    }
    if (!p || (x.k !== "ref" && x.k !== "rng" && x.k !== "far")) return null; a = x.k === "ref" ? x : p.a; b = x.k === "ref" ? x : p.b || p.a;
    if (a.all) return a.all === "col" ? { far: x.k === "far" ? x : null, r: 0, c: Math.min(a.c, b.c), h: ROWS, w: Math.abs(a.c - b.c) + 1 } : { far: null, r: Math.min(a.r, b.r), c: 0, h: Math.abs(a.r - b.r) + 1, w: COLS };
    if (x.k === "far") { B = T.farBox(x); if (!B) return fE("#REF!"); } else B = T.box(x); return B ? { far: x.k === "far" ? x : null, r: B[0], c: B[2], h: B[1] - B[0] + 1, w: B[3] - B[2] + 1 } : fE("#REF!");
  }
  function asTerm(q: Loose, r: Loose, c: Loose, h: Loose, w: Loose, asked: Loose) { var y = cellsAt(r, c, h, w, asked); if (isE(y) || !q.far) return y; return { k: "far", s: q.far.s, c: "!", w: q.far.w, dyn: q.far.dyn, p: y.k === "ref" ? { a: y, b: null } : { a: y.a, b: y.b } }; }
  function offset(A: Loose[], ev: Work, T: Table) {
    var q = named(A[0], ev, T), V = [1, 2, 3, 4].map(function (i: Loose) { return given(A, i) ? fInt(fOne(ev(A[i]))) : null; }), e = bad(V), h, w, r, c; if (!q) return fE("#VALUE!"); if (isE(q)) return q; if (e) return e;
    h = V[2] === null ? q.h : V[2]; w = V[3] === null ? q.w : V[3]; if (!h || !w) return fE("#REF!"); r = q.r + (V[0] || 0); c = q.c + (V[1] || 0);
    if (h < 0) { r += h + 1; h = -h; } if (w < 0) { c += w + 1; w = -w; } return asTerm(q, r, c, h, w, (V[2] === null ? 0 : 1) + (V[3] === null ? 0 : 2));      // below zero: so many up, or to the left
  }
  // the cells words name: B2, $B$2:$C$9, B:B, 2:4, Rates!B2 of another tab of the same data source; with FALSE as R2C3, R[1]C[-1], R2, C3. Never an address outside the source
  function indirect(A: Loose[], ev: Work, T: Table) {
    var t = fOne(ev(A[0])), a1 = given(A, 1) ? fBool(fOne(ev(A[1]))) : true, own: Loose = T.own(), x: Loose, m, at, me, it, abs = function (e: Loose) { return Object.assign({}, e, { k: "ref", ar: true, ac: true }); };
    if (isE(t)) return t; if (isE(a1)) return a1; t = fStr(t).trim(); if (!t || t.length > 300) return fE("#REF!"); m = /^((?:'(?:[^']|'')+'|[^'!]+)!)?([^!]+)$/.exec(t); if (!m) return fE("#REF!");
    if (!a1) { x = byNumbers(m[2], T.at()); if (!x) return fE("#REF!"); t = (m[1] || "") + x; }
    if (m[1] && !H.host()) { if (own) throw { away: "file" }; return fE("#REF!"); }      // (a downloaded page has no sheets to ask: the figure it was written with stays)
    x = H.tree(H.home("=" + t, own)); if (x.k === "ref") return Object.assign(abs(x), { loose: 1 }); if (x.k === "rng") return { k: "rng", a: abs(x.a), b: abs(x.b), loose: x.a.all ? undefined : 1 }; if (x.k !== "far" || !x.p) return fE("#REF!");
    at = { a: abs(x.p.a), b: x.p.b ? abs(x.p.b) : null }; if (x.s === own) return at.b ? { k: "rng", a: at.a, b: at.b, loose: at.a.all ? undefined : 1 } : Object.assign(at.a, { loose: 1 });
    it = H.host().list(); me = it.filter(function (q: Loose) { return q.id === own; })[0]; it = it.filter(function (q: Loose) { return q.id === x.s; })[0]; if (!me || !it || !me.book || me.book !== it.book) return fE("#REF!");
    return { k: "far", s: x.s, c: "!", w: x.w, p: at, dyn: 1 };
  }
  // an address by numbers (R2C3, R[-1]C, R2:R4, C3) as the letters say it, from the cell [r, c]; "" where it is none
  function byNumbers(t: Loose, at: Loose) {
    var end = function (s: Loose) { var m = /^(?:R(\d+|\[-?\d+\])?)?(?:C(\d+|\[-?\d+\])?)?$/i.exec(s), n = function (v: Loose, here: Loose) { return v === undefined ? here : v.charAt(0) === "[" ? here + +v.slice(1, -1) : +v - 1; }; if (!m || !s) return null; return { r: /^R/i.test(s) ? n(m[1], at[0]) : null, c: /C/i.test(s) ? n(m[2], at[1]) : null }; };
    var P = t.split(":"), a: Loose = end(P[0].trim()), b: Loose = P.length > 1 ? end(P[1].trim()) : null, say = function (q: Loose) { return (q.c === null ? "" : "$" + H.colAZ(q.c)) + (q.r === null ? "" : "$" + (q.r + 1)); }, ok = function (q: Loose) { return !!q && (q.r === null || q.r >= 0) && (q.c === null || q.c >= 0); };
    if (P.length > 2 || !ok(a) || (P.length > 1 && (!ok(b) || (a.r === null) !== (b.r === null) || (a.c === null) !== (b.c === null)))) return ""; return a.r === null || a.c === null || b ? say(a) + ":" + say(b || a) : say(a);
  }
  L.OFFSET = [3, 5, null, "lazy", null, null, offset]; L.INDIRECT = [1, 2, null, "lazy", null, null, indirect];      // (the engine reads the cells they name itself, `real`)
  L.XMATCH = [2, 4, function (A: Loose[]) {
    var key = fOne(A[0]), rg = A[1], mode = given(A, 2) ? fInt(fOne(A[2])) : 0, way = given(A, 3) ? fInt(fOne(A[3])) : 1, at, e = bad([key, rg, mode, way]); if (e) return e;
    if ([-1, 0, 1, 2].indexOf(mode) < 0 || [-2, -1, 1, 2].indexOf(way) < 0 || (isR(rg) && rg.g.length > 1 && rg.g[0].length > 1)) return fE("#VALUE!");
    at = H.fSeek(way < 0 ? H.fBack(rg) : rg, key, mode === 2 ? 0 : mode, mode === 0); if (at >= 0 && way < 0 && isR(rg)) at = Math.max(rg.g.length, rg.g[0].length) - 1 - at;
    return at < 0 ? fE("#N/A", mode !== 2 && typeof key === "string" && /[*?]/.test(key) ? ["wild3"] : undefined) : at + 1;
  }, "raw", XL + "XMATCH", [0, 1]];
  L.ADDRESS = [2, 5, function (A: Loose[]) {
    var r = fInt(A[0]), c = fInt(A[1]), k = given(A, 2) ? fInt(A[2]) : 1, a1 = given(A, 3) ? fBool(A[3]) : true, e = bad([r, c, k, a1]), t, one = function (n: Loose, held: Loose) { return held ? String(n) : "[" + n + "]"; }; if (e) return e;
    if (r < 1 || r > ROWS || c < 1 || c > COLS || k < 1 || k > 4) return fE("#VALUE!"); t = a1 ? H.refSay({ r: r - 1, c: c - 1, ar: k < 3, ac: k % 2 === 1 }) : "R" + one(r, k < 3) + "C" + one(c, k % 2 === 1);
    return (A.length > 4 && A[4] !== null ? (fStr(A[4]) ? H.sheetSay(fStr(A[4])) : "") + "!" : "") + t;
  }, "one"];
  L.AREAS = [1, 1, function (A: Tree[], ev: Work, T: Table) { var n = 0, i, q, l = A[0].k === "areas" ? A[0].l : [A[0]]; for (i = 0; i < l.length; i++) { q = named(l[i], ev, T); if (!q) return fE("#VALUE!"); if (isE(q)) return q; n++; } return n; }, "lazy"];
  // the formula of the first cell named, as the bar over the sheet shows it, "" where it holds none; null: no cell is named
  function formulaOf(x: Loose, ev: Work, T: Table) {
    var q = named(x, ev, T), t; if (!q || isE(q)) return q; if (!q.far) return H.spoken(T.raw(q.r, q.c).fm, T.own() || undefined);
    t = T.far({ k: "far", s: q.far.s, c: "!", w: q.far.w, dyn: q.far.dyn, p: { a: cellsAt(q.r, q.c, 1, 1), b: null } }); if (isE(t)) return t; return H.host() && H.host().formula ? H.spoken(H.host().formula(q.far.s, q.r, q.c), q.far.s) : "";
  }
  L.FORMULATEXT = [1, 1, function (A: Tree[], ev: Work, T: Table) { var t = formulaOf(A[0], ev, T); return t === null ? fE("#VALUE!") : t || fE("#N/A"); }, "lazy", XL + "FORMULATEXT"];
  L.HYPERLINK = [1, 2, function (A: Tree[], ev: Work, T: Table) {
    var t = fOne(ev(A[0])), say = A.length > 1 ? fOne(ev(A[1])) : t, u; if (isE(t)) return t; u = ask.web(fStr(t)); if (u && !isE(say)) T.web(u); return A.length > 1 ? say : fStr(t);
  }, "lazy"];

  // ---- Many figures
  // the values of what was given where words and ticks count too (AVERAGEA): in a range a word is 0, TRUE 1, FALSE 0, an empty cell passed by; typed days are their days, as everywhere
  function counted(A: Loose[]) {
    var out: Loose[] = [], err: Loose = null; A.forEach(function (v: Loose) { H.fEach(H.fDays(v) || v, function (x: Loose, inR: Loose) {
      var y; if (err || x === null) return; if (isE(x)) { err = x; return; } if (!inR) { y = fNum(x); if (isE(y)) err = y; else out.push(y); return; }
      if (typeof x !== "number" && !H.isB(x)) { y = H.fFig(v, x); if (y === undefined) y = H.fCellDay(v, x); x = y === undefined ? 0 : y; } out.push(typeof x === "number" ? x : fNum(x));
    }); }); return err || out;
  }
  function mean(x: Loose) { return H.fSum(x) / x.length; }
  function apart(x: Loose, p: Loose) { var m = mean(x), s = 0; x.forEach(function (v: Loose) { s += Math.pow(v - m, p); }); return s; }      // the distances from the average, each raised to a power, added up
  function edge(x: Loose, way: Loose) { var a = x[0], i; for (i = 1; i < x.length; i++) if ((x[i] - a) * way > 0) a = x[i]; return a; }
  function flat(x: Loose) { return edge(x, 1) === edge(x, -1); }      // whether every figure is the same
  function whole(fn: Loose, least: Loose, why: Loose, takes?: Loose): FnLine { return [1, 99, function (A: Loose[]) { var x = takes ? counted(A) : H.fNums(A); return isE(x) ? x : x.length < least ? fE(why) : fn(x, A); }, null, null, 1]; }
  L.AVERAGEA = whole(function (x: Loose, A: Loose[]) { return H.fMid(mean(x), A); }, 1, "#DIV/0!", true);
  L.MAXA = [1, 99, function (A: Loose[]) { var x = counted(A); return isE(x) ? x : x.length ? edge(x, 1) : 0; }, null, null, 1]; L.MINA = [1, 99, function (A: Loose[]) { var x = counted(A); return isE(x) ? x : x.length ? edge(x, -1) : 0; }, null, null, 1];
  L.VARA = whole(function (x: Loose) { return apart(x, 2) / (x.length - 1); }, 2, "#DIV/0!", true); L.STDEVA = whole(function (x: Loose) { return Math.sqrt(apart(x, 2) / (x.length - 1)); }, 2, "#DIV/0!", true);
  L.AVEDEV = whole(function (x: Loose) { var m = mean(x); return mean(x.map(function (v: Loose) { return Math.abs(v - m); })); }, 1, "#NUM!"); L.DEVSQ = whole(function (x: Loose) { return apart(x, 2); }, 1, "#NUM!");
  L.HARMEAN = whole(function (x: Loose) { return edge(x, -1) <= 0 ? fE("#NUM!") : x.length / x.reduce(function (s: Loose, v: Loose) { return s + 1 / v; }, 0); }, 1, "#NUM!");
  L.SKEW = whole(function (x: Loose) { var n = x.length, s; if (flat(x)) return fE("#DIV/0!"); s = Math.sqrt(apart(x, 2) / (n - 1)); return n / ((n - 1) * (n - 2)) * apart(x, 3) / Math.pow(s, 3); }, 3, "#DIV/0!");
  L.KURT = whole(function (x: Loose) { var n = x.length, v; if (flat(x)) return fE("#DIV/0!"); v = apart(x, 2) / (n - 1); return n * (n + 1) / ((n - 1) * (n - 2) * (n - 3)) * apart(x, 4) / (v * v) - 3 * (n - 1) * (n - 1) / ((n - 2) * (n - 3)); }, 4, "#DIV/0!");
  L.TRIMMEAN = [2, 2, function (A: Loose[]) {
    var O = H.fOrder(A[0]), p = fNum(fOne(A[1])), n = O.rk.length, k; if (O.re) return O.re; if (isE(p)) return p; if (p < 0 || p >= 1 || !n) return fE("#NUM!"); k = Math.floor(n * p / 2 + 1e-9); return H.fMid(mean(O.rk.slice(k, n - k)), [A[0]]);
  }, "raw", null, [1]];
  // the same rule under its later name
  [["MODE.SNGL", "MODE", 1], ["RANK.EQ", "RANK", [0, 1]], ["PERCENTILE.INC", "PERCENTILE", [1]], ["QUARTILE.INC", "QUARTILE", [1]]].forEach(function (q: Loose) { var F = H.FNS[q[1]]; L[q[0]] = [F[0], F[1], F[2], F[3], XL + q[0], q[2]]; });
  function under(O: Loose, x: Loose) { return H.fUnder(O.rk, x); }      // how many of a range's figures are smaller
  function same(O: Loose, x: Loose) { var i = under(O, x), k = i; while (k < O.rk.length && O.rk[k] === x) k++; return k - i; }      // how many are that very figure
  L["RANK.AVG"] = [2, 3, function (A: Loose[]) {
    var x = fOne(A[0]), up = given(A, 2) ? fNum(fOne(A[2])) : 0, O, a, k, n; if (isE(x)) return x; x = x === null ? fE("#N/A") : fNum(x); if (isE(x)) return x; if (isE(A[1])) return A[1]; if (isE(up)) return up;
    O = H.fOrder(A[1]); n = O.rk.length; k = same(O, x); if (!k) return fE("#N/A"); a = under(O, x); return (up ? a + 1 : n - a - k + 1) + (k - 1) / 2;
  }, "raw", XL + "RANK.AVG", [0, 1]];
  function exclusive(v: Loose, k: Loose) { var O = H.fOrder(v), n = O.rk.length, p = k * (n + 1), lo = Math.floor(p + 1e-12); if (O.re) return O.re; if (!n || p < 1 - 1e-12 || p > n + 1e-12) return fE("#NUM!"); lo = Math.min(Math.max(lo, 1), n); return lo < n ? O.rk[lo - 1] + Math.max(0, p - lo) * (O.rk[lo] - O.rk[lo - 1]) : O.rk[n - 1]; }
  L["PERCENTILE.EXC"] = [2, 2, function (A: Loose[]) { var k = fNum(fOne(A[1])); return isE(k) ? k : k <= 0 || k >= 1 ? fE("#NUM!") : exclusive(A[0], k); }, "raw", XL + "PERCENTILE.EXC", [1]];
  L["QUARTILE.EXC"] = [2, 2, function (A: Loose[]) { var q = fInt(fOne(A[1])); return isE(q) ? q : q < 1 || q > 3 ? fE("#NUM!") : exclusive(A[0], q / 4); }, "raw", XL + "QUARTILE.EXC", [1]];
  // the share of a range that lies under a figure, cut to so many digits (three); one between two figures lies between their shares
  function share(exc: Loose, name?: Loose): FnLine {
    return [2, 3, function (A: Loose[]) {
      var O = H.fOrder(A[0]), n = O.rk.length, x = fNum(fOne(A[1])), d = given(A, 2) ? fInt(fOne(A[2])) : 3, at = function (v: Loose) { return exc ? (under(O, v) + 1) / (n + 1) : n > 1 ? under(O, v) / (n - 1) : 1; }, i, v, a, b;
      if (O.re) return O.re; if (isE(x)) return x; if (isE(d)) return d; if (!n || d < 1) return fE("#NUM!"); if (x < O.rk[0] || x > O.rk[n - 1]) return fE("#N/A");
      i = under(O, x); if (O.rk[i] === x) v = at(x); else { a = O.rk[i - 1]; b = O.rk[i]; v = at(a) + (x - a) / (b - a) * (at(b) - at(a)); } d = Math.pow(10, Math.min(d, 15)); return Math.floor(v * d + 1e-9) / d;
    }, "raw", name ? XL + name : null, [1]];
  }
  L.PERCENTRANK = share(false); L["PERCENTRANK.INC"] = share(false, "PERCENTRANK.INC"); L["PERCENTRANK.EXC"] = share(true, "PERCENTRANK.EXC");
  // two ranges of the same size, a pair a place; a pair counts where both are figures. -> { n, x, y: their averages, xx, yy, xy: the products of their distances from them, added up; sq: the squares of their differences, the differences and the sums of their squares, added up }, or an error
  function line(g: Loose) { var l = [], i, j; for (i = 0; i < g.length; i++) for (j = 0; j < g[i].length; j++) l.push(g[i][j]); return l; }
  function pairs(a: Loose, b: Loose) {      // (kept with the first range as long as it stands: a column of forecasts walks its months once)
    if (!isR(a) || !isR(b)) return paired(a, b); var L = a.pq || (a.pq = []), i, o; for (i = 0; i < L.length; i++) if (L[i][0] === b) return L[i][1]; o = paired(a, b); if (L.length > 5) L.shift(); L.push([b, o]); return o;
  }
  function paired(a: Loose, b: Loose) {
    var P = [], X, Y, i, x, y, o: Loose; if (isE(a)) return a; if (isE(b)) return b; var cells = function (v: Loose) { v = H.fDays(v) || v; return { v: v, g: isR(v) ? line(v.g) : [v] }; }, fig = function (q: Loose, i: Loose) { var w = q.g[i]; if (isE(w)) return w; w = isR(q.v) ? H.fFig(q.v, w) : w === null ? undefined : fNum(w); return w; };
    X = cells(a); Y = cells(b); if (X.g.length !== Y.g.length) return fE("#N/A"); H.looked(X.g.length * 2);
    for (i = 0; i < X.g.length; i++) { x = fig(X, i); if (isE(x)) return x; y = fig(Y, i); if (isE(y)) return y; if (x !== undefined && y !== undefined) P.push([x, y]); }
    o = { n: P.length, x: 0, y: 0, xx: 0, yy: 0, xy: 0, sq: [0, 0, 0] }; P.forEach(function (p: Loose) { o.sq[0] += (p[0] - p[1]) * (p[0] - p[1]); o.sq[1] += p[0] * p[0] - p[1] * p[1]; o.sq[2] += p[0] * p[0] + p[1] * p[1]; }); if (!P.length) return o; o.x = mean(P.map(function (p: Loose) { return p[0]; })); o.y = mean(P.map(function (p: Loose) { return p[1]; })); o.flat = flat(P.map(function (p: Loose) { return p[0]; })); o.even = flat(P.map(function (p: Loose) { return p[1]; }));
    P.forEach(function (p: Loose) { var u = p[0] - o.x, w = p[1] - o.y; o.xx += u * u; o.yy += w * w; o.xy += u * w; }); return o;
  }
  function two(least: Loose, why: Loose, fn: Loose, name?: Loose): FnLine { return [2, 2, function (A: Loose[]) { var q = pairs(A[0], A[1]); return isE(q) ? q : q.n < least ? fE(q.n ? "#DIV/0!" : why) : fn(q); }, "raw", name ? XL + name : null, 1]; }
  function along(q: Loose) { return q.flat || q.even ? fE("#DIV/0!") : Math.max(-1, Math.min(1, q.xy / Math.sqrt(q.xx * q.yy))); }
  L.CORREL = two(1, "#DIV/0!", along); L.PEARSON = two(1, "#N/A", along); L.RSQ = two(1, "#N/A", function (q: Loose) { var r = along(q); return isE(r) ? r : r * r; });
  L.COVAR = two(1, "#DIV/0!", function (q: Loose) { return q.xy / q.n; }); L["COVARIANCE.P"] = two(1, "#DIV/0!", function (q: Loose) { return q.xy / q.n; }, "COVARIANCE.P"); L["COVARIANCE.S"] = two(2, "#DIV/0!", function (q: Loose) { return q.xy / (q.n - 1); }, "COVARIANCE.S");
  // the straight line nearest to the pairs: the first range is what is told (y), the second what it is told from (x)
  L.SLOPE = two(1, "#N/A", function (q: Loose) { return q.even ? fE("#DIV/0!") : q.xy / q.yy; }); L.INTERCEPT = two(1, "#N/A", function (q: Loose) { return q.even ? fE("#DIV/0!") : q.x - q.xy / q.yy * q.y; });
  L.STEYX = two(3, "#DIV/0!", function (q: Loose) { return q.even ? fE("#DIV/0!") : Math.sqrt(Math.max(0, q.xx - q.xy * q.xy / q.yy) / (q.n - 2)); });
  L.FORECAST = [3, 3, function (A: Loose[]) { var x = fNum(fOne(A[0])), q = isE(x) ? x : pairs(A[1], A[2]); return isE(q) ? q : !q.n ? fE("#N/A") : q.even ? fE("#DIV/0!") : q.x + q.xy / q.yy * (x - q.y); }, "raw", null, [0, 1, 1]]; L["FORECAST.LINEAR"] = L.FORECAST.slice() as FnLine; L["FORECAST.LINEAR"][4] = XL + "FORECAST.LINEAR";
  // the bell curve: how much of it lies below a place (by its series near the middle, by its continued fraction far out), and the place under which so much lies
  function below(z: Loose) {
    var x = Math.abs(z) / Math.SQRT2, s, t, k, f, c, d, q; if (x < 3) { s = t = x; for (k = 1; k < 200 && t > s * 1e-18; k++) { t *= 2 * x * x / (2 * k + 1); s += t; } s *= Math.exp(-x * x) / Math.sqrt(Math.PI); return z < 0 ? 0.5 - s : 0.5 + s; }
    f = c = x; d = 0; for (k = 1; k < 300; k++) { d = x + k / 2 * d; d = 1 / d; c = x + k / 2 / c; q = c * d; f *= q; if (Math.abs(q - 1) < 1e-16) break; } s = Math.exp(-x * x) / (f * Math.sqrt(Math.PI)) / 2; return z < 0 ? s : 1 - s;
  }
  function height(z: Loose) { return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); }
  function place(p: Loose): Loose {
    if (p > 0.5) return -place(1 - p); var z = p === 0.5 ? 0 : -Math.sqrt(-2 * Math.log(p)), i, b, to; if (!z) return 0;
    for (i = 0; i < 60; i++) { b = below(z); to = z - Math.log(b / p) * b / height(z); if (Math.abs(to - z) <= 1e-15 * Math.max(1, Math.abs(z))) return to; z = to; } return z;
  }
  function lies(p: Loose) { return p <= 0 || p >= 1 ? fE("#NUM!") : place(p); }
  function f(least: Loose, most: Loose, fn: Loose, name?: Loose): FnLine { return [least, most, function (A: Loose[]) { var x = A.map(fNum), e = bad(x); return e || fn.apply(null, x); }, "one", name ? XL + name : null]; }
  function bell(name?: Loose) { return f(4, 4, function (x: Loose, m: Loose, s: Loose, sum: Loose) { return s <= 0 ? fE("#NUM!") : sum ? below((x - m) / s) : height((x - m) / s) / s; }, name); }
  function back(name?: Loose) { return f(3, 3, function (p: Loose, m: Loose, s: Loose) { return p <= 0 || p >= 1 || s <= 0 ? fE("#NUM!") : m + s * place(p); }, name); }
  function sure(name?: Loose) { return f(3, 3, function (a: Loose, s: Loose, n: Loose) { n = Math.trunc(n); return a <= 0 || a >= 1 || s <= 0 || n < 1 ? fE("#NUM!") : -place(a / 2) * s / Math.sqrt(n); }, name); }
  L.STANDARDIZE = f(3, 3, function (x: Loose, m: Loose, s: Loose) { return s <= 0 ? fE("#NUM!") : (x - m) / s; }); L["NORM.DIST"] = bell("NORM.DIST"); L.NORMDIST = bell(); L["NORM.INV"] = back("NORM.INV"); L.NORMINV = back();
  L["NORM.S.DIST"] = f(2, 2, function (z: Loose, sum: Loose) { return sum ? below(z) : height(z); }, "NORM.S.DIST"); L.NORMSDIST = f(1, 1, below); L["NORM.S.INV"] = f(1, 1, lies, "NORM.S.INV"); L.NORMSINV = f(1, 1, lies);
  L["CONFIDENCE.NORM"] = sure("CONFIDENCE.NORM"); L.CONFIDENCE = sure();
  // the logarithm of 1 times 2 times ... n (by its known series, for a large one)
  function logFact(n: Loose) { var s = 0, i, x; if (n < 30) { for (i = 2; i <= n; i++) s += Math.log(i); return s; } x = n + 1; return (x - 0.5) * Math.log(x) - x + Math.log(2 * Math.PI) / 2 + 1 / (12 * x) - 1 / (360 * x * x * x) + 1 / (1260 * Math.pow(x, 5)); }
  // the chance of k where m are met on average, and of k in n, for large counts: said by how far k lies from the middle, so no two large logarithms are taken from each other and the digits stay.
  // k ln(k/m) + m - k = (k - m) e + 2k (e^3/3 + e^5/5 + ...) with e = (k - m) / (k + m); `rest`: what ln n! has beyond n ln n - n + ln(2 pi n) / 2
  function dev(k: Loose, m: Loose) { var e = (k - m) / (k + m), s, t, j, z; if (!k) return m; if (Math.abs(e) > 0.1) return k * Math.log(k / m) + m - k; s = (k - m) * e; t = 2 * k * e; for (j = 1; j < 60; j++) { t *= e * e; z = s + t / (2 * j + 1); if (z === s) break; s = z; } return s; }
  function rest(n: Loose) { return n < 30 ? logFact(n) - (n ? n * Math.log(n) - n + Math.log(2 * Math.PI * n) / 2 : 0) : 1 / (12 * n) - 1 / (360 * n * n * n) + 1 / (1260 * Math.pow(n, 5)); }
  var MANY = 1e12;      // counts over this are beyond what the sum of their chances can say
  // a chance for each count, from one of them outward: `at(k)` its own, `on(k)` how many times the one at k the next one is; the sum of all up to k, added from the larger end so it keeps its digits
  function upTo(k: Loose, mid: Loose, last: Loose, at: Loose, on: Loose) {
    var s = 0, t, i; if (k >= last) return 1; if (k <= mid) { for (t = at(k), i = k; i >= 0 && t > 0; i--) { s += t; if (t < s * 1e-18) break; if (i) t /= on(i - 1); } return Math.min(1, s); }
    for (t = at(k + 1), i = k + 1; i <= last && t > 0; i++) { s += t; if (t < s * 1e-18) break; t *= on(i); } return Math.max(0, 1 - s);
  }
  function tries(name?: Loose) {
    return f(4, 4, function (k: Loose, n: Loose, p: Loose, sum: Loose) {
      k = Math.trunc(k); n = Math.trunc(n); if (k < 0 || k > n || p < 0 || p > 1 || n > MANY) return fE("#NUM!"); if (p === 0 || p === 1) { var hit = p ? n : 0; return sum ? (k >= hit ? 1 : 0) : k === hit ? 1 : 0; }
      var at = function (k: Loose) { var m = Math.min(k, n - k), a = k <= n - k ? p : 1 - p, b = 1 - a, t, i, r = n - m; if (m > 5000) return Math.exp(rest(n) - rest(k) - rest(n - k) - dev(k, n * p) - dev(n - k, n * (1 - p))) * Math.sqrt(n / (2 * Math.PI * k) / (n - k)); for (t = 1, i = 1; i <= m; i++) { t *= (n - m + i) / i * a; while (t > 1 && r > 0) { t *= b; r--; } } return t * Math.pow(b, r); };
      return sum ? upTo(k, n * p, n, at, function (i: Loose) { return (n - i) / (i + 1) * p / (1 - p); }) : at(k);
    }, name);
  }
  function seldom(name?: Loose) {
    return f(3, 3, function (k: Loose, m: Loose, sum: Loose) {
      k = Math.trunc(k); if (k < 0 || m < 0 || m > MANY) return fE("#NUM!"); if (!m) return sum || !k ? 1 : 0;
      var at = function (k: Loose) { var t, i; if (k > 170 || m > 700) return Math.exp(-rest(k) - dev(k, m)) / (k ? Math.sqrt(2 * Math.PI * k) : 1); for (t = Math.exp(-m), i = 1; i <= k; i++) t *= m / i; return t; }; return sum ? upTo(k, m, Infinity, at, function (i: Loose) { return m / (i + 1); }) : at(k);
    }, name);
  }
  L["BINOM.DIST"] = tries("BINOM.DIST"); L.BINOMDIST = tries(); L["POISSON.DIST"] = seldom("POISSON.DIST"); L.POISSON = seldom();

  // ---- Days
  // words as a day or an hour, by the app's one reader; a day with no year is this year's
  function dayIn(v: Loose) { var t, d; if (isE(v)) return v; if (typeof v !== "string") return fE("#VALUE!"); t = v.trim(); d = t ? H.tdate(t) : null; if (!d && /^\d{1,2}[-\s.]*[^\d\s.]{3,}\.?$/.test(t)) d = H.tdate(t.replace(/[-\s.]+/g, " ").trim() + " " + H.fYmd(H.fNow())[0]); return d || fE("#VALUE!"); }
  L.DATEVALUE = [1, 1, function (A: Loose[]) { var d = dayIn(A[0]); return isE(d) ? d : d.time && !d.day ? 0 : Math.floor(d.v); }, "one"];
  L.TIMEVALUE = [1, 1, function (A: Loose[]) { var d = dayIn(A[0]); return isE(d) ? d : Math.round((d.v - Math.floor(d.v)) * 864e5) / 1000 / 86400; }, "one"];      // (so many seconds of a day, as TIME says them: what a day before the hour adds takes the last digits away)
  var LAST = 2958465;      // 31 December 9999: there is no day after it, and nothing is counted past it
  function feb(p: Loose) { return p[1] === 1 && p[2] === new Date(Date.UTC(p[0], 2, 0)).getUTCDate(); }      // the last day of a February
  function by30(p: Loose, q: Loose) { return (q[0] - p[0]) * 360 + (q[1] - p[1]) * 30 + q[2] - p[2]; }      // days between two days of a year of twelve months of thirty
  function euro(p: Loose, q: Loose) { return by30([p[0], p[1], Math.min(30, p[2])], [q[0], q[1], Math.min(30, q[2])]); }
  L.DAYS360 = [2, 3, function (A: Loose[]) {
    var a = fInt(A[0]), b = fInt(A[1]), way = given(A, 2) ? fBool(A[2]) : false, e = bad([a, b, way]), p, q; if (e) return e; if (a < 0 || b < 0 || a > LAST || b > LAST) return fE("#NUM!"); p = H.fYmd(a); q = H.fYmd(b); if (way) return euro(p, q);
    if (p[2] === 31 || feb(p)) p = [p[0], p[1], 30]; if (q[2] === 31 && p[2] === 30) q = [q[0], q[1], 30]; return by30(p, q);
  }, "one"];
  function leap(y: Loose) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
  L.YEARFRAC = [2, 3, function (A: Loose[]) {
    var a = fInt(A[0]), b = fInt(A[1]), k = given(A, 2) ? fInt(A[2]) : 0, e = bad([a, b, k]), p, q, i, n, s; if (e) return e; if (a < 0 || b < 0 || a > LAST || b > LAST || k < 0 || k > 4) return fE("#NUM!"); if (a > b) { i = a; a = b; b = i; } if (a === b) return 0; p = H.fYmd(a); q = H.fYmd(b);
    if (k === 2 || k === 3) return (b - a) / (k === 2 ? 360 : 365); if (k === 4) return euro(p, q) / 360;
    if (!k) { if (feb(p)) { if (feb(q)) q = [q[0], q[1], 30]; p = [p[0], p[1], 30]; } if (p[2] === 31) p = [p[0], p[1], 30]; if (q[2] === 31 && p[2] === 30) q = [q[0], q[1], 30]; return by30(p, q) / 360; }
    // the days there are over the days of the year: of one year at the most its own (366 where a 29 February lies in it), of more their years' average
    if (p[0] === q[0]) return (b - a) / (leap(p[0]) ? 366 : 365); if (q[0] === p[0] + 1 && (p[1] > q[1] || (p[1] === q[1] && p[2] >= q[2]))) return (b - a) / ((leap(p[0]) && p[1] < 2) || (leap(q[0]) && (q[1] > 1 || (q[1] === 1 && q[2] === 29))) ? 366 : 365);
    for (s = 0, n = 0, i = p[0]; i <= q[0]; i++, n++) s += leap(i) ? 366 : 365; return (b - a) / (s / n);
  }, "one"];
  // which days of the week are free: a number (1 Saturday and Sunday, 2 Sunday and Monday ... 11 Sunday alone ...) or seven signs from Monday on, 1 for a free one -> [Monday free? ...] or an error
  function free(v: Loose) {
    var k, i, out = [0, 0, 0, 0, 0, 0, 0]; if (isE(v)) return v; if (v === undefined || v === null || v.k === "nil") k = 1; else if (typeof v === "string") { if (!/^[01]{7}$/.test(v)) return fE("#VALUE!"); return v.split("").map(Number); } else k = fInt(v); if (isE(k)) return k;
    if (k >= 1 && k <= 7) { i = (k + 4) % 7; out[i] = out[(i + 1) % 7] = 1; } else if (k >= 11 && k <= 17) out[(k - 5) % 7] = 1; else return fE("#NUM!"); return out;
  }
  function on(x: Loose) { return (((x + 5) % 7) + 7) % 7; }      // the day of the week of a day's number, 0 a Monday
  // the holidays of a range in order, each once, those on a free day left out: read once for each set of free days and kept with the range
  function away(v: Loose, w: Loose) {
    if (v === undefined || v === null || v.k === "nil") return []; var rg: Loose = isR(v) ? v : { g: [[v]] }, key = "h" + w.join(""), l: Loose[] = [], e: Loose = null; if (rg[key]) return rg[key]; H.looked((rg.core || rg.g).length);
    (rg.core || rg.g).forEach(function (r: Loose) { r.forEach(function (x: Loose) { if (e || x === null || x === "") return; x = fNum(x); if (isE(x)) { e = x; return; } x = Math.floor(x); if (x < 0) e = fE("#NUM!"); else if (!w[on(x)]) l.push(x); }); }); return rg[key] = e || l.sort(function (a: Loose, b: Loose) { return a - b; }).filter(function (x: Loose, i: Loose) { return !i || x !== l[i - 1]; });
  }
  function works(a: Loose, b: Loose, w: Loose) { var n = b - a + 1, per = 7 - w.reduce(function (s: Loose, x: Loose) { return s + x; }, 0), k = Math.floor(n / 7) * per, i; for (i = a + Math.floor(n / 7) * 7; i <= b; i++) if (!w[on(i)]) k++; return k; }
  function further(x: Loose, n: Loose, w: Loose) { var way = n < 0 ? -1 : 1, k = Math.abs(n), per = 7 - w.reduce(function (s: Loose, y: Loose) { return s + y; }, 0), q = Math.max(0, Math.floor((k - 1) / per)); x += way * q * 7; k -= q * per; while (k > 0) { x += way; if (!w[on(x)]) k--; } return x; }      // so many working days on, or back
  L["NETWORKDAYS.INTL"] = [2, 4, function (A: Loose[]) {
    var a = fInt(fOne(A[0])), b = fInt(fOne(A[1])), w = free(given(A, 2) ? fOne(A[2]) : null), O, lo, hi, n, e = bad([a, b, w]); if (e) return e; if (a < 0 || b < 0 || a > LAST || b > LAST) return fE("#NUM!"); O = away(A[3], w); if (isE(O)) return O;
    lo = Math.min(a, b); hi = Math.max(a, b); n = works(lo, hi, w) - H.fUnder(O, hi + 1) + H.fUnder(O, lo); return a > b && n ? -n : n;
  }, "raw", null, [0, 0, 0, 1]];
  L["WORKDAY.INTL"] = [2, 4, function (A: Loose[]) {
    var x = fInt(fOne(A[0])), n = fInt(fOne(A[1])), w: Loose = free(given(A, 2) ? fOne(A[2]) : null), O, to, i, e = bad([x, n, w]); if (e) return e; if (x < 0 || x > LAST || Math.abs(n) > LAST) return fE("#NUM!"); if (w.indexOf(0) < 0) return fE("#VALUE!"); O = away(A[3], w); if (isE(O)) return O; if (!n) return x; to = further(x, n, w);
    if (n > 0) for (i = H.fUnder(O, x + 1); i < O.length && O[i] <= to; i++) to = further(to, 1, w); else for (i = H.fUnder(O, x) - 1; i >= 0 && O[i] >= to; i--) to = further(to, -1, w); return to < 0 || to > LAST ? fE("#NUM!") : to;
  }, "raw", null, [0, 0, 0, 1]];

  // ---- Money
  // what is owed or saved after `k` payments (the engine's own, FV), what one costs (PMT): money paid is below zero
  function after(r: Loose, k: Loose, pay: Loose, pv: Loose, t: Loose) { return -H.fLeft(r, k, pay, pv, 0, t); }
  function pays(r: Loose, n: Loose, pv: Loose, fv: Loose, t: Loose) { return -(pv * Math.pow(1 + r, n) + fv) / ((1 + r * (t ? 1 : 0)) * H.fGrow(r, n)); }
  function interest(r: Loose, k: Loose, n: Loose, pv: Loose, fv: Loose, t: Loose) { var v = after(r, k - 1, pays(r, n, pv, fv, t), pv, t); return t ? (k <= 1 ? 0 : v * r / (1 + r)) : v * r; }      // of the k-th payment
  function due(fn: Loose): FnLine { return [4, 6, function (A: Loose[]) { return H.fFigs(A, function (r: Loose, k: Loose, n: Loose, pv: Loose, fv: Loose, all: Loose) { var t = all[5] || 0; return k < 1 || k > n || r <= -1 ? fE("#NUM!") : fn(interest(r, k, n, pv, fv, t), pays(r, n, pv, fv, t)); }); }, "one"]; }
  L.IPMT = due(function (i: Loose) { return i; }); L.PPMT = due(function (i: Loose, p: Loose) { return p - i; });
  function sums(fn: Loose) {
    return f(6, 6, function (r: Loose, n: Loose, pv: Loose, a: Loose, b: Loose, t: Loose) {
      n = Math.trunc(n); a = Math.trunc(a); b = Math.trunc(b); if (r <= 0 || n <= 0 || pv <= 0 || a < 1 || b < 1 || a > b || b > n || (t !== 0 && t !== 1)) return fE("#NUM!"); var p = pays(r, n, pv, 0, t), v = after(r, a - 1, p, pv, t), s = 0, k;
      for (k = a; k <= b; k++) { s += t ? (k === 1 ? 0 : v * r / (1 + r)) : v * r; v = t ? (v - p) * (1 + r) : v * (1 + r) - p; } return fn(s, p * (b - a + 1));
    });
  }
  L.CUMIPMT = sums(function (i: Loose) { return i; }); L.CUMPRINC = sums(function (i: Loose, all: Loose) { return all - i; });
  // what a thing loses in worth: evenly, by the years left, by a fixed share, by a share with the even way once that is more
  L.SLN = f(3, 3, function (c: Loose, s: Loose, n: Loose) { return n ? (c - s) / n : fE("#DIV/0!"); });
  L.SYD = f(4, 4, function (c: Loose, s: Loose, n: Loose, k: Loose) { return n <= 0 || s < 0 || k < 1 || k > n ? fE("#NUM!") : (c - s) * (n - k + 1) * 2 / (n * (n + 1)); });
  L.DB = [4, 5, function (A: Loose[]) { return H.fFigs(A, function (c: Loose, s: Loose, n: Loose, k: Loose, m: Loose, all: Loose) {
    if (all.length < 5 || !given(A, 4)) m = 12; n = Math.trunc(n); k = Math.trunc(k); m = Math.trunc(m); if (c < 0 || s < 0 || n <= 0 || k < 1 || m < 1 || m > 12 || k > (m < 12 ? n + 1 : n)) return fE("#NUM!"); if (!c) return 0;
    var r = H.fRound(1 - Math.pow(s / c, 1 / n), 3), one = c * r * m / 12, left = c - one; if (k === 1) return one; left *= Math.pow(1 - r, Math.max(0, k - 2)); return k === n + 1 ? left * r * (12 - m) / 12 : left * r;
  }); }, "one"];
  function share2(c: Loose, s: Loose, n: Loose, k: Loose, x: Loose) { var r = x / n, was = r >= 1 ? (k <= 1 ? c : 0) : c * Math.pow(1 - r, k - 1), now = r >= 1 ? 0 : c * Math.pow(1 - r, k); return Math.max(0, was - Math.max(now, s)); }
  L.DDB = [4, 5, function (A: Loose[]) { return H.fFigs(A, function (c: Loose, s: Loose, n: Loose, k: Loose, x: Loose) { if (!given(A, 4)) x = 2; return c < 0 || s < 0 || n <= 0 || k <= 0 || k > n || x <= 0 ? fE("#NUM!") : share2(c, s, n, k, x); }); }, "one"];
  L.VDB = [5, 7, function (A: Loose[]) {
    var stay = given(A, 6) ? fBool(A[6]) : false; if (isE(stay)) return stay; return H.fFigs(A.slice(0, 6), function (c: Loose, s: Loose, n: Loose, a: Loose, b: Loose, all: Loose) {
      var x = given(A, 5) ? all[5] : 2, left = c, sum = 0, i, d, even, turned = false; if (c < 0 || s < 0 || n <= 0 || a < 0 || b < a || b > n || x < 0) return fE("#NUM!"); if (b > 200000) return fE("#NUM!");
      for (i = 1; i - 1 < b; i++) {      // each whole period's loss, and as much of it as lies between the two
        d = Math.max(0, Math.min(left * Math.min(1, x / n), left - s)); even = Math.max(0, (left - s) / (n - i + 1)); if (!stay && (turned || even > d)) { turned = true; d = Math.min(even, Math.max(0, left - s)); } left -= d; sum += d * Math.max(0, Math.min(b, i) - Math.max(a, i - 1));
      } return sum;
    });
  }, "one"];
  L.EFFECT = f(2, 2, function (r: Loose, n: Loose) { n = Math.trunc(n); return r <= 0 || n < 1 ? fE("#NUM!") : Math.expm1(n * Math.log1p(r / n)); }); L.NOMINAL = f(2, 2, function (r: Loose, n: Loose) { n = Math.trunc(n); return r <= 0 || n < 1 ? fE("#NUM!") : n * Math.expm1(Math.log1p(r) / n); });
  L.RRI = f(3, 3, function (n: Loose, a: Loose, b: Loose) { var q = Math.pow(b / a, 1 / n) - 1; return n <= 0 || !a || !isFinite(q) ? fE("#NUM!") : q; }, "RRI"); L.PDURATION = f(3, 3, function (r: Loose, a: Loose, b: Loose) { return r <= 0 || a <= 0 || b <= 0 ? fE("#NUM!") : (Math.log(b) - Math.log(a)) / Math.log1p(r); }, "PDURATION");
  // amounts each on its day: [amount, how many days after the first], or an error. A place empty in both is passed by
  function dated(a: Loose, b: Loose) {
    if (isE(a)) return a; if (isE(b)) return b; var x = isR(a) ? line(a.g) : [a], y = isR(b) ? line((H.fDays(b) || b).g) : [b], l = [], i, v, d, first; if (x.length !== y.length) return fE("#NUM!"); H.looked(x.length * 2);
    for (i = 0; i < x.length; i++) { v = x[i]; d = y[i]; if (v === null && d === null) continue; if (isE(v)) return v; if (isE(d)) return d; if (v === null || d === null || H.isB(v) || H.isB(d)) return fE("#VALUE!"); v = isR(a) && typeof v === "string" ? H.fFig(a, v) : fNum(v); if (v === undefined) return fE("#VALUE!"); d = fNum(d); if (isE(v)) return v; if (isE(d)) return d; d = Math.floor(d); if (d < 0) return fE("#VALUE!"); if (first === undefined) first = d; if (d < first) return fE("#NUM!"); l.push([v, d - first]); }
    return l;
  }
  function worth(l: Loose, r: Loose) { var s = 0, g = Math.log1p(r); l.forEach(function (p: Loose) { s += p[0] * Math.exp(-p[1] / 365 * g); }); return s; }
  L.XNPV = [3, 3, function (A: Loose[]) { var r = fNum(fOne(A[0])), l = dated(A[1], A[2]); return isE(r) ? r : isE(l) ? l : r <= -1 || !l.length ? fE("#NUM!") : worth(l, r); }, "raw", null, [0, 1, 1]];
  L.XIRR = [2, 3, function (A: Loose[]) {
    var l = dated(A[0], A[1]), g = given(A, 2) ? fNum(fOne(A[2])) : 0.1, r, a, b, m, i, fa; if (isE(l)) return l; if (isE(g)) return g; if (g <= -1 || !l.some(function (p: Loose) { return p[0] > 0; }) || !l.some(function (p: Loose) { return p[0] < 0; })) return fE("#NUM!");
    r = H.fSolve(function (r: Loose) { return worth(l, r); }, g); if (!isE(r) && Math.abs(worth(l, r)) < 1e-6 * l.reduce(function (s: Loose, p: Loose) { return s + Math.abs(p[0]); }, 0)) return r;
    for (a = -0.99, b = -0.9, fa = worth(l, a); b < 1e6; a = b, fa = worth(l, a), b = b < 1 ? b + 0.1 : b * 2) if (fa * worth(l, b) <= 0) { for (i = 0; i < 100; i++) { m = (a + b) / 2; if (fa * worth(l, m) <= 0) b = m; else { a = m; fa = worth(l, a); } } return (a + b) / 2; } return fE("#NUM!");      // where the steps from the guess lead nowhere, the rates are looked through
  }, "raw", null, [1, 1]];
  L.MIRR = [3, 3, function (A: Loose[]) {
    var x = H.fNums([A[0]]), r = fNum(fOne(A[1])), q = fNum(fOne(A[2])), e = bad([x, r, q]), n: Loose, up = 0, down = 0; if (e) return e; n = x.length; if (r <= -1 || q <= -1) return fE("#NUM!"); x.forEach(function (v: Loose, i: Loose) { if (v > 0) up += v * Math.pow(1 + q, n - 1 - i); else down += v / Math.pow(1 + r, i); });
    return !up || !down ? fE("#DIV/0!") : Math.pow(-up / down, 1 / (n - 1)) - 1;
  }, "raw", null, [1]];
  L.FVSCHEDULE = [2, 2, function (A: Loose[]) { var p = fNum(fOne(A[0])), e: Loose = null; if (isE(p)) return p; if (isE(A[1])) return A[1]; H.fEach(A[1], function (x: Loose, inR: Loose) { if (e || x === null) return; if (isE(x)) { e = x; return; } if (H.isB(x) || (inR && typeof x !== "number")) { e = fE("#VALUE!"); return; } x = fNum(x); if (isE(x)) e = x; else p *= 1 + x; }); return e || p; }, "raw", null, [0, 1]];
  function parts32(way: Loose) { return f(2, 2, function (x: Loose, n: Loose) { n = Math.trunc(n); if (n < 0) return fE("#NUM!"); if (!n) return fE("#DIV/0!"); var w = Math.trunc(x), k = Math.pow(10, Math.ceil(Math.log10(n) - 1e-12)) / n; return H.fTidy(w + (way ? (x - w) * k : (x - w) / k)); }); }      // 1.02 of sixteenths, 1 and 2/16, and back
  L.DOLLARDE = parts32(true); L.DOLLARFR = parts32(false);

  // ---- Figures
  L.RAND = [0, 0, function (A: Tree[], ev: Work, T: Table) { return T.die(); }, "lazy"];
  L.RANDBETWEEN = [2, 2, function (A: Tree[], ev: Work, T: Table) { var a = fNum(fOne(ev(A[0]))), b = fNum(fOne(ev(A[1]))); if (isE(a)) return a; if (isE(b)) return b; a = Math.ceil(a); b = Math.floor(b); return a > b ? fE("#NUM!") : a + Math.min(b - a, Math.floor(T.die() * (b - a + 1))); }, "lazy"];
  L.SUMSQ = whole(function (x: Loose) { return x.reduce(function (s: Loose, v: Loose) { return s + v * v; }, 0); }, 0, "");
  function squares(k: Loose): FnLine { return [2, 2, function (A: Loose[]) { var q = pairs(A[0], A[1]); return isE(q) ? q : q.sq[k]; }, "raw", null, 1]; }
  L.SUMXMY2 = squares(0); L.SUMX2MY2 = squares(1); L.SUMX2PY2 = squares(2);
  L.SERIESSUM = [4, 4, function (A: Loose[]) {
    var x = fNum(fOne(A[0])), n = fNum(fOne(A[1])), m = fNum(fOne(A[2])), e = bad([x, n, m]) || (isE(A[3]) ? A[3] : null), s = 0, i = 0; if (e) return e;
    H.fEach(A[3] && A[3].core ? { g: A[3].g } : A[3], function (c: Loose, inR: Loose) { if (e) return; if (isE(c)) e = c; else if (H.isB(c) || (inR && c !== null && typeof c !== "number")) e = fE("#VALUE!"); else { c = fNum(c); if (isE(c)) { e = c; return; } if (c) s += c * Math.pow(x, n + i * m); i++; } }); return e || (isFinite(s) ? s : fE("#NUM!"));
  }, "raw", null, [0, 0, 0, 1]];
  L.QUOTIENT = f(2, 2, function (a: Loose, b: Loose) { return b ? Math.trunc(a / b) : fE("#DIV/0!"); });
  function common(a: Loose, b: Loose) { while (b) { var c = a % b; a = b; b = c; } return a; }
  function wholes(fn: Loose): FnLine { return [1, 99, function (A: Loose[]) { var x = H.fNums(A), i, r; if (isE(x)) return x; if (!x.length) return A.some(function (v: Loose) { return v === null || (isR(v) && (H.fHigh(v) * H.fWide(v) > (v.core || v.g).length * ((v.core || v.g)[0] || []).length || (v.core || v.g).some(function (r: Loose) { return r.some(function (y: Loose) { return y === null; }); }))); }) ? 0 : fE("#VALUE!"); for (i = 0; i < x.length; i++) { x[i] = Math.floor(x[i]); if (x[i] < 0 || x[i] >= 9007199254740992) return fE("#NUM!"); } r = x.reduce(fn); return r >= 9007199254740992 ? fE("#NUM!") : r; }, null, null, 1]; }
  L.GCD = wholes(common); L.LCM = wholes(function (a: Loose, b: Loose) { return a && b ? a / common(a, b) * b : 0; });
  // so many ways: n * (n - 1) * ..., each step a whole number
  function ways(n: Loose, k: Loose) { var r = 1, i; k = Math.min(k, n - k); for (i = 1; i <= k && isFinite(r); i++) r = r * (n - k + i) / i; return isFinite(r) ? Math.round(r) : fE("#NUM!"); }
  L.FACT = f(1, 1, function (n: Loose) { var r = 1, i; n = Math.trunc(n); if (n < 0 || n > 170) return fE("#NUM!"); for (i = 2; i <= n; i++) r *= i; return r; });
  L.COMBIN = f(2, 2, function (n: Loose, k: Loose) { n = Math.trunc(n); k = Math.trunc(k); return n < 0 || k < 0 || n < k ? fE("#NUM!") : ways(n, k); });
  L.COMBINA = f(2, 2, function (n: Loose, k: Loose) { n = Math.trunc(n); k = Math.trunc(k); return n < 0 || k < 0 || n < k ? fE("#NUM!") : !k ? 1 : ways(n + k - 1, k); }, "COMBINA");
  L.PERMUT = f(2, 2, function (n: Loose, k: Loose) { var r = 1, i; n = Math.trunc(n); k = Math.trunc(k); if (n <= 0 || k < 0 || n < k) return fE("#NUM!"); for (i = 0; i < k && isFinite(r); i++) r *= n - i; return isFinite(r) ? r : fE("#NUM!"); });
  function step(up: Loose): FnLine { return [1, 3, function (A: Loose[]) { return H.fFigs(A, function (x: Loose, s: Loose, m: Loose) { s = given(A, 1) ? Math.abs(s) : 1; return !s ? 0 : H.fStep(x, s, x < 0 && m ? !up : up); }); }, "one", XL + (up ? "CEILING" : "FLOOR") + ".MATH"]; }
  L["CEILING.MATH"] = step(true); L["FLOOR.MATH"] = step(false);
  // figures in letters: the pairs that stand for less than their second sign, more of them the shorter the form (0 as they are taught, 4 the shortest)
  var SIGNS = [["M", 1000, 0], ["IM", 999, 4], ["VM", 995, 3], ["XM", 990, 2], ["LM", 950, 1], ["CM", 900, 0], ["D", 500, 0], ["ID", 499, 4], ["VD", 495, 3], ["XD", 490, 2], ["LD", 450, 1], ["CD", 400, 0], ["C", 100, 0], ["IC", 99, 2], ["VC", 95, 1], ["XC", 90, 0], ["L", 50, 0], ["IL", 49, 2], ["VL", 45, 1], ["XL", 40, 0], ["X", 10, 0], ["IX", 9, 0], ["V", 5, 0], ["IV", 4, 0], ["I", 1, 0]];
  L.ROMAN = [1, 2, function (A: Loose[]) { var n = fInt(A[0]), k = given(A, 1) ? (H.isB(A[1]) ? (fBool(A[1]) ? 0 : 4) : fInt(A[1])) : 0, t = ""; if (isE(n)) return n; if (isE(k)) return k; if (n < 0 || n > 3999 || k < 0 || k > 4) return fE("#VALUE!"); SIGNS.forEach(function (q: Loose) { while (q[2] <= k && n >= q[1]) { t += q[0]; n -= q[1]; } }); return t; }, "one"];
  L.ARABIC = [1, 1, function (A: Loose[]) {
    var t = A[0], V: Record<string, Loose> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }, s = 0, top = 0, i, v, neg; if (t === null) return 0; if (typeof t !== "string") return fE("#VALUE!"); t = t.trim().toUpperCase(); neg = t.charAt(0) === "-"; if (neg) t = t.slice(1); if (t.length > 255 || (neg && !t)) return fE("#VALUE!");
    for (i = t.length - 1; i >= 0; i--) { v = V[t.charAt(i)]; if (!v) return fE("#VALUE!"); if (v < top) s -= v; else { s += v; top = v; } } return neg ? -s : s;
  }, "one", XL + "ARABIC"];
  L.BASE = [2, 3, function (A: Loose[]) { var n = fNum(A[0]), r = fInt(A[1]), k = given(A, 2) ? fInt(A[2]) : 0, e = bad([n, r, k]); if (e) return e; n = Math.floor(n); return n < 0 || n >= 9007199254740992 || r < 2 || r > 36 || k < 0 || k > 255 ? fE("#NUM!") : n.toString(r).toUpperCase().padStart(k, "0"); }, "one", XL + "BASE"];
  L.DECIMAL = [2, 2, function (A: Loose[]) { var t = fStr(A[0]).trim().toLowerCase(), r = fInt(A[1]), s = 0, i, v; if (isE(r)) return r; if (t.length > 255) return fE("#VALUE!"); if (r < 2 || r > 36) return fE("#NUM!"); for (i = 0; i < t.length; i++) { v = "0123456789abcdefghijklmnopqrstuvwxyz".indexOf(t.charAt(i)); if (v < 0 || v >= r) return fE("#NUM!"); s = s * r + v; } return s; }, "one", XL + "DECIMAL"];
  L.SIN = f(1, 1, Math.sin); L.COS = f(1, 1, Math.cos); L.TAN = f(1, 1, Math.tan); L.ATAN = f(1, 1, Math.atan); L.SINH = f(1, 1, Math.sinh); L.COSH = f(1, 1, Math.cosh); L.TANH = f(1, 1, Math.tanh);
  L.ASIN = f(1, 1, function (x: Loose) { return Math.abs(x) > 1 ? fE("#NUM!") : Math.asin(x); }); L.ACOS = f(1, 1, function (x: Loose) { return Math.abs(x) > 1 ? fE("#NUM!") : Math.acos(x); }); L.ATAN2 = f(2, 2, function (x: Loose, y: Loose) { return !x && !y ? fE("#DIV/0!") : Math.atan2(y, x); });
  L.RADIANS = f(1, 1, function (x: Loose) { return x * Math.PI / 180; }); L.DEGREES = f(1, 1, function (x: Loose) { return x * 180 / Math.PI; }); L.SQRTPI = f(1, 1, function (x: Loose) { return x < 0 ? fE("#NUM!") : Math.sqrt(x * Math.PI); });
  // AGGREGATE: one of nineteen functions, with what is passed by: hidden rows, errors, other totals. The first thirteen take cells alone; the others a list too, also one worked out cell by cell
  var KINDS = "AVERAGE COUNT COUNTA MAX MIN PRODUCT STDEV.S STDEV.P SUM VAR.S VAR.P MEDIAN MODE.SNGL LARGE SMALL PERCENTILE.INC QUARTILE.INC PERCENTILE.EXC QUARTILE.EXC".split(" ");
  L.AGGREGATE = [3, 99, function (A: Tree[], ev: Work, T: Table) {
    var k = fInt(fOne(ev(A[0]))), o = A[1].k === "nil" ? 0 : fInt(fOne(ev(A[1]))), l = [], i, v, n, rule; if (isE(k)) return k; if (isE(o)) return o; if (k < 1 || k > 19 || o < 0 || o > 7) return fE("#VALUE!"); rule = H.FNS[KINDS[k - 1]][2];
    if (k > 13) {
      if (A.length !== 4) return fE("#VALUE!"); n = ev(A[3]); v = T.seen(A[2], o % 2 === 1, o < 4, o % 4 > 1); if (v === null) { v = T.many(A[2]); if (isE(v) && o % 4 < 2) return v; if (!isR(v)) v = { g: [[v]] }; if (o % 4 > 1) v = { g: (v.core || v.g).map(function (r: Loose) { return r.map(function (x: Loose) { return isE(x) ? null : x; }); }) }; } return isE(v) ? v : rule([v, n]);
    }
    for (i = 2; i < A.length; i++) { v = T.seen(A[i], o % 2 === 1, o < 4, o % 4 > 1); if (v === null) return fE("#VALUE!"); if (isE(v)) return v; l.push(v); } return rule(l, ev);
  }, "lazy", XL + "AGGREGATE"];
  // units: a group a line, each unit with what one of it is in the group's first; `*` takes the prefixes of tens (km, mg), `**` those of two as well (KiB); ^2 and ^3: a prefix is raised with it
  var IN = 0.0254, LB = 453.59237, GAL = 0.003785411784, FT = 0.3048, YEAR = 31557600, LY = 299792458 * YEAR, LBF = LB / 1000 * 9.80665, UNITS: Loose = null, TEN = { Y: 1e24, Z: 1e21, E: 1e18, P: 1e15, T: 1e12, G: 1e9, M: 1e6, k: 1e3, h: 100, da: 10, e: 10, d: 0.1, c: 0.01, m: 1e-3, u: 1e-6, n: 1e-9, p: 1e-12, f: 1e-15, a: 1e-18, z: 1e-21, y: 1e-24 }, TWO: Record<string, Loose> = { ki: 1, Mi: 2, Gi: 3, Ti: 4, Pi: 5, Ei: 6, Zi: 7, Yi: 8 };
  function units() {
    var U: Record<string, Loose> = {}, put = function (g: Loose, l: Loose) { l.forEach(function (q: Loose) { q[0].split(" ").forEach(function (n: Loose) { U[n] = { g: g, v: q[1], p: q[2] || 0, k: q[3] || 1 }; }); }); }, PT = IN / 72, PICA = IN / 6, cube = function (n: Loose, v: Loose, m?: Loose) { return [n + "3 " + n + "^3", v * v * v, m, 3]; }, square = function (n: Loose, v: Loose, m?: Loose) { return [n + "2 " + n + "^2", v * v, m, 2]; };
    put("mass", [["g", 1, 1], ["sg", LB * 9.80665 / FT], ["lbm", LB], ["u", 1.6605390666e-24, 1], ["ozm", LB / 16], ["grain", LB / 7000], ["cwt shweight", LB * 100], ["uk_cwt lcwt hweight", LB * 112], ["stone", LB * 14], ["ton", LB * 2000], ["uk_ton LTON brton", LB * 2240]]);
    put("length", [["m", 1, 1], ["mi", 1609.344], ["Nmi", 1852], ["in", IN], ["ft", FT], ["yd", 0.9144], ["ang", 1e-10, 1], ["ell", 45 * IN], ["ly", LY, 1], ["parsec pc", 149597870691 / Math.tan(Math.PI / 648000), 1], ["Picapt Pica picapt", PT], ["pica", PICA], ["survey_mi", 6336000 / 3937]]);
    put("time", [["sec s", 1, 1], ["yr", YEAR], ["day d", 86400], ["hr", 3600], ["mn min", 60]]); put("pressure", [["Pa p", 1, 1], ["atm at", 101325, 1], ["mmHg", 133.322387415, 1], ["psi", LBF / (IN * IN)], ["Torr", 101325 / 760]]);
    put("force", [["N", 1, 1], ["dyn dy", 1e-5, 1], ["lbf", LBF], ["pond", 9.80665e-3, 1]]); put("energy", [["J", 1, 1], ["e", 1e-7, 1], ["c", 4.184, 1], ["cal", 4.1868, 1], ["eV ev", 1.602176634e-19, 1], ["HPh hh", 550 * FT * LBF * 3600], ["Wh wh", 3600, 1], ["flb", FT * LBF], ["BTU btu", 1055.05585262]]);
    put("power", [["W w", 1, 1], ["HP h", 550 * FT * LBF], ["PS", 735.49875]]); put("magnet", [["T", 1, 1], ["ga", 1e-4, 1]]); put("heat", [["K kel", 1, 1], ["C cel", 1], ["F fah", 5 / 9], ["Rank", 5 / 9], ["Reau", 1.25]]);
    put("volume", [["l L lt", 1e-3, 1], ["tsp", GAL / 768], ["tspm", 5e-6], ["tbs", GAL / 256], ["oz", GAL / 128], ["cup", GAL / 16], ["pt us_pt", GAL / 8], ["uk_pt", 0.00454609 / 8], ["qt", GAL / 4], ["uk_qt", 0.00454609 / 4], ["gal", GAL], ["uk_gal", 0.00454609], ["barrel", GAL * 42], ["bushel", 2150.42 * IN * IN * IN], ["GRT regton", 100 * FT * FT * FT], ["MTON", 40 * FT * FT * FT],
      cube("m", 1, 1), cube("ang", 1e-10, 1), cube("ft", FT), cube("in", IN), cube("ly", LY, 1), cube("mi", 1609.344), cube("yd", 0.9144), cube("Nmi", 1852), cube("Picapt", PT), cube("Pica", PT), cube("picapt", PT), cube("pica", PICA)]);
    put("area", [["uk_acre", 4046.8564224], ["us_acre", 43560 * Math.pow(1200 / 3937, 2)], ["ar", 100, 1], ["ha", 10000], ["Morgen", 2500], square("m", 1, 1), square("ang", 1e-10, 1), square("ft", FT), square("in", IN), square("ly", LY, 1), square("mi", 1609.344), square("yd", 0.9144), square("Nmi", 1852), square("Picapt", PT), square("Pica", PT), square("picapt", PT), square("pica", PICA)]);
    put("bits", [["bit", 1, 2], ["byte", 8, 2]]); put("speed", [["m/s m/sec", 1, 1], ["admkn", 6080 * FT / 3600], ["kn", 1852 / 3600], ["m/h m/hr", 1 / 3600, 1], ["mph", 0.44704]]); return U;
  }
  function unit(n: Loose) {
    if (!UNITS) UNITS = units(); var own = function (o: Loose, k: Loose) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined; }, q = own(UNITS, n), i, p; if (q) return { g: q.g, v: q.v, n: n };
    for (i = 2; i > 0; i--) { q = own(UNITS, n.slice(i)); if (!q || !q.p) continue; p = own(TEN, n.slice(0, i)); if (p === undefined && q.p === 2 && own(TWO, n.slice(0, i))) p = Math.pow(1024, TWO[n.slice(0, i)]); if (p !== undefined) return { g: q.g, v: q.v * Math.pow(p, q.k), n: n.slice(i) }; } return null;
  }
  var FROM: Loose = { C: 273.15, cel: 273.15, F: 459.67 * 5 / 9, fah: 459.67 * 5 / 9, Reau: 273.15 };      // where the scales of warmth begin, in kelvins
  L.CONVERT = [3, 3, function (A: Loose[]) {
    var x = fNum(A[0]), a = unit(fStr(A[1])), b = unit(fStr(A[2])), y; if (isE(x)) return x; if (!a || !b || a.g !== b.g) return fE("#N/A"); if (a.g !== "heat") return H.fTidy(x * a.v / b.v);
    if (a.n === b.n && a.v === b.v) return x; y = (x * a.v + (FROM[a.n] || 0) - (FROM[b.n] || 0)) / b.v; return H.fTidy(+y.toFixed(10));
  }, "one"];

  // ---- Words
  L.CONCATENATE = [1, 99, function (A: Loose[]) { return A.map(fStr).join(""); }, "one"];
  // a figure as words with so many decimals, below zero of them to tens and hundreds
  function written(x: Loose, d: Loose, sep: Loose) { d = Math.max(-15, Math.min(127, d)); if (d < 0) x = H.fRound(x, d); var n = Math.max(0, Math.min(15, d)); return H.fText(x, (sep ? "#,##0" : "0") + (n ? "." + "0".repeat(n) : "")) + "0".repeat(Math.max(0, d - 15)); }
  L.FIXED = [1, 3, function (A: Loose[]) { var x = fNum(A[0]), d = given(A, 1) ? fInt(A[1]) : 2, plain = given(A, 2) ? fBool(A[2]) : false; return bad([x, d, plain]) || (d > 127 ? fE("#VALUE!") : written(x, d, !plain)); }, "one"];
  L.DOLLAR = [1, 2, function (A: Loose[]) { var x = fNum(A[0]), d = given(A, 1) ? fInt(A[1]) : 2, t; if (isE(x)) return x; if (isE(d)) return d; if (d > 127) return fE("#VALUE!"); t = written(Math.abs(x), d, true); return x < 0 && /[1-9]/.test(t) ? "($" + t + ")" : "$" + t; }, "one"];
  function firstOf(v: Loose) { return isR(v) ? v.g[0][0] : v; }
  L.T = [1, 1, function (A: Loose[]) { var x = firstOf(A[0]); return isE(x) || (typeof x === "string") ? x : ""; }, "raw"];
  L.N = [1, 1, function (A: Loose[]) { var x = firstOf(A[0]), d; if (isE(x) || typeof x === "number") return x; if (H.isB(x)) return fBool(x) ? 1 : 0; d = isR(A[0]) && x !== null ? H.fFig(A[0], x) : undefined; if (d === undefined && isR(A[0]) && x !== null) d = H.fCellDay(A[0], x); return d === undefined ? 0 : d; }, "raw", null, [1]];
  L.UNICHAR = f(1, 1, function (n: Loose) { n = Math.trunc(n); return n < 1 || n > 1114111 ? fE("#VALUE!") : n >= 55296 && n <= 57343 ? fE("#N/A") : String.fromCodePoint(n); }, "UNICHAR");
  L.UNICODE = [1, 1, function (A: Loose[]) { var t = fStr(A[0]), c = t ? t.codePointAt(0) : 0; return !t || (c >= 55296 && c <= 57343) ? fE("#VALUE!") : c; }, "one", XL + "UNICODE"];
  function asText(x: Loose, strict: Loose) { return isE(x) ? x.e : strict && typeof x === "string" ? '"' + x.replace(/"/g, '""') + '"' : fStr(x); }
  function way01(A: Loose[], i: Loose) { var k = given(A, i) ? fInt(fOne(A[i])) : 0; return isE(k) || k === 0 || k === 1 ? k : fE("#VALUE!"); }
  L.VALUETOTEXT = [1, 2, function (A: Loose[]) { var k = way01(A, 1), x = A[0]; if (isE(k)) return k; if (isR(x) && x.g.length * x.g[0].length > 1) return fOne(x); return asText(firstOf(x), k === 1); }, "raw", XL + "VALUETOTEXT"];
  L.ARRAYTOTEXT = [1, 2, function (A: Loose[]) { var k = way01(A, 1), g = isR(A[0]) ? A[0].g : [[A[0]]]; if (isE(k)) return k; g = g.map(function (r: Loose) { return r.map(function (x: Loose) { return asText(x, k === 1); }); }); return k ? "{" + g.map(function (r: Loose) { return r.join(","); }).join(";") + "}" : g.map(function (r: Loose) { return r.join(", "); }).join(", "); }, "raw", XL + "ARRAYTOTEXT", [1]];
  L.ENCODEURL = [1, 1, function (A: Loose[]) { try { return encodeURIComponent(fStr(A[0])).replace(/[!'()*]/g, function (c: Loose) { return "%" + c.charCodeAt(0).toString(16).toUpperCase(); }); } catch (e) { return fE("#VALUE!"); } }, "one", XL + "ENCODEURL"];
  // ---- a pattern of letters (REGEXTEST, REGEXEXTRACT, REGEXREPLACE), read into steps and followed one letter at a time with every way it may go at once, so no pattern runs longer than its
  // own length times the words': none is ever handed to the browser whole. What cannot be followed so (one that points back at what it found, looks ahead or behind, or never gives back) is refused in words.
  //   read(pattern, small letters alike) -> { p: the steps, n: how many brackets, names } | an error with its reason
  //   steps: { k: "is", ok(letter) } | { k: "or", to: [step, step ...] the first tried first } | { k: "go", to } | { k: "back", to, out, i } the end of a turn that may have taken no letter | { k: "keep", i } a bracket begins or ends | { k: "at", w } a place | { k: "end" }
  var SEEN: Loose = {}, SEEN_N = 0, MOST = 2000;
  function low(c: Loose) { return c.toLowerCase(); }
  function lettered(t: Loose) { return function (c: Loose) { return t.indexOf(c) >= 0; }; }
  var KINDS1: Record<string, Loose> = { d: function (c: Loose) { return c >= "0" && c <= "9"; }, w: function (c: Loose) { return /^[A-Za-z0-9_]$/.test(c); }, s: lettered(" \t\n\r\f\v"), h: lettered(" \t\u00a0"), R: lettered("\n\r"), v: lettered("\n\r\f\v") };
  var POSIX: Record<string, Loose> = { alpha: /^[A-Za-z]$/, digit: /^[0-9]$/, alnum: /^[A-Za-z0-9]$/, upper: /^[A-Z]$/, lower: /^[a-z]$/, space: /^[ \t\n\r\f\v]$/, punct: /^[!-\/:-@[-`{-~]$/, xdigit: /^[A-Fa-f0-9]$/, word: /^\w$/, blank: /^[ \t]$/ };
  function pattern(src: Loose, alike: Loose) {
    var key = (alike ? "i" : "c") + src, had = SEEN[key], S: Loose = Array.from(src), i = 0, n = 0, names: Record<string, Loose> = {}, P: Loose[] = [], loops = 0, multi = false, dots = false, m; if (had) return had; if (++SEEN_N > 200) { SEEN = {}; SEEN_N = 1; }
    function no(w: Loose) { throw { w: w }; }
    function eat(t: Loose) { if (S[i] === t) { i++; return true; } return false; }
    function num() { var t = ""; while (i < S.length && /\d/.test(S[i]) && t.length < 6) t += S[i++]; return t ? +t : null; }
    // a sign after a \: { ok } a kind of letters, { c } one letter, { at } a place
    function slash(inside: Loose) {
      var c: Loose = S[i++], t, neg: Loose, re: Loose, q: Loose; if (c === undefined) no("patread");
      if (/[dws]/.test(c) || /[hvR]/.test(c)) return { ok: KINDS1[c] }; if (/[DWSHV]/.test(c)) { q = KINDS1[low(c)]; return { ok: function (x: Loose) { return !q(x); } }; }
      if (c === "b" && !inside) return { at: "b" }; if (c === "B" && !inside) return { at: "B" }; if (/[AzZG]/.test(c) && !inside) return { at: c === "A" || c === "G" ? "^" : c === "z" ? "z" : "$" };
      if (c === "p" || c === "P") { neg = c === "P"; t = ""; if (eat("{")) { if (eat("^")) neg = !neg; while (i < S.length && S[i] !== "}") t += S[i++]; if (!eat("}")) no("patread"); } else t = S[i++] || ""; try { re = new RegExp("^\\p{" + t + "}$", "u"); } catch (e) { no("patread"); } return { ok: function (x: Loose) { return re.test(x) !== neg; } }; }
      if (/[1-9]/.test(c) || c === "g" || c === "k" || c === "K" || c === "X" || c === "C" || c === "N") no("pat"); if (c === "x") { t = ""; if (eat("{")) { while (i < S.length && S[i] !== "}") t += S[i++]; if (!eat("}")) no("patread"); } else while (t.length < 2 && /[0-9a-f]/i.test(S[i] || "")) t += S[i++]; if (!/^[0-9a-f]{0,6}$/i.test(t) || parseInt(t || "0", 16) > 1114111) no("patread"); return { c: String.fromCodePoint(parseInt(t || "0", 16)) }; }
      if (c === "Q" || c === "E" || (/[A-Za-z]/.test(c) && !/[tnrfae0]/.test(c))) no("patread"); return { c: ({ t: "\t", n: "\n", r: "\r", f: "\f", a: "\u0007", e: "\u001b", "0": "\0", b: "\b" } as Record<string, string>)[c] || c };
    }
    function set() {      // [ ... ]
      var neg = eat("^"), l: Loose[] = [], a, b, q, t, first = true; for (;;) {
        if (i >= S.length) no("patread"); if (S[i] === "]" && !first) { i++; break; } first = false;
        if (S[i] === "[" && S[i + 1] === ":") { t = ""; q = i + 2; while (q < S.length && S[q] !== ":") t += S[q++]; if (S[q + 1] === "]") { b = t.charAt(0) === "^"; a = POSIX[b ? t.slice(1) : t]; if (!a) no("patread"); (function (re: Loose, not: Loose) { l.push(function (x: Loose) { return re.test(x) !== not; }); })(a, b); i = q + 2; continue; } }
        a = one(); if (a.ok) { l.push(a.ok); continue; } a = a.c; if (S[i] === "-" && S[i + 1] !== "]" && i + 1 < S.length) { q = i; i++; b = one(); if (b.ok) { i = q; l.push(is(a)); continue; } (function (x: Loose, y: Loose) { if (x > y) no("patread"); l.push(function (c: Loose) { var z = c.codePointAt(0); return z >= x && z <= y; }); })(a.codePointAt(0), b.c.codePointAt(0)); } else l.push(is(a));
      }
      function one() { var c = S[i++]; return c === "\\" ? slash(true) : { c: c }; }
      function is(x: Loose) { return function (c: Loose) { return c === x; }; }
      return function (c: Loose) { var hit = l.some(function (t: Loose) { return t(c) || (alike && (t(low(c)) || t(c.toUpperCase()))); }); return hit !== neg; };
    }
    function atom(): Loose {
      var c = S[i++], k, q, a; if (c === "(") {
        k = -1; if (eat("?")) {
          if (eat(":")) k = -1; else if ((S[i] === "P" && S[i + 1] === "<") || (S[i] === "<" && !/[=!]/.test(S[i + 1] || "")) || S[i] === "'") { q = ""; if (S[i] === "P") i++; a = S[i++] === "'" ? "'" : ">"; while (i < S.length && S[i] !== a) q += S[i++]; if (!eat(a) || !/^[A-Za-z_]\w*$/.test(q)) no("patread"); k = ++n; names["~" + q] = k; }
          else if (/[a-zA-Z^-]/.test(S[i] || "") && !/[PRC&]/.test(S[i])) no("patread"); else no("pat");
        } else if (S[i] === "*") no("pat"); else k = ++n;
        a = any(); if (!eat(")")) no("patread"); return k < 0 ? a : { k: "keep", i: k, a: a };
      }
      if (c === "[") return { k: "is", ok: set() }; if (c === ".") return { k: "is", ok: dots ? function () { return true; } : function (x: Loose) { return x !== "\n"; } }; if (c === "^") return { k: "at", w: multi ? "m^" : "^" }; if (c === "$") return { k: "at", w: multi ? "m$" : "$" };
      if (c === "\\") { a = slash(false); if (a.at) return { k: "at", w: a.at }; if (a.ok) return { k: "is", ok: a.ok }; c = a.c; } else if (c === "*" || c === "+" || c === "?") no("patread");
      return { k: "is", ok: alike ? function (x: Loose) { return low(x) === low(c); } : function (x: Loose) { return x === c; } };
    }
    function piece(): Loose {
      var a: Loose = atom(), lo, hi, back, c = S[i]; if (c === "*") { lo = 0; hi = -1; } else if (c === "+") { lo = 1; hi = -1; } else if (c === "?") { lo = 0; hi = 1; } else if (c === "{") { back = i++; lo = num(); hi = lo; if (eat(",")) hi = S[i] === "}" ? -1 : num(); if (lo === null || hi === null || S[i] !== "}") { i = back; return a; } if (lo > 1000 || hi > 1000 || (hi >= 0 && hi < lo)) no("patlong"); } else return a;
      i++; if (S[i] === "+") no("pat"); back = eat("?"); if (/[*+?]/.test(S[i] || "")) no("patread"); return { k: "times", a: a, lo: lo, hi: hi, few: back };
    }
    function run(): Loose { var l = []; while (i < S.length && S[i] !== "|" && S[i] !== ")") l.push(piece()); return { k: "run", l: l }; }
    function any(): Loose { var l: Loose[] = [run()]; while (eat("|")) l.push(run()); return l.length > 1 ? { k: "any", l: l } : l[0]; }
    function put(x: Loose) { if (P.length >= MOST) no("patlong"); P.push(x); return P.length - 1; }
    function empty(a: Loose): Loose { return a.k === "run" ? a.l.every(empty) : a.k === "any" ? a.l.some(empty) : a.k === "keep" ? empty(a.a) : a.k === "times" ? !a.lo || empty(a.a) : a.k === "at"; }      // whether it may stand for no letter
    function lay(a: Loose) {
      var j, x, y, ends: Loose[]; if (a.k === "run") a.l.forEach(lay); else if (a.k === "is" || a.k === "at") put(a); else if (a.k === "keep") { put({ k: "keep", i: a.i * 2 }); lay(a.a); put({ k: "keep", i: a.i * 2 + 1 }); }
      else if (a.k === "any") { ends = []; a.l.forEach(function (b: Loose, z: Loose) { var last = z === a.l.length - 1, o: Loose = last ? null : put({ k: "or", to: [] }); if (o !== null) P[o].to = [P.length, 0]; lay(b); if (!last) { ends.push(put({ k: "go", to: 0 })); P[o].to[1] = P.length; } }); ends.forEach(function (e: Loose) { P[e].to = P.length; }); }
      else if (a.k === "times") {
        for (j = 0; j < a.lo; j++) lay(a.a); if (a.hi < 0) { x = put({ k: "or", to: [] }); y = empty(a.a) ? 2 * n + 2 + loops++ : 0; if (y) put({ k: "keep", i: y }); lay(a.a); put(y ? { k: "back", to: x, out: P.length + 1, i: y } : { k: "go", to: x }); P[x].to = a.few ? [P.length, x + 1] : [x + 1, P.length]; }      // a turn that took no letter is the last
        else { ends = []; for (j = a.lo; j < a.hi; j++) { y = put({ k: "or", to: [] }); ends.push(y); lay(a.a); } ends.forEach(function (e: Loose) { P[e].to = a.few ? [P.length, e + 1] : [e + 1, P.length]; }); }
      }
    }
    try {
      m = /^\(\?([ims]+)\)/.exec(src); if (m) { i = m[0].length; alike = alike || m[1].indexOf("i") >= 0; multi = m[1].indexOf("m") >= 0; dots = m[1].indexOf("s") >= 0; } if (S.length > 2000) no("patlong"); m = any(); if (i < S.length) no("patread"); put({ k: "keep", i: 0 }); lay(m); put({ k: "keep", i: 1 }); put({ k: "end" }); had = { p: P, n: n, names: names };
    } catch (e: any) { if (!e || !e.w) throw e; had = fE("#VALUE!", [e.w]); } return (SEEN[key] = had);
  }
  // the first place from `from` on where a pattern stands in letters: [where each bracket begins and ends, the whole first], null where nowhere
  function meet(R: Loose, T: Loose, from: Loose) {
    var P = R.p, N = T.length, now = [], next: Loose[], mark = new Int32Array(P.length).fill(-1), hit = null, at = from, z, q, word = function (k: Loose) { return k >= 0 && k < N && KINDS1.w(T[k]); };
    function add(L: Loose, pc: Loose, caps: Loose) {      // every step reached without a letter, in the order they are tried
      var todo = [[pc, caps]], x: Loose, c, s; while (todo.length) {
        x = todo.pop(); pc = x[0]; c = x[1]; if (mark[pc] === at) continue; mark[pc] = at; s = P[pc];
        if (s.k === "go") todo.push([s.to, c]); else if (s.k === "back") todo.push([c[s.i] === at ? s.out : s.to, c]); else if (s.k === "or") { todo.push([s.to[1], c]); todo.push([s.to[0], c]); } else if (s.k === "keep") { c = c.slice(); c[s.i] = at; todo.push([pc + 1, c]); } else if (s.k === "at") { if (stands(s.w)) todo.push([pc + 1, c]); } else L.push([pc, c]);
      }
    }
    function stands(w: Loose) { return w === "^" ? at === 0 : w === "z" ? at === N : w === "$" ? at === N || (at === N - 1 && T[at] === "\n") : w === "m^" ? at === 0 || T[at - 1] === "\n" : w === "m$" ? at === N || T[at] === "\n" : (word(at - 1) !== word(at)) === (w === "b"); }
    for (;; at++) {
      if (!hit) add(now, 0, []); if (!now.length) { if (hit || at >= N) break; continue; } next = []; var here = now, c = T[at]; now = []; at++;
      for (z = 0; z < here.length; z++) { q = P[here[z][0]]; if (q.k === "end") { hit = here[z][1]; break; } if (c !== undefined && q.ok(c)) add(next, here[z][0] + 1, here[z][1]); } at--; now = next; if (at >= N) break;
    } return hit;
  }
  function found(A: Loose[], casing: Loose) { var t = fStr(A[0]), p = fStr(A[1]), k = given(A, casing) ? fInt(A[casing]) : 0, R; if (isE(k)) return k; if (k !== 0 && k !== 1) return fE("#VALUE!"); R = pattern(p, k === 1); return isE(R) ? R : { R: R, T: Array.from(t) }; }
  function every(q: Loose, most: Loose) { var l = [], from = 0, m; while (from <= q.T.length && l.length < most) { m = meet(q.R, q.T, from); if (!m) break; l.push(m); from = m[1] > m[0] ? m[1] : m[1] + 1; } return l; }
  function cut(q: Loose, a: Loose, b: Loose) { return a === undefined || b === undefined ? "" : q.T.slice(a, b).join(""); }
  L.REGEXTEST = [2, 3, function (A: Loose[]) { var q = found(A, 2); return isE(q) ? q : !!meet(q.R, q.T, 0); }, "one", XL + "REGEXTEST"];
  L.REGEXEXTRACT = [2, 4, function (A: Loose[]) {      // 1: each of them, one under the other; 2: what stands in each bracket of the first, side by side: several cells, for a function round them
    var q = found(A, 3), k = given(A, 2) ? fInt(A[2]) : 0, l, i, out = []; if (isE(q)) return q; if (isE(k)) return k; if (k < 0 || k > 2) return fE("#VALUE!"); l = every(q, k === 1 ? Infinity : 1); if (!l.length) return fE("#N/A"); if (!k) return cut(q, l[0][0], l[0][1]);
    if (k === 1) return { g: l.map(function (m: Loose) { return [cut(q, m[0], m[1])]; }) }; for (i = 1; i <= q.R.n; i++) out.push(cut(q, l[0][i * 2], l[0][i * 2 + 1])); return out.length ? { g: [out] } : cut(q, l[0][0], l[0][1]);
  }, "one", XL + "REGEXEXTRACT"];
  L.REGEXREPLACE = [3, 5, function (A: Loose[]) {
    var q: Loose = found(A, 4), to = fStr(A[2]), k = given(A, 3) ? fInt(A[3]) : 0, l, out = "", last = 0, wrong = null; if (isE(q)) return q; if (isE(k)) return k; l = every(q, k > 0 ? k : Infinity); if (k) { k = k > 0 ? l[k - 1] : l[l.length + k]; l = k ? [k] : []; }
    l.forEach(function (m: Loose) { out += cut(q, last, m[0]) + to.replace(/\$(?:\$|(\d{1,2})|\{(\w+)\})/g, function (w: Loose, d: Loose, name: Loose) { if (w === "$$") return "$"; var i = d !== undefined ? +d : /^\d+$/.test(name) ? +name : q.R.names["~" + name]; if (i === undefined || i > q.R.n) { wrong = fE("#VALUE!", ["patread"]); return ""; } return cut(q, m[i * 2], m[i * 2 + 1]); }); last = m[1]; });
    return wrong || (out + cut(q, last, q.T.length)).slice(0, H.limits().long);
  }, "one", XL + "REGEXREPLACE"];

  // ---- Yes and no, and what a cell is
  L.TRUE = [0, 0, function () { return true; }]; L.FALSE = [0, 0, function () { return false; }];
  function asks(test: Loose): FnLine { return [1, 1, function (A: Loose[]) { return test(fOne(A[0])); }, "is"]; }
  L.ISERR = asks(function (v: Loose) { return isE(v) && v.e !== "#N/A"; }); L.ISLOGICAL = asks(function (v: Loose) { return !isE(v) && H.isB(v); }); L.ISNONTEXT = asks(function (v: Loose) { return typeof v !== "string"; });
  L.ISFORMULA = [1, 1, function (A: Tree[], ev: Work, T: Table) { var t = formulaOf(A[0], ev, T); return t === null ? fE("#VALUE!") : isE(t) ? t : !!t; }, "lazy", XL + "ISFORMULA"];
  L.ISREF = [1, 1, function (A: Tree[], ev: Work, T: Table) { var q = named(A[0], ev, T); return !!q && !isE(q); }, "lazy"];
  function kindOf(v: Loose) { return isE(v) ? 16 : H.isB(v) ? 4 : typeof v === "string" ? 2 : 1; }
  L.TYPE = [1, 1, function (A: Loose[]) { var v = A[0]; return isR(v) ? (v.g.length * v.g[0].length > 1 ? 64 : kindOf(v.g[0][0])) : kindOf(v); }, "raw"];
  var CODES: Record<string, Loose> = { "#DIV/0!": 2, "#VALUE!": 3, "#REF!": 4, "#NAME?": 5, "#NUM!": 6, "#N/A": 7, "#SPILL!": 9, "#CALC!": 14 }; L["ERROR.TYPE"] = asks(function (v: Loose) { return (isE(v) && CODES[v.e]) || fE("#N/A"); });
  // the tabs of the data source a sheet stands in, by their order; a table of a slide and a source of one tab are the only one
  L.SHEET = [0, 1, function (A: Tree[], ev: Work, T: Table) {
    var l = JSON.parse(T.tabs()), me = l.filter(function (t: Loose) { return t[2]; })[0], q: Loose, v: Loose; if (!A.length) return me ? me[1] : 1; q = named(A[0], ev, T); if (isE(q)) return q; if (q) { v = q.far ? l.filter(function (t: Loose) { return t[3] === q.far.s; })[0] : me; return v ? v[1] : q.far ? fE("#REF!") : 1; }
    v = fOne(ev(A[0])); if (isE(v)) return v; if (typeof v !== "string") return fE("#REF!"); v = l.filter(function (t: Loose) { return t[0].toLowerCase() === v.trim().toLowerCase(); })[0]; return v ? v[1] : fE("#N/A");
  }, "lazy", false];
  L.SHEETS = [0, 1, function (A: Tree[], ev: Work, T: Table) { if (!A.length) return Math.max(1, JSON.parse(T.tabs()).length); var q = named(A[0], ev, T); return !q ? fE("#REF!") : isE(q) ? q : 1; }, "lazy", false];
  L.CELL = [1, 2, function (A: Tree[], ev: Work, T: Table) {
    var k = fOne(ev(A[0])), q: Loose, at, l, v; if (isE(k)) return k; k = fStr(k).trim().toLowerCase(); q = given(A, 1) ? named(A[1], ev, T) : { far: null, r: T.at()[0], c: T.at()[1] }; if (!q) return fE("#VALUE!"); if (isE(q)) return q; if (k === "col") return q.c + 1; if (k === "row") return q.r + 1;
    if (k === "address") { at = H.refSay({ r: q.r, c: q.c, ar: true, ac: true }); if (!q.far) return at; l = JSON.parse(T.tabs()).filter(function (t: Loose) { return t[3] === q.far.s; })[0]; return l ? H.sheetSay(l[0]) + "!" + at : fE("#REF!"); } if (k !== "contents" && k !== "type") return fE("#VALUE!");
    v = q.far ? T.far({ k: "far", s: q.far.s, c: "!", w: q.far.w, dyn: q.far.dyn, p: { a: cellsAt(q.r, q.c, 1, 1), b: null } }) : ev(cellsAt(q.r, q.c, 1, 1)); if (isR(v)) v = v.g[0][0]; if (k === "contents") return v; return v === null ? "b" : typeof v === "string" && H.fCellDay({ cell: 1 }, v) === undefined ? "l" : "v";
  }, "lazy"];
  // the older sums over a list with its headings and a small table of conditions: each heading of it over what its column must be, the conditions of a row together, any of the rows enough. Words without a sign
  // are how the words begin; an empty cell asks nothing
  function heading(v: Loose) { return isE(v) ? "\u0000" : fStr(v).trim().toLowerCase(); }      // (an error is no heading's name)
  function listed(A: Loose[], plain: Loose) {
    var D = A[0], C = A[2], f = A[1], heads: Loose, k, rows, out = [], i: Loose, wrong: Loose = null, name = heading, of = function (v: Loose) { var j = heads.indexOf(name(v)); return v === null || !name(v) ? -1 : j; }; if (isE(D)) return D; if (isE(C)) return C; f = fOne(f); if (isE(f)) return f; if (!isR(D) || !isR(C) || D.g.length < 1 || C.g.length < 2) return fE("#VALUE!");
    heads = D.g[0].map(name); k = f === null ? (plain ? -1 : -2) : typeof f === "number" ? Math.trunc(f) - 1 : of(f); if (f !== null && (k < 0 || k >= heads.length)) k = -2; if (k === -2) return fE("#VALUE!");
    rows = C.g.slice(1).map(function (r: Loose) { var l: Loose[] = []; r.forEach(function (c: Loose, j: Loose) { var at; if (c === null || c === "") return; if (isE(c)) { wrong = wrong || c; return; } at = of(C.g[0][j]); if (at < 0) { wrong = wrong || fE("#VALUE!"); return; } if (typeof c === "string" && !/^(<=|>=|<>|<|>|=)/.test(c) && !H.tnum(c) && !H.tdate(c) && !/^(TRUE|FALSE)$/i.test(c)) c += "*"; l.push([at, H.fCrit(c)]); }); return l; }); if (wrong) return wrong;
    H.looked(D.g.length); for (i = 1; i < D.g.length; i++) if (rows.some(function (l: Loose) { return l.every(function (t: Loose) { return t[1](D.g[i][t[0]]); }); })) out.push(k < 0 ? 1 : D.g[i][k]); return { l: out, own: D.own };
  }
  function overList(fn: Loose, plain?: Loose, day?: Loose): FnLine {
    return [3, 3, function (A: Loose[]) { var q = listed(A, plain); return isE(q) ? q : fn({ g: q.l.length ? q.l.map(function (v: Loose) { return [v]; }) : [[null]], own: q.own }, q.l); }, "raw", null, 1, day ? function (A: Loose[], ev: Work, T: Table) { var q = named(A[0], ev, T), f = fOne(ev(A[1])), h, j, b; if (!q || isE(q) || isE(f)) return null; b = h = T.box(T.real(A[0])); if (!h) return null; if (typeof f === "number") j = Math.trunc(f) - 1; else { h = ev({ k: "rng", a: T.held(h[0], h[2]), b: T.held(h[0], h[3]) }); j = isR(h) ? h.g[0].map(heading).indexOf(heading(f)) : -1; } return j < 0 || j >= q.w ? null : { k: "rng", a: T.held(b[0] + 1, q.c + j), b: T.held(b[1], q.c + j), loose: 1 }; } : undefined];
  }
  function by(n: Loose) { return function (v: Loose) { return H.FNS[n][2]([v]); }; }
  L.DSUM = overList(by("SUM")); L.DCOUNT = overList(by("COUNT"), true); L.DCOUNTA = overList(by("COUNTA"), true); L.DAVERAGE = overList(by("AVERAGE"), false, true); L.DMAX = overList(by("MAX"), false, true); L.DMIN = overList(by("MIN"), false, true);
  L.DGET = overList(function (v: Loose, l: Loose) { return !l.length ? fE("#VALUE!") : l.length > 1 ? fE("#NUM!") : l[0]; });
  return L;
}; }
