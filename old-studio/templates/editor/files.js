    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: advSec, arrangeSec, boxSec, fileTake, fillSaid, fxOf, fxRead, fxSec, fxWrite, heldSec, lettersSec, lineSaid, lstyleSaid, numSec, objCtx,
      paBlank, pagesList, paMake, paOn, paRead, picRow, sheetCan, sheetPick, sheetPlace, sheetTake, stylesSec, tboxSec
    uses head.js: biWhere, BLK, bringIn, BVN, C, chosen, COLK, colon, copy, coreOffSaid, coreOn, cv, E, ED, edit, el, flush, FROM_FILE, FXD, FXK, FXN,
      FXW, glyph, IC, icon, JOINED, keep, lockNow, look, LTN, MERGE, MTN, O_DASH, objOf, open, P, pal, PAT_NAMES, PRN, r2, railRead, RFP, ROT, save,
      SHEET_ACC, shutNow, SL, T, TEX_NAMES, TOKN, undo, WK
    uses screen.js: paintTop, say, unsay
    uses dash.js: dashSay
    uses hero.js: heroMake
    uses insert.js: addAt, joined, mergeArt, mergeCan, mergeDo, toolSet, whyNot
    uses drawing.js: bbox, chGet, chPut, objMax
    uses gestures.js: clampMove, focusSel, inSlide, least
    uses typing.js: cropEnd, curveOff, fitSet, grow, growHand, listGet, listSet, picFile, picReplace, picSrc, retype, spicsOf, typeEnd, unflat, units,
      wordsAre, wordsGet, wordsOn, wordsSet
    uses tables.js: tbRowsH, tbSized
    uses tabletools.js: tbBack, tbChanged, tbGet, tbSet
    uses steps.js: act, enterNow, enterPut, menuAt, onGet, onPut, stepCtxGet, stepCtxSet
    uses appear.js: apNow, apPut
    uses motion.js: mcGet, mcPut, moFor, moGet, moPut
    uses recipes.js: rcGet, rcPut
    uses looks.js: lkCtxGet, lkCtxSet
    uses blocks.js: bkGet, bkPut, blkAdd, blkCan
    uses phrase.js: phAbout
    uses shapes.js: manyGet, manySet, shGet, shKey, shSet
    uses window.js: wnGet, wnKey, wnSet
    uses living.js: lvGet, lvPut
    uses ends.js: ownObjs
    uses panel.js: bevIc, boxSaid, colourEdit, fback, fchg, fdef, fkNow, fkSet, followOf, fput, fv, fWas, fxIc, gput, gsCtx, gstops, htmlRead, insNow,
      isHead, isMain, litIc, matIc, one1, picTile, reflIc, row, rows, scBase, shIc, sizeWords, smpGround, tokName, tokOf, weight, wFollow, wput
    uses dashpanel.js: dFresh
    uses dashtable.js: dtEnd
    */
    // ---- a file on any slide (step N13; the owner's observation 83: "for any slide, I should be able to upload an existing
    // [presentation program] or HTML slide file and continue from there"). A slide file (.pptx, .potx) is read by the page's own reader as
    // round step R7 reads one (every slide a slide of one's own, exactly as designed); an HTML file of Madav Studio's is read back as
    // its slides; in both the slides are shown small and picked (`bringWin`): one replaces this slide, several make this the first
    // and the rest follow right after it, one step of the page of slides' Undo. Any other HTML file is a live object placed on this
    // slide, or refused in words by the fixed rule
    function fileTake(f, at) {
      var ext = ((f && f.name || "").split(".").pop() || "").toLowerCase(), TP = P.shell.templates;
      if (!f || E.mode !== "slide" || E.hero) return Promise.reject(new Error("A slide file goes on a slide of your own."));
      if (ext === "ppt" || ext === "pot") return Promise.reject(new Error("Save this file as a PowerPoint presentation (.pptx) and choose that file."));
      if (ext === "pptx" || ext === "potx") {
        if (!TP || !TP.design) return Promise.reject(new Error("This copy of the portal cannot read slide files."));
        if (f.size > 40 * 1048576) return Promise.reject(new Error("This file is larger than 40 MB. Make its pictures smaller in your presentation program and choose it again."));
        say("Reading the slides of “" + f.name + "”…", { ms: 60000 });
        return f.arrayBuffer().then(function (b) { return TP.design(new Uint8Array(b), f.name, { charts: true }); }).then(function (got) {
          unsay(); bringWin(f.name, got.tpl.slides.map(function (x, i) { return { figs: got.figs[i], title: "", lead: "", name: /^Slide \d+$/.test(x.title || "") ? "" : x.title || "", theme: "none", canvas: x.canvas }; }), got.said);
        }, function (e) { unsay(); throw new Error(e && e.message && e.message !== "picture" ? e.message : "This file could not be read. Save it again as a .pptx file and choose that file."); });
      }
      if (ext !== "html" && ext !== "htm") return Promise.reject(new Error("A slide file is a presentation file (.pptx or .potx) or an HTML file."));
      if (f.size > 60 * 1048576) return Promise.reject(new Error("This file is larger than 60 MB."));
      return f.text().then(function (t) {
        var got = SL.htmlSlides ? SL.htmlSlides(t) : null;
        if (got) {                                                    // a file of Madav Studio's: its slides, fully editable
          if (!got.slides.length) throw new Error("This file of Madav Studio holds no slides of its own.");
          var have = {}; (E.themes || []).forEach(function (c) { have[c.key] = 1; });
          bringWin(f.name, got.slides.map(function (x) { var y = Object.assign({}, x); y.theme = x.theme === "none" || x.theme === "std" || have[x.theme] ? x.theme : E.doc.wear || ""; return y; }), got.pages ? (got.pages === 1 ? "1 page that is no slide left out" : got.pages + " pages that are no slides left out") : "");
          return;
        }
        return htmlRead(f).then(function (h) { htmlPlace(h, at); });
      });
    }
    // ---- a spreadsheet's table brought in whole (step N15f; the owner's observation 85: "a table with all formulas, design, filters,
    // and everything prepared in [a spreadsheet program] is uploaded here and/or copied and pasted here, and it works with all the
    // details"). By upload ("Pick sheet and range"): the workbook is opened in the page by the app's own reader (`PORTAL.brand.unzip`,
    // then `PORTAL.canvas.sheet.book`: text read by fixed rules, nothing of the file run), its sheets are drawn small in the app's one
    // chooser, the one picked proposes its used table and a range may be dragged or typed; the window says what is kept live and what
    // comes as values; "Place the table" places one table, one step of Undo. By paste ("Say so, offer upload"): cells copied from a
    // spreadsheet come in with their values and their look, and the top line says the rest comes with the file. Offered by the Table
    // chip's line (a third way beside drawing and clicking), the slide's panel (beside "Upload a slide file"), a file dropped on the
    // slide and a paste on the slide. The rule that makes the table is the canvas's (`sheet.table`, `sheet.paste`), never this screen's
    // on a dashboard (plan step U3c, the one rule of a table's actions, "sheet"): the table comes in as a table tile of its own, by the Table
    // chip's line and a paste on the dashboard (cells of the table in hand take a paste as before)
    function sheetCan() { return E.mode === "slide" && !E.dk && !E.hero && !lockNow() && P.tables.has("sheet") && !(E.dt && E.tb); }
    function sheetPick() {
      if (!sheetCan()) { say(whyNot("table") || "Tables stand on slides"); return; }
      if (E.tool) toolSet("");
      bringIn({ from: "table", makes: [{ id: "table", accept: SHEET_ACC }, "pic"], done: function (f, m) {
        if (m === "pic") { picFile(f, null).then(null, function (e) { say(T(e && e.message || "This picture could not be read.")); }); return; }
        sheetTake(f).then(null, function (x) { say(x && x.message || "This file could not be read.", { ms: 9000 }); });
      } });
    }
    function sheetTake(f, at) {
      var name = String(f && f.name || "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60), ext = (name.split(".").pop() || "").toLowerCase(), NOT = "This file could not be opened as a spreadsheet workbook. If it is protected with a password, save a copy without one.";
      if (!f || !sheetCan()) return Promise.reject(new Error(lockNow() ? FROM_FILE : "A spreadsheet's table goes on a slide of your own."));
      if (ext !== "xlsx" && ext !== "xlsm") return Promise.reject(new Error("Save this file as a spreadsheet workbook (.xlsx) and choose that file."));
      if (f.size > 20 * 1048576) return Promise.reject(new Error("This workbook is larger than 20 MB. Save the sheet you need as a workbook of its own and choose that file."));
      if (!f.size) return Promise.reject(new Error("This file is empty."));
      if (!P.brand || !P.brand.unzip || !C.sheet) return Promise.reject(new Error("This copy of the portal cannot read a workbook."));
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); if (E.tool) toolSet("");
      say("Reading “" + name + "”…", { ms: 60000 });
      return f.arrayBuffer().then(function (b) { return P.brand.unzip(new Uint8Array(b)); }).then(function (z) { return z; }, function () { throw new Error(NOT); }).then(function (z) {
        var book = C.sheet.book(function (n) { return z.has(n) ? z.read(n) : ""; }, z.names);
        if (!book.ok) throw new Error(book.why === "large" ? "This workbook holds more words than can be read here. Save the sheet you need as a workbook of its own and choose that file." : "This file is not a spreadsheet workbook (.xlsx): no sheet was found in it.");
        unsay(); if (E.shut) return; sheetWin(book, name, at);
      });
    }
    // a sheet drawn small: the first cells of its used table, their fills and their words
    function sheetSmall(book, i) {
      var b = C.sheet.used(book, i), box = el("span", { class: "ed-shm", "aria-hidden": "true" }); if (!b) { box.classList.add("none"); return box; }
      var cells = C.sheet.peek(book, i, [b[0], b[1], Math.min(b[2], b[0] + 5), Math.min(b[3], b[1] + 4)]); box.style.gridTemplateColumns = "repeat(" + cells[0].length + ",minmax(0,1fr))";
      cells.forEach(function (row) { row.forEach(function (c) { var s = el("i", { text: c.t, translate: "no" }); if (c.fill) s.style.background = c.fill; if (c.c) s.style.color = c.c; if (c.b) s.classList.add("b"); box.appendChild(s); }); });
      return box;
    }
    function sheetWin(book, name, at) {
      if (!P.chooser) return;
      var cur = 0, box = null, res = null, bad = false, win = null, parts = null;
      book.sheets.some(function (s, i) { if (!s.hidden && C.sheet.used(book, i)) { cur = i; return true; } return false; });
      function calc() { res = box ? C.sheet.table(book, cur, box) : null; if (res) box = C.sheet.range(res.said.range) || box; }      // the range as the table took it (sixty rows by twelve columns at the most: what is beyond is said)
      function take(i) { cur = i; box = C.sheet.used(book, i); bad = false; calc(); }
      function cnt(n, one, many) { return n === 1 ? T(one) : n + " " + T(many); }
      function keeps() {
        var s = res.said, first = [T(s.look ? "Formats" : "Values")], out = []; if (s.merged) first.push(T("merged cells")); first.push(T("widths")); out.push(first.join(", "));
        if (s.live) out.push(cnt(s.live, "1 formula live", "formulas live"));
        if (s.fr) out.push(s.filters ? cnt(s.filters, "1 filter", "filters") : T("the filter row"));
        if (res.table.fzr) out.push(T("heading frozen")); if (res.table.fzc) out.push(T("first column frozen"));
        if (s.hidR) out.push(cnt(s.hidR, "1 row hidden", "rows hidden")); if (s.hidC) out.push(cnt(s.hidC, "1 column hidden", "columns hidden"));
        if (s.lists) out.push(cnt(s.lists, "1 list in cells", "lists in cells")); if (s.rules) out.push(cnt(s.rules, "1 colour rule", "colour rules"));
        return out.join(" · ");
      }
      function vals() {
        var s = res.said, out = [];
        if (s.other) out.push(cnt(s.other, "1 formula from another sheet", "formulas from another sheet"));
        if (s.out) out.push(cnt(s.out, "1 formula that points outside the range", "formulas that point outside the range"));
        if (s.file) out.push(cnt(s.file, "1 formula the app does not work out", "formulas the app does not work out"));
        if (s.lostF) out.push(cnt(s.lostF, "1 filter (its rows stay hidden)", "filters (their rows stay hidden)"));
        if (s.lostR) out.push(cnt(s.lostR, "1 colour rule", "colour rules")); if (s.codes) out.push(cnt(s.codes, "1 cell\u2019s way of writing its figure", "cells\u2019 ways of writing their figures"));
        if (s.charts) out.push(cnt(s.charts, "1 chart of the file", "charts of the file")); if (s.pivots) out.push(cnt(s.pivots, "1 pivot table", "pivot tables"));
        if (s.macros) out.push(T("macros")); if (s.links) out.push(cnt(s.links, "1 link to another file", "links to other files"));
        return out.length ? out.join(" · ") : T("Nothing");
      }
      // the lines under the grid, the range's field and the cells lit, as the range stands
      function tune() {
        if (!parts) return;
        if (document.activeElement !== parts.field) parts.field.value = box ? C.sheet.say(box) : ""; parts.field.classList.toggle("bad", bad);
        Array.prototype.forEach.call(parts.grid.querySelectorAll("[data-r]"), function (n) { var r = +n.getAttribute("data-r"), c = +n.getAttribute("data-c"); n.classList.toggle("in", !!box && r >= box[0] && r <= box[2] && c >= box[1] && c <= box[3]); });
        parts.keeps.lastChild.textContent = res ? keeps() : ""; parts.vals.lastChild.textContent = res ? vals() : ""; parts.keeps.hidden = parts.vals.hidden = !res;
        var s = res && res.said, cut = s && (s.cutR || s.cutC), o = C.sheet.of(book, cur) || {};
        parts.cut.textContent = cut ? T("A table holds up to 60 rows and 12 columns: what is beyond is left out.") : o.big ? T("This sheet holds more than can be read here.") : o.more ? T("Only the first part of this sheet was read.") : ""; parts.cut.hidden = !parts.cut.textContent;
      }
      function setBox(b, keepBad) { box = b; if (!keepBad) bad = false; calc(); tune(); if (win) win.paint(); }
      function body() {
        var sb = C.sheet.box(book, cur), wrap = el("div", { class: "ed-shw" });
        var field = el("input", { type: "text", class: "pn-in ed-shr", id: "ed-sheet-range", maxlength: "20", spellcheck: "false", autocomplete: "off", "aria-label": T("Range"), translate: "no" });
        wrap.appendChild(el("div", { class: "ed-shh" }, [el("b", { text: book.sheets[cur].name, translate: "no" }), el("label", { class: "ed-shf" }, [el("span", { text: T("Range") }), field]), el("small", { text: T("proposed, drag to change") })]));
        var grid = el("div", { class: "ed-shg", id: "ed-sheet-grid", role: "grid", "aria-label": T("The sheet's cells") });
        if (sb) {
          var r1 = Math.min(Math.max(sb[2], box ? box[2] : 0) + 1, 39), c1 = Math.min(Math.max(sb[3], box ? box[3] : 0) + 1, 15), cells = C.sheet.peek(book, cur, [0, 0, r1, c1]);
          grid.style.gridTemplateColumns = "32px repeat(" + (c1 + 1) + ",minmax(84px,1fr))"; grid.appendChild(el("span", { class: "h" }));
          for (var j = 0; j <= c1; j++) grid.appendChild(el("span", { class: "h", text: C.formula.addr(0, j).replace(/[0-9]+$/, "") }));
          cells.forEach(function (row, r) { grid.appendChild(el("span", { class: "h", text: String(r + 1) })); row.forEach(function (c, k) { var s = el("span", { class: "c" + (c.fm ? " fm" : "") + (c.b ? " b" : ""), "data-r": String(r), "data-c": String(k), text: c.t, translate: "no", title: c.t || null }); grid.appendChild(s); }); });
        } else grid.appendChild(el("p", { class: "cz-wait", text: T("This sheet is empty: pick another.") }));
        wrap.appendChild(grid);
        var line = function (id, words) { return el("p", { class: "ed-shl", id: id }, [el("em", { text: T(words) }), el("span", {})]); };
        var k1 = line("ed-sheet-keeps", "Keeps"), v1 = line("ed-sheet-vals", "As values"), cut = el("p", { class: "ed-shl ed-shc", id: "ed-sheet-cut", hidden: "" });
        wrap.appendChild(k1); wrap.appendChild(v1); wrap.appendChild(cut);
        parts = { field: field, grid: grid, keeps: k1, vals: v1, cut: cut };
        // a range dragged over the cells (from the cell pressed to the cell under the pointer), or typed (Enter keeps it)
        var from = null, cellAt = function (e) { var n = document.elementFromPoint(e.clientX, e.clientY); n = n && n.closest ? n.closest(".ed-shg [data-r]") : null; return n && grid.contains(n) ? [+n.getAttribute("data-r"), +n.getAttribute("data-c")] : null; };
        var drag = function (e) { var to = cellAt(e); if (!from || !to) return; var b = [Math.min(from[0], to[0]), Math.min(from[1], to[1]), Math.max(from[0], to[0]), Math.max(from[1], to[1])]; if (!box || b.join() !== box.join()) setBox(b); };
        grid.addEventListener("pointerdown", function (e) { var p = cellAt(e); if (!p || e.button > 0) return; e.preventDefault(); from = e.shiftKey && box ? [box[0], box[1]] : p; try { grid.setPointerCapture(e.pointerId); } catch (x) {} drag(e); });
        grid.addEventListener("pointermove", function (e) { if (from) drag(e); });
        ["pointerup", "pointercancel"].forEach(function (k) { grid.addEventListener(k, function () { from = null; }); });
        var typed = function () { var b = C.sheet.range(field.value); if (!b) { bad = true; tune(); if (win) win.paint(); return; } setBox(b); };
        field.addEventListener("change", typed); field.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); typed(); field.blur(); tune(); } });
        tune();
        return wrap;
      }
      take(cur);
      win = P.chooser.open({ id: "ed-sheet-win", title: T("Bring in a table"), stateId: "ed-sheet-state",
        lede: T("Pick a sheet, then the range that holds the table. Each pick is one table on the slide."),
        go: { id: "ed-sheet-go", words: T("Place the table") },
        groups: [{ id: "ed-sheet-sheets", row: true, title: name + " · " + (book.sheets.length === 1 ? T("1 sheet") : book.sheets.length + " " + T("sheets")), sig: function () { return "s"; }, items: function () {
          return book.sheets.map(function (s, i) { var u = C.sheet.used(book, i); return { key: "s" + i, id: "ed-sheet-s" + i, name: s.name, own: true, line: (u ? C.sheet.say(u) : T("Empty")) + (s.hidden ? " · " + T("hidden") : ""), draw: function () { return sheetSmall(book, i); } }; });
        } }, { id: "ed-sheet-pick", title: "", sig: function () { return "b" + cur; }, body: body }],
        chosen: function (g) { return g === "ed-sheet-sheets" ? "s" + cur : null; },
        pick: function (g, key) { if (g !== "ed-sheet-sheets") return; var i = +String(key).slice(1); if (i !== cur) take(i); },
        state: function () { return bad ? { text: T("Type a range as A1:E5."), ok: false } : !res ? { text: T("This sheet is empty: pick another."), ok: false } : { text: T("Range") + " " + res.said.range + " · " + res.said.rows + " × " + res.said.cols, ok: true }; },
        make: function () { if (res) sheetPlace(res, at, false); },
        closed: function () { parts = null; } });
    }
    // the table placed: as wide as its columns where the slide has the room, else as wide as the place for content; chosen, one step of Undo
    function sheetPlace(res, at, pasted, also) {      // `also`: a second way on said beside the upload (plan step F18: "As a living block")
      if (!res || !res.table || !sheetCan()) return;
      if (E.typing) typeEnd(); if (E.crop) cropEnd();
      if (E.dash) {      // a dashboard: a table tile of its own, after the tab's tiles, chosen and in hand (plan step U3c)
        var s0 = res.said, w0 = s0.beside ? "The table came in. The words beside it did not: on a dashboard words go in a Text." : pasted ? "Formulas and filters come with the file: upload it to keep them." : s0.cutR || s0.cutC ? "The table was brought in. A table holds up to 60 rows and 12 columns: what is beyond was left out." : "The table was brought in: one step of Undo takes it away.";
        if (E.dt) dtEnd(); var got = ""; try { got = O_DASH.api.tablePut(copy(res.table), w0); } catch (e) {} dFresh();
        if (!got) { dashSay(false, "This dashboard cannot take another tile here."); return; }
        dashSay(true); if (pasted) { var so = { ms: 14000, act: { id: "ed-said-upload", words: "Upload the file", fn: sheetPick, also: also || null } }; say(w0, so); if (also) setTimeout(function () { if (!E.shut && E.dash) say(w0, so); }, 900); }      // the tile taken in hand says its own words: the ways on are said again once it stands (plan step F18)
        return;
      }
      var t = copy(res.table), S = C.size(look()), m = C.mainOf(E.W.doc), w = r2(Math.max(1, Math.min(t.w, m.w))), h = r2(Math.max(0.3, t.h)), s = res.said, cut = s.cutR || s.cutC;
      if (t.fr && Array.isArray(t.cw)) { t.cw = t.cw.map(function (v, j) { return (t.hc || []).indexOf(j) >= 0 ? v : Math.max(0.95, v + 0.1); }); w = r2(Math.max(1, Math.min(t.cw.reduce(function (a, v, j) { return a + ((t.hc || []).indexOf(j) >= 0 ? 0 : v); }, 0), m.w))); }      // a heading keeps room for its filter button
      var where = at ? { x: r2(Math.max(0, Math.min(S.w - w, at.x - w / 2))), y: r2(Math.max(0, Math.min(Math.max(0, S.h - h), at.y - h / 2))) } : null;
      addAt("table", null, { table: t, size: [w, h], at: where, said: " " });
      var words = pasted ? "Formulas and filters come with the file: upload it to keep them."
        : cut ? "The table was brought in. A table holds up to 60 rows and 12 columns: what is beyond was left out." : "The table was brought in: one step of Undo takes it away.";
      say(words, pasted ? { ms: 14000, act: { id: "ed-said-upload", words: "Upload the file", fn: sheetPick, also: also || null } } : { ms: 6000 });
    }
    // ---- paste anything (plan step F18; the owner's observation 163, second round: "Paste anything" (a pasted table lands as a finished
    // living slide)). What is pasted (the clipboard's table, or words set out as one) is asked of the pure rule PORTAL.pasteany: where it
    // is figures, the app's one reader (templates/ingest.js, through the shell's `pages.make`, the way "Paste" of Bring your figures goes)
    // keeps them as a page of the engine, and the living block the figures suit (PORTAL.blocks.alive) is placed with them: on a slide
    // across the room left in the place for content, the slide's title set where it is empty; on a dashboard a tile on the tab shown.
    // "As a table instead" takes the block away and places the table as before (step N15f). Anything that is no figures, a reader that
    // refuses, or the switch off in Admin Control: the table as before
    function paOn() { return coreOn("pasteany") && !!P.pasteany && !!BLK && blkCan() && !!(P.shell.pages && P.shell.pages.make && P.shell.pages.can && P.shell.pages.can()); }
    function paBlank() { return !E.dash && !ownObjs().some(function (q) { return !C.unfilled(q); }); }
    function paCells(res) { return res && res.table && Array.isArray(res.table.rows) ? res.table.rows.map(function (r) { return r.map(function (c) { return String((c && c.t) || ""); }); }) : []; }
    function paRead(res, text) {
      var PA = P.pasteany, R = res ? PA.read(paCells(res)) : null;
      if (!R || R.kind !== "figures") { var tc = PA.cells(text); R = tc.length ? PA.read(tc) : R; }
      return R && R.kind === "figures" ? R : null;
    }
    function paMake(fig, res) {
      var PA = P.pasteany, back = function (why) { if (E.shut) return; if (res) sheetPlace(res, null, true); if (why) say(why, { ms: 9000 }); };
      if (E.typing) typeEnd(); if (E.crop) cropEnd();
      say("Reading the figures pasted…", { ms: 20000 });
      var bytes = new TextEncoder().encode(PA.csv(fig.cells)), key0 = E.key;
      P.shell.pages.make("Pasted figures.csv", bytes, PA.name(fig, { by: T("by") }, (P.shell.pages.list ? P.shell.pages.list() : []).map(function (x) { return x.title; })), { typed: fig.cells.length <= 60 ? fig.cells : null }).then(function (pg) {
        if (E.shut || E.key !== key0) return;
        var A = phAbout(pg.key), pl = A ? PA.plan(A, BLK.alive) : null;
        if (!pl || BLK.KINDS.indexOf(pl.bk) < 0) { back("The figures pasted could not be drawn as a block: they stand as a table."); return; }
        var seed = { from: pg.key, kpi: BLK.wish(pl.bk, A) || pl.d }, title = PA.title(A, pl.d, { by: T("by"), month: T("month") });
        var act = res ? { id: "ed-pa-table", words: "As a table instead", fn: function () { if (E.dash) { try { O_DASH.api.del(); } catch (e) {} dFresh(); } else undo(); sheetPlace(res, null, true); } } : null;
        if (E.dash) { blkAdd(pl.bk, null, seed, {}); say("Pasted as a living block: its figures are kept as a source of their own.", { ms: 14000, act: act }); return; }
        var objs = cv().objs; if (objs.filter(function (x) { return !x.sp; }).length >= objMax()) { say("A page holds up to 80 things."); return; }
        var area = C.room(ownObjs(), E.W.doc).area, z = BLK.SIZE[pl.bk] || [4, 3], big = area && area.w >= 3 && area.h >= 2;
        var base = { k: "blk", bk: pl.bk, x: big ? area.x : 0.5, y: big ? area.y : 0.5, w: big ? area.w : z[0], h: big ? area.h : z[1], from: seed.from, kpi: seed.kpi };
        var f0 = null; try { f0 = C.blkFigs(base, null); } catch (e) { f0 = null; } if (f0) base.fg = f0; var m0 = BLK.mo(pl.bk); if (m0) base.mo = m0;
        var q = C.obj(base, E.which); if (!q) { back("The figures pasted could not be drawn as a block: they stand as a table."); return; }
        inSlide(q);
        edit(function () {
          var head = objs.filter(function (x) { return x.of === "theme" && x.k === "title" && isHead(x); })[0]; if (head && !String(head.t || "").trim() && title) head.t = title;      // the slide's title, where it is empty
          objs.push(q); E.sel = [q.id]; E.changed = true;
        });
        E.panelKind = ""; focusSel();
        say("Pasted as a living slide: it plays in Preview. Its figures are kept as a source of their own.", { ms: 14000, act: act });
      }, function (err) { back(err && err.message ? err.message : "The figures pasted could not be read: they stand as a table."); });
    }
    function htmlPlace(h, at) {
      if (cv().objs.filter(function (x) { return !x.sp; }).length >= objMax()) throw new Error("A page holds up to 80 things.");
      var S = C.size(look()), m = C.mainOf(E.W.doc), w = r2(Math.min(4.8, m.w)), hh = r2(Math.min(2.7, m.h)), c = at || { x: m.x + m.w / 2, y: m.y + m.h / 2 };
      addAt("html", { x: r2(Math.max(0, Math.min(S.w - w, c.x - w / 2))), y: r2(Math.max(0, Math.min(S.h - hh, c.y - hh / 2))), w: w, h: hh }, { src: h.src, nm: h.nm, said: "A live object: it plays inside its box only." });
    }
    // the slides of a file, small, to pick (the app's one chooser, its cards ticked): all ticked at first; the button says how many
    function bringWin(name, slides, left) {
      if (!P.chooser || !slides.length) return;
      var on = {}, wears = {}, win; slides.forEach(function (x, i) { on[i] = 1; });
      function wearOf(x) { var k = x.theme || ""; if (!wears[k]) wears[k] = SL.wear({ theme: k }); return wears[k]; }
      function picked() { return slides.filter(function (x, i) { return on[i]; }); }
      win = P.chooser.open({ id: "ed-bring-win", title: T("Upload a slide file"), stateId: "ed-bring-state",
        lede: T("Pick the slides to bring in. One replaces this slide; several start here and the rest follow right after it."),
        go: { id: "ed-bring-go", words: T("Bring in") },
        groups: [{ id: "ed-bring-slides", title: name + " · " + (slides.length === 1 ? T("1 slide") : slides.length + " " + T("slides")), note: left ? T(left) : "", multi: true, sig: function () { return "x"; }, items: function () {
          return slides.map(function (x, i) {
            return { key: "s" + i, name: x.name || x.title || T("Slide") + " " + (i + 1), own: !!(x.name || x.title), attrs: { "data-n": String(i) },
              draw: function (w) { var wr = wearOf(x), c = x.canvas || {}; try { return C.mini({ theme: wr.doc, slide: { title: x.title || "", lead: x.lead || "", objs: c.objs || [], own: c.own, bg: c.bg, pic: c.pic }, colours: wr.colours, files: wr.files }, w, { fluid: true, now: true }); } catch (e) { return null; } } };
          });
        } }],
        chosen: function () { return slides.map(function (x, i) { return on[i] ? "s" + i : null; }).filter(Boolean); },
        pick: function (g, key) { var i = +String(key).slice(1); if (on[i]) delete on[i]; else on[i] = 1; },
        state: function () { var n = picked().length; return { text: n === 0 ? T("Pick at least one slide") : (n === 1 ? T("1 chosen: it replaces this slide") : n + " " + T("chosen: all editable")), ok: n > 0 }; },
        make: function () { bringNow(picked(), name); } });
    }
    function bringNow(list, name) {
      if (!list.length || E.shut) return;
      if (E.typing) typeEnd(); if (E.crop) cropEnd();
      // its charts made live first, their figures kept with the presentation the slide stands in (step OP1; `PORTAL.deckOpen.figures`)
      var FG = P.shell.decks.kit.figs, dk = P.shell.decks.deckOf(E.sid), figs = list.some(function (x) { return x.figs; }) ? P.deckOpen.figures(list, name || "", dk ? dk.title : String(name || "").replace(/\.[a-z0-9]+$/i, "")) : Promise.resolve({ ids: [], bad: [] });
      Promise.all([flush(), figs]).then(function (g) {
        if (!E.shut) { if (E.typing) typeEnd(); if (E.t) save(); }      // what was made while the file's charts were read: kept first (the one rule of `tabIn`)
        var r = !E.shut && SL.bring ? SL.bring(E.sid, list) : null; if (!r) { FG.drop(g[1].ids); return; } FG.to(g[1].ids, dk ? dk.id : ""); if (g[1].bad.length) say("A chart could not be kept in this browser: it was left out.");
        var k0 = E.key; clearTimeout(E.t); E.t = 0; shutNow(true, function () { SL.edit(k0); }, false);      // the screen opens afresh on the slide as it is now
      });
    }
    function numSec() {
      return { id: "num", title: "Page number", rows: [
        { ctl: "seg", key: "reads", label: "Reads", mark: true, id: "ed-num-reads", pics: { n: "hash", nof: "layers", page: "file" }, opts: [["n", "3", glyph("3", "", "pn-gw"), null, true], ["nof", "3 of 8"], ["page", "Page 3"]] },      // the figure alone shares what its neighbours' words leave
        { ctl: "num", key: "start", label: "Start at", min: 1, max: 99, step: 1, dec: 0, mark: true, id: "ed-num-start" },
        { ctl: "switch", key: "cover", words: "On the cover", id: "ed-num-cover", mark: true, hint: T("The cover counts as the first page and shows its number") },
        { ctl: "switch", key: "show", words: "Show the page number", id: "ed-num-show" }] };
    }
    // effects: those a thing holds (a shadow kept as `sh` reads as one drop shadow), each a group of rows with its own remove; the + adds one
    function boxy(q) { return !!q && (q.k === "chart" || q.k === "blk"); }      // its Shadow is a switch of its own beside its effects (the one look cards, plan step OL2)
    function fxOf(q) { var f = (q && q.f) || {}, L = copy(f.fx || []) || []; if (f.sh && !boxy(q)) L.unshift({ t: "drop", x: 0, y: 2.88, b: 4.32, c: "dark", a: 30 }); return L.slice(0, 8); }
    function fxPut(q, L) { q.f = q.f || {}; if (!boxy(q)) delete q.f.sh; if (L.length) q.f.fx = L.slice(0, 8); else delete q.f.fx; if (!Object.keys(q.f).length) delete q.f; }
    // one value of an effect as the panel shows it, and written back (shared by a canvas's thing and a dashboard's tile: plan step OL2)
    function fxRead(e, n1) {
      var pr = ["fx", 0, n1], d0 = FXD[e.t] || {}, gv = function (n0) { return e[n0] != null ? e[n0] : d0[n0]; };
      if (pr[2] === "tr") return 100 - (gv("a") != null ? gv("a") : 35);      // round step R12: transparency, the angle and the distance of a shadow
      if (pr[2] === "ang" || pr[2] === "dist") { var x0 = gv("x") || 0, y0 = gv("y") || 0; return pr[2] === "dist" ? Math.round(Math.sqrt(x0 * x0 + y0 * y0) * 10) / 10 : Math.round(((Math.atan2(y0, x0) * 180 / Math.PI) + 360) % 360); }
      if (pr[2] === "bv") return e.bv || "none";
      if (pr[2] === "s" && e.t === "drop") return gv("s") != null ? gv("s") : 100;
      if ((pr[2] === "sy" || pr[2] === "kx") && e.t === "drop") return e[pr[2]] != null ? e[pr[2]] : pr[2] === "sy" ? (e.s != null ? e.s : 100) : 0;
      var gw = gv(pr[2]); return gw == null && e.t === "3d" && /^(rx|ry|rz|dz|cw|pv|bw|bh)$/.test(pr[2]) ? 0 : gw;
    }
    function fxWrite(e, fk, v) {
      if (fk === "c" || fk === "dc" || fk === "cc") { var t = tokOf(v); if (t) e[fk] = t; }
      else if (fk === "bv") { if (v === "none") { delete e.bv; delete e.bw; delete e.bh; } else e.bv = v; }
      else if (fk === "mat" || fk === "lit") e[fk] = v;
      else if (fk === "tr") e.a = 100 - (+v);
      else if (fk === "ang" || fk === "dist") { var x0 = e.x != null ? e.x : (FXD[e.t] || {}).x || 0, y0 = e.y != null ? e.y : (FXD[e.t] || {}).y || 0, d1 = fk === "dist" ? +v : Math.sqrt(x0 * x0 + y0 * y0), a1 = fk === "ang" ? +v : Math.atan2(y0, x0) * 180 / Math.PI; var o1 = C.shadowAt(a1, d1), m1 = Math.max(Math.abs(o1.x), Math.abs(o1.y)); if (m1 > 50) o1 = C.shadowAt(a1, d1 * 50 / m1); Object.assign(e, o1); }
      else e[fk] = +v;
    }
    // `AX` (plan step OL2, decision 2520): how this thing's effects are read and written, so the one card serves a thing of a canvas
    // (none given: the thing chosen, one step of the screen's Undo) and a dashboard's tile (its look's `fx`, through the dashboard)
    function fxSec(q, kinds, AX) {                                    // `kinds`: the effects this kind of thing takes (a table: a shadow alone), one of each
      AX = AX || { list: function () { return fxOf(one1()); }, change: function (fn) { var x = one1(); if (!x) return; edit(function () { var l = fxOf(x), r = fn(l); fxPut(x, Array.isArray(r) ? r : l); E.changed = true; }); },
        ink: function (v) { return { hex: C.ink(v, pal()), words: tokName(v) }; }, theme: function () { var P0 = pal(); return TOKN.slice(0, 7).filter(function (t) { return P0[t[0]]; }).map(function (t) { return [P0[t[0]], t[1]]; }); } };
      var L = AX.list(), rows = [], FK = kinds || FXK;
      L.forEach(function (e, i) {
        var P = "fx." + i + ".", id = "ed-fx-" + i, num = function (k, label, unit, min, max, step, dec, when) { return { ctl: "num", key: P + k, label: label, unit: unit, min: min, max: max, step: step, dec: dec, id: id + "-" + k, when: when }; };
        var col = function (k, label) { return { ctl: "colour", key: P + k, label: label, id: id + "-" + k, show: function () { return AX.ink((AX.list()[i] || {})[k] || (FXD[e.t] || {})[k] || "dark"); }, theme: AX.theme }; };
        var tr = { ctl: "slider", key: P + "tr", label: "Transparency", min: 0, max: 100, step: 5, unit: "%", id: id + "-tr" };
        rows.push({ ctl: "custom", sub: true, key: "fx." + i, label: FXN[e.t], id: id, make: function () {      // `sub`: in a pane that wears the new form it is the heading of the effect's rows (step PN1b)
          var b = el("button", { type: "button", class: "ib pn-ib", id: id + "-x", title: colon(T("Remove"), T(FXN[e.t])), "aria-label": colon(T("Remove"), T(FXN[e.t])) }, [icon(IC.minus)]);
          b.addEventListener("click", function () { AX.change(function (l) { l.splice(i, 1); return l; }); });
          return el("span", { class: "pn-fxh" }, [b]); } });
        if (e.t === "drop" || e.t === "inner") {
          var PR = e.t === "drop" ? C.FX_PRESETS.drop.concat(C.FX_PRESETS.persp) : C.FX_PRESETS.inner, persp = function () { var v = AX.list()[i]; return !!v && (v.sy != null || !!v.kx); };
          rows.push({ ctl: "seg", tiles: true, small: true, key: P + "pre", label: "Presets", say: false, id: id + "-pre", cols: 7, short: fxShort(), ground: smpGround, opts: PR.map(function (p0) { return [p0[0], PRN[p0[0]], shIc(e.t === "inner" ? "inner" : p0[1].sy != null ? "persp" : "drop", p0[1])]; }),
            on: function (ctx, v) { var c0 = AX.list()[i], p0 = PR.filter(function (z) { return z[0] === v; })[0]; return !!c0 && !!p0 && ["x", "y", "b", "s", "sy", "kx"].every(function (k) { return (c0[k] == null ? (k === "s" || k === "sy" ? null : 0) : c0[k]) === (p0[1][k] == null ? (k === "s" || k === "sy" ? null : 0) : p0[1][k]); }); },
            act: function (ctx, v) { var p0 = PR.filter(function (z) { return z[0] === v; })[0]; if (!p0) return; AX.change(function (l) { if (!l[i]) return l; var c0 = { t: l[i].t, c: l[i].c }; l[i] = Object.assign(c0, p0[1]); if (!c0.c) delete c0.c; return l; }); } },
            col("c", "Colour"), tr, e.t === "drop" ? num("s", "Size", "%", 1, 200, 1, 0) : null, num("b", "Blur", "pt", 0, 100, 0.5, 1), num("ang", "Angle", "°", 0, 359, 15, 0), num("dist", "Distance", "pt", 0, 50, 0.5, 1),
            e.t === "drop" ? num("sy", "Height", "%", 1, 200, 1, 0, persp) : null, e.t === "drop" ? num("kx", "Slant", "°", -80, 80, 1, 0, persp) : null);
        }
        else if (e.t === "glow") rows.push(col("c", "Colour"), num("b", "Size", "pt", 0, 100, 1, 1), tr);
        else if (e.t === "refl") rows.push({ ctl: "seg", tiles: true, small: true, key: P + "pre", label: "Presets", say: false, id: id + "-pre", cols: 6, short: fxShort(), ground: smpGround, opts: RFP.map(function (p0) { return [p0[0], p0[1], reflIc(p0[2])]; }),
            on: function (ctx, v) { var c0 = AX.list()[i], p0 = RFP.filter(function (z) { return z[0] === v; })[0]; return !!c0 && !!p0 && ["s", "d"].every(function (k) { return (c0[k] || 0) === (p0[2][k] || 0); }); },
            act: function (ctx, v) { var p0 = RFP.filter(function (z) { return z[0] === v; })[0]; if (!p0) return; AX.change(function (l) { if (!l[i]) return l; Object.assign(l[i], p0[2]); return l; }); } },
          tr, num("s", "Size", "%", 1, 100, 5, 0), num("d", "Distance", "pt", 0, 100, 0.5, 1), num("b", "Blur", "pt", 0, 100, 0.5, 1));
        else if (e.t === "3d") {
          var has = function (k) { return function () { var v = AX.list()[i]; return !!v && !!v[k]; }; };
          rows.push({ ctl: "seg", tiles: true, small: true, key: P + "bv", label: "Bevel", id: id + "-bv", cols: 7, opts: [["none", "None", bevIc("none")]].concat(C.BEVELS.map(function (b0) { return [b0, BVN[b0], bevIc(b0)]; })) },
            num("bw", "Bevel width", "pt", 0, 100, 0.5, 1, has("bv")), num("bh", "Bevel height", "pt", 0, 100, 0.5, 1, has("bv")),
            num("dz", "Depth", "pt", 0, 200, 1, 1), col("dc", "Depth colour"), num("cw", "Contour", "pt", 0, 50, 0.5, 1), col("cc", "Contour colour"),
            { ctl: "seg", tiles: true, small: true, key: P + "mat", label: "Material", id: id + "-mat", cols: 5, opts: C.MATERIALS.map(function (m0) { return [m0, MTN[m0], matIc(m0)]; }) },
            { ctl: "seg", tiles: true, small: true, key: P + "lit", label: "Lighting", id: id + "-lit", cols: 5, opts: C.LIGHTS.map(function (l0) { return [l0, LTN[l0], litIc(l0)]; }) },
            num("rx", "X rotation", "°", 0, 359.9, 10, 1), num("ry", "Y rotation", "°", 0, 359.9, 10, 1), num("rz", "Z rotation", "°", 0, 359.9, 10, 1), num("pv", "Perspective", "°", 0, 120, 5, 0));
        }
        else rows.push(num("b", e.t === "blur" ? "Size" : "Blur", "pt", 0, 100, 0.5, 1));
      });
      rows = rows.filter(Boolean);
      // the effects as small squares each wearing it (round step R3, the mock's cards): None takes every one off, an effect's tile puts it on or
      // takes it off; its rows follow under it
      rows.unshift({ ctl: "seg", tiles: true, key: "fx.kinds", label: "Effects", say: false, id: "ed-fx-kinds", cols: 4, short: { bgblur: "Background blur\u2060" }, ground: smpGround, opts: [["none", "None", fxIc("none")]].concat(FK.map(function (t) { return [t, FXW[t], fxIc(t), FXN[t]]; })),
        on: function (ctx, v) { var l = AX.list(); return v === "none" ? !l.length : l.some(function (e) { return e.t === v; }); },
        off: function (ctx, v) { var l = AX.list(); return v !== "none" && !l.some(function (e) { return e.t === v; }) && l.length >= (kinds ? kinds.length : 8); },
        act: function (ctx, v) { AX.change(function (l) { if (v === "none") l = []; else if (l.some(function (e) { return e.t === v; })) l = l.filter(function (e) { return e.t !== v; }); else l.push(Object.assign({ t: v }, FXD[v])); return l; }); } });
      return { id: "fx", title: "Effects", fold: !L.length, summary: function () { var l = AX.list(); return l.length ? l.map(function (e) { return T(FXW[e.t]); }).join(" · ") : T("None"); }, rows: rows,
        add: { words: "Add an effect", off: function () { return AX.list().length >= (kinds ? kinds.length : 8); }, act: function (ctx, b) {
          if (FK.length === 1) { AX.change(function (l) { l.push(Object.assign({ t: FK[0] }, FXD[FK[0]])); return l; }); return; }      // one kind alone (a table's shadow): the + adds it, with no menu of one line
          menuAt(FK.map(function (t) { return { k: "fx-" + t, t: FXN[t], ic: t === "drop" ? IC.square : t === "inner" ? IC.box : t === "blur" ? ["M12 3.5c3 4 5 6.8 5 9.5a5 5 0 0 1-10 0c0-2.7 2-5.5 5-9.5z"] : t === "bgblur" ? ["M8 8a4 4 0 1 0 0 .01", "M14 10a5 5 0 1 0 0 .01"] : IC.square, fn: function () { AX.change(function (l) { l.push(Object.assign({ t: t }, FXD[t])); return l; }); } }; }), b, { kind: "fx" }); } } };
    }
    // the short words under the tiles of a shadow's and a reflection's presets (step PN1b): the preset's own name is said on hover (a function: a part's own `var` is not there for another part)
    function fxShort() { return { br: "Bottom right", b: "Bottom", bl: "Bottom left", r: "Right", c: "Centre", l: "Left\u2060", tr: "Top right", t: "Top", tl: "Top left", ul: "Tilt, upper left", ur: "Tilt, upper right", below: "Tilt, below", ll: "Tilt, lower left", lr: "Tilt, lower right",
      tight: "Tight", half: "Half", full: "Full", tight4: "Tight, apart", half4: "Half, apart", full4: "Full, apart" }; }
    function advSec(q) { return { id: "adv", title: "Advanced", fold: true, note: "A PowerPoint file leaves the blend mode out.", rows: [row("bl", q)] }; }
    // ("Left" carries an invisible word joiner, U+2060: the word list's "Left" alone is said of people who left, Départs, Bajas)
    // Arrange in words, in a grid, no icon (round step R3; the owner's observation 46: "Change it to text rather than an icon
    // representation on the right bar. It's difficult to understand icon"): Order, Align, Distribute, Group; greyed where they do not apply
    function arrangeSec(list, open) {
      var many = function () { return units(chosen()).length; };
      return { id: "arrange", title: "Arrange", fold: !open, summary: false, rows: [
        { ctl: "words", key: "order", label: "Order", id: "ed-ar-order", cols: 2, opts: [["front", "Bring to front"], ["back", "Send to back"], ["fwd", "Bring forward"], ["bwd", "Send backward"]], short: { front: "To front", back: "To back", fwd: "Forward\u2060", bwd: "Backward" }, pics: arrangePics(), act: function (ctx, k) { act(k); }, off: function () { return !notPart(); } },
        { ctl: "words", key: "align", label: "Align", id: "ed-ar-align", cols: 3, opts: [["aleft", "Left\u2060", "Align left"], ["acenter", "Centre", "Align centres"], ["aright", "Right", "Align right"], ["atop", "Top", "Align tops"], ["amiddle", "Middle", "Align middles"], ["abottom", "Bottom", "Align bottoms"]], pics: arrangePics(), act: function (ctx, k) { act(k); } },
        { ctl: "words", key: "dist", label: "Distribute", id: "ed-ar-dist", cols: 2, opts: [["dh", "Across", "Spread across"], ["dv", "Down", "Spread down"]], short: { dh: "Across\u2060", dv: "Down\u2060" }, pics: arrangePics(), act: function (ctx, k) { act(k); }, off: function () { return many() < 3; } },
        { ctl: "words", key: "group", label: "Group", id: "ed-ar-group", cols: 2, opts: [["group", "Group"], ["ungroup", "Ungroup"]], pics: arrangePics(), act: function (ctx, k) { act(k); }, off: function (ctx, k) { if (!notPart()) return true; var l = chosen(); return k === "group" ? many() < 2 : !l.some(function (q) { return q.g; }); } },
        { ctl: "seg", tiles: true, key: "merge", label: "Merge shapes", id: "ed-ar-merge", cols: 3, say: false, when: function () { return chosen().length > 1; }, opts: MERGE.map(function (x) { return [x[0], x[1], mergeArt(x[0])]; }), on: function () { return false; }, act: function (ctx, k) { mergeDo(k); }, off: function () { return !mergeCan(); } }] };
    }
    // Arrange's drawings, icons of the app's one set by their names, over each word where a pane wears the new form (step PN1b: "an icon or a sample over a short word"); in any other pane Arrange keeps its words alone
    function arrangePics() { return { front: "bring-to-front", back: "send-to-back", fwd: "chevrons-up", bwd: "chevrons-down", aleft: "align-start-vertical", acenter: "align-center-vertical", aright: "align-end-vertical", atop: "align-start-horizontal", amiddle: "align-center-horizontal", abottom: "align-end-horizontal",
      dh: "align-horizontal-distribute-center", dv: "align-vertical-distribute-center", group: "group", ungroup: "ungroup" }; }
    function notPart() { return !(E.mode === "slide" && chosen().some(function (q) { return q.of === "theme"; })); }
    // where a text of a slide leads (a page of the portal, a saved view) and a note under it
    function pagesList() {
      var SH = P.shell, out = [];
      Object.keys(SH.routes || {}).forEach(function (k) { if (k !== E.key) out.push([k, SH.title(k)]); });
      if (SH.bookmarks && SH.bookmarks.list) SH.bookmarks.list().forEach(function (b) { out.push(["bm-" + b.id, b.name]); });
      return out;
    }
    function toName(to) { var hit = pagesList().filter(function (x) { return x[0] === to; })[0]; return hit ? hit[1] : ""; }
    // a fill and a border in short, in their cards' heads (round step R3): "Brand · 100%", "Solid · 1 pt"
    function fillSaid() { var q = one1(); if (!q) return ""; var fl = fv(q, "fill"), op = fv(q, "op"), fk0 = q.f && q.f.fk;
      if (fk0) return T({ pic: "Picture", tex: "Texture", pat: "Pattern", bg: "The slide's background" }[fk0]) + (fk0 === "tex" ? " · " + T(TEX_NAMES[q.f.tex] || "") : fk0 === "pat" ? " · " + T(PAT_NAMES[q.f.pat] || "") : "") + " · " + (op == null || op === "" ? 100 : Math.round(+op)) + "%"; if (fl === "none" || !fl) return T(fl === "none" ? "No fill" : "As the tiles have it"); return T(tokName(fl)) + (fv(q, "grad") || (fv(q, "fill2") && fv(q, "fill2") !== "none") ? " · " + T("Gradient") : "") + " · " + (op == null || op === "" ? 100 : Math.round(+op)) + "%"; }
    function lstyleSaid() { var q = one1(); if (!q) return ""; var f = q.f || {}, CM = { dbl: "Double", thickThin: "Thick and thin", thinThick: "Thin and thick", tri: "Triple" }; return T(CM[f.cmpd] || "Single") + (C.lstops(f) ? " · " + T("Gradient") : "") + (f.lt ? " · " + f.lt + "%" : ""); }
    function lineSaid() { var q = one1(); if (!q) return ""; var ln = fv(q, "ln"); if (ln === "none") return T("None"); if (ln === "") return T("As the tiles have it"); return T({ dash: "Dashed", dot: "Dotted" }[fv(q, "ld")] || "Solid") + " · " + (Math.round((+fv(q, "lw") || 1) * 100) / 100) + " pt"; }
    // round step R13: the text box's options (where its words stand, its four insets, wrapping, fitting, direction, columns), the two
    // galleries of styles, and the letters' own fill, outline and effects, each a card
    function tboxSec(q, shape) { return { id: shape ? "text" : "tbox", title: shape ? "Text in the shape" : "Text box", fold: true, summary: function () { var x = one1(), f = (x && x.f) || {}; return T({ t: "Top", m: "Middle", b: "Bottom" }[fv(x || q, "an")] || "Top") + (f.cols >= 2 ? " · " + T("Columns") + " " + f.cols : "") + (f.wrap === "none" ? " · " + T("One line") : ""); },
      rows: rows(["an", "insLR", "insTB", "wrap", "fit", "dir", "warp", "cols", "cgap"].concat(shape ? ["pad"] : []), q) }; }
    function stylesSec(q, fold) { return { id: "styles", title: "Styles", fold: !!fold, summary: false, rows: rows(["tstyle", "wstyle"], q) }; }
    function lettersSec(q) { return { id: "letters", title: "Letters", fold: true, summary: function () { var x = one1(), f = (x && x.f) || {}; return [f.tfk === "grad" ? T("Gradient") : f.tfk === "none" ? T("Hollow") : T("Solid"), f.tln ? T("Outlined") : "", (f.tfx || []).length ? T("Effects") : ""].filter(Boolean).join(" · "); },
      rows: rows(["tfk", "tc2", "tga", "tlnon", "tln", "tlw", "tfx"], q) }; }
    function boxSec(q, fold, extra) { return { id: "box", title: "Box", fold: !!fold, summary: boxSaid, rows: rows(["fill", "grad", "fill2", "ld", "ln", "lw", "rk", "r", "pad"].concat(extra || []), q) }; }
    // A thing whose capability is switched off here (Settings > Admin Control; plan step OL0, the owner's observation 252: "off hides
    // and disables it there; what was already made with it is kept, never deleted"): it stays drawn and is still chosen, moved,
    // sized, ordered and removed; in the place of its own cards one card says so, with its size and its order
    function heldSec(row) { return { id: "coreoff", title: "Switched off", rows: [{ ctl: "custom", key: "core.off", id: "ed-core-off", wide: true, make: function () { return el("p", { class: "pn-note", id: "ed-core-note", text: coreOffSaid(row) }); } }] }; }
    // (the pane's cards are made by the one builder, `paneSecs` in editor/pane.js, from the one table PORTAL.cards.of: plan step OL1)
    // a picture's own file (the theme's pictures, by its place): its name, what it is, and another file in its place
    function picRow() {
      return { ctl: "file", make: "pic", where: biWhere, key: "pic", label: "Picture", wide: true, id: "ed-pic", accept: E.hero ? heroMake().accept : P.pictures.ACCEPT, takes: E.hero ? heroMake().takes : null, empty: { words: "Drop a picture here, or choose one.", button: "Choose…" },
        show: function () { var x = one1(); if (E.mode === "slide") { var ps = x ? picSrc(x) : ""; return ps ? { name: x.alt || T("Picture"), src: ps, meta: sizeWords(ps, /^data:image\/svg/.test(ps)), fixed: true } : null; }
          var g = x ? spicsOf(E.rec)[x.p] : null; if (!g) return null; var svg = /^data:image\/svg/.test(g.src); return { name: g.name, src: g.src, meta: sizeWords(g.src, svg) + (svg ? " · " + T("cleaned") : ""), fixed: true }; },
        take: function (f) { var x = one1(); return x ? picReplace(x, f) : null; } };
    }
    function r11Get(q, k) {
      var m = /^f\.(l?gs)(?:@(sel|p|a|c))?$/.exec(k);
      if (m) return m[2] ? gsCtx(q, m[1], m[2]) : gstops(q, m[1]);
      if (k === "f.fk") return fkNow(q);
      if (k === "f.ftile") return !!(q.f && q.f.fpic && q.f.fpic.tile);
      if (k === "f.lgr") return !!C.lstops(q.f || {});
      if (k === "f.dp") return C.dash(q.f || {}) || "";
      if (k === "f.ga") return q.f && q.f.ga != null ? q.f.ga : 90;
      if (k === "f.lga") return (q.f && q.f.lga) || 0;
      if (k === "f.cmpd" || k === "f.cap") return (q.f && q.f[k.slice(2)]) || "";
      if (k === "f.jn") return (q.f && q.f.jn) || "rnd";
      if (k === "f.tex") return (q.f && q.f.tex) || ""; if (k === "f.pat") return (q.f && q.f.pat) || "";
      if (k === "f.lt" || k === "f.fa") return (q.f && q.f[k.slice(2)]) || 0;
      if (k === "z1" || k === "z2") return q[k] || "mm";
      return undefined;
    }
    function r11Set(q, k, v, o) {
      o = o || {};
      var m = /^f\.(l?gs)(?:@(sel|p|a|c))?$/.exec(k);
      if (m) { if (m[2]) gsCtx(q, m[1], m[2], v, o); else { edit(function () { gput(q, m[1], v); E.changed = true; }, { burst: true, quiet: !!o.live }); if (o.live && E.panel) E.panel.paint(); } return true; }
      if (k === "f.fk") { fkSet(q, v); return true; }
      if (k === "f.ftile") { picTile(q, !!v); return true; }
      if (k === "f.lgr") { edit(function () { var f = q.f = q.f || {}; if (v) { f.ln = fv(q, "ln"); f.lgs = [{ p: 0, c: f.ln }, { p: 100, c: "white" }]; } else { delete f.lgs; delete f.lga; } E.changed = true; }); return true; }
      if (k === "f.dp") { edit(function () { var f = q.f = q.f || {}; if (!v) delete f.dp; else { f.ld = /dot/i.test(v) && !/dash/i.test(v) ? "dot" : "dash"; f.dp = v; } E.changed = true; }); return true; }
      if (k === "f.ga") { edit(function () { gput(q, "gs", gstops(q, "gs")); var a = Math.round(((+v % 360) + 360) % 360); if (a === 90) delete q.f.ga; else q.f.ga = a; E.changed = true; }, { burst: true, quiet: !!o.live }); if (o.live && E.panel) E.panel.paint(); return true; }      // an angle stands with the gradient's own stops (the cleaner keeps it only so)
      if (k === "f.tex" || k === "f.pat") { edit(function () { q.f = q.f || {}; q.f[k.slice(2)] = v; E.changed = true; }); return true; }
      if (k === "f.cmpd" || k === "f.cap" || k === "f.jn") { edit(function () { var x = k.slice(2), f = q.f = q.f || {}; if (!v || (x === "jn" && v === "rnd")) delete f[x]; else f[x] = v; E.changed = true; }); return true; }
      if (k === "z1" || k === "z2") { edit(function () { if (v && v !== "mm") q[k] = v; else delete q[k]; E.changed = true; }); return true; }
      return false;
    }
    function objCtx() {
      function numFollow(q, k) { var fo = followOf(q) || {}; return k === "reads" ? fo.reads || "n" : k === "start" ? fo.start || 1 : !!fo.onc; }
      function numNow(q, k) { return k === "reads" ? q.reads || "n" : k === "start" ? q.start || 1 : k === "cover" ? !!q.onc : !q.hide; }
      function numPut(q, k, v) {
        if (k === "reads") q.reads = v === "nof" || v === "page" ? v : "n";
        else if (k === "start") { v = Math.round(+v); if (v > 1) q.start = Math.min(99, v); else delete q.start; }
        else if (k === "cover") { if (v) q.onc = 1; else delete q.onc; }
        else if (k === "show") { if (v) delete q.hide; else q.hide = 1; E.sel = E.sel.filter(function (id) { var x = objOf(id); return x && !x.hide; }); }
      }
      return {
        get: function (k) {
          var list = chosen(); if (!list.length) return undefined; var q = list.length === 1 ? list[0] : null, b = q || bbox(list);
          if (!q && /^m(a1|a2|lw)$/.test(k)) return manyGet(list, k);
          if (q && shKey(k)) return shGet(q, k);
          if (q && wnKey(k)) return wnGet(q, k);                      // a window's move and zoom (plan step SH8)                      // a shape's dials and looks (plan step SH6)
          if (q && k.indexOf("fx.") === 0) {
            var pr = k.split("."), e = fxOf(q)[+pr[1]]; return e ? fxRead(e, pr[2]) : undefined;
          }
          if (q && k.indexOf("tb.") === 0) return tbGet(q, k.slice(3));
          if (k.indexOf("lk.") === 0) return lkCtxGet(k);              // the Looks card's own (step L3)
          if (k.indexOf("ap.") === 0) return apNow(k.slice(3));          // when it appears (step PS1)
          if (k.indexOf("se.") === 0) return enterNow(k.slice(3));      // how a thing comes in and goes out (plan step ST1)
          if (k.indexOf("sp.") === 0 || k.indexOf("st.") === 0) return stepCtxGet(list, k);      // the step strip's own, and the steps a thing shows in (step S14b)
          if (q && k.indexOf("on.") === 0) return onGet(moFor(q), k.slice(3));      // what a click on it does (step S14c); a tile's thing in hand: the tile's click (plan step OL-3b)
          if (q && k.indexOf("mo.") === 0) return moGet(moFor(q), k.slice(3));      // what it follows (step L1)
          if (q && k.indexOf("rc.") === 0) return rcGet(moFor(q), k.slice(3));      // its recipe chosen (step L2)
          if (q && q.k === "ctl" && k.indexOf("mc.") === 0) return mcGet(q, k.slice(3));
          if (q && q.k === "text" && k.indexOf("lv.") === 0) return lvGet(q, k.slice(3));      // a living sentence (plan step TD1)      // a controller's own values (step L1)
          if (q && q.k === "blk" && k.indexOf("bk.") === 0) return bkGet(q, k.slice(3));      // a living block's own values (step L4)
          if (q && q.k === "chart" && k.indexOf("ch.") === 0) return chGet(q, k.slice(3));
          if (q && k === "list") return listGet(q);
          if (k === "sc.w" || k === "sc.h") { var sb0 = scBase(list), b1 = q || bbox(list); return Math.round(b1[k.slice(3)] / sb0[k.slice(3)] * 100); }      // round step R13
          if (q && k.indexOf("ins.") === 0) return insNow(q)["ltrb".indexOf(k.slice(4))];
          if (q && k === "f.wrapon") return fv(q, "wrap") !== "none";
          if (q && k === "f.tlnon") return !!(q.f && q.f.tln);
          if (q && k === "f.tfk") return (q.f && q.f.tfk) || "";
          if (q && k === "f.warp") return (q.f && q.f.warp) || "";
          if (q && k === "f.cols") return (q.f && q.f.cols) || 1;
          if (q && k === "f.tga") return q.f && q.f.tga != null ? q.f.tga : 90;
          if (q && k === "f.tlw") return q.f && q.f.tlw != null ? q.f.tlw : 1;
          if (q && k === "f.cgap") return q.f && q.f.cgap != null ? q.f.cgap : 0.3;
          if (q && k === "pfit") return q.fit || "fill";
          if (q && q.k === "html" && k === "hx.play") return q.play || "always";      // a live object (step N13)
          if (q && q.k === "icon" && k === "iw") return q.iw != null ? q.iw : P.icons ? P.icons.W0 : 1.5;
          if (q && q.k === "icon" && k === "motion") return q.motion || "static";
          if (q && q.k === "icon" && k === "play") return q.play || "loop";
          if (q && k === "alt") return q.alt || "";
          if (q && k === "memo") return q.memo || "";
          if (q && (k === "a1" || k === "a2")) return q[k] || "none";
          if (q && k === "f.grad") { var f2 = fv(q, "fill2"); return f2 && f2 !== "none" ? fv(q, "grad") || "lin" : ""; }
          if (q) { var r11 = r11Get(q, k); if (r11 !== undefined) return r11; }      // fill and line (round step R11)
          if (q && k.indexOf("f.") === 0 && wordsOn() && WK[k.slice(2)]) return wordsGet(q, k.slice(2));      // words chosen while typed: their own look
          if (k.indexOf("f.") === 0) {
            if (!q) return undefined; var x = k.slice(2);
            if (x === "fw") return weight(q); if (x === "b") return weight(q) >= 600; if (x === "sup" || x === "sub") return fv(q, "va") === x;
            if (x === "i" || x === "u" || x === "s") return !!fv(q, x);
            if (x === "ld") { var l0 = fv(q, "ln"); return l0 === "none" ? "none" : l0 === "" ? "" : fv(q, "ld") || "solid"; }      // "": the main area's tiles keep their own border (none lit)
            if (boxy(q) && (x === "pad" || x === "lw" || x === "r") && !(q.f && q.f[x] != null)) return "";      // nothing set on a chart's box: "Auto", as on a tile (the one look cards, plan step OL2)
            if (x === "pad") return Math.round(fv(q, "pad") * 96);
            return fv(q, x);
          }
          if (q && q.k === "num" && (k === "reads" || k === "start" || k === "cover" || k === "show")) return numNow(q, k);
          if (k === "lock") return !!(q && q.lock); if (k === "rot") return q ? q.rot || 0 : 0;
          return b[k];
        },
        changed: function (k) {
          var q = one1(); if (!q) return false;
          if (k.indexOf("f.") === 0 && wordsOn()) return false;           // the words chosen show their look; the text's own arrows wait
          if (k.indexOf("tb.") === 0) return tbChanged(q, k.slice(3));      // a width or a height of its own, a cell's look set by hand (given back: as its words need, an equal share, as its style has it)
          if (k === "f.grad") return fchg(q, "fill2") || fchg(q, "grad");
          if (k === "z1" || k === "z2") return !!q[k];
          if (k === "f.fill") return fchg(q, "fill") || fchg(q, "fa");      // the fill's transparency is its own (set in its Colours window)
          if (k === "pfit") return !!q.fit;
          if (k === "a1" || k === "a2") return (q[k] || "none") !== (k === "a2" && q.p === "arrow" ? "tri" : "none");
          if (k.indexOf("f.") === 0) return fchg(q, k.slice(2));
          if (q.k === "num" && (k === "reads" || k === "start" || k === "cover")) return numNow(q, k) !== numFollow(q, k);
          return false;
        },
        back: function (k) {
          var q = one1(); if (!q) return;
          if (k.indexOf("tb.") === 0) { tbBack(q, k.slice(3)); return; }
          edit(function () {
            if (k === "f.grad") { fback(q, "fill2"); fback(q, "grad"); }
            else if (k === "f.fill") { fback(q, "fill"); fback(q, "fa"); }
            else if (k.indexOf("f.") === 0) fback(q, k.slice(2));
            else if (k === "pfit") fitSet(q, "fill");
            else if (k === "a1" || k === "a2") { if (k === "a2" && q.p === "arrow") q.a2 = "tri"; else delete q[k]; }
            else if (k === "z1" || k === "z2") delete q[k];
            else if (q.k === "num") numPut(q, k, numFollow(q, k));
            E.changed = true;
          });
          grow(q);
        },
        set: function (k, v, o) {
          o = o || {}; var list = chosen(); if (!list.length) return; var q = list.length === 1 ? list[0] : null;
          if (q && shKey(k)) { shSet(q, k, v, o); return; }
          if (q && wnKey(k)) { wnSet(q, k, v, o); return; }
          if (q && k.indexOf("f.") === 0 && wordsOn() && WK[k.slice(2)]) {      // words chosen while typed: their run takes it (a colour's Cancel gives theirs back)
            var T0 = E.typing, wx = k.slice(2);
            if (COLK[wx]) { if (o.cancel) { if (T0.cpSnap) { T0.M.cp = T0.cpSnap; T0.cpSnap = null; q.paras = unflat(T0.M); retype(T0.sel.a, T0.sel.b, false); grow(q); if (T0.wk === "=" + wx && T0.wrun) { T0.line.drop(); T0.was = wordsAre(); T0.wk = ""; T0.wrun = false; paintTop(); } keep(); } return; } if (o.live && !T0.cpSnap) T0.cpSnap = T0.M.cp.slice(); if (!o.live) T0.cpSnap = null; }
            wordsSet(wx, v, !!o.live); return;
          }
          if (q && k.indexOf("fx.") === 0) {
            var pr = k.split("."), i = +pr[1], fk = pr[2], put = function () {
              var L = fxOf(q), e = L[i]; if (!e) return;
              fxWrite(e, fk, v);
              fxPut(q, L); E.changed = true; };
            if (fk === "c" || fk === "dc" || fk === "cc") colourEdit(put, o); else { edit(put, { burst: true, quiet: !!o.live }); if (o.live && E.panel) E.panel.paint(); }
            return;
          }
          if (q && k.indexOf("tb.") === 0) { tbSet(q, k.slice(3), v, o); return; }
          if (k.indexOf("lk.") === 0) { lkCtxSet(k, v, o); return; }      // the Looks card's own (step L3)
          if (k.indexOf("ap.") === 0) { apPut(k.slice(3), v); return; }
          if (k.indexOf("se.") === 0) { enterPut(k.slice(3), v, o); return; }      // how a thing comes in and goes out (plan step ST1)
          if (k.indexOf("sp.") === 0 || k.indexOf("st.") === 0) { stepCtxSet(list, k, v, o); return; }      // the step strip's own, and the steps a thing shows in (step S14b)
          if (q && k.indexOf("on.") === 0) { onPut(moFor(q), k.slice(3), v); return; }      // what a click on it does (step S14c); a tile's thing in hand: the tile's click (plan step OL-3b)
          if (q && k.indexOf("mo.") === 0) { moPut(moFor(q), k.slice(3), v, o); return; }      // what it follows (step L1)
          if (q && k.indexOf("rc.") === 0) { rcPut(moFor(q), k.slice(3), v, o); return; }      // its recipe chosen (step L2)
          if (q && q.k === "ctl" && k.indexOf("mc.") === 0) { mcPut(q, k.slice(3), v, o); return; }
          if (q && q.k === "text" && k.indexOf("lv.") === 0) { lvPut(q, k.slice(3), v, o); return; }      // a living sentence (plan step TD1)      // a controller's own values (step L1)
          if (q && q.k === "blk" && k.indexOf("bk.") === 0) { bkPut(q, k.slice(3), v, o); return; }      // a living block's own values (step L4)
          if (q && q.k === "chart" && k.indexOf("ch.") === 0) { chPut(q, k.slice(3), v, o); return; }
          if (q && k === "list") { listSet(q, v); return; }
          if (q && (k.indexOf("ins.") === 0 || k === "f.wrapon" || k === "f.tlnon" || k === "f.tfk" || k === "f.cols" || k === "f.warp")) {      // round step R13 (and a curve, R6d): a text's own insets, its wrap, its letters' outline and fill, its columns
            edit(function () {
              var f = q.f = q.f || {};
              if (k.indexOf("ins.") === 0) { var I = insNow(q); I["ltrb".indexOf(k.slice(4))] = Math.round(Math.max(0, Math.min(1, +v || 0)) * 100) / 100; f.ins = I; delete f.pad; }
              else if (k === "f.wrapon") { if (v) delete f.wrap; else f.wrap = "none"; }
              else if (k === "f.tlnon") { if (v) { f.tln = f.tln || (f.c && f.c !== "white" ? f.c : "strong"); if (f.tlw == null) f.tlw = 1; } else { delete f.tln; delete f.tlw; if (f.tfk === "none") delete f.tfk; } }
              else if (k === "f.tfk") {
                if (v === "grad") { f.tfk = "grad"; if (!f.tc2 || f.tc2 === f.c) f.tc2 = f.c === "deep" ? "brand" : "deep"; }
                else if (v === "none") { f.tfk = "none"; delete f.tc2; delete f.tga; if (!f.tln) { f.tln = f.c && f.c !== "white" ? f.c : "strong"; f.tlw = f.tlw || 1; } }
                else { delete f.tfk; delete f.tc2; delete f.tga; }
              }
              else if (k === "f.warp") { if (C.WARPS.indexOf(v) >= 0) { f.warp = v; delete f.cols; delete f.cgap; if (f.dir && f.dir !== "h") delete f.dir; } else { delete f.warp; curveOff(q); } }
              else { var n0 = Math.round(+v || 1); if (n0 >= 2) f.cols = Math.min(6, n0); else { delete f.cols; delete f.cgap; } }
              if (!Object.keys(f).length) delete q.f; E.changed = true;
            }, { burst: true, quiet: !!o.live });
            if (o.live && E.panel) E.panel.paint(); grow(q); return;
          }
          if (k === "sc.w" || k === "sc.h") {                          // a scale is a size, counted from the size it had when chosen
            var sb = scBase(list), sk = k.slice(3), cur = list.length === 1 ? list[0] : bbox(list), lk = list.length === 1 && list[0].lock; v = Math.max(1, +v || 100) / 100 * sb[sk]; k = sk;
            var kk = cur[sk] > 0 ? v / cur[sk] : 1; sb.cw = Math.round((sk === "w" || lk ? cur.w * kk : cur.w) * 100) / 100; sb.ch = Math.round((sk === "h" || lk ? cur.h * kk : cur.h) * 100) / 100;
          }
          if (q && k === "pfit") { edit(function () { fitSet(q, v); E.changed = true; }); return; }
          if (q && q.k === "icon" && (k === "iw" || k === "motion" || k === "play")) {      // an icon's weight while it is dragged is one step of Undo
            edit(function () {
              if (k === "iw") { var w = +v; if (isFinite(w)) q.iw = Math.round(Math.max(0.5, Math.min(3, w)) * 100) / 100; }
              else if (k === "motion") { if (v === "animated") q.motion = "animated"; else { delete q.motion; delete q.play; } }
              else if (v === "hover") q.play = "hover"; else delete q.play;
              E.changed = true;
            }, { burst: true, quiet: !!o.live });
            if (o.live && E.panel) E.panel.paint(); return;
          }
          if (q && k === "alt") { var al = String(v || "").replace(/\s+/g, " ").slice(0, 200); if (!o.live) al = al.trim(); edit(function () { if (al) q.alt = al; else delete q.alt; E.changed = true; }, { burst: true, quiet: !!o.live }); return; }
          if (!q && /^m(a1|a2|lw)$/.test(k)) { manySet(list, k, v, o); return; }      // several shapes and lines chosen at once (plan step SH5)
          if (q && (k === "a1" || k === "a2")) { edit(function () { if (v && v !== "none") q[k] = v; else delete q[k]; E.changed = true; }); return; }
          if (q && k === "memo") { var mm = String(v || "").replace(/\s+/g, " ").slice(0, 400); if (!o.live) mm = mm.trim(); edit(function () { if (mm) q.memo = mm; else delete q.memo; E.changed = true; }, { burst: true, quiet: !!o.live }); return; }
          if (q && r11Set(q, k, v, o)) return;                          // fill and line (round step R11)
          if (q && k === "f.grad") { edit(function () { if (!v) { fput(q, "fill2", undefined); fput(q, "grad", undefined); } else { var f2 = fv(q, "fill2"); if (!f2 || f2 === "none") fput(q, "fill2", "white"); fput(q, "grad", v === "lin" ? undefined : v); } E.changed = true; }); return; }
          if (k.indexOf("f.") === 0) {
            if (!q) return; var x = k.slice(2);
            if (COLK[x]) { colourEdit(function () { var t = o.cancel ? "" : tokOf(v); if (t) { fput(q, x, t); E.changed = true; }
              if (x === "fill" && !o.cancel && o.alpha != null && isFinite(+o.alpha)) { var fa = Math.max(0, Math.min(95, Math.round(+o.alpha))); fput(q, "fa", fa || undefined); E.changed = true; } }, o); return; }
            edit(function () {
              if (x === "fw") wput(q, +v); else if (x === "b") wput(q, v ? 700 : isMain(q) ? wFollow(q) : 400);      // the main area's bold taken off: the tiles' own weights again
              else if (x === "sup" || x === "sub") fput(q, "va", v ? x : "");
              else if (x === "i" || x === "u" || x === "s") fput(q, x, v ? 1 : 0);
              else if (x === "ld") { if (v === "none") fput(q, "ln", "none"); else { var l1 = fv(q, "ln"); if (l1 === "none" || l1 === "") { var w0 = fWas(q, "ln"); fput(q, "ln", w0 && w0 !== "none" ? w0 : "grey"); } fput(q, "ld", v); } }
              else if (boxy(q) && (x === "pad" || x === "lw" || x === "r") && (v === "" || v == null)) { if (q.f) { delete q.f[x]; if (!Object.keys(q.f).length) delete q.f; } }
              else if (x === "pad") fput(q, "pad", Math.round(Math.max(0, +v) / 96 * 100) / 100);
              else if (x === "font") { var fd = fdef(q, "font"); fput(q, "font", v && v !== fd ? String(v).slice(0, 60) : fd); }
              else fput(q, x, v);
              E.changed = true;
            }, { burst: true, quiet: !!o.live });
            if (o.live && E.panel) E.panel.paint();
            grow(q); return;
          }
          if (q && q.k === "num" && (k === "reads" || k === "start" || k === "cover" || k === "show")) { edit(function () { numPut(q, k, v); E.changed = true; }, { burst: true, quiet: !!o.live }); if (o.live && E.panel) E.panel.paint(); return; }
          if (q && q.k === "html" && k === "hx.play") { edit(function () { if (v === "hover" || v === "still") q.play = v; else delete q.play; E.changed = true; }); return; }      // a live object (step N13): when it plays
          // a line joined at both its ends is laid by its things alone (plan step S6c): its place, size, turn and flips are not set by
          // hand, and the screen says why (a line joined at one end takes them, its free end going along)
          if (k !== "lock" && list.every(function (x) { return joined(x) && x.j1 && x.j2; })) { say(JOINED); if (E.panel) E.panel.paint(); return; }
          edit(function () {
            if (k === "lock") { list.forEach(function (x) { if (v) x.lock = 1; else delete x.lock; }); return; }
            if (k === "rot") { var a = ((+v % 360) + 360) % 360; list.forEach(function (x) { if (!ROT[x.k]) return; if (a) x.rot = r2(a); else delete x.rot; }); E.changed = true; return; }
            if (k === "quarter") { list.forEach(function (x) { if (!ROT[x.k]) return; var a = ((x.rot || 0) + 90) % 360; if (a) x.rot = a; else delete x.rot; }); E.changed = true; return; }
            if (k === "fh" || k === "fv") { list.forEach(function (x) { if (x[k]) delete x[k]; else x[k] = 1; }); E.changed = true; return; }
            var b = list.length === 1 ? copy(list[0]) : bbox(list);
            if (k === "x" || k === "y") { var d = clampMove(list, k === "x" ? v - b.x : 0, k === "y" ? v - b.y : 0); list.forEach(function (x) { x.x = r2(x.x + d[0]); x.y = r2(x.y + d[1]); }); }
            else if (k === "w" || k === "h") {
              var sc = b[k] > 0 ? v / b[k] : 1, lock = list.length === 1 && list[0].lock;
              list.forEach(function (x) { var L0 = least(x), x0 = x.k === "table" ? copy(x) : null, rows0 = x0 ? tbRowsH(x) : null; if (k === "w" || lock) { x.x = r2(b.x + (x.x - b.x) * sc); x.w = r2(Math.max(L0[0], x.w * sc)); } if (k === "h" || lock) { x.y = r2(b.y + (x.y - b.y) * sc); x.h = r2(Math.max(L0[1], x.h * sc)); } inSlide(x); if (x0) tbSized(x, x0, rows0, k === "h" || !!lock); });
            }
            E.changed = true;
          }, { burst: true, quiet: !!o.live });
          if (k === "w" || k === "h") growHand(list);
          if (o.live && E.panel) E.panel.paint();
        }
      };
    }
  }
  P.editor = { open: open, current: function () { return ED; }, rail: railRead };
})();
