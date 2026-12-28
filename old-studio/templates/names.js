// The name of a member (PORTAL.names; step KN1, points F503 and F539, decisions 10090 to 10099). A workbook's per cent, money or hour used as a name is named as its sheet shows it ("25%", "$1,234.50",
// "7:45"), where the reader names it by its bare figure ("0.25", "1234.5", "0.322916666666667"). Pure: values in, values out; no page, no element, no store, no clock.
//
// THE RULE. A column that already holds a workbook's figures named the older way keeps that way, for itself and for every later file; every other column names them as the sheet shows them. No kept name is ever read as another or
// written anew. Which way a column goes is written once in the source, `face` of its record: { a column's key: 1 as the sheet shows it, 0 the older way, 2 by the plain figures a list gave it, 3 a list's plain figures stood there and no workbook came yet; and under "~" and its key what it keeps of its names (`kept`) }, by the reader's `faceWay` (templates/ingest.js), and never changes by itself.
//
//   fig(name)            the figure a name says (0.25 for "25%", 10.5 for "$10.50"), null for words;  sign(name) what it is written with: "%", ":", a money sign, "" plain digits, null for words
//   show(t, f)           the name of a workbook's cell by its words `t` ("10.5"; a per cent comes as "25%") and its own number format `f`; null where its words are its name. It always holds the whole figure, with
//                        at least the decimals of its format, so two figures never share a name and no later file renames one ("25.4%" beside "25.1%", "$10.504" beside "$10.50"; decision 10091)
//   one(names, stood, how, M)   names that come into a column, `stood` those that stand there: -> a list as long, each name's own. An amount has one name in a column, whatever door it comes by (decisions 10092 and 10099): a name that stands
//                        is itself; else the name its amount stands under; else the one it had before it went (`M`); else it is written in the column's look (0.25 is 25% where every cell with a look was a per cent); else as it is.
//                        No standing name is changed, another sign is another name (12:00 is no 50%), and what one workbook itself holds as 7 beside $7.00 stays two. `how`: "list" or "book", another file's rows come in; "again", the same
//                        sheet is read once more, whose form alone may be another; "typed", so of a column of plain figures, where an amount written anew in all its cells is called so; left out, the first names of a new source (an amount with its sign only: the spelling that came first)
//   kept(stood, now, M, L, bare)  what a column keeps of its names beside its way (`face`, under "~" and its key) -> { s: the sign of its look, d: its decimals, th: 0 without thousands, x: [names that went, where the look would write
//                        them otherwise] }, or null: `stood` its names before, `now` those that stand, `M` what it kept, `L` its look as `look` says it. So nothing somebody holds by a name is lost while a file does not bring it.
//                        `now` null: another table of its sheet is counted, so each of its amounts is remembered as it was called
//                        `bare`: the column's look is the plain figure itself. At most `MOST` names, the newest that went: one forgotten comes back in the look, or as its file writes it
//   look(names, d, th)   the one look of names with a sign -> { s, d, th }, null where they have two, or none; `d`, `th` the decimals and the thousands its cells' format says, else as the names are written
//   sorter(names, on)    how the names of a column named so (`on`) stand in order: amounts by their figure ("5%" before "10%", "$9.00" before "$10.50") and words after them; else null: as ever
//                        `on` may be a column's own order, its names in a list (step FL2, D36: `by`): they stand as that list says, the others after them by name, an empty one last
//   by(dim)              what `sorter` asks of a column: the order of one's own it has (`mine`), else whether it is named as its sheet shows (`sheet`)
//   several(names, sep, ons)  the same for names of several groupings together, joined by `sep`: the first grouping's own order, then the next one's; `ons` what `by` says of each. null where none has an order of its own: as ever
//   places(hand, names)  Map(name -> its place) of the names there are, by such an order
//   meet(names, nm, a, b)    two sources that meet by a name (a join, one filter over several): the places in a column's `names` of `nm`, a name of another; `a`, `b` whether the two are named so. As drawn, by the figure where
//                        one of the two is (a new source's 25% and an older one's 0.25), else by the name
//   handed(p, io)            what a tile hands to a downloaded page under a member's name, cut to the names it can show there (step VF2): one list for the app's writer and a copy made in the page. `io`: { can(name): can the
//                        tile show it, has(column's key, name): do the page's rows hold it, for its filters; true for a column that has no members (a day, a figure) }. Its notes (of one it cannot show a note without name or words stays, so that the count of hidden ones is true),
//                        its members' colours, those put away, the order pressed on a member's column, the names its filters ask for (a filter by one or two says them itself, as the tile says the member it went down to; of more only their
//                        number is said), those left out, a pivot's, a table's colours by value, a living block's own. A NEW VALUE KEPT UNDER A NAME IS WRITTEN HERE.  parts(pk, can)  the parts a step points at, the same
//   telling(names)       -> can(name): is it one of these, as it stands or as a note, a step or a block keeps it (one line, its first 120 or 40 letters);  marked(html) the names a drawing says on its marks
PORTAL.names = (function () {
  "use strict";
  var DIGITS = /^-?\d*\.?\d+(?:e[-+]?\d+)?$/i, MONEY = /^(-?)([^\d\s.,:%-]{1,4}) ?(\d[\d,]*(?:\.\d+)?|\.\d+)$/, HOURS = /^(-?)(\d+):([0-5]\d)(?::([0-5]\d))?$/, SIGNS = null, READ = new Map();
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function known(t) { if (!SIGNS) { SIGNS = {}; var S = PORTAL.SIGNS || {}; Object.keys(S).forEach(function (k) { SIGNS[k] = 1; SIGNS[String(S[k]).trim().toUpperCase()] = 1; }); } return has(SIGNS, t.toUpperCase()); }      // money's signs by the app's one table: "A12" is no 12
  function read0(s) {
    var m; if (DIGITS.test(s)) return { v: +s, s: "" };
    if (/%$/.test(s)) return DIGITS.test(s.slice(0, -1)) ? { v: full(+s.slice(0, -1) / 100), s: "%" } : null;
    if ((m = MONEY.exec(s)) && known(m[2]) && (m[3].indexOf(",") < 0 || /^\d{1,3}(,\d{3})+(\.\d+)?$/.test(m[3]))) return { v: +(m[1] + m[3].replace(/,/g, "")), s: m[2].toUpperCase() };
    m = HOURS.exec(s); if (!m) return null; s = (m[1] ? -1 : 1) * (+m[2] * 3600 + m[3] * 60 + (+m[4] || 0)) / 86400; return { v: full(s), x: s, s: ":" };
  }
  function read(t) { t = String(t == null ? "" : t); if (t.length > 40 || !/\d/.test(t)) return null; var r = READ.get(t); if (r === undefined) { if (READ.size > 20000) READ.clear(); READ.set(t, r = read0(t)); } return r; }
  function fig(t) { var r = read(t); return r ? r.v : null; }
  function sign(t) { var r = read(t); return r ? r.s : null; }
  function full(v) { return +v.toPrecision(15); }      // a figure as the app keeps one: its fifteen digits, so 0.1 + 0.2 is 0.3
  function id(v) { var s = v * 86400, n = Math.round(s); return n && Math.abs(n) < 1e9 && Math.abs(s - n) <= 1e-14 * Math.abs(n) ? "s" + n : String(full(v)); }      // one figure, whichever way it was written: hours are parts of a day, the same where they are the same second
  function show(t, f) {
    var S = PORTAL.sources, x, w; t = String(t == null ? "" : t); if (/%$/.test(t)) return DIGITS.test(t.slice(0, -1)) ? t : null;
    if (!f || !/^(cur|dur|pct)$/.test(f.k) || !DIGITS.test(t)) return null; x = full(+t); if (f.k === "pct") return String(full(x * 100)) + "%";
    w = S && S.figWords ? S.figWords(x, f) : null; if (w && f.k === "cur" && f.th !== 0) w = w.replace(/\d+/, function (n) { return n.replace(/\B(?=(\d{3})+$)/g, ","); });
    return w && fig(w) !== null && id(fig(w)) === id(x) && sign(w) ? w : null;      // (hours finer than a second, a sign the app does not know: the figure itself says it whole)
  }
  function bare(t) { var r = read(t); return r ? r.s === ":" ? String(r.x) : String(full(r.v)) : String(t); }      // the bare figure of a name, as the reader writes one (an hour's as its file has it, every digit): what a formula reads
  function look(names, d, th) {
    var s = null, two = false, least = 9; (names || []).forEach(function (t) { var r = read(t), at; if (!r || !r.s) return; if (s === null) s = r.s; else if (s !== r.s) two = true; at = String(t).indexOf("."); least = Math.min(least, at < 0 ? 0 : String(t).length - at - 1); });
    if (s === null || two) return null; var L = { s: s }; if (s !== "%" && s !== ":") { L.d = d == null ? least : d; if (th === 0) L.th = 0; } return L;
  }
  function worn(v, L) {      // a figure in a column's look, null where it cannot be
    if (!L || !L.s) return null; if (L.s === "%") return String(full(v * 100)) + "%"; var S = PORTAL.SIGNS || {}, cur = Object.keys(S).filter(function (k) { return String(S[k]).trim().toUpperCase() === L.s; })[0] || L.s;
    return show(String(v), L.s === ":" ? { k: "dur" } : L.th === 0 ? { k: "cur", cur: cur, d: L.d, th: 0 } : { k: "cur", cur: cur, d: L.d });
  }
  var CODE = /^0\d+$/;      // "0012" is a code, never the amount 12: it takes no other name and no column's look (288:00, 1200%). Digits alone, as the reader has it (`padded`): 07:30, 05%, $05.00 and 05.5 are amounts, written with a nought in front
  var MOST = 5000;      // the names a column remembers: the newest that went
  function kept(stood, now, M, L, bare) {
    var on = {}, x = [], seen = {}, had = {}, anew = {}; M = M || {}; (stood || []).concat(M.x || []).forEach(function (t) { had["$" + t] = 1; }); L = M.s ? M : L || {};
    (now || []).forEach(function (t) { var r; on["$" + t] = 1; if (!has(had, "$" + t) && (r = read(t))) anew[id(r.v)] = 1; });      // an amount called otherwise than ever before: by hand, on its sheet; the name before it is not remembered
    (M.x || []).concat(stood || []).forEach(function (t) { var r; if (has(on, "$" + t) || has(seen, "$" + t)) return; seen["$" + t] = 1; r = read(t); if (r && now === null) x.push(t); else if (r && !has(anew, id(r.v)) && worn(r.x === undefined ? r.v : r.x, L) !== t && !(bare && !r.s && String(+t) === t)) x.push(t); });
    var o = {}; if (L.s) { o.s = L.s; if (L.d != null) o.d = L.d; if (L.th === 0) o.th = 0; } if (x.length) o.x = x.slice(-MOST); return o.s || o.x ? o : null;
  }
  function one(names, stood, how, M) {
    var is = {}, was = {}, by = {}, wasBy = {}, figs = {}, wasFig = {}, plain = {}, wasPlain = {}, own = {};
    var put = function (l, is, by, figs, plain) { (l || []).forEach(function (t) { var r = read(t), k; is["$" + t] = 1; if (!r) return; k = id(r.v); if (r.s) { if (!has(by, r.s + "|" + k)) by[r.s + "|" + k] = t; } else if (!has(plain, k)) plain[k] = t; if (!has(figs, k)) figs[k] = t; else if (figs[k] !== t) figs[k] = null; }); };
    put(stood, is, by, figs, plain); if (how && M) put(M.x, was, wasBy, wasFig, wasPlain);
    var now = {}; names.forEach(function (t) { now["$" + t] = 1; }); if (how && how !== "list") names.forEach(function (t) { var r = read(t), k; if (!r) return; k = id(r.v); own[k] = (own[k] || 0) | (r.s ? 1 : 2); });
    return names.map(function (t) {
      var r = has(is, "$" + t) || CODE.test(t) ? null : read(t), f, k, two; if (!r) return t; f = id(r.v); k = r.s + "|" + f; if (how === "again" && r.s && figs[f]) return figs[f]; if (has(was, "$" + t)) return t; if (how === "again" && figs[f]) return figs[f]; if (how === "typed" && figs[f] && !has(now, "$" + figs[f])) return t;
      two = !how || own[f] === 3;
      if (r.s) return has(by, k) ? by[k] : (by[k] = has(wasBy, k) ? wasBy[k] : !two && has(plain, f) ? plain[f] : !two && has(wasPlain, f) ? wasPlain[f] : (how && M && M.s === r.s && worn(r.x === undefined ? r.v : r.x, M)) || t);
      return two || figs[f] === null ? t : figs[f] || wasFig[f] || (wasFig[f] === null ? t : worn(r.v, M) || t); });
  }
  function by(d) { return d && (Array.isArray(d.mine) && d.mine.length ? d.mine : d.sheet) || undefined; }
  function places(hand, names) {
    var M = new Map(), C = typeof Intl === "object" && Intl.Collator ? new Intl.Collator().compare : function (a, b) { return a.localeCompare(b); }, n = 0;
    (hand || []).forEach(function (t) { t = String(t); if (!M.has(t)) M.set(t, n++); }); Array.from(new Set(names)).filter(function (t) { return !M.has(t); }).sort(C).forEach(function (t) { M.set(t, n++); }); return M;
  }
  function sorter(names, on) {
    if (Array.isArray(on)) {
      var M = places(on, (names || []).map(String)), last = function (t) { return t === "\uffff" ? Infinity : PORTAL.filters && PORTAL.filters.bare(t) === "" ? 1e12 : M.has(t) ? M.get(t) : 1e11; };
      return function (a, b) { var x = last(String(a)), y = last(String(b)); return x === y ? 0 : x < y ? -1 : 1; };
    }
    if (!on || !(names || []).some(function (t) { return !!sign(t); })) return null;
    return function (a, b) { var x = fig(a), y = fig(b); if (x === null || y === null) return x === null ? (y === null ? String(a).localeCompare(String(b)) : 1) : -1; return x - y || String(a).localeCompare(String(b)); };
  }
  function several(names, sep, ons) {
    if (!ons.some(Array.isArray)) return null; var P = new Map(), part = function (t) { var x = P.get(t); if (!x) P.set(t, x = String(t).split(sep)); return x; }, S = ons.map(function (on, j) { return sorter(names.map(function (t) { return part(t)[j]; }), on); });
    return function (a, b) { var x = part(a), y = part(b), j, c = 0; for (j = 0; j < ons.length && !c; j++) c = S[j] ? S[j](x[j], y[j]) : String(x[j]).localeCompare(String(y[j])); return c; };
  }
  // members in the order of their names: `keys`, `nm(key)` the name of each, `on` as for `sorter`, or what makes the comparing of such names (`several`); what is held together ("~") last. One rule for a chart and its downloaded page (step VF2, F659)
  function ordered(keys, nm, on) {
    var N = {}, l = keys.filter(function (k) { return k !== "~"; }), byN; l.forEach(function (k) { N[k] = nm(k); }); byN = typeof on === "function" ? on(l.map(function (k) { return N[k]; })) : sorter(l.map(function (k) { return N[k]; }), on);
    l.sort(function (a, b) { return byN ? byN(N[a], N[b]) : N[a].localeCompare(N[b]); }); return l.length < keys.length ? l.concat("~") : l;
  }
  var FOUND = typeof WeakMap === "function" ? new WeakMap() : null;
  function key(t, on) { var r = read(t); return r && (r.s ? on : String(+t) === t) ? "#" + id(r.v) : "=" + t; }      // what a name says to another source: in a column named as its sheet shows, the figure; a plain figure as the reader writes one, itself
  function meet(names, nm, a, b) {
    if (!Array.isArray(names)) return []; nm = String(nm); a = a === 1; b = b === 1; if (!a && !b) { var i = names.indexOf(nm); return i < 0 ? [] : [i]; }
    var F = FOUND && FOUND.get(names); if (!F || F.n !== names.length || F.a !== a) { F = { n: names.length, a: a, by: new Map() }; names.forEach(function (t, j) { t = String(t); [key(t, a), "=" + t].forEach(function (k, x, l) { if (x && k === l[0]) return; if (F.by.has(k)) F.by.get(k).push(j); else F.by.set(k, [j]); }); }); if (FOUND) FOUND.set(names, F); }
    var l = F.by.get(key(nm, b)) || [], m = F.by.get("=" + nm) || []; return m.length && l.indexOf(m[0]) < 0 ? l.concat(m).sort(function (x, y) { return x - y; }) : l;
  }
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
  return { fig: fig, sign: sign, show: show, bare: bare, look: look, kept: kept, one: one, by: by, places: places, sorter: sorter, several: several, ordered: ordered, meet: meet, handed: handed, mined: mined, parts: parts, telling: telling, marked: marked };
})();
