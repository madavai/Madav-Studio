  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: bars, bdShape, bdWhy, boardForm, boxes, bullet, CFS, columns, falls, figure, funnel, gauge, hdAgain, hdFigs, hdWhy, heat, hist, mix, PAS,
    pie, radar, scatter, single, skX, slicer, slWhy, spark, STEER, steered, sun, table, tabOf, treemap, waterfall, world
  offers on PORTAL: nothing
  uses model.js: adds, AIM, C, DIM, eff, env, h, HT, inner, LIVE, MEAS, num, REST, signed, signedOf, SPCT, SVG, view, X, XA
  uses lines.js: blanks, clean, click, click0, click1, colours, cube, hidOf, legend, LENS (set), litOn, litting, low, lword, mbOf, mbOn, monthly,
    monthSeen, on1, own, parts, parts2, picks2, press, show, swatch, text, text1, whole
  uses times.js: isT, timely, tmBy, tmPairs, tmStill
  uses more.js: sheetCols
  uses kpi.js: copy, EXPORT
  uses hand.js: editOn
  uses heads.js: coreOk
  uses reading.js: askOf
  uses standing.js: turned
  uses on PORTAL figures.js: figures
  uses on PORTAL goal.js: goal
  uses on PORTAL tablook.js: tablook
  uses on PORTAL ledger.js: ledger
  uses on PORTAL plot.js: plot
  uses on PORTAL order.js: order
  uses on PORTAL beside.js: beside
  uses on PORTAL axes.js: mixDraw
  uses on PORTAL coldraw.js: colDraw, flow.runs, spark
  uses on PORTAL small.js: smallChart
  uses on PORTAL fillmap.js: fillMap
  uses on PORTAL model.js: atlas, land
  */
  // ---- the forms
  // One figure: the total, or what a calculation makes of it (an average per month, the latest month on the one before,
  // the year to date on last year). -> { v, m, sub }
  // `mon`: the months it runs over where they are not those of `rows` (each side of a year ranked by itself; widgets/apiece.js)
  function single(def, rows, mon) {
    var m = eff(def), c = def.calc, flat = function (rs) { return cube(rs, inner(def, { form: "figure" }), 0, 0).total; }, all = flat(rows);
    if (!c) return { v: all, m: m, sub: (!def.per && MEAS[def.m] && (MEAS[def.m].spanOf ? MEAS[def.m].spanOf(rows) : MEAS[def.m].span)) || "" };      // a measure joined from another page says how much of that page it covers (point F349: of these lines)
    var qm = cube(rows, inner(def, { form: "columns", dims: ["month"] }), 0, 0); qm.m = m; if (mon) qm.keys1 = mon;
    return PORTAL.figures.one(c, qm, all, { spct: SPCT, signed: signedOf, year: X.monYear, mon: X.mon, at: function (T) { return flat(rows.filter(function (r) { return T[r[C.month]]; })); } });
  }
  // A target (more is better) or a limit (less is better): is this figure on the right side of it?
  function good(def, v) { return def.target == null || v == null ? true : PORTAL.goal.met(v, def.target, def.limit); }
  function aim(def, m) { return def.target == null ? "" : (def.limit ? "limit " : "target ") + m.fmt(def.target); }
  function figure(def, one) {
    var t = def.target != null && one.v != null && def.target ? " · " + PORTAL.goal.share(one.v, def.target, X.pct) + " of the " + aim(def, one.m) : "";
    return h("div", { cls: "wg-fig" }, [h("b", { text: show(one.m, one.v) }), h("span", { text: (one.v == null ? "No figure" : one.m.full(one.v)) + (one.sub || env.rangeText() ? " · " + (one.sub || env.rangeText()) : "") + t })]);
  }
  function gauge(def, one) {
    var f = one.v == null ? 0 : Math.max(0, Math.min(1, one.v / def.target)), svg = document.createElementNS(SVG, "svg"); svg.setAttribute("viewBox", "0 0 100 56"); svg.setAttribute("class", "wg-gauge"); svg.setAttribute("aria-hidden", "true");
    function arc(to, cls) { var a = Math.PI * (1 - to), e = document.createElementNS(SVG, "path"); e.setAttribute("d", "M8 50A42 42 0 0 1 " + (50 + 42 * Math.cos(a)).toFixed(2) + " " + (50 - 42 * Math.sin(a)).toFixed(2)); e.setAttribute("class", cls); svg.appendChild(e); }
    arc(1, "wg-g0"); if (f > 0.005) arc(f, "wg-g1");
    return h("div", { cls: "wg-gbox" }, [h("div", { cls: "wg-gdisc" }, [svg, h("div", { cls: "wg-gmid" }, [h("b", { text: show(one.m, one.v) }), h("span", { text: one.v == null ? "No figure" : PORTAL.goal.share(one.v, def.target, X.pct) + " of the " + aim(def, one.m) })])]),
      h("span", { cls: "wg-gsub", text: one.sub || env.rangeText() }), one.v < 0 ? h("p", { cls: "wg-hint", text: PORTAL.plot.under("gauge") }) : null]);
  }
  // A big figure with its course over the months under it.
  function spark(def, one, rows, yb) {      // yb: a year before under its own months (`yearBack`): the places are the chart's own
    var dm = inner(def, { form: "columns", dims: ["month"] }), qm = cube(yb ? yb.rows : rows, dm, 0, 0); if (!yb) blanks(dm, qm); var ks = yb ? cube(yb.was, dm, 0, 0).keys1 : qm.keys1, gone = function (k) { return yb ? qm.v1[k] == null : !!(qm.gap && qm.gap[k]); }, vals = ks.map(function (k) { return num(qm.v1[k]); });
    var hi = Math.max.apply(null, vals.concat([0])), lo = Math.min.apply(null, vals.concat([0])), S9 = def._sc && def._sc.k === "spark" ? def._sc : null; if (S9) { lo = S9.lo; hi = S9.hi; } var span = (hi - lo) || 1;      // `_sc`: the scale of the chart the lens stands over (F135; coldraw.js)
    var svg = document.createElementNS(SVG, "svg"); svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("class", "wg-spark"); svg.setAttribute("aria-hidden", "true");
    var all = vals.map(function (v, i) { return (vals.length === 1 ? 50 : i / (vals.length - 1) * 100).toFixed(2) + " " + (94 - (S9 ? Math.max(-6, Math.min(106, (v - lo) / span * 88)) : (v - lo) / span * 88)).toFixed(2); }), pts = all.filter(function (p, i) { return !gone(ks[i]); });
    // a year before, the places with nothing are passed over (F135); a month with no figure at all is a gap in the course, never a point at 0 (step HF9, point F435): PORTAL.spark
    var zy = lo < 0 && !S9 ? 94 - (0 - lo) / span * 88 : null;      // months below zero: the course is filled from a zero line of its own, never from its foot (step HF9, point F436)
    if (pts.length > 1) PORTAL.spark(yb ? [pts] : PORTAL.flow.runs(ks, qm.gap).map(function (run) { return run.map(function (i) { return all[i]; }); }), zy).forEach(function (x) { var e = document.createElementNS(SVG, "path"); e.setAttribute("d", x[0]); e.setAttribute("class", x[1]); svg.appendChild(e); });
    var ends = ks.length > 1 ? h("div", { cls: "wg-spends" }, [h("span", { text: gone(ks[0]) ? "" : X.mon(ks[0]) + " " + show(one.m, qm.v1[ks[0]]) }), h("span", { text: gone(ks[ks.length - 1]) ? "" : X.mon(ks[ks.length - 1]) + " " + show(one.m, qm.v1[ks[ks.length - 1]]) })]) : null;
    // chg: the latest month on the one before, said beside the figure (the dashboard built at once asks for it)
    var n1 = ks.length, chg = def.chg && n1 > 1 ? PORTAL.goal.chip(h, qm.v1[ks[n1 - 2]], qm.v1[ks[n1 - 1]], X.mon(ks[n1 - 2]), X.mon(ks[n1 - 1])) : null;
    var spb = pts.length > 1 ? h("div", { cls: "wg-spbox" }, [svg, zy == null ? null : h("i", { cls: "wg-zero", style: "bottom:" + (100 - zy).toFixed(2) + "%" })]) : null; if (spb) spb._sc = { k: "spark", lo: lo, hi: hi };
    return h("div", { cls: "wg-body" }, [figure(def, one), chg, spb, ends]);
  }
  // Columns, a line or an area over the members of the dimension(s); the dimension it is split by splits each (stacked, or
  // one line each). One scale over every part of a paged chart. Figures below zero hang under the zero line. A target or a
  // limit is a line across, and a column on the wrong side of it is coloured. `line` (a second set of figures on its own
  // scale) makes it columns and a line.
  // ---- a handle on the chart, a pour between marks, the chart as the slider (plan steps CT4, TD3 and CT7; the owner's observations 174
  // (C5, C11) and 176 (T2)). The rules are PORTAL.handle's (templates/handle.js); here a mark of columns or bars takes the drag and a chart
  // by month the pointer. `hd` (a chart's value): "what", a mark dragged up or down is a what-if of that member (the visit's, `LIVE.mk`,
  // never kept); "pour", a mark dragged onto another pours while held, kept as a plan, not data, in a table of its own ("portal.plans",
  // this browser: { "<page>|<chart>": [[from, to, amount]] }). A press that moves less than 4 pixels stays a click (it filters, decision
  // 601). `sl`: the month under the pointer narrows every other chart of this page that stands with it (`STEER`, read by `own`), on a
  // dashboard and on a slide alike (the same view, `LENS`); a click still filters. None of it in a downloaded file or on an editing screen.
  var PLK = "portal.plans", STEER = null, STEERT = 0, STEERF = 0;
  function hdHere() { var de = document.documentElement; return !de.hasAttribute("data-file") && !de.hasAttribute("data-ed") && !editOn() && !!PORTAL.handle; }
  function hdWhy(d, kind) {
    if (d.form !== "columns" && d.form !== "bars") return "For columns or bars.";
    if (d.split || PORTAL.beside.on(d) || d.multi || d.dims.length !== 1 || d.calc || d.sc === "log") return "For one grouping, without a split, a calculation or small charts.";
    if (kind === "pour" && !adds(d)) return "A pour needs a measure that adds up.";
    return (kind === "pour" ? coreOk("pour") : coreOk("handle")) ? "" : "Switched off in Admin Control.";
  }
  function slWhy(d) { return !{ columns: 1, line: 1, area: 1 }[d.form] || !monthly(d) || d.split || PORTAL.beside.on(d) ? "For columns, a line or an area by month." : coreOk("steer") ? "" : "Switched off in Admin Control."; }
  function hdOf(def) { var k = def && def.hd; return (k === "what" || k === "pour") && hdHere() && !hdWhy(def, k) ? k : ""; }
  function hdPlans() { var t = {}; try { t = JSON.parse(localStorage.getItem(PLK) || "{}"); } catch (e) { t = {}; } return PORTAL.handle ? PORTAL.handle.table(t) : {}; }
  function hdPlan(key) { return document.documentElement.hasAttribute("data-file") ? [] : hdPlans()[key] || []; }
  function hdPlanPut(key, mv) { var t = hdPlans(); if (mv && mv.length) t[key] = mv; else delete t[key]; try { localStorage.setItem(PLK, JSON.stringify(PORTAL.handle.table(t))); } catch (e) {} }
  function hdName(def, k) { return mbOf(def, k) || String(text1(def, k, true)); }
  // what the chart's figures are with the marks moved or the plan poured: { kind, v: { key: figure } (the members it changed), total,
  // real, n, gap } -> drawn as the what-if is (the real mark stays, a dashed mark at the figure), never as data
  function hdFigs(def, q) {
    var H0 = PORTAL.handle, k0 = def.hd; if (!H0 || (k0 !== "what" && k0 !== "pour") || def.split || PORTAL.beside.on(def) || def.multi || def.dims.length !== 1) return null;
    var key = view + "|" + def.id, keys = q.keys1.filter(function (k) { return k !== "~" && q.v1[k] != null; }), nm = {}; keys.forEach(function (k) { nm[k] = hdName(def, k); });
    var out = { kind: k0 === "pour" ? "plan" : "what", v: {}, total: num(q.total), real: num(q.total), n: 0 };
    if (k0 === "what") {
      var mk = H0.marks(((LIVE.mk || {})[key]) || {}); if (!Object.keys(mk).length) return null;
      var w = H0.what({ keys: keys, v: q.v1 }, { name: function (k) { return nm[k]; }, marks: mk });
      keys.forEach(function (k) { if (mk[nm[k]]) out.v[k] = w.v[k]; }); out.total = num(q.total) - w.real + w.total; out.n = w.moved.length;
    } else {
      var mv = hdPlan(key); if (!mv.length) return null; var real = {}; keys.forEach(function (k) { real[nm[k]] = num(q.v1[k]); });
      var after = H0.poured(real, mv); keys.forEach(function (k) { if (after[nm[k]] !== real[nm[k]]) out.v[k] = after[nm[k]]; }); out.n = mv.length;
    }
    if (!out.n) return null;
    return out;
  }
  // drawn again where it stands: a chart under a view of its own (a slide's) or drawn far from its page by the place that holds it,
  // else its page
  function hdAgain(el, L) { if ((L || (el.closest && el.closest(".wg-far"))) && el.isConnected) el.dispatchEvent(new Event("change", { bubbles: true })); else env.render(); }
  // the legend's line of a what-if or a plan, and "Back to the data"
  function hdLegend(def, m) {
    var hk = def._hk; if (!hk) return null; var L = LENS, key = view + "|" + def.id;
    var b = h("button", { type: "button", cls: "wg-hdback", text: "Back to the data", title: hk.kind === "plan" ? "Forget this plan" : "Forget this what-if" });
    b.addEventListener("click", function (e) { e.wgMark = true; if (hk.kind === "plan") hdPlanPut(key, []); else if (LIVE.mk) delete LIVE.mk[key]; if (!L && !b.closest(".wg-far")) { e.stopPropagation(); env.render(); } });      // a slide's view draws it again on the click itself
    return h("div", { cls: "legend wg-wmleg wg-hdleg", "data-hd": hk.kind }, [h("span", {}, [h("i", { cls: "wg-wmk" }), PORTAL.handle.says({ kind: hk.kind, total: hk.total, real: hk.real, n: hk.n, fmt: function (v) { return m.fmt(v); } })]), b]);
  }
  // a mark that takes the drag: `o` { axis "y" | "x", v0 its real figure, per() a pixel's figure, show(v) its what-if shown while
  // dragged, all { name: real figure } (a pour) }
  function hdBind(el, def, a, o) {
    var kind = hdOf(def); if (!kind || a === "~" || o.v0 == null) return;
    var H0 = PORTAL.handle, L = LENS, key = view + "|" + def.id, name = hdName(def, a), swallow = false;
    el.classList.add("wg-mkd"); el.setAttribute("data-hd", kind); el.setAttribute("data-hk", name);
    el.addEventListener("click", function (e) { if (!swallow) return; swallow = false; e.stopImmediatePropagation(); e.preventDefault(); }, true);
    el.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      var x0 = e.clientX, y0 = e.clientY, per = o.per(), moved = false, nowV = o.v0, tgt = null, tick = 0, work = hdPlan(key), poured = 0, lab = null;
      function said(t) { if (!lab) { lab = h("span", { cls: "wg-hdv" }); el.appendChild(lab); } lab.textContent = t; }
      function far(ev) { var rt = el.getRootNode && el.getRootNode(), t = (rt && rt.elementFromPoint ? rt : document).elementFromPoint(ev.clientX, ev.clientY), m9 = t && t.closest ? t.closest('[data-hd="pour"]') : null; return m9 && m9 !== el && m9.parentNode === el.parentNode ? m9 : null; }
      function pourOn() {
        if (tick) return; tick = setInterval(function () {
          if (!tgt) return; var r = H0.pour(work, name, tgt.getAttribute("data-hk"), Math.abs(o.v0) * 0.02 || 1, o.all); if (!r.got) return;
          work = r.m; poured = XA(poured, r.got); said("\u2212" + o.m.fmt(poured) + " \u2192 " + tgt.getAttribute("data-hk"));
        }, 90);
      }
      function mv(ev) {
        if (!moved && Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 4) return;
        if (!moved) { moved = true; el.classList.add("wg-hding"); if (kind === "pour") pourOn(); }
        ev.preventDefault();
        if (kind === "what") { nowV = o.v0 + (o.axis === "x" ? ev.clientX - x0 : y0 - ev.clientY) * per; var p = H0.by(o.v0, nowV); nowV = o.v0 * (1 + p / 100); o.show(nowV); said((p > 0 ? "+" : "") + p + "%"); }
        else { var t2 = far(ev); if (t2 !== tgt) { if (tgt) tgt.classList.remove("wg-hdto"); tgt = t2; if (tgt) tgt.classList.add("wg-hdto"); } }
      }
      function up() {
        document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up);
        if (tick) clearInterval(tick); if (tgt) tgt.classList.remove("wg-hdto"); el.classList.remove("wg-hding");
        if (!moved) return; swallow = true;
        if (kind === "what") { var mk = H0.marks(((LIVE.mk || (LIVE.mk = {}))[key]) || {}), p2 = H0.by(o.v0, nowV); if (p2) mk[name] = p2; else delete mk[name]; if (Object.keys(mk).length) LIVE.mk[key] = mk; else delete LIVE.mk[key]; }
        else if (poured) hdPlanPut(key, work);
        setTimeout(function () { swallow = false; hdAgain(el, L); }, 0);
      }
      document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }
  // the chart as the slider (CT7): the month under the pointer, said to the page's charts that stand with it. It holds only while the pointer is on that chart (step R-Filter-1,
  // the point F479, decision 10213): the pointer moved off, the window left, a finger lifted, the page scrolled by a person, the chart taken away; each asks once, a moment later. A
  // page that moves by itself under a pointer at rest, since the tiles it steers grew shorter, takes nothing back: the next move does
  function steerBind(box, def, keys) {
    if (!def.sl || slWhy(def) || !hdHere() || keys.length < 2) return;
    var L = LENS, id = def.id; box.classList.add("wg-steering"); box._st = { id: id, L: L };
    box.addEventListener("pointermove", function (e) {
      var r = box.getBoundingClientRect(), i = PORTAL.handle.under(keys.length, e.clientX - r.left, r.width); if (i < 0) return; var k = keys[i], same = STEER && STEER.id === id && STEER.k === k && STEER.L === L;
      if (!same) STEER = { id: id, k: k, L: L, far: !!box.closest(".wg-far") };
      STEER.root = box.getRootNode(); STEER.at = [e.clientX, e.clientY]; STEER.out = 0; steerWatch();
      if (!same) { cancelAnimationFrame(STEERF); STEERF = requestAnimationFrame(function () { if (STEER) steerDraw(STEER); }); }
    });
  }
  function steerIs(n, s) { return !!n._st && n._st.id === s.id && n._st.L === s.L; }
  // the steering chart as it stands now, drawn anew or not, or null;  steerOn: only where it is what the pointer was last seen over
  function steerBox(s) { return [].filter.call(s.root.querySelectorAll(".wg-steering"), function (x) { return steerIs(x, s) && x.getClientRects().length; })[0] || null; }
  function steerOn(s) {
    var n = s.at && document.elementFromPoint(s.at[0], s.at[1]), q; while (n && n.shadowRoot && (q = n.shadowRoot.elementFromPoint(s.at[0], s.at[1])) && q !== n) n = q;
    for (; n; n = n.parentNode || n.host) if (steerIs(n, s)) return n; return null;
  }
  // the charts it steers drawn again: its page; on a slide, or as another dashboard's chart, through that chart as it stands now, else through any other there
  function steerDraw(s) { var n; if (!s.L && !s.far) env.render(); else if ((n = steerBox(s) || s.root.querySelector(".wg-far")) && n.isConnected) hdAgain(n, s.L); }
  // `out`: the pointer may have left it; without, only whether the chart still stands. The wait runs from the first word that it left: a pointer that goes on moving, or a wheel that goes on
  // turning, puts nothing off; one back on the chart meanwhile takes `out` away and steers on
  function steerAsk(out) {
    if (!STEER) return; if (STEERT && (STEER.out || out !== 1)) return; if (out === 1) { STEER.out = 1; clearTimeout(STEERT); }
    STEERT = setTimeout(function () {
      STEERT = 0; var s = STEER, on = s && (s.out ? steerOn(s) : steerBox(s)); if (!s) return; s.out = 0; if (on) return;
      STEER = null; cancelAnimationFrame(STEERF); if (STEERW) STEERW.off(); steerDraw(s);
    }, 150);
  }
  var STEERW = null;      // what listens while a chart steers: { root, off }
  function steerWatch() {
    var root = STEER.root, byHand = 0; if (STEERW) { if (STEERW.root === root) return; STEERW.off(); }
    function moved(e) {
      if (!STEER || (e.type === "pointerover" && STEER.at && STEER.at[0] === e.clientX && STEER.at[1] === e.clientY)) return;      // the page moved, not the pointer
      STEER.at = [e.clientX, e.clientY]; if (!e.composedPath().some(function (n) { return steerIs(n, STEER); })) steerAsk(1);
    }
    function gone() { if (STEER) STEER.at = null; steerAsk(1); }
    function lifted(e) { if (e.pointerType !== "mouse") gone(); }
    function hand() { byHand = Date.now(); }
    function scrolled() { if (Date.now() - byHand < 1000) steerAsk(1); }
    var l = [[document, "pointermove", moved], [document, "pointerover", moved], [document, "pointerup", lifted], [document, "pointercancel", lifted], [document, "wheel", hand], [document, "keydown", hand], [document, "scroll", scrolled], [window, "hashchange", steerAsk]];
    if (root !== document) l.push([root, "pointerover", moved], [root, "scroll", scrolled]);      // what happens within one root is not heard outside it
    l.forEach(function (x) { x[0].addEventListener(x[1], x[2], { capture: true, passive: true }); }); var de = document.documentElement; de.addEventListener("pointerleave", gone);
    STEERW = { root: root, off: function () { l.forEach(function (x) { x[0].removeEventListener(x[1], x[2], true); }); de.removeEventListener("pointerleave", gone); STEERW = null; } };
  }
  // the lines a chart counts while another chart of its page steers (read by `own`): only the month under the pointer
  function steered(def, rows) { if (!STEER || STEER.id === def.id || STEER.L !== LENS || C.month === undefined) return null; steerAsk(); var col = C.month, k = STEER.k; return rows.filter(function (r) { return String(r[col]) === k; }); }
  // ---- stickers and a board to decide at (plan steps TD4 and TD6; the owner's observation 176, T3 and T6). The rules are PORTAL.stickers'
  // (templates/stickers.js) and PORTAL.board's (templates/board.js). What a sticker asks of this page's data: whether
  // it has months.
  // it has months, and which of them the chart `d` counts where it stands (`L` its view on a slide): a year before has to be among them (F136)
  function skX(d, L) {
    var c = C.month, x = { month: c !== undefined }, was = LENS; if (!d || !x.month) return x; LENS = L || null;
    try { var rows = own(clean(copy(d))).rows; x.have = PORTAL.ledger.once(rows, "sk-months", function () { var o = {}; rows.forEach(function (r) { o[r[c]] = 1; }); return Object.keys(o).sort(); }); } catch (e) { delete x.have; } finally { LENS = was; }
    return x;
  }
  // a board: offered on a chart of one grouping (not the month) whose measure adds up, columns, bars or a table, without a split, a
  // calculation or small charts (`bdShape`, also what draws it: a switch off keeps it drawn, observation 333); the switch asks the core table
  function bdShape(d) { return !{ columns: 1, bars: 1, table: 1 }[d.form] ? "For columns, bars or a table." : d.dims.length !== 1 || timely(d) || d.split || PORTAL.beside.on(d) || d.multi || !adds(d) ? "For one grouping other than the month, a measure that adds up, without a split or a calculation." : ""; }
  function bdWhy(d) { return bdShape(d) || (coreOk("board") ? "" : "Switched off in Admin Control."); }
  // where a board is kept: this browser, a table of its own ("portal.boards": { "<page>|<chart>": { p: { member: column }, at } }),
  // as a plan is (observation 332); a downloaded file draws it as it starts
  var BDK = "portal.boards";
  function bdAll() { var t = {}; try { t = JSON.parse(localStorage.getItem(BDK) || "{}"); } catch (e) { t = {}; } return PORTAL.board.table(t); }
  function bdRow(key) { return document.documentElement.hasAttribute("data-file") ? PORTAL.board.row(null) : bdAll()[key] || PORTAL.board.row(null); }
  function bdPut(key, r) { var t = bdAll(); r = PORTAL.board.row(r); if (Object.keys(r.p).length || r.at) t[key] = r; else delete t[key]; try { localStorage.setItem(BDK, JSON.stringify(PORTAL.board.table(t))); } catch (e) {} }
  function bdDay() { var n = new Date(); return n.getFullYear() + "-" + ("0" + (n.getMonth() + 1)).slice(-2) + "-" + ("0" + n.getDate()).slice(-2); }
  function boardForm(def, id, q) {
    var B = PORTAL.board, m = q.m, L = LENS, key = view + "|" + def.id, row = bdRow(key), cols = B.clean(def.bd).c, n = cols.length;
    var de = document.documentElement, can = !de.hasAttribute("data-file") && !de.hasAttribute("data-ed") && !editOn() && coreOk("board");
    var cards = q.keys1.filter(function (k) { return k !== "~" && q.v1[k] != null; }).slice(0, 60).map(function (k) { return { k: hdName(def, k), n: String(text1(def, k, true)), v: num(q.v1[k]) }; });
    var f = B.figs(cards, row, def.bd), box = h("div", { cls: "wg-board" + (can ? " wg-bdcan" : ""), "data-bd": String(n), role: "group", "aria-label": "A board to decide at" });
    function again(r) { bdPut(key, r); hdAgain(box, L); }
    function rule(p) { return p === 0 ? "As it is" : (p > 0 ? "+" : "\u2212") + Math.abs(p) + "%"; }
    var grid = h("div", { cls: "wg-bdcols", style: "--bdn:" + n });
    f.cols.forEach(function (c, i) {
      var list = h("div", { cls: "wg-bdcards" });
      c.cards.forEach(function (nm) {
        var cd = cards.filter(function (x) { return x.k === nm; })[0], aft = cd.v * (100 + c.p) / 100;
        var b = h(can ? "button" : "div", { cls: "wg-bdcard", "data-k": nm, type: can ? "button" : null, title: can ? "Drag it to a column, or press it to move it on" : null }, [h("span", { text: cd.n }), h("b", { text: m.fmt(cd.v) }), c.p ? h("small", { text: "\u2192 " + m.fmt(aft) }) : null]);
        if (can) bdCard(b, nm, i);
        list.appendChild(b);
      });
      grid.appendChild(h("section", { cls: "wg-bdcol", "data-c": String(i) }, [h("header", {}, [h("b", { text: c.n }), h("small", { text: rule(c.p) }), h("span", { text: m.fmt(c.after) })]), list]));
    });
    function bdCard(b, nm, i) {
      var swallow = false;
      b.addEventListener("click", function (e) { e.stopPropagation(); e.preventDefault(); if (swallow) { swallow = false; return; } again(B.next(row, nm, n)); });
      b.addEventListener("keydown", function (e) { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); again(B.next(row, nm, n, e.key === "ArrowLeft" ? -1 : 1)); } });
      b.addEventListener("pointerdown", function (e) {
        if (e.button !== 0) return; var x0 = e.clientX, y0 = e.clientY, moved = false, over = null;
        function at(ev) { var rt = b.getRootNode && b.getRootNode(), t = (rt && rt.elementFromPoint ? rt : document).elementFromPoint(ev.clientX, ev.clientY), c9 = t && t.closest ? t.closest(".wg-bdcol") : null; return c9 && box.contains(c9) ? c9 : null; }
        function mv(ev) {
          if (!moved && Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 4) return;
          moved = true; ev.preventDefault(); b.classList.add("wg-bdgo"); b.style.transform = "translate(" + (ev.clientX - x0) + "px," + (ev.clientY - y0) + "px)";
          var o2 = at(ev); if (o2 !== over) { if (over) over.classList.remove("wg-bdto"); over = o2; if (over) over.classList.add("wg-bdto"); }
        }
        function up(ev) {
          document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up);
          b.classList.remove("wg-bdgo"); b.style.transform = ""; if (over) over.classList.remove("wg-bdto"); if (!moved) return; swallow = true;
          var c9 = ev.type === "pointerup" ? at(ev) : null; setTimeout(function () { swallow = false; }, 0);
          if (c9 && +c9.getAttribute("data-c") !== i) again(B.move(row, nm, +c9.getAttribute("data-c"), n));
        }
        document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
      });
    }
    box.appendChild(grid);
    var foot = h("div", { cls: "legend wg-bdfoot" }, [h("span", { cls: "wg-bdsay", translate: "no", text: B.says(f, { fmt: function (v) { return m.fmt(v); }, at: row.at, lang: PORTAL.shell && PORTAL.shell.lang ? PORTAL.shell.lang.now() : "en" }) })]);
    if (can) {
      var kb = h("button", { type: "button", cls: "wg-bdbtn wg-bdkeep", text: row.at ? "Decided" : "Keep as the decision", title: "Stamp this board with today's date" }), sb = h("button", { type: "button", cls: "wg-bdbtn wg-bdnew", text: "Start again", title: "Every card back in the first column" });
      kb.disabled = !!row.at;
      kb.addEventListener("click", function (e) { e.stopPropagation(); again(B.decide(row, bdDay())); });
      sb.addEventListener("click", function (e) { e.stopPropagation(); again(null); });
      foot.appendChild(kb); foot.appendChild(sb);
    }
    box.appendChild(foot);
    if (row.at) {      // the decision's table (the mock: "the board as decided, and a table of the decisions")
      var tb = h("table", { cls: "wg-bdtab" }, [h("thead", {}, [h("tr", {}, [DIM[def.dims[0]].label, "Column", m.label, "After"].map(function (t) { return h("th", { text: t }); }))])]), tbd = h("tbody");
      B.decision(cards, row, def.bd).forEach(function (r) { tbd.appendChild(h("tr", {}, [h("td", { text: r[0] }), h("td", { text: r[1] }), h("td", { text: m.fmt(r[2]) }), h("td", { text: m.fmt(r[3]) })])); });
      tb.appendChild(tbd); box.appendChild(tb);
    }
    EXPORT[def.id] = { head: [DIM[def.dims[0]].label, "Column", m.label, "After"], rows: B.decision(cards, row, def.bd).map(function (r) { return [r[0], r[1], PORTAL.exact.cell(r[2]), PORTAL.exact.cell(r[3])]; }) };      // its download: the table of the decisions
    return box;
  }
  // columns, a line, an area: drawn by the one drawing the downloaded page reads too (PORTAL.colDraw, widgets/coldraw.js; F108 to F111)
  var CDRAW = null;
  function columns(def, id, q, kind, line) {
    if (!CDRAW) CDRAW = PORTAL.colDraw({ h: h, text: text, text1: text1, colours: colours, legend: legend, word: lword, aimed: function (d) { return !!AIM[d.form]; }, good: good, aim: aim, signed: signed, signedOf: signedOf,
      seen: monthSeen, page: env.pageOf, pager: env.pagerOf, height: HT, on: on1, click: click1, tip: X.tipOn, press: press, monYear: X.monYear,
      mark: mbOn, litting: litting, lit: litOn, hdName: hdName, hdBind: hdBind, still: tmStill, hdLegend: hdLegend, steerBind: steerBind, steers: function (d, k) { return !!STEER && STEER.id === d.id && STEER.L === LENS && STEER.k === k; } });
    return CDRAW(def, id, q, kind, line);
  }
  // A waterfall. Over months: the first month, then how each month changed on the one before, then where it ends. Over
  // anything else: each member's part, building up to the total.
  function waterfall(def, id, q) {
    var m = q.m, keys = q.keys1, steps = [], level = 0, mon = timely(def), sm = signedOf(m), by9 = tmBy(def), GP = q.gap || {}, on9 = null, on1st = by9 === "m" ? "on the month before" : "on the one before";      // `on9`: the last month that has a figure, which the next change is told on
    keys.forEach(function (k, i) {
      if (q.v1[k] === null && !GP[k]) { steps.push({ k: k, from: level, to: level, label: "\u2013", tip: ["No figure"], none: true }); return; }      // a blank is no fall to 0 and no rise from it (step HF9, point F435)
      var v = num(q.v1[k]); if (GP[k]) { steps.push({ k: k, from: level, to: level, label: "", tip: [], none: true }); return; }
      if (mon && on9 !== null && !(GP[keys[i - 1]] && !level)) { steps.push({ k: k, from: level, to: v, label: sm.fmt(XA(v, -level)), tip: [m.full(v), [sm.full(XA(v, -level)), " ", "on " + (by9 === "m" ? X.mon(on9) : text1(def, on9))]] }); level = v; on9 = k; }
      else if (mon) { on9 = k; steps.push({ k: k, from: 0, to: v, label: m.fmt(v), tip: [m.full(v)], whole: true }); level = v; }
      else { steps.push({ k: k, from: level, to: XA(level, v), label: m.fmt(v), tip: [m.full(v), "Up to here " + m.full(XA(level, v))] }); level = XA(level, v); }
    });
    steps.push({ k: null, from: 0, to: level, label: m.fmt(level), tip: [m.full(level)], whole: true, name: mon ? "Ends at" : "Total" });
    steps.less = PORTAL.plot.less(m.label); var up = PORTAL.plot.tone(true, steps.less), dn = PORTAL.plot.tone(false, steps.less); if (!mon && !keys.some(function (k) { return num(q.v1[k]) < 0; })) steps.part = up = "var(--s2)";      // parts that only build up are no rise
    return falls(def, steps, [["var(--acc)", mon ? "Start and end" : "Total"], [up, mon ? "Up " + on1st : steps.part ? "Each one's part" : "Adds to it"]].concat(steps.part ? [] : [[dn, mon ? "Down " + on1st : "Takes from it"]]));
  }
  function falls(def, steps, legend) {                              // steps that rise and fall from one whole column to another
    var pts = [steps.cut || 0]; steps.forEach(function (s) { pts.push(s.from, s.to); });
    var hi = Math.max.apply(null, pts), lo = Math.min.apply(null, pts), S9 = def._sc && def._sc.k === "falls" ? def._sc : null; if (S9) { lo = S9.lo; hi = S9.hi; }
    var span = (hi - lo) || 1, B0 = PORTAL.plot.base(lo), y = function (v) { var p = B0 + (v - lo) / span * (84 - B0); return S9 ? Math.max(0, Math.min(100, p)) : p; };
    var cols = h("div", { cls: "cols full wg-cols2", style: "--h:" + HT(def) + "px" }); cols._sc = { k: "falls", lo: lo, hi: hi };
    if (lo < 0) cols.appendChild(h("i", { cls: "wg-zero", style: "bottom:" + y(0) + "%" }));
    steps.forEach(function (s) {
      var a = Math.min(s.from, s.to), b = Math.max(s.from, s.to), fn = s.k == null ? null : click1(def, s.k);
      var c = h("button", { cls: "col abs" + (s.k != null && on1(def, s.k) ? " on" : ""), type: "button" }, [h("span", { cls: s.whole ? "v v-end" : "v", style: PORTAL.plot.at(y, b <= 0 && a < 0 ? a : b), text: s.label }),
        s.none ? null : h("div", { cls: "sg top" + (b <= 0 && a < 0 ? " neg" : ""), "data-t": s.whole ? "at" : steps.part || s.to >= s.from ? "up" : "dn", style: "--c:" + (s.whole ? "var(--acc)" : steps.part || PORTAL.plot.tone(s.to >= s.from, steps.less)) + ";bottom:" + y(a) + "%;height:" + Math.max(0.6, y(b) - y(a)) + "%" })]);
      if (fn) s.tip.push("Click to show only this"); else c.disabled = true;
      X.tipOn(c, s.k == null ? s.name : text1(def, s.k, true), s.tip); press(c, fn);
      cols.appendChild(c);
    });
    var ax = h("div", { cls: "axis" }); steps.forEach(function (s) { var t = s.k == null ? s.name : text1(def, s.k); ax.appendChild(h("span", { text: t, title: s.k == null ? t : text1(def, s.k, true) })); }); if (monthly(def)) PORTAL.plot.months(ax, steps.map(function (s) { return String(monthSeen(s.k)); })); else if (timely(def)) PORTAL.plot.names(ax, steps.map(function (s) { return String(s.k); }), "time");
    return h("div", { cls: "wg-body" }, [h("div", { cls: "legend" }, legend.map(function (L, i) { return h("span", {}, [h("i", { "data-t": ["at", "up", "dn"][i], style: "--c:" + L[0] }), L[1]]); })), h("div", {}, [PORTAL.plot.room(cols), ax])]);
  }
  // A heat map: a row per member, a column per member of the dimension it is split by; darker means more.
  function heat(def, id, q) {
    var m = q.m, n = def.n || 12, pg = env.pageOf(id, n, q.keys1.length), keys = q.keys1.slice(pg * n, pg * n + n), max = 0, min = 0;
    Object.keys(q.cell).forEach(function (k) { if (q.cell[k] > max) max = q.cell[k]; if (q.cell[k] < min) min = q.cell[k]; }); if (def._sc && def._sc.k === "heat") { max = def._sc.hi; min = def._sc.lo || 0; }      // a cell below zero is drawn to its size in the colour of a fall, and the scale says how far down (step HF9, point F436)
    var t = h("table", { cls: "heat wg-heat" }); t._sc = { k: "heat", hi: max, lo: min }; var hr = h("tr", {}, [h("th")]);
    q.keys2.forEach(function (b) { hr.appendChild(h("th", { scope: "col", text: text(def.split, b), title: text(def.split, b, true) })); });
    hr.appendChild(h("th", { scope: "col", text: "Total", style: "text-align:right" })); t.appendChild(h("thead", {}, [hr]));
    var tb = h("tbody");
    keys.forEach(function (a) {
      var th = h("th", { cls: "rowh", scope: "row" }), fn = click1(def, a);
      if (!fn) th.textContent = text1(def, a); else { var bt = h("button", { type: "button", text: text1(def, a), title: "Show only " + text1(def, a, true) }); press(bt, fn); th.appendChild(bt); }
      var tr = h("tr", { cls: on1(def, a) ? "picked" : "" }, [th]);
      q.keys2.forEach(function (b) {
        var go9 = a !== "~" && b !== "~" && !!tmPairs(parts2(def, a).concat([[def.split, b]])), v = q.cell[a + "|" + b], HV = PORTAL.plot.heat(v, max, min), td = h("td", { cls: HV.neg ? "neg" : null, style: "--v:" + HV.v.toFixed(1) });
        X.tipOn(td, [text1(def, a, true), ", ", text(def.split, b, true)], [whole(m, v == null ? (m.ratio ? null : 0) : v), go9 ? "Click to show only this" : ""]);
        if (go9) { td.classList.add("can"); press(td, picks2(parts2(def, a).concat([[def.split, b]]))); }
        tr.appendChild(td);
      });
      tr.appendChild(h("td", { cls: "tot", text: show(m, q.v1[a]) })); tb.appendChild(tr);
    });
    t.appendChild(tb);
    return h("div", { cls: "wg-body" }, [h("div", { cls: "heat-wrap" }, [t]), h("div", { cls: "scale" }, ["Less", h("i"), "More (up to " + show(m, max) + ")"].concat(min < 0 ? [h("span", { cls: "scale-lo" }, [h("i", { cls: "neg" }), "Below zero (down to " + show(m, min) + ")"])] : [])), env.pagerOf(id, pg, n, q.keys1.length)]);
  }
  // A scatter: a dot per member, one measure up the side and another across.
  function scatter(def, id, q, qx, qz) {
    var zmax = 0; if (qz) q.keys1.forEach(function (k) { zmax = Math.max(zmax, num(qz.v1[k])); });
    var my = q.m, mx = qx.m, DT = PORTAL.plot.dots(q.keys1.filter(function (k) { return k !== "~"; }), [[my.label, q.v1], [mx.label, qx.v1]].concat(qz ? [[qz.m.label, qz.v1]] : []), function (k) { return text1(def, k); }), all = DT.on, keys = all.slice(0, 300);
    if (!keys.length) return DT.said ? h("div", { cls: "wg-body" }, [h("p", { cls: "muted", text: "No figure to show under these filters." }), h("p", { cls: "wg-hint" }, DT.says)]) : h("p", { cls: "muted", text: "Nothing to show under these filters." });
    var ys = keys.map(function (k) { return q.v1[k]; }), xv = keys.map(function (k) { return qx.v1[k]; });
    var y0 = Math.min.apply(null, ys.concat([0])), y1 = Math.max.apply(null, ys.concat([0])), x0 = Math.min.apply(null, xv.concat([0])), x1 = Math.max.apply(null, xv.concat([0]));
    var box = h("div", { cls: "wg-plot" }), small = 0;
    // a point below zero stands under a zero line of its own, to its size, and the scale says where it starts (step HF9, point F436); a bubble's size cannot show one: said in words
    PORTAL.plot.zeros(box, h, x0, x1, y0, y1);
    if (qz) keys.forEach(function (k) { if (num(qz.v1[k]) < 0) small++; });
    keys.forEach(function (k, i) {
      var d = h("button", { type: "button", cls: "wg-dot" + (on1(def, k) ? " on" : ""), style: "left:" + ((xv[i] - x0) / ((x1 - x0) || 1) * 100).toFixed(2) + "%;bottom:" + ((ys[i] - y0) / ((y1 - y0) || 1) * 100).toFixed(2) + "%" + (qz ? (function (z) { var sz = 8 + Math.sqrt(Math.max(0, z) / (zmax || 1)) * 34; return ";width:" + sz.toFixed(1) + "px;height:" + sz.toFixed(1) + "px;margin:0 0 -" + (sz / 2).toFixed(1) + "px -" + (sz / 2).toFixed(1) + "px"; })(num(qz.v1[k])) : "") });
      X.tipOn(d, text1(def, k, true), [[my.label, " ", my.full(ys[i])], [mx.label, " ", mx.full(xv[i])], qz ? ["Size:", " ", qz.m.label, " ", whole(qz.m, qz.v1[k])] : "", click1(def, k) ? "Click to show only this" : ""]); press(d, click1(def, k));
      box.appendChild(d);
    });
    return h("div", { cls: "wg-body" }, [h("div", { cls: "wg-xy" }, [h("span", { cls: "wg-yl", text: my.label + ", " + PORTAL.plot.range(my.fmt, y0, y1) }), box,
      h("div", { cls: "wg-xl" }, [h("span", { text: mx.fmt(x0) }), h("span", { text: mx.label + " across" }), h("span", { text: mx.fmt(x1) })])]),
      all.length > keys.length ? h("p", { cls: "wg-hint", text: "The 300 largest of " + X.grouped(all.length) + "." }) : null,
      small ? h("p", { cls: "wg-hint", text: PORTAL.plot.smallest(small, qz.m.label) }) : null, DT.said ? h("p", { cls: "wg-hint" }, DT.says) : null]);
  }
  // ---- a map: one bubble per country, its area the figure. The land is the engine's own (PORTAL.land), in
  // the same projection; where a country is on the map is a fixed table (PORTAL.atlas, by its name or its code). What has no place is said, never dropped silently.
  function spot(lon, lat, M) {                                       // the Natural Earth projection of engine/geo.py
    function raw(lo, la) { var l = lo * Math.PI / 180, p = la * Math.PI / 180, p2 = p * p, p4 = p2 * p2; return [l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))), p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)))]; }
    var K = M.width / (2 * raw(180, 0)[0]), r = raw(lon, Math.max(-58, Math.min(84, lat)));
    return [M.width / 2 + r[0] * K, K * (raw(0, 84)[1] - r[1])];
  }
  function world(def, id, q) {
    var M = PORTAL.land(), m = q.m, NS = "http://www.w3.org/2000/svg";
    if (!M) return h("p", { cls: "wg-why", text: "The map is not part of this file, so this KPI cannot be drawn here. As bars it shows the same figures." });
    function s(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
    var put = [], lost = [], told = [];
    q.keys1.forEach(function (k) {
      if (k === "~" || q.v1[k] == null) return;
      var name = String(text1(def, k, true)), at = PORTAL.atlas.at(name);
      (at ? put : lost).push({ k: k, name: name, v: q.v1[k], at: at });
    });
    if (!put.length && !lost.length) return h("p", { cls: "muted", text: "Nothing to show under these filters." });
    var max = Math.max.apply(null, put.map(function (c) { return Math.abs(c.v); }).concat([0])) || 1;
    var svg = s("svg", { viewBox: "0 0 " + M.width + " " + M.height, "class": "wg-map" + (def.bm ? " wg-bmap" : ""), role: "group", "aria-label": m.label + " by country" });
    if (def.look === "3d") {                                         // the light on a bubble, so it reads as a ball
      var df = s("defs", {}), rg = s("radialGradient", { id: "wgball", cx: "0.34", cy: "0.3", r: "0.75" });
      [["0", "#fff", ".7"], [".35", "#fff", ".12"], [".7", "#000", "0"], ["1", "#000", ".34"]].forEach(function (st) { rg.appendChild(s("stop", { offset: st[0], "stop-color": st[1], "stop-opacity": st[2] })); });
      df.appendChild(rg); svg.appendChild(df);
    }
    svg.appendChild(s("path", { d: M.land, "class": "wg-land" }));
    put.sort(function (a, b) { return Math.abs(b.v) - Math.abs(a.v); });
    var items = [], note = h("p", { cls: "wg-hint wg-more" });
    put.forEach(function (c) {          // the largest first, so a small bubble lies on top; where each stands: as it always did, unless the map is asked otherwise (step CP2b)
      var xy = spot(c.at[0], c.at[1], M), r = 7 + Math.sqrt(Math.abs(c.v) / max) * 34;
      var g = s("g", { "class": "wg-hub" + (c.v < 0 ? " neg" : "") + (on1(def, c.k) ? " on" : ""), tabindex: "0", role: "button", transform: "translate(" + xy[0].toFixed(1) + " " + xy[1].toFixed(1) + ")", "aria-label": c.name + ": " + m.full(c.v) });
      g.appendChild(s("circle", { r: r.toFixed(1) }));
      if (def.look === "3d") g.appendChild(s("circle", { r: r.toFixed(1), "class": "wg-ball", fill: "url(#wgball)" }));
      var at = { x: xy[0], y: xy[1], r: r, t: m.fmt(c.v), neg: c.v < 0 }; if (def.bm) { at.g = g; at.name = c.name; items.push(at); } else told.push(at);
      X.tipOn(g, c.name, [[m.label, " ", m.full(c.v)], "Click to show only this"]); press(g, click1(def, c.k));
      svg.appendChild(g);
    });
    if (def.bm) PORTAL.fillMap.stand(svg, M.width, M.height, def.bm, items, note); else PORTAL.plot.told(svg, told, M.width);      // the figures over every bubble, each where it finds room and can be read (F18, F218)
    var said = lost.length ? "Not on the map: " + lost.slice(0, 6).map(function (c) { return c.name + " (" + m.fmt(c.v) + ")"; }).join(", ") + (lost.length > 6 ? " and " + (lost.length - 6) + " more" : "") + "." : "";
    return h("div", { cls: "wg-body" }, [h("div", { cls: "wg-mapbox" }, [svg]), put.some(function (c) { return c.v < 0; }) ? h("p", { cls: "wg-hint", text: "A hollow bubble is a figure below zero." }) : null, def.bm ? note : null, said ? h("p", { cls: "wg-hint wg-lost", text: said }) : null]);
  }
  function away(def, q) { return q.off ? h("p", { cls: "wg-hint wg-away", text: PORTAL.beside.left(q, function (k) { return text(def.split, k, true); }) }) : null; }
  function bars(def, id, q) {
    var m = q.m, n = timely(def) ? 24 : def.n || PORTAL.plot.apart(10, def.sort), pg = env.pageOf(id, n, q.keys1.length), keys = q.keys1.slice(pg * n, pg * n + n);
    var split = q.keys2.length > 0, all2 = q.all2 || q.keys2, col = colours(all2, def, function (k) { return text(def.split, k, true); }), below = q.keys1.some(function (a) { return q.v1[a] < 0; }), share = adds(def) && q.total > 0 && !below /* no share where some stand below zero: the parts are no longer of one whole */, full = split && def.mode === "full";
    if (q.ms) {      // several measures beside each other: a bar for each (PORTAL.beside)
      var br = PORTAL.beside.bars({ of: def._sy || def._bo ? function (b) { return text(def.split, b, true); } : null, q: q, keys: keys, sc: def._sc && def._sc.k === "bars" ? def._sc : null, h: h, colour: col, name: function (a) { return (def.rank && a !== "~" ? rankAt(def, q, a) + ". " : "") + text1(def, a); }, long: function (a) { return text1(def, a, true); }, tip: X.tipOn, cls: function (a) { return on1(def, a) ? " on" : ""; }, press: function (r, a) { var fn = click1(def, a); press(r, fn); return !!fn; } }), bb = h("div", { cls: "list" }, br), pb = env.pagerOf(id, pg, n, q.keys1.length); bb._sc = br.sc;
      if (pb) bb.appendChild(pb); return h("div", { cls: "wg-body" }, [legend(def, def.split, all2, col, q.hid), bb, away(def, q)]);
    }
    function parts(a) { return PORTAL.stack.signed(q.keys2.map(function (b) { return num(q.cell[a + "|" + b]); })); }
    function ends(a) { if (!split) return [num(q.v1[a]), num(q.v1[a])]; var S = parts(a), t = S.hi - S.lo || 1; return full ? [S.lo / t, S.hi / t] : [S.lo, S.hi]; }
    var WI = !split && def._wim || null;
    var allv = [].concat.apply([0], q.keys1.map(ends)).concat(WI ? q.keys1.map(function (k) { return WI[k] || 0; }) : [], def._hk ? Object.keys(def._hk.v).map(function (k) { return def._hk.v[k]; }) : []), lo = Math.min.apply(null, allv), max = Math.max.apply(null, allv) || (lo < 0 ? 0 : 1); if (def._sc && def._sc.k === "bars") { lo = def._sc.lo; max = def._sc.hi; }
    var AL = PORTAL.plot.along(lo, max), box = h("div", { cls: "list" + (litting(def) ? " wg-litting" : "") }); box._sc = { k: "bars", lo: lo, hi: max }; var hdAllB = {}; q.keys1.forEach(function (k) { if (k !== "~" && q.v1[k] != null) hdAllB[hdName(def, k)] = num(q.v1[k]); });
    keys.forEach(function (a) {
      var SKb = split ? parts(a) : null, E = ends(a), v0 = num(q.v1[a]);      // a stacked bar by the one rule (plan step U15f), its parts below zero to the left of it (step CP1f)
      var bad0 = v0 < 0 ? PORTAL.plot.tone(false, PORTAL.plot.less(m.label)) : "";
      var track = h("span", { cls: "track" + (split ? " stack" : "") + (lo < 0 ? " wg-both" : ""), style: lo < 0 ? "--z:" + AL.zero + "%" : null }, split
        ? [[SKb.down, E[0], " neg"], [SKb.up, E[1], ""]].map(function (x) { return x[0].total > 0 ? h("span", { cls: "sgs" + x[2], style: AL.bar(x[1]) }, x[0].parts.map(function (p) { return h("i", { style: "--c:" + col[q.keys2[p.i]] + ";width:" + p.top + "%;z-index:" + p.z }); })) : null; })
        : q.gap && q.gap[a] ? [] : [h("i", { cls: v0 < 0 ? "neg" : null, style: AL.bar(v0) + (bad0 ? ";--c:" + bad0 + ";background-color:" + bad0 : "") }), WI && WI[a] != null ? h("u", { cls: "wg-wmb", style: "left:" + AL.x(WI[a]) + "%" }) : null]);
      var r = PORTAL.smallChart.row({ tag: "button", cls: (on1(def, a) ? " on" : "") + (litOn(def, a) ? " lit" : ""), name: (def.rank && a !== "~" ? rankAt(def, q, a) + ". " : "") + text1(def, a), track: track,
        val: show(m, q.v1[a]), pct: share && q.v1[a] != null ? X.pct(q.v1[a] / q.total * 100) : "" }); mbOn(r, def, a, q.v1[a]);
      var lines = split ? q.keys2.map(function (b) { var v = q.cell[a + "|" + b]; return v ? [text(def.split, b), " ", m.full(v)] : ""; }) : [];
      lines.push([split ? q.off ? "Total of those shown" : "Total" : "", split ? " " : "", whole(m, q.v1[a])]); if (share && q.v1[a] != null) lines.push([X.pct(q.v1[a] / q.total * 100), " of ", m.fmt(q.total)]);
      if (WI && WI[a] != null) lines.push("What if: " + m.full(WI[a]) + " · " + signed(m, WI[a] - num(q.v1[a])));
      var fn = click1(def, a); if (fn) lines.push("Click to show only this"); else { r.disabled = true; lines.push(tmStill(def)); }
      var HB = def._hk; if (HB && HB.v[a] != null) { lines.push((HB.kind === "plan" ? "Plan, not data: " : "What if, not data: ") + m.full(HB.v[a]) + " · " + signed(m, HB.v[a] - num(q.v1[a]))); track.appendChild(h("u", { cls: "wg-wmb wg-hdm", style: "left:" + AL.x(HB.v[a]) + "%" })); }      // plan steps CT4, TD3
      if (!split) (function (rr, tk, aa, vv) { var mk0 = null; hdBind(rr, def, aa, { axis: "x", v0: vv, m: m, all: hdAllB, per: function () { return (max - Math.min(0, lo)) / Math.max(1, tk.clientWidth); },
        show: function (v) { if (!mk0) { mk0 = tk.querySelector(".wg-hdm") || h("u", { cls: "wg-wmb wg-hdm" }); tk.appendChild(mk0); } mk0.style.left = AL.x(v) + "%"; } }); })(r, track, a, q.v1[a]);
      X.tipOn(r, text1(def, a, true), lines); press(r, fn);
      box.appendChild(r);
    });
    var pager = env.pagerOf(id, pg, n, q.keys1.length); if (pager) box.appendChild(pager);
    if (WI) box.appendChild(h("div", { cls: "legend wg-wmleg" }, [h("span", {}, [h("i", { cls: "wg-wmk" }), "What if " + m.fmt(def._wimT) + " · really " + m.fmt(num(q.total)) + ", " + signed(m, def._wimT - num(q.total))])]));
    if (def._hk) box.appendChild(hdLegend(def, m));
    return split ? h("div", { cls: "wg-body" }, [legend(def, def.split, all2, col, q.hid), box, away(def, q)]) : box;
  }
  // A pie or a ring: the largest members and "All others", which together are the whole. A member is a slice and a row of
  // the list beside it; both filter the page.
  function pie(def, id, q, ring) {
    var m = q.m, keys = q.keys1.filter(function (k) { return q.v1[k] > 0; }), sum = keys.reduce(function (s, k) { return s + q.v1[k]; }, 0), col = colours(keys, def, function (k) { return text1(def, k, true); });
    var svg = document.createElementNS(SVG, "svg"); svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("class", "wg-pie" + (litting(def) ? " wg-litting" : ""));
    var at = 0, R = 48, r0 = ring ? 29 : 0;
    function pt(rad, f) { var a = f * 2 * Math.PI - Math.PI / 2; return (50 + rad * Math.cos(a)).toFixed(3) + " " + (50 + rad * Math.sin(a)).toFixed(3); }
    // every slice is a group of its own, so that it can lift and come out under the pointer (the owner: "that section should
    // lift and come out a bit"); in 3D the group holds the slice's part of the rim too, and the groups are drawn from the back
    var solid = def.look === "3d", deep = 11, mk = function (tag, at2) { var e = document.createElementNS(SVG, tag); Object.keys(at2).forEach(function (k2) { e.setAttribute(k2, at2[k2]); }); return e; }, groups = [];
    keys.forEach(function (k) {
      var f = q.v1[k] / sum, a0 = at, a1 = at + Math.min(f, 0.99999), big = a1 - a0 > 0.5 ? 1 : 0; at += f;
      var d = "M" + pt(R, a0) + "A" + R + " " + R + " 0 " + big + " 1 " + pt(R, a1) + (r0 ? "L" + pt(r0, a1) + "A" + r0 + " " + r0 + " 0 " + big + " 0 " + pt(r0, a0) : "L50 50") + "Z";
      var mid = (a0 + a1) / 2 * 2 * Math.PI - Math.PI / 2, out = keys.length > 1 ? 5 : 0, g = mk("g", { "class": "wg-sl", style: "--dx:" + (Math.cos(mid) * out).toFixed(2) + "px;--dy:" + (Math.sin(mid) * out - (solid ? 3 : 0)).toFixed(2) + "px" });
      if (solid) for (var dz = deep; dz >= 1; dz--) g.appendChild(mk("path", { "class": "wg-rimp", d: d, style: "fill:" + col[k], transform: "translate(0 " + dz + ")" }));
      var p = mk("path", { d: d, "class": "wg-slice" + (on1(def, k) ? " on" : "") + (litOn(def, k) ? " lit" : ""), style: "fill:" + col[k] }); mbOn(g, def, k, q.v1[k]);
      var fn = click1(def, k); if (fn) p.setAttribute("role", "button");
      X.tipOn(p, text1(def, k, true), [m.full(q.v1[k]), X.pct(f * 100) + " of the whole", fn ? "Click to show only this" : ""]); press(p, fn);
      g.appendChild(p); groups.push([Math.sin(mid), g]);
    });
    if (solid) groups.sort(function (x, y) { return x[0] - y[0]; });
    groups.forEach(function (x) { svg.appendChild(x[1]); });
    if (solid && groups.length) {                                    // one light across the whole, carried by each slice: nothing stays behind when a slice comes out
      var gid = "wgp" + (pie.n = (pie.n || 0) + 1), defs = mk("defs", {}), g2 = mk("linearGradient", { id: gid, gradientUnits: "userSpaceOnUse", x1: "8", y1: "2", x2: "40", y2: "98" });
      [["0", "#fff", ".34"], [".55", "#fff", ".04"], ["1", "#000", ".1"]].forEach(function (st) { g2.appendChild(mk("stop", { offset: st[0], "stop-color": st[1], "stop-opacity": st[2] })); });
      defs.appendChild(g2); svg.insertBefore(defs, svg.firstChild);
      groups.forEach(function (x) { var top = x[1].querySelector(".wg-slice"); x[1].appendChild(mk("path", { "class": "wg-gloss", d: top.getAttribute("d"), fill: "url(#" + gid + ")" })); });
    }
    var list = h("div", { cls: "list wg-keys" }, keys.map(function (k) {
      var b = h("button", { cls: "wg-key" + (on1(def, k) ? " on" : ""), type: "button" }, [swatch(def, text1(def, k, true), col[k]), h("span", { cls: "lab", text: text1(def, k), title: text1(def, k, true) }),
        h("span", { cls: "val", text: m.fmt(q.v1[k]) }), h("span", { cls: "pct", text: X.pct(q.v1[k] / sum * 100) })]);
      var fn = click1(def, k); if (fn) press(b, fn); else b.disabled = true;
      return b;
    }));
    var disc = h("div", { cls: "wg-disc" }, [svg, ring ? PORTAL.plot.fit(h("div", { cls: "wg-mid" }, [h("b", { text: show(m, q.total) }), h("span", { text: m.label })]), 58) : null]);
    return h("div", { cls: "wg-rbox" }, [h("div", { cls: "wg-round" }, [disc, list])]);      // the box measures the tile for the two (step CL6)
  }
  // A tree map: a box per member, its area its share of the whole.
  function treemap(def, id, q) {
    var m = q.m, items = q.keys1.filter(function (k) { return q.v1[k] > 0; }).map(function (k) { return [k, q.v1[k]]; }).sort(function (a, b) { return b[1] - a[1]; });
    var sum = items.reduce(function (s, x) { return s + x[1]; }, 0), out = [], ASPECT = 2.4;
    (function split(list, x, y, w, ht) {
      if (!list.length) return; if (list.length === 1) { out.push([list[0], x, y, w, ht]); return; }
      var tot = list.reduce(function (s, v) { return s + v[1]; }, 0), acc = list[0][1], i = 1;
      while (i < list.length - 1 && acc + list[i][1] <= tot / 2) acc += list[i++][1];
      var f = acc / tot, a = list.slice(0, i), b = list.slice(i);
      if (w * ASPECT >= ht) { split(a, x, y, w * f, ht); split(b, x + w * f, y, w * (1 - f), ht); } else { split(a, x, y, w, ht * f); split(b, x, y + ht * f, w, ht * (1 - f)); }
    })(items, 0, 0, 100, 100);
    return h("div", { cls: "wg-tree" }, out.map(function (c, i) {
      var k = c[0][0], v = c[0][1], fn = click1(def, k);
      var b = h("button", { type: "button", cls: "wg-cell" + (on1(def, k) ? " on" : "") + (c[3] < 9 || c[4] < 16 ? " small" : ""),
        style: "left:" + c[1].toFixed(3) + "%;top:" + c[2].toFixed(3) + "%;width:" + c[3].toFixed(3) + "%;height:" + c[4].toFixed(3) + "%;--o:" + (k === "~" ? 14 : Math.max(18, 58 - i * 4)) },
        [h("b", { text: text1(def, k) }), h("span", { text: m.fmt(v) + " · " + X.pct(v / sum * 100) })]);
      X.tipOn(b, text1(def, k, true), [m.full(v), X.pct(v / sum * 100) + " of the whole", fn ? "Click to show only this" : ""]);
      if (fn) press(b, fn); else b.disabled = true;
      return b;
    }));
  }
  // A table: a row per member, sortable, searchable and paged like every table of the page. With a second dimension it is a
  // cross table: a column per member of that one, and the total.
  var TBLK = {};                                                       // each table as it was last drawn, by its tile
  // a table by its figures alone: its look (its rules, its total, its name, its width) may just have been changed and not be drawn yet
  function tabKey(d) { var o = askOf(clean(copy(d))); ["cv", "tot", "title", "size", "memo"].forEach(function (k) { delete o[k]; }); return "=" + JSON.stringify(o); }
  function tabOf(d) { var T = d && (TBLK[d.id] || TBLK[tabKey(d)]); return T ? T(d) : null; }      // with the rules `d` has now
  function table(def, id, q, title, cap, cls) {
    var def0 = def, HD = def._had || {}, there = function (h, k, v) { return v == null || (h && !h[k]) ? null : v; }, m = q.m, share = adds(def) && q.total > 0, TL = PORTAL.tablook, ALL = "\u0002", ks0 = q.keys1;
    if (def.tot && def.tot !== "count") {      // its Total row (step GF1b): one member more, `ALL`, of every map the columns read, so a share and a change are worked out from the totals, never added up
      var of9 = function (map, key) { return map && key ? ks0.reduce(function (l, k) { l[k] = map[key(k)]; return l; }, {}) : map; }, plus = function (map, tot, add, had, key, at) { var o = Object.create(map); o[at || ALL] = TL.whole(def.tot, ks0, of9(map, key), tot, add, of9(had, key)); return o; }, A0 = adds(def), q0 = q, d0 = def;
      q = Object.create(q0); q.v1 = plus(q0.v1, q0.total, A0, HD.m); q0.keys2.forEach(function (b) { q.cell = plus(q.cell, q0.v2[b], A0, HD.c, function (k) { return k + "|" + b; }, ALL + "|" + b); });
      def = Object.create(d0); if (d0._wim) def._wim = plus(d0._wim, d0._wimT, A0, HD.m);
      if (d0._xm) def._xm = d0._xm.map(function (x, i) { return { m: x.m, k: x.k, v1: plus(x.v1, x.tot, !!x.m.sum, (HD.x || [])[i]) }; }); if (d0._chg) { var c9 = TL.change(ks0, d0._chg.a, d0._chg.b, HD.m); def._chg = Object.assign({}, d0._chg, { a: plus(c9.a, d0._chg.ta, A0, c9.had), b: plus(c9.b, d0._chg.tb, A0, c9.had), none: c9.none }); }
    }
    // a column per dimension; a click on a value shows only that one
    var cols = def.dims.map(function (dk, j) {
      var part = function (r) { return r.k === "~" ? "~" : parts(def, r.k)[j]; };
      return { key: "d" + j, label: DIM[dk].label, sheet: PORTAL.names.by(DIM[dk]), val: function (r) { var p = part(r); return p === "~" ? "\uffff" : isT(dk) ? p : String(text(dk, p, true)); },
        text: function (r) { var p = part(r); return p === "~" ? (j ? "" : "All others") : text(dk, p, true); }, click: function (r) { return click(dk, part(r)); } };
    });
    if (def.rank) cols.unshift({ key: "rank", label: "#", num: true, val: function (r) { return r.k === "~" ? Infinity : rankAt(def, q, r.k); }, text: function (r) { return r.k === "~" ? "" : String(rankAt(def, q, r.k)); } });
    q.keys2.forEach(function (b) {
      cols.push({ key: "c" + b, m: m, id: "c:" + text(def.split, b, true), label: text(def.split, b), head: text(def.split, b, true), num: true, fig: function (r) { return there(HD.c, r.k + "|" + b, q.cell[r.k + "|" + b]); }, val: function (r) { var v = q.cell[r.k + "|" + b]; return v == null ? -Infinity : v; }, text: function (r) { var v = q.cell[r.k + "|" + b]; return v ? m.fmt(v) : ""; } });
    });
    cols.push({ key: "total", m: def.calc ? null : m, label: q.keys2.length ? "Total" : m.label, num: true, fig: function (r) { return there(HD.m, r.k, q.v1[r.k]); }, cls: function () { return "b"; }, val: function (r) { return q.v1[r.k] == null ? -Infinity : q.v1[r.k]; }, text: function (r) { return show(m, q.v1[r.k]); } });
    if (def._wim) {
      var WT = def._wim;
      cols.push({ key: "wim", label: "What if", num: true, fig: function (r) { return there(HD.m, r.k, WT[r.k]); }, cls: function () { return "wg-wimc"; }, val: function (r) { return WT[r.k] == null ? -Infinity : WT[r.k]; }, text: function (r) { return WT[r.k] == null ? "" : m.fmt(WT[r.k]); } });
      cols.push({ key: "wimd", label: "Change", num: true, fig: function (r) { return there(HD.m, r.k, WT[r.k] == null ? null : WT[r.k] - num(q.v1[r.k])); }, val: function (r) { return WT[r.k] == null ? -Infinity : WT[r.k] - num(q.v1[r.k]); }, text: function (r) { return WT[r.k] == null ? "" : signed(m, WT[r.k] - num(q.v1[r.k])); } });
    }
    if (def._xm) def._xm.forEach(function (x, i) { cols.push({ key: "x" + i, m: x.m, id: "x:" + x.k, label: x.m.label, num: true, fig: function (r) { return there((HD.x || [])[i], r.k, x.v1[r.k]); }, val: function (r) { return x.v1[r.k] == null ? -Infinity : x.v1[r.k]; }, text: function (r) { return x.v1[r.k] ? x.m.fmt(x.v1[r.k]) : ""; } }); });
    if (def._chg) {      // the change between two months, with its share of the earlier one
      var CG = def._chg, no9 = function (k) { return !!(CG.none && CG.none[k]) || CG.a[k] === null || CG.b[k] === null; }, dv = function (r) { return no9(r.k) ? null : num(CG.b[r.k]) - num(CG.a[r.k]); }, least = m.sum ? 1 : 0.5;      // a month whose figure is blank gives no change (step HF9, point F435)
      cols.push({ key: "change", label: CG.nameA + " \u2192 " + CG.nameB, num: true, fig: function (r) { return there(HD.m, r.k, CG.a[r.k] == null && CG.b[r.k] == null ? null : dv(r)); }, val: function (r) { var d = dv(r); return d == null ? -Infinity : d; }, cls: function (r) { return dv(r) > 0 ? "up" : dv(r) < 0 ? "dn" : ""; }, title: function (r) { return no9(r.k) ? "No figure in one of the two months, so no change" : CG.nameA + " " + m.full(num(CG.a[r.k])) + ", " + CG.nameB + " " + m.full(num(CG.b[r.k])); },
        text: function (r) { return PORTAL.tablook.moved(num(CG.a[r.k]), dv(r), least, function (d) { return signed(m, d); }, X.pct); } });
    }
    if (share && !def._xm && !q.keys1.some(function (k) { return q.v1[k] < 0; })) cols.push({ key: "share", label: "Share", num: true, fig: function (r) { var v = there(HD.m, r.k, q.v1[r.k]); return v == null ? null : v / q.total * 100; }, val: function (r) { return q.v1[r.k] || 0; }, of: q.total, text: function (r) { return q.v1[r.k] == null ? "" : X.pct(q.v1[r.k] / q.total * 100); } });
    EXPORT[def.id] = sheetCols(cols, q.keys1.map(function (k, i) { return { k: k, i: i }; }), def.tot ? { words: TL.WORDS[def.tot], count: def.tot === "count" ? TL.count : null, row: { k: ALL, i: -1 } } : null);
    // A wide table's chosen row as one card (observation 370, chosen "B: card with months drawn", "Phone and tablet"): where the
    // phone's navigation is, a table wider than a few columns that a click has filtered to its one row shows that row as a card the
    // width of the tile: its name, its total large, its months as small columns, its other columns as lines, then each month as a
    // line; "All rows" takes the filter off (the same click again) and gives the table back. At rest, and on a computer, the table.
    var only = q.keys1.filter(function (k) { return k !== "~"; });
    if (!LENS && PORTAL.kpiHost.phone && PORTAL.kpiHost.phone() && only.length === 1 && q.keys1.length === 1 && on1(def, only[0]) && (q.keys2.length || cols.length > 4)) return X.panel(cls, title, cap, rowCard(only[0]));
    function rowCard(k) {
      var r = { k: k, i: 0 }, back = click0(def, k), mk = {}; q.keys2.forEach(function (b) { mk["c" + b] = 1; }); var rest = cols.filter(function (c) { return c.key !== "total" && c.key !== "rank" && !/^d\d+$/.test(c.key) && !mk[c.key]; });
      var hi = 0; q.keys2.forEach(function (b) { hi = Math.max(hi, num(q.cell[k + "|" + b])); }); hi = hi || 1;
      var bars = q.keys2.length ? h("div", { cls: "wg-rcbars" }, [h("div", { cls: "cols full" }, q.keys2.map(function (b, i) {
        var v = num(q.cell[k + "|" + b]), c = h("div", { cls: "col abs" }, PORTAL.smallChart.mark(v / hi * 84, i === 0 || i === q.keys2.length - 1 || v === hi ? show(m, q.cell[k + "|" + b]) : null, true));
        X.tipOn(c, text(def.split, b, true), [m.full(v)]); return c;
      })), h("div", { cls: "axis" }, q.keys2.map(function (b) { return h("span", { text: text(def.split, b) }); }))]) : null;
      function line(name, val, x) { return h("div", { cls: "wg-rcline" + (x ? " " + x : "") }, [h("span", { text: name }), h("b", { text: val })]); }
      var all = h("button", { type: "button", cls: "btn wg-rcall", text: "All rows" }); all.addEventListener("click", back);
      return h("div", { cls: "wg-body wg-rowcard" }, [
        h("div", { cls: "wg-rchead" }, [h("h4", { text: text1(def, k, true) }), all]),
        h("div", { cls: "wg-rctotal" }, [h("b", { text: show(m, q.v1[k]) }), h("span", { text: q.keys2.length ? "Total " + low(m.label) : m.label })]),
        bars,
        rest.length ? h("div", { cls: "wg-rclines" }, rest.map(function (c) { return line(c.label, (c.text ? c.text(r) : String(c.val(r))) || "–", c.cls ? c.cls(r) : ""); })) : null,
        q.keys2.length ? h("div", { cls: "wg-rclines" }, q.keys2.map(function (b) { var v = q.cell[k + "|" + b]; return line(text(def.split, b, true), v ? m.fmt(v) : "–"); })) : null]);
    }
    var rows9 = ks0.map(function (k, i) { return { k: k, i: i }; }), L9 = def.cv ? TL.make(cols, rows9, def) : null, K9 = def.cv ? JSON.stringify(def.cv) : "", as9 = function (d) { var k = JSON.stringify(d.cv || 0); if (k !== K9) { K9 = k; L9 = TL.make(cols, rows9, d); } return L9; }; if (!/^gl-/.test(def.id)) TBLK[def.id] = TBLK[tabKey(def0)] = as9;      // (the lens's drawing of a table a year before is not the table: F135)
     // made once for its rules, however often the panel asks      // what the panel's card Colour by value reads (`tabOf`)
    var L0 = L9;
    return X.table(id, { cls: cls, turned: turned(def), dress: L9 ? function (td, r, c) { var L = L0; if (r.k !== "~") TL.dress(td, L, r.i, c.id || c.key); } : null,
      total: def.tot ? { words: TL.WORDS[def.tot], text: function (c, l) { return !c.num || c.key === "rank" ? "" : def.tot === "count" ? X.grouped(TL.count(c, l)) : c.text({ k: ALL, i: -1 }); }, how: def.tot === "sum" ? function (c) { return PORTAL.howmade.measure(c.m); } : null } : null, shape: [def.m, def.dims.join(","), def.split, def.sort + (def.up ? "-" : "") + (def.sb || "") + (def.sort === "hand" ? JSON.stringify(def.hand) : ""), def.rank ? 1 : 0, def.xm ? 1 : 0, def.chg ? 1 : 0].join("|"), list: rows9, cols: cols,
      sort: timely(def) || (def.sort === "name" && !def.so) ? "d0" : def.sort === "data" || def.tl || !PORTAL.order.plain(def) ? "" : "total", dir: timely(def) || def.sort === "name" ? 1 : -1, size: def.n || 12, title: title, cap: cap,
      picked: function (r) { return on1(def, r.k); }, foot: function (l) { return X.grouped(l.length) + " " + (def.dims.length === 1 ? DIM[def.dims[0]].many : "combinations") + " · " + whole(m, q.total); } });
  }

  // A combined chart: several measures over the same members, each as columns, a line or an area, on the left or the right scale; drawn by the one
  // drawing the downloaded page reads too (PORTAL.mixDraw, widgets/axes.js; step R-Drawn-3)
  var MDRAW = null;
  function mix(def, id, layers) {
    if (!MDRAW) MDRAW = PORTAL.mixDraw({ h: h, key: "v-key", hid: hidOf, text: text, text1: text1, seen: monthSeen, timely: timely, period: tmBy, monthly: monthly, page: env.pageOf, pager: env.pagerOf, height: HT, on: on1, click: click1, tip: X.tipOn, press: press, signed: signedOf,
      legend: function (def, id, every) {
        var two = every.some(function (L) { return L.axis === "r"; }), all = every.map(function (_, j) { return "=" + j; });
        return h("div", { cls: "legend" }, every.map(function (L, i) { return lword(h("span", {}, [swatch(def, L.m.label, L.c), L.m.label + (two ? (L.axis === "r" ? ", right scale" : ", left scale") : "")]), def, "=" + i, L.m.label, all); }));
      } });
    // the lens a year before leaves the same places of every layer empty (`gap2` is its mark)
    var q = layers[0].q; return MDRAW(def, id, q.keys1, layers.map(function (L) { return { as: L.as, axis: L.axis, c: L.c, m: L.q.m, v: L.q.v1, gap: L.q.gap }; }), q.gap2 ? q.gap || {} : null);
  }
  // A pivot table: a row per member, a column per member of the dimension it is split by, and the totals of both.
  // A slicer and a timeline: tiles that are filters of the page (as in a spreadsheet): every member, or every month, as a button;
  // a click filters the whole page, the same click releases it. Each says its figure, so the page reads at a glance.
  function slicer(def, id, q, line) {
    var m = q.m, keys = q.keys1.filter(function (k) { return k !== "~"; }), n = line ? 36 : 30, pg = env.pageOf(id, n, keys.length), box = h("div", { cls: line ? "wg-tl" : "wg-sl2" });
    keys.slice(pg * n, pg * n + n).forEach(function (k) {
      var fn = click1(def, k), b = h("button", { type: "button", cls: "wg-sb" + (on1(def, k) ? " on" : ""), "aria-pressed": on1(def, k) ? "true" : "false", title: text1(def, k, true) + ": " + m.full(q.v1[k]) }, [h("span", { text: text1(def, k) }), h("b", { text: show(m, q.v1[k]) })]);
      if (fn) press(b, fn); else b.disabled = true; box.appendChild(b);
    });
    return h("div", { cls: "wg-body" }, [box, env.pagerOf(id, pg, n, keys.length)]);
  }
  function sv(tag, at) { var e = document.createElementNS(SVG, tag); Object.keys(at || {}).forEach(function (k) { e.setAttribute(k, at[k]); }); return e; }
  // Radar: a spoke per member, the figure as the distance from the middle; split, one shape per member of the split.
  function radar(def, id, q) {
    var m = q.m, all = q.keys1.filter(function (k) { return k !== "~"; }), keys = all.slice(0, def._sy ? 12 : PORTAL.plot.apart(8, def.sort)), ser = q.keys2.length ? q.keys2 : [""], col = colours(q.all2 || q.keys2, def, function (k) { return text(def.split, k, true); });
    if (keys.length < 3) return h("p", { cls: "muted", text: "A radar needs three members or more under these filters." });
    function raw9(a, b) { return b === "" ? q.v1[a] : q.cell[a + "|" + b]; } function v(a, b) { return Math.max(0, num(raw9(a, b))); } function there(b) { return function (a) { return PORTAL.plot.has(raw9(a, b), !!def._sy); }; }      // a member with no figure at all has no corner and no dot, never one at 0 (step HF9, point F435)
    var hi = 0, S9 = def._sc && def._sc.k === "radar" ? def._sc : null; keys.forEach(function (a) { ser.forEach(function (b) { hi = Math.max(hi, v(a, b)); }); }); hi = S9 && S9.hi || hi || 1;
    var svg = sv("svg", { viewBox: PORTAL.plot.RADAR, "class": "wg-radar", role: "img", "aria-label": m.label }), R = 72, cx = 120, cy = 100; svg._sc = { k: "radar", hi: hi };
    function pt(i, f) { if (S9) f = Math.min(1.2, f); var t = i / keys.length * 2 * Math.PI; return [(cx + R * f * Math.sin(t)).toFixed(2), (cy - R * f * Math.cos(t)).toFixed(2)]; }
    [0.25, 0.5, 0.75, 1].forEach(function (f) { svg.appendChild(sv("polygon", { "class": "wg-rgrid", points: keys.map(function (_, i) { return pt(i, f).join(","); }).join(" ") })); });
    keys.forEach(function (a, i) { var p = pt(i, 1), l = pt(i, 1.16), tx = PORTAL.plot.spoke(sv, String(text1(def, a)), +l[0], +l[1], cx); svg.appendChild(sv("line", { "class": "wg-rgrid", x1: cx, y1: cy, x2: p[0], y2: p[1] })); svg.appendChild(tx); });
    ser.forEach(function (b) { var c = b === "" ? "var(--acc)" : col[b]; svg.appendChild(sv("polygon", { "class": "wg-rshape", style: "fill:" + c + ";stroke:" + c, points: keys.filter(there(b)).map(function (a) { return pt(keys.indexOf(a), v(a, b) / hi).join(","); }).join(" ") })); });
    ser.forEach(function (b) { var c = b === "" ? "var(--acc)" : col[b]; keys.forEach(function (a, i) { if (!there(b)(a)) return;
      var p = pt(i, v(a, b) / hi), d = sv("circle", { "class": "wg-rdot" + (on1(def, a) ? " on" : ""), cx: p[0], cy: p[1], r: 3, style: "fill:" + c }), fn = click1(def, a);
      X.tipOn(d, text1(def, a, true), [b === "" ? ((q.ms && q.ms[b]) || m).full(v(a, b)) : [text(def.split, b, true), ": ", ((q.ms && q.ms[b]) || m).full(v(a, b))], fn ? "Click to show only this" : ""]); if (fn) { d.setAttribute("role", "button"); press(d, fn); } svg.appendChild(d); }); });
    return h("div", { cls: "wg-body" }, [q.keys2.length ? legend(def, def.split, q.all2 || q.keys2, col, q.hid) : null, svg, away(def, q), h("p", { cls: "wg-hint", text: "The outer ring is " + m.fmt(hi) + "." }), all.length > keys.length ? h("p", { cls: "wg-hint", text: leftOut(all.length, keys.length, def) }) : null]);
  }
  // Histogram: how many members fall in each range of the measure.
  function hist(def, id, q) {
    var m = q.m, vals = q.keys1.filter(function (k) { return k !== "~" && q.v1[k] != null; }).map(function (k) { return num(q.v1[k]); });
    if (vals.length < 2) return h("p", { cls: "muted", text: "A histogram needs two members or more under these filters." });
    vals.sort(function (a, b) { return a - b; }); var lo = Math.max(vals[0], vals[Math.floor(vals.length * 0.02)]), hi = vals[vals.length - 1], p95 = vals[Math.floor((vals.length - 1) * 0.95)], cut = hi > p95 * 2 && p95 > lo; if (cut) hi = p95; var B = Math.min(10, Math.max(4, Math.round(Math.sqrt(vals.length)))), w = (hi - lo) / B || 1, bins = []; for (var i = 0; i < B; i++) bins.push(0);
    vals.forEach(function (v) { bins[Math.max(0, Math.min(B - 1, Math.floor((v - lo) / w)))]++; });
    var top = Math.max.apply(null, bins), cols = h("div", { cls: "cols full wg-cols2 wg-hist", style: "--h:" + HT(def) + "px" }), ax = h("div", { cls: "axis" });
    bins.forEach(function (n, i) {
      var c = h("div", { cls: "col abs" }, PORTAL.smallChart.mark(n / top * 84, X.grouped(n)));
      X.tipOn(c, cut && i === B - 1 ? m.fmt(lo + i * w) + " and above" : m.fmt(lo + i * w) + " to " + m.fmt(lo + (i + 1) * w), [X.grouped(n) + " " + (n === 1 ? low(DIM[def.dims[def.dims.length - 1]].label) : DIM[def.dims[def.dims.length - 1]].many)]); cols.appendChild(c);
      ax.appendChild(h("span", { text: m.fmt(lo + i * w) + (cut && i === B - 1 ? "+" : "") }));
    });
    return h("div", { cls: "wg-body" }, [h("div", {}, [PORTAL.plot.room(cols), ax])]);
  }
  // Box and whisker: per member of the first dimension, how the figures of the second are spread: least, quarter, middle, three quarters, most.
  function boxes(def, id, q) {
    var m = q.m, by = {}, order = []; q.keys1.forEach(function (k) { if (k === "~" || q.v1[k] == null) return; var g = String(parts(def, k)[0]); if (!by[g]) { by[g] = []; order.push(g); } by[g].push(num(q.v1[k])); });
    function qt(a, f) { var x = (a.length - 1) * f, i = Math.floor(x); return a[i] + (a[Math.min(a.length - 1, i + 1)] - a[i]) * (x - i); }
    var G = order.map(function (g) { var a = by[g].sort(function (x, y) { return x - y; }); var q1 = qt(a, 0.25), q3 = qt(a, 0.75), far = (q3 - q1) * 1.5, wl = a.filter(function (v) { return v >= q1 - far; })[0], wh = a.filter(function (v) { return v <= q3 + far; }).pop(); return { g: g, n: a.length, min: a[0], max: a[a.length - 1], lo: wl, q1: q1, md: qt(a, 0.5), q3: q3, hi: wh, out: a.filter(function (v) { return v < wl || v > wh; }).length }; }); if (def.sort !== "data") G.sort(function (x, y) { return y.md - x.md; });
    if (!G.length) return h("p", { cls: "muted", text: "Nothing to show under these filters." });
    var n = 10, pg = env.pageOf(id, n, G.length), show0 = G.slice(pg * n, pg * n + n), top = Math.max.apply(null, G.map(function (x) { return x.hi; })), bot = Math.min.apply(null, G.map(function (x) { return x.lo; }).concat([0])), sp = (top - bot) || 1;
    var W = show0.length * 40, svg = sv("svg", { viewBox: "0 0 " + W + " 100", preserveAspectRatio: "none", "class": "wg-boxes", style: "height:" + HT(def) + "px", role: "img", "aria-label": m.label }), ax = h("div", { cls: "axis" });
    function Y(v) { return (96 - (v - bot) / sp * 90).toFixed(2); }
    if (bot < 0) svg.appendChild(sv("line", { x1: 0, x2: W, y1: Y(0), y2: Y(0), "class": "wg-bz" }));      // what lies below zero lies under a zero line (step HF9, point F436)
    show0.forEach(function (x, i) {
      var cx = i * 40 + 20, g = sv("g", { "class": "wg-bx", role: "button", tabindex: "0" });
      g.appendChild(sv("line", { x1: cx, x2: cx, y1: Y(x.hi), y2: Y(x.lo), "class": "wg-bw" })); g.appendChild(sv("line", { x1: cx - 6, x2: cx + 6, y1: Y(x.hi), y2: Y(x.hi), "class": "wg-bw" })); g.appendChild(sv("line", { x1: cx - 6, x2: cx + 6, y1: Y(x.lo), y2: Y(x.lo), "class": "wg-bw" }));
      g.appendChild(sv("rect", { x: cx - 11, width: 22, y: Y(x.q3), height: Math.max(0.8, Y(x.q1) - Y(x.q3)), rx: 2.5, "class": "wg-bb" })); g.appendChild(sv("line", { x1: cx - 11, x2: cx + 11, y1: Y(x.md), y2: Y(x.md), "class": "wg-bm" }));
      X.tipOn(g, String(text(def.dims[0], x.g, true)), ["Most " + m.fmt(x.max), "Three quarters below " + m.fmt(x.q3), "Middle " + m.fmt(x.md), "A quarter below " + m.fmt(x.q1), "Least " + m.fmt(x.min), x.out ? X.grouped(x.out) + " far from the rest, beyond the lines" : "", X.grouped(x.n) + " " + DIM[def.dims[1]].many, "Click to show only this"]);
      press(g, picks2([[def.dims[0], x.g]])); svg.appendChild(g); ax.appendChild(h("span", { text: String(text(def.dims[0], x.g)), title: String(text(def.dims[0], x.g, true)) }));
    });
    return h("div", { cls: "wg-body" }, [h("div", {}, [svg, ax]), h("p", { cls: "wg-hint", text: "The box holds the middle half of the " + DIM[def.dims[1]].many + "; the line in it is the middle one. The scale runs " + PORTAL.plot.range(m.fmt, bot, top) + "; what lies far from the rest is counted in the hint, not drawn." }), env.pagerOf(id, pg, n, G.length)]);
  }
  // Sunburst: the inner ring is the first dimension, the outer ring what each of its members is made of.
  function sun(def, id, q) {
    var m = q.m, by = {}, order = []; q.keys1.forEach(function (k) { var v = num(q.v1[k]); if (k === "~" || !(v > 0)) return; var g = String(parts(def, k)[0]); if (!by[g]) { by[g] = { g: g, v: 0, kids: [] }; order.push(by[g]); } by[g].v = XA(by[g].v, v); by[g].kids.push([k, v]); });
    var asData = def.sort === "data" && order.length <= 8; if (!asData) order.sort(function (a, b) { return b.v - a.v; });      // in the data's order while every one of them finds room
    // the whole is the whole (C42): what finds no room stands together as All others, its outer ring the members gathered in it
    var R = PORTAL.plot.rest(order, 7), G = R.show, sum = order.reduce(function (t, x) { return XA(t, x.v); }, 0), D0 = def.dims[0];
    if (!sum) return h("p", { cls: "muted", text: "Nothing above zero to show under these filters." });
    var col = colours(G.map(function (x) { return x.g; }), def, function (g) { return text(D0, g, true); }), svg = sv("svg", { viewBox: "0 0 100 100", "class": "wg-pie wg-sun", role: "img", "aria-label": m.label });
    if (R.rest.length) { G = G.concat([{ g: "~", v: R.rest.reduce(function (t, x) { return XA(t, x.v); }, 0), kids: R.rest.map(function (x) { return [x.g, x.v]; }) }]); col["~"] = REST; }
    function arc(r0, r1, a0, a1) { a1 = Math.min(a1, a0 + 0.9999); var p = function (r, a) { var t = a * 2 * Math.PI; return (50 + r * Math.sin(t)).toFixed(2) + " " + (50 - r * Math.cos(t)).toFixed(2); }, big = a1 - a0 > 0.5 ? 1 : 0; return "M" + p(r1, a0) + "A" + r1 + " " + r1 + " 0 " + big + " 1 " + p(r1, a1) + "L" + p(r0, a1) + "A" + r0 + " " + r0 + " 0 " + big + " 0 " + p(r0, a0) + "Z"; }
    var at0 = 0, name = function (x, full) { return x.g === "~" ? "All others" : String(text(D0, x.g, full)); }, only = function (g) { return g === "~" ? null : picks2([[D0, g]]); };
    G.forEach(function (x) {
      var a0 = at0, a1 = at0 + x.v / sum, p = sv("path", { d: arc(22, 34, a0, a1), "class": "wg-slice", style: "fill:" + col[x.g], role: "button" }), rest = x.g === "~";
      X.tipOn(p, name(x, true), [m.full(x.v), X.pct(x.v / sum * 100) + " of the whole", rest ? X.grouped(R.rest.length) + " " + DIM[D0].many : "Click to show only this"]); press(p, only(x.g)); svg.appendChild(p);
      var kids = asData ? x.kids : x.kids.sort(function (a, b) { return b[1] - a[1]; }), k0 = a0;
      kids.forEach(function (kd, j) {
        var k1 = k0 + kd[1] / sum; if (k1 - k0 > 0.002) { var c = sv("path", { d: arc(35, 48, k0, k1), "class": "wg-slice", style: "fill:" + col[x.g] + ";opacity:" + (0.82 - (j % 4) * 0.15).toFixed(2), role: "button" }), fn = rest ? only(kd[0]) : click1(def, kd[0]);
          X.tipOn(c, rest ? String(text(D0, kd[0], true)) : text1(def, kd[0], true), [m.full(kd[1]), rest ? X.pct(kd[1] / sum * 100) + " of the whole" : [X.pct(kd[1] / x.v * 100), " of ", name(x)], fn ? "Click to show only this" : ""]); press(c, fn); svg.appendChild(c); }
        k0 = k1;
      });
      at0 = a1;
    });
    var list = h("div", { cls: "list wg-keys" }, G.map(function (x) { var b = h("button", { cls: "wg-key", type: "button" }, [swatch(def, name(x, true), col[x.g]), h("span", { cls: "lab", text: name(x) }), h("span", { cls: "val", text: m.fmt(x.v) }), h("span", { cls: "pct", text: X.pct(x.v / sum * 100) })]); if (x.g === "~") b.disabled = true; else press(b, only(x.g)); return b; }));
    return h("div", { cls: "wg-sbox" }, [h("div", { cls: "wg-round" }, [h("div", { cls: "wg-disc" }, [svg, PORTAL.plot.fit(h("div", { cls: "wg-mid" }, [h("b", { text: show(m, sum) }), h("span", { text: m.label })]), 44)]), list])]);
  }
  // A pivot table as in a spreadsheet: drawn by widgets/pivots.js since step PT1. What a pivot kept before could say of how its first
  // measure is shown (pas) and how its figures are coloured by their value (cf):
  var PAS = [["", "As they are"], ["row", "Share of the row"], ["col", "Share of the column"], ["tot", "Share of the whole"], ["run", "Running along the row"]], CFS = [["", "None"], ["bars", "Data bars"], ["scale", "Colour scale"], ["icons", "Marks: high, middle, low"]];
  // A funnel: the members from the largest down, each as a bar centred under the one before, with what is left of it.
  function funnel(def, id, q) {
    var m = q.m, all = q.keys1.filter(function (k) { return q.v1[k] > 0; }), keys = all.slice(0, def.n || 10);
    if (!keys.length) return h("p", { cls: "muted", text: "Nothing above zero to show under these filters." });
    var max = Math.max.apply(null, keys.map(function (k) { return q.v1[k]; })), first = q.v1[keys[0]];
    var box = h("div", { cls: "wg-funnel" }, keys.map(function (k, i) {
      var v = q.v1[k], prev = i ? q.v1[keys[i - 1]] : null, fn = click1(def, k);
      var b = h("button", { type: "button", cls: "wg-fn" + (on1(def, k) ? " on" : "") }, [h("span", { cls: "lab", text: text1(def, k), title: text1(def, k, true) }),
        h("span", { cls: "wg-fnt" }, [h("i", { style: "width:" + Math.max(2, v / max * 100).toFixed(2) + "%" })]),
        h("span", { cls: "val", text: m.fmt(v) }), h("span", { cls: "pct", text: i && prev ? X.pct(v / prev * 100) : "" })]);
      X.tipOn(b, text1(def, k, true), [m.full(v), first ? X.pct(v / first * 100) + " of the first" : "", i && prev ? X.pct(v / prev * 100) + " of the one before" : "", fn ? "Click to show only this" : ""]);
      if (fn) press(b, fn); else b.disabled = true;
      return b;
    }));
    var under = q.keys1.filter(function (k) { return q.v1[k] < 0; }).length, note = [all.length > keys.length ? leftOut(all.length, keys.length, def, timely(def) || def.sort === "data") : "", PORTAL.plot.unsaid(under)].filter(Boolean).join(" ");
    return note ? h("div", { cls: "wg-body" }, [box, h("p", { cls: "wg-hint", text: note })]) : box;
  }
  // a member's rank by its figure, whatever order it stands in (one ordered before step CP1b keeps the number of its place)
  function rankAt(def, q, a) { if (PORTAL.order.plain(def)) return q.keys1.indexOf(a) + 1; if (!q._rk) { q._rk = {}; q.keys1.filter(function (k) { return k !== "~" && q.v1[k] != null; }).sort(function (x, y) { return q.v1[y] - q.v1[x]; }).forEach(function (k, i) { q._rk[k] = i + 1; }); } return q._rk[a] || "\u2013"; }
  function leftOut(all, n, def, stood) { return "The " + n + " " + PORTAL.order.which(def, stood) + " of " + X.grouped(all) + "."; }      // a chart that shows some of the members and no whole says so
  // A bullet: one figure as a bar, its target or limit as a mark across it.
  function bullet(def, one) {
    var v = one.v, T = def.target, max = Math.max(num(v), T) * 1.15 || 1, pos = function (x) { return Math.max(0, Math.min(100, num(x) / max * 100)).toFixed(2); };
    return h("div", { cls: "wg-body" }, [figure(def, one), h("div", { cls: "wg-bul" }, [h("i", { cls: "wg-bulv", style: "width:" + pos(v) + "%" }), h("b", { cls: "wg-bult", style: "left:" + pos(T) + "%", title: aim(def, one.m) })]),
      h("div", { cls: "wg-spends" }, [h("span", { text: one.m.fmt(0) }), h("span", { text: aim(def, one.m).replace(/^./, function (c) { return c.toUpperCase(); }) })]), v < 0 ? h("p", { cls: "wg-hint", text: PORTAL.plot.under("bullet") }) : null]);
  }
