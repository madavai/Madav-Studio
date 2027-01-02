// Shapes by rule, with dials, and the hand-drawn look (plan steps SH6 and SH3; templates/canvas/ownforms.js: PORTAL.canvas.own,
// handFx, hand): node tools/check-ownforms.mjs (run by tests/test_ownforms.py). The rules are pure: a kind and its adjust values
// in, a free form with its own connection sites and its words' room out; the same values always the same form.
import { load } from "./check-canvas.mjs";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const C = load(), O = C.own, J = JSON.stringify;
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "canvas", "ownforms.js"), "utf8").replace(/^\s*\/\/.*$/gm, "");
check(O && typeof O.of === "function" && !/\b(document|window\.|localStorage|querySelector|addEventListener|Date|Math\.random|fetch)\b/.test(SRC), "the rules are the canvas's and pure: no page, no store, no clock, no chance");

// 1. every shape by rule is a kind of the gallery, drawn as a free form inside its box, with its own sites and its words' room
const kinds = O.kinds(), gallery = C.SHAPES.reduce((l, f) => l.concat(f[1].map((x) => x[0])), []);
check(kinds.length >= 3 && kinds.every((k) => gallery.indexOf(k) >= 0 && C.PRESETS.indexOf(k) >= 0 && O.has(k)) && !O.has("rect") && !O.has("constructor") && O.of("rect", 1, 1) === null, "every shape by rule stands in the gallery; a preset is none", J(kinds));
const LINEY = ["spiral", "cornerMarks", "circleIt", "squiggle", "handArrow", "braceLabel", "measureMark", "crossOut"];      // a line, not a filled form (plan steps SH3 and SH4)
const inBox = (f) => f.fp.every((c) => c.length >= 6 && c.every((v) => Number.isInteger(v) && v >= 0 && v <= 100000));
const sizes = [[144, 100], [72, 72], [300, 40], [20, 200]];
check(kinds.every((k) => sizes.every(([w, h]) => { const f = O.of(k, w, h, {}); return f && f.fp.length >= 1 && inBox(f) && f.sites.length >= 3 && f.sites.length <= 24 && f.sites.every((s) => s[0] >= 0 && s[0] <= 1 && s[1] >= 0 && s[1] <= 1 && [0, 90, 180, 270].indexOf(s[2]) >= 0) && f.box && f.box[2] - f.box[0] > 0.1 && f.box[3] - f.box[1] > 0.1; })),
  "at any size each is a free form of whole numbers inside its box, with three to twenty-four sites of its own on the box and a room for its words");
check(kinds.every((k) => { const g = C.geom(k, 144, 100, {}); return g.length >= 1 && /^M/.test(g[0][0]) && (g[0][1] || LINEY.indexOf(k) >= 0) && J(C.geom(k, 144, 100, {})) === J(g); }), "`geom` draws each by the free form's rule, the same every time (a spiral and the annotations drawn as strokes are lines, every other a filled form)");
check(kinds.every((k) => { const q = { k: "shape", p: k, x: 1, y: 1, w: 2, h: 1.4 }, s = C.sites(q), b = C.wordsBox(q); return s.length >= 3 && s.every((x) => x.out[0] * x.out[0] + x.out[1] * x.out[1] === 1) && b && b.length === 4; }), "`sites` and `wordsBox` answer the rule's own, never the four middles by default");
// the cleaner keeps the kind and its dials as any preset's adjust values
const kept = C.clean({ v: 2, main: { objs: [{ id: "o000000a", k: "shape", p: "polyStar", x: 1, y: 1, w: 2, h: 2, av: { adj1: 9, adj2: 40, adj3: 0, adj4: -10, junk: 3 }, f: { fill: "brand", hw: 55, hs: 3.4 } }, { id: "o000000b", k: "shape", p: "blob", x: 4, y: 1, w: 2, h: 2, av: { adj1: 123 }, f: { fill: "brand", hs: 4 } }] } }, "theme");
const ko = kept && kept.main.objs;
check(ko && ko.length === 2 && J(ko[0].av) === J({ adj1: 9, adj2: 40, adj3: 0, adj4: -10 }) && ko[0].f.hw === 40 && ko[0].f.hs === 3 && J(ko[1].av) === J({ adj1: 123 }) && !("hs" in ko[1].f) && !("hw" in ko[1].f),
  "the cleaner keeps a shape by rule with its dials (whole adjust values), the hand-drawn look's roughness (1 to 40) and hand; a hand with no roughness is not kept", J(ko));

