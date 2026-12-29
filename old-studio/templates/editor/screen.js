    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: build, ctxNow, deckNow, dkTitle, drawDoc, endDo, firstFocus, flash, histSaid, keptSig, layout, litMore, miniLate, onCore, onHist,
      onResize, onSelChange, paintStrip, paintTop, roleObj, roleWords, say, sayOwn, slideNew, stripItems, stripKey, unsay, wordsOf
    uses head.js: barKind, bringIn, C, CANVASES, CARRY (set), chosen, colon, coreHeld, coreOn, cv, DIR_IC, DKE, docName, E, eff, el, ffOf, files,
      finish, flush, fromFile, gridKey, gridOn, histStep, IC, icon, keepFirst, look, o, O_DASH, objOf, P, partChanged, partClean, placeName, PPT,
      prefsPut, preview, PX, railAsk, railChip, railTools, redo, shutNow, SL, SL_IC, T, TB_IC, TH, titleOf, TOOLS, undo, upNow
    uses dash.js: dashTake, handMade, paintDash
    uses hero.js: heroGrip, heroMid, heroRail
    uses insert.js: acts, chipDrag, paintTools, pick, toolSet, zoomBy
    uses drawing.js: drawAll, drawOver, pageNow, paintCorner, rulers, rulersMenu, rulersSet
    uses gestures.js: gestures, layBuild, layersSet, paintLayers
    uses typing.js: brushTop, onKeysAt, selRead, typeEnd, wordsOn
    uses tables.js: onClip
    uses tabletools.js: cellWords
    uses steps.js: away, MENU, menuAt, menuShut, onKey, outer
    uses saynotes.js: ntOpen, ntPaint
    uses timeline.js: tlPaint
    uses figin.js: figBar
    uses ends.js: endIsOff, endMade, endOff, endTake, paintEnd, playEnd, slideActs, upMini, upView
    uses sections.js: isTheme, onOv, ovLay, pageMini, sectBuild, sectPaint
    uses panel.js: paintHead, paintPanel
    uses dashpanel.js: dashPanel, dFresh
    uses dashtable.js: dtLay
    uses pastein.js: outerClip
    */
    // ---- the screen
    function build() {
      var p = E.pref;
      var SLD = E.mode === "slide" || !!E.dk;                       // a presentation's own cover or closing stands in a slide's frame
      var L = E.layer = el("div", { "data-dash": E.dash ? "" : null, "data-hero": E.hero ? "" : null, class: "ed", id: "ed", role: SLD ? "region" : "dialog", "aria-modal": SLD ? null : "true", "aria-label": colon(T(E.dash ? "Dashboard" : SLD ? "Slide" : "Design theme"), docName()), "data-mode": SLD ? "slide" : E.mode, "data-end": E.dk ? E.which : null });
      function ib(id, ic, tip, fn, cls) { var b = el("button", { type: "button", class: "ib" + (cls ? " " + cls : ""), id: id, title: tip, "aria-label": tip }, [icon(ic)]); if (fn) b.addEventListener("click", fn); return b; }
      // the top line
      // the way back: a theme's to the list of themes (or to the slide it was opened from), a slide's to the section it stands in
      // a slide of one's own: its address reads again (plan step S12b: Done and Back return to the read view; the screen was a state
      // over that address)
      function leave() {
        if (E.dash) { if (O_DASH.back) O_DASH.back(); return; }
        if (!SLD) { if (o.back) o.back(); else if (TH.open) TH.open(); return; }      // a theme: where it was opened from, by Done and by the arrow alike (step TH-C, observation 475)
        SL.read(E.key);
      }
      var back = ib("ed-back", IC.back, SLD && !E.ht ? "Back" : (E.ht || o).back ? "Back to the slide" : "Back to Design themes", function () { finish(false, leave); });      // a theme's section Hero leaves as the theme does (step DT2)
      E.docName = el("b", { class: "ed-doc", translate: E.name ? "no" : null, text: docName() });
      E.savedEl = el("span", { class: "ed-saved", id: "ed-saved", role: "status", "aria-live": "polite" });
      E.undoB = ib("ed-undo", IC.undo, "Undo (Ctrl+Z)", undo); E.redoB = ib("ed-redo", IC.redo, "Redo (Ctrl+Shift+Z)", redo);
      // Copy the look, beside Undo and Redo (round step R3; the owner's observation 52: "one click and the next thing pressed takes the look;
      // a double click keeps it on until Escape"): pressed again while it is on, it lets go
      E.paintB = ib("ed-paint", IC.brush, "Copy the look (a double click keeps it on)", function (e) { brushTop(e.detail >= 2); });
      E.layB = ib("ed-layers-b", IC.layers, "Everything on this page", function () { layersSet(!E.layOn); });      // the list of everything on the page (round step R16)
      E.rulB = ib("ed-rulers", IC.rulers, "Rulers", function () { rulersSet(!p.rulers); });      // at one with the corner's switch (plan step S15b)
      E.gridB = ib("ed-grid", IC.grid, "Grid", function () { p.grid[gridKey()] = !p.grid[gridKey()]; prefsPut(p); paintTop(); drawOver(); });
      E.sampB = ib("ed-sample", IC.sample, "Sample content", function () { p.sample = !p.sample; prefsPut(p); paintTop(); drawAll(); });
      // a dashboard's screen has neither (its top line shows none: `.ed[data-dash]` of shell.css); said on the buttons too, so that a
      // phone's three dots, which hold a key for every button the screen has, hold none for them (step WK-A, decision 10041)
      E.rulB.hidden = E.gridB.hidden = !!E.dash;
      var prev = el("button", { type: "button", class: "tb", id: "ed-preview", title: T(E.dk ? "Preview: the presentation, from this page" : SLD ? "Preview: this slide as it presents" : "Preview: what this theme designs, with sample content") }, [icon(IC.play), el("span", { text: "Preview" })]);
      prev.addEventListener("click", preview);
      var done = el("button", { type: "button", class: "tb pz-go", id: "ed-done", text: "Done" }); done.addEventListener("click", function () { finish(false, leave); });
      E.panB = ib("ed-panel-b", IC.panel, "Properties", function () { p.panel = !p.panel; prefsPut(p); paintTop(); E.pane.classList.remove("up"); E.pane.classList.toggle("off", !p.panel); E.pane.inert = !p.panel; if (E.hero) heroMid(); layout(true); }, "ed-pnb");
      // no Help icon on the top line (step CS1, observation 401: "Off the bar on every page", the editing screen's top line included): the ?
      // key and F1 open the manual over the screen
      // a phone (step PHN7, observation 356: "on the top row, there are too many icons to scroll"): the top line keeps Back, the name,
      // Undo, Redo (observation 359 (a), "Back on the top line"), Properties, ⋯ and Done; ⋯ opens the one sheet from below with the line's other buttons as keys (`phoneMore`)
      E.findB = P.deckfind ? ib("ed-pfind", TB_IC.find, "Find and replace", function () { P.deckfind.open(true); }) : null;      // stands in the ⋯ sheet of a phone alone
      E.phmB = PORTAL.phoneSheet ? ib("ed-phm", IC.more, "More", phoneMore, "ed-phmb") : null;
      if (E.phmB) { E.phmB.setAttribute("aria-haspopup", "dialog"); E.phmB.setAttribute("aria-expanded", "false"); }
      // on a narrow window the strip folds away: the three canvases are a row of buttons in the top line
      E.canv = SLD ? el("div", { class: "seg ed-canv ed-deckrow", id: "ed-deckrow", role: "group", "aria-label": "Presentation" }) : el("div", { class: "seg ed-canv", role: "radiogroup", "aria-label": "This theme" }, CANVASES.map(function (w) {
        var b = el("button", { type: "button", class: "seg-b", role: "radio", "data-v": w[0], id: "ed-canv-" + w[0] }, [el("span", { text: w[1] })]);
        b.addEventListener("click", function () { if (endIsOff(w[0])) { endOff(w[0], false); return; } if (E.which !== w[0]) { playEnd(); E.which = w[0]; E.sel = []; if (E.tool === "box" && w[0] !== "main") E.tool = ""; paintStrip(); paintTop(); layout(false); drawAll(); paintPanel(); } }); return b;
      }));
      // where the slide stands: its presentation or its section, whose name is typed here (plan step S12b: "a presentation's name is
      // typed in the top line of the editor"; a section's too, kept where the pencil kept it); a theme: the list of themes
      E.kick = el("span", { class: "ed-kick", text: SLD ? "" : "Design themes" });
      E.kickIn = SLD ? el("input", { type: "text", class: "ed-kin", id: "ed-ctx-name", maxlength: "80", translate: "no", spellcheck: "false", autocomplete: "off", hidden: "" }) : null;
      if (E.kickIn) {
        // the one rule of naming (step EN4): a field that always stands, its keys and ends PORTAL.inplace's
        P.inplace.field(E.kickIn, { max: 80,
          keep: function (v) { var c = ctxNow(); if (!c || !SL.ops.rename(c.key, v)) return false; E.stripSig = ""; paintStrip(); say(c.kind === "deck" ? "The presentation is renamed." : "The section is renamed."); return true; },
          empty: say, done: paintKick });
        E.kickIn.addEventListener("input", kickFit);
      }
      // the slide's own actions as icons on the top line, each named on hover (step N3; the owner's observation 81: "Remove from the
      // sidebar and move them to the top row as icons. With mouse over, show the description"): Download, Duplicate
      // and Remove. In a window narrower
      // than 1180 pixels they fold into one More button, whose menu's lines do the same
      // a dashboard (plan step U1): the trail's first step leads home, "Your documents", as from a slide that stands in no section
      if (E.dash) { E.kick.id = "ed-kick-home"; E.kick.setAttribute("role", "link"); E.kick.tabIndex = 0; E.kick.classList.add("ed-klink");
        var home = function () { finish(false, function () { location.hash = "#home"; }); };
        E.kick.addEventListener("click", home); E.kick.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); home(); } }); }
      var acts = E.hero ? [] : SLD && !E.dk && !E.dash ? slideActs() : [];      // the band has no slide's actions (no Present, Download, Duplicate, Remove)
      var top = el("header", { class: "ed-top" }, [back, el("nav", { class: "ed-crumbs", "aria-label": "Where you are" }, [E.kick, E.kickIn, icon(IC.chev), E.docName]), el("span", { class: "ed-grow" }),
        E.savedEl, E.undoB, E.redoB, E.paintB, E.layB, E.rulB, E.gridB, E.sampB].concat(acts.length ? [el("span", { class: "ed-vr ed-avr", "aria-hidden": "true" })] : [], acts, [el("span", { class: "ed-vr", "aria-hidden": "true" }), prev, E.phmB, done, E.panB].filter(Boolean)));
      E.top = top;
      // the strip of the theme's three canvases, each a live drawing
      E.stripL = el("ol", { class: "ed-sl" }); E.stripL.addEventListener("contextmenu", function (e) { if (E.mode === "slide") stripGround(e); }); stripDrags();
      // a double click on a slide's name under its drawing names it in place (step RN1, observation 302): read as two clicks on the same
      // name, because a first click that opens another slide draws the strip again and the browser's own double click is then lost
      // the strip is never drawn anew between a press on it and its click: a name typed in the panel is kept as its field is left, by that very press, and the tile pressed went before its
      // click (step PN2d; observation 546). What was asked meanwhile is drawn once the press is over
      E.stripL.addEventListener("mousedown", function () {
        var over = function () { window.removeEventListener("mouseup", over, true); window.removeEventListener("dragend", over, true); setTimeout(function () { var late = E.stripLate; E.stripIn = false; E.stripLate = false; if (late && !E.shut) paintStrip(); }, 0); };
        E.stripIn = true; window.addEventListener("mouseup", over, true); window.addEventListener("dragend", over, true);
      });
      E.stripL.addEventListener("click", function (e) {
        var t = e.target && e.target.closest ? e.target.closest(".ed-tn") : null, li = t ? t.closest("li[data-key]") : null, k = li && E.stripL.contains(li) ? li.getAttribute("data-key") : "", now = Date.now(), L = E.tnLast;
        E.tnLast = k && E.mode === "slide" ? { k: k, t: now, x: e.clientX, y: e.clientY } : null; if (!E.tnLast) return;
        if (L && L.k === k && now - L.t < 500 && Math.abs(L.x - e.clientX) < 8 && Math.abs(L.y - e.clientY) < 8 && coreOn("dashname")) { E.tnLast = null; slNameRen(k); }      // Rename by a double click, a switch of Admin Control (step AF-A)
      }, true);
      // a slide's strip holds its presentation's slides (never the theme's cover and closing pages: observation 13a); a slide alone has none
      E.stripH = el("h3", { class: "ed-sh", text: SLD ? "" : "This theme" }); E.stripF = SLD ? el("div", { class: "ed-sf" }) : el("p", { class: "ed-hint", text: "Every content slide wears the main page." });
      E.stripC = SLD ? el("p", { class: "ed-sc", id: "ed-sc", role: "status", hidden: "" }) : null;
      var strip = E.strip = el("aside", { class: "ed-strip", id: "ed-strip", "aria-label": SLD ? "Slides" : "This theme" }, [E.stripH, E.stripC, E.stripL, E.stripF]);
      // the room: the banner, the slide with its rulers, its drawing and what is chosen on it; the insert bar
      E.room = el("main", { class: "ed-room", id: "ed-room" });
      E.scroll = el("div", { class: "ed-scroll" }); E.space = el("div", { class: "ed-space" });
      E.wrap = el("div", { class: "ed-wrap", id: "ed-wrap" });
      E.rx = el("div", { class: "ed-rx", "aria-hidden": "true" }); E.ry = el("div", { class: "ed-ry", "aria-hidden": "true" }); E.rc = el("button", { type: "button", class: "ed-rc", id: "ed-rcorner", "aria-haspopup": "dialog", "aria-expanded": "false" }); E.rc.addEventListener("click", rulersMenu);
      E.frame = el("div", { class: "ed-frame" }); E.host = el("div", { class: "ed-slide", id: "ed-slide" }); E.frame.appendChild(E.host);
      E.upL = el("div", { class: "ed-up", id: "ed-up", "aria-hidden": "true", hidden: "" }); E.frame.appendChild(E.upL);      // a slide from the theme's own file, drawn as a presentation draws it
      var sr = E.host.attachShadow({ mode: "open" }), css = document.getElementById("css-portal");
      P.sheets.put(sr, "base", css ? css.textContent : ""); E.draw = el("div", { class: "ed-draw" }); sr.appendChild(E.draw);
      if (SLD && P.shell.dress) P.shell.dress(sr);                    // a slide's live charts look as where the slide is read (a short choice a row of buttons)
      if (P.shell && P.shell.lang && P.shell.lang.root) P.shell.lang.root(sr);
      E.over = el("div", { class: "ed-over", id: "ed-over", tabindex: "-1", "aria-label": "The slide: click a thing to choose it" });
      E.tip = el("div", { class: "ed-tip", id: "ed-tip", role: "status" });
      E.wrap.appendChild(E.rx); E.wrap.appendChild(E.ry); E.wrap.appendChild(E.rc); E.wrap.appendChild(E.frame); E.wrap.appendChild(E.over); E.wrap.appendChild(E.tip);
      if (E.hero) E.wrap.appendChild(heroGrip());                     // the band's height, dragged at its foot (observation 458)
      E.space.appendChild(E.wrap); E.scroll.appendChild(E.space); E.room.appendChild(E.scroll); layBuild();
      // a new theme's first visit says where it starts (put away for good on this device)
      if (E.fresh && !p.banners["new"]) {
        var bx = ib("ed-banner-x", IC.x, "Put this away", function () { p.banners["new"] = 1; prefsPut(p); E.banner.remove(); E.banner = null; layout(true); }, "ed-bx");
        E.banner = el("div", { class: "ed-banner", id: "ed-banner", role: "note" }, [icon(IC.spark), el("span", { text: "A new theme starts in the house look. Change anything here: its cover, its main slide and its closing are yours." }), bx]);
        E.space.appendChild(E.banner);
      }
      // a theme that kept a slide template of its own before plan step D2: its places and the look of its titles were frozen into its main
      // page (carried, step S9); said once, until its cross puts it away for this theme on this device
      if (!E.banner && E.tpl && p.banners.tpl.indexOf(E.id) < 0) {
        var tx = ib("ed-tpl-x", IC.x, "Put this away", function () { p.banners.tpl.push(E.id); prefsPut(p); E.banner.remove(); E.banner = null; layout(true); }, "ed-bx");
        E.banner = el("div", { class: "ed-banner", id: "ed-tpl-banner", role: "note" }, [icon(IC.spark), el("span", { text: "This theme had a slide template; templates are no longer used. Its places and colours are kept; upload its cover and closing to keep those." }), tx]);
        E.space.appendChild(E.banner);
      }
      // a cover or a closing page: designed from scratch, or a presentation file of the theme's own (a row of two buttons over the slide, as
      // the mock has it; the panel holds the file itself)
      // its file comes through the one Bring in window (step OL-4)
      E.endPick = function () { bringIn({ from: "end", makes: [{ id: "slides", accept: PPT, takes: "A presentation file" }], done: function (f) { if (f) endTake(f).then(null, function (x) { say(x && x.message || "This file could not be read."); }); } }); };
      E.endSeg = el("div", { class: "seg", role: "radiogroup" }, [["scratch", "Design from scratch", IC.pencil], ["upload", "", IC.fileup]].map(function (o) {
        var b = el("button", { type: "button", class: "seg-b", role: "radio", "data-v": o[0], id: "ed-end-" + o[0] }, [icon(o[2]), el("span", { text: o[1] })]);
        b.addEventListener("click", function () { endMade(o[0]); }); return b;
      }));
      E.endSw = el("div", { class: "ed-endsw", id: "ed-endsw", hidden: "" }, [E.endSeg]);
      E.space.appendChild(E.endSw);
      // the insert bar: the component kinds' chips (the owner's choice), the tool in use lit; Ask Madav, soon; the zoom. Where the room
      // the panel leaves free is narrower than the bar, the last chips fold into More, each chip keeping its 64 (fitBar, decision 4865)
      E.bar = el("div", { class: "ed-bar", id: "ed-bar", role: "toolbar", "aria-label": "Insert" }); E.tools = [];
      // which chips, in which order, is the rule of values PORTAL.inserts.bar (plan step U2): a slide's (since step N13 the Logo chip stands
      // on a slide too), a cover's or a closing's (no table, chart or step strip), a dashboard's (Text, Table, Chart, Steps: the owner's
      // observation 94); the screen draws them, each by its icon over its word
      E.moreB = el("button", { type: "button", class: "ed-tool ed-more", id: "ed-tool-more", hidden: "hidden", title: T("More"), "aria-haspopup": "menu", "aria-expanded": "false" }, [el("span", { class: "ed-chip" }, [icon(IC.more)]), el("span", { class: "ed-tw", text: "More" })]);
      E.moreB.addEventListener("click", more);
      // the chip's word is its own (plan step L2, observation 143: "Shorter words"): a no-break space keeps it apart from the full words, so
      // French and Spanish say "Madav" on the chip alone (its icon says the rest; its tooltip and More's menu keep "Ask Madav" whole)
      // its icon the app's own mark, the M (plan step RL1, observation 282: "Madav.ai icon should be Madav M logo"): `railAsk`
      var ask = E.askB = railAsk("ed-ask");
      ask.addEventListener("click", function () { say("Ask Madav: soon"); });      // the first to fold into More: it does nothing yet
      E.zoomF = el("button", { type: "button", class: "ed-zf", id: "ed-zoom", title: T("Fit the slide"), "aria-label": T("Zoom: fit the slide") });
      E.zoomF.addEventListener("click", function () { E.zoom = 0; layout(true); });
      E.vr2 = el("span", { class: "ed-vr ed-vr-b", "aria-hidden": "true" });
      E.bar.appendChild(E.moreB); E.bar.appendChild(el("span", { class: "ed-vr ed-vr-b", "aria-hidden": "true" })); E.bar.appendChild(ask); E.bar.appendChild(E.vr2);
      E.bar.appendChild(el("span", { class: "ed-zoom" }, [ib("ed-zoom-out", IC.minus, "Smaller", function () { zoomBy(-1); }), E.zoomF, ib("ed-zoom-in", IC.plus, "Larger", function () { zoomBy(1); })]));
      barTools(); figBar();
      E.room.appendChild(E.bar); E.room.appendChild(E.canv);
      if (E.dash) { E.dashN = el("div", { class: "ed-dash", id: "ed-dash" }); E.room.insertBefore(E.dashN, E.bar); }      // the stage of a dashboard: the dashboard itself, at its own width (plan step U1)
      // the Properties panel
      E.pane = el("aside", { class: "fl-pane ed-pane" + (p.panel ? "" : " off"), id: "ed-pane", "aria-label": "Properties" }); E.pane.inert = !p.panel;
      // on a phone the panel is a low sheet under the slide (observation 359 (c), chosen "Sheet low, pull up"): its grabber or head pulled
      // up, or the grabber tapped, raises it over the slide; let down it is low again, and let down from low it shuts as Properties does.
      // The slide is laid out for the low sheet (`E.paneLow`), so it keeps its size while the sheet stands up
      if (P.phoneSheet && P.phoneSheet.grab) {
        var paneUp = function (up) { if (up === E.pane.classList.contains("up")) return; if (up) E.paneLow = E.pane.offsetHeight; E.pane.classList.toggle("up", up); };
        var paneG = P.phoneSheet.grab(E.pane, { head: ".ed-ph, .fl-ph", drop: function (d, t, v) {
          if (Math.abs(d) < 6) { if (t === paneG) paneUp(!E.pane.classList.contains("up")); return; }
          if (d < -24) paneUp(true); else if (d > 24 && E.pane.classList.contains("up")) paneUp(false); else if (d > E.pane.offsetHeight / 3 || (d > 12 && v >= P.phoneSheet.FLICK)) E.panB.click();      // a quick flick down from low shuts it too (observation 365)
        } });
      }
      L.appendChild(top); L.appendChild(strip); L.appendChild(E.room); L.appendChild(E.pane);
      if (isTheme() || E.ht) sectBuild(L);                            // a design theme's rail of sections (step DT1), kept at the left of its section Hero (step DT2)
      dividers(L);
      if (o.old) { var held0 = o.old; o.old = null; E.nmRen = held0.getAttribute("data-nmren") || ""; if (E.nmRen) L.setAttribute("data-nmren", E.nmRen); if (held0.parentNode) held0.remove(); L.classList.add("in"); E.swapped = true; }      // over the screen that was open on another slide: there at once
      (document.body || document.documentElement).appendChild(L);
      if (E.dash || E.mode === "slide") E.grip = handMade(window, function () { return !!P.reorder && P.reorder.on(); });      // what a person holds, asked before newer figures are drawn (F535)
      if (E.dash) dashTake();
      if (SLD && SL.hist && SL.hist.listen) { SL.hist.listen(onHist); E.histOn = true; }
      paintStrip(); paintTop(); paintPanel(); ntPaint();
      ["copy", "cut", "paste"].forEach(function (n) { L.addEventListener(n, onClip); });      // a table's cells, as text with tabs (step S13a)
      L.addEventListener("keydown", onKey); document.addEventListener("keydown", outer, true); document.addEventListener("paste", outerClip, true); document.addEventListener("pointerdown", away, true); window.addEventListener("resize", onResize); document.addEventListener("selectionchange", onSelChange); document.addEventListener("focusin", onKeysAt); document.addEventListener("focusout", onKeysAt); document.addEventListener("portal:core", onCore);
      if (window.ResizeObserver) { E.ro = new ResizeObserver(function () { layout(false); }); E.ro.observe(E.room);
        Array.prototype.forEach.call(E.endSeg.children, function (b) { E.ro.observe(b); }); }      // the switch's words, put into the language in use after it was placed, place it again
      gestures();
      if (E.hero) { heroMid(); if (P.tabletNav && P.tabletNav.addEventListener) { E.hMq = function () { if (!E.shut) heroMid(); }; P.tabletNav.addEventListener("change", E.hMq); } }
    }
    function onResize() { layout(false); }
    // ---- the dividers (step N6; the owner's observation 80, the mock's section 8): the app's one divider (PORTAL.divider) between the
    // strip and the room, and between the room and the panel. The strip goes narrower, its drawings smaller (`--ed-thk`), and dragged
    // fully to the left it is put away, a small handle at the edge bringing it back; the panel goes wider up to about half the window,
    // never narrower than today's 380 pixels (its rows widen with it: panel.js). Today's widths are the default; this device keeps
    // them (portal.dividers). On every editing screen; no strip and its divider below 1180 pixels, no divider on a phone
    function dividers(L) {
      var STRIP_W = isTheme() ? 188 : 192 /* a theme's: its small pages exactly, so the insert bar stands whole beside the rail at 1440 (step DT1) */, PANE_W = 380, DV = P.divider, SLD = E.mode === "slide" || !!E.dk; if (!DV) { E.pw = PANE_W; return; }
      E.sback = el("button", { type: "button", class: "ed-sback", id: "ed-sback", title: T(SLD ? "Show the slides" : "Show the pages"), "aria-label": T(SLD ? "Show the slides" : "Show the pages") }, [icon(IC.chev)]);
      E.sback.addEventListener("click", function () { if (E.dvS) E.dvS.set(STRIP_W); });
      E.dvS = DV({ name: "editor-strip", side: "before", label: T(SLD ? "Width of the slides" : "Width of the pages"), now: function () { return STRIP_W; }, min: 120, max: STRIP_W, away: true,
        apply: function (w, away) { var sw = away ? 14 : w || STRIP_W; L.style.setProperty("--ed-sw", sw + "px"); L.style.setProperty("--ed-thk", String(Math.round((sw - 48) / (STRIP_W - 48) * 1000) / 1000)); L.classList.toggle("ed-saway", !!away); } });
      E.dvS.el.classList.add("ed-dvs"); E.dvS.el.id = "ed-dv-strip";
      // the panel's width: the one side panel's (PORTAL.sidePane, step AS1), as the assistant's and the front page's panels have it
      E.dvP = P.sidePane({ pane: E.pane, host: L, name: "editor-panel", prop: "--ed-pw", min: PANE_W, label: T("Width of the panel"), then: function (w) { E.pw = w; if (E.wrap && L.isConnected) layout(false); } });
      E.dvP.el.classList.add("ed-dvp"); E.dvP.el.id = "ed-dv-panel";
      L.appendChild(E.sback); L.appendChild(E.dvS.el); L.appendChild(E.dvP.el);
    }
    // the words chosen while a text is typed (kept while the panel is used): the panel shows their look
    function onSelChange() { var T0 = E.typing; if (!T0 || !T0.ed) return; var r = selRead(); if (!r || (T0.sel && r.a === T0.sel.a && r.b === T0.sel.b)) return; var was = wordsOn() || cellWords(); T0.sel = r; if (E.panel && (was || wordsOn() || cellWords())) { E.panel.paint(); paintHead(chosen()); } }
    // what is said on this screen is the one message at the foot, over the insert bar (PORTAL.said, step EN9): its Undo comes by itself
    // where the words follow a step of this document (its line's `back`), or as the place says it (`act`: "undo", "redo", or a way on
    // { id, words, fn, also }); gone with this screen
    function say(t, o) {
      var a = o && o.act || "", ways = a && typeof a === "object" ? [a].concat(a.also ? [a.also] : []) : [];
      E.sayDo = a; E.sayN = P.said.say(o && o.own ? t : T(t), { as: "edit", own: !!(o && o.own), ms: o && o.ms, undo: a === "undo" ? undo : a === "redo" || (o && o.undo === false) ? false : null, redo: a === "redo" ? redo : null, acts: ways.map(function (w) { return { id: w.id, words: T(w.words), fn: w.fn }; }) });
    }
    // a sentence put together here of the app's words, said already (`T`), and a name beside them: nothing of it is put into the language again (step HF11, F587)
    function sayOwn(t, o) { say(t, Object.assign({ own: true }, o)); }
    function unsay() { if (E.sayN) P.said.hush(E.sayN); E.sayN = 0; E.sayDo = ""; }      // what was said no longer holds (another step was taken since)
    // what was just done with slides (the shell says it: "2 slides deleted"), with its way back on the same line; and the strip, the
    // top line and the panel as they stand after it
    function histSaid(fresh) {
      var H = SL && SL.hist, sd = H ? H.said() : null; if (!sd || !sd.text || E.shut) return;
      if (fresh && !(sd.at && Date.now() - sd.at < 1500)) return;      // a screen that opens says only what brought it here
      say((sd.was ? sd.was + ": " : "") + sd.text, { act: sd.undo ? "undo" : sd.redo ? "redo" : "", ms: 6000 });
    }
    function onHist() {
      if (E.shut || !E.layer) return;
      // a presentation's own cover or closing whose page changed under the screen (the theme's page taken again, or that step taken
      // back): the screen opens on it afresh, with the theme it comes from now
      if (E.dk) { var at0 = DKE.at(E.key), raw = at0 && !at0.off ? DKE.raw(E.dk.id, E.which) : null; if (raw && JSON.stringify(raw) !== E.dkWas) { keepFirst(); var k0 = E.key; if (E.carry) CARRY = { k: k0, b: E.lineB }; clearTimeout(E.t); E.t = 0; shutNow(true, function () { SL.edit(k0); }, false); return; } }
      // a slide replaced from a file, or that step taken back (step N13): what is kept is no longer what the screen holds, so it
      // opens afresh on the slide as it is kept now
      if (E.mode === "slide" && E.keptSig && SL.get(E.sid) && keptSig() !== E.keptSig) { keepFirst(); var k1 = E.key; if (E.carry) CARRY = { k: k1, b: E.lineB }; clearTimeout(E.t); E.t = 0; shutNow(true, function () { SL.edit(k1); }, false); return; }
      if (E.dash) { var dsd = ""; try { dsd = O_DASH.api.said() || ""; } catch (x) {} if (dsd && dsd !== E.dSaid) say(dsd); E.dSaid = dsd;      // what the tabs beside the title did, said on the top line too (plan step DT1)
        dFresh(); paintStrip(); paintTop(); dashPanel(); if (E.tlOn || E.tlH) tlPaint(); return; }      // a dashboard drew itself again, a tile was chosen, or a step of its line was taken (plan steps U1 and U3)
      if (E.mode === "slide" && E.pgAt !== JSON.stringify(pageNow())) drawAll();      // a slide before it hidden or shown: its number as the strip counts it (step PS1)
      E.stripSig = ""; paintStrip(); paintTop(); if (!(SL.hist.far && SL.hist.far() && P.inplace && P.inplace.wait(E.pane, function () { if (!E.shut) { E.panelKind = ""; paintPanel(); } }))) { E.panelKind = ""; paintPanel(); } ntPaint(); histSaid(false);      // a field of the panel in hand while another tab made a slide: the panel once it is let go
    }
    // a screen that opens takes the keys, but not from the bar that finds: it led here while its word is typed (step PS1)
    function firstFocus() { if (!(P.deckfind && P.deckfind.typing())) E.over.focus({ preventScroll: true }); }
    function keptSig() { var s9 = SL.get(E.sid) || {}; return JSON.stringify([s9.title, s9.lead, s9.theme || "", SL.canvas(E.sid)]); }
    // a state that turns bad is also said at the foot in a narrow window (a wide one keeps it in words on the top line)
    function flash(t) { if (window.innerWidth <= 900) say(t, { undo: false }); paintTop(); }
    // the top line: the state of what is kept as an icon (kept, being kept, not kept) and its words; in a window of 900 px or less the
    // icon alone stands on the line (its words for a screen reader and on hover)
    function paintTop() {
      if (!E.savedEl) return;
      var un = O_DASH && O_DASH.api && O_DASH.api.kept ? O_DASH.api.kept() : "", st = un || E.state === "bad" ? "bad" : E.state === "saving" ? "busy" : "ok", s = st === "busy" ? T("Saving…") : st === "bad" ? colon(T("Not saved"), T(un || E.why)) : T("Saved");      // a dashboard is kept by its engine, which says whether it is
      // written only when what it says changed (plan step PF2: every change paints the top line, and each rewriting had the row's fit measured again)
      var sv = st + "|" + s, svSame = E.savedSig === sv && !!E.savedEl.firstChild; E.savedSig = sv;
      if (!svSame) { E.savedEl.textContent = ""; E.savedEl.appendChild(icon(st === "bad" ? IC.warn : st === "busy" ? IC.busy : IC.check)); E.savedEl.appendChild(el("span", { class: "ed-sw", text: s })); }
      E.savedEl.classList.toggle("bad", st === "bad"); E.savedEl.classList.toggle("st-bad", st === "bad"); E.savedEl.classList.toggle("st-busy", st === "busy"); E.savedEl.title = s;
      var hc = (E.mode === "slide" || E.dk) && SL.hist ? SL.hist.can() : { undo: false, redo: false };      // steps done with slides on this page of slides are steps of the same line
      E.undoB.disabled = !E.line.can().undo && !hc.undo && !(E.typing && E.typing.line && E.typing.line.can().undo); E.redoB.disabled = !E.line.can().redo && !hc.redo && !(E.typing && E.typing.line && E.typing.line.can().redo);
      [[E.rulB, E.pref.rulers], [E.gridB, gridOn()], [E.sampB, E.pref.sample], [E.panB, E.pref.panel]].forEach(function (x) { x[0].classList.toggle("on", !!x[1]); x[0].setAttribute("aria-pressed", String(!!x[1])); });
      E.sampB.hidden = E.which !== "main" || onOv(); sectPaint(); paintTools(); paintEnd(); paintCorner();
      if (E.mode !== "slide" && !E.dk) Array.prototype.forEach.call(E.canv.children, function (b) {
        var v = b.getAttribute("data-v"), on = v === E.which, off = endIsOff(v), tx = off ? (v === "cover" ? "Add a cover page" : "Add a closing page") : v === "cover" ? "Cover page" : v === "main" ? "Main page" : "Closing page";
        b.classList.toggle("on", on); b.classList.toggle("ed-off", off); b.setAttribute("aria-checked", String(on));
        if (b.firstChild && b.firstChild.getAttribute("data-en") !== tx) { b.firstChild.textContent = tx; b.firstChild.setAttribute("data-en", tx); }
      });
      var dn = docName(); if (E.docName.textContent !== dn) E.docName.textContent = dn; if (E.docName.title !== dn) { if (E.dash || E.name) P.shell.lang.named(E.docName, dn); E.docName.title = dn; }      // written only when it differs (plan step PF2b) if (E.name) E.docName.setAttribute("translate", "no"); else E.docName.removeAttribute("translate"); E.layer.setAttribute("aria-label", colon(T(E.dash ? "Dashboard" : E.mode === "slide" || E.dk ? "Slide" : "Design theme"), docName()));
      if (E.mode === "slide" || E.dk) paintKick();
      paintLayers();
    }
    // the top line's first step: the presentation or the section the slide stands in, its name a field where it can be changed (not while
    // it is being typed); a slide in no section: "Your documents"
    function kickFit() { if (E.kickIn) E.kickIn.style.width = Math.max(4, Math.min(34, E.kickIn.value.length + 2)) + "ch"; }
    function paintKick() {
      if (!E.kick || !E.kickIn || document.activeElement === E.kickIn) return;
      if (E.ht) { E.kick.hidden = false; E.kickIn.hidden = true; var dt = T("Design themes"); if (E.kick.textContent !== dt) E.kick.textContent = dt; return; }      // a theme's section Hero stands where the theme does (step DT2)
      if (E.dash) { E.kick.hidden = false; E.kickIn.hidden = true; var yd = T("Your documents"); if (E.kick.textContent !== yd) E.kick.textContent = yd; return; }
      var c = ctxNow(), LB = P.shell.labels, can = !!c && c.can && (c.kind === "deck" || (LB && LB.canEdit && LB.canEdit())), name = c ? c.title : "";
      E.kick.hidden = can; E.kickIn.hidden = !can;
      if (can) { if (E.kickIn.value !== name) E.kickIn.value = name; kickFit(); var lab = T(c.kind === "deck" ? "Name of the presentation" : "Name of the section"); E.kickIn.setAttribute("aria-label", lab); E.kickIn.title = lab; }
      else { var up = E.dk ? "home" : SL.up(E.sid), t = c ? name : up === "home" ? T("Your documents") : P.shell.title(up); if (E.kick.textContent !== t) E.kick.textContent = t; if (c) E.kick.setAttribute("translate", "no"); else E.kick.removeAttribute("translate"); }
    }
    // ---- a slide's strip (plan step S12b; the owner: "all the pages are shown on the left side. In the center, you have the page, and
    // on the right side, you have the right bar for editing, like a presentation program"): every slide of the page of slides this one belongs to
    // (the shell says which: its presentation, else the section it stands in), drawn small, in order, each from its canvas; the one
    // being made lit and drawn as it stands now. A click opens another in the
    // screen (what is pending is kept first; the screen moves on without closing: the shell's `slides.edit`); Ctrl or Shift and a
    // click choose several (the app's one rule of selection, PORTAL.sorter.pick), which Delete removes with no question, Ctrl+D
    // duplicates and Ctrl+C and Ctrl+V copy and paste, each one step of Undo (the shell's `slides.ops`); a drag or Alt and the arrows
    // put a slide elsewhere; in a presentation its cross takes one out. Under them
    // New slide, Rename and, for a presentation brought in from a file, Changes. A slide that stands in no section has no strip.
    // In a window narrower than the strip's, the way to the slide before and after stands over the slide
    function deckNow() { var D = P.shell.decks; return D && D.deckOf ? D.deckOf(E.sid) : null; }
    function ctxNow() { var O = SL && SL.ops, k = O && O.key ? O.key(E.key) : ""; if (k) E.ctxK = k; return E.ctxK && O ? O.ctx(E.ctxK) : null; }      // the page of slides it belongs to (kept while the slide itself is gone: deleted, the screen moves on)
    function stripItems(c) { return c ? c.items.filter(function (it) { return it.kind === "slide"; }) : []; }
    // a presentation's own cover and closing in the strip (plan step S12d): first and last, drawn small, never chosen with the slides, put
    // elsewhere, duplicated or copied; a click opens one in the screen, Delete (or its menu) deletes it, its menu takes the theme's page
    // again; the theme's page is added from the strip's foot (step FX25)
    function stripEnds(c) { return c && c.kind === "deck" ? c.items.filter(function (it) { return it.kind === "end"; }) : []; }
    function endMiniNow() {                                           // the page being made, as it stands now (as a theme's strip draws its cover or closing)
      var w = E.which, f = upNow(w), PS = P.shell && P.shell.present, mini = f && fromFile(w) ? upMini(w, 144) : f && PS && PS.thumb ? PS.thumb(upView(w, f), w, 144, titleOf(), false, C.size(look())) : null;
      return mini || C.mini({ theme: drawDoc(), which: w, colours: eff(), files: files(), words: wordsOf(w, true) }, 144, { now: true });
    }
    function endDo(what, it) {
      var c = ctxNow(); if (!c || !c.can || !DKE) return;
      flush().then(function () {
        if (E.shut) return;
        var ok = what === "remove" ? !!SL.ops.remove([it.key], c.key) : !!DKE.again(it.key, c.key);
        if (ok && !E.shut) { E.line.push(histStep()); paintTop(); }      // a step of this screen's line of Undo, in its order
      });
    }
    // "Add cover slide" and "Add closing slide" (step FX25, observation 492): the shell does it and says it (`decks.ends.add`); what was
    // added is chosen, its screen open
    function endAdd(w) {
      var c = ctxNow(); if (!c || !c.can || !DKE) return;
      flush().then(function () { return E.shut ? "" : DKE.add(c.key, w); }).then(function (key) { if (!key || E.shut) return; E.line.push(histStep()); E.ssel = null; paintTop(); SL.edit(key); });
    }
    function endMenu(x, y, it) {
      var items = [];
      if (it.key !== E.key) items.push({ k: "open", t: "Open", ic: IC.pencil, fn: function () { goKey(it.key); } });
      items.push({ k: "astheme", t: "As the theme has it", ic: IC.undo, fn: function () { endDo("theme", it); } });
      items.push(null);
      items.push({ k: "remove", t: "Delete", s: "Delete", key: true, ic: C.IC.remove, bad: true, fn: function () { endDo("remove", it); } });
      menuAt(items, { x: x, y: y }, { kind: "strip" });
    }
    function endLi(c, it) {
      var on = it.key === E.key, mini = on && E.dk ? endMiniNow() : DKE && DKE.mini ? DKE.mini(c.id, it.end, 144, { now: true }) : null;
      var b = el("button", { type: "button", class: "ed-th" + (on ? " on" : ""), id: "ed-de-" + it.end, "aria-current": on ? "page" : null, title: T(it.name) }, [el("span", { class: "ed-thv" }, mini ? [mini] : []), el("span", { class: "ed-tn", text: it.name })]);
      b.addEventListener("click", function () { goKey(it.key); });
      b.addEventListener("contextmenu", function (e) { if (!c.can) return; e.preventDefault(); endMenu(e.clientX, e.clientY, it); });
      b.addEventListener("keydown", function (e) {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (c.can && (e.key === "Delete" || e.key === "Backspace")) { e.preventDefault(); e.stopPropagation(); endDo("remove", it); return; }
        var li0 = b.parentNode, n = e.key === "ArrowUp" || e.key === "ArrowLeft" ? li0.previousElementSibling : e.key === "ArrowDown" || e.key === "ArrowRight" ? li0.nextElementSibling : null, nb = n ? n.querySelector(".ed-th") : null;
        if (nb) { e.preventDefault(); e.stopPropagation(); nb.focus(); }
      });
      var ct = it.end === "cover" ? P.shell.decks.counts(c.id) : null;      // the cover's number where the theme counts it ("On the cover", step PS1)
      return el("li", { "data-end": it.end, class: "end" }, [el("span", { class: "ed-n", "aria-hidden": "true", text: ct && ct.cover ? String(ct.cover) : "" }), b]);
    }
    function goKey(key) { if (key && key !== E.key) flush().then(function () { if (!E.shut) SL.edit(key); }); }
    function miniNow(width) {
      var c = cv(), own = {}, mine = [];
      (c.gone || []).forEach(function (id) { own[id] = { hide: 1 }; });
      (c.objs || []).forEach(function (q) { if (q.of !== "theme") mine.push(q); else if (partChanged(q)) { var x = partClean(q); if (x) own[q.id] = x; } });
      own.num = { hide: 1 };
      var t = (c.objs || []).filter(function (q) { return q.of === "theme" && q.k === "title"; })[0], l = (c.objs || []).filter(function (q) { return q.of === "theme" && q.k === "subtitle"; })[0];
      return C.mini({ theme: E.W.doc, slide: { title: t ? t.t || "" : "", lead: l ? l.t || "" : "", objs: mine, own: own, bg: (c.ground || {}).c, pic: (c.ground || {}).pic }, colours: eff(), files: files() }, width, { now: true, own: !E.W.same || !!(c.ground || {}).c, chart: E.sid && SL.small ? SL.small(E.sid) : null });
    }
    // what is chosen in the strip: the slide being made, and those Ctrl or Shift and a click added (each still there)
    function stripSel(c) { var ks = stripItems(c).map(function (it) { return it.key; }), sel = (E.ssel || []).filter(function (k) { return ks.indexOf(k) >= 0; }); if (sel.indexOf(E.key) < 0 && ks.indexOf(E.key) >= 0) sel.push(E.key); return ks.filter(function (k) { return sel.indexOf(k) >= 0; }); }
    function stripPaintSel() {
      var c = ctxNow(), sel = stripSel(c), many = sel.length > 1;
      Array.prototype.forEach.call(E.stripL.children, function (li) { var k = li.getAttribute("data-key"), on = many && sel.indexOf(k) >= 0; li.classList.toggle("sel", on); var b = li.querySelector(".ed-th"); if (b) b.setAttribute("aria-selected", String(sel.indexOf(k) >= 0)); });
      if (E.stripC) { E.stripC.hidden = !many; E.stripC.textContent = many ? T(sel.length + " slides chosen") : ""; }
    }
    function stripPick(key, e) {
      var c = ctxNow(), ks = stripItems(c).map(function (it) { return it.key; }), PK = P.sorter && P.sorter.pick;
      if (!PK || !c.can || !(e.ctrlKey || e.metaKey || e.shiftKey)) { goKey(key); return; }
      var r = PK(ks, stripSel(c), E.sanchor || E.key, key, { ctrl: e.ctrlKey || e.metaKey, shift: e.shiftKey });
      E.ssel = r.sel; E.sanchor = r.anchor; stripPaintSel();
    }
    // what is done with the slides chosen: kept first, then the shell's step (one step of Undo, said on the top line with its way back)
    // a new slide after this one: the strip's key by its card of layouts (step SL1), Ctrl+M at once (`once`, step PC1) -> could one be made here
    function slideNew(once) {
      var c = ctxNow(); if (!c || !c.can || (c.kind !== "deck" && !c.add)) return false;
      flush().then(function () {
        var was = SL.hist && SL.hist.at ? SL.hist.at() : 0;
        if (c.kind === "deck") SL.make({ deck: c.id, first: E.which === "cover", after: E.sid || (stripItems(c).filter(function (it) { return it.kind === "slide"; }).pop() || { key: "slide-" }).key.slice(6), edit: true, once: once === true });
        else SL.make({ into: c.id, edit: true, once: once === true });
        if (once === true && !E.shut && SL.hist && SL.hist.at && SL.hist.at() !== was) { E.line.push(histStep()); paintTop(); }      // a step of this screen's line of Undo, in its order, as a slide duplicated is
      }); return true;
    }
    function stripDo(what, keys, c) {
      if (!c || !c.can || !keys.length) return;
      flush().then(function () {
        if (E.shut) return; var O = SL.ops, made = null, ok = false;
        if (what === "remove") ok = !!O.remove(keys, c.key);
        else if (what === "dup") { made = O.duplicate(keys, c.key); ok = !!(made && made.length); }
        else if (what === "hide" || what === "show") ok = !!O.eye(c.key, keys, what === "show");
        else if (what === "copy") { O.copy(keys, c.key); return; }
        else if (what === "paste") { if (!O.canPaste()) { say("Nothing is copied yet: Ctrl+C on a slide copies it."); return; } made = O.paste(c.key, keys[keys.length - 1]); ok = !!(made && made.length); }
        if (!ok) return;
        if (!E.shut) { E.line.push(histStep()); E.ssel = null; paintTop(); }      // a step of this screen's line of Undo, in its order
        if (made && made.length) SL.edit(made[0]);                    // the first copy shows, as in a presentation program
      });
    }
    function stripOrder(c, keys, to, after, into) {
      var ks = stripItems(c).map(function (it) { return it.key; }), go = ks.filter(function (k) { return keys.indexOf(k) >= 0; }), rest = ks.filter(function (k) { return go.indexOf(k) < 0; }), i = rest.indexOf(to);
      if (!go.length || i < 0) return;
      rest.splice.apply(rest, [after ? i + 1 : i, 0].concat(go));
      if (rest.join("\n") === ks.join("\n") && !into) return;
      flush().then(function () { if (!E.shut && SL.ops.order(c.key, rest, into, go)) { E.line.push(histStep()); paintTop(); } });
    }
    function stripStep(c, key, by) {
      var ks = stripItems(c).map(function (it) { return it.key; }), i = ks.indexOf(key), j = i + by; if (i < 0 || j < 0 || j >= ks.length) return;
      ks.splice(j, 0, ks.splice(i, 1)[0]);
      flush().then(function () { if (E.shut) return; if (SL.ops.order(c.key, ks)) { E.line.push(histStep()); paintTop(); } var n = E.stripL.querySelector('li[data-key="' + key + '"] .ed-th'); if (n) n.focus(); });
    }
    function stripMenu(x, y, key, from) {
      var c = ctxNow(); if (!c || !c.can) return;
      var sel = stripSel(c), keys = sel.indexOf(key) >= 0 ? sel : [key], kind = {}; stripItems(c).forEach(function (it) { kind[it.key] = it.kind; });
      var mine = keys.filter(function (k) { return kind[k] === "slide"; }), items = [];
      if (key !== E.key && keys.length === 1) items.push({ k: "open", t: "Open", ic: IC.pencil, fn: function () { goKey(key); } });
      items.push({ k: "dup", t: "Duplicate", s: "Ctrl+D", key: true, ic: C.IC.dup, off: !mine.length, fn: function () { stripDo("dup", keys, c); } });
      items.push({ k: "copy", t: "Copy", s: "Ctrl+C", key: true, ic: C.IC.copy, off: !mine.length, fn: function () { stripDo("copy", keys, c); } });
      items.push({ k: "paste", t: "Paste", s: "Ctrl+V", key: true, ic: C.IC.paste, off: !SL.ops.canPaste(), fn: function () { stripDo("paste", keys, c); } });
      if (c.kind === "deck" && keys.length === 1 && kind[key] === "slide" && coreOn("sections")) items.push({ k: "addsec", t: "Add section", ic: IC.secadd, off: secStarts(c, key), fn: function () { secAdd(c, key); } });      // the section starts at this slide (plan step NF4)
      if (c.kind === "deck" && mine.length) { var hid = mine.every(function (k) { return P.shell.decks.hidden(k); }), one = mine.length === 1; items.push({ k: "hide", t: hid ? (one ? "Show this slide" : "Show these slides") : one ? "Hide this slide" : "Hide these slides", ic: hid ? IC.eye : IC.eyeOff, fn: function () { stripDo(hid ? "show" : "hide", mine, c); } }); }      // the eye of the presentation's page (step PS1)
      if (P.deckfind && P.deckfind.can()) items.push({ k: "find", t: "Find and replace", s: "Ctrl+H", key: true, ic: TB_IC.find, fn: function () { P.deckfind.open(true); } });      // through the presentation (step PS1)
      items.push(null);
      items.push({ k: "remove", t: "Delete", s: "Delete", key: true, ic: C.IC.remove, bad: true, fn: function () { stripDo("remove", keys, c); } });
      menuAt(items, { x: x, y: y }, { kind: "strip", from: from });
    }
    // the keys of the strip (the focus on one of its slides): Delete, Ctrl+D, Ctrl+C, Ctrl+V, Ctrl+A (Alt and an arrow: `stripDrags`);
    // an arrow alone goes to the slide before or after (Shift takes the run)
    function stripKey(e, ctl, k) {
      var li = e.target && e.target.closest ? e.target.closest("li[data-key]") : null, c = ctxNow(); if (!li || !c || !E.stripL.contains(li)) return false;
      var key = li.getAttribute("data-key"), sel = stripSel(c), keys = sel.indexOf(key) >= 0 ? sel : [key], up = e.key === "ArrowUp" || e.key === "ArrowLeft", dn = e.key === "ArrowDown" || e.key === "ArrowRight";
      if ((up || dn) && !ctl && !e.altKey) {
        e.preventDefault();
        var n = li; do { n = up ? n.previousElementSibling : n.nextElementSibling; } while (n && !n.querySelector(".ed-th"));      // a section's heading passed over (plan step NF4)
        var nb = n ? n.querySelector(".ed-th") : null; if (!nb) return true;
        nb.focus(); if (e.shiftKey && c.can && P.sorter) { var r = P.sorter.pick(stripItems(c).map(function (it) { return it.key; }), sel, E.sanchor || E.key, n.getAttribute("data-key"), { shift: true }); E.ssel = r.sel; E.sanchor = r.anchor; stripPaintSel(); }
        return true;
      }
      if (!c.can) return false;
      if ((e.key === "Delete" || e.key === "Backspace") && !ctl && !e.altKey) { e.preventDefault(); stripDo("remove", keys, c); return true; }
      if (ctl && k === "d") { e.preventDefault(); stripDo("dup", keys, c); return true; }
      if (ctl && k === "c") { e.preventDefault(); stripDo("copy", keys, c); return true; }
      if (ctl && k === "v") { e.preventDefault(); stripDo("paste", keys, c); return true; }
      if (ctl && k === "a") { e.preventDefault(); E.ssel = stripItems(c).map(function (it) { return it.key; }); stripPaintSel(); return true; }
      return false;
    }
    function stripLi(c, it, i) {
      var key = it.key, on = key === E.key, sid = key.slice(6), DS = P.shell.decks;
      var name = on ? E.name || placeName() : it.name, mini = on ? miniNow(144) : SL.mini(sid, 144, { live: 1 });
      var b = el("button", { type: "button", class: "ed-th" + (on ? " on" : ""), id: "ed-ds-" + sid, "data-slide": sid, "aria-current": on ? "page" : null, title: name },
        [el("span", { class: "ed-thv" }, mini ? [mini] : []), el("span", { class: "ed-tn", translate: (on ? E.name : it.named) ? "no" : null, text: name })]);
      P.shell.lang.named(b, name);                                  // on hover too, a name a person gave stays as written (step FX27)
      b.addEventListener("click", function (e) { stripPick(key, e); });
      b.addEventListener("contextmenu", function (e) { if (!c.can) return; e.preventDefault(); stripMenu(e.clientX, e.clientY, key); });
      var ct = c.ct, no = ct ? ct.of[key] : i + 1;      // its number by the presentation's one count; hidden: a crossed eye in its place, the small slide pale (step PS1)
      if (!no) b.setAttribute("aria-label", colon(name, T("Hidden")));
      var li = el("li", { "data-key": key, class: no ? null : "hid" }, [el("span", { class: "ed-n", "aria-hidden": "true", title: no ? null : T("Hidden: skipped when presented") }, no ? [document.createTextNode(String(no))] : [DS.eyeOff()]), b]);
      if (c.can && c.kind === "deck") {
        var x = el("button", { type: "button", class: "ib ed-thx", "data-out": sid, title: T("Take it out of the presentation: it stays a slide of its own"), "aria-label": T("Take it out of the presentation") }, [icon(SL_IC.out)]);
        x.addEventListener("click", function () { flush().then(function () { DS.out(sid); if (sid === E.sid) { if (P.shell.redraw) P.shell.redraw(E.key); } E.stripSig = ""; paintStrip(); paintTop(); E.panelKind = ""; paintPanel(); layout(false); }); });
        li.appendChild(x);
        var mb = el("button", { type: "button", class: "ib ed-thx ed-thm", title: T("This slide: more"), "aria-label": colon(T("This slide: more"), name), "aria-haspopup": "menu" }, [icon(IC.more)]);      // the right click's own menu, for a finger too (step PS1)
        mb.addEventListener("click", function () { if (MENU && MENU.from === mb) { menuShut(); return; } var r = mb.getBoundingClientRect(); stripMenu(r.left, r.bottom + 4, key, mb); });
        li.appendChild(mb);
      }
      return li;
    }
    // ---- a presentation's own sections in the strip (plan step NF4; the owner's observation 150, fault 12; the design the owner did not
    // object to): a section is a named heading with a fold arrow and, folded, its count; a double click renames it in place; dragged, its
    // slides go with it; its own menu (a right click or its three dots): Rename, Move up, Move down, Remove section (its slides stay) and
    // Remove section and slides (asked first). Add section is offered by a right click on a slide, between two slides (on the strip's
    // ground) and by the strip's foot. Every change is one step of the page of slides' Undo (`SL.ops.section`); what a section is, is the
    // pure rule's (`PORTAL.decksecs`): the screen only draws and asks
    function secGroups(c) { var X = P.decksecs; if (!c || c.kind !== "deck" || !X || !(c.secs || []).length) return null; return X.groups(c.secs, stripItems(c).map(function (it) { return it.key.slice(6); })); }
    function secOfKey(c, key) { var X = P.decksecs; return c && c.kind === "deck" && X && /^slide-/.test(key) ? X.of(c.secs || [], stripItems(c).map(function (it) { return it.key.slice(6); }), key.slice(6)) : ""; }
    function secStartOf(c, key) { return ((c && c.secs) || []).filter(function (x) { return "slide-" + x.at === key; }).map(function (x) { return x.id; })[0] || ""; }
    function secStarts(c, key) { return !!secStartOf(c, key); }
    function secDo(c, what, a, b) {
      if (!c || !c.can) return;
      return flush().then(function () { if (E.shut) return; var r = SL.ops.section(c.key, what, a, b); if (r && !E.shut) { E.line.push(histStep()); paintTop(); } });
    }
    function secAdd(c, key) {
      if (!c || !c.can || c.kind !== "deck" || !/^slide-/.test(key || "")) return;
      if (secStarts(c, key)) { say("A section starts at this slide already."); return; }
      flush().then(function () { if (E.shut) return; var r = SL.ops.section(c.key, "add", key.slice(6), T("Untitled section")); if (!r) return; E.line.push(histStep()); E.secRen = r.id; E.stripSig = ""; paintStrip(); paintTop(); });      // as a presentation program: named at once
    }
    function secRename(c, li) {
      var id = li.getAttribute("data-sec"), nm = li.querySelector(".ed-scn"); if (!nm || !c.can || !P.inplace) return;
      P.inplace.edit(nm, { was: nm.textContent, max: 60, cls: "ed-tnin ed-scin", id: "ed-sec-name", label: T("Name of the section"),
        keep: function (v) { secDo(c, "rename", id, v); return true; }, empty: say,
        done: function (kept) { if (!kept) { E.stripSig = ""; paintStrip(); } } });
    }
    // ---- naming in place (step RN1; the owner's observation 302: "Double-clicking on those slides or presentation titles should be able
    // to make it editable to rename. There is no need for another rename button at the bottom"): the strip's head (a presentation's title,
    // a section's name, as the top line's field keeps them) and a slide's name under its drawing turn into the house's field where they
    // stand, by the one rule `PORTAL.inplace`; Enter or a click away keeps, Escape cancels, an empty name is refused. The foot's Rename is
    // deleted from the code; the top line's field, the pane's Name and the home's Rename… stay
    function stripHeadCan(c) { var LB = P.shell.labels; return !!c && c.can && coreOn("dashname") && (c.kind === "deck" || !!(LB && LB.canEdit && LB.canEdit())); }
    function stripHeadRen(c) {
      var hn = E.stripH.querySelector(".ed-shn"); if (!hn || !stripHeadCan(c) || !P.inplace) return;
      var deck = c.kind === "deck";
      P.inplace.edit(hn, { was: c.title, max: 80, cls: "pn-in", id: "ed-ds-name", label: T(deck ? "Name of the presentation" : "Name of the section"),
        keep: function (v) { if (!SL.ops.rename(c.key, v)) return false; say(deck ? "The presentation is renamed." : "The section is renamed."); return true; },
        empty: say,
        done: function () { E.stripSig = ""; paintStrip(); paintTop(); } });
    }
    function slNameRen(key) {
      var c = ctxNow(); if (!c || !c.can || !/^slide-/.test(key || "") || E.shut) return;
      if (key !== E.key) { E.nmRen = key; if (E.layer) E.layer.setAttribute("data-nmren", key); goKey(key); return; }      // another slide: opened first (a new screen is built over this one, which hands the name on), then its name
      // a frame later, once the screen that has just moved on has given its own focus (its first drawing's), so the field keeps it
      requestAnimationFrame(function () { requestAnimationFrame(function () { if (!E.shut && E.key === key) slNameField(key); }); });
    }
    function slNameField(key) {
      if (document.getElementById("ed-tn-name")) return;
      var li = E.stripL.querySelector('li[data-key="' + key + '"]'), tn = li ? li.querySelector(".ed-tn") : null; if (!tn || !P.inplace) return;
      li.appendChild(tn);                                             // the field stands under the drawing, beside the button, never inside it
      P.inplace.edit(tn, { was: E.name || placeName(), max: 80, cls: "pn-in ed-tnin", id: "ed-tn-name", label: T("Name of the slide"),
        keep: function (v) { if (!SL.rename(E.sid, v)) return false; E.name = (SL.get(E.sid) || {}).name || ""; say("The slide is renamed."); return true; },
        how: "The Name field in its panel gives back its place name.", empty: say,
        done: function () { if (E.shut) return; if (E.layer) E.layer.removeAttribute("data-nmren"); E.stripSig = ""; paintStrip(); paintTop(); if (E.panel) E.panel.paint(); } });
    }
    function secMenu(c, g, gs, at, from) {
      if (!c.can) return;
      var named = gs.filter(function (q) { return q.id; }), i = named.indexOf(g), li = E.stripL.querySelector('li[data-sec="' + g.id + '"]');
      menuAt([
        { k: "sec-rename", t: "Rename", s: "F2", key: true, ic: IC.pencil, fn: function () { if (li) secRename(c, li); } },
        { k: "sec-up", t: "Move up", s: "Alt+↑", key: true, ic: DIR_IC.b, off: i <= 0, fn: function () { secDo(c, "up", g.id); } },
        { k: "sec-down", t: "Move down", s: "Alt+↓", key: true, ic: DIR_IC.t, off: i < 0 || i >= named.length - 1, fn: function () { secDo(c, "down", g.id); } },
        null,
        { k: "sec-remove", t: "Remove section", ic: C.IC.remove, fn: function () { secDo(c, "remove", g.id); } },
        { k: "sec-all", t: "Remove section and slides", ic: C.IC.remove, bad: true, fn: function () {
          // asked first, in the same place: what goes, and a way out
          menuAt([{ k: "sec-all-sure", t: g.slides.length === 1 ? "Remove the section and its slide" : "Remove the section and its " + g.slides.length + " slides", ic: C.IC.remove, bad: true, fn: function () { secDo(c, "removeAll", g.id); } },
            { k: "sec-all-no", t: "Cancel", ic: IC.back, fn: function () { if (from) from.focus(); } }], at, { kind: "strip", from: from });
        } }], at, { kind: "strip", from: from });
    }
    // the strip put in another order by the app's one drag (PORTAL.reorder, step EN10): the slides chosen together, a section with its slides.
    // A section goes before the heading it is dropped on, or after the section of the slide it is dropped on (the slides in none: first of
    // all); slides dropped on a heading go first into that section
    function stripDrags() {
      var L = E.stripL, ALL = "li[data-key],li.sec"; function rows() { return Array.prototype.slice.call(L.querySelectorAll(ALL)); }
      P.reorder(L, { of: "li[data-key]", not: ".ed-thx", to: rows, keys: function (li) { var c = ctxNow(), k = li.getAttribute("data-key"), sel = stripSel(c); return !c || !c.can ? [] : sel.indexOf(k) >= 0 ? sel : [k]; },
        aim: function (s) { return s.at.hasAttribute("data-sec") ? { at: s.at, after: true } : s; }, step: function (li, by) { var c = ctxNow(); if (c && c.can) stripStep(c, li.getAttribute("data-key"), by); },
        land: function (keys, to, after, at) {
          var c = ctxNow(), id = at.getAttribute("data-sec"), g = id && (secGroups(c) || []).filter(function (q) { return q.id === id; })[0], first = g && "slide-" + g.slides[0];
          if (!g) stripOrder(c, keys, to, after, after ? "" : secStartOf(c, to)); else if (keys.indexOf(first) < 0 || keys.length > 1) stripOrder(c, keys, first, false, id);
        } });
      function secOf(li) { return li.hasAttribute("data-sec") ? li.getAttribute("data-sec") : secOfKey(ctxNow(), li.getAttribute("data-key")) || ""; }
      P.reorder(L, { of: "li.sec", key: function (li) { return li.getAttribute("data-sec"); }, keys: function (li) { var c = ctxNow(); return c && c.can ? [li.getAttribute("data-sec")] : []; }, to: rows,
        aim: function (s, li) { var me = secOf(s.at); if (me === secOf(li)) return null; return s.at.hasAttribute("data-sec") ? { at: s.at, after: false } : { at: s.at, after: true, line: rows().filter(function (q) { return secOf(q) === me; }).pop() }; },
        step: function (li, by) {
          var id = li.getAttribute("data-sec"), p = secDo(ctxNow(), by < 0 ? "up" : "down", id); if (p) p.then(function () { var f = L.querySelector('li.sec[data-sec="' + id + '"] .ed-sfold'); if (f) f.focus({ preventScroll: true }); });
        },
        land: function (keys, to, after, at) {
          var c = ctxNow(), named = (secGroups(c) || []).map(function (q) { return q.id; }).filter(function (q) { return q && q !== keys[0]; });
          secDo(c, "to", keys[0], after ? named[secOf(at) ? named.indexOf(secOf(at)) + 1 : 0] || "" : to);
        } });
    }
    function secLi(c, g, gs) {
      var n = g.slides.length, on = !!E.sid && g.slides.indexOf(E.sid) >= 0;
      var fold = el("button", { type: "button", class: "ib ed-sfold", "aria-expanded": String(!g.fold), title: T(g.fold ? "Show its slides" : "Fold its slides away"), "aria-label": T(g.fold ? "Show its slides" : "Fold its slides away") }, [icon(IC.fold)]);
      var nm = el("span", { class: "ed-scn", translate: "no", text: g.name, title: g.name });
      var more = el("button", { type: "button", class: "ib ed-smore", title: T("This section: more"), "aria-label": T("This section: more"), "aria-haspopup": "menu" }, [icon(IC.more)]);
      var li = el("li", { class: "sec" + (g.fold ? " fold" : "") + (on && g.fold ? " on" : ""), "data-sec": g.id }, [fold, el("span", { class: "ed-scb" }, [nm, g.fold ? el("span", { class: "ed-scc", text: "(" + n + ")", title: T(n === 1 ? "1 slide" : n + " slides") }) : null]), c.can ? more : null]);
      fold.addEventListener("click", function () { secDo(c, "fold", g.id, !g.fold); });
      nm.addEventListener("dblclick", function (e) { if (!coreOn("dashname")) return; e.preventDefault(); secRename(c, li); });      // Rename by a double click, a switch of Admin Control (step AF-A); its menu's Rename and F2 stay
      li.addEventListener("contextmenu", function (e) { e.preventDefault(); e.stopPropagation(); secMenu(c, g, gs, { x: e.clientX, y: e.clientY }, fold); });
      more.addEventListener("click", function () { if (MENU && MENU.from === more) { menuShut(); return; } secMenu(c, g, gs, more, more); });
      fold.addEventListener("keydown", function (e) {
        if (e.key === "F2") { e.preventDefault(); e.stopPropagation(); secRename(c, li); return; }
        if (!e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) { var nx = li; do { nx = e.key === "ArrowUp" ? nx.previousElementSibling : nx.nextElementSibling; } while (nx && !nx.querySelector(".ed-th,.ed-sfold")); var nb = nx ? nx.querySelector(".ed-th,.ed-sfold") : null; if (nb) { e.preventDefault(); e.stopPropagation(); nb.focus(); } }
      });
      return li;
    }
    // a right click on the strip's ground, between two slides: Add section, starting at the slide under it
    function stripGround(e) {
      var c = ctxNow(); if (!c || !c.can || c.kind !== "deck" || e.target !== E.stripL) return;
      var lis = Array.prototype.filter.call(E.stripL.querySelectorAll("li[data-key]"), function (q) { return q.getBoundingClientRect().top >= e.clientY - 2; }), key = lis.length ? lis[0].getAttribute("data-key") : "";
      if (!key) return; e.preventDefault();
      if (!coreOn("sections")) return;      // Sections switched off in Admin Control: not offered; the sections made stay (plan step OL1)
      menuAt([{ k: "addsec", t: "Add section", ic: IC.secadd, off: secStarts(c, key), fn: function () { secAdd(c, key); } }], { x: e.clientX, y: e.clientY }, { kind: "strip" });
    }
    function miniLate() { if (!E.miniDue || E.shut || !E.stripL) return; E.miniDue = false; var v = E.stripL.querySelector("li[data-key=\"" + E.key + "\"] .ed-th .ed-thv"), m0 = v ? miniNow(144) : null; if (v) { v.textContent = ""; if (m0) v.appendChild(m0); } }      // the small copy that waited for the save
    function paintDeck(late) {
      if (P.inplace && P.inplace.on(E.strip) && P.inplace.wait(E.strip, function () { if (!E.shut) paintStrip(); })) return;      // a name typed in the strip: never drawn over (step HF6)
      E.miniDue = false;
      var c = ctxNow(), its = stripItems(c), ends = stripEnds(c), DS = P.shell.decks, has = !!c && ((its.length > 0 && its.some(function (it) { return it.key === E.key; })) || ends.some(function (it) { return it.key === E.key; }));
      E.layer.classList.toggle("deck", has); E.strip.hidden = !has; E.canv.hidden = !has;
      if (!has) { E.stripL.textContent = ""; E.stripF.textContent = ""; E.canv.textContent = ""; E.stripSig = ""; if (E.stripC) E.stripC.hidden = true; return; }
      // drawn again whole only when what it holds changed (its slides, their order, their names); else the slide being made alone,
      // as it stands now: the small drawings of the others stay as they are
      var sig = JSON.stringify([c.key, c.can, c.title, E.key, its.map(function (it) { return [it.key, it.key === E.key ? "" : it.name, c.kind === "deck" && P.shell.decks.hidden(it.key) ? 1 : 0]; }), ends.map(function (it) { return it.key; }), c.secs || []]);
      if (sig === E.stripSig && E.dk) {                               // the cover or the closing being made alone, as it stands now
        var curE = E.stripL.querySelector('li[data-end="' + E.which + '"] .ed-thv'), mE = curE ? endMiniNow() : null;
        if (curE) { curE.textContent = ""; if (mE) curE.appendChild(mE); }
        stripPaintSel(); return;
      }
      if (sig === E.stripSig) {
        var cur = E.stripL.querySelector("li[data-key=\"" + E.key + "\"] .ed-th");
        // after a change the slide's small copy is drawn once, with the save (plan step OL-2p): never at every change of a burst
        E.miniDue = !!late; if (late) setTimeout(function () { if (E.miniDue && !E.t) miniLate(); }, 0);      // no save on its way (nothing was changed): drawn right after
        if (cur) { var v = cur.querySelector(".ed-thv"), tn = cur.querySelector(".ed-tn"), m0 = E.miniDue ? null : miniNow(144); if (v && !E.miniDue) { v.textContent = ""; if (m0) v.appendChild(m0); } if (tn) { var nm = E.name || placeName(); if (tn.textContent !== nm) tn.textContent = nm; if (E.name) tn.setAttribute("translate", "no"); else tn.removeAttribute("translate"); P.shell.lang.named(cur, nm).title = nm; } }
        stripPaintSel(); return;
      }
      E.stripSig = sig; c.ct = c.kind === "deck" ? DS.counts(c.id) : null;      // the presentation's one count, worked out once for the strip (step PS1)
      var hadKey = document.activeElement && E.stripL.contains(document.activeElement) && document.activeElement.closest ? (document.activeElement.closest("li[data-key]") || { getAttribute: function () { return ""; } }).getAttribute("data-key") : "";
      E.stripL.textContent = ""; E.stripF.textContent = ""; E.canv.textContent = "";
      E.stripH.textContent = ""; var hn = el("span", { class: "ed-shn", translate: "no", text: c.title }); E.stripH.appendChild(hn); P.shell.lang.named(E.stripH, c.title); E.stripH.title = c.title;
      if (stripHeadCan(c)) { hn.title = T("Double-click to rename"); hn.addEventListener("dblclick", function (e) { e.preventDefault(); stripHeadRen(ctxNow()); }); }
      E.strip.setAttribute("aria-label", T(c.kind === "deck" ? "Presentation" : "The slides of this section"));
      // a presentation's own sections (plan step NF4): its heading before its slides, which are drawn only while it is open; each slide keeps
      // its number in the presentation
      var gs = secGroups(c), atI = {}; its.forEach(function (it, i) { atI[it.key] = i; });
      if (!gs) its.forEach(function (it, i) { E.stripL.appendChild(stripLi(c, it, i)); });
      else gs.forEach(function (g) { if (g.id) E.stripL.appendChild(secLi(c, g, gs)); if (!g.fold) g.slides.forEach(function (sid) { var k0 = "slide-" + sid; if (atI[k0] != null) E.stripL.appendChild(stripLi(c, its[atI[k0]], atI[k0])); }); });
      if (E.secRen) { var rn = E.stripL.querySelector('li[data-sec="' + E.secRen + '"]'); E.secRen = ""; if (rn) secRename(c, rn); }
      if (E.nmRen === E.key) { E.nmRen = ""; slNameRen(E.key); }      // a slide opened by the double click: its name once the screen has moved on (its own focus given first)
      ends.forEach(function (it) { var le = endLi(c, it); if (it.end === "cover") E.stripL.insertBefore(le, E.stripL.firstChild); else E.stripL.appendChild(le); });
      function fb(id, ic, words, tip, fn) { var b = el("button", { type: "button", class: "tb", id: id, title: T(tip) }, [icon(ic), el("span", { text: words })]); b.addEventListener("click", fn); return b; }
      if (c.can && (c.kind === "deck" || c.add)) E.stripF.appendChild(fb("ed-ds-add", IC.plus, "New slide", "A new slide after this one", slideNew));
      if (c.can && c.kind === "deck" && coreOn("sections")) {
        var sb = fb("ed-ds-sec", IC.secadd, "Add section", E.sid ? "A section that starts at this slide" : "A section starts at a slide: open one first.", function () { if (E.sid) secAdd(ctxNow(), "slide-" + E.sid); else say("A section starts at a slide: open one first."); });
        if (!E.sid) sb.setAttribute("aria-disabled", "true"); E.stripF.appendChild(sb);      // on the cover or the closing it keeps its place, greyed
      }
      if (c.can && c.kind === "deck" && DKE) DKE.ADD.forEach(function (a) { E.stripF.appendChild(fb("ed-ds-" + a.w, a.icon, a.name, a.tip, function () { endAdd(a.w); })); });
      if (c.can && c.kind === "deck" && c.src) E.stripF.appendChild(fb("ed-ds-chg", IC.replay, "Changes", "What “Make it beautiful” changed; each can be taken back", function () { flush().then(function () { DS.changes(c.id); }); }));
      // the narrow window's row: the slide before, where this one stands, the slide after
      var all = ends.filter(function (it) { return it.end === "cover"; }).concat(its, ends.filter(function (it) { return it.end === "closing"; })), ai = all.map(function (it) { return it.key; }).indexOf(E.key);
      var at = its.map(function (it) { return it.key; }).indexOf(E.key), pb = el("button", { type: "button", class: "seg-b", id: "ed-ds-prev", title: T("The slide before"), "aria-label": T("The slide before") }, [icon(IC.back)]), nb = el("button", { type: "button", class: "seg-b", id: "ed-ds-next", title: T("The slide after"), "aria-label": T("The slide after") }, [icon(DIR_IC.l)]);
      pb.disabled = ai <= 0; nb.disabled = ai < 0 || ai >= all.length - 1;
      pb.addEventListener("click", function () { goKey((all[ai - 1] || {}).key); }); nb.addEventListener("click", function () { goKey((all[ai + 1] || {}).key); });
      E.canv.appendChild(pb); E.canv.appendChild(E.dk ? el("span", { class: "ed-dn", text: E.which === "cover" ? "Cover page" : "Closing page" }) : el("span", { class: "ed-dn", translate: "no", text: (at + 1) + " / " + its.length })); E.canv.appendChild(nb);
      stripPaintSel();
      if (hadKey) { var fo = E.stripL.querySelector("li[data-key=\"" + hadKey + "\"] .ed-th"); if (fo) fo.focus({ preventScroll: true }); }
      var lit = E.stripL.querySelector(".ed-th.on"); if (lit && lit.scrollIntoView && !hadKey) { try { lit.scrollIntoView({ block: "nearest" }); } catch (e) {} }
    }
    function paintStrip(late) {
      if (E.stripIn) { E.stripLate = true; return; }
      if (E.dash) { paintDash(); return; }
      if (E.mode === "slide" || E.dk) { paintDeck(late && E.mode === "slide" && !E.dk); return; }
      E.stripL.textContent = "";
      CANVASES.forEach(function (w, i) {
        if (endIsOff(w[0])) {                                         // a page the theme has none of (round step R5): a dashed tile that brings it back
          var ab = el("button", { type: "button", class: "ed-th ed-thadd", id: "ed-add-" + w[0] }, [el("span", { class: "ed-thv" }, [icon(IC.plus)]), el("span", { class: "ed-tn", text: w[0] === "cover" ? "Add a cover page" : "Add a closing page" })]);
          ab.addEventListener("click", function () { endOff(w[0], false); });
          E.stripL.appendChild(el("li", {}, [el("span", { class: "ed-n", "aria-hidden": "true", text: "" }), ab])); return;
        }
        var mini = pageMini(w[0], 144);
        var b = el("button", { type: "button", class: "ed-th" + (E.which === w[0] ? " on" : ""), id: "ed-th-" + w[0], "aria-pressed": String(E.which === w[0]), "aria-label": T(w[1]) }, [el("span", { class: "ed-thv" }, [mini]), el("span", { class: "ed-tn", text: w[1] })]);
        b.addEventListener("click", function () { if (E.which === w[0]) return; playEnd(); E.which = w[0]; E.sel = []; if (E.tool === "box" && w[0] !== "main") E.tool = ""; paintStrip(); paintTop(); layout(false); drawAll(); paintPanel(); });
        E.stripL.appendChild(el("li", {}, [el("span", { class: "ed-n", "aria-hidden": "true", text: String(i + 1) }), b]));
      });
    }
    // the doc as it is drawn: its look and its three canvases (a slide made from scratch has no theme: that is the slide screen's)
    function drawDoc() { return { v: 2, look: E.doc.look, cover: E.doc.cover, main: E.doc.main, closing: E.doc.closing }; }
    // the words a canvas shows while it is made: sample words of the app's own (they speak the language in use); the user's own when they have some
    function wordsOf(which, mini) {
      if (which === "main") return E.pref.sample || mini ? { title: T("Quarterly review"), lead: T("What moved this quarter, in short") } : { title: T("Title of the slide"), lead: T("A subtitle, if the slide has one") };
      if (which === "cover" && E.dk) { var ow = {}; if (!dkTitle()) ow.title = titleOf(); if (!roleWords("by", "cover")) ow.by = T("The presenter and the date"); return ow; }      // its own cover: what is typed on it, else the presentation's name and the download's line
      if (which === "cover") return { title: titleOf() || (P.company || {}).product || "", by: T("The presenter and the date") };
      var o = {};                                                     // the closing's lines show sample words only while they have none of their own
      if (!roleWords("line2", "closing")) o.line2 = T("A second line"); if (!roleWords("contact", "closing")) o.contact = T("A contact line");
      return o;
    }
    // a cover's or a closing page's words by their role (the title, the second line, the presenter's line, the contact): their object and its words
    // the title typed on a presentation's own cover (the sample title of the theme's own presentation file it stands on is none)
    function dkTitle() { var tw = roleWords("title", "cover"), ff = tw && upNow("cover") ? ffOf("cover") : null, q0 = ff ? (ff.objs || []).filter(function (q) { return q.k === "title"; })[0] : null; return q0 && q0.t === tw ? "" : tw; }
    function roleObj(r, w) { return (E.doc[w || E.which].objs || []).filter(function (q) { return r === "title" ? q.k === "title" : q.role === r; })[0] || null; }
    function roleWords(r, w) { var q = roleObj(r, w); if (!q) return ""; if (q.k === "title") return q.t || ""; return (q.paras || []).map(function (x) { return x.t || ""; }).join(" ").trim(); }

    // ---- where the slide stands: in the middle of the room the panel leaves free, fitted unless zoomed; it moves to its new place in
    // 200 ms when the panel opens or shuts, or the zoom changes. The panel, open, floats on the right of the room and keeps its room
    // free in a window wider than a phone (it covers its width and its margin: 380 px unless its divider was dragged, step N6); a phone has it as a sheet from below.
    // A window of 1180 px or more has the strip of the three pages on the left; a narrower one has them as a row of buttons at the
    // room's top (a phone: the insert bar under it). The insert bar and the row stand whole in the free room
    function layout(anim) {
      if (!E.room || !E.wrap) return;
      var S = C.size(look()), rw = E.room.clientWidth, rh = E.room.clientHeight, ww = window.innerWidth, narrow = ww <= 760, row = ww < 1180;
      if (E.dvP) { E.pw = Math.min(E.dvP.width(), Math.max(380, Math.round(ww / 2))); E.layer.style.setProperty("--ed-pw", E.pw + "px"); E.dvP.el.hidden = !E.pref.panel || narrow; }
      var mid = !!E.hMid;                                             // the band's pane is a pop-up in the middle on a tablet (observation 454): the band keeps the room's whole width, at its top
      var cover = E.cover = E.pref.panel && !narrow && !mid ? (E.pw || 380) + 12 : 0, free = Math.max(0, rw - cover), pane = cover ? cover + 12 : 0, sheet = E.pref.panel && narrow ? (E.pane.classList.contains("up") ? E.paneLow || 0 : E.pane.offsetHeight) + 16 : 0;
      if (!narrow) E.pane.classList.remove("up"); E.sheet = sheet;
      if (MENU && MENU.more) menuShut();
      if (onOv()) { ovLay(cover ? cover + 12 : 0, sheet); return; }      // the overview has the room (step DT1)
      var tlh = E.tl && !E.tl.hidden ? E.tlH || 0 : 0;      // the timeline of the steps, open under the slide or the dashboard (plan step ST3)
      // the notes under the slide (step PS1), then the timeline over them
      if (E.nt && narrow && !E.nt.hidden && !E.ntF.hidden !== ntOpen()) ntPaint();      // the panel's sheet came up over them
      var nth = E.nt && !E.nt.hidden ? (E.ntH || 0) + 8 : 0; tlh += nth;
      [[E.nt, 0], [E.tl, nth]].forEach(function (x) { if (!x[0]) return; x[0].style.right = (cover ? cover + 12 : 0) + (narrow ? 12 : 24) + "px"; x[0].style.bottom = (narrow ? Math.max(12, sheet) : E.bar.offsetHeight + 32) + x[1] + "px"; });
      if (E.dash && E.dashN) { E.dashN.style.right = cover ? cover + 12 + "px" : ""; E.dashN.style.bottom = sheet || tlh ? (sheet || 0) + tlh + "px" : ""; }      // the dashboard stands beside the panel, over its sheet on a phone (plan step U3)
      // the bar folded and stood in the middle, whole inside the free room: asked again where a chip comes or goes without a new layout (step FX27: "Insert a figure" while a text is typed)
      function barFold() { fitBar(narrow ? (ww <= 640 ? rw - 16 : 0) : free - 24); }
      function barPut() { put(E.bar, (rw - pane) / 2, free, narrow || E.bar.classList.contains("snug") ? 8 : 12); }
      E.barLay = function () { barFold(); barPut(); };
      fitRow(row ? free - 16 : 0); E.bar.style.top = narrow && !E.dash && E.canv.offsetHeight ? E.canv.offsetTop + E.canv.offsetHeight + 8 + "px" : ""; barFold();      // a phone's bar folds into More as a wider one does (step PHN7)
      // what stands at the room's top (the row of the three pages; on a phone the insert bar under it): the slide and its ruler start under it.
      // The rulers' corner keeps its room with the rulers off (it stays, the way to put them back: decision 157), so the slide does not move
      var R = 24, over = narrow ? E.bar.offsetTop + E.bar.offsetHeight : row ? E.canv.offsetTop + E.canv.offsetHeight : 0;
      var bottom = (narrow ? Math.max(24, sheet) : Math.max(104, tlh ? E.bar.offsetHeight + 40 : 0)) + tlh, side = narrow ? 28 : 48, aw = Math.max(120, rw - pane - side * 2);
      // the slide's place under what stands on top and a banner of height bh (on a short phone with the sheet open it may be small,
      // never under the sheet)
      function at(bh) {
        var topMin = (over ? over + 8 + R : 48) + bh, ah = Math.max(narrow ? 48 : 80, rh - (E.pfH || 0) - topMin - bottom);      // (under the slide's page filters, whose bar takes the room's top)
        var ppi = E.zoom ? E.zoom * 96 / 100 : Math.max(8, Math.min(aw / S.w, ah / S.h)), W = S.w * ppi, H = S.h * ppi;
        return { ppi: ppi, W: W, H: H, left: Math.max(side, (rw - pane - W) / 2), top: mid ? topMin : Math.max(topMin, topMin + (ah - H) / 2) };
      }
      // a new theme's banner is given the width it will stand at before its height is read (never while its width moves): on a phone
      // the room's, wider the slide's, read once more when the banner's own height changes the slide; the slide then starts under it
      var bh = 0, bw = 0;
      if (E.banner) {
        E.banner.classList.remove("anim");
        var bset = function (w) { bw = w; E.banner.style.width = w + "px"; bh = E.banner.offsetHeight + 16; };
        bset(narrow ? Math.max(120, rw - side * 2) : at(0).W);
        for (var k = 0; k < 3 && !narrow; k++) { var g = at(bh); if (Math.abs(g.W - bw) < 1) break; bset(g.W); }
      }
      // a cover's or a closing page's switch (Design from scratch | Upload) stands over the slide, under the banner: the slide starts under it
      // (measured where it has the whole room, so it stands on one line wherever that fits: a narrow phone included)
      if (E.endSw && !E.endSw.hidden) E.endSw.style.left = "8px";
      var sh = E.endSw && !E.endSw.hidden ? E.endSw.offsetHeight + 12 : 0;
      var A = at(bh + sh), ppi = A.ppi, W = A.W, H = A.H, left = A.left, top = A.top;
      E.space.style.width = Math.max(rw, left + W + side + pane) + "px"; E.space.style.height = Math.max(rh - (E.pfH || 0), top + H + bottom) + "px";
      var changed = Math.abs(ppi - E.ppi) > 0.01, motion = !!anim && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); E.ppi = ppi;
      [E.wrap, E.host, E.bar].concat(E.banner ? [E.banner] : []).forEach(function (n) { n.classList.toggle("anim", motion); });
      E.wrap.style.left = left + "px"; E.wrap.style.top = top + "px"; E.wrap.style.width = W + "px"; E.wrap.style.height = H + "px";
      E.host.style.width = S.w * PX + "px"; E.host.style.height = S.h * PX + "px"; E.host.style.transform = "scale(" + ppi / PX + ")";
      E.upL.style.width = S.w * PX + "px"; E.upL.style.height = S.h * PX + "px"; E.upL.style.transform = "scale(" + ppi / PX + ")"; E.upL.classList.toggle("anim", motion);
      if (sh) { E.endSw.style.top = Math.max((over ? over + 8 : 16) + bh, top - R - sh) + "px"; E.endSw.style.left = Math.max(narrow ? 8 : side, Math.min(left - R, rw - 8 - E.endSw.offsetWidth)) + "px"; }      // just over its ruler, whole inside the room
      if (E.banner) { E.banner.style.top = (over ? over + 8 : 24) + "px"; E.banner.style.left = (narrow ? side : left) + "px"; }
      // the insert bar under the slide and the row of the three pages in the middle of the free room, each whole inside it
      barPut(); put(E.canv, free / 2, free, 8);
      if (E.dashN) E.dashN.style.top = narrow ? E.bar.offsetTop + E.bar.offsetHeight + 8 + "px" : "";      // a phone: a dashboard starts under its insert bar (plan step U2)
      E.zoomF.textContent = Math.round(ppi / 96 * 100) + "%";
      E.wrap.classList.toggle("norule", !E.pref.rulers);
      if (E.dt) { dtLay(); rulers(); return; }                       // a table typed in place on a dashboard: the stage over its tile (plan step U3b)
      if (changed && motion) { E.over.classList.add("wait"); clearTimeout(E.layT); E.layT = setTimeout(function () { E.over.classList.remove("wait"); drawOver(); rulers(); }, 210); }
      else { drawOver(); rulers(); }
    }
    // The rail's tools (plan step OL0; the owner's observations 249 to 251: "even the position of that functionality should be
    // consistent"): every rail draws the core engine's one table in the one order (PORTAL.inserts.rail); a tool that is on is its chip,
    // by its icon over its word. Since plan step RL1 (observation 279: "the rail size can be dynamically sized based on the number of
    // tiles it has, based on what is activated") one that is off there (Settings > Admin Control), not built there or not held by that
    // kind of page takes no place: the rail is as wide as what is on and stays centred. Made again, in place, when a switch is turned
    // a switch of Settings > Admin Control was turned while this screen stands open: at once, with no fresh page, the rail's places,
    // the tool in hand (let go when its capability went), the panel's cards, and the marker of ideas
    function onCore() {
      if (E.shut || !E.bar) return;
      if (MENU) menuShut();
      barTools(); if (E.tool && !acts(E.tool)) toolSet(""); if (E.typing && coreHeld(objOf(E.typing.id))) typeEnd();
      E.panelKind = ""; E.stripSig = ""; paintStrip(); paintTools(); layout(false); if (!E.dash) drawOver(); else { try { O_DASH.api.fresh(); } catch (e) {} dFresh(); } paintPanel();      // a dashboard draws its tiles again: a head, a marker of ideas and the page's filter bar follow their switches (plan step OL1)
    }
    function barTools() {
      if (!E.bar || !E.moreB) return;
      (E.tools || []).forEach(function (b) { if (b !== E.askB && b.parentNode) b.remove(); });
      E.tools = [];
      (E.hero ? heroRail(railTools(barKind())) : railTools(barKind())).forEach(function (t) {      // the band's rail: Text, Picture, Icon, Line, the Hand (observation 458)
        var b = railChip(t, "ed-tool-");
        if (t[0] === "hand") { b.setAttribute("aria-pressed", String(!!E.hand)); b.classList.toggle("on", !!E.hand); }
        b.addEventListener("click", function () { pick(t[0], b); });
        chipDrag(b, t[0]);      // dragged onto the page, the thing stands where it is dropped (plan step U15f)
        E.bar.insertBefore(b, E.moreB); E.tools.push(b);
      });
      if (E.askB) E.tools.push(E.askB);
    }
    // a thing centred on its middle (translateX(-50%)) at c, kept whole inside the free room with a margin m a side
    function put(n, c, free, m) { var w = n.offsetWidth; n.style.left = Math.max(m + w / 2, Math.min(free - m - w / 2, c)) + "px"; }
    // the insert bar in the room it has: the chips as the owner chose them; where they do not fit, the last ones fold into More (Ask
    // Madav first, Text never), a menu of the app's own whose lines do what their chips do; every chip keeps its 64 at every width (WF5,
    // the owner's choice of 19 December 2026, decision 4865: "Fold extra chips into More"; no chip narrows to its word any more).
    // A bar between a phone's and 760 px runs under the top line and scrolls sideways (decision 72); a phone's folds into More, whose
    // keys stand in the one sheet from below, with the zoom (step PHN7, observation 356: "The horizontal scroll ... is ineffective")
    function fitBar(room) {
      var B = E.bar, all = E.tools, i;
      B.classList.remove("snug"); all.forEach(function (b) { b.hidden = false; }); E.vr2.hidden = false; E.moreB.hidden = true; E.folded = [];
      // closer first (plan step L4: the Blocks chip is the bar's eleventh, and at 1440 with the panel open the bar was 45 px short): Ask
      // Madav as its icon (its words kept for a screen reader and said on hover), the separators and the bar's sides at the small
      // step, 8 px from the room's edge instead of 12; every chip keeps its 64. Only where that is not enough do the last chips fold,
      // the bar staying close
      if (!room || B.scrollWidth + 2 <= room) { litMore(); return; }                                     // its width with its border, against the room it has
      B.classList.add("snug");
      if (B.scrollWidth + 2 > room + 8) {
        E.moreB.hidden = false;
        for (i = all.length - 1; i > 0 && B.scrollWidth + 2 > room + 8; i--) { all[i].hidden = true; E.folded.unshift(all[i]); if (all[i] === E.askB) E.vr2.hidden = true; }
      }
      litMore();
    }
    // ---- the editing screen on a phone (step PHN7, observation 356; the owner's choices "Sheet from below" and "Title and one ⋯"): each
    // ⋯ opens the one sheet from below (PORTAL.phoneSheet), its keys made by PORTAL.phoneSheet.key, each pressing the screen's own button.
    // `sheetOf` opens it (pressed again, it shuts); `fill` draws its groups of keys, drawn again by a key that keeps it open
    function sheetOf(id, label, btn, fill) {
      if (E.phs) { var was = E.phs.id; E.phs.s.shut(); if (was === id) return; }
      var me = { id: id }, s = PORTAL.phoneSheet({ id: id, label: label, body: el("div"), shut: function () { if (E.phs === me) E.phs = null; if (btn) { btn.setAttribute("aria-expanded", "false"); } } });
      me.s = s; E.phs = me; if (btn) btn.setAttribute("aria-expanded", "true");
      var nm = s.el.querySelector(".fl-pn"); if (nm) { nm.textContent = label; nm.setAttribute("translate", "no"); }
      var draw = function () { var body = s.el.querySelector(".bm-body"); if (!body || E.phs !== me) return; body.textContent = "";
        fill(function (word, list, folded) { list = list.filter(function (x) { var b = x && (x.b || x); return b && (folded || (!b.hidden && !(b.closest && b.closest("[hidden]")))); }); if (!list.length) return;      // a tool folded into More stands hidden on the bar; a place that has not a tool hands in nothing for it (a dashboard has no find: step WK-A)
          var grid = el("div", { class: "bm-grid", role: "group", "aria-label": T(word) });
          list.forEach(function (x) { var b = x.b || x, stay = !!x.stay; grid.appendChild(PORTAL.phoneSheet.key(b, { icon: x.icon ? x.icon() : null, shut: function () { if (stay) setTimeout(function () { if (x.again && !b.classList.contains("sure")) { if (E.phs === me) s.shut(); } else draw(); }, 0); else s.shut(); } })); });
          body.appendChild(el("section", { class: "bm-g" }, [el("p", { class: "bm-h", text: T(word) }), grid])); }); };
      draw(); return s;
    }
    // the top line's ⋯: "This page" (its own actions, Preview), "Editing" (Rulers, Grid, Sample content: a phone shows none of
    // them on the line; Copy the look and the list of everything stand in the panel's head there). Remove, which asks
    // to be pressed again, keeps the sheet open with its new words
    function phoneMore() {
      sheetOf("ed-phm-sheet", docName(), E.phmB, function (g) {
        var acts = E.top ? Array.prototype.filter.call(E.top.querySelectorAll(".ed-act"), function (b) { return !b.classList.contains("ed-amore"); }) : [];
        g("This page", acts.map(function (b) { return b.classList.contains("bad") ? { b: b, stay: true, again: true } : b; }).concat([E.top && E.top.querySelector("#ed-preview")]));
        g("Editing", [E.findB && P.deckfind.can() ? E.findB : null, E.rulB, E.gridB, E.sampB]);      // no keys on a phone: its way to the find (step PS1)
      });
    }
    // the insert bar's More on a phone: the tools that folded, then the zoom of a slide (Smaller, its size, Larger), which keeps the sheet open
    function phoneInsert() {
      sheetOf("ed-insert-sheet", T("More"), E.moreB, function (g) {
        g("Insert", (E.folded || []).slice(), true);
        var zo = E.bar.querySelector(".ed-zoom");
        if (zo && !E.dash) g("Zoom", [{ b: zo.querySelector("#ed-zoom-out"), stay: true }, { b: E.zoomF, stay: true, icon: function () { return el("b", { class: "bm-gl", text: (E.zoomF.textContent || "").trim() }); } }, { b: zo.querySelector("#ed-zoom-in"), stay: true }]);
      });
    }
    // More is lit while a tool it holds is the one in use
    function litMore() { E.moreB.classList.toggle("on", (E.folded || []).some(function (b) { return b.classList.contains("on"); })); }
    // the row of the three pages: its buttons a little closer where it is wider than the free room (a phone's or a tablet's, in French),
    // closer still where that is not enough
    function fitRow(room) {
      E.canv.classList.remove("tight", "snug"); if (!room) return;
      if (E.canv.offsetWidth > room) E.canv.classList.add("tight");
      if (E.canv.offsetWidth > room) E.canv.classList.add("snug");
    }
    // More's menu: what folded, in the bar's order, each line doing what its chip does (Ask Madav says it comes soon); it opens above
    // its chip, inside the room the panel leaves free
    function more() {
      if (window.innerWidth <= 640 && PORTAL.phoneSheet) { phoneInsert(); return; }
      if (MENU && (MENU.more || MENU.from === E.moreB)) { menuShut(); return; }      // More pressed again: its menu (or the gallery a line of it opened) shuts
      var room = E.room.getBoundingClientRect();
      menuAt(E.folded.map(function (b) {
        var t = TOOLS.filter(function (x) { return x[0] === b.getAttribute("data-tool"); })[0] || ["ask", "Ask Madav", IC.spark];
        return { k: t[0], t: t[1], ic: t[2], s: b.querySelector(".ed-soon") ? "Soon" : "", dim: b.getAttribute("aria-disabled") === "true", fn: function () { b.click(); } };
      }), E.moreB, { more: true, max: room.right - (E.cover || 0) - 8 });
    }
