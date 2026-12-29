    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: chartCard, chartRows, lookFx, lookSecs, noteRow, optCards, pageCtx, paneKind, paneSecs, paneWear, picPlaceSec, tileKind, tileLookSecs
    uses head.js: barKind, colon, coreHeld, coreOf, coreOn, E, el, fromFile, IC, icon, isEnd, P, T, TYPO
    uses hero.js: heroCards
    uses ground.js: bgCtx
    uses insert.js: isLine
    uses drawing.js: chartOwn, chIo, chMenuRow, chMonthWords, isPlace
    uses tabletools.js: tbSecs
    uses steps.js: clickSec, showsSec, steppable, stripObj, stripOwn, trigable
    uses appear.js: apCan, apSec
    uses foot.js: ftSec
    uses motion.js: ctlOwn, moCan, motionSec
    uses looks.js: lookInSec
    uses blocks.js: blkCard, blkDesign, blkFigCards
    uses shapes.js: manySecs, shCards
    uses window.js: wnCan, wnIntoSec, wnSec
    uses ideas.js: idCan, idList, idSentence, wordsSec
    uses figin.js: figSec
    uses notes.js: noteCan, noteSec
    uses living.js: lvSec
    uses thennow.js: tnSec
    uses timeplay.js: tpSec
    uses matter.js: depthSec, matlSec, mtrSec
    uses ends.js: animSecOf, endCtx, endSections, fileAs, filePicRow, slideCtx, slideSections, stayRow
    uses layoutcard.js: placeGo
    uses panel.js: boxSaid, colourRowO, cornerIc, fileChip, fkNow, fontList, fontStack, fv, htmlSec, isHead, logoSec, lookCtx, lookSections, one1,
      rows, sizeSec, slideLogoSec, tokName, turnRow, typoChip
    uses dashpanel.js: dAbout, tileCards
    uses dashmany.js: dmSecs
    uses leads.js: leadable, leadsSec
    uses files.js: advSec, arrangeSec, boxSec, fillSaid, fxSec, heldSec, lettersSec, lineSaid, lstyleSaid, numSec, picRow, stylesSec, tboxSec
    */
    // ---- THE ONE PANE BUILDER (plan step OL1 with PN2; the owner's observations 244, 247 and 249: "When a user clicks on a tile, be it
    // on a slide or on a dashboard, all of its capabilities should be shown in the right pane"; "any capability works one way"). Whatever
    // is chosen, a slide's thing, several things, a dashboard's tile or its strip of steps, or nothing on a page or the home's band, `paneSecs` makes the right pane's cards:
    //   1. a thing whose own capability is switched off (Settings > Admin Control) shows the one card that says so;
    //   2. its kind is named (`paneKind`);
    //   3. which cards, in which order, is asked of THE ONE TABLE, PORTAL.cards.of (which asks the core engine what is allowed here);
    //   4. each card is made by its maker (`thingCards`, `tileCards`: a map by the card's id), and only those the table names.
    // No list of cards and no place of a card stands anywhere else: the slide's `objSections`, `objSecs` and `objSecs0`, the dashboard's
    // `dSecs`, and `withClick`, `withMotion` and `withWords` (which each found their own place in a list) are deleted from the codebase.
    // A maker that reads how a thing is kept (a canvas's thing keeps `f`, a tile keeps `fx`) asks what the thing is, never the surface:
    // plan steps OL-2 and OL-3 make those one.
    function paneRun(ids, M) {
      var out = [];
      ids.forEach(function (id) { var s = typeof M[id] === "function" ? M[id]() : M[id]; if (Array.isArray(s)) s.forEach(function (x) { if (x) out.push(x); }); else if (s) out.push(s); });
      return out;
    }
    // THE CARDS' ICONS, one table by the card's id (step PN1b): in a pane that wears the form `top` in full (PORTAL.panel.wears, the builder's one list) every
    // card has its icon before its name, an icon of the app's one set; a pane that does not wear it shows none, as before. A later step that turns a kind
    // adds its cards' icons here, never in a card's maker
    function paneIcons() { return { stepsin: "presentation", lookin: "eye", figs: "hash", lvs: "activity", styles: "a-large-small", typo: "type", para: "pilcrow", lists: "list", leads: "link", tbox: "text-cursor-input", letters: "type-outline", size: "scaling", box: "square", fx: "sparkles",
      depth: "layers", matl: "gem", words: "message-square-text", click: "mouse-pointer-click", motion: "route", arrange: "bring-to-front", coreoff: "power-off",
      dials: "sliders-horizontal", shfig: "glass-water", shlook: "palette", look: "paint-bucket", border: "square-dashed", lstyle: "pen-line", text: "text-cursor-input", adv: "blend", line: "spline", many: "shapes", shwin: "app-window",      // a shape's, a line's and several things' (step PN2a)
      pic: "image", icon: "star", logo: "stamp", html: "code", num: "hash", foot: "panel-bottom", anim: "clapperboard",      // a picture's, an icon's, a logo's, a live object's, a page number's, a footer's, a file's own animations (step PN2b)
      blk: "chart-column", "blko-what": "calculator", "blko-by": "group", "blko-filt": "funnel", "blko-outs": "eye-off", "blko-fmt": "hash", "blko-aim": "target", blks: "wand-sparkles", blkc: "palette", blkl: "tag", blkm: "users", blkf: "squircle", blkp: "play", blkn: "sticky-note", fill: "paint-bucket",
      steps: "list-ordered", stepc: "palette", steplk: "eye", looks: "eye", stfont: "type", out: "contrast", spot: "lightbulb", cam: "camera", stepp: "timer", stepvw: "funnel", stepfx: "split", within: "layers", flow: "play", ctl: "sliders-horizontal",
      slname: "tag", sltheme: "swatch-book", bg: "image", slide: "presentation", where: "folder", follow: "link", pwords: "type", colours: "palette", faces: "a-large-small", sizes: "ruler", areas: "shapes", tiles: "layout-grid", move: "film", end: "file-up", theme: "settings-2",      // a slide's, a theme's page's, a cover's and a closing's with nothing chosen (step PN2d)
      hfaces: "a-large-small", hsize: "scaling", basics: "droplet", dcharts: "chart-column", dtiles: "layout-grid", dtables: "table", dfile: "panel-top", dfoot: "panel-bottom", "dfoot-n": "link", sx: "sliders-horizontal" }; }      // the band's, a design theme's sections'; a living block's, a strip's of steps, a controller's (step PN2c)
    function paneWear(secs, of) { if (!P.panel.wears(of)) return secs; var I9 = paneIcons(); secs.forEach(function (s) { var i9 = s && (I9[s.id] || I9[String(s.id).replace(/\d$/, "n")]); if (s && !s.icon && i9) s.icon = i9; }); return secs; }
    // a place kept for a picture, still empty: one card on a slide's layout and a dashboard's tile, only its rows differ (step AF-G, the audit's row 12)
    function picPlaceSec(rows) { return { id: "pic", title: "Picture", note: "A place for a picture: it shows only here, until it holds one.", rows: rows }; }
    function paneSecs(S) {
      S = S || {};
      if (S.M) return paneRun(P.cards.of("tiles", { mode: "dash", where: "dash" }), dmSecs(S.M));      // several tiles of a dashboard (step PC1b)
      if (S.A) {                                                      // a dashboard's tile
        var trow = tileRow(S.A.kind);
        if (trow && P.core && P.core.can(trow, "dashboards") && P.core.off(trow, "dashboards")) return [heldSec(trow)];      // it stays drawn, placed and removed on the dashboard itself
        var TC = tileCards(S.A); if (S.A.kind === "chart" && noteCan()) TC.notes = noteSec(S.A.id);      // a chart tile's callouts (plan step Y2)
        if (S.A.kind === "chart") TC.tn = function () { return tnSec(S.A.id); };      // then and now (plan step Y5)
        if (S.A.kind === "chart") TC.tplay = function () { return tpSec(S.A.id); };      // play through time (plan step Y4)
        if (S.A.kind === "chart") TC.mtr = function () { return mtrSec(S.A.id); };      // a chart with matter (plan rows AL1, BL1, BL8)
        var TX = { k: function (n) { return "t." + n; }, id: function (n) { return "ed-dt-" + n; } }; if (!TC.depth) TC.depth = function () { return depthSec(TX); }; if (!TC.matl) TC.matl = function () { return matlSec(TX); };      // its height and material (plan rows AL2, F15)
        return paneRun(P.cards.of(tileKind(S.A.kind), { mode: "dash", where: "dash" }), TC);
      }
      // a page with nothing chosen (observation 470): a theme's cover, main and closing page, a presentation's own cover or closing, a
      // slide of one's own; one row of the table says which cards and in which order, a card a page has nothing for is not made
      if (S.page) return paneRun(P.cards.of(E.mode === "theme" ? "tpage" : "slide", { mode: E.mode === "theme" && !E.dk ? "theme" : "slide", where: barKind() }), pageCards());
      if (S.file) return paneRun(P.cards.of("tfile", { mode: "theme" }), S.file);      // a design theme's section Downloaded file (step TH-F, observation 473): its cards, made by sections.js
      if (S.hero) return paneRun(P.cards.of("hero", { mode: "theme", where: barKind() }), heroCards());      // the home's band, nothing chosen (observation 458): its ground and its size
      if (S.strip) return paneRun(P.cards.of("strip", { mode: "dash", where: "dash" }), thingCards([S.strip], S.strip, "strip"));      // a dashboard's strip of steps, handed as a thing: the slide's strip's own cards (plan step AF-B)
      var list = S.list || [], q = list.length === 1 ? list[0] : null, held = list.filter(coreHeld);
      if (held.length) return [heldSec(coreOf(held[0])), arrangeSec(list, true), sizeSec(list, true)];      // it stays drawn, chosen, moved, sized, ordered and removed
      // a tile's text or picture in hand on a dashboard (plan step OL2): the thing's own cards as on a slide, from the one row of its
      // kind, read for a dashboard (what is allowed there); where the tile stands, how large, and the steps it shows in are the tile's.
      // A table of one's own the same way since step AF-E1 (the audit's finding F3, row 13): its cards are the one row of a table,
      // what a click on it does, what it follows and its sentence are the tile's as any tile's (the core engine's rows), its size
      // the grid's and no order, by nature (the card table's `@thing`)
      if (E.dt && q) {
        var A9 = dAbout(), T9 = A9 ? tileCards(A9) : {}, M9 = thingCards(list, q, paneKind(list)), row9 = A9 ? tileRow(A9.kind) : "";
        if (row9 && P.core && P.core.can(row9, "dashboards") && P.core.off(row9, "dashboards")) return [heldSec(row9)];      // switched off on dashboards: it stays drawn, placed and removed
        M9.stepsin = T9.stepsin || null; M9.size = T9.size || null;
        if (M9.size && Array.isArray(M9.size.rows) && (q.k === "shape" || q.k === "icon") && !isLine(q)) M9.size = Object.assign({}, M9.size, { rows: M9.size.rows.concat([turnRow()]) });      // a shape or an icon turns inside its tile, the slide's own line (plan step OL-3b)
 M9.words = T9.words || null; M9.click = T9.click || null; M9.motion = T9.motion || null;      // what follows and the recipes are the tile's (plan step OL-3)
        if (T9.ptitle && M9.pic && Array.isArray(M9.pic.rows)) M9.pic = Object.assign({}, M9.pic, { rows: M9.pic.rows.concat(T9.ptitle) });      // a picture's tile: its title and its note
        return paneRun(P.cards.of(paneKind(list), { mode: "dash", where: "dash", own: true }), M9);
      }
      var kind = paneKind(list);
      return paneRun(P.cards.of(kind, { mode: E.mode === "slide" && !E.hero ? "slide" : "theme", where: barKind(), own: !!q && q.of !== "theme" }), thingCards(list, q, kind));      // the home's band is read as a designed page (observation 458): no card of a slide's own (where it leads)
    }
    // ---- the makers of a page's own cards (nothing chosen), by their ids. On a theme the cards its three pages share (Basics, Colours,
    // Fonts, Text sizes, Tiles, Theme) stand on the cover, the main and the closing page alike (the owner: "Show on all three"); a
    // change there acts on all three, as it always did. A presentation's own cover or closing holds none of them: nothing there writes a theme
    function pageCards() {
      var M = {}, put = function (s) { if (s && s.id && !M[s.id]) M[s.id] = s; };
      if (E.mode !== "theme") { slideSections().forEach(put); return M; }
      if (isEnd()) endSections().forEach(put);
      if (!E.dk) lookSections().forEach(function (s) { if (s && (E.which === "main" || { follow: 1, colours: 1, faces: 1, sizes: 1, tiles: 1, theme: 1 }[s.id])) put(s); });
      return M;
    }
    // its keys: the card Background's first (`bgCtx`), then a cover's and a closing's own, then the theme's shared ones
    function pageCtx() {
      if (E.mode !== "theme") return bgCtx(slideCtx());
      if (E.dk) return bgCtx(endCtx());
      var L = lookCtx(), N = isEnd() ? endCtx() : null, own = function (k) { return !!N && /^(end\.|w\.|move\.|shapes$|anim$)/.test(k); };
      return bgCtx({ get: function (k) { return own(k) ? N.get(k) : L.get(k); }, changed: function (k) { return own(k) ? N.changed(k) : L.changed(k); }, back: function (k) { if (own(k)) N.back(k); else L.back(k); }, set: function (k, v, o1) { if (own(k)) N.set(k, v, o1); else L.set(k, v, o1); } });
    }
    // ---- a kind's name in the one table
    // a tile: by what it is (PORTAL.cards.kind); a table of figures and a tile of words are named apart from a canvas's table and text
    function tileKind(k) { return { table: "pivot", picture: "pic" }[k] || k; }      // a tile of the one text or picture reads the canvas's own row (plan step OL2)
    function tileRow(k) { return P.cards.row(k); }      // a tile's row of the core engine's table
    // a canvas's thing or things
    function paneKind(list) {
      var q = list.length === 1 ? list[0] : null, k = q ? q.k : "";
      if (!q) return "many";
      if (k === "steps") return "strip"; if (k === "ctl") return "ctl"; if (k === "blk") return "block";
      // a thing of a file's own slide (step S8), while the slide has no strip of steps it could show in
      if (q.sp && fromFile() && !(stripObj() && list.some(steppable))) {
        if (k === "shape") return isLine(q) ? "fline" : "fshape"; if (k === "pic") return "fpic";
        if (k === "art") { var fa = fileAs(q); return fa === "pic" ? "filepic" : fa === "line" ? "fileline" : fa === "shape" ? "fileshape" : "fileart"; }
        return "filewords";
      }
      return q.ft ? "foot" : isHead(q) ? "head" : isLine(q) ? "line" : k === "pic" && isPlace(q) ? "picplace" : k === "chart" && isPlace(q) ? "chplace" : k === "chart" ? (q.tb ? "lchart" : "chart") : k;
    }
    // ---- the makers of a canvas's thing: the kind's own cards by their ids, then the cards every kind may show
    function thingCards(list, q, kind) {
      var M = {}, own = kind === "many" ? manySecs(list).concat([arrangeSec(list, true), sizeSec(list, true)])
        : kind === "strip" ? stripOwn(list) : kind === "ctl" ? ctlOwn(list)
        : kind === "block" ? [blkCard()].concat(blkFigCards(), blkDesign(), tileLookSecs(q), [sizeSec(list, true), arrangeSec(list)])
        : /^f/.test(kind) && q.sp ? fileOwn(list, q, q.k) : thingOwn0(list, q, q.k);
      own.forEach(function (s) { if (!s || !s.id) return; if (/^ch-/.test(s.id)) (M.options = M.options || []).push(s); else if (!M[s.id]) M[s.id] = s; });
      if (kind === "lchart") M.lchart = M.chart;
      // the steps it shows in (step S14b), the look in hand (step L3), its sentence (plan step RG2), what a click on it does (step
      // S14c) and what it follows (step L1): each where the thing can take it; where each stands is the table's
      M.stepsin = function () { return !list.some(steppable) ? null : apCan() ? apSec() : stripObj() ? showsSec() : null; };      // on a slide: when it appears where the slide is presented, with a strip or without (step PS1)
      M.notes = function () { return q && q.k === "chart" && !q.tb && noteCan() ? noteSec(q.id) : null; };      // its callouts (plan step Y2)
      M.figs = function () { return q && q.k === "text" ? figSec(q) : null; };      // its live figures (plan step Y1)
      M.lvs = function () { return q && q.k === "text" ? lvSec(q) : null; };      // a living sentence (plan step TD1)
      M.tn = function () { return q && q.k === "chart" && !q.tb ? tnSec(q.id) : null; };      // then and now (plan step Y5)
      M.tplay = function () { return q && q.k === "chart" && !q.tb ? tpSec(q.id) : null; };      // play through time (plan step Y4)
      M.mtr = function () { return q && q.k === "chart" && !q.tb ? mtrSec(q.id) : null; };      // a chart with matter (plan rows AL1, BL1, BL8)
      var FX9 = { k: function (n) { return "f." + n; }, id: function (n) { return "ed-o-" + n; } }; M.depth = function () { return q ? depthSec(FX9) : null; }; M.matl = function () { return q ? matlSec(FX9) : null; };      // its height and material (plan rows AL2, F15)
      M.lookin = function () { return list.some(function (x) { return x.k !== "steps"; }) ? lookInSec() : null; };
      M.words = function () { return q && idCan(q) && (idSentence(q).lines.length || idList(q).length) ? wordsSec(q) : null; };
      M.leads = function () { return q && (leadable(q) || (q.k === "text" && E.mode === "slide" && q.of !== "theme")) ? leadsSec() : null; };      // where it leads: a web address, a page, a slide (step PC1)
      M.click = function () { return q && trigable(q) ? clickSec(q) : null; };
      M.motion = function () { return q && moCan(q) ? motionSec(q) : null; };
      M.shwin = function () { return q ? (wnCan(q) ? wnSec(q) : null) : wnIntoSec(list); };      // any shape as a window (plan step SH8)
      if (!M.size) M.size = function () { return sizeSec(list); };
      return M;
    }
    // ---- ONE MAKER OF THE LOOK CARDS (plan step OL2, decision 2519; the owner: "Finish it in OL-2 now"). Typography, Fill, Border and
    // Effects of a chart, a linked chart and a living block on a slide and of a tile on a dashboard are these four cards, one set of
    // rows, each value drawn on both by the canvas's one rule (`boxStyle`). `X` only says how this thing is asked, never which rows:
    // its keys and ids (`k`, `id`), a colour's row (`colour`), a value as it stands (`val`), a colour's words (`said`), what "nothing
    // set" is called there (`asIs`), and its effects' reader and writer (`fx`). The dashboard's `tileCards` rows and the slide's
    // `tileLookSecs` are deleted from the codebase.
    function lookFx() { return ["drop", "inner", "glow"]; }      // the effects a box of this kind takes (a function: a part's own `var` is not there for another part)
    function lookSecs(X) {
      var filled = function () { var v = X.val("fill"); return !!v && v !== "none"; }, lined = function () { var v = X.val("ln"); return !!v && v !== "none"; };
      var strike = {}; strike[X.k("s")] = "Strike"; var fx = X.fx(), shOn = function () { var v = X.val("sh"); return v === 1 || v === true; };
      return [
        { id: "typo", title: "Typography", fold: true, note: "Family and colour dress every word in it; size, style, highlight and alignment its title.", rows: [
          { ctl: "font", key: X.k("font"), label: "Family", id: X.id("font"), mark: true, list: fontList, stack: fontStack },
          { ctl: "num", key: X.k("pt"), label: "Size", unit: "pt", min: 6, max: 96, step: 1, dec: 1, mark: true, id: X.id("pt") },
          { ctl: "flags", key: X.k("style"), label: "Style", mark: true, id: X.id("style"), opts: [[X.k("b"), "Bold", IC.bold], [X.k("i"), "Italic", IC.italic], [X.k("u"), "Underline", IC.under], [X.k("s"), "Strikethrough", IC.strike]], short: strike },
          X.colour("c", "Colour", X.asIs), X.colour("hl", "Highlight", "None"),
          { ctl: "seg", key: X.k("al"), label: "Align", only: true, mark: true, id: X.id("al"), opts: [["left", "Align left", IC.al], ["center", "Centre", IC.ac], ["right", "Align right", IC.ar]], short: { left: "Left\u2060", right: "Right" } }] },
        { id: "fill", title: "Fill", fold: X.open !== "fill", summary: function () { var v = X.val("fill"), v2 = X.val("fill2"); return filled() ? X.said(v) + (v2 && v2 !== "none" ? " · " + T("Gradient") : "") + " · " + (100 - (+X.val("fa") || 0)) + "%" : T(X.asIs); }, rows: [
          X.colour("fill", "Fill", X.asIs), X.colour("fill2", "Second colour", "None", filled),
          { ctl: "slider", key: X.k("fa"), label: "Transparency", min: 0, max: 95, step: 5, unit: "%", mark: true, id: X.id("fa"), when: filled },
          { ctl: "num", key: X.k("pad"), label: "Padding", unit: "px", min: 0, max: 96, step: 1, dec: 0, id: X.id("pad"), place: "Auto", start: 14, none: true }] },      // emptied, it is the box's own again ("Auto"): no arrow of its own, so the label column keeps its width in a language of long words
        { id: "border", title: "Border", fold: true, summary: function () { var w = X.val("lw"); return lined() ? T({ dash: "Dashed", dot: "Dotted" }[X.val("ld")] || "Solid") + " · " + (w != null && w !== "" ? w : 1) + " pt" : T(X.asIs); }, rows: [
          X.colour("ln", "Colour", X.asIs),
          { ctl: "num", key: X.k("lw"), label: "Width", unit: "pt", min: 0, max: 12, step: 0.25, dec: 2, mark: true, id: X.id("lw"), place: "Auto", start: 1, none: true },
          { ctl: "seg", key: X.k("ld"), label: "Dash", tiles: true, cols: 3, mark: true, id: X.id("ld"), when: lined, opts: [["solid", "Solid", IC.solid], ["dash", "Dashed", IC.dash], ["dot", "Dotted", IC.dot]] },
          { ctl: "seg", key: X.k("r"), dkey: X.k("rk"), label: "Corners", tiles: true, say: false, id: X.id("rk"), opts: [[0, "Square", cornerIc(0)], [8, "Soft", cornerIc(3.5)], [16, "Round", cornerIc(6.5)], [40, "Pill", cornerIc(9)]] },
          { ctl: "num", key: X.k("r"), label: "Corner", unit: "px", min: 0, max: 40, step: 1, dec: 0, mark: true, id: X.id("r"), place: "Auto", start: 9, none: true }] },
        { id: "fx", title: "Effects", fold: true, summary: function () { var l = fx.summary ? fx.summary() : ""; return T(shOn() ? "Shadow" : "No shadow") + (l && l !== T("None") ? " · " + l : ""); },
          rows: [{ ctl: "switch", key: X.k("sh"), words: "Shadow", id: X.id("sh"), mark: true }].concat(fx.rows || []), add: fx.add }];
    }
    // how a chart, a linked chart and a living block of a canvas are asked: the thing chosen, its `f`, through the pane's context
    function thingLook(q) {
      var val = function (n) { var x = one1(); return x ? fv(x, n) : ""; };
      return { k: function (n) { return "f." + n; }, id: function (n) { return "ed-o-" + n; }, val: val, said: function (v) { return T(tokName(v)); }, asIs: "As the theme has it",
        colour: function (n, label, none, when) { var r = colourRowO(n, label, "ed-o-" + n, when || null), show = r.show; r.show = function () { var v = val(n); return v === "" || v == null ? { hex: "", words: none } : show(); }; return r; },
        fx: function () { return fxSec(q, lookFx()); } };
    }
    function tileLookSecs(q) { return lookSecs(thingLook(q)); }
    // a thing of a file's own slide (step S8): moved, sized, turned, removed; its words retyped
    function fileOwn(list, q, k) {
      // the slide's animations first, as the page's panel lists them (the mock's Cover), where it has some
      // Round step R6 (the owner's observation 40: "Everything from the file becomes modifiable"): a shape of the file takes a fill, a
      // border and an opacity, a line its colour and width, a picture another picture in its place, each over the file's own drawing
      // (PORTAL.canvas.draw, `fileLook`), and all of them effects; a value changed is marked against the file's and given back as the
      // file has it. What has no such look (a table of the file) is moved, sized and ordered
      // Round step R6b: a thing the canvas has a twin for is a shape, a line or a picture of the page: its ordinary panel (a shape's
      // form, fill, gradient, border and words; a line's heads; a picture's crop and corner), each value marked against the file's
      if (k === "shape" || k === "pic") return [animSecOf(true)].concat(thingOwn0(list, q, k));      // a file's own thing keeps its file's animations: no Motion card (step L1)
      var an = animSecOf(true), fa = fileAs(q), relabel = function (r) { return r.key === "f.ln" ? Object.assign({}, r, { label: "Colour", when: null }) : r.key === "f.lw" ? Object.assign({}, r, { label: "Width", when: null, min: 0 }) : r; };
      // what the canvas has no twin for stays drawn from its file, and says why (round step R6b)
      var stay = stayRow(q);
      if (k === "art") {
        if (fa === "pic") return [an, { id: "pic", title: "Picture", note: "Another picture stands in its place, cut as your file cuts it.", rows: stay.concat([filePicRow()], rows(["op"], q)) }, fxSec(q, ["drop", "inner", "glow", "blur", "refl", "3d"]), arrangeSec(list), sizeSec(list, true)];
        if (fa === "line") return [an, { id: "line", title: "Line", summary: lineSaid, rows: stay.concat(rows(["ln", "lw", "op"], q).map(relabel)) }, fxSec(q, ["drop", "glow", "blur", "refl"]), arrangeSec(list), sizeSec(list, true)];
        if (fa === "shape") return [an, { id: "look", title: "Fill", summary: fillSaid, rows: stay.concat(rows(["fill", "op"], q)) }, { id: "border", title: "Border", summary: lineSaid, rows: rows(["ln", "lw"], q).map(relabel) }, fxSec(q, ["drop", "inner", "glow", "blur", "refl", "3d"]), arrangeSec(list), sizeSec(list, true)];
        var sz0 = sizeSec(list); sz0.rows = stay.concat(sz0.rows || []); return [an, sz0, arrangeSec(list, true)];
      }
      // its words: their look and their paragraph, its box where its file draws one, its effects
      return [an, { id: "typo", title: "Typography", chip: fileChip(TYPO), rows: rows(["font", "pt", "fw", "style", "c", "hl", "case"], q) },
        { id: "para", title: "Paragraph", rows: rows(["al", "an", "lh", "ls", "warp"], q) }].concat(      // the curve its words follow (round step R6d)
        fa === "shape" ? [{ id: "box", title: "Box", fold: true, summary: boxSaid, rows: rows(["fill", "ln", "lw"], q).map(relabel) }] : [], [fxSec(q), sizeSec(list), arrangeSec(list)]);
    }
    // ---- ONE CHART CARD, for a chart on a slide and a chart tile of a dashboard (plan step OL1; before it the slide's `chartSecs` and
    // the dashboard's `dSecs` each built one). `X` only says how this chart is asked: its keys and ids (`k`, `id`), where its figures
    // come from and the window that changes it (`from`, `fromGo`), its forms and their drawings, its note's key, the months of its
    // page and those it keeps to, the members it can light, whether a living block can show it, and the rows only its place has
    // (`figs`: Its figures; `more`: a slide's Its page and Its view). Every row reads and writes through the pane's one context.
    function noteRow(key, id, place) { return { ctl: "text", key: key, label: "Note", id: id, max: 400, place: function () { return T(place); } }; }
    // a tile that lives anywhere (group FR-S, plan row F31): the Chart card's row Put it on a website, one code for a slide's chart and a
    // dashboard's chart tile (`X.web()`: the chart as another page reads it), the core engine's row `anywhere`; the window is PORTAL.anywhere's
    function awRows(X) {
      if (typeof X.web !== "function" || !P.anywhere) return [];
      return [{ ctl: "button", key: X.k("web"), label: "Elsewhere", id: X.id("web"), icon: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M3 12h18", "M12 3c3.5 3.5 3.5 14.5 0 18", "M12 3c-3.5 3.5-3.5 14.5 0 18"], words: "Put it on a website",
        hint: T("This chart, alive, on any web page or internal page"), when: function () { return coreOn("anywhere") && !!X.web(); }, act: function () { P.anywhere.open(X.web()); } }];
    }
    // one maker of each of a chart's own rows, for both forms of its card
    function fromRow(X) {
      return { ctl: "custom", key: X.k("from"), label: "Figures from", make: function (ctx, paint) {
        var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: X.id("from"), title: T(X.fromTip) }), nm = el("span", { class: "pn-cv ed-trn", translate: "no" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
        b.addEventListener("click", function () { X.fromGo(); });
        paint(function () { nm.textContent = X.from(); b.setAttribute("aria-label", colon(T("Figures from"), nm.textContent)); });
        return b;
      } };
    }
    function monthsRow(X) {
      var years = []; X.months.forEach(function (m) { var y = m.slice(0, 4); if (years.indexOf(y) < 0) years.push(y); });
      var mopts = [["", "All months"], ["l1", "The latest month"], ["l3", "The last 3 months"], ["l6", "The last 6 months"], ["l12", "The last 12 months"]].concat(years.reverse().map(function (y) { return ["y" + y, y, true]; }));
      return chMenuRow(X.k("months"), "Months", X.id("months"), function () { return mopts; }, function () { return [chMonthWords(X.fmonth()), false]; });
    }
    function litRow(X) {
      return chMenuRow(X.k("lit"), "Lit", X.id("lit"), function () { return X.members().map(function (m) { return [m[0], m[1], !/^\d{4}-\d\d$/.test(m[0])]; }); }, function (v) {
        if (!(v || []).length) return ["None"];
        var on = X.members().filter(function (m) { return v.indexOf(m[0]) >= 0; }).map(function (m) { return m[1]; });
        return on.length ? [on.length > 3 ? on.slice(0, 3).join(", ") + " +" + (on.length - 3) : on.join(", "), true] : ["None"];
        }, {});
    }
    // the Chart card in the form of the data source's panel (step CP1): the sentence of what the chart shows, where its figures come from, the
    // gallery, and what else can be done with it as tiles. Its title, note, months and lit members stand in the cards of its options (`chartRows`)
    function chartTop(X) {
      var O = X.opts, rs = O ? P.optRows.rows(O.say, X.io) : [], acts = [], doing = {}, no = {}, all = (X.forms || []).concat(X.no || []); (X.no || []).forEach(function (f) { no[f[0]] = f[2]; });
      function deed(k, words, ic, r) { if (!r) return; acts.push([k, words, ic, function () { var w = typeof r.words === "function" ? r.words() : r.words; return r.hint || w; }]); doing[k] = r; }
      rs.push({ ctl: "tiles", kind: "one", cols: 4, tall: 3, art: true, key: X.k("form"), name: "Form", id: X.id("form"), opts: all.map(function (f) { return [f[0], f[1], function () { return X.art(f[0]) || icon(IC.chart); }]; }),
        off: function (ctx, k) { return no[k] || ""; },      // one that does not fit stands greyed after the others and says why (F220)
        finds: all.length > 12 ? { label: "Find a chart", place: T("Find a chart"), words: function (k) { var f = all.filter(function (x) { return x[0] === k; })[0]; return [f[1], T(f[1])]; }, said: function (n) { return n ? [[String(n), true], [n === 1 ? "chart found" : "charts found"]] : [["No chart by that name."]]; } } : null });
      rs.push(fromRow(X));
      (X.figs || []).concat(X.more || [], awRows(X)).forEach(function (r) { var k = r.key.replace(/^.*\./, ""); deed(k, k === "figs" ? "Edit the figures" : typeof r.words === "string" ? r.words : r.label, r.icon, r); });
      if (X.alive) deed("alive", "Bring it to life", IC.blk || IC.play, { hint: T("The same figures as a living block that plays"), act: function () { X.aliveGo(); } });
      if (acts.length) rs.push({ ctl: "tiles", kind: "acts", cols: 4, key: X.k("do"), label: "Do with it", id: X.id("").replace(/-$/, ""), opts: acts,
        off: function (ctx, k) { var r = doing[k]; return (r.when && !r.when(ctx)) || (r.off && r.off(ctx)) ? T(k === "view" ? "It shows the kept view." : "Not for this chart.") : ""; }, act: function (ctx, k, b) { doing[k].act(ctx, b); } });
      return { id: "chart", title: "Chart", form: "top", icon: IC.chart, summary: X.summary, note: X.note, rows: rs };
    }
    // the rows of a chart's own that stand in the cards of its options, by the card: its title and note, its months, its colours and lit members
    function chartRows(X, colours) {
      return { leg: [{ ctl: "text", key: X.k("title"), label: "Title", id: X.id("title"), max: 80, place: X.titlePlace }, noteRow(X.memo, X.id("memo"), X.memoPlace)],
        where: (X.months || []).length ? [monthsRow(X)] : [], look: colours.concat(X.canLit ? [litRow(X)] : []) };
    }
    function chartCard(X) {
      if (X.opts) return chartTop(X);
      var rs = [fromRow(X)];
      if (X.own) {
        rs.push({ ctl: "seg", tiles: true, small: true, cols: 7, key: X.k("form"), label: "Form", id: X.id("form"), opts: (X.forms || []).map(function (f) { return [f[0], f[1], function () { return X.art(f[0]) || icon(IC.chart); }]; }) });
        rs.push({ ctl: "text", key: X.k("title"), label: "Title", id: X.id("title"), max: 80, place: X.titlePlace });
        rs.push(noteRow(X.memo, X.id("memo"), X.memoPlace));
        if ((X.months || []).length) rs.push(monthsRow(X));
        if (X.canLit) rs.push(litRow(X));
      }
      rs = rs.concat(X.figs || []);
      // bring it to life (plan step LO2; the owner's observation 163: "one click turns a chart into its living block and back")
      if (X.alive) rs.push({ ctl: "button", key: X.k("alive"), label: "Living block", id: X.id("alive"), icon: IC.blk || IC.play, words: "Bring it to life", hint: T("The same figures as a living block that plays"), act: function () { X.aliveGo(); } });
      rs = rs.concat(awRows(X));                                       // a tile that lives anywhere (group FR-S, plan row F31)
      rs = rs.concat(X.more || []);
      var KPI = { figure: 1, spark: 1, score: 1 }, GRID = { table: 1, pivot: 1 };
      return { id: "chart", title: KPI[X.form] ? "Big figure" : GRID[X.form] ? "Table" : "Chart", summary: X.summary, note: X.note, rows: rs };
    }
    // the cards of a chart's own options, as its page's engine says them (`optsOf`; round step R18): each section a card, its rows by
    // `chOptRows`; `first` the rows that stand first in its Look (its own colour and the others'); `secOf(id)` the section as it stands now
    function optCards(secs, nowOf, pre, idPre, first, secOf) { return P.optRows.cards(secs, chIo(nowOf, pre, idPre), first, secOf); }
    // each kind's own cards on a canvas, as its panel has shown them since the round steps R3 to R13
    function thingOwn0(list, q, k) {
      var out = [];
      if (isHead(q)) out = [{ id: "typo", title: "Typography", chip: typoChip(TYPO), rows: rows(["font", "pt", "fw", "style", "c", "hl", "case"], q) },
        { id: "para", title: "Paragraph", rows: rows(["al", "an", "lh", "ls", "sb", "sa"], q) }];
      else if (k === "num") out = (E.mode === "slide" ? [] : [numSec()]).concat([{ id: "typo", title: "Typography", chip: typoChip(["font", "pt", "c"]), rows: rows(["font", "pt", "c", "al"], q) }]);      // how it counts is the theme's
      else if (k === "logo") out = [E.mode === "slide" ? slideLogoSec(q) : logoSec(q)];      // on a slide its own file, over the theme's (step N13)
      else if (k === "html") return [htmlSec(q), sizeSec(list), arrangeSec(list)];      // a live object (step N13)
      else if (k === "box") out = [{ id: "box", title: "Box", note: "A place for content: once the main area holds a page's first tiles, the next ones stand in the places, in reading order. Its fill and border are its own.", summary: boxSaid, rows: rows(["fill", "grad", "fill2", "ld", "ln", "lw", "rk", "r", "pad"], q) }];
      else if (k === "main") out = [{ id: "box", title: "Box", note: "Each page's content stands here; on a slide the area itself is not drawn. Its box dresses each tile in it, over the Look's tiles.", summary: boxSaid, rows: rows(["fill", "grad", "fill2", "ld", "ln", "lw", "rk", "r", "pad"], q) },
        { id: "typo", title: "Typography", fold: true, note: "The words of the tiles in it, on a slide.", chip: typoChip(["font", "pt", "fw", "b", "i", "u", "s", "c"]), rows: rows(["font", "pt", "fw", "style", "c", "al", "lh", "ls"], q) }];
      else if (q.ft) out = (E.mode === "slide" || !coreOn("text") ? [] : [ftSec()]).concat([{ id: "typo", title: "Typography", chip: typoChip(["font", "pt", "c"]), rows: rows(["font", "pt", "fw", "style", "c", "case", "al"], q) }]);
      else if (k === "text") return [stylesSec(q), { id: "typo", title: "Typography", chip: typoChip(TYPO), rows: rows(["font", "pt", "fw", "style", "c", "hl", "case"], q) },
        { id: "para", title: "Paragraph", fold: true, rows: rows(["al", "lh", "ls"], q) }, { id: "lists", title: "Lists", fold: true, rows: rows(["list", "ind", "sb", "sa"], q) }].concat(      // folded, each saying its value (round step R3)
        [tboxSec(q), lettersSec(q), sizeSec(list, true), boxSec(q, true), fxSec(q), arrangeSec(list)]);
      else if (isLine(q)) return [{ id: "line", title: "Line", rows: rows(["lnc", "lwl", "ldl", "fll", "dp", "a1", "z1", "a2", "z2"], q) }, { id: "lstyle", title: "Line style", fold: true, summary: lstyleSaid, rows: rows(["cmpd", "cap", "jn", "lt", "lgr", "lgs", "lga"], q) }, sizeSec(list), fxSec(q), arrangeSec(list)];
      // a shape's look as the owner chose it (round step R3, the mock's cards): its fill, its border, its words' room; its size folded
      else if (k === "shape") return shCards(q).concat([{ id: "look", title: "Fill", summary: fillSaid, rows: rows(["form", "pts", "fk"], q).concat(rows(["fill", "grad"], q).map(function (r) { var w0 = r.when; return Object.assign({}, r, { label: r.key === "f.fill" ? "Colour" : r.label, when: function () { return fkNow(one1()) === "solid" && (!w0 || w0()); } }); }),
          rows(["ga", "gpre", "gstops", "fpic", "ftile", "tex", "texc", "pat", "patfg", "patbg", "ffa", "op"], q)) },      // round step R11: the fill's kind, then what it takes (a gradient's stops on a bar in the place of its second colour)
        { id: "border", title: "Border", summary: lineSaid, rows: rows(["ld", "ln", "lw", "dp"], q).map(function (r) { return r.key === "f.ln" ? Object.assign({}, r, { label: "Colour" }) : r.key === "f.lw" ? Object.assign({}, r, { label: "Width" }) : r; }) },      // in the Border card, its colour and its width
        { id: "lstyle", title: "Line style", fold: true, summary: lstyleSaid, rows: rows(["cmpd", "cap", "jn", "lt", "lgr", "lgs", "lga"], q) },
        tboxSec(q, true),
        { id: "typo", title: "Typography", fold: true, note: "The shape's own words: a double click types them.", rows: rows(["font", "pt", "fw", "style", "c", "al"], q) },
        stylesSec(q, true), lettersSec(q),
        fxSec(q), advSec(q), arrangeSec(list), sizeSec(list, true)]);
      else if (k === "table") return tbSecs(list);                    // a table (step S13a): its rows and columns, then its size, its place and its order
      else if (k === "chart" && isPlace(q)) return [{ id: "chart", title: q.fig ? "Figure" : "Chart", note: "A place for a chart: it shows only here, until it holds one.", rows: [{ ctl: "button", key: "ch.add", label: q.fig ? "Figure" : "Chart", id: "ed-ch-add", icon: IC.chart, words: q.fig ? "Add a figure" : "Add a chart", act: function () { placeGo(q); } }] }, sizeSec(list), arrangeSec(list)];      // a layout's place still empty (step SL1)
      else if (k === "chart") return chartOwn(list);                // a live chart (step S14): where its figures come from and its own view, its tile, its colours, its size and order
      else if (k === "pic" && isPlace(q)) return [picPlaceSec([picRow()]), sizeSec(list), arrangeSec(list)];      // a layout's place still empty (plan step S12c)
      else if (k === "pic") return [{ id: "pic", title: "Picture", note: q.sp && fromFile() ? "Your file's own picture. Another one may stand in its place." : "", rows: ((E.mode === "slide" && q.of === "theme") ? [] : [q.sp && fromFile() ? filePicRow() : picRow()]).concat(rows(["pfit", "crop", "op", "alt"], q)) }, sizeSec(list),
        { id: "look", title: "Appearance", rows: rows(["rk", "r", "ld", "ln", "lw"], q) }, fxSec(q), advSec(q), arrangeSec(list)];
      else if (k === "icon") return [{ id: "icon", title: "Icon", rows: rows(["icon", "iw", "motion", "play", "c"], q) }, sizeSec(list), arrangeSec(list)];
      out.push(sizeSec(list, isHead(q)));
      if (isHead(q)) out.push({ id: "box", title: "Box", fold: true, summary: boxSaid, rows: rows(["fill", "grad", "fill2", "ld", "ln", "lw", "rk", "r", "pad"], q) }, fxSec(q));      // a title's and a subtitle's effects (decision 109)
      if (k === "logo" && (E.mode !== "slide" || q.of !== "theme")) out.push(arrangeSec(list));                    // decision 132; a slide's own logo box is ordered as its other things are (step N13)
      return out;
    }
