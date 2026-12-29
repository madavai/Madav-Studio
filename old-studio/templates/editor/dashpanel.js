    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: dAbout, dashHide, dashPanel, dashPick, dColourDef, dCtx, dFresh, dIc, dInkWords, dRows, dSnapOn, dStepIn, dSteps, dTheme, optRowOf,
      tileCards, tileSizeSec
    uses head.js: bringIn, C, copy, coreOn, cv, docName, E, el, finish, IC, icon, O_DASH, P, SL_IC, T, TOKN
    uses screen.js: layout, paintStrip, paintTop, say
    uses dash.js: dashAct, dashSay, dashWhere
    uses drawing.js: chIo, chMonths, drawOver, lkCard
    uses gestures.js: layersSet
    uses typing.js: brushTop
    uses figtable.js: ftGet, ftSecs, ftSet
    uses steps.js: clickSec, enterNow, enterPut, menuAt, onGet, onPut, showsSec, stepChosen, stepCtxGet, stepCtxSet, steppable, stripObj, trigable,
      trigEnd
    uses motion.js: ctlCard, mcGet, mcOne, mcPut, moCan, moGet, moPut, moSig, motionSec, tileQ
    uses recipes.js: rcGet, rcPut, rcSig
    uses looks.js: lkCtxGet, lkCtxSet, lkSig, lookInSec, looksSec
    uses blocks.js: bkGet, bkNow, bkPut, blkCard, blkDesign, blkFigCards
    uses window.js: wnKey, wnSec, wnTile, wnTileGet, wnTileSet
    uses ideas.js: idCan, idSentence, wordsSec
    uses panel.js: colourRow, paintPanel, paneFrame, tokOf, whoNow
    uses dashmany.js: dmPanel
    uses dashtable.js: dtSync, dtType
    uses pane.js: chartCard, chartRows, lookFx, lookSecs, noteRow, optCards, paneSecs, paneWear, picPlaceSec, tileKind
    uses files.js: fxRead, fxSec, fxWrite
    */
    // ---- one panel and one formatting model on a dashboard (plan step U3; the owner's observations 90 and 91: "one editor and panel, one
    // chart window, one formatting model"; "the same Properties panel cards; Copy the look; the list of everything; one Undo"). A tile
    // chosen on the dashboard (a click on it) shows its cards in the slide's own panel, in N3's layout, in the place of the studio
    // frame's docked pane and format ribbon: a chart's options (the engine's `optsOf`, as a chart on a slide), its words (a tile of
    // text), Typography, Paragraph, Fill, Border, Effects, Size and position. Which cards, in which order, is the rule of values
    // PORTAL.cards.of; a tile's look is the canvas's own (PORTAL.canvas.fmt, lookRead and lookWrite: plan step OL2); Copy the look is PORTAL.cards.brush and give; the list of everything is PORTAL.cards.list.
    // This part only draws rows of the one builder and asks the dashboard's engine (`dash()`); every change shows on the tile at once,
    // is kept, and is one step of the dashboard's own Undo. A colour is the default ("App colour") and Pick a colour (step N4).
    function dIc(k) { return { figure: IC.num, table: IC.table, text: IC.text, owntable: IC.table, picture: IC.pic, lchart: IC.chart, block: IC.blk, shape: IC.shape, icon: IC.star }[k] || IC.chart; }
    function dAbout() { if (E.dAb === undefined) { try { E.dAb = O_DASH.api.about() || null; } catch (e) { E.dAb = null; } } return E.dAb; }
    function dMembers() { var A = dAbout(); if (!A || typeof A.members !== "function") return []; if (!A.mb) { try { A.mb = A.members() || []; } catch (e) { A.mb = []; } } return A.mb; }      // the members a chart tile can light, read once for the tile as it stands (plan step OL1)
    function dAlive() { var A = dAbout(); if (!A || typeof A.alive !== "function") return false; if (A.al === undefined) { try { A.al = !!A.alive(); } catch (e) { A.al = false; } } return A.al; }      // whether a living block can show the chart tile, asked once for the tile as it stands
    function dFresh() { E.dAb = undefined; E.dMn = undefined; E.dRw = undefined; E.dSt = null; }      // (`dSt`: the strip and the tiles as things, editor/steps.js)
    function dRows() { if (E.dRw === undefined) { try { E.dRw = O_DASH.api.rows() || []; } catch (e) { E.dRw = []; } } return E.dRw; }
    function dOptSig(A) { return A && A.opts ? (A.opts.cards || A.opts.secs).map(function (s) { return s.rows.filter(function (r) { return !r.off; }).map(function (r) { return r.k + (r.kind === "seg" ? r.opts.length : ""); }).join(","); }).join("|") : "-"; }
    function dOptRow(k) { var A = dAbout(); return A && A.opts ? optRowOf(A.opts, k) : null; }
    // a chart's row by its key: the engine's rows (sections, say, cards: the last that has the key) listed once for each reading; the panel asks at every paint of every row
    function optRowOf(O, k) {
      var W = optRowOf.kept || (optRowOf.kept = new WeakMap()), m = W.get(O); if (!m) { m = new Map(); O.secs.concat(O.say || [], O.cards || []).forEach(function (s) { s.rows.forEach(function (r) { m.set(r.k, r); }); }); W.set(O, m); }
      return m.get(k) || null;
    }
    // on a dashboard the default is the app colour (step N4); on one that wears a design theme, the theme's brand, "Theme colour" (plan step U8)
    function dColourDef() { var w = dWear(); if (w && w.def) return w.def; return P.colour && P.colour.def ? P.colour.def() : null; }
    // the design theme the dashboard wears (plan step U8; the owner's observation 91): "" the house theme. It is chosen by the shell's one
    // dropdown of themes (`thDrop`, PORTAL.shell.themes.drop; step DT3 of docs/briefs/DT.md and the engines' review, row 12: "The
    // dropdown everywhere"), House first, "Manage themes…" last: "Theme" and the name of the one worn, each theme drawn tiny in its list
    function dWear() { try { return O_DASH.api.wear() || null; } catch (e) { return null; } }
    function dWearDrop(ctx, paint) {
      var TS = P.shell && P.shell.themes, key = function () { return (dWear() || {}).key || "house"; };
      if (!TS || !TS.drop) return el("span", { class: "pn-cv", text: T("House") });
      // its last line, "Manage themes…", leaves the dashboard's screen as Done does and opens Settings > Design themes
      var d = TS.drop({ id: "ed-dt-wear", side: "end", house: true, value: key(), manage: TS.open ? function () { finish(false, function () { TS.open(); }); } : null, picked: function () { var k = d.key(), r = false; try { r = O_DASH.api.wearSet(k === "house" ? "" : k); } catch (e) {} dFresh(); if (r) dashSay(true); if (E.panel) E.panel.paint(); } });
      d.el.classList.add("ed-thd"); paint(function () { d.set(key()); });
      return d.el;
    }
    // a place kept for a picture on a dashboard takes the file chosen for it (read and cleaned as a slide's picture is)
    function dashPicInto() {
      var A = dAbout(); if (!A) return;
      bringIn({ from: "place", makes: ["pic"], done: function (f) {
        if (!f) return;
        P.pictures.take(f, "slide").then(function (g) {
          var d = C.picTile(g), ok = false; try { ok = O_DASH.api.thingPut(A.id, { k: "pic", x: 0, y: 0, w: d.w, h: d.h, src: g.src, lock: 1 }); } catch (e) {}      // the one size rule (step AF-G)
          dFresh(); dashSay(!!ok, "This dashboard cannot take it here.");
        }, function (e) { say(T(e && e.message || "This picture could not be read.")); });
      } });
    }
    function dInkWords(v) { var c = (C.PAGE_INKS || []).filter(function (x) { return x[0] === v; })[0]; return v === "brand" ? (dColourDef() || {}).words || "App colour" : c ? c[1] : "Your colour"; }
    // a tile's colour row: the one maker (`colourRow`, editor/panel.js; step AF-G), the tile handing how it keeps a colour (the page's names)
    // a chart's own colours show the theme's in a row, as on a slide (decision 9539; step WO1, F562): those of the theme the dashboard wears, else the app's
    function dTheme() { var P0 = (dWear() || {}).pal || C.palette((P.company || {}).colours); return TOKN.slice(0, 7).filter(function (t) { return P0[t[0]]; }).map(function (t) { return [P0[t[0]], t[1]]; }); }
    function dColour(k, label, id, none, when) {
      var fa = function (k2) { return k2 === "fill" ? function () { var A = dAbout(); return A ? +A.look.fa || 0 : 0; } : k2 === "oth" ? function () { var A = dAbout(); return A && A.look.oa != null ? +A.look.oa : 55; } : null; };
      return colourRow({ key: function (k2) { return "t." + k2; }, fa: fa, val: function (k2) { var A = dAbout(); return (A && A.look[k2]) || ""; }, unset: function () { return { hex: "", words: none }; },
        ink: function (v, k2) { var A = dAbout(), df = dColourDef(); return v === "brand" && df ? df.hex : (A && A.inks[k2]) || ""; }, name: function (v) { return dInkWords(v); }, theme: /^(acc|oth)$/.test(k) ? dTheme : null }, k, label, id, when);
    }
    // how a dashboard's tile is asked by the one maker of the look cards: its look `fx` through the dashboard (`look`), one step each
    function tileLook() {
      var val = function (n) { var A = dAbout(); return A ? A.look[n] : ""; }, list = function () { var A = dAbout(); return A && Array.isArray(A.look.fx) ? copy(A.look.fx) : []; };
      var AX = { list: list, change: function (fn) { var l = list(), r = fn(l); if (Array.isArray(r)) l = r; var ok = false; try { ok = O_DASH.api.look("fx", l.length ? l.slice(0, 8) : undefined); } catch (e) {} dFresh(); dashSay(!!ok); dashPanel(); },
        ink: function (v) { return { hex: C.ink(v, C.palette()), words: dInkWords(v) }; }, theme: null };
      return { k: function (n) { return "t." + n; }, id: function (n) { return "ed-dt-" + n; }, val: val, said: function (v) { return T(dInkWords(v)); }, asIs: "As the tile has it", open: "fill",
        colour: function (n, label, none, when) { return dColour(n, label, "ed-dt-" + n, none, when); }, fx: function () { return fxSec(null, lookFx(), AX); } };
    }
    function dSnapOn() { try { return !!O_DASH.api.snap(); } catch (e) { return true; } }
    function dLay() { try { return O_DASH.api.lay(); } catch (e) { return "rows"; } }
    function dSizeSaid() { var A = dAbout(); if (!A) return ""; return (A.at ? A.at[2] + " × " + A.at[3] + " " + T("columns") : (parseInt(String(A.size).slice(1), 10) || 6) + " " + T("columns")) + (A.at && dSnapOn() ? " · " + T("Snap to columns") : ""); }
    // placing (plan step U4): the dashboard's layout, rows or canvas, and "Snap to columns" (whole columns and rows, else a quarter of each)
    function dSnapRow() { return { ctl: "switch", key: "d.snap", words: "Snap to columns", id: "ed-dt-snap", when: function () { try { return O_DASH.api.lookFree(); } catch (e) { return false; } } }; }
    // where a tile stands and how wide it is; of several tiles (`many`: { id, what the head says }) the width and, on a free canvas, the height they share (step PC1b)
    function tileSizeSec(free, sizes, many) {
      var num = { min: 1, max: 40, step: dSnapOn() ? 1 : 0.25, dec: dSnapOn() ? 0 : 2 }, w = { ctl: "seg", key: "d.size", label: "Width", id: "ed-dt-size", tiles: true, small: true, cols: sizes.length, opts: sizes.map(function (z) { return [z[0], z[1], function () { return el("span", { class: "ed-chg", text: z[0].slice(1) }); }]; }) };
      return { id: "size", title: many ? "Size" : "Size and position", fold: true, summary: many || dSizeSaid, rows: !free ? [w] : many ? [
        Object.assign({ ctl: "num", key: "at.w", label: "Columns wide", id: "ed-dm-w", place: "Mixed", start: 6 }, num, { min: 2, max: 12 }), Object.assign({ ctl: "num", key: "at.h", label: "Rows high", id: "ed-dm-h", place: "Mixed", start: 6 }, num), dSnapRow()] : [
        Object.assign({ ctl: "pair", label: "Position", keys: ["at.x", "at.y"], letters: ["X", "Y"], names: ["Column", "Row"], id: "ed-dt-pos" }, num, { max: 400 }),
        Object.assign({ ctl: "pair", label: "Size", keys: ["at.w", "at.h"], letters: ["W", "H"], names: ["Columns wide", "Rows high"], id: "ed-dt-wh" }, num), dSnapRow(),
        { ctl: "switch", key: "d.zn", words: "Behind the tiles: a zone", id: "ed-dt-zn", when: function () { var a = dAbout(); return !!a && a.zn != null; } }] };
    }
    // the makers of a tile's cards, by their ids (which of them show, and in which order, is the one table's: `paneSecs`)
    function tileCards(A) {
      var S = {}, ch = A.kind === "chart" || A.kind === "figure" || A.kind === "table", note = noteRow("d.memo", "ed-dt-memo", "A note under the tile");
      // a chart: the Chart card and the cards of its options a chart on a slide shows (`chartCard`, `optCards`: plan step OL1), asked
      // through the dashboard's engine; its own colour and the others' in Look
      if (ch) {
        var fName = function () { var a = dAbout(), f = a && (a.forms || []).filter(function (x) { return x[0] === a.form; })[0]; return f ? T(f[1]) : ""; };
        var CX = { opts: A.opts && A.opts.cards ? A.opts : null, io: chIo(dOptRow, "o.", "ed-dt-o-"), k: function (n) { return n === "memo" ? "d.memo" : "o." + n; }, id: function (n) { return "ed-dt-" + n; }, form: A.form, forms: A.forms || [], no: A.noforms || [], art: function (f) { var a = null; try { a = O_DASH.api.art(f); } catch (e) {} return a; },
          from: function () { var a = dAbout(); return a && a.from ? a.from : docName(); }, fromGo: function () { try { O_DASH.api.from(); } catch (e) {} }, fromTip: "Where its figures come from",
          own: true, memo: "d.memo", memoPlace: "A note under the tile", titlePlace: function () { var a = dAbout(); return a ? a.said || P.shell.lang.t(a.name, true) : T("Its title"); },
          months: A.months || [], fmonth: function () { var a = dAbout(); return (a && a.fmonth) || []; },
          canLit: !!A.canLit, members: dMembers,
          web: function () { var w = null; try { w = O_DASH.api.web(); } catch (e) {} return w; },
          alive: dAlive(), aliveGo: function () { var ok = false; try { ok = O_DASH.api.alive(); } catch (e) {} dFresh(); if (ok) dashSay(true); },
          figs: [], more: [], summary: fName, note: "" }; S.chart = chartCard(CX);
        // a chart of another source: its figures, where they are the reader's own (step AF-D), right under where they come from: a line of its own, for a small tile cuts words as long as these (decision 5510; step WO1, F558)
        if (A.figs) S.chart.rows.splice(1 + S.chart.rows.map(function (r) { return r.key; }).indexOf(CX.k("from")), 0, { ctl: "button", key: "d.figs", label: "Its figures", id: "ed-dt-figs", icon: IC.table, words: "Edit the figures in Data Factory", act: function () { try { O_DASH.api.figures(); } catch (e) {} } });
        var colours = [
          dColour("acc", "Colour", "ed-dt-acc", "As the dashboard has it"),
          dColour("oth", "Others", "ed-dt-oth", "As the chart's colour", function () { var a = dAbout(); return !!a && !!(a.lit && a.lit.length); })];
        S.options = optCards(A.opts ? A.opts.cards || A.opts.secs : [], dOptRow, "o.", "ed-dt-o-", CX.opts ? chartRows(CX, colours) : colours,
          function (id) { var a = dAbout(); return a && a.opts ? a.opts.secs.filter(function (y) { return y.id === id; })[0] : null; }).concat(ftSecs({ key: "o.tv", id: function () { var a = dAbout(); return a && a.form === "table" ? a.id : ""; }, table: function (id) { return O_DASH.api.table(id); },
            put: function (l) { var why = ""; try { why = O_DASH.api.opt("cv", l) || ""; } catch (e) { why = "This tile could not take it."; } dFresh(); dashSay(!why); if (why) say(why); return !why; } }));
      } else if (A.kind === "std") {      // a standard KPI of a built-in page; a chart of another source is a chart above (step AF-D)
        S.chart = { id: "chart", title: "Chart", note: "A standard KPI of this page: the page draws it from its data.", summary: function () { return T("Standard"); },
          rows: [].concat((A.forms || []).length ? [{ ctl: "seg", tiles: true, small: true, cols: 7, key: "d.as", label: "Form", id: "ed-dt-as", opts: A.forms.map(function (f) { return [f[0], f[1], function () { var a = null; try { a = O_DASH.api.art(f[2]); } catch (e) {} return a || icon(IC.chart); }]; }) }] : [],
            [note]) };
      }
      // a tile's own title (a table's, a place's): its row; a table's cells, a text's words and a picture are the canvas's own thing,
      // in hand on the stage with the slide's cards (plan steps U3b and OL2)
      if (A.fields) {
        var frows = A.fields.map(function (f) { return { ctl: "text", key: "d.f." + f.k, label: f.label, id: "ed-dt-f-" + f.k, max: 80, place: function () { return P.shell.lang.t(f.place, true); } }; });
        if (A.kind === "owntable") S.table = { id: "table", title: "Table", note: "The one table: its cells, filters, formats and formulas are changed in the table's own panel.", rows: frows.concat([
          { ctl: "button", key: "d.table", label: "Its cells", id: "ed-dt-table", icon: IC.table, words: "Type in its cells", act: function () { dtType(); } },      // typed where it stands (plan step U3b)
          { ctl: "switch", key: "d.fd", words: "Its filters filter the dashboard", id: "ed-dt-fd", when: function () { var a = dAbout(); return !!a && a.tb; } }]) };
        else if (A.kind === "place") S.place = { id: "place", title: "A place for a chart", rows: [{ ctl: "button", key: "d.part", label: "Chart", id: "ed-dt-part", icon: IC.pencil, words: "Choose its chart", act: function () { try { O_DASH.api.from(); } catch (e) {} } }].concat(frows) };      // the one Add a chart: the chart chosen takes the place
        else if (A.kind === "picture") { S.ptitle = frows.concat([note]);      // a picture's tile: its title and its note, rows of the Picture card (`paneSecs`)
          if (!A.thing) S.pic = picPlaceSec([{ ctl: "button", key: "d.part", label: "Picture", id: "ed-dt-part", icon: IC.pic, words: "Choose a picture", act: function () { dashPicInto(); } }].concat(S.ptitle)); }      // the one card of a place for a picture (step AF-G)
      }
      // a living block (plan step LD1): the slide's own Block card (editor/blocks.js), its values through the dashboard (`blockOf`, `blockSet`)
      if (A.kind === "block") { S.blk = blkCard(); blkFigCards().concat(blkDesign()).forEach(function (c9) { S[c9.id] = c9; }); }      // and its design options (plan step LO1)
      // a linked chart (plan step U3c): the slide's own card of a linked chart, its values through the dashboard (`link`)
      if (A.kind === "lchart") S.lchart = lkCard({ there: function () { var a = dAbout(); return !!a && !!a.lkt; }, where: "Table on this dashboard", c1: function () { var a = dAbout(); return a && a.lk && a.lk.c1 || "brand"; },
        go: function () { var a = dAbout(); if (a && a.lkt && !a.lkh) dashPick(a.lkt); else if (a && a.lkh) say("The table is hidden: show it first."); } });
      // Typography, Fill, Border and Effects: the one maker of the look cards (`lookSecs`, editor/pane.js; plan step OL2), asked for a tile
      lookSecs(tileLook()).forEach(function (c9) { S[c9.id] = c9; });
      S.size = tileSizeSec(!!A.at, A.sizes);
      S.shwin = function () { var A = dAbout(); return A && A.win && C.win && coreOn("shwin") ? wnSec(A, wnTile()) : null; };          // any shape as a window on a chart tile and a block tile (plan step SH4)
      S.lookin = function () { return lookInSec(); };                 // the look in hand in one line, the slide's own card (plan step OL-3b)
      S.stepsin = function () { return stripObj() && stepChosen().some(steppable) ? showsSec() : null; };      // the steps it shows in, how it comes in, what a step points at: the slide's own card, made for the tile as the thing it is (plan step AF-B)
      // what the tile follows and its recipes (plan step OL-3): the slide's own When … then and Motion cards, made for the tile as the
      // thing it is; where they stand and whether they show is the one table's (PORTAL.cards, the core engine's rows "when" and "motion")
      S.words = function () { var q = tileQ(); return q && idCan(q) && idSentence(q).lines.length ? wordsSec(q) : null; };      // a tile that can be said in words
      S.click = function () { var q = tileQ(); return q && trigable(q) ? clickSec(q) : null; };
      S.motion = function () { var q = tileQ(); return q && moCan(q) ? motionSec(q) : null; };
      S.ctl = function () { var q = mcOne(); return q ? ctlCard(q) : null; };      // a controller tile (plan step CT1): the slide's own Controller card, made for the tile as the thing it is
      return S;
    }
    // ---- steps on a dashboard (plan step U6; the owner's observation 94: "a user can build a dashboard like a storyline", chosen "Each
    // step lights its tiles"). Since plan step AF-B nothing of the steps is made here: the strip chosen shows the slide's strip's own
    // cards (`stripOwn`, editor/steps.js; PORTAL.cards.of("strip")), a tile chosen the slide's own "Shows in" (`showsSec`), their values
    // read and changed by the slide's own `stepCtxGet`, `stepCtxSet`, `enterNow` and `enterPut`, on the strip and the tiles the
    // dashboard's engine hands as things (`tileSteps`). What stays here reads the strip for the screen's head and its other parts
    function dSteps() { try { return O_DASH.api.steps(); } catch (e) { return null; } }
    function dStepSig(SS) { return SS ? SS.num + (SS.out === "spot" ? "!" : "") + SS.chips.map(function (c) { return c.id + "=" + (c.name || ""); }).join("|") : ""; }
    function dStepIn() { var SS = dSteps(); if (!SS || !SS.chips.length) return null; return SS.chips.filter(function (c) { return c.id === (E.dStepIn || SS.at); })[0] || SS.chips.filter(function (c) { return c.on; })[0] || SS.chips[0]; }
    function dStepInk(c) { var df = dColourDef() || { hex: "", words: "App colour" }; if (!c || !c.c) return { hex: df.hex, words: df.words, own: false }; var hx = /^#/.test(c.c) ? c.c : ""; try { if (!hx) hx = P.canvas.ink(c.c, P.canvas.palette()); } catch (e) {} return { hex: hx || df.hex, words: "Your colour", own: true }; }
    function dCtx() {
      function said(why) { dFresh(); if (why) say(why); else dashSay(true); }
      return {
        get: function (k) {
          if (k.indexOf("mc.") === 0) { var cq = mcOne(); return cq ? mcGet(cq, k.slice(3)) : undefined; }      // a controller tile's own values (plan step CT1)
          if (k.indexOf("mo.") === 0 || k.indexOf("rc.") === 0) { var tq = tileQ(); return !tq ? undefined : k.charAt(0) === "m" ? moGet(tq, k.slice(3)) : rcGet(tq, k.slice(3)); }      // what the tile follows and its recipe chosen: the slide's own cards (plan step OL-3)
          if (k.indexOf("se.") === 0) return stepChosen().some(function (x) { return x.shows && x.shows.length; }) ? enterNow(k.slice(3)) : undefined;      // how the tile comes in and goes out, the slide's own lines (plan step AF-B)
          if (k.indexOf("sp.") === 0) { var sq = stripObj(); return sq ? stepCtxGet([sq], k) : undefined; }      // the strip's own values and the steps the tile shows in, the slide's own (plan step AF-B)
          if (k.indexOf("st.") === 0) return stepCtxGet(stepChosen(), k);
          if (k.indexOf("lk.") === 0) return lkCtxGet(k);              // the Looks card's own, as on a slide (plan step OL-3b)
          if (k.indexOf("on.") === 0) { var oq = tileQ(); return oq ? onGet(oq, k.slice(3)) : undefined; }      // what a click on the tile does, the slide's own lines (plan step OL-3b)
          if (k.indexOf("ch.l.") === 0 || k === "ch.c1") { var L = dAbout(); return L && L.lk ? (k === "ch.c1" ? L.lk.c1 || "brand" : P.tables.linkGet(L.lk, L.lkh, k.slice(5))) : undefined; }      // a linked chart (plan step U3c)
          if (k === "d.snap") return dSnapOn(); if (k === "d.lay") return dLay();
          if (wnKey(k)) return wnTileGet(k);                             // the tile's window (plan step SH4)
          if (k.indexOf("bk.") === 0) { var bq = bkNow(); return bq ? (k === "bk.name" ? (dAbout() || {}).title || "" : bkGet(bq, k.slice(3))) : undefined; }      // a living block's own values (plan step LD1)
          var A = dAbout(); if (!A) return undefined; var p = k.split(".");
          if (k === "t.pad") return A.look.pad != null && A.look.pad !== "" ? Math.round(A.look.pad * 96) : undefined;      // padding in pixels, as on a slide (kept in inches)
          if (p[0] === "fx") { var fe = (A.look.fx || [])[+p[1]]; return fe ? fxRead(fe, p[2]) : undefined; }      // one value of an effect (the one Effects card)
          if (p[0] === "t") return A.look[p[1]];
          if (k === "o.months") { var mf = A.fmonth || [], mh = ["", "l1", "l3", "l6", "l12"].concat((A.months || []).map(function (m) { return "y" + m.slice(0, 4); })).filter(function (c) { return JSON.stringify(chMonths(A, c)) === JSON.stringify(mf); })[0]; return mh != null ? mh : "~"; }      // the months it keeps to, as a chart on a slide says them (plan step OL1)
          if (k === "o.lit") return (A.lit || []).slice();
          if (p[0] === "o") { if (p[1] === "tv") return ftGet(k.slice(5)); if (p[1] === "form") return A.form; if (p[1] === "title") return A.title; var r0 = dOptRow(k.slice(2)); return r0 ? r0.v : undefined; }
          if (p[0] === "at") return A.at ? A.at["xywh".indexOf(p[1])] : undefined;
          if (k === "d.memo") return A.memo; if (k === "d.size") return A.size; if (k === "d.as") return A.as || ""; if (k === "d.fd") return !!A.fd; if (k === "d.zn") return !!A.zn;
          if (p[1] === "f") { var f = (A.fields || []).filter(function (x) { return x.k === p[2]; })[0]; return f ? f.v : ""; }
          return undefined;
        },
        set: function (k, v, o) {
          var api = O_DASH.api, p = k.split("."), why = ""; o = o || {};
          if (p[0] === "lk") { lkCtxSet(k, v, o); return; }           // the Looks card's own, as on a slide (plan step OL-3b)
          if (p[0] === "on") { var oq = tileQ(); if (oq) onPut(oq, k.slice(3), v); return; }      // what a click on the tile does (plan step OL-3b)
          if (p[0] === "mc") { var cq = mcOne(); if (cq) mcPut(cq, k.slice(3), v, o); return; }
          if (p[0] === "se" || p[0] === "sp" || p[0] === "st") {      // the steps: the slide's own (plan step AF-B), kept through the dashboard's doorway, one step of its Undo
            var sq = stripObj(); if (!sq) return;
            if (p[0] === "se") enterPut(k.slice(3), v, o); else stepCtxSet(p[0] === "sp" ? [sq] : stepChosen(), k, v, o);
            if (!o.live && !o.cancel) dashSay(true); return;
          }
          if (p[0] === "mo" || p[0] === "rc") { var tq = tileQ(); if (tq) { if (p[0] === "mo") moPut(tq, k.slice(3), v, o); else rcPut(tq, k.slice(3), v, o); } return; }
          if (wnKey(k)) { if (o.cancel) return; wnTileSet(k, v); dFresh(); if (!o.live) dashSay(true); if (E.panel) E.panel.paint(); return; }      // the tile's window (plan step SH4), a slider's burst one step
          try {
            if (p[0] === "bk") { var bq = bkNow(); if (bq) bkPut(bq, k.slice(3), v, o); if (o.live) return; }
            else if (k.indexOf("ch.l.") === 0) { if (!(o.live && k !== "ch.l.title")) api.link(k.slice(5), k === "ch.l.title" && !o.live ? String(v || "").trim() : v); }
            else if (k === "ch.c1") { if (o.cancel) return; api.link("colour", tokOf(v) || v); }
            else if (k === "t.pad") api.look("pad", v === "" || v == null ? undefined : Math.round(Math.max(0, Math.min(96, +v)) / 96 * 100) / 100, o);
            else if (p[0] === "fx") { if (o.cancel) api.look("fx", undefined, o); else { var fl = copy((dAbout() || { look: {} }).look.fx || []), fe = fl[+p[1]]; if (fe) { fxWrite(fe, p[2], v); api.look("fx", fl, o); } } }
            else if (p[0] === "t") { if (/^(c|hl|fill|fill2|ln|acc|oth)$/.test(p[1]) && v && !o.cancel) { var df = dColourDef(); v = df && String(v).toUpperCase() === String(df.hex).toUpperCase() ? "brand" : v; } api.look(p[1], v, o); }
            else if (k === "d.snap") { api.snapSet(!!v); why = v ? "Tiles land on whole columns and rows." : "Tiles land freely, a quarter of a column at a time."; }
            else if (k === "d.zn") { api.zoneSet(!!v); why = v ? "It stands behind the tiles now: lay tiles on it to group them." : "It lies over the tiles again. Move it without Alt to push them aside."; }
            else if (k === "d.lay") { if (!api.laySet(v)) why = v === "canvas" ? "A free canvas needs a wider window." : ""; }
            else if (p[0] === "at") { if (o && o.live) return; api.look(p[1], +v, o); }      // a place typed counts once it is typed whole: the others close up round it, so its first figure would move them all (step FX23)
            else if (k === "o.months") api.own("months", chMonths(dAbout(), v));
            else if (k === "o.lit") api.own("lit", v);
            else if (p[0] === "o" && p[1] === "tv") { ftSet(k.slice(5), v, o); return; }
            else if (p[0] === "o") { if (p[1] === "title" && !o.live) v = String(v || "").trim(); why = api.opt(k.slice(2), v) || ""; }
            else if (p[1] === "f") api.field(p[2], v);
            else if (p[0] === "d") api.field(p[1], v);
          } catch (e) { why = "This tile could not take it."; }
          said(o.live ? "" : why); if (E.panel) E.panel.paint();      // a figure half typed is refused without a word: the reason is said once it is typed whole (F333)
        },
        changed: function (k) { var A = dAbout(), p = k.split("."); if (!A || p[0] !== "t") return false; if (p[1] === "style") return ["b", "i", "u", "s"].some(function (x) { return A.set.indexOf(x) >= 0; }); return A.set.indexOf(p[1]) >= 0; },
        back: function (k) { var p = k.split("."); if (p[0] !== "t") return; try { if (p[1] === "style") ["b", "i", "u", "s"].forEach(function (x) { O_DASH.api.look(x, undefined); }); else O_DASH.api.look(p[1], undefined); } catch (e) {} said(""); if (E.panel) E.panel.paint(); },
        say: function (t) { say(t); }
      };
    }
    // the panel's head: the tile's kind and name, where it stands; its quick actions as on a slide (Copy the look, Put on a slide, Delete)
    function dHead(A) {
      var H = E.headActs; if (!H) return; H.textContent = "";
      function hb(id, ic, tip, fn, cls) { var b = el("button", { type: "button", class: "ib ed-ha" + (cls ? " " + cls : ""), id: id, title: T(tip), "aria-label": T(tip) }, [icon(ic)]); b.addEventListener("click", fn); H.appendChild(b); return b; }
      if (A) {
        hb("ed-brush", IC.brush, "Copy the look", function () { brushTop(false); });
        if (A.slides) hb("ed-dt-slide", SL_IC.slide, "Put on a slide", function (e) { dashSlides(e.currentTarget); });
        if (O_DASH.api.dup) hb("ed-hdup", C.IC.dup, "Duplicate", function () { dashAct("dup"); });
        hb("ed-hdel", C.IC.remove, "Delete", function () { try { O_DASH.api.del(); } catch (e) {} dFresh(); dashSay(true); }, "bad");
      }
      var lb = hb("ed-hlay", IC.layers, "Everything on this dashboard", function () { layersSet(!E.layOn); }); lb.classList.remove("ed-ha"); lb.classList.add("ed-hlay");
      E.headIc.textContent = ""; E.headIc.appendChild(icon(A ? dIc(A.kind) : IC.sample));
      var SS0 = A ? null : dSteps();
      if (!A && SS0 && SS0.sel) { E.headIc.textContent = ""; E.headIc.appendChild(icon(IC.steps || IC.sample)); E.headN.textContent = T("Steps"); E.headN.removeAttribute("translate"); E.headW.textContent = T("On this dashboard") + " · " + (SS0.chips.length === 1 ? T("1 step") : SS0.chips.length + " " + T("steps")); E.headW.removeAttribute("translate"); return; }
      if (!A) { var n = dRows().filter(function (r) { return r.on && !r.hidden; }).length, w = dashWhere(); E.headN.textContent = T("Dashboard"); E.headN.removeAttribute("translate"); E.headW.textContent = (n === 1 ? T("1 tile") : n + " " + T("tiles")) + (w ? " · " + w : ""); return; }
      E.headN.textContent = A.said || A.name; E.headN.setAttribute("translate", "no");
      if (A.kind === "lchart" && !(A.lk && A.lk.lt)) { E.headN.textContent = T("Linked chart"); E.headN.removeAttribute("translate"); }      // a linked chart with no title of its own: its kind, in the reader's language
      E.headW.textContent = T("On this dashboard") + (A.tab ? " · " + A.tab : ""); E.headW.removeAttribute("translate");
    }
    function dashPanel() {
      if (!E.pane) return;
      dtSync();                                                         // the thing in hand follows the tile chosen, also while the pane shows the list (a row of it chooses a tile)
      if (E.layOn && E.lay) { paintPanel(); return; }      // the pane shows Everything on this dashboard (AS1)
      // a tile's text or picture is in hand whenever its tile is chosen (plan step OL2): one pane, the thing's own cards with the tile's
      if (E.dt && E.dt.k !== "table" && !E.sel.length) { var q0 = (cv().objs || [])[0]; if (q0) { E.sel = [q0.id]; drawOver(); } }
      if (E.dt && E.sel.length) { paintPanel(); return; }      // a table tile's table in hand: the slide's own Table panel, PORTAL.cards.of("owntable", { mode: "dash", inside }) (plan step U3b)
      if (dmPanel()) return;                                            // several tiles chosen (step PC1b): what they share
      var A = dAbout(), focusId = document.activeElement && E.pane.contains(document.activeElement) ? document.activeElement.id : "";
      if (E.trigIn && (!A || A.id !== E.trigIn)) trigEnd();          // another tile chosen, or none: what the click acts on is put down (plan step OL-3b)
      var SS = dSteps(), strip = !A && !!SS && SS.sel;
      var kind = A ? "tile:" + A.id + ":" + A.kind + ":" + A.part + ":" + (A.at ? 1 : 0) + ":" + (A.forms || []).map(function (f) { return f[0]; }).join() + ":" + dOptSig(A) + ":" + (A.tb ? 1 : 0) + ":" + ((A.look && A.look.fx) || []).map(function (e) { return e.t; }).join("") + ":" + (A.canLit ? 1 : 0) + ((A.months || []).length ? 1 : 0) + ":" + dStepSig(SS) + moSig(tileQ()) + rcSig(tileQ()) + ":w" + (function () { var q = tileQ(); return q && idCan(q) ? idSentence(q).lines.length : 0; })() : strip ? "strip:" + dStepSig(SS) : "dash:" + (SS ? 1 : 0); kind += lkSig();      // its looks: their number and the one in hand (plan step OL-3b)
      if (E.panelKind === kind && E.panel) { E.panel.paint(); dHead(A); return; }
      var same = E.panelKind && kind.split(":")[1] && E.panelKind.split(":")[1] === kind.split(":")[1], old = E.pane.querySelector(".ed-pb"), top0 = same && old ? old.scrollTop : 0;
      E.panelKind = kind; var body = paneFrame();
      var dof = A && /^(picture|block|ctl)$/.test(A.kind) ? tileKind(A.kind) : "";      // what a tile is, said to the builder, so that its pane wears the form: a picture's that holds none yet (step PN2b), a living block's and a controller's (step PN2c); every other tile is laid as ever
      if (A) E.panel = P.panel.build(body, paneWear(paneSecs({ A: A }), dof), dCtx(), { kind: "tile-" + A.kind, of: dof, colour: dColourDef, theme: dTheme, who: whoNow });
      else if (strip) E.panel = P.panel.build(body, paneWear(paneSecs({ strip: stripObj() }), "strip"), dCtx(), { kind: "steps", of: "strip", colour: dColourDef, theme: dTheme, who: whoNow });
      else E.panel = P.panel.build(body, [{ id: "dash", title: "Dashboard", summary: false, note: "Click a tile to change it: its chart, its words, its fill, its border. A click on a text types in it.", rows: [
        { ctl: "button", key: "d.all", label: "Its tiles", id: "ed-dt-all", icon: IC.layers, words: "Everything on this dashboard", act: function () { layersSet(true); } },
        { ctl: "seg", key: "d.lay", label: "Layout", id: "ed-dt-lay", only: true, opts: [["rows", "In rows", IC.lrows], ["canvas", "Free canvas", IC.lfree]] }, dSnapRow(),
        { ctl: "custom", key: "d.wear", label: "Theme", make: dWearDrop }] }].concat(looksSec() ? [looksSec()] : []), dCtx(), { kind: "dash" });      // its looks, with nothing chosen, as a slide's own panel has them (plan step OL-3b)
      dHead(A);
      requestAnimationFrame(function () { if (E.panel) E.panel.measure(); if (same) body.scrollTop = top0; if (window.innerWidth <= 760) layout(false); });      // on a phone the sheet is as high as its cards: the dashboard ends over it
      if (focusId) { var f = document.getElementById(focusId); if (f) f.focus({ preventScroll: true }); }
    }
    // Put on a slide (the docked pane's own button in the frame): the reader's slides, then a new one, in the screen's one menu
    function dashSlides(b) {
      var rows = []; try { rows = O_DASH.api.slides(); } catch (e) {}
      if (!rows.length) { say("There is no slide to put it on."); return; }
      menuAt(rows.map(function (x) { return { k: "sl-" + x.k, t: x.words, raw: x.k !== "::new", ic: x.k === "::new" ? IC.plus : SL_IC.slide, fn: function () { x.go(); dashSay(true); } }; }), b, { kind: "dslide" });
    }
    // the list of everything on a dashboard: the slide's own builder (`layList`, editor/gestures.js; step AF-E2)
    function dashHide(ids, hide) { var ok = false; try { ok = O_DASH.api.hide(ids, hide); } catch (e) {} dFresh(); if (ok) dashSay(true); }
    function dashPick(id) { var r = dRows().filter(function (x) { return x.id === id; })[0]; if (!r) return; if (r.hidden) { say("A hidden tile is not chosen: show it with its eye first."); return; } try { O_DASH.api.choose(id); } catch (e) {} dFresh(); E.stripSig = ""; paintStrip(); paintTop(); dashPanel(); if (E.layOn) { clearTimeout(E.layShut); E.layShut = setTimeout(function () { E.layShut = 0; if (E.layOn) layersSet(false); }, 300); } }      // its cards show, the list one click away (AS1)
