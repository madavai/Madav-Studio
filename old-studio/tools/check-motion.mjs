// The motion engine's rules (templates/motion.js, PORTAL.motion; plan step L1, the owner's observations 97 and 141): a thing's motion
// and a controller as values and their cleaner, the mapping (a driver's place to a follower's value, the easing curves as numbers), and
// the presentation file's twin (the finished state, and what is said). Pure: read here in Node, alone with the counting rule it shares
// (templates/homeplan.js) and the canvas that keeps the values (templates/canvas.js). Run by tests/test_motion.py.
//   node tools/check-motion.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { load } from "./check-canvas.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };
globalThis.PORTAL = globalThis.PORTAL || {};
for (const f of ["homeplan-written-figure-read.js", "homeplan-number-written-same.js", "homeplan.js"]) new Function("window", fs.readFileSync(path.join(ROOT, "templates", f), "utf8"))(globalThis);
new Function(fs.readFileSync(path.join(ROOT, "templates", "motion.js"), "utf8"))();
const M = globalThis.PORTAL.motion, C = load(), J = (x) => JSON.stringify(x), near = (a, b) => Math.abs(a - b) < 1e-6;

// 1. the vocabulary
check(J(M.KINDS) === J(["slider", "dial", "play", "chips", "switch", "stepper", "range", "drop", "list", "pad", "knob"]) && J(M.EASES) === J(["soft", "spring", "steady"]), "eleven controllers (a Compare switch and a Stepper since plan step CT2; a range, a dropdown and a list since CT3; a pad and a knob since CT6), three easings");
// ---- a Compare switch and a Stepper (plan step CT2; the owner's observation 174, C1 and C2): two more kinds of controller and two
// followers that keep no from and to: the side a living block shows (one rule with the block's own Compare switch), and how many
// members a block or a chart shows
{
  const sw = M.ctl({ ck: "switch", list: ["2025", "2026", "2027"], at: 9, src: "o1234567" }), st = M.ctl({ ck: "stepper" }), st2 = M.ctl({ ck: "stepper", lo: 2.4, hi: 8, at: 99, list: ["a", "b"] });
  check(J(sw) === J({ ck: "switch", list: ["2025", "2026"], at: 1 }) && J(M.ctl({ ck: "switch" })) === J({ ck: "switch", list: ["First", "Second"], at: 0 }) && J(st) === J({ ck: "stepper", lo: 3, hi: 10, at: 5 }) && J(st2) === J({ ck: "stepper", lo: 2, hi: 8, at: 8 }) && J(M.ctl({ ck: "stepper", lo: 9, hi: 4 })) === J(st) &&
    M.span(st).label === "5" && M.span(st).n === 0 && M.put(st, 0.5) === 7 && M.step(st, 1) === 6 && M.step(st, -1) === 4 && M.step(Object.assign({}, st, { at: 10 }), 1) === 10 && M.step(Object.assign({}, st, { at: 3 }), -1) === 3 && M.span(sw).label === "2026" && M.span(sw).k === 1 && M.next(sw) === 0,
    "a Compare switch keeps two words and stands on one; a stepper counts whole numbers between its two limits, one at a time, and stops at each end", J([sw, st, st2]));
  const blkQ = { k: "blk", id: "o000000a", mo: { by: { d: "ctl", id: "o1234567" }, f: [{ p: "top" }] } }, sideQ = { k: "blk", id: "o000000b", mo: { by: { d: "ctl", id: "o1234568" }, f: [{ p: "side" }] } }, chQ = { k: "chart", id: "o000000c", kpi: { form: "bars", m: "a", dims: ["b"] }, mo: { by: { d: "ctl", id: "o1234567" }, f: [{ p: "top" }] } };
  const T2 = [{ k: "ctl", id: "o1234567", ck: "stepper", lo: 3, hi: 10, at: 7 }, { k: "ctl", id: "o1234568", ck: "switch", list: ["A", "B"], at: 0 }, blkQ, sideQ, chQ], S0 = M.state(T2, {}, {}), S1 = M.state(T2, { ctl: { o1234567: 4, o1234568: 1 } }, {});
  check(M.props("blk").includes("side") && M.props("blk").includes("top") && M.props("chart", { chart: 1 }).includes("top") && !M.props("chart", { chart: 1 }).includes("side") && !M.props("shape").includes("top") && J(M.clean({ by: { d: "ctl", id: "o1234567" }, f: [{ p: "side", a: 1, b: 2 }, { p: "top" }] }, "blk").f) === J([{ p: "side" }, { p: "top" }]) && M.clean({ by: { d: "ctl", id: "o1234567" }, f: [{ p: "side" }] }, "chart") === null &&
    S0.things.o000000a.top === 7 && S0.things.o000000b.side === 0 && S0.things.o000000c.top === 7 && S1.things.o000000a.top === 4 && S1.things.o000000b.side === 1 && M.wear(chQ, S1.things.o000000c, {}).kpi.top === 4 && chQ.kpi.top === undefined && M.state(T2, {}, { done: 1 }).things.o000000b.side === 1 &&
    M.line({ p: "side" }) === "Side shown" && M.line({ p: "top" }) === "How many" && J(M.preset({ k: "blk", cmp: "yr" }, { ck: "switch" })) === J([{ p: "side" }]) && J(M.preset({ k: "blk" }, { ck: "stepper" })) === J([{ p: "top" }]) && J(M.preset({ k: "blk" }, {})) === J([{ p: "play" }]) && M.more({ k: "blk" }, { f: [{ p: "play" }] }).slice(0, 2).join() === "side,top",
    "two followers that keep no from and to: a block shows the side its switch stands on, a block or a chart shows as many members as its stepper says (a chart by its own \"Largest only\", never changed where it is kept); a switch placed for a block with a Compare switch drives its side, a stepper how many", J([S0.things, S1.things]));
  const tw = M.twin(T2.slice(0, 2).map((q, i) => Object.assign({ x: 1, y: 1 + i, w: 2.4, h: 0.45 }, q)), {});
  check(tw.objs.filter((o) => o.k === "shape" && o.paras && ["−", "+"].includes(o.paras[0].t)).length === 2 && tw.objs.some((o) => o.k === "text" && /10/.test(o.paras[0].t)) && tw.objs.filter((o) => o.k === "shape" && o.paras && ["A", "B"].includes(o.paras[0].t)).length === 2,
    "in a presentation file a stepper stands as − its figure + (at its end, as every controller) and a switch as its two words, plain things that can be edited", J(tw.objs.map((o) => [o.k, o.paras && o.paras[0].t])));
}
check(J(M.props("shape")) === J(["x", "y", "size", "turn", "fade", "colour"]) && M.props("text", { figure: 1 }).indexOf("count") >= 0 && M.props("text").indexOf("count") < 0, "a shape follows place, size, turn, fade and colour; a text whose words say a figure counts");
check(M.props("chart", { chart: 1 }).indexOf("month") >= 0 && M.props("chart", { chart: 1 }).indexOf("member") >= 0 && M.props("chart").indexOf("month") < 0 && M.props("steps").length === 0, "a live chart by its description follows its month and its lit member; the step strip follows nothing");

