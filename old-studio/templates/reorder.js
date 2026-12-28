// One drag (PORTAL.reorder; step EN10, observation 459, row 14 of docs/briefs/EN1-audit.md; the owner: "A line everywhere"): a thing put
// elsewhere in its list, wherever a list can be put in another order, and no other file moves one by a drag of its own
// (tests/test_core_engine.py). A line between two things shows where it lands: above or below in a list, left or right among tiles. Alt
// and an arrow move it too, in every list. What is dragged follows the pointer as a faint copy and stands paler in its place; nothing
// makes way and nothing lights up. A mouse and a pen drag past five pixels. A finger drags at once by a grip where the list has one
// (`grip`), else once it has rested on the thing, so that a list still scrolls under it. Near an edge the list scrolls along; Escape
// lets go and nothing is moved. A thing moved on a canvas (an object, a guide, a tile put at a place) is no list and is not here.
//
//   PORTAL.reorder(box, o) -> { step(el, by) }     box: what holds the things, also when they are drawn again inside it
//     of        which things can be dragged (a selector); to(el) -> where they may land, elements of the box (none given: beside each other)
//     key(el)   the thing's name in the order (none given: its data-key); keys(el) -> the names that go together ([]: it stays)
//     grip      what it is dragged by (a selector); none: the whole thing, but a field in it, and what `not` names;
//               rest: true where the grip is no small handle (a tile's title): a finger rests on it first
//     order(next, keys)          the change: every name in its new order; or land(keys, to, after, at) where the place puts it itself
//     aim({ at, after, line }, el) -> the same, changed: where a drop there really puts it, and by which element the line is drawn; null: nowhere
//     step(el, by)               one place earlier or later where that is not beside the next thing; bare: an arrow alone moves it too, on its grip
//     again()                    the box as it stands after the change, where it has no id and is drawn anew; places: true where a name is only its place
//     onto { box, of, drop(key, el) }     what it may be dropped on (a folder's card)
//   PORTAL.reorder.put(order, keys, to, after) -> a new order     pure: `keys` together, before or after `to`
//   PORTAL.reorder.on() -> whether something is being dragged
//
// The place says what was moved: PORTAL.said.say(...) right after its change. A downloaded file carries this file (engine/build/slice.py).
(function () {
  "use strict";
  var P = window.PORTAL = window.PORTAL || {}, HOLD = 350, NEAR = 60, EDGE = 36, FIELD = "input,select,textarea,[contenteditable=true]", D = null;
  function arr(x) { return Array.prototype.slice.call(x); }
  function rect(n) { return n.getBoundingClientRect(); }
  function put(order, keys, to, after) {
    var go = order.filter(function (k) { return keys.indexOf(k) >= 0; }), rest = order.filter(function (k) { return go.indexOf(k) < 0; }), i = rest.indexOf(to);
    if (i < 0 || !go.length) return order.slice();
    rest.splice.apply(rest, [after ? i + 1 : i, 0].concat(go)); return rest;
  }
  // the nearest thing that scrolls round `n`, through the roots of the views
  function scroller(n) {
    for (n = n.parentNode || n.host; n && n !== document; n = n.parentNode || n.host) {
      if (n.nodeType !== 1 || n === document.body || n === document.documentElement) continue;
      var c = getComputedStyle(n); if (/auto|scroll/.test(c.overflowY) && n.scrollHeight > n.clientHeight + 1 || /auto|scroll/.test(c.overflowX) && n.scrollWidth > n.clientWidth + 1) return n;
    }
    return document.scrollingElement;
  }
  function reorder(box, o) {
    var R = { step: step };
    function key(n) { return o.key ? o.key(n) : n.getAttribute("data-key"); }
    function all() { return arr(box.querySelectorAll(o.of)).filter(function (c) { return !D || c !== D.ghost; }); }
    function to(it) { return (o.to ? o.to(it) : all()).filter(function (c) { return c !== it && (!D || c !== D.ghost); }); }
    function aimed(s, it) { return s && o.aim ? o.aim(s, it) : s; }
    function land(it, keys, s) {
      if (o.land) { o.land(keys, key(s.at), s.after, s.at); return; }
      var was = all().map(key), next = put(was, keys, key(s.at), s.after); if (next.join("\n") !== was.join("\n")) o.order(next, keys);
    }
    // ---- the keys and the small arrows: one place earlier or later; what had the focus in the thing has it again
    function step(it, by) {
      if (o.step) { o.step(it, by); return; }
      var L = to(it).concat(it).sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; }), s = L[L.indexOf(it) + by], root = box.getRootNode(), k = key(it), keys = o.keys ? o.keys(it) : [k];
      s = s && keys && keys.length ? aimed({ at: s, after: by > 0 }, it) : null; if (!s) return;
      function parts(n) { return arr(n.querySelectorAll("button,a,input,[tabindex]")); }
      var i = parts(it).indexOf(root.activeElement), at = all().indexOf(it) + by; land(it, [k], s);
      var b = box.isConnected ? box : o.again ? o.again() : box.id && root.getElementById(box.id); if (!b) return;
      var L2 = arr(b.querySelectorAll(o.of)), n = o.places ? L2[at] : L2.filter(function (c) { return key(c) === k; })[0]; if (!n) return;
      var f = i < 0 ? n : parts(n)[i]; if (f && f.disabled) f = parts(n).filter(function (x) { return x.className === f.className && !x.disabled; })[0] || parts(n)[i + 1] || parts(n)[i - 1];
      if (f) f.focus({ preventScroll: true });
    }
    box.addEventListener("keydown", function (e) {
      if (!/^Arrow/.test(e.key) || e.ctrlKey || e.metaKey || e.shiftKey || !(e.altKey || o.bare && e.target.closest(o.grip))) return;
      var it = e.target.closest(o.of); if (!it || !box.contains(it) || e.target.matches("select,textarea,[contenteditable=true],input:not([type=checkbox])") || (!o.step && !to(it).length)) return;
      e.preventDefault(); e.stopPropagation(); step(it, /Left|Up/.test(e.key) ? -1 : 1);
    });
    // ---- the drag
    box.addEventListener("pointerdown", function (e) {
      if (D || e.button > 0 || e.isPrimary === false) return;
      var g = e.target.closest(o.grip || o.of), it = g && g.closest(o.of); if (!it || !box.contains(it) || (!o.grip && e.target.closest(FIELD + (o.not ? "," + o.not : "")))) return;
      var keys = o.keys ? o.keys(it) : [key(it)], finger = e.pointerType === "touch"; if (!keys || !keys.length) return;
      D = { it: it, keys: keys, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, id: e.pointerId, wait: finger && (!o.grip || o.rest), dim: [] };
      if (D.wait) D.t = setTimeout(function () { D.wait = false; lift(); }, HOLD);
      hear(true);
    });
    box.addEventListener("touchmove", function (e) { if (D && !D.wait && e.cancelable) e.preventDefault(); }, { passive: false });      // a finger that drags does not scroll
    box.addEventListener("dragstart", function (e) { var it = e.target.closest && e.target.closest(o.of); if (it && !e.target.closest(FIELD)) e.preventDefault(); });      // never the browser's own drag of a link or a picture
    box.addEventListener("selectstart", function (e) { if (D) e.preventDefault(); });
    box.style.webkitTouchCallout = "none";
    var HEAR = { pointermove: move, pointerup: up, pointercancel: up, keydown: esc, contextmenu: menu, blur: up };
    function hear(on) { Object.keys(HEAR).forEach(function (k) { window[on ? "addEventListener" : "removeEventListener"](k, HEAR[k], true); }); }
    function lift() {
      var it = D.it, r = rect(it), g = PORTAL.shell && PORTAL.shell.lang ? PORTAL.shell.lang.like(it.cloneNode(true), it) : it.cloneNode(true);      // a drag begins: whatever waited on this press lets go, as when the browser drags
      D.on = true; document.dispatchEvent(new Event("pointercancel")); if (getSelection) getSelection().removeAllRanges();
      g.removeAttribute("id"); g.setAttribute("aria-hidden", "true");
      g.style.cssText += ";position:fixed;margin:0;left:0;top:0;width:" + r.width + "px;height:" + r.height + "px;opacity:.85;z-index:99;transition:none;animation:none;box-shadow:var(--shadow-float,var(--shadow))";
      all().forEach(function (c) { if (c === it || D.keys.indexOf(key(c)) >= 0) { D.dim.push([c, c.style.opacity]); c.style.opacity = ".45"; } });
      it.parentNode.appendChild(g); var q = rect(g); D.ghost = g; D.gx = r.left - q.left; D.gy = r.top - q.top;
      // over everything, so that nothing under the pointer answers it: the line
      D.veil = document.body.appendChild(document.createElement("div")); D.veil.style.cssText = "position:fixed;inset:0;z-index:2147483647;cursor:grabbing";
      D.line = D.veil.appendChild(document.createElement("i")); D.line.className = "ro-line"; D.line.style.cssText = "display:none;position:fixed;border-radius:3px;background:var(--acc)";
      if (o.onto) o.onto.box.classList.add("fd-dragging");
      D.sc = scroller(it); D.max = [D.sc.scrollWidth - D.sc.clientWidth, D.sc.scrollHeight - D.sc.clientHeight];
      (function roll() {
        if (!D) return; var r = D.sc === document.scrollingElement ? { left: 0, top: 0, right: innerWidth, bottom: innerHeight } : rect(D.sc);
        function by(p, a, b) { return p < a + EDGE ? -8 : p > b - EDGE ? 8 : 0; }
        var x = by(D.x, Math.max(0, r.left), Math.min(innerWidth, r.right)), y = by(D.y, Math.max(0, r.top), Math.min(innerHeight, r.bottom)), a = D.sc.scrollLeft, b = D.sc.scrollTop;
        if (x || y) { D.sc.scrollLeft = Math.min(D.max[0], a + x); D.sc.scrollTop = Math.min(D.max[1], b + y); if (a !== D.sc.scrollLeft || b !== D.sc.scrollTop) look(); }
        requestAnimationFrame(roll);
      })();
      look();
    }
    function move(e) {
      if (e.pointerId !== D.id) return; D.x = e.clientX; D.y = e.clientY; var far = Math.hypot(D.x - D.x0, D.y - D.y0);
      if (!D.on) { if (D.wait ? far > 8 : far >= 5) { if (D.wait) end(); else { D.went = true; lift(); } } return; }
      D.went = D.went || far >= 5; look();
    }
    // what the pointer is over: something it may be dropped on, else the nearest thing it may stand beside, and the line between the two
    function look() {
      D.ghost.style.transform = "translate(" + (D.gx + D.x - D.x0) + "px," + (D.gy + D.y - D.y0) + "px)";
      var x = D.x, y = D.y, on = null, best = null, near = Infinity, it = D.it, st = D.line.style;
      function inside(r) { return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }
      if (o.onto) {
        arr(o.onto.box.querySelectorAll(o.onto.of)).forEach(function (c) { if (inside(rect(c))) on = c; });
        if (on !== D.over) { if (D.over) D.over.classList.remove("fd-over"); if (on) on.classList.add("fd-over"); D.over = on; }
      }
      var L = on ? [] : to(it).filter(function (c) { return D.keys.indexOf(key(c)) < 0; }).map(function (c) { return [c, rect(c)]; }).filter(function (c) { return c[1].width && c[1].height; });
      L.forEach(function (c) { var r = c[1], d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)); if (d < near) { near = d; best = c; } });
      var B = rect(box); if (!best || (near > NEAR && !inside(B))) { D.spot = null; st.display = "none"; return; }
      // a tile when something stands beside it, or when it leaves room for one; else a row of a list
      function beside(r, q) { return Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > Math.min(r.height, q.height) / 2 && (q.left >= r.right - 2 || q.right <= r.left + 2); }
      var r = best[1], tile = r.width < B.width * .6 || L.some(function (c) { return beside(r, c[1]); }) || beside(r, rect(it));
      var s = D.spot = aimed({ at: best[0], after: tile ? x > r.left + r.width / 2 : y > r.top + r.height / 2 }, it); if (!s) { st.display = "none"; return; }
      var m = s.line || s.at, q = rect(m), a = s.after, gap = 8;
      L.forEach(function (c) { var n = c[1], d = tile ? (beside(q, n) ? (a ? n.left - q.right : q.left - n.right) : -1) : a ? n.top - q.bottom : q.top - n.bottom; if (d >= 0 && d < 40) gap = d; });
      var p = (tile ? (a ? q.right : q.left) : a ? q.bottom : q.top) + (a ? gap / 2 : -gap / 2) - 1.5;
      st.display = "block"; st.left = (tile ? p : q.left) + "px"; st.top = (tile ? q.top : p) + "px"; st.width = (tile ? 3 : q.width) + "px"; st.height = (tile ? q.height : 3) + "px";
    }
    function end() {
      var d = D; D = null; clearTimeout(d.t); hear(false); if (!d.on) return d;
      d.ghost.remove(); d.veil.remove(); d.dim.forEach(function (c) { c[0].style.opacity = c[1]; });
      if (o.onto) { o.onto.box.classList.remove("fd-dragging"); if (d.over) d.over.classList.remove("fd-over"); }
      // the click that ends a drag opens nothing
      function no(e) { e.preventDefault(); e.stopPropagation(); off(); } function off() { window.removeEventListener("click", no, true); }
      window.addEventListener("click", no, true); setTimeout(off, 80);
      return d;
    }
    function up(e) {
      if (e.type === "blur" ? e.target !== window : e.pointerId !== D.id) return; var d = end(); if (!d.on || e.type !== "pointerup") return;
      if (d.menu && !d.went) { d.menu.target.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, composed: true, clientX: d.x, clientY: d.y })); return; }
      if (d.over) o.onto.drop(d.keys[0], d.over); else if (d.spot && d.went) land(d.it, d.keys, d.spot);
    }
    function esc(e) { if (e.key !== "Escape" || !D.on) return; e.preventDefault(); e.stopImmediatePropagation(); end(); }
    // a finger that rests on a thing asks for its menu as well: the menu waits, and comes if nothing was dragged
    function menu(e) { if (!D.on || !e.isTrusted) return; e.preventDefault(); e.stopImmediatePropagation(); D.menu = { target: e.composedPath()[0] }; }
    return R;
  }
  reorder.put = put;
  reorder.on = function () { return !!(D && D.on); };
  P.reorder = reorder;
})();
