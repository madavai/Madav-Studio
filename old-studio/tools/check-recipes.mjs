// The recipes' rules (templates/recipes.js, PORTAL.recipes; plan step L2, the owner's observations 97 and 143): a thing's recipes, "When
// … then …", as values and their cleaner, what each thing shows given what happened and the time since, recipes chained by "after
// another recipe ends" by rule, and the presentation file's twin (click recipes as the format's own triggers, the rest finished, said).
// Pure: read here in Node, alone with the motion engine it stands beside (templates/motion.js), the home's counting rule
// (templates/homeplan.js) and the canvas that keeps the values (templates/canvas.js). Run by tests/test_recipes.py.
//   node tools/check-recipes.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { load } from "./check-canvas.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };
globalThis.PORTAL = globalThis.PORTAL || {};
for (const f of ["homeplan-written-figure-read.js", "homeplan-number-written-same.js", "homeplan.js"]) new Function("window", fs.readFileSync(path.join(ROOT, "templates", f), "utf8"))(globalThis);
new Function(fs.readFileSync(path.join(ROOT, "templates", "motion.js"), "utf8"))();
new Function(fs.readFileSync(path.join(ROOT, "templates", "recipes.js"), "utf8"))();
const R = globalThis.PORTAL.recipes, C = load(), J = (x) => JSON.stringify(x), near = (a, b, e) => Math.abs(a - b) < (e || 1e-6);
const PAL = { brand: "#2E7D9A", strong: "#1B5E78", ink: "#185369", dark: "#222222", grey: "#888888" };

// 1. the vocabulary: the owner's lists, in the owner's order (observation 143, "Longer lists")
check(J(R.WHENS) === J(["over", "click", "in", "across", "value", "drag", "after"]) && J(Object.values(R.WHEN_W)) === J(["The pointer is over it", "It is clicked", "The slide comes in", "The pointer moves across the slide", "A value changes", "It is dragged", "Another recipe ends"]), "seven Whens, the owner's words");
check(J(Object.values(R.THEN_W)) === J(["Grows", "Glows", "Counts up", "Turns", "Travels a path", "Changes colour", "Draws itself", "Fades", "Shakes", "Blinks", "Shows or hides another thing", "Goes to look"]), "eleven Thens, the owner's words, and L3's twelfth: Goes to look");
check(R.can("shape").indexOf("colour") >= 0 && R.can("pic").indexOf("colour") < 0 && R.can("text").indexOf("count") < 0 && R.can("text", { figure: 1 }).indexOf("count") >= 0 && R.can("steps").length === 0 && R.can("ctl").length === 0, "a picture takes no colour, a text counts up only when its words say a figure, the strip and a controller take no recipe");

// 2. the cleaner: values, never code; only known Whens and Thens; numbers clamped; several a thing, six at most
const c1 = R.clean([{ w: "over", t: "grow" }, { w: "click", t: "glow" }], "shape", { id: "oshape01" });
check(J(c1) === J([{ id: "r1", w: "over", t: "grow", v: 120 }, { id: "r2", w: "click", t: "glow", c: "brand", s: 0.8 }]), "two recipes from a preset: their ids, their first values (grows to 120 %, glows in the brand colour for 0.8 s)", J(c1));
const hostile = R.clean([{ w: "hover", t: "grow" }, { w: "over", t: "explode" }, { w: "over", t: "grow", v: 9999, onclick: "x()", html: "<b>" }, { w: "click", t: "turn", v: "90" }, { w: "in", t: "path", pa: "spiral", dx: 99, s: 500 }, { w: "value", t: "fade", ctl: "javascript:1" }, { w: "click", t: "glow", c: "red" }], "shape", { id: "oshape01" });
check(hostile.length === 4 && J(hostile[0]) === J({ id: "r1", w: "over", t: "grow", v: 400 }) && hostile[1].v === 360 && J(hostile[2]) === J({ id: "r3", w: "in", t: "path", pa: "line", dx: 30, dy: 0, s: 20 }) && hostile[3].c === "brand" && !/onclick|html|</.test(J(hostile)),
  "unknown Whens and Thens dropped, a number clamped, a figure given as words is its default, an unknown path a line, a controller that is no id dropped, an unknown colour the brand's", J(hostile));
check(R.clean(Array(9).fill({ w: "over", t: "grow" }), "shape").length === 6 && R.clean([], "shape") === null && R.clean([{ w: "over", t: "grow" }], "steps") === null, "six recipes a thing at most; none is null; the strip keeps none");
check(R.clean([{ id: "r1", w: "after", of: "oshape01", after: "r1", t: "grow" }], "shape", { id: "oshape01" }) === null, "a recipe that follows itself is refused");
check(R.clean([{ w: "click", t: "show", things: ["oshape01", "onote001"] }], "shape", { id: "oshape01" })[0].things.join() === "onote001" && R.clean([{ w: "click", t: "show", do: "hide", things: ["oshape01"] }], "shape", { id: "oshape01" })[0].things.join() === "oshape01",
  "a show never names the thing itself (it would start hidden and never be clicked); a hide may");
