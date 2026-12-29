  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: cfAs, cfCarry, cfClean, cfFits, cfRows, cfSet, cfTidy, cfTime, cfTurn, cfWhy, fillForm, landsOf, pieTwoForm, stockForm
  offers on PORTAL: nothing
  uses model.js: adds, C, CTRY, D, DIM, DIMS, eff, env, h, HT, inner, MEAS, PAL, X, XA
  uses lines.js: click1, cube, CUBES, keyFn, litOn, litting, mbOn, monthly, monthSeen, on1, press, swatch, text, text1
  uses times.js: isT, timely
  uses pivots.js: pvFig
  uses kpi.js: copy, EXPORT, said
  uses on PORTAL ledger.js: ledger
  uses on PORTAL plot.js: plot
  uses on PORTAL stock.js: stock
  uses on PORTAL pie2.js: pieTwo
  uses on PORTAL fillmap.js: fillMap
  uses on PORTAL model.js: borders
  */
  // ---- the forms that came with step CP2 (the owner, 23 December 2026: "Chart types: I need every capability"): what the engine hands
  // each of them and what each keeps. How a form works out its marks and draws them is its own file, before the engine and in a
  // downloaded file alike (widgets/stock.js, widgets/pie2.js, widgets/fillmap.js); the shared lists hold one line that calls here.
  //   a stock chart keeps its measure as the closing figure and `hlo` { h, l, o }: the highest, the lowest and the opening one ("" none);
  //   `q` says that no column names the closing figure and nobody has chosen it yet. A pie of pie keeps `p2` (PORTAL.pieTwo.clean)
  var HLO = [["h", "Highest"], ["l", "Lowest"], ["o", "Opening"]];
  function stFigs() { return Object.keys(MEAS).filter(function (k) { return k !== "rows" && !!pvFig(MEAS[k]); }); }
  function stNamed() { return PORTAL.stock.columns(stFigs().map(function (k) { return [k, MEAS[k].label]; })); }
  function cfClean(out, d) {
    if (out.form === "stock") {
      if (d.hlo && typeof d.hlo === "object") { out.hlo = {}; HLO.forEach(function (x) { out.hlo[x[0]] = d.hlo[x[0]] ? String(d.hlo[x[0]]) : ""; }); if (d.hlo.q) out.hlo.q = 1; }
      ["per", "op", "mb", "calc"].forEach(function (k) { out[k] = ""; }); if (out.dims.length > 1) out.dims.length = 1;
    }
    if (out.form === "pie2") { var p = PORTAL.pieTwo.clean(d.p2); if (p) out.p2 = p; }
    if (out.form === "map") { var bm = PORTAL.fillMap.bmClean(d.bm); if (bm) out.bm = bm; }
    if (out.form === "fmap") { var fm = PORTAL.fillMap.clean(d.fm); if (fm) out.fm = fm; if (out.dims.length > 1) out.dims.length = 1; }
    return out;
  }
  // the groupings a filled map can stand on: a column whose names it can place, whatever its heading says (point C37); while the borders are on their way, the
  // column known by its heading alone. Asked once for a list of names
  var LANDS = {};
  function holdsLands(k) {
    if (!k || k === "month" || !DIM[k]) return false; if (k === CTRY) return true; var n = D.dims[k], R = n && n.length ? PORTAL.borders() : null, was = LANDS[k]; if (!R) return false;
    if (!was || was.n !== n || was.l !== n.length) was = LANDS[k] = { n: n, l: n.length, on: PORTAL.fillMap.holds(n, R.find) }; return was.on;
  }
  function landsOf() { return CTRY || (DIMS.filter(function (x) { return holdsLands(x.key); })[0] || { key: "" }).key; }
  // a form pressed in a window that makes a chart: a filled map goes to the column of countries, a map opens as it does from the panel (cfAs)
  function cfTurn(d) { if (d.form === "map" && !d.bm) d.bm = { at: "figs", ap: 1, nm: 1 }; if (d.form === "fmap" && !(d.dims.length === 1 && holdsLands(d.dims[0])) && landsOf()) d.dims = [landsOf()]; }
  // a chart just made a stock chart takes its columns by their names; what a person chose since is never chosen again
  function cfTidy(d) {
    if (d.form === "fmap" && (d.dims.length !== 1 || d.dims[0] === "month") && landsOf()) d.dims = [landsOf()];      // another grouping chosen by hand stays
    if (d.form !== "stock" || d.hlo) return d;
    var S = stNamed(); d.hlo = { h: S.h, l: S.l, o: S.o }; if (S.c) d.m = S.c; else d.hlo.q = 1; return d;
  }
  // on another source: a column that is not there is named, and the columns are found again by their names
  function cfCarry(d, gone) { if (!d.hlo) return; var off = HLO.filter(function (x) { return d.hlo[x[0]] && !MEAS[d.hlo[x[0]]]; }); off.forEach(function (x) { gone("Measure", d.hlo[x[0]]); }); if (off.length) delete d.hlo; }
  function cfWhy(form) { if (form === "fmap" && !landsOf() && PORTAL.borders()) return "This data has no country, so it cannot be a map."; return form === "stock" && stFigs().length < 3 ? "A stock chart needs three figures: the highest, the lowest and the closing one." : ""; }
  function cfFits(def) {
    if (def.form === "fmap" && def.dims[0] === "month") return "This data has no country, so it cannot be a map.";
    if (def.form !== "stock") return "";
    var x = def.hlo || {}; if (cfWhy("stock")) return cfWhy("stock");
    if (!x.h || !x.l || x.q) return "Choose the columns of the highest, the lowest and the closing figure.";
    var ks = [def.m, x.h, x.l].concat(x.o ? [x.o] : []); if (ks.some(function (k) { return !MEAS[k] || !pvFig(MEAS[k]); })) return "One of its figures is not in this data.";
    return ks.some(function (k, i) { return ks.indexOf(k) !== i; }) ? "Its highest, lowest, closing and opening figures are four different columns." : "";
  }
  // a chart a person turns into a map of bubbles opens on the part with figures, bubbles apart, with names; a kept map stays as it was
  function cfAs(d) { if (d.form === "map") cfTurn(d); if (d.form === "fmap") return d.dims.length === 1 && holdsLands(d.dims[0]); if (d.form !== "stock") return true; delete d.hlo; cfTidy(d); return !!(d.hlo.h && d.hlo.l && !d.hlo.q); }      // another chart becomes a stock chart only where the columns say which is which
  function cfSet(d, k, v) {
    var mm = /^(hlo|p2|fm|bm)\.(\w+)$/.exec(k); if (!mm) return false;
    if (mm[1] === "hlo") { if (mm[2] !== "h" && mm[2] !== "l" && mm[2] !== "o") return false; d.hlo = Object.assign({}, d.hlo); d.hlo[mm[2]] = String(v || ""); return true; }
    if (mm[1] === "bm") { if (mm[2] !== "at" && mm[2] !== "ap" && mm[2] !== "nm") return false; d.bm = Object.assign({}, d.bm); d.bm[mm[2]] = mm[2] === "at" ? String(v || "") : v === true || v === "1" ? 1 : 0; return true; }
    if (mm[1] === "fm") { if (mm[2] !== "at" && mm[2] !== "st") return false; d.fm = PORTAL.fillMap.of(d.fm); d.fm[mm[2]] = String(v); return true; }
    var p = PORTAL.pieTwo.of(d.p2); if (mm[2] === "as") p.as = String(v); else if (mm[2] === "by") { p.by = String(v); p.at = null; } else if (mm[2] === "at") p.at = v === "" || v == null ? null : +v; else return false;
    d.p2 = p; return true;
  }
  function cfRows(d, R, ms, what) {
    if (d.form === "pie2") {
      var p = PORTAL.pieTwo.of(d.p2);
      return what.concat([R("p2.as", "The small ones stand in", "seg", p.as, { opts: [["pie", "A second pie", "Pie"], ["bar", "A bar", "Bar"]] }),
        R("p2.by", "Small is", "seg", p.by, { opts: [["share", "Under a share of the whole", "A share"], ["n", "The smallest few", "How many"]] }),
        R("p2.at", p.by === "n" ? "How many" : "Under, in per cent", "num", p.at, { place: p.by === "n" ? "3" : "5", hint: p.by === "n" ? "From 2 to 20." : "From above 0 to 50." })]);
    }
    if (d.form === "map") {
      var bm = d.bm || {};
      return what.concat([R("bm.at", "The map shows", "seg", bm.at || "", { opts: [["", "The whole world", "World"], ["figs", "The part with figures", "Figures"]] }),
        R("bm.ap", "Bubbles apart", "switch", !!bm.ap, { words: "Bubbles never cover each other", hint: "One that moves keeps a line to its place." }), R("bm.nm", "Names", "switch", !!bm.nm, { words: "Names under the bubbles", hint: "Where there is room; the hover says the others." })]);
    }
    if (d.form === "fmap") {
      var fm = PORTAL.fillMap.of(d.fm);
      return what.concat([R("fm.at", "The map shows", "pick", fm.at, { opts: [["figs", "The part with figures"], ["world", "The world"], ["0", "Africa"], ["1", "Asia"], ["2", "Europe"], ["3", "North America"], ["4", "Oceania"], ["5", "South America"]] }),
        R("fm.st", "The five steps", "seg", fm.st, { opts: [["", "As many countries in each", "Equal count"], ["even", "Even steps from the lowest to the highest", "Even steps"]] })]);
    }
    if (d.form !== "stock") return what;
    var figs = ms.filter(function (x) { return x[0] !== "rows" && !!pvFig(MEAS[x[0]]); }), ask = [["", "Choose\u2026"]], q = d.hlo || {};
    return [["o", "Opening", q.o, [["", "None"]]], ["h", "Highest", q.h, q.h ? [] : ask], ["l", "Lowest", q.l, q.l ? [] : ask]].map(function (x) { return R("hlo." + x[0], x[1], "pick", x[2] || "", { opts: x[3].concat(figs) }); })
      .concat([R("m", "Closing", "pick", q.q ? "" : d.m, { opts: (q.q ? ask : []).concat(figs) })]);
  }
  // a grouping whose every name is a month or a day stands in the order of time; its key, or null
  function cfTime(k) { if (isT(k)) return function (x) { return x; }; var n = D.dims[k] || []; return n.length && n.every(function (x) { return !x || x === "Not given" || /^\d{4}-\d\d(-\d\d)?$/.test(String(x)); }) ? function (x) { return String(n[x]); } : null; }
  function stockForm(def, id, o, title, notes, cls, was) {
    var ST = PORTAL.stock, g = def.dims[0], when = cfTime(g), x = def.hlo, fig = {}, src = { h: x.h, l: x.l, c: def.m, o: x.o };
    ["h", "l", "c", "o"].forEach(function (k) { fig[k] = src[k] ? pvFig(MEAS[src[k]]) : null; });
    var items = CUBES.ask(o.rows, PORTAL.ledger.sig(["stock", src, g, def.sort]), function () {      // worked out once for a list of lines and these columns
      PORTAL.ledger.did("stock");
      return ST.work(o.rows, { key: keyFn(o.rows, g, MEAS[def.m]), h: fig.h, l: fig.l, c: fig.c, o: fig.o, order: when ? "time" : def.sort === "name" ? "name" : "", when: when, name: function (k) { return text(g, k, true); }, sheet: PORTAL.names.by(DIM[g]) });
    }), left = items.left; items = items.items;
    if (was && g === "month") { var at9 = {}, ms9 = {}; items.forEach(function (q) { at9[q.k] = q; }); was.forEach(function (r) { ms9[r[C.month]] = 1; }); items = Object.keys(ms9).sort().map(function (k) { return at9[k] || { k: k, none: true }; }); }      // the lens: a month with no year before keeps its place
    if (!items.length) return X.panel(cls, title, said(notes), h("p", { cls: "muted", text: "Nothing to show under these filters." }));
    var part = items.some(function (q) { return [q.h, q.l, q.c, q.o].some(function (v) { return v != null && v !== Math.round(v); }); }), d2 = def; if (part && !def.nf && !def.dec) { d2 = copy(def); d2.dec = "2"; }      // a price's cents are what the marks differ by
    var m = eff(d2), f = m.fmt, n = def.n || 24, pg = env.pageOf(id, n, items.length), shown = items.slice(pg * n, pg * n + n), W = {}; Object.keys(src).forEach(function (k) { W[k] = src[k] ? MEAS[src[k]].label : ""; });
    var c2 = function (v) { return v == null ? "" : v; };
    EXPORT[def.id] = { head: [DIM[g].label].concat(x.o ? [W.o] : [], [W.h, W.l, W.c]), rows: items.map(function (q) { return [String(text(g, q.k, true))].concat(x.o ? [c2(q.o)] : [], [c2(q.h), c2(q.l), c2(q.c)]); }) };
    var sc9 = def._sc && def._sc.k === "stock" ? def._sc : ST.scale(items.filter(function (q) { return !q.none; }));      // the scale of the chart the lens stands over (F135)
    var body = ST.draw(shown, { left: left, scale: sc9, name: function (k) { return String(text(g, k)); }, long: function (k) { return String(text(g, k, true)); }, fmt: f, full: f, tip: X.tipOn, act: function (node, k) { var fn = click1(def, k); press(node, fn); return !!fn; },
      on: function (k) { return on1(def, k); }, lit: function (k) { return litOn(def, k); }, litting: litting(def), mark: function (node, k, v) { mbOn(node, def, k, v); }, height: HT(def), months: monthly(def), time: timely(def), seen: monthSeen, up: PORTAL.plot.tone(true, PORTAL.plot.less(W.c)), down: PORTAL.plot.tone(false, PORTAL.plot.less(W.c)), words: W });
    body._sc = { k: "stock", lo: sc9.lo, hi: sc9.hi };
    var pager = env.pagerOf(id, pg, n, items.length); if (pager) body.appendChild(pager);
    return X.panel(cls, title, said(notes), body);
  }
  function pieTwoForm(def, id, q) {
    var m = q.m, P2 = PORTAL.pieTwo, o = P2.of(def.p2), list = q.keys1.filter(function (k) { return q.v1[k] > 0; }).map(function (k) { return [k, q.v1[k]]; }), C2 = P2.cut(list, o, XA);
    var col = {}; C2.first.concat(C2.small).forEach(function (x, i) { col[x[0]] = (def.colors || {})[text1(def, x[0], true)] || P2.ink(i, PAL); });
    return P2.draw(C2, { as: o.as, solid: def.look === "3d", label: m.label, colour: function (k) { return col[k]; }, name: function (k) { return text1(def, k); }, long: function (k) { return text1(def, k, true); }, fmt: m.fmt, full: m.full, pct: X.pct, tip: X.tipOn,
      act: function (node, k) { var fn = click1(def, k); press(node, fn); return !!fn; }, on: function (k) { return on1(def, k); }, lit: function (k) { return litOn(def, k); }, litting: litting(def), mark: function (g, k, v) { mbOn(g, def, k, v); }, swatch: function (k) { return swatch(def, text1(def, k, true), col[k]); } });
  }
  // the borders come after the first screen: until they have, the tile says so and is drawn again by itself
  function fillForm(def, id, q, rows) {
    var F = PORTAL.fillMap, R = PORTAL.borders(function () { env.render(); }), m = q.m;
    if (!R && PORTAL.late && PORTAL.late.due("bo-data")) return h("p", { cls: "muted", "data-due": "bo-data", text: "The borders are on their way\u2026" });
    if (!R) return h("p", { cls: "muted", text: "The borders are not part of this file, so this map cannot be drawn here." });
    var P = F.placed(q.keys1.filter(function (k) { return k !== "~"; }).map(function (k) { return [k, String(text1(def, k, true)), q.v1[k]]; }), R.find, adds(def) ? XA : function (ks) {      // an average, a ratio or a count of people is worked out over the lines of both names, never added
      var kf = keyFn(rows, def.dims[0], m), in1 = {}; ks.forEach(function (k) { in1[k] = 1; }); return cube(rows.filter(function (r) { return in1[kf(r)]; }), inner(def, { form: "figure", dims: [] }), 0, 0).total;
    }, !adds(def));
    if (!P.on.length && !P.lost.length) return h("p", { cls: "muted", text: "Nothing to show under these filters." });
    return F.draw(R, P, { choice: def.fm, width: R.width, height: R.height, label: m.label, colour: "var(--acc)", fmt: m.fmt, full: m.full, tip: X.tipOn, act: function (n, k) { var fn = click1(def, k); press(n, fn); return !!fn; },
      on: function (k) { return on1(def, k); }, lit: function (k) { return litOn(def, k); }, litting: litting(def), mark: function (n, k, v) { mbOn(n, def, k, v); } });
  }
