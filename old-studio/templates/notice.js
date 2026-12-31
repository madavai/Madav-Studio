// The dashboard notices (group FR-N: plan row F21; the owner's observation 163, "rules spot a spike, a broken trend, a record; the tile
// pulses and says so"). One rule for a slide's chart and a dashboard's tile, by fixed rules: the same figures always give the same
// notice. Nothing is kept: it is read from the figures each time a chart is drawn, read or presented. Health as behaviour (plan row
// BL2: a tile that breathed, beat or trembled by its KPI's ranges) left the code with the ranges (step CL7, observation 477).
//
// A chart's figures are its page engine's (`noted({ kpi }, lens)`, widgets/noted.js; a downloaded page's: `flSeries`, viewer.js): the figures the tile is drawn
// from, under its own filters and the page's (step FF3): { g, months, names, tot: { v, s }, rows: [{ n, v, s }] }, a period each; `g` the period they run by
// ("d", "w", "m", "q", "y"; none: months). A period that has no row is not among them, one a member has no row in is null, never 0; a 0 in the data is 0.
//   KINDS                     the notices in their order of strength: spike, dip, high, low, breakUp (a rise broken), breakDown
//   find(F)                   -> { kind, m (the month's name), v (its figure as the page writes it), p (per cent), n (months) } or null
//                                 spike / dip  the last month more than 2.5 standard deviations and a fifth away from the mean of the
//                                              months before it (three at least)
//                                 high / low   else the last month above every month before it, or below (five before it at least)
//                                 breakUp / breakDown  else three changes at least in one direction before the last, the last against them
//                                 F.late: how many of the last periods are not over. With one, and F.up (a figure that can only grow): a jump, a record high or a fall broken is said
//                                 of it; else the period before speaks, and is no record where a later one stands beyond it
//   pick(F, time)             -> a chart's notice: its whole's where it draws months, else its strongest member's (`who`), else its whole's
//   over(stamps, g)           -> the last period (`g`) of these days or months ("2026-12-10", "2026-12") that is over, or null of none: the last of them where it reaches its
//                                calendar end, or where ending so early is usual here (USUAL earlier ones at least, and one in SHARE of them, ended as early or earlier and
//                                short of their own end); else the one before it ("" where there is none). A quarter that holds October alone is not over; months that end on a
//                                Friday, a shop shut on Sundays and one date a month are. Whoever makes the figures leaves out what comes after it
//   timed(def)                -> true where a description draws months along its axis
//   say(x, t, o)              -> the sentence of a notice, by the register's frames (`nt…`), the chart's name `t`
//   lay(root, items, o)       the drawing (impure, after "// ---- the drawing"): each item { id, node, name, own (the name is its reader's: no language is put on it), F (a function) }
//                             pulses and says so in a line under its head (a notice once in the place, on its first chart
//                             over months: `time`); o: { where: "slides" | "dashboards", lang, frames }
// Allowed by the core engine's row `notice`. tools/check-notice.mjs runs the pure rules in Node; tests/test_notice.py.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  // what counts as one stands in notice-counts-spike-record.js (step 39), reached through the bridge
  var KINDS = G.PORTAL.cutNoticeCountsSpikeRecord.NOTICE_KINDS;
  var F0 = G.PORTAL.cutNoticeSentenceLanguage.NOTICE_FRAMES;      // the sentences stand in notice-sentence-language.js (step 33), reached through the bridge
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function txt(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || 120); }
  function find(F) { return G.PORTAL.cutNoticeCountsSpikeRecord.noticeFind.apply(this, arguments); }
  function pick(F, time) { return G.PORTAL.cutNoticeCountsSpikeRecord.noticePick.apply(this, arguments); }
  function over(stamps, g) { return G.PORTAL.cutNoticeCountsSpikeRecord.noticeOver(stamps, g, { key: function (s, by) { return G.PORTAL.periods.key(s, by); } }); }
  function say(x, t, o) { return G.PORTAL.cutNoticeSentenceLanguage.noticeSay.apply(this, arguments); }

  // whether a description draws months along its axis: grouped by month, or a form over time
  function timed(def) { return isObj(def) && ((Array.isArray(def.dims) && def.dims[0] === "month") || /^(line|area)$/.test(String(def.form || "")) && !(Array.isArray(def.dims) && def.dims.length && def.dims[0] !== "month")); }
  var api = { KINDS: KINDS, FRAMES: F0, find: find, pick: pick, over: over, timed: timed, say: say };

  // ---- the drawing: a line at a chart's foot and its pulse (classes the stylesheets animate; reduced motion: a mark)
  var MARK = { spike: "M4 17l5-5 3 3 8-8", dip: "M4 7l5 5 3-3 8 8", high: "M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16.2 6.6 19.2l1.3-6L3.4 9.2l6-.6z",
    low: "M12 21l2.6-5.6 6-.6-4.5-4 1.3-6L12 7.8 6.6 4.8l1.3 6-4.5 4 6 .6z", breakUp: "M4 18l6-6 4 3 6-8", breakDown: "M4 6l6 6 4-3 6 8" };
  function mk(tag, cls) { var n = document.createElement(tag); if (cls) n.className = cls; return n; }
  function icon(d) {
    var NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); p.setAttribute("d", d); s.appendChild(p); return s;
  }
  function clear(node) {
    if (!node || !node.classList) return; var old = node.querySelector(":scope > .nt-say"); if (old) old.remove();
    Array.prototype.slice.call(node.classList).forEach(function (c) { if (/^nt-/.test(c)) node.classList.remove(c); });
  }
  function line(kind, said) {
    var p = mk("span", "nt-l nt-l-" + kind), b = mk("span", "nt-mk"); b.appendChild(icon(MARK[kind] || MARK.spike)); p.appendChild(b);
    var t = mk("span", "nt-t"); t.textContent = said; p.appendChild(t); return p;
  }
  function lay(root, items, o) {
    if (typeof document === "undefined" || !Array.isArray(items)) return 0; o = o || {}; var where = o.where === "slides" ? "slides" : "dashboards";
    var C = G.PORTAL.core, onN = !C || !C.allowed || C.allowed("notice", where), n = 0;
    items.forEach(function (it) { if (it && it.node) clear(it.node); });
    if (!onN) return 0;
    var figs = items.map(function (it) { var F = null; try { F = it && typeof it.F === "function" ? it.F() : it && it.F; } catch (e) { F = null; } return F; });
    function time(i) { return !!items[i].time || !!(figs[i] && figs[i].time); }      // (a chart by a date of its own, or by its quarters, is one over time too)
    var MN = {};
    figs.forEach(function (F) { if (F && Array.isArray(F.months)) F.months.forEach(function (k, j) { MN[k] = Array.isArray(F.names) ? F.names[j] : k; }); });
    // the language in use as each is said: again, by the shell, as the language is changed (`told`, step LN1, F566)
    function so() { var S = G.PORTAL.shell, l = S && S.lang && S.lang.now ? S.lang.now() : o.lang, R = G.PORTAL.register, F = R && R.reg && R.reg.frames; return { lang: l, frames: F ? F[l] || F.en : o.frames, t: o.t, month: function (k) { return MN[k] || k; } }; }
    // a notice is said once in the place: on its first chart over months, else its first chart
    var NT = figs.map(function (F, i) { return pick(F, time(i)); }), said = {};
    [true, false].forEach(function (tm) { NT.forEach(function (x, i) { if (!x || time(i) !== tm) return; var k = [x.who || "", x.kind, x.m, x.v, x.n].join("|"); if (said[k]) NT[i] = null; else said[k] = 1; }); });
    items.forEach(function (it, i) {
      if (!it || !it.node || !it.node.isConnected) return; var x = NT[i], box = null;
      if (!x) return;
      box = mk("p", "nt-say"); box.setAttribute("role", "note"); box.setAttribute("translate", "no");      // said in the reader's language already, round a name that stays as it is written (step FX20)
      it.node.classList.add("nt-on", "nt-" + x.kind); box.appendChild(line(x.kind, "")); var S = G.PORTAL.shell, tx = box.querySelector(".nt-t");
      function put() { var t = txt(it.name, 80) || "This chart"; if (typeof o.t === "function" && !(it.own && it.name)) t = o.t(t, it.node); tx.textContent = say(x, x.who || t, so()); box.title = box.textContent; }      // a name the app gave reads as the tile's head does, the names of the data in it as they are written
      if (S && S.lang && S.lang.told) S.lang.told(box, put); else put(); var hd = it.node.querySelector(":scope > .panel-head"); if (hd) hd.after(box); else it.node.insertBefore(box, it.node.firstChild); n++;
    });
    return n;
  }
  api.lay = lay; api.MARK = MARK;
  G.PORTAL.notice = api;
})();
