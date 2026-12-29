    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: acts, addAt, adjPlace, arm, bendFit, bends, boxQ, boxS, chipDrag, dashAdd1, dashThing, dots, dotsOff, drawnArt, endsPlace, ffEnd, ffGhost,
      ffPress, formGal, freeAt, freeMake, freeTools, galAt, gb, ghostLine, handSet, holders, iconPick, iconThemeCols, isLine, jBox, jDot, joined,
      jSite, lineL, linePut, MARGIN, meets, mergeArt, mergeCan, mergeDo, mergeGal, newF, ownSize, paintTools, pick, ptsBox, ptsCan, ptsEnd, ptsKey,
      ptsMenu, ptsOn, ptsPlace, ptsPut, ptsRuns, ptsStart, rejoinAll, resite, seedThing, shapeArt, shapeGal, shapeName, shapePick, shOwnAll, shOwnOf,
      toolSet, trail, whyNot, zoomBy
    uses head.js: barKind, BLK, bringIn, C, chipOf, chosen, colon, copy, coreOffSaid, coreRow, cv, E, edit, el, FROM_FILE, IC, icon, LATER, lockNow,
      look, MAXK, MAXW, MERGE, NS, O_DASH, objOf, OWN, P, pal, QUICK, r2, refresh, SEED, SEED_LINK, SEEDS, SHEET_ACC, snap, T, TB_COL0, TIPS, TOKN,
      TOOLS, ZOOMS
    uses screen.js: layout, litMore, say
    uses dash.js: dashArm, dashJoinArm, dashSaid, dashSay
    uses hero.js: heroLine, heroMake, heroObj
    uses drawing.js: chartWin, chSaysPress, drawOver, frameBox, objMax, placesOf, snapIn
    uses gestures.js: focusSel, hull, inch, inSlide, redrawOne
    uses typing.js: cropEnd, iconSet, picFile, typeEnd, typeStart
    uses tables.js: tbBlank, tbHome, tbRow0
    uses steps.js: MENU, menuAt, menuOpen, menuShut, nameStart
    uses appear.js: apHid
    uses motion.js: ctlCan
    uses blocks.js: blkCan, blkWin
    uses shapes.js: growLay, shapesWin, shrUsed
    uses stepgal.js: sgWin
    uses sketch.js: handTool, skArm, skDrop, skOn
    uses ends.js: ownObjs
    uses panel.js: one1, paintPanel, tokOf
    uses dashtable.js: dDrawing, dtEnd
    uses files.js: sheetCan, sheetPick, sheetTake
    */
    // ---- the insert bar's tools (step S6): Text (its seeds), Shape (its quick gallery and every shape; on the main page a place for
    // content first), Picture and Icon (one gallery of two tabs), Logo; Table on a slide (step S13a: a table stands on slides, not on a
    // theme's pages, where its chip says so). Chart comes later (a chart stands on slides). The tool in use is lit (More too while it
    // holds it)
    // Whether a chip stands on this rail at all is the core engine's one table (plan step OL0: `chipOf` reads PORTAL.inserts.bar, the
    // rail's places that are on here: built on this surface, held by this kind of page, not switched off in Settings > Admin Control);
    // what is left here is what a kind of page of a slide says of itself (a theme's page shows the Table chip and says tables stand on slides)
    function acts(k) { if (!chipOf(k)) return false;
      if (E.dash) return k !== "blk" || blkCan();      // a dashboard's rail (plan step U2); Steps since plan step U6
      if (k === "hand") return true;      // the hand acts on every page its rail holds it (observation 344)
      return !lockNow() && (k === "logo" || k === "shape" || k === "text" || k === "pic" || k === "icon" || (k === "table" && E.mode === "slide") || (k === "chart" && E.mode === "slide" && !E.dk) || (k === "steps" && E.mode === "slide" && !E.dk) || (k === "ctl" && ctlCan()) || (k === "blk" && blkCan())); }
    function whyNot(k) { var row = coreRow(k) || k; if (!chipOf(k) && P.core && P.core.can(row, barKind()) && P.core.off(row, barKind())) return coreOffSaid(row);
      if (E.dash) return LATER;
      return lockNow() ? FROM_FILE : k === "chart" && E.mode !== "slide" ? "Charts stand on slides" : k === "table" && E.mode !== "slide" ? "Tables stand on slides" : k === "steps" ? (E.mode !== "slide" ? "Steps stand on slides" : "Steps stand on slides of your own") : k === "ctl" ? "Controllers stand on slides of your own" : k === "blk" ? "Living blocks stand on slides of your own" : LATER; }
    function paintTools() {
      if (E.bar) E.bar.classList.toggle("from", lockNow());           // a slide from the theme's own file that stands locked: no tool acts on it
      (E.tools || []).forEach(function (b) {
        var k = b.getAttribute("data-tool"); if (!k) return;
        var on = acts(k), lit = E.tool === k || (k === "shape" && E.tool === "box") || !!(E.dash && dDrawing() === k) || (k === "hand" && !!E.hand);      // the hand lit while on (observation 344)      // a dashboard's Table, Text or Chart armed (plan steps U3b and D5)
        if (on) b.removeAttribute("aria-disabled"); else b.setAttribute("aria-disabled", "true");
        b.title = on ? T(E.hero && k === "shape" ? "Line: one press adds a line across the band" : TIPS[k]) : E.dash ? T(whyNot(k)) : colon(T(TOOLS.filter(function (t) { return t[0] === k; })[0][1]), T(whyNot(k)));
        b.classList.toggle("on", lit); b.setAttribute("aria-pressed", String(lit));
      });
      if (E.over) E.over.classList.toggle("draw", !!E.tool);
      if (E.moreB) litMore();
    }
    function toolSet(k) { if (k && E.typing) typeEnd(); if (E.ffd && k !== "shape") { E.ffd = null; ffGhost(null); } if (E.sk && k !== "shape") skDrop(); E.tool = k || ""; paintTools(); if (E.over && !k) { var g = E.over.querySelector(".ed-ghost"); if (g) g.remove(); } dotsOff(); }
    // a tool armed by its menu or gallery: pressed again (the same seed, the same shape), its thing stands in the first free place
    function arm(k, o, said) {
      var again = E.tool === k && JSON.stringify(o) === JSON.stringify(E.toolO || {});
      if (E.ffd) { E.ffd = null; ffGhost(null); }                    // a freeform half drawn is let go when another tool is taken (round step R15)
      if (E.sk) skDrop();
      E.toolO = o; if (k === "text") E.seed = o.seed; if (k === "shape") E.preset = o.p; if (k === "icon") E.ic = o.ic;
      if (E.dash && (k === "shape" || k === "icon")) { dashShape(k); return; }      // on a dashboard a shape or an icon is a tile in the grid, placed at once (plan step OL-3)
      if (again) { addAt(k, null); return; }
      toolSet(k); say(said);
    }
    // a chip pressed: Logo takes its tool (pressed again, a logo box stands in the first free place); Text opens its seeds, Shape its quick
    // gallery (on the main page a place for content first), Picture and Icon their gallery's tab
    // the hand (observation 344: "a hand button in the rail where, when you click on that, it should be to select that box and move/drag,
    // not edit"; a toggle, the core engine's row `hand`, the same on slides and dashboards): while on, a click only chooses and a drag
    // moves; nothing is typed in and a dashboard's tile is not taken in hand; pressed again, or Escape, editing comes back
    function handSet(on) {
      E.hand = !!on; if (E.hand) { if (E.typing) typeEnd(); if (E.crop) cropEnd(); if (E.tool) toolSet(""); menuShut(); if (E.dt) dtEnd(); }
      (E.tools || []).forEach(function (b) { if (b.getAttribute("data-tool") === "hand") { b.classList.toggle("on", E.hand); b.setAttribute("aria-pressed", String(E.hand)); } });
      if (E.host) E.host.classList.toggle("ed-handon", E.hand);
      if (E.dash) { try { O_DASH.api.still(E.hand); } catch (e) {} }      // a dashboard's tiles stand still too (observation 352)
      say(E.hand ? "Hand: a click chooses, a drag moves; nothing starts typing. Press Hand again or Escape to edit." : "Editing again.");
    }
    function pick(k, b) {
      if (!acts(k)) { say(whyNot(k)); return; }
      if (k === "hand") { handSet(!E.hand); return; }
      if (k === "shape" && E.hero) { if (MENU) menuShut(); if (E.typing) typeEnd(); if (E.crop) cropEnd(); heroLine(); return; }      // the band's Line chip: one press adds a line (observation 458)
      var from = b && !b.hidden ? b : E.moreB;
      if (MENU && MENU.from && (MENU.from === b || MENU.from === E.moreB) && MENU.kind === k) { menuShut(); return; }
      if (E.typing) typeEnd(); if (E.crop) cropEnd();
      // steps on a dashboard (plan step U6): the chip adds the dashboard's one strip of three steps, or chooses it where there is one
      // the Steps chip opens the window "Steps" (plan step SG1, "Gallery only"), on a dashboard as on a slide
      if (k === "steps") { sgWin("steps"); return; }
      // one press adds (plan step U15f, observation 136: "When I'm trying to add a table or a chart, I need to click two times"; it replaces
      // decisions 1325, 1364 and 1365): Table, Chart and a seed of Text add the thing at once, at its default size in the first free place
      // of the tab shown (the engine decides: PORTAL.places.free), chosen, its handles to size it; a drag of the chip places it where it is
      // dropped (`chipDrag`). A table of the dashboard's figures is a form of Chart
      if (E.dash && k === "table") { if (MENU) menuShut(); if (!dashAdd1("table", "")) return; try { E.dSaid = O_DASH.api.said() || ""; } catch (x) {} say("Click a cell to type in it.", sheetCan() ? { ms: 12000, act: { id: "ed-said-sheet", words: "From a spreadsheet…", fn: sheetPick } } : null); return; }      // the dashboard's own word counted as said, so the top line keeps this one (step WK1; screen.js relays a new word since DT1)
      if (E.dash && k === "chart") { if (MENU) menuShut(); dashAdd1("chart", ""); return; }      // Add a chart opens at once; the chart chosen there takes the place
      if (k === "logo") { if (E.tool === "logo") { addAt("logo", null); return; } toolSet("logo"); E.toolO = {}; say("Draw the logo's box on the slide, or click where it goes."); return; }
      if (k === "table") { toolSet(""); slideAdd1("table", null); return; }      // one press adds it, three by three, in the place for content (plan step U15f)
      if (k === "blk") { if (E.tool) toolSet(""); blkWin(null); return; }      // living blocks (plan step L4): the gallery of the six, then the block's figures in the chart's own chooser
      if (k === "chart") { slideAdd1("chart", null); return; }      // a chart (step S14): what it shows is chosen in a window, then it stands in the place for content
      var room = E.room.getBoundingClientRect(), o = { kind: k, max: room.right - (E.cover || 0) - 8 };
      // a controller (plan step L1): the Controller chip opens the window "Controllers" (plan step SG1; observation 214: its menu of four
      // words deleted from the code), each controller a card shown playing
      if (k === "ctl") { sgWin("controllers"); return; }
      // Text's seeds are the rule's (PORTAL.inserts.bar); on a dashboard a seed is a tile of the dashboard's own, on the tab shown (plan step U2)
      if (k === "text") { menuAt(((chipOf("text") || {}).seeds || []).map(function (sd) { var x = SEEDS.concat([SEED_LINK]).filter(function (y) { return y[0] === sd.k; })[0] || [sd.k, sd.word, IC.para];
        return { k: "seed-" + x[0], t: x[1], ic: x[2], fn: E.dash ? function () { dashArm(sd.k); } : function () { slideAdd1("text", null, x[0]); } }; }), from, o);
        if (MENU) ((chipOf("text") || {}).seeds || []).forEach(function (sd) { var row = MENU.querySelector('[data-do="seed-' + sd.k + '"]'); if (row) chipDrag(row, "text", sd); });      // a seed dragged onto the page stands where it is dropped (plan step U15f)
        return; }      // a seed chosen adds its text at once (plan step U15f)
      if (k === "shape") { shapeGal(from, o, false); return; }
      if (k === "icon") { iconPick(null, from); return; }
      picGal();
    }
    // ---- one press adds, a drag places (plan step U15f, observation 136). On a slide: the thing at its own size in the slide's first free
    // place, or where the chip was dropped (`at`, inches on the slide); on a dashboard the engine places it (`dash().insert`: the first free
    // place of the tab shown, or where it was dropped, `pt` a point on the screen). What the press adds is chosen, its panel shows
    function slideAdd1(k, at, seed) {
      if (k === "chart") { if (E.tool) toolSet(""); E.chartAt = at || null; chartWin(); return; }
      if (k === "ctl") { if (E.tool) toolSet(""); sgWin("controllers", { at: at || null }); return; }      // the chip dragged onto the slide: the Controllers window, the controller placed where it was dropped (plan step SG1)
      if (k === "steps") { if (E.tool) toolSet(""); sgWin("steps", { at: at || null }); return; }      // the Steps chip dragged onto the slide: the Steps window, a strip placed where it was dropped (plan step SG1)
      if (k === "blk") { if (E.tool) toolSet(""); blkWin(at || null); return; }      // the Blocks chip dragged onto the slide: the gallery, the block where it was dropped (plan step L4)
      if (k === "text") { E.toolO = { seed: seed || "text" }; E.seed = seed || "text"; }
      else E.toolO = {};
      if (E.ffd) { E.ffd = null; ffGhost(null); }
      addAt(k, null, at ? { at: at } : null);
      if (k === "table" && sheetCan()) say("Click a cell to type in it.", { ms: 12000, act: { id: "ed-said-sheet", words: "From a spreadsheet…", fn: sheetPick } });
    }
    // ---- a shape or an icon on a dashboard (plan step OL-3; the owner's observations 247 and 253: "As tiles in the grid ... the same
    // Shapes window and right pane as on slides"). The thing is made as a slide makes it (`shapeBase`, `iconBase`: the same values) and
    // handed to the dashboard, which places it as a tile (`dashThing`). A line is no tile: on a dashboard it joins two tiles (a connector)
    function shapeBase(p, own) {
      var z = ownSize("shape"), base = { k: "shape", p: p, x: 0, y: 0, w: z[0], h: z[1], f: newF(p) };
      var sd1 = C.own && C.own.seed ? C.own.seed(p) : ""; if (sd1) base.t = sd1;      // a ready-made diagram: its parts numbered (plan step SH11)
      if (p === "free") { var so = shOwnOf(own); if (!so) return null; base.fp = so.fp; if (so.fq) base.fq = so.fq; }
      return base;
    }
    function iconBase() {
      var s0 = E.ic || {}, base = { k: "icon", x: 0, y: 0, w: OWN.icon[0], h: OWN.icon[1], ic: s0.name, iw: s0.weight };
      if (s0.motion === "animated") { base.motion = "animated"; if (s0.play === "hover") base.play = "hover"; } if (s0.color) base.f = { c: tokOf(s0.color) };
      return base;
    }
    function dashThing(q) { if (!q) return false; var t = copy(q); t.x = 0; t.y = 0; ["rot", "on", "j1", "j2"].forEach(function (n) { delete t[n]; }); return !!dashAdd1(t.k, t); }
    function dashShape(k) {
      toolSet("");
      if (k === "icon") return dashThing(C.obj(iconBase(), "slide"));
      var p = E.preset; if (C.LINES.indexOf(p) >= 0) return dashJoin(p);
      // a form drawn by hand on a dashboard (plan step OL-3b; the owner's observation 323: a shape is its own tile): a tile of its own
      // opens as the place to draw in (a dashed frame), the slide's own tool draws in it, and what is drawn becomes the tile's shape
      if (handTool(p)) {
        var d0 = C.obj({ k: "shape", p: "rect", x: 0, y: 0, w: 4, h: 2.5, f: { fill: "none", ln: "grey", lw: 1, ld: "dash" } }, "slide"); if (!d0) return false;
        E.dtDrawWant = p; if (!dashThing(d0)) { E.dtDrawWant = ""; return false; }
        return true;
      }
      return dashThing(C.obj(shapeBase(p, (E.toolO || {}).own), "slide"));
    }
    function dashJoin(p) { return dashJoinArm(p); }
    function dashAdd1(k, part, pt) {
      var ok = false; try { ok = O_DASH.api.insert ? O_DASH.api.insert(k, part || "", pt || null, k === "text" || k === "pic" || k === "shape" || k === "icon" ? dashSaid() : "") : false; } catch (e) { ok = false; }
      if (!ok) say(pt ? "Drop it on the dashboard." : "This dashboard cannot take it here.");
      else if (k === "text" || k === "pic" || k === "shape" || k === "icon") dashSay(true);
      return ok;
    }
    // a chip of Table, Chart or Text dragged onto the page: a small ghost of the chip follows the pointer; let go over the slide (or the
    // dashboard), the thing stands there at its own size (Text: its first seed); let go elsewhere, nothing happens. A press that does not
    // move is the chip's click (one press adds). By mouse and by touch (pointer events)
    function chipDrag(b, k, sd) {      // `sd`: a seed of Text ({ k, part }) when a row of Text's menu is dragged
      if (k !== "table" && k !== "chart" && k !== "text") return;
      b.addEventListener("dragstart", function (e) { e.preventDefault(); });
      b.addEventListener("pointerdown", function (e) {
        if (e.button !== 0 || !acts(k) || (E.dash ? false : lockNow())) return;
        if (sd) e.preventDefault();      // a row of a menu: no text chosen and no drag of the browser's own starts under the hand (it would cancel the pointer)
        var x0 = e.clientX, y0 = e.clientY, gh = null, moved = false;
        function mv(ev) {
          if (!moved && Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 8) return;
          if (!moved) { moved = true; var ic0 = b.querySelector(".ed-chip, svg"); gh = el("div", { class: "ed-chipgh", "aria-hidden": "true" }, [ic0 ? ic0.cloneNode(true) : null, el("span", { text: ((b.querySelector(".ed-tw") || b.querySelector("span") || {}).textContent || "") })]); E.layer.appendChild(gh); if (MENU) menuShut(); }
          gh.style.left = ev.clientX + 10 + "px"; gh.style.top = ev.clientY + 10 + "px";
        }
        function off() { window.removeEventListener("pointermove", mv, true); window.removeEventListener("pointerup", up, true); window.removeEventListener("pointercancel", cancel, true); if (gh) gh.remove(); }
        function cancel() { off(); }
        function up(ev) {
          off(); if (!moved) return;
          var stop = function (c) { c.stopPropagation(); c.preventDefault(); }; window.addEventListener("click", stop, true); setTimeout(function () { window.removeEventListener("click", stop, true); }, 350);      // the click that ends the drag is not also a press
          var seed = sd || ((chipOf("text") || {}).seeds || [])[0] || {};
          if (E.dash) { dashAdd1(k, k === "text" ? seedThing(seed.k || "text") : "", { x: ev.clientX, y: ev.clientY }); return; }
          var r = E.over.getBoundingClientRect(); if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) { say("Drop it on the slide."); return; }
          var at = { x: r2((ev.clientX - r.left) / E.ppi), y: r2((ev.clientY - r.top) / E.ppi) };
          slideAdd1(k, at, k === "text" ? seed.k || "text" : "");
        }
        window.addEventListener("pointermove", mv, true); window.addEventListener("pointerup", up, true); window.addEventListener("pointercancel", cancel, true);
      });
    }
    // the app's one icon picker (templates/icons.js, step S11c: observation 17), with the theme's colours first: an icon chosen arms the
    // Icon tool (drawn on the slide, or placed by a click); `change` (an icon's id): that icon takes what is chosen, as one step of Undo
    function iconThemeCols() { var P0 = pal(); return TOKN.slice(0, 7).filter(function (x) { return P0[x[0]]; }).map(function (x) { return [P0[x[0]], x[1]]; }); }
    function iconPick(change, from) {
      var I = P.icons; if (!I || !I.open) return;
      if (MENU) menuShut();
      var q = change ? objOf(change) : null, c0 = q && q.f && q.f.c ? C.ink(q.f.c, pal()) : "";
      var start = q ? { name: q.ic, motion: q.motion, play: q.play, weight: q.iw != null ? q.iw : I.W0, color: /^#[0-9A-Fa-f]{6}$/.test(c0 || "") ? c0 : "" } : null;
      I.open({ value: start, theme: iconThemeCols(), from: from || null }).then(function (s) {
        if (!s || E.shut) return;
        if (change) { iconSet(change, s); return; }
        arm("icon", { ic: s }, "Draw the icon on the slide, or click where it goes.");
      });
    }
    // a gallery of the app's own (.pl-menu) in the one menu: what it holds, by its key, inside the room the panel leaves free; a grid's
    // buttons (`data-cols`) are walked by its columns; `o`: as menuAt's, `plain` for a small card of settings (.ed-pop)
    function galAt(M, at, o) {
      M.id = "ed-menu"; M.classList.add(o.plain ? "ed-pop" : "pl-menu", "ed-menu", "ed-gal"); M.setAttribute("role", "dialog");
      // a list of words (.ed-tol) is a menu: the one menu format (house rule 8, step HT7), the chosen line with its tick
      if (M.classList.contains("ed-tol")) { PORTAL.menu.box({ box: M, role: "dialog" }); Array.prototype.forEach.call(M.children, function (c) { if (c.tagName === "BUTTON") { c.classList.add("mn-r"); c.classList.toggle("mn-on", c.classList.contains("on")); } }); }
      return menuOpen(at, o, { box: M, gap: 8, focus: "field" });
    }
    // a kind of shape drawn small, as its gallery shows it (the presentation format's own form; a line with its head)
    function shapeArt(kind) {
      var br = /Bracket|Brace/.test(kind), w = br ? (kind === "bracketPair" ? 14 : 7) : 20, h = 14, d = C.geom(kind, w, h, { a2: kind === "arrow" ? "tri" : "", lw: 1.2 }).filter(function (q) { return !br || q[2]; });
      var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", (-2 - (20 - w) / 2) + " -5 24 24"); s.setAttribute("aria-hidden", "true");
      d.forEach(function (q) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", q[0]); if (q[3] === "head") p.setAttribute("class", "hd"); s.appendChild(p); });
      return s;
    }
    // the two tools of the lines' group drawn by hand (round step R15): a freeform and a scribble, each drawn as what it makes
    function freeTools() { return [["freeform", "Freeform", "M2 18 L8 6 L13 13 C16 4 20 4 22 9"], ["scribble", "Scribble", "M2 15 C5 4 8 20 11 10 S17 2 18 12 S21 16 22 8"]].concat(skOn() ? [["sketch", "Sketch to slide", "M3 19 V11 M8 19 V6 M13 19 V13 M2 19 H15 M16 8 C18 3 22 5 21 9"]] : []); }      // the third: a sketch read by rule (plan step F17), where Admin Control has it on
    function drawnArt(d) { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); return s; }
    function gb(key, name, art, fn) { var b = el("button", { type: "button", class: "ed-gb", "data-do": key, title: T(name), "aria-label": T(name), role: "menuitem" }, [art]); b.addEventListener("click", function () { menuShut(); fn(); }); return b; }
    function line1(key, ic, t, s, fn, dim) { var b = el("button", { type: "button", role: "menuitem", "data-do": key, "aria-disabled": dim ? "true" : null }, [icon(ic), el("span", { text: t }), s ? el("small", { text: s }) : null]); b.addEventListener("click", function () { menuShut(); fn(); }); return b; }
    // ---- shapes of one's own (round step R16; the owner's observation 55: "an uploaded shape can do everything a built-in shape can"): an
    // SVG made a free form by the canvas's one rule (C.svgOf: R14's and R15's values), kept in this browser (portal.shapes-own: Back up
    // and the workspace carry it) and built in from the repository's folder assets/shapes/ (the block yo-data). "Your shapes" in the
    // Shape gallery; "Add shape…" takes an SVG (a PNG is placed as a picture: a picture is not a shape); a cross removes one's own
    function shClean(v) {
      if (!v || typeof v !== "object" || typeof v.id !== "string" || v.id.length > 48 || !/^[uy]-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v.id)) return null;
      var q = C.obj({ k: "shape", p: "free", x: 0, y: 0, w: 1, h: 1, fp: v.fp, fq: v.fq }, "slide"); if (!q || !q.fp) return null;
      var o = { id: v.id, t: (typeof v.t === "string" ? v.t.replace(/[\u0000-\u001f<>]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60) : "") || T("My shape"), fp: q.fp, r: Math.max(0.05, Math.min(20, +v.r || 1)) }; if (q.fq) o.fq = q.fq; return o;
    }
    function shMine() { try { var v = JSON.parse(localStorage.getItem("portal.shapes-own") || "{}"); return (Array.isArray(v.list) ? v.list : []).map(shClean).filter(function (x) { return x && x.id.charAt(0) === "u"; }).slice(0, 40); } catch (e) { return []; } }
    function shPut(list) { try { localStorage.setItem("portal.shapes-own", JSON.stringify({ v: 1, list: list })); return true; } catch (e) { return false; } }
    function shBuilt() {
      if (E.shBuilt) return E.shBuilt; var b = {}; try { b = JSON.parse((document.getElementById("yo-data") || {}).textContent || "{}") || {}; } catch (e) {}
      E.shBuilt = (Array.isArray(b.shapes) ? b.shapes : []).map(function (x) { var r = x && typeof x.svg === "string" ? C.svgOf({ text: x.svg, as: "shape" }) : null; return r && r.fp ? shClean({ id: x.id, t: x.t, fp: r.fp, fq: r.fq, r: r.r }) : null; }).filter(Boolean);
      return E.shBuilt;
    }
    function shOwnAll() { return shMine().concat(shBuilt()); }
    function shOwnOf(id) { return typeof id === "string" ? shOwnAll().filter(function (x) { return x.id === id; })[0] || null : null; }
    function shOwnArt(v) {
      var s = document.createElementNS(NS, "svg"), k = 20 / Math.max(v.r, 1), w = v.r >= 1 ? 20 : 20 * v.r, h = v.r >= 1 ? 20 / v.r : 20;
      s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
      C.geom("free", w, h, { fp: v.fp, fq: v.fq }).forEach(function (g) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", g[0]); p.setAttribute("transform", "translate(" + (12 - w / 2) + " " + (12 - h / 2) + ")"); p.setAttribute("fill-rule", "evenodd"); if (!g[1]) p.setAttribute("fill", "none"); s.appendChild(p); });
      return s;
    }
    function shOwnRow(kids, from, o, all) {
      var list = shOwnAll(); if (!list.length) return;
      kids.push(el("h5", { class: "ed-gh", id: "ed-gh-yours", text: "Your shapes" }));
      kids.push(el("div", { class: "ed-ggrid ed-gyours" + (all ? " ed-gwide" : ""), "data-cols": all ? "8" : "4", role: "group", "aria-label": T("Your shapes") }, list.map(function (v) {
        var b = gb("sh-own-" + v.id, v.t, shOwnArt(v), function () { arm("shape", { p: "free", own: v.id }, "Draw the shape on the slide, or click for its own size."); });
        b.setAttribute("translate", "no");
        if (v.id.charAt(0) !== "u") return b;
        var x = el("button", { type: "button", class: "ed-gx", "data-do": "sh-own-x-" + v.id, title: T("Remove from your shapes"), "aria-label": T("Remove from your shapes") }, [icon(IC.x)]);
        x.addEventListener("click", function (e) { e.stopPropagation(); shPut(shMine().filter(function (y) { return y.id !== v.id; })); say("Removed from your shapes."); shapeGal(from, o, all); });
        return el("span", { class: "ed-gown" }, [b, x]);
      })));
    }
    function shAddItem(from, o) {
      var b = el("button", { type: "button", role: "menuitem", "data-do": "shape-add", id: "ed-shape-add" }, [icon(IC.plus || IC.shape), el("span", { text: "Add shape…" })]);
      b.addEventListener("click", function () { bringIn({ from: "shape", makes: ["shape"], done: function (f) { if (f) shAdd(f).then(function (v) { if (v) shapeGal(from, o, false); }, function (e) { say(e && e.message || "This file could not be read."); }); } }); });
      return el("span", { class: "ed-gadd" }, [b]);
    }
    // a file -> a promise of the shape kept (an SVG), or of nothing (any other picture, placed as one), or an Error that says why
    function shAdd(f) {
      var why = P.pictures.why(f); if (why) return Promise.reject(new Error(T(why)));      // the one rule of every picture brought in
      var asPic = function () { menuShut(); return picFile(f, null).then(function () { say("A picture keeps its own colours: it is placed as a picture."); return null; }); };      // a drawing whose outlines cannot be taken too
      if (P.pictures.kind(f) !== "svg") return asPic();
      var list = shMine(); if (list.length >= 40) return Promise.reject(new Error(T("You keep up to 40 shapes of your own: remove one first.")));
      return f.text().then(function (text) {
        var res = C.svgOf({ text: text, as: "shape" }); if (!res.fp) return asPic();
        var v = shClean({ id: "u-" + Math.random().toString(36).slice(2, 9).replace(/[^a-z0-9]/g, "a"), t: f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "), fp: res.fp, fq: res.fq, r: res.r });
        if (!v) throw new Error(T("This drawing could not be read."));
        list.unshift(v); if (!shPut(list)) throw new Error(T("This browser has no room left to keep it."));
        say("Your shape is kept in this browser, under Your shapes."); return v;
      });
    }
    function shapePick(p) {
      if (typeof shrUsed === "function") shrUsed(p);                  // the shape is the newest of "Recent and pinned" (plan step SH2)
      if (E.dash) { E.preset = p; E.toolO = { p: p }; dashShape("shape"); return; }
      if (p === "sketch") { if (skOn()) skArm(); return; }            // sketch to slide (plan step F17)
      if (p === "freeform" || p === "scribble") {                     // round step R15: a freeform drawn click by click, a scribble drawn by hand
        if (E.sk) skDrop(); E.ffd = null; ffGhost(null); if (E.pts) ptsEnd(); toolSet("shape"); E.preset = p; E.toolO = { p: p };
        say(p === "freeform" ? "Click point by point; drag at a click for a curve. Double click or Enter ends; a click on the first point closes it." : "Draw by hand on the slide; let go to keep it.");
        return;
      }
      arm("shape", { p: p }, C.LINES.indexOf(p) >= 0 ? "Draw the line; an end on a thing's dot stays joined to it." : "Draw the shape on the slide, or click for its own size."); }
    // the Shape chip's gallery: on the main page a place for content first, the quick sixteen, then "Every shape" (the six families)
    function shapeGal(from, o, all) {
      var M = el("div"), kids = [];
      if (E.which === "main") kids.push(line1("box", IC.box, "A place for content", "Main page", function () { if (E.tool === "box") { addAt("box", null); return; } toolSet("box"); E.toolO = {}; say("Draw the place on the slide, or click where it goes."); }), el("hr"));
      if (!all) {
        kids.push(el("div", { class: "ed-ggrid", "data-cols": "4", role: "group", "aria-label": T("Shapes") }, QUICK.map(function (p) { return gb("sh-" + p, shapeName(p), shapeArt(p), function () { shapePick(p); }); })));
        shOwnRow(kids, from, o, false);
        var ev = el("button", { type: "button", role: "menuitem", "data-do": "shapes" }, [icon(IC.shape), el("span", { text: "Every shape" })]); ev.addEventListener("click", function () { menuShut(); shapesWin(); });      // every shape: the Shapes window (plan step SH1; shapes.js)
        kids.push(el("hr")); kids.push(ev); kids.push(shAddItem(from, o));
      } else {
        shOwnRow(kids, from, o, true);
        kids.push(el("h4", { class: "ed-gh0", text: "Shapes" }));
        (C.SHAPES || []).forEach(function (fam) { kids.push(el("h5", { class: "ed-gh", text: fam[0] })); kids.push(el("div", { class: "ed-ggrid ed-gwide", "data-cols": "8", role: "group", "aria-label": T(fam[0]) }, fam[1].map(function (x) { return gb("sh-" + x[0], x[1], shapeArt(x[0]), function () { shapePick(x[0]); }); }).concat(fam[1].some(function (x) { return C.LINES.indexOf(x[0]) >= 0; }) ? freeTools().map(function (x) { return gb("sh-" + x[0], x[1], drawnArt(x[2]), function () { shapePick(x[0]); }); }) : []))); });
      }
      kids.forEach(function (k) { M.appendChild(k); }); galAt(M, from, o);
    }
    // a shape's form chosen anew (round step R6b: a shape, also one read from a file, takes another form of the gallery; its adjustments
    // are the new form's own): the families of shapes that are no lines, the form in use lit
    // ---- merge shapes (round step R14, the owner's observation 52): Join, Combine, Split, Overlap only, Cut out on two or more
    // shapes chosen. The outlines are put together by the canvas's one rule (`C.outline`, `C.merge`); the result is a free form (or,
    // split, one for each piece) in the first chosen shape's look, one step of Undo; lines joined to what was merged are free.
    function mergeable(q) { return !!q && q.k === "shape" && !isLine(q) && q.of !== "theme" && !q.hide; }
    function mergeCan() { var l = chosen(); return l.length > 1 && l.every(mergeable) && !lockNow(); }
    function outlineOf(q) { return C.outline({ paths: C.geom(q.p, q.w * 72, q.h * 72, { av: q.av, fp: q.fp, fq: q.fq }).filter(function (x) { return x[1]; }).map(function (x) { return x[0]; }), scale: 72, box: q }); }
    function mergeArt(op) {
      return function () {
        var s = document.createElementNS(NS, "svg"), A = { x: 2, y: 2, w: 13, h: 13 }, B = { x: 9, y: 9, w: 13, h: 13 }, da = C.geom("rect", 13, 13)[0][0], db = C.geom("ellipse", 13, 13)[0][0];
        s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "ed-mg");
        var add = function (d, cls, x, y, o) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); p.setAttribute("class", cls); p.setAttribute("transform", "translate(" + x + " " + y + ")"); if (o) p.setAttribute("opacity", String(o)); s.appendChild(p); };
        C.merge({ op: op, things: [C.outline({ paths: [da], scale: 1, box: A, tol: 0.05 }), C.outline({ paths: [db], scale: 1, box: B, tol: 0.05 })] }).pieces.forEach(function (p, i) {
          add(C.geom("free", p.w, p.h, { fp: p.fp })[0][0], "mg-f", p.x, p.y, op === "split" ? [0.9, 0.35, 0.6][i % 3] : 0);
        });
        add(da, "mg-o", A.x, A.y); add(db, "mg-o", B.x, B.y);
        return s;
      };
    }
    function mergeDo(op) {
      if (E.typing) typeEnd(); if (E.crop) cropEnd();
      if (lockNow()) { say(FROM_FILE); return; }
      var list = chosen();
      if (list.length < 2 || !list.every(mergeable)) { say("Merge acts on two or more shapes."); return; }
      if (list.length > 30) { say("Merge takes up to 30 shapes at a time."); return; }
      var first = list[0], out = C.merge({ op: op, things: list.map(outlineOf), grid: 0.01, least: 0.05 }).pieces;
      if (!out.length) { say("Nothing is left of these shapes that way."); return; }
      if (out.length > 24) out = out.slice().sort(function (a, b) { return b.area - a.area; }).slice(0, 24);
      edit(function () {
        var objs = cv().objs, at = objs.indexOf(first), made = [];
        var add = out.map(function (p, i) {
          var q = { id: C.id(), k: "shape", p: "free", x: p.x, y: p.y, w: p.w, h: p.h, fp: p.fp };
          if (first.f) q.f = copy(first.f);
          if (i === 0) { if (first.paras) q.paras = copy(first.paras); else if (first.t) q.t = first.t; }
          if (first.shows) q.shows = first.shows.slice();
          made.push(q.id); return q;
        });
        list.forEach(function (q) { var i = objs.indexOf(q); if (i >= 0) { objs.splice(i, 1); if (i < at) at--; } });
        Array.prototype.splice.apply(objs, [Math.max(0, at), 0].concat(add));
        E.sel = made; E.changed = true;
      });
      say(op === "split" ? "The shapes are split into pieces." : "The shapes are merged.");
      focusSel();
    }
    function mergeGal(from) {
      var room = E.room.getBoundingClientRect(), M = el("div");
      M.appendChild(el("h4", { class: "ed-gh0", text: "Merge shapes" }));
      M.appendChild(el("div", { class: "ed-ggrid ed-gmerge", role: "group", "aria-label": T("Merge shapes") }, MERGE.map(function (x) { return gb("mg-" + x[0], x[1], mergeArt(x[0])(), function () { mergeDo(x[0]); }); })));
      galAt(M, from, { kind: "merge", max: room.right - (E.cover || 0) - 8 });
    }
    function formGal(from) {
      // one shape chosen, or several (plan step SH5: "one at a time or all chosen together"): the form picked is every chosen shape's
      var many = chosen().filter(function (x) { return x.k === "shape" && !isLine(x) && !x.sp; }), q0 = one1() || many[0]; if (!q0 || q0.k !== "shape" || isLine(q0)) return;
      var room = E.room.getBoundingClientRect(), M = el("div"), id = q0.id, ids = many.map(function (x) { return x.id; });
      M.appendChild(el("h4", { class: "ed-gh0", text: "Shapes" }));
      (C.SHAPES || []).forEach(function (fam) {
        var list = fam[1].filter(function (x) { return C.LINES.indexOf(x[0]) < 0; }); if (!list.length) return;
        M.appendChild(el("h5", { class: "ed-gh", text: fam[0] }));
        M.appendChild(el("div", { class: "ed-ggrid ed-gwide", "data-cols": "8", role: "group", "aria-label": T(fam[0]) }, list.map(function (x) {
          var b = gb("fm-" + x[0], x[1], shapeArt(x[0]), function () {
            var all = ids.length > 1 ? ids.map(objOf).filter(function (q) { return q && q.p !== x[0]; }) : [one1()].filter(function (q) { return q && q.id === id && q.p !== x[0]; }); if (!all.length) return;
            edit(function () { all.forEach(function (q) { var was = C.sites(q); q.p = x[0]; delete q.av; delete q.fp; delete q.fq; delete q.fs; resite(q, was); }); E.changed = true; }); say(all.length > 1 ? "The shapes take this form." : "The shape takes this form."); });
          if (x[0] === q0.p) b.classList.add("on"); return b;
        })));
      });
      galAt(M, from, { kind: "form", max: room.right - (E.cover || 0) - 8 });
    }
    // ---- edit points, a freeform and a scribble (round step R15, the owner's observation 50). What a form's points are, where a point
    // or a handle goes, a point added or removed, its kind, a side made straight or curved, a line drawn by hand smoothed: the canvas's
    // one rule (`C.points`, `C.smooth`); this screen shows the points, hands it the pointer and keeps what it gives as a free form
    // (`p: "free"`, `fp`, `fq`). Each gesture is one step of Undo; Escape or a press beside the shape ends it.
    function ptsCan(q) { return !!q && q.k === "shape" && !isLine(q) && !q.sp && q.of !== "theme" && !q.hide && !lockNow(); }
    function ptsRuns(q) { return C.points({ op: "read", p: "free", w: q.w, h: q.h, fp: q.fp, fq: q.fq, fh: q.fh, fv: q.fv }); }
    function ptsBox(q) { return { x: q.x, y: q.y, w: q.w, h: q.h, rot: q.rot || 0 }; }
    function ptsPut(q, runs, box) {
      var w = C.points({ op: "write", runs: runs, box: box, least: 0.05 }); if (!w) return false;
      q.x = w.x; q.y = w.y; q.w = w.w; q.h = w.h; q.fp = w.fp; if (w.fq) q.fq = w.fq; else delete q.fq; delete q.fh; delete q.fv; delete q.av; return true;
    }
    function ptsStart(q) {
      q = q || one1();
      if (!ptsCan(q)) { say("Edit points acts on one shape."); return; }
      if (E.typing) typeEnd(); if (E.crop) cropEnd();
      if (q.p !== "free") {                                           // a form of the gallery becomes its free form first, as it stands (flipped as it is drawn)
        var runs = C.points({ op: "read", p: q.p, w: q.w, h: q.h, av: q.av, fh: q.fh, fv: q.fv });
        if (!runs.length) { say("This shape has no points to edit."); return; }
        edit(function () { var was = C.sites(q); if (ptsPut(q, runs, ptsBox(q))) { q.p = "free"; resite(q, was); } E.changed = true; });
        q = objOf(q.id); if (!q || q.p !== "free") return;
      }
      E.pts = { id: q.id, at: null }; drawOver(); paintPanel();
      say("Drag a point or a handle; click the outline to add a point. Escape ends.");
    }
    function ptsEnd() { if (!E.pts) return; E.pts = null; drawOver(); paintPanel(); }
    function ptsOn(q) { return !!E.pts && !!q && E.pts.id === q.id && q.p === "free"; }
    // the points of the shape in hand, in its frame: each point a small square (the one chosen filled), the handles of the point chosen
    // and those facing it, each on a thin line from its point
    function ptsPlace(f, q) {
      Array.prototype.forEach.call(f.querySelectorAll(".ed-pt,.ed-cph,.ed-ptl"), function (x) { x.remove(); });
      if (!ptsOn(q)) return;
      var z = E.ppi, b = frameBox(q), X = function (v) { return (q.x + v) * z - b.left; }, Y = function (v) { return (q.y + v) * z - b.top; }, runs = ptsRuns(q), at = E.pts.at;
      var svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "ed-ptl"); svg.setAttribute("aria-hidden", "true"); f.appendChild(svg);
      var hand = function (r, i, part, x, y, px, py) {
        var ln = document.createElementNS(NS, "line"); ln.setAttribute("x1", X(px)); ln.setAttribute("y1", Y(py)); ln.setAttribute("x2", X(x)); ln.setAttribute("y2", Y(y)); svg.appendChild(ln);
        var hh = f.appendChild(el("i", { class: "ed-cph", "data-r": String(r), "data-i": String(i), "data-part": part, title: T("Drag to bend the side") })); hh.style.left = X(x) + "px"; hh.style.top = Y(y) + "px";
      };
      runs.forEach(function (run, r) {
        var n = run.pts.length;
        run.pts.forEach(function (p, i) {
          var me = !!at && at.r === r && at.i === i, nx = at && at.r === r && (at.i === (i - 1 + n) % n) && !(run.open && i === 0), pv = at && at.r === r && (at.i === (i + 1) % n) && !(run.open && i === n - 1);
          if ((me || nx) && (p.ix !== p.x || p.iy !== p.y)) hand(r, i, "in", p.ix, p.iy, p.x, p.y);
          if ((me || pv) && (p.ox !== p.x || p.oy !== p.y)) hand(r, i, "out", p.ox, p.oy, p.x, p.y);
          var pt = f.appendChild(el("i", { class: "ed-pt" + (me ? " on" : "") + (p.k ? " smooth" : ""), "data-r": String(r), "data-i": String(i), title: T("Drag to move the point; right-click for its kind") }));
          pt.style.left = X(p.x) + "px"; pt.style.top = Y(p.y) + "px";
        });
      });
    }
    // a change of the points in hand, as one step of Undo
    function ptsDo(fn, said) {
      var q = E.pts ? objOf(E.pts.id) : null; if (!q) return;
      var runs = fn(ptsRuns(q)); if (!runs) { say(said || "A shape keeps at least three points."); return; }
      edit(function () { var was = C.sites(q); ptsPut(q, runs, ptsBox(q)); resite(q, was); E.changed = true; });
    }
    function ptsKind(kind) { var a = E.pts && E.pts.at; if (a) ptsDo(function (runs) { return C.points({ op: "kind", runs: runs, r: a.r, i: a.i, kind: kind }); }); }
    function ptsRemove() {
      var a = E.pts && E.pts.at; if (!a) return;
      var q = objOf(E.pts.id), rn = q ? ptsRuns(q)[a.r] : null;
      ptsDo(function (runs) { var out = C.points({ op: "remove", runs: runs, r: a.r, i: a.i }); if (out) E.pts.at = null; return out; }, rn && rn.open ? "A line keeps at least two points." : "");
    }
    // the keys while points are in hand: Delete removes the point chosen, the arrows move it (Alt a hundredth of an inch), Escape ends
    function ptsKey(e, ctl) {
      if (!E.pts) return false;
      var q = objOf(E.pts.id); if (!q || q.p !== "free" || E.sel.length !== 1 || E.sel[0] !== q.id) { ptsEnd(); return false; }
      var a = E.pts.at;
      if ((e.key === "Delete" || e.key === "Backspace") && !ctl) { e.preventDefault(); if (a) ptsRemove(); else say("Choose a point first."); return true; }
      var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (d && a && !ctl) {
        e.preventDefault(); var st = e.altKey ? 0.01 : snapIn(), t = -(q.rot || 0) * Math.PI / 180, lx = d[0] * st * Math.cos(t) - d[1] * st * Math.sin(t), ly = d[0] * st * Math.sin(t) + d[1] * st * Math.cos(t);
        ptsDo(function (runs) { var p = runs[a.r] && runs[a.r].pts[a.i]; return p ? C.points({ op: "move", runs: runs, r: a.r, i: a.i, part: "pt", to: { x: p.x + lx, y: p.y + ly } }) : null; });
        return true;
      }
      if (e.key === "Enter" || e.key === "F2" || ((e.key || "").length === 1 && !ctl && !e.altKey)) { e.preventDefault(); return true; }      // no words are typed while points are in hand
      return false;
    }
    // the right-click's menu while points are in hand: on a point its kind and Delete point; on a side Add point and Straight or Curved
    function ptsMenu(x, y, e) {
      var q = E.pts ? objOf(E.pts.id) : null; if (!q) return false;
      var t = e.target, pe = t.closest && t.closest(".ed-pt"), runs = ptsRuns(q), items = [];
      if (pe) {
        var a = { r: +pe.getAttribute("data-r"), i: +pe.getAttribute("data-i") }, p = runs[a.r] && runs[a.r].pts[a.i]; if (!p) return false;
        E.pts.at = a; drawOver();
        var hasH = p.ix !== p.x || p.iy !== p.y || p.ox !== p.x || p.oy !== p.y;
        items = [{ k: "pt-corner", t: "Corner point", ic: C.IC.dup, off: false, lit: hasH && p.k === 0, fn: function () { ptsKind("corner"); } }, { k: "pt-smooth", t: "Smooth point", ic: C.IC.dup, lit: p.k === 1, fn: function () { ptsKind("smooth"); } },
          { k: "pt-straight", t: "Straight point", ic: C.IC.dup, lit: p.k === 2, fn: function () { ptsKind("straight"); } }, null, { k: "pt-del", t: "Delete point", s: "Delete", key: true, ic: C.IC.remove, bad: true, fn: ptsRemove }];
      } else {
        var nr = C.points({ op: "near", runs: runs, at: C.points({ op: "local", box: ptsBox(q), at: inch(e) }), reach: 6 / E.ppi });
        if (!nr) return false;
        var s = runs[nr.r].pts[nr.i], u = runs[nr.r].pts[(nr.i + 1) % runs[nr.r].pts.length], curved = s.ox !== s.x || s.oy !== s.y || u.ix !== u.x || u.iy !== u.y;
        items = [{ k: "pt-add", t: "Add point", ic: C.IC.dup, fn: function () { ptsDo(function (rs) { var o = C.points({ op: "insert", runs: rs, r: nr.r, i: nr.i, t: nr.t }); if (o) E.pts.at = { r: nr.r, i: nr.i + 1 }; return o; }); } },
          { k: "seg-straight", t: "Straight segment", ic: C.IC.dup, off: !curved, fn: function () { ptsDo(function (rs) { return C.points({ op: "segment", runs: rs, r: nr.r, i: nr.i, curved: false }); }); } },
          { k: "seg-curved", t: "Curved segment", ic: C.IC.dup, off: curved, fn: function () { ptsDo(function (rs) { return C.points({ op: "segment", runs: rs, r: nr.r, i: nr.i, curved: true }); }); } }];
      }
      items.push(null, { k: "pt-end", t: "Exit edit points", s: "Escape", key: true, ic: IC.undo, fn: function () { ptsEnd(); focusSel(); } });
      menuAt(items.map(function (it) { if (it && it.lit) it.s = "✓"; return it; }), { x: x, y: y });
      return true;
    }
    // a freeform drawn click by click (each click a corner, a drag at a click a curve; a double click or Enter ends it, a click on its
    // first point closes it, filled), a scribble drawn by hand (smoothed into a few curves): both become a free form of the page
    function freeMake(runs, closed) {
      var w = C.points({ op: "write", runs: runs, box: { x: 0, y: 0, w: 0, h: 0 }, least: 0.05 }); if (!w) return;
      var objs = cv().objs;
      if (E.dt && E.dtDraw) {                                          // drawn inside a dashboard's tile (plan step OL-3b): it takes the place of the frame it was drawn in, as the tile's one shape
        var was = objs[0], t = C.obj({ k: "shape", p: "free", x: 0, y: 0, w: w.w, h: w.h, fp: w.fp, fq: w.fq, f: closed ? newF("rect") : newF("line") }, "slide"); E.dtDraw = "";
        if (!t || !was) return; t.id = was.id;
        edit(function () { objs.length = 0; objs.push(t); E.sel = [t.id]; E.changed = true; });
        focusSel(); say(closed ? "A free form, on a tile of its own." : "A free line, on a tile of its own."); return;
      }
      if (objs.filter(function (x) { return !x.sp; }).length >= objMax()) { say("A page holds up to 80 things."); return; }
      var q = C.obj({ k: "shape", p: "free", x: w.x, y: w.y, w: w.w, h: w.h, fp: w.fp, fq: w.fq, f: closed ? newF("rect") : newF("line") }, E.which);
      if (!q) return; inSlide(q);
      edit(function () { objs.push(q); E.sel = [q.id]; E.changed = true; });
      focusSel(); say(closed ? "A free form: right-click it for Edit points." : "A free line: right-click it for Edit points.");
    }
    function ffGhost(at) {
      var gh = E.over.querySelector(".ed-ffg"); if (!E.ffd && !E.scrib) { if (gh) gh.remove(); return; }
      if (!gh) { gh = document.createElementNS(NS, "svg"); gh.setAttribute("class", "ed-ffg"); gh.setAttribute("aria-hidden", "true"); gh.appendChild(document.createElementNS(NS, "path")); E.over.appendChild(gh); }
      var z = E.ppi, d = "", P = function (x, y) { return (x * z).toFixed(1) + " " + (y * z).toFixed(1); };
      if (E.scrib) E.scrib.forEach(function (p, i) { d += (i ? " L" : "M") + P(p[0], p[1]); });
      else {
        var pts = E.ffd.pts; pts.forEach(function (p, i) { if (!i) { d = "M" + P(p.x, p.y); return; } var a = pts[i - 1]; d += " C" + P(a.ox, a.oy) + " " + P(p.ix, p.iy) + " " + P(p.x, p.y); });
        if (at && pts.length) { var l = pts[pts.length - 1]; d += " C" + P(l.ox, l.oy) + " " + P(at.x, at.y) + " " + P(at.x, at.y); }
      }
      gh.firstChild.setAttribute("d", d);
    }
    function ffEnd(keep, closed) {
      var ff = E.ffd; E.ffd = null; ffGhost(null); toolSet("");
      if (!keep || !ff || ff.pts.length < (closed ? 3 : 2)) return;
      freeMake([{ open: !closed, pts: ff.pts }], closed);
    }
    function ffPress(e, at) {
      var near = function (p) { return Math.hypot(p.x - at.x, p.y - at.y) <= 6 / E.ppi; };
      if (!E.ffd) E.ffd = { pts: [] };
      var pts = E.ffd.pts;
      if (pts.length >= 3 && near(pts[0])) { ffEnd(true, true); return null; }      // a click on its first point closes it
      if (pts.length && near(pts[pts.length - 1])) { ffEnd(true, false); return null; }      // a second click on the last point (a double click) ends it
      pts.push({ x: at.x, y: at.y, ix: at.x, iy: at.y, ox: at.x, oy: at.y, k: 0 }); ffGhost(at);
      return pts.length - 1;
    }
    function shapeName(p) { var nm = p === "free" ? "Free form" : p; (C.SHAPES || []).forEach(function (f) { f[1].forEach(function (x) { if (x[0] === p) nm = x[1]; }); }); return nm; }
    // the Picture chip: a picture of one's own (PORTAL.pictures) through the one Bring in window
    // (step OL-4: its small gallery of one button is gone; the icons are the one icon picker's since step S11c)
    // (what is made is the chip's own first, a picture; where a spreadsheet's table can stand, a spreadsheet chosen there comes in as a table)
    function picGal() {
      menuShut();
      bringIn({ from: "picture", makes: E.hero ? [heroMake()] : sheetCan() ? ["pic", { id: "table", accept: SHEET_ACC }] : ["pic"], done: function (f, m) {
        if (m === "table") { sheetTake(f).then(null, function (x) { say(x && x.message || "This file could not be read.", { ms: 9000 }); }); return; }
        picFile(f, null).then(null, function (e) { say(T(e && e.message || "This picture could not be read.")); });
      } });
    }
    // the first free place of the page for a thing of w by h inches, a tenth of an inch at a time from the top left, 0.4 inches from the
    // slide's edges, else 0.1, where it meets nothing, the main area included (a place for content beside the main area takes a page's
    // further tiles); else, for a place for content, the first place inside the main area where it meets nothing else (it then lies over
    // the main area, and addAt says so); else the slide's middle
    function meets(q, x, y, w, h) { return x < q.x + q.w - 1e-6 && x + w > q.x + 1e-6 && y < q.y + q.h - 1e-6 && y + h > q.y + 1e-6; }
    function freeAt(k, w, h) {
      var S = C.size(look()), all = (E.drawn || []).filter(function (q) { return q.k !== "shape"; }), mn = all.filter(function (q) { return q.k === "main"; })[0];
      function scan(x0, y0, x1, y1, others) {
        for (var y = y0; y + h <= y1 + 1e-6; y = r2(y + 0.1)) for (var x = x0; x + w <= x1 + 1e-6; x = r2(x + 0.1)) if (!others.some(function (q) { return meets(q, x, y, w, h); })) return { x: r2(x), y: r2(y) };
        return null;
      }
      for (var p = 0; p < 2; p++) { var m = p ? 0.1 : 0.4, at = scan(m, m, S.w - m, S.h - m, all); if (at) return at; }
      if (k === "box" && mn) { var inside = scan(mn.x, mn.y, mn.x + mn.w, mn.y + mn.h, all.filter(function (q) { return q !== mn; })); if (inside) return inside; }
      return { x: r2((S.w - w) / 2), y: r2((S.h - h) / 2) };
    }
    // a new shape's look: the theme's colours, as office suites starts one in its accent (a line, a bracket or a brace in the brand colour, 2
    // points wide); "As the Look has it" gives it back
    function newF(p) { if (C.LINES.indexOf(p) >= 0 || /Bracket|Brace/.test(p)) return { ln: "brand", lw: 2 }; var ol = C.own && C.own.look ? C.own.look(p) : null; if (ol) return Object.assign(ol.fill ? { c: "white" } : { c: "dark" }, ol); return { fill: "brand", ln: "strong", lw: 1, c: "white" }; }      // a shape by rule may say its own look (plan step SH4: an annotation's hand-drawn line)
    function isLine(q) { return !!q && q.k === "shape" && C.LINES.indexOf(q.p) >= 0; }
    // ---- lines that stay joined (plan step S6c; the owner's observation 24b: "you should be able to connect between the dots of other
    // objects... from one point to another joining point"; chosen "Stay joined, follow"). Where the dots of a thing are, which dot an end
    // would join, where a line lies from end to end and where it goes when its things move is the canvas's one rule on plain boxes
    // (PORTAL.canvas.join); this screen says which things may hold an end, draws the dots and the line's two ends, and asks the rule to
    // bring the lines along whenever a thing's place changes. A line keeps what its ends are joined to (`j1`, `j2`: a thing's id and
    // one of its four dots) and, an elbow or a curve, the way it takes (`way`). On a slide a line joins the things of its own kind of
    // standing: the slide's own things among themselves, the theme's parts among themselves
    function bends(q) { return isLine(q) && C.BENDS.indexOf(q.p) >= 0; }
    function joined(q) { return isLine(q) && !!(q.j1 || q.j2); }
    function sameSet(a, b) { return (a.of === "theme") === (b.of === "theme"); }
    function boxQ(q) { return { x: q.x, y: q.y, w: q.w, h: q.h, rot: q.rot || 0 }; }
    // round step R9: a thing's box with its own connection sites; the box a join names (one kept by a side's middle, `d`, keeps the
    // four middles; one kept by a site, `s`, the form's own list) and the dot's place in it; a line as the rule reads it
    function boxS(q) { return { x: q.x, y: q.y, w: q.w, h: q.h, rot: q.rot || 0, sites: C.sites(q) }; }
    function jBox(t, j) { return j.s != null ? boxS(t) : boxQ(t); }
    function jDot(j) { return j.s != null ? j.s : j.d; }
    function lineL(q) { return { x: q.x, y: q.y, w: q.w, h: q.h, fh: !!q.fh, fv: !!q.fv, rot: q.rot || 0, bends: bends(q), way: q.way, bend: q.bend, hand: !!q.hb }; }
    function bendPx(q, k) { return q.bend ? q.bend.map(function (v) { return v * k; }) : null; }
    var MARGIN = 0.25;                                                // how far a line runs out of a dot before it turns round a thing, in inches
    // a thing whose form changed (round step R9): each end joined to one of its sites goes to the nearest site of the form it has now
    function siteNear(S, pt, t) { var best = 0, far = Infinity; S.forEach(function (p, i) { var dd = Math.pow((p.x - pt.x) * Math.max(0.01, t.w), 2) + Math.pow((p.y - pt.y) * Math.max(0.01, t.h), 2); if (dd < far - 1e-9) { far = dd; best = i; } }); return best; }
    function resite(t, was) { var now = C.sites(t); (cv().objs || []).forEach(function (l) { if (!isLine(l)) return; ["j1", "j2"].forEach(function (e) { var j = l[e]; if (j && j.id === t.id && j.s != null) l[e] = { id: t.id, s: was[j.s] ? siteNear(now, was[j.s], t) : 0 }; }); }); }
    // the site a join stands at among the thing's own (one kept by a side's middle: the site nearest to that middle)
    function jSite(t, j) { return j.s != null ? j.s : siteNear(C.sites(t), [{ x: 0.5, y: 0 }, { x: 0, y: 0.5 }, { x: 0.5, y: 1 }, { x: 1, y: 0.5 }][j.d] || { x: 0.5, y: 0 }, t); }
    // a line sized with other things, or by its box: its bends keep their part of the way
    function bendFit(q, q0) { if (!q0.bend || !bends(q)) return; var down = (q0.way || "").charAt(0) === "v"; q.bend = q0.bend.map(function (v, i) { var across = (i % 2 === 0) !== down, e0 = across ? q0.w : q0.h, e1 = across ? q.w : q.h; return e0 > 0.05 ? r2(v * e1 / e0) : v; }); }
    function holders(line) { return (cv().objs || []).filter(function (q) { return C.joins(q) && !q.hide && q.id !== line.id && sameSet(q, line); }); }
    function linePut(q, r) {                                          // a line laid where the rule says: upright, its corner, its way
      q.x = r2(r.x); q.y = r2(r.y); q.w = r2(r.w); q.h = r2(r.h); if (r.fh) q.fh = 1; else delete q.fh; if (r.fv) q.fv = 1; else delete q.fv; delete q.rot;
      var w0 = q.way || ""; if (bends(q) && r.way) q.way = r.way; else delete q.way;
      if (bends(q) && r.bend) q.bend = r.bend.map(r2); else delete q.bend;
      if (!q.bend || (q.way || "") !== w0) delete q.hb;                // bends set by hand stand only while the line keeps its way
    }
    // the lines of a page brought along with the things they are joined to: a joined end goes to its dot as the thing stands now, the
    // other stays where it is; an end whose thing is gone (or may hold none) is free again, and the line stays where it stood.
    // -> the lines that changed
    function lineSig(q) { return JSON.stringify([q.x, q.y, q.w, q.h, q.fh, q.fv, q.rot, q.way, q.j1, q.j2, q.bend, q.hb]); }
    function rejoin(objs) {
      var by = {}, out = []; (objs || []).forEach(function (q) { by[q.id] = q; });
      (objs || []).forEach(function (q) {
        if (!joined(q)) return;
        var was = lineSig(q), boxes = [], l = lineL(q), held = {};
        [["j1", "from"], ["j2", "to"]].forEach(function (e) {
          var j = q[e[0]], t = j ? by[j.id] : null; if (!j) return;
          if (!t || t.hide || !C.joins(t) || !sameSet(t, q) || (j.s != null && j.s >= C.sites(t).length)) { delete q[e[0]]; return; }
          boxes.push(jBox(t, j)); l[e[1]] = { i: boxes.length - 1, d: jDot(j) }; held[t.id] = 1;
        });
        var r = l.from || l.to ? C.join({ op: "follow", lines: [l], boxes: boxes, step: 0.01, margin: MARGIN, avoid: bends(q) ? objs.filter(function (x) { return C.joins(x) && !x.hide && !held[x.id] && sameSet(x, q); }).map(boxQ) : [] })[0] : null;
        if (r) linePut(q, r);
        if (lineSig(q) !== was) out.push(q);
      });
      // a callout whose tail is joined to a thing (plan step SH7; the owner's observation 172, idea 7: "the tail still points there, as a
      // connector stays joined"): its tip goes to the thing's dot as it stands now, by the canvas's rule (`tail.to`); the thing gone, hidden or
      // its form one with no tail, the join goes and the tail stays where it was
      (objs || []).forEach(function (q) {
        if (!q || !q.tj || q.id === E.tailHeld) return; var t = by[q.tj.id], D = t && !t.hide && t.id !== q.id && C.joins(t) && sameSet(t, q) && C.tail.of(q.p) ? C.join({ op: "dots", box: jBox(t, q.tj) }) : [], p = D.filter(function (x) { return x.d === jDot(q.tj); })[0];
        if (!p) { delete q.tj; return; }
        var av = C.tail.to(q, p); if (av && JSON.stringify(av) !== JSON.stringify(q.av || {})) { q.av = av; out.push(q); }
      });
      return out;
    }
    function rejoinAll() { (E.mode === "theme" ? ["cover", "main", "closing"].map(function (w) { return E.doc[w]; }) : [cv()]).forEach(function (c) { if (c && c.objs) rejoin(c.objs); }); }
    // while things are moved, sized or turned by hand, and when a thing's height follows its words: the lines joined to the things of
    // the page that shows go along, and are drawn again where they lie now
    function trail() {
      var ch = rejoin(cv().objs || []); if (!ch.length || !E.draw) return ch;
      (E.drawn || []).forEach(function (x) { var q = ch.filter(function (c) { return c.id === x.id; })[0]; if (!q) return; ["x", "y", "w", "h", "fh", "fv", "rot", "way", "bend", "hb", "j1", "j2"].forEach(function (k) { if (q[k] === undefined) delete x[k]; else x[k] = copy(q[k]); }); });
      redrawOne(ch); return ch;
    }
    // the dots a line's end may join, on the screen's layer: those of the things near the pointer, and of the thing whose dot the end
    // would join now (that dot lit); drawn again only when what they show changes, so they come in once
    function dots(H, at, hit) {
      var z = E.ppi, far = 28 / z, show = [];
      H.forEach(function (t, i) { var b = hull(t); if ((hit && hit.i === i) || (at.x >= b.x - far && at.x <= b.x + b.w + far && at.y >= b.y - far && at.y <= b.y + b.h + far)) show.push(i); });
      var sig = show.map(function (i) { var t = H[i]; return [t.id, t.x, t.y, t.w, t.h, t.rot || 0].join(","); }).join(";") + "|" + (hit ? H[hit.i].id + ":" + hit.d : "") + "|" + z, old = E.over.querySelector(".ed-dots");
      if (old && old.getAttribute("data-sig") === sig) return;
      if (old) old.remove(); if (!show.length) return;
      var S = C.size(look()), s = document.createElementNS(NS, "svg"); s.setAttribute("class", "ed-dots"); s.setAttribute("aria-hidden", "true"); s.setAttribute("data-sig", sig); s.setAttribute("width", String(S.w * z)); s.setAttribute("height", String(S.h * z));
      if (old) s.classList.add("was");                                // what was showing already does not come in again
      show.forEach(function (i) {
        C.join({ op: "dots", box: boxS(H[i]) }).forEach(function (p) {
          var on = !!hit && hit.i === i && hit.d === p.d, cx = String(Math.round(p.x * z * 100) / 100), cy = String(Math.round(p.y * z * 100) / 100);
          if (on) { var g = document.createElementNS(NS, "circle"); g.setAttribute("class", "ed-dotr"); g.setAttribute("cx", cx); g.setAttribute("cy", cy); g.setAttribute("r", "9"); s.appendChild(g); }
          var c = document.createElementNS(NS, "circle"); c.setAttribute("class", "ed-dot" + (on ? " on" : "")); c.setAttribute("cx", cx); c.setAttribute("cy", cy); c.setAttribute("r", on ? "5" : "4"); c.setAttribute("data-of", H[i].id); c.setAttribute("data-d", String(p.d)); s.appendChild(c);
        });
      });
      E.over.appendChild(s);
    }
    function dotsOff() { var old = E.over && E.over.querySelector(".ed-dots"); if (old) old.remove(); }
    // a line as it is drawn with its tool: the line itself, from where it starts to where the pointer has its end
    function ghostLine(gh, rd, p) {
      var z = E.ppi, W = rd.w * z, H = rd.h * z, s = document.createElementNS(NS, "svg"), g = document.createElementNS(NS, "g");
      s.setAttribute("width", String(Math.max(1, W))); s.setAttribute("height", String(Math.max(1, H))); s.setAttribute("aria-hidden", "true");
      g.setAttribute("transform", (rd.fh ? "translate(" + W + " 0) scale(-1 1) " : "") + (rd.fv ? "translate(0 " + H + ") scale(1 -1) " : ""));
      C.geom(p, W, H, { a2: p === "arrow" ? "tri" : "", lw: 2, way: rd.way, bend: bendPx(rd, z) }).forEach(function (x) { var pa = document.createElementNS(NS, "path"); pa.setAttribute("d", x[0]); if (x[3] === "head") pa.setAttribute("class", "hd"); g.appendChild(pa); });
      s.appendChild(g); gh.textContent = ""; gh.appendChild(s);
    }
    // the two ends of the one line chosen, on its frame: its start and its end, where the line's own box has them
    function endsPlace(f, q) {
      var z = E.ppi, b = frameBox(q), ox = (b.w - q.w * z) / 2, oy = (b.h - q.h * z) / 2;
      Array.prototype.forEach.call(f.querySelectorAll(".ed-end"), function (h) {
        var st = h.getAttribute("data-end") === "1", right = st ? !!q.fh : !q.fh, foot = st ? !!q.fv : !q.fv;
        h.style.left = ox + (right ? q.w * z : 0) + "px"; h.style.top = oy + (foot ? q.h * z : 0) + "px"; h.classList.toggle("on", !!q["j" + (st ? 1 : 2)]);
      });
      // its body (round step R9): the line itself is what is pressed and dragged, never the box round it
      var hit = f.querySelector(".ed-hit"), W = q.w * z, H = q.h * z;
      if (!hit) { hit = document.createElementNS(NS, "svg"); hit.setAttribute("class", "ed-hit"); hit.setAttribute("aria-hidden", "true"); hit.appendChild(document.createElementNS(NS, "path")); f.insertBefore(hit, f.firstChild); }
      hit.style.left = ox + "px"; hit.style.top = oy + "px"; hit.setAttribute("width", String(Math.max(1, W))); hit.setAttribute("height", String(Math.max(1, H)));
      var hp = hit.firstChild; hp.setAttribute("d", C.geom(q.p, W, H, { way: q.way, bend: bendPx(q, z) })[0][0]); hp.setAttribute("transform", (q.fh ? "translate(" + W + " 0) scale(-1 1) " : "") + (q.fv ? "translate(0 " + H + ") scale(1 -1)" : ""));
      // the handle of each bend of the one line chosen: the middle of the part it moves
      var hs = f.classList.contains("one") && bends(q) ? C.join({ op: "path", line: Object.assign(lineL(q), { rot: 0 }) }).handles : [], old = f.querySelectorAll(".ed-bend");
      if (old.length !== hs.length) { Array.prototype.forEach.call(old, function (x) { x.remove(); }); hs.forEach(function (hd) { f.appendChild(el("i", { class: "ed-bend", "data-b": String(hd.i), title: T("Drag to move where the line bends") })); }); old = f.querySelectorAll(".ed-bend"); }
      hs.forEach(function (hd, i) { var across = (hd.axis === "x") !== (((q.rot || 0) % 180) === 90); old[i].style.left = hd.x * z - b.left + "px"; old[i].style.top = hd.y * z - b.top + "px"; old[i].setAttribute("data-ax", across ? "x" : "y"); });
    }
    // the adjust handles of the one shape chosen (round step R10): a yellow handle, as a line's bend has, on each adjustment its form
    // has (a rounded corner's reach, an arrow's head and shaft, a star's inner points, a callout's pointer); where each stands is the
    // canvas's rule (`adjust`)
    function adjPlace(f, q) {
      growLay(f, q);                                                  // the pluses that grow a diagram (plan step SH5)
      var show = f.classList.contains("one") && q.k === "shape" && !isLine(q) && !q.sp && E.crop !== q.id && !(E.typing && E.typing.id === q.id);
      var hs = show ? C.adjust({ op: "handles", p: q.p, box: q, av: q.av }) : [], old = f.querySelectorAll(".ed-adj"), z = E.ppi, b = frameBox(q);
      if (old.length !== hs.length) { Array.prototype.forEach.call(old, function (x) { x.remove(); }); hs.forEach(function (hd) { f.appendChild(el("i", { class: "ed-bend ed-adj", "data-a": String(hd.i), title: T("Drag to reshape") })); }); old = f.querySelectorAll(".ed-adj"); }
      var tip = show && C.tail.of(q.p) ? C.tail.at(Object.assign({}, q, { x: 0, y: 0, rot: 0 })) : null;      // a callout's tail: its handle shows joined as a line's end does (plan step SH7)
      hs.forEach(function (hd, i) { old[i].style.left = (q.x + hd.x) * z - b.left + "px"; old[i].style.top = (q.y + hd.y) * z - b.top + "px"; old[i].classList.toggle("joined", !!(q.tj && tip && Math.abs(hd.x - tip.x) < 0.02 && Math.abs(hd.y - tip.y) < 0.02)); });
      // the words' handle (plan step SH1): a shape with words shows one more handle at their middle; dragged, the words go there (the
      // shape's insets, by the canvas's rule `wordsAt`)
      var wh = f.querySelector(".ed-wh"), has = show && !!(q.t || (q.paras || []).some(function (p) { return p.t; })) && !q.fp;
      if (!has) { if (wh) wh.remove(); return; }
      if (!wh) { wh = el("i", { class: "ed-bend ed-wh", title: T("Drag to move the words") }); f.appendChild(wh); }
      var wp = C.wordsAt({ op: "handle", box: q, f: q.f, tb: C.wordsBox(q) }); wh.style.left = (q.x + wp.x) * z - b.left + "px"; wh.style.top = (q.y + wp.y) * z - b.top + "px";
    }
    // a seed of Text as the canvas's own text (docs/plan-editor.md 3.5): its words in the reader's language, each paragraph its role, at
    // its own size; one maker for a slide and a dashboard (plan step OL2). A link leads to the front page until its panel says where
    function seedThing(seed) {
      var S0 = SEED[seed] || SEED.text, q = { k: "text", x: 0, y: 0, w: S0[0], h: S0[1], paras: S0[2].map(function (p) { var x = { t: p[1] ? T(p[1]) : "" }; if (p[0]) x.r = p[0]; return x; }) };      // a new text starts empty, its hint "Your text" shown while typed (observation 363)
      if (seed === "link") q.to = "home"; return q;
    }
    function ownSize(k) {
      if (k === "text") return SEED[E.seed] || SEED.text;
      if (k === "shape" && E.preset === "free" && shOwnOf((E.toolO || {}).own)) { var rr = shOwnOf(E.toolO.own).r; return rr >= 1 ? [1.6, r2(Math.max(0.1, 1.6 / rr))] : [r2(Math.max(0.1, 1.6 * rr)), 1.6]; }      // a shape of one's own at its own proportions (round step R16)
      if (k === "shape") { var p = E.preset; return C.LINES.indexOf(p) >= 0 ? (C.BENDS.indexOf(p) >= 0 ? [1.6, 0.8] : [2, 0]) : /Arrow|chevron|homePlate|Callout|Bracket|Brace/.test(p) ? (/Bracket|Brace/.test(p) ? [0.4, 1.4] : [1.6, 1]) : [1.2, 1.2]; }
      return OWN[k];
    }
    // a thing placed: where it was drawn (r), else at its own size in the first free place; it is chosen, its panel shows, and the tool goes
    // back to choosing. A new text is typed at once (its seed's words chosen, so the first letter takes their place); a page holds at most
    // eighty things, eight logo boxes and twelve places for content
    function addAt(k, r, o) {
      o = o || {}; var objs = cv().objs;
      if (objs.filter(function (x) { return !x.sp; }).length >= objMax()) { toolSet(""); say("A page holds up to 80 things."); return; }
      if (MAXK[k] && objs.filter(function (q) { return q.k === k; }).length >= MAXK[k]) { toolSet(""); say(MAXW[k]); return; }
      var own = o.size || ownSize(k), w = r ? r.w : own[0], h = r ? r.h : own[1], home = !r && !o.at && (k === "table" || k === "chart" || k === "steps") && E.mode === "slide" ? tbHome(w) : null;
      // the step strip (step S14b): across the top of the place for content where that band is free, else under what stands there
      if (home && k === "steps") { var mA = C.mainOf(E.W.doc), free = !ownObjs().some(function (x) { return !C.unfilled(x) && meets(x, mA.x, mA.y, mA.w, h + 0.15); }), rA = C.room(ownObjs(), E.W.doc).area; home = free ? { x: mA.x, y: mA.y, w: mA.w } : { x: rA.x, y: rA.y, w: rA.w }; }
      if (home && k === "chart") { var hr = C.room(ownObjs(), E.W.doc).area; w = home.w = hr.w; h = r2(Math.max(1.6, Math.min(3.6, hr.h))); }      // a chart takes the room left in the place for content, across it
      // a layout's place for text that is still empty takes the table placed by its chip (as a presentation program's content place does): the table
      // stands at the place, as wide as it, and the place goes in the same step of Undo (plan step S12c)
      // (a chart takes the place made for one first: step SL1)
      var into = home && k !== "steps" ? (k === "chart" ? placesOf("chart")[0] : null) || placesOf("text").filter(function (x) { return ((x.paras || [])[0] || {}).r !== "h"; })[0] || null : null;
      if (into) { home = { x: into.x, y: into.y, w: into.w }; if (k === "chart") h = r2(Math.max(1.6, into.h)); }
      if (home) w = o.table ? Math.min(w, home.w) : home.w;           // a table brought in keeps its own width where it fits (step N15f)
      var at = r || o.at || home || freeAt(k, w, h), base = { k: k, x: at.x, y: at.y, w: w, h: h };
      if (k === "logo") { base.lg = -1; base.lock = 1; }                // a logo box keeps its shape (the logo's)
      else if (k === "shape") { base.p = E.preset; base.f = newF(E.preset); var sd0 = C.own && C.own.seed ? C.own.seed(E.preset) : ""; if (sd0) base.t = sd0; /* a ready-made diagram is placed with its parts numbered, one line a part (plan step SH11) */ var bg = E.mode === "slide" && C.buttonGo ? C.buttonGo(E.preset) : null; if (bg) base.on = bg; /* an action button is placed with its action (plan step SH1) */ if (E.preset === "free") { var so = shOwnOf((E.toolO || {}).own); if (!so) { toolSet(""); return; } base.fp = so.fp; if (so.fq) base.fq = so.fq; } if (E.preset === "arrow") base.a2 = "tri"; if (r && r.fh) base.fh = 1; if (r && r.fv) base.fv = 1;
        // a line drawn from or to a dot stays joined to it (step S6c). One drawn no longer than a line may be short is no line, as before
        // (a press on a dot that slipped a few pixels: nothing is placed), unless both its ends are joined (two things that touch)
        var jn = !!r && (r.w + r.h >= 0.05 || !!(r.j1 && r.j2));
        if (jn && r.j1) base.j1 = r.j1; if (jn && r.j2) base.j2 = r.j2; if (r && r.way) base.way = r.way; if (r && r.bend) base.bend = r.bend;
      }
      else if (k === "icon") { var ib = iconBase(); ["ic", "iw", "motion", "play", "f"].forEach(function (n) { if (ib[n] !== undefined) base[n] = ib[n]; }); }      // one maker of an icon's values, a slide's and a dashboard's (plan step OL-3)
      else if (k === "text") { var st0 = seedThing(E.seed); base.paras = st0.paras; if (st0.to) base.to = st0.to; }      // a link leads to the front page until its panel says where
      else if (k === "pic") { if (o.src) base.src = o.src; else base.p = o.p; base.lock = 1; }             // a picture keeps its shape
      else if (k === "html") { base.src = o.src; if (o.nm) base.nm = o.nm; }                               // a live object (step N13): its file's text and name
      else if (k === "chart") { var ch0 = o.chart || {}; base.from = ch0.from; if (ch0.std) base.std = ch0.std; else base.kpi = ch0.kpi; if (ch0.name) base.name = ch0.name; o.said = o.said || "A live chart. " + chSaysPress(); }
      else if (k === "blk") { base.bk = o.bk; if (o.blk) { base.from = o.blk.from; base.kpi = o.blk.kpi; var bf0 = null; try { bf0 = C.blkFigs(base, null); } catch (x) { bf0 = null; } if (bf0) base.fg = bf0; } var bm0 = BLK.mo(o.bk); if (bm0) base.mo = bm0; if (o.ex) Object.keys(o.ex).forEach(function (x) { base[x] = o.ex[x]; }); }      // a living block (plan step L4): its kind, its first figures, alive at once
      else if (k === "ctl") { base.ck = o.ck || "slider"; }                                                // a controller (plan step L1): its kind; the engine's cleaner gives its range or its list
      else if (k === "steps") { var hid9 = apHid(); base.steps = hid9 ? copy(hid9.steps) : []; while (!hid9 && base.steps.length < 3) base.steps.push({ id: C.stepId(base.steps.map(function (s) { return s.id; })) }); if (o.strip) Object.keys(o.strip).forEach(function (x) { if (["out", "tm", "play", "s"].indexOf(x) >= 0) base[x] = o.strip[x]; }); o.said = "Type the first step's name; Tab goes to the next."; }      // three steps, none named yet (step S14b); a card of the Steps window places it with its value (plan step SG1)
      else if (k === "table" && o.table) { Object.keys(o.table).forEach(function (x) { if (["id", "k", "x", "y", "w", "h"].indexOf(x) < 0) base[x] = o.table[x]; }); }      // brought in from a spreadsheet (step N15f): what it holds, cleaned by the table's rule
      else if (k === "table") {                                         // drawn: as many rows and columns as its place holds; placed by a click: three by three. Its first row a header row
        var D0 = P.tables.drawn(o.drawn ? { w: w, h: h } : null, { row: tbRow0(), col: TB_COL0 }, C.LIMITS), nr = D0.rows, nc = D0.cols, over = D0.over;      // the one rule of a drawn place, a slide's and a dashboard's (PORTAL.tables, plan step U3b)
        base.rows = []; while (base.rows.length < nr) base.rows.push(tbBlank(nc)); base.head = 1;
        o.said = over ? "A table holds up to 60 rows and 12 columns: what is beyond was left out." : "Click a cell to type in it; Tab moves on and adds a row at the end.";
      }
      var q = E.hero ? heroObj(base) : C.obj(base, E.which);        // a band's picture keeps its file as it was read (an SVG, an animated logo)
      toolSet(""); if (!q) return; inSlide(q);
      if (k === "text") { var before = snap(); objs.push(q); E.sel = [q.id]; refresh(); typeStart(q.id, "all", { before: before, fresh: true }); return; }
      var mn = (E.drawn || []).filter(function (x) { return x.k === "main"; })[0], onMain9 = k === "box" && !!mn && meets(mn, q.x, q.y, q.w, q.h);
      if (k === "table") E.tb = { id: q.id, r: 0, c: 0, r2: 0, c2: 0 };      // its first cell is the one in use: what is typed next is its words
      edit(function () { if (into && objs.indexOf(into) >= 0) objs.splice(objs.indexOf(into), 1); if (k === "steps" && apHid()) objs.splice(objs.indexOf(apHid()), 1); objs.push(q); E.sel = [q.id]; E.changed = true; if (o.rec) { E.rec = o.rec; E.filesDirty = true; E.after.files = true; } });
      // a place for content over the main area would stand its tile over the main area's own: said, with what gives it room
      if (k === "pic" && o.nat) { E.nat = E.nat || {}; E.nat[q.id] = o.nat; }
      focusSel(); say(k === "logo" ? "Logo box placed: drop a file on it, or upload one in the panel." : k === "box" ? (onMain9 ? "This place lies over the main area: make the main area smaller to give it room." : "A place for content: a page's further tiles stand in it.") : o.said || "");
      if (k === "steps") nameStart(0);                                  // its first step's name typed at once (step S14b)
    }
    function zoomBy(d) {
      var now = Math.round(E.ppi / 96 * 100), next = d > 0 ? ZOOMS.filter(function (z) { return z > now; })[0] : ZOOMS.filter(function (z) { return z < now; }).pop();
      if (next) { E.zoom = next; layout(true); }
    }

