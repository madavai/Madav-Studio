// Live figures in sentences (plan step Y1; the owner's observation 95, idea B, and observation 158: "Any dashboard's"): a figure of any
// KPI of any dashboard or page dropped into the words of a text on a slide or a dashboard's tile. It stays live: drawn by that page's
// engine from that page's data under that page's filters, its value written by the engine's one number rule (the page's own `fmt`, the
// millions setting with it). PORTAL.figs, pure but for `now` (below): what is kept is values, never code.
//
// What is kept: a run of a text's paragraph that carries `fg` ({ from, kpi, i }: the page it reads, the KPI's description as a chart
// keeps it, its own id) beside the run's words, which are the figure as it was last written (what a file, or a page that is not at hand,
// shows). The canvas's run cleaner asks `clean`; the renderer asks `live` with `now`; the editing screen asks `entries`, `find` and
// typing.js's `splice` with a figure's look; a presentation file asks `live` once, the value as of the download.
//
//   clean(fg)            -> { from, kpi, i } | null      a figure's values as kept (anything else dropped)
//   text(F)              -> the figure written as its page writes it, from the engine's figures (`figs(it, false)`: `all.s`), or null
//   live(paras, now)     -> the paragraphs with each figure's words as `now(fg)` gives them (null: kept as they were), a figure kept once
//                           a paragraph (a later piece of the same figure, left by typing inside it, is dropped), `t` spelling the runs
//   of(paras)            -> [{ fg, t }] the figures of a text in their order, each once
//   entries(pages, tiles, here) -> the menu's list: every KPI of every page and dashboard, `here` (this dashboard) first, then the pages in
//                           their order; [{ from, page, own, name, spec }]
//   find(list, text, words) -> the entries whose page and name hold every word typed (the phrase box's own fold and stem, `words`)
//   now(fg)              -> the figure as its page writes it now, under its filters (the one impure rule: it asks the page's engine,
//                           PORTAL.farWake; null where the page is not at hand, so the kept words stand)
//   val(fg)              -> { v, s } the figure now as a number and its words (plan step FX4), or null
//
// The clock as figures (plan row AL8; the owner's observation 176, A8: "the clock and the date ... as figures (since the slide opened,
// days left), a rate by a stated rule"): a run's `fg` may instead be a clock figure, { ck, i?, to?, r?, per? }, read from the device's own
// time where the words are drawn, never from a page:
//   ck "open"  the time since the slide (the page) opened, m:ss (h:mm:ss past the hour)
//      "left"  the days left to the date `to` (YYYY-MM-DD), none past it
//      "date"  today's date, written in the language in use;  "time" the time now, hh:mm
//      "rate"  a rate by a stated rule: `r` (a figure) every `per` ("s", "m", "h", "d") since the slide opened, counted whole
//   CLOCKS, PERS         the kinds and the units of a rate
//   clock(fg, at, lang)  -> the clock figure's words at the moment `at` ({ ms, open, y, mo, d, h, mi }: the time's parts handed in), or ""
// tools/check-figs.mjs runs the pure rules in Node; tests/test_figs.py runs it.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var TO = /^[\w-]{1,60}$/, ID = /^f[a-z0-9]{3,10}$/, LIM = { kpi: 20000, t: 40, list: 400 };
  var CLOCKS = ["open", "left", "date", "time", "rate"], PERS = { s: 1, m: 60, h: 3600, d: 86400 }, DAY = /^(\d{4})-(\d{2})-(\d{2})$/;
  var MONTHS = { en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    fr: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
    es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"] };
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  // a description as plain values (what JSON holds), or null
  function plain(v) { try { var s = JSON.stringify(v); if (!s || s.length > LIM.kpi) return null; var o = JSON.parse(s); return isObj(o) ? o : null; } catch (e) { return null; } }
  // a clock figure's values as kept (plan row AL8)
  function clockClean(fg) {
    var out = { ck: fg.ck }; if (typeof fg.i === "string" && ID.test(fg.i)) out.i = fg.i;
    if (fg.ck === "left") { var m = DAY.exec(String(fg.to || "")); if (!m || +m[2] < 1 || +m[2] > 12 || +m[3] < 1 || +m[3] > 31) return null; out.to = fg.to; }
    if (fg.ck === "rate") { var r = typeof fg.r === "number" && isFinite(fg.r) ? Math.max(0, Math.min(1e9, fg.r)) : 1; out.r = Math.round(r * 1000) / 1000; out.per = PERS[fg.per] ? fg.per : "s"; }
    return out;
  }
  function clean(fg) {
    if (isObj(fg) && CLOCKS.indexOf(fg.ck) >= 0) return clockClean(fg);
    if (!isObj(fg) || typeof fg.from !== "string" || !TO.test(fg.from)) return null;
    var k = plain(fg.kpi); if (!k) return null;
    var out = { from: fg.from, kpi: k }; if (typeof fg.i === "string" && ID.test(fg.i)) out.i = fg.i; if (fg.whl) out.whl = 1;      // whl: of a text copied to another dashboard, its data source without the filters of the dashboard made of it (step CD1)
    return out;
  }
  function text(F) {
    var s = F && isObj(F.all) ? F.all.s : null;
    if (typeof s !== "string") return null; s = s.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, LIM.t);
    return s || null;
  }
  // the same figure: its own id, else its page and description
  function key(fg) { return fg.i ? "i:" + fg.i : fg.ck ? "c:" + JSON.stringify(fg) : "d:" + fg.from + JSON.stringify(fg.kpi); }
  // a day's number from the civil calendar (days since 1 March of year 0), so two dates are subtracted with no clock
  function dayNo(y, m, d) { y -= m <= 2 ? 1 : 0; var era = Math.floor(y / 400), yoe = y - era * 400, doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1; return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy; }
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function group(n, lang) { var s = String(n), sep = lang === "fr" ? "\u202f" : lang === "es" ? "." : ","; return s.replace(/\B(?=(\d{3})+(?!\d))/g, sep); }
  function clock(fg, at, lang) {
    if (!isObj(fg) || CLOCKS.indexOf(fg.ck) < 0 || !isObj(at)) return "";
    var L = MONTHS[lang] ? lang : "en", gone = Math.max(0, Math.floor(((+at.ms || 0) - (+at.open || 0)) / 1000));
    if (fg.ck === "open") { var hh = Math.floor(gone / 3600), mm = Math.floor((gone % 3600) / 60), ss = gone % 60; return hh ? hh + ":" + two(mm) + ":" + two(ss) : mm + ":" + two(ss); }
    if (fg.ck === "time") return two(+at.h || 0) + ":" + two(+at.mi || 0);
    if (fg.ck === "date") { var mn = MONTHS[L][Math.max(1, Math.min(12, +at.mo || 1)) - 1], d = +at.d || 1, y = +at.y || 2000; return L === "es" ? d + " de " + mn + " de " + y : d + " " + mn + " " + y; }
    if (fg.ck === "left") { var m = DAY.exec(String(fg.to || "")); if (!m) return ""; return String(Math.max(0, dayNo(+m[1], +m[2], +m[3]) - dayNo(+at.y || 2000, +at.mo || 1, +at.d || 1))); }
    var per = PERS[fg.per] || 1, r = typeof fg.r === "number" ? fg.r : 1; return group(Math.floor(r * gone / per), L);
  }
  function live(paras, now) {
    if (!Array.isArray(paras)) return paras;
    return paras.map(function (p) {
      if (!isObj(p) || !Array.isArray(p.runs) || !p.runs.some(function (r) { return r && isObj(r.fg); })) return p;
      var seen = {}, runs = [];
      p.runs.forEach(function (r, j) {
        if (!r || !isObj(r.fg)) { runs.push(r); return; }
        var k = key(r.fg), prev = j > 0 ? p.runs[j - 1] : null;
        if (seen[k] && prev && isObj(prev.fg) && key(prev.fg) === k) return;      // a piece of the same figure right after it: one figure
        if (seen[k] && r.fg.i) return;                                            // the same figure twice in a paragraph (typed inside it): once
        seen[k] = 1;
        var v = typeof now === "function" ? now(r.fg) : null, r2 = {}; Object.keys(r).forEach(function (x) { r2[x] = r[x]; });
        if (typeof v === "string" && v) r2.t = v;
        runs.push(r2);
      });
      var q = {}; Object.keys(p).forEach(function (x) { q[x] = p[x]; });
      q.runs = runs; q.t = runs.map(function (r) { return r.t || ""; }).join("");
      return q;
    });
  }
  function of(paras) {
    var out = [], seen = {};
    (Array.isArray(paras) ? paras : []).forEach(function (p) { (p && Array.isArray(p.runs) ? p.runs : []).forEach(function (r) { if (!r || !isObj(r.fg)) return; var k = key(r.fg); if (seen[k]) return; seen[k] = 1; out.push({ fg: r.fg, t: r.t || "" }); }); });
    return out;
  }
  // pages: [[key, name, own]] (PORTAL.farPages); tiles(key) -> [{ name, spec }] (PORTAL.farTiles); here: this dashboard's key
  function entries(pages, tiles, here) {
    var list = (Array.isArray(pages) ? pages : []).filter(function (p) { return Array.isArray(p) && typeof p[0] === "string"; });
    var first = list.filter(function (p) { return p[0] === here; }), rest = list.filter(function (p) { return p[0] !== here; }), out = [];
    first.concat(rest).forEach(function (p) {
      var ts = []; try { ts = tiles(p[0]) || []; } catch (e) { ts = []; }
      ts.forEach(function (t) { if (out.length >= LIM.list || !t || !t.spec || !t.name) return; out.push({ from: p[0], page: String(p[1] || p[0]), own: !!p[2], here: p[0] === here, name: String(t.name), spec: t.spec }); });
    });
    return out;
  }
  function find(list, typed, words) {
    var st = function (s) { try { return (words(s) || []).map(function (w) { return w.s; }); } catch (e) { return []; } };
    var want = st(typed); if (!want.length) return list.slice();
    return list.filter(function (x) { var has = st(x.name + " " + x.page); return want.every(function (w) { return has.some(function (h) { return h.indexOf(w) === 0; }); }); });
  }
  // the one impure rule: the figure now, asked of its page's engine under that page's filters (a clock figure: the device's own time, and
  // the moment the page shown was opened, `OPEN`)
  var OPEN = 0;
  function wall() { var d = new Date(); if (!OPEN) OPEN = d.getTime(); return { ms: d.getTime(), open: OPEN, y: d.getFullYear(), mo: d.getMonth() + 1, d: d.getDate(), h: d.getHours(), mi: d.getMinutes() }; }
  function now(fg) {
    var P = G.PORTAL, e = null;
    if (isObj(fg) && fg.ck) { var lg = P.shell && P.shell.lang && P.shell.lang.now ? P.shell.lang.now() : "en"; return clock(fg, wall(), lg) || null; }
    if (!isObj(fg) || typeof P.farWake !== "function") return null;
    try { e = P.farWake(fg.from); } catch (x) { e = null; }
    if (!e || typeof e.figs !== "function") return null;
    // on a dashboard whose filters reach other sources by a column's name (step FL1b), a figure of one in words stands under them as its charts there do:
    // that dashboard says so itself (`under`, set by it: a downloaded page has none)
    var ask = function () { return e.figs({ id: "fig", kpi: fg.kpi }, false); };
    try { return text(P.figs.under ? P.figs.under(fg.from, e, ask, !!fg.whl) : ask()); } catch (x) { return null; }
  }
  // the figure now as plain values (plan step FX4, a step with a condition on the data): { v: the number, s: its words }, asked of
  // its page's engine as `now` is; null where the page or the figure is not at hand
  function val(fg) {
    var P = G.PORTAL, e = null; if (!isObj(fg) || typeof P.farWake !== "function") return null;
    try { e = P.farWake(fg.from); } catch (x) { e = null; }
    if (!e || typeof e.figs !== "function") return null;
    var F = null; try { F = e.figs({ id: "fig", kpi: fg.kpi }, false); } catch (x) { F = null; }
    var a = F && isObj(F.all) ? F.all : null; if (!a || typeof a.v !== "number" || !isFinite(a.v)) return null;
    return { v: a.v, s: typeof a.s === "string" ? a.s : "" };
  }
  // the figures already drawn written anew (a page shown, a filter changed by a click anywhere): each drawn figure keeps its values on its
  // element (`_fg`, the renderer's); never one being typed. Nothing is kept, nothing else is drawn again
  var PT = 0, REG = {};
  // a drawn figure says which it is (`data-fgk`, which a copy of the drawing keeps), its values held here by that key
  function mark(n, fg) { if (!n || !isObj(fg)) return; var k = key(fg); REG[k] = fg; n.setAttribute("data-fgk", k); if (fg.ck) tickOn(); }
  // a clock figure drawn: written anew once a second while any stands on the screen (plan row AL8), stopped when none is left
  var TICK = 0;
  function tickOn() { if (TICK || !G.setInterval) return; TICK = G.setInterval(function () { if (!paint(true)) { G.clearInterval(TICK); TICK = 0; } }, 1000); }
  function clocksNow() { if (TICK) paint(true); }                     // a clock comes into view: the time it is now, at once (step SP4)
  function paint(clocks) {
    var D = G.document, P = G.PORTAL; if (!D || !D.querySelectorAll) return; var roots = [D];
    Array.prototype.forEach.call(D.querySelectorAll("[data-view], #ed-slide, #ed-dash"), function (h) { if (h.shadowRoot) roots.push(h.shadowRoot); });
    var hit = 0;
    roots.forEach(function (r) { Array.prototype.forEach.call(r.querySelectorAll(clocks ? '.cv-fg[data-fgk^="c:"], .cv-fg[data-fgk^="i:"]' : ".cv-fg"), function (n) { var fg = REG[n.getAttribute("data-fgk") || ""]; if (!fg || (clocks && !fg.ck)) return; hit++; if (clocks && P.endless && !P.endless.sees(n, clocksNow)) return; if (n.closest && n.closest(".ed-typing")) return; var v = now(fg); if (v && n.textContent !== v) n.textContent = v; }); });
    return hit;
  }
  function soon(ms) { clearTimeout(PT); PT = setTimeout(paint, ms); }
  if (G.document && G.addEventListener && !G.__figPaint) { G.__figPaint = 1;
    G.addEventListener("hashchange", function () { OPEN = Date.now(); soon(600); });      // a page opened: "since the slide opened" counts from here
    G.document.addEventListener("click", function () { soon(300); }, true); G.document.addEventListener("change", function () { soon(300); }, true); }
  G.PORTAL.figs = { LIM: LIM, CLOCKS: CLOCKS, PERS: PERS, clock: clock, clean: clean, text: text, key: key, live: live, of: of, entries: entries, find: find, now: now, val: val, mark: mark, paint: paint };
})();