// 2. a controller's values and their cleaner
check(M.ctl({ ck: "wheel" }) === null && M.ctl(null) === null, "an unknown kind of controller is no controller");
check(J(M.ctl({ ck: "slider" })) === J({ ck: "slider", lo: 0, hi: 100, at: 0 }), "a slider with nothing said: 0 to 100, at its start");
check(J(M.ctl({ ck: "dial", lo: 5, hi: 2, at: 9 })) === J({ ck: "dial", lo: 0, hi: 100, at: 9 }) && M.ctl({ ck: "slider", lo: 10, hi: 20, at: 99 }).at === 20, "a range that does not rise is the default; a value is brought into its range");
check(M.ctl({ ck: "play" }).list.length === 12 && M.ctl({ ck: "chips" }).list.length === 3 && M.ctl({ ck: "chips", list: ["A"] }).list.length === 3, "a play bar and chips always step through a list");
const hostile = M.ctl({ ck: "chips", nm: "<script>alert(1)</script>", list: ["<b>Q1</b>", "Q2", 7, "", "Q3 " + "x".repeat(60)], at: 44, onclick: "x()", html: "<i>" });
check(hostile.nm.indexOf("<") < 0 && hostile.list.every((w) => w.indexOf("<") < 0 && w.length <= 24) && hostile.list.length === 3 && hostile.at === 2 && !("onclick" in hostile) && !("html" in hostile), "values, never code: no markup in a name or a list, unknown fields dropped, the place brought into the list", J(hostile));
check(J(M.ctl({ ck: "slider", src: "oabc1234", list: ["a", "b"], at: 3.4 })) === J({ ck: "slider", src: "oabc1234", at: 3 }) && !M.ctl({ ck: "slider", src: "javascript:1" }).src, "a controller that reads a chart's months names the chart by its id, nothing else");
check(M.ctl({ ck: "play", s: 99 }).s === 10 && M.ctl({ ck: "play", s: 1 }).s === undefined && M.ctl({ ck: "slider", s: 3 }).s === undefined, "a play bar's seconds a value, within limits");