// 2. the dials: one description; a polygon or star by its sides, points, roundness and twist
const D = O.dials("polyStar"), pts = (av, w, h) => C.geom("polyStar", w || 100, h || 100, { av })[0][0];
check(J(D.map((d) => [d.a, d.n, d.lo, d.hi, d.d])) === J([["adj1", "Sides", 3, 24, 7], ["adj2", "Depth of points", 0, 80, 35], ["adj3", "Roundness", 0, 100, 45], ["adj4", "Twist", -30, 30, 0]]) && O.dials("rect").length === 0, "Polygon or star has four dials: Sides 3 to 24, Depth of points 0 to 80, Roundness 0 to 100, Twist -30 to 30", J(D));
const corners = (d) => (d.match(/[ML]/g) || []).length;
check(corners(pts({ adj1: 6, adj2: 0, adj3: 0, adj4: 0 })) === 6 && corners(pts({ adj1: 6, adj2: 40, adj3: 0, adj4: 0 })) === 12 && /C/.test(pts({ adj1: 6, adj2: 40, adj3: 50, adj4: 0 })) && !/C/.test(pts({ adj1: 6, adj2: 40, adj3: 0, adj4: 0 })) && pts({ adj1: 6, adj2: 40, adj3: 0, adj4: 20 }) !== pts({ adj1: 6, adj2: 40, adj3: 0, adj4: 0 }),
  "six sides are six corners; with points, twelve; roundness bends the corners; a twist turns the inner points");
check(pts({ adj1: 99, adj2: -5, adj3: 500, adj4: 90 }) === pts({ adj1: 24, adj2: 0, adj3: 100, adj4: 30 }) && pts({}) === pts({ adj1: 7, adj2: 35, adj3: 45, adj4: 0 }), "a dial is held inside its limits; none kept: the dial's own value");
const s5 = C.sites({ k: "shape", p: "polyStar", x: 0, y: 0, w: 2, h: 2, av: { adj1: 5, adj2: 50, adj3: 0, adj4: 0 } }), s20 = C.sites({ k: "shape", p: "polyStar", x: 0, y: 0, w: 2, h: 2, av: { adj1: 20, adj2: 0, adj3: 0 } });
check(s5.length === 5 && Math.abs(s5[0].x - 0.5) < 1e-6 && s5[0].y === 0 && J(s5[0].out) === "[0,-1]" && s20.length === 4, "a line joins a star at its points (five points: five sites, the first at the top, leaving upwards); with more than twelve corners at the four middles", J(s5));

// 3. a form dealt by a number: the same number the same form, "Another one" the next, a breath that comes back to rest
const b1 = O.of("blob", 144, 100, { adj1: 7 }), b2 = O.of("blob", 144, 100, { adj1: 7 }), b3 = O.of("blob", 144, 100, { adj1: 8 }), nx = O.next("blob", { adj1: 7, adj2: 5 }), nx2 = O.next("blob", nx);
check(J(b1) === J(b2) && J(b1.fp) !== J(b3.fp) && b1.fq && nx.adj1 !== 7 && nx.adj2 === 5 && nx2.adj1 !== nx.adj1 && nx.adj1 >= 1 && nx.adj1 <= 9999 && J(O.next("blob", { adj1: 7, adj2: 5 })) === J(nx) && J(O.next("rect", { adj: 5 })) === J({ adj: 5 }),
  "the same number always gives the same blob, another number another; “Another one” deals the next number by rule and keeps the other dials", J([nx, nx2]));
