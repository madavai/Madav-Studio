// A timeline of the steps (plan step ST3; the owner's observations 174, "S4 timeline", and 235, "A band under the slide"), a step that
// points at a part (plan step ST2; observation 235, "Hide, come back") and a spotlight step (plan step ST7; observation 174, "S9
// spotlight"). Pure: the canvas's step rules (`stepMove`, `stepRead`, `stepTrack`, `partName`, `partWays`, the strip's and a thing's
// cleaning), the dashboard's (PORTAL.dsteps) and Y3's spotlight (PORTAL.spotlight), read here in Node with nothing of a browser. Run by
// tests/test_stepsb.py.
//   node tools/check-stepsb.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { load } from "./check-canvas.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra && !ok ? "  (" + extra + ")" : "")); };
globalThis.PORTAL = globalThis.PORTAL || {};
new Function("window", fs.readFileSync(path.join(ROOT, "templates", "homeplan.js"), "utf8"))(globalThis);
new Function(fs.readFileSync(path.join(ROOT, "templates", "motion.js"), "utf8"))();
const C = load(), J = (x) => JSON.stringify(x);
const W = path.join(ROOT, "templates", "views", "lib", "widgets");
new Function("PORTAL", fs.readFileSync(path.join(W, "tabs.js"), "utf8"))(globalThis.PORTAL);
new Function("PORTAL", fs.readFileSync(path.join(W, "dsteps.js"), "utf8"))(globalThis.PORTAL);
const D = globalThis.PORTAL.dsteps;
new Function("window", fs.readFileSync(path.join(ROOT, "templates", "spotlight.js"), "utf8"))(globalThis);
const SP = globalThis.PORTAL.spotlight;

