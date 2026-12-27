// One menu for the whole app (step EN2, observation 459; the owner: "I want one engine for similar objects that is used across", and on
// this row "Make menus one"): the box, its lines, its placing and its keys, for every menu, dropdown and list that opens from a key, on a
// slide, on a dashboard, in the Data Factory and round them, and in a downloaded file (engine/build/slice.py). A place says what its lines
// are and what each does; it builds no box, places none and hears no key of its own. Shutting it is the one rule PORTAL.away
// (templates/away.js). Three habits, the same everywhere:
//   - the arrow keys walk its lines and go round (Home and End: the first, the last); a grid of tiles by its columns with Up and Down;
//   - it stands under its key; with no room there, over it; it never covers it, and is as low as the room needs, scrolling itself;
//   - a press elsewhere or Escape shuts it, and Escape gives its key the focus again.
//
//   PORTAL.menu.open(o) -> the menu standing: { el, by, shut(back), sit() }, or null (its own key pressed again: it is shut)
//     o.by      the key it opens from, or a list of them (the first is the one that says it is open); a second open from it shuts it
//               (`again: true`: it is opened anew, its lines changed)
//     o.at      where it stands by, when that is not its key: a thing of the page, a function giving one, or a point { x, y } (a right click)
//     o.of      where it stands when no key opened it (PORTAL.away's `of`)
//     o.rows    its lines: see `row`; a node as it is; null a divider; { head } a heading
//     o.box     a box made already (`PORTAL.menu.box`, a gallery), in place of cls, id, role, label and rows
//     o.cls, o.id, o.role ("menu"), o.label, o.line (a class every line wears)
//     o.host    where it is put (document.body): its styles are that root's
//     o.side    "end": its right edge on its key's (else its left edges line up);  o.gap (6);  o.max: how far right it may reach
//     o.wide    at least as wide as its key;  o.zoom: as large as its key is drawn (a controller on a slide)
//     o.focus   "field": its search field first; "none": the focus stays where it is; else the line chosen, else the first
//     o.typed   the field typed in, which keeps the focus while its words' list stands (the phrase box): the arrows light a line there,
//               Enter and Tab take the one lit
//     o.own     its stylesheet may say where it stands on a phone or a tablet (Settings: a window from the foot, a card in the middle)
//     o.walk    false: a small card (words, a field, buttons), not a list of lines: the arrows are its fields'. The rest is the same
//     o.keys    a key pressed in it goes on to the page once its own fields had it (the show's arrows and letters over one of its cards)
//     o.stay    a new address leaves it open (PORTAL.away's `stay`)
//     o.shut    told once it is shut, whatever shut it;  o.out: what a press elsewhere does instead (a card that keeps what was typed;
//               it shuts itself);  o.esc: what Escape does instead (its Cancel);  o.back: where the focus goes after Escape
//   PORTAL.menu.card(o)          a small card that opens from a button (step EN3, "Make cards one"): `o` as open's, with o.title (its heading)
//                                and o.kids (what it holds; an empty one is left out). It is as wide as what it holds, and where its button
//                                does not show (a phone's keys in a sheet) it stands by o.else. A press elsewhere is o.out: a card with a
//                                field keeps there what was typed; its Cancel and Escape only shut it, so nothing typed is kept
//   PORTAL.menu.box(o, kids)     the one box `.mn` with its lines, for a list that stands in something else (a phone's sheet)
//   PORTAL.menu.row(r)           one line: { k, id, ic, t, own, s, key, title, bad, on, off, dim, role, href, cls, at, pad, stay, again, fn }
//                                r.rows (step RC1): a second level, its lines or a function that answers them as it opens (what `rows` of open takes): the line wears an arrow and opens them beside the
//                                menu (under the line on a phone) at a press, a mouse that rests on it, Enter or Right; Left and Escape go back to the line, and so does a second tap of a finger on it; a line pressed there shuts them all.
//                                r.tick, r.one (step RC1): a line that is switched on or off, or one chosen of several: whether it is
//                                r.cells (step RC1): small keys side by side in place of a line, each a line's own words with its picture alone shown (the theme's circles): { cells: [row, ...], label }
//                                r.sub further words of open for it ({ cls, id, label }). o.letters: a letter leads to the next line that begins with it
//   PORTAL.menu.shut(m, back)    m: a menu's box;  PORTAL.menu.of(by): the menu standing open from a key
//   PORTAL.menu.spot(r, w, h, V, o), PORTAL.menu.step(n, i, key, o)    pure: where it stands; the line the key leads to
(function () {
  var PORTAL = window.PORTAL = window.PORTAL || {};
  if (PORTAL.menu && PORTAL.menu.open) return;
  var M = PORTAL.menu = {}, OPEN = [], EDGE = 8, LEAST = 120;
  // where a menu of w by h stands by what it opens from (r: left, top, right, bottom) in a window V { w, h }: under it, over it when
  // there is no room under it and more over it, never on it; `tall`: how high it may be there. What it opens from may leave no room on
  // either side (a thing as large as the screen, never a key): it then stands on the screen, over it
  M.spot = function (r, w, h, V, o) {
    o = o || {}; var gap = o.gap == null ? 6 : o.gap, under = V.h - EDGE - r.bottom - gap, over = r.top - gap - EDGE, up = h > under && over > under, room = up ? over : under;
    if (room < Math.min(h, LEAST)) { var t = Math.min(h, V.h - 2 * EDGE); return { x: x(), y: Math.max(EDGE, Math.min(V.h - EDGE - t, r.bottom + gap)), tall: t, up: false }; }
    var tall = Math.min(h, room); return { x: x(), y: up ? r.top - gap - tall : r.bottom + gap, tall: tall, up: up };
    function x() { return Math.max(EDGE, Math.min((o.max || V.w - EDGE) - w, o.side === "end" ? r.right - w : r.left)); }
  };
  // where a second level of w by h stands: beside the menu `b` it opens from, its first line by its own line `r`; at the left where the right has no room; with room on neither side (a phone) under that
  // line, over the menu. Never past the window
  M.side = function (r, b, w, h, V) {
    var right = b.right - 2 + w <= V.w - EDGE, left = b.left + 2 - w >= EDGE; if (!right && !left) { var p = M.spot(r, w, h, V, { gap: 0 }); p.x = Math.max(EDGE, Math.min(V.w - EDGE - w, r.left + 16)); return p; }
    var tall = Math.min(h, V.h - 2 * EDGE); return { x: right ? b.right - 2 : b.left + 2 - w, y: Math.max(EDGE, Math.min(V.h - EDGE - tall, r.top - 5)), tall: tall, up: false };
  };
  // the line a letter leads to from line i: the next one whose words begin with it, going round; null: none
  M.jump = function (says, i, ch) { ch = ch.toLowerCase(); for (var k = 1; k <= says.length; k++) { var j = (Math.max(i, -1) + k) % says.length; if (says[j].trim().toLowerCase().indexOf(ch) === 0) return j; } return null; };
  // the line a key leads to from line i of n (-1: none, the search field or nothing in hand), going round; `field`: a search field stands
  // over the lines, between the first and the last on the way up; -1: that field; `cols`: a grid's columns. null: no key of a menu's
  M.step = function (n, i, key, o) {
    o = o || {}; if (key === "Home" || key === "End") return n ? (key === "Home" ? 0 : n - 1) : null;
    var d = key === "ArrowDown" || key === "ArrowRight" ? 1 : key === "ArrowUp" || key === "ArrowLeft" ? -1 : 0; if (!d) return null; if (!n) return o.field ? -1 : null;
    if (i < 0) return d > 0 ? 0 : n - 1;
    var c = (key === "ArrowDown" || key === "ArrowUp") && o.cols > 1 ? o.cols : 1, j = i + d * c;
    if (j >= n) return i === n - 1 || c === 1 ? 0 : n - 1;
    if (j < 0) return i && c > 1 ? 0 : o.field ? -1 : n - 1;
    return j;
  };
  // ---- the page (below this line it asks the browser)
  function all(n, q) { return Array.prototype.slice.call(n.querySelectorAll(q)); }
  // in the language in use, so a menu is measured as it is read; the names of the data it lists stay as they are written: asked where the
  // menu opens (`AT`, step FX26), unless every line of it is the app's own (`o.app`: a tile's three dots)
  var AT = null;
  function words(s) { var L = PORTAL.shell && PORTAL.shell.lang; return L && L.t ? L.t(s, AT) : s; }
  function make(D, tag, cls, text) { var n = D.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function drawn(D, p) {
    if (!p || p.nodeType) return p || null; var NS = "http://www.w3.org/2000/svg", s = D.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "icon"); s.setAttribute("aria-hidden", "true");
    p.forEach(function (d) { var x = D.createElementNS(NS, "path"); x.setAttribute("d", d); s.appendChild(x); }); return s;
  }
  // r: k (its act's name, `data-do`), id, ic (an icon's paths or a drawing), t (its words; `own`: the user's own, never translated; or a
  // node), s (a note at its right; `key`: a key of the keyboard), title, bad, on (chosen: true or false where one is chosen among them),
  // off, dim (it says why when pressed), role, href, cls, at (further attributes), pad (a line under another, in pixels), stay (the menu
  // stays), again (the words of a line that asks twice: they stand on it and the menu stays, PORTAL.said.sure; `sure`: what they mean, on
  // hover), fn(event, line, at: where its menu stood, for one that opens the next in its place)
  M.row = function (r, line, D) {
    if (r && r.nodeType) return r; D = D || document; if (!r) return D.createElement("hr"); if (r.tick != null || r.one != null) r = Object.assign({}, r, { on: r.tick != null ? !!r.tick : !!r.one, role: "menuitem" + (r.tick != null ? "checkbox" : "radio") });
    if (r.cells) { var g = make(D, "div", "mn-cells"); g.setAttribute("role", "group"); if (r.label) g.setAttribute("aria-label", words(r.label)); g.setAttribute("data-cols", String(r.cells.length)); r.cells.forEach(function (q) { var c = M.row(Object.assign({}, q, { cls: "mn-cell", title: q.title || q.t }), line, D); c.setAttribute("aria-label", words(q.t)); g.appendChild(c); }); return g; }
    if (r.head != null) { var p = make(D, "p", "mn-h" + (r.cls ? " " + r.cls : ""), r.own ? r.head : words(r.head)); if (r.own) p.setAttribute("translate", "no"); return p; }
    var b = make(D, r.href ? "a" : "button", (line ? line + " " : "") + "mn-r" + (r.cls ? " " + r.cls : "") + (r.bad ? " mn-bad" : "") + (r.rows ? " mn-sub" : "") + (r.on ? " on mn-on" : "")), role = r.role || "menuitem";
    if (r.href) b.href = r.href; else b.type = "button";
    b.setAttribute("role", role); if (r.on != null && role !== "menuitem") b.setAttribute(role === "option" ? "aria-selected" : "aria-checked", String(!!r.on));
    if (r.id) b.id = r.id; if (r.k != null) b.setAttribute("data-do", r.k); if (r.title) b.title = words(r.title);
    if (r.off) b.disabled = true; if (r.dim) b.setAttribute("aria-disabled", "true"); if (r.pad) b.style.paddingLeft = r.pad + "px";
    Object.keys(r.at || {}).forEach(function (k) { if (r.at[k] != null) b.setAttribute(k, r.at[k]); });
    var ic = drawn(D, r.ic); if (ic) b.appendChild(ic);
    if (r.t && r.t.nodeType) b.appendChild(r.t); else { var w = make(D, "span", "", r.own ? r.t : words(r.t)); if (r.own) w.setAttribute("translate", "no"); b.appendChild(w); }
    if (r.s) { var s = make(D, "small", "", r.key ? r.s : words(r.s)); if (r.key) s.setAttribute("translate", "no"); b.appendChild(s); }
    b._say = typeof r.t === "string" ? (r.own ? r.t : words(r.t)) : "";
    if (r.rows && !r.dim) { b.setAttribute("aria-haspopup", "menu"); b.setAttribute("aria-expanded", "false"); b._sub = function (hand) { return second(b, r, hand); }; b.addEventListener("pointerdown", function (ev) { b._tap = ev.pointerType !== "mouse"; }); b.addEventListener("click", function (ev) { ev.stopPropagation(); var up = holds(b), d = up && up.down; if (b._tap && ev.detail && d && d.by === b) { d.shut(); return; } b._sub(!ev.detail); }); }
    else if (r.fn) b.addEventListener("click", function (ev) { ev.stopPropagation(); if (r.again && !PORTAL.said.sure(b, words(r.again), r.sure && words(r.sure))) return; var at = null; if (!r.stay) { var m = holds(b), q; while (m && m.up) m = m.up; q = m && m.el.getBoundingClientRect(); if (m) { at = { x: q.left, y: q.top }; m.shut(); } } r.fn(ev, b, at); });
    return b;
  };
  M.box = function (o, kids) {
    o = o || {}; var D = o.doc || document, b = o.box || D.createElement("div");
    if (o.box) ((o.cls || "") + " mn").split(" ").forEach(function (c) { if (c) b.classList.add(c); }); else b.className = (o.cls ? o.cls + " " : "") + "mn";
    if (o.id) b.id = o.id; if (o.role !== "") b.setAttribute("role", o.role || "menu"); var L = PORTAL.shell && PORTAL.shell.lang; if (o.label) b.setAttribute("aria-label", L && L.t && o.of && o.of.nodeType ? L.t(o.label, o.of) : words(o.label));      // its name may hold a person's: said as the thing it is of says them (step LN1)
    (kids || []).filter(function (r, i, l) { if (r) return true; for (var j = i - 1; j >= 0; j--) if (l[j]) break; return j >= 0 && j === i - 1 && l.slice(i).some(Boolean); }).forEach(function (r) { b.appendChild(M.row(r, o.line, D)); }); return b;      // a divider stands between two lines, never beside another, first or last
  };
  function tidy() { OPEN = OPEN.filter(function (m) { return m.el.isConnected; }); }
  function holds(n) { for (var i = OPEN.length - 1; i >= 0; i--) if (OPEN[i].el.contains(n)) return OPEN[i]; return null; }
  M.any = function () { tidy(); return OPEN.length > 0; };      // whether a menu or a small card stands open
  M.of = function (by) { tidy(); return OPEN.filter(function (m) { return !!by && m.by === by; })[0] || null; };
  M.shut = function (el, back) { OPEN.slice().forEach(function (m) { if (m.el === el) m.shut(back); }); };
  // a menu stands over everything of the page: the browser's top layer where it has one, so nothing it stands in cuts it (a window, a
  // tile) or draws it smaller (a slide); it stays where it was put in the page, with that root's styles
  function lift(b) { if (typeof b.showPopover !== "function") return; try { b.setAttribute("popover", "manual"); b.showPopover(); } catch (e) { b.removeAttribute("popover"); } }
  function seen(n) { return !!n.getClientRects().length; }
  function linesOf(b) { return all(b, "button:not(:disabled),a[href],input:not(:disabled):not([type=search]),select,textarea,[tabindex='0']").filter(function (n) { return n.tabIndex >= 0 && seen(n); }); }
  function fieldOf(b) { return all(b, "input[type=search]").filter(seen)[0] || null; }
  function inHand(b) { var R = b.getRootNode(); return R.activeElement || null; }
  function focus(n) { if (n) try { n.focus({ preventScroll: true }); if (n.scrollIntoView) n.scrollIntoView({ block: "nearest" }); } catch (e) {} }

  // the second level of line b, open: `hand` its first line takes the focus (a key asked for it); there already, only that
  function second(b, r, hand) {
    var up = holds(b), m = up && up.down; if (!up) return null; if (m && m.by === b) { if (hand) focus(linesOf(m.el)[0]); return m; } if (m) m.shut(); if (b.scrollIntoView) b.scrollIntoView({ block: "nearest" });      // (its line in view in a menu that scrolls: the second level stands by it)
    m = M.open(Object.assign({ by: b, up: up, host: up.host, label: r.own ? null : typeof r.t === "string" ? r.t : null, letters: up.letters, focus: hand ? undefined : "none" }, r.sub, { rows: typeof r.rows === "function" ? r.rows() : r.rows })); if (m) up.down = m; return m;
  }
  // a mouse that rests on a line opens its second level, and shuts the one another line opened; on its way to that one it may cross other lines
  function rests(box, m) {
    var t = 0, go = function (fn, ms) { clearTimeout(t); t = setTimeout(function () { if (box.isConnected) fn(); }, ms); };
    box.addEventListener("pointerover", function (e) {
      if (e.pointerType !== "mouse") return; if (m.up) m.up.stays(); var b = e.target.closest ? e.target.closest(".mn-r") : null; if (!b || !box.contains(b)) return;
      if (b._sub) { if (!m.down || m.down.by !== b) go(function () { b._sub(false); }, m.down ? 260 : 140); else clearTimeout(t); } else if (m.down) go(function () { if (m.down) m.down.shut(); }, 260); else clearTimeout(t);
    });
    box.addEventListener("pointerleave", function () { if (!m.down) clearTimeout(t); }); m.stays = function () { clearTimeout(t); };
  }
  M.card = function (o) {
    var b0 = [].concat(o.by)[0], stood = 0;      // a button that went as its place was drawn again: the card stays where it stood
    var q = Object.assign({ walk: false, role: "dialog", label: o.title, at: function () { return b0 && seen(b0) ? b0 : (!stood++ || (b0 && b0.isConnected)) && o.else || null; } }, o,
      { cls: "mn-card " + (o.cls || ""), rows: [o.title ? make(document, "b", "mn-h", words(o.title)) : null].concat(o.kids || []).filter(Boolean) });
    if (o.box) M.box(q); return M.open(q);
  };
  M.open = function (o) {
    tidy(); var by = [].concat(o.by || []).filter(Boolean), key = by.filter(function (b) { return typeof b !== "function"; })[0] || null, was = M.of(key), pt = o.at && o.at.nodeType === undefined && typeof o.at !== "function" ? o.at : null;
    if (was) { was.shut(); if (!o.again && !pt) return null; }
    AT = o.app ? null : o.host || key; var box; try { box = o.box || M.box(o, o.rows); } finally { AT = null; } if (o.app) box.setAttribute("translate", "yes");
    var W = window, gone = false, ro = null, lit = -1, size = "", stood = false, m = { el: box, by: key, shut: shut, sit: sit, up: o.up || null, down: null, host: o.host, letters: o.letters, stays: function () {} };
    (o.host || document.body).appendChild(box);
    var s = box.style; s.position = "fixed"; s.inset = "auto"; s.margin = "0"; if (!o.own) lift(box);
    function from() { var a = typeof o.at === "function" ? o.at() : o.at || key; if (!a) return null; if (a.nodeType) return a.isConnected && seen(a) ? a.getBoundingClientRect() : null; return a.right != null ? a : { left: a.x, right: a.x, top: a.y, bottom: a.y }; }
    function sit() {
      var r = from(); if (!r || gone) return; var top = box.scrollTop, V = { w: document.documentElement.clientWidth || W.innerWidth, h: W.innerHeight };
      s.animation = "none"; s.maxHeight = ""; s.left = "0";      // measured from the window's edge: where it stood never narrows it
      if (o.wide) { s.minWidth = ""; s.minWidth = Math.max(Math.round((r.right - r.left) / (+s.zoom || 1)), parseFloat(getComputedStyle(box).minWidth) || 0) + "px"; }
      var q = box.getBoundingClientRect(), z = box.offsetWidth ? q.width / box.offsetWidth || 1 : 1, p = o.stood ? { x: o.stood.x, y: o.stood.y, tall: o.stood.h, up: false } : m.up ? M.side(r, m.up.el.getBoundingClientRect(), q.width, q.height, V) : M.spot(r, q.width, q.height, V, { gap: pt ? 0 : o.gap, side: o.side, max: o.max });      // `stood`: opened again by a place that drew itself anew, it stands where it stood, no higher than it was
      s.left = p.x / z + "px"; s.top = p.y / z + "px"; var own = o.own ? box.getBoundingClientRect() : null;      // its stylesheet stands it elsewhere: its height is that one's too
      if (p.tall < q.height - 0.5 && !(own && Math.abs(own.left - p.x) + Math.abs(own.top - p.y) > 1)) { s.maxHeight = p.tall / z + "px"; if (getComputedStyle(box).overflowY === "visible") s.overflowY = "auto"; }
      box.classList.toggle("mn-up", p.up); box.scrollTop = top;
      q = box.getBoundingClientRect(); if (!o.own && Math.abs(q.left - p.x) + Math.abs(q.top - p.y) > 1) { s.left = (2 * p.x - q.left) / z + "px"; s.top = (2 * p.y - q.top) / z + "px"; }      // stood in something that is moved or scaled itself, where there is no top layer
      size = box.offsetWidth + "x" + box.offsetHeight; if (!stood) { stood = true; s.animation = ""; }      // its own way of coming in plays once, after it is measured
    }
    // the page scrolled under it: it stays by its key, and goes once its key has left the window
    function moved(e) {
      if (e && e.target && e.target.nodeType === 1 && box.contains(e.target)) return; if (!box.isConnected) { off(); return; }
      var r = pt ? null : from(); if (!r) return; if (r.bottom < 0 || r.top > W.innerHeight) shut(); else sit();
    }
    function off() { W.removeEventListener("scroll", moved, true); W.removeEventListener("resize", moved); if (o.typed) o.typed.removeEventListener("keydown", typed, true); if (ro) ro.disconnect(); }
    function shut(back) {
      if (gone) return; gone = true; if (m.down) m.down.shut(); if (m.up && m.up.down === m) m.up.down = null; off(); OPEN = OPEN.filter(function (x) { return x !== m; }); PORTAL.away.done(box); box.remove(); if (key && !pt) key.setAttribute("aria-expanded", "false");
      if (o.typed) { o.typed.setAttribute("aria-expanded", "false"); o.typed.removeAttribute("aria-activedescendant"); }
      if (o.shut) o.shut(); if (back) { var b = typeof o.back === "function" ? o.back() : o.back || key; if (b && b.isConnected !== false && b.focus) focus(b); }
    }
    function cancel() { if (o.esc) { o.esc(); if (!gone) shut(); } else shut(true); }
    // the arrows of the field that keeps the focus (`typed`): they light a line, Enter and Tab take it
    function typed(e) {
      var L = linesOf(box); if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); shut(); return; }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        var j = M.step(L.length, lit, e.key); if (j == null) return; e.preventDefault(); e.stopPropagation(); lit = j;
        L.forEach(function (b, i) { b.classList.toggle("mn-lit", i === j); b.setAttribute("aria-selected", String(i === j)); }); o.typed.setAttribute("aria-activedescendant", L[j].id); if (L[j].scrollIntoView) L[j].scrollIntoView({ block: "nearest" });
      } else if ((e.key === "Enter" || e.key === "Tab") && L[lit]) { e.preventDefault(); e.stopImmediatePropagation(); L[lit].click(); }
    }
    box.addEventListener("keydown", function (e) {
      if (gone || e.ctrlKey || e.metaKey || /^F\d/.test(e.key) || e.isComposing) return; if (!o.keys || e.key === "Escape") e.stopPropagation();      // a key pressed in a menu is the menu's: never the page's under it
      if (e.key === "Escape") { e.preventDefault(); cancel(); return; }
      if (o.walk === false) return;
      var t = e.target, F = fieldOf(box), type = t.tagName === "INPUT" ? t.type : "", mine = t.tagName === "TEXTAREA" || t.tagName === "SELECT" || /^(range|number|date|month)$/.test(type), text = type && !/^(checkbox|radio|button|color)$/.test(type);
      if (e.key === "Tab") { if (!F && box.getAttribute("role") === "listbox") shut(true); return; }
      if (e.key === "Enter" && t === F) { var f1 = linesOf(box)[0]; if (f1) { e.preventDefault(); f1.click(); } return; }
      if (mine || (text && !/^Arrow(Up|Down)$/.test(e.key))) return;
      if ((e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") && t._sub) { e.preventDefault(); t._sub(true); return; }
      if (e.key === "ArrowLeft" && m.up) { var gc = t.closest ? t.closest("[data-cols]") : null; if (!gc || linesOf(gc).indexOf(t) % +gc.getAttribute("data-cols") === 0) { e.preventDefault(); shut(true); return; } } if (e.key === "ArrowRight" && m.up && !(t.closest && t.closest("[data-cols]"))) { e.preventDefault(); return; }
      if (o.letters && e.key.length === 1 && e.key !== " " && !e.altKey) { var L1 = linesOf(box), j1 = M.jump(L1.map(function (b) { return b._say || b.textContent || ""; }), L1.indexOf(t), e.key); if (j1 != null) { e.preventDefault(); focus(L1[j1]); } return; }
      var L = linesOf(box), g = t.closest ? t.closest("[data-cols]") : null, j = M.step(L.length, L.indexOf(t), e.key, { field: !!F, cols: g ? +g.getAttribute("data-cols") : 1 });
      if (j == null) return; e.preventDefault(); focus(j < 0 ? F : L[j]);
    });
    box.addEventListener("click", function (e) { e.stopPropagation(); }); box.addEventListener("pointerdown", function (e) { e.stopPropagation(); });      // nor is a press in it
    rests(box, m); if (key && !pt) key.setAttribute("aria-expanded", "true");
    if (o.typed) { o.typed.setAttribute("aria-expanded", "true"); o.typed.addEventListener("keydown", typed, true); }
    if (o.zoom && key && key.offsetWidth) { var k = key.getBoundingClientRect().width / key.offsetWidth; if (Math.abs(k - 1) > 0.02 && box.hasAttribute("popover")) s.zoom = k; }
    sit(); OPEN.push(m);
    PORTAL.away.open(box, { by: by, of: o.of, stay: o.stay, shut: function () { if (o.out) o.out(); else shut(); }, esc: cancel });
    W.addEventListener("scroll", moved, true); W.addEventListener("resize", moved);
    if (W.ResizeObserver) { ro = new W.ResizeObserver(function () { if (!box.isConnected) off(); else if (size !== box.offsetWidth + "x" + box.offsetHeight) sit(); }); ro.observe(box); }      // its lines grew or went (a search, a line that opens a short list): it stands by its key still
    if (o.focus !== "none" && !o.typed) {
      // the search field where asked; the line chosen in a list of choices; else the first line
      var F0 = o.focus === "field" ? fieldOf(box) : null, L0 = linesOf(box), role = L0[0] && L0[0].getAttribute("role"), on = /^(option|menuitemradio)$/.test(role || "") ? L0.filter(function (n) { return n.getAttribute("role") === role && n.classList.contains("on"); })[0] : null; focus(F0 || on || L0[0]);
    }
    return m;
  };
})();
