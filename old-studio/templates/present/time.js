  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: tmButton, tmEnd, tmKey, tmSlide
  uses deck.js: el, icon, special
  uses mode.js: on, pzSay
  uses show.js: pzCard, pzShut, slHost
  uses see.js: seeSlide
  */
  // ---- one handle of time and the presenter's remote (group FR-B: plan rows F3 and LO2's remote; Y4 its seed). While presenting, the
  // bar's Time button (and T) opens the handle: the months of what shows, a handle along them, Play (about a second a month, the owner's
  // observation 158), a month back and forward, a list to jump to a month, "Up to" (the months from the first to the one chosen: the
  // bars grow, a ranking races) or "Only" (that month alone), and "All months". The handle is ONE for the whole deck or dashboard: it is
  // kept by its month across slides, and the page that shows lends its months and a way to put them on its own month filter
  // (`_cvTime`: a slide's views, views/lib/slide.js; a dashboard's filter state, PORTAL.kpiHost.timeLend), so every chart, block and
  // figure on it that reads months follows. The remote: K pauses and goes on (the handle's play, every chart that plays through time,
  // the slide's motion held where it stands: `_cvHold`), R replays (the slide's motion from its start: `_cvReplay`; the handle from its
  // first month when it was moved; the charts that played), comma and full stop a month back and forward, J the list of months, T the
  // bar. The rules are PORTAL.timePlay's (templates/timeplay.js); the core engine's rows `mh` (the handle) and `remote` (its keys and
  // Pause and Replay) say where each is offered, on slides or dashboards by what shows. Leaving the show gives every filter back.
  var tmB = null, tmBar = null, TM = { m: null, w: "upto", on: false, t: null, held: false, hosts: [] };
  function tmRule() { return PORTAL.timePlay || null; }
  // each part asks its own row of the core engine's table for the surface that shows (a presented dashboard says so: `_cvDash`)
  function tmWhere(h0) { return h0 && h0._cvDash ? "dashboards" : "slides"; }
  function mhCan(h0) { var C = PORTAL.core; return !C || !C.allowed || C.allowed("mh", tmWhere(h0)); }
  function rmCan(h0) { var C = PORTAL.core; return !C || !C.allowed || C.allowed("remote", tmWhere(h0)); }
  function tmNow() { var h0 = slHost(); try { return h0 && h0._cvTime && tmRule() && mhCan(h0) ? h0._cvTime() : null; } catch (e) { return null; } }
  function rmOn() { var h0 = slHost(); return !!h0 && !!tmRule() && rmCan(h0); }
  function tmMonths() { var t = tmNow(); return t ? tmRule().months(t.months()) : []; }
  function tmSt(M) { return { i: TM.m ? tmRule().place(M, TM.m) : null, on: TM.on }; }
  // the handle's months put on the page that shows (once for each month and way: a slide drawn again only when it changed)
  function tmApply() {
    var h0 = slHost(), t = tmNow(); if (!h0 || !t) return;
    var M = tmRule().months(t.months()), i = TM.m ? tmRule().place(M, TM.m) : null, sig = i == null ? "" : M[i] + "|" + TM.w;
    if ((h0._tmSig || "") === sig) return; h0._tmSig = sig;
    if (TM.hosts.indexOf(h0) < 0) TM.hosts.push(h0);
    t.put(i == null ? null : tmRule().frame(M, i, TM.w));
  }
  function tmArm() { clearTimeout(TM.t); TM.t = null; if (!TM.on) return; TM.t = setTimeout(function () { TM.t = null; if (!on) return; tmAct("tick"); }, tmRule().S0 * 1000); }
  function tmAct(a, v) {
    var M = tmMonths(); if (!tmRule() || M.length < 2) return false;
    var s = tmRule().next(tmSt(M), a, M.length, v); TM.on = s.on; TM.m = s.i == null ? null : M[s.i]; if (TM.on) TM.held = false;
    tmApply(); tmArm(); tmPaint(); return true;
  }
  // the remote's Pause and go on: everything that moves on the screen at once
  function rmHold() {
    var h0 = slHost(), TP = tmRule(); if (!h0 || !TP) return;
    if (!TM.held) {
      TM.held = { hand: TM.on }; TM.on = false; tmArm(); TP.all("pause"); try { if (h0._cvHold) h0._cvHold(true); } catch (e) {}
      pzSay("Paused. K goes on.");
    } else {
      var w = TM.held; TM.held = false; TP.all("resume"); try { if (h0._cvHold) h0._cvHold(false); } catch (e) {}
      if (w.hand) { TM.on = true; tmArm(); }
      pzSay("Going on.");
    }
    tmPaint();
  }
  // the remote's Replay: the slide's motion from its start, the charts that played, the handle from its first month when it was moved
  function rmReplay() {
    var h0 = slHost(), TP = tmRule(), n = 0; if (!h0 || !TP) return;
    if (TM.held) { TM.held = false; try { if (h0._cvHold) h0._cvHold(false); } catch (e) {} }
    try { if (h0._cvReplay && h0._cvReplay()) n++; } catch (e) {}
    n += TP.all("replay");
    if (TM.m && tmAct("replay")) n++;
    pzSay(n ? "Played again from the start." : "Nothing to play again here."); tmPaint();
  }
  // the handle's bar: built once (PORTAL.timeBar, templates/timebar.js: the show's and a downloaded file's one bar), painted for the page that shows
  function tmBuild() {
    tmBar = PORTAL.timeBar.make({ act: tmAct, way: function (w) { TM.w = w; tmApply(); tmPaint(); }, hold: rmHold, again: rmReplay, esc: function () { tmShow(false); if (tmB) tmB.focus(); } });
  }
  function tmUp() { return !!(tmBar && tmBar.isConnected); }
  function tmShow(open) {
    if (!open) pzShut("pz-timebar");
    else if (!tmUp()) { if (!tmBar) tmBuild(); tmBar.hidden = false; tmPaint(); pzCard(tmB, "pz-timebar", "", null, { box: tmBar, label: "Time", stay: true, focus: "none" }); }
    tmPaint();
  }
  function tmPaint() {
    var M = on && !special ? tmMonths() : [], hand = M.length > 1, rm = on && !special && rmOn(), any = hand || rm;
    if (tmB) { tmB.hidden = !any; }
    if (!tmBar) return; if (!any) { pzShut("pz-timebar"); return; }
    PORTAL.timeBar.paint(tmBar, { M: M, st: hand ? tmSt(M) : { i: null, on: false }, on: TM.on, w: TM.w, held: TM.held, hand: hand, rm: rm });
  }
  // the page that shows changed (mode.js `paint`): the handle is put on it, a pause let go there
  var tmWasHost = null;
  function tmSlide() {
    var h0 = slHost();
    if (tmWasHost && tmWasHost !== h0 && TM.held) { try { if (tmWasHost._cvHold) tmWasHost._cvHold(false); } catch (e) {} TM.held = false; }
    tmWasHost = h0; if (TM.m || (h0 && h0._tmSig)) tmApply(); tmPaint(); if (typeof seeSlide === "function") seeSlide();
  }
  // a key of the remote (shapes.js asks first): true when it took it
  function tmKey(e) {
    var TP = tmRule(), a = TP ? TP.keyOf(e.key) : ""; if (!a || special) return false;
    var hand = tmMonths().length > 1, rm = rmOn();
    if (a === "bar") { if (!hand && !rm) return false; tmShow(!tmUp()); return true; }
    if (!rm) return false;
    if (a === "play") { rmHold(); return true; }
    if (a === "replay") { rmReplay(); return true; }
    if (!hand) return false;
    if (a === "back" || a === "fwd") { tmAct(a); return true; }
    if (a === "jump") { tmShow(true); if (tmBar && tmBar._x.jump) tmBar._x.jump.focus(); return true; }
    return false;
  }
  // the show ended: every page given its filters back, nothing kept
  function tmEnd() {
    clearTimeout(TM.t); TM.t = null;
    TM.hosts.forEach(function (h0) { try { var t = h0._cvTime ? h0._cvTime() : null; h0._tmSig = ""; if (t) t.put(null); } catch (e) {} try { if (h0._cvHold) h0._cvHold(false); } catch (e) {} });
    TM = { m: null, w: "upto", on: false, t: null, held: false, hosts: [] }; tmWasHost = null;
    pzShut("pz-timebar"); tmBar = tmB = null;
  }
  function tmButton() {
    tmB = el("button", { type: "button", class: "ib", id: "pz-time", title: "Time: one handle for the months, pause and replay (T)", "aria-label": "Time", "aria-expanded": "false", hidden: "" }, [icon(["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M12 7v5l3 2"])]);
    tmB.addEventListener("click", function (e) { e.stopPropagation(); tmShow(!tmUp()); });
    return tmB;
  }
