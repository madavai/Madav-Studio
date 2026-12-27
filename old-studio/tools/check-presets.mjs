// The presentation format's own preset shapes, read from their table (plan step SH1; templates/canvas/presetdefs.js, written by
// tools/make-presets.py; the reader `defOf` and `defHandles` in templates/canvas/objects.js): node tools/check-presets.mjs
// (run by tests/test_presets.py). It holds that the table's reader and the forms the canvas draws by hand agree wherever both
// speak (so the reader is exact), and that every shape of the table is drawn, has its sites and handles, and that a handle brought
// to a place and back gives the same adjustments.
import { load } from "./check-canvas.mjs";
const C = load();
let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log("FAIL: " + m); } };

// a path as the canvas writes it -> its closed runs as points (curves and arcs walked in small steps)
function flat(d) {
  const t = d.match(/[MLHVCQAZ]|-?\d*\.?\d+(?:e-?\d+)?/g) || [], runs = []; let i = 0, cur = null, x = 0, y = 0, k = "";
  const num = () => +t[i++];
  while (i < t.length) {
    if (/[A-Z]/.test(t[i])) k = t[i++];
    if (k === "M") { x = num(); y = num(); cur = [[x, y]]; runs.push(cur); k = "L"; }
    else if (k === "L") { x = num(); y = num(); cur.push([x, y]); }
    else if (k === "H") { x = num(); cur.push([x, y]); }
    else if (k === "V") { y = num(); cur.push([x, y]); }
    else if (k === "Q") { const x1 = num(), y1 = num(), x2 = num(), y2 = num(); for (let s = 1; s <= 16; s++) { const u = s / 16; cur.push([(1 - u) ** 2 * x + 2 * u * (1 - u) * x1 + u * u * x2, (1 - u) ** 2 * y + 2 * u * (1 - u) * y1 + u * u * y2]); } x = x2; y = y2; }
    else if (k === "C") { const x1 = num(), y1 = num(), x2 = num(), y2 = num(), x3 = num(), y3 = num(); for (let s = 1; s <= 24; s++) { const u = s / 24, v = 1 - u; cur.push([v ** 3 * x + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u ** 3 * x3, v ** 3 * y + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u ** 3 * y3]); } x = x3; y = y3; }
    else if (k === "A") {
      const rx = num(), ry = num(); num(); const big = num(), sw = num(), x2 = num(), y2 = num();
      if (rx > 0 && ry > 0 && (x !== x2 || y !== y2)) {               // the centre of an arc from its two ends (the usual rule, no turn)
        const dx = (x - x2) / 2, dy = (y - y2) / 2, l = dx * dx / (rx * rx) + dy * dy / (ry * ry), s = l > 1 ? Math.sqrt(l) : 1, a = rx * s, b = ry * s;
        const q = Math.sqrt(Math.max(0, (a * a * b * b - a * a * dy * dy - b * b * dx * dx) / (a * a * dy * dy + b * b * dx * dx))) * (big === sw ? -1 : 1);
        const cx = q * a * dy / b + (x + x2) / 2, cy = -q * b * dx / a + (y + y2) / 2, t1 = Math.atan2((y - cy) / b, (x - cx) / a); let t2 = Math.atan2((y2 - cy) / b, (x2 - cx) / a);
        if (sw && t2 < t1) t2 += 2 * Math.PI; if (!sw && t2 > t1) t2 -= 2 * Math.PI;
        for (let s2 = 1; s2 <= 24; s2++) { const u = t1 + (t2 - t1) * s2 / 24; cur.push([cx + a * Math.cos(u), cy + b * Math.sin(u)]); }
      } else cur.push([x2, y2]);
      x = x2; y = y2;
    }
    else if (k === "Z") { if (cur && cur.length) { x = cur[0][0]; y = cur[0][1]; } }
    else i++;
  }
  return runs;
}
// what an outline measures: its area (holes taken off by the way they run is not asked: each run's own, added), its box, its middle
function measure(paths) {
  let area = 0, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, len = 0;
  paths.forEach((p) => flat(p[0]).forEach((r) => {
    let a = 0; for (let i = 0; i < r.length; i++) { const p0 = r[i], p1 = r[(i + 1) % r.length]; a += p0[0] * p1[1] - p1[0] * p0[1]; if (i + 1 < r.length) len += Math.hypot(p1[0] - p0[0], p1[1] - p0[1]); x0 = Math.min(x0, p0[0]); y0 = Math.min(y0, p0[1]); x1 = Math.max(x1, p0[0]); y1 = Math.max(y1, p0[1]); }
    if (p[1]) area += Math.abs(a) / 2;
  }));
  return { area, x0, y0, x1, y1, len };
}
const near = (a, b, tol) => Math.abs(a - b) <= tol;

// 1. the reader against the forms drawn by hand: every form `preset` draws that the table also holds, at two sizes and with its
// adjustments as they are and moved
const W = [[200, 120], [90, 160]], names = C.defs.names();
ok(names.length === 176, "the table holds the format's 176 shapes that are no line (" + names.length + ")");
let both = 0; const apart = [];
names.forEach((k) => W.forEach(([w, h]) => {
  const hand = C.preset(k, w, h, {}), def = C.defs.of(k, w, h, {});
  if (!hand || /^cloud/.test(k)) return; both++;                    // the canvas's cloud is its own, simpler drawing (frozen by tests/test_brand.py)
  const a = measure(hand), b = measure(def.paths), tol = 0.012 * Math.max(w, h);
  if (!(near(a.area, b.area, 0.012 * w * h) && near(a.x0, b.x0, tol) && near(a.y0, b.y0, tol) && near(a.x1, b.x1, tol) && near(a.y1, b.y1, tol))) apart.push(k + " " + w + "x" + h + " area " + a.area.toFixed(0) + "/" + b.area.toFixed(0) + " box " + [a.x0, a.y0, a.x1, a.y1].map((v) => v.toFixed(1)) + " / " + [b.x0, b.y0, b.x1, b.y1].map((v) => v.toFixed(1)));
}));
ok(both >= 100, "the forms drawn by hand are compared with the table's (" + both + " drawings)");
ok(apart.length === 0, "the table's reader draws every form the canvas draws by hand as the canvas does:\n  " + apart.join("\n  "));

