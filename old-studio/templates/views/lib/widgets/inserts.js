/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: inserts
*/
// What a document's insert bar holds and the chart a column makes (plan step U2; the owner's observations 92 and 94: "the slide's own
// bar" on a dashboard; the row "One of its columns" of Add a chart is gone since step AC1; rules first, observation 108). Nothing here names a screen or touches a
// page: values in, values out, so the editing screen's bar, the New screen's picker and a dashboard built from a file all
// ask the same rules.
//
//   bar(kind)               the insert bar of a kind of document ("slide", "theme", "end": a presentation's own cover or closing, "dash":
//                           a dashboard), its chips in order: [{ k, word, soon?, seeds?, folds?, kinds? }] (a slide's Controller chip, plan step L1:
//                           a slide's bar alone, never a theme's page, a cover, a closing or a dashboard; it opens the Controllers window, plan step SG1) (the last chip is Ask Madav, "Soon";
//                           a dashboard's Steps adds its strip since plan step U6);
//                           Text's `seeds` [{ k, word, part }] (`part`: what a dashboard's engine makes of it); a dashboard's Chart says
//                           what it folds in (`folds`: the Add row's Figure is its Big figure form) and its Text the Link
//   rail(kind, sw)          every place of that rail in the one order, a tool that is off or not built there an empty place:
//                           [{ k, id, word, on }] (plan step OL0; `bar` is its chips that are on)
//   column(col, o)          one column of a data set as the chart it makes, by the fixed rules of a dashboard built from a file:
//                           col { k, label, kind: "m" | "month" | "dim", n (its distinct values), ratio } and o { m0, m0label, months }
//                           -> { form, m, dims, top?, chg?, size, title } or null (a column that makes no chart by itself)
//   columns(cols, o)        every column, in its order: [{ k, label, kind, d }] (`d` as column gives, or null)
//   late(n, rows)           a grouping of `n` different values on `rows` rows has a value of its own on more than half of them (a number, an
//                           ID): a chart made by itself never groups by it first (kpihost.js, documents.js `pgOpens`)
//   first(dims, rows)       the key of the first grouping [{ k, n }] a small chart groups by itself: more than one value, not `late`, and
//                           no more than one chart shows (60), or "" (step FX29, decision 5910: a home tile's small bars)
//   low(t)                  a name inside a sentence: lower case unless it carries capitals of its own (an acronym, a name)
//   picks                   the Charts step of Bring your figures (plan step U10; the owner's observation 93, chosen "Yes, pick from the
//                           proposals"): the proposals (kpiHost.auto or fill, which ask `column`) and the gallery (`columns`) in, the list
//                           ticked, added to and reordered out, each a new value:
//     .start(items)         the proposals [{ id, name, kpi }] -> the list [{ id, name, kpi, on: true }]
//     .gallery(cols, o, list)  each column's chart (as `column`) not yet in the list -> [{ id, name, kpi }]
//     .tick(list, id) / .add(list, item) / .move(list, from, to)   untick or tick one; add one ticked at the end (never twice);
//                           move one from a place to another (a drag)
//     .order(list, keys)    the list in the order of the keys a drag gives;  .all(list, on) every one ticked or not
//     .same(list, items)    whether the ticked ones are the proposals as they came (then nothing of the pick is kept with the dashboard)
//     .chosen(list)         the ticked ones in their order -> [{ id, name, kpi }];  .fit(kpi) -> [least width, most width, a figure?]
//                           on the twelve columns: what a dashboard made of exactly those charts lays them out by
PORTAL.inserts = (function () {
  var ASK = { k: "ask", word: "Ask Madav", soon: true };
  var SEED_W = { text: "Text", heading: "Heading", list: "List", steps: "Steps", statement: "Statement", figure: "Figure", link: "Link" };
  var WORD = { text: "Text", shape: "Shape", table: "Table", chart: "Chart", steps: "Steps", ctl: "Controller", blk: "Blocks", pic: "Picture", icon: "Icon", logo: "Logo", hand: "Hand" };
  var BLKS = ["race", "flow", "count", "wipe", "line", "map", "wheel", "funnel", "tree", "icons", "rings", "thermo", "bridge", "duel", "slope", "bell", "tug", "cross", "scale", "pyr", "bubble", "orbit", "podium", "board", "runners", "ticker", "lrace", "reorder", "waffle", "split", "cloud", "tiles", "burst", "coins", "mosaic", "seats", "stack", "stream", "road", "beat", "spiral", "cdown", "stairs", "sand", "cone", "web", "spotlit", "lights", "corners", "moons", "sent", "hit", "record", "few", "smalls", "lamps", "stars", "rate", "onein", "watch", "stock", "gap", "h2h", "band", "ice", "balloon", "photo", "medal", "slice", "puzzle", "brick", "crowd", "nest", "tring", "cal", "clock", "beads", "ridge", "arcs", "ties", "settle", "overlap", "unroll", "globe", "mfill", "swell", "film", "since", "cohort", "lever", "zoom", "morph", "story", "ticks", "queue", "burn", "cards", "relay", "bench", "spend", "drain", "even", "snow", "pace", "bucket", "basket", "reviews", "toscale", "many", "height", "petals", "weather", "sunq", "zoomtl", "vitals", "signal", "layers", "rebal", "rose", "bartab", "shapef", "tally", "abacus", "skyline", "climb", "levels", "badges", "streak", "laps", "domino", "pins", "swarm", "punch", "glow"];      // L5 adds six (plan step L5)        // the living blocks, the Blocks chip's gallery (plan step L4)
  // Which chips a kind of page holds, and in which order, is the core engine's one table (templates/register.json, `core`: a row's
  // `rail`, `tool` and `at`; plan step OL0, the owner's observations 249 to 253): a slide's, a theme page's (no Controller, no Blocks),
  // a cover's or a closing's (no table, chart or step strip) and a dashboard's (Text, Table, Chart, Blocks, Steps today) are one rail in
  // one order, and a tool that is off there (Settings > Admin Control), not built there or not held by that kind of page leaves its
  // place empty. No list of chips stands here.
  var KINDS = ["slide", "theme", "end", "dash"];
  var SEEDS = {
    slide: ["text", "heading", "list", "steps", "statement", "figure", "link"],      // a link leads to a page: slides only
    theme: ["text", "heading", "list", "steps", "statement", "figure"],
    end: ["text", "heading", "list", "steps", "statement", "figure"],
    dash: ["text", "heading", "list", "steps", "statement", "figure", "link"]      // the one text's seeds, as on a slide (plan step OL2: a dashboard's tile of words is the canvas's own text)
  };
  function kindOf(kind) { return KINDS.indexOf(kind) >= 0 ? kind : "slide"; }
  // every place of the rail in the one order: [{ k, id (its row of the table), word, on }] (`on` false: an empty place); `sw`: the
  // switches to read it by (left out: the company's, as they stand)
  function rail(kind, sw) { var C = PORTAL.core; return C ? C.rail(kindOf(kind), sw).map(function (s) { return { k: s.k, id: s.id, word: WORD[s.k] || s.k, on: s.on }; }) : []; }
  function bar(kind, sw) {
    var K = kindOf(kind);
    return rail(K, sw).filter(function (s) { return s.on; }).map(function (s) {
      var k = s.k, c = { k: k, word: s.word };
      if (k === "text") { c.seeds = SEEDS[K].map(function (s) { return { k: s, word: SEED_W[s], part: s }; }); }
      if (k === "blk") c.kinds = BLKS.slice();                         // living blocks (plan step L4): a slide's bar, and a dashboard's since plan step LD1
      if (K === "dash" && k === "chart") c.folds = ["figure"];         // the Add row's Figure is a form of a chart: Big figure
      return c;
    }).concat([{ k: ASK.k, word: ASK.word, soon: true }]);
  }
  function late(n, rows) { return n > rows / 2 && n > 8; }
  function first(dims, rows) { var d = (Array.isArray(dims) ? dims : []).filter(function (x) { return x && x.n > 1 && x.n <= 60 && !late(x.n, rows); })[0]; return d ? d.k : ""; }
  function low(t) { t = String(t == null ? "" : t); return /^.\S*[A-Z]/.test(t) || /\s\S*[A-Z]/.test(t) ? t : t.toLowerCase(); }
  function column(col, o) {
    col = col || {}; o = o || {};
    var k = String(col.k || ""), months = +o.months || 0, m0 = o.m0 || "", L = String(o.m0label || m0), n = +col.n || 0;
    if (!k) return null;
    if (col.kind === "m") return months > 1 && !col.ratio ? { form: "spark", m: k, chg: 1, dims: [], size: "w4", title: String(col.label || k) } : { form: "figure", m: k, dims: [], size: "w4", title: String(col.label || k) };
    if (!m0) return null;
    if (col.kind === "month") return { form: months > 24 ? "area" : "columns", m: m0, dims: [k], size: "w8", title: L + " by month" };
    if (col.kind === "dim") return n && n <= 6 ? { form: "ring", m: m0, dims: [k], size: "w4", title: L + " by " + low(col.label || k) } : { form: "bars", m: m0, dims: [k], top: 10, size: "w6", title: L + " by " + low(col.label || k) };
    return null;
  }
  function columns(cols, o) {
    return (Array.isArray(cols) ? cols : []).filter(function (c) { return c && c.k; }).map(function (c) { return { k: String(c.k), label: String(c.label || c.k), kind: c.kind, d: column(c, o) }; });
  }
  // ---- the Charts step's list (plan step U10): values in, values out
  function kpiOf(d) { var k = { form: String(d.form || "") }; ["m", "split", "title"].forEach(function (x) { if (d[x] != null && d[x] !== "") k[x] = String(d[x]); }); if (Array.isArray(d.dims) && d.dims.length) k.dims = d.dims.map(String); if (d.chg) k.chg = 1; if (+d.top > 0) k.top = +d.top; return k; }
  function sig(kpi) { var k = kpiOf(kpi || {}); delete k.title; return JSON.stringify([k.form, k.m || "", k.dims || [], k.split || "", k.top || 0]); }
  function item(x, on) { return { id: String(x.id), name: String(x.name || ""), kpi: kpiOf(x.kpi || {}), on: on !== false }; }
  function start(items) { var seen = {}, out = []; (Array.isArray(items) ? items : []).forEach(function (x) { if (!x || !x.kpi || !x.kpi.form) return; var s = sig(x.kpi); if (seen[s]) return; seen[s] = 1; out.push(item(x, true)); }); return out; }
  function gallery(cols, o, list) {
    var have = {}; (list || []).forEach(function (x) { have[sig(x.kpi)] = 1; });
    return columns(cols, o).filter(function (c) { return c.d && !have[sig(c.d)]; }).map(function (c) { var k = kpiOf(c.d); delete k.title; return { id: "col-" + c.k, name: c.d.title, kpi: k }; });
  }
  function tick(list, id) { return (list || []).map(function (x) { var y = item(x, x.on); if (y.id === String(id)) y.on = !y.on; return y; }); }
  function add(list, it) { var l = (list || []).map(function (x) { return item(x, x.on); }); if (!it || !it.kpi || !it.kpi.form) return l; var s = sig(it.kpi); if (l.some(function (x) { return sig(x.kpi) === s; })) return l; var y = item(it, true), n = 2; while (l.some(function (x) { return x.id === y.id; })) y.id = String(it.id) + "-" + n++; l.push(y); return l; }
  function move(list, from, to) { var l = (list || []).map(function (x) { return item(x, x.on); }); from = +from; to = +to; if (!(from >= 0 && from < l.length) || !(to >= 0 && to < l.length) || from === to) return l; var x = l.splice(from, 1)[0]; l.splice(to, 0, x); return l; }
  function order(list, keys) { var l = (list || []).map(function (x) { return item(x, x.on); }), at = {}; l.forEach(function (x) { at[x.id] = x; }); var out = []; (keys || []).forEach(function (k) { if (at[k]) { out.push(at[k]); delete at[k]; } }); l.forEach(function (x) { if (at[x.id]) out.push(x); }); return out; }
  function all(list, on) { return (list || []).map(function (x) { return item(x, !!on); }); }
  function same(list, items) { var a = chosen(list).map(function (x) { return sig(x.kpi); }), b = start(items).map(function (x) { return sig(x.kpi); }); return a.join("|") === b.join("|"); }
  function chosen(list) { return (list || []).filter(function (x) { return x && x.on; }).map(function (x) { var y = item(x, true); delete y.on; return y; }); }
  function fit(kpi) {
    var f = String((kpi || {}).form || ""), d = (kpi || {}).dims || [];
    if (f === "figure" || f === "spark") return [3, 6, 1];
    if (f === "table" || f === "pivot" || f === "heat") return [12, 12, 0];
    if (d.indexOf("month") >= 0 || kpi.split || f === "fcast") return [8, 12, 0];
    if (f === "ring" || f === "pie") return [4, 12, 0];
    return [6, 12, 0];
  }
  return { bar: bar, rail: rail, column: column, columns: columns, low: low, late: late, first: first, picks: { start: start, gallery: gallery, tick: tick, add: add, move: move, order: order, all: all, same: same, chosen: chosen, fit: fit, sig: sig } };
})();