const seen = {}; let a = {}, n = 0; for (let i = 0; i < 200; i++) { a = O.next("blob", a); if (!seen[a.adj1]) { seen[a.adj1] = 1; n++; } }
check(n >= 190, "two hundred presses of “Another one” deal nearly two hundred different forms", String(n));
check(O.breathes("blob") && O.breathes("waveBand") && !O.breathes("polyStar") && !O.breathes("rect") && J(O.of("blob", 144, 100, { adj1: 7 }, 0)) === J(b1) && J(O.of("blob", 144, 100, { adj1: 7 }, 1).fp) === J(b1.fp) && J(O.of("blob", 144, 100, { adj1: 7 }, 0.5).fp) !== J(b1.fp) && J(O.of("polyStar", 100, 100, {}, 0.5)) === J(O.of("polyStar", 100, 100, {})),
  "a blob and a wave band breathe: half way through its breath the form is another, at its end it is at rest again; a polygon does not breathe");
const w0 = O.of("waveBand", 200, 100, {}), w1 = O.of("waveBand", 200, 100, { adj1: 0, adj2: 2, adj3: 30 }), w2 = O.of("waveBand", 200, 100, { adj1: 5 }), w3 = O.of("waveBand", 200, 100, { adj3: 0 });
check(J(w0) === J(w1) && J(w2.fp) !== J(w0.fp) && inBox(w2) && w0.fp[0].length === 20 && w3.fp[0].filter((v, i) => i % 2 === 1).every((y) => y === 0 || y === 100000), "a wave band: even waves with no number, waves dealt by a number else; with no depth it is a plain band", J(w3.fp));

// 4. a presentation file: the format's preset where the dials land on one, else an editable freeform
const F = (av, free) => O.file({ k: "shape", p: "polyStar", w: 2, h: 2, av }, free), plain = (n, d, r, t) => ({ adj1: n, adj2: d || 0, adj3: r || 0, adj4: t || 0 });
check(F(plain(3)).p === "triangle" && F(plain(4)).p === "diamond" && F(plain(5)).p === "pentagon" && F(plain(7)).p === "heptagon" && F(plain(6, 0, 0, 30)).p === "hexagon", "a polygon of three, four, five or seven sides is the format's own triangle, diamond, pentagon or heptagon; six sides twisted flat its hexagon", J([F(plain(6)).p, F(plain(8)).p]));
const st5 = F(plain(5, 62)), st8 = F(plain(8, 23)), st12 = F(plain(12, 25));
check(st5.p === "star5" && st5.av.adj === 19000 && st8.p === "star8" && st12.p === "star12" && st12.av.adj === 37500, "a star of five, eight or twelve points is the format's own star with its depth as its adjust value", J([st5, st8, st12]));
check(F(plain(9, 30)).p === "free" && F(plain(5, 62, 30)).p === "free" && F(plain(5, 62, 0, 10)).p === "free" && F(plain(11)).p === "free" && F(plain(5, 62), true).p === "free" && F(plain(5)).av === undefined,
  "nine points, a rounded corner, a twist or eleven sides have no preset: an editable freeform; a freeform where one is asked (a shape a line is joined to)");
const fb = O.file({ k: "shape", p: "blob", w: 2, h: 1.5, av: { adj1: 42 } });
check(fb.p === "free" && inBox(fb) && fb.fq && C.clean({ v: 2, main: { objs: [Object.assign({ id: "o000000a", k: "shape", x: 1, y: 1, w: 2, h: 1.5 }, fb)] } }, "theme").main.objs[0].fp.length === fb.fp.length, "a blob is a freeform the canvas itself keeps as it is written (brought back from a file it shows the same form)");