// 2. every shape of the table: drawn, inside its box (or as the format says, a pointer outside), sites on it, handles that come back
names.forEach((k) => {
  const w = 200, h = 120, d = C.defs.of(k, w, h, {});
  ok(d && d.paths.length > 0 && d.paths.every((p) => typeof p[0] === "string" && /^M/.test(p[0]) && !/NaN|Infinity|undefined/.test(p[0])), k + ": drawn as paths of numbers");
  const m = measure(d.paths), out = /Callout|callout/.test(k);
  ok(out || (m.x0 > -w * 0.6 && m.y0 > -h * 0.6 && m.x1 < w * 1.6 && m.y1 < h * 1.6), k + ": stands in or near its box");
  ok(d.sites.every((s) => s.every(isFinite) && [0, 90, 180, 270].indexOf(s[2]) >= 0), k + ": each site a place and a way out");
  ok(d.box.every(isFinite) && d.box[2] >= d.box[0] && d.box[3] >= d.box[1], k + ": a box for its words");
  ok(C.geom(k, w, h, {}).length > 0, k + ": the canvas draws it");
  const hs = C.preset(k, w, h, {}) ? [] : C.defs.handles(k, w, h, {});      // a form drawn by hand has its handles by hand (`shaping`)
  hs.forEach((hd, i) => {
    const back = hd.put(hd.x, hd.y), d0 = {}; (C.defs.of(k, w, h, back), Object.keys(back)).forEach((key) => { d0[key] = back[key]; });
    const again = C.defs.handles(k, w, h, back)[i];
    ok(isFinite(hd.x) && isFinite(hd.y) && Object.keys(back).length > 0 && Object.values(back).every((v) => Number.isInteger(v)), k + ": handle " + i + " names whole adjustments");
    ok(near(again.x, hd.x, 4) && near(again.y, hd.y, 4),      // within a fiftieth of the box: one circular arrow of the standard stands a little off its own limits
       k + ": handle " + i + " brought to where it stands stays there (" + [hd.x, hd.y, again.x, again.y].map((v) => v.toFixed(1)) + ")");
  });
});
// the canvas's own handles rule answers for a shape of the table (the same handles, through `adjust`)
const hx = C.adjust({ op: "handles", p: "cube", box: { x: 1, y: 1, w: 2, h: 2 }, av: {} });
ok(hx.length === 1 && hx[0].names.join() === "adj", "the canvas's handles rule answers for a shape of the table");
const mv = C.adjust({ op: "move", p: "cube", box: { x: 1, y: 1, w: 2, h: 2 }, av: {}, i: 0, at: { x: 1, y: 1.8 } });
ok(mv && mv.adj > 30000 && mv.adj < 50000, "a cube's handle dragged down deepens it (" + JSON.stringify(mv) + ")");
ok(C.sites({ k: "shape", p: "flowChartDocument", w: 2, h: 1 }).length === 4 && C.sites({ k: "shape", p: "cube", w: 2, h: 2 }).length === 6, "a shape of the table has the format's own sites");
// an action button's action (plan step SH1; observation 180: "With their action"): a click that goes along the presentation is kept,
// one that names no such place is not; a button is placed with the click its mark shows, and six name none
ok(JSON.stringify(C.onOf({ go: "rel", to: "next" })) === '{"go":"rel","to":"next"}' && C.onOf({ go: "rel", to: "sideways" }) === null && C.ON_REL.length === 5 && C.ON_GO.indexOf("rel") === 3,
  "a click may go along the presentation: the next slide, the one before, the first, the last, the slide last shown; nowhere else");
const BG = (k) => { const v = C.buttonGo(k); return v ? v.to : ""; };
ok(BG("actionButtonForwardNext") === "next" && BG("actionButtonBackPrevious") === "prev" && BG("actionButtonBeginning") === "first" && BG("actionButtonHome") === "first" && BG("actionButtonEnd") === "last" && BG("actionButtonReturn") === "back"
  && ["Information", "Movie", "Document", "Sound", "Help", "Blank"].every((x) => C.buttonGo("actionButton" + x) === null) && C.buttonGo("rect") === null && C.buttonGo(null) === null,
  "an action button is placed with the click its mark shows; six of the twelve name nothing a slide can do by itself");
const pressed = C.trigger({ things: [{ id: "a", on: { go: "rel", to: "last" } }], hid: [], lit: [], press: "a" });
ok(pressed.did === "go" && pressed.go.go === "rel" && pressed.go.to === "last", "the one rule of a click says where such a click goes");
// a formula is data: nothing of the table is run
ok(!/function|=>|eval/.test(JSON.stringify(names.map((k) => C.defs.of(k, 10, 10, {}).paths))), "what the reader gives is values");

console.log(bad ? bad + " of " + n + " failed" : "all passed (" + n + " checks)");
process.exit(bad ? 1 : 0);
