/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: adds, AIM, AS, base, C, CALC, CALC1, calcsFor, ctlCt, ctlFollow, ctlKey, ctlLive, ctlLiveOf, ctlPage, ctlPins, ctlThing, ctlTiles, ctlView,
  CTRY, CUR, D, DF, DFS, DIM, DIMS, dressed, DRILLF, eff, env, FORMS, h, has, HT, HTF, inner, insights, KEY, KINDS, leversOf, LIVE, M0, MAX, MEAS, MI,
  MODEF, MODES, MONTHS, MULTIF, NDIM, NDIMP, NFS, NMORE, NMOREP, NMULTI, NODIM, num, ONCE, ONE, OPS, PAL, PCT, REST, root, ROWS, SAYF, SAYS, SEP,
  signed, signedOf, size, SIZES, SOLID, SPARK, SPCT, SVG, TALL, TOPF, TOPS, TRENDF, TRENDS, TWO, twoOf, UNIT, view, whatBar, WHATS, whatWhy, WS, X, XA
offers on PORTAL: atlas, borders, farCopy, farField, farNode, farNode.dots, farNode.head, farNode.stick, farTile, farWake, figuresWin, land, overRoot
uses lines.js: cube, low, monthly, text1
uses times.js: calcWord, timely
uses ways.js: ways
uses kpi.js: layout, tabNow, tabsOf
uses heads.js: coreOk
uses reading.js: litCan
uses on PORTAL chead.js: chead
uses on PORTAL figures.js: figures
uses on PORTAL goal.js: goal
uses on PORTAL headdraw.js: headDraw
uses on PORTAL plot.js: plot
uses on PORTAL order.js: order
uses on PORTAL beside.js: beside
uses on PORTAL fillmap.js: fillMap
uses on PORTAL window.js: fxFile
uses on PORTAL dctl.js: dctl
uses on PORTAL dmove.js: dmove
set by pivots.js: DF. Why: lends its own way of writing months while it names a file's months, and gives the old one back. Taken apart: the way of
  writing is handed to `text` as a value.
set by kpi.js: DF. Why: at the start of each drawing it is the chart's own way of writing months, at the end empty again. Taken apart: the drawing
  hands it on, or one function sets it and gives it back.