// ST3 1. a step moved: a new order, the things keep their steps
const o3 = ["s1", "s2", "s3", "s4"];
check(J(C.stepMove(o3, "s3", 0)) === J(["s3", "s1", "s2", "s4"]) && J(C.stepMove(o3, "s1", 3)) === J(["s2", "s3", "s4", "s1"]) && J(C.stepMove(o3, "s2", 9)) === J(["s1", "s3", "s4", "s2"]) && J(C.stepMove(o3, "s2", -4)) === J(["s2", "s1", "s3", "s4"]), "a step moved earlier or later stands at its new place; beyond the ends, at the end it reaches");
check(C.stepMove(o3, "s2", 1) === o3 && C.stepMove(o3, "nope", 0) === o3 && J(o3) === J(["s1", "s2", "s3", "s4"]), "nothing moves: the same list; the list given is never changed");
const S = (objs) => C.clean({ v: 1, slides: { st0001: { objs } } }, "slide").slides.st0001.objs;
const strip = (steps) => ({ id: "o0000st1", k: "steps", x: 0, y: 0, w: 9, h: 0.45, steps });
const sh = (id, shows) => ({ id, k: "shape", p: "rect", x: 1, y: 2, w: 1, h: 1, shows });
const k1 = S([strip([{ id: "sb" }, { id: "sa" }]), sh("o0000001", ["sa", "sb"])]);
check(J(k1[1].shows) === J(["sb", "sa"]), "a thing's steps follow the strip's new order (it names its steps by id)", J(k1[1].shows));
// ST3 2. reading order: top to bottom, then left to right; a step with no thing keeps its turn after the others
const th = [{ id: "a", shows: ["s1"], x: 6, y: 3 }, { id: "b", shows: ["s2"], x: 1, y: 3.1 }, { id: "c", shows: ["s3"], x: 3, y: 3 }, { id: "d", shows: ["s2"], x: 9, y: 0.5 }, { id: "e", shows: ["s5"], x: 0, y: 6 }];
check(J(C.stepRead({ order: ["s1", "s2", "s3", "s4", "s5"], things: th })) === J(["s2", "s3", "s1", "s5", "s4"]), "In reading order: a step stands where its first thing is read (top to bottom; tops within a quarter inch one line, left to right); a step with nothing after", J(C.stepRead({ order: ["s1", "s2", "s3", "s4", "s5"], things: th })));
check(C.READ_ROW === 0.25 && J(C.stepRead({ order: ["s1", "s2"], things: [{ id: "x", shows: ["s1"], x: 0, y: 0 }, { id: "y", shows: ["s2"], x: 0, y: 0 }] })) === J(["s1", "s2"]) && J(C.stepRead({})) === J([]), "two steps that stand at the same place keep their order; nothing given, nothing");
// ST3 3. the track: when each thing comes in and for how long, the step's whole length and its seconds
const tk = C.stepTrack({ order: ["s1", "s2"], tm: "after", s: 3, secs: { s2: 6 }, things: [{ id: "a", shows: ["s1"], se: { in: "fade", s: 1 } }, { id: "b", shows: ["s1"], se: { in: "fly", d: 0.5, s: 2 } }, { id: "c", shows: ["s1"] }, { id: "d", shows: ["s2"], se: { out: "fade" } }] });
check(J(tk[0].bars) === J([{ id: "a", d: 0, s: 1, now: false }, { id: "b", d: 1.5, s: 2, now: false }, { id: "c", d: 0, s: 0, now: true }]) && tk[0].all === 3.5 && tk[0].secs === 3, "a step's track: each thing a bar from when it starts (one after another: once the one before has ended, plus its wait) for how long; one with no way in stands at once; the step's length; the strip's seconds", J(tk[0]));
check(J(tk[1].bars) === J([{ id: "d", d: 0, s: 0, now: true }]) && tk[1].secs === 6 && tk[1].all === 0, "a step's own seconds; a thing that only goes out stands at once", J(tk[1]));
// ST3 4. a dashboard: reading order from where its tiles stand, the track of its tiles
const arr = { items: [{ id: "t1", shows: ["sa"] }, { id: "t2", shows: ["sb"], se: { in: "fade", s: 2 } }, { id: "t3", shows: ["sc"] }], steps: { steps: [{ id: "sa" }, { id: "sb" }, { id: "sc" }], s: 4 } };
// (since plan step AF-B the dashboard's tiles are handed as things and asked the canvas's own two rules, as a slide's things are;
// what the reading order gives is put on the strip handed as a thing and kept by `keep`)
const at = { t1: { x: 5, y: 2 }, t2: { x: 0, y: 0 }, t3: { x: 0, y: 2 } }, tiles = (a, pos) => a.items.map((it) => Object.assign({ id: it.id, x: pos[it.id].x, y: pos[it.id].y }, D.of(it)));
const order1 = C.stepRead({ order: arr.steps.steps.map((x) => x.id), things: tiles(arr, at) }), q1 = D.thing(arr); q1.steps = order1.map((id) => q1.steps.filter((x) => x.id === id)[0]);
const r1 = D.keep(arr, q1), q0 = D.thing(arr);
check(J(r1.steps.steps.map((x) => x.id)) === J(["sb", "sc", "sa"]) && D.keep(arr, q0) === arr, "a dashboard's steps in reading order by where their tiles stand; already so: the same arrangement", J(r1.steps));
const t2 = C.stepTrack({ order: arr.steps.steps.map((x) => x.id), s: arr.steps.s, secs: {}, things: tiles(arr, at) });
check(t2.length === 3 && J(t2[1].bars) === J([{ id: "t2", d: 0, s: 2, now: false }]) && t2[0].secs === 4 && D.thing({ items: [] }) === null, "a dashboard's track: its tiles as bars, the strip's seconds; no strip, nothing handed", J(t2));