// 3. where a controller stands
const sl = M.ctl({ ck: "slider", lo: 0, hi: 200, at: 50 }), ch = M.ctl({ ck: "chips", list: ["Jan", "Feb", "Mar", "Apr", "May"], at: 2 });
check(near(M.span(sl).k, 0.25) && M.span(sl).label === "50" && M.span(sl).n === 0, "a range: its place from 0 to 1 and its figure as its label");
check(M.span(ch).k === 0.5 && M.span(ch).label === "Mar" && M.span(ch).n === 5 && M.span(ch).i === 2, "a list: the place of the value chosen and its name");
check(M.put(sl, 0.5) === 100 && M.put(ch, 0.74) === 3 && M.put(ch, 9) === 4 && M.put(ch, -1) === 0, "the value at a place of its range or list");
check(M.next(ch) === 3 && M.next(Object.assign({}, ch, { at: 4 })) === 0, "the play bar's next value, round again after the last");
const src = M.ctl({ ck: "play", src: "ochart01", at: 1 });
check(M.span(src, ["Jan 2026", "Feb 2026", "Mar 2026"]).label === "Feb 2026" && M.span(src, []).n === 0 && J(M.listOf(src, { ochart01: { names: ["a", "b"] } })) === J(["a", "b"]), "a chart's months as the list, given by whoever draws");

// 4. a thing's motion and its cleaner
const mo = { by: { d: "ctl", id: "oslider1" }, ease: "spring", f: [{ p: "size", a: 0.4, b: 1.6 }, { p: "colour", a: "grey", b: "brand" }] };
check(J(M.clean(mo, "shape")) === J(mo), "a motion in range comes back as it went in");
check(M.clean(mo, "steps") === null && M.clean(mo, "ctl") === null && M.clean({ by: { d: "ctl", id: "x" }, f: mo.f }, "shape") === null && M.clean({ by: mo.by, f: [] }, "shape") === null, "no motion on a kind that follows nothing, with no driver or with no follower");
const dirty = M.clean({ by: { d: "time", how: "forever", s: 999, run: "alert(1)" }, ease: "bounce", code: "x()", f: [{ p: "fade", a: -40, b: 400 }, { p: "fade", a: 1, b: 2 }, { p: "explode", a: 0, b: 1 }, { p: "colour", a: "url(x)", b: "brand" }, { p: "turn", a: "0", b: 90 }, { p: "x", a: 1, b: 2, js: "<script>" }] }, "shape");
check(J(dirty) === J({ by: { d: "time", how: "in", s: 20 }, f: [{ p: "fade", a: 0, b: 100 }, { p: "x", a: 1, b: 2 }] }), "only known drivers, properties and easings; figures clamped; one follower to a property; never markup or a script", J(dirty));
check(J(M.clean({ by: { d: "ptr", on: "page" }, f: [{ p: "count", a: 0, b: 12.4 }] }, "text").by) === J({ d: "ptr", on: "slide" }) && M.clean({ by: { d: "ptr" }, f: [{ p: "count", a: 0, b: 5 }] }, "shape") === null, "the pointer across the slide unless it says over the thing; a shape does not count");
check(J(M.clean({ by: { d: "time", how: "loop" }, f: [{ p: "month", a: 3 }, { p: "member" }] }, "chart").f) === J([{ p: "month" }, { p: "member" }]), "a chart's month and lit member keep no from and to");
check(M.clean({ by: { d: "time" }, f: ["x", "y", "size", "turn", "fade", "pt", "count"].map((p) => ({ p, a: 5, b: 6 })) }, "text").f.length === 6, "at most six followers");

