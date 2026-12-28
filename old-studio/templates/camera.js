// The camera (PORTAL.camera; plan steps FX1 and F1 of docs/plan-editor.md, sections 17 and 22; the owner's observations 163, "the camera
// flying through one world", and 174, "X1 the camera (a step moves the view)"): the pure rules. Values in, values out; no page, no
// screen, no element, no clock and no browser call: the same values always give the same answer. The canvas's strip cleaning
// (`canvas/objects.js`), the one drawer of steps (`canvas/guides.js`, `stepShow`: a slide's drawing and a dashboard's board), the editing
// screen's card (`editor/camstep.js`) and the presentation file (`present/export.js`) ask them; tools/check-frd.mjs checks them, run
// by tests/test_frd.py.
//
// A step's view, kept on the step as `cm` (values, never code):
//   { f: 1 }           the view follows the step's things: the box round them with room, as large as the slide lets it
//   { x, y, z }        a place of its own: the view's middle in inches and its zoom (1: the whole slide; 8 at most)
// A step that keeps none shows the whole: walking on to it flies "up to the whole". On a dashboard the tiles flow with the window, so a
// step's view there always follows its tiles (`{ f: 1 }`): a tour from tile to tile.
//
//   Z, ROOM, GLIDE, TOUR    the zoom's limits [least, most, a view of one's own starts at], the room round the things, the milliseconds a
//                           move takes, the most a dashboard's board is enlarged
//   clean(v)                a step's view cleaned (undefined: none)
//   round(boxes)            the box round boxes ({ x, y, w, h }), or null
//   view(cm, boxes, size)   -> { x, y, z }: the middle and the zoom a step shows, held inside the slide (no edge of the view beyond it);
//                           `boxes` the step's things where it follows them; no view, or nothing to follow: the whole
//   whole(size)             the whole slide as a view;  same(a, b) whether two views are one
//   css(v, size, px)        -> { s, tx, ty }: the drawing's transform about its top left corner, in pixels (`px` a inch)
//   mix(a, b, k, ease)      the view at the progress k (0 to 1) between two, eased (the motion engine's `ease` handed in; none: even)
//   frame(objs, v, size, scale) -> the things as that view sees them, enlarged about its middle (a presentation file's slide a stop);
//                           `scale(q, { k, x, y })` the canvas's own rule for one thing (its words and lines in proportion)
//   tour(boxes, stage, max) -> { s, tx, ty } | null: a dashboard's board moved and enlarged so the boxes fill the stage, both in the
//                           board's own pixels (its top left corner the origin)
//   stops(steps)            the steps that keep a view, by id;  has(steps) whether any does
//   line(cm)                in a few words: "Whole", "Its things", "A place of its own · 2×"
//
// One endless canvas (plan step AL7; the owner's observation 176, "A7 one endless canvas (the deck as a map of places the show flies
// between)"): a presentation's slides laid on one plane, and the camera over that plane.
//   MAP                     its measures: the most places in a district's row, the gaps and a district's heading in parts of a slide,
//                           the room round the whole, how far a flight lifts
//   map(slides, secs, size) -> { order, places: { id: { x, y, w, h, n, sec } }, secs: [{ name, x, y, w, h }], whole: { x, y, w, h } }
//                           in inches: `slides` the addresses in order, `secs` the section's name of each (a list beside it, or
//                           a function of the address; "" for none): a run of slides of one section is a district, its places in
//                           rows under its name, the districts side by side and wrapped
//   over(box, stage, px, room) -> { s, tx, ty }: the plane's transform (about its top left corner, `px` pixels an inch at scale 1) that
//                           fits the box into the stage ({ x, y, w, h } in pixels), `room` times the box (1: exactly)
//   fly(a, b, k, stage, ease) -> the plane's transform at the progress k of a flight between two: the middle moves eased, the zoom
//                           in proportion and lifted in the middle by how far apart the two are
//   far(a, b, stage)        how many stages apart two transforms look;  flyMs(a, b, stage) the milliseconds a flight takes
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var Z = [1, 8, 2], ROOM = 1.8, GLIDE = 800, TOUR = 2.5, FILL = 0.86;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function c01(k) { k = +k; return k > 0 ? (k < 1 ? k : 1) : 0; }
  function dims(size) { size = isObj(size) ? size : {}; return { w: fin(size.w) && size.w > 0 ? size.w : 10, h: fin(size.h) && size.h > 0 ? size.h : 5.63 }; }
  function clean(v) {
    if (!isObj(v)) return undefined;
    if (v.f === 1 || v.f === true) return { f: 1 };
    if (!fin(v.x) || !fin(v.y) || !fin(v.z)) return undefined;
    return { x: r2(Math.max(0, Math.min(60, v.x))), y: r2(Math.max(0, Math.min(60, v.y))), z: r2(Math.max(Z[0], Math.min(Z[1], v.z))) };
  }
  function round(boxes) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    (Array.isArray(boxes) ? boxes : []).forEach(function (b) {
      if (!isObj(b) || !fin(b.x) || !fin(b.y) || !(b.w > 0) || !(b.h > 0)) return;
      x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.w); y1 = Math.max(y1, b.y + b.h);
    });
    return x0 === Infinity ? null : { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  function whole(size) { var S = dims(size); return { x: r2(S.w / 2), y: r2(S.h / 2), z: 1 }; }
  function hold(v, S) {
    var z = Math.max(Z[0], Math.min(Z[1], v.z)), hw = S.w / (2 * z), hh = S.h / (2 * z);
    return { x: r2(Math.max(hw, Math.min(S.w - hw, v.x))), y: r2(Math.max(hh, Math.min(S.h - hh, v.y))), z: r2(z) };
  }
  function view(cm, boxes, size) {
    var S = dims(size), c = clean(cm); if (!c) return whole(S);
    if (c.f) {
      var b = round(boxes); if (!b) return whole(S);
      return hold({ x: b.x + b.w / 2, y: b.y + b.h / 2, z: Math.min(S.w / (b.w * ROOM), S.h / (b.h * ROOM)) }, S);
    }
    return hold(c, S);
  }
  function same(a, b) { return !!a && !!b && Math.abs(a.x - b.x) < 0.006 && Math.abs(a.y - b.y) < 0.006 && Math.abs(a.z - b.z) < 0.006; }
  function css(v, size, px) {
    var S = dims(size); v = isObj(v) && fin(v.z) ? v : whole(S); px = fin(px) && px > 0 ? px : 96;
    return { s: v.z, tx: Math.round((S.w / 2 - v.x * v.z) * px * 100) / 100, ty: Math.round((S.h / 2 - v.y * v.z) * px * 100) / 100 };
  }
  function mix(a, b, k, ease) {
    var e = typeof ease === "function" ? ease("soft", c01(k)) : c01(k), m = function (p, q) { return r2(p + (q - p) * e); };
    return { x: m(a.x, b.x), y: m(a.y, b.y), z: m(a.z, b.z) };
  }
  function frame(objs, v, size, scale) {
    var S = dims(size), list = Array.isArray(objs) ? objs : []; if (!isObj(v) || !fin(v.z) || same(v, whole(S))) return list;
    var F = { k: v.z, x: r2(S.w / 2 - v.x * v.z), y: r2(S.h / 2 - v.y * v.z) };
    return list.map(function (q) {
      if (!isObj(q) || !fin(q.x) || !fin(q.y)) return q;
      var d = JSON.parse(JSON.stringify(q));
      if (typeof scale === "function") return scale(d, F) || d;
      d.x = r2(F.x + q.x * F.k); d.y = r2(F.y + q.y * F.k); if (fin(q.w)) d.w = r2(q.w * F.k); if (fin(q.h)) d.h = r2(q.h * F.k); return d;
    });
  }
  function tour(boxes, stage, max) {
    var b = round(boxes); if (!b || !isObj(stage) || !(stage.w > 0) || !(stage.h > 0)) return null;
    var top = fin(max) && max >= 1 ? max : TOUR, s = Math.max(0.4, Math.min(top, stage.w * FILL / b.w, stage.h * FILL / b.h));
    s = Math.round(s * 1000) / 1000;
    return { s: s, tx: Math.round(stage.x + stage.w / 2 - (b.x + b.w / 2) * s), ty: Math.round(stage.y + stage.h / 2 - (b.y + b.h / 2) * s) };
  }
  function stops(steps) { var out = {}; (Array.isArray(steps) ? steps : []).forEach(function (s) { var c = isObj(s) ? clean(s.cm) : undefined; if (c && typeof s.id === "string") out[s.id] = c; }); return out; }
  function has(steps) { return Object.keys(stops(steps)).length > 0; }
  function line(cm) { var c = clean(cm); return !c ? "Whole" : c.f ? "Its things" : "A place of its own · " + (Math.round(c.z * 10) / 10) + "×"; }
  // ---- one endless canvas (plan step AL7)
  var MAP = { COLS: 4, WRAP: 9, GAP: 0.16, HEAD: 0.22, ROOM: 1.08, LIFT: 0.22 };
  function map(slides, secs, size) {
    var S = dims(size), seen = {}, ids = [], names = [];
    (Array.isArray(slides) ? slides : []).forEach(function (id, i) {
      if (typeof id !== "string" || !id || seen[id]) return; seen[id] = 1;
      var nm = typeof secs === "function" ? secs(id) : Array.isArray(secs) ? secs[i] : ""; ids.push(id); names.push(typeof nm === "string" ? nm.replace(/\s+/g, " ").trim().slice(0, 60) : "");
    });
    var runs = []; ids.forEach(function (id, i) { var r = runs[runs.length - 1]; if (!r || r.name !== names[i]) runs.push(r = { name: names[i], ids: [] }); r.ids.push(id); });
    var gx = r2(S.w * MAP.GAP), gy = r2(S.h * MAP.GAP), one = runs.length < 2 && !(runs[0] && runs[0].name), places = {}, out = [], x = 0, y = 0, rowH = 0, n = 0, W = 0, H = 0;
    var lim = MAP.WRAP * S.w + (MAP.WRAP - 1) * gx;
    runs.forEach(function (r) {
      var cols = Math.min(one ? 8 : MAP.COLS, Math.max(1, Math.ceil(Math.sqrt(r.ids.length)))), rows = Math.ceil(r.ids.length / cols), head = one ? 0 : r2(S.h * MAP.HEAD);
      var w = r2(cols * S.w + (cols - 1) * gx), h = r2(head + rows * S.h + (rows - 1) * gy);
      if (x > 0 && x + w > lim) { x = 0; y = r2(y + rowH + 3 * gy); rowH = 0; }
      r.ids.forEach(function (id, k) { n++; places[id] = { x: r2(x + (k % cols) * (S.w + gx)), y: r2(y + head + Math.floor(k / cols) * (S.h + gy)), w: S.w, h: S.h, n: n, sec: r.name }; });
      if (!one) out.push({ name: r.name, x: x, y: y, w: w, h: h });
      W = Math.max(W, x + w); H = Math.max(H, y + h); rowH = Math.max(rowH, h); x = r2(x + w + 3 * gx);
    });
    return { order: ids, places: places, secs: out, whole: { x: 0, y: 0, w: r2(W), h: r2(H) } };
  }
  function over(box, stage, px, room) {
    if (!isObj(box) || !(box.w > 0) || !(box.h > 0) || !isObj(stage) || !(stage.w > 0) || !(stage.h > 0)) return { s: 1, tx: 0, ty: 0 };
    px = fin(px) && px > 0 ? px : 96; room = fin(room) && room >= 1 ? room : 1;
    var s = Math.min(stage.w / (box.w * px * room), stage.h / (box.h * px * room)), r4 = function (v) { return Math.round(v * 10000) / 10000; };
    return { s: r4(s), tx: r2((stage.x || 0) + stage.w / 2 - (box.x + box.w / 2) * px * s), ty: r2((stage.y || 0) + stage.h / 2 - (box.y + box.h / 2) * px * s) };
  }
  function mid(t, stage) { return { x: ((stage.x || 0) + stage.w / 2 - t.tx) / t.s, y: ((stage.y || 0) + stage.h / 2 - t.ty) / t.s }; }
  function far(a, b, stage) {
    if (!isObj(a) || !isObj(b) || !isObj(stage) || !(stage.w > 0) || !(a.s > 0) || !(b.s > 0)) return 0;
    var p = mid(a, stage), q = mid(b, stage), d = Math.sqrt((p.x - q.x) * (p.x - q.x) + (p.y - q.y) * (p.y - q.y)) * Math.min(a.s, b.s) / stage.w;
    return Math.round(d * 100) / 100;
  }
  function fly(a, b, k, stage, ease) {
    var c = c01(k); if (c <= 0) return a; if (c >= 1) return b;
    var e = typeof ease === "function" ? ease("soft", c) : c, p = mid(a, stage), q = mid(b, stage);
    var lift = 1 - MAP.LIFT * Math.min(1, far(a, b, stage)) * Math.sin(Math.PI * e), s = Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * e) * lift;
    var mx = p.x + (q.x - p.x) * e, my = p.y + (q.y - p.y) * e;
    return { s: Math.round(s * 10000) / 10000, tx: r2((stage.x || 0) + stage.w / 2 - mx * s), ty: r2((stage.y || 0) + stage.h / 2 - my * s) };
  }
  function flyMs(a, b, stage) { return Math.round(GLIDE * (1 + 0.5 * Math.min(1, far(a, b, stage) / 3))); }
  P.camera = { Z: Z, ROOM: ROOM, GLIDE: GLIDE, TOUR: TOUR, clean: clean, round: round, view: view, whole: whole, same: same, css: css, mix: mix, frame: frame, tour: tour, stops: stops, has: has, line: line, MAP: MAP, map: map, over: over, fly: fly, far: far, flyMs: flyMs };
})();
