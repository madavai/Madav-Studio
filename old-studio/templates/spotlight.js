// Spotlight while presenting (plan step Y3; the owner's observations 95, idea H, and 158: "Double click": a double click on a tile
// spotlights it, enlarged to the middle, the rest dimmed; again, or Escape, puts it back; a single click still filters). The pure
// rules: values in, values out; no page, no screen, no clock and no element named. One capability for a dashboard's tile and a
// slide's live chart or block: the screen part (templates/spotbox.js) asks these rules each time, never a rule of its own;
// tools/check-spotlight.mjs checks them.
//
//   PORTAL.spotlight.can({ mode, on })          where it plays: mode "read" | "show" | "file" (a dashboard or a slide read, presented
//                                               or in a downloaded file) and never "edit" (an editing screen); `on` what the double
//                                               click met: "" a tile or a thing, "control" a field, a list or a button of the head,
//                                               "own" a tile whose double click already does something of its own (a table typed
//                                               in place opens its panel): never there
//   PORTAL.spotlight.next(state, ev)            the gesture: state { id } (the tile or thing spotlit, "" none); ev { k, id }:
//                                               "dbl" a double click (on a tile: spotlights it; while one is spotlit, wherever it is:
//                                               puts it back), "esc" Escape (puts it back and is eaten, so the show goes on), "veil"
//                                               a click on the dimmed rest (puts it back), "click" a single click (nothing: it still
//                                               filters), "gone" the page or slide left (put back at once, no motion). The answer
//                                               { id, act: "spot" | "back" | "drop" | "", eat }
//   PORTAL.spotlight.target(tile, stage)        which rectangle: `tile` where it stands, `stage` the room it may take (the screen for
//                                               a dashboard, the slide for a slide's thing), each { x, y, w, h } in the screen's
//                                               pixels. The answer { s, dx, dy, x, y, w, h }: enlarged by `s` around its middle (as
//                                               large as FILL of the stage allows in both directions, never above MAX; a tile larger
//                                               than that is made whole on the stage), its middle moved by dx, dy to the stage's
//                                               middle, and the rectangle it then takes
//   PORTAL.spotlight.at(k, to, ease)            the way there at k (0 to 1): { s, dx, dy, dim }, eased by L1's own curve (`ease`, the
//                                               motion engine's PORTAL.motion.ease, its "soft"); the dim goes from 0 to DIM; k 1 is
//                                               where it stands (reduced motion: k is 1 at once)
//   A spotlight step (plan step ST7; the owner's observation 174, "S9 spotlight": "A step lights a place on the slide, not a thing: a circle
//   of light glides from one spot to the next and the rest goes dark"). One rule with Y3: the same dark layer (PORTAL.spotbox.dark) and
//   these rules, never Y3's enlarging. A step's stop is values { x, y, w, h, f } in inches: its middle, its size and its shape (FS)
//   PORTAL.spotlight.stopClean(sl, size)        a stop made safe on a slide of `size` { w, h } (inches): inside the slide, at least STOP_MIN
//                                               across, a circle as high as it is wide; `undefined` where it is none
//   PORTAL.spotlight.seed(boxes, size)          a first stop for a step from where its things stand ([{ x, y, w, h }], inches): a circle round
//                                               them all; none: the slide's middle. Taken once when the spotlight is turned on, then a value of
//                                               the step's own (the light never follows a step's things)
//   PORTAL.spotlight.stop(sl, px)               the stop's rectangle in a drawing's pixels { x, y, w, h, f } (x, y its top left)
//   PORTAL.spotlight.round(boxes, sl, pad)      the light of a step on a dashboard (plan step AF-B3; the owner's observation 327, "Same card,
//                                               follows tiles"): its rectangle in pixels round the step's tiles as they stand now ([{ x, y, w,
//                                               h }], pixels), `pad` pixels round them (8), in the shape the step keeps (`sl.f`; none said: a
//                                               box, its corner a tile's) and as large as it says against its tiles (`sl.w`: 1 just round
//                                               them, ROUND_S its least, its most and what a new one says); never a kept place: the tiles
//                                               flow with the window, so the light follows them. null: the step lights nothing that shows
//   PORTAL.spotlight.glide(a, b, k, ease)       the light between two rectangles at k (0 to 1), on L1's "soft" curve; `a` none: it opens at `b`
//   PORTAL.spotlight.hole(sl, size, n)          the dark laid over a slide for a file: the slide whole and the stop cut out, as a free form's
//                                               point runs (0 to 100000 of the slide's box; the hole by the even-odd rule), `n` points round
//   PORTAL.spotlight.DARK, GLIDE, FS, STOP_MIN  how dark outside the light (72 per cent), the glide's time (ms), the shapes, the least size
//   PORTAL.spotlight.MS, DIM, FILL, MAX         the way's time (ms), how dark the rest grows, how much of the stage it takes, the most
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  var MS = 360, DIM = 1, FILL = 0.86, MAX = 3, MODES = { read: 1, show: 1, file: 1 };
  function num(v) { v = +v; return isFinite(v) ? v : 0; }
  function c01(k) { k = num(k); return k < 0 ? 0 : k > 1 ? 1 : k; }
  function r2(v) { return Math.floor(v * 100 + 1e-9) / 100; }                 // down, so it never takes more than FILL
  function box(r) { r = r || {}; return { x: num(r.x != null ? r.x : r.left), y: num(r.y != null ? r.y : r.top), w: Math.max(0, num(r.w != null ? r.w : r.width)), h: Math.max(0, num(r.h != null ? r.h : r.height)) }; }

  function can(o) { o = o || {}; return !!MODES[o.mode] && !o.on; }
  function next(state, ev) {
    var id = String((state && state.id) || ""), k = ev && ev.k, to = String((ev && ev.id) || "");
    if (k === "dbl") return id ? { id: "", act: "back", eat: true } : to ? { id: to, act: "spot", eat: true } : { id: "", act: "", eat: false };
    if (k === "esc") return id ? { id: "", act: "back", eat: true } : { id: "", act: "", eat: false };
    if (k === "veil") return id ? { id: "", act: "back", eat: true } : { id: "", act: "", eat: false };
    if (k === "gone") return id ? { id: "", act: "drop", eat: false } : { id: "", act: "", eat: false };
    return { id: id, act: "", eat: false };                           // a single click, a key, anything else: nothing changes
  }
  function target(tile, stage) {
    var t = box(tile), st = box(stage);
    if (!t.w || !t.h || !st.w || !st.h) return { s: 1, dx: 0, dy: 0, x: t.x, y: t.y, w: t.w, h: t.h };
    var s = r2(Math.min(st.w * FILL / t.w, st.h * FILL / t.h, MAX)), w = t.w * s, h = t.h * s;
    var cx = st.x + st.w / 2, cy = st.y + st.h / 2;
    return { s: s, dx: Math.round(cx - (t.x + t.w / 2)), dy: Math.round(cy - (t.y + t.h / 2)), x: Math.round(cx - w / 2), y: Math.round(cy - h / 2), w: Math.round(w), h: Math.round(h) };
  }
  function at(k, to, ease) {
    k = c01(k); to = to || {}; var e = typeof ease === "function" ? ease("soft", k) : k, s = num(to.s) || 1;
    return { s: 1 + (s - 1) * e, dx: num(to.dx) * e, dy: num(to.dy) * e, dim: DIM * c01(e) };
  }
  // ---- a spotlight step (plan step ST7)
  var DARK = 0.72, GLIDE = 700, FS = ["circle", "oval", "box"], STOP_MIN = 0.3;
  function r2s(v) { return Math.round(v * 100) / 100; }
  function stopClean(sl, size) {
    if (!sl || typeof sl !== "object") return undefined; size = size || {}; var W = Math.max(1, num(size.w) || 10), H = Math.max(1, num(size.h) || 5.63), f = FS.indexOf(sl.f) >= 0 ? sl.f : "circle";
    var x = +sl.x, y = +sl.y, w = +sl.w, h = +sl.h; if (!isFinite(x) || !isFinite(y) || !isFinite(w)) return undefined;
    var top = Math.max(W, H) * 1.5; w = Math.max(STOP_MIN, Math.min(top, w)); h = f === "circle" ? w : Math.max(STOP_MIN, Math.min(top, isFinite(h) ? h : w));
    var q = { x: r2s(Math.max(0, Math.min(W, x))), y: r2s(Math.max(0, Math.min(H, y))), w: r2s(w), h: r2s(h) }; if (f !== "circle") q.f = f; return q;
  }
  function seed(boxes, size) {
    size = size || {}; var W = Math.max(1, num(size.w) || 10), H = Math.max(1, num(size.h) || 5.63), x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    (Array.isArray(boxes) ? boxes : []).forEach(function (b) { if (!b) return; var a = box(b); if (!(a.w || a.h)) return; x0 = Math.min(x0, a.x); y0 = Math.min(y0, a.y); x1 = Math.max(x1, a.x + a.w); y1 = Math.max(y1, a.y + a.h); });
    if (x0 === Infinity) return stopClean({ x: W / 2, y: H / 2, w: Math.min(W, H) * 0.45 }, size);
    return stopClean({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: Math.max(x1 - x0, y1 - y0) * 1.2 + 0.3 }, size);
  }
  function stop(sl, px) { px = num(px) || 1; if (!sl) return null; var w = num(sl.w) * px, h = num(sl.h != null ? sl.h : sl.w) * px; return { x: Math.round(num(sl.x) * px - w / 2), y: Math.round(num(sl.y) * px - h / 2), w: Math.round(w), h: Math.round(h), f: FS.indexOf(sl.f) >= 0 ? sl.f : "circle" }; }
  var ROUND_S = [0.5, 3, 1];
  function round(boxes, sl, pad) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; pad = +pad >= 0 ? +pad : 8;
    (Array.isArray(boxes) ? boxes : []).forEach(function (b) { if (!b) return; var a = box(b); if (!(a.w > 0) || !(a.h > 0)) return; x0 = Math.min(x0, a.x); y0 = Math.min(y0, a.y); x1 = Math.max(x1, a.x + a.w); y1 = Math.max(y1, a.y + a.h); });
    if (x0 === Infinity) return null;
    var f = sl && FS.indexOf(sl.f) >= 0 ? sl.f : "box", k = sl && isFinite(+sl.w) && +sl.w > 0 ? Math.max(ROUND_S[0], Math.min(ROUND_S[1], +sl.w)) : ROUND_S[2];
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = x1 - x0 + 2 * pad, h = y1 - y0 + 2 * pad;
    if (f === "circle") w = h = Math.sqrt(w * w + h * h);              // the circle through the corners of its tiles' box
    else if (f === "oval") { w *= Math.SQRT2; h *= Math.SQRT2; }       // the oval through them
    w *= k; h *= k;
    var q = { x: Math.round(cx - w / 2), y: Math.round(cy - h / 2), w: Math.round(w), h: Math.round(h), f: f }; if (f === "box") q.r = pad + 12;      // its corner follows a tile's
    return q;
  }
  function glide(a, b, k, ease) {
    b = box(b); if (!a) return b; a = box(a); var e = typeof ease === "function" ? ease("soft", c01(k)) : c01(k), m = function (p, q) { return Math.round(p + (q - p) * e); };
    return { x: m(a.x, b.x), y: m(a.y, b.y), w: m(a.w, b.w), h: m(a.h, b.h) };
  }
  function hole(sl, size, n) {
    size = size || {}; var W = Math.max(1, num(size.w) || 10), H = Math.max(1, num(size.h) || 5.63), q = stopClean(sl, size); if (!q) return null; n = Math.max(12, Math.min(96, Math.floor(num(n) || 48)));
    var X = function (v) { return Math.round(Math.max(0, Math.min(100000, v / W * 100000))); }, Y = function (v) { return Math.round(Math.max(0, Math.min(100000, v / H * 100000))); }, f = q.f || "circle", pts = [];
    if (f === "box") { var hw = q.w / 2, hh = q.h / 2, r = Math.min(hw, hh) * 0.18; [[q.x - hw, q.y - hh], [q.x - hw, q.y + hh], [q.x + hw, q.y + hh], [q.x + hw, q.y - hh]].forEach(function (c, i) { var sx = c[0] < q.x ? 1 : -1, sy = c[1] < q.y ? 1 : -1; if (i % 2 === 0) { pts.push(X(c[0] + sx * r), Y(c[1]) ); pts.push(X(c[0]), Y(c[1] + sy * r)); } else { pts.push(X(c[0]), Y(c[1] + sy * r)); pts.push(X(c[0] + sx * r), Y(c[1])); } }); }
    else for (var i = 0; i < n; i++) { var t = -i / n * Math.PI * 2; pts.push(X(q.x + Math.cos(t) * q.w / 2), Y(q.y + Math.sin(t) * q.h / 2)); }
    return [[0, 0, 100000, 0, 100000, 100000, 0, 100000], pts];
  }
  P.spotlight = { can: can, next: next, target: target, at: at, MS: MS, DIM: DIM, FILL: FILL, MAX: MAX,
    stopClean: stopClean, seed: seed, stop: stop, round: round, ROUND_S: ROUND_S, glide: glide, hole: hole, DARK: DARK, GLIDE: GLIDE, FS: FS, STOP_MIN: STOP_MIN };
})();
