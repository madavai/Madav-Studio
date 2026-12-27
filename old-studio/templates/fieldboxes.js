// Boxes that fields stand in, as a row of the one panel (PORTAL.fieldBoxes; step PT1, the pivot table built by dragging; the owner, 23 December
// 2026: "drag, drop, click options. The user should not use their brain. It's all drag, drop, pick, choose, click"). A kind of row of PORTAL.panel
// ("boxes"), and what a row of tiles gains where it says `drag` or `finds`: never a panel of a chart's own. It knows no pivot and no chart: a place
// hands the boxes, what stands in each and what a move does, as values and functions of its own. Every chart takes it next (step CP1): which boxes
// a form has is a value of the form.
//
// Everything a drag does is also done by a press and by the keys, on a phone too (section 17's condition):
//   a mouse    drag a tile into a box, a part from box to box, up and down in one, out of them to take it away
//   a finger   the same after a long press (a short one scrolls the panel as ever); a press on a tile or a part and the place's own choice
//   the keys   on a part: Enter chooses it; Alt and the arrows move it (up and down in its box, left and right to the next box); Delete takes it out;
//              the arrows alone walk the parts. Every move is said to a screen reader in one live line of the page (`#fb-live`)
//
//   row(r, ctx, label, paint) -> the element of a row "boxes" (templates/panel.js asks it)
//     r: id, name (what a screen reader calls the row)
//        boxes   [[key, words, hint, icon paths]] in the order they stand (two to a line); or a function of the place that answers them, where
//                they change with what is chosen (a chart's boxes with its form): laid anew when they differ, at the panel's next paint
//        items(ctx, box) -> [{ id, t: its words, own: they are the reader's (never translated), icon: paths, hint }] what stands in a box, in order
//        hand(ctx) -> the id of the part in hand ("" none);  press(ctx, box, id) a part pressed (the place keeps which, by a value of its own)
//        can(ctx, what, box) -> "" or the words of why it cannot stand there (a limit, said, never silent)
//        past(ctx, what, box)      optional: whether the keys go past this box (one of another kind), true or false
//        put(ctx, what, box, at)   what: { box, id } a part of a box, or { field } a tile's key; at: its place among those of the box;
//                                  it answers the id the part has now (a move by the keys keeps the focus on it)
//        one, tip                  optional: a single box as wide as the card, its parts in one order (a chart's members by hand, step CP1b); what a part says on hover
//        out(ctx, box, id)         a part taken out;  empty: the words of a box with nothing in it
//   grid(r, ctx, g, paint) -> the element of a row "tiles" that says `drag` or `finds` (templates/panel.js asks it with the grid it made)
//     r.drag: true; a tile dragged over a box is put there ({ field: the tile's key }): a press on it stays the row's own `act`
//     r.finds: { label, place, words(key) -> what a tile is found by, said(n) -> [[words, own?]] } the one field that finds (PORTAL.finder): the tiles
//             found stay, the others are put away; Enter goes to the first
//     r.tall: the grid scrolls inside itself past so many rows of tiles;  r.owns(key) -> the tile's words are its owner's (never translated)
// Read after the first screen, before the panel (templates/shell.html, the script `shell-boxes`); never in a downloaded file.
PORTAL.fieldBoxes = (function () {
  "use strict";
  var P = PORTAL, NS = "http://www.w3.org/2000/svg", HOLD = 350, SLOP = 5, DRAG = null;
  function h(tag, at, kids) { var n = document.createElement(tag), k; for (k in at || {}) { if (at[k] == null || at[k] === false) continue; if (k === "text") n.textContent = at[k]; else if (k === "cls") n.className = at[k]; else n.setAttribute(k, at[k]); } (kids || []).forEach(function (x) { if (x) n.appendChild(x); }); return n; }
  function icon(paths) { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); (paths || []).forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); }); return s; }
  function T(s) { var L = P.shell && P.shell.lang; return L && L.t ? L.t(s) : s; }
  function tell(ctx, why) { if (ctx && ctx.say) ctx.say(why); else if (P.said) P.said.say(why, { undo: false }); }

  // ---- one drag, by a mouse at once and by a finger after a long press: what is dragged follows as a small copy, the box under it lights and a
  // line shows where it would stand. `what`: { box, id } or { field }; `home`: the box it came from (a drop outside every box takes it out)
  function boxAt(x, y) { var e = document.elementFromPoint(x, y); e = e && e.closest ? e.closest(".fb-box") : null; return e && e._fb ? e : null; }
  function placeIn(box, y, x, skip) {      // its place among the parts of a box: before the first whose middle is past the pointer
    var l = [].slice.call(box.querySelectorAll(".fb-chip")).filter(function (c) { return c !== skip; }), i;
    for (i = 0; i < l.length; i++) { var r = l[i].getBoundingClientRect(); if (y < r.top + r.height / 2 || (y < r.bottom && x < r.left)) return i; } return l.length;
  }
  function markAt(box, at, skip) {
    var m = DRAG.mark, l = [].slice.call(box.querySelectorAll(".fb-chip")).filter(function (c) { return c !== skip; }), list = box.querySelector(".fb-l");
    if (at < l.length) list.insertBefore(m, l[at]); else list.appendChild(m);
  }
  function over(x, y) {
    var b = boxAt(x, y), D = DRAG; if (D.over && D.over !== b) D.over.classList.remove("fb-over", "fb-no");
    D.over = b; D.at = -1; if (D.mark.parentNode) D.mark.parentNode.removeChild(D.mark);
    D.ghost.classList.toggle("fb-away", !b && !!D.what.box);
    if (!b) return; var why = b._fb.can(D.what); b.classList.toggle("fb-no", !!why); b.classList.toggle("fb-over", !why); D.why = why;
    if (!why) { D.at = placeIn(b, y, x, D.el.classList.contains("fb-chip") ? D.el : null); markAt(b, D.at, D.el.classList.contains("fb-chip") ? D.el : null); }
  }
  function begin(el, what, e, ctx) {
    var r = el.getBoundingClientRect(), g = el.cloneNode(true); g.removeAttribute("id"); [].forEach.call(g.querySelectorAll("[id]"), function (x) { x.removeAttribute("id"); });
    g.classList.add("fb-ghost"); g.style.width = Math.min(r.width, 200) + "px"; document.body.appendChild(g);
    var sc = el.parentNode; while (sc && sc !== document.body && !(/(auto|scroll)/.test(getComputedStyle(sc).overflowY) && sc.scrollHeight > sc.clientHeight + 1 && !sc.classList.contains("fb-tall"))) sc = sc.parentNode;      // the panel that scrolls: it follows a part held at its edge
    DRAG = { sc: sc && sc !== document.body ? sc : null, vy: 0, tick: 0, el: el, what: what, ctx: ctx, ghost: g, mark: h("i", { cls: "fb-mark", "aria-hidden": "true" }), over: null, at: -1, why: "", dx: Math.min(e.clientX - r.left, 180), dy: e.clientY - r.top, id: e.pointerId };
    el.classList.add("fb-lift"); document.documentElement.classList.add("fb-dragging"); try { el.setPointerCapture(e.pointerId); } catch (x) {}
    follow(e);
  }
  function follow(e) {
    var D = DRAG; D.x = e.clientX; D.y = e.clientY; D.ghost.style.transform = "translate(" + Math.round(e.clientX - D.dx) + "px," + Math.round(e.clientY - D.dy) + "px)"; over(e.clientX, e.clientY);
    // held at the panel's upper or lower edge, the panel scrolls under it, so a box out of sight comes within reach (the reviewer's F77)
    if (!D.sc) return; var r = D.sc.getBoundingClientRect(), EDGE = 44; D.vy = e.clientX < r.left || e.clientX > r.right ? 0 : e.clientY > r.bottom - EDGE ? Math.min(14, (e.clientY - (r.bottom - EDGE)) / 3 + 2) : e.clientY < r.top + EDGE ? -Math.min(14, (r.top + EDGE - e.clientY) / 3 + 2) : 0;
    if (!D.vy) D.since = 0; else if (!D.since) D.since = Date.now();
    if (D.vy && !D.tick) D.tick = setInterval(function () { if (DRAG !== D || !D.vy) { clearInterval(D.tick); D.tick = 0; return; } if (Date.now() - D.since < 300) return;      /* (held there a moment: a part that only passes the edge moves nothing) */ var was = D.sc.scrollTop; D.sc.scrollTop = was + D.vy; if (D.sc.scrollTop !== was) over(D.x, D.y); }, 16);
  }
  function end(drop) {
    var D = DRAG; if (!D) return; DRAG = null; if (D.tick) clearInterval(D.tick);
    if (D.over) D.over.classList.remove("fb-over", "fb-no"); if (D.mark.parentNode) D.mark.parentNode.removeChild(D.mark); if (D.ghost.parentNode) D.ghost.parentNode.removeChild(D.ghost);
    D.el.classList.remove("fb-lift"); document.documentElement.classList.remove("fb-dragging"); try { D.el.releasePointerCapture(D.id); } catch (x) {}
    if (!drop) return;
    if (D.over) { if (D.why) tell(D.ctx, D.why); else D.over._fb.put(D.what, D.at); }
    else if (D.what.box && D.home) D.home._fb.out(D.what.id);
  }
  // `el` can be dragged: by a mouse once it has moved a little, by a finger once it has been held; a press that was a drag is no click
  function arm(el, what, ctx) {
    var S = null, dragged = false;
    function clear() { if (S) { clearTimeout(S.t); if (!S.touch) try { el.releasePointerCapture(S.id); } catch (x) {} S = null; } }
    el.addEventListener("pointerdown", function (e) {
      dragged = false; if (e.button || DRAG) return; clear(); S = { x: e.clientX, y: e.clientY, id: e.pointerId, touch: e.pointerType === "touch", t: 0, e: e };
      if (!S.touch) try { el.setPointerCapture(e.pointerId); } catch (x) {}      // a mouse is followed from the press on: a quick flick's first move may already lie outside the tile
      if (S.touch) S.t = setTimeout(function () { if (!S) return; var s = S; S = null; begin(el, what(), s.e, ctx()); if (DRAG) DRAG.home = el.closest(".fb-box"); if (navigator.vibrate) try { navigator.vibrate(8); } catch (x) {} }, HOLD);
    });
    el.addEventListener("pointermove", function (e) {
      if (DRAG && DRAG.el === el) { follow(e); return; } if (!S || e.pointerId !== S.id) return;
      var far = Math.abs(e.clientX - S.x) + Math.abs(e.clientY - S.y) > SLOP; if (!far) return;
      if (S.touch) { clear(); return; }                               // a finger that moves before the hold scrolls the panel
      var s = S; S = null; begin(el, what(), s.e, ctx()); if (DRAG) { DRAG.home = el.closest(".fb-box"); follow(e); }
    });
    // the click a browser sends after a drag belongs to that drag, however long the drop's own work took (point F595: on a slow computer it came
    // later than 400 ms and opened a list over the next press); the next press ends it, and a press by the keys (`detail` 0) is always one
    el.addEventListener("pointerup", function () { clear(); if (DRAG && DRAG.el === el) { dragged = true; end(true); } });
    el.addEventListener("pointercancel", function () { clear(); if (DRAG && DRAG.el === el) end(false); });
    el.addEventListener("touchmove", function (e) { if (DRAG && DRAG.el === el && e.cancelable) e.preventDefault(); }, { passive: false });      // held: the finger drags, the panel stays
    el.addEventListener("contextmenu", function (e) { if (S || (DRAG && DRAG.el === el)) e.preventDefault(); });
    el.addEventListener("click", function (e) { var was = dragged; dragged = false; if (was && e.detail) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
    el.addEventListener("dragstart", function (e) { e.preventDefault(); });
  }
  document.addEventListener("keydown", function (e) { if (DRAG && e.key === "Escape") { e.preventDefault(); e.stopPropagation(); end(false); } }, true);

  // ---- the row "boxes"
  function row(r, ctx, label, paint) {
    var root = h("div", { cls: "fb" + (r.one ? " fb-one" : ""), id: r.id, role: "group", "aria-label": label || T(r.name || "") }), boxes = {}, sig = {}, BX = [], laid = null;
    var HINT = r.tip || "Press it to set it. Drag it to move it; Alt and the arrows move it by the keys, Delete takes it out.";
    // what a move by the keys did, said to a screen reader: one line of the page's own, so that it outlives a panel its place builds anew
    function say(t) { var live = document.getElementById("fb-live"); if (!live) { live = h("p", { cls: "fb-live", id: "fb-live", role: "status", "aria-live": "polite" }); document.body.appendChild(live); } live.textContent = ""; live.textContent = t; }
    function names(k) { var b = BX.filter(function (x) { return x[0] === k; })[0]; return b ? T(b[1]) : ""; }
    function can(what, k) { return r.can ? r.can(ctx, what, k) || "" : ""; }
    function focusOn(id) { var f = function () { var c = root.querySelector('.fb-chip[data-id="' + String(id).replace(/"/g, "") + '"]'); if (c) c.focus({ preventScroll: true }); }; f(); setTimeout(f, 0); }      // also after the place has painted the panel again
    function put(what, k, at, by) { var nid = r.put(ctx, what, k, at); if (by) { say(T("Moved to") + " " + names(k) + "."); focusOn(nid || what.id); } }      // by the keys: said, and the focus goes with the part (the place says what it is called now)
    // the boxes the place has now: a list, or a function of the place where they change (a chart's with its form, step CP1); laid anew only then
    function lay() {
      var bs = (typeof r.boxes === "function" ? r.boxes(ctx) : r.boxes) || [], s = JSON.stringify(bs.map(function (b) { return [b[0], b[1], b[2] || ""]; })); if (s === laid) return;
      laid = s; BX = bs; boxes = {}; sig = {}; root.textContent = "";
      bs.forEach(function (b) {
      var list = h("div", { cls: "fb-l", role: "list" }), box = h("div", { cls: "fb-box", "data-box": b[0], title: T(b[2] || "") || null }, [h("div", { cls: "fb-h" }, [icon(b[3]), h("span", { text: b[1] })]), list]);
      box._fb = { can: function (what) { return can(what, b[0]); }, put: function (what, at) { put(what, b[0], at); }, out: function (id) { r.out(ctx, b[0], id); } };
      boxes[b[0]] = { el: box, list: list }; root.appendChild(box);
      });
    }
    root.addEventListener("keydown", function (e) {
      var c = e.target.closest && e.target.closest(".fb-chip"); if (!c) return;
      var k = c.closest(".fb-box").getAttribute("data-box"), id = c.getAttribute("data-id"), l = [].slice.call(boxes[k].list.querySelectorAll(".fb-chip")), i = l.indexOf(c), order = BX.map(function (b) { return b[0]; }), bi = order.indexOf(k), what = { box: k, id: id };
      var arrow = { ArrowUp: -1, ArrowDown: 1 }[e.key], side = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); e.stopPropagation(); var next = l[i + 1] || l[i - 1]; r.out(ctx, k, id); say(T("Taken out.")); if (next) focusOn(next.getAttribute("data-id")); return; }
      if (!arrow && !side) return; e.preventDefault(); e.stopPropagation();
      if (e.altKey) {
        if (arrow) { var to = i + arrow; if (to < 0 || to >= l.length) return; put(what, k, to, true); return; }
        var ni = bi + side; while (order[ni] && r.past && r.past(ctx, what, order[ni])) ni += side; var nb = order[ni]; if (!nb) return; var why = can(what, nb); if (why) { tell(ctx, why); say(why); return; }
        put(what, nb, (r.items(ctx, nb) || []).length, true); return;
      }
      var go = null;
      if (arrow) go = l[i + arrow] || (function () { var b2 = boxes[order[bi + arrow * 2]], l2 = b2 ? b2.list.querySelectorAll(".fb-chip") : []; return l2.length ? l2[arrow > 0 ? 0 : l2.length - 1] : null; })();
      else { var b3 = boxes[order[bi + side]], l3 = b3 ? b3.list.querySelectorAll(".fb-chip") : []; go = l3.length ? l3[Math.min(i, l3.length - 1)] : null; }
      if (go) go.focus();
    });
    paint(function () {
      var hand = r.hand ? r.hand(ctx) || "" : "", had = root.contains(document.activeElement) && document.activeElement.classList.contains("fb-chip") ? document.activeElement.getAttribute("data-id") : null;
      lay(); BX.forEach(function (b) {
        var its = r.items(ctx, b[0]) || [], B = boxes[b[0]], s = JSON.stringify(its.map(function (x) { return [x.id, x.t, x.own ? 1 : 0, x.hint || ""]; }));
        if (sig[b[0]] !== s) {
          sig[b[0]] = s; B.list.textContent = "";
          its.forEach(function (x, i) {
            var c = h("button", { type: "button", cls: "fb-chip", "data-id": x.id, id: r.id + "-" + b[0] + "-" + i, role: "listitem", title: (x.hint ? x.hint + ". " : "") + T(HINT), "aria-keyshortcuts": r.one ? "Alt+ArrowUp Alt+ArrowDown" : "Alt+ArrowUp Alt+ArrowDown Alt+ArrowLeft Alt+ArrowRight Delete" }, [icon(x.icon), h("span", { cls: "fb-t", text: x.t, translate: x.own ? "no" : null })]);
            c.addEventListener("click", function () { r.press(ctx, b[0], x.id); focusOn(x.id); });
            arm(c, function () { return { box: b[0], id: x.id }; }, function () { return ctx; });
            B.list.appendChild(c);
          });
          if (!its.length) B.list.appendChild(h("p", { cls: "fb-none", text: r.empty || "Drop a field here" }));
        }
        [].forEach.call(B.list.querySelectorAll(".fb-chip"), function (c) { var on = c.getAttribute("data-id") === hand; c.classList.toggle("on", on); c.setAttribute("aria-pressed", String(on)); });
      });
      if (had && !root.contains(document.activeElement)) focusOn(had);
    });
    return root;
  }

  // ---- a row of tiles that says `drag` or `finds`
  function grid(r, ctx, g, paint) {
    var wrap = h("div", { cls: "fb-fields" }), tiles = [].slice.call(g.querySelectorAll(".pn-gt"));
    if (r.owns) tiles.forEach(function (b) { var w = b.querySelector(".pn-gtw"); if (w && r.owns(b.getAttribute("data-v"))) w.setAttribute("translate", "no"); });      // a name as its owner wrote it is never put into another language
    if (r.drag) tiles.forEach(function (b) { b.classList.add("fb-src"); arm(b, function () { return { field: b.getAttribute("data-v") }; }, function () { return ctx; }); });
    if (r.finds && P.finder) {
      var shown = function () { return tiles.filter(function (b) { return !b.hidden; }); };
      var F = P.finder({ id: r.id + "-find", label: r.finds.label, place: r.finds.place, stands: true,
        lines: function (q) {
          var ws = q.toLowerCase().split(/\s+/).filter(Boolean);
          tiles.forEach(function (b) { var t = (r.finds.words(b.getAttribute("data-v")) || []).join(" ").toLowerCase(); b.hidden = !ws.every(function (w) { return t.indexOf(w) >= 0; }); });
          return shown();
        },
        said: function (n) { return r.finds.said(n); }, take: function (b) { b.focus(); } });
      wrap.appendChild(F.seek);
    }
    if (r.tall) { g.classList.add("fb-tall"); g.style.setProperty("--rows", String(r.tall)); }
    wrap.appendChild(g);
    // the tile chosen stands in sight as a grid that scrolls is shown
    if (r.tall) requestAnimationFrame(function () { var on = g.querySelector(".pn-gt.on"); if (on) { var d = on.getBoundingClientRect().bottom - g.getBoundingClientRect().bottom; if (d > 0) g.scrollTop += d; } });
    return wrap;
  }
  return { row: row, grid: grid };
})();
