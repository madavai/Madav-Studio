// The canvas's own rule (templates/canvas.js, PORTAL.canvas) on good, untidy and hostile documents: node tools/check-canvas.mjs
// (run by tests/test_canvas.py). `corpus()` is also read by tools/check-store.mjs, which runs the store's strict copy of the
// theme's rule (functions/api/store.js, `canvas`) on the same documents and fails on any difference.
import fs from "fs";
import { execFileSync } from "child_process";
import path from "path";
import vm from "vm";
import { fileURLToPath, pathToFileURL } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const script = (name) => execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", name], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 });   // a template by the one rule (engine/parts.py): the large scripts are folders of parts

export function house() { return JSON.parse(fs.readFileSync(path.join(ROOT, "themes", "house.json"), "utf8")); }
export function load() {                                          // the page's own file, as the page reads it, with the house theme as PORTAL.theme
  globalThis.PORTAL = globalThis.PORTAL || {};
  if (!globalThis.PORTAL.theme) globalThis.PORTAL.theme = house();
  new Function(script("canvas-model-rounding.js"))(); new Function(script("cells-table-rules.js") + script("cells-app-alone.js") + script("canvas.js"))(); new Function(script("canvas-guides-units.js"))(); new Function(fs.readFileSync(path.join(ROOT, "templates", "morefns.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "morefns-handed.js"), "utf8"))(); new Function(fs.readFileSync(path.join(ROOT, "templates", "fillfns.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "fillfns-handed.js"), "utf8"))();      // (with the later functions, step FN3)
  new Function(fs.readFileSync(path.join(ROOT, "templates", "keeping-app-alone.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "icons-unpacking.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "icons.js"), "utf8"))();      // the one icon picker's rule (step S11c): the cleaner reads its OLD names
  return globalThis.PORTAL.canvas;
}
// the icons' data as the package gives it (assets/icons/madav-icon-picker/madav-icon-data.js), for the checks that draw an icon
export function iconData() { const t = fs.readFileSync(path.join(ROOT, "assets", "icons", "madav-icon-picker", "madav-icon-data.js"), "utf8"); return JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1)); }

// ---- documents to clean --------------------------------------------------------------------------------------------------
const PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAAABJRU5ErkJggg==";
// a theme with every kind on the canvases it may stand on, every value in range: it comes back as it went in
export function good() {
  const f = { font: "Madav Display", pt: 24, b: 1, i: 0, u: 1, c: "strong", hl: "none", al: "left", an: "m", lh: 1.2, ls: 0.5, sb: 6, sa: 4, fill: "#F4F6F8", fill2: "brand", grad: "lin", fa: 20,
    ln: "grey", lw: 1.5, ld: "dash", dp: "lgDashDot", cap: "rnd", wrap: "none", ins: [0.1, 0.05, 0.1, 0.05], pad: 0.1, r: 12, fit: "shrink", dir: "h", fw: 600, case: "title", op: 90, bl: "multiply", fx: [{ t: "drop", x: 0, y: 2, b: 6, c: "dark", a: 25 }, { t: "blur", b: 2 }] };
  const words = [{ t: "A heading", r: "h" }, { t: "Bold and plain", runs: [{ b: 1, t: "Bold" }, { t: " and plain" }] }, { t: "A point", r: "b", lv: 1 }, { t: "A step", r: "n" }, { t: "42", r: "v" }, { t: "Said", r: "q" }, { t: "Who said it", r: "by" }];
  return {
    v: 2,
    look: { size: "16:9", sizes: { title: 24, subtitle: 12, heading: 14, body: 11, small: 9 }, fonts: { heading: "Madav Display", body: "Source Serif 4" }, tiles: { r: 8, ends: "round", shadow: 0, border: 1, gap: 12 }, band: 1, house: 1 },
    cover: { objs: [
      { id: "title", k: "title", x: 0.6, y: 1.8, w: 8.8, h: 0.9, role: "title", t: "The title of the deck", f: { pt: 40, c: "white" } },
      { id: "o0000aaa", k: "text", x: 0.6, y: 3.6, w: 6, h: 0.4, role: "by", paras: [{ t: "Presenter, date" }] },
      { id: "o0000aab", k: "logo", x: 8.4, y: 5, w: 1, h: 0.4, lg: -1 },
      { id: "o0000aac", k: "art", x: 0, y: 0, w: 10, h: 5.63, sp: "4" }],
      ground: { c: "deep", pic: { fit: "fill", a: 20, p: 3 } }, made: "upload", from: { name: "Cover.pptx", at: "2026-12-09T10:00:00.000Z", size: 40960, anim: 3, trans: "fade" }, changed: 1,
      alt: { objs: [{ id: "title", k: "title", x: 0.5, y: 2.2, w: 7.4, h: 1.2, role: "title", f: { pt: 40, c: "white", an: "b" } }, { id: "o0000aad", k: "text", x: 0.5, y: 3.72, w: 7.4, h: 0.36, role: "line2", paras: [{ t: "Our quarter in short" }] }],
        ground: { c: "deep", pic: { fit: "tile", a: 10, p: 2 } }, move: { m: "push", d: "l", s: 1.4 } } },
    main: { objs: [
      { id: "title", k: "title", x: 0.5, y: 0.45, w: 9, h: 0.37, f },
      { id: "subtitle", k: "subtitle", x: 0.5, y: 0.92, w: 9, h: 0.24, f: { pt: 12, c: "grey" } },
      { id: "main", k: "main", x: 0.5, y: 1.28, w: 9, h: 3.77 },
      { id: "num", k: "num", x: 0.5, y: 5.23, w: 0.6, h: 0.2, reads: "nof", start: 2, onc: 1 },
      { id: "ofooter1", k: "text", ft: "2026-12-24", x: 1.3, y: 5.23, w: 6, h: 0.2, paras: [{ t: "Board meeting" }], f: { pt: 9, c: "grey", an: "m", pad: 0 } },      // the footer, its date typed (step PS1)
      { id: "o0000bba", k: "logo", x: 8.7, y: 5.17, w: 0.8, h: 0.3, lg: 2, lock: 1 },
      { id: "o0000bbb", k: "box", x: 5, y: 1.3, w: 4.5, h: 3.7, f: { fill: "panel", r: 10 } },
      { id: "o0000bbc", k: "shape", p: "roundRect", x: 0, y: 0, w: 10, h: 0.2, rot: 15.5, fh: 1, fv: 1, g: 3, paras: words, f },
      { id: "o0000bbd", k: "shape", p: "arrow", x: 1, y: 5, w: 3, h: 0, a1: "oval", a2: "tri", f: { ln: "brand", lw: 2 } },
      { id: "o0000bbe", k: "text", x: 1, y: 1, w: 4, h: 2, paras: words, hide: 1 },
      { id: "o0000bbf", k: "pic", x: 7, y: 1, w: 2, h: 1.5, p: 1, fit: "crop", crop: [0.1, 0, 0.2, 0.05], alt: "A photograph", f: { r: 8, op: 80 } },
      { id: "o0000bbg", k: "icon", x: 1, y: 4, w: 0.4, h: 0.4, ic: "lightbulb", iw: 2.25, motion: "animated", play: "hover", f: { c: "brand" } }],
      ground: { c: "#FFFFFF" } },
    closing: { objs: [
      { id: "title", k: "title", x: 0.6, y: 2, w: 8.8, h: 0.8, t: "Thank you", f: { c: "white" } },
      { id: "o0000cca", k: "text", x: 0.6, y: 3, w: 8.8, h: 0.4, role: "contact", paras: [{ t: "someone@example.com" }] }],
      ground: { c: "deep" }, made: "scratch", move: { m: "push", d: "l", s: 0.8 } },
  };
}
export function goodSlides() {
  return { v: 1, slides: { s1a2b3: { objs: [
    { id: "o1111aaa", k: "text", x: 0.5, y: 1.3, w: 4, h: 1, paras: [{ t: "Open the page", r: "go" }], to: "chargeback", memo: "A note under it", ph: 1 },
    { id: "o1111aab", k: "pic", x: 5, y: 1.3, w: 4, h: 3, src: PNG, fit: "fit", alt: "A logo" },
    { id: "o1111aac", k: "chart", x: 0.5, y: 2.5, w: 4, h: 2.5, from: "chargeback", std: "cb-month", name: "Cost by month" },
    { id: "o1111aad", k: "chart", x: 5, y: 2.5, w: 4, h: 2.5, from: "people", kpi: { form: "pie", m: "people", dims: ["country"], f: { coe: ["A", "B"] } } },
    { id: "o1111aae", k: "table", pc: 1, x: 0.5, y: 4, w: 9, h: 1, rows: [[{ t: "a" }]] },
    { id: "o1111aaf", k: "table", pc: 1, x: 0.5, y: 2, w: 6, h: 1.6, head: 1, band: 0, cw: [3, 0, 1.2], rh: [0, 0.5, 0], fit: "shrink", cpad: [0.05, 0.08, 0.05, 0.08], f: { fill: "white" }, memo: "Figures of this year", rows: [
      [{ t: "Name", r: "h" }, { t: "This year and the last", cs: 2 }, { t: "" }],
      [{ t: "One", runs: [{ i: 1, t: "On" }, { t: "e" }], rs: 2 }, { t: "12", r: "v" }, { t: "14", r: "v" }],
      [{ t: "" }, { t: "A line\nand another" }, { t: "9", r: "v" }]] },
    // a table's look (plan step S13b): a style of the gallery and its switches, a cell's own words' look, alignment, fill and edges
    { id: "o1111aag", k: "table", pc: 1, x: 0.5, y: 3.8, w: 6, h: 1, head: 1, band: 1, total: 1, fcol: 0, lcol: 1, bcol: 0, st: "accent", f: { r: 12, fx: [{ t: "drop", x: 0, y: 3, b: 6, c: "dark", a: 30 }] }, rows: [
      [{ t: "Region" }, { t: "Plan", f: { font: "Madav Display", pt: 14, fw: 500, i: 1, u: 1, s: 0, c: "strong", hl: "none", case: "upper", al: "center", an: "b", lh: 1.4 } }],
      [{ t: "North", f: { b: 1, fill: "#FFE08A", fill2: "white" }, bd: { t: 0, r: { c: "brand", w: 2, d: "dash" }, b: { c: "#AA3300" }, l: { c: "grey", w: 0.5, d: "dot" } } }, { t: "12", r: "v", f: { fill: "none", al: "left" } }]] },
    // a table's cells and the extras from a spreadsheet (plan step S13c): how a figure is written (`nf`), words turned (`dir`) and a
    // list in a cell (`list`), colour by value on a column (`cv`), the cells' margins and words shrunk to fit, a total row
    { id: "o1111aah", k: "table", pc: 1, x: 0.5, y: 4.9, w: 6, h: 0.6, rows: [
      [{ t: "Line" }, { t: "Cost", f: { dir: "v270" } }, { t: "Share" }],
      [{ t: "One\nTwo", f: { list: "bullet" } }, { t: "1200.5", r: "v", nf: { k: "cur", d: 2 } }, { t: "40%", r: "v", nf: { k: "pct" } }],
      [{ t: "Steps", f: { dir: "v90", list: "number" } }, { t: "800", r: "v", nf: { k: "num", d: 0 } }, { t: "60%", r: "v", nf: { k: "pct" } }],
      [{ t: "Total" }, { t: "" }, { t: "" }]], head: 1, total: 1, fit: "shrink", cpad: [0.03, 0.12, 0.03, 0.12], cv: [{ c: 1, k: "scale" }, { c: 2, k: "bars", col: "#1F6FEB" }] }],
    own: { title: { k: "title", x: 0.5, y: 0.3, w: 9, h: 0.5, f: { pt: 28 } }, subtitle: { k: "subtitle", x: 0.5, y: 0.92, w: 9, h: 0.24, f: { i: 1 } }, num: { hide: 1 }, o2222aaa: { hide: 1 },
      o2222aab: { k: "shape", p: "rect", x: 0, y: 0, w: 10, h: 0.3, f: { fill: "brand" } } }, bg: "#FAFAFA" } } };
}
// a seeded draw, so that the same corpus comes every time
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const POOL = {
  k: ["title", "subtitle", "main", "num", "logo", "box", "shape", "text", "pic", "icon", "table", "chart", "art", "nope", "", 3, null, "__proto__", "constructor"],
  num: [0, 0.5, 1, 2.25, 9, 60, 61, -31, -1, 1e9, -0, 0.0049, 1.005, "4", NaN, null, true, Infinity, 7.777],
  colour: ["brand", "strong", "ink", "deep", "dark", "grey", "white", "panel", "none", "#abcdef", "#ABCDEF", "#abc", "red", "url(x)", "title", "tx", 5, null],
  word: ["", "Hi", "Two words", "<b>markup</b>", "a\u0007b", "line\r\nbreak", "tab\there", "x".repeat(700), "é ü ✓", "<script>alert(1)</script>", "javascript:x"],
  id: ["o1234567", "o1234567", "oABCDEFG", "o12345", "title", "x", 9, "o0000000", "o0000001", "__proto__"],
  p: ["rect", "roundRect", "line", "arrow", "elbow", "curve", "star5", "cloudCallout", "rightBrace", "nope", 3, "text"],
  role: ["title", "line2", "by", "contact", "boss", "h"],
  r: ["h", "b", "n", "v", "q", "by", "go", "x", 2],
  one: ["sup", "sub", "left", "center", "right", "justify", "t", "m", "b", "bullet", "number", "solid", "dash", "dot", "shrink", "grow", "none", "h", "v90", "v270", "title", "upper", "lin", "rad", "multiply", "screen", "overlay", "darken", "lighten", "nope"],
};
function make(R) {
  const pick = (L) => L[Math.floor(R() * L.length)], maybe = (p) => R() < p;
  const fmt = () => { const f = {}; ["font", "pt", "lh", "ls", "ind", "sb", "sa", "fa", "lw", "pad", "r", "fw", "op"].forEach((k) => { if (maybe(0.2)) f[k] = k === "font" ? pick(["Georgia", "a;b", "", "Madav Display", 3]) : pick(POOL.num) * (k === "fw" ? 100 : 1); });
    ["va", "al", "an", "list", "ld", "fit", "dir", "case", "grad", "bl"].forEach((k) => { if (maybe(0.15)) f[k] = pick(POOL.one); });
    ["b", "i", "u", "s", "sh"].forEach((k) => { if (maybe(0.2)) f[k] = pick([0, 1, true, false, "1", 2]); });
    ["c", "hl", "fill", "fill2", "ln"].forEach((k) => { if (maybe(0.2)) f[k] = pick(POOL.colour); });
    if (maybe(0.2)) f.fx = Array.from({ length: Math.floor(R() * 7) }, () => (maybe(0.9) ? { t: pick(["drop", "inner", "blur", "bgblur", "glow"]), x: pick(POOL.num), y: pick(POOL.num), b: pick(POOL.num), c: pick(POOL.colour), a: pick(POOL.num) } : "x"));
    if (maybe(0.05)) f.lg = 3; return maybe(0.1) ? pick(["x", null, [1]]) : f; };
  const runs = (t) => { if (maybe(0.5)) { const out = []; let i = 0; while (i < t.length) { const n = 1 + Math.floor(R() * 5); out.push({ t: t.slice(i, i + n), b: pick([0, 1, 2, undefined]), i: pick([1, undefined]), u: pick([1, 0, undefined]), sup: pick([1, undefined]), sub: pick([1, undefined]), c: pick(POOL.colour), hl: pick(POOL.colour), f: pick(["Arial", "a;b", undefined]), sz: pick(POOL.num), w: pick([300, 500, 600, 400, 700, "600", undefined, undefined]), cs: pick(["upper", "title", "none", "lower", undefined, undefined]), ls: pick(POOL.num) }); i += n; } return out; } return pick([undefined, "x", [{ t: "nope" }], []]); };
  const paras = () => Array.from({ length: Math.floor(R() * 5) }, () => { if (maybe(0.05)) return pick(["x", null, 3]); const t = pick(POOL.word); return { t, runs: runs(t), r: pick(POOL.r), lv: pick(POOL.num) }; });
  const cell = () => (maybe(0.9) ? { t: pick(POOL.word), r: pick(["h", "v", "x"]), runs: maybe(0.2) ? runs("Hi") : undefined } : pick(["x", 5, null]));
  const obj = () => {
    if (maybe(0.04)) return pick(["x", null, 3, [1]]);
    const o = { id: pick(POOL.id), k: pick(POOL.k), x: pick(POOL.num), y: pick(POOL.num), w: pick(POOL.num), h: pick(POOL.num) };
    if (maybe(0.85)) { o.x = R() * 9; o.y = R() * 5; o.w = R() * 4; o.h = R() * 3; }
    ["rot", "g"].forEach((k) => { if (maybe(0.2)) o[k] = pick(POOL.num) * 10; }); ["fh", "fv", "lock", "hide", "ph"].forEach((k) => { if (maybe(0.15)) o[k] = pick([1, 0, true, "1"]); });
    if (maybe(0.5)) o.f = fmt(); if (maybe(0.4)) o.paras = paras(); if (maybe(0.2)) o.t = pick(POOL.word);
    if (maybe(0.3)) o.p = maybe(0.5) ? pick(POOL.p) : pick(POOL.num); if (maybe(0.2)) { o.a1 = pick(["tri", "oval", "none", "x"]); o.a2 = pick(["arrow", "diamond", 1]); }
    if (maybe(0.2)) o.role = pick(POOL.role); if (maybe(0.2)) o.sp = pick(["4", "123456789", "1234567890", 4, "x"]);
    if (maybe(0.2)) o.to = pick(["chargeback", "bm-abc", "javascript:alert(1)", "a b"]); if (maybe(0.1)) o.memo = pick(POOL.word);
    if (maybe(0.2)) { o.reads = pick(["n", "nof", "page", "x"]); o.start = pick(POOL.num); o.cover = pick([0, 1, 2, true]); }
    if (maybe(0.2)) o.lg = pick([-1, 0, 7, 8, -5, 2.6, "1"]); if (maybe(0.2)) o.ic = pick(["idea", "star", "<x>", "", "A", "cross", "triangle-exclamation-point", "a--b", "-x", "constructor", "x".repeat(49), "bell"]); if (maybe(0.15)) o.iw = pick(POOL.num); if (maybe(0.15)) o.motion = pick(["animated", "static", "x"]); if (maybe(0.15)) o.play = pick(["hover", "loop", 1]);
    if (maybe(0.2)) { o.fit = pick(["fill", "fit", "crop", "tile"]); o.crop = pick([[0.1, 0.1, 0.1, 0.1], [0.6, 0, 0.6, 0], [1, 2], "x"]); o.alt = pick(POOL.word); }
    if (maybe(0.2)) o.src = pick([PNG, "data:text/html;base64,AA==", "https://x/y.png"]);
    if (o.k === "table" || maybe(0.05)) { o.rows = Array.from({ length: Math.floor(R() * 5) }, () => (maybe(0.9) ? Array.from({ length: Math.floor(R() * 5) }, cell) : "x")); o.head = pick([0, 1, true, "1"]); o.band = pick([0, 1, 2]); o.cw = pick([[1, 2, "3"], "x", [0, 0]]); o.cpad = pick([[0.1, 0.1, 0.1, 0.1], [1, 2], [0.1, "x", 0, 0]]); o.fit = pick(["shrink", "none", "grow"]); }
    if (o.k === "chart" || maybe(0.05)) { o.from = pick(["chargeback", "a b", 3]); o.std = pick(["cb-month", undefined, "x y"]); o.kpi = pick([{ form: "pie" }, "x", undefined]); o.name = pick(POOL.word); }
    if (maybe(0.05)) o.extra = { x: 1 };
    // a line's ends joined to things (plan step S6c): to a thing that is there, to none, to itself, by a dot that is none; the way it bends
    if (maybe(0.3)) {
      const ids = POOL.id.concat(["o0000000", "o0000001", "o0000002", "o0000003", "o0000002", "o0000001"]), jn = () => pick([{ id: pick(ids), d: pick([0, 1, 2, 3, 3, 0, 4, -1, 1.5, "2"]) }, { id: pick(ids), d: pick([0, 1, 2, 3]), x: 1 }, "x", null, { id: 7, d: 1 }, { d: 2 }]);
      o.j1 = jn(); if (maybe(0.6)) o.j2 = jn(); o.way = pick(["v", "hv", "vh", "h", "", 2, undefined]);
      if (maybe(0.4)) { o.k = "shape"; o.p = pick(["line", "arrow", "elbow", "curve"]); if (maybe(0.3)) { o.w = pick([0, 0.01, 0.02]); o.h = pick([0, 0.01, 0.03]); } }      // mostly on a line, now and then one too short to be a free line
    }
    return o;
  };
  const canvas = () => (maybe(0.08) ? pick(["x", null, [1]]) : {
    objs: maybe(0.95) ? Array.from({ length: Math.floor(R() * 14) }, obj) : "x",
    ground: maybe(0.4) ? { c: pick(POOL.colour), pic: maybe(0.5) ? { fit: pick(["fill", "tile", "zoom"]), a: pick(POOL.num), p: pick([0, 7, 8, -1, 2.6, "1", undefined]), g: maybe(0.4) ? { k: pick(["rad", "lin", "x", undefined]), a: pick(POOL.num), s: maybe(0.9) ? Array.from({ length: Math.floor(R() * 10) }, () => ({ p: pick(POOL.num), c: pick(POOL.colour), a: pick(POOL.num) })) : "x" } : pick([undefined, "x"]) } : pick([undefined, "x"]) } : undefined,
    move: maybe(0.3) ? { m: pick(["fade", "glide", "push", "x y", "", 3]), d: pick(["r", "rr", "R", undefined]), s: pick(POOL.num) } : pick([undefined, "fade"]),
    made: pick(["scratch", "upload", "x", undefined]), from: maybe(0.3) ? { name: pick(POOL.word), at: pick(["2026-12-09T10:00:00.000Z", "../x", "abc"]), size: pick(POOL.num), anim: pick(POOL.num), trans: pick(["fade", "Push", "x y"]) } : undefined,
    changed: pick([1, 0, true, undefined]),
    alt: maybe(0.25) ? { objs: maybe(0.9) ? Array.from({ length: Math.floor(R() * 6) }, obj) : "x", ground: maybe(0.3) ? { c: pick(POOL.colour), pic: maybe(0.5) ? { fit: pick(["fit", "x"]), a: pick(POOL.num), p: pick([1, 9, "2"]) } : undefined } : pick([undefined, "x"]),
      move: maybe(0.3) ? { m: pick(["wipe", "", "a b"]), d: pick(["l", "ll"]), s: pick(POOL.num) } : undefined, extra: maybe(0.1) ? 1 : undefined } : pick([undefined, "x", null, [1]]),
  });
  return {
    v: pick([2, 1, "2"]),
    look: maybe(0.7) ? { size: pick(["16:9", "4:3", "21:9"]), sizes: maybe(0.6) ? { title: pick(POOL.num), subtitle: pick(POOL.num), heading: pick(POOL.num) * 3, body: pick(POOL.num), small: pick(POOL.num), x: 1 } : "x", fonts: { heading: pick(["Georgia", "a;b"]), body: pick(["", "Source Serif 4"]) },
      tiles: maybe(0.6) ? { r: pick(POOL.num), box: pick(POOL.num), small: pick(POOL.num), ctl: pick(POOL.num) * 5, pad: pick(POOL.num), gap: pick(POOL.num), ends: pick(["round", "box", "pill"]), shadow: pick([0, 1, 2]), border: pick([true, false, "0"]), font: "x" } : undefined, band: pick([0, 1, true]), house: pick([1, 0]) } : pick([undefined, "x"]),
    cover: canvas(), main: canvas(), closing: canvas(), more: maybe(0.1) ? { x: 1 } : undefined,
  };
}
// hostile documents: names that would reach an object's prototype, markup, an address that runs code, ten thousand objects,
// numbers as strings, data that is no picture, a drawing of an uploaded slide with no shape to draw it from, a table of 200 by 50
export function hostile() {
  const many = Array.from({ length: 10000 }, (_, i) => ({ id: "o" + String(i).padStart(7, "0"), k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1 }));
  const big = Array.from({ length: 200 }, (_, r) => Array.from({ length: 50 }, (_, c) => ({ t: r + "," + c })));
  return [
    JSON.parse('{"__proto__": {"polluted": 1}, "v": 2, "main": {"__proto__": {"polluted": 1}, "objs": [{"__proto__": {"polluted": 1}, "k": "shape", "p": "rect", "x": 1, "y": 1, "w": 1, "h": 1, "f": {"__proto__": {"polluted": 1}, "fill": "brand"}}]}, "look": {"__proto__": {"x": 1}, "tiles": {"__proto__": 1}}}'),
    { v: 2, main: { objs: [{ k: "text", x: 1, y: 1, w: 2, h: 1, paras: [{ t: "<img src=x onerror=alert(1)>", r: "go" }, { t: "</script><script>alert(1)</script>" }] }] } },
    { v: 2, main: { objs: many } },
    { v: 2, main: { objs: [{ k: "shape", p: "rect", x: "1", y: "1", w: "1", h: "1" }, { k: "logo", x: 1, y: 1, w: 1, h: 1, lg: "2" }, { k: "num", x: 1, y: 1, w: 1, h: 1, start: "3" }] } },
    { v: 2, main: { objs: [{ k: "pic", x: 1, y: 1, w: 1, h: 1, p: "0", src: "data:text/html;base64,PHNjcmlwdD4=" }] } },
    { v: 2, cover: { objs: [{ k: "art", x: 0, y: 0, w: 1, h: 1 }, { k: "art", x: 0, y: 0, w: 1, h: 1, sp: "../x" }] } },
    { v: 2, main: { objs: [{ k: "table", x: 1, y: 1, w: 5, h: 3, rows: big, cw: Array.from({ length: 50 }, () => 1) }, { k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1 }] } },
    { v: 2, main: { objs: [{ k: "constructor", x: 1, y: 1, w: 1, h: 1 }, { k: "toString", x: 1, y: 1, w: 1, h: 1 }, { k: "text", x: 1, y: 1, w: 1, h: 1, paras: Array.from({ length: 500 }, () => ({ t: "x".repeat(100) })) }] } },
    { v: 2, main: { objs: [{ k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1, f: { fill: "url(javascript:alert(1))", font: "x;background:url(y)", fx: Array.from({ length: 50 }, () => ({ t: "drop", x: 1 })) } }] } },
    { v: 2, main: { objs: [{ k: "icon", x: 1, y: 1, w: 1, h: 1, ic: "constructor" }, { k: "icon", x: 1, y: 1, w: 1, h: 1, ic: "__proto__" }, { k: "icon", x: 1, y: 1, w: 1, h: 1, ic: "hasOwnProperty" }, { k: "icon", x: 1, y: 1, w: 1, h: 1, ic: "bell", iw: "2", motion: "<b>", play: "hover" }] } },
  ];
}
// a theme as the editing screen writes it at step S6 (objects on a canvas): a text of every role with words formatted one by one, a shape
// with its own words, a radial gradient, opacity, the four effects and a blend mode, a line with its heads turned the other way, a picture
// cropped with its words for a screen reader, an icon in a colour of its own, things in a group, on the three pages
export function made() {
  const fx = [{ t: "drop", x: 0, y: 3, b: 6, c: "dark", a: 30 }, { t: "inner", x: 1, y: 2, b: 4, c: "#123456", a: 35 }, { t: "blur", b: 3 }, { t: "bgblur", b: 8 }];
  const text = { id: "o0s6txt1", k: "text", x: 0.6, y: 1.5, w: 3.6, h: 1.2, f: { pt: 13, fw: 500, c: "ink", al: "center", an: "m", lh: 1.3, ls: 0.5, sb: 4, sa: 6, ind: 1, fit: "shrink", dir: "h", fill: "panel", ln: "grey", ld: "dot", lw: 0.75, r: 10, pad: 0.12, fx: fx.slice(0, 2) },
    paras: [{ t: "A heading", r: "h" }, { t: "First point", r: "b", runs: [{ t: "First ", b: 1, c: "strong" }, { t: "point", i: 1, hl: "#FFEE88", sz: 14, f: "Source Serif 4" }] }, { t: "Deeper", r: "b", lv: 2 },
      { t: "A step", r: "n" }, { t: "42%", r: "v" }, { t: "What it counts", r: "by" }, { t: "x2", runs: [{ t: "x" }, { t: "2", sup: 1 }] }, { t: "A statement", r: "q" }] };
  const shape = { id: "o0s6shp1", k: "shape", p: "roundRect", x: 5.4, y: 1.6, w: 3.2, h: 1.8, g: 3, paras: [{ t: "+43%" }, { t: "more changes" }], f: { fill: "brand", fill2: "white", grad: "rad", op: 85, ln: "strong", lw: 1, c: "white", pt: 16, fw: 700, case: "upper", fit: "grow", dir: "v270", bl: "multiply", fx } };
  const line = { id: "o0s6lin1", k: "shape", p: "arrow", x: 1, y: 4, w: 2, h: 0.6, fh: 1, fv: 1, a1: "oval", a2: "stealth", g: 3, f: { ln: "brand", lw: 2, ld: "dash" } };
  // lines that stay joined (plan step S6c): an elbow from the text's foot to the shape's left side (one bend), a curve from the icon to the picture
  const elbow = { id: "o0s6cx01", k: "shape", p: "elbow", x: 2.4, y: 2.5, w: 3, h: 0.2, fv: 1, a2: "tri", j1: { id: "o0s6txt1", d: 2 }, j2: { id: "o0s6shp1", d: 1 }, way: "vh", f: { ln: "brand", lw: 2 } };
  const curve = { id: "o0s6cx02", k: "shape", p: "curve", x: 4.2, y: 2.9, w: 0.7, h: 1.1, fh: 1, fv: 1, j1: { id: "o0s6ico1", d: 0 }, j2: { id: "o0s6pic1", d: 2 }, way: "v", f: { ln: "strong", lw: 1.5 } };
  const pic = { id: "o0s6pic1", k: "pic", p: 2, x: 3, y: 2, w: 2.4, h: 1.8, lock: 1, rot: 12.5, fit: "crop", crop: [0.12, 0, 0.12, 0.05], alt: "The hub at work", f: { r: 9, ld: "solid", ln: "grey", lw: 1, op: 90, bl: "screen", fx: [fx[0]] } };
  const icon = { id: "o0s6ico1", k: "icon", ic: "globe", iw: 1.8, x: 4.6, y: 4, w: 0.6, h: 0.6, f: { c: "#AA3300" } };
  // connectors redesigned (round step R9): an end by a site of the thing's own, a way of five parts with its bends, set by hand
  const round = { id: "o0s6cx03", k: "shape", p: "elbow", x: 1, y: 2.2, w: 2.4, h: 1.1, a2: "tri", j1: { id: "o0s6shp1", s: 2 }, j2: { id: "o0s6txt1", s: 3 }, way: "h5", bend: [-0.25, 0.6, 2.65], hb: 1, f: { ln: "brand", lw: 1.5 } };
  return { v: 2, look: { sizes: { heading: 15 } }, main: { objs: [text, shape, line, pic, icon, elbow, curve, round], ground: { c: "white" } }, cover: { objs: [Object.assign({}, text, { id: "o0s6txt2" }), icon] }, closing: { objs: [Object.assign({}, shape, { id: "o0s6shp2", g: 1 })] } };
}
export function corpus() {
  const R = rng(20261209), out = [good(), made()].concat(hostile());
  // round step R6: a cover made of its file's things (more than the 80 a page holds beside them, grouped, dressed, one wearing a picture
  // of the theme's), with more of the page's own than a page holds
  const filed = []; for (let i = 1; i <= 140; i++) filed.push({ id: "o" + ("000000" + i.toString(36)).slice(-6) + "f", k: "art", sp: String(i), x: (i % 10) * 0.9, y: Math.floor(i / 10) * 0.3, w: 0.8, h: 0.25, g: 1 + (i % 3), f: i % 4 ? { fill: "#123456", ln: "brand", lw: 1.5, op: 60 } : undefined, p: i % 7 ? undefined : i % 9 });
  for (let i = 0; i < 90; i++) filed.push({ k: "text", x: 1, y: 1, w: 2, h: 0.5, paras: [{ t: "own " + i }] });
  out.push({ cover: { made: "upload", from: { name: "busy.pptx", fit: [10, 5.63] }, objs: filed, changed: 1, alt: { objs: [{ k: "text", x: 1, y: 1, w: 2, h: 0.5, paras: [{ t: "designed" }] }] } } });
  // round step R6b: a cover whose file's things are the page's own kinds: shapes of the further forms with adjustments (good ones, one
  // by a name that is none, too many), gradients with their own stops and an angle (kept only while the fill and the second colour say
  // the first and the last one; a stop with no colour left out; more than eight; a token), a picture of the file's own (no picture of
  // the theme's named) and one with neither a file's shape nor a picture, lines with heads, the page marked as carried
  const st = (n) => Array.from({ length: n }, (_, i) => ({ p: (i * 100) / (n - 1), c: "#" + ("00000" + (i * 1234567 % 16777215).toString(16)).slice(-6), a: i % 3 ? i * 7 : 0 }));
  out.push({ cover: { made: "upload", from: { name: "own.pptx", fit: [10, 5.63], own: 1 }, objs: [
    { id: "o000001f", k: "shape", sp: "1", p: "frame", av: { adj1: 12500, adj9: 3, bad: 1, adj: 1e9, adj2: 1.6, adj3: "x" }, x: 1, y: 1, w: 2, h: 1, f: { fill: "#000000", fill2: "#fffffe", grad: "lin", ga: 225.555, gs: st(2).map((x, i) => Object.assign(x, { c: i ? "#FFFFFE" : "#000000" })) } },
    { id: "o000002f", k: "shape", sp: "2", p: "halfFrame", av: { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8, adj1: 1, adj2: 2, adj3: 3, adj4: 4, adj5: 5, adj6: 6, adj7: 7, adj8: 8, adj: 9 }, x: 1, y: 1, w: 2, h: 1, f: { fill: "brand", fill2: "deep", grad: "rad", ga: 90, gs: [{ p: 0, c: "brand" }, { p: 50, c: "nothing" }, { p: 50.123, c: "#abcdef", a: 250 }, { p: 100, c: "deep", a: -4 }] } },
    { id: "o000003f", k: "shape", sp: "3", p: "star32", x: 1, y: 1, w: 2, h: 1, f: { fill: "#111111", fill2: "#222222", gs: st(12), ga: 400 } },
    { id: "o000004f", k: "shape", sp: "4", p: "rtTriangle", x: 1, y: 1, w: 2, h: 1, f: { fill: "#999999", fill2: "#222222", gs: [{ p: 0, c: "#111111" }, { p: 100, c: "#222222" }], ga: 10 } },
    { id: "o000005f", k: "shape", sp: "5", p: "moonbeam", x: 1, y: 1, w: 2, h: 1 }, { id: "o000006f", k: "shape", sp: "6", p: "constructor", x: 1, y: 1, w: 2, h: 1 },
    { id: "o000007f", k: "pic", sp: "7", x: 1, y: 1, w: 2, h: 1, fit: "crop", crop: [0.1, 0, 0.2, 0], f: { r: 12, ln: "#123456", lw: 1 } }, { id: "o000008f", k: "pic", sp: "8", p: 3, x: 1, y: 1, w: 2, h: 1 }, { id: "o000009a", k: "pic", x: 1, y: 1, w: 2, h: 1 },
    { id: "o00000af", k: "shape", sp: "10", p: "line", a1: "oval", a2: "stealth", av: { adj: 5 }, x: 1, y: 1, w: 2, h: 0, fh: 1, f: { ln: "#123456", lw: 0.5, ld: "dot", op: 20, gs: st(3) } },
    { id: "o00000bf", k: "text", sp: "11", x: 1, y: 1, w: 2, h: 1, paras: [{ t: "In a box" }], f: { fill: "#101010", fill2: "#EFEFEF", grad: "lin", ga: 0, gs: [{ p: 0, c: "#101010" }, { p: 30, c: "#808080" }, { p: 100, c: "#EFEFEF" }], fit: "none" } }] } });
  // round step R11: fills of every kind (a picture of the theme's, one inside the format a theme may not keep, tiled; a texture, a
  // pattern, the ground; names that are none), gradients running from the middle as a rectangle or along the form, lines of every
  // compound kind and join, see-through, with a gradient of their own (one whose first stop is not the line's colour), head sizes
  out.push(r11());
  out.push(r12());      // round step R12: effects of every kind, some with values beyond their limits or names that are none
  out.push(r6d());      // round step R6d: words on a curve, a double outline
  out.push(r13());      // round step R13: the letters' own fill, outline and effects, columns, a stacked direction, insets and wrap; some that cannot stand
  out.push(r15());      // round step R15: free forms with curves and open runs; curves that do not fit their run, kinds that are none, handles beyond their reach
  out.push(r16());      // round step R16: things with names of their own (long, untidy, none), hidden things, a free form made from an SVG
  out.push(r14());      // round step R14: free forms: outlines that stand, runs that cannot (too short, odd, no numbers), points beyond the box, a free form with no outline, a preset that carries one
  for (let i = 0; i < 500; i++) out.push(make(R));
  return out;
}
export function r15() {
  return { main: { objs: [
    { id: "o0r15a01", k: "shape", p: "free", x: 1, y: 1, w: 2, h: 1, fp: [[0, 50000, 50000, 0, 100000, 50000, 50000, 100000]], fq: [[0, 1, 0, 77614, 0, 22386, 1, 22386, 0, 77614, 0, 1, 100000, 22386, 100000, 77614, 1, 77614, 100000, 22386, 100000]], f: { fill: "brand" } },
    { id: "o0r15a02", k: "shape", p: "free", x: 1, y: 1, w: 2, h: 1, fp: [[0, 0, 50000, 100000, 100000, 0], [0, 0, 10, 0, 0, 10], [0, 0, 10, 0, 0, 10]], fq: [[1], [0, 7, -3e6, 2.5, 9e9, "x", 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0]] },
    { id: "o0r15a03", k: "shape", p: "free", x: 1, y: 1, w: 2, h: 1, fp: [[0, 0, 50000, 100000, 100000, 0]], fq: [[0, 9, -3000000, 3000000, 1, 2, 2, 0, 0, 0, 0, 1, 1.4, 1, 1, 1]] },
    { id: "o0r15a04", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, fq: [[1]] }, { id: "o0r15a05", k: "shape", p: "free", x: 1, y: 1, w: 2, h: 1, fp: [[0, 0, 1, 1, 2]], fq: [[1]] }] } };
}
export function r16() {
  const C = globalThis.PORTAL.canvas, sv = C.svgOf({ as: "shape", text: '<svg viewBox="0 0 40 20"><path d="M0 0H40L20 20Z"/></svg>' });
  return { main: { objs: [
    { id: "o0r16a01", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, nm: "  My   badge  " }, { id: "o0r16a02", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, nm: "x".repeat(90), hide: 1 },
    { id: "o0r16a03", k: "text", x: 1, y: 1, w: 2, h: 1, nm: 7, hide: true, paras: [{ t: "Hello" }] }, { id: "o0r16a04", k: "shape", p: "free", x: 1, y: 1, w: 2, h: 1, fp: sv.fp, nm: "From a drawing" },
    { k: "title", id: "title", x: 0.5, y: 0.4, w: 9, h: 0.4, hide: 1, nm: "The title" }] } };
}
export function r14() {
  const many = Array.from({ length: 300 }, (_, i) => [0, 0, 1000 + i, 0, 0, 1000]), long = []; for (let i = 0; i < 4100; i++) long.push(i * 20 % 100000, i * 7 % 100000);
  return { main: { objs: [
    { id: "o0r14a01", k: "shape", p: "free", x: 1, y: 1, w: 2, h: 2, av: { adj: 5 }, fp: [[0, 0, 100000, 0, 100000, 100000, 0, 100000], [25000.4, 25000, 25000, 75000, 75000, 75000, 75000, 25000]], f: { fill: "brand" }, t: "Free" },
    { id: "o0r14a02", k: "shape", p: "free", x: 1, y: 1, w: 2, h: 2, fp: [[0, 0, 5, 5], [0, 0, 1, 1, 2], [0, 0, "1", 1, 2, 2], [-5, 2e9, 50000, 50000, 100001, -1], "x", null] },
    { id: "o0r14a03", k: "shape", p: "free", x: 1, y: 1, w: 2, h: 2 }, { id: "o0r14a04", k: "shape", p: "free", x: 1, y: 1, w: 2, h: 2, fp: [[0, 0, NaN, 5, 5, 5]] },
    { id: "o0r14a05", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 2, fp: [[0, 0, 100000, 0, 100000, 100000]] },
    { id: "o0r14a06", k: "shape", p: "free", x: 1, y: 1, w: 2, h: 2, fp: many }, { id: "o0r14a07", k: "shape", p: "free", x: 1, y: 1, w: 2, h: 2, fp: [long, [0, 0, 10, 0, 0, 10]] }] } };
}
export function r6d() {
  return { main: { objs: [
    { id: "o0r6da01", k: "text", x: 1, y: 1, w: 3, h: 3, paras: [{ t: "Round and round" }], f: { warp: "circle", pt: 20 } },
    { id: "o0r6da02", k: "shape", p: "ellipse", x: 4, y: 1, w: 2, h: 1, t: "An arch", f: { warp: "arch", ln: "#112233", lw: 4, cmpd: "dbl" } },
    { id: "o0r6da03", k: "shape", p: "rect", x: 6, y: 1, w: 2, h: 1, t: "No such", f: { warp: "spiral", cmpd: "quad" } }] } };
}
export function r13() {
  return { main: { objs: [
    { id: "o0r13a01", k: "text", x: 1, y: 1, w: 4, h: 1, paras: [{ t: "Big words" }], f: { c: "brand", tfk: "grad", tc2: "deep", tga: 45, tln: "#223344", tlw: 1.5, cols: 3, cgap: 0.4, dir: "stk", ins: [0.2, 0.1, 0.3, 0.05], wrap: "none",
      tfx: [{ t: "drop", x: 2, y: 2, b: 3, a: 45, c: "dark" }, { t: "glow", b: 8, a: 55, c: "brand" }, { t: "refl", a: 40, s: 45, d: 0, b: 0 }, { t: "inner", b: 4 }, { t: "drop", x: 9 }] } },
    { id: "o0r13a02", k: "shape", p: "rect", x: 1, y: 3, w: 2, h: 1, t: "Hollow", f: { tfk: "grad", tga: 400, tln: "none", tlw: 3, cols: 1, cgap: 1, tfx: "drop" } },
    { id: "o0r13a03", k: "text", x: 1, y: 4, w: 2, h: 1, paras: [{ t: "Nothing shows" }], f: { tfk: "none", cols: 9, cgap: 7, dir: "up", tc2: "url(x)" } }] } };
}
export function r12() {
  return { main: { objs: [
    { id: "o0r12a01", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, f: { fill: "brand", fx: [
      { t: "drop", x: 2, y: 2, b: 4, c: "dark", a: 40, s: 120, sy: 23, kx: -36 }, { t: "inner", x: 1, y: 1, b: 5, c: "#112233", a: 50, s: 150 },
      { t: "glow", b: 8, c: "brand", a: 60, x: 9 }, { t: "blur", b: 3 }, { t: "refl", a: 50, s: 55, d: 4, b: 0.5 },
      { t: "3d", bv: "circle", bw: 6, bh: 4, dz: 12, dc: "#334455", cw: 1.5, cc: "white", mat: "metal", lit: "sunrise", rx: 20, ry: 10, rz: 5, pv: 45 },
      { t: "bgblur", b: 8 }, { t: "drop", x: 9 }] } },
    { id: "o0r12a02", k: "shape", p: "ellipse", x: 1, y: 1, w: 2, h: 1, f: { fx: [{ t: "3d", bv: "nothing", mat: "constructor", lit: "toString", rx: 999, pv: -4, dz: 5000, dc: "javascript:x" }, { t: "refl", s: 0, a: 400 }, { t: "glow", c: "url(x)" }] } }] } };
}
export function r11() {
  const png = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
  return { main: { objs: [
    { id: "o0r11a01", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, f: { fk: "pic", fpic: { p: 2, tile: 1, tw: 0.5, th: 0.25 }, fill: "#123456", fill2: "#654321", gs: [{ p: 0, c: "#123456" }, { p: 100, c: "#654321" }], grad: "lin", fa: 20 } },
    { id: "o0r11a02", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, f: { fk: "pic", fpic: { src: png } } },
    { id: "o0r11a03", k: "shape", p: "ellipse", x: 1, y: 1, w: 2, h: 1, f: { fk: "tex", tex: "granite", fill: "brand" } },
    { id: "o0r11a04", k: "shape", p: "ellipse", x: 1, y: 1, w: 2, h: 1, f: { fk: "tex", tex: "velvet", fill: "brand" } },
    { id: "o0r11a05", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, f: { fk: "pat", pat: "diagCross", fill: "dark", fill2: "#FFEEDD" } },
    { id: "o0r11a06", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, f: { fk: "pat", pat: "nothing", fill: "dark" } },
    { id: "o0r11a07", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, f: { fk: "bg", fill2: "#000000" } },
    { id: "o0r11a08", k: "shape", p: "hexagon", x: 1, y: 1, w: 2, h: 1, f: { fill: "#AA0000", fill2: "#00AA00", grad: "rect", gs: [{ p: 0, c: "#AA0000" }, { p: 40, c: "#FFFFFF", a: 30 }, { p: 100, c: "#00AA00" }] } },
    { id: "o0r11a09", k: "shape", p: "hexagon", x: 1, y: 1, w: 2, h: 1, f: { fill: "#AA0000", fill2: "#00AA00", grad: "path", fk: "solid" } },
    { id: "o0r11a10", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, f: { ln: "#334455", lw: 6, cmpd: "tri", jn: "bev", lt: 40, cap: "sq", ld: "dash", dp: "lgDashDot", lgs: [{ p: 100, c: "#FF0000" }, { p: 0, c: "#334455" }, { p: 60, c: "brand", a: 10 }], lga: 45 } },
    { id: "o0r11a11", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, f: { ln: "#334455", lw: 2, cmpd: "quad", jn: "flat", lt: 99, lgs: [{ p: 0, c: "#000000" }, { p: 100, c: "#FF0000" }] } },
    { id: "o0r11a12", k: "shape", p: "arrow", x: 1, y: 1, w: 2, h: 0.5, a1: "oval", a2: "tri", z1: "sl", z2: "mm", f: { ln: "#000000", lw: 2, cmpd: "dbl", jn: "mit" } },
    { id: "o0r11a13", k: "shape", p: "line", x: 1, y: 1, w: 2, h: 0.5, a2: "diamond", z1: "ll", z2: "xl", f: { ln: "none", lgs: [{ p: 0, c: "none" }, { p: 100, c: "#FF0000" }] } }] } };
}

// ---- the checks ------------------------------------------------------------------------------------------------------------
async function main() {
  const C = load();
  let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + String(said).slice(0, 600) + ")")); if (!ok) bad++; };
  const J = (v) => JSON.stringify(v), T = (d) => C.clean(d, "theme"), S = (d) => C.clean(d, "slide");
  const sorted = (v) => (Array.isArray(v) ? v.map(sorted) : v && typeof v === "object" ? Object.keys(v).sort().reduce((o, k) => { o[k] = sorted(v[k]); return o; }, {}) : v), same = (a, b) => J(sorted(a)) === J(sorted(b));
  check(same(T(made()), made()), "a theme as the editing screen writes it at step S6 (texts of every role with words formatted one by one, a shape's own words, a radial gradient, opacity, the four effects, a blend mode, a line's heads turned, a picture cropped, an icon's colour, a group) passes the cleaner as it is", J(T(made())).slice(0, 400));

  const g = good(), gc = T(g);
  if (!globalThis.PORTAL.figs) ["figs-dates-clock.js", "figs.js"].forEach((f) => new Function(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"))());      // the clock's words, which say the footer's day
  { const foot = (ft, t, slide) => { const q = { id: "ofooter1", k: "text", ft, x: 1, y: 5, w: 6, h: 0.2, paras: t ? [{ t }] : [] }; return slide ? C.clean({ v: 1, slides: { slide01: { objs: [q] } } }, "slide").slides.slide01.objs[0] : C.clean({ v: 2, main: { objs: [q] } }).main.objs.find((x) => x.id === "ofooter1"); }, now = new Date(), says = (q) => { const s = C.says(q, {}); return s && s.paras[0].t; };
    check(foot("tomorrow", "A").ft === undefined && foot("day", "A", true).ft === undefined && says(foot("2026-12-24", "Board meeting")) === "Board meeting \u00b7 24 December 2026" && says(foot("none", "Words")) === "Words" && says(foot("none", "")) == null && new RegExp("^" + now.getDate() + " \\S+ " + now.getFullYear() + "$").test(says(foot("day", ""))),
      "a footer (step PS1): its words, then the day it is shown, the day typed or none; a date that is none is not kept, and a slide's own text is no footer", J([says(foot("day", "")), says(foot("2026-12-24", "Board meeting"))])); }
  check(same(gc, g), "a theme that holds every kind on the canvases it may stand on, every value in range, comes back as it went in", J(gc));
  const gs = goodSlides(), gsc = S(gs);
  check(same(gsc, gs), "a slide of one's own (where an object leads, a note, a picture of its own, live charts, its own title and ground) comes back as it went in", J(gsc));
  const all = corpus(), cleaned = all.map(T);
  check(cleaned.every((x, i) => J(T(x)) === J(x) || x === null) && all.map(S).every((x) => x === null || J(S(x)) === J(x)), "cleaning what was cleaned changes nothing, for every document of the corpus (" + all.length + ")");
  check(cleaned.every((x) => x === null || (x.v === 2 && Object.keys(x).every((k) => ["v", "look", "cover", "main", "closing"].indexOf(k) >= 0))), "a theme holds its version, its look and its three canvases, nothing else");
  const objsOf = (x) => ["cover", "main", "closing"].flatMap((w) => (x && x[w] ? x[w].objs.map((o) => [w, o]) : []));
  const every = cleaned.flatMap(objsOf);
  check(every.length > 1000 && every.every(([w, o]) => C.KINDS[o.k] && C.KINDS[o.k].where.indexOf(w) >= 0), "every object is of a known kind on a canvas it may stand on (" + every.length + " objects)");
  check(every.every(([, o]) => ["x", "y", "w", "h"].every((k) => typeof o[k] === "number" && isFinite(o[k])) && o.x >= -30 && o.x <= 60 && o.y >= -30 && o.y <= 60 && o.w <= 60 && o.h <= 60 && o.w >= 0 && o.h >= 0),
    "every place and size is a number in inches, inside its range");
  check(every.every(([, o]) => !("to" in o) && !("memo" in o) && !("ph" in o) && !("src" in o) && o.k !== "chart" && o.k !== "table" && !("rows" in o)), "on a theme's canvases nothing leads elsewhere, carries a note, holds a picture of its own, a live chart or a table (those are a slide's)");
  check(cleaned.every((x) => !x || ["cover", "main", "closing"].every((w) => !x[w] || (x[w].objs.filter((o) => !o.sp).length <= 80 && x[w].objs.length <= C.LIMITS.fobjs && new Set(x[w].objs.map((o) => o.id)).size === x[w].objs.length && x[w].objs.every((o) => /^o[a-z0-9]{7}$/.test(o.id) || (C.KINDS[o.k].fixed && o.id === o.k))))),
    "a canvas holds at most 80 objects of its own (beside the things of its file's own on a cover or a closing page, 600 in all: round step R6), each id once, one of each fixed area under its own name");
  const words = every.flatMap(([w, o]) => (o.paras || []).map((p) => [w, o, p]));
  check(words.every(([, , p]) => typeof p.t === "string" && !/[\u0000-\u0008\u000b-\u001f\u007f\r]/.test(p.t) && (!p.runs || p.runs.map((r) => r.t).join("") === p.t)), "every paragraph is words without control characters, and its runs spell it");
  check(every.every(([, o]) => !o.paras || (o.paras.length <= 60 && o.paras.reduce((a, p) => a + p.t.length, 0) <= 600)),
    "words keep to their limits: 60 paragraphs and 600 characters an object on a theme's canvas");
  check(every.every(([, o]) => !o.f || Object.keys(o.f).every((k) => ["font", "pt", "lh", "ls", "ind", "sb", "sa", "fa", "lw", "pad", "r", "fw", "op", "va", "al", "an", "list", "ld", "fit", "dir", "case", "grad", "bl", "b", "i", "u", "s", "sh", "c", "hl", "fill", "fill2", "ln", "fx", "gs", "ga", "dp", "cap", "wrap", "ins", "lt", "fk", "fpic", "tex", "pat", "cmpd", "jn", "lgs", "lga", "cols", "cgap", "tga", "tlw", "oa", "acc", "oth", "tfk", "tc2", "tln", "tfx", "warp"].indexOf(k) >= 0)
    && ["c", "hl", "fill", "fill2", "ln", "tc2", "tln", "acc", "oth"].every((k) => !(k in o.f) || /^(#[0-9A-F]{6}|brand|strong|ink|deep|dark|grey|white|panel|title|tx|tx2|s2|s3|warn|bad|none)$/.test(o.f[k])) && (!o.f.fx || (o.f.fx.length <= 8 && new Set(o.f.fx.map((e) => e.t)).size === o.f.fx.length && o.f.fx.every((e) => ["drop", "inner", "glow", "blur", "refl", "3d", "bgblur"].indexOf(e.t) >= 0)))
    && (!o.f.gs || (o.f.gs.length >= 2 && o.f.gs.length <= 8 && o.f.gs.every((st) => /^(#[0-9A-F]{6}|brand|strong|ink|deep|dark|grey|white|panel|title|tx|tx2|s2|s3|warn|bad)$/.test(st.c) && st.p >= 0 && st.p <= 100) && String(o.f.gs[0].c).toUpperCase() === String(o.f.fill).toUpperCase() && String(o.f.gs[o.f.gs.length - 1].c).toUpperCase() === String(o.f.fill2).toUpperCase()))),
    "a format holds only its known names; a colour is one of the one rule's names (the canvas's or a page's own, plan step OL2), a #RRGGBB or none; at most eight effects, one of each kind (round step R12); a gradient's stops (round step R6b) are two to eight, each a colour at its place, the first and the last the fill and the second colour");

  // the hostile documents, one by one
  const H = hostile().map(T);
  check(({}).polluted === undefined && Object.prototype.polluted === undefined && J(H[0]) === '{"v":2,"main":{"objs":[{"id":"o0000000","k":"shape","x":1,"y":1,"w":1,"h":1,"f":{"fill":"brand"},"p":"rect"}]}}',
    "a name that would reach an object's prototype is no field: nothing is polluted and nothing of it is kept", J(H[0]));
  check(H[1].main.objs[0].paras[0].t === "<img src=x onerror=alert(1)>" && !("r" in H[1].main.objs[0].paras[0]), "markup in words stays words (drawn as text, never read as markup); a link's pill on a theme leads nowhere and is a plain paragraph", J(H[1]));
  check(H[2].main.objs.length === 80, "ten thousand objects: the first 80 are kept");
  check(J(H[3].main.objs) === '[{"id":"o0000000","k":"logo","x":1,"y":1,"w":1,"h":1,"lg":-1},{"id":"num","k":"num","x":1,"y":1,"w":1,"h":1}]',
    "numbers written as words are no numbers: an object whose place is written so cannot be placed, a logo box shows the settings' logo, a page number starts as the theme's", J(H[3]));
  check(J(H[4].main.objs) === "[]", "a picture on a theme's canvas names one of the theme's pictures by its place; data that is no picture is never kept", J(H[4]));
  check(J(H[5].cover.objs) === "[]", "a drawing of an uploaded slide with no shape of that slide to draw it from is left out", J(H[5]));
  check(J(H[6].main.objs.map((o) => o.k)) === '["shape"]', "a table stands on slides only (plan step S13a; the owner: \"Tables on slides only\"): on a theme's canvas it is left out", J(H[6].main.objs.map((o) => o.k)));
  const pr = H[7].main.objs;
  check(pr.length === 1 && pr[0].k === "text" && pr[0].paras.length === 6 && pr[0].paras.reduce((a, p) => a + p.t.length, 0) === 600, "a kind named after what every object has (constructor, toString) is no kind; words beyond their limit are cut where the limit falls", J(pr).slice(0, 200));
  check(J(H[8].main.objs[0].f) === '{"fx":[{"t":"drop","x":1}]}', "a colour that is an address and a font that is a style are dropped; one effect of each kind is kept (round step R12)", J(H[8].main.objs[0].f));

  // ---- a table (plan step S13a; the owner's observation 12): a slide's own. Its rule on good, untidy and hostile tables: every row as
  // wide as the widest, at most 60 by 12 and 600 letters a cell (120 until step OP1); a merged cell cut at the table's edge, never over another, what lies
  // under it empty; a width a column and a height a row; the columns as they are drawn; what shows at each cell
  const TB = (t) => { const r = S({ v: 1, slides: { tb01: { objs: [Object.assign({ k: "table", x: 1, y: 1, w: 6, h: 2 }, t)] } } }); return r.slides.tb01.objs[0]; };
  const big2 = Array.from({ length: 200 }, (_, r) => Array.from({ length: 50 }, (_, c) => ({ t: r + "," + c })));
  const tbig = TB({ rows: big2, cw: Array.from({ length: 50 }, () => 1), rh: Array.from({ length: 200 }, () => 0.4) });
  check(tbig.rows.length === 60 && tbig.rows.every((r) => r.length === 12) && tbig.rows[59][11].t === "59,11" && tbig.cw.length === 12 && tbig.rh.length === 60, "a table of 200 by 50 is cut to 60 rows of 12 columns, its widths and its heights with it");
  const tbA = TB({ rows: [[{ t: "a" }, { t: "b" }, { t: "c" }], [{ t: "d" }], "x", [null, 3, { t: "x".repeat(700), r: "v", runs: [{ t: "x".repeat(700), b: 1 }] }, { t: "too far" }]] });
  check(tbA.rows.length === 4 && tbA.rows.every((r) => r.length === 4) && J(tbA.rows[1].map((c) => c.t)) === '["d","","",""]' && J(tbA.rows[2]) === '[{"t":""},{"t":""},{"t":""},{"t":""}]' && tbA.rows[3][2].t.length === 600 && tbA.rows[3][2].r === "v" && tbA.rows[3][2].runs[0].t.length === 600 && !("cw" in tbA) && !("rh" in tbA),
    "an untidy table: every row as wide as the widest, a row that is none an empty row, a cell that is none an empty cell, a cell's words cut at 600 letters with their runs, no widths or heights where none are given", J(tbA).slice(0, 300));
  const tbB = TB({ head: true, band: "yes", cw: [1, "2", -3, 99], rh: [0.5, "x", 0, 3], fit: "wide", cpad: [0, 0.1, 0.2, 5], rows: [
    [{ t: "a", cs: 9, rs: 2 }, { t: "b", cs: 2 }, { t: "c" }], [{ t: "d", rs: 2 }, { t: "e", cs: 2, rs: 2 }, { t: "f", r: "h" }], [{ t: "g", rs: 9, cs: "2" }, { t: "h", cs: 1.6, rs: 0 }, { t: "i", cs: -4 }]] });
  check(J(tbB.rows) === '[[{"t":"a","cs":3,"rs":2},{"t":""},{"t":""}],[{"t":""},{"t":""},{"t":""}],[{"t":"g"},{"t":"h","cs":2},{"t":""}]]',
    "merged cells: one that says more columns or rows than the table has is cut at its edge; a cell under a merged cell is empty and merges nothing itself; a span that is no whole number above one is none", J(tbB.rows));
  check(tbB.head === 1 && !("band" in tbB) && J(tbB.cw) === "[1,0,0]" && J(tbB.rh) === "[0.5,0,0]" && !("fit" in tbB) && J(tbB.cpad) === "[0,0.1,0.2,1]",
    "a table's header row and banded rows are on or off; a width a column and a height a row in inches (a width or a height that is no number is none: 0), brought into their range; a fitting that is none is left out", J([tbB.head, tbB.band, tbB.cw, tbB.rh, tbB.fit, tbB.cpad]));
  const tbC = TB({ rows: [[{ t: "a", rs: 2 }, { t: "b", cs: 2 }, { t: "c" }], [{ t: "d", cs: 2 }, { t: "e", rs: 2 }, { t: "f" }], [{ t: "g", cs: 3 }, { t: "h" }, { t: "i" }]] });
  check(J(tbC.rows) === '[[{"t":"a","rs":2},{"t":"b","cs":2},{"t":""}],[{"t":""},{"t":"e","rs":2},{"t":"f"}],[{"t":"g"},{"t":""},{"t":"i"}]]',
    "a merged cell never lies over another: a cell under an earlier one is empty, and one whose span would reach an earlier one's cells is a plain cell", J(tbC.rows));
  check(J(TB(tbC)) === J(tbC) && J(TB(tbB)) === J(tbB) && J(TB(tbig)) === J(tbig), "cleaning a table that was cleaned changes nothing");
  const nearly = (a, b) => a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) < 1e-9);
  check(nearly(C.tcols({ w: 9, rows: [[{}, {}, {}, {}, {}]], cw: [0, 0, 0.9, 1.1, 1.1] }), [2.95, 2.95, 0.9, 1.1, 1.1]) && nearly(C.tcols({ w: 6, rows: [[{}, {}, {}]] }), [2, 2, 2])
    && nearly(C.tcols({ w: 6, rows: [[{}, {}]], cw: [1, 2] }), [2, 4]) && nearly(C.tcols({ w: 2, rows: [[{}, {}, {}]], cw: [1.5, 1.5, 0] }).map((v) => Math.round(v * 1000) / 1000), [0.952, 0.952, 0.095]) && Math.abs(C.tcols({ w: 2, rows: [[{}, {}, {}]], cw: [1.5, 1.5, 0] }).reduce((a, v) => a + v, 0) - 2) < 1e-9,
    "a table's columns as they are drawn: a width of its own where it has one, else an equal share of what is left; together always the table's own width (widths that say more or less are brought to it in proportion)");
  check(J(C.tcover(tbB)) === "[[[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,0]],[[2,0],[2,1],[2,1]]]", "what shows at each cell of a table: the cell itself, or the merged cell it lies under", J(C.tcover(tbB)));
  // ---- a table's look (plan step S13b; the owner's observations 12 and 30): a style of the gallery (a description in the theme's
  // colours) and its switches on the table; on a cell only what was set by hand: its words' look, its alignment and its fill by the
  // format's own names (`f`), its four edges (`bd`). One rule says what shows (`tlook`): the cell's own first, then its style's
  const tbD = TB({ st: "nope", head: 1, total: "yes", fcol: true, lcol: 0, bcol: 1, rows: [[{ t: "a", f: { pt: 300, fw: 640, al: "justify", an: "x", fill2: "brand", pad: 0.3, r: 9, ls: 2, sb: 4, list: "bullet", fx: [{ t: "drop" }], c: "javascript:alert(1)", font: "x;}body{display:none" },
    bd: { t: { c: "url(x)" }, r: { c: "#abcdef", w: 99, d: "wavy" }, b: "0", l: 0, x: { c: "brand" }, __proto__: { t: 0 } } }, { t: "b", f: "bold", bd: [0, 0] }, { t: "c", cs: 2, f: { fill: "none", fill2: "white" }, bd: { r: { c: "brand", w: 1, d: "solid" } } }, { t: "under", f: { b: 1 }, bd: { t: 0 } }]] });
  check(!("st" in tbD) && tbD.head === 1 && !("total" in tbD) && tbD.fcol === 1 && tbD.lcol === 0 && tbD.bcol === 1
    && J(tbD.rows[0][0]) === '{"t":"a","f":{"pt":96,"fw":600,"list":"bullet"},"bd":{"r":{"c":"#ABCDEF","w":6},"l":0}}' && J(tbD.rows[0][1]) === '{"t":"b"}' && J(tbD.rows[0][2]) === '{"t":"c","cs":2,"f":{"fill":"none"},"bd":{"r":{"c":"brand"}}}' && J(tbD.rows[0][3]) === '{"t":""}',
    "a table's look on untidy and hostile values: a style that is none is no style, a switch is on or off; a cell's look holds only the names a cell may carry, each in its range (no padding, corner or effect of its own; a colour that is an address, a font that is a style and a justified cell are dropped; a second colour needs a first); an edge is none (0) or a line of a known colour, its width from a quarter of a point to six (1 left out), dashed or dotted; a cell under a merged one carries nothing", J(tbD.rows[0]));
  check(J(TB(tbD)) === J(tbD) && C.TSTYLES.length === 8 && C.TSTYLES.every((x) => /^[a-z]+$/.test(x[0]) && typeof x[1] === "string" && x[1] && x[2] && TB({ st: x[0], rows: [[{ t: "a" }]] }).st === (x[0] === C.TSTYLES[0][0] ? undefined : x[0]))
    && !/#[0-9A-Fa-f]{3,8}\b|rgb/.test(J(C.TSTYLES)),
    "cleaning a table's look again changes nothing; the gallery holds eight styles, each a key, a name and a description in the theme's own colours (no colour typed); the first one is no style kept", J(C.TSTYLES.map((x) => x[0])));
  const PAL = C.palette({ brand: "#2E7D9A", strong: "#1B5E78", ink: "#185369", deep: "#0E2A36" }), lineK = (l) => (l ? l.c + "@" + Math.round(l.a * 100) + "/" + Math.round(l.w * 1000) / 1000 + (l.d !== "solid" ? l.d : "") : "-");
  const g0 = C.tlook(TB({ head: 1, rows: [[{ t: "a" }, { t: "b" }], [{ t: "c", rs: 2 }, { t: "d" }], [{ t: "" }, { t: "e" }]] }), PAL, "#FFFFFF");
  check(J(g0.h.map((r) => r.map(lineK))) === J([["#787062@35/0.563", "#787062@35/0.563"], ["#2E7D9A@100/0.844", "#2E7D9A@100/0.844"], ["-", "#787062@35/0.563"], ["#787062@35/0.563", "#787062@35/0.563"]])
    && J(g0.v.map((r) => r.map(lineK))) === J([["#787062@35/0.563", "#787062@35/0.563", "#787062@35/0.563"], ["#787062@35/0.563", "#787062@35/0.563", "#787062@35/0.563"], ["#787062@35/0.563", "#787062@35/0.563", "#787062@35/0.563"]])
    && g0.cell[0][0].part === "head" && g0.cell[0][0].bold && !g0.cell[0][0].fill && !g0.cell[1][1].bold && g0.cell[2][0] === g0.cell[1][0] && g0.cell[1][1].ink === PAL.dark,
    "the dividers show (the owner's observation 30a): a table with no style has a thin line between its columns as between its rows and round it, the theme's line under its header row, and none through a merged cell; a cell under a merged one shows what that one shows", J([g0.h.map((r) => r.map(lineK)), g0.v.map((r) => r.map(lineK))]));
  const tbS = TB({ st: "accent", head: 1, band: 1, total: 1, fcol: 1, rows: [[{ t: "a" }, { t: "b" }, { t: "c" }], [{ t: "d", f: { fill: "#101820" }, bd: { r: { c: "#AA3300", w: 2, d: "dash" }, b: 0 } }, { t: "e", f: { c: "#F5F5F5" } }, { t: "f" }], [{ t: "g" }, { t: "h", f: { fill: "white", fill2: "deep" } }, { t: "i", bd: { l: 0 } }], [{ t: "j" }, { t: "k" }, { t: "l" }]] });
  const s0 = C.tlook(tbS, PAL, "#FFFFFF"), fk = (c) => (c.fill ? c.fill.k + "@" + Math.round(c.fill.a * 100) + (c.fill2 ? ">" + c.fill2.k : "") : "-");
  check(J(s0.cell.map((r) => r.map((c) => c.part + ":" + fk(c)))) === J([["head:strong@100", "head:strong@100", "head:strong@100"], ["fcol:#101820@100", ":brand@10", ":brand@10"], ["fcol:-", ":white@100>deep", ":-"], ["total:brand@10", "total:brand@10", "total:brand@10"]])
    && s0.cell[0][0].ink === "#FFFFFF" && s0.cell[0][0].bold && s0.cell[1][0].ink === "#FFFFFF" && s0.cell[1][0].bold && s0.cell[1][1].ink === "#F5F5F5" && s0.cell[1][2].ink === PAL.dark && s0.cell[3][1].bold && s0.ink(1, 0, "deep") === "#FFFFFF" && s0.ink(1, 1, "deep") === PAL.deep,
    "tlook on a styled table: the header row filled in the strong shade with white bold words, a banded row's tint, the total row and the first column in the stronger weight; a cell's own fill (and the second colour it runs down to) stands before its style's; words that cannot be read on their cell's own dark ground are white, read against the cell (never against the slide)", J(s0.cell.map((r) => r.map((c) => c.part + ":" + fk(c) + ":" + c.ink))));
  check(lineK(s0.v[1][1]) === "#AA3300@100/2dash" && s0.h[2][0] === null && lineK(s0.h[2][1]) === "#787062@35/0.563" && s0.v[2][2] === null && s0.v[1][2] === null && lineK(s0.h[3][0]) === "#1B5E78@100/0.844" && lineK(s0.h[4][2]) === "#1B5E78@100/0.844" && s0.h[0][0] === null && s0.v[0][0] === null,
    "tlook's lines: an edge set by hand stands before the style's line (a dashed line of two points beside a cell, an edge taken off under it, the cell beside it likewise), the style's line over the total row and at the table's foot, no line between columns and none round the table in this style", J([s0.h.map((r) => r.map(lineK)), s0.v.map((r) => r.map(lineK))]));
  const d0 = C.tlook(TB({ rows: [[{ t: "a" }, { t: "b", f: { fill: "white" } }]] }), PAL, "#0E2A36");
  check(d0.cell[0][0].ink === "#FFFFFF" && d0.cell[0][1].ink === PAL.dark && C.tlook(TB({ f: { fill: "panel", fa: 50, ln: "strong", lw: 2 }, rows: [[{ t: "a" }]] }), PAL, "").cell[0][0].fill.a === 0.5 && lineK(C.tlook(TB({ f: { ln: "strong", lw: 2 }, rows: [[{ t: "a" }]] }), PAL, "").h[0][0]) === "#1B5E78@100/2",
    "on a dark slide a cell's words are white, and stay the theme's text colour on a cell filled white; a table's own fill stands under its style's, its own outline round it", J([d0.cell[0][0].ink, d0.cell[0][1].ink]));
  // ---- a table's cells and the extras from a spreadsheet (plan step S13c; the owner's observations 12 and 30c). What is kept is
  // values: on a cell how its figure is written (`nf`: its kind and its decimals), its words turned (`f.dir`) and its lines as a
  // list (`f.list`); on the table colour by value, one rule a column (`cv`). What shows is said by one rule each: a figure as it is
  // written and a total worked out (`tsay`, over `tnum` and `tfmt`), a scale's fill and a data bar (`tlook`). A fill's words and a
  // sort's order are rules on plain words (`series`, `order`)
  const SIGNS0 = globalThis.PORTAL.SIGNS, SIGN0 = globalThis.PORTAL.sign; globalThis.PORTAL.SIGNS = { EUR: "€", USD: "$", GBP: "£" }; globalThis.PORTAL.sign = () => "€";
  const tbE = TB({ head: 1, fit: "grow", cpad: [0.1, 2, 0.1, "x"], cv: [{ c: 9, k: "scale" }, { c: 1, k: "rainbow" }, { c: 1, k: "bars", col: "javascript:x" }, { c: 1, k: "scale" }, { c: 0.5, k: "bars" }, "x", { c: 0, k: "scale", col: "brand", more: 1 }],
    rows: [[{ t: "a", nf: { k: "nope", d: 2 }, f: { dir: "h", list: "dots" } }, { t: "b", nf: { k: "cur", d: 99, x: 1 }, f: { dir: "v45", list: "number" } }], [{ t: "c", nf: "cur" }, { t: "d", nf: { k: "pct", d: -3.6 } }], [{ t: "e", nf: { k: "num", d: "2" } }, { t: "f", nf: { k: "num", d: 2.4 }, f: { dir: "v90" } }]] });
  check(J(tbE.rows) === '[[{"t":"a"},{"t":"b","f":{"list":"number"},"nf":{"k":"cur","d":6}}],[{"t":"c"},{"t":"d","nf":{"k":"pct","d":0}}],[{"t":"e","nf":{"k":"num"}},{"t":"f","f":{"dir":"v90"},"nf":{"k":"num","d":2}}]]'
    && J(tbE.cv) === '[{"c":0,"k":"scale","col":"brand"},{"c":1,"k":"bars"}]' && !("fit" in tbE) && !("cpad" in tbE) && J(TB(tbE)) === J(tbE),
    "S13c: a cell's number format is one of three kinds with decimals from none to six (a kind that is none, a format that is no description and decimals that are no number are dropped); its words are turned a quarter one way or the other, or not at all; its list is bullets or numbers; colour by value is one rule a column the table has, a scale or bars, its colour a known one, in the order of the columns; cleaned again nothing changes", J([tbE.rows, tbE.cv]));
  const NUM = (t) => { const x = C.tnum(t); return x ? x.v : null; };
  check(J(["12", "1,234", "1,234.50", "1.234,50", "1 234,5", "12,5", "(1,200)", "-3.25", "−7", "€1,200.50", "1200 €", "USD 40", "40 EUR", "12%", "12.5 %", "5k", "2.5M", "3bn", "1.234.567", ".5", "+4", "1'234"].map(NUM)) === J([12, 1234, 1234.5, 1234.5, 1234.5, 12.5, -1200, -3.25, -7, 1200.5, 1200, 40, 40, 0.12, 0.125, 5000, 2500000, 3000000000, 1234567, 0.5, 4, 1234])
    && ["abc", "12 apples", "2024-01", "12/05", "", "€", "1e5", "Q3", "7 of 9", null, undefined, {}].every((t) => C.tnum(t) === null) && C.tnum("12%").pct && C.tnum("€5").pre === "€" && C.tnum("5 EUR").suf === " EUR" && C.tnum("1,234.50").d === 2 && C.tnum("1,234.50").grp && !C.tnum("1234.5").grp,
    "S13c: a figure is read as it was typed: thousands apart by a comma, a point, a space or an apostrophe, a decimal point or comma, a minus or brackets below zero, a currency's sign or its three letters before or after, a per cent as its part of one (12% is 0.12: step TE1d), a thousand, a million or a billion in short; a date, a code and words are no figure", J(["1.234,50", "(1,200)", "12/05"].map(NUM)));
  const FM = (t, nf) => C.tfmt(C.tnum(t), nf, { sign: "¤" });
  check(J([FM("1234.5", { k: "num" }), FM("1234.5", { k: "num", d: 0 }), FM("1234.5", { k: "cur", d: 2 }), FM("-1234.5", { k: "cur", d: 2 }), FM("12", { k: "pct" }), FM("0.125", { k: "pct", d: 1 }), FM("1.005", { k: "num", d: 2 }), FM("2.5M", { k: "num" }), FM("(1,200)", { k: "num" }), FM("-0.004", { k: "num", d: 2 }), FM("999.999", { k: "num", d: 2 })])
    === J(["1,234.5", "1,235", "¤1,234.50", "-¤1,234.50", "1,200%", "12.5%", "1.01", "2,500,000", "-1,200", "0.00", "1,000.00"])
    && J([FM("1,234.50", null), FM("12%", null), FM("€1,200", null), FM("40 EUR", null), FM("1234.5", null), FM("12", { k: "nope" })]) === J(["1,234.50", "12%", "€1,200", "40 EUR", "1234.5", "12"]) && C.tfmt(C.tnum("7"), { k: "cur" }) === "€7" && C.tfmt(1234.5, { k: "num", d: 1 }) === "1,234.5",
    "S13c: a figure is written by its format: a number with its thousands apart, a currency with the sign it is given (else the app's own rule's) before it and the minus before the sign, a per cent times a hundred with its sign (step TE1d: 0.25 shows 25%); its decimals as said, else as typed; a half goes up; no format: as it was typed", J([FM("1234.5", { k: "cur", d: 2 }), FM("1.005", { k: "num", d: 2 })]));
  const gT = gs.slides[Object.keys(gs.slides)[0]].objs.filter((q) => q.id === "o1111aah")[0], sayG = C.tsay(gT, { sign: "¤" });
  check(J(sayG) === J([[{ t: "Line" }, { t: "Cost" }, { t: "Share" }], [{ t: "One\nTwo" }, { t: "¤1,200.50", fig: 1200.5 }, { t: "40%", fig: 0.4 }], [{ t: "Steps" }, { t: "800", fig: 800 }, { t: "60%", fig: 0.6 }], [{ t: "Total" }, { t: "¤2,000.50", fig: 2000.5, total: true }, { t: "100%", fig: 1, total: true }]])
    && J(C.tbody(gT)) === "[1,3]" && J(C.tbody({ rows: [[{}], [{}]] })) === "[0,2]" && J(C.tbody({ head: 1, total: 1, rows: [[{}]] })) === "[1,1]" && J(C.tbody({ total: 1, rows: [[{}], [{}]] })) === "[0,1]",
    "S13c: what a table's cells show: a figure written by its cell's format, every other cell its words; with Total row on, an empty cell of the last row under a column of figures shows their total, written as the column's first figure is; a table's figures stand under its header row and over its total row", J(sayG));
  const sayT = (rows, o) => C.tsay(TB(Object.assign({ head: 1, total: 1, rows }, o || {})), { sign: "¤" }).map((r) => r.map((c) => c.t + (c.total ? "*" : "")));
  check(J(sayT([[{ t: "A" }, { t: "B" }, { t: "C" }, { t: "D" }], [{ t: "1" }, { t: "x" }, { t: "1,000" }, { t: "" }], [{ t: "2.5" }, { t: "3" }, { t: "(250)" }, { t: "" }], [{ t: "" }, { t: "" }, { t: "" }, { t: "" }]])) === J([["A", "B", "C", "D"], ["1", "x", "1,000", ""], ["2.5", "3", "(250)", ""], ["3.5*", "", "750*", ""]])
    && J(sayT([[{ t: "A" }, { t: "B" }], [{ t: "4" }, { t: "10%" }], [{ t: "6" }, { t: "5%" }], [{ t: "typed" }, { t: "", nf: { k: "num", d: 1 } }]])) === J([["A", "B"], ["4", "10%"], ["6", "5%"], ["typed", "15.0*"]])
    && J(sayT([[{ t: "A" }, { t: "B" }], [{ t: "4" }, { t: "1" }], [{ t: "6" }, { t: "2" }], [{ t: "" }, { t: "" }]], { total: 0 })) === J([["A", "B"], ["4", "1"], ["6", "2"], ["", ""]])
    && J(sayT([[{ t: "A", cs: 2 }, { t: "" }], [{ t: "4", rs: 2 }, { t: "1" }], [{ t: "" }, { t: "2" }], [{ t: "", cs: 2 }, { t: "" }]])) === J([["A", ""], ["4", "1"], ["", "2"], ["4*", ""]])
    && J(sayT([[{ t: "A" }], [{ t: "" }]])) === J([["A"], [""]]) && J(sayT([[{ t: "5" }]], { head: 0 })) === J([["5"]]),
    "S13c: a total adds up every figure of its column (a column that holds a word, or nothing, has none), written with the most decimals its figures have and their thousands apart, or as the total's own cell says; a total cell that was typed over shows what was typed; with Total row off nothing is added up; a merged cell counts once; a table of one row has no total", J(sayT([[{ t: "A" }, { t: "B" }], [{ t: "4" }, { t: "10%" }], [{ t: "6" }, { t: "5%" }], [{ t: "typed" }, { t: "", nf: { k: "num", d: 1 } }]])));
  const lookG = C.tlook(gT, PAL, "#FFFFFF"), cvK = (c) => (c.fill ? c.fill.k + "@" + Math.round(c.fill.a * 1000) / 1000 : "-") + (c.bar ? "|" + c.bar.c + "@" + c.bar.a + ":" + Math.round(c.bar.v * 1000) / 1000 : "");
  const lookE = C.tlook(TB({ head: 1, cv: [{ c: 0, k: "scale", col: "strong" }, { c: 1, k: "bars" }], rows: [[{ t: "A" }, { t: "B" }], [{ t: "5" }, { t: "-4" }], [{ t: "5", f: { fill: "#FFE08A" } }, { t: "word" }], [{ t: "" }, { t: "8" }]] }), PAL, "#FFFFFF");
  check(J(lookG.cell.map((r) => r.map(cvK))) === J([["-", "-", "-"], ["-", "brand@0.6", "-|#1F6FEB@0.42:0.667"], ["-", "brand@0.08", "-|#1F6FEB@0.42:1"], ["-", "-", "-"]])
    && J(lookE.cell.map((r) => r.map(cvK))) === J([["-", "-"], ["strong@0.34", "-|" + PAL.brand + "@0.42:0.5"], ["#FFE08A@1", "-"], ["-", "-|" + PAL.brand + "@0.42:1"]]),
    "S13c: colour by value is said by the one rule of a table's look: a scale tints each figure of its column from faint for the least to strong for the most (all alike: one middle strength), in the rule's colour or the theme's brand; bars say how long a band each figure draws, against the largest; never the header row or the total row, never a cell that holds no figure, and a cell's own fill stands before a scale", J([lookG.cell.map((r) => r.map(cvK)), lookE.cell.map((r) => r.map(cvK))]));
  // ---- a table's filters (plan step N15a): kept as values by the table's own rule; one rule says which rows show (`tshow`), the table as
  // it shows (`tview`, its total adding up the rows shown) and a column's values for its menu (`tvals`)
  const FT = (o) => C.table(Object.assign({ head: 1, total: 1, rows: [[{ t: "Name" }, { t: "Land" }, { t: "Cost" }], [{ t: "A" }, { t: "Canada" }, { t: "1200" }], [{ t: "B" }, { t: "India" }, { t: "800" }], [{ t: "C" }, { t: "Mexico" }, { t: "2450" }], [{ t: "D" }, { t: " India " }, { t: "90" }], [{ t: "E" }, { t: "" }, { t: "500" }], [{ t: "Total" }, { t: "" }, { t: "" }]] }, o || {}));
  const kept = FT({ fr: true, fl: [{ c: 2, k: "bt", a: 2000, b: 100 }, { c: 1, k: "v", v: ["India", " India ", 7, "", "x".repeat(700)] }, { c: 1, k: "gt", a: 1 }, { c: 9, k: "v", v: [] }, { c: 0, k: "top", n: 0 }, { c: 0, k: "odd" }, { c: 2, k: "lt" }, "x"] });
  check(kept.fr === 1 && J(kept.fl) === J([{ c: 0, k: "top", n: 1 }, { c: 1, k: "v", v: ["India", "", "x".repeat(C.LIMITS.cell)] }, { c: 2, k: "bt", a: 100, b: 2000 }]) && !("fr" in FT({ fr: 1, head: 0 })) && !("fl" in FT({ fl: [{ c: 1, k: "v", v: ["India"] }] })) && !("fl" in FT({ fr: 1, fl: [] })) && J(FT({ fr: 1, fl: [{ c: 0, k: "top", n: 3.6 }] }).fl) === J([{ c: 0, k: "top", n: 4 }]),
    "N15a: a table's filters are kept as values: the filter row (only with the header row), one filter a column in the order of the columns (the values ticked as words, trimmed, once each, a cell's length at most; a condition's figures, between read low to high; top N a whole number, one at the least), anything else left out", J(kept));
  const shows = (fl, o) => { const S = C.tshow(FT(Object.assign({ fr: 1 }, o || {})), fl); return S.rows.map((x) => x ? 1 : 0).join("") + ":" + S.n + "/" + S.of + ":" + S.on; };
  const sum = (fl) => { const v = C.tview(FT({ fr: 1 }), fl); return v.of.join() + "|" + C.tsay(v).map((r) => r[2].t).join(); };
  check(shows([{ c: 1, k: "v", v: ["India"] }]) === "1010101:2/5:1" && shows([{ c: 2, k: "gt", a: 800 }]) === "1101001:2/5:1" && shows([{ c: 2, k: "lt", a: 800 }]) === "1000111:2/5:1" && shows([{ c: 2, k: "bt", a: 500, b: 1200 }]) === "1110011:3/5:1"
    && shows([{ c: 2, k: "top", n: 2 }]) === "1101001:2/5:1" && shows([{ c: 2, k: "top", n: 9 }]) === "1111111:5/5:1" && shows([{ c: 1, k: "v", v: ["India"] }, { c: 2, k: "gt", a: 100 }]) === "1010001:1/5:2" && shows([{ c: 1, k: "v", v: [""] }]) === "1000011:1/5:1"
    && shows([{ c: 1, k: "v", v: [] }]) === "1000001:0/5:1" && shows([]) === "1111111:5/5:0" && shows([{ c: 1, k: "v", v: ["India"] }], { fr: 0 }) === "1111111:5/5:0" && shows(undefined) === "1111111:5/5:0"
    && C.tshow(FT({ fr: 1, rows: [[{ t: "N" }, { t: "L" }], [{ t: "a", rs: 2 }, { t: "x" }], [{ t: "" }, { t: "y" }]] }), [{ c: 1, k: "v", v: ["x"] }]).merged === true
    && sum([{ c: 1, k: "v", v: ["India"] }]) === "0,2,4,6|Cost,800,90,890" && sum([]) === "0,1,2,3,4,5,6|Cost,1200,800,2450,90,500,5040" && sum([{ c: 2, k: "gt", a: 9999 }]) === "0,6|Cost,",
    "N15a: one rule says which rows show: the header row and the total row always; the rows between where every filter lets them (values ticked, an empty cell by \"\"; greater, less, between, the N largest; several filters together); none on, or the filter row off: every row; where a merged cell reaches across rows no row is left out; the table as it shows keeps each row's place, and its total adds up the rows shown",
    J([shows([{ c: 1, k: "v", v: ["India"] }]), shows([{ c: 2, k: "top", n: 2 }]), sum([{ c: 1, k: "v", v: ["India"] }])]));
  const tv = C.tvals(FT({ fr: 1, fl: [{ c: 2, k: "lt", a: 1000 }] }), 1), tv2 = C.tvals(FT({ fr: 1, fl: [{ c: 1, k: "v", v: ["India"] }] }), 1);
  check(J(tv.map((v) => v.t + ":" + v.n)) === J(["India:2", ":1"]) && J(tv2.map((v) => v.t + ":" + v.n)) === J(["Canada:1", "India:2", "Mexico:1", ":1"]) && J(C.tvals(FT(), 2).map((v) => v.t)) === J(["90", "500", "800", "1200", "2450"]) && C.tvals(FT(), 9).length === 0,
    "N15a: a column's values for its filter menu: each once with how many rows hold it, in the app's one order (figures by size, words A to Z, an empty cell last), from the rows the table's other filters let through (its own filter set aside)", J([tv, tv2]));
  // ---- a table's formats (plan step N15b): dates and times (`tdate`, `tdfmt`), short figures, below zero, a column's own currency (`tfmt`),
  // the new rules of colour by value read by `tlook`; kept as values by the table's own rule, anything else left out
  const NF = (t, nf) => C.tfmt(C.tnum(t), nf, { sign: "¤" }), DT = (t, p) => { const d = C.tdate(t); return d ? C.tdfmt(d.v, p) : null; };
  check(J([NF("1234567", { k: "short" }), NF("1100000000", { k: "short" }), NF("999950", { k: "short" }), NF("950", { k: "short" }), NF("-3400000", { k: "short", ng: "b" }), NF("1234", { k: "short", d: 2 }),
      NF("-1234.5", { k: "num", d: 1, ng: "rb" }), NF("-1234", { k: "num" }), NF("-0.001", { k: "num", d: 0, ng: "b" }), NF("12", { k: "cur" }), NF("-12%", { k: "pct", ng: "b" })])
      === J(["1.2M", "1.1bn", "1M", "950", "(3.4M)", "1.23K", "(1,234.5)", "-1,234", "0", "¤12", "(12%)"])
    && J(["2026-12-12", "12/12/2026", "12 Dec 2026", "Dec 12, 2026", "12-Dec-2026", "12 décembre 2026", "12 de diciembre de 2026"].map((t) => DT(t, "d"))) === J(Array(7).fill("12 Dec 2026"))
    && J([DT("Dec 2026", "m"), DT("2026-12", "q"), DT("Q4 2026", "d"), DT("2026 Q1", "q"), DT("12/12/2026 2:30 pm", "dt"), DT("14:30", "t"), DT("13/02/2026", "n"), DT("02/13/2026", "n"), DT("3/4/26", "n")])
      === J(["Dec 2026", "Q4 2026", "1 Oct 2026", "Q1 2026", "12 Dec 2026 14:30", "14:30", "13/02/2026", "13/02/2026", "03/04/2026"])
    && [null, "", "hello", "31/02/2026", "2026-13-01", "25:00", "13:61", "Q5 2026", "Smarch 2026", "12 Dec", "1/2", "x".repeat(60), "0000-01-01", 46368, {}].every((t) => C.tdate(t) === null)
    && J(C.order({ keys: ["Dec 2026", "2026-01-05", "12/03/2026", "Q2 2026", "", "word"] })) === J([1, 2, 3, 0, 5, 4]),
    "N15b: short figures (1.2M, 1.1bn; one decimal unless said, 999,950 is 1M), a figure below zero with a minus or in brackets (nought never), a column's own currency; dates typed in many ways (the day first unless it cannot be a month; month names in English, French and Spanish) written as 12 Dec 2026, 12/12/2026, Dec 2026, Q4 2026, a time and a day with its time; anything that is no date is none; dates sorted as dates",
    J([NF("999950", { k: "short" }), DT("3/4/26", "n"), C.order({ keys: ["Dec 2026", "2026-01-05", "12/03/2026", "Q2 2026", "", "word"] })]));
  const NT = C.table({ head: 1, rows: [[{ t: "a" }, { t: "b" }], [{ t: "1", nf: { k: "short", d: 9, ng: "rb", cur: "usd" } }, { t: "x", nf: { k: "date", p: "zz", d: 2, ng: "r", cur: "USD" } }], [{ t: "2", nf: { k: "cur", cur: "GBP", ng: "nope" } }, { t: "y", nf: { k: "bogus" } }]],
    cv: [{ c: 0, k: "hi", op: "bt", a: 9, b: 1, col: "strong" }, { c: 1, k: "hi", op: "has", w: "  " }, { c: 1, k: "top", n: 0, low: true }, { c: 0, k: "hi", op: "gt", a: 1 }, { c: 5, k: "dup" }, { c: 1, k: "icons", s: "x", col: "brand" }, "x", { c: 1, k: "spark", s: "bar", f: 1 }] });
  const NT2 = C.table({ rows: [[{ t: "a" }, { t: "b" }, { t: "c" }]], cv: [{ c: 0, k: "hi", op: "has", w: "  Ti  " + "x".repeat(80) }, { c: 1, k: "icons", s: "dots" }, { c: 2, k: "spark", f: 0 }] });
  check(J(NT.rows[1].map((c) => c.nf)) === J([{ k: "short", d: 6, ng: "rb" }, { k: "date", p: "d" }]) && J(NT.rows[2].map((c) => c.nf || null)) === J([{ k: "cur", cur: "GBP" }, null])
    && J(NT.cv) === J([{ c: 0, k: "hi", col: "strong", op: "bt", a: 1, b: 9 }, { c: 1, k: "top", n: 1, low: 1 }])
    && J(NT2.cv.slice(1)) === J([{ c: 1, k: "icons", s: "dots" }, { c: 2, k: "spark", s: "line", f: 0 }]) && NT2.cv[0].op === "has" && NT2.cv[0].w.indexOf("Ti  x") === 0 && NT2.cv[0].w.length <= 60,
    "N15b: a cell's format is kept as values (short, below zero, a currency's three letters in capitals; a date's way, nothing else of it); a rule of colour by value of the new kinds is kept as values, one a column (between read low to high; words held trimmed, 60 at most, none: no rule; top N one at the least; icons arrows or dots; a small line or bars and the column it starts from), anything else left out",
    J([NT.rows[1].map((c) => c.nf), NT.cv, NT2.cv]));
  const RT = TB({ head: 1, cv: [{ c: 0, k: "dup", col: "strong" }, { c: 1, k: "hi", op: "gt", a: 10 }, { c: 2, k: "icons" }, { c: 3, k: "top", n: 2 }, { c: 4, k: "spark" }, { c: 5, k: "hi", op: "has", w: "IND" }],
    rows: [[{ t: "N" }, { t: "A" }, { t: "B" }, { t: "C" }, { t: "S" }, { t: "W" }], [{ t: "x" }, { t: "5" }, { t: "0" }, { t: "1" }, { t: "" }, { t: "India" }], [{ t: "X " }, { t: "20", f: { fill: "#FFE08A" } }, { t: "50" }, { t: "3" }, { t: "" }, { t: "Mexico" }], [{ t: "y" }, { t: "11" }, { t: "100" }, { t: "2" }, { t: "" }, { t: "" }]] });
  const LT = C.tlook(RT, PAL, "#FFFFFF"), lk = (c) => (c.lit || "") + (c.fill ? "@" + c.fill.k : "") + (c.icon ? "^" + c.icon.s + ":" + c.icon.k : "") + (c.spark ? "~" + c.spark.s + ":" + c.spark.v.map((v) => Math.round(v * 100) / 100).join("/") : "");
  const say = C.tsay(TB({ rows: [[{ t: "-5", nf: { k: "num", ng: "r" } }, { t: "-5", nf: { k: "num", ng: "b" } }, { t: "5", nf: { k: "num", ng: "rb" } }, { t: "2026-12-12", nf: { k: "date", p: "q" } }, { t: "46368", nf: { k: "date", p: "d" } }, { t: "nope", nf: { k: "date" } }]] }));
  check(J(LT.cell.slice(1).map((r) => r.map(lk))) === J([["dup@strong", "", "^down:bad", "", "~line:1/0/0.2", "hi@brand"], ["dup@strong", "hi@#FFE08A", "^flat:warn", "top@brand", "~line:0.36/1/0", ""], ["", "hi@brand", "^up:ok", "top@brand", "~line:0.09/1/0", ""]])
    && PAL.ok && PAL.bad && LT.cell[1][2].icon.c === PAL.bad
    && J(say[0].map((c) => c.t + (c.red ? "!" : "") + (c.date != null ? "@" + c.date : ""))) === J(["-5!", "(5)", "5", "Q4 2026@46368", "12 Dec 2026@46368", "nope"]),
    "N15b: the one rule of a table's look says the new rules cell by cell: the values met twice (words alike in any capitals), a figure above a figure, words held (in any capitals), the top 2, each a tint of the rule's colour under a fill set by hand; arrows good, middling or bad in the theme's own colours; a small line of the row's figures (the columns of figures before it, else after it); a figure below zero in red is said so, a date is said with its day's number",
    J([LT.cell.slice(1).map((r) => r.map(lk)), say[0]]));
  // ---- a table's formulas (plan step N15c): the common set worked out by one rule (`tcalc`), on good and hostile formulas; what is
  // kept (`fm`, `ff`); a result read by `tsay`, the filters and the total; references that follow their cells (`formula.follow`), a
  // formula filled on (`formula.shift`), one the app does not work out (`formula.known`)
  {
  const FQ = (rows, o) => C.table(Object.assign({ head: 1, rows: rows.map((r) => r.map((x) => typeof x === "string" ? (x.charAt(0) === "=" ? { t: "", fm: x } : { t: x }) : x)) }, o || {}));
  const FV = (q) => C.tcalc(q).map((r) => r.map((x) => x ? x.t : "·"));
  const base = [["Item", "Qty", "Price", "Day", "Share"], ["Pens", "10", "1.5", { t: "2026-12-12", nf: { k: "date", p: "d" } }, "10%"], ["Ink", "4", "12", { t: "5 Jan 2026", nf: { k: "date", p: "d" } }, "25%"], ["Paper", "20", "3", "", "x"]];
  const one = (f) => FV(FQ(base.concat([[f, "", "", "", ""]])))[4][0];
  const set = { '=1+2*3': "7", '=(1+2)*3': "9", '=2^3^2': "64", '=-2^2': "4", '=10%': "0.1", '=B2*E2': "1", '="a"&1&TRUE': "a1TRUE", '=1/3': "0.333333333333333", '=0.1+0.2': "0.3", '=1=1': "TRUE", '="a"="A"': "TRUE", '=2>"a"': "FALSE", '=1<>2': "TRUE",
    '=SUM(B2:B4)': "34", '=SUM(B2:B4,1,"2")': "37", '=SUM(A1:E1)': "0", '=AVERAGE(B2:C4)': "8.41666666666667", '=MIN(B2:B4)': "4", '=MAX(B2:B4,99)': "99", '=COUNT(A1:E4)': "10", '=COUNTA(A1:E4)': "19", '=AVERAGE(A2:A4)': "#DIV/0!",
    '=IF(B2>5,"big","small")': "big", '=IF(B3>5,"big")': "FALSE", '=IF(1,,7)': "0", '=AND(B2>1,B3>1)': "TRUE", '=OR(FALSE,B2>100)': "FALSE", '=AND("x")': "#VALUE!", '=ROUND(2.5)': "3", '=ROUND(-2.5,0)': "-3", '=ROUND(1234.567,-2)': "1200", '=ROUND(1.005,2)': "1.01", '=ABS(-3.5)': "3.5",
    '=SUMIF(B2:B4,">5")': "30", '=SUMIF(A2:A4,"P*",B2:B4)': "30", '=SUMIF(A2:A4,"ink",C2:C4)': "12", '=COUNTIF(B2:B4,">=10")': "2", '=COUNTIF(A2:A4,"<>Ink")': "2", '=COUNTIF(A2:A4,"?ens")': "1", '=AVERAGEIF(B2:B4,"<20")': "7", '=AVERAGEIF(B2:B4,">99")': "#DIV/0!",
    '=IFERROR(1/0,"none")': "none", '=IFERROR(B2,"none")': "10", '=VLOOKUP("ink",A2:C4,3,FALSE)': "12", '=VLOOKUP("Glue",A2:C4,2,FALSE)': "#N/A", '=VLOOKUP("Ink",A2:C4,9,FALSE)': "#REF!", '=VLOOKUP(3,B2:C4,2)': "#N/A", '=VLOOKUP(11,B2:C4,2)': "1.5",
    '=XLOOKUP("Paper",A2:A4,B2:B4)': "20", '=XLOOKUP("Glue",A2:A4,B2:B4,"none")': "none", '=XLOOKUP("Glue",A2:A4,B2:B4)': "#N/A", '=XLOOKUP(5,B2:B4,A2:A4,,-1)': "Ink", '=XLOOKUP(5,B2:B4,A2:A4,,1)': "Pens", '=XLOOKUP("Price",A1:E1,A3:E3)': "12",
    '=INDEX(A2:C4,2,3)': "12", '=INDEX(B2:B4,3)': "20", '=INDEX(A1:E1,2)': "Qty", '=INDEX(A2:C4,9,1)': "#REF!", '=MATCH("Paper",A2:A4,0)': "3", '=MATCH("P*",A2:A4,0)': "1", '=MATCH(12,C2:C4,0)': "2", '=MATCH("Glue",A2:A4,0)': "#N/A", '=INDEX(B2:B4,MATCH("Ink",A2:A4,0))': "4",
    '=TEXT(1234.5,"#,##0.00")': "1,234.50", '=TEXT(0.256,"0.0%")': "25.6%", '=TEXT(-5,"0")&TEXT(5,"0.0 kg")': "-55.0 kg", '=TEXT(D2,"dd/mm/yyyy")': "12/12/2026", '=TEXT(D3,"d mmm yyyy")': "5 Jan 2026", '=TEXT(D2,"mmmm yy")': "December 26", '=TEXT(0.75,"hh:mm")': "18:00",
    '=CONCAT(A2:A4)': "PensInkPaper", '=CONCAT(A2," ",B2)': "Pens 10", '=LEFT(A2,2)': "Pe", '=LEFT(A2)': "P", '=RIGHT(A4,3)': "per", '=MID(A4,2,3)': "ape", '=LEN(A4)': "5", '=LEN(B2)': "2", '=LEFT(A2,-1)': "#VALUE!",
    '=DATE(2026,12,12)': "46368", '=DATE(2026,12,12)=D2': "TRUE", '=D2-D3': "341", '=DATE(2026,13,1)-DATE(2026,12,1)': "31", '=TODAY()>DATE(2026,1,1)': "TRUE", '=TODAY()-TODAY()': "0",
    '=sum(b2:b4)': "34", '= SUM ( B2 : B4 ) ': "34", '=SUM(B2;B3)': "14", '=SUM($B$2:$B4)': "34", '=E3+E2': "0.35", '=A2+1': "#VALUE!", '=B2/0': "#DIV/0!", '=NOPE(1)': "#NAME?", '=Qty*2': "#NAME?", '=Z99': "#REF!", '=SUM(A1:Z99)': "#REF!", '=#REF!+1': "#REF!",
    '=1+': "#ERROR!", '=(1': "#ERROR!", '=SUM(': "#ERROR!", '=1 2': "#ERROR!", '="open': "#ERROR!", '=SUM()': "#ERROR!", '=ABS(1,2)': "#ERROR!", '=1e400': "#NUM!", '=9^999': "#NUM!", '=DATE(99999,1,1)': "#NUM!",
    '=Sheet2!A1': "#REF!", "='My sheet'!A1:B2+1": "#REF!", '=A5': "#CYCLE!", '=SUM(A1:A5)': "#CYCLE!" };
  const setBad = Object.keys(set).filter((f) => one(f) !== set[f]).map((f) => f + " → " + one(f) + " (not " + set[f] + ")");
  // nothing of a formula is ever run: what would be a script anywhere else is a name the table does not know, or cannot be read
  let ran = 0; globalThis.zzRan = () => { ran++; return 1; };
  const hostile = ['=zzRan()', '=globalThis.zzRan()', '=constructor.constructor("return zzRan()")()', '=A1.constructor', '=__proto__', '=toString()', '=hasOwnProperty("SUM")', '=SUM(A1:A2).length', '=[1,2]', '={1}', '=`x`', '=1;zzRan()', '=B2=>zzRan()', '=new Date()', '=window["zzRan"]()', '=IF(1,zzRan(),2)', '=TEXT(1,"${zzRan()}")', '=VLOOKUP("__proto__",A1:E4,2,FALSE)', '=INDEX(A1:E4,"constructor")', '=COUNTIF(A2:A4,"(((((a+)+)+)+)+)$")', '=TEXT(1,"<img src=x onerror=zzRan()>")', "=" + "(".repeat(500) + "1" + ")".repeat(500), "=" + "-".repeat(900) + "1", "=" + "SUM(".repeat(200) + "1" + ")".repeat(200), "=" + "1+".repeat(300) + "1", "=A1" + ":A1".repeat(50)];
  const hOut = hostile.map(one); delete globalThis.zzRan;
  const okH = ran === 0 && hOut.every((t) => /^(#NAME\?|#ERROR!|#VALUE!|#N\/A|#REF!|0|1)$/.test(t)) && hOut[0] === "#NAME?" && hOut[2] === "#ERROR!" && hOut[15] === "#NAME?" && hOut[20] === "#VALUE!" && hOut[21] === "#ERROR!" && hOut[24] === "#ERROR!";
  check(!setBad.length && okH,
    "N15c: the common set is worked out by one rule, a formula read as data by fixed rules: arithmetic with a spreadsheet's order, per cent, words joined, comparisons; SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, IF, AND, OR, ROUND (a half goes up), ABS, SUMIF, COUNTIF, AVERAGEIF (> < <> and * ?), IFERROR, VLOOKUP, XLOOKUP, INDEX and MATCH, TEXT, CONCAT, LEFT, RIGHT, MID, LEN, TODAY, DATE; names in any capitals, ; between values, $ on a reference; a cell says what went wrong (#DIV/0!, #NAME?, #REF!, #VALUE!, #N/A, #NUM!, #ERROR!, #CYCLE!); a reference to another sheet is not this table's; nothing of a formula is ever run, however it is written or nested",
    J([setBad.slice(0, 6), ran, hOut]));
  // cycles; a formula on a formula; what is kept; a result written by its format, read by the total, a filter and a rule of colour
  const cy = FV(FQ([["=B1", "=C1", "=A1", "=A1+1", "=IFERROR(A1,0)"], ["=A2", "=C2", "=D2*2", "5", "=D2+C2"]], { head: 0 }));
  const kept = C.table({ rows: [[{ t: "15", fm: " =B2*C2\n", runs: [{ t: "15", b: 1 }], ff: 0 }, { t: "312.4", fm: "=ACCRINT(0.08,B5:D5)", ff: 1 }, { t: "x", fm: "B2", ff: 1 }, { t: "y", fm: "=", calc: 1, err: "#REF!" }, { t: "z", fm: 7 }, { t: "", fm: "=" + "9".repeat(2000) }]] }).rows[0];
  const fq = FQ([["Item", "Qty", "Price", "Amount", "Share"], ["Pens", "10", "1.5", { t: "", fm: "=B2*C2", nf: { k: "cur", d: 2 } }, { t: "", fm: "=D2/D5", nf: { k: "pct", d: 0 } }], ["Ink", "4", "12", { t: "", fm: "=B3*C3", nf: { k: "cur", d: 2 } }, { t: "", fm: "=D3/D5", nf: { k: "pct", d: 0 } }], ["Paper", "20", "3", { t: "", fm: "=B4*C4", nf: { k: "cur", d: 2 } }, { t: "", fm: "=D4/D5", nf: { k: "pct", d: 0 } }],
    ["Total", "", "", { t: "", fm: "=SUM(D2:D4)", nf: { k: "cur", d: 2 } }, { t: "312.4", fm: "=ACCRINT(0.08,B2:D2)", ff: 1 }]], { total: 1, fr: 1, fl: [{ c: 3, k: "gt", a: 20 }], cv: [{ c: 3, k: "top", n: 1 }] });
  const fSay = C.tsay(fq, { sign: "¤" }), fView = C.tview(fq), fLook = C.tlook(fq, C.palette({ brand: "#1F6FEB" }), "#FFFFFF"), before = J(fq), put = C.tput(fq), after = fq.rows.map((r) => r.map((c) => c.t).join("|")).join("/");
  check(J(cy) === J([["#CYCLE!", "#CYCLE!", "#CYCLE!", "#CYCLE!", "0"], ["#CYCLE!", "10", "10", "·", "15"]])
    && J(kept) === J([{ t: "15", fm: "=B2*C2" }, { t: "312.4", fm: "=ACCRINT(0.08,B5:D5)", ff: 1 }, { t: "x" }, { t: "y" }, { t: "z" }, { t: "", fm: "=" + "9".repeat(999) }])
    && J(fSay.map((r) => r.map((c) => c.t + (c.fm ? "ƒ" : "") + (c.ff ? "◆" : "") + (c.total ? "*" : "")))) === J([["Item", "Qty", "Price", "Amount", "Share"], ["Pens", "10", "1.5", "¤15.00ƒ", "12%ƒ"], ["Ink", "4", "12", "¤48.00ƒ", "39%ƒ"], ["Paper", "20", "3", "¤60.00ƒ", "49%ƒ"], ["Total", "34*", "16.5*", "¤123.00ƒ", "312.4◆"]])
    && fView.of.join() === "0,2,3,4" && J(C.tsay(fView, { sign: "¤" })[3].map((c) => c.t)) === J(["Total", "24", "15", "¤123.00", "312.4"]) && fLook.cell[3][3].lit === "top" && !fLook.cell[1][3].lit
    && before === J(Object.assign({}, fq, { rows: JSON.parse(before).rows })) && put === true && after === "Item|Qty|Price|Amount|Share/Pens|10|1.5|15|12.1951219512195%/Ink|4|12|48|39.0243902439024%/Paper|20|3|60|48.780487804878%/Total|||123|312.4" && C.tput(fq) === false && C.tres({ rows: [[{ t: "a" }]] }).rows[0][0].calc === undefined,
    "N15c: cells that point back at themselves say #CYCLE! (and those that read them, but one that answers in an error's place), a formula reads a formula; what is kept is a formula's text beside the words it shows, cleaned (from its = on, one line, a thousand letters at most; no words with a look of their own; `ff` only with a formula); a result is written by its cell's format (a currency, a per cent), read by the total row, by a filter and by a rule of colour; a range counts the rows a filter leaves out; reading changes nothing kept, and `tput` writes the results into the cells' words (a per cent as one)",
    J([cy, kept, fSay.map((r) => r.map((c) => c.t)), fView.of, C.tsay(fView, { sign: "¤" })[3].map((c) => c.t), put, after]));
  // references follow their cells: a row put in, taken out, moved; a column put in, taken out, moved; a sort; a formula filled on
  const FF = (q) => q.rows.map((r) => r.map((c) => c.fm || "").filter(Boolean).join(" ")).filter(Boolean).join(" / ");
  const mkq = () => FQ([["a", "b", "c", "=B1+C1"], ["1", "2", "3", "=SUM(A2:C2)"], ["4", "5", "6", "=A3*$B$3"], ["7", "8", "9", "=SUM(A2:A4)+B2"], ["=SUM(A2:A4)", "=AVERAGE(B2:B4)", "=C2+C3+C4", "=VLOOKUP(7,A2:C4,3,FALSE)"]], { head: 0 });
  const step = (fn, sort) => { const q = mkq(), was = C.formula.snap(q); fn(q); const any = C.formula.follow(q, was, sort); return (any ? "" : "= ") + FF(q) + " → " + FV(q).map((r) => r[3]).join(); };
  const blank = (n) => Array.from({ length: n }, () => ({ t: "" }));
  const moves = [
    step((q) => { q.rows.splice(2, 0, blank(4)); }),                                    // a row put in among the rows of a range
    step((q) => { q.rows.splice(4, 0, blank(4)); }),                                    // a row put in after a range's last row
    step((q) => { q.rows.splice(2, 1); }),                                              // a row taken out: a range shrinks, a cell that is gone is #REF!
    step((q) => { q.rows.splice(1, 3); }),                                              // every row of a range taken out
    step((q) => { const r = q.rows.splice(1, 1)[0]; q.rows.splice(3, 0, r); }),         // a range's first row moved to its end
    step((q) => { q.rows.forEach((r) => r.splice(1, 0, { t: "" })); }),                 // a column put in
    step((q) => { q.rows.forEach((r) => r.splice(1, 1)); }),                            // a column taken out
    step((q) => { q.rows.forEach((r) => { const c = r.splice(3, 1)[0]; r.splice(0, 0, c); }); }),      // a column moved
    step((q) => { const b = q.rows.slice(1, 4); q.rows[1] = b[2]; q.rows[2] = b[0]; q.rows[3] = b[1]; }, true),      // a sort: a formula goes with its row
    step((q) => { q.rows[1][0] = { t: "100" }; q.rows[2][1].t = "50"; })];              // a change that moves nothing: nothing said anew
  const shifts = [C.formula.shift("=B2*C2", 1, 0), C.formula.shift("=SUM($B2:B$4)+C1", 2, 1), C.formula.shift("=A1+B2", -1, 0), C.formula.shift('="A1"&A1&Sheet2!A1', 1, 1), C.formula.shift("=A1:B2", 0, -1), C.formula.shift("=(((", 1, 1)];
  const known = ["=SUM(A1:A2)", "=IF(A1>2,TEXT(A1,\"0\"),\"\")", "=ACCRINT(0.08,B5:D5)", "=Sheet2!A1", "=SUM(A1", "SUM(A1)", "=", 7].map((f) => C.formula.known(f));
  const dq = FQ([[{ t: "2026-12-12", nf: { k: "date", p: "d" } }, "=TODAY()", "=DATE(2026,1,1)+30", "=A1-7", "=A1-TODAY()", "=B1*2", "=IF(1,A1,B1)"]], { head: 0 });
  check(J(moves) === J([
      "=B1+C1 / =SUM(A2:C2) / =A4*$B$4 / =SUM(A2:A5)+B2 / =SUM(A2:A5) =AVERAGE(B2:B5) =C2+C4+C5 =VLOOKUP(7,A2:C5,3,FALSE) → #VALUE!,6,·,20,14,9",
      "= =B1+C1 / =SUM(A2:C2) / =A3*$B$3 / =SUM(A2:A4)+B2 / =SUM(A2:A4) =AVERAGE(B2:B4) =C2+C3+C4 =VLOOKUP(7,A2:C4,3,FALSE) → #VALUE!,6,20,14,·,9",
      "=B1+C1 / =SUM(A2:C2) / =SUM(A2:A3)+B2 / =SUM(A2:A3) =AVERAGE(B2:B3) =C2+#REF!+C3 =VLOOKUP(7,A2:C3,3,FALSE) → #VALUE!,6,10,9",
      "=B1+C1 / =SUM(#REF!) =AVERAGE(#REF!) =#REF!+#REF!+#REF! =VLOOKUP(7,#REF!,3,FALSE) → #VALUE!,#REF!",
      "=B1+C1 / =A2*$B$2 / =SUM(A2:A4)+B4 / =SUM(A4:C4) / =SUM(A2:A4) =AVERAGE(B2:B4) =C4+C2+C3 =VLOOKUP(7,A2:C4,3,FALSE) → #VALUE!,20,14,6,9",
      "=C1+D1 / =SUM(A2:D2) / =A3*$C$3 / =SUM(A2:A4)+C2 / =SUM(A2:A4) =AVERAGE(C2:C4) =D2+D3+D4 =VLOOKUP(7,A2:D4,3,FALSE) → ·,·,·,·,18",
      "=#REF!+B1 / =SUM(A2:B2) / =A3*#REF! / =SUM(A2:A4)+#REF! / =SUM(A2:A4) =B2+B3+B4 =VLOOKUP(7,A2:B4,3,FALSE) → ,,,,",
      "=C1+D1 / =SUM(B2:D2) / =B3*$C$3 / =SUM(B2:B4)+C2 / =VLOOKUP(7,B2:D4,3,FALSE) =SUM(B2:B4) =AVERAGE(C2:C4) =D2+D3+D4 → ·,·,·,·,18",
      "=B1+C1 / =SUM(A2:A4)+B2 / =SUM(A3:C3) / =A4*$B$3 / =SUM(A2:A4) =AVERAGE(B2:B4) =C2+C3+C4 =VLOOKUP(7,A2:C4,3,FALSE) → #VALUE!,20,6,8,9",
      "= =B1+C1 / =SUM(A2:C2) / =A3*$B$3 / =SUM(A2:A4)+B2 / =SUM(A2:A4) =AVERAGE(B2:B4) =C2+C3+C4 =VLOOKUP(7,A2:C4,3,FALSE) → #VALUE!,105,200,113,9"])
    && J(shifts) === J(["=B3*C3", "=SUM($B4:C$4)+D3", "=#REF!+B1", '="A1"&B2&Sheet2!B2', "=#REF!", "=((("]) && J(known) === J([true, true, false, false, false, false, false, false])
    && J([0, 1, 2, 3, 4, 5, 6].map((c) => C.formula.dated(dq, 0, c))) === J([false, true, true, true, false, false, true]) && C.formula.addr(3, 2) === "C4" && C.formula.addr(0, 27) === "AB1" && J(C.formula.at("$c$4")) === "[3,2]" && C.formula.at("4C") === null
    && C.formula.names.join() === "SUM,AVERAGE,MIN,MAX,COUNT,COUNTA,IF,AND,OR,ROUND,ABS,SUMIF,COUNTIF,AVERAGEIF,IFERROR,VLOOKUP,XLOOKUP,INDEX,MATCH,TEXT,CONCAT,LEFT,RIGHT,MID,LEN,TODAY,DATE",
    "N15c: a reference follows its cell, as a spreadsheet's does: a row or a column put in is taken into the ranges it lies in and everything after it points one further; one taken out shrinks a range and leaves #REF! where a cell is gone; one moved takes its references along; after a sort a formula goes with its own row and every other reference (one held by a $ too) stays as written; rows that change places inside a range leave it whole; a change that moves nothing says nothing anew; a formula filled on moves its references with it, but those held by a $; one of another sheet, with a name outside the set or that cannot be read is not one the app works out; a formula that answers a day says so; the set is the owner's list",
    J([moves, shifts, known]));
  }
  const SR = (src, n, o) => C.series(Object.assign({ src, n }, o || {}));
  check(SR(["2026-01-30"], 4).join() === "2026-01-31,2026-02-01,2026-02-02,2026-02-03" && SR(["31 Dec 2026"], 2).join() === "1 Jan 2027,2 Jan 2027" && SR(["15/01/2026", "15/02/2026"], 2).join() === "15/03/2026,15/04/2026" && SR(["2026-03-01"], 2, { back: true }).join() === "2026-02-28,2026-02-27" && SR(["2026-01-30"], 2, { copy: true }).join() === "2026-01-30,2026-01-30",
    "a day is carried on as a day, on a slide's table as in a sheet (step XH1)", J([SR(["2026-01-30"], 4), SR(["31 Dec 2026"], 2)]));
  check(J([SR(["7"], 3), SR(["1", "2"], 3), SR(["10", "20", "30"], 2), SR(["5", "3"], 3), SR(["1", "2", "4"], 2), SR(["1.5", "2"], 2), SR(["1.50", "2.00"], 2), SR(["€10", "€20"], 2), SR(["10%", "20%"], 2), SR(["1,000", "2,000"], 2), SR(["1", "2"], 3, { copy: true }), SR(["3", "4"], 4, { back: true })])
    === J([["7", "7", "7"], ["3", "4", "5"], ["40", "50"], ["1", "-1", "-3"], ["5.33", "6.83"], ["2.5", "3"], ["2.50", "3.00"], ["€30", "€40"], ["30%", "40%"], ["3,000", "4,000"], ["1", "2", "1"], ["2", "1", "0", "-1"]]),
    "S13c: a fill's words: one figure is copied; two or more are carried on by their step (1, 2 gives 3, 4, 5; a step down goes below zero; no even step: the straight line through them), written as the first is (a currency's sign, a per cent, thousands apart, the decimals each needs); Ctrl repeats them in their order; filled the other way a series is counted back", J([SR(["1", "2", "4"], 2), SR(["1.5", "2"], 2)]));
  check(J([SR(["Jan"], 3), SR(["January", "March"], 2), SR(["Mon"], 2), SR(["friday"], 3), SR(["Dec"], 2), SR(["JAN"], 2), SR(["Nov"], 3, { back: true }), SR(["janvier"], 2), SR(["lunes"], 2), SR(["Q4"], 2), SR(["Week 1"], 2), SR(["Item 08", "Item 09"], 2), SR(["x9"], 2), SR(["Step 2", "Step 4"], 2), SR(["apple"], 2), SR(["a", "b"], 3), SR(["1", "x"], 3), SR(["Jan", "Tue"], 2), SR([""], 2), SR([], 2), SR(["1", "2"], 0), SR(null, 3)])
    === J([["Feb", "Mar", "Apr"], ["May", "July"], ["Tue", "Wed"], ["saturday", "sunday", "monday"], ["Jan", "Feb"], ["FEB", "MAR"], ["Oct", "Sep", "Aug"], ["février", "mars"], ["martes", "miércoles"], ["Q1", "Q2"], ["Week 2", "Week 3"], ["Item 10", "Item 11"], ["x10", "x11"], ["Step 6", "Step 8"], ["apple", "apple"], ["a", "b", "a"], ["1", "x", "1"], ["Jan", "Tue"], ["", ""], [], [], []])
    && SR(["1", "2"], 5000).length === 1000 && C.series().length === 0,
    "S13c: a fill's words: months and weekdays by name (whole or short, in English, French and Spanish, round again after the last, in the capitals of the first, by the step between two), quarters, and a text that ends in a number counted on (noughts in front kept); one such name or text alone is counted on, any other word alone is copied, and what follows no rule is repeated in its order; nothing asked for gives nothing", J([SR(["January", "March"], 2), SR(["Item 08", "Item 09"], 2)]));
  // per cent the spreadsheet way, and tables made before read once (step TE1d): every table of tests/percent-before.json on a slide shows
  // what it showed, read once and read twice; one that says `pc` is read as it stands
  {
    const { BEFORE, differs, shown, cellsOf } = await import("./percent-before.mjs"), SL = (q) => C.clean({ v: 1, slides: { s1a2b3: { objs: [Object.assign({ id: "o1111aaa", k: "table", x: 1, y: 1, w: 6, h: 2 }, q)] } } }, "slide").slides.s1a2b3.objs[0];
    const off = [], again = [], lost = []; BEFORE.forEach((x) => { const one = SL(x.q), two = SL(JSON.parse(J(one))); off.push(...differs(C, x, one).concat(differs(C, x, two)).map((d) => x.name + " | " + d)); if (J(one) !== J(two) || one.pc !== 1) again.push(x.name); if (differs(C, x, Object.assign({}, x.q, { pc: 1 })).length) lost.push(x.name); });
    check(BEFORE.length >= 69 && !off.length, "TE1d: each of the " + BEFORE.length + " tables kept before says every word it said, colours the same cells, shows the same rows, gives a chart the same figures and a file the same cells", off.slice(0, 3).join("; "));
    // a file's form names as many decimals as the app shows the figure with (F334, the third review): every figure of those tables, totals too, and one of each form without decimals of its own
    const decs = (t) => ((/\.(\d+)\D*$/.exec(t) || [])[1] || "").length, coded = (c) => ((/\.(0+)/.exec(c) || [])[1] || "").length, wrong = []; let held = 0;
    const FORMS = ["num", "cur", "pct", "acc", "short", "own"].map((k) => ({ name: "one of each form: " + k, q: { pc: 1, head: 1, total: 1, rows: [[{ t: "A" }]].concat(["0.25", "0.125", "-0.03", "1", "12.5%", "1,234.5678", "64"].map((t) => [{ t, nf: { k } }]), [[{ t: "" }]]) } }));
    const H = ["a per cent typed under another format", "a number format's own per cent in a sum formula"];      // read as before step TE1d they show 25 for 25% under Number, where their file holds the quarter: their words and their file differ by more than decimals
    BEFORE.filter((x) => !H.includes(x.name)).concat(FORMS).forEach((x) => { const s = shown(C, x.q); if (!s.file) return; cellsOf(s.file).forEach((c) => { const m = /^([A-Z])(\d+)$/.exec(c[0]), said = m ? s.say[+m[2] - 1][m[1].charCodeAt(0) - 65].split("|")[0] : "", v = /<v>/.test(c[3]); if (!v && !/<f>/.test(c[3])) return; if (!c[2] || !/\d/.test(said) || /[KMn]$/.test(said) || / t="/.test(c[3])) return; held++; if (coded(c[2]) !== Math.min(6, decs(said))) wrong.push([x.name, c[0], c[2], said]); }); });
    check(held > 250 && !wrong.length, "F334: a table's file writes each figure with as many decimals as the app shows it with, under every form, a total too", J([held, wrong.length, wrong.slice(0, 6)]));
    check(!again.length, "TE1d: a table read is marked, and a second reading changes nothing", again.join(", "));
    check(lost.length >= 40, "TE1d: without that one reading " + lost.length + " of them would say something else (the check sees the meaning change)", lost.length);
    const Q = (rows, o) => C.table(Object.assign({ pc: 1, rows: rows.map((r) => r.map((c) => (typeof c === "string" ? { t: c } : c))) }, o)), P = { k: "pct" }, SY = (q) => C.tsay(q).map((r) => r.map((c) => c.t));
    const nq = Q([["a", "b"], ["x", { t: "0.25", nf: P }], ["y", { t: "30%", nf: P }], ["z", { t: "0.125", nf: P }], ["w", "5%"], ["", ""]], { head: 1, total: 1, fr: 1, cv: [{ c: 1, k: "hi", op: "gt", a: 0.2 }] });
    check(J(SY(nq)) === J([["a", "b"], ["x", "25%"], ["y", "30%"], ["z", "12.5%"], ["w", "5%"], ["", "72.5%"]]) && J(C.tlook(nq, PAL).cell.map((r) => r[1].lit || "")) === J(["", "hi", "hi", "", "", ""]) && J(C.tshow(nq, [{ c: 1, k: "lt", a: 0.2 }]).rows) === J([true, false, false, true, true, true]) && J(C.tshow(nq, [{ c: 1, k: "top", n: 1 }]).rows) === J([true, false, true, false, false, true])
      && J(C.order({ keys: ["30%", "0.25", "5%", "0.125"] })) === "[2,3,1,0]" && J(C.tfigs(nq).series[0].v) === J([25, 30, 12.5, 5]) && J(SY(Q([[{ t: "0.25", nf: P }, { t: "50%", nf: P }, { t: "", fm: "=A1*B1", nf: P }, { t: "", fm: "=A1+B1" }]]))) === J([["25%", "50%", "12.5%", "0.75"]]),
      "TE1d: 0.25 under a per cent format shows 25%, 25% typed is that figure, and a total, a rule of colour, a filter, a sort, a chart's figures and a formula take the one figure", J([SY(nq), C.tfigs(nq)]));
    const R = PORTAL.cells.rules, TY = (t, nf) => R.tper(t, nf || P);
    check(J(["25", "0.25", "1", "0", "-40", "1,234.5", "12,5", "25%", "(25)", "$5", "word", "=A1", ""].map((t) => TY(t))) === J(["25%", "0.25", "1%", "0", "-40%", "1,234.5%", "12,5%", "25%", "(25%)", "$5", "word", "=A1", ""]) && TY("0.5", { k: "pct", h: 1 }) === "0.5%" && TY("25", { k: "num" }) === "25" && R.tper("25", undefined) === "25",
      "TE1d: typed into a cell written as a per cent, 25 is 25% and 0.25 is 25%; a sign typed, words, a formula and any other cell stay as typed", J(["25", "0.25", "(25)"].map((t) => TY(t))));
    const run = { t: "(25)", runs: [{ t: "(2", b: 1 }, { t: "5)" }] }; R.tperIn(run, P); check(J(run) === J({ t: "(25%)", runs: [{ t: "(2", b: 1 }, { t: "5%)" }] }), "TE1d: the sign goes into the words beside the last digit, each run of words keeping its look", J(run));
    // a data set linked to a table made before: its plain figures come in again as so many per cent
    const ln = C.tlink(C.table(BEFORE.filter((x) => x.name === "a linked table")[0].q), [["Item", "Share"], ["New", "40"], ["Other", "0.5"]]); check(J(SY(ln).map((r) => r[1]).slice(1, 3)) === J(["40%", "0.5%"]), "TE1d: a table linked before takes its data set's plain figures as it did (40 shows 40%, 0.5 shows 0.5%)", J(SY(ln)));
  }
  check(J([C.order({ keys: ["b", "10", "", "a", "2", "€1,000"] }), C.order({ keys: ["b", "10", "", "a", "2", "€1,000"], down: true }), C.order({ keys: ["x", "x", "x"] }), C.order({ keys: ["item 10", "item 9", "Item 2"] }), C.order({ keys: ["(5)", "-10", "300%", " 1 "] }), C.order({ keys: [] }), C.order({}), C.order()])
    === J([[4, 1, 5, 3, 0, 2], [0, 3, 5, 1, 4, 2], [0, 1, 2], [2, 1, 0], [1, 0, 3, 2], [], [], []]),
    "S13c: a sort's order: figures first, the smallest first (read as they were typed), then words from A to Z, a number inside words by its size, nothing last; the other way words from Z to A, then figures, the largest first, nothing still last; what is equal keeps its order", J(C.order({ keys: ["b", "10", "", "a", "2", "€1,000"] })));
  if (SIGNS0 === undefined) delete globalThis.PORTAL.SIGNS; else globalThis.PORTAL.SIGNS = SIGNS0; if (SIGN0 === undefined) delete globalThis.PORTAL.sign; else globalThis.PORTAL.sign = SIGN0;
  check(S({ v: 1, slides: { "page-overview": { objs: [{ k: "table", x: 1, y: 1, w: 3, h: 1, rows: [[{ t: "beside the page" }]] }] } } }).slides["page-overview"].objs[0].k === "table"
    && T({ v: 2, cover: { objs: [{ k: "table", x: 1, y: 1, w: 3, h: 1, rows: [[{ t: "a" }]] }] }, closing: { objs: [{ k: "table", x: 1, y: 1, w: 3, h: 1, rows: [[{ t: "a" }]] }] } }).cover.objs.length === 0,
    "a table stands on a slide of one's own and beside a page's own content; never on a theme's cover, main or closing page");

  // what a slide of one's own may hold, and what it may not
  const sl = S({ slides: JSON.parse('{"__proto__": {"objs": []}, "abc": {"objs": []}, "toolongname123": {"objs": []}, "s1": "x", "s2s2": {"objs": [{"k": "text", "x": 1, "y": 1, "w": 1, "h": 1, "to": "javascript:alert(1)", "paras": [{"t": "Go", "r": "go"}]}, {"k": "pic", "x": 1, "y": 1, "w": 1, "h": 1, "src": "data:text/html;base64,AA=="}, {"k": "pic", "x": 1, "y": 1, "w": 1, "h": 1, "p": 1}, {"k": "box", "x": 1, "y": 1, "w": 1, "h": 1}, {"k": "title", "x": 1, "y": 1, "w": 1, "h": 1}, {"k": "chart", "x": 1, "y": 1, "w": 3, "h": 2, "from": "chargeback"}, {"k": "chart", "x": 1, "y": 1, "w": 3, "h": 2, "from": "chargeback", "kpi": {"form": "pie", "__proto__": {"x": 1}, "constructor": 1, "deep": [[[[[[[[1]]]]]]]]}}], "own": {"title": {"k": "title", "x": 0.5, "y": 1, "w": 9, "h": 0.4, "id": "o9999zzz", "hide": 1, "f": {"pt": 300}}, "subtitle": {"k": "title", "x": 1, "y": 1, "w": 1, "h": 1}, "o3333aad": {"k": "shape", "p": "rect", "x": 1, "y": "1", "w": 2, "h": 1}, "num": {"hide": 0}, "o3333aaa": {"hide": 1}, "o3333aab": {"k": "num", "x": 1, "y": 1, "w": 1, "h": 1}, "o3333aac": {"k": "shape", "p": "rect", "x": 1, "y": 1, "w": 2, "h": 1, "onclick": "x()"}, "logo": {"hide": 1}, "nonsense": {"hide": 1}, "main": {"hide": 1}}, "bg": "none"}}') });
  const s2 = sl.slides.s2s2;
  check(J(Object.keys(sl.slides)) === '["s2s2"]' && s2.objs.length === 2 && s2.objs[0].k === "text" && !("to" in s2.objs[0]) && !("r" in s2.objs[0].paras[0]) && s2.objs[1].k === "chart" && J(s2.objs[1].kpi) === '{"form":"pie","deep":[[[[[]]]]]}',
    "a slide's id is a slide's; an address that runs code leads nowhere; data that is no picture, a theme's own objects and a chart with no figures are left out; a chart's description keeps plain values only", J(sl));
  check(J(Object.keys(s2.own)) === '["title","o3333aaa","o3333aac"]' && s2.own.title.k === "title" && s2.own.title.f.pt === 96 && !("id" in s2.own.title) && s2.own.title.hide === 1
    && J(s2.own.o3333aaa) === '{"hide":1}' && s2.own.o3333aac.k === "shape" && !("onclick" in s2.own.o3333aac) && !("bg" in s2),
    "what a slide changes of its theme's parts is kept by the part's id: hidden, or the part whole as a thing of a main page (never its id, never the place for content, never a part of another kind under a fixed name, never a name that is no part's, never one with no place; a part whole that this slide hides stays hidden, round step R16); its own ground is a colour", J(s2));
  check(C.clean("x", "theme") === null && C.clean([], "slide") === null && C.clean(null, "theme") === null, "a document that is no document gives nothing (the reader then takes the default)");
  // a page of the portal laid out as a slide (plan step S11b) left the code with step CL8: the kind `page`, its live block, is no kind any
  // more. A layout a browser kept under "page-<route>" is still read calmly: the block is left out, what a person put beside it stays
  const PL = S({ slides: { "page-overview": { theme: "t1234567", bg: "#fafafa", own: { num: { hide: 1 } }, objs: [
    { id: "o5555aaa", k: "page", x: 0.5, y: 1.28, w: 9, h: 3.77, pg: "finance", rot: 30, f: { fill: "brand" }, to: "home", paras: [{ t: "no" }], hide: 1 },
    { id: "o5555aab", k: "page", x: 1, y: 1, w: 2, h: 2, pg: "overview" },
    { id: "o5555aac", k: "text", x: 6, y: 1.3, w: 3, h: 0.5, paras: [{ t: "Beside the page" }] }] },
    "page-vision": { theme: "none", objs: [{ k: "page", x: "1", y: 1, w: 2, h: 2 }, { k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1 }] },
    "page-": { objs: [] }, "page-a b": { objs: [] },
    s3s3s3: { theme: "t1234567", objs: [{ id: "o5555aad", k: "page", x: 0.5, y: 1.28, w: 9, h: 3.77, pg: "overview" }, { id: "o5555aae", k: "text", x: 1, y: 1, w: 1, h: 1, paras: [] }] } } });
  const po = PL.slides["page-overview"], pv = PL.slides["page-vision"];
  check(J(Object.keys(PL.slides)) === '["page-overview","page-vision","s3s3s3"]' && po.objs.length === 1 && po.objs[0].k === "text" && po.objs[0].id === "o5555aac"
    && po.theme === "t1234567" && po.bg === "#FAFAFA" && J(po.own) === '{"num":{"hide":1}}',
    "CL8: a layout kept under a page's name before the pages left is read calmly: its live block (the kind `page`) is left out, what was put beside it stays, with its theme, its ground and what it changes of its theme's parts", J(po));
  check(pv.objs.length === 1 && pv.objs[0].k === "shape" && !("theme" in pv), "the same where the block's place could not be read; a theme that is none is no theme of a page", J(pv));
  check(J(PL.slides.s3s3s3.objs.map((o) => o.k)) === '["text"]' && !("theme" in PL.slides.s3s3s3), "a slide of one's own holds no live block of a page, and keeps no theme in its canvas (its line in the list of slides does)", J(PL.slides.s3s3s3));
  check(C.obj({ k: "page", x: 1, y: 1, w: 3, h: 2, pg: "x" }, "main") === null && C.obj({ k: "page", x: 1, y: 1, w: 3, h: 2 }, "slide") === null && C.obj({ k: "page", x: 1, y: 1, w: 3, h: 2 }, "slide", "overview") === null && !C.KINDS.page && !C.KINDS.live
    && T({ v: 2, main: { objs: [{ k: "page", x: 1, y: 1, w: 3, h: 2, pg: "overview" }] } }).main.objs.length === 0 && same(S(PL), PL),
    "CL8: the kinds `page` and `live` are no kinds: no canvas takes one, of a theme, a slide or a kept layout; a layout cleaned again is unchanged");
  const PR = C.resolve(null, { title: "Overview", lead: "", objs: po.objs, own: po.own });
  check(!PR.objs.some((o) => o.k === "page") && PR.objs.some((o) => o.id === "o5555aac") && !PR.objs.some((o) => o.k === "num") && PR.objs.filter((o) => o.of === "theme").every((o) => o.k !== "page") && C.framed(po.own) === false && C.framed({ title: { k: "title", x: 1, y: 1, w: 5, h: 0.4 } }) === true,
    "a kept layout is resolved as a slide's: its theme's parts (one it hid left out), then its own things; a layout that hides a part brings its own frame, one that only moves its title keeps the presentation's");

  const a = C.obj({ k: "text", x: 1, y: 1, w: 1, h: 1, id: "bad" }, "slide"), b = C.obj({ k: "text", x: 1, y: 1, w: 1, h: 1, id: "o1234567" }, "slide");
  check(/^o[a-z0-9]{7}$/.test(a.id) && b.id === "o1234567" && C.obj({ k: "chart", x: 1, y: 1, w: 3, h: 2, from: "x", std: "y" }, "main") === null && C.obj({ k: "main", x: 1, y: 1, w: 3, h: 2 }, "main").id === "main",
    "one object alone keeps its id, or gets a new one; a fixed area is named after its kind; a kind is kept only where it may stand");

  // the shared galleries and the shapes' geometry, now the canvas's
  check(!C.ICONS && !C.ICON_NAMES && C.SHAPES.length === 27 && C.PRESETS.length === 298 && C.SHAPES.slice(0, 6).reduce((n, f) => n + f[1].length, 0) === 31 && C.HEADS.length === 6 && C.IC.b && C.NUMS.pt,
    "the galleries of shapes, the arrowheads, the limits and the buttons' drawings stand here (172 shapes in fourteen families since plan step SH1, today's 31 in their six families first and unchanged: a curved connector joined the lines in step S6c); the icons are the one picker's, not the canvas's (step S11c)");
  // the icons of the one picker (templates/icons.js, step S11c): an icon kept before (its old name, no weight) is its Lucide twin at 1.8;
  // a name of the package is kept with its weight, how it moves and when it plays; what is no name is left out
  {
    const I = globalThis.PORTAL.icons, D0 = iconData(); I.take(D0);
    const one = (o) => C.obj(Object.assign({ k: "icon", x: 1, y: 1, w: 1, h: 1 }, o), "slide"), known = (n) => D0.icons.some((i) => i[0] === n);
    const g1 = one({ ic: "gear" }), g2 = one({ ic: "cross" }), g3 = one({ ic: "cross", iw: 2 }), g4 = one({ ic: "bell", iw: 9, motion: "animated", play: "hover" }), g5 = one({ ic: "bell", iw: 0.1, motion: "static", play: "hover" });
    const g6 = one({ ic: "constructor" }), g7 = one({ ic: "Bell" }), g8 = one({ ic: "a--b" }), g9 = one({ ic: "x".repeat(49) }), g10 = one({ ic: "bell", play: "hover" });
    check(Object.keys(I.OLD).length === 37 && Object.keys(I.OLD).every((k) => known(I.OLD[k])) && J(g1) === J(Object.assign({ id: g1.id, k: "icon", x: 1, y: 1, w: 1, h: 1 }, { ic: "settings", iw: 1.8 })) && g2.ic === "x" && g2.iw === 1.8,
      "the 37 names of the former gallery each have a Lucide twin in the package; an icon kept before (gear, cross with no weight) is read as its twin at the weight it was drawn with", J([g1, g2]));
    check(g3.ic === "cross" && g3.iw === 2 && g4.iw === 3 && g4.motion === "animated" && g4.play === "hover" && g5.iw === 0.5 && !g5.motion && !g5.play && !g10.play && g6.ic === "constructor" && !g6.iw && g7 === null && g8 === null && g9 === null,
      "a name of the package is kept with its weight (0.5 to 3), Animated and On hover (Static and Always are kept by saying nothing); a name with capitals, two dashes or 49 letters is no icon", J([g3, g4, g5, g6, g7, g8, g9, g10]));
    const ps = I.paths("calendar"), pb = I.paths("bell"), pr = I.paths("rectangle-horizontal"), pc = I.paths("circle");
    check(ps.length === 4 && ps.every((d) => /^M/.test(d)) && pb.length === 2 && pr.length === 1 && /A/.test(pr[0]) && pc.length === 1 && /^M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12Z$/.test(pc[0]) && I.paths("nope").length === 0,
      "an icon's shapes are path data for a presentation program: a box with round corners and a circle written as arcs, a line and a path as they are", J([ps, pr, pc]));
    const sv = I.svg({ name: "bell", motion: "animated", play: "hover", weight: 2.5, color: "#AA3300" }), st = I.svg({ name: "bell", motion: "animated" }, { still: true });
    check(/stroke-width="2.5"/.test(sv) && /stroke="#aa3300"/.test(sv) && /\.mi-bell-hover:hover \.e2\{/.test(sv) && /prefers-reduced-motion:reduce/.test(sv) && !/<style>/.test(st) && /stroke="currentColor"/.test(st) && I.svg({ name: "nope" }) === "",
      "an icon is drawn by the package's own rule: its weight and colour on the drawing, its animation scoped to it (on hover: the pointer over it), stopping with reduced motion; standing still has no animation", sv.slice(0, 300));
    const zz = (await import("zlib")).gzipSync(Buffer.from(JSON.stringify(D0)), { level: 9 }), un = new TextDecoder().decode(I.gunzip(new Uint8Array(zz)));
    check(un === JSON.stringify(D0), "the page's own reader of gzip (for a browser without DecompressionStream) reads the icons' data whole");
    const used = I.used('{"canvas":{"objs":[{"k":"icon","ic":"bell"},{"k":"icon","ic":"gear"}]},"hero":{"icon":{"ic":"zap"}}}'), car = JSON.parse(I.carry('{"ic":"bell"}'));
    check(J(used) === J(["bell", "chart-column", "settings", "zap"]) && car.icons.map((i) => i[0]).join() === "bell,chart-column" && car.v === D0.v,
      "a downloaded file carries only the icons its blocks name (an old name as its twin), with the canvas's own drawing of a chart that waits", J([used, car.icons.length]));
  }
  check(J(C.geom("ellipse", 10, 10)) === '[["M0 5 A5 5 0 1 1 10 5 A5 5 0 1 1 0 5 Z",true,true]]' && C.geom("arrow", 10, 0, { a2: "tri", lw: 1 }).length === 2 && J(C.preset("triangle", 10, 10, {})) === '[["M0 10 L5 0 L10 10 Z",true,true]]' && C.preset("nope", 1, 1, {}) === null,
    "a shape's outline is drawn here: the presentation format's own forms (preset), a line with its arrowheads (geom)");
  check(C.fixed(2.675, 2) === "2.67" && C.fixed(0.125, 2) === "0.12" && C.n(1.0005) === "1" && C.n(-0.0001) === "0", "numbers are written as Python writes them");

  // ---- the house's own slides (themes/house.json "slides", PORTAL.theme.slides) and the rules that read a theme (plan step S2)
  const HJ = house(), HS = HJ.slides, HO = C.house();
  { const RG = { id: "ocvring1", k: "shape", p: "ellipse", x: 6.01, y: -1.51, w: 6.61, h: 6.61, f: { fill: "none", ln: "brand", lw: 1, op: 55 } }, RD = { v: 2, cover: { objs: [RG, Object.assign({}, RG, { id: "ocvring2", x: 7.14, y: -0.38, w: 4.34, h: 4.34, f: { fill: "none", ln: "brand", lw: 1, op: 30 } }), Object.assign({}, RG, { x: 5 })], alt: { objs: [RG] } }, closing: { objs: [Object.assign({}, RG, { id: "oclring1", x: -2.01, y: 2.32, w: 5.31, h: 5.31 })] }, main: { objs: [RG] } };
    const r = C.clean(RD, "theme");
    check(r.cover.objs.map((q) => q.x).join() === "5" && r.cover.alt.objs.length === 0 && r.closing.objs.length === 0 && r.main.objs.length === 1 && !(HS.cover.objs.concat(HS.closing.objs)).some((q) => q.p === "ellipse"),
      "step N12: the house's cover and closing hold no oval; the ovals it drew are taken off a theme's cover, closing and the page kept aside where they stand exactly as drawn; one moved stays, and so does one on a main page", J(r).slice(0, 300)); }
  check(same(HO, Object.assign({ v: 2 }, HS)) && same(C.clean(HO, "theme"), HO), "the house's slides pass the page's own rule untouched: nothing in themes/house.json is dropped or changed by it", J(HO).slice(0, 300));
  check(!/#[0-9A-Fa-f]{3,8}\b|rgba?\(/.test(J(HS)) && ["cover", "main", "closing"].every((w) => HO[w].objs.every((o) => !o.t && !(o.paras || []).some((p) => p.t))),
    "the house's slides name no colour (only the theme's tokens) and hold no words (a slide's words are its own, or the deck's)");
  check(same(C.std(), HO) && HO.cover.ground.c === "deep" && HO.closing.ground.c === "deep" && HO.main.ground.c === "white" && ["cover", "main", "closing"].every((w) => HO[w].objs.some((o) => o.k === "logo" && o.lg === -1)),
    "Standard is the house's three canvases: a deep cover and closing, a white Main, each with a box for the company's logo");
  const hx = (c) => C.hex(c), LF = HJ.faces.light, COL = { brand: "#2A9D8F", strong: "#1D7A6F", ink: "#18665C", deep: "#0B2E2A" }, M = Object.fromEntries(HO.main.objs.map((o) => [o.k, o]));
  const F0 = { w: 10, h: 5.625, footer: "", titleColor: "", font: "", ground: "#FFFFFF",
    title: { x: M.title.x, y: M.title.y, w: M.title.w, h: M.title.h, pt: HS.look.sizes.title, b: 0, al: "left", c: COL.strong, ph: 'type="title"' },
    subtitle: { x: M.subtitle.x, y: M.subtitle.y, w: M.subtitle.w, h: M.subtitle.h, pt: HS.look.sizes.subtitle, b: 0, al: "left", c: hx(LF.text3), ph: "" },
    main: { x: M.main.x, y: M.main.y, w: M.main.w, h: M.main.h },
    plan: { objs: HO.main.objs.filter((o) => o.k === "logo"), num: { x: M.num.x, y: M.num.y, w: M.num.w, h: M.num.h, pt: HS.look.sizes.small, c: hx(LF.text3), reads: "n" } }, colours: COL };      // whose colours a page shown in the frame wears (round step R1)
  const F1 = C.frameOf(null, { colours: COL });
  check(J(F1) === J(F0), "frameOf(house) is the frame a page wears as a slide today (present.js's F): the house Main's title, subtitle and content places, its sizes and colours written out, its logo box and page number under plan", J(F1));
  check(Math.abs(F1.title.y - 0.4438) < 0.01 && Math.abs(F1.title.h - 0.3652) < 0.01 && Math.abs(F1.subtitle.y - 0.9237) < 0.01 && Math.abs(F1.main.y - 1.2762) < 0.01 && Math.abs(F1.main.h - 3.7704) < 0.01 && F1.title.x === 0.5 && F1.main.w === 9,
    "the house Main's places are the slide's places today, within a hundredth of an inch (title, subtitle, content)");
  const T2 = C.clean({ v: 2, look: { size: "4:3", sizes: { title: 30 }, tiles: { r: 4, shadow: 0 }, band: 1 }, main: { objs: [
    { id: "title", k: "title", x: 0.6, y: 0.5, w: 8.8, h: 0.5, f: { fw: 600, al: "center", c: "#112233", u: 1, fill: "ink" } }, { id: "subtitle", k: "subtitle", x: 0.6, y: 1.05, w: 8.8, h: 0.3, hide: 1 },
    { id: "main", k: "main", x: 0.6, y: 1.6, w: 8.8, h: 5 }, { id: "num", k: "num", x: 0.5, y: 7, w: 0.5, h: 0.2, hide: 1 },
    { id: "o0000001", k: "box", x: 5, y: 2, w: 4, h: 3, f: { fill: "panel", ln: "brand" } }, { id: "o0000002", k: "shape", p: "rect", x: 0, y: 7.2, w: 10, h: 0.3, f: { fill: "brand" } },
    { id: "o0000003", k: "logo", x: 8.5, y: 7, w: 1, h: 0.3, lg: 0, hide: 1 }], ground: { c: "deep", pic: { fit: "tile", a: 40 } } } }, "theme");
  const F2 = C.frameOf(T2, { colours: COL, files: { gpic: "data:image/png;base64,AA==" } });
  check(F2.h === 7.5 && F2.title.pt === 30 && F2.title.b === 1 && F2.title.al === "center" && F2.title.c === "#112233" && F2.subtitle.off === 1 && F2.ground === COL.deep && J(F2.plan.fmt) === J({ title: { fw: 600, u: 1, fill: COL.ink } })
    && J(F2.plan.boxes) === J([{ x: 5, y: 2, w: 4, h: 3, f: { fill: hx(LF.panel), ln: COL.brand } }]) && J(F2.plan.objs.map((o) => o.id)) === '["o0000002"]' && J(F2.plan.num) === '{"off":1}' && J(F2.plan.tiles) === '{"r":4,"shadow":0}'
    && J(F2.plan.band) === J({ x: 0, y: 0, w: 10, h: 1.3, c: COL.deep }) && J(F2.plan.pic) === '{"fit":"tile","a":40,"src":"data:image/png;base64,AA=="}' && J(F2.plan.size) === "[10,7.5]",
    "frameOf a theme of its own: a 4:3 slide, its own title size, weight, alignment and colour, a subtitle and a page number switched off, a place for content with its look, its decoration (hidden objects left out), its tiles, a band down to halfway to the content, its ground and the ground's picture", J(F2));
  // a ground's gradient (observation 471), in its picture's place: two to eight stops by the fill's own rule, linear at its angle or
  // radial; the ground's colour is its first; a slide's own the same; the frame says its colours; one that is none leaves the picture
  {
    const GT = C.clean({ v: 2, main: { objs: [], ground: { c: "white", pic: { fit: "tile", a: 40, p: 1, g: { k: "lin", a: 45, s: [{ p: 100, c: "brand", a: 30 }, { p: 0, c: "#0a141c" }, { p: 50, c: "nope" }, "x"] } } } },
      cover: { objs: [], ground: { c: "deep", pic: { g: { k: "rad", a: 45, s: [{ p: 0, c: "deep" }, { p: 100, c: "white" }] } } } }, closing: { objs: [], ground: { c: "deep", pic: { fit: "fit", a: 10, g: { s: [{ p: 0, c: "deep" }] } } } } }, "theme");
    const GS = C.clean({ v: 1, slides: { s0000001: { objs: [], bg: "white", pic: { g: { a: 90, s: [{ p: 0, c: "#112233" }, { p: 100, c: "brand" }] } } } } }, "slide").slides.s0000001;
    const GR = C.resolve(GT, { title: "", lead: "", objs: [], bg: GS.bg, pic: GS.pic }), GF = C.frameOf(GT, { colours: COL });
    check(J(GT.main.ground) === '{"c":"#0A141C","pic":{"g":{"s":[{"p":0,"c":"#0A141C"},{"p":100,"c":"brand","a":30}],"a":45}}}' && J(GT.cover.ground) === '{"c":"deep","pic":{"g":{"s":[{"p":0,"c":"deep"},{"p":100,"c":"white"}],"k":"rad"}}}' && J(GT.closing.ground) === '{"c":"deep","pic":{"fit":"fit","a":10}}'
      && J(GS) === '{"objs":[],"bg":"#112233","pic":{"g":{"s":[{"p":0,"c":"#112233"},{"p":100,"c":"brand"}]}}}' && J(GR.ground) === '{"c":"#112233","pic":{"g":{"s":[{"p":0,"c":"#112233"},{"p":100,"c":"brand"}]}}}' && C.framed(null, GS) === false
      && J(GF.plan.pic) === J({ g: { k: "", a: 45, s: [{ p: 0, c: "#0A141C", a: 0 }, { p: 100, c: COL.brand, a: 30 }] } })
      && C.groundCss(GT.main.ground.pic.g, C.palette(COL)) === "linear-gradient(135deg,rgba(10,20,28,1) 0%," + C.groundCss({ s: [{ p: 0, c: "brand", a: 30 }, { p: 100, c: "brand", a: 30 }] }, C.palette(COL)).split("deg,")[1].split(" 0%")[0] + " 100%)"
      && /^radial-gradient\(ellipse farthest-corner,/.test(C.groundCss(GT.cover.ground.pic.g, C.palette(COL))) && C.groundCss({ s: [{ p: 0, c: "nope" }, { p: 100, c: "brand" }] }, C.palette(COL)) === "" && C.gradOf({ s: [{ p: 0, c: "white" }] }) === null,
      "a ground's gradient stands in its picture's place: its stops by the fill's own rule (sorted, a colour that is none dropped), linear at its angle (90 not kept) or radial, the ground's colour its first; a slide's own the same and it brings its own frame; the frame says its colours; as a stylesheet writes it; one stop is no gradient and the picture stays", J([GT.main.ground, GT.cover.ground, GT.closing.ground, GS, GF.plan.pic, C.groundCss(GT.main.ground.pic.g, C.palette(COL))]));
  }
  // the main area's own format dresses the tiles in it on a slide (present.js, mainCss): it keeps its size, alignment and colour (written
  // out), its weight as it is (a weight set wins over bold) and a border that is none (plan step S5 and its first fix round)
  const T3 = C.clean({ v: 2, main: { objs: [{ id: "title", k: "title", x: 0.5, y: 0.45, w: 9, h: 0.37 }, { id: "subtitle", k: "subtitle", x: 0.5, y: 0.92, w: 9, h: 0.24 },
    { id: "main", k: "main", x: 0.5, y: 1.28, w: 9, h: 3.77, f: { pt: 12, fw: 600, al: "center", c: "brand", fill: "white", r: 6, i: 1 } }] } }, "theme");
  const F3 = C.frameOf(T3, { colours: COL }), T4 = C.clean({ v: 2, main: { objs: T3.main.objs.map((o) => o.k === "main" ? Object.assign({}, o, { f: { fw: 400, b: 1, pt: 10, ln: "none" } }) : o) } }, "theme");
  const F4 = C.frameOf(T4, { colours: COL });
  const SK = (o) => J(Object.fromEntries(Object.entries(o || {}).sort()));
  check(SK(F3.plan.fmt.main) === SK({ pt: 12, fw: 600, al: "center", c: COL.brand, fill: "#FFFFFF", r: 6, i: 1 }) && SK(F4.plan.fmt.main) === SK({ fw: 400, pt: 10, ln: "none" }),
    "frameOf keeps the main area's whole format for the tiles in it: size, alignment, colour written out, its weight as it is (over bold), a border that is none", J([F3.plan.fmt, F4.plan.fmt]));
  const HLOGO = C.house().main.objs.filter((o) => o.k === "logo")[0], HT = C.house().main.objs.filter((o) => o.k === "title")[0], OWN1 = { title: Object.assign({}, HT, { y: 0.3, f: Object.assign({}, HT.f, { pt: 30 }) }) };
  delete OWN1.title.id; OWN1[HLOGO.id] = { hide: 1 };
  const R1 = C.resolve(null, { title: "Where we stand", lead: "", objs: [{ id: "o1234567", k: "text", x: 1, y: 2, w: 3, h: 1, paras: [{ t: "Our words" }] }], own: OWN1, bg: "#FAFAFA" });
  check(R1.ground.c === "#FAFAFA" && J(R1.objs.map((o) => o.k + ":" + (o.of || "") + ":" + (o.t || "") + ":" + (o.mine || ""))) === '["title:theme:Where we stand:1","num:theme::","text:::"]' && R1.objs[0].id === "title" && R1.objs[0].y === 0.3 && R1.objs[0].f.pt === 30 && R1.objs[0].f.c === "strong" && R1.objs[0].x === M.title.x,
    "a slide of one's own wears its theme's Main: the title with its words and as the slide changed it (marked its own), no subtitle when it has none, the page number, no logo box where the slide hides it, then its own objects; its own ground", J(R1.objs));
  const R1b = C.resolve(null, { title: "T", objs: [], own: { title: { k: "subtitle", x: 1, y: 1, w: 1, h: 1 }, num: { hide: 0 } } });
  check(R1b.objs[0].k === "title" && R1b.objs[0].y === M.title.y && !R1b.objs[0].mine && R1b.objs.some((o) => o.k === "num"), "a part kept under another kind's name, or one not hidden, is the theme's own again", J(R1b.objs));
  check(C.framed(null) && C.framed({}) && C.framed({ title: OWN1.title }) && !C.framed(OWN1) && !C.framed({ title: { hide: 1 } }) && !C.framed({ num: { k: "num", x: 1, y: 1, w: 1, h: 1 } }),
    "a slide keeps its theme's still frame while presenting only when all it changes is the title's and the subtitle's place and look; one that hides or changes another part brings its own frame");
  const R2 = C.resolve(null, { title: "", lead: "" }, { editor: 1 });
  check(J(R2.objs.map((o) => o.k)) === '["title","subtitle","main","num","logo"]' && R2.ground.c === "white", "while it is made, the subtitle with no words and the place for content stand on it too", J(R2.objs.map((o) => o.k)));
  const SC = C.scratch(), RS = C.resolve(SC, { title: "Mine", objs: [] });
  check(J(SC.main.objs.map((o) => o.k)) === '["title","subtitle","main"]' && SC.main.ground.c === "white" && !SC.cover && !SC.closing && J(RS.objs.map((o) => o.k)) === '["title"]',
    "a slide from scratch wears the house Main's title and subtitle on a white ground: no logo, no page number, no shapes", J(SC));
  const P0 = C.palette(COL);
  check(P0.brand === COL.brand && P0.deep === COL.deep && P0.dark === hx(LF.text) && P0.grey === hx(LF.text3) && P0.panel === hx(LF.panel) && C.ink("white", P0) === "#FFFFFF" && C.ink("#abcdef", P0) === "#ABCDEF" && C.ink("none", P0) === "" && C.ink("nope", P0) === ""
    && J(C.palette({ brand: "#123456" })) === J(Object.assign({}, C.palette({ brand: "#123456" }), { strong: "#123456", ink: "#123456" })),
    "a token is read against the theme: the brand's shades from its colours (a shade not given follows the brand), the house face's from PORTAL.theme, white is white; none and an unknown name are no colour");
  check(Math.round(C.contrast("#FFFFFF", "#000000")) === 21 && C.legible("#FFFFFF", { a: COL.deep }) && !C.legible(COL.strong, { a: COL.deep }) && !C.legible("#FFFFFF", { a: "#FFFFFF", b: "#000000" }),
    "the contrast rule (4.5 to 1 against a ground, or both ends of a gradient) is the canvas's own; present.js reads it here");
  check(C.frameOf(null, { colours: COL, theme: { faces: HJ.faces } }) === null, "with no house to stand on, frameOf gives nothing (the page then keeps its own frame)");

  // ---- PORTAL.oldLinks (step HF10, F559): the words a carry left out because the page was not known yet, given back from the link
  {
    const G9 = { PORTAL: {} }; new Function("window", fs.readFileSync(path.join(ROOT, "templates", "oldlinks.js"), "utf8"))(G9); const OL = G9.PORTAL.oldLinks;
    const nm = (to) => (to === "page-walkdash" ? "Walk sales" : ""), T0 = (paras, more) => Object.assign({ k: "text", x: 1, y: 1, w: 3, h: 1, paras, f: { fit: "shrink" }, to: "page-walkdash" }, more), said = (list) => { const n = OL.said(list, nm); return [n].concat(list.map((q) => (q.paras || []).map((p) => (p.r || "") + ":" + p.t).join("|"))); };
    // a slide carried with its page known says the same as one carried without and given the words back, component by component
    const items = [["fig", { title: "On time", val: "98%", note: "of deliveries" }], ["para", { title: "Why", note: "It says why." }], ["head", { title: "Highlights" }], ["list", { title: "Next", note: "One\nTwo" }], ["quote", { note: "We deliver.", title: "The team" }], ["link", { title: "See it" }], ["link", { note: "The figures behind it" }], ["table", { title: "Plan", note: "A | B\n1 | 2" }], ["pic", { title: "Our site", note: "In spring", img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==" }]];
    const words = (l) => JSON.stringify(l.map((q) => [q.k, (q.paras || []).map((p) => [p.r || "", p.t])])), off = [];
    items.forEach(([kind, v], i) => { const rec = [Object.assign({ id: "k" + i, type: "kpi", form: "text", kind, size: "w6", to: "page-walkdash" }, v)], full = C.carry.slide(rec, { name: nm }).objs, lost = C.carry.slide(rec, { name: () => "" }).objs, n = OL.said(lost, nm); if (words(full) !== words(lost) || (n === 1) !== (words(full) !== words(C.carry.slide(rec, { name: () => "" }).objs))) off.push(kind + " " + words(full) + " / " + words(lost)); });
    check(!off.length, "the words of a link lost at the carry: given back, every component reads as one carried with its page known", off.join(" ; "));
    const kept = said([T0([{ t: "Said", r: "h" }, { t: "Open Walk sales", r: "go" }]), T0([{ t: "Grows" }], { f: { fit: "grow" } }), T0([{ t: "No such page" }], { to: "page-gone01" }), T0([{ t: "A slide" }], { to: "slide-abc123" }), T0([{ t: "Leads nowhere" }], { to: undefined }), { k: "table", x: 1, y: 1, w: 3, h: 1, rows: [], to: "page-walkdash" }, {}]);
    check(kept[0] === 0, "a link that says where it leads, a text not left by a carry, a page that is not here and a slide's link are left as they are", JSON.stringify(kept)); const twice = [T0([{ t: "Why" }])]; OL.said(twice, nm);
    check(OL.said(twice, nm) === 0 && twice[0].paras.length === 2, "and never twice");
  }
  // ---- carry.theme (step S4): a theme kept before the canvas, its slide plan, as its canvases by the rules that drew it. The old
  // rule (templates/brand.js, plan.values, deleted with the old theme screen at plan step D1) drew these plans on these frames where
  // OLD says, frozen from it before it went (10 December 2026): every area stands where it stood, each figure on a slide made 10 in wide.
  const TH = globalThis.PORTAL.theme;
  const frame10 = { w: 10, h: 5.625, ground: "#FFFFFF", title: { x: 0.5, y: 0.4438, w: 9, h: 0.3652, pt: 22 }, subtitle: { x: 0.5, y: 0.9237, w: 9, h: 0.2378, pt: 14 }, main: { x: 0.5, y: 1.2762, w: 9, h: 3.7704 }, logo: { x: 8.43, y: 5.13, w: 1.07, h: 0.32 }, num: { x: 2.39, y: 5.33, w: 0.57, h: 0.1 } };
  const styles10 = { title: { pt: 22, c: "#009530", b: 0, al: "left" }, subtitle: { pt: 14, c: "#0A2F24", b: 0, al: "left" } };
  const frame11 = { w: 11.0243, h: 6.2014, ground: "#FFFFFF", title: { x: 3.1496, y: 1.3999, w: 4.7244, h: 0.35, pt: 21, al: "center" }, subtitle: { x: 3.1496, y: 2.3622, w: 4.7244, h: 0.2333, pt: 14, al: "center" }, main: { x: 3.1496, y: 2.7122, w: 4.7244, h: 2.4059 }, logo: null, num: null };
  const styles11 = { title: { pt: 21, c: "#333333", b: 0, al: "center" }, subtitle: { pt: 14, c: "#666666", b: 0, al: "center" } };
  const PLANS = [{}, { house: 1, set: {} }, { shape: "4:3", set: { "subtitle.on": 0 } },
    { set: { "title.x": 1, "title.y": 0.5, "title.pt": 30, "title.c": "brand", "title.b": 1, "num.on": 1, "logo.x": 7, "logo.on": 0, ground: "#112233", band: 1, "tiles.r": 4, "tiles.ends": "round", "gpic.fit": "tile", "gpic.a": 30 },
      fmt: { title: { i: 1, sh: 1 }, num: { pt: 10 }, logo: { lg: 2, r: 4 } }, boxes: [{ x: 5, y: 2, w: 3, h: 2, f: { fill: "brand" } }], logos: [{ x: 1, y: 5, w: 1, h: 0.3, lg: 3 }],
      shapes: [{ k: "rect", x: 0, y: 0, w: 10, h: 0.2, f: { fill: "brand" } }, { k: "text", x: 1, y: 1, w: 3, h: 1, t: "Hello\nworld", z: 1 }, { k: "icon", ic: "idea", x: 8, y: 1, w: 0.4, h: 0.4, f: { fill: "strong" } }, { k: "pic", p: 1, x: 6, y: 1, w: 1, h: 1 }, { k: "arrow", x: 1, y: 4, w: 2, h: 0, a2: "tri", g: 2 }] }];
  // OLD[frame][plan]: title and subtitle [x, y, w, h, on, pt, bold], main [x, y, w, h], num [x, y, w, h, on], logo [x, on], how many logo areas and boxes
  const OLD = [[{"title":[0.5,0.44,9,0.37,1,22,0],"subtitle":[0.5,0.92,9,0.24,1,14,0],"main":[0.5,1.28,9,3.77],"num":[2.39,5.33,0.57,0.1,1],"logo":[8.43,1],"logos":0,"boxes":0},{"title":[0.5,0.44,9,0.37,1,24,1],"subtitle":[0.5,0.92,9,0.24,1,13,0],"main":[0.5,1.28,9,3.77],"num":[2.39,5.33,0.57,0.1,1],"logo":[8.43,1],"logos":0,"boxes":0},{"title":[0.5,0.59,9,0.49,1,22,0],"subtitle":[0.5,1.23,9,0.32,0,14,0],"main":[0.5,1.7,9,5.03],"num":[2.39,7.11,0.57,0.13,1],"logo":[8.43,1],"logos":0,"boxes":0},{"title":[1,0.5,9,0.37,1,30,1],"subtitle":[0.5,0.92,9,0.24,1,14,0],"main":[0.5,1.28,9,3.77],"num":[2.39,5.33,0.57,0.1,1],"logo":[7,0],"logos":1,"boxes":1}],[{"title":[2.8573,1.2699,4.2815,0.3175,1,19.0488,0],"subtitle":[2.8573,2.1407,4.2815,0.2086,1,12.6992,0],"main":[2.8573,2.4582,4.2815,2.1861],"num":[0.4989,5.116,1.1974,0.254,0],"logo":[8.1003,0],"logos":0,"boxes":0},{"title":[2.8573,1.2699,4.2815,0.3175,1,21.7701,1],"subtitle":[2.8573,2.1407,4.2815,0.2086,1,11.7921,0],"main":[2.8573,2.4582,4.2815,2.1861],"num":[0.4989,5.116,1.1974,0.254,0],"logo":[8.1003,0],"logos":0,"boxes":0},{"title":[2.8573,1.6963,4.2815,0.4263,1,19.0488,0],"subtitle":[2.8573,2.8573,4.2815,0.2812,0,12.6992,0],"main":[2.8573,3.2837,4.2815,2.9117],"num":[0.4989,6.8213,1.1974,0.3356,0],"logo":[8.1003,0],"logos":0,"boxes":0},{"title":[0.9071,0.4535,4.2815,0.3175,1,27.2126,1],"subtitle":[2.8573,2.1407,4.2815,0.2086,1,12.6992,0],"main":[2.8573,2.4582,4.2815,2.1861],"num":[0.4989,5.116,1.1974,0.254,1],"logo":[6.3496,0],"logos":1,"boxes":1}]];
  let agree = 0, seen = [];
  [[frame10, styles10], [frame11, styles11]].forEach(([fr, st], fi) => PLANS.forEach((p, pi) => {
    const v = OLD[fi][pi], c = C.carry.theme({ plan: p }, { base: { frame: fr, styles: st }, own: false, main: 0, gpic: true, theme: TH }), M = {};
    c.main.objs.forEach((o) => { if (C.KINDS[o.k].fixed) M[o.k] = o; });
    const L = C.look(c), miss = [];
    ["title", "subtitle", "main", "num"].forEach((k) => { ["x", "y", "w", "h"].forEach((f, n) => { if (Math.abs(v[k][n] - M[k][f]) > 0.011) miss.push(k + "." + f); }); if (k !== "main" && !!v[k][4] === !!M[k].hide) miss.push(k + ".on"); });
    ["title", "subtitle"].forEach((k) => { if (Math.abs(v[k][5] - L.sizes[k]) > 0.06) miss.push(k + ".pt"); if (!!v[k][6] !== !!(M[k].f && M[k].f.b)) miss.push(k + ".b"); });
    const lg = c.main.objs.filter((o) => o.k === "logo"); if (Math.abs(lg[0].x - v.logo[0]) > 0.011 || !!v.logo[1] === !!lg[0].hide) miss.push("logo");
    if (lg.length !== 1 + v.logos || c.main.objs.filter((o) => o.k === "box").length !== v.boxes) miss.push("lists");
    if ((L.size === "4:3") !== (p.shape === "4:3")) miss.push("size");
    if (!miss.length) agree++; else seen.push(J(p).slice(0, 40) + ":" + miss.join("/"));
    if (J(C.carry.theme({ plan: p, canvas: c }, {})) !== J(c) || J(T(c)) !== J(c)) seen.push("not kept as it is");
  }));
  check(agree === 8 && !seen.length, "carry.theme puts every area where the old rule drew it (title, subtitle, the place for content, the page number, the logo: place, size, shown or off), the title's and subtitle's sizes and weight, the boxes and logo areas, the slide's shape, on two frames (one 11 inches wide, made 10 in proportion); a carried canvas is read as it is", seen.join(" | "));
  const P3 = C.carry.theme({ plan: PLANS[3] }, { base: { frame: frame10, styles: styles10 }, main: 0, gpic: true, theme: TH }), M3 = P3.main.objs;
  check(J(M3.map((o) => o.k)) === J(["text", "shape", "icon", "pic", "shape", "title", "subtitle", "main", "num", "logo", "box", "logo"]) && M3[0].paras.map((x) => x.t).join("|") === "Hello|world" && M3[0].f.pt === 18
    && M3[4].p === "arrow" && M3[4].a2 === "tri" && M3[4].g === 2 && M3[2].ic === "lightbulb" && M3[2].iw === 1.8 && M3[3].p === 1,
    "its shapes are objects in the old paint order (those behind first, then the others, then the areas, the boxes and the logo areas): a text box's words as paragraphs at the 18 points they had, an arrow with its head and group, an icon, a picture by its place in the theme's pictures", J(M3.map((o) => o.k)));
  const t3 = M3.find((o) => o.id === "title"), n3 = M3.find((o) => o.id === "num"), l3 = M3.filter((o) => o.k === "logo");
  check(t3.f.c === "brand" && t3.f.i === 1 && J(t3.f.fx) === J([{ t: "drop", x: 0, y: 2.88, b: 4.32, a: 30, c: "dark" }]) && !("sh" in t3.f) && n3.f.pt === 10 && !n3.hide && l3[0].lg === 2 && l3[0].hide === 1 && l3[0].f.r === 4 && l3[1].lg === 3
    && J(P3.main.ground) === J({ c: "#112233", pic: { fit: "tile", a: 30 } }) && P3.look.band === 1 && J(P3.look.tiles) === J({ r: 4, ends: "round" }),
    "its formats keep their names (a kept shadow written as the drop effect it is read as), the page number its own size, a logo area the logo chosen for it (or off), the ground its colour and how its picture fills it, the band and the tiles changed", J([t3.f, n3, l3, P3.main.ground, P3.look]));
  const H1 = C.carry.theme({ plan: { house: 1, set: {} } }, { theme: TH }), H1M = H1.main.objs.filter((o) => C.KINDS[o.k].fixed || o.k === "logo"), HM = HO.main.objs;
  check(J(H1M.map((o) => [o.k, o.x, o.y, o.w, o.h])) === J(HM.map((o) => [o.k, o.x, o.y, o.w, o.h])) && H1.look.house === 1 && H1.main.ground.c === "panel" && H1M[0].f.b === 1 && H1.look.sizes.subtitle === 13 && !H1.look.sizes.title,
    "with no frame to start from (a build with no slide template) a theme carries onto the house's Main; one that started on the house theme writes its title bold, its subtitle at the house theme's share of its text size, its ground the house's tile", J(H1));
  const own = C.carry.theme({ plan: { house: 1, set: { "title.c": "ink" } } }, { base: { frame: frame11, styles: styles11 }, own: true, main: -1, theme: TH });
  check(!own.look || !own.look.house, "with a template of its own the template gives a theme's texts (the house rule is not applied)", J(own.look));
  check(C.carry.theme(null, {}) && J(C.carry.theme({ plan: { set: { "title.x": "a", "nope.y": 3, "tiles.r": 99 }, shapes: [{ k: "nope" }, null, 4] } }, { base: { frame: frame10, styles: styles10 } }).look.tiles) === J({ r: 32 }),
    "values that cannot be read are read as the old rule read them: a figure written as words, an unknown name, a shape of no known kind are left out; a value out of range is brought into it", "");
  // a record kept with a slide template of its own before plan step D2 (its `template.data`, the deleted reader's): carry.base reads
  // its frame as plain values, so a theme carried from it keeps the template's places (decision 204); what else the kept data held, or
  // what cannot be read, is left out
  const tplData = { frame: Object.assign({}, frame11, { footer: "Legal line", font: "Caladea", titleColor: "#333333", logo: undefined, num: undefined, title: Object.assign({}, frame11.title, { c: "url(x)", ph: "type=title" }) }),
    logo: { x: 9.6, y: 5.5, w: 1, h: 0.4, src: "data:image/png;base64,AA==" }, styles: Object.assign({}, styles11, { body: { pt: 9 } }), parts: { "ppt/slides/slide1.xml": "<p:sld/>" }, screen: { items: [{ svg: "<svg/>" }] }, colours: { accent1: "#FF0000" } };
  const base = C.carry.base(tplData), bs = 10 / frame11.w;
  check(base && J(Object.keys(base.frame).sort()) === J(["ground", "h", "logo", "main", "num", "subtitle", "title", "w"]) && base.frame.num === null && J(base.frame.logo) === J({ x: 9.6, y: 5.5, w: 1, h: 0.4 })
    && !("c" in base.frame.title) && !("ph" in base.frame.title) && J(Object.keys(base.styles).sort()) === J(["subtitle", "title"]) && base.styles.title.c === "#333333"
    && C.carry.base(null) === null && C.carry.base({ frame: { title: { x: 1 } } }) === null && C.carry.base({ frame: { main: { x: 1 } } }) === null && J(C.carry.base(JSON.parse(J(tplData)))) === J(base),
    "carry.base reads a slide template a theme kept before plan step D2 as plain values: the slides' size and ground, the places of the title, subtitle and place for content with the look of its titles, the logo's place it gave, no page number; nothing else of the kept data, and nothing from a record with no title or no place for content", J(base));
  const fz = C.carry.theme({ plan: {} }, { base: base, own: true, main: -1, theme: TH }), FZ = {}; fz.main.objs.forEach((o) => { if (C.KINDS[o.k].fixed || o.k === "logo") FZ[o.k] = o; });
  const fzMiss = []; ["title", "subtitle", "main"].forEach((k) => ["x", "y", "w", "h"].forEach((f, n) => { if (Math.abs(OLD[1][0][k][n] - FZ[k][f]) > 0.011) fzMiss.push(k + "." + f); }));
  if (Math.abs(FZ.logo.x - 9.6 * bs) > 0.011 || Math.abs(FZ.logo.w - 1 * bs) > 0.011 || FZ.logo.hide || !FZ.num.hide || fz.look.house) fzMiss.push("logo/num/house");
  if (Math.abs(C.look(fz).sizes.title - OLD[1][0].title[5]) > 0.06 || (FZ.title.f && FZ.title.f.al) !== "center") fzMiss.push("title's look");
  check(!fzMiss.length && J(C.carry.theme({ plan: {} }, { base: base, own: true, main: -1, theme: TH })) === J(fz),
    "a theme kept with a slide template of its own is carried frozen to that template's places: its title, subtitle and place for content where the old rule drew them, its title's size and alignment, its logo where the template put it and no page number until one is added; the same each time", fzMiss.join(", ") + " " + J(fz.main.objs.map((o) => [o.k, o.x, o.y, o.w, o.h, o.hide || 0])));

  // ---- an uploaded cover or closing slide made editable (plan step S8): PORTAL.canvas.fromFile on every test file's first slide, as
  // the page's own reader gives it (templates/brand.js, `one`), as a cover and as a closing; PORTAL.canvas.animFor on what stands
  if (!globalThis.PORTAL.brand) ["brand-names-words-colours.js", "brand.js"].forEach((f) => new Function(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"))());
  if (!globalThis.PORTAL.deckRead) ["deckread-sentences-left-out.js", "deckread.js"].forEach((f) => new Function("window", fs.readFileSync(path.join(ROOT, "templates", f), "utf8"))(globalThis));      // the one reading of a presentation file (step OP1)
  const BR = globalThis.PORTAL.brand, RD = globalThis.PORTAL.deckRead, DIR = path.join(ROOT, "tests", "templates");
  const FILES = fs.readdirSync(DIR).filter((f) => /\.pptx$/i.test(f)).sort().map((f) => path.join(DIR, f)).filter((f) => fs.existsSync(f));
  const ffBad = [], ffSeen = { files: 0, objs: 0, text: 0, art: 0, title: 0, by: 0, steps: 0, gone: 0, paras: 0 };
  for (const f of FILES) for (const w of ["cover", "closing"]) {
    const nm = path.basename(f) + " as a " + w, d = await BR.one(new Uint8Array(fs.readFileSync(f)), w, path.basename(f)), sc = d.screen, r = C.fromFile(d, w);
    const boxed = {}; sc.items.forEach((it) => { if (it.sp && ((Array.isArray(it.box) && it.box.length === 4) || it.text)) boxed[it.sp] = 1; });
    const sps = Object.keys(boxed), byId = {}; r.objs.forEach((o) => { byId[o.sp] = o; });
    ffSeen.files++; ffSeen.objs += r.objs.length;
    if (J(r) !== J(C.fromFile(d, w)) || J(r) !== J(C.fromFile(sc, w))) ffBad.push(nm + ": not the same each time, or from its drawing alone");
    if (r.objs.length + r.more !== sps.length || r.objs.length > 80) ffBad.push(nm + ": " + r.objs.length + " objects (+" + r.more + ") for " + sps.length + " shapes");
    const one0 = {}; one0[w] = { objs: r.objs }; const back = T(Object.assign({ v: 2 }, one0));
    if (!back || J(back[w].objs) !== J(r.objs)) ffBad.push(nm + ": changed by the cleaner");
    r.objs.forEach((o) => {
      const it = sc.items.filter((x) => x.sp === o.sp), hasText = it.some((x) => x.text);
      if (!o.sp || !boxed[o.sp]) ffBad.push(nm + ": an object of no shape of the slide's own");
      if (o.id !== (o.k === "title" ? "title" : "o" + ("000000" + (+o.sp).toString(36)).slice(-6) + "f")) ffBad.push(nm + ": an id not named after its shape: " + o.id);
      // (round step R6b: a shape the canvas has a twin for is that kind, by the one rule, PORTAL.canvas.fileKind; any other without words a drawing)
      const as0 = (it.filter((x) => x.as)[0] || {}).as, fk = C.fileKind(as0, hasText), wantK = hasText ? null : fk === "pic" ? "pic" : fk === "shape" || fk === "line" ? "shape" : "art";
      // (round step R6d: words in one look in a form that is no rectangle are a shape of the page holding them, by the same rule)
      if (hasText && o.k === "shape" && fk === "shape" && typeof o.t === "string" && o.t) ffSeen.worded = (ffSeen.worded || 0) + 1;
      else if (hasText ? ["text", "title"].indexOf(o.k) < 0 : o.k !== wantK && !(o.k === "art" && (fk === "line" || o.w < 0.05 || o.h < 0.05))) ffBad.push(nm + ": shape " + o.sp + " is " + o.k + (hasText ? " but holds words" : " but the rule says " + wantK));
      if (!hasText && o.k !== "art") ffSeen.own = (ffSeen.own || 0) + 1;
      if (o.k === "art" && !it.some((x) => x.svg)) ffBad.push(nm + ": a drawing with nothing drawn: " + o.sp);
      if (o.role && (w !== "cover" || ["title", "by"].indexOf(o.role) < 0)) ffBad.push(nm + ": a role on " + o.sp + ": " + o.role);
      if (o.k === "text" && !o.role && (!Array.isArray(o.paras) || !o.paras.length)) ffBad.push(nm + ": words with no paragraph: " + o.sp);
      if (o.k === "text" && o.f && ["shrink", "grow", "none"].indexOf(o.f.fit) < 0) ffBad.push(nm + ": how its words fit is not said: " + o.sp);
      ffSeen[o.k === "title" ? "title" : o.k] = (ffSeen[o.k === "title" ? "title" : o.k] || 0) + 1; if (o.role === "by") ffSeen.by++;
      if (o.k === "text") ffSeen.paras += (o.paras || []).length;
    });
    if (r.objs.filter((o) => o.k === "title").length > (w === "cover" ? 1 : 0)) ffBad.push(nm + ": a title where none is the page's");
    // its animations: as the file has them while everything stands; a drawing removed takes its effects with it, the other steps stay
    const A = sc.anim; if (!A || !A.steps.length) continue;
    ffSeen.steps += A.steps.length;
    const a0 = C.animFor(A, r.objs, r.pmap, r.groups), plain = { steps: A.steps, odd: A.odd }; if (A.skip) plain.skip = A.skip;
    if (J(a0) !== J(plain)) ffBad.push(nm + ": its animations are not the file's while everything stands");
    // (round step R6: an effect may name a group of the file, whose members are things of their own: it goes once all of them are gone)
    const moved = A.steps.flatMap((s) => s.fx.map((x) => x.sp)), gsp = moved.filter((sp) => r.objs.some((o) => ["art", "shape", "pic"].indexOf(o.k) >= 0 && o.sp === sp) || (r.groups[sp] || []).length)[0];
    if (!gsp) continue;
    const away = (o) => o.sp === gsp || (r.groups[gsp] || []).indexOf(o.sp) >= 0, gone = { sp: gsp };
    if (r.groups[gsp] && J(C.animFor(A, r.objs.filter((o) => !away(o) || o.sp === r.groups[gsp][0]), r.pmap, r.groups)) !== J(a0)) ffBad.push(nm + ": an effect on a group does not play while one of its members stands");
    const a1 = C.animFor(A, r.objs.filter((o) => !away(o)), r.pmap, r.groups), n1 = moved.filter((s) => s === gone.sp).length, left = A.steps.filter((s) => s.fx.some((x) => x.sp !== gone.sp)).length;
    ffSeen.gone += a1.gone || 0;
    if (a1.gone !== n1 || a1.steps.some((s) => s.fx.some((x) => x.sp === gone.sp)) || a1.steps.length !== left || a1.steps.some((s, i) => !s.fx.length)) ffBad.push(nm + ": removing " + gone.sp + " leaves " + J(a1).slice(0, 200));
    const hid = r.objs.map((o) => (away(o) ? Object.assign({}, o, { hide: 1 }) : o));
    if (J(C.animFor(A, hid, r.pmap, r.groups)) !== J(a1)) ffBad.push(nm + ": a drawing switched off still moves");
  }
  check(!ffBad.length && ffSeen.files >= 12 && ffSeen.text > 0 && ffSeen.art > 0 && ffSeen.own > 0 && ffSeen.title >= 1 && ffSeen.steps > 0 && ffSeen.gone > 0,
    "fromFile on every test file's first slide (tests/templates/ and the owner's own file), as a cover and as a closing (" + ffSeen.files + " slides, " + ffSeen.objs + " objects: " + ffSeen.text + " texts of " + ffSeen.paras + " paragraphs, " + ffSeen.art + " drawings, " + ffSeen.own + " shapes, lines and pictures of the page's own kinds, " + ffSeen.title + " titles, " + ffSeen.by + " presenter's lines): one object a shape of the slide's own, named after it, a text where it holds words; without words the kind the one rule gives (a shape, a line or a picture of the page's own where the canvas has a twin, else a drawing from the file), the cover's title and presenter's line by their roles and none on a closing, the same each time and as the cleaner keeps it; animFor gives the file's animations while all stands, and a drawing removed or switched off takes its effects and the steps it alone filled with it (" + ffSeen.gone + " effects)", ffBad.join(" | "));
  // ---- every slide of a file as a slide of one's own, exactly as designed (round step R7, PORTAL.canvas.design): on every slide of every
  // test file (tests/templates/, four of them made by tools/make-richdecks.py), the same each time; no drawing of the file's own stays (a slide keeps
  // no file): what the page has no twin for and every picture of the file is a picture to be made (`make`: a drawing or a part the reading
  // holds); 80 things at most; the texts with their own insets (their words fitted as the file says: step OP1); what the layout and master
  // draw a ground picture of the whole slide; fitted to the slide it is laid on; as the slide's cleaner keeps it once the pictures are made
  {
    const dsBad = [], dsSeen = { slides: 0, objs: 0, make: 0, ground: 0 }, size = { w: 10, h: 5.625 };
    const PNG1 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAAABJRU5ErkJggg==";
    for (const f of fs.readdirSync(DIR).concat(fs.readdirSync(path.join(DIR, "open")).map((x) => "open/" + x)).filter((x) => /\.pptx$/.test(x)).map((x) => path.join(DIR, x))) {
      let r; try { r = await RD.read(new Uint8Array(fs.readFileSync(f)), path.basename(f)); } catch (e) { continue; }
      r.slides.forEach((sl, i) => {
        const nm = path.basename(f) + " slide " + (i + 1), g = C.design(sl, size);
        dsSeen.slides++; dsSeen.objs += g.objs.length; if (g.pic) dsSeen.ground++;
        if (JSON.stringify(g) !== JSON.stringify(C.design(sl, size))) dsBad.push(nm + ": not the same each time");
        if (g.objs.length > (g.pg ? C.LIMITS.pobjs : C.LIMITS.objs)) dsBad.push(nm + ": more than a slide holds");
        g.objs.forEach((q) => {
          if (q.k === "art" || q.sp) dsBad.push(nm + ": a thing still names its file (" + q.k + ")");
          if (q.k === "pic") { dsSeen.make++; if (!q.make || !(q.make.part ? r.parts[q.make.part] : /^<svg /.test(q.make.svg))) dsBad.push(nm + ": a picture with nothing to make it of"); }
          if (q.k === "text" && ((typeof q.f.pad !== "number" && !(Array.isArray(q.f.ins) && q.f.ins.length === 4)))) dsBad.push(nm + ": a text without its padding");
          if (q.x < -size.w || q.y < -size.h || q.x > 2 * size.w || q.y > 2 * size.h) dsBad.push(nm + ": a thing far beyond the slide " + q.id);      // a file may let a thing run past its slide's edge, as its own do
        });
        if (g.pic && !g.pic.g && !/^<svg /.test(g.pic.make.svg)) dsBad.push(nm + ": its ground drawing is no drawing");
        const made = { objs: g.objs.map((q) => { const c = JSON.parse(JSON.stringify(q)); if (c.make) { delete c.make; c.src = PNG1; } return c; }), bg: g.bg, own: { title: { hide: 1 }, subtitle: { hide: 1 } } }; if (g.pg) made.pg = 1;
        const kept = C.clean({ v: 1, slides: { x000: made } }, "slide").slides.x000;
        if (!kept || kept.objs.length !== made.objs.length) dsBad.push(nm + ": the slide's cleaner leaves " + (kept ? kept.objs.length : 0) + " of " + made.objs.length);
      });
    }
    check(!dsBad.length && dsSeen.slides >= 12 && dsSeen.make > 0 && dsSeen.ground > 0,
      "design on every slide of every test file (" + dsSeen.slides + " slides, " + dsSeen.objs + " things, " + dsSeen.make + " pictures to make, " + dsSeen.ground + " ground drawings): the same each time, no thing naming its file, every picture made of a part or a drawing the reading holds, the texts padded or inset as their file has them, all of it kept by the slide's cleaner", dsBad.slice(0, 8).join(" | "));
  }
  // a text retyped with fewer paragraphs: a paragraph's effect beyond them goes; one that stays is led to where it stands
  const An = await BR.one(new Uint8Array(fs.readFileSync(path.join(DIR, "Animated.pptx"))), "cover", "Animated.pptx"), rn = C.fromFile(An, "cover"), tx = rn.objs.filter((o) => o.k === "text" && !o.role && o.paras.length >= 3)[0];
  if (tx) {
    const two = rn.objs.map((o) => (o === tx ? Object.assign({}, o, { paras: o.paras.slice(0, 2) }) : o)), a2 = C.animFor(An.screen.anim, two, rn.pmap), pf = a2.steps.flatMap((s) => s.fx).filter((x) => x.sp === tx.sp && x.p);
    check(a2.gone >= 1 && pf.length >= 2 && pf.every((x) => x.p[0] <= 1 && x.p[1] <= 1), "a text retyped with two paragraphs of three: the third paragraph's effect is left out and counted, the other two still name their paragraphs", J(pf));
  } else check(false, "Animated.pptx's first slide holds a text of three paragraphs", J(rn.objs.map((o) => o.k)));

  // ---- carry.slide (plan step S10a, section 4): a slide made before the canvas, as the KPI engine kept it (portal.widgets["slide-<id>"]),
  // carried into its canvas: the tiles of the view it opens with (its starred one), laid out in rows of twelve columns or where a free
  // canvas had them, inside the Main of the theme it wears; its other tabs handed back (each becomes a slide of its own), its other views
  // named; the engine's own reading of what it kept (lib/widgets.js `init`) followed. Fixed rules: the same record gives the same objects
  {
  const M0 = HO.main.objs.filter((o) => o.k === "main")[0], LK = C.look(HO), near = (a, b) => Math.abs(a - b) < 0.011;
  const inM = (list) => list.every((o) => o.x >= M0.x - 0.011 && o.y >= M0.y - 0.011 && o.x + o.w <= M0.x + M0.w + 0.011 && o.y + o.h <= M0.y + M0.h + 0.011);
  const NM = (to) => ({ chargeback: "Chargeback", overview: "Overview" })[to] || "";
  const fg = (id, t, v, n, sz) => ({ id, type: "kpi", form: "text", kind: "fig", title: t, val: v, note: n, size: sz || "w4" });
  const ROWS = { v: 3, star: "vaaaa1", views: [{ id: "vaaaa1", name: "My view", items: [
      { id: "k1", type: "kpi", form: "text", kind: "head", title: "Highlights", size: "w12" }, fg("k2", "On time", "98%", "of deliveries"), fg("k3", "Projects", "42", "completed"), fg("k4", "Savings", "1.2M", "this year"),
      { id: "k5", type: "kpi", form: "text", kind: "list", title: "Next", note: "- Open two centres\n- Hire forty people", size: "w6", memo: "A note under the list", fx: { pt: 13, c: "s2", b: 1 }, runs: { note: [{ t: "- Open two centres\n- Hire " }, { t: "forty", b: 1 }, { t: " people" }] } },
      { id: "k6", type: "far", from: "chargeback", std: "cb-trend", size: "w6" }] },
    { id: "vbbbb2", name: "Second view", items: [fg("k9", "Other", "7", "")] }],
    inbox: [{ id: "k7", type: "kpi", form: "text", kind: "link", title: "", to: "chargeback", size: "w12" }] };
  const R1 = C.carry.slide(ROWS, { name: NM }), O1 = R1.objs, by1 = (i) => O1[i];
  check(J(O1.map((o) => o.k)) === J(["text", "text", "text", "text", "text", "chart", "text"]) && J(R1.views) === J(["Second view"]) && !R1.tabs.length && R1.left === 0 && inM(O1)
    && by1(0).paras[0].t === "Highlights" && by1(0).paras[0].r === "h" && near(by1(0).w, M0.w) && near(by1(0).x, M0.x) && near(by1(0).y, M0.y)
    && [1, 2, 3].every((i) => near(by1(i).y, by1(1).y) && near(by1(i).w, by1(1).w) && by1(i).paras[0].r === "v") && J(by1(1).paras.map((p) => p.t)) === J(["98%", "On time", "of deliveries"]) && by1(1).paras[2].r === "by"
    && near(by1(4).y, by1(5).y) && by1(5).x > by1(4).x && near(by1(4).w, by1(5).w) && by1(5).from === "chargeback" && by1(5).std === "cb-trend" && by1(6).to === "chargeback" && J(by1(6).paras) === J([{ t: "Chargeback", r: "go" }]),
    "carry.slide on rows: a heading across, three figures side by side, a list beside a live chart of another page, a link from its inbox; all in the Main, read in the engine's order; its other view named", J(O1.map((o) => [o.k, o.x, o.y, o.w, o.h])));
  const L1 = by1(4);
  check(J(L1.paras.map((p) => [p.t, p.r || ""])) === J([["Next", "h"], ["Open two centres", "b"], ["Hire forty people", "b"]]) && J(L1.paras[2].runs) === J([{ t: "Hire " }, { b: 1, t: "forty" }, { t: " people" }])
    && L1.memo === "A note under the list" && L1.f.pt === Math.round(LK.sizes.body * 13 / 10.5 * 2) / 2 && L1.f.b === 1 && L1.f.fit === "shrink" && /^#[0-9A-F]{6}$/.test(L1.f.c),
    "a list's points lose the bullet typed before them, a word made bold stays bold, its note is kept under it, its size is the Look's in proportion and a colour of the format bar a colour", J(L1));
  check(J(C.carry.slide(JSON.parse(J(ROWS)), { name: NM })) === J(R1) && J(S({ v: 1, slides: { rows01: { objs: O1 } } }).slides.rows01.objs) === J(O1) && C.stamp(ROWS) === C.stamp(JSON.parse(J(ROWS))) && C.stamp(ROWS) !== C.stamp(Object.assign({}, ROWS, { star: "vbbbb2" }))
    && S({ v: 1, slides: { rows01: { objs: [], of: C.stamp(ROWS) } } }).slides.rows01.of === C.stamp(ROWS) && !("of" in S({ v: 1, slides: { rows01: { objs: [], of: "<b>" } } }).slides.rows01),
    "the same record always gives the same objects, which the slide's rule keeps as they are; its stamp is the same for the same record and kept with the canvas (`of`), and one that is no stamp is dropped", C.stamp(ROWS));
  const FREE = { v: 3, star: "vcccc3", views: [{ id: "vcccc3", name: "My view", items: [
      { id: "f1", type: "kpi", form: "text", kind: "para", title: "Why", note: "A short paragraph.", size: "w6", at: [1, 1, 6, 3], to: "overview" },
      { id: "f2", type: "kpi", form: "text", kind: "table", title: "Plan by centre", note: "Centre | 2026 | 2027\nNorth | 120 | 140\nSouth | 80 | 95", size: "w6", at: [7, 1, 6, 4] },
      { id: "f3", type: "kpi", form: "text", kind: "pic", title: "Our site", note: "The new centre", img: PNG, size: "w6", at: [1, 5, 6, 3] },
      { id: "f4", type: "kpi", form: "text", kind: "quote", note: "We deliver what we promise.", title: "The team", size: "w12" }] }] };
  const R2 = C.carry.slide(FREE, { name: NM }), O2 = R2.objs, colW = (M0.w - 11 * 0.12) / 12, rowH = M0.w * 56 / 1200;
  const tb = O2.filter((o) => o.k === "table")[0], pc = O2.filter((o) => o.k === "pic")[0], q2 = O2[O2.length - 1], p1 = O2[0], th2 = O2[1];
  check(J(O2.map((o) => o.k)) === J(["text", "text", "table", "text", "pic", "text", "text"]) && inM(O2) && p1.to === "overview" && J(p1.paras.map((p) => [p.t, p.r || ""])) === J([["Why", "h"], ["A short paragraph.", ""], ["Open Overview", "go"]])
    && near(th2.x, M0.x + 6 * (colW + 0.12)) && near(th2.y, M0.y) && th2.paras[0].t === "Plan by centre" && near(tb.x, th2.x) && tb.y > th2.y && tb.head === 1
    && J(tb.rows.map((r) => r.map((c) => c.t + (c.r ? ":" + c.r : "")))) === J([["Centre", "2026", "2027"], ["North", "120:v", "140:v"], ["South", "80:v", "95:v"]])
    && pc.src === PNG && pc.fit === "fit" && pc.alt === "Our site" && near(O2[3].y, M0.y + 4 * rowH) && O2[5].paras[0].t === "The new centre" && O2[5].paras[0].r === "by"
    && q2.paras[0].r === "q" && q2.paras[1].r === "by" && q2.y >= pc.y + pc.h - 0.011,
    "carry.slide on a free canvas: each tile where it stood (its column and row in proportion), a titled table and picture with their headings, a table's figures standing right, a picture of its own with its words, what had no place under the rest; a tile that leads somewhere says so", J(O2.map((o) => [o.k, o.x, o.y, o.w, o.h])));
  const TABS = { v: 3, star: "vdddd4", views: [{ id: "vdddd4", name: "My view", items: [
      { id: "t1", type: "kpi", form: "text", kind: "steps", title: "Steps", note: "1. Plan\n2) Build\n3. Run", size: "w6" },
      { id: "t2", type: "kpi", form: "text", kind: "fig", title: "Second tab figure", val: "12", size: "w6", tab: "Details" },
      { id: "t3", type: "far", from: "people", kpi: { form: "pie", m: "people", dims: ["country"], id: "x", type: "kpi", title: "", n: 0, f: {}, size: "w4", tab: "Details" }, size: "w6", tab: "Details" },
      { id: "t4", type: "kpi", form: "text", kind: "para", note: "Later", size: "w6", tab: "Later on" }] }] };
  const R3 = C.carry.slide(TABS, { name: NM }), D3 = R3.tabs[0], R3b = C.carry.slide({ inbox: D3 ? D3.items : [] }, { name: NM });
  check(J(R3.objs.map((o) => o.paras.map((p) => [p.t, p.r || ""]))) === J([[["Steps", "h"], ["Plan", "n"], ["Build", "n"], ["Run", "n"]]]) && J(R3.tabs.map((t) => t.name + ":" + t.items.map((it) => it.id).join("+"))) === J(["Details:t2+t3", "Later on:t4"])
    && R3.tabs.every((t) => t.items.every((it) => !("tab" in it))) && J(R3b.objs.map((o) => o.k)) === J(["text", "chart"]) && J(R3b.objs[1].kpi) === J({ form: "pie", m: "people", dims: ["country"], n: 0 })
    && J(C.carry.slide({ items: [Object.assign({}, TABS.views[0].items[1]), Object.assign({}, TABS.views[0].items[3])] }).tabs.map((t) => t.name)) === J(["Later on"]),
    "carry.slide on tabs: the tiles of no tab stay on the slide, every other tab is handed back in order with its tiles (each becomes a slide of its own); with no tile outside a tab the first tab stays; a chart keeps its description, without its empty values", J(R3));
  const E1 = C.carry.slide({ v: 3, star: "v1", views: [{ id: "v1", name: "Mine", items: [fg("a1", "A", "1", "")] }] }), E2 = C.carry.slide({ cur: "Mine", views: [{ name: "Other", items: [fg("b1", "B", "2", "")] }, { name: "Mine", items: [fg("b2", "C", "3", "")] }] });
  const E3 = C.carry.slide({ items: [fg("c1", "D", "4", ""), fg("c1", "D twice", "5", ""), { id: "c2", type: "kpi", form: "columns", m: "amount", dims: ["month"] }, { id: "c3", type: "far", from: "x y", std: "z" }] });
  const E4 = C.carry.slide({ v: 3, star: "veeee5", views: [{ id: "veeee5", name: "One", items: [fg("d1", "E", "6", "")] }, { id: "veeee5", name: "Two", items: [fg("d2", "F", "7", "")] }] });
  check(!E1.objs.length && J(E2.objs.map((o) => o.paras[0].t)) === J(["3"]) && J(E2.views) === J(["Other"]) && J(E3.objs.map((o) => o.paras[1].t)) === J(["D"]) && E3.left === 2 && J(E4.objs.map((o) => o.paras[1].t)) === J(["E"]),
    "the engine's own reading is followed: a starred view needs an id of its own (a slide whose star is no such id opens on nothing), a view kept before the star by the name that showed last, a tile once; a KPI of the slide's own data and a chart of no page cannot be carried and are counted", J([E1, E2, E3, E4]));
  const H0 = [null, "x", 42, [], { views: "x" }, { v: 3, star: {}, views: [null, 3, { items: "x" }] }, { inbox: [null, "a", { kind: "head" }] }].map((x) => C.carry.slide(x));
  const many = C.carry.slide({ items: Array.from({ length: 500 }, (_, i) => fg("m" + i, "Fig " + i, String(i), "")) });
  const evil = C.carry.slide(JSON.parse('{"items":[{"id":"h1","type":"kpi","form":"text","kind":"para","title":"<img src=x onerror=alert(1)>","note":"ok","to":"javascript:alert(1)","fx":{"c":"url(x)","font":"a;b","pt":"9"},"__proto__":{"polluted":1}},{"id":"h2","type":"kpi","form":"text","kind":"pic","img":"data:text/html;base64,PHNjcmlwdD4=","title":"Bad"},{"id":"h3","type":"far","from":"chargeback","kpi":{"form":"pie","m":"amount","dims":["coe"],"evil":{"__proto__":{"x":1}},"title":"<b>t</b>"}}]}'));
  check(H0.every((r) => J(r) === J({ objs: [], tabs: [], views: [], left: 0 })) && many.objs.length === 40 && inM(many.objs) && ({}).polluted === undefined && Object.prototype.polluted === undefined
    && evil.objs[0].paras[0].t === "<img src=x onerror=alert(1)>" && !("to" in evil.objs[0]) && !(evil.objs[0].f || {}).c && !(evil.objs[0].f || {}).font && !evil.objs.some((o) => o.k === "pic") && J(S({ v: 1, slides: { h1h1: { objs: evil.objs } } }).slides.h1h1.objs) === J(evil.objs),
    "carry.slide on what is no record, a tile of nothing, five hundred tiles (the first forty, made smaller into the Main) and hostile words, addresses, formats and pictures: it never fails, markup stays words, what cannot be kept is dropped", J(evil.objs).slice(0, 300));
  check(J(C.flow(ROWS.views[0].items, null, { name: NM })) === J(C.carry.slide({ items: ROWS.views[0].items }, { name: NM }).objs) && C.flow([], HO).length === 0,
    "flow lays tiles out in the Main of a theme by the same rule (what a way of making a slide that still writes tiles gives, until step S15)", "");

  // ---- what the slide's editing screen reads (plan step S11): a slide's things as tiles again, moved to another theme, laid out, room for one more
  {
  const TF = C.toFlow(O1, HO), TI = TF.items;
  check(TF.left === 0 && J(TI.map((i) => i.type === "far" ? "far" : i.kind)) === J(["head", "fig", "fig", "fig", "list", "far", "link"]) && TI[0].title === "Highlights" && TI[0].size === "w12"
    && TI[1].val === "98%" && TI[1].title === "On time" && TI[1].note === "of deliveries" && TI[1].size === "w4" && TI[4].title === "Next" && TI[4].note === "Open two centres\nHire forty people" && TI[4].size === "w6" && TI[4].memo === "A note under the list"
    && TI[5].from === "chargeback" && TI[5].std === "cb-trend" && TI[6].to === "chargeback" && J(C.toFlow(JSON.parse(J(O1)), HO)) === J(TF),
    "toFlow reads a slide's things as tiles of twelve columns again, in reading order: a heading, figures with their names and notes, a list with its heading and note, a live chart, a link; each its nearest width; the same things always the same tiles", J(TI));
  const TF2 = C.toFlow([{ id: "o1", k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1 }, { id: "o2", k: "icon", x: 1, y: 1, w: 1, h: 1, ic: "idea" }, { id: "o3", k: "text", x: 0.5, y: 3, w: 9, h: 1, paras: [{ t: "Said so", r: "q" }, { t: "Someone", r: "by" }] },
    { id: "o4", k: "text", x: 0.5, y: 2, w: 4.4, h: 1, paras: [{ t: "One", r: "n" }, { t: "Two", r: "n" }] }, { id: "o5", k: "table", x: 0.5, y: 4, w: 9, h: 1, rows: [[{ t: "a|b" }, { t: "c" }], [{ t: "1" }, { t: "2" }]] }, null, "x"], HO);
  check(TF2.left === 2 && J(TF2.items.map((i) => i.kind)) === J(["steps", "quote", "table"]) && TF2.items[1].note === "Said so" && TF2.items[1].title === "Someone" && TF2.items[2].note === "a/b | c\n1 | 2" && C.toFlow(null, HO).items.length === 0,
    "toFlow: a shape and an icon have no tile and are counted; steps, a statement with who said it and a table's cells come back as their kinds; what is no list gives nothing", J(TF2));
  // a cell of two lines (step S13a: Alt+Enter, or a cell pasted in quotes) and a merged cell: a row of the table stays one line of the tile
  const TF3 = C.toFlow([C.obj({ k: "table", x: 0.5, y: 2, w: 9, h: 1, head: 1, rows: [[{ t: "Project" }, { t: "People" }], [{ t: "Orchard\nphase two" }, { t: "15" }], [{ t: "Tulip", cs: 2 }, { t: "" }]] }, "slide")], HO);
  check(TF3.items.length === 1 && TF3.items[0].note === "Project | People\nOrchard phase two | 15\nTulip | ",
    "toFlow: a line break in a table's cell is a space in the tile's line, so every row of the table stays one line; a merged cell's row keeps its columns", J(TF3.items));
  // things copied onto a slide made from a layout of one's own (step S15, decision 622): new ids, what names another of them names its copy
  const FR0 = [{ id: "oaaaaaa1", k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1, g: 4, on: { do: "show", things: ["oaaaaaa2", "ozzzzzz9"] } }, { id: "oaaaaaa2", k: "text", x: 3, y: 1, w: 2, h: 1, g: 4, paras: [{ t: "Hi" }] },
    { id: "oaaaaaa3", k: "shape", p: "line", x: 2, y: 1.5, w: 1, h: 0, j1: { id: "oaaaaaa1", d: 3 }, j2: { id: "ozzzzzz9", d: 1 } }], FR = C.fresh(FR0);
  check(FR.length === 3 && FR.every((q, i) => q.id !== FR0[i].id && /^o[a-z0-9]{7}$/.test(q.id)) && J(FR[0].on.things) === J([FR[1].id]) && J(FR[2].j1) === J({ id: FR[0].id, d: 3 }) && !FR[2].j2 && FR[0].g === 1 && FR[1].g === 1 && FR0[0].id === "oaaaaaa1" && J(FR0[0].on.things) === J(["oaaaaaa2", "ozzzzzz9"]),
    "fresh: things copied together get ids of their own; a click and a line's joined end name the copies (what was not copied goes); a group is numbered anew; what was given is unchanged", J(FR));
  // a template's picture to choose (a part with no picture yet, its hint words `ph`) is a place for a picture on the slide (step S15)
  const PP = C.carry.slide([{ id: "kp1", type: "kpi", form: "text", kind: "pic", title: "", note: "A picture.", size: "w6", ph: 1 }, { id: "kp2", type: "kpi", form: "text", kind: "pic", title: "", note: "", size: "w6" }], { name: NM }).objs;
  check(PP.length === 1 && PP[0].k === "pic" && PP[0].ph === 1 && !PP[0].src && C.unfilled(PP[0]), "carry.slide: a template's picture to choose is a place for a picture; a picture part with neither a picture nor hint words gives nothing", J(PP));
  const A1 = { x: 0.5, y: 1.28, w: 9, h: 3.77 }, A2 = { x: 1, y: 2, w: 4.5, h: 3 }, IN = [{ id: "oa", k: "text", x: 0.5, y: 1.28, w: 9, h: 1 }, { id: "ob", k: "text", x: 5, y: 3, w: 4.5, h: 2.05 }];
  const RH = C.rehome(IN, A1, A2, { w: 10, h: 5.63 }), RO = C.rehome([{ id: "oc", k: "shape", p: "rect", x: -3, y: 0, w: 4, h: 1 }, { id: "od", k: "text", x: 9.5, y: 5.5, w: 4, h: 2 }], A1, A2, { w: 7.5, h: 5.63 });
  check(RH[0].x === 1 && RH[0].y === 2 && near(RH[0].w, 4.5) && near(RH[0].h, 0.5) && near(RH[1].x, 3.25) && near(RH[1].y, 2.86) && near(RH[1].w, 2.25) && IN[0].w === 9
    && RO[0].x === -2 && RO[0].w === 4 && RO[1].x === 5.5 && near(RO[1].y, 4.63) && J(C.rehome(IN, A1, A1)) === J(IN) && C.rehome(null, A1, A2).length === 0 && J(C.rehome(IN, null, A2)) === J(IN),
    "rehome: things that stand inside the old place for content move into the new one in proportion (never larger); when one stands outside, each keeps its place and is only kept on the slide; what went in is not changed", J([RH, RO]));
  const L4 = [{ id: "o1", k: "text", x: 5, y: 3, w: 1, h: 1 }, { id: "o2", k: "text", x: 0.5, y: 1.3, w: 1, h: 1, rot: 20 }, { id: "o3", k: "pic", x: 0.5, y: 3, w: 2, h: 1, lock: 1 }, { id: "o4", k: "text", x: 5, y: 1.3, w: 1, h: 1 }];
  const L2 = C.lay(L4, A1, "2"), LB = C.lay(L4, A1, "big"), L1 = C.lay(L4, A1, "1"), L3 = C.lay(L4, A1, "3"), g0 = 0.12, by = (l, id) => l.filter((o) => o.id === id)[0];
  check(J(L2.map((o) => o.id)) === J(["o1", "o2", "o3", "o4"]) && by(L2, "o2").x === 0.5 && by(L2, "o2").y === 1.28 && near(by(L2, "o2").w, (9 - g0) / 2) && !("rot" in by(L2, "o2")) && near(by(L2, "o4").x, 0.5 + (9 - g0) / 2 + g0) && by(L2, "o4").y === 1.28
    && near(by(L2, "o1").y, 1.28 + (3.77 - g0) / 2 + g0) && near(by(L2, "o3").w / by(L2, "o3").h, 2) && by(L2, "o3").h <= (3.77 - g0) / 2 + 0.011
    && near(by(LB, "o2").h, 3.77) && near(by(LB, "o2").w, (9 - g0) * 2 / 3) && near(by(LB, "o4").x, 0.5 + (9 - g0) * 2 / 3 + g0) && near(by(L1, "o2").w, 9) && near(by(L3, "o2").w, (9 - 2 * g0) / 3) && inM(L1) && inM(L2) && inM(L3) && inM(LB) && L4[1].rot === 20,
    "lay: one, two or three columns, or a large one with the rest beside it, in reading order inside the place for content; a thing that keeps its shape stands in the middle of its cell; the order of the layers and what went in stay", J([L2, LB]));
  const RM0 = C.room([], HO), RM1 = C.room([{ id: "o1", k: "text", x: 0.5, y: 1.28, w: 9, h: 1 }], HO), RM2 = C.room([{ id: "o1", k: "text", x: 0.5, y: 1.28, w: 9, h: 3.5 }], HO), RM3 = C.room([{ id: "o1", k: "shape", x: -4, y: 0, w: 3, h: 5.6 }], HO);
  check(RM0.area.y === M0.y && near(RM0.area.h, M0.h) && !RM0.over && near(RM1.area.y, M0.y + 1 + g0) && near(RM1.area.y + RM1.area.h, M0.y + M0.h) && !RM1.over && RM2.over === true && near(RM2.area.y, M0.y + M0.h * 2 / 3) && near(RM2.area.h, M0.h / 3) && near(RM3.area.h, M0.h) && !RM3.over,
    "room: a thing put on a slide goes under the lowest thing in the place for content while 0.8 inches or more are left, else into its lower third, over what is there; what stands beside the place for content is not counted", J([RM0, RM1, RM2, RM3]));
  // ---- plan step S12c: a layout's places and a slide's own ground picture (the seven layouts were deleted by round step R4)
  {
    const role = (o) => ((o.paras || [])[0] || {}).r || "";
    check(typeof C.layout === "undefined" && typeof C.LAYOUTS === "undefined" && typeof C.sampled === "undefined", "R4: the seven layouts and their sample drawing are out of the canvas (the owner's observation 39)", "");
    const U = C.unfilled, p0 = { id: "o1", k: "text", ph: 1, x: 1, y: 2, w: 3, h: 1, paras: [{ t: "", r: "b" }] }, p1 = { id: "o2", k: "pic", ph: 1, x: 5, y: 2, w: 3, h: 2 };
    const R0 = C.resolve(HO, { title: "T", objs: [p0, p1, { id: "o3", k: "text", x: 1, y: 4, w: 3, h: 0.5, paras: [{ t: "Kept" }] }] }), R1 = C.resolve(HO, { title: "T", objs: [p0, p1] }, { editor: 1 });
    const own0 = (r) => r.objs.filter((o) => o.of !== "theme").map((o) => o.id).join();
    check(U(p0) && U(p1) && !U(Object.assign({}, p0, { paras: [{ t: "A point", r: "b" }] })) && !U(Object.assign({}, p0, { ph: 0 })) && !U(Object.assign({}, p1, { src: PNG })) && !U({ k: "shape", ph: 1 }) && !U(null)
      && own0(R0) === "o3" && own0(R1) === "o1,o2",
      "S12c: a layout's place that holds nothing yet is a text with no words or a picture with no file, each marked; it is left out of what a slide shows (read, presented, drawn small, written to a file) and kept only for the editing screen", J([own0(R0), own0(R1)]));
    const big = "data:image/png;base64," + "A".repeat(C.LIMITS.src), PK = (pic) => S({ v: 1, slides: { lay00001: { objs: [], pic } } }).slides.lay00001;
    const k1 = PK({ src: PNG, fit: "tile", a: 40, w: 200.4, h: 120 }), k2 = PK({ src: PNG, fit: "sideways", a: 400, w: 9 }), bad3 = [PK({ src: "javascript:alert(1)" }), PK({ src: "data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=" }), PK({ src: big }), PK("x"), PK({ fit: "fill" })];
    const RP = C.resolve(HO, { title: "T", objs: [], pic: k1.pic }), RB = C.resolve(HO, { title: "T", objs: [], bg: "#102030" });
    check(J(k1.pic) === J({ src: PNG, fit: "tile", a: 40, w: 200, h: 120 }) && J(k2.pic) === J({ src: PNG, fit: "fill", a: 95 }) && bad3.every((c) => !("pic" in c))
      && RP.ground.pic.src === PNG && RP.ground.pic.fit === "tile" && RP.ground.pic.a === 40 && !(RB.ground.pic && RB.ground.pic.src)
      && C.framed(undefined, {}) === true && C.framed(undefined, { pic: k1.pic }) === false && C.framed(undefined, { bg: "#102030" }) === C.framed(undefined, {}),
      "S12c: a slide's own ground picture is kept as values (its picture inside the slide, Fill unless said, a transparency of 95 at most, its size whole); what is no picture, an SVG or one too long is dropped; it is the ground a slide shows, and such a slide brings its own frame while presenting", J([k1.pic && k1.pic.fit, k2.pic, bad3.map((c) => "pic" in c)]));
    const RMp = C.room([p0, p1], HO), TFp = C.toFlow([p0, p1, { id: "o3", k: "text", x: 1, y: 4, w: 3, h: 0.5, paras: [{ t: "Kept" }] }], HO);
    check(RMp.area.y === M0.y && near(RMp.area.h, M0.h) && !RMp.over && TFp.items.length === 1 && TFp.left === 0,
      "S12c: an empty place takes no room (a thing put on the slide stands at the top of the place for content) and is no tile when the slide is read as tiles again", J([RMp.area, TFp.left]));
  }
  }
  }
  // ---- plan step S12d: a presentation's own cover and closing are canvases of its own record, each cleaned by the rule of a theme's
  // cover and closing page (the shell keeps beside it the theme it came from and whether it was deleted: templates/shell.js, dkEndClean)
  {
    const page = (w, p) => { const d = {}; d[w] = p; return (T(d) || {})[w] || null; }, g0 = good();
    const cv = page("cover", g0.cover), cl = page("closing", g0.closing);
    check(same(cv, g0.cover) && same(cl, g0.closing) && J(page("cover", cv)) === J(cv),
      "S12d: a presentation's cover and closing pass the rule of a theme's cover and closing page as they went in (a title and a presenter's line typed, a logo box, a file's things with the page designed aside, its ground and picture, its transition), and cleaning them again changes nothing", J(cv).slice(0, 300));
    const hostile = { objs: [
      { id: "title", k: "title", x: 0.6, y: 1.8, w: 8.8, h: 0.9, role: "title", t: "<img src=x onerror=alert(1)>Board pack" },
      { id: "o0000aaa", k: "text", x: 0.6, y: 3.6, w: 6, h: 0.4, role: "by", paras: [{ t: "Jane\u0000 Doe", onclick: "alert(1)" }], to: "chargeback", memo: "A note", ph: 1 },
      { id: "o0000aab", k: "pic", x: 1, y: 1, w: 2, h: 2, src: PNG },
      { id: "o0000aac", k: "pic", x: 1, y: 1, w: 2, h: 2, p: 2, src: "javascript:alert(1)" },
      { id: "o0000aad", k: "table", x: 1, y: 1, w: 4, h: 1, rows: [[{ t: "a" }]] },
      { id: "o0000aae", k: "chart", x: 1, y: 1, w: 4, h: 2, from: "chargeback", std: "cb-month" },
      { id: "o0000aaf", k: "main", x: 0.5, y: 1.3, w: 9, h: 3.7 },
      { id: "o0000aag", k: "text", x: 1, y: 4, w: 3, h: 0.4, role: "owner", paras: [{ t: "Kept as a text" }] },
      { id: "o0000aah", k: "logo", x: 8, y: 5, w: 1, h: 0.4, lg: 99 }],
      ground: { c: "url(javascript:alert(1))", pic: { fit: "sideways", a: 400, p: 99, src: PNG } }, made: "painted", changed: "yes", move: { m: "<script>", d: "zz", s: 99 }, th: "tnight01", off: 1, script: "alert(1)" };
    const h = page("cover", hostile), kinds = h.objs.map((o) => o.k).join(), byId = (id) => h.objs.filter((o) => o.id === id)[0] || {};
    check(kinds === "title,text,pic,text,logo" && !/onerror|onclick|javascript|script|alert/.test(J(h).replace("<img src=x onerror=alert(1)>", "")) && byId("title").t.indexOf("Board pack") > 0 && !byId("o0000aaa").to && !byId("o0000aaa").memo && !byId("o0000aaa").ph
      && byId("o0000aac").p === 2 && !byId("o0000aac").src && !byId("o0000aag").role && !h.made && !h.move && !("th" in h) && h.off === 1 && !("script" in h) && !(h.ground && h.ground.c) && (!h.ground || !h.ground.pic || (h.ground.pic.fit === "fill" && h.ground.pic.a <= 95 && !h.ground.pic.src && (h.ground.pic.p === undefined || h.ground.pic.p < C.LIMITS.pics))) && byId("o0000aah").lg < 8,
      "S12d: a hostile cover is cleaned as a theme's page is: its words are plain letters (drawn as text, never markup), a picture kept inside the page, a table, a chart and a main area are dropped (a cover holds none), a picture and a logo name the theme's by a place it has, where a thing leads and its note go, a role that is none goes, a way of making it and a transition that are none go, a page deleted stays deleted (round step R5: a theme's page may be none), and nothing the rule does not know stays", J(h).slice(0, 700));
    const many = page("closing", { objs: Array.from({ length: 200 }, (_, i) => ({ k: "shape", p: "rect", x: i / 100, y: 0, w: 1, h: 1 })) });
    check(many.objs.length === C.LIMITS.objs && page("cover", null) === null && page("cover", "x") === null && page("closing", []) === null,
      "S12d: a cover or a closing holds at most " + C.LIMITS.objs + " things, and what is no page is none", String(many.objs.length));
  }
  // ---- plan step S6b: smart guides and same-size snapping are one rule on plain boxes (PORTAL.canvas.snap). It is told the box that
  // moves or is sized and what stands round it; it says where the box goes and what to draw, and knows nothing of what the boxes are
  {
    const near = (a, b) => Math.abs(a - b) < 1e-6, page = { x: 0, y: 0, w: 10, h: 5.625 }, area = { x: 0.5, y: 1.28, w: 9, h: 3.77 };
    const A = { x: 1.23, y: 1.5, w: 2, h: 1 }, B = { x: 6.4, y: 3.1, w: 1.37, h: 0.83 }, R = 0.06;
    const ask = (d) => C.snap(Object.assign({ others: [A, B], frames: [page, area], reach: R, grid: 0.1 }, d));
    const gx = (r, at) => r.guides.filter((g) => g.axis === "x" && near(g.at, at))[0], gy = (r, at) => r.guides.filter((g) => g.axis === "y" && near(g.at, at))[0];
    // lining up: an edge with an edge, the middle with the slide's, an edge with the main area's; the line runs through what shares it
    const e1 = ask({ op: "move", box: { x: 1.26, y: 3.52, w: 1, h: 0.6 } }), l1 = gx(e1, 1.23);
    check(near(e1.x, 1.23) && e1.by.x === "line" && l1 && near(l1.from, 1.5) && near(l1.to, e1.y + 0.6),
      "S6b: a box moved near another's left edge meets it exactly (a place off the tenth of an inch), and the line runs from the top of the one to the foot of the other", J(e1));
    const e2 = ask({ op: "move", box: { x: 4.47, y: 4.63, w: 1, h: 0.4 } }), l2 = gx(e2, 5);
    check(near(e2.x, 4.5) && l2 && near(l2.from, 0) && near(l2.to, 5.625) && near(e2.y, 4.65) && gy(e2, 5.05) && near(gy(e2, 5.05).from, 0.5) && near(gy(e2, 5.05).to, 9.5),
      "S6b: its middle meets the middle of the page (the line runs the page's whole height) and its foot the foot of the main area (the line runs the area's width)", J(e2));
    const e3 = ask({ op: "move", box: { x: 3.27, y: 0.31, w: 0.5, h: 0.5 } });
    check(near(e3.x, 3.23) && e3.by.x === "line" && near(e3.y, 0.3) && e3.by.y === "grid" && !e3.guides.some((g) => g.axis === "y"),
      "S6b: the nearest line wins on an axis (the right edge of the other, 0.04 away, before the tenth of an inch); with no line in reach the tenth of an inch holds and nothing is drawn on that axis", J(e3));
    const two = C.snap({ op: "move", box: { x: 2.03, y: 3, w: 1, h: 1 }, others: [{ x: 2, y: 0, w: 1, h: 1 }, { x: 2.05, y: 5, w: 1, h: 1 }], reach: R, grid: 0.1 });
    check(near(two.x, 2.05) && two.guides.filter((g) => g.axis === "x").length === 3 && !two.guides.some((g) => g.axis === "x" && near(g.at, 2)),
      "S6b: of two lines in reach the nearer one holds the box (its edges and its middle then share three lines with that box, none with the other)", J(two));
    const gr = ask({ op: "move", box: { x: 8.13, y: 0.37, w: 0.3, h: 0.3 }, base: { x: 0.02, y: 0 } }), free = ask({ op: "move", box: { x: 1.2567, y: 3.5234, w: 1, h: 0.6 }, reach: 0, grid: 0.01 });
    check(near(gr.x, 8.12) && near(gr.y, 0.4) && near(free.x, 1.26) && near(free.y, 3.52) && !free.guides.length && free.by.x === "grid",
      "S6b: the grid starts where it is said to (a turned thing's own place stays on the tenth of an inch); with no reach nothing is lined up: the box goes where the pointer has it, to the step given", J([gr, free]));
    // equal spacing, in a row and in a column: against the two nearest on one side, or the nearest on each side
    const P = { x: 1, y: 1, w: 1.03, h: 1 }, Q = { x: 2.6, y: 1.1, w: 1, h: 1 }, row = C.snap({ op: "move", box: { x: 4.2, y: 1.52, w: 1, h: 1 }, others: [P, Q], frames: [page], reach: R, grid: 0.1 });
    check(near(row.x, 4.17) && row.by.x === "gap" && row.gaps.length === 2 && row.gaps.every((g) => g.axis === "x" && near(g.to - g.from, 0.57)) && near(row.gaps[0].from, 2.03) && near(row.gaps[1].to, 4.17) && near(row.gaps[0].at, row.gaps[1].at),
      "S6b: a box moved to the end of a row stands as far from the last as that one is from the one before (0.57, off the tenth of an inch), and two arrows of one length lie in the gaps, on one line", J(row));
    const mid = C.snap({ op: "move", box: { x: 2.33, y: 1.2, w: 0.4, h: 0.4 }, others: [P, { x: 3, y: 1, w: 1, h: 1 }], reach: R, grid: 0.1 });
    check(near(mid.x, 2.315) && mid.by.x === "gap" && mid.gaps.length === 2 && near(mid.gaps[0].to - mid.gaps[0].from, mid.gaps[1].to - mid.gaps[1].from),
      "S6b: a box between two others stands in the middle of the room between them, an arrow on each side", J(mid));
    const col = C.snap({ op: "move", box: { x: 1.42, y: 3.8, w: 0.5, h: 0.5 }, others: [{ x: 1, y: 0.5, w: 1, h: 1 }, { x: 1.1, y: 1.83, w: 1, h: 1.6 }], reach: R, grid: 0.1 });
    check(near(col.y, 3.76) && col.by.y === "gap" && col.gaps.length === 2 && col.gaps.every((g) => g.axis === "y" && near(g.to - g.from, 0.33)),
      "S6b: the same in a column: the box stands under the last as far as that one stands under the one before", J(col));
    const lone = C.snap({ op: "move", box: { x: 4.2, y: 3.52, w: 1, h: 1 }, others: [P, Q], reach: R, grid: 0.1 });
    check(near(lone.x, 4.2) && !lone.gaps.length, "S6b: a box that stands in no row with the others is not spaced against them", J(lone));
    // the same size while sizing, each axis by itself; the side its handle moves meets a line; the nearest wins, a line before a size as near
    const s1 = ask({ op: "size", edges: "e", box: { x: 4, y: 0.2, w: 1.4, h: 0.5 }, base: { x: 4, y: 0.2 } });
    check(near(s1.w, 1.37) && near(s1.x, 4) && near(s1.h, 0.5) && s1.by.x === "size" && J(s1.sizes) === J([{ axis: "w", size: 1.37, of: [1] }]),
      "S6b: a box sized by its right side becomes as wide as another (1.37, off the tenth of an inch): the mark names that box, its other side and its height stay", J(s1));
    const s2 = ask({ op: "size", edges: "nw", box: { x: 3.59, y: 0.38, w: 1.41, h: 0.82 }, base: { x: 3.6, y: 0.4 } });
    check(near(s2.w, 1.37) && near(s2.x, 3.63) && near(s2.h, 0.83) && near(s2.y, 0.37) && s2.sizes.length === 2 && s2.sizes[1].axis === "h" && J(s2.sizes[1].of) === J([1]),
      "S6b: by its upper left corner it takes the other's width and height at once, the corner across where it was", J(s2));
    const s3 = ask({ op: "size", edges: "e", box: { x: 0.2, y: 0.2, w: 1.01, h: 0.5 }, base: { x: 0.2, y: 0.2 } });
    check(near(s3.w, 1.03) && s3.by.x === "line" && gx(s3, 1.23) && !s3.sizes.length,
      "S6b: the side a handle moves meets another's edge (the nearest in reach), and the line is drawn", J(s3));
    const s4 = ask({ op: "size", edges: "s", box: { x: 4, y: 0.2, w: 1, h: 0.31 }, base: { x: 4, y: 0.2 }, least: [0.05, 0.05] }), s5 = ask({ op: "size", edges: "se", box: { x: 4, y: 0.2, w: 0.01, h: 0.01 }, base: { x: 4, y: 0.2 }, least: [0.3, 0.2] });
    check(near(s4.h, 0.3) && s4.by.y === "grid" && near(s4.w, 1) && !s4.sizes.length && near(s5.w, 0.3) && near(s5.h, 0.2),
      "S6b: with nothing in reach the sized side stands on the tenth of an inch, counted from where the box began; a box is never smaller than it may be", J([s4, s5]));
    const s6 = ask({ op: "size", edges: "se", box: { x: 4, y: 0.2, w: 1.4, h: 0.4 }, base: { x: 4, y: 0.2 }, ratio: 2 }), s7 = ask({ op: "size", edges: "e", box: { x: 4, y: 0.2, w: 1.4, h: 0.5 }, base: { x: 4, y: 0.2 }, match: false });
    check(near(s6.w, 1.37) && near(s6.h, 0.685) && s6.sizes.length === 1 && near(s7.w, 1.4) && !s7.sizes.length,
      "S6b: a box that keeps its shape takes the other's width and its height follows; one that is not to be sized as the others (a line) is not", J([s6, s7]));
    // a box that keeps its shape, pulled to nothing or past the corner across: the least it may be, its shape kept, the corner across where it was
    const s9 = ask({ op: "size", edges: "se", box: { x: 4, y: 0.2, w: 0, h: 0 }, base: { x: 4, y: 0.2 }, least: [0.05, 0.05], ratio: 2 }), s10 = ask({ op: "size", edges: "nw", box: { x: 5.37, y: 0.86, w: 0, h: 0 }, base: { x: 4, y: 0.2 }, least: [0.3, 0.1], ratio: 1.5 }),
      s11 = ask({ op: "size", edges: "se", box: { x: 4, y: 0.2, w: 0.02, h: 0.03 }, base: { x: 4, y: 0.2 }, least: [0.05, 0.05], ratio: 2 }), s12 = ask({ op: "size", edges: "se", box: { x: 4, y: 0.2, w: 0, h: 0 }, ratio: 1 });
    check(near(s9.w, 0.1) && near(s9.h, 0.05) && near(s9.x, 4) && near(s9.y, 0.2) && near(s10.w, 0.3) && near(s10.h, 0.2) && near(s10.x + s10.w, 5.37) && near(s10.y + s10.h, 0.86) && near(s11.w, 0.1) && near(s11.h, 0.05) && s12.w === 0 && s12.h === 0,
      "S6b: a box that keeps its shape is never smaller than it may be, its shape kept, also when it is pulled to nothing or past the corner across (the corner across stays); with no least said it may be nothing", J([s9, s10, s11, s12]));
    const s8 = C.snap({ op: "size", edges: "e", box: { x: 0, y: 0, w: 1.4, h: 0.5 }, others: [{ w: 2, h: 1 }, { w: 1.37, h: 0.83 }], reach: R, grid: 0.1 });
    check(near(s8.w, 1.37) && J(s8.sizes[0].of) === J([1]) && !s8.guides.length, "S6b: a box with no place is only sized as (a turned thing, in its own frame)", J(s8));
    // a group, or several things: the box round them all is the box; what is no box is passed over
    const round = { x: 0.8, y: 3.4, w: 2.2, h: 1.1 }, grp = ask({ op: "move", box: { x: round.x + 0.4, y: round.y, w: round.w, h: round.h } });
    check(near(grp.x, 1.23) && gx(grp, 1.23), "S6b: several things move as one by the box round them all: its edge meets the line", J(grp));
    const junk = [C.snap(null), C.snap({ op: "size", box: { x: "a" } }), C.snap({ op: "move", box: { x: 1, y: 1, w: 1, h: 1 }, others: [null, 3, { w: "x" }, { x: NaN, y: 1, w: 1, h: 1 }], frames: "no", reach: R })];
    check(junk.every((r) => r && Array.isArray(r.guides) && Array.isArray(r.gaps) && Array.isArray(r.sizes) && [r.x, r.y, r.w, r.h].every((v) => typeof v === "number" && isFinite(v))) && near(junk[2].x, 1),
      "S6b: what is no box is passed over and nothing fails (no description, a place that is no number, others that are none)", J(junk));
  }
  // ---- plan step S6c: lines that stay joined (the owner's observation 24b, "Stay joined, follow"). What is kept: each end of a line
  // may name a thing of its own canvas and one of its four dots (`j1`, `j2`), an elbow or a curve the way it takes (`way`); and one
  // rule on plain boxes and points (PORTAL.canvas.join) for the dots, the dot an end would join, a line's place and the lines
  // brought along. The store's strict copy cleans the same documents the same way (tools/check-store.mjs, on this file's corpus)
  {
    const near = (a, b) => Math.abs(a - b) < 1e-6, sh = (id, x, y, w, h, o) => Object.assign({ id, k: "shape", p: "rect", x, y, w, h }, o || {});
    const ln = (id, p, o) => Object.assign({ id, k: "shape", p, x: 3, y: 1.5, w: 2, h: 1.5 }, o || {});
    const A = sh("o00000aa", 1, 1, 2, 1), B = sh("o00000bb", 5, 3, 2, 1);
    // the model: a join holds while the thing it names stands on the same canvas and may hold a line's end
    const theme = (objs) => T({ v: 2, main: { objs } }).main.objs, byId = (L, id) => L.filter((q) => q.id === id)[0];
    const L1 = theme([A, B, { id: "title", k: "title", x: 0.5, y: 0.4, w: 9, h: 0.4 }, { id: "o00000lg", k: "logo", x: 8, y: 5, w: 1, h: 0.4, lg: -1 }, { id: "o00000bx", k: "box", x: 6, y: 1, w: 3, h: 1.5 }, { id: "o00000tx", k: "text", x: 1, y: 3, w: 2, h: 1, paras: [{ t: "Words" }] },
      ln("o0000l01", "line", { j1: { id: "o00000aa", d: 3 }, j2: { id: "o00000bb", d: 1 } }), ln("o0000l02", "elbow", { j1: { id: "o00000aa", d: 2 }, j2: { id: "o00000tx", d: 0 }, way: "v" }),
      ln("o0000l03", "curve", { j1: { id: "o00000bx", d: 1 }, way: "hv" }), ln("o0000l04", "arrow", { j1: { id: "title", d: 2 }, j2: { id: "o00000lg", d: 0 }, way: "v" }),
      ln("o0000l05", "line", { j1: { id: "o0000l01", d: 0 }, j2: { id: "o0000l05", d: 0 } }), ln("o0000l06", "line", { j1: { id: "o00000zz", d: 1 }, j2: { id: "o00000aa", d: 4 } }),
      ln("o0000l07", "elbow", { j1: { id: "o00000aa", d: "1" }, j2: { id: "o00000bb", d: 1.5 }, way: "sideways" }), sh("o00000cc", 1, 4, 1, 1, { j1: { id: "o00000aa", d: 0 }, way: "v" })]);
    check(J(byId(L1, "o0000l01").j1) === J({ id: "o00000aa", d: 3 }) && J(byId(L1, "o0000l01").j2) === J({ id: "o00000bb", d: 1 }) && !("way" in byId(L1, "o0000l01"))
      && byId(L1, "o0000l02").way === "v" && byId(L1, "o0000l02").j2.id === "o00000tx" && byId(L1, "o0000l03").way === "hv" && byId(L1, "o0000l03").j1.id === "o00000bx" && !byId(L1, "o0000l03").j2,
      "S6c: a line keeps what its ends are joined to (a thing of its canvas by its id and one of its four dots): a shape, a text, a place for content; an elbow and a curve keep their way, a straight line has none", J(L1.filter((q) => /^o0000l0[123]$/.test(q.id))));
    check(["o0000l04", "o0000l05", "o0000l06", "o0000l07"].every((id) => { const q = byId(L1, id); return q && !q.j1 && !q.j2 && !q.way; }) && !("j1" in byId(L1, "o00000cc")) && !("way" in byId(L1, "o00000cc")),
      "S6c: a join is dropped when the thing it names may hold no line's end (the title, a logo box, another line, the line itself), is not on the canvas, or the dot is none of the four; a way that is none is dropped; only a line keeps either", J(L1.filter((q) => /^o0000l0[4567]$/.test(q.id))));
    // a line with a joined end is as long as its things stand apart: kept however short; freed, a line too short to be one is left out
    const L2 = theme([A, sh("o00000dd", 3, 1, 2, 1), Object.assign(ln("o0000l08", "line", { j1: { id: "o00000aa", d: 3 }, j2: { id: "o00000dd", d: 1 } }), { x: 3, y: 1.5, w: 0, h: 0 }),
      Object.assign(ln("o0000l09", "line", { j1: { id: "o00000zz", d: 3 } }), { x: 3, y: 1.5, w: 0.01, h: 0.01 }), Object.assign(ln("o0000l10", "line", {}), { x: 3, y: 1.5, w: 0.02, h: 0.02 })]);
    check(byId(L2, "o0000l08") && byId(L2, "o0000l08").w === 0 && byId(L2, "o0000l08").h === 0 && !byId(L2, "o0000l09") && !byId(L2, "o0000l10") && J(theme(L2)) === J(L2),
      "S6c: a line joined at both ends between two things that touch is kept though it has no length; one whose thing is gone is a free line again, and left out when it is shorter than a line may be; cleaned again, nothing changes", J(L2.map((q) => q.id)));
    // a slide of one's own: its own things, a table among them; a join never reaches a thing of another slide or the theme's parts
    const SL = S({ v: 1, slides: { s1a2b3: { objs: [{ id: "o00000t1", k: "table", x: 1, y: 1, w: 4, h: 1, rows: [[{ t: "a" }]] }, { id: "o00000p1", k: "chart", x: 5, y: 3, w: 3, h: 2, from: "people", std: "pe-x" },
      ln("o0000l11", "curve", { j1: { id: "o00000t1", d: 2 }, j2: { id: "o00000p1", d: 0 } }), ln("o0000l12", "line", { j1: { id: "o00000aa", d: 0 } })],
      own: { o00000th: Object.assign(ln("x", "elbow", { j1: { id: "o00000aa", d: 3 }, way: "v" }), { id: undefined }) } }, s9z8y7: { objs: [A] } } }).slides.s1a2b3;
    check(J(byId(SL.objs, "o0000l11").j1) === J({ id: "o00000t1", d: 2 }) && J(byId(SL.objs, "o0000l11").j2) === J({ id: "o00000p1", d: 0 }) && !byId(SL.objs, "o0000l12").j1 && J(SL.own.o00000th.j1) === J({ id: "o00000aa", d: 3 }) && SL.own.o00000th.way === "v",
      "S6c and S14: on a slide a line joins the slide's own things (a table and a live chart too: decision 550), never a thing of another slide; a theme's line as a slide changed it keeps the joins it names (the theme's own parts)", J(SL));
    // the shapes' gallery and their outlines: a curved connector beside the elbow, each way a line that bends may take, its heads the way its ends run
    const lines = C.SHAPES.filter((f) => f[0] === "Lines and arrows")[0][1].map((x) => x[0]), gh = (k, way) => C.geom(k, 100, 40, { way, a1: "tri", a2: "tri" }), g = (k, way) => C.geom(k, 100, 40, { way });
    check(J(lines) === J(["line", "arrow", "elbow", "curve"]) && J(C.LINES) === J(lines) && J(C.BENDS) === J(["elbow", "curve"]) && C.PRESETS.length === 298
      && g("elbow")[0][0] === "M0 0 H50 V40 H100" && g("elbow", "v")[0][0] === "M0 0 V20 H100 V40" && g("elbow", "hv")[0][0] === "M0 0 H100 V40" && g("elbow", "vh")[0][0] === "M0 0 V40 H100" && g("elbow", "zz")[0][0] === g("elbow")[0][0]
      && g("curve")[0][0] === "M0 0 C25 0 50 10 50 20 C50 30 75 40 100 40" && g("curve", "v")[0][0] === "M0 0 C0 10 25 20 50 20 C75 20 100 30 100 40" && /^M0 0 C[\d.]+ 0 100 [\d.]+ 100 40$/.test(g("curve", "hv")[0][0]) && /^M0 0 C0 [\d.]+ [\d.]+ 40 100 40$/.test(g("curve", "vh")[0][0])
      && g("line", "v")[0][0] === "M0 0 L100 40" && gh("elbow", "v").length === 3 && /^M100 40 L98\.5 37 L101\.5 37 Z$/.test(gh("elbow", "v")[2][0]) && /^M0 0 L1\.5 3 L-1\.5 3 Z$/.test(gh("elbow", "v")[1][0]) && /^M100 40 L97 41\.5 L97 38\.5 Z$/.test(gh("curve", "vh")[2][0]),
      "S6c: the gallery holds a curved connector beside the elbow (172 presets since plan step SH1); an elbow and a curve are drawn each way they may take (across, down in the middle, across: the presentation format's own; down first; one bend, across then down or down then across), a head pointing the way its end runs; a straight line has no way", J([lines, gh("elbow", "v"), g("curve", "hv")]));
    // what may hold a line's end
    check(C.joins(A) && C.joins({ k: "text" }) && C.joins({ k: "pic" }) && C.joins({ k: "icon" }) && C.joins({ k: "table" }) && C.joins({ k: "box" }) && C.joins({ k: "chart" }) && !C.joins({ k: "shape", p: "elbow" }) && !C.joins({ k: "shape", p: "curve" })
      && ["title", "subtitle", "num", "logo", "main", "page", "art"].every((k) => !C.joins({ k })) && !C.joins(null) && !C.joins("x"),
      "S6c and S14: a shape that is no line, a text, a picture, an icon, a table, a place for content and a live chart may hold a line's end; the title, the subtitle, the page number, a logo box, the main area, a page's own content and a line may not");
    // a chart on a slide keeps its own colours (plan step S14): its marks' and the others' (a theme's token or a colour picked), the
    // others' transparency apart from the 55 per cent it has when none is said; what is no colour is dropped; its view (its months, the
    // members it lights) stays in its description as plain values
    const CH = S({ v: 1, slides: { c1h2a3: { objs: [{ id: "o0000ch1", k: "chart", x: 0.5, y: 1.3, w: 9, h: 3, from: "chargeback", kpi: { form: "columns", m: "amount", dims: ["month"], f: { month: ["2026-08", "2026-09"] }, lit: ["2026-09"] }, c1: "strong", c2: "#abcdef", a2: 40 },
      { id: "o0000ch2", k: "chart", x: 0.5, y: 1.3, w: 9, h: 3, from: "people", std: "pe-x", c1: "red", c2: "none", a2: 55 }] } } }).slides.c1h2a3.objs;
    check(J(byId(CH, "o0000ch1").f) === J({ oa: 40, acc: "strong", oth: "#ABCDEF" }) && !("c1" in byId(CH, "o0000ch1")) && !("f" in byId(CH, "o0000ch2")) && J(byId(CH, "o0000ch1").kpi.lit) === J(["2026-09"]) && J(byId(CH, "o0000ch1").kpi.f.month) === J(["2026-08", "2026-09"])
      && !("c1" in byId(CH, "o0000ch2")) && !("c2" in byId(CH, "o0000ch2")) && !("a2" in byId(CH, "o0000ch2")) && byId(CH, "o0000ch2").std === "pe-x",
      "S14, OL2: a chart on a slide keeps its own colours as values of its look (`acc`, `oth`, `oa`, as a chart tile's; one kept with `c1`, `c2`, `a2` is converted once when read) and the others' transparency where it differs from 55 per cent; what is no colour is dropped; its months and the members it lights stay in its description", J(CH));
    // what a chart keeps by a reader's own words stays on a slide too (step CP1b): a part's colour by its member's name, the order by hand of several groupings together under "*"
    { const own = { form: "columns", m: "m0", dims: ["d0", "d1"], pc: { "Station shop": "#C00000", "=Sales (EUR)": "#112233", Bad: "red" }, tones: { neg: "#C00000" }, sort: "hand", hand: { d2: ["Up north"], "*": ["Hill shop \u00b7 Pens"] }, colors: { "North bay": "#112233" }, ag: { m0: "avg" } }, WANT = Object.assign({}, own, { pc: { "Station shop": "#C00000", "=Sales (EUR)": "#112233" } });
      const o = S({ v: 1, slides: { c1h2a4: { objs: [{ id: "o0000ch3", k: "chart", x: 0.5, y: 1.3, w: 9, h: 3, from: "page-a", kpi: own }] } } }).slides.c1h2a4.objs[0].kpi; const sorted = (x) => J(x, (k, v) => (v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v));
      check(JSON.stringify(Object.keys(o).sort().map((k) => [k, sorted(o[k])])) === JSON.stringify(Object.keys(WANT).sort().map((k) => [k, sorted(WANT[k])])), "CP1b: a chart on a slide keeps the colour of a part named in two words, and its order by hand over several groupings", J(o)); }
    // "Columns" (the Slide panel) gives a line with a joined end no place of its own: it follows its things
    const laid = C.lay([A, B, ln("o0000l13", "line", { j1: { id: "o00000aa", d: 3 }, j2: { id: "o00000bb", d: 1 } })], { x: 0.5, y: 1.3, w: 9, h: 3.7 }, "2");
    check(near(byId(laid, "o00000aa").w, byId(laid, "o00000bb").w) && byId(laid, "o00000aa").w > 4.4 && byId(laid, "o0000l13").x === 3 && byId(laid, "o0000l13").w === 2,
      "S6c: laid out in two columns, two things with a line joined between them take the two columns; the line keeps its place for whoever lays it again from dot to dot", J(laid.map((q) => [q.id, q.x, q.w])));

    // the rule on plain boxes and points
    const a = { x: 1, y: 1, w: 2, h: 1 }, b = { x: 5, y: 3, w: 2, h: 1 }, R = 0.06;
    const da = C.join({ op: "dots", box: a }), dt = C.join({ op: "dots", box: { x: 5, y: 3, w: 2, h: 1, rot: 90 } });
    check(da.length === 4 && J(da.map((p) => [p.d, p.x, p.y])) === J([[0, 2, 1], [1, 1, 1.5], [2, 2, 2], [3, 3, 1.5]]) && J(da.map((p) => p.out)) === J([[0, -1], [-1, 0], [0, 1], [1, 0]]),
      "S6c: the four dots of a box are the middle of its top, of its left side, of its foot and of its right side, in that order (a presentation program's for a rectangle), each with the way a line leaves the box there", J(da));
    check(near(dt[0].x, 6.5) && near(dt[0].y, 3.5) && near(dt[0].out[0], 1) && near(dt[0].out[1], 0) && near(dt[1].x, 6) && near(dt[1].y, 2.5) && near(dt[2].x, 5.5) && near(dt[2].y, 3.5) && near(dt[3].x, 6) && near(dt[3].y, 4.5) && near(dt[3].out[1], 1),
      "S6c: a turned box's dots are turned with it about its middle (a quarter turn: the dot of its top stands at its right and leaves it to the right)", J(dt));
    const n1 = C.join({ op: "near", at: { x: 3.04, y: 1.53 }, boxes: [a, b], reach: R }), n2 = C.join({ op: "near", at: { x: 3.08, y: 1.5 }, boxes: [a, b], reach: R }), n3 = C.join({ op: "near", at: { x: 5.99, y: 2.96 }, boxes: [a, b], reach: R }),
      n4 = C.join({ op: "near", at: { x: 3.04, y: 1.53 }, boxes: [a, b], reach: R, skip: [{ i: 0, d: 3 }] }), n5 = C.join({ op: "near", at: { x: 2.5, y: 1.5 }, boxes: [a, { x: 2.52, y: 1, w: 1, h: 1 }], reach: 1 });
    check(n1 && n1.i === 0 && n1.d === 3 && near(n1.x, 3) && near(n1.y, 1.5) && J(n1.out) === J([1, 0]) && n2 === null && n3 && n3.i === 1 && n3.d === 0 && n4 === null && n5 && n5.i === 1 && n5.d === 1,
      "S6c: an end let go within reach of a dot would join it (the nearest of all the boxes' dots); beyond the reach it joins nothing; a dot that may not be taken (the one the line's other end holds) is passed over", J([n1, n2, n3, n4, n5]));
    const E1 = C.join({ op: "ends", line: { x: 3, y: 1.5, w: 2, h: 1.5 } }), E2 = C.join({ op: "ends", line: { x: 3, y: 1.5, w: 2, h: 1.5, fh: 1 } }), E3 = C.join({ op: "ends", line: { x: 3, y: 1.5, w: 2, h: 1.5, fv: 1 } }), E4 = C.join({ op: "ends", line: { x: 3, y: 2, w: 2, h: 0, rot: 90 } });
    check(J(E1) === J([{ x: 3, y: 1.5 }, { x: 5, y: 3 }]) && J(E2) === J([{ x: 5, y: 1.5 }, { x: 3, y: 3 }]) && J(E3) === J([{ x: 3, y: 3 }, { x: 5, y: 1.5 }]) && near(E4[0].x, 4) && near(E4[0].y, 1) && near(E4[1].x, 4) && near(E4[1].y, 3),
      "S6c: a line's start and its end are two corners of its box: its start on the right when it is flipped across, at the foot when it is flipped up and down; a turned line's ends are turned with it", J([E1, E2, E3, E4]));
    // a line's place from end to end: the box round the two, the corner it starts at, both ends kept to the step; the way a line that bends takes
    const lay = (from, to, o) => C.join(Object.assign({ op: "lay", from, to, step: 0.01 }, o || {}));
    const p1 = lay({ x: 3, y: 1.5 }, { x: 6, y: 3 }), p2 = lay({ x: 6.004, y: 3 }, { x: 3, y: 1.496 }), p3 = lay({ x: 2, y: 2 }, { x: 2, y: 3.5 });
    check(J(p1) === J({ x: 3, y: 1.5, w: 3, h: 1.5, fh: false, fv: false, way: "" }) && J(p2) === J({ x: 3, y: 1.5, w: 3, h: 1.5, fh: true, fv: true, way: "" }) && J(p3) === J({ x: 2, y: 2, w: 0, h: 1.5, fh: false, fv: false, way: "" }),
      "S6c: a line lies in the box round its two ends, flipped across and up and down as its start stands right of or under its end; each end is brought to the step a place is kept to", J([p1, p2, p3]));
    const o = (d) => da[d].out, w = (f, t, way) => lay({ x: 1, y: 1, out: f }, { x: 4, y: 3, out: t }, { bends: true, way }).way;
    check(w(o(3), o(1)) === "" && w(o(2), o(0)) === "v" && w(o(3), o(0)) === "hv" && w(o(2), o(1)) === "vh" && w(o(3), null) === "" && w(null, o(0)) === "v" && w(null, null, "vh") === "vh" && w(null, null) === "" && w(null, null, "x") === ""
      && lay({ x: 1, y: 1, out: o(2) }, { x: 4, y: 3, out: o(0) }).way === "" && w(dt[0].out, o(1)) === "",
      "S6c: a line that bends leaves and arrives square to the sides it is joined at: side to side across (a presentation program's elbow), foot to top down first, a side to a top one bend, a foot to a side one bend the other way; an end joined to nothing follows the other; with neither joined it keeps its way; a turned box's dot counts by where it faces; a straight line has no way");
    // following: the lines whose ends name a box are laid again as the boxes stand now; an end that names none stays where it is
    const fl = (lines, boxes) => C.join({ op: "follow", lines, boxes, step: 0.01 });
    const f0 = fl([{ x: 0, y: 0, w: 1, h: 1, bends: true, from: { i: 0, d: 3 }, to: { i: 1, d: 0 } }], [a, b])[0];
    const f1 = fl([Object.assign({}, f0, { bends: true, from: { i: 0, d: 3 }, to: { i: 1, d: 0 } })], [a, { x: 5.4, y: 3.37, w: 2, h: 1 }])[0];      // the second box moved
    const f2 = fl([Object.assign({}, f0, { bends: true, from: { i: 0, d: 3 }, to: { i: 1, d: 0 } })], [a, { x: 5, y: 3, w: 3, h: 2 }])[0];            // sized
    const f3 = fl([Object.assign({}, f0, { bends: true, from: { i: 0, d: 3 }, to: { i: 1, d: 0 } })], [a, { x: 5, y: 3, w: 2, h: 1, rot: 90 }])[0];   // turned a quarter
    check(J(f0) === J({ x: 3, y: 1.5, w: 3, h: 1.5, fh: false, fv: false, way: "hv" }) && J(f1) === J({ x: 3, y: 1.5, w: 3.4, h: 1.87, fh: false, fv: false, way: "hv" }) && J(f2) === J({ x: 3, y: 1.5, w: 3.5, h: 1.5, fh: false, fv: false, way: "hv" })
      && J(f3) === J({ x: 3, y: 1.5, w: 3.5, h: 2, fh: false, fv: false, way: "", bend: [3.75] }),
      "S6c and R9: a line joined from one box's right dot to another's top dot is laid from dot to dot; when the second box is moved, sized or turned its end goes to the dot's new place (turned a quarter, the dot of its top faces right as the line's start does: the elbow swings out beyond the box, a quarter of an inch, and comes back)", J([f0, f1, f2, f3]));
    // ---- connectors redesigned (round step R9): each form's own sites, routing out of the side and round, the bend as a value, sharp heads
    {
      const dot = (bx, d) => { const p = C.join({ op: "dots", box: bx })[d]; return { x: p.x, y: p.y, out: p.out, box: bx }; }, L9 = (f, t, o) => C.join(Object.assign({ op: "lay", from: f, to: t, bends: true, step: 0.01 }, o || {}));
      const pts = (r) => C.join({ op: "path", line: Object.assign({ bends: true }, r) }).pts.map((q) => [Math.round(q.x * 100) / 100, Math.round(q.y * 100) / 100]);
      const facing = L9(dot(a, 3), dot(b, 1)), same = L9(dot(a, 3), dot(b, 3)), feet = L9(dot(a, 2), dot(b, 2)), four = L9(dot(a, 3), dot(b, 2)), five = L9(dot(a, 1), dot(b, 3)), corner = L9(dot(a, 3), dot(b, 0));
      check(J(facing) === J({ x: 3, y: 1.5, w: 2, h: 2, fh: false, fv: false, way: "" }) && J(pts(facing)) === J([[3, 1.5], [4, 1.5], [4, 3.5], [5, 3.5]]) && corner.way === "hv" && !corner.bend,
        "R9: two dots that face one another: straight out of each side, one bend half way between them (no bend is kept: half way is what a line does by itself); a side to a top ahead of it: one corner", J([facing, corner]));
      check(same.way === "" && J(same.bend) === J([4.25]) && J(pts(same)) === J([[3, 1.5], [7.25, 1.5], [7.25, 3.5], [7, 3.5]]) && feet.way === "v" && J(feet.bend) === J([2.25]) && J(pts(feet)) === J([[2, 2], [2, 4.25], [6, 4.25], [6, 4]]),
        "R9: two dots that face the same way: the line swings out beyond both things (a quarter of an inch past the farther) and comes back in; its bend lies beyond its own box", J([same, feet]));
      check(four.way === "h4" && J(pts(four)) === J([[3, 1.5], [4, 1.5], [4, 4.25], [6, 4.25], [6, 4]]) && five.way === "h5" && J(pts(five)) === J([[1, 1.5], [0.75, 1.5], [0.75, 2.5], [7.25, 2.5], [7.25, 3.5], [7, 3.5]]),
        "R9: a side to a foot that looks away: out, round under the thing and in from below (four parts); a dot whose partner stands behind it: out, back between the two things and in (five parts)", J([pts(four), pts(five)]));
      const inWay = { x: 3.8, y: 1.2, w: 0.4, h: 1.5 }, clear = L9(dot(a, 3), dot(b, 1), { avoid: [inWay] }), cp = pts(clear);
      check(clear.way === "" && clear.bend && (cp[1][0] < 3.8 || cp[1][0] > 4.2), "R9: a thing in the way of the bend half way: the bend stands beside it where there is room", J(clear));
      const hand = C.join({ op: "follow", lines: [Object.assign({}, facing, { bends: true, bend: [0.5], hand: true, from: { i: 0, d: 3 }, to: { i: 1, d: 1 } })], boxes: [a, { x: 7, y: 3, w: 2, h: 1 }], step: 0.01 })[0];
      const lost = C.join({ op: "follow", lines: [Object.assign({}, facing, { bends: true, bend: [0.5], hand: true, from: { i: 0, d: 3 }, to: { i: 1, d: 1 } })], boxes: [a, { x: 5, y: 0, w: 2, h: 1, rot: 180 }], step: 0.01 })[0];
      check(J(hand.bend) === J([1]) && hand.way === "" && lost.way === "" && J(lost.bend) !== J([0.5]),
        "R9: a bend set by hand stands while the line keeps its way, in proportion as the line grows (a quarter of the way stays a quarter); once the line takes another route the rule's own bend is back", J([hand, lost]));
      const moved = C.join({ op: "bend", line: Object.assign({ bends: true }, facing), i: 0, at: { x: 3.4, y: 9 }, step: 0.01 }), ph = C.join({ op: "path", line: Object.assign({ bends: true }, four) }).handles, pf = C.join({ op: "path", line: { x: 3, y: 1, w: 2, h: 2, fh: true, bends: true, way: "" } });
      check(J(moved) === J([0.4]) && ph.length === 2 && ph[0].axis === "x" && ph[1].axis === "y" && near(ph[0].x, 4) && near(ph[0].y, 2.875) && near(ph[1].x, 5) && near(ph[1].y, 4.25) && near(pf.pts[0].x, 5) && near(pf.handles[0].x, 4)
        && C.join({ op: "path", line: Object.assign({ bends: true }, corner) }).handles.length === 0 && C.join({ op: "path", line: { x: 0, y: 0, w: 2, h: 1 } }).pts.length === 2,
        "R9: a line that bends has a handle on the middle of each part a bend moves (one for three parts, two for four, three for five, none for one corner), each with the axis it moves along; a handle dragged gives the bend as a length from the line's start, in the line's own frame (a flipped line's from its right)", J([moved, ph]));
      // found by the step's checker: a side to a top that stands behind and above goes round the far thing, never through it; a head on
      // an end whose last part has no length still has the line stop inside it
      const fa = { x: 1, y: 3, w: 2, h: 1 }, fb = { x: 1.3, y: 0.5, w: 3, h: 1 }, fr = pts(L9(dot(fa, 3), dot(fb, 0))), thru = fr.some((q, i) => i && Math.max(fr[i - 1][0], q[0]) > fb.x + 0.01 && Math.min(fr[i - 1][0], q[0]) < fb.x + fb.w - 0.01 && Math.max(fr[i - 1][1], q[1]) > fb.y + 0.01 && Math.min(fr[i - 1][1], q[1]) < fb.y + fb.h - 0.01);
      check(fr.length === 5 && !thru && C.geom("elbow", 0, 40, { a2: "tri", lw: 2 })[0][0] === "M0 0 H0 V36.4 H0", "R9: a line round a thing that stands over its start runs beyond that thing, not through it; a head on an end whose last part has no length still covers the line's end", J(fr));
      // each form's own sites, in the order a presentation file lists them
      const n9r = (x, y) => Math.abs(x - y) < 0.002, S9 = (p, o) => C.sites(Object.assign({ k: "shape", p, x: 0, y: 0, w: 2, h: 1 }, o || {})), n9 = (p) => S9(p).length;
      check(n9("rect") === 4 && n9("ellipse") === 8 && n9("triangle") === 6 && n9("pentagon") === 5 && n9("hexagon") === 6 && n9("star5") === 5 && n9("star6") === 6 && n9("star8") === 8 && n9("leftRightArrow") === 6 && n9("wedgeRectCallout") === 5 && n9("leftBracket") === 3 && n9("cloud") === 4
        && C.sites({ k: "text" }).length === 4 && C.sites({ k: "pic" }).length === 4 && J(S9("rect").map((q) => [q.x, q.y, q.out])) === J([[0.5, 0, [0, -1]], [0, 0.5, [-1, 0]], [0.5, 1, [0, 1]], [1, 0.5, [1, 0]]])
        && n9r(S9("ellipse")[1].x, 0.1464) && n9r(S9("ellipse")[1].y, 0.1464) && J(S9("triangle")[1]) === J({ x: 0.25, y: 0.5, out: [-1, 0] }) && J(S9("triangle", { fh: 1 })[1]) === J({ x: 0.75, y: 0.5, out: [1, 0] }) && J(S9("triangle", { av: { adj: 0 } })[0]) === J({ x: 0, y: 0, out: [0, -1] })
        && n9r(S9("rightArrow")[0].x, 0.75) && n9r(S9("wedgeRectCallout")[4].y, 1.125),
        "R9: each form has its own connection sites (an oval eight, a triangle six with its apex where its adjustment puts it, a pentagon its five corners, a block arrow the corners of its head, a callout its pointer), flipped with a flipped thing; a thing that is no shape, and a form with no list of its own, the middles of its box's four sides");
      const od = C.join({ op: "dots", box: { x: 1, y: 1, w: 2, h: 2, sites: S9("ellipse", { w: 2, h: 2 }) } }), nr = C.join({ op: "near", at: { x: 1.3, y: 1.3 }, boxes: [{ x: 1, y: 1, w: 2, h: 2, sites: S9("ellipse", { w: 2, h: 2 }) }], reach: 0.06 });
      check(od.length === 8 && n9r(od[1].x, 1.2929) && n9r(od[1].y, 1.2929) && nr && nr.d === 1, "R9: the rule reads a box's own sites as its dots (an oval's upper left one stands on its outline, not on its box's corner), and an end let go near one joins it", J(nr));
      // the model: an end by a site, the ways of four and five parts, the bends and whether by hand; what is none of those is dropped
      const M9 = T({ main: { objs: [A, B, ln("o0000r91", "elbow", { way: "h5", bend: [-0.25, 1, 6.251], hb: 1, j1: { id: "o00000aa", s: 5 }, j2: { id: "o00000bb", d: 3 } }), ln("o0000r92", "curve", { way: "v", bend: [1, 2], j1: { id: "o00000aa", s: 24 } }), ln("o0000r93", "line", { bend: [1], hb: 1 }), ln("o0000r94", "elbow", { way: "hv", bend: [], hb: 1, j1: { id: "o00000aa", s: 1.5 } })] } }).main.objs;
      check(J(byId(M9, "o0000r91").bend) === J([-0.25, 1, 6.25]) && byId(M9, "o0000r91").hb === 1 && byId(M9, "o0000r91").way === "h5" && J(byId(M9, "o0000r91").j1) === J({ id: "o00000aa", s: 5 }) && J(byId(M9, "o0000r91").j2) === J({ id: "o00000bb", d: 3 })
        && !("bend" in byId(M9, "o0000r92")) && !byId(M9, "o0000r92").j1 && !("bend" in byId(M9, "o0000r93")) && !("hb" in byId(M9, "o0000r93")) && !("bend" in byId(M9, "o0000r94")) && !("hb" in byId(M9, "o0000r94")) && !byId(M9, "o0000r94").j1,
        "R9: a line keeps an end by a site of the thing's own (or, kept before, by the middle of a side), a way of four or five parts, its bends (as many as its way has, to a hundredth of an inch) and that they were set by hand; bends that do not fit its way, a site that is none and bends on a straight line are dropped", J(M9.slice(2)));
      // a head ends in a sharp point: the line stops inside a filled head; an open head's strokes meet at the line's end
      const tri = C.geom("arrow", 100, 0, { a2: "tri", lw: 2 }), open = C.geom("arrow", 100, 0, { a2: "arrow", lw: 2 }), both = C.geom("elbow", 100, 40, { a1: "stealth", a2: "tri", lw: 1 }), dia = C.geom("line", 100, 0, { a2: "diamond", lw: 2 }), swing = C.geom("elbow", 100, 40, { bend: [140] }), cu4 = C.geom("curve", 100, 40, { way: "h4", bend: [30, 60] });
      check(tri[0][0] === "M0 0 L96.4 0" && tri[1][0] === "M100 0 L94 3 L94 -3 Z" && tri[1][3] === "head" && open[1][3] === "vee" && open[0][0] === "M0 0 L97.764 0" && /L97\.764 0 L/.test(open[1][0]) && both[0][0] === "M1.5 0 H50 V40 H98.2" && dia[0][0] === "M0 0 L100 0"
        && swing[0][0] === "M0 0 H140 V40 H100" && cu4[0][0] === "M0 0 C15 0 30 15 30 30 C30 45 47.5 60 65 60 C82.5 60 100 50 100 40",
        "R9: a filled head's tip is the line's end and the line stops inside the head (no blunt end shows past the point); an open head is two strokes that meet in a point there; a head that sits on the end (a diamond) leaves the line whole; a bend beyond the box is drawn there; a curve rounds each corner of the same way", J([tri, open, both, cu4]));
    }
    const h0 = fl([{ x: 3, y: 1.5, w: 2, h: 1, fv: 1, to: { i: 0, d: 1 } }], [{ x: 6, y: 0.2, w: 1, h: 1 }])[0], h1 = fl([Object.assign({}, h0, { to: { i: 0, d: 1 } })], [{ x: 6, y: 0.2, w: 1, h: 1 }])[0];
    const h2 = fl([{ x: 3, y: 2, w: 2, h: 0, rot: 90, from: { i: 0, d: 2 } }], [a])[0], none = fl([{ x: 1, y: 1, w: 1, h: 1 }, null, { x: "a" }, { x: 1, y: 1, w: 1, h: 1, from: { i: 9, d: 0 } }, { x: 1, y: 1, w: 1, h: 1, from: { i: 0, d: 7 } }], [a]);
    check(J(h0) === J({ x: 3, y: 0.7, w: 3, h: 1.8, fh: false, fv: true, way: "" }) && J(h1) === J(h0) && J(h2) === J({ x: 2, y: 2, w: 2, h: 1, fh: false, fv: false, way: "" }) && J(none) === J([null, null, null, null, null]),
      "S6c: an end that is joined to nothing stays where it is while the other goes to its dot, and laid again nothing moves; a turned line stands upright from then on, its free end where it was; a line that names no box (or a dot that is none) is not laid", J([h0, h1, h2, none]));
    const junk = [C.join(null), C.join({}), C.join({ op: "dots", box: { x: "a" } }), C.join({ op: "near", at: { x: 1 }, boxes: [a], reach: R }), C.join({ op: "near", at: { x: 1, y: 1 }, boxes: "x", reach: R }), C.join({ op: "near", at: { x: 2, y: 1 }, boxes: [null, 3, { w: "x" }, a] }),
      C.join({ op: "ends", line: 3 }), C.join({ op: "lay", from: { x: 1 }, to: { x: 1, y: 1 } }), C.join({ op: "follow", lines: "x", boxes: null })];
    check(J(junk) === J([null, null, [], null, null, null, [], null, []]), "S6c: what is no box and no point is passed over and nothing fails (no description, a place that is no number, no reach)", J(junk));
  }
  // ---- shapes handled as expected (round step R10): a form's adjust handles are one rule on its name, its box and its adjustments.
  // Every form of the gallery that has adjustments has a handle; a handle moved to where it stands changes nothing; moved far away
  // its value is held inside what the form allows and the form still draws; a turned and flipped box is read in its own frame
  {
    const J = JSON.stringify, forms = C.PRESETS.concat(C.FORMS).filter((p) => C.LINES.indexOf(p) < 0), plain = ["rect", "ellipse", "diamond", "pentagon"];
    const page = (box, hd) => { const t = (box.rot || 0) * Math.PI / 180, dx = hd.x - box.w / 2, dy = hd.y - box.h / 2; return { x: box.x + box.w / 2 + dx * Math.cos(t) - dy * Math.sin(t), y: box.y + box.h / 2 + dx * Math.sin(t) + dy * Math.cos(t) }; };
    let trips = 0, wrong = [];
    forms.forEach((p) => [[2, 1], [1, 2]].forEach(([w, h]) => [{}, { fh: 1 }, { fv: 1, rot: 30 }].forEach((fl) => {
      const box = Object.assign({ x: 1, y: 1, w, h }, fl), hs = C.adjust({ op: "handles", p, box, av: {} });
      const first = C.PRESETS.indexOf(p) >= 0 && C.PRESETS.indexOf(p) < 31, table = !C.preset(p, 100, 100, {}) && C.defs.has(p);      // the 31 of the first six families; a shape drawn from the format's own table has the handles the format gives it (tools/check-presets.mjs)
      if (first && (hs.length > 0) === (plain.indexOf(p) >= 0)) wrong.push("handles " + p);
      hs.forEach((hd) => {
        const av = C.adjust({ op: "move", p, box, av: {}, i: hd.i, at: page(box, hd) }), again = C.adjust({ op: "handles", p, box, av })[hd.i]; trips++;
        const tol = table ? 0.02 * Math.max(w, h) : 0.002;               // a table shape's handle is brought back by a search, to a fiftieth of its box
        if (Math.abs(again.x - hd.x) > tol || Math.abs(again.y - hd.y) > tol) wrong.push("trip " + p);
        [{ x: -50, y: -50 }, { x: 50, y: 50 }].forEach((far) => { const a2 = C.adjust({ op: "move", p, box, av: {}, i: hd.i, at: far }), d = J(C.geom(p, w * 72, h * 72, { av: a2 })); if (/NaN|Infinity/.test(d) || Object.values(a2).some((v) => !Number.isInteger(v))) wrong.push("far " + p); });
      });
    })));
    check(trips > 150 && !wrong.length, "R10: every form of the first six families that has adjustments has its handle (a rectangle, an oval, a diamond and a pentagon have none); a handle moved to where it stands changes nothing, in a flipped or turned box too; moved far away its value is a whole number its form still draws", J([trips, wrong.slice(0, 6)]));
    const rr = C.adjust({ op: "move", p: "roundRect", box: { x: 1, y: 1, w: 2, h: 1 }, av: {}, i: 0, at: { x: 1.4, y: 1 } }), ar = C.adjust({ op: "handles", p: "rightArrow", box: { x: 0, y: 0, w: 2, h: 1 }, av: {} });
    const co = C.adjust({ op: "move", p: "wedgeRectCallout", box: { x: 1, y: 1, w: 2, h: 1 }, av: { adj3: 5 }, i: 0, at: { x: 3.5, y: 0.5 } });
    check(J(rr) === J({ adj: 40000 }) && J(ar.map((x) => [x.x, x.y, x.names])) === J([[0, 0.25, ["adj1"]], [1.5, 0, ["adj2"]]]) && J(co) === J({ adj3: 5, adj1: 75000, adj2: -100000 }),
      "R10: a rounded corner's handle dragged 0.4 inches along the top of a box an inch high is four tenths of its shorter side; an arrow has a handle for its shaft and one for its head; a callout's one handle sets where its pointer ends, its other values kept", J([rr, ar, co]));
    const junk = [C.adjust(null), C.adjust({ op: "handles" }), C.adjust({ op: "handles", p: "roundRect", box: { w: 0, h: 1 } }), C.adjust({ op: "move", p: "rect", box: { x: 0, y: 0, w: 1, h: 1 }, i: 0, at: { x: 1, y: 1 } }), C.adjust({ op: "move", p: "roundRect", box: { x: 0, y: 0, w: 1, h: 1 }, i: 0, at: { x: "a" } })];
    check(J(junk) === J([null, [], [], null, null]), "R10: what is no form, no box or no point is passed over and nothing fails", J(junk));
  }
  // ---- plan step S14b: steps on a slide (the owner's observation 25). What is kept: one step strip to a slide of one's own (`steps`:
  // its named steps in order, what the things outside the step chosen do, whether the flow plays by itself and its seconds a step), and
  // on every other thing of the slide the steps it shows in (`shows`); and one rule on plain values (PORTAL.canvas.step) that says what
  // each thing does while a step is chosen. No theme holds a strip, and no page laid out as a slide
  {
    const sl = (objs) => S({ v: 1, slides: { st0001: { objs } } }).slides.st0001.objs, of = (L, id) => L.filter((o) => o.id === id)[0] || null;
    const strip = { id: "o0000st1", k: "steps", x: 0.5, y: 1.3, w: 9, h: 0.45, steps: [{ id: "sa", name: "  Demand   comes in  " }, { id: "sa", name: "twice" }, { id: "BAD" }, { id: "sb" }, { id: "sc", name: "x".repeat(60) }, { id: "s<script>" }, null],
      out: "hide", play: 1, s: 4.04, rot: 30, f: { fill: "brand" }, to: "home", memo: "a note", ph: 1, shows: ["sa"] };
    const L1 = sl([strip, { id: "o0000st2", k: "steps", x: 0.5, y: 2, w: 9, h: 0.45, steps: [{ id: "sz" }] },
      { id: "o0000t01", k: "text", x: 1, y: 2, w: 2, h: 0.5, paras: [{ t: "One" }], shows: ["sc", "sa", "sa", "sz", "nope", 7] },
      { id: "o0000t02", k: "text", x: 4, y: 2, w: 2, h: 0.5, paras: [{ t: "Two" }], shows: ["sz"] },
      { id: "o0000s01", k: "shape", p: "rect", x: 1, y: 3, w: 2, h: 1, shows: "sa" }]);
    const sp = of(L1, "o0000st1");
    check(L1.filter((o) => o.k === "steps").length === 1 && J(sp.steps) === J([{ id: "sa", name: "Demand comes in" }, { id: "sb" }, { id: "sc", name: "x".repeat(40) }]) && sp.out === "hide" && sp.play === 1 && sp.s === 4
      && !["rot", "f", "to", "memo", "ph", "shows"].some((k) => k in sp),
      "S14b: a slide holds one step strip: its steps in order, each id once and of its form, a name on one line of at most 40 letters (none: no name); what the others do, the flow and its seconds; no turn, look, link, note or steps of its own", J(L1));
    check(J(of(L1, "o0000t01").shows) === J(["sa", "sc"]) && !("shows" in of(L1, "o0000t02")) && !("shows" in of(L1, "o0000s01")),
      "S14b: a thing keeps the steps it shows in only while the slide's strip names them, in the strip's order, each once; one in no step of the strip, or whose list is no list, is in none", J(L1.slice(1)));
    const L2 = sl([{ id: "o0000st1", k: "steps", x: 0.5, y: 1.3, w: 9, h: 0.45, steps: [], out: "dim", s: 2.5, play: 0 }, { id: "o0000t01", k: "text", x: 1, y: 2, w: 2, h: 0.5, paras: [{ t: "One" }], shows: ["sa"] }]);
    const L3 = sl([{ id: "o0000t01", k: "text", x: 1, y: 2, w: 2, h: 0.5, paras: [{ t: "One" }], shows: ["sa"] }]);
    check(J(L2[0]) === J({ id: "o0000st1", k: "steps", x: 0.5, y: 1.3, w: 9, h: 0.45, steps: [] }) && !("shows" in L2[1]) && !("shows" in L3[0]),
      "S14b: a strip says only what differs from its defaults (dimmed, 2.5 seconds, not played by itself); with no strip, or a strip of no steps, no thing shows in a step", J([L2, L3]));
    const th = T({ v: 2, main: { objs: [strip, { id: "o0000t01", k: "text", x: 1, y: 2, w: 2, h: 0.5, paras: [{ t: "One" }], shows: ["sa"] }] } });
    const pg = S({ v: 1, slides: { "page-overview": { objs: [{ id: "o0000pg1", k: "page", x: 0.5, y: 1.3, w: 9, h: 3.7 }, strip] } } }).slides["page-overview"];
    check(th.main.objs.length === 1 && th.main.objs[0].k === "text" && !("shows" in th.main.objs[0]) && pg && pg.objs.every((o) => o.k !== "page"),
      "S14b: no theme holds a step strip (nor a thing's steps); a layout kept under a page's name loses its live block alone (step CL8: the rule that no strip stood beside it went with the block)", J([th, pg]));
    const rs = C.resolve(null, { title: "A", own: { title: { id: "title", k: "title", x: 0.5, y: 0.45, w: 9, h: 0.37, shows: ["sa"] } }, objs: L1 }, {});
    check(rs.objs.filter((o) => o.of === "theme").every((o) => !("shows" in o)) && J(of(rs.objs, "o0000t01").shows) === J(["sa", "sc"]),
      "S14b: a theme's part on a slide shows on every step, as the slide changed it too; the slide's own things keep theirs", J(rs.objs.map((o) => [o.id, o.shows || null])));
    // the rule: what each thing does while a step is chosen
    const things = [{ id: "a", shows: ["s1"] }, { id: "b", shows: ["s2"] }, { id: "c" }, { id: "d", shows: ["s2"], g: 1 }, { id: "e", g: 1 }, { id: "f", shows: ["s1", "s3"] }];
    const st = (at, out) => C.step({ order: ["s1", "s2", "s3"], things, at, out });
    const r0 = st(null), r1 = st("s1"), r2 = st("s2", "hide"), r3 = st("s3", "stay"), rx = st("s9");
    check(Object.values(r0.ways).every((w) => w === "") && r0.at === null && r0.i === -1 && r0.n === 3 && r0.next === "s1" && r0.prev === undefined && J(rx.ways) === J(r0.ways),
      "S14b: with no step chosen (or one the strip does not hold) every thing stands as it is; walking on from there goes to the first step, and back from there goes on to the slide before", J([r0, rx]));
    check(J(r1.ways) === J({ a: "lit", b: "dim", c: "", d: "dim", e: "dim", f: "lit" }) && r1.i === 0 && r1.next === "s2" && r1.prev === null
      && J(r2.ways) === J({ a: "hide", b: "lit", c: "", d: "lit", e: "lit", f: "hide" }) && r2.next === "s3" && r2.prev === "s1"
      && J(r3.ways) === J({ a: "", b: "", c: "", d: "", e: "", f: "lit" }) && r3.next === undefined && r3.prev === "s2",
      "S14b: a step chosen lights the things it holds; outside it the others are dimmed, hidden or stay as they are, as the strip says; a thing in no step stays as it is; a group is one thing (where any of it shows, all of it shows); after the last step, nothing is next", J([r1, r2, r3]));
    const junk = [C.step(null), C.step({ order: "x", things: [null, 3, { id: "" }, { id: "q", shows: "s1" }], at: "s1" }), C.step({ order: ["s1", "s1", 4], things: [{ id: "q", shows: ["s1"] }], at: "s1", out: "nope" })];
    check(J(junk[0]) === J({ at: null, i: -1, n: 0, ways: {}, next: undefined, prev: undefined }) && J(junk[1].ways) === J({ q: "" }) && junk[1].n === 0 && J(junk[2]) === J({ at: "s1", i: 0, n: 1, ways: { q: "lit" }, next: undefined, prev: null }),
      "S14b: what is no description is passed over and nothing fails (no steps, things that are none, a step twice, an unknown way for the others: dimmed)", J(junk));
    // the strip laid out: across the top of the area, the rest under it
    const lo = C.lay([{ id: "o0000st1", k: "steps", x: 3, y: 4, w: 2, h: 0.45, steps: [{ id: "sa" }] }, { id: "o0000t01", k: "text", x: 1, y: 1.5, w: 2, h: 0.5, paras: [{ t: "One" }] }, { id: "o0000t02", k: "text", x: 4, y: 1.5, w: 2, h: 0.5, paras: [{ t: "Two" }] }], { x: 0.5, y: 1.28, w: 9, h: 3.77 }, "2");
    const ls = of(lo, "o0000st1"), lt = lo.filter((o) => o.k === "text");
    check(J([ls.x, ls.y, ls.w, ls.h]) === J([0.5, 1.28, 9, 0.45]) && lt.every((o) => o.y >= 1.28 + 0.45 - 0.001),
      "S14b: Columns puts the step strip across the top of the place for content at its own height, and the rest under it", J(lo));
  }
  // ---- plan step N16: a step's own colour, its circles' numbering, font and size (the owner's observation 88). What is kept: on each step
  // its own colour (`c`, a colour of the theme by its name or one picked; none: the default), on the strip `num` "abc" (none: 1 2 3), the
  // circles' `font` and `pt` (6 to 40, by halves; none: the slide's text font, as large as the strip's height says); and one rule of the mark
  {
    const sl = (objs) => S({ v: 1, slides: { st0001: { objs } } }).slides.st0001.objs;
    const L = sl([{ id: "o0000st1", k: "steps", x: 0.5, y: 1.3, w: 9, h: 0.45, num: "abc", font: "  Georgia ", pt: 12.3, steps: [{ id: "sa", c: "#d95926" }, { id: "sb", c: "brand" }, { id: "sc", c: "red; x" }, { id: "sd", c: "none" }, { id: "se", c: 7 }] }])[0];
    check(J(L.steps) === J([{ id: "sa", c: "#D95926" }, { id: "sb", c: "brand" }, { id: "sc" }, { id: "sd" }, { id: "se" }]) && L.num === "abc" && L.font === "Georgia" && L.pt === 12.5,
      "N16: a step keeps its own colour (a colour picked, in capitals, or one of the theme's by its name; anything else, or none: the default); the strip keeps A B C, the circles' font and their size by halves", J(L));
    const M = sl([{ id: "o0000st1", k: "steps", x: 0.5, y: 1.3, w: 9, h: 0.45, num: "123", font: "<b>x</b>", pt: 400, steps: [{ id: "sa" }] }])[0], N = sl([{ id: "o0000st1", k: "steps", x: 0.5, y: 1.3, w: 9, h: 0.45, num: "roman", pt: -3, steps: [{ id: "sa" }] }])[0];
    check(!("num" in M) && !("font" in M) && M.pt === 40 && !("num" in N) && N.pt === 6,
      "N16: figures are said by saying nothing; a font that is no family's name is dropped; a size is held between 6 and 40 points", J([M, N]));
    check(C.stepMark(0) === "1" && C.stepMark(8) === "9" && C.stepMark(0, "abc") === "A" && C.stepMark(8, "abc") === "I" && C.stepMark("x", "abc") === "A" && C.stepMark(-2) === "1",
      "N16: one rule says a step's mark on its circle: its place in figures, or in letters where the strip says A B C", "");
    const th = T({ v: 2, main: { objs: [{ id: "o0000st1", k: "steps", x: 0.5, y: 1.3, w: 9, h: 0.45, num: "abc", steps: [{ id: "sa", c: "#D95926" }] }] } });
    check(th.main.objs.length === 0, "N16: still no theme holds a strip, its colours or numbering", J(th));
  }
  // ---- plan step S14c: triggers on any object (the owner's observation 25a). What is kept: on a thing of a slide's own that a click may act
  // on (a shape, a picture, an icon, a text, a table, a live chart), what its click does (`on`): show, hide, show or hide, or light other
  // things of the slide (`do`, `things`), or go to a step of the strip, another slide or a page (`go`, `to`); and one rule on plain values
  // (PORTAL.canvas.trigger) that says what shows after a click. No theme holds one
  {
    const sl = (objs) => S({ v: 1, slides: { tg0001: { objs } } }).slides.tg0001.objs, of = (L, id) => L.filter((o) => o.id === id)[0] || null;
    const strip = { id: "o0000st1", k: "steps", x: 0.5, y: 1.3, w: 9, h: 0.45, steps: [{ id: "sa" }, { id: "sb" }], on: { do: "show", things: ["o0000t01"] } };
    const L1 = sl([strip,
      { id: "o0000sh1", k: "shape", p: "rect", x: 1, y: 2, w: 1, h: 1, on: { do: "show", things: ["o0000t01", "o0000t01", "nope0001", "o0000sh1", "o0000st1", "o0000ph1", 7, "o0000t01x"] } },
      { id: "o0000sh2", k: "shape", p: "ellipse", x: 3, y: 2, w: 1, h: 1, on: { do: "hide", things: ["o0000sh2", "o0000t01"] } },
      { id: "o0000sh3", k: "shape", p: "rect", x: 5, y: 2, w: 1, h: 1, on: { go: "step", to: "sb" } },
      { id: "o0000sh4", k: "shape", p: "rect", x: 7, y: 2, w: 1, h: 1, on: { go: "step", to: "zz" } },
      { id: "o0000sh5", k: "shape", p: "rect", x: 1, y: 3.5, w: 1, h: 1, on: { go: "slide", to: "slide-ab12" }, to: "home" },
      { id: "o0000sh6", k: "shape", p: "rect", x: 3, y: 3.5, w: 1, h: 1, on: { go: "page", to: "bad page!" } },
      { id: "o0000sh7", k: "shape", p: "rect", x: 5, y: 3.5, w: 1, h: 1, on: { do: "dance", things: ["o0000t01"] } },
      { id: "o0000sh8", k: "shape", p: "rect", x: 7, y: 3.5, w: 1, h: 1, on: { do: "toggle", things: ["o0000sh8"] } },
      { id: "o0000pc1", k: "pic", src: PNG, x: 8, y: 1, w: 1, h: 1, on: { do: "highlight", things: ["o0000pc1", "o0000t01"] } },
      { id: "o0000ph1", k: "text", ph: 1, x: 1, y: 4.6, w: 2, h: 0.4, paras: [{ t: "" }], on: { do: "show", things: ["o0000t01"] } },
      { id: "o0000t01", k: "text", x: 4, y: 4.6, w: 2, h: 0.4, paras: [{ t: "Shown by a click" }] }]);
    check(!("on" in of(L1, "o0000st1")) && J(of(L1, "o0000sh1").on) === J({ do: "show", things: ["o0000t01"] }) && J(of(L1, "o0000sh2").on) === J({ do: "hide", things: ["o0000sh2", "o0000t01"] })
      && J(of(L1, "o0000pc1").on) === J({ do: "highlight", things: ["o0000pc1", "o0000t01"] }) && !("on" in of(L1, "o0000sh8")) && !("on" in of(L1, "o0000ph1")),
      "S14c: what a click shows, hides, shows or hides, or lights is kept by the things' ids, each once and of its form, only while they stand on the slide (never the step strip, never a layout's empty place); a show or a show-or-hide never names the thing itself (a hide and a highlight may); the strip and an empty place act on no click", J(L1));
    check(J(of(L1, "o0000sh3").on) === J({ go: "step", to: "sb" }) && !("on" in of(L1, "o0000sh4")) && J(of(L1, "o0000sh5").on) === J({ go: "slide", to: "slide-ab12" }) && !("on" in of(L1, "o0000sh6")) && !("on" in of(L1, "o0000sh7")),
      "S14c: a click that goes somewhere keeps a step only while the strip names it, a slide or a page by an address of its form; what is no action goes", J(L1.slice(3, 8)));
    const th = T({ v: 2, main: { objs: [{ id: "o0000sh1", k: "shape", p: "rect", x: 1, y: 2, w: 1, h: 1, on: { do: "hide", things: ["o0000sh1"] } }] } });
    const pg = S({ v: 1, slides: { "page-overview": { objs: [{ id: "o0000pg1", k: "page", x: 0.5, y: 1.3, w: 6, h: 3.7, on: { do: "hide", things: ["o0000sh1"] } },
      { id: "o0000sh1", k: "shape", p: "rect", x: 7, y: 2, w: 1, h: 1, on: { do: "hide", things: ["o0000pg1", "o0000t01"] } }, { id: "o0000sh2", k: "shape", p: "rect", x: 7, y: 3.5, w: 1, h: 1, on: { go: "step", to: "sa" } },
      { id: "o0000t01", k: "text", x: 7, y: 4.6, w: 2, h: 0.4, paras: [{ t: "Beside the page" }] }] } } }).slides["page-overview"];
    check(!("on" in th.main.objs[0]) && !of(pg.objs, "o0000pg1") && J(of(pg.objs, "o0000sh1").on) === J({ do: "hide", things: ["o0000t01"] }) && !("on" in of(pg.objs, "o0000sh2")),
      "S14c: no theme holds a click of its own; in a layout kept under a page's name a thing's click acts on what was put there (the page's block is gone, step CL8), and goes to no step (no strip stands there)", J([th, pg]));
    const rs = C.resolve(null, { title: "A", own: { title: { id: "title", k: "title", x: 0.5, y: 0.45, w: 9, h: 0.37, on: { do: "hide", things: ["o0000t01"] } } }, objs: L1 }, {});
    check(rs.objs.filter((o) => o.of === "theme").every((o) => !("on" in o)) && J(of(rs.objs, "o0000sh1").on) === J({ do: "show", things: ["o0000t01"] }),
      "S14c: a theme's part on a slide acts on no click, as the slide changed it too; the slide's own things keep theirs", J(rs.objs.map((o) => [o.id, o.on || null])));
    // the rule: what shows after a click
    const things = [{ id: "a", on: { do: "show", things: ["b", "c", "a"] } }, { id: "b" }, { id: "c", g: 1 }, { id: "d", g: 1 }, { id: "e", on: { do: "toggle", things: ["f"] } }, { id: "f" },
      { id: "h", on: { do: "highlight", things: ["b"] } }, { id: "x", on: { do: "hide", things: ["x", "b"] } }, { id: "k", on: { go: "slide", to: "slide-2" } }, { id: "m", g: 2, on: { do: "hide", things: ["f"] } }, { id: "n", g: 2 }];
    const tg = (o) => C.trigger(Object.assign({ things }, o)), t0 = tg({}), ta = tg({ hid: t0.hid, lit: [], press: "a" });
    check(J(t0) === J({ hid: ["b", "c", "d", "f"], lit: [], did: "", to: [], go: null }) && J(ta.hid) === J(["f"]) && ta.did === "show" && J(ta.to) === J(["b", "c", "d"]),
      "S14c: as the slide comes in, what a show or a show-or-hide names is hidden (a group as one: the whole group; never the thing itself); a click on a show brings its things in", J([t0, ta]));
    const te1 = tg({ hid: t0.hid, lit: [], press: "e" }), te2 = tg({ hid: te1.hid, lit: [], press: "e" }), th1 = tg({ hid: [], lit: [], press: "h" }), th2 = tg({ hid: [], lit: th1.lit, press: "h" }), tx = tg({ hid: [], lit: [], press: "x" });
    check(J(te1.hid) === J(["b", "c", "d"]) && te1.did === "toggle" && J(te2.hid) === J(["b", "c", "d", "f"]) && J(th1.lit) === J(["b"]) && th1.did === "highlight" && J(th2.lit) === J([]) && J(tx.hid) === J(["x", "b"]) && tx.did === "hide",
      "S14c: a show-or-hide brings its things in, and the next click puts them away; a highlight lights its things and the same click again puts the light out; a hide may hide the thing itself", J([te1, te2, th1, th2, tx]));
    const tk = tg({ hid: ["b"], lit: ["b"], press: "k" }), tn = tg({ hid: [], lit: [], press: "n" }), tb = tg({ hid: ["b"], lit: [], press: "b" });
    check(tk.did === "go" && J(tk.go) === J({ go: "slide", to: "slide-2" }) && J(tk.hid) === J(["b"]) && J(tk.lit) === J(["b"]) && tn.did === "hide" && J(tn.hid) === J(["f"]) && tb.did === "" && J(tb.hid) === J(["b"]),
      "S14c: a click that goes somewhere says where and changes nothing (whoever asked goes there); a thing of a group with no click of its own acts as its group's (a group as one); a thing that does nothing leaves the state as it is", J([tk, tn, tb]));
    const junk = [C.trigger(null), C.trigger({ things: "x", press: "a" }), C.trigger({ things: [null, 3, { id: "" }, { id: "q", on: { do: "show", things: "q" } }, { id: "r", on: { go: "nope", to: "x" } }], hid: ["zz"], lit: 4, press: "r" })];
    check(J(junk[0]) === J({ hid: [], lit: [], did: "", to: [], go: null }) && J(junk[1]) === J(junk[0]) && J(junk[2]) === J({ hid: [], lit: [], did: "", to: [], go: null }),
      "S14c: what is no description is passed over and nothing fails (no things, things that are none, an action that is none, a state of things that are not there)", J(junk));
  }
  // ---- plan step S15b: lengths in a unit (the owner's item dd of observation 6, "sizes" chosen as units). What is kept stays in
  // inches, to a hundredth; one rule says each unit and the figure a length is said as: the simplest one that is kept as the same length
  {
    const U = (n) => C.unit(n), say = (v, n) => C.inUnit(v, n), back = (f, n) => Math.round(C.ofUnit(f, n) * 100) / 100;
    check(J(C.UNITS) === J(["in", "cm", "pt"]) && U("cm").k === 2.54 && U("pt").k === 72 && U("in").snap === 0.1 && U("cm").snap === 0.2 && U("pt").snap === 6 && U("in").grid === 0.5 && U("cm").grid === 1 && U("pt").grid === 36
      && U("pt").fig === 72 && U("cm").tick === 0.1 && U("nope").name === "in" && U().name === "in",
      "S15b: three units, each with its measure: how many to the inch, its snap (a tenth of an inch, two millimetres, 6 points), its grid (half an inch, a centimetre, 36 points), its ruler's figure and tick; another name is inches", J([U("in"), U("cm"), U("pt")]));
    check(say(1, "cm") === 2.54 && back(2.54, "cm") === 1 && say(1, "pt") === 72 && back(72, "pt") === 1 && say(0.98, "cm") === 2.5 && back(2.5, "cm") === 0.98 && say(1.43, "cm") === 3.63 && C.inUnit(1.43, "cm", 3.64) === 3.64 && C.inUnit(1.43, "cm", 3.7) === 3.63 && say(0.08, "cm") === 0.2 && say(0.37, "pt") === 26.6 && say(1.37, "in") === 1.37 && say(0.5, "in") === 0.5 && say(-0.5, "cm") === -1.27,
      "S15b: a length is said as the simplest figure that is kept as the same length (1 in is 2.54 cm and 72 pt; 0.98 in is 2.5 cm, and 2.5 cm is kept as 0.98 in; inches as kept); a figure typed is said again while it is kept as that length (3.64 cm, though 3.63 is as near)", J([say(0.98, "cm"), say(0.08, "cm"), say(0.37, "pt"), say(-0.5, "cm")]));
    let every = true; for (let h = -3000; h <= 6000; h++) { const v = h / 100; ["in", "cm", "pt"].forEach((n) => { if (back(say(v, n), n) !== Math.round(v * 100) / 100) every = false; }); }
    check(every && Number.isNaN(say("1", "cm")) && Number.isNaN(say(NaN, "pt")) && Number.isNaN(C.ofUnit(null, "cm")),
      "S15b: every length from -30 to 60 inches, said in each unit and typed back, is kept as the same length; what is no figure stays none", String(every));
  }
  // ---- round step R5 (the owner's observation 40): a theme's page deleted, a slide of another size scaled to fit, a face's kind, the half frame
  {
    const F = C.fitIn(13.3333, 7.5, 10, 5.625), F0 = C.fitIn(10, 5.625, 10, 5.625), F4 = C.fitIn(13.3333, 7.5, 10, 7.5);
    check(Math.abs(F.k - 0.75) < 1e-4 && Math.abs(F.x) < 1e-3 && Math.abs(F.y) < 1e-3 && F0.k === 1 && !F0.x && !F0.y && Math.abs(F4.k - 0.75) < 1e-4 && Math.abs(F4.y - 0.9375) < 1e-3 && F4.x < 1e-3 && J(C.fitIn(0, 1, 2, 3)) === J({ k: 1, x: 0, y: 0 }),
      "R5: a slide of another size is scaled to fit, centred (13.33 by 7.5 in a 10 by 5.63 slide: three quarters; in a 4 by 3 slide: even bands over and under); the same size stays as it is", J([F, F4]));
    const d = { w: 960, h: 540, items: [{ sp: "4", box: [96, 54, 480, 162], text: { x: 96, y: 54, w: 384, h: 108, ins: [7, 3.6, 7, 3.6], anchor: "t", paras: [{ al: "left", look: { pt: 24, c: "#112233", f: "Inter" }, runs: [{ t: "Hello", pt: 24, c: "#112233", f: "Inter", sp: 2 }, { t: " world", pt: 32, c: "#112233", f: "Inter" }] }] } }, { sp: "5", box: [0, 0, 960, 540], svg: "<g/>" }] };
    const a = C.fromFile(d, "cover"), b = C.fromFile(d, "cover", { w: 10, h: 5.625 }), ta = a.objs[0], tb = b.objs[0];
    check(ta.x === 1.33 && tb.x === 1 && tb.y === 0.56 && tb.w === 4 && ta.f.pt === 24 && tb.f.pt === 18 && tb.paras[0].runs[1].sz === 24 && b.objs[1].w === 10 && b.objs[1].h === 5.63 && J(a.pmap) === J(b.pmap),
      "R5: an uploaded slide's things scaled to fit the theme's slide: their places, sizes and words' sizes in proportion (the file's own size kept where no size is given)", J([ta, tb]));
    const kept = { objs: a.objs, from: { name: "x.pptx" }, made: "upload", alt: { objs: [{ id: "o0000a01", k: "text", x: 1, y: 1, w: 2, h: 1, paras: [{ t: "mine" }] }] } }, fit = C.fitted(kept, d, { w: 10, h: 5.625 }), again = C.fitted(fit, d, { w: 10, h: 5.625 });
    const tall = C.fitted(fit, d, { w: 10, h: 7.5 }), back = C.fitted(tall, d, { w: 10, h: 5.625 });
    check(J(fit.from.fit) === J([10, 5.63]) && fit.objs[0].x === 1 && fit.objs[0].f.pt === 18 && fit.alt.objs[0].x === 1 && kept.objs[0].x === 1.33 && J(again) === J(fit) && C.fitted(kept, d, null) === kept
      && J(tall.from.fit) === J([10, 7.5]) && tall.objs[0].x === 1 && Math.abs(tall.objs[0].y - 1.5) < 0.011 && J(back.objs[0]) === J(fit.objs[0]),
      "R5: a cover kept before (its file's things at the file's own size) is scaled once, its own things left where they stand, the page marked with the slide it fits; a theme whose slide changes shape fits them again, and back", J([fit.from, tall.objs[0], back.objs[0]]));
    const th = T({ v: 2, cover: { objs: [], off: 1, from: { name: "a.pptx", fit: [10, 5.625] } }, closing: { objs: [], off: true } });
    check(th.cover.off === 1 && J(th.cover.from.fit) === J([10, 5.63]) && !("fit" in (T({ v: 2, cover: { objs: [], from: { name: "a", fit: ["x", 2] } } }).cover.from || {})) && th.closing.off === 1 && !("off" in (T({ v: 2, main: { objs: [], off: 1 } }).main || {})),
      "R5: a theme's cover or closing page deleted is kept hidden (`off`), its file's things marked as fitted; a main page is never off", J(th));
    check(C.faceKind("Inter") === "sans" && C.faceKind("Open Sans Light") === "sans" && C.faceKind("Georgia") === "serif" && C.faceKind("Noto Serif") === "serif" && C.faceKind("PT Sans") === "sans" && C.faceKind("Courier New") === "mono" && C.faceKind("Source Code Pro") === "mono"
      && /^"Inter", .*sans-serif$/.test(C.face("Inter")) && /serif$/.test(C.face("Georgia")) && !/sans-serif/.test(C.face("Georgia")),
      "R5: a family's kind is read from its name (with serifs, without, of even width) and the face of that kind stands in for it (a sans for a sans)");
    const hf = C.preset("halfFrame", 100, 100, { adj1: 33333, adj2: 33333 }), hf0 = C.preset("halfFrame", 100, 100, {});
    check(hf && J(hf) === J(hf0) && /^M0 0 L100 0 L66\.667 33\.333 L33\.333 33\.333 L33\.333 66\.667 L0 100 Z$/.test(hf[0][0]),
      "R5: the half frame is drawn as itself (a frame's top and left sides, their ends cut on the slant)", hf && hf[0][0]);
  }
  // ---- round step R6: everything of an uploaded slide is an ordinary thing (the owner's observation 40.2c, 2d and "modifiable")
  {
    // a box through a group's frame and back, by one rule that names nothing
    const G = { x: 100, y: 50, w: 200, h: 100, rot: 0, cx: 0, cy: 0, cw: 400, ch: 200 }, b = { x: 40, y: 20, w: 80, h: 40, rot: 0 }, i = C.groupIn(b, G);
    const Gt = { x: 2, y: 1, w: 6, h: 3, rot: 30, fh: true, fv: false, cx: 10, cy: 20, cw: 3, ch: 1.5 }, bt = { x: 10.5, y: 20.2, w: 1, h: 0.5, rot: 15 }, it = C.groupIn(bt, Gt), ot = C.groupOut(it, Gt);
    const side = C.groupIn({ x: 0, y: 0, w: 10, h: 20, rot: 90 }, { x: 0, y: 0, w: 200, h: 100, cx: 0, cy: 0, cw: 100, ch: 100 });
    check(i.x === 120 && i.y === 60 && i.w === 40 && i.h === 20 && i.kx === 0.5 && !i.rot && ["x", "y", "w", "h"].every((k) => Math.abs(ot[k] - bt[k]) < 1e-9) && Math.abs(ot.rot - 15) < 0.011 && it.fh === true && Math.abs(it.w - 2) < 1e-9 && it.rot === 15
      && side.w === 10 && side.h === 40 && !/slide|theme|file|cover/i.test(String(C.groupIn) + String(C.groupOut)),
      "R6: a box led through a group's frame stands where the group lays it (its own frame onto its place, flipped, then turned round its middle; a member on its side stretched the other way round), and led back it is as it was; the rule names no slide, theme or file", J([i, it, ot, side]));
    // a file whose group is opened: each member a thing, the members of one outermost group one group; a group's effect plays while a member stands
    const tx = (t) => ({ ins: [7, 3.6, 7, 3.6], anchor: "t", wrap: true, paras: [{ al: "left", look: { pt: 20, c: "#112233", f: "Inter" }, runs: [{ t, pt: 20, c: "#112233", f: "Inter" }] }] });
    const d = { v: 2, w: 720, h: 405, items: [{ svg: "<g/>" }, { sp: "2", box: [0, 0, 720, 405], svg: "<g/>", as: { k: "pic" } },
      { sp: "11", grp: ["10"], box: [72, 72, 216, 144], svg: "<g/>", as: { k: "shape", fill: "#aa0000", ln: "#00bb00", lw: 2 } }, { sp: "11", grp: ["10"], box: [72, 72, 216, 144], text: Object.assign({ x: 72, y: 72, w: 144, h: 72 }, tx("In a group")) },
      { sp: "13", grp: ["10", "12"], box: [216, 72, 288, 72], svg: "<g/>", as: { k: "line", ln: "#333333", lw: 1 } }, { sp: "14", grp: ["10", "12"], box: [300, 72, 372, 144], svg: "<g/>", as: { k: "pic" } }, { sp: "21", grp: ["20"], box: [400, 200, 500, 300], svg: "<g/>", as: { k: "shape", grad: 1 } }] };
    const ff = C.fromFile(d, "cover"), by = (sp) => ff.objs.filter((q) => q.sp === sp)[0], t11 = by("11"), l13 = by("13"), p14 = by("14"), s21 = by("21");
    check(ff.objs.length === 5 && !by("2").g && t11.k === "text" && t11.g === 1 && l13.g === 1 && p14.g === 1 && s21.g === 2 && J(ff.groups) === J({ 10: ["11", "13", "14"], 12: ["13", "14"], 20: ["21"] })
      && t11.f.fill === "#AA0000" && t11.f.ln === "#00BB00" && t11.f.lw === 2 && l13.f.ln === "#333333" && !p14.f && !s21.f && l13.h === 0 && ff.more === 0 && J(T({ cover: { made: "upload", objs: ff.objs } }).cover.objs) === J(ff.objs),
      "R6: a file's group comes in opened: each member a thing of its own (a text where it holds words, its box and its wrap its own), the members of one outermost group one group of the page, a thing in no group in none; its one fill colour and its outline are the look it starts with; a level line is kept; the cleaner keeps them", J(ff.objs).slice(0, 500));
    const A = { steps: [{ on: "auto", fx: [{ sp: "10", c: "in", k: "fade", name: "Fade", at: 0, dur: 500 }, { sp: "14", c: "em", k: "spin", name: "Spin", at: 0, dur: 500 }] }], odd: [] };
    const a0 = C.animFor(A, ff.objs, ff.pmap, ff.groups), a1 = C.animFor(A, ff.objs.filter((q) => q.sp !== "14" && q.sp !== "13"), ff.pmap, ff.groups), a2 = C.animFor(A, ff.objs.filter((q) => !q.g || q.g !== 1), ff.pmap, ff.groups), a3 = C.animFor(A, ff.objs, ff.pmap);
    check(a0.steps[0].fx.length === 2 && !a0.gone && a1.steps[0].fx.length === 1 && a1.steps[0].fx[0].sp === "10" && a1.gone === 1 && !a2.steps.length && a2.gone === 2 && a3.gone === 1,
      "R6: an effect that names a group of the file plays while any of its members stands, and goes with the last of them (told the groups; not told, it goes as a shape that is not there)", J([a0, a1, a2]));
    // more than a page's 80: nothing is left out, beside the page's own 80
    const many = { w: 720, h: 405, items: [] }; for (let n = 1; n <= 700; n++) many.items.push({ svg: "<g/>", sp: String(n), box: [n % 700, 5, (n % 700) + 20, 15] });
    const fm = C.fromFile(many, "cover"), own = []; for (let n = 0; n < 100; n++) own.push({ k: "text", x: 1, y: 1, w: 2, h: 0.5, paras: [{ t: "own" }] });
    const kept = T({ cover: { made: "upload", objs: C.fromFile({ w: 720, h: 405, items: many.items.slice(0, 130) }, "cover").objs.concat(own) } }).cover.objs, des = T({ cover: { objs: own } }).cover.objs;
    check(fm.objs.length === C.LIMITS.fobjs && fm.more === 100 && kept.filter((q) => q.sp).length === 130 && kept.filter((q) => !q.sp).length === 80 && des.length === 80 && C.LIMITS.objs === 80,
      "R6: a slide of more than 80 shapes comes in whole (up to 600 of its file's own, each a thing), beside the 80 things a page holds of its own; a page designed here holds 80 as before", J([fm.objs.length, fm.more, kept.length, des.length]));
    // a drawing of the file wears a picture of the theme's in the place of its own; any other kind keeps none there
    const pk = T({ cover: { made: "upload", objs: [{ id: "o000001f", k: "art", sp: "1", x: 1, y: 1, w: 2, h: 1, p: 3, f: { fill: "#123456", op: 50, fx: [{ t: "drop", x: 1, y: 1, b: 2 }] } }, { id: "o000002f", k: "art", sp: "2", x: 1, y: 1, w: 2, h: 1, p: 99 }, { id: "o000003f", k: "art", x: 1, y: 1, w: 2, h: 1, p: 1 }] } }).cover.objs;
    check(pk.length === 2 && pk[0].p === 3 && pk[0].f.fill === "#123456" && pk[0].f.op === 50 && pk[0].f.fx.length === 1 && pk[1].p === 7,
      "R6: a drawing of the file keeps the look it is given (a fill, an opacity, an effect) and the theme's picture put in its place (by its place among the theme's eight, a place beyond them the last); a drawing that names no shape of the file is no thing", J(pk));
    // a page kept while a group stood as one drawing: carried once into the group's members, where the drawing stood
    const old = { made: "upload", from: { name: "x.pptx" }, objs: [by("2"), { id: "o00000af", k: "art", sp: "10", x: 2, y: 2, w: 4.17, h: 1, g: 7, hide: 1 }, { id: "o0000a01", k: "text", x: 1, y: 1, w: 2, h: 1, paras: [{ t: "mine" }] }] };
    const car = C.opened(old, d, null), cm = car.objs.filter((q) => ["11", "13", "14"].indexOf(q.sp) >= 0), same = C.opened(car, d, null);
    check(cm.length === 3 && cm.every((q) => q.g === 7 && q.hide === 1) && Math.abs(cm[0].x - 2) < 0.011 && Math.abs(cm[0].y - 2) < 0.011 && !car.objs.some((q) => q.sp === "10") && car.objs.length === 5 && car.objs[4].id === "o0000a01" && same === car && C.opened(old, { items: [] }, null) === old && C.opened(null, d, null) === null,
      "R6: a page kept while a group stood as one drawing is carried once: the group's members stand where the drawing stood (moved as it was moved, hidden as it was, one group), the page's own things as they were; a page that names no group is left as it is", J(car.objs).slice(0, 400));
  }
  // ---- a file's things as the canvas's own kinds (round step R6b; the owner's observation 40: "Everything from the file becomes
  // modifiable"): the one rule (fileKind), fromFile on a reading that says its shapes in values, the model's new fields, the carry
  {
    const K = (as, w) => C.fileKind(as, w);
    check(K({ k: "shape", p: "rect", own: 1 }, false) === "shape" && K({ k: "shape", p: "rect", own: 1 }, true) === "text" && K({ k: "shape", p: "ellipse", own: 1 }, true) === "" && K({ k: "line", p: "line", own: 1 }, false) === "line" && K({ k: "line", p: "line", own: 1 }, true) === ""
      && K({ k: "pic", own: 1 }, false) === "pic" && K({ k: "pic", own: 1 }, true) === "" && K({ k: "shape", p: "rect", why: "fill" }, false) === "" && K({ k: "table" }, false) === "" && K(null, false) === "" && K({ k: "shape", own: 1 }, false) === "",
      "R6b: one rule says the kind a shape of a file is on the page: a shape, a line or a picture where the reading says the canvas draws all of it, a text with its box for a rectangle that holds words; anything else (a reason said, a table, words in another form) stays drawn from its file", "");
    const d = { w: 720, h: 405, v: 3, items: [
      { svg: "<g/>", sp: "2", box: [72, 72, 216, 144], as: { k: "shape", p: "frame", av: { adj1: 9000 }, gs: [{ p: 0, c: "#102030" }, { p: 40, c: "#405060", a: 30 }, { p: 100, c: "#708090" }], gk: "lin", ga: 45, ln: "#111111", lw: 1.5, ld: "dash", fx: [1, 2, 3, "#000000", 40], fv: 1, own: 1 } },
      { svg: "<g/>", sp: "3", box: [72, 200, 216, 200], rot: 0, as: { k: "line", p: "line", ln: "#FFFFFF", lw: 0.75, la: 20, a2: "oval", fh: 1, own: 1 } },
      { svg: "<g/>", sp: "4", box: [300, 72, 400, 172], rot: 30, grp: ["9"], as: { k: "pic", part: "ppt/media/cv-image1.png", crop: [0.1, 0, 0.2, 0], own: 1 } },
      { svg: "<g/>", sp: "5", box: [300, 200, 400, 240], grp: ["9"], as: { k: "shape", p: "rect", fill: "#ABCDEF", fa: 25, gs: null, own: 1 } }, { text: { x: 300, y: 200, w: 100, h: 40, paras: [{ runs: [{ t: "Boxed", pt: 12 }] }], ins: [7.2, 3.6, 7.2, 3.6], anchor: "t" }, sp: "5", box: [300, 200, 400, 240], grp: ["9"] },
      { svg: "<g/>", sp: "6", box: [450, 72, 550, 172], as: { k: "shape", p: "ellipse", grad: 1, why: "fill" } }, { svg: "<g/>", sp: "7", box: [450, 200, 550, 240], as: { k: "table", laid: 1 } },
      { svg: "<g/>", sp: "8", box: [600, 72, 600.5, 72.5], as: { k: "line", p: "line", ln: "#000000", lw: 1, own: 1 } }] };
    const ff = C.fromFile(d, "cover"), by = (sp) => ff.objs.filter((q) => q.sp === sp)[0], s2 = by("2"), l3 = by("3"), p4 = by("4"), t5 = by("5");
    check(ff.objs.length === 7 && s2.k === "shape" && s2.p === "frame" && s2.av.adj1 === 9000 && s2.fv === 1 && s2.f.gs.length === 3 && s2.f.ga === 45 && s2.f.fill === "#102030" && s2.f.fill2 === "#708090" && s2.f.grad === "lin" && s2.f.ln === "#111111" && s2.f.lw === 1.5 && s2.f.ld === "dash" && s2.f.fx[0].t === "drop" && s2.f.fx[0].a === 40
      && l3.k === "shape" && l3.p === "line" && l3.a2 === "oval" && l3.fh === 1 && l3.f.op === 20 && l3.f.lw === 0.75 && p4.k === "pic" && p4.fit === "crop" && J(p4.crop) === "[0.1,0,0.2,0]" && p4.rot === 30 && p4.g === 1 && !("p" in p4)
      && t5.k === "text" && t5.f.fill === "#ABCDEF" && t5.f.fa === 25 && t5.g === 1 && by("6").k === "art" && by("7").k === "art" && by("8").k === "art" && J(T({ cover: { made: "upload", objs: ff.objs } }).cover.objs) === J(ff.objs),
      "R6b: a reading that says its shapes in values gives the page's own kinds: a shape with its form, its adjustments, its gradient's stops and angle, its outline with its dash, its drop shadow and its flip; a line with its head and its strength; a picture with its cuts (its file's own: no picture of the theme's named); a rectangle with words a text with its box; a pattern, a table and a line with no length stay drawings; the cleaner keeps them as they are", J(ff.objs).slice(0, 600));
    // the carry of a page kept before: drawings become the kinds, at their places, in the look the page gave
    const old = { made: "upload", from: { name: "x.pptx" }, objs: [{ id: "o000002f", k: "art", sp: "2", x: 3, y: 3, w: 2, h: 1, fh: 1, hide: 1, f: { fill: "#AA0000", fa: 10, lw: 0, op: 60 } }, { id: "o000003f", k: "art", sp: "3", x: 1, y: 2.78, w: 2, h: 0, f: { ln: "#00AA00", lw: 2 } },
      { id: "o000004f", k: "art", sp: "4", x: 4.17, y: 1, w: 1.39, h: 1.39, rot: 30, g: 5, p: 2 }, { id: "o000006f", k: "art", sp: "6", x: 6.25, y: 1, w: 1.39, h: 1.39, f: { fill: "#00FF00" } }, { id: "o0000a01", k: "text", x: 1, y: 1, w: 2, h: 1, paras: [{ t: "mine" }] }] };
    const car = C.owned(old, d, null), cb = (sp) => car.objs.filter((q) => q.sp === sp)[0], c2 = cb("2"), c3 = cb("3"), c4 = cb("4"), v2 = C.owned(old, Object.assign({}, d, { v: 2 }), null);
    check(car.from.own === 1 && c2.k === "shape" && c2.x === 3 && c2.hide === 1 && c2.fh === 1 && c2.fv === 1 && c2.f.fill === "#AA0000" && !c2.f.gs && !c2.f.fill2 && c2.f.fa === 10 && !c2.f.ln && c2.f.op === 60 && c3.k === "shape" && c3.p === "line" && c3.f.ln === "#00AA00" && c3.f.lw === 2 && c3.a2 === "oval"
      && c4.k === "pic" && c4.p === 2 && c4.fit === "fill" && !c4.crop && c4.g === 5 && c4.rot === 30 && cb("6").k === "art" && cb("6").f.fill === "#00FF00" && car.objs[4].id === "o0000a01" && C.owned(car, d, null) === car && v2 === old && C.owned(null, d, null) === null && J(T({ cover: car }).cover.from) === J(car.from),
      "R6b: a page kept while its file's things were drawings is carried once: each drawing the canvas has a twin for is that kind where it stood (hidden, grouped, turned and flipped as it was), in the look the page gave it (a fill in the place of the file's gradient, no border at a width of nothing, the theme's picture in a picture's place); what has no twin stays a drawing; a reading that does not say the kinds carries nothing", J(car.objs).slice(0, 500));
    // the model: the further forms and their adjustments, a gradient's stops only while its two colours say them
    const m = T(corpus().filter((x) => x.cover && x.cover.from && x.cover.from.name === "own.pptx")[0]).cover, mo = (sp) => m.objs.filter((q) => q.sp === sp)[0];
    check(m.from.own === 1 && J(mo("1").av) === '{"adj":1000000,"adj1":12500,"adj2":2}' && mo("1").f.gs.length === 2 && Math.abs(mo("1").f.ga - 225.555) < 0.011 && mo("1").f.fill2 === "#FFFFFE"
      && Object.keys(mo("2").av).length === 8 && mo("2").f.gs.length === 3 && mo("2").f.gs[1].a === 100 && !("a" in mo("2").f.gs[2]) && !("ga" in mo("2").f)
      && !mo("3").f.gs && !mo("4").f.gs && !mo("5") && !mo("6") && mo("7").k === "pic" && !("p" in mo("7")) && mo("7").f.r === 12 && mo("8").p === 3 && m.objs.every((q) => q.id !== "o000009a")
      && !mo("10").av && !mo("10").f.gs && mo("10").a1 === "oval" && mo("11").f.gs.length === 3 && mo("11").f.ga === 0,
      "R6b: the cleaner keeps a shape's further form and its adjustments by their names (eight at most, whole numbers in range; none on a line), a gradient's stops (two to eight, each with a colour; its angle unless it runs downwards) only while the fill and the second colour say its first and last, a picture of a file's own without a picture of the theme's, and the page's mark that its things are carried; a form by a name that is none is no shape", J(m.objs).slice(0, 700));
    // ---- round step R6c: what R6b left of a file's things (decision 771)
    {
      const d6 = { w: 720, h: 405, v: 4, items: [
        { svg: "<g/>", sp: "21", box: [72, 100, 288, 101.44], as: { k: "shape", p: "roundRect", fill: "#1B5A2A", fa: 20, fx: [0, 0, 2.5, "#000000", 40], own: 1 } },
        { svg: "<g/>", sp: "22", box: [300, 72, 401.44, 72.72], rot: 0, as: { k: "shape", p: "rect", fill: "#ABCDEF", own: 1 } },
        { svg: "<g/>", sp: "23", box: [72, 200, 216, 344], as: { k: "pic", part: "ppt/media/cv-image1.png", crop: [-0.25, 0, -0.25, 0.1], own: 1 } },
        { svg: "<g/>", sp: "24", box: [400, 200, 472, 272], as: { k: "shape", p: "ellipse", fill: "#102030", ix: [1, 2, 3, "#000000", 30], soft: 4, own: 1 } },
        { svg: "<g/>", sp: "25", box: [472, 236, 600, 236], as: { k: "line", p: "line", ln: "#000000", lw: 2, ld: "dash", dp: "lgDashDot", cap: "rnd", j1: "24", j2: "99", own: 1 } },
        { text: { x: 600, y: 300, w: 100, h: 40, paras: [{ ml: 4, runs: [{ t: "One line", pt: 12 }] }], ins: [3, 2, 1, 0], wrap: false, anchor: "t" }, sp: "26", box: [600, 300, 700, 340] }] };
      const f6 = C.fromFile(d6, "cover"), b6 = (sp) => f6.objs.filter((q) => q.sp === sp)[0], h21 = b6("21"), h22 = b6("22"), p23 = b6("23"), s24 = b6("24"), l25 = b6("25"), t26 = b6("26");
      check(h21.k === "shape" && h21.p === "line" && h21.h === 0 && Math.abs(h21.y - 1.4) < 0.011 && Math.abs(h21.x - 1.01) < 0.011 && Math.abs(h21.w - 2.98) < 0.011 && h21.f.ln === "#1B5A2A" && h21.f.lw === 1.44 && h21.f.op === 80 && h21.f.cap === "rnd" && h21.f.fx[0].t === "drop"
        && h22.k === "shape" && h22.p === "line" && h22.h === 0 && !h22.f.cap && h22.f.ln === "#ABCDEF" && h22.f.lw === 0.72,
        "R6c: a hairline (a rectangle or a rounded one thinner than a shape of the page may be, filled, not outlined) is a line along its middle, as thick as it, in its colour and strength, a rounded one with round ends drawn short by half its thickness", J([h21, h22]));
      check(p23.k === "pic" && J(p23.crop) === "[0,0,0,0.1]" && Math.abs(p23.w - 1.33) < 0.011 && Math.abs(p23.x - 1.33) < 0.011 && p23.y === 2.78 && p23.h === 2,
        "R6c: a picture fitted inside its frame (a cut below nothing) stands where it shows, its cuts the ones it has", J(p23));
      check(s24.f.fx.some((e) => e.t === "inner" && e.c === "#000000" && e.a === 30 && e.x === 1) && s24.f.fx.some((e) => e.t === "blur" && e.b === 4) && l25.f.dp === "lgDashDot" && l25.f.cap === "rnd" && C.dash(l25.f) === "lgDashDot" && C.dash(Object.assign({}, l25.f, { ld: "dot" })) === null
        && J(T({ cover: { made: "upload", objs: f6.objs } }).cover.objs) === J(f6.objs),
        "R6c: an inner shadow and soft edges are effects of the page; a line's exact dash pattern and its ends are values, the pattern standing only while its kind says it; the cleaner keeps them", J([s24.f, l25.f]));
      check(l25.j1 && l25.j1.id === s24.id && l25.j1.d === 3 && !l25.j2,
        "R6c: a line the file joins to a thing is joined to that thing's dot where its end stands; an end joined to a thing that is not there stays free", J(l25));
      check(J(t26.f.ins) === "[0.1,0.03,0.01,0]" && t26.f.wrap === "none",
        "R6c: a text keeps its file's four insets (a paragraph's own left margin counted) and its words on one line where the file keeps them so", J(t26.f));
      // a page carried by R6b (its hairlines and its picture in its frame drawings) is carried again: each where its drawing stood
      const old6 = { made: "upload", from: { name: "x.pptx", own: 1 }, objs: [{ id: "o00000lf", k: "art", sp: "21", x: 2, y: 1.39, w: 3, h: 0.02, f: { fill: "#1B5A2A", fa: 20 } }, { id: "o00000nf", k: "art", sp: "23", x: 1, y: 2.78, w: 2, h: 2 },
        { id: "o00000of", k: "shape", sp: "24", p: "ellipse", x: 5.56, y: 2.78, w: 1, h: 1 }, { id: "o00000pf", k: "shape", sp: "25", p: "line", x: 6.56, y: 3.28, w: 1.78, h: 0, f: { ln: "#000000", lw: 2 } }] };
      const c6 = C.owned(old6, d6, null), q6 = (sp) => c6.objs.filter((q) => q.sp === sp)[0];
      check(c6.from.own === 2 && q6("21").k === "shape" && q6("21").p === "line" && Math.abs(q6("21").x - 2.01) < 0.011 && q6("21").y === 1.4 && q6("23").k === "pic" && Math.abs(q6("23").x - 1.33) < 0.011 && q6("25").j1 && q6("25").j1.id === "o00000of" && C.owned(c6, d6, null) === c6,
        "R6c: a page carried before is carried once more by a reading of version 4: a hairline and a picture in its frame stand where their drawings stood, a line where the file has it is joined as the file joins it", J(c6.objs).slice(0, 600));
      // a table of a file on a slide of one's own (R7's path): the page's own table, each cell's words, look, fill and edges
      const dt = { w: 720, h: 405, v: 4, items: [{ svg: "<g/>", sp: "30", box: [72, 72, 360, 144], as: { k: "table", tv: { cw: [2, 2], rh: [0.5, 0.5], cpad: [0.05, 0.1, 0.05, 0.1], rows: [[{ t: "Region", f: { fill: "#18A303", pt: 9, c: "#FFFFFF", b: 1 }, bd: { t: 0, r: 0, b: { c: "#FFFFFF", w: 1 }, l: 0 } }, { t: "Sites", f: {}, bd: { t: 0, r: 0, b: 0, l: 0 } }], [{ t: "North\nSouth", cs: 2, f: { pt: 9 }, bd: { t: 0, r: 0, b: 0, l: 0 } }, { t: "" }]] } } }] };
      const dz = C.design(dt, { w: 10, h: 5.625 }), tz = dz.objs[0], tc = C.obj(tz, "slide");
      check(tz && tz.k === "table" && tz.rows[0][0].f.fill === "#18A303" && tz.rows[0][0].bd.b.c === "#FFFFFF" && tz.rows[1][0].cs === 2 && tz.rows[1][0].t === "North\nSouth" && J(tz.cw) === "[2,2]" && tz.head === 0 && tc && tc.rows[0][0].f.fill === "#18A303" && tc.rows[1][0].cs === 2 && tc.rows[0][0].bd.b.c === "#FFFFFF",
        "R6c: on a slide made from a file (R7's path), a table of the file is the page's own table: its cells' words, look, fill, edges and spans, its widths and heights", J(tz).slice(0, 500));
      const long = JSON.parse(J(dt)); long.items[0].as.tv.rows[0][1].t = "x".repeat(700); const dl = C.design(long, { w: 10, h: 5.625 });
      check(dl.objs[0] && dl.objs[0].k === "pic" && J(C.fmt({ ld: "dash", dp: "constructor", ln: "#000000" })) === '{"ld":"dash","ln":"#000000"}' && C.dash({ ld: "dash", dp: "toString" }) === null,
        "R6c: a table with a cell longer than a cell of the page holds stays a picture of it (nothing is cut); a dash pattern's name is one of the presets only (no name an object inherits)", J([dl.objs[0] && dl.objs[0].k]));
    }
  }
  {
    // ---- round step R6d: what R6c left of a file's things (decision 799)
    const K = (as, w) => C.fileKind(as, w);
    check(K({ own: 1, k: "shape", p: "ellipse", one: 1 }, true) === "shape" && K({ own: 1, k: "shape", p: "ellipse" }, true) === "" && K({ own: 1, k: "shape", p: "rect" }, true) === "text"
      && K({ own: 1, k: "shape", p: "rect", warp: "circle", one: 1 }, true) === "text" && K({ own: 1, k: "shape", p: "rect", warp: "circle" }, true) === "" && K({ own: 1, k: "shape", p: "rect", warp: "wave", one: 1 }, true) === "",
      "R6d: the one rule: words in one look in a form that is no rectangle are a shape of the page; in more than one look they stay; words on a curve the page draws, in one look, are a text of the page; any other curve stays");
    const d7 = { w: 720, h: 405, v: 5, items: [
      { svg: "<g/>", sp: "41", box: [72, 72, 216, 144], as: { k: "shape", p: "ellipse", fill: "#102030", ln: "#FFFFFF", lw: 2, cmpd: "dbl", own: 1, one: 1 } },
      { text: { x: 72, y: 72, w: 144, h: 72, paras: [{ al: "center", runs: [{ t: "In the ring", pt: 14, f: "Calibri", c: "#FFFFFF", b: 1 }] }, { al: "center", runs: [{ t: "Two lines", pt: 14, f: "Calibri", c: "#FFFFFF", b: 1 }] }], ins: [7.2, 3.6, 7.2, 3.6], anchor: "ctr", wrap: true }, sp: "41", box: [72, 72, 216, 144] },
      { text: { x: 300, y: 72, w: 144, h: 144, paras: [{ al: "center", runs: [{ t: "ALL ROUND", pt: 24, f: "Calibri", c: "#1B5A2A" }] }], ins: [7.2, 3.6, 7.2, 3.6], anchor: "t", wrap: true }, sp: "42", box: [300, 72, 444, 216], as: { k: "shape", p: "rect", own: 1, one: 1, warp: "circle" } },
      { svg: "<g/>", sp: "43", box: [500, 72, 600, 144], as: { k: "shape", p: "hexagon", fill: "#ABCDEF", own: 1 } },
      { text: { x: 500, y: 72, w: 100, h: 72, paras: [{ runs: [{ t: "Mixed ", pt: 12, c: "#000000" }, { t: "looks", pt: 18, c: "#FF0000" }] }], ins: [7.2, 3.6, 7.2, 3.6], anchor: "t", wrap: true }, sp: "43", box: [500, 72, 600, 144] }] };
    const f7 = C.fromFile(d7, "cover"), b7 = (sp) => f7.objs.filter((q) => q.sp === sp)[0], s41 = b7("41"), t42 = b7("42"), x43 = b7("43");
    check(s41.k === "shape" && s41.p === "ellipse" && s41.t === "In the ring\nTwo lines" && s41.f.pt === 14 && s41.f.font === "Calibri" && s41.f.c === "#FFFFFF" && s41.f.b === 1 && s41.f.al === "center" && s41.f.an === "m" && s41.f.cmpd === "dbl" && s41.f.fill === "#102030",
      "R6d: words in one look in a form that is no rectangle are a shape of the page holding them (one line a paragraph, their face, size, colour, weight, alignment and anchor); a double outline is a value of its format", J(s41));
    check(t42.k === "text" && t42.f.warp === "circle" && x43.k === "text" && !x43.f.warp,
      "R6d: words on a circle in one look are a text whose words follow it; words of mixed looks in a hexagon stay a text over the file's drawing", J([t42.f, x43.k]));
    const cc = C.curve("circle", 200, 100, 10), ca = C.curve("arch", 200, 100, 10), cd = C.curve("archdn", 200, 100, 10);
    check(cc && /^M7.4 50 A92.6 42.6 0 1 1 192.6 50 A92.6 42.6 0 1 1 7.4 50$/.test(cc.d) && ca && /0 0 1 192.6 50$/.test(ca.d) && cd && /^M2.5 50/.test(cd.d) && /0 0 0 197.5 50$/.test(cd.d) && ca.len > 0 && Math.abs(cc.len - 2 * ca.len) < 0.05 && C.curve("wave", 200, 100, 10) === null && C.curve("arch", 0, 100, 10) === null
      && C.curve("circle", 200, 200, 60, 40).size > 15 && C.curve("circle", 200, 200, 60, 40).size < 30 && C.curve("circle", 200, 200, 60, 40).len >= 40 * 0.55 * C.curve("circle", 200, 200, 60, 40).size - 0.5 && C.curve("arch", 200, 100, 8, 3).size === 50,
      "R6d: the one rule says the curve a text's words follow in its box (over the top, under the foot, all round, starting at the left) and how long it is, and fits the words' size to it (as large as lets them run its length, never past half the box); another curve or a box of nothing is none", J([cc, ca, cd]));
    // step TX1 (points F187 and F189): the box a curve needs, and words of a weight and a case of their own
    { const off = []; for (const warp of ["arch", "archdn", "circle"]) for (const n of [1, 5, 28, 60]) for (const w of [60, 640, 1200]) { const b = C.curveBox(warp, w, 42.7, n, { w: 1280, h: 720 }), z = C.curve(warp, b.w, b.h, 42.7, n).size; if (!(z >= 42.5 && z < 46) || b.w > 1280 || b.h > 720) off.push([warp, n, w, b, z]); }
      const far = C.curveBox("arch", 640, 42.7, 400, { w: 1280, h: 720 });
      check(!off.length && far.w === 1280 && Math.round(far.h) === 720, "TX1: the box of a curve is as high and as wide as its words need at their own size, a single letter's too, and never larger than the slide", J([off.slice(0, 3), far])); }
    { const one = (r) => T({ v: 1, cover: { objs: [] }, main: { objs: [{ id: "o1111aaa", k: "text", x: 1, y: 1, w: 3, h: 1, paras: [{ t: "ab", runs: [Object.assign({ t: "a" }, r), { t: "b" }] }] }] }, closing: { objs: [] } }).main.objs[0].paras[0].runs;
      const u = one({ w: 600, cs: "upper" })[0]; check(u.w === 600 && u.b === 1 && u.cs === "upper", "TX1: a word keeps a weight between plain and bold, said as bold or not beside it, and its case", J(one({ w: 600, cs: "upper" })));
      check(one({ w: 300, b: 1 })[0].b === 0 && !one({ w: 450, cs: "x" }) && one({ cs: "none" })[0].cs === "none", "TX1: a weight or a case it has no name for is left out", J([one({ w: 300, b: 1 }), one({ w: 450, cs: "x" })])); }
    const th = T(r6d()).main.objs;
    check(th[0].f.warp === "circle" && th[1].f.warp === "arch" && th[1].f.cmpd === "dbl" && !("warp" in (th[2].f || {})) && !("cmpd" in (th[2].f || {})) && J(T(T(r6d())).main.objs) === J(th),
      "R6d: the cleaner keeps a curve the page draws and a double outline, and drops a curve or an outline it has no name for; cleaning again changes nothing", J(th));
    // a page carried before (own 2): a text that stood over a ring's drawing is now the ring with its words, where the text stood
    const old7 = { made: "upload", from: { name: "x.pptx", own: 2 }, objs: [{ id: "o000015f", k: "text", sp: "41", x: 1.1, y: 1, w: 2, h: 1, paras: [{ t: "Retyped" }], f: { pt: 16 } }] };
    const c7 = C.owned(old7, d7, null), q7 = c7.objs[0];
    check(c7.from.own === 3 && q7.k === "shape" && q7.p === "ellipse" && q7.t === "Retyped" && q7.x === 1.1 && q7.f.pt === 16 && q7.f.cmpd === "dbl" && C.owned(c7, d7, null) === c7,
      "R6d: a page carried before is carried once more by a reading of version 5: words that stood over a form's drawing are that form of the page with the words as the page left them", J(c7));
  }
  {
    // round step R11: fill and line
    const d = r11(), th = T(d).main.objs, sl = S(d).main ? null : null, by = (id) => th.filter((q) => q.id === id)[0] || {};
    const sd = C.clean({ slides: undefined }, "slide"), slf = C.obj(d.main.objs[1], "slide");
    check(same(by("o0r11a01").f, { fa: 20, fill: "#123456", fk: "pic", fpic: { p: 2, tile: 1, tw: 0.5, th: 0.25 } }) && !by("o0r11a02").f && slf && slf.f.fpic.src && by("o0r11a03").f.tex === "granite" && !by("o0r11a04").f.fk &&
      same(by("o0r11a05").f, { fill: "dark", fill2: "#FFEEDD", fk: "pat", pat: "diagCross" }) && !by("o0r11a06").f.fk && J(by("o0r11a07").f) === J({ fk: "bg" }),
      "R11: a fill's picture (a theme's by its place, tiled at its size; inside the format on a slide only), texture and pattern by their names, the ground; what names none is left out, and a fill of another kind keeps no gradient", J([by("o0r11a01"), by("o0r11a02"), slf, by("o0r11a07")]));
    const g8 = by("o0r11a08").f, g9 = by("o0r11a09").f, l10 = by("o0r11a10").f, l11 = by("o0r11a11").f;
    check(g8.grad === "rect" && g8.gs.length === 3 && g9.grad === "path" && !g9.fk && l10.cmpd === "tri" && l10.jn === "bev" && l10.lt === 40 && l10.dp === "lgDashDot" && J(l10.lgs.map((x) => x.p)) === "[0,60,100]" && l10.lga === 45 &&
      !l11.cmpd && !l11.jn && l11.lt === 95 && !l11.lgs,
      "R11: a gradient from the middle as a rectangle or along the form; a line's compound kind, join, transparency, exact dash and its own gradient (sorted; kept only while its first stop is the line's colour)", J([g8, g9, l10, l11]));
    const a12 = by("o0r11a12"), a13 = by("o0r11a13");
    check(a12.z1 === "sl" && !a12.z2 && a13.z1 === "ll" && !a13.z2 && !(a13.f || {}).lgs && J(C.headSize("ls")) === '{"w":5,"l":2}' && J(C.headSize()) === '{"w":3,"l":3}',
      "R11: an arrowhead's width and length at each end (medium is said by nothing; a size that is none left out)", J([a12, a13]));
    const t1 = C.texture("wood", "#336699"), t2 = C.texture("wood", "#336699"), t3 = C.texture("wood", "#336698"), pt = C.patternTile("pct50", "#000000", "#FFFFFF");
    check(t1 === t2 && t1.url !== t3.url && /^data:image\/png;base64,iVBORw0KGgo/.test(t1.url) && t1.w === 96 && C.TEXTURES.length === 8 && Object.keys(C.PATTERNS).length === 28 && (pt.svg.match(/h0.75/g) || []).length === 32,
      "R11: a texture is the same picture for the same name and colour, a PNG tile of 96 pixels; a pattern is its 8 by 8 dots in its two colours", t1.url.slice(0, 40));
    const gh = C.geom("line", 100, 0.01, { a2: "tri", lw: 2, z2: "ll" }), gm = C.geom("line", 100, 0.01, { a2: "tri", lw: 2 });
    const wid = (d0) => { const ys = d0.match(/-?[\d.]+/g).map(Number).filter((v, i) => i % 2 === 1); return Math.max(...ys) - Math.min(...ys); };
    check(Math.abs(wid(gh[1][0]) - 10) < 0.2 && Math.abs(wid(gm[1][0]) - 6) < 0.2, "R11: a large head is five times the line's width across, a medium one three", gh[1][0] + " | " + gm[1][0]);
    void sd; void sl; void gm;
  }
  {
    // round step R12: effects
    const th = T(r12()).main.objs, a = th[0].f.fx, b = th[1].f.fx, by = (L, t) => L.filter((e) => e.t === t)[0] || null;
    check(a.length === 7 && J(by(a, "drop")) === J({ t: "drop", x: 2, y: 2, b: 4, a: 40, c: "dark", s: 120, sy: 23, kx: -36 }) && !("s" in by(a, "inner")) && !("x" in by(a, "glow"))
      && J(by(a, "refl")) === J({ t: "refl", a: 50, s: 55, d: 4, b: 0.5 }) && by(a, "3d").bv === "circle" && by(a, "3d").mat === "metal" && by(a, "3d").lit === "sunrise" && by(a, "3d").cc === "white" && by(a, "3d").pv === 45,
      "R12: a shadow keeps its size and its perspective, an inner shadow, a glow, soft edges, a reflection and the 3-D format and rotation each keep what their kind has; one effect of each kind, eight at most", J(a));
    const t3 = by(b, "3d");
    check(!t3.bv && !t3.mat && !t3.lit && !t3.dc && t3.rx === 359.9 && t3.pv === 0 && t3.dz === 200 && by(b, "refl").s === 1 && by(b, "refl").a === 100 && !by(b, "glow").c,
      "R12: a bevel, a material or a lighting that is none is left out, a colour that is an address too; numbers are brought into their range", J(b));
    const P = C.FX_PRESETS, o = C.shadowAt(90, 3);
    check(C.fxOne({ t: "refl", s: 150 }).s === 100 && P.drop.length === 9 && P.inner.length === 9 && P.persp.length === 5 && o.x === 0 && o.y === 3 && C.BEVELS.length === 12 && C.MATERIALS.length === 10 && C.LIGHTS.length === 15
      && P.drop.concat(P.inner, P.persp).every((p) => J(C.fxOne(Object.assign({ t: "drop" }, p[1]))) === J(Object.assign({ t: "drop" }, p[1]))),
      "R12: a reflection shows at most the whole thing; the presets are values a shadow keeps as they are (nine outer, nine inner, five in perspective); an offset from its angle and distance", J(o));
    check(J(T(T(r12())).main.objs) === J(th), "R12: cleaning effects that were cleaned changes nothing");
  }
  {
    // round step R13: text options and word styles
    const S = (v) => JSON.stringify(v, (k, x) => (x && typeof x === "object" && !Array.isArray(x) ? Object.keys(x).sort().reduce((o, n) => { o[n] = x[n]; return o; }, {}) : x));
    const th = T(r13()).main.objs, a = th[0].f, b = th[1].f || {}, c = th[2].f || {};
    check(a.tfk === "grad" && a.tc2 === "deep" && a.tga === 45 && a.tln === "#223344" && a.tlw === 1.5 && a.cols === 3 && a.cgap === 0.4 && a.dir === "stk" && J(a.ins) === J([0.2, 0.1, 0.3, 0.05]) && a.wrap === "none"
      && J(a.tfx.map((e) => e.t)) === J(["drop", "glow", "refl"]),
      "R13: a gradient in the letters, their outline, a shadow, a glow and a reflection on the words (one of each, no other kind), columns and the room between them, a stacked direction, four insets and one line are kept", J(a));
    check(!b.tfk && !b.tga && !b.tln && !b.tlw && !b.cols && !b.cgap && !b.tfx && c.cols === 6 && c.cgap === 2 && !c.tfk && !c.dir && !c.tc2,
      "R13: a gradient with no second colour, an outline that is none, one column and effects that are no list are left out; hollow letters need an outline; columns are six at most", J([b, c]));
    check(J(T(T(r13())).main.objs) === J(th), "R13: cleaning text options that were cleaned changes nothing");
    const L = { sizes: { title: 30, subtitle: 15, heading: 20, body: 12, small: 9 } }, F = { head: "Head Face", body: "Body Face" };
    const all = C.TEXT_STYLES.map((t) => C.textStyle(t[0], L, F)), w = C.WORD_STYLES.map((t) => C.wordStyle(t[0]));
    check(C.TEXT_STYLES.length === 7 && all.every((v) => v && v.pt >= 6 && C.fmt(v)) && all[0].pt === 30 && all[0].font === "Head Face" && all[3].font === "Body Face" && all[4].i === 1 && C.textStyle("nothing", L, F) === null
      && w.length === 10 && w.every((v) => v && S(C.fmt(v) || {}) === S(v)) && C.wordStyle("constructor") === null,
      "R13: seven text styles made from the theme's sizes and faces, ten word styles of the theme's own colours; each is a format the cleaner keeps whole", J([all[0], w[1]]));
    const st = C.styled({ c: "#111111", pt: 40, tln: "brand", tfx: [{ t: "glow" }], al: "center" }, "word", "plain"), st2 = C.styled({ pt: 40, al: "right", tfk: "none", tln: "dark" }, "text", "caption", L, F);
    check(!st.tln && !st.tfx && st.pt === 40 && st.al === "center" && st2.pt === 9 && st2.al === "right" && st2.tfk === "none" && st2.c === "grey",
      "R13: a style clears only the keys it names: a word style keeps the size and alignment, a text style keeps the letters' own look", J([st, st2]));
    const wc = C.wordCss({ c: "#112233", tfk: "grad", tc2: "#445566", tga: 0, tln: "#000000", tlw: 2, cols: 2, cgap: 0.5, dir: "stk", tfx: [{ t: "drop", x: 1, y: 1, b: 2, a: 50, c: "#000000" }, { t: "glow", b: 6, a: 50, c: "#FF0000" }, { t: "refl", a: 40, s: 50, d: 1 }] }, (x) => x, 2);
    check(/linear-gradient\(90deg,#112233,#445566\)/.test(wc.para.backgroundImage) && wc.para.webkitTextFillColor === "transparent" && wc.box.webkitTextStroke === "4px #000000" && wc.box.columnCount === "2" && wc.box.columnGap === "72px"
      && wc.box.writingMode === "vertical-rl" && wc.box.textOrientation === "upright" && (wc.box.textShadow.match(/rgba/g) || []).length === 4 && /^below 2px/.test(wc.box.webkitBoxReflect) && J(C.wordCss({}, (x) => x, 1)) === J({ box: {}, para: {} }),
      "R13: one rule says how words look on the page: a gradient laid on each line, an outline, a shadow and a glow as the words' own shadows, a reflection, columns, stacked letters", J(wc));
  }
  {
    // round step R15: a form's points, written back as a free form with its curves; edited; a line drawn by hand smoothed
    const o = T(r15()).main.objs, by = (id) => o.filter((q) => q.id === id)[0];
    check(J(by("o0r15a01").fq) === J(r15().main.objs[0].fq) && J(by("o0r15a02").fq) === J([[1], 0, 0]) && J(by("o0r15a03").fq) === J([[0, 0, -1000000, 1100000, 1, 2, 2, 0, 0, 0, 0, 1, 1, 1, 1, 1]]) && !by("o0r15a04").fq && !by("o0r15a05")
      && J(T(T(r15())).main.objs) === J(o),
      "R15: a free form keeps its curves beside its points, a run's entry or 0 (open, then each point's kind and handles); an entry that does not fit its run is 0; kinds that are none are corners; handles held from -1000000 to 1100000; a preset keeps none", J(o.map((q) => [q.id, q.fq])));
    const pr = (p, w, h, o2) => C.points(Object.assign({ op: "read", p, w, h }, o2 || {})), wr = (runs, box) => C.points({ op: "write", runs, box: box || { x: 0, y: 0, w: 2, h: 1 } });
    const path = (q) => C.geom("free", q.w * 72, q.h * 72, q).map((g) => g[0]).join(" "), sample = (q) => C.outline({ paths: C.geom(q.p, q.w * 72, q.h * 72, q).filter((g) => g[1]).map((g) => g[0]), scale: 72, box: q });
    const area = (parts) => parts.reduce((s, part) => s + Math.abs(part.reduce((a, c) => { let t = 0; for (let i = 0; i < c.length; i++) { const p = c[i], q = c[(i + 1) % c.length]; t += p[0] * q[1] - q[0] * p[1]; } return a + t / 2; }, 0)), 0);
    const close = (a, b) => J((a || []).map((c) => c && c.length)) === J((b || []).map((c) => c && c.length)) && (a || []).every((c, r) => !c || c.every((v, i) => Math.abs(v - b[r][i]) <= 3));
    const forms = ["rect", "ellipse", "roundRect", "star5", "rightArrow", "wedgeEllipseCallout", "cloudCallout", "donut", "teardrop", "heart", "moon", "chevron"], same = forms.map((p) => {
      const box = { x: 1, y: 1, w: 2, h: 1.2 }, w = wr(pr(p, 2, 1.2), box), q = Object.assign({ k: "shape", p: "free" }, w), a0 = area(sample(Object.assign({ k: "shape", p }, box))), a1 = area(sample(q));
      const again = wr(pr("free", q.w, q.h, q), q);
      return [p, Math.abs(a0 - a1) < 0.004 && (/Callout|heart/.test(p) || (Math.abs(q.x - 1) < 1e-6 && Math.abs(q.w - 2) < 0.002)) && close(again.fp, q.fp) && close(again.fq, q.fq) && Math.abs(again.x - q.x) < 1e-4, +a0.toFixed(4), +a1.toFixed(4)];
    });
    check(same.every((x) => x[1]), "R15: a form read as points and written back as a free form covers the same area in the same box (arcs as curves; a form drawn past its box, a callout's pointer or a heart's curves, takes them in), and a free form read and written again is the same (to three parts in a hundred thousand)", J(same));
    const fl = pr("rtTriangle", 2, 1, { fh: 1 }), tb = wr(pr("rect", 2, 1), { x: 1, y: 1, w: 2, h: 1, rot: 90 });
    check(J(fl[0].pts.map((p) => [p.x, p.y])) === J([[2, 1], [2, 0], [0, 1]]) && Math.abs(tb.x - 1) < 1e-9 && Math.abs(tb.y - 1) < 1e-9 && Math.abs(C.points({ op: "local", box: { x: 1, y: 1, w: 2, h: 1, rot: 90 }, at: { x: 2.5, y: 0.5 } }).x) < 1e-9,
      "R15: a flipped form is read as it is drawn; a turned box written back stays where it stood; a point of the page is read in the box's own frame", J([fl[0].pts, tb]));
    const sq = pr("rect", 2, 2), mv = C.points({ op: "move", runs: sq, r: 0, i: 2, part: "pt", to: { x: 3, y: 3 } }), w2 = wr(mv, { x: 0, y: 0, w: 2, h: 2 });
    const ins = C.points({ op: "insert", runs: sq, r: 0, i: 0, t: 0.5 }), cv = C.points({ op: "segment", runs: sq, r: 0, i: 1, curved: true }), hd = C.points({ op: "move", runs: C.points({ op: "kind", runs: cv, r: 0, i: 2, kind: "smooth" }), r: 0, i: 2, part: "in", to: { x: 2.5, y: 1 } });
    const ov = pr("ellipse", 2, 2), cut = C.points({ op: "insert", runs: ov, r: 0, i: 0, t: 0.3 }), rm = C.points({ op: "remove", runs: sq, r: 0, i: 1 }), tri = pr("triangle", 1, 1);
    check(sq[0].pts.length === 4 && J([w2.w, w2.h]) === J([3, 3]) && w2.fp[0].length === 8 && !w2.fq && ins[0].pts.length === 5 && J([ins[0].pts[1].x, ins[0].pts[1].y]) === J([1, 0]) && sq[0].pts.length === 4
      && cv[0].pts[1].oy !== 0 && hd[0].pts[2].k === 1 && Math.abs(hd[0].pts[2].ox - 1.5) < 1e-9 && Math.abs(hd[0].pts[2].oy - 3) < 1e-9
      && Math.abs(area(sample(Object.assign({ k: "shape", p: "free" }, wr(cut, { x: 0, y: 0, w: 2, h: 2 })))) - Math.PI) < 0.004 && rm[0].pts.length === 3 && C.points({ op: "remove", runs: tri, r: 0, i: 0 }) === null
      && C.points({ op: "move", runs: sq, r: 0, i: 9, part: "pt", to: { x: 0, y: 0 } }) === null && C.points({ op: "kind", runs: sq, r: 0, i: 0, kind: "round" }) === null,
      "R15: a point moved takes the box with it; one added on a straight side stands on it, on a curve keeps the curve; a side made curved; a smooth point's handles stay in one line and as long; a point removed (a run keeps three); the input is never changed; what is none is refused", J([w2, ins[0].pts[1], hd[0].pts[2]]));
    const S = [{ open: true, pts: [{ x: 0, y: 0, ix: 0, iy: 0, ox: 1, oy: 1, k: 0 }, { x: 3, y: 0, ix: 2, iy: -1, ox: 3, oy: 0, k: 0 }] }], sw = C.points({ op: "write", runs: S, box: { x: 0, y: 0, w: 0, h: 0 } });
    const sc = T({ main: { objs: [{ id: "o0r15s01", k: "shape", p: "free", x: sw.x, y: sw.y, w: sw.w, h: sw.h, fp: sw.fp, fq: sw.fq }] } }).main.objs[0], two = C.points({ op: "write", runs: [{ open: true, pts: [{ x: 0, y: 0 }, { x: 2, y: 1 }] }], box: { x: 0, y: 0, w: 0, h: 0 } });
    check(J(sc.fq) === J(sw.fq) && sw.fp[0].length === 6 && J(two.fp) === J([[0, 0, 50000, 50000, 100000, 100000]]) && J(two.fq) === J([[1]]),
      "R15: a curve whose handles reach far beyond it keeps them through the cleaner; a run of two points takes a third in the middle of its first side, never a point twice", J([sw, sc.fq, two]));
    const nr = C.points({ op: "near", runs: ov, at: { x: 2.1, y: 1 } }), far2 = C.points({ op: "near", runs: ov, at: { x: 3, y: 1 }, reach: 0.2 });
    check(nr && Math.abs(nr.x - 2) < 0.001 && Math.abs(nr.y - 1) < 0.002 && Math.abs(nr.d - 0.1) < 0.002 && far2 === null, "R15: the nearest place on an outline, and none beyond reach", J(nr));
    const hand = Array.from({ length: 200 }, (_, i) => [i / 50, Math.sin(i / 20) * 0.6 + (i % 2) * 0.002]), sm = C.smooth({ pts: hand }), ring = C.smooth({ pts: Array.from({ length: 101 }, (_, i) => [1 + Math.cos(i / 50 * Math.PI), 1 + Math.sin(i / 50 * Math.PI)]), reach: 0.1 });
    const ringF = Object.assign({ k: "shape", p: "free" }, C.points({ op: "write", runs: [ring], box: { x: 0, y: 0, w: 2, h: 2 } }));
    check(sm && sm.open && sm.pts.length >= 6 && sm.pts.length <= 20 && J(sm) === J(C.smooth({ pts: hand })) && ring && !ring.open && ring.pts.length >= 6 && Math.abs(area(sample(ringF)) - Math.PI) < 0.08 && C.smooth({ pts: [[0, 0]] }) === null
      && /^M[^Z]+$/.test(path(Object.assign({ w: 2, h: 1 }, C.points({ op: "write", runs: [sm], box: { x: 0, y: 0, w: 2, h: 1 } })))) && C.geom("free", 72, 72, C.points({ op: "write", runs: [sm], box: { x: 0, y: 0, w: 1, h: 1 } }))[0][1] === false,
      "R15: a line drawn by hand is a few smooth curves, the same every time; one that comes back to its start is closed and filled; an open one is a line, never filled", J([sm.pts.length, ring.pts.length, area(sample(ringF))]));
  }
  {
    // round step R14: free forms, and the one rule that merges outlines
    const o = T(r14()).main.objs, by = (id) => o.filter((q) => q.id === id)[0];
    check(by("o0r14a01") && J(by("o0r14a01").fp) === J([[0, 0, 100000, 0, 100000, 100000, 0, 100000], [25000, 25000, 25000, 75000, 75000, 75000, 75000, 25000]]) && !by("o0r14a01").av && by("o0r14a01").t === "Free"
      && J(by("o0r14a02").fp) === J([[0, 100000, 50000, 50000, 100000, 0]]) && !by("o0r14a03") && !by("o0r14a04") && by("o0r14a05") && !by("o0r14a05").fp && by("o0r14a06").fp.length === 256 && J(by("o0r14a07").fp) === J([[0, 0, 10, 0, 0, 10]]),
      "R14: a free form keeps its outline as runs of whole numbers inside its box (a hole as a further run), 256 runs and 4000 points at most; a run too short, odd or of no numbers goes; a free form with no outline is none; a preset keeps no outline", J(o.map((q) => [q.id, q.fp && q.fp.length])));
    check(J(T(T(r14())).main.objs) === J(o), "R14: cleaning free forms that were cleaned changes nothing");
    const g = C.geom("free", 144, 72, { fp: by("o0r14a01").fp });
    check(g.length === 1 && g[0][0] === "M0 0 L144 0 L144 72 L0 72 Z M36 18 L36 54 L108 54 L108 18 Z" && g[0][1] && !C.geom("free", 10, 10, {}).length, "R14: a free form is drawn as one path of its runs", J(g));
    const sh = (p, x, y, w, h, b) => C.outline({ paths: C.geom(p, w * 72, h * 72, {}).filter((a) => a[1]).map((a) => a[0]), box: Object.assign({ x, y, w, h }, b || {}) });
    const M = (op, things) => C.merge({ op, things }).pieces, A = (ps) => ps.reduce((s, p) => s + p.area, 0), near = (a, b, t) => Math.abs(a - b) < (t || 0.002), ops = (things) => C.MERGES.map((op) => M(op, things));
    // the area a piece's own outline covers (an inner run runs the other way), against the area the rule says
    const own = (p) => Math.abs(p.fp.reduce((s, c) => { let a = 0; for (let i = 0; i < c.length; i += 2) { const j = (i + 2) % c.length; a += c[i] * c[j + 1] - c[j] * c[i + 1]; } return s + a / 2; }, 0)) / 1e10 * p.w * p.h;
    const r1 = sh("rect", 0, 0, 2, 2), r2 = sh("rect", 1, 1, 2, 2), [j, x, s, v, c] = ops([r1, r2]);
    check(j.length === 1 && near(A(j), 7) && j[0].fp.length === 1 && j[0].fp[0].length === 16 && J([j[0].x, j[0].y, j[0].w, j[0].h]) === J([0, 0, 3, 3]) && near(A(x), 6) && x[0].fp.length === 2 && s.length === 3 && J(s.map((p) => +p.area.toFixed(3)).sort()) === J([1, 3, 3]) && near(A(v), 1) && J([v[0].x, v[0].y, v[0].w, v[0].h]) === J([1, 1, 1, 1]) && v[0].fp[0].length === 8 && near(A(c), 3) && c[0].fp[0].length === 12
      && [j, x, s, v, c].every((ps) => ps.every((p) => near(own(p), p.area, 0.001))),
      "R14: two squares that overlap: joined 7 square inches in eight corners, combined 6 in two runs, split into three pieces, their overlap 1, the first without the second 3 in six corners; each piece's outline covers the area said", J([A(j), A(x), s.map((p) => p.area), A(v), A(c)]));
    const e1 = sh("ellipse", 0, 0, 2, 2), e2 = sh("ellipse", 1, 0, 2, 2), lens = 2 * Math.PI / 3 - Math.sqrt(3) / 2, [ej, ex, es, ev, ec] = ops([e1, e2]);
    check(near(A(ej), 2 * Math.PI - lens, 0.01) && near(A(ex), 2 * Math.PI - 2 * lens, 0.012) && es.length === 3 && near(A(es), A(ej), 0.0005) && near(A(ev), lens, 0.006) && near(A(ec), Math.PI - lens, 0.006) && near(A(ej) - A(ev), A(ex), 0.0005) && near(A(ec) + A(ev) + A(M("cut", [e2, e1])), A(ej), 0.0005),
      "R14: two circles that overlap (curves cut into chords a thousandth of an inch from them): the areas of the five are those of the lens they share, and add up exactly", J([A(ej), A(ex), A(es), A(ev), A(ec), lens]));
    const big = sh("rect", 0, 0, 4, 4), small = sh("ellipse", 1, 1, 2, 2), [nj, nx, ns, nv, nc] = ops([big, small]);
    check(near(A(nj), 16) && nj[0].fp.length === 1 && nx[0].fp.length === 2 && near(A(nx), 16 - A(nv), 0.0005) && ns.length === 2 && ns[0].fp.length === 2 && ns[1].fp.length === 1 && near(A(nv), Math.PI, 0.006) && nc[0].fp.length === 2 && !M("cut", [small, big]).length,
      "R14: a shape inside another: joined the outer one, combined and cut out the outer one with a hole, split the ring and the inner one, their overlap the inner one; the inner without the outer is nothing", J([A(nj), A(nx), ns.map((p) => p.fp.length), A(nv)]));
    const t1 = sh("rect", 0, 0, 1, 1), t2 = sh("rect", 1, 0, 1, 1), t3 = sh("rect", 1, 1, 1, 1), far = sh("rect", 5, 5, 1, 1), [tj, tx, ts, tv, tc] = ops([t1, t2]), [dj, dx, ds, dv, dc] = ops([t1, far]), cj = M("join", [t1, t3]), cs = M("split", [t1, t3]);
    check(tj.length === 1 && tj[0].fp.length === 1 && tj[0].fp[0].length === 8 && near(A(tj), 2) && near(A(tx), 2) && ts.length === 2 && !tv.length && near(A(tc), 1) && tc[0].fp[0].length === 8
      && dj.length === 1 && dj[0].fp.length === 2 && near(A(dj), 2) && J([dj[0].x, dj[0].y, dj[0].w, dj[0].h]) === J([0, 0, 6, 6]) && near(A(dx), 2) && ds.length === 2 && !dv.length && near(A(dc), 1) && cj[0].fp.length === 2 && cs.length === 2,
      "R14: two squares that share a side join into one rectangle of four corners and share nothing; two that meet at a corner, or stand apart, join into one free form of two runs, split into two, overlap nowhere", J([tj.map((p) => p.fp), A(tx), ts.length, tv.length, dj.map((p) => p.fp.length), cj[0].fp.length]));
    const rot = sh("rect", 0, 0, 2, 2, { rot: 45 }), fl = sh("rtTriangle", 0, 0, 2, 2, { fh: 1 }), fl0 = sh("rtTriangle", 0, 0, 2, 2), fr = sh("frame", 0, 0, 2, 2), st = sh("star5", 0.3, 0.2, 2, 2, { rot: 20, fv: 1 });
    const oct = M("overlap", [r1, rot]), tri = M("overlap", [fl, sh("rect", 1, 0, 1, 2)]), tri0 = M("overlap", [fl0, sh("rect", 1, 0, 1, 2)]), hole = M("overlap", [fr, sh("rect", 0.9, 0.9, 0.2, 0.2)]), three = ops([r1, rot, st]), inc = M("join", [r1, rot, st]), exc = A(M("cut", [r1, rot, st])) + A(M("cut", [rot, r1, st])) + A(M("cut", [st, r1, rot]));
    check(near(A(oct), 8 * (Math.SQRT2 - 1), 0.002) && oct[0].fp[0].length === 16 && near(A(tri), 1.5, 0.002) && near(A(tri0), 0.5, 0.002) && !hole.length && near(A(three[2]), A(three[0]), 0.0005) && A(three[3]) > 0.5 && A(three[3]) < A(three[4]) + A(three[3]) && exc < A(inc)
      && J(M("split", [r1, rot, st])) === J(three[2]) && three[2].length > 6,
      "R14: a turned square over a square leaves an octagon; a flipped form is read flipped; the hole of a frame holds nothing; three forms split into pieces that together are their join; the same forms always give the same pieces", J([A(oct), A(tri), A(tri0), hole.length, three.map(A), three[2].length]));
    const gr = C.merge({ op: "overlap", things: [sh("ellipse", 0.333, 0.777, 1.111, 0.913), sh("rect", 0.5, 0.5, 2, 2)], grid: 0.01, least: 0.05 }).pieces[0], tiny = C.merge({ op: "overlap", things: [sh("rect", 0, 0, 1, 1), sh("rect", 0.99, 0, 1, 1)], grid: 0.01, least: 0.05 }).pieces[0];
    check(gr && [gr.x, gr.y, gr.w, gr.h].every((n) => near(n * 100, Math.round(n * 100), 1e-6)) && near(own(gr), gr.area, 0.001) && tiny && tiny.w === 0.05 && near(own(tiny), 0.01, 0.0005)
      && !C.merge({ op: "join", things: [r1] }).pieces.length && !C.merge({ op: "melt", things: [r1, r2] }).pieces.length && !C.merge({}).pieces.length && !C.merge({ op: "join", things: [[], "x"] }).pieces.length && !C.merge({ op: "join", things: [[[[[0, 0], [1, 1]]]], [[[[NaN, 0], [1, 0], [1, 1]]]]] }).pieces.length,
      "R14: on the caller's grid a piece's box is set round its outline, which stays where it is; no box under the least; one thing, a way that is none, outlines that are none: nothing", J([gr && [gr.x, gr.y, gr.w, gr.h, own(gr), gr.area], tiny]));
    const R4 = (x, y, w, h) => [[[x, y], [x + w, y], [x + w, y + h], [x, y + h]]], ga = [], gb = []; for (let i = 0; i < 17; i++) { ga.push(R4(i, 0, 0.5, 17)); gb.push(R4(0, i, 17, 0.5)); }
    const j9 = C.merge({ op: "join", things: [ga.slice(0, 9).map((p) => [p[0].map((q) => [q[0], Math.min(q[1], 9)])]), gb.slice(0, 9).map((p) => [p[0].map((q) => [Math.min(q[0], 9), q[1]])])] }).pieces;
    const many = C.MERGES.map((op) => C.merge({ op, things: [ga, gb] }).pieces), sq = Array.from({ length: 32 }, (_, i) => [R4(i * 2, 0, 1, 1)]);
    check(j9.length === 1 && j9[0].fp.length === 65 && near(A(j9), 60.75, 0.001) && near(A(many[1]), 144.5, 0.001) && many[2].length === 867 && near(A(many[3]), 72.25, 0.001) && near(A(many[4]), 72.25, 0.001) && many[3].length === 2 && many.slice(1).every((ps) => ps.every((p) => p.fp.length <= 256 && near(own(p), p.area, 0.001)))
      && !C.merge({ op: "join", things: sq }).pieces.length && near(A(C.merge({ op: "join", things: sq.slice(0, 30) }).pieces), 30),
      "R14: a result of more runs than a piece holds comes as several pieces, nothing dropped (two grids of seventeen bars: 289 squares shared; nine bars joined keep their 64 holes); more than thirty things are refused whole", J([many.map(A), many.map((ps) => ps.length)]));
    const cur = C.outline({ paths: ["M0 0 C0 72 72 72 72 0 Z", "M0 0 Q36 72 72 0 Z m10 10 l5 0 l0 5 z", "M0 0 H72 V72 H0 Z M0 0 L1 1"], box: { x: 0, y: 0, w: 1, h: 1 } }), ar = (c) => Math.abs(c.reduce((s, p, i) => { const q = c[(i + 1) % c.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2);
    check(cur.length === 3 && near(ar(cur[0][0]), 0.75 * 0.8, 0.001) && near(ar(cur[1][0]), 1 / 3, 0.001) && cur[1].length === 2 && near(ar(cur[1][1]), 12.5 / 5184, 1e-5) && cur[2].length === 1 && cur[2][0].length === 4,
      "R14: an outline reads a path's curves (cubic, quadratic, arcs), its lines and its closed runs, also written from where it stands; a run of two points is none", J([ar(cur[0][0]), ar(cur[1][0]), cur[1].length, cur[2].map((c) => c.length)]));
  }
  {
    // round step R16: a thing's own name and whether it is hidden; a drawing of one's own read into outlines (an SVG, by one rule)
    const o = T(r16()).main.objs, by = (id) => o.filter((q) => q.id === id)[0];
    check(by("o0r16a01").nm === "My badge" && by("o0r16a02").nm.length === 60 && by("o0r16a02").hide === 1 && !("nm" in by("o0r16a03")) && by("o0r16a03").hide === 1 && by("o0r16a04").fp && by("title").hide === 1 && by("title").nm === "The title"
      && J(T(T(r16())).main.objs) === J(o),
      "R16: a thing keeps its own name (one line, 60 letters at most; none that is no text) and whether it is hidden; cleaned twice, the same", J(o.map((q) => [q.id, q.nm, q.hide])));
    const own = C.clean({ v: 1, slides: {} }, "slide"), own2 = C.obj ? null : null; void own; void own2;
    const fr1 = C.framed({ title: { k: "title", x: 0.5, y: 0.4, w: 9, h: 0.4 } }, {}), fr2 = C.framed({ title: { k: "title", x: 0.5, y: 0.4, w: 9, h: 0.4, hide: 1 } }, {});
    check(fr1 === true && fr2 === false, "R16: a slide whose title is hidden brings its own frame (the still frame would show the title)", J([fr1, fr2]));
    const S = (t) => C.svgOf({ as: "shape", text: t }), I = (t) => C.svgOf({ as: "icon", text: t });
    const tri = S('<svg viewBox="0 0 40 20"><script>alert(1)</script><style>path{fill:red}</style><defs><path d="M0 0h999v999z"/></defs><g transform="translate(5 0) scale(2 1)"><path d="M0 0H20L10 20Z"/></g></svg>');
    const arc = S('<svg><path d="M0 0a5 5 0 015 5l0 5h-5z"/></svg>'), sq = S('<svg><rect x="0" y="0" width="10" height="10" rx="2"/><circle cx="5" cy="5" r="2"/></svg>');
    check(J(tri.fp) === J([[0, 0, 100000, 0, 50000, 100000]]) && tri.r === 2 && !tri.fq && arc.fp && arc.fq && arc.fp[0].length >= 6 && arc.r === 0.5 && sq.fp.length === 2 && sq.r === 1,
      "R16: a drawing of one's own becomes a free form: its groups' transforms laid on, defs, styles and scripts passed over, an arc's two flags read together, a rounded box and a ring as two runs; its proportions said", J([tri, arc.fp, arc.r, sq.fp.length]));
    const ic = I('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 12h16"/><rect x="8" y="8" width="8" height="8" fill="#000" stroke="none"/><line x1="0" y1="0" x2="24" y2="24" display="none"/></svg>');
    const loose = I('<svg width="100" height="50"><polygon points="10,10 90,10 50,40" style="fill:#000"/></svg>');
    check(ic.s && ic.s.length === 2 && ic.s[0][0] === 0 && ic.s[0][1] === "M400 1200L2000 1200" && ic.s[1][0] === 1 && /^M800 800L1600 800/.test(ic.s[1][1]) && loose.s && loose.s.length === 1 && loose.s[0][0] === 1 && /^M[0-9 LZ]+$/.test(loose.s[0][1]),
      "R16: an icon of one's own keeps its outlines on the icon's 24 (whole numbers on 2400): a line drawn by its line, a filled mark by its fill, what is hidden passed over", J([ic, loose]));
    const why = [I("<html><body>no</body></html>"), I("<svg><text>words</text><image href='x.png'/></svg>"), S("<svg>" + "<path d='M0 0h1v1z'/>".repeat(1500) + "</svg>"), I("x".repeat(500000)), S(null)];
    check(why.every((w) => typeof w.why === "string" && !w.fp && !w.s), "R16: what cannot be drawn is said in words: no SVG, no outline (only words and a picture), too many points, too large, nothing", J(why));
    const t0 = Date.now(), inf = I('<svg viewBox="0 0 1e999 10"><path d="M0 0L5 5L0 5z"/></svg>'); I("<svg>" + "<a ".repeat(130000)); I("<svg>" + '<a "'.repeat(100000));
    check(inf.s && /^[MLCZ0-9 -]+$/.test(inf.s[0][1]) && Date.now() - t0 < 3000, "R16: a frame that is no finite number is passed over (no NaN in a path); unclosed tags are read in a moment, never a hang (the independent checker's findings)", J([inf, Date.now() - t0]));
  }
  {
    // round step R8: a page of the portal delivered as a slide's own things. The delivery left the code with step CL8; a layout kept
    // from it is still read: its mark, what the page held (a text may be smaller than six points), never a live piece (no kind any more)
    const many = []; for (let i = 0; i < 300; i++) many.push({ k: "text", x: 1, y: 1, w: 1, h: 0.2, paras: [{ t: "t" + i }], f: { pt: 4.2 } });
    const doc = C.clean({ v: 1, slides: { "page-impact": { tk: 1, objs: many.concat([{ k: "live", x: 1, y: 1, w: 2, h: 1, n: 3, f: { op: 50, fill: "#FF0000" }, t: "<b>x</b>" }, { k: "live", x: 1, y: 1, w: 2, h: 1, n: 99 }, { k: "live", x: 1, y: 1, w: 2, h: 1 }]) }, "page-raci": { tk: 7, objs: [] }, abcd1234: { tk: 1, objs: many.slice(0, 100).concat([{ k: "live", x: 1, y: 1, w: 2, h: 1, n: 0 }]) } } }, "slide").slides;
    const pg = doc["page-impact"], lv = pg.objs.filter((q) => q.k === "live");
    check(pg.tk === 1 && pg.objs.length === C.LIMITS.pobjs && pg.objs[0].f.pt === 4.2 && !("tk" in doc["page-raci"]) && !("tk" in doc.abcd1234) && doc.abcd1234.objs.length === C.LIMITS.objs && !doc.abcd1234.objs.some((q) => q.k === "live") && !lv.length,
      "R8: a page's layout keeps its mark of delivery (1 or 2, nothing else) and up to " + C.LIMITS.pobjs + " things; a slide of one's own keeps neither the mark, more than " + C.LIMITS.objs + " things, nor a live piece; a text keeps a size under six points; no live piece is kept anywhere (step CL8)", J([pg.tk, pg.objs.length, doc.abcd1234.objs.length]));
    check(typeof C.apart === "undefined", "CL8: the rule that read a page as the browser laid it out (R8) left the canvas");
  }
  {
    // step N13: a logo box on a slide keeps a file of its own (a slide's own box, and a part of its theme as this slide has it); a
    // theme's canvas keeps none; a live object is kept only while the fixed rule lets its text through
    const PNG = "data:image/png;base64,iVBORw0KGgo=", OK = '<div class="ring"></div><style>.ring{width:80px;height:80px;border-radius:50%;animation:p 2s infinite}@keyframes p{to{transform:scale(1.4)}}</style><script>requestAnimationFrame(function f(){requestAnimationFrame(f)})</script>';
    const d = C.clean({ v: 1, slides: { abcd: { objs: [{ k: "logo", x: 1, y: 1, w: 1, h: 0.4, src: PNG, lg: 3 }, { k: "logo", x: 2, y: 1, w: 1, h: 0.4, src: "data:text/html;base64,AAAA" }, { k: "logo", x: 3, y: 1, w: 1, h: 0.4, src: "data:image/svg+xml;base64,AAAA" }],
      own: { o1234567: { k: "logo", x: 8, y: 5, w: 1, h: 0.4, lg: 0, src: PNG }, o1234568: { k: "logo", x: 8, y: 5, w: 1, h: 0.4, lg: 0 } } } } }, "slide").slides.abcd;
    const th = C.clean({ v: 2, main: { objs: [{ k: "logo", x: 1, y: 1, w: 1, h: 0.4, lg: 0, src: PNG }, { k: "html", x: 1, y: 1, w: 3, h: 2, src: OK }] } }, "theme").main.objs;
    check(d.objs.length === 3 && d.objs[0].src === PNG && d.objs[0].lg === -1 && !("src" in d.objs[1]) && !("src" in d.objs[2]) && d.own.o1234567.src === PNG && d.own.o1234567.lg === -1 && d.own.o1234568.lg === 0 && !("src" in d.own.o1234568) &&
      th.length === 1 && th[0].k === "logo" && th[0].lg === 0 && !("src" in th[0]) && J(C.clean({ v: 1, slides: { abcd: d } }, "slide").slides.abcd) === J(d),
      "N13: a logo box on a slide keeps its own file (a picture a slide may keep, never an address of another kind), on a box of its own and on its theme's box as this slide has it; a theme's canvas keeps no file in a logo box and no live object; cleaned twice, the same", J([d, th]));
    const R = (t) => C.htmlRule(t), W = (t) => R(t).why.join(",");
    const site = '<!doctype html><html><head><script src="https://cdn.example/x.js"></script><link rel="stylesheet" href="//cdn.example/site.css"><style>@font-face{font-family:a;src:url(https://f.example/a.woff2)}body{background:url("http://p.example/b.png")}</style></head><body><nav><a href="about.html">About</a></nav><form><input name="q"></form><iframe src="x"></iframe><script>fetch("/api");location.href="https://e.example"</script></body></html>';
    check(R(OK).ok && R(OK).why.length === 0 && W(site) === "script,style,pic,font,net,frames,beside,links,menu,forms" && W("just words") === "empty" && W("") === "empty" && W(null) === "empty" &&
      W("<p>" + "word ".repeat(400) + "</p>") === "long" && W("<h1>a</h1><h2>b</h2><h2>c</h2><h2>d</h2><h2>e</h2><h2>f</h2>") === "long" && W('<img src="pic.png">') === "beside" && W('<img src="data:image/png;base64,AAAA"><a href="#top">up</a>') === "" &&
      W('<a href="https://other.example">x</a>') === "links" && W('<meta http-equiv="refresh" content="0;url=x">') === "links" && W("<div>" + "x".repeat(C.LIMITS.src) + "</div>").indexOf("large") === 0 && J(R(site)) === J(R(site)),
      "N13: the fixed rule lets a self-contained design through and refuses a page of a website, saying each reason: what it loads from another site (scripts, styles, pictures, fonts), what its script sends, pages held inside it, files beside it, links, a site menu, forms, more than one screen, more than a slide keeps, nothing at all; the same text, the same answer", J([R(OK), W(site)]));
    const h = C.clean({ v: 1, slides: { abcd: { objs: [{ k: "html", x: 1, y: 1, w: 3, h: 2, src: OK, nm: "pulse.html", play: "hover", rot: 30, f: { fill: "brand" }, to: "home", on: { go: "page", to: "home" } }, { k: "html", x: 1, y: 1, w: 3, h: 2, src: site }, { k: "html", x: 1, y: 1, w: 3, h: 2 },
      { k: "html", x: 1, y: 1, w: 0.1, h: 0.1, src: OK, play: "loop" }] } } }, "slide").slides.abcd.objs;
    check(h.length === 2 && J(Object.keys(h[0]).sort()) === J(["h", "id", "k", "nm", "play", "src", "w", "x", "y"]) && h[0].src === OK && h[0].play === "hover" && h[0].nm === "pulse.html" && !("play" in h[1]) && h[1].w === 0.5 && h[1].h === 0.3,
      "N13: a live object keeps its place, its file's text as text, its file's name and when it plays, nothing else (no turn, no look, no link, no click); a page of a website and one with no text are left out; none smaller than it can be seen", J(h.map((q) => Object.assign({}, q, { src: q.src.length }))));
    const lock = C.htmlDoc(OK);
    check(lock.indexOf("<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none';") === 0 && /connect-src|default-src 'none'/.test(lock) && lock.indexOf("img-src data: blob:") > 0 && lock.indexOf("form-action 'none'") > 0 && lock.slice(-OK.length) === OK && C.htmlStill({ src: OK, w: 3, h: 2 }) === "",
      "N13: what a locked frame shows starts with the line that lets nothing load from anywhere, send anywhere or post a form, then the file's own text unchanged; with no browser there is no still picture, said by an empty address", lock.slice(0, 200));
  }
  // ---- a table's tools (plan step N15d): what is kept on good and hostile tables (frozen, hidden, grouped, lists and ticks, a link);
  // the rows and columns hidden as they act (`thid`); groups with subtotals (`tgroups`, `tview`); formulas and filters across hidden
  // and grouped rows; the tools following their rows and columns (`tkeep`); find and replace; the files written; a link to a data set
  {
  const J = JSON.stringify, W = (t) => ({ t }), V = (t) => ({ t, r: "v" });
  const rows = [[W("Region"), W("Item"), W("Sales"), W("Done")], [W("East"), W("Pens"), V("100"), W("yes")], [W("East"), W("Ink"), V("40"), W("")], [W("East"), W("Paper"), V("50"), W("TRUE")], [W("West"), W("Clips"), V("25"), W("no")], [W("Total"), { t: "", fm: "=SUM(C2:C5)" }, W(""), W("")]];
  const good = { head: 1, total: 1, w: 6, fzr: 1, fzc: 1, hr: [2], hc: [1], gb: { c: 0, shut: ["West"] }, dv: [{ c: 3, k: "tick" }, { c: 1, k: "list", v: ["Pens", "Ink", "Paper", "Clips"] }], ln: { s: "abcd1234", h: "x1y2" }, rows };
  const q = Object.assign(C.table(good), { w: 6 });
  check(q.fzr === 1 && q.fzc === 1 && J(q.hr) === "[2]" && J(q.hc) === "[1]" && J(q.gb) === J({ c: 0, shut: ["West"] }) && J(q.dv) === J([{ c: 1, k: "list", v: ["Pens", "Ink", "Paper", "Clips"] }, { c: 3, k: "tick" }]) && J(q.ln) === J({ s: "abcd1234", h: "x1y2" })
    && J(C.table(q)) === J(C.table(good)),
    "N15d: a table's tools are kept as values: the heading row and the first column frozen, rows and columns hidden by their places, rows grouped by a column with the groups shut by their words, a list or a tick in a column's cells, a link to a data set and its mark; cleaned twice they stay as they are");
  const bad = C.table({ fzr: 1, fzc: "yes", hr: [0, -1, 1.5, "2", 9, 1, 1, 5], hc: [0, 1, 2, 3], gb: { c: 7, shut: [1, "x"] }, dv: [{ c: 0, k: "script" }, { c: 1, k: "list", v: [] }, { c: 2, k: "list", v: Array.from({ length: 50 }, (_, i) => "v" + i) }, { c: 2, k: "tick" }, { c: 9, k: "tick" }], ln: { s: "../../etc", h: "<b>" }, total: 1, rows });
  const bad2 = C.table({ head: 1, hr: [1], hc: [0], gb: { c: 1, shut: "West" }, ln: { s: "abcd1234", h: "zz<script>" }, rows });
  check(!("fzr" in bad) && !("fzc" in bad) && J(bad.hr) === "[0,1]" && !("hc" in bad) && !("gb" in bad) && bad.dv.length === 1 && bad.dv[0].v.length === 30 && !("ln" in bad) && J(bad2.gb) === J({ c: 1 }) && J(bad2.ln) === J({ s: "abcd1234" }),
    "N15d: hostile tools are cleaned: frozen heading only with a header row, hidden rows only between the header and the total row and whole numbers, never every column hidden, a group only on a column the table has, a list only with values (thirty at the most), one rule a column, a link only to a data set's own id and its mark only letters and figures",
    J([bad, bad2]));
  const merged = Object.assign(C.table({ head: 1, hr: [1], hc: [0, 2], rows: [[Object.assign(W("A"), { cs: 2 }), W(""), W("C")], [Object.assign(W("x"), { rs: 2 }), W("y"), W("z")], [W(""), W("q"), W("r")]] }), { w: 3 });
  const H = C.thid(merged);
  check(H.nr === 0 && J(H.c) === J({ 2: 1 }) && C.tcols(merged)[2] === 0 && Math.abs(C.tcols(merged)[0] + C.tcols(merged)[1] - 3) < 1e-9 && J(C.tcols(q)) === J([2, 0, 2, 2]),
    "N15d: where a merged cell reaches across rows no row is hidden, a column a merged cell reaches across stays; a hidden column is drawn nought wide and the columns that show share the table's width", J([H, C.tcols(merged), C.tcols(q)]));
  // groups: a row of subtotals over each group; formulas and filters across hidden and grouped rows
  const V1 = C.tview(q), say = (v) => C.tsay(v).map((r) => r.map((c) => c.t).join("|")).join("/");
  const V2 = C.tview(q, undefined, { shut: [] }), V3 = C.tview(Object.assign({}, q, { fr: 1, fl: [{ c: 2, k: "gt", a: 45 }] }), undefined, { shut: [] });
  const G1 = C.tgroups(q);
  check(J(V1.of) === "[0,-1,1,3,-1,5]" && J(V1.oc) === "[0,2,3]" && say(V1) === "Region|Sales|Done/East|150|/East|100|☑/East|50|☑/West|25|/Total|175|" && V1.rows[1][0].sub === 1 && V1.sub[4].shut
      && say(V2) === "Region|Sales|Done/East|150|/East|100|☑/East|50|☑/West|25|/West|25|☐/Total|175|"
      && say(V3) === "Region|Sales|Done/East|150|/East|100|☑/East|50|☑/West||/Total|150|" && C.tcalc(q)[5][1].t === "215" && C.tvals(q, 0).map((x) => x.t + x.n).join() === "East2,West1"
      && J(G1.map((g) => [g.a, g.b, g.key, g.n, g.shut])) === J([[1, 4, "East", 2, false], [4, 5, "West", 1, true]]) && J(C.tgroups(C.table({ head: 1, gb: { c: 0 }, rows: [[W("a")], [Object.assign(W("b"), { rs: 2 })], [W("")]] }))) === "[]",
    "N15d: rows grouped by a column: each run of rows that say the same words is a group with a row of subtotals over it (the hidden row not counted), a group shut shows that row alone and the total still counts it; filters act on grouped and hidden rows alike (a group with no row left shows no subtotal); a formula's range counts a hidden row, as a spreadsheet's SUM does; a filter's list leaves hidden rows out; no group where a merged cell reaches across rows",
    J([V1.of, V1.oc, say(V1), say(V2), say(V3), C.tcalc(q)[5][1], C.tvals(q, 0), G1]));
  // the tools follow their rows and columns through a step (a row put in over a hidden one, one taken out, a column moved)
  const k1 = JSON.parse(J(q)), was1 = C.formula.snap(k1); k1.rows.splice(1, 0, [W("New"), W(""), W(""), W("")]); C.tkeep(k1, was1);
  const k2 = JSON.parse(J(q)), was2 = C.formula.snap(k2); k2.rows.splice(2, 1); C.tkeep(k2, was2);
  const k3 = JSON.parse(J(q)), was3 = C.formula.snap(k3); k3.rows.forEach((r) => { const x = r.splice(0, 1)[0]; r.splice(3, 0, x); }); C.tkeep(k3, was3);
  check(J(k1.hr) === "[3]" && !("hr" in k2) && J(k3.hc) === "[0]" && k3.gb.c === 3 && J(k3.dv.map((r) => r.c + r.k)) === J(["0list", "2tick"]),
    "N15d: a hidden row stays hidden where it went (one taken out is forgotten), a hidden column, the column grouped by and a column's list or tick go with their columns", J([k1.hr, k2.hr, k3.hc, k3.gb, k3.dv]));
  // find and replace: any capitals, a formula's own letters, words with a look of their own, signs that mean something to a pattern
  const f = C.table({ head: 1, rows: [[W("Name"), W("Note")], [W("East (.*)"), { t: "Bold east", runs: [{ t: "Bold", b: 1 }, { t: " east" }] }], [W("x"), { t: "", fm: '=IF(A2="East","east","")' }]] });
  const found = C.tfind(f, "EAST"), n1 = C.trepl(f, "east", "North"), t1 = f.rows[1][0].t, n2 = C.trepl(f, "(.*)", "$&!");
  check(J(found) === "[[1,0],[1,1],[2,1]]" && n1 === 3 && t1 === "North (.*)" && f.rows[1][1].runs.map((r) => r.t + (r.b ? "*" : "")).join("|") === "Bold*| North" && f.rows[1][1].t === "Bold North" && f.rows[2][1].fm === '=IF(A2="North","North","")' && n2 === 1 && f.rows[1][0].t === "North $&!" && C.trepl(f, "", "x") === 0,
    "N15d: find and replace: the cells that hold the words in any capitals (a formula's own letters too), replaced in each, in words with a look of their own run by run; the words are words, never a pattern", J([found, f.rows]));
  // the files: text with commas, as the table shows; a workbook of one sheet (no library)
  const odd = C.table({ head: 1, rows: [[W("A, b"), W('Say "hi"')], [W("two\nlines"), W(" pad ")]] });
  const csv = C.tcsv(odd), csv2 = C.tcsv(q), X = C.tsheet(Object.assign({}, q, { fr: 1 }), { name: "Q3 <sales>/[draft]" }), sh = X["xl/worksheets/sheet1.xml"];
  check(csv === '"A, b","Say ""hi"""\r\n"two\nlines"," pad "\r\n' && csv2 === "Region,Sales,Done\r\nEast,100,TRUE\r\nEast,50,TRUE\r\nWest,25,FALSE\r\nTotal,175,\r\n"
      && /<pane xSplit="1" ySplit="1" topLeftCell="B2" activePane="bottomRight" state="frozen"\/>/.test(sh) && /<row r="3" hidden="1">/.test(sh) && /<col min="2" max="2" width="[\d.]+" customWidth="1" hidden="1"\/>/.test(sh)
      && /<c r="B6"[^>]*><f>SUM\(C2:C5\)<\/f><v>215<\/v><\/c>/.test(sh) && /<c r="C6"[^>]*><f>SUBTOTAL\(109,C2:C5\)<\/f><v>175<\/v><\/c>/.test(sh) && /<c r="D2" t="b"><v>1<\/v><\/c>/.test(sh) && /<autoFilter ref="A1:D5"\/>/.test(sh)
      && /sheet name="Q3 &lt;sales&gt; draft"/.test(X["xl/workbook.xml"]) && Object.keys(X).length === 6 && Object.keys(X).every((k) => !/<script/i.test(X[k])),
    "N15d: the table as text with commas holds the rows and columns that show (words with a comma, a quote or a line quoted; a tick TRUE or FALSE); the workbook keeps every row, the hidden ones hidden, the frozen heading and column, a formula with its result, the total as SUBTOTAL of the rows that show, a tick as TRUE or FALSE, its sheet's name cleaned",
    J([csv, csv2, sh.slice(0, 600)]));
  // a live link: the data set's names matched in any capitals, a column of the table's own kept by place with its formula carried down,
  // a name the table has not added at its right; the data set's rows; hostile cells
  const lk = C.table({ head: 1, total: 1, ln: { s: "abcd1234" }, rows: [[W("region"), W("Twice"), W("Sales")], [W("x"), { t: "", fm: "=C2*2" }, V("1")], [W("Total"), W(""), W("")]] });
  const cells = [["Region", "Sales", "Owner"], ["North", "10", "Ann"], ["South", "20", "Bo"]], L1 = C.tlink(lk, cells), L2 = C.tlink(lk, "junk"), L3 = C.tlink(lk, [["A"]].concat(Array.from({ length: 90 }, (_, i) => [String(i)])));
  check(J(L1.rows.map((r) => r.map((c) => c.fm || c.t))) === J([["region", "Twice", "Sales", "Owner"], ["North", "=C2*2", "10", "Ann"], ["South", "=C3*2", "20", "Bo"], ["Total", "", "", ""]]) && L1.ln.h === C.thash(cells) && lk.rows.length === 3 && L2 === lk && L3.rows.length === 60 && C.thash(cells) !== C.thash([["Region"]]),
    "N15d: a table linked to a data set takes its rows under the header row: a heading of the same name in any capitals takes its column, a column of the table's own keeps its cells and its formula carried down to a new row, a name the table has not comes in at its right, the total row stays at the foot; sixty rows at the most; the table itself is not changed (a copy is given) and anything that is not a data set's cells changes nothing",
    J([L1.rows.map((r) => r.map((c) => c.fm || c.t)), L1.ln, L3.rows.length]));
  // (step OE1) a column is the same column by its key: renamed in the data set it keeps its place, its look and its cells here and takes the new name; two that change names do not mix; a heading typed another way is the table's own
  {
  const K = (names, was, rows) => Object.assign([names].concat(rows), { keys: ["d0", "m0", "m1"], was }), R0 = [["North", "10", "1"], ["South", "20", "2"]], F0 = ["Region", "Sales", "Units"], T0 = C.table({ head: 1, ln: { s: "abcd1234" }, rows: [[W("Sales"), W("Region")], [{ t: "1", f: { b: 1 } }, W("x")]] });
  const say = (q) => q.rows.map((r) => r.map((c) => c.t).join("|")).join(" "), a1 = C.table(C.tlink(T0, K(F0, F0, R0))), a2 = C.table(C.tlink(a1, K(["Area", "Turnover", "Units"], F0, R0))), a3 = C.tlink(a2, K(["Area", "Units", "Turnover"], F0, R0)), old = C.tlink(T0, K(["Area", "Turnover", "Units"], F0, R0)), mine = JSON.parse(J(a1)); mine.rows[0][1].t = "Where"; const a4 = C.tlink(mine, K(F0, F0, R0));
  check(say(a1) === "Sales|Region|Units 10|North|1 20|South|2" && J(a1.ln.c) === J([["m0", "Sales"], ["d0", "Region"], ["m1", "Units"]]) && say(a2) === "Turnover|Area|Units 10|North|1 20|South|2" && a2.rows[1][0].f.b === 1 && say(a3) === "Units|Area|Turnover 10|North|1 20|South|2" && say(old) === say(a2) && say(a4) === "Sales|Where|Units|Region 10|North|1|North 20|South|2|South" && C.table({ ln: { s: "abcd1234", c: [["<b>", "x"], ["m0", 7], ["m1", " a  b "]] }, rows: [[W("a")]] }).ln.c.join() === "m1,a b",
    "OE1: a linked table's column is held by its key: renamed in the data set it keeps its place, look and cells and takes the new name, two that change names do not mix, a link kept before it finds the file's own heading; a heading of one's own stays one's own", J([say(a1), a1.ln, say(a2), say(a3), say(old), say(a4)]));
  }
  }
  // ---- a chart linked to its table (plan step N15e): the link kept and cleaned (`tb`, `lf`, `lt`), never on a theme's page; the one
  // rule of a chart's figures from a table (`tfigs`) reads the table as it shows: filters, hidden rows and columns, groups, formulas
  {
  const J = JSON.stringify, W = (t) => ({ t }), V = (t) => ({ t, r: "v" });
  const ch = C.obj({ k: "chart", tb: "otab0001", lf: "line", lt: "  Sales by region ", c1: "brand", x: 5, y: 1, w: 4, h: 2.5 }, "slide");
  const bad1 = C.obj({ k: "chart", tb: "<script>", x: 1, y: 1, w: 3, h: 2 }, "slide"), bad2 = C.obj({ k: "chart", tb: "otab0001", lf: "spiral", lt: 7, x: 1, y: 1, w: 3, h: 2 }, "slide"), th = C.obj({ k: "chart", tb: "otab0001", x: 1, y: 1, w: 3, h: 2 }, "main");
  check(ch && ch.tb === "otab0001" && ch.lf === "line" && ch.lt === "Sales by region" && !ch.from && bad1 === null && bad2 && !bad2.lf && !bad2.lt && th === null && J(C.obj(ch, "slide")) === J(ch),
    "N15e: a linked chart is kept as values: its table's id on the same slide, its form and its title; a hostile id is refused, an unknown form or a title that is not words is dropped, a theme's page holds none; cleaned twice it stays as it is", J([ch, bad1, bad2, th]));
  const rows = [[W("Region"), W("Sales"), W("Cost"), W("Twice")], [W("East"), V("100"), V("60"), { t: "", fm: "=B2*2" }], [W("West"), V("200"), V("90"), { t: "", fm: "=B3*2" }], [W("North"), V("75"), V("40"), { t: "", fm: "=B4*2" }], [W("Total"), W(""), W(""), W("")]];
  const tb = Object.assign(C.table({ head: 1, total: 1, rows }), { k: "table", id: "otab0001" }), F0 = C.tfigs(tb);
  const F1 = C.tfigs(Object.assign({}, tb, { fr: 1, fl: [{ c: 0, k: "v", v: ["East", "North"] }] })), F2 = C.tfigs(Object.assign({}, tb, { hr: [2], hc: [2] })), F3 = C.tfigs(tb, { fl: [{ c: 1, k: "gt", a: 90 }] });
  const F4 = C.tfigs(Object.assign({}, tb, { fr: 1 }), { fl: [{ c: 1, k: "gt", a: 90 }] }), none = C.tfigs(C.table({ head: 1, rows: [[W("A")], [W("words")]] }));
  check(J(F0.cats) === J(["East", "West", "North"]) && J(F0.series.map((x) => x.name + ":" + x.v.join())) === J(["Sales:100,200,75", "Cost:60,90,40", "Twice:200,400,150"]) && F0.first === "Region" && J(F0.figN) === J(["Sales", "Cost", "Twice"])
      && J(F1.cats) === J(["East", "North"]) && J(F2.cats) === J(["East", "North"]) && J(F2.series.map((x) => x.name)) === J(["Sales", "Twice"]) && J(F3.cats) === J(F0.cats) && J(F4.cats) === J(["East", "West"]) && none === null,
    "N15e: a chart's figures from a table are one rule, read from the table as it shows: the rows under the header row and over the total row, a formula's result, the rows a filter leaves out (kept, or set for the moment where the filter row is on) and the rows and columns hidden left out; a table with no figures gives none",
    J([F0.cats, F0.series, F1.cats, F2.cats, F3.cats, F4.cats, none]));
  const grp = C.tfigs(Object.assign({}, tb, { gb: { c: 0 } }));
  check(grp && J(grp.cats) === J(["East", "West", "North"]) && grp.series[0].v.length === 3,
    "N15e: a table grouped by a column gives its rows to its chart, never a group's row of subtotals", J(grp && grp.cats));
  }
  // ---- a spreadsheet's table brought in whole (plan step N15f): the workbook's parts read by fixed rules (`sheet.book`), one rule from a
  // sheet's range to the canvas's table (`sheet.table`), the same from cells pasted (`sheet.paste`); hostile and broken workbooks. The
  // workbook is made by tools/make-sheetbook.py (no file of anyone's)
  {
  const J = JSON.stringify, os = await import("os"), cp = await import("child_process"), { unzip } = await import("./check-deckfile.mjs");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sheetbook-")), file = path.join(dir, "Budget.xlsx"); let made = false;
  for (const py of ["python3", "python"]) { try { cp.execFileSync(py, [path.join(ROOT, "tools", "make-sheetbook.py"), file], { stdio: "ignore" }); made = true; break; } catch (e) {} }
  const SIGNS1 = globalThis.PORTAL.SIGNS; globalThis.PORTAL.SIGNS = { EUR: "€", USD: "$", GBP: "£" };
  if (!made) check(false, "N15f: the test workbook is made by tools/make-sheetbook.py", "python not found");
  else {
    const parts = unzip(fs.readFileSync(file)), text = {}; Object.keys(parts).forEach((k) => { text[k] = parts[k].toString("utf8"); });
    const B = C.sheet.book((n) => text[n] || "", Object.keys(text)), used = [0, 1, 2, 3].map((i) => C.sheet.say(C.sheet.used(B, i)));
    check(B.ok && J(B.sheets.map((s) => s.name)) === J(["By region", "By month", "Notes", "Lookups"]) && J(used) === J(["A1:K6", "A3:B67", "A1:A2", "A1:B2"]) && B.links === 1 && B.macros === 0,
      "N15f: a workbook's sheets are read by name in their order, and each proposes its used table: the run of rows that holds the most cells (a title over an empty row is left out), its columns those it uses", J([B.ok, B.why, used]));
    const R = C.sheet.table(B, 0), t = R.table, s = R.said, at = (a) => { const p = C.formula.at(a); return t.rows[p[0]][p[1]]; };
    check(s.rows === 6 && s.cols === 11 && s.range === "A1:K6" && s.live === 13 && s.file === 4 && s.other === 4 && s.out === 0 && s.merged === 1 && s.filters === 1 && s.frozen === 1 && s.hidC === 1 && s.lists === 1 && s.rules === 2 && s.charts === 1 && s.links === 1 && s.look === 1,
      "N15f: what came in is counted: the formulas worked out live, those kept from the file (not of the set, or from another sheet), a merged cell, a filter, a frozen heading, a hidden column, a list, colour rules, and the file's chart and link that come as values", J(s));
    check(at("E2").fm === "=SUM(B2:D2)" && !at("E2").ff && at("E3").fm === "=SUM(B3:D3)" && at("E5").fm === "=SUM(B5:D5)" && at("F2").fm === "=E2/$E$6" && at("K6").fm === "=MAX(K2:K5)" && at("E6").t === "1160"
        && at("H2").fm === "=XNPV(0.08,B2:D2)" && at("H2").ff === 1 && at("H2").t === "348.3" && at("I2").fm === "=Lookups!B2" && at("I2").ff === 1 && at("I2").t === "8%",
      "N15f: a formula of the set is the table's own formula (a shared one carried to each of its cells, a $ held), worked out live; one not of the set and one that points to another sheet keep their own words and the result the file saved, marked from the file", J([at("E3"), at("H2"), at("I2")]));
    check(t.head === 1 && t.fr === 1 && J(t.fl) === J([{ c: 0, k: "v", v: ["North", "South", "East", "All regions"] }]) && t.fzr === 1 && !t.fzc && J(t.hc) === J([9]) && !t.hr && J(t.dv) === J([{ c: 6, k: "list", v: ["Open", "Done"] }])
        && J(t.cv) === J([{ c: 1, k: "scale", col: "#63BE7B" }, { c: 4, k: "hi", col: "#FFC7CE", op: "gt", a: 300 }]) && at("F6").cs === 2 && t.cw.length === 11 && t.cw[0] > t.cw[1] && t.rh[0] > 0 && t.nm === "By region",
      "N15f: the sheet's filter is the table's (the values it shows, with the row of totals under it; the row it hid is filtered, not hidden), its frozen heading, its hidden column, its list in cells, its colour rules (a scale and a colour by a rule, in their own colours), its merged cell, its widths and its heading's height", J([t.fl, t.hc, t.hr, t.dv, t.cv, t.cw, t.rh]));
    check(J(at("B2").nf) === J({ k: "num", d: 0, ng: "r" }) && at("F2").nf.k === "pct" && at("K2").nf.k === "date" && at("K2").t === "12 Dec 2025" && J(at("H2").nf) === J({ k: "num", d: 1, th: 0 }) && J(at("A1").f) === J({ b: 1, c: "#FFFFFF", al: "center", fill: "#1F4E79" })
        && J(at("A1").bd) === J({ t: 0, r: 0, b: { c: "#1F4E79", w: 1.5 }, l: 0 }) && J(at("A6").bd.t) === J({ c: "dark" }) && at("A6").bd.b.w === 2.25 && at("A6").f.fill === "#F2F2F2" && !at("A2").f && J(at("A2").bd) === J({ t: 0, r: 0, b: 0, l: 0 }),
      "N15f: a cell's look comes in as values: its number format (thousands apart, red below zero; a per cent; a date as its day), its words bold and in their colour, its fill, its alignment and its edges (every cell says its four edges, so the table shows the file's lines and not a style's)", J([at("B2").nf, at("K2"), at("A1"), at("A6").bd, at("A2")]));
    const said = C.tsay(t), shown = C.tview(t), o1 = C.obj(Object.assign({ x: 1, y: 1 }, t), "slide"), o2 = o1 && C.obj(o1, "slide");
    check(said[1].map((x) => x.t).join("|") === "North|120|135|150|405|35%|Open|348.3|8%|Ask again in May|12 Dec 2025" && said[5][4].t === "1,160" && said[5][10].t === "2 Jan 2026" && shown.rows.length === 5 && shown.rows[0].length === 10
        && o1 && J(o1.rows) === J(t.rows) && J(o1) === J(o2) && o1.nm === "By region",
      "N15f: the table brought in is the canvas's own: each cell written by its format, the rows its filter leaves out and its hidden column not shown, and the table's rule keeps every value of it (cleaned twice the same)", J([said[1].map((x) => x.t), shown.rows.length, !!o1]));
    // a part of the range: a formula that points outside it keeps the file's result; a filter on a column left out leaves its row hidden
    const P2 = C.sheet.table(B, 0, C.sheet.range("c1:e5")), p2 = P2.table;
    check(P2.said.range === "C1:E5" && P2.said.out === 4 && P2.said.live === 0 && p2.rows[1][2].ff === 1 && p2.rows[1][2].fm === "=SUM(B2:D2)" && p2.rows[1][2].t === "405" && P2.said.lostF === 1 && J(p2.hr) === J([4]) && p2.fr === 1 && !p2.fl
        && J(C.sheet.range(" $b$2:A1 ")) === J([0, 0, 1, 1]) && C.sheet.range("A0") === null && C.sheet.range("1:2") === null && C.sheet.say([1, 1, 1, 1]) === "B2",
      "N15f: a range that leaves cells out: a formula that points outside it keeps the result the file saved, a filter on a column left out leaves its row hidden as the file had it; a range's words are read in any capitals, either way round", J([P2.said, p2.hr, p2.fl]));
    const M = C.sheet.table(B, 1), mt = M.table;
    check(M.said.rows === 60 && M.said.cutR === 5 && M.said.range === "A3:B62" && mt.rows.length === 60 && mt.head === 1 && mt.rows[1][0].nf.k === "date" && mt.rows[1][1].t === "100" && C.sheet.table(B, 2).table.rows.length === 2 && C.sheet.table(B, 9) === null,
      "N15f: a table holds sixty rows by twelve columns: what is beyond is left out and counted; a sheet that is not there gives nothing", J(M.said));
    const pk = C.sheet.peek(B, 0, [0, 0, 1, 4]);
    check(pk.length === 2 && pk[0][0].t === "Region" && pk[0][0].fill === "#1F4E79" && pk[0][0].b === 1 && pk[1][4].t === "=SUM(B2:D2)" && pk[1][4].fm === 1 && pk[1][1].t === "120", "N15f: a sheet is drawn from what its cells say: their words as they show, a formula as its own letters, a fill and bold words", J(pk[1]));
    // hostile and broken workbooks: nothing is run, nothing throws, what is read is values
    const X0 = '<?xml version="1.0"?>', MAIN = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
    const evil = { "xl/workbook.xml": X0 + "<workbook " + MAIN + '><sheets><sheet name="&lt;img src=x onerror=alert(1)&gt;" sheetId="1" r:id="rId1"/><sheet name="Gone" sheetId="2" r:id="rId9"/></sheets></workbook>',
      "xl/_rels/workbook.xml.rels": X0 + '<Relationships><Relationship Id="rId1" Target="worksheets/sheet1.xml"/><Relationship Id="rId9" Target="../../etc/passwd"/></Relationships>',
      "xl/sharedStrings.xml": X0 + "<sst " + MAIN + "><si><t>&lt;script&gt;alert(1)&lt;/script&gt;</t></si><si><r><t>two</t></r><r><t> runs</t></r></si></sst>",
      "xl/worksheets/sheet1.xml": X0 + "<worksheet " + MAIN + '><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c><c r="C1" t="s"><v>999999</v></c></row>'
        + '<row r="2"><c r="A2"><f>WEBSERVICE("https://bad.test/x")</f><v>7</v></c><c r="B2"><f>[1]Other!A1+1</f><v>9</v></c><c r="C2" s="77"><v>1e309</v></c><c r="ZZZ2"><v>1</v></c></row><row r="3"><c r="A3"><f>HYPERLINK("javascript:alert(1)","x")</f><v>1</v></c></row>'
        + '<row r="99999999"><c r="A99999999"><v>1</v></c></row><row><c><v>3</v></c></row></sheetData><mergeCells><mergeCell ref="C1:ZZ9000"/><mergeCell ref="junk"/></mergeCells><autoFilter ref="A1:C2"><filterColumn colId="-5"><filters><filter val="x"/></filters></filterColumn></autoFilter></worksheet>' };
    const EB = C.sheet.book((n) => { if (n === "xl/styles.xml") throw new Error("broken"); return evil[n] || ""; }, Object.keys(evil)), ER = EB.ok ? C.sheet.table(EB, 0) : null, et = ER && ER.table;
    check(EB.ok && EB.sheets.length === 1 && EB.sheets[0].name === "<img src=x onerror=alert(1)>" && et && et.rows[0][0].t === "<script>alert(1)</script>" && et.rows[0][1].t === "two runs" && et.rows[0][2].t === "" && et.rows[1][0].ff === 1 && et.rows[1][0].t === "7"
        && et.rows[2][0].fm && !et.rows[2][0].ff && J(C.tcalc(et)[2][0]) === J({ v: "x", t: "x" }) && et.rows[1][1].ff === 1 && ER.said.other === 1 && ER.said.file === 1 && et.rows.length <= 60 && et.rows[0].length <= 12 && C.obj(Object.assign({ x: 1, y: 1 }, et), "slide") !== null,
      "N15f: a hostile workbook is read as values: a sheet's name and a cell's words are words (never markup), a part outside the workbook is not followed, a string that is not there is empty, a formula the app does not know or one of another file is never worked out, words that would run a script lead nowhere (HYPERLINK, step FN3), a merged cell past the table is cut, and the table's rule keeps the result", J([EB.ok, EB.sheets, ER && ER.said]));
    // a function the app has learnt since (step FN1) is worked out, by the name a file writes it with; one it does not know keeps the file's result
    const newer = Object.assign({}, evil, { "xl/worksheets/sheet1.xml": X0 + "<worksheet " + MAIN + '><sheetData><row r="1"><c r="A1"><v>4</v></c><c r="B1"><f>_xlfn.STDEV.S(A1:A2)</f><v>1</v></c><c r="C1"><f>_xlfn.IFNA(_xlfn.XLOOKUP(9,A1:A2,A1:A2),"none")</f><v>1</v></c><c r="D1"><f>SUBTOTAL(9,A1:A2)</f><v>1</v></c></row><row r="2"><c r="A2"><v>6</v></c><c r="B2"><f>_xlfn.GAMMA(5)</f><v>4</v></c></row></sheetData></worksheet>' });
    const NB = C.sheet.table(C.sheet.book((n) => newer[n] || "", Object.keys(newer)), 0), nr = NB && NB.table.rows;
    check(nr && NB.said.live === 3 && NB.said.file === 1 && nr[0][1].fm === "=STDEV.S(A1:A2)" && nr[0][1].t === "1.4142135623731" && nr[0][2].t === "none" && nr[0][3].t === "10" && nr[1][1].ff === 1 && nr[1][1].t === "4", "FN1: a file's later functions come in under their own names and are worked out; one the app does not know keeps the result the file saved", J(NB && [NB.said, nr]));
    const none = C.sheet.book(() => "", []), junk = C.sheet.book(() => "<<<not xml>>>", ["xl/workbook.xml", "xl/worksheets/sheet1.xml"]), big = C.sheet.book((n) => (n === "xl/sharedStrings.xml" ? new Array(24e6 + 2).join("x") : text[n] || ""), Object.keys(text));
    const thrown = C.sheet.book(() => { throw new Error("no"); }, ["xl/workbook.xml"]);
    check(!none.ok && none.why === "none" && junk.ok && C.sheet.used(junk, 0) === null && C.sheet.table(junk, 0) === null && !big.ok && big.why === "large" && !thrown.ok && C.sheet.used(null, 0) === null && C.sheet.table({}, 0) === null,
      "N15f: a file that is no workbook, one whose parts are not what they say, one that cannot be read and one too large are refused by a reason, never thrown", J([none.why, junk.ok, big.why, thrown.ok]));
  }
  // cells pasted: the clipboard's own words (a table, each cell with its look), read as text by fixed rules
  const clip = '<html><head><style><!--td{color:black;font-size:11.0pt;font-weight:400;font-family:Arial, sans-serif;border:none;}\n.c1{color:white;font-weight:700;text-align:center;border-bottom:1.0pt solid #1F4E79;background:#1F4E79;}\n'
    + '.c2{mso-number-format:"\\#\\,\\#\\#0\\.00";}\n.c3{mso-number-format:0%;font-style:italic;}\n.c4{background:#FFF2CC;border:.5pt dashed #7F6000;}\n--></style></head><body><table><col width=120 style="width:90pt"><col width=108 span=2 style="width:81pt">'
    + '<tr height=32 style="height:24.0pt"><td class=c1>Team</td><td class=c1>Spend</td><td class=c1>Share</td></tr><tr><td>Alpha &amp; <b>Co</b></td><td class=c2 align=right x:num="1234.5">1,234.50</td><td class=c3 x:num="0.349">35%</td></tr>'
    + '<tr><td colspan=2 class=c4>Both<br>teams<script>alert(1)</script><img src=x onerror=alert(2)></td><td class=c4 style="color:rgb(255, 0, 0)" onclick="alert(3)">n/a</td></tr></table></body></html>';
  const PR = C.sheet.paste(clip), pt = PR && PR.table;
  check(pt && PR.said.rows === 3 && PR.said.cols === 3 && PR.said.merged === 1 && PR.said.pasted === 1 && PR.said.live === 0 && pt.head === 1 && J(pt.rows[0][0]) === J({ t: "Team", f: { b: 1, c: "#FFFFFF", al: "center", fill: "#1F4E79" }, bd: { t: 0, r: 0, b: { c: "#1F4E79" }, l: 0 } })
      && pt.rows[1][0].t === "Alpha & Co" && J(pt.rows[1][1]) === J({ t: "1234.5", f: { al: "right" }, nf: { k: "num", d: 2 }, bd: { t: 0, r: 0, b: 0, l: 0 } }) && pt.rows[1][2].t === "34.9%" && pt.rows[1][2].nf.k === "pct" && pt.rows[1][2].f.i === 1
      && pt.rows[2][0].t === "Both\nteams" && pt.rows[2][0].cs === 2 && pt.rows[2][0].f.fill === "#FFF2CC" && J(pt.rows[2][0].bd.t) === J({ c: "#7F6000", w: 0.5, d: "dash" }) && pt.rows[2][2].f.c === "#FF0000" && J(pt.cw) === J([1.25, 1.13, 1.13]) && pt.rh[0] === 0.33
      && !/script|alert|onerror|onclick/.test(J(pt)) && C.tsay(pt)[1][1].t === "1,234.50" && !pt.rows.some((r) => r.some((c) => c.fm)) && C.obj(Object.assign({ x: 1, y: 1 }, pt), "slide") !== null,
    "N15f: cells pasted from a spreadsheet come in with their values and their look (bold, colours, fills, edges, alignment, number formats by the figure itself, merged cells, widths and a height), through the same rule; no formula, no filter; a script, a picture or a handler in the pasted words is never kept", J(pt));
  const wide = "<table>" + Array.from({ length: 70 }, (_, i) => "<tr>" + Array.from({ length: 14 }, (_, j) => "<td>" + (i * 14 + j) + "</td>").join("") + "</tr>").join("") + "</table>", PW = C.sheet.paste(wide);
  check(PW && PW.table.rows.length === 60 && PW.table.rows[0].length === 12 && PW.said.cutR === 10 && PW.said.cutC === 2 && !PW.table.head && C.sheet.paste("<p>words</p>") === null && C.sheet.paste("<table><tr><td> </td></tr></table>") === null && C.sheet.paste(null) === null
      && C.sheet.paste("<table><tr><td>a<td>b<tr><td>c") && C.sheet.paste("<table><tr><td>a<td>b<tr><td>c").table.rows.length === 2 && C.sheet.paste(new Array(4e6).join("<td>")) === null,
    "N15f: pasted cells beyond sixty rows and twelve columns are left out and counted; words that hold no table give nothing; untidy and oversized words do not throw", J(PW && PW.said));
  // OL-3c: a slide's page filters, kept with the slide as values
  {
    const pf = { d: [["chargeback", "fn"], ["chargeback", "month"], ["chargeback", "fn"], ["bad page!", "x"], ["p2", "<b>"], "junk", ["p2", "team"]], f: { chargeback: { months: ["2026-02", "2026-02", 7], F: { fn: ["North", "<script>alert(1)</script>", ""], coe: ["Not offered"] } }, p2: { F: { team: "no list" } }, gone: { F: { x: ["y"] } } }, junk: 1 };
    const got = C.pageFilt(pf), sl = C.clean({ v: 1, slides: { abc123: { objs: [], pf: pf }, def456: { objs: [], pf: { d: [] } }, "page-chargeback": { objs: [], pf: pf } } }, "slide");
    check(J(got) === J({ d: [["chargeback", "fn"], ["chargeback", "month"], ["p2", "b"], ["p2", "team"]], f: { chargeback: { months: ["2026-02", "7"], F: { fn: ["North", "script alert(1) /script"] } } } }) && !/[<>]/.test(J(got))
      && C.pageFilt(null) === null && C.pageFilt({ d: [] }) === null && C.pageFilt({ f: { a: { F: { b: ["c"] } } } }) === null && C.pageFilt({ d: Array.from({ length: 20 }, (_, i) => ["p", "k" + i]) }).d.length === 8
      && J(sl.slides.abc123.pf) === J(got) && !("pf" in sl.slides.def456) && !("pf" in (sl.slides["page-chargeback"] || {})) && J(C.clean(sl, "slide")) === J(sl),
      "OL-3c: a slide's page filters are values cleaned by one rule (PORTAL.canvas.pageFilt): the filters it offers, a page's grouping each, at most eight, none twice; what is chosen to start with only of a filter it offers, by name, no markup; nothing kept when it offers none; a slide of one's own keeps them, a page laid out as a slide does not; cleaning twice changes nothing", J(got));
  }
  // TE1a2: the canvas as a downloaded file carries it (`pack` of templates/shell/views.js, read from there: the app-only parts dropped)
  // hands the table's rules and the formula engine every name they ask, and reads a table and a month's full name
  {
    const drop = /function pack\(text\) \{ return text\.replace\(\/(.+?)\/g, ""\); \}/.exec(script("shell.js")), pack = (t) => t.replace(new RegExp(drop[1], "g"), "");
    const all = script("canvas.js"), first = script("formula.js") + script("cells.js"), box = vm.createContext({ PORTAL: { theme: house() } }), hands = [];
    vm.runInContext(script("cells-table-rules.js") + pack(first), box);
    [box.PORTAL.formula, box.PORTAL.cells.rules].forEach((o) => { const was = o.reads; o.reads = (f) => { hands.push(f); return was(f); }; });
    vm.runInContext(script("canvas-model-rounding.js"), box); vm.runInContext(pack(all.slice(first.length)), box);
    const said = (f) => { try { return f(); } catch (e) { return e.message; } }, D = box.PORTAL.canvas;
    const lacks = hands.map((f) => said(() => { const h = f(); return Object.keys(h).filter((k) => h[k] === undefined).join(" "); }));
    const got = said(() => { const q = D.obj({ k: "table", x: 1, y: 1, w: 4, h: 2, head: 1, rows: [[{ t: "Day" }, { t: "Sum" }], [{ t: "12 December 2026" }, { t: "3", fm: "=1+2" }]] }, "slide"); return [D.tsay(q)[1][1].t, D.tdate("12 December 2026").v, D.tdate("12 décembre 2026").v, D.tvals(q, 0).length]; });
    check(all.startsWith(first) && !D.series && J(lacks) === J(["", ""]) && J(got) === J(["3", 46368, 46368, 1]),
      "TE1a2: a downloaded file's canvas, its app-only parts dropped, has every name the table's rules and the formula engine are handed, and reads a table, its formula and a month's full name", J([lacks, got]));
    const nw = said(() => D.tsay(D.obj({ k: "table", x: 1, y: 1, w: 4, h: 2, rows: [[{ t: "-5", nf: { k: "acc", d: 0 } }, { t: "00123", nf: { k: "text" } }, { t: "12345", nf: { k: "sci" } }, { t: "1.5", nf: { k: "frac" } }, { t: "26:30", nf: { k: "dur" } }, { t: "12", nf: { k: "own", suf: " kg" } }, { t: "2026-12-15", nf: { k: "date", p: "w" } }, { t: "", fm: "=E1*24" }, { t: "", fm: "=SUM(B1)" }]] }, "slide"), { sign: "$" })[0].map((x) => (x.lr ? x.lr.join("~") : x.t)));
    check(J(nw) === J(["$~(5)~", "00123", "1.23E+04", "1 1/2", "26:30", "12 kg", "Tue 15 Dec 2026", "26.5", "0"]), "TE3b: a downloaded file's canvas writes every newer form, and its formulas read a duration and pass over digits written as words", J(nw));
  }
  if (SIGNS1 === undefined) delete globalThis.PORTAL.SIGNS; else globalThis.PORTAL.SIGNS = SIGNS1;
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
  }
{ // several things or tiles chosen, one rule for a slide and a dashboard (step PC1b, the points B9 and B10)
  const C1 = globalThis.PORTAL.canvas, B = (id, x, y, w, h) => ({ id, x, y, w, h }), T = [B("a", 0, 0, 10, 10), B("b", 20, 5, 10, 20), B("c", 70, 0, 30, 10)], mv = (how, l, page) => C1.lineUp(how, l, page).map((d) => [d.dx, d.dy]);
  check(J([C1.picked(["a"], ["b"]), C1.picked(["a", "b"], ["a"]), C1.picked(["a"], ["a", "b"]), C1.picked(["a", "b", "c"], ["a", "b"])]) === J([["a", "b"], ["b"], ["a", "b"], ["c"]]), "Shift and a press: a thing joins what is chosen or leaves it; a group joins whole and leaves whole");
  check(J([C1.inFrame({ x: -1, y: -1, w: 40, h: 40 }, T), C1.inFrame({ x: -1, y: -1, w: 40, h: 20 }, T), C1.inFrame(null, T)]) === J([["a", "b"], ["a"], []]), "a frame takes what stands whole in it, never what it only touches");
  check(J(mv("aleft", T)) === J([[0, 0], [-20, 0], [-70, 0]]) && J(mv("abottom", T)) === J([[0, 15], [0, 0], [0, 15]]) && J(mv("acenter", T)) === J([[45, 0], [25, 0], [-35, 0]]) && J(mv("aright", [T[0]], { x: 0, y: 0, w: 100, h: 50 })) === J([[90, 0]]), "lined up by an edge or a middle of what holds them all, one alone by the page", J([mv("aleft", T), mv("abottom", T), mv("acenter", T)]));
  check(J(mv("dh", T)) === J([[0, 0], [15, 0], [0, 0]]) && J(mv("dh", T.slice(0, 2))) === J([[0, 0], [0, 0]]), "equal gaps: the first and the last stay, 25 between each; two have nothing to share", J(mv("dh", T)));
}
console.log(bad ? bad + " check(s) failed" : "all passed"); process.exit(bad ? 1 : 0);
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) await main();
