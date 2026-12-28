// The viewer of a downloaded file. It is not part of the portal's program and uses none of it: a downloaded file holds its
// figures (the lines its filters let through), a short list that says what to show, and this viewer, which can do three
// things only: tick filters, add up, and draw. How the portal reads a source file, joins data, makes or arranges KPIs,
// presents or exports is not in the file (the owner: "only information can still be interactive based on the data available
// only in that sheet and filters and without giving the core logic in that HTML").
//
// The file's data block (v-data), written by the page when the file is made:
//   { title, cur, months, dims: { key: [names] }, cols, rows, pid, filters: [{ key, label, many }], dimsAll: [...],
//     meas: { key: { label, sum: column | distinct: column | ids: column + worth: a list name (each ID's figure, counted once), ok: a list name, fmt: "money" | "hours" | "count", one, many } },
//     state: { months, F }, none, panels: [{ kind, ... }] }
// A panel may carry `what: { levers: [[key, name]], at: [percent] }` (the what-if's sliders as they stood, step FD3).
// A panel is one of: tiles, trend, years (a line per year, a column per month), compare, heat, rank, breakdown, lines, keys (one row per project or person), flow (who
// started and stopped charging), rates (cost per hour), kpi (a KPI in any other form the page draws: see FORM).
// A file of several pages holds one data block per page that answers to its filters (v-data-1, v-data-2, ...), each with its
// own place (v-1, ...) and stylesheet (v-css-1, ...); the viewer runs once for each.
Array.prototype.forEach.call(document.querySelectorAll('script[type="application/json"][id^="v-data"]'), function (src) {
  var doc = document, sfx = src.id.slice(6), S = JSON.parse(src.textContent), host = doc.getElementById("v" + sfx);
  if (S.land) PORTAL.land = function () { return S.land; };      // the land of the file's maps, its charts' and its living blocks' (step FX6)
  var root = host.attachShadow({ mode: "open" });
  root.appendChild(doc.getElementById("v-css" + sfx).content.cloneNode(true));
  var app = el("div", { id: "app" }), tip = el("div", { cls: "tip", hidden: "" });
  root.appendChild(app); root.appendChild(tip);
  if (host.children.length) root.appendChild(doc.createElement("slot"));      // the foot the page wrote under the data (step BR1) shows after it, in the room that scrolls
  var C = {}, M = S.months, MI = {}, DIM = {}, F = {}, MS = {}, ui = {}, open = null, typed = "";
  var NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], GREY = "var(--c5)";
  S.cols.forEach(function (n, i) { C[n] = i; });
  M.forEach(function (m, i) { MI[m] = i; });
  S.dimsAll.forEach(function (x) { DIM[x.key] = x; });
  madeIn(S);
  function madeIn(T) { ["made", "ways"].forEach(function (w) { Object.keys(T[w] || {}).forEach(function (k) { Object.defineProperty(T.meas, k, { value: T[w][k], configurable: true }); }); }); }      // one measure by another: known, never offered as a Measure of another tile (step VF2, F628); so is a value as an average, a count ... of a measure or of a field of words (step CP1b)
  var cmp = { a: Math.max(0, M.length - 2), b: M.length - 1 };
  (S.state && S.state.months || []).forEach(function (m) { if (m in MI) MS[MI[m]] = 1; });
  Object.keys(S.state && S.state.F || {}).forEach(function (k) { if (DIM[k]) { F[k] = {}; S.state.F[k].forEach(function (ix) { F[k][ix] = 1; }); } });

  // a filter that is a rule on the page (step FL1) is said in its words while its members stand as they came; one on a figure, or a time that
  // covers every month of the file, whose lines alone are in the file, is said and cannot be taken off
  var SAID = {}; function sayAs(l) { SAID = {}; (l || []).forEach(function (x) { SAID[x[0]] = { label: String(x[1]), text: String(x[2]), pill: String(x[3] || x[2]), was: "" }; }); Object.keys(SAID).forEach(function (k) { SAID[k].was = saidNow(k); }); } sayAs(S.state && S.state.said);
  function saidNow(k) { return (k === "month" ? Object.keys(MS) : Object.keys(F[k] || {})).sort().join(); }
  function rankSays(k) { return PORTAL.filters.says(RANK[k], { kept: KEPT[k] }); }
  function saidOf(k) { var x = SAID[k]; return x && x.was === saidNow(k) ? x : null; }

  // ---- small things
  function el(tag, at, kids) {
    var e = doc.createElement(tag), k;
    for (k in at || {}) { if (at[k] == null) continue; if (k === "cls") e.className = at[k]; else if (k === "text") e.textContent = at[k]; else if (k === "style") e.style.cssText = at[k]; else e.setAttribute(k, at[k]); }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? doc.createTextNode(c) : c); });
    return e;
  }
  function on(e, fn) { e._acts = true; if (e._said) e._said(); e.addEventListener("click", held(fn)); return e; }
  // what is pressed later acts in the source its tile was drawn from (`inside`, step VF2, F496)
  function held(fn) { var x = AT; return !x || typeof fn !== "function" ? fn : function () { var me = this, a = arguments; return inside(x, function () { return fn.apply(me, a); }); }; }
  function heldAll(o) { if (AT) Object.keys(o).forEach(function (k) { if (typeof o[k] === "function") o[k] = held(o[k]); }); return o; }
  function digits(v) { return PORTAL.exact.plain(v); }      // the app's one rule: a figure below one keeps its decimals (step HF9, point F438)
  function money(v) {
    var a = Math.abs(v), s = v < 0 ? "-" : "";
    return a >= 1e6 ? s + S.cur + (a / 1e6).toFixed(a >= 1e7 ? 1 : 2) + "M" : a >= 1e4 ? s + S.cur + Math.round(a / 1e3) + "k" : a >= 1e3 ? s + S.cur + (a / 1e3).toFixed(1) + "k" : s + S.cur + digits(a);
  }
  function exact(v) { return (v < 0 ? "-" : "") + S.cur + digits(Math.abs(v)); }
  function share(v) { return PORTAL.exact.pct(v); }
  function mon(m) { return NAMES[+m.slice(5) - 1] || (m ? m : "No month"); }      // the rows without a month, in the app's own words (step VF2, F450)
  function monYear(m) { return m ? mon(m) + " " + m.slice(0, 4) : mon(m); }
  function name(dim, ix) { return PORTAL.filters.called(S.dims[dim][ix], S.dims[dim]); }
  function long(dim, ix) { return dim === "person" && S.pid && S.pid[ix] ? name(dim, ix) + " (" + S.pid[ix] + ")" : name(dim, ix); }
  // `FMT`: how the tile in hand writes its measure ({ m, nf, dec }), where it was told to (step FX13; the app's one rule, PORTAL.exact.shape),
  // while it is drawn and while its notice is read, so the notice says 13.28M where the tile does
  var FMT = null;
  function fmtAs(p, id, fn) { var was = FMT; FMT = p.fmt && p.m ? { m: opt(id, "m", p.m), nf: p.fmt.nf, dec: p.fmt.dec, all: p.form === "score" ? 1 : p.kind === "kpi" && p.xm ? 2 : 0 } : p.fmt && p.tiles && p.tiles.length === 1 ? { m: p.tiles[0].m, nf: p.fmt.nf, dec: p.fmt.dec } : null; try { return fn(); } finally { FMT = was; } }
  // which form a measure is written in: the tile's own its form; `all` 2: every measure beside it too; 1 (a scorecard): a form of size on what adds up alone, a rate its decimals (the app's `dressed`; point C43)
  function formed(mk) { if (!FMT) return null; if (FMT.m === mk && FMT.all !== 1 || FMT.all === 2) return FMT; if (!FMT.all) return null; var nf = S.meas[mk].sum ? FMT.nf : ""; return nf || (FMT.dec !== "" && FMT.dec != null) ? { nf: nf, dec: FMT.dec } : null; }
  function shaped(mk, v) { var m = S.meas[mk], F = formed(mk); return PORTAL.exact.shape(v, { nf: F.nf, dec: F.dec, cur: S.cur, money: m.fmt === "money", tail: "" }); }
  function madeSay(m, v) { return (v < 0 ? "-" : "") + (m.unit || !m.cur ? "" : S.cur) + PORTAL.figures.nice(v, digits) + (m.unit ? " " + m.unit : m.tail || ""); }      // one measure by another, as the app writes it
  function short(mk, v) { var m = S.meas[mk]; if (v == null) return "\u2013"; if (formed(mk)) return shaped(mk, v); if (m.made) return madeSay(m, v); return m.fmt === "money" ? money(v) : m.fmt === "hours" ? digits(v) + " h" : m.fmt === "pct" ? PORTAL.figures.said(v, digits) + "%" : m.avg || m.mean ? pvFig(m, m, v) : m.way === "avg" && PORTAL.figures.mid(v) || digits(v); }
  function whole(mk, v) { var m = S.meas[mk]; if (v == null) return "No figure"; if ((formed(mk) || {}).nf) return shaped(mk, v); if (m.made) return madeSay(m, v) + (m.one && !m.unit ? " per " + m.one : ""); return m.fmt === "money" ? exact(v) : m.fmt === "hours" ? digits(v) + " hours" : m.fmt === "pct" ? PORTAL.figures.said(v, digits) + "%" : m.avg || m.mean ? pvFig(m, m, v) + (m.two ? "" : " on average") : m.way === "count" || m.way === "diff" ? digits(v) : (m.way === "avg" && PORTAL.figures.mid(v, 1) || digits(v)) + " " + (v === 1 ? m.one : m.many); }
  function signedW(mk, v) { return (v >= 0 ? "+" : "-") + whole(mk, Math.abs(v)); }
  function signed(mk, v) { return (v >= 0 ? "+" : "-") + short(mk, Math.abs(v)); }
  // members with less than a figure of another measure are left out, their figures still in the whole, as in the app (`lo`; step VF1)
  function lowOut(p, rows, key) { if (!p.lo) return null; var v = sums(rows, key, p.lo[0]); return function (k) { return k === "~" || (v[k] || 0) >= p.lo[1]; }; }
  function adds(mk) { return !!S.meas[mk].sum || S.meas[mk].way === "count"; }
  function rate(mk) { var m = S.meas[mk]; return !!m.avg || !!m.mean || m.way === "avg" || m.way === "min" || m.way === "max"; }      // no part of a whole
  function counted(mk) { return S.meas[mk].distinct === "person"; }      // people counted: a member with none is not there; every other figure of 0 stands, one joined from another source too, as in the app (step VF2, F527)

  // how much of a joined source a figure of these lines covers, in the app's own words (point F349): all of it (`note`), or how many of its rows were found (`part`, its count
  // put in: the rows behind each ID of the lines, `seen`, each ID once)
  function covered(mk, rows) {
    var m = S.meas[mk], s = m.seen && S[m.seen], c = C[m.ids], a = {}, n = 0, i, j; if (!s || !m.part) return m.note || "";
    for (i = 0; i < rows.length; i++) for (j = 0; j < rows[i][c].length; j++) a[rows[i][c][j]] = 1; Object.keys(a).forEach(function (x) { n += s[x] || 0; }); return n >= m.all ? m.note : m.part.replace("{n}", digits(n));
  }
  // ---- adding up: a measure is a column added up, or the different values of a column counted
  function sums(rows, key, mk) {
    var m = S.meas[mk], out = {}, i, k, r, c, id;
    if (m.made) { var A9 = sums(rows, key, m.a), B9 = sums(rows, key, m.b); for (k in A9) out[k] = PORTAL.figures.worked(m.made, A9[k], B9[k]); return out; }      // one measure by another, from each group's two totals (step VF2, F628)
    if (m.sum) { var has = {}, gone = false; c = C[m.sum]; for (i = 0; i < rows.length; i++) { k = key(rows[i]); r = rows[i][c]; out[k] = PORTAL.exact.add(out[k], r); if (r === null) gone = true; else has[k] = 1; } if (gone) for (k in out) if (!has[k]) out[k] = null; return out; }      // exactly, as the app adds (plan step PF9); lines and no figure in them: none, never 0 (F435)
    if (m.way) {      // line by line, by the app's own rule (PORTAL.figures.way)
      var Y = PORTAL.figures.way(m.way), nm9 = m.word ? S.dims[m.word] : null, none = nm9 && nm9.map(function (x) { var t = PORTAL.filters.called(x, nm9); return t === "" || t === "Not given (empty)" || (t === "Not given" && x !== PORTAL.filters.TYPED); }); c = C[m.word || m.of];
      for (i = 0; i < rows.length; i++) { k = key(rows[i]); r = rows[i][c]; if (none) r = r == null || none[r] ? null : Y.word ? Y.word(r) : 1; out[k] = Y.add(out[k], r); } for (k in out) out[k] = Y.val(out[k]); return out;
    }
    if (m.ids) {                                                  // figures that came with the file per ID: each ID once
      c = C[m.ids]; var w = S[m.worth] || [];
      for (i = 0; i < rows.length; i++) { r = rows[i]; k = key(r); if (!out[k]) out[k] = {}; for (id = 0; id < r[c].length; id++) out[k][r[c][id]] = 1; }
      if (m.mean) { for (k in out) { t = undefined; Object.keys(out[k]).forEach(function (x) { t = PORTAL.figures.mean(t, w[x]); }); out[k] = PORTAL.figures.meanOf(t); } return out; }      // averaged as in its own source (F325)
      for (k in out) { var t = 0; Object.keys(out[k]).forEach(function (x) { t = PORTAL.exact.add(t, w[x] || 0); }); out[k] = t; }
      return out;
    }
    // a division of one's own (step R-Total-3, F421): its two totals, the one by the other, as the app
    if (m.two) { c = C[m.two[0]]; id = C[m.two[1]]; for (i = 0; i < rows.length; i++) { k = key(rows[i]); r = rows[i]; out[k] = PORTAL.figures.over(out[k], r[c] == null || r[id] == null ? null : [r[c], r[id]]); } for (k in out) out[k] = PORTAL.figures.overOf(out[k], m.over); return out; }
    if (m.avg) { c = C[m.avg]; for (i = 0; i < rows.length; i++) { k = key(rows[i]); out[k] = PORTAL.figures.mean(out[k], rows[i][c]); } for (k in out) out[k] = PORTAL.figures.meanOf(out[k]); return out; }      // the app's one average: a blank is no value (step VF1, F324)
    c = C[m.distinct]; var ok = m.ok ? S[m.ok] : null;
    for (i = 0; i < rows.length; i++) { r = rows[i]; k = key(r); if (!out[k]) out[k] = {}; if (r[c] >= 0 && (!ok || ok[r[c]])) out[k][r[c]] = 1; }
    for (k in out) out[k] = Object.keys(out[k]).length;
    return out;
  }
  function sum(rows, mk) { var t = sums(rows, function () { return "t"; }, mk).t; return t === undefined ? 0 : t; }
  // for each member of a column: the first and last month it has lines, and how many months
  function spans(rows, col) {
    var out = {}, cm = C.month;
    rows.forEach(function (r) { var k = r[col], mi = MI[r[cm]], x = out[k] || (out[k] = { first: mi, last: mi, m: {} }); if (mi < x.first) x.first = mi; if (mi > x.last) x.last = mi; x.m[mi] = 1; });
    Object.keys(out).forEach(function (k) { out[k].n = Object.keys(out[k].m).length; });
    return out;
  }
  // lines of people: a line whose resource has an ID
  function staffed(rows) { var cp = C.person; return S.pid ? rows.filter(function (r) { return !!S.pid[r[cp]]; }) : rows; }
  // people, each counted once: under the member of their latest month in these lines, and there the one with the most hours
  function once(rows, dim) {
    var best = {}, col = C[dim], cp = C.person, ch = C.hours, cm = C.month, out = {};
    rows.forEach(function (r) {
      var q = r[cp]; if (!S.pid || !S.pid[q]) return;
      var mi = MI[r[cm]], b = best[q] || (best[q] = { mi: -1, by: {}, order: [] });
      if (mi > b.mi) { b.mi = mi; b.by = {}; b.order = []; }
      if (mi === b.mi) { if (!(r[col] in b.by)) { b.by[r[col]] = 0; b.order.push(r[col]); } b.by[r[col]] = PORTAL.exact.add(b.by[r[col]], r[ch]); }
    });
    Object.keys(best).forEach(function (q) { var b = best[q], top = b.order[0]; b.order.forEach(function (k) { if (b.by[k] > b.by[top]) top = k; }); out[top] = (out[top] || 0) + 1; });
    return out;
  }
  // for each member of a dimension: the member of another one with the largest amount (its main CoE, its manager)
  function mainOf(rows, dim, by) {
    var best = {}, a = sums(rows, function (r) { return r[C[dim]] + "|" + r[C[by]]; }, "amount"), out = {};
    Object.keys(a).forEach(function (k) { var q = k.split("|"); if (!best[q[0]] || a[k] > best[q[0]][1]) best[q[0]] = [q[1], a[k]]; });
    Object.keys(best).forEach(function (k) { out[k] = name(by, best[k][0]); });
    return out;
  }
  function live(o) { return Object.keys(o).filter(function (k) { return Math.abs(o[k]) >= 1; }); }
  function inMonth(rows, m) { var cm = C.month; return rows.filter(function (r) { return r[cm] === m; }); }
  function ranked(o) { return Object.keys(o).map(function (k) { return [k, o[k]]; }).sort(function (a, b) { return a[1] == null || b[1] == null ? (a[1] == null) - (b[1] == null) : b[1] - a[1]; }); }      // one with no figure last, as the app orders them
  // `ord` an object: PORTAL.order's keys (another figure, by hand, turned round ...), asked with the grouping `dim` ("*": several, their key parts joined) and the lines
  function arranged(ks, ord, dims, val, rows) {
    var dim = dims.length > 1 ? "*" : dims[0], L = dims.map(function (d) { return S.dims[d] || []; }), key = dims.map(kOf), by = ord.sort === "by" && S.meas[ord.sb] ? sums(rows, function (r) { return key.map(function (f) { return f(r); }).join("\u0001"); }, ord.sb) : null;
    var nm9 = function (k) { return String(k).split("\u0001").map(function (x, j) { return isT(dims[j]) ? x : ord.sort === "hand" ? String(L[j][x] == null ? x : L[j][x]) : long(dims[j], x); }).join(ord.sort === "hand" ? " \u00b7 " : "\u0001"); };
    if (dims.length === 1 && isT(dim)) return ks; var l = PORTAL.order.sort(ks, ord, { val: val, by: by && function (k) { return by[k]; }, name: nm9, sorter: dims.length === 1 ? PORTAL.names.sorter(ks.map(nm9), PORTAL.names.by(DIM[dim])) : ord.sort === "name" ? PORTAL.names.several(ks.map(nm9), "\u0001", dims.map(function (d) { return isT(d) ? 0 : PORTAL.names.by(DIM[d]); })) : null, hand: (ord.hand || {})[dim] });
    if (dims.length > 1 && isT(dims[0]) && ord.sort !== "hand" && ord.sort !== "name") { var at = {}; l.forEach(function (k, i) { at[k] = i; }); l.sort(function (x, y) { var a = x.split("\u0001")[0], b = y.split("\u0001")[0]; return x === "~" ? 1 : y === "~" ? -1 : a < b ? -1 : a > b ? 1 : at[x] - at[y]; }); }
    return l;
  }
  function whichOf(p, stood) { return stood ? "first" : p.sort && typeof p.sort === "object" ? PORTAL.order.which(p.sort) : "largest"; }
  function lowest(ks, val, n) { return ks.slice().sort(function (x, y) { var a = val(x), b = val(y); return (a == null ? Infinity : a) - (b == null ? Infinity : b); }).slice(0, n); }      // the smallest so many
  // members, largest first, in the order the chart asks, by the app's one rule of each: as in the data, or by their names (steps OP1 and VF2), or by another figure, by hand, turned round (`ord` an object:
  // `arranged`, step CP1b); `dim` the grouping they are members of, several joined, or a list of them; `rows` the lines they are counted from
  function asked(list, ord, dim, rows) {
    dim = sevOf(dim) || dim; var by = {}, D = Array.isArray(dim) ? dim : null, back = function (k) { return by[k]; }; if (ord === "data") return list.slice().sort(function (a, b) { return PORTAL.plot.inData(a[0], b[0]); });
    if (!dim || (!D && isT(dim)) || !(ord === "name" || (ord && typeof ord === "object"))) return list; list.forEach(function (x) { by[x[0]] = x; });
    if (ord !== "name") return arranged(list.map(function (x) { return x[0]; }), ord, D || [dim], function (k) { return by[k][1]; }, rows).map(back);
    return PORTAL.names.ordered(list.map(function (x) { return x[0]; }), function (k) { return D ? k.split(/[\u0001|]/).map(function (p, j) { return isT(D[j]) ? p : nm(D[j], p); }).join("\u0001") : String(nm(dim, k)); }, D ? function (l) { return PORTAL.names.several(l, "\u0001", D.map(function (d) { return isT(d) ? 0 : PORTAL.names.by(DIM[d]); })); } : PORTAL.names.by(DIM[dim])).map(back);
  }

  // ---- the sources (step VF2, F496). A dashboard may show charts of other sources; each comes with its own part of this file (`srcs`: its months, names, columns and rows, cut to
  // what its tiles here read), and its tiles (`src`) are counted and drawn by this one viewer while its part is in hand (`inside`): `S`, its columns, its filters and what is kept of its
  // counting are that source's until it is laid down again. What is filtered on the dashboard goes along by the column's name, as in the app; a mark pressed on such a tile filters the
  // dashboard where it has that column, else its own source (`FS`, `farPick`)
  var AT = null, CUR = null, HOME = null, SRCS = [];
  function lay(x) { S = x.S; C = x.C; M = x.M; MI = x.MI; DIM = x.DIM; YRS = x.YRS; F = x.F; MS = x.MS; RANK = x.RANK; KEPT = x.KEPT; RKS = x.RKS; PVC = x.PVC; PVX = x.PVX; now = x.now; FILT0 = x.FILT0; MINE = x.MINE || null; }
  function lift(x) { x.S = S; x.C = C; x.M = M; x.MI = MI; x.DIM = DIM; x.YRS = YRS; x.F = F; x.MS = MS; x.RANK = RANK; x.KEPT = KEPT; x.RKS = RKS; x.PVC = PVC; x.PVX = PVX; x.now = now; x.FILT0 = FILT0; x.MINE = MINE; }
  function inside(x, fn) {
    if (x === AT || !HOME) return fn(); var was = AT, cur = CUR; lift(CUR); AT = x; CUR = x || HOME; lay(CUR);
    try { return fn(); } finally { lift(CUR); AT = was; CUR = cur; lay(CUR); }
  }
  function sourceOf(T) {
    var x = { S: Object.assign({}, T, { land: S.land, places: S.places, borders: S.borders, lang: S.lang, panels: S.panels, state: {} }), C: {}, M: T.months, MI: {}, DIM: {}, YRS: 0, F: {}, MS: {}, RANK: {}, KEPT: {}, RKS: null, PVC: {}, PVX: null, now: { rows: [], all: [] }, FILT0: S.anew ? "-" : "", FS: { F: {}, MS: {} } }, ys = {};
    madeIn(x.S);
    T.cols.forEach(function (n, i) { x.C[n] = i; }); x.M.forEach(function (m, i) { x.MI[m] = i; if (m) ys[m.slice(0, 4)] = 1; }); x.YRS = Object.keys(ys).length; T.dimsAll.forEach(function (d) { x.DIM[d.key] = d; }); timesIn(x.DIM); return x;
  }
  // the names chosen on the dashboard, a column's name in small letters -> its names (what ranks: those that are left)
  function chosenBy() {
    var by = {}; if (monthsOn()) by.month = Object.keys(MS).map(function (i) { return M[i]; });
    Object.keys(F).concat(Object.keys(RANK)).forEach(function (k) { if (!DIM[k] || by[DIM[k].label.toLowerCase()]) return; var at = F[k]; if (RANK[k]) { at = {}; lines().forEach(function (r) { at[r[C[k]]] = 1; }); } by[DIM[k].label.toLowerCase()] = [Object.keys(at).map(function (i) { return S.dims[k][i]; }), DIM[k].sheet || 0]; }); return by;
  }
  // a source under the dashboard's filters and those pressed on it alone; where the two leave nothing of a column in common, none of its lines passes
  function settle(x, by, bare) {      // (`bare`: without what was pressed on it alone)
    var FS = bare ? { F: {}, MS: {} } : x.FS, own9 = Object.keys(FS.MS).map(function (i) { return x.M[i]; }); x.ASK = !by.month ? (own9.length ? own9 : null) : own9.length ? by.month.filter(function (m) { return own9.indexOf(m) >= 0; }) : by.month; var both = function (a, b) { if (!a) return Object.assign({}, b); if (!b) return Object.assign({}, a); var o = {}; Object.keys(a).forEach(function (k) { if (b[k]) o[k] = 1; }); return o; }, h = null;
    if (by.month && x.M.length) { h = {}; by.month.forEach(function (m) { if (m in x.MI) h[x.MI[m]] = 1; }); }
    x.MS = h || Object.keys(FS.MS).length ? both(h, Object.keys(FS.MS).length ? FS.MS : null) : {}; if ((h || Object.keys(FS.MS).length) && !Object.keys(x.MS).length) x.MS[-1] = 1; x.F = {};
    x.S.dimsAll.forEach(function (d) {
      var b = by[d.label.toLowerCase()], o = null; if (b) { o = {}; b[0].forEach(function (nm) { PORTAL.names.meet(x.S.dims[d.key], nm, d.sheet, b[1]).forEach(function (i) { o[i] = 1; }); }); }
      if (o || FS.F[d.key]) x.F[d.key] = both(o, FS.F[d.key]);
    });
  }
  function farPick(by, part) {      // `by`: the members pressed, a grouping -> their places here
    var x = AT, own = x.FS, to = {}, lack = Object.keys(by).some(function (k) {
      if (k === "month") { if (!HOME.S.months.length) return true; to.month = by.month.map(function (i) { return HOME.MI[M[i]]; }).filter(function (i) { return i !== undefined; }); if (to.month.length < by.month.length) part = true; return false; }
      var l = DIM[k].label.toLowerCase(), d = HOME.S.dimsAll.filter(function (y) { return y.label.toLowerCase() === l; })[0], all = d && HOME.S.dims[d.key], n = d && HOME.S.mine && HOME.S.mine[d.key]; if (!d) return true;
      to[d.key] = [].concat.apply([], by[k].map(function (i) { return PORTAL.names.meet(n !== undefined && n !== null ? all.slice(0, n) : all, S.dims[k][i], d.sheet, DIM[k].sheet || 0).slice(0, 1); })); return to[d.key].length < by[k].length;
    });
    if (!lack) return inside(null, function () { Object.keys(to).forEach(function (k) { if (!to[k].length) delete to[k]; }); pick(to, part); });
    if (S.bare) { if (PORTAL.said) PORTAL.said.say("This dashboard has no such column, so the press filters nothing here.", { undo: false }); return; }
    var all9 = !part && Object.keys(by).every(function (k) { return same(k === "month" ? own.MS : own.F[k], by[k]); });
    Object.keys(by).forEach(function (k) { var o = {}; by[k].forEach(function (i) { o[i] = 1; }); if (k === "month") own.MS = all9 ? {} : o; else if (all9) delete own.F[k]; else own.F[k] = o; }); reset(); draw();
  }
  function same(s, l) { return Object.keys(s || {}).length === l.length && l.every(function (i) { return !!s[i]; }); }

  // ---- filters
  function monthsOn() { return Object.keys(MS).length; }
  function monthsNow() { if (OWNM) return M.filter(function (m) { return OWNM[m]; }); return M.filter(function (m, i) { return monthsOn() ? MS[i] : !MINE || MINE[m]; }); }      // a tile that keeps to months of its own says those (plan step OL1b)
  // a tile's own filters (plan step OL1b), by the one rule the app asks (PORTAL.filters.own, step VF1): its lists, its rules and the members it leaves out,
  // on the file's lines under the filters pressed here but on the columns it filters itself, or on every line where it stands apart (`ap`). While such a
  // tile is drawn, `OWN` is what it counts, `OWNM` its months and `OWNS` what a figure of it says it covers
  var OWN = null, OWNM = null, OWNS = "";
  var MINE = S.ownM ? S.ownM.reduce(function (o, m) { o[m] = 1; return o; }, {}) : null;      // the dashboard's own months, where another source has more (step VF2)
  function valOf(r, k) { var c = C["r_" + k]; return r[c === undefined ? C["m_" + k] : c]; }
  function rulesOf(rows) { return { F: {}, rows: rows, months: function () { return M; }, names: function (k) { return S.dims[k] || []; }, of: function (r, k) { return r[C[k]]; }, val: valOf, by: function (k) { var c = C["m_" + k]; return function (r) { return c === undefined ? 1 : r[c]; }; } }; }
  var OWNIO = { has: function (k) { return C[k] !== undefined || C["m_" + k] !== undefined; }, col: function (k) { return C[k]; }, rules: rulesOf, once: function (rows, key, work) { return work(); },
    find: function (k, nm) { if (k === "month") return nm in MI ? nm : null; var i = (S.dims[k] || []).indexOf(nm); return i < 0 ? null : i; }, label: function (k) { return k === "month" ? "Month" : (DIM[k] || S.meas[k]).label; }, many: function (k) { return k === "month" ? "months" : DIM[k].many; },
    called: function (k, nm) { return k === "month" ? monYear(nm) : nm; }, words: function (k, v) { return PORTAL.filters.says(v, { month: monYear, num: function (n) { return n.toLocaleString("en-US", { maximumFractionDigits: 6 }); }, by: function (m) { return S.meas[m] ? S.meas[m].label : ""; } }); } };
  // a tile's own filter stands as the person set it: a name or a month no row of this file has is asked for all the same, and leaves nothing (F738)
  var ASIO = Object.assign({}, OWNIO, { find: function (k, nm) { var i = OWNIO.find(k, nm); return i !== null ? i : k === "month" ? nm : "~" + nm; } });
  // the months asked for, as the app's goalAsked: the tile's own, else those pressed here or on its source, one its rows do not have too; null: none, or days
  function askedMs(p) { var v = p.only && p.only.month; return v ? (Array.isArray(v) ? v : null) : p.ap || S.days || (AT && HOME.S.days) ? null : AT ? AT.ASK || null : monthsOn() ? Object.keys(MS).map(function (i) { return M[i]; }).filter(Boolean) : null; }
  function ownOf(p) {      // `all`: the same without the month pressed here, what two months or a year before are taken from
    if (!p.only && !p.xf && !p.gone) return null; var mark = function (l) { return p.fl ? l.filter(function (r) { return r[C[p.fl]] === 1; }) : l; };      // (`fl`: its own filters as a mark on the rows they let through, a chart of another source, whose names they leave out are not in the file)
    var f = p.only || {}, ks = Object.keys(f).concat(p.fk || [], p.form === "slicer" || p.form === "timeline" ? p.by : []), before = mark(p.ap ? S.rows : lines(false, ks)), o = PORTAL.filters.own(before, f, p.xf, ASIO), w = p.word || {}, i = 0;
    Object.keys(f).forEach(function (k) { if (!Array.isArray(f[k]) || o.dead.indexOf(OWNIO.label(k)) < 0) { if (w[k]) o.said[i] = OWNIO.label(k) + ": " + w[k]; i++; } });      // a time that moves on goes as the months it held when the file was made, said in its own words
    if (p.sd) o.said = p.sd.slice(); o.before = before; var R = PORTAL.filters.ranks(f), far = R || f.month || (!p.ap && monthsOn()) ? mark(p.ap ? S.rows : lines(false, ks.concat("month"))) : null, f2 = Object.assign({}, f); delete f2.month;
    o.all = far ? PORTAL.filters.own(far, f2, p.xf, ASIO, C.month).rows : o.rows; if (R) o.span = function (T) { return PORTAL.filters.own(far.filter(function (r) { return T[r[C.month]]; }), f2, p.xf, ASIO).rows; };      // what ranks: in each month by itself, or among the months asked (step DW1, F626)
    o.words = o.said.length ? "Only " + o.said.join(" \u00b7 ") + (p.ap ? ", whatever the page's filters say" : "") + "." : ""; if (p.gone) o.words += (o.words ? " " : "") + PORTAL.filters.goneSaid(p.gone) + "."; if (R) o.each = function (per) { var x = PORTAL.filters.own(before, f, p.xf, ASIO, per); return per.run ? x.run : x.rows; }; return o;
  }
  // what compares two periods ranks each of them by itself, as the app does (widgets/apiece.js; step R-Filter-3, F684): `rowsFor` lays, for as long as a tile is drawn, the rows of
  // each period on what it compares: `now.rows` a calculation's, `now.main` those everything else keeps, `now.each` asks a period's anew, `now.mon` the months of the year so far,
  // `now.so` the year so far at each period of an axis, ranked as one (PORTAL.filters `running`); null where nothing ranks or the tile names the members ranked
  var MONTHLY = { key: "month", of: function (r) { return r[C.month]; } }, EACHM = "The change ranks each month by itself.", EACHP = "The change ranks each period by itself.";
  function asIs(id, k, d) { var u = ui[id]; return u && u[k] !== undefined ? u[k] : d; }      // a tile's choice as it stands, nothing kept by the asking (as `opt` would)
  function monthsOf(rows) { var s = {}; rows.forEach(function (r) { if (r[C.month]) s[r[C.month]] = 1; }); return Object.keys(s).sort(); }
  function oneFig(p) { return p.kind === "tiles" || (p.kind === "kpi" && /^(figure|gauge|spark|bullet|score|fcast)$/.test(p.form)); }
  function itself(p, id, path) {
    if (!C || C.month === undefined || !p.only || !PORTAL.filters.ranks(p.only)) return false; var u = ui[id] || {}, pv = p.form === "pivot" && (u.pv || p.pv), by = asIs(id, "by", p.by || "");
    var l = pv ? (pv.r || []).concat(pv.c || [], (pv.f || []).filter(function (e) { return Object.keys(e).some(function (k) { return k !== "k"; }); })).map(function (e) { return e.k; }) : oneFig(p) ? [] : p.kind === "trend" ? ["month", p.split] : p.tb && by === p.by ? p.tb.dims.concat(p.tb.split || []) : String(by).split("\u0001").concat(p.by2 || [], p.split || [], p.multi || []);
    return PORTAL.filters.apiece(p.only, l.concat(path ? p.dr.dims.slice(0, path.length) : []).map(function (k) { var t = tOf(k); return t ? t.k : k; }));
  }
  function comparesOf(p, id) {      // { c: "each" | "far" | "run", per }, as the app's `compares`; null: nothing
    var by = asIs(id, "by", p.by || ""), mk = asIs(id, "m", p.m), c = p.calc; if (p.form === "bridge") return p.cmp === "pick" ? null : { c: p.cmp === "ytd" ? "far" : "each", per: MONTHLY };
    if (oneFig(p)) return c === "prev" || c === "prevp" ? { c: "each", per: MONTHLY } : c === "yoy" || c === "yoyp" ? { c: "far" } : null;
    if (!c || p.kind === "rank" || !isT(by) || (p.tb && (p.tb.dims.length > 1 || by !== p.by))) return null; c = calcOn(p, mk, by); return c === "ytdy" ? { c: "run", per: { key: by, of: kOf(by) } } : { prev: 1, prevp: 1, yoy: 1, yoyp: 1 }[c] ? { c: "each", per: by === "month" ? MONTHLY : { key: by, of: kOf(by) } } : null;
  }
  function soFar(ms) {
    var last = ms[ms.length - 1] || "", y = last.slice(0, 4), was = String(+y - 1), a = {}, b = {}; ms.forEach(function (k) { if (k.slice(0, 4) === y) { b[k] = 1; a[was + k.slice(4)] = 1; } });
    return { key: "far", of: function (r) { var k = r[C.month]; return b[k] ? "b" : a[k] ? "a" : ""; } };
  }
  // what a row adds to the measure: its own cell, or, where rows are counted, whether it counts
  function soRun(run, mk, has) {
    var c = S.meas[mk].sum ? C[S.meas[mk].sum] : -1, cnt = null; if (c < 0) { cnt = new Map(); var i = 0, l = S.rows, n = sums(l, function () { return i++; }, mk); l.forEach(function (r, j) { cnt.set(r, n[j]); }); }
    return function (keys, of) { return run(keys, { one: function (r) { return cnt ? cnt.get(r) : r[c]; }, has: cnt ? null : function (r) { return r[c] !== null; }, on: has || of ? function (r) { return (!has || has(r)) && (!of || of(r)); } : null, all: function (rs) { return sum(rs, mk); } }); };
  }
  function keysOf(rows, per) { var s = {}, of = (per || MONTHLY).of; rows.forEach(function (r) { var k = of(r); if (k != null && k !== "") s[k] = 1; }); return Object.keys(s).sort(); }
  var EACHNOW = "";      // the words of the tile drawn last, as the app's `eachSays`: "" where nothing stands beside a period to compare it with
  function eachSaid(p, id, x) {
    var P9 = PORTAL.figures.pairs, pv = p.form === "pivot" && ((ui[id] || {}).pv || p.pv), l, m; if (pv) { l = pvAcross(pv); return l && P9("prev", keysOf(now.each(m = pvPer(l.map(pvFields(p).group))), m)) ? l.month ? EACHM : EACHP : ""; }
    if (x) return P9(x.c === "far" ? "far" : p.form === "bridge" && p.cmp === "yoy" ? "lasty" : x.c === "run" || /^yoy/.test(p.calc) ? "yoy" : "prev", keysOf(now.rows, x.c === "far" ? soFar(now.mon) : x.per)) ? x.c === "each" && x.per.key === "month" ? EACHM : EACHP : "";
    if (p.gd && p.gd.cw === "month") { l = keysOf(now.each()); m = keysOf(now.all); return l.length && m[0] < l[l.length - 1] ? EACHM : ""; }
    return ((p.form === "spark" && p.chg && !p.gd) || (p.tb && p.tb.chg)) && P9("prev", keysOf(now.each())) ? EACHM : "";
  }
  function pvAcross(pv) { var l = PORTAL.pivot.periods(pv, function (e) { return e.k === "month" || pvDays(e.k); }); if (l) l.month = l.every(function (e) { return (e.g || "m") === "m" || e.g === "y"; }) && l.some(function (e) { return (e.g || "m") === "m"; }); return l; }
  function rowsFor(p, id, o, path, has, fn) {
    var was = [now.rows, now.main, now.each, now.mon, now.so], x, all; now.main = now.rows; now.each = now.mon = now.so = null; EACHNOW = "";
    try {
      if (o && o.each && itself(p, id, path)) {
        var kept = {}; now.each = function (per) { per = per || MONTHLY; var l = kept[per.key]; if (!l) { l = o.each(per); kept[per.key] = l = has ? l.filter(has) : l; } return l; }; x = comparesOf(p, id);
        if (x) { all = x.c === "each" ? null : now.each({ key: "all", plain: 1 }); if (x.c === "each") now.rows = now.each(x.per); else if (x.c === "far") { now.mon = monthsOf(all); now.rows = now.each(soFar(now.mon)); } else { now.rows = all; now.so = soRun(o.each({ of: x.per.of, run: 1 }), asIs(id, "m", p.m), has); } }
        EACHNOW = eachSaid(p, id, x);
      }
      return fn();
    } finally { now.rows = was[0]; now.main = was[1]; now.each = was[2]; now.mon = was[3]; now.so = was[4]; }
  }
  // what ranks (the largest, above average) is worked out in the file as in the app, by the one rule (PORTAL.filters), among the rows the
  // filters pressed here leave: the file holds the rows before it (step FL1, F178)
  var RANK = Object.assign({}, S.state && S.state.rank), KEPT = {}, RKS = null;
  // a step that keeps a view of its own puts its filters on the page as it is taken, as in the app: walked by the app's one walk (PORTAL.canvas.viewWalk), each view
  // the state of the filters the page made of it (`S.steps.vw`; step SW2, F707). `XF` a range such a view asks for, a mark on each row, `NIL` one nothing in the data passes,
  // `AN` what it ranks, as the app answered it: { F: members, X: marks, q: the question where this file may ask it again, at: the filters it was laid with }
  var XF = null, NIL = false, AN = null, VWK = null, GONE = false, vwAt = S.steps && S.steps.vw || {};
  function filts() { return JSON.parse(JSON.stringify({ F: F, MS: MS, R: RANK, X: XF, N: NIL, S: SAID, G: GONE, A: AN })); }
  function filtsPut(v) { v = JSON.parse(JSON.stringify(v)); F = v.F; MS = v.MS; RANK = v.R; XF = v.X; NIL = v.N; SAID = v.S; GONE = !!v.G; AN = v.A || null; KEPT = {}; RKS = null; reset(); }
  // the page's filters as it was made: what a step stands under whose own view the page does not hold, and every step after it that keeps none. `GONE` says so there, and is let go with that view
  var MADE = filts();
  function filtsOf(id) {
    var w = vwAt[id], was, v; if (!w) return undefined; if (w.gone) return Object.assign(JSON.parse(JSON.stringify(MADE)), { G: true }); was = filts(); F = {}; MS = {};
    Object.keys(w.F || {}).forEach(function (k) { if (DIM[k]) { F[k] = {}; w.F[k].forEach(function (ix) { F[k][ix] = 1; }); } }); (w.months || []).forEach(function (m) { if (m in MI) MS[MI[m]] = 1; });
    sayAs(w.said); v = { F: F, MS: MS, R: w.an && w.an.q || {}, X: w.X || null, N: !!w.none, S: SAID, G: false, A: null };
    if (w.an) { v.A = { F: {}, X: w.an.X || {}, q: w.an.q ? 1 : 0, at: filtHand() }; Object.keys(w.an.F).forEach(function (k) { v.A.F[k] = {}; w.an.F[k].forEach(function (ix) { v.A.F[k][ix] = 1; }); }); } v = JSON.parse(JSON.stringify(v)); F = was.F; MS = was.MS; SAID = was.S; return v;
  }
  function stepView(at) {
    var P0 = ST; if (!CV || !CV.viewWalk || !Object.keys(vwAt).length || !P0) return false;
    if (!VWK) VWK = CV.viewWalk({ of: filtsOf, now: filts, root: function () { return GRID; }, put: function (v) { filtsPut(v); draw(); }, same: function (a, b) { return JSON.stringify(a) === JSON.stringify(b); } });
    return VWK.go(at, P0.way(), P0.landing());
  }
  // what ranks, answered once for the filters as they stand, as the app answers it (`without`): a tile that names a column itself leaves that column's filter out, never has the rest ranked again (step SW2,
  // F707). A step's answer is the app's own; once a filter is pressed over it the question is asked here where this file may, else the answer stays and its chip says so (`filtStale`)
  function filtHand() { return JSON.stringify([Object.keys(MS).sort(), Object.keys(F).sort().map(function (k) { return [k, Object.keys(F[k]).sort()]; })]); }
  function filtStale() { return !!AN && !AN.q && AN.at !== filtHand(); }
  function filtRanks(k) { return !!AN && (!!AN.F[k] || Object.keys(AN.X).some(function (m) { return AN.X[m].of === k; })); }
  function filtAnswer() {
    if (AN && (!AN.q || AN.at === filtHand())) return AN; if (!Object.keys(RANK).length) return null; var key = JSON.stringify([RANK, XF, NIL]) + filtHand();
    if (!RKS || RKS.key !== key) { var s = PORTAL.filters.settle(RANK, rulesOf(lines0(false, ""))); KEPT = s.T; RKS = { key: key, F: s.F, X: s.X }; } return RKS;
  }
  function lines(anyMonth, skip, raw) {
    if (OWN) return OWN; var A = raw && !(AN && !AN.q) ? null : filtAnswer(); return lines0(anyMonth, skip, A);
  }
  function past(skip, k) { return k === skip || (Array.isArray(skip) && skip.indexOf(k) >= 0); }      // a filter left out: one column's, or those a tile names itself (step FL1b)
  function lines0(anyMonth, skip, A) {
    if (Array.isArray(skip) && past(skip, "month")) anyMonth = true;
    var G = {}, X9 = null; [F, A ? A.F : {}].forEach(function (f) { Object.keys(f).forEach(function (k) { if (!past(skip, k)) G[k] = f[k]; }); });
    var keys = Object.keys(G), cols = keys.map(function (k) { return C[k]; }), any = anyMonth || !monthsOn(), cm = C.month;
    if (NIL) return []; [XF || {}, A ? A.X : {}].forEach(function (x) { Object.keys(x).forEach(function (k) { if (!past(skip, x[k].of || k)) { X9 = X9 || {}; X9[k] = x[k]; } }); });
    return S.rows.filter(function (r) {
      if (X9 && !PORTAL.filters.inside(X9, function (m) { return valOf(r, m); })) return false;
      if (!any && !MS[MI[r[cm]]]) return false;
      for (var i = 0; i < keys.length; i++) if (!G[keys[i]][r[cols[i]]]) return false;
      return true;
    });
  }
  function reset() { Object.keys(ui).forEach(function (k) { ui[k].p = 0; }); }
  function tick(dim, ix) { var s = F[dim] || {}; if (s[ix]) delete s[ix]; else s[ix] = 1; if (Object.keys(s).length) F[dim] = s; else delete F[dim]; reset(); }
  function only(dim, ix) { if (AT) { var by = {}; by[dim] = [+ix]; return farPick(by); } var s = F[dim], k = s ? Object.keys(s) : []; if (k.length === 1 && s[ix]) delete F[dim]; else { F[dim] = {}; F[dim][ix] = 1; } reset(); draw(); }
  function isOn(dim, ix) { return !!(F[dim] && F[dim][ix]); }
  function monthOnly(i) { if (i === undefined) return; if (AT) return farPick({ month: [i] }); if (monthsOn() === 1 && MS[i]) MS = {}; else { MS = {}; MS[i] = 1; } reset(); draw(); }
  function span() {      // by the app's one rule (PORTAL.filters.period)
    var dy = S.days || (AT && HOME.S.days); if (dy && !OWNM && monthsNow().length === M.length) return dy;      // the page was made under a filter of days: those (step FL2)
    if (OWNS) return OWNS; if (!M.length || MS[-1]) return ""; var all = S.span || (MINE ? M.filter(function (m) { return MINE[m]; }) : M), on = null, sel;
    if (OWNM) sel = Object.keys(OWNM); else sel = Object.keys(MS).map(function (i) { return M[i]; }); if (sel.length && !(OWNM && sel.length === M.length)) { on = {}; sel.forEach(function (m) { on[m] = 1; }); }
    return PORTAL.filters.period(all.length ? all : M, on, monYear);
  }
  // the months chosen, in words: among every month the data and the other sources have, never the dashboard's own alone
  function chosenIn() { var on = {}, all = {}; M.concat(S.span || []).forEach(function (m) { all[m] = 1; }); Object.keys(MS).forEach(function (i) { on[M[i]] = 1; }); return PORTAL.filters.period(Object.keys(all).sort(), on, monYear); }
  function opt(id, k, def) { var o = ui[id] || (ui[id] = {}); if (!(k in o)) o[k] = def; return o[k]; }
  function set(id, k, v) { ui[id][k] = v; draw(); }

  // ---- what a pointer shows over a mark
  var ACTS = "Click to show only this";
  function hint(e, title, rows) {
    var flat = function (x) { return Array.isArray(x) ? x.join("") : x; }; title = flat(title); rows = rows.filter(Boolean).map(flat);      // the parts the app keeps apart for its languages, one text here
    if (!e.hasAttribute("tabindex") && e.tagName !== "BUTTON") e.setAttribute("tabindex", "0");
    e._of = title;
    // a mark that acts says what a click does, as in the app, whoever says it first (step VF2, F651)
    e._said = function () { if (e._acts && !e.disabled && rows.indexOf(ACTS) < 0) rows.push(ACTS); e._says = [title].concat(rows); e.setAttribute("aria-label", title + ": " + rows.join(", ")); }; e._said();
    function show() {
      var at = e._for || e; PORTAL.plot.goes(tip, at, hide); tip.textContent = ""; tip.appendChild(el("b", { text: title })); rows.forEach(function (l) { tip.appendChild(el("div", { text: l })); }); tip.hidden = false;
      var r = at.getBoundingClientRect(), w = tip.offsetWidth;
      tip.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px"; tip.style.top = Math.max(8, r.top - tip.offsetHeight - 8) + "px";
    }
    function hide() { tip.hidden = true; }
    e.addEventListener("pointerenter", show); e.addEventListener("pointerleave", hide); e.addEventListener("focus", show); e.addEventListener("blur", hide);
  }

  // ---- controls and frames
  // a short choice is a row of buttons with the chosen one lit, as on the page; a long one is a list
  var ICON = { columns: "M3 13V8M8 13V3M13 13V6", line: "M2 12l4-5 3 3 5-7", area: "M2 13V9l4-4 3 3 5-5v10z", amount: "M12 4.2A4.6 4.6 0 1 0 12 11.8M3 6.8h6M3 9.2h6", hours: "M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM8 4.8V8l2.2 1.6",
    resources: "M8 8a2.6 2.6 0 1 0 0-5.2A2.6 2.6 0 0 0 8 8zM3 13.5c.6-2.4 2.6-3.6 5-3.6s4.4 1.2 5 3.6" };
  function choice(list, value, fn, label) {
    var len = 0; list.forEach(function (o) { len += String(o[1]).length; });
    if (list.length >= 2 && list.length <= 4 && len <= 44 && list.every(function (o) { return String(o[1]).length <= 18; })) {
      var drawn = list.every(function (o) { return ICON[String(o[1]).toLowerCase()]; }), g = el("span", { cls: "seg sel-seg", role: "radiogroup", "aria-label": label });
      list.forEach(function (o) {
        var lit = String(o[0]) === String(value), b = el("button", { type: "button", cls: "seg-b sel-sg" + (lit ? " on" : ""), role: "radio", "aria-checked": lit ? "true" : "false" }, [el("span", { text: o[1] })]);
        if (drawn) b.insertAdjacentHTML("afterbegin", '<svg class="sel-ic" viewBox="0 0 16 16" aria-hidden="true"><path d="' + ICON[String(o[1]).toLowerCase()] + '"/></svg>');
        on(b, function () { if (!lit) fn(o[0]); }); g.appendChild(b);
      });
      return g;
    }
    var s = el("select", { cls: "mini", "aria-label": label });
    list.forEach(function (o) { var p = el("option", { value: o[0], text: o[1] }); if (String(o[0]) === String(value)) p.selected = true; s.appendChild(p); });
    s.addEventListener("change", held(function () { fn(s.value); }));
    return s;
  }
  function byMonth(value, fn, label, rows, none) { var has = {}; rows.forEach(function (r) { has[r[C.month]] = 1; }); return choice((none ? [[-1, none]] : []).concat(M.map(function (m, i) { return [i, monYear(m)]; }).filter(function (o) { return has[M[o[0]]] || o[0] === value; })), value, function (v) { fn(+v); }, label); }
  // ---- "Compare two months" in a file (step FX13; as a built-in page's file had it): a tile that says what changed between two months
  // lets the reader choose them, From and To on one line under its title, for that tile and that visit. Until then it compares what it
  // compared on the dashboard: the latest month with the one before, or with the same month a year before. The year to date compares two
  // stretches of months, so it offers no choice; a page's own "compare" panel keeps the page's one pair of months (`cmp`)
  function twoOf(p, id) {
    if (p.kind === "compare" && !p.own) return { a: cmp.a, b: cmp.b, page: 1 };
    if (!(p.kind === "compare" || (p.kind === "kpi" && p.form === "bridge")) || p.cmp === "ytd" || M.length < 2) return null;
    var u = ui[id] || {}, seen = {}, ms, last, was; if (u.two) return { a: u.two[0], b: u.two[1], own: 1 };
    if (p.two && p.two[0] in MI && p.two[1] in MI) return { a: MI[p.two[0]], b: MI[p.two[1]], own: 1 };      // chosen on the dashboard (step FX14)
    (p.cmp === "pick" ? now.all : now.rows).forEach(function (r) { seen[r[C.month]] = 1; }); ms = M.filter(function (m) { return seen[m]; }); if (!ms.length) return { a: -1, b: -1 };
    last = ms[ms.length - 1]; was = p.cmp === "yoy" ? (+last.slice(0, 4) - 1) + last.slice(4) : ms[ms.length - 2] || "";
    return { a: was in MI ? MI[was] : -1, b: MI[last], was: was, own: p.cmp === "pick" && was in MI ? 1 : undefined };
  }
  function twoPick(p, id) {
    var t = twoOf(p, id); if (!t) return [];
    function put(a, b) { if (t.page) { cmp.a = a; cmp.b = b; } else (ui[id] || (ui[id] = {})).two = [a, b]; draw(); }
    function none(v, w) { return v < 0 ? w ? monYear(w) : "\u2013" : ""; }
    return [named("From", byMonth(t.a, function (v) { put(v, t.b); }, "Compare from", now.all, none(t.a, t.was))), named("To", byMonth(t.b, function (v) { put(t.a, v); }, "Compare to", now.all, none(t.b, "")))];
  }
  function named(text, control) { return el("label", { cls: "by" }, [text, control]); }
  function frame(p, title, cap, body, controls) {
    return el("section", { cls: "panel wg " + (p.size || "") }, [el("div", { cls: "panel-head" }, [el("div", {}, [el("h4", { text: title }), el("p", { cls: "cap", text: cap })]), controls && controls.length ? el("div", { cls: "ctl" }, controls) : null]), body]);
  }
  function arrows(id, pg, n, count) {
    var pages = Math.max(1, Math.ceil(count / n)); if (pages < 2) return null;
    var a = el("button", { cls: "btn pg", type: "button", "aria-label": "Previous " + n, text: "‹" }), b = el("button", { cls: "btn pg", type: "button", "aria-label": "Next " + n, text: "›" });
    a.disabled = pg === 0; b.disabled = pg >= pages - 1; on(a, function () { set(id, "p", pg - 1); }); on(b, function () { set(id, "p", pg + 1); });
    return el("div", { cls: "pager rk-pager" }, [el("span", { cls: "count", text: digits(pg * n + 1) + " to " + digits(Math.min(count, pg * n + n)) + " of " + digits(count) }), a, b]);
  }
  function part(id, n, count) { var pg = Math.max(0, Math.min(opt(id, "p", 0), Math.ceil(count / n) - 1)); ui[id].p = pg; return pg; }

  // ---- the filter row, its lists and the line that says what is filtered
  function list(many, items, text, lit, fig, search, flip, clear) {
    var box = search ? el("input", { type: "search", id: "v-q", placeholder: "Search " + many, "aria-label": "Search " + many, value: typed }) : null, opts = el("div", { cls: "opts", role: "listbox", "aria-multiselectable": "true" });
    function fill() {
      opts.textContent = ""; var s = typed.toLowerCase(), n = 0;
      items.forEach(function (x) {
        var t = text(x[0]); if (search && s && t.toLowerCase().indexOf(s) < 0) return; if (++n > 200) return;
        var lit1 = lit(x[0]), b = el("button", { type: "button", cls: "opt" + (lit1 ? " on" : ""), role: "option", "aria-selected": lit1 ? "true" : "false" }, [el("span", { cls: "tick", text: lit1 ? "✓" : "" }), el("span", { cls: "ot", text: t }), el("span", { cls: "on2", text: fig(x[1]) })]);
        on(b, function (e) { e.stopPropagation(); flip(x[0]); }); opts.appendChild(b);
      });
      if (!n) opts.appendChild(el("div", { cls: "muted", style: "padding:8px", text: "No match." }));
      if (n > 200) opts.appendChild(el("div", { cls: "muted", style: "padding:8px", text: "Showing the first 200. Type to narrow." }));
    }
    if (box) { box.addEventListener("input", function () { typed = box.value; fill(); }); on(box, function (e) { e.stopPropagation(); }); }
    fill();
    var c = on(el("button", { type: "button", cls: "chipx clear", text: "Clear" }), function (e) { e.stopPropagation(); clear(); });
    var ok = on(el("button", { type: "button", cls: "chipx", text: "Done" }), function (e) { e.stopPropagation(); open = null; draw(); });
    return on(el("div", { cls: "pop" }, [box, opts, el("div", { cls: "popf" }, [c, ok])]), function (e) { e.stopPropagation(); });
  }
  // what a filter's list offers, as the app's (step VF2, F414): the names the other filters leave, each with how many rows it has, the most first, those ticked too; then the names
  // only another source has, as that one counts them; the months in their order
  function offers(k) {
    var isM = k === "month", tot = {}, l = [], more = [], at = {}, BR = !S.rows.length && SRCS.length > 0, d = DIM[k], by = BR ? chosenBy() : null;
    lines(isM, k).forEach(function (r) { var v = isM ? MI[r[C.month]] : r[C[k]]; if (v !== undefined) tot[v] = (tot[v] || 0) + 1; });
    if (!BR) (isM ? M : S.dims[k]).forEach(function (_, i) { if (tot[i] || (isM ? MS[i] : isOn(k, i))) l.push(at[i] = [i, tot[i] || 0]); }); if (!isM) l.sort(function (a, b) { return b[1] - a[1] || a[0] - b[0]; });
    SRCS.forEach(function (x) {
      var c = isM ? "month" : (x.S.dimsAll.filter(function (y) { return y.label.toLowerCase() === d.label.toLowerCase(); })[0] || {}).key, n = {}; if (!c) return;
      (BR ? inside(x, function () { settle(x, by, true); lay(x); return lines0(isM, c); }) : x.S.rows).forEach(function (r) { var v = r[x.C[c]]; n[v] = (n[v] || 0) + (r[x.C["~n"]] || 1); });
      Object.keys(n).sort(function (a, b) { return n[b] - n[a] || a - b; }).forEach(function (v) {
        var nm = isM ? v : x.S.dims[c][v], i; if (nm === "") return; i = isM ? MI[nm] : PORTAL.names.meet(S.dims[k], nm, d.sheet, x.DIM[c].sheet || 0)[0]; if (i === undefined) return; if (at[i]) { if (!at[i][1]) at[i][1] = n[v]; } else more.push(at[i] = [i, n[v]]); });
    });
    if (BR) { SRCS.forEach(function (x) { settle(x, by); }); Object.keys(isM ? MS : F[k] || {}).forEach(function (i) { if (!at[i]) more.push([+i, 0]); }); }
    l = l.concat(more); return isM ? l.sort(function (a, b) { return a[0] - b[0]; }) : l;
  }
  function filters() {
    var bar = el("div", { cls: "filters" });
    (M.length ? [{ key: "month", label: "Month", many: "months" }] : []).concat(S.filters).forEach(function (x) {
      var isM = x.key === "month", chosen = isM ? Object.keys(MS) : F[x.key] ? Object.keys(F[x.key]) : [];
      var text = !chosen.length ? "All" : chosen.length === 1 ? (isM ? monYear(M[chosen[0]]) : name(x.key, chosen[0])) : chosen.length + " " + x.many; if (saidOf(x.key)) text = saidOf(x.key).pill; else if (RANK[x.key]) text = rankSays(x.key) + (chosen.length ? ", " + text : "");
      var b = el("button", { type: "button", cls: "ddb" + (chosen.length ? " on" : ""), id: "dd-" + x.key, "aria-haspopup": "listbox", "aria-expanded": open === x.key ? "true" : "false" }, [el("em", { cls: "ddl", text: x.label }), el("span", { text: text })]);
      on(b, function (e) { e.stopPropagation(); open = open === x.key ? null : x.key; typed = ""; draw(); });
      var dd = el("div", { cls: "dd" }, [b]);
      if (open === x.key) {
        // a list offers only what the other filters leave; what is ticked always stays, so it can be unticked
        var items = offers(x.key);
        if (isM) {
          dd.appendChild(list("months", items, function (i) { return monYear(M[i]); }, function (i) { return !!MS[i]; }, digits, false, function (i) { if (MS[i]) delete MS[i]; else MS[i] = 1; reset(); draw(); }, function () { MS = {}; reset(); draw(); }));
        } else {
          if ((DIM[x.key] || {}).mine) { var OW = PORTAL.names.sorter(items.map(function (i) { return long(x.key, i[0]); }), DIM[x.key].mine); items.sort(function (a, b2) { return OW(long(x.key, a[0]), long(x.key, b2[0])); }); }      // (step FL2, D36) in the order of one's own
          dd.appendChild(list(x.many, items, function (k) { return long(x.key, k); }, function (k) { return isOn(x.key, k); }, digits, true, function (k) { tick(x.key, k); draw(); }, function () { delete F[x.key]; reset(); draw(); }));
        }
      }
      bar.appendChild(dd);
    });
    return bar;
  }
  function chips() {
    var line = el("div", { cls: "chips" }), any = false, held = false;
    function chip(text, label, fn) { any = true; line.appendChild(on(el("button", { cls: "chipx", type: "button", text: text + "  ✕", "aria-label": label }), fn)); }
    Object.keys(RANK).forEach(function (k) { var x = saidOf(k), l = DIM[k] ? DIM[k].label : x ? x.label : k; if (x) return; chip(l + ": " + rankSays(k), "Remove the filter " + l, function () { delete RANK[k]; reset(); draw(); }); });
    Object.keys(SAID).forEach(function (k) { var x = saidOf(k); if (!x) return; if (RANK[k]) { chip(x.label + ": " + x.text, "Remove the filter " + x.label, function () { delete RANK[k]; delete SAID[k]; delete F[k]; reset(); draw(); }); return; } if (filtRanks(k)) { chip(x.label + ": " + x.text + (filtStale() ? ", as it stood when this file was made" : ""), "Remove the filter " + x.label, function () { delete AN.F[k]; Object.keys(AN.X).forEach(function (m) { if (AN.X[m].of === k) delete AN.X[m]; }); delete RANK[k]; delete SAID[k]; delete F[k]; reset(); draw(); }); return; }
      if (!x.was) { any = true; if (!XF) held = true; line.appendChild(el("span", { cls: "chipx", text: x.label + ": " + x.text })); return; }
      chip(x.label + ": " + x.text, "Remove the filter " + x.label, function () { if (k === "month") MS = {}; else delete F[k]; reset(); draw(); }); });
    if (monthsOn() && !saidOf("month")) chip((monthsOn() === 1 ? "Month: " : "Months: ") + chosenIn(), "Remove the month filter", function () { MS = {}; reset(); draw(); });
    Object.keys(F).forEach(function (k) { if (!saidOf(k)) Object.keys(F[k]).forEach(function (ix) { chip(DIM[k].label + ": " + name(k, ix), "Remove filter " + DIM[k].label + " " + name(k, ix), function () { tick(k, ix); draw(); }); }); });
    if (GONE && S.steps.no) line.appendChild(el("span", { cls: "chipx", text: S.steps.no }));
    if (!any) { line.appendChild(el("span", { text: S.none })); return line; }
    if (monthsOn() || Object.keys(F).length || Object.keys(RANK).length || AN) line.appendChild(on(el("button", { cls: "chipx clear", type: "button", text: "Clear all" }), function () { F = {}; MS = {}; Object.keys(SAID).forEach(function (k) { if (RANK[k] || filtRanks(k)) delete SAID[k]; }); RANK = {}; AN = null; reset(); draw(); }));
    if (held) line.appendChild(el("span", { text: S.state.held || "This file holds these rows alone." }));      // what cannot be taken off here says why (F184)
    return line;
  }

  // ---- the panels
  var now = { rows: [], all: [] };
  // The what-if as chosen in the app (step FD3): its two sliders, standing where they stood when the file was written; dragging one moves
  // the figure as in the app (each figure times the product of the sliders, PORTAL.fileplay.what), Reset brings the real figures back.
  // Nothing of it is kept: the file opens on the sliders as written.
  var WV = {};
  function whatOf(p, id) { if (!p.what && !p.wf) return null; if (p.what && !WV[id]) WV[id] = (p.what.at || []).slice(); var w = p.what ? PORTAL.fileplay.what(p.what.levers, WV[id]) : { f: 1, said: [] }; if (p.wf) w = { f: w.f * p.wf.f, said: w.said.concat(p.wf.said) }; return w.said.length ? w : null; }      // `wf`: the what-if of the page's controllers as it stood (step VF1)
  function whatBar(p, id) {
    if (!p.what) return null; var at = WV[id] || (WV[id] = (p.what.at || []).slice()), any = false, ic = sv("svg", { "class": "icon", viewBox: "0 0 24 24", "aria-hidden": "true" });
    ["M4 18l5-6 4 3 7-9", "M15 6h5v5"].forEach(function (d) { ic.appendChild(sv("path", { d: d })); });
    var kids = [el("span", { cls: "wg-wlab" }, [ic, "What if"])];
    p.what.levers.forEach(function (L, i) {
      var v = +at[i] || 0; if (v) any = true;
      var out = el("output", { text: (v > 0 ? "+" : "") + v + "%" }), inp = el("input", { type: "range", min: "-50", max: "50", step: "1", value: String(v), "aria-label": L[1] + ", change in percent", style: "--p:" + (v + 50) + "%" });
      inp.addEventListener("input", function () { var x = +inp.value; out.textContent = (x > 0 ? "+" : "") + x + "%"; inp.style.setProperty("--p", (x + 50) + "%"); });
      inp.addEventListener("change", function () { at[i] = +inp.value; draw(); });
      kids.push(el("label", { cls: "wg-lever" + (v ? " on" : "") }, [el("span", { text: L[1] }), inp, out]));
    });
    if (any) kids.push(on(el("button", { type: "button", cls: "wg-wreset", text: "Reset", title: "Back to the real figures" }), function () { WV[id] = p.what.levers.map(function () { return 0; }); draw(); }));
    return el("div", { cls: "wg-what" + (any ? " on" : "") }, kids);
  }
  function whatLine(mk, wt, actual) { return el("div", { cls: "legend wg-wmleg" }, [el("span", {}, [el("i", { cls: "wg-wmk" }), "What if " + short(mk, wt) + " · really " + short(mk, actual) + ", " + signed(mk, wt - actual)])]); }
  function whatSaid(w) { return w ? " What if " + w.said.map(function (x) { return typeof x === "string" ? x : PORTAL.exact.word(x[0]) + " " + (x[1] > 0 ? "+" : "") + x[1] + "%"; }).join(" and ") + ": the real figures stay beside it." : ""; }
  // a panel with its what-if bar under its head, as the app puts it
  function withWhat(node, p, id) { var b = whatBar(p, id); if (!b || !node) return node; var ph = node.querySelector(":scope > .panel-head"); if (ph) node.insertBefore(b, ph.nextSibling); else node.appendChild(b); return node; }
  function tile(k, v, note) { return el("div", { cls: "tile" }, [el("div", { cls: "k", text: k }), el("div", { cls: "v", text: v }), el("div", { cls: "d", text: note || " " })]); }
  // A standard tile the reader chose to see as a pie, a ring or columns on the page is drawn so here too (the owner chose
  // "chosen form in HTML files"): the same members, the same clicks, the page's own classes, so it looks as it does there.
  var CHOSEN = { pie: 1, ring: 1, columns: 1, treemap: 1, funnel: 1, pareto: 1, waterfall: 1 };
  var PAL = ["var(--acc)", "var(--s2)", "var(--s3)", "var(--s4)", "var(--wg5)", "var(--wg6)", "var(--wg7)"];
  // does a part that is drawn stand below zero: of a form that keeps its largest apart (`n`), those and the rest together, as the app asks it
  function lowOf(all, n, sort) {
    var l = all.map(function (x) { return x[1] || 0; }).sort(function (a, b) { return b - a; }); n = n ? PORTAL.plot.apart(n, sort) : 0; if (n && l.length > n + 1) l = l.slice(0, n).concat(l.slice(n).reduce(function (a, b) { return a + b; }, 0));
    return l.some(function (v) { return v < 0; });
  }
  function chosen(p, id, mk, dim, all, total, rows, tw) {
    var kOf9 = kOf(dim);
    var title = (p.title || "Largest " + many(dim)) + (all.length ? " (" + all.length + ")" : ""), cap = "One of them shows only its figures.";
    if (!all.length) return frame(p, title, cap, el("p", { cls: "muted", text: EMPTY }));
    if (p.form === "columns" || p.form === "pareto") {
      var cb = colsOf(Object.assign({}, p, { by: dim, _wf: tw ? tw.f : null }), mk, rows, id, p.form); if (p.say) cb.appendChild(el("p", { cls: "wg-hint", text: p.say }));
      return frame(p, title, (p.form === "pareto" && adds(mk) ? "Largest first. " : "") + cap + whatSaid(tw), cb);
    }
    var ctl = [];      // Measure and By stand in the tile's one head (PORTAL.headDraw, step HD1)
    // the n largest apart and "All others" counted together, properly (a person in two of them counts once); n + 1 members are all shown
    var byV = p.sort ? all.slice().sort(function (a, b) { return b[1] - a[1]; }) : all;      // the largest are told by their figures, whatever order they stand in
    function fold(n, low) {      // low: those below zero too (a waterfall's steps down)
      n = isT(dim) ? Infinity : PORTAL.plot.apart(n, p.sort); var keep = low ? byV.slice().sort(function (a, b) { return (b[1] || 0) - (a[1] || 0); }) : byV.filter(function (x) { return x[1] > 0; }), top = asked(keep.length <= n + 1 ? keep : keep.slice(0, n), p.sort, dim, rows), inTop = {};
      top.forEach(function (x) { inTop[x[0]] = 1; });
      var out = top.map(function (x) { return { k: x[0], v: x[1], t: nm(dim, x[0]) }; }), rest = top.length < keep.length ? sum(rows.filter(function (r) { return !inTop[kOf(dim)(r)]; }), mk) : 0;
      if (rest > 0 || (low && rest)) out.push({ k: null, v: rest, t: "All others" });
      return out;
    }
    function tip(e, x, more) { hint(e, x.k != null ? lg(dim, x.k) : x.t, [whole(mk, x.v)].concat(more || [])); if (x.k != null) tap(e, goTo(dim, x.k)); else e.disabled = true; return e; }
    if (p.form === "treemap") {                                     // a box per member, its area its share of the whole
      var items = fold(14).sort(function (a, b) { return b.v - a.v; }), tsum = items.reduce(function (a, x) { return a + x.v; }, 0) || 1, cells = [];
      (function split(list, x, y, w, ht) {
        if (!list.length) return; if (list.length === 1) { cells.push([list[0], x, y, w, ht]); return; }
        var tot = list.reduce(function (a, v) { return a + v.v; }, 0), acc = list[0].v, i = 1;
        while (i < list.length - 1 && acc + list[i].v <= tot / 2) acc += list[i++].v;
        var f = acc / tot, a = list.slice(0, i), b = list.slice(i);
        if (w * 2.4 >= ht) { split(a, x, y, w * f, ht); split(b, x + w * f, y, w * (1 - f), ht); } else { split(a, x, y, w, ht * f); split(b, x, y + ht * f, w, ht * (1 - f)); }
      })(items, 0, 0, 100, 100);
      return frame(p, title, (adds(mk) ? "Each box is its share of the whole. " : "") + cap, el("div", { cls: "wg-tree" }, cells.map(function (c, i) {
        var x = c[0], b = el("button", { type: "button", cls: "wg-cell" + (x.k != null && lit(dim, x.k) ? " on" : "") + (c[3] < 9 || c[4] < 16 ? " small" : ""),
          style: "left:" + c[1].toFixed(3) + "%;top:" + c[2].toFixed(3) + "%;width:" + c[3].toFixed(3) + "%;height:" + c[4].toFixed(3) + "%;--o:" + (x.k == null ? 14 : Math.max(18, 58 - i * 4)) },
          [el("b", { text: x.t }), el("span", { text: short(mk, x.v) + " · " + share(x.v / tsum * 100) })]);
        return tip(b, x, [share(x.v / tsum * 100) + " of the whole"]);
      })), ctl);
    }
    if (p.form === "funnel") {                                      // the largest ten, each with its share of the one before
      var fa = asked(byV.filter(function (x) { return x[1] > 0; }), p.sort, dim, rows), fk = fa.slice(0, p.n || 10), fmax = Math.max.apply(null, fk.map(function (x) { return x[1]; }).concat([0])) || 1, fnote = [fa.length > fk.length ? "The " + fk.length + " " + whichOf(p, isT(dim) || (p.sort && p.sort.sort || p.sort) === "data") + " of " + digits(fa.length) + "." : "", PORTAL.plot.unsaid(all.filter(function (x) { return x[1] < 0; }).length)].filter(Boolean).join(" ");
      if (!fk.length) return frame(p, title, cap, el("p", { cls: "muted", text: "Nothing above zero to show under these filters." }), ctl);      // the app's own sentence (F215)
      return frame(p, title, "Each one against the one before. " + cap, el("div", { cls: "wg-body" }, [el("div", { cls: "wg-funnel" }, fk.map(function (x, i) {
        var prev = i ? fk[i - 1][1] : null, b = el("button", { type: "button", cls: "wg-fn" + (lit(dim, x[0]) ? " on" : "") }, [el("span", { cls: "lab", text: nm(dim, x[0]), title: nm(dim, x[0]) }),
          el("span", { cls: "wg-fnt" }, [el("i", { style: "width:" + Math.max(2, x[1] / fmax * 100).toFixed(2) + "%" })]), el("span", { cls: "val", text: short(mk, x[1]) }), el("span", { cls: "pct", text: prev ? share(x[1] / prev * 100) : "" })]);
        return tip(b, { k: x[0], v: x[1] }, [share(x[1] / fmax * 100) + " of the first"].concat(prev ? [share(x[1] / prev * 100) + " of the one before"] : []));
      })), fnote ? el("p", { cls: "wg-hint", text: fnote }) : null]), ctl);
    }
    if (p.form === "waterfall") {                                   // each one's part, step by step, up to the whole
      // over the months from the first to the last, each step the change on the month before, as the app's
      var MO = isT(dim), MW = dim === "month" ? "on the month before" : "on the one before", wf = MO ? all.map(function (x) { return { k: x[0], v: x[1], t: nm(dim, x[0]) }; }) : fold(10, true), level = 0, down = wf.some(function (x) { return x.v < 0; }) || MO, less = PORTAL.plot.less(S.meas[mk].label);
      var on9 = false, steps = wf.map(function (x) { if (x.v == null) return { x: x, from: level, to: level, none: true }; var first = MO && !on9, s = { x: x, from: first ? 0 : level, whole: first, d: MO && on9 ? PORTAL.exact.add(x.v, -level) : x.v }; on9 = true; level = MO ? x.v : PORTAL.exact.add(level, x.v); s.to = level; return s; });      // one with no figure is no step, as in the app (F435)
      var pts = [0].concat(steps.map(function (s) { return s.to; })), hi = Math.max.apply(null, pts), lo = Math.min.apply(null, pts), B0 = PORTAL.plot.base(lo), up = down ? PORTAL.plot.tone(true, less) : "var(--s2)", dn = PORTAL.plot.tone(false, less), yy = function (v) { return B0 + (v - lo) / ((hi - lo) || 1) * (84 - B0); };
      steps.push({ x: { k: null, v: level, t: MO ? "Ends at" : "Total" }, from: 0, to: level, whole: true, d: level });
      var wcols = el("div", { cls: "cols full wg-cols2", style: "--h:210px" }), wax = el("div", { cls: "axis" }); if (lo < 0) wcols.appendChild(el("i", { cls: "wg-zero", style: "bottom:" + yy(0) + "%" }));
      steps.forEach(function (st) {
        var a0 = Math.min(st.from, st.to), b0 = Math.max(st.from, st.to), y0 = yy(a0), y1 = yy(b0), low = b0 <= 0 && a0 < 0, c = el("button", { cls: "col abs" + (st.x.k != null && lit(dim, st.x.k) ? " on" : ""), type: "button" }, [el("span", { cls: st.whole ? "v v-end" : "v", style: PORTAL.plot.at(yy, low ? a0 : b0), text: MO && !st.whole && !st.none ? signed(mk, st.d) : short(mk, st.x.v) }),
          st.none ? null : el("div", { cls: "sg top" + (low ? " neg" : ""), "data-t": st.whole ? "at" : st.to < st.from ? "dn" : "up", style: "--c:" + (st.whole ? "var(--acc)" : st.to < st.from ? dn : up) + ";bottom:" + y0 + "%;height:" + Math.max(0.6, y1 - y0) + "%" })]);
        wcols.appendChild(tip(c, st.x, st.whole || st.none ? [] : [MO ? signed(mk, st.d) : "Up to here " + whole(mk, st.to)])); wax.appendChild(el("span", { text: st.x.t, title: st.x.k != null ? lg(dim, st.x.k) : st.x.t }));
      }); if (dim === "month") PORTAL.plot.months(wax, steps.map(function (s) { return String(s.x.k); })); else if (MO) PORTAL.plot.names(wax, steps.map(function (s) { return String(s.x.k); }), "time");
      return frame(p, title, "Each one's part, up to the total. " + cap, el("div", { cls: "wg-body" }, [el("div", { cls: "legend" }, [el("span", {}, [el("i", { "data-t": "at", style: "--c:var(--acc)" }), MO ? "Start and end" : "Total"]), el("span", {}, [el("i", { "data-t": "up", style: "--c:" + up }), MO ? "Up " + MW : down ? "Adds to it" : "Each one's part"]), down ? el("span", {}, [el("i", { "data-t": "dn", style: "--c:" + dn }), MO ? "Down " + MW : "Takes from it"]) : null]),
        el("div", {}, [PORTAL.plot.room(wcols), wax])]), ctl);
    }
    // a pie or a ring: the largest members and "All others", which together are the whole
    var most = isT(dim) ? Infinity : PORTAL.plot.apart(PAL.length, p.sort), keep = byV.filter(function (x) { return x[1] > 0; }), top = asked(keep.length <= most + 1 ? keep : keep.slice(0, most), p.sort, dim, rows), inTop = {};
    top.forEach(function (x) { inTop[x[0]] = 1; });      // the rest counted together, properly: a person in two of them counts once
    var rest = top.length < keep.length ? sum(rows.filter(function (r) { return !inTop[kOf(dim)(r)]; }), mk) : 0;
    var tones = toned(top.map(function (x) { return x[0]; }), p, dim), parts = top.map(function (x) { return { k: x[0], v: x[1], c: tones[x[0]], t: nm(dim, x[0]) }; }); if (rest > 0) parts.push({ k: null, v: rest, c: GREY, t: "All others" });
    var whole2 = parts.reduce(function (a, x) { return a + x.v; }, 0) || 1, NS = "http://www.w3.org/2000/svg", svg = doc.createElementNS(NS, "svg"), ring = p.form === "ring", R = 48, r0 = ring ? 29 : 0, at = 0;
    svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("class", "wg-pie");
    function pt(rad, f) { var a = f * 2 * Math.PI - Math.PI / 2; return (50 + rad * Math.cos(a)).toFixed(3) + " " + (50 + rad * Math.sin(a)).toFixed(3); }
    parts.forEach(function (x) {
      var f = x.v / whole2, a0 = at, a1 = at + Math.min(f, 0.99999), big = a1 - a0 > 0.5 ? 1 : 0, mid = (a0 + a1) * Math.PI - Math.PI / 2, out = parts.length > 1 ? 5 : 0; at += f;
      var g = doc.createElementNS(NS, "g"), path = doc.createElementNS(NS, "path"); g.setAttribute("class", "wg-sl"); g.setAttribute("style", "--dx:" + (Math.cos(mid) * out).toFixed(2) + "px;--dy:" + (Math.sin(mid) * out).toFixed(2) + "px");
      path.setAttribute("d", "M" + pt(R, a0) + "A" + R + " " + R + " 0 " + big + " 1 " + pt(R, a1) + (r0 ? "L" + pt(r0, a1) + "A" + r0 + " " + r0 + " 0 " + big + " 0 " + pt(r0, a0) : "L50 50") + "Z");
      path.setAttribute("class", "wg-slice" + (x.k != null && lit(dim, x.k) ? " on" : "")); path.setAttribute("style", "fill:" + x.c);
      hint(path, x.k != null ? lg(dim, x.k) : x.t, [whole(mk, x.v), share(f * 100) + " of the whole"]);
      if (x.k != null && goTo(dim, x.k)) { path.setAttribute("role", "button"); on(path, goTo(dim, x.k)); }
      g.appendChild(path); svg.appendChild(g);
    });
    var keys = el("div", { cls: "list wg-keys" }, parts.map(function (x) {
      var b = el("button", { cls: "wg-key" + (x.k != null && lit(dim, x.k) ? " on" : ""), type: "button" }, [el("i", { style: "--c:" + x.c }), el("span", { cls: "lab", text: x.t, title: x.t }), el("span", { cls: "val", text: short(mk, x.v) }), el("span", { cls: "pct", text: share(x.v / whole2 * 100) })]);
      if (x.k != null) tap(b, goTo(dim, x.k)); else b.disabled = true;
      return b;
    }));
    var disc = el("div", { cls: "wg-disc" }, [svg, ring ? PORTAL.plot.fit(el("div", { cls: "wg-mid" }, [el("b", { text: short(mk, total) }), el("span", { text: S.meas[mk].label })]), 58) : null]);
    return frame(p, title, (adds(mk) ? "Each one's share of the whole. " : "") + cap, el("div", { cls: "wg-rbox" }, [el("div", { cls: "wg-round" }, [disc, keys])]));
  }
  // ---- every other form of a KPI, drawn as itself (the owner chose "the rest of the chart types in downloaded files"): a heat
  // map, a scatter and a bubble chart, a gauge, a bullet, a figure with its trend, a radar, a histogram, a box and whisker, a
  // sunburst, a pivot table, a map, columns with a line, a combined chart, a line or an area over members, a slicer, a timeline,
  // a scorecard, a forecast to the year's end, what changed, and a text. The figures are counted as the page's engine counts
  // them (largest first, months in their order, the rest together where the page puts them together), drawn with the page's
  // own classes, and a click on a member filters the file. A panel: { kind: "kpi", form, m, m2, mz, by, by2, n, target, limit,
  // more, as0, cmp, pas, cf, note, land }.
  var SVGNS = "http://www.w3.org/2000/svg";
  function sv(tag, at) { var e = doc.createElementNS(SVGNS, tag); Object.keys(at || {}).forEach(function (k) { e.setAttribute(k, at[k]); }); return e; }
  var YRS = (function () { var y = {}; M.forEach(function (m) { if (m) y[m.slice(0, 4)] = 1; }); return Object.keys(y).length; })();
  // a date by its day, week, quarter or year (step CP1b, points C2 and C40): a grouping's key that names the field and its period, "month:q" (PORTAL.periods.dim), counted
  // here from the file's own months and days as the app counts it; `w` "-": the period without its year, "+": its year
  function tOf(dim) { return typeof dim === "string" && dim.indexOf(":") > 0 && dim.indexOf("\u0001") < 0 ? PORTAL.periods.part(dim) : null; }
  function isT(dim) { return dim === "month" || !!tOf(dim); }
  function timesIn(DM) {      // (`DM`: the groupings of the source in hand; a chart that goes deeper has a panel a level, one of several groupings names them joined)
    (function put(l) { (l || []).forEach(function (p) {
      if (p.dr) put(p.dr.at); [p.by, p.by2, p.split, p.rows, p.multi].concat(p.tb ? p.tb.dims.concat(p.tb.split) : []).forEach(function (w) { (sevOf(w) || [w]).forEach(function (v) {
        var t = tOf(v), P9 = PORTAL.periods, y; if (!t || DM[v] || (t.k !== "month" && !DM[t.k])) return; y = t.g === "y" || t.w === "+" ? "Year" : P9.word(t.g);
        Object.defineProperty(DM, v, { value: { key: v, label: t.k === "month" ? y : DM[t.k].label + ", " + PORTAL.exact.word(y), many: y === "Year" ? "years" : P9.many(t.g) } }); }); }); }); })(S.panels);
  }
  timesIn(DIM);
  function tFn(t) {
    var P9 = PORTAL.periods, y = (t.g === "w" || t.g === "d") && C["y_" + t.k] != null ? C["y_" + t.k] : -1, c = t.k === "month" ? C.month : C[t.k], names = t.k === "month" ? null : S.dims[t.k], seen = new Map();
    return function (r) { var n = y < 0 ? null : r[y], id = n == null ? "m" + r[c] : n, v = seen.get(id); if (v === undefined) seen.set(id, v = P9.of(P9.key(n != null ? P9.day(n) : names ? names[r[c]] : r[c], t.g), t.w)); return v; };
  }
  // the members of the file's own column in such a period, or null where the page cannot filter by them (a week of a column kept by its months)
  function tRaw(dim, k) {
    var t = tOf(dim), P9 = PORTAL.periods, names = t.k === "month" ? M : S.dims[t.k]; if ((t.g === "w" || t.g === "d") && P9.holds(names) !== "d") return null;
    return names.map(function (n, i) { return P9.of(P9.key(n, t.g), t.w) === k ? i : -1; }).filter(function (i) { return i >= 0; });
  }
  // several groupings of a chart that has no colours are one (`by`: their keys joined): a member is one combination of them, as in the app (step VF2)
  function sevOf(dim) { return typeof dim === "string" && dim.indexOf("\u0001") > 0 ? dim.split("\u0001") : null; }
  function kOf(dim) { var D = sevOf(dim); if (D) { D = D.map(kOf); return function (r) { return D.map(function (f) { return f(r); }).join("\u0001"); }; } var t = tOf(dim); if (t) return tFn(t); var c = dim === "month" ? C.month : C[dim]; return function (r) { return r[c]; }; }
  function eachOf(dim, k, fn) { var D = sevOf(dim), P = String(k).split("\u0001"); return D.map(function (d, j) { return fn(d, P[j]); }).join(" \u00b7 "); }
  function nm(dim, k) { return dim === "@" ? PORTAL.beside.name(k) : k === "~" ? "All others" : sevOf(dim) ? eachOf(dim, k, nm) : tOf(dim) ? PORTAL.periods.short(k, YRS > 1) : dim === "month" ? (YRS > 1 && k ? mon(k) + " " + k.slice(2, 4) : mon(k)) : name(dim, k); }
  function lg(dim, k) { return dim === "@" ? PORTAL.beside.name(k) : k === "~" ? "All others" : sevOf(dim) ? eachOf(dim, k, lg) : tOf(dim) ? PORTAL.periods.name(k) : dim === "month" ? monYear(k) : long(dim, k); }
  function lit(dim, k) { var D = k === "~" ? null : sevOf(dim); if (D) { var P = k.split("\u0001"); return D.every(function (d, j) { return lit(d, P[j]); }); }
    if (tOf(dim)) { var l = k === "~" ? null : tRaw(dim, k), t9 = tOf(dim).k; return !!l && l.length > 0 && l.every(function (i) { return t9 === "month" ? !!MS[i] : isOn(t9, i); }); }
    return k !== "~" && (dim === "month" ? !!MS[MI[k]] : isOn(dim, k) && !byRule(dim)); }
  // names a rule of the dashboard lets through (all but these, begins with) are not lit on its own charts, as in the app; a chart of another source lights those it has
  function byRule(dim) { return !AT && !!saidOf(dim); }
  // a chart that goes deeper by a click (`dr`, step VF2, F516): `DEEP` while it is drawn: a click on a mark goes a level down, at its last level it shows only that member with those gone through
  var DEEP = null;
  function goTo(dim, k) { if (DEEP && k !== "~") { var D9 = DEEP; return function () { if (D9.path.length < D9.dims.length - 1) down(D9.id, D9.path.concat([k])); else choose(D9.path.concat([k]).map(function (x, j) { return [D9.dims[j], x]; })); }; } var D8 = sevOf(dim); if (tOf(dim)) return k === "~" || !(tRaw(dim, k) || []).length ? null : function () { choose([[dim, k]]); }; return k === "~" ? null : D8 ? function () { choose(D8.map(function (d, j) { return [d, k.split("\u0001")[j]]; })); } : dim === "month" ? function () { monthOnly(MI[k]); } : function () { only(dim, +k); }; }
  function many(dim) { return sevOf(dim) ? "combinations" : dim === "month" ? "months" : (DIM[dim] || {}).many || dim; }
  function label(dim) { return sevOf(dim) ? sevOf(dim).map(label).join(" and ") : dim === "month" ? "Month" : (DIM[dim] || {}).label || dim; }
  // several members at once (a cell of a heat map or a pivot): each becomes the only one of its grouping; the same click releases them
  function choose(pairs) { var by = membersOf(pairs); if (by) (AT ? farPick : pick)(by, pairs.some(function (x) { return x[0] === "month" && !(x[1] in MI); })); }
  // what is pressed as the groupings of the file and their members: a quarter is its months (step CP1b); the rows without a month: no filter holds them, as in the app (step VF2). null: nothing to filter by
  function membersOf(pairs) {
    var by = {}, no = false; pairs.forEach(function (x) {
      var t = tOf(x[0]), k = t ? t.k : x[0], l = t ? tRaw(x[0], x[1]) : k === "month" ? [MI[x[1]]] : [+x[1]]; if (!t && k === "month" && !(x[1] in MI)) return;
      if (!l) { no = true; return; } by[k] = by[k] ? by[k].filter(function (i) { return l.indexOf(i) >= 0; }) : l; });
    return no || !Object.keys(by).length || Object.keys(by).some(function (k) { return !by[k].length; }) ? null : by;
  }
  function pick(by, part) {      // `part`: more was pressed than can be filtered by, so the same press never lets go
    var all = !part && Object.keys(by).every(function (k) { return same(k === "month" ? MS : F[k], by[k]); });
    Object.keys(by).forEach(function (k) { var o = {}; by[k].forEach(function (i) { o[i] = 1; }); if (k === "month") MS = all ? {} : o; else if (all) delete F[k]; else F[k] = o; });
    reset(); draw();
  }
  function tap(e, fn) { if (fn) on(e, fn); else if (e.tagName === "BUTTON") e.disabled = true; return e; }
  // one measure per member of a grouping: largest first, months in their order; with keep, the keep largest apart and the rest
  // together ("~"), counted properly (a person in two of them counts once). A count of people leaves out members with none.
  // People by country, type, CoE...: each person once, under the member of their latest month (S.once names those groupings).
  function hasFig(rows, mk, dim) { var M = S.meas[mk], c = M.sum || M.avg ? C[M.sum || M.avg] : -1, key = kOf(dim), got = null; if (M.made) { var A9 = sums(rows, key, M.a), B9 = sums(rows, key, M.b); return function (k) { return !PORTAL.figures.hollow(M.made, PORTAL.figures.worked(M.made, A9[k], B9[k]), A9[k], B9[k]); }; } return function (k) { if (c < 0) return true; if (!got) { got = {}; rows.forEach(function (r) { var v = r[c]; if (Array.isArray(v) ? v[1] : v != null) got[key(r)] = 1; }); } return !!got[k]; }; }
  function gapOf(v, keys) { var g = null; keys.forEach(function (k) { if (k !== "~" && v[k] == null) (g = g || {})[k] = 1; }); return g; }      // the members with no figure (`sums`), a gap in a line and an area
  function fig(rows, mk, dim, keep, ord) {
    var key = kOf(dim), home = S.meas[mk].distinct === "person" && (S.once || []).indexOf(dim) >= 0, v = home ? once(rows, dim) : sums(rows, key, mk), ks = isT(dim) ? Object.keys(v).sort() : (keep ? ranked(v) : asked(ranked(v), ord, dim, rows)).map(function (x) { return x[0]; });
    if (counted(mk)) ks = ks.filter(function (k) { return v[k] > 0; });
    if (keep && !isT(dim) && ks.length > keep + 1) {
      var inTop = {}, by0 = ks.slice().sort(function (x, y) { return (v[y] || 0) - (v[x] || 0); }), lo9 = ord && ord.tl ? lowest(ks, function (k) { return v[k]; }, keep) : null, rest = lo9 ? ks.filter(function (k) { return lo9.indexOf(k) < 0; }) : by0.slice(keep); by0 = lo9 || by0.slice(0, keep); ks = ks.filter(function (k) { return by0.indexOf(k) >= 0; }); ks.forEach(function (k) { inTop[k] = 1; });
      v["~"] = home ? rest.reduce(function (t, k) { return t + v[k]; }, 0) : sum(rows.filter(function (r) { return !inTop[key(r)]; }), mk); ks.push("~");
    }
    if (keep && ord && !isT(dim)) ks = asked(ks.map(function (k) { return [k, v[k]]; }), ord, dim, rows).map(function (x) { return x[0]; });
    return { keys: ks, v: v, total: sum(rows, mk) };
  }
  // two groupings: a member of the first per row, of the second per column (the keep2 largest apart, the rest together)
  function grid2(rows, mk, A, B, keep2, ord) {
    var qa = fig(rows, mk, A, 0, ord), qb = fig(rows, mk, B, keep2, ord === "data" ? "data" : ""), top = {}, ka = kOf(A), kb = kOf(B);
    qb.keys.forEach(function (k) { if (k !== "~") top[k] = 1; });
    var other = qb.keys.indexOf("~") >= 0, colOf = function (r) { var b = kb(r); return !other || top[b] ? b : "~"; };
    return { rows: qa.keys, cols: qb.keys, v1: qa.v, v2: qb.v, total: qa.total, cell: sums(rows, function (r) { return ka(r) + "|" + colOf(r); }, mk) };
  }
  function SPARK() { var s = sv("svg", { "class": "icon", viewBox: "0 0 24 24", "aria-hidden": "true" }); ["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z", "M19 16l.7 2 .2.1 2 .7-2 .7-.2.1-.7 2-.7-2-.2-.1-2-.7 2-.7.2-.1z"].forEach(function (d) { s.appendChild(sv("path", { d: d })); }); return s; }
  // a legend whose words put their colour away and bring it back, as in the app (point C4): list [[colour, words, key]]
  function legendKeys(id, list) { var hid = hidOf(id), all = list.map(function (x) { return x[2]; }); return el("div", { cls: "legend" }, list.map(function (x) { return lwordOf(id, hid, all)(el("span", {}, [el("i", { style: "--c:" + x[0] }), x[1]]), null, x[2], x[3] || x[1]); })); }
  // the colours a reader put away: those put away on the dashboard when the page was made first (`hid`, by name; step VF2, F516)
  function hidOf(id) { var u = ui[id] || (ui[id] = {}), p = p0(id); if (!u.hid) { u.hid = {}; (p.hid || []).forEach(function (x) { var k = /^(~|=\d+)$/.test(x) || !p.split && !(p.tb || {}).split ? x : OWNIO.find(p.split || p.tb.split, plainName(x)); if (k !== null) u.hid[k] = 1; }); } return u.hid; }
  function plainName(x) { var a = PORTAL.filters.away(x); return a === null ? x : a; }
  function lwordOf(id, hid, all) { return function (n, d, k, name, every) { return PORTAL.beside.key(n, hid, k, name, function (x) { on(x, function () { PORTAL.beside.flip(hid, k, every || all); draw(); }); }); }; }
  // the figures without the colours put away; what does not add up is counted again over the lines that still show
  function cutOf(q, id, rows, mk, A, sp, less) {
    return Object.assign(PORTAL.beside.cut(q, Object.assign({}, hidOf(id), less), q.ms || adds(mk) ? null : function (on1) { var kb = kOf(sp), i1 = {}, a1 = {}; on1.forEach(function (k) { i1[k] = 1; }); q.keys2.forEach(function (k) { a1[k] = 1; }); var l = rows.filter(function (r) { var k = kb(r); return i1[a1[k] ? k : "~"]; }), f = fig(l, mk, A, 0); return { v1: f.v, total: f.total }; }), { hid: hidOf(id) });
  }
  function awayOf(q, sp) { return q.off ? el("p", { cls: "wg-hint wg-away", text: PORTAL.beside.left(q, function (k) { return lg(sp, k); }) }) : null; }
  function legendOf(list) { return el("div", { cls: "legend" }, list.map(function (x) { return el("span", {}, [el("i", x[2] ? { cls: x[2] } : { "data-t": x[3], style: "--c:" + x[0] }), x[1]]); })); }
  function cut(list, n, id) { var pg = part(id, n, list.length); return { pg: pg, shown: list.slice(pg * n, pg * n + n), more: arrows(id, pg, n, list.length) }; }
  // a chart by a grouping and split by another, counted as the app counts it: the members it is split by ranked by the chart's own measure under the
  // filters in force, the four largest apart (all of them where there are five) and the rest together; their colours in that order (F109)
  function cubeOf(rows, mk, A, sp, keep, ord, wide) {      // `wide`: how many of the colours stand apart, a heat map's columns twelve
    var q = fig(rows, mk, A, keep, ord), most = wide || PORTAL.plot.apart(4, ord), ka = kOf(A), inA = {}, all = {}, v2 = {}, keys2 = [], cell = {}, kb, inB = {};
    if (sp) {
      kb = kOf(sp); q.keys.forEach(function (k) { inA[k] = 1; }); all = sums(rows, kb, mk); keys2 = isT(sp) ? Object.keys(all).sort() : ranked(all).map(function (x) { return x[0]; });
      if (!isT(sp) && keys2.length > most + 1) keys2 = keys2.slice(0, most).concat("~"); if (ord === "data" && !isT(sp)) keys2.sort(PORTAL.plot.inData); if (ord && typeof ord === "object") { var o2 = PORTAL.order.for2(ord); if (o2.sort !== "value" || o2.up) keys2 = arranged(keys2, o2, [sp], function (k) { return all[k]; }, rows); } keys2.forEach(function (k) { inB[k] = 1; });
      cell = sums(rows, function (r) { var a = ka(r), b = kb(r); return (inA[a] ? a : "~") + "|" + (inB[b] ? b : "~"); }, mk);
    }
    return { keys1: q.keys, keys2: keys2, v1: q.v, v2: sp ? all : v2, cell: cell, total: sum(rows, mk), low: q.keys.some(function (k) { return q.v[k] < 0; }) || Object.keys(cell).some(function (k) { return cell[k] < 0; }) };
  }
  // the colours of a chart's members, in their order; one the reader chose for a member stays its own
  function toned(keys, p, dim) { var out = {}, i = 0; keys.forEach(function (k) { var c = k === "~" ? GREY : PORTAL.plot.shade(PAL, i++), own = (p.colors || {})[lg(dim, k)]; out[k] = own && TONE_OK.test(String(own)) ? own : c; }); return out; }
  function mOf(mk) { return { label: S.meas[mk].label, fmt: function (v) { return short(mk, v); }, full: function (v) { return whole(mk, v); } }; }
  function signedOf(m) { var s = function (f) { return function (v) { return (v >= 0 ? "+" : "-") + f(Math.abs(v)); }; }; return { label: m.label, fmt: s(m.fmt), full: s(m.full) }; }
  // columns, a line, an area, the columns with a line and the running share: the app's own drawing (PORTAL.colDraw, widgets/coldraw.js)
  var DRAWN = null, MIXED = null, AIMED = { columns: 1, line: 1, area: 1, combo: 1 };
  function colsOf(p, mk, rows, id, kind) {
    if (!DRAWN) DRAWN = PORTAL.colDraw({ h: el, text: function (d, k, long) { return (long ? lg : nm)(d, k); }, text1: function (d, k, long) { return (long ? lg : nm)(d.dims[0], k); }, colours: function (keys, d) { return toned(keys, d, d.split); },
      legend: function (d, dim, keys, col) { return legendKeys(d.id, keys.map(function (k) { return [col[k], nm(dim, k) + (d.v2 ? " \u00b7 " + d.v2[k] : ""), k, lg(dim, k)]; })); }, word: function (n, d, k, name, all) { return lwordOf(d.id, hidOf(d.id), all)(n, d, k, name); }, aimed: function (d) { return !!AIMED[d.form]; }, good: good, aim: function (d, m) { return (d.limit ? "limit " : "target ") + m.fmt(d.target); },
      signed: function (m, v) { return (v >= 0 ? "+" : "-") + m.fmt(Math.abs(v)); }, signedOf: signedOf,
      page: part, pager: arrows, height: function (d) { return d.tall === "low" ? 140 : 210; }, on: function (d, k) { return lit(d.dims[0], k); }, click: function (d, k) { return goTo(d.dims[0], k); }, tip: hint, press: function (e, fn) { if (fn) on(e, fn); }, monYear: monYear });
    var A = p.by, sp = p.split && p.split !== "none" && DIM[p.split] && p.split !== A ? p.split : "", q = cubeOf(rows, mk, A, sp, p.top || 0, kind === "pareto" ? "" : p.sort), line = null, wim = null, say = "";
    var keep9 = sp ? null : lowOut(p, rows, kOf(A)); if (keep9) q.keys1 = q.keys1.filter(keep9); if (p.count) q.keys1 = q.keys1.filter(function (k) { return k === "~" || q.v1[k]; });      // a list that counts its members lists those it counts, as in the app
    if (!q.keys1.length) return el("div", { cls: "wg-body" }, [el("p", { cls: "muted", text: EMPTY })]);
    var d = { id: id, form: kind, dims: [A], split: sp, mode: p.mode || "", n: p.n || 0, sort: p.sort, target: p.target > 0 ? p.target : null, limit: p.limit, lab: p.lab === "bars" ? "" : p.lab, sc: p.sc, trend: p.trend, ta: p.ta, ax: p.ax, sln: p.sln, colors: p.colors, v2: p.sy ? totals9(q, mk) : null, _hi: p._hi, tall: p._hi != null ? "low" : "" }, as = kind === "combo" || kind === "pareto" ? "columns" : kind, IN = PORTAL.plot.instead(as, q.low || (p.xm && p.xm.some(function (k) { var v = fig(rows, k, A, 0).v; return Object.keys(v).some(function (x) { return v[x] < 0; }); })), { split: !!sp && !p.sy, full: p.mode === "full" });
    if (IN) { as = IN.form; d.form = IN.form; d.mode = IN.mode; say = IN.say; }
    if (p._wf != null) { wim = {}; q.keys1.forEach(function (k) { wim[k] = (q.v1[k] || 0) * p._wf; }); d._wim = wim; d._wimT = q.total * p._wf; }
    q.m = mOf(mk); if (p.sy) { q = PORTAL.beside.years(q, PORTAL.periods.all(p.sy), q.m); d.mode = kind === "columns" ? "side" : ""; } if (p.xm) { q = besides(q, rows, p, A); d.split = "@"; d.mode = kind === "columns" ? "side" : ""; d.target = null; }
    if (calcOn(p, mk, A)) { calcOf(p, mk, A, q); if (!q.keys1.length) return el("div", { cls: "wg-body" }, [el("p", { cls: "muted", text: calcNone(p.calc, A) })]); }
    if (as === "line" || as === "area") {                             // a member with no figure at all is a gap, never a point at 0 (F435): the app's `blanks`
      var gc = null, g1 = null; if (d.split) q.keys1.forEach(function (a) { q.keys2.forEach(function (b) { var v = q.cell[a + "|" + b]; if (v === null || (q.ms && v === undefined)) (gc = gc || {})[a + "|" + b] = 1; }); });
      g1 = q.ms ? null : gapOf(q.v1, q.keys1); if (q.ms && gc) q.keys1.forEach(function (a) { if (q.keys2.every(function (b) { return gc[a + "|" + b]; })) (g1 = g1 || {})[a] = 1; });
      if (g1 || gc) { q.gap = g1 || {}; q.gapc = gc || {}; }
      if (q.keys1.every(function (k) { return q.v1[k] == null && !q.keys2.some(function (b) { return q.cell[k + "|" + b] != null; }); })) return el("div", { cls: "wg-body" }, [el("p", { cls: "muted", text: "No figure to show under these filters." })]);      // every place a gap: said as the app says it, never an empty frame (step VF1)
    }
    if (kind === "combo") { line = { m: mOf(p.m2), v1: fig(rows, p.m2, A, 0).v }; line.gap = gapOf(line.v1, q.keys1); }
    if (kind === "pareto") { var run = 0, cum = {}; q.keys1.forEach(function (k) { run += q.v1[k] || 0; cum[k] = q.total ? run / q.total * 100 : 0; }); line = { m: { label: "Running share", fmt: share, full: function (v) { return share(v) + " of the total, with the larger ones before it"; } }, v1: cum }; }
    if (d.split) { var q0 = q; q = cutOf(q, id, rows, mk, A, sp); var ln9 = as === "columns" && !d.mode && !q.ms ? PORTAL.axes.lineOf(d, q.keys2, function (k, b) { return lg(k, b); }) : null; if (ln9 != null) q.lv = cutOf(q0, id, rows, mk, A, sp, PORTAL.axes.one(ln9)).v1; } q.hid = hidOf(id);      // (one member as a line: the total over a stack is of its columns alone)
    var body = DRAWN(d, id, q, as, line); if (say) body.appendChild(el("p", { cls: "wg-hint", text: say }));
    return body;
  }
  function totals9(q, mk) { var o = {}; q.keys2.forEach(function (b) { o[b] = short(mk, q.v2[b] === undefined ? null : q.v2[b]); }); return o; }      // years beside each other: each with its own total in the legend
  // small charts, one for each of the largest members of a grouping, all on one scale (step VF2, F627); a mark shows only its own and the chart's member, as in the app
  function manyOf(p, mk, rows, id, f) {
    var key = kOf(p.multi), all = fig(rows, mk, p.multi, 0).keys.filter(function (k) { return k !== "~"; }), top = 0, was = DEEP, subs = all.slice(0, 6).map(function (k) {
      var rs = rows.filter(function (r) { return String(key(r)) === String(k); }), q9 = fig(rs, mk, p.by, 0), v = calcOf(p, mk, p.by, { keys1: q9.keys, v1: q9.v, total: q9.total }, function (r) { return String(key(r)) === String(k); }).v1; Object.keys(v).forEach(function (a) { top = Math.max(top, v[a] || 0); }); return { k: k, rows: rs, any: Object.keys(v).some(function (a) { return v[a] != null; }) }; });
    if (!subs.length) return el("p", { cls: "muted", text: EMPTY }); p._many = all.length;
    try { return el("div", { cls: "wg-multi" }, subs.map(function (s) { DEEP = { id: id, path: [s.k], dims: [p.multi, p.by] }; return el("div", { cls: "wg-mini" }, [el("b", { text: nm(p.multi, s.k), title: lg(p.multi, s.k) }), s.any ? colsOf(Object.assign({}, p, { multi: "", top: 0, _hi: top }), mk, s.rows, id + "-" + s.k, f) : el("p", { cls: "muted", text: "Nothing here." })]); })); } finally { DEEP = was; }
  }
  // what a calculation makes of a chart's figures (`calc`, step VF2, F628), by the app's one rule; over a grouping only a share. A measure that does not add up has no running total
  function calcOn(p, mk, by) { var c = p.calc; return c && (c === "share" ? adds(mk) : isT(by) && (adds(mk) || !/^(run|ytd|ytdy|avg)$/.test(c))) ? c : ""; }
  function calcK(mk) { var pm = function (f) { return function (v) { return (v >= 0 ? "+" : "-") + f(Math.abs(v)); }; }; return { pct: { label: "Share", fmt: share, full: function (v) { return share(v) + " of the total"; } }, spct: { label: "Change", fmt: pm(share), full: pm(share) },
    signed: function (m) { return { label: m.label, fmt: pm(m.fmt), full: pm(m.full) }; }, year: monYear, mon: mon, at: null }; }
  function calcOf(p, mk, by, q, of) { var c = calcOn(p, mk, by), K; if (!c) return q; q.m = q.m || mOf(mk); K = calcK(mk); if (now.so) K.so = function (keys) { return now.so(keys, of); }; return PORTAL.figures.derive(c, q, K); }
  function oneOf(p, mk, rows) {      // one figure's: { v, m, sub }
    var c = p.calc, q = fig(rows, mk, "month", 0), K = calcK(mk), whole9 = function (l) { return sums(l, function () { return "t"; }, mk).t; }; if (c === "avg" && !adds(mk)) c = ""; K.at = function (T) { return whole9(rows.filter(function (r) { return T[r[C.month]]; })); };
    return c ? PORTAL.figures.one(c, { keys1: now.mon || q.keys, v1: q.v, m: mOf(mk) }, whole9(rows), K) : { v: sum(rows, mk), m: mOf(mk), sub: "" };
  }
  function calcNone(c, by) { var t = tOf(by); return PORTAL.figures.none(c, !!t && t.g !== "m") || EMPTY; }
  // two or three measures beside each other, as the app puts them (PORTAL.beside)
  function besides(q, rows, p, A) {
    var far = PORTAL.beside.rest(q), key = kOf(A);
    return PORTAL.beside.cube(q, p.xm.map(function (k) { var v = fig(rows, k, A, 0).v; if (far) v["~"] = sum(rows.filter(function (r) { return far(key(r)) === "~"; }), k); return { m: mOf(k), v1: v }; }));
  }

  // a target (more is better) or a limit (less is better), and whether a figure is on the right side of it
  function aimOf(p, mk) { return p.target == null ? "" : (p.limit ? "limit " : "target ") + short(mk, p.target); }
  function good(p, v) { return p.target == null ? true : PORTAL.goal.met(v, p.target, p.limit); }
  function figure(p, mk, v, rows) {      // `rows`: the lines it counts, so a joined figure says how much of its source it covers (point F349)
    if (p._wf != null && v != null) return el("div", { cls: "wg-fig" }, [el("b", { text: short(mk, v * p._wf) }), el("span", { text: whole(mk, v * p._wf) + " · what if · really " + short(mk, v) + " · " + signed(mk, v * p._wf - v) })]);      // the what-if's figure (step FD3)
    var t = p.target && v != null ? " · " + PORTAL.goal.share(v, p.target, share) + " of the " + aimOf(p, mk) : "";
    return el("div", { cls: "wg-fig" }, [el("b", { text: short(mk, v) }), el("span", { text: [whole(mk, v), (rows && S.meas[mk].seen ? covered(mk, rows) : "") || span()].filter(Boolean).join(" · ") + t })]);
  }
  // a shape or an icon tile (plan step OL-3d), from plain values (PORTAL.fxFile's `shape`): the marks of its finished outline, each
  // value read by one fixed pattern (a mark's kind, its geometry, a colour, a number), drawn still; its words over it. No canvas here
  var SH_GEO = { path: ["d"], rect: ["x", "y", "width", "height", "rx", "ry"], circle: ["cx", "cy", "r"], ellipse: ["cx", "cy", "rx", "ry"], line: ["x1", "y1", "x2", "y2"], polygon: ["points"], polyline: ["points"] };
  var SH_D = /^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s-]{1,6000}$/, SH_N = /^-?\d{0,7}(\.\d{1,6})?(e-?\d{1,2})?$/, SH_C = /^(none|rgba?\(\d{1,3},\d{1,3},\d{1,3}(,(0|1|0?\.\d{1,4}))?\))$/, SH_T = /^[a-zA-Z0-9(),.\s-]{0,400}$/, SH_E = /^(butt|round|square|miter|bevel|nonzero|evenodd)$/;
  function shapeOf(q) {
    var num = function (v, d) { v = +v; return isFinite(v) ? v : d; }, vb = (Array.isArray(q.vb) ? q.vb : []).map(function (v) { return num(v, 0); }); if (vb.length !== 4 || !(vb[2] > 0) || !(vb[3] > 0)) return null;
    var w = Math.max(8, Math.min(2400, num(q.w, 96))), hh = Math.max(8, Math.min(2400, num(q.h, 96))), s = sv("svg", { viewBox: vb.join(" "), "aria-hidden": "true" });
    s.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    q.els.slice(0, 60).forEach(function (e) {
      if (!Array.isArray(e) || !SH_GEO[e[0]] || !e[1] || typeof e[1] !== "object") return; var at = {}, ok = true;
      SH_GEO[e[0]].forEach(function (k) { var v = e[1][k]; if (v == null) return; v = String(v); if (k === "d" || k === "points" ? SH_D.test(v) : SH_N.test(v)) at[k] = v; else ok = false; });
      if (!ok) return;
      if (e[2] && SH_T.test(String(e[2]))) at.transform = String(e[2]);
      at.fill = SH_C.test(String(e[3])) ? e[3] : "none"; at.stroke = SH_C.test(String(e[4])) ? e[4] : "none"; at["stroke-width"] = String(Math.max(0, Math.min(200, num(e[5], 1))));
      if (e[6] && /^[\d., ]{1,60}$/.test(String(e[6]))) at["stroke-dasharray"] = String(e[6]);
      if (SH_E.test(String(e[7]))) at["stroke-linecap"] = e[7]; if (SH_E.test(String(e[8]))) at["stroke-linejoin"] = e[8]; if (SH_E.test(String(e[12]))) at["fill-rule"] = e[12];
      at["fill-opacity"] = String(Math.max(0, Math.min(1, num(e[9], 1)))); at["stroke-opacity"] = String(Math.max(0, Math.min(1, num(e[10], 1)))); at.opacity = String(Math.max(0, Math.min(1, num(e[11], 1))));
      s.appendChild(sv(e[0], at));
    });
    var box = el("div", { cls: "v-thing v-shape", style: "position:relative;margin:0 auto;max-width:100%;width:" + w + "px;aspect-ratio:" + w + " / " + hh + (q.rot ? ";transform:rotate(" + Math.max(-360, Math.min(360, num(q.rot, 0))) + "deg)" : "") }, [s]);
    if (q.t) {
      var ts = Array.isArray(q.ts) ? q.ts : [], st = "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;white-space:pre-line;padding:8%;box-sizing:border-box;text-align:" + (/^(left|right|center)$/.test(String(ts[2])) ? ts[2] : "center") + ";font-size:" + Math.max(6, Math.min(200, num(ts[0], 16))) + "px;font-weight:" + (/^[1-9]00$/.test(String(ts[3])) ? ts[3] : "400") + (SH_C.test(String(ts[1])) && ts[1] !== "none" ? ";color:" + ts[1] : "");
      box.appendChild(el("div", { cls: "v-shw", style: st, text: String(q.t) }));
    }
    return box;
  }
  var BORD = null;      // the borders a filled map is drawn from, read once (step CP2b)
  var FORM = {
    // the one text and the one picture of a tile (plan step OL2), from plain values (PORTAL.fxFile): each paragraph its role (a heading,
    // a bullet, a numbered step, a figure, a statement, the line under it, a pill) drawn by the stylesheet's own rules of a text's roles,
    // its words with the look each carries; a picture at its own size, cropped as kept. Any other tile of words: its note
    text: function (p) {
      var n, at = 0;
      if (Array.isArray(p.paras)) {
        var tx = el("div", { cls: "cv-t", style: p.ns || "" });
        p.paras.forEach(function (q) {
          var r = String(q[0] || ""), e = el("p", { style: q[1] || "" }), holder = e; if (r) e.setAttribute("data-r", r);
          if (r === "n") e.appendChild(el("span", { cls: "cv-n", text: String(++at) })); else at = 0;
          if (r === "go") { holder = el("span", { cls: "cv-go" }); e.appendChild(holder); }
          (q[2] || []).forEach(function (x) { holder.appendChild(el("span", { style: x[1] || "", text: x[0] })); });
          tx.appendChild(e);
        });
        n = el("div", { cls: "cv v-thing" }, [tx]);
      } else if (p.pic && typeof p.pic.src === "string" && /^data:image\/(png|jpeg|webp|gif);base64,/.test(p.pic.src)) {
        var c = p.pic, w = Math.max(1, +c.w || 1), hh = Math.max(1, +c.h || 1), im = el("img", { src: c.src, alt: String(c.alt || "") }), cr = Array.isArray(c.crop) && c.crop.length === 4 ? c.crop.map(Number) : null;
        if (cr) { var W = 1 - cr[0] - cr[2], H = 1 - cr[1] - cr[3]; im.style.cssText = "position:absolute;max-width:none;width:" + 100 / W + "%;height:" + 100 / H + "%;left:" + -cr[0] / W * 100 + "%;top:" + -cr[1] / H * 100 + "%"; }
        else im.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:" + (c.fit === "fit" ? "contain" : "cover");
        n = el("div", { cls: "v-thing v-pic", style: "position:relative;overflow:hidden;margin:0 auto;max-width:100%;width:" + w + "px;aspect-ratio:" + w + " / " + hh + (c.r != null ? ";border-radius:" + (+c.r || 0) + "px" : "") + (c.op != null ? ";opacity:" + Math.max(0, Math.min(100, +c.op)) / 100 : "") }, [im]);
      } else if (p.shape && Array.isArray(p.shape.els)) n = shapeOf(p.shape);
      else { n = el("p", { cls: "wg-note" }); n.textContent = p.note || ""; }
      var s = frame(p, p.title || "", "", n); if (p.box) s.style.cssText = p.box; return s;
    },
    // a figure a calculation makes (F628): an average a month, the latest month on the one before, the year to date
    figure: function (p, mk, rows) {
      var o = oneOf(p, mk, rows), t = p.target && o.v != null ? " \u00b7 " + PORTAL.goal.share(o.v, p.target, share) + " of the " + (p.limit ? "limit " : "target ") + o.m.fmt(p.target) : "";
      return el("div", { cls: "wg-fig" }, [el("b", { text: o.v == null ? "\u2013" : o.m.fmt(o.v) }), el("span", { text: [o.v == null ? "No figure" : o.m.full(o.v), o.sub || span()].filter(Boolean).join(" \u00b7 ") + t })]);
    },
    gauge: function (p, mk, rows) {
      var o9 = oneOf(p, mk, rows), v = o9.v, f = v == null ? 0 : Math.max(0, Math.min(1, v / p.target)), svg = sv("svg", { viewBox: "0 0 100 56", "class": "wg-gauge", "aria-hidden": "true" });
      function arc(to, cls) { var a = Math.PI * (1 - to); svg.appendChild(sv("path", { d: "M8 50A42 42 0 0 1 " + (50 + 42 * Math.cos(a)).toFixed(2) + " " + (50 - 42 * Math.sin(a)).toFixed(2), "class": cls })); }
      arc(1, "wg-g0"); if (f > 0.005) arc(f, "wg-g1");
      return el("div", { cls: "wg-gbox" }, [el("div", { cls: "wg-gdisc" }, [svg, el("div", { cls: "wg-gmid" }, [el("b", { text: v == null ? "\u2013" : o9.m.fmt(v) }), el("span", { text: v == null ? "No figure" : PORTAL.goal.share(v, p.target, share) + " of the " + (p.limit ? "limit " : "target ") + o9.m.fmt(p.target) })])]),
        el("span", { cls: "wg-gsub", text: o9.sub || span() }), v < 0 ? el("p", { cls: "wg-hint", text: PORTAL.plot.under("gauge") }) : null]);
    },
    bullet: function (p, mk, rows) {
      var v = sum(rows, mk), T = p.target, max = Math.max(v, T) * 1.15 || 1, pos = function (x) { return Math.max(0, Math.min(100, x / max * 100)).toFixed(2); };
      return el("div", { cls: "wg-body" }, [figure(p, mk, v, rows), el("div", { cls: "wg-bul" }, [el("i", { cls: "wg-bulv", style: "width:" + pos(v) + "%" }), el("b", { cls: "wg-bult", style: "left:" + pos(T) + "%", title: aimOf(p, mk) })]),
        el("div", { cls: "wg-spends" }, [el("span", { text: short(mk, 0) }), el("span", { text: aimOf(p, mk).replace(/^./, function (c) { return c.toUpperCase(); }) })]), v < 0 ? el("p", { cls: "wg-hint", text: PORTAL.plot.under("bullet") }) : null]);
    },
    // a figure with its goal, small or full (step GF1): this file's lines asked, the rule and the drawing the app's own (PORTAL.goal)
    goal: function (p, mk, rows) {
      var G = PORTAL.goal, q = p.gd, mt = S.meas[mk], v = sum(rows, mk), wf = p._wf != null ? p._wf : 1, qm = M.length ? fig(rows, mk, "month", 0) : { keys: [], v: {} }, ks = qm.keys, last = ks[ks.length - 1], g = null, why = "", chg = null, year = null, qa = null, all = null, ask = G.some(askedMs(p), M), gm = ks, lack = "";
      if (last && (q.cw !== "none" || q.k === "year")) { all = now.all; qa = fig(all, mk, "month", 0); gm = G.months(ask, ks, qa.keys.concat(S.lacks || [])); }
      var qe = now.each && last && q.cw === "month" ? fig(now.each(), mk, "month", 0) : null, ql = qe || qm, kl = ql.keys, end = kl[kl.length - 1];      // compared month by month: the months of its small line are the ones compared (step R-Filter-3)
      function sh9(x) { return short(mk, x); }
      function at(list) { var T = {}; list.forEach(function (k) { T[k] = 1; }); var l = now.span ? now.span(T) : all.filter(function (r) { return T[r[C.month]]; }); return l.length ? sum(l, mk) : null; }
      var LK = S.lacks, HELD = "This page holds only its own months.", OUT = { out: 1, on: HELD };      // what the data has and this file does not hold is said, never "no figures" (F233)
      if (qa && (q.cw === "year" || q.k === "year")) { year = G.prior(gm, qa.keys[0]); if (G.out(G.prior(gm, "0").list, LK)) year = { why: "out" }; else if (year.why !== "long") lack = G.lacks(ask, gm, qa.v, monYear); if (year.list) { year.v = at(year.list); if (year.v == null) year.why = "none"; } }
      if (q.k === "type") { g = q.t == null ? null : q.t; if (g == null) why = "Type a goal in the card Goal."; }
      else if (q.k === "col") { var gc = S.meas[q.m] ? C[S.meas[q.m].sum || S.meas[q.m].avg] : null; if (rows.length && (gc == null || rows.some(function (r) { return PORTAL.figures.value(r[gc]) !== null; }))) g = sum(rows, q.m); else why = "Its goal has no figure under these filters."; }
      else if (q.k === "year") { if (year && !year.why) g = year.v; else why = year && year.why === "out" ? HELD : year && year.why === "long" ? "Choose a year to compare with the one before." : lack ? lack + "." : "No figures from a year before."; }
      if (v == null) chg = null; else if (qa && q.cw === "month") { var b0 = qa.keys.concat(LK || []).sort().filter(function (k) { return k < end; }).pop(), o0 = G.out([b0], LK), c1 = b0 && !o0 ? G.against(qa.v[b0], qa.v[end], q.low, { a: mon(b0), b: mon(end), on: "on " + mon(b0), tip: monYear(end) + " on " + monYear(b0) }) : null; chg = o0 ? OUT : c1; }
      else if (qa && q.cw === "year" && year.why === "out") chg = why ? null : OUT;
      else if (qa && q.cw === "year" && !year.why) chg = { c: G.change(year.v, v, q.low), on: "on last year", tip: "The same months a year before: " + whole(mk, year.v) };
      else if (qa && q.cw === "year" && year.why === "long") { var y = gm.filter(function (k) { return k.slice(0, 4) === last.slice(0, 4); }), y0 = G.prior(y, qa.keys[0]); if (G.out(G.prior(y, "0").list, LK)) chg = OUT; else if (y0.list) chg = G.against(at(y0.list), at(y), q.low, { a: y0.list[0].slice(0, 4), b: last.slice(0, 4), on: last.slice(0, 4) + " on " + y0.list[0].slice(0, 4), tip: "The same months of both years" }); }
      var w = v == null ? null : v * wf, r = G.rate(w, g, q.low, q.b), n = ks.length, off = r && (r.off >= 1 && short(mk, r.off) === short(mk, 0) ? whole(mk, r.off) : G.write(r.off, sh9)), top = r && Math.max(w, g) * 1.04, sub = wf !== 1 && v != null ? "what if \u00b7 really " + short(mk, v) + " \u00b7 " + signed(mk, w - v) : "";
      return G.draw({ v: short(mk, w), full: whole(mk, w), sub: q.sm ? sub : [whole(mk, w), sub || (mt.seen ? covered(mk, rows) : "") || span()].filter(Boolean).join(" \u00b7 ") /* data with no months: no dot with nothing after it (F339) */, small: !!q.sm, how: q.how, chg: chg, r: r, why: why, lack: lack && why !== lack + "." ? lack + "." : "", said: r && (r.off ? off + (r.over ? " over " : " under ") + G.write(g, sh9) : "exactly " + G.write(g, sh9)), at: r && w >= 0 && g > 0 ? [w / top, g / top] : null,
        line: kl.length > 1 ? kl.map(function (k) { return ql.v[k]; }) : null, goal: g == null ? null : mt.sum ? g / (q.k === "year" ? gm.length : n) : g, ends: kl.length > 1 ? [kl[0], end].map(function (k) { return mon(k) + " " + short(mk, ql.v[k]); }) : null });
    },
    spark: function (p, mk, rows) {
      var q = fig(p.chg && now.each ? now.each() : rows, mk, "month", 0), ks = q.keys, vals = ks.map(function (k) { return q.v[k] || 0; }), hi = Math.max.apply(null, vals.concat([0])), lo = Math.min.apply(null, vals.concat([0])), sp = (hi - lo) || 1;
      var svg = sv("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", "class": "wg-spark", "aria-hidden": "true" }), pts = vals.map(function (v, i) { return (vals.length === 1 ? 50 : i / (vals.length - 1) * 100).toFixed(2) + " " + (94 - (v - lo) / sp * 88).toFixed(2); });
      var gone = gapOf(q.v, ks) || {};      // a month with no figure at all: a gap in the course, and no figure beside its name (F435)
      var zy = lo < 0 ? 94 - (0 - lo) / sp * 88 : null;      // months below zero: filled from a zero line of its own (F436), as the app
      if (pts.length > 1) PORTAL.spark(PORTAL.flow.runs(ks, gone).map(function (run) { return run.map(function (i) { return pts[i]; }); }), zy).forEach(function (x) { svg.appendChild(sv("path", { d: x[0], "class": x[1] })); });
      var n1 = ks.length, chg = p.chg && n1 > 1 ? PORTAL.goal.chip(el, q.v[ks[n1 - 2]], q.v[ks[n1 - 1]], mon(ks[n1 - 2]), mon(ks[n1 - 1])) : null;      // the latest month on the one before, as the app says it beside the figure (step FX12)
      return el("div", { cls: "wg-body" }, [figure(p, mk, sum(rows, mk), rows), chg, pts.length > 1 ? el("div", { cls: "wg-spbox" }, [svg, zy == null ? null : el("i", { cls: "wg-zero", style: "bottom:" + (100 - zy).toFixed(2) + "%" })]) : null,
        ks.length > 1 ? el("div", { cls: "wg-spends" }, [el("span", { text: gone[ks[0]] ? "" : mon(ks[0]) + " " + short(mk, q.v[ks[0]]) }), el("span", { text: gone[ks[ks.length - 1]] ? "" : mon(ks[ks.length - 1]) + " " + short(mk, q.v[ks[ks.length - 1]]) })]) : null]);
    },
    // split bars by any grouping (step DF1): each member's parts laid by the one rule of a stacked chart (PORTAL.stack), as the app draws them
    stack: function (p, mk, rows, id) {
      if (p.xm) {      // a bar for each measure (PORTAL.beside)
        var qm = cubeOf(rows, mk, p.by, "", p.top || 0, p.sort); qm.m = mOf(mk); qm = cutOf(besides(qm, rows, p, p.by), id, rows, mk, p.by, ""); var cm = toned(qm.all2, p, "@"), cb = cut(qm.keys1, isT(p.by) ? 24 : p.n || PORTAL.plot.apart(10, p.sort), id);
        return el("div", { cls: "wg-body" }, [legendKeys(id, qm.all2.map(function (b) { return [cm[b], nm("@", b), b]; })), el("div", { cls: "list" }, PORTAL.beside.bars({ q: qm, keys: cb.shown, h: el, colour: cm, name: function (a) { return nm(p.by, a); }, long: function (a) { return lg(p.by, a); }, tip: hint, cls: function (a) { return lit(p.by, a) ? " on" : ""; }, press: function (r, a) { var fn = goTo(p.by, a); if (fn) on(r, fn); return !!fn; } })), awayOf(qm, "@"), cb.more]);
      }
      if (p.sy || rate(mk)) {      // a bar for each year (point C40), and for each colour of an average or a rate, which is not stacked
        var qy = cubeOf(rows, mk, p.by, p.split, p.sy ? 0 : p.top || 0, p.sy ? "" : p.sort), vy = p.sy ? totals9(qy, mk) : null; qy.m = mOf(mk); qy = cutOf(PORTAL.beside.years(qy, p.sy ? PORTAL.periods.all(p.sy) : [], qy.m), id, rows, mk, p.by, p.split); var cy = toned(qy.all2, p, p.split), cc = cut(qy.keys1, p.sy || isT(p.by) ? 24 : p.n || PORTAL.plot.apart(10, p.sort), id);
        return el("div", { cls: "wg-body" }, [legendKeys(id, qy.all2.map(function (b) { return [cy[b], nm(p.split, b) + (vy ? " \u00b7 " + vy[b] : ""), b, lg(p.split, b)]; })), el("div", { cls: "list" }, PORTAL.beside.bars({ of: function (b) { return lg(p.split, b); }, q: qy, keys: cc.shown, h: el, colour: cy, name: function (a) { return nm(p.by, a); }, long: function (a) { return lg(p.by, a); }, tip: hint, cls: function (a) { return lit(p.by, a) ? " on" : ""; }, press: function (r, a) { var fn = goTo(p.by, a); if (fn) on(r, fn); return !!fn; } })), awayOf(qy, p.split), cc.more]);
      }
      var A = p.by, sp = p.split, q = cutOf(cubeOf(rows, mk, A, sp, p.top || 0, p.sort), id, rows, mk, A, sp), col = toned(q.all2, p, sp), c0 = cut(q.keys1, isT(A) ? 24 : p.n || PORTAL.plot.apart(10, p.sort), id), IN = PORTAL.plot.instead("bars", q.low, { split: true, full: p.mode === "full" }), full = (IN ? IN.mode : p.mode) === "full", of = {};
      if (full) q.keys1.forEach(function (a) { of[a] = q.keys2.reduce(function (t, b) { return t + Math.abs(q.cell[a + "|" + b] || 0); }, 0); });      // to 100%: each part as its share of its own bar
      var parts = function (a) { return PORTAL.stack.signed(q.keys2.map(function (b) { var v = +q.cell[a + "|" + b] || 0; return full ? (of[a] ? v / of[a] * 100 : 0) : v; })); }, E = q.keys1.map(parts), AL = PORTAL.plot.along(Math.min.apply(null, E.map(function (x) { return x.lo; }).concat([0])), Math.max.apply(null, E.map(function (x) { return x.hi; }).concat([0])));
      var body = el("div", { cls: "wg-body wg-stacked", "data-split": sp }), both = E.some(function (x) { return x.lo < 0; });
      c0.shown.forEach(function (a) {
        var SK = parts(a), r = el("button", { cls: "rk" + (lit(A, a) ? " on" : ""), type: "button" }, [el("span", { cls: "lab", text: nm(A, a) }), el("span", { cls: "track stack" + (both ? " wg-both" : ""), style: both ? "--z:" + AL.zero + "%" : null }, [[SK.down, SK.lo, " neg"], [SK.up, SK.hi, ""]].map(function (z) { return z[0].total > 0 ? el("span", { cls: "sgs" + z[2], style: AL.bar(z[1]) }, z[0].parts.map(function (x) { var c = col[q.keys2[x.i]]; return el("i", { style: "--c:" + c + ";background-color:" + c + ";width:" + x.top + "%;z-index:" + x.z }); })) : null; })), el("span", { cls: "val", text: short(mk, q.v1[a]) }), el("span", { cls: "pct", text: adds(mk) && q.total > 0 && !q.keys1.some(function (k) { return q.v1[k] < 0; }) && q.v1[a] != null ? share(q.v1[a] / q.total * 100) : "" })]);
        hint(r, lg(A, a), q.keys2.map(function (b) { var v = q.cell[a + "|" + b]; return v ? nm(sp, b) + " " + whole(mk, v) : ""; }).filter(Boolean).concat([(q.off ? "Total of those shown " : "Total ") + whole(mk, q.v1[a]), adds(mk) && q.total > 0 && !q.keys1.some(function (k) { return q.v1[k] < 0; }) && q.v1[a] != null ? share(q.v1[a] / q.total * 100) + " of " + short(mk, q.total) : ""])); tap(r, goTo(A, a)); body.appendChild(r);
      });
      if (q.keys2.length) body.insertBefore(legendKeys(id, q.all2.map(function (b) { return [col[b], nm(sp, b), b, lg(sp, b)]; })), body.firstChild); if (q.off) body.appendChild(awayOf(q, sp));
      if (IN) body.appendChild(el("p", { cls: "wg-hint", text: IN.say })); if (c0.more) body.appendChild(c0.more);
      if (!q.keys1.length) body.appendChild(el("p", { cls: "muted", text: EMPTY }));
      return body;
    },
    // columns, lines and areas of up to four measures, each on the left or the right scale
    mix: function (p, mk, rows, id) {
      var A = p.by, q = fig(rows, mk, A, 0, p.sort), layers = [{ m: mk, as: p.as0 || "columns", axis: "l" }].concat(p.more || []).map(function (L, i) { var v = i ? fig(rows, L.m, A, 0).v : q.v; return { as: L.as, axis: L.axis, c: PORTAL.partCol.of(p, S.meas[L.m].label) || PAL[i % PAL.length], m: mOf(L.m), v: v, gap: gapOf(v, q.keys) }; });
      if (!layers.some(function (L) { return L.axis === "l"; })) layers[0].axis = "l";
      if (!MIXED) MIXED = PORTAL.mixDraw({ h: el, hid: function (d) { return hidOf(d.id); }, text: function (d, k, long) { return (long ? lg : nm)(d, k); }, text1: function (d, k, long) { return (long ? lg : nm)(d.dims[0], k); }, seen: String, timely: function (d) { return isT(d.dims[0]); }, period: function (d) { return PORTAL.plot.time(d.dims[0]); }, monthly: function (d) { return d.dims[0] === "month"; },
        page: part, pager: arrows, height: function () { return 210; }, on: function (d, k) { return lit(d.dims[0], k); }, click: function (d, k) { return goTo(d.dims[0], k); }, tip: hint, press: function (e, fn) { if (fn) on(e, fn); }, signed: signedOf,
        legend: function (d, id, every) { var two = every.some(function (L) { return L.axis === "r"; }); return legendKeys(id, every.map(function (L, i) { return [L.c, L.m.label + (two ? (L.axis === "r" ? ", right scale" : ", left scale") : ""), "=" + i, L.m.label]; })); } });
      return MIXED({ id: id, dims: [A], n: p.n, sort: p.sort, ax: p.ax, trend: p.trend, ta: p.ta }, id, q.keys, layers, null);
    },
    // a dot per member, one measure up the side and another across; a bubble's size is a third
    scatter: function (p, mk, rows) {
      var A = p.by, q = fig(rows, mk, A, 0), qx = fig(rows, p.m2, A, 0).v, qz = p.mz ? fig(rows, p.mz, A, 0).v : null, zmax = 0;
      var DT = PORTAL.plot.dots(q.keys.filter(function (k) { return k !== "~"; }), [[S.meas[mk].label, q.v], [S.meas[p.m2].label, qx]].concat(qz ? [[S.meas[p.mz].label, qz]] : []), function (k) { return String(nm(A, k)); }), all = DT.on, keys = all.slice(0, 300);      // (the app's one rule: who has no figure stands nowhere, and is said)
      if (qz) q.keys.forEach(function (k) { zmax = Math.max(zmax, qz[k] || 0); });
      if (!keys.length) return DT.said ? el("div", { cls: "wg-body" }, [el("p", { cls: "muted", text: "No figure to show under these filters." }), el("p", { cls: "wg-hint", text: DT.said })]) : el("p", { cls: "muted", text: "Nothing to show under these filters." });
      var ys = keys.map(function (k) { return q.v[k]; }), xv = keys.map(function (k) { return qx[k]; });
      var y0 = Math.min.apply(null, ys.concat([0])), y1 = Math.max.apply(null, ys.concat([0])), x0 = Math.min.apply(null, xv.concat([0])), x1 = Math.max.apply(null, xv.concat([0])), box = PORTAL.plot.zeros(el("div", { cls: "wg-plot" }), el, x0, x1, y0, y1), small = qz ? keys.filter(function (k) { return (qz[k] || 0) < 0; }).length : 0;      // a point below zero under a zero line of its own; a size below zero said in words (F436)
      keys.forEach(function (k, i) {
        var sz = qz ? 8 + Math.sqrt(Math.max(0, qz[k] || 0) / (zmax || 1)) * 34 : 0, d = el("button", { type: "button", cls: "wg-dot" + (lit(A, k) ? " on" : ""),
          style: "left:" + ((xv[i] - x0) / ((x1 - x0) || 1) * 100).toFixed(2) + "%;bottom:" + ((ys[i] - y0) / ((y1 - y0) || 1) * 100).toFixed(2) + "%" + (qz ? ";width:" + sz.toFixed(1) + "px;height:" + sz.toFixed(1) + "px;margin:0 0 -" + (sz / 2).toFixed(1) + "px -" + (sz / 2).toFixed(1) + "px" : "") });
        hint(d, lg(A, k), [S.meas[mk].label + " " + whole(mk, ys[i]), S.meas[p.m2].label + " " + whole(p.m2, xv[i]), qz ? "Size: " + S.meas[p.mz].label + " " + whole(p.mz, qz[k]) : ""]); tap(d, goTo(A, k)); box.appendChild(d);
      });
      return el("div", { cls: "wg-body" }, [el("div", { cls: "wg-xy" }, [el("span", { cls: "wg-yl", text: S.meas[mk].label + ", " + PORTAL.plot.range(function (v) { return short(mk, v); }, y0, y1) }), box,
        el("div", { cls: "wg-xl" }, [el("span", { text: short(p.m2, x0) }), el("span", { text: S.meas[p.m2].label + " across" }), el("span", { text: short(p.m2, x1) })])]),
        all.length > keys.length ? el("p", { cls: "wg-hint", text: "The 300 largest of " + digits(all.length) + "." }) : null,
        small ? el("p", { cls: "wg-hint", text: PORTAL.plot.smallest(small, S.meas[p.mz].label) }) : null, DT.said ? el("p", { cls: "wg-hint", text: DT.said }) : null]);
    },
    // a spoke per member (the largest eight), the figure as the distance from the middle
    radar: function (p, mk, rows, id) {
      var A = p.by, q = fig(rows, mk, A, 0, p.sort), ka = (p.sy && PORTAL.periods.all(p.sy).length ? PORTAL.periods.all(p.sy) : q.keys).filter(function (k) { return k !== "~"; }), keys = ka.slice(0, p.sy ? 12 : PORTAL.plot.apart(8, p.sort));
      if (keys.length < 3) return el("p", { cls: "muted", text: "A radar needs three members or more under these filters." });
      var qb = !p.xm && p.split && DIM[p.split] && p.split !== A ? Object.assign(cutOf(p.sy ? PORTAL.beside.years(cubeOf(rows, mk, A, p.split, 0), PORTAL.periods.all(p.sy), mOf(mk)) : cubeOf(rows, mk, A, p.split, 0), id, rows, mk, A, p.split), { split: p.split }) : p.xm ? cutOf(besides({ m: mOf(mk), keys1: q.keys, keys2: [], v1: q.v, cell: {} }, rows, p, A), id, rows, mk, A, "") : null, bn = qb && qb.split || "@", ser = qb ? qb.keys2 : [""], cr = qb ? toned(qb.all2, p, bn) : { "": "var(--acc)" };      // several measures: a shape for each (PORTAL.beside)
      var t9 = p.sy && qb ? totals9(cubeOf(rows, mk, A, p.split, 0), mk) : null, v = function (a, b) { return Math.max(0, (qb ? qb.cell[a + "|" + b] : q.v[a]) || 0); }, hi = Math.max.apply(null, [].concat.apply([], ser.map(function (b) { return keys.map(function (a) { return v(a, b); }); }))) || 1, R = 72, cx = 120, cy = 100, svg = sv("svg", { viewBox: PORTAL.plot.RADAR, "class": "wg-radar", role: "img", "aria-label": S.meas[mk].label });
      function pt(i, f) { var t = i / keys.length * 2 * Math.PI; return [(cx + R * f * Math.sin(t)).toFixed(2), (cy - R * f * Math.cos(t)).toFixed(2)]; }
      [0.25, 0.5, 0.75, 1].forEach(function (f) { svg.appendChild(sv("polygon", { "class": "wg-rgrid", points: keys.map(function (_, i) { return pt(i, f).join(","); }).join(" ") })); });
      keys.forEach(function (a, i) { var p1 = pt(i, 1), l = pt(i, 1.16), tx = PORTAL.plot.spoke(sv, String(nm(A, a)), +l[0], +l[1], cx); svg.appendChild(sv("line", { "class": "wg-rgrid", x1: cx, y1: cy, x2: p1[0], y2: p1[1] })); svg.appendChild(tx); });
      ser.forEach(function (b) { svg.appendChild(sv("polygon", { "class": "wg-rshape", style: "fill:" + cr[b] + ";stroke:" + cr[b], points: keys.filter(function (a) { return PORTAL.plot.has(qb ? qb.cell[a + "|" + b] : q.v[a], !!p.sy); }).map(function (a) { return pt(keys.indexOf(a), v(a, b) / hi).join(","); }).join(" ") })); });
      ser.forEach(function (b) { keys.forEach(function (a, i) { if (!PORTAL.plot.has(qb ? qb.cell[a + "|" + b] : q.v[a], !!p.sy)) return; var p1 = pt(i, v(a, b) / hi), d = sv("circle", { "class": "wg-rdot" + (lit(A, a) ? " on" : ""), cx: p1[0], cy: p1[1], r: 3, style: "fill:" + cr[b], role: "button" }); hint(d, lg(A, a), [qb ? lg(bn, b) + ": " + (qb.ms ? qb.ms[b].full(v(a, b)) : whole(mk, v(a, b))) : whole(mk, v(a, b))]); on(d, goTo(A, a)); svg.appendChild(d); }); });
      return el("div", { cls: "wg-body" }, [qb ? legendKeys(id, qb.all2.map(function (b) { return [cr[b], nm(bn, b) + (t9 ? " \u00b7 " + t9[b] : ""), b, lg(bn, b)]; })) : null, svg, qb ? awayOf(qb, bn) : null, el("p", { cls: "wg-hint", text: "The outer ring is " + short(mk, hi) + "." }), ka.length > keys.length ? el("p", { cls: "wg-hint", text: "The " + keys.length + " " + whichOf(p) + " of " + digits(ka.length) + "." }) : null]);
    },
    // how many members fall in each range of the measure; a few far figures do not flatten the rest
    hist: function (p, mk, rows) {
      var A = p.by, q = fig(rows, mk, A, 0), vals = q.keys.filter(function (k) { return k !== "~" && q.v[k] != null; }).map(function (k) { return q.v[k]; });
      if (vals.length < 2) return el("p", { cls: "muted", text: "A histogram needs two members or more under these filters." });
      vals.sort(function (a, b) { return a - b; });
      var lo = Math.max(vals[0], vals[Math.floor(vals.length * 0.02)]), hi = vals[vals.length - 1], p95 = vals[Math.floor((vals.length - 1) * 0.95)], far = hi > p95 * 2 && p95 > lo; if (far) hi = p95;
      var B = Math.min(10, Math.max(4, Math.round(Math.sqrt(vals.length)))), w = (hi - lo) / B || 1, bins = [], i; for (i = 0; i < B; i++) bins.push(0);
      vals.forEach(function (v) { bins[Math.max(0, Math.min(B - 1, Math.floor((v - lo) / w)))]++; });
      var top = Math.max.apply(null, bins), cols = el("div", { cls: "cols full wg-cols2 wg-hist", style: "--h:210px" }), ax = el("div", { cls: "axis" }), dn = many(A);
      bins.forEach(function (n, j) {
        var c = el("div", { cls: "col abs" }, [el("span", { cls: "v", style: "bottom:calc(" + (n / top * 84) + "% + 2px)", text: digits(n) }), n ? el("div", { cls: "sg top", style: "--c:var(--acc);bottom:0%;height:" + Math.max(0.6, n / top * 84) + "%" }) : null]);
        hint(c, far && j === B - 1 ? short(mk, lo + j * w) + " and above" : short(mk, lo + j * w) + " to " + short(mk, lo + (j + 1) * w), [digits(n) + " " + (n === 1 ? PORTAL.exact.word(label(A)) : dn)]); cols.appendChild(c);
        ax.appendChild(el("span", { text: short(mk, lo + j * w) + (far && j === B - 1 ? "+" : "") }));
      });
      return el("div", { cls: "wg-body" }, [el("div", {}, [cols, ax])]);
    },
    // per member of the first grouping, how the figures of the second are spread: least, quarter, middle, three quarters, most
    whisker: function (p, mk, rows, id) {
      var A = p.by, B = p.by2, ka = kOf(A), kb = kOf(B), v = sums(rows, function (r) { return ka(r) + "|" + kb(r); }, mk), by = {}, order = [];
      asked(ranked(v), PORTAL.plot.said(p.sort), [A, B]).forEach(function (x) { if (x[1] == null || counted(mk) && !(x[1] > 0)) return; var g = x[0].split("|")[0]; if (!by[g]) { by[g] = []; order.push(g); } by[g].push(x[1]); });
      function qt(a, f) { var x = (a.length - 1) * f, i = Math.floor(x); return a[i] + (a[Math.min(a.length - 1, i + 1)] - a[i]) * (x - i); }
      var G = order.map(function (g) { var a = by[g].sort(function (x, y) { return x - y; }), q1 = qt(a, 0.25), q3 = qt(a, 0.75), reach = (q3 - q1) * 1.5, wl = a.filter(function (x) { return x >= q1 - reach; })[0], wh = a.filter(function (x) { return x <= q3 + reach; }).pop();
        return { g: g, n: a.length, min: a[0], max: a[a.length - 1], lo: wl, q1: q1, md: qt(a, 0.5), q3: q3, hi: wh, out: a.filter(function (x) { return x < wl || x > wh; }).length }; }); if (p.sort !== "data") G.sort(function (x, y) { return y.md - x.md; });
      if (!G.length) return el("p", { cls: "muted", text: "Nothing to show under these filters." });
      var c0 = cut(G, 10, id), top = Math.max.apply(null, G.map(function (x) { return x.hi; })), bot = Math.min.apply(null, G.map(function (x) { return x.lo; }).concat([0])), sp = (top - bot) || 1;
      var W = c0.shown.length * 40, svg = sv("svg", { viewBox: "0 0 " + W + " 100", preserveAspectRatio: "none", "class": "wg-boxes", style: "height:210px", role: "img", "aria-label": S.meas[mk].label }), ax = el("div", { cls: "axis" });
      function Y(x) { return (96 - (x - bot) / sp * 90).toFixed(2); }
      if (bot < 0) svg.appendChild(sv("line", { x1: 0, x2: W, y1: Y(0), y2: Y(0), "class": "wg-bz" }));      // what lies below zero lies under a zero line (F436)
      c0.shown.forEach(function (x, i) {
        var cx = i * 40 + 20, g = sv("g", { "class": "wg-bx", role: "button" });
        g.appendChild(sv("line", { x1: cx, x2: cx, y1: Y(x.hi), y2: Y(x.lo), "class": "wg-bw" })); g.appendChild(sv("line", { x1: cx - 6, x2: cx + 6, y1: Y(x.hi), y2: Y(x.hi), "class": "wg-bw" })); g.appendChild(sv("line", { x1: cx - 6, x2: cx + 6, y1: Y(x.lo), y2: Y(x.lo), "class": "wg-bw" }));
        g.appendChild(sv("rect", { x: cx - 11, width: 22, y: Y(x.q3), height: Math.max(0.8, Y(x.q1) - Y(x.q3)), rx: 2.5, "class": "wg-bb" })); g.appendChild(sv("line", { x1: cx - 11, x2: cx + 11, y1: Y(x.md), y2: Y(x.md), "class": "wg-bm" }));
        hint(g, lg(A, x.g), ["Most " + short(mk, x.max), "Three quarters below " + short(mk, x.q3), "Middle " + short(mk, x.md), "A quarter below " + short(mk, x.q1), "Least " + short(mk, x.min), x.out ? digits(x.out) + " far from the rest, beyond the lines" : "", digits(x.n) + " " + many(B)]);
        on(g, goTo(A, x.g)); svg.appendChild(g); ax.appendChild(el("span", { text: nm(A, x.g), title: lg(A, x.g) }));
      });
      return el("div", { cls: "wg-body" }, [el("div", {}, [svg, ax]), el("p", { cls: "wg-hint", text: "The box holds the middle half of the " + many(B) + "; the line in it is the middle one. The scale runs " + PORTAL.plot.range(function (v) { return short(mk, v); }, bot, top) + "; what lies far from the rest is counted in the hint, not drawn." }), c0.more]);
    },
    // a stock chart and a pie of pie (step CP2a): the marks and the drawing are the app's own (PORTAL.stock, PORTAL.pieTwo); a price that is a division or a rate is read a row at a time as any other (step R-Total-3)
    stock: function (p, mk, rows, id) {
      var ST = PORTAL.stock, A = p.by, src = { h: p.hlo.h, l: p.hlo.l, c: mk, o: p.hlo.o }, fig = {}, W = {}, names = S.dims[A] || [], F0 = FMT;
      Object.keys(src).forEach(function (k) { var m9 = src[k] ? S.meas[src[k]] : null, c = m9 ? C[m9.sum || m9.avg] : null; fig[k] = c == null ? null : function (r) { return r[c]; }; W[k] = src[k] ? S.meas[src[k]].label : ""; });
      var time = isT(A) || (names.length && names.every(function (x) { return !x || x === "Not given" || /^\d{4}-\d\d(-\d\d)?$/.test(String(x)); }));
      var items = ST.work(rows, { key: kOf(A), h: fig.h, l: fig.l, c: fig.c, o: fig.o, order: time ? "time" : PORTAL.plot.said(p.sort) === "name" ? "name" : "", when: isT(A) ? null : function (k) { return String(names[k]); }, name: function (k) { return lg(A, k); }, sheet: PORTAL.names.by(DIM[A]) }), left = items.left; items = items.items;
      if (!items.length) return el("p", { cls: "muted", text: "Nothing to show under these filters." });
      if (!FMT && items.some(function (q) { return [q.h, q.l, q.c, q.o].some(function (v) { return v != null && v !== Math.round(v); }); })) FMT = { m: mk, nf: "", dec: "2" };
      var c0 = cut(items, p.n || 24, id), f = function (v) { return short(mk, v); }, body = ST.draw(c0.shown, { left: left, scale: ST.scale(items), name: function (k) { return nm(A, k); }, long: function (k) { return lg(A, k); }, fmt: f, full: f, tip: hint, act: function (n, k) { on(n, goTo(A, k)); return true; },
        on: function (k) { return lit(A, k); }, height: 210, months: A === "month", up: PORTAL.plot.tone(true, PORTAL.plot.less(W.c)), down: PORTAL.plot.tone(false, PORTAL.plot.less(W.c)), words: W }); FMT = F0;
      if (c0.more) body.appendChild(c0.more); return body;
    },
    pie2: function (p, mk, rows, id) {
      var P2 = PORTAL.pieTwo, A = p.by, q = fig(rows, mk, A, 0), o = P2.of(p.p2);
      var C2 = P2.cut(q.keys.map(function (k) { return [k, q.v[k] || 0]; }), o, PORTAL.exact.add), col = {}; if (!C2.sum) return el("p", { cls: "muted", text: "Nothing above zero to show under these filters." });
      C2.first.concat(C2.small).forEach(function (x, i) { col[x[0]] = P2.ink(i, PAL); });
      return P2.draw(C2, { as: o.as, label: S.meas[mk].label, colour: function (k) { return col[k]; }, name: function (k) { return nm(A, k); }, long: function (k) { return lg(A, k); }, fmt: function (v) { return short(mk, v); }, full: function (v) { return whole(mk, v); }, pct: share, tip: hint,
        act: function (n, k) { on(n, goTo(A, k)); return true; }, on: function (k) { return lit(A, k); } });
    },
    // a country whose lines hold no figure at all has none on the map; a nought is a figure (as in the app)
    fmap: function (p, mk, rows) {
      var F2 = PORTAL.fillMap, B0 = S.borders, A = p.by, q = fig(rows, mk, A, 0); if (!B0) return el("p", { cls: "wg-why", text: "The borders are not part of this file, so this map cannot be drawn here." });
      BORD = BORD || F2.ready(B0); var had = hasFig(rows, mk, A), P2 = F2.placed(q.keys.map(function (k) { return [k, lg(A, k), had(k) ? q.v[k] : null]; }), BORD.find, adds(mk) ? PORTAL.exact.add : function (ks) { var kf = kOf(A); return sum(rows.filter(function (r) { return ks.indexOf(String(kf(r))) >= 0; }), mk); }, !adds(mk)); if (!P2.on.length && !P2.lost.length) return el("p", { cls: "muted", text: "Nothing to show under these filters." });
      return F2.draw(BORD, P2, { choice: p.fm, width: B0.width, height: B0.height, label: S.meas[mk].label, colour: "var(--acc)", fmt: function (v) { return short(mk, v); }, full: function (v) { return whole(mk, v); }, tip: hint, act: function (n, k) { on(n, goTo(A, k)); return true; }, on: function (k) { return lit(A, k); } });
    },
    // the inner ring is the first grouping, the outer ring what each of its members is made of
    sun: function (p, mk, rows) {
      var A = p.by, B = p.by2, ka = kOf(A), kb = kOf(B), v = sums(rows, function (r) { return ka(r) + "|" + kb(r); }, mk), by = {}, order = [];
      var how = PORTAL.plot.said(p.sort); asked(ranked(v), how, [A, B]).forEach(function (x) { if (!(x[1] > 0)) return; var g = x[0].split("|")[0]; if (!by[g]) { by[g] = { g: g, v: 0, kids: [] }; order.push(by[g]); } by[g].v += x[1]; by[g].kids.push([x[0].split("|")[1], x[1]]); });
      var asData = how === "data" && order.length <= 8; if (!asData) order.sort(function (a, b) { return b.v - a.v; }); var R = PORTAL.plot.rest(order, 7), G = R.show, all = order.reduce(function (t, x) { return PORTAL.exact.add(t, x.v); }, 0);      // the whole is the whole (C42), as in the app: what finds no room stands together, its outer ring the members gathered in it
      if (!all) return el("p", { cls: "muted", text: "Nothing above zero to show under these filters." });
      if (R.rest.length) G = G.concat([{ g: "~", v: R.rest.reduce(function (t, x) { return PORTAL.exact.add(t, x.v); }, 0), kids: R.rest.map(function (x) { return [x.g, x.v]; }) }]);
      var svg = sv("svg", { viewBox: "0 0 100 100", "class": "wg-pie wg-sun", role: "img", "aria-label": S.meas[mk].label }), at0 = 0;
      function arc(r0, r1, a0, a1) { a1 = Math.min(a1, a0 + 0.9999); var pt = function (r, a) { var t = a * 2 * Math.PI; return (50 + r * Math.sin(t)).toFixed(2) + " " + (50 - r * Math.cos(t)).toFixed(2); }, big = a1 - a0 > 0.5 ? 1 : 0; return "M" + pt(r1, a0) + "A" + r1 + " " + r1 + " 0 " + big + " 1 " + pt(r1, a1) + "L" + pt(r0, a1) + "A" + r0 + " " + r0 + " 0 " + big + " 0 " + pt(r0, a0) + "Z"; }
      G.forEach(function (x, i) {
        var rest = x.g === "~", c = rest ? GREY : PORTAL.plot.shade(PAL, i), a0 = at0, a1 = at0 + x.v / all, ps = sv("path", { d: arc(22, 34, a0, a1), "class": "wg-slice", style: "fill:" + c, role: "button" }), k0 = a0; x.c = c;
        hint(ps, lg(A, x.g), [whole(mk, x.v), share(x.v / all * 100) + " of the whole", rest ? digits(R.rest.length) + " " + many(A) : ""]); if (!rest) on(ps, goTo(A, x.g)); svg.appendChild(ps);
        (asData ? x.kids : x.kids.sort(function (a, b) { return b[1] - a[1]; })).forEach(function (kd, j) {
          var k1 = k0 + kd[1] / all; if (k1 - k0 > 0.002) { var s = sv("path", { d: arc(35, 48, k0, k1), "class": "wg-slice", style: "fill:" + c + ";opacity:" + (0.82 - (j % 4) * 0.15).toFixed(2), role: "button" });
            hint(s, rest ? lg(A, kd[0]) : lg(A, x.g) + " · " + lg(B, kd[0]), [whole(mk, kd[1]), rest ? share(kd[1] / all * 100) + " of the whole" : share(kd[1] / x.v * 100) + " of " + nm(A, x.g)]); on(s, rest ? goTo(A, kd[0]) : function () { choose([[A, x.g], [B, kd[0]]]); }); svg.appendChild(s); }
          k0 = k1;
        });
        at0 = a1;
      });
      var keys = el("div", { cls: "list wg-keys" }, G.map(function (x) { return tap(el("button", { cls: "wg-key" + (lit(A, x.g) ? " on" : ""), type: "button" }, [el("i", { style: "--c:" + x.c }), el("span", { cls: "lab", text: nm(A, x.g) }), el("span", { cls: "val", text: short(mk, x.v) }), el("span", { cls: "pct", text: share(x.v / all * 100) })]), goTo(A, x.g)); }));
      return el("div", { cls: "wg-sbox" }, [el("div", { cls: "wg-round" }, [el("div", { cls: "wg-disc" }, [svg, PORTAL.plot.fit(el("div", { cls: "wg-mid" }, [el("b", { text: short(mk, all) }), el("span", { text: S.meas[mk].label })]), 44)]), keys])]);
    },
    // a row per member, a column per member of the second grouping (the twelve largest, the rest together); darker means more
    heat: function (p, mk, rows, id) {
      var A = p.by, B = p.by2, g = cubeOf(rows, mk, A, B, p.top || 0, p.sort, 12, p.sort), n = p.n || 12, c0 = cut(g.keys1, n, id), max = 0, min = 0;      // in the order chosen, its largest so many apart (point C7)
      Object.keys(g.cell).forEach(function (k) { if (g.cell[k] > max) max = g.cell[k]; if (g.cell[k] < min) min = g.cell[k]; });      // a cell below zero to its size in the colour of a fall (F436)
      var hr = el("tr", {}, [el("th")]); g.keys2.forEach(function (b) { hr.appendChild(el("th", { scope: "col", text: nm(B, b), title: lg(B, b) })); }); hr.appendChild(el("th", { scope: "col", text: "Total", style: "text-align:right" }));
      var tb = el("tbody");
      c0.shown.forEach(function (a) {
        var go = goTo(A, a), th = el("th", { cls: "rowh", scope: "row" }, [go ? tap(el("button", { type: "button", text: nm(A, a), title: "Show only " + lg(A, a) }), go) : nm(A, a)]), tr = el("tr", { cls: lit(A, a) ? "picked" : "" }, [th]);
        g.keys2.forEach(function (b) {
          var v = g.cell[a + "|" + b], HV = PORTAL.plot.heat(v, max, min), td = el("td", { cls: HV.neg ? "neg" : null, style: "--v:" + HV.v.toFixed(1) });
          hint(td, lg(A, a) + ", " + lg(B, b), [whole(mk, v === undefined && !S.meas[mk].avg && !S.meas[mk].ratio ? 0 : v)]); if (go && goTo(B, b)) { td.classList.add("can"); on(td, function () { choose([[A, a], [B, b]]); }); } tr.appendChild(td);
        });
        tr.appendChild(el("td", { cls: "tot", text: short(mk, g.v1[a]) })); tb.appendChild(tr);
      });
      return el("div", { cls: "wg-body" }, [el("div", { cls: "heat-wrap" }, [el("table", { cls: "heat wg-heat" }, [el("thead", {}, [hr]), tb])]), el("div", { cls: "scale" }, ["Less", el("i"), "More (up to " + short(mk, max) + ")"].concat(min < 0 ? [el("span", { cls: "scale-lo" }, [el("i", { cls: "neg" }), "Below zero (down to " + short(mk, min) + ")"])] : [])), c0.more]);
    },
    // a pivot table: a row per member, a column per member of the second grouping, the totals of both, further measures beside
    pivot: function (p, mk, rows, id) {
      var A = p.by, B = p.by2, g = grid2(rows, mk, A, B, 12), st = opt(id, "pv", { col: "", dir: -1, q: "" }), pctd = p.pas === "row" || p.pas === "col" || p.pas === "tot";
      var EX = (p.more || []).map(function (L) { return { m: L.m, v: fig(rows, L.m, A, 0).v, t: sum(rows, L.m) }; });
      function val(a, b) {
        var v = b === "*" ? g.v1[a] : g.cell[a + "|" + b]; if (v == null) return null;
        if (p.pas === "row") return g.v1[a] ? v / g.v1[a] * 100 : null;
        if (p.pas === "col") { var t = b === "*" ? g.total : g.v2[b]; return t ? v / t * 100 : null; }
        if (p.pas === "tot") return g.total ? v / g.total * 100 : null;
        if (p.pas === "run" && b !== "*") { for (var i = 0, s0 = 0; i < g.cols.length; i++) { s0 += g.cell[a + "|" + g.cols[i]] || 0; if (g.cols[i] === b) break; } return s0; }
        return v;
      }
      function say(v) { return v == null ? "" : pctd ? share(v) : short(mk, v); }
      var flat = []; g.rows.forEach(function (a) { g.cols.forEach(function (b) { var v = val(a, b); if (v != null) flat.push(v); }); }); flat.sort(function (x, y) { return x - y; });
      var lo = flat.length ? flat[0] : 0, hi = flat.length ? flat[flat.length - 1] : 0, t1 = flat[Math.floor(flat.length / 3)], t2 = flat[Math.floor(flat.length * 2 / 3)];
      function deco(td, v) {
        if (v == null || !p.cf) return;
        if (p.cf === "bars") { td.classList.add("wg-db"); td.style.setProperty("--w", (hi > 0 ? Math.max(0, v) / hi * 100 : 0).toFixed(1) + "%"); }
        else if (p.cf === "scale") td.style.background = "color-mix(in srgb, var(--acc) " + ((v - lo) / ((hi - lo) || 1) * 55).toFixed(0) + "%, transparent)";
        else td.insertBefore(el("i", { cls: "wg-ic " + (v >= t2 ? "up" : v <= t1 ? "dn" : "mid"), "aria-hidden": "true" }), td.firstChild);
      }
      var holder = el("div"), find = el("input", { type: "search", cls: "wg-pvq", placeholder: "Search the rows", "aria-label": "Search the rows", value: st.q });
      find.addEventListener("input", held(function () { st.q = find.value; ui[id].p = 0; paint(); }));
      function paint() {
        var s = st.q.trim().toLowerCase(), list = g.rows.filter(function (a) { return !s || lg(A, a).toLowerCase().indexOf(s) >= 0; }), byN = st.col === "@" ? PORTAL.names.sorter(list.map(function (a) { return lg(A, a); }), PORTAL.names.by(DIM[A])) : null;
        if (st.col) list.sort(function (x, y) {
          if (st.col === "@") return (byN ? byN(lg(A, x), lg(A, y)) : lg(A, x).localeCompare(lg(A, y))) * -st.dir;
          if (st.col.charAt(0) === "+") { var L = EX[+st.col.slice(1)]; return ((L.v[x] || 0) - (L.v[y] || 0)) * st.dir; }
          return ((val(x, st.col) || 0) - (val(y, st.col) || 0)) * st.dir;
        });
        var n = p.n || 12, pg = part(id, n, list.length), t = el("table", { cls: "wg-pv" }), hr = el("tr");
        function head(key, text, title, cls) {
          var b = on(el("button", { type: "button", cls: "wg-pvs" + (st.col === key ? (st.dir < 0 ? " dn" : " up") : ""), text: text, title: (title || text) + ": click to sort" }), function () { if (st.col === key) { if (st.dir < 0) st.dir = 1; else { st.col = ""; st.dir = -1; } } else { st.col = key; st.dir = -1; } paint(); });
          hr.appendChild(el("th", { scope: "col", cls: cls || "" }, [b]));
        }
        head("@", label(A)); g.cols.forEach(function (b) { head(b, nm(B, b), lg(B, b), "num"); }); head("*", EX.length ? "Total " + PORTAL.exact.word(S.meas[mk].label) : "Total", "Total", "num"); EX.forEach(function (L, i) { head("+" + i, S.meas[L.m].label, "", "num"); });
        t.appendChild(el("thead", {}, [hr])); var tb = el("tbody");
        list.slice(pg * n, pg * n + n).forEach(function (a) {
          var tr = el("tr", { cls: lit(A, a) ? "picked" : "" }, [el("th", { scope: "row" }, [tap(el("button", { type: "button", text: nm(A, a), title: "Show only " + lg(A, a) }), goTo(A, a))])]);
          g.cols.forEach(function (b) {
            var v = val(a, b), td = el("td", { cls: "num" });
            if (v != null && a !== "~" && b !== "~") td.appendChild(on(el("button", { type: "button", text: say(v), title: lg(A, a) + ", " + lg(B, b) + ": " + whole(mk, g.cell[a + "|" + b]) }), function () { choose([[A, a], [B, b]]); }));
            else if (v != null) td.textContent = say(v);
            deco(td, v); tr.appendChild(td);
          });
          tr.appendChild(el("td", { cls: "num tot", text: say(val(a, "*")) || "–" })); EX.forEach(function (L) { tr.appendChild(el("td", { cls: "num wg-xv", text: short(L.m, L.v[a]) })); }); tb.appendChild(tr);
        });
        if (!list.length) tb.appendChild(el("tr", {}, [el("td", { colspan: String(g.cols.length + 2 + EX.length), cls: "muted", text: "No row has that in its name." })]));
        var ft = el("tr", { cls: "sum" }, [el("th", { scope: "row", text: "Total" })]);
        g.cols.forEach(function (b) { var v = g.v2[b] || 0; ft.appendChild(el("td", { cls: "num", text: p.pas === "row" || p.pas === "tot" ? (g.total ? share(v / g.total * 100) : "") : p.pas === "col" ? share(100) : short(mk, v) })); });
        ft.appendChild(el("td", { cls: "num tot", text: pctd ? share(100) : short(mk, g.total) })); EX.forEach(function (L) { ft.appendChild(el("td", { cls: "num wg-xv", text: short(L.m, L.t) })); }); tb.appendChild(ft); t.appendChild(tb);
        holder.textContent = ""; holder.appendChild(el("div", { cls: "heat-wrap wg-pvw" }, [t])); var ar = arrows(id, pg, n, list.length); if (ar) holder.appendChild(ar);
      }
      paint();
      return el("div", { cls: "wg-body" }, [find, holder]);
    },
    // every member, or every month, as a button with its figure: a click filters the file; a slicer keeps its own members
    slicer: function (p, mk, rows, id) {
      var A = p.by, line = p.form === "timeline", q = fig(lines(A === "month", A === "month" ? "" : A), mk, A, 0, p.sort), keys = q.keys.filter(function (k) { return k !== "~"; }), c0 = cut(keys, line ? 36 : 30, id);
      var box = el("div", { cls: line ? "wg-tl" : "wg-sl2" });
      c0.shown.forEach(function (k) { var on1 = lit(A, k); box.appendChild(tap(el("button", { type: "button", cls: "wg-sb" + (on1 ? " on" : ""), "aria-pressed": on1 ? "true" : "false", title: lg(A, k) + ": " + whole(mk, q.v[k]) }, [el("span", { text: nm(A, k) }), el("b", { text: short(mk, q.v[k]) })]), goTo(A, k))); });
      return el("div", { cls: "wg-body" }, [box, c0.more]);
    },
    // a line per measure with its figure, its goal and where it stands: on track from the goal, close from nine tenths of it
    score: function (p, mk, rows) {
      var list = [{ m: mk, goal: p.target, low: p.limit }].concat(p.more || []);
      return el("div", { cls: "wg-body wg-scs" }, list.map(function (L) {
        var v = sum(rows, L.m), has = L.goal != null && L.goal > 0 && v != null /* blanks alone: no figure, so no goal to reach (step VF1) */, tone = has ? PORTAL.goal.rate(v, L.goal, L.low).tone : "";
        return el("div", { cls: "wg-sc", title: whole(L.m, v) }, [el("span", { cls: "wg-sc-n", text: S.meas[L.m].label }), el("b", { text: short(L.m, v) }),
          el("span", { cls: "wg-sc-g", text: has ? (L.low ? "limit " : "goal ") + short(L.m, L.goal) : "no goal set" }), el("span", { cls: "wg-sc-bar" }, [el("i", { style: "width:" + (has ? Math.max(2, Math.min(100, v / L.goal * 100)).toFixed(1) : 0) + "%" })]),
          el("span", { cls: "wg-sc-p", text: has ? PORTAL.goal.share(v, L.goal, share) : "" }), el("span", { cls: "wg-sc-s", text: { g: "On track", a: "Close", r: "Behind", "": "No goal" }[tone] })]);
      }));
    },
    // the year to date, and every month still to come at the average of the last three months that have figures
    fcast: function (p, mk, rows) {
      var q = fig(rows, mk, "month", 0), ks = q.keys.filter(function (k) { return q.v[k] != null; }); if (!ks.length) return el("p", { cls: "muted", text: "Nothing to show under these filters." });      // the months that have figures, as the app takes them
      var tot = function (list) { return list.reduce(function (t, k) { return t + (q.v[k] || 0); }, 0); }, last = ks[ks.length - 1], year = last.slice(0, 4), cur = ks.filter(function (k) { return k.slice(0, 4) === year; });
      var ytd = tot(cur), left = 12 - (+last.slice(5)), base = ks.slice(-3), avg = tot(base) / base.length, end = ytd + avg * left, before = String(+year - 1), old = ks.filter(function (k) { return k.slice(0, 4) === before; }), was = old.length === 12 ? tot(old) : null;
      var T = p.target;
      var sub = year + " to date " + short(mk, ytd) + " in " + cur.length + (cur.length === 1 ? " month" : " months") + (left ? " · " + left + (left === 1 ? " month" : " months") + " to come at " + short(mk, avg) + ", the average of the last " + (base.length === 1 ? "month" : base.length + " months") : " · the year is complete");
      if (T) sub += " · " + PORTAL.goal.share(end, T, share) + " of the " + (p.limit ? "limit " : "target ") + short(mk, T);
      if (was) sub += " · " + (end >= was ? "up " : "down ") + share(Math.abs(end / was - 1) * 100) + " on " + before + " (" + short(mk, was) + ")";
      var vals = [], hi = 0, lo = 0, i; for (i = 1; i <= 12; i++) { var k = year + "-" + (i < 10 ? "0" : "") + i, real = i <= +last.slice(5), v = real ? q.v[k] || 0 : avg; vals.push({ k: k, v: v, real: real, no: real && q.v[k] == null }); hi = Math.max(hi, v); lo = Math.min(lo, v); }
      var cols = el("div", { cls: "cols full wg-cols2 wg-fcs", style: "--h:150px" }), SC = PORTAL.plot.scale(lo, hi, 92); if (lo < 0) cols.appendChild(el("i", { cls: "wg-zero", style: "bottom:" + SC.zero + "%" }));      // a month below zero under the zero line (F436)
      vals.forEach(function (x) { var c = el("div", { cls: "col abs" + (x.real ? "" : " wg-fc") }, [el("div", { cls: "sg top" + (x.v < 0 ? " neg" : ""), style: "--c:var(--acc);" + (lo < 0 ? SC.col(x.v) : "bottom:0;height:" + Math.max(0.6, SC.y(x.v)) + "%") })]); hint(c, monYear(x.k), [whole(mk, x.no ? null : x.v), x.real ? "As charged" : "Forecast: the average of the last " + base.length + (base.length === 1 ? " month" : " months")]); cols.appendChild(c); });
      return el("div", { cls: "wg-body" }, [el("div", { cls: "wg-fig" }, [el("b", { text: short(mk, end) }), el("span", { text: (left ? "Forecast for " : "Total of ") + year + " · " + sub })]),
        el("div", { cls: "legend" }, [el("span", {}, [el("i", { style: "--c:var(--acc)" }), "As it is"]), left ? el("span", {}, [el("i", { cls: "wg-fci" }), "Still to come"]) : null]), el("div", {}, [cols, el("div", { cls: "axis" }, vals.map(function (x) { return el("span", { text: mon(x.k) }); }))])]);
    },
    // one period against another, and which members the change is made of: a step per member (the six largest, the rest together)
    bridge: function (p, mk, rows, id) {
      var A = p.by, seen = {}, T2 = twoOf(p, id); if (T2 && T2.own) rows = now.all; rows.forEach(function (r) { seen[r[C.month]] = 1; }); var ms = p.cmp === "ytd" && now.mon || Object.keys(seen).sort(), last = ms[ms.length - 1], ia = {}, ib = {}, na, nb;
      if (T2 && T2.own && (T2.a === T2.b || !M[T2.a] || !M[T2.b])) return el("p", { cls: "muted", text: "Pick two different months to compare." });
      if (!last) return el("p", { cls: "muted", text: "Nothing to show under these filters." });
      var yb = String(+last.slice(0, 4) - 1);
      if (T2 && T2.own) { ib[M[T2.b]] = 1; ia[M[T2.a]] = 1; nb = monYear(M[T2.b]); na = monYear(M[T2.a]); }      // the two months chosen in the file (step FX13)
      else if (p.cmp === "yoy") { ib[last] = 1; ia[yb + last.slice(4)] = 1; nb = monYear(last); na = monYear(yb + last.slice(4)); }
      else if (p.cmp === "ytd") { ms.forEach(function (k) { if (k.slice(0, 4) === last.slice(0, 4)) { ib[k] = 1; ia[yb + k.slice(4)] = 1; } }); nb = last.slice(0, 4) + " to " + mon(last); na = yb + " to " + mon(last); }
      else { if (ms.length < 2) return el("p", { cls: "muted", text: "Two months are needed under these filters to say what changed." }); ib[last] = 1; ia[ms[ms.length - 2]] = 1; nb = monYear(last); na = monYear(ms[ms.length - 2]); }
      var ra = rows.filter(function (r) { return ia[r[C.month]]; }), rb = rows.filter(function (r) { return ib[r[C.month]]; });
      if (!ra.length) return el("p", { cls: "muted", text: "No lines from " + na + " under these filters, so there is nothing to compare " + nb + " with." });
      var qa = fig(ra, mk, A, 0), qb = fig(rb, mk, A, 0), ta = qa.total, tb2 = qb.total, ds = {}, keys = [];
      qa.keys.concat(qb.keys).forEach(function (k) { if (k !== "~" && !(k in ds)) { ds[k] = (qb.v[k] || 0) - (qa.v[k] || 0); if (ds[k]) keys.push(k); } });
      keys.sort(function (a, b) { return Math.abs(ds[b]) - Math.abs(ds[a]); });
      var topk = keys.slice(0, 6), rest = keys.slice(6), restV = 0, level = ta; rest.forEach(function (k) { restV += ds[k]; });
      var steps = [{ k: null, from: 0, to: ta, label: short(mk, ta), tip: [whole(mk, ta)], whole: true, name: na }];
      topk.forEach(function (k) { steps.push({ k: k, from: level, to: level + ds[k], label: signed(mk, ds[k]), tip: [signedW(mk, ds[k]), na + " " + whole(mk, qa.v[k]), nb + " " + whole(mk, qb.v[k])] }); level += ds[k]; });
      if (rest.length) { steps.push({ k: null, from: level, to: level + restV, label: signed(mk, restV), tip: [signedW(mk, restV), rest.length + " others together"], name: rest.length + " others" }); level += restV; }
      steps.push({ k: null, from: 0, to: tb2, label: short(mk, tb2), tip: [whole(mk, tb2)], whole: true, name: nb });
      var lv = []; steps.forEach(function (x) { lv.push(x.to); if (!x.whole) lv.push(x.from); }); var lmin = Math.min.apply(null, lv), lmax = Math.max.apply(null, lv), base = lmin - Math.max((lmax - lmin) * 0.6, lmax * 0.01);
      if (base > 0) { steps[0].from = base; steps[steps.length - 1].from = base; }
      var pts = [base > 0 ? base : 0]; steps.forEach(function (s) { pts.push(s.from, s.to); });
      var hi = Math.max.apply(null, pts), lo = Math.min.apply(null, pts), sp = (hi - lo) || 1, B0 = PORTAL.plot.base(lo), y = function (v) { return B0 + (v - lo) / sp * (84 - B0); }, cols = el("div", { cls: "cols full wg-cols2", style: "--h:210px" }), ax = el("div", { cls: "axis" });
      if (lo < 0) cols.appendChild(el("i", { cls: "wg-zero", style: "bottom:" + y(0) + "%" })); var less = PORTAL.plot.less(S.meas[mk].label);
      steps.forEach(function (s) {
        var a = Math.min(s.from, s.to), b = Math.max(s.from, s.to), t = s.k == null ? s.name : nm(A, s.k);
        var c = el("button", { cls: "col abs" + (s.k != null && lit(A, s.k) ? " on" : ""), type: "button" }, [el("span", { cls: s.whole ? "v v-end" : "v", style: PORTAL.plot.at(y, b <= 0 && a < 0 ? a : b), text: s.label }), el("div", { cls: "sg top" + (b <= 0 && a < 0 ? " neg" : ""), "data-t": s.whole ? "at" : s.to >= s.from ? "up" : "dn", style: "--c:" + (s.whole ? "var(--acc)" : PORTAL.plot.tone(s.to >= s.from, less)) + ";bottom:" + y(a) + "%;height:" + Math.max(0.6, y(b) - y(a)) + "%" })]);
        hint(c, s.k == null ? s.name : lg(A, s.k), s.tip || []); tap(c, s.k == null ? null : goTo(A, s.k)); cols.appendChild(c); ax.appendChild(el("span", { text: t, title: t }));
      });
      var diff = tb2 - ta, ups = keys.filter(function (k) { return ds[k] > 0; }).slice(0, 2), downs = keys.filter(function (k) { return ds[k] < 0; }).slice(0, 2), nk = function (k) { return lg(A, k) + " (" + signed(mk, ds[k]) + ")"; };
      var say = [nb + " is " + (diff ? short(mk, Math.abs(diff)) + (diff > 0 ? " above " : " below ") + na + (ta ? " (" + (diff > 0 ? "+" : "-") + share(Math.abs(diff / ta) * 100) + ")" : "") : "level with " + na) + "."];
      if (downs.length) say.push((downs.length === 1 ? "The largest fall: " : "The largest falls: ") + downs.map(nk).join(" and ") + ".");
      if (ups.length) say.push((ups.length === 1 ? "The largest rise: " : "The largest rises: ") + ups.map(nk).join(" and ") + ".");
      if (keys.length) say.push(keys.length + " of " + Object.keys(ds).length + " " + many(A) + " changed.");
      return el("div", { cls: "wg-body" }, [legendOf([["var(--acc)", "The two periods", "", "at"], [PORTAL.plot.tone(true, less), "A rise", "", "up"], [PORTAL.plot.tone(false, less), "A fall", "", "dn"]]), el("div", {}, [PORTAL.plot.room(cols), ax]), el("div", { cls: "wg-say" }, [SPARK(), el("ul", {}, say.map(function (t) { return el("li", { text: t }); }))])]);
    },
    // one bubble per country, its area the figure, on the land of the portal's own map; what has no place is named
    map: function (p, mk, rows) {
      var L = S.land, A = p.by, q = fig(rows, mk, A, 0), had = hasFig(rows, mk, A), put = [], lost = [], told = [];
      if (!L) return el("p", { cls: "wg-why", text: "The map is not part of this file." });
      q.keys.forEach(function (k) { if (k === "~" || q.v[k] == null || !had(k)) return; var t = lg(A, k), at = placeOf(name(A, k)); (at ? put : lost).push({ k: k, name: t, v: q.v[k] || 0, at: at }); });
      if (!put.length && !lost.length) return el("p", { cls: "muted", text: "Nothing to show under these filters." });
      var max = Math.max.apply(null, put.map(function (c) { return Math.abs(c.v); }).concat([0])) || 1, svg = sv("svg", { viewBox: "0 0 " + L.width + " " + L.height, "class": "wg-map", role: "group", "aria-label": S.meas[mk].label + " by country" });
      svg.appendChild(sv("path", { d: L.land, "class": "wg-land" }));
      put.sort(function (a, b) { return Math.abs(b.v) - Math.abs(a.v); });
      var items = [], note = el("p", { cls: "wg-hint wg-more" }); if (p.bm) svg.classList.add("wg-bmap");
      put.forEach(function (c) {
        var xy = spot(c.at[0], c.at[1], L), r = 7 + Math.sqrt(Math.abs(c.v) / max) * 34, g = sv("g", { "class": "wg-hub" + (c.v < 0 ? " neg" : "") + (lit(A, c.k) ? " on" : ""), role: "button", transform: "translate(" + xy[0].toFixed(1) + " " + xy[1].toFixed(1) + ")" });
        g.appendChild(sv("circle", { r: r.toFixed(1) })); var at = { x: xy[0], y: xy[1], r: r, t: short(mk, c.v), neg: c.v < 0 }; if (p.bm) { at.g = g; at.name = c.name; items.push(at); } else told.push(at);
        hint(g, c.name, [S.meas[mk].label + " " + whole(mk, c.v)]); on(g, goTo(A, c.k)); svg.appendChild(g);
      });
      if (p.bm) PORTAL.fillMap.stand(svg, L.width, L.height, p.bm, items, note); else PORTAL.plot.told(svg, told, L.width);      // the app's own rules (steps CP2b, CP1a)
      var said = lost.length ? "Not on the map: " + lost.slice(0, 6).map(function (c) { return c.name + " (" + short(mk, c.v) + ")"; }).join(", ") + (lost.length > 6 ? " and " + (lost.length - 6) + " more" : "") + "." : "";
      return el("div", { cls: "wg-body" }, [el("div", { cls: "wg-mapbox" }, [svg]), put.some(function (c) { return c.v < 0; }) ? el("p", { cls: "wg-hint", text: "A hollow bubble is a figure below zero." }) : null, p.bm ? note : null, said ? el("p", { cls: "wg-hint wg-lost", text: said }) : null]);
    }
  };
  // where a country is on the map: worked out by the app as the file was written, by its one table (PORTAL.atlas; `landOf` in
  // shell/views.js, step FX6); the map's projection is the page's Natural Earth
  function placeOf(t) { return S.places && Object.prototype.hasOwnProperty.call(S.places, t) ? S.places[t] : null; }
  function spot(lon, lat, L) {
    function raw(lo, la) { var l = lo * Math.PI / 180, q = la * Math.PI / 180, q2 = q * q, q4 = q2 * q2; return [l * (0.8707 - 0.131979 * q2 + q4 * (-0.013791 + q4 * (0.003971 * q2 - 0.001529 * q4))), q * (1.007226 + q2 * (0.015085 + q4 * (-0.044475 + 0.028874 * q2 - 0.005916 * q4)))]; }
    var K = L.width / (2 * raw(180, 0)[0]), r = raw(lon, Math.max(-58, Math.min(84, lat)));
    return [L.width / 2 + r[0] * K, K * (raw(0, 84)[1] - r[1])];
  }
  var CAPS = { gauge: "Against its {aim}.", bullet: "Against its {aim}.", spark: "With its course over the months.", heat: "Darker means more. A row shows only its figures; a cell shows only that.", pivot: "A heading sorts; a row or a cell shows only its figures.",
    scatter: "A dot per member; one shows only its figures.", bubble: "A dot per member, its size the third measure; one shows only its figures.", radar: "The largest eight, each on its spoke; one shows only its figures.",
    fill: "Darker means more; a country shows only its figures.", stock: "One mark from the lowest to the highest figure; one shows only its figures.", pie2: "The small slices stand beside the first; one shows only its figures.",
    hist: "How many fall in each range.", whisker: "How the figures are spread inside each; one shows only its figures.", sun: "The inner ring, then what each is made of; a part shows only its figures.",
    map: "A bubble per country, its area the figure; one shows only its figures.", combo: "Columns and a line, each on its own scale; one shows only its figures.", mix: "Each measure on the scale it says; one shows only its figures.",
    line: "One of them shows only its figures.", area: "One of them shows only its figures.", slicer: "A button shows only its figures; the same button again shows all.", timeline: "A month shows only its figures; the same month again shows all.",
    score: "Each measure against its goal: on track from the goal, close from nine tenths of it, behind below that.", fcast: "A month to come counts as the average of the last three months.", bridge: "From one period to the other; the six largest changes, the rest together; the scale is cut so that the changes show." };
  // a dashboard's own table (step FX12): a column a grouping (a row a combination of them), a column a member of what it is split by, the
  // total, the what-if's columns, its other measures, the change between the two months, each one's share, as the app's
  var TCOLS = {};                                                    // the columns and rows each such table shows, for its sheet (step S17-Fc, point F264)
  function tableOwn(p, id) {
    var D0 = opt(id, "by", p.by), mk = opt(id, "m", p.m), same = D0 === p.by, dims = same ? p.tb.dims : [D0], sp = p.tb.split && dims.indexOf(p.tb.split) < 0 ? p.tb.split : "", SEPR = "\u0001", rows = now.rows;
    var ks = dims.map(kOf), key = function (r) { return ks.map(function (f) { return f(r); }).join(SEPR); }, tot = sums(rows, key, mk), keys = ranked(tot).map(function (x) { return x[0]; }), total = sum(rows, mk), top = {}, asData = same && (p.sort === "data" || !!p.sort && typeof p.sort === "object"), cut0 = p.top && !(dims.length === 1 && isT(dims[0])) && keys.length > p.top + 1;
    if (cut0) { keys = p.sort && p.sort.tl ? lowest(keys, function (k) { return tot[k]; }, p.top) : keys.slice(0, p.top); keys.forEach(function (k) { top[k] = 1; }); }
    var k1 = function (r) { var k = key(r); return !cut0 || top[k] ? k : "~"; }; if (cut0) { tot = sums(rows, k1, mk); keys.push("~"); } if (asData) { if (p.sort === "data") keys.sort(PORTAL.plot.inData); else keys = arranged(keys, p.sort, dims, function (k) { return tot[k]; }, rows); }
    var QC = same && calcOn(p, mk, dims.length === 1 ? dims[0] : "") ? { keys1: isT(dims[0]) ? keys.slice().sort() : keys, v1: tot, total: total } : null; if (QC) { calcOf(p, mk, dims.length === 1 ? dims[0] : "", QC); tot = QC.v1; keys = QC.keys1; if (!keys.length) return frame(p, p.title || "", "", el("p", { cls: "muted", text: calcNone(p.calc, dims[0]) })); }
    var keep9 = same && dims.length === 1 && !sp ? lowOut(p, rows, key) : null; if (keep9) keys = keys.filter(keep9); if (p.count) keys = keys.filter(function (k) { return k === "~" || tot[k]; });
    var new9 = [], chR = p.tb.chg && now.each ? now.each() : rows; if (chR !== rows && !cut0) { var mo9 = monthsOf(chR), on9 = {}; if (mo9.length > 1) chR.forEach(function (r) { if (r[C.month] >= mo9[mo9.length - 2]) on9[key(r)] = 1; }); new9 = Object.keys(on9).filter(function (k) { return keys.indexOf(k) < 0; }).map(function (k) { return [k.split(SEPR).map(function (x, j) { return lg(dims[j], x); }).join(" \u00b7 "), k]; }).sort(function (x, y) { return x[0] < y[0] ? -1 : 1; }).map(function (x) { return x[1]; }); keys = keys.concat(new9); }      // a member only one of the two months ranks has its row, so the rows add up to the change of all, as in the app
    var TL = PORTAL.tablook, ALL = "\u0002", ks0 = keys, KIND = p.tb.tot && p.tb.tot !== "count" ? p.tb.tot : "", of9 = function (map, bk) { return map && bk ? ks0.reduce(function (l, k) { l[k] = map[k + bk]; return l; }, {}) : map; }, plus = function (map, w, add, had, bk) { if (KIND) map[ALL + (bk || "")] = TL.whole(KIND, ks0, of9(map, bk), w, add, of9(had, bk)); return map; };      // its Total row, as the app's (step GF1b)
    var CV = TL.counts(p.tb), has = function (m, key) { var c = C[S.meas[m].sum || S.meas[m].avg]; return CV && c != null ? TL.had(rows, key, function (r) { return r[c]; }) : null; }, HM = has(mk, k1), there = function (h, k, v) { return v == null || (h && !h[k]) ? null : v; };
    new9.forEach(function (k) { tot[k] = null; if (HM) HM[k] = 1; }); plus(tot, total, adds(mk), HM);
    var P = function (k, j) { return k === "~" ? "~" : k.split(SEPR)[j]; }, T = function (r) { return tot[r.k] === undefined ? 0 : tot[r.k]; };
    var cols = dims.map(function (dk, j) { return { key: "d" + j, label: label(dk), val: function (r) { var x = P(r.k, j); return x === "~" ? "\uffff" : isT(dk) ? x : lg(dk, x); }, text: function (r) { var x = P(r.k, j); return x === "~" ? (j ? "" : "All others") : lg(dk, x); }, go: function (r) { var f = goTo(dk, P(r.k, j)); if (f) f(); } }; });
    if (sp) {
      var q2 = fig(rows, mk, sp, 6), o3 = p.sort && typeof p.sort === "object" ? PORTAL.order.for2(p.sort) : null; if (o3 && !isT(sp) && (o3.sort !== "value" || o3.up)) q2.keys = arranged(q2.keys, o3, [sp], function (k) { return q2.v[k]; }, rows); var oth = q2.keys.indexOf("~") >= 0, in2 = {}, kb = kOf(sp); q2.keys.forEach(function (k) { in2[k] = 1; });
      var cell = sums(rows, function (r) { var b = kb(r); return k1(r) + SEPR + (!oth || in2[b] ? b : "~"); }, mk);
      var HC = has(mk, function (r) { var b = kb(r); return k1(r) + SEPR + (!oth || in2[b] ? b : "~"); }), w2 = KIND ? sums(rows, function (r) { var b = kb(r); return !oth || in2[b] ? b : "~"; }, mk) : {}; q2.keys.forEach(function (b) { plus(cell, w2[b], adds(mk), HC, SEPR + b); });
      q2.keys.forEach(function (b) { cols.push({ key: "c" + b, m: mk, id: "c:" + lg(sp, b), label: nm(sp, b), num: 1, fig: function (r) { return there(HC, r.k + SEPR + b, cell[r.k + SEPR + b]); }, val: function (r) { var v = cell[r.k + SEPR + b]; return v == null ? -Infinity : v; }, text: function (r) { var v = cell[r.k + SEPR + b]; return v ? short(mk, v) : ""; } }); });
    }
    cols.push({ key: "total", m: QC ? "" : mk, label: sp ? "Total" : QC ? QC.m.label : S.meas[mk].label, num: 1, fig: function (r) { return there(HM, r.k, tot[r.k]); }, cls: function () { return "b"; }, val: function (r) { return T(r) == null ? -Infinity : T(r); }, text: function (r) { return QC ? T(r) == null ? "\u2013" : QC.m.fmt(T(r)) : short(mk, T(r)); } });
    var tw = same && mk === p.m ? whatOf(p, id) : null;
    if (tw) { cols.push({ key: "wim", label: "What if", num: 1, fig: function (r) { return there(HM, r.k, T(r) * tw.f); }, cls: function () { return "wg-wimc"; }, val: function (r) { return T(r) * tw.f; }, text: function (r) { return short(mk, T(r) * tw.f); } });
      cols.push({ key: "wimd", label: "Change", num: 1, fig: function (r) { return there(HM, r.k, T(r) * tw.f - T(r)); }, val: function (r) { return T(r) * tw.f - T(r); }, text: function (r) { return signed(mk, T(r) * tw.f - T(r)); } }); }
    p.tb.xm.forEach(function (k, i) { var HX = has(k, k1), v = plus(sums(now.main, k1, k), sum(now.main, k), adds(k), HX); cols.push({ key: "x" + i, m: k, id: "x:" + k, label: S.meas[k].label, num: 1, fig: function (r) { return there(HX, r.k, v[r.k]); }, val: function (r) { return v[r.k] == null ? -Infinity : v[r.k]; }, text: function (r) { return v[r.k] ? short(k, v[r.k]) : ""; } }); });
    var mo = Object.keys(chR.reduce(function (o, r) { if (r[C.month]) o[r[C.month]] = 1; return o; }, {})).sort(), B = mo[mo.length - 1], A = mo[mo.length - 2];
    if (p.tb.chg && A) { var c9 = TL.change(ks0, sums(inMonth(chR, A), k1, mk), sums(inMonth(chR, B), k1, mk), HM), fa = plus(c9.a, sum(inMonth(chR, A), mk), adds(mk), c9.had), fb = plus(c9.b, sum(inMonth(chR, B), mk), adds(mk), c9.had), dv = function (r) { return c9.none[r.k] ? null : (fb[r.k] || 0) - (fa[r.k] || 0); };
      cols.push({ key: "change", label: mon(A) + " \u2192 " + mon(B), num: 1, fig: function (r) { return there(c9.had, r.k, dv(r)); }, val: function (r) { var d = dv(r); return d == null ? -Infinity : d; }, cls: function (r) { return dv(r) > 0 ? "up" : dv(r) < 0 ? "dn" : ""; }, text: function (r) { return TL.moved(fa[r.k] || 0, dv(r), adds(mk) ? 1 : 0.5, function (d) { return signed(mk, d); }, share); } }); }
    if (!QC && adds(mk) && total > 0 && !p.tb.xm.length && !keys.some(function (k) { return T({ k: k }) < 0; })) cols.push({ key: "share", label: "Share", num: 1, fig: function (r) { var v = there(HM, r.k, T(r)); return v == null ? null : v / total * 100; }, val: T, text: function (r) { return T(r) == null ? "" : share(T(r) / total * 100); } });
    var OD = same && mk === p.m && p.ord ? p.ord.slice() : null; if (OD && sp && OD[0].charAt(0) === "c" && PORTAL.filters.away(OD[0].slice(1)) !== null) { var oc = OWNIO.find(sp, plainName(OD[0].slice(1))); OD = oc === null ? null : ["c" + oc, OD[1]]; }      // the order pressed on a heading before the page was made (step VF2, F516)
    var byM = isT(dims[0]), rs = keys.map(function (k, i) { return { k: k, i: i }; }), L = p.tb.cv && p.tb.cv.length ? TL.make(cols, rs, p.tb) : null; TCOLS[id] = { cols: cols, rows: rs, tot: p.tb.tot, all: ALL };
    return withWhat(table(p, id, { shape: [dims.join(","), sp, mk].join("|"), items: rs, cols: cols, dress: L ? function (td, r, c) { if (r.k !== "~") TL.dress(td, L, r.i, c.id || c.key); } : null,
      total: p.tb.tot ? { words: TL.WORDS[p.tb.tot], text: function (c, l) { return !c.num ? "" : p.tb.tot === "count" ? digits(TL.count(c, l)) : c.text({ k: ALL, i: -1 }); }, how: p.tb.tot === "sum" ? function (c) { return PORTAL.howmade.measure(S.meas[c.m]); } : null } : null, sort: OD ? OD[0] : byM || same && p.sort === "name" ? "d0" : asData ? "" : "total", dir: OD ? OD[1] : byM || same && p.sort === "name" ? 1 : -1, size: p.n || 12, title: p.title || S.meas[mk].label + " by " + dims.map(function (k) { return PORTAL.exact.word(label(k)); }).join(" and "),
      lit: function (r) { return r.k !== "~" && dims.every(function (dk, j) { return lit(dk, P(r.k, j)); }); }, cap: whatSaid(tw).trim(), foot: function (l) { return digits(l.length) + " " + (dims.length === 1 ? many(dims[0]) : "combinations") + " \u00b7 " + (QC ? QC.total == null ? "No figure" : QC.m.full(QC.total) : whole(mk, total)); }, bare: 1, controls: [] }), p, id);
  }
  // the members, or the pairs of two groupings, as bars from zero to their figures: what a sunburst or a radar is drawn as where some stand below zero
  function barsOf(p, mk, v, id) {
    var D2 = [p.by, p.by2].filter(Boolean), l = ranked(v) /* a member with nothing stands there too, as in the app (F221) */ .sort(function (a, b) { return isT(p.by) ? (a[0] < b[0] ? -1 : 1) : 0; }); if (D2.length === 1) l = asked(l, p.sort, p.by, now.rows); var NB = isT(p.by) ? 24 : PORTAL.plot.apart(10, p.sort), pg = part(id, NB, l.length), vs = l.map(function (x) { return x[1]; }), AL = PORTAL.plot.along(Math.min.apply(null, vs.concat([0])), Math.max.apply(null, vs.concat([0]))), NEG = PORTAL.plot.tone(false, PORTAL.plot.less(S.meas[mk].label)), box = el("div", { cls: "list" });
    l.slice(pg * NB, pg * NB + NB).forEach(function (x) {
      var ks = x[0].split("|"), r = el("button", { cls: "rk" + (ks.every(function (k, i) { return lit(D2[i], k); }) ? " on" : ""), type: "button" }, [el("span", { cls: "lab", text: ks.map(function (k, i) { return nm(D2[i], k); }).join(" \u00b7 ") }), el("span", { cls: "track wg-both", style: "--z:" + AL.zero + "%" }, [el("i", { cls: x[1] < 0 ? "neg" : null, style: AL.bar(x[1]) + (x[1] < 0 ? ";--c:" + NEG + ";background-color:" + NEG : "") })]), el("span", { cls: "val", text: short(mk, x[1]) }), el("span", { cls: "pct" })]);
      hint(r, ks.map(function (k, i) { return lg(D2[i], k); }).join(" \u00b7 "), [whole(mk, x[1])]); on(r, function () { choose(ks.map(function (k, i) { return [D2[i], k]; })); }); box.appendChild(r);
    });
    var ar = arrows(id, pg, NB, l.length); if (ar) box.appendChild(ar); return box;
  }
  // ---- a pivot, by the app's own rules and drawing (PORTAL.pivot, PORTAL.pivotDraw, handed to a file that holds one; point V22): it is worked
  // out here from the file's rows, so it opens, shuts, orders, searches and filters as in the app, under its own filters and the file's. What
  // is changed on it is the visit's (`ui`). Here only what the file holds of its fields and how it writes a figure
  var PVC = {}, PVX = null;
  function pvOnce(k, work) { return k in PVC ? PVC[k] : (PVC[k] = work()); }
  function pvFields(p) {
    var avg = p.avg || {}, ds = {}, key = "f|" + JSON.stringify([avg, p.mn || 0]);
    function kind(k) { if (k === "month") return "day"; if (!DIM[k]) return "fig"; if (!(k in ds)) ds[k] = pvDays(k) ? "day" : "word"; return ds[k]; }
    function at(k) { var c = C[k]; return function (r) { return r[c]; }; }
    return pvOnce(key, function () {
      return PORTAL.pivot.fields({ every: S.rows, once: function (k, work) { return pvOnce(k + "|" + key, work); }, kind: kind, raw: at, sheet: function (k) { return PORTAL.names.by(DIM[k]) || false; }, name: function (k, v) { return k === "month" ? v || "" : name(k, v); }, day: function (k) { return C["y_" + k] != null ? at("y_" + k) : null; },
        fig: function (k) { return at("m_" + k); }, fmt: function (k, v) { return pvFig(avg[k], S.meas[k], v); }, month: function (k) { return p.mn && p.mn[k] || nm("month", k); } });
    });
  }
  function pvFig(avg, m, v) { return avg ? PORTAL.figures.said(v, digits) + (avg.pct ? "%" : "") : m.fmt === "money" ? money(v) : digits(v); }      // as the app writes the measure (a rate or a share: its average)
  // a value's name and how it is written; a measure of the reader's own (one divided by another, a formula) is worked out from each group's totals
  function pvVal(p, x) {
    if (x.k) return null; var a = p.avg && p.avg[x.m], m = a || S.meas[x.m], b = S.meas[x.mb || x.per], own = !!(x.op || x.per), cur = m.fmt === "money" && x.op !== "mul" && x.op !== "pct" ? S.cur : "", low = PORTAL.exact.word, f = p.fmt || {};
    var nice = function (v) { return PORTAL.figures.nice(v, digits); }, shaped = f.nf || (f.dec != null && f.dec !== "");
    return { label: x.uname || (x.op ? m.label + " " + { sub: "minus", mul: "times", pct: "as a percent of" }[x.op] + " " + low(b.label) : x.per ? m.label + " per " + (b.one || low(b.label)) : m.label), cur: !own && m.fmt === "money", avg: !!a, how: own ? "" : PORTAL.howmade.measure(m),
      fmt: function (v) { return shaped ? PORTAL.exact.shape(v, { nf: f.nf, dec: f.dec, cur: S.cur, money: !own && m.fmt === "money", tail: "" }) : own ? (v < 0 ? "-" : "") + (x.unit ? "" : cur) + nice(v) + (x.unit ? " " + x.unit : x.op === "pct" ? "%" : "") : pvFig(a, m, v); } };
  }
  function pvWork(p, pv, each) {      // `each`: the rows a Change between two periods is counted from (step R-Filter-3)
    var PV = PORTAL.pivot, FS = pvFields(p), i, ln, rows = now.rows, two = null, at9 = function (l) { return FS.narrow(Int32Array.from(l, function (r) { return PVX.get(r); }), pv); }; if (!PVX) { PVX = new Map(); S.rows.forEach(function (r, n) { PVX.set(r, n); }); }
    ln = at9(rows); if (each) { two = PV.two(pv, ln, at9(each), S.rows.length); ln = two.ln; }
    return PV.work(pv, { ln: ln, on: two && two.on, byName: !!p.byName, fields: pv.r.concat(pv.c).map(FS.group),
      vals: pv.v.map(function (x) {
        if (x.k) { var g = FS.group({ k: x.k }), l = S.dims[x.k] || [], nm = PORTAL.filters.called("", l); return { g: g, none: Math.max(nm === "Not given" && l.indexOf(PORTAL.filters.TYPED) >= 0 ? -1 : g.keys.indexOf(nm), g.keys.indexOf("")) }; }      // none: the member that says nothing, never counted; those words typed by a person are a name like any other (step FL1b)
        if (x.op || x.per) return null; if (x.m === "rows") return { v: null, own: "count" }; var c = FS.column(x.m), M2 = S.meas[x.m], d2 = M2 && M2.two && C[M2.two[0]] != null; return { v: c.v, has: c.has, unit: c.unit, gaps: c.gaps, own: d2 ? "div" : p.avg && p.avg[x.m] ? "avg" : "sum", by: d2 ? M2.over : 1, two: !d2 ? null : pvOnce("pvo|" + x.m, function () { var i0 = C[M2.two[0]], i1 = C[M2.two[1]]; return PV.pairs(S.rows, function (r) { return r[i0] == null || r[i1] == null ? null : [r[i0], r[i1]]; }); }) };
      }),
      ask: function (vi, a, b, ka, kb) {
        var x = pv.v[vi], R = FS.path(pv.r.slice(0, a), ka)(), K = FS.path(pv.c.slice(0, b), kb)(), mine = [], ks = [], n = 0, out = {};
        for (i = 0; i < ln.length; i++) { if (two && two.on && !two.on[vi][ln[i]]) continue; var r = S.rows[ln[i]], u = a ? R(r) : "", w = b ? K(r) : ""; if (u == null || w == null) continue; mine.push(r); ks.push(a && b ? u + PV.CUT + w : a ? u : w); }
        var next = function () { return ks[n++]; }, A = sums(mine, next, x.m), B; n = 0; B = sums(mine, next, x.mb || x.per);
        Object.keys(A).forEach(function (k) { var s = A[k] || 0, t = B[k] || 0; out[k] = x.op === "sub" ? PORTAL.exact.add(s, -t) : x.op === "mul" ? s * t : t ? s / t * (x.op ? 100 : 1) : null; });
        return a || b ? { v: out } : { v: {}, total: out[""] };
      } });
  }
  function pvPer(G) { if (!PVX) { PVX = new Map(); S.rows.forEach(function (r, n) { PVX.set(r, n); }); } return { key: "pv", of: G.length === 1 ? function (r) { return G[0].at[PVX.get(r)]; } : function (r) { var i = PVX.get(r); return G.map(function (g) { return g.at[i]; }).join("|"); } }; }
  function pivotOf(p, id) {
    var PV = PORTAL.pivot, u = ui[id] || (ui[id] = {}), pv = u.pv || p.pv, sl = PV.slots(pv), st = u.pvs || (u.pvs = { sort: null, q: "", open: {} }), W, key, D9, cap, size = { size: (p.size || "w12") + " wg-kpi wg-pivot" };
    if (p.m && sl.m && sl.m !== p.m) pv = u.pv = PV.merge(pv, Object.assign({ form: "pivot" }, sl, { m: p.m }));      // another Measure chosen in its head
    key = JSON.stringify([PV.core(pv), filtNow(), RANK, now.rows.length, p.m]); var ac = now.each ? pvAcross(pv) : null, FS9 = ac && pvFields(p); W = u.pvw && u.pvw[0] === key ? u.pvw[1] : (u.pvw = [key, pvWork(p, pv, ac && now.each(pvPer(ac.map(FS9.group))))])[1]; W.look(pv);
    var title = p.title || PV.valueName(pv.v[0], pv.v[0].k ? label(pv.v[0].k) : pvVal(p, pv.v[0]).label), ic = function (paths) { var s = sv("svg", { "class": "icon", viewBox: "0 0 24 24", "aria-hidden": "true" }); paths.forEach(function (d) { s.appendChild(sv("path", { d: d })); }); return s; };
    D9 = PORTAL.pivotDraw(heldAll({ pv: pv, W: W, st: st, put: function (p2) { u.pv = p2; draw(); }, h: el, icon: ic, grouped: digits, pct: share, low: PORTAL.exact.word,
      base: function (k) { return k === "month" ? p.date || "Month" : DIM[k] ? DIM[k].label : (p.avg && p.avg[k] || S.meas[k]).label; }, group: pvFields(p).group, vals: pv.v.map(function (x) { return pvVal(p, x); }), day: function (k) { return k === "month" || pvDays(k); },
      dims: (M.length ? [{ key: "month", label: p.date || "Month" }] : []).concat(S.dimsAll), recs: S.meas.lines ? ["line", "lines"] : ["record", "records"], title: title, n: p.n, cf: p.cf, root: function () { return root; }, editing: function () { return false; }, note: function () {},
      tileOwn: p.sd ? p.sd.map(function (x) { var i = x.indexOf(": "); return { label: x.slice(0, i), names: [x.slice(i + 2)] }; }) : Object.keys(p.only || {}).filter(function (k) { return !!DIM[k] || k === "month"; }).map(function (k) { return { label: k === "month" ? "Month" : DIM[k].label, names: p.word && p.word[k] ? [p.word[k]] : PORTAL.filters.rule(p.only[k]) ? [OWNIO.words(k, p.only[k])] : p.only[k].map(function (n) { return OWNIO.called(k, n); }) }; }),
      pair: function (e, m) { if (e.k === "month") return (e.g || "m") === "m" && m in MI ? ["month", m] : null; if (pvDays(e.k)) return null; var x = -1; S.dims[e.k] && S.dims[e.k].some(function (_, i) { if (name(e.k, i) !== m) return false; x = i; return true; }); return x < 0 ? null : [e.k, String(x)]; },
      isOn: lit, press: on, pick: choose, lines: function (ls, t, s) { linesGo(ls.map(function (j) { return S.rows[j]; }), t, s); } }));
    D9.node._sheet = D9.sheet; cap = PV.notes(pv, W).map(function (t) { return t.charAt(0).toUpperCase() + t.slice(1) + "."; }).join(" ");
    return frame(size, title, cap, D9.node);
  }
  function pvDays(k) { return !!DIM[k] && (C["y_" + k] != null || !!PORTAL.periods.holds(S.dims[k])); }
  function kpi(p, id) {
    if (p.form === "pivot" && p.pv) return pivotOf(p, id);
    var mk = p.m, f = p.form, rows = now.rows, body, tw = null;
    // the what-if's figure (step FD3): its marks beside the real ones
    if ((p.what || p.wf) && f !== "text") tw = whatOf(p, id);
    if (tw) p = Object.assign({}, p, { _wf: tw.f });
    if (f === "text") return FORM.text({ size: (p.size || "w6") + " wg-kpi wg-text", title: p.title, note: p.note, box: p.box, ns: p.ns, paras: p.paras, pic: p.pic, shape: p.shape });
    var both = f === "sun" && p.by2 ? sums(rows, function (r) { return kOf(p.by)(r) + "|" + kOf(p.by2)(r); }, mk) : f === "radar" || f === "pie2" ? sums(rows, kOf(p.by), mk) : {}, IN = PORTAL.plot.instead(f, [both].concat(f === "radar" && p.xm ? p.xm.map(function (k) { return sums(rows, kOf(p.by), k); }) : []).some(function (o) { return Object.keys(o).some(function (k) { return o[k] < 0; }); }));      // what stands below zero (step CP1f): the app's own rule
    if (p.gd && (f === "figure" || f === "spark")) body = FORM.goal(p, mk, rows);
    else if (f === "figure") body = FORM.figure(p, mk, rows);
    else if (f === "gauge" || f === "bullet" || f === "spark" || f === "score" || f === "fcast" || f === "bridge" || f === "map" || f === "radar" || f === "hist" || f === "whisker" || f === "stock" || f === "pie2" || f === "fmap" || f === "sun" || f === "heat" || f === "pivot" || f === "mix") body = IN ? el("div", { cls: "wg-body" }, [p.xm || p.sy ? FORM.stack(p, mk, rows, id) : barsOf(p, mk, both, id), el("p", { cls: "wg-hint", text: IN.say })]) : FORM[f](p, mk, rows, id);
    else if (f === "scatter" || f === "bubble") body = FORM.scatter(p, mk, rows, id);
    else if (f === "slicer" || f === "timeline") body = FORM.slicer(p, mk, rows, id);
    else if (f === "bars" && (p.xm || (p.split && DIM[p.split] && p.by && p.split !== p.by))) body = FORM.stack(p, mk, rows, id);
    else if (p.multi && DIM[p.multi]) body = manyOf(p, mk, rows, id, f);
    else body = colsOf(p, mk, rows, id, f === "combo" ? "combo" : f === "area" ? "area" : f === "line" ? "line" : "columns");
    var lab = function (k) { return PORTAL.exact.word(S.meas[k].label); };
    var title = p.title || (f === "score" ? "Scorecard" : f === "fcast" ? S.meas[mk].label + ", forecast to the year's end" : f === "bridge" ? "What changed in " + lab(mk) : S.meas[mk].label + (p.by ? " by " + PORTAL.exact.word(label(p.by)) : "") + (p.by2 ? " and " + label(p.by2).toLowerCase() : "") + (p.m2 ? (f === "combo" ? " and " : " against ") + lab(p.m2) : ""));
    var s = { size: (p.size || "w6") + " wg-kpi wg-" + f + (p.gd && p.gd.sm ? " wg-small" : "") };
    return withWhat(frame(s, title, (p._many ? "One chart per " + PORTAL.exact.word(label(p.multi)) + (p._many > 6 ? ", the 6 largest of " + digits(p._many) : "") + ", all on one scale." : (CAPS[f] || "").replace("{aim}", aimOf(p, mk))) + whatSaid(tw), body, twoPick(p, id)), p, id);
  }
  // whether the file's filters are other than when it was written (a tile that goes as the app drew it says so then, step FX12)
  function filtNow() { return JSON.stringify([RANK, XF, NIL, AN, Object.keys(MS).sort(), Object.keys(F).sort().map(function (k) { return [k, Object.keys(F[k]).sort()]; })]); }
  var ANEW = S.anew ? "-" : "", FILT1 = filtNow(), FILT0 = ANEW || FILT1;      // `anew`: a copy made in the page under other filters than the page was written with: no tile of it opens on the app's first drawing, one that stands says so (step VF2)
  function stood(id, k) { var t = doc.getElementById("v-still" + sfx + "-" + id.slice(1) + (k == null ? "" : "-" + k)); return t && t.content.firstElementChild || null; }      // the app's drawing of a tile the file came with
  // a tile whose own words this viewer has none for opens as the app drew it, until the file's filters, its head or its slider change
  function asDrawn(p, id) {
    if (p.kind === "still" || filtNow() !== FILT0 || !stood(id)) return false; var u = ui[id] || {};
    return !u.as && !u.p && !u.two && !u.live && (!u.path || !p.dr || JSON.stringify(u.path) === JSON.stringify(u.path0 || (u.path0 = u.path))) && (u.m == null || u.m === p.m) && (u.by == null || u.by === (p.kind === "trend" ? "month" : p.by)) && (u.rows == null || u.rows === p.rows) && (u.kind == null || u.kind === (p.chart || "columns")) && !(p.what && WV[id] && JSON.stringify(WV[id]) !== JSON.stringify(p.what.at || []));
  }
  // a pivot as the app drew it stands whole in the file (step PT1b; widgets/pivots.js `stood`: every row, those under a shut group put
  // away): here its groups open and shut, Open all and Shut all, and the search in its rows, with nothing worked out. Its order and its
  // filters stand as they stood when the file was made
  function pvLive(n) {
    var t = n.querySelector("table.wg-pv[data-live]"); if (!t) return; var body = t.tBodies[0], find = n.querySelector(".wg-pvq"), all = n.querySelectorAll(".wg-pvoa");
    function rows() { return Array.prototype.slice.call(body.rows).filter(function (tr) { return tr.hasAttribute("data-d"); }); }
    function tg(tr) { return tr.querySelector(".wg-tg"); } function isOpen(b) { return b.getAttribute("aria-expanded") === "true"; }
    function set(b, on) {
      b.setAttribute("aria-expanded", on ? "true" : "false"); b.classList.toggle("open", on); var tr = b.parentNode; while (tr && tr.tagName !== "TR") tr = tr.parentNode;
      if (tr) Array.prototype.forEach.call(tr.querySelectorAll("td[data-v]"), function (td) { td.textContent = on ? "" : td.getAttribute("data-v"); });      // sub-totals hidden: a group says its figures only while it is shut
    }
    function lay() {
      var l = rows(), q = find ? find.value.trim().toLowerCase() : "", keep = null, cut = -1, none;
      if (q) {      // a row that says it, the groups over it and what stands under it
        keep = []; l.forEach(function (tr, i) {
          if (tr.cells[0].textContent.toLowerCase().indexOf(q) < 0) return; var d = +tr.getAttribute("data-d"), j, e = d; keep[i] = 1;
          for (j = i - 1; j >= 0 && e > 0; j--) if (+l[j].getAttribute("data-d") < e) { keep[j] = 1; e = +l[j].getAttribute("data-d"); }
          for (j = i + 1; j < l.length && +l[j].getAttribute("data-d") > d; j++) keep[j] = 1;
        });
      }
      l.forEach(function (tr, i) {
        var d = +tr.getAttribute("data-d"), b = tg(tr); if (keep) { tr.hidden = !keep[i]; return; }
        if (cut >= 0 && d > cut) { tr.hidden = true; return; } tr.hidden = false; cut = b && !isOpen(b) ? d : -1;
      });
      none = body.querySelector(".v-pvnone"); if (none) none.parentNode.removeChild(none);
      if (keep && !keep.some(Boolean)) body.insertBefore(el("tr", { cls: "v-pvnone" }, [el("td", { cls: "muted", colspan: "99", text: "No row has that in its name." })]), body.firstChild);
    }
    rows().forEach(function (tr) { var b = tg(tr); if (!b) return; b.removeAttribute("tabindex"); b.addEventListener("click", function () { set(b, !isOpen(b)); lay(); }); });
    // a heading orders its rows, within their groups, by the value written beside each figure (`data-n`; the names by their words): the
    // largest first, then the smallest, then as it stood; a row with no figure there stands last (point V22: the order in the file)
    rows().forEach(function (tr, i) { tr._o = i; });
    var sorted = { by: null, dir: 0 }, heads = t.tHead ? t.tHead.querySelectorAll(".wg-pvs[data-s]") : [];
    function reorder(by, dir) {
      var l = rows(), top = { kids: [], d: -1 }, stack = [top], last = body.querySelector("tr.sum") || null;
      l.forEach(function (tr) { var d = +tr.getAttribute("data-d"), n = { tr: tr, kids: [], d: d }; while (stack[stack.length - 1].d >= d) stack.pop(); stack[stack.length - 1].kids.push(n); stack.push(n); });
      var val = function (n) { if (by === "@" && n.tr.hasAttribute("data-ord")) return +n.tr.getAttribute("data-ord"); if (by === "@") return n.tr.cells[0].textContent.trim().toLowerCase(); var c = n.tr.querySelectorAll("td")[+by], v = c ? c.getAttribute("data-n") : null; return v == null || v === "" ? null : +v; };
      (function walk(n) {
        var byN = dir && by === "@" && n.kids.length && n.kids[0].tr.hasAttribute("data-fig") ? PORTAL.names.sorter(n.kids.map(val), true) : null;      // amounts by their figure (step KN1)
        n.kids.sort(function (a, b) { if (!dir) return a.tr._o - b.tr._o; var x = val(a), y = val(b); if (x == null || y == null) return x == null ? (y == null ? a.tr._o - b.tr._o : 1) : -1; return (byN ? byN(x, y) : by === "@" ? (x < y ? -1 : x > y ? 1 : 0) : x - y) * dir || a.tr._o - b.tr._o; });
        n.kids.forEach(function (k) { body.insertBefore(k.tr, last); walk(k); });
      })(top);
    }
    Array.prototype.forEach.call(heads, function (b) {
      b.removeAttribute("tabindex"); b.addEventListener("click", function () {
        var by = b.getAttribute("data-s"), first = by === "@" ? 1 : -1, dir = sorted.by !== by ? first : sorted.dir === first ? -first : 0;
        sorted = { by: dir ? by : null, dir: dir }; Array.prototype.forEach.call(heads, function (x) { x.classList.remove("up", "dn"); }); if (dir) b.classList.add((by === "@" ? -dir : dir) < 0 ? "dn" : "up");
        reorder(by, dir); lay();
      });
    });
    Array.prototype.forEach.call(all, function (b, i) { b.removeAttribute("tabindex"); b.addEventListener("click", function () { rows().forEach(function (tr) { var g = tg(tr); if (g) set(g, i === 0); }); lay(); }); });
    if (find) { find.removeAttribute("tabindex"); find.addEventListener("input", lay); }
  }
  var EMPTY = "Nothing to show under these filters.";      // the app's own words
  var STOOD = "As it stood when this file was made: it does not follow this file's filters.";
  var DRAW = {
    kpi: kpi,
    // a tile this viewer has no form for (a chart of another dashboard, a calculation, a table, a controller), as the app drew it when the
    // file was written (`board.stands`; step FX12): it stands in a template beside the values, and nothing in it acts
    still: function (p, id) {
      var k9 = p.parts && ui[id] && ui[id].sp != null ? ui[id].sp : p.at, n = stood(id, p.parts && k9 !== p.at ? k9 : null); if (!n) return null; n = n.cloneNode(true); pvLive(n);
      var pg9 = p.parts ? n.querySelector(".pager") : null; if (pg9) [["Previous", k9 - 1, "\u2039"], ["Next", k9 + 1, "\u203a"]].forEach(function (x) { var b = el("button", { cls: "btn pg", type: "button", "aria-label": x[0], text: x[2] }); b.disabled = x[1] < 0 || x[1] >= p.parts; on(b, function () { opt(id, "sp", 0); set(id, "sp", x[1]); }); pg9.appendChild(b); }); if (pg9 && p.cut && k9 === p.parts - 1) n.appendChild(el("p", { cls: "wg-hint", text: "The names after these are not in this page." }));      // its other parts as the app drew them (step VF2, F643)
      n.classList.add("v-still"); if (p.what) { var wb = n.querySelector(".wg-what"); if (wb) wb.remove(); }      // the file's own sliders stand there
      if (p.size && !n.classList.contains(p.size)) { n.className = n.className.replace(/(^|\s)w\d+(?=\s|$)/g, "") + " " + p.size; }
      [].forEach.call(n.querySelectorAll(".cols.wg-cols2, .axis.ax-m"), PORTAL.plot.room); [].forEach.call(n.querySelectorAll("svg[data-told]"), function (m) { try { PORTAL.plot.told(m, JSON.parse(m.getAttribute("data-told")), m.viewBox.baseVal.width); } catch (e) {} });      // its figures and its months find room at the width they have here (F115)
      if ((filtNow() !== (p.cur ? FILT1 : FILT0) || (p.fs != null && (Object.keys(SRCS[p.fs].FS.F).length || Object.keys(SRCS[p.fs].FS.MS).length))) && !p.ap) n.appendChild(el("p", { cls: "wg-note v-stood", text: STOOD }));
      return n;
    },
    tiles: function (p, id) {
      var tw = whatOf(p, id), own1 = p.own && p.tiles.length === 1 ? p.tiles[0] : null;
      // a dashboard's figure tile (step FX12): a tile of its own width with the app's large figure, not a row across the page
      if (own1) { var t1 = sum(now.rows, own1.m), q1 = { size: (p.size || "w3") + " wg-kpi wg-figure" }, bf = figure(tw ? { _wf: tw.f } : p.aim || {}, own1.m, t1, now.rows); return withWhat(frame(q1, own1.k, "", bf), p, id); }
      return el("div", { cls: "wg-row wg" }, [el("div", { cls: "tiles" }, p.tiles.map(function (t) {
        var total = sum(now.rows, t.m || "amount");
        if (t.calc === "latest") {
          var bm = sums(now.all, function (r) { return r[C.month]; }, t.m), a = bm[M[cmp.a]] || 0, b = bm[M[cmp.b]] || 0, ch = a ? (b / a - 1) * 100 : null;
          return tile(monYear(M[cmp.b]), short(t.m, b), ch == null ? "" : (ch >= 0 ? "▲ " : "▼ ") + share(Math.abs(ch)) + (ch >= 0 ? " up on " : " down on ") + mon(M[cmp.a]) + " (" + signed(t.m, b - a) + ")");
        }
        if (t.calc === "share") {
          var ix = S.dims[t.dim].indexOf(t.value), some = ix < 0 ? 0 : sum(now.rows.filter(function (r) { return r[C[t.dim]] === ix; }), t.m);
          return tile(t.k, total ? share(some / total * 100) : "–", short(t.m, some) + " of " + short(t.m, total));
        }
        var A = M[cmp.a], B = M[cmp.b], key = t.dim ? function (r) { return r[C[t.dim]]; } : null;
        if (t.calc === "count") return tile(t.k, digits(live(sums(now.rows, key, "amount")).length), [span(), money(sum(now.rows, "amount"))].filter(Boolean).join(" · "));
        if (t.calc === "active") {
          var ia = sums(inMonth(now.all, A), key, "amount"), ib = sums(inMonth(now.all, B), key, "amount"), sp = spans(now.all, C[t.dim]), act = live(ib);
          return tile("Active in " + monYear(B), digits(act.length), act.filter(function (k) { return sp[k] && sp[k].first === cmp.b && cmp.b > 0; }).length + " new · " + live(ia).filter(function (k) { return !(Math.abs(ib[k] || 0) >= 1); }).length + " stopped since " + mon(A));
        }
        if (t.calc === "top") {
          var am = sums(now.rows, key, "amount"), by = live(am).map(function (k) { return [k, am[k]]; }).sort(function (x, y) { return y[1] - x[1]; }), all = sum(now.rows, "amount"), topn = by.slice(0, t.n).reduce(function (x, y) { return x + y[1]; }, 0);
          if (t.n === 1) return tile(t.k, by[0] && all ? share(by[0][1] / all * 100) : "–", by[0] ? name(t.dim, by[0][0]) + " · " + money(by[0][1]) : "");
          return tile(t.k, all ? share(topn / all * 100) : "–", t.note + " · " + money(topn));
        }
        if (t.calc === "avgmonth") { var pm = live(sums(now.rows, function (r) { return r[C[t.dim]] + "|" + r[C.month]; }, "amount")).length; return tile(t.k, pm ? money(sum(now.rows, "amount") / pm) : "–", t.note); }
        if (t.calc === "withsub") return tile(t.k, digits(total), digits(sum(now.rows, t.sub)) + " " + PORTAL.exact.word(S.meas[t.sub].label));
        if (t.calc === "head" || t.calc === "types" || t.calc === "started" || t.calc === "stopped" || t.calc === "hoursper") {
          var pa = staffed(now.all), cp = C.person, sa = {}, sb = {}, rb = inMonth(pa, B);
          inMonth(pa, A).forEach(function (r) { sa[r[cp]] = 1; }); rb.forEach(function (r) { sb[r[cp]] = 1; });
          var nA = Object.keys(sa).length, nB = Object.keys(sb).length;
          if (t.calc === "head") { var chg = nA ? (nB / nA - 1) * 100 : null; return tile("Resources in " + monYear(B), digits(nB), chg == null ? "" : (chg >= 0 ? "▲ " : "▼ ") + share(Math.abs(chg)) + " on " + mon(A) + " (" + (nB - nA >= 0 ? "+" : "") + (nB - nA) + ")"); }
          if (t.calc === "types") { var ty = once(rb, "type"), inn = ty[S.dims.type.indexOf("Internal")] || 0, ext = ty[S.dims.type.indexOf("External")] || 0; return tile(t.k, digits(inn) + " · " + digits(ext), nB ? share(ext / nB * 100) + " external in " + mon(B) : ""); }
          if (t.calc === "started") { var ps = spans(pa, cp); return tile(t.k, digits(Object.keys(sb).filter(function (k) { return ps[k].first === cmp.b && cmp.b > 0; }).length), "first charge in " + monYear(B)); }
          if (t.calc === "stopped") return tile(t.k, digits(Object.keys(sa).filter(function (k) { return !sb[k]; }).length), "charged in " + mon(A) + ", not in " + mon(B));
          return tile(t.k, nB ? digits(sum(rb, "hours") / nB) : "–", "average in " + monYear(B));
        }
        if (t.calc === "members") { var mem = ranked(once(staffed(now.rows), t.dim)); return tile(t.k, digits(mem.length), mem[0] ? name(t.dim, mem[0][0]) + " · " + digits(mem[0][1]) : ""); }
        if (tw) return tile(t.k, short(t.m, total * tw.f), "what if · really " + short(t.m, total) + " · " + signed(t.m, total * tw.f - total));      // the what-if's figure, the real one beside it (step FD3)
        return tile(t.k, short(t.m, total), [span(), covered(t.m, now.rows) || (S.words && S.meas[t.m].fmt === "count" ? "" : whole(t.m, total))].filter(Boolean).join(" · "));
      })), whatBar(p, id)]);
    },
    trend: function (p, id) {
      var mk = opt(id, "m", p.m), split = p.split && DIM[p.split] ? p.split : "none", tw = split === "none" && mk === p.m ? whatOf(p, id) : null;
      var body = colsOf(Object.assign({}, p, { by: "month", split: split, _wf: tw ? tw.f : null }), mk, now.rows, id, opt(id, "kind", p.chart || "columns"));
      return withWhat(frame(p, p.title || S.meas[mk].label + " per month", "The four largest keep their colour; the rest are grouped. A month shows only that month." + (adds(mk) ? "" : " A resource in two groups counts in both.") + whatSaid(tw), body), p, id);
    },
    compare: function (p, id) {
      var T2 = twoOf(p, id) || { a: -1, b: -1 }, mk = opt(id, "m", p.m), dim = opt(id, "by", p.by), col = C[dim], A = M[T2.a], B = M[T2.b], key = function (r) { return r[col]; };
      if (p.own && (M.length < 2 || T2.a < 0 && T2.b >= 0) && (!p.cmp || p.cmp === "prev")) return frame(p, p.title || "", "", el("p", { cls: "muted", text: "Two months are needed under these filters to say what changed." }), twoPick(p, id));      // as the app says it: never every figure as a rise from nothing
      var mn = function (m) { return !m ? T2.was ? monYear(T2.was) : "\u2013" : p.own ? monYear(m) : mon(m); };      // a dashboard's tile says the year too, as in the app
      var ra = now.all.filter(function (r) { return r[C.month] === A; }), rb = now.all.filter(function (r) { return r[C.month] === B; }), a = sums(ra, key, mk), b = sums(rb, key, mk), delta = {};
      Object.keys(a).concat(Object.keys(b)).forEach(function (k) { delta[k] = (b[k] || 0) - (a[k] || 0); });
      var all = ranked(delta).filter(function (x) { return Math.abs(x[1]) >= (adds(mk) ? 1 : 0.5); }).sort(function (x, y) { return Math.abs(y[1]) - Math.abs(x[1]); });
      var n = p.n || 12, pg = part(id, n, all.length), shown = all.slice(pg * n, pg * n + n).sort(function (x, y) { return y[1] - x[1]; }), max = Math.max(all.length ? Math.abs(all[0][1]) : 0, 1), box = el("div", { cls: "list" }), less = PORTAL.plot.less(S.meas[mk].label);
      shown.forEach(function (x) {
        var r = el("button", { cls: "mv", type: "button" }, [el("span", { cls: "lab", text: name(dim, x[0]) }), el("span", { cls: "ax" }, [el("i", { cls: x[1] > 0 ? "up" : "dn", style: "background-color:" + PORTAL.plot.tone(x[1] > 0, less) + ";width:" + (Math.abs(x[1]) / max * 50) + "%" })]), el("span", { cls: "val", text: signed(mk, x[1]) })]);
        hint(r, long(dim, x[0]), [mn(A) + " " + whole(mk, a[x[0]]), mn(B) + " " + whole(mk, b[x[0]]), "Change " + signed(mk, x[1])]); on(r, function () { only(dim, +x[0]); }); box.appendChild(r);
      });
      if (!shown.length) box.appendChild(el("p", { cls: "muted", text: T2.a === T2.b ? "Pick two different months to compare." : "Nothing changed between the two months." }));
      var ar = arrows(id, pg, n, all.length); if (ar) box.appendChild(ar);
      var ta = sum(ra, mk), tb = sum(rb, mk);
      return frame(p, p.title || "Compare two months", mn(A) + " " + short(mk, ta) + " → " + mn(B) + " " + short(mk, tb) + ". Net " + signed(mk, tb - ta) + ". The largest changes first.",
        el("div", { style: "display:grid;grid-template-columns:minmax(0,1fr);gap:10px" }, [box, el("div", { cls: "legend" }, [el("span", {}, [el("i", { style: "--c:" + PORTAL.plot.tone(true, less) }), "Increase"]), el("span", {}, [el("i", { style: "--c:" + PORTAL.plot.tone(false, less) }), "Decrease"])])]),
        twoPick(p, id));
    },
    heat: function (p, id) {
      var mk = opt(id, "m", p.m), dim = opt(id, "rows", p.rows), col = C[dim], months = Object.keys(now.rows.reduce(function (o, r) { o[r[C.month] || ""] = 1; return o; }, {})).sort() /* the months its rows have, as in the app; those without one in a column of their own, so a row adds up to its total */, totals = asked(ranked(sums(now.rows, function (r) { return r[col]; }, mk)), p.sort, dim, now.rows), N9 = p.n || 12, pg = part(id, N9, totals.length);
      var cell = sums(now.rows, function (r) { return r[col] + "|" + r[C.month]; }, mk), max = 1, min = 0; Object.keys(cell).forEach(function (k) { if (cell[k] > max) max = cell[k]; if (cell[k] < min) min = cell[k]; });      // a cell below zero to its size in the colour of a fall (F436)
      var head = el("tr", {}, [el("th")]); months.forEach(function (mm) { head.appendChild(el("th", { scope: "col", text: mon(mm) })); }); head.appendChild(el("th", { scope: "col", text: "Total", style: "text-align:right" }));
      var body = el("tbody");
      totals.slice(pg * N9, pg * N9 + N9).forEach(function (x) {
        var nm = name(dim, x[0]), tr = el("tr", {}, [el("th", { cls: "rowh", scope: "row" }, [on(el("button", { type: "button", text: nm, title: "Show only " + nm }), function () { only(dim, +x[0]); })])]);
        months.forEach(function (mm) { var v = cell[x[0] + "|" + mm], HV = PORTAL.plot.heat(v || 0, max, min), td = el("td", { cls: HV.neg ? "neg" : null, style: "--v:" + HV.v.toFixed(1) }); hint(td, nm + ", " + monYear(mm), [whole(mk, v === undefined && !S.meas[mk].avg && !S.meas[mk].ratio ? 0 : v)]); td.classList.add("can"); on(td, function () { choose([[dim, x[0]], ["month", mm]]); }); tr.appendChild(td); });      // a cell shows only its row and its month, as in the app
        tr.appendChild(el("td", { cls: "tot", text: short(mk, x[1]) })); body.appendChild(tr);
      });
      return frame(p, p.title || "Month by month", p.sort ? "Darker means more that month. A name shows only its figures." : "Darker means more that month. Largest first; a name shows only its figures.",
        el("div", { style: "display:grid;grid-template-columns:minmax(0,1fr);gap:10px" }, [el("div", { cls: "heat-wrap" }, [el("table", { cls: "heat" }, [el("thead", {}, [head]), body])]), el("div", { cls: "scale" }, ["Less", el("i"), "More (up to " + short(mk, max) + " in a month)"].concat(min < 0 ? [el("span", { cls: "scale-lo" }, [el("i", { cls: "neg" }), "Below zero (down to " + short(mk, min) + ")"])] : [])), arrows(id, pg, N9, totals.length)]));
    },
    // a line per year, a column per month: years read side by side
    years: function (p, id) {
      var mk = opt(id, "m", p.m || Object.keys(S.meas)[0]), per = sums(now.rows, function (r) { return r[C.month]; }, mk), ys = {}, head = el("tr", {}, [el("th", { scope: "col", text: "Year" })]), body = el("tbody");
      Object.keys(per).forEach(function (m) { if (m) ys[m.slice(0, 4)] = 1; });
      NAMES.forEach(function (n) { head.appendChild(el("th", { scope: "col", cls: "r", text: n })); }); head.appendChild(el("th", { scope: "col", cls: "r", text: "Total" }));
      var tot = sums(now.rows, function (r) { return String(r[C.month]).slice(0, 4); }, mk);
      Object.keys(ys).sort().forEach(function (y) {
        var tr = el("tr", {}, [el("th", { scope: "row", text: y })]);
        NAMES.forEach(function (_, i) {
          var m = y + "-" + (i < 9 ? "0" : "") + (i + 1), v = per[m], td = el("td", { cls: "r" });
          if (v && m in MI) td.appendChild(on(el("button", { type: "button", cls: "cellb" + (MS[MI[m]] ? " on" : ""), text: short(mk, v), title: "Show only " + monYear(m) }), function () { monthOnly(MI[m]); })); else td.textContent = v ? short(mk, v) : "";
          tr.appendChild(td);
        });
        tr.appendChild(el("td", { cls: "r b", text: short(mk, tot[y]) })); body.appendChild(tr);
      });
      return frame(p, p.title || S.meas[mk].label + ", year by year", "A line per year, a column per month. A figure shows only that month.", el("div", { cls: "tbl-wrap" }, [el("table", { cls: "tbl yr" }, [el("thead", {}, [head]), body])]));
    },
    rank: function (p, id) {
      var mk = opt(id, "m", p.m || Object.keys(S.meas)[0]), dim = opt(id, "by", p.by), kd = kOf(dim), rows = now.rows.filter(function (r) { return !(dim === "vendor" && name(dim, kd(r)) === "Not external"); });
      var all = ranked(sums(rows, kd, mk)).filter(function (x) { return x[1] || !counted(mk); }).sort(function (a, b) { return isT(dim) ? (a[0] < b[0] ? -1 : 1) : 0; }), total = sum(rows, mk), n = isT(dim) ? 24 : p.n || PORTAL.plot.apart(10, p.sort), pg = part(id, n, all.length), tw = mk === p.m && dim === p.by ? whatOf(p, id) : null, max = Math.max.apply(null, [all.length ? Math.max.apply(null, all.map(function (x) { return x[1]; })) * (tw && tw.f > 1 ? tw.f : 1) : 0, 1]), box = el("div", { cls: "list" });
      if (p.top && !isT(dim) && all.length > p.top + 1 && (!p.form || p.form === "columns" || p.form === "bars")) {      // the tile's largest apart, the rest counted together, as the app's (step FX12)
        if (p.sort && p.sort.tl) { var lw = {}; lowest(all.map(function (x) { return x[0]; }), function (k) { return all.filter(function (x) { return x[0] === k; })[0][1]; }, p.top).forEach(function (k) { lw[k] = 1; }); all = all.filter(function (x) { return lw[x[0]]; }).concat(all.filter(function (x) { return !lw[x[0]]; })); }
        var ts = {}; all.slice(0, p.top).forEach(function (x) { ts[x[0]] = 1; }); var rs = sum(rows.filter(function (r) { return !ts[kd(r)]; }), mk);
        all = all.slice(0, p.top).concat([["~", rs]]); pg = part(id, n, all.length); max = Math.max(max, rs);
      }
      var keep9 = dim === p.by ? lowOut(p, rows, kd) : null; if (keep9) all = all.filter(function (x) { return keep9(x[0]); }); if (p.count) all = all.filter(function (x) { return x[0] === "~" || x[1]; });
      if (dim === p.by && !isT(dim)) all = asked(all, p.sort, dim, rows);
      var QC = calcOn(p, mk, dim) ? { keys1: all.map(function (x) { return x[0]; }), v1: all.reduce(function (o, x) { o[x[0]] = x[1]; return o; }, {}), total: total } : null, sh = function (v) { return short(mk, v); }, wh = function (v) { return whole(mk, v); };
      if (QC) { calcOf(p, mk, dim, QC); all = QC.keys1.map(function (k) { return [k, QC.v1[k]]; }); pg = part(id, n, all.length); max = Math.max.apply(null, all.map(function (x) { return x[1] || 0; }).concat([0])) || 1; sh = function (v) { return v == null ? "\u2013" : QC.m.fmt(v); }; wh = function (v) { return v == null ? "No figure" : QC.m.full(v); }; if (!all.length) return frame(p, p.title || "", "", el("p", { cls: "muted", text: calcNone(p.calc, dim) })); }
      var low = lowOf(all, { pie: 7, ring: 7, treemap: 14 }[p.form], p.sort), IN = PORTAL.plot.instead(p.form, low), as = IN ? IN.form : p.form; if (noPart(mk, as)) as = ""; if (CHOSEN[as] && (!tw || as === "columns")) return withWhat(chosen(IN ? Object.assign({}, p, { form: as, say: IN.say }) : p, id, mk, dim, all, total, rows, tw), p, id);      // the form the reader chose on the page (columns keep the what-if's marks, step FD3)
      var AL = PORTAL.plot.along(Math.min.apply(null, [0].concat(all.map(function (x) { return x[1]; }))), low && !all.some(function (x) { return x[1] > 0; }) ? 0 : max), NEG = PORTAL.plot.tone(false, PORTAL.plot.less(S.meas[mk].label)), of = !QC && adds(mk) && total && !low;      // a bar below zero runs to the left of it, and no share is said there (step CP1f)
      all.slice(pg * n, pg * n + n).forEach(function (x) {
        var r = el("button", { cls: "rk" + (lit(dim, x[0]) ? " on" : ""), type: "button" }, [el("span", { cls: "lab", text: nm(dim, x[0]) }), el("span", { cls: "track" + (low ? " wg-both" : ""), style: low ? "--z:" + AL.zero + "%" : null }, [el("i", { cls: x[1] < 0 ? "neg" : null, style: AL.bar(x[1]) + (x[1] < 0 ? ";--c:" + NEG + ";background-color:" + NEG : "") }), tw ? el("u", { cls: "wg-wmb", style: "left:" + AL.x(x[1] * tw.f) + "%" }) : null]),
          el("span", { cls: "val", text: sh(x[1]) }), el("span", { cls: "pct", text: of && x[1] != null ? share(x[1] / total * 100) : "" })]);
        hint(r, lg(dim, x[0]), [wh(x[1]), of && x[1] != null ? share(x[1] / total * 100) + " of " + short(mk, total) : "", tw ? "What if: " + whole(mk, x[1] * tw.f) + " · " + signed(mk, x[1] * tw.f - x[1]) : ""]); tap(r, goTo(dim, x[0])); box.appendChild(r);
      });
      var ar = arrows(id, pg, n, all.length); if (ar) box.appendChild(ar);
      if (!all.length) box.appendChild(el("p", { cls: "muted", text: EMPTY })); if (IN) box.appendChild(el("p", { cls: "wg-hint", text: IN.say }));
      if (tw) box.appendChild(whatLine(mk, total * tw.f, total));
      return withWhat(frame(p, (p.title || "Largest " + many(dim)) + (all.length ? " (" + all.length + ")" : ""), (adds(mk) && !low ? "With each one's share. " : "") + "One of them shows only its figures." + whatSaid(tw), box), p, id);
    },
    breakdown: function (p, id) {
      if (p.tb) return tableOwn(p, id);
      var dim = opt(id, "by", p.by), mk = opt(id, "m", p.m), col = C[dim], months = monthsNow(), A = M[cmp.a], B = M[cmp.b], key = function (r) { return r[col]; };
      var per = sums(now.rows, function (r) { return r[col] + "|" + r[C.month]; }, mk), tot = {}; Object.keys(S.meas).forEach(function (k) { tot[k] = sums(now.rows, key, k); });
      var a = sums(now.all.filter(function (r) { return r[C.month] === A; }), key, mk), b = sums(now.all.filter(function (r) { return r[C.month] === B; }), key, mk), keys = {};
      Object.keys(tot[mk]).concat(Object.keys(a), Object.keys(b)).forEach(function (k) { keys[k] = 1; });
      var items = Object.keys(keys).map(function (k) { return { k: k, name: long(dim, k), a: a[k] || 0, b: b[k] || 0, ch: (b[k] || 0) - (a[k] || 0) }; });
      var cols = [{ key: "name", label: DIM[dim].label, val: function (r) { return r.name; }, go: function (r) { only(dim, +r.k); } }];
      months.forEach(function (mm) { cols.push({ key: mm, label: mon(mm), num: 1, val: function (r) { return per[r.k + "|" + mm] || 0; }, text: function (r) { var v = per[r.k + "|" + mm]; return v ? short(mk, v) : ""; } }); });
      cols.push({ key: "total", label: "Total", num: 1, cls: function () { return "b"; }, val: function (r) { return tot[mk][r.k] || 0; }, text: function (r) { return short(mk, tot[mk][r.k]); } });
      Object.keys(S.meas).forEach(function (k) { if (k !== mk) cols.push({ key: "x-" + k, label: S.meas[k].label, num: 1, val: function (r) { return tot[k][r.k] || 0; }, text: function (r) { return tot[k][r.k] ? short(k, tot[k][r.k]) : ""; } }); });
      cols.push({ key: "change", label: mon(A) + " → " + mon(B), num: 1, val: function (r) { return r.ch; }, cls: function (r) { return r.ch > 0 ? "up" : r.ch < 0 ? "dn" : ""; },
        text: function (r) { return Math.abs(r.ch) >= (adds(mk) ? 1 : 0.5) ? signed(mk, r.ch) + (r.a ? "  " + (r.ch >= 0 ? "▲" : "▼") + share(Math.abs(r.ch / r.a * 100)) : "  new") : ""; } });
      // the what-if: the app's table columns (step FD3)
      var tw = dim === p.by && mk === p.m ? whatOf(p, id) : null, T = function (r) { return tot[mk][r.k] || 0; };
      if (tw) { cols.push({ key: "wim", label: "What if", num: 1, cls: function () { return "wg-wimc"; }, val: function (r) { return T(r) * tw.f; }, text: function (r) { return short(mk, T(r) * tw.f); } });
        cols.push({ key: "wimd", label: "Change", num: 1, val: function (r) { return T(r) * tw.f - T(r); }, text: function (r) { return signed(mk, T(r) * tw.f - T(r)); } }); }
      return withWhat(table(p, id, { shape: dim + "|" + mk + "|" + Object.keys(MS).sort().join(","), items: items, cols: cols, sort: "total", size: 15, title: p.title || "Break down by any dimension", lit: function (r) { return isOn(dim, r.k); },
        cap: "One row each, month by month, with the change between the two compared months. A heading sorts; a name shows only its figures." + whatSaid(tw), foot: function (l) { return digits(l.length) + " " + DIM[dim].many + " · " + whole(mk, sum(now.rows, mk)); },
        controls: [] }), p, id);
    },
    // one row per member of a dimension (every project, everyone who charged), with what the lines say of each
    keys: function (p, id) {
      var dim = p.dim, col = C[dim], key = function (r) { return r[col]; }, rows = p.staff ? staffed(now.rows) : now.rows, all = p.staff ? staffed(now.all) : now.all, A = M[cmp.a], B = M[cmp.b], months = monthsNow();
      var amt = sums(rows, key, "amount"), hrs = sums(rows, key, "hours"), ppl = sums(rows, key, "people"), sp = spans(all, col), total = sum(rows, "amount");
      var ia = sums(inMonth(all, A), key, "amount"), ib = sums(inMonth(all, B), key, "amount"), pa = {}, pb = {}, per = sums(rows, function (r) { return r[col] + "|" + r[C.month]; }, "amount"), mains = {}, sets = {};
      inMonth(all, A).forEach(function (r) { pa[r[col]] = 1; }); inMonth(all, B).forEach(function (r) { pb[r[col]] = 1; });
      p.cols.forEach(function (c) { if (c[0] === "main") mains[c[2]] = mainOf(rows, dim, c[2]); if (c[0] === "n") { var o = sets[c[2]] = {}; rows.forEach(function (r) { (o[r[col]] || (o[r[col]] = {}))[r[C[c[2]]]] = 1; }); } });
      var items = p.staff ? Object.keys(amt) : live(amt);
      function status(k) {
        var x = sp[k]; if (!x) return "";
        if (p.staff) return pb[k] ? (x.first === cmp.b && cmp.b > 0 ? "New" : "Active") : x.last < cmp.b ? "Stopped" : "Later";
        if (x.first === cmp.b && cmp.b > 0) return "New"; if (x.first > cmp.b) return "Later";
        return !(Math.abs(ib[k] || 0) >= 1) && x.last < cmp.b ? "Stopped" : "Running";
      }
      var MAKE = {
        name: function (c) { return { key: "name", label: c[1], val: function (k) { return name(dim, k); }, go: function (k) { only(dim, +k); } }; },
        id: function (c) { return { key: "id", label: c[1], val: function (k) { return (S.pid || [])[k] || ""; } }; },
        status: function (c) { return { key: "status", label: c[1] + " (" + mon(B) + ")", val: status, node: function (k) { var t = status(k); return el("span", { cls: "st st-" + t.toLowerCase(), text: t }); } }; },
        spark: function (c) { return { key: "trend", label: c[1], val: function (k) { return amt[k]; }, node: function (k) {
          var vals = months.map(function (mm) { return Math.max(0, per[k + "|" + mm] || 0); }), max = Math.max.apply(null, vals.concat([1])), sk = el("span", { cls: "spark", "aria-hidden": "true" });
          vals.forEach(function (v) { sk.appendChild(el("i", { style: "height:" + Math.max(v ? 8 : 0, v / max * 100) + "%" })); }); return sk; } }; },
        amount: function (c) { return { key: "amount", label: c[1], num: 1, cls: function () { return "b"; }, val: function (k) { return amt[k] || 0; }, text: function (k) { return money(amt[k] || 0); } }; },
        share: function (c) { return { key: "share", label: c[1], num: 1, val: function (k) { return amt[k] || 0; }, text: function (k) { return total ? share((amt[k] || 0) / total * 100) : ""; } }; },
        people: function (c) { return { key: "people", label: c[1], num: 1, val: function (k) { return ppl[k] || 0; }, text: function (k) { return ppl[k] ? digits(ppl[k]) : ""; } }; },
        hours: function (c) { return { key: "hours", label: c[1], num: 1, val: function (k) { return hrs[k] || 0; }, text: function (k) { return hrs[k] ? digits(hrs[k]) : ""; } }; },
        change: function () { return { key: "change", label: mon(A) + " → " + mon(B), num: 1, val: function (k) { return (ib[k] || 0) - (ia[k] || 0); }, cls: function (k) { var d = (ib[k] || 0) - (ia[k] || 0); return d > 0 ? "up" : d < 0 ? "dn" : ""; },
          text: function (k) { var d = (ib[k] || 0) - (ia[k] || 0); return Math.abs(d) >= 1 ? signed("amount", d) : ""; } }; },
        first: function (c) { return { key: "first", label: c[1], val: function (k) { return sp[k] ? sp[k].first : 99; }, text: function (k) { return sp[k] ? monYear(M[sp[k].first]) : ""; } }; },
        last: function (c) { return { key: "last", label: c[1], val: function (k) { return sp[k] ? sp[k].last : -1; }, text: function (k) { return sp[k] ? monYear(M[sp[k].last]) : ""; } }; },
        months: function (c) { return { key: "months", label: c[1], num: 1, val: function (k) { return sp[k] ? sp[k].n : 0; } }; },
        main: function (c) { return { key: c[2], label: c[1], val: function (k) { return mains[c[2]][k] || ""; } }; },
        n: function (c) { return { key: "n-" + c[2], label: c[1], num: 1, val: function (k) { return Object.keys(sets[c[2]][k] || {}).length; } }; }
      };
      return table(p, id, { shape: dim + "|" + cmp.a + "|" + cmp.b, items: items, cols: p.cols.map(function (c) { return MAKE[c[0]](c); }), sort: "amount", size: p.size || 15, title: p.title + " (" + items.length + ")", searchText: p.searchText, cap: p.cap,
        lit: function (k) { return isOn(dim, k); }, foot: function (l) { return digits(l.length) + " " + p.many + (p.staff ? "" : " · " + exact(l.reduce(function (t, k) { return t + (amt[k] || 0); }, 0))); } });
    },
    // who started and who stopped charging, month by month
    flow: function (p) {
      var pa = staffed(now.all), cp = C.person, sp = spans(pa, cp), seen = {}, join = {}, leave = {}, months = monthsNow(), box = el("div", { cls: "flow" });
      pa.forEach(function (r) { (seen[r[cp]] || (seen[r[cp]] = {}))[MI[r[C.month]]] = 1; });
      Object.keys(seen).forEach(function (k) { var x = seen[k]; M.forEach(function (_, i) { if (!i) return; if (x[i] && !x[i - 1] && sp[k].first === i) join[i] = (join[i] || 0) + 1; if (!x[i] && x[i - 1]) leave[i] = (leave[i] || 0) + 1; }); });
      var max = Math.max.apply(null, months.map(function (mm) { var i = MI[mm]; return Math.max(join[i] || 0, leave[i] || 0); }).concat([1]));
      months.forEach(function (mm) {
        var i = MI[mm], up = join[i] || 0, dn = leave[i] || 0, c = el("button", { cls: "fc" + (i === cmp.b ? " on" : ""), type: "button" }, [
          el("span", { cls: "fu" }, [el("span", { cls: "fv", text: up ? "+" + up : "" }), el("i", { style: "height:" + (up / max * 100) + "%" })]),
          el("span", { cls: "fd" }, [el("i", { style: "height:" + (dn / max * 100) + "%" }), el("span", { cls: "fv", text: dn ? "-" + dn : "" })]), el("span", { cls: "fm", text: mon(mm) })]);
        hint(c, monYear(mm), [i === 0 ? "First month of the data: nothing to compare" : up + " started charging", i === 0 ? "" : dn + " stopped (charged in " + mon(M[i - 1]) + ", not in " + mon(mm) + ")"]);
        if (i > 0) on(c, function () { cmp.a = i - 1; cmp.b = i; draw(); });
        box.appendChild(c);
      });
      return frame(p, p.title, "Per month, from the lines: a resource starts in its first month with a charge, stops when it charged the month before and not this one. A month compares it with the month before.",
        el("div", { style: "display:grid;grid-template-columns:minmax(0,1fr);gap:10px" }, [box, el("div", { cls: "legend" }, [el("span", {}, [el("i", { style: "--c:var(--s2)" }), "Started"]), el("span", {}, [el("i", { style: "--c:var(--s3)" }), "Stopped"])])]));
    },
    // amount divided by hours, the highest ten
    rates: function (p, id) {
      var dim = opt(id, "by", p.by), col = C[dim], key = function (r) { return r[col]; }, staff = now.rows.filter(function (r) { return r[C.hours] > 0; }), amt = sums(staff, key, "amount"), hrs = sums(staff, key, "hours");
      var all = Object.keys(amt).filter(function (k) { return hrs[k] >= 40; }).map(function (k) { return [k, amt[k] / hrs[k], hrs[k]]; }).sort(function (x, y) { return y[1] - x[1]; }), shown = all.slice(0, 10), max = Math.max.apply(null, shown.map(function (x) { return x[1]; }).concat([1])), box = el("div", { cls: "list" });
      shown.forEach(function (x) {
        var r = el("button", { cls: "rk" + (lit(dim, x[0]) ? " on" : ""), type: "button", style: "grid-template-columns:minmax(0,46%) minmax(0,1fr) 64px" }, [el("span", { cls: "lab", text: name(dim, x[0]) }), el("span", { cls: "track" }, [el("i", { style: "width:" + (x[1] / max * 100) + "%" })]), el("span", { cls: "val", text: S.cur + x[1].toFixed(1) })]);
        hint(r, long(dim, x[0]), [S.cur + x[1].toFixed(2) + " per hour", digits(x[2]) + " hours charged"]); on(r, function () { only(dim, +x[0]); }); box.appendChild(r);
      });
      if (!shown.length) box.appendChild(el("p", { cls: "muted", text: "No staff hours in this view." }));
      return frame(p, "Cost per hour", "Amount divided by hours, highest ten" + (all.length > 10 ? " of " + all.length : "") + ". Lines without hours and entries under 40 hours are left out.", box);
    },
    // a living block (step DF1; the owner's observation 349, chosen "Same view and animation"): the block itself, drawn by the canvas's
    // own block drawer and played by the canvas's mover once the page stands (`blocksLay`), as the app does; without the playing slice
    // (a file written by a file) its name alone
    block: function (p, id) {
      var bh = el("div", { cls: "wp-cvt wp-bk" }), node = frame({ size: (p.size || "w6") + " wg-kpi wg-text wg-blk" }, p.title || "", "", el("div", { cls: "wp wp-cvw" }, [bh]));
      if (CV && BL && p.bk) BLK.push({ p: p, id: id, host: bh, x: AT }); else bh.appendChild(el("p", { cls: "muted", text: "A living block: it plays in the app." }));
      if (p.stood && filtNow() !== FILT0) node.appendChild(el("p", { cls: "wg-note v-stood", text: STOOD })); return node;
    },
    lines: function (p, id) {
      var cols = M.length ? [{ key: "month", label: "Month", val: function (r) { return r[C.month]; }, text: function (r) { return r[C.month] ? monYear(r[C.month]) : ""; } }] : [];
      p.cols.forEach(function (c) {
        if (c[2] === "sum") cols.push({ key: c[0], label: c[1], num: 1, cls: c[3] ? function () { return "b"; } : null, val: function (r) { return r[C[c[0]]]; }, text: function (r) { return c[3] ? exact(r[C[c[0]]]) : r[C[c[0]]] ? String(r[C[c[0]]]) : ""; } });
        else if (c[2] === "id") cols.push({ key: c[0], label: c[1], val: function (r) { return (S[c[0]] || [])[r[C[c[3]]]] || ""; } });
        else cols.push({ key: c[0], label: c[1], sheet: PORTAL.names.by(DIM[c[0]]), val: function (r) { return name(c[0], r[C[c[0]]]); }, go: function (r) { only(c[0], r[C[c[0]]]); } });
      });
      var m0 = Object.keys(S.meas).filter(function (k) { return PORTAL.figures.each(S.meas[k]); }).sort(function (x, y) { return (S.meas[x].fmt === "money") - (S.meas[y].fmt === "money"); });      // the amount last, as on the page
      return table(p, id, { cls: "lines", shape: "lines", items: now.rows, cols: cols, sort: p.sort, size: 25, title: p.title || "Every line", searchText: "Search " + (p.many || "lines"), cap: p.cap || "The lowest level, one line each. A heading sorts; a value shows only its lines.",
        foot: function (l) { return digits(l.length) + " " + (p.many || "lines") + m0.map(function (k) { var v = sum(l, k); return " · " + (S.meas[k].each ? PORTAL.howmade.told(S.meas[k], v, whole(k, v)) : whole(k, v)); }).join(""); } });
    }
  };
  var kept = {};
  function table(p, id, o) {
    var st = kept[id] || (kept[id] = {}), holder = el("div"), size = o.size;
    if (st.shape !== o.shape) { st.shape = o.shape; st.q = ""; st.sort = o.sort; st.dir = o.dir || -1; st.page = 0; }
    function text(c, r) { return c.text ? c.text(r) : String(c.val(r)); }
    function fill() {
      var s = st.q.toLowerCase(), cols = o.cols, items = !s ? o.items.slice() : o.items.filter(function (r) { for (var i = 0; i < cols.length; i++) if (!cols[i].num && text(cols[i], r).toLowerCase().indexOf(s) >= 0) return true; return false; });
      var sc = cols.filter(function (c) { return c.key === st.sort; })[0] || (st.sort === "" ? null : cols[0]);      // (no column named: the rows as they are handed)
      var byN = sc && sc.sheet ? PORTAL.names.sorter(items.map(sc.val), sc.sheet) : null; if (sc) items.sort(function (x, y) { var a = sc.val(x), b = sc.val(y); return (byN ? byN(a, b) : a < b ? -1 : a > b ? 1 : 0) * st.dir; });
      var pages = Math.max(1, Math.ceil(items.length / size)); if (st.page >= pages) st.page = pages - 1;
      var head = el("tr");
      cols.forEach(function (c) {
        var lit = st.sort === c.key, b = on(el("button", { type: "button", text: c.label + (lit ? (st.dir < 0 ? " ▼" : " ▲") : "") }), function () { if (lit) st.dir = -st.dir; else { st.sort = c.key; st.dir = c.num ? -1 : 1; } st.page = 0; fill(); });
        head.appendChild(el("th", { scope: "col", cls: (c.num ? "r" : "") + (lit ? " on" : ""), "aria-sort": lit ? (st.dir < 0 ? "descending" : "ascending") : "none" }, [b]));
      });
      var body = el("tbody");
      items.slice(st.page * size, st.page * size + size).forEach(function (r) {
        var tr = el("tr", { cls: o.lit && o.lit(r) ? "picked" : "" });
        cols.forEach(function (c) {
          var td = el("td", { cls: (c.num ? "r" : "") + (c.cls ? " " + c.cls(r) : "") });
          if (c.node) td.appendChild(c.node(r)); else if (c.go) td.appendChild(on(el("button", { type: "button", cls: "cellb", text: text(c, r), title: "Show only " + text(c, r) }), function () { c.go(r); })); else td.textContent = text(c, r);
          if (o.dress) o.dress(td, r, c); tr.appendChild(td);
        });
        body.appendChild(tr);
      });
      if (!items.length) body.appendChild(el("tr", {}, [el("td", { colspan: cols.length, cls: "muted", text: "Nothing matches." })]));
      var end = o.total && items.length ? el("tfoot", {}, [el("tr", {}, cols.map(function (c, i) { if (!i) return el("th", { scope: "row", text: o.total.words }); var tx = o.total.text(c, items), td = el("td", { cls: c.num ? "r" : "", text: tx }); return tx && o.total.how ? PORTAL.howmade.lay(td, o.total.how(c)) : td; }))]) : null;
      var a = el("button", { cls: "btn pg", type: "button", "aria-label": "Previous page", text: "‹" }), b2 = el("button", { cls: "btn pg", type: "button", "aria-label": "Next page", text: "›" });
      a.disabled = st.page === 0; b2.disabled = st.page >= pages - 1; on(a, function () { st.page--; fill(); }); on(b2, function () { st.page++; fill(); });
      holder.textContent = "";
      holder.appendChild(el("div", { cls: "tbl-wrap" }, [el("table", { cls: "tbl" + (o.cls ? " " + o.cls : "") }, [el("thead", {}, [head]), body, end])]));
      holder.appendChild(el("div", { cls: "tbl-foot" }, [el("span", { cls: "muted", text: o.foot(items) }), el("div", { cls: "pager" }, [el("span", { cls: "count", text: items.length ? digits(st.page * size + 1) + " to " + digits(Math.min(items.length, (st.page + 1) * size)) + " of " + digits(items.length) : "0" }), a, b2])]));
    }
    fill();
    var box = el("input", { type: "search", placeholder: o.searchText || "Search", "aria-label": o.searchText || "Search", value: st.q });
    box.addEventListener("input", held(function () { st.q = box.value; st.page = 0; fill(); }));
    var f = frame(p, o.title, o.cap, holder, (o.controls || []).concat(o.bare ? [] : [box])); if (o.cls) f.classList.add(o.cls);
    return f;
  }

  // ---- a tile's head as the app's (plan step U11; the owner's observation 98: "The downloaded HTML does not respect the format of the
  // application"): the title on the left; on its row at the top right the Measure as icons (a KPI of the reader's own: its form, Measure
  // and By, by the app's one rule of a chart's head, PORTAL.chead, carried in this file), the chart icon with every form this viewer
  // draws, and three dots with what a file can do with one tile (PORTAL.chead.dots, "file": its figures as a spreadsheet, the tile as a
  // picture, the lines behind it; nothing that arranges); the tile's other choices on one line under the title, as in the app
  var FL = PORTAL.filelook, CH = PORTAL.chead, ART = S.art || {}, stepAt = null;
  var NATIVE = { pivot: "Pivot table", bridge: "What changed", heat: "Heat map", table: "Table", bars: "Bars", columns: "Columns", line: "Line", area: "Area" };
  function art(f) {
    var s = sv("svg", { "class": "wg-ci", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" }), k = ART[f] ? f : "columns";
    if (ART[k]) s.innerHTML = ART[k];
    return el("span", { cls: "wg-cic", "data-art": k }, [s]);
  }
  // what a tile counts and how it is grouped, where another form can show it: { dim, mk, native } (null: a row of figures, a list of lines)
  function groupOf(p, id) {
    var m0 = p.m || Object.keys(S.meas)[0], g = gOf(p, id, m0); if (g && p.own) g.own = true;      // a KPI of the reader's own: the app's pills
    return g;
  }
  // `byKey`: the file's own choice its By sets; a grouping chosen across the months (a member's tile by month, a monthly tile by a member) is
  // drawn in a form that follows it (`cross`: columns by month, bars by a member), as the app's chart is (step HD1)
  function gOf(p, id, m0) {
    var g = null;
    switch (p.kind) {
      case "trend": g = { dim: opt(id, "by", "month"), nat: "month", mk: opt(id, "m", m0), native: opt(id, "kind", p.chart || "columns") }; break;
      case "years": g = { dim: opt(id, "by", "month"), nat: "month", mk: opt(id, "m", m0), native: "table" }; break;
      case "rank": g = { dim: opt(id, "by", p.by), nat: p.by, mk: opt(id, "m", m0), native: p.form && CHOSEN[p.form] ? p.form : "bars" }; break;
      case "compare": g = { dim: opt(id, "by", p.by), nat: p.by, mk: opt(id, "m", m0), native: "bridge" }; break;
      case "heat": g = { dim: opt(id, "rows", p.rows), nat: p.rows, mk: opt(id, "m", m0), native: "heat", byKey: "rows" }; break;
      case "breakdown": g = { dim: opt(id, "by", p.by), nat: p.by, mk: opt(id, "m", m0), native: "table" }; break;
      case "block": return p.m && S.meas[p.m] ? { dim: p.by ? opt(id, "by", p.by) : null, mk: opt(id, "m", p.m), native: "bars", own: true, block: true, bk: p.bk && p.bk.bk ? String(p.bk.bk) : "" } : null;      // a living block that counts this file's lines: its kind, Measure and By (its kind is the block's)
      case "rates": return { dim: opt(id, "by", p.by), mk: "", native: "bars", noM: true, noMonth: true };      // amount over hours: By alone, never by month
      case "lines": return { dim: null, mk: "", native: "lines" };      // every line: its form alone, as the app's (PORTAL.chead: no Measure)
      case "kpi": return p.form === "text" ? null : { dim: p.by && !p.by2 && !p.m2 && (p.by === "month" || DIM[p.by]) ? p.by : null, mk: p.m, native: p.form, own: true };
    }
    if (g && g.nat && (g.dim === "month") !== (g.nat === "month")) { g.cross = true; g.native = g.dim === "month" ? "columns" : "bars"; }
    return g;
  }
  function noPart(mk, f) { return !!mk && (rate(mk) || !!S.meas[mk].made) && !!CHOSEN[f] && f !== "columns"; }      // a rate is no part of a whole, as the app says it (step VF1)
  function formsOf(g) {
    var list = (g.dim ? FL.forms(g.dim) : []).filter(function (f) { return !noPart(g.mk, f[0]); });
    var mine = list.filter(function (f) { return f[0] === g.native; })[0] || [g.native, NATIVE[g.native] || g.native];      // the form it is drawn in first
    return [mine].concat(list.filter(function (f) { return f[0] !== g.native; }));
  }
  // the tile in another form the viewer draws, with the same figures (what it counts, how it is grouped, its title)
  function alt(p, id, f, g, title) {
    var q = { size: p.size, title: title, m: g.mk, by: g.dim };
    if (p.kind === "kpi" && p.split && (f === "columns" || f === "bars")) return kpi(Object.assign({ kind: "kpi", form: f, split: p.split }, q), id);      // a split tile stays stacked as columns and as bars (step DF1)
    if (f === "columns" || f === "line" || f === "area" || f === "radar") return kpi(Object.assign({ kind: "kpi", form: f }, q), id);
    if (g.dim === "month" || noPart(g.mk, f)) return null;
    if (f === "bars") return DRAW.rank(Object.assign({ kind: "rank" }, q), id);
    if (CHOSEN[f]) return DRAW.rank(Object.assign({ kind: "rank", form: f }, q), id);
    if (f === "table") return DRAW.breakdown(Object.assign({ kind: "breakdown" }, q), id);
    return null;
  }
  function shut(sel) { Array.prototype.forEach.call(root.querySelectorAll(sel || ".wg-fpop, .wg-mmenu, .wg-hpop"), function (x) { x.remove(); }); }
  var PANELS = S.panels;
  function p0(id) { return PANELS[+id.slice(1)] || {}; }
  // the tile's one head (step HD1; observation 355: "One shared head"): drawn by the app's own drawer, PORTAL.headDraw, carried in this
  // file, handed the tile as values and an engine of the file's own (`e`): the forms this viewer draws for its grouping, the chart's
  // drawing, and a change put as the file's own choice for the visit (its form, its Measure, its grouping); mode "file" (PORTAL.chead:
  // no filter of its own, the file's filters are its own row; nothing kept)
  var HD = PORTAL.headDraw;
  function dimsAll() { return (M.length ? [["month", "Month"]] : []).concat(S.dimsAll.map(function (x) { return [x.key, x.label]; })); }
  function headOf(node, id, g) {
    // Measure and By name what the file's lists hold: the measure an average is of, the date a quarter is of; a field of words counted stands in the list by its own words (step CP1b)
    var WY = (S.ways || {})[g.mk], t9 = tOf(g.dim), nowF = ui[id] && ui[id].as || g.native, d = { form: nowF, m: WY && !WY.word ? String(g.mk).replace(/~\w+$/, "") : g.mk || "", dims: g.dim ? [t9 ? t9.k : g.dim] : [] };
    var e = heldAll({ art: art, about: function () { return { forms: formsOf(g) }; },
      put: function (d0, key, v) {
        var u = ui[id] || (ui[id] = {}), o = JSON.parse(JSON.stringify(d0));
        if (key === "form") { if (p0(id).kind === "trend" && !g.cross && /^(columns|line|area)$/.test(v)) { u.kind = v; delete u.as; } else if (v === g.native) delete u.as; else u.as = v; o.form = v; }
        else if (key === "m") { if (!S.meas[v]) return { why: "This chart cannot be shown that way." }; u.m = v; u.p = 0; o.m = v; }
        else if (key === "dim.0") { if (v !== "month" && !DIM[v]) return { why: "This chart cannot be shown that way." }; u[g.byKey || "by"] = v; u.p = 0; delete u.as; if (p0(id).dr) u.flat = 1; o.dims = [v]; }      // (another By chosen: a chart of that grouping, with no levels)
        else return { why: "This chart cannot be changed here." };
        return { d: o };
      } });
    var no9 = p0(id).no || [], can = function (x) { return no9.indexOf(x[0]) < 0; };      // (a chart of another source: not what the file holds for some of its rows alone)
    var a = { d: d, measures: (WY && WY.word ? [g.mk] : []).concat(Object.keys(S.meas), g.mk && S.meas[g.mk] && S.meas[g.mk].made ? g.mk : []).map(function (k) { return [k, S.meas[k].label]; }).filter(can), dims: dimsAll().filter(function (x) { return can(x) && (!g.noMonth || x[0] !== "month"); }) };
    var kinds = g.block && PORTAL.blocks && PORTAL.blocks.ART && g.bk ? { list: [[g.bk, (PORTAL.blocks.called && PORTAL.blocks.called(p0(id).bk)) || g.bk]], now: g.bk, art: PORTAL.blocks.ART, pick: function () {} } : null;      // a living block: its kind as its form, as the app draws it
    if (g.block && !kinds) return null;
    return HD.head(node, { e: e, a: a, it: { id: id }, mode: "file", kinds: kinds, noM: !!g.noM || !g.mk, set: function () { draw(); } });
  }
  // what one tile's three dots do in a file
  // a cell a spreadsheet would take for a formula is written as words (step SEC, S12.5; the canvas's `csvText`, the viewer's own copy)
  function csv(rows) { return "﻿" + rows.map(function (r) { return r.map(function (v) { v = String(v == null ? "" : v); v = /^[=+\-@\t\r]/.test(v) && !/^[+-]?\d[\d.,]*(e[+-]?\d+)?%?$/i.test(v) ? "'" + v : v; return /[",\n;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(","); }).join("\r\n"); }
  function give(name, data, type) { var a = doc.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type: type })); a.download = name; doc.body.appendChild(a); a.click(); a.remove(); }
  function stem(t) { t = String(t).replace(/\s\(\d[\d,]*\)$/, ""); return (S.file || "page") + "-" + (String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "tile"); }
  function figures(node, g, id) {
    if (g && g.native === "bridge" && !(ui[id] && ui[id].as)) {         // two months compared: each member's figure in both and the change
      var cf = function (m) { return sums(now.all.filter(function (r) { return r[C.month] === m; }), function (r) { return r[C[g.dim]]; }, g.mk); }, T2 = twoOf(p0(id), id) || cmp, A = M[T2.a], B = M[T2.b], fa = cf(A), fb = cf(B), ks = {};
      Object.keys(fa).concat(Object.keys(fb)).forEach(function (k) { ks[k] = (fb[k] || 0) - (fa[k] || 0); });
      return [[label(g.dim), A ? monYear(A) : T2.was ? monYear(T2.was) : "", B ? monYear(B) : "", "Change"]].concat(ranked(ks).map(function (x) { var r2 = PORTAL.exact.cell; return [long(g.dim, x[0]), r2(fa[x[0]]), r2(fb[x[0]]), r2(x[1])]; }));
    }
    var P9 = p0(id); if (P9.sheet && (P9.kind === "still" || asDrawn(P9, id))) return P9.sheet;      // a table as the app drew it: the columns and rows it shows there (step S17-Fc, F264)
    var ts = TCOLS[id]; if (ts && !(ui[id] && ui[id].as) && node.querySelector("table")) return [ts.cols.map(function (c) { return c.label; })].concat(ts.rows.map(function (r) { return ts.cols.map(function (c) {
      return figOf9(c, r); }); }), ts.tot && ts.rows.length ? [ts.cols.map(function (c, i) { return !i ? PORTAL.tablook.WORDS[ts.tot] : !c.num ? "" : ts.tot === "count" ? PORTAL.tablook.count(c, ts.rows) : figOf9(c, { k: ts.all, i: -1 }); })] : []);
    function figOf9(c, r) { if (!c.num) return c.text(r); if (r.k !== "~" && r.k !== ts.all && c.fig && c.fig(r) == null) return ""; if (c.key === "share") return c.text(r); var v = c.val(r); return typeof v === "number" && isFinite(v) ? PORTAL.exact.cell(v) : ""; }
    if (g && g.dim && g.mk) {
      var t = sums(now.rows, kOf(g.dim), g.mk), keys = Object.keys(t), P8 = p0(id);      // (by quarter, by week: counted by the period, never looked up as a column)
      keys = isT(g.dim) ? keys.sort() : asked(ranked(t), P8.by === g.dim ? P8.sort : "", g.dim, now.rows).map(function (x) { return x[0]; });
      return [[label(g.dim), S.meas[g.mk].label]].concat(keys.map(function (k) { return [lg(g.dim, k), PORTAL.exact.cell(t[k])]; }));
    }
    var pvb = node.querySelector(".wg-pvb"), sh = pvb && pvb._sheet ? pvb._sheet() : null; if (sh) return [sh.head].concat(sh.rows());      // a pivot: the table as it stands, every row of it
    var tb = node.querySelector("table"); if (tb) return Array.prototype.map.call(tb.querySelectorAll("tr"), function (tr) { return Array.prototype.map.call(tr.children, function (c) { return c.textContent.trim(); }); });
    var tl = node.classList.contains("tile") ? [node] : node.querySelectorAll(".tile");
    return [["Figure", "Value", "Note"]].concat(Array.prototype.map.call(tl, function (x) { return [".k", ".v", ".d"].map(function (c) { return ((x.querySelector(c) || {}).textContent || "").trim(); }); }));
  }
  function picture(node, name, clip) {      // `clip` [done, failed]: handed on as the PNG for the clipboard (point B79), else a file
    function out(b) { if (clip) { if (b) clip[0](b); else clip[1](new Error("no picture")); } else if (b) give(stem(name) + ".png", b, "image/png"); else give(stem(name) + ".svg", svg, "image/svg+xml"); }
    var css = ""; Array.prototype.forEach.call(root.querySelectorAll("style"), function (st) { css += st.textContent; });
    css = css.replace(/:host\(([^)]*)\)/g, ".pz-host$1").replace(/:host/g, ".pz-host");
    var r = node.getBoundingClientRect(), w = Math.ceil(r.width), ht = Math.ceil(r.height), c = node.cloneNode(true);
    Array.prototype.forEach.call(c.querySelectorAll(".wg-hh, .wg-more, .wg-hpop"), function (x) { x.remove(); });
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + ht + '"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" class="pz-host" style="width:' + w + "px;height:" + ht + 'px"><style>' +
      css.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</style>" + new XMLSerializer().serializeToString(c) + "</div></foreignObject></svg>";
    var img = new Image();
    img.onload = function () {
      try {
        var cv = doc.createElement("canvas"); cv.width = w * 2; cv.height = ht * 2; var g = cv.getContext("2d");
        g.fillStyle = getComputedStyle(node).backgroundColor || "#fff"; g.fillRect(0, 0, cv.width, cv.height); g.scale(2, 2); g.drawImage(img, 0, 0);
        cv.toBlob(out, "image/png");
      } catch (e) { out(null); }
    };
    img.onerror = function () { out(null); };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  // the lines behind the figures: the page's own table of them where it has one, else (a dashboard, step FX12) in the one window, as the
  // app shows them from a tile's three dots (`S.every`); drawn again with the page while it is open
  var LINES = !!S.every || S.panels.some(function (p) { return p.kind === "lines"; }), EVW = null;
  // (`own`: the lines behind one figure of a pivot, under its name)
  function linesGo(own, title, said) {
    if (own && own.length === undefined) own = null; if (!S.every) { var ln = root.querySelector('[data-wg-kind="lines"]'); if (ln) ln.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (EVW) return; var body = el("div", { cls: "wg-ab-body v-every" });
    EVW = PORTAL.win.open({ root: root, cls: "wg-ab wg-lnwin", title: own ? title : "The " + (S.words ? S.words[1] : "lines") + " behind " + S.title, line: [own ? said : span(), S.every.part ? "Only the columns this page uses are in this file." : ""].filter(Boolean).join(" · "), body: body, full: { key: "lines:file", id: "v-ln-full" }, closed: function () { EVW = null; } });
    EVW.fill = held(function () { body.textContent = ""; var was = now.rows, n; if (own) now.rows = own; try { n = now.rows.length ? DRAW.lines(Object.assign({}, S.every, { title: "", cap: "" }), own ? "behind" : "every") : null; } finally { now.rows = was; } if (n) { n.classList.remove("panel"); var ph = n.querySelector(":scope > .panel-head"), c = ph && ph.querySelector(".ctl"); if (ph) ph.replaceWith(c || ""); body.appendChild(n); } });
    EVW.fill();
  }
  // the three dots: the app's drawer with what a file can do with one tile (PORTAL.chead.dots, "file")
  function dots(node, id, g, name) {
    return HD.dots(node, { entries: CH.dots({ where: "file", rows: LINES && (!AT || !!S.every && !S.every.hid), many: S.words ? S.words[1] : "lines" }), name: name, root: root, act: held(function (k) {
      if (k === "sheet") give(stem(name) + ".csv", csv(within(p0(id), id, function () { return figures(node, g, id); })), "text/csv");
      else if (k === "picture") picture(node, name);
      else if (k === "copypic") HD.copy(new Promise(function (ok, no) { picture(node, name, [ok, no]); }), function () { picture(node, name); });
      else if (k === "lines") linesGo();
    }) });
  }
  // the head laid out as the app's: the title on the left, the one head on its row at the top right (PORTAL.headDraw); what only a file
  // chooses (the months compared) on one line under the title; a trend keeps the split it was made with, as the app's (observation 355)
  function dress(node, p, id, g) {
    var ph = node.querySelector(":scope > .panel-head"), name = ph ? (ph.querySelector("h3, h4") || {}).textContent || "" : (p.title || "");
    if (!ph) {                                                         // a row of figures: each figure's own three dots, at its top right
      Array.prototype.forEach.call(node.querySelectorAll(".tile"), function (t, j) { var k = (t.querySelector(".k") || {}).textContent || ""; t.classList.add("v-dotted"); t.appendChild(el("div", { cls: "wg-hr v-tdots" })); dots(t, id + "t" + j, null, k); });
      return;
    }
    ph.classList.add("hd"); var h4 = ph.querySelector("h3, h4"); if (h4) h4.classList.add("sc-t"); if (h4 && p.own && p.title) h4.textContent = p.title + (p.count && g && g.dim && g.mk ? " (" + within(p, id, function () { var v = sums(now.rows, kOf(g.dim), g.mk); return Object.keys(v).filter(function (k) { return v[k]; }).length; }) + ")" : "");      // a tile of the dashboard's own: its title alone, as the app's (step FX12)
    var ctl = ph.querySelector(":scope > .ctl");
    if (ctl) Array.prototype.slice.call(ctl.querySelectorAll(":scope > label.by")).forEach(function (l) {
      var t = l.firstChild && l.firstChild.nodeType === 3 ? l.firstChild.nodeValue.trim() : "";
      if (g && (t === "Measure" || t === "Show" || t === "By")) l.remove();      // a KPI of the reader's own: the head stands for them
    });
    if (ctl) { if (ctl.children.length) ctl.classList.add("wg-under"); else ctl.remove(); }
    ph.appendChild(el("div", { cls: "wg-hr" }));
    if (g) headOf(node, id, g);
    dots(node, id, g, name);
  }
  // a tile drawn: in the form chosen in the file, its head as the app's, lit or not by the step chosen
  var TONE_OK = /^(#[0-9a-fA-F]{6}|var\(--[a-z0-9-]{1,24}\)|rgba\(\d{1,3},\d{1,3},\d{1,3},(0|1|0?\.\d{1,3})\)|color-mix\(in srgb, (#[0-9a-fA-F]{6}|var\(--[a-z0-9-]{1,24}\)) \d{1,3}%, transparent\))$/;
  // what a tile with filters of its own is drawn, and its notice read, under: the file's lines those let through (`mine`), and its own months
  function underOwn(p, o, fn) {
    if (!o) return fn(); var was = [now.rows, now.all, now.span], mine = o.rows;
    now.rows = mine; now.all = o.all; now.span = o.span; OWN = mine; if (p.only && (p.ap || p.only.month)) OWNS = o.said.join(" \u00b7 "); if (p.ap && !(p.only && p.only.month)) { OWNM = {}; M.forEach(function (m) { OWNM[m] = 1; }); } if (p.only && Array.isArray(p.only.month) && p.only.month.length) { OWNM = {}; p.only.month.forEach(function (m) { if (m in MI) OWNM[m] = 1; }); }
    try { return fn(); } finally { now.rows = was[0]; now.all = was[1]; now.span = was[2]; OWN = null; OWNM = null; OWNS = ""; }
  }
  // the level a chart that goes deeper stands at: the members gone down through (their numbers here), and its panel at that level
  function pathOf(p, id) { return opt(id, "path", p.dr.path.map(function (x, j) { if (tOf(p.dr.dims[j])) return plainName(x); var k = OWNIO.find(p.dr.dims[j], plainName(x)); return k === null ? -1 : k; })); }
  function levelOf(p, id) { if (!p.dr || (ui[id] || {}).flat) return p; var was = p.dr.at[p.dr.path.length], q = {}; Object.keys(p).forEach(function (k) { if (!(k in was)) q[k] = p[k]; }); return Object.assign(q, p.dr.at[pathOf(p, id).length]); }
  function crumbOf(p, id) {
    var path = pathOf(p, id); if (ui[id].flat || !path.length) return null; var c = el("span", { cls: "wg-crumb" }, [upTo(id, 0, "All " + many(p.dr.dims[0]))]);
    path.forEach(function (k, j) { var t = lg(p.dr.dims[j], k); c.appendChild(el("i", { text: "\u203a" })); c.appendChild(j < path.length - 1 ? upTo(id, j + 1, t) : el("b", { text: t })); }); return c;
  }
  function upTo(id, n, t) { return on(el("button", { type: "button", text: t, title: "Back up to here" }), function () { up(id, n); }); }
  function up(id, n) { down(id, ui[id].path.slice(0, n)); }
  function down(id, path) { var u = ui[id]; u.path = path; u.p = 0; delete u.by; delete u.rows; delete u.hid; draw(); }
  // what a tile counts, for as long as `fn` runs: the lines its own filters and the level it stands at let through (its drawing, its notice, its spreadsheet)
  function within(p, id, fn) {
    var o9 = ownOf(p); return underOwn(p, o9, function () {
      if (!p.dr || (ui[id] || {}).flat) return rowsFor(p, id, o9, null, null, fn); var path = pathOf(p, id), was = [now.rows, now.all, now.span, DEEP], has = function (r) { return path.every(function (k, j) { return String(kOf(p.dr.dims[j])(r)) === String(k); }); }, span0 = now.span;
      now.rows = now.rows.filter(has); now.all = now.all.filter(has); if (span0) now.span = function (T) { return span0(T).filter(has); }; DEEP = { id: id, path: path, dims: p.dr.dims };
      try { return rowsFor(p, id, o9, path, has, fn); } finally { now.rows = was[0]; now.all = was[1]; now.span = was[2]; DEEP = was[3]; }
    });
  }
  // the marks of a tile that opens as the app drew it act as on the dashboard (step VF2): the first time a pointer, a finger or the keys reach the tile, this viewer's own
  // drawing of it is made beside it, and each mark hands its press and its hover to the mark there that says the same name, never to one at the same place
  var MARKS = ".col, .rk, .mv, .wg-slice, .wg-key, .wg-cell, .wg-fn, .wg-dot, .wg-hub, .wg-rdot, .wg-sb, .wg-bx, .cellb, .rowh button, td.can, td[aria-label], .wg-fmc";
  function rouse(node, p, id, fn) {
    var done = false; function twin(e) {
      if (done) return; done = true; var n9 = null, by = {}, seen = {}; try { fmtAs(p, id, function () { within(p, id, function () { n9 = fn(p, id); }); }); } catch (x) {} if (!n9) return;
      function key(m, o) { var t = (m.getAttribute("aria-label") || m.textContent).split(": ")[0].trim(), k = [].filter.call(m.classList, function (c) { return !/^(on|dim|v-key|small)$/.test(c); })[0] + "|" + t; o[k] = (o[k] || 0) + 1; return k + "|" + o[k]; }
      [].forEach.call(n9.querySelectorAll(MARKS), function (m) { by[key(m, seen)] = m; }); seen = {};
      [].forEach.call(node.querySelectorAll(MARKS), function (m) {
        var t = by[key(m, seen)]; if (!t || t.disabled) return; t._for = m; if (!m.hasAttribute("tabindex") || m.getAttribute("tabindex") === "-1") m.setAttribute("tabindex", "0"); if (t.getAttribute("aria-label")) m.setAttribute("aria-label", t.getAttribute("aria-label"));
        ["pointerenter", "pointerleave", "focus", "blur"].forEach(function (k) { m.addEventListener(k, function () { t.dispatchEvent(new Event(k)); }); }); m.addEventListener("click", function (ev) { ev.preventDefault(); t.dispatchEvent(new MouseEvent("click")); });
      });
      if (e.type === "pointerover") { var m0 = e.target.closest && e.target.closest(MARKS); if (m0) m0.dispatchEvent(new Event("pointerenter")); }
    }
    var tw = held(twin); ["pointerover", "pointerdown", "focusin", "click"].forEach(function (k) { node.addEventListener(k, tw, true); });
  }
  function panel(p, i) {
    var id = "p" + i, X9 = p.src == null ? null : SRCS[p.src], node; if (HID[id] || (TB && (TB.of[i] || "") !== tabAt)) return null;      // a tile the eye list hides, a tile of another tab (step DF1)
    node = inside(X9, function () { return tileOf(p, i, id); }); if (!node) return null; if (X9 || p.of) farSays(node, p, X9);
    if (p.notp) node.appendChild(el("p", { cls: "wg-passed", text: "Its play through time is not in this page: the page was made with a filter on." }));
    node.setAttribute("data-wg", id); node.setAttribute("data-wg-kind", p.kind);
    wearOn(node, i);
    // a tile's own chart colour and the colour of the members it does not light (plan step OL1b; PORTAL.fxTone): values, each read by
    // one fixed pattern (a hexadecimal colour, a colour of the page's own, either at a strength) and set as the property the app's tile wears
    if (p.tone && typeof p.tone === "object") [["acc", "--acc"], ["oth", "--wg-oth"]].forEach(function (t) { var v = p.tone[t[0]]; if (typeof v === "string" && TONE_OK.test(v)) node.style.setProperty(t[1], v); });
    // the step chosen (plan step U11; step DF1): where the file carries the canvas, each tile says its steps on its node as the app's
    // tile does (`stepMarks`) and the canvas's one player lays the step; else what the rule said goes on as it is, all four ways
    if (stepsLive()) CV.stepMarks(node, (S.steps.of && S.steps.of[i]) || {});
    else { var way = FL.lit(S.steps, stepAt, i); if (way !== "on") node.setAttribute("data-st", way); if (way === "hide") node.setAttribute("aria-hidden", "true"); }
    return node;
  }
  function tileOf(p, i, id) {
    p = levelOf(p, id); var fn = DRAW[p.kind]; if (!fn) return null;
    if (p.kind === "kpi" && p.form !== "text") { var kp = Object.assign({}, p); kp.m = opt(id, "m", p.m); if (p.by) kp.by = opt(id, "by", p.by); p = kp; }
    // a tile with filters of its own counts the file's lines under those alone, for as long as it is drawn (plan step OL1b)
    var mine = ownOf(p), g, as, node;
    fmtAs(p, id, function () { within(p, id, function () {
      var drawn = asDrawn(S.panels[i], id), ph0, tc, bare = !drawn && p.own && p.kind !== "block" && p.form !== "text" && !(p.dr || now.rows !== now.main ? now.rows : lines(p.form === "timeline", p.form === "slicer" ? p.by : "")).length, cr;
      g = groupOf(p, id); as = ui[id] && ui[id].as; node = bare ? frame({ size: (p.size || "w6") + " wg-kpi" }, p.title || (p.tiles ? p.tiles[0].k : ""), "", el("p", { cls: "muted", text: EMPTY })) : drawn ? withWhat(DRAW.still({ size: p.size, far: 1, what: p.what }, id), p, id) : g && g.cross ? alt(p, id, as || g.native, g, p.title || "") : fn(p, id);
      if (g && g.cross && !node && !bare) { delete ui[id][g.byKey || "by"]; delete ui[id].as; g = groupOf(p, id); as = null; node = fn(p, id); }
      if (node && !bare && g && !g.cross && as && as !== g.native) { var h4 = node.querySelector(".panel-head h3, .panel-head h4"), n2 = alt(p, id, as, g, h4 ? h4.textContent.replace(/\s\(\d[\d,]*\)$/, "") : p.title); if (n2) node = n2; else delete ui[id].as; }
      var pgr = drawn && node ? node.querySelector(".pager") : null; if (pgr && g && !pgr.querySelector("button")) pgr.appendChild(on(el("button", { cls: "btn pg", type: "button", "aria-label": "Next " + (p.n || 10), text: "\u203a" }), function () { set(id, "p", 1); }));      // its next part, drawn here from then on
      if (drawn && node && p.form !== "text" && p.kind !== "block" && !(p.form === "pivot" && p.pv)) rouse(node, p, id, fn);
      // a word of its legend puts its colour away: the page draws the tile itself from then on (point C4)
      if (drawn && node && p.form !== "text") [].forEach.call(node.querySelectorAll(".legend .wg-lk"), function (w, x) { w.setAttribute("tabindex", "0"); on(w, function () { opt(id, "live", 0); ui[id].live = 1; var n9 = fn(p, id), l9 = n9 ? n9.querySelectorAll(".legend .wg-lk") : []; if (l9[x]) l9[x].click(); else draw(); }); });
      // the way back up from a level: the app's own words on its drawing, pressed as in the app, else drawn here
      if (node && p.dr) { if (drawn) [].forEach.call(node.querySelectorAll(".wg-crumb button"), function (b, x) { b.removeAttribute("tabindex"); on(b, function () { pathOf(p, id); up(id, x); }); }); else if ((cr = crumbOf(p, id)) && (ph0 = node.querySelector(":scope > .panel-head"))) { var ct = ph0.querySelector(":scope > .ctl"); if (!ct) ph0.appendChild(ct = el("div", { cls: "ctl" })); ct.appendChild(cr); } }
      if (drawn && node && (tc = twoPick(p, id)).length && (ph0 = node.querySelector(".panel-head"))) ph0.appendChild(el("div", { cls: "ctl" }, tc));      // the app's own drawing of the tile, with its two months to choose (step FX13)
    }); });
    if (!node) return null; if (!asDrawn(S.panels[i], id)) PORTAL.partCol.paint(node, { pc: p.pc, tones: p.tones, split: p.split && p.split !== "none" ? p.split : "" });      // one part's own colour (point C41)
    if (mine && mine.words && p.kind !== "block" && !node.querySelector(":scope > .wg-only")) { var w9 = EACHNOW; node.appendChild(el("p", { cls: "wg-only" }, [el("span", { text: mine.words })].concat(w9 ? [doc.createTextNode(" "), el("span", { text: w9 })] : []))); }      // (the app's own drawing says it already)
    [[p.lab === "bars" ? node.querySelector(".rk") : p.lab, "wg-lb-off"], [p.act && p.align, "wg-act"], [p.leg, "wg-lg-" + p.leg], [p.grid, "wg-gr"], [p.align, "wg-ta-" + p.align], [p.nalign, "wg-na-" + p.nalign]].forEach(function (x) { if (x[0]) node.classList.add(x[1]); }); if (p.leg === "l" || p.leg === "r") PORTAL.plot.sides(node);      // what it wears, as the app's (PORTAL.fileWorn)
    dress(node, p, id, g);
    return node;
  }
  // a tile of another source says which of the filters that are on do not reach it, in the app's words, and offers to let go of those pressed on its own source
  function farSays(node, p, x) {
    var gone = [], rest = [], n = x ? Object.keys(x.FS.F).length + (Object.keys(x.FS.MS).length ? 1 : 0) : 0, from = x ? x.S.name : p.of.name, has = function (l) { return p.of ? p.of.cols.indexOf(l) >= 0 : l === "month" ? !!x.S.mon : x.S.dimsAll.some(function (d) { return d.label.toLowerCase() === l; }) || (x.S.knows || []).indexOf(l) >= 0; };
    [].forEach.call(node.querySelectorAll(".wg-passed[data-miss]"), function (e) { e.remove(); });      // said on the app's drawing already: the page says it itself, as its filters stand now
    if (!p.ap) {
      if (monthsOn() && (p.of || !has("month"))) (has("month") ? rest : gone).push("Month"); Object.keys(F).concat(Object.keys(RANK), Object.keys(SAID)).forEach(function (k) { var l = DIM[k] ? DIM[k].label : (saidOf(k) || {}).label; if (!l || k === "month" || gone.indexOf(l) >= 0 || rest.indexOf(l) >= 0) return; if (!DIM[k] || (p.of && has(l.toLowerCase()))) rest.push(l); else if (!has(l.toLowerCase())) gone.push(l); });
      [[gone, true], [rest, false]].forEach(function (y) { if (!y[0].length) return; var w = el("p", { cls: "wg-passed" }); y[0].forEach(function (l, i) { if (i) w.appendChild(doc.createTextNode(", ")); w.appendChild(el("span", { text: l })); });
        w.appendChild(doc.createTextNode((y[0].length > 1 ? " do not reach this tile" : " does not reach this tile") + (y[1] ? ": " : "."))); if (y[1]) { w.appendChild(el("span", { text: from })); w.appendChild(doc.createTextNode(" has no such column.")); } node.appendChild(w); });
    }
    var hr = node.querySelector(".wg-hr"), tip9 = (n === 1 ? "1 filter on" : n + " filters on") + ": take the filters off " + from + " again"; if (!n || !hr || p.ap) return;
    hr.appendChild(el("span", { cls: "wg-from" }, [on(el("button", { type: "button", cls: "wg-fromall wg-hib", title: tip9, "aria-label": tip9 }, [ico(["M4 5h16l-6 7v6l-4 2v-8z"]), el("i", { cls: "wg-fdot", "aria-hidden": "true" }), el("span", { cls: "wg-sr", text: n + (n === 1 ? " filter on" : " filters on") + " \u00b7 Show all" })]), function (e) { e.stopPropagation(); x.FS = { F: {}, MS: {} }; reset(); draw(); })]));
  }
  // what the tile wears in the app (step FX12): its place on a free canvas, its look's own values (each property and value by one fixed
  // pattern, never an address), the note under it
  var WR_P = /^(--)?[a-z][a-z-]{1,40}$/, WR_V = /^(?!.*url\()[^;{}<>\\]{1,300}$/i;
  function placed() { var pl = LOOK && LOOK.place || S.place; return pl && Array.isArray(pl.at) && (PRES || window.innerWidth >= 1000) ? pl : null; }
  function wearOn(node, i) {
    var w = (S.wear && S.wear[i]) || {}, pl = placed(), at = pl ? pl.at[i] : null, h4 = node.querySelector(":scope > .panel-head h3, :scope > .panel-head h4");
    if (at && at.every(function (v) { return /^\d+ \/ span \d+$/.test(v); })) { node.style.gridColumn = at[0]; node.style.gridRow = at[1]; if (S.over && S.over[i]) { node.classList.add("wg-over"); if (S.over[i] === 2) node.classList.add("wg-zone"); } }
    [[node, w.box], [h4, w.title]].forEach(function (x) { if (x[0]) (x[1] || []).forEach(function (d) { if (WR_P.test(d[0]) && WR_V.test(String(d[1]))) x[0].style.setProperty(d[0], d[1]); }); });
    if (h4 && w.tw) node.classList.add("wx-tw");
    if (w.memo) { var ic = ico(["M5 4h14v12H9l-4 4z", "M8 8h8", "M8 12h5"]); node.appendChild(el("p", { cls: "wg-memo" }, [ic, el("span", { text: w.memo })])); }
  }
  // the looks the dashboard may stand in (step FX12): the app's row of their names after the tabs; a click shows that look's tiles in that
  // look's places, each going there from where it stood; a step that names a look shows it, by the looks' own rule
  var LOOK = null;
  function lookSet(id) {
    var L = S.looks && S.looks.list.filter(function (x) { return x.id === id; })[0]; if (!L || L === LOOK) return false;
    LOOK = L; HID = {}; L.hid.forEach(function (v, i) { if (v) HID["p" + i] = 1; }); return true;
  }
  function lookGo(id) {
    if (!S.looks) return false; var was = GRID && GRID.isConnected ? boxes() : {}; if (!lookSet(id)) return false; draw();
    if (calm() || !GRID || !GRID.animate) return true;
    var is = boxes(); Object.keys(is).forEach(function (k) {
      var a = was[k], b = is[k], n = GRID.querySelector(':scope > [data-wg="' + k + '"]'); if (!n || (a && Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1 && Math.abs(a.w - b.w) < 1 && Math.abs(a.h - b.h) < 1)) return;
      n.animate(a ? [{ transformOrigin: "0 0", transform: "translate(" + (a.x - b.x) + "px," + (a.y - b.y) + "px) scale(" + a.w / b.w + "," + a.h / b.h + ")" }, { transformOrigin: "0 0", transform: "none" }] : [{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "cubic-bezier(.4,0,.2,1)" });
    });
    return true;
  }
  function lookRow() {
    if (!S.looks || PRES) return null; var row = el("div", { cls: "wg-looks", role: "group", "aria-label": "Looks" });
    S.looks.list.forEach(function (x) { var on2 = x === LOOK; row.appendChild(on(el("button", { type: "button", cls: "wg-lookb" + (on2 ? " on" : ""), "data-look": x.id, "aria-pressed": String(on2), title: "Show this look" }, [el("span", { text: x.nm || "Look " + x.n })]), function (e) { e.stopPropagation(); playStop(); lookGo(x.id); })); });
    return row;
  }
  // a dashboard's strip of steps, as the app draws it (PORTAL.dsteps' chips carried as values): a step lights its tiles
  function strip() {
    var s = S.steps; if (!s) return null;
    if (stepsLive()) {                                                // the app's own strip, by the canvas's one drawer; a click is the one player's
      var rw = CV.stripTile(s.thing, { ink: function (c) { return /^#[0-9A-Fa-f]{6}$/.test(c || "") ? c : ""; }, icon: ico });
      if (rw) { rw.addEventListener("click", function (e) { var t = e.target, P0 = stepper(); if (!P0 || !t.closest) return; if (t.closest(".cv-play, .cv-arr, .cv-chip")) { e.stopPropagation(); tileStop(); P0.press(t); } }); rw.setAttribute("data-at", stepAt || ""); return rw; }
    }
    var row = el("div", { cls: "wg-steps", role: "group", "aria-label": "Steps" }), ids = s.chips.map(function (c) { return c.id; }), k = ids.indexOf(stepAt);
    function arrow(way, d, t) { var b = el("button", { type: "button", cls: "wg-sarr", "data-way": String(way), title: t, "aria-label": t }); b.appendChild(sv("svg", { "class": "icon", viewBox: "0 0 24 24", "aria-hidden": "true" })).appendChild(sv("path", { d: d })); return on(b, function () { var j = k + way; stepAt = j < 0 ? null : j >= ids.length ? stepAt : ids[j]; draw(); }); }
    row.appendChild(arrow(-1, "M15 6l-6 6 6 6", "The step before"));
    s.chips.forEach(function (c, i) {
      if (i) row.appendChild(el("i", { cls: "wg-sline" + (i <= k ? " done" : ""), "aria-hidden": "true" }));
      var b = el("button", { type: "button", cls: "wg-schip" + (i === k ? " on" : "") + (k > i ? " done" : ""), "data-step": c.id, "aria-pressed": String(i === k), title: c.name || "Step " + c.mark }, [el("span", { cls: "wg-smark", "aria-hidden": "true", text: c.mark }), el("span", { cls: "wg-sname", text: c.name || "Step " + c.mark })]);
      if (c.c) b.style.setProperty("--wg-sc", c.c);
      row.appendChild(on(b, function () { stepAt = stepAt === c.id ? null : c.id; draw(); }));
    });
    row.appendChild(arrow(1, "M9 6l6 6-6 6", "The next step"));
    return row;
  }
  // ---- the dashboard's connectors (plan step OL-3d; decided "drawn still, as values"): `S.joins`, each [panel a, panel b, kind
  // ("elbow", "curve", "line"), an end at a, an end at b, its colour or "", its width, dashed]. A line of the file's own, laid between
  // the sides the two panels face one another by as this page stands (side by side: from side to side; one under the other: from
  // foot to head; in one column, a phone: out by the left, down the margin and back in, never across a panel's words), in one layer
  // over the tiles, laid again whenever the page is drawn or its width changes. Nothing moves; a panel a step hides has no line
  function joinsLay() {
    var grid = root.querySelector(".wg-grid"), old = grid ? grid.querySelector(":scope > .v-joins") : null; if (old) old.remove();
    if (!grid || !Array.isArray(S.joins) || !S.joins.length) return;
    var G = grid.getBoundingClientRect(), lay = sv("svg", { "class": "v-joins", "aria-hidden": "true" }), n = 0;
    lay.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;color:var(--tx2)"; grid.style.position = "relative";
    function box(i) { var p = grid.querySelector(':scope > [data-wg="p' + i + '"]'); if (!p || p.getAttribute("data-st") === "hide") return null; var r = p.getBoundingClientRect(); return r.width && r.height ? { l: r.left - G.left, t: r.top - G.top, r: r.right - G.left, b: r.bottom - G.top, cx: (r.left + r.right) / 2 - G.left, cy: (r.top + r.bottom) / 2 - G.top } : null; }
    function head(p, q) { var a = Math.atan2(p[1] - q[1], p[0] - q[0]), L = 9, w = 0.45; return [[p[0], p[1]], [p[0] - L * Math.cos(a - w), p[1] - L * Math.sin(a - w)], [p[0] - L * Math.cos(a + w), p[1] - L * Math.sin(a + w)]].map(function (x) { return r1(x[0]) + "," + r1(x[1]); }).join(" "); }
    function r1(v) { return Math.round(v * 10) / 10; }
    S.joins.slice(0, 20).forEach(function (j) {
      if (!Array.isArray(j)) return; var A = box(+j[0]), B = box(+j[1]); if (!A || !B) return;
      var pts, m;
      if (B.l >= A.r - 1 || A.l >= B.r - 1) { var fw = B.l >= A.r - 1, x1 = fw ? A.r : A.l, x2 = fw ? B.l : B.r; m = (x1 + x2) / 2; pts = [[x1, A.cy], [m, A.cy], [m, B.cy], [x2, B.cy]]; }
      else if ((B.t >= A.b - 1 || A.t >= B.b - 1) && Math.abs(A.l - B.l) < 4 && Math.abs(A.r - B.r) < 4) { m = Math.min(A.l, B.l) - 8; pts = [[A.l, A.cy], [m, A.cy], [m, B.cy], [B.l, B.cy]]; }      // one column: down the margin
      else if (B.t >= A.b - 1 || A.t >= B.b - 1) { var dn = B.t >= A.b - 1, y1 = dn ? A.b : A.t, y2 = dn ? B.t : B.b; m = (y1 + y2) / 2; pts = [[A.cx, y1], [A.cx, m], [B.cx, m], [B.cx, y2]]; }
      else pts = [[A.cx, A.cy], [B.cx, B.cy]];
      var kind = j[2] === "line" || j[2] === "curve" ? j[2] : "elbow", d, c = typeof j[5] === "string" && /^#[0-9a-fA-F]{6}$/.test(j[5]) ? j[5] : "currentColor", w = Math.max(0.5, Math.min(12, +j[6] || 1.5)), e = pts.length - 1;
      if (kind === "line" || pts.length < 4) d = "M" + r1(pts[0][0]) + " " + r1(pts[0][1]) + "L" + r1(pts[e][0]) + " " + r1(pts[e][1]);
      else if (kind === "curve") d = "M" + r1(pts[0][0]) + " " + r1(pts[0][1]) + "C" + r1(pts[1][0]) + " " + r1(pts[1][1]) + " " + r1(pts[2][0]) + " " + r1(pts[2][1]) + " " + r1(pts[3][0]) + " " + r1(pts[3][1]);
      else d = "M" + pts.map(function (p) { return r1(p[0]) + " " + r1(p[1]); }).join("L");
      var at = { d: d, fill: "none", stroke: c, "stroke-width": String(w), "stroke-linejoin": "round", "stroke-linecap": "round" }; if (j[7]) at["stroke-dasharray"] = r1(w * 3) + " " + r1(w * 2.5);
      lay.appendChild(sv("path", at));
      var straight = kind === "line" || pts.length < 4;
      if (j[4]) lay.appendChild(sv("polygon", { points: head(pts[e], straight ? pts[0] : pts[e - 1]), fill: c }));
      if (j[3]) lay.appendChild(sv("polygon", { points: head(pts[0], straight ? pts[e] : pts[1]), fill: c }));
      n++;
    });
    if (n) grid.appendChild(lay);
  }
  if (Array.isArray(S.joins) && S.joins.length) window.addEventListener("resize", function () { joinsLay(); });
  if (S.place) (function () { var w0 = !!placed(); window.addEventListener("resize", function () { var w1 = !!placed(); if (w1 !== w0) { w0 = w1; draw(); } }); })();      // a free canvas is one column where the app's is (narrower than 1000)

  // ---- the playing slice (step DF1; the owner's observations 349 and 350, chosen "Same view and animation" and "Yes, playing slice
  // only"). The file carries the app's own canvas (its drawer of a block and of a strip, its mover, its step player and its thing
  // player), the living blocks, the motion engine, the spotlight and the rules of tabs, the eye list
  // (engine/build/slice.py). Nothing of them is written again here: this part only hands them the file's tiles and figures, as
  // the page's engine hands them the page's. A file without them (written by a file) draws as before and offers none of this
  var CV = PORTAL.canvas || null, BL = PORTAL.blocks || null, TB = S.tabs && PORTAL.tabs && Array.isArray(S.tabs.list) && S.tabs.list.length ? S.tabs : null;
  var tabAt = TB ? String(TB.now || "") : "", HID = {}, BLK = [], BKT = {}, BOARD = null, GRID = null, ST = null, STDRAW = 0, TP = null, CAPN = null, STAGE = null, SBAR = null, PRES = false, FIT = false;
  if (TB && !TB.list.some(function (x) { return x.tab === tabAt; })) tabAt = TB.list[0].tab;
  (S.hid || []).forEach(function (hd, i) { if (hd) HID["p" + i] = 1; });
  if (S.looks) lookSet(S.looks.now);
  function ico(ps) { var s = sv("svg", { "class": "icon", viewBox: "0 0 24 24", "aria-hidden": "true" }); (ps || []).forEach(function (d) { s.appendChild(sv("path", { d: d })); }); return s; }
  function stepsLive() { return !!(CV && CV.stepper && CV.stripTile && S.steps && S.steps.thing); }
  // the dashboard's tabs, as the app draws them (PORTAL.tabs' list, carried as values): a tab shows its tiles
  function tabStrip() {
    if (!TB) return null; var row = el("div", { cls: "wg-tabs", role: "tablist", "aria-label": "Tabs of this page" });
    TB.list.forEach(function (x) {
      var n = S.panels.filter(function (_, i) { return (TB.of[i] || "") === x.tab && !HID["p" + i]; }).length, lit2 = x.tab === tabAt;
      row.appendChild(on(el("button", { type: "button", role: "tab", cls: "wg-tab" + (lit2 ? " on" : ""), "aria-selected": String(lit2), "data-tab": x.tab, title: n === 1 ? "1 tile" : n + " tiles" }, [el("span", { text: x.tab || "Main" })]),
        function (e) { e.stopPropagation(); if (x.tab === tabAt) return; playStop(); tabAt = x.tab; draw(); }));      // the step in hand stays, laid on the tab that shows, as in the app (step SW2)
    });
    return row;
  }
  // the tabs and the looks on their own row, as the app has them (observation 440); a file with no looks keeps the tabs as they were
  // the page's title; presented, the tab that shows is said with it, as the app's show says it (step S17-Fc, point F266)
  function headed() { return PRES && TB && TB.list.length > 1 ? [S.title + ": ", el("span", { text: tabAt || "Main" })] : [S.title]; }
  function tabRow() { var t = tabStrip(), l = lookRow(); return l ? el("div", { cls: "xp-tabrow" }, [t, l]) : t; }
  // a living block's figures: this file's lines under its filters, in the plain values the blocks' rule draws from (what the page's
  // engine hands it in the app: the measure by its first grouping, month by month, each figure also as this file writes it; the whole);
  // a block of another source, or one by two groupings, keeps the figures it came with
  function figsOf(mk, by) {
    var t9 = tOf(by); if (t9) by = t9.k === "month" ? "" : t9.k;      // days by week or by quarter are its column's own members here, as in the app
    var rows = now.rows, wr = function (v) { return v == null ? "" : short(mk, v); }, pm = sums(rows, function (r) { return r[C.month]; }, mk), months = monthsNow().filter(function (k) { return pm[k] !== null; }).slice(-36), tot = sum(rows, mk);      // (a month with no figure at all is none of the block's, as in the app)
    var out = { m: String(S.meas[mk].label || ""), by: by && DIM[by] ? String(DIM[by].label || "") : "", months: months.slice(), names: months.map(function (k) { return nm("month", k); }), rows: [],
      tot: { v: months.map(function (k) { return pm[k] || 0; }), s: months.map(function (k) { return wr(pm[k] || 0); }) }, all: { v: tot, s: wr(tot) } };
    if (by && DIM[by]) {
      var q = fig(rows, mk, by, 0), cb = C[by], cell = sums(rows, function (r) { return r[cb] + "|" + r[C.month]; }, mk);
      var mem = q.keys.filter(function (k) { return q.v[k] != null; }), m9 = S.meas[mk] || {}; if (mem.length > 12) out.left = { n: mem.length - 12, v: m9.sum ? mem.slice(12).reduce(function (a, k) { return PORTAL.exact.add(a, q.v[k]); }, 0) : 0 };
      mem.slice(0, 12).forEach(function (k) {
        var row = months.length ? { n: name(by, k), v: months.map(function (m) { return cell[k + "|" + m] || 0; }), s: months.map(function (m) { return cell[k + "|" + m] === null ? "\u2013" : wr(cell[k + "|" + m] || 0); }), w: q.v[k] || 0, ws: wr(q.v[k] || 0) } : { n: name(by, k), v: [q.v[k] || 0], s: [wr(q.v[k] || 0)] };
        var pl = placeOf(name(by, k)); if (pl) row.at = pl;      // a member that is a country stands on the map's land (step FX6)
        out.rows.push(row);
      });
    }
    return out;
  }
  function blockFigs(p, id) {
    var kp = p.bk.kpi || {}, two = (kp.dims || []).filter(function (k) { return k !== "month"; }).length > 1, F0 = null;
    if (p.m && S.meas[p.m] && !two) { try { F0 = BL.figs(underOwn(p, ownOf(p), function () { return figsOf(opt(id, "m", p.m), p.by ? opt(id, "by", p.by) : ""); })); } catch (e) { F0 = null; } }
    return F0 || p.fg || BL.sample(p.bk.bk);
  }
  // the blocks of the page as it stands, each drawn by the canvas and handed to a mover of its own, kept across the page's drawings:
  // a block plays as the file opens (or its tab shows, the presentation starts, its page comes there) and keeps its time while a filter draws it again
  function blocksLay() {
    BLK.forEach(function (b) {
      if (!b.host.isConnected) return; var q = BL.thing(b.p.bk, "", b.host.clientWidth || 560); if (!q) return;
      q.fg = inside(b.x, function () { return blockFigs(b.p, b.id); }); delete q.from; delete q.kpi; if (b.p.title) q.name = b.p.title;
      try { CV.blockTile(b.host, q, {}); } catch (e) { return; }
      var key = b.id, sig = JSON.stringify([b.p.bk.bk, b.p.bk.mo || null, tabAt, PRES, PGN]), T0 = BKT[key];
      if (!T0) { T0 = BKT[key] = { n: b.host, sig: sig }; T0.mv = CV.mover({ root: function () { return T0.n && T0.n.isConnected ? T0.n : null; }, host: root, px: 96 }); }
      else if (T0.sig !== sig) { T0.mv.reset(); T0.sig = sig; }
      T0.n = b.host; T0.mv.take([q], { px: 96 }); T0.mv.paint();
    });
  }
  // the steps, by the canvas's one player (the app's `stepper`, asked to find tiles as the page's engine asks it)
  var STILE = { sel: ".wg-grid > [data-wg]", attr: "data-wg", grid: ".wg-grid" };
  function stepper() {
    if (ST || !stepsLive()) return ST;
    ST = CV.stepper({ root: function () { return BOARD; }, tile: STILE, opts: function () { return { editor: false, spot: !!PORTAL.spotbox }; }, change: stepLaid, things: function () { return []; }, go: function () {} });
    return ST;
  }
  // a scrolling story (the app's plan rows F10 and ST6; an HTML download rides as the app does): a strip that says Told by scrolling has
  // its steps chosen by the scroll through the one player, the board keeping its place while it fits (PORTAL.scrolly, one rule); never presented
  var SCR = null;
  function scRide() {
    var SY = PORTAL.scrolly, on = !!(SY && BOARD && !STAGE && stepsLive() && S.steps.thing.sc);
    if (SCR && (!on || SCR.host !== BOARD)) { SCR.stop(); SCR = null; }
    if (!on || SCR) { if (SCR) SCR.lay(); return; }
    var go = function () { SCR = SY.ride({ host: BOARD, steps: function () { var sp = BOARD ? BOARD.querySelector(".cv-steps") : null; return sp ? (sp.getAttribute("data-steps") || "").split(" ").filter(Boolean) : []; }, go: function (sid) { var P0 = stepper(); if (P0 && P0.at() !== sid) P0.go(sid); } }); };
    if (BOARD.isConnected) go(); else setTimeout(function () { if (BOARD && BOARD.isConnected && !SCR) go(); }, 0);
  }
  function stepLaid(at, run, shown) {
    stepAt = at || null; var was = tabAt, put;
    if (at && TB && !STDRAW) {                                        // the tab its tiles stand on shows, before anything is drawn for the step
      var w = S.steps.ways[at] || [], mine = []; w.forEach(function (x, i) { if (x === "lit" && !HID["p" + i]) mine.push(TB.of[i] || ""); });
      if (mine.length && mine.indexOf(tabAt) < 0) tabAt = mine[0];
    }
    put = stepView(stepAt);                                           // a step's own view: the page drawn again under it, and the step laid there
    if (S.looks && !STDRAW && PORTAL.looks && S.steps && S.steps.thing) {      // a step that names a look: the page goes there, and the step is laid on it
      var ls = PORTAL.looks.stepLook(S.steps.thing.steps, { list: S.looks.list }, stepAt); if ((S.steps.thing.steps || []).some(function (x) { return x.lk; }) && lookGo(ls)) return;
    }
    if (put) return; if (tabAt !== was) { draw(); return; }          // on another tab the page is drawn again there, and the step laid on it
    if (GRID) {
      var chip = BOARD ? BOARD.querySelector(".cv-chip.on") : null, ink = chip ? chip.style.getPropertyValue("--wg-sc") : "";
      GRID.classList.toggle("wg-stepping", !!at); if (ink) GRID.style.setProperty("--wg-sc", ink); else GRID.style.removeProperty("--wg-sc");
      GRID.classList.toggle("wg-spot", !!(shown && shown.spot));
      Array.prototype.forEach.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) { if (n.getAttribute("data-st") === "hide") n.setAttribute("aria-hidden", "true"); else n.removeAttribute("aria-hidden"); });
      if (TP) TP.relay();
      if (!STDRAW) joinsLay();
    }
    playMark(); capPaint(); stageMark();
  }
  // ---- Play this dashboard (the app's plan step OL-3d): with steps, the strip's flow by the one player; with none, tile by tile in
  // reading order by the canvas's thing player, the tile whose turn it is under the spotlight; a caption says the lit tiles in words
  function boxes() { var out = {}, g = GRID.getBoundingClientRect(); Array.prototype.forEach.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) { var r = n.getBoundingClientRect(); if (r.width && r.height) out[n.getAttribute("data-wg")] = { x: r.left - g.left, y: r.top - g.top, w: r.width, h: r.height }; }); return out; }
  function playTiles() { if (!GRID || !GRID.isConnected || !CV) return []; var B = boxes(); return CV.readOrder(Object.keys(B).map(function (id) { return { id: id, x: B[id].x, y: B[id].y }; }), 12); }
  function playCan() { return !!CV && !!CV.thingPlay && !!GRID && (stepsLive() ? true : playTiles().length > 1); }
  function playing() { return !!(ST && ST.playing()) || !!(TP && TP.on()); }
  function tplay() { if (!TP && CV && CV.thingPlay) TP = CV.thingPlay({ ids: playTiles, lay: tileLay, secs: 4, can: function () { return !!GRID && GRID.isConnected; }, change: function () { capPaint(); playMark(); } }); return TP; }
  function tileStop() { if (TP && TP.on()) TP.stop(); }
  function playGo() { if (!playCan()) return false; if (stepsLive()) { var P0 = stepper(); if (P0) P0.play(0); } else { var T0 = tplay(); if (T0) T0.start(); } playMark(); capPaint(); return true; }
  function playStop() { if (ST && ST.playing()) ST.stop(); tileStop(); capPaint(); playMark(); }
  function tileLay(id, fresh) {
    if (!GRID) return; id = id || ""; var SB = PORTAL.spotbox, spot = !!id && !!SB && !!SB.dark && !!PORTAL.spotlight && GRID.isConnected, lit2 = null;
    GRID.classList.toggle("wg-stepping", !!id);
    Array.prototype.forEach.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) { var me = n.getAttribute("data-wg") === id, w = !id ? "" : me ? "lit" : spot ? "" : "dim"; if (w) n.setAttribute("data-st", w); else n.removeAttribute("data-st"); if (me) lit2 = n; });
    if (spot && lit2) { var sr = PORTAL.spotlight.round([boxes()[id]], null, 8); GRID.classList.toggle("wg-spot", !!sr); SB.dark(GRID, sr, { now: calm(), dim: 1 }); }
    else if (GRID._spotDark && SB && SB.dark) { SB.dark(GRID, null); GRID.classList.remove("wg-spot"); }
    if (fresh && lit2) { try { lit2.scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" }); } catch (e) {} var T1 = BKT[id]; if (T1 && !calm()) { T1.mv.reset(); T1.mv.paint(); } }
  }
  // a tile in words: what the dashboard said of it when the file was written (its name, its In words sentence)
  function sayOf(id) { var i = +String(id).slice(1), s = (S.says && S.says[i]) || {}, n = GRID ? GRID.querySelector(':scope > [data-wg="' + id + '"] .panel-head h4') : null; return { id: id, name: String(s.name || (n && n.textContent) || (S.panels[i] || {}).title || "").replace(/\s\(\d[\d,]*\)$/, ""), words: String(s.words || ""), say: "" }; }
  function capIds() {
    if (TP && TP.on()) return TP.at() ? [TP.at()] : [];
    if (!ST || !ST.playing() || !stepAt || !GRID) return [];
    return Array.prototype.filter.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) { return n.getAttribute("data-st") === "lit"; }).slice(0, 2).map(function (n) { return n.getAttribute("data-wg"); });
  }
  function capPaint() {
    if (!CAPN || !CAPN.isConnected) return; var ids = capIds(); CAPN.textContent = ""; CAPN.hidden = !ids.length;
    ids.forEach(function (id) { var s = sayOf(id), x = s.words || s.name; if (x) CAPN.appendChild(el("span", { cls: "wg-capw", "data-cap": id, text: /[.!?…:]$/.test(x) ? x : x + "." })); });
    if (!CAPN.firstChild) CAPN.hidden = true;
  }
  function playMark() { var b = BARB.play, lit2 = playing(); if (b) { b.classList.toggle("on", lit2); b.setAttribute("aria-pressed", String(lit2)); b.title = lit2 ? "Stop" : "Play this dashboard"; b.setAttribute("aria-label", b.title); } stageMark(); }
  // ---- Everything on this dashboard (the eye list, the app's plan steps U3 and U15d; step HD1, observation 355): the app's own window,
  // PORTAL.eyelist, carried in this file: every tile by its name, tab by tab, its icon, its arrows and its eye; Undo and Done. A tile
  // hidden leaves the page and comes back by its eye; a tile moved changes places with the tiles of its own tab. For this visit: a file
  // keeps nothing, and Undo takes back what was done since the file opened
  var ORD = S.panels.map(function (_, i) { return i; }), EYUN = [];
  function eyeName(p, i) { var s = (S.says && S.says[i]) || {}; return String(s.name || p.title || (p.kind === "tiles" ? (p.tiles || []).map(function (x) { return x.k; }).filter(Boolean).join(", ") : "") || NATIVE[p.form] || p.kind); }
  function eyeKind(p) { return p.kind === "tiles" ? "figure" : /^(lines|breakdown|years|keys)$/.test(p.kind) ? "table" : p.kind === "kpi" && p.form === "text" ? (p.pic ? "picture" : "text") : "chart"; }
  function eyeItems() { return ORD.map(function (i) { var p = S.panels[i], it = { id: "p" + i, title: eyeName(p, i) }; if (TB && TB.of[i]) it.tab = TB.of[i]; if (HID["p" + i]) it.hide = 1; return it; }); }
  function eyeKeep() { EYUN.push([Object.assign({}, HID), ORD.slice()]); if (EYUN.length > 50) EYUN.shift(); }
  function eyesOpen(btn) {
    if (!PORTAL.eyelist || !PORTAL.cards) return; if (btn) btn.setAttribute("aria-expanded", "true");
    var tabs = TB ? TB.list.map(function (x) { return x.tab; }).filter(Boolean) : [];
    PORTAL.eyelist.open({ title: "Everything on this dashboard", what: "tile",
      rows: function () { var its = eyeItems(), R = PORTAL.cards.rows("dash", { items: its, tabs: tabs }); R.forEach(function (r) { r.kind = eyeKind(S.panels[+r.id.slice(1)] || {}); }); return R; },
      eye: function (id, on2) { eyeKeep(); if (on2) delete HID[id]; else HID[id] = 1; playStop(); draw(); },
      move: function (id, to) { eyeKeep(); var arr = PORTAL.cards.place(eyeItems(), id, to, { tabs: tabs }); ORD = arr.map(function (it) { return +it.id.slice(1); }); playStop(); draw(); },
      undo: function () { var w = EYUN.pop(); if (!w) return; HID = w[0]; ORD = w[1]; playStop(); draw(); },
      canUndo: function () { return EYUN.length > 0; } }, { done: function () { if (btn) { btn.setAttribute("aria-expanded", "false"); try { btn.focus(); } catch (x) {} } } });
  }
  // ---- Full screen (the app's plan step U15e): the page as it reads, made large by the one rule of the scale (PORTAL.fullscale); the
  // bar stays, enlarged with the page; the icon or Escape ends it
  function fitApply() {
    var H = doc.documentElement, bar = doc.querySelector(".bar"), k = FIT && !PRES && PORTAL.fullscale ? PORTAL.fullscale.scale({ width: window.innerWidth, height: window.innerHeight }).scale : 1;
    H.classList.toggle("fitting", FIT && !PRES); host.style.zoom = k === 1 ? "" : String(k); if (bar) bar.style.zoom = k === 1 ? "" : String(k);
    var b = BARB.full; if (b) { b.classList.toggle("on", FIT); b.title = FIT ? "Leave full screen (Esc)" : "Full screen: the page fills the screen, larger on a large screen"; }
  }
  function fullAsk(v) { try { if (v && !doc.fullscreenElement && doc.documentElement.requestFullscreen) { var f = doc.documentElement.requestFullscreen(); if (f && f.catch) f.catch(function () {}); } if (!v && doc.fullscreenElement) doc.exitFullscreen(); } catch (e) {} }
  function fitSet(v) { FIT = !!v; fullAsk(FIT); fitApply(); setTimeout(fitApply, 350); }
  // ---- the stage (Present). A file holds no slides and nothing of the app's presentations: the dashboard is
  // shown by this file alone, laid out once at the width it reads at and scaled as one to fill the screen, as a slide is (the owner's
  // observation 348); its steps, its player, its spotlight and its blocks are the same ones as on the page
  var DF = PORTAL.dashfit;
  // laid out once at the width the app presents a dashboard at and scaled as one into the room, by the app's own rule (step DP2:
  // PORTAL.dashfit, the one fitting rule of a presented dashboard): up to a third too tall it is scaled whole, longer it moves inside the
  // room (the wheel, a finger, Next and Back a screenful first)
  function stagePage() { return STAGE ? STAGE.querySelector(".v-stage-page") : null; }
  function stageFit() {
    if (!STAGE) return; var room = STAGE.querySelector(".v-stage-room"), pg = stagePage(); if (!room || !pg) return;
    var box = { x: 0, y: 0, w: room.clientWidth, h: room.clientHeight }, p = PGL && PGL[stageTab()], r = DF.lay(pg, box, { whole: !!(p && p.ids), measure: function () { if (p && GRID) DF.cut(GRID, p.ids, p.ids && DF.room(pg, GRID, box)); } });
    if (PGL) { var c = STAGE.querySelector("#v-st-n"); c.textContent = (PGI + 1) + " / " + PGL.length; STAGE.querySelector("#v-st-prev").disabled = !PGI; STAGE.querySelector("#v-st-next").disabled = PGI === PGL.length - 1; }
    STAGE.setAttribute("data-k", String(Math.round(r.k * 1000) / 1000)); STAGE.toggleAttribute("data-long", r.long);
  }
  // the dashboard page after page, every tab, by the app's one rule (step HD1: PORTAL.dashfit.tour): cut once as the stage opens; the page
  // that shows follows a tab pressed and a tile lit by a step
  var PGL = null, PGI = 0, PGN = 0, TOLD = false;      // PGN: the pages gone to, so a block plays as its page comes
  function stageTab() {
    if (PGL[PGI].tab !== tabAt && TB) PGL.some(function (x, i) { if (x.tab === tabAt) { PGI = i; return true; } return false; });
    var on1 = GRID ? Array.prototype.map.call(GRID.querySelectorAll(':scope > [data-st="lit"]'), function (n) { return n.getAttribute("data-wg"); }) : [], ids = PGL[PGI].ids;
    if (on1.length && ids && !on1.some(function (x) { return ids.indexOf(x) >= 0; })) PGL.some(function (x, i) { if (x.tab === tabAt && x.ids && x.ids.indexOf(on1[0]) >= 0) { PGI = i; return true; } return false; });
    return PGI;
  }
  // on a small window its words are never smaller than the rule's least: a page more (`least`); `keep`: the window is another size, the page that holds the same tile stays
  function stageCut(keep) {
    var old = keep && PGL ? PGL[PGI] : null, told = TOLD, room = STAGE.querySelector(".v-stage-room"), RB = { x: 0, y: 0, w: room.clientWidth, h: room.clientHeight }, least = null, was = tabAt, narrow = window.matchMedia && window.matchMedia("(max-width:640px)").matches; PGL = null; TOLD = false;
    if (!narrow && GRID && stagePage()) { DF.cut(GRID, null); DF.lay(stagePage(), RB); least = { k: RB.w / DF.W, room: DF.room(stagePage(), GRID, RB) }; }
    PGL = DF.tour({ tabs: TB ? TB.list.map(function (x) { return x.tab; }) : [], show: function (t) { if (!TB || t === tabAt) return; tabAt = t; draw(); }, el: stagePage, grid: function () { return GRID; }, box: narrow ? null : DF.PAGE, over: DF.PAGE.over, least: least });
    PGI = 0; if (old) { TOLD = told; PGL.some(function (x, i) { if (x.tab !== old.tab || (old.ids && x.ids && x.ids.indexOf(old.ids[0]) < 0)) return false; PGI = i; return true; }); }
    if (tabAt !== was) { tabAt = was; draw(); } else stageFit();
  }
  function stageGo(i) { if (!PGL || i < 0 || i >= PGL.length) return; PGI = i; PGN++; tip.hidden = true; TOLD = i > 0; if (TB && PGL[i].tab !== tabAt) { tabAt = PGL[i].tab; draw(); } else { stageFit(); blocksLay(); } var pg = stagePage(); if (pg) pg.scrollTop = 0; }
  function stageMark() {
    if (!STAGE) return; var pb = STAGE.querySelector("#v-st-play"), lit2 = playing();
    if (pb) { pb.classList.toggle("on", lit2); pb.setAttribute("aria-pressed", String(lit2)); pb.title = lit2 ? "Stop" : "Play this dashboard"; pb.setAttribute("aria-label", pb.title); pb.hidden = !playCan(); }
  }
  var SWIPE = null;
  function stageOpen() {
    stageShut(true); playStop(); PRES = true;
    var tb = function (id, name, paths, fn) { var b = el("button", { type: "button", cls: "wg-lnb wg-lnico", id: id, title: name, "aria-label": name }, [ico(paths)]); return on(b, function (e) { e.stopPropagation(); fn(b); }); };
    STAGE = el("div", { cls: "v-stage", role: "dialog", "aria-label": "Present", tabindex: "-1" }, [
      el("div", { cls: "v-stage-room" }, [el("div", { cls: "v-stage-page" })]),
      el("div", { cls: "v-stage-bar" }, [tb("v-st-prev", "Previous", ["M15 6l-6 6 6 6"], function () { stageStep(-1); }), el("span", { id: "v-st-n", role: "status", style: "min-width:64px;text-align:center;font-size:var(--fz-14)" }), tb("v-st-next", "Next", ["M9 6l6 6-6 6"], function () { stageStep(1); }),
        tb("v-st-play", "Play this dashboard", FL.ICON.play, function () { if (playing()) playStop(); else playGo(); }),
        tb("v-st-full", "Full screen (F)", FL.ICON.full, function () { fullAsk(!doc.fullscreenElement); }), tb("v-st-end", "Leave (Esc)", ["M6 6l12 12", "M18 6L6 18"], function () { stageShut(); })])]);
    STAGE.style.cssText = "position:fixed;inset:0;z-index:70;background:var(--bg);display:grid;grid-template-rows:minmax(0,1fr)";
    STAGE.querySelector(".v-stage-room").style.cssText = "position:relative;overflow:hidden;min-height:0";
    STAGE.querySelector(".v-stage-page").style.cssText = "box-sizing:border-box;padding:24px 32px";
    STAGE.querySelector(".v-stage-bar").style.cssText = "position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:8px;border:1px solid var(--line-firm);border-radius:var(--rd-pill);background:var(--bg);box-shadow:var(--shadow-float)";      // over the page, as the app's
    root.appendChild(STAGE); doc.documentElement.setAttribute("data-presenting", "1"); fullAsk(true); fitApply();
    draw(); stageCut(); STAGE.focus(); SBAR = PORTAL.showBar({ bars: [STAGE.querySelector(".v-stage-bar")], hosts: function () { return root.host ? [root.host] : []; } });      // the bar comes on a click or a move and fades to nothing, the app's own rule (step FX24)
    SWIPE = PORTAL.swipe(STAGE, { can: function (e) { return !e.target.closest(".v-stage-bar") && !(PORTAL.spotbox && PORTAL.spotbox.on()); }, go: stageStep });      // a finger across: the next and the one before (step SW1, F433)
    if (stepsLive() && S.steps.thing.play) setTimeout(function () { if (PRES && !playing() && !stepAt) playGo(); }, 700);
  }
  function stageShut(quiet) {
    if (!STAGE) return; SBAR.off(); SWIPE(); playStop(); STAGE.remove(); STAGE = null; PGL = null; PRES = false; doc.documentElement.removeAttribute("data-presenting");
    if (ST) ST.set(null); stepAt = null; if (!FIT) fullAsk(false); fitApply(); if (!quiet) draw();
  }
  function stageStep(by) {
    if (!STAGE) return;
    var P0 = stepper();
    // its steps are told once, from the first page, as in the app's show; then its pages follow
    if (P0 && !TOLD) { tileStop(); if (P0.walk(by)) { if (by < 0 && !P0.at() && PGI) stageGo(0); else stageFit(); return; } if (by > 0 && P0.at()) { P0.set(null); stepLaid(null, false, null); stageGo(0); stageGo(1); return; } }
    if (PGL && PGL.length > 1 && !STAGE.hasAttribute("data-long")) { var from = PGI; stageGo(PGI + by); if (from > 0 && !PGI && by < 0 && P0) { P0.land(); stageFit(); } return; }      // back on the first page: its last step is on, as in the app's show (step SW1)
    if (STAGE.hasAttribute("data-long")) DF.step(stagePage(), by, calm());                              // then a long one's next screenful, by the one rule (step DP2)
  }
  // the file's bar (written by the page, PORTAL.filelook.bar): each icon shown where this file can do it
  var BARB = {};
  if (!sfx) ["present", "eyes", "full", "play", "time"].forEach(function (k) { var b = doc.getElementById("v-" + k); if (b) BARB[k] = b; });
  function barLay() {
    var can = { present: !!CV, eyes: S.panels.length > 1, full: !!PORTAL.fullscale, play: playCan() || playing(), time: htOn() };
    Object.keys(BARB).forEach(function (k) { BARB[k].hidden = !can[k]; });
  }
  if (BARB.present) on(BARB.present, function (e) { e.stopPropagation(); stageOpen(); });
  if (BARB.eyes) on(BARB.eyes, function (e) { e.stopPropagation(); eyesOpen(BARB.eyes); });
  if (BARB.full) on(BARB.full, function (e) { e.stopPropagation(); fitSet(!FIT); });
  if (BARB.play) on(BARB.play, function (e) { e.stopPropagation(); if (playing()) playStop(); else playGo(); });
  if (BARB.time) on(BARB.time, function (e) { e.stopPropagation(); htShow(!HT.bar || HT.bar.hidden); });
  if (!sfx) {
    doc.addEventListener("fullscreenchange", function () { if (!doc.fullscreenElement) { if (STAGE && !FIT) { /* the stage stays in the window: Escape again leaves it */ } FIT = FIT && !!doc.fullscreenElement; } fitApply(); setTimeout(function () { fitApply(); stageFit(); }, 350); });
    var recut = null; window.addEventListener("resize", function () { fitApply(); stageFit(); clearTimeout(recut); recut = setTimeout(function () { if (STAGE && PGL) stageCut(true); }, 200); });
    doc.addEventListener("keydown", function (e) {
      var t0 = (e.composedPath ? e.composedPath()[0] : e.target) || {}, tag = (t0.tagName || "").toLowerCase(); if (tag === "input" || tag === "textarea" || tag === "select") return;
      if ((e.ctrlKey || e.metaKey) && !e.altKey && /^a$/i.test(e.key)) e.preventDefault();      // nothing to choose here: the words are never marked, as in the app (step FX30b)
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "Escape") { if (playing()) { playStop(); return; } if (STAGE) { stageShut(); return; } if (FIT) { fitSet(false); } return; }
      if (!STAGE) return;
      if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && tag !== "button")) { e.preventDefault(); stageStep(1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); stageStep(-1); }
      else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && PGL && PGL.length > 1 && !STAGE.hasAttribute("data-long")) { e.preventDefault(); stageGo(PGI + (e.key === "ArrowDown" ? 1 : -1)); }
      else if (e.key === "f" || e.key === "F") fullAsk(!doc.fullscreenElement);
      else if (e.key === "p" || e.key === "P") { if (playing()) playStop(); else playGo(); }
    });
  }

  // ---- the page
  // ---- what the app shows over the figures, in a file (plan step FL1; the owner's observations 349 and 350, "same view and animation"):
  // the notices read from the file's own figures by the app's one rule (PORTAL.notice), depth and material flat with their shadows at
  // rest (PORTAL.matter), and one handle of time over the file's own month filter (PORTAL.timePlay and PORTAL.timeBar, the same code the
  // show carries). What the app's core table lets show on dashboards is written into `S.fl` when the file is made (nt, mt, mh); a part
  // that is off is not carried. Nothing is kept: all of it is read again at each drawing
  function calm() { try { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; } }
  // what the line under a tile compares, as the app has it (step FF3): over time a figure a period as the axis has them, by a name each member month by month; a month a member has
  // no row in is null, never 0; a last period that is not over for the measure (`S.noted.over`, `p.nc`, said by the app; a quarter a press here leaves in part) is passed over
  function notedOf(p, id) {
    var mk = p.m ? opt(id, "m", p.m) : p.tiles[0].m, by0 = p.kind === "trend" ? "month" : p.dr && !(ui[id] || {}).flat ? p.by : opt(id, "by", p.by || ""), D = by0 ? sevOf(by0) || [by0] : [], NT = PORTAL.notice, P9 = PORTAL.periods, one = p.kind === "kpi" && /^(figure|gauge|spark|bullet|score|fcast)$/.test(p.form) || p.kind === "tiles";
    var k0 = one ? "" : D[0] || "", t0 = tOf(k0), own = function (k) { return k === "month" ? "m" : k && S.dims[k] ? P9.holds(S.dims[k].map(plainName)) : ""; }, pv = p.form === "pivot" && p.pv && p.pv.r && p.pv.r[0], t, k, g;
    if (p.sy && t0) { k = t0.k; g = p.sy; t = g === own(k) ? k : P9.dim(k, g); } else if (t0) { k = t0.k; g = t0.g; t = k0; } else if (own(k0)) { k = t = k0; g = own(k0); if (pv && pv.k === k0 && pv.g && pv.g !== g) { g = pv.g; t = P9.dim(k, g); } } else { k = t = "month"; g = "m"; }
    if (k === "month" ? C.month === undefined : C[k] === undefined) return null; var time = !!t0 || !!own(k0), calc = time && D.length === 1 && !(p.split && p.split !== "none") ? calcOn(p, mk, k0) : ""; if (/^(run|ytd|ytdy)$/.test(calc)) return null;
    var names = t === k && k !== "month" ? S.dims[k] : null, per = function (x) { return names ? plainName(names[x]) : String(x); }, rows = ntShown(p, id, mk, k0, now.rows); if (!rows || !rows.length) return null; var f = fig(rows, mk, t, 0), q = { keys1: f.keys.filter(function (x) { return x !== "~" && per(x); }).sort(function (x, y) { return per(x) < per(y) ? -1 : 1; }), v1: f.v, total: f.total, m: null };
    if (calc) calcOf(p, mk, k0, q); var wr = function (v) { return v == null ? "\u2013" : calc && q.m ? String(q.m.fmt(v)) : short(mk, v); };
    var ks = q.keys1.filter(function (x) { return q.v1[x] != null; }); var cut = ntCut(p, k, g, mk), late = cut === null ? 0 : ks.filter(function (x) { return per(x) > cut; }).length;
    var out = { g: g, months: ks.map(per), names: ks.map(function (x) { return nm(t, x); }), tot: { v: ks.map(function (x) { return q.v1[x]; }), s: ks.map(function (x) { return wr(q.v1[x]); }) }, rows: [] }; if (time) out.time = 1; if (late) { out.late = late; if (!calc && ntGrow(mk)) out.up = 1; }
    var b = calc || one ? "" : D.filter(function (x) { return DIM[x] && !isT(x) && !own(x); })[0]; if (!b || !ks.length) return out;
    var fb = kOf(b), ft = kOf(t), cell = sums(rows, function (r) { return fb(r) + "|" + ft(r); }, mk), mem = fig(rows, mk, b, p.top || 0, p.sort);
    mem.keys.filter(function (a) { return a !== "~" && mem.v[a] != null; }).slice(0, 12).forEach(function (a) { var v = ks.map(function (x) { var c = cell[a + "|" + x]; return typeof c === "number" ? c : null; }); out.rows.push({ n: lg(b, a), v: v, s: v.map(wr) }); });
    return out;
  }
  // the measures a figure is worked out from, as the app asks it: the two of one measure by another, the one of an average or a count; "" one whose rows hold no figure of their own
  function ntBases(mk) { var m = S.meas[mk] || {}, l = m.made ? [m.a, m.b] : [String(mk).replace(/~.*$/, "")]; return l.map(function (b) { return (((S.noted || {}).over || {}).month || {})[b] || ntCol(b) !== undefined ? b : ""; }); }
  function ntGrow(mk) { var w = /~(\w+)$/.exec(String(mk)); return (S.meas[mk] || {}).made ? false : w ? w[1] === "count" || w[1] === "diff" : ((S.noted || {}).grow || []).indexOf(mk) >= 0; }      // a figure that can only grow until its period ends, as the app tells it
  function ntCol(b) { var m = S.meas[b]; return m && (m.sum || m.avg) ? C[m.sum || m.avg] : undefined; }
  // the last period a tile may speak of: over in the whole source (`S.noted.over`, a tile with a filter of its own on time `nc`), and by the months pressed in this page; null: no bound
  function ntCut(p, k, g, mk) {
    var O = ((S.noted || {}).over || {})[k] || {}, l = ntBases(mk).map(function (b) { return (O[b] || O[""] || {})[g]; }), f = {}, months = k === "month" && g !== "w" && g !== "d", rows; if (p.nc) l.push(p.nc[g]);
    if (!p.ap && monthsOn() && months) l.push(PORTAL.notice.over(M.filter(function (m, i) { return MS[i]; }), g));
    else if (!months && g !== "d") {
      rows = p.ap ? S.rows : lines0(false, Object.keys(S.dims).concat(Object.keys(S.meas)).filter(function (x) { return x !== "month" && x !== k; }), filtAnswer()); ["month", k].forEach(function (x) { if (p.only && p.only[x]) f[x] = p.only[x]; });
      if (Object.keys(f).length) rows = PORTAL.filters.own(rows, f, null, ASIO).rows; if (rows.length !== S.rows.length) ntBases(mk).forEach(function (b) { var c = b ? ntCol(b) : undefined; l.push(PORTAL.notice.over(ntStamps(c === undefined ? rows : rows.filter(function (r) { return r[c] != null; }), k), g)); });
    }
    return l.reduce(function (a, b) { return b == null ? a : a === null || b < a ? b : a; }, null);
  }
  function ntShown(p, id, mk, A, rows) {      // without the colours put away on the legend, as the tile's totals leave them out
    var hid = hidOf(id), sp = p.split && p.split !== "none" ? p.split : "", all, on9, kb; if (!A || !Object.keys(hid).length) return rows; if (p.xm) return hid["=0"] ? null : rows; if (!sp) return rows;
    all = cubeOf(rows, mk, A, sp, p.top || 0, p.sort).keys2; on9 = all.filter(function (k) { return !hid[k]; }); if (!on9.length || on9.length === all.length) return rows; kb = kOf(sp);
    return rows.filter(function (r) { var k = String(kb(r)); return on9.indexOf(all.indexOf(k) >= 0 ? k : "~") >= 0; });
  }
  function ntStamps(rows, k) {      // the days, else the months, that rows hold in a date field, each once
    var y = C["y_" + k] != null ? C["y_" + k] : -1, c = k === "month" ? C.month : C[k], seen = {}; rows.forEach(function (r) { var n = y < 0 ? null : r[y], v = n == null ? r[c] : "d" + n; if (v != null) seen[v] = 1; });
    return Object.keys(seen).map(function (x) { return y >= 0 && x.charAt(0) === "d" ? PORTAL.periods.day(+x.slice(1)) : k === "month" ? x : plainName(S.dims[k][x]); });
  }
  function flSeries(p, id) {      // a monthly chart's whole, month by month, as the notice's rule reads it: { months, names, tot: { v, s } }
    // a dashboard's own tile is read as the app reads it (widgets/noted.js), its members too (step FX12): the figures it is drawn from in this page, a period each (step FF3)
    var m9 = p.m || (p.kind === "tiles" && p.tiles && p.tiles.length === 1 && p.tiles[0].calc === "total" ? p.tiles[0].m : ""); if (p.own && m9 && S.meas[m9] && p.kind !== "still" && p.kind !== "block" && !(p.kind === "kpi" && p.form === "text")) return within(p, id, function () { return notedOf(levelOf(p, id), id); });
    if (!(p.by === "month" || p.kind === "trend")) return null;
    var mk = p.kind === "trend" || p.kind === "kpi" ? opt(id, "m", p.m) : p.m; if (!mk || !S.meas[mk]) return null;
    var q = fig(now.all, mk, "month", 0), ks = q.keys.filter(function (k) { return k !== "~"; }); if (ks.length < 4) return null;
    return { months: ks, names: ks.map(monYear), tot: { v: ks.map(function (k) { return q.v[k] == null ? null : q.v[k]; }), s: ks.map(function (k) { return short(mk, q.v[k]); }) } };
  }
  // what a chart wears over its figures (step VF2, F687): notes on its marks, then and now, its figures as matter, play through time, laid by the app's own drawings. They ask an engine
  // for the figures, the months and the same chart under other months: here the viewer itself, counting as it does for the tile. A month of theirs is asked of every line, as in the app
  function overEng(p, id) {
    var x9 = p.src == null ? null : SRCS[p.src];
    function under(L, f) { return inside(x9, function () {
      var q = levelOf(p, id), r = null; q = Object.assign({}, q, q.m ? { m: opt(id, "m", q.m) } : {}, q.by ? { by: opt(id, "by", q.by) } : {}); if (L) q.ap = 1;
      fmtAs(q, id, function () { within(q, id, function () {
        var was = [now.rows, now.all, OWNM], T = null; if (L && !ownOf(q)) now.rows = now.all = S.rows; if (L && L.ms) { T = {}; L.ms.forEach(function (m) { T[m] = 1; }); now.rows = now.rows.filter(function (r9) { return T[r9[C.month]]; }); OWNM = T; }
        var on9 = [F, MS]; if (L) { F = {}; MS = {}; (L.ms || []).forEach(function (m) { if (m in MI) MS[MI[m]] = 1; }); }      // what is lit is what this drawing shows, not what is filtered around it
        try { r = f(q); } finally { now.rows = was[0]; now.all = was[1]; OWNM = was[2]; if (L) { F = on9[0]; MS = on9[1]; } }
      }); }); return r; }); }
    return { about: function () { return { months: under({}, function () { var h9 = {}; now.rows.forEach(function (r) { if (r[C.month]) h9[r[C.month]] = 1; }); return Object.keys(h9).sort(); }), monthName: monYear, d: {} }; },
      lens: function () { var L = { ms: null, set: function (k, l) { if (k === "month") L.ms = l; }, get: function () { return L.ms; }, put: function (v) { L.ms = v; } }; return L; },
      figs: function (_, L) { return under(L || null, function (q) { return q.m ? figsOf(q.m, q.kind === "trend" ? "month" : q.by || "") : null; }); },
      pin: function (_, L) { return under(L, function (q) { var fn = DRAW[q.kind]; return fn ? fn(q, id) : null; }); } };
  }
  function markNames(node, p, id) {
    var by = p.kind === "trend" ? "month" : p.by ? opt(id, "by", p.by) : "", raw = {}, x9 = p.src == null ? null : SRCS[p.src]; inside(x9, function () { if (p.split && p.split !== "none" || p.tb && (p.tb.split || p.tb.dims.length > 1)) return; if (by === "month") M.forEach(function (m) { raw[monYear(m)] = m; }); else (S.dims[by] || []).forEach(function (v, k) { raw[lg(by, k)] = String(v); }); });
    [].forEach.call(node.querySelectorAll(MARKS), function (m) { var t = m._of; if (t != null && raw[t] !== undefined && !m.hasAttribute("data-mb")) m.setAttribute("data-mb", raw[t]); });
  }
  // a note's width is measured: again when the page's fonts are there, and at another width of the window
  function notesAgain() { if (GRID) [].forEach.call(GRID.querySelectorAll("[data-co9]"), function (n) { PORTAL.callouts.lay(n, n._co); }); }
  if ((S.panels || []).some(function (p) { return !!p.co; })) { window.addEventListener("resize", notesAgain); if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(notesAgain); }
  function overs() {
    if (sfx || !GRID) return; S.panels.forEach(function (p, i) {
      if (!p.co && !p.tn && !p.tp && !p.mt) return; var id = "p" + i, node = GRID.querySelector(':scope > [data-wg="' + id + '"]'), o; if (!node) return;
      if (p.co && PORTAL.callouts) {      // first, as in the app: what is laid after it hides it with the chart. A mark's name is the one it is kept by: its member's, a month its own
        markNames(node, p, id); node.setAttribute("data-co9", ""); PORTAL.callouts.lay(node, p.co);
      }
      if (p.kind !== "still" && (p.tn || p.tp || p.mt)) { o = { eng: overEng(p, id), spec: { id: id, kpi: {} }, id: id, base: false, view: function () { return Object.keys(MS).map(function (k) { return M[k]; }); } };
        if (p.tn && PORTAL.thenNow) PORTAL.thenNow.lay(node, Object.assign(o, { tn: p.tn, base: undefined })); else if (p.tp && PORTAL.timePlay) PORTAL.timePlay.lay(node, Object.assign(o, { tp: p.tp, base: undefined })); else if (p.mt && PORTAL.matter) PORTAL.matter.lay(node, Object.assign(o, { mt: p.mt, still: p.mt.k !== "walk" })); }
    });
  }
  function flair() {
    var fl = S.fl; if (sfx || !fl || !GRID || !BOARD) return;
    var NT = PORTAL.notice, MT = PORTAL.matter, items = [];
    S.panels.forEach(function (p, i) {
      var id = "p" + i, node = GRID.querySelector(':scope > [data-wg="' + id + '"]'), sy = (S.says && S.says[i]) || {}; if (!node) return;
      var F = fl.nt ? inside(p.src == null ? null : SRCS[p.src], function () { return fmtAs(p, id, function () { return flSeries(p, id); }); }) : null, h4 = node.querySelector(".panel-head h3, .panel-head h4");
      if (NT && F) items.push({ id: id, node: node, name: h4 ? h4.textContent.replace(/\s\(\d[\d,]*\)$/, "") : p.title || "", time: !!F && (!p.own || !!F.time || NT.timed({ dims: [opt(id, "by", p.by || "")].filter(Boolean), form: p.form })), F: F });      // over its months the whole is read, else its members: the app's rule
      if (MT && fl.mt && sy.fx) MT.dress(node, sy.fx, { glow: sy.fx.ln || sy.fx.fill || "var(--acc)" });      // flat: the shadow at rest, neon a glow, paper a shadow (the file never leans or follows a pointer)
    });
    if (NT && items.length) NT.lay(GRID, items, { where: "dashboards", lang: "en" });      // (the page's own words are English, its per cents too)
  }
  // the handle: one over the file's months, by the rule of the app's (PORTAL.timePlay.next): Play moves about a second a month, "Up to" and
  // "Only" frame the months, All months gives the reader's own filter back
  var HT = { st: { i: null, on: false }, w: "upto", t: null, keep: null, bar: null, sig: "" };
  function htOn() { return !sfx && !!(S.fl && S.fl.mh && PORTAL.timePlay && PORTAL.timeBar && PORTAL.timePlay.months(M).length > 1); }
  function htApply() {
    var TP = PORTAL.timePlay, Ms = TP.months(M), i = HT.st.i, sig = i == null ? "" : i + "|" + HT.w; if (sig === HT.sig) return; HT.sig = sig;
    if (i == null) { MS = HT.keep || {}; HT.keep = null; }
    else { if (!HT.keep) HT.keep = Object.assign({}, MS); MS = {}; (TP.frame(Ms, i, HT.w) || []).forEach(function (m) { if (m in MI) MS[MI[m]] = 1; }); }
    reset(); draw();
  }
  function htArm() { clearTimeout(HT.t); HT.t = null; if (!HT.st.on) return; HT.t = setTimeout(function () { HT.t = null; htAct("tick"); }, PORTAL.timePlay.S0 * 1000); }
  function htAct(a, v) {
    var TP = PORTAL.timePlay, n = TP.months(M).length; if (!htOn()) return;
    if (a === "play" && !HT.st.on && calm()) { a = "jump"; v = n - 1; }      // reduced motion: the month the handle is asked to play to, with nothing moving between
    HT.st = TP.next(HT.st, a, n, v); htApply(); htArm(); htPaint();
  }
  function htPaint() {
    var TP = PORTAL.timePlay, b = BARB.time; if (b) { var open = !!(HT.bar && !HT.bar.hidden); b.classList.toggle("on", open); b.setAttribute("aria-expanded", open ? "true" : "false"); }
    if (HT.bar) PORTAL.timeBar.paint(HT.bar, { M: TP.months(M), st: HT.st, on: HT.st.on, w: HT.w, hand: true, rm: false });
  }
  function htShow(open) {
    if (open && !HT.bar && htOn()) { HT.bar = PORTAL.timeBar.make({ act: htAct, way: function (w) { HT.w = w; htApply(); htPaint(); }, esc: function () { htShow(false); if (BARB.time) BARB.time.focus(); } }); doc.body.appendChild(HT.bar); }
    if (HT.bar) HT.bar.hidden = !open; htPaint();
  }
  function draw() { return AT ? inside(null, draw0) : draw0(); }
  function draw0() {
    if (SRCS.length) { KEPT = {}; now.rows = lines(); var by9 = chosenBy(); SRCS.forEach(function (x) { settle(x, by9); inside(x, function () { now.rows = lines(); now.all = lines(true); if (!FILT0) FILT0 = filtNow(); }); }); }
    var pin = doc.documentElement.hasAttribute("data-pin"), y = pin ? host.scrollTop : window.scrollY; now.rows = lines(); now.all = lines(true);      // with the band pinned the data scrolls in its own room (plan step U14)
    // no emblem in a page's file either (the owner removed it from every page but the front page)
    // with the front page's band on top of the file the dashboard's name stands there, never twice (plan step U11)
    BLK = []; BOARD = null; GRID = null; CAPN = null;
    var kids = [el("div", { cls: "xp-head hd" }, [el("div", { cls: "xp-headmain hd-m" }, [S.band && !PRES ? null : el("h2", { cls: "xp-title pg-t" }, headed()), tabRow(), filters()])]), el("div", { cls: "xp-line" }, [chips()])];
    if (S.state && S.state.nil) kids.push(el("div", { cls: "empty", text: S.state.nil }));      // made while the filters left nothing: the app's own sentence, never noughts (F177)
    else if (!now.rows.length && S.rows.length && !SRCS.some(function (x) { return x.now.rows.length; }) && !S.panels.some(function (p) { return p.only || p.kind === "still"; })) kids.push(el("div", { cls: "empty", text: "Nothing in this file for this combination. Remove a filter to see figures again." }));
    else {
      // the design theme the dashboard wears, as its tiles' holder takes it in the app (PORTAL.dlook's values, carried)
      CAPN = CV ? el("p", { cls: "wg-playcap", role: "status", "aria-live": "polite", hidden: "" }) : null;
      var PL9 = placed(), grid = el("div", { cls: "grid wg-grid wg-file" + (PL9 ? " wg-free" + (PL9.f > 1 ? " wg-fine" : "") : "") + (S.steps ? " wg-hasst" : "") + (stepAt ? " wg-stepping" : "") }, ORD.map(function (i) { return panel(S.panels[i], i); })), board = el("div", { cls: "wg-board" }, [strip(), CAPN, grid]), L = S.look;
      BOARD = board; GRID = grid;
      var sc = S.steps && stepAt ? S.steps.chips.filter(function (c) { return c.id === stepAt; })[0] : null; if (sc && sc.c) grid.style.setProperty("--wg-sc", sc.c);
      if (L && L.vars) { L.vars.forEach(function (d) { grid.style.setProperty(d[0], d[1]); }); grid.classList.add("wg-worn"); if (L.tnb) grid.classList.add("wg-tnb"); if (L.tns) grid.classList.add("wg-tns"); grid.setAttribute("data-worn", "1"); }
      kids.push(board);
    }
    var at9 = PORTAL.stamp.draw(S.stamp, "fig-at"); if (at9) kids.push(at9);      // when its figures were last brought in, as the app said it (step GF1)
    // presented (step DF1): the same page stands on the stage, laid out once and scaled as one
    var pageN = el("div", { cls: "wrap xp slide-sum solo" }, kids), spg = STAGE ? STAGE.querySelector(".v-stage-page") : null;
    app.textContent = ""; if (spg) spg.textContent = "";
    (spg || app).appendChild(pageN);
    if (CV && BL) blocksLay();
    if (BOARD) { var P1 = stepper(); if (P1) { STDRAW++; try { P1.paint({ now: true }); } finally { STDRAW--; } } if (TP) TP.relay(); }
    scRide();
    barLay(); overs(); flair(); capPaint(); stageFit(); stageMark(); if (STAGE && window.requestAnimationFrame) requestAnimationFrame(stageFit);
    if (GRID && placed()) DF.fill(GRID);
    if (EVW && EVW.fill) EVW.fill();
    joinsLay(); if (S.joins && window.requestAnimationFrame) requestAnimationFrame(joinsLay);
    if (open) { var qe = root.getElementById("v-q"); if (qe) { qe.focus(); qe.setSelectionRange(typed.length, typed.length); } }
    if (pin) host.scrollTop = y; else window.scrollTo(0, y);
  }
  root.addEventListener("click", function () { shut(); if (open) { open = null; draw(); } });
  root.addEventListener("keydown", function (e) { if (e.key === "Escape" && open) { open = null; draw(); } });

  // ---- light or dark, as the app's bar switches it (the file's bar, written by the page)
  var face = sfx ? null : doc.getElementById("v-theme");
  if (face) face.addEventListener("click", function () { var H = doc.documentElement, dark = H.getAttribute("data-theme") ? H.getAttribute("data-theme") === "dark" : window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches; H.setAttribute("data-theme", dark ? "light" : "dark");
    Array.prototype.forEach.call(doc.querySelectorAll('[id="v"], [id^="v-"]'), function (n) { if (n.shadowRoot) n.setAttribute("data-theme", dark ? "light" : "dark"); }); });
  // ---- a further copy: this file again, holding only the lines the filters let through, with those filters on
  function cutTo(copy, keep, map, has, more) {      // one source's part cut to those lines: its names, its months, its rows (step VF2: each source's by the one way)
    copy.dims = {}; copy.pid = [];
    S.dimsAll.forEach(function (x) {                                  // names keep their order, so equal figures stand in the same order in the copy
      var used = Object.assign({}, more[x.key]), c = C[x.key]; map[x.key] = {}; copy.dims[x.key] = []; keep.forEach(function (r) { used[r[c]] = 1; });
      Object.keys(used).map(Number).sort(function (a, b) { return a - b; }).forEach(function (ix) { map[x.key][ix] = copy.dims[x.key].length; copy.dims[x.key].push(S.dims[x.key][ix]); if (x.key === "person" && S.pid) copy.pid.push(S.pid[ix] || ""); });
    });
    if (copy.dimsAll) { copy.dimsAll = copy.dimsAll.map(function (d) { return Object.assign({}, d); }); PORTAL.names.mined(copy.dimsAll, copy.dims); }      // (an order of one's own names what the copy holds)
    copy.rows = keep.map(function (r) { var line = r.slice(); has[r[C.month]] = 1; S.dimsAll.forEach(function (x) { var c = C[x.key]; line[c] = map[x.key][r[c]]; }); return line; });
    copy.months = M.filter(function (m) { return has[m]; }); var m0 = S.span || (MINE ? M.filter(function (m) { return MINE[m]; }) : M); if (copy.months.length < m0.length) copy.span = m0.slice(); var gone = {}; S.rows.forEach(function (r) { var m = r[C.month]; if (m && !has[m]) gone[m] = 1; }); gone = (S.lacks || []).concat(Object.keys(gone)); if (gone.length) copy.lacks = gone.sort();      // the months it no longer holds are said where a figure is compared with one (F233); what a figure covers is said over the months of the data, in the copy too (F416)
  }
  // a tile whose figures ask for rows the copy will not hold goes into it as it stands now, as the app does when it writes a page (`owned`, step VF1): one that stands apart, that
  // filters the very column filtered here, or whose other months are asked of every row (then and now, the walk, play through time). -> { panel, html: [each part its arrows lead to] }
  function freezeOf(p, i, have) {
    var id = "p" + i, x9 = p.src == null ? null : SRCS[p.src], all9 = PORTAL.filters.asks(p) === "every", parts = [], was, k, n, pg, over; if (p.kind === "still" || p.form === "text" || p.kind === "block") return null;
    if (!inside(x9, function () { var q = levelOf(p, id), o; if (!(q.only || q.xf || all9)) return false; o = ownOf(all9 ? Object.assign({}, q, { ap: 1 }) : q); return !(!o ? S.rows : PORTAL.filters.ranks(q.only) ? o.before : o.rows).every(function (r) { return have.has(r); }); })) return null;
    was = opt(id, "p", 0) || 0; over = ui[id].p;
    function one() {
      n = inside(x9, function () { return tileOf(p, i, id); }); if (!n) return ""; if (p.co) markNames(n, p, id);
      if (all9) { var o = { eng: overEng(p, id), spec: { id: id, kpi: {} }, id: id + "z", still: true, said: true, view: function () { return Object.keys(MS).map(function (m) { return M[m]; }); } }; if (p.tn && PORTAL.thenNow) PORTAL.thenNow.lay(n, Object.assign(o, { tn: p.tn })); else if (p.mt && PORTAL.matter) PORTAL.matter.lay(n, Object.assign(o, { mt: p.mt })); }
      else if (p.mt && PORTAL.matter) PORTAL.matter.lay(n, { eng: overEng(p, id), spec: { id: id, kpi: {} }, id: id + "z", base: false, mt: p.mt, still: true });
      pg = n.querySelectorAll(".pager .pg"); pg = pg.length && !pg[pg.length - 1].disabled;
      [].forEach.call(n.querySelectorAll(".wg-hr, .wg-more, .wg-what, .v-stood, .v-wearb, .nt-say, .co-lay, .pager button, select"), function (e) { e.remove(); }); [].forEach.call(n.querySelectorAll("[tabindex]"), function (e) { e.setAttribute("tabindex", "-1"); }); ["data-wg", "data-wg-kind", "data-wg-id"].forEach(function (t) { n.removeAttribute(t); }); return n.outerHTML;
    }
    for (k = 0; k < 40; k++) { ui[id].p = k; parts.push(one()); if (!pg || (kept[id] && kept[id].page != null && p.tb)) break; } ui[id].p = over; parts.at = was < parts.length ? was : 0; if (!parts[0]) return null;
    var q9 = { kind: "still", size: p.size, title: p.title, wg: p.wg, ap: p.ap || p.tn ? 1 : undefined, co: p.tn || p.mt ? undefined : p.co, cur: 1 }; if (parts.length > 1) { q9.parts = parts.length; q9.at = parts.at; } if (x9) q9.fs = p.src; return { panel: q9, html: parts };
  }
  // where a tile stands goes along, by name: the level gone down to, the colours put away, the order pressed on a table's heading
  function standsAt(p, id) {
    var u = ui[id] || {}, q = p, x9 = p.src == null ? null : SRCS[p.src]; return inside(x9, function () {
      var nm9 = function (d, k) { return isT(d) ? String(k) : String((S.dims[d] || [])[k]); }, sp = p.split || (p.tb || {}).split, st = kept[id];
      if (p.dr && !u.flat && u.path) q = Object.assign({}, levelOf(p, id), { dr: { dims: p.dr.dims, at: p.dr.at, path: u.path.map(function (k, j) { return nm9(p.dr.dims[j], k); }) } });
      if (u.hid) q = Object.assign({}, q, { hid: Object.keys(u.hid).filter(function (k) { return u.hid[k]; }).map(function (k) { return /^(~|=\d+)$/.test(k) || !sp ? k : nm9(sp, k); }) });
      if (p.tb && st && st.sort) q = Object.assign({}, q, { ord: [sp && st.sort.charAt(0) === "c" && /^c\d/.test(st.sort) ? "c" + PORTAL.filters.AWAY + nm9(sp, st.sort.slice(1)) : st.sort, st.dir] }); return q;
    });
  }
  // the names a tile can show in a copy: those of the copy's rows its own filters let through, as the app asks when it writes a page (`canOf` in lib/kpihost.js); one that stands, those its drawing says
  function canIn(p, id, have, html) {
    var can = null; return function (nm) {
      if (!can) can = PORTAL.names.telling(p.kind === "still" ? PORTAL.names.marked(html || Array.apply(null, { length: p.parts || 1 }).map(function (_, k) { var n = stood(id, k === (p.at || 0) ? null : k); return n ? n.outerHTML : ""; }).join(" ")) : inside(p.src == null ? null : SRCS[p.src], function () {
        var o = ownOf(p.dr ? levelOf(p, id) : p), l = (!o ? S.rows : (PORTAL.filters.ranks(p.only) ? o.before : o.rows).concat(o.all)).filter(function (r) { return have.has(r); }), L = ["All others"], by = p.dr ? p.dr.dims : (p.tb || {}).dims || String(p.by || "").split("\u0001"), J9 = {}, f9 = p.fg || {};
        Object.keys(S.meas).forEach(function (k) { L.push(S.meas[k].label); }); [S.made || {}, S.ways || {}].forEach(function (m) { Object.keys(m).forEach(function (k) { L.push(m[k].label); }); }); var P9 = PORTAL.periods, times = function (v) { P9.called(v).forEach(function (x) { L.push(x); }); }, yc = S.cols.map(function (c, i) { return /^y_/.test(c) ? i : -1; }).filter(function (i) { return i >= 0; }), days = {};
        S.dimsAll.forEach(function (d) { if ((p.no || []).indexOf(d.key) >= 0) return; var on = {}; l.forEach(function (r) { on[r[C[d.key]]] = 1; }); Object.keys(on).forEach(function (ix) { if (S.dims[d.key][ix] !== undefined) L.push(S.dims[d.key][ix], long(d.key, ix)); if (P9.holds([S.dims[d.key][ix]])) times(S.dims[d.key][ix]); }); });
        var ms = {}; l.forEach(function (r) { if (r[C.month]) ms[r[C.month]] = 1; if (by.length > 1) [lg, function (k, v) { return isT(k) ? v : (S.dims[k] || [])[v]; }].forEach(function (f) { J9[by.map(function (k) { return f(k, kOf(k)(r)); }).join(" \u00b7 ")] = 1; }); yc.forEach(function (i) { if (r[i] != null) days[r[i]] = 1; }); }); Object.keys(ms).forEach(function (m) { L.push(m, monYear(m)); times(m); }); Object.keys(days).forEach(function (n) { times(P9.day(+n)); });
        return L.concat(Object.keys(J9), p.kind === "block" ? (f9.rows || []).map(function (r) { return r.n; }).concat((f9.to || {}).names || [], (f9.to || {}).from || [], p.bk.st || []) : []); })); return can(nm); };
  }
  var save = sfx ? null : doc.getElementById("v-save"), first = save ? doc.documentElement.outerHTML : "";
  if (save) save.addEventListener("click", function () {
    var copy = {}; Object.keys(S).forEach(function (k) { copy[k] = S[k]; });
    // only what these lines use goes along: a name or a month no line of the copy has is left out
    var map = {}, has = {}, far = [], more = {}; copy.srcs = SRCS.map(function (x) { return inside(x, function () { var m9 = {}, c = Object.assign({}, S), keep = lines0(false, ""); ["land", "places", "borders", "lang", "panels", "state"].forEach(function (k) { delete c[k]; }); cutTo(c, keep, {}, m9, {}); far.push(m9); return c; }); }); if (!copy.srcs.length) delete copy.srcs;
    // (the names of a filter that only another source of the copy has, and those ticked, stay in its list)
    if (S.mine) { copy.mine = {}; S.dimsAll.forEach(function (d) { if (S.mine[d.key] == null) return; more[d.key] = {}; S.dims[d.key].forEach(function (nm, i) { if (i >= S.mine[d.key] || S.mine[d.key] === 1e9 ? copy.srcs.some(function (c) { var y = c.dimsAll.filter(function (q) { return q.label.toLowerCase() === d.label.toLowerCase(); })[0]; return !!y && PORTAL.names.meet(c.dims[y.key], nm, y.sheet, d.sheet || 0).length > 0; }) : false) more[d.key][i] = 1; }); }); }
    S.dimsAll.forEach(function (d) { more[d.key] = Object.assign(more[d.key] || {}, S.mine ? F[d.key] : null); });
    var keep = lines(false, "", true); cutTo(copy, keep, map, has, more);
    Object.keys(copy.mine || {}).concat(Object.keys(S.mine || {})).forEach(function (k) { if (S.mine[k] != null) copy.mine[k] = S.mine[k] === 1e9 ? 1e9 : Object.keys(map[k]).filter(function (i) { return +i < S.mine[k]; }).length; });
    if (S.srcs && M.length) { if (S.ownM) copy.ownM = S.ownM.filter(function (m) { return has[m]; }); far.forEach(function (h9) { Object.keys(h9).forEach(function (m) { has[m] = 1; }); }); copy.months = M.filter(function (m) { return has[m]; }); }
    var froze = {}, held9 = SRCS.map(function (x) { return inside(x, function () { return new Set(lines0(false, "")); }); }), heldH = new Set(lines(false, "", true));
    copy.panels = S.panels.map(function (p, i) { var z = freezeOf(p, i, p.src == null ? heldH : held9[p.src]); if (z) { froze[i] = z.html; return z.panel; } var q9 = standsAt(p, "p" + i); if (q9.tp && !inside(p.src == null ? null : SRCS[p.src], function () { return S.rows.every(function (r) { return (p.src == null ? heldH : held9[p.src]).has(r); }); })) { q9 = Object.assign({}, q9, { notp: 1 }); delete q9.tp; } return q9; }).map(function (p, i) { if (!p.what || !WV["p" + i]) return p; var q = Object.assign({}, p); q.what = { levers: p.what.levers, at: WV["p" + i].slice() }; return q; });      // the sliders where they stand now
    // what a tile keeps under a name goes along for the names it can show there, by the app's one list (PORTAL.names.handed, step VF2); so do the parts a step points at
    var cans = copy.panels.map(function (p, i) { return canIn(p, "p" + i, p.src == null ? heldH : held9[p.src], froze[i] ? froze[i].join(" ") : ""); });
    copy.panels = copy.panels.map(function (p, i) { var D9 = (p.src == null ? copy : copy.srcs[p.src]).dims, q = p; if (p.kind === "block" && p.m && p.fg) q = Object.assign({}, p, { fg: inside(p.src == null ? null : SRCS[p.src], function () { return blockFigs(p, "p" + i); }) }); return PORTAL.names.handed(q, { can: cans[i], has: function (k, nm) { var l = D9[k]; return !l || l.indexOf(nm) >= 0 || l.some(function (x) { return PORTAL.filters.called(x, l) === nm; }); } }); });
    if (S.steps && S.steps.of) copy.steps = Object.assign({}, S.steps, { of: S.steps.of.map(function (x, i) { return x && x.pk ? Object.assign({}, x, { pk: PORTAL.names.parts(x.pk, cans[i]) }) : x; }) });
    if (S.anew || filtNow() !== FILT0 || SRCS.some(function (x) { return inside(x, function () { return filtNow() !== FILT0; }); })) copy.anew = 1;
    if (copy.anew && S.says) copy.says = S.says.map(function (x) { return x && x.words ? Object.assign({}, x, { words: "" }) : x; });      // (a sentence the app said of the tile under other filters)
    copy.state = { months: monthsOn() ? monthsNow().filter(function (m) { return has[m]; }) : [], F: {} };
    Object.keys(F).forEach(function (k) { var v = Object.keys(F[k]).map(function (ix) { return map[k][ix]; }).filter(function (x) { return x !== undefined; }); if (v.length) copy.state.F[k] = v; });
    if (Object.keys(RANK).length) copy.state.rank = RANK;
    if (S.steps && S.steps.vw) {      // the steps' own views: by the copy's places; a copy that holds fewer rows than this file no longer holds what they ask for
      copy.steps = Object.assign({}, copy.steps || S.steps, { vw: {} }); Object.keys(vwAt).forEach(function (id) {
        var w = vwAt[id], n = keep.length < S.rows.length ? { gone: 1 } : Object.assign({}, w, w.F ? { F: {} } : null); var to9 = function (f) { var g = {}; Object.keys(f || {}).forEach(function (k) { g[k] = f[k].map(function (ix) { return map[k][ix]; }).filter(function (x) { return x !== undefined; }); }); return g; }; if (n.F) n.F = to9(w.F); if (n.an) n.an = Object.assign({}, w.an, { F: to9(w.an.F) });
        copy.steps.vw[id] = n; });
    }
    copy.state.said = Object.keys(SAID).filter(saidOf).map(function (k) { return [k, SAID[k].label, SAID[k].text]; }); ["held", "nil"].forEach(function (k) { if (S.state && S.state[k]) copy.state[k] = S.state[k]; });
    var a = first.indexOf('<script type="application/json" id="v-data">'), b = first.indexOf("</" + "script>", a);
    var top9 = first.slice(0, a), end9 = first.slice(b), out9 = ""; copy.panels.forEach(function (p, i) { if (!froze[i] && !(copy.anew && p.kind !== "still")) return; var re = new RegExp('<template id="v-still-' + i + '(?:-\\d+)?">[\\s\\S]*?</template>\\n?', "g"); top9 = top9.replace(re, ""); end9 = end9.replace(re, "");      /* (a drawing the copy never opens on: `anew`) */ (froze[i] || []).forEach(function (h, k) { out9 += '<template id="v-still-' + i + (k === froze[i].at ? "" : "-" + k) + '">' + h + "</template>\n"; }); });
    var text = "<!doctype html>\n" + top9 + out9 + '<script type="application/json" id="v-data">' + JSON.stringify(copy).replace(/</g, "\\u003c") + end9;
    var link = doc.createElement("a"); link.href = URL.createObjectURL(new Blob([text], { type: "text/html" })); link.download = (S.file || "page") + ".html"; doc.body.appendChild(link); link.click(); link.remove();
  });
  CUR = HOME = {}; lift(HOME); SRCS = (S.srcs || []).map(sourceOf);
  draw();
});