// ST2 1. a part is named by its own words; what a thing keeps is cleaned by the canvas's one rule
check(C.partName("  North \n  region ") === "North region" && C.partName("<b>x</b>") === "b x /b" && C.partName(null) === "" && C.partName("x".repeat(300)).length === 120 && C.partName(2026) === "2026", "a part's name is its own words on one line, plain, 120 characters at most");
const pk1 = C.partClean({ sa: ["North", " North", "South", 7, ""], sb: ["East"], zz: ["West"], sc: "North" }, ["sa", "sc"]);
check(J(pk1) === J({ sa: ["North", "South", "7"] }) && C.partClean({ sa: [] }, ["sa"]) === undefined && C.partClean(null, ["sa"]) === undefined && C.partClean({ sa: Array.from({ length: 30 }, (_, i) => "m" + i) }, ["sa"]).sa.length === C.PART_N, "a thing's parts are kept only for a step it shows in, each name once, twenty at most", J(pk1));
const obj = (k, ex) => Object.assign({ id: "o0000001", k, x: 1, y: 2, w: 3, h: 2, shows: ["sa", "sb"], pk: { sa: ["North"], sb: ["South"], sc: ["East"] } }, ex || {});
const k2 = S([strip([{ id: "sa" }, { id: "sb" }]), obj("table", { rows: [[{ t: "Name" }], [{ t: "North" }]] })])[1], k3 = S([strip([{ id: "sa" }]), obj("shape", { p: "rect" })])[1], k4 = S([strip([{ id: "sa" }]), obj("table", { rows: [[{ t: "Name" }], [{ t: "North" }]] })])[1];
check(J(k2.pk) === J({ sa: ["North"], sb: ["South"] }) && !("pk" in k3) && J(k4.pk) === J({ sa: ["North"] }), "a table, a chart and a block keep their parts on the strip's steps; a shape holds no parts; a step the strip lost takes its parts along", J([k2.pk, k3.pk, k4.pk]));
check(C.PART_FAINT === 0.2 && C.ROW_FAINT === 0.3 && J(Object.keys(C.PART_K)) === J(["chart", "table", "blk"]), "the rest of the thing faint: a mark at 20 per cent, a row at 30 (the mock's); what holds parts: a chart, a table, a block");
// ST2 2. "Hide, come back": the step lights nothing while its part is filtered out, and lights it again when it returns
check(J(C.partWays({ names: ["North", "East"], have: ["North", "South"] })) === J({ on: ["North"], hid: false }) && J(C.partWays({ names: ["East"], have: ["North", "South"] })) === J({ on: [], hid: true }) && J(C.partWays({ names: ["East"], have: ["North", "East "] })) === J({ on: ["East"], hid: false }) && J(C.partWays({ names: [], have: ["x"] })) === J({ on: [], hid: false }), "a part filtered away: nothing lit and the step says it is hidden; back, it is lit again; no parts: the whole thing", "");
// ST2 3. a dashboard's tile: its parts kept by PORTAL.dsteps (`keep`), put in and out, the whole tile again
const ad = { items: [{ id: "t1", shows: ["sa"] }, { id: "t2" }], steps: { steps: [{ id: "sa" }, { id: "sb" }] } };
// (since plan step AF-B the parts are put on the tile handed as a thing by the slide's own code, editor/stepparts.js `ptPut`, and kept by `keep`)
const pkd = (a, tile, v) => D.keep(a, D.thing(a), { [tile]: v });
const ad1 = pkd(ad, "t1", { shows: ["sa"], pk: { sa: ["North"] } }), ad2 = pkd(ad1, "t1", { shows: ["sa"], pk: { sa: ["North", "South"] } }), ad3 = pkd(ad2, "t1", { shows: ["sa"], pk: { sa: ["South"] } }), ad4 = pkd(ad3, "t2", { shows: ["sb"], pk: { sb: ["East"] } }), ad5 = pkd(ad4, "t1", { shows: ["sa"] });
check(J(ad1.items[0].pk) === J({ sa: ["North"] }) && J(ad2.items[0].pk) === J({ sa: ["North", "South"] }) && J(ad3.items[0].pk) === J({ sa: ["South"] }) && J(ad4.items[1].shows) === J(["sb"]) && J(ad4.items[1].pk) === J({ sb: ["East"] }) && !("pk" in ad5.items[0]) && pkd(ad, "t1", { shows: ["sa"], pk: { zz: ["x"] } }) === ad,
  "a dashboard's tile: a part kept on its step, another beside it, one taken out; a tile kept in the step it points in; the whole tile again; an unknown step changes nothing", J([ad3.items[0], ad4.items[1], ad5.items[0]]));
