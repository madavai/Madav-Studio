    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: cellWords, tbBack, tbBrush, tbCards, tbChanged, tbChosen, tbFindOpen, tbFlClear, tbFlLay, tbFlOpen, tbFlRow, tbGet, tbGroupFlip, tbHost,
      tbInOne, tbLinkAll, tbLinkCols, tbLinkSay, tbLinkTold, tbLinkWords, tbListOpen, tbLookGive, tbRun, tbSaidOf, tbSecs, tbSet, tbSheet, tbTick,
      tbToolsLay, tbUnhide
    uses head.js: C, chosen, COLK, colon, copy, coreOn, cv, E, edit, el, groundNow, IC, icon, keep, O_DASH, P, pal, r2, redo, T, TB_COLS, TB_IC,
      TB_KEYS, TB_ROWS, tbFm, undo, WK
    uses screen.js: paintTop, say, sayOwn, unsay
    uses drawing.js: rulers, tbChart, tbLinked
    uses gestures.js: focusSel, moveNodes
    uses typing.js: brushSet, retype, typeEnd, wordsAre, wordsStep
    uses tables.js: cellPut, fbPut, tbAutos, tbBox, tbClip, tbClipIn, tbCols, tbDo, tbFit, tbGeo, tbLay, tbNow, tbOf, tbOwner, tbPer, tbPick, tbSel,
      tbSort, tbSync, tbTable, tbTidy, tbTyped, tbWhole, tbWhose
    uses steps.js: menuAt
    uses motion.js: ownSlide
    uses panel.js: fontList, fontStack, paintHead, paintPanel, row, sizeSec, tokName, tokOf
    uses dashpanel.js: dAbout, dFresh
    uses files.js: arrangeSec, fxSec
    */
    // ---- ONE PANEL FOR EVERY TABLE (step TE4a of the one table engine; the owner, 23 December 2026: "Whenever a user draws a table, be it in a
    // dashboard, be it in a presentation, be it in a data source, or be it in future capabilities, it has to be one engine"; "Don't delete
    // the existing"). A table on a slide and a table of one's own on a dashboard are the second and third place of the one set of cards
    // (PORTAL.tcards), of Tidy (PORTAL.tidy) and of the one find bar (PORTAL.findbar), as step FC1 made them places of PORTAL.fcard: ONE
    // host for both (`tbHost`). It gives the table as a sheet through the one seam (PORTAL.cells.sheet, kept while the table stays the
    // same: `tbSheet`), what is chosen in the grid's own form (`tbChosen`), and takes an act of PORTAL.cells: the sheet after it is written
    // out as a table (PORTAL.cells.table) and laid in the table's place, one step of the editing screen's Undo (`tbRun`). What only a table
    // on a page knows stays here, said once: its width follows its columns (`tbCols`), a row or a column put in wears the look of the one
    // beside it (`tbWear`), a total row put on says "Total", whether a cell holds a figure (`tbRoles`). No rule of a table stands here any
    // more: the cards Style, Typography, Paragraph, Figures, Tools, Cells, Rows and columns and Layout and every act they made (insert,
    // delete, move, merge, sort, group, hide, look, borders, number forms, colour by value, lists, find, replace, totals) are deleted from
    // the codebase; what each did is recorded (tests/table-acts-before.json) and the cards are held to it (tools/check-cells.mjs)
    function tbSheet() {
      var q = tbNow(); if (!q) return null; var K = E.tbSh;
      if (K && K.q === q && K.now) return K.s;                        // asked many times a painting: the table is read once a task
      var j = JSON.stringify([q.rows].concat(TB_KEYS.map(function (k) { return q[k]; })));
      if (!K || K.j !== j) K = E.tbSh = { j: j, s: P.cells.sheet(q, [C.LIMITS.rows, C.LIMITS.cols]) };
      K.q = q; K.now = true; Promise.resolve().then(function () { K.now = false; }); return K.s;
    }
    // what is chosen, as the one grid says it: the cells chosen (a row or a column chosen whole by its grip as such), the cell in use;
    // with no cell chosen the whole table, so a choice of the panel goes to every cell, as it always did
    function tbChosen() {
      var q = tbNow(), s = tbSel(), sh = tbSheet(); if (!q) return null; var n = q.rows.length, m = q.rows[0].length, sel, cur;
      if (!s) { sel = { by: "all", a: [0, 0], b: [n - 1, m - 1] }; cur = tbLead(q); }
      else { var b = tbBox(q, s), w = tbWhole(q, s); sel = { by: w === "r" ? "rows" : w === "c" ? "cols" : "cells", a: [b[0], b[1]], b: [b[2], b[3]] }; cur = [s.r, s.c]; }
      var box = P.cells.box(sh, sel); return { sel: sel, box: box, last: box, cur: cur };
    }
    // a row or a column put in wears the look of the one beside it, as a presentation program's does (step S13b): a row the row over it
    // (unless that is the header row: then the row under it), with how its cells write a figure; a column the column it was put in
    // beside; the lines that run through go on, the lines across are not doubled
    function tbSides(bd, keep) { if (!bd) return null; var o = {}; keep.forEach(function (k) { if (bd[k] !== undefined) o[k] = copy(bd[k]); }); return Object.keys(o).length ? o : null; }
    function tbWear(t, what, at, n, ref) {
      var k, j;
      if (what === "row") { if (ref == null) ref = at > 0 && !(t.head && at === 1) ? at - 1 : at + n < t.rows.length ? at + n : -1; if (ref < 0 || !t.rows[ref]) return;
        for (k = at; k < at + n && k < t.rows.length; k++) t.rows[ref].forEach(function (c0, j2) { var c = t.rows[k][j2], bd = tbSides(c0.bd, ["l", "r"]); if (!c || c.f || c.nf || c.bd) return; if (c0.f) c.f = copy(c0.f); if (c0.nf) c.nf = copy(c0.nf); if (bd) c.bd = bd; }); }
      else t.rows.forEach(function (r) { var c0 = r[ref] || {}; for (j = at; j < at + n && j < r.length; j++) { var c = r[j], bd = tbSides(c0.bd, ["t", "b"]); if (c.f || c.bd) continue; if (c0.f) c.f = copy(c0.f); if (bd) c.bd = bd; } });
    }
    // a sheet laid in the table's place: its cells and the table's own values, the thing's own (where it stands, its look, its link, its
    // motion) untouched; then the page's own rules. `W`: [its columns' widths, which of them share what the others leave] where columns
    // were put in, taken out, moved or sized; `wear`: the lines put in
    function tbPut(t, s, W, wear, o) {
      var T2 = P.cells.table(s), LM = C.LIMITS; t.rows = T2.rows.slice(0, LM.rows).map(function (r) { return r.slice(0, LM.cols); });
      TB_KEYS.forEach(function (k) { if (k === "cw" && W) return; if (T2[k] !== undefined) t[k] = T2[k]; else delete t[k]; });
      (wear || []).forEach(function (x) { tbWear(t, x[0], x[1], x[2], x[3]); });
      if (W) { while (W[0].length < t.rows[0].length) { W[0].push(W[0][W[0].length - 1]); W[1].push(W[1][W[1].length - 1]); } W[0].length = W[1].length = t.rows[0].length; tbCols(t, W[0], W[1]); }
      // a total row put on: its first cell says so, in the language in use, unless its column is one of figures (its other cells, left empty, show their column's total)
      if (o.total) { var n0 = t.rows.length - 1, c0 = t.rows[n0][0], figs = t.rows.slice(t.head ? 1 : 0, n0).some(function (r) { return r[0].r === "v"; }); if (!figs && !/\S/.test(c0.t || "") && !c0.fm && C.tcover(t)[n0][0][0] === n0) c0.t = T("Total"); }
      tbTidy(t);
    }
    // ONE ACT OF PORTAL.cells ON THE TABLE CHOSEN (or a list of them, in their order): one step of Undo; what it cannot do is said in the
    // engine's own words. `o.burst`: a burst of the panel's (a figure stepped, a colour tried) is one step; `o.sheet`: a sheet several acts
    // made elsewhere (every one replaced), laid as one act is; `o.quiet`: nothing said
    function tbRun(a, o) {
      o = o || {}; if (E.typing) typeEnd();
      var q = tbNow(); if (!q) return false;
      var lw = q.ln ? tbLinkWords(q) : null, X = P.cells, s0 = tbSheet(), s = s0, why = "", W = C.tcols(q), au = tbAutos(q), wide = false, wear = [], total = false, lines = false, sel = tbSel(), b0 = sel ? tbBox(q, sel) : null;
      (o.sheet ? [] : [].concat(a)).forEach(function (x) {
        var w = X.why(s, x), y = X.act(s, x), m = X.cols(s), i, k; why = why || w; if (y === s) return;
        if (x.k === "insert" && x.what === "col") { k = x.n || 1; var ref = b0 && x.at === b0[3] + 1 ? x.at - 1 : Math.min(x.at, m - 1); for (i = 0; i < k; i++) { W.splice(x.at, 0, W[ref + (ref >= x.at ? i : 0)]); au.splice(x.at, 0, au[ref + (ref >= x.at ? i : 0)]); } wear.push(["col", x.at, k, ref >= x.at ? ref + k : ref]); wide = true; }
        else if (x.k === "insert") wear.push(["row", x.at, x.n || 1, null]);
        else if (x.k === "delete" && x.what === "col") { i = Math.min(x.from, x.to == null ? x.from : x.to); k = Math.abs((x.to == null ? x.from : x.to) - x.from) + 1; W.splice(i, k); au.splice(i, k); wide = true; }
        else if (x.k === "move" && x.what === "col") { var L = x.to - x.from + 1, to = x.at > x.to ? x.at - L : x.at, w1 = W.splice(x.from, L), a1 = au.splice(x.from, L); Array.prototype.splice.apply(W, [to, 0].concat(w1)); Array.prototype.splice.apply(au, [to, 0].concat(a1)); wide = true; }
        else if (x.k === "size" && x.what === "col") {
          for (i = x.from; i <= x.to; i++) { if (x.v > 0) { W[i] = Math.max(0.15, x.v); au[i] = false; } else au[i] = true; }
          if (!(x.v > 0)) { var own = 0, n1 = 0; W.forEach(function (v, c) { if (au[c]) n1++; else own += v; }); var share = Math.max(0.15, (q.w - own) / n1); W = W.map(function (v, c) { return au[c] ? share : v; }); }      // given back: these columns share what the others leave, with those that already did
          wide = true;
        }
        else if (x.k === "paste") { if (X.cols(y) > m) { wide = true; wear.push(["col", m, X.cols(y) - m, m - 1]); } if (X.rows(y) > X.rows(s)) wear.push(["row", X.rows(s), X.rows(y) - X.rows(s), null]); }
        else if (x.k === "set" && x.v && x.v.total) total = true;
        else if (x.k !== "insert" && x.k !== "delete" && (X.rows(y) > X.rows(s) || X.cols(y) > m)) { if (X.cols(y) > m) { wide = true; wear.push(["col", m, X.cols(y) - m, m - 1]); } if (X.rows(y) > X.rows(s)) wear.push(["row", X.rows(s) - (X.values(s).total ? 1 : 0), X.rows(y) - X.rows(s), null]); }      // (step FN2) the rows and columns an answer lacked
        if (x.k === "insert" || x.k === "delete" || x.k === "move") lines = [x.k, x.what, x.k === "insert" ? x.at : x.k === "delete" ? Math.min(x.from, x.to == null ? x.from : x.to) : x.at];
        s = y;
      });
      if (o.sheet) s = o.sheet;
      if (s === s0) { if (why && !o.quiet) { var ow = [].concat(a || []).map(function (x) { return X.owner(s0, x); }).filter(Boolean)[0]; if (ow) tbOwner(ow, why); else say(why); } return false; }
      // (a line put in is the cell in use, so what is typed goes there; where lines went, the first that stands in their place)
      var lay = function () { var t = tbNow(); if (!t) return; tbPut(t, s, wide ? [W, au] : null, wear, { total: total }); if (lines && E.tb && E.tb.id === t.id) { var r9 = Math.min(lines[1] === "row" ? lines[2] : E.tb.r, t.rows.length - 1), c9 = Math.min(lines[1] === "col" ? lines[2] : E.tb.c, t.rows[0].length - 1); E.tb = { id: t.id, r: r9, c: c9, r2: r9, c2: c9 }; } tbSeen(t); E.changed = true; };
      var done = edit(lay, o.burst ? { burst: true, quiet: !!o.live } : undefined);
      if (done && E.sayDo) unsay();                                   // what was said of the step before, with its way back, is no longer the last step
      if (why && !o.quiet) say(why); else if (done && lw && tbNow()) tbLinkTold(tbNow(), lw);
      return done;
    }
    // the cell in use is one that shows: where its row or its column was just hidden, the next one that shows
    function tbSeen(t) {
      var s = E.tb; if (!s || s.id !== t.id) return; var H = C.thid(t), n = t.rows.length, m = t.rows[0].length, r = s.r, c = s.c;
      if (H.r[r]) { while (r < n - 1 && H.r[r]) r++; while (r > 0 && H.r[r]) r--; } if (H.c[c]) { while (c < m - 1 && H.c[c]) c++; while (c > 0 && H.c[c]) c--; }
      if (r !== s.r || c !== s.c) E.tb = { id: t.id, r: r, c: c, r2: r, c2: c };
    }
    function tbHost() {
      return E.tbHo || (E.tbHo = { id: "ed-tb", key: "tb.w", sheet: tbSheet, chosen: tbChosen, act: tbRun, undo: function () { undo(); },
        ask: function (fn) { if (fn && E.fc && E.fc.waits()) E.fc.rest(); if (fn && E.typing) typeEnd(); E.tbAsk = fn || null; E.tbAskBox = null; tbLay(); },
        sort: function (c, down) { tbSort(c, down); },
        fit: function (a, b) { var q = tbNow(), l = []; for (var j = a; q && j <= b; j++) { var w = tbFit(q, j); if (w != null) l.push({ k: "size", what: "col", from: j, to: j, v: w }); } if (l.length) tbRun(l); },
        move: function (what, a, z, at) { var q = tbNow(), ok = tbRun({ k: "move", what: what, from: a, to: z, at: at }), to = at > z ? at - (z - a + 1) : at; q = tbNow(); if (ok && q) E.tb = what === "col" ? { id: q.id, r: 0, c: to, r2: q.rows.length - 1, c2: to + z - a, whole: "c" } : { id: q.id, r: to, c: 0, r2: to + z - a, c2: q.rows[0].length - 1, whole: "r" }; return ok; },
        inches: function (what, i) { var q = tbNow(); if (!q) return 0; if (what === "col") return C.tcols(q)[i] || 0; var g = E.tbG || tbGeo(q); return g.yb[i] - g.ys[i]; },
        copy: function () { tbClip(false); }, cut: function () { tbClip(true); }, paste: function () { tbClipIn(); }, held: function () { return P.grid.kit.held(); }, find: function () { tbFindOpen(false); },
        go: function (r, c) { var q = tbNow(); if (!q) return; E.tb = { id: q.id, r: r, c: c, r2: r, c2: c }; tbLay(); if (E.panel) E.panel.paint(); },
        colours: function () { var p = pal(); return { P: p, ground: C.ink(groundNow().c, p) || "#FFFFFF", dark: C.lum(C.ink(groundNow().c, p) || "#FFFFFF") < 0.5 }; },
        // what a chosen column is, for the row What it is (step R-Total-1): the one rule's answer, a formula's figures worked out; one linked to a data source is what its source says
        kinds: function () { var q = tbNow(), L = q ? tbLinkCols(q) : [], av = q ? C.tview(Object.assign({}, q, { hc: null, gb: null }), []).av : []; return { of: function (c) { return av.indexOf(c) >= 0 ? "avg" : "sum"; }, why: function (c) { return L.indexOf(c) >= 0 ? "This column comes from the data source: its Kind is chosen there." : ""; } }; },
        fonts: { list: fontList, stack: fontStack }, allowed: function () { return coreOn("table"); }, say: function (t) { say(t); }, t: T,
        paint: function () { tbLay(); if (E.panel) E.panel.paint(); paintHead(chosen()); } });
    }
    function tbCards() { return E.tc || (E.tc = P.tcards(tbHost())); }
    // what is chosen, for the panel's head: "Cells B2:C3 · 4 cells, 3 figures", by the cards' own answer (`said`)
    function tbSaidOf() {
      var x = tbCards().said(), nm = x.name.map(function (p) { return p[1] ? p[0] : T(p[0]); }).join(" "), n = function (k, one, many) { return T(k.toLocaleString("en-US") + (k === 1 ? one : many)); };
      return nm + " · " + n(x.cells, " cell", " cells") + (x.figures ? ", " + n(x.figures, " figure", " figures") : "");
    }
    // the card Tidy (step TL1): the columns chosen, by their places
    function tbTidyCard() {
      return E.td || (E.td = P.tidy({ id: "ed-td", key: "tb.t", sec: "ttidy", sheet: tbSheet, act: function (a) { return tbRun(a); },
        cols: function () { var l = [], ch = tbChosen(); P.cells.lines(tbSheet(), ch.sel, "col").forEach(function (p) { for (var c = p[0]; c <= p[1]; c++) l.push(c); }); return l; },
        paint: function () { tbLay(); if (E.panel) E.panel.paint(); } }));
    }
    // ---- a table's filters (plan step N15a; the owner's observation 84: "an option to add filters... an option to clear filters or remove
    // filters from the top line, the same as [a spreadsheet]"). The filter row put on (the panel's Filters, the cells' menu, Ctrl+Shift+L)
    // gives every heading a filter button (the slide draws it; the screen lays its own over it, which takes the press); a click opens
    // the canvas's one filter menu (PORTAL.canvas.tfMenu), where the column's values are ticked and searched, a condition is set on its
    // figures, the rows are sorted, and the column's filter is cleared. Which rows show is the canvas's one rule (`tshow`). Each change
    // is one step of Undo (`tbDo`), and the top line says how many rows show
    function tbFlLay(box, q, typing) {
      if (!q.fr || !q.head || typing) return;
      var tbl = tbTable(q); if (!tbl) return; var br = box.getBoundingClientRect();
      Array.prototype.forEach.call(tbl.querySelectorAll(".cv-tfb"), function (fb) {
        var r = fb.getBoundingClientRect(), c = +fb.getAttribute("data-c"), on = fb.classList.contains("on"), nm = ((q.rows[0][c] || {}).t || "").trim(); if (!(r.width > 0)) return;
        var b = el("b", { class: "ed-tfb" + (on ? " on" : ""), id: "ed-tfb-" + c, "data-tt": "flt", "data-i": c, role: "button", "aria-haspopup": "dialog", "aria-expanded": "false", title: T(on ? "A filter is on: change or clear it" : "Filter this column"), "aria-label": colon(T(on ? "Filter on" : "Filter"), nm || T("Column")) });
        b.style.left = r.left - br.left + "px"; b.style.top = r.top - br.top + "px"; b.style.width = r.width + "px"; b.style.height = r.height + "px";
        box.appendChild(b);
      });
    }
    // how many rows show, said in words (the top line, the panel's card)
    function tbFlWords(S) { return S.n + " of " + S.of + " rows show"; }
    function tbFlOpen(c) {
      if (E.typing) typeEnd();
      var q = tbNow(); if (!q || !q.fr) return; c = Math.max(0, Math.min(q.rows[0].length - 1, c | 0));
      var from = E.over && E.over.querySelector("#ed-tfb-" + c), r = from ? from.getBoundingClientRect() : { left: 0, bottom: 0 };
      C.tfMenu({ q: q, c: c, fl: q.fl || [], from: from, x: r.left, y: r.bottom + 4, host: E.layer,
        sort: function (down) { tbSort(c, down); },
        done: function (fl) {
          var t0 = tbNow(); if (!t0 || JSON.stringify(fl) === JSON.stringify(t0.fl || [])) { focusSel(); return; }
          var mine = fl.filter(function (f) { return f.c === c; })[0] || null, done = tbRun(fl.length ? { k: "filter", c: c, f: mine } : { k: "filter" });
          if (done) { var q1 = tbNow(); E.tb = { id: q1.id, r: 0, c: c, r2: 0, c2: c }; }
          tbLay(); if (E.panel) E.panel.paint(); paintHead(chosen());
          var S = C.tshow(tbNow()); if (done) say(S.merged ? "A merged cell reaches across rows: every row shows until it is split." : tbFlWords(S), { act: "undo", ms: 6000 });
          var nb = E.over && E.over.querySelector("#ed-tfb-" + c); if (nb) nb.focus({ preventScroll: true }); else focusSel();
        } });
    }
    // the filter row put on (the header row with it: the filter buttons stand on the headings) or removed with every filter
    function tbFlRow(on) {
      var q = tbNow(); if (!q || !!q.fr === !!on) return;
      if (on && q.rows.length < 2) { say("A filter needs a header row and a row under it."); return; }
      tbRun({ k: "set", v: { fr: on ? 1 : 0 } });
      tbLay(); if (E.panel) E.panel.paint();
      say(on ? "Filter row on: a filter button on each heading" : "Filter row removed: every row shows", { act: "undo", ms: 6000 });
    }
    function tbFlClear() {
      var q = tbNow(); if (!q || !q.fl) return;
      tbRun({ k: "filter" }); tbLay(); if (E.panel) E.panel.paint();
      say("Every filter cleared: every row shows", { act: "undo", ms: 6000 });
    }
    // ---- a table's tools on the stage (plan step N15d; the owner's observation 84): what is kept is values on the table, through the one
    // engine's rules; the tools of the table's layer (a group's button, a tick, a list's button, where rows or columns are hidden) take the
    // press as the filter buttons do, each one act (`tbRun`). Freeze, hide and show, groups, a list or a tick in cells are the cards' (Rows
    // and columns, Cells); find and replace is the one bar
    // rows or columns shown again from the mark where they stand (`rows`/`cols`: a run of them)
    function tbUnhide(rows, cols) {
      var q = tbNow(); if (!q || !(q.hr || q.hc)) return; var l = rows || cols, b = { r0: 0, r1: q.rows.length - 1, c0: 0, c1: q.rows[0].length - 1 };
      if (rows) { b.r0 = l[0]; b.r1 = l[l.length - 1]; } else if (cols) { b.c0 = l[0]; b.c1 = l[l.length - 1]; }
      tbRun(l ? { k: "show", what: rows ? "row" : "col", box: b } : { k: "show" });
      tbLay(); if (E.panel) E.panel.paint();
      say(rows ? "Rows shown again" : cols ? "Columns shown again" : "Every row and column shows", { act: "undo", ms: 6000 });
    }
    function tbGroupFlip(key) {
      var q = tbNow(); if (!q || !q.gb) return; var sh = (q.gb.shut || []).slice(), at = sh.indexOf(key), shut = at < 0;
      if (shut) sh.push(key); else sh.splice(at, 1);
      tbRun({ k: "group", shut: sh.length ? sh : null });
      tbLay(); if (E.panel) E.panel.paint();
      say(shut ? "Group shut: its subtotals show" : "Group open", { act: "undo", ms: 6000 });
    }
    // the layer's own buttons over what the table draws for its tools: a group's button opens or shuts it; a tick is ticked or not; the
    // list of the cell in use opens; where rows or columns are hidden a mark shows them again; a frozen heading or first column is
    // marked by its line
    function tbToolsLay(box, q, g, typing) {
      var tbl = tbTable(q); if (!tbl || typing) return; var br = box.getBoundingClientRect(), z = E.ppi, s = tbSel();
      var over = function (cls, nd, tt, i, title) { var r = nd.getBoundingClientRect(); if (!(r.width > 0)) return null; var b = el("b", { class: cls, "data-tt": tt, "data-i": i, role: "button", title: T(title), "aria-label": T(title) }); b.style.left = r.left - br.left + "px"; b.style.top = r.top - br.top + "px"; b.style.width = r.width + "px"; b.style.height = r.height + "px"; box.appendChild(b); return b; };
      E.tbGk = [];
      Array.prototype.forEach.call(tbl.querySelectorAll(".cv-tgb"), function (gb) { var k = gb.getAttribute("data-g") || "", shut = gb.classList.contains("shut"); E.tbGk.push(k); var b = over("ed-tgrp", gb, "grp", E.tbGk.length - 1, shut ? "Open the group" : "Shut the group"); if (b) { b.id = "ed-tgrp-" + (E.tbGk.length - 1); b.setAttribute("aria-expanded", shut ? "false" : "true"); } });
      Array.prototype.forEach.call(tbl.querySelectorAll("td[data-tick] svg.cv-tick"), function (sv) { var rc = (sv.parentNode.getAttribute("data-rc") || "").split(","); if (rc.length !== 2) return; var b = over("ed-ttk", sv, "tick", +rc[0] * 16 + +rc[1], sv.parentNode.getAttribute("data-tick") === "1" ? "Untick" : "Tick"); if (b) { b.id = "ed-ttk-" + rc[0] + "-" + rc[1]; b.setAttribute("aria-pressed", sv.parentNode.getAttribute("data-tick") === "1" ? "true" : "false"); } });
      // the list of the cell in use (a column with a list): its button at the cell's far end; a cell whose words are none of the list is marked
      var dvL = {}; (q.dv || []).forEach(function (r) { if (r.k === "list") dvL[r.c] = r.v; });
      var B = C.tbody(q), low = function (x) { return String(x || "").trim().toLowerCase(); };
      Object.keys(dvL).forEach(function (c) { c = +c; for (var i = B[0]; i < B[1]; i++) { var t = String(q.rows[i][c].t || "").trim(); if (t && !dvL[c].some(function (v) { return low(v) === low(t); })) box.appendChild(el("i", { class: "ed-tbad", "data-rc": i + "," + c, "aria-hidden": "true", style: "left:" + g.xs[c + 1] * z + "px;top:" + g.ys[i] * z + "px" })); } });
      if (s && dvL[s.c] && s.r >= B[0] && s.r < B[1] && s.r === s.r2 && s.c === s.c2) {
        var dd = el("b", { class: "ed-tdd", id: "ed-tdd", "data-tt": "dd", "data-i": s.c, role: "button", "aria-haspopup": "menu", "aria-expanded": "false", title: T("Choose from the list"), "aria-label": T("Choose from the list") }, [icon(TB_IC.gopen)]);
        dd.style.left = g.xs[s.c + 1] * z + "px"; dd.style.top = (g.ys[s.r] + g.yb[s.r]) / 2 * z + "px"; box.appendChild(dd);
      }
      // where rows or columns are hidden: a mark at their place, which shows them again
      var H = C.thid(q), runs = function (map, n) { var out = [], a = -1; for (var k = 0; k <= n; k++) { if (k < n && map[k]) { if (a < 0) a = k; } else if (a >= 0) { out.push([a, k - 1]); a = -1; } } return out; };
      runs(H.r, q.rows.length).forEach(function (rn) { var b = el("b", { class: "ed-thid r", "data-tt": "unr", "data-i": rn[0], role: "button", title: T("Show the hidden rows"), "aria-label": T("Show the hidden rows") }); b.style.top = g.ys[rn[0]] * z + "px"; box.appendChild(b); });
      runs(H.c, q.rows[0].length).forEach(function (rn) { var b = el("b", { class: "ed-thid c", "data-tt": "unc", "data-i": rn[0], role: "button", title: T("Show the hidden columns"), "aria-label": T("Show the hidden columns") }); b.style.left = g.xs[rn[0]] * z + "px"; box.appendChild(b); });
      if (q.fzr && q.head) box.appendChild(el("i", { class: "ed-tfz r", "aria-hidden": "true", style: "top:" + g.yb[0] * z + "px" }));
      if (q.fzc) { var c0 = 0, H2 = H.c; while (H2[c0] && c0 < q.rows[0].length - 1) c0++; box.appendChild(el("i", { class: "ed-tfz c", "aria-hidden": "true", style: "left:" + g.xs[c0 + 1] * z + "px" })); }
    }
    function tbTick(r, c) {
      var q = tbNow(); if (!q || !q.rows[r] || !q.rows[r][c]) return; var on = !C.ttick(q.rows[r][c].t);
      if (tbRun({ k: "put", at: [r, c], t: on ? "TRUE" : "FALSE" })) { q = tbNow(); E.tb = { id: q.id, r: r, c: c, r2: r, c2: c }; }
      tbLay(); say(on ? "Ticked" : "Unticked", { act: "undo", ms: 4000 });
    }
    function tbListOpen(c) {
      var q = tbNow(), s = tbSel(); if (!q || !s) return; var r0 = (q.dv || []).filter(function (r) { return r.c === c && r.k === "list"; })[0]; if (!r0) return;
      var from = E.over && E.over.querySelector("#ed-tdd"), now = String(q.rows[s.r][s.c].t || "").trim().toLowerCase();
      var put = function (w) { tbRun({ k: "put", at: [s.r, s.c], t: w }); tbLay(); focusSel(); };
      menuAt(r0.v.map(function (v, i) { return { k: "tb-dv-" + i, t: v, ic: v.toLowerCase() === now ? IC.check || TB_IC.tick : null, fn: function () { put(v); } }; }).concat([null, { k: "tb-dv-clear", t: T("Empty the cell"), ic: IC.none, fn: function () { put(""); } }]), from || { x: 8, y: 8 }, { kind: "list" });
    }
    // find and replace (step TE2f): the one bar of every table of cells (PORTAL.findbar), over the table's place; Ctrl+F and Ctrl+H while a
    // cell is in hand, the tile Find of the card Cells and the menu's line. What is found is marked as the table's tools are laid (`tbLay`)
    function tbFindOpen(rep) {
      var q = tbNow(); if (!q) return; if (E.typing) typeEnd();
      if (!E.fb) {
        E.fb = P.findbar({ id: "ed-fb", icon: icon, sheet: tbSheet, cur: function () { var ch = tbChosen(); return ch ? ch.cur : [0, 0]; }, boxes: function () { var ch = tbChosen(); return ch ? [].concat(ch.box) : [{ r0: 0, r1: 0, c0: 0, c1: 0 }]; },
          choose: function (r, c) { var t = tbNow(); if (t) tbPick(t, r, c); }, marks: function (fn, box) { E.tbMk = fn || null; E.tbMkIn = box || null; tbLay(); },
          act: function (a) { return tbRun(a); }, became: function (s) { return tbRun(null, { sheet: s }); }, undo: function () { undo(); }, redo: function () { redo(); }, stand: function () { focusSel(); } });
        E.fb.el.classList.add("ed-fb"); if (window.ResizeObserver) new ResizeObserver(function () { fbPut(true); }).observe(E.fb.el);
      }
      if (E.fb.el.parentNode !== E.layer) E.layer.appendChild(E.fb.el);
      E.fbOf = q.id; E.fb.open(!!rep); tbLay();
    }
    // the table downloaded: a spreadsheet of one sheet written in the page (no library), or its text with commas
    function tbDown(k) {
      var q = tbNow(); if (!q) return; if (E.typing) typeEnd();
      var nm = String(q.nm || E.name || "").trim(), stem = ((typeof P.stem === "function" ? P.stem() + "-" : "") + (nm || T("table"))).replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, "-").slice(0, 80);
      var off = P.shell && P.shell.offer; if (!off) { say("Downloads are not available in this view."); return; }
      if (k === "csv" || !P.zip) { off(stem + ".csv", "﻿" + C.tcsv(q), "text/csv").then(function () { say("Table downloaded as CSV"); }, function () {}); return; }
      var files = C.tsheet(q, { name: nm || "Table" });
      off(stem + ".xlsx", P.zip(Object.keys(files), files), "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet").then(function () { say("Table downloaded as a spreadsheet"); }, function () {});
    }
    // a live link to one of the user's data sets (PORTAL.shell.pages): the table takes its rows, and a newer file of it reaches the table
    function tbLinkPick(btn) {
      var q = tbNow(), SP = P.shell && P.shell.pages; if (!q) return;
      var list = SP && SP.list ? (SP.apart || SP.list)() : [];
      if (!list.length) { say("No data set of your own yet: bring a file in first (New > New dashboard, or Sources)."); return; }
      menuAt(list.map(function (p, i) { return { k: "tb-ln-" + i, t: String(p.title), ic: TB_IC.sheet, fn: function () { tbLinkTo(p.id, String(p.title)); } }; }), btn || { x: 8, y: 8 }, { kind: "link" });
    }
    function tbLinkTo(id, title) {
      var SP = P.shell && P.shell.pages, cells = SP && SP.linked ? SP.linked(id, function () { if (!E.shut) tbLinkTo(id, title); }) : null;
      if (!cells || cells.length < 1) return;      // its rows are being read: linked once they are in
      if (E.typing) typeEnd();
      tbDo(function (t) { t.ln = { s: id }; C.tlink(t, cells, true); E.tb = null; });
      tbLay(); if (E.panel) E.panel.paint(); paintHead(chosen());
      sayOwn(colon(T("Linked to"), title) + " · " + (cells.all > cells.length - 1 ? T("its first " + (cells.length - 1) + " rows of " + cells.all.toLocaleString("en-US")) : T("a newer file of it refreshes the table")), { act: "undo", ms: 8000 });
    }
    function tbLinkNow(q, quiet) {
      var SP = P.shell && P.shell.pages; if (!q || !q.ln || !SP || !SP.linked) return false; var cells = SP.linked(q.ln.s, function () { if (!E.shut) tbLinkAll(); });
      if (!cells) { if (!quiet) say("The data set this table is linked to is not in this browser: the table keeps its rows."); return false; }
      if (C.thash(cells) === q.ln.h) { if (!quiet) say("The table already shows what its data set holds."); return false; }
      return cells;
    }
    // nothing a person types goes without a word (step OE1): a cell of a linked column typed over is said at once, once a sitting; and a table never filled by its columns' keys, which may have
    // stood still until now, says at its first fill how many of its cells took the source's value
    function tbLinkCols(q) {
      if (!q || !q.ln || !q.head) return []; var SP = P.shell && P.shell.pages, low = function (t) { return String(t || "").replace(/\s+/g, " ").trim().toLowerCase(); }, N = {}, l = null;
      if (q.ln.c) q.ln.c.forEach(function (x) { N[low(x[1])] = 1; }); else { l = SP && SP.linked ? SP.linked(q.ln.s, false) : null; if (l) l[0].forEach(function (t) { N[low(t)] = 1; }); }
      return q.rows[0].map(function (c, j) { return N[low(c.t)] ? j : -1; }).filter(function (j) { return j >= 0; });
    }
    function tbLinkWords(q) { var L = E.lnTold ? [] : tbLinkCols(q), b = L.length ? C.tbody(q) : null, w = b ? q.rows.slice(b[0], b[1]).map(function (r) { return L.map(function (j) { return r[j].fm || r[j].t || ""; }); }) : null; if (w) w.h = q.ln.h; return w; }
    function tbLinkTold(q, was) {
      var now = !E.lnTold && was ? tbLinkWords(q) : null; if (!now || now.h !== was.h || now.length !== was.length || JSON.stringify(now) === JSON.stringify(was)) return;
      tbLinkSay(q);
    }
    function tbLinkSay(q) {
      if (E.lnTold) return; E.lnTold = true; say("This cell comes from the data source: the next refresh brings its value back. Unlink the table to keep yours.", { act: { id: "ed-unlink", words: "Unlink", fn: function () { E.sel = [q.id]; E.tb = null; tbUnlink(); } }, ms: 12000 });
    }
    function tbLinkFill(q, cells) {
      var first = !q.ln.c, had = [], n = 0; if (first) q.rows.forEach(function (r, i) { if (i) r.forEach(function (c) { had.push([c, c.t || ""]); }); });
      C.tlink(q, cells, true); if (first) { var on = []; q.rows.forEach(function (r) { on = on.concat(r); }); had.forEach(function (x) { if (on.indexOf(x[0]) >= 0 && (x[0].t || "") !== x[1]) n++; }); } return n;
    }
    function tookSaid(n) { return n ? " · " + T(n === 1 ? "1 cell now shows the data source\u2019s value" : n + " cells now show the data source\u2019s values") : ""; }
    function tbRefresh() {
      var q = tbNow(), cells = tbLinkNow(q, false); if (!cells) return;
      var took = 0; tbDo(function (t) { took = tbLinkFill(t, cells); E.tb = null; }); tbLay(); if (E.panel) E.panel.paint();
      say(T("Refreshed from its data set") + tookSaid(took), { act: "undo", ms: 6000 });
    }
    function tbUnlink() { var q = tbNow(); if (!q || !q.ln) return; tbDo(function (t) { delete t.ln; }); if (E.panel) E.panel.paint(); say("Unlinked: the table keeps its rows as they stand", { act: "undo", ms: 6000 }); }
    function tbLinkName(q) { var SP = P.shell && P.shell.pages, p = q && q.ln && SP && SP.list ? SP.list().filter(function (x) { return x.id === q.ln.s; })[0] : null; return p ? String(p.title) : q && q.ln ? T("A data set not in this browser") : ""; }
    // the tables linked to a data set on what the screen shows, brought up to what it holds now: one step of Undo, said on the top line
    function tbLinkAll() {
      var list = (cv().objs || []).filter(function (q) { return q.k === "table" && q.ln && tbLinkNow(q, true); }); if (!list.length) return;
      var took = 0; edit(function () { list.forEach(function (q) { var was = C.formula.snap(q), cells = tbLinkNow(q, true); if (!cells) return; took += tbLinkFill(q, cells); C.formula.follow(q, was, false); C.tkeep(q, was); tbTidy(q); }); E.changed = true; });
      say(T(list.length === 1 ? "A table was refreshed from its data set" : list.length + " tables were refreshed from their data sets") + tookSaid(took), { act: "undo", ms: 8000 });
    }
    // ---- what stays the page's own of a table's look (plan step S13b). What every cell and every line shows is the canvas's one rule
    // (PORTAL.canvas.tlook); the cards Look, Number, Colour by value and Table style are the one set of every table (PORTAL.tcards). Here:
    // the words chosen while a cell is typed take a look of their own (the cell's runs), as in a text box; Copy the look on the top line
    // gives the look of the cell in use to the next cell pressed, in this table or another. Nothing is kept but values
    function tbLead(q) { var s = tbSel(); return s ? [s.r, s.c] : C.tcover(q)[q.head && q.rows.length > 1 ? 1 : 0][0]; }      // the cell whose values the panel shows: the one in use, else the first under the header row
    function cellWords() { var T0 = E.typing; return !!T0 && T0.kind === "cell" && !!T0.M && !!T0.sel && T0.sel.b > T0.sel.a; }      // words chosen while a cell is typed
    function tbRunNow(x) { var T0 = E.typing, M = T0.M, i = T0.sel.a; while (i < T0.sel.b && M.s.charAt(i) === "\n") i++; var v = (M.cp[i] || {})[WK[x]]; return x === "case" && v === "none" ? "typed" : v; }      // their own look, where they have one
    // the words chosen while a cell is typed take a look of their own (the cell's runs): the family, the size, bold, italic, underlined,
    // struck through, the colour and the highlight; the cell stays typed, the words stay chosen
    function tbRunSet(x, v, o) {
      var T0 = E.typing, q = tbOf(T0.id), cell = q && q.rows[T0.r] ? q.rows[T0.r][T0.c] : null, M = T0.M, r = T0.sel, rk = WK[x]; if (!cell || !r || !rk) return;
      var redo1 = function () { cellPut(cell, M); retype(r.a, r.b, false); var h0 = q.h; tbSync(); if (q.h !== h0) { moveNodes([q]); rulers(); } tbLay(); if (o && o.cancel) { if (T0.wk === "=" + x && T0.wrun) { T0.line.drop(); T0.was = wordsAre(); T0.wk = ""; T0.wrun = false; } } else wordsStep(x, !!(o && o.live)); E.changed = true; keep(); paintTop(); if (E.panel) E.panel.paint(); };
      if (COLK[x]) {                                                    // a colour chosen in the Colours window: shown as it is chosen; Cancel gives the words' own back
        if (o.cancel) { if (T0.cpSnap) { M.cp = T0.cpSnap; T0.cpSnap = null; redo1(); } return; }
        if (o.live && !T0.cpSnap) T0.cpSnap = M.cp.slice(); if (!o.live) T0.cpSnap = null;
        v = v ? tokOf(v) || undefined : undefined;
      }
      else if (x === "b" || x === "i") v = v ? 1 : 0; else if (x === "u" || x === "s") v = v ? 1 : undefined;
      else if (x === "case") v = v && v !== "typed" ? v : (cell.f || {})["case"] ? "none" : undefined;
      else if (x === "pt") { v = Math.max(6, Math.min(96, +v)); if (!isFinite(v)) return; } else if (x === "font") v = v ? String(v).slice(0, 60) : undefined;
      for (var i = r.a; i < r.b && i < M.cp.length; i++) { if (M.s.charAt(i) === "\n") continue; var o2 = Object.assign({}, M.cp[i] || {}); if (v === undefined) delete o2[rk]; else o2[rk] = v; M.cp[i] = Object.keys(o2).length ? o2 : null; }
      redo1();
    }
    // the margins every table starts with, marked in the panel where they were changed, and their way back
    function tbChanged(q, k) { return (k === "cpad.x" || k === "cpad.y") && !!q.cpad; }
    function tbBack(q, k) { if (k === "cpad.x" || k === "cpad.y") tbRun({ k: "set", v: { cpad: null } }); }
    // Copy the look between cells: the look of the cell in use (its words' look, its alignment, its fill) is given to the next cell
    // pressed, in this table or another, and to every cell a drag passes over, as a format painter does. Escape lets go of it
    function tbBrush() {
      var q = tbNow(), s = tbSel(); if (!q || !s) { say("Choose a cell first: its look is what is copied."); return; }
      if (E.typing) typeEnd();
      brushSet({ id: q.id, k: "cell", f: copy(q.rows[s.r][s.c].f) || null }); say("Look copied: press a cell, or drag over cells, to give it.");
    }
    function tbLookGive(bf) {
      var ch = tbChosen(), f = {}; if (!ch) return; P.cells.rules.CELL_F.forEach(function (k) { f[k] = bf.f && bf.f[k] !== undefined ? bf.f[k] : ""; }); if (bf.f && bf.f.fw) delete f.b; else delete f.fw;
      tbRun({ k: "look", box: ch.box, f: f }, { quiet: true });
      paintPanel(); paintHead(chosen()); say("The look is given."); focusSel();
    }
    // the formula bar of the Table panel (step N15c): the address of the cell in use, and one field with its formula (from "=" on) or
    // its words; Enter keeps it, Escape leaves it as it was. Under it, one line where the cell needs words: a formula kept "from the
    // file", or what went wrong
    function tbFmNow(q) { var a = tbLead(q), c = q.rows[a[0]][a[1]]; return tbTyped(q, a[0], a[1]) ? c.t || "" : P.formula.spoken(c.fm) || c.t || ""; }
    function tbFmSet(v, nf) {
      if (E.typing) typeEnd();
      v = String(v == null ? "" : v).replace(/\r\n?/g, "\n").trim(); if (/^=/.test(v)) v = v.replace(/\n+/g, " ");      // the lines of a cell's words stay (step XH2)
      if (tbNow() && tbWhose([tbLead(tbNow())])) return false;
      var done = tbDo(function (t) {
        var a = tbLead(t), c = t.rows[a[0]][a[1]]; if ((c.fm || c.t || "") === P.formula.home(v)) return false;
        tbFmIn(t, a, v, nf);
      });
      return done;
    }
    // what is typed stands in a cell: its words, or its formula from "=" on (a formula that answers a day is written as a day)
    function tbFmIn(t, a, v, nf) {
      var c = t.rows[a[0]][a[1]];
      c.t = v.slice(0, /^=./.test(v) ? C.LIMITS.fm : C.LIMITS.cell); delete c.runs; tbFm(c); tbPer(c);
      var dated = c.fm && !c.nf && C.formula.dated(t, a[0], a[1]); if (dated) c.nf = { k: "date", p: dated === "dt" ? "dt" : "d" };
      if (c.fm && nf && !c.nf) c.nf = copy(nf);
    }
    // ---- the card that builds a formula by clicks (step FC1; the owner's A7: "avoid the user typing ... select, click"): the ONE card
    // of every table of cells (PORTAL.fcard, templates/fcard.js). The Data Factory's sheet is its first host, a table on a slide and a
    // table of one's own on a dashboard (the slide's own stage over its tile) its second, by this one description: the cell in use
    // (`tbLead`) and what is typed in it; a click in the table (`E.tbAsk`: the slide's own press on a cell answers it, `cellsStart`,
    // and the cell in use stays); what a cell shows (`tsay`) and would show; the one act that puts a formula (`tbFmSet`: one step of
    // Undo through `tbDo`); a repaint. The cells its formula names are lit as the table's tools are laid (`tbLay`). No formula is
    // read or written here: the card asks PORTAL.formula. Its place among a table's cards and its switch are the one card table's
    // (`tfc`, the core engine's row `fcard`).
    function tbFc() {
      return E.fc || (E.fc = P.fcard({ id: "ed-fc", key: "tb.fc", sec: "tfc", title: "Formula", on: "table", follows: true,
        cur: function () { var q = tbNow(); if (!q) return null; var a = tbLead(q); return q.rows[a[0]] && q.rows[a[0]][a[1]] ? { r: a[0], c: a[1], text: tbFmNow(q) } : null; },      // a row or a column just went: the cell in use is set right as the tools are laid
        ask: function (fn) { if (fn && E.tc) E.tc.rested(); if (fn && E.typing) typeEnd(); E.tbAsk = fn || null; E.tbAskBox = null; tbLay(); },
        shows: function (r, c) { var q = tbNow(), S = q ? C.tsay(q) : null; return S && S[r] && S[r][c] ? String(S[r][c].t) : null; },
        act: function (a) { tbRun(a); }, go: function (r, c) { tbHost().go(r, c); },      // what helps an answer of several cells (step FN2)
        would: function (v) { var q = tbNow(); if (!q) return null; var t = copy(q), a = tbLead(q); if (P.formula.wide(P.formula.home(v))) return P.cells.tried(tbSheet(), P.cells.trial(tbSheet(), P.formula.home(v), a[0], a[1], q.rows[a[0]][a[1]].nf)); tbFmIn(t, a, v); var x = (C.tcalc(t)[a[0]] || [])[a[1]]; return x ? { t: C.tsay(t)[a[0]][a[1]].t, e: x.v && (x.v.form || x.v.q ? x.v : x.v.e) } : null; },
        put: function (v, nf) { tbFmSet(v, nf); }, sum: tbInOne,
        // a sentence with headings (step FS1): the table read as a sheet through the one seam, and a formula down a column as one step
        say: T, sheet: tbSheet,
        fill: function (b, v, nf, hd) { var L = []; for (var y = b.r0; y <= b.r1; y++) L.push([y, b.c0]); if (tbWhose(L)) return; tbDo(function (t) { if (hd) t.rows[hd.r][b.c0].t = hd.t.slice(0, C.LIMITS.cell); var U = C.tcover(t); for (var r = b.r0; r <= b.r1; r++) if (U[r][b.c0][0] === r && U[r][b.c0][1] === b.c0) tbFmIn(t, [r, b.c0], C.formula.shift(v, r - b.r0, 0), nf); }); },
        paint: function () { tbLay(); if (E.panel) E.panel.paint(); },
        // a function chosen from the list Every function begins in the table's own formula field (the card Table), for a reader who types
        type: function (v) { var f = document.getElementById("ed-tb-fm"); if (!f) { if (E.panel) E.panel.whole(); f = document.getElementById("ed-tb-fm"); } if (!f) return; var sec = f.closest(".pn-sec"), hd = sec && sec.querySelector("[aria-expanded=false]"); if (hd) hd.click(); f.value = v; try { f.scrollIntoView({ block: "nearest" }); } catch (x) {} f.focus(); } }));
    }
    // a sum in one press (step FN1): the one set of cards does it (PORTAL.tcards `does`: where the total of the cells chosen goes is the
    // engine's one rule, PORTAL.cells.summed), put by `tbRun` as one step of Undo; what stands in its way is said
    function tbInOne(k) {
      if (E.typing) typeEnd(); var q = tbNow(); if (!q) return; var why = tbCards().why(k), r = why ? null : P.cells.summed(tbSheet(), { box: tbChosen().box }, k);
      var more = ((r && r.acts) || []).filter(function (x) { return x.k === "insert"; }).map(function (x) { return x.what; }), full = more.indexOf("row") >= 0 && q.rows.length >= C.LIMITS.rows ? TB_ROWS : more.indexOf("col") >= 0 && q.rows[0].length >= C.LIMITS.cols ? TB_COLS : "";
      if (why || full) { say(why || full); return; }
      tbCards().does(k);
    }
    function tbFmBar(ctx, paint) {
      var FM_WHY = { "#REF!": "A cell this formula points to is not there.", "#DIV/0!": "This formula divides by nought.", "#NAME?": "This formula uses a name the app does not know.", "#VALUE!": "This formula needs a figure where it finds words.", "#N/A": "This formula found nothing to answer with.", "#NUM!": "This formula's figure is too large to write.", "#CYCLE!": "This formula points back at itself.", "#ERROR!": "This formula cannot be read." };
      var ad = el("b", { class: "ed-fad", id: "ed-tb-addr", translate: "no" }), inp = el("textarea", { rows: "1", class: "pn-in pn-ta ed-fin", id: "ed-tb-fm", "aria-label": T("The formula or the words of the cell in use"), autocomplete: "off", spellcheck: "false", translate: "no", maxlength: String(C.LIMITS.fm), placeholder: T("= a formula, or words") });
      var note = el("span", { class: "ed-fnote", id: "ed-tb-fnote", role: "note" }), box = el("div", { class: "ed-fbar" }, [el("div", { class: "ed-fline" }, [ad, inp]), note]);
      var put = function () { var q = tbNow(); if (inp.readOnly) return; if (q && inp.value.trim() !== tbFmNow(q)) tbFmSet(inp.value); };
      var high = function () { requestAnimationFrame(function () { if (!inp.isConnected) return; inp.style.height = "auto"; inp.style.height = inp.scrollHeight + inp.offsetHeight - inp.clientHeight + "px"; }); };      // as high as the cell's lines, as every text of the panel (step XH2)
      inp.addEventListener("change", put); inp.addEventListener("input", high);
      inp.addEventListener("keydown", function (e) {
        e.stopPropagation();
        if (e.key === "Enter" && e.altKey) { e.preventDefault(); inp.setRangeText("\n", inp.selectionStart, inp.selectionEnd, "end"); high(); }      // a new line in the cell
        else if (e.key === "Enter") { e.preventDefault(); var q2 = tbNow(), a2 = q2 && tbLead(q2); if (q2 && !inp.readOnly && /^=/.test(inp.value) && inp.value.trim() === tbFmNow(q2)) tbRun({ k: "anew", box: { r0: a2[0], r1: a2[0], c0: a2[1], c1: a2[1] } }, { quiet: true }); put(); focusSel(); }
        else if (inp.readOnly && (e.key.length === 1 || e.key === "Backspace" || e.key === "Delete") && !e.ctrlKey && !e.metaKey) { e.preventDefault(); tbWhose([tbLead(tbNow())]); }
        else if (e.key === "Escape") { e.preventDefault(); var q = tbNow(); inp.value = q && !inp.readOnly ? tbFmNow(q) : inp.value; high(); focusSel(); }
      });
      paint(function () {
        var q = tbNow(); if (!q) return; var a = tbLead(q), c = q.rows[a[0]][a[1]], res = c.fm && !c.ff ? C.tcalc(q)[a[0]][a[1]] : null, err = (res && res.v && /^#(SPILL|CALC)!$/.test(res.v.e) && P.formula.why(res.v) + (P.formula.how ? " " + P.formula.how.mend(res.v) : "")) || (res && FM_WHY[res.t]) || "", X = P.cells, fl = X.answer(tbSheet(), a[0], a[1]), by = fl && fl.by;
        ad.textContent = C.formula.addr(a[0], a[1]);
        inp.readOnly = !!by; if (document.activeElement !== inp) { var v = by ? fl.fm : tbFmNow(q); if (inp.value !== v) inp.value = v; high(); }
        var w = c.fm && c.ff ? "This formula is not one the app works out. It shows the result the file saved, marked \"from the file\". Upload a newer file to refresh it." : (res && res.aw && P.formula.whyAway(res.aw)) || (res && res.v && res.v.why && P.formula.whyAway(res.v.why)) || err;      // (step WB1b: a sheet it reads taken out, or of another shape)
        if (by) w = X.why(tbSheet(), { k: "put", at: a, t: "0" }); else if (!w && fl && fl.box && !fl.old) w = "It fills " + C.formula.addr(fl.box.r0, fl.box.c0) + " to " + C.formula.addr(fl.box.r1, fl.box.c1) + ".";      // (step FN2)
        note.textContent = w ? T(w) : ""; note.hidden = !w; box.setAttribute("data-fm", c.fm ? (c.ff ? "file" : err ? "err" : "on") : "");
      });
      return box;
    }
    // ---- THE PANEL OF A TABLE ON A PAGE (step TE4a): the cards of every table of cells, the same on a slide, a dashboard and a data
    // source's sheet (Look, Number, Colour by value, Table style, Rows and columns, Cells: PORTAL.tcards; Tidy: PORTAL.tidy; Formula:
    // PORTAL.fcard), named for the one card table of kinds; then ONE card of what only a table on a page has, Table: its rows and columns
    // counted, the formula of the cell in use, every cell's margins and words made smaller until they fit, its outer corner, its filter
    // row and whether its filters filter the page, Make it a chart and Make a linked chart, Download, a link to a data set; then the
    // thing's own shadow, size, place and order
    function tbSecs(list) {
      var q0 = list[0], fx = fxSec(q0, ["drop"]), run = function (r) {      // a colour's row shows the words chosen while a cell is typed, where they have a colour of their own
        var x = /^tb\.w\.f\.(c|hl)$/.exec(r.key || ""), show = r.show; if (x && show) r.show = function () { var rv = cellWords() ? tbRunNow(x[1]) : null; return rv ? { hex: C.ink(rv, pal()), words: tokName(rv) } : show(); }; (r.rows || []).forEach(run); return r; };
      // each named for the one card table: a "t" and the card's own word (tlook, tnumber, tcst, tvalue, tstyle, tlines, tcells)
      var cards = tbCards().secs().map(function (s) { s = Object.assign({}, s, { id: "t" + s.id.replace(/^.*-/, "") }); s.rows.forEach(run); return s; });
      return cards.concat([Object.assign(tbTidyCard().sec(), { id: "ttidy", fold: true, open: false }), tbFc().sec(),
        // (step PV1's rule: its heading on top, tiles of an icon and a word under it where a row is a choice or an act)
        { id: "table", title: "Table", form: "top", icon: TB_IC.sheet, fold: true, summary: function () { var q = tbNow(); return q ? q.rows.length + " × " + q.rows[0].length + (q.ln ? " · " + colon(T("Linked to"), tbLinkName(q)) : "") : ""; }, rows: [
          // the formula bar (step N15c; the card's first row until step TE4b gives the table a bar of its own): the cell in use's address and its formula or its words, typed there as in the cell; a formula
          // the app does not work out says so, and what went wrong in a cell is said in words
          { ctl: "custom", key: "tb.fm", wide: true, make: tbFmBar },
          { ctl: "num", key: "tb.rows", label: "Rows", half: true, id: "ed-tb-rows", min: 1, max: C.LIMITS.rows, step: 1, dec: 0 },
          { ctl: "num", key: "tb.cols", label: "Columns", half: true, id: "ed-tb-cols", min: 1, max: C.LIMITS.cols, step: 1, dec: 0 }, tbCards().kindRow(),      // (step R-Total-1) whether the chosen column is added up or averaged
          // every cell's margins (the table's own: across, and up and down) and words made smaller until they fit their column on one line
          { ctl: "pair", keys: ["tb.cpad.x", "tb.cpad.y"], letters: ["↔", "↕"], names: [T("Left and right margin"), T("Top and bottom margin")], label: "Margins", unit: "px", min: 0, max: 96, step: 1, dec: 0, id: "ed-tb-cpad", ids: ["x", "y"], mark: true },
          { ctl: "switch", key: "tb.fit", words: "Shrink text to fit", id: "ed-tb-shrink" }, Object.assign(row("rk", q0), { ctl: "tiles", kind: "one" }), row("r", q0),
          // its filters (step N15a): the filter row put on, its filters cleared, the filter row removed; whether they filter the page it
          // stands on, a slide as a dashboard (step AF-E1): where Page filters stand, the core engine's row `filt`
          { ctl: "tiles", kind: "acts", key: "tb.fr.on", label: "Filter row", id: "ed-tb-fr", opts: [["on", "Add filters", TB_IC.filter]], act: function () { tbFlRow(true); }, when: function () { var q = tbNow(); return !!q && !q.fr; } },
          { ctl: "tiles", kind: "acts", key: "tb.fr.off", label: "Filter row", id: "ed-tb-fl", opts: [["clear", "Clear all filters", TB_IC.flclear], ["off", "Remove", TB_IC.filter]], act: function (ctx, k) { if (k === "clear") tbFlClear(); else tbFlRow(false); },
            off: function (ctx, k) { var q = tbNow(); return k === "clear" && !(q && q.fl) ? "No filter is set." : ""; }, under: function () { var q = tbNow(), S = q && q.fl ? C.tshow(q) : null; return S && S.on ? T(tbFlWords(S)) : ""; }, when: function () { var q = tbNow(); return !!q && !!q.fr; } },
          E.dt ? { ctl: "switch", key: "tb.fd", label: "The dashboard", words: "Its filters filter this dashboard", id: "ed-tb-fd", when: function () { return P.tables.has("fd") && coreOn("filt"); } }
            : { ctl: "switch", key: "tb.fd", label: "The slide", words: "Its filters filter this slide", id: "ed-tb-fd", when: function () { return P.tables.has("fd") && coreOn("filt") && ownSlide(); } },
          { ctl: "tiles", kind: "acts", key: "tb.chart", label: "Chart", id: "ed-tb-mk", opts: [["chart", "Make it a chart", IC.chart]].concat(P.tables.has("lchart") ? [["lchart", "Linked chart", TB_IC.link, "Make a linked chart"]] : []), act: function (ctx, k) { if (k === "chart") tbChart(); else tbLinked(); },
            off: function (ctx, k) { var SP = P.shell.pages; return k === "chart" && !(SP && SP.make && SP.can && SP.can()) ? "Figures of your own cannot be kept here." : ""; } },
          // the table as a file, and a live link to one of the user's data sets (step N15d)
          { ctl: "tiles", kind: "acts", key: "tb.down", label: "Download", id: "ed-tb-down", opts: [["xlsx", "Spreadsheet", TB_IC.sheet, "Download as a spreadsheet"], ["csv", "CSV", TB_IC.csv, "Download as CSV"]], act: function (ctx, k) { tbDown(k); } },
          { ctl: "button", key: "tb.ln", label: "Data set", id: "ed-tb-ln", words: function () { var q = tbNow(); return q && q.ln ? tbLinkName(q) : T("Link to a data set"); }, icon: TB_IC.link, act: function (ctx, b) { tbLinkPick(b); } },
          { ctl: "tiles", kind: "acts", key: "tb.lnx", label: "Link", id: "ed-tb-lnx", opts: [["now", "Refresh", TB_IC.refresh, "Refresh from the data set"], ["off", "Unlink", TB_IC.unlink]], act: function (ctx, k) { if (k === "now") tbRefresh(); else tbUnlink(); }, when: function () { var q = tbNow(); return !!q && !!q.ln; } }] },
        fx, sizeSec(list), arrangeSec(list)]);
    }
    // a value of the panel: a key that begins `w.` is the one set of cards' (PORTAL.tcards), `t.` Tidy's, `fc.` the formula card's; the
    // rest are the card Table's. The words chosen while a cell is typed show and take a look of their own (`tbRunSet`)
    function tbRunKey(k) { var x = k.slice(0, 4) === "w.f." ? k.slice(4) : ""; return x && x !== "fw" && x !== "ls" && WK[x] && cellWords() ? x : ""; }
    function tbGet(q, k) {
      if (k.slice(0, 3) === "fc.") return tbFc().get(k.slice(3));      // a part of the formula being built (step FC1)
      if (k.slice(0, 2) === "t.") return tbTidyCard().get(k.slice(2));
      if (k.slice(0, 2) === "w.") { var x = tbRunKey(k), rv = x ? tbRunNow(x) : null; return rv != null ? (/^[bius]$/.test(x) ? !!rv : rv) : tbCards().get(k.slice(2)); }
      if (k === "fd") { if (!E.dt) { var q0 = tbNow(); return !!(q0 && q0.fd); } var A0 = dAbout(); return !!(A0 && A0.fd); }      // a dashboard tile's table: its filters filter the dashboard (step N15e), typed in place (plan step U3b)
      if (k === "rows") return q.rows.length; if (k === "cols") return q.rows[0].length;
      if (k === "fit") return q.fit === "shrink";
      if (k === "cpad.x") return Math.round((q.cpad || C.TPAD)[3] * 96); if (k === "cpad.y") return Math.round((q.cpad || C.TPAD)[0] * 96);      // the table's margins, shown in pixels, kept in inches
      return undefined;
    }
    function tbSet(q, k, v, o) {
      o = o || {};
      if (k.slice(0, 3) === "fc.") { tbFc().set(k.slice(3), v, o); return; }
      if (k.slice(0, 2) === "t.") { tbTidyCard().set(k.slice(2), v, o); return; }
      if (k.slice(0, 2) === "w.") { var x = tbRunKey(k); if (x) tbRunSet(x, v, o); else tbCards().set(k.slice(2), v, o); return; }
      if (k === "fd") { if (E.dt) { try { O_DASH.api.field("fd", !!v); } catch (e) {} dFresh(); say(v ? "Its filters filter this dashboard: a column named as one of its groupings sets that filter." : "Its filters filter this table alone."); }
        else if (tbRun({ k: "set", v: { fd: v ? 1 : 0 } })) say(v ? "Its filters filter this slide: a column named as one of its charts' groupings sets that filter." : "Its filters filter this table alone.");      // a slide's table (step AF-E1): kept with the table, one step of Undo
        return; }
      if (k === "fit") { tbRun({ k: "set", v: { fit: v ? "shrink" : null } }); return; }
      if (k === "cpad.x" || k === "cpad.y") {                           // every cell's margins: left and right, top and bottom (the table's own; left out while they are the margins every table starts with)
        var px1 = +v; if (!isFinite(px1)) return; var cp = (q.cpad || C.TPAD).slice(), in1 = r2(Math.max(0, Math.min(96, px1)) / 96);
        if (k === "cpad.x") cp[1] = cp[3] = in1; else cp[0] = cp[2] = in1;
        tbRun({ k: "set", v: { cpad: cp.every(function (y, i) { return Math.abs(y - C.TPAD[i]) < 0.006; }) ? null : cp } }, { burst: k, live: !!o.live, quiet: true });
        if (o.live && E.panel) E.panel.paint(); return;
      }
      if (k === "rows" || k === "cols") {                               // the counts add and take rows and columns at its foot and its right
        if (o.live) return;                                             // a count is taken once it is typed whole (a row taken out goes with its words)
        v = Math.round(+v); if (!isFinite(v)) return; var what = k === "rows" ? "row" : "col", n = what === "row" ? q.rows.length : q.rows[0].length; v = Math.max(1, Math.min(what === "row" ? C.LIMITS.rows : C.LIMITS.cols, v));
        if (v > n) tbRun({ k: "insert", what: what, at: n, n: v - n }); else if (v < n) tbRun({ k: "delete", what: what, from: v, to: n - 1 });
      }
    }