*/
// The KPIs of a page as a list its reader can change (the owner: "the user can add any number of more KPIs or remove KPIs
// from a page... super flexible, super dynamic"). A page hands over its standard KPIs; a reader may remove any of them, move
// them, change their width, and add KPIs of their own: any measure, by up to five dimensions, in any form (big figure,
// columns, bars, line, area, pie, ring, tree map, table), with filters of its own on top of the page's filters.
//
//   X.board([{ id: "cb-trend", name: "Charged back per month", draw: function () { return X.trend(...); } }, ...])
//
// The standard list is whatever the code holds, so a change pushed to it reaches everyone. A reader's own arrangement is
// kept in their browser, per page: what they removed stays removed, what they added stays, and a standard KPI that is new
// since their last visit is added to their page. A KPI is a description, never code: { form, m, dims, split, f, n, sort, size,
// title }. Nothing here decides anything: the same description always draws the same KPI.
//
// Every mark of a KPI filters the whole page, like every other click on the page (X.only, the Month filter).
// Where a country stands on the map (observation 114: "a country column should be enough"): one fixed table, by a country's
// name or its two- or three-letter code, read by the map (lib/widgets.js, world) and by the rule that finds the column of
// countries in any file (kpiHost.described). A name it does not hold is no country of the map: it is said, never guessed.
PORTAL.atlas = (function () {
  var PLACE = { "afghanistan": [66, 34], "algeria": [3, 28], "argentina": [-64, -34], "australia": [134, -25], "austria": [14.5, 47.5], "bahrain": [50.5, 26], "bangladesh": [90, 24], "belgium": [4.5, 50.6], "brazil": [-52, -10],
    "bulgaria": [25, 42.7], "canada": [-106, 56], "chile": [-71, -33], "china": [104, 35], "colombia": [-73, 4], "costa rica": [-84, 10], "croatia": [16, 45.5], "czech republic": [15.5, 49.8], "czechia": [15.5, 49.8], "denmark": [10, 56],
    "egypt": [30, 27], "finland": [26, 63], "france": [2.5, 46.5], "germany": [10.4, 51], "greece": [22, 39], "hong kong": [114.2, 22.3], "hungary": [19.5, 47.2], "india": [79, 22], "indonesia": [114, -2], "ireland": [-8, 53.2],
    "israel": [35, 31.5], "italy": [12.5, 42.8], "japan": [138, 36.5], "kazakhstan": [67, 48], "kenya": [38, 0.5], "malaysia": [102, 4], "mexico": [-102, 23.5], "morocco": [-6, 32], "netherlands": [5.5, 52.2], "new zealand": [172, -42],
    "nigeria": [8, 9.5], "norway": [9, 61], "pakistan": [70, 30], "peru": [-75, -10], "philippines": [122, 12.5], "poland": [19.4, 52], "portugal": [-8, 39.6], "qatar": [51.2, 25.3], "romania": [25, 46], "russia": [90, 60],
    "saudi arabia": [45, 24], "serbia": [21, 44], "singapore": [103.8, 1.35], "slovakia": [19.5, 48.7], "south africa": [24, -29], "south korea": [127.8, 36.3], "korea": [127.8, 36.3], "spain": [-3.7, 40.2], "sri lanka": [80.7, 7.8],
    "sweden": [15, 62], "switzerland": [8.2, 46.8], "taiwan": [121, 23.7], "thailand": [101, 15.5], "tunisia": [9.5, 34], "turkey": [35, 39], "ukraine": [31.5, 49], "united arab emirates": [54, 24], "uae": [54, 24],
    "united kingdom": [-2, 54], "uk": [-2, 54], "great britain": [-2, 54], "united states": [-98, 39.5], "united states of america": [-98, 39.5], "usa": [-98, 39.5], "us": [-98, 39.5], "vietnam": [106, 16], "viet nam": [106, 16] };
  var CODES = { "afghanistan": "AF AFG", "algeria": "DZ DZA", "argentina": "AR ARG", "australia": "AU AUS", "austria": "AT AUT", "bahrain": "BH BHR", "bangladesh": "BD BGD", "belgium": "BE BEL", "brazil": "BR BRA", "bulgaria": "BG BGR", "canada": "CA CAN", "chile": "CL CHL", "china": "CN CHN", "colombia": "CO COL", "costa rica": "CR CRI", "croatia": "HR HRV", "czechia": "CZ CZE", "denmark": "DK DNK", "egypt": "EG EGY", "finland": "FI FIN", "france": "FR FRA", "germany": "DE DEU", "greece": "GR GRC", "hong kong": "HK HKG", "hungary": "HU HUN", "india": "IN IND", "indonesia": "ID IDN", "ireland": "IE IRL", "israel": "IL ISR", "italy": "IT ITA", "japan": "JP JPN", "kazakhstan": "KZ KAZ", "kenya": "KE KEN", "malaysia": "MY MYS", "mexico": "MX MEX", "morocco": "MA MAR", "netherlands": "NL NLD", "new zealand": "NZ NZL", "nigeria": "NG NGA", "norway": "NO NOR", "pakistan": "PK PAK", "peru": "PE PER", "philippines": "PH PHL", "poland": "PL POL", "portugal": "PT PRT", "qatar": "QA QAT", "romania": "RO ROU", "russia": "RU RUS", "saudi arabia": "SA SAU", "serbia": "RS SRB", "singapore": "SG SGP", "slovakia": "SK SVK", "south africa": "ZA ZAF", "south korea": "KR KOR", "spain": "ES ESP", "sri lanka": "LK LKA", "sweden": "SE SWE", "switzerland": "CH CHE", "taiwan": "TW TWN", "thailand": "TH THA", "tunisia": "TN TUN", "turkey": "TR TUR", "ukraine": "UA UKR", "united arab emirates": "AE ARE", "united kingdom": "GB GBR", "united states": "US USA", "vietnam": "VN VNM" };
  Object.keys(CODES).forEach(function (n) { CODES[n].split(" ").forEach(function (c) { if (!PLACE[c.toLowerCase()]) PLACE[c.toLowerCase()] = PLACE[n]; }); });
  function key(name) { return String(name == null ? "" : name).toLowerCase().replace(/[._]/g, " ").replace(/\s+/g, " ").trim(); }
  var WORD = /(^|[^a-z])(countr(y|ies)|nation|pays|pa[i\u00ed]s|paese)([^a-z]|$)/i;
  return {
    at: function (name) { return PLACE[key(name)] || null; },
    // the column of countries among a file's groupings: the first whose name says so, else the first whose names are countries
    // (at least two, and nine in ten of them on the map); a column of anything else is never one. -> its key, or ""
    column: function (dims, names) {
      var by = (dims || []).filter(function (d) { return d && WORD.test(String(d.label || "")); })[0];
      if (by) return by.key;
      by = (dims || []).filter(function (d) {
        var list = (names(d.key) || []).filter(function (v) { return key(v) !== ""; }); if (list.length < 2) return false;
        var on = list.filter(function (v) { return !!PLACE[key(v)]; }).length; return on >= 2 && on >= list.length * 0.9;
      })[0];
      return by ? by.key : "";
    }
  };
})();
// A KPI's description as a panel of the small viewer of a downloaded file (templates/viewer.js), drawn there in its own form
// (the owner chose "chosen form in HTML files", then "the rest of the chart types in downloaded files"). One rule for every page,
// so Chargeback, Projects, People and every block of the engine send the same panels:
//   d: a KPI's description ({ form, m, m2, mz, dims, split, n, target, limit, more, as0, cmp, pas, cf, note, title, per, op, calc })
//   o: { m(key): the file's measure for a measure of the page, "" where the file cannot count it; dim(key): true where the file
//        holds that grouping; months: true where it holds months; label(measure); size; title; land(): the map's land; country: the
//        grouping of countries where it is not keyed "country" (a page from a file) }
// -> a panel, or null where the file cannot count it (a calculation, a ratio, a measure the file does not carry).
PORTAL.filePanel = function (d, o) {
  var f = d.form, size = o.size, title = o.title || "", isT = function (k) { return !!PORTAL.periods.part(k); }, ok = function (k) { var t = PORTAL.periods.part(k); k = t ? t.k : k; return k === "month" ? !!o.months : !!o.dim(k); };      // (a date by its week, quarter ...: `d` as it is drawn, "month:q"; step CP1b)
  if (f === "text") {      // a tile of the one text or picture (plan step OL2): its thing as plain values (PORTAL.fxFile); any other tile of words: its title and its note
    var fxf = PORTAL.fxFile ? PORTAL.fxFile(d) : null; if (d.kind && !fxf) return null;      // a controller, a table, a chart linked to one: as the app draws them (step FX12)
    var tp = { kind: "kpi", form: "text", size: size, title: fxf && (fxf.paras || fxf.shape) ? "" : title || d.title || "", note: d.note || "" };
    if (fxf) Object.keys(fxf).forEach(function (k) { tp[k] = fxf[k]; }); return tp; }
  if (f === "figs" || f === "lines" || f === "keys" || f === "flow") return null;      // the forms of plan step OL-5: the file's viewer draws them only as a page's own panels (its `file`), never from a description
  var m = o.m(d.m), ds = (d.dims || []).filter(ok), sp = d.split && ok(d.split) && ds.indexOf(d.split) < 0 ? d.split : "", by = ds[0], by2 = ds[1] || "";
  if (m && (d.per || d.op)) m = o.made ? o.made(d) : "";
  if (!m) return null;
  function P(x) { var p = { kind: "kpi", form: f, size: size, title: title, m: m }; Object.keys(x || {}).forEach(function (k) { if (x[k] !== undefined && x[k] !== "" && x[k] !== null) p[k] = x[k]; }); return p; }
  function more(list) { return (list || []).filter(function (L) { return L && o.m(L.m); }).slice(0, 3); }
  var aim = d.target > 0 ? { target: d.target, limit: d.limit ? 1 : undefined } : null, tiles = { kind: "tiles", size: size, tiles: [{ k: title || o.label(m), calc: "total", m: m }] }; if (f === "figure" && aim) tiles.aim = aim;
  var rank = function () { return by ? { kind: "rank", size: size, m: m, by: by, n: d.n, title: title, top: d.top || undefined } : tiles; };
  if (d.calc) {      // a calculation (step VF2, F628): counted there by the app's one rule (PORTAL.figures.derive, one); with a goal or a Total row it goes as the app draws it
    if (PORTAL.goal && PORTAL.goal.on(d) || d.multi && !ok(d.multi) || d.tot || !(d.dims || []).every(ok)) return null; if (f === "figure" || f === "gauge") return !o.months ? null : P(Object.assign({ calc: d.calc }, aim));
    if (sp || !by || !/^(columns|bars|line|area|table)$/.test(f)) return null; if (f === "table") return { kind: "breakdown", size: size, m: m, by: by, title: title, n: d.n, calc: d.calc, tb: { dims: ds, split: "", xm: [], chg: 0 } };
    return f === "bars" ? { kind: "rank", size: size, m: m, by: ds.join("\u0001"), n: d.n, title: title, calc: d.calc } : P({ by: ds.join("\u0001"), n: d.n, calc: d.calc, multi: d.multi || undefined, target: aim ? aim.target : undefined, limit: aim ? aim.limit : undefined });
  }
  if (PORTAL.goal && PORTAL.goal.on(d)) {      // a figure with its goal, small or full (step GF1): counted and drawn in the file by the app's one rule
    var G = PORTAL.goal, gk = G.kind(d), gm = gk === "col" ? o.m(d.gm) : ""; if ((gk === "col" && !gm) || (!o.months && (gk === "year" || (d.cw && d.cw !== "none") || d.chg || d.gs === "line"))) return null;
    return P({ gd: { k: gk, t: gk === "type" ? d.target : undefined, m: gm || undefined, low: G.low(d, o.label(m)) ? 1 : 0, b: d.gb, how: d.gs || "bar", cw: !o.months ? "none" : d.cw || (d.chg || d.sm ? "month" : "none"), sm: d.sm } });
  }
  if (f === "gauge" || f === "bullet") return aim ? P(aim) : tiles;
  if (f === "spark" || f === "fcast") return o.months ? P(Object.assign({ chg: f === "spark" && d.chg ? 1 : undefined }, aim)) : tiles;
  if (f === "score") return P({ target: d.target > 0 ? d.target : undefined, limit: d.limit ? 1 : undefined, more: more(d.more).map(function (L) { return { m: o.m(L.m), goal: L.goal > 0 ? L.goal : undefined, low: L.low ? 1 : undefined }; }) });
  if (f === "figure" || !by) return tiles;
  if (f === "bridge") { var b0 = ds.filter(function (k) { return k !== "month"; })[0]; if (o.months && b0 && d.list && d.cmp !== "ytd") return { kind: "compare", size: size, m: m, by: b0, title: title, n: d.n, cmp: d.cmp || undefined, two: d.two }; return o.months && b0 ? P({ by: b0, cmp: d.cmp, two: d.two }) : rank(); }
  if (f === "timeline") return o.months ? P({ by: "month" }) : rank();
  if (f === "slicer") return P({ by: by });
  if (f === "mix") return P({ by: by, n: d.n, as0: d.as0 || "columns", more: more(d.more).map(function (L) { return { m: o.m(L.m), as: L.as || "line", axis: L.axis === "l" ? "l" : "r" }; }) });
  if ((f === "combo" || f === "scatter" || f === "bubble") && o.m(d.m2) && (f !== "bubble" || o.m(d.mz))) return P({ by: by, n: d.n, m2: o.m(d.m2), mz: f === "bubble" ? o.m(d.mz) : undefined, target: f === "combo" && aim ? aim.target : undefined, limit: f === "combo" && aim ? aim.limit : undefined });
  if ((f === "whisker" || f === "sun") && by2) return P({ by: by, by2: by2 });
  if (f === "heat" || f === "pivot") {
    var cols = sp || by2; if (!cols) return rank();
    if (f === "heat" && cols === "month" && by !== "month" && !d.top) return { kind: "heat", size: size, m: m, rows: by, title: title, n: d.n || undefined };
    return P({ by: by, by2: cols, n: d.n, top: f === "heat" && d.top || undefined, pas: f === "pivot" ? d.pas : undefined, cf: f === "pivot" ? d.cf : undefined, more: f === "pivot" ? more(d.more).map(function (L) { return { m: o.m(L.m) }; }) : undefined });
  }
  if (f === "map") { return by === (o.country || "country") && PORTAL.land() ? P({ by: by, bm: d.bm }) : rank(); }      // the land itself stands once in the file (`landOf`, shell/views.js)
  if (PORTAL.beside.on(d)) { var bes = d.xm.map(o.m).filter(Boolean); return bes.length === d.xm.length ? P({ by: by, xm: bes, n: d.n, top: d.top || undefined }) : null; }      // several measures beside each other (step CP1a)
  if (f === "radar" || f === "hist") return P({ by: by, split: f === "radar" ? sp : undefined, sy: d._sy || undefined });      // a radar split by colour keeps its shapes (F12)
  if (f === "pie2") return P({ by: by, p2: d.p2 }); if (f === "fmap") return P({ by: by, fm: d.fm });
  if (f === "stock") return d.hlo && o.m(d.hlo.h) && o.m(d.hlo.l) && (!d.hlo.o || o.m(d.hlo.o)) ? P({ by: by, hlo: d.hlo, n: d.n }) : null;      // (a price that is averaged is no figure the file adds up: it goes as the app draws it)
  // a table has the tile's own columns (step FX12): a column a grouping, the members it is split by, the total, its other measures, the change
  if (f === "table") return { kind: "breakdown", size: size, m: m, by: by, title: title, n: d.n, top: d.top || undefined, tb: { dims: ds, split: sp, xm: (d.per ? [] : d.xm || []) /* (none beside a figure per another, as in the app) */.filter(function (k) { return !!o.m(k); }).map(o.m), chg: d.chg ? 1 : 0, tot: d.tot, cv: (d.cv || []).map(function (r) { function k9(k) { return k && k.slice(0, 2) === "x:" ? "x:" + o.m(k.slice(2)) : k; } var x = Object.assign({}, r, { c: k9(r.c) }); if (r.f != null) x.f = k9(r.f); return x; }) } };
  if (isT(by) && (sp ? /^(columns|bars|line|area)$/ : /^(line|area)$/).test(f)) return P({ by: by, split: sp, n: d.n, mode: d.mode || undefined, sy: d._sy || undefined, target: aim && !sp ? aim.target : undefined, limit: aim && !sp ? aim.limit : undefined });
  if (sp && (f === "columns" || f === "bars")) return P({ by: by, split: sp, n: d.n, top: d.top || undefined, mode: d.mode || undefined });      // a split chart by any grouping, the months too: stacked, to 100% or side by side, as the app draws it (steps DF1, observation 349, and CP1f)
  if (d.multi && !sp && !by2 && /^(columns|line|area)$/.test(f) && !PORTAL.beside.on(d)) return ok(d.multi) ? P({ by: by, multi: d.multi, n: d.n, target: aim ? aim.target : undefined, limit: aim ? aim.limit : undefined }) : null;      // small charts, one a member (step VF2, F627)
  if (!sp && by2 && ds.length === (d.dims || []).length && /^(columns|bars|line|area|pie|ring|treemap|funnel|pareto|waterfall)$/.test(f)) {      // several groupings and no colours: a member is one combination of them, as here (step VF2)
    var all9 = ds.join("\u0001"); return f === "line" || f === "area" ? P({ by: all9, n: d.n, top: d.top || undefined, target: aim ? aim.target : undefined, limit: aim ? aim.limit : undefined }) : { kind: "rank", size: size, m: m, by: all9, n: d.n, title: title, top: d.top || undefined, form: f === "bars" ? undefined : f };
  }
  if (by === "month" && !sp && !by2 && /^(bars|pie|ring|treemap|funnel|waterfall)$/.test(f)) return { kind: "rank", size: size, m: m, by: by, title: title, n: f === "funnel" ? d.n : undefined, form: f === "bars" ? undefined : f };      // over the months as over any grouping (step CP1f)
  if (by === "month") return { kind: "trend", size: size, m: m, split: sp || by2 || "none", title: title, chart: f === "line" || f === "area" ? f : "columns" };
  if (f === "line" || f === "area") return P({ by: by, split: sp, n: d.n, top: d.top || undefined, target: aim ? aim.target : undefined, limit: aim ? aim.limit : undefined });
  return { kind: "rank", size: size, m: m, by: by, n: d.n, title: title, top: d.top || undefined, form: !sp && /^(pie|ring|columns|treemap|funnel|pareto|waterfall)$/.test(f) ? f : undefined };
};
// What a chart wears goes with its panel (F108): its target or limit, its scale, its trend, its members' own colours, its figures and legend
// switched off, its gridlines and sides. So the page says the same once a filter is pressed in it, when it counts and draws the tile itself.
PORTAL.fileWorn = function (d, p) {
  if (/^(columns|line|area|combo)$/.test(d.form) && d.target > 0 && !d.split) { p.target = d.target; if (d.limit) p.limit = 1; }
  // in which order its members stand (PORTAL.order; step CP1b): as in the data as ever; any other than the largest first as its keys, so a filter pressed in the page keeps it
  if (d.sort === "data" && PORTAL.order.plain(d)) p.sort = "data"; else if (d.sort === "name" || d.tl || !PORTAL.order.plain(d)) { p.sort = { sort: d.sort }; ["up", "tl", "so", "sb", "hand"].forEach(function (k) { if (d[k]) p.sort[k] = d[k]; }); }
  if (PORTAL.plot.mute(d.form, d.lab)) p.lab = "off"; else if (d.lab === "off") p.lab = "bars"; ["act", "sc", "trend", "ta", "ax", "sln", "leg", "grid", "align", "nalign"].forEach(function (k) { if (d[k]) p[k] = d[k]; }); if (d.colors && Object.keys(d.colors).length) p.colors = d.colors; if (d.pc) p.pc = d.pc; if (d.tones) p.tones = d.tones;
  if (d.count) p.count = 1;
};
// Does the file's viewer draw that panel as the app draws the tile (step FX12)? Not where the tile says something of its own the viewer has
// no word for: how its figures are written, its members' own colours, small multiples, a trend line, sentences... Such a tile's panel
// carries the app's drawing too (`board.stands`): the file opens on it and counts the tile itself once its filters or its head change
PORTAL.filePlain = function (d, p) {
  var n = (d.dims || []).length, used = p.kind === "breakdown" ? 9 : p.kind === "kpi" && p.by2 ? 2 : p.kind === "trend" && p.split !== "none" && !d.split || d.drill ? 9 : 1;
  if (p.kind === "tiles") used = 9; if (p.kind === "heat") used = 2;
  // a pivot that says more than one kept before could (step PT1: its days' groups, a second field across, how a figure is worked out and shown,
  // its own filters, rows side by side): the viewer has no word for it, so the file opens on the app's drawing
  if (d.form === "pivot" && d.pv && (!PORTAL.pivot || d.pv.cut || JSON.stringify(PORTAL.pivot.clean(d.pv)) !== JSON.stringify(PORTAL.pivot.read(d)))) return false;      // (`cut`: its largest combinations, which the viewer does not count)
  if (p.kind === "trend" && d.form !== p.chart) return false;      // a waterfall, a pie or bars over the months: the viewer's own months are columns, a line or an area (step CP1f)
  return !(d.slice || d.multi || d.calc || d.op || d.per || d.bd || d.look === "3d" || d.mode || d.rank || d.sort === "name" || d.sort === "data" || d.nf || (d.dec != null && d.dec !== "") || d.uname || d.unit || d.df || (d.lit || []).length || Object.keys(d.colors || {}).length || d.pc || d.tones || d.leg || PORTAL.plot.mute(d.form, d.lab) || d.grid ||
    d.sc || d.trend || d.say || (d.list && p.kind !== "compare") || (d.sk || []).length || d.xf || d.lo || d.twice || d.count || d.hpx || d.tall || n > used || (d.more || []).length > (p.more || []).length || (d.split && p.kind === "rank") || (d.target > 0 && (p.kind === "rank" || p.kind === "trend" || p.kind === "breakdown")));
};
// The land every map is drawn on (step FX6): the engine's own block `wm-data` (engine/build/worldmap.py), read here and nowhere else by the
// map form, the living blocks, a downloaded file's writer and the Help. An island that lies across the map's edge would be drawn as a line
// from side to side: such a piece is left out. -> { land, width, height }, or null (no land in this build, or the page is still
// arriving: the block stands after the shell, so it is asked again later). A dashboard's downloaded file says its own (viewer.js).
PORTAL.land = (function () {
  var L;
  return function () {
    if (L !== undefined) return L;
    var n = document.getElementById("wm-data"), d = null; if (document.readyState === "loading" && !(n && n.nextElementSibling)) return null;
    try { d = JSON.parse(n.textContent); } catch (e) { d = null; }
    return (L = !(d && d.land && d.width > 0 && d.height > 0) ? null : { width: d.width, height: d.height,
      land: String(d.land).split(/(?=M)/).filter(function (part) { var xs = (part.match(/-?\d+(\.\d+)?(?=,)/g) || []).map(Number); return !xs.length || Math.max.apply(null, xs) - Math.min.apply(null, xs) < d.width * 0.8; }).join("") });
  };
})();
// The countries' borders a filled map is drawn from (step CP2b): the block `bo-data`, read here and nowhere else, once, when the first such map
// is drawn. -> PORTAL.fillMap's set with its width and height, or null while the block has not come (`then` is called once it has) or has none
PORTAL.borders = (function () {
  var R;
  return function (then) {
    if (R !== undefined) return R; if (PORTAL.late && PORTAL.late.due("bo-data")) { if (then) PORTAL.late.of("bo-data").then(then); return null; }
    var n = document.getElementById("bo-data"), d = null; try { d = JSON.parse(n.textContent); } catch (e) { d = null; }
    R = d && Array.isArray(d.countries) && d.countries.length ? PORTAL.fillMap.ready(d) : null; if (R) { R.width = d.width; R.height = d.height; R.raw = d; } return R;
  };
})();
// The table written as a grid, as in a spreadsheet (a chart's own figures): the
// one grid in edit mode, PORTAL.grid (templates/grid.js), by its old name (step DA2b). No cell code here: the limits and the words
// under the grid are this place's; `icon` is the drawing helper of whoever shows it (`h` is no longer read).
PORTAL.gridWith = function (h, icon, cells, tell, id) {
  return PORTAL.grid(document.createElement("div"), { mode: "edit", id: id || "wg-grid", cells: cells, max: { rows: 60, cols: 12 }, icon: icon, said: { change: tell },
    note: "The first row is the headings. Cells copied from a spreadsheet can be pasted into any cell." }).el;
};
// The one window to type figures (step EN6, observation 459, the owner's row 19): "Edit the figures" (a
// chart of figures typed before; since step AC1 no other place types any) is this window round the one grid; it gives its words and what it does.
//   o: { root (where it stands), id (the ids of its parts start so), key (its name for the session), cls, title, line, before (a node over the
//        grid), caps (words under it), cells, go: { id, words } (its button), done(cells) (its button), out(cells, changed) (a press outside; else as
//        Cancel), t(words) (the words in the language in use, where the place's root is not put into it by itself) }
//   -> { win (PORTAL.win's), say(words), busy(on) }
PORTAL.figuresWin = function (icon, o) {
  var T = o.t || function (x) { return x; }, el = function (tag, cls, kids) { var n = document.createElement(tag); if (cls) n.className = cls; [].concat(kids == null ? [] : kids).forEach(function (k) { if (k) n.appendChild(typeof k === "string" ? document.createTextNode(k) : k); }); return n; };
  var cells = o.cells, was = JSON.stringify(cells), msg = el("p", "wg-msg"), no = el("button", "btn", T("Cancel")), ok = el("button", "btn pz-go", o.go.words);
  function say(t) { msg.textContent = t || ""; }
  msg.setAttribute("role", "status"); no.type = ok.type = "button"; no.id = o.id + "-cancel"; ok.id = o.go.id;
  var grid = PORTAL.gridWith(null, icon, cells, function (c) { cells = c; say(""); }, o.id + "-grid");
  var w = PORTAL.win.open({ root: o.root, cls: "wg-box wg-pbox wg-figbox" + (o.cls ? " " + o.cls : ""), title: o.title, line: o.line, said: msg, foot: [no, ok], full: { key: o.key, id: o.id + "-full" },
    out: o.out ? function () { o.out(cells, JSON.stringify(cells) !== was); } : null,
    body: el("div", "wg-form-side", [o.before, el("div", "wg-f", [el("span", "", T("The figures: the names of the columns in the first row, then a row per line")), grid]), el("p", "wg-cap", o.caps)]) });
  no.addEventListener("click", w.close); ok.addEventListener("click", function () { o.done(cells); });
  return { win: w, say: say, busy: function (on) { ok.disabled = !!on; } };
};
// What every page of the engine shares (made once, by the first page of the engine or by a place that asks which pages there are: the
// editing screen's Chart chooser, plan step S14): the engines by their page's key, the pages' names, and what a tile keeps for the visit
PORTAL.kpiLiveOf = function () {
  return PORTAL.kpiLive || (PORTAL.kpiLive = { eng: {}, tab: {}, newtab: {}, what: {}, drill: {}, slice: {}, inbox: {}, bare: {}, pages: {} });
};
// The pages a chart's figures can come from, and a page's engine made ready without being shown (plan step S14; one rule since step N11,
// read by the slide's Add a chart and by a front page tile's "+ Add a block"): the reader's data sets, each [key, name, own]. `still`: no row
// is read for it (step AC1: a source's rows are read once it is chosen, `farReady`)
PORTAL.farPages = function (still) {
  var SH = PORTAL.shell || {}, out = [];
  if (SH.pages && SH.pages.can && SH.pages.can()) (SH.pages.apart || SH.pages.list)().forEach(function (p) { if (!(SH.pages.none && SH.pages.none(p.id))) { out.push(["page-" + p.id, String(p.title || ""), true]); if (!still && SH.pages.state && SH.pages.state(p.id) === "reading") SH.pages.load(p.id).then(function () { if (PORTAL.sheetWake) PORTAL.sheetWake("page-" + p.id); }); } });      // each one's rows are read now: it is about to be chosen from (step DA3p2b)      // an empty dashboard has no figures of its own to give (step OL-SD)
  return out;
};
PORTAL.farEng = function (k) { return PORTAL.farWake(k); };
// a source chosen whose rows are not read yet: a promise once they are in, else null
PORTAL.farReady = function (k) {
  var SP = (PORTAL.shell || {}).pages, id = /^page-([a-z0-9]{4,12})$/.exec(k || ""); if (!id || !SP || !SP.state || SP.state(id[1]) !== "reading") return null;
  return SP.load(id[1]).then(function () { if (PORTAL.sheetWake) PORTAL.sheetWake(k); });
};
// The one window that adds a chart (step AC1, observation 493) keeps two lists apart, so that a data source and the dashboard drawn from it
// under the same name are never two of one name in one list: a chart is taken from a dashboard, and made from a data source.
//   PORTAL.farDashes() -> [[key, name, own]]: farPages without the data sources that stand by themselves
//   PORTAL.farSources(mine, now) -> [{ key, name, own, line, file, here }]: every data source once, by its name; `line` its rows; `file` its file,
//                         only where two have one name. `mine`: the dashboard asked from: its own source first (`here`), under the dashboard's key, so a
//                         chart of it is the dashboard's own tile and follows its filters. `now`: the key in force, which keeps its place
PORTAL.farDashes = function () {
  var SP = (PORTAL.shell || {}).pages, S = PORTAL.sources, by = {}; if (SP && SP.list && S && S.alone) SP.list().forEach(function (p) { if (S.alone(p)) by["page-" + p.id] = 1; });
  return PORTAL.farPages(true).filter(function (p) { return !by[p[0]]; });
};
PORTAL.farSources = function (mine, now) {
  var SP = (PORTAL.shell || {}).pages, S = PORTAL.sources, at = {}, n = {};
  function rec(k) { return /^page-/.test(k || "") && SP && SP.data ? SP.data(String(k).slice(5)) : null; }
  function base(k) { var d = rec(k), of = d && d.of && (d.of.id || d.of); return of && rec("page-" + of) ? "page-" + of : k; }
  if (SP && SP.list) SP.list().forEach(function (p) { at["page-" + p.id] = p; });
  var m0 = base(mine), n0 = base(now), out = PORTAL.farPages(true).filter(function (p) { return base(p[0]) === p[0]; }).map(function (p) {
    var k = p[0], d = rec(k), r = d && S && S.rowsOf ? S.rowsOf(d) : 0; n[p[1].toLowerCase()] = (n[p[1].toLowerCase()] || 0) + 1;
    return { key: now && n0 === k ? now : mine && m0 === k ? mine : k, name: p[1], own: p[2], line: r ? r.toLocaleString("en-US") + (r === 1 ? " row" : " rows") : "", here: !!mine && m0 === k, file: at[k] && at[k].file || "" };
  });
  out.forEach(function (x) { if (n[x.name.toLowerCase()] < 2) x.file = ""; });
  return out.filter(function (x) { return x.here; }).concat(out.filter(function (x) { return !x.here; }));
};
// What a source offers to whoever picks from it (step OL-SD; the owner's observations 284 and 286: "like adding a chart where it shows all
// possible existing options"): one rule, read by the Start window's "From what you have" and by the one Add a chart window. Its tiles
// (a page's own by their id, a chart of the reader's by its description), each column as the chart it makes by the dashboard's fixed
// rules, and a piece drawn live as its page draws it, under a view of its own.
//   PORTAL.farTiles(k, all) -> (`all`: with the charts of other pages that stand on it, `from` theirs; step AC1) [{ key, name, std, form, spec: { from, std, name } | { from, kpi } }]
//   PORTAL.farCols(k)  -> [{ key, name, kind, spec: { from, kpi } | null }]
//   PORTAL.farShot(spec, { id, tokens, dark }) -> a function that gives the piece's live drawing (PORTAL.chooser.live)
PORTAL.farTiles = function (k, all) {
  var e = PORTAL.farEng(k), l = []; try { l = e && e.list ? e.list(all) || [] : []; } catch (x) { l = []; }
  return l.map(function (x, i) { var f = ""; try { f = x.kpi ? x.kpi.form : e.formOf ? e.formOf(x) : ""; } catch (y) { f = ""; } return { key: "k" + i, name: x.name, said: x.said || "", std: !!x.std, form: f || "", from: x.from || "", spec: Object.assign(x.std ? { from: x.from || k, std: x.std, name: x.name } : Object.assign({ from: x.from || k, kpi: x.kpi }, x.from ? { name: x.name } : null), x.raw ? { raw: { at: k, t: x.raw } } : null) }; });
};
PORTAL.farCols = function (k) {
  var e = PORTAL.farEng(k), c = []; try { c = e && e.cols ? e.cols() || [] : []; } catch (x) { c = []; }
  return c.slice(0, 40).map(function (x) { var d = null; try { d = e.byCol ? e.byCol(x.k) : null; } catch (y) { d = null; } return { key: x.k, name: x.label, kind: x.kind, spec: d ? { from: k, kpi: d } : null }; });
};
PORTAL.farShot = function (spec, o) {
  o = o || {};
  return function () { return PORTAL.chooser.live({ shadow: true, tokens: o.tokens || "", attrs: { "data-theme": o.dark || null }, w: 460, draw: function () { var n = PORTAL.farNode ? PORTAL.farNode(Object.assign({ id: o.id || "far-shot", type: "far" }, spec), null, { lenses: {} }) : null; if (n) n.classList.add("slv-tile"); return n; } }); };
};
// A piece as it comes in (step AM1; the owner's observation 311: the Start window's picker and the one Add a chart window, one rule):
// "live" keeps the spec as it is (a page's own tile by its id, drawn as its page has it; a chart of one's own by its description);
// "copy" gives a page's own tile as its description, where the page can give one, the new place's own to change.
//   PORTAL.farCopy(spec, mode) -> { from, std, name } | { from, kpi, whl }
PORTAL.farCopy = function (spec, mode) {
  if (!spec) return spec; var d = null, out = spec;
  if (spec.std && mode === "copy") { try { var e = PORTAL.farEng(spec.from), a = e && e.about ? e.about({ from: spec.from, std: spec.std }, true) : null; d = a && a.d ? JSON.parse(JSON.stringify(a.d)) : null; } catch (x) { d = null; } if (d) out = { from: spec.from, kpi: d }; }
  var SP = (PORTAL.shell || {}).pages; if (mode === "copy" && SP && SP.behind && SP.behind(out.from)) out = Object.assign({}, out, { whl: 1 });      // from the figures a deleted dashboard left behind: whole, without the filters it had (step CD1)
  return spec.raw ? Object.assign({}, out, { raw: spec.raw, mode: mode }) : out;
};
// On a dashboard such a piece is a tile, copied by the one rule (PORTAL.tilecopy; step CD1): "live" follows the tile it was ticked as, a copy reads its data
// source by itself. `to`: the dashboard it lands on. null: it was ticked as no tile (a column's chart, one just made)
PORTAL.farTile = function (spec, to, id) {
  var R = spec && spec.raw, T = PORTAL.tilecopy, SP = (PORTAL.shell || {}).pages; if (!R || !R.t || !T || !SP || !SP.reads) return null;
  if (spec.mode === "live" && R.at !== to) return T.live(R.t, R.at, { id: id, name: R.t.name || (R.t.kpi || R.t).title || spec.name || "" });
  return T.give([R.t], { here: R.at === to ? "" : R.at, to: to, base: function (k) { return SP.reads(k || to); }, id: function () { return id; }, name: function () { return R.t.name || (R.t.kpi || R.t).title || spec.name || ""; },
    std: function (from, std) { var c = PORTAL.farCopy({ from: from, std: std }, "copy"); return c && c.kpi ? c.kpi : null; } }).tiles[0] || null;
};
// A new chart from any source (step N14; the owner's observation 86: "The objective of adding a new dashboard is giving the user
// flexibility to add anything and everything from the available options"): one builder. Its title stands first, then its data source, a
// list with nothing chosen (step AC1, observation 493: "It is preselecting an existing data source") unless the asker names one
// (`o.from`: a block's figures as they stand). A source chosen, that source's own engine shows the forms, the chart and its options;
// switched there, what is described so far goes to the new source's engine (`carry`), which keeps the form, the title and the look and
// drops, and names, the measures, dimensions and filters it does not have. What a source can show is its engine's to say, never this
// rule's. `done(key, description)` is told once the chart is described.
//   o: { from, seed, seedFrom, mine (the dashboard it is asked from), only (the forms the asker can use: { forms, why }; observation 201),
//        ok (its button's words), change (observation 457: the chart described stands there already, so a press outside keeps what was changed),
//        pane (step AC1: it stands inside a window of the asker's, never in one of its own) }
//   pane: { put(el, now) (what it shows; `now` { state() -> { text, ok }, make(), leave() }), told() (that state is another) }
PORTAL.farNew = function (mount, done, o) {
  o = o || {};
  var P = PORTAL, list = P.farSources(o.mine || "", o.from || ""), turn = 0, made = o.made || "", typed = false;      // `made`: the way the app made its title (`titleWay`; step R-Behind): it follows the figures chosen until one is typed, which `done` is told
  function nameOf(k) { var x = list.filter(function (p) { return p.key === k; })[0]; return x ? x.name : k; }
  function namesOf(k, d) {
    var e = k ? P.kpiLiveOf().eng[k] : null, a = null, m = {}, dd = {}; try { a = e && e.about ? e.about({ kpi: d }, true) : null; } catch (x) { a = null; }
    ((a && a.measures) || []).forEach(function (x) { m[x[0]] = x[1]; }); ((a && a.dims) || []).forEach(function (x) { dd[x[0]] = x[1]; });
    return { m: m, d: dd };
  }
  // `t`: a title typed before the source was chosen
  function go(k, d0, k0, t) {
    var mine = ++turn, wait = k ? P.farReady(k) : null;
    if (wait) { var shut = blank("Reading the figures\u2026", k, d0, k0, t); wait.then(function () { if (mine === turn) { t = shut(); go(k, d0, k0, t); } }); return; }
    var e = k ? P.farEng(k) : null;
    if (!e || !e.ask) { blank(k ? "This page has no data here, so it has no chart to give." : "", k, d0, k0, t); return; }
    var seed = null, said = null;
    if (d0) { var c = e.carry ? e.carry(d0, namesOf(k0, d0)) : null; if (c && c.d) { seed = c.d; if (k0) said = { to: nameOf(k), dropped: c.dropped || [] }; } }
    e.ask(mount, function (d) { if (d) done(k, d, typed); }, null, { made: made, typed: function () { made = ""; typed = true; }, seed: seed, title: t || "", said: said, only: o.only || null, ok: o.ok || null, change: !!(o.change && o.seed), pane: o.pane || null, from: { list: list, now: k, go: function (k2, d) { go(k2, d, k, d.title); } } });
  }
  // the builder with no source yet: its title and the list alone; the rest comes from the source chosen. -> shut it: the title as typed
  function blank(why, k, d0, k0, t) {
    var D = document, mk = function (t, cls, kids) { var n = D.createElement(t); if (cls) n.className = cls; (kids || []).forEach(function (c) { n.appendChild(typeof c === "string" ? D.createTextNode(c) : c); }); return n; };
    var say = why || "Choose a data source.", w = null, nm = mk("input"); nm.type = "text"; nm.id = "wg-f-title"; nm.maxLength = 80; nm.placeholder = "Type a title"; nm.value = t || (d0 && d0.title) || "";
    var heads = mk("div", "wg-heads", [mk("label", "wg-f wg-titlef", [mk("span", "", ["Title"]), nm]), P.farField(list, k, function (k2) { go(k2, d0, k0, shut()); })]);
    function shut() { var v = nm.value; if (w) { var x = w; w = null; x.close(); } return v; }
    if (o.pane) {
      o.pane.put(mk("div", "wg-one wg-fp wg-none", [mk("div", "wg-fp-main", [heads, mk("p", "wg-wait", [why || "Choose a data source above. The chart types, the chart and its settings show once you have."])]),
        mk("div", "wg-form-side wg-fp-pane", [mk("p", "wg-wait", ["The settings of the chart show here once a data source is chosen."])])]), { state: function () { return { text: say, ok: false }; }, make: function () {}, leave: function () { turn++; } });
      return shut;
    }
    var msg = mk("p", "wg-msg", [say]), no = mk("button", "btn", ["Cancel"]), ok = mk("button", "btn pz-go", [o.ok || "Add to the slide"]); msg.setAttribute("role", "status"); no.type = ok.type = "button"; no.id = "wg-cancel"; ok.id = "wg-ok"; ok.disabled = true;
    w = P.win.open({ root: mount, id: "wg-new-win", cls: "wg-box wg-pbox wg-newbox", title: "A new chart", line: "Its form, a measure and up to five dimensions come next, from the source chosen. It can be switched there without starting again.",
      body: heads, said: msg, foot: [no, ok], closed: function () { if (w) { w = null; turn++; } } });
    no.addEventListener("click", w.close); setTimeout(function () { nm.focus(); }, 30);
    return shut;
  }
  go(o.from || "", o.seed || null, o.seedFrom || "", "");
};
// The builder's data source: one line that opens the list on the app's one menu, a search over it from nine on
PORTAL.farField = function (list, now, go) {
  var P = PORTAL, D = document, x0 = list.filter(function (x) { return x.key === now; })[0], b = D.createElement("button"), t = D.createElement("span"), l = D.createElement("div"), n = D.createElement("span");
  l.className = "wg-f wg-titlef wg-fromf"; n.textContent = "Data source"; n.id = "wg-src-n"; b.type = "button"; b.id = "wg-f-from"; b.className = "wg-src" + (x0 ? "" : " wg-src0"); b.value = x0 ? x0.key : "";
  t.id = "wg-src-v"; t.textContent = x0 ? x0.name : "Choose a data source"; if (x0 && x0.own) t.setAttribute("translate", "no"); b.setAttribute("aria-haspopup", "menu"); b.setAttribute("aria-labelledby", "wg-src-n wg-src-v");
  b.appendChild(t); l.appendChild(n); l.appendChild(b);
  b.addEventListener("click", function () {
    var was = P.menu.of(b), find = null, none = null; if (was) { was.shut(); return; }
    if (list.length > P.ticks.MANY) { find = D.createElement("input"); find.type = "search"; find.placeholder = "Search data sources"; find.setAttribute("aria-label", "Search data sources"); none = P.menu.row({ head: "No match." }); none.hidden = true; }
    var m = P.menu.open({ by: b, id: "wg-from-list", cls: "wg-froml", label: "Data source", wide: true, focus: find ? "field" : "", rows: (find ? [find] : []).concat(list.map(function (x) {
      var L = P.shell && P.shell.lang, rows = x.here ? "This dashboard's own" : x.line;      // a file's name is the person's own: the words beside it alone are put into the language in use
      return { t: x.name, own: x.own, s: x.file ? x.file + " \u00b7 " + (L && L.t ? L.t(rows) : rows) : rows, key: !!x.file, on: x.key === now, role: "menuitemradio", at: { "data-v": x.key }, fn: function () { if (x.key !== now) go(x.key); } };
    }), none ? [none] : []) });
    if (find && m) find.addEventListener("input", function () { var q = find.value.trim().toLowerCase(), k = 0; Array.prototype.forEach.call(m.el.querySelectorAll("[data-v]"), function (r) { r.hidden = !!q && r.textContent.toLowerCase().indexOf(q) < 0; if (!r.hidden) k++; }); none.hidden = !!k; m.sit(); });
  });
  return l;
};
// A KPI of a page drawn where it stands outside a page of the engine (a slide of one's own drawn from its canvas: views/lib/slide.js,
// plan step S10a), as the engine draws a tile shown on another page (`far` in PORTAL.widgets): by its own page's engine, from that page's
// data under that page's filters, and live (the owner: "every page that we create as a slide has to be interactive"): a click on one of
// its marks filters its own page and `again()` draws what stands here once more; the line under it leads to its page and, while that
// page is filtered, takes the filters off. Its page is made ready without being shown.
// A chart on a slide keeps a view of its own (plan step S14; the owner's observation 11b: "a chart on a slide carries its own filters,
// set when the slide is built and kept with it, so every presentation shows the same view whatever the dashboard is filtered to that
// day. A click on a mark while presenting still filters live, and the slide goes back to its saved view afterwards"): with `o.lenses`
// (one object for what shows together, a slide) it is drawn by its page's engine from every line of that page under its own filters
// (`f` of its description), never under that page's; a click on one of its marks filters the charts of the same page that stand there
// (a lens of that page's, kept in `o.lenses` by the page's key) and leaves the page itself as it is. Whoever holds `o.lenses` lets it go
// when the slide is left, so the slide reads again as it was kept. "Show all" takes those clicks back.
//   it: { id, from, std | kpi, name }, again(), o: { lenses }  ->  the tile (a panel), or one that says why it cannot be drawn here
// What stands in the top right corner of a chart drawn by another page, wherever it stands (round step R18; the owner's observation 54:
// "Place that from the chart back as an icon on the top corner where you are giving the option to change the graph type... and remove
// the bottom space"): an arrow that leads to its page ("From <the page's name>: open it") and, only while a filter is on, a filter icon with a
// dot (a click takes the filters off); no band under the chart. One rule for a slide, a dashboard of sent tiles and any page of the engine.
//   node: the tile; c: { page, href, go(ev), count, clear(ev), own: the filters are the slide's own view, not the page's, detail: the arrow
//   says "See the detail" (plan step Y12, chapters: `go` opens its page at the chart's view, with Back) }
// It stands first in the tile's own row of icons (`.wg-hr`, made where the tile has none), so a page's further icons follow it.
PORTAL.farCorner = function (node, c) {
  var NS = "http://www.w3.org/2000/svg";
  function h(tag, a, kids) { var n = document.createElement(tag); Object.keys(a || {}).forEach(function (x) { if (a[x] == null) return; if (x === "cls") n.className = a[x]; else if (x === "text") n.textContent = a[x]; else n.setAttribute(x, a[x]); }); (kids || []).forEach(function (k) { if (k) n.appendChild(k); }); return n; }
  function icon(paths) { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "icon"); s.setAttribute("aria-hidden", "true"); paths.forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); }); return s; }
  var hr = node.querySelector(":scope > .panel-head > .wg-hr, :scope > .wg-hr"), ph = node.querySelector(":scope > .panel-head");
  if (!hr) { hr = h("div", { cls: "wg-hr" + (ph ? "" : " wg-hrf") }); (ph || node).appendChild(hr); }
  var old = hr.querySelector(":scope > .wg-from"); if (old) old.remove();
  var says = c.detail && c.href ? "See the detail" : "From " + c.page, tipg = c.detail && c.href ? "See the detail: " + c.page + " at this chart's view" : c.href ? says + ": open it" : says, link = h("a", { cls: "wg-fromgo wg-hib" + (c.href ? "" : " off") + (c.detail && c.href ? " wg-chap" : ""), href: c.href || null, title: tipg, "aria-label": tipg }, [icon(c.detail && c.href ? ["M4 12h11", "M11 6l6 6-6 6", "M20 5v14"] : ["M7 17L17 7", "M9 7h8v8"]), h("span", { cls: c.detail && c.href ? "wg-chapw" : "wg-sr", text: says })]); if (PORTAL.shell && PORTAL.shell.lang) PORTAL.shell.lang.named(link, c.page);
  if (c.href && c.go) link.addEventListener("click", c.go);
  var n = +c.count || 0, words = n + (n === 1 ? " filter on" : " filters on") + " · Show all", tip = (n === 1 ? "1 filter on" : n + " filters on") + ": " + (c.own ? "back to the view this slide keeps" : "take the filters off " + c.page + " again");
  var all = n ? h("button", { type: "button", cls: "wg-fromall wg-hib", title: tip, "aria-label": tip }, [icon(["M4 5h16l-6 7v6l-4 2v-8z"]), h("i", { cls: "wg-fdot", "aria-hidden": "true" }), h("span", { cls: "wg-sr", text: words })]) : null;
  if (all && c.clear) all.addEventListener("click", c.clear);
  if (c.arrow === false || (c.detail && !c.href)) link = null;                                 // where the place shows no source arrow (a slide: PORTAL.chead.parts)
  if (!link && !all) return null;
  var box = h("span", { cls: "wg-from" }, [all, link]);
  hr.appendChild(box);                                                // last in the row: the corner itself
  return box;
};
// the engine of the page a chart reads, made ready without being shown (one rule: a chart drawn far from its page asks it, and so does
// whoever needs that page's own lists, such as the months a controller on a slide steps through: plan step L1)
// Since step SP2 (observation 476, causes 3 and 9: "A tile that shows another dashboard's figure asks that dashboard's data for the
// figure, never for its board") it is the page's data that is made ready, never its board: `LIVE.waking` names the page being made ready,
// and an engine whose page it names takes in its lines and its arrangement and draws nothing (`board.ready`, widgets/reading.js).
PORTAL.farWake = function (k) {
  k = String(k || ""); if (!k) return null;
  var LIVE = PORTAL.kpiLiveOf(), was = LIVE.waking; if (LIVE.eng[k]) return LIVE.eng[k];
  LIVE.waking = k;
  try { if (/^page-/.test(k)) { PORTAL.shell.mount("sheet"); if (PORTAL.sheetWake) PORTAL.sheetWake(k); } else if (PORTAL.shell.routes[k]) PORTAL.shell.mount(k); } catch (x) {} finally { LIVE.waking = was; }
  return LIVE.eng[k] || null;
};
// a page's figures are other than a moment ago for whoever shows one of them (its rows are in, its figures were changed): each dashboard
// that stands draws again the tiles that show them, and no other tile (step SP2: `came`, widgets/reading.js)
PORTAL.farCame = function (k) { var E = PORTAL.kpiLiveOf().eng; Object.keys(E).forEach(function (x) { if (x !== k && E[x] && E[x].came) E[x].came(k); }); };
// the page a chart's figures come from, opened (one rule: the arrow of a dashboard's tile and, since plan step NF3, the row "Its page"
// of a slide's chart in the editing screen's panel): its address. -> false where it has no page
PORTAL.farWhere = function (k) {
  k = String(k || ""); var SP = (PORTAL.shell || {}).pages, S = PORTAL.sources, id = k.replace(/^page-/, ""), solo = id !== k && SP && SP.list && S && S.alone && SP.list().some(function (p) { return p.id === id && S.alone(p); });
  return id !== k ? ["#" + (solo ? S.route(id) : k)] : null;      // a data source by itself has no dashboard: its own page (step AC1)
};
PORTAL.farGo = function (k) {
  var where = PORTAL.farWhere(k); if (!where) return false;
  location.hash = where[0];
  return true;
};
// The root over the whole screen that wears the pages' look (`#ed-wg`): where a window or a list of the engine stands when what asked for it is not
// on the engine's own page: the editing screen's windows, and a pivot on a slide or on another dashboard, whose own page does not show (V21).
// A key pressed in it is no key of what lies under it: a show, or a presentation read, does not go on to its next slide or end
PORTAL.overRoot = function () {
  var hn = document.getElementById("ed-wg"), S = PORTAL.shell || {}, th = document.documentElement.getAttribute("data-theme");
  if (!hn) {
    hn = document.createElement("div"); hn.id = "ed-wg"; hn.className = "ed-wg"; var sr = hn.attachShadow({ mode: "open" }), css = document.getElementById("css-portal");
    PORTAL.sheets.put(sr, "base", css ? css.textContent : ""); if (S.dress) S.dress(sr); if (S.lang && S.lang.root) S.lang.root(sr); document.body.appendChild(hn);
    var D = document.documentElement; hn.addEventListener("keydown", function (e) { if (!D.hasAttribute("data-ed") && e.key !== "Escape" && e.key !== "Tab") e.stopPropagation(); });
    // (a press beside its controls keeps the keys in it: otherwise they fall to the page under it)
    hn.addEventListener("click", function (e) { var at = e.composedPath(), c = at[at.indexOf(sr) - 1]; if (D.hasAttribute("data-ed") || sr.activeElement || !c || !c.isConnected) return; if (!c.hasAttribute("tabindex")) c.setAttribute("tabindex", "-1"); c.focus({ preventScroll: true }); }, true);
  }
  if (th) hn.setAttribute("data-theme", th); else hn.removeAttribute("data-theme"); hn.setAttribute("data-look", "brand"); return hn.shadowRoot;
};
// The title of a chart or a living block of a slide as it reads now (step R-Behind, decision 10244): one the app made follows the names its columns have, one a person typed stays (the
// engine's `titled`). Nothing of the slide is written: the words are worked out wherever they are said, so an old slide stands as it was kept
PORTAL.farTitle = function (q) {
  var d = q && q.kpi, nm = q && q.k === "blk" ? q.name : "", t = nm || (d && d.title) || "", id = t && d && !((+d.tt || 0) & (nm ? 2 : 1)) ? String(q.from || "") : "", e = id ? PORTAL.kpiLiveOf().eng[id] : null, SP = (PORTAL.shell || {}).pages, r;
  // its page is made ready for its words alone where a name of its source changed and its rows are in; else nothing is asked of it
  if (id && !e && /^page-/.test(id) && SP && SP.data && SP.state) { r = SP.data(id.slice(5)); if (r && Array.isArray(r.called) && !SP.state(id.slice(5))) e = PORTAL.farWake(id); }
  return e && e.titled ? e.titled(d, t, q.k === "blk") : t;
};
// the same thing, its title as it reads now in its place (itself where it reads as it is kept)
PORTAL.farTitled = function (q) {
  if (!q || !q.kpi) return q; var t = PORTAL.farTitle(q), nm = q.k === "blk" && q.name; if (t === (nm || q.kpi.title || "")) return q;
  return Object.assign({}, q, nm ? { name: t } : { kpi: Object.assign({}, q.kpi, { title: t }) });
};
PORTAL.farNode = function (it, again, o) {
  var LIVE = PORTAL.kpiLive, k = String(it && it.from || ""), e = null, node = null, L = null; o = o || {};
  function h(tag, a, kids) {
    var n = document.createElement(tag); Object.keys(a || {}).forEach(function (x) { if (a[x] == null) return; if (x === "cls") n.className = a[x]; else if (x === "text") n.textContent = a[x]; else n.setAttribute(x, a[x]); });
    (kids || []).forEach(function (c) { if (c != null) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); }); return n;
  }
  if (!k) return null;
  e = PORTAL.farWake(k); LIVE = PORTAL.kpiLive;
  var pn = (LIVE && LIVE.pages[k]) || (PORTAL.shell && PORTAL.shell.title ? PORTAL.shell.title(k) : k), where = PORTAL.farWhere(k);
  if (where && /^page-/.test(k) && document.documentElement.hasAttribute("data-file") && !((PORTAL.shell || {}).routes || {})[k]) where = null;      // a file that holds its figures, not its page: nothing to lead to (step SF1)
  if (e && o.lenses && e.pin && e.lens) L = o.lenses[k] || (o.lenses[k] = e.lens());
  // what the chart's own head changed for the moment (read or presented): held with the view that shows together, let go with it
  var held = o.lenses ? PORTAL.farNode.held(o.lenses) : null, now = held && it.id && held[it.id] ? { id: it.id, from: it.from, kpi: held[it.id], name: it.name } : it;
  if (o.lenses && !o.dash) now = PORTAL.farTitled(now);                // on a slide a title the app made follows the names (step R-Behind)
  if (e) { try { node = L ? e.pin(now, L) : o.over && e.under ? e.under(o.over, function () { return now.std ? e.std(now.std) : e.draw(now.kpi, now.id); }) : now.std ? e.std(now.std) : e.draw(now.kpi, now.id); } catch (x) { node = null; } }
  if (node && o.lenses && !o.dash && now.kpi && now.kpi.title) PORTAL.kpiHost.ownTitle(node);      // on a slide a chart's title is the slide's own words, also where it reads as the one the app would give (step FX30)
  function holder() { if (typeof o.came === "function") o.came(); else if (typeof again === "function") again(); }
  if (node && node._pageOwn) L = null;                                // drawn by its page alone (no words of what it shows): it follows that page, as before
  // its source's rows being read (step DA3p2b: a source is read only when something of it is shown): one calm line, and the chart is
  // drawn once they are in: by its holder where it is told (`o.told`: a dashboard, `PORTAL.farCame`), by `o.came` where the holder can
  // draw this chart alone (the home), else by the holder's own `again`
  var SP = PORTAL.shell && PORTAL.shell.pages, rid = /^page-([a-z0-9]{4,12})$/.exec(k), rst = !e && rid && SP && SP.state ? SP.state(rid[1]) : "";
  if (!node && rst === "reading") {
    if (!o.told) SP.load(rid[1]).then(holder);
    node = h("section", { cls: "panel wg-kpi wg-reading" }, [h("div", { cls: "panel-head" }, [h("div", {}, [h("h4", { text: it.name || (it.kpi && it.kpi.title) || pn })])]), h("p", { cls: "wg-why", role: "status", text: "Reading the figures\u2026" })]);
  }
  // a part of it still on its way (step HF11: a filled map's borders, a pivot's rules, which come after the shell): what its form drew in its place
  // names the block (`data-due`), and it is drawn again by its holder as one whose rows came in; its own page's `env.render` never reaches it here
  var wait = node && PORTAL.late && node.querySelector("[data-due]"), due = wait ? wait.getAttribute("data-due") : "";
  var ASKED = PORTAL.farNode.due || (PORTAL.farNode.due = {});
  if (due && PORTAL.late.due(due) && !(o.told && ASKED[k + due])) { if (o.told) ASKED[k + due] = 1;
    PORTAL.late.of(due).then(function () { if (o.told) { delete ASKED[k + due]; PORTAL.farCame(k); } else holder(); }); }
  // its page is no longer here (step CL8: a chart kept from a built-in page, which left the code; a dashboard removed since): said calmly, in
  // words, never by the page's kept key; in a downloaded file a page left out of the file is said as before
  var gone = !e && !node && !document.documentElement.hasAttribute("data-file") && !!(PORTAL.shell && PORTAL.shell.routes) && !PORTAL.shell.routes[k] && !(LIVE && LIVE.pages[k]);
  if (!node) node = h("section", { cls: "panel wg-kpi wg-bad", "data-gone": gone ? "" : null }, [h("div", { cls: "panel-head" }, [h("div", {}, [h("h4", { text: it.name || (it.kpi && it.kpi.title) || (gone ? "A chart" : "A KPI of " + pn) })])]),
    h("p", { cls: "wg-why", text: it.li && !e && !document.documentElement.hasAttribute("data-file") ? "The dashboard this chart follows is not here any more. Bring it back from Recently deleted, and it shows again." : gone ? "This chart's figures are gone: the page it drew them from is no longer here." : "This KPI belongs to " + pn + ", which is not part of this file or has no data." })]);
  node.classList.add("wg-far"); if (typeof o.change === "function") node._keep = function (d2) { o.change(it, d2, true); };      // what is changed on the chart itself where its place keeps it (a pivot's filters on a slide's editing screen), one step of Undo
  var redo = function (ev) { if (ev.target.closest && ev.target.closest(".wg-from, .wg-hh, .wg-hpop, .wg-more" + (o.skip ? ", " + o.skip : ""))) return; if (typeof again === "function") again(); };      // `o.skip`: what a holder of its own lays inside it (a dashboard tile's tools: step AF-D)
  node.addEventListener("click", redo); node.addEventListener("change", redo);
  var go = function (ev) { ev.preventDefault(); ev.stopPropagation(); PORTAL.farGo(k); };
  var non = 0; try { non = L ? (node && node._lensOff ? 0 : L.count(node && node._lensBut)) : e && e.on && !(o.over && o.over.bare) ? e.on() : 0; } catch (x) { non = 0; }      // its corner says only filters that apply to it (step OF1)
  // a dashboard tile's small head on the chart (observation 54): the chart's form, its measure and what it is grouped by, changed where
  // the chart stands. `o.change(it, d)` keeps a change (the editing screen: with the slide); with none it is for the moment: held
  // with the view that shows together and gone when that is let go (the slide then reads as it is kept, as after a click on a mark)
  // which of its parts it shows (plan step NF3, the one rule PORTAL.chead.parts): on a slide (`o.lenses`: its editing screen, read and
  // presented) it reads as a picture of a chart reads, no head, no three dots, no source arrow, its own title only where the slide's
  // chart has one; its options stay in the editing screen's panel
  var PT = PORTAL.chead.parts(o.lenses ? { where: "slide", title: it.name || (it.kpi && it.kpi.title) || (it.std ? String(it.std) : ""), on: non } : { where: "dash", on: non });
  var A = null; if (PT.head && L && e && e.about && e.put) { try { A = e.about(now, true); } catch (x) { A = null; } }
  if (A && A.d && e.art && e.art(A.d.form)) PORTAL.farNode.head(node, { e: e, a: A, it: it, again: again, kept: typeof o.change === "function", set: function (d2) {      // (a downloaded file has no drawings of the forms and changes nothing: no head there)
    if (typeof o.change === "function") { o.change(it, d2); return; }
    if (held && it.id) held[it.id] = d2; if (typeof again === "function") again();
  }, back: held && it.id && held[it.id] ? function () { delete held[it.id]; if (typeof again === "function") again(); } : null });
  var A9 = o.lenses ? A : null; if (!A9 && o.lenses && L && e && e.about && e.put && !(node && node._pageOwn)) { try { A9 = e.about(now, true); } catch (x) { A9 = null; } }      // stickers (plan step TD4): on a slide's chart too, where its head is not shown
  if (A9 && A9.d && PORTAL.farNode.stick) PORTAL.farNode.stick(node, { e: e, d: A9.d, L: L, where: "slide", set: function (d2) {
    if (typeof o.change === "function") { o.change(it, d2); return; }
    if (held && it.id) held[it.id] = d2; if (typeof again === "function") again();
  } });
  if (PT.detail && PORTAL.chapters) go = function (ev) { ev.preventDefault(); ev.stopPropagation(); if (document.documentElement.hasAttribute("data-ed")) return; PORTAL.chapters.go({ from: k, view: PORTAL.chapters.view(now.kpi, L, L ? !!(node && node._lensOff) : true) }); };      // a chapter (plan step Y12): its page at exactly this chart's view, and Back
  PORTAL.farCorner(node, { arrow: PT.arrow && !gone, detail: !!PT.detail && !gone, page: pn, href: where ? where[0] : "", go: go, count: non, own: !!L, clear: function (ev) { ev.stopPropagation(); ev.preventDefault(); try { if (L) L.clear(); else e.clear(); } catch (x) {} if (typeof again === "function") again(); } });
  if (L) node.setAttribute("data-own", "");                            // drawn under a view of its own (the slide's), not its page's
  // its three dots (plan step U5): the entries the one rule gives a chart on a slide (PORTAL.chead.dots), the same as a dashboard's tile;
  // what opens its page or goes back is done here, what changes the slide is the editing screen's (`o.act(k, it)`)
  if (!PT.title) { var t0 = node.querySelector(":scope > .panel-head h3, :scope > .panel-head h4"); if (t0) t0.remove(); }
  if (!PT.head && !PT.dots) {                                         // a chart as a picture of it reads: no row of controls, no room kept for one
    node.setAttribute("data-bare", "");
    var ph0 = node.querySelector(":scope > .panel-head"); if (ph0 && !ph0.textContent.trim() && !ph0.querySelector(".wg-from, img, svg")) ph0.remove();
  }
  if (PT.dots && o.lenses && typeof again === "function" && PORTAL.farNode.dots) {
    var pres = PORTAL.presenting(), was = !!(held && it.id && held[it.id]);
    var ent = PORTAL.chead.dots({ where: "slide", mode: typeof o.change === "function" ? "edit" : pres ? "present" : "read", can: typeof o.change === "function", kind: "far", from: k, here: "", held: was, alive: !!(PORTAL.blocks && PORTAL.blocks.alive && now && now.kpi && PORTAL.blocks.alive(now.kpi, null)) });
    if (typeof o.change !== "function") ent = ent.filter(function (x) { return x.k === "open" || x.k === "back"; });
    else if (typeof o.act !== "function") ent = ent.filter(function (x) { return x.k === "open"; });
    PORTAL.farNode.dots(node, { entries: ent, root: document.body, name: it.name || (now.kpi && now.kpi.title) || pn, act: function (x) {      // its menu over the page, never scaled with the slide
      if (x === "open") go({ preventDefault: function () {}, stopPropagation: function () {} });
      else if (x === "back") { if (held && it.id) delete held[it.id]; again(); }
      else if (typeof o.act === "function") o.act(x, it);
    } });
  }
  return node;
};
// what the heads of the charts that show together changed for the moment, by the chart's id: kept beside their views (`lenses`), so
// whoever lets the views go (a fresh object) lets these go too; `touched(lenses)`: a click or a head changed something there
(function () {
  var HELD = typeof WeakMap === "function" ? new WeakMap() : null;
  PORTAL.farNode.held = function (lenses) { if (!HELD || !lenses || typeof lenses !== "object") return null; var x = HELD.get(lenses); if (!x) { x = {}; HELD.set(lenses, x); } return x; };
  PORTAL.farNode.touched = function (lenses) {
    if (!lenses) return false; var x = HELD && HELD.get(lenses);
    return Object.keys(lenses).some(function (k) { try { return !!lenses[k].count(); } catch (e) { return false; } }) || !!(x && Object.keys(x).length);
  };
  // the head and the three dots are drawn by the one part a downloaded file carries too (step HD1, observation 355: "One shared head"):
  // PORTAL.headDraw (templates/views/lib/widgets/headdraw.js), the same buttons, icons, words and pop-ups for the app and the file
  PORTAL.farNode.head = PORTAL.headDraw.head;
  PORTAL.farNode.dots = PORTAL.headDraw.dots;
  // ---- stickers on a chart (plan step TD4; the owner's observation 176, T3: "Drop "per person" on any chart… peel it off again"; "on a
  // tile, or on the whole page"): what the place that holds a chart lays on it where the core table's row `stick` allows it on that
  // surface (a switch off keeps the labels of what it wears, observation 333): a peel on each label, the sticker button that opens the
  // tray, and the chart as a place to drop one. Every change is PORTAL.stickers' through the page's own rule (`c.e.put`) and is handed
  // to the place's own `set` (on the editing screen kept, one Undo; read or presented, held for the moment, as a change of its head).
  //   c { e: the page's engine, d: the chart's description, L: its view on a slide, where: "slide" | "dash", set(d2) }
  var SKTRAY = null;
  function skOn(where) { var C0 = PORTAL.core; if (!C0 || !C0.tab || !C0.row || !C0.row("stick")) return true; return C0.allowed("stick", where === "slide" ? "slides" : "dashboards"); }
  function skSay(t) { PORTAL.said.say(t, { undo: false }); }      // why it cannot: the one message at the foot (step EN9)
  function skShut() { if (SKTRAY) SKTRAY.shut(); }
  PORTAL.farNode.stick = function (node, c) {
    var S = PORTAL.stickers, de = document.documentElement;
    if (!S || !node || !c || !c.e || typeof c.e.put !== "function" || !c.d || c.d.form === "text" || typeof c.set !== "function" || de.hasAttribute("data-file") || !skOn(c.where)) return null;
    if (node._sk) return node._sk;
    function h(tag, at, kids) { var n = document.createElement(tag); Object.keys(at || {}).forEach(function (x) { if (at[x] == null) return; if (x === "cls") n.className = at[x]; else if (x === "text") n.textContent = at[x]; else n.setAttribute(x, at[x]); }); (kids || []).forEach(function (k) { if (k) n.appendChild(k); }); return n; }
    var x0 = null, x = function () { return x0 || (x0 = c.e.stickx ? c.e.stickx(c.d, c.L) : {}); }, put = function (d0, k, v) { return c.e.put(d0, k, v); };
    var me = { where: c.where, why: function (id) { return S.own(c.d, id, x()); }, drop: function (id) { var r = S.drop(c.d, id, x(), put); if (r.why) { skSay(r.why); return r.why; } if (r.same) { skSay("Already on this chart."); return ""; } c.set(r.d); return ""; } };
    node._sk = me; node.setAttribute("data-skt", "");
    var ph = node.querySelector(":scope > .panel-head > div") || node.querySelector(":scope > .panel-head"), row = node.querySelector(".wg-sks");
    if (!row) { row = h("div", { cls: "wg-sks wg-sk0", "aria-label": "Stickers" }); if (ph) ph.appendChild(row); else node.insertBefore(row, node.firstChild); }
    Array.prototype.forEach.call(row.querySelectorAll(".wg-sk"), function (lab) {
      var id = lab.getAttribute("data-sk"), b = h("button", { type: "button", cls: "wg-skp", title: "Peel off", "aria-label": "Peel off: " + lab.textContent, text: "\u00d7" });
      b.addEventListener("click", function (e) { e.stopPropagation(); e.preventDefault(); var r = S.peel(c.d, id, {}, put); if (r.why) skSay(r.why); else c.set(r.d); });
      b.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
      lab.appendChild(b);
    });
    var sb = h("button", { type: "button", cls: "wg-skb", title: "Stickers: drop an operation on this chart", "aria-label": "Stickers", "aria-haspopup": "dialog", "aria-expanded": "false" }, [h("span", { text: "+ Sticker" })]);
    sb.addEventListener("click", function (e) { e.stopPropagation(); e.preventDefault(); skTray(node, sb, me); });
    sb.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
    row.appendChild(sb);
    return me;
  };
  // the tray of stickers, over the page: a press sticks one on the chart it was opened from; one dragged sticks on the chart it is let
  // go over (any chart of the page that takes stickers), or on every chart of the page when let go over "The whole page"
  function skTray(node, from, me) {
    var S = PORTAL.stickers, PR = node.getRootNode ? node.getRootNode() : document;      // the page the chart stands on, taken while it stands there
    function h(tag, at, kids) { var n = document.createElement(tag); Object.keys(at || {}).forEach(function (x) { if (at[x] == null) return; if (x === "cls") n.className = at[x]; else if (x === "text") n.textContent = at[x]; else n.setAttribute(x, at[x]); }); (kids || []).forEach(function (k) { if (k) n.appendChild(k); }); return n; }
    var all = h("div", { cls: "wg-skall", text: "The whole page", title: "Drop a sticker here: every chart of the page that takes it" });
    var list = h("div", { cls: "wg-skl" });
    S.IDS.forEach(function (id) {
      var why = me.why(id), b = h("button", { type: "button", cls: "wg-skc" + (why ? " wg-skno" : ""), "data-sk": id, title: why || S.name(id, "en") }, [h("span", { text: S.name(id, "en") })]);
      b.addEventListener("pointerdown", function (e) {
        if (e.button !== 0) return; e.stopPropagation(); var x0 = e.clientX, y0 = e.clientY, ghost = null, over = null, moved = false;
        function at(ev) { var t = document.elementFromPoint(ev.clientX, ev.clientY), k = 0; while (t && t.shadowRoot && k++ < 6) { var t2 = t.shadowRoot.elementFromPoint(ev.clientX, ev.clientY); if (!t2 || t2 === t) break; t = t2; }      // into the page's own shadow root
          if (!t || !t.closest) return null; if (t.closest(".wg-skall")) return all; var n9 = t.closest("[data-skt]"); return n9 && n9._sk ? n9 : null; }
        function mv(ev) {
          if (!moved && Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 4) return;
          if (!moved) { moved = true; ghost = h("div", { cls: "wg-skghost", text: S.name(id, "en") }); SKTRAY.el.appendChild(ghost); }
          ev.preventDefault(); ghost.style.left = ev.clientX + "px"; ghost.style.top = ev.clientY + "px";
          var o2 = at(ev); if (o2 !== over) { if (over) over.classList.remove("wg-skto"); over = o2; if (over) over.classList.add("wg-skto"); }
        }
        function up(ev) {
          document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up);
          if (ghost) ghost.remove(); if (over) over.classList.remove("wg-skto");
          if (!moved) { skShut(); me.drop(id); return; }
          var t = ev.type === "pointerup" ? at(ev) : null; if (!t) return; skShut();
          if (t === all) { Array.prototype.filter.call((PR && PR.querySelectorAll ? PR : document).querySelectorAll("[data-skt]"), function (n9) { return n9._sk && n9.isConnected && n9.getClientRects().length; }).forEach(function (n9) { if (!n9._sk.why(id)) n9._sk.drop(id); }); return; }
          t._sk.drop(id);
        }
        document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
      });
      b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); skShut(); me.drop(id); } });
      list.appendChild(b);
    });
    // over the page, with the page's own styles; a slide's over the slide, never scaled with it (as the three dots' menu)
    SKTRAY = PORTAL.menu.card({ by: from, host: me.where !== "slide" && PR.appendChild ? PR : document.body, cls: "wg-sktray", title: "Press a sticker, or drag it onto any chart", label: "Stickers", kids: [list, all], focus: "none" });
    var f0 = SKTRAY && (list.querySelector(".wg-skc:not(.wg-skno)") || list.firstChild); if (f0) { try { f0.focus({ preventScroll: true }); } catch (e) {} }
  }
})();
PORTAL.widgets = function (env) {
  var X = env.X, h = X.h, C = X.C, D = X.D, root = env.root, view = env.key || env.ctx.view, MI = X.MI, CUR = X.CUR;
  var SVG = "http://www.w3.org/2000/svg", KEY = "portal.widgets", MAX = 40;
  var PAL = ["var(--acc)", "var(--s2)", "var(--s3)", "var(--s4)", "var(--wg5)", "var(--wg6)", "var(--wg7)"], REST = "var(--c5)";
  // in the order every list of forms shows them. The pivot table stands fourth: seen without scrolling in Create a chart, on a phone (two to a
  // row) too (F311: the owner did not find it in the fourth row, 24 December 2026)
  var FORMS = [["figure", "Big figure"], ["columns", "Columns"], ["bars", "Bars"], ["pivot", "Pivot table"], ["line", "Line"], ["area", "Area"], ["pie", "Pie"], ["ring", "Ring"], ["pie2", "Pie of pie"], ["treemap", "Tree map"], ["table", "Table"], ["map", "Map"], ["fmap", "Filled map"],
    ["heat", "Heat map"], ["scatter", "Scatter"], ["combo", "Columns and line"], ["waterfall", "Waterfall"], ["gauge", "Gauge"], ["spark", "Figure and trend"],
    ["mix", "Combined"], ["funnel", "Funnel"], ["pareto", "Pareto"], ["bullet", "Bullet"],
    ["radar", "Radar"], ["hist", "Histogram"], ["whisker", "Box and whisker"], ["stock", "Stock"], ["sun", "Sunburst"], ["bubble", "Bubble"], ["slicer", "Slicer"], ["timeline", "Timeline"],
    ["score", "Scorecard"], ["fcast", "Forecast to year end"], ["bridge", "What changed"], ["figs", "Figures in a row"], ["lines", "Every line"], ["keys", "List with columns"], ["flow", "Started and stopped"], ["text", "Text"]];
  var SIZES = [["w3", "A quarter"], ["w4", "A third"], ["w6", "Half"], ["w8", "Two thirds"], ["w12", "Full width"]], WS = ["w2", "w3", "w4", "w5", "w6", "w7", "w8", "w12"];
  var ROWS = [5, 8, 10, 12, 15, 20, 25], NDIM = 5, SEP = "\u0001";
  // a pivot alone holds more (step PT1): six fields down and two across name up to eight groupings, eight values up to seven further measures (PORTAL.pivot.LIM)
  var NDIMP = 8, NMOREP = 7;
  // the components of a reader's own slide (a text tile of one of these kinds): words, a figure, a table or a picture, with no data behind them
  var KINDS = { text: "Text", table: "Table", pic: "Picture", shape: "Shape", icon: "Icon", ctl: "Controller" };      // the tiles that hold the canvas's own thing; a tile kept before as a heading, a list, steps, a statement, a figure typed or a link is read into the one text (`partNew`)
  var ONE = { pie2: 1, stock: 1, fmap: 1, map: 1, figure: 1, pie: 1, ring: 1, treemap: 1, scatter: 1, combo: 1, waterfall: 1, gauge: 1, spark: 1, funnel: 1, pareto: 1, bullet: 1, text: 1, mix: 1, hist: 1, whisker: 1, sun: 1, bubble: 1, slicer: 1, timeline: 1, score: 1, fcast: 1, bridge: 1, figs: 1, lines: 1, keys: 1, flow: 1 };      // forms that are not split by a dimension
  var SOLID = { columns: 1, bars: 1, line: 1, area: 1, pie: 1, ring: 1, pie2: 1, treemap: 1, map: 1, heat: 1, scatter: 1, combo: 1, waterfall: 1, gauge: 1, spark: 1, funnel: 1, pareto: 1, bullet: 1, mix: 1 };      // every form that is a drawing can be 3D (the owner: "works for all chart types"); a figure, a table and a text have nothing to raise
  var NODIM = { figure: 1, gauge: 1, spark: 1, bullet: 1, text: 1, score: 1, fcast: 1, figs: 1, lines: 1 };                       // forms that are one figure: no dimension
  var TWO = { combo: 1, scatter: 1, bubble: 1 };                                  // forms with a second measure
  var AIM = { figure: 1, gauge: 1, columns: 1, line: 1, area: 1, combo: 1, bullet: 1, score: 1, fcast: 1 };      // forms that can show a target or a limit
  // The further choices of a description (the owner ticked them all): how a split chart stands (mode), the largest only (top)
  // with their rank, the reader's own formula of two measures (op, mb) under a name and unit of their own,
  // a way down through its dimensions inside the tile (drill), a filter on the tile itself (slice), its height (tall).
  var MODES = [["", "Stacked"], ["full", "Stacked to 100%"], ["side", "Side by side"]], MODEF = { columns: 1, bars: 1, area: 1 };
  var TOPS = [3, 5, 10, 20], TOPF = { columns: 1, bars: 1, line: 1, area: 1, table: 1, pivot: 1, funnel: 1, pareto: 1, heat: 1 };
  var OPS = { sub: "minus", mul: "times", pct: "as a percent of" };
  var DRILLF = { columns: 1, bars: 1, pie: 1, ring: 1, pie2: 1, treemap: 1, line: 1, area: 1, funnel: 1, pareto: 1 };
  // Combined charts, as in a spreadsheet program: several measures in one chart, each as columns, a line or an area, on the left or the right
  // scale (form "mix": as0 for the first measure, more: [{ m, as, axis }]); a straight trend line over the months, carried some
  // months ahead as a projection (trend: "line", "3", "6"); and the same chart once per member of a dimension, on one scale (multi).
  var AS = [["columns", "Columns"], ["line", "A line"], ["area", "An area"]], TRENDS = [["", "None"], ["line", "A trend line"], ["3", "Trend, and 3 months ahead"], ["6", "Trend, and 6 months ahead"]];
  var TRENDF = { columns: 1, line: 1, area: 1, combo: 1, mix: 1 }, MULTIF = { columns: 1, line: 1, area: 1 }, NMORE = 3, NMULTI = 6;
  var TALL = { low: 140, high: 340 }, HT = function (def) { return def.hpx || TALL[def.tall] || 210; }, HTF = { columns: 1, line: 1, area: 1, combo: 1, pareto: 1, waterfall: 1, mix: 1, hist: 1, whisker: 1, stock: 1 };
  var LIVE = PORTAL.kpiLiveOf();
  if (!LIVE.hand) LIVE.hand = {};      // "Snap to columns" (plan step U4): one for every page, this device's choice
  if (PORTAL.kpiNames) { Object.keys(PORTAL.kpiNames).forEach(function (k) { LIVE.pages[k] = PORTAL.kpiNames[k]; }); PORTAL.kpiNames = null; }
  // What can be worked out of a KPI's figures. Each is a fixed rule; which ones a KPI can take is said by calcsFor().
  var CALC = { run: "Running total", share: "Share of the total", prev: "Change on the previous month", prevp: "Change on the previous month, in percent",
    yoy: "Change on the same month last year", yoyp: "Change on the same month last year, in percent", avg: "Average per month",
    ma3: "Moving average of 3 months", ma6: "Moving average of 6 months", ytd: "Year to date", ytdy: "Year to date on the year before" };
  var CALC1 = { avg: "Average per month", prev: "Latest month on the one before", prevp: "Latest month on the one before, in percent", yoy: "Year to date on last year", yoyp: "Year to date on last year, in percent" };
  var UNIT = env.unit || { amount: PORTAL.moneyWord(D && D.source), hours: "hour", people: "resource", projects: "project", ccs: "cost centre", lines: "line" };
  var DIMS = (C.month !== undefined ? [{ key: "month", label: "Month", many: "months" }] : []).concat(env.DIMS.filter(function (d) { return C[d.key] !== undefined; })), DIM = {};
  DIMS.forEach(function (d) { DIM[d.key] = d; });
  // the grouping a map draws: "country" on the built-in pages, the column of countries of a page from a file (observation 114)
  var CTRY = env.country && DIM[env.country] ? env.country : DIM.country ? "country" : "";
  // People, each counted once (the owner's rule): under these dimensions a person stands under one member only.
  var ONCE = env.once || { country: 1, place: 1, type: 1, coe: 1, work: 1, vendor: 1 };
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  // ---- controllers on a dashboard and the what-if cockpit (plan step CT1; the owner's observations 174, 238 and 288: "Adds on top,
  // saved with views"; "a slider moves cost, margin and headcount together, a dial sets the month for the page"). The rules are
  // PORTAL.dctl's; a controller is the slide's own (a tile holding it). What the controllers of the tab that shows hold is one more
  // value of the page's filters: every reading of the page's lines (`env.cur()`, wrapped once, here) hands `rows` that passed the
  // page's own filters AND that value; `every` (read by a tile with filters of its own) is left as it is. Worked out once a change
  // (`ctlPins`: a short signature of the controllers and where they stand), never a tile; the lines narrowed once a list of lines.
  //   ctlPage()   the page as the rules are asked it;  ctlLive() where a reader left each controller this visit (by its key)
  //   ctlKey(t)   a controller tile's key: its own id, or the one it shares with the controllers it is one with on other tabs
  //   ctlThing(t) its thing as it is drawn now;  ctlPins() -> { F, what, said, n }
  var CTLP = null, CTLS = { sig: null, pins: null, rows: null };
  function ctlPage() {
    if (CTLP) return CTLP;
    CTLP = { months: (X.M || []).slice(), monthName: function (k) { return X.monYear(k); }, dims: (env.DIMS || []).filter(function (d) { return C[d.key] !== undefined && D.dims[d.key]; }).map(function (d) { return { key: d.key, label: d.label, names: D.dims[d.key] }; }),
      measures: Object.keys(MEAS || {}).map(function (k) { var c9 = MEAS[k].col, e9 = null; if (c9 !== undefined) (D.rows || []).forEach(function (r) { var x = +r[c9]; if (isFinite(x)) e9 = e9 ? [Math.min(e9[0], x), Math.max(e9[1], x)] : [x, x]; }); var m9 = { key: k, label: MEAS[k].label }; if (e9) m9.ext = e9; return m9; }) };      // `ext`: a line's lowest and highest amount, a range's window of amounts (plan step CT3)
    return CTLP;
  }
  function ctlKey(t) { var DC = PORTAL.dctl, k = DC && t && t.ob && t.ob.sh ? DC.bond(t.ob) : ""; return k || (t ? t.id : ""); }
  function ctlLive() { var L = LIVE.ctl || (LIVE.ctl = {}); return L[view] || (L[view] = {}); }
  function ctlLiveOf(tiles) { var L = ctlLive(), out = {}; (tiles || []).forEach(function (t) { var v9 = t && t.kind === "ctl" ? L[ctlKey(t)] : undefined; if (typeof v9 === "number" || (Array.isArray(v9) && v9.length === 2)) out[t.id] = v9; }); return out; }      // two values for a range and a pad (plan steps CT3, CT6)
  function ctlTiles() { return (layout || []).filter(function (t) { return t && t.type === "kpi" && t.kind === "ctl" && t.ob; }); }
  function ctlThing(t) { var DC = PORTAL.dctl; return DC ? DC.thing(t, ctlLiveOf([t]), ctlPage()) || t.ob : t.ob; }
  function ctlPins() {
    var DC = PORTAL.dctl, ts = DC ? ctlTiles() : [], none = { F: {}, what: {}, said: [], n: 0 }; if (!ts.length) { CTLS.sig = ""; CTLS.pins = none; return none; }
    var off = !coreOk("ctl"), tab = tabNow(tabsOf()) || "", live = ctlLiveOf(ts), sig = (off ? "0" : "1") + "|" + tab + "|" + ts.map(function (t) { return t.id + ":" + (t.tab || "") + ":" + (t.hide ? 1 : 0) + ":" + t.ob.ck + ":" + JSON.stringify(t.dv || 0) + ":" + (live[t.id] == null ? "" : JSON.stringify(live[t.id])); }).join(";");
    if (CTLS.sig === sig && CTLS.pins) return CTLS.pins;
    var p = DC.pins(ts, live, ctlPage(), { tab: tab, off: off }); p.R = p.R || {}; p.n = Object.keys(p.F).length + Object.keys(p.what).length + Object.keys(p.R).length;
    CTLS = { sig: sig, pins: p, rows: typeof WeakMap === "function" ? new WeakMap() : null }; return p;
  }
  // what a saved view keeps of the controllers, cleaned ({ <tile id>: a name or a per cent }), and a view's positions put back
  function ctlCt(ct) { if (!ct || typeof ct !== "object" || Array.isArray(ct)) return null; var out = {}, n = 0; Object.keys(ct).slice(0, 40).forEach(function (k) { var v = ct[k]; if (!/^[A-Za-z][\w-]{0,39}$/.test(k)) return; if (typeof v === "number" && isFinite(v)) { out[k] = Math.max(-50, Math.min(50, Math.round(v))); n++; } else if (typeof v === "string" && v) { out[k] = v.replace(/[\u0000-\u001f<>]/g, " ").slice(0, 80); n++; } }); return n ? out : null; }
  function ctlView(v) {
    var L = LIVE.ctl || (LIVE.ctl = {}); L[view] = {}; if (!v || !v.ct || !PORTAL.dctl) return;
    var ts = (v.items || []).filter(function (t) { return t && t.kind === "ctl" && t.ob; }), put = PORTAL.dctl.viewPut(v.ct, ts, ctlPage());
    ts.forEach(function (t) { if (typeof put[t.id] === "number") L[view][ctlKey(t)] = put[t.id]; });
  }
  function ctlKeep(rows, but) {      // (`but`: a grouping the controllers do not narrow by here)
    var p = ctlPins(), no = [].concat(but || []); if (no.some(function (k) { return !!p.F[k]; })) return within(PORTAL.dctl.keep(rows, C, p.F, no));
    function within(l) { return PORTAL.dctl.within(l, p.R, function (r, k) { var c9 = MEAS[k] && MEAS[k].col; return c9 === undefined ? NaN : r[c9]; }); }
    if (!Array.isArray(rows) || (!Object.keys(p.F).length && !Object.keys(p.R).length)) return rows;
    var m = CTLS.rows, got = m ? m.get(rows) : null; if (got) return got;
    got = within(PORTAL.dctl.keep(rows, C, p.F)); if (m) m.set(rows, got); return got;      // and a window of amounts (plan step CT3)
  }
  // ---- tiles that follow a controller by themselves (plan step CT1c; the owner's observations 274 and 238: one core; "Adds on top").
  // The rule is the slide's: the tiles that follow and the controllers as they stand are handed to the motion engine
  // (PORTAL.dmove.follow), and each tile is drawn as that says (a chart from its description worn, `kpi0`; a block by its own mover,
  // `blockPaint`). Worked out once a change of the controllers or of what follows (a short signature, as `ctlPins`), never a tile.
  //   ctlFollow() -> null (nothing follows, or Motion or Controllers is switched off here) or { st: { tile id: what it shows now },
  //                  mo: { tile id: its motion }, ctl: { controller id: its thing as it stands }, lists: { tile id: { months, members } } }
  var FOLS = { sig: null, got: null };
  function ctlFollow() {
    var DM = PORTAL.dmove, DC = PORTAL.dctl, i, any = false; if (!DM || !DC || !DM.followers || !layout) return null;
    for (i = 0; i < layout.length; i++) if (layout[i] && layout[i].mo && layout[i].mo.by && layout[i].mo.by.d === "ctl") { any = true; break; }
    if (!any || !coreOk("ctl") || !coreOk("motion")) return null;
    var ts = ctlTiles(), live = ctlLiveOf(ts), page = ctlPage();
    var sig = ts.map(function (t) { return t.id + ":" + JSON.stringify(t.ob) + JSON.stringify(t.dv || 0) + ":" + (live[t.id] == null ? "" : live[t.id]); }).join(";") + "|" + layout.map(function (t) { return t && t.mo && t.mo.by && t.mo.by.d === "ctl" ? t.id + JSON.stringify(t.mo) + (t.dims || []).join() + (t.split || "") : ""; }).join("") + "|" + page.months.length + "|" + ((D && D.rows) || []).length;
    if (FOLS.sig === sig) return FOLS.got;
    var fols = DM.followers(layout), got = null;
    if (fols.length) {
      var mons = (DC.list({ d: "month" }, page) || { keys: [] }).keys.map(String), by = {}, lists = {}, mo = {}, ctl = {};
      ts.forEach(function (t) { by[t.id] = t; var q = ctlThing(t); if (q) { ctl[t.id] = Object.assign({}, q, { k: "ctl", id: t.id }); } });
      fols.forEach(function (f) {
        mo[f.id] = f.mo; if (f.k !== "chart") return;
        var L = { months: mons }, c = by[f.mo.by.id], d = null;
        if (f.mo.f.some(function (x) { return x.p === "member"; })) {      // the members it lights: the controller's own where it steps through the grouping the chart is drawn by, else the chart's
          for (i = 0; i < layout.length; i++) if (layout[i] && layout[i].id === f.id) d = layout[i];
          var g = c && c.dv && c.dv.d === "member" && d && Array.isArray(d.dims) && d.dims.length === 1 && d.dims[0] === c.dv.g && !d.split ? page.dims.filter(function (x) { return x.key === c.dv.g; })[0] : null;
          L.members = g ? (g.names || []).slice(0, DC.LIST).map(String) : d ? litCan(d).map(function (m) { return m[0]; }) : [];
        }
        lists[f.id] = L;
      });
      got = { st: DM.follow(fols, Object.keys(ctl).map(function (k) { return ctl[k]; }), lists), mo: mo, ctl: ctl, lists: lists };
    }
    FOLS = { sig: sig, got: got }; return got;
  }
  (function () {
    var cur0 = env.cur, range0 = env.rangeText; if (typeof cur0 !== "function") return;
    env.cur = function () {
      var c = cur0.apply(env, arguments); if (!c || !layout || !ctlPins().n || (!Object.keys(CTLS.pins.F).length && !Object.keys(CTLS.pins.R).length)) return c;
      var out = {}; Object.keys(c).forEach(function (k) { out[k] = c[k]; }); out.rows = ctlKeep(c.rows);
      if (typeof c.without === "function") out.without = function (d) { return ctlKeep(c.without(d)); };
      if (typeof c.without === "function") out.loose = function (d) { return ctlKeep(c.without(d), d); };      // under every filter and controller but what they say of one grouping (step FX14)
      // the page's lines without what the controllers say of one grouping (plan step CT1c: a tile that follows a controller by its
      // month takes its month from that controller; the page's filters and the cockpit's other pins still narrow it)
      out.free = function (d) { var F = CTLS.pins.F, F2 = {}, n = 0; if (!F[d]) return out.rows; Object.keys(F).forEach(function (k) { if (k !== d) { F2[k] = F[k]; n++; } }); return n ? PORTAL.dctl.keep(c.rows, C, F2) : c.rows; };
      return out;
    };
    // the page's own line of what it shows ("Jan to Dec 2026"): a month a controller holds is that line, a member is said after it
    env.rangeText = function () {
      var t = typeof range0 === "function" ? range0.apply(env, arguments) : "", p = layout ? ctlPins() : null; if (!p || !p.said.length) return t;
      var mon = p.said.filter(function (s) { return s.label === "Month"; })[0], rest = p.said.filter(function (s) { return s.label !== "Month" && s.label !== "What if"; }).map(function (s) { return s.label + ": " + s.value; });
      return [mon ? mon.value : t].concat(rest).filter(Boolean).join(" \u00b7 ");
    };
  })();
  function size(a) { return a ? Object.keys(a).length : 0; }
  function setOf(col) { return function (a, r) { a = a || {}; a[r[col]] = 1; return a; }; }
  function num(a) { return a || 0; }
  // a figure added exactly (plan step PF9, the owner's "Exactly right"): as whole ten-thousandths, the same sum in any order (PORTAL.exact)
  var XA = PORTAL.exact.add;
  // ---- what a KPI counts. sum: the groups add up to the total (so shares and pies make sense); ratio: worked out from the
  // totals of each group, never as an average of averages.
  // A page that is not built on the chargeback lines (a block of Operations KPIs) brings its own measures: env.measures.
  var MEAS = env.measures || {
    amount: { label: "Amount", sum: true, cur: true, col: C.amount, colsum: C.amount, add: function (a, r) { return XA(a, r[C.amount]); }, val: num, fmt: X.money, full: X.full },
    hours: { label: "Hours", sum: true, tail: " h", col: C.hours, colsum: C.hours, add: function (a, r) { return XA(a, r[C.hours]); }, val: num, fmt: function (v) { return X.grouped(v) + " h"; }, full: function (v) { return X.grouped(v) + " hours"; } },
    people: { label: "Resources", people: true, add: function (a, r) { a = a || {}; if (D.personIds[r[C.person]]) a[r[C.person]] = 1; return a; }, val: size, fmt: X.grouped, full: function (v) { return X.grouped(v) + (v === 1 ? " resource" : " resources"); } },
    rate: { label: "Cost per hour", ratio: true, add: function (a, r) { a = a || [0, 0]; if (r[C.hours] > 0) { a[0] = XA(a[0], r[C.amount]); a[1] = XA(a[1], r[C.hours]); } return a; },
      val: function (a) { return a && a[1] ? a[0] / a[1] : null; }, fmt: function (v) { return CUR + v.toFixed(1); }, full: function (v) { return CUR + v.toFixed(2) + " per hour"; } },
    projects: { label: "Projects", count: "project", add: setOf(C.project), val: size, fmt: X.grouped, full: function (v) { return X.grouped(v) + (v === 1 ? " project" : " projects"); } },
    ccs: { label: "Cost centres", count: "cc", add: setOf(C.cc), val: size, fmt: X.grouped, full: function (v) { return X.grouped(v) + (v === 1 ? " cost centre" : " cost centres"); } },
    lines: { label: "Lines", sum: true, one: true, add: function (a) { return (a || 0) + 1; }, val: num, fmt: X.grouped, full: function (v) { return X.grouped(v) + (v === 1 ? " line" : " lines"); } }
  };
  var M0 = MEAS.amount ? "amount" : Object.keys(MEAS)[0];
  // A reader's own ratio: any measure divided by any other, always worked out from the totals of each group.
  function nice(v) { return PORTAL.figures.nice(v, X.grouped); }
  function measure(mk, per) {
    var m = MEAS[mk], p = per ? MEAS[per] : null; if (!m || !p) return m;
    var cur = m.cur ? CUR : "", tail = m.tail || "";
    return { label: m.label + " per " + UNIT[per], ratio: true, join: !!(m.join || p.join),      // (a part joined from another page's data is never a kept sum: step SP3, as `cube` holds it for the measure alone)
      add: function (a, r) { a = a || [undefined, undefined]; a[0] = m.add(a[0], r); a[1] = p.add(a[1], r); return a; },
      val: function (a) { return a ? PORTAL.figures.worked("per", m.val(a[0]), p.val(a[1])) : null; },
      fmt: function (v) { return (v < 0 ? "-" : "") + cur + nice(v) + tail; }, full: function (v) { return (v < 0 ? "-" : "") + cur + nice(v) + tail + " per " + UNIT[per]; } };
  }
  // A reader's own formula of two measures: A minus B, A times B, A as a percent of B (A divided by B is "Divided by").
  // Always worked out from the totals of each group.
  function formula(def) {
    var a = MEAS[def.m], b = MEAS[def.mb], op = def.op, cur = op === "sub" && a.cur ? CUR : "", tail = op === "pct" ? "%" : op === "sub" ? (a.tail || "") : "";
    function f(v) { return (v < 0 ? "-" : "") + cur + nice(v) + tail; }
    return { label: a.label + " " + OPS[op] + " " + low(b.label), ratio: !(op === "sub" && a.sum && b.sum), sum: op === "sub" && !!a.sum && !!b.sum, made: true, join: !!(a.join || b.join),
      add: function (x, r) { x = x || [undefined, undefined]; x[0] = a.add(x[0], r); x[1] = b.add(x[1], r); return x; },
      val: function (x) { return x ? PORTAL.figures.worked(op, a.val(x[0]), b.val(x[1])) : null; }, fmt: f, full: f };
  }
  // How a KPI writes its figures, dates and text, as the cell formats of a spreadsheet (the owner: "currency or accounting...
  // left-aligned or right-aligned... for text, numbers, date"): nf (number, thousands, millions, currency, accounting: a figure below
  // zero in brackets, nothing as a dash), dec (decimals), df (how a month is written), align (text) and nalign (figures).
  var NFS = [["", "As the measure is"], ["num", "Number: 1,234"], ["k", "Thousands: 1.2K"], ["mil", "Millions: 1.23M"], ["cur", "Currency: " + CUR + "1,234"], ["acc", "Accounting: (" + CUR + "1,234)"]];
  var DFS = [["", "Standard"], ["mon", "Jan"], ["monyy", "Jan 26"], ["long", "January 2026"], ["num", "01/2026"], ["iso", "2026-01"]], MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], DF = "";
  function digits(a, dec) { var t = a.toFixed(dec).split("."); t[0] = t[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); return t.join("."); }
  function shaped(def, m) {                                          // the rule itself is PORTAL.exact.shape (step FX13), which a downloaded file writes by too
    var o = { nf: def.nf, dec: def.dec, cur: CUR, money: m.cur, tail: m.tail || "" }; if (!def.nf && (def.dec === "" || def.dec == null)) return null;
    return function (v) { return PORTAL.exact.shape(v, o); };
  }
  // a measure written as the chart's figures are (Millions, two decimals), for a form that reads measures of its own (step CP1b, point C43)
  // a form of size only on what adds up: a rate or a count of people in millions would say 0.00M
  function dressed(def, m) { var d9 = m && { nf: m.sum ? def.nf : "", dec: def.dec }, sh = m && shaped(d9, m), o = {}; if (!sh) return m; Object.keys(m).forEach(function (k) { o[k] = m[k]; }); o.fmt = sh; if (d9.nf) o.full = sh; o.shaped = true; return o; }
  function eff(def) {
    def = ways(def);
    var m = def.op && OPS[def.op] && MEAS[def.m] && MEAS[def.mb] ? formula(def) : measure(def.m, def.per); if (!m) return m;
    var sh = shaped(def, m); if (!def.uname && !def.unit && !sh) return m;
    var out = {}; Object.keys(m).forEach(function (k) { out[k] = m[k]; });
    if (def.uname) out.label = def.uname;
    if (def.unit && (def.op || def.per)) { out.fmt = out.full = function (v) { return (v < 0 ? "-" : "") + nice(v) + " " + def.unit; }; }
    if (sh) { out.fmt = sh; if (def.nf) out.full = sh; }
    return out;
  }
  function inner(def, over) { var o = { m: def.m, per: def.per, op: def.op, mb: def.mb, ag: def.ag, uname: def.uname, unit: def.unit, split: "", dims: [], sort: "value", twice: def.twice }; Object.keys(over).forEach(function (k) { o[k] = over[k]; }); return o; }
  // What a chart says in plain words (the owner chose "plain-words insights"): sentences of fixed patterns filled from the KPI's
  // own figures, under the chart. Rules only, the same figures give the same sentences: the largest and its share, the three
  // largest together, the largest change between the last two months, the latest month on the one before, the highest and lowest
  // month, and a month that stands far from the others (more than two standard deviations of the other months).
  var SAYS = {}, SAYF = { figure: 1, spark: 1, gauge: 1, bullet: 1, columns: 1, bars: 1, line: 1, area: 1, pie: 1, ring: 1, treemap: 1, table: 1, funnel: 1, pareto: 1, waterfall: 1, combo: 1, mix: 1, map: 1, radar: 1, heat: 1 };
  function byMonth(def, rows, m) {
    var ks = Object.keys(m.v1 || {}).filter(function (k) { return k !== "~" && m.v1[k] != null; }).sort(), out = [], f = m.m.fmt; if (ks.length < 2) return out;
    var last = ks[ks.length - 1], prev = ks[ks.length - 2], a = m.v1[prev], b = m.v1[last];
    out.push(X.monYear(last) + ": " + f(b) + (a ? ", " + (b >= a ? "up " : "down ") + X.pct(Math.abs(b / a - 1) * 100) + " on " + X.mon(prev) : "") + ".");
    if (ks.length >= 3) { var hi = ks[0], lo = ks[0]; ks.forEach(function (k) { if (m.v1[k] > m.v1[hi]) hi = k; if (m.v1[k] < m.v1[lo]) lo = k; }); if (hi !== lo) out.push("Highest in " + X.mon(hi) + " (" + f(m.v1[hi]) + "), lowest in " + X.mon(lo) + " (" + f(m.v1[lo]) + ")."); }
    if (ks.length >= 6) {
      var best = null; ks.forEach(function (k) {
        var rest = ks.filter(function (x) { return x !== k; }).map(function (x) { return m.v1[x]; }), mean = rest.reduce(function (p, c) { return p + c; }, 0) / rest.length, sd = Math.sqrt(rest.reduce(function (p, c) { return p + (c - mean) * (c - mean); }, 0) / rest.length);
        var z = sd ? Math.abs(m.v1[k] - mean) / sd : 0; if (z > 2 && mean && (!best || z > best.z)) best = { k: k, z: z, by: (m.v1[k] / mean - 1) * 100 };
      });
      if (best) out.push(X.mon(best.k) + " stands out: " + X.pct(Math.abs(best.by)) + (best.by >= 0 ? " above" : " below") + " the average of the other months.");
    }
    return out;
  }
  function insights(def, rows, q) {
    if (!def.say || !SAYF[def.form] || def.calc || def.multi) return;
    var out = [], flat = function (rs, dims) { return cube(rs, inner(def, { form: "bars", dims: dims }), 0, 0); };
    if (NODIM[def.form] || monthly(def)) { if (C.month !== undefined) out = byMonth(def, rows, NODIM[def.form] ? flat(rows, ["month"]) : q); }
    else {
      var all = flat(rows, def.dims), ks = all.keys1.filter(function (k) { return k !== "~" && all.v1[k] != null; }).sort(function (a, b) { return all.v1[b] - all.v1[a]; }), f = all.m.fmt, sums = adds(def) && all.total > 0;
      if (ks.length) out.push(String(text1(def, ks[0], true)) + " is the largest: " + f(all.v1[ks[0]]) + (sums ? ", " + X.pct(all.v1[ks[0]] / all.total * 100) + " of the total" : "") + ".");
      if (sums && ks.length >= 5) out.push("The three largest of " + ks.length + " together make up " + X.pct((all.v1[ks[0]] + all.v1[ks[1]] + all.v1[ks[2]]) / all.total * 100) + ".");
      if (C.month !== undefined && def.dims.indexOf("month") < 0) {
        var seen = {}; rows.forEach(function (r) { seen[r[C.month]] = 1; }); var ms = Object.keys(seen).sort();
        if (ms.length >= 2) {
          var ma = ms[ms.length - 2], mb = ms[ms.length - 1], qa = flat(rows.filter(function (r) { return r[C.month] === ma; }), def.dims), qb = flat(rows.filter(function (r) { return r[C.month] === mb; }), def.dims), top = null;
          ks.forEach(function (k) { if (qa.v1[k] == null || qb.v1[k] == null) return; var d = num(qb.v1[k]) - num(qa.v1[k]);      // (a month it has no row in is not one with 0: step FF3)
            if (d && (!top || Math.abs(d) > Math.abs(top.d))) top = { k: k, d: d }; });
          if (top) out.push("Largest change from " + X.mon(ma) + " to " + X.mon(mb) + ": " + String(text1(def, top.k, true)) + ", " + (top.d >= 0 ? "up " : "down ") + f(Math.abs(top.d)) + ".");
        }
      }
    }
    if (out.length) SAYS[def.id] = out;
  }
  var SPARK = ["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z", "M19 16l.7 2 .2.1 2 .7-2 .7-.2.1-.7 2-.7-2-.2-.1-2-.7 2-.7.2-.1z"];
  // What if (the owner chose "what-if scenarios"): sliders on a tile that say "this much more or less", and the tile shows what
  // its figures would then be, beside the real ones. An amount moves with its cost per hour and with its hours (two sliders);
  // any other measure has one. The scenario is each real figure times the sliders' factors: nothing is invented, and nothing
  // is kept: the page opens on the real figures.
  var WIF = { figure: 1, spark: 1, columns: 1, line: 1, area: 1, bars: 1, table: 1 }, WHATS = {};
  // On a page from a file (observation 114, the owner chose "Any two, you pick") the two sliders are two of its measures, which
  // the reader picks (`wa`, `wb`; the tile's own measure and the next one until then): the figure follows their product, as an
  // amount follows its cost per hour and its hours. With one measure there is one slider. The built-in pages stay as they were.
  function pickable() { return Object.keys(MEAS); }      // a price or a rate is a slider as well: more units at a higher price
  function twoOf(def) {
    var L = pickable(), a = L.indexOf(def.wa) >= 0 ? def.wa : L.indexOf(def.m) >= 0 ? def.m : L[0], b = L.indexOf(def.wb) >= 0 && def.wb !== a ? def.wb : L.filter(function (k) { return k !== a; })[0];
    return a && b ? [a, b] : null;
  }
  function leversOf(def) {
    var two = env.levers === "pick" ? twoOf(def) : null;
    if (two) return two.map(function (k) { return ["w:" + k, MEAS[k].label]; });
    return def.m === "amount" && MEAS.hours ? [["rate", "Cost per hour"], ["hours", "Hours"]] : [["all", MEAS[def.m] ? MEAS[def.m].label : "Figure"]];
  }
  function whatWhy(def) { return !WIF[def.form] ? "Not for this chart." : def.calc || def.per || def.op || def.split || def.multi || PORTAL.beside.on(def) ? "Not with a calculation, a split or small charts." : ""; }
  function signed(m, d) { return (d >= 0 ? "+" : "-") + m.fmt(Math.abs(d)); }
  function whatBar(def, live) {
    var w = LIVE.what[live] || {}, kids = [h("span", { cls: "wg-wlab" }, [X.icon(["M4 18l5-6 4 3 7-9", "M15 6h5v5"]), "What if"])], any = false;
    leversOf(def).forEach(function (L) {
      var v = +w[L[0]] || 0; if (v) any = true;
      var out = h("output", { text: (v > 0 ? "+" : "") + v + "%" }), inp = h("input", { type: "range", min: "-50", max: "50", step: "1", value: String(v), "aria-label": L[1] + ", change in percent", style: "--p:" + (v + 50) + "%" });
      inp.addEventListener("input", function () { var x = +inp.value; out.textContent = (x > 0 ? "+" : "") + x + "%"; inp.style.setProperty("--p", (x + 50) + "%"); });
      inp.addEventListener("change", function () { var o = LIVE.what[live] || (LIVE.what[live] = {}); o[L[0]] = +inp.value; if (!leversOf(def).some(function (K) { return o[K[0]]; })) delete LIVE.what[live]; env.render(); });
      kids.push(h("label", { cls: "wg-lever" + (v ? " on" : "") }, [h("span", { text: L[1] }), inp, out]));
    });
    if (any) { var rs = h("button", { type: "button", cls: "wg-wreset", text: "Reset", title: "Back to the real figures" }); rs.addEventListener("click", function () { delete LIVE.what[live]; env.render(); }); kids.push(rs); }
    return h("div", { cls: "wg-what" + (any ? " on" : "") }, kids);
  }
  function signedOf(m) { return m.sgn ? m : { label: m.label, sgn: 1, fmt: function (v) { return (v >= 0 ? "+" : "-") + m.fmt(Math.abs(v)); }, full: function (v) { return (v >= 0 ? "+" : "-") + m.full(Math.abs(v)); } }; }
  var PCT = { label: "Share", fmt: function (v) { return X.pct(v); }, full: function (v) { return X.pct(v) + " of the total"; } };
  var SPCT = { label: "Change", sgn: 1, fmt: function (v) { return (v >= 0 ? "+" : "-") + X.pct(Math.abs(v)); }, full: function (v) { return (v >= 0 ? "+" : "-") + X.pct(Math.abs(v)); } };
  function base(def) { def = ways(def); var m = MEAS[def.m]; return !def.per && !def.op && !!m && !!(m.sum || (m.people && def.dims.every(function (k) { return ONCE[k]; }))); }
  // the calculations a description can take, as [key, name]
  function calcsFor(d) {
    d = ways(d); var m = eff(d), out = [["", "None"]], add = function (k, names) { out.push([k, (names || CALC)[k]]); }; if (!m) return out;
    if ((d.form === "figure" || d.form === "gauge") && !DIM.month) return out;
    if (d.form === "figure" || d.form === "gauge") { if (MEAS[d.m].sum && !d.per && !d.op) add("avg", CALC1); ["prev", "prevp", "yoy", "yoyp"].forEach(function (k) { add(k, CALC1); }); return out; }
    if (!{ columns: 1, bars: 1, line: 1, area: 1, table: 1 }[d.form] || d.split || PORTAL.beside.on(d)) return out;
    if (timely(d)) { add = function (k) { out.push([k, calcWord(d, k)]); };      // (by a quarter, a week ...: the same calculations, none naming the month)
      if (MEAS[d.m].sum && !d.per && !d.op) { add("run"); add("ytd"); } if (d.form !== "bars") ["prev", "prevp", "yoy", "yoyp"].forEach(function (k) { add(k); }); add("ma3"); add("ma6"); if (MEAS[d.m].sum && !d.per && !d.op && d.form !== "bars") add("ytdy"); }
    if (base(d) && d.dims.length) add("share");
    return out;
  }
  function adds(def) { def = ways(def); var m = MEAS[def.m]; return !def.per && !def.op && !def.calc && !!(m.sum || (m.people && !def.twice && def.dims.every(function (k) { return ONCE[k]; }))); }      // do the groups add up to the total?