// the canvas keeps what the rule lets through, and what names a thing that is gone goes
const cv = C.clean({ v: 1, slides: { s0001: { objs: [
  { id: "oslider1", k: "ctl", x: 1, y: 4, w: 3, h: 0.6, ck: "slider" },
  { id: "oshape01", k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1, on: { do: "show", things: ["onote001"] }, rc: [{ w: "value", t: "colour", ctl: "oslider1", c: "#FF8800" }, { w: "value", t: "grow", ctl: "ogone001" }, { w: "click", t: "show", things: ["onote001", "ogone002"] }] },
  { id: "onote001", k: "text", x: 3, y: 1, w: 2, h: 0.5, paras: [{ t: "1,284 tickets closed" }], rc: [{ id: "r1", w: "after", of: "oshape01", after: "r9", t: "fade" }, { id: "r2", w: "in", t: "count" }] },
  { id: "oloopa01", k: "shape", p: "rect", x: 5, y: 1, w: 1, h: 1, rc: [{ id: "r1", w: "after", of: "oloopb01", after: "r1", t: "grow" }] },
  { id: "oloopb01", k: "shape", p: "rect", x: 7, y: 1, w: 1, h: 1, rc: [{ id: "r1", w: "after", of: "oloopa01", after: "r1", t: "turn" }, { id: "r2", w: "over", t: "glow" }] }] } } }, "slide").slides.s0001.objs;
const by = (id) => cv.filter((q) => q.id === id)[0] || {};
check(J(by("oshape01").rc) === J([{ id: "r1", w: "value", ctl: "oslider1", t: "colour", c: "#FF8800" }, { id: "r3", w: "click", t: "show", do: "show", things: ["onote001"], s: 0.8 }]) && J(by("oshape01").on) === J({ do: "show", things: ["onote001"] }),
  "the canvas keeps the recipes the rule lets through: a controller that is gone and a thing that is gone dropped (as L1's held); S14c's on beside them, unchanged", J(by("oshape01")));
check(J(by("onote001").rc) === J([{ id: "r2", w: "in", t: "count", s: 0.8 }]) && !by("oloopa01").rc && J(by("oloopb01").rc) === J([{ id: "r2", w: "over", t: "glow", c: "brand" }]),
  "a recipe that follows a recipe that is gone goes; two recipes that wait on each other in a loop are refused, the rest of the thing kept", J([by("onote001").rc, by("oloopa01").rc, by("oloopb01").rc]));

// 3. what each thing shows: the same inputs always the same output
const sh = { id: "oshape01", k: "shape", x: 1, y: 1, w: 2, h: 1, f: { fill: "grey" } }, tx = { id: "otext001", k: "text", x: 4, y: 1, w: 3, h: 1, paras: [{ t: "1,284 tickets closed" }] };
const ctl = { id: "oslider1", k: "ctl", ck: "slider", lo: 0, hi: 100, at: 0 };
const things = [ctl, Object.assign({}, sh, { rc: R.clean([{ w: "over", t: "grow", v: 150 }, { w: "click", t: "glow", s: 1 }, { w: "value", t: "colour", ctl: "oslider1", c: "#FF0000" }], "shape", { id: "oshape01" }) }),
  Object.assign({}, tx, { rc: R.clean([{ w: "in", t: "count", s: 2 }, { id: "r2", w: "after", of: "oshape01", after: "r2", t: "turn", v: 90, s: 1, ease: "steady" }, { w: "across", t: "path", pa: "line", dx: 2, dy: 0, ease: "steady" }], "text", { figure: 1, id: "otext001" }) })];
const S0 = R.state(things, { ms: 0 }, { palette: PAL }), S1 = R.state(things, { ms: 1000, ptr: { x: 0.5, over: ["oshape01"] }, ctl: { oslider1: 100 }, fired: { "oshape01:r2": 500 } }, { palette: PAL });
check(S0.things.oshape01.sc === 1 && !S0.things.oshape01.glow.a && S0.things.oshape01.c === "#888888" && S0.things.otext001.n === 0 && S0.busy, "at the start: its own size, no glow, its own colour; the figure at zero, counting as the slide comes in");
check(S1.things.oshape01.sc === 1.5 && near(S1.things.oshape01.glow.a, 0.5) && S1.things.oshape01.c === "#FF0000" && near(S1.things.otext001.n, 642, 1) && near(S1.things.otext001.dx, 1) && S1.things.otext001.rot === 0,
  "the pointer over it grows it to 150 %; half a second after the click it glows half way; the slider at its end gives the colour; the figure half way at a second of two; across the slide half way, half its path", J(S1.things));
