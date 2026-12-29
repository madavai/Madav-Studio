  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: headSet, HOLDON, markOf, MIC, rightOn, tileMenu
  offers on PORTAL: nothing
  uses model.js: C, D, DIM, env, LIVE, MI, root, view
  uses lines.js: chooser, isOn, keyFn, KNOW, LENS (set), OVER (set), text
  uses times.js: tmPairs
  uses kpi.js: apply, at, CARM, copy, JARM, layout, STDBY
  uses hand.js: ASKS, editOn, EDRAW, GRID, HOLD, PICK, sel, select, tileOf
  uses heads.js: copyCan, nameOf, pictureCopy, saidOf
  uses reading.js: openLines, ROWSOF
  uses several.js: inMany, manyMenu, WITH (set)
  uses on PORTAL sviews.js: sviews
  uses on PORTAL headdraw.js: headDraw
  uses on PORTAL dctl.js: dctl
  */
  // ---- a right click on a tile and on one of its marks (step PC1b, the point B16; the owner's list of the deep dive: "Right-click a tile for
  // what can be done"). No second list: a tile's lines are those of its three dots (`node._tools`, handed by quickTools; drawn by
  // PORTAL.headDraw.open, the one maker of those lines), at the pointer, by the one menu. A mark (a bar, a slice, a row's name, a pivot's
  // figure) stands before them with three of its own: Show only this, See the rows, Leave this out. What a mark names it says itself
  // (`_mk`, put on it by `press` and by a pivot's drawing), made by the engine that drew it: a chart of another source answers from there.
  // Where the dashboard is read only what changes nothing of it is offered (READS); what is left out there is held for the visit, as a
  // change in a chart's head is. A finger's long press asks the same: on the editing screen anywhere on a tile, read on a mark (elsewhere it
  // shows a figure's working, plan step TD7), and a phone's three dots hold the tile's own lines.
  var READS = { open: 1, collect: 1, web: 1, download: 1, copypic: 1, back: 1 }, HELDAT = 0;
  var MIC = { only: ["M4 5h16l-6 7.5V18l-4 2v-7.5z"], rows: ["M4 6h16", "M4 10h16", "M4 14h16", "M4 18h10"], out: ["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16", "M6.5 17.5l11-11"], cut: ["M6 15.5a2.5 2.5 0 1 0 .01 0", "M18 15.5a2.5 2.5 0 1 0 .01 0", "M7.5 16L17 4", "M16.5 16L7 4"], copy: ["M9 4h6v3H9z", "M9 5.5H6V20h12V5.5h-3"],
    with: ["M4 4h7v7H4z", "M13 13h7v7h-7z", "M16.5 4v6", "M13.5 7h6"], samew: ["M5 5h14v5H5z", "M5 14h14v5H5z"], sameh: ["M5 5h5v14H5z", "M14 5h5v14h-5z"], fill: ["M3 4v16", "M21 4v16", "M6 8h5v8H6z", "M13 8h5v8h-5z"] };
  // what a mark of the chart being drawn (KNOW) offers, worked out when it is asked: `pairs` [[grouping, member], ...] (none: a total), `rows` its lines shown, where the drawing knows them better
  function markOf(pairs, rows, by) {
    var K = by ? by[0] : KNOW, L = by ? by[1] : LENS, O = by ? by[2] : OVER, go = by ? by[3] : chooser(), me = function () {
      var ps = pairs || [], is = function (fn) { var l = LENS, o = OVER; LENS = L; OVER = O; try { return fn(); } finally { LENS = l; OVER = o; } };
      // the one member chosen of each of its groupings: the same press again takes that back, and the line says so
      // (a period, a quarter say, is chosen by the members of its date that stand in it: `tmPairs`, step CP1b)
      var raw = tmPairs(ps), alone = ps.length > 0 && !!raw && is(function () { return raw.every(function (p) { var l = [].concat(p[1]); return l.every(function (k) { return isOn(p[0], k); }) && Object.keys(p[0] === "month" ? MI : D.dims[p[0]] || {}).filter(function (k) { return isOn(p[0], k); }).length === l.length; }); });
      function ofDate(p) { return p[0] === "month" || !!(DIM[p[0]] && DIM[p[0]].tm); }
      function lines() { var F = {}, tm = []; ps.forEach(function (p) { if (DIM[p[0]] && DIM[p[0]].tm) tm.push([keyFn(K.rows || [], p[0]), String(p[1])]); else { F[p[0]] = {}; F[p[0]][p[1]] = 1; } });
        return PORTAL.dctl.keep(K.rows || ROWSOF[K.def.id] || [], C, F).filter(function (r) { return tm.every(function (t) { return String(t[0](r)) === t[1]; }); }); }
      return { name: ps.map(function (p) { return String(text(p[0], p[1], true)); }).join(" \u00b7 "), alone: alone, only: ps.length && raw ? function () { go(raw); } : null,
        rows: rows || (K && ps.length ? function (from) { openLines(lines(), this.name, null, from !== view); } : null),
        out: ps.map(function (p) { return { dim: p[0], month: ofDate(p), name: String(text(p[0], p[1], true)), key: ofDate(p) ? String(p[1]) : String((D.dims[p[0]] || [])[p[1]]) }; }) };
    };
    me.pairs = pairs || []; me.all = function (ps) { return markOf(ps, null, [K, L, O, go]); }; return me;
  }
  // the mark a press stands on, up to its tile; anywhere in a row of a list or a table, that row's
  function markAt(path, node) {
    for (var i = 0; i < path.length && path[i] !== node; i++) {
      var n = path[i]; if (n.nodeType !== 1) continue; if (n._mk) return n._mk(); if (n._mkAt) { var a = n._mkAt(path[0]); if (a) return a(); }
      // a row that names one member of each of its columns is all of them together; one with several of a column (a grid) says nothing by itself
      if (n.matches("tr,li,.rk")) { var ps = [], b = null, twice = false; Array.prototype.forEach.call(n.querySelectorAll("*"), function (x) { if (x._mk) { b = b || x._mk; x._mk.pairs.forEach(function (p) { if (ps.some(function (q) { return q[0] === p[0]; })) twice = true; ps.push(p); }); } }); if (b && !twice) return b.all(ps)(); }
    }
    return null;
  }
  // a chart as changed by its head or by a mark's line: on the editing screen kept, one step of Undo; read, held for the visit
  function headSet(it, d2, msg) {
    var i = at(it.id); if (i < 0) return; var was = layout[i], far = it.type === "far", nd = far ? Object.assign(copy(was), { kpi: copy(d2) }) : copy(d2); if (far) delete nd.std;
    else { PORTAL.sviews.PLACE.forEach(function (f) { if (was[f] != null) nd[f] = was[f]; else delete nd[f]; }); if (!nd.fx && was.fx) nd.fx = was.fx; }
    if (editOn()) { delete HOLD[it.id]; apply(function () { var j = at(it.id); if (j >= 0) layout[j] = nd; }, msg || "“" + saidOf(it) + "” was changed."); }
    else { HOLD[it.id] = nd; env.render(); }
  }
  // the chart of a tile as it stands and the engine that reads it, or null
  function chartOf(it) {
    var far = it.type === "far", now = HOLD[it.id] || it, e = far ? (it.kpi || it.std ? LIVE.eng[it.from] : null) : it.type === "kpi" && !it.kind && it.form !== "text" && !STDBY[it.id] ? LIVE.eng[view] : null, a = null;
    if (!e || !e.about || !e.put) return null; try { a = e.about(far && !now.kpi ? { std: now.std } : { kpi: far ? now.kpi : now }, true); } catch (x) { a = null; }
    return a && a.d ? { e: e, d: a.d } : null;
  }
  function leaveOut(it, x) {
    if (x.month) { PORTAL.said.say("A month is left out with the chart's own filter: the funnel in its head, or Filters in its panel.", { undo: false }); return; }
    var c = chartOf(it), r = c && c.e.put(c.d, "xf." + x.dim, ((c.d.xf || {})[x.dim] || []).concat([x.key])), had = HOLD[it.id];
    if (!r || r.why || !r.d) { PORTAL.said.say((r && r.why) || "This chart cannot be changed here.", { undo: false }); return; }
    headSet(it, r.d, "Left out of “" + saidOf(it) + "”: " + x.name + ".");
    if (!editOn()) PORTAL.said.say("Left out of this chart for now: " + x.name + ".", { here: true, undo: function () { if (had) HOLD[it.id] = had; else delete HOLD[it.id]; env.render(); } });
  }
  // the menu of one tile at a point { x, y }, with a mark's lines first (`mk`), or those of the thing in hand in it (`own`)
  function tileMenu(id, pt, mk, own) {
    /*app<*/
    if (inMany(id)) return manyMenu(pt);                             // several chosen: what is done with all of them
    var i = at(id), node = i < 0 || !GRID ? null : GRID.querySelector(':scope > [data-wg="' + id + '"]'); if (!node) return null;
    var it = layout[i], ed = editOn(), T = node._tools || { entries: [{ k: "copypic", word: "Copy as a picture" }], act: function () { pictureCopy(node, nameOf(it)); } }, ent = T.entries.filter(function (x) { return ed || READS[x.k]; }), first = (own || []).slice(), q = null;
    if (ed && copyCan(it) && ASKS && ASKS.act) { q = ent.map(function (x) { return x.k; }).indexOf("dup"); ent.splice(q < 0 ? 0 : q, 0, { k: "cut", word: "Cut", ic: MIC.cut }, { k: "copy", word: "Copy", ic: MIC.copy }); q = ent.map(function (x) { return x.k; }).indexOf("dup"); ent.splice(q < 0 ? 2 : q + 1, 0, { k: "with", word: "Choose with others", ic: MIC.with }); }
    if (mk) {
      if (mk.only) first.push({ k: "only", ic: MIC.only, t: mk.alone ? "Show all again" : "Show only this", fn: mk.only });
      if (mk.rows) first.push({ k: "seerows", ic: MIC.rows, t: "See the rows", fn: function () { mk.rows(view); } });
      if (mk.out.length && chartOf(it)) first.push(mk.out.length === 1 ? { k: "leave", ic: MIC.out, t: "Leave this out", fn: function () { leaveOut(it, mk.out[0]); } }
        : { k: "leave", ic: MIC.out, t: "Leave this out", rows: mk.out.map(function (x) { return { k: "leave1", t: x.name, own: true, fn: function () { leaveOut(it, x); } }; }) });
    }
    return PORTAL.headDraw.open(node, { entries: ent, name: nameOf(it), root: root, at: pt, first: first, act: function (k) { if (k === "with") { WITH = true; PORTAL.said.say("Press the other tiles to choose them too. A press beside the tiles ends it.", { undo: false }); } else if (k === "copy" || k === "cut") ASKS.act(k); else T.act(k); } });
    /*>app*/
  }
  var HOLDON = null;      // a finger's press that may become a hold, asked too where it chooses one more tile (`manyOn`)
  function rightOn(grid) {
    /*app<*/
    if (document.documentElement.hasAttribute("data-file")) return;
    function free() { return !PORTAL.presenting() && !PICK && !EDRAW && !CARM && !JARM; }
    grid.addEventListener("contextmenu", function (e) {
      var path = e.composedPath ? e.composedPath() : [e.target], id = tileOf(path), t = path[0]; if (e.defaultPrevented || !id || PORTAL.presenting()) return;
      if (Date.now() - HELDAT < 900 && e.isTrusted) { e.preventDefault(); return; }      // the browser's own long press, after ours
      // a field, words being marked and a link of the reader's keep the browser's own menu
      if (t.closest && t.closest("input:not([type=checkbox]),textarea,select,[contenteditable=true]")) return;
      var node = grid.querySelector(':scope > [data-wg="' + id + '"]'), mk = markAt(path, node), S = window.getSelection && window.getSelection(); if (!editOn() && ((!mk && t.closest && t.closest("a[href]")) || (S && String(S).trim() && node.contains(S.anchorNode)))) return;
      e.preventDefault(); e.stopPropagation(); if (!free()) return; WITH = false; if (editOn() && !inMany(id) && sel !== id) select(id);
      var r = t.getBoundingClientRect ? t.getBoundingClientRect() : null, key = r && !e.clientX && !e.clientY; tileMenu(id, key ? { x: r.left + 8, y: r.bottom } : { x: e.clientX, y: e.clientY }, mk);
    });
    // a finger: held on a tile without moving (a browser that says nothing of a long press has it too)
    var T = 0, X = 0, Y = 0; function off() { clearTimeout(T); T = 0; }
    grid.addEventListener("pointerdown", HOLDON = function (e) {
      off(); if (e.pointerType !== "touch" || e.isPrimary === false || !free()) return; var path = e.composedPath(), id = tileOf(path), t = path[0]; if (!id) return;
      var node = grid.querySelector(':scope > [data-wg="' + id + '"]'); if (editOn() ? t.closest(".wg-hd,.wg-size,.wg-tallh" + (grid.classList.contains("wg-free") ? "" : ",.wg-qgrip")) : !markAt(path, node)) return;      // (a tile's title in rows is the one drag's, which asks for the menu itself)
      X = e.clientX; Y = e.clientY; T = setTimeout(function () {
        T = 0; if (document.getElementById("wk-layer")) return;      // the working of a figure shows (templates/working.js): the press and the click that ends it are its own
        HELDAT = 0; t.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, composed: true, clientX: X, clientY: Y })); HELDAT = Date.now();
        var no = function (ev) { ev.stopPropagation(); ev.preventDefault(); window.removeEventListener("click", no, true); }; window.addEventListener("click", no, true);
        window.addEventListener("pointerup", function up() { window.removeEventListener("pointerup", up, true); setTimeout(function () { window.removeEventListener("click", no, true); }, 80); }, true);      // the click that ends the press is the press's
      }, 520);
    });
    grid.addEventListener("pointermove", function (e) { if (T && Math.abs(e.clientX - X) + Math.abs(e.clientY - Y) > 8) off(); }); ["pointerup", "pointercancel"].forEach(function (k) { grid.addEventListener(k, off); });
    /*>app*/
  }