// 5. the hand-drawn look: one rule, the living blocks' own; in a file the outline moved by the same amounts, the same every time
check(J(C.HAND) === J({ freq: 0.035, oct: 2, seed: 7, own: 16 }) && typeof C.handFx === "function", "the one unsteadiness: the living blocks' own values (a fractal noise of 0.035, two octaves, seed 7), a shape as rough as a block at 16");
const rect = C.geom("rect", 144, 72)[0][0], h1 = C.hand({ paths: [rect], w: 144, h: 72, amount: 16, seed: 0 }), h2 = C.hand({ paths: [rect], w: 144, h: 72, amount: 16, seed: 0 }), h3 = C.hand({ paths: [rect], w: 144, h: 72, amount: 16, seed: 1 }), h4 = C.hand({ paths: [rect], w: 144, h: 72, amount: 40, seed: 0 });
const far = (f) => { let m = 0; const c = f.fp[0]; for (let i = 0; i < c.length; i += 2) { const x = c[i] / 100000 * 144, y = c[i + 1] / 100000 * 72, d = Math.min(Math.abs(x), Math.abs(x - 144), Math.abs(y), Math.abs(y - 72)); if (d > m) m = d; } return m; };
check(J(h1) === J(h2) && J(h1) !== J(h3) && h1.fp.length === 1 && h1.fp[0].length / 2 >= 30 && inBox(h1) && far(h4) > far(h1) && far(h1) > 0.3 && far(h1) < 5 && C.hand({ paths: [], w: 10, h: 10 }) === null,
  "a hand-drawn rectangle in a file: one outline of many points, each moved a little (more when rougher), the same every time, another hand another outline", J([far(h1), far(h4), h1.fp[0].length / 2]));
const ring = C.hand({ paths: [C.geom("donut", 100, 100, {}).filter((x) => x[1]).map((x) => x[0]).join(" ")], w: 100, h: 100, amount: 16 });
check(ring && ring.fp.length === 2, "a form with a hole keeps its hole when drawn by hand", ring && String(ring.fp.length));
// a filter made in a stand-in drawing: a block's own values with none said, a shape's in its own unit
const made = []; const mk = (t) => ({ t, a: {}, kids: [], setAttribute(k, v) { this.a[k] = String(v); }, appendChild(c) { this.kids.push(c); } });
const svg = { ownerDocument: { createElementNS: (ns, t) => mk(t) }, firstChild: null, insertBefore(f) { made.push(f); this.firstChild = f; } };
const u1 = C.handFx(svg, "x1", 3, 2), f1 = made[0], u2 = C.handFx(svg, "x2", 3, 2, { unit: 72, amount: 16, seed: 2 }), f2 = made[1], u3 = C.handFx(svg, "x3", 3, 2, { unit: 72, amount: 32 }), f3 = made[2];
check(u1 === "url(#x1)" && f1.a.width === "320" && f1.kids[0].a.baseFrequency === "0.035" && f1.kids[0].a.seed === "7" && f1.kids[1].a.scale === "3" && f2.kids[0].a.seed === "9" && Math.abs(+f2.kids[1].a.scale - 3 * 0.72) < 0.011 && Math.abs(+f2.kids[0].a.baseFrequency - 0.035 * 100 / 72) < 1e-4 && Math.abs(+f3.kids[1].a.scale - 6 * 0.72) < 0.011,
  "the filter of a block is as it was (LO1); a shape's is the same in its own unit, twice as far at twice the roughness, another hand another seed", J([f1.a, f1.kids[1].a, f2.kids[0].a, f2.kids[1].a]));

