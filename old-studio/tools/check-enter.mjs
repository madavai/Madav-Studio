// How a thing comes in on its step and goes out after it, and when (plan step ST1; the owner's observations 174 and 191): the values
// and their cleaner, what a thing does before its first step and after its last, when each thing of a step starts, and the frames of
// each way. Pure: read here in Node with the motion engine's easing (templates/motion.js). Run by tests/test_enter.py.
//   node tools/check-enter.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { load } from "./check-canvas.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra && !ok ? "  (" + extra + ")" : "")); };
globalThis.PORTAL = globalThis.PORTAL || {};
new Function("window", fs.readFileSync(path.join(ROOT, "templates", "homeplan.js"), "utf8"))(globalThis);
new Function(fs.readFileSync(path.join(ROOT, "templates", "motion.js"), "utf8"))();
const M = globalThis.PORTAL.motion, C = load(), J = (x) => JSON.stringify(x);

// 1. the vocabulary and the cleaner
check(J(C.ENTERS) === J(["fade", "fly", "wipe", "zoom", "type", "split", "rise", "draw"]) && J(C.ENTER_SIDES) === J(["l", "r", "t", "b"]) && J(C.STEP_TMS) === J(["after", "lap"]), "eight ways, four sides, two ways of following (none said: together)");
check(C.enterCan("type", "text") && !C.enterCan("type", "shape") && C.enterCan("draw", "shape") && !C.enterCan("draw", "pic") && C.enterCan("fly", "chart") && !C.enterCan("spin", "shape"), "letters one by one is a text's, an outline drawn a shape's, an unknown way nobody's");
check(C.enterClean(null, "shape") === undefined && C.enterClean({ in: "spin" }, "shape") === undefined && C.enterClean({ d: 3, s: 2 }, "shape") === undefined, "a thing that says no way keeps nothing");
check(J(C.enterClean({ in: "fly", from: "t", out: "fade", to: "r", d: 0.26, s: 99, onclick: "x()", html: "<b>" }, "shape")) === J({ in: "fly", from: "t", out: "fade", d: 0.3, s: 5 }), "a side is a fly's or a wipe's, the wait and the length are clamped, nothing else is kept");
check(J(C.enterClean({ in: "wipe", from: "l", s: 0.6, d: 0 }, "text")) === J({ in: "wipe" }) && J(C.enterClean({ in: "type", out: "draw" }, "text")) === J({ in: "type" }), "the first side, no wait and the usual length are not written; a way the kind cannot take is dropped");
const S = (objs) => C.clean({ v: 1, slides: { st0001: { objs } } }, "slide").slides.st0001.objs, strip = { id: "o0000st1", k: "steps", x: 0, y: 0, w: 9, h: 0.45, steps: [{ id: "s1" }, { id: "s2" }], tm: "lap" };
const kept = S([strip, { id: "o0000a01", k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1, shows: ["s2"], se: { in: "zoom", out: "fly", to: "b" } }, { id: "o0000a02", k: "shape", p: "rect", x: 3, y: 1, w: 1, h: 1, se: { in: "fade" } }, { id: "o0000a03", k: "shape", p: "rect", x: 5, y: 1, w: 1, h: 1, shows: ["s9"], se: { in: "fade" } }]);
check(kept[0].tm === "lap" && J(kept[1].se) === J({ in: "zoom", out: "fly", to: "b" }) && !kept[2].se && !kept[3].se && !kept[3].shows, "the canvas keeps a thing's way only while it shows in a step of the strip, and the strip's way of following", J(kept));
check(!S([Object.assign({}, strip, { tm: "wild" })])[0].tm, "an unknown way of following is together");

// 2. before its first step and after its last
const things = [{ id: "a", shows: ["s2"], en: 1 }, { id: "b", shows: ["s2"], ex: 1 }, { id: "c", shows: ["s1", "s3"], en: 1, ex: 1 }, { id: "d", shows: ["s2"] }, { id: "e", shows: ["s2"], en: 1, g: 1 }, { id: "f", g: 1 }];
const st = (at, out) => C.step({ order: ["s1", "s2", "s3"], things, at, out }).ways;
check(Object.values(st(null)).every((w) => w === ""), "with no step chosen everything shows, whatever comes in or goes out");
check(J(st("s1")) === J({ a: "hide", b: "dim", c: "lit", d: "dim", e: "hide", f: "hide" }), "one that comes in is not there before its first step (a group as one)", J(st("s1")));
check(J(st("s2", "stay")) === J({ a: "lit", b: "lit", c: "", d: "lit", e: "lit", f: "lit" }), "between two of its steps a thing does as the strip says", J(st("s2", "stay")));
check(J(st("s3")) === J({ a: "dim", b: "hide", c: "lit", d: "dim", e: "dim", f: "dim" }), "one that goes out is gone after its last step", J(st("s3")));

