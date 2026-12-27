// Everything on this dashboard, Arrange Home Page, everything in a presentation: the one eye list window (plan step U15d; moved here by
// step HD1, the owner's observation 355: "the hide and close option: why is the behavior experience different than the application?";
// chosen "One shared head"). The app opens it from its bar (PORTAL.shell.eyes, templates/shell/shared.js) and a dashboard downloaded as
// HTML carries this part in its playing slice and opens the same window from its own bar: each row its icon, its name, its place (a grip
// to drag, its arrows) and its eye; Undo and Done. The window only draws and asks: what the rows are and what an eye or a move does is
// the place's (`src`): in the app kept at once, one step of that place's own Undo; in a file for the visit alone, nothing kept.
//   open(src, o)   src { title, what: "tile" | "slide", rows() -> [{ id, name, hidden, n, tab?, kind?, icon?, own? }], eye(id, on),
//                  move(id, to), undo(), canUndo() }; o { full?: true, a full-screen button (the app's), done()?: when it is shut, lang?: whose words stand in it, as the app says them (its `PORTAL.shell.lang`; a file has none) } -> the card. The window is the app's one (PORTAL.win.open)
PORTAL.eyelist = (function () {
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) { if (attrs[k] == null) continue; if (k === "text") e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function icon(paths) {
    var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    paths.forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }
  function tb(text, cls, fn) { var b = el("button", { type: "button", class: "tb" + (cls ? " " + cls : ""), text: text }); b.addEventListener("click", fn); return b; }
  var EYE_IC = { on: ["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z", "M12 15a3 3 0 1 0 0-6a3 3 0 0 0 0 6z"], off: ["M3 3l18 18", "M10.6 6.1A10.6 10.6 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3 3.6", "M6.6 6.6A17 17 0 0 0 2 12s3.6 6 10 6a10 10 0 0 0 5.4-1.6", "M9.9 9.9a3 3 0 0 0 4.2 4.2"],
    tile: ["M4 4h16v16H4z"], slide: ["M3 5h18v12H3z", "M8 21h8", "M12 17v4"],
    chart: ["M5 20V10", "M10 20V4", "M15 20v-7", "M20 20V8"], figure: ["M5 18V6l7 6 7-6v12"], table: ["M4 5h16v14H4z", "M4 10h16", "M4 15h16", "M10 5v14"], text: ["M5 6h14", "M5 11h14", "M5 16h9"], picture: ["M4 5h16v14H4z", "M4 16l5-5 4 4 3-3 4 4"] };
  var EYE_KIND = { chart: "chart", std: "chart", far: "chart", lchart: "chart", place: "chart", figure: "figure", table: "table", owntable: "table", text: "text", link: "text", picture: "picture" };
  var LINE = { tile: "The eye shows or hides a tile. Drag a tile, or use its arrows, to move it.", slide: "The eye shows or hides a slide. Drag a slide, or use its arrows, to move it." };
  function open(src, o) {
    if (!src) return; o = o || {};
    PORTAL.win.shut(".ar-card");
    var list = el("ol", { class: "sx-rows ar-rows", id: "ar-rows", "aria-label": src.title }), undoB = null, L = o.lang;
    if (L && PORTAL.kpiHost && PORTAL.kpiHost.words) L.own(list, function () { return PORTAL.kpiHost.words(); });      // a title the app made holds a person's columns (step LN1)
    // put elsewhere by the app's one drag (PORTAL.reorder, step EN10), among the rows of its own tab
    var R = PORTAL.reorder(list, { of: ".ar-row", to: function (r) { return Array.prototype.filter.call(list.querySelectorAll(".ar-row"), function (x) { return x.getAttribute("data-tab") === r.getAttribute("data-tab"); }); },
      land: function (keys, to, after) { var T = src.rows().map(function (t) { return t.id; }), i = T.indexOf(keys[0]), j = PORTAL.reorder.put(T, keys, to, after).indexOf(keys[0]); if (i !== j) { src.move(keys[0], j); paint(); } } });
    function paint(focus) {
      list.textContent = ""; var T = src.rows() || [], tabs = T.some(function (t) { return t.tab; }), tab = null;
      T.forEach(function (t, i) {
        if (tabs && t.tab !== tab) { tab = t.tab; list.appendChild(el("li", { class: "ar-tab", role: "presentation" }, [el("span", { translate: tab ? "no" : null, text: tab || "Main" })])); }
        var mates = T.filter(function (x) { return (x.tab || "") === (t.tab || ""); }), k = mates.indexOf(t);
        var nm = L && !t.own ? L.t(t.name, true) : t.name, told = function (s) { return L ? L.say(s, nm) : s; };      // a button's name holds the tile's as it reads beside it
        var up = el("button", { type: "button", class: "ib ar-up", title: "Move up", "aria-label": told("Move " + nm + " up") }, [icon(["M12 19V5", "M6 11l6-6 6 6"])]);
        var dn = el("button", { type: "button", class: "ib ar-dn", title: "Move down", "aria-label": told("Move " + nm + " down") }, [icon(["M12 5v14", "M6 13l6 6 6-6"])]);
        up.disabled = k <= 0; dn.disabled = k < 0 || k >= mates.length - 1;
        up.addEventListener("click", function () { R.step(row, -1); }); dn.addEventListener("click", function () { R.step(row, 1); });
        var eye = el("button", { type: "button", class: "ib ar-eye", "aria-pressed": String(!t.hidden), title: t.hidden ? "Hidden: show it" : "Shown: hide it", "aria-label": told((t.hidden ? "Show “" : "Hide “") + nm + "”") }, [icon(t.hidden ? EYE_IC.off : EYE_IC.on)]);
        eye.addEventListener("click", function () { src.eye(t.id, !!t.hidden); paint(t.id); });
        var ic = el("span", { class: "ar-ic", "aria-hidden": "true" }, [t.icon ? t.icon : icon(EYE_IC[EYE_KIND[t.kind]] || EYE_IC[src.what] || EYE_IC.tile)]);
        var row = el("li", { class: "sx-row ar-row" + (t.hidden ? " off" : ""), "data-key": t.id, "data-tab": t.tab || "" }, [
          el("span", { class: "pz-grip", "aria-hidden": "true" }, [icon(["M9 6h.01", "M15 6h.01", "M9 12h.01", "M15 12h.01", "M9 18h.01", "M15 18h.01"])]), ic,
          src.what === "slide" ? el("small", { class: "ar-num", text: String(t.n) }) : null,
          el("b", { class: "ar-n", translate: t.own ? "no" : null, text: t.name, title: t.name }), t.hidden ? el("span", { class: "ar-hid", text: "Hidden" }) : null, up, dn, eye]);
        list.appendChild(row);
      });
      if (undoB) undoB.disabled = !(src.canUndo && src.canUndo());
      if (focus) { var f = list.querySelector('.ar-row[data-key="' + focus + '"] .ar-eye'); if (f) f.focus(); }
    }
    paint();
    undoB = tb("Undo", "", function () { if (src.undo) src.undo(); paint(); }); undoB.id = "ar-undo"; undoB.disabled = !(src.canUndo && src.canUndo());
    var d = tb("Done", "pz-go", function () { w.close(); }), w; d.id = "ar-done";
    w = PORTAL.win.open({ title: src.title, line: LINE[src.what] || LINE.tile, cls: "up-card sx-card ar-card", attrs: { "data-eyes": src.what || "tile" }, body: list, foot: [undoB, d], full: o.full ? { key: "eyes", id: "ar-full" } : null, closed: o.done });
    d.focus(); return w.el;
  }
  return { open: open, ICON: EYE_IC };
})();
