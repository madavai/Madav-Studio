// The chooser (PORTAL.chooser; docs/plan-editor.md, step S12c; the owner's observation 24c: "the pop-up that gives you an option is a
// little vague. Can you make it look more interesting ... more professionally"; chosen "a presentation program's layout gallery"). One component of
// the app: a window of things to start from, in groups. A group is a row of small cards that scrolls sideways (the looks to choose
// among) or a gallery of large ones (what each would give), every card with its content drawn live and its name under it; one card of
// a group is lit; the line at the foot says what is chosen; the button makes it. A click chooses, a double click or Enter chooses and
// makes, the arrows go from card to card, Escape or a press beside the window changes nothing.
//
// It owes nothing to what is made: a place hands it a description and is told what was pressed; it keeps nothing and holds no rule of
// what a card is or of which cards go together (the place says what is lit after each press). So the start of a dashboard, a
// document or a page can stand on it as the start of a new piece of work does.
//
//   PORTAL.chooser.open(desc) -> { el, paint(), foot(), close(), value() }      (one window at a time: a second call closes the first)
//   PORTAL.chooser.row(group, desc) -> { el, paint() }    one group by itself, inside any place that asks (a window of its own, a card):
//                         the same cards and keys, `desc.chosen` and `desc.pick` as below (a double click or Enter calls `desc.make`,
//                         when given); the place puts `el` where it likes (plan step S15: the themes a template, a deck brought in or
//                         an assistant's presentation wears)
//
//   desc.id, desc.title, desc.lede   the window's id, its heading, the line under it
//   desc.field            { id, label, placeholder, max }: one line asked in the window (a name), or nothing
//   desc.groups           [{ id, title, note, row (a row of small cards; else a gallery), wait (said until it can be read),
//                            link: { id, words, act } (a way out beside the heading; the window closes first),
//                            sig() -> what its cards are drawn from (they are drawn again only when it changes),
//                            items() -> null (not read yet) or [{ key, id, name, own (the user's own words: never put into another
//                              language), line (a second line), hint (said under the pointer), draw(width) -> its drawing (a node),
//                              icon: [paths] (a dashed card with an icon, where there is nothing to draw), attrs: { name: value },
//                              remove: { words, act(key) } (a cross at its corner), more: { words, act(key, button) } (its three dots) }] }]
//   desc.chosen(group)    -> the key of the card lit in that group, or nothing; for a group with `multi` (its cards are ticked, step
//                         N11: several at once, a press ticks or unticks one) a list of the keys ticked
//   desc.pick(group, key) a card was pressed (the place changes what is chosen; every group is painted again)
//   desc.state()          -> { text, ok }: the line at the foot, and whether the button is on
//   desc.go               { id, words }: the button that makes it;  desc.stateId: the id of the line at the foot
//   desc.make(values)     the button, Enter or a double click: { field } as typed (the window is closed first)
//   desc.closed()         the window went away, whichever way
//   desc.search           { id, placeholder, label, none }: a search over the cards' words (round step R17): a card whose name,
//                         second line, hint or `find` holds every word typed stays, the rest are put away; a group of chips is
//                         never searched; `none` is said where nothing matches; `at`: the id of the group it stands over (else over
//                         all of them), put away with it
//   group.body            the group is a place of the asker's own (step N15f: a sheet's cells, to pick a range): `body()` gives its
//                         node, made again only when `sig()` changes; it holds no cards; an element of it marked `data-cz-first` takes
//                         the cursor as the window opens (plan step L6: the phrase box's field)
//   group.chips           the group is a bar of chips (round step R17: where things come from), each a name with its `count` beside
//                         it; `dash` on an item draws it dashed (a way to bring something new)
//   group.choice          its cards are choices about what is made, not things to find (observation 460): never searched
//   group.off()           true: the group is put away for now (step AC1: a window of two ways shows what the way chosen needs), its cards kept
//   item.live             its drawing is a live one (`draw` gives PORTAL.chooser.live's box): its card is the larger gallery card
//
//   A gallery window with previews and a side panel of options (plan step SH1; the owner's observations 173 and 175: "a very similar
//   design theme like Living Blocks, where the user can preview and see the options"): every part below is optional, a window that
//   names none of them is the window it was.
//   desc.wide             true: the groups stand in one scroll (each heading stays in view while its group scrolls), a row of markers
//                         above it names the groups (the one in view is lit; a press goes there; nothing is put away by it), and a
//                         panel stands at its right. On a narrow screen the panel stands under the scroll
//   desc.full             { id }: the id of the window's full-screen button. Every chooser window has that button (step WIN1:
//                         PORTAL.win, the one full-screen button of a window, beside the ×); a wide one is then laid out for the
//                         screen (.cz-full). Escape first brings it back to its size, then closes
//   desc.say              { id, label, placeholder, go: { id, words }, none, read(words) -> { text } }: one field "say it in a few
//                         words" with its button. What is typed puts away the cards that do not hold every word (as `search`); `read`
//                         may choose a card itself and say what it read (`text`, shown under the field); the button, or Enter in the
//                         field, makes what is chosen, else the first card left. `read` may also answer `keys` (plan step SH2): the
//                         cards kept while the field holds words, in place of every word in a name (a phrase read by the asker's rule)
//   group.size            "tile": its cards are small tiles, a drawing with its name under it (`draw(width)` gives the drawing); "way" (step NW1):
//                         large cards of a way to start, an icon filled in the Brand colour, a name and a line beside it; "line": the same,
//                         smaller, for a list of things to pick one of (the data sources)
//   desc.side()           -> null, or what the panel shows for the card chosen: { title, own (the user's own words), line,
//                         draw(width) -> its drawing (a node; made again after every change), rows: [row] }. A row is the right panel's
//                         own (PORTAL.panel.rows, step EN8) with its own `get()` and `set(v)`; the asker keeps what is chosen
//   desc.sideNone         what the panel says while no card is chosen
//   desc.goWords()        -> the button's words for the card chosen now (plan step SG1: "Place it", "Comes in like this"); none: `go.words`
//   The answer of `open` gains side() (the panel made again) and full(on).
//
//   PORTAL.chooser.side(desc, told) -> { el, build() }   that side by itself, for a place that puts groups by `row` in a window of its own
//                         (the Templates screen, step EN8): desc.side, sideNone and sideLabel as above
//
//   PORTAL.chooser.live(o) -> a box whose drawing is made only once it comes into view (round step R17; the owner's observation 53:
//                         "Can the graphs show the real graph from its source?"): drawn at its own width `o.w` (440 px), then fitted
//                         into the box, centred; drawings wait in one queue and are made a few a frame, so a gallery scrolls
//                         smoothly. o: { draw() -> a node or null, w, shadow (drawn in a root of its own that wears the pages' look),
//                         tokens (css text: the colours it wears, for a shadow), attrs (on the box: its face, "data-theme"; none: the app's own), cls }. Nothing in it answers the
//                         pointer: it is what will be placed, drawn as it will stand. The chart window of a slide and the dashboards'
//                         Add window draw their galleries with it.
//
// Its look is the block "the chooser" in templates/shell.css (it stands in the document, over the page). It is the app's alone: not
// for a viewer, not in a downloaded file.
(function () {
  "use strict";
  var P = window.PORTAL = window.PORTAL || {}, NS = "http://www.w3.org/2000/svg", NOW = null;
  function el(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) { if (attrs[k] == null) continue; if (k === "text") e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function icon(paths) {
    var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "icon");
    (paths || []).forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }
  var CROSS = ["M6 6l12 12", "M18 6L6 18"];

  // ---- a drawing made as it comes into view (round step R17): one watcher for every box, one queue of drawings made a few a frame
  var IO = null, RO = null, WAITS = new WeakMap(), OBS = [], Q = [], QT = 0;
  function queue(fn) { Q.push(fn); if (!QT) QT = requestAnimationFrame(run); }
  function run() { QT = 0; var t0 = Date.now(); while (Q.length && Date.now() - t0 < 30) { var f = Q.shift(); try { f(); } catch (e) {} } if (Q.length) QT = requestAnimationFrame(run); }
  function seen(box, fn) {
    // a drawing waiting its turn is made only while its card still stands in the page (plan step PF2b: a window shut went on drawing
    // its cards for frames after it had gone)
    var f0 = fn; fn = function () { if (box.isConnected) f0(); };
    if (typeof IntersectionObserver !== "function") { queue(fn); return; }
    if (!IO) IO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.target.isConnected) e.target._czOn = 1; else if (e.target._czOn) { IO.unobserve(e.target); WAITS.delete(e.target); return; } if (!e.isIntersecting) return; var f = WAITS.get(e.target); IO.unobserve(e.target); WAITS.delete(e.target); if (f && e.target.isConnected) queue(f); }); }, { rootMargin: "120px" });
    // (plan step PF7) the one observer holds every box it watches: a box that stood on the page and left it before it came into view (a window shut
    // before it was scrolled) is let go as the next box is watched, so a shut window's cards are never kept
    OBS = OBS.filter(function (b) { if (!WAITS.has(b)) return false; if (b.isConnected) { b._czOn = 1; return true; } if (!b._czOn) return true; IO.unobserve(b); WAITS.delete(b); return false; });
    WAITS.set(box, fn); IO.observe(box); OBS.push(box);
  }
  var TH_CSS = ":host{display:block;position:relative;overflow:hidden;pointer-events:none}.cz-thi{position:absolute;left:0;top:0;transform-origin:0 0}" +
    ".cz-thi .wg-from,.cz-thi .wg-hr,.cz-thi .wg-more,.cz-thi .wg-quick,.cz-thi .wg-qgrip{display:none!important}.cz-thi>*{margin:0!important}";
  // the one observer that fits a drawing again as its box changes; made out here, so its answer holds no card (plan step PF7)
  function roMake() { return new ResizeObserver(function (es) { es.forEach(function (e) { if (!e.target.isConnected) { RO.unobserve(e.target); e.target._czFit = null; return; } if (e.target._czFit) e.target._czFit(); }); }); }
  // a window shut lets go of its cards still waiting to be seen (plan step PF2b): nothing of it is watched or drawn after it has gone
  function letGo(root) { if (!IO || !root || !root.querySelectorAll) return; Array.prototype.forEach.call(root.querySelectorAll(".cz-th"), function (b) { if (WAITS.has(b)) { IO.unobserve(b); WAITS.delete(b); } }); }
  function live(o) {
    o = o || {}; var W = o.w || 440, box = el("span", { class: "cz-th" + (o.cls ? " " + o.cls : ""), "aria-hidden": "true", "data-th": "wait" }), at = box;
    if (o.shadow && box.attachShadow) {
      var sr = box.attachShadow({ mode: "open" }), css = document.getElementById("css-portal");
      P.sheets.put(sr, "base", css ? css.textContent : ""); P.sheets.put(sr, "own", TH_CSS + (o.tokens ? ":host{" + o.tokens + "}" : ""));      // one shared sheet, never a copy a card (plan step PF7)
      box.setAttribute("data-look", "brand"); Object.keys(o.attrs || {}).forEach(function (k) { if (o.attrs[k] != null) box.setAttribute(k, o.attrs[k]); }); at = sr;
      // the app's own face where the place names none, also one set by hand against the device's, and it follows it (step FX30, F121; the rule: shell/views.js)
      if (P.wearFace && !Object.keys(o.attrs || {}).some(function (k) { return o.attrs[k] != null; })) P.wearFace(box);
      if (P.shell && P.shell.lang && P.shell.lang.root) P.shell.lang.root(sr);      // in the reader's language, as the thing itself (step LN1)
    }
    var inner = el("div", { class: "cz-thi" }); inner.style.width = W + "px"; at.appendChild(inner);
    function fit() {
      var bw = box.clientWidth, bh = box.clientHeight, nh = inner.offsetHeight; if (!bw || !nh) return;
      var k = Math.min(bw / W, bh ? bh / nh : bw / W, 1);
      inner.style.transform = "scale(" + k.toFixed(4) + ")"; inner.style.left = Math.max(0, (bw - W * k) / 2).toFixed(1) + "px"; inner.style.top = Math.max(0, (bh - nh * k) / 2).toFixed(1) + "px";
    }
    seen(box, function () {
      var n = null; try { n = o.draw ? o.draw() : null; } catch (e) { n = null; }
      if (!n) { box.setAttribute("data-th", "none"); return; }
      inner.appendChild(n); box.setAttribute("data-th", "drawn"); fit(); requestAnimationFrame(fit); setTimeout(fit, 400);      // again once its own drawing has grown in
      // fitted again as its box changes, until it leaves the page (then let go, so nothing holds it)
      if (typeof ResizeObserver === "function") { if (!RO) RO = roMake(); box._czFit = fit; RO.observe(box); }
    });
    return box;
  }
  // the words a card is found by
  function words(it) { return [it.name, it.line, it.hint, it.find].filter(function (x) { return x; }).join(" ").toLowerCase(); }

  // ---- one group: its heading and its cards, drawn again only when what they are drawn from changed, then the card that is lit. `hk`:
  // { chosen(groupId), pick(group, key), make(), out() (a way out was taken: the window closes), gone() }
  function group(g, hk) {
    var note = el("small", { class: "cz-gn" }), link = null, sig0;
    if (g.link) { link = el("button", { type: "button", class: "cz-link", id: g.link.id || null }, [el("span", { text: g.link.words })]); link.addEventListener("click", function () { if (hk.out) hk.out(); g.link.act(); }); }
    var grid = el("div", { class: "cz-cards", id: g.id, role: g.multi ? "group" : "radiogroup", "aria-label": g.title || null });
    var sec = el("section", { class: "cz-g" + (g.row ? " cz-row" : "") + (g.chips ? " cz-chipg" : "") + (g.size === "tile" ? " cz-tiles" : g.size === "way" || g.size === "line" ? " cz-lines" + (g.size === "way" ? " cz-ways" : "") : ""), "data-g": g.id }, [el("div", { class: "cz-gh" }, [el("b", { text: g.title || "" }), note, link]), grid]);
    // the arrows go from card to card of a group (Home and End to its first and its last) and choose the card they reach, as among
    // the choices of one question
    grid.addEventListener("keydown", function (e) {
      var k = e.key, d = k === "ArrowRight" || k === "ArrowDown" ? 1 : k === "ArrowLeft" || k === "ArrowUp" ? -1 : 0; if (!d && k !== "Home" && k !== "End") return;
      var cards = Array.prototype.slice.call(grid.querySelectorAll(".cz-c:not([hidden])")), at = cards.indexOf(e.target.closest ? e.target.closest(".cz-c") : null); if (at < 0 || !cards.length) return;
      e.preventDefault(); var to = cards[k === "Home" ? 0 : k === "End" ? cards.length - 1 : Math.max(0, Math.min(cards.length - 1, at + d))];
      to.focus(); if (!g.multi && !to.classList.contains("on")) to.click(); if (to.scrollIntoView) to.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
    // a name of the person's stays as it is written on its card and on hover (step FX26): `own`, or `words`: whose words its name is made of
    function owned(b, it) { var L = P.shell && P.shell.lang; if (L && L.own) { if (it.words) L.own(b, it.words); else if (it.own) L.named(b, it.name); } }
    function card(it) {
      if (g.chips) {
        var cb = el("button", { type: "button", class: "cz-c cz-chip" + (it.dash ? " cz-dash" : ""), id: it.id || null, role: "radio", "aria-checked": "false", "data-key": it.key, title: it.hint || (it.own ? it.name : null) }); owned(cb, it);
        Object.keys(it.attrs || {}).forEach(function (k) { if (it.attrs[k] != null) cb.setAttribute(k, it.attrs[k]); });
        if (it.icon) cb.appendChild(icon(it.icon)); cb.appendChild(el("span", { translate: it.own ? "no" : null, text: it.name || "" }));
        if (it.count != null) cb.appendChild(el("i", { text: String(it.count) }));
        cb.addEventListener("click", function () { hk.pick(g, it.key); });
        return cb;
      }
      var draw = el("span", { class: "cz-cv" }), b = el("button", { type: "button", class: "cz-c" + (it.icon ? " cz-blank" : "") + (it.live ? " cz-live" : "") + (g.multi ? " cz-tick" : ""), id: it.id || null, role: g.multi ? "checkbox" : "radio", "aria-checked": "false", "data-key": it.key, title: it.hint || (it.own ? it.name : null) }); owned(b, it);
      Object.keys(it.attrs || {}).forEach(function (k) { if (it.attrs[k] != null) b.setAttribute(k, it.attrs[k]); });
      var d = it.icon ? icon(it.icon) : it.draw ? it.draw(g.size === "tile" ? 96 : g.row ? 132 : 220) : null; if (d) draw.appendChild(d);
      b.appendChild(draw); b.appendChild(el("b", { translate: it.own ? "no" : null, text: it.name || "" })); b._czFind = words(it);
      if (it.line != null) b.appendChild(el("small", { text: it.line }));
      b.addEventListener("click", function () { hk.pick(g, it.key); });
      b.addEventListener("dblclick", function (e) { if ((e.target.closest && e.target.closest(".cz-rm")) || b.getAttribute("aria-disabled") === "true") return; hk.pick(g, it.key); if (hk.make) hk.make(); });
      if (it.remove) {
        var rm = el("span", { class: "cz-rm", role: "button", tabindex: "0", title: it.remove.words, "aria-label": it.remove.words }, [icon(CROSS)]);
        var away = function (e) { e.preventDefault(); e.stopPropagation(); it.remove.act(it.key); hk.pick(g, null, true); };
        rm.addEventListener("click", away); rm.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") away(e); });
        b.appendChild(rm);
      }
      if (it.more) {                                                  // its three dots at the corner (a template's, step EN8)
        var mo = el("span", { class: "cz-rm cz-more", role: "button", tabindex: "0", title: it.more.words, "aria-label": it.more.words, "aria-haspopup": "menu" }, [icon(["M5 12h.01", "M12 12h.01", "M19 12h.01"])]);
        var dots = function (e) { e.preventDefault(); e.stopPropagation(); it.more.act(it.key, mo); };
        mo.addEventListener("click", dots); mo.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") dots(e); });
        b.appendChild(mo);
      }
      return b;
    }
    // the group as it stands now: a group with no card is put away, one that cannot be read yet says so (the words may change: it
    // could not be read). `first`: the card lit in a row that scrolls is brought into view (as the window opens)
    // the group's note; a name of the person's in it stays as it is written (`g.named()`; step FX26, for the note of step AC1's window)
    function noted() { var L = P.shell && P.shell.lang, nm = g.named ? g.named() : ""; if (nm && L && L.named) L.named(note, nm); note.textContent = (typeof g.note === "function" ? g.note() : g.note) || ""; }
    function paint(first) {
      if (hk.gone && hk.gone()) return;
      if (g.off && g.off()) { sec.hidden = true; return; }
      if (g.body) {                                                   // a place of the asker's own (step N15f): made again only when what it is drawn from changed
        var sb = (g.sig ? g.sig() : "") + "\u0001body"; sec.hidden = false; noted();
        if (sb !== sig0) { sig0 = sb; grid.textContent = ""; grid.removeAttribute("role"); grid.classList.add("cz-own"); var nd = g.body(); if (nd) grid.appendChild(nd); }
        return;
      }
      var items = g.items ? g.items() : [];
      if (items == null) {
        if (sig0 !== null || !grid.firstChild) { sig0 = null; grid.textContent = ""; grid.appendChild(el("p", { class: "cz-wait" })); }
        if (grid.firstChild.textContent !== (g.wait || "")) grid.firstChild.textContent = g.wait || ""; sec.hidden = false; return;
      }
      sec.hidden = !items.length;
      var sig = (g.sig ? g.sig() : "") + "\u0001" + items.map(function (it) { return it.key; }).join("\u0001");
      if (sig !== sig0) { sig0 = sig; grid.textContent = ""; items.forEach(function (it) { grid.appendChild(card(it)); }); }
      var on = hk.chosen ? hk.chosen(g.id) : null, lit = null, many = Array.isArray(on);      // a group whose cards are ticked (step N11): several lit at once
      Array.prototype.forEach.call(grid.querySelectorAll(".cz-c"), function (b) { var k = b.getAttribute("data-key"), is = many ? on.indexOf(k) >= 0 : on != null && k === String(on); b.classList.toggle("on", is); b.setAttribute("aria-checked", String(is)); if (is && !lit) lit = b; });
      noted();
      sift();
      if (first && g.row && lit && lit.scrollIntoView) lit.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    // the cards that hold every word of the search (a group of chips is never searched); a group with none left says so
    function sift() {
      if (g.chips || g.choice || !hk.query) return; var q = hk.query().toLowerCase().split(/\s+/).filter(function (w) { return w; }), n = 0, nn = grid.querySelector(".cz-none");
      var keep = hk.keep ? hk.keep() : null;                          // the asker's reading says which cards stay (plan step SH2)
      Array.prototype.forEach.call(grid.querySelectorAll(".cz-c"), function (b) { var ok = !q.length || (keep ? keep.indexOf(b.getAttribute("data-key")) >= 0 : q.every(function (w) { return (b._czFind || "").indexOf(w) >= 0; })); b.hidden = !ok; if (ok) n++; });
      var has = grid.querySelector(".cz-c"); if (!has) return;
      if (hk.wide) { sec.hidden = !n && !!q.length; return; }       // one scroll of many groups: a group with no card left is put away whole; the window says when none is left at all
      if (!n && q.length) { if (!nn) grid.appendChild(nn = el("p", { class: "cz-wait cz-none" })); nn.textContent = hk.none || ""; } else if (nn) nn.remove();
    }
    return { sec: sec, paint: paint, sift: sift, read: function () { return sig0 != null; }, left: function () { return !sec.hidden && !!grid.querySelector(".cz-c:not([hidden])"); } };
  }
  // one group by itself, inside a place of its own (step S15): the place says what is lit and is told what is pressed
  function row(g, desc) {
    desc = desc || {}; var first = true, R = null;
    var hk = { chosen: function (gid) { return desc.chosen ? desc.chosen(gid) : null; }, pick: function (g0, key, removed) { if (!removed && desc.pick) desc.pick(g0.id, key); paint(); }, make: desc.make ? function () { desc.make(); } : null, out: null };
    R = group(g, hk);
    // Enter on a card takes it and makes it, as a double click does
    if (desc.make) R.sec.addEventListener("keydown", function (e) { var c = e.key === "Enter" && !e.target.closest(".cz-rm") && e.target.closest(".cz-c"); if (!c) return; e.preventDefault(); e.stopPropagation(); if (!c.classList.contains("on")) c.click(); desc.make(); });
    function paint() { R.paint(first); if (R.read()) first = false; }
    paint();
    return { el: R.sec, paint: paint };
  }

  // the side of a gallery: the card chosen drawn large, its name, its line and its rows, which are the panel's own (PORTAL.panel.rows, step
  // EN8), each with its `get` and `set`. `told()` hears every change. A choice or a button makes the side again (which rows stand may follow it)
  function side(desc, told) {
    var box = el("aside", { class: "cz-side", "aria-label": desc.sideLabel || null }), now = null, prev = null;
    function draw() { if (!prev || !now) return; prev.textContent = ""; var d = now.draw ? now.draw(260) : null; if (d) prev.appendChild(d); }
    function again(key, v) {
      if (!box.isConnected) return; build(); if (told) told();
      var row = key && box.querySelector('.pn-row[data-key="' + key + '"]'), b = row && (row.querySelector('[data-v="' + v + '"]') || row.querySelector("button")); if (b) b.focus({ preventScroll: true });
    }
    function build() {
      var keep = box.scrollTop; now = desc.side ? desc.side() : null; box.textContent = ""; prev = null;
      if (!now) { box.appendChild(el("p", { class: "cz-sidenone", text: desc.sideNone || "" })); return; }
      if (now.draw) { prev = el("div", { class: "cz-prev" }); box.appendChild(prev); draw(); }
      box.appendChild(el("h3", { translate: now.own ? "no" : null, text: now.title || "" })); if (now.line) box.appendChild(typeof now.line === "string" ? el("p", { class: "cz-sline", text: now.line }) : now.line);
      var rows = (now.rows || []).filter(Boolean).map(function (r) { if (r.ctl !== "button") return r; var act = r.act; return Object.assign({}, r, { key: r.id, act: function (c, b) { act(c, b); again(r.id); } }); });
      if (rows.length) box.appendChild(P.panel.rows(rows, { changed: function (r, live) { if (!live && r.ctl === "seg") again(r.key, r.get()); else { draw(); if (told) told(); } } }).el);
      box.scrollTop = keep;
    }
    return { el: box, build: build };
  }

  function open(desc) {
    desc = desc || {};
    if (NOW) NOW.close();
    var groups = (desc.groups || []).filter(function (g) { return g && g.id; }), parts = {}, made = false, gone = false, first = true;
    var hooks = { chosen: function (gid) { return desc.chosen ? desc.chosen(gid) : null; }, pick: function (g, key, removed) { if (removed) paint(); else pick(g, key); }, make: function () { make(); }, out: function () { close(); }, gone: function () { return gone; } };
    var wide = !!desc.wide, body = el("div", { class: "cz-body" });
    if (wide) hooks.wide = true;
    var field = null;
    if (desc.field) {
      body.appendChild(P.panel.rows([{ ctl: "text", id: desc.field.id, label: desc.field.label || "", max: desc.field.max || 80, place: desc.field.placeholder }]).el); field = body.querySelector("textarea");
    }
    var find = null, findBox = null;
    if (desc.search) {
      find = el("input", { type: "search", id: desc.search.id || null, placeholder: desc.search.placeholder || null, "aria-label": desc.search.label || desc.search.placeholder || null, autocomplete: "off" });
      hooks.query = function () { return find.value; }; hooks.none = desc.search.none || "";
      find.addEventListener("input", function () { groups.forEach(function (g) { parts[g.id].sift(); }); });
      findBox = el("div", { class: "cz-find" }, [icon(["M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z", "M15.5 15.5L20 20"]), find]); body.appendChild(findBox);
    }
    // a wide window (plan step SH1): the field "say it in a few words", the markers of the groups, then the groups in one scroll beside the panel
    var say = null, sayNote = null, marks = null, main = body, side1 = null, none = null;
    if (wide && desc.say) {
      say = el("input", { type: "text", id: desc.say.id || null, maxlength: "80", placeholder: desc.say.placeholder || null, "aria-label": desc.say.label || null, autocomplete: "off", "data-cz-first": "" });
      var sayGo = el("button", { type: "button", class: "tb", id: (desc.say.go || {}).id || null }, [el("span", { text: (desc.say.go || {}).words || "" })]); sayNote = el("p", { class: "cz-saynote", role: "status", "aria-live": "polite" });
      hooks.query = function () { return say.value; };
      var sayKeep = null; hooks.keep = function () { return sayKeep; };      // plan step SH2: the cards the asker's reading keeps (`keys`), instead of every word in a name
      say.addEventListener("input", function () { var r = desc.say.read ? desc.say.read(say.value) : null; sayNote.textContent = r && r.text || ""; sayKeep = r && Array.isArray(r.keys) && say.value.trim() ? r.keys.map(String) : null; paint(); if (r && r.chose) { sideBuild(); var lit = main.querySelector(".cz-g:not([hidden]) .cz-c.on:not([hidden])"); if (lit && lit.scrollIntoView) lit.scrollIntoView({ block: "nearest" }); } });
      sayGo.addEventListener("click", function () { sayMake(); });
      body.appendChild(el("div", { class: "cz-say" }, [el("label", { class: "cz-sayl", "for": desc.say.id || null, text: desc.say.label || "" }), el("div", { class: "cz-sayr" }, [say, sayGo]), sayNote]));
    }
    if (wide) {
      marks = el("div", { class: "cz-marks", role: "group", "aria-label": desc.marks || null }); body.appendChild(marks);
      main = el("div", { class: "cz-main" }); side1 = side(desc, function () { foot(); }); none = el("p", { class: "cz-wait cz-none", hidden: "" });
      body.appendChild(el("div", { class: "cz-split" }, [main, side1.el])); main.appendChild(none);
    }
    groups.forEach(function (g) { parts[g.id] = group(g, hooks); main.appendChild(parts[g.id].sec); });
    var over = desc.search && parts[desc.search.at]; if (over) main.insertBefore(findBox, over.sec);
    if (wide) {
      groups.forEach(function (g) {
        if (!g.title || g.body) return;
        var m = el("button", { type: "button", class: "cz-mark", "data-for": g.id }, [el("span", { text: g.title })]);
        m.addEventListener("click", function () { main.scrollTop = parts[g.id].sec.offsetTop; marksPaint(); }); marks.appendChild(m);
      });
      main.addEventListener("scroll", marksPaint);
    }
    // the marker of the group in view is lit; a group put away by the search has none
    function marksPaint() {
      if (!marks) return; var lit = null;
      Array.prototype.forEach.call(marks.children, function (m) { var sec = parts[m.getAttribute("data-for")].sec; m.hidden = sec.hidden; if (!sec.hidden && (!lit || sec.offsetTop <= main.scrollTop + 48)) lit = lit && sec.offsetTop > main.scrollTop + 48 ? lit : m; });
      Array.prototype.forEach.call(marks.children, function (m) { var on = m === lit; if (on && !m.classList.contains("on")) marks.scrollLeft = Math.max(0, m.offsetLeft - marks.offsetLeft - 64); m.classList.toggle("on", on); m.setAttribute("aria-current", on ? "true" : "false"); });
    }
    function sideBuild() { if (side1 && !gone) side1.build(); }
    // full screen (step WIN1): the one button of a window, PORTAL.win; a wide window is laid out for the screen, its lit card kept in view
    function setFull(on, w) {
      if (!wide) return; (w || W).el.classList.toggle("cz-full", !!on);
      var lit = main.querySelector(".cz-c.on"); if (lit && lit.scrollIntoView) lit.scrollIntoView({ block: "nearest" }); marksPaint();
    }
    // the field's button, or Enter in it: what is chosen is made, else the first card the words left
    function sayMake() { if (!ok()) { var c = main.querySelector(".cz-g:not([hidden]) .cz-c:not([hidden])"); if (c) c.click(); } make(); }
    function foot() { var st = desc.state ? desc.state() : null; state.textContent = st && st.text || ""; go.disabled = !ok(); goSay(); }
    function goSay() { if (!desc.goWords) return; var w = desc.goWords() || (desc.go || {}).words || "Create"; if (go.firstChild.textContent !== w) go.firstChild.textContent = w; }      // the button says what it does with the card chosen (plan step SG1)
    var state = el("p", { class: "cz-state", id: desc.stateId || null, role: "status", "aria-live": "polite" });
    var no = el("button", { type: "button", class: "tb" }, [el("span", { text: "Cancel" })]), go = el("button", { type: "button", class: "tb pz-go", id: (desc.go || {}).id || null }, [el("span", { text: (desc.go || {}).words || "Create" })]);
    var W = P.win.open({ id: desc.id, title: desc.title || "", line: desc.lede, body: body, said: state, foot: [no, go], cls: "cz-card" + (wide || desc.search ? " cz-gallery" : "") + (wide ? " cz-wide" : ""),
      full: { key: "chooser:" + (desc.id || desc.title || ""), id: (desc.full || {}).id || (desc.id ? desc.id + "-full" : null), changed: setFull },      // a press outside is its Cancel: nothing picked is placed (observation 457)
      closed: function () { gone = true; letGo(back); if (NOW === api) NOW = null; if (desc.closed) desc.closed(); } }), back = W.back, box = W.el, close = W.close;

    function ok() { var st = desc.state ? desc.state() : null; return !st || !!st.ok; }
    function make() { if (made || gone || !ok()) return; made = true; var v = { field: field ? field.value : "" }; close(); if (desc.make) desc.make(v); }
    function pick(g, key) { if (gone) return; if (desc.pick) desc.pick(g.id, key); paint(); sideBuild(); }
    // every group as it stands now: its cards drawn again only when what they are drawn from changed, then the one that is lit; a group
    // with no card is put away, one that cannot be read yet says so; the line at the foot and the button follow
    function paint() {
      if (gone) return;
      groups.forEach(function (g) { parts[g.id].paint(first); }); if (over) findBox.hidden = over.sec.hidden;
      if (groups.every(function (g) { return parts[g.id].read(); })) first = false;
      var st = desc.state ? desc.state() : null; state.textContent = st && st.text || ""; go.disabled = !ok(); goSay();
      if (wide) { var any = groups.some(function (g) { return parts[g.id].left(); }); none.hidden = any || !say || !say.value.trim(); none.textContent = (desc.say || {}).none || ""; marksPaint(); }
    }
    no.addEventListener("click", close); go.addEventListener("click", make);
    back.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey && !(e.target && e.target.closest && e.target.closest(".pz-x, .win-fb, .win-back, .cz-link, .cz-rm, .cz-chip, .cz-mark, .cz-side, .cz-keys, .tb:not(.pz-go)"))) {      // `.cz-keys`: a place of the asker's own that hears its keys itself (step AC1)
        e.preventDefault(); e.stopPropagation();
        if (say && e.target === say) { sayMake(); return; }
        // Enter on a card the keyboard stands on takes that card first, as a double click does, then makes it
        var cd = e.target.closest ? e.target.closest(".cz-c") : null; if (cd && !cd.classList.contains("on")) cd.click();
        make();
      }
    });
    var api = { el: box, paint: paint, foot: foot, close: close, value: function () { return field ? field.value : ""; }, side: sideBuild, full: setFull };
    NOW = api; paint(); sideBuild();
    setTimeout(function () { if (gone) return; try { (field || body.querySelector("[data-cz-first]") || (go.disabled ? body.querySelector(".cz-c.on") || W.x : go)).focus({ preventScroll: true }); } catch (e) {} }, 60);      // nothing to make yet (step N14: no source chosen for the user): the lit card, else the window's cross, so Escape still shuts it
    return api;
  }
  P.chooser = { open: open, row: row, side: side, live: live, current: function () { return NOW; } };
})();