// 5. the canvas keeps them beside what a click does and the steps it shows in, and changes neither
const slide = (objs) => C.clean({ v: 1, slides: { s0001: { objs } } }, "slide").slides.s0001.objs;
const base = [{ id: "oslider1", k: "ctl", x: 1, y: 6, w: 4, h: 0.6, ck: "slider", nm: "Month", list: ["Jan", "Feb", "Mar"], at: 1 },
  { id: "oshape01", k: "shape", p: "ellipse", x: 2, y: 2, w: 1, h: 1, f: { fill: "brand" }, mo, on: { do: "show", things: ["otext001"] } },
  { id: "otext001", k: "text", x: 5, y: 2, w: 3, h: 1, paras: [{ t: "€12.4M" }], mo: { by: { d: "ctl", id: "oslider1" }, f: [{ p: "count", a: 0, b: 12.4 }] } }];
const kept = slide(base);
check(kept.length === 3 && J(kept[1].mo) === J(mo) && J(kept[1].on) === J({ do: "show", things: ["otext001"] }) && kept[0].ck === "slider" && kept[0].nm === "Month" && kept[0].at === 1, "a slide keeps a controller and what follows it; what a click does stands beside it untouched");
check(!slide(base.slice(1)).some((q) => q.mo), "a driver whose controller is gone is dropped");
check(C.clean({ v: 2, main: { objs: [Object.assign({}, base[0])] } }, "theme").main.objs.every((q) => q.k !== "ctl"), "a controller stands on slides of one's own, never on a theme's canvas");
const evil = slide([{ id: "oslider1", k: "ctl", x: 1, y: 6, w: 4, h: 0.6, ck: "slider", html: "<img onerror=x>", on: { go: "page", to: "home" }, mo, rot: 30 }])[0];
check(!evil.html && !evil.on && !evil.mo && !evil.rot, "a controller keeps its own values alone");
const srcd = slide([{ id: "oplay001", k: "ctl", x: 1, y: 6, w: 4, h: 0.6, ck: "play", src: "ochart01" }])[0];
check(!srcd.src && srcd.list.length === 12, "a controller that read a chart no longer there steps through a list of its own");
const twice = C.fresh(kept), ids = twice.map((q) => q.id);
check(twice[1].mo.by.id === ids[0] && ids[0] !== "oslider1" && !C.fresh(kept.slice(1)).some((q) => q.mo), "copied together, a thing follows the copy of its controller; copied without it, it follows nothing");

// 6. the mapping: the easing curves as numbers, a pick, a colour, a figure
check(M.ease("steady", 0.3) === 0.3 && M.ease("soft", 0) === 0 && M.ease("soft", 1) === 1 && near(M.ease("soft", 0.5), 0.5) && M.ease("soft", 0.25) < 0.25, "steady is even; soft starts and ends gently");
check(M.ease("spring", 0) < 1e-9 && near(M.ease("spring", 1), 1) && Math.max(...M.curve("spring", 40)) > 1.05, "spring goes past its end and comes back to it");
check(M.ease("soft", -3) === 0 && M.ease("steady", 7) === 1 && M.curve("soft", 4).length === 5, "a place outside 0 to 1 is brought in; a curve as numbers");
check(M.pick(0, 12) === 0 && M.pick(1, 12) === 11 && M.pick(0.5, 3) === 1 && M.pick(0.4, 0) === 0, "a place picks a month, a member or a step of a list");
check(M.mix("#000000", "#FFFFFF", 0.5) === "#808080" && M.mix("#FF0000", "#0000FF", 0) === "#FF0000" && M.mix("red", "#000000", 0.5) === "", "a colour between two colours");
check(M.figure("€12.4M", 6.25) === "€6.2M" || M.figure("€12.4M", 6.25) === "€6.3M", "a figure written as its words write it", M.figure("€12.4M", 6.25));
check(M.figure("1,204 tickets", 980) === "980 tickets" && M.figure("1,204 tickets", 1000) === "1,000 tickets" && M.figure("16%", 8) === "8%" && M.figure("No figure", 4) === "No figure" && M.reads("16%") === 16 && M.reads("none") === null, "by the home's one counting rule: its decimals, its commas, the words round it");
check(M.figure("12", 5) === globalThis.PORTAL.homeplan.write(globalThis.PORTAL.homeplan.count("12"), 5), "the same rule as the home's figure blocks, never a second one");
check(M.time({ d: "time", how: "in", s: 2 }, 1000) === 0.5 && M.time({ d: "time", how: "in", s: 2 }, 9000) === 1 && M.time({ d: "time", how: "loop", s: 2 }, 3000) === 0.5 && M.time({ d: "time", how: "loop", s: 2 }, 4000) === 0 && M.time({ d: "ptr" }, 500) === 0, "time: once as the slide comes in; there and back in a loop");