check(J(R.state(things, { ms: 1000, ptr: { x: 0.5, over: ["oshape01"] }, ctl: { oslider1: 100 }, fired: { "oshape01:r2": 500 } }, { palette: PAL })) === J(S1), "the same inputs always give the same output");
// chained by rule: "after another recipe ends" starts as that one ends, from the values given
const A = (f) => R.state(things, { ms: 3000, fired: { "oshape01:r2": f } }, { palette: PAL }).things.otext001.rot;
check(A(undefined) === 0 && A(900) === 0 && A(1000) === 0 && A(1500) === 45 && A(2000) === 90 && A(9999) === 90, "a recipe after the click's: nothing before the click or while it runs; from its end on, a second, steadily to 90°");
const ov = [Object.assign({}, sh, { rc: [{ id: "r1", w: "over", t: "grow", v: 200 }, { id: "r2", w: "after", of: "oshape01", after: "r1", t: "turn", v: 90, s: 1, ease: "steady" }] })];
check(R.state(ov, { ended: {} }).things.oshape01.rot === 0 && R.state(ov, { ended: { "oshape01:r1": 500 } }).things.oshape01.rot === 45, "after a recipe of the pointer: whoever draws gives the time since it reached its end; the rule says the rest");
check(R.state(ov, { k: { "oshape01:r1": 0.5 }, ptr: { x: 0, over: ["oshape01"] } }).things.oshape01.sc !== 2 && R.state(ov, { k: { "oshape01:r1": 0.5 } }, { calm: true }).things.oshape01.sc === 1, "the pointer coming over a thing glides by the place given; with reduced motion nothing glides");
// every Then seen
const one = (t, extra, q0) => { const q = Object.assign({}, q0 || sh, { rc: R.clean([Object.assign({ w: "click", t: t, s: 1, ease: "steady" }, extra || {})], (q0 || sh).k, { figure: 1, id: (q0 || sh).id }) }); return (half) => R.state([q, Object.assign({}, tx)], { fired: { [(q0 || sh).id + ":r1"]: half * 1000 } }, { palette: PAL }).things; };
const T = { draw: one("draw"), fade: one("fade", { io: "out" }), shake: one("shake", { v: 4 }), blink: one("blink", { v: 3 }), path: one("path", { pa: "arc", dx: 2 }), loop: one("path", { pa: "loop", dx: 2 }), show: one("show", { do: "show", things: ["otext001"] }), hide: one("show", { do: "hide", things: ["otext001"] }) };
check(T.draw(0).oshape01.draw === 0 && T.draw(0.5).oshape01.draw === 0.5 && T.draw(1).oshape01.draw === 1, "it draws itself from nothing to whole");
check(T.fade(0).oshape01.op === 1 && T.fade(0.5).oshape01.op === 0.5 && T.fade(1).oshape01.op === 0, "it fades out");
check(T.shake(0).oshape01.dx === 0 && T.shake(0.1).oshape01.dx !== 0 && T.shake(1).oshape01.dx === 0, "it shakes and stands still at its end");
check(T.blink(0).oshape01.op === 1 && T.blink(1 / 6).oshape01.op < 0.2 && T.blink(1).oshape01.op === 1, "it blinks three times and stands whole at its end");
check(T.path(0.5).oshape01.dy < -0.5 && near(T.path(0.5).oshape01.dx, 1) && near(T.path(1).oshape01.dx, 2) && near(T.path(1).oshape01.dy, 0, 1e-3) && near(T.loop(1).oshape01.dx, 0, 1e-3), "it travels a path: an arc over and down at its end; a loop back home");
check(T.show(0).otext001.op === 0 && T.show(1).otext001.op === 1 && T.hide(0).otext001.op === 1 && T.hide(1).otext001.op === 0, "it shows another thing (hidden until then) or hides it");
// reduced motion: what time drives stands finished; a click, the pointer and a value act at once
const calm = R.state(things, { ms: 0, ptr: { x: 0.25, over: [] }, fired: { "oshape01:r2": 0 } }, { calm: true, palette: PAL });
check(calm.things.otext001.n === 1284 && calm.things.otext001.rot === 90 && calm.things.oshape01.glow.a === 1 && near(calm.things.otext001.dx, 0.5) && !calm.busy, "with reduced motion the figure stands counted, the click's glow and the recipe after it stand finished at once, the pointer still drives at once, nothing runs");
// a drag: the thing goes along with the pointer and stays where it is let go
check(J(R.state([Object.assign({}, sh, { rc: [{ id: "r1", w: "drag", t: "glow", s: 1 }] })], { drag: { oshape01: { dx: 1.5, dy: -0.5 } } }).things.oshape01).indexOf('"dx":1.5,"dy":-0.5') > 0, "a thing dragged goes along with the pointer by what is given");

