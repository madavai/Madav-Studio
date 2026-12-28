// Chapters (plan step Y12; the owner's observation 95, idea N): a chart that stands far from its page (a live chart on a slide, a tile
// of another page's figures on a dashboard) says "See the detail"; a click opens its page at exactly the view the chart shows (its own
// filters, else the filters and clicks of the view it stands in), and "Back" returns to where it was read, the page's filters as they
// were. One code for a slide and a dashboard (observation 274): PORTAL.farNode asks the one rule PORTAL.chead.parts, which asks the row
// `chap` of the core engine's table (Settings > Admin Control); off, the chart is as before.
//
// The pure rule:
//   view(kpi, lens, alone) -> { months, F } | null   the view a chart shows, as a page's saved filters are kept: a chart that keeps to
//                        its own filters (`alone`, the engine's own answer, `apart`: step OF1) gives those of its description (`f`: a
//                        grouping -> its members' names, `month` -> month keys); one that does not, the view it stands in (`lens.get()`),
//                        else nothing (the page as it stands)
//   on(where)         -> whether "See the detail" stands on that surface ("slide" | "dash"): the row `chap` of the core engine's table
// The going (the one impure part): go({ from, view, back, name }) opens the page (PORTAL.farGo), lays the view on it through its own
// filter rule (PORTAL.saved.board[from].set; a page not drawn yet takes it as it first draws, `first`), and shows the Back pill;
// back() lays the page's filters as they were and returns. Nothing is kept: a chapter lasts as long as the visit to its page.
// tools/check-chapters.mjs runs the pure rule in Node.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var NAME = /^[A-Za-z0-9_.:-]{1,80}$/;
  function list(a) { return Array.isArray(a) ? a.filter(function (x) { return x != null && x !== ""; }).map(String).slice(0, 200) : []; }
  function fOf(f) { var SV = G.PORTAL.sviews; if (SV && SV.fOf) return SV.fOf(f); if (!f) return null; var F = {}, n = 0; Object.keys(f.F || {}).forEach(function (k) { var l = list(f.F[k]); if (l.length) { F[k] = l; n++; } }); var ms = list(f.months); return n || ms.length ? { months: ms, F: F } : null; }
  function view(kpi, lens, alone) {
    var f = kpi && typeof kpi === "object" && kpi.f && typeof kpi.f === "object" && !Array.isArray(kpi.f) ? kpi.f : null, out = { months: [], F: {} }, n = 0;
    if (f) Object.keys(f).forEach(function (k) { var R9 = G.PORTAL.filters, l = R9 && R9.rule(f[k]) ? f[k] : list(f[k]); if ((Array.isArray(l) && !l.length) || !NAME.test(k)) return; n++; if (k === "month" && Array.isArray(l)) out.months = l; else out.F[k] = l; });
    if (n && alone) return fOf(out);
    var got = null; try { got = lens && typeof lens.get === "function" ? lens.get() : null; } catch (e) { got = null; }
    if (n && got) {      // one that does not stand apart: the view it stands under, its own filters in its place where both name a column (step FL1b)
      if (!out.months.length && !out.F.month) { out.months = got.months || []; if (got.F && got.F.month) out.F.month = got.F.month; }
      Object.keys(got.F || {}).forEach(function (k) { if (k !== "month" && !out.F[k]) out.F[k] = got.F[k]; });
    }
    return fOf(n ? out : got);
  }
  // whether a chart far from its page says "See the detail" on that surface (`where`: "slide" or "dash"): the row `chap` of the core
  // engine's table (Settings > Admin Control); where the core engine is not there, on
  function on(where) { var C = G.PORTAL.core; return !C || !C.tab || !C.row("chap") ? true : C.allowed("chap", C.surface(where)); }
  var R = { view: view, on: on };
  if (typeof document === "undefined") { G.PORTAL.chapters = R; return; }

  // ---- the going
  var at = null;                                                       // the chapter open now: { from, to, back, was, pend, name }
  function hashOf() { return (location.hash || "").replace(/^#/, ""); }
  function board(k) { var S = G.PORTAL.saved; return S && S.board ? S.board[k] || null : null; }
  function say(s) { var T = G.PORTAL.shell && G.PORTAL.shell.say; if (T) T(s); }
  function pill() {
    shut(true); if (!at) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "chap-back"; b.id = "chap-back";
    var t = at.name ? "Back to " + at.name : "Back"; b.title = t; b.setAttribute("aria-label", t);
    b.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
    var s = document.createElement("span"); s.textContent = t; b.appendChild(s);
    b.addEventListener("click", function (e) { e.preventDefault(); back(); });
    document.body.appendChild(b);
  }
  function shut(keep) { var o = document.getElementById("chap-back"); if (o) o.remove(); if (!keep) at = null; }
  function lay() {
    if (!at || !at.pend) return; var b = board(at.from); if (!b || !b.set) return;
    try { b.set(at.pend); } catch (e) {} at.pend = null;
  }
  function go(o) {
    o = o || {}; var k = String(o.from || ""), W = G.PORTAL.farWhere ? G.PORTAL.farWhere(k) : null; if (!k || !W) return false;
    var b = board(k), here = hashOf(), T = G.PORTAL.shell && G.PORTAL.shell.title;
    at = { from: k, to: W[0].replace(/^#/, ""), back: here, was: b && b.now ? JSON.parse(JSON.stringify(b.now)) : null, pend: o.view || null, name: o.name || (T ? T(here) : "") || "" };
    var PS = G.PORTAL.shell && G.PORTAL.shell.present;
    if (!(G.PORTAL.presenting() && PS && PS.goTo && !W[1] && PS.goTo(at.to))) G.PORTAL.farGo(k);
    setTimeout(function () { lay(); if (at) pill(); }, 160);
    if (!o.view) say("Its page, as it stands");
    return true;
  }
  function back() {
    if (!at) return false; var c = at, b = board(c.from);
    if (b && b.set && c.was !== undefined) { try { b.set(c.was || { months: [], F: {} }); } catch (e) {} }
    shut();
    var PS = G.PORTAL.shell && G.PORTAL.shell.present;
    if (!(G.PORTAL.presenting() && PS && PS.goTo && PS.goTo(c.back))) location.hash = "#" + c.back;
    return true;
  }
  // the page's first filters while a chapter waits to lay its view (PORTAL.saved.first asks it before a saved view or saved filters)
  function first(k) { return at && at.pend && at.from === k ? at.pend : null; }
  window.addEventListener("hashchange", function () { if (at && hashOf() !== at.to) shut(); });
  R.go = go; R.back = back; R.first = first; R.now = function () { return at ? { from: at.from, back: at.back } : null; };
  G.PORTAL.chapters = R;
})();
