// Hold to see the working (PORTAL.working; plan step TD7 of docs/plan-editor.md, section 22; the owner's observation 176, T7: "Press and hold:
// every figure on the slide shows where it comes from, its file, its rows, its sum. Let go and the slide is clean again"; on a dashboard
// "every tile at once"; decisions 3624 to 3627). No model: a figure's working is values its page's own engine hands (`work` beside `figs`,
// widgets/reading.js), said by the register's fixed frames (`work…`, three languages), the same values always the same words.
//
//   say(w, o) -> { head, lines: [sentences], text }   w: { v (the figure as the page writes it), how ("sum" | "avg" | "count" | "ratio" | "is": a count of a line's own, a smallest ...),
//     m (the measure's name), n (lines counted), file, when, f: [filters as words], own (true: its own filters, whatever the page says) };
//     o: { frames (the register's frames of the language in use), lang }. Pure.
//   rows(n, lang) -> "1,284" written in the language's way. Pure.
//   hold(root, o) -> { on(), off() }   the screen part: a press held HOLD ms without moving on `root` (never on a control), or the key W
//     held, lays a card over each figure `o.list()` names ([{ node, w }]), until it is let go (the press ends, the key comes up, Escape, the
//     page scrolls); `o.can()` false (an editing screen, a switch off) does nothing. The click that ends a hold is eaten. Nothing is kept.
// tools/check-working.mjs checks it; run by tests/test_working.py.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var HOW = ["sum", "avg", "count", "ratio", "is"], HOLD = 450, MOVE = 6;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function clean(s, n) { return String(s == null ? "" : s).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || 120); }
  function fill(fr, vals) { return String(fr || "").replace(/\{(\w+)\}/g, function (m, k) { return vals[k] != null ? String(vals[k]) : ""; }); }
  function rows(n, lang) {
    n = Math.max(0, Math.round(+n || 0)); var sep = lang === "fr" ? "\u202f" : lang === "es" ? "." : ",";
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  }
  function say(w, o) {
    w = isObj(w) ? w : {}; o = o || {}; var F = isObj(o.frames) ? o.frames : {}, lang = o.lang || "en";
    var how = HOW.indexOf(w.how) >= 0 ? w.how : "sum", n = Math.max(0, Math.round(+w.n || 0));
    var vals = { v: clean(w.v, 40), m: clean(w.m, 80), rows: n === 1 ? fill(F.workRow, {}) : fill(F.workRows, { n: rows(n, lang) }), file: clean(w.file, 80), when: clean(w.when, 60) };
    var lines = [fill(F["work" + how.charAt(0).toUpperCase() + how.slice(1)], vals)];
    if (vals.file) lines.push(fill(vals.when ? F.workFrom : F.workFrom0, vals));
    var fs = (Array.isArray(w.f) ? w.f : []).map(function (x) { return clean(x, 80); }).filter(Boolean).slice(0, 6);
    lines.push(fs.length ? fill(w.own ? F.workOwn : F.workF, { f: fs.join(" · ") }) : fill(F.workF0, {}));
    lines = lines.filter(Boolean);
    return { head: vals.m || vals.v, lines: lines, text: lines.join(" ") };
  }
  // ---- the screen part: one layer at a time; the document's listeners laid once, each place's root remembered while it stands
  var ROOTS = [], LAYER = null, T = null, AT = null, EAT = false, KEY = false;
  function control(t) { return !!(t && t.closest && t.closest("button,a,input,select,textarea,[contenteditable],[role=button],[role=slider],[role=tab],.cv-chip,.cv-ctl,[data-ctl]")); }
  function canOf(x) { try { return !!x.root.isConnected && (typeof x.o.can === "function" ? !!x.o.can() : true); } catch (e) { return false; } }
  function off() { clearTimeout(T); T = null; AT = null; if (LAYER) { LAYER.remove(); LAYER = null; } }
  function lay(xs) {
    if (LAYER) return; var D = xs[0].root.ownerDocument || G.document, W = D.defaultView || G, vw = W.innerWidth || 1024, vh = W.innerHeight || 768, layer = D.createElement("div");
    layer.className = "wk-layer"; layer.id = "wk-layer"; layer.setAttribute("role", "status"); layer.setAttribute("aria-live", "polite");
    xs.forEach(function (x) {
      var list = [], lang = "en", fr = null; try { list = x.o.list() || []; lang = x.o.lang ? x.o.lang() : "en"; fr = x.o.frames ? x.o.frames() : null; } catch (e) { list = []; }
      list.forEach(function (it, i) {
        if (!it || !it.node || !it.node.getBoundingClientRect) return; var r = it.node.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > vh) return;
        var s = say(it.w, { frames: fr, lang: lang }), c = D.createElement("div"), b = D.createElement("b"); c.className = "wk-card"; c.setAttribute("data-wk", String(it.id || i)); c.setAttribute("translate", "no");
        b.textContent = s.head; c.appendChild(b); s.lines.forEach(function (l) { var sp = D.createElement("span"); sp.textContent = l; c.appendChild(sp); });
        c.style.left = Math.max(8, Math.min(vw - 288, Math.round(r.left + 8))) + "px"; c.style.top = Math.max(8, Math.min(vh - 40, Math.round(r.top + 8))) + "px";
        layer.appendChild(c);
      });
    });
    if (layer.firstChild) { D.body.appendChild(layer); LAYER = layer; }
  }
  // (plan step PF7) a place's root is remembered weakly: a root that leaves the page is let go with its listeners (the deep review's
  // P13: every dashboard editing screen's grid was kept here); where the browser has no weak reference, a root once seen on the page and
  // gone from it is dropped at the next remembering
  var WR = typeof WeakRef === "function" && typeof WeakMap === "function", OF = WR ? new WeakMap() : null;
  function each() { var out = []; ROOTS = ROOTS.filter(function (r) { var x = WR ? (r.deref() && OF.get(r.deref())) : r; if (!x) return false; if (!WR) { if (x.root.isConnected) x.seen = 1; else if (x.seen) return false; } out.push(x); return true; }); return out; }
  function live() { return each().filter(canOf); }
  function docOnce(D) {
    if (!D || D.__wkOn) return; D.__wkOn = 1;
    function up() { if (T) { clearTimeout(T); T = null; } AT = null; if (LAYER && !KEY) off(); }
    D.addEventListener("pointerup", up, true); D.addEventListener("pointercancel", up, true);
    D.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && LAYER) { KEY = false; off(); return; }
      if ((e.key !== "w" && e.key !== "W") || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      var t = e.composedPath ? e.composedPath()[0] : e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || ""))) return;
      var xs = live(); if (!xs.length) return; KEY = true; lay(xs);
    });
    D.addEventListener("keyup", function (e) { if ((e.key === "w" || e.key === "W") && KEY) { KEY = false; off(); } });
    (D.defaultView || G).addEventListener("scroll", function () { if (LAYER) { KEY = false; off(); } }, true);
  }
  function hold(root, o) {
    if (!root || typeof root.addEventListener !== "function") return null; o = o || {};
    var mine = each().filter(function (x) { return x.root === root; })[0]; if (mine) { mine.o = o; return { on: function () { lay([mine]); }, off: off }; }
    var x = { root: root, o: o }; if (WR) { OF.set(root, x); ROOTS.push(new WeakRef(root)); } else ROOTS.push(x); docOnce(root.ownerDocument || G.document);
    root.addEventListener("pointerdown", function (e) {
      EAT = false;      // a new press: the click of a hold before it, which never came, is not this one's
      if (e.button || control(e.composedPath ? e.composedPath()[0] : e.target) || !canOf(x)) return;
      off(); AT = { x: e.clientX, y: e.clientY }; T = setTimeout(function () { T = null; lay([x]); if (LAYER) EAT = true; }, HOLD);
    });
    root.addEventListener("pointermove", function (e) { if (AT && !LAYER && Math.abs(e.clientX - AT.x) + Math.abs(e.clientY - AT.y) > MOVE) off(); });
    root.addEventListener("contextmenu", function (e) { if (LAYER || EAT) e.preventDefault(); });
    root.addEventListener("click", function (e) { if (EAT) { EAT = false; e.stopPropagation(); e.preventDefault(); } }, true);
    return { on: function () { lay([x]); }, off: off };
  }
  P.working = { say: say, rows: rows, hold: hold, HOW: HOW, HOLD: HOLD };
})();