// 4. wear and the presentation file's twin
const w1 = R.wear(sh, { sc: 2, rot: 45, dx: 1, dy: 0, op: 0.5, c: "#FF0000", glow: { c: "#2E7D9A", a: 1 } });
check(w1.x === 1 && w1.y === 0.5 && w1.w === 4 && w1.h === 2 && w1.rot === 45 && w1.f.op === 50 && w1.f.fill === "#FF0000" && w1.f.fx.some((e) => e.t === "glow") && !w1.rc, "a thing as it stands: grown about its middle, turned, moved, faded, tinted, glowing (the canvas's own Glow), no recipe left", J(w1));
const tw = R.twin(things, { palette: PAL });
check(J(tw.clicks) === J([]) && tw.said.length === 1 && /stand in their finished state/.test(tw.said[0]) && tw.objs.filter((q) => q.id === "otext001")[0].paras[0].t === "1,284 tickets closed", "a slide with no click recipe the format has: every recipe finished, said", J(tw.said));
const ck = [Object.assign({}, sh, { rc: R.clean([{ w: "click", t: "grow", v: 150 }, { w: "click", t: "draw" }, { w: "click", t: "show", things: ["otext001"] }], "shape", { id: "oshape01" }) }), Object.assign({}, tx)], tw2 = R.twin(ck, { palette: PAL }), tw3 = R.twin(ck, { palette: PAL, still: true });
check(J(tw2.clicks.map((c) => c.t)) === J(["grow", "show"]) && tw2.objs[0].w === 2 && !tw2.objs[1].hide && /2 recipes on a click are the file's own triggers/.test(tw2.said[0]) && /1 recipe stands/.test(tw2.said[1]),
  "click recipes the format has become its own triggers (its thing as before the click, what it shows written shown: the trigger hides it first); draws itself has none and stands finished; said", J(tw2));
check(!tw3.clicks.length && tw3.objs[0].w === 3 && /3 recipes stand/.test(tw3.said[0]), "a file that plays nothing (the PDF report): every recipe finished, no trigger");

// 5. alive in one or two clicks: the presets
const ps = R.presets(Object.assign({}, tx), { ctl: "oslider1" }).map((p) => p.k), pr = R.presets(Object.assign({}, sh)).map((p) => p.k);
check(pr[0] === "over-grow" && pr[1] === "click-glow" && pr.indexOf("in-count") < 0 && pr.indexOf("value-colour") < 0 && ps.indexOf("in-count") >= 0 && ps.indexOf("value-colour") >= 0 && R.presets(Object.assign({}, tx)).every((p) => !!R.clean([p.rc], "text", { figure: 1 })), "the presets: the pointer over it grows it and a click makes it glow first; a figure counts up; a value changes its colour once a controller stands", J([pr, ps]));
check(R.line({ w: "over", t: "grow" }) === "The pointer is over it · Grows", "a recipe in a few words");
// ---- "Its figure crosses its mark" (plan step OL-3d, "Alerts that move") left the code with the alert it read (step CL7, observation 477)
{
  const mk = [{ id: "r1", w: "mark", t: "blink", v: 1 }], q = { id: "ochart01", k: "chart", x: 1, y: 1, w: 3, h: 2, rc: mk };
  check(R.clean(mk, "chart") === null && R.clean(mk.concat([{ w: "over", t: "grow" }]), "chart").length === 1 && R.WHENS.indexOf("mark") < 0 && !R.WHEN_W.mark && !R.marks && R.PRESETS.every((p) => p[0] !== "mark"),
    "CL7: no When of a figure crossing its mark, no preset of it; a recipe kept with it is let go, the others of its thing stay", J(R.clean(mk, "chart")));
  let st = null, why = ""; try { st = R.state([q], { ms: 5000, fired: { "ochart01:r1": 500 } }, {}); } catch (e) { why = String(e && e.message); }
  check(!!st && !st.busy, "a thing that still carries such a recipe (kept on main before the step) is drawn without a fault and plays nothing", why);
}
// no screen, no clock: the rule names neither
const src = fs.readFileSync(path.join(ROOT, "templates", "recipes.js"), "utf8").replace(/^\s*\/\/.*$/gm, "");
check(!/document|window\.|Date\.now|performance|setTimeout|requestAnimationFrame|querySelector|\/\*app<\*\//.test(src), "pure: no page, no element, no clock, outside the app's marks");
console.log(bad ? bad + " check(s) failed" : "All checks passed"); process.exit(bad ? 1 : 0);
