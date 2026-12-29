  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: goalCards, goalRows, goalTile, sizesOf, totalCard
  offers on PORTAL: nothing
  uses model.js: adds, C, ctlPins, DIM, eff, env, inner, MEAS, MI, SIZES, X
  uses lines.js: cube, LENS, OVER, own, show
  uses forms.js: single, STEER
  uses pivots.js: pvFig
  uses kpi.js: EXPORT
  uses on PORTAL figures.js: figures
  uses on PORTAL goal.js: goal
  */
  // ---- a figure with its goal, small or full (step GF1; points B18 and B46). The rule and the drawing are PORTAL.goal's; here the page's lines
  // are asked: the goal's figure (typed, the total of a column under the same filters, the same months a year before) and what it is compared with
  // the tile's lines under every filter but the months, its own filters first: what a year or a month before is taken from. One whose own dropdown (`slice`) narrows it keeps the lines it shows
  function goalRows(def, o, list) { if (def.slice && o.itself) return o.each(list ? null : 1, list); return !def.slice ? own(def, "month", list).rows : list ? o.rows.filter(function (r) { return list.indexOf(r[C.month]) >= 0; }) : o.rows; }
  // the months asked for, whoever asks: the tile's own, else the page's, the view's it stands under, a controller's, the pointer's, all of them together; null: none, or days
  function goalAsked(def, o) {
    var v = def.f && def.f.month, F = PORTAL.filters, l = null, days = false;
    function by(a) { if (a) l = l ? l.filter(function (m) { return a.indexOf(m) >= 0; }) : a; }
    if (C.month === undefined || def.slice) return null; if (v) return Array.isArray(v) ? v : v.last && !F.daily(v) ? F.months(v, Object.keys(MI).sort(), PORTAL.kpiHost.present()) : null;
    if (o.apart) return null; if (o.steer.length) by([STEER.k]);
    if (LENS) { days = !!LENS.X().month; by(LENS.F().month && Object.keys(LENS.F().month)); return days ? null : l; }
    if (OVER) { days = OVER.days; by(OVER.F.month && Object.keys(OVER.F.month)); }
    if (!(OVER && OVER.bare)) { by(env.monthsAsked && env.monthsAsked()); v = ctlPins().F.month; by(v && Object.keys(v)); } return days ? null : l;
  }
  function goalMonths(def, rows) { return DIM.month ? cube(rows, inner(def, { form: "columns", dims: ["month"] }), 0, 0) : { keys1: [], v1: {} }; }
  var GOALS = {};                                                      // each figure's goal as it was last drawn, by its tile: what its cards say of it
  // the total of the goal's column as the figure itself is counted: divided by the same measure, as a per cent of the same (F156); null where no row that shows holds a figure in it, never 0 (F157)
  function goalCol(def, rows, mon) {
    var M = MEAS[def.gm], of = M && pvFig(M); if (!M || (of && !rows.some(function (r) { return PORTAL.figures.value(of(r)) !== null; }))) return null;
    return single(Object.assign({}, def, { m: def.gm, per: M.ratio || def.per === def.gm ? "" : def.per, op: def.op === "pct" ? "pct" : "", mb: def.op === "pct" ? def.mb : "", uname: "", unit: "" }), rows, mon).v;
  }
  function goalTile(def, o, one, title) {
    var G = PORTAL.goal, m = one.m, flat = !def.calc || def.calc === "avg", qm = goalMonths(def, o.rows), ks = qm.keys1.filter(function (k) { return k !== "~"; }), last = ks[ks.length - 1];
    var kind = G.kind(def), cw = def.cw || (def.chg || def.sm ? "month" : "none"), low1 = G.low(def, m.label), all = null, qa = null, g = null, why = "", chg = null, year = null, ask = G.some(goalAsked(def, o), Object.keys(MI)), gm = ks, lack = "";
    if (flat && last && (cw !== "none" || kind === "year")) { all = goalRows(def, o); qa = goalMonths(def, all); gm = G.months(ask, ks, qa.keys1); }
    var qe = o.itself && flat && last && cw === "month" ? goalMonths(def, o.each(1)) : null, kl = qe ? qe.keys1.filter(function (k) { return k !== "~"; }) : ks, ql = qe || qm, end = kl[kl.length - 1];      // compared month by month: the months of its small line are the ones compared, each with its own largest (step R-Filter-3)
    function at(list) { return single(def, goalRows(def, o, list)).v; }
    if (qa && (cw === "year" || kind === "year")) { year = G.prior(gm, qa.keys1.filter(function (k) { return k !== "~"; })[0]); if (year.why !== "long") lack = G.lacks(ask, gm, qa.v1, X.monYear); if (year.list) { year.v = at(year.list); if (year.v == null) year.why = "none"; } }
    if (kind === "type") { g = def.target; if (g == null) why = "Type a goal in the card Goal."; }
    else if (kind === "col") { g = goalCol(def, o.rows, o.mon); if (g == null) why = MEAS[def.gm] ? "Its goal has no figure under these filters." : "Its goal's column is not in this data."; }
    else if (kind === "year") { if (year && !year.why) g = year.v; else why = year && year.why === "long" ? "Choose a year to compare with the one before." : lack ? lack + "." : "No figures from a year before."; }
    if (qa && one.v != null) {
      if (cw === "month") { var before = qa.keys1.filter(function (k) { return k !== "~" && k < end; }).pop(), c1 = before ? G.against(qa.v1[before], qa.v1[end], low1, { a: X.mon(before), b: X.mon(end), on: "on " + X.mon(before), tip: X.monYear(end) + " on " + X.monYear(before) }) : null; chg = c1; }
      else if (cw === "year" && !year.why) chg = { c: G.change(year.v, one.v, low1), on: "on last year", tip: "The same months a year before: " + m.full(year.v) };
      else if (cw === "year" && year.why === "long") {      // more than a year shows: the latest year so far on the same months before it
        var y = gm.filter(function (k) { return k.slice(0, 4) === last.slice(0, 4); }), y0 = G.prior(y, qa.keys1[0]); if (y0.list) chg = G.against(at(y0.list), at(y), low1, { a: y0.list[0].slice(0, 4), b: last.slice(0, 4), on: last.slice(0, 4) + " on " + y0.list[0].slice(0, 4), tip: "The same months of both years" });
      }
    }
    GOALS[def.id] = g;
    var r = G.rate(one.v, g, def.limit, def.gb), sums = adds(def), n = ks.length, zero = r && r.off && m.fmt(r.off) === m.fmt(0), off = r && (zero && r.off >= 1 ? m.full(r.off) : G.write(r.off, m.fmt)), top = r && Math.max(one.v, g) * 1.04;
    EXPORT[def.id] = { head: ["KPI", "Figure", "What it covers"].concat(r ? ["Goal", "Percent of the goal", "Status"] : []), rows: [[title, PORTAL.exact.cell(one.v), one.sub || env.rangeText()].concat(r ? [PORTAL.exact.cell(g), r.pct == null ? "" : Math.round(r.pct * 10) / 10, r.word] : [])] };
    return G.draw({ v: show(m, one.v), full: one.v == null ? "No figure" : m.full(one.v), sub: def.sm ? one.sub : (one.v == null ? "No figure" : m.full(one.v)) + (one.sub || env.rangeText() ? " \u00b7 " + (one.sub || env.rangeText()) : ""), small: !!def.sm, how: def.gs || "bar", chg: chg, r: r, why: why, lack: lack && why !== lack + "." ? lack + "." : "",
      said: r && (r.off ? off + (r.over ? " over " : " under ") + G.write(g, m.fmt) : "exactly " + G.write(g, m.fmt)), at: r && one.v >= 0 && g > 0 ? [one.v / top, g / top] : null,
      line: flat && kl.length > 1 ? kl.map(function (k) { return ql.v1[k]; }) : null, goal: g == null ? null : sums ? g / (kind === "year" ? gm.length : n) : g, ends: kl.length > 1 ? [kl[0], end].map(function (k) { return X.mon(k) + " " + show(m, ql.v1[k]); }) : null });
  }
  // the widths a tile is offered: a small figure also a sixth, six in a row
  function sizesOf(d) { return d && d.sm ? [["w2", "A sixth"]].concat(SIZES) : SIZES; }
  // a table's card Total row (step GF1b; point B55): off, or the total, the average or the count of the rows that show
  function totalCard(d, R) {
    /*app<*/
    if (d.form !== "table") return null; var LN = ["M4 5h16v14H4z", "M4 14h16"], O = [["none", "None", ["M5 19L19 5"]], ["sum", "Total", LN.concat(["M4 16.5h16"])], ["avg", "Average", ["M4 12h16", "M8 6v3", "M16 15v3"]], ["count", "Count", ["M9 4L7 20", "M17 4l-2 16", "M4 9h16", "M4 15h16"]]], w = O.filter(function (x) { return x[0] === (d.tot || "none"); })[0];
    return { id: "gtot", title: "Total row", says: w[1], rows: [R("tot", "", "tiles", d.tot || "none", { opts: O, cols: 4, under: d.tot === "sum" || d.tot === "avg" ? "A share and a change are worked out from it, not added up." : "", off: d.calc ? "Not with a calculation." : "" })] };
    /*>app*/
  }
  // the five cards of a figure (docs/briefs/mocks/goal-figure.html), as rows of PORTAL.optRows
  function goalCards(d, R, ms, cx) {
    /*app<*/
    var G = PORTAL.goal, m = eff(d), kind = G.kind(d), b = G.borders(d.gb), has1 = kind !== "none", l1 = has1 ? !!d.limit : G.low(d, m ? m.label : ""), flat = !d.calc || d.calc === "avg", mon1 = !!DIM.month && flat, others = ms.filter(function (x) { return x[0] !== d.m; });
    var IC = { pen: ["M4 20l1-4L16 5l3 3L8 19z"], col: ["M5 4h14v16H5z", "M12 4v16"], year: ["M4 12a8 8 0 1 0 3-6", "M4 5v4h4"], none: ["M5 19L19 5"], up: ["M12 19V5", "M6 11l6-6 6 6"], dn: ["M12 5v14", "M6 13l6 6 6-6"], bar: ["M4 10h16v5H4z", "M4 10h10v5H4z"], ring: ["M12 3a9 9 0 1 1-8.5 6"], line: ["M4 16l5-6 4 3 7-8"], words: ["M5 7V5h14v2", "M12 5v14", "M9 19h6"], cal: ["M5 6h14v14H5z", "M5 10h14", "M9 3v4", "M15 3v4"], small: ["M4 9h7v6H4z", "M14 9h6v6h-6z"], full: ["M4 5h16v14H4z", "M7 15l4-4 3 2 4-5"] };
    function T(k, label, v, opts, cols, x) { return R(k, label, "tiles", v, Object.assign({ opts: opts.filter(Boolean), cols: cols }, x)); }
    function said(k, l) { return (l.filter(function (x) { return x && x[0] === k; })[0] || ["", ""])[1]; }
    var g = kind === "type" ? d.target : null, g9 = g != null ? g : GOALS[d.id], none9 = has1 && g9 != null && !(g9 > 0), f2 = g > 0 ? G.from(g, d.limit, d.gb) : null, cw = d.cw || (d.chg || d.sm ? "month" : "none"), how = d.gs || "bar";
    var GK = [["type", "Type it", IC.pen], flat && others.length ? ["col", "A column", IC.col] : null, mon1 ? ["year", "Last year", IC.year] : null, ["none", "None", IC.none]], GS = [["bar", "Bar", IC.bar], ["ring", "Ring", IC.ring], mon1 ? ["line", "Line", IC.line] : null, ["words", "Words", IC.words]], CW = [["year", "Last year", IC.year], ["month", "Last month", IC.cal], ["none", "Nothing", IC.none]], SM = [["1", "Small", IC.small], ["0", "Full", IC.full]];
    return [
      { id: "goal", title: "Goal", says: g != null ? G.write(g, m.fmt) : said(kind, GK), rows: [T("goal", "", kind, GK, 4), kind === "type" ? R("target", "The goal", "num", d.target, { place: "Type it" }) : null, kind === "col" ? R("gm", "Which column", "pick", d.gm, { opts: others }) : null,
        has1 ? T("limit", "Good when it is", l1 ? "1" : "0", [["0", "Higher", IC.up], ["1", "Lower", IC.dn]], 2) : null].filter(Boolean) },
      has1 ? { id: "gcol", title: "Colour", says: "Green, amber, red", rows: [R("gb.0", "Green from, in %", "num", b[0], { late: 1 }), R("gb.1", "Amber from, in %", "num", b[1], { late: 1, under: !f2 ? (none9 ? "A goal of 0 or less has no per cent: a figure is green when it reaches it, else red." : "Both are a share of the goal. Below amber it is red.") : d.limit ? "Of the goal. So: green up to " + G.edge(f2[0], d.limit, m.fmt) + ", amber up to " + G.edge(f2[1], d.limit, m.fmt) + ", then red." : "Of the goal. So: green from " + G.edge(f2[0], d.limit, m.fmt) + ", amber from " + G.edge(f2[1], d.limit, m.fmt) + ", then red." })] } : null,
      { id: "ghow", title: "How it shows", says: said(how, GS), rows: [T("gs", "", how, GS, 4, { under: !has1 && (how === "bar" || how === "ring") ? "Choose a goal first, then it shows." : none9 && (how === "bar" || how === "ring") ? "A goal of 0 or less has no per cent, so only the words show." : null })] },
      mon1 ? { id: "gcmp", title: "Compare with", says: said(cw, CW), fold: true, rows: [T("cw", "", cw, CW, 3)] } : null,
      { id: "gsize", title: "Size", says: d.sm ? "Small" : "Full", fold: true, rows: [T("sm", "", d.sm ? "1" : "0", SM, 2)] }].filter(Boolean);
    /*>app*/
  }
