// One rule for whatever a click or a tap opens (observation 451; the owner, 21 December 2026: "When a user clicks on something, if the
// user clicks somewhere outside of that window, somewhere on the screen, or clicks on a different icon, the previous should go away ...
// It should be seamless, like any other application"; chosen "Work panels stay"). A menu, a list, a card, a pop-up, a bar's panel, a
// sheet, a tile's three dots, a filter's list or a chart's card, on a computer, a phone and a tablet alike:
//   - a press anywhere outside it shuts it (a pointer's press, a finger's touch, the pen's), also outside the page's own root;
//   - a press on another key shuts it as that key opens its own: opening one shuts the one open before;
//   - its own opener keeps its press (its own click toggles it), and what was opened from inside it stays with it (a list in Settings);
//   - a new address shuts them all, the windows apart (each shuts as its own act says) and what says `stay`: its place draws itself again
//     for the new address (the show's Transitions and Options, as an arrow leads to the next slide; step FX5);
//   - a window that stands over the page with its veil (observation 457: "whenever there is a pop-up or a window, when I click outside of
//     that pop-up or anywhere on the screen, it should go away") is handed here as `win`: opening it shuts nothing under it; a press
//     anywhere outside its card, its veil included, let go where it began (a drag shuts nothing), shuts that one window and what was opened from inside it, never the window under it,
//     and never reaches the page under the veil.
// "Keep and close" (the owner's choice for 457): a field being typed in gives its words first; `shut` is then the place's own: what was
// changed of a thing that is there and can be taken back is kept, and the place's Undo (or the note's: PORTAL.shell.kept) takes it back;
// what a window only offers to do (make, bring in, delete, restore, place what is picked) is done by its button alone, so there a press
// outside is its Cancel. Nothing is asked.
// The editing screen's right panel and the Ask Madav side panel are work panels: they are never handed here and close with their ×.
// The Colours window keeps its own way (its backdrop is Cancel): a press on it or inside it shuts nothing under it.
//
// Escape (the audit EN1's finding, observations 457 and 459): a key no place answered itself (stopped, prevented, or its own thing shut)
// shuts the last thing open, that one alone, by its `esc` where it hands one (a window's Cancel: Escape keeps nothing), else by its
// `shut`; a search field with words in it is cleared first, as the browser does; the opener takes the focus again.
//
//   PORTAL.away.open(box, { by, of, win, stay, shut, esc })   box: what opened (anything in the page or inside a view's root; a window: its card); by: its
//                                         opener, or a list of them (one may be a function that gives what it is as the press comes);
//                                         a function's things are its own ground: what a key on them opens stays with it (the band's rail); of: where it stands
//                                         when no key opened it (a right click's menu);
//                                         win: a window over the page; stay: a new address leaves it open; shut(): the place's own way of shutting it, asked once by the rule
//   PORTAL.away.done(box)                 the place shut it itself: the rule lets it go (a box taken out of the page is let go anyway)
//   PORTAL.away.all()                     shut everything open
//   PORTAL.away.held()                    how many stand open
//   PORTAL.away.last()                    the last thing open (its box), or nothing
//   PORTAL.away.depth(list, holds)        pure: the last entry of the list that `holds` says yes to, else -1
(function () {
  var PORTAL = window.PORTAL = window.PORTAL || {};
  if (PORTAL.away && PORTAL.away.open) return;
  var A = PORTAL.away = {}, S = [];      // what stands open, the first opened first: each one opened from inside the one before
  A.depth = function (list, holds) { for (var i = list.length - 1; i >= 0; i--) if (holds(list[i])) return i; return -1; };
  // ---- the page (below this line the rule asks the browser)
  function inside(n, box) { for (; n; n = n.assignedSlot || n.parentNode || n.host) if (n === box) return true; return false; }      // what is handed to a slot stands where its slot stands (a chart's options in its window, step EN7)
  function modal(n) { return !!(n && n.getAttribute && (n.getAttribute("aria-modal") === "true" || (n.classList && n.classList.contains("pz-back")))); }
  function byOf(e) { return e.by.reduce(function (l, b) { return l.concat(typeof b === "function" ? b() : b); }, []).filter(Boolean); }
  // opened from inside the box of `e`, or from its own ground (what its `by` gives as a function)
  function from(e, l) { return l.some(function (b) { return inside(b, e.box) || e.by.some(function (g) { return typeof g === "function" && [].concat(g()).some(function (n) { return !!n && inside(b, n); }); }); }); }
  function top() { return A.depth(S, function (e) { return e.win; }); }      // the last window open, else -1
  function tidy() { S = S.filter(function (e) { return e.box.isConnected; }); }
  function cut(i) { var gone = S.splice(i + 1); gone.reverse().forEach(function (e) { typed(e.box); try { e.shut(); } catch (x) {} }); }
  // a field of the box still being typed in is left, as a press elsewhere always leaves it: its `change` is heard before the box goes
  function typed(box) { var a = document.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement; if (a && a !== box && a.blur && inside(a, box)) try { a.blur(); } catch (x) {} }
  // the rest of a press that shut a window (a finger's mouse down and up, the click) is not the page's under the veil
  function eat() {
    var K = ["mousedown", "mouseup", "click"], t = 0;
    function no(ev) { if (!ev.isTrusted || (ev.type === "click" && !ev.detail)) return; ev.preventDefault(); ev.stopImmediatePropagation(); if (ev.type === "click") off(); }
    function off() { clearTimeout(t); K.forEach(function (k) { window.removeEventListener(k, no, true); }); window.removeEventListener("pointerdown", off, true); }
    K.forEach(function (k) { window.addEventListener(k, no, true); }); window.addEventListener("pointerdown", off, true); t = setTimeout(off, 400);
  }
  // a press outside the top window `e`: it shuts as the press is let go where it began, alone, with what was opened from inside it. A drag
  // (a finger that would scroll, observation 455's page behind still) is no press and shuts nothing
  function pressed(e, ev, veil) {
    function end(u) {
      window.removeEventListener("pointerup", end, true); window.removeEventListener("pointercancel", end, true);
      if (u.type !== "pointerup" || Math.abs(u.clientX - ev.clientX) + Math.abs(u.clientY - ev.clientY) > 12) return;
      tidy(); var i = S.indexOf(e); if (i < 0) return; if (veil) eat(); cut(i - 1);
    }
    window.addEventListener("pointerup", end, true); window.addEventListener("pointercancel", end, true);
  }
  A.open = function (box, o) {
    if (!box) return; o = o || {}; tidy(); A.done(box);
    var by = [].concat(o.by || []).filter(Boolean), at = by.filter(function (b) { return typeof b !== "function"; }).concat(o.of || []);
    if (!o.win) cut(Math.max(top(), A.depth(S, function (e) { return from(e, at); })));      // a window shuts nothing as it opens, and nothing opened over one shuts it
    S.push({ box: box, by: by, win: !!o.win, stay: !!o.stay, esc: o.esc || null, shut: o.shut || function () { box.remove(); } });
  };
  A.done = function (box) { S = S.filter(function (e) { return e.box !== box; }); };
  A.all = function () { tidy(); cut(-1); };
  A.held = function () { tidy(); return S.length; };
  A.last = function () { tidy(); return S.length ? S[S.length - 1].box : null; };
  if (typeof document === "undefined" || !document.addEventListener) return;
  document.addEventListener("pointerdown", function (ev) {
    tidy(); if (!S.length) return;
    var p = ev.composedPath ? ev.composedPath() : [ev.target];
    var at = A.depth(S, function (e) { return p.indexOf(e.box) >= 0 || byOf(e).some(function (b) { return p.indexOf(b) >= 0; }); });
    if (at < 0 && p.some(function (n) { return modal(n) && !S.some(function (e) { return inside(e.box, n); }); })) return;      // a window over what is open (the Colours window a list opened, a dialog) is no press elsewhere
    var w = top(); if (at >= w) { cut(at); return; }
    if (p.some(function (n) { return n.id === "said"; })) { cut(w); return; }      // what the app says at the foot stands over a window: its Undo is no press outside it (step FX19)
    pressed(S[w], ev, p.indexOf(S[w].box.parentNode) >= 0);      // on its veil the press is spent on shutting it
  }, true);
  var last = null;      // what stood last as the key went down: only that one is Escape's
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { tidy(); last = S[S.length - 1] || null; } }, true);
  window.addEventListener("keydown", function (ev) {
    var e = last; last = null; if (ev.key !== "Escape" || !e || ev.isComposing || ev.defaultPrevented) return;
    var p = ev.composedPath ? ev.composedPath() : [ev.target], f = p[0];
    if ((f && f.type === "search" && f.value) || p.some(function (n) { return modal(n) && !S.some(function (x) { return inside(x.box, n); }); })) return;
    setTimeout(function () {      // once every other listener has heard it
      tidy(); if (ev.defaultPrevented || S[S.length - 1] !== e) return; S.pop();
      try { (e.esc || e.shut)(); } catch (x) {}
      var b = byOf(e)[0], a = document.activeElement; if (b && b.isConnected && b.focus && (!a || a === document.body)) try { b.focus({ preventScroll: true }); } catch (x) {}
    }, 0);
  });
  window.addEventListener("hashchange", function () { tidy(); S.filter(function (e) { return !e.win && !e.stay; }).reverse().forEach(function (e) { A.done(e.box); typed(e.box); try { e.shut(); } catch (x) {} }); });
})();
