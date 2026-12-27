// A PRESENTATION FILE'S CHART AS A LIVE CHART (PORTAL.deckCharts; step OP1, second part, point P8 of the deep dive; decisions 5980 to 5984): the pure rule between
// what the one reading of the file gives of a chart (`as.fig`, templates/deckread.js: its kind, its figures, its colours) and a chart of the app: the table its figures
// are kept as, and the chart drawn from that table. Values in, values out: no page, no element, nothing kept. tools/check-opendeck.mjs checks it.
//   plan(fig)      -> { rows: the table, its headings first, kinds: { a heading: what the column is }, near: [the keys of PORTAL.deckRead.LEFT that say where the app
//                     draws it another way], form, of (which column is what, by its place), ... } or null where nothing of it can be drawn
//   why(fig)       -> why nothing of it is drawn: "none", "long", or "" where it is
//   kpi(plan, d)   -> the chart's description over `d`, the record the app's one reader made of the table: its columns named by the record's own keys
//   whole(plan, d) -> whether the record holds the table as it was handed over: every row, every name, every figure. One that does not is never drawn: a wrong figure is worse than none
// Every chart stands "As in the data" (`sort: "data"`): its members in the file's order. Several rows of figures of one kind stand in a long table (a name, its row,
// its figure), so that they can be stacked; several kinds in one chart, points and prices in a wide one, a column each.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = G.PORTAL = G.PORTAL || {}, MOST = 4, DOTS = 300;      // MOST: the rows of figures a chart of several kinds holds; DOTS: the points a chart of points draws
  // what a form lets its figures be: solid, each member in a colour of its own; mode, stacked or beside each other; avg, a figure that is averaged
  var TAKES = { columns: { solid: 1, mode: 1 }, bars: { solid: 1, mode: 1 }, area: { mode: 1 }, line: { avg: 1 }, radar: { avg: 1 } };
  function n(v) { return v === "" || v == null || !isFinite(+v) ? null : +v; }
  // names that are days, each in a month of its own and one after the other, are months: the app's own axis of time
  function months(l) { return l.length > 1 && l.every(function (v, i) { return /^\d{4}-\d\d-\d\d$/.test(v) && (!i || v.slice(0, 7) > l[i - 1].slice(0, 7)); }); }
  function percent(name) { return /%/.test(name) ? name : name.slice(0, 54).trim() + " (%)"; }      // so many per cent: its heading says so, as a table's does
  // why a chart of the file is not drawn at all: "none", no figures in the file; "long", a figure of sixteen digits or more, which the app's reader keeps as words
  // (templates/ingest.js: so long a run of digits is an account or a serial number); "" where it is drawn. Known before the presentation opens, so said there
  function why(fig) {
    if (!fig || !Array.isArray(fig.rows) || fig.rows.length < 2 || !Array.isArray(fig.sers) || !fig.sers.length) return "none";
    var a = fig.kind === "sun" || fig.kind === "whisker" ? -1 : 1; return fig.rows.slice(1).some(function (r) { return r.slice(a).some(function (v) { return /^[-+]?(\d{16,}|[\d.]+e[-+]?\d+)$/i.test(String(v == null ? "" : v)); }); }) ? "long" : "";
  }
  function plan(fig) {
    if (why(fig)) return null;
    var R = fig.rows, S = fig.sers, body = R.slice(1), head = R[0], near = [], many = S.length > 1, tints = fig.tints || {}, tinted = Object.keys(tints), kind = fig.kind;
    var o = { title: fig.title || "", leg: fig.leg === "" ? "off" : fig.leg === "t" ? "a" : "", lab: fig.lab ? "" : "off", grid: fig.grid ? 1 : 0, kinds: {}, near: near, colors: {}, sort: "data" }; if (fig.solid) o.look = "3d";
    head = head.map(function (h, i) { return i && String(h).toLowerCase() === String(head[0]).toLowerCase() ? h + " (2)" : h; });      // a row of figures named as the names are
    function wide(form, of) { o.form = form; o.of = of || {}; o.rows = [head].concat(body).map(function (r) { return r.map(String); }); head.forEach(function (h, i) { o.kinds[h] = i ? "sum" : "word"; }); }
    function first(rows) { if (!tinted.length && months(rows.map(function (r) { return r[0]; }))) o.kinds[o.rows[0][0]] = "month"; }
    // the headings said in per cent where their figures are; averaged where the form lets a figure be one, so that the sign stands on the chart too
    function signed(cols, avg) { cols.forEach(function (i) { var h = o.rows[0][i], t = percent(h); if (h !== t) { o.rows[0] = o.rows[0].slice(); o.rows[0][i] = t; o.kinds[t] = o.kinds[h]; delete o.kinds[h]; } if (avg) o.kinds[t] = "avg"; }); }
    var low = body.some(function (r) { return r.slice(1).some(function (v) { return n(v) !== null && +v < 0; }); });

    if (fig.ax && kind !== "scatter" && kind !== "bubble") { near.push("axis"); if (fig.ax.x) head = [fig.ax.x].concat(head.slice(1)); }
    if (kind === "scatter" || kind === "bubble") {                     // a point a row: how far across, how far up, its size
      head = [head[0], (fig.ax || {}).x || "X", (fig.ax || {}).y || "Y"].concat(head.slice(3)); if (head[2].toLowerCase() === head[1].toLowerCase()) head[2] += " (2)"; wide(kind, { m: 2, m2: 1, mz: head.length > 3 ? 3 : 0 }); if (many) near.push("dots"); if (fig.joined) near.push("joined"); if (body.length > DOTS) near.push("points"); o.acc = S[0].c; return o;
    }
    if (kind === "line" && fig.near === "stock" && (S.length === 3 || S.length === 4)) {      // prices: the highest, the lowest, the closing one, the opening one before them where there are four
      var a = S.length - 3; wide("stock", { m: a + 3, h: a + 1, l: a + 2, o: a ? 1 : 0 }); o.sort = "value"; first(body); return o;
    }
    if (kind === "mix") {
      if (fig.turn) body.reverse(); var cols = S.filter(function (s) { return s.as === "columns" || s.as === "bars"; }), at = S.map(function (s, i) { return i; }), l0 = at.filter(function (i) { return S[i].axis !== "r"; })[0];
      if (S.length <= MOST && !low) {
        if (cols.length > 1 && fig.mode !== "side") near.push("mixed");
        wide("mix", {}); if (l0 > 0) { at.splice(at.indexOf(l0), 1); at.unshift(l0); }      // the first stands on the left scale
        var as = function (s) { return s.as === "columns" || s.as === "bars" ? "columns" : s.as === "area" ? "area" : "line"; };
        o.of = { m: at[0] + 1 }; o.as0 = as(S[at[0]]); o.more = at.slice(1).map(function (i) { return { at: i + 1, as: as(S[i]), axis: S[i].axis === "r" && l0 !== undefined ? "r" : "l" }; });
        o.wear = S.map(function (s, i) { return [i + 1, s.c]; }); first(body); S.forEach(function (s, i) { if (s.pct) signed([i + 1], true); }); return o;
      }
      near.push("kinds"); kind = "columns"; fig = Object.assign({}, fig, { mode: "side", near: "", turn: 0 });
    }
    if (kind === "pie" || kind === "ring") {                           // the format draws a pie's first row alone; of a ring's rows the app draws the first
      if (many && kind === "ring") near.push("rings");
      wide(fig.near === "pies" ? "pie2" : kind, { m: 1 }); if (o.form === "pie2") { near.push("pies"); o.p2 = fig.two || null; } tinted.forEach(function (k) { o.colors[k] = tints[k]; }); return o;
    }
    if (kind === "treemap" || kind === "funnel" || kind === "waterfall" || kind === "pareto") {
      if (kind === "waterfall") near.push("sums"); if (kind === "waterfall" && (fig.sums || []).length) { var out = {}; fig.sums.forEach(function (i) { out[i] = 1; }); body = body.filter(function (r, i) { return !out[i]; }); if (!body.length) return null; }      // a sum so far is worked out by the app, never one more step
      if (kind === "funnel" && body.some(function (r, i) { return i && n(r[1]) > n(body[i - 1][1]); })) near.push("funnel");
      wide(kind, { m: 1 }); o.acc = S[0].c; return o;
    }
    if (kind === "sun") {
      if (head.length > 2) { wide("sun", { m: 2, d2: 1 }); o.kinds[head[1]] = "word"; return o; }
      wide("pie", { m: 1 }); return o;
    }
    if (kind === "whisker") {                                          // the figures of a group stand under its name, a row each: they are told apart by a number
      var had = {}, met = []; body.forEach(function (r) { if (met.indexOf(r[0]) < 0) met.push(r[0]); }); met.sort(function (a, b) { var x = String(a).split(" \u00b7 ")[0], y = String(b).split(" \u00b7 ")[0], f = function (t) { return body.findIndex(function (r) { return String(r[0]).split(" \u00b7 ")[0] === t; }); }; return f(x) - f(y); });      // the boxes of one name beside each other, as the file has them
      body = [].concat.apply([], met.map(function (g) { return body.filter(function (r) { return r[0] === g; }); })).map(function (r) { var g = r.length > 1 ? r[0] : ""; had[g] = (had[g] || 0) + 1; return [g, String(had[g]), r[r.length - 1]]; }); head = [head[0], "Number", head[head.length - 1]];
      wide("whisker", { m: 2, d2: 1 }); o.kinds[head[1]] = "word"; o.acc = S[0].c; return o;
    }
    if (kind === "hist") { wide("hist", { m: 1 }); body.forEach(function (r, i) { o.rows[i + 1][0] = String(i + 1); }); o.acc = S[0].c; return o; }
    if (kind === "map") { var set = P.borders ? P.borders() : null, land = function (r) { return set ? set.find(r[0]) >= 0 : !!(P.atlas && P.atlas.at(r[0])); }, on = body.filter(land).length, lands = on * 2 > body.length; if (!lands || on < body.length) near.push(lands ? "lands" : "map"); wide(lands ? "fmap" : "bars", { m: 1 }); o.acc = S[0].c; return o; }      // names the app knows as countries: the filled map; one among them that is none is said before opening, and stands in the line under the map

    var form = { columns: 1, bars: 1, line: 1, area: 1, radar: 1 }[kind] ? kind : "columns", mode = fig.mode === "full" || fig.mode === "side" ? fig.mode : "";
    if (fig.near && fig.near !== "pies" && fig.near !== "rings") near.push(fig.near);
    if (kind === "area" && fig.near === "areas") form = "line";        // areas one behind the other are no parts of a whole: lines say each one's own figure
    if (kind === "radar" && (body.length < 3 || body.length > 25)) { near.push("radar"); form = "line"; }
    if (form === "bars" && mode === "side" && many) { form = "columns"; near.push("beside"); } else if (fig.turn) body.reverse();      // as it is seen: from the top down, from left to right
    if (!many) {
      var worn = tinted.map(function (k) { return tints[k]; }).filter(function (c, i, l) { return l.indexOf(c) === i; }), solid = TAKES[form].solid;
      if (solid && worn.length) {                                      // its members in colours of their own: each a part by itself, so that every one can wear its own
        if (String(head[1]).toLowerCase() === "colour of") head[1] += " (2)"; o.rows = [[head[0], "Colour of", head[1]]].concat(body.map(function (r) { return [String(r[0]), String(r[0]), String(r[1])]; })); o.kinds[head[0]] = "word"; o.kinds["Colour of"] = "word"; o.kinds[head[1]] = "sum";
        o.form = form; o.of = { m: 2, split: 1 }; o.leg = "off"; body.forEach(function (r) { o.colors[r[0]] = tints[r[0]] || S[0].c; }); if (S[0].pct) signed([2]); return o;
      }
      wide(form, { m: 1 }); o.acc = S[0].c; first(body); if (S[0].pct) signed([1], true); return o;
    }
    if (S.length > 25) near.push("series");
    var said = ((fig.ax || {}).y || "Value"), H2 = "Series"; if (String(head[0]).toLowerCase() === "series") H2 = "Row of figures"; if (said.toLowerCase() === String(head[0]).toLowerCase() || said.toLowerCase() === H2.toLowerCase()) said += " (2)";
    o.rows = [[head[0], H2, said]]; body.forEach(function (r) { S.forEach(function (s, i) { o.rows.push([String(r[0]), s.name, String(r[i + 1])]); }); });
    o.kinds[head[0]] = "word"; o.kinds[H2] = "word"; o.kinds[said] = "sum"; first(body); o.form = form; o.of = { m: 2, split: 1 }; if (TAKES[form].mode) o.mode = mode;
    S.forEach(function (s) { o.colors[s.name] = s.c; }); if (S.every(function (s) { return s.pct; })) signed([2], TAKES[form].avg); return o;
  }
  function kpi(p, d) {
    var K = function (i) { return d.cols[i]; }, f = p.of, k = { form: p.form, m: K(f.m), dims: [K(0)], sort: p.sort, title: p.title };
    if (f.d2) k.dims.push(K(f.d2)); if (f.split) k.split = K(f.split); if (f.m2) k.m2 = K(f.m2); if (f.mz) k.mz = K(f.mz); if (f.h) k.hlo = { h: K(f.h), l: K(f.l), o: f.o ? K(f.o) : "" };
    if (p.more) { k.as0 = p.as0; k.more = p.more.map(function (L) { return { m: K(L.at), as: L.as, axis: L.axis }; }); }
    ["mode", "leg", "lab", "p2", "look"].forEach(function (x) { if (p[x]) k[x] = p[x]; }); if (p.grid) k.grid = true;
    var c = {}; Object.keys(p.colors).forEach(function (x) { c[x] = p.colors[x]; }); (p.wear || []).forEach(function (w) { c[d.labels[K(w[0])]] = w[1]; }); if (Object.keys(c).length) k.colors = c; return k;
  }
  function said(t) { return t === "Not given\u200b" ? "Not given" : t; }      // (those words of the file carry a mark once read: PORTAL.filters.TYPED, step FL1b)
  function whole(p, d) {
    if (!shaped(p, d)) return false; var K = d.cols.map(function (k, i) { return p.kinds[p.rows[0][i]]; });
    return p.rows.slice(1).every(function (r, y) {
      return K.every(function (w, i) { var a = d.rows[y][i], b = n(r[i]); if (w === "word") return said(d.dims[d.cols[i]][a]) === String(r[i]).replace(/\s+/g, " ").trim().slice(0, 120); return w === "month" ? a === r[i].slice(0, 7) : b === null ? a === null : typeof a === "number" && Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)); });
    });
  }
  function shaped(p, d) { return !!d && Array.isArray(d.rows) && d.rows.length === p.rows.length - 1 && Array.isArray(d.cols) && d.cols.length === p.rows[0].length && d.cols.every(function (k, i) { var w = p.kinds[p.rows[0][i]]; return w === "sum" || w === "avg" ? d.sums.indexOf(k) >= 0 : w === "month" ? k === "month" : !!d.dims[k]; }); }
  P.deckCharts = { plan: plan, why: why, kpi: kpi, whole: whole };
})();