check(J(D.tidy({ items: [{ id: "t1", shows: ["sa"], pk: { sa: ["N"], sb: ["S"] } }], steps: { steps: [{ id: "sa" }] } }).items[0].pk) === J({ sa: ["N"] }), "a tile keeps its parts only for a step it shows in");

// ST7 1. Spotlight: a new word of the strip's `out`; the things stay as they are, the dark does the rest
check(C.OUTS[5] === "spot" && J(C.step({ order: ["s1", "s2"], things: [{ id: "a", shows: ["s1"] }, { id: "b", shows: ["s2"] }, { id: "c" }], at: "s1", out: "spot" }).ways) === J({ a: "lit", b: "", c: "" }), "Spotlight is a word of the strip's `out`: the step's things lit, the others as they are (the dark does the rest)");
const sk = S([strip([{ id: "sa", sl: { x: 3.333, y: 2, w: 2, h: 9, f: "wild" } }, { id: "sb", sl: { x: 99, y: -4, w: 0.01, h: 1.5, f: "oval" } }, { id: "sc", sl: { x: "a" } }, { id: "sd", sl: { x: 1, y: 1, w: 3, h: 1, f: "box" } }]), ])[0];
const sk2 = S([Object.assign(strip([{ id: "sa" }]), { out: "spot" })])[0];
check(J(sk.steps.map((x) => x.sl || null)) === J([{ x: 3.33, y: 2, w: 2, h: 2 }, { x: 60, y: 0, w: 0.3, h: 1.5, f: "oval" }, null, { x: 1, y: 1, w: 3, h: 1, f: "box" }]) && sk2.out === "spot", "a step keeps its stop as values (its middle, its size, its shape; a circle as high as it is wide), kept within the slide's reach; the strip keeps Spotlight", J(sk.steps));
// ST7 2. one rule with Y3: PORTAL.spotlight says the stop, its glide, how dark and the file's hole
check(SP.DARK === 0.72 && SP.GLIDE === 700 && J(SP.FS) === J(C.SPOT_FS) && typeof SP.target === "function", "one rule with Y3: PORTAL.spotlight holds the dark (72 per cent), the glide (0.7 s), the stop's shapes, beside Y3's own rules");
const W2 = { w: 10, h: 5.63 };
check(J(SP.stopClean({ x: 12, y: 3, w: 30 }, W2)) === J({ x: 10, y: 3, w: 15, h: 15 }) && SP.stopClean({ x: "a" }, W2) === undefined && J(SP.stopClean({ x: 1, y: 1, w: 2, h: 0.1, f: "box" }, W2)) === J({ x: 1, y: 1, w: 2, h: 0.3, f: "box" }), "a stop made safe on a slide: inside it, no larger than one and a half slides, at least 0.3 inch across");
check(J(SP.seed([{ x: 1, y: 1, w: 2, h: 1 }, { x: 4, y: 2, w: 1, h: 1 }], W2)) === J({ x: 3, y: 2, w: 5.1, h: 5.1 }) && J(SP.seed([], W2)) === J({ x: 5, y: 2.82, w: 2.53, h: 2.53 }), "a step's first stop: a circle round its things; none: the slide's middle", J(SP.seed([{ x: 1, y: 1, w: 2, h: 1 }, { x: 4, y: 2, w: 1, h: 1 }], W2)));
check(J(SP.stop({ x: 3, y: 2, w: 2, h: 1, f: "oval" }, 100)) === J({ x: 200, y: 150, w: 200, h: 100, f: "oval" }) && SP.stop(null, 100) === null, "the stop's rectangle in a drawing's pixels");
const ga = { x: 0, y: 0, w: 100, h: 100 }, gb = { x: 200, y: 100, w: 50, h: 50 }, ease = globalThis.PORTAL.motion.ease, gm = SP.glide(ga, gb, 0.5, ease);
check(J(SP.glide(ga, gb, 0, ease)) === J(ga) && J(SP.glide(ga, gb, 1, ease)) === J(gb) && gm.x > 0 && gm.x < 200 && gm.w < 100 && gm.w > 50 && J(SP.glide(null, gb, 0.2, ease)) === J(gb), "the light glides from one stop to the next on the motion engine's soft curve; with none before, it opens where it stands", J(gm));
const hc = SP.hole({ x: 5, y: 2.815, w: 2 }, W2, 48), hb = SP.hole({ x: 5, y: 2.815, w: 2, h: 1, f: "box" }, W2);
check(hc.length === 2 && J(hc[0]) === J([0, 0, 100000, 0, 100000, 100000, 0, 100000]) && hc[1].length === 96 && hc[1].every((v) => v >= 0 && v <= 100000) && hc[1][0] === 60000 && hb[1].length === 16 && SP.hole(null, W2) === null, "a file's dark: the slide whole and the stop cut out (a free form of two runs, the hole by the even-odd rule)", J(hc[1].slice(0, 4)));
// ST7 3, since plan step AF-B3 (the owner's observation 327, "Same card, follows tiles"): on a dashboard the light sits on the step's
// tiles as they stand, by the spotlight's own rule (`round`; the dashboard's `spot` is deleted), in the shape and the size the step keeps
{ const bx = [{ x: 0, y: 0, w: 200, h: 100 }, { x: 216, y: 40, w: 200, h: 100 }, null, { x: 5, y: 5, w: 0, h: 0 }], sp = SP.round(bx, null, 8), ci = SP.round(bx, { f: "circle", w: 1 }, 8), ci2 = SP.round(bx, { f: "circle", w: 1.5 }, 8), ov = SP.round(bx, { f: "oval", w: 1 }, 8), bg = SP.round(bx, { f: "box", w: 2 }, 8), d = Math.sqrt(432 * 432 + 156 * 156);
  check(typeof D.spot === "undefined" && D.keep({ items: [] }, { steps: [{ id: "sa" }], out: "spot" }).steps.out === "spot" && JSON.stringify(sp) === JSON.stringify({ x: -8, y: -8, w: 432, h: 156, f: "box", r: 20 }) && SP.round([], null, 8) === null && SP.round([null], { f: "circle" }) === null,
    "a dashboard's strip takes Spotlight: a step that says nothing of its light has a rounded box round its tiles as they stand (as before AF-B3), none where the step lights nothing shown", JSON.stringify(sp));
  check(ci.f === "circle" && ci.w === Math.round(d) && ci.h === ci.w && Math.abs(ci.x + ci.w / 2 - 208) <= 1 && Math.abs(ci.y + ci.h / 2 - 70) <= 1 && ci.r === undefined && ci2.w === Math.round(d * 1.5) && ov.f === "oval" && ov.w === Math.round(432 * Math.SQRT2) && ov.h === Math.round(156 * Math.SQRT2) && bg.w === 864 && bg.h === 312 && bg.r === 20,
    "the step's shape and size: a circle through the corners of its tiles' box, an oval through them, a box round them, each as large as the step says against its tiles, on their middle", JSON.stringify([ci, ci2, ov, bg]));
  check(SP.round(bx, { f: "box", w: 99 }, 8).w === 432 * SP.ROUND_S[1] && SP.round(bx, { f: "box", w: 0.01 }, 8).w === 432 * SP.ROUND_S[0] && SP.round(bx, { f: "star", w: "x" }, 8).f === "box" && JSON.stringify(D.keep({ items: [] }, { steps: [{ id: "sa", sl: { x: 0, y: 0, w: 1.5, h: 1.5, f: "oval" } }], out: "spot" }).steps.steps[0].sl) === JSON.stringify({ x: 0, y: 0, w: 1.5, h: 1.5, f: "oval" }),
    "its size stays within the rule's least and most, an unknown shape is a box; a dashboard's step keeps its light's shape and size by the slide's own cleaning"); }
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
