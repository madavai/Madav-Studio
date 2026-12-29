    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: layCan, layHook, layOpen, placeCan, placeGo
    uses head.js: copy, coreHeld, cv, E, edit, P, partChanged, partClean, SL, T
    uses screen.js: say
    uses drawing.js: chartWin, isPlace, placePick
    uses gestures.js: focusSel
    uses typing.js: canType, cropEnd, nodeOf, typeEnd, typeStart
    uses tables.js: tbRowsH, tbSized
    uses steps.js: menuShut
    uses motion.js: ownSlide
    uses ends.js: headWords
    uses panel.js: isHead
    */
    // ---- the card of slide layouts on a slide that stands (step SL1, observation 494; PORTAL.layouts, templates/layouts.js): what the card
    // asks of this screen, and what a press on an empty place does. The rule of which thing takes which place is the layouts' own
    function layCan() { return !!P.layouts && ownSlide() && !!SL.get(E.sid); }      // a slide of one's own that stands
    // the slide as the layout `id` would have it: what the layouts' one rule gives, the parts the slide took off and the layout says nothing of kept off
    function layAs(id) {
      var c = cv(), r = P.layouts.change(c.objs || [], id, E.W.doc, headWords()), gone = (c.gone || []).filter(function (x) { return r.back.indexOf(x) < 0 && r.gone.indexOf(x) < 0; }).concat(r.gone);
      r.gone = gone; return r;
    }
    // for the card's large drawing: that slide as the canvas resolves one (its words, its own things, its theme's parts as this slide has them)
    function layView(id) {
      var r = layAs(id), c = cv(), own = {}, v = { title: "", lead: "", objs: [], own: own }; r.gone.forEach(function (x) { own[x] = { hide: 1 }; });
      r.objs.forEach(function (q) { if (q.of !== "theme") { v.objs.push(q); return; } if (q.k === "title") v.title = q.t || ""; if (q.k === "subtitle") v.lead = q.t || ""; if (partChanged(q)) own[q.id] = partClean(q); });
      if (c.ground) { if (c.ground.c) v.bg = c.ground.c; if (c.ground.pic) v.pic = c.ground.pic; }
      return { view: v, kept: r.kept, aside: r.aside, over: r.over, straight: r.straight, small: r.small };
    }
    // one step of Undo; a table's rows and columns go along with its size, as when it is sized by hand
    function layGo(id) {
      if (E.shut) return; if (E.typing) typeEnd(); if (E.crop) cropEnd(); menuShut(); var r = layAs(id), was = {};
      (cv().objs || []).forEach(function (q) { if (q.k === "table") was[q.id] = [copy(q), tbRowsH(q)]; });
      var did = edit(function () {
        var c = cv(); r.objs.forEach(function (q) { var w = was[q.id]; if (w && (w[0].w !== q.w || w[0].h !== q.h)) tbSized(q, w[0], w[1], !(q.fit === "shrink" && !q.rh) && r.tight.indexOf(q.id) < 0); });
        c.objs = r.objs; if (r.gone.length) c.gone = r.gone; else delete c.gone; E.sel = []; E.changed = true;
      });
      var k = id === "blank" ? "" : P.layouts.told(r); say(!did ? T("The slide stands as it did.") : T("Layout changed.") + (k ? " " + k : ""));
    }
    // what the shell's card asks of the slide that stands (PORTAL.editor.current().layouts()): null where a slide has no layouts
    function layHook() { return layCan() ? { wear: function () { return E.W; }, view: layView, go: layGo } : null; }
    function layOpen() { if (P.shell.slides.layouts) P.shell.slides.layouts(E.sid); }
    // a press on an empty place does what its chip does: a text's and the title's is typed in, a picture's takes a file, a chart's opens the one
    // window that adds a chart (at Create a chart with a figure's form, for a figure). Dragged, it moves as anything does
    function emptyHead(q) { return E.mode === "slide" && !!q && q.of === "theme" && isHead(q) && !q.t && getComputedStyle(nodeOf(q.id) || E.over).visibility !== "hidden"; }      // one whose hint steps aside under a title of two lines (step FX27) asks for nothing: a press chooses it, as before
    function placeCan(q) { return !!q && !E.hand && !E.brush && !E.tool && !E.stepIn && !E.trigIn && !coreHeld(q) && (isPlace(q) || emptyHead(q)); }
    function placeGo(q, at) {
      if (q.k === "pic") { focusSel(); placePick(q); } else if (q.k === "chart") { focusSel(); chartWin(q.id, q.fig ? "figure" : ""); }
      else if (canType(q)) typeStart(q.id, at || "end"); else return false;
      return true;
    }
