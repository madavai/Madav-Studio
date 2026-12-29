    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: dashAct, dashArm, dashCtx, dashDrawn, dashDraws, dashGive, dashJoinArm, dashMates, dashMove, dashPlace, dashSaid, dashSay, dashTake,
      dashWhere, handMade, paintDash
    uses head.js: cv, E, finish, HANDT (set), O_DASH, P, save, T
    uses screen.js: say
    uses insert.js: dashAdd1, newF, seedThing
    uses drawing.js: chartWin
    uses typing.js: brushTile, typeStart
    uses steps.js: MENU, menuShut
    uses chartpart.js: cpPress
    uses dashpanel.js: dFresh, dRows
    uses dashmany.js: dmAct, dMany, dmFrameOn
    uses pastein.js: clipOut
    */
    // ---- a dashboard on the screen (plan step U1; the owner's observations 90 to 92: "Pencil opens the editing screen", "Its own tabs,
    // like a slide strip", "Home and the trail only"). The slide's screen opened on a whole dashboard (`mode: "dash"`), its slides' store
    // stood in for by the dashboard (`dashSL`; since plan step U3b it also holds a table tile's table typed in place, dashtable.js): since plan step DT1 (observation 233) no strip: the
    // dashboard's tabs stand beside its title on the stage and do there what the strip did; the stage is the dashboard itself, live, at its own width (its own host,
    // lent as a page's is and given back when the screen shuts); the top line's Undo and Redo are the dashboard's own line of steps;
    // Done and Back return to the dashboard as it reads; "Your documents" on the trail leads home. What is decided (which tabs, in which
    // order, what an operation gives) is the rule of values PORTAL.tabs (views/lib/widgets/tabs.js).
    // The insert bar is plan step U2's, the panel, Copy the look and the list of everything plan step U3's (dashpanel.js).
    function dashCtx() { try { return O_DASH.api.ctx(); } catch (e) { return { kind: "dash", key: "", title: "", can: false, items: [] }; } }
    function dashTake() {
      var h = O_DASH.host; if (!h || E.dh) return;
      E.dh = { host: h, parent: h.parentNode, next: h.nextSibling, hidden: h.hidden };
      E.dashN.appendChild(h); h.hidden = false;
      if (P.shell.refreshEdit) P.shell.refreshEdit();                 // the bar is painted for the screen
      E.dashGo = function () { if (!E.shut && (location.hash || "").replace(/^#/, "") !== O_DASH.at) finish(true); };      // the screen is a state over the address: another address shuts it
      window.addEventListener("hashchange", E.dashGo); dmFrameOn();
      // the one Add a chart lent to the dashboard (plan step U5): its plus and a tile's "Figures from…" open it, never the engine's own window;
      // a tile that asked for the screen is chosen (its panel), or the window opened in its place
      try { if (O_DASH.api.asks) O_DASH.api.asks({ act: function (n) { if (!E.shut) dashAct(n); }, chart: function (into) { if (!E.shut) chartWin(into || null); }, take: function (id) { return !E.shut && brushTile(id); }, part: function (id, e, choose) { return !E.shut && !E.brush && !E.stepIn && !E.trigIn && cpPress(id, e, choose); }, type: function (id) { if (E.shut || !E.dt || E.dt.id !== id || E.dt.k !== "text") return; var q = (cv().objs || [])[0]; if (q && !(E.typing && E.typing.id === q.id)) typeStart(q.id, "end"); } }); } catch (e) {}
      var then = O_DASH.then; O_DASH.then = null;
      if (then) setTimeout(function () { if (E.shut) return; try { if (then.choose) O_DASH.api.choose(then.choose); else if (then.chart != null) chartWin(then.chart || null); } catch (e) {} }, 320);
    }
    // the hand on the screen (step R-Behind, F535): what a person holds is let go when they let go, a button of the mouse or a finger lifted, never because something says so for them. The app's
    // one drag sends a `pointercancel` of its own as it begins, so that whatever waited on the press lets go (templates/reorder.js): it names no pointer and lifts nothing. A browser takes a
    // pointer over and cancels it while the hand holds on: to scroll by a finger, which its touch tells of to the end (heard on the very thing touched: it may have left the page by then), or to
    // drag a link or chosen words, which ends with `dragend`. A lift the page is never told of (the button let go in another window) is known by the next move with no button held, once
    // nothing of the app follows that pointer: the browser took it, or the app's one drag had it and has ended
    function handMade(win, dragging) {
      var D = {}, fingers = 0, K = ["pointerdown", "pointerup", "pointercancel", "pointermove", "dragend", "touchstart"];
      function each(fn) { Object.keys(D).forEach(function (id) { fn(D[id], id); }); }
      function touched(e) { fingers = e.touches.length; if (!e.targetTouches.length) ["touchend", "touchcancel"].forEach(function (k) { e.currentTarget.removeEventListener(k, touched); }); }
      function hear(e) {
        var k = e.type, q = D[e.pointerId];
        if (k === "pointerdown") { if (e.button > 0) return; if (e.isPrimary !== false) each(function (x, id) { if (x.by === e.pointerType) delete D[id]; }); D[e.pointerId] = { by: e.pointerType }; }
        else if (k === "pointerup") delete D[e.pointerId];
        else if (k === "pointercancel") { if (e.pointerId === undefined) each(function (x) { x.ours = true; }); else if (q && q.by === "touch") delete D[e.pointerId]; else if (q) q.taken = true; }
        else if (k === "pointermove") { if (q && !e.buttons && (q.taken || (q.ours && !dragging()))) delete D[e.pointerId]; }
        else if (k === "dragend") each(function (x, id) { if (x.taken) delete D[id]; });
        else { fingers = e.touches.length; var at = e.composedPath()[0]; ["touchend", "touchcancel"].forEach(function (t) { at.addEventListener(t, touched); }); }
      }
      K.forEach(function (k) { win.addEventListener(k, hear, { capture: true, passive: true }); });
      return { held: function () { return fingers > 0 || Object.keys(D).length > 0; }, off: function () { K.forEach(function (k) { win.removeEventListener(k, hear, true); }); } };
    }
    // the dashboard drawn anew while it is edited (step R-Behind, F535; decision 10246): its source was kept with other figures, here, by a watched folder or by a formula, and its view
    // (views/sheet.js) hands its drawing here. It is done once no hand holds anything of the dashboard (words typed, a field, a drag, a menu), and what waits is done as
    // the screen shuts. Other figures mean another engine: the screen lets go of the one it held, or that one would draw the old figures over the new and keep its old tiles, and the new one
    // takes over what the person has done (`over`, `took`, widgets/hand.js)
    function dashDraws(fn) { if (E.shut) return false; E.figs = fn; dashDrawn(); return true; }
    function dashHeld() {
      var a = O_DASH.api; return !!(E.typing || E.crop || (E.grip && E.grip.held()) || (E.inHand && E.inHand()) || (P.menu && P.menu.any()) || (P.inplace && P.inplace.wait(E.layer)) || (a.holds && a.holds()));
    }
    function dashDrawn(now) {
      clearTimeout(E.figT); var fn = E.figs, was = O_DASH.api; if (!fn) return;
      if (!now && dashHeld()) { if (was.stays) was.stays(true); E.figT = setTimeout(dashDrawn, 300); return; }
      E.figs = null; if (now && (location.hash || "").replace(/^#/, "") !== O_DASH.at) { if (was.stays) was.stays(false); return; }      // another page shows: it is drawn when it opens
      if (E.t) save(); var top = E.dashN.scrollTop, back = function () { if (E.dashN) E.dashN.scrollTop = top; }; fn();
      var api = O_DASH.now ? O_DASH.now() : null; if (api && api !== was && api.took && was.over) { O_DASH.api = api; api.took(was.over()); }
      if (now) return; E.chMemo = E.bkMemo = null; dFresh(); back(); requestAnimationFrame(back);
    }
    function dashGive() {
      var st = E.dh; if (!st) return; E.dh = null;
      window.removeEventListener("hashchange", E.dashGo);
      try { O_DASH.api.listen(null); if (O_DASH.api.asks) O_DASH.api.asks(null); } catch (e) {}
      if (st.parent) st.parent.insertBefore(st.host, st.next && st.next.parentNode === st.parent ? st.next : null);
      st.host.hidden = st.hidden;
      st.host.dispatchEvent(new CustomEvent("pz-measure"));
      setTimeout(function () { if (P.shell.refreshEdit) P.shell.refreshEdit(); }, 0);
    }
    function dashSay(ok, why) { var t = ""; try { t = O_DASH.api.said(); } catch (e) {} if (ok) { if (t) say(t); } else { var r = ""; try { r = O_DASH.api.room ? O_DASH.api.room() : ""; } catch (e) {} if (r) say(T(r)); else if (why) say(why); } }      // a full tab says why (step NF5)
    // the insert bar on a dashboard (plan step U2): a chip or a seed adds a tile of the dashboard's own, a chart
    // chosen in Add a chart is placed; each lands on the tab shown, after its tiles, one step of the dashboard's own Undo; what the engine
    // says (a dashboard that is full) is said
    function dashWhere() { var c = dashCtx(), on = c.items.filter(function (it) { return it.on; })[0]; return on && on.tab ? on.name : ""; }
    function dashSaid() { var w = dashWhere(); return w ? T("Added on the tab") + " “" + w + "”." : T("Added on this dashboard."); }
    // a seed of Text on a dashboard adds its tile at once, chosen and typed, in the first free place of the tab shown (plan step U15f,
    // observation 136); a drag of the chip places it where it is dropped. The tile holds the canvas's own text, made by the slide's own
    // seed maker (`seedThing`, plan step OL2): a heading, a list, steps, a statement, a figure in words and a link are seeds of the one text
    function dashArm(seed) {
      if (MENU) menuShut();
      dashAdd1("text", seedThing(seed));
    }
    function dashPlace(spec, into) {      // `into`: a tile whose figures are chosen anew (plan step U5): its place, size and tab stay
      var id = false; try { id = O_DASH.api.place ? O_DASH.api.place(spec, into ? T("Its figures come from there now; its place and size stay.") : dashSaid(), into || "") : false; } catch (e) { id = false; }
      dashSay(!!id, "This dashboard cannot take it here.");
    }
    // plan step DT1 (the owner's observation 233: "Remove the side tab option"): no column of tabs on a dashboard's editing screen; the tabs
    // stand beside the dashboard's title on the stage, where they are shown, added, named, ordered and removed (views/lib/widgets/kpi.js)
    function paintDash() {
      E.layer.classList.remove("deck"); E.strip.hidden = true; E.canv.hidden = true;
      E.stripL.textContent = ""; E.stripF.textContent = ""; E.canv.textContent = ""; E.stripSig = ""; if (E.stripC) E.stripC.hidden = true;
    }
    // ---- the slide's actions on a dashboard's tile (step AF-E2, audit AU2 F3; the owner's observation 326, "Accept the mock's proposals"):
    // the keys and `act` of a slide reach the tile chosen: copied, cut, pasted (after the tab's tiles, on this dashboard or another),
    // duplicated, removed, put earlier or later in its tab's order (the order of "Everything on this dashboard", top first, as a slide's
    // front is its top); a tile stands by itself in the grid, so it is not grouped (size and position kept by nature). -> true: handled
    function dashAct(n) {
      var api = O_DASH.api, id = ""; try { id = api.sel(); } catch (e) { id = ""; }
      var many = dMany(); if (many) { if (dmAct(n)) return true; id = many.ids[0]; }      // several chosen: copied, cut, duplicated and removed together (step PC1b)
      if (n === "paste") {
        var c = E.clip && E.clip.dash; if (!c) { if (E.clip && E.clip.objs && E.clip.objs.length) say("Things of a slide are pasted on a slide; a dashboard takes tiles."); return true; }
        var got = ""; try { got = api.paste(c); } catch (e) { got = ""; } dFresh(); dashSay(!!got, "This dashboard cannot take it here."); return true;
      }
      if (!/^(copy|cut|dup|remove|group|ungroup|front|back|fwd|bwd)$/.test(n)) return false;
      if (!id) return true;
      if (n === "copy" || n === "cut") {
        var cl = null; try { cl = api.clip(); } catch (e) { cl = null; }
        if (!cl) { say("This tile is not copied: it stands as its page draws it."); return true; }
        E.clip = { which: "", objs: [], dash: cl, n: 0 }; E.clipAt = Date.now(); clipOut(E.clip); HANDT = { clip: E.clip, at: E.clipAt };
        if (n === "copy") { say(cl.n > 1 ? cl.n + " tiles are copied." : "Copied: " + cl.name); return true; }
        n = "remove";
      }
      if (n === "remove") { try { api.del(); } catch (e) {} dFresh(); dashSay(true); return true; }
      if (n === "dup") { var d = ""; try { d = api.dup(); } catch (e) { d = ""; } dFresh(); dashSay(!!d, "This dashboard cannot take another tile here."); return true; }
      if (n === "group" || n === "ungroup") { say("A tile stands by itself in the grid: tiles are not grouped."); return true; }
      var mates = dashMates(id), k = mates.indexOf(id);
      dashMove(id, n === "front" ? 0 : n === "back" ? mates.length - 1 : n === "fwd" ? k - 1 : k + 1); return true;
    }
    // the tiles of the tab a tile stands on, in the list's order (PORTAL.cards.rows), and a tile put at a place among them: one step of Undo
    function dashMates(id) { var R = dRows(), me = R.filter(function (r) { return r.id === id; })[0]; return me ? R.filter(function (r) { return r.tab === me.tab; }).map(function (r) { return r.id; }) : []; }
    function dashMove(id, pos) {
      var R = dRows(), mates = dashMates(id), k = mates.indexOf(id); pos = Math.max(0, Math.min(mates.length - 1, pos)); if (k < 0 || pos === k) return;
      var to = -1; R.forEach(function (r, i) { if (r.id === mates[pos]) to = i; });
      var ok = false; try { ok = O_DASH.api.move(id, to); } catch (e) { ok = false; } dFresh(); E.laySig = ""; if (ok) dashSay(true);
    }
    // ---- a connector between two tiles (plan step OL-3; the owner's observation 253: "connectors join one tile to another and follow them")
    // A line of the Shapes window (or of the Shape chip's gallery) arms it: the next two tiles clicked are joined, the first then the
    // second; the line is laid by the canvas's rule and follows the tiles. Chosen, it is in hand as a slide's line: the Line cards
    function dashJoinArm(p) {
      var ok = false; try { ok = !!O_DASH.api.joinArm(p, newF(p)); } catch (e) { ok = false; }      // with the look a new line has on a slide
      if (ok) say("A line on a dashboard joins two tiles: click the first tile, then the one it leads to.", { ms: 9000 });
      return ok;
    }
