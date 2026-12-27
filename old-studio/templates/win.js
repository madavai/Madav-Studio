// The one window of the app (PORTAL.win; step EN6, observation 459, the owner's row 6 of the audit: "Make windows one"). Every window over
// the page is made here, whoever asks (the shell, a view, the editing screen, Bring in, the show, a downloaded file): the page behind it
// only dimmed, its title and a line under it, its × at the corner, full screen beside the × on a large one, its buttons at the foot's
// right with the main one last; one with nothing to confirm has no foot. What it holds, its size, its words and what its buttons do
// are the place's. tests/test_core_engine.py holds that a window's veil and card are made in this file alone.
//
//   PORTAL.win.open(o) -> w
//     o.title   its name: words, or nodes            o.own    its words are the person's own (never put into another language)
//     o.line    the line under it: words, or a node (a <p> of the place's)
//     o.lead    a node before the title (a mark, a way back inside the window)
//     o.tools   nodes at the head's right, before full screen and the ×
//     o.body    a node or a list of nodes: what it holds, in one part that scrolls between the head and the foot (`w.body`)
//     o.foot    its buttons, a list of nodes or a function of `close` that gives them; the main one (the class pz-go) stands last: a list
//               that starts with it is turned round. None, or an empty list: no foot
//     o.said    a node at the foot's left: what the window says of what is chosen
//     o.full    a large window: { key (its name for the session), id, changed(on, w) }, as `full` below
//     o.cls, o.id, o.label, o.back, o.x, o.attrs   the card's classes and id, a screen reader's name (else the title), the veil's
//               classes, the ×'s id, more attributes of the card
//     o.root    where it stands (a view's root); else the page
//     o.top     it stands over everything, in the browser's top layer (the Colours window, the icons)
//     o.apart   it is not handed to the closing rule (the Colours window alone: its backdrop is its Cancel, observation 457)
//     o.out()   a press outside (observation 457, "Keep and close": the place's own); else as `esc`
//     o.esc()   the × and Escape: its Cancel; else it shuts      o.key(e)   Escape first asked of the place: true, it is answered
//     o.closed()   told once it is gone, whichever way
//   PORTAL.win.shut(selector)   the windows over the page shut, each told: all, or those that match
//   w: { el (the card), back (the veil), head, title (its <h2>), body, foot, x, close(), line(words or node), buttons(list), full }
//
// ---- the one full-screen button of a window (step WIN1 of section 17, the owner's observation 296: "across the application, any
// pop-up screen with a lot of information should have a full-screen icon on the top so the user can expand the screen"): every large
// window (one holding a grid, a list, a table or a form that can be longer than the window) asks for it; no window draws one of its own.
//
//   PORTAL.win.full(card, o) -> { button, set(on), on() }
//     card     the window's box (it is what fills the screen)
//     o.key    the window's name for the session (a window opened again in the same session comes back as it was left)
//     o.head   where the button stands (its head); else the first child of the card
//     o.before the window's × in that head: the button stands just before it; else it is the head's last
//     o.id     the button's id
//     o.changed(on) told after each change (a window that lays itself out again: the chooser's own spacing)
//
// Expanded, the card has the class `win-full` and fills the screen edge to edge as the house's galleries do in full screen: no corner, no
// border, no shadow, its padding kept (shell.css and styles/portal.css, the same rule). On a phone (640 px and narrower) the windows
// already take the screen's width: the button is not shown and the rule does not apply. Escape first brings a window in full screen back
// to its size (as the galleries did, and as a browser does with full screen), then, pressed again, closes it as the window always did
// (the coordinator's answer to WIN1, 16 December 2026). The icon stands exactly in the middle of its button (observation 298).
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = G.PORTAL = G.PORTAL || {}, SVGNS = "http://www.w3.org/2000/svg";
  var KEY = "portal.winfull";
  // the house's full-screen icon (the bar's Full screen: four corners) and the same corners turned inward
  var OUT = ["M4 9V4h5", "M20 9V4h-5", "M4 15v5h5", "M20 15v5h-5"], IN = ["M9 4v5H4", "M15 4v5h5", "M9 20v-5H4", "M15 20v-5h5"];
  var WORDS = { more: "Full screen", less: "Back to its size" }, OPEN = [], WIDE = "(min-width: 641px)";
  function wide() { try { return !G.matchMedia || G.matchMedia(WIDE).matches; } catch (e) { return true; } }
  // Escape, before the window hears it: the window in full screen that the key was pressed in (or, with nothing focused, the last one
  // opened) goes back to its size and the key goes no further; a window not in full screen closes as before
  var heard = false;      // the key is listened to only once a window has asked for its button: a page with none pays nothing
  function esc(e) {
    if (e.key !== "Escape" || e.defaultPrevented || !wide()) return;
    OPEN = OPEN.filter(function (w) { return w.card.isConnected; }); if (!OPEN.length) return;
    var path = e.composedPath ? e.composedPath() : [], loose = !e.target || e.target === document.body || e.target === document.documentElement, hit = null;
    for (var i = OPEN.length - 1; i >= 0 && !hit; i--) if (OPEN[i].on() && (path.indexOf(OPEN[i].card) >= 0 || (loose && i === OPEN.length - 1))) hit = OPEN[i];
    if (!hit) return;
    e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); hit.set(false);
  }
  function draw(paths) {
    var s = document.createElementNS(SVGNS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "win-fi");
    s.setAttribute("fill", "none"); s.setAttribute("stroke", "currentColor"); s.setAttribute("stroke-width", "1.9"); s.setAttribute("stroke-linecap", "round"); s.setAttribute("stroke-linejoin", "round");
    paths.forEach(function (d) { var p = document.createElementNS(SVGNS, "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }
  function kept() { try { var m = JSON.parse(sessionStorage.getItem(KEY) || "{}") || {}; delete m.sources; return m; } catch (e) { return {}; } }      // `sources`: the window Your data sources, deleted (step DA3b3); a value kept before is let go
  function keep(k, on) { if (!k) return; try { var m = kept(); if (on) m[k] = 1; else delete m[k]; sessionStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} }
  function full(card, o) {
    o = o || {};
    var head = o.head || card.firstElementChild || card;
    var b = document.createElement("button"); b.type = "button"; b.className = "ib win-fb"; if (o.id) b.id = o.id;
    b.setAttribute("data-win", o.key || "");
    function paint(on) {
      // in English: the page's languages put its title and name into the language in use
      var w = on ? WORDS.less : WORDS.more; b.title = w; b.setAttribute("aria-label", w); b.setAttribute("aria-pressed", String(!!on));
      b.textContent = ""; b.appendChild(draw(on ? IN : OUT));
    }
    function set(on) {
      on = !!on; card.classList.toggle("win-full", on);
      paint(on); keep(o.key, on); if (o.changed) o.changed(on);
    }
    b.addEventListener("click", function (e) { e.stopPropagation(); set(!card.classList.contains("win-full")); });
    if (o.before && o.before.parentNode === head) head.insertBefore(b, o.before); else head.appendChild(b);
    paint(false); if (o.key && kept()[o.key]) set(true);
    var api = { button: b, card: card, set: set, on: function () { return card.classList.contains("win-full"); } }; OPEN.push(api);
    if (!heard) { heard = true; G.addEventListener("keydown", esc, true); }
    return api;
  }
  // ---- the maker of a window
  var STAND = [];      // the windows that stand, the last opened last
  function mk(tag, cls, kids) { var n = document.createElement(tag); if (cls) n.className = cls; put(n, kids); return n; }
  function put(n, kids) { [].concat(kids == null ? [] : kids).forEach(function (k) { if (k) n.appendChild(typeof k === "string" ? document.createTextNode(k) : k); }); return n; }
  function holds(box, n) { for (; n; n = n.assignedSlot || n.parentNode || n.host) if (n === box) return true; return false; }      // what is handed to a slot of the window is in it (step EN7)
  function main(b) { return b.classList.contains("pz-go"); }
  function open(o) {
    o = o || {};
    var gone = false, inView = !!o.root && o.root !== document.body, w = {}, back = mk(o.top ? "dialog" : "div", (o.top ? "pz-dlg" : "pz-back") + (o.back ? " " + o.back : ""));
    var card = mk("div", "pz-card" + (o.cls ? " " + o.cls : "")), says = o.top ? back : card, h2 = mk("h2", "", o.title), mid = mk("div", "hd-m", [h2]), foot = null;
    if (o.own) h2.setAttribute("translate", "no"); if (o.id) says.id = o.id;
    if (!o.top) says.setAttribute("role", "dialog"); says.setAttribute("aria-modal", "true"); says.setAttribute("aria-label", o.label || h2.textContent);
    Object.keys(o.attrs || {}).forEach(function (k) { if (o.attrs[k] != null) card.setAttribute(k, o.attrs[k]); });
    var x = mk("button", "ib pz-x", draw(["M6 6l12 12", "M18 6L6 18"])); x.type = "button"; x.title = "Close"; x.setAttribute("aria-label", "Close"); if (o.x) x.id = o.x;
    var head = mk("div", "pz-top", [].concat(o.lead || [], mid, o.tools || [], x)), body = mk("div", "win-b", o.body);
    put(card, [head, o.body ? body : null]); back.appendChild(card);
    function close() {
      if (gone) return; gone = true; STAND = STAND.filter(function (v) { return v !== w; }); document.removeEventListener("keydown", tab, true);
      if (o.top) try { back.close(); } catch (e) {}
      back.remove(); if (P.away) P.away.done(card); if (inView && P.popMid) P.popMid.sync(); if (o.closed) o.closed();
    }
    function esc() { if (o.esc) o.esc(); else close(); }
    // the line under the title: words, or the place's own <p>; nothing takes it away
    function line(v) {
      var p = mid.querySelector(".hd-l"); if (p && p !== v) p.remove(); if (!v) return;
      if (typeof v === "string") v = mk("p", "", v); v.classList.add("hd-l"); mid.appendChild(v);
    }
    // the buttons: the place's order with the main one last, what is said at their left
    function buttons(list) {
      list = [].concat(list || []).filter(Boolean); if (list.length > 1 && main(list[0]) && !main(list[list.length - 1])) list.reverse();
      if (!list.length) { if (foot) foot.remove(); foot = w.foot = null; return; }
      if (!foot) card.appendChild(foot = w.foot = mk("div", "pz-foot"));
      foot.textContent = ""; if (o.said) { o.said.classList.add("pz-said"); foot.appendChild(o.said); } put(foot, list);
    }
    // Tab stays inside the window (never when something opened from it, a list or the Colours window, stands over it)
    function tab(e) {
      if (e.key !== "Tab" || o.top || STAND[STAND.length - 1] !== w || (P.away && P.away.last() !== card)) return;
      var F = Array.prototype.filter.call(card.querySelectorAll("button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex='-1'])"), function (n) { return n.getClientRects().length > 0; });
      var a = document.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement;
      var to = !holds(card, a) ? F[0] : e.shiftKey && a === F[0] ? F[F.length - 1] : !e.shiftKey && a === F[F.length - 1] ? F[0] : null;
      if (to) { e.preventDefault(); to.focus(); }
    }
    w.el = card; w.back = back; w.head = head; w.title = h2; w.body = body; w.x = x; w.close = close; w.line = line; w.buttons = buttons;
    line(o.line); w.foot = null; buttons(typeof o.foot === "function" ? o.foot(close) : o.foot);
    x.addEventListener("click", function (e) { e.stopPropagation(); esc(); });
    back.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || e.defaultPrevented || (P.away && P.away.last() !== card)) return;      // what was opened from inside it goes first, by the one rule
      var f = e.composedPath ? e.composedPath()[0] : e.target; if (f && f.type === "search" && f.value) { e.stopPropagation(); return; }      // a search with words in it is cleared first
      e.preventDefault(); e.stopPropagation(); if (!(o.key && o.key(e))) esc();
    });
    if (o.top) back.addEventListener("cancel", function (e) { e.preventDefault(); esc(); });
    if (inView) back.addEventListener("click", function (e) { e.stopPropagation(); });      // a press in it is not the view's
    document.addEventListener("keydown", tab, true); STAND = STAND.filter(function (v) { return v.back.isConnected; }); STAND.push(w); (o.root || document.body).appendChild(back);
    if (o.top) try { back.showModal(); } catch (e) { back.setAttribute("open", ""); }
    if (o.full) w.full = full(card, { key: o.full.key, id: o.full.id, changed: o.full.changed && function (on) { o.full.changed(on, w); }, head: head, before: x });
    if (P.away && !o.apart) P.away.open(card, { win: true, esc: esc, shut: o.out || esc });
    if (inView) { if (P.phoneSheet) P.phoneSheet.look(back); if (P.popMid) P.popMid.sync(); take(back); }
    return w;
  }
  // ---- a back arrow on a window opened from another window (observation 431, CS1: "Every page should have a back arrow"). A page has the
  // bar's Back; a window opened from a page keeps its ×. A window opened from another window wears, at the start of its head, the house's
  // icon button with the bar's back arrow, named Back: it shuts the window by its own Close (or Cancel) and shows the window it came from.
  // Two ways a window comes from another, both seen here once, never by a window of its own:
  //   - it opens while another window stands open (a chooser or the Colours window over a window): the one beneath shows again;
  //   - a place inside a window shuts that window and opens the next (Settings' rows): just before, the place
  //     says how its window opens again, `PORTAL.win.from(fn)`; the window put in the page within two seconds is given that way back.
  // On a phone and a tablet (`PORTAL.phoneNav`) every window already has the phone's back key (shell/head.js, observation 371): nothing is
  // added there, and `from` hands that key the same way back (`PORTAL.phoneSheet.from`).
  var BACK = ["M19 12H5", "M11 6l-6 6 6 6"], WINS = ".pz-back, .pz-dlg, .ac-box", HEADS = ".pz-top, .ac-head, .hd", came = null;
  function nav() { return !!(P.phoneNav && P.phoneNav.matches); }
  function from(fn) {
    came = typeof fn === "function" ? { fn: fn, at: Date.now() } : null;
    if (came && nav() && P.phoneSheet) P.phoneSheet.from = { fn: fn, at: came.at };
  }
  function cardOf(n) { return n.querySelector(":scope > .pz-card") || n; }
  function shown(n) { return n.isConnected && !n.classList.contains("rd-back") && (n.tagName !== "DIALOG" || n.open) && n.getClientRects().length > 0; }
  function others(n) { return Array.prototype.slice.call(document.querySelectorAll(WINS + ", .menu.set")).concat(STAND.map(function (w) { return w.back; })).some(function (w) { return w !== n && !n.contains(w) && shown(w); }); }
  function word(w) { var L = P.shell && P.shell.lang; return [w, L && L.t ? L.t(w) : w]; }
  function shutWin(n, card) {      // by its own Close or Cancel, else it is taken away as the house's windows are
    var ok = word("Close").concat(word("Cancel")), b = Array.prototype.filter.call(card.querySelectorAll("button"), function (x) {
      return x.offsetParent && !x.classList.contains("win-back") && ok.indexOf((x.getAttribute("aria-label") || x.title || x.textContent || "").trim()) >= 0; })[0];
    if (b) b.click(); if (!n.isConnected) return;
    if (n.tagName === "DIALOG" && n.close) n.close(); n.remove();
  }
  function take(n) {
    if (n.nodeType !== 1 || !n.matches(WINS) || n.classList.contains("rd-back")) return;
    var c0 = came && Date.now() - came.at < 2000 ? came.fn : null; came = null;
    if (nav()) return;
    var card = cardOf(n); if (!card || card._winBack) return;
    var beneath = others(n); if (!c0 && !beneath) return;      // a window opened from a page keeps its × alone
    var b = document.createElement("button"); b.type = "button"; b.className = "ib win-back"; b.title = "Back"; b.setAttribute("aria-label", "Back"); b.appendChild(draw(BACK)); card._winBack = b;
    b.addEventListener("click", function (e) { e.stopPropagation(); shutWin(n, card); if (c0) setTimeout(c0, 0); });
    function put() { var hd = card.querySelector(HEADS); if (hd && b.parentNode !== hd) hd.insertBefore(b, hd.firstChild); }
    put(); if (G.MutationObserver) new MutationObserver(put).observe(card, { childList: true, subtree: true });
  }
  function start() { if (G.MutationObserver) new MutationObserver(function (ms) { ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, take); }); }).observe(document.body, { childList: true }); }
  if (typeof document !== "undefined") { if (document.body) start(); else document.addEventListener("DOMContentLoaded", start); }
    // the windows over the page shut, each told (`closed`): all of them, or those whose veil or card matches a selector; never one in a view's
  // own root nor one in the top layer
  function shutAll(sel) { STAND.slice().forEach(function (w) { if (w.back.parentNode === document.body && w.back.tagName !== "DIALOG" && (!sel || w.back.matches(sel) || w.el.matches(sel))) w.close(); }); }
  P.win = { up: function () { return STAND.some(function (w) { return w.back.isConnected; }); }, open: open, full: full, shut: shutAll, WORDS: WORDS, from: from, views: function () { return STAND.map(function (w) { return w.back; }).filter(function (b) { return b.getRootNode() !== document && b.isConnected; }); } };
})();
