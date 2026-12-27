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
  var KINDS = ["spike", "dip", "high", "low", "breakUp", "breakDown"];
  var SD = 2.5, AWAY = 0.2, RUN = 3, REC = 5, BEFORE = 3, HALF = 0.5, USUAL = 2, SHARE = 10;
  var F0 = {
    ntSpike: "{t}: {m} jumped to {v}, {p} above the average of {b}.",
    ntDip: "{t}: {m} dropped to {v}, {p} below the average of {b}.",
    ntHigh: "{t}: {m} is a record, {v}, the highest of {c}.",
    ntLow: "{t}: {m} is a record low, {v}, the lowest of {c}.",
    ntBreakUp: "{t}: a rise of {c} broke in {m}, down to {v}.",
    ntBreakDown: "{t}: a fall of {c} broke in {m}, up to {v}.",
    // how many periods, before the last ({b}) and in all ({c}), by the period they run by
    ntBd: "the {n} days before", ntBw: "the {n} weeks before", ntBm: "the {n} months before", ntBq: "the {n} quarters before", ntBy: "the {n} years before",
    ntCd: "{n} days", ntCw: "{n} weeks", ntCm: "{n} months", ntCq: "{n} quarters", ntCy: "{n} years", ntQ: "Q", ntW: "W"      // (and how a quarter's and a week's short name begins: "Q4 26", "W51 26")
  };
  var FR = { spike: "ntSpike", dip: "ntDip", high: "ntHigh", low: "ntLow", breakUp: "ntBreakUp", breakDown: "ntBreakDown" };
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function num(v) { return typeof v === "number" && isFinite(v) ? v : null; }
  function txt(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || 120); }
  function fill(fr, map) { return String(fr || "").replace(/\{(\w+)\}/g, function (m, k) { return map[k] != null ? String(map[k]) : ""; }); }
  function pct(x, lang) { var n = Math.round(Math.abs(x) * 100); return lang === "fr" ? n + "\u00a0%" : n + "%"; }

  function series(F) {
    if (!isObj(F) || !isObj(F.tot) || !Array.isArray(F.tot.v) || !Array.isArray(F.months)) return null;
    var v = F.tot.v.map(num), s = Array.isArray(F.tot.s) ? F.tot.s : [], names = Array.isArray(F.names) ? F.names : F.months;
    return { v: v, s: s, names: names, months: F.months.map(String) };
  }
  function find(F) { return still(F) && findAt(F, true) || findAt(F, false); }
  function still(F) { return isObj(F) && F.late === 1 && !!F.up; }      // its last period is not over, and what it has reached is true already
  function findAt(F, now) {
    var S = series(F), n = S ? S.v.length - 1 : -1, x = !S ? null : now ? finds(S, n, true) : finds(S, n - (F.late > 0 ? F.late : 0));
    if (x && /^[dwqy]$/.test(F.g)) x.g = F.g; return x;
  }
  // the period `L` against those before it. `waits`: it is not over and can only grow, so a rise is true already and a drop, a low and a rise broken wait. A record is none where a
  // later period of the chart stands beyond it: then the next rule speaks, or nothing
  function finds(S, L, waits) {
    var v = S.v, then = v.slice(L + 1).filter(function (y) { return y != null; }); if (L < BEFORE || v[L] == null) return null;
    var prev = v.slice(0, L).filter(function (x) { return x != null; }); if (prev.length < BEFORE) return null;
    var at = { m: txt(S.names[L], 40), v: txt(S.s[L] != null ? S.s[L] : v[L], 40) }, x = v[L];
    var mu = prev.reduce(function (a, b) { return a + b; }, 0) / prev.length;
    var sd = Math.sqrt(prev.reduce(function (a, b) { return a + (b - mu) * (b - mu); }, 0) / prev.length);
    // a per cent of an average is said where that average stands for its figures: at least half of their size, signs left out (step FF3). One small loss among gains leaves it
    // so; gains and losses that cancel out average near nothing, and would say "44655% above" it
    var side = Math.abs(mu) >= HALF * prev.reduce(function (a, b) { return a + Math.abs(b); }, 0) / prev.length;
    if (mu !== 0 && side && !(waits && x < mu) && Math.abs(x - mu) > SD * sd && Math.abs(x - mu) / Math.abs(mu) >= AWAY)
      return { kind: x > mu ? "spike" : "dip", m: at.m, v: at.v, p: (x - mu) / Math.abs(mu), n: prev.length };
    if (prev.length >= REC) {
      if (x > Math.max.apply(null, prev) && !then.some(function (y) { return y > x; })) return { kind: "high", m: at.m, v: at.v, p: 0, n: prev.length + 1 };
      if (!waits && x < Math.min.apply(null, prev) && !then.some(function (y) { return y < x; })) return { kind: "low", m: at.m, v: at.v, p: 0, n: prev.length + 1 };
    }
    // a run of changes in one direction just before the last month, the last against it
    var dir = 0, run = 0;
    for (var i = L - 1; i > 0; i--) {
      if (v[i] == null || v[i - 1] == null || v[i] === v[i - 1]) break;
      var d = v[i] > v[i - 1] ? 1 : -1; if (dir && d !== dir) break; dir = d; run++;
    }
    if (run >= RUN && v[L - 1] != null && v[L] !== v[L - 1] && (v[L] > v[L - 1] ? 1 : -1) === -dir && !(waits && dir > 0))
      return { kind: dir > 0 ? "breakUp" : "breakDown", m: at.m, v: at.v, p: 0, n: run + 1 };
    return null;
  }
  // a chart's notice: its whole where the chart shows months (`time`), else the strongest of its members' (each member's months by the
  // same rule; stronger: earlier in KINDS, then further from its average, then more months), else its whole
  function pick(F, time) { return still(F) && pickAt(F, time, true) || pickAt(F, time, false); }      // the last period first, of the whole chart; the one before it only where nothing is said of that
  function pickAt(F, time, now) {
    var w = findAt(F, now); if (w && time) return w;
    var best = null;
    if (isObj(F) && Array.isArray(F.rows)) F.rows.forEach(function (r) {
      if (!isObj(r) || !Array.isArray(r.v) || r.v.length !== (F.months || []).length) return;
      var x = findAt({ months: F.months, names: F.names, late: F.late, tot: { v: r.v, s: r.s } }, now); if (!x) return; x.who = txt(r.n, 60);
      if (!best || KINDS.indexOf(x.kind) < KINDS.indexOf(best.kind) || (x.kind === best.kind && (Math.abs(x.p) > Math.abs(best.p) || (Math.abs(x.p) === Math.abs(best.p) && x.n > best.n)))) best = x;
    });
    return best || w;
  }
  // how far into its period a day stands: [months left to its end, the day of its month (of its week), the days left there]; a month alone is a whole month
  function into(s, g) {
    var y = +s.slice(0, 4), m = +s.slice(5, 7), d = s.length > 7 ? +s.slice(8, 10) : 0, n = m === 2 ? (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 29 : 28) : m === 4 || m === 6 || m === 9 || m === 11 ? 30 : 31;
    if (g === "w") { var a = m < 3 ? y - 1 : y, w = (a + Math.floor(a / 4) - Math.floor(a / 100) + Math.floor(a / 400) + [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4][m - 1] + d + 6) % 7; return [0, w, 6 - w]; }      // Monday 0 to Sunday 6
    return [g === "q" ? 2 - (m - 1) % 3 : g === "y" ? 12 - m : 0, d || n, d ? n - d : 0];
  }
  function further(a, b) { return a[0] < b[0] || (a[0] === b[0] && a[2] < b[2]); }
  function whole(a) { return a[0] === 0 && a[2] === 0; }
  function asEarly(a, b) { return !whole(a) && (a[0] > b[0] || (a[0] === b[0] && (a[1] <= b[1] || a[2] >= b[2]))); }      // `a` ended as early as `b`, or earlier: by the day itself (the 1st of each month) or by the days left (the last working day)
  function over(stamps, g) {
    var P = G.PORTAL.periods, far = {}, ks, l, n; (stamps || []).forEach(function (s) {
      s = String(s == null ? "" : s); if (!/^\d{4}-\d\d(-\d\d)?$/.test(s) || (s.length < 8 && (g === "w" || g === "d"))) return; var k = P.key(s, g), i = into(s, g); if (!far[k] || further(i, far[k])) far[k] = i; });
    ks = Object.keys(far).sort(); if (!ks.length) return null; l = ks.pop(); if (g === "d" || whole(far[l])) return l;
    n = ks.filter(function (k) { return asEarly(far[k], far[l]); }).length; return n >= USUAL && n * SHARE >= ks.length ? l : ks.length ? ks[ks.length - 1] : "";
  }
  function say(x, t, o) {
    if (!isObj(x)) return ""; var k = x.kind || x.k, key = FR[k]; if (!key) return "";
    function frame(k) { return o && isObj(o.frames) && typeof o.frames[k] === "string" && o.frames[k] ? o.frames[k] : F0[k]; }
    var fr = frame(key), g = /^[dwqy]$/.test(x.g) ? x.g : "m";
    var mn = x.m; if (x.key && o && typeof o.month === "function") { try { mn = o.month(x.key) || mn; } catch (e) {} }
    if (o && typeof o.t === "function") mn = o.t(mn);                 // the month as the reader's language writes it
    if (x.g === "q" || x.g === "w") mn = String(mn).replace(x.g === "q" ? /^Q(?=[1-4]( |$))/ : /^W(?=\d)/, frame(x.g === "q" ? "ntQ" : "ntW"));
    return fill(fr, { t: txt(t, 80), m: txt(mn, 40), v: x.v, p: x.p != null ? pct(x.p, o && o.lang) : "", n: x.n, b: fill(frame("ntB" + g), { n: x.n }), c: fill(frame("ntC" + g), { n: x.n }) });
  }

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
