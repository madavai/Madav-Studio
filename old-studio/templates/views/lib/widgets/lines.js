  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: ALIGNS, apart, auto, bareCur, blanks, chooser, clean, click, click0, click1, colours, cube, CUBES, fits, formWhy, hidOf, isOn, keyFn, KNOW,
    LAG, legend, LENS, lensMake, litOn, litting, low, lword, mbOf, mbOn, monthly, monthSeen, newId, on1, ordName, OVER, own, OWNIO, parts, parts2,
    pick, picks2, press, ruleBy, ruleIo, ruleSays, show, swatch, text, text1, titled, titleSay, titleWay, under, wearIn, whole, winKeep, yearBack,
    yearPut
  offers on PORTAL: nothing
  uses model.js: base, C, calcsFor, ctlPage, CTRY, D, DF, DFS, DIM, DIMS, DRILLF, eff, env, FORMS, h, has, inner, KINDS, LIVE, M0, MEAS, MI, MODEF,
    MONTHS, MULTIF, NDIM, NDIMP, NFS, NMORE, NMOREP, NODIM, num, ONCE, ONE, OPS, PAL, REST, ROWS, SEP, size, TALL, TOPF, TOPS, TRENDF, TWO, view, WS,
    X, XA
  uses times.js: calcWord, isT, SYF, timed, timely, tmFn, tmG, tmGroup, tmPairs, tmRaw, tmSy
  uses ways.js: ways, wyClean, wyKnow
  uses forms.js: CFS, PAS, STEER, steered
  uses pivots.js: pvFig, pvIn, pvWhy, VDIMS
  uses more.js: figClean, keysClean
  uses cforms.js: cfClean, cfFits, cfWhy
  uses kpi.js: apply, atOf, can, CMPAGE, CMPS, copy, derive, layout, tabName
  uses reading.js: bookData
  uses markmenu.js: markOf
  uses standing.js: standKey
  uses window.js: fxClean, partNew, THING, thingClean, thingName, thingSays
  uses on PORTAL dsteps.js: dsteps
  uses on PORTAL tables.js: tables
  uses on PORTAL sviews.js: sviews
  uses on PORTAL figures.js: figures
  uses on PORTAL goal.js: goal
  uses on PORTAL tablook.js: tablook
  uses on PORTAL ledger.js: ledger
  uses on PORTAL columns.js: columns
  uses on PORTAL plot.js: plot
  uses on PORTAL order.js: order
  uses on PORTAL partcol.js: partCol
  uses on PORTAL beside.js: beside
  uses on PORTAL axes.js: axes
  uses on PORTAL dctl.js: dctl
  uses on PORTAL dmove.js: dmove
  set by forms.js: LENS. Why: lent while a sticker asks which months a chart counts, under the view it stands in, then given back. Taken apart: the
    view is handed to `own`, or lent by one function that gives it back.
  set by kpi.js: KNOW. Why: while one chart is drawn it says which chart that is and which lines it counts, so that its marks can be asked later.
    Taken apart: the drawing hands it to its marks.
  set by kpi.js: LAG. Why: on while a chart is drawn a year back under this year's months, so that its months are named by the year before. Taken
    apart: the drawing says so to whoever writes a month.
  set by reading.js: LENS. Why: lent each time a figure is asked for a slide or another page (its members, its working, its drawing, its lines), under
    that view, then given back. Taken apart: as for forms.js, one way of lending for all.
  set by noted.js: LENS. Why: lent while a chart is drawn dry to gather its figures by period, then given back. Taken apart: as for forms.js.
  set by markmenu.js: LENS. Why: put back, for one press on a mark, to the view the chart was drawn under, then given back. Taken apart: as for
    forms.js.
  set by markmenu.js: OVER. Why: put back, for one press on a mark, to the filter that lay over the tile as it was drawn, then given back. Taken
    apart: it is lent together with LENS, by one function.
  */
  // ---- a description, made safe: whatever was kept (an older version, a file changed by hand) comes out as a description
  // with known fields only. What it then cannot show is said by fits().
  // any shape as a window on a dashboard (plan steps SH8 and SH4; observation 274): a chart tile and a block tile keep a window (`wn`) and
  // how what shows through stands (`wo`), cleaned by the canvas's one rule of a window (`PORTAL.canvas.win`), as a slide's chart and block
  function winKeep(out, d, can) {
    var W = PORTAL.canvas && PORTAL.canvas.win; if (!can || !W || !d || typeof d.wn !== "object") return out;
    var wn = W.clean(d.wn); if (wn) { out.wn = wn; var wo = W.move(d.wo); if (wo) out.wo = wo; } return out;
  }
  // what a tile wears over its drawing, each cleaned by its own rule, for every kind of tile alike (a chart, one of another source, a page's standard tile): its
  // notes pinned to its points (plan step Y2), then and now (Y5) and, on a chart, play through time (Y4) and its matter (plan rows AL1, BL1, BL8). An
  // ordinary chart's cleaner did not know the last two, so both were gone once the app was read again (F682)
  function wearIn(o, d, chart) {
    var W = [["co", PORTAL.callouts], ["tn", PORTAL.thenNow]].concat(chart ? [["tp", PORTAL.timePlay], ["mt", PORTAL.matter]] : []);
    W.forEach(function (x) { var v = d[x[0]] && x[1] ? x[1].clean(d[x[0]]) : null; if (v) o[x[0]] = v; }); return o;
  }
  // What a chart kept before step CP1b said that its form did nothing with (point C43: it acts since): such a chart opens as it was. `act`: 1 on one whose choices were made since,
  // set where a choice or a form is pressed (setKey, asForm); without it those choices are not read, so the panel shows what the chart does. What a figure's typed words are is kept
  var IDLE = { lines: ["nf", "dec"], keys: ["nf", "dec", "sort"], figs: ["nf", "dec"], score: ["nf", "dec"], waterfall: ["tall"], bridge: ["tall"] }, ALIGNS = { figure: 1, spark: 1, table: 1, pivot: 1, text: 1 };
  function idleOut(d) {
    var l = IDLE[d.form]; if (d.act || !l || !l.some(function (k) { return d[k] && !(k === "sort" && (d.so || d.sort === "value")); })) return d;
    var o = {}; Object.keys(d).forEach(function (k) { if (l.indexOf(k) < 0 || (k === "sort" && d.so)) o[k] = d[k]; }); return o;
  }
  function actKeep(out, d) { if (d.act && ((IDLE[out.form] || []).some(function (k) { return k === "sort" ? out.sort !== "value" && !out.so : out[k]; }) || (out.align && !ALIGNS[out.form]) || (out.figs || []).some(function (f) { return f.note; }))) out.act = 1; }
  function clean(d) {
    d = partNew(d && typeof d === "object" ? d : {});      // a tile of words or a picture kept before is read into the one text or picture (plan step OL2)
    if (String(d.form) === "pivot") d = pvIn(d);      // a pivot's four boxes, and its slots written from them (step PT1)
    d = idleOut(d); if (d.form !== "text") wyKnow(d);
    var out = { id: /^[\w-]{1,40}$/.test(String(d.id || "")) ? String(d.id) : newId(), type: "kpi", form: String(d.form || "columns"), m: String(d.m || M0),
      dims: [], split: d.split ? String(d.split) : d.by2 ? String(d.by2) : "", title: String(d.title || "").replace(/\s+/g, " ").trim().slice(0, 80),
      n: ROWS.indexOf(+d.n) >= 0 ? +d.n : 0, sort: d.sort === "name" || d.sort === "data" ? d.sort : "value", size: WS.indexOf(d.size) >= 0 ? d.size : "w6", f: {},
      per: d.per ? String(d.per) : "", m2: d.m2 ? String(d.m2) : "", calc: d.calc ? String(d.calc) : "", limit: !!d.limit, look: d.look === "3d" ? "3d" : "",
      target: d.target === "" || d.target == null || !isFinite(+d.target) ? null : +d.target,
      mode: d.mode === "full" || d.mode === "side" ? d.mode : "", top: TOPS.indexOf(+d.top) >= 0 || (+d.top >= 1 && +d.top <= 60 && Math.round(+d.top) === +d.top) ? +d.top : 0, rank: !!d.rank, op: OPS[d.op] ? String(d.op) : "", mb: d.mb ? String(d.mb) : "",
      uname: String(d.uname || "").replace(/\s+/g, " ").trim().slice(0, 30), unit: String(d.unit || "").replace(/\s+/g, " ").trim().slice(0, 8),
      drill: !!d.drill, slice: d.slice ? String(d.slice) : "", tall: TALL[d.tall] ? String(d.tall) : "", note: String(d.note || "").replace(/[ \t]+/g, " ").trim().slice(0, 600) };
    // a gauge or a bullet kept from before with a comparison that left the code (step BU1) and no Target of its own: nothing to measure
    // against is left, so it opens as a big figure of the same measure, months, filters and title
    if (d.vs && (out.form === "gauge" || out.form === "bullet") && !(out.target > 0)) out.form = "figure";
    if (out.form === "text" && (KINDS[d.kind] || d.kind === "chart" || d.kind === "lchart" || d.kind === "block")) {      // "chart": a place a template keeps for a chart still to choose (piece 8)
      out.kind = String(d.kind); if (d.ph) out.ph = 1;                // ph: its words are a template's hints, until something is written
 out.note = String(d.note || "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim().slice(0, 2000); out.val = String(d.val || "").replace(/\s+/g, " ").trim().slice(0, 24);
      if (/^[\w-]{1,60}$/.test(String(d.to || ""))) out.to = String(d.to);      // the page of the portal this component leads to
      if (THING[out.kind] && d.ob) { var ob0 = thingClean(d.ob, out.kind); if (ob0) { out.ob = ob0; out.note = ""; out.val = ""; delete out.to; if (out.kind === "text") out.title = thingName(ob0); if (out.kind === "ctl") { var dv0 = PORTAL.dctl ? PORTAL.dctl.dv(d.dv, ctlPage()) : null; if (dv0 && PORTAL.dctl.fits(ob0.ck, dv0.d)) out.dv = dv0; out.title = ob0.nm || ""; } } }      // the one text, the one picture: the canvas's own thing, cleaned by the canvas's rule
      if (out.kind === "table" && d.tb && PORTAL.canvas && PORTAL.canvas.table) { var tb0 = PORTAL.canvas.obj(Object.assign({}, d.tb, { k: "table", x: 0, y: 0 }), "slide"); if (tb0 && tb0.k === "table") { delete tb0.on; out.tb = tb0; if (d.fd) out.fd = 1; } }      // the one table (step N15e): cleaned by the canvas's table rule
      if (out.kind === "block") { var bk0 = PORTAL.blocks ? PORTAL.blocks.tile(d.bk) : null; if (bk0) out.bk = bk0; }      // a living block (plan step LD1): its values cleaned by the blocks' own rule
      if (out.kind === "lchart") { var lk0 = PORTAL.tables.link(d.lk); if (lk0) out.lk = lk0; }      // a linked chart: the table tile it follows, its form, title and colour (plan step U3c)
    }
    if (!out.op) out.mb = ""; else out.per = "";
    var go0 = PORTAL.goal.clean(d); Object.keys(go0).forEach(function (k) { out[k] = go0[k]; });      // a figure's goal, size and what it is compared with (step GF1)
    out.nf = NFS.some(function (x) { return x[0] === d.nf; }) ? d.nf : ""; out.dec = d.dec === 0 || d.dec === "0" || d.dec === "1" || d.dec === "2" || d.dec === 1 || d.dec === 2 ? String(d.dec) : "";
    out.df = DFS.some(function (x) { return x[0] === d.df; }) ? d.df : ""; out.align = d.align === "l" || d.align === "c" || d.align === "r" ? d.align : ""; out.nalign = d.nalign === "l" || d.nalign === "c" || d.nalign === "r" ? d.nalign : "";
    out.pas = PAS.some(function (x) { return x[0] === d.pas; }) && out.form === "pivot" ? d.pas : ""; out.cf = CFS.some(function (x) { return x[0] === d.cf; }) && out.form === "pivot" ? d.cf : "";
    var tab9 = tabName(d.tab); if (tab9) out.tab = tab9; if (d.hide) out.hide = 1;      // hidden in the list of everything (plan step U3)
    winKeep(out, d, out.form !== "text" || out.kind === "block");     // a chart's or a block's window (plan step SH4, the dashboard part of SH8)
    var sw0 = PORTAL.dsteps.shows(d.shows); if (sw0) { out.shows = sw0; var se0 = PORTAL.dsteps.enter(d.se); if (se0) out.se = se0; var pk0 = PORTAL.canvas && PORTAL.canvas.partClean ? PORTAL.canvas.partClean(d.pk, sw0) : null; if (pk0) out.pk = pk0; } wearIn(out, d, out.form !== "text");      // the parts a step points at (plan step ST2)      // the steps it shows in (plan step U6)
    if (d.ttr) out.ttr = 1;      // its title was said to be right (step CD1: `oddOf`)
    out.say = !!d.say; if (d.chg && out.form === "spark") out.chg = 1; out.what = !!d.what;
    if (d.hd === "what" || d.hd === "pour") out.hd = d.hd; if (d.sl === 1 || d.sl === true || d.sl === "1") out.sl = 1;      // a drag on a mark (plan steps CT4, TD3), the chart steers the page (CT7)
    if (out.form !== "text" && PORTAL.stickers) { var sk0 = PORTAL.stickers.keep(d.sk, out); if (sk0.length) out.sk = sk0; }      // the stickers it wears (plan step TD4): kept only while what each set still holds
    if (out.form !== "text" && d.bd && PORTAL.board) { var bd0 = PORTAL.board.clean(d.bd); if (bd0) out.bd = bd0; }      // drawn as a board to decide at (plan step TD6): its columns and their rules
    out.wa = out.what && MEAS[d.wa] ? String(d.wa) : ""; out.wb = out.what && MEAS[d.wb] && d.wb !== d.wa ? String(d.wb) : "";      // the two measures of the what-if on a page from a file (observation 114)
    if (atOf(d.at)) out.at = atOf(d.at); if (d.over && out.at) out.over = 1;
    if (d.zn && out.over && d.ob && d.ob.k === "shape") out.zn = 1;      // a zone (plan step OL-3d; the owner's observation 288, use 4, "shapes as zones"): a shape's tile that stands behind the tiles laid on it
    out.memo = String(d.memo || "").replace(/\s+/g, " ").trim().slice(0, 400); out.hpx = +d.hpx >= 100 && +d.hpx <= 700 ? Math.round(+d.hpx) : 0;
    if (out.form === "timeline") { out.dims = DIM.month ? ["month"] : out.dims; out.split = ""; }
    out.mz = MEAS[d.mz] ? String(d.mz) : ""; out.lab = d.lab === "off" || d.lab === "none" ? d.lab : ""; out.leg = d.leg === "a" || d.leg === "l" || d.leg === "r" || d.leg === "off" ? d.leg : ""; out.grid = !!d.grid; out.sc = d.sc === "fit" || d.sc === "log" ? d.sc : "";
    out.colors = {}; if (d.colors && typeof d.colors === "object") Object.keys(d.colors).slice(0, 60).forEach(function (nm) { if (nm.length <= 120 && /^#[0-9a-f]{6}$/i.test(String(d.colors[nm]))) out.colors[nm] = String(d.colors[nm]); });
    var lit = []; if (Array.isArray(d.lit)) d.lit.slice(0, 60).forEach(function (nm) { nm = String(nm); if (nm.length <= 120 && lit.indexOf(nm) < 0) lit.push(nm); }); if (lit.length) out.lit = lit;      // the members it lights (a chart on a slide)
    out.as0 = d.as0 === "line" || d.as0 === "area" ? d.as0 : "columns"; out.more = []; var ta9 = null;
    (Array.isArray(d.more) ? d.more : []).slice(0, out.form === "pivot" ? NMOREP : NMORE).forEach(function (L, i) { if (L && typeof L === "object" && L.m) out.more.push({ m: String(L.m), as: L.as === "columns" || L.as === "area" ? L.as : "line", axis: L.axis === "r" ? "r" : "l", goal: L.goal === "" || L.goal == null || !isFinite(+L.goal) ? null : +L.goal, low: !!L.low }); if (+d.ta === i + 1) ta9 = out.more[out.more.length - 1]; });
    out.cmp = CMPS.some(function (x) { return x[0] === d.cmp; }) && out.form === "bridge" ? d.cmp : ""; if (out.cmp === "pick" && !CMPAGE && Array.isArray(d.two) && d.two.length === 2 && d.two.every(function (x) { return /^\d{4}-\d\d$/.test(String(x)); })) out.two = d.two.map(String); if (out.form === "figs") { out.figs = figClean(d.figs, out.m); out.size = "w12"; }      // figures in a row (plan step OL-5): each a calculation named as values
    if (out.form === "lines") { var lc0 = (Array.isArray(d.cols) ? d.cols : []).map(String).filter(function (k, i, a) { return /^[\w-]{1,24}$/.test(k) && a.indexOf(k) === i; }).slice(0, 30); if (lc0.length) out.cols = lc0; if (/^[\w-]{1,24}$/.test(String(d.lsort || ""))) out.lsort = String(d.lsort); }      // every line: its columns in order, the one it is sorted by
    if (d.twice) out.twice = 1; if (d.count && !NODIM[out.form]) out.count = 1;
    if (d.xf && typeof d.xf === "object") { var xf0 = {}; Object.keys(d.xf).slice(0, 10).forEach(function (k) { if (!Array.isArray(d.xf[k])) return; var vs = d.xf[k].map(String).filter(function (v, i, a) { return v.length <= 120 && a.indexOf(v) === i; }).slice(0, 100); if (vs.length) xf0[k] = vs; }); if (Object.keys(xf0).length) out.xf = xf0; }      // members left out by name, under the page's filters still (plan step OL-5)
    if (Array.isArray(d.lo) && MEAS[d.lo[0]] && +d.lo[1] > 0 && isFinite(+d.lo[1])) out.lo = [String(d.lo[0]), +d.lo[1]];      // members with less than a figure of another measure are left out (a rate of a handful of hours says nothing)
    if (out.form === "keys") { var kc0 = keysClean(d.cols); if (kc0.length) out.cols = kc0; if (d.run) out.run = 1; }      // a list of members: its columns; run: a member runs from its first month to its last (a project), else it is counted month by month (a person)
    if (out.form === "bridge" && d.list) out.list = 1; if (out.form === "table") { var xm0 = (Array.isArray(d.xm) ? d.xm : []).map(String).filter(function (k, i, a) { return MEAS[k] && a.indexOf(k) === i; }).slice(0, 4); if (xm0.length) out.xm = xm0; if (d.chg && !out.chg) out.chg = 1; Object.assign(out, PORTAL.tablook.clean(d)); } else if (PORTAL.beside.FORMS[out.form]) { var xb0 = PORTAL.beside.keep(d.xm, out.m, function (k) { return !!MEAS[k]; }); if (xb0.length) { out.xm = xb0; out.calc = ""; } }      // list: its changes as a list with a pager (plan step OL-5)
    out.trend = d.trend === "line" || d.trend === "3" || d.trend === "6" ? d.trend : ""; out.multi = d.multi ? String(d.multi) : "";
    if (d.f && typeof d.f === "object") Object.keys(d.f).slice(0, 20).forEach(function (k) {
      if (!Array.isArray(d.f[k])) { var rl = PORTAL.filters.rule(d.f[k]) ? PORTAL.filters.clean(d.f[k]) : null; if (rl) out.f[k] = rl; return; }      // a rule (step FL1)
      var seen = {}, vals = d.f[k].map(String).filter(function (v) { if (seen[v]) return false; seen[v] = 1; return true; }).slice(0, 500);
      if (vals.length) out.f[k] = vals;
    });
    if (d.ap && Object.keys(out.f).length) out.ap = 1;      // it stands apart: the page's filters pass it by (step FL1b)
    // up to five dimensions in all, the one that splits (colours, or the columns of a table) included; none twice
    var nd = out.form === "pivot" ? NDIMP : NDIM;
    (Array.isArray(d.dims) ? d.dims : d.by ? [d.by] : []).forEach(function (k) { k = String(k); if (out.dims.indexOf(k) < 0 && out.dims.length < nd) out.dims.push(k); });
    var sy9 = !!d.sy && !!out.split && out.dims.length === 1 && out.dims[0] === out.split && !!SYF[out.form];      // Year in the colours beside its own date (point C40)
    if (ONE[out.form] || (out.dims.indexOf(out.split) >= 0 && !sy9)) out.split = ""; if (sy9 && out.split) out.sy = 1;
    if (out.split && out.dims.length >= nd) out.dims.length = nd - 1;
    if (out.form === "pivot" && d.pv) out.pv = d.pv;
    if (d.pg && typeof d.pg === "object" && out.form !== "pivot" && out.form !== "text") { var pg9 = {}; out.dims.concat(out.split || []).forEach(function (k) { var g = has(d.pg, k) ? String(d.pg[k]) : ""; if (/^[yqmwd]$/.test(g) && !(g === "m" && k === "month") && !(g === "y" && out.sy)) pg9[k] = g; }); if (Object.keys(pg9).length) out.pg = pg9; }      // a date by its week, quarter ... (point C2)
    if (out.form !== "text") wyClean(out, d);      // its values as an average, a count ... (point C3)
    if (out.form !== "text" && out.form !== "pivot") { var pc9 = PORTAL.partCol.clean(d); if (pc9.pc) out.pc = pc9.pc; if (pc9.tones) out.tones = pc9.tones; }      // the colour of one part (point C41)
    if (NODIM[out.form]) out.dims = []; if (out.form === "timeline" && DIM.month) out.dims = ["month"];      // it runs over the months alone, whatever the chart before it had
    var od9 = out.form === "text" || out.form === "pivot" ? {} : PORTAL.order.clean(Object.assign({}, d, { top: out.top }), function (k) { return !!MEAS[k]; }); Object.keys(od9).forEach(function (k) { out[k] = od9[k]; });      // by another figure, by hand, turned round (step CP1b, point C7)
    if (out.form === "pareto" || (out.form === "funnel" && !out.so)) { out.sort = "value"; ["up", "so", "sb", "hand"].forEach(function (k) { delete out[k]; }); }
    if (out.form !== "mix" && out.form !== "pivot" && out.form !== "score") out.more = []; if (out.form !== "mix") out.as0 = "columns";
    out.more = out.more.filter(function (L) { return L.m !== out.m; });
    if (out.form === "mix" || out.form === "combo") {      // its two scales, and which of its figures the trend stands on (step R-Drawn-3): the figure gone, its trend goes with it
      var ax9 = PORTAL.axes.clean(d.ax), t9 = !out.trend || !(+d.ta > 0) ? 0 : out.form === "combo" ? 1 : out.more.indexOf(ta9) + 1; if (ax9) out.ax = ax9; if (t9) out.ta = t9; else if (+d.ta > 0) out.trend = "";
    }
    if (out.xm && out.form !== "table" && (out.split || !PORTAL.beside.on(out))) delete out.xm; var par = out.split || PORTAL.beside.on(out);      // several measures beside each other are colours, as a split is
    if (!TRENDF[out.form] || par) out.trend = ""; if (!MULTIF[out.form] || par || out.dims.indexOf(out.multi) >= 0) out.multi = "";
    if (out.multi) { out.drill = false; out.trend = ""; }
    if (!out.split || out.sy || !MODEF[out.form] || (out.mode === "side" && out.form !== "columns")) out.mode = "";
    if (d.sln && out.form === "columns" && out.split && out.mode !== "full") out.sln = String(d.sln).slice(0, 120);      // the one member drawn as a line while the others stay columns (step R-Drawn-3)
    if (!TOPF[out.form]) { out.top = 0; } if (out.form !== "bars" && out.form !== "table") out.rank = false;
    if (!DRILLF[out.form] || out.dims.length < 2) out.drill = false; if (out.form === "text" || out.dims.indexOf(out.slice) >= 0 || out.slice === out.split) out.slice = "";
    cfClean(out, d);      // what a form of step CP2 keeps
    if (!(THING[out.kind] && out.ob)) { var fx1 = fxClean(d.fx); if (fx1) out.fx = fx1; } else delete out.fx;
    // what it follows and its recipes (plan step OL-3; the owner's observations 247 and 253): the same values a slide's thing keeps,
    // cleaned by the motion engine's and the recipes' own cleaners for the thing this tile is (PORTAL.dmove asks them)
    if ((d.mo || d.rc || d.on) && PORTAL.dmove) { var mv0 = PORTAL.dmove.clean(Object.assign({}, out, { mo: d.mo, rc: d.rc, on: d.on })); if (mv0.mo) out.mo = mv0.mo; if (mv0.rc) out.rc = mv0.rc; if (mv0.on) out.on = mv0.on; }      // a tile's look: its box and its title (a tile of the one text or picture wears its thing's own, plan step OL2)
    if (out.form !== "text") actKeep(out, d);
    return out;
  }
  var idN = 0;
  function newId() { return "k" + Date.now().toString(36) + (idN++).toString(36) + Math.random().toString(36).slice(2, 5); }      // (the last three: two tabs that add a tile in one moment, step HF13)
  // Why a form cannot show a measure ("" = it can).
  function formWhy(form, def) {
    var m = eff(def); if (!m) return ""; if (cfWhy(form)) return cfWhy(form);
    if (m.ratio && (form === "pie" || form === "ring" || form === "treemap" || form === "pie2")) return m.label + " is not a share of a whole, so it cannot be a " + (form === "treemap" ? "tree map" : form === "pie2" ? "pie" : form) + ".";
    if (m.ratio && form === "funnel") return m.label + " has no stages that narrow, so it cannot be a funnel.";
    if (m.ratio && def.split && !tmSy(def) && !def._sy && ((form === "columns" && def.mode !== "side") || form === "area")) return m.label + " cannot be stacked. Split by a dimension, it can be columns side by side, bars, a line or a table.";
    return "";
  }
  // Why a description cannot be drawn ("" = it can).
  function fits(def) {
    if (!FORMS.some(function (f) { return f[0] === def.form; })) return "This kind of chart is not known here.";
    if (def.form === "text" && def.kind === "chart") return "Choose the chart: from figures of your own or from a page of the portal.";
    if (def.form === "text" && def.kind === "lchart") return def.lk ? "" : "The table this chart was drawn from was removed.";
    if (def.form === "text" && def.kind === "block") return def.bk ? "" : "This living block could not be read.";
    if (def.form === "text" && (def.kind === "shape" || def.kind === "icon")) return def.ob ? "" : "Choose a shape.";
    if (def.form === "text" && def.kind === "ctl") return def.ob ? "" : "Choose a controller.";
    if (def.form === "text") return def.kind === "text" ? (thingSays(def.ob) ? "" : "Write a text.") : def.kind === "pic" ? (def.ob ? "" : "Choose a picture.") : def.kind === "table" ? (def.tb ? "" : "Fill in the table: its headings in the first row.") : "Write a text.";
    def = ways(def); if (!MEAS[def.m]) return "Its measure is not in this data.";
    var mx = [def.m, def.op && def.mb, def.per, TWO[def.form] && def.m2, def.form === "bubble" && def.mz].concat(def.form === "mix" ? (def.more || []).map(function (L) { return L.m; }) : []).filter(function (k) { return k && MEAS[k] && MEAS[k].mixed; })[0];
    if (mx) return MEAS[mx].label + " holds more than one unit (" + MEAS[mx].mixed.join(", ") + "), so it is not added up. Column kinds can make it a grouping.";      // (step SV1, F141; the way on: step RD1)
    if (def.op && (!MEAS[def.mb] || def.mb === def.m)) return "Choose the second measure of the formula.";
    if (def.op && (MEAS[def.m].ratio || MEAS[def.mb].ratio)) return "Cost per hour is already one figure divided by another, so it cannot go into a formula.";
    if (def.slice && !DIM[def.slice]) return "The dimension of its own filter is not in this data.";
    if (def.form === "bridge" && def.list && C.month === undefined) return "What changed needs months in the data.";      // as a list every member's own change is read, so a count of people can be compared too (plan step OL-5)
    if ((def.form === "fcast" || (def.form === "bridge" && !def.list)) && (C.month === undefined || def.per || def.op || !MEAS[def.m].sum)) return (def.form === "fcast" ? "A forecast" : "What changed") + " needs months and a measure that adds up from month to month, such as an amount or hours.";
    if (def.form === "flow" && C.month === undefined) return "Started and stopped needs months in the data.";
    if ((def.form === "keys" || def.form === "flow") && def.dims.length !== 1) return "Choose the one dimension whose members it lists.";
    if (def.form === "bridge" && (def.dims.length !== 1 || def.dims[0] === "month")) return "Choose one dimension to explain the change by, other than the month.";
    if (!NODIM[def.form] && !def.dims.length && def.form !== "pivot") return "Choose a dimension.";
    if (def.dims.some(function (k) { return !DIM[k]; })) return "One of its dimensions is not in this data.";
    if (def.split && !DIM[def.split]) return "The dimension it is split by is not in this data.";
    if (def.split && def.dims.indexOf(def.split) >= 0 && !tmSy(def)) return "The dimension it is split by must differ from its other dimensions.";
    if (def.dims.length + (def.split ? 1 : 0) > (def.form === "pivot" ? NDIMP : NDIM)) return "A KPI has up to " + NDIM + " dimensions.";
    var m = MEAS[def.m];
    if (m.count && def.form !== "flow" && def.form !== "keys" && (def.dims.indexOf(m.count) >= 0 || m.count === def.split)) return m.label + " by " + low(DIM[m.count].label) + " is always one. Choose another dimension or measure.";
    if (m.people && def.form !== "flow" && def.form !== "keys" && (def.dims.indexOf("person") >= 0 || def.split === "person")) return "Resources by resource is always one. Choose another dimension or measure.";
    if (def.per && (!MEAS[def.per] || def.per === def.m)) return "Choose another measure to divide by.";
    if (def.per && (m.ratio || MEAS[def.per].ratio)) return "Cost per hour is already one figure divided by another.";
    if (TWO[def.form] && !MEAS[def.m2]) return def.form === "combo" ? "Choose the measure the line shows." : "Choose the measure across the chart.";
    if (def.form === "map" && !CTRY) return "This data has no country, so it cannot be a map.";
    if (def.form === "map" && (def.dims.length !== 1 || def.dims[0] !== CTRY)) return "A map shows one dimension: " + (CTRY === "country" ? "country" : low(DIM[CTRY].label)) + ".";
    if (cfFits(def)) return cfFits(def);
    if (def.form === "spark" && !DIM.month) return "This data has no months, so it has no trend.";
    if (def.form === "heat" && !def.split) return "A heat map needs a dimension to split its columns by.";
    if (def.form === "pivot" && pvWhy(def)) return pvWhy(def);      // a pivot needs no grouping across since step PT1
    if (def.form === "whisker" && def.dims.length !== 2) return "A box and whisker needs two dimensions: the groups, then what is spread inside each.";
    if (def.form === "sun" && def.dims.length < 2) return "A sunburst needs two dimensions: the inner ring, then the outer one.";
    if (def.form === "sun" && !(MEAS[def.m].sum && !def.per && !def.op)) return "A sunburst needs a measure that adds up.";
    if (def.form === "bubble" && (!MEAS[def.m2] || !MEAS[def.mz])) return "A bubble chart needs three measures: up, across and the size.";
    if (def.form === "mix" && !def.more.length) return "A combined chart needs a second measure.";
    if (def.form === "mix" && def.more.some(function (L) { return !MEAS[L.m]; })) return "One of its measures is not in this data.";
    if (def.trend && !timely(def)) return "A trend line runs over months: choose month as the one dimension.";
    if (def.multi && !DIM[def.multi]) return "The dimension of its small charts is not in this data.";
    if (def.form === "bullet" && !(def.target > 0)) return "A bullet needs a target above zero.";
    if (def.form === "pareto" && (!base(def) || timely(def))) return "A Pareto chart needs parts that add up (amount, hours or lines) and a dimension other than month.";
    if (def.form === "funnel" && def.dims.length !== 1) return "A funnel shows one dimension.";
    if (def.form === "gauge" && !(def.target > 0)) return "A gauge needs a target above zero.";
    if (def.form === "waterfall" && !timely(def) && !base(def)) return "A waterfall of anything but months needs a measure whose parts add up: amount, hours or lines.";
    if (def.calc && !calcsFor(def).some(function (c) { return c[0] === def.calc; })) return "This calculation does not fit this chart.";
    var bad = Object.keys(def.f).filter(function (k) { return PORTAL.filters.figure(def.f[k]) ? !MEAS[k] : !DIM[k]; });
    if (bad.length) return "It filters on something that is not in this data.";
    return formWhy(def.form, def);
  }
  function low(t) { return PORTAL.exact.word(t); }      // "Employee type" -> "employee type"; "CoE" stays
  function auto(def) {
    if (def.form === "text") return "Text"; def = timed(def);
    var m = eff(def); if (!m) return "KPI";
    var ds = def.dims.concat(def.split ? [def.split] : []).filter(function (k) { return DIM[k]; }).map(function (k) { return low(DIM[k].label); });
    var two = TWO[def.form] && MEAS[def.m2] ? (def.form === "combo" ? " and " : " against ") + low(MEAS[def.m2].label) : "";
    if (PORTAL.beside.on(def)) { var bn = def.xm.filter(function (k) { return MEAS[k]; }).map(function (k) { return low(MEAS[k].label); }); two = (bn.length > 1 ? ", " + bn.slice(0, -1).join(", ") : "") + " and " + bn[bn.length - 1]; }
    var calc = def.calc && calcWord(def, def.calc) ? ", " + low(calcWord(def, def.calc)) : "";
    return m.label + two + (ds.length && !NODIM[def.form] ? " by " + (ds.length > 1 ? ds.slice(0, -1).join(", ") + " and " : "") + ds[ds.length - 1] : "") + calc;
  }

  // ---- a title the app made, told from one a person typed (step R-Behind, decision 10244; F531, F721). The app has a few ways to name figures (`WAYS9`); a title that reads word for word as one of
  // them names these figures, by the names their columns have now or had before (`env.called`), is the app's own; any other is a person's, and so is one marked as typed (`tt`), whatever it reads.
  //   titleWay(d, t, blk) -> the way it was named, "" where a person's   titleSay(d, way) -> what that way says of these figures now   titled(d, t, blk) -> the title as it reads now
  // `blk`: of a living block, which is named "Sales · Shop"
  var WAYS9 = {
    auto: function (d) { return auto(d); },
    said: function (d) { var m = eff(timed(d)), g = d.dims.filter(function (k) { return k !== "month" && DIM[k]; })[0]; return m ? m.label + (g ? " \u00b7 " + DIM[g].label : "") : ""; },
    chg: function (d) { var m = eff(d), g = DIM[d.dims[0]]; return d.form === "bridge" && m && g ? "What changed in " + low(m.label) + ", by " + low(g.label) : ""; },
    end: function (d) { var m = eff(d); return d.form === "fcast" && m ? m.label + " to the year's end" : ""; }
  };
  function titleTidy(t) { return String(t == null ? "" : t).replace(/\s+/g, " ").trim().slice(0, 80); }
  function titleSay(d, way) { return WAYS9[way] ? titleTidy(WAYS9[way](clean(copy(d)))) : ""; }
  function titleWay(d, t, blk) {
    t = titleTidy(t); if (!t) return ""; d = clean(copy(d)); var ks = blk ? ["said", "auto", "chg", "end"] : ["auto", "said", "chg", "end"];
    var hit = function () { return ks.filter(function (k) { return titleTidy(WAYS9[k](d)) === t; })[0] || ""; }, out = hit(), L = (env.called && env.called()) || [], i;
    for (i = 0; !out && i < L.length; i++) {
      var was = [], put = function (o, k) { if (o && has(L[i], k) && o.label !== L[i][k]) { was.push([o, o.label]); o.label = L[i][k]; } };
      try { Object.keys(MEAS).forEach(function (k) { put(MEAS[k], k); }); DIMS.forEach(function (x) { if (x.key !== "month") put(DIM[x.key], x.key); }); out = hit(); } finally { was.reverse().forEach(function (x) { x[0].label = x[1]; }); }
    }
    return out;
  }
  function titled(d, t, blk) { if (!((env.called && env.called()) || []).length) return t; var way = titleWay(d, t, blk); return way ? titleSay(d, way) || t : t; }      // (no name ever changed: nothing is worked out)

  // ---- the lines a KPI counts: what the page's filters let through, then the KPI's own filters (kept by name, so they hold
  // when new data arrives). A filter none of whose values is in the data is said, never silently dropped.
  // the one switch of the owner's rule below, on a dashboard and on a slide alike (step OF1): a chart keeps to its own filters alone
  // when it has some, unless the only one is a month a controller lays on it for the moment (`_top`, plan step CT1c)
  // a filter kept as a rule (PORTAL.filters, step FL1) in words, on a grouping or a figure of this page
  function ruleSays(v) { return PORTAL.filters.says(v, { month: X.monYear, day: function (t) { return PORTAL.sources.dayWords(PORTAL.filters.dayNo(t)); }, old: PORTAL.filters.daily(v) && newest2() < PORTAL.kpiHost.today(), num: function (n) { return n.toLocaleString("en-US", { maximumFractionDigits: 6 }); }, by: function (k) { return MEAS[k] ? MEAS[k].label : ""; } }); }
  function ruleBy(k) { return MEAS[k] ? k : Object.keys(MEAS).filter(function (x) { return MEAS[x].sum && x !== "rows"; })[0]; }      // the figure "the largest" counts by: the one it names, else the page's first
  // the months, the names and the figures a rule is worked out by, on a list of lines
  function ruleIo(rows) {
    var of = function (r, k) { return r[C[k]]; }, amount = function (r, k) { var M = MEAS[k], v = M ? (typeof M.of === "function" ? M.of(r) : M.col !== undefined ? r[M.col] : null) : null; return Array.isArray(v) ? (v[1] ? v[0] / v[1] : null) : typeof v === "number" ? v : null; };
    return { F: {}, months: function () { return Object.keys(MI).sort(); }, now: PORTAL.kpiHost.present(), names: function (k) { return (D.dims[k] || []).map(function (n) { return n == null ? "" : String(n); }); }, rows: rows, of: of, val: function (r, k, x) { return k === "month" ? PORTAL.kpiHost.dayIn(dayOf2(r), r[C.month], x) : amount(r, k); }, top: newest2(), today: PORTAL.kpiHost.today(),
      by: function (k) { var m = ruleBy(k); return function (r) { return m ? amount(r, m) || 0 : 1; }; } };
  }
  // the day of a line, and the newest one of the page (step FL2, B25): a filter of days on a tile, on a slide, and the one of another dashboard laid on this source
  function dayOf2(r) { var f = env.day && env.day("month"); return f ? f(r) : null; }
  function newest2() { var c = env.cur() || {}, l = c.every || c.rows || []; return C.month !== undefined && env.day && env.day("month") ? PORTAL.kpiHost.newest(l, dayOf2, "month") : ""; }
  // the lines between two ends of days (`x`, as `settle` gives them), beside whatever months are chosen
  function daysOnly(rows, x) { return !x ? rows : PORTAL.ledger.once(rows, "days|" + x.lo + "|" + x.hi, function () { return rows.filter(function (r) { var v = PORTAL.kpiHost.dayIn(dayOf2(r), r[C.month], x); return v !== null && v >= x.lo && v <= x.hi; }); }); }
  // what the one rule of a tile's own filters (PORTAL.filters.own, the app's and a downloaded page's; step VF1) asks of this page
  var OWNIO = { rules: function (rows) { return ruleIo(rows); }, once: function (rows, key, work) { return PORTAL.ledger.once(rows, key, work); },      // the same lines and filter: the same list (plan step PF4)
    has: function (k) { return DIM[k] ? C[k] !== undefined : !!MEAS[k]; }, col: function (k) { return C[k]; }, label: function (k) { return (DIM[k] || MEAS[k]).label; }, many: function (k) { return DIM[k].many; },
    find: function (k, nm) { if (k === "month") return has(MI, nm) ? nm : null; var i = D.dims[k] ? D.dims[k].indexOf(nm) : -1; return i < 0 ? null : i; }, called: function (k, nm) { return k === "month" ? X.monYear(nm) : nm; }, words: function (k, v) { return ruleSays(v); } };
  function ruled(rows, fs) { return PORTAL.filters.own(rows, fs, null, OWNIO).rows; }      // the lines a set of rules lets through (column -> rule)
  // (step FL1b, point B29: only when it says so, `ap`; else the page's filters reach it too, and for a column both name its own counts)
  function apart(def) { return !!def.ap && Object.keys(def.f || {}).length > 0 && !def._top; }
  // `past` ("month"): its lines whatever month stands, pressed on the page, laid on it by a controller or kept as its own filter, and under every other filter all the same, its own first (step DW1, the point F626, decision 10122): what
  // a month before, a year before, a goal of last year and two months chosen are counted from
  // `list`: of these months alone, what ranks worked out among them all (a year before); without it, and with `each`, in each month by itself. `each` may name the periods
  // ({ key, of(line) }, widgets/apiece.js; step R-Filter-3): then each of those by itself, or, with `run`, the year so far at each of them (`run` of what is handed back)
  function own(def, past0, list, each) {
    if (past0 && def.f && def.f[past0]) { var f0 = {}; Object.keys(def.f).forEach(function (k) { if (k !== past0) f0[k] = def.f[k]; }); def = Object.assign({}, def, { f: f0 }, def.ap && !Object.keys(f0).length ? { _ap: 1 } : null); }
    // The owner (24 December 2026, the mock of step FL1): a page's filter reaches a tile with a filter of its own too; "Stands apart"
    // sets it aside, and it then counts every line under its own filters alone, as every such tile did before.
    // (a tile with no filter of its own that follows a controller by its month, plan step CT1c: `_top`, the month is laid on top of
    // the page's filters, observation 238 "Adds on top"; the controller it follows says its month, not the cockpit's)
    var c0 = OVER && OVER.bare ? bareCur() : env.cur(), mine = apart(def) || !!def._ap, alone = mine && !!c0.every, but = (def._top ? [] : Object.keys(def.f || {})).concat(past0 || []).concat(past0 && !(def.f && def.f.month) ? "~days" : []), past = c0.loose || c0.without, rows = alone ? c0.every : def._top && c0.free && !past0 ? c0.free("month") : but.length && past ? past(but) : c0.rows;
    if (!alone && (def.form === "slicer" || def.form === "timeline") && c0.without && def.dims[0]) rows = c0.without(but.concat(def.dims[0]));      // a slicer keeps every member, the chosen ones lit
    // a chart drawn under a view of its own (a slide's: plan step S14): every line of the page, under the clicks made where it stands,
    // then its own filters; never the page's. The same rule as a dashboard's (step OF1; since FL1b a chart that stands apart alone is
    // passed by: the slide's page filters and a click on another chart's mark narrow every other)
    if (LENS) { alone = true; var all0 = c0.every || c0.rows || []; rows = mine ? all0 : LENS.rows(all0, def.form === "slicer" || def.form === "timeline" ? but.concat(def.dims[0] || []) : def._top ? "month" : but); }
    else if (OVER && !mine) rows = OVER.rows(rows, (def.form === "slicer" || def.form === "timeline" ? but.concat(def.dims[0] || []) : but));
    var st9 = mine || but.indexOf("month") >= 0 ? null : steered(def, rows); if (st9) rows = st9;      // another chart of this page steers (plan step CT7)
    var all9 = rows; if (list) rows = PORTAL.ledger.once(rows, "months|" + list.join(","), function () { return all9.filter(function (r) { return list.indexOf(r[C.month]) >= 0; }); });
    var o9 = PORTAL.filters.own(rows, def.f, def.xf, OWNIO, list ? undefined : each && (each.of || each.plain) ? each : past0 || each ? C.month : undefined);
    return { rows: o9.rows, run: o9.run, dead: o9.dead, said: o9.said, miss: o9.miss, gone: o9.gone, alone: alone, apart: mine, foot: !def._top, steer: st9 ? ["Month: " + X.monYear(STEER.k) + ", steered by the pointer"] : [] };      // `foot`: a filter of its own is said under the drawing; a month a controller laid on top is not one
  }
  // a chart by month drawn a year before (a lens you drag, PORTAL.glass; point F135): `def._yb` its own months. -> { was: the lines of those
  // months, which say the places, rows: the lines counted (a year earlier, as `o` found them), each under the month a year after it }, or
  // null. While it is drawn (`LAG`) a month's name is the name of the month its figure is of
  var LAG = false;
  function back1(k) { return /^\d{4}-\d\d$/.test(String(k)) ? (+String(k).slice(0, 4) - 1) + String(k).slice(4) : k; }
  function monthSeen(k) { return LAG ? back1(k) : k; }
  function yearBack(def, o) {
    if (!def._yb || !LENS || C.month === undefined) return null; var d0 = {}, c = C.month, L0 = null, was = [];
    Object.keys(def).forEach(function (k) { d0[k] = def[k]; });
    if (apart(def) || (def.f && def.f.month)) { d0.f = {}; Object.keys(def.f).forEach(function (k) { d0.f[k] = def.f[k]; }); d0.f.month = def._yb; was = own(d0).rows; }
    else { L0 = LENS.get(); LENS.put({ months: def._yb, F: L0 && L0.F || {} }); try { was = own(d0).rows; } finally { LENS.put(L0 || {}); } }
    var on = {}; def._yb.forEach(function (k) { on[k] = 1; });
    return { was: was, rows: PORTAL.ledger.once(o.rows, "yb|" + def._yb.join(","), function () {
      var out = []; o.rows.forEach(function (r) { var k = String(r[c]), n = (+k.slice(0, 4) + 1) + k.slice(4), r2; if (!on[n]) return; r2 = r.slice(); r2[c] = n; out.push(r2); }); return out; }) };
  }
  // its sums `q` set under the places of `was` (the chart as it stands): the same months in the same order, `q.gap` those with nothing a year before
  function yearPut(def, q, was) {
    var a = cube(was, def, 0, 0), raw = q.v1, i = def.dims.some(isT) ? 0 : -1, g1 = {}, g2 = {}, on = {};
    if (i >= 0) q.keys1 = a.keys1; derive(def, q); derive(def, a); if (i >= 0) q.keys1 = a.keys1;
    q.keys1.forEach(function (k) { if (raw[k] == null || q.v1[k] == null) { g1[k] = 1; q.v1[k] = null; } });
    if (i >= 0 && q.keys1.every(function (k) { return g1[k]; })) q.keys1 = [];      // nothing at all a year before: said in words, as a chart alone says it
    if (def.split && isT(def.split)) { q.keys2 = a.keys2; Object.keys(q.cell).forEach(function (k) { on[k.slice(k.lastIndexOf("|") + 1)] = 1; }); q.keys2.forEach(function (b) { if (!on[b]) g2[b] = 1; }); }
    q.gap = g1; q.gap2 = g2;
  }
  // The members a line or an area leaves empty (step HF9, point F435; decision 10031): those with no figure (`cube0` tells it, once for every form), a gap in the line
  // and never a point at 0; handed on as the lens a year before hands its empty places (`q.gap`, F135), a split line's own cells as `q.gapc` ("member|part").
  // A nought typed is a figure and stays a point at 0; a part with no line at all stays as it was; of several measures beside each other each has its own. What
  // a calculation has no figure for (no month before, one side of a change empty) is a gap too
  function blanks(def, q) {
    if (!q || q.gap) return; var g = {}, gc = {}, any = false;
    if (q.keys2 && q.keys2.length) q.keys1.forEach(function (a) { q.keys2.forEach(function (b) { var v = q.cell[a + "|" + b]; if (v === null || (q.ms && v === undefined)) { gc[a + "|" + b] = 1; any = true; } }); });
    q.keys1.forEach(function (k) { if (k !== "~" && (q.ms ? q.keys2.every(function (b) { return gc[k + "|" + b]; }) : q.v1[k] == null)) { g[k] = 1; any = true; } });
    if (any) { q.gap = g; q.gapc = gc; }
  }
  // person -> the one member of a dimension they stand under: that of their latest month in these lines, and there the one with the most hours
  function home(rows, dim) {
    var best = {}, col = C[dim], out = {};
    rows.forEach(function (r) {
      var p = r[C.person]; if (!D.personIds[p]) return;
      var mi = MI[r[C.month]], b = best[p] || (best[p] = { mi: -1, by: {}, order: [] });
      if (mi > b.mi) { b.mi = mi; b.by = {}; b.order = []; }
      if (mi === b.mi) { if (!has(b.by, r[col])) { b.by[r[col]] = 0; b.order.push(r[col]); } b.by[r[col]] = XA(b.by[r[col]], r[C.hours]); }
    });
    Object.keys(best).forEach(function (p) { var b = best[p], top = b.order[0]; b.order.forEach(function (k) { if (b.by[k] > b.by[top]) top = k; }); out[p] = top; });
    return out;
  }
  function keyFn(rows, dim, m) {
    if (!dim) return null; if (DIM[dim] && DIM[dim].tm) return tmFn(dim); if (VDIMS[dim]) return VDIMS[dim](rows, m);      // a pivot's level of rows or columns, asked for a measure that is not a line's own figure (step PT1)
    var col = C[dim];
    if (m.people && ONCE[dim]) { var at = home(rows, dim), pc = C.person; return function (r) { return has(at, r[pc]) ? at[r[pc]] : null; }; }
    return function (r) { return r[col]; };
  }
  // The figures of a KPI: per member of its dimension(s), and in all. keep1 / keep2: how many members to keep apart, largest
  // first; the rest are counted together as "~" (All others), counted properly (a person in two of them counts once).
  // Asked once per list of lines and question (plan step PF4; the deep review's D1): the lines are a list the filters made once
  // (`PORTAL.dctl.keep`, `rowsNow`), so the same lines are the same list and a figure asked of them again is the kept answer, an exact
  // copy (`CUBES`, this page's book of sums). A measure joined from another page's data (`join`) can change while the lines stay:
  // asked every time, as before.
  var CUBES = PORTAL.ledger.book({ most: 600, share: true, kept: function () { return PORTAL.keptAnswers || null; } });      // a page's answers kept between visits (PORTAL.keptAnswers, shell/views.js)
  function cube(rows, def, keep1, keep2) {
    PORTAL.ledger.did("cube");                                      // counted for the budgets (plan step PF11)
    var m = eff(def);
    if (!m || m.join || !Array.isArray(rows)) return cube0(rows, def, keep1, keep2);
    var q = {}; Object.keys(def || {}).forEach(function (k) { if (k !== "id") q[k] = def[k]; });
    var out = CUBES.ask(rows, PORTAL.ledger.sig(["cube", q, keep1 || 0, keep2 || 0]), function () { var c = cube0(rows, def, keep1, keep2), o = {}; Object.keys(c).forEach(function (k) { if (k !== "m") o[k] = c[k]; }); return o; });
    out.m = m; return out;                                            // the measure itself, never a copy of it
  }
  // the lines as columns (plan step PF4; the deep review's D2, PORTAL.columns): a measure that is a column's plain sum (`colsum`, or
  // `one`: one a line), grouped by columns of plain values, is added down the column in the lines' own order, the engine's own step
  // `(a || 0) + x`, so every sum is the same number (since plan step PF9 as whole ten-thousandths, exactly, as `PORTAL.exact.add` adds
  // line by line); anything else (people counted once, a ratio, a formula, lines not of this page's
  // list) is counted line by line. Hands back the running sums as the line-by-line loop leaves them, or null.
  function colsOf(rows, m, dims, by2, t1want, t2want) {
    var K = PORTAL.columns, every = (D && D.rows) || bookData(); if (!K || !K.on || !Array.isArray(every) || !rows.length) return null;      // the page's list of every line: a built-in page's `D.rows`, a block's or a file's page's own (step SP3)
    if (!(typeof m.colsum === "number" || m.one) || m.people) return null;
    var XS = !m.one && PORTAL.exact && PORTAL.exact.on ? PORTAL.exact.S : 0;      // exact decimals (plan step PF9): the column as whole ten-thousandths
    var v = m.one ? null : XS ? K.units(every, m.colsum) : K.figure(every, m.colsum); if (!m.one && !v) return null;
    function g(dim) { if (DIM[dim] && DIM[dim].tm) return tmGroup(every, dim); var c = C[dim]; if (typeof c !== "number") return null; var x = K.group(every, c); return x && x.keys.every(function (k) { return k.indexOf("|") < 0; }) ? x : null; }
    var G1 = null, G2 = null, i;
    if (dims.length === 1) { G1 = g(dims[0]); if (!G1) return null; }
    else if (dims.length > 1) {
      var gs = dims.map(g); if (gs.some(function (x) { return !x; })) return null;
      G1 = PORTAL.ledger.once(every, "cols*" + dims.join(","), function () {
        var at = new Int32Array(every.length), keys = [], seen = new Map(), j, k, c, nm;
        for (i = 0; i < every.length; i++) {
          k = 0; nm = ""; for (j = 0; j < gs.length; j++) { c = gs[j].at[i]; if (c < 0) { k = -1; break; } k = k * (gs[j].n + 1) + c; nm += (j ? SEP : "") + gs[j].keys[c]; }
          if (k < 0) { at[i] = -1; continue; } c = seen.get(k); if (c === undefined) { c = keys.length; seen.set(k, c); keys.push(nm); } at[i] = c;
        }
        return { at: at, keys: keys, n: keys.length };
      });
    }
    if (by2) { G2 = g(by2); if (!G2) return null; }
    var ln = K.lines(every, rows); if (!ln) return null;
    function name(G, R, x) { return x === R ? "~" : G.keys[x]; }
    function topOf(G, want) {                                         // the members to keep apart, as the line-by-line `top` finds them
      if (!G || !want) return null;
      var t = K.sums({ ln: ln, v: v, unit: XS, a1: G.at, n1: G.n }), acc = {};
      t.o1.forEach(function (x) { acc[G.keys[x]] = t.s1[x]; });
      var keep = want(acc); if (!keep) return null;
      var set = new Uint8Array(G.n + 1); G.keys.forEach(function (k, x) { if (keep[k]) set[x] = 1; }); return set;
    }
    var rest1 = topOf(G1, t1want), rest2 = topOf(G2, t2want);
    var S = K.sums({ ln: ln, v: v, unit: XS, a1: G1 ? G1.at : null, n1: G1 ? G1.n : 0, a2: G2 ? G2.at : null, n2: G2 ? G2.n : 0, rest1: rest1, rest2: rest2 });
    var r1 = {}, r2 = {}, cell = {}, n1 = {};
    if (G1) { S.o1.forEach(function (x) { r1[name(G1, S.R1, x)] = S.s1[x]; }); for (i = 0; i < G1.n; i++) if (S.n1seen[i]) n1[G1.keys[i]] = 1; }
    if (G2) { S.o2.forEach(function (x) { r2[name(G2, S.R2, x)] = S.s2[x]; }); S.co.forEach(function (ck) { var a = Math.floor(ck / S.n2), b = ck - a * S.n2; cell[(G1 ? name(G1, S.R1, a) : "") + "|" + name(G2, S.R2, b)] = S.cell.get(ck); }); }
    return { all: S.seen ? S.all : undefined, r1: r1, r2: r2, cell: cell, n1: n1 };
  }
  // the members of one grouping, or of several together ("*"), in the order a chart asks (PORTAL.order; step CP1b, point C7). `ordName`: a member as the hand's list keeps it,
  // its name in the data, so it stays that member's after a newer file; time goes first where the first of several groupings is a date
  function ordName(ds, k) { return String(k).split(SEP).map(function (p, j) { return isT(ds[j]) || k === "~" ? p : String(((D.dims || {})[ds[j]] || [])[p] == null ? p : D.dims[ds[j]][p]); }).join(" \u00b7 "); }
  function ordered(rows, def, d2, dim, ds, keys, vals) {
    var by = null, one = ds.length === 1; if (d2.sort === "by" && MEAS[d2.sb]) by = cube(rows, inner(def, { form: "bars", m: d2.sb, ag: undefined, per: "", op: "", mb: "", uname: "", unit: "", dims: ds }), 0, 0).v1;
    var nm = function (k) { return d2.sort === "hand" ? ordName(ds, k) : one ? String(X.name(dim, k)) : k.split(SEP).map(function (p, j) { return isT(ds[j]) ? p : X.name(ds[j], p); }).join(SEP); };
    var l = PORTAL.order.sort(keys, d2, { val: function (k) { return vals[k]; }, by: by && function (k) { return by[k]; }, name: nm, sorter: one ? PORTAL.names.sorter(keys.map(nm), PORTAL.names.by(DIM[dim])) : d2.sort === "name" ? PORTAL.names.several(keys.map(nm), SEP, ds.map(function (d) { return isT(d) ? 0 : PORTAL.names.by(DIM[d]); })) : null, hand: (d2.hand || {})[dim] });
    if (!one && isT(ds[0]) && d2.sort !== "hand" && d2.sort !== "name") { var at = {}; l.forEach(function (k, i) { at[k] = i; }); l.sort(function (x, y) { var a = x.split(SEP)[0], b = y.split(SEP)[0]; return x === "~" ? 1 : y === "~" ? -1 : a < b ? -1 : a > b ? 1 : at[x] - at[y]; }); }
    return l;
  }
  function cube0(rows, def, keep1, keep2) {
    PORTAL.ledger.did("cube0");
    var m = eff(def), dims = NODIM[def.form] ? [] : def.dims, by = dims.length === 1 ? dims[0] : dims.length ? "*" : "", by2 = dims.length ? def.split : "";
    // several dimensions: a member is one combination of them (its key: the members' keys joined)
    var mk = def.twice && m.people ? { people: false } : m;      // twice: a person stands in every group they have lines in, never moved to the one they are in now (plan step OL-5: the pages' own count)
    var fns = dims.map(function (k) { return keyFn(rows, k, mk); }), k2 = keyFn(rows, by2, mk), i, r, a, b;
    var k1 = !fns.length ? null : fns.length === 1 ? fns[0] : function (r) { var out = "", v; for (var j = 0; j < fns.length; j++) { v = fns[j](r); if (v == null) return null; out += (j ? SEP : "") + v; } return out; };
    function pick(acc, keep) {                                        // of the members' sums, those to keep apart, or null for all of them
      var low = def.tl && def.top === keep, list = Object.keys(acc).map(function (k) { return [k, m.val(acc[k])]; }).sort(function (x, y) { return low ? (x[1] == null ? Infinity : x[1]) - (y[1] == null ? Infinity : y[1]) : num(y[1]) - num(x[1]); });
      if (list.length <= keep + 1) return null;
      var set = {}; list.slice(0, keep).forEach(function (x) { set[x[0]] = 1; }); return set;
    }
    function top(kf, dim, keep) {                                     // the members to keep apart, or null for all of them
      if (!kf || !keep || isT(dim)) return null;
      var acc = {}, k; for (i = 0; i < rows.length; i++) { k = kf(rows[i]); if (k != null) acc[k] = m.add(acc[k], rows[i]); }
      return pick(acc, keep);
    }
    var want1 = k1 && keep1 && !isT(by) ? function (acc) { return pick(acc, keep1); } : null, want2 = k2 && keep2 && !isT(by2) ? function (acc) { return pick(acc, keep2); } : null;
    var CL = colsOf(rows, m, dims, by2, want1, want2), all, r1 = {}, r2 = {}, cell = {}, n1 = {};
    if (CL) { PORTAL.ledger.did("cubeCols"); all = CL.all; r1 = CL.r1; r2 = CL.r2; cell = CL.cell; n1 = CL.n1; }      // counted: this pass ran down the columns (step SP3; tools/perf/large.js)
    else {
      var t1 = top(k1, by, keep1), t2 = top(k2, by2, keep2);
      for (i = 0; i < rows.length; i++) {
        r = rows[i]; a = k1 ? k1(r) : ""; b = k2 ? k2(r) : "";
        if (a == null || b == null) continue;                         // a line of no person, where people are counted
        if (k1) n1[a] = 1;
        if (t1 && !t1[a]) a = "~"; if (t2 && !t2[b]) b = "~";
        all = m.add(all, r);
        if (k1) r1[a] = m.add(r1[a], r);
        if (k2) { r2[b] = m.add(r2[b], r); cell[a + "|" + b] = m.add(cell[a + "|" + b], r); }
      }
    }
    var v1 = {}, v2 = {}, vc = {};
    Object.keys(r1).forEach(function (k) { v1[k] = m.val(r1[k]); }); Object.keys(r2).forEach(function (k) { v2[k] = m.val(r2[k]); }); Object.keys(cell).forEach(function (k) { vc[k] = m.val(cell[k]); });
    // a blank is no 0 (step HF9, point F435): a member, a part or a whole that has lines and not one figure in them has no figure, `null`, as an average
    // of nothing has; every reader of a cube knows it so. Asked only where a 0 stands and the measure has an empty cell at all
    var of = def.op ? null : pvFig(MEAS[def.m]), none = function (M) { return Object.keys(M).some(function (k) { return M[k] === 0; }); }, sum0 = all === undefined ? null : m.val(all);
    if (of && (sum0 === 0 || none(v1) || none(v2) || none(vc)) && PORTAL.ledger.once(rows, "empty|" + def.m, function () { return rows.some(function (r) { return PORTAL.figures.value(of(r)) === null; }); })) {
      var h1 = {}, h2 = {}, hc = {}, h0 = false; rows.forEach(function (r) {
        if (PORTAL.figures.value(of(r)) === null) return; var a = k1 ? k1(r) : "", b = k2 ? k2(r) : ""; if (a == null || b == null) return;
        if (!has(v1, a)) a = "~"; if (!has(v2, b)) b = "~"; h0 = true; h1[a] = 1; h2[b] = 1; hc[a + "|" + b] = 1; });
      [[v1, h1], [v2, h2], [vc, hc]].forEach(function (x) { Object.keys(x[0]).forEach(function (k) { if (x[0][k] === 0 && !x[1][k]) x[0][k] = null; }); }); if (sum0 === 0 && !h0) sum0 = null;
    }
    if (def.op && (def.form === "map" || def.form === "fmap") && none(v1)) {      // a map alone asks it of a figure worked out of two, either map alike (step R-Drawn-2, point F407): 0 out of an empty cell is no country's figure
      var ha = PORTAL.figures.had(rows, k1, pvFig(MEAS[def.m])), hb = PORTAL.figures.had(rows, k1, pvFig(MEAS[def.mb])); Object.keys(v1).forEach(function (k) { if (PORTAL.figures.hollow(def.op, v1[k], ha && !ha[k] ? null : 1, hb && !hb[k] ? null : 1)) v1[k] = null; });
    }
    function order(vals, dim, d2) {
      var sort = d2.sort, keys = Object.keys(vals).filter(function (k) { return k !== "~"; }); if (!isT(dim) && !PORTAL.order.plain(d2)) return ordered(rows, def, d2, dim, dim === "*" ? dims : [dim], Object.keys(vals), vals);
      if (isT(dim)) keys.sort();
      else if (sort === "data") keys.sort(PORTAL.plot.inData);      // as the rows have them, a new member at its own place among them (step OP1)
      else if (dim === "*" && isT(dims[0]) && sort !== "name") keys.sort(function (x, y) { var a = x.split(SEP)[0], b = y.split(SEP)[0]; return a < b ? -1 : a > b ? 1 : num(vals[y]) - num(vals[x]); });
      else if (sort === "name") keys = PORTAL.names.ordered(keys, function (k) { return dim === "*" ? k.split(SEP).map(function (p, j) { return isT(dims[j]) ? p : X.name(dims[j], p); }).join(SEP) : String(X.name(dim, k)); }, dim === "*" ? function (l) { return PORTAL.names.several(l, SEP, dims.map(function (d) { return isT(d) ? 0 : PORTAL.names.by(DIM[d]); })); } : PORTAL.names.by(DIM[dim]));      // the one order of names (step VF2); a combination: its first grouping's own order, then the next one's (step FL2, D36)
      else keys.sort(function (x, y) { return (vals[y] == null ? -Infinity : vals[y]) - (vals[x] == null ? -Infinity : vals[x]); });
      if (has(vals, "~")) keys.push("~");
      return keys;
    }
    return { m: m, by: by, by2: by2, keys1: k1 ? order(v1, by, def) : [], keys2: k2 ? order(v2, by2, PORTAL.order.for2(def)) : [], v1: v1, v2: v2, cell: vc,
      total: sum0, count: size(n1) };
  }
  function dated(k) { var y = String(k).slice(0, 4), mo = String(k).slice(5, 7); return DF === "mon" ? X.mon(k) : DF === "monyy" ? X.mon(k) + " " + y.slice(2) : DF === "long" ? (MONTHS[+mo - 1] || mo) + " " + y : DF === "num" ? mo + "/" + y : String(k); }
  function text(dim, k, long) { if (DIM[dim] && DIM[dim].tm && k !== "~") { if (LAG) k = PORTAL.periods.back(k); return long ? PORTAL.periods.name(k) : PORTAL.periods.short(k, YEARS > 1); } if (LAG && dim === "month") k = back1(k); return dim === "@" ? PORTAL.beside.name(k) : k === "~" ? "All others" : dim === "month" && DF && /^\d{4}-\d\d$/.test(String(k)) ? dated(k) : dim === "month" ? (long ? X.monYear(k) : YEARS > 1 && k ? X.mon(k) + " " + String(k).slice(2, 4) : X.mon(k)) : long ? X.label(dim, k) : X.name(dim, k); }
  var YEARS = (function () { var y = {}; (X.M || []).forEach(function (m) { y[String(m).slice(0, 4)] = 1; }); return Object.keys(y).length; })();      // months of several years are written with their year
  function isOn(dim, k) { if (DIM[dim] && DIM[dim].tm) { var l9 = k === "~" || LAG ? null : tmRaw(dim, k); return !!l9 && l9.length > 0 && l9.every(function (x) { return isOn(DIM[dim].tm.k, x); }); } return k !== "~" && !(LAG && dim === "month") && (LENS ? LENS.on(dim, k) : OVER && (OVER.bare || OVER.on(dim, k)) ? OVER.on(dim, k) : dim === "month" ? env.monthPicked(MI[k]) : X.picked(dim, k)); }
  // a member of a KPI: one member of its dimension, or one combination of its dimensions. A click on it sets every one of them.
  function monthly(def) { return def.dims.length === 1 && def.dims[0] === "month" && !def.sy && !(def.pg && tmG(def, "month") !== "m"); }
  function parts(def, k) { return def.dims.length === 1 ? [k] : String(k).split(SEP); }
  function text1(def, k, long) { return k === "~" ? "All others" : parts(def, k).map(function (p, j) { return text(def.dims[j], p, long); }).join(" · "); }
  function on1(def, k) { return k !== "~" && parts(def, k).every(function (p, j) { return isOn(def.dims[j], p); }); }
  function click1(def, k) {
    if (k === "~") return null; var dr = def._dr, L = LENS, go = chooser();
    if (dr && dr.path.length < dr.dims.length - 1) return paired(function () { LIVE.drill[dr.key] = dr.path.concat([k]); if (!L) env.render(); }, drs(k));      // a level deeper, inside the tile (under a view of its own, where it stands draws it again)
    if (dr) return paired(function () { go(drs(k)); }, drs(k));
    return click0(def, k);
    function drs(x) { return dr.path.map(function (p, j) { return [dr.dims[j], p]; }).concat([[def.dims[0], x]]); }
  }
  // a mark's press says what it names (`mk`, markOf), so that a right click on it can offer the same and more (markmenu.js, point B16)
  function paired(fn, ps) { fn.mk = markOf(ps); return fn; }
  function click0(def, k) { var go = chooser(), ps0 = parts2(def, k), ps = tmPairs(ps0); return ps && paired(function () { go(ps); }, ps0); }      // (a quarter: its mark names the quarter, its press filters its months)
  function click(dim, k) { var go = chooser(), ps0 = [[dim, k]], ps = k === "~" ? null : tmPairs(ps0); return ps && paired(function () { go(ps); }, ps0); }
  // the members a chart lights (`lit`, kept by name: a chart on a slide, plan step S14): those stand in its colour, the others step back
  function litting(def) { return !!(def.lit && def.lit.length && def.dims.length === 1 && !def.split && !PORTAL.beside.on(def)); }
  // a member's name (plan step ST2): one rule for the member a chart lights (S14b's Lit, L1's follower `member`), the part a step points at
  // and Y2's callouts: the member's own words as the grouping writes them (a month by its key, "2026-03"), through the canvas's `partName`;
  // "" for the rest ("~") or a chart of more than one grouping or split, whose marks are no member of one grouping
  function mbOf(def, k) { if (k === "~" || !def || !def.dims || def.dims.length !== 1 || def.split) return ""; var d0 = def.dims[0], v = isT(d0) ? String(k) : String((D.dims[d0] || [])[k]); var C0 = PORTAL.canvas; return C0 && C0.partName ? C0.partName(v) : v; }
  function mbOn(el, def, k, v) { var n = mbOf(def, k); if (n) { el.setAttribute("data-mb", n); if (typeof v === "number" && isFinite(v)) el.setAttribute("data-v", String(v)); } return el; }      // a mark says its member and its figure (a step points at it)
  function litOn(def, k) { if (!litting(def) || k === "~") return false; return def.lit.indexOf(mbOf(def, k)) >= 0; }
  // ---- a chart's own view (plan step S14; the owner's observation 11b): a chart on a slide is drawn from every line of its page under
  // filters of its own, and a click on one of its marks filters the charts of the same page that stand with it, never the page. LENS is
  // the view the chart being drawn stands under (null: the page's own filters, as on a dashboard); a click made in such a chart reaches
  // its view (`chooser`, and `press` while its fn runs: HIT), never the page's filters. The same click again takes it back, as on a page.
  var LENS = null, HIT = null, KNOW = null;      // KNOW: the chart being drawn and the lines it counts, for its marks (markmenu.js)
  // ---- a chart of this source shown on another dashboard (step FL1b, point B30): that dashboard's filters come on top of the lines this
  // page has now, by a column's name (any capitals), a column this source does not have passed by. OVER is what is laid on the chart being
  // drawn: { F, rows, on, choose }, made from `sp` { by: { label: names, or a rule of words }, take(pairs) } (`under`, null: nothing)
  // `bare` (step CD1): a copy stands by itself: the data source a dashboard is made of read without that dashboard's own filters, clicks and controllers
  var OVER = null;
  function bareCur() { var c = env.cur() || {}, a = c.every || c.rows || []; return { rows: a, every: a }; }
  function overMake(sp) {
    if (!sp) return null; var F = {}, RL = {}, by = sp.by || {}, n = 0; DIMS.forEach(function (d) {
      var v = by[String(d.label).toLowerCase()]; if (!v || C[d.key] === undefined) return; n++; if (PORTAL.filters.rule(v)) { RL[d.key] = v; return; }
      var s = F[d.key] = {}, all = D.dims[d.key] || []; v.forEach(function (nm) { (d.key === "month" ? [nm] : PORTAL.names.meet(all, nm, d.sheet, (sp.sheet || {})[String(d.label).toLowerCase()] || 0)).forEach(function (i) { s[i] = 1; }); });      // no name of it here: no line passes
    });
    var XD = null; if (Object.keys(RL).length) { var c0 = env.cur() || {}, s0 = PORTAL.filters.settle(RL, Object.assign(ruleIo(c0.every || c0.rows || []), { F: F })); F = s0.F; XD = s0.X.month || null; }
    return { n: n, F: F, days: !!XD, bare: !!sp.bare, rows: function (rows, but) { return n ? daysOnly(PORTAL.dctl.keep(rows, C, F, but), XD && ([].concat(but || []).indexOf("month") < 0 || but.indexOf("~days") >= 0) ? XD : null) : rows; }, on: function (dim, k) { return !!(F[dim] && F[dim][k]); },
      choose: function (pairs) { return !!sp.take && sp.take([].concat.apply([], pairs.map(function (p) { return [].concat(p[1]).map(function (v) { return [p[0], v]; }); })).map(function (p) { return [String((DIM[p[0]] || {}).label).toLowerCase(), p[0] === "month" ? String(p[1]) : String((D.dims[p[0]] || [])[p[1]]), (DIM[p[0]] || {}).sheet || 0]; })); } };
  }
  function under(sp, fn) {      // (the period its figures cover is said under those filters too)
    var was = OVER, r0 = env.rangeText, ms; OVER = overMake(sp); ms = OVER && OVER.F.month; if (ms || (OVER && OVER.bare)) env.rangeText = function () { return PORTAL.kpiHost.period(Object.keys(MI).sort(), ms); };
    try { return fn(); } finally { OVER = was; env.rangeText = r0; }
  }
  function picked9(V, pairs) { if (V && V.choose(pairs)) return; if (V && V.bare) PORTAL.said.say("This dashboard has no such column, so the press filters nothing here.", { undo: false }); else env.choose(pairs); }      // (a copy never filters the dashboard it was copied from)
  function chooser() { var L = LENS, V = OVER; return function (pairs) { if (L) L.choose(pairs); else picked9(V, pairs); }; }
  function picks2(pairs) { return paired(function () { pick(pairs); }, pairs); }
  function pick(pairs) { pairs = tmPairs(pairs); if (!pairs) return; if (HIT && HIT.over) picked9(HIT.over, pairs); else if (HIT) HIT.choose(pairs); else env.choose(pairs); }
  function lensMake() {
    var F = {};                                                       // a grouping (or "month") -> the members a click kept
    var RL = {}, XL = {};                                             // the filters that are rules (step FL1), a column -> its rule; the figures' ends they give
    function keep(rows, but) { rows = PORTAL.dctl.keep(rows, C, F, but); var X9 = XL; if (Array.isArray(but) && but.some(function (k) { return !!XL[k]; })) { X9 = {}; Object.keys(XL).forEach(function (k) { if (but.indexOf(k) < 0 || (k === "month" && but.indexOf("~days") >= 0)) X9[k] = XL[k]; }); } return Object.keys(X9).length ? ruled(rows, X9) : rows; }      // the one rule of the lines that pass (step AF-G)
    // what ranks (the largest) and a time that moves on, worked out among the rows the other filters leave: asked again after every change of the view, a mark pressed too, as a dashboard does, so the
    // order never matters and a view taken up again shows what it showed (step R-Filter-2, the point F742, decision 10240)
    function ranked() { if (!Object.keys(RL).length && !XL.month) return; var c9 = env.cur() || {}, W9 = Object.assign({}, RL, XL); F = PORTAL.filters.settle(W9, Object.assign(ruleIo(c9.every || c9.rows || []), { F: F })).F; }
    return {
      choose: function (pairs) {
        var same = pairs.every(function (p) { return PORTAL.dctl.only(F[p[0]], p[1]); });
        pairs.forEach(function (p) { delete RL[p[0]]; delete XL[p[0]]; if (same) delete F[p[0]]; else F[p[0]] = PORTAL.dctl.set(p[1]); }); ranked();
      },
      on: function (dim, k) { return !!(F[dim] && F[dim][k]); }, rows: keep,
      count: function (but) { return Object.keys(F).concat(Object.keys(XL)).filter(function (k) { return !but || but.indexOf(k) < 0; }).length; }, clear: function () { F = {}; RL = {}; XL = {}; }, X: function () { return XL; },
      // the view as a page's filter bar reads and changes it (step OL-3c: a slide's page filters are this view, asked by the one bar):
      // `F()` what is chosen, a grouping -> its members; `toggle` a member ticked or not; `drop` a grouping let go; `names` and `set`
      // one grouping by its members' names (a month by its key), a name this page does not have left out
      F: function () { return F; },
      toggle: function (dim, k) { if (C[dim] === undefined) return; delete RL[dim]; delete XL[dim]; var s = F[dim] || (F[dim] = {}); if (s[k]) delete s[k]; else s[k] = 1; if (!Object.keys(s).length) delete F[dim]; ranked(); },
      drop: function (dim) { delete F[dim]; delete RL[dim]; delete XL[dim]; ranked(); },
      names: function (dim) { var ks = Object.keys(F[dim] || {}); return dim === "month" ? ks.map(String) : ks.map(function (k) { var a = PORTAL.filters.away(k); return a !== null ? a : String((D.dims[dim] || [])[k]); }); },
      set: function (dim, names, all9, sheet) {      // `sheet`: the names are another source's, and how that column is named (PORTAL.names.meet).  `all9`: a name this page does not have is kept too, so none of its lines passes (step FL1b)
        delete F[dim]; delete RL[dim]; delete XL[dim]; if (C[dim] === undefined || !Array.isArray(names)) { ranked(); return; } var o = {}, all = D.dims[dim] || [];
        names.forEach(function (nm) { if (dim === "month") { if (all9 || has(MI, nm)) o[nm] = 1; } else { var i = sheet === undefined ? [all.indexOf(String(nm))].filter(function (x) { return x >= 0; }) : PORTAL.names.meet(all, nm, (DIM[dim] || {}).sheet, sheet); if (i.length) i.forEach(function (x) { o[x] = 1; }); else if (all9) o[PORTAL.filters.AWAY + nm] = 1; } });
        if (Object.keys(o).length) F[dim] = o; ranked();
      },
      // what the view filters, by name (plan step U9: a slide's saved view keeps it): { months, F: { grouping: [names] } }, the shape of a
      // dashboard's saved filters; `put` sets it again, a name this page no longer has left out
      get: function () {
        var out = { months: [], F: {} };
        Object.keys(RL).concat(Object.keys(XL)).forEach(function (d) { out.F[d] = RL[d] || XL[d]; }); Object.keys(F).forEach(function (d) { if (RL[d] || XL[d]) return; var ks = Object.keys(F[d]); if (d === "month") out.months = ks.map(String); else out.F[d] = ks.map(function (k) { return PORTAL.filters.away(k) !== null ? k : String((D.dims[d] || [])[k]); }); });      // (a name only another source has keeps its mark: `put` takes it back)
        return PORTAL.sviews.fOf(out);
      },
      put: function (f) {
        F = {}; RL = {}; XL = {}; f = PORTAL.sviews.fOf(f); if (!f) return;
        if (f.months.length && C.month !== undefined) { F.month = {}; f.months.forEach(function (m) { F.month[m] = 1; }); }
        Object.keys(f.F).forEach(function (d) { if (PORTAL.filters.rule(f.F[d])) { if (PORTAL.filters.figure(f.F[d]) ? !!MEAS[d] : C[d] !== undefined) (PORTAL.filters.figure(f.F[d]) || PORTAL.filters.daily(f.F[d]) ? XL : RL)[d] = f.F[d]; return; } if (C[d] === undefined) return; var all = D.dims[d] || [], o = {}; f.F[d].forEach(function (nm) { var i = all.indexOf(nm); if (i >= 0) o[i] = 1; else if (PORTAL.filters.away(nm) !== null) o[nm] = 1; }); if (Object.keys(o).length) F[d] = o; });
        ranked();
      }
    };
  }
  function parts2(def, k) { return parts(def, k).map(function (p, j) { return [def.dims[j], p]; }); }
  function show(m, v) { return v == null ? "–" : m.fmt(v); }
  function whole(m, v) { return v == null ? "No figure" : m.full(v); }
  // The colours of a chart are the reader's to choose (the owner: "inside the tile, the user should be able to change the color, and
  // until he changes again, that color gets saved"): a click on a member's square in the tile opens a small card; the choice is kept in the KPI's description by the member's name (colors), so it holds when the data is new. Since step EN3
  // it holds the right panel's one round swatch (the app's one Colours window, the app colour in its foot) and "Standard colour",
  // which gives the chart's own back.
  function colours(keys, def, name) { var out = {}, i = 0, own = (def && def.colors) || {}; keys.forEach(function (k) { var c = k === "~" ? REST : PORTAL.plot.shade(PAL, i++); out[k] = (name && own[String(name(k))]) || c; }); return out; }
  function swatch(def, nm, c) {
    var it = can && layout && def ? layout.filter(function (x) { return x.id === def.id && x.type === "kpi"; })[0] : null;
    if (!it) return h("i", { style: "--c:" + c });
    var b = h("i", { cls: "wg-sw", role: "button", tabindex: "0", style: "--c:" + c, title: "Choose the colour of " + nm, "aria-label": "Choose the colour of " + nm });
    var open = function (e) { e.stopPropagation(); e.preventDefault(); palette(b, it, String(nm)); };
    b.addEventListener("click", open); b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") open(e); });
    return b;
  }
  function palette(anchor, it, nm) {
    /*app<*/
    if (PORTAL.late.due("shell-panel")) { PORTAL.late.ask("shell-panel", function () { palette(anchor, it, nm); }); return; }      // the panel's builder comes after the shell (step WL1)
    var cur = (it.colors && it.colors[nm]) || "", shown = "#" + (getComputedStyle(anchor).backgroundColor.match(/\d+/g) || []).slice(0, 3).map(function (n) { return (+n + 256).toString(16).slice(1); }).join(""), std = h("button", { type: "button", cls: "tb", text: "Standard colour" }), one = h("div", {});
    function set(c) { box.shut(); apply(function () { var t = layout.filter(function (x) { return x.id === it.id; })[0]; if (!t) return; t.colors = t.colors || {}; if (c) t.colors[nm] = c; else delete t.colors[nm]; }, c ? "Colour kept." : "Back to the standard colour."); }
    // the right panel's own round swatch (step EN3): any colour, the app colour in the foot of its Colours window
    PORTAL.panel.build(one, [{ id: "pal", title: "", rows: [{ ctl: "colour", key: "c", id: "wg-pal-c", label: "The colour of " + nm, show: function () { return { hex: cur || shown }; } }] }], { get: function () { return cur; }, set: function (k, v, o) { if (!(o && o.live)) set(v); } });
    std.addEventListener("click", function () { set(""); });
    var box = PORTAL.menu.card({ by: anchor, cls: "wg-pal", label: "The colour of " + nm, kids: [h("b", { text: nm, translate: "no" }), one.querySelector(".pn-colw"), std] });
    /*>app*/
  }
  function legend(def, dim, keys, col, hid) { return h("div", { cls: "legend" }, keys.map(function (k) { var n = h("span", { "data-n": text(dim, k, true) }, [swatch(def, text(dim, k, true), col[k]), text(dim, k) + (def._v2 && def._v2[k] ? " \u00b7 " + def._v2[k] : "")]); return hid ? lword(n, def, k, text(dim, k, true), keys) : n; })); }
  // the colours a reader put away by a press on the legend's words (point C4): the visit's, never kept with the chart
  function hidOf(def) { var H = LIVE.hid || (LIVE.hid = {}), k = view + "|" + (def._at ? String(def._at).replace(/^wg-/, "") : def.id);      // the lens over a chart leaves out what the chart does (`_at`: the chart it stands over)
    var o = H[k] || (H[k] = {}); Object.keys(o).forEach(function (x) { var a = PORTAL.filters.away(x), y; if (a === null) return; y = a === "~" || (!DIM[def.split] && /^=\d+$/.test(a)) ? a : standKey(def.split, x); if (y !== x) { delete o[x]; o[y] = 1; } }); return o; }      // (a saved view keeps them by name: step SV2)
  function lword(n, def, k, name, all) { var L = LENS; return PORTAL.beside.key(n, hidOf(def), k, name, function (x) { press(x, function () { PORTAL.beside.flip(hidOf(def), k, all); if (!L) env.render(); }); }); }
  function press(el, fn) {
    if (!fn) return; if (fn.mk) el._mk = fn.mk; if (LENS || OVER) { var L = LENS || { over: OVER }, f0 = fn; fn = function () { var was = HIT; HIT = L; try { f0.apply(this, arguments); } finally { HIT = was; } }; }      // a mark of a chart under a view of its own: its click reaches that view
    // the click is a mark's: said on the event, so whatever holds the chart on a slide leaves it to the chart (plan step S14c: a thing that
    // acts on a click may be a chart, decision 601)
    el.addEventListener("click", function (e) { if (e && typeof e === "object") e.wgMark = true; return fn.apply(this, arguments); }); if (el.tagName !== "BUTTON") el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.wgMark = true; fn(); } }); }

