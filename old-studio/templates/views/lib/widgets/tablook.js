/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: tablook
uses on PORTAL figures.js: figures
*/
// How a chart's table looks (step GF1b; points B55 and B56): its Total row and its colours by value, one rule for a dashboard's table, a chart
// that is a table on a slide and a downloaded file. No rule of a table stands here: a colour by value is PORTAL.cells' own, asked of a sheet made
// of what the table shows, as a data source's sheet asks it. It is the tile's look: no figure of the data is changed by it.
//
//   clean(d)       what a table keeps: { cv: [a rule of PORTAL.cells, its column (`c`, and `f` a goal's) by the column's key], tot: "sum" | "avg" | "count" }
//   keys(cols)     the columns by keys that stay theirs when another comes or goes: [[key, words, is it a column of figures]]
//   make(cols, list, d) -> the table with its rules, { q: as PORTAL.cells reads one, sheet(): its sheet, for the panel, at: { key: column } }, or null where they are not there yet.
//                  cols: the table's own ({ key, id?: its key that stays, label, num, val(r), fig?(r): the figure as it is shown, where `val` is not }); list: its rows ("~", the rest together, is
//                  no member: it is not coloured and counts in no scale)
//   rules(s, at)   the sheet's rules back as clean keeps them
//   dress(td, L, i, key)   the cell of row i as its rule colours it, in the page's own colours
//   counts(d)      whether the members that hold a figure must be known (`had`): a rule colours them, or its Total row averages or counts them
//   whole(kind, keys, map, tot, adds, had) -> what a total row says of one map { member: figure }: the sum of the rows that show (a measure that does not add up: the whole's
//                  own figure, `tot`), or their average; "~", the rest together, is in a sum and in no average, a member without a figure (`had`) in none either
//   moved(a, d, least, signed, pct)   that change in words: from `a` by `d` (null: no figure in one of the two, a dash), with its share of `a`; one smaller than `least` is left out where the figures are not below one themselves
//   change(keys, a, b, had) -> { a, b, had, none } of the months a change is told between: a month a member has no line in is 0, as its row says; one with nothing in both has no change,
//                nor has one whose figure is blank in one of them (`none`; step HF9, point F435)
//   had(rows, key, of)  the members that hold a figure at all, { member: 1 }: one whose cells are all empty is no figure, never 0, so it wears no colour and is no goal; null without `of` (a measure that is no figure of one line)
//   count(col, list)  how many of the rows hold a figure
//   WORDS          { sum, avg, count }: what the row is called
PORTAL.tablook = (function () {
  var TOTS = { sum: 1, avg: 1, count: 1 }, WORDS = { sum: "Total", avg: "Average", count: "Count" };
  function X() { return PORTAL.cells && PORTAL.cells.rules && PORTAL.canvas && PORTAL.canvas.cvFacts ? PORTAL.cells : null; }
  function num(v) { return typeof v === "number" && isFinite(v); }
  function clean(d) {
    var o = {}, had = {}, l = []; if (d.form !== "table") return o; if (TOTS[d.tot] === 1) o.tot = d.tot;
    (Array.isArray(d.cv) ? d.cv : []).slice(0, 40).forEach(function (r) {
      if (!r || typeof r !== "object" || typeof r.c !== "string" || !r.c || r.c.length > 200 || had[r.c]) return; var x = Object.assign({}, r, { c: 0 }), C = X(), y; delete x.f; if (typeof r.f === "string" && r.f.length <= 200) x.f = 1;
      y = C ? C.rules.cvOf(x, 2) : x; if (!y) return; had[r.c] = 1; y = Object.assign({}, y, { c: r.c }); if (y.f != null) y.f = r.f; l.push(y);
    }); if (l.length) o.cv = l; return o;
  }
  function id(c) { return c.id || c.key; }
  function keys(cols) { return cols.map(function (c) { return [id(c), c.label, !!c.num]; }); }
  function fig(c, r) { var v = c.fig ? c.fig(r) : c.val(r); return num(v) ? v : null; }
  function make(cols, list, d) {
    var C = X(), at = {}, cv; if (!C) return null; cols.forEach(function (c, i) { at[id(c)] = i; });
    cv = (d.cv || []).filter(function (r) { return at[r.c] != null; }).map(function (r) { var x = Object.assign({}, r, { c: at[r.c] }); if (r.f != null) { if (at[r.f] == null) delete x.f; else x.f = at[r.f]; } return x; });
    var rows = [cols.map(function (c) { return { t: c.label }; })].concat(list.map(function (r) { return cols.map(function (c) { var v = c.num && r.k !== "~" ? fig(c, r) : null; return { t: c.num ? (v == null ? "" : String(+v.toPrecision(15))) : "" }; }); }));
    var L = { q: { pc: 1, head: 1, rows: rows, cv: cv.length ? cv : undefined }, at: at, cols: cols }; L.sheet = function () { return L.s || (L.s = C.sheet(L.q)); }; return L;
  }
  function rules(s, cols) { return (PORTAL.cells.values(s).cv || []).map(function (r) { var x = Object.assign({}, r, { c: id(cols[r.c]) }); if (r.f != null) x.f = id(cols[r.f]); return x; }); }
  var OWN = { brand: "--acc", ok: "--good", warn: "--warn", bad: "--bad" };
  function mix(c, a, k) { var v = OWN[k] ? "var(" + OWN[k] + ")" : c; return a >= 1 ? v : "color-mix(in srgb," + v + " " + Math.round(a * 1000) / 10 + "%,transparent)"; }
  function dress(td, L, i, key) {
    var C = PORTAL.canvas, P, F, K; if (!L.F) L.F = C.cvFacts(L.q, C.palette()); F = L.F[L.at[key]]; if (!F) return; K = C.cvFace(F, i + 1); if (!K.fill) K.fill = K.tint;
    // a colour of the page's own is written by its name and turns with light and dark; words on another colour are read against it as it lies on the page now
    if (K.fill && K.fill.k !== "brand") { P = C.palette(); var on = function (g) { return C.lum(C.over(K.fill.c, g, K.fill.a)) < 0.2 ? "#FFFFFF" : P.dark; }, l = on("#FFFFFF"), d = on(P.deep || "#000000"); K.ink = l === d ? l : both(l, d); }
    C.byValue(td, K, mix);
  }
  // one colour on the light face, another on the dark: the face of the place it stands in, which on a slide is the slide's and not the app's (step SW2); in a browser that cannot tell, the app's
  function both(l, d) { var t = document.documentElement.getAttribute("data-theme"); return window.CSS && CSS.supports && CSS.supports("color", "light-dark(#000,#fff)") ? "light-dark(" + l + "," + d + ")" : (t ? t === "dark" : !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches)) ? d : l; }
  function counts(d) { return !!((d.cv && d.cv.length) || d.tot === "avg" || d.tot === "count"); }
  function whole(kind, ks, map, tot, adds, had) {
    var n = 0, t = 0; if (kind === "count") return null; if (kind === "sum" && !adds) return tot;
    ks.forEach(function (k) { if (map[k] == null || (kind === "avg" && (k === "~" || (had && !had[k])))) return; n++; t += map[k]; }); return !n ? null : kind === "avg" ? t / n : t;
  }
  function change(ks, a, b, had) { var o = { a: {}, b: {}, had: {}, none: {} }; ks.forEach(function (k) { if (a[k] === null || b[k] === null) { o.none[k] = 1; return; } if (a[k] == null && b[k] == null) return; o.a[k] = a[k] || 0; o.b[k] = b[k] || 0; if (!had || had[k]) o.had[k] = 1; }); return o; }
  function seen(a, d, least) { return !!d && (Math.abs(d) >= least || Math.abs(a) < 1 || Math.abs(a + d) < 1); }      // is a change of `d` from `a` said? A small one among large figures is not, one of figures below one always is
  function moved(a, d, least, signed, pct) { return d == null ? "\u2013" : seen(a, d, least) ? signed(d) + (a ? "  " + (d >= 0 ? "\u25b2" : "\u25bc") + pct(Math.abs(d / a * 100)) : "  new") : ""; }
  function had(rows, key, of) { return PORTAL.figures.had(rows, key, of); }      // told once, by PORTAL.figures (step HF9)
  function count(c, list) { return list.filter(function (r) { return r.k !== "~" && fig(c, r) != null; }).length; }
  return { clean: clean, keys: keys, make: make, rules: rules, dress: dress, counts: counts, whole: whole, change: change, moved: moved, seen: seen, had: had, count: count, WORDS: WORDS };
})();
