// The sorter (PORTAL.sorter; docs/plan-editor.md, step S12b; the owner's observations 27 and 28: "it goes inside, and it shows all the
// slides"; "keep the user experience like a presentation program, where the user can select multiple slides and delete, with the capability to
// undo"). One component of the app: a page of tiles, each with its content drawn small and its name under it, in order. A click opens
// a tile; Ctrl (or the Command key) and a click choose one more or let it go, Shift and a click take the run; what is chosen wears a
// ring in the brand colour and is counted on the page's line. A tile is dragged to another place (Alt and an arrow by the keys;
// what is chosen goes together), its three dots open its menu, and the keys act on what is chosen: Delete, Ctrl+D, Ctrl+C, Ctrl+V,
// Ctrl+A, Ctrl+Z and Ctrl+Y; Escape lets go. The line says what was just done, with its Undo.
//
// It owes nothing to slides or presentations: a place hands it a description and is told what was asked for; it keeps nothing and
// holds no rule of what a tile is. So a dashboard's tiles, a folder's documents or a theme's pages can stand on it later.
//
//   PORTAL.sorter(host, desc) -> { paint(), chosen() -> keys, choose(keys), focus(), destroy() }
//   PORTAL.sorter.pick(order, sel, anchor, key, { ctrl, shift }) -> { sel, anchor, open }     the one rule of selection (the editing
//                                                                                              screen's strip chooses by it too)
//
//   desc.label            what the list is, for a screen reader
//   desc.items()          -> [{ key, name, own (the user's own words: never put into another language), href, n (its number), mark (a
//                             word beside its name), note (said under the pointer), wait (words where it has no content yet),
//                             draw(width) -> its small drawing (a node) or nothing, cls, can: { choose, move, menu } }]
//   desc.can              whether anything may be changed here (false: tiles that open, nothing else)
//   desc.open(key, e)     a click on a tile (without it, the tile's own address is followed)
//   desc.order(keys, went)   a tile was put elsewhere: every key that can move, in the new order; `went`: those moved
//   desc.menu(key, keys)  -> [{ k, name, icon: [paths], fn, bad, on, keys (its key, as printed) } | { head: words }]: the three dots of a tile (`keys`: every tile
//                            chosen when the tile is among them, else the tile alone)
//   desc.keys             { del(keys), dup(keys), copy(keys), paste(after), undo(), redo() }: what the keys ask for (each optional)
//   desc.add              [{ id, name, note, icon: [paths], fn }]: dashed tiles at the end, which make something new (or a function that
//                         gives them, asked each time the tiles are drawn: what can be made may follow what stands there)
//   desc.line()           -> { text, was, at, undo(), redo() } what was just done (the page's line says it for a while, with the way
//                            back), or nothing
//   desc.words            [one, many]: what the tiles are called on the line ("slide", "slides")
//   desc.cls              a class more for the grid
//
// Its look is the block "the sorter" at the end of templates/styles/portal.css (it is drawn inside a view's own root). In a downloaded
// file it shows the tiles and opens them; everything that changes something stands between the marks the file leaves out.
(function () {
  "use strict";
  var P = window.PORTAL = window.PORTAL || {}, NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) { if (attrs[k] == null) continue; if (k === "text") e.textContent = attrs[k]; else if (k === "cls") e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function icon(paths) {
    var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "icon");
    (paths || []).forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }
  // ---- the one rule of selection, as values: `order` every key that can be chosen, in order; `sel` the keys chosen; `anchor` where a
  // run starts. Ctrl (or the Command key) and a click: that one more, or let go. Shift and a click: the run from the anchor to it.
  // A plain click chooses nothing: it opens (`open`).
  function pick(order, sel, anchor, key, e) {
    e = e || {}; sel = (sel || []).filter(function (k) { return order.indexOf(k) >= 0; });
    if (order.indexOf(key) < 0) return { sel: sel, anchor: anchor, open: !e.ctrl && !e.shift };
    if (e.shift) {
      var a = order.indexOf(anchor != null && order.indexOf(anchor) >= 0 ? anchor : sel.length ? sel[sel.length - 1] : key), b = order.indexOf(key), run = order.slice(Math.min(a, b), Math.max(a, b) + 1);
      return { sel: e.ctrl ? sel.concat(run.filter(function (k) { return sel.indexOf(k) < 0; })) : run, anchor: order[a], open: false };
    }
    if (e.ctrl) return { sel: sel.indexOf(key) >= 0 ? sel.filter(function (k) { return k !== key; }) : sel.concat([key]), anchor: key, open: false };
    return { sel: sel, anchor: key, open: true };
  }
  var DOTS = ["M5 12h.01", "M12 12h.01", "M19 12h.01"], PLUS = ["M12 5v14", "M5 12h14"];

  function sorter(host, desc) {
    desc = desc || {};
    var S = { sel: [], anchor: null, items: [], dead: false };
    var root = el("div", { cls: "so" }), line = el("div", { cls: "so-line", role: "status", "aria-live": "polite" }), grid = el("div", { cls: "so-grid" + (desc.cls ? " " + desc.cls : ""), role: "list", "aria-label": desc.label || null });
    root.appendChild(line); root.appendChild(grid); host.appendChild(root);
    function T(s) { return P.shell && P.shell.lang ? P.shell.lang.t(s) : s; }
    function can() { return !!desc.can; }
    function order() { return S.items.filter(function (it) { return !it.can || it.can.choose !== false; }).map(function (it) { return it.key; }); }
    function tileOf(key) { var hit = null; Array.prototype.forEach.call(grid.querySelectorAll(".so-tile[data-key]"), function (t) { if (!hit && t.getAttribute("data-key") === String(key)) hit = t; }); return hit; }
    function paintSel() {
      Array.prototype.forEach.call(grid.querySelectorAll(".so-tile"), function (t) { var on = S.sel.indexOf(t.getAttribute("data-key")) >= 0; t.classList.toggle("on", on); if (can()) t.setAttribute("aria-selected", String(on)); });
      paintLine();
    }
    // the page's line: how many are chosen, and what was just done with its way back
    function paintLine() {
      line.textContent = "";
      var W = desc.words || ["tile", "tiles"], said = desc.line ? desc.line() : null;
      if (S.sel.length) {
        line.appendChild(el("b", { cls: "so-count", id: "so-count", text: S.sel.length + " " + (S.sel.length === 1 ? W[0] : W[1]) + " chosen" }));
        var x = el("button", { type: "button", cls: "so-lb", id: "so-none", text: "Let go" }); x.title = T("Choose nothing (Esc)"); x.addEventListener("click", function () { choose([]); }); line.appendChild(x);
      }
      // what was just done is the message at the foot (PORTAL.said, step EN9), once: a page of slides opened later says nothing old
      if (said && said.text && !(Date.now() - (said.at || 0) > PORTAL.said.MS)) PORTAL.said.say((said.was ? said.was + ": " : "") + said.text, { key: [said.at || "", said.text, said.was || ""].join("|"), as: "slides", undo: said.undo || false, redo: said.redo });
    }
    function choose(keys) { var ord = order(); S.sel = (keys || []).filter(function (k) { return ord.indexOf(k) >= 0; }); if (!S.sel.length) S.anchor = null; paintSel(); }
    /*app<*/
    // ---- a tile's three dots: its menu (what the place gives), under the button, closed by Escape or a press beside it
    function menuOpen(btn, key) {
      if (PORTAL.menu.of(btn)) { PORTAL.menu.of(btn).shut(); return; }
      var keys = S.sel.indexOf(key) >= 0 ? S.sel.slice() : [key], list = desc.menu ? desc.menu(key, keys) || [] : [];
      if (!list.length) return;
      if (S.sel.indexOf(key) < 0 && S.sel.length) choose([]);         // the menu of a tile that is not among the chosen ones is that tile's alone
      PORTAL.menu.open({ by: btn, host: root, side: "end", cls: "so-menu", line: "so-mi", rows: list.map(function (o) {
        return o.head ? { head: o.head, cls: "so-mh" } : { k: o.k || null, bad: o.bad, on: o.on || null, ic: o.icon || el("span", { cls: "so-mgap mn-i" }), t: o.name, own: o.own, s: o.keys, key: true, fn: function () { o.fn(); } };
      }) });
    }
    // ---- put elsewhere by the app's one drag (PORTAL.reorder, step EN10): what is chosen goes together; Alt and an arrow move the tile alone
    if (desc.order) PORTAL.reorder(grid, { of: ".so-cell[data-mv]", key: function (c) { return c.getAttribute("data-mv"); }, order: desc.order,
      keys: function (c) { var k = c.getAttribute("data-mv"); return !can() ? [] : S.sel.indexOf(k) >= 0 ? S.sel.slice() : [k]; } });
    // ---- the keys: on a tile, and on the page while nothing else holds the focus
    function typing(t) { return !!t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") || t.isContentEditable); }
    function onKey(e, tileKey) {
      if (S.dead || !can() || !root.isConnected || e.defaultPrevented) return;
      var K = desc.keys || {}, ctl = e.ctrlKey || e.metaKey, k = e.key, keys = S.sel.length ? S.sel.slice() : tileKey ? [tileKey] : [];
      function did() { e.preventDefault(); e.stopPropagation(); }
      if (k === "Escape") { if (S.sel.length) { choose([]); did(); } return; }
      if (ctl && !e.shiftKey && (k === "z" || k === "Z")) { if (K.undo) { did(); K.undo(); } return; }
      if (ctl && (k === "y" || k === "Y" || (e.shiftKey && (k === "z" || k === "Z")))) { if (K.redo) { did(); K.redo(); } return; }
      if (ctl && (k === "a" || k === "A")) { did(); choose(order()); return; }
      if ((k === "Delete" || k === "Backspace") && !ctl && !e.altKey) { if (K.del && keys.length) { did(); K.del(keys); } return; }
      if (ctl && (k === "d" || k === "D")) { if (K.dup && keys.length) { did(); K.dup(keys); } return; }
      if (ctl && (k === "c" || k === "C")) { var gs = window.getSelection && window.getSelection(); if (K.copy && keys.length && (!gs || gs.isCollapsed)) { did(); K.copy(keys); } return; }
      if (ctl && (k === "v" || k === "V")) { if (K.paste) { did(); K.paste(keys.length ? keys[keys.length - 1] : ""); } return; }
      if (tileKey && !ctl && !e.altKey && (k === "ArrowLeft" || k === "ArrowRight")) {      // the arrows go from tile to tile (Shift takes the run with them)
        var ts = Array.prototype.slice.call(grid.querySelectorAll(".so-tile[data-key]")), i = ts.indexOf(tileOf(tileKey)), n = ts[i + (k === "ArrowRight" ? 1 : -1)];
        if (n) { did(); n.focus(); if (e.shiftKey) { var r = pick(order(), S.sel, S.anchor == null ? tileKey : S.anchor, n.getAttribute("data-key"), { shift: true }); S.sel = r.sel; S.anchor = r.anchor; paintSel(); } }
      }
    }
    function pageKey(e) {
      if (S.dead || !root.isConnected) { off(); return; }
      if (!root.getClientRects().length || typing(e.composedPath ? e.composedPath()[0] : e.target)) return;
      if (document.querySelector(".pz-back, #ed, .ac-box") || PORTAL.presenting()) return;      // a window, the editing screen or a presentation holds the keys
      var t = e.composedPath ? e.composedPath()[0] : e.target, inside = root.contains(t), free = !t || t === document.body || t === document.documentElement || (t.getRootNode && t.getRootNode() === root.getRootNode() && !t.closest("button, a, [tabindex]"));
      if (inside && t.closest && t.closest(".so-tile")) return;      // a tile hears its own keys
      if (inside || free) onKey(e, null);
    }
    function off() { document.removeEventListener("keydown", pageKey); }
    document.addEventListener("keydown", pageKey);
    /*>app*/

    // ---- the tiles
    function tile(it, i) {
      var able = can() && (!it.can || it.can.choose !== false), frame = el("span", { cls: "so-draw" + (it.wait ? " wait" : "") }), d = null;
      try { d = !it.wait && it.draw ? it.draw(320) : null; } catch (x) { d = null; }
      if (d) frame.appendChild(d); else if (it.wait) frame.appendChild(el("span", { cls: "so-wait", text: it.wait }));
      var name = el("span", { cls: "so-name" }, [it.n != null ? el("small", { cls: "so-n", "aria-hidden": "true", text: String(it.n) }, it.off ? [it.off()] : []) : null, el("b", { text: it.name, translate: it.own ? "no" : null, title: it.name }), it.mark ? el("span", { cls: "pill ready", text: it.mark }) : null]);
      var t = el(it.href ? "a" : "div", { cls: "item so-tile" + (it.cls ? " " + it.cls : "") + (it.wait ? " wait" : ""), href: it.href || null, "data-key": it.key, title: it.note || null, draggable: it.href ? "false" : null }, [frame, name]);
      var cell = el("div", { cls: "so-cell", role: "listitem" }, [t]); if (it.own && PORTAL.shell && PORTAL.shell.lang) PORTAL.shell.lang.named(cell, it.name);
      t.addEventListener("click", function (e) {
        var r = pick(order(), S.sel, S.anchor, it.key, { ctrl: able && (e.ctrlKey || e.metaKey), shift: able && e.shiftKey });
        if (!r.open) { e.preventDefault(); S.sel = r.sel; S.anchor = r.anchor; paintSel(); return; }
        S.anchor = r.anchor;
        if (desc.open) { e.preventDefault(); desc.open(it.key, e); }
      });
      /*app<*/
      if (can()) {
        t.addEventListener("keydown", function (e) { onKey(e, it.key); });
        if (desc.order && (!it.can || it.can.move !== false)) cell.setAttribute("data-mv", it.key);
        if (desc.menu && (!it.can || it.can.menu !== false)) {
          var mb = el("button", { type: "button", cls: "so-more", "aria-label": "More for " + (it.own || !PORTAL.shell || !PORTAL.shell.lang ? it.name : PORTAL.shell.lang.t(it.name)), title: "More", "aria-haspopup": "menu", "aria-expanded": "false" }, [icon(DOTS)]);
          mb.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); menuOpen(mb, it.key); });
          cell.appendChild(mb); cell.classList.add("more");
        }
      }
      /*>app*/
      return cell;
    }
    function paint() {
      if (S.dead) return;
      var had = document.activeElement && root.contains(root.getRootNode().activeElement) ? (root.getRootNode().activeElement.getAttribute("data-key") || "") : "";
      S.items = (desc.items ? desc.items() : []) || [];
      var ord = order(); S.sel = S.sel.filter(function (k) { return ord.indexOf(k) >= 0; });
      grid.textContent = "";
      S.items.forEach(function (it, i) { grid.appendChild(tile(it, i)); });
      (can() ? (typeof desc.add === "function" ? desc.add() : desc.add) || [] : []).forEach(function (a) {
        var b = el("button", { type: "button", cls: "item add so-add", id: a.id || null, title: a.note || null }, [el("span", { cls: "so-draw add" }, [icon(a.icon || PLUS)]), el("span", { cls: "so-name" }, [el("b", {}, [a.name])])]);
        b.addEventListener("click", function () { a.fn(); });
        grid.appendChild(el("div", { cls: "so-cell", role: "listitem" }, [b]));
      });
      paintSel();
      if (had) { var t = tileOf(had); if (t) t.focus({ preventScroll: true }); }
    }
    paint();
    return { paint: paint, line: paintLine, chosen: function () { return S.sel.slice(); }, choose: choose, items: function () { return S.items.slice(); },
      focus: function () { var t = grid.querySelector(".so-tile[data-key]"); if (t) t.focus({ preventScroll: true }); },
      destroy: function () { S.dead = true; clearTimeout(S.saidT); /*app<*/ off(); /*>app*/ root.remove(); } };
  }
  sorter.pick = pick;
  P.sorter = sorter;
})();
