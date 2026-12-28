// Is it presented? The one question (step FX22): the app's show says so by the class `presenting` on the page's root (present/show.js), a
// downloaded file's own by the attribute `data-presenting` (viewer.js). Whoever has to know asks here, in the app and in a file; no other
// script reads either mark by itself (tests/test_presenting.py). What only has to go out of sight is hidden by the stylesheets, never left
// undrawn: a page is not drawn again as the show begins or ends, so what was left out would be missing afterwards.
(function () {
  var P = window.PORTAL = window.PORTAL || {};
  P.presenting = function () { var r = window.document && window.document.documentElement; return !!r && (r.classList.contains("presenting") || r.hasAttribute("data-presenting")); };

  // The bar of a show (step FX24, the owner's observation 491): the slide stands alone; a click, a tap or a move of the mouse brings the bar,
  // five seconds after the last of them it fades to nothing, and the mouse's pointer goes and comes with it. One rule, `wake()`, for a slide,
  // a dashboard, a wall screen and a downloaded file's own show: nothing else brings a bar (no other key, no change of slide, no presenter window).
  //   showBar({ bars: [nodes], hosts() -> the pages whose own styles hide the pointer, held() -> a card of its own stands, hand() -> the pen or the
  //            laser is in use, came() -> right before the bars show, brief(bar) -> this one stands on words }) -> { mark(): the pointer again, as the pen is
  //            taken or put down; rest(): it goes at once (the screen is blanked); off(): the show ended; up(): the bars show; look(): a bar was moved, `brief` asked again }
  // Gone it is the class `idle` (no press reaches it, a screen reader still finds it); the pointer gone is `data-still` on the page and its hosts.
  // By the keys: Tab brings it with its focus where the focus stands nowhere, or as it walks into it. It stays under the pointer, while the keys'
  // focus is in it and while a card one of its buttons opened stands. A pointer that did not leave its place on the SCREEN by NEAR pixels
  // was moved by nobody: a mouse that trembles, the page changing under it, a window going full screen.
  // A bar that found no place free of the slide's words (`brief`; step SW1, F190) shows for LOOK alone, also while the mouse goes on; it comes again as
  // the pointer nears its place (BY pixels), by a press, by a tap and by Tab, and stays under the pointer and with the focus as any.
  var STAY = 5000, FADE = 1600, AGAIN = 1000, REST = 1000, NEAR = 8, LOOK = 1500, BY = 48;
  P.showBar = function (o) {
    var W = window, D = document, bars = o.bars, gone = true, over = false, tab = false, keys = false, t = 0, from = null, last = null, GO = [], OFF = [], away = false, t2 = 0;
    function on(n, k, fn) { n.addEventListener(k, fn, true); OFF.push(function () { n.removeEventListener(k, fn, true); }); }
    function within(n) { return !!n && bars.some(function (b) { return b.contains(n); }); }
    function focused() { var a = D.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement; return a; }
    function mark() { var still = gone && !(o.hand && o.hand()); [D.documentElement].concat(o.hosts()).forEach(function (n) { n.toggleAttribute("data-still", still); }); }
    function set(v) { gone = v; away = false; clearTimeout(t2); bars.forEach(function (b) { b.classList.toggle("idle", v); }); mark(); }
    function held() { return over || (keys && within(focused())) || bars.some(function (b) { return b.querySelector('[aria-expanded="true"]'); }) || !!(o.held && o.held()); }
    function fade() { if (held()) { t = setTimeout(fade, AGAIN); return; } var a = focused(); if (within(a)) a.blur(); set(true); GO = bars.map(function (b) { return b.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE, easing: "ease" }); }); }      // the focus a press left there goes too: Space is the show's again
    function wake() { clearTimeout(t); t = setTimeout(fade, STAY); if (!gone) return; GO.forEach(function (g) { g.cancel(); }); if (o.came) o.came(); set(false); shortly(); }
    function brief() { return o.brief ? bars.filter(o.brief) : []; }
    function shortly() { clearTimeout(t2); if (brief().length) t2 = setTimeout(part, W.matchMedia("(pointer:coarse)").matches ? 2 * LOOK : LOOK); }
    function part() {
      var L = brief(); t2 = 0; if (gone || !L.length) return;
      if (L.some(function (b) { return b.matches(":hover") && over || (keys && b.contains(focused())) || b.querySelector('[aria-expanded="true"]'); })) { t2 = setTimeout(part, AGAIN / 2); return; }
      away = true; L.forEach(function (b) { b.classList.add("idle"); GO.push(b.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE / 4, easing: "ease" })); });
    }
    function back() { if (!away) return; away = false; GO.forEach(function (g) { g.cancel(); }); bars.forEach(function (b) { b.classList.remove("idle"); }); shortly(); }
    function nears(e) { return brief().some(function (b) { var r = b.getBoundingClientRect(); return e.clientX > r.left - BY && e.clientX < r.right + BY && e.clientY > r.top - BY && e.clientY < r.bottom + BY; }); }
    on(W, "pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var now = { x: e.screenX, y: e.screenY, t: e.timeStamp }; if (!last || now.t - last.t > REST) from = last || now; last = now;
      if (Math.hypot(now.x - from.x, now.y - from.y) >= NEAR) { from = now; wake(); if (away && nears(e)) back(); }
    });
    on(W, "click", function (e) { if (e.detail > 0) { keys = tab = false; back(); wake(); } });      // a press by a key is a click with no count
    on(W, "keydown", function (e) {
      tab = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey; if (!tab || !gone || (o.held && o.held())) return;
      var a = focused(), b = a && !a.contains(bars[0]) ? null : Array.from(bars[0].querySelectorAll("button:not(:disabled)")).filter(function (x) { return x.getClientRects().length; })[0];
      if (b) { e.preventDefault(); b.focus(); }
    });
    bars.forEach(function (b) {
      on(b, "focusin", function (e) { if (tab) { keys = true; back(); wake(); } else if (gone) e.target.blur(); });      // given back by a card that shut: not brought by it
      on(b, "pointerenter", function (e) { if (e.target === b && e.pointerType !== "touch") over = true; });
      on(b, "pointerleave", function (e) { if (e.target === b) over = false; });
    });
    set(true);
    return { mark: mark, rest: function () { clearTimeout(t); over = false; if (!gone) set(true); }, up: function () { return !gone; },
      look: function () { if (gone) return; if (!brief().length) { back(); clearTimeout(t2); t2 = 0; } else if (!away && !t2) shortly(); },
      off: function () { clearTimeout(t); clearTimeout(t2); OFF.forEach(function (f) { f(); }); gone = false; mark(); } };
  };

  // Where a small group of keys stands clear of the words (step SW1, F190): pure, values in, values out. The places are asked from the one nearest to
  // `home` outward: in a row along the top, in a column down either side; the first free of every word, and of every thing (a picture, a chart) where
  // there is one; none for keys of this size: the same with the next, smaller size; none at all: the smallest where it lies on the least (`on`).
  //   clearSpot({ home: { x, y }, n: how many keys, sizes: [[a key's side, the gap], ...] the largest first, room: { w, h }, foot: how much of the room's foot is not asked,
  //               words: [{ x, y, w, h }], things: [...], was: the last answer, kept while it is free }) -> { x, y, w, h, col, size (its place in `sizes`), on }
  function covers(r, L, pad) { return L.some(function (q) { return r.x - pad < q.x + q.w && r.x + r.w + pad > q.x && r.y - pad < q.y + q.h && r.y + r.h + pad > q.y; }); }
  // the room in squares of four pixels, what stands in them counted once (sums from the corner), so a place is asked with four of them however many words there are
  function counted(R, L, pad) {
    var C = 4, w = Math.ceil(R.w / C), h = Math.ceil(R.h / C), G = new Uint8Array(w * h), S = new Int32Array((w + 1) * (h + 1)), x, y, n;
    function at(v, up, most) { return Math.max(0, Math.min(most, up ? Math.ceil(v / C) : Math.floor(v / C))); }
    L.forEach(function (q) { var x0 = at(q.x - pad, 0, w), x1 = at(q.x + q.w + pad, 1, w), y1 = at(q.y + q.h + pad, 1, h); for (y = at(q.y - pad, 0, h); y < y1; y++) G.fill(1, y * w + x0, y * w + x1); });
    for (y = 0; y < h; y++) for (x = 0, n = 0; x < w; x++) { n += G[y * w + x]; S[(y + 1) * (w + 1) + x + 1] = S[y * (w + 1) + x + 1] + n; }
    return function (r) { var x0 = at(r.x, 0, w), x1 = at(r.x + r.w, 1, w), y0 = at(r.y, 0, h) * (w + 1), y1 = at(r.y + r.h, 1, h) * (w + 1); return S[y1 + x1] - S[y0 + x1] - S[y1 + x0] + S[y0 + x0]; };
  }
  P.clearSpot = function (o) {
    var PAD = 4, STEP = 8, R = o.room, words = o.words || [], things = o.things || [], least = null, k, i, L, long, one, x, y;
    if (o.was && !o.was.on && !covers(o.was, words, PAD) && o.was.x + o.was.w <= R.w && o.was.y + o.was.h <= R.h) return o.was;
    var onWords = counted(R, words, PAD), onThings = counted(R, things, 0);
    function put(px, py, col) { L.push({ x: px, y: py, w: col ? one : long, h: col ? long : one, col: !!col, size: k, on: false, far: Math.abs(px - o.home.x) + Math.abs(py - o.home.y) + (col ? 1 : 0) }); }
    for (k = 0; k < o.sizes.length; k++) {
      one = o.sizes[k][0]; long = one * o.n + o.sizes[k][1] * (o.n - 1); L = [];
      put(o.home.x, o.home.y);
      for (y = PAD; y + one <= R.h * 0.16; y += STEP) for (x = PAD + ((o.home.x - PAD) % STEP + STEP) % STEP; x + long + PAD <= R.w; x += STEP) put(x, y);      // in line with home, which stands in line with the title
      for (y = PAD; y + long <= R.h - (o.foot || 0); y += STEP) for (x = PAD; x + one <= R.w * 0.08; x += STEP) { put(x, y, true); put(R.w - x - one, y, true); }
      L.sort(function (a, b) { return a.far - b.far; });
      var free = L.filter(function (r) { return !onWords(r); });
      for (i = 0; i < free.length; i++) if (!onThings(free[i])) return free[i];
      if (free.length) return free[0];
    }
    L.slice(0, 400).forEach(function (r) { var c = onWords(r); if (!least || c < least.c) least = { c: c, r: r }; });
    least.r.on = true; return least.r;
  };

  // A finger drawn across a show (step SW1, F433): one rule for the app's show and a downloaded file's. To the left the next, to the right the one before.
  //   swipe(node, { can(event) -> whether the show takes it now, go(1 | -1) }) -> off()
  // What a finger does by itself on the thing it lands on stays that thing's: a field, a slider and a controller, whatever says a drag is its own
  // (`touch-action`: a map, a wipe, a pad), whatever scrolls sideways; two fingers, and a finger that goes up or down, are nobody's here.
  var FAR = 48, STEEP = 1.5;
  function takes(e) {
    return (e.composedPath ? e.composedPath() : []).some(function (n) {
      if (!n || n.nodeType !== 1) return false; if (n.matches("input,select,textarea,[contenteditable],[role=slider],[role=scrollbar],[draggable=true],iframe")) return true;
      var c = window.getComputedStyle(n), t = c.touchAction; return t === "none" || t === "pan-y" || (n.scrollWidth > n.clientWidth + 1 && /auto|scroll/.test(c.overflowX));
    });
  }
  P.swipe = function (node, o) {
    var a = null; function pt(e) { var t = e.changedTouches[0]; return { x: t.clientX, y: t.clientY }; }
    var F = { touchstart: function (e) { a = e.touches.length === 1 && o.can(e) && !takes(e) ? pt(e) : null; },
      touchmove: function (e) { if (a && (e.touches.length > 1 || e.defaultPrevented)) a = null; },
      touchend: function (e) { var s = a, z; a = null; if (!s || e.touches.length) return; z = pt(e); var dx = z.x - s.x, dy = z.y - s.y; if (Math.abs(dx) >= FAR && Math.abs(dx) > STEEP * Math.abs(dy) && o.can(e)) o.go(dx < 0 ? 1 : -1); },
      touchcancel: function () { a = null; } };
    Object.keys(F).forEach(function (k) { node.addEventListener(k, F[k], { passive: true }); });
    return function () { Object.keys(F).forEach(function (k) { node.removeEventListener(k, F[k], { passive: true }); }); };
  };
})();
