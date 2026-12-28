// The looks' rules (templates/looks.js, PORTAL.looks; plan step L3, the owner's observations 97 and 145): a slide's looks as values and
// their cleaner, every thing's values in a look, the look in hand and the kept form, the in-between on the motion engine's easing and
// colour rule, where a slide goes (a step's, a click's and a controller's look by one rule), a presentation file's slides and a still
// file's twin. Pure: read here in Node, alone with the motion engine and the recipes it stands beside and the canvas that keeps the
// values. Run by tests/test_looks.py.
//   node tools/check-looks.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { load } from "./check-canvas.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !extra ? "" : "  (" + extra + ")")); };
globalThis.PORTAL = globalThis.PORTAL || {};
new Function("window", fs.readFileSync(path.join(ROOT, "templates", "homeplan.js"), "utf8"))(globalThis);
for (const f of ["motion.js", "recipes.js", "looks.js"]) new Function(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"))();
const L = globalThis.PORTAL.looks, M = globalThis.PORTAL.motion, R = globalThis.PORTAL.recipes, C = load(), J = (x) => JSON.stringify(x), near = (a, b, e) => Math.abs(a - b) < (e || 1e-6);
const PAL = { brand: "#2E7D9A", strong: "#1B5E78", ink: "#185369", dark: "#222222", grey: "#888888" };
const objs = () => [
  { id: "oshape01", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, f: { fill: "brand" } },
  { id: "otext001", k: "text", x: 4, y: 1, w: 3, h: 0.6, paras: [{ t: "Overview" }], f: { pt: 18, c: "dark" } },
  { id: "opic0001", k: "pic", x: 1, y: 3, w: 2, h: 2, src: "data:image/png;base64,AA==" },
  { id: "otitle01", k: "title", of: "theme", x: 0.5, y: 0.3, w: 9, h: 0.6 }];
const looks = () => ({ list: [{ id: "k1", nm: "Overview" }, { id: "k2", nm: "One in focus", at: { oshape01: { x: 5, w: 4, h: 2, rot: 90, c: "#FF8800" }, otext001: { pt: 36 }, opic0001: { hide: 1 } } },
  { id: "k3", nm: "Ranked", at: { oshape01: { y: 4, op: 40 } } }] });

// 1. values, never code: the cleaner
check(J(L.PROPS) === J(["x", "y", "w", "h", "rot", "op", "c", "pt", "hide", "fh", "fv"]) && L.can(objs()[3]).length === 0 && L.can({ id: "ostrip01", k: "steps" }).length === 0 && L.can(objs()[1]).indexOf("pt") > 0 && L.can(objs()[2]).indexOf("c") < 0,
  "what a look keeps: place, size, turn, opacity, colour, text size, hidden, flipped; never of a theme's part or the step strip; a picture takes no colour, words a text size");
const cl = L.clean(looks(), objs());
check(J(cl) === J(looks()), "looks in range come back as they went in", J(cl));
const hostile = L.clean({ ease: "bounce", s: 99, on: "k2", html: "<b>", list: [{ id: "k1", nm: "<script>x</script>", at: { oshape01: { x: 9 } } }, { id: "k1", nm: "", at: { oshape01: { x: 999, w: -4, c: "javascript:1", onclick: "x()", pt: 20, rot: 45, hide: "yes" }, ogone001: { x: 2 }, otitle01: { x: 3 }, "bad id": { x: 1 } } }, "x", { id: "zz", at: { otext001: { pt: 18, x: 4 } } }] }, objs());
check(J(hostile) === J({ s: 6, list: [{ id: "k1", nm: "script x /script" }, { id: "k2", nm: "Look 2", at: { oshape01: { x: 60, w: 0.05, rot: 45 } } }, { id: "k3", nm: "Look 3" }] }),
  "unknown fields, an unknown easing and a look in hand dropped; numbers clamped; a colour that is none, a text size on a shape, a thing that is gone, a theme's part: dropped; ids and names given; what equals the first look is not kept; the first look keeps nothing of its own", J(hostile));
check(L.clean({ list: [{ id: "k1", nm: "Only" }] }, objs()) === null && L.clean(null, objs()) === null && L.clean({ list: Array(12).fill({ nm: "x" }) }, objs()).list.length === 8, "fewer than two looks is none; eight at most");

// 2. every thing's values in a look; the things as they stand in it
const S2 = L.stand(objs(), looks(), "k2"), W2 = L.worn(objs(), looks(), "k2");
check(J(S2.oshape01) === J({ x: 5, y: 1, w: 4, h: 2, rot: 90, op: 100, c: "#FF8800", hide: 0, fh: 0, fv: 0 }) && S2.otext001.pt === 36 && S2.opic0001.hide === 1 && !S2.otitle01, "a look's values: the first look's, with what it changes", J(S2.oshape01));
check(W2[0].x === 5 && W2[0].rot === 90 && W2[0].f.fill === "#FF8800" && W2[1].f.pt === 36 && W2[1].paras[0].t === "Overview" && W2[2].hide === 1 && W2[3] === objs.x || J(W2[3]) === J(objs()[3]), "the things worn: plain values (a shape's fill, words' size, hidden); words and a theme's part untouched");
check(J(L.worn(objs(), looks(), "k1")) === J(objs()) && J(L.worn(objs(), looks(), "nope")) === J(objs()), "the first look is the slide's own arrangement");

// 3. the look in hand (the editing screen) and the kept form
const T2 = L.turn(objs(), looks(), "k2");
check(T2.looks.on === "k2" && T2.objs[0].x === 5 && J(T2.looks.list[0].at.oshape01) === J(L.vals(objs()[0])) && !T2.looks.list[1].at, "a look taken in hand: the things stand as it has them, the first look's values wait", J(T2.looks.list[0]));
const N2 = L.norm(T2.objs, T2.looks);
check(J(N2.objs) === J(objs()) && J(N2.looks) === J(looks()), "and kept again it is exactly what it was: the first look's arrangement and what each other look changes", J(N2.looks));
const moved = JSON.parse(J(T2)); moved.objs[0].x = 7; moved.objs[1].paras[0].t = "Focus"; moved.objs.push({ id: "onew0001", k: "shape", p: "ellipse", x: 8, y: 4, w: 1, h: 1 });
const N3 = L.norm(moved.objs, moved.looks);
check(N3.objs[0].x === 1 && N3.looks.list[1].at.oshape01.x === 7 && N3.objs[1].paras[0].t === "Focus" && N3.objs[4].x === 8 && !N3.looks.list[1].at.onew0001, "a thing moved in look 2 moves in look 2 alone; words typed and a thing added there are the slide's, in every look", J(N3.looks.list[1]));
const base = JSON.parse(J(objs())); base[0].y = 2; const S3 = L.stand(base, looks(), "k2");
check(S3.oshape01.y === 2 && S3.oshape01.x === 5 && L.stand(base, looks(), "k3").oshape01.y === 4, "a thing changed in the first look changes in every look that says nothing else of it");

// 4. + Look, remove, put elsewhere, name, how they move
const A0 = L.add(objs(), null, "Look 2", "Look 1");
check(A0.id === "k2" && A0.looks.on === "k2" && J(A0.looks.list.map((l) => l.nm)) === J(["Look 1", "Look 2"]) && J(L.norm(A0.objs, A0.looks).objs) === J(objs()) && !L.norm(A0.objs, A0.looks).looks.list[1].at, "+ Look on a slide with none: its two first looks, the arrangement duplicated, the new one in hand");
const A1 = L.add(T2.objs, T2.looks, "Close-up");
check(A1.id === "k4" && J(L.ids(A1.looks)) === J(["k1", "k2", "k4", "k3"]) && A1.looks.on === "k4" && J(L.stand(A1.objs, A1.looks, "k4")) === J(L.stand(A1.objs, A1.looks, "k2")), "+ Look duplicates the look in hand, right after it");
const R1 = L.remove(objs(), looks(), "k1");
check(J(L.ids(R1.looks)) === J(["k2", "k3"]) && R1.objs[0].x === 5 && R1.objs[2].hide === 1 && L.stand(R1.objs, R1.looks, "k3").oshape01.y === 4 && L.stand(R1.objs, R1.looks, "k3").oshape01.x === 1, "the first look removed: the second is the slide's arrangement now, the others as they were", J(R1.looks));
const R2 = L.remove(R1.objs, R1.looks, "k3");
check(R2.looks === null && R2.objs[0].x === 5, "one look left: the slide has no looks, and stands as that look had it");
const M1 = L.move(objs(), looks(), "k3", 0);
const M1n = L.norm(M1.objs, M1.looks);
check(J(L.ids(M1.looks)) === J(["k3", "k1", "k2"]) && M1.looks.on === "k1" && M1n.objs[0].y === 4 && !M1n.looks.on && J(L.stand(M1n.objs, M1n.looks, "k2")) === J(L.stand(objs(), looks(), "k2")) && J(L.stand(M1n.objs, M1n.looks, "k1").oshape01) === J(L.vals(objs()[0])),
  "a look put first: the look in hand stays in hand, every look still stands as it did, and kept, the new first look is the slide's arrangement");
check(L.rename(looks(), "k2", "  <b>Zoom</b> ").list[1].nm === "b Zoom /b" && L.set(looks(), { ease: "spring", s: 1.5 }).ease === "spring" && L.set(looks(), { s: 1.5 }).s === 1.5 && !("ease" in L.set(L.set(looks(), { ease: "spring" }), { ease: "soft" })), "a look named in plain words; Soft, Spring or Steady and how long");

// 5. the in-between: pure functions on L1's engine
const B = (k, o) => L.between(objs(), looks(), "k1", "k2", k, Object.assign({ palette: PAL }, o || {}));
const h = B(0.5, { ease: "steady" }).oshape01;
check(h.x === 3 && h.w === 3 && h.h === 1.5 && h.rot === 45 && h.c === M.mix(PAL.brand, "#FF8800", 0.5) && B(0.5, { ease: "steady" }).otext001.pt === 27, "half-way, steady: its place, size, turn, colour (the motion engine's mix, a theme's colour resolved) and text size", J(h));
check(J(B(0)) === J(L.stand(objs(), looks(), "k1")) && J(B(1).oshape01) === J(S2.oshape01), "at 0 the first look, at 1 the second");
check(near(B(0.25).oshape01.x, 1 + 4 * M.ease("soft", 0.25), 0.001) && near(B(0.8, { ease: "spring" }).oshape01.x, 1 + 4 * M.ease("spring", 0.8), 0.001) && B(0.8, { ease: "spring" }).oshape01.x > 5 && near(L.between(objs(), L.set(looks(), { ease: "steady" }), "k1", "k2", 0.25).oshape01.x, 2, 0.001),
  "eased by the motion engine's own curves: Soft by default, Spring past its end, the looks' own easing");
const pf = B(0.5, { ease: "steady" }).opic0001, pb = L.between(objs(), looks(), "k2", "k1", 0.25, { ease: "steady" }).opic0001;
check(pf.op === 50 && pf.hide === 0 && pf.x === 1 && B(1).opic0001.hide === 1 && pb.op === 25 && pb.hide === 0, "a thing in one look only fades out, or in, where it stands", J([pf, pb]));
check(L.mix({ rot: 350 }, { rot: 10 }, 0.5).rot === 360 && L.mix({ op: 100 }, { op: 0 }, 1.2).op === 0 && L.mix({ w: 1 }, { w: 0.05 }, 1.3).w === 0.05, "a turn goes the short way round; an opacity and a size never pass their limits on a spring");
const P = (pos) => L.at(objs(), looks(), pos, { palette: PAL });
check(P(0.5).oshape01.x === 3 && P(1.5).oshape01.y === 2.5 && P(1.5).oshape01.x === 3 && J(P(2)) === J(L.stand(objs(), looks(), "k3")) && J(P(9)) === J(P(2)), "a scrub by hand along the looks: evenly, from each look to the next");
check(J(B(0.37)) === J(B(0.37)), "the same values always give the same answer");

// 6. where a slide goes: one rule for a step, a click and a controller
check(J(L.goes(looks(), { step: "k3" })) === J({ to: "k3" }) && J(L.goes(looks(), { step: undefined })) === J({ to: "k1" }) && J(L.goes(looks(), { click: "k2" })) === J({ to: "k2" }) && L.goes(looks(), { click: "k9" }) === null &&
  J(L.goes(looks(), { ctl: { i: 2 } })) === J({ to: "k3" }) && J(L.goes(looks(), { ctl: { k: 0.25 } })) === J({ pos: 0.5 }) && L.goes(null, { click: "k2" }) === null, "a step's look (none: the first), a click's look, a controller's value or its place along the looks");
const steps = [{ id: "sa" }, { id: "sb", lk: "k2" }, { id: "sc" }, { id: "sd", lk: "k9" }];
check(L.stepLook(steps, looks(), "sa") === "k1" && L.stepLook(steps, looks(), "sb") === "k2" && L.stepLook(steps, looks(), "sc") === "k2" && L.stepLook(steps, looks(), "sd") === "k2" && L.stepLook(steps, looks(), null) === "k1", "a step shows its look, else the one the step before it shows, else the first; no step: the first");
check(J(L.frames(looks(), steps, false)) === J([{ look: "k1" }, { look: "k2" }, { look: "k3" }]) && J(L.frames(looks(), steps, true).map((f) => f.step + ":" + f.look)) === J(["sa:k1", "sb:k2", "sc:k2", "sd:k2"]) && J(L.frames(null, steps, false)) === J([{ look: "" }]) && L.frames(null, steps, true).length === 4,
  "a presentation file's slides: one a look, or one a step in the look it shows; a slide with no looks as before");
const tw = L.twin(objs(), looks()), tw2 = L.twin(objs(), looks(), { look: "k2" });
check(J(tw.objs) === J(objs()) && tw.said[0] === "3 looks: the first is shown." && tw2.objs[0].x === 5 && tw2.said[0] === "3 looks: “One in focus” is shown." && L.twin(objs(), null).said.length === 0, "a file that plays nothing: the first look (or the one asked for), said");
check(L.line(looks()) === "3 looks · Soft" && L.line(L.set(looks(), { ease: "spring" })) === "3 looks · Spring" && L.line(null) === "", "the looks in a few words");

// 7. who names a look: a step, a recipe, a controller; the canvas keeps what the rules let through
const doc = { v: 1, slides: { s0001: { looks: looks(), objs: objs().slice(0, 3).concat([
  { id: "ostrip01", k: "steps", x: 1, y: 0.2, w: 6, h: 0.45, steps: [{ id: "saaaaaa", lk: "k2" }, { id: "sbbbbbb", lk: "k7" }, { id: "scccccc", lk: "bad" }] },
  { id: "ochips01", k: "ctl", ck: "chips", x: 1, y: 5, w: 3, h: 0.42, lk: 1, list: ["a", "b"], at: 7 },
  { id: "obutton1", k: "shape", p: "roundRect", x: 8, y: 5, w: 1, h: 0.5, rc: [{ w: "click", t: "look", lk: "k3", ease: "spring" }, { w: "click", t: "look", lk: "k8" }, { w: "over", t: "look", lk: "javascript:1" }] }]) } } };
const kept = C.clean(doc, "slide").slides.s0001, by = (id) => kept.objs.filter((q) => q.id === id)[0];
check(J(kept.looks) === J(looks()) && J(by("ostrip01").steps.map((s) => s.lk || "")) === J(["k2", "", ""]) && J(by("ochips01").list) === J(["Overview", "One in focus", "Ranked"]) && by("ochips01").lk === 1 && by("ochips01").at === 1 &&
  J(by("obutton1").rc) === J([{ id: "r1", w: "click", t: "look", lk: "k3", s: 0.8, ease: "spring" }]), "the canvas keeps a slide's looks, a step's look, a recipe's and a controller's only while the slide has that look; a controller of the looks steps through their names", J([by("ostrip01").steps, by("ochips01"), by("obutton1").rc]));
const none = C.clean({ v: 1, slides: { s0001: { objs: doc.slides.s0001.objs } } }, "slide").slides.s0001, nb = (id) => none.objs.filter((q) => q.id === id)[0];
check(!none.looks && !nb("ostrip01").steps.some((s) => s.lk) && !nb("obutton1").rc && !nb("ochips01").lk && J(C.clean(C.clean(doc, "slide"), "slide")) === J(C.clean(doc, "slide")), "a slide with no looks keeps none of it; cleaned twice is cleaned once");
check(!C.clean({ v: 1, slides: { "page-people": { looks: looks(), objs: objs() } } }, "slide").slides["page-people"].looks, "a page laid out as a slide has no looks");
// a recipe "Goes to look": the slide goes there once it has begun (the recipes' own state says so; nothing of its thing changes)
const rq = [{ id: "obutton1", k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1, rc: [{ id: "r1", w: "click", t: "look", lk: "k3", s: 0.8 }] }];
const r0 = R.state(rq, { fired: {} }, {}), r1 = R.state(rq, { fired: { "obutton1:r1": 16 } }, {}), r2 = R.state(rq, { fired: { "obutton1:r1": 1 } }, { calm: true });
check(r0.looks.length === 0 && J(r1.looks) === J([{ key: "obutton1:r1", lk: "k3", s: 0.8 }]) && r2.looks.length === 1 && J(r1.things.obutton1 || null) === "null" && R.THEN_W.look === "Goes to look" && R.first("click", "look", rq[0], {}) === null && R.first("click", "look", rq[0], { look: "k2" }).lk === "k2" &&
  R.twin(rq, {}).n === 0, "“Goes to look”: begun by its When, it names the look; its thing stays as it is; in a file it is the looks' own (a slide a look)", J(r1));
check(M.ctl({ ck: "chips", lk: 1, list: ["a", "b"] }).lk === 1 && !("lk" in M.ctl({ ck: "slider", lk: 1 })) && !("lk" in M.ctl({ ck: "chips", lk: "1" })), "a controller of the looks is a controller with a list");

// 8. pure: no page, no screen, no clock, no chance; on the motion engine, never a second easing or colour rule
const src = fs.readFileSync(path.join(ROOT, "templates", "looks.js"), "utf8").replace(/^\s*\/\/.*$/gm, "");
check(!/\b(document|localStorage|querySelector|addEventListener|getComputedStyle|requestAnimationFrame|setTimeout|Date|performance|Math\.random)\b/.test(src), "the rules name no page, no screen, no store, no clock and no chance: values only");
check(/MO\.ease\(/.test(src) && /MO\.mix\(/.test(src) && !/Math\.pow|1\.70158|parseInt\(/.test(src), "the easing and the colour between two are asked of the motion engine, never worked out again");

console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