// 6. breathing through the motion engine: a follower with no from and to, offered to a form that breathes alone, at rest in a file
const require = createRequire(import.meta.url); globalThis.window = globalThis; globalThis.PORTAL = globalThis.PORTAL || {}; globalThis.PORTAL.canvas = C; require(path.join(ROOT, "templates", "motion.js")); const M = globalThis.PORTAL.motion;
const bq = { id: "o000000a", k: "shape", p: "blob", x: 1, y: 1, w: 2, h: 2 }, mo = M.clean({ by: { d: "time", how: "loop", s: 4 }, f: [{ p: "breathe", a: 1, b: 2 }] }, "shape");
bq.mo = mo; const stA = M.state([bq], { ms: 2000 }).things.o000000a, stB = M.state([bq], { ms: 8000 }).things.o000000a, tw = M.twin([bq], {});
check(mo && J(mo.f) === J([{ p: "breathe" }]) && M.PROPS.indexOf("breathe") >= 0 && M.NAMES.breathe === "Breathes" && M.props("shape", { breathe: 1 }).indexOf("breathe") >= 0 && M.props("shape", {}).indexOf("breathe") < 0 && M.props("text", { breathe: 1 }).indexOf("breathe") < 0
  && M.more(bq, { f: [] }, {}).indexOf("breathe") >= 0 && M.more({ id: "o000000b", k: "shape", p: "rect" }, { f: [] }, {}).indexOf("breathe") < 0 && M.line({ p: "breathe" }) === "Breathes",
  "Breathes is a follower of the motion engine that keeps no from and to, offered to a shape whose form breathes and to no other thing");
check(stA.br > 0.2 && stA.br < 0.8 && stB.br === 0 && M.state([bq], { ms: 2000 }, { calm: true }).things.o000000a.br === 1 && tw.objs.length === 1 && !tw.objs[0].mo && tw.objs[0].p === "blob" && tw.said.length === 1,
  "in a loop the breath goes there and back; with reduced motion and in a file the form is at rest, and the file says a thing that moves stands still", J([stA, stB, tw.said]));