// 7. what every follower shows now: the same values always give the same answer
const pal = { brand: "#0A5CFF", grey: "#888888" }, lists = { ochart01: { months: ["2026-01", "2026-02", "2026-03"], names: ["Jan 2026", "Feb 2026", "Mar 2026"], members: ["Paris", "Pune"] } };
const things = kept.concat([{ id: "ochart01", k: "chart", x: 0, y: 0, w: 4, h: 2, from: "chargeback", kpi: { m: "sum", dims: ["location"] }, mo: { by: { d: "ctl", id: "oslider1" }, f: [{ p: "month" }, { p: "member" }] } },
  { id: "oshape02", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, mo: { by: { d: "ptr", on: "slide" }, ease: "steady", f: [{ p: "x", a: 1, b: 5 }, { p: "fade", a: 0, b: 100 }] } },
  { id: "oshape03", k: "shape", p: "rect", x: 1, y: 3, w: 2, h: 1, mo: { by: { d: "ptr", on: "thing" }, f: [{ p: "turn", a: 0, b: 90 }] } },
  { id: "oshape04", k: "shape", p: "rect", x: 1, y: 4, w: 2, h: 1, mo: { by: { d: "time", how: "loop", s: 2 }, ease: "steady", f: [{ p: "size", a: 1, b: 3 }] } },
  { id: "oshape05", k: "shape", p: "rect", x: 1, y: 5, w: 2, h: 1, mo: { by: { d: "time", how: "play", s: 1 }, ease: "steady", f: [{ p: "y", a: 5, b: 6 }] } }]);
const s1 = M.state(things, { ctl: { oslider1: 2 }, ptr: { x: 0.25, over: ["oshape03"] }, ms: 1000, play: {} }, { palette: pal, lists });
check(s1.ctl.oslider1.k === 1 && s1.ctl.oslider1.label === "Mar", "the controller where the reader put it");
check(s1.things.otext001.n === 12.4 && s1.things.oshape01.c === "#0A5CFF" && s1.things.oshape01.w === 1.6, "a figure that counts, a size and a colour following the slider, at its end");
check(s1.things.ochart01.mi === 2 && s1.things.ochart01.li === 1, "a live chart's month and lit member picked from its own lists");
check(s1.things.oshape02.x === 2 && s1.things.oshape02.op === 25 && s1.things.oshape03.rot === 90 && s1.things.oshape04.w === 2 && s1.things.oshape05.y === 5, "the pointer across the slide, over a thing, time in a loop, a press not yet made");
check(J(M.state(things, { ctl: { oslider1: 2 }, ptr: { x: 0.25, over: ["oshape03"] }, ms: 1000, play: {} }, { palette: pal, lists })) === J(s1), "the same values, the same answer");
const s0 = M.state(things, { ctl: { oslider1: 0 }, ptr: null, ms: 0, play: { oshape05: 500 } }, { palette: pal, lists });
check(s0.things.otext001.n === 0 && s0.things.oshape01.w === 0.4 && s0.things.oshape01.c === "#888888" && s0.things.oshape02.x === 1 && s0.things.oshape03.rot === 0 && s0.things.oshape05.y === 5.5, "at its start; before the pointer comes; half way through a play");
const mid = M.state(things, { ctl: { oslider1: 1 } }, { palette: pal, lists }).things;
check(mid.oshape01.w > 1 && mid.otext001.n > 0 && mid.otext001.n < 12.4 && mid.ochart01.mi === 1, "half way: between its from and its to");
const way = M.state(things, { ctl: { oslider1: 2 }, k: { oslider1: 0.75, oshape03: 0.5 }, ptr: { x: 0, over: [] } }, { palette: pal, lists }).things;
check(way.otext001.n < 12.4 && way.otext001.n > 6 && way.oshape03.rot > 0 && way.oshape03.rot < 90, "on its way between two values of a list, or as the pointer comes over it: the place whoever draws gives");
const calm = M.state(things, { ctl: { oslider1: 0 }, ptr: { x: 0.1, over: [] }, ms: 100 }, { calm: true, palette: pal, lists }).things;
check(calm.oshape02.x === 5 && calm.oshape03.rot === 90 && calm.oshape04.w === 3 && calm.oshape05.y === 6 && calm.otext001.n === 0, "reduced motion: time and the pointer stand finished, the controller still works");
const done = M.state(things, null, { done: true, palette: pal, lists });
check(done.ctl.oslider1.label === "Mar" && done.things.otext001.n === 12.4 && done.things.oshape02.x === 5 && done.things.oshape04.w === 3 && done.things.ochart01.mi === 2, "the finished state: every driver at its end");
check(M.state(null, null, null).things && J(M.state([{ id: "a", mo: { by: { d: "ctl", id: "gone" }, f: [{ p: "x", a: 0, b: 1 }] } }], {}, {}).things) === "{}", "nothing given, nothing said; a driver that is not there moves nothing");

