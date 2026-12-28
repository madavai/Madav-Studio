// What the app says, made once (PORTAL.said; step EN9, observation 459, rows 16 to 18 of docs/briefs/EN1-audit.md). Three makers, and no
// other file makes one of its own (tests/test_core_engine.py):
//
// 1. The message: what was just done (the owner: "Foot everywhere"). One at a time, at the foot in the middle, over whatever stands there
//    (the tab bar of a phone, "+ Add", the insert bar, a sheet, a notice), eight seconds, with Undo beside it whenever what was done can
//    be undone.
//      say(words, o) -> its number   A PLACE SAYS WHAT WAS DONE by this alone. Its Undo comes by itself where the change was a step of a
//                          line of PORTAL.history made with `back` (the step taken just before the words). A place that keeps no line hands it:
//          undo: fn        takes it back; false: no Undo here (a hint, not something done)
//          redo: fn        gives it again, beside "Undone: …"
//          acts: [{ id, words, fn }]   ways on, before Undo ("Open the slide")
//          here: true      gone as soon as another page shows
//          key: text       said once: the same key again changes nothing
//          brief: true     two seconds and small: said in the room before an audience (a number that is no slide, step PS1)
//          ms              longer than eight seconds, for what is waited for ("Reading …"); never shorter
//          own: true       the place has said it in the reader's language already, a name in it ("Retiré : Sales by month"): no word of it is read again (step HF11)
//          as: name        `data-as` on the message; gone: fn   told when it went without its Undo
//                          two places that speak in the same moment (`as` differs) are both heard: their sentences stand in one message,
//                          each with its ways on; the same place speaking again takes its own words back
//      hush(n)             takes that message away (any, without a number)
//      away(as)            takes it away where that place said it: the place is gone ("pane": the right panel, as the editing screen shuts)
// 2. "Click again" before a delete ("Make it one"): the words stand on the button itself, in red, four seconds; one that is only an icon
//    grows for that moment.
//      if (!PORTAL.said.sure(button, words, title)) return;      false: the first press; true: the second, go on
// 3. A notice at the corner ("Join all three"): it stays until it is answered.
//      corner({ id | src, kind ("new" | "ok" | "bad"), title, of, line, more: [texts], acts: [buttons] }) -> the notice (one of the same id or src goes)
//      cornerOff(id or src)
//
// Its look: templates/shell.css (the message, the notices); the armed button wears its own, set on it and taken off again, whichever root it stands in. A downloaded file carries this file too (engine/build/slice.py): a chart's
// head says there what it says in the app.
(function () {
  var PORTAL = window.PORTAL = window.PORTAL || {};
  if (PORTAL.said) return;
  var MS = 8000, BRIEF = 2000, SURE = 4000, GAP = 12, JUST = 1500, NOW = null, N = 0, box = null, notes = null, keyed = "";
  // what may stand at the foot: the message stands over each it would cover (the show's bar also while it is gone: a move brings it back)
  var FEET = "#portal-tabs,.rr-pill,.rr-bar,#ed-bar,#ed-notes,#ed-tl,#ed-pane,.wt-notes,.bk,.chap-back,#ds-card,.pz-ctl,.pz-inkbar,.pz-cap";
  function el(tag, at, kids) { var n = document.createElement(tag); Object.keys(at || {}).forEach(function (k) { if (at[k] == null) return; if (k === "text") n.textContent = at[k]; else n.setAttribute(k, at[k]); }); (kids || []).forEach(function (k) { if (k) n.appendChild(k); }); return n; }

  // the place of each on the page, made when it is first needed
  function held(n, c, id) { return n && n.isConnected ? n : document.body.appendChild(el("div", { class: c, id: id, role: "status", "aria-live": "polite" })); }

  // ---- 1. the message
  function say(words, o) {
    o = o || {}; if (!words) { hush(); return 0; }
    if (o.key) { if (o.key === keyed) return NOW ? NOW.n : 0; keyed = o.key; }
    var H = PORTAL.history, st = o.undo == null && H && H.just ? H.just() : null, undo = o.undo || (st && st.back) || null;
    var J = NOW && NOW.first && NOW.as !== (o.as || "") ? NOW : { lines: [], acts: [] }, lines = J.lines.concat([{ t: words, own: !!o.own }]), acts = J.acts.concat(o.acts || []), also = J.gone;
    J.gone = null; undo = undo || J.back; st = st || J.st;
    hush();
    box = held(box, "sd", "said");
    var M = NOW = { n: ++N, at: Date.now(), here: !!o.here, gone: also && o.gone ? function () { also(); o.gone(); } : also || o.gone || null, t: 0, as: o.as || "", lines: lines, acts: acts, back: undo, st: st, first: true };
    setTimeout(function () { M.first = false; }, 0);
    function key(id, text, fn) {
      var b = el("button", { type: "button", class: "tb", id: id, text: text }), was = null;
      b.addEventListener("pointerdown", function () { was = document.activeElement; });
      b.addEventListener("click", function (e) { e.stopPropagation(); if (NOW !== M) return; M.gone = null; hush(); if (was && was !== document.body && was.isConnected && was.focus) was.focus({ preventScroll: true }); fn(); });
      return b;
    }
    M.ub = undo ? key("said-undo", "Undo", undo) : null;
    box.appendChild(el("div", { class: "sd-m", "data-as": o.as || null, "data-brief": o.brief ? "" : null }, [el("div", { class: "sd-w" }, lines.map(function (w) { return el("span", { class: "sd-t", text: w.t, translate: w.own ? "no" : null }); }))].concat(acts.map(function (a) { return key(a.id || null, a.words, a.fn); }), [M.ub, o.redo ? key("said-redo", "Redo", o.redo) : null])));
    M.t = setTimeout(function () { if (NOW === M) hush(); }, o.brief ? BRIEF : Math.max(MS, o.ms || 0));
    lay(); return M.n;
  }
  function hush(n) {
    var M = NOW; if (!M || (n && M.n !== n)) return; NOW = null; clearTimeout(M.t); if (box) box.textContent = "";
    if (M.gone) M.gone();
  }
  function away(as) { if (NOW && NOW.as === as) hush(); }
  // in the middle of the page (of the editing screen's room: its insert bar's middle), over what stands at the foot
  function place() {
    var m = box && box.firstChild; if (!m) return;
    var vw = window.innerWidth, vh = window.innerHeight, bar = document.getElementById("ed-bar"), mid = bar && bar.offsetWidth ? bar : document.getElementById("hosts"), r = mid ? mid.getBoundingClientRect() : null;
    var w = m.offsetWidth, h = m.offsetHeight, x = r && r.width ? r.left + r.width / 2 : vw / 2, left = Math.max(GAP, Math.min(vw - w - GAP, x - w / 2)), foot = vh - GAP - (parseFloat(getComputedStyle(box).paddingBottom) || 0), b = foot;
    var stand = Array.from(document.querySelectorAll(FEET)).filter(function (n) { var c = getComputedStyle(n); return (c.opacity !== "0" || n.matches(".pz-ctl")) && c.visibility !== "hidden"; }).map(function (n) { return n.getBoundingClientRect(); })
      .filter(function (q) { return q.width && q.height && q.left < left + w + 8 && q.right > left - 8; }).sort(function (p, q) { return q.bottom - p.bottom; });
    stand.forEach(function (q) { if (q.bottom > b - h && q.top < b && q.top - GAP - h > vh * 0.2) b = q.top - GAP; });
    m.style.left = left + "px"; m.style.bottom = vh - b + "px";
  }
  // measured once, right before the next paint: never in the middle of a page's own drawing (the measure would lay the whole page out)
  var frame = 0;
  function lay() { window.cancelAnimationFrame(frame); frame = window.requestAnimationFrame(place); }
  function soon() { if (NOW) { lay(); setTimeout(lay, 260); } }
  window.addEventListener("resize", lay); document.addEventListener("click", soon, true);
  // never in the way of what is dragged on the page: a press begun elsewhere may be let go under it
  function by(on) { if (box) box.classList.toggle("sd-by", on); }
  document.addEventListener("pointerdown", function (e) { by(!(box && box.contains(e.target))); }, true);
  ["pointerup", "pointercancel"].forEach(function (k) { document.addEventListener(k, function () { setTimeout(function () { by(false); }, 0); }, true); });
  // its Undo belongs to its page: another page shows, and it goes (one said as the page changes stays: the change led there)
  window.addEventListener("hashchange", function () { if (NOW && (NOW.here || (NOW.ub && Date.now() - NOW.at > JUST))) hush(); });
  // a line of Undo moved on: a further step, and the Undo beside the words would take back that one; taken back elsewhere, the words no longer hold
  if (PORTAL.history) PORTAL.history.moved = function (line, how) {
    var M = NOW; if (!M || !M.st || M.st.line !== line) return;
    if (how !== "push") hush(M.n); else if (M.ub) { M.ub.remove(); M.ub = null; lay(); }
  };

  // ---- 2. "click again"
  function sure(b, words, title) {
    if (b._sure) { b._sure(); return true; }
    var out = Array.from(b.childNodes).filter(function (n) { return n.nodeType === 3 || !/^(svg|i)$/i.test(n.nodeName); }), was = {},
      w = el("span", { text: words, style: "position:static;display:inline;width:auto;height:auto;clip-path:none;white-space:nowrap;font-size:var(--fz-14);color:inherit" });
    // an attribute as it was written, before the language in use turned it
    ["title", "aria-label", "style"].forEach(function (a) { var v = b.getAttribute(a), k = b._en && b._en[a]; was[a] = k && k[1] === v ? k[0] : v; });
    out.forEach(function (n) { n.remove(); }); b.appendChild(w); b.classList.add("sure"); b.style.cssText += ";border-color:var(--bad);color:var(--bad)" + (b.matches(".ib,.ico") ? ";display:inline-flex;align-items:center;justify-content:center;gap:var(--sp-8);width:auto;min-width:max-content;padding:0 var(--sp-12)" : ""); b.title = title || words; b.setAttribute("aria-label", words);
    var t = setTimeout(function () { b._sure(); }, SURE);
    b._sure = function () {
      clearTimeout(t); b._sure = null; w.remove(); out.forEach(function (n) { b.appendChild(n); }); b.classList.remove("sure");
      Object.keys(was).forEach(function (a) { if (was[a] == null) b.removeAttribute(a); else b.setAttribute(a, was[a]); });
    };
    return false;
  }

  // ---- 3. a notice at the corner
  function cornerOff(k) { if (notes) Array.from(notes.children).forEach(function (n) { if (n.id === k || n.getAttribute("data-src") === k) n.remove(); }); soon(); }
  function corner(o) {
    notes = held(notes, "wt-notes");
    cornerOff(o.id || o.src);
    var n = el("div", { class: "wt-note " + (o.kind || "new"), id: o.id || null, "data-src": o.src || null, role: "alertdialog", "aria-label": o.title }, [el("b", { class: "cd-n", text: o.title }), o.of ? el("small", { class: "wt-of", text: o.of }) : null, o.line ? el("p", { text: o.line }) : null]
      .concat((o.more || []).map(function (s) { return el("p", { class: "wt-said", text: s }); }), [el("div", { class: "wt-acts" }, o.acts || [])]));
    notes.appendChild(n); return n;
  }

  PORTAL.said = { say: say, hush: hush, away: away, sure: sure, corner: corner, cornerOff: cornerOff, MS: MS };
})();
