// Naming in place (PORTAL.inplace; step RN1, the owner's observation 302: "Double-clicking on those slides or presentation titles should
// be able to make it editable to rename. There is no need for another rename button at the bottom"). One rule for every name a user
// changes, everywhere in the app (step EN4, observation 459, "Type in place"): a presentation, a slide, a section, a dashboard and its
// tabs, a folder and a tile of the home, a design theme, a saved view, a step, a row of the list of everything, a page in the show's
// list. The name turns into the house's field where it stands, its words chosen; Enter or a press elsewhere keeps, Escape gives the old
// name back; the words are cleaned (spaces folded, trimmed, cut to the place's length); an empty name is refused and said, the old one
// stays; the same name changes nothing. A name typed anywhere else is a second builder: the guard fails (tests/test_core_engine.py).
//
// It owes nothing to slides or dashboards: a place hands it the node that shows the name and its own rule of keeping; it keeps nothing.
//
//   PORTAL.inplace.edit(node, o) -> the field (or null when the node stands nowhere)
//     o.was       the name as it stands
//     o.max       the most letters the place keeps (80 by default)
//     o.label     what the field is, for a screen reader (said here in the language in use)
//     o.hint      the words shown while it is empty, optional
//     o.cls       the field's classes besides `ipl` (the house's field where the place stands: `pn-in`, `wg-tin`)
//     o.id        the field's id (for the walkthrough), optional
//     o.over      an element the field is laid in, the node left where it is (a step's name over its chip), optional
//     o.keep(v)   the place's rule: kept (true) or refused (false); called once, with a name that is new and not empty
//     o.empty(w)  an empty name was refused: the place says `w`, the same words everywhere (step FX20)
//     o.own       the name it has by itself, under the one it was given, optional; o.how: where the panel gives that one back, the sentence that
//                 says so, optional
//     o.live(v)   the words at every letter, for a place that shows them as they are typed, optional
//     o.done(kept, key) the field is gone (kept: whether `keep` kept it; key: ended by Enter or Escape); the place draws itself again
//     o.tab(back) Tab keeps the name and goes on to another one, optional
//   the field's `_end(keep)` ends it from outside
//   PORTAL.inplace.field(f, o) -> f, a field that always stands where the name is (the editing screen's top line): the same keys and ends
//   PORTAL.inplace.wait(box, again) -> whether a field is in hand inside `box` (a name, or any field that is typed in): then `box` is not drawn anew now, for whoever
//     asks (another tab made a slide while a name was typed in the strip: the field was gone, and the next Backspace deleted the slide), and
//     `again()` is called once the field is let go
//   PORTAL.inplace.on(box) -> whether a name is typed inside `box` (anywhere, with none)
//   PORTAL.inplace.clean(v, max) -> the words as they are kept
//   PORTAL.inplace.needs(now, own, how) -> what every place says of an empty name (step FX20): the name it has stays; a thing that wears a given
//     name gets its own one back by typing it, or as `how` says
(function () {
  var P = window.PORTAL = window.PORTAL || {}, NOW = null, WAIT = [];      // the field a name is typed in now, and what waits for a field to be let go
  function clean(v, max) { return String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, max || 80); }
  function said(s) { var L = P.shell && P.shell.lang; return s && L && L.t ? L.t(s) : s; }
  function needs(now, own, how) { return how ? "A name cannot be empty. " + how : own && own !== now ? "A name cannot be empty. Type “" + own + "” to give its own name back." : now ? "A name cannot be empty: “" + now + "” stays." : "A name cannot be empty."; }
  // the one rule of the keys and the ends; `start()` as the naming begins, `gone(kept, was)` puts the place back as it stands without it
  function rule(f, o, gone) {
    var was = "", on = false;
    function start(v) { was = clean(v, o.max); on = true; NOW = f; }
    function end(keepIt, key) {
      if (!on) return; on = false; if (NOW === f) NOW = null;
      var v = clean(f.value, o.max), kept = false;
      if (keepIt && !v && was) { if (o.empty) o.empty(needs(was, o.own, o.how)); }
      else if (keepIt && v !== was && o.keep) kept = o.keep(v) !== false;
      gone(kept, was);
      if (o.done) o.done(kept, !!key);
      WAIT.forEach(function (w) { if (w[0] === f) setTimeout(function () { late(f); }, 0); });
    }
    f.addEventListener("keydown", function (e) {
      e.stopPropagation();
      if (e.key === "Enter") { e.preventDefault(); end(true, true); }
      else if (e.key === "Escape") { e.preventDefault(); end(false, true); }
      else if (e.key === "Tab" && o.tab) { e.preventDefault(); end(true); o.tab(e.shiftKey); }
    });
    f.addEventListener("blur", function () { end(true); });
    if (o.live) f.addEventListener("input", function () { if (on) o.live(clean(f.value, o.max)); });
    f._end = end;
    return start;
  }
  function edit(node, o) {
    o = o || {}; if (!node || !node.parentNode) return null;
    var doc = node.ownerDocument || document, was = o.was != null ? o.was : node.textContent, f = doc.createElement("input");
    f.type = "text"; f.className = "ipl" + (o.cls ? " " + o.cls : ""); if (o.id) f.id = o.id;
    f.maxLength = o.max || 80; f.value = clean(was, o.max); f.spellcheck = false; f.autocomplete = "off"; if (o.hint) f.placeholder = said(o.hint);
    f.setAttribute("translate", "no"); if (o.label) f.setAttribute("aria-label", f.title = said(o.label));
    // a name in a thing that is dragged (a tile's link): it holds still while its words are chosen with the mouse
    var held = !o.over && node.parentNode.closest ? node.parentNode.closest("a") : null, drag = held ? held.getAttribute("draggable") : null; if (held) held.setAttribute("draggable", "false");
    var start = rule(f, o, function () { if (held) { if (drag == null) held.removeAttribute("draggable"); else held.setAttribute("draggable", drag); } if (!f.parentNode) return; if (o.over) f.remove(); else f.parentNode.replaceChild(node, f); });
    ["click", "dblclick", "pointerdown", "mousedown", "contextmenu", "dragstart"].forEach(function (k) { f.addEventListener(k, function (e) { e.stopPropagation(); if (k === "click") e.preventDefault(); }); });      // a name inside a link: a press in its field never follows it
    if (o.over) o.over.appendChild(f); else node.parentNode.replaceChild(f, node);
    start(was);
    try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } f.select();
    return f;
  }
  function field(f, o) {
    var start = rule(f, o || {}, function (kept, was) { if (!kept) f.value = was; f.blur(); });
    f.addEventListener("focus", function () { start(f.value); });
    return f;
  }
  function inside(box, n) { while (n) { if (n === box) return true; n = n.parentNode || n.host; } return false; }
  function late(f) { var l = WAIT.filter(function (w) { return w[0] === f; }); WAIT = WAIT.filter(function (w) { return w[0] !== f; }); l.forEach(function (w) { w[2](); }); }
  function wait(box, again) {
    var f = NOW && NOW.isConnected && inside(box, NOW) ? NOW : null, a, on;
    if (!f) { a = document.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement; on = !!a && (a.nodeName === "TEXTAREA" || (a.nodeName === "INPUT" && !/^(checkbox|radio|button|submit|file|range|color)$/.test(a.type))); if (!on || !inside(box, a)) return false; f = a; }
    if (again && !WAIT.some(function (w) { return w[0] === f && w[1] === box; })) { WAIT.push([f, box, again]); if (f !== NOW) f.addEventListener("blur", function () { setTimeout(function () { late(f); }, 0); }, { once: true }); }
    return true;
  }
  P.inplace = { edit: edit, field: field, clean: clean, needs: needs, wait: wait, on: function (box) { return !!NOW && NOW.isConnected && (!box || inside(box, NOW)); } };
})();