// 8. a thing as it stands in a state
const w1 = M.wear(things[1], s1.things.oshape01, { palette: pal });
check(w1.w === 1.6 && w1.h === 1.6 && w1.x === 1.7 && w1.y === 1.7 && w1.f.fill === "#0A5CFF" && !w1.mo && things[1].w === 1 && !!things[1].mo, "a size about its middle, its fill; the thing itself is not changed");
const w2 = M.wear(things[2], mid.otext001), w3 = M.wear(things[3], s1.things.ochart01, { lists });
check(/^€\d+\.\dM$/.test(w2.paras[0].t) && w2.paras[0].t !== "€12.4M", "its words say the figure where it counts", w2.paras[0].t);
check(J(w3.kpi.f) === J({ month: ["2026-03"] }) && J(w3.kpi.lit) === J(["Pune"]) && !things[3].kpi.f, "a chart's view: its month and its lit member, by name");
const runs = M.wear({ id: "o", k: "text", paras: [{ t: "Total 1,204 open", runs: [{ t: "Total " }, { t: "1,204", b: 1 }, { t: " open" }] }] }, { n: 600 });
check(runs.paras[0].t === "Total 600 open" && runs.paras[0].runs[1].t === "600" && runs.paras[0].runs[1].b === 1, "a figure in a run of its own keeps its look");

// 9. the presentation file's twin: the finished state as plain things, and what is said
const T = M.twin(things, { palette: pal, lists });
check(!T.objs.some((q) => q.k === "ctl" || q.mo) && T.objs.every((q) => /^(shape|text|chart)$/.test(q.k)), "no controller and no motion in the file: plain shapes and words");
const t1 = T.objs.filter((q) => q.id === "oshape01")[0], t2 = T.objs.filter((q) => q.id === "otext001")[0];
check(t1.w === 1.6 && t1.f.fill === "#0A5CFF" && t2.paras[0].t === "€12.4M" && J(T.objs.filter((q) => q.id === "ochart01")[0].kpi.f) === J({ month: ["2026-03"] }), "each follower in its finished state");
check(T.objs.some((q) => q.k === "text" && q.paras[0].t === "Month: Mar") && T.n === 8 && T.said.length === 2 && /finished state/.test(T.said[0]) && /controller/.test(T.said[1]), "the controller drawn at its end with its name and value; and it is said", J(T.said));
const cleanT = slide(T.objs);
check(cleanT.length === T.objs.length && new Set(T.objs.map((q) => q.id)).size === T.objs.length, "the twin is things the canvas itself keeps, each with an id of its own");
check(J(M.twin(things, { palette: pal, lists })) === J(T), "the same slide, the same file");
["dial", "play", "chips"].forEach((ck) => { const o = M.twin(slide([{ id: "octl0001", k: "ctl", x: 1, y: 1, w: 4, h: 1, ck }]), {}); check(o.objs.length >= 2 && slide(o.objs).length === o.objs.length && o.said.length === 1, "a " + ck + " as plain things"); });
check(M.twin([{ id: "oplain01", k: "shape", p: "rect", x: 0, y: 0, w: 1, h: 1 }], {}).said.length === 0 && M.twin(null).objs.length === 0, "a slide with no motion: as it is, nothing said");

