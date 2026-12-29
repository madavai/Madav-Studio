  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: carryDef, openWin, optsOf, OVSTOOD, putOpt, shape
  offers on PORTAL: nothing
  uses model.js: adds, AIM, AS, C, calcsFor, ctlFollow, ctlPage, ctlPins, CTRY, CUR, D, DFS, DIM, DIMS, DRILLF, eff, env, FORMS, h, has, leversOf,
    LIVE, M0, MEAS, MI, MODEF, MODES, MULTIF, NDIM, NMORE, NODIM, ONE, root, ROWS, SAYF, SOLID, SVG, TOPF, TOPS, TRENDF, TRENDS, TWO, twoOf, UNIT,
    view, whatWhy, X, XA
  uses lines.js: ALIGNS, apart, auto, bareCur, clean, cube, fits, formWhy, low, newId, ordName, OVER, own, OWNIO, parts, ruleBy, ruleIo, ruleSays,
    text, titleSay, under
  uses times.js: isT, SYF, timed, timely, tmBy, tmCan, tmDim, tmG, tmOwn, tmSy
  uses ways.js: WYF, wyG, wyKey, wyNot, wyOf, wyVals, wyWhy, wyWord
  uses forms.js: bdWhy, hdWhy, slWhy
  uses pivots.js: pvCards, pvCarry, pvKnown, PVSTOOD (set)
  uses more.js: FCALC, FDIM, lineCol, lineKeys, NFIG
  uses cforms.js: cfCarry, cfRows, cfSet, cfTidy, cfTime, cfTurn
  uses kpi.js: ASD, at, canV, change, CMPAGE, CMPS, copy, dismiss, DL, DS, EXPORT, here, isFree, isStandard, joinList, kept, kpi, layout, lookNow,
    pickOf, pickRows, PL, pushUndo, quick (set), readAll, roomWhy, saveNow, seedId, seedMine, snapNow, state, STDBY, stepArr, stepSt, stepViewOf,
    tabNow, tabOrd, TABS, tabsOf, tileSay, undoSnap (set), wearK, wearPaint, wornNow
  uses goals.js: goalCards, sizesOf, totalCard
  uses hand.js: ASKS, editOn, fpDivider, GRID, HOLD, select
  uses heads.js: asForm, coreOk, leftAt, nameIt, nameOf, ownMeasures, showsOf, stdForms, unname
  uses reading.js: board, lateAll, lateStood, seatsOf, tileDraw
  uses noted.js: ntCut, ntGrow, ntOver
  uses window.js: BKHOLD, BKKIND, blockFigs, closeWin, fxStyle, THING, win (set)
  uses on PORTAL tabs.js: tabs
  uses on PORTAL places.js: places
  uses on PORTAL dsteps.js: dsteps
  uses on PORTAL dlook.js: dlook
  uses on PORTAL goal.js: goal
  uses on PORTAL plot.js: plot
  uses on PORTAL order.js: order
  uses on PORTAL beside.js: beside
  uses on PORTAL axes.js: axes
  uses on PORTAL optrows.js: optRows
  uses on PORTAL model.js: farField
  uses on PORTAL dctl.js: dctl
  uses on PORTAL dmove.js: dmove
  */
  // ---- a KPI's options as data (round step R18; the owner's observation 54: "I need full chart options to change anything and
  // everything. Like, when a new chart is added in the dashboard, I should be able to change the parameter, dimension, everything").
  // Three rules of the engine, so any place that holds a chart of this page (the editing screen's panel today, a dashboard's pane or
  // another place later) offers every option of the Add window without a rule of its own:
  //   tidyD(d)           a description brought to what its form allows (the Add window's own rule, word for word: it calls this)
  //   optsOf(def, cx)    every option as plain rows in sections: { d, secs: [{ id, title, fold, rows: [{ k, label, kind, v, opts,
  //                      off, hint, ... }] }] }; kind is "pick" (a list), "seg" (a short choice: [value, words, short words or an
  //                      icon's paths]), "switch", "num" (a figure or none), "text", "multi" (several of a list, `opts` a function)
  //                      or "act" (a button); `off` says in words why a row does not apply; cx.box: the place gives the tile its size
  //   putOpt(def, k, v)  one option set by its key -> { d } the description as it then stands, or { why } it cannot be shown
  // A new choice of a KPI is a row there and a branch of setKey, never code in a screen.
  function carryDef(def, nm) {
    var d = copy(def || {}), out = [], ML = nm.m || {}, DL = nm.d || {}, dimsWas = JSON.stringify([d.dims || [], d.split || ""]);
    function gone(what, k, list) { out.push([what, (list || ML)[k] || String(k)]); }
    ["m", "m2", "mb", "per", "mz"].forEach(function (k) { if (d[k] && !MEAS[d[k]]) { gone("Measure", d[k]); d[k] = ""; } });
    if (d.gk === "col" && !MEAS[d.gm]) { gone("Measure", d.gm); delete d.gk; delete d.gm; }
    cfCarry(d, gone);
    var ta0 = d.ta > 0 && (d.form === "combo" ? !!d.m2 : Array.isArray(d.more) && d.more[d.ta - 1]);
    if (Array.isArray(d.more)) d.more = d.more.filter(function (L) { if (L && MEAS[L.m]) return true; if (L && L.m) gone("Measure", L.m); return false; });
    if (d.ta > 0) { if (d.form !== "combo") d.ta = (d.more || []).indexOf(ta0) + 1; if (!ta0 || !d.ta) { d.trend = ""; delete d.ta; } }      // the figure its trend stood on did not come along
    d.dims = (Array.isArray(d.dims) ? d.dims : []).filter(function (k) { if (DIM[k]) return true; gone("Dimension", k, DL); return false; });
    ["split", "slice", "multi"].forEach(function (k) { if (d[k] && !DIM[d[k]]) { gone("Dimension", d[k], DL); d[k] = ""; } });
    if (d.f && typeof d.f === "object") Object.keys(d.f).forEach(function (k) { if (DIM[k] || (PORTAL.filters.figure(d.f[k]) && MEAS[k])) return; if (PORTAL.filters.rule(d.f[k])) { out.push(["Filter", (DL[k] || k) + ": " + PORTAL.filters.says(d.f[k], {}), true]); delete d.f[k]; return; } var v = Array.isArray(d.f[k]) ? d.f[k] : []; out.push(["Filter", (DL[k] || k) + ": " + v.slice(0, 3).join(", ") + (v.length > 3 ? " +" + (v.length - 3) : ""), true]); delete d.f[k]; });
    if (!d.m) d.m = M0;
    if (d.form === "pivot" && d.pv && PORTAL.pivot) d.pv = PORTAL.pivot.clean(d.pv, pvKnown());      // a pivot's fields and values the page does not hold (step PT1)
    if (!d.dims.length && !NODIM[d.form]) d.dims = [DIMS[0].key];
    if (JSON.stringify([d.dims, d.split || ""]) !== dimsWas) delete d.lit;      // the members it lit were of the groupings it had
    var seen = {}; out = out.filter(function (x) { var s = x[0] + "\u0001" + x[1]; if (seen[s]) return false; seen[s] = 1; return true; });
    return { d: clean(d), dropped: out };
  }
  function tidyD(d) {
    if (ONE[d.form]) d.split = ""; if (NODIM[d.form]) d.dims = []; else if (!d.dims.length && !(d.form === "pivot" && d.pv)) d.dims = [DIMS[0].key];
    if (d.dims.indexOf(d.split) >= 0 && !tmSy(d)) d.split = "";
    if (d.per === d.m || (MEAS[d.m] && MEAS[d.m].ratio)) d.per = ""; if (TWO[d.form] && !MEAS[d.m2]) d.m2 = Object.keys(MEAS).filter(function (k) { return k !== d.m; })[0] || "";
    if (d.form === "map" && CTRY) d.dims = [CTRY]; cfTidy(d);
    if (d.form === "heat" && !d.split) d.split = (DIMS.filter(function (x) { return d.dims.indexOf(x.key) < 0; })[0] || { key: "" }).key;
    if ((d.form === "heat" || d.form === "pivot") && d.dims.indexOf(d.split) >= 0 && !tmSy(d)) d.dims = d.dims.filter(function (k) { return k !== d.split; });
    if (!calcsFor(d).some(function (c) { return c[0] === d.calc; })) d.calc = "";
    var plainM = Object.keys(MEAS).filter(function (k) { return k !== d.m && !MEAS[k].ratio; });
    if (MEAS[d.m] && MEAS[d.m].ratio) d.op = ""; if (d.op) { d.per = ""; if (!MEAS[d.mb] || d.mb === d.m || MEAS[d.mb].ratio) d.mb = plainM[0] || ""; if (!d.mb) d.op = ""; }
    if (!d.split || d.sy || !MODEF[d.form] || (d.mode === "side" && d.form !== "columns")) d.mode = "";
    if (d.dims.indexOf(d.slice) >= 0 || d.slice === d.split) d.slice = "";
    if (d.form === "bubble" && !MEAS[d.mz]) d.mz = Object.keys(MEAS).filter(function (k) { return k !== d.m && k !== d.m2; })[0] || Object.keys(MEAS)[0];
    if ((d.form === "whisker" || d.form === "sun") && d.dims.length < 2) { var nx = DIMS.filter(function (x) { return d.dims.indexOf(x.key) < 0; })[0]; if (nx) d.dims.push(nx.key); } if (d.form === "whisker" && d.dims.length > 2) d.dims = d.dims.slice(0, 2);
    if (d.form !== "mix" && d.form !== "pivot" && d.form !== "score") d.more = []; else if (d.form === "mix" && !d.more.length) { var m2k = Object.keys(MEAS).filter(function (k) { return k !== d.m; })[0]; if (m2k) d.more.push({ m: m2k, as: "line", axis: "r" }); }
    if (d.multi && (d.dims.indexOf(d.multi) >= 0 || d.split || !MULTIF[d.form])) d.multi = ""; if (d.multi) { d.trend = ""; d.drill = false; }
    if (d.form === "pareto" || (d.form === "funnel" && !d.so)) d.sort = "value"; if (d.form === "funnel") { if (d.form === "funnel" && d.dims.length > 1) d.dims.length = 1; }
    return d;
  }
  function namedOf(d) { return ownMeasures().filter(function (x) { return x.name === d.uname && x.m === d.m && (x.op || "") === (d.op || "") && (x.mb || "") === (d.mb || "") && (x.per || "") === (d.per || ""); })[0] || null; }
  // the forms whose members stand in an order of the reader's; the names of the members of a chart as they stand now, its axis' and its colours', for an order by hand
  var ORDF = { columns: 1, bars: 1, line: 1, area: 1, combo: 1, mix: 1, pie: 1, ring: 1, waterfall: 1, table: 1, heat: 1, scatter: 1, bubble: 1, radar: 1, slicer: 1, funnel: 1 };
  // the tones of a chart that have a colour of their own: a step up, a step down and the whole of a chart of steps; what stands below zero, where something does -> [[key, words, the colour it has by itself]]
  function tonesOf(d) {
    if (d.form === "waterfall" || (d.form === "bridge" && !d.list)) { var up = d.form === "bridge" || timely(d), low = below(d); return [["up", up ? "A rise" : low ? "Adds to it" : "Each one's part", up || low ? PORTAL.plot.tone(true, lessOf(d)) : "var(--s2)"]].concat(up || low ? [["dn", up ? "A fall" : "Takes from it", PORTAL.plot.tone(false, lessOf(d))]] : [], [["at", d.form === "bridge" ? "The two periods" : up ? "Start and end" : "Total", "var(--acc)"]]); }
    return (d.form === "columns" || d.form === "bars") && !d.split && !PORTAL.beside.on(d) && below(d) ? [["neg", "Below zero", PORTAL.plot.tone(false, lessOf(d))]] : [];
  }
  function lessOf(d) { return PORTAL.plot.less((eff(d) || {}).label || ""); }
  function below(d) { try { var t = timed(clean(d)), q = cube(own(t).rows, t, 0, 0); return q.keys1.some(function (k) { return q.v1[k] < 0; }) || Object.keys(q.cell || {}).some(function (k) { return q.cell[k] < 0; }); } catch (e) { return false; } }
  function idle9(d) { try { var t = timed(clean(d)), q = cube(own(t).rows, t, 0, 0); return q.keys1.some(function (k) { return !(Math.abs(+q.v1[k]) >= 1); }); } catch (e) { return true; } }
  // whether two of its members, or two of its groups, have the very same figure: on a form that stands by size an order by name decides which of the two comes first, and nothing else
  function ties(d) {
    try { var t = timed(clean(d)), q = cube(own(t).rows, t, 0, 0), g = {}, l = q.keys1.map(function (k) { var v = +q.v1[k] || 0; if (t.dims.length > 1) { var a = String(parts(t, k)[0]); g[a] = XA(g[a] || 0, v); } return v; }).concat(Object.keys(g).map(function (a) { return "g" + g[a]; })); return l.some(function (v, i) { return l.indexOf(v) !== i; }); } catch (e) { return false; }
  }
  function gathers(d) { try { var t = timed(clean(d)); return cube(own(t).rows, t, 0, 0).keys1.length > ((d.top && TOPF[d.form]) || 14); } catch (e) { return false; } }
  function handList(d, k) { return handNow(d)[k] || []; }
  function handNow(d) {
    var o = {}, t = timed(clean(d)), q; try { q = cube(own(t).rows, t, 0, 0); } catch (e) { return o; } var ax = t.dims.length > 1 ? "*" : t.dims[0], put = function (k, ds, l) { if (!k || (ds.length === 1 && isT(ds[0]))) return; l = l.filter(function (x) { return x !== "~"; }).map(function (x) { return ordName(ds, x); }); if (l.length) o[k] = l.slice(0, 60); };
    put(ax, t.dims, q.keys1); if (t.split) put(t.split, [t.split], q.keys2); return o;
  }
  function setKey(d, k, v) {
    var mm, j; if (/^(nf|dec|sort|up|tall|align|figs\.\d\.note)$/.test(k)) d.act = 1;
    if (k === "form") { if (d.form === v) return ""; var f2 = asForm(d, v); if (!f2) return "This chart cannot be shown that way."; Object.keys(d).forEach(function (x) { delete d[x]; }); Object.keys(f2).forEach(function (x) { d[x] = f2[x]; }); return ""; }
    if (k === "m") {
      /*app<*/
      if (String(v).charAt(0) === "@") { var x = ownMeasures()[+String(v).slice(1)]; if (!x) return "This named measure is gone."; d.m = x.m; d.op = x.op || ""; d.mb = x.mb || ""; d.per = x.per || ""; d.uname = x.name; d.unit = x.unit || ""; return ""; }
      if (namedOf(d)) { d.op = ""; d.mb = ""; d.per = ""; d.uname = ""; d.unit = ""; }
      /*>app*/
      d.m = String(v); if (d.m2 === d.m) d.m2 = ""; if (d.hlo) delete d.hlo.q; return "";
    }
    if (k === "mv") {      // a field dropped, moved or taken out of a chart's places (step CP1): the rule is PORTAL.stand's
      var MV = PORTAL.stand && v && typeof v === "object" ? PORTAL.stand.move(d, v, standK(d)) : { why: "This option is not known here." }; if (MV.why) return MV.why;
      Object.keys(d).forEach(function (x) { delete d[x]; }); Object.keys(MV.d).forEach(function (x) { d[x] = MV.d[x]; }); return "";
    }
    if (k === "pv") { if (v && typeof v === "object") d.pv = v; else delete d.pv; return ""; }      // a pivot's four boxes, set whole (step PT1)
    if (k === "split" && v === "@y") { yearIn(d); return ""; }      // Year in Split by colour (point C40)
    // the order (point C7): another way; the way it has, pressed again, turns it round; by hand starts from the order that shows
    if (k === "sort" && ORDF[d.form]) {
      if (!PORTAL.order.HOWS.some(function (x) { return x[0] === v; })) v = "value"; if (v === "hand") { var hl = handNow(d); if (!Object.keys(hl).length) return "There is nothing to put in order here."; d.hand = hl; }
      if (v === "by" && !MEAS[d.sb]) { d.sb = Object.keys(MEAS).filter(function (x) { return x !== d.m; })[0] || ""; if (!d.sb) return "This data has no other figure."; }
      d.sort = v; delete d.up; d.so = 1; if (v !== "hand") delete d.hand; if (v !== "by") delete d.sb; return "";
    }
    if (k === "up") { if (v) { d.up = 1; d.so = 1; } else delete d.up; return ""; }
    if (k === "sb") { if (!MEAS[v]) return "Its measure is not in this data."; d.sb = String(v); return ""; }
    if (k === "tl") { if (v && v !== "0") d.tl = 1; else delete d.tl; return ""; }
    if (k === "topn") { var tn = Math.round(+v); if (v === null || v === "" || !isFinite(tn) || tn < 1) { d.top = 0; delete d.tl; } else d.top = Math.min(60, tn); return ""; }
    if (k.indexOf("hand.") === 0) { d.sort = "hand"; d.so = 1; d.hand = Object.assign({}, d.hand); d.hand[k.slice(5)] = (Array.isArray(v) ? v : []).map(String); return ""; }
    // the colour of one part (point C41): v { n: its name, c: "#rrggbb" or "", leg: 1 where the legend names it, m: the measure's place in a combined chart }; a tone's own key
    if (k === "pcol") {
      if (!v || typeof v !== "object" || !v.n && v.m == null) return ""; var pn = v.m != null ? "=" + (MEAS[[d.m].concat((d.more || []).map(function (L) { return L.m; }))[+v.m]] || {}).label : String(v.n), pk = v.leg ? "colors" : "pc";
      d[pk] = Object.assign({}, d[pk]); if (v.c) d[pk][pn] = String(v.c); else delete d[pk][pn]; if (!v.leg && !Object.keys(d.pc).length) delete d.pc; return "";
    }
    if (k.indexOf("tone.") === 0) { d.tones = Object.assign({}, d.tones); if (v) d.tones[k.slice(5)] = String(v); else delete d.tones[k.slice(5)]; if (!Object.keys(d.tones).length) delete d.tones; return ""; }
    if (k.indexOf("ag.") === 0) {      // a value as an average, a count ... (point C3)
      if (v === "div") v = "sum"; var ak = k.slice(3), aw = wyWhy(d, ak, String(v)), ap = wyOf(ak) === "word" ? "count" : "sum"; if (aw) return aw; d.ag = Object.assign({}, d.ag); if (String(v) === ap) delete d.ag[ak]; else d.ag[ak] = String(v);
      if (ak === d.m && eff(d).ratio) { if (d.form === "columns" && d.split && !d.sy && d.mode !== "side") d.mode = "side"; if (d.calc && !calcsFor(d).some(function (c) { return c[0] === d.calc; })) d.calc = ""; } return "";
    }
    if (k.indexOf("pg.") === 0) { var pgk = k.slice(3); if (!tmCan(pgk, String(v))) return tmOwn(pgk) ? "This date holds months alone: its days are not in the file." : ""; d.pg = Object.assign({}, d.pg); if (String(v) === tmOwn(pgk)) delete d.pg[pgk]; else d.pg[pgk] = String(v); if (d.dims.indexOf(pgk) >= 0) delete d.lit; return ""; }      // a date by its week, quarter ... (point C2)
    if (k === "dim.0" || k === "by") { d.dims[0] = String(v); if (d.split === v) d.split = ""; delete d.lit; return ""; }
    /*app<*/
    if ((mm = /^dim\.(\d)$/.exec(k))) { j = +mm[1]; if (v === "-") d.dims.splice(j, 1); else if (j < d.dims.length) d.dims[j] = String(v); delete d.lit; return ""; }
    if (k === "dim.add") { if (v && d.dims.indexOf(v) < 0 && d.dims.length + (d.split ? 1 : 0) < NDIM) d.dims.push(String(v)); delete d.lit; return ""; }
    if ((mm = /^more\.(\d)\.(m|as|axis|goal|low)$/.exec(k))) {
      j = +mm[1]; var Lr = d.more[j]; if (!Lr) return "";
      if (mm[2] === "m") { if (v === "-") { d.more.splice(j, 1); if (d.ta === j + 1) { d.trend = ""; delete d.ta; } else if (d.ta > j + 1) d.ta--; } else Lr.m = String(v); }
      else if (mm[2] === "goal") Lr.goal = v === "" || v == null || !isFinite(+v) ? null : +v;
      else if (mm[2] === "low") Lr.low = v === true || v === "1";
      else Lr[mm[2]] = String(v);
      return "";
    }
    if ((mm = /^ax\.([lr])\.(t|lo|hi)$/.exec(k))) { var ax9 = PORTAL.axes.put(d.ax, mm[1], mm[2], v); if (ax9.why) return ax9.why; if (ax9.ax) d.ax = ax9.ax; else delete d.ax; return ""; }      // a scale's title, its lowest and its highest (step R-Drawn-3)
    if (k === "sln") { if (v) d.sln = String(v); else delete d.sln; return ""; }      // one member of the split as a line
    if (k === "ta") { if (+v > 0) d.ta = +v; else delete d.ta; return ""; }      // the figure its trend stands on
    if (k === "more.add") { if (v && d.more.length < NMORE) d.more.push({ m: String(v), as: "line", axis: "r" }); return ""; }
    if ((mm = /^f\.(.+)$/.exec(k))) { if (!DIM[mm[1]]) return ""; var vs = (Array.isArray(v) ? v : []).map(String).slice(0, 200); if (vs.length) d.f[mm[1]] = vs; else delete d.f[mm[1]]; return ""; }
    if (cfSet(d, k, v)) return "";      // a choice of a form of step CP2
    if (k === "name") { var nmd = namedOf(d); if (nmd) unname(nmd.name); else if (!String(d.uname || "").trim()) return "Give the measure a name of its own first (“Its own name”)."; else nameIt(clean(d)); return ""; }
    if (k === "target") { d[k] = v === "" || v == null || !isFinite(+v) ? null : +v; return ""; }
    if (k === "tot" || k === "cv") { if (k === "tot" ? v && v !== "none" : v && v.length) d[k] = v; else delete d[k]; return ""; }      // a table's Total row and its colours by value (step GF1b)
    if (k === "goal") return goalSet(d, v);      // a figure's goal (step GF1): none, typed, a column's total, the year before
    if (k === "gm") { if (MEAS[v]) d.gm = String(v); return ""; }
    if (k === "gb.0" || k === "gb.1") { var gb = PORTAL.goal.borders(d.gb); v = +v; if (!(v > 0) || v > 1000) return "Type a per cent from 1 to 1,000."; if (k === "gb.0" ? v < gb[1] : v > gb[0]) return "Green starts at or above amber."; gb[k === "gb.0" ? 0 : 1] = v; d.gb = gb; return ""; }
    if (k === "gs" || k === "cw") { d[k] = String(v || ""); return ""; }
    if (k === "sm") { if (v === true || v === "1") { d.sm = 1; if (d.size !== "w2") d.size = "w3"; if (d.at) d.at = [d.at[0], d.at[1], Math.min(3, d.at[2]), Math.min(3, d.at[3])]; } else { delete d.sm; if (d.size === "w2" || d.size === "w3") d.size = "w4"; } return ""; }
    if (k === "limit" || k === "rank" || k === "drill" || k === "what" || k === "say" || k === "grid") { d[k] = v === true || v === "1"; return ""; }
    if (k === "ap") { if (v === true || v === "1") d.ap = 1; else delete d.ap; return ""; }      // it stands apart (step FL1b)
    if (k === "hd") { if (v === "what" || v === "pour") d.hd = v; else delete d.hd; return ""; }      // what a drag on a mark does (plan steps CT4, TD3)
    if (k === "sl") { if (v === true || v === "1") d.sl = 1; else delete d.sl; return ""; }      // the chart steers the page (plan step CT7)
    if (k === "sk") { var sk1 = (Array.isArray(v) ? v : []).map(String).slice(0, 6); if (sk1.length) d.sk = sk1; else delete d.sk; return ""; }      // the stickers it wears (plan step TD4; kept by the rule's own keep)
    if (k === "bd") { if (v === true || v === "1") d.bd = d.bd || PORTAL.board.clean(true); else delete d.bd; return ""; }      // a board to decide at (plan step TD6)
    if (k === "bdn" || k === "bdr") { var bp = PORTAL.board.parse(k === "bdn" ? v : null, k === "bdr" ? v : null, d.bd); if (bp.why) return bp.why; d.bd = bp.bd; return ""; }      // its columns' names, their rules
    if (k === "chg") { if (v === true || v === "1") d[k] = 1; else delete d[k]; return ""; }
    if (k === "xm") { var xs = (Array.isArray(v) ? v : []).map(String).filter(function (x) { return MEAS[x] && x !== d.m; }).slice(0, d.form === "table" ? 4 : PORTAL.beside.MORE); if (xs.length) d.xm = xs; else delete d.xm; return ""; }
    if (k === "list") { if (v === true || v === "1") d.list = 1; else delete d.list; return ""; }
    // the forms of plan step OL-5: a row of figures (each figure's own values), the columns of every line and of a list, members left out
    if ((mm = /^figs\.(\d)\.(calc|k|m|dim|value|value2|sub|n|note)$/.exec(k))) {
      j = +mm[1]; d.figs = d.figs || []; var Fg = d.figs[j]; if (!Fg) return "";
      if (mm[2] === "calc" && v === "-") { d.figs.splice(j, 1); return ""; }
      if (v === "" || v == null) delete Fg[mm[2]]; else Fg[mm[2]] = mm[2] === "n" ? +v : String(v);
      if (mm[2] === "calc" && FDIM[Fg.calc] && !DIM[Fg.dim]) Fg.dim = DIMS[0].key;
      return "";
    }
    if (k === "figs.add") { d.figs = d.figs || []; if (v && d.figs.length < NFIG) d.figs.push(FDIM[v] ? { calc: String(v), m: d.m, dim: DIMS[0].key } : { calc: String(v), m: d.m }); return ""; }
    if (k === "cols" && d.form === "lines") { var lc = (Array.isArray(v) ? v : []).map(String); if (lc.length) d.cols = lc; else delete d.cols; return ""; }
    if (k === "cols" && d.form === "keys") { var was = d.cols || [], kc = (Array.isArray(v) ? v : []).map(function (x) { var p = String(x).split(":"), old = was.filter(function (c) { return c[0] === p[0] && (c[2] || "") === (p[1] || ""); })[0]; return old || (p[1] ? [p[0], "", p[1]] : [p[0]]); }); if (kc.length) d.cols = kc; else delete d.cols; return ""; }
    if (k === "count") { if (v === true || v === "1") d.count = 1; else delete d.count; return ""; }
    if (k === "twice") { if (v === true || v === "1") d.twice = 1; else delete d.twice; return ""; }
    if (k === "run") { if (v === true || v === "1") d.run = 1; else delete d.run; return ""; }
    if (k === "xf.new") { if (DIM[v]) { LIVE.xfo = LIVE.xfo || {}; LIVE.xfo[view + "|" + d.id] = String(v); } return ""; }
    if ((mm = /^xf\.(.+)$/.exec(k))) { if (!DIM[mm[1]]) return ""; var xs2 = (Array.isArray(v) ? v : []).map(String).slice(0, 100); d.xf = d.xf || {}; if (xs2.length) d.xf[mm[1]] = xs2; else delete d.xf[mm[1]]; if (!Object.keys(d.xf).length) delete d.xf; return ""; }
    if (k === "lo.m") { if (MEAS[v]) d.lo = [String(v), d.lo ? d.lo[1] : 1]; else delete d.lo; return ""; }
    if (k === "lo.v") { if (d.lo && +v > 0) d.lo = [d.lo[0], +v]; return ""; }
    if (k === "top" || k === "n") { d[k] = +v || 0; return ""; }
    if ((mm = /^two\.([01])$/.exec(k))) { if (!has(MI, String(v))) return ""; var t2 = pickOf(d, pickRows(d, own(d))).slice(); t2[+mm[1]] = String(v); d.two = t2; return ""; }      // one of the tile's two months (step FX14)
    if (k === "wa" || k === "wb") {                                  // a slider of the what-if (a page from a file): the other one takes the measure it had
      var two = twoOf(d); if (!two || !MEAS[v]) return ""; var o2 = k === "wa" ? "wb" : "wa", at = k === "wa" ? 0 : 1;
      d.wa = two[0]; d.wb = two[1]; if (d[o2] === String(v)) d[o2] = two[at]; d[k] = String(v); return "";
    }
    if (k === "lab") { d.lab = v === true || v === "" ? "" : PORTAL.plot.LATER[d.form] ? "none" : "off"; return ""; }
    if (k === "title" || k === "uname" || k === "unit" || k === "note") { d[k] = String(v == null ? "" : v); return ""; }
    if ({ per: 1, op: 1, mb: 1, m2: 1, mz: 1, calc: 1, as0: 1, cmp: 1, split: 1, mode: 1, sort: 1, multi: 1, slice: 1, nf: 1, dec: 1, df: 1, align: 1, nalign: 1, pas: 1, cf: 1, leg: 1, sc: 1, trend: 1, look: 1, size: 1, tall: 1 }[k]) { d[k] = String(v == null ? "" : v); if (k === "split") { delete d.sy; delete d.sln; } return ""; }
    /*>app*/
    return "This option is not known here.";
  }
  // Year put into the colours: beside its own date along the axis the years stand beside each other, January to December; else the date by its years
  function yearDate(d) { return d.dims.length === 1 && tmOwn(d.dims[0]) ? d.dims[0] : DIM.month ? "month" : (DIMS.filter(function (x) { return !!tmOwn(x.key); })[0] || { key: "" }).key; }
  function yearIn(d) {
    var k = yearDate(d); if (!k) return; delete d.lit; delete d.sln; d.split = k; d.pg = Object.assign({}, d.pg);
    if (d.dims.length === 1 && d.dims[0] === k) { d.sy = 1; if (d.pg[k] === "y") delete d.pg[k]; } else { delete d.sy; d.pg[k] = "y"; }
  }
  // a goal begun: whether lower is better starts as every chart asks it of the measure's name; a column begins as the one whose name says a goal
  function goalSet(d, v) {
    var G = PORTAL.goal, m = eff(d), low1 = G.has(d) ? !!d.limit : G.low(d, m ? m.label : ""); delete d.gk; if (v !== "type") delete d.gm;
    if (v === "none") { d.target = null; return ""; } d.limit = low1;
    if (v === "type") d.gk = "type"; else if (v === "year") d.gk = "year";
    else { var l = Object.keys(MEAS).filter(function (k) { return k !== d.m; }); if (!l.length) return "This data has no other column of figures."; d.gk = "col"; d.gm = l.filter(function (k) { return /goal|target|plan|budget|forecast|objecti[fv]|cible|budg\u00e9t|objetivo|meta|presupuesto/i.test(MEAS[k].label); })[0] || l[0]; }
    return "";
  }
  // how a chart's figures and its time are counted: a title made of them follows a change of it ("Sales by month" by quarter: "Sales by quarter"); one that was typed stays (step CP1b)
  function how(d) { return JSON.stringify([d.pg || 0, d.sy || 0, d.ag || 0]); }
  function putOpt(def, k, v) {
    var d, why, t0;
    try { d = clean(copy(def)); var was = JSON.stringify([d.m, d.op, d.mb, d.per, d.uname, d.unit, d.dims, d.split, d.more, d.pas, d.top]); t0 = d.title && d.title === auto(d) ? how(d) : null; why = setKey(d, String(k), v); if (why) return { why: why }; tidyD(d); d = clean(pvCarry(d, was)); why = fits(d); if (!why && t0 && how(d) !== t0) d.title = auto(d); } catch (e) { return { why: "This KPI could not be read." }; }
    return why ? { why: why } : { d: d };
  }
  // the values a chart's own filter (or what it leaves out: `out`) may take, [name, words, lines], as the page filter's list offers them:
  // only those with a line under the chart's other filters of its own (it counts under those alone, `own`), the largest first, the months
  // in their order; one ticked always stays, also one the data no longer has, to be taken off (step EN5)
  function offers(d, k, on, out) {
    /*app<*/
    var e = copy(d), c0 = env.cur() || {}, key = out || k, col = C[key], tot = {}, names = D.dims[key] || [], month = key === "month", rows, L; delete e.xf; if (k) delete e.f[k];
    rows = out || Object.keys(e.f).length ? own(e).rows : c0.every || c0.rows || [];
    rows.forEach(function (r) { var n = month ? r[col] : names[r[col]]; if (n != null && n !== "") tot[n] = (has(tot, n) ? tot[n] : 0) + 1; });
    (on || []).forEach(function (n) { if (!has(tot, n)) tot[n] = 0; });
    L = Object.keys(tot).map(function (n) { return [n, month && has(MI, n) ? X.monYear(n) : n, tot[n]]; });
    return L.sort(month ? function (a, b) { return a[0] < b[0] ? -1 : 1; } : (function () { var byN = PORTAL.names.sorter(L.map(function (x) { return x[1]; }), PORTAL.names.by(DIM[key])), own = !!(DIM[key] || {}).mine; return function (a, b) { return (own ? 0 : b[2] - a[2]) || (byN ? byN(a[1], b[1]) : a[1].localeCompare(b[1])); }; })());
    /*>app*/
  }
  // the panel's rows From and To of a tile that says what changed between two months of the reader's choice (step FX14); none where the
  // page has one pair for all its tiles
  function twoRow(d, i, R) {
    /*app<*/
    if (d.form !== "bridge" || d.cmp !== "pick" || CMPAGE) return null;
    return R("two." + i, i ? "To" : "From", "pick", pickOf(d, pickRows(d, own(d)))[i], { opts: Object.keys(MI).sort().map(function (m) { return [m, X.monYear(m)]; }) });
    /*>app*/
  }
  // where a chart's fields stand (step CP1): what the data holds, handed to PORTAL.stand and to the panel's cards (PORTAL.chartCards); the
  // option rows stay as they are for every other place that reads them (a chart's filter icon, a living block, the list of what stands)
  function standK(d) {
    /*app<*/
    return { date: function (k) { return !!tmOwn(k); }, years: function (d2) { return !!SYF[d2.form]; }, dim: function (k) { return !!DIM[k]; }, fig: function (k) { return !!MEAS[k]; }, count: function (k) { return !!WYF[d.form] && wyWord(k); }, only: d.form === "map" ? CTRY : "month", dims: NDIM,
      own: function (k) { var x = /^@\d+$/.test(String(k)) ? ownMeasures()[+String(k).slice(1)] : null; return x ? { m: x.m, op: x.op || "", mb: x.mb || "", per: x.per || "", uname: x.name, unit: x.unit || "" } : null; } };
    /*>app*/
  }
  function standCards(d, secs) {
    /*app<*/
    var CC = PORTAL.chartCards; if (!CC || !PORTAL.stand || d.form === "pivot" || !PORTAL.stand.boxes(d.form).length || !coreOk("chbox")) return null;
    var F = DIMS.map(function (x) { return { k: x.key, label: x.label, kind: x.key === "month" ? "month" : "dim" }; });
    Object.keys(MEAS).forEach(function (k) { F.push({ k: k, label: MEAS[k].label, kind: MEAS[k].ratio ? "avg" : "sum" }); }); ownMeasures().forEach(function (x, i) { F.push({ k: "@" + i, label: x.name, kind: "avg" }); });
    return CC.secs({ id: d.id, d: d, secs: secs, fields: F, K: standK(d),
      dim: function (e) { return !DIM[e.k] || !tmOwn(e.k) ? "" : DIM[e.y ? tmDim(e.k, "y") : tmDim(e.k, tmG(d, e.k))].label; },      // a date as it stands there: "Quarter", "Year"
      val: function (v) { if (v.calc && d.form === "figs") return v.k || (FDIM[v.calc] && DIM[v.dim] ? DIM[v.dim].many.replace(/^./, function (c) { return c.toUpperCase(); }) : (MEAS[v.m] || {}).label || v.m); if (!v.m) return "\u2013"; var m = v.op || v.per ? eff(Object.assign({}, d, v)) : MEAS[wyKey(d, v.m)]; return m ? (m.way && !m.uname && PORTAL.shell && PORTAL.shell.lang ? PORTAL.shell.lang.t(m.label) : m.label) : v.m; },      // ("Average of Sales" is the app's way and the reader's name: said in the reader's language, the name as it is)
      only: function (k, names) { if (!Array.isArray(names)) return ruleSays(names); var l = names.map(function (n) { return k === "month" && has(MI, n) ? X.monYear(n) : n; }); return l.length > 2 ? l.length + " " + (DIM[k] || {}).many : l.join(", "); },
      col: function (e) { if (d.form === "lines") { var c = lineCol(e.k); return c ? c.label : e.k; } var r = null; secs.forEach(function (s) { s.rows.forEach(function (x) { if (x.k === "cols") r = x; }); }); var key = e.c[2] ? e.c[0] + ":" + e.c[2] : e.c[0], hit = r ? r.opts().filter(function (o) { return o[0] === key; })[0] : null; return e.c[1] || (hit ? hit[1] : e.k); } }, secs);
    /*>app*/
  }
  // What an option has to do on a chart as it stands (step CP1b, point C43: "Every switch and choice a chart's panel shows changes the chart as it
  // says; one that has nothing to do on a form is not shown there"): one table and one question, asked of every row of `optsOf`, so no row says it
  // for itself. A form stands under an option where it has something for it; `*`: every form but these. tools/charts-acts.js presses them all
  var ACTS = { lab: "columns bars line area combo mix waterfall pareto hist bridge pie ring pie2 treemap sun map heat funnel slicer timeline flow",
    tall: "columns line area combo mix waterfall bridge pareto hist whisker stock fcast treemap scatter bubble pie ring sun pie2", n: "columns bars line area combo mix pareto table heat funnel keys lines stock pivot",
    sort: "columns bars line area combo mix pie ring waterfall table heat pivot scatter bubble radar whisker stock slicer keys funnel treemap sun pie2", count: "* pivot bridge flow stock", df: "* hist keys flow", nf: "* flow", dec: "* flow", slice: "* figs",
    "dim.0": "* map timeline", "dim.add": "* map timeline funnel fmap stock keys flow bridge", align: "figure spark table pivot text bars", nalign: "figure spark table pivot" };
  // the chart as it is drawn: one that cannot show what stands below zero stands as bars, columns or lines (PORTAL.plot.instead), and orders, writes and pages as those do. So an
  // option is asked of the drawing that stands as well as of the form chosen, never of the form's name alone (the review of #1333)
  function drawnAs(d) {
    var I = PORTAL.plot.instead(d.form, true, { split: !!d.split, full: d.mode === "full" }); if (!I || !below9(d)) return null; var o = {}; Object.keys(d).forEach(function (k) { o[k] = d[k]; }); o.form = I.form; o.mode = I.mode; return o;
  }
  function below9(d) { return [d.m].concat(PORTAL.beside.on(d) ? d.xm : []).some(function (m) { var t = Object.assign({}, d, { m: m }); if (m !== d.m) { t.per = t.op = t.mb = t.uname = t.unit = ""; } return below(t); }); }
  function acts(d, k) {
    var L = ACTS[k], has1 = L && (" " + L + " ").indexOf(" " + d.form + " ") >= 0; if (L && has1 === (L.charAt(0) === "*")) return false;
    var parted = !!d.split || PORTAL.beside.on(d), f = d.form, m;
    if (k === "leg") return !d.bd && ({ combo: 1, mix: 1, pareto: 1, waterfall: 1, bridge: 1, fcast: 1, flow: 1, fmap: 1 }[f] === 1 || (f === "radar" && parted) || ({ columns: 1, bars: 1, line: 1, area: 1 }[f] === 1 && !!(parted || d.trend || d.what || d.hd || (d.target != null && AIM[f]))));      // where a legend stands
    if (k === "sc") return f === "line" || !parted;
    if (k === "align" || k === "nalign") return !PORTAL.goal.on(d);
    if (k === "dim.add") return f !== "whisker" || d.dims.length < 2;
    if (k === "run") return (d.cols || []).some(function (c) { return c[0] === "status" || c[0] === "change"; }) || idle9(d);      // a member that runs on is one with a figure: it takes out those without, whatever the columns
    if (k === "sort") return f === "stock" ? !cfTime(d.dims[0]) : (f !== "treemap" && f !== "pie2") || (f === "treemap" && gathers(d)) || ties(d);      // a tree map stands by size: its order says which parts are named, so only where some are gathered in All others
    if ((m = /^more\.(\d)\.low$/.exec(k))) return !!d.more[+m[1]] && d.more[+m[1]].goal != null;
    return true;
  }
  // the choices of an option that do something on this form; one that stands already is shown, so that it can be left
  function choicesOf(d, r, d2, every) {
    var no = d2 ? null : r.k === "sc" && d.form !== "line" ? { fit: 1 } : r.k === "sort" && (d.form === "pivot" || d.form === "stock") ? { data: 1 } : r.k === "sort" && (d.form === "whisker" || d.form === "treemap" || d.form === "sun" || d.form === "pie2") && !ties(d) ? { name: 1 } : r.k === "dim.0" && d.form === "fmap" ? { month: 1 } : null;
    if (!no) return; if (every) r.gone = r.opts.filter(function (x) { return no[x[0]] && x[0] !== r.v; }); r.opts = r.opts.filter(function (x) { return !no[x[0]] || x[0] === r.v; });
  }
  // the figures of a chart of several, by their place, and the rows of its scales: a title, a lowest and a highest for each that has a figure (step R-Drawn-3; one form for every chart that takes an axis, point C5)
  function axNames(d) { var m = eff(d); return [[d.m, m && m.label]].concat(d.form === "combo" ? [[d.m2]] : (d.more || []).map(function (L) { return [L.m]; })).map(function (x, i) { return [String(i), x[1] || (MEAS[x[0]] || {}).label || x[0]]; }); }
  // the members a split chart draws apart, by what `sln` keeps of them: a name, a period by its key
  function partsOf(d) {
    var e = timed(d), q, t, l; try { q = cube(own(d).rows, e, 0, PORTAL.plot.apart(4, e.sort)); if (e._sy) q = PORTAL.beside.years(q, PORTAL.periods.all(e._sy), q.m); } catch (x) { return []; } t = isT(e.split);
    l = q.keys2.filter(function (b) { return b !== "~"; }).map(function (b) { var n = String(text(e.split, b, true)); return [t ? String(b) : n, n]; }); if (d.sln && !l.some(function (x) { return x[0] === d.sln; })) l.push([d.sln, d.sln]); return l;
  }
  function axRows(d, R) {
    if (d.form !== "mix" && d.form !== "combo") return []; var on = { l: true, r: d.form === "combo" || d.more.some(function (L) { return L.axis === "r"; }) }, out = [];
    [["l", "Title at the left", "Lowest at the left", "Highest at the left"], ["r", "Title at the right", "Lowest at the right", "Highest at the right"]].forEach(function (S) {
      var a = (d.ax || {})[S[0]] || {}, k = "ax." + S[0] + "."; if (!on[S[0]]) return;
      out.push(R(k + "t", S[1], "text", a.t || "", { max: PORTAL.axes.MAX, place: "None" }), R(k + "lo", S[2], "num", a.lo == null ? null : a.lo, { place: "Auto", late: true, hint: "Empty: worked out from the figures. A figure under it is cut, with a mark." }), R(k + "hi", S[3], "num", a.hi == null ? null : a.hi, { place: "Auto", late: true, hint: "Empty: worked out from the figures. A figure over it is cut, with a mark." }));
    }); return out;
  }
  function optsOf(def, cx) {
    /*app<*/
    cx = cx || {};
    var d = tidyD(clean(copy(def))), D2 = drawnAs(d), m = MEAS[d.m], ms = Object.keys(MEAS).map(function (k) { return [k, MEAS[k].label]; }), plainM = ms.filter(function (x) { return x[0] !== d.m && !MEAS[x[0]].ratio; });
    var dims = DIMS.map(function (x) { return [x.key, x.label]; }), full = d.dims.length + (d.split ? 1 : 0) >= NDIM, NO = "Not for this chart.";
    var free = function (keep) { return dims.filter(function (x) { return x[0] === keep || (d.dims.indexOf(x[0]) < 0 && x[0] !== d.split); }); };
    var R = function (k, label, kind, v, x) { var r = { k: k, label: label, kind: kind, v: v }; Object.keys(x || {}).forEach(function (n) { if (x[n] != null && x[n] !== false) r[n] = x[n]; }); return r; };
    // an option of a list may carry short words for the closed control ([value, words, short]): its list says it whole
    var CSH = { prev: "On the month before", prevp: "On the month before, %", yoy: "On a year before", yoyp: "On a year before, %", ma3: "Average of 3 months", ma6: "Average of 6 months", ytdy: "Year to date on last year" };
    var short = function (list, map) { return list.map(function (x) { return map[x[0]] ? [x[0], x[1], map[x[0]]] : x; }); };
    var NM = ownMeasures(), named = namedOf(d), ASO = AS.map(function (x) { return [x[0], x[1]]; });
    var what = [R("m", "Measure", "pick", named ? "@" + NM.indexOf(named) : d.m, { opts: (wyOf(d.m) === "word" ? [[d.m, DIM[d.m].label]] : []).concat(ms, NM.map(function (x, i) { return ["@" + i, "My measure: " + x.name]; })) }),
      R("per", "Divided by", "pick", d.per, { opts: [["", "Nothing"]].concat(plainM), off: m && m.ratio ? "Already one figure divided by another." : d.op ? "Not with a formula." : "" }),
      R("op", "Formula", "pick", d.op, { opts: [["", "None"], ["sub", "Minus another measure", "Minus"], ["mul", "Times another measure", "Times"], ["pct", "As a percent of another measure", "As a percent of"]], off: (m && m.ratio) || !plainM.length ? "Not for this measure." : "" }),
      d.op ? R("mb", "The other measure", "pick", d.mb, { opts: plainM }) : null,
      R("uname", "Its own name", "text", d.uname || "", { max: 30, place: "As it is" }),
      R("unit", "Its own unit", "text", d.unit || "", { max: 8, place: "As it is", off: !d.op && !d.per ? "For a formula or a division." : "" }),
      TWO[d.form] ? R("m2", d.form === "combo" ? "The line shows" : "Across the chart", "pick", d.m2, { opts: ms }) : null,
      d.form === "bubble" ? R("mz", "The size of a bubble", "pick", d.mz, { opts: ms }) : null,
      R("name", "Named measure", "act", null, { words: named ? "Forget it" : "Keep it", off: !(d.op || d.per) && !named ? "Needs a formula or a division, and a name of its own." : "", hint: named ? "It stays in the KPIs that use it" : "It is then offered for every KPI of this page" }),
      R("calc", "Calculation", "pick", d.calc, { opts: timely(d) && tmBy(d) !== "m" ? calcsFor(d) : short(calcsFor(d), CSH), off: calcsFor(d).length < 2 ? (d.split ? "Not with a split." : "None fits this chart.") : "" }),
      d.form === "mix" ? R("as0", "The first is drawn as", "seg", d.as0, { opts: ASO }) : null,
      d.form === "bridge" ? R("cmp", "Compare", "pick", d.cmp || "", { opts: short(CMPS, { "": "On the month before", yoy: "On a year before", ytd: "Year to date", pick: "Two months I choose" }) }) : null,
      twoRow(d, 0, R), twoRow(d, 1, R),
      d.form === "bridge" ? R("list", "Drawn as", "seg", d.list ? "1" : "0", { opts: [["0", "Steps from one total to the other", "Steps"], ["1", "A list of every change, the largest first", "A list"]] }) : null];
    // how each value is worked out, in its own card; what it cannot be is greyed with its reason (point C3)
    if (WYF[d.form] && PORTAL.stand) what.splice.apply(what, [1, 0].concat(wyVals(d).filter(function (k, j, a) { return k && MEAS[k] && a.indexOf(k) === j; }).map(function (k, j) {
      var no = {}, own = k === d.m && (d.op || d.per), o = own ? "" : wyOf(k), g = wyG(d, k); PORTAL.stand.WAYS.forEach(function (w) { var y = wyWhy(d, k, w[0]) || wyNot(d, k, w[0]); if (y) no[w[0]] = y; });
      return R("ag." + k, "Work it out as", "seg", own ? "" : o ? g || (MEAS[k].over ? "div" : "sum") : MEAS[k].avg ? "avg" : MEAS[k].people || MEAS[k].ids || MEAS[k].count ? "diff" : MEAS[k].one || k === "rows" ? "count" : "", { opts: PORTAL.stand.WAYS.map(function (w) { return o && MEAS[k].over && w[0] === "sum" ? ["div", "Divided", "Divided"] : [w[0], w[1], w[1]]; }), no: no, n: j + 1 });      // (a division of one's own: its two totals divided, never a sum of its rows, step R-Total-3)
    })));
    if ((m && m.people) || (d.xm || []).some(function (x) { return MEAS[x] && MEAS[x].people; })) what.push(R("twice", "A person in two groups", "seg", d.twice ? "1" : "0", { opts: [["0", "Counts once, in the group they are in now", "Once"], ["1", "Counts in each group they have lines in", "In each"]], off: NODIM[d.form] ? "A big figure is one number." : "" }));
    if (d.form === "figs") {      // a row of figures: each one's calculation, name, measure and what it reads (plan step OL-5)
      what = []; (d.figs || []).forEach(function (Fg, j) {
        var n1 = j + 1, mem = function () { return Fg.dim && D.dims[Fg.dim] ? D.dims[Fg.dim].filter(function (x) { return x !== "" && x != null; }).map(function (x) { return [String(x), String(x)]; }) : []; };
        what.push(R("figs." + j + ".calc", "Figure " + n1, "pick", Fg.calc, { opts: [["-", "Take this one out"]].concat(FCALC), n: n1 }));
        what.push(R("figs." + j + ".k", "Its name", "text", Fg.k || "", { max: 60, place: "As it is", n: n1 }));
        what.push(R("figs." + j + ".m", "Measure", "pick", Fg.m, { opts: ms, n: n1 }));
        if (FDIM[Fg.calc]) what.push(R("figs." + j + ".dim", "Of", "pick", Fg.dim, { opts: dims, n: n1 }));
        if (Fg.calc === "share" || Fg.calc === "pair") what.push(R("figs." + j + ".value", "Member", "pick", Fg.value || "", { opts: [["", "Choose\u2026"]].concat(mem()), n: n1 }));
        if (Fg.calc === "pair") what.push(R("figs." + j + ".value2", "Beside", "pick", Fg.value2 || "", { opts: [["", "Choose\u2026"]].concat(mem()), n: n1 }));
        if (Fg.calc === "top") what.push(R("figs." + j + ".n", "How many", "num", Fg.n || 1, { place: "1", n: n1 }));
        if (Fg.calc === "withsub" || Fg.calc === "permonth") what.push(R("figs." + j + ".sub", Fg.calc === "permonth" ? "For each" : "With", "pick", Fg.sub || "", { opts: [["", "Nothing"]].concat(ms), n: n1 }));
        what.push(R("figs." + j + ".note", "Under it", "text", Fg.note || "", { max: 80, place: "As it is", n: n1 }));
      });
      if ((d.figs || []).length < NFIG) what.push(R("figs.add", "One more", "pick", "", { opts: [["", "Add\u2026"]].concat(FCALC) }));
    }
    if (d.form === "lines") { var lks = lineKeys().concat(Object.keys(env.lineCols || {})), lnm = function (k) { var c = lineCol(k); return c ? c.label : k; };
      what = [R("cols", "Columns", "multi", (d.cols || []).slice(), { opts: function () { return lks.map(function (k) { return [k, lnm(k)]; }); }, says: (d.cols || []).map(lnm), hint: "In the order chosen; none chosen shows every column." })]; }
    if (d.form === "keys") {
      var KW = { name: "Its name", id: "Its ID", status: "Status", spark: "Trend", share: "Share", change: "Change between the two months", first: "First month", last: "Last month", months: "In how many months" };
      var kopts = Object.keys(KW).map(function (k) { return [k, KW[k]]; }).concat(ms, dims.filter(function (x) { return x[0] !== d.dims[0]; }).map(function (x) { return ["main:" + x[0], "Main " + low(x[1])]; }), dims.filter(function (x) { return x[0] !== d.dims[0]; }).map(function (x) { return ["n:" + x[0], "How many " + low(DIM[x[0]].many)]; }));
      var kv = (d.cols || []).map(function (c) { return c[2] ? c[0] + ":" + c[2] : c[0]; });
      what = what.slice(0, 1).concat([R("cols", "Columns", "multi", kv, { opts: function () { return kopts; }, says: (d.cols || []).map(function (c) { return c[1] || (kopts.filter(function (o) { return o[0] === (c[2] ? c[0] + ":" + c[2] : c[0]); })[0] || [0, c[0]])[1]; }) }),
        R("run", "A member", "seg", d.run ? "1" : "0", { opts: [["0", "Is counted month by month: active, new, stopped", "Monthly"], ["1", "Runs from its first month to its last: running, new, stopped", "Runs on"]], off: C.month === undefined ? "Needs months in the data." : "" })]);
    }
    what = cfRows(d, R, ms, what);      // the choices of the forms of step CP2
    if (d.form === "flow") what = [];
    if (d.form === "mix" || d.form === "score" || d.form === "pivot") {
      d.more.forEach(function (Lr, j) {
        what.push(R("more." + j + ".m", "Measure " + (j + 2), "pick", Lr.m, { opts: [["-", "Take this one out"]].concat(ms), n: j + 2 }));
        if (d.form === "mix") { what.push(R("more." + j + ".as", "Drawn as", "seg", Lr.as, { opts: ASO, n: j + 2 })); what.push(R("more." + j + ".axis", "Scale", "seg", Lr.axis, { opts: [["l", "On the left scale", "Left"], ["r", "On the right scale", "Right"]], n: j + 2 })); }
        if (d.form === "score") { what.push(R("more." + j + ".goal", "Its goal", "num", Lr.goal, { place: "No goal", n: j + 2 })); what.push(R("more." + j + ".low", "It is", "seg", Lr.low ? "1" : "0", { opts: [["0", "A goal: more is better", "Goal"], ["1", "A limit: less is better", "Limit"]], n: j + 2 })); }
      });
      if (d.more.length < NMORE) what.push(R("more.add", "One more", "pick", "", { opts: [["", "Add\u2026"]].concat(ms.filter(function (x) { return x[0] !== d.m && !d.more.some(function (Lr) { return Lr.m === x[0]; }); })) }));
    }
    var one = d.form === "table" || d.form === "pivot" ? "row" : d.form === "pie" || d.form === "ring" || d.form === "pie2" ? "slice" : d.form === "treemap" ? "box" : d.form === "bars" ? "bar" : d.form === "scatter" ? "dot" : "column";
    var byHint = d.drill ? "In this order: a click on one goes down to the next." : d.dims.length > 1 ? "Each combination of them is one " + one + "." : "Dimensions, up to " + NDIM + " with the one it is split by";
    var by = d.dims.map(function (k, j) { return R("dim." + j, j ? "Then by" : "By", "pick", k, { opts: (j ? [["-", "Take this one out"]] : []).concat(free(k)), n: j + 1, hint: j ? "" : byHint }); });
    if (!NODIM[d.form] && !full && d.form !== "keys" && d.form !== "flow" && d.form !== "stock" && d.form !== "fmap") by.push(R("dim.add", "One more", "pick", "", { opts: [["", "Add\u2026"]].concat(free("")) }));
    // a date's days by week, quarter or year, beside the field; what its file cannot say is greyed with its reason (point C2)
    d.dims.concat(d.split && !d.sy ? [d.split] : []).forEach(function (k, j) {
      if (!tmOwn(k) || d.form === "timeline" || d.form === "pivot") return; var no = {}; ["d", "w"].forEach(function (g) { if (!tmCan(k, g)) no[g] = "This date holds months alone: its days are not in the file."; }); if (d.sy) no.y = "Year stands in the colours.";
      by.push(R("pg." + k, "Its days by", "seg", tmG(d, k), { opts: PORTAL.periods.GROUPS.slice().reverse().map(function (g) { return [g[0], g[1], g[1]]; }), no: no, n: j + 1 }));
    });
    var rowsOff = !!NODIM[d.form] || d.form === "map" || d.form === "fmap" || d.form === "pie" || d.form === "ring" || d.form === "pie2" || d.form === "treemap" || d.form === "waterfall" || d.form === "scatter" || (timely(d) && d.form !== "table" && d.form !== "heat");
    by = by.concat([
      R("split", d.form === "table" || d.form === "heat" || d.form === "pivot" ? "Split into columns by" : "Split into colours by", "pick", tmSy(d) || (d.split && yearDate(d) === d.split && tmG(d, d.split) === "y") ? "@y" : d.split, { opts: [["", "Nothing"]].concat(free(d.sy ? "" : d.split), yearDate(d) && SYF[d.form] ? [["@y", "Year"]] : []), off: NODIM[d.form] ? "A big figure is one number." : ONE[d.form] ? "This chart is not split." : full && !d.split ? "It has its " + NDIM + " dimensions." : "" }),
      R("mode", "The parts stand", "seg", d.mode, { opts: MODES.filter(function (x) { return x[0] !== "side" || d.form === "columns"; }).map(function (x) { return [x[0], x[1], { "": ["M5 20h5V7H5z", "M5 13h5", "M14 20h5V11h-5z", "M14 15h5"], full: ["M5 20h5V4H5z", "M5 13h5", "M14 20h5V4h-5z", "M14 9h5"], side: ["M4 20h4V9H4z", "M10 20h4v-6h-4z", "M16 20h4V5h-4z"] }[x[0]]]; }), off: !d.split || d.sy || !MODEF[d.form] ? "For columns, bars or an area that is split." : "" }),
      d.form === "columns" && d.split ? R("sln", "One as a line", "pick", d.sln || "", { opts: [["", "None"]].concat(partsOf(d)), off: d.mode === "full" ? "Not to 100%: each part is a share of its column." : "" }) : null,
      R("top", "Largest only", "pick", d.top, { opts: [[0, "All of them"]].concat(TOPS.concat(d.top && TOPS.indexOf(d.top) < 0 ? [d.top] : []).sort(function (a, b) { return a - b; }).map(function (n) { var w = d.tl ? "smallest" : "largest"; return [n, "The " + n + " " + w + ", the rest together", "The " + n + " " + w]; })), off: !TOPF[d.form] || timely(d) || d.sy ? NO : "" }),
      d.top && TOPF[d.form] && !timely(d) && !d.sy ? R("tl", "Which", "seg", d.tl ? "1" : "0", { opts: [["0", "Largest"], ["1", "Smallest"]] }) : null, d.top && TOPF[d.form] && !timely(d) && !d.sy ? R("topn", "How many", "num", d.top, { place: "All" }) : null,
      R("rank", "Rank", "switch", !!d.rank, { words: "Number each by its rank", off: d.form !== "bars" && d.form !== "table" ? "For bars or a table." : "" }),
      d.form === "table" ? R("xm", "Other measures", "multi", (d.xm || []).slice(), { opts: function () { return ms.filter(function (x) { return x[0] !== d.m; }); }, says: (d.xm || []).map(function (k) { return MEAS[k] ? MEAS[k].label : k; }), hint: "Each is a column of its own, up to four." }) : PORTAL.beside.FORMS[d.form] ? R("xm", "Other measures", "multi", (d.xm || []).slice(), { opts: function () { return ms.filter(function (x) { return x[0] !== d.m; }); }, says: (d.xm || []).map(function (k) { return MEAS[k] ? MEAS[k].label : k; }), off: d.split ? "Not with a split." : "", hint: "Each beside the first, with a colour of its own, up to two." }) : null,
      d.form === "table" ? R("chg", "Change", "switch", !!d.chg, { words: "The change between two months", off: !DIM.month ? "Needs months in the data." : "", hint: CMPAGE ? "Between the two months the page compares." : "The latest month on the one before." }) : null,
      R("count", "How many", "switch", !!d.count, { words: "How many it has, in its title", off: NODIM[d.form] || d.form === "keys" ? NO : "" }),
      R("n", "Show", "pick", d.n, { opts: [[0, "As many as fit"]].concat(ROWS.map(function (n) { return [n, n + " at a time"]; })), off: rowsOff ? NO : "" }),
      R("sort", "Order", "seg", d.sort, { opts: [["value", "Largest first", ["M6 5v14", "M3 16l3 3 3-3", "M12 7h9", "M12 12h6", "M12 17h3"]], ["name", "By name", "A\u2013Z"], ["data", "As in the data", ["M4 5h16v14H4z", "M4 10h16", "M4 14.5h16", "M9 5v14"]]].concat(ORDF[d.form] ? [["by", "By another figure", ["M5 20v-7", "M10 20V8", "M15 20v-4", "M18 9V4", "M16 6l2-2 2 2"]], ["hand", "By hand", ["M9 6h.01", "M9 12h.01", "M9 18h.01", "M13 6h7", "M13 12h7", "M13 18h7"]]] : []),
        turn: ORDF[d.form] ? { value: "Smallest first", name: "Z to A", data: "Last row first", by: "Smallest first", hand: "Turned round" } : null, up: d.up, off: !!NODIM[d.form] || timely(d) || d.sy ? NO : "" }),
      d.sort === "by" && ORDF[d.form] ? R("sb", "By which figure", "pick", d.sb, { opts: ms }) : null].concat(d.sort === "hand" && ORDF[d.form] ? Object.keys(d.hand || {}).filter(function (k) { return k === "*" ? d.dims.length > 1 : k === d.split || (d.dims.length === 1 && d.dims[0] === k); }).map(function (k) { return R("hand." + k, k === d.split ? "Its colours in this order" : "In this order", "hand", handList(d, k)); }) : [], [
      R("drill", "Deeper", "switch", !!d.drill, { words: "Go deeper by a click", off: !DRILLF[d.form] || d.dims.length < 2 ? "Needs two dimensions or more." : "", hint: "One dimension at a time, inside the tile." }),
      R("multi", "Small charts", "pick", d.multi, { opts: [["", "No, one chart"]].concat(DIMS.filter(function (x) { return d.dims.indexOf(x.key) < 0; }).map(function (x) { return [x.key, "One per " + low(x.label)]; })), off: !MULTIF[d.form] || !!d.split || PORTAL.beside.on(d) ? "For columns, a line or an area, without a split." : "", hint: "One per member, on one scale." }),
      R("slice", "A filter on the tile", "pick", d.slice, { opts: [["", "None"]].concat(DIMS.filter(function (x) { return d.dims.indexOf(x.key) < 0 && x.key !== d.split; }).map(function (x) { return [x.key, x.label]; })), hint: "A list in the tile, for this KPI only." })]));
    var filt = DIMS.map(function (x) {
      var k = x.key;
      return R("f." + k, x.label, "multi", (Array.isArray(d.f[k]) ? d.f[k] : []).slice(), { own: k !== "month", many: x.many, opts: function () {
        return offers(d, k, Array.isArray(d.f[k]) ? d.f[k] : null);
      }, says: PORTAL.filters.rule(d.f[k]) ? [ruleSays(d.f[k])] : (d.f[k] || []).map(function (nm) { return k === "month" && has(MI, nm) ? X.monYear(nm) : nm; }) });
    });
    var alOk = !!{ figure: 1, spark: 1, table: 1, pivot: 1, text: 1, bars: 1 }[d.form], AL = { l: ["M4 6h16", "M4 10h10", "M4 14h16", "M4 18h10"], c: ["M4 6h16", "M7 10h10", "M4 14h16", "M7 18h10"], r: ["M4 6h16", "M10 10h10", "M4 14h16", "M10 18h10"] };
    var ALS = [["", "As the chart sets it", "Auto"], ["l", "Left", AL.l], ["c", "Centre", AL.c], ["r", "Right", AL.r]];
    var td9 = timed(d), fmt = [
      R("nf", "Figures as", "seg", d.nf, { opts: [["", "As the measure is", "Auto"], ["num", "Number: 1,234", "1,234"], ["k", "Thousands: 1.2K", "K"], ["mil", "Millions: 1.23M", "M"], ["cur", "Currency: " + CUR + "1,234", CUR], ["acc", "Accounting: a figure below zero in brackets", "(" + CUR + ")"]], plain: true }),
      R("dec", "Decimals", "seg", d.dec, { opts: [["", "As fits", "Auto"], ["0", "No decimals", "0"], ["1", "One decimal", ".0"], ["2", "Two decimals", ".00"]], plain: true }),
      R("df", "Months as", "pick", d.df, { opts: DFS.map(function (x) { return [x[0], x[0] ? "Written " + x[1] : "As the chart sets it"]; }), off: td9.dims.concat(td9.split ? [td9.split] : []).indexOf("month") < 0 ? "No month in this KPI." : "" }),
      R("align", "Text stands", "seg", ALIGNS[d.form] || d.act ? d.align : "", { opts: ALS, off: !alOk ? "For a figure, bars, a table or a text." : "" }),
      R("nalign", "Figures stand", "seg", d.nalign, { opts: ALS, off: !alOk || d.form === "text" || d.form === "bars" ? "For a figure or a table." : "" }),
      R("pas", "Show figures as", "pick", d.pas, { opts: [["", "As they are"], ["row", "Share of the row"], ["col", "Share of the column"], ["tot", "Share of the whole"], ["run", "Running along the row"]], off: d.form !== "pivot" || !adds(d) ? "For a pivot table of a measure that adds up." : "" }),
      R("cf", "Highlight", "seg", d.cf, { opts: [["", "No highlight", "None"], ["bars", "Data bars", ["M4 6h16", "M4 12h10", "M4 18h5"]], ["scale", "Colour scale", ["M4 4h7v7H4z", "M13 4h7v7h-7z", "M4 13h7v7H4z", "M13 13h7v7h-7z"]], ["icons", "Marks: high, middle, low", ["M6 6.5a1.5 1.5 0 1 0 .01 0", "M6 12a1.5 1.5 0 1 0 .01 0", "M6 17.5a1.5 1.5 0 1 0 .01 0", "M11 7.5h9", "M11 13h9", "M11 18.5h9"]]], off: d.form !== "pivot" ? "For a pivot table." : "" })];
    var NOEYE = ["M3 3l18 18", "M10.6 6.2A9.6 9.6 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3 3.5", "M6.5 7.6A16 16 0 0 0 2 12s4 6 10 6a9.6 9.6 0 0 0 3-.5"];
    var lab = [
      R("lab", "Figures", "switch", !PORTAL.plot.mute((D2 || d).form, d.lab), { words: "Figures on the chart", off: d.form === "pivot" ? "A table writes its figures in its cells." : "" }),      // (not for a pivot: only what works is offered, the reviewer's F82)
      R("leg", "Legend", "seg", d.leg, { opts: [["", "Legend below", ["M4 4h16v10H4z", "M7 19h2", "M12 19h5"]], ["a", "Legend above", ["M4 10h16v10H4z", "M7 5h2", "M12 5h5"]], ["l", "Legend at the left", ["M10 4h10v16H10z", "M4 8h3", "M4 12h3", "M4 16h3"]], ["r", "Legend at the right", ["M4 4h10v16H4z", "M17 8h3", "M17 12h3", "M17 16h3"]], ["off", "No legend", NOEYE]], off: d.form === "pivot" ? "A table has no legend." : "" }),
      R("grid", "Gridlines", "switch", !!d.grid, { words: "Gridlines across the chart", off: !{ columns: 1, line: 1, area: 1, combo: 1, pareto: 1, waterfall: 1, mix: 1, hist: 1 }[d.form] ? "For a chart with columns or a line." : "" }),
      R("sc", "Scale", "seg", d.sc, { opts: [["", "The scale starts at zero", "From zero"], ["fit", "Fitted to the figures (a line)", "Fitted"], ["log", "Logarithmic", "Log"]], plain: true, off: !{ columns: 1, line: 1, area: 1 }[d.form] ? "For columns, a line or an area." : "" })].concat(axRows(d, R));
    var aimOff = !AIM[d.form] || !!d.split || PORTAL.beside.on(d);
    var aim = [
      R("target", d.form === "gauge" || d.form === "bullet" ? "Target" : "Target or limit", "num", d.target, { place: "None", off: aimOff ? NO : "" }),
      R("limit", "It is", "seg", d.limit ? "1" : "0", { opts: [["0", "A target: more is better", "A target"], ["1", "A limit: less is better", "A limit"]], plain: true, off: aimOff || d.target == null ? "Needs a target first." : "" }),
      R("trend", "Trend", "pick", d.trend, { opts: timely(d) && tmBy(d) !== "m" ? [["", "None"], ["line", "A trend line"], ["3", "Trend, and 3 ahead"], ["6", "Trend, and 6 ahead"]] : short(TRENDS, { "3": "Trend + 3 months", "6": "Trend + 6 months" }), off: !TRENDF[d.form] || !!d.split || PORTAL.beside.on(d) || !timely(d) || !!d.multi ? "Over months, without a split." : "" }),
      d.trend && (d.form === "mix" || d.form === "combo") ? R("ta", "The trend of", "pick", String(d.ta || 0), { opts: axNames(d) }) : null,
      R("what", "What if", "switch", !!d.what, { words: "What if: sliders on the tile", off: whatWhy(d) && !d.what ? whatWhy(d) : "", hint: "Sliders on the tile: more or less, beside the real figures." }),
      env.levers === "pick" && d.what && twoOf(d) ? R("wa", "First slider", "pick", twoOf(d)[0], { opts: ms }) : null,
      env.levers === "pick" && d.what && twoOf(d) ? R("wb", "Second slider", "pick", twoOf(d)[1], { opts: ms, hint: "The figure follows the product of the two." }) : null,
      R("hd", "A drag on a mark", "seg", d.hd || "", { opts: [["", "Nothing: a click filters", "Nothing"], ["what", "What if: drag a mark up or down", "What if"], ["pour", "Pour: drag a mark onto another, the total kept", "Pour"]], off: hdWhy(d, d.hd || "what"), hint: d.hd === "pour" ? "Kept as a plan, not data, in a table of its own." : d.hd === "what" ? "A what-if, not data: the total and the gap follow." : "" }),
      R("sl", "Steers the page", "switch", !!d.sl, { words: "The month pointed at drives the others", hint: "The month under the pointer drives the other charts", off: slWhy(d) && !d.sl ? slWhy(d) : "" }),      // words that fit the row, the whole sentence under the pointer (WF3)
      R("bd", "A board to decide at", "switch", !!d.bd, { words: "Cards moved between columns, the total following", off: bdWhy(d) && !d.bd ? bdWhy(d) : "", hint: d.bd ? "Its moves are kept in this browser." : "" }),      // plan step TD6
      d.bd ? R("bdn", "Its columns", "text", PORTAL.board.names(d.bd), { max: 130, place: "Keep, Grow, Cut" }) : null,
      d.bd ? R("bdr", "Their rules, in per cent", "text", PORTAL.board.rules(d.bd), { max: 40, place: "0, 10, -100", hint: "Each column's rule on the figure, in the columns' order." }) : null,
      R("say", "In words", "switch", !!d.say, { words: "Say it in words", off: !SAYF[d.form] || !!d.calc || !!d.multi ? "Not for this chart, a calculation or small charts." : "", hint: "Sentences under the chart: the largest, the change, a month that stands out." })];
    // a figure's goal, its colours, how it shows, what it is compared with and its size: five cards of tiles (step GF1; docs/briefs/mocks/goal-figure.html)
    var gfig = d.form === "figure" || d.form === "spark" ? goalCards(d, R, ms, cx) : null; if (gfig) aim = aim.filter(function (r) { return !r || (r.k !== "target" && r.k !== "limit"); });
    var look = [R("look", "Look", "seg", d.look, { opts: [["", "Modern, with depth", "Flat"], ["3d", "3D: smooth round solids", "3D"]], plain: true, off: !SOLID[d.form] ? "Nothing to raise in this one." : "" })].concat(tonesOf(d).map(function (x) { return R("tone." + x[0], x[1], "colour", (d.tones || {})[x[0]] || "", { std: x[2] }); }));
    if (!cx.box) { look.unshift(R("tall", "Height", "seg", d.tall, { opts: [["low", "Low", ["M4 14h16v6H4z"]], ["", "Standard", ["M4 9h16v11H4z"]], ["high", "Tall", ["M4 4h16v16H4z"]]] , off: d.sm ? "A small figure has one height." : "" }));
      look.unshift(R("size", "Width on the page", "seg", d.size, { opts: sizesOf(d).map(function (z) { return [z[0], z[1], { w2: ["M3 6h3v12H3z"], w3: ["M3 6h4.5v12H3z"], w4: ["M3 6h6v12H3z"], w6: ["M3 6h9v12H3z"], w8: ["M3 6h13v12H3z"], w12: ["M3 6h18v12H3z"] }[z[0]]]; }) })); }
    // a row only for a dimension that leaves members out, or the one just chosen in "Leave out from" (kept for the visit): the card stays light
    var xfo = (LIVE.xfo || {})[view + "|" + d.id] || "";
    var outs = DIMS.filter(function (x) { return x.key !== "month" && ((d.xf && d.xf[x.key]) || x.key === xfo); }).map(function (x) {
      var k = x.key, cur = (d.xf && d.xf[k]) || [];
      return R("xf." + k, x.label, "multi", cur.slice(), { own: true, many: x.many, opts: function () { return offers(d, "", cur, k); }, says: cur.slice() });
    }).concat([R("xf.new", "Leave out from", "pick", "", { opts: [["", "Choose\u2026"]].concat(dims.filter(function (x) { return x[0] !== "month" && !(d.xf && d.xf[x[0]]) && x[0] !== xfo; })) }), R("lo.m", "Leave out those under", "pick", d.lo ? d.lo[0] : "", { opts: [["", "Nothing"]].concat(ms), off: d.dims.length !== 1 || !!d.split ? "For one dimension, without a split." : "" }), d.lo ? R("lo.v", "Under", "num", d.lo[1], { place: "1" }) : null]);
    var nx = Object.keys(d.xf || {}).length + (d.lo ? 1 : 0);
    var nf = Object.keys(d.f).length, keep = function (a) { return a.filter(Boolean); };
    // a text added in the window (the form "Text"): its words, its width and how they stand, nothing of a chart; one that stands is the
    // canvas's thing, typed where it stands (plan step OL2)
    if (def && def.form === "text") return { d: d, secs: [{ id: "what", title: "Text", rows: [R("note", "Text", "text", String(def.note || ""), { max: 600, lines: 4, place: "What this part of the page is about" })] },
      { id: "look", title: "Look", rows: look.filter(function (r) { return r.k === "size"; }).concat([R("align", "Text stands", "seg", def.align || "", { opts: ALS })]) }] };
    [what, by, fmt, lab, aim, look].forEach(function (l) { l.forEach(function (r) { if (!r) return; if (!r.off && !acts(d, r.k) && !(D2 && acts(D2, r.k))) { r.off = NO; if (cx.every) r.mute = 1; } if (!r.off) choicesOf(d, r, D2, cx.every); }); });      // (`every`: what is not shown is said too, for tools/charts-acts.js)
    var secs = pvCards(d, [
      { id: "what", title: "What it counts", rows: keep(what) },
      { id: "by", title: "Grouped by", rows: keep(by), none: !!NODIM[d.form] && "A big figure is one number." }].concat(gfig || [], [totalCard(d, R)].filter(Boolean), [
      { id: "filt", title: "Filters of its own", rows: filt.concat([R("ap", "Stands apart", "switch", !!d.ap, { words: "The page's filters pass it by", idle: !nf, hint: "Off, the page's filters reach it too; where both name a column, the chart's own counts. Without a filter of its own it cannot stand apart." })]), fold: true, says: nf ? nf + (nf === 1 ? " filter on" : " filters on") : "None" },
      { id: "outs", title: "Left out\u2060", rows: keep(outs), fold: true, says: nx ? nx + " on" : "None" },
      { id: "fmt", title: "Numbers and dates", rows: fmt, fold: true },
      { id: "aim", title: "Targets and colours", rows: keep(aim), fold: true },
      { id: "lab", title: "Labels, legend and scale", rows: lab, fold: true },
      { id: "look", title: "Look", rows: look, fold: true }])), SC = standCards(d, secs);
    return SC ? { d: d, secs: secs, say: SC.say, cards: SC.cards } : { d: d, secs: secs };
    /*>app*/
  }
  function openWin(orig, ask) {
    /*app<*/
    if (!ask && editOn()) { if (orig && orig.id) select(orig.id); else if (ASKS) ASKS.chart(""); return; }      // the editing screen: a chart is added in its one Add a chart, changed in its panel (plan step U5)
    if (PORTAL.late.due("shell-panel")) { PORTAL.late.ask("shell-panel", function () { openWin(orig, ask); }); return; }      // its options are the panel's cards, and the panel comes after the shell (step WL1)
    closeWin();
    if (!orig && !ask && roomWhy(1)) { state.said = roomWhy(1); env.render(); return; }      // a full tab says so before the window opens (step NF5)
    var d = clean(orig ? JSON.parse(JSON.stringify(orig)) : ask && ask.seed ? copy(ask.seed) : env.first || { form: "columns", m: M0, dims: [DIMS[0].key], size: "w6" });      // `ask.seed`: a new chart carried from another source (step N14)
    var THS = {};      // the gallery's real charts drawn in this visit, by what each shows (round step R17)
    if (ask && ask.title && !d.title) d.title = ask.title;      // typed before the source was chosen (step AC1)
    if (!orig) d.id = newId(); else if (!String(d.title || "").trim()) d.title = auto(d);      // one kept before titles were typed keeps the name it showed
    // a press outside (observation 457, "Keep and close"): a chart that stood there and was changed is kept as its button keeps it, one step
    // of Undo; a chart not added yet, or one that cannot be drawn so, is left as Cancel leaves it
    var was0 = JSON.stringify(clean(d));
    function outside() {
      if (!(orig || (ask && ask.change)) || ok.disabled || JSON.stringify(clean(d)) === was0) { dismiss(); return; }
      if (!ask) { undoSnap = snapNow(); pushUndo(undoSnap); } ok.click();
    }
    var msg = h("p", { cls: "wg-msg", role: "status", "aria-live": "polite" }), box = null, pn = ask && ask.pane || null;
    // what a switch of source kept and dropped, named (the owner: "drops (and names) the measures, dimensions and filters the new
    // source does not have")
    function saidRow(S) {
      var drops = (S.dropped || []).map(function (x) { var n = h("span", { cls: "wg-drop" }, [h("span", { text: x[0] }), h("b", { text: x[1], translate: x[2] ? "no" : null })]); return n; });
      return h("div", { cls: "wg-said", id: "wg-f-said", role: "status" }, [h("p", { text: "Now from " + S.to + (ask.made ? ". Its form and look are kept; its title follows." : ". Its title, form and look are kept.") }),
        drops.length ? h("p", { text: "Dropped, as this source does not have them:" }) : h("p", { text: "Nothing was dropped: this source has all of it." }), drops.length ? h("div", { cls: "wg-drops" }, drops) : null]);
    }
    // ---- its options are the right panel's own cards (step EN7; observation 459, row 7 of the audit, the owner: "Same cards as panel"): the
    // engine's description of the chart as it stands (`optsOf`), each row made a row of the one panel by PORTAL.optRows, exactly as the
    // editing screen's panel makes them; a change goes through the engine's own `setKey`. No field of an option is made here. The panel
    // wears the page's own styles, so its cards stand in the page, a light child of this root's host, and the pane takes them through its
    // slot, as a view takes the bar's tools (#portal-down); they leave with the window. The cards are made again only when the chart's
    // rows are others (another form, a formula begun); else they are painted
    var R0 = ask && ask.mount || root, hostEl = R0 && R0.host && R0.host.nodeType === 1 ? R0.host : null;
    var cards = document.createElement("div"), O = null, BY = { o: null, r: {} }, pane = null, sig = null, told = ""; cards.className = "wg-cards";
    if (hostEl) { cards.setAttribute("slot", "wg-cards"); hostEl.appendChild(cards); }
    var io = { pre: "", id: function (k) { return "wg-f-" + k.replace(/[^a-z0-9]+/gi, "-"); },
      now: function (k) { if (!O) return null; if (BY.o !== O) { BY = { o: O, r: {} }; O.secs.concat(O.say || [], O.cards || []).forEach(function (s) { s.rows.forEach(function (r) { BY.r[r.k] = r; }); }); } return BY.r[k] || null; },      // the rows listed by key once for each reading: every row asks at every paint
     
      menu: function (b, key, m) { return PORTAL.menu.open(Object.assign({ by: b }, m)); } };
    var ctx = { get: function (k) { var r = io.now(k); return r ? r.v : undefined; }, set: function (k, v, o) { told = setKey(d, k, v) || ""; draw(!!(o && o.live)); } };
    function optsPaint() {
      try { O = optsOf(d, {}) || null; } catch (e) { O = null; }
      var SL = O ? (O.cards ? [Object.assign({ title: "What it shows", form: "top", summary: false, open: true, icon: ["M5 5h14v10H9l-4 4z", "M8 9h8", "M8 12h5"] }, O.say)].concat(O.cards) : O.secs) : null;
      var s2 = SL ? SL.map(function (s) { return s.id + ":" + s.rows.filter(function (r) { return !r.off; }).map(function (r) { return [r.k, r.label, r.hint || "", r.kind === "seg" ? r.opts.length : ""].join("~"); }).join(","); }).join("|") : "";
      if (s2 === sig) { if (pane) pane.paint(); return; }
      var a = document.activeElement, fid = a && cards.contains(a) ? a.id : ""; sig = s2; cards.textContent = "";
      pane = O && PORTAL.panel && PORTAL.optRows ? PORTAL.panel.build(cards, PORTAL.optRows.cards(SL, io, O.cards ? {} : null, function (id) { return O ? O.secs.filter(function (s) { return s.id === id; })[0] : null; }), ctx, { kind: "tile-chart" }) : null;      // the cards a reader folded in the panel are folded here: one kind
      if (pane) requestAnimationFrame(function () { if (cards.isConnected) pane.measure(); });
      var f = fid ? document.getElementById(fid) : null; if (f && cards.contains(f)) f.focus();
    }
    // ---- its steps before the options: where the figures come from, its title, which chart; then the chart itself, live
    var name = h("input", { type: "text", id: "wg-f-title", maxlength: "80", placeholder: "Type a title", "aria-required": "true", value: d.title });
    var made = ask && ask.made || "";      // the way the app made the title that stands here: it follows the figures chosen, until one is typed (step R-Behind)
    name.addEventListener("input", function () { made = ""; if (ask && ask.typed) ask.typed(); d.title = name.value; preview(); ready(); });
    var holder = h("div", { cls: "wg-prev grid", inert: "" }), chartF = h("div", { cls: "wg-gal" + (PORTAL.chooser && PORTAL.chooser.live ? " wg-live" : "") });
    function preview() { holder.textContent = ""; var p = clean(d); p.size = "w12"; holder.appendChild(seenAs(function () { return kpi(p, "wg-preview"); })); }
    // from the figures a deleted dashboard left behind: drawn as the chart it makes is, whole, without the filters that dashboard kept (step CD1)
    function seenAs(fn) { return leftAt(view) && !(ask && ask.change) ? under({ by: {}, bare: 1 }, fn) : fn(); }
    var ok = h("button", { type: "button", cls: "btn pz-go", id: "wg-ok", text: orig ? "Save changes" : ask && ask.ok ? ask.ok : ask ? "Add to the slide" : "Add to the page" });      // `ok`: the asker's own words for what Add does there (a living block's figures on a dashboard; WK1)
    // the title must be typed (the owner: the field starts empty and "Add to the page" stays off until it is filled)
    function ready() { var w = fits(clean(d)), t = !String(d.title || "").trim(); ok.disabled = !!w || t; msg.textContent = told || w || (t ? "Type a title first." : ""); titleF.classList.toggle("need", t); if (pn) pn.told(); }
    ok.addEventListener("click", function () {
      var done = clean(d); if (fits(done) || !String(done.title || "").trim()) return;
      closeWin();
      if (ask) { ask.done(done); return; }      // asked for by another page (a chart for a reader's own slide): the description goes there, this page keeps nothing
      change(function () { var x = orig ? at(orig.id) : -1; if (x >= 0) { if (orig.tab) done.tab = orig.tab; if (orig.shows) done.shows = orig.shows; layout[x] = done; } else layout.push(here(done)); });
      if (quick) { quick = false; saveNow(); if (PORTAL.shell.refreshEdit) PORTAL.shell.refreshEdit(); }
      var el = root.querySelector('[data-wg="' + done.id + '"]'); if (el && el.scrollIntoView) el.scrollIntoView({ block: "center", behavior: "smooth" });
    });
    var no = h("button", { type: "button", cls: "btn", id: "wg-cancel", text: "Cancel" }); no.addEventListener("click", dismiss);
    // the charts as a gallery of real charts (round step R17; the owner's observation 53, "Dashboards' Add window too"): each form
    // this KPI can take drawn live from the page's own figures as it comes into view (PORTAL.chooser.live; the engine's own rule
    // `asForm` says what the KPI becomes in that form), its icon at its corner; a form it cannot take keeps its icon alone, greyed.
    // Kept for the window's visit by what it shows, so a change of an option draws again only what changed. Docked, the icons alone.
    var first = true;
    // A field left by a press on a chart hands its figure over between the press going down and up: the gallery is then made again once the press
    // is through, so the chart pressed is the one chosen (F113)
    var held = false, stale = false;
    chartF.addEventListener("pointerdown", function () {
      held = true; function up() { ["pointerup", "pointercancel"].forEach(function (e) { window.removeEventListener(e, up, true); }); setTimeout(function () { held = false; if (stale) gallery(); }, 0); }
      ["pointerup", "pointercancel"].forEach(function (e) { window.addEventListener(e, up, true); });
    }, true);
    function gallery(focus) {
      if (held && !focus) { stale = true; return; } stale = false;
      var LV = PORTAL.chooser && PORTAL.chooser.live, base = LV ? clean(copy(d)) : null;
      var forms = h("div", { cls: "wg-forms", role: "radiogroup", "aria-label": "Chart" }, FORMS.map(function (f) {
        var no = formWhy(f[0], d), on = d.form === f[0], th = null, p = null;
        if (!no && ask && ask.only && Array.isArray(ask.only.forms) && ask.only.forms.indexOf(f[0]) < 0) no = String(ask.only.why || "This form does not fit here.");      // asked for a living block's figures (observation 201): a form its kind cannot read is greyed
        if (LV && (!no || on) && f[0] !== "text") { try { p = on ? base : asForm(copy(base), f[0]); } catch (e) { p = null; } if (p && fits(p)) p = null; }
        if (p) { var pk = copy(p); pk.id = "wg-th-" + f[0]; pk.size = "w12"; delete pk.title; var sk = JSON.stringify(pk);
          th = THS[sk] || (THS[sk] = LV({ w: 480, cls: "wg-fth", draw: function () { var q = copy(pk); q.title = " "; return seenAs(function () { return kpi(q, pk.id); }); } })); }
        var b = h("button", { type: "button", cls: "wg-form" + (on ? " on" : "") + (th ? " wg-fl" : ""), role: "radio", "aria-checked": on ? "true" : "false", "data-form": f[0], title: no || f[1] }, [h("span", { cls: "wg-fa" }, [th, shape(f[0])]), h("span", { text: f[1] })]);
        b.disabled = !!no && !on; b.addEventListener("click", function () { d.form = f[0]; cfTurn(d); told = ""; draw(false, true); });
        return b;
      }));
      chartF.textContent = ""; chartF.appendChild(forms);
      if (focus) { var f1 = first && !String(d.title || "").trim() && !(window.matchMedia && matchMedia("(pointer: coarse)").matches) ? name : forms.querySelector(".wg-form.on"); if (f1) f1.focus(); }      // the title it waits for has the keys as the builder opens (point F107); by a finger no keyboard comes up unasked
      first = false;
    }
    // what is chosen shows at once: the options as the chart now stands, the gallery (a chart typed in keeps its gallery: `live`), the chart, what is still missing
    function draw(live, focus) { tidyD(d); if (made) { d.title = titleSay(d, made) || d.title; name.value = d.title; } name.setAttribute("data-auto", auto(d)); optsPaint(); if (!live) gallery(focus); preview(); ready(); }
    // "Data source" (step N14, the owner's observation 86; under the title since step AC1, observation 493): the one list of PORTAL.farField;
    // a source switched hands what is described so far to that source's engine (`ask.from.go`), which keeps the form, the title and the look
    // and names what it does not have
    var F = ask && ask.from, fromF = F ? PORTAL.farField(F.list || [], F.now, function (k) { var was = clean(d); was.title = d.title; closeWin(); F.go(k, was); }) : null, saidF = ask && ask.said ? saidRow(ask.said) : null;
    var titleF = h("label", { cls: "wg-f wg-titlef" }, [h("span", { text: "Title" }), name]);
    // a format pane, as the owner chose it from the mock: the title first, the charts flat in one tile and the chart itself on
    // the left; on the right the pane with the options one per line, in cards that fold. Below 900px the pane stands under the chart,
    // which stays in view while the options scroll.
    // the window is laid out again for its size in full screen (wg-max). Asked for inside a window of the asker's (`ask.pane`, step AC1: the
    // one window that adds a chart), the same body stands there and that window's foot says and does what this one's would
    var body = fpDivider(h("div", { cls: "wg-one wg-fp" }, [h("div", { cls: "wg-fp-main" + (saidF ? " wg-hassaid" : "") }, [fromF ? h("div", { cls: "wg-heads" }, [titleF, fromF]) : titleF, saidF, chartF, h("div", { cls: "wg-prevcard" }, [holder])]),
      h("div", { cls: "wg-form-side wg-fp-pane" }, [hostEl ? h("slot", { name: "wg-cards" }) : cards])]));
    if (pn) { win = { close: function () { cards.remove(); } }; pn.put(body, { state: function () { return { text: msg.textContent, ok: !ok.disabled }; }, make: function () { ok.click(); }, leave: closeWin }); draw(false, true); return; }
    win = PORTAL.win.open({ root: R0, cls: "wg-box", title: orig ? "Change a KPI" : ask && ask.from ? "A new chart" : "Add a KPI", line: "What you choose shows at once on the chart.", said: msg, foot: [no, ok], esc: dismiss, out: outside, closed: function () { cards.remove(); },
      body: body,
      full: { key: "kpi", id: "wg-big", changed: function (on, w) { w.el.classList.toggle("wg-max", on); w.el.style.width = w.el.style.height = ""; if (box) draw(); } } });
    box = win.el; draw(false, true);
    /*>app*/
  }
  // A chart's icon is a small drawing of that chart in two colours, the app's blue and the theme's warm second colour, with a pale
  // blue and a pale clay as the third and fourth (round step R17: chart icons "Set 2, blue and clay", the owner's choice from the
  // mock of observation 51). Every colour is a token (--ci1 to --ci4, the axis, the paper...: the block "chart icons in colour" in
  // portal.css and its copy in shell.css), so the dark theme and another app colour have their own. The drawing stands in a chip
  // (.wg-cic), which carries the chosen one's ring and tick. `plain` gives the line drawing in the accent colour, for a row of
  // buttons where an icon stands beside words.
  function shape(form, plain) {
    /*app<*/
    var P = { figure: ["M5 17V7l-2 2", "M10 7h4v5h-4v5h4", "M17 7h4l-3 10"], columns: ["M5 20V11", "M10 20V5", "M15 20v-7", "M20 20V8"], bars: ["M4 6h14", "M4 11h9", "M4 16h16", "M4 21h6"],
      line: ["M3 17l5-6 4 3 4-8 5 4"], area: ["M3 20v-4l5-6 4 3 4-7 5 4v10z"] };
    if (plain) return X.icon(P[form] || P.columns);
    var art = ART || (ART = chartArt()), s = document.createElementNS(SVG, "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "wg-ci"); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
    s.innerHTML = art[form] || art.columns;
    return h("span", { cls: "wg-cic", "data-art": art[form] ? form : "columns" }, [s]);
    /*>app*/
  }
  /*app<*/
  var ART = null;
  function chartArt() {
    function pt(cx, cy, r, a) { var t = (a - 90) * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }
    function n2(x) { return x.toFixed(2); }
    function sector(cx, cy, r, a0, a1) { var p = pt(cx, cy, r, a0), q = pt(cx, cy, r, a1); return "M" + cx + " " + cy + "L" + n2(p[0]) + " " + n2(p[1]) + "A" + r + " " + r + " 0 " + (a1 - a0 > 180 ? 1 : 0) + " 1 " + n2(q[0]) + " " + n2(q[1]) + "Z"; }
    function donut(cx, cy, r0, r1, a0, a1) {
      var p = pt(cx, cy, r1, a0), q = pt(cx, cy, r1, a1), s = pt(cx, cy, r0, a1), u = pt(cx, cy, r0, a0), L = a1 - a0 > 180 ? 1 : 0;
      return "M" + n2(p[0]) + " " + n2(p[1]) + "A" + r1 + " " + r1 + " 0 " + L + " 1 " + n2(q[0]) + " " + n2(q[1]) + "L" + n2(s[0]) + " " + n2(s[1]) + "A" + r0 + " " + r0 + " 0 " + L + " 0 " + n2(u[0]) + " " + n2(u[1]) + "Z";
    }
    function poly(cx, cy, rs) { return rs.map(function (r, i) { var p = pt(cx, cy, r, i * 360 / rs.length); return (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1]); }).join("") + "Z"; }
    function R(x, y, w, ht, c, o) { o = o || {}; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht + '" rx="' + (o.rx != null ? o.rx : 0.7) + '" fill="var(--c' + c + ')"' + (o.op ? ' fill-opacity="' + o.op + '"' : "") + (o.dash ? ' stroke="var(--c' + c + ')" stroke-width=".9" stroke-dasharray="1.4 1.1"' : "") + "/>"; }
    function L(d, c, w, dash) { return '<path d="' + d + '" fill="none" stroke="var(--c' + c + ')" stroke-width="' + (w || 1.1) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + "/>"; }
    function F(d, c, op) { return '<path d="' + d + '" fill="var(--c' + c + ')"' + (op ? ' fill-opacity="' + op + '"' : "") + "/>"; }
    function C(x, y, r, c, op) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="var(--c' + c + ')"' + (op ? ' fill-opacity="' + op + '"' : "") + "/>"; }
    function dots(ps, c, r) { return ps.map(function (p) { return C(p[0], p[1], r || 1.15, c); }).join(""); }
    function pl(ps) { return ps.map(function (p, i) { return (i ? "L" : "M") + p[0] + " " + p[1]; }).join(""); }
    function frame(x, y, w, ht, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht + '" rx="' + rx + '" fill="var(--cip)" stroke="var(--cil)" stroke-width=".8"/>'; }
    var base = L("M3 20.5h18", "ax"), axes = L("M3.5 3.5v17h17", "ax"), card = frame(2.5, 3.5, 19, 17, 3), sheet = frame(3, 4.5, 18, 15, 1.8);
    var top = "M4.8 4.5h14.4a1.8 1.8 0 0 1 1.8 1.8v2.4H3V6.3a1.8 1.8 0 0 1 1.8-1.8z";
    var ln1 = [[5, 13], [8.8, 8.6], [12.6, 10.6], [16.4, 5.2], [19.6, 7.2]];
    return {
      figure: card + L("M7 15.5V8.5l-1.6 1.4", "i1", 2) + L("M10.6 9.6c.4-.9 1.2-1.3 2-1.3 1.2 0 2 .8 2 1.8 0 1.6-2.4 2.9-4.1 5.4h4.4", "i1", 2) + L("M16.6 8.6h3.2l-2.2 6.9", "i1", 2) + L("M6 18h6", "ax", 1.2),
      columns: base + R(4.4, 10, 3, 10.5, "i1") + R(7.8, 13.6, 3, 6.9, "i2") + R(12.9, 5, 3, 15.5, "i1") + R(16.3, 9.6, 3, 10.9, "i2"),
      bars: L("M3.5 3v18", "ax") + R(3.5, 4.4, 12.5, 2.9, "i1") + R(3.5, 7.7, 8.5, 2.9, "i2") + R(3.5, 12.9, 16.8, 2.9, "i1") + R(3.5, 16.2, 11, 2.9, "i2"),
      line: axes + L(pl([[5, 17.5], [8.8, 14.2], [12.6, 15.8], [16.4, 11.4], [19.6, 12.8]]), "i2", 1.5) + L(pl(ln1), "i1", 1.7) + dots(ln1, "i1"),
      area: axes + F("M4 20.5V12L8.6 8.6l4 2 4-5 3.9 2v12.9z", "i2", 0.9) + F("M4 20.5V16l4.6-2.6 4 1.6 4-4 3.9 1.6v7.9z", "i1"),
      pie: F(sector(12, 12, 9, 0, 150), "i1") + F(sector(12, 12, 9, 150, 250), "i2") + F(sector(12, 12, 9, 250, 318), "i3") + '<g transform="translate(-0.5 -1.4)">' + F(sector(12, 12, 9, 318, 360), "i4") + "</g>",
      ring: F(donut(12, 12, 4.6, 9, 0, 150), "i1") + F(donut(12, 12, 4.6, 9, 150, 250), "i2") + F(donut(12, 12, 4.6, 9, 250, 318), "i3") + F(donut(12, 12, 4.6, 9, 318, 360), "i4"),
      treemap: R(3, 4, 9.8, 16, "i1", { rx: 1.2 }) + R(13.6, 4, 7.4, 8.8, "i2", { rx: 1.2 }) + R(13.6, 13.6, 3.3, 6.4, "i3", { rx: 1 }) + R(17.7, 13.6, 3.3, 6.4, "i4", { rx: 1 }),
      table: sheet + F(top, "i1") + L("M3 12.3h18M3 15.9h18M9.8 8.7v10.8", "il", 0.8),
      map: '<circle cx="12" cy="12" r="9" fill="var(--cip)" stroke="var(--cil)" stroke-width=".8"/>' + L("M12 3c-4 2.6-4 15.4 0 18M12 3c4 2.6 4 15.4 0 18M3.2 12h17.6", "il", 0.6) +
        F("M5.2 9c1.2-2.4 4.4-3.2 6.2-1.8 1.1.9.1 2.6-1.5 3.1-1.1.3-1.1 1.8-2.5 2-1.6.2-2.9-1.4-2.2-3.3z", "i1") + F("M12.8 13.4c1.7-1 4.4-.7 5.3.9.8 1.4-.6 3.1-2.4 3.5-1.6.4-2.5 1.7-3.5.9-.9-.8-.9-4.3.6-5.3z", "i2") + F("M14.4 6.2c1.1-.7 2.8-.4 3 .8.2 1.1-1.1 1.7-2.3 1.5-1.1-.2-1.5-1.6-.7-2.3z", "i3"),
      heat: (function () { var o = [[1, 0.55, 0.22], [0.38, 0.82, 0.6], [0.18, 0.45, 0.92]], s = ""; for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) s += R(3.2 + c * 6, 3.2 + r * 6, 5.4, 5.4, "i1", { rx: 1.1, op: o[r][c] }); return s; })(),
      scatter: axes + dots([[7, 16], [9.6, 12.6], [12.6, 13.6], [15, 9], [18.2, 7]], "i1", 1.4) + dots([[7.6, 9.4], [11, 7.2], [16.4, 15.4], [19, 12.2]], "i2", 1.4),
      combo: base + R(4.2, 12, 3, 8.5, "i1") + R(8.6, 8.4, 3, 12.1, "i1") + R(13, 13.2, 3, 7.3, "i1") + R(17.4, 10.2, 3, 10.3, "i1") +
        L(pl([[5.7, 8], [10.1, 4.6], [14.5, 9.4], [18.9, 5.4]]), "i2", 1.6) + dots([[5.7, 8], [10.1, 4.6], [14.5, 9.4], [18.9, 5.4]], "i2"),
      waterfall: base + R(3.8, 12, 3, 8.5, "i1") + R(8.2, 7.4, 3, 4.6, "i1") + R(12.6, 7.4, 3, 3.8, "i3") + R(17, 11.2, 3, 9.3, "i2") + L("M6.8 12h1.4M11.2 7.4h1.4M15.6 11.2h1.4", "ax", 0.7, "1 .8"),
      gauge: L("M4 16.5a8 8 0 0 1 16 0", "trk", 3.4) + L("M4 16.5a8 8 0 0 1 10.47 -7.61", "i1", 3.4) + L("M12 16.5l3.4-5.2", "ink", 1.6) + C(12, 16.5, 1.7, "ink"),
      spark: card + L("M6.4 11.6V6.6l-1.2 1", "i1", 1.8) + L("M9 7.4c.3-.6.9-.9 1.5-.9.9 0 1.5.6 1.5 1.3 0 1.2-1.8 2-3 3.8h3.2", "i1", 1.8) + F("M4.5 19V16.6l3.6-1.8 3 1.2 3.8-3 4.6 1.4V19z", "i2", 0.28) + L("M4.5 16.6l3.6-1.8 3 1.2 3.8-3 4.6 1.4", "i2", 1.4),
      mix: base + F("M3 20.5v-6l5-2 5 3 8-4.5v9.5z", "i3", 0.4) + R(5, 11, 2.6, 9.5, "i1") + R(10.2, 7.4, 2.6, 13.1, "i1") + R(15.4, 12.4, 2.6, 8.1, "i1") +
        L(pl([[3.6, 8], [8.3, 4.8], [13.5, 8.8], [20.4, 3.8]]), "i2", 1.6) + dots([[8.3, 4.8], [13.5, 8.8]], "i2", 1.1),
      pivot: sheet + F(top, "i1") + F("M3 8.7h6.6v10.8H4.8A1.8 1.8 0 0 1 3 17.7z", "i2", 0.28) + R(3, 12.3, 18, 3.6, "i1", { rx: 0, op: 0.22 }) + L("M3 12.3h18M3 15.9h18M9.6 8.7v10.8M15.3 8.7v10.8", "il", 0.8),
      funnel: R(3, 4, 18, 3.5, "i1", { rx: 1.2 }) + R(5.25, 8.4, 13.5, 3.5, "i2", { rx: 1.2 }) + R(7.5, 12.8, 9, 3.5, "i3", { rx: 1.2 }) + R(9.75, 17.2, 4.5, 3.5, "i4", { rx: 1.2 }),
      pareto: base + R(4, 6, 3, 14.5, "i1") + R(7.6, 10.2, 3, 10.3, "i1") + R(11.2, 13.8, 3, 6.7, "i1") + R(14.8, 16.4, 3, 4.1, "i1") + R(18.4, 18.2, 3, 2.3, "i1") +
        L("M5.5 14.4C8 9 11 7.6 12.7 6.6S17.6 4.5 19.9 4", "i3", 1.5) + dots([[5.5, 14.4], [9.1, 9.6], [12.7, 6.6], [16.3, 5], [19.9, 4]], "i3", 1.05),
      bullet: R(3, 7.5, 7.6, 9, "b1", { rx: 0 }) + R(10.6, 7.5, 5.6, 9, "b2", { rx: 0 }) + R(16.2, 7.5, 4.8, 9, "b3", { rx: 0 }) + R(3, 10.5, 11.4, 3, "i1", { rx: 0.6 }) + L("M17.2 8.6v6.8", "ink", 1.8),
      radar: L(poly(12, 12.4, [8.6, 8.6, 8.6, 8.6, 8.6, 8.6]) + poly(12, 12.4, [4.6, 4.6, 4.6, 4.6, 4.6, 4.6]), "il", 0.7) + L("M12 3.8v17.2M4.55 8.1l14.9 8.6M4.55 16.7l14.9-8.6", "il", 0.5) +
        '<path d="' + poly(12, 12.4, [7.8, 5.8, 7.4, 4.6, 6.4, 7]) + '" fill="var(--ci2)" fill-opacity=".35" stroke="var(--ci2)" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<path d="' + poly(12, 12.4, [4.8, 8.2, 4.4, 7.2, 3.8, 5.2]) + '" fill="var(--ci1)" fill-opacity=".45" stroke="var(--ci1)" stroke-width="1.2" stroke-linejoin="round"/>',
      hist: base + R(3.4, 16, 3.3, 4.5, "i1", { rx: 0.4 }) + R(6.9, 10.5, 3.3, 10, "i1", { rx: 0.4 }) + R(10.4, 5.5, 3.3, 15, "i1", { rx: 0.4 }) + R(13.9, 9.5, 3.3, 11, "i1", { rx: 0.4 }) + R(17.4, 15, 3.3, 5.5, "i1", { rx: 0.4 }),
      fmap: F("M3 6.4l5-2 3 1.6-.6 4.6-3.4 2.2L3 11z", "i1") + F("M11.4 6l5-2 4.6 2-1 4.6-4.4 1-4.8-1.2z", "i3") + F("M3.4 12.2l3.8 1.6 3.2-2.2 1 4.6-3 4-4-2.6z", "i4") + F("M11.4 11.6l4.4 1.2 4.6-1.2.2 5.4-4.6 3-4-3.2z", "i2") + L("M11 5.6l-.6 5L7.2 13M10.8 10.6l4.8 1.4 4.8-1.2M10.6 11.4l1 5", "ink", 0.6),
      pie2: F(sector(8, 12, 6.8, 118, 300), "i1") + F(sector(8, 12, 6.8, 300, 422), "i2") + F(sector(8, 12, 6.8, 62, 118), "i4") + L("M14 8.8L18.4 7.6M14 15.2L18.4 16.4", "ax", 0.8) + F(sector(18.4, 12, 4.4, 0, 200), "i3") + F(sector(18.4, 12, 4.4, 200, 360), "i4"),
      stock: base + L("M6 5.5v11M12 3.5v9M18 7v11", "ax", 1.2) + R(4.3, 8, 3.4, 6, "i1", { rx: 0.6 }) + R(10.3, 5.4, 3.4, 5, "i2", { rx: 0.6 }) + R(16.3, 9.4, 3.4, 6, "i1", { rx: 0.6 }),
      whisker: L("M7.5 3.8v3.4M7.5 15v4.4M5.8 3.8h3.4M5.8 19.4h3.4", "ax", 1) + R(5, 7.2, 5, 7.8, "i1", { rx: 1 }) + L("M5 11.2h5", "ink", 1.1) +
        L("M16.5 6v3M16.5 14.6v3.6M14.8 6h3.4M14.8 18.2h3.4", "ax", 1) + R(14, 9, 5, 5.6, "i2", { rx: 1 }) + L("M14 12h5", "ink", 1.1),
      sun: F(donut(12, 12, 2.6, 5.9, 0, 170), "i1") + F(donut(12, 12, 2.6, 5.9, 170, 290), "i2") + F(donut(12, 12, 2.6, 5.9, 290, 360), "i3") +
        F(donut(12, 12, 6.6, 9.6, 0, 100), "i1", 0.72) + F(donut(12, 12, 6.6, 9.6, 100, 170), "i1", 0.45) + F(donut(12, 12, 6.6, 9.6, 170, 240), "i2", 0.72) + F(donut(12, 12, 6.6, 9.6, 240, 290), "i2", 0.45) + F(donut(12, 12, 6.6, 9.6, 290, 360), "i3", 0.6),
      bubble: axes + C(9.4, 13, 4.3, "i1", 0.88) + C(16.2, 8.2, 3.1, "i2", 0.88) + C(17, 16.4, 2, "i3", 0.9) + C(6.6, 6.8, 1.6, "i4", 0.9),
      slicer: L("M4 4.8h7", "ax", 1.4) + R(3.5, 7.6, 7.8, 3.4, "i1", { rx: 1.7 }) + frame(12.7, 7.6, 7.8, 3.4, 1.7) + frame(3.5, 12.4, 7.8, 3.4, 1.7) + R(12.7, 12.4, 7.8, 3.4, "i1", { rx: 1.7 }) + frame(3.5, 17.2, 7.8, 3.4, 1.7) + frame(12.7, 17.2, 7.8, 3.4, 1.7),
      timeline: L("M4 5.6h7", "ax", 1.4) + frame(3, 9.6, 18, 6.4, 1.6) + R(7.6, 9.6, 8.8, 6.4, "i1", { rx: 1.6 }) + L("M5.3 18.6v1.2M9.8 18.6v1.2M14.2 18.6v1.2M18.7 18.6v1.2", "ax", 0.9),
      score: C(5, 6.4, 1.7, "rg") + R(8.4, 5.5, 12.6, 1.8, "trk", { rx: 0.9 }) + R(8.4, 5.5, 11.2, 1.8, "rg", { rx: 0.9 }) +
        C(5, 12, 1.7, "ra") + R(8.4, 11.1, 12.6, 1.8, "trk", { rx: 0.9 }) + R(8.4, 11.1, 7.6, 1.8, "ra", { rx: 0.9 }) +
        C(5, 17.6, 1.7, "rr") + R(8.4, 16.7, 12.6, 1.8, "trk", { rx: 0.9 }) + R(8.4, 16.7, 4, 1.8, "rr", { rx: 0.9 }),
      fcast: base + R(3.8, 14.4, 2.8, 6.1, "i1") + R(7.5, 11.6, 2.8, 8.9, "i1") + R(11.2, 9.4, 2.8, 11.1, "i1") + R(14.9, 7.6, 2.8, 12.9, "i1", { op: 0.22, dash: 1 }) + R(18.6, 5.4, 2.8, 15.1, "i1", { op: 0.22, dash: 1 }),
      // the forms of plan step OL-5: three small figure cards; a sheet of lines; a list with a status mark and a small trend; columns above and below a line
      figs: frame(2, 7, 6, 10, 1.4) + frame(9, 7, 6, 10, 1.4) + frame(16, 7, 6, 10, 1.4) + L("M3.6 10.2h2.8M10.6 10.2h2.8M17.6 10.2h2.8", "ax", 0.8) + L("M3.6 13.4h2M10.6 13.4h2.8M17.6 13.4h1.6", "i1", 1.8),
      lines: sheet + L("M5.5 8h13M5.5 11h13M5.5 14h13M5.5 17h9", "il", 0.9) + L("M5.5 8h4M5.5 11h3M5.5 14h4.5M5.5 17h2.5", "i1", 1.1),
      keys: sheet + L("M5.3 8.4h5M5.3 12h4M5.3 15.6h5.5", "ax", 1) + R(12, 7.5, 2.6, 1.8, "i2", { rx: 0.9 }) + R(12, 11.1, 2.6, 1.8, "i1", { rx: 0.9 }) + R(12, 14.7, 2.6, 1.8, "i2", { rx: 0.9 }) + L("M16 9.2v-1.4M17.2 9.2v-2M18.4 9.2v-1M16 12.8v-.8M17.2 12.8v-1.6M18.4 12.8v-2M16 16.4v-1.8M17.2 16.4v-1.2M18.4 16.4v-.6", "i1", 0.8),
      flow: L("M3 12h18", "ax") + R(4.6, 6.5, 3, 5.5, "i2") + R(4.6, 12, 3, 3, "i3") + R(10.5, 4.5, 3, 7.5, "i2") + R(10.5, 12, 3, 5, "i3") + R(16.4, 7.5, 3, 4.5, "i2") + R(16.4, 12, 3, 2, "i3"),
      bridge: base + R(3, 9, 3, 11.5, "i2") + R(6.8, 9, 3, 3.5, "i3") + R(10.6, 6, 3, 6.5, "i1") + R(14.4, 6, 3, 2, "i3") + R(18.2, 8, 3, 12.5, "i2") + L("M6 9h.8M9.8 12.5h.8M13.6 6h.8M17.4 8h.8", "ax", 0.7, ".8 .6"),
      text: card + R(5.5, 6.6, 9.5, 2.3, "i1", { rx: 1.15 }) + R(5.5, 11, 13, 1.5, "ax", { rx: 0.75, op: 0.7 }) + R(5.5, 14, 13, 1.5, "ax", { rx: 0.75, op: 0.7 }) + R(5.5, 17, 8, 1.5, "ax", { rx: 0.75, op: 0.7 })
    };
  }
  /*>app*/

  board.own = function () { return !!layout && !isStandard(); };      // has the reader an arrangement of their own?
  board.layout = function () { return layout ? kept() : null; };      // what a downloaded page carries
  // what a downloaded file wears (plan step U11): the design theme's values as the tiles' holder takes them (PORTAL.dlook), or null for
  // the house theme; and the dashboard's strip, with what each tile of the file does in each step as PORTAL.dsteps.show says (`ids`: the
  // tile each panel of the file stands for, in order; null for a panel of none)
  // (`th`: which theme, for the page that writes the file alone: its band and its section Downloaded file, step DT4; never written into it)
  board.wear = function () { var L = wornNow(); return L.worn ? { th: wearK, vars: DL.vars(L), tnb: L.tile.border === 0, tns: L.tile.shadow === 0 } : null; };
  board.steps = function (ids) {
    if (!layout) return null; var arr = stepArr(), chips = DS.chips(arr), ways = {}; if (!chips.length) return null;
    chips.forEach(function (c) { var r = DS.show(arr, c.id); ways[c.id] = (ids || []).map(function (id) { return id && r.ways[id] || ""; }); });
    // step DF1 (observation 349, "Same view and animation"): the strip also goes as the thing the canvas's one drawer and one player
    // take (PORTAL.dsteps.thing), and each tile's own place in it (`of`: the steps it shows in, how it comes in, what it points at),
    // so the file lays a step by the app's player; `ways` stays what the rule said, all four ways
    var by = {}; (arr.items || []).forEach(function (it) { if (it && it.id) by[it.id] = it; });
    return PORTAL.filelook.steps(chips, ways, DS.thing(arr), (ids || []).map(function (id) { return id && by[id] ? DS.of(by[id]) : null; }));
  };
  // the view each step keeps, a saved view by its filters as they are now (step SW2, F707): { <step>: { months, F } }
  board.stepViews = function () { var out = {}; if (stepSt) stepSt.steps.forEach(function (s) { var f = stepViewOf(s.id); if (f) out[s.id] = f; }); return out; };
  // what else a downloaded dashboard file needs to stand as the dashboard (step DF1; observation 350), each for the file's panels in
  // their order (`ids` as for the strip), as values: its tabs as PORTAL.tabs lists them, the tab each panel stands on and the one that
  // shows; which tiles the eye list hides; each tile in words (`tileSay`: its name, its In words sentence), for
  // Play's caption; the language those are written in
  // a tile's height and material, cleaned as the app cleans them (PORTAL.matter), with the colour its neon glows in; null: none
  function fxOf(it) {
    var M = PORTAL.matter, f = it && it.fx; if (!M || !f || typeof f !== "object") return null; var hz = M.height(f.hz), mat = M.MATS.indexOf(f.mat) >= 0 ? f.mat : "", out = {};
    if (!hz && !mat) return null; if (hz) out.hz = hz; if (mat) out.mat = mat;
    [["ln", f.ln], ["fill", f.fill]].forEach(function (c) { if (typeof c[1] === "string" && /^#[0-9a-fA-F]{6}$/.test(c[1])) out[c[0]] = c[1]; });
    return out;
  }
  board.ntOver = function (keys) { return ntOver(keys); }; board.ntGrow = function (keys) { return keys.filter(function (k) { return ntGrow({ m: k }); }); }; board.ntCut = function (d) { return ntCut(timed(d), true); };      // the last period that is over, for a downloaded page: by a measure, and of a tile with a filter of its own on time (step FF3)
  board.fileMore = function (ids) {
    if (!layout) return null; var by = {}, ts = TABS.list(layout, tabOrd), out = {}; layout.forEach(function (it) { if (it && it.id) by[it.id] = it; });
    if (ts.length) out.tabs = { list: ts.map(function (x) { return { tab: String(x.tab || ""), name: String(x.name || "") }; }), of: (ids || []).map(function (id) { return id && by[id] ? String(by[id].tab || "") : ""; }), now: String(tabNow(ts.map(function (x) { return x.tab; })) || "") };
    var hid = (ids || []).map(function (id) { return id && by[id] && by[id].hide ? 1 : 0; }); if (hid.some(Boolean)) out.hid = hid;
    out.says = (ids || []).map(function (id) { if (!id || !by[id]) return null; var s = null; try { s = tileSay(id); } catch (e) { s = null; } return s ? { name: String(s.name || ""), words: String(s.words || ""), fx: fxOf(by[id]) } : null; });
    // where each tile stands on a free canvas, its look's own values, the note under it, and the looks the dashboard may stand in (step
    // FX12: the file is the dashboard as it stands on the screen)
    var free = isFree(), lk = lookNow(), T2 = lk ? PORTAL.dmove.lookThings(layout) : null;
    function places(items) {
      var at = {}, f = PL.fine(items.filter(function (it) { return !it.hide; }));
      (ts.length ? ts.map(function (x) { return x.tab; }) : [""]).forEach(function (t) { var o = seatsOf(items.filter(function (it) { return !it.hide && (it.tab || "") === t; }).map(function (it) { return [it, it.size]; })); Object.keys(o).forEach(function (id) { at[id] = PL.span(o[id], f); }); });
      return { f: f, at: (ids || []).map(function (id) { return id && at[id] ? [at[id].col, at[id].row] : null; }) };
    }
    if (free) { out.place = places(layout); out.over = (ids || []).map(function (id) { return id && by[id] && by[id].over ? by[id].zn ? 2 : 1 : 0; }); if (!out.over.some(Boolean)) delete out.over; }
    if (lk) out.looks = { list: PORTAL.looks.ids(lk).map(function (k, i) {
      var w = PORTAL.dmove.lookItems(layout, PORTAL.looks.worn(T2, lk, k)), h2 = {}; w.forEach(function (it) { if (it.hide) h2[it.id] = 1; });
      return { id: k, nm: PORTAL.looks.name(lk, k) || "", n: i + 1, hid: (ids || []).map(function (id) { return id && h2[id] ? 1 : 0; }), place: free ? places(w) : undefined };
    }), now: PORTAL.looks.inHand(lk) || PORTAL.looks.first(lk) };
    var wear = (ids || []).map(function (id) {
      var it = id && by[id], o = {}; if (!it) return null; if (it.memo) o.memo = String(it.memo);
      if (it.fx && !(it.kind === "text" || THING[it.kind])) { var st = fxStyle(it.fx, 0); if (st.box.length) o.box = st.box; if (st.title.length) o.title = st.title; if (it.fx.al) o.tw = 1; }
      return Object.keys(o).length ? o : null;
    }); if (wear.some(Boolean)) out.wear = wear;
    // what the app shows over the figures goes along as values, each only where the core table lets it show (step FL1: notices, matter, the month handle)
    out.fl = { nt: coreOk("notice") ? 1 : 0, mt: coreOk("depth") || coreOk("matter") ? 1 : 0, mh: coreOk("mh") ? 1 : 0 };
    out.lang = PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.now ? String(PORTAL.shell.lang.now()) : "en";
    return out;
  };
  // the tiles as they stand on the screen, for the page's file (step FX12): each with what was changed on it for the moment, in its own place
  board.tiles = function () { return (layout || []).map(function (it) { var h = HOLD[it.id]; return h && (it.type === "kpi" || it.type === "far") ? Object.assign({}, h, { id: it.id, tab: it.tab, at: it.at, size: it.size, hide: it.hide }) : it; }); };
  // the other pages a tile here shows a chart of: their rows are asked for before a file is written
  // which tiles that show a filter reaches (step FL1b, B31): `l` its column's label in small letters, `k` its key (a figure's too) -> { n, of, not: [names], ids: { id: true or false } }
  board.reach = function (l, k) {
    var out = { n: 0, of: 0, not: [], ids: {} }, tabs = tabsOf(), tn = tabs.length ? tabNow(tabs) : null;
    (layout || []).forEach(function (it) {
      if (it.hide || (tabs.length && (it.tab || "") !== tn)) return; var far1 = it.type === "far", sd = STDBY[it.id], bk = it.kind === "block" ? it.bk : null, d = far1 ? it.kpi : bk ? bk.kpi : it.type === "kpi" ? (it.kind || it.form === "text" ? null : HOLD[it.id] || it) : sd && sd.shows ? sd.shows : null; if (!d && !(far1 && it.std)) return;
      var from = far1 ? it.from : bk && bk.from && bk.from !== view ? bk.from : "", E = LIVE.eng[from || view], ok = MEAS[k] && !DIM[k] ? !from && !(d.f && (d.ap || d.f[k])) : !!(E && E.reaches && E.reaches(d, l)) && !(bk && from);
      out.of++; out.ids[it.id] = ok; if (ok) out.n++; else out.not.push(nameOf(it));
    });
    return out;
  };
  // (asked before the board is drawn, for the filters that decide what is drawn: the arrangement as it is kept, of the view that opens)
  function keptItems() {
    if (env.kept && typeof env.kept === "object") return env.kept.items || [];
    var k = canV ? readAll()[view] : null, BM = PORTAL.shell && PORTAL.shell.bookmarks, go = canV && BM && BM.engine ? BM.engine(view) : null, id = go && go.vid ? go.vid : k && k.star, v = k && Array.isArray(k.views) ? k.views.filter(function (x) { return x && x.id === id; })[0] : null; return v && Array.isArray(v.items) ? v.items : [];
  }
  board.farTiles = function () { return (layout || keptItems()).filter(function (it) { return !it.hide && it.type === "far" && it.from; }).map(function (it) { return { id: it.id, from: it.from }; }); };
  board.fars = function () { var o = {}; (layout || []).forEach(function (it) { if (it.type === "far" && it.from) o[it.from] = 1; }); return Object.keys(o); };
  // a tile the file's viewer has no form for, as the app draws it now (step FX12): drawn once out of sight by the board's own drawer, its
  // tools, its ids and whatever acts taken off -> { title, html } (the page's file keeps it beside its values), or null. It stands as it stood
  board.rows = function (but) { var c9 = env.cur() || {}; return (but && c9.without ? c9.without(but) : c9.rows) || []; };      // the lines behind its count of lines: what its filters and controllers let through (step FX13)
  // what a tile's own filters ask of a file (step VF1): the lines it counts now (`rows`), those its own filters choose among (`base`), whether they name nothing in the
  // data (`dead`), and the filters as a file reads them (`f`): a time that moves on as the months it holds today, the largest by the figure that is meant, each in its words (`word`); `why`: it cannot be drawn so; `cut`: a name chosen in the tile's own list, or what it shows follows a controller
  function oneOf9(k, v) { var o = {}; o[k] = v; return o; }
  board.counts = function (d0) {
    var d = clean(d0), no = fits(d); if (no) return { why: no, dead: true, rows: [], base: [], f: {}, word: {}, cut: false };      // asked first, as the app's own drawing does: a filter on a column a newer file no longer has can choose nothing, and no file is refused for it
    var o = own(d), c = env.cur() || {}, F9 = PORTAL.filters, ks = Object.keys(d.f), past = c.loose || c.without, io = ruleIo([]), f = {}, word = {}, live = view + "|" + d0.id, fo = ctlFollow();
    ks.forEach(function (k) {
      var v = d.f[k], by; f[k] = v; if (!F9.rule(v)) { f[k] = v.filter(function (n) { return OWNIO.find(k, n) !== null; }); return; }      // (as set, but for a name the data has no more: F738)
     
      if (v.last) { f[k] = F9.months(v, io.months(), io.now); word[k] = ruleSays(v); } else if (v.top) { by = ruleBy(v.by); if (by !== v.by) { f[k] = Object.assign({}, v, { by: by }); word[k] = ruleSays(v); } }
    });
    var base = apart(d) && c.every ? c.every : ks.length && past ? past(ks) : c.rows; if (OVER && !apart(d)) base = OVER.rows(OVER.bare ? bareCur().rows : base, ks);      // (under another dashboard's filters)
    var W9 = F9.asks(d), all9 = c.every || c.rows;
    var whole = F9.ranks(d.f) || !ks.length && !d.xf ? all9 : F9.own(all9, d.f, d.xf, OWNIO).rows; return { rows: o.rows, whole: whole, asks: W9 === "every" ? whole : W9 === "before" ? base : o.rows, for9: W9 === "every" ? 1 : 0, base: base, dead: o.dead.length > 0, why: "", cut: (!!d.slice && LIVE.slice[live] != null) || folOf(d0.id, fo) === 2, f: f, word: word, said: o.said, gone: o.gone,
      pick: function (list, month) { var g = {}; ks.forEach(function (k) { var v = d.f[k]; if (F9.ranks(oneOf9(k, v)) || (k === "month" && !month)) return; g[k] = v; }); return Object.keys(g).length || d.xf ? F9.own(list, g, d.xf, OWNIO).rows : list; } };      // `pick`: the lines of a list its own filters let through, but for one that ranks and, unless asked, its month (what a file may hold for it, step VF2)
  };
  board.stood = lateStood;      // its holder says the page shown is about to be taken away: where its tiles stand is read now (step CL8)
  // one measure by another, as a downloaded page counts it itself (step VF2, F628; PORTAL.figures.worked): the two measures, how they go together and how the figure is written; null where it is no such measure
  board.made = function (d0) { var d = clean(d0), m = d.op || d.per ? eff(d) : null, a = MEAS[d.m]; return !m || fits(d) ? null : { made: d.op || "per", a: d.m, b: d.op ? d.mb : d.per, label: m.label, one: d.per && !d.op ? UNIT[d.per] : "", cur: a.cur && (!d.op || d.op === "sub") ? 1 : 0, tail: d.op === "pct" ? "%" : !d.op || d.op === "sub" ? a.tail || "" : "", unit: d.unit || "", ratio: m.ratio ? 1 : 0 }; };
  // what a tile takes from a controller it follows (`k`, `e`: only where the controller stands): 0 nothing, 1 how many it shows and nothing else, 2 anything more (its month, a lit member ...)
  function folOf(id, fo) { var st = fo && fo.st && fo.st[id]; return !st ? 0 : Object.keys(st).every(function (k) { return k === "top" || k === "k" || k === "e" || st[k] == null; }) ? 1 : 2; }
  // its description as it stands: with the number a controller gives it now, so a downloaded page counts it so whatever is pressed there (step VF2, F642)
  board.worn = function (d) { var fo = ctlFollow(), x; if (folOf(d.id, fo) !== 1) return d; x = PORTAL.dmove.worn(d, fo.st[d.id], fo.lists[d.id]); return TOPF[x.form] ? x : Object.assign({}, x, { top: 0 }); };
  board.led = function (id) { return Object.keys(ctlPins().what).length > 0 || folOf(id, ctlFollow()) === 2; };      // is a tile's figure other than its lines say: a what-if of the cockpit, a controller it follows (step FX14)
  // `every`: each part of a list or a chart that shows some at once, the arrows' ("1 to 10 of 13"), so the others can be reached where the page cannot draw it itself (step VF2, F643): { html, parts: [html], at }
  board.stands = function (id, every) {
    var i = at(id), it = i < 0 ? null : layout[i], one = it && root ? standOne(it, id, every) : null, l = [], was, k, x; if (!one || !every || !one.more || !env.pageAt) return one;
    was = env.pageAt("wg-" + id); for (k = 0; k < 40; k++) { env.pageAt("wg-" + id, k); x = standOne(it, id, every); if (!x) break; l.push(x.html); if (!x.next) break; } env.pageAt("wg-" + id, was); if (l.length > 1 && was < l.length) { one.parts = l; one.at = was; if (k === 40) one.cut = 1; } return one;
  };
  var OVSTOOD = 0;      // drawn for a page: 1 the page lays what the chart wears itself, 2 it stands with it, at rest (step VF2, F687)
  function standOne(it, id, whole) {      // `whole`: it stands so in the page, with what it wears over its figures at rest; else the page lays that itself
    var g = h("div", { cls: "grid wg-grid", style: "position:fixed;left:-99999px;top:0;visibility:hidden;pointer-events:none;width:" + ((GRID && GRID.clientWidth) || 1200) + "px" }), n = null, c;
    root.appendChild(g); wearPaint(g);
    try {
      OVSTOOD = whole ? 2 : 1; PVSTOOD = true;      // a pivot stands whole in a file, so that the file opens and shuts its groups (widgets/pivots.js `stood`)
      n = tileDraw(it, { grid: g, free: false, put: [], ntIt: [], lit: false }); if (n) { g.appendChild(n); if (n._paint) n._paint(); c = n.cloneNode(true); }
      // a list of the tile (From and To, a filter on the tile) is no control here: what is chosen is said, as in the PDF report (step FX14)
      if (c) { var live = n.querySelectorAll("select"); Array.prototype.forEach.call(c.querySelectorAll("select"), function (x, k) { var o = live[k] && live[k].options[live[k].selectedIndex]; x.parentNode.replaceChild(h("b", { text: o ? o.textContent : "" }), x); }); }
    } catch (e) { c = null; }
    OVSTOOD = 0; PVSTOOD = false; g.remove(); if (!c) return null;
    var pg9 = c.querySelectorAll(".pager .pg"), next = !!pg9.length && !pg9[pg9.length - 1].disabled, more = next || (!!pg9.length && !pg9[0].disabled);
    Array.prototype.forEach.call(c.querySelectorAll("script,iframe,style,.app-only,.wg-pvfun,.wg-pvfa,.wg-pvfx,.wg-pvft,.wg-hr,.wg-quick,.wg-size,.wg-tallh,.wg-corner,.wg-from,.wg-memo,.wg-menu,.wg-dl,.wg-what .wg-wreset,.wg-sks.wg-sk0,.wg-skb,.tip,.pager button,svg.mdi>style"), function (x) { x.remove(); });
    [c].concat(Array.prototype.slice.call(c.querySelectorAll("*"))).forEach(function (x) {
      Array.prototype.slice.call(x.attributes).forEach(function (a) { if (/^(on.*|href|data-wg|data-st.*|data-tv|data-pk|aria-current|tabindex)$/i.test(a.name) && !(a.name === "href" && a.value.charAt(0) === "#")) x.removeAttribute(a.name); });
      x.classList.remove("wg-qgrip"); if (/\b(click|drag)/i.test(x.getAttribute("title") || "")) x.removeAttribute("title");
      if (/^(BUTTON|INPUT|SELECT|TEXTAREA|A)$/.test(x.tagName)) x.setAttribute("tabindex", "-1");
    });
    c.classList.remove("wg-sel"); var t = c.querySelector(".panel-head h3, .panel-head h4");
    var ex = EXPORT[it.id];
    return { title: t ? t.textContent : it.title || it.name || "", html: c.outerHTML, sheet: ex && ex.said && c.querySelector("table") ? ex.said() : undefined, next: next, more: more };      // a table's own columns and rows go with its drawing, for its figures in the file (F264)
  }
  // its connectors for a file (plan step OL-3d; decided "drawn still, as values"): each as the two panels it joins (`ids` as for the
  // strip), its kind, its two ends, its colour where it has one of its own, its width in pixels and whether it is dashed; a connector
  // to a tile the file has no panel for is left out. The file's viewer lays the line itself, as its own page stands
  board.joins = function (ids) {
    var L = coreOk("shape") ? joinList() : [], out = []; ids = ids || [];
    L.forEach(function (j) {
      var a = ids.indexOf(j.a), b = ids.indexOf(j.b), f = j.f || {}; if (a < 0 || b < 0 || out.length >= PORTAL.dmove.LIM.joins) return;
      out.push([a, b, j.p === "line" || j.p === "curve" ? j.p : "elbow", j.a1 ? 1 : 0, j.a2 ? 1 : 0, /^#[0-9a-fA-F]{6}$/.test(String(f.ln || "")) ? String(f.ln) : "", Math.max(0.5, Math.min(12, Math.round((typeof f.lw === "number" ? f.lw : 1.5) * 4 / 3 * 10) / 10)), f.ld ? 1 : 0]);
    });
    return out.length ? out : null;
  };
  // A standard tile the reader chose to see in another form, as the description the engine draws
  // it from (null when it is shown as designed): a downloaded file draws it in that form too (the owner chose "chosen form in HTML files").
  // A chart still exactly as its file made it (plan step OT1): a page's downloaded file leaves it to the file's own panels, which hold
  // its figures, as before the file's tiles were ordinary charts; one changed goes as a panel of its own.
  board.designed = function (id) { var it = (layout || []).filter(function (x) { return x.id === id; })[0]; return !!it && it.type === "kpi" && !it.kind && !!seedId(id) && !seedMine(it); };
  board.chosen = function (id) {
    var it = (layout || []).filter(function (x) { return x.id === id && x.type !== "kpi" && x.type !== "far"; })[0], sd = STDBY[id];
    if (!it || !sd || !it.as) return null;
    if (ASD[id] && ASD[id].form === it.as) return ASD[id];
    try { var sh = showsOf(sd, null), alt = sh && stdForms(sd, sh, it.size || "").filter(function (x) { return x[0][0] === it.as; })[0]; return alt ? alt[1] : null; } catch (e) { return null; }
  };
  // What a downloaded file keeps of a KPI's what-if (step FD3): its sliders as chosen: each lever's key and name, where its slider
  // stands now; null when the tile has none. Values only.
  board.play = function (d) {
    var def; try { def = clean(d); } catch (e) { return { what: null }; }
    var cw = whatWhy(def) || (apart(def) && env.cur().every) ? {} : ctlPins().what, wf = Object.keys(cw).length ? PORTAL.dctl.levers(cw, leversOf(def), def.m, ctlPage().measures) : null; if (wf && !wf.said.length) wf = null;      // the page's what-if as it stands on this tile (step VF1)
    if (!def.what || whatWhy(def)) return { what: null, wf: wf };
    var w = LIVE.what[view + "|" + def.id] || {}, L = leversOf(def);
    return { what: { levers: L.map(function (x) { return [x[0], x[1]]; }), at: L.map(function (x) { return +w[x[0]] || 0; }) }, wf: wf };
  };
  // A living block in a downloaded dashboard file (step DF1; the owner's observation 349, chosen "Same view and animation": it replaces
  // plan step LD1's finished chart): the block goes as itself, as values. `bk`: the block as the tile shows it now (the kind picked in
  // its head for the moment, its measure and grouping held there), cleaned by the blocks' own rule; `fg`: its figures as the dashboard
  // counts them now (PORTAL.blocks.figs' plain values), which the file draws from where it cannot count them itself (a block of
  // another source); `here`: its figures are this page's own, so the file counts them again under its own filters. The file draws it
  // by the canvas's `blockTile` and plays it by the canvas's mover, as the app does
  board.block = function (it) {
    var BL = PORTAL.blocks, b0 = it && (BKKIND[it.id] || it.bk); if (!b0 || !BL) return null;
    var b = BKHOLD[it.id] ? Object.assign({}, b0, { kpi: BKHOLD[it.id], fg: null }) : b0, bk = BL.tile(b), fg = null; if (!bk) return null;
    try { fg = blockFigs(b); } catch (e) { fg = null; }
    return { bk: bk, fg: fg || null, here: b.from === view && !!b.kpi, title: it.title || b.name || BL.called(b) || "", size: it.size || "w6" };
  };
  // what a downloaded file takes from the tiles as drawn (each tile in words) waits for every tile drawn late (plan step PF5);
  // the others are values of the arrangement and of the figures, never of a drawing
  (function (f) { board.fileMore = function () { lateAll(); return f.apply(this, arguments); }; })(board.fileMore);
  board.editing = function () { return state.editing; };
  board.title = function (d) { try { return d.title || auto(clean(d)); } catch (e) { return d.title || ""; } };      // the title a KPI shows: its own, or the one made from its description
  return board;
};