// 3. when each thing of a step starts
const L = [{ id: "a" }, { id: "b", d: 0.5 }, { id: "c", s: 1 }], T = (tm) => C.enterTimes({ list: L, tm });
check(J(T("").at) === J({ a: { d: 0, s: 0.6 }, b: { d: 0.5, s: 0.6 }, c: { d: 0, s: 1 } }) && T("").all === 1.1, "together: each after its own wait", J(T("")));
check(J(T("after").at) === J({ a: { d: 0, s: 0.6 }, b: { d: 1.1, s: 0.6 }, c: { d: 1.7, s: 1 } }) && T("after").all === 2.7, "one after another: each once the one before has ended", J(T("after")));
check(J(T("lap").at) === J({ a: { d: 0, s: 0.6 }, b: { d: 0.74, s: 0.6 }, c: { d: 0.98, s: 1 } }) && T("lap").all === 1.98, "overlapping: each once the one before is 40 per cent through", J(T("lap")));
check(J(C.enterTimes(null)) === J({ at: {}, all: 0 }) && J(C.enterTimes({ list: [null, 3, { id: "" }, { id: "a", d: -4, s: 99 }, { id: "a" }] }).at) === J({ a: { d: 0, s: 5 } }), "untidy lists: nothing, or the values clamped, a thing once");

// 4. the frames of each way, on the motion engine's easing
const soft = M.curve("soft", 8), K = (d) => C.enterKeys(Object.assign({ curve: soft }, d)).keys, ends = (k) => [k[0], k[k.length - 1]];
check(C.ENTERS.every((w) => { const k = K({ way: w }); return k.length === 9 && k[0].offset === 0 && k[8].offset === 1 && k.every((f) => typeof f.opacity === "number"); }), "every way gives a frame a point of the curve, each with its opacity");
check(K({ way: "fade", base: 0.5 })[0].opacity === 0 && K({ way: "fade", base: 0.5 })[8].opacity === 0.5 && K({ way: "fade", back: 1 })[0].opacity === 1 && K({ way: "fade", back: 1 })[8].opacity === 0, "it fades in to its own opacity; going out is the same way back");
check(J(ends(K({ way: "fly", dx: -200, dy: 0 })).map((f) => f.translate)) === J(["-200px 0px", "0px 0px"]) && J(ends(K({ way: "rise" })).map((f) => f.translate)) === J(["0px 36px", "0px 0px"]), "a fly starts where it is told, a rise a little below");
check(K({ way: "wipe", side: "l" })[0].clipPath === "inset(0% 100% 0% 0%)" && K({ way: "wipe", side: "t" })[0].clipPath === "inset(0% 0% 100% 0%)" && K({ way: "wipe", side: "r" })[8].clipPath === "inset(0% 0% 0% 0%)" && K({ way: "split" })[0].clipPath === "inset(0% 50% 0% 50%)", "a wipe opens from its side, a split from the middle");
check(K({ way: "zoom" })[0].scale === "0.01" && K({ way: "zoom" })[8].scale === "1" && /^polygon\(/.test(K({ way: "draw" })[4].clipPath) && K({ way: "draw" }).every((f) => f.clipPath.split(",").length === 7), "a zoom grows from nothing; an outline is drawn round, every frame the same number of points");
check(C.enterKeys({ way: "type", n: 31, curve: soft }).steps === 31 && C.enterKeys({ way: "type", n: 9999 }).steps === 200 && C.enterKeys({ way: "fade" }).steps === 0, "a typewriter shows its letters one by one (200 at most)");
check(Math.max(...C.enterKeys({ way: "rise", curve: M.curve("spring", 16) }).keys.map((f) => f.opacity)) <= 1 && C.enterKeys({ way: "rise", curve: M.curve("spring", 16) }).keys.some((f) => /-/.test(f.translate)), "a rise passes its place and comes back (Spring); its opacity never passes 1");
check(J(C.enterKeys(null).keys.map((f) => f.opacity)) === J([0, 1]) && C.enterKeys({ way: "spin" }).keys.length === 2, "nothing said, or an unknown way: a plain fade");
check(J(C.enterRead("fly t fade - 0.5 1")) === J({ in: "fly", from: "t", out: "fade", d: 0.5, s: 1 }) && C.enterRead("- - - - - -") === null && C.enterRead("") === null, "what the renderer writes on a node is read back as the values");

console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