// 10. alive in one or two clicks
check(J(M.preset(things[2])) === J([{ p: "count", a: 0, b: 12.4 }]), "a figure counts at once");
check(J(M.preset(things[1])) === J([{ p: "size", a: 0.5, b: 1 }]) && J(M.preset(things[3])) === J([{ p: "month" }]) && M.preset({ k: "table", x: 0, y: 0, w: 2, h: 2 })[0].p === "fade", "a shape grows, a live chart follows its month, a table fades in");
check(M.more(things[1], things[1].mo)[0] === "fade" && M.more(things[2], { f: [] })[0] === "count" && M.more(things[1], { f: M.PROPS.slice(0, 6).map((p) => ({ p })) }).length === 0, "Add what follows offers what is not followed yet");
check(J(M.dflt("colour", things[1])) === J({ p: "colour", a: "grey", b: "brand" }) && M.dflt("x", { x: 1 }).b === 3 && M.dflt("pt", { f: { pt: 20 } }).a === 12, "a property's first from and to, read from the thing itself");
check(M.line({ p: "size", a: 0.4, b: 1.6 }) === "Size · 0.4 in → 1.6 in" && M.line({ p: "fade", a: 30, b: 100 }) === "Fade · 30% → 100%" && M.line({ p: "colour", a: "grey", b: "brand" }, { colour: (c) => c.toUpperCase() }) === "Colour · GREY → BRAND" && M.line({ p: "month" }) === "Month", "a follower in a few words");

