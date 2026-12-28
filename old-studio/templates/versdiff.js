// What was changed from one version of a data source to the next (PORTAL.versdiff; step VS1b, the point F290; the owner on Earlier versions, 24 December 2026: "How does the user know what was
// changed?"). Pure rules: two kept records in, values out; no page, no store, no clock. The rows are told apart by the one rule a Save is told by (PORTAL.versions.match, rowKey, changed), so the marks
// and the words of the list never say two things. The list (templates/verslist.js) shows them, the one sheet draws them (`notes` of templates/gridsheet.js). Read with PORTAL.versions.
//
//   compare(was, now, slices) -> a promise of a difference; `slices(n, size, step(from, to))` works through many rows a run at a time, the page keeping its turn between them (a promise)
//     { counts: { cells, sorted, moved, in: { rows, cols }, out: { rows, cols } }, looks: [look], steps: [step], row(r), col(key), before(r, key) }
//     A place is a row of the sheet as it now stands (0 its first) and a column's key as the sheet's face names it (PORTAL.sheetface `key`).
//     row(r)          { in: 1 it is new, moved: the row it stood in, cells: { key: 1 }, look: { key: [look, ...] }, out: [rows deleted right above it], end: 1 they stood under it } or null
//     col(key)        { in: 1, out: [names deleted at its left], end: 1 they stood at its right, was: how it was worked out before } or null
//     before(r, key)  what stood in a changed cell, as it was typed ("" for nothing), a formula with its result
//     step            { k: "cell" | "in" | "out" | "moved" | "colin" | "colout" | "calc" | "look", r, key, n (rows that go together), look }: what Next change goes through, from the top, the looks last
//   looks(was, now, M?, rows?) -> [look]: what the look differs in, { names: ["Bold", ...], off: it was taken off, cols: [key], boxes: [{ r0, r1, c0, c1 }] in the sheet as it is laid, rows: [r], where: in short }
//   told(l, more)     a kept line's looks ([[names, off, where], ...]) in words, as pieces (a piece of the person's own: { own });   says(d, step), sums(d)   a step, and all of it, as pieces
PORTAL.versdiff = (function () {
  "use strict";
  var P = PORTAL, V = P.versions, NAMES = { b: "Bold", i: "Italic", u: "Underline", s: "Strikethrough", font: "Font", pt: "Text size", fw: "Weight", c: "Text colour", hl: "Highlight", "case": "Case", al: "Align", an: "Align", lh: "Line height", fill: "Fill colour", fill2: "Fill colour", ga: "Fill colour", dir: "Direction", list: "Bullets", wrap: "Wrap", ind: "Indent" };
  var TABLE = { total: "Total row", head: "Header row", band: "Banded rows", bcol: "Banded columns", fcol: "First column", lcol: "Last column", st: "Table style", cv: "Colour by value", fl: "Filters", dv: "In cells", gb: "Groups", og: "Groups", fzr: "Freeze", fzc: "Freeze" }, QUIET = { hc: 1, hr: 1, fr: 1, ln: 1 };
  function low(t) { return String(t == null ? "" : t).replace(/\s+/g, " ").trim().toLowerCase(); }
  function list(v) { return Array.isArray(v) ? v : []; }
  function js(v) { return v && typeof v === "object" && !Array.isArray(v) ? "{" + Object.keys(v).sort().map(function (k) { return k + ":" + js(v[k]); }).join() + "}" : JSON.stringify(v === undefined ? null : v); }
  function none(v) { return v == null || v === 0 || v === "" || v === false || v === "none" || (typeof v === "object" && !Object.keys(v).length); }
  function own(c) { return P.sources.ownKey(c); }
  // a record as its sheet: its rows of words with their places, its columns by key, what they wear
  function frame(d) {
    var S = P.sources, k = d.sheet && typeof d.sheet === "object" ? d.sheet : {}, T = Array.isArray(d.typed) && d.typed.length ? d.typed : null, L = d.labels || {}, by = {}, had = {}, f = { d: d, k: k, T: T, n: T ? T.length : S.rowsOf(d) + 1, h: T ? S.headAt(d) : 0, look: d.look || {} };
    f.at = T ? S.rowsAt(d) : null; f.head = T ? list(T[f.h]).map(String) : d.cols.map(function (c) { return String(L[c] == null ? c : L[c]); });
    d.cols.forEach(function (c) { by[low(L[c] == null ? c : L[c]).slice(0, 60)] = c; }); f.file = T ? S.labelled(f.head).map(function (t, i) { var c = by[low(t)]; if (c === undefined || had[c]) return "#" + i; had[c] = 1; return c; }) : d.cols.slice();
    f.keys = f.file.concat(list(d.calc).map(own)); f.place = {}; f.file.forEach(function (c, i) { f.place[c] = i; }); f.row = function (i) { return f.at ? f.at[i] : i; };
    f.order = (S.look.clean({ order: f.look.order }, f.keys).order || f.keys).slice(); f.shown = {}; f.order.forEach(function (c, i) { f.shown[c] = i; });
    var R = S.renamed(d).labels || {}; f.name = function (c) { var i = f.place[c], q; if (R[c] != null && d.cols.indexOf(c) >= 0) return String(R[c]); q = list(d.calc).filter(function (x) { return own(x) === c; })[0]; return q ? String(q.name) : (i === undefined ? "" : String(f.head[i] || "").trim()) || "Column " + ((i || 0) + 1); };
    f.words = function (a, b) { return T ? T.slice(a, b) : S.cells(d, { from: Math.max(0, a - 1), to: b - 1, head: a === 0 }); };
    f.over = S.laidOver(k); f.fills = !!list(k.ov).length;      // (step FN2) the cells an answer lies over hold nothing typed
    f.fm = {}; list(k.fm).forEach(function (x) { (f.fm[x[0]] = f.fm[x[0]] || {})[x[1]] = x[2]; }); f.rows = Math.max(+k.n || 0, f.n ? f.row(f.n - 1) + 1 : 0); f.total = !!(k.tb && k.tb.total) || !!(f.look.tb && f.look.tb.total);
    return f;
  }
  // the rows of `B` those of `A` stand in now; an empty row, which is no row of words, by the one over it
  function rowsTo(A, B, from) {
    var to = {}; from.forEach(function (i, j) { if (i >= 0) to[A.row(i)] = B.row(j); }); to[A.row(A.h)] = B.row(B.h);
    return function (r) { if (to[r] !== undefined) return to[r]; if (A.total && B.total && r === A.rows - 1) return B.rows - 1; for (var q = r - 1, n = 1; q >= 0 && n < 200; q--, n++) if (to[q] !== undefined) { r = to[q] + n; return r < B.rows ? r : -1; } return -1; };
  }
  // ---- the look
  function worn(f) {      // what whole columns wear, and the cells that say otherwise, by their places
    var o = { W: {}, C: new Map(), runs: {} }, l = f.look, put = function (r, c, k, v) { var id = r + "|" + f.file[c], x; if (f.file[c] === undefined) return; x = o.C.get(id); if (!x) o.C.set(id, x = { r: r, c: f.file[c] }); x[k] = v; };
    list(f.k.wr).forEach(function (q) { if (f.file[q[0]] !== undefined) o.W[f.file[q[0]]] = Object.assign({}, q[1]); }); ["f", "nf", "bd", "runs"].forEach(function (k) { list(f.k[k]).forEach(function (q) { put(q[0], q[1], k, q[2]); }); });
    Object.keys(l.wear || {}).forEach(function (c) { var nf = (o.W[c] || {}).nf, w = o.W[c] = Object.assign({}, l.wear[c]); if (nf && !w.nf) w.nf = nf; });
    [["top", 0], ["end", f.rows - 1]].forEach(function (q) { var at = l[q[0]] || {}; if (q[1] < 0) return; Object.keys(at).forEach(function (c) { var id = q[1] + "|" + c; o.C.set(id, Object.assign(o.C.get(id) || {}, { r: q[1], c: c, f: at[c].f || 0, nf: at[c].nf || (o.W[c] || {}).nf || 0, bd: at[c].bd || 0 })); }); });
    o.eff = function (r, c) { var w = o.W[c] || {}, x = o.C.get(r + "|" + c) || {}, y = {}; ["f", "nf", "bd", "runs"].forEach(function (k) { y[k] = x[k] !== undefined ? x[k] || null : w[k] || null; }); return y; }; return o;
  }
  // the names two looks differ in: { name: [whether it is off now, what it is now] }
  function apart(a, b) {
    var o = {}, x = a.f || {}, y = b.f || {}, put = function (n, p, q) { if (js(none(p) ? null : p) !== js(none(q) ? null : q)) o[n] = [none(q), js(q)]; };
    Object.keys(Object.assign({}, x, y)).forEach(function (k) { put(NAMES[k] || "Style", x[k], y[k]); }); put("Number format", a.nf, b.nf); put("Borders", a.bd, b.bd); put("Words in a cell", a.runs, b.runs); return o;
  }
  function boxes(cells) {      // [[r, c]] as few boxes: runs on a line, then lines of the same run under each other
    var L = [], up = {}, l = cells.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }), i, q, k, z = []; for (i = 0; i < l.length; i++) { q = L[L.length - 1]; if (q && q.r0 === l[i][0] && q.c1 === l[i][1] - 1) q.c1++; else L.push({ r0: l[i][0], r1: l[i][0], c0: l[i][1], c1: l[i][1] }); }
    L.forEach(function (b) { k = b.c0 + ":" + b.c1; q = up[k]; if (q && q.r1 === b.r0 - 1) q.r1 = b.r1; else { up[k] = b; z.push(b); } }); return z;
  }
  function span(b) { var A = P.formula.addr; return b.r0 === b.r1 && b.c0 === b.c1 ? A(b.r0, b.c0) : A(b.r0, b.c0) + ":" + A(b.r1, b.c1); }
  function short(l) { return l.slice(0, 3).join(", ") + (l.length > 3 ? "\u2026" : ""); }
  function looks(was, now, M, from) {
    if (!was || !now || !Array.isArray(was.cols) || !Array.isArray(now.cols)) return [];
    var S = P.sources, A = frame(was), B = frame(now), a = worn(A), b = worn(B), to, pair = {}, items = {}, by = {}, out = []; M = M || V.match(A.head, B.head);
    if (!from) { from = []; if (A.n === B.n) for (var i = 0; i < A.n; i++) from.push(i); } to = rowsTo(A, B, from); var back = {}; M.heads.forEach(function (q) { pair[A.file[q[0]]] = B.file[q[1]]; }); list(was.calc).forEach(function (c) { if (B.keys.indexOf(own(c)) >= 0) pair[own(c)] = own(c); }); Object.keys(pair).forEach(function (c) { back[pair[c]] = c; });
    var add = function (name, off, kind, v) { var k = (off ? 1 : 0) + name, x = items[k] = items[k] || { name: name, off: !!off, cols: [], cells: [], rows: [], more: [] }; if (kind) x[kind].push(v); };
    // whole columns, then the cells that differ in another way than their column does
    var C = {}; B.keys.forEach(function (c) { var o = back[c]; if (o === undefined) return; C[c] = apart(a.W[o] || {}, b.W[c] || {}); Object.keys(C[c]).forEach(function (n) { add(n, C[c][n][0], "cols", c); }); });
    var seen = new Set(), cell = function (r0, c0, r, c) { var id = r + "|" + c, d; if (seen.has(id)) return; seen.add(id); d = apart(a.eff(r0, c0), b.eff(r, c)); Object.keys(d).forEach(function (n) { if (C[c][n] && C[c][n][1] === d[n][1]) return; add(n, d[n][0], "cells", [r, B.shown[c]]); }); }, rowOf = new Map();
    a.C.forEach(function (x) { var r = to(x.r), c = pair[x.c]; rowOf.set(r, x.r); if (r >= 0 && c !== undefined) cell(x.r, x.c, r, c); }); if (b.C.size) { from.forEach(function (i, j) { if (i >= 0) rowOf.set(B.row(j), A.row(i)); }); rowOf.set(B.row(B.h), A.row(A.h)); if (A.total && B.total) rowOf.set(B.rows - 1, A.rows - 1); }
    b.C.forEach(function (x) { var r0 = rowOf.get(x.r), c0 = back[x.c]; if (r0 !== undefined && c0 !== undefined) cell(r0, c0, x.r, x.c); });
    // widths, heights, what is hidden, the order, what stays, merged cells
    var wide = function (f, c) { return (f.look.cw || {})[c] || (f.place[c] !== undefined && list(f.k.cw)[f.place[c]]) || 0; }, high = function (f) { var o = Object.assign({}, f.k.rh); if (list(f.look.high)[0]) o[0] = f.look.high[0]; return o; }, hid = function (f) { var o = {}; list(f.look.hide).forEach(function (c) { o[c] = 1; }); list(f.k.tb && f.k.tb.hc).forEach(function (c) { o[f.file[c]] = 1; }); return o; };
    var h0 = hid(A), h1 = hid(B), t0 = high(A), t1 = high(B), T1 = {}, s0 = {}, s1 = {}; B.keys.forEach(function (c) { var o = back[c]; if (o === undefined) return; if (Math.abs(wide(A, o) - wide(B, c)) > 0.005) add("Column width", false, "cols", c); if (!h0[o] !== !h1[c]) add(h1[c] ? "Hidden now" : "Shown again", false, "cols", c); });
    Object.keys(t0).forEach(function (r) { var q = to(+r); if (q >= 0) T1[q] = t0[r]; }); Object.keys(Object.assign({}, T1, t1)).forEach(function (r) { if ((T1[r] || 0) !== (t1[r] || 0)) add("Row height", false, "rows", +r); }); if ((A.look.rows || "") !== (B.look.rows || "") || (list(A.look.high)[1] || 0) !== (list(B.look.high)[1] || 0)) add("Row height", false);
    list(A.k.hr).forEach(function (r) { r = to(r); if (r >= 0) s0[r] = 1; }); list(B.k.hr).forEach(function (r) { s1[r] = 1; if (!s0[r]) add("Hidden now", false, "rows", r); }); Object.keys(s0).forEach(function (r) { if (!s1[r]) add("Shown again", false, "rows", +r); });
    var o0 = A.order.map(function (c) { return pair[c]; }).filter(function (c) { return c !== undefined; }), place = {}; o0.forEach(function (c, i) { place[c] = i; }); var o1 = B.order.filter(function (c) { return place[c] !== undefined; }), still = {}; V.inOrder(o1.map(function (c) { return place[c]; })).forEach(function (i) { still[i] = 1; }); o1.forEach(function (c, i) { if (!still[i]) add("Column moved", false, "cols", c); });
    if ((A.look.hold || 0) !== (B.look.hold || 0)) add("Freeze", !B.look.hold);
    var g = function (f, r) { return list(f.k.mg).map(function (q) { return [r ? r(q[0]) : q[0], f.file[q[1]], q[2], q[3]]; }); }, g0 = {}, g1 = {}; g(A, to).forEach(function (q) { if (q[0] >= 0 && pair[q[1]] !== undefined) { q[1] = pair[q[1]]; g0[q.join("|")] = q; } }); g(B).forEach(function (q) { g1[q.join("|")] = q; });
    [[g1, g0, false], [g0, g1, true]].forEach(function (x) { Object.keys(x[0]).forEach(function (k) { if (x[1][k]) return; var q = x[0][k], c = B.shown[q[1]], i, j; if (c === undefined) return; for (i = 0; i < Math.min(q[2], 50); i++) for (j = 0; j < Math.min(q[3], 50); j++) add("Merged cells", x[2], "cells", [q[0] + i, c + j]); }); });
    // the table's own values; those of a column by their column
    var tb = function (f) { var o = {}, x = f.k.tb || {}, y = f.look.tb || {}; Object.keys(x).forEach(function (k) { o[k] = ["cv", "fl", "dv"].indexOf(k) >= 0 ? list(x[k]).map(function (r) { return Object.assign({}, r, { c: f.file[r.c] }); }) : x[k]; }); return Object.assign(o, y); }, b0 = tb(A), b1 = tb(B);
    Object.keys(Object.assign({}, b0, b1)).forEach(function (k) {
      if (QUIET[k]) return; var n = TABLE[k] || "Table style", x = b0[k], y = b1[k]; if (["cv", "fl", "dv"].indexOf(k) < 0) { if (js(none(x) ? null : x) !== js(none(y) ? null : y)) add(n, none(y)); return; }
      var on = function (l, p) { var o = {}; list(l).forEach(function (r) { var c = p ? pair[r.c] : r.c, q; if (c === undefined) return; q = Object.assign({}, r); delete q.c; (o[c] = o[c] || []).push(js(q)); }); return o; }, p = on(x, true), q = on(y); B.keys.forEach(function (c) { if (js(p[c]) !== js(q[c])) add(n, !q[c], "cols", c); });
    });
    var foot = function (f) { return f.total ? js(f.fm[f.rows - 1] || null).replace(/(\$?[A-Za-z]{1,3})\$?\d+/g, "$1") : ""; }; if (A.total && B.total && foot(A) !== foot(B)) add("Total row", false);
    var kinds = function (d, c) { return d.kinds && d.kinds[c]; }; B.keys.forEach(function (c) { if (back[c] !== undefined && js(kinds(was, back[c])) !== js(kinds(now, c))) add("Column kinds", false, "cols", c); }); if (js(was.checks) !== js(now.checks)) add("Checks", false);
    // what stands at the same places is one: Bold and a colour on the same cells
    Object.keys(items).forEach(function (k) {
      var x = items[k], y, bx = boxes(x.cells), where = x.cols.map(B.name).concat(bx.map(span), x.rows.map(function (r) { return String(r + 1); })), id = (x.off ? 1 : 0) + js([x.cols, bx, x.rows]);
      y = by[id]; if (y) { if (y.names.indexOf(x.name) < 0) y.names.push(x.name); return; } y = by[id] = { names: [x.name], off: x.off, cols: x.cols, boxes: bx, rows: x.rows, where: short(where) }; out.push(y);
    }); return out;
  }
  // ---- all of it
  function compare(was, now, slices) {
    var A = frame(was), B = frame(now), M = V.match(A.head, B.head), whole = !M.cols.in && !M.cols.out, kw = [], kn = [];
    var keys = function (f, side, to) { return slices(f.n, 4000, function (a, b) { f.words(a, b).forEach(function (row, x) { if (a + x === f.h) return; var r = f.row(a + x), o = f.fm[r]; to.push(V.rowKey(row.map(function (t) { return t == null ? "" : String(t).replace(/\s+/g, " ").trim(); }), side, M, o || f.fills ? function (c) { return o && o[c] ? V.formula(o[c], r, whole) : f.over(r, c) ? null : ""; } : null)); }); }); };
    return keys(A, 0, kw).then(function () { return keys(B, 1, kn); }).then(function () {
      var split = function (t) { return t.split("\u0001"); }, e = V.changed(kw, kn, function (i, j) { var a = split(kw[i]), b = split(kn[j]), n = 0; for (var c = 0; c < a.length; c++) if (a[c] !== b[c]) n++; return n; }, M), D = e.rows; delete e.rows;
      if (e.moved) e.sorted = M.heads.some(function (q, x) { var z = V.sorted(kn.length, function (i) { return split(kn[i])[x]; }); return z && z !== V.sorted(kw.length, function (i) { return split(kw[i])[x]; }); });
      // (the lists above leave the row of headings out: `ra`, `rb` a row of theirs as the record counts it)
      var ra = function (i) { return i >= A.h ? i + 1 : i; }, rb = function (j) { return j >= B.h ? j + 1 : j; }, R = {}, C = {}, steps = [], at = function (r) { return R[r] || (R[r] = {}); }, col = function (c) { return C[c] || (C[c] = {}); }, from = new Array(B.n), old = {}, i, j;
      for (j = 0; j < B.n; j++) from[j] = j === B.h ? A.h : D.from[j > B.h ? j - 1 : j] < 0 ? -1 : ra(D.from[j > B.h ? j - 1 : j]);
      D.near.forEach(function (j) { var a = split(kw[D.from[j]]), b = split(kn[j]), r = B.row(rb(j)), q = at(r); M.heads.forEach(function (h, x) { if (a[x] === b[x]) return; q.cells = q.cells || {}; q.cells[B.file[h[1]]] = 1; }); old[r] = ra(D.from[j]); });
      // a heading typed anew, or a column given another name
      M.heads.forEach(function (h) { var c0 = A.file[h[0]], c = B.file[h[1]], n0 = A.name(c0), n1 = B.name(c); if (n0 === n1) return; var q = at(B.row(B.h)); q.cells = q.cells || {}; q.cells[c] = 1; q.names = q.names || {}; q.names[c] = n0; if (low(A.head[h[0]]) === low(B.head[h[1]])) e.cells++; });
      if (!e.sorted) D.moved.forEach(function (j) { at(B.row(rb(j))).moved = A.row(ra(D.from[j])) + 1; });
      for (j = 0; j < kn.length; j++) if (D.from[j] < 0) at(B.row(rb(j))).in = 1;
      // the rows that are gone stand over the next row that stayed, else under the last
      if (D.gone.length) { var to = new Int32Array(kw.length + 1).fill(-1), dead = {}, off = {}; D.moved.forEach(function (j) { off[j] = 1; }); for (j = 0; j < kn.length; j++) if (D.from[j] >= 0 && !off[j]) to[D.from[j]] = j; D.gone.forEach(function (i) { dead[i] = 1; }); for (i = kw.length - 1, j = -1; i >= 0; i--) { if (to[i] >= 0) j = to[i]; else if (dead[i]) to[i] = -2 - j; }
        D.gone.slice().sort(function (a, b) { return a - b; }).forEach(function (i) { var j = -2 - to[i], q; q = at(j >= 0 ? B.row(rb(j)) : B.n ? B.row(B.n - 1) : 0); if (j < 0) q.end = 1; (q.out = q.out || []).push(ra(i)); }); }
      // columns put in and taken out, the reader's own among them
      var kept = {}, stays = {}; M.heads.forEach(function (h) { kept[B.file[h[1]]] = A.file[h[0]]; stays[A.file[h[0]]] = B.file[h[1]]; }); var c0 = list(was.calc), c1 = list(now.calc), find = function (l, k) { return l.filter(function (c) { return own(c) === k; })[0]; }, def = function (c) { var o = Object.assign({}, c); delete o.name; return js(o); };
      c1.forEach(function (c) { var k = own(c), o = find(c0, k); if (!o) { e.in.cols++; return; } kept[k] = stays[k] = k; if (o.name !== c.name) { var q = at(B.row(B.h)); q.cells = q.cells || {}; q.cells[k] = 1; (q.names = q.names || {})[k] = String(o.name); e.cells++; } if (def(o) !== def(c)) { var s = P.sources.formula(was, k); col(k).was = s && s.say ? s.say : [{ n: String(o.name) }]; e.calc = (e.calc || 0) + 1; } });
      c0.forEach(function (c) { if (!find(c1, own(c))) e.out.cols++; }); B.order.forEach(function (c) { if (kept[c] === undefined) col(c).in = 1; });
      A.order.forEach(function (c, i) { if (stays[c] !== undefined) return; var z = null, x, q; for (x = i + 1; x < A.order.length && !z; x++) z = stays[A.order[x]] || null; q = col(z || B.order[B.order.length - 1]); if (!z) q.end = 1; (q.out = q.out || []).push(A.name(c)); });
      var L = looks(was, now, M, from), top = B.row(B.h);
      L.forEach(function (l) { l.boxes.forEach(function (b) { if ((b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1) > 50000) return; for (var r = b.r0; r <= b.r1; r++) for (var c = b.c0; c <= b.c1; c++) { var q = at(r), k = B.order[c]; q.look = q.look || {}; (q.look[k] = q.look[k] || []).push(l); } }); l.cols.forEach(function (c) { (col(c).look = col(c).look || []).push(l); }); l.rows.forEach(function (r) { (at(r).looks = at(r).looks || []).push(l); }); });
      // the way through them: down the sheet and along each row; rows put in one under the other go together
      B.order.forEach(function (c) { var q = C[c]; if (!q) return; if (q.in) steps.push({ k: "colin", r: top, key: c }); if (q.out) steps.push({ k: "colout", r: top, key: c }); if (q.was) steps.push({ k: "calc", r: top, key: c }); });
      Object.keys(R).map(Number).sort(function (a, b) { return a - b; }).forEach(function (r) {
        var q = R[r], z = steps[steps.length - 1]; if (q.out && !q.end) steps.push({ k: "out", r: r, n: q.out.length }); if (q.in) { if (z && !q.out && z.k === "in" && z.r + z.n === r) z.n++; else steps.push({ k: "in", r: r, n: 1 }); }
        if (q.moved) steps.push({ k: "moved", r: r }); if (q.cells) B.order.forEach(function (c) { if (q.cells[c]) steps.push({ k: "cell", r: r, key: c }); }); if (q.out && q.end) steps.push({ k: "out", r: r, n: q.out.length });
      });
      L.forEach(function (l) { var b = l.boxes[0]; steps.push({ k: "look", look: l, r: b ? b.r0 : l.rows.length ? l.rows[0] : l.cols.length ? top : -1, key: b ? B.order[b.c0] : l.cols[0] }); });
      return { counts: e, looks: L, steps: steps, row: function (r) { return R[r] || null; }, col: function (c) { return C[c] || null; }, name: B.name, gone: function (i) { return A.words(i, i + 1)[0].map(function (t) { return t == null ? "" : String(t); }); },
        before: function (r, c) { var q = R[r]; if (q && q.names && q.names[c] !== undefined) return q.names[c]; if (old[r] === undefined || kept[c] === undefined) return ""; var i = old[r], p = A.place[kept[c]], t = A.words(i, i + 1)[0][p], f = (A.fm[A.row(i)] || {})[p]; t = t == null ? "" : String(t); return f ? P.formula.spoken(f) + (t ? "  (" + t + ")" : "") : t; } };
    });
  }
  // ---- in words, as pieces: the app's own to be said in the reader's language, the person's own ({ own }) as they are
  function num(n) { return n.toLocaleString("en-US"); }
  function SEP() { return O(P.shell && P.shell.lang && P.shell.lang.now && P.shell.lang.now() === "fr" ? " : " : ": "); }
  function O(t) { return { own: String(t) }; }
  function look(names, off, where) { var l = off ? ["Taken off", SEP()] : []; names.forEach(function (n, i) { if (i) l.push(O(", ")); l.push(n); }); return where ? l.concat([O(" (" + where + ")")]) : l; }
  function told(l, more) { var out = []; l.forEach(function (x, i) { if (i) out.push(O(", ")); out = out.concat(look(x[0], x[1], x[2])); }); return more ? out.concat([O(", "), "and " + more + " more"]) : out; }
  function row(d, i) { var l = d.gone(i).filter(function (t) { return /\S/.test(t); }), t = l.slice(0, 6).join(" \u00b7 "); return (t.length > 120 ? t.slice(0, 119) + "\u2026" : t) + (l.length > 6 ? " \u2026" : ""); }
  function gone(d, l, most) { var out = [l.length === 1 ? "Row deleted here" : num(l.length) + " rows deleted here", O(SEP().own + l.slice(0, most).map(function (i) { return row(d, i); }).join(most > 3 ? "\n" : "; "))]; return l.length > most ? out.concat([O(most > 3 ? "\n" : "; "), "and " + (l.length - most) + " more"]) : out; }
  function was(d, r, c) { var t = d.before(r, c); return t === "" ? ["Before", SEP(), "nothing"] : ["Before", O(SEP().own + t)]; }
  function calc(q) { return ["Worked out another way", O(". "), "Before", SEP()].concat(q.was.map(function (x) { return typeof x === "string" ? x : O(x.n); })); }
  function says(d, s) {
    var A = P.formula, q = s.key !== undefined ? d.col(s.key) : null, R = s.r >= 0 ? d.row(s.r) : null; if (s.k === "look") return look(s.look.names, s.look.off, s.look.where);
    if (s.k === "cell") return [O(d.name(s.key) + ", "), "row", O(" " + (s.r + 1) + ". ")].concat(was(d, s.r, s.key)); if (s.k === "in") return s.n > 1 ? [num(s.n) + " rows added", O(SEP().own + (s.r + 1) + "\u2013" + (s.r + s.n))] : ["Row added", O(SEP().own + (s.r + 1))];
    if (s.k === "out") return gone(d, R.out, 3); if (s.k === "moved") return ["Row moved", O(SEP().own + (s.r + 1) + ". "), "It stood in row", O(" " + R.moved)]; if (s.k === "colin") return ["Column added", O(SEP().own + d.name(s.key))];
    if (s.k === "colout") return [q.out.length === 1 ? "Column deleted here" : q.out.length + " columns deleted here", O(SEP().own + q.out.join(", "))]; return [O(d.name(s.key) + ". ")].concat(calc(q));
  }
  // what a cell, its row and its column have to say as the pointer rests on them; `whole`: "row" or "col", their number or letter alone
  function note(d, r, c, whole) {
    var R = r >= 0 ? d.row(r) : null, C = c !== undefined && c !== null ? d.col(c) : null, out = [], put = function (l) { if (out.length) out.push(O("\n")); out = out.concat(l); }, seen = [], one = function (l) { if (seen.indexOf(l) < 0) { seen.push(l); put(look(l.names, l.off, "")); } };
    if (R && whole !== "col") { if (R.in) put(["Row added"]); if (R.moved) put(["It stood in row", O(" " + R.moved)]); if (R.out && (whole === "row" || !(R.cells && R.cells[c]))) put(gone(d, R.out, 8)); if (whole === "row") (R.looks || []).forEach(one); else { if (R.cells && R.cells[c]) put(was(d, r, c)); ((R.look || {})[c] || []).forEach(one); } }
    if (C && whole !== "row") { if (C.in) put(["Column added"]); if (whole === "col" || r === 0) { if (C.out) put([C.out.length === 1 ? "Column deleted here" : C.out.length + " columns deleted here", O(SEP().own + C.out.join(", "))]); if (C.was) put(calc(C)); } (C.look || []).forEach(one); } return out;
  }
  // all of it in a line, each part with the mark it has in the sheet: [[mark, pieces], ...]
  function sums(d) {
    var e = d.counts, m = function (o) { return V.said({ k: "save", n: [o.c || 0, o.ro || 0, o.ri || 0, o.co || 0, o.ci || 0] }); }, out = []; if (e.sorted) out.push(["", ["Sorted"]]); else if (e.moved) out.push(["mv", V.said({ k: "save", n: [0, 0, 0, 0, 0], moved: e.moved })]);
    if (e.cells) out.push(["cell", m({ c: e.cells })]); if (e.in.rows) out.push(["in", m({ ri: e.in.rows })]); if (e.out.rows) out.push(["out", m({ ro: e.out.rows })]); if (e.in.cols) out.push(["in", m({ ci: e.in.cols })]); if (e.out.cols) out.push(["out", m({ co: e.out.cols })]); if (e.calc) out.push(["cell", [e.calc === 1 ? "1 column worked out another way" : num(e.calc) + " columns worked out another way"]]);
    if (d.looks.length) out.push(["look", told(d.looks.slice(0, 3).map(function (l) { return [l.names, l.off, l.where]; }), Math.max(0, d.looks.length - 3))]); return out;
  }
  return { compare: compare, looks: looks, told: told, says: says, note: note, sums: sums };
})();
PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.more && PORTAL.shell.lang.more([
  ["Looking for what was changed\u2026", "Recherche de ce qui a changé…", "Buscando qué cambió…"], ["Nothing was changed here since the version before.", "Rien n’a changé ici depuis la version précédente.", "Nada cambió aquí desde la versión anterior."],
  ["The first version kept: there is none before it to compare with.", "La première version gardée : aucune avant elle à comparer.", "La primera versión guardada: no hay otra anterior con la que comparar."], ["This tab came in with this version.", "Cet onglet est arrivé avec cette version.", "Esta pestaña llegó con esta versión."], ["Its state before is let go, so nothing can be compared.", "Son état d’avant n’est plus gardé : rien à comparer.", "Su estado anterior ya no se guarda: no hay nada que comparar."],
  ["nothing", "rien", "nada"], ["Row added", "Ligne ajoutée", "Fila añadida"], ["Row moved", "Ligne déplacée", "Fila movida"], ["It stood in row", "Elle était à la ligne", "Estaba en la fila"], ["Row deleted here", "Ligne supprimée ici", "Fila eliminada aquí"], ["Column added", "Colonne ajoutée", "Columna añadida"], ["Column deleted here", "Colonne supprimée ici", "Columna eliminada aquí"],
  ["Worked out another way", "Calculée autrement", "Calculada de otra forma"], ["1 column worked out another way", "1 colonne calculée autrement", "1 columna calculada de otra forma"], ["Taken off", "Retiré", "Quitado"], ["Number format", "Format des nombres", "Formato de los números"], ["Words in a cell", "Mots dans une cellule", "Palabras de una celda"], ["Merged cells", "Cellules fusionnées", "Celdas combinadas"], ["Groups", "Groupes", "Grupos"],
  ["Column moved", "Colonne déplacée", "Columna movida"], ["Hidden now", "Masqué maintenant", "Oculto ahora"], ["Shown again", "De nouveau affiché", "Mostrado de nuevo"], ["It is hidden here", "C’est masqué ici", "Aquí está oculto"], ["It is not among the rows that show", "Ce n’est pas parmi les lignes affichées", "No está entre las filas que se ven"], ["Fill colour", "Couleur de fond", "Color de relleno"], ["Wrap", "Retour à la ligne", "Ajustar texto"]
], [
  [/^([\d,]+) rows deleted here$/, ["$1 lignes supprimées ici", "$1 filas eliminadas aquí"]], [/^([\d,]+) columns deleted here$/, ["$1 colonnes supprimées ici", "$1 columnas eliminadas aquí"]], [/^([\d,]+) columns worked out another way$/, ["$1 colonnes calculées autrement", "$1 columnas calculadas de otra forma"]], [/^Change ([\d,]+) of ([\d,]+)$/, ["Changement $1 sur $2", "Cambio $1 de $2"]]
]);
