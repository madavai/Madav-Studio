// The row of tabs at the foot of a sheet (step MS1a, decisions 9616 to 9631; the owner, 23 December 2026: "within the data source, we have
// different tabs"; the brief: "the tabs stand at the foot of the sheet, as in the best spreadsheet program"). One small file, called by the
// page that shows the sheet. It is handed names and what may be done and tells the page what was asked; it knows nothing of a data source,
// keeps nothing and reads no row. A name is typed where it stands by the one rule (PORTAL.inplace), a list is the one menu (PORTAL.menu).
//
// The tabs wear the house's own tabs (`wg-tabs`, `wg-tab`: a dashboard's), in one row that scrolls; its keys are the house's icon button.
//
//   PORTAL.sheetTabs(o) -> the row's element, or null where there is nothing to show (one tab, and nothing may be added)
//     o.tabs    [{ id, name, note (words about it, said on hover and to a screen reader; "" for none) }] in their order
//     o.at      the id of the tab in hand
//     o.edit    whether the tabs may be changed: renamed in place (pressed twice, F2), moved by dragging (PORTAL.reorder), copied, taken out, one added
//     o.label   what the row is, for a screen reader
//     o.icon(paths) -> a drawing, the page's own maker of an icon
//     o.pick(id, byKey)      a tab pressed (never the one in hand); `byKey`: by Enter or Space, so the page gives the tab in hand the focus again
//                            -> false where the page does not open it (it said why)
//     o.focus   the tab in hand takes the focus as the row is drawn (after a tab was opened by the keys)
//     o.add(), o.copy(id), o.out(id), o.move(id, to: its new place from 0)
//     o.rename(id, name) -> "" where it is kept, else the words that say why not (said by the page)
//     o.said(words)          something to tell the reader (an empty name)
//   One tab: no row of tabs; where `o.edit` and `o.add`, the small plus alone.
//   The keys, on a tab: Left and Right (Home, End) go to its neighbours, Enter or Space takes it; where `o.edit`, F2 names it, Alt with an
//   arrow moves it, Delete takes it
//   out, and the menu key or a right click opens its acts. The arrows at its ends stand only while the tabs do not fit; the list beside them
//   names every tab.
(function () {
  var P = window.PORTAL = window.PORTAL || {};
  function h(tag, at, kids) {
    var e = document.createElement(tag), k;
    for (k in at || {}) { if (at[k] == null) continue; if (k === "text") e.textContent = at[k]; else e.setAttribute(k, at[k]); }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(c); });
    return e;
  }
  var IC = { prev: ["M15 6l-6 6 6 6"], next: ["M9 6l6 6-6 6"], all: ["M4 7h16", "M4 12h16", "M4 17h16"], add: ["M12 5v14", "M5 12h14"], name: ["M5 7h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z", "M7.5 10v4", "M11 12h6"],
    copy: ["M9 9h11v11H9z", "M5 15H4V4h11v1"], out: ["M6 6l12 12", "M18 6L6 18"], left: ["M19 12H5", "M11 6l-6 6 6 6"], right: ["M5 12h14", "M13 6l6 6-6 6"], more: ["M6 9l6 6 6-6"] };
  // a second press on the same tab within the time of a double click names it: the first press may have drawn the row again (it opened the
  // tab), so the two presses are counted here and never by the element pressed
  var PRESS = { id: "", at: 0, name: "" }, TWICE = 500, SOON = 1500;      // `name`: the tab pressed twice before its row was drawn again, named once it is
  P.sheetTabs = function (o) {
    var tabs = Array.isArray(o.tabs) ? o.tabs : [], many = tabs.length > 1, edit = !!o.edit, icon = o.icon;
    if (!many && !(edit && o.add)) return null;
    var key = function (b, t, paths, fn, cls) { var x = h("button", { type: "button", class: "ib stb-key" + (cls ? " " + cls : ""), title: t, "aria-label": t }, [icon(paths)]); x.addEventListener("click", fn); return x; };
    var add = edit && o.add ? key(null, "Add a tab", IC.add, function () { o.add(); }, "stb-add") : null; if (add) add.id = "ds-tab-add";
    var row = h("div", { class: "stb", id: "ds-tabs" });
    if (!many) { row.classList.add("stb-one"); row.appendChild(add); return row; }
    var run = h("div", { class: "wg-tabs stb-run", role: "tablist", "aria-label": o.label || "Tabs" }), els = {}, naming = false;
    var at = function (id) { for (var i = 0; i < tabs.length; i++) if (tabs[i].id === id) return i; return -1; };
    function name(t) { if (!edit || !o.rename || naming) return; var b = els[t.id], n = b.querySelector(".stb-n"); naming = true;
      P.inplace.edit(n, { was: t.name, max: 60, label: "Name of the tab", cls: "stb-in", id: "ds-tab-name", keep: function (v) { var why = o.rename(t.id, v); if (why && o.said) o.said(why); return !why; },
        empty: function () { if (o.said) o.said(P.inplace.needs(t.name)); }, done: function () { naming = false; } }); }
    function acts(t, by, pt) {
      var i = at(t.id), rows = [o.rename ? { id: "ds-tab-rename", ic: IC.name, t: "Rename", key: "F2", fn: function () { name(t); } } : null, o.copy ? { id: "ds-tab-copy", ic: IC.copy, t: "Copy", fn: function () { o.copy(t.id); } } : null,
        o.move && i > 0 ? { id: "ds-tab-left", ic: IC.left, t: "Move left", fn: function () { o.move(t.id, i - 1); } } : null, o.move && i < tabs.length - 1 ? { id: "ds-tab-right", ic: IC.right, t: "Move right", fn: function () { o.move(t.id, i + 1); } } : null,
        o.out ? { id: "ds-tab-out", ic: IC.out, t: "Take out", bad: true, fn: function () { o.out(t.id); } } : null].filter(Boolean);
      if (rows.length) P.menu.open({ by: by, at: pt || null, cls: "menu stb-menu", label: "The tab " + t.name, rows: rows });
    }
    tabs.forEach(function (t, i) {
      var on = t.id === o.at, b = h("div", { class: "wg-tab stb-tab" + (on ? " on" : "") + (t.note ? " stb-noted" : ""), role: "tab", "aria-selected": on ? "true" : "false", tabindex: on ? "0" : "-1", "data-tab": t.id, translate: "no", title: t.note ? t.name + ": " + t.note : t.name },
        [h("span", { class: "stb-n", text: t.name }), t.note ? h("i", { class: "stb-note", "aria-label": t.note }) : null]);
      els[t.id] = b; run.appendChild(b);
      b.addEventListener("click", function () {
        if (naming) return;
        // `stay`: the page did not open the tab at the first press (cells not saved): a name touches no cell, so the second press names it where it stands (F129)
        var twice = edit && PRESS.id === t.id && Date.now() - PRESS.at < TWICE, stay = twice && !on && PRESS.stay; PRESS = twice ? { id: "", at: Date.now(), name: on || stay ? "" : t.id } : { id: t.id, at: Date.now(), name: "" };
        if (twice && (on || stay)) { if (stay && o.said) o.said(""); name(t); } else if (!on && !twice) PRESS.stay = o.pick(t.id, false) === false;
      });
      if (edit) b.addEventListener("contextmenu", function (e) { e.preventDefault(); acts(t, b, { x: e.clientX, y: e.clientY }); });
    });
    // moved by dragging (and by Alt with an arrow): the app's one way to put a thing elsewhere in its list (PORTAL.reorder), a line where it lands
    if (edit && o.move) P.reorder(run, { of: ".stb-tab", key: function (b) { return b.getAttribute("data-tab"); }, keys: function (b) { return naming ? [] : [b.getAttribute("data-tab")]; },
      order: function (next, keys) { var to = next.indexOf(keys[0]); if (to >= 0 && to !== at(keys[0])) o.move(keys[0], to); } });
    run.addEventListener("keydown", function (e) {
      var b = e.target.closest ? e.target.closest(".stb-tab") : null; if (!b || naming || e.target !== b || e.altKey) return;      // Alt and an arrow move the tab (PORTAL.reorder)
      var i = at(b.getAttribute("data-tab")), t = tabs[i], go = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : -2;
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (t.id !== o.at) o.pick(t.id, true); return; }
      if (go > -2) { e.preventDefault(); var n = els[tabs[(go + tabs.length) % tabs.length].id]; n.focus(); n.scrollIntoView({ block: "nearest", inline: "nearest" }); return; }
      if (!edit) return;
      if (e.key === "F2") { e.preventDefault(); name(t); } else if (e.key === "Delete" && o.out) { e.preventDefault(); o.out(t.id); }
      else if (e.key === "ContextMenu" || (e.key === "F10" && e.shiftKey)) { e.preventDefault(); acts(t, b); }
    });
    // the arrows stand only while the tabs do not fit; the tab in hand is brought into view
    var prev = key(null, "Tabs to the left", IC.prev, function () { run.scrollBy({ left: -Math.max(120, run.clientWidth * 0.6), behavior: "smooth" }); }, "stb-arr"), next = key(null, "Tabs to the right", IC.next, function () { run.scrollBy({ left: Math.max(120, run.clientWidth * 0.6), behavior: "smooth" }); }, "stb-arr");
    var all = key(null, "All tabs", IC.all, function () { P.menu.open({ by: all, cls: "menu stb-menu", label: "All tabs", rows: tabs.map(function (t) { return { id: "ds-tab-go-" + t.id, t: t.name, own: true, on: t.id === o.at, role: "menuitemradio", fn: function () { if (t.id !== o.at) o.pick(t.id); } }; }) }); }, "stb-all"); all.id = "ds-tab-all";
    function fit() { var over = run.scrollWidth > run.clientWidth + 1; prev.hidden = next.hidden = !over; if (over) { prev.disabled = run.scrollLeft <= 0; next.disabled = run.scrollLeft + run.clientWidth >= run.scrollWidth - 1; } }
    run.addEventListener("scroll", fit); if (window.ResizeObserver) new ResizeObserver(fit).observe(run);
    var more = edit && (o.rename || o.copy || o.out || o.move) ? key(null, "Change this tab", IC.more, function () { var t = tabs[at(o.at)]; if (t) acts(t, more); }, "stb-more") : null; if (more) more.id = "ds-tab-more";
    [prev, run, next, all, more, add].forEach(function (x) { if (x) row.appendChild(x); });
    setTimeout(function () { var b = els[o.at]; if (b && run.scrollWidth > run.clientWidth) run.scrollLeft = Math.max(0, b.offsetLeft - (run.clientWidth - b.offsetWidth) / 2); fit(); if (b && o.focus && b.isConnected) b.focus({ preventScroll: true });
      if (b && edit && PRESS.name === o.at && Date.now() - PRESS.at < SOON) { PRESS = { id: "", at: 0, name: "" }; name(tabs[at(o.at)]); } }, 0);
    return row;
  };
})();