// 11. a two-handle range, a dropdown and a list (plan step CT3), a pad and a knob with stops (plan step CT6): the owner's observation 174
// (C3, C4, C8, C9), 239 ("Months and amounts")
{
  const rg = M.ctl({ ck: "range", list: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], at: 4, at2: 1 }), s = M.span(rg);
  check(rg.at === 4 && rg.at2 === 1 && s.two === 1 && s.a === 1 && s.b === 4 && s.label === "Feb to May", "a range: two handles on one list, the window from the smaller to the larger (the handles may cross)", J(s));
  const am = M.ctl({ ck: "range", lo: 0, hi: 1000, at: 800, at2: 200 }), sa = M.span(am);
  check(!am.list && sa.va === 200 && sa.vb === 800 && sa.label === "200 to 800" && J(M.put(am, 0.5, null, 1)) === J([500, 200]) && J(M.put(am, 1, null, 2)) === J([800, 1000]), "a range of amounts (observation 239): a handle moved, the other where it stands");
  check(J(M.span(Object.assign({}, rg, { at: [0, 2] })).label) === J("Jan to Mar"), "a reader's two values [a, b] read as the range's");
  const dr = M.ctl({ ck: "drop", list: ["North", "South"] }), ls = M.ctl({ ck: "list", list: Array.from({ length: 70 }, (_, i) => "M" + i) });
  check(J(dr.list) === J(["All", "North", "South"]) && M.span(dr).all === 1 && ls.list.length === 60 && ls.list[0] === "All" && M.ctl({ ck: "chips", list: Array.from({ length: 70 }, (_, i) => "M" + i) }).list.length === 24, "a dropdown and a list: \"All\" first, long lists beyond the chips' 24 (60)");
  const pd = M.ctl({ ck: "pad", nx: "Price<b>", ny: "Volume", at: 20, at2: 90 }), sp = M.span(pd);
  check(pd.lo === 0 && pd.hi2 === 100 && pd.nx === "Price b" && near(sp.k, 0.2) && near(sp.k2, 0.9) && sp.label === "20 · 90" && J(M.put(pd, [1, 0.25])) === J([100, 25]), "a pad: two values, each axis named, a point put at [across, up]", J(pd));
  const kn = M.ctl({ ck: "knob" });
  check(J(kn.list) === J(["Cautious", "Base", "Bold"]) && M.stop(kn) === 1 && M.stop(Object.assign({}, kn, { at: 2 })) === 0 && M.put(kn, 0.7) === 1 && M.put(kn, 0.8) === 2, "a knob: named stops, a press to the next (round again), a turn snaps to the nearest");
  const MON = ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06"], ch = { k: "chart", id: "ochart01", kpi: { m: "amount" }, x: 0, y: 1, w: 3, h: 2 };
  ch.mo = M.clean({ by: { d: "ctl", id: "orange01" }, f: M.preset(ch, { ck: "range" }) }, "chart");
  const S = M.state([Object.assign({ k: "ctl", id: "orange01", x: 0, y: 0, w: 3, h: 0.6 }, rg), ch], {}, { lists: { ochart01: { months: MON } } }), w = M.wear(ch, S.things.ochart01, { lists: { ochart01: { months: MON } } });
  check(J(ch.mo.f) === J([{ p: "window" }]) && J(w.kpi.f.month) === J(["2026-02", "2026-03", "2026-04", "2026-05"]) && w.kpi._top === 1, "a chart follows a range's window of months, laid on top as one month is", J(w.kpi));
  const ch2 = { k: "chart", id: "ochart02", kpi: { m: "amount" } }; ch2.mo = M.clean({ by: { d: "ctl", id: "odrop001" }, f: M.preset(ch2, { ck: "drop" }) }, "chart");
  const L2 = { ochart02: { members: ["South", "North"] } }, dq = Object.assign({ k: "ctl", id: "odrop001" }, dr);
  const all = M.wear(Object.assign({}, ch2, { kpi: { m: "amount", lit: ["X"] } }), M.state([dq, ch2], {}, { lists: L2 }).things.ochart02, { lists: L2 }), one = M.wear(ch2, M.state([dq, ch2], { ctl: { odrop001: 2 } }, { lists: L2 }).things.ochart02, { lists: L2 });
  check(!all.kpi.lit && J(one.kpi.lit) === J(["South"]), "a dropdown's \"All\" lights nothing; a member chosen is lit by its name");
  const sh = { k: "shape", id: "oshape01", p: "ellipse", x: 1, y: 1, w: 1, h: 1 }; sh.mo = M.clean({ by: { d: "ctl", id: "opad0001" }, f: M.preset(sh, { ck: "pad" }) }, "shape");
  const SP = M.state([Object.assign({ k: "ctl", id: "opad0001" }, pd), sh], { ctl: { opad0001: [100, 100] } }).things.oshape01;
  check(sh.mo.f.length === 2 && sh.mo.f[1].ax === 2 && SP.x === 3 && SP.y === 1 && M.line(sh.mo.f[1]).indexOf("(up)") > 0, "a pad: across follows across, up follows up (up means more)", J(SP));
  const tw = M.twin([Object.assign({ k: "ctl", id: "opad0001", x: 0, y: 0, w: 2, h: 2 }, pd), Object.assign({ k: "ctl", id: "orange01", x: 0, y: 3, w: 3, h: 0.6 }, rg), Object.assign({ k: "ctl", id: "odrop001", x: 0, y: 4, w: 2, h: 0.4 }, dr), Object.assign({ k: "ctl", id: "olist001", x: 3, y: 0, w: 2, h: 1.6 }, M.ctl({ ck: "list", list: ["A", "B", "C"] })), Object.assign({ k: "ctl", id: "oknob001", x: 3, y: 3, w: 1, h: 1 }, kn)]);
  check(tw.said.length === 1 && /5 controllers/.test(tw.said[0]) && tw.objs.every((o) => o.k === "shape" || o.k === "text") && tw.objs.some((o) => o.k === "text" && /Feb to May/.test(o.paras[0].t)) && tw.objs.some((o) => o.paras && o.paras[0].t === "Bold"), "the five in a presentation file: plain shapes and words (a range and a pad where they stand, the others at their end)");
}

console.log(bad ? bad + " failed" : "All checks passed");
process.exit(bad ? 1 : 0);
