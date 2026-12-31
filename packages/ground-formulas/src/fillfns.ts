// The rules of the functions whose answer fills several cells: filter, sort, one of each, stack, group, pivot, straight lines through figures, and functions a person makes.
// Each is a line of the engine's one table of functions (`FnLine`), handed to it after `laterFunctions`. How an answer lies over the cells beside and under its formula is the
// engine's: a rule here takes its values and answers several cells as { g: rows of values }, or one value. What a rule only chooses or puts in order keeps how its days are
// written (`wd`, by the place in the answer), so a day stays a day. The last value of a line says how many rows and columns it can answer at the most, told by the formula's
// shape before anything is worked out: `of(x)` a part's own size, `lit(x, none)` a figure written there. Values in, values out.
import type { Hand, FnLine, FnLines, Loose, Size, Table, Tree, Work } from './engine.ts';

export function fillingFunctions(H: Hand): FnLines {
  var fE = H.fE, isE = H.isE, isR = H.isR, fNum = H.fNum, fStr = H.fStr, fBool = H.fBool, fOne = H.fOne, fInt = H.fInt, f15: Loose = H.fF15, high = H.fHigh, wide = H.fWide, XL = "_xlfn.", END = 1e9, L: FnLines = {};
  function none() { return fE("#CALC!", ["none"]); }                    // an answer that holds nothing
  function given(A: Loose[], i: Loose) { return A.length > i && A[i] !== null; }
  function some(v: Loose) { return isR(v) ? v : { g: [[v]] }; }                // one value as several cells, one of each
  function whole(A: Loose[], i: Loose, d: Loose) { return given(A, i) ? fInt(fOne(A[i])) : d; }
  function yes(A: Loose[], i: Loose, d: Loose) { return given(A, i) ? fBool(fOne(A[i])) : d; }
  function bad(l: Loose) { for (var i = 0; i < l.length; i++) if (isE(l[i])) return l[i]; return null; }
  function room(h: Loose, w: Loose) { if (h * w > H.most) throw { over: 1 }; H.looked(h * w); }
  function line(v: Loose) { var g = v.g; return g.length === 1 ? g[0].slice() : g[0].length === 1 ? g.map(function (r: Loose) { return r[0]; }) : null; }      // one row or one column as a line
  function flat(v: Loose, down?: Loose) { var out = [], g = v.g, i, j; if (down) for (j = 0; j < g[0].length; j++) for (i = 0; i < g.length; i++) out.push([g[i][j], i, j]); else for (i = 0; i < g.length; i++) for (j = 0; j < g[i].length; j++) out.push([g[i][j], i, j]); return out; }
  // several cells made of cells of `v`: `at(i, j)` the place each came from (null: none), so its day is written as there
  function made(T: Table, g: Loose, v: Loose, at: Loose) { var D = T.days(v), o: Loose = { g: g }; o.wd = D ? function (i: Loose, j: Loose) { var p = at(i, j); return p ? D(p[0], p[1]) : false; } : function () { return false; }; if (v.own) o.own = 1; return o; }
  function rowsOf(T: Table, v: Loose, ix: Loose) { var g = v.g; return ix.length ? made(T, ix.map(function (i: Loose) { return g[i]; }), v, function (i: Loose, j: Loose) { return [ix[i], j]; }) : none(); }
  function colsOf(T: Table, v: Loose, ix: Loose) { return ix.length ? made(T, v.g.map(function (r: Loose) { return ix.map(function (j: Loose) { return r[j]; }); }), v, function (i: Loose, j: Loose) { return [i, ix[j]]; }) : none(); }
  function run(n: Loose) { var o = []; for (var i = 0; i < n; i++) o.push(i); return o; }

  // ---- in an order: figures, words (whatever their capitals), no and yes, errors; an empty cell last, both ways; what is equal keeps its order
  var WORD = new Intl.Collator("en", { sensitivity: "accent" }).compare;
  function rank(v: Loose) { return v === null || v === undefined ? 5 : isE(v) ? 4 : typeof v === "number" ? 1 : typeof v === "string" ? 2 : H.isB(v) ? 3 : 2; }
  function key(v: Loose) { var k = rank(v), d = k === 2 ? H.fWhen(v) : null; if (d !== null) { k = 1; v = d; } return [k, k === 1 ? f15(v) : k === 2 ? v : k === 3 ? (fBool(v) ? 1 : 0) : 0]; }
  function apart(a: Loose, b: Loose, down: Loose) { if (a[0] === 5 || b[0] === 5) return a[0] === b[0] ? 0 : a[0] === 5 ? 1 : -1; var d = a[0] !== b[0] ? a[0] - b[0] : a[0] === 2 ? WORD(a[1], b[1]) : a[1] - b[1]; return down ? -d : d; }
  // the places of n lines in order: `K` a list of { k: a key a line, down }
  function inOrder(n: Loose, K: Loose) { return run(n).sort(function (a: Loose, b: Loose) { for (var i = 0, d; i < K.length; i++) { d = apart(K[i].k[a], K[i].k[b], K[i].down); if (d) return d; } return a - b; }); }
  function ways(v: Loose) { var l = line(some(v)), i, x, out = []; if (!l) return fE("#VALUE!"); for (i = 0; i < l.length; i++) { x = l[i] === null ? 1 : fInt(l[i]); if (isE(x)) return x; if (x !== 1 && x !== -1) return fE("#VALUE!"); out.push(x < 0); } return out; }
  function sort(A: Loose[], ev: Work, T: Table) {
    var v = some(A[0]), by = given(A, 1) ? line(some(A[1])) : [1], way: Loose = given(A, 2) ? ways(A[2]) : [false], side = yes(A, 3, false), g = v.g, n, m, K = [], i, c: Loose; if (isE(A[0])) return A[0]; if (!by) return fE("#VALUE!"); by = by.map(fInt); c = bad(by.concat([way, side])); if (c) return c;
    n = side ? g[0].length : g.length; m = side ? g.length : g[0].length; if (way.length > 1 && way.length !== by.length) return fE("#VALUE!");
    for (i = 0; i < by.length; i++) { c = by[i] - 1; if (c < 0 || c >= m) return fE("#VALUE!"); K.push({ k: run(n).map(function (r: Loose) { return key(side ? g[c][r] : g[r][c]); }), down: way.length > 1 ? way[i] : way[0] }); }
    H.looked(n * K.length); i = inOrder(n, K); return side ? colsOf(T, v, i) : rowsOf(T, v, i);
  }
  L.SORT = [1, 4, sort, "raw", XL + "_xlws.SORT", 1, null, function (A: Loose[], of: Loose) { return of(A[0]); }];
  L.SORTBY = [2, 99, function (A: Loose[], ev: Work, T: Table) {
    var v = some(A[0]), n = high(v), m = wide(v), K = [], side = null, i, b, l, d, x; if (isE(A[0])) return A[0];
    for (i = 1; i < A.length; i += 2) {
      if (isE(A[i])) return A[i]; b = some(A[i]); l = line(b); d = high(b) === n && wide(b) === 1 ? false : wide(b) === m && high(b) === 1 ? true : null; if (!l || d === null || (side !== null && d !== side && n * m > 1)) return fE("#VALUE!"); side = side === null ? d : side;
      x = whole(A, i + 1, 1); if (isE(x)) return x; if (x !== 1 && x !== -1) return fE("#VALUE!"); K.push({ k: l.map(key), down: x < 0 });
    }
    H.looked((side ? m : n) * K.length); i = inOrder(side ? m : n, K); return side ? colsOf(T, v, i) : rowsOf(T, v, i);
  }, "raw", XL + "SORTBY", 1, null, function (A: Loose[], of: Loose) { return of(A[0]); }];
  L.FILTER = [2, 3, function (A: Loose[], ev: Work, T: Table) {
    var v = some(A[0]), w = some(A[1]), n = high(v), m = wide(v), side = !(high(w) === n && wide(w) === 1), ix = [], l, i, t; if (isE(A[0])) return A[0]; if (isE(A[1])) return A[1]; if (side && !(wide(w) === m && high(w) === 1)) return fE("#VALUE!", ["sides", n, high(w)]);
    l = line(w); H.looked(l.length); for (i = 0; i < l.length; i++) { t = fBool(l[i]); if (isE(t)) return t; if (t) ix.push(i); } if (!ix.length) return A.length > 2 ? A[2] : fE("#CALC!", ["norow"]); return side ? colsOf(T, v, ix) : rowsOf(T, v, ix);
  }, "raw", XL + "_xlws.FILTER", 1, null, function (A: Loose[], of: Loose) { var a = of(A[0]), b = A[2] ? of(A[2]) : [1, 1]; return [Math.max(a[0], b[0]), Math.max(a[1], b[1])]; }];
  // one of each kind, in the order they first stand: words whatever their capitals, a figure to its fifteen digits, a typed day whichever way it is written
  function kin(v: Loose) { var d = typeof v === "string" ? H.fGrain(v) : ""; return d ? d : v === null || v === undefined ? "e" : isE(v) ? "x" + v.e : typeof v === "number" ? "n" + (f15(v) || 0) : typeof v === "string" ? "s" + v.toLowerCase() : "b" + fBool(v); }
  L.UNIQUE = [1, 3, function (A: Loose[], ev: Work, T: Table) {
    var v = some(A[0]), side = yes(A, 1, false), once = yes(A, 2, false), g = v.g, M = new Map(), n, m, i, j, k, ix: Loose[] = [], e = bad([A[0], side, once]); if (e) return e; n = side ? g[0].length : g.length; m = side ? g.length : g[0].length; H.looked(n * m);
    for (i = 0; i < n; i++) { if (m === 1) k = kin(side ? g[0][i] : g[i][0]); else for (k = "", j = 0; j < m; j++) { e = kin(side ? g[j][i] : g[i][j]); k += e.length + ":" + e; } e = M.get(k); if (e) e[1]++; else M.set(k, [i, 1]); }
    M.forEach(function (e: Loose) { if (!once || e[1] === 1) ix.push(e[0]); }); return side ? colsOf(T, v, ix) : rowsOf(T, v, ix);
  }, "raw", XL + "UNIQUE", 1, null, function (A: Loose[], of: Loose) { return of(A[0]); }];
  function alike(g: Loose, w: Loose) { return { g: g, wd: function () { return w; } }; }      // every one of them a day (`w`: like which), or none
  L.SEQUENCE = [1, 4, function (A: Loose[], ev: Work, T: Table, x: Loose) {
    var n = whole(A, 0, 1), m = whole(A, 1, 1), a = given(A, 2) ? fNum(fOne(A[2])) : 1, by = given(A, 3) ? fNum(fOne(A[3])) : 1, e = bad([n, m, a, by]), g: Loose[] = [], i, j; if (e) return e; if (n < 0 || m < 0) return fE("#VALUE!"); if (!n || !m) return none(); room(n, m);
    for (i = 0; i < n; i++) for (g.push([]), j = 0; j < m; j++) g[i].push(f15(a + (i * m + j) * by)); return alike(g, T.like(x.args[2]));
  }, "raw", XL + "SEQUENCE", 1, null, function (A: Loose[], of: Loose, lit: Loose) { return [lit(A[0], 1), lit(A[1], 1)]; }];
  function turned(T: Table, v: Loose) { var g: Loose = v.g, i, j, out: Loose[] = []; H.looked(g.length * g[0].length); for (j = 0; j < g[0].length; j++) { out.push([]); for (i = 0; i < g.length; i++) out[j].push(g[i][j]); } return made(T, out, v, function (i: Loose, j: Loose) { return [j, i]; }); }
  L.TRANSPOSE = [1, 1, function (A: Loose[], ev: Work, T: Table) { return isE(A[0]) ? A[0] : turned(T, some(A[0])); }, "raw", null, 1, null, function (A: Loose[], of: Loose) { var a = of(A[0]); return [a[1], a[0]]; }];

  // ---- a part of several cells, and several put together
  function ends(n: Loose, k: Loose, drop: Loose) { return !drop ? (k >= 0 ? [0, Math.min(n, k)] : [Math.max(0, n + k), n]) : k >= 0 ? [Math.min(n, k), n] : [0, Math.max(0, n + k)]; }      // [the first, one past the last] of n lines
  function cut(drop: Loose) {
    return function (A: Loose[]) {
      var v = some(A[0]), n = high(v), m = wide(v), r = whole(A, 1, null), c = whole(A, 2, null), e = bad([A[0], r, c]), R, C; if (e) return e; if (!drop && (r === 0 || c === 0)) return none();
      R = r === null ? [0, n] : ends(n, r, drop); C = c === null ? [0, m] : ends(m, c, drop); return R[1] <= R[0] || C[1] <= C[0] ? none() : H.fPartOf(v, R[0], R[1] - 1, C[0], C[1] - 1);
    };
  }
  function first(A: Loose[], of: Loose) { return of(A[0]); }
  L.TAKE = [2, 3, cut(false), "raw", XL + "TAKE", 1, null, function (A: Loose[], of: Loose, lit: Loose) { var a = of(A[0]); return [Math.min(a[0], lit(A[1], END)), Math.min(a[1], lit(A[2], END))]; }]; L.DROP = [2, 3, cut(true), "raw", XL + "DROP", 1, null, first];
  function chosen(rows: Loose) {
    return function (A: Loose[], ev: Work, T: Table) {
      var v = some(A[0]), n = rows ? high(v) : wide(v), ix = [], i, j, l, k; if (isE(A[0])) return A[0];
      for (i = 1; i < A.length; i++) { l = isR(A[i]) ? flat(A[i]).map(function (x: Loose) { return x[0]; }) : [A[i]]; for (j = 0; j < l.length; j++) { k = fInt(l[j]); if (isE(k)) return k; if (!k || Math.abs(k) > n) return fE("#VALUE!", [rows ? "row" : "col", Math.abs(k), n]); ix.push(k > 0 ? k - 1 : n + k); } }
      return rows ? rowsOf(T, v, ix) : colsOf(T, v, ix);
    };
  }
  function counted(A: Loose[], of: Loose) { return A.slice(1).reduce(function (n: Loose, x: Loose) { var a = of(x); return Math.min(END, n + a[0] * a[1]); }, 0); }
  L.CHOOSECOLS = [2, 99, chosen(false), "raw", XL + "CHOOSECOLS", 1, null, function (A: Loose[], of: Loose) { return [of(A[0])[0], counted(A, of)]; }]; L.CHOOSEROWS = [2, 99, chosen(true), "raw", XL + "CHOOSEROWS", 1, null, function (A: Loose[], of: Loose) { return [counted(A, of), of(A[0])[1]]; }];
  function stacked(down: Loose) {      // one under the other, or side by side; where one is shorter: #N/A
    return function (A: Loose[], ev: Work, T: Table) {
      var V: Loose = A.map(some), n = 0, m = 0, g: Loose[] = [], from: Loose[] = [], i, j, k, D = V.map(function (v: Loose) { return T.days(v); }), off, o: Loose; V.forEach(function (v: Loose) { if (down) { n += high(v); m = Math.max(m, wide(v)); } else { m += wide(v); n = Math.max(n, high(v)); } }); if (!down && V.every(function (v: Loose) { return v.fig !== undefined; })) H.looked(n * m); else room(n, m); for (i = 0; i < n; i++) g.push([]);
      for (off = 0, k = 0; k < V.length; k++) { from.push(off); for (i = 0; i < (down ? high(V[k]) : n); i++) for (j = 0; j < (down ? m : wide(V[k])); j++) { o = V[k].g[i]; o = o ? o[j] : undefined; g[down ? off + i : i].push(o === undefined ? fE("#N/A") : o); } off += down ? high(V[k]) : wide(V[k]); }
      var out: Loose = { g: g }; if (!down && V.every(function (v: Loose) { return v.fig !== undefined; })) { out.fig = V.some(function (v: Loose) { return v.fig; }); out.own = V[0].own; out.tx = function (i: Loose, j: Loose) { var k = from.length - 1; while (k && from[k] > j) k--; return !!V[k].tx && V[k].tx(i, j - from[k]); }; }      // columns side by side are the one range they make
      out.wd = function (i: Loose, j: Loose) { var x = down ? i : j, k = from.length - 1; while (k && from[k] > x) k--; return !!D[k] && (down ? i - from[k] < high(V[k]) && j < wide(V[k]) && D[k](i - from[k], j) : i < high(V[k]) && D[k](i, j - from[k])); }; return out;
    };
  }
  L.VSTACK = [1, 99, stacked(true), "raw", XL + "VSTACK", 1, null, function (A: Loose[], of: Loose) { return A.reduce(function (s: Loose, x: Loose) { var a = of(x); return [Math.min(END, s[0] + a[0]), Math.max(s[1], a[1])]; }, [0, 1]); }];
  L.HSTACK = [1, 99, stacked(false), "raw", XL + "HSTACK", 1, null, function (A: Loose[], of: Loose) { return A.reduce(function (s: Loose, x: Loose) { var a = of(x); return [Math.max(s[0], a[0]), Math.min(END, s[1] + a[1])]; }, [1, 0]); }];
  function toLine(down: Loose) {      // every cell in one column (one row): 1 without the empty ones, 2 without errors, 3 without either
    return function (A: Loose[], ev: Work, T: Table) {
      var v = some(A[0]), k = whole(A, 1, 0), side = yes(A, 2, false), e = isE(A[0]) ? A[0] : bad([k, side]), l: Loose; if (e) return e; if (k < 0 || k > 3) return fE("#VALUE!"); H.looked(high(v) * wide(v));
      l = flat(v, side).filter(function (x: Loose) { return !((k & 1) && x[0] === null) && !((k & 2) && isE(x[0])); }); if (!l.length) return none(); return down ? made(T, l.map(function (x: Loose) { return [x[0]]; }), v, function (i: Loose) { return [l[i][1], l[i][2]]; }) : made(T, [l.map(function (x: Loose) { return x[0]; })], v, function (i: Loose, j: Loose) { return [l[j][1], l[j][2]]; });
    };
  }
  function area(A: Loose[], of: Loose) { var a = of(A[0]); return a[0] * a[1] >= END ? END : a[0] * a[1]; }
  L.TOCOL = [1, 3, toLine(true), "raw", XL + "TOCOL", 1, null, function (A: Loose[], of: Loose) { return [area(A, of), 1]; }]; L.TOROW = [1, 3, toLine(false), "raw", XL + "TOROW", 1, null, function (A: Loose[], of: Loose) { return [1, area(A, of)]; }];
  function wrapped(rows: Loose) {      // one line folded into rows (columns) of so many, the last filled up with #N/A or the value given
    return function (A: Loose[], ev: Work, T: Table) {
      var v = some(A[0]), l = line(v), k = whole(A, 1, 1), pad = given(A, 2) ? fOne(A[2]) : A.length > 2 ? "" : fE("#N/A"), n, g: Loose[] = [], i, j; if (isE(A[0])) return A[0]; if (isE(k)) return k; if (!l) return fE("#VALUE!"); if (k < 1) return fE("#NUM!"); k = Math.min(k, l.length); n = Math.ceil(l.length / k); room(n, k);
      for (i = 0; i < (rows ? n : k); i++) for (g.push([]), j = 0; j < (rows ? k : n); j++) { var x: Loose = rows ? i * k + j : j * k + i; g[i].push(x < l.length ? l[x] : pad); }
      return made(T, g, v, function (i: Loose, j: Loose) { var x = rows ? i * k + j : j * k + i; return x < l.length ? (v.g.length === 1 ? [0, x] : [x, 0]) : null; });
    };
  }
  L.WRAPROWS = [2, 3, wrapped(true), "raw", XL + "WRAPROWS", 1, null, function (A: Loose[], of: Loose, lit: Loose) { var n = area(A, of); return [n, Math.min(n, lit(A[1], 1))]; }]; L.WRAPCOLS = [2, 3, wrapped(false), "raw", XL + "WRAPCOLS", 1, null, function (A: Loose[], of: Loose, lit: Loose) { var n = area(A, of); return [Math.min(n, lit(A[1], 1)), n]; }];
  L.EXPAND = [2, 4, function (A: Loose[], ev: Work, T: Table) {
    var v = some(A[0]), n = whole(A, 1, high(v)), m = whole(A, 2, wide(v)), pad = given(A, 3) ? fOne(A[3]) : fE("#N/A"), g: Loose[] = [], i: Loose, j; if (isE(A[0])) return A[0]; if (isE(n)) return n; if (isE(m)) return m; if (n < high(v) || m < wide(v)) return fE("#VALUE!"); room(n, m);
    for (i = 0; i < n; i++) for (g.push([]), j = 0; j < m; j++) g[i].push(i < high(v) && j < wide(v) ? v.g[i][j] : pad); return made(T, g, v, function (i: Loose, j: Loose) { return i < high(v) && j < wide(v) ? [i, j] : null; });
  }, "raw", XL + "EXPAND", 1, null, function (A: Loose[], of: Loose, lit: Loose) { var a = of(A[0]); return [lit(A[1], a[0]), lit(A[2], a[1])]; }];
  // words cut at a sign into columns, at another into rows; each of several signs cuts
  function cutter(v: Loose, same: Loose) { var l = (isR(v) ? flat(v).map(function (x: Loose) { return x[0]; }) : [v]).map(fStr), e = bad(l); if (e) return e; if (l.some(function (t: Loose) { return !t; })) return fE("#VALUE!"); return new RegExp(l.sort(function (a: Loose, b: Loose) { return b.length - a.length; }).map(function (t: Loose) { return t.replace(/[.*+?^${}()|[\]\\\/-]/g, "\\$&"); }).join("|"), same ? "i" : ""); }
  L.TEXTSPLIT = [2, 6, function (A: Loose[]) {
    var t = fStr(fOne(A[0])), skip = yes(A, 3, false), same = whole(A, 4, 0), pad = given(A, 5) ? fOne(A[5]) : fE("#N/A"), e = bad([t, skip, same]), c: Loose, r, g, m = 0; if (e) return e; if (same !== 0 && same !== 1) return fE("#VALUE!"); if (!given(A, 1) && !given(A, 2)) return fE("#VALUE!");
    c = given(A, 1) ? cutter(A[1], same) : null; r = given(A, 2) ? cutter(A[2], same) : null; if (isE(c)) return c; if (isE(r)) return r; g = (r ? t.split(r) : [t]).filter(function (x: Loose) { return x || !skip; }).map(function (x: Loose) { x = (c ? x.split(c) : [x]).filter(function (y: Loose) { return y || !skip; }); m = Math.max(m, x.length); return x; }).filter(function (x: Loose) { return x.length; });
    return g.length ? { g: g.map(function (x: Loose) { while (x.length < m) x.push(pad); return x; }) } : none();
  }, "raw", XL + "TEXTSPLIT", 1, null, function (A: Loose[]) { return [A[2] && A[2].k !== "nil" ? END : 1, !A[1] || A[1].k === "nil" ? 1 : END]; }];
  L.RANDARRAY = [0, 5, function (A: Loose[], ev: Work, T: Table, x: Loose) {
    var n = whole(A, 0, 1), m = whole(A, 1, 1), a = given(A, 2) ? fNum(fOne(A[2])) : 0, b = given(A, 3) ? fNum(fOne(A[3])) : 1, w: Loose = yes(A, 4, false), e = bad([n, m, a, b, w]), g: Loose[] = [], i, j; if (e) return e; if (n < 0 || m < 0 || a > b || (w && (a !== Math.floor(a) || b !== Math.floor(b)))) return fE("#VALUE!"); if (!n || !m) return none(); room(n, m);
    for (i = 0; i < n; i++) for (g.push([]), j = 0; j < m; j++) g[i].push(w ? a + Math.min(b - a, Math.floor(T.die() * (b - a + 1))) : a + T.die() * (b - a)); return alike(g, w && T.like(x.args[2]));
  }, "raw", XL + "RANDARRAY", 1, null, function (A: Loose[], of: Loose, lit: Loose) { return [lit(A[0], 1), lit(A[1], 1)]; }];

  // ---- many figures
  L.FREQUENCY = [2, 2, function (A: Loose[]) {      // how many figures stand up to each limit and over the one before it, the last: over them all
    var x = H.fNums([A[0]], true), b = H.fNums([A[1]], true), S, N, i, k, lo, hi, mid; if (isE(x)) return x; if (isE(b)) return b; S = run(b.length).sort(function (p: Loose, q: Loose) { return b[p] - b[q] || p - q; }); N = run(b.length + 1).map(function () { return [0]; });
    for (i = 0; i < x.length; i++) { lo = 0; hi = S.length; while (lo < hi) { mid = (lo + hi) >> 1; if (b[S[mid]] < x[i]) lo = mid + 1; else hi = mid; } k = lo < S.length ? S[lo] : b.length; N[k][0]++; } H.looked(x.length); return { g: N };
  }, "raw", null, 1, null, function (A: Loose[], of: Loose) { return [Math.min(END, area(A.slice(1), of) + 1), 1]; }];
  L["MODE.MULT"] = [1, 99, function (A: Loose[], ev: Work, T: Loose) { var x = H.fNums(A, true), M = new Map(), most = 1, out: Loose[] = []; if (isE(x)) return x; x.forEach(function (v: Loose) { v = f15(v); var c = (M.get(v) || 0) + 1; M.set(v, c); if (c > most) most = c; }); if (most < 2) return fE("#N/A"); M.forEach(function (c: Loose, v: Loose) { if (c === most) out.push([v]); }); return alike(out, A.map(some).map(T.dayIn).reduce(function (a: Loose, w: Loose) { return a && w; })); }, "raw", XL + "MODE.MULT", 1, null, function () { return [END, 1]; }];
  function figs(v: Loose) { var g = (H.fDays(v) || some(v)).g, i, j; for (i = 0; i < g.length; i++) for (j = 0; j < g[i].length; j++) { if (isE(g[i][j])) return g[i][j]; if (typeof g[i][j] !== "number") return null; } return g; }      // figures alone, else null
  L.MMULT = [2, 2, function (A: Loose[]) {
    var a = figs(A[0]), b = figs(A[1]), g: Loose[] = [], i, j, k, l; if (isE(A[0])) return A[0]; if (isE(A[1])) return A[1]; if (isE(a)) return a; if (isE(b)) return b; if (!a || !b || a[0].length !== b.length) return fE("#VALUE!"); room(a.length, b[0].length); H.looked(a.length * b.length * b[0].length);
    for (i = 0; i < a.length; i++) for (g.push([]), j = 0; j < b[0].length; j++) { for (l = [], k = 0; k < b.length; k++) l.push(a[i][k] * b[k][j]); g[i].push(H.fSum(l)); } return { g: g };
  }, "raw", null, 1, null, function (A: Loose[], of: Loose) { return [of(A[0])[0], A[1] ? of(A[1])[1] : 1]; }];
  // the straight line (one x or several) that lies nearest the figures: y = m1 x1 + m2 x2 + ... + b, by the orthogonal way (each column of x less what the ones before it say), so that nearly equal columns
  // do not spoil it; a column that says nothing new has the factor 0
  function fit(y: Loose, X: Loose, withB: Loose) {      // y a line, X a list of columns -> { m: a factor a column, b, se: their errors, seb, r2, sey, f, df, reg, rest }
    var n = y.length, p = X.length, my = withB ? y.reduce(function (a: Loose, b: Loose) { return a + b; }, 0) / n : 0, mx = X.map(function (x: Loose) { return withB ? x.reduce(function (a: Loose, b: Loose) { return a + b; }, 0) / n : 0; }), Q = [], R: Loose = [], i, j: Loose, k, d: Loose, z, rest = y.map(function (v: Loose) { return v - my; }), tot = rest.reduce(function (a: Loose, v: Loose) { return a + v * v; }, 0), c = [], used: Loose[] = [], m = [], reg, sq, I: Loose;
    for (j = 0; j < p; j++) {
      z = X[j].map(function (v: Loose) { return v - mx[j]; }); sq = z.reduce(function (a: Loose, v: Loose) { return a + v * v; }, 0); R[j] = []; for (var turn = 0; turn < 2; turn++) for (i = 0; i < j; i++) { if (!used[i]) { R[j][i] = 0; continue; } for (d = 0, k = 0; k < n; k++) d += Q[i][k] * z[k]; R[j][i] = (turn ? R[j][i] : 0) + d; for (k = 0; k < n; k++) z[k] -= d * Q[i][k]; }
      d = Math.sqrt(z.reduce(function (a: Loose, v: Loose) { return a + v * v; }, 0)); used[j] = d > 1e-10 * Math.sqrt(sq) && d > 0; R[j][j] = d; Q[j] = used[j] ? z.map(function (v: Loose) { return v / d; }) : z; c[j] = 0; if (used[j]) { for (k = 0; k < n; k++) c[j] += Q[j][k] * rest[k]; for (k = 0; k < n; k++) rest[k] -= c[j] * Q[j][k]; }
    }
    for (j = p - 1; j >= 0; j--) { if (!used[j]) { m[j] = 0; continue; } d = c[j]; for (k = j + 1; k < p; k++) if (used[k]) d -= R[k][j] * m[k]; m[j] = d / R[j][j]; }
    I = X.map(function (x: Loose, j: Loose) { var u = []; if (!used[j]) return null; for (i = 0; i < p; i++) { if (!used[i]) { u[i] = 0; continue; } d = i === j ? 1 : 0; for (k = 0; k < i; k++) if (used[k]) d -= R[i][k] * u[k]; u[i] = d / R[i][i]; } return u; });      // the lines of R's inverse, turned
    var S = function (a: Loose, b: Loose) { var s = 0, q; for (q = 0; q < p; q++) if (used[q]) s += inv(a, q) * inv(b, q); return s; }, inv = function (a: Loose, q: Loose) { return q < a ? 0 : I[a] ? invAt(a, q) : 0; }, cols: Loose[] = [], invAt = function (a: Loose, q: Loose) { if (!cols[q]) { cols[q] = []; for (var h = q; h >= 0; h--) { if (!used[h]) { cols[q][h] = 0; continue; } var e = h === q ? 1 : 0; for (var g = h + 1; g <= q; g++) if (used[g]) e -= R[g][h] * cols[q][g]; cols[q][h] = e / R[h][h]; } } return cols[q][a]; };
    var nused = used.filter(Boolean).length, left = rest.reduce(function (a: Loose, v: Loose) { return a + v * v; }, 0), df = n - nused - (withB ? 1 : 0), s2: Loose, vb = 0; if (left < 1e-28 * tot) left = 0; reg = tot - left; s2 = df > 0 ? left / df : 0;
    if (withB) { vb = 1 / n; for (i = 0; i < p; i++) for (j = 0; j < p; j++) if (used[i] && used[j]) vb += mx[i] * mx[j] * S(i, j); }
    return { m: m, b: withB ? my - m.reduce(function (a: Loose, v: Loose, i: Loose) { return a + v * mx[i]; }, 0) : 0, se: m.map(function (v: Loose, i: Loose) { return used[i] ? Math.sqrt(s2 * S(i, i)) : 0; }), seb: withB ? Math.sqrt(s2 * vb) : null, r2: tot ? reg / tot : 1, sey: Math.sqrt(s2), f: nused && left ? reg / nused / s2 : null, df: df, reg: reg, rest: left };
  }
  // the parts of LINEST, TREND and GROWTH: the known y as a line, the known x as columns of it (none: 1, 2, 3 ...)
  function known(Y: Loose, X: Loose, grow: Loose) {
    var y = figs(Y), x = X === null || X === undefined ? null : figs(X), down, l, c, i; if (isE(Y)) return Y; if (isE(X)) return X; if (isE(y)) return y; if (isE(x)) return x; if (!y || (X !== null && X !== undefined && !x)) return fE("#VALUE!"); down = y[0].length === 1 || y.length > 1; l = flat({ g: y }).map(function (v: Loose) { return v[0]; });
    if (grow && l.some(function (v: Loose) { return v <= 0; })) return fE("#NUM!"); if (grow) l = l.map(Math.log);
    if (!x) c = [run(l.length).map(function (i: Loose) { return i + 1; })]; else if (x.length === y.length && x[0].length === y[0].length) c = [flat({ g: x }).map(function (v: Loose) { return v[0]; })];
    else if (y[0].length === 1 && x.length === l.length) c = x[0].map(function (v: Loose, j: Loose) { return x.map(function (r: Loose) { return r[j]; }); }); else if (y.length === 1 && x[0].length === l.length) { c = x.map(function (r: Loose) { return r.slice(); }); down = false; } else return fE("#REF!");
    for (i = 0; i < c.length; i++) if (c[i].length !== l.length) return fE("#REF!"); return { y: l, X: c, down: y[0].length === 1, like: y, single: !x || (x.length === y.length && x[0].length === y[0].length) };
  }
  function trend(grow: Loose) {
    return function (A: Loose[], ev: Work, T: Loose) { var v = trend1(grow, A); return isR(v) && !grow ? alike(v.g, T.dayIn(some(A[0]))) : v; };
  }
  function trend1(grow: Loose, A: Loose[]) {
    var q = known(A[0], given(A, 1) ? A[1] : null, grow), withB = yes(A, 3, true), F: Loose, nx: Loose, g, one: Loose; if (isE(q)) return q; if (isE(withB)) return withB; F = fit(q.y, q.X, withB); one = function (l: Loose) { var v = F.b, i; for (i = 0; i < l.length; i++) v += F.m[i] * l[i]; return grow ? Math.exp(v) : v; };
    if (!given(A, 2)) { nx = given(A, 1) ? figs(A[1]) : null; if (!nx) return { g: q.like.map(function (r: Loose, i: Loose) { return r.map(function (v: Loose, j: Loose) { return one([i * r.length + j + 1]); }); }) }; } else { nx = figs(A[2]); if (isE(A[2])) return A[2]; if (isE(nx)) return nx; if (!nx) return fE("#VALUE!"); }
    if (q.X.length === 1 && q.single) return { g: nx.map(function (r: Loose) { return r.map(function (v: Loose) { return one([v]); }); }) };
    if (q.down) { if (nx[0].length !== q.X.length) return fE("#REF!"); return { g: nx.map(function (r: Loose) { return [one(r)]; }) }; } if (nx.length !== q.X.length) return fE("#REF!"); g = [nx[0].map(function (v: Loose, j: Loose) { return one(nx.map(function (r: Loose) { return r[j]; })); })]; return { g: g };
  }
  function widest(A: Loose[], of: Loose) { return A.slice(0, 3).reduce(function (s: Loose, x: Loose) { var a = of(x); return [Math.max(s[0], a[0]), Math.max(s[1], a[1])]; }, [1, 1]); }
  L.TREND = [1, 4, trend(false), "raw", null, 1, null, widest]; L.GROWTH = [1, 4, trend(true), "raw", null, 1, null, widest];
  L.LINEST = [1, 4, function (A: Loose[]) {
    var q = known(A[0], given(A, 1) ? A[1] : null, false), withB: Loose = yes(A, 2, true), more = yes(A, 3, false), F: Loose, w: Loose, g: Loose[], na = fE("#N/A"), pad = function (l: Loose) { while (l.length < w) l.push(na); return l; }; if (isE(q)) return q; if (isE(withB)) return withB; if (isE(more)) return more;
    F = fit(q.y, q.X, withB); w = F.m.length + 1; g = [F.m.slice().reverse().concat(F.b)]; if (!more) return { g: g }; g.push(F.se.slice().reverse().concat(withB ? F.seb : na), pad([F.r2, F.sey]), pad([F.f === null ? fE("#NUM!") : F.f, F.df]), pad([F.reg, F.rest])); return { g: g };
  }, "raw", null, 1, null, function (A: Loose[], of: Loose) { var a = A[1] ? of(A[1]) : [1, 1]; return [A[3] ? 5 : 1, Math.min(END, Math.max(a[0] >= END ? 1 : a[0], a[1]) + 1)]; }];
  // ---- what takes a function: one made by LAMBDA, or one named alone (SUM). `T.call(f, values, want, ways)` works it out; `want` the formula's own tree, for which it is noted how a day it answers is written
  function lone(v: Loose) { v = H.fLone(v); return isR(v) ? fE("#CALC!", ["nested"]) : v; }      // one value a cell: several of them in one cell are no answer
  function noFn(f: Loose) { return f && f.lam ? null : isE(f) ? f : fE("#VALUE!", ["nofn"]); }
  // f asked again and again: [what it answers, like which the day it answers is written]. Asked for the day only where one can come of it: of words, of days, of cells, or where the first answer was one
  function asker(T: Table, f: Loose) {
    var on: Loose = null; return function (V: Loose, W: Loose) { var q: Loose = on === null || on || (W && W.some(Boolean)) || V.some(function (v: Loose) { return typeof v === "string" || isR(v); }) ? { w: false } : null, v = T.call(f, V, q, W); if (on === null) on = !!q.w; return [v, (typeof v === "number" || isR(v)) && !!q && q.w]; };
  }
  function told(T: Table, x: Loose, g: Loose, W: Loose) { var on = W.some(function (l: Loose) { return l.some(Boolean); }); T.said(x, W[0][0]); return { g: g, wd: on ? function (i: Loose, j: Loose) { return W[i][j]; } : function () { return false; } }; }
  L.MAP = [2, 99, function (A: Loose[], ev: Work, T: Table, x: Loose) {
    var f = A[A.length - 1], V = A.slice(0, -1), e = noFn(f) || bad(V), n = 1, m = 1, g: Loose[] = [], W: Loose[] = [], D, i: Loose, j: Loose, y: Loose, ask; if (e) return e; ask = asker(T, f); V = V.map(some); D = V.map(function (v: Loose) { return T.days(v); }); V.forEach(function (v: Loose) { n = Math.max(n, high(v)); m = Math.max(m, wide(v)); }); room(n, m);
    for (i = 0; i < n; i++) for (g.push([]), W.push([]), j = 0; j < m; j++) { y = V.some(function (v: Loose) { return i >= high(v) || j >= wide(v); }) ? [fE("#N/A")] : ask(V.map(function (v: Loose) { return v.g[i][j]; }), D.map(function (d: Loose) { return d ? d(i, j) : false; })); g[i].push(lone(y[0])); W[i].push(y[1]); } return told(T, x, g, W);
  }, "raw", XL + "MAP", 1];
  // the values gone through one by one, what was made so far handed on; with no value to begin with the first of them is it (`all`: every step is an answer)
  function through(all: Loose) {
    return function (A: Loose[], ev: Work, T: Table, x: Loose) {
      var f = A[2], v: Loose = some(A[1]), bare = !given(A, 0), so: Loose = A[0], w: Loose = so === null || so === undefined ? false : T.like(x.args[0]), g: Loose[] = [], W: Loose[] = [], i, j, y, ask, D = T.days(v), e = noFn(f) || (isE(A[1]) ? A[1] : null); if (e) return e; ask = asker(T, f); room(high(v), wide(v));
      for (i = 0; i < high(v); i++) for (g.push([]), W.push([]), j = 0; j < wide(v); j++) { if (bare && !i && !j) { so = v.g[0][0]; w = !!D && D(0, 0); } else { y = ask([so === undefined ? null : so, v.g[i][j]], [w, D ? D(i, j) : false]); if (y[0] !== so) w = y[1]; so = y[0]; } if (all) { so = lone(so); g[i].push(so); W[i].push(w); } }
      if (all) return told(T, x, g, W); T.said(x, w); return so;
    };
  }
  L.REDUCE = [3, 3, through(false), "raw", XL + "REDUCE", 1]; L.SCAN = [3, 3, through(true), "raw", XL + "SCAN", 1];
  function by(rows: Loose) {      // one answer a row (a column), its cells handed over together
    return function (A: Loose[], ev: Work, T: Table, x: Loose) {
      var v = some(A[0]), f = A[1], e = noFn(f) || (isE(A[0]) ? A[0] : null), n = high(v), m = wide(v), l, w, ask: Loose; if (e) return e; ask = asker(T, f); H.looked(n * m);
      l = run(rows ? n : m).map(function (i: Loose) { return ask([rows ? H.fPartOf(v, i, i, 0, m - 1) : H.fPartOf(v, 0, n - 1, i, i)]); }); w = l.map(function (y: Loose) { return y[1]; }); l = l.map(function (y: Loose) { return lone(y[0]); }); return rows ? told(T, x, l.map(function (y: Loose) { return [y]; }), w.map(function (y: Loose) { return [y]; })) : told(T, x, [l], [w]);
    };
  }
  L.BYROW = [2, 2, by(true), "raw", XL + "BYROW", 1]; L.BYCOL = [2, 2, by(false), "raw", XL + "BYCOL", 1];
  L.MAKEARRAY = [3, 3, function (A: Loose[], ev: Work, T: Table, x: Loose) {
    var n = whole(A, 0, 1), m = whole(A, 1, 1), f = A[2], e = bad([n, m]) || noFn(f), g: Loose[] = [], W: Loose[] = [], i, j, y: Loose, ask: Loose; if (e) return e; if (n < 1 || m < 1) return fE("#VALUE!"); ask = asker(T, f); room(n, m);
    for (i = 0; i < n; i++) for (g.push([]), W.push([]), j = 0; j < m; j++) { y = ask([i + 1, j + 1]); g[i].push(lone(y[0])); W[i].push(y[1]); } return told(T, x, g, W);
  }, "raw", XL + "MAKEARRAY", 1, null, function (A: Loose[], of: Loose, lit: Loose) { return [lit(A[0], 1), lit(A[1], 1)]; }];
  L.LET = [3, 255, function () { return fE("#VALUE!"); }, "lazy", XL + "LET"]; L.LAMBDA = [2, 255, function () { return fE("#VALUE!"); }, "lazy", XL + "LAMBDA"];      // (worked out by the engine: `let1`, `lam1`)
  L.ISOMITTED = [1, 1, function (A: Tree[]) { return A[0].om === 1; }, "lazy", XL + "ISOMITTED"];

  // ---- a list grouped by its columns, and by columns across as well
  L.PERCENTOF = [2, 2, function (A: Loose[]) { var a = H.fNums([A[0]]), b = H.fNums([A[1]]); if (isE(a)) return a; if (isE(b)) return b; b = H.fSum(b); return b ? H.fSum(a) / b : fE("#DIV/0!"); }, "raw", XL + "PERCENTOF", 1];
  // the rows `ix` of a list in groups by its columns, one level a column: { at: a row it is of, rows, kids }
  function levels(v: Loose, ix: Loose) {
    var top = { at: -1, rows: ix, kids: [], deep: 0 }, m = v ? wide(v) : 0; (function cut(q: Loose, c: Loose) { if (c >= m) return; var M = new Map(); q.rows.forEach(function (i: Loose) { var k = kin(v.g[i][c]), x = M.get(k); if (!x) { M.set(k, x = { at: i, rows: [], kids: [], up: q, deep: c + 1 }); q.kids.push(x); } x.rows.push(i); }); q.kids.forEach(function (x: Loose) { cut(x, c + 1); }); })(top, 0); return top;
  }
  // the groups of each level in order: `by` the columns to order by, from 1 (below 0: the other way round), the list's own first, then the figures (`fig(q, i)` the i-th of a group)
  function ordered(q: Loose, v: Loose, by: Loose, fig: Loose) {
    if (!q.kids.length) return; var c = q.deep, m = wide(v), K = by.map(function (b: Loose) { var a = Math.abs(b) - 1; return a === c ? { k: q.kids.map(function (x: Loose) { return key(v.g[x.at][c]); }), down: b < 0 } : a >= m ? { k: q.kids.map(function (x: Loose) { return key(fig(x, a - m)); }), down: b < 0 } : null; }).filter(Boolean);
    if (!by.some(function (b: Loose) { return Math.abs(b) - 1 === c; })) K.push({ k: q.kids.map(function (x: Loose) { return key(v.g[x.at][c]); }), down: false }); q.kids = inOrder(q.kids.length, K).map(function (i: Loose) { return q.kids[i]; }); q.kids.forEach(function (x: Loose) { ordered(x, v, by, fig); });
  }
  // the lines of a side: every group of the last level, with the totals of `deep` (0 none, 1 all of it, 2 its first level too ...; below 0: over what they add up)
  function linesOf(top: Loose, m: Loose, deep: Loose) {
    var out = [], subs = Math.abs(deep) - 1; (function go(q: Loose) { var t = q.deep && q.deep < m && q.deep <= subs ? { q: q, sub: 1 } : q.deep === 0 && deep && m ? { q: q, all: 1 } : null; if (q.deep === m) { out.push({ q: q }); return; } if (t && deep < 0) out.push(t); q.kids.forEach(go); if (t && deep > 0) out.push(t); })(top); return out;
  }
  function depth(A: Loose[], i: Loose, m: Loose) { var d = whole(A, i, null); if (isE(d)) return d; if (d === null) return m > 1 ? 2 : 1; return Math.abs(d) > Math.max(1, m) ? fE("#VALUE!", ["depth", m]) : d; }
  function orders(A: Loose[], i: Loose, most: Loose) { if (!given(A, i)) return []; var l = line(some(A[i])), e; if (!l) return fE("#VALUE!"); l = l.map(fInt); e = bad(l); if (e) return e; return l.some(function (b: Loose) { return !b || Math.abs(b) > most; }) ? fE("#VALUE!", ["order", most]) : l; }
  // what GROUPBY and PIVOTBY are given: the lists, whether their first row is headings, the rows that count, the functions
  function asked(A: Loose[], rows: Loose, cols: Loose, vals: Loose, f: Loose, hd: Loose, filt: Loose) {
    var R = given(A, rows) ? some(A[rows]) : null, C = cols >= 0 && given(A, cols) ? some(A[cols]) : null, V = some(A[vals]), F = some(A[f]), e = bad([A[rows], cols >= 0 ? A[cols] : null, A[vals]]), n = high(V), h = whole(A, hd, null), head, l, w = null, ix = []; if (e) return e; if (isE(h)) return h; if (h !== null && (h < 0 || h > 3)) return fE("#VALUE!");
    if ((!R && !C) || (R && high(R) !== n) || (C && high(C) !== n)) return fE("#VALUE!", ["longs"]); if (high(F) > 1) return fE("#VALUE!", ["beside"]); l = F.g[0]; for (e = 0; e < l.length; e++) if (noFn(l[e])) return noFn(l[e]);
    head = h === 1 || h === 3 || (h === null && n > 1 && typeof V.g[0][0] === "string" && H.fWhen(V.g[0][0]) === null && (typeof V.g[1][0] === "number" || H.fWhen(V.g[1][0]) !== null)); if (given(A, filt)) { w = line(some(A[filt])); if (!w || (w.length !== n && w.length !== n - (head ? 1 : 0))) return fE("#VALUE!", ["longs"]); }
    for (e = head ? 1 : 0; e < n; e++) { if (w) { l = fBool(w[w.length === n ? e : e - 1]); if (isE(l)) return l; if (!l) continue; } ix.push(e); } if (!ix.length) return none(); H.looked(n * (wide(V) + (R ? wide(R) : 0) + (C ? wide(C) : 0)));
    return { R: R, C: C, V: V, F: F.g[0], n: n, h: h, head: head, ix: ix, show: h === 2 || h === 3 || (h === null && head && ((R && wide(R) > 1) || (C && wide(C) > 1))) };
  }
  function named(f: Loose) { return f.lam.nat || "CUSTOM"; }
  // one figure, [it, like which it is written where it is a day]: function `k` over column `c` of the values of these rows, against those of `all` where it takes a second part
  function figure(T: Table, Q: Loose, k: Loose, c: Loose, rows: Loose, all: Loose) {
    var f = Q.F[k], D = T.days(Q.V), col = function (l: Loose) { return { g: l.map(function (i: Loose) { return [Q.V.g[i][c]]; }), wd: function (i: Loose) { return !!D && D(l[i], c); } }; }, q = { w: false }, v = lone(T.call(f, f.lam.nat === "PERCENTOF" || (f.lam.ps && f.lam.ps.length === 2) ? [col(rows), col(all)] : [col(rows)], q)); return [v, typeof v === "number" && !!v && q.w];
  }
  function label(v: Loose, q: Loose, c: Loose) { return c < q.deep ? v.g[q.at][c] : ""; }
  L.GROUPBY = [3, 8, function (A: Loose[], ev: Work, T: Table) {
    var Q = asked(A, 0, -1, 1, 2, 3, 6), m: Loose, k: Loose, w: Loose, d: Loose, b, top, g = [], from: Loose[] = [], of: Loose[] = [], D: Loose, flat1 = whole(A, 7, 0), figs1: Loose, fig: Loose, L1; if (isE(Q)) return Q; if (!Q.R) return fE("#VALUE!"); m = wide(Q.R); w = wide(Q.V); k = Q.F.length; d = depth(A, 4, flat1 === 1 ? 1 : m); b = orders(A, 5, m + w * k); if (isE(flat1)) return flat1; if (isE(d)) return d; if (isE(b)) return b; if (flat1 !== 0 && flat1 !== 1) return fE("#VALUE!");
    figs1 = function (q: Loose, i: Loose) { var memo = q.f || (q.f = []); if (memo[i] === undefined) memo[i] = figure(T, Q, i % k, Math.floor(i / k), q.rows, Q.ix); return memo[i]; }; fig = function (q: Loose, i: Loose) { return figs1(q, i)[0]; }; top = levels(Q.R, Q.ix); ordered(top, Q.R, b, fig); L1 = linesOf(top, m, d);
    if (flat1 === 1) {      // as a table: every column orders all the rows, whatever stands before it
      var tot = L1.filter(function (x: Loose) { return x.all; }), rest = L1.filter(function (x: Loose) { return !x.all; }), O = (b.length ? b : run(m).map(function (i: Loose) { return i + 1; })).map(function (y: Loose) { var a = Math.abs(y) - 1; return { k: rest.map(function (x: Loose) { return key(a < m ? Q.R.g[x.q.at][a] : fig(x.q, a - m)); }), down: y < 0 }; }); rest = inOrder(rest.length, O).map(function (i: Loose) { return rest[i]; }); L1 = d < 0 ? tot.concat(rest) : rest.concat(tot);
    }
    if (Q.show) { g.push(run(m + w * k).map(function (c: Loose) { return c < m ? (Q.head ? Q.R.g[0][c] : "Row Field " + (c + 1)) : Q.head ? Q.V.g[0][Math.floor((c - m) / k)] : "Value " + (Math.floor((c - m) / k) + 1); })); from.push(null); }
    if (k > 1) { g.push(run(m + w * k).map(function (c: Loose) { return c < m ? "" : named(Q.F[(c - m) % k]); })); from.push(null); }
    L1.forEach(function (x: Loose) { g.push(run(m + w * k).map(function (c: Loose) { return c >= m ? fig(x.q, c - m) : x.all ? (c ? "" : Math.abs(d) > 1 ? "Grand Total" : "Total") : label(Q.R, x.q, c); })); from.push(x.all ? null : x.q); of[g.length - 1] = x.q; }); room(g.length, m + w * k); D = T.days(Q.R);
    return { g: g, wd: function (i: Loose, j: Loose) { if (j >= m) return !!of[i] && figs1(of[i], j - m)[1]; var q = from[i]; return !!D && !!q && j < q.deep && j < m && D(q.at, j); } };
  }, "raw", XL + "GROUPBY", 1];
  L.PIVOTBY = [4, 11, function (A: Loose[], ev: Work, T: Table) {
    var Q = asked(A, 0, 1, 2, 3, 4, 9), m: Loose, h: Loose, w: Loose, k: Loose, rd: Loose, cd: Loose, rb, cb, rel = whole(A, 10, 0), RT, CT, RL, CL: Loose, g = [], from: Loose[] = [], W: Loose[] = [], many: Loose, Dr: Loose, Dc: Loose, figs1: Loose, fig, i: Loose; if (isE(Q)) return Q; if (isE(rel)) return rel; if (rel < 0 || rel > 4) return fE("#VALUE!"); m = Q.R ? wide(Q.R) : 0; h = Q.C ? wide(Q.C) : 0; w = wide(Q.V); k = Q.F.length;
    rd = depth(A, 5, m); rb = orders(A, 6, m + w * k); cd = depth(A, 7, h); cb = orders(A, 8, h + w * k); i = bad([rd, rb, cd, cb]); if (i) return i; RT = levels(Q.R, Q.ix); CT = levels(Q.C, Q.ix);
    figs1 = function (q: Loose, i: Loose) { var memo = q.f || (q.f = []); if (memo[i] === undefined) memo[i] = figure(T, Q, i % k, Math.floor(i / k), q.rows, Q.ix); return memo[i]; }; fig = function (q: Loose, i: Loose) { return figs1(q, i)[0]; }; if (Q.R) ordered(RT, Q.R, rb, fig); if (Q.C) ordered(CT, Q.C, cb, fig); RL = linesOf(RT, m, m ? rd : 1); CL = linesOf(CT, h, h ? cd : 1); many = w * k > 1 || !h; room(RL.length + h + 2, CL.length * w * k + m);
    CL.forEach(function (x: Loose) { x.set = new Set(x.q.rows); if (x.q.up) x.up = new Set(x.q.up.rows); });
    var corner = function (c: Loose, last: Loose) { return last && Q.show && Q.R ? (Q.head ? Q.R.g[0][c] : "Row Field " + (c + 1)) : ""; }, side = m || 1, over = CL.length * w * k;
    for (i = 0; i < h; i++) { g.push(run(side + over).map(function (c: Loose) { if (c < side) return corner(c, i === h - 1 && !many); var x = CL[Math.floor((c - side) / (w * k))]; return x.all ? (i ? "" : Math.abs(cd) > 1 ? "Grand Total" : "Total") : label(Q.C, x.q, i); })); from.push({ head: i }); }
    if (many) { g.push(run(side + over).map(function (c: Loose) { if (c < side) return corner(c, true); var y = (c - side) % (w * k), v = Math.floor(y / k); return k > 1 && w === 1 ? named(Q.F[y % k]) : (Q.head ? String(Q.V.g[0][v]) : "Value " + (v + 1)) + (k > 1 ? " " + named(Q.F[y % k]) : ""); })); from.push(null); }
    RL.forEach(function (r: Loose) {
      var l = run(side).map(function (c: Loose) { return !m ? "Total" : r.all ? (c ? "" : Math.abs(rd) > 1 ? "Grand Total" : "Total") : label(Q.R, r.q, c); });
      CL.forEach(function (x: Loose) { var rows = r.q.rows.filter(function (i: Loose) { return x.set.has(i); }), all = rel === 1 ? r.q.rows : rel === 2 ? Q.ix : rel === 3 ? (x.up ? r.q.rows.filter(function (i: Loose) { return x.up.has(i); }) : r.q.rows) : rel === 4 ? (r.q.up ? r.q.up.rows : r.q.rows).filter(function (i: Loose) { return x.set.has(i); }) : x.q.rows; for (var y = 0, z; y < w * k; y++) { z = rows.length ? figure(T, Q, y % k, Math.floor(y / k), rows, all) : [""]; if (z[1]) (W[g.length] || (W[g.length] = []))[l.length] = z[1]; l.push(z[0]); } }); g.push(l); from.push(r.all || !m ? null : r.q);
    });
    Dr = Q.R ? T.days(Q.R) : null; Dc = Q.C ? T.days(Q.C) : null; return { g: g, wd: function (i: Loose, j: Loose) { var q = from[i], x; if (j >= side && !(q && q.head !== undefined)) return !!W[i] && W[i][j]; if (!q) return false; if (q.head !== undefined) { if (j < side || !Dc) return false; x = CL[Math.floor((j - side) / (w * k))]; return !x.all && q.head < x.q.deep && Dc(x.q.at, q.head); } return !!Dr && j < q.deep && j < m && Dr(q.at, j); } };
  }, "raw", XL + "PIVOTBY", 1];
  return L;
}