// 7. Madav's own shapes, wave 3 (plan step SH10): Shapes with depth and Symbols for work; a depth shape is ONE free form whose faces
// are its runs' shades (SH1's four tags), its front the runs with none; in a file one freeform with the format's own lighter and darker paths
{
  const fam = (n) => (C.SHAPES.find((f) => f[0] === n) || [n, []])[1].map((x) => x[0]);
  const DEPTH = fam("Shapes with depth"), SYM = fam("Symbols for work");
  check(J(DEPTH) === J(["stackDiscs", "prism", "pyramid", "cone", "ball", "podium", "liftCard", "foldRibbon", "solidArrow"]) && J(SYM) === J(["server", "personShape", "teamShape", "screenShape", "lockShape", "queue", "message", "timer", "building", "globeShape"])
    && DEPTH.concat(SYM).every((k) => O.has(k)) && C.SHAPES.slice(-4, -2).map((f) => f[0]).join() === "Shapes with depth,Symbols for work",
    "two families after wave 2: Shapes with depth (9) and Symbols for work (10), each kind a shape by rule (plan step SH11's two families after them)");
  // observation 236's rule: the forms that are a preset of the gallery are left out
  check(["cube", "can", "cloud", "flowChartMagneticDisk", "flowChartDocument", "flowChartDecision", "folderTab"].every((k) => C.PRESETS.indexOf(k) >= 0) && !["cube", "tower", "tile", "cylinder", "cloudService", "database", "document", "folder", "decision"].some((k) => O.has(k)),
    "the duplicates are left out: cube, tower and tile (the Cube), cylinder (the Can), cloud service, database, document, folder (the Folder tab) and decision");
  const faces = (k, av) => C.geom(k, 144, 100, { av: av || {} }).filter((x) => x[3]);
  check(DEPTH.every((k) => { const g = C.geom(k, 144, 100, {}), f = g.filter((x) => x[3]); return g[0][1] && !g[0][3] && f.length >= 1 && f.every((x) => ["lt", "ltl", "dk", "dkl"].indexOf(x[3]) >= 0 && x[1]); }) && SYM.every((k) => faces(k).length === 0),
    "every depth shape draws its front first (no tag) and one face or more with one of SH1's four shades; a symbol has none");
  check(faces("stackDiscs", { adj: 5 }).length === 5 && faces("stackDiscs", { adj: 2 }).length === 2 && J(C.SHADED) === J({ lt: ["#FFFFFF", 0.4], ltl: ["#FFFFFF", 0.2], dk: ["#000000", 0.4], dkl: ["#000000", 0.2] }),
    "the faces follow the dials (five discs: a lit top and four seams); one table of shades, the format's two strengths");
  const f1 = O.file({ k: "shape", p: "prism", w: 2, h: 1.5 }), cl = C.clean({ v: 2, main: { objs: [Object.assign({ id: "o000000a", k: "shape", x: 1, y: 1, w: 2, h: 1.5 }, f1, { fs: f1.fs.concat(["bad"]) })] } }, "theme").main.objs[0];
  check(f1.p === "free" && J(f1.fs) === J(["", "dkl"]) && J(cl.fs) === J(["", "dkl"]) && C.clean({ v: 2, main: { objs: [{ id: "o000000b", k: "shape", p: "free", x: 1, y: 1, w: 1, h: 1, fp: [[0, 0, 100000, 0, 0, 100000]], fs: ["lighten"] }] } }, "theme").main.objs[0].fs === undefined,
    "in a file a depth shape is one free form with its faces (`fs`); the cleaner keeps a shade it knows, none else", J([f1.fs, cl.fs]));
  const store = fs.readFileSync(path.join(ROOT, "functions", "api", "store.js"), "utf8");
  check(DEPTH.concat(SYM).every((k) => store.indexOf('"' + k + '"') >= 0) && /CV_FTAGS = \["lt", "ltl", "dk", "dkl"\]/.test(store), "the store's strict copy knows the nineteen kinds and the faces");
  // shapes, never icons ("Just make sure you're not confusing shapes with icons"): no kind or name of the two families is an icon's
  const icons = ["templates/icons.js", "templates/icons-unpacking.js", "templates/keeping-app-alone.js", "../packages/ground-keeping/src/icons.ts"].map((f) => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n"), names = C.SHAPES.slice(-2).reduce((l, f) => l.concat(f[1]), []);
  check(names.every((x) => icons.indexOf('"' + x[0] + '"') < 0 && icons.indexOf('"' + x[1] + '"') < 0), "nothing of Shapes with depth or Symbols for work stands in the icon picker");
  const sy = C.sites({ k: "shape", p: "server", x: 0, y: 0, w: 2, h: 1.6 });
  check(sy.length === 4 && sy.every((s) => s.x >= 0 && s.x <= 1 && s.y >= 0 && s.y <= 1), "a symbol is joined at its own outermost points");
}

// 8. shapes that know a figure or their words (plan step SH7): a figure on the living blocks' own engine, labels that fit their words,
// a callout whose tail stays joined
{
  new Function(fs.readFileSync(path.join(ROOT, "templates", "blocks.js"), "utf8"))(); const BL = globalThis.PORTAL.blocks;
  const F = { m: "Sales", by: "", months: ["2026-10", "2026-11"], names: ["Oct", "Nov"], rows: [], tot: { v: [40, 60], s: ["40", "60"] }, all: { v: 60, s: "60" } };
  const f1 = BL.shapeFill({}, F), f2 = BL.shapeFill({ tg: 80 }, F), f3 = BL.shapeFill({ v: 30 }, null), f4 = BL.shapeFill({ tg: 50 }, F);
  check(BL.shapeFill && Math.abs(f1.k - 60 / BL.target({}, F)) < 1e-9 && f1.tg === BL.target({}, F) && f2.k === 0.75 && f2.s === "60" && f3.k === 0.3 && f3.s === "30%" && f4.k === 1 && BL.shapeFill({}, null).k === BL.FILL_V / 100,
    "a shape fills to its figure by the blocks' own rule: the counting figure against the gauge's target (its own when it says one), full at most; with no page, its own share", J([f1, f2, f3, f4]));
  check(J(BL.shapeFig({ tg: -3, v: 140, junk: 1, from: "x" })) === J({ v: 100 }) && J(BL.shapeFig({ tg: 12.34567 })) === J({ tg: 12.346 }) && BL.shapeFig("x") === null, "its own values cleaned: a target above nothing, a share 0 to 100; nothing else");
  const k1 = C.clean({ v: 2, main: { objs: [{ id: "o000000a", k: "shape", p: "ellipse", x: 1, y: 1, w: 1, h: 1, kf: { v: 40, from: "sales", kpi: { m: "amount" } } }, { id: "o000000b", k: "shape", p: "line", x: 1, y: 1, w: 1, h: 0, kf: { v: 40 } }, { id: "o000000c", k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1, kf: { v: 20, from: "<x>" } }] } }, "theme").main.objs;
  check(J(k1[0].kf) === J({ from: "sales", kpi: { m: "amount" } }) && !k1[1].kf && J(k1[2].kf) === J({ v: 20 }), "the canvas keeps where a shape's figure comes from as a block's (a page and its description), a line takes none, a page that is no name is dropped", J(k1.map((q) => q.kf)));
  // fit to words
  const tag = { k: "shape", p: "tag", w: 1.6, h: 1, f: {} }, z1 = O.fit(tag, 2), z2 = O.fit(Object.assign({}, tag, { f: { ins: [0.3, 0.05, 0.3, 0.05] } }), 2), zb = O.fit({ k: "shape", p: "burstSeal", w: 1, h: 1 }, 2);
  check(O.grows("tag") === "w" && O.grows("burstSeal") === "wh" && O.grows("flower") === "" && O.grows("rect") === "" && z1.h === 1 && Math.abs(z1.w - (2 + 0.2 + 0.04) / 0.56) < 0.01 && z2.w > z1.w && O.fit(tag, 0).w === 1 && zb.w === zb.h && O.fit({ p: "flower", w: 1, h: 1 }, 2) === null,
    "a label grows across to its words in its own room (its words' box less its insets, moved by the words' handle wider), never narrower than high; a badge grows both ways; other shapes do not", J([z1, z2, zb]));
  const pt = (k, w) => { const g = C.geom(k, w * 72, 72, {})[0][0]; return g; }, head = (w) => { const n = pt("tag", w).match(/-?\d+(\.\d+)?/g).map(Number); return w * 72 - n[2]; };
  check(Math.abs(head(1.6) - head(4)) < 0.01 && Math.abs(C.sites({ k: "shape", p: "ticket", w: 4, h: 1 })[1].x * 4 - C.sites({ k: "shape", p: "ticket", w: 1.6, h: 1 })[1].x * 1.6) < 0.001,
    "a tag's point and a ticket's notch keep their size at any width (never stretched)", J([head(1.6), head(4)]));
  // a callout's tail
  const T = C.tail, cq = { k: "shape", p: "wedgeRectCallout", x: 1, y: 1, w: 2, h: 1 }, at0 = T.at(cq), av = T.to(cq, { x: 5, y: 3 }), at1 = T.at(Object.assign({}, cq, { av }));
  check(T.of("wedgeRectCallout").x === "adj1" && T.of("callout2").x === "adj6" && T.of("accentBorderCallout3").y === "adj7" && T.of("rect") === null && Math.abs(at0.x - (2 - 0.20833 * 2)) < 1e-3 && Math.abs(at0.y - (1.5 + 0.625)) < 1e-3 && Math.abs(at1.x - 5) < 1e-3 && Math.abs(at1.y - 3) < 1e-3,
    "a callout's tail is its own adjust values: the wedge's pointer from its middle, a line callout's line end from its corner; put at a point, it stands there", J([at0, av, at1]));
  const lq = { k: "shape", p: "borderCallout1", x: 0, y: 0, w: 2, h: 1, fh: 1, rot: 30 }, la = T.to(lq, { x: -1, y: 2 }), lb = T.at(Object.assign({}, lq, { av: la }));
  check(Math.abs(lb.x + 1) < 1e-3 && Math.abs(lb.y - 2) < 1e-3, "flipped and turned, the tail still lands on the point", J(lb));
  const tj = C.clean({ v: 2, main: { objs: [{ id: "o000000a", k: "shape", p: "wedgeRectCallout", x: 1, y: 1, w: 2, h: 1, tj: { id: "o000000b", s: 2 } }, { id: "o000000b", k: "shape", p: "rect", x: 4, y: 2, w: 1, h: 1, tj: { id: "o000000a", s: 1 } }, { id: "o000000c", k: "shape", p: "cloudCallout", x: 1, y: 1, w: 2, h: 1, tj: { id: "o000000c", s: 1 } }] } }, "theme").main.objs;
  check(J(tj[0].tj) === J({ id: "o000000b", s: 2 }) && !tj[1].tj && !tj[2].tj, "what a tail is joined to is kept as a line's end on a form with a tail; none on another form, never itself", J(tj.map((q) => q.tj)));
}

// 9. Madav's own shapes, wave 2 (plan step SH4): Diagram pieces, Frames and windows, Annotations, Living shapes; the parts of a ring stand in
// the whole ring's box; a frame's opening; an annotation placed in the hand-drawn look; a living shape's level set by a figure
{
  const fam = (n) => (C.SHAPES.find((f) => f[0] === n) || [n, []])[1].map((x) => x[0]);
  const four = ["Diagram pieces", "Frames and windows", "Annotations", "Living shapes"], all = four.reduce((l, n) => l.concat(fam(n)), []);
  check(J(four.map((n) => fam(n).length)) === J([13, 8, 9, 9]) && all.every((k) => O.has(k)) && C.SHAPES.findIndex((f) => f[0] === "Diagram pieces") === C.SHAPES.findIndex((f) => f[0] === "Arrows and flows") + 1
    && C.PRESETS.indexOf("foldedCorner") >= 0 && !O.has("stickyNote"), "four families after wave 1 (13, 8, 9, 9), each kind a shape by rule; the sticky note left out (the Folded corner preset)");
  const rp = (i) => O.of("ringPart", 100, 100, { adj1: 4, adj2: i }).fp[0];
  const xs = (i) => rp(i).filter((v, j) => j % 2 === 0), ys = (i) => rp(i).filter((v, j) => j % 2 === 1);
  check(Math.max(...xs(1)) > 95000 && Math.min(...xs(1)) >= 48000 && Math.max(...ys(1)) <= 52000 && Math.min(...xs(3)) < 5000 && Math.min(...ys(3)) >= 48000,
    "a ring's parts are drawn in the whole ring's box, each its own quarter: placed on the same box they close the ring");
  const ho = O.hole({ p: "phoneFrame", x: 1, y: 1, w: 1.1, h: 2.1 }), ha = O.hole({ p: "archFrame", x: 0, y: 0, w: 1.3, h: 1.7 });
  check(ho && ho.x > 1 && ho.y > 1 && ho.x + ho.w < 2.1 && ho.y + ho.h < 3.1 && !ho.wn && ha && J(ha.wn) === J({ p: "archShape" }) && O.hole({ p: "tornPaper", x: 0, y: 0, w: 2, h: 1 }) === null && O.hole({ p: "phoneFrame", x: 0, y: 0, w: 1, h: 2, rot: 10 }) === null,
    "a frame's opening inside it (an arch's an arch shape); a form with no opening or a frame turned has none");
  check(O.look("circleIt").hw > 0 && !O.look("circleIt").fill && O.look("tapeStrip").fa > 0 && O.look("ringPart") === null, "an annotation is placed in the hand-drawn look with no fill; a diagram piece as any shape");
  check(O.level("progressRing") === "adj1" && O.level("gearShape") === "" && J(O.lived({ p: "batteryShape", av: { adj2: 3 } }, 0.42)) === J({ adj2: 3, adj1: 42 }) && O.lived({ p: "gearShape" }, 0.5) === null
    && O.of("progressPill", 144, 30, { adj1: 0 }).fp.length === 1 && O.of("progressPill", 144, 30, { adj1: 50 }).fs[1] === "dk", "a living shape's level is its one level dial, set by a figure's share; at none it shows no bar");
  check(O.breathes("pulseShape") && J(O.of("pulseShape", 100, 100, {}, 0.5)) !== J(O.of("pulseShape", 100, 100, {})), "the pulse breathes on the motion engine's follower");
}

console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
