// The names a downloaded page may carry (PORTAL.names; for the tool that hands a page on). What a name is, and the order of names, has moved: `packages/ground-counting/src/names.ts`. Pure: values in, values out; no page, no element, no store, no clock.
//
//   handed(p, io)            what a tile hands to a downloaded page under a member's name, cut to the names it can show there (step VF2): one list for the app's writer and a copy made in the page. `io`: { can(name): can the
//                        tile show it, has(column's key, name): do the page's rows hold it, for its filters; true for a column that has no members (a day, a figure) }. Its notes (of one it cannot show a note without name or words stays, so that the count of hidden ones is true),
//                        its members' colours, those put away, the order pressed on a member's column, the names its filters ask for (a filter by one or two says them itself, as the tile says the member it went down to; of more only their
//                        number is said), those left out, a pivot's, a table's colours by value, a living block's own. A NEW VALUE KEPT UNDER A NAME IS WRITTEN HERE.  parts(pk, can)  the parts a step points at, the same
//   telling(names)       -> can(name): is it one of these, as it stands or as a note, a step or a block keeps it (one line, its first 120 or 40 letters);  marked(html) the names a drawing says on its marks
PORTAL.names = (function () {
  "use strict";
  // what a name is (its figure, its sign, its look, the one name of an amount, the order of names, two sources that meet) stands in names-value-named-ordered.js (step 41), reached through the bridge
  var N = PORTAL.cutNamesValueNamedOrdered.namesRules({
    signs: function () { return PORTAL.SIGNS; }, figWords: function (x, f) { var S = PORTAL.sources; return S && S.figWords ? S.figWords(x, f) : null; },
    empty: function (t) { return !!PORTAL.filters && PORTAL.filters.bare(t) === ""; }
  });
  var NONE = "\u2026";      // a name that is not told
  function some(o) { return !!o && typeof o === "object" && Object.keys(o).length > 0; }
  function handed(p, io) {
    var o = Object.assign({}, p), F = PORTAL.filters, can = io.can, has = function (k, nm) { return k === "month" || io.has(k, nm); };
    var plain = function (x) { var a = F.away(x); return a === null ? String(x) : a; }, only = function (m) { var out = {}; Object.keys(m).forEach(function (nm) { if (can(nm)) out[nm] = m[nm]; }); return out; };
    var asked = function (k, l) { return l.length < 3 ? l : l.map(function (nm, i) { return has(k, nm) ? nm : NONE + i; }); }, left = function (k, l) { return l.filter(function (nm) { return has(k, nm); }); };
    if (Array.isArray(p.co)) o.co = p.co.map(function (c, i) { return can(c.p) ? c : { p: NONE + i, t: NONE }; });
    if (p.colors) { o.colors = only(p.colors); if (!some(o.colors)) delete o.colors; }
    if (p.pc) { o.pc = {}; Object.keys(p.pc).forEach(function (nm) { if (can(nm) || (nm.charAt(0) === "=" && can(nm.slice(1)))) o.pc[nm] = p.pc[nm]; }); if (!some(o.pc)) delete o.pc; }      // the colour of one part (step CP1b): "=" a measure's
    if (some(p.sort) && p.sort.hand) { o.sort = Object.assign({}, p.sort, { hand: {} }); Object.keys(p.sort.hand).forEach(function (k) { o.sort.hand[k] = p.sort.hand[k].filter(function (nm) { return can(nm); }); }); }      // an order made by hand names its members (step CP1b)
    if (p.hid) o.hid = p.hid.filter(function (x) { return x === "~" || /^=\d+$/.test(x) || (!p.split && !(p.tb || {}).split && F.away(x) === null) || can(plain(x)); });      // (without a split they are the measures beside each other)
    if (p.sln && !PORTAL.plot.time(p.split) && !can(p.sln)) delete o.sln;      // the member drawn as a line (step R-Drawn-3)
    if (p.ord && p.ord[0].charAt(0) === "c" && F.away(p.ord[0].slice(1)) !== null && !can(plain(p.ord[0].slice(1)))) delete o.ord;
    if (p.dr) o.dr = Object.assign({}, p.dr, { at: p.dr.at.map(function (q) { return handed(q, io); }) });
    if (some(p.only)) { o.only = {}; Object.keys(p.only).forEach(function (k) { var v = p.only[k]; o.only[k] = Array.isArray(v) ? asked(k, v) : v && Array.isArray(v.in) && !v.last ? Object.assign({}, v, { in: asked(k, v.in) }) : v; }); }
    if (p.xf) { o.xf = {}; Object.keys(p.xf).forEach(function (k) { var l = left(k, p.xf[k]); if (l.length) o.xf[k] = l; }); if (!some(o.xf)) delete o.xf; }
    if (p.pv) {      // the names left out of a field, the groups that stand open, the column it is ordered by; a time or a step of figures is no member
      var pv = o.pv = Object.assign({}, p.pv), path = function (l, words) { return words.every(function (nm, j) { var e = (l || [])[j]; return !e || e.k === "month" || !!e.g || nm === "~" || nm === "" || can(nm); }); };
      ["r", "c", "f"].forEach(function (b) { if (pv[b]) pv[b] = pv[b].map(function (e) { if (!e.out || e.g) return e; var q = Object.assign({}, e, { out: left(e.k, e.out) }); if (!q.out.length) delete q.out; return q; }); });
      if (pv.op) { pv.op = pv.op.filter(function (x) { return path(pv.r, x.slice(x.indexOf(":") + 1).split("\u0002")); }); if (!pv.op.length) delete pv.op; }
      if (pv.so && typeof pv.so.c === "string" && pv.so.c !== "*" && !path(pv.c, pv.so.c.slice(pv.so.c.indexOf(":") + 1).split("\u0002"))) delete pv.so;
    }
    if (p.tb && p.tb.cv) o.tb = Object.assign({}, p.tb, { cv: p.tb.cv.filter(function (r) { return String(r.c).slice(0, 2) !== "c:" || can(r.c.slice(2)); }).map(function (r) { if (typeof r.f !== "string" || r.f.slice(0, 2) !== "c:" || can(r.f.slice(2))) return r; r = Object.assign({}, r); delete r.f; return r; }) });
    if (p.bk) {      // a living block: its members' colours and pictures, the one it lights, the member a note stands at (its words show wherever it stands); of its figures' description what the page reads
      var b = o.bk = Object.assign({}, p.bk), nameless = function (m) { var q = only(m), l = Object.keys(m); if (!some(q)) q[NONE] = m[l[0]]; return q; }; delete b.fg; if (some(b.mc)) b.mc = nameless(b.mc); if (some(b.pic)) { b.pic = only(b.pic); if (!some(b.pic)) delete b.pic; }
      if (b.hi && !can(b.hi)) b.hi = NONE; if (b.nt) b.nt = b.nt.map(function (n) { return !n.to || can(n.to) ? n : Object.assign({}, n, { to: NONE }); });
      if (b.kpi) { var k9 = {}; ["type", "form", "m", "dims", "split", "title"].forEach(function (k) { if (b.kpi[k] !== undefined) k9[k] = b.kpi[k]; }); b.kpi = k9; }
    }
    return o;
  }
  // a column's own order (step FL2: `mine` of a grouping) names every value it was given: a file says those it holds, by its own lists
  function mined(list, dims) { (list || []).forEach(function (d) { if (!Array.isArray(d.mine)) return; var on = new Set(dims[d.key] || []); d.mine = d.mine.filter(function (nm) { return on.has(nm); }); if (!d.mine.length) delete d.mine; }); }
  function telling(names) {
    var on = new Set(); names.forEach(function (nm) { nm = String(nm); on.add(nm); var t = nm.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim(); on.add(t); if (t.length > 40) { on.add(t.slice(0, 40)); on.add(t.slice(0, 120)); } }); return function (nm) { return on.has(String(nm)); };
  }
  var SAFE = { amp: "&", quot: "\"", lt: "<", gt: ">", nbsp: "\u00a0" };
  function marked(html) { return (String(html || "").match(/\sdata-mb="[^"]*"/g) || []).map(function (t) { return t.slice(10, -1).replace(/&(amp|quot|lt|gt|nbsp);/g, function (x, k) { return SAFE[k]; }); }); }
  function parts(pk, can) { var out = {}; Object.keys(pk).forEach(function (s) { out[s] = pk[s].map(function (nm, i) { return can(nm) ? nm : NONE + i; }); }); return out; }
  N.handed = handed; N.mined = mined; N.parts = parts; N.telling = telling; N.marked = marked;
  return N;
})();
