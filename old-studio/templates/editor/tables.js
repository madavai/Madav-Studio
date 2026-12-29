    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: bindCell, cellPut, fbPut, onClip, tbAt, tbAutos, tbBlank, tbBox, tbClip, tbClipIn, tbCols, tbDo, tbDrag, tbDrop, tbEdit, tbFit, tbGeo,
      tbHome, tbHover, tbKey, tbLay, tbMenu, tbNow, tbOf, tbOwner, tbPer, tbPick, tbRoles, tbRow0, tbRowsH, tbSaid, tbSel, tbSized, tbSort, tbSync,
      tbTable, tbTidy, tbTyped, tbWhole, tbWhose
    uses head.js: C, chosen, copy, coreOn, cv, E, edit, el, IC, icon, keep, lockNow, look, objOf, P, pushUndo, PX, r2, redo, refresh, sameAs, snap, T,
      TB_COLS, TB_IC, TB_MERGED, TB_ROWS, undo
    uses screen.js: say, unsay
    uses insert.js: trail
    uses drawing.js: drawOver, in2, rulers, tbLinked, un
    uses gestures.js: focusSel, inch, least, moveNodes, redrawOne, tipAt
    uses typing.js: bindType, caretAt, cropEnd, flat, lenOf, nodeOf, pointIn, rebase, retype, selNow, selRead, selSet, sortKeys, splice, typeEnd,
      upTo, wordsFrom, wordsStep
    uses tabletools.js: tbBrush, tbCards, tbChosen, tbFindOpen, tbFlClear, tbFlLay, tbFlOpen, tbFlRow, tbGet, tbGroupFlip, tbHost, tbInOne,
      tbLinkTold, tbLinkWords, tbListOpen, tbRun, tbSet, tbSheet, tbTick, tbToolsLay, tbUnhide
    uses steps.js: menuOpen, menuShut
    uses ends.js: ownObjs
    uses panel.js: paintHead, paintPanel
    uses dashtable.js: tbHere
    uses pastein.js: barHas, clipRead, sheetPaste
    */
    // ---- a table on a slide (plan step S13a; the owner's observation 12): made by the Table chip (a drag gives rows by columns, a click
    // three by three with a header row), then typed, chosen, pasted, sized, merged and rearranged as in a spreadsheet program and a presentation program. What is
    // chosen in it is a box of whole cells (`E.tb`: the cell in use, `r` and `c`, and the cell across, `r2` and `c2`; a merged cell counts
    // whole). A click on a cell of the table chosen puts the caret there; typing over a cell chosen replaces its words; F2 types at their
    // end; Tab, Shift+Tab, Enter and the arrows move between cells (Tab past the last cell adds a row); Escape steps out, from the words
    // to the cell, from the cell to the table. Cells are copied out and pasted in as text with tabs (the browser's own copy, cut and
    // paste). Its tools stand on the screen's layer round it: a grip over each column and beside each row (a drag moves it, a click
    // chooses it whole), the lines between them (a drag sets a width or a height, a double click fits a column to its widest words), a
    // grip at its corner (a drag moves the table, a click chooses every cell) and two round + (a column, a row). **The cross that
    // deletes is set apart from the grips** (plan step S13b, the owner's observation 30e): one cross, only once a row or a column is
    // chosen whole by its grip (`E.tb.whole`), a clear gap beyond the grips at their far end; Delete on rows or columns chosen so deletes them too (cells
    // chosen any other way are emptied), and what was deleted is said with its way back ("Row deleted · Undo"). Every change is one
    // step of Undo, a typing session one; a table is as high as its rows (its height follows them, as a text box follows its words).
    // Nothing is kept but values: rows of cells, `cs` and `rs` on a merged cell, `cw` and `rh` in inches, and since step S13b the look:
    // `st` and the switches on the table, `f` and `bd` on a cell (PORTAL.canvas: table, tlook; the block "a table's look" below)
    function tbOf(id) { var q = objOf(id); return q && q.k === "table" && !q.hide && Array.isArray(q.rows) && q.rows.length && q.rows[0].length ? q : null; }
    function tbNow() { return E.mode === "slide" && E.sel.length === 1 ? tbOf(E.sel[0]) : null; }      // the one table chosen
    function tbSel() { var q = tbNow(); return q && E.tb && E.tb.id === q.id ? E.tb : null; }           // and the cells chosen in it
    function tbSaid(r, c) { return r + " " + T(r === 1 ? "row" : "rows") + " × " + c + " " + T(c === 1 ? "column" : "columns"); }
    // a table placed by its chip pressed again stands in the slide's place for content, under what stands there, by the rule of a tile
    // put on a slide (PORTAL.canvas.room); never beside the place for content or against the subtitle, as the first free place of the
    // whole slide would have it
    function tbHome(w) { var a = C.room(ownObjs(), E.W.doc).area; return { x: a.x, y: a.y, w: r2(Math.min(w, a.w)) }; }
    function tbRow0() { return look().sizes.body * 1.42 / 72 + 0.1; }      // about how high a row of one line is, in inches (its words' line and the cell's padding)
    function tbTable(q) { var n = nodeOf(q.id); return n ? n.querySelector("table") : null; }
    function tbTd(q, r, c) { var t = tbTable(q); return t ? t.querySelector('[data-rc="' + r + "," + c + '"]') : null; }
    function tbBlank(n) { var r = []; while (r.length < n) r.push({ t: "" }); return r; }
    function tbAutos(q) { var cw = q.cw || []; return q.rows[0].map(function (c, j) { return !(cw[j] > 0); }); }      // the columns that share what the others leave
    function tbRh(q) { var rh = (q.rh || []).slice(0, q.rows.length); while (rh.length < q.rows.length) rh.push(0); return rh; }
    // where its columns and rows stand, in inches from its own corner: the columns as the canvas draws them, the rows as the browser laid them out
    // (`ys`: where each row begins, and the table's foot last; `yb`: where each row ends. A group's row of subtotals (step N15d) stands
    // between two rows and is none of the table's: a row's box is its own, from `ys` to `yb`)
    function tbGeo(q) {
      var tb = tbTable(q), W = C.tcols(q), xs = [0], ys = [0], yb = [], n = q.rows.length;
      W.forEach(function (w) { xs.push(xs[xs.length - 1] + w); });
      var R = tb ? tb.getBoundingClientRect() : null, own = tb ? Array.prototype.filter.call(tb.rows, function (tr) { return !tr.hasAttribute("data-sub"); }) : [];
      if (R && R.width > 0 && own.length === n) {
        var k = q.w / R.width, end = 0; ys = [];
        own.forEach(function (tr) { var r = tr.getBoundingClientRect(), top = tr.hidden || !(r.height > 0) ? end : Math.max(end, (r.top - R.top) * k), bot = tr.hidden || !(r.height > 0) ? top : Math.max(top, (r.bottom - R.top) * k); ys.push(top); yb.push(bot); end = bot; });
        ys.push(Math.max(end, (R.bottom - R.top) * k));
      }
      else { for (var i = 1; i <= n; i++) { ys.push(i * q.h / n); yb.push(i * q.h / n); } }
      return { xs: xs, ys: ys, yb: yb, W: W };
    }
    function tbRowsH(q) { var g = tbGeo(q), out = []; for (var i = 0; i < q.rows.length; i++) out.push(g.yb[i] - g.ys[i]); return out; }
    // the row and the column at a point of the slide (inches)
    function tbAt(q, g, x, y) {
      var c = 0, r = 0, lx = x - q.x, ly = y - q.y;
      while (c < g.xs.length - 2 && lx >= g.xs[c + 1]) c++;
      while (r < g.ys.length - 2 && ly >= g.ys[r + 1]) r++;
      return [r, c];
    }
    // the cells chosen as a box of whole cells: [first row, first column, last row, last column] (a merged cell it touches is taken whole)
    function tbBox(q, s) {
      var n = q.rows.length, m = q.rows[0].length, lim = function (v, hi) { return Math.max(0, Math.min(hi, v | 0)); };
      var r0 = lim(Math.min(s.r, s.r2), n - 1), r1 = lim(Math.max(s.r, s.r2), n - 1), c0 = lim(Math.min(s.c, s.c2), m - 1), c1 = lim(Math.max(s.c, s.c2), m - 1), cov = C.tcover(q), more = true;
      while (more) {
        more = false;
        for (var i = r0; i <= r1; i++) for (var j = c0; j <= c1; j++) {
          var a = cov[i][j], cell = q.rows[a[0]][a[1]], ar = a[0] + (cell.rs || 1) - 1, ac = a[1] + (cell.cs || 1) - 1;
          if (a[0] < r0) { r0 = a[0]; more = true; } if (a[1] < c0) { c0 = a[1]; more = true; } if (ar > r1) { r1 = ar; more = true; } if (ac > c1) { c1 = ac; more = true; }
        }
      }
      return [r0, c0, r1, c1];
    }
    // the cells of a box that show (a cell under a merged one is not one)
    function tbCells(q, b) { var cov = C.tcover(q), out = []; for (var i = b[0]; i <= b[2]; i++) for (var j = b[1]; j <= b[3]; j++) if (cov[i][j][0] === i && cov[i][j][1] === j) out.push([i, j]); return out; }
    // a cell is chosen (with the cell across, a box of cells); its tools and its panel follow
    function tbPick(q, r, c, r2, c2, whole) {
      var n = q.rows.length, m = q.rows[0].length, a = C.tcover(q)[Math.max(0, Math.min(n - 1, r))][Math.max(0, Math.min(m - 1, c))];
      E.tb = { id: q.id, r: a[0], c: a[1], r2: r2 == null ? a[0] : Math.max(0, Math.min(n - 1, r2)), c2: c2 == null ? a[1] : Math.max(0, Math.min(m - 1, c2)) };
      if (whole) E.tb.whole = whole;                                    // chosen by its grip: a row ("r") or a column ("c") as such
      tbLay(); if (E.panel) E.panel.paint(); paintHead(chosen());
    }
    // the rows or the columns chosen whole, by their grip ("r" | "c"; "" otherwise): what the cross and the Delete key take out. Cells
    // chosen any other way are cells, also where they cover a row (a table of one column would lose a row to every Delete)
    function tbWhole(q, s) {
      if (!q || !s || !s.whole) return ""; var b = tbBox(q, s), n = q.rows.length, m = q.rows[0].length;
      if (s.whole === "r") return b[1] === 0 && b[3] === m - 1 && b[2] - b[0] + 1 < n ? "r" : "";
      return b[0] === 0 && b[2] === n - 1 && b[3] - b[1] + 1 < m ? "c" : "";
    }
    // a table is as high as its rows: its height follows them as it is drawn (never a step of Undo of its own, never kept by itself)
    function tbSync(only) {                                           // `only`: that table alone (a cell typed, plan step OL-2p)
      if (E.mode !== "slide" || !E.draw) return; var grew = false;
      (cv().objs || []).forEach(function (q) {
        if (q.k !== "table" || q.hide || (only && q.id !== only)) return; var n = nodeOf(q.id), tb = n && n.querySelector("table"); if (!tb) return;
        var R = tb.getBoundingClientRect(); if (!(R.width > 0)) return;
        var h = Math.max(least(q)[1], Math.round(R.height * q.w / R.width * 100) / 100); if (Math.abs(h - q.h) < 0.006) return;
        q.h = h; n.style.height = h * PX + "px"; (E.drawn || []).forEach(function (x) { if (x.id === q.id) x.h = h; }); grew = true;
        var mm = E.draw.querySelector('[data-cv-memo="' + q.id + '"]'); if (mm) mm.style.top = (q.y + q.h) * PX + "px";
      });
      if (grew) trail();                                              // a line joined to a table follows its foot as its rows grow (step S6c)
    }
    // the tools of the one table chosen, on the screen's layer: the cells chosen (a box of cells lit, the cell in use clear in it, as in
    // spreadsheet), a grip over each column and beside each row with its cross, the lines between them, the grip at its corner, the two +
    // where the find bar stands (step WO1, F561): over the table, else under it, and always whole in the room beside the panel (over its sheet on a
    // phone), wherever the table stands. `grown`: its arrow was pressed; it stays where it is unless that would take it out of the room
    function fbPut(grown) {
      if (!E.fb || E.fb.el.hidden || !E.fbAt) return; var b = E.fb.el, s = b.style, at = E.fbAt, w = E.layer.clientWidth - (E.cover || 0), h = E.layer.clientHeight - (E.sheet || 0);
      s.maxWidth = w - 24 + "px"; var t = grown ? b.offsetTop : at[1] - b.offsetHeight < 96 ? at[2] : at[1] - b.offsetHeight;
      s.left = Math.max(12, Math.min(w - b.offsetWidth - 12, at[0])) + "px"; s.top = Math.max(60, Math.min(h - b.offsetHeight - 12, t)) + "px";
    }
    function tbLay() {
      var O = E.over; if (!O) return;
      var lit = E.fc && coreOn("fcard") ? E.fc.refs() : null;          // asked first: the card may read the cell in use afresh, which lays the tools itself (step FC1)
      // the find bar is that table's: it is shut for another, and told first too of a table changed and of another cell chosen. Either may
      // mark other cells, which lays the tools itself (done later, that laying would leave a second layer of tools beside this one)
      var fq = E.fb ? tbNow() : null;
      if (E.fb && (!fq || E.fbOf !== fq.id)) { E.fbOf = fq ? fq.id : ""; E.tbMk = E.tbMkIn = null; E.fb.shut(); }
      else if (fq && !E.fb.el.hidden) { var fs = tbSheet(), fc = E.tb && E.tb.id === fq.id ? E.tb.r + "," + E.tb.c : ""; if (E.fbS !== fs) { E.fbS = fs; E.fb.changed(); } if (E.fbC !== fc) { E.fbC = fc; E.fb.moved(); } }
      var old = O.querySelector(".ed-tb"), was = old && !E.tbOn ? old.querySelector(".ed-tcur") : null, from = was ? { rc: was.getAttribute("data-rc"), id: old.getAttribute("data-id"), l: was.style.left, t: was.style.top, w: was.style.width, h: was.style.height } : null;
      if (old) old.remove();
      var q = tbNow(); E.tbG = null;
      if (E.tb && (!q || E.tb.id !== q.id)) E.tb = null;
      if (!q && E.tbAsk) { E.tbAsk = null; E.tbAskBox = null; }      // no table is chosen any more: no part of the card that builds a formula waits for a click (step FC1)
      if (!q && E.tc) E.tc.rested();      // nor a look in hand of the cards' (the find bar, which is that table's, was shut above)
      E.layer.classList.toggle("ed-asking", !!(q && E.tbAsk));
      if (!q || E.tool || E.crop || E.brush || lockNow()) return;
      var n = q.rows.length, m = q.rows[0].length, g = E.tbG = tbGeo(q), z = E.ppi, s = E.tb, X = g.xs, Y = g.ys, YB = g.yb, typing = !!(E.typing && E.typing.kind === "cell" && E.typing.id === q.id), i, j;
      if (s) { var a0 = C.tcover(q)[Math.max(0, Math.min(n - 1, s.r))][Math.max(0, Math.min(m - 1, s.c))]; s.r = a0[0]; s.c = a0[1]; s.r2 = Math.max(0, Math.min(n - 1, s.r2)); s.c2 = Math.max(0, Math.min(m - 1, s.c2)); }
      // the cell under the pointer is one of this table as it stands, as the cells chosen are: where a row or a column went since the
      // pointer last moved (the cells' menu, which the pointer is over by then; Undo by the keys), or another table was chosen by the
      // keys, it is no cell any more and nothing is shown for it until the pointer moves again (the heading's sort button reads it)
      if (E.tbHot && (E.tbHotOf !== q.id || E.tbHot[0] >= n || E.tbHot[1] >= m)) E.tbHot = null;
      var box = el("div", { class: "ed-tb", "data-id": q.id });
      var put = function (nd, x, y, w, h) { var st = nd.style; if (x != null) st.left = x * z + "px"; if (y != null) st.top = y * z + "px"; if (w != null) st.width = w * z + "px"; if (h != null) st.height = h * z + "px"; box.appendChild(nd); return nd; };
      box.style.cssText = "left:" + q.x * z + "px;top:" + q.y * z + "px;width:" + q.w * z + "px;height:" + Y[n] * z + "px";
      var cur = s ? tbBox(q, { r: s.r, c: s.c, r2: s.r, c2: s.c }) : null, b = s ? tbBox(q, s) : null;
      if (s) {
        if (b[0] !== cur[0] || b[1] !== cur[1] || b[2] !== cur[2] || b[3] !== cur[3]) {
          var rw = (X[b[3] + 1] - X[b[1]]) * z, rh = (YB[b[2]] - Y[b[0]]) * z, ax = (X[cur[1]] - X[b[1]]) * z, ay = (Y[cur[0]] - Y[b[0]]) * z, aw = (X[cur[3] + 1] - X[cur[1]]) * z, ah = (YB[cur[2]] - Y[cur[0]]) * z;
          var rg = put(el("i", { class: "ed-trng", id: "ed-trng", "data-box": b.join(","), "aria-hidden": "true" }), X[b[1]], Y[b[0]], X[b[3] + 1] - X[b[1]], YB[b[2]] - Y[b[0]]);
          rg.style.clipPath = "polygon(evenodd,0 0," + rw + "px 0," + rw + "px " + rh + "px,0 " + rh + "px,0 0," + ax + "px " + ay + "px," + (ax + aw) + "px " + ay + "px," + (ax + aw) + "px " + (ay + ah) + "px," + ax + "px " + (ay + ah) + "px," + ax + "px " + ay + "px)";
          put(el("i", { class: "ed-trim", "aria-hidden": "true" }), X[b[1]], Y[b[0]], X[b[3] + 1] - X[b[1]], YB[b[2]] - Y[b[0]]);
        }
        put(el("i", { class: "ed-tcur" + (typing ? " ty" : ""), id: "ed-tcur", "data-rc": s.r + "," + s.c, "aria-hidden": "true" }), X[cur[1]], Y[cur[0]], X[cur[3] + 1] - X[cur[1]], YB[cur[2]] - Y[cur[0]]);
      }
      var spl = s && !typing && P.cells.spill(tbSheet(), s.r, s.c); if (spl) put(el("i", { class: "ed-tfl", id: "ed-tfl", "data-box": [spl.r0, spl.c0, spl.r1, spl.c1].join(), "aria-hidden": "true" }), X[spl.c0], Y[spl.r0], X[spl.c1 + 1] - X[spl.c0], YB[spl.r1] - Y[spl.r0]);      // (step FN2) the cells one answer fills
      // the cells the formula being built names, each in its colour (step FC1: PORTAL.formula.refs through the card, as the Data
      // Factory's sheet lights them), and the cells a press or a drag is naming for a part that waits, dashed
      var ak = E.tbAsk ? E.tbAskBox : null, inT = function (r, c) { return r >= 0 && c >= 0 && r < n && c < m; };
      (lit || []).forEach(function (x) { var k = x.box; if (!k || !inT(k.r0, k.c0) || !inT(k.r1, k.c1)) return; var lb = tbBox(q, { r: k.r0, c: k.c0, r2: k.r1, c2: k.c1 }); put(el("i", { class: "ed-tlit r" + x.n, "data-box": lb.join(","), "aria-hidden": "true" }), X[lb[1]], Y[lb[0]], X[lb[3] + 1] - X[lb[1]], YB[lb[2]] - Y[lb[0]]); });
      if (ak) { var kb = tbBox(q, { r: ak[0], c: ak[1], r2: ak[2], c2: ak[3] }); put(el("i", { class: "ed-task", id: "ed-task", "data-box": kb.join(","), "aria-hidden": "true" }), X[kb[1]], Y[kb[0]], X[kb[3] + 1] - X[kb[1]], YB[kb[2]] - Y[kb[0]]); }
      // what the find bar found (step TE2f), a mark a cell (a merged cell one over all of it), and the cells it looks in; the bar stands over the table's place
      if (E.tbMk) E.tbMk({ r0: 0, r1: n - 1, c0: 0, c1: m - 1 }).forEach(function (p) { if (!inT(p[0], p[1])) return; var fb = tbBox(q, { r: p[0], c: p[1], r2: p[0], c2: p[1] }); put(el("i", { class: "ed-tfnd gd-found", "data-rc": fb[0] + "," + fb[1], "aria-hidden": "true" }), X[fb[1]], Y[fb[0]], X[fb[3] + 1] - X[fb[1]], YB[fb[2]] - Y[fb[0]]); });
      (E.tbMkIn || []).forEach(function (k) { if (inT(k.r0, k.c0) && inT(k.r1, k.c1)) put(el("i", { class: "ed-tfnd gd-fin", "aria-hidden": "true" }), X[k.c0], Y[k.r0], X[k.c1 + 1] - X[k.c0], YB[k.r1] - Y[k.r0]); });
      if (E.fb && !E.fb.el.hidden) {
        var FR = O.getBoundingClientRect(), LR = E.layer.getBoundingClientRect(), ft = FR.top - LR.top + q.y * z;
        E.fbAt = [FR.left - LR.left + q.x * z, ft - 28, ft + Y[n] * z + 28]; fbPut();
      }
      var mv = E.tbMv && E.tbMv.id === q.id && !E.tbMv.same ? E.tbMv : null, on = E.tbOn || {}, hot = E.tbHot || [-1, -1];
      if (mv && mv.tt === "rg") { put(el("i", { class: "ed-tmr", "aria-hidden": "true" }), 0, Y[mv.i], q.w, YB[mv.i] - Y[mv.i]); put(el("i", { class: "ed-tin r" + (mv.ok ? "" : " no"), "aria-hidden": "true" }), 0, Y[mv.k], q.w, null); }
      if (mv && mv.tt === "cg") { put(el("i", { class: "ed-tmr", "aria-hidden": "true" }), X[mv.i], 0, g.W[mv.i], Y[n]); put(el("i", { class: "ed-tin c" + (mv.ok ? "" : " no"), "aria-hidden": "true" }), X[mv.k], 0, null, Y[n]); }
      var whole = tbWhole(q, s);                                          // the rows or the columns chosen whole, by their grip
      for (j = 0; j < m; j++) put(el("i", { class: "ed-tg c" + (hot[1] === j ? " hot" : "") + (cur && j >= cur[1] && j <= cur[3] ? " cur" : "") + (whole === "c" && j >= b[1] && j <= b[3] ? " sel" : ""), "data-tt": "cg", "data-i": j, title: T("Drag to move this column; a click chooses it") }), X[j], null, g.W[j], null);
      for (i = 0; i < n; i++) put(el("i", { class: "ed-tg r" + (hot[0] === i ? " hot" : "") + (cur && i >= cur[0] && i <= cur[2] ? " cur" : "") + (whole === "r" && i >= b[0] && i <= b[2] ? " sel" : ""), "data-tt": "rg", "data-i": i, title: T("Drag to move this row; a click chooses it") }), null, Y[i], null, YB[i] - Y[i]);
      // the cross that deletes a row or a column stands apart from its grip (the owner's observation 30e): it shows only once the row or
      // the column is chosen by its grip, never under the pointer alone, a clear gap beyond the grips and at the far end of what is
      // chosen (a row's foot, a column's right end: half a grip away from where the grip is pressed), never touching a grip
      var xk = whole && !typing ? whole + b.join() : "";
      if (xk) {
        var many = whole === "r" ? b[2] > b[0] : b[3] > b[1], xw = whole === "r" ? (many ? "Delete rows" : "Delete row") : many ? "Delete columns" : "Delete column";
        var xb = el("b", { class: "ed-tx " + whole + (xk !== E.tbXk ? " in" : ""), id: "ed-tx", "data-tt": whole === "r" ? "xr" : "xc", "data-i": whole === "r" ? b[0] : b[1], role: "button", title: T(xw), "aria-label": T(xw) }, [icon(IC.x)]);
        if (whole === "r") put(xb, null, YB[b[2]], null, null); else put(xb, X[b[3] + 1], null, null, null);
      }
      E.tbXk = xk;
      // the lines between its columns and under its rows: only where two cells meet (a merged cell has no line through it), each
      // stretch of a line its own strip
      var cov = C.tcover(q), same = function (a, b2) { return a[0] === b2[0] && a[1] === b2[1]; };
      var runs = function (count, through) { var out = [], a = -1; for (var k = 0; k <= count; k++) { if (k < count && !through(k)) { if (a < 0) a = k; } else if (a >= 0) { out.push([a, k - 1]); a = -1; } } return out; };
      // what sizes a table never covers its cells (step TP1): it reaches at most a third into the smaller of the cells shown beside it,
      // 4.5 px at most; by touch, where that cell is under 27 px (three strips), a strip stands away
      var H = Y.slice(0, n).map(function (y, k) { return YB[k] - y; }), third = function (a, k) {
        var l = k - 1, r = k; while (l > 0 && !(a[l] > 0)) l--; while (r < a.length && !(a[r] > 0)) r++;
        return Math.min(a[l] > 0 ? a[l] : 1 / 0, r < a.length ? a[r] : 1 / 0) * z / 3;
      }, bare = matchMedia("(hover:none)").matches;
      var line = function (a, k, tt, nd, x, y, w, h) { var d = third(a, k), held = on.tt === tt && on.i === k - 1; if (bare && d < 9 && !held) return; if (d < 4.5) nd.style.setProperty("--hs", 2 * d + "px"); put(nd, x, y, w, h); };
      for (j = 1; j <= m; j++) (function (j) {
        runs(n, function (r) { return j < m && same(cov[r][j - 1], cov[r][j]); }).forEach(function (g2) {
          line(g.W, j, "cb", el("i", { class: "ed-tl c" + (on.tt === "cb" && on.i === j - 1 ? " on" : ""), "data-tt": "cb", "data-i": j - 1, title: T("Drag to set the width; a double click fits it to its words") }), X[j], Y[g2[0]], null, YB[g2[1]] - Y[g2[0]]);
        });
      })(j);
      for (i = 1; i <= n; i++) (function (i) {
        runs(m, function (c) { return i < n && same(cov[i - 1][c], cov[i][c]); }).forEach(function (g2) {
          line(H, i, "rb", el("i", { class: "ed-tl r" + (on.tt === "rb" && on.i === i - 1 ? " on" : ""), "data-tt": "rb", "data-i": i - 1, title: T("Drag to set the height; a double click lets its words set it") }), X[g2[0]], YB[i - 1], X[g2[1] + 1] - X[g2[0]], null);
        });
      })(i);
      // the fill handle (step S13c; the owner's observation 30c, "as a spreadsheet's"): a small square at the lower right corner of the cells
      // chosen; dragged down, up or across it fills the cells it passes (tbFillDo), a double click fills down. While it is dragged the
      // cells it would fill are outlined
      if (s && !typing) {
        var fl = E.tbFill && E.tbFill.id === q.id ? tbFillBox(q, b, E.tbFill) : null;
        if (fl) put(el("i", { class: "ed-tfill", id: "ed-tfill", "data-box": fl.join(","), "aria-hidden": "true" }), X[fl[1]], Y[fl[0]], X[fl[3] + 1] - X[fl[1]], YB[fl[2]] - Y[fl[0]]);
        put(el("i", { class: "ed-tfh", id: "ed-tfh", "data-tt": "fh", "data-i": 0, title: T("Drag to fill the cells it passes; a double click fills down") }), X[b[3] + 1], YB[b[2]], null, null).style.setProperty("--hw", 2 * third(g.W, b[3] + 1) + "px");
      }
      // where the fill handle stands on one of the table's own eight handles (the corner of its last cell, the middle of a side), the
      // fill handle is the one that shows and takes the press: the cells chosen are nearer the hand than the table round them
      var fr0 = O.querySelector('.ed-o[data-id="' + q.id + '"]');
      if (fr0) Array.prototype.forEach.call(fr0.querySelectorAll(".ed-h"), function (hd) {
        var hk = hd.getAttribute("data-h") || "", hx = /w/.test(hk) ? 0 : /e/.test(hk) ? fr0.offsetWidth : fr0.offsetWidth / 2, hy = /n/.test(hk) ? 0 : /s/.test(hk) ? fr0.offsetHeight : fr0.offsetHeight / 2;
        var out = function (a, k) { return Math.max(0, 4.5 - third(a, k)); };      // a handle on a small cell stands further out
        hd.style.translate = (/w/.test(hk) ? -out(g.W, 0) : /e/.test(hk) ? out(g.W, m) : 0) + "px " + (/n/.test(hk) ? -out(H, 0) : /s/.test(hk) ? out(H, n) : 0) + "px";
        hd.hidden = !!s && !typing && Math.abs(hx - X[b[3] + 1] * z) < 12 && Math.abs(hy - YB[b[2]] * z) < 12;
      });
      // a formula kept "from the file" (step N15c): a small mark in the corner of its cell (the formula bar says it in words)
      var shownR = C.tshow(q).rows;
      q.rows.forEach(function (row, ri) { if (!shownR[ri]) return; row.forEach(function (c, ci) { if (c.fm && c.ff && cov[ri][ci][0] === ri && cov[ri][ci][1] === ci) put(el("i", { class: "ed-tff", "data-rc": ri + "," + ci, "aria-hidden": "true" }), X[ci + (c.cs || 1)], Y[ri], null, null); }); });
      box.appendChild(el("i", { class: "ed-tmv", id: "ed-tmv", "data-tt": "mv", title: T("Drag to move the table; a click chooses every cell") }, [icon(TB_IC.move)]));
      var pc = put(el("button", { type: "button", class: "ed-tadd c", id: "ed-tadd-col", "data-tt": "addc", tabindex: "-1", title: T("Add a column"), "aria-label": T("Add a column") }, [icon(IC.plus)]), null, (Y[0] + YB[0]) / 2, null, null);
      var pr = put(el("button", { type: "button", class: "ed-tadd r", id: "ed-tadd-row", "data-tt": "addr", tabindex: "-1", title: T("Add a row"), "aria-label": T("Add a row") }, [icon(IC.plus)]), (X[0] + X[1]) / 2, null, null, null);
      // a press on a tool is the slide's own gesture (tbDrop); by the keyboard a + is pressed as a button is
      pc.addEventListener("click", function (ev) { if (ev.detail === 0) { var t1 = tbNow(); if (t1) tbAddCol(t1.rows[0].length); focusSel(); } }); pr.addEventListener("click", function (ev) { if (ev.detail === 0) { var t2 = tbNow(); if (t2) tbAddRow(t2.rows.length); focusSel(); } });
      O.appendChild(box);
      tbFlLay(box, q, typing);                                        // the filter buttons of its headings (step N15a), over the ones the slide draws
      tbToolsLay(box, q, g, typing);                                  // its groups' buttons, its ticks, its list, its hidden rows and columns, its frozen lines (step N15d)
      tbSortLay(box, q, g, typing);                                   // once the tools stand in the page: the sort button is measured against the pointer, under which it never comes up
      // the cell in use glides from where it stood to where it now stands (the stylesheet moves it; never with reduced motion)
      var now = s ? box.querySelector(".ed-tcur") : null;
      if (now && from && from.id === q.id && from.rc !== now.getAttribute("data-rc") && !typing) {
        var to = { l: now.style.left, t: now.style.top, w: now.style.width, h: now.style.height }, st = now.style;
        st.transition = "none"; st.left = from.l; st.top = from.t; st.width = from.w; st.height = from.h; void now.offsetWidth;
        st.transition = ""; st.left = to.l; st.top = to.t; st.width = to.w; st.height = to.h;
      }
    }
    // the grips of the row and the column under the pointer are lit (their cross shows only once the row or the column is chosen)
    function tbHover(e) {
      var q = tbNow(), g = E.tbG, hot = null;
      if (q && g && !E.typing) { var at = inch(e); if (at.x >= q.x && at.x <= q.x + q.w && at.y >= q.y && at.y <= q.y + g.ys[q.rows.length]) hot = tbAt(q, g, at.x, at.y); }
      E.tbPt = { x: e.clientX, y: e.clientY };
      var was = E.tbHot, bx = E.over.querySelector(".ed-tb");
      if ((!was && !hot) || (was && hot && was[0] === hot[0] && was[1] === hot[1])) {
        if (hot && bx && q && g && !E.tbSb) tbSortLay(bx, q, g, false);      // the heading's sort button waits until the pointer is off its place (it never comes up under the pointer)
        return;
      }
      E.tbHot = hot; E.tbHotOf = hot ? q.id : "";                       // the cell under the pointer, and the table it is a cell of
      Array.prototype.forEach.call(E.over.querySelectorAll(".ed-tg"), function (nd) { var i = +nd.getAttribute("data-i"); nd.classList.toggle("hot", !!hot && (nd.classList.contains("c") ? hot[1] === i : hot[0] === i)); });
      if (bx && q && g && (!was || !hot || was[1] !== hot[1])) tbSortLay(bx, q, g, false);
    }

    // ---- a table changed: one step of Undo each; what it holds is brought to the model's own rule afterwards (merged cells whole, widths
    // and heights as many as it has columns and rows), and a column stands right once every cell in it that holds words holds a figure
    function tbDo(fn) {
      if (E.typing) typeEnd();
      var q = tbNow(); if (!q) return false; var lw = q.ln ? tbLinkWords(q) : null;
      // a formula's references follow their cells through whatever the step put in, took out or moved (step N15c: the canvas's one rule)
      var done = edit(function () { var was = C.formula.snap(q); if (fn(q) === false) return; C.formula.follow(q, was, false); C.tkeep(q, was); tbTidy(q); E.changed = true; });      // and its rows hidden, its groups and its lists follow them (step N15d)
      if (done && E.sayDo) unsay();                                   // what was said of the step before, with its way back, is no longer the last step
      if (done && lw && tbNow()) tbLinkTold(tbNow(), lw);
      return done;
    }
    function tbTidy(q) {
      var t = C.table(q); q.rows = t.rows;
      ["cw", "rh", "cv", "fr", "fl", "fzr", "fzc", "hr", "hc", "gb", "dv", "kd", "ln", "pc"].forEach(function (k) { if (t[k]) q[k] = t[k]; else delete q[k]; });
      tbRoles(q);
    }
    // what was typed into a cell written as a per cent is so many per cent: 25 is 25% (step TE1d: the table's one rule, `tper`)
    function tbPer(c) { if (typeof c.fm !== "string") P.cells.rules.tperIn(c, c.nf); }
    function tbRoles(q) {
      E.tbSh = null;                                                  // the table changed: it is read as a sheet anew (`tbSheet`)
      var b0 = q.head ? 1 : 0, m = q.rows[0].length, said = function (c) { return /\S/.test(c.t || ""); };
      for (var j = 0; j < m; j++) {
        var body = q.rows.slice(b0).map(function (r) { return r[j]; }).filter(function (c) { return c.r !== "h" && said(c); });
        var fig = body.length > 0 && body.every(function (c) { return C.figure(c.t); });
        q.rows.forEach(function (r, i) { var c = r[j]; if (c.r === "h") return; if (fig && i >= b0 && said(c)) c.r = "v"; else delete c.r; });
      }
    }
    // its columns as they now stand, in inches: the table is as wide as they are together, never wider than the slide lets it be (then
    // every column gives way in proportion); a column that shares what the others leave stays so (`au`)
    function tbCols(q, W, au) {
      var S = C.size(look()), sum = W.reduce(function (a, v) { return a + v; }, 0), max = Math.max(q.w, S.w - Math.max(0, q.x), 0.5);
      if (sum > max) { W = W.map(function (v) { return v * max / sum; }); sum = max; }
      q.w = r2(Math.max(least(q)[0], sum));
      var HC = C.thid(q).c, cw = W.map(function (v, j) { return HC[j] ? (q.cw || [])[j] || 0 : au[j] ? 0 : r2(Math.max(0.05, v)); });      // a hidden column keeps its own width (step N15d)
      if (cw.some(function (v) { return v > 0; })) q.cw = cw; else delete q.cw;
    }
    // a column as wide as its widest words (a double click on its line): what its cells would need on one line, with their padding
    function tbFit(q, j) {
      var tb = tbTable(q); if (!tb) return null; var R = tb.getBoundingClientRect(); if (!(R.width > 0)) return null;
      var k = q.w / R.width, cp = q.cpad || [0.05, 0.08, 0.05, 0.08], need = 0, tds = [];
      q.rows.forEach(function (r, i) { if ((r[j].cs || 1) > 1) return; var td = tb.querySelector('[data-rc="' + i + "," + j + '"]'); if (td) tds.push(td); });
      tds.forEach(function (td) { td.style.whiteSpace = "pre"; });
      tds.forEach(function (td) { var rg = document.createRange(); rg.selectNodeContents(td); need = Math.max(need, rg.getBoundingClientRect().width * k); });
      tds.forEach(function (td) { td.style.whiteSpace = ""; });
      return Math.max(0.3, Math.ceil((need + cp[1] + cp[3] + 0.04) * 100) / 100);
    }
    // a table sized as one thing: its columns' own widths in proportion; its rows too where its height was pulled (a row is never
    // lower than its words need: its height then follows them)
    function tbSized(q, q0, rows0, high) {
      if (q0.cw && q0.w > 0) q.cw = q0.cw.map(function (v) { return v > 0 ? r2(Math.max(0.05, v * q.w / q0.w)) : 0; });
      if (high && rows0 && q0.h > 0) q.rh = rows0.map(function (h) { return r2(Math.max(0.05, h * q.h / q0.h)); });
    }
    // a row or a column put in, taken out, emptied by the stage's own tools (a +, the cross, Tab, the Delete key): each one act of the one engine (`tbRun`)
    function tbAddRow(i) {
      var q = tbNow(); if (!q) return; if (q.rows.length >= C.LIMITS.rows) { say(TB_ROWS); return; }
      var s = tbSel(), c = s ? s.c : 0;
      if (tbRun({ k: "insert", what: "row", at: i }) && s) { q = tbNow(); E.tb = { id: q.id, r: i, c: c, r2: i, c2: c }; tbLay(); }
    }
    function tbAddCol(j) {
      var q = tbNow(); if (!q) return; if (q.rows[0].length >= C.LIMITS.cols) { say(TB_COLS); return; }
      var s = tbSel(), r = s ? s.r : 0;
      if (tbRun({ k: "insert", what: "col", at: j }) && s) { q = tbNow(); E.tb = { id: q.id, r: r, c: j, r2: r, c2: j }; tbLay(); }
    }
    function tbDelRows(r0, r1) { if (tbRun({ k: "delete", what: "row", from: r0, to: r1 })) say(r1 > r0 ? "Rows deleted" : "Row deleted", { act: "undo", ms: 6000 }); }      // what was deleted comes back by Undo, said on the same line
    function tbDelCols(c0, c1) { if (tbRun({ k: "delete", what: "col", from: c0, to: c1 })) say(c1 > c0 ? "Columns deleted" : "Column deleted", { act: "undo", ms: 6000 }); }
    function tbClear() { var ch = tbSel() ? tbChosen() : null; if (ch) tbRun({ k: "clear", box: ch.box, what: "words" }); }
    // the rows or the columns chosen whole are deleted (their cross, the Delete key): true when there were some
    function tbDelWhole() {
      var q = tbNow(), s = tbSel(), w = tbWhole(q, s); if (!w) return false; var b = tbBox(q, s);
      if (w === "r") tbDelRows(b[0], b[2]); else tbDelCols(b[1], b[3]);
      return true;
    }
    // the cells chosen (else every cell) as text with tabs on the device's clipboard, where the browser lets the page write it (the
    // cards' Copy and Cut, the menu's); what the clipboard holds laid from the cell in use (Paste)
    function tbClip(cut) {
      var q = tbNow(); if (!q) return; if (E.typing) typeEnd(); var s = tbSel(), b = s ? tbBox(q, s) : [0, 0, q.rows.length - 1, q.rows[0].length - 1], tsv = tbTsv(q, b); E.tbClip = tsv; P.grid.hold(tsv, q, b);
      try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(tsv).then(null, function () {}); } catch (x) {}
      if (cut) tbRun({ k: "clear", box: { r0: b[0], c0: b[1], r1: b[2], c1: b[3] }, what: "words" }); else say("Cells copied");
      focusSel();
    }
    function tbClipIn() {
      var go = function (t) { if (!E.shut && t) tbPaste(t); };
      try { if (navigator.clipboard && navigator.clipboard.readText) { navigator.clipboard.readText().then(function (t) { go(t || E.tbClip); }, function () { go(E.tbClip); }); return; } } catch (x) {}
      go(E.tbClip);
    }
    // ---- cells copied out and pasted in: text with tabs between the cells of a row and a line break between rows, as a spreadsheet
    // writes it (a cell that holds a tab, a line break or a quote stands in quotes, its own quotes doubled)
    function tbTsv(q, b) {
      var cov = C.tcover(q), out = [];
      for (var i = b[0]; i <= b[2]; i++) {
        var row = [];
        for (var j = b[1]; j <= b[3]; j++) { var t = cov[i][j][0] === i && cov[i][j][1] === j ? q.rows[i][j].t || "" : ""; row.push(/["\t\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t); }
        out.push(row.join("\t"));
      }
      return out.join("\n");
    }
    function tsvRead(t) {
      t = String(t || "").replace(/\r\n?/g, "\n"); var rows = [], row = [], cell = "", i = 0, n = t.length, q = false;
      while (i < n) {
        var ch = t.charAt(i);
        if (q) { if (ch === '"') { if (t.charAt(i + 1) === '"') { cell += '"'; i += 2; continue; } q = false; i++; continue; } cell += ch; i++; continue; }
        if (ch === '"' && cell === "") { q = true; i++; continue; }
        if (ch === "\t") { row.push(cell); cell = ""; i++; continue; }
        if (ch === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; i++; continue; }
        cell += ch; i++;
      }
      if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
      while (rows.length && rows[rows.length - 1].every(function (c) { return c === ""; })) rows.pop();
      return rows;
    }
    // cells pasted from the cell in use on, each one put by the one engine: the table grows as far as it may (60 rows by 12 columns), what
    // is beyond is left out and said; a merged cell stays whole, so what would go under one is left out and said too; a cell in quotes
    // (a line break, a tab or a quote of its own) comes in whole. One step of Undo
    function tbPaste(text) {
      var rows = tsvRead(text); if (!rows.length) return;
      if (E.typing) typeEnd();
      var q = tbNow(), s = tbSel(); if (!q || !s) return;
      var b = tbBox(q, s), r0 = b[0], c0 = b[1], wide = rows.reduce(function (a, r) { return Math.max(a, r.length); }, 0), LM = C.LIMITS, n = q.rows.length, m = q.rows[0].length, nr = r0 + rows.length, nc = c0 + wide, cut = false, under = false, cov = C.tcover(q), l = [];
      if (nr > LM.rows) { nr = LM.rows; cut = true; } if (nc > LM.cols) { nc = LM.cols; cut = true; }
      if (nr > n) l.push({ k: "insert", what: "row", at: n, n: nr - n }); if (nc > m) l.push({ k: "insert", what: "col", at: m, n: nc - m });
      rows.forEach(function (r, i) { r.forEach(function (v, j) {
        var R = r0 + i, K = c0 + j; if (R >= nr || K >= nc) return;
        if (R < n && K < m && (cov[R][K][0] !== R || cov[R][K][1] !== K)) { if (/\S/.test(v)) under = true; return; }      // under a merged cell: the merged cell stays whole, these words are left out (and said)
        l.push({ k: "put", at: [R, K], t: String(v).replace(/\s+$/, "") });
      }); });
      if (tbRun(l, { quiet: true })) { q = tbNow(); E.tb = { id: q.id, r: r0, c: c0, r2: Math.min(nr, r0 + rows.length) - 1, c2: Math.min(nc, c0 + wide) - 1 }; tbLay(); }
      if (cut) say("A table holds up to 60 rows and 12 columns: what is beyond was left out.");
      else if (under) say("What was pasted under a merged cell was left out.");
      focusSel();
    }
    // the browser's own copy, cut and paste while cells are chosen (never while words are typed, never in a field of the panel)
    function onClip(e) {
      if (E.shut || E.typing) return;
      // whose copy or paste it is, is said by what has the focus: the browser names the place of its last choice of words, which may stand in the panel still (step PC1)
      var fo = document.activeElement, t = fo && (fo === document.body || (E.layer && E.layer.contains(fo))) ? fo : e.target, q = tbNow(), s = tbSel(), cd = e.clipboardData;
      var held = t && t.nodeType === 1 && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable || (t.closest && t.closest(".ed-pane,.ed-top,.ed-strip,.ed-bar,#ed-menu"))) && !(e.type === "paste" && barHas(t));
      if (e.type === "paste" && !held && (E.pasteDue || !(q && s)) && sheetPaste(e)) return;      // cells copied from a spreadsheet, pasted on the slide (step N15f)
      if (!q || !s || !cd) return;
      if (held) return;
      e.preventDefault(); if (e.type === "paste") E.pasteDue = 0;
      if (e.type === "paste") { var K0 = clipRead(cd); if (!/\S/.test(K0.text) && K0.files.length) { say(P.pasteany.takes({ files: K0.files }, "cell").say); return; } tbPaste(K0.text); return; }      // a picture over a cell is said, never silence (step PC1)
      var tsv = tbTsv(q, tbBox(q, s)); cd.setData("text/plain", tsv); E.tbClip = tsv; P.grid.hold(tsv, q, tbBox(q, s));
      if (e.type === "cut") { tbClear(); focusSel(); } else say("Cells copied");
    }

    // ---- a cell's words typed in the cell itself: where it was pressed (a point), at their end ("end": F2) or in their place ("over":
    // typing over a cell chosen, as a spreadsheet file does). The words stay values: what the browser writes is read back as plain letters and set
    // against what was there (what stayed keeps its look). One step of Undo a session; nothing of the table moves while it is typed but
    // the row that grows with its words
    function tbEdit(at) {
      if (E.hand) return false;      // the Hand (observations 344, 352): no cell is typed in
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); menuShut();
      var q = tbNow(), s = tbSel(); if (!q || !s) return false;
      var cell = q.rows[s.r] && q.rows[s.r][s.c]; if (!cell || tbWhose([[s.r, s.c]], at !== "over" && at !== "end")) return false;
      E.tb = { id: q.id, r: s.r, c: s.c, r2: s.r, c2: s.c }; E.tbHot = null;      // the crosses step back while words are typed
      E.typing = { id: q.id, kind: "cell", r: s.r, c: s.c, t0: cell.t || "", before: snap(), sel: null, over: at === "over" };
      // the cell typed shows its words as they are kept (step S13c): never the figure its format writes, a total worked out or words
      // shrunk to fit; drawn again where it showed otherwise, and where what is typed takes the place of its words
      var over = at === "over" && !!(cell.t || cell.runs), shows = C.tsay(q)[s.r][s.c].t !== (cell.t || "");
      if (over) { cell.t = ""; delete cell.runs; }
      // a cell with a formula is typed as its formula (step N15c): its letters stand in the cell while it is typed, its result again after
      if (cell.fm) { E.typing.fm0 = { fm: cell.fm, t: at === "over" ? "" : cell.t || "", was: cell.t || "", ff: !!cell.ff, fa: !!cell.fa }; if (at !== "over") { cell.t = P.formula.spoken(cell.fm); delete cell.runs; } shows = true; }
      if (over || shows || q.fit === "shrink") { redrawOne([q]); tbSync(); }
      bindType(); drawOver(); paintPanel();
      caretAt(at === "over" ? "end" : at); wordsFrom(); return true;
    }
    // (step FN2) a cell the formula of another one fills is typed in nowhere: whose it is, and the way there. `L`: the cells something would be written in
    // (`quiet`: a press on such a cell only chooses it)
    function tbWhose(L, quiet) {
      var s = tbSheet(), X = P.cells, hit = null; if (!s) return false; L.some(function (a) { var k = { k: "put", at: a, t: "0" }, o = X.owner(s, k); if (o) hit = { o: o, t: X.why(s, k) }; return !!o; }); if (hit && !quiet) tbOwner(hit.o, hit.t); return !!hit;
    }
    function tbOwner(o, t) { say(t, { act: { id: "ed-tb-owner", words: "Go to " + P.formula.addr(o[0], o[1]), fn: function () { tbHost().go(o[0], o[1]); focusSel(); } }, ms: 9000 }); }
    function tbTyped(q, r, c) { var T0 = E.typing; return !!T0 && T0.kind === "cell" && T0.id === q.id && T0.r === r && T0.c === c; }      // the cell whose words are being typed (the renderer draws it as kept)
    function bindCell() {
      var T0 = E.typing, q = tbOf(T0.id), td = q ? tbTd(q, T0.r, T0.c) : null, cell = q && q.rows[T0.r] ? q.rows[T0.r][T0.c] : null;
      if (!td || !cell) { E.typing = null; return; }
      T0.node = nodeOf(T0.id); T0.ed = td; T0.rowH = cellRowH(T0); T0.M = flat([{ t: cell.t || "", runs: cell.runs }]);
      td.setAttribute("contenteditable", "plaintext-only"); if (td.contentEditable !== "plaintext-only") td.setAttribute("contenteditable", "true");
      td.setAttribute("spellcheck", "true"); td.setAttribute("role", "textbox"); td.setAttribute("aria-multiline", "true"); td.setAttribute("aria-label", T("Cell") + " " + (T0.r + 1) + ", " + (T0.c + 1));
      td.classList.add("ed-typing"); td.style.pointerEvents = "auto"; td.style.cursor = "text"; td.style.outline = "none"; td.style.userSelect = "text"; td.style.webkitUserSelect = "text";
      td.addEventListener("input", onCell); td.addEventListener("keydown", onCellKey); td.addEventListener("paste", onCellPaste); td.addEventListener("drop", function (e) { e.preventDefault(); });
      td.addEventListener("beforeinput", onCellBefore);
      td.addEventListener("compositionstart", function () { if (E.typing) E.typing.ime = true; });
      td.addEventListener("compositionend", function () { if (E.typing) { E.typing.ime = false; onCell({}); } });
    }
    function cellText(td, whole) { var s = ""; (function walk(x) { if (x.nodeType === 3) s += x.nodeValue; else if (x.nodeType === 1) { if (x.tagName === "BR") s += "\n"; else Array.prototype.forEach.call(x.childNodes, walk); } })(td); s = s.replace(/​/g, "").replace(/\r/g, ""); return whole ? s : s.replace(/\n+$/, ""); }      // `whole`: a list's lines as they stand, its last line too while it is empty
    function cellList(cell) { var l = cell && cell.f ? cell.f.list : ""; return l === "bullet" || l === "number" ? l : ""; }
    // a cell's words and the look of each of them, put back as values (its runs only where some word has a look of its own)
    function cellPut(cell, M) {
      var rs = [], key = null, any = false;
      for (var j = 0; j < M.s.length; j++) { var o = M.cp[j] || {}, kk = JSON.stringify(sortKeys(o)); if (Object.keys(o).length) any = true; if (rs.length && kk === key) rs[rs.length - 1].t += M.s.charAt(j); else { var r = Object.assign({}, o); r.t = M.s.charAt(j); rs.push(r); key = kk; } }
      cell.t = M.s; if (any) cell.runs = rs; else delete cell.runs;
    }
    function onCell(e) {
      var T0 = E.typing; if (!T0 || T0.kind !== "cell" || T0.ime || (e && e.isComposing)) return;
      var q = tbOf(T0.id), cell = q && q.rows[T0.r] ? q.rows[T0.r][T0.c] : null; if (!cell) return;
      var lst = cellList(cell), s2 = cellText(T0.ed, !!lst);
      if (s2.length > (s2.charAt(0) === "=" ? C.LIMITS.fm : C.LIMITS.cell)) {                                // a cell holds 600 letters: what would be more is not taken
        say("A cell holds up to 600 letters."); var at = Math.min(T0.sel ? T0.sel.a : T0.M.s.length, T0.M.s.length);
        T0.ed.textContent = T0.M.s; selSet(at, at); return;
      }
      var was = T0.M.s; T0.M = rebase(T0.M, s2); cellPut(cell, T0.M); T0.sel = selRead();
      E.changed = true; keep();
      // a list in a cell (step S13c): each line is drawn with its mark; where what was typed changed its lines (a paste of several), it is drawn again from its words
      if (lst && s2 !== was && (s2 === "" ? 1 : s2.split("\n").length) !== T0.ed.querySelectorAll(".cv-li").length) { var rs = T0.sel || { a: s2.length, b: s2.length }; retype(rs.a, rs.b, true); }
      cellGrown(); wordsStep();
    }
    // A KEY IN A CELL LAYS ONLY THAT CELL (plan step OL-2p; the owner's observations 277 and 307): the browser writes the letter in the
    // cell and nothing of the table is measured by the key itself. Once, with the next frame, the typed cell's row is measured: only
    // when it grew or shrank with its words is the table laid again (its own height, its frame, its tools and the panel's size);
    // never another table, never another thing
    function cellRowH(T0) { var tr = T0 && T0.ed && T0.ed.parentNode; return tr && tr.getBoundingClientRect ? Math.round(tr.getBoundingClientRect().height * 100) / 100 : 0; }
    function cellGrown() {
      var T0 = E.typing; if (!T0 || T0.kind !== "cell" || T0.raf) return;
      T0.raf = requestAnimationFrame(function () {
        T0.raf = 0; if (E.typing !== T0 || E.shut || !T0.ed || !T0.ed.isConnected) return;
        var h = cellRowH(T0); if (T0.rowH != null && Math.abs(h - T0.rowH) < 0.5) return; T0.rowH = h;
        var q = tbOf(T0.id); if (!q) return; var h0 = q.h; tbSync(q.id);
        if (q.h !== h0) { moveNodes([q]); rulers(); tbLay(); if (E.panel) E.panel.paint(); }      // its row grew or shrank with its words: the frame, the tools and the panel's size follow
      });
    }
    // a list in a cell (step S13c): a new line, and a line joined to the one before or after it, are made in the cell's words and the
    // cell is drawn again, each line with its mark (the browser would write the new line inside the line it was made from, and take a
    // mark for a letter); letters typed inside a line are the browser's own
    function cellSplice(ins, a, b) {
      var T0 = E.typing, q = T0 && tbOf(T0.id), cell = q && q.rows[T0.r] ? q.rows[T0.r][T0.c] : null; if (!cell) return;
      if (T0.M.s.length - (b - a) + ins.length > C.LIMITS.cell) { say("A cell holds up to 600 letters."); return; }
      T0.M = splice(T0.M, a, b, ins); cellPut(cell, T0.M); E.changed = true; keep();
      var at = a + ins.length; retype(at, at, true);
      var h0 = q.h; tbSync(q.id); if (q.h !== h0) { moveNodes([q]); rulers(); } tbLay(); if (E.panel) E.panel.paint(); if (E.typing) E.typing.rowH = cellRowH(E.typing); wordsStep();
    }
    function onCellBefore(e) {
      var T0 = E.typing; if (!T0 || T0.kind !== "cell" || T0.ime || !T0.M) return;
      var q = tbOf(T0.id), cell = q && q.rows[T0.r] ? q.rows[T0.r][T0.c] : null; if (!cellList(cell)) return;
      var t = e.inputType || "", r = selRead() || { a: T0.M.s.length, b: T0.M.s.length }, s = T0.M.s, cross = s.slice(r.a, r.b).indexOf("\n") >= 0, rp = null;
      if (t === "insertParagraph" || t === "insertLineBreak") rp = ["\n", r.a, r.b];
      else if (r.a === r.b && /^delete(Content|Word|SoftLine|HardLine)Backward$/.test(t) && r.a > 0 && s.charAt(r.a - 1) === "\n") rp = ["", r.a - 1, r.a];
      else if (r.a === r.b && /^delete(Content|Word|SoftLine|HardLine)Forward$/.test(t) && s.charAt(r.a) === "\n") rp = ["", r.a, r.a + 1];
      else if (cross && /^(delete|insertText|insertReplacementText)/.test(t)) rp = [t.indexOf("insert") === 0 ? String(e.data || "") : "", r.a, r.b];
      if (!rp) return;
      e.preventDefault(); cellSplice(rp[0], rp[1], rp[2]);
    }
    function onCellPaste(e) {
      e.preventDefault(); var K0 = clipRead(e.clipboardData), t = K0.text.replace(/\r\n?/g, "\n").replace(/\t/g, " ").replace(/\n+$/, "");
      if (!t) say(P.pasteany.takes({ files: K0.files }, "cell").say);      // a cell holds no picture, and nothing brings nothing: said (step PC1)
      if (t) document.execCommand("insertText", false, t);
    }
    // where the caret stands in the cell's words when an arrow would leave them: before its first letter (left), after its last (right),
    // on its first line (up) or its last (down)
    function cellEdge(td, dir) {
      var s = selNow(); if (!s || !s.rangeCount) return true; var r = s.getRangeAt(0); if (!r.collapsed) return false;
      var len = lenOf(td), at = upTo(td, r.startContainer, r.startOffset);
      if (dir === "l") return at <= 0; if (dir === "r") return at >= len; if (!len) return true;
      var rect = function (k) { var p = pointIn(td, k), g = document.createRange(); try { g.setStart(p.node, p.off); g.collapse(true); } catch (x) { return null; } var c = g.getClientRects()[0] || g.getBoundingClientRect(); return c && c.height > 0 ? c : null; };
      var c0 = rect(at), f0 = rect(0), l0 = rect(len);
      if (!c0 || !f0 || !l0) return dir === "u" ? at <= 0 : at >= len;
      return dir === "u" ? c0.top - f0.top < c0.height / 2 : l0.top - c0.top < c0.height / 2;
    }
    function onCellKey(e) {
      var T0 = E.typing; if (!T0 || T0.kind !== "cell") return;
      var ctl = e.ctrlKey || e.metaKey, k = (e.key || "").toLowerCase(), d = { ArrowLeft: [0, -1, "l"], ArrowRight: [0, 1, "r"], ArrowUp: [-1, 0, "u"], ArrowDown: [1, 0, "d"] }[e.key];
      e.stopPropagation();                                              // the screen's keys are the words' while they are typed
      if (e.key === "Escape") { e.preventDefault(); typeEnd(); focusSel(); return; }      // out of the words: the cell stays chosen
      if (ctl && (k === "z" || k === "y")) { e.preventDefault(); if (k === "y" || e.shiftKey) redo(); else undo(); if (!E.typing) focusSel(); return; }      // the last words first (`wordsBack`)
      // bold, italic, underlined: the words chosen in the cell, else the cell (the words chosen as they are now: the browser tells of a choice a moment later)
      if (ctl && (k === "b" || k === "i" || k === "u")) { e.preventDefault(); var rs = selRead(); if (rs) T0.sel = rs; var tq = tbOf(T0.id); if (tq) tbSet(tq, "w.f." + k, !tbGet(tq, "w.f." + k)); return; }
      if (e.key === "Enter" && e.altKey) {                               // a new line in the cell, as in a spreadsheet program (in a list: its next line, with its mark)
        e.preventDefault(); var lq = tbOf(T0.id), lc = lq && lq.rows[T0.r] ? lq.rows[T0.r][T0.c] : null;
        if (cellList(lc) && T0.M) { var lr = selRead() || { a: T0.M.s.length, b: T0.M.s.length }; cellSplice("\n", lr.a, lr.b); } else document.execCommand("insertLineBreak");
        return;
      }
      if (e.key === "Enter") { e.preventDefault(); T0.enter = true; typeEnd(); tbGo(e.shiftKey ? -1 : 1, 0); focusSel(); return; }
      if (e.key === "Tab") { e.preventDefault(); typeEnd(); tbTab(e.shiftKey ? -1 : 1); focusSel(); return; }
      // the arrows: typed over a cell chosen, they go on to the next cell, as in a spreadsheet program; with the caret put in the words they move in the
      // words, and go on to the next cell from their edge
      if (d && !e.shiftKey && !ctl && !e.altKey && (T0.over || cellEdge(T0.ed, d[2]))) { e.preventDefault(); typeEnd(); tbGo(d[0], d[1]); focusSel(); }
    }
    // the cell in use goes on by a row or a column (a merged cell is one cell); at the table's edge it stays
    function tbGo(dr, dc) {
      var q = tbNow(), s = tbSel(); if (!q || !s) return; var cell = q.rows[s.r][s.c], n = q.rows.length, m = q.rows[0].length;
      var r = dr > 0 ? s.r + (cell.rs || 1) : dr < 0 ? s.r - 1 : s.r, c = dc > 0 ? s.c + (cell.cs || 1) : dc < 0 ? s.c - 1 : s.c;
      if (r < 0 || r >= n || c < 0 || c >= m) { tbPick(q, s.r, s.c); return; }
      tbPick(q, r, c);
    }
    // Tab and Shift+Tab: the next cell and the one before, in reading order; past the last cell a row is added
    function tbTab(dir) {
      var q = tbNow(), s = tbSel(); if (!q || !s) return;
      var list = tbCells(q, [0, 0, q.rows.length - 1, q.rows[0].length - 1]), k = -1; list.forEach(function (a, i) { if (a[0] === s.r && a[1] === s.c) k = i; });
      var nx = list[k + dir];
      if (nx) { tbPick(q, nx[0], nx[1]); return; }
      if (dir < 0) { tbPick(q, s.r, s.c); return; }
      if (q.rows.length >= C.LIMITS.rows) { say(TB_ROWS); return; }
      if (tbRun({ k: "insert", what: "row", at: q.rows.length })) { q = tbNow(); E.tb = { id: q.id, r: q.rows.length - 1, c: 0, r2: q.rows.length - 1, c2: 0 }; tbLay(); }
    }
    // the keys of the one table chosen (never while a field is typed in): with a cell chosen the arrows, Tab, Shift+Tab and Enter move
    // between cells (Shift and an arrow reaches the box of cells further), F2 types at the end of its words, Delete empties the cells
    // chosen, a letter typed takes the place of its words; Ctrl+A chooses every cell; Ctrl+C, X and V are the browser's own copy, cut
    // and paste (onClip). With the table alone chosen, Enter or F2 goes into its first cell. True when the key was the table's
    function tbKey(e, ctl, k) {
      var q = tbNow(); if (!q) return false; var s = tbSel(), n = q.rows.length, m = q.rows[0].length;
      if (ctl && k === "a") { e.preventDefault(); tbPick(q, s ? s.r : 0, s ? s.c : 0); E.tb.r = 0; E.tb.c = 0; E.tb.r2 = n - 1; E.tb.c2 = m - 1; tbLay(); if (E.panel) E.panel.paint(); return true; }
      if (ctl && e.shiftKey && k === "l") { e.preventDefault(); tbFlRow(!q.fr); return true; }      // the filter row on or off, as a spreadsheet's (step N15a)
      if (ctl && !e.shiftKey && !e.altKey && (k === "h" || k === "f")) { e.preventDefault(); tbFindOpen(k === "h"); return true; }      // find, and find and replace: the one bar (step TE2f)
      if (e.altKey && !ctl && (k === "=" || e.code === "Equal")) { e.preventDefault(); if (coreOn("fcard")) tbInOne("sum"); return true; }      // a sum in one press (step FN1)
      if (e.altKey && !ctl && e.key === "ArrowDown" && q.fr && s) { e.preventDefault(); tbFlOpen(s.c); return true; }      // the filter menu of the column in use
      if (!s) { if ((e.key === "Enter" || e.key === "F2") && !ctl) { e.preventDefault(); tbPick(q, 0, 0); return true; } return false; }
      var altgr = !!(e.getModifierState && e.getModifierState("AltGraph"));      // AltGr types a letter on many keyboards (it reads as Ctrl and Alt)
      if (ctl && !altgr && (k === "c" || k === "x" || k === "v")) return true;      // not prevented: the browser's copy, cut or paste event follows
      if (ctl && !altgr && (k === "b" || k === "i" || k === "u")) { e.preventDefault(); tbSet(q, "w.f." + k, !tbGet(q, "w.f." + k)); return true; }      // bold, italic, underlined: the cells chosen (step S13b)
      if (ctl && !altgr) return false;
      if (e.key === " " && !e.shiftKey && s.r === s.r2 && s.c === s.c2 && (q.dv || []).some(function (r) { return r.k === "tick" && r.c === s.c; }) && s.r >= C.tbody(q)[0] && s.r < C.tbody(q)[1]) { e.preventDefault(); tbTick(s.r, s.c); return true; }      // Space ticks a tick (step N15d)
      if (e.altKey && !ctl && e.key === "ArrowDown" && !q.fr && (q.dv || []).some(function (r) { return r.k === "list" && r.c === s.c; })) { e.preventDefault(); tbListOpen(s.c); return true; }      // the list of the cell in use (step N15d)
      if (e.key === "F2") { e.preventDefault(); tbEdit("end"); return true; }
      if (e.key === "Enter") { e.preventDefault(); tbGo(e.shiftKey ? -1 : 1, 0); return true; }
      if (e.key === "Tab") { e.preventDefault(); tbTab(e.shiftKey ? -1 : 1); focusSel(); return true; }
      if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); if (!tbDelWhole()) tbClear(); focusSel(); return true; }      // a row or a column chosen whole by its grip is deleted; cells are emptied
      var d = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
      if (d) {
        e.preventDefault();
        if (e.shiftKey) { s.r2 = Math.max(0, Math.min(n - 1, s.r2 + d[0])); s.c2 = Math.max(0, Math.min(m - 1, s.c2 + d[1])); tbLay(); if (E.panel) E.panel.paint(); }
        else tbGo(d[0], d[1]);
        return true;
      }
      if ((!e.altKey || altgr) && (e.key.length === 1 || e.key === "Dead" || e.key === "Process")) { tbEdit("over"); return true; }      // not prevented: the letter is typed into the cell
      return false;
    }
    // the right-click's menu on cells of the one table chosen: the cell pressed is the one in use unless it is among those chosen. Its
    // lines are the cards' own (PORTAL.tcards `menu`, step RC1: the same on a data source's sheet), with what only a table on a page has:
    // Copy the look, its filter row, and under Table: Find and replace, Make a linked chart, Remove the table
    function tbMenu(x, y, pt) {
      var q = tbNow(), s = tbSel(); if (!q || !s) return;
      if (pt && E.tbG) { var rc = tbAt(q, E.tbG, pt.x, pt.y), b0 = tbBox(q, s); if (rc[0] < b0[0] || rc[0] > b0[2] || rc[1] < b0[1] || rc[1] > b0[3]) tbPick(q, rc[0], rc[1]); }
      var WAS = { irow: "above", irowb: "below", icol: "left", icolr: "right", drow: "row", dcol: "col", up: "sortup", down: "sortdown" };      // a line keeps the name it had in this menu
      var named = function (l) { return l.map(function (r) { if (!r || (!r.id && !r.cells)) return r; var k = r.id && r.id.replace(/^.*-m-/, ""), o = Object.assign({}, r); if (k) o.k = r.k || "tb-" + (WAS[k] || k); if (r.cells) o.cells = named(r.cells); if (r.rows) o.rows = function () { return named(typeof r.rows === "function" ? r.rows() : r.rows); }; return o; }); };
      var put = function (k, ic, words, fn, o) { return Object.assign({ id: "ed-tb-m-" + k, ic: icon(ic), t: words, fn: fn }, o); };
      var rows = tbCards().menu({ cls: "pl-menu ed-menu", brush: put("brush", C.IC.painter, "Copy the look", tbBrush),
        sort: [put("flrow", TB_IC.filter, q.fr ? "Remove the filter row" : "Add the filter row", function () { tbFlRow(!q.fr); }, { s: "Ctrl+Shift+L", key: true }), put("flclear", TB_IC.flclear, "Clear all filters", tbFlClear, { off: !q.fl })],
        own: ["table", "Table", IC.table, function () {
          return [put("find", TB_IC.find, "Find and replace", function () { tbFindOpen(true); }, { s: "Ctrl+H", key: true })].concat(P.tables.has("lchart") ? [put("lchart", IC.chart, "Make a linked chart", tbLinked)] : [], [null, put("remove", C.IC.remove, "Remove the table", function () { E.tb = null; tbHere("remove"); }, { bad: true, cls: "bad" })]);      // the one rule of a table's actions (plan step U3c)
        }] });
      menuOpen({ x: x, y: y }, {}, { cls: "pl-menu ed-menu", id: "ed-menu", letters: true, rows: named(rows) });
    }
    // a tool of the table dragged: a line between two columns moves it (one gives what the other takes; the last one makes the table
    // wider or narrower), a line under a row sets its height, a grip shows where its row or column would go. The table is drawn again as
    // the pointer moves, from how it stood when it was pressed
    function tbDrag(G, e, at, sn) {
      var q = tbOf(G.id); if (!q) return; var g = G.geo, i = G.i, m = q.rows[0].length;
      if (G.tt === "cb") {
        var W = g.W.slice(), au = G.au.slice(), S = C.size(look()), edge = q.x + g.xs[i + 1], far = Math.abs(at.x - G.start.x) * E.ppi >= 2, d = far ? sn(edge + (at.x - G.start.x)) - edge : 0, lo = 0.15 - W[i];      // the line goes to a tenth of an inch on the slide (Alt: free); a pointer that has not moved across leaves it
        if (!far) { /* as it stood */ }
        else if (i < m - 1) { d = Math.max(lo, Math.min(W[i + 1] - 0.15, d)); W[i] += d; W[i + 1] -= d; au[i] = au[i + 1] = false; }
        else { d = Math.max(lo, Math.min(Math.max(G.q0.w, S.w - Math.max(0, q.x)) - G.q0.w, d)); W[i] += d; au[i] = false; }
        q.w = G.q0.w; if (G.q0.cw) q.cw = G.q0.cw.slice(); else delete q.cw;
        if (far) tbCols(q, W, au);
        redrawOne([q]); tbSync(); moveNodes([q]); E.tbOn = { tt: "cb", i: i }; tbLay(); tipAt(in2(W[i]) + " " + un(), e); rulers();
        return;
      }
      if (G.tt === "rb") {
        var rh = tbRh(G.q0), h = Math.max(0.1, sn(q.y + g.yb[i] + (at.y - G.start.y)) - (q.y + g.ys[i]));
        if (Math.abs(at.y - G.start.y) * E.ppi >= 2) { rh[i] = r2(h); q.rh = rh; } else if (G.q0.rh) q.rh = G.q0.rh.slice(); else delete q.rh;      // a pointer that has not moved down or up leaves the row as it stood
        redrawOne([q]); tbSync(); moveNodes([q]); E.tbOn = { tt: "rb", i: i }; tbLay();
        var g2 = E.tbG || tbGeo(q); tipAt(in2(g2.yb[i] - g2.ys[i]) + " " + un(), e); rulers();
        return;
      }
      if (G.tt === "fh") {                                              // the fill handle: the cells from the box chosen to the cell under the pointer, down, up or across (the way it went furthest)
        var fs = tbSel(); if (!fs) return; var fb = tbBox(q, fs), rc = tbAt(q, g, at.x, at.y);
        var way = [["d", rc[0] - fb[2]], ["u", fb[0] - rc[0]], ["r", rc[1] - fb[3]], ["l", fb[1] - rc[1]]].sort(function (a, b) { return b[1] - a[1]; })[0];
        var nf = way[1] > 0 ? { id: q.id, dir: way[0], to: way[0] === "d" || way[0] === "u" ? rc[0] : rc[1] } : null, still9 = !!nf === !!E.tbFill && (!nf || (nf.dir === E.tbFill.dir && nf.to === E.tbFill.to));
        E.tbFill = nf; if (!still9) tbLay();
        var plan = nf ? tbFillPlan(q, fb, nf, e.ctrlKey || e.metaKey) : null;
        if (plan && plan.last) tipAt(plan.last, e); else E.tip.classList.remove("on");
        return;
      }
      if (G.tt === "cg" || G.tt === "rg") {
        var col = G.tt === "cg", L = col ? g.xs : g.ys, p = col ? at.x - q.x : at.y - q.y, k = 0, best = Infinity;
        L.forEach(function (v, x) { var dd = Math.abs(v - p); if (dd < best) { best = dd; k = x; } });
        var same = k === i || k === i + 1, sh = same ? null : tbSheet();
        E.tbMv = { id: q.id, tt: G.tt, i: i, k: k, same: same, ok: !same && P.cells.act(sh, { k: "move", what: col ? "col" : "row", from: i, to: i, at: k }) !== sh }; tbLay();
      }
    }
    function tbDrop(g, e) {
      var q = tbOf(g.id), tt = g.tt, i = g.i, mv = E.tbMv, fill = E.tbFill; E.tbOn = null; E.tbMv = null; E.tbFill = null; E.tip.classList.remove("on");
      if (!q) { refresh(); return; }
      if (tt === "fh") {                                                // the fill handle let go: the cells it passed are filled (Ctrl: copied); a double click fills down
        if (g.moved && fill) tbFillDo(fill, e.ctrlKey || e.metaKey); else if (g.dbl) tbFillDown(); else tbLay();
        focusSel(); return;
      }
      if (tt === "sort") { if (!g.moved) tbSort(i); else tbLay(); focusSel(); return; }      // the sort button of a column's heading
      if (tt === "flt") { if (!g.moved) tbFlOpen(i); else tbLay(); return; }      // the filter button of a column's heading (step N15a)
      // step N15d: a group's button opens or shuts it; a tick is ticked or not; the list of the cell in use opens; hidden rows or columns show again
      if (tt === "grp") { if (!g.moved && E.tbGk && E.tbGk[i] != null) tbGroupFlip(E.tbGk[i]); else tbLay(); focusSel(); return; }
      if (tt === "tick") { if (!g.moved) tbTick(Math.floor(i / 16), i % 16); else tbLay(); focusSel(); return; }
      if (tt === "dd") { if (!g.moved) tbListOpen(i); else tbLay(); return; }
      if (tt === "unr" || tt === "unc") { if (g.moved) { tbLay(); return; } var H = C.thid(q), map = tt === "unr" ? H.r : H.c, run = []; for (var k1 = i; map[k1]; k1++) run.push(k1); if (tt === "unr") tbUnhide(run, null); else tbUnhide(null, run); focusSel(); return; }
      if (tt === "cb" || tt === "rb") {
        if (g.moved) {
          if (tt === "rb" && q.rh && q.rh[i] > 0 && JSON.stringify(q.rh) !== JSON.stringify(g.q0.rh || null)) { var g2 = tbGeo(q), rh = tbRh(q); rh[i] = r2(g2.yb[i] - g2.ys[i]); q.rh = rh; }      // the height the row really has (never less than its words need)
          tbTidy(q);
          if (!sameAs(g.before, snap())) { pushUndo(g.before); E.changed = true; refresh({ part: true }); keep(); } else refresh({ part: true });
        } else if (g.dbl) {                                             // a double click on a line: its column as wide as its widest words; its row as high as its words need
          if (tt === "cb") tbHost().fit(i, i); else tbRun({ k: "size", what: "row", from: i, to: i, v: 0 });
        } else tbLay();
        focusSel(); return;
      }
      if (tt === "cg" || tt === "rg") {
        var col = tt === "cg";
        if (g.moved && mv && !mv.same) {
          if (!mv.ok) { say(P.cells.why(tbSheet(), { k: "move", what: col ? "col" : "row", from: i, to: i, at: mv.k }) || TB_MERGED); tbLay(); }
          else { tbHost().move(col ? "col" : "row", i, i, mv.k); tbLay(); if (E.panel) E.panel.paint(); }
        } else if (!g.moved) { if (col) tbPick(q, 0, i, q.rows.length - 1, i, "c"); else tbPick(q, i, 0, i, q.rows[0].length - 1, "r"); }
        else tbLay();
        focusSel(); return;
      }
      if (!g.moved) {
        if (tt === "addc") tbAddCol(q.rows[0].length);
        else if (tt === "addr") tbAddRow(q.rows.length);
        else if (tt === "xc" || tt === "xr") tbDelWhole();           // the cross of the rows or the columns chosen whole
      }
      focusSel();
    }
    // ---- a table's cells and the extras from a spreadsheet (plan step S13c; the owner's observations 12 and 30c: "it's spreadsheet capabilities
    // inside slides"). **The fill handle**: the small square at the lower right corner of the cells chosen; dragged down, up or across
    // it fills the cells it passes: one cell copied, two or more carried on as a series, Ctrl held copies; a double click fills down
    // as far as the column beside it is filled. What the cells take is the canvas's one rule on plain words (PORTAL.canvas.series); a
    // filled cell wears the look and the number format of the cell it was filled from. **Sort**: the rows under the header row and
    // over the total row put in order by a column, once (PORTAL.canvas.order: figures before words, nothing last); never through a
    // merged cell. **Totals**: a total row added at the foot, whose empty cells show their column's total (PORTAL.canvas.tsay). Each
    // is one step of Undo. Nothing is kept but values
    // the cells a fill would cover, as a box: from the box chosen to the row or the column the handle reached
    function tbFillBox(q, b, f) {
      var n = q.rows.length, m = q.rows[0].length, to = Math.max(0, Math.min((f.dir === "d" || f.dir === "u" ? n : m) - 1, f.to));
      if (f.dir === "d") return to > b[2] ? [b[2] + 1, b[1], to, b[3]] : null; if (f.dir === "u") return to < b[0] ? [to, b[1], b[0] - 1, b[3]] : null;
      if (f.dir === "r") return to > b[3] ? [b[0], b[3] + 1, b[2], to] : null; return to < b[1] ? [b[0], to, b[2], b[1] - 1] : null;
    }
    // what a fill would write: for each column (filled down or up) or each row (filled across) of the box chosen, the cells it starts
    // from and the cells it fills, outward from the box, with the words they take; null where a merged cell is in the way
    function tbFillPlan(q, b, f, copyOnly) {
      var box = tbFillBox(q, b, f); if (!box) return null;
      var cov = C.tcover(q), lines = [], i, j, plain = true, vert = f.dir === "d" || f.dir === "u", back = f.dir === "u" || f.dir === "l", series = false, last = "";
      for (i = Math.min(b[0], box[0]); i <= Math.max(b[2], box[2]); i++) for (j = Math.min(b[1], box[1]); j <= Math.max(b[3], box[3]); j++) { var c = q.rows[i][j]; if (cov[i][j][0] !== i || cov[i][j][1] !== j || (c.cs || 1) > 1 || (c.rs || 1) > 1) plain = false; }
      if (!plain) return { merged: true };
      var each = function (k) {
        var src = [], dst = [], x;
        if (vert) { for (x = b[0]; x <= b[2]; x++) src.push([x, k]); for (x = box[0]; x <= box[2]; x++) dst.push([x, k]); } else { for (x = b[1]; x <= b[3]; x++) src.push([k, x]); for (x = box[1]; x <= box[3]; x++) dst.push([k, x]); }
        if (back) dst.reverse();                                       // outward from the box: the nearest cell first
        var words = src.map(function (a) { return q.rows[a[0]][a[1]].t || ""; }), put = C.series({ src: words, n: dst.length, copy: !!copyOnly, back: back });
        if (!copyOnly && JSON.stringify(put) !== JSON.stringify(C.series({ src: words, n: dst.length, copy: true, back: back }))) series = true;
        lines.push({ src: src, dst: dst, put: put }); last = put[put.length - 1] || "";
      };
      if (vert) for (j = b[1]; j <= b[3]; j++) each(j); else for (i = b[0]; i <= b[2]; i++) each(i);
      return { lines: lines, box: box, back: back, series: series, last: last };
    }
    function tbFillDo(f, copyOnly) {
      var q = tbNow(), s = tbSel(); if (!q || !s) return; var b = tbBox(q, s), plan = tbFillPlan(q, b, f, copyOnly);
      if (!plan) { tbLay(); return; } if (plan.merged) { say(TB_MERGED); tbLay(); return; } if (tbWhose([].concat.apply([], plan.lines.map(function (L) { return L.dst; })))) { tbLay(); return; }
      var done = tbDo(function (t) {
        plan.lines.forEach(function (L) {
          var k = L.src.length;
          L.dst.forEach(function (a, x) {
            var c = t.rows[a[0]][a[1]], pos = plan.back ? -1 - x : k + x, sa = L.src[((pos % k) + k) % k], from = t.rows[sa[0]][sa[1]];
            c.t = String(L.put[x] || "").slice(0, C.LIMITS.cell); delete c.runs;
            // a formula filled on is the same formula for its new place (step N15c): its references move with it, but those held by a $
            if (from.fm && !from.ff) { c.fm = C.formula.shift(from.fm, a[0] - sa[0], a[1] - sa[1]); if (from.fa) c.fa = 1; else delete c.fa; delete c.ff; } else { delete c.fm; delete c.ff; delete c.fa; }
            if (from.f) c.f = copy(from.f); else delete c.f; if (from.nf) c.nf = copy(from.nf); else delete c.nf;      // it wears the look and the number format of the cell it was filled from
          });
        });
        // the cells chosen are those it started from and those it filled, the cell in use one of the first
        var X = plan.box;
        E.tb = f.dir === "u" ? { id: t.id, r: b[2], c: b[1], r2: X[0], c2: b[3] } : f.dir === "l" ? { id: t.id, r: b[0], c: b[3], r2: b[2], c2: X[1] } : { id: t.id, r: b[0], c: b[1], r2: Math.max(b[2], X[2]), c2: Math.max(b[3], X[3]) };
      });
      if (!done) tbLay(); else if (plan.series) say("Filled as a series: hold Ctrl while you drag to copy instead."); else unsay();
    }
    // a double click on the fill handle: down as far as the column beside the cells chosen is filled (the one on their left, else the
    // one on their right), never into the total row
    function tbFillDown() {
      var q = tbNow(), s = tbSel(); if (!q || !s) return; var b = tbBox(q, s), n = q.rows.length, m = q.rows[0].length, lim = C.tbody(q)[1] - 1, last = b[2];
      var beside = function (j) { var x = b[2]; while (x + 1 <= lim && /\S/.test(q.rows[x + 1][j].t || "")) x++; return x; };
      if (b[1] > 0) last = beside(b[1] - 1); if (last === b[2] && b[3] + 1 < m) last = beside(b[3] + 1);
      if (last <= b[2]) { say("Nothing to fill down to: the column beside it is empty below."); tbLay(); return; }
      tbFillDo({ id: q.id, dir: "d", to: Math.min(n - 1, last) }, false);
    }
    // the rows that are put in order: those under the header row and over the total row; null where a merged cell reaches across them
    function tbSortRows(q) {
      var B = C.tbody(q), cov = C.tcover(q), m = q.rows[0].length, i, j;
      for (i = B[0]; i < B[1]; i++) for (j = 0; j < m; j++) if (cov[i][j][0] !== i || (q.rows[i][j].rs || 1) > 1) return null;
      return B;
    }
    function tbSortKeys(q, B, c) { var cov = C.tcover(q), out = []; for (var i = B[0]; i < B[1]; i++) { var a = cov[i][c]; out.push(C.tkey(q.rows[a[0]][a[1]])); } return out; }
    // how a column was last put in order here (this visit's: it says which way a click on its heading's button goes next), while its
    // rows still stand in that order
    function tbSorted(q, c) { var sd = E.tbSd; if (!sd || sd.id !== q.id || sd.c !== c) return ""; var B = tbSortRows(q); return B && JSON.stringify(tbSortKeys(q, B, c)) === sd.sig ? (sd.down ? "down" : "up") : ""; }
    // rows coloured by turns by their cells' own fills, as a table of a file opened as it is has them (step OP1): the colours, with the
    // lines round them, are the places', not the rows', so they stay where they are while the rows are put in order; null where the
    // rows under the header have no such turns (a cell coloured by hand goes with its row, as it always did)
    function tbTurns(q, B) {
      var cov = C.tcover(q), L = q.rows.slice(B[0], B[1]).map(function (r, i) { return r.map(function (c, j) { var a = cov[B[0] + i][j]; c = q.rows[a[0]][a[1]]; return [c.f && c.f.fill, c.bd]; }); }), of = L.map(function (r) { return JSON.stringify(r.map(function (x) { return x[0] || 0; })); });
      return L.length > 2 && of[0] !== of[1] && of.every(function (v, i) { return v === of[i % 2]; }) ? L : null;
    }
    // the rows put in order by a column (its heading's button, the panel, the cells' menu); `down`: the largest first (none said: the
    // smallest first, and the other way when the column was just put in that order)
    function tbSort(c, down) {
      var q = tbNow(); if (!q) return; c = Math.max(0, Math.min(q.rows[0].length - 1, c | 0));
      if (down == null) down = tbSorted(q, c) === "up";
      var a = { k: "sort", by: [{ c: c, down: !!down }] }, why = P.cells.why(tbSheet(), a); if (why) { say(why); tbLay(); return; }
      // the cell in use goes with its row: where that very row stands after the engine's sort (two rows alike: it stays where it is)
      var bare = function (r) { return JSON.stringify(r.map(function (c) { return [c.t, c.fm, c.runs]; })); }, s0 = tbSel(), was = s0 && q.rows[s0.r] ? bare(q.rows[s0.r]) : "", B0 = tbSortRows(q), turns = B0 && tbTurns(q, B0), t9 = null;
      if (turns) {
        t9 = P.cells.table(P.cells.act(tbSheet(), a));
        turns.forEach(function (r, i) { r.forEach(function (x, j) { var c1 = t9.rows[B0[0] + i][j]; if (x[0]) (c1.f = c1.f || {}).fill = x[0]; else if (c1.f) delete c1.f.fill; if (x[1]) c1.bd = copy(x[1]); else delete c1.bd; }); });
        t9 = P.cells.sheet(t9);
      }
      var done = tbRun(a, t9 ? { sheet: t9 } : null), q2 = tbNow(), B = q2 && tbSortRows(q2); if (q2 && B) E.tbSd = { id: q2.id, c: c, down: !!down, sig: JSON.stringify(tbSortKeys(q2, B, c)) };
      if (done && q2 && was) { var hit = []; q2.rows.forEach(function (r, i) { if (bare(r) === was) hit.push(i); }); if (hit.length === 1) E.tb = { id: q2.id, r: hit[0], c: s0.c, r2: hit[0], c2: s0.c }; }
      tbLay();
      if (done) say(down ? "Rows sorted, the largest first" : "Rows sorted, the smallest first", { act: "undo", ms: 6000 }); else say("These rows already stand in that order.");
    }
    // the button that sorts by a column, on its heading (the owner's observation 12: "sort by a column (a click on a header)"): on the
    // header row's cell of the column under the pointer, at its far end; where the heading stands right (a column of figures) just
    // before its words, so it is read with them and never with the heading of the column before (at the cell's start where the words
    // leave no room). A click puts the rows in order, the smallest first, a second one the largest first. Never while a cell is typed
    function tbSortLay(box, q, g, typing) {
      var old = box.querySelector(".ed-tsort"), sb = E.tbSb; if (old) old.remove(); E.tbSb = null;
      var hot = E.tbHot; if (typing || E.typing || E.tbFill || E.tbMv || E.tbOn || !q.head || !hot || q.rows.length < 3 || q.fr) return;      // with the filter row on, its menu sorts (step N15a)
      var a = C.tcover(q)[0][hot[1]], hc = a ? q.rows[a[0]][a[1]] : null; if (!hc || a[0] !== 0 || (hc.rs || 1) > 1) return;      // no such column (any more): no button
      var hd = tbTd(q, 0, a[1]), right = !!hd && getComputedStyle(hd).textAlign === "right", z = E.ppi, before = -1;
      if (right && /\S/.test(hd.textContent || "")) {                  // where its words begin, from the cell's own left edge
        var rg = document.createRange(); rg.selectNodeContents(hd); var wr = rg.getBoundingClientRect(), cr = hd.getBoundingClientRect();
        if (wr.width > 0 && wr.left - cr.left >= 26) before = wr.left - cr.left;      // room for the button and a gap before the words
      }
      var atStart = right && before < 0;
      var how = tbSorted(q, a[1]), nb = el("b", { class: "ed-tsort" + (atStart ? " l" : "") + (how ? " " + how : ""), id: "ed-tsort", "data-tt": "sort", "data-i": a[1], role: "button", title: T(how === "up" ? "Sort this column, the largest first" : "Sort this column, the smallest first"), "aria-label": T(how === "up" ? "Sort this column, the largest first" : "Sort this column, the smallest first") }, [icon(how === "up" ? TB_IC.sortup : how === "down" ? TB_IC.sortdown : TB_IC.sort)]);
      nb.style.left = (before >= 0 ? g.xs[a[1]] * z + before : g.xs[atStart ? a[1] : a[1] + (hc.cs || 1)] * z) + "px"; nb.style.top = (g.ys[0] + g.yb[0]) / 2 * z + "px";
      var after = box.querySelector(".ed-tmv"); if (after) box.insertBefore(nb, after); else box.appendChild(nb);
      // it never comes up under the pointer (a click meant for the heading would sort instead): where the pointer stands on its
      // place, it waits until the pointer has moved off (tbHover looks again); one that was showing stays where it was
      var pt = E.tbPt, was = !!sb && sb.id === q.id && sb.c === a[1];
      if (!was && pt && nb.isConnected) { var nr = nb.getBoundingClientRect(); if (nr.width > 0 && pt.x >= nr.left - 4 && pt.x <= nr.right + 4 && pt.y >= nr.top - 4 && pt.y <= nr.bottom + 4) { nb.remove(); return; } }
      E.tbSb = { id: q.id, c: a[1] };
    }
