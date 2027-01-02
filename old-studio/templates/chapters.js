// Chapters (plan step Y12; the owner's observation 95, idea N): a chart that stands far from its page (a live chart on a slide, a tile
// of another page's figures on a dashboard) says "See the detail"; a click opens its page at exactly the view the chart shows (its own
// filters, else the filters and clicks of the view it stands in), and "Back" returns to where it was read, the page's filters as they
// were. One code for a slide and a dashboard (observation 274): PORTAL.farNode asks the one rule PORTAL.chead.parts, which asks the row
// `chap` of the core engine's table (Settings > Admin Control); off, the chart is as before.
//
// The pure rules, view(kpi, lens, alone) and on(where), stand in packages/ground-links/src/chapters-view-chart-shows.ts and come with
// chapters-view-shown-linked.js, right before this in the same script: this file makes them and hands in what they ask of the page.
// The going (the one impure part): go({ from, view, back, name }) opens the page (PORTAL.farGo), lays the view on it through its own
// filter rule (PORTAL.saved.board[from].set; a page not drawn yet takes it as it first draws, `first`), and shows the Back pill;
// back() lays the page's filters as they were and returns. Nothing is kept: a chapter lasts as long as the visit to its page.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var V = G.PORTAL.cutChaptersViewShownLinked.chartViews({
    fOf: function () { var SV = G.PORTAL.sviews; return SV && SV.fOf; }, rule: function (v) { var R9 = G.PORTAL.filters; return R9 && R9.rule(v); },
    core: function () { var C = G.PORTAL.core; return C && C.tab ? { row: C.row, allowed: C.allowed, surface: C.surface } : null; } });
  var R = { view: V.view, on: V.on };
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
