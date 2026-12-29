    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: dDrawing, dtDel, dtEnd, dtKeys, dtLay, dtPin, dtSync, dtType, handCtx, tbHere
    uses head.js: C, copy, cv, E, look, O_DASH, P, PX, r2, refresh, save, SL
    uses screen.js: say
    uses dash.js: dashSay
    uses insert.js: toolSet
    uses drawing.js: drawAll, drawOver
    uses gestures.js: focusSel
    uses typing.js: cropEnd, nodeOf, typeEnd, typeStart
    uses steps.js: act, MENU
    uses sketch.js: skArm, skDrop
    uses dashpanel.js: dAbout, dCtx, dFresh
    uses files.js: objCtx
    */
    // ---- a table on a dashboard as on a slide (plan step U3b; the owner's observation 110: "We agreed to have the same as the slide with
    // table insert with mouse drag and drop and all of its capabilities on the right panel"; observation 91, "one table (as N15e)"). The
    // bar's Table arms the dashboard's drawing (`O_DASH.api.draw`): a drag draws a table of as many rows and columns as its place holds, a
    // click three by three (PORTAL.tables.drawn, the slide's own rule). A table tile chosen on the dashboard is typed where it stands: the
    // slide's own stage is laid over the tile's body, at the tile's measure (PORTAL.canvas.tileScale), holding the tile's table as the one
    // thing of its canvas (PORTAL.tables.inPlace), so everything a slide's table does is done there (a cell chosen and typed, Tab moving on
    // and adding a row, its grips, filter buttons and fill handle), and the panel on the right is the slide's whole Table panel (cards
    // N15a to N15f). What is typed is kept with the tile (PORTAL.tables.kept, `O_DASH.api.tableKeep`): each change one step of Undo while
    // the table is in hand, the visit one step of the dashboard's Undo once it is left. Escape lets go of the cell, then of the table (the
    // tile's own cards: its title, its note, its box), then of the tile. No separate table screen.
    // Since plan step OL2 (the owner's observations 247 and 253: "from then on the slide's text and picture (styles, lists, letters,
    // crop, fit, alt text) everywhere") the same holds for a tile of words and a picture: the tile's own thing (`ob`, the canvas's text
    // or picture) is the one thing of the stage laid over the tile, so it is typed, its words dressed, its picture cropped by the
    // slide's own code, and the pane shows the slide's cards. A text stands at its own sizes (96 pixels an inch), as wide as its tile;
    // a picture at its own size, smaller where its tile is narrower. Every change kept is one step of the dashboard's ONE Undo (plan
    // step OL3: the stage keeps no line of its own while a tile's thing is in hand; the words typed in one go are one step).
    function dDrawing() { try { return O_DASH.api.drawing() || ""; } catch (e) { return ""; } }
    function dtSync() {
      var A = dAbout(), id = A && A.thing && (A.kind === "owntable" || A.kind === "text" || A.kind === "picture" || A.kind === "shape" || A.kind === "icon") ? A.id : "";
      if (!id && !A) { try { id = O_DASH.api.joinSel() || ""; } catch (e) { id = ""; } }      // a connector chosen: its line in hand (plan step OL-3)      // a tile that holds the canvas's own thing
      if (E.dt && E.dt.id !== id) dtEnd();
      if (E.hand && E.dt) dtEnd();      // the hand (observation 344): a tile chosen is not taken in hand, its drag moves the tile
      if (E.dt && E.dStepIn && E.dPick) dtEnd();      // a step being built (observation 347): no tile is taken in hand
      if (!E.dt && id && !E.hand && !(E.dStepIn && E.dPick)) dtStart(id); else if (E.dt) dtFollow();
    }
    function dtGot(id) { try { return O_DASH.api.thingOf(id); } catch (e) { return null; } }
    function dtNode(id) { try { return O_DASH.api.thingNode(id); } catch (e) { return null; } }
    // the tile's thing as the one thing of the stage: a table whole; a text as wide as its tile, growing with its words; a picture as it is
    function dtThing(got, n) {
      if (!got || !got.ob) return null;
      if (got.k === "table") return P.tables.inPlace(got.ob);
      var q = copy(got.ob); q.x = 0; q.y = 0;
      if (got.k === "text") { var r = n ? n.getBoundingClientRect() : null; q.w = r2(Math.max(0.5, (r && r.width ? r.width : 480) / C.TILE_PX)); q.h = r2(Math.max(0.25, (r && r.height ? r.height : 48) / C.TILE_PX)); }
      return q;
    }
    function dtIs(k) { return !!E.dt && E.dt.k === k; }
    function dtStart(id) {
      var got = dtGot(id), n = dtNode(id), q = dtThing(got, n); if (!q || !n) return;      // a tile not drawn (on another tab) is not in hand
      E.dt = { id: id, k: got.k, was: JSON.stringify(got.ob), sess: 0 };
      try { O_DASH.api.thingEd(id); } catch (e) {}
      cv().objs = [q]; E.line.clear(); E.sel = [q.id];
      E.tb = got.k === "table" && q.rows.every(function (r) { return r.every(function (c) { return !String(c.t || "").trim(); }); }) ? { id: q.id, r: 0, c: 0, r2: 0, c2: 0 } : null;      // a table just drawn: its first cell in use, what is typed next is its words
      SL.held = dtKeep;
      E.layer.classList.add("ed-dt"); E.layer.classList.toggle("ed-dtx", got.k !== "table"); if (E.wrap.parentNode !== E.dashN) E.dashN.appendChild(E.wrap);
      E.panelKind = ""; drawAll(); dtLay(); focusSel();
      // a form to draw by hand was asked for (plan step OL-3b): the slide's own tool, armed on this tile's stage
      if (E.dtDrawWant && got.k === "shape") { var dp = E.dtDrawWant; E.dtDrawWant = ""; E.dtDraw = dp; E.ffd = null; if (dp === "sketch") skArm(); else { toolSet("shape"); E.preset = dp; E.toolO = { p: dp }; } if (dp !== "sketch") say(dp === "freeform" ? "Click point by point inside the tile; drag at a click for a curve. Double click or Enter ends; a click on the first point closes it." : "Draw by hand inside the tile; let go to keep it."); }
      requestAnimationFrame(function () { if (E.dt && E.dt.id === id) { dtLay(); drawOver(); if (got.fresh && got.k === "text" && !E.typing) typeStart(q.id, "all"); } });
      [120, 400].forEach(function (ms) { setTimeout(function () { if (E.dt && E.dt.id === id && !E.shut) dtLay(); }, ms); });      // the pane opening beside the dashboard moves its tiles: the stage follows      // a text just placed is typed at once, its seed's words chosen (as on a slide)
    }
    // the dashboard drew itself again (a change kept, a step of its own Undo taken): the stage stands over the tile's body as it now
    // stands, and a thing the dashboard changed under the hand (its Undo) is in hand as it now is
    function dtFollow() {
      var got = dtGot(E.dt.id), n = dtNode(E.dt.id); if (!got || !n || got.k !== E.dt.k) { dtEnd(); return; }
      var now = JSON.stringify(got.ob);
      if (now !== E.dt.was && !E.t && !E.typing) { var q = dtThing(got, n); if (q) { E.dt.was = now; cv().objs = [q]; E.line.clear(); E.sel = E.sel.length ? [q.id] : []; E.tb = null; E.crop = null; drawAll(); } }
      requestAnimationFrame(function () { if (E.dt) dtLay(); });
    }
    function dtEnd() {
      var st = E.dt; if (!st) return;
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); if (E.t) save();                    // what was typed is kept before the thing is let go
      if (E.dtDraw) { E.dtDraw = ""; E.scrib = null; skDrop(); if (E.tool) toolSet(""); }      // a form half drawn by hand is let go with its tile (plan step OL-3b)
      E.dt = null; SL.held = null; E.tb = null; E.sel = []; cv().objs = []; E.line.clear(); E.panelKind = "";
      E.layer.classList.remove("ed-dt", "ed-dtx"); if (E.wrap.parentNode !== E.space) E.space.appendChild(E.wrap);
      try { O_DASH.api.thingEd(""); } catch (e) {}
      drawAll();
    }
    // what is kept 400 ms after a change (the slide's own `save`): the thing, as the tile keeps it; the words typed in one go are one
    // step of the dashboard's Undo (`sess`), every other change a step of its own
    function dtKeep(out) {
      var st = E.dt, t = st && (out && out.objs || []).filter(function (q) { return q.k === (st.k === "join" ? "shape" : st.k); })[0]; if (!t) return;
      if (E.typing) { if (E.typing !== st.ty) { st.ty = E.typing; st.sess++; } } else st.ty = null;
      try { O_DASH.api.thingKeep(st.id, t, { sess: E.typing ? "t" + st.sess : "" }); } catch (e) {}
      var got = dtGot(st.id); if (got) st.was = JSON.stringify(got.ob);
    }
    // the one thing stays where its tile stands: a move by hand gives it back its corner, a thing pasted or the thing removed is not
    // kept (the tile is removed with Delete in the panel's head, as any tile); a text stays as wide as its tile
    function dtPin() {
      if (!E.dt) return; var c = cv(), k = E.dt.k === "pic" ? "pic" : E.dt.k, t = (c.objs || []).filter(function (q) { return q.k === (k === "join" ? "shape" : k); })[0];
      if (!t) { var got = dtGot(E.dt.id); t = dtThing(got, dtNode(E.dt.id)); }
      if (t && k === "join") { var g9 = dtGot(E.dt.id), o9 = g9 && g9.ob; if (o9) ["w", "h", "fh", "fv", "way", "bend"].forEach(function (n) { if (o9[n] === undefined) delete t[n]; else t[n] = o9[n]; }); delete t.j1; delete t.j2; }      // its ends are its two tiles: where it lies is the rule's, never a hand's
      c.objs = t ? [t] : []; if (t) { t.x = 0; t.y = 0; if (k === "join" || !(t.k === "shape" || t.k === "icon")) delete t.rot; if (k === "text" && E.dt.w) t.w = E.dt.w; }      // a shape or an icon keeps its turn inside its tile (plan step OL-3b)
      E.sel = E.sel.filter(function (id) { return t && id === t.id; });
    }
    // the stage over the tile's body: at its place in the dashboard (it scrolls with it), as large as the thing, at the tile's measure
    function dtLay() {
      if (!E.dt || !E.wrap || !E.dashN) return;
      var n = dtNode(E.dt.id), q = (cv().objs || [])[0]; if (!n || !q) return;
      var r = n.getBoundingClientRect(), d = E.dashN.getBoundingClientRect(), k = E.dt.k, boxed = k === "pic" || k === "shape" || k === "icon", ppi0 = k === "join" ? 96 : 0, ppi = k === "table" ? C.tileScale(r.width, q) : ppi0 ? ppi0 : boxed ? Math.max(8, Math.min(C.TILE_PX, r.width / Math.max(0.1, q.w))) : C.TILE_PX;
      if (k === "text" && !E.typing) {                                // as wide as its tile, as high as its words (typed, it grows by the slide's own rule)
        var w = r2(Math.max(0.5, r.width / ppi)), nd = nodeOf(q.id), need = nd && nd.scrollHeight ? r2(Math.max(0.2, nd.scrollHeight / PX)) : q.h; E.dt.w = w;
        if (Math.abs(q.w - w) > 0.011 || Math.abs(q.h - need) > 0.011) { q.w = w; q.h = need; drawAll(); nd = nodeOf(q.id); if (nd && nd.scrollHeight && Math.abs(nd.scrollHeight / PX - q.h) > 0.011) { q.h = r2(Math.max(0.2, nd.scrollHeight / PX)); drawAll(); } }
      }
      E.ppi = ppi; E.wrap.classList.remove("anim"); E.host.classList.remove("anim");
      E.wrap.style.left = r.left - d.left + E.dashN.scrollLeft + (boxed ? Math.max(0, (r.width - q.w * ppi) / 2) : 0) + "px"; E.wrap.style.top = r.top - d.top + E.dashN.scrollTop + "px";
      E.wrap.style.width = q.w * ppi + "px"; E.wrap.style.height = Math.max(q.h * ppi, k === "table" ? r.height : 0) + "px";
      E.host.style.transform = "scale(" + ppi / PX + ")";
      // the stage is as large as the thing in hand, never cut at a slide's size (observation 346: a large picture was "half-chopped" while
      // edited, whole after Done): a tile's thing is as large as its tile says, the slide's page round it only where it is larger
      var S0 = C.size(look()), sw = Math.max(S0.w, (q.x || 0) + q.w), sh = Math.max(S0.h, (q.y || 0) + q.h);
      E.host.style.width = sw * PX + "px"; E.host.style.height = sh * PX + "px";
      drawOver();
    }
    // the pane's values while a tile's thing is in hand: the thing's own are the slide's (`objCtx`), the tile's own (where it stands,
    // how large, its steps, its note) the dashboard's (`dCtx`); one pane, each value asked of whoever keeps it
    function handCtx() {
      var a = objCtx(), b = dCtx(), mine = function (k) { return /^(d|ds|at)\./.test(String(k)); }, c = Object.assign({}, a);
      ["get", "set", "changed", "back"].forEach(function (m) { c[m] = function (k) { var w = mine(k) ? b : a; return typeof w[m] === "function" ? w[m].apply(w, arguments) : undefined; }; });
      return c;
    }
    // the tile's own cards (its title, its note, its box) lead back to its cells: the table chosen, its first cell in use
    function dtType() {
      var q = E.dt && (cv().objs || [])[0]; if (!q) return;
      E.sel = [q.id]; E.tb = { id: q.id, r: 0, c: 0, r2: 0, c2: 0 }; E.panelKind = ""; refresh(); focusSel();
    }
    // the keys while the table is in hand (a cell, the table chosen, words typed): the slide's own, from the stage (never from the panel,
    // the top line, the strip, the bar, a menu or the list); Delete with the whole table chosen removes the tile
    function dtKeys(e) {
      if (!E.dt || !(E.sel.length || E.typing || E.crop)) return false;
      var t = e.target; if (t && t.closest && t.closest(".ed-pane,.ed-top,.ed-strip,.ed-bar,.ed-menu,.ed-dtab")) return false;
      if (t && t !== E.layer && t !== document.body && t !== document.documentElement && !(E.wrap.contains(t) || E.layer === t)) return false;
      if ((e.key === "Delete" || e.key === "Backspace") && !E.tb && !E.typing && !(e.ctrlKey || e.metaKey)) { e.preventDefault(); dtDel(); return "done"; }
      // Escape with a text or a picture in hand (not typed, not cropped, no look in hand, no menu): its tile is let go of
      if (e.key === "Escape" && E.dt.k !== "table" && !E.typing && !E.crop && !E.brush && !MENU) { e.preventDefault(); dtEnd(); try { O_DASH.api.choose(""); } catch (x) {} return "done"; }
      if (/^Arrow/.test(e.key) && !E.typing && !E.crop && !E.tb && !(e.ctrlKey || e.metaKey)) return false;      // the tile moves, as every other does (point B14)
      return true;
    }
    // the Table panel on a dashboard is the one card table's row of a table, read for a dashboard (`paneSecs`, editor/pane.js): no second
    // filter of cards here and no place handed to the table's rule any more (step AF-E1; `dtSecs`, `tbPlace` and PORTAL.tables' `OWN`,
    // `TILE` and `cards` are deleted from the codebase)
    // Duplicate and Delete of the table in hand (`tbHere`): on a dashboard the tile's own (its copy beside it, chosen and in hand; the tile removed),
    // one step of the dashboard's Undo; on a slide the slide's
    function tbHere(k) {
      if (!E.dt) { act(k); return; }
      if (k === "remove") { dtDel(); return; }
      if (k === "dup") { dtEnd(); var got = ""; try { got = O_DASH.api.dup(); } catch (e) {} dFresh(); if (got) dashSay(true); else dashSay(false, "This dashboard cannot take another tile here."); }
    }
    // Delete with the whole table chosen removes the tile, as the panel's Delete does
    function dtDel() { try { O_DASH.api.del(); } catch (e) {} dFresh(); }
