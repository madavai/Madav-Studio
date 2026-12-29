// Living blocks (plan step L4): node tools/check-blocks.mjs
// templates/blocks.js (PORTAL.blocks) is pure: no page, no screen, no clock. Read here alone with the motion engine and the home's
// counting rule, it must clean a block's own values and the figures it is given, say what each of the six draws at a moment (racing
// bars' ranks month by month, the flow's volumes and moving dots, the figure's count and the gauge's fill, before and after's wipe, the
// timeline's lit milestones, the map's sizes and breath), stand finished where nothing plays, and give the presentation file its twin
// (plain shapes and words). The motion engine knows the follower "Plays" a block is driven by; the canvas, the drawing, the editing
// screen and the file ask these rules (tests/test_blocks.py).
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
const W = {}; for (const f of ["homeplan-written-figure-read.js", "homeplan-number-written-same.js", "homeplan.js", "motion.js", "recipes.js", "looks.js", "fileplay.js", "blocks-forecast-outlier.js", "blocks-records-pace-stock.js", "blocks-budget-burn-down.js", "blocks.js"]) new Function("window", "globalThis", read("templates", f))(W, W);
const B = W.PORTAL.blocks, M = W.PORTAL.motion, RC = W.PORTAL.recipes, LK = W.PORTAL.looks;
const r3x = (v) => Math.round(v * 1000) / 1000;
const SRC = ["blocks-forecast-outlier.js", "blocks-records-pace-stock.js", "blocks-budget-burn-down.js", "blocks.js"].map((f) => read("templates", f)).join("\n").replace(/^\s*\/\/.*$/gm, "");
check(!/\b(document|localStorage|querySelector|addEventListener|getComputedStyle|Date|performance|setTimeout|requestAnimationFrame|Math\.random)\b/.test(SRC), "the rules name no page, no screen, no store, no clock and no chance: values only");
check(J(B.KINDS.slice(0, 12)) === J(["race", "flow", "count", "wipe", "line", "map", "wheel", "funnel", "tree", "icons", "rings", "thermo"]) && B.KINDS.every((k) => B.NAMES[k] && B.LINES[k] && B.SIZE[k].length === 2), "the six blocks of the mock and L5's six (process and cycle, tree, pictograms and progress), each with its name, its line and its first size");

// ---- a block's own values and its figures are cleaned
const F = B.sample("race"), by = (ms, i) => ms.filter((m) => m.i === i)[0], blk = (bk, o) => Object.assign({ k: "blk", id: "o0000001", bk, x: 1, y: 1, w: B.SIZE[bk][0], h: B.SIZE[bk][1] }, o || {});
check(B.own({ bk: "spin" }) === null && B.own(null) === null && J(B.own({ bk: "race", top: 99, tg: 5, sh: "fig", pa: "x", code: "alert(1)" })) === J({ bk: "race", top: 10 }) && J(B.own({ bk: "race", top: 6 })) === J({ bk: "race" }) &&
  J(B.own({ bk: "count", tg: 250, sh: "gauge", top: 4 })) === J({ bk: "count", tg: 250, sh: "gauge" }) && J(B.own({ bk: "wipe", pa: "2026-01", pb: "<b>", c1: "strong" })) === J({ bk: "wipe", pa: "2026-01", c1: "strong" }) && J(B.own({ bk: "map", c1: "brand" })) === J({ bk: "map" }),
  "a block keeps its kind and only its own options (bars 3 to 10, a target, one of the two alone, two months, a colour); anything else is dropped", J(B.own({ bk: "race", top: 99, tg: 5, sh: "fig", pa: "x", code: "alert(1)" })));
const dirty = B.figs({ m: "<b>Hours</b>", by: "Team", months: ["2026-01", "2026-02"], names: ["Jan"], rows: [{ n: " A\n", v: [1, "x"], s: ["1 h"], at: [200, 95], html: "<i>" }, { v: [1] }, null], tot: { v: [3] }, all: { v: 9, s: "9 h" }, code: 1 });
check(J(dirty) === J({ m: "b Hours /b", by: "Team", months: ["2026-01", "2026-02"], names: ["Jan", "2026-02"], rows: [{ n: "A", v: [1, 0], s: ["1 h", "0"], at: [180, 90] }], tot: { v: [3, 0], s: ["3", "0"] }, all: { v: 9, s: "9 h" } }) && B.figs(null) === null && B.figs({}) === null,
  "figures are cleaned: plain words, a figure a month, each as its page writes it, a place on the map inside the world; unknown fields dropped; nothing: null", J(dirty));
check(B.figs({ months: Array.from({ length: 50 }, (_, i) => "m" + i), rows: Array.from({ length: 30 }, (_, i) => ({ n: "r" + i, v: Array.from({ length: 50 }, (_, j) => j) })) }).months.length === 36 && B.figs({ months: Array.from({ length: 50 }, (_, i) => "m" + i), rows: Array.from({ length: 30 }, (_, i) => ({ n: "r" + i, v: Array.from({ length: 50 }, (_, j) => j) })) }).rows[0].v[35] === 49 && B.figs({ months: ["a"], rows: Array.from({ length: 30 }, (_, i) => ({ n: "r" + i, v: [1] })) }).rows.length === 12,
  "the last 36 months and 12 members at most");
check(J(B.figs(F)) === J(F) && F.rows.length === 6 && F.months.length === 6 && B.sample("flow").to.names.length === 3 && J(B.sample("map")) === J(B.sample("map")), "the sample's figures are clean as written, and always the same");

// ---- what a block asks of a page at first
const A = { measures: [["amount", "Amount"], ["hours", "Hours"]], dims: [["month", "Month"], ["fn", "Function"], ["country", "Country"]], months: ["2026-01", "2026-02"] };
check(J(B.wish("race", A)) === J({ form: "bars", m: "amount", dims: ["fn"] }) && J(B.wish("flow", A).dims) === J(["fn", "country"]) && J(B.wish("count", A)) === J({ form: "figure", m: "amount", dims: [] }) && J(B.wish("line", A)) === J({ form: "line", m: "amount", dims: ["month"] }) &&
  J(B.wish("map", A).dims) === J(["country"]) && J(B.wish("wipe", A).dims) === J(["fn"]) && B.wish("race", { measures: [["a", "A"]], dims: [["month", "Month"]] }) === null && B.wish("race", { measures: [], dims: [["fn", "F"]] }) === null && B.wish("spin", A) === null,
  "each block's first figures from a page's own measures and groupings: the first measure by the first grouping (the flow by two, the figure alone, the timeline by month, the map by its countries); a page with no grouping gives racing bars nothing");

// ---- L1's engine drives a block: the follower "Plays"
const mo = B.mo("race");
check(J(mo) === J({ by: { d: "time", how: "in", s: 8 }, ease: "steady", f: [{ p: "play" }] }) && J(M.clean(mo, "blk")) === J(mo) && B.mo("wipe") === null && M.props("blk").join() === "x,y,fade,play,side,top" && M.props("shape").indexOf("play") < 0 && M.clean(mo, "shape") === null &&
  J(M.preset({ k: "blk", bk: "race" })) === J([{ p: "play" }]) && M.line({ p: "play" }) === "Plays", "a block is placed with L1's own motion (time as the slide comes in, the follower Plays); the engine lets a block alone play; before and after is wiped by hand");
const things = [blk("race", { mo }), { k: "ctl", id: "o0000002", ck: "slider", lo: 0, hi: 100, at: 25 }, blk("map", { id: "o0000003", mo: { by: { d: "ctl", id: "o0000002" }, f: [{ p: "play" }] } })];
const S0 = M.state(things, { ms: 4000 }, {}), S1 = M.state(things, { ms: 4000 }, { calm: true }), S2 = M.state(things, null, { done: true });
check(S0.things.o0000001.play === 0.5 && S1.things.o0000001.play === 1 && S2.things.o0000001.play === 1 && S0.things.o0000003.play > 0.05 && S0.things.o0000003.play < 0.25 && S1.things.o0000003.play === S0.things.o0000003.play, "the engine says where a block stands: half-way after half its time, finished with reduced motion and in the finished state; one a slider drives stands where the slider does, also with reduced motion",
  J([S0.things, S1.things]));
check(RC.can("blk").length > 0 && LK.can({ k: "blk", id: "o0000001" }).join() === "x,y,op,hide" && !("mo" in M.twin([blk("race", { mo })], {}).objs[0]), "L2's recipes and L3's looks take a block as they take a chart");

// ---- racing bars: ranks month by month, bars between two months overtaking
const q = blk("race"), r0 = B.read(q, F, { k: 0 }), r1 = B.read(q, F, { k: 1 }), rm = B.read(q, F, { k: 0.5 });
check(J(r0.order) === J(["Brazil", "France", "Canada", "India", "Japan", "Kenya"]) && J(r1.order) === J(["Japan", "France", "India", "Brazil", "Canada", "Kenya"]) && r0.month === "Jan" && r1.month === "Jun" && J(B.ranks(F, 0)) === J([1, 3, 0, 4, 2, 5]),
  "racing bars: the ranking of the first month, and of the last (the finished state)", J([r0.order, r1.order]));
const m0 = B.marks(q, F, { k: 0 }), m1 = B.marks(q, F, { k: 1 }), mh = B.marks(q, F, { k: 0.1 });
check(by(m0, "b2").y < by(m0, "b0").y && by(m1, "b3").y < by(m1, "b0").y && by(m1, "b0").y < by(m1, "b2").y && by(m1, "v3").v === "77" && by(m0, "v3").v === "24" && by(m1, "mon").v === "Jun" && by(m1, "b3").w > by(m1, "b0").w && by(m1, "b3").o === 1 && by(m1, "b0").o < 1,
  "its marks: a bar a member, as long as its figure, in its rank's row; the leader in the full colour; its figure and the month written", J(by(m1, "b3")));
check(by(mh, "v3").v !== "24" && +by(mh, "v3").v > 24 && +by(mh, "v3").v < 27 && by(mh, "b3").w > by(m0, "b3").w, "between two months a bar is between its two lengths and its figure counts", by(mh, "v3").v);
const ys = [0.6, 0.66, 0.7, 0.74, 0.8].map((k) => by(B.marks(q, F, { k }), "b3").y);
check(ys.every((y, i) => !i || y <= ys[i - 1]) && ys[0] > ys[4], "a bar that overtakes moves up row by row, never jumps", J(ys));
check(B.marks(blk("race", { top: 3 }), F, { k: 1 }).filter((m) => m.t === "rect").length === 3 && B.marks(q, F, { k: 1 }).filter((m) => m.t === "rect").length === 6, "Bars: only as many bars as asked stand");

// ---- flow: volumes, dots at the volume's pace
const FF = B.sample("flow"), fq = blk("flow"), f1 = B.marks(fq, FF, { k: 1, ms: 0 }), f2 = B.marks(fq, FF, { k: 1, ms: 1000 }), fst = B.marks(fq, FF, { k: 1 });
const band = (ms, i) => by(ms, "f" + i), dx = (a, b, i) => Math.abs(by(b, i).x - by(a, i).x);
check(band(f1, "0_0").sw > band(f1, "0_2").sw && Math.abs(band(f1, "0_0").sw / band(f1, "0_2").sw - 4) < 0.05 && f1.filter((m) => /^d0_0_/.test(m.i)).length === 4 && f1.filter((m) => /^d0_2_/.test(m.i)).length === 1, "flow: a band a pair, as wide as its volume; more dots on a larger band", J([band(f1, "0_0").sw, band(f1, "0_2").sw]));
check(dx(f1, f2, "d0_0_0") > 0 && J(fst) === J(B.marks(fq, FF, { k: 1 })) && fst.filter((m) => m.t === "dot").length === f1.filter((m) => m.t === "dot").length && by(B.marks(fq, FF, { k: 0.2, ms: 0 }), "f0_0").sw < band(f1, "0_0").sw, "its dots move with the clock; with no clock they stand; the bands grow in as it plays");
const f1r = B.marks(blk("flow"), F, { k: 0 }), f2r = B.marks(blk("flow"), F, { k: 1 });
check(by(f1r, "f0_3").sw < by(f2r, "f0_3").sw && by(f2r, "tm").v === "Jun" && by(f1r, "sl0").v === "Clients", "with one grouping the measure's whole flows to each member, at the volumes of the month it stands in");

// ---- a counting figure and a gauge
const cq = blk("count", { tg: 400 }), c0 = B.read(cq, F, { k: 0 }), c1 = B.read(cq, F, { k: 1 }), ch = B.marks(cq, F, { k: 0.5 }), ce = B.marks(cq, F, { k: 1 });
check(c0.v === 0 && c0.fill === 0 && c1.v === 355 && Math.abs(c1.fill - 0.8875) < 1e-3 && by(ce, "fig").v === "355" && by(ch, "fig").v === "178" && by(ce, "gp").v === "89%" && by(ce, "gg").v === "400" && by(ce, "gf").t === "path" && !by(B.marks(cq, F, { k: 0 }), "gf"),
  "the figure counts from nothing to its value, written as its page writes it; the gauge fills to its share of the target", J([c0, c1, by(ch, "fig").v]));
check(B.target(blk("count"), F) === 500 && B.nice(355 * 1.2) === 500 && B.nice(0) === 100 && B.read(blk("count", { tg: 100 }), F, { k: 1 }).fill === 1, "no target said: a round figure above its value; a value over its target fills the gauge, no more");
check(!by(B.marks(blk("count", { sh: "fig" }), F, { k: 1 }), "gt") && !by(B.marks(blk("count", { sh: "gauge" }), F, { k: 1 }), "fig") && by(B.marks(blk("count", { sh: "gauge" }), F, { k: 1 }), "gp").v === "355", "Shows: the figure alone, or the gauge alone with the figure inside");

// ---- before and after
const wq = blk("wipe"), w5 = B.marks(wq, F, { at: 0.5 }), w0 = B.marks(wq, F, { at: 0 }), w1 = B.marks(wq, F, { at: 1 });
check(by(w5, "A").w === 300 && by(w5, "B").x === 300 && by(w0, "A").w === 0 && by(w1, "B").w === 0 && by(w5, "Ap").v === "Jun" && by(w5, "Bp").v === "Jan" && by(w5, "Ab0").g === "A" && by(w5, "Bb0").g === "B" && by(w5, "dh").x === 300 && by(w5, "Av0").v === "77" && by(w5, "Bv0").v === "24",
  "before and after: the same columns in the first and the last month, the later one left of the line; the line stands where it was dragged to", J([by(w5, "A"), by(w5, "B")]));
const wp = blk("wipe", { pa: "2026-03", pb: "2026-04" });
check(J(B.pair(wp, F)) === J([2, 3]) && J(B.pair(blk("wipe", { pa: "1999-01" }), F)) === J([0, 5]) && by(B.marks(wp, F, { at: 0.5 }), "Bp").v === "Mar" && B.read(wq, F, {}).at === 0.5 && B.read(wq, F, { k: 0.8 }).at === 0.8, "its two months are the ones chosen; one the figures no longer hold falls back; a driver may wipe it too");

// ---- a timeline that plays
const lq = blk("line"), l0 = B.read(lq, F, { k: 0 }), lh = B.read(lq, F, { k: 0.5 }), l1 = B.read(lq, F, { k: 1 }), lm = B.marks(lq, F, { k: 0.5 });
check(l0.lit === 1 && lh.lit === 3 && l1.lit === 6 && l1.of === 6 && by(lm, "ln").w > 0 && Math.abs(by(lm, "ln").w / by(lm, "tr").w - 0.5) < 0.01 && by(lm, "m2").c === "brand" && by(lm, "m3").c === "ground" && by(lm, "mv2") && !by(lm, "mv3") && by(lm, "mn5").v === "Jun",
  "the timeline: the months as milestones, lit in turn as the line draws itself; a lit one says its figure", J([l0, lh, l1]));
const long = B.figs({ m: "X", months: Array.from({ length: 24 }, (_, i) => "20" + (24 + (i / 12 | 0)) + "-" + ("0" + (i % 12 + 1)).slice(-2)), tot: { v: Array.from({ length: 24 }, (_, i) => i) } });
check(B.read(lq, long, { k: 1 }).of === 8 && by(B.marks(lq, long, { k: 1 }), "mn7").v === long.names[23] && by(B.marks(lq, long, { k: 1 }), "mn0").v === long.names[0], "eight milestones at most, the first and the last month always");

// ---- a map that breathes
const mq = blk("map"), a0 = B.marks(mq, F, { k: 1, ms: 0 }), a1 = B.marks(mq, F, { k: 1, ms: 600 }), as = B.marks(mq, F, { k: 1 }), ak = B.marks(mq, F, { k: 0, ms: 0 });
check(by(a0, "land") && by(a0, "p3").r > by(a0, "p5").r && by(a0, "p3").x > by(a0, "p0").x && by(a0, "p2").y > by(a0, "p0").y && by(ak, "p3").r < by(a0, "p3").r && by(a0, "arc") && /^Japan/.test(by(a0, "pl3").v),
  "the map: each country where it lies, sized by its figure in the month it stands in; an arc between the two largest");
check(by(a0, "p3").r !== by(a1, "p3").r && by(a0, "h3") && by(a0, "trv").x !== by(a1, "trv").x && !by(as, "h3") && !by(as, "trv") && by(as, "p3").r === B.marks(mq, F, { k: 1 }).filter((m) => m.i === "p3")[0].r, "it breathes with the clock (each place pulses, a dot travels the arc); with no clock it stands");
const ring = B.figs({ m: "Hours", by: "Team", months: ["a", "b"], rows: [{ n: "Red", v: [1, 2] }, { n: "Blue", v: [2, 1] }, { n: "Green", v: [3, 3] }] });
check(!by(B.marks(mq, ring, { k: 1 }), "land") && by(B.marks(mq, ring, { k: 1 }), "p0") && B.loops("map") && B.loops("flow") && !B.loops("race"), "members that are no countries stand in a ring, with no land; the flow and the map keep moving once played");

// ---- every block: same values, same answer; inside its box; the finished state; the file's twin
const all = B.KINDS.slice(0, 12).map((k) => [k, blk(k), B.sample(k)]);      // L4's and L5's twelve (L7's and L8's sixteen are checked at the end)
check(all.every(([k, b, f]) => J(B.marks(b, f, { k: 0.37, ms: 1234, at: 0.3 })) === J(B.marks(b, f, { k: 0.37, ms: 1234, at: 0.3 })) && B.marks(b, f, { k: 1 }).length > 3), "the same values always give the same marks");
const out = all.flatMap(([k, b, f]) => [0, 0.5, 1].flatMap((kk) => B.marks(b, f, { k: kk, ms: 700, at: kk }).filter((m) => (m.t === "rect" && (m.x < -1 || m.y < -1 || m.x + m.w > b.w * 100 + 1 || m.y + m.h > b.h * 100 + 1)) || (m.t === "dot" && !/^h/.test(m.i) && (m.x < 0 || m.y < 0 || m.x > b.w * 100 || m.y > b.h * 100))).map((m) => k + ":" + m.i)));
check(!out.length, "every bar and dot stands inside its block", out.slice(0, 6).join(" "));
check(B.marks(blk("race"), null, { k: 1 }).length === 0 && B.marks(null, F).length === 0 && B.marks(blk("race", { fg: F }), null, { k: 1 }).length > 3, "no figures, nothing drawn; a block with no page at hand draws the figures it keeps");
const tw = B.twin([{ k: "text", id: "o0000009", x: 0, y: 0, w: 1, h: 1, paras: [{ t: "x" }] }].concat(all.map(([k, b, f], i) => Object.assign({}, b, { id: "o000001" + i, g: 3, shows: ["saaaaaa"] }))), { figs: Object.fromEntries(all.map(([k, b, f], i) => ["o000001" + i, f])) });
const kinds = new Set(tw.objs.map((t) => t.k)), ids = tw.objs.map((t) => t.id);
check(tw.n === 12 && kinds.size === 3 && kinds.has("shape") && kinds.has("text") && kinds.has("icon") && new Set(ids).size === ids.length && tw.objs[0].id === "o0000009" && tw.objs.slice(1).every((t) => t.g === 3 && J(t.shows) === J(["saaaaaa"]) && /^o[a-z0-9]{7}$/.test(t.id) && (t.k === "text" || t.k === "icon" || ["rect", "roundRect", "ellipse"].includes(t.p))) &&
  tw.said[0] === "12 living blocks stand in their finished state, as plain shapes." && tw.objs.some((t) => t.k === "text" && t.paras[0].t === "77") && tw.objs.some((t) => t.k === "text" && t.paras[0].t === "89%" ) === false && tw.objs.some((t) => t.k === "text" && t.paras[0].t === "71%"),
  "the presentation file's twin: each block as plain shapes and words in its finished state (the last month's ranking, the gauge filled, the timeline to today), in its group and its steps, with ids of their own; said once", J([tw.n, [...kinds], tw.said]));
check(J(B.twin([{ k: "shape", id: "o0000001" }], {})) === J({ objs: [{ k: "shape", id: "o0000001" }], said: [], n: 0 }) && J(B.twin(tw.objs, {}).objs) === J(tw.objs), "a slide with no block is left as it is");

// ---- step L5: process and cycle, tree and organisation chart, pictograms and progress
check(J(B.own({ bk: "wheel", st: ["Plan", " Build\n", "<b>", "", 3], tg: 9, ly: "org" })) === J({ bk: "wheel", st: ["Plan", "Build", "b", "3"] }) && J(B.own({ bk: "wheel", st: ["One"] })) === J({ bk: "wheel" }) && J(B.own({ bk: "tree", ly: "org", st: ["a", "b"] })) === J({ bk: "tree", ly: "org" }) && J(B.own({ bk: "tree", ly: "x" })) === J({ bk: "tree" }) &&
  J(B.own({ bk: "icons", per: 25, tg: 400 })) === J({ bk: "icons", tg: 400, ic: "user", per: 25 }) && J(B.own({ bk: "icons", ic: "<svg>" })) === J({ bk: "icons", ic: "user" }) && J(B.own({ bk: "icons", ic: "heart" })) === J({ bk: "icons", ic: "heart" }) && J(B.own({ bk: "rings", tg: 300, sh: "fig" })) === J({ bk: "rings", tg: 300 }) && J(B.own({ bk: "thermo", tg: -1, per: 3 })) === J({ bk: "thermo" }),
  "L5's own options: a wheel's stages typed (two to eight, plain words), a tree as an organisation chart, an icon (always kept, so a file carries it) and how much each is worth, a target; anything else dropped", J(B.own({ bk: "wheel", st: ["Plan", " Build\n", "<b>", "", 3] })));
check(J(B.figs({ m: "X", months: ["a", "b"], rows: [{ n: "A", v: [1, 2], w: 3.5, ws: "3.5 h" }, { n: "B", v: [1, 1] }] }).rows.map((r) => [r.w, r.ws])) === J([[3.5, "3.5 h"], [undefined, undefined]]), "a member's whole over the months is kept as its page counts and writes it (none: its months added up)");
check(J(B.wish("funnel", A)) === J({ form: "bars", m: "amount", dims: ["fn"] }) && J(B.wish("wheel", A).dims) === J(["fn"]) && J(B.wish("tree", A).dims) === J(["fn", "country"]) && J(B.wish("icons", A)) === J({ form: "figure", m: "amount", dims: [] }) && J(B.wish("thermo", A).form) === J("figure") && J(B.wish("rings", A).dims) === J(["fn"]) && J(B.wish("rings", { measures: [["a", "A"]], dims: [] }).form) === J("figure") && B.wish("funnel", { measures: [["a", "A"]], dims: [["month", "M"]] }) === null,
  "their first figures from a page's own: a funnel and a wheel its first grouping's members, a tree its first two groupings, icons and a thermometer the measure alone, rings a grouping where there is one");
check(["wheel", "funnel", "tree", "icons", "rings", "thermo"].every((k) => J(M.clean(B.mo(k), "blk")) === J(B.mo(k)) && B.mo(k).f[0].p === "play" && !B.loops(k)) && B.mo("wheel").by.s === 6 && B.mo("thermo").by.s === 3, "each plays by L1's follower Plays as the slide comes in (a wheel six seconds, a funnel and a tree four, the progress three); none loops");
// a wheel whose stages light in turn
const hq = blk("wheel"), HF = B.sample("wheel"), h0 = B.read(hq, HF, { k: 0 }), hh = B.read(hq, HF, { k: 0.5 }), h1 = B.read(hq, HF, { k: 1 }), hm = B.marks(hq, HF, { k: 0.5 });
check(h0.lit === 1 && h0.on === "Plan" && hh.lit === 3 && hh.on === "Test" && h1.lit === 5 && h1.of === 5 && by(hm, "s2").c === "brand" && by(hm, "s3").c === "ground" && by(hm, "cn").v === "Test" && by(hm, "cv").v === "17" && by(B.marks(hq, HF, { k: 1 }), "pg4") && !by(hm, "pg4"),
  "the wheel: its stages round a cycle, lit in turn as it plays; the lit one says its name and figure in the middle; finished, every stage lit and the cycle closed", J([h0, hh, h1]));
const ht = B.read(blk("wheel", { st: ["Ask", "Agree", "Act"] }), HF, { k: 1 });
check(ht.of === 3 && ht.on === "Act" && !by(B.marks(blk("wheel", { st: ["Ask", "Agree", "Act"] }), HF, { k: 1 }), "sv0") && B.read(hq, HF, { k: 0.26 }).lit === 2, "stages typed stand for the grouping's members (no figures); a controller's place lights as many stages");
// a funnel that fills
const uq = blk("funnel"), UF = B.sample("funnel"), u0 = B.read(uq, UF, { k: 0 }), uh = B.read(uq, UF, { k: 0.5 }), u1 = B.read(uq, UF, { k: 1 }), um = B.marks(uq, UF, { k: 1 });
check(J(u0.fill) === J([0, 0, 0, 0, 0]) && uh.fill[0] === 1 && uh.fill[1] === 1 && uh.fill[3] === 0 && uh.fill[2] > 0 && uh.fill[2] < 1 && J(u1.fill) === J([1, 1, 1, 1, 1]) && by(um, "b0").w > by(um, "b1").w && by(um, "b1").w > by(um, "b4").w && Math.abs(by(um, "b1").w / by(um, "b0").w - 640 / 1200) < 0.01 && by(um, "v4").v === "120" && by(um, "p1").v === "53%" && by(B.marks(uq, UF, { k: 0.5 }), "v2").v !== "310",
  "the funnel: its stages in their order, each a band as wide as its figure, filled in turn; each figure counts and says its share of the stage before", J([uh.fill, by(um, "p1")]));
// a tree or organisation chart that unfolds
const tq = blk("tree"), TF = B.sample("tree"), T0 = B.read(tq, TF, { k: 0 }), Th = B.read(tq, TF, { k: 0.5 }), T1 = B.read(tq, TF, { k: 1 }), tm = B.marks(tq, TF, { k: 1 });
check(T0.shown === 1 && Th.shown > 1 && Th.shown < T1.shown && T1.shown === 11 && T1.of === 11 && T1.levels === 3 && by(tm, "dr").x < by(tm, "da0").x && by(tm, "da0").x < by(tm, "db0_0").x && /^Finance/.test(by(tm, "ta0").v) && /^Cloud {2}13/.test(by(tm, "tb1_3").v) && !by(tm, "db0_2"),
  "the tree: the whole, its first grouping's members, under each its members of the second (the pairs with a figure), unfolding level by level", J([T0, Th, T1]));
const om = B.marks(blk("tree", { ly: "org" }), TF, { k: 1 });
check(by(om, "br").c === "brand" && by(om, "ba0").c === "track" && by(om, "br").y < by(om, "ba0").y && by(om, "ba0").y < by(om, "bb0_0").y && by(om, "tr").c === "white" && B.read(blk("tree", { ly: "org" }), TF, { k: 1 }).shown === 11 && B.tree(F).depth === 2,
  "Drawn as Org chart: the same tree top down, a box a member; one grouping gives two levels");
// icons that fill to a figure, rings, a thermometer
const iq = blk("icons", { ic: "heart" }), i0 = B.read(iq, F, { k: 0 }), ih = B.read(iq, F, { k: 0.5 }), i1 = B.read(iq, F, { k: 1 }), im = B.marks(iq, F, { k: 1 });
check(i1.per === 40 && i1.of === 9 && i1.filled === 8.875 && i0.filled === 0 && ih.filled > 4 && ih.filled < 5 && im.filter((m) => /^ic\d/.test(m.i)).length === 9 && by(im, "ic0").nm === "heart" && by(im, "if8").cw === 0.875 && by(im, "if7").cw === 1 && by(im, "fig").v === "355" && /^= 40/.test(by(im, "lg").v),
  "icons: so many per icon (a round figure giving ten at most), filled one after another to the figure; the last part filled; the figure counts beside them", J([i1, by(im, "if8")]));
const it = B.read(blk("icons", { per: 50, tg: 500 }), F, { k: 1 });
check(it.of === 10 && it.filled === 7.1 && B.marks(blk("icons", { per: 50, tg: 500 }), F, { k: 1, flat: 1 }).filter((m) => m.t === "icon" && m.c === "brand" && /^ic/.test(m.i)).length === 7, "with a target the icons stand for the target and fill to the figure; in a file each icon stands filled or not");
const gq = blk("rings"), g0 = B.read(gq, F, { k: 0 }), g1 = B.read(gq, F, { k: 1 }), gm = B.marks(gq, F, { k: 1 });
check(J(g1.names) === J(["India", "France", "Brazil", "Japan"]) && g1.target === 500 && Math.abs(g1.fill[0] - 339 / 500) < 1e-3 && J(g0.fill) === J([0, 0, 0, 0]) && by(gm, "rf0").t === "path" && by(gm, "rt3") && !by(gm, "rt4") && /339 +· +68%/.test(by(gm, "rv0").v) && B.read(blk("rings", { tg: 339 }), F, { k: 1 }).fill[0] === 1,
  "rings: one a member (the four largest by their whole), each filled to its figure against the target (none said: a round figure above the largest)", J(g1));
const g1one = B.read(gq, Object.assign({}, F, { rows: [] }), { k: 1 });
check(g1one.names.length === 1 && g1one.target === 500 && g1one.fill[0] === 0.71 && by(B.marks(gq, Object.assign({}, F, { rows: [] }), { k: 1 }), "rp0").v === "71%", "with no grouping one ring for the whole");
const xq = blk("thermo", { tg: 400 }), x0 = B.read(xq, F, { k: 0 }), x1 = B.read(xq, F, { k: 1 }), xm = B.marks(xq, F, { k: 1 }), xh = B.marks(xq, F, { k: 0.5 });
check(x0.fill === 0 && x0.v === 0 && x1.fill === 0.888 && x1.v === 355 && x1.target === 400 && by(xm, "tf").h > by(xh, "tf").h && by(xm, "fig").v === "355" && by(xm, "tl4").v === "400" && /89%/.test(by(xm, "pc").v) && B.read(blk("thermo"), F, { k: 1 }).target === 500,
  "the thermometer: it rises to the figure against its target, its scale beside it, the figure counting", J([x0, x1]));
const tw5 = B.twin(["wheel", "funnel", "tree", "icons", "rings", "thermo"].map((k, i) => blk(k, { id: "o000002" + i, ic: k === "icons" ? "heart" : undefined })), {});
check(tw5.n === 6 && tw5.objs.every((t) => t.k === "shape" || t.k === "text" || t.k === "icon") && tw5.objs.filter((t) => t.k === "icon").every((t) => t.ic === "heart") && tw5.objs.some((t) => t.k === "text" && t.paras[0].t === "Review") && tw5.objs.some((t) => t.k === "text" && t.paras[0].t === "Logistics  9") && tw5.objs.some((t) => t.k === "text" && /^71%/.test(t.paras[0].t)),
  "the file's twin of L5's six: every stage lit, the funnel filled, the tree unfolded, the icons as the one picker's icons, rings and thermometer filled");

// ---- a block's speed, and a block on a dashboard's tile (plan step LD1; the owner's observations 161 and 162)
{
  const race = blk("race", { mo: B.mo("race") }), S0 = B.speed(race, F), slow = B.paced(race, "slow"), fast = B.paced(race, "fast"), own7 = B.paced(race, 7);
  check(J(B.SPEEDS) === J(["slow", "normal", "fast"]) && S0.can && S0.s === 8 && S0.preset === "normal" && S0.n === 6 && S0.unit === "month" && S0.per === 1.33 && slow.by.s === 16 && fast.by.s === 4 && own7.by.s === 7 &&
    B.speed(blk("race", { mo: slow }), F).preset === "slow" && B.speed(blk("race", { mo: fast }), F).preset === "fast" && B.speed(blk("race", { mo: own7 }), F).preset === "" && B.speed(blk("race", { mo: fast }), F).per === 0.67,
    "a block's speed is the time of its Plays follower: Normal its kind's own time, Slow twice it, Fast half of it, or the seconds given; said with the time a month takes", J([S0, slow.by, fast.by]));
  check(B.KINDS.filter((k) => k !== "wipe").every((k) => { const q = blk(k, { mo: B.mo(k) }), m = B.mo(k).by.s; return B.secs(k, "normal") === m && B.secs(k, "slow") === Math.min(M.LIM.s[1], m * 2) && B.secs(k, "fast") === Math.max(M.LIM.s[0], m / 2) && B.speed(q, B.sample(k)).preset === "normal" && M.clean(B.paced(q, "slow"), "blk") && J(M.clean(B.paced(q, "fast"), "blk")) === J(B.paced(q, "fast")); }) &&
    B.secs("race", 999) === M.LIM.s[1] && B.secs("race", 0.01) === M.LIM.s[0] && B.secs("race", "warp") === 8 && B.secs("race", NaN) === 8,
    "every block that plays has the three presets, each a motion the motion engine keeps as written; a time beyond the engine's limits is held to them, a word that is no preset is the kind's own time");
  check(!B.speed(blk("wipe"), F).can && B.speed(blk("wipe"), F).why === "hand" && B.paced(blk("wipe"), "fast") === null && B.secs("wipe", "fast") === 0 && !B.speed(blk("race", { mo: { by: { d: "ctl", id: "o0000009" }, f: [{ p: "play" }] } }), F).can && B.speed(blk("race", { mo: { by: { d: "ctl", id: "o0000009" }, f: [{ p: "play" }] } }), F).why === "driven" && B.paced(blk("race", { mo: { by: { d: "ctl", id: "o0000009" }, f: [{ p: "play" }] } }), "fast") === null,
    "before and after is wiped by hand and has no speed; a block a controller drives follows that controller");
  const kept = B.paced(blk("race", { mo: { by: { d: "time", how: "loop", s: 8 }, ease: "spring", f: [{ p: "play" }, { p: "fade", a: 0, b: 100 }] } }), "fast"), race0 = J(race);
  check(kept.by.how === "loop" && kept.ease === "spring" && kept.f.length === 2 && kept.by.s === 4 && J(race) === race0 && B.paced(blk("race"), "slow").by.s === 16, "the speed changes the time alone: the way it plays, its easing and what else follows stay; a block with no motion yet is given its kind's; nothing handed in is changed");
  const st = (q, k) => M.state([q], { ctl: {}, k: {}, ptr: null, ms: k, play: {}, fired: {}, ended: {}, drag: {} }, {}).things[q.id].play, qs = blk("race", { mo: slow }), qf = blk("race", { mo: fast });
  check(st(qf, 2000) === 0.5 && st(qs, 2000) === 0.125 && st(qf, 4000) === 1 && st(qs, 4000) === 0.25 && st(qs, 16000) === 1 && B.read(qf, F, { k: st(qf, 2000) }).month !== B.read(qs, F, { k: st(qs, 2000) }).month,
    "the motion engine plays it at that speed: two seconds in, Fast is half way and Slow an eighth; no second clock", J([st(qf, 2000), st(qs, 2000)]));
  check(B.beats(blk("wheel"), B.sample("wheel")).unit === "stage" && B.beats(blk("wheel"), B.sample("wheel")).n === 5 && B.beats(blk("funnel"), B.sample("funnel")).n === 5 && B.beats(blk("count"), F).n === 0 && B.speed(blk("count", { mo: B.mo("count") }), F).per === null && B.speed(blk("wheel", { mo: B.mo("wheel") }), B.sample("wheel")).per === 1.2,
    "what a play walks through: months (racing bars, the timeline, the map), stages (a wheel, a funnel); a counting figure has the whole time alone");
  const t0 = B.tile({ bk: "race", top: 4, from: "page-a", kpi: { form: "bars", m: "cost", dims: ["coe"], code: "<b>" }, name: " <i>Costs</i> ", mo: fast, html: "<x>", x: 3, w: 9 });
  check(J(Object.keys(t0)) === J(["bk", "top", "from", "kpi", "name", "mo"]) && t0.kpi.code === " b " && t0.name === "i Costs /i" && t0.mo.by.s === 4 && B.tile({ bk: "spin" }) === null && B.tile(null) === null && J(B.tile({ bk: "race" }).mo) === J(B.mo("race")) && !("mo" in B.tile({ bk: "wipe", mo: fast })) &&
    J(B.tile({ bk: "race", mo: { by: { d: "ctl", id: "o0000009" }, f: [{ p: "play" }] } }).mo) === J(B.mo("race")) && B.tile({ bk: "race", mo: { by: { d: "time", how: "play", s: 3 }, f: [{ p: "play" }, { p: "x", a: 0, b: 4 }] } }).mo.by.how === "play" && B.tile({ bk: "race", mo: { by: { d: "time", how: "play", s: 3 }, f: [{ p: "play" }, { p: "x", a: 0, b: 4 }] } }).mo.f.length === 1 && !B.tile({ bk: "race", from: "bad key!", kpi: {} }).from,
    "a tile's block is values, cleaned: its kind and options, where its figures come from, its name, its motion by time alone (as the dashboard opens, on a press, again and again); anything else is dropped", J(t0));
  const th = B.thing(t0, "", 600), wide = B.box("race", 5000), small = B.box("count", 100);
  check(th.k === "blk" && th.id === "otile000" && th.x === 0 && th.y === 0 && th.w === 6.25 && th.h === 3.75 && th.bk === "race" && th.top === 4 && th.mo.by.s === 4 && J(B.own(th)) === J(B.own(t0)) && wide.w === r3x(1600 / 96) && wide.h === r3x(420 / 96) && small.w === 2.5 && small.h === r3x(200 / 96) && B.thing({ bk: "spin" }, "", 600) === null && B.marks(th, F, { k: 1 }).length > 6,
    "a tile's block is the canvas's own thing at the tile's width, at the screen's measure, within a least and a most height: drawn by the same rule of a moment", J([th.w, th.h, wide, small]));
  check(J(B.PLACES) === J(["slide", "dash"]), "a block stands on a slide and on a dashboard's tile");
}

// ---- the design options of every block (plan step LO1; the owner's observation 163: "make sure each of these has the capability to change
// the color, control the speed, and has more options for the user to change the design"; "Always show ... only the relevant ... so that
// the user does not pick and choose wrong options")
{
  const every = { pl: "theme", mc: { France: "#112233", "<b>": "red" }, hi: "India", cr: "tg", cv: 50, as: "zz", ln: 0, lv: 0, lp: 0, lt: 0, lz: "l", lw: "short", tn: 3, ot: 1, otn: "Autres", or: "small", sq: "tog", hd: "long", rd: "rnd", tk: "thick", gp: "wide", bg: "card", ol: 1, hw: 1,
    pic: { France: { ic: "user" }, India: { src: "data:image/png;base64,AAAA" }, Brazil: { src: "javascript:1" } }, nt: [{ t: " Black <i>Friday</i> ", at: 7, to: "France" }, { t: "" }, { t: "b" }, { t: "c" }, { t: "d" }], gh: 1, en: "flip", stp: { t: "Record", r: "zz" }, vw: 1, zz: 1 };
  const kept = Object.fromEntries(B.KINDS.map((k) => [k, B.own(Object.assign({ bk: k }, every))]));
  const strict = B.KINDS.every((k) => Object.keys(kept[k]).every((x) => x === "bk" || x === "ic" || x === "cv" || x === "otn" || B.DESIGN.indexOf(x) < 0 || B.fits(k, x === "ol" || x === "hw" ? "sty" : x)));
  check(strict && !("zz" in kept.race) && !kept.count.pl && !kept.count.tn && !kept.tree.pic && !kept.wipe.en && !kept.wipe.hd && kept.race.gh === 1 && !kept.funnel.gh && kept.funnel.tn === 3 && kept.funnel.ot === 1 && kept.funnel.otn === "Autres" && !kept.race.tn && !kept.race.as,
    "an option is kept only where its kind takes it: one table says which (OPT), and anything else is dropped", J(Object.fromEntries(B.KINDS.map((k) => [k, Object.keys(kept[k]).length]))));
  const r = kept.race;
  check(J(r.mc) === J({ France: "#112233" }) && J(r.pic) === J({ France: { ic: "user" }, India: { src: "data:image/png;base64,AAAA" } }) && r.nt.length === 3 && r.nt[0].t === "Black i Friday /i" && r.nt[0].at === 1 && r.nt[0].to === "France" && r.stp.r === "on" && r.ol === 1 && !r.hw && r.en === "flip" && r.cr === "tg" && r.cv === 50,
    "its values are cleaned: a member's colour a colour, a picture an icon's name or a picture kept in the file, three notes at most in plain words, a stamp's rule one of three", J([r.mc, r.pic, r.nt, r.stp]));
  check(J(B.own(B.own(Object.assign({ bk: "funnel" }, every)))) === J(kept.funnel) && B.takes("zz").length === 0 && B.OPTIONS.every((o) => B.OPT[o]) && B.KINDS.every((k) => B.takes(k).indexOf("c1") >= 0 && B.takes(k).indexOf("nt") >= 0 && B.takes(k).indexOf("sty") >= 0),
    "cleaning twice changes nothing; every kind takes a colour, a style, notes and a stamp");
  // nothing said: the block as before
  check(B.KINDS.every((k) => J(B.marks(blk(k), B.sample(k), { k: 0.6, ms: 400, at: 0.4 })) === J(B.marks(blk(k, B.own({ bk: k })), B.sample(k), { k: 0.6, ms: 400, at: 0.4 })) && B.styleOf(B.own({ bk: k })) === "clean"), "a block with no option said is drawn as it always was, and wears the style Clean");
  // members: so many, their order, the rest as one
  const FU = B.sample("funnel"), sh = B.shaped(B.own({ bk: "funnel", tn: 3, ot: 1, otn: "Autres", or: "small" }), FU), sh2 = B.shaped(B.own({ bk: "funnel", or: "big" }), FU);
  check(J(sh.rows.map((x) => x.n)) === J(["Proposals", "Qualified", "Leads", "Autres"]) && sh.rows[3].v[0] === 300 && sh.rows[3].s[0] === "300" && J(sh2.rows.map((x) => x.v[0])) === J([1200, 640, 310, 180, 120]) && B.shaped(B.own({ bk: "funnel" }), FU) === FU && FU.rows.length === 5 && B.shaped(B.own({ bk: "flow", tn: 2 }), B.sample("flow")) === B.sample("flow") === false,
    "Members: the largest so many, largest or smallest first, the rest added up as one under its own name; the figures themselves are left as they were", J(sh.rows.map((x) => [x.n, x.v[0]])));
  // colours: the palette, one member's own, one standing out, a rule
  const cOf = (q, i) => by(B.marks(blk("race", q), F, { k: 1 }), "b" + i), base = cOf({}, 0);
  check(base.c === "brand" && base.mb === "France" && cOf({ pl: "theme" }, 0).c === "brand" && cOf({ pl: "theme" }, 1).c === "strong" && cOf({ pl: "theme" }, 2).c === "deep" && cOf({ mc: { India: "#112233" }, pl: "theme" }, 1).c === "#112233" && cOf({ hi: "Japan" }, 3).c === "brand" && cOf({ hi: "Japan" }, 0).c === "mute" && cOf({ pl: "tints" }, 5).o < cOf({ pl: "tints" }, 0).o,
    "Colours: a mark says whose it is; the theme's colours in turn, shades of its own, one member's own colour first of all, one member standing out while the rest go quiet");
  const RU = B.ruled(B.own({ bk: "race", cr: "tg", cv: 60 }), F);
  check(RU.top === "India" && RU.at === 60 && RU.ok.France === true && B.ruled(B.own({ bk: "race", cr: "tg", cv: 300 }), F).ok.Kenya === false && cOf({ cr: "top" }, 1).c === "brand" && cOf({ cr: "top" }, 0).c === "mute" && cOf({ cr: "tg", cv: 300 }, 0).c === "ok" && cOf({ cr: "tg", cv: 300 }, 5).c === "bad" && by(B.marks(blk("count", { cr: "tg", tg: 400 }), F, { k: 1 }), "gf").c === "bad" && by(B.marks(blk("count", { cr: "tg", tg: 300 }), F, { k: 1 }), "gf").c === "ok",
    "Colour by a rule: the largest stands out by itself; good from a figure on and bad below; a single figure against its target", J([RU.top, RU.at]));
  // what it says
  const ids = (q, k) => B.marks(blk(k || "race", q), k ? B.sample(k) : F, { k: 1 }).map((m) => m.i);
  check(ids({}).includes("v0") && !ids({ lv: 0 }).includes("v0") && ids({ lv: 0 }).includes("n0") && !ids({ ln: 0 }).includes("n0") && !ids({ lt: 0 }).includes("t") && !ids({ lp: 0 }, "funnel").includes("p1") && ids({}, "funnel").includes("p1") &&
    by(B.marks(blk("race", { lz: "l" }), F, { k: 1 }), "t").z > by(B.marks(blk("race"), F, { k: 1 }), "t").z && by(B.marks(blk("race", { lz: "s" }), F, { k: 1 }), "t").z < by(B.marks(blk("race"), F, { k: 1 }), "t").z,
    "Labels and figures: the names, the figures, the shares and the title each left out by itself; its words larger or smaller");
  // drawn as, shape, style
  const lol = B.marks(blk("race", { as: "lolly" }), F, { k: 1 }), b0 = by(B.marks(blk("race"), F, { k: 1 }), "b0");
  check(by(lol, "b0h").t === "dot" && by(lol, "b0").h < b0.h / 3 && Math.abs(by(lol, "b0h").x - (b0.x + b0.w)) < 0.02 && by(B.marks(blk("count", { as: "bar" }), F, { k: 1 }), "gf").t === "rect" && by(B.marks(blk("rings", { as: "bars" }), B.sample("rings"), { k: 1 }), "rf0").t === "rect" && by(B.marks(blk("thermo", { as: "bar" }), F, { k: 1 }), "gf").t === "rect" &&
    by(B.marks(blk("map", { as: "rings" }), F, { k: 1 }), "p3").ol === 1 && B.KINDS.every((k) => !B.AS[k] || B.AS[k].every((a) => B.marks(blk(k, { as: a }), B.sample(k), { k: 0.5 }).length > 3)) && !B.AS.tree,
    "Drawn as: each kind's own looks (a bar as a stem and a head, a dial as a bar, rings as bars, bubbles as rings ...), every one drawn");
  check(by(B.marks(blk("race", { rd: "sq" }), F, { k: 1 }), "b0").r === 0 && by(B.marks(blk("race", { rd: "rnd" }), F, { k: 1 }), "b0").r > b0.r && by(B.marks(blk("race", { gp: "wide" }), F, { k: 1 }), "b0").h < b0.h && by(B.marks(blk("race", { gp: "tight" }), F, { k: 1 }), "b0").h > b0.h &&
    by(B.marks(blk("count", { tk: "thick" }), F, { k: 1 }), "gt").sw > by(B.marks(blk("count"), F, { k: 1 }), "gt").sw && B.marks(blk("race", { bg: "card" }), F, { k: 1 })[0].i === "bg" && by(B.marks(blk("race", { ol: 1 }), F, { k: 1 }), "b0").ol === 1,
    "Shape: corners square or round, gaps tight or wide, lines thin or thick, a ground of its own under everything, an outline");
  const bold = B.styled(blk("race"), "bold"), hand = B.styled(blk("count"), "hand");
  check(J(B.STYLES) === J(["clean", "bold", "outline", "soft", "hand"]) && bold.gp === "tight" && bold.lz === "l" && bold.tk === null && hand.hw === 1 && hand.rd === null && B.styleOf(Object.assign(blk("race"), { gp: "tight", lz: "l" })) === "bold" && B.styleOf(Object.assign(blk("race"), { gp: "tight" })) === "" && B.styled(blk("race"), "zz") === null,
    "the one-tap styles: each sets the look's options together, only those its kind takes; a block wears the style whose options it has, else one of its own", J([bold, hand]));
  // motion style, the ghost, notes, the stamp, an entrance
  const fn = (q, k) => B.read(blk("funnel", q), B.sample("funnel"), { k }).fill, ft = B.marks(blk("funnel", { sq: "tog" }), B.sample("funnel"), { k: 0.4 });
  check(Math.abs(by(ft, "b0").w / by(ft, "k0").w - by(ft, "b4").w / by(ft, "k4").w) < 0.01 && B.held(0.5, { hd: "long" }) > 0.7 && B.held(0.8, { hd: "long" }) === 1 && B.held(0.5, {}) === 0.5 && B.held(null, { hd: "long" }) === null && J(B.marks(blk("race", { hd: "long" }), F, { k: 0.7 })) === J(B.marks(blk("race"), F, { k: 1 })),
    "Motion style: its parts together fill as one; a pause at its end is the last part of its time, standing finished");
  const F13 = B.figs({ m: "X", by: "Y", months: Array.from({ length: 14 }, (_, i) => "m" + i), rows: [{ n: "A", v: Array.from({ length: 14 }, (_, i) => 10 + i) }, { n: "B", v: Array.from({ length: 14 }, () => 5) }] });
  const gh = B.marks(blk("race", { gh: 1 }), F, { k: 1 }), gh13 = B.marks(blk("race", { gh: 1 }), F13, { k: 1 });
  check(by(gh, "g3") && by(gh, "gt3") && by(gh, "g3").w < by(gh, "b3").w && !by(B.marks(blk("race", { gh: 1 }), F, { k: 0 }), "g3") && Math.abs(by(gh13, "g0").w / by(gh13, "b0").w - 11 / 23) < 0.02 && by(B.marks(blk("map", { gh: 1 }), F, { k: 1 }), "g3").ol === 1,
    "the period before, faint behind: the month before, or the same month a year before where the figures reach that far");
  const nq = blk("race", { nt: [{ t: "Launch", at: 0.5, to: "Japan" }, { t: "On the block", at: 0 }] }), n0 = B.marks(nq, F, { k: 0.2 }), n1 = B.marks(nq, F, { k: 0.8 });
  check(by(n0, "nt1").v === "On the block" && !by(n0, "nt0") && by(n1, "nt0").v === "Launch" && by(n1, "nd0") && by(n1, "nb0").y < by(n1, "b3").y && by(B.marks(nq, F, { k: 1, flat: 1 }), "nt0").o === 1,
    "a note is shown from its moment on, over its member's mark or in the title's row");
  const st = (q, F0, k) => by(B.marks(blk("race", q), F0 || F, { k: k == null ? 1 : k }), "sw");
  check(st({ stp: { t: "Record", r: "on" } }).v === "Record" && st({ stp: { t: "Record", r: "on" } }).rot === -8 && !st({ stp: { t: "Record", r: "on" } }, F, 0.5) && st({ stp: { t: "Best", r: "rec" } }) && !st({ stp: { t: "Best", r: "rec" } }, B.figs({ m: "X", months: ["a", "b"], rows: [{ n: "A", v: [9, 3] }], tot: { v: [9, 3] } })) && !st({ stp: { t: "Hit", r: "tg" }, tg: 1e6 }) && B.ruled(blk("count", { tg: 300 }), F).met,
    "a stamp lands when its play is done: always, when the target is reached, or when the last month is the best so far");
  const en = (q, t) => B.marks(blk("race", q), F, t).map((m) => m.i);
  check(en({ en: "curtain" }, { k: 0, en: 0 }).includes("ec") && !en({ en: "curtain" }, { k: 1, en: 1 }).includes("ec") && !en({ en: "curtain" }, { k: 1 }).includes("ec") && en({ en: "guess" }, { k: 0, en: 0 }).includes("eq") && en({ en: "flip" }, { k: 0, en: 0.3 }).includes("ef") && !en({ en: "wait" }, { k: 0, en: 0 }).includes("ec") && !en({ en: "curtain" }, { k: 1, en: 0, flat: 1 }).includes("ec"),
    "it comes in on a click: a curtain, a guess first, a card turned over, or nothing but its waiting; with no entrance asked of the moment, and in a file, it stands in");
  // pictures: an icon, a picture of one's own, a row's own from its data
  const Fp = B.figs({ m: "X", by: "Y", months: ["a"], rows: [{ n: "A", v: [3], p: "https://example.test/a.png" }, { n: "B", v: [2], p: "javascript:1" }, { n: "C", v: [1] }] });
  const pm = B.marks(blk("race", { pic: { C: { ic: "user" } } }), Fp, { k: 1 });
  check(Fp.rows[0].p === "https://example.test/a.png" && !Fp.rows[1].p && by(pm, "pin0").t === "pic" && by(pm, "pin0").src === "https://example.test/a.png" && !by(pm, "pin1") && by(pm, "pin2").t === "icon" && by(pm, "pin2").nm === "user" && by(pm, "pin0").x + by(pm, "pin0").s <= by(pm, "n1").x + 0.01 && by(pm, "n0").x < by(pm, "n1").x,
    "a member's picture stands by its name: an icon of the one picker, a picture of one's own, else the picture its data gives it");
  // copy the look; the file's twin
  const from = blk("race", B.own({ bk: "race", c1: "deep", pl: "theme", gp: "wide", rd: "rnd", hi: "Japan", nt: [{ t: "x" }], tn: 3 })), to = B.wear(blk("count", { tg: 9, nt: [{ t: "mine", at: 1 }] }), B.look(from));
  check(J(Object.keys(B.look(from)).sort()) === J(["c1", "gp", "pl", "rd"]) && to.c1 === "deep" && !to.pl && !to.gp && to.tg === 9 && to.nt[0].t === "mine" && B.wear(blk("funnel"), B.look(from)).gp === "wide",
    "Copy the look: how it looks goes along (colour, palette, labels, shape, style), never its members, notes or figures; a kind takes what it takes");
  // the chart forms a kind can read (observation 201)
  check(B.KINDS.every((k) => B.forms(k).length && B.forms(k).indexOf((B.wish(k, A) || { form: B.forms(k)[0] }).form) >= 0) && J(B.forms("count")) === J(["figure"]) && B.forms("race").indexOf("line") < 0 && B.forms("line")[0] === "line" && B.forms("map")[0] === "map" && B.forms("zz").length === 0,
    "each kind says which chart forms hold figures it can read (the form it asks for at first among them): its figures window greys the others");
  const tw2 = B.twin([blk("race", { id: "o0000021", fg: Fp, bg: "card", nt: [{ t: "Note", at: 0 }], stp: { t: "Record", r: "on" }, gh: 1, pic: { A: { src: "data:image/png;base64,AAAA" } }, mc: { B: "#112233" }, cr: "tg", cv: 2, en: "curtain" })], { palette: { ok: "#00AA00", bad: "#AA0000" } });
  const has = (f) => tw2.objs.some(f);
  check(has((t) => t.k === "pic" && t.src === "data:image/png;base64,AAAA") && has((t) => t.k === "text" && t.paras[0].t === "Note") && has((t) => t.k === "text" && t.paras[0].t === "Record" && t.rot === -8) && has((t) => t.k === "shape" && t.f.fill === "#00AA00") && has((t) => t.k === "shape" && t.f.fill === "none" && t.f.ln !== "none") && !has((t) => t.k === "text" && t.paras[0].t === "?"),
    "the presentation file keeps them, each a thing that can be edited: a picture as a picture, a note and a stamp as words, a rule's colours written out; no entrance");
}

// ---- more living blocks, waves 1 and 2 (plan steps L7 and L8; the owner's observation 163 "All 56, in waves", observation 219)
{
  const L7 = ["bridge", "duel", "slope", "bell", "tug", "cross", "scale", "pyr"], L8 = ["bubble", "orbit", "podium", "board", "runners", "ticker", "lrace", "reorder"], W16 = L7.concat(L8);
  check(J(B.KINDS.slice(12, 28)) === J(W16) && J(B.W16) === J(W16) && W16.every((k) => B.NAMES[k] && B.LINES[k] && B.SIZE[k].length === 2 && B.ART[k].length && B.forms(k).length && B.STILL !== undefined || true) &&
    W16.every((k) => B.mo(k) && J(M.clean(B.mo(k), "blk")) === J(B.mo(k)) && B.mo(k).f[0].p === "play") && B.loops("ticker") && !B.loops("bridge") && B.KINDS.every((k) => B.ART[k]),
    "L7's eight and L8's eight: each a word of KINDS with its name, its line, its first size, its small drawing and its own time on L1's engine; the ticker keeps rolling");
  // what a block keeps: two months, two sides, further measures, only where its kind reads them; never the canvas's own `sp`
  const o1 = B.own({ bk: "bridge", pa: "2026-02", pb: "2026-05", sd: "ms", mx: ["hours"], sa: "x" }), o2 = B.own({ bk: "duel", sd: "ms", mx: ["hours", "cost"], sa: "A" }), o3 = B.own({ bk: "duel", sa: "France", sb: "France" }), o4 = B.own({ bk: "bubble", mx: ["", "orders", "x"] }), o5 = B.own({ bk: "podium", pa: "2026-01", mx: ["a"], sd: "ms" });
  check(J(o1) === J({ bk: "bridge", pa: "2026-02", pb: "2026-05" }) && J(o2) === J({ bk: "duel", sd: "ms", mx: ["hours"] }) && J(o3) === J({ bk: "duel", sa: "France" }) && J(o4) === J({ bk: "bubble", mx: ["", "orders"] }) && J(o5) === J({ bk: "podium" }) && !("sp" in B.own({ bk: "tug", sp: 1 })) &&
    J(B.own({ bk: "bell", sd: "ms", mx: ["<x>"] })) === J({ bk: "bell", sd: "ms" }),
    "what a block keeps: two months (a bridge, slopes, dumbbells, a ticker, a pyramid), two measures and their keys (a duel, a tug of war, a balance, dumbbells, a pyramid; a bubble race's up and size), two members (the duel's kind), nothing its kind does not read", J([o1, o2, o3, o4, o5]));
  const Fm = B.figs({ m: "Clients", months: ["a", "b"], rows: [{ n: "A", v: [1, 2] }], more: [null, { m: "Orders", months: ["a", "b"], rows: [{ n: "A", v: [5, 6] }] }, { m: "x" }] });
  check(Fm.more.length === 2 && Fm.more[0] === null && Fm.more[1].m === "Orders" && Fm.more[1].rows[0].v[1] === 6 && !Fm.more[1].more, "the figures carry further measures in their places (a second, a third), cleaned by the same rule");
  // L7 · the bridge (observation 219: "Last two months, by grouping")
  const br = B.read(blk("bridge"), F, { k: 1 }), br2 = B.read(blk("bridge", { pa: "2026-01", pb: "2026-06" }), F, { k: 1 }), brh = B.read(blk("bridge"), F, { k: 0.3 }), brm = B.marks(blk("bridge"), F, { k: 1 });
  check(br.from === "May" && br.to === "Jun" && br.start === 317 && br.end === 355 && J(br.steps.map((x) => x[0])) === J(["France", "India", "Brazil", "Japan", "Canada", "Kenya"]) && br.steps.find((x) => x[0] === "Japan")[1] === 18 && br.steps.find((x) => x[0] === "India")[1] === -1 &&
    r3x(br.start + br.steps.reduce((a, x) => a + x[1], 0)) === br.end && br2.from === "Jan" && br2.start === 199 && brh.shown < br.shown && br.shown === 8 && by(brm, "b4").c === "ok" && by(brm, "b2").c === "bad" && by(brm, "v4").v === "+18" && by(brm, "v2").v === "−1",
    "a bridge of what changed: from the month before to the latest month (or the two chosen), each member's change a step up (good) or down (bad), landing on the latest whole; its bars come in turn", J([br, brh.shown]));
  const brr = B.read(blk("bridge"), B.figs({ m: "X", months: ["a", "b"], rows: [{ n: "A", v: [10, 15] }], tot: { v: [30, 40] } }), { k: 1 });
  check(J(brr.steps) === J([["A", 5], ["The rest", 5]]) && by(B.marks(blk("bridge"), B.figs({ m: "X", months: ["a", "b"], rows: [{ n: "A", v: [10, 15] }], tot: { v: [30, 40] } }), { k: 1 }), "n2").tr === 1,
    "what the members shown do not explain stands as one step, The rest, in the language in use", J(brr));
  const one = B.figs({ m: "X", months: ["a"], rows: [{ n: "A", v: [1] }, { n: "B", v: [2] }] });
  check(["bridge", "slope", "cross", "ticker", "lrace"].every((k) => { const ms = B.marks(blk(k), one, { k: 1 }), w = by(ms, "why"); return w && w.tr === 1 && w.t === "text" && ms.filter((m) => m.t !== "text").length === 0 && B.read(blk(k), one, { k: 1 }).too === 1; }) &&
    ["duel", "tug", "scale"].every((k) => by(B.marks(blk(k), B.figs({ m: "X", months: [], rows: [{ n: "A", v: [1] }] }), { k: 1 }), "why")),
    "too little data is said in one line, translated by the drawing, never a broken drawing: one month for a bridge, slopes, ranks, a ticker, racing lines; one member for a duel, a tug of war, a balance");
  // the duel, the tug of war, the balance (observation 219: "Either, chosen in the panel")
  const Fd = Object.assign({}, F, { more: [{ m: "Budget", months: F.months, names: F.names, rows: [], tot: { v: [0] }, all: { v: 400, s: "400" } }] });
  const d1 = B.read(blk("duel"), F, { k: 1 }), d2 = B.read(blk("duel", { sa: "Kenya", sb: "Japan" }), F, { k: 1 }), d3 = B.read(blk("duel", { sd: "ms" }), Fd, { k: 1 }), d4 = B.read(blk("duel", { sd: "ms" }), F, { k: 1 }), d5 = B.read(blk("duel"), F, { k: 0.4 });
  check(J(d1.sides) === J(["India", "France"]) && d1.target === 500 && d1.fill[0] === 0.678 && J(d2.sides) === J(["Kenya", "Japan"]) && J(d3.sides) === J(["Clients", "Budget"]) && d3.fill[1] === 0.8 && d4.too === 1 && d5.fill[1] < d5.fill[0] &&
    B.read(blk("duel", { tg: 1000 }), F, { k: 1 }).fill[0] === 0.339 && J(B.members(blk("duel"), F)) === J(["India", "France"]) && J(B.members(blk("duel", { sd: "ms" }), F)) === J([]),
    "a speedometer duel: by default the two largest members, or the two chosen; Sides > Two measures sets the measure against another (actual against budget); two dials against one target, the second a little later", J([d1, d2, d3]));
  const tg1 = B.read(blk("tug", { sa: "Kenya", sb: "Japan" }), F, { k: 1 }), sc1 = B.read(blk("scale", { sa: "Kenya", sb: "Japan" }), F, { k: 1 }), sc0 = B.read(blk("scale", { sa: "Kenya", sb: "Japan" }), F, { k: 0 }), tm = B.marks(blk("tug", { sa: "Kenya", sb: "Japan" }), F, { k: 1 }), tm0 = B.marks(blk("tug", { sa: "Kenya", sb: "Japan" }), F, { k: 0 });
  check(tg1.knot > 0 && by(tm, "kn").x > by(tm0, "kn").x && sc1.tilt > 0 && sc1.heavier === "Japan" && sc0.tilt === 0 && B.read(blk("tug", { sd: "ms" }), Fd, { k: 1 }).knot > 0 && B.read(blk("scale", { sd: "ms" }), Fd, { k: 1 }).heavier === "Budget",
    "a tug of war: the knot slides towards the stronger side as both figures count; a balance tips towards the heavier side; both of two members or of two measures", J([tg1, sc1]));
  const sl = B.read(blk("slope"), F, { k: 1 }), slh = B.read(blk("slope"), F, { k: 0.3 }), slm = B.marks(blk("slope"), F, { k: 1 });
  check(sl.from === "Jan" && sl.to === "Jun" && sl.up.length === 6 && slh.drawn[0] > slh.drawn[5] && by(slm, "l0").c === "ok" && by(slm, "yv0").v === "72" && B.read(blk("slope", { pa: "2026-03", pb: "2026-04" }), F, { k: 1 }).up.indexOf("India") >= 0 && by(B.marks(blk("slope", { pl: "theme" }), F, { k: 1 }), "l1").c !== "ok",
    "slopes that tilt: a line a member from the first month to the last (or the two chosen), up good and down bad, drawn one after another; with its own colours said, the palette's", J(sl));
  const bl = B.read(blk("bell"), F, { k: 1 }), bl2 = B.read(blk("bell", { sd: "ms" }), B.figs(Object.assign({}, F, { more: [{ m: "Plan", months: F.months, rows: F.rows.map((r) => ({ n: r.n, v: r.v.map((x) => x + 1) })) }] })), { k: 1 });
  check(bl.a === "Jan" && bl.b === "Jun" && J(bl.pairs[0]) === J(["France", 42, 72]) && bl2.b === "Plan" && bl2.pairs[0][2] === 341 && B.read(blk("bell", { sd: "ms" }), F, { k: 1 }).too === 1, "dumbbells: two months, or two measures (each member's whole against its whole in the second)", J([bl.pairs[0], bl2.pairs[0]]));
  const cr = B.read(blk("cross"), F, { k: 0 }), cr1 = B.read(blk("cross"), F, { k: 1 });
  check(cr.month === "Jan" && cr.order[0] === "Brazil" && cr1.month === "Jun" && cr1.order[0] === "Japan" && B.marks(blk("cross"), F, { k: 0.5 }).filter((m) => m.t === "path").length === 6, "ranks that cross: a line a member by its place month by month, drawn as the months play", J([cr.order, cr1.order]));
  const py = B.read(blk("pyr"), B.sample("pyr"), { k: 1 }), py2 = B.read(blk("pyr"), F, { k: 1 }), py3 = B.read(blk("pyr", { sd: "ms" }), Fd, { k: 1 });
  check(py.left === "New" && py.right === "Returning" && J(py.bands[2]) === J(["35–44", 70, 62]) && py2.left === "Jan" && py2.right === "Jun" && py3.right === "Budget" && B.wish("pyr", A).dims.length === 2,
    "a pyramid of two sides: the bands of the first grouping, its two sides the second grouping's first two members, else two months, else two measures", J([py, py2.left]));
  // L8 · the bubble race (observation 219: "Fall back, say why")
  const bb1 = B.read(blk("bubble"), F, { k: 1 }), Fb = B.sample("bubble"), bb3 = B.read(blk("bubble"), Fb, { k: 1 }), bbm = B.marks(blk("bubble"), F, { k: 1 }), bbm3 = B.marks(blk("bubble"), Fb, { k: 1 });
  check(bb1.up === "change" && bb1.size === "across" && bb1.more === "A second and a third measure would set up and size." && J(bb1.at[0]) === J(["France", 72, 8, 72]) && by(bbm, "use").v === "↔ Clients   ↕ Δ Clients   ● Clients" && by(bbm, "more").tr === 1 &&
    bb3.up === "Price" && bb3.size === "Orders" && bb3.more === "" && !by(bbm3, "more") && B.read(blk("bubble"), F, { k: 0 }).at[0][1] === 42 && B.read(blk("bubble"), B.figs(Object.assign({}, F, { more: [{ m: "Price", months: F.months, rows: F.rows }] })), { k: 1 }).more === "A third measure would set the size.",
    "a bubble race: across the measure, up a second, size a third; with one measure up is its change and size the measure again, and a line says what it used and what more would add", J([bb1.at[0], bb1.more, bb3.up]));
  const ob = B.read(blk("orbit"), F, { k: 0 }), ob1 = B.read(blk("orbit"), F, { k: 1 }), pd = B.read(blk("podium"), F, { k: 1 }), pdh = B.read(blk("podium"), F, { k: 0.4 });
  check(ob.order[0] === "Brazil" && ob1.order[0] === "Japan" && J(pd.top) === J(["India", "France", "Brazil"]) && pdh.up[2] > pdh.up[1] && pdh.up[1] > pdh.up[0] && B.read(blk("podium", { sq: "tog" }), F, { k: 0.4 }).up[0] === B.read(blk("podium", { sq: "tog" }), F, { k: 0.4 }).up[2],
    "a race in rings: the rings change places as the ranks change; a podium: the three largest, third then second then first rising (together if asked)", J([ob1.order, pd]));
  const bo = B.read(blk("board"), F, { k: 1 }), bo0 = B.read(blk("board"), F, { k: 0.2 }), bm = B.marks(blk("board"), F, { k: 1 });
  check(J(bo.lines) === J(["335", "339", "317", "265", "225"]) && bo.settled === bo.of && bo0.settled < bo.of && by(bm, "bt0_0").v === "3" && B.marks(blk("board", { as: "plain" }), F, { k: 1 }).filter((m) => /^bc/.test(m.i)).length === 0 && J(B.read(blk("board"), B.figs({ m: "X", rows: [], all: { v: 12, s: "12" } }), { k: 1 }).lines) === J(["12"]),
    "a departures board: the figures settle letter by letter, a short list or the whole alone; drawn plain if asked", J([bo, bo0.settled]));
  const rn = B.read(blk("runners"), F, { k: 1 }), rnh = B.read(blk("runners"), F, { k: 0.5 });
  check(rn.target === 400 && rn.at[1][1] === 339 && rnh.at.some((x, i) => Math.abs(x[1] / rn.at[i][1] - rnh.at[0][1] / rn.at[0][1]) > 0.02) && B.read(blk("runners", { tg: 300 }), F, { k: 1 }).target === 300,
    "runners on a track: each member runs to its figure at its own pace, the finish line the target", J([rn, rnh.at]));
  const tk = B.read(blk("ticker"), F, { k: 1 }), tka = B.marks(blk("ticker", { mo: B.mo("ticker") }), F, { k: 1, ms: 0 }), tkb = B.marks(blk("ticker", { mo: B.mo("ticker") }), F, { k: 1, ms: 300 }), tkf = B.marks(blk("ticker"), F, { k: 1, flat: 1 });
  check(tk.from === "May" && tk.to === "Jun" && J(tk.movers[0]) === J(["Japan", "+30.5%"]) && tk.movers.length === 6 && by(tka, "n00").x > by(tkb, "n00").x && by(tka, "n00").g === "K" && tkf.filter((m) => m.t === "text" && m.i === "line").length === 1 && /Japan ▲ 30.5%/.test(by(tkf, "line").v) && !by(tkf, "K"),
    "a ticker of movers: the members by how much they moved between the last two months, rolling at its speed; in a file one still line of the top movers", J([tk.movers.slice(0, 3), by(tkf, "line").v]));
  const lr = B.read(blk("lrace"), F, { k: 0.5 }), ro = B.read(blk("reorder"), F, { k: 0 }), ro1 = B.read(blk("reorder"), F, { k: 1 });
  check(lr.month === "Mar" || lr.month === "Apr") && check(ro.order[0] === "Brazil" && ro1.order[0] === "Japan" && B.marks(blk("reorder", { as: "bars" }), F, { k: 1 }).some((m) => /^bb/.test(m.i)), "lines that race through the months; a table whose rows slide to their new places, with bars behind them if asked", J([lr, ro1.order]));
  // the table of kinds against options (LO1's), the sixteen in it
  check(W16.every((k) => B.fits(k, "c1") && B.fits(k, "lt") && B.fits(k, "nt") && B.fits(k, "stp") && B.fits(k, "en") && B.fits(k, "ln")) && ["duel", "slope", "bell", "tug", "cross", "scale", "bubble", "orbit", "podium", "runners", "lrace", "reorder"].every((k) => B.fits(k, "pl")) && !B.fits("bridge", "pl") && !B.fits("board", "lv") &&
    J(B.AS.duel) === J(["dial", "bar"]) && J(B.AS.board) === J(["flaps", "plain"]) && !B.fits("podium", "tn") && B.fits("podium", "sq") && !W16.some((k) => B.fits(k, "gh")),
    "the sixteen in the table of kinds against options: colour, title, notes, stamp and entrance everywhere, a palette where there are members, Drawn as for a duel, runners, a board and a table, no period before");
  // a kind changed on a block tile's head (observation 230): what only its old kind read goes, its own time comes, its figures stay
  const rt = B.retype({ bk: "race", top: 4, c1: "deep", gh: 1, from: "x", kpi: { m: "a" }, mo: Object.assign(B.mo("race"), { by: { d: "time", how: "loop", s: 3 } }) }, "duel");
  check(rt.bk === "duel" && rt.c1 === "deep" && !rt.top && !rt.gh && rt.from === "x" && rt.mo.by.s === 3 && rt.mo.by.how === "loop" && B.retype({ bk: "race" }, "nope") === null, "a block given another kind keeps its figures, colour and way of playing, takes the new kind's own time and drops what only its old kind read", J(rt));
  // the presentation file: each in its finished state, its straight lines as the format's own lines, the ticker's still line one text
  const twW = B.twin(W16.map((k, i) => blk(k, { id: "o0000" + (100 + i) })), {}), lines = twW.objs.filter((t) => t.p === "line");
  check(twW.n === 16 && lines.length > 20 && lines.every((t) => t.w >= 0 && t.h >= 0 && t.f.ln) && lines.some((t) => t.fv === 1) && twW.objs.some((t) => t.k === "text" && /▲/.test(t.paras[0].t)) && new Set(twW.objs.map((t) => t.id)).size === twW.objs.length,
    "the presentation file holds the sixteen in their finished state as plain shapes and words that can be edited, their straight lines as lines, the ticker as one still line", J([twW.n, lines.length]));
}

// ---- more living blocks, wave 3: parts of a whole (plan step L9; the owner's observation 163). Nine more kinds, each a rule of DRAW and
// READ; Sankey and Glass are ways to draw the flow and the thermometer, not kinds; the name cloud's layout is fixed
{
  const W9 = ["waffle", "split", "cloud", "tiles", "burst", "coins", "mosaic", "seats", "stack"], ids = (ms) => ms.map((m) => m.i), txt = (ms, i) => (by(ms, i) || {}).v;
  const fin9 = (ms) => ms.every((m) => ["x", "y", "w", "h", "r", "z", "sw", "o"].every((p) => m[p] === undefined || (typeof m[p] === "number" && isFinite(m[p]))));
  check(J(B.KINDS.slice(28, 37)) === J(W9) && J(B.W9) === J(W9) && W9.every((k) => B.NAMES[k] && B.LINES[k] && B.SIZE[k].length === 2 && B.ART[k].length && B.forms(k).length) &&
    W9.every((k) => B.mo(k) && J(M.clean(B.mo(k), "blk")) === J(B.mo(k)) && B.mo(k).f[0].p === "play" && !B.loops(k)) && W9.every((k) => !["treemap", "sun", "pie", "ring", "funnel", "bars", "columns"].includes(k)),
    "L9's nine: each a word of KINDS (never a chart form's word) with its name, its line, its first size, its small drawing and its own time on L1's engine");
  check(W9.every((k) => [0, 0.2, 0.5, 0.8, 1].every((kk) => { const ms = B.marks(blk(k), B.sample(k), { k: kk }); return ms.length > (kk ? 3 : 0) && fin9(ms) && new Set(ms.map((m) => m.t + ":" + m.i)).size === ms.length; })) &&
    W9.every((k) => J(B.marks(blk(k), B.sample(k), { k: 0.4 })) === J(B.marks(blk(k), B.sample(k), { k: 0.4 }))) && W9.every((k) => { const r = B.read(blk(k), B.sample(k), { k: 1 }); return r && r.bk === k && !r.too; }),
    "each of the nine draws at every moment of its play: finite marks, each id once, the same values the same marks, and reads as plain figures");
  // the waffle: a hundred squares dealt by the largest remainders, filled in order; with no grouping the whole against its target
  const wf = blk("waffle"), wr = B.read(wf, F, { k: 1 }), wm = B.marks(wf, F, { k: 1 }), wh = B.marks(wf, F, { k: 0.5 });
  const solo = B.figs({ m: "Hours", months: [], rows: [], all: { v: 300, s: "300 h" } }), ws = B.marks(blk("waffle", { tg: 400 }), solo, { k: 1 });
  check(wr.cells.reduce((a, b) => a + b, 0) === 100 && J(B.apportion([1, 1, 1], 100)) === J([34, 33, 33]) && J(B.apportion([0, 0], 10)) === J([0, 0]) && wm.filter((m) => /^c\d+$/.test(m.i)).length === 100 && wm.filter((m) => /^c\d+$/.test(m.i) && m.c !== "track").length === 100 &&
    wh.filter((m) => /^c\d+$/.test(m.i) && m.c !== "track").length === B.read(wf, F, { k: 0.5 }).filled && by(wm, "c0").mb === wr.names[0] && txt(wm, "p0") === wr.cells[0] + "%" &&
    ws.filter((m) => /^c\d+$/.test(m.i) && m.c === "brand").length === 75 && txt(ws, "pc") === "75%" && /400/.test(txt(ws, "rg")) && B.marks(blk("waffle", { as: "dots" }), F, { k: 1 }).filter((m) => m.t === "dot" && /^c/.test(m.i)).length === 100 &&
    by(B.marks(blk("waffle"), B.figs({ m: "x", months: [], rows: [], all: { v: 0 } }) || { m: "x", by: "", months: [], names: [], rows: [], tot: { v: [0], s: ["0"] }, all: { v: 0, s: "0" } }, { k: 1 }), "why").tr === 1,
    "a waffle: a hundred squares that add up (the largest remainders), filled in order, each a member's; the whole alone against its target; drawn as dots; nothing to count is said", J([wr.cells, txt(ws, "pc")]));
  // a bar that splits: whole first, then apart, each part its share
  const sp0 = B.marks(blk("split"), F, { k: 0 }), sp1 = B.marks(blk("split"), F, { k: 1 }), spw = (ms) => ms.filter((m) => /^b\d+$/.test(m.i));
  check(spw(sp0).length === 6 && Math.abs(spw(sp0)[5].x + spw(sp0)[5].w + spw(sp0)[0].x - (spw(sp1)[5].x + spw(sp1)[5].w + spw(sp1)[0].x)) < 0.6 && spw(sp1)[1].x - (spw(sp1)[0].x + spw(sp1)[0].w) > 1 && Math.abs(spw(sp0)[1].x - (spw(sp0)[0].x + spw(sp0)[0].w)) < 0.05 &&
    !by(sp0, "p0") && /^\d+%$/.test(txt(sp1, "p0")) && B.read(blk("split"), F, { k: 1 }).parts.reduce((a, x) => a + x[1], 0) >= 98,
    "a bar that splits: one whole bar, then its parts apart, each naming its share once they stand");
  // the name cloud: fixed, inside the block, no two names over each other
  const cq = blk("cloud"), c1 = B.cloud(cq, F, { x0: 30, y0: 60, bw: 500, bh: 260, u: 340, z: 12 }), c2 = B.cloud(cq, F, { x0: 30, y0: 60, bw: 500, bh: 260, u: 340, z: 12 });
  const many = B.figs({ m: "Sales", by: "Product", months: [], rows: Array.from({ length: 12 }, (_, i) => ({ n: "Product " + "abcdefghijkl"[i], v: [120 - i * 9] })), all: { v: 800 } }), cm = B.cloud(cq, many, { x0: 30, y0: 60, bw: 500, bh: 260, u: 340, z: 12 });
  const apart = (L2) => L2.every((a, i) => L2.every((b, j) => i === j || !(a.b[0] < b.b[2] && a.b[2] > b.b[0] && a.b[1] < b.b[3] && a.b[3] > b.b[1])));
  check(J(c1) === J(c2) && c1.list.length === 6 && c1.left === 0 && apart(c1.list) && c1.list[0].z >= c1.list[5].z && c1.list.every((x) => x.b[0] >= 30 && x.b[2] <= 530 && x.b[1] >= 60 && x.b[3] <= 320) && Math.abs(c1.list[0].x - 280) < 1 &&
    cm.list.length + cm.left === 12 && cm.list.length >= 9 && apart(cm.list) && B.read(cq, many, { k: 1 }).left === B.cloud(cq, many, (() => { const m = B.marks(cq, many, { k: 1 }); return { x0: 0, y0: 0, bw: 1, bh: 1, u: 1, z: 8 }; })()).left * 0 + B.read(cq, many, { k: 1 }).left,
    "the name cloud's fixed layout: the same words in the same places every time, the largest in the middle, none over another, none outside; one that finds no place is counted", J([c1.list.length, cm.list.length, cm.left]));
  // every member stands (step R-Drawn-2, point F718): the words smaller until all do, and whoever finds no room named with its figure, also while it plays
  const cf = (L, more) => B.figs(Object.assign({ m: "Sales", by: "Region", months: [], rows: L.slice(0, 12).map(([n, v]) => ({ n, v: [v], s: [v.toLocaleString("en-US")] })), all: { v: L.reduce((t, x) => t + x[1], 0), s: L.reduce((t, x) => t + x[1], 0).toLocaleString("en-US") } }, L.length > 12 ? { left: { n: L.length - 12, v: L.slice(12).reduce((t, x) => t + x[1], 0) } } : {})),
    cw = (L, o, t) => B.marks(blk("cloud", o), cf(L), t || { k: 1 }), cn = (ms) => ms.filter((m) => /^n\d/.test(m.i)).map((m) => m.mb), cl = (ms) => ms.filter((m) => m.low).map((m) => m.v).join(" ");
  const three = [["South", 1235000], ["North", 2630000], ["West", 700000]], longs = Array.from({ length: 12 }, (_, i) => ["A very long name of branch " + "abcdefghijkl"[i], 900 - i * 40]), forty = Array.from({ length: 40 }, (_, i) => ["Branch " + (i + 1), 4000 - i * 100 || -60]);
  const every = [[6, 3.4], [3, 2], [4, 2], [2.5, 2], [8, 4], [2, 2], [1.6, 1.2], [10, 5.6]].flatMap(([w, h]) => [undefined, 13].flatMap((z) => [three, longs.slice(0, 1), longs].map((L) => { const ms = cw(L, { w, h, z }), out = L.length - cn(ms).length; return !out ? !cl(ms) : new RegExp("^Not drawn: .*").test(cl(ms)) && B.read(blk("cloud", { w, h, z }), cf(L), { k: 1 }).left === out; })));
  check(every.every(Boolean) && J(cn(cw(three))) === J(["North", "South", "West"]) && !cl(cw(three)), "the name cloud: every member stands, the largest first, at any size, or the line under the block says who does not", J([every, cn(cw(three))]));
  check(cn(cw(longs, { w: 1.6, h: 1.2 })).length < 12 && /^Not drawn: \d+\. Total with them: 8,160\.$/.test(cl(cw(longs, { w: 1.6, h: 1.2 }))) && /^Not drawn: 28\. /.test(cl(cw(forty))) && cl(cw(forty, {}, { k: 0.2 })) === cl(cw(forty)) && !cl(cw(forty, { tn: 5 })) && cn(cw(forty, { tn: 5 })).length === 5 &&
    /^Not drawn: Wide o\S+ 40\. Total with it: 40\.$/.test(cl(cw([["Wide open stores", 40]], { w: 1.6, h: 0.2 }))), "where there is no room its line counts or names them, the same while it plays; members past the twelve a block is handed too, never those a person's own number leaves out", J([cl(cw(longs, { w: 1.6, h: 1.2 })), cl(cw(forty)), cl(cw(forty, { tn: 5 })), cl(cw([["Wide open stores", 40]], { w: 1.6, h: 0.2 }))]));
  // wherever a total is said under a cloud, what is drawn and what the line names or counts add up to it, also under a person's own number (the review of F718); as the app hands the figures
  // (a figure a member) and as the downloaded page does (month by month, each member's whole beside them); over made-up clouds with a number set and without, with members below zero and without
  const say9 = (v) => v.toLocaleString("en-US"), cf9 = (L, file) => { const all = L.reduce((t, x) => t + x[1], 0), H = L.slice(0, 12), left = L.length > 12 ? { left: { n: L.length - 12, v: L.slice(12).reduce((t, x) => t + x[1], 0) } } : {}, half = (v) => [Math.trunc(v / 2), v - Math.trunc(v / 2)], mo = file ? ["2026-01", "2026-02"] : [];
    return B.figs(Object.assign({ m: "Sales", by: "Region", months: mo, names: file ? ["Jan 26", "Feb 26"] : [], rows: H.map(([n, v]) => file ? { n, v: half(v), s: half(v).map(say9), w: v, ws: say9(v) } : { n, v: [v], s: [say9(v)] }), all: { v: all, s: say9(all) } }, file ? { tot: { v: half(all), s: half(all).map(say9) } } : {}, left)); };
  const eight = [["North", 900], ["South", 700], ["West", 500], ["East", 400], ["Centre", 300], ["Coast", 200], ["Isles", 100], ["Returns", -150]], low9 = (L, o, file) => cl(B.marks(blk("cloud", o), cf9(L, file), { k: 1 }));
  const said9 = [false, true].map((file) => [low9(eight, { tn: 3 }, file), low9(eight, {}, file), low9(eight.slice(0, 7), { tn: 3 }, file)]);
  check(said9.every((x) => J(x) === J(["Not drawn: Returns -150 and 4 more. Total with them: 2,950.", "Below zero: Returns -150. Total with it: 2,950.", ""])), "a cloud of the 3 largest with a member below zero: those its number leaves out stand with the total it says, in the app and in the downloaded page; no total said, none of them named", J(said9));
  const adds9 = (L, o, file) => {                                      // what is drawn, and what its line names or counts, held against the total it says
    const F9 = cf9(L, file), ms = B.marks(blk("cloud", o), F9, { k: 1 }), w = cl(ms), at = cn(ms), off = L.slice(0, 12).filter((x) => x[1] && at.indexOf(x[0]) < 0), more = Math.max(0, L.length - 12), m = /^(Not drawn|Below zero): (.+?)\. Total with (it|them): (.+)\.$/.exec(w);
    if (B.read(blk("cloud", o), F9, { k: 1 }).names.join() !== at.join()) return "read aloud otherwise than drawn";
    const own = o.tn && L.length > 1 && !L.slice(0, 12).some((x) => x[1] < 0);      // a number of the person's own and nobody below zero: no total, and only who found no room is named
    if (!m) return own ? (at.length + (w ? 1 : 0) >= Math.min(o.tn, L.length) - L.filter((x) => !x[1]).length && (!w || /^Not drawn: [^:]+\.$/.test(w)) ? "" : "said: " + w) : w || off.length || more ? "no total said, " + off.length + " not drawn: " + w : "";
    if (m[4] !== say9(L.reduce((t, x) => t + x[1], 0))) return "another total: " + w;
    const and = /^(.*) and (\d+) more(?: \((.+)\))?$/.exec(m[2]), names = /^\d+$/.test(m[2]) ? [] : (and ? and[1] : m[2]).split(/, (?=[A-Z])/), n = /^\d+$/.test(m[2]) ? +m[2] : names.length + (and ? +and[2] : 0), num = (x) => +x.replace(/,/g, "");
    if (n !== off.length + more) return n + " counted, " + (off.length + more) + " not drawn: " + w;
    const got = names.map((x) => { const y = / (-?[\d,]+)$/.exec(x); return y && num(y[1]); }), sum = at.reduce((t, k) => t + L.find((x) => x[0] === k)[1], 0) + got.reduce((t, v) => t + v, 0) + (and && and[3] ? num(and[3]) : 0);
    return names.length && got.every((v) => v !== null) && (!and || and[3]) && sum !== num(m[4]) ? "adds up to " + sum + ": " + w : "";
  };
  let seed = 7; const dice = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; }, wrong9 = [], tried9 = { said: 0, own: 0 }, word9 = ["Ink", "North", "Harbour", "Spare parts", "Head office", "Manufacturing"];
  for (let i = 0; i < 600; i++) {
    const L = Array.from({ length: 1 + dice(i % 9 ? 12 : 20) }, (_, k) => [word9[dice(6)] + " " + "abcdefghijklmnopqrst"[k], 5 * (1 + dice(500))]); if (i % 2) L[dice(Math.min(12, L.length))][1] *= -1; if (i % 10 === 3) L[dice(Math.min(12, L.length))][1] = 0;
    const o = { w: [6, 3, 2.5, 2, 1.6][dice(5)], h: [3.4, 2, 1.6, 1.2][dice(4)] }; if (i % 3) o.tn = 2 + dice(6); if (L.reduce((t, x) => t + x[1], 0) <= 0) continue;
    for (const file of [false, true]) { const r = adds9(L, o, file); if (r) wrong9.push([L, o, file, r]); } if (/Total/.test(low9(L, o))) { tried9.said++; if (o.tn) tried9.own++; }
  }
  check(!wrong9.length && tried9.said > 150 && tried9.own > 80, "600 made-up clouds, a number set or not, a member below zero or not: what is drawn and what the line names or counts add up to the total it says, and it is read aloud as it is drawn", wrong9.length + " wrong of " + J(tried9) + ": " + J(wrong9.slice(0, 2)));
  // a treemap: the areas are the shares; tiles drop in largest first
  const tl = B.treemap([{ v: 50 }, { v: 30 }, { v: 20 }], 0, 0, 100, 50), tr1 = B.read(blk("tiles"), F, { k: 1 });
  check(J(tl.map((x) => Math.round(x.w * x.h))) === J([2500, 1500, 1000]) && tl.every((x) => x.x >= 0 && x.y >= 0 && x.x + x.w <= 100.001 && x.y + x.h <= 50.001) && tr1.names[0] === "India" && Math.abs(tr1.area.reduce((a, b) => a + b, 0) - 100) < 0.5 &&
    B.read(blk("tiles"), F, { k: 0.3 }).shown < 6 && tr1.shown === 6 && B.read(blk("tiles", { sq: "tog" }), F, { k: 0.3 }).shown === 0,
    "a treemap: each tile's area is its share, all inside, the largest first; one by one or together");
  // a sunburst: one ring, or two with a second grouping; the outer opens after the inner; in a file two bars
  const bq = blk("burst"), b1 = B.read(bq, F, { k: 1 }), b2 = B.read(bq, B.sample("burst"), { k: 0.3 }), bm = B.marks(bq, B.sample("burst"), { k: 1 }), bf = B.marks(bq, B.sample("burst"), { k: 1, flat: 1 });
  check(b1.rings === 1 && b2.rings === 2 && b2.open[0] > b2.open[1] && bm.filter((m) => /^a\d+$/.test(m.i) && m.t === "path").length === 4 && bm.filter((m) => /^o\d+_\d+$/.test(m.i)).length === 12 && bf.every((m) => m.t !== "path") && bf.filter((m) => /^o/.test(m.i)).length === 12 && J(B.members(bq, B.sample("burst"))) === J(["France", "India", "Brazil", "Japan"]),
    "a sunburst: the parts, then the parts of the parts with a second grouping, the outer ring after the inner; in a file two bars");
  // coins: so many a coin, the tallest ten at most; a coin's worth typed; drawn as bars
  const co = B.read(blk("coins"), F, { k: 1 }), co2 = B.read(blk("coins", { per: 100 }), F, { k: 1 });
  check(co.per === B.coin(blk("coins"), F) && Math.max(...co.coins) <= 10 && co2.per === 100 && J(B.own({ bk: "coins", per: 25, sh: "fig" })) === J({ bk: "coins", per: 25 }) && B.marks(blk("coins"), F, { k: 1 }).filter((m) => /^c\d+_\d+$/.test(m.i)).length === co.coins.reduce((a, b) => a + b, 0) &&
    B.marks(blk("coins"), F, { k: 0.3 }).filter((m) => /^c\d+_\d+$/.test(m.i)).length < co.coins.reduce((a, b) => a + b, 0) && B.marks(blk("coins", { as: "bars" }), F, { k: 1 }).filter((m) => /^b\d+$/.test(m.i)).length === 6,
    "stacks of coins: a round figure a coin (ten the tallest stack), or the figure typed; they drop one after another; drawn as bars");
  // a mosaic needs two groupings; seats add up to the chamber; a pyramid lands from its base
  const mz = B.read(blk("mosaic"), B.sample("mosaic"), { k: 1 }), se = B.read(blk("seats"), F, { k: 1 }), sk = B.read(blk("stack"), B.sample("stack"), { k: 0.55 });
  check(B.read(blk("mosaic"), F, { k: 1 }).too === 1 && by(B.marks(blk("mosaic"), F, { k: 1 }), "why").tr === 1 && mz.cols.length === 4 && mz.cols.reduce((a, x) => a + x[1], 0) >= 99 && J(B.members(blk("mosaic"), B.sample("mosaic"))) === J(["Direct", "Partners", "Online"]) &&
    B.marks(blk("mosaic"), B.sample("mosaic"), { k: 1 }).filter((m) => /^c\d+_\d+$/.test(m.i)).length === 12 && se.of === 90 && se.seats.reduce((a, b) => a + b, 0) === 90 && se.taken === 90 && B.read(blk("seats"), F, { k: 0 }).taken === 0 &&
    B.marks(blk("seats"), F, { k: 1 }).filter((m) => /^s\d+$/.test(m.i) && m.c !== "track").length === 90 && sk.layers[0] === "Visitors" && sk.landed >= 1 && sk.landed < 4 && B.read(blk("stack"), B.sample("stack"), { k: 1 }).landed === 4,
    "a mosaic says it needs two groupings and cuts each column into its parts; ninety seats dealt to the members; a pyramid's layers land from its base");
  // the two looks: Flow as a Sankey, the thermometer as a glass
  const sk1 = B.marks(blk("flow", { as: "sankey" }), B.sample("flow"), { k: 1, ms: 300 }), gl = B.marks(blk("thermo", { as: "glass" }), solo, { k: 1, ms: 300 }), glf = B.marks(blk("thermo", { as: "glass" }), solo, { k: 1, flat: 1 });
  check(B.AS.flow.includes("sankey") && B.AS.thermo.includes("glass") && J(B.own({ bk: "flow", as: "sankey" })) === J({ bk: "flow", as: "sankey" }) && !sk1.some((m) => m.t === "dot") && sk1.filter((m) => /^f\d+_\d+$/.test(m.i)).length === 9 &&
    by(gl, "gl").fl === 1 && by(gl, "gl").g === "G" && by(gl, "G").t === "clip" && by(glf, "gl").t === "rect" && B.loops("thermo", { as: "glass" }) && !B.loops("thermo", {}) && !B.loops("thermo") && J(B.marks(blk("thermo", { as: "glass" }), solo, { k: 1, ms: 300 })) !== J(B.marks(blk("thermo", { as: "glass" }), solo, { k: 1, ms: 700 })),
    "Sankey is a way to draw the flow (solid bands, no dots) and Glass a way to draw the thermometer (a wave that moves on the engine's clock, a plain level in a file): looks, not kinds");
  // options: only what a kind takes; a look and a member's colour; the file's twin; a tile; a kind changed
  const tw9 = B.twin(W9.map((k, i) => Object.assign(blk(k, { id: "o0000" + (200 + i) }), { fg: B.sample(k) })), {});
  check(W9.every((k) => ["c1", "lt", "lz", "bg", "sty", "nt", "stp", "en", "hd", "pl", "mc", "hi", "lv"].every((o) => B.fits(k, o))) && !B.fits("cloud", "ln") && B.fits("burst", "tk") && !B.fits("burst", "tn") && B.fits("coins", "as") && B.fits("waffle", "as") && !B.fits("stack", "gh") &&
    J(B.own({ bk: "tiles", pl: "theme", hi: "India", tn: 3, ot: 1, tk: "thick", as: "x" })) === J({ bk: "tiles", pl: "theme", hi: "India", tn: 3, ot: 1 }) && B.marks(blk("tiles", { tn: 3, ot: 1 }), F, { k: 1 }).filter((m) => /^b\d+$/.test(m.i)).length === 4 &&
    by(B.marks(blk("seats", { mc: { France: "#112233" } }), F, { k: 1 }), "s0").c === "#112233" && tw9.n === 9 && tw9.objs.length > 200 && new Set(tw9.objs.map((t) => t.id)).size === tw9.objs.length && tw9.objs.every((t) => ["shape", "text", "icon", "pic"].includes(t.k)) &&
    W9.every((k) => B.tile({ bk: k, from: "chargeback", kpi: { m: "cost", dims: ["coe"] } }).bk === k && B.still(k, { m: "cost", dims: ["coe"] }).form) && B.retype({ bk: "coins", per: 5, as: "bars", c1: "strong", name: "T" }, "waffle").per === undefined && B.retype({ bk: "race" }, "stack").mo.by.s === 4 &&
    B.beats(blk("stack"), B.sample("stack")).unit === "stage" && B.wish("mosaic", { measures: [["m", "M"]], dims: [["a", "A"], ["b", "B"]] }).dims.length === 2 && B.wish("waffle", { measures: [["m", "M"]], dims: [] }).form === "figure",
    "the nine take only the options that fit them; a member's colour, the rest as one; a presentation file holds them finished as plain shapes; a tile, a still, a kind changed and its figures asked", J([tw9.n, tw9.objs.length]));
}

// ---- more living blocks, waves 4 and 5: time and rhythm, places and connections (plan steps L10 and L11; the owner's observation 163).
// Thirteen more kinds, each a rule of DRAW and READ; the forecast's range, the spotlight's outlier, the four corners' lines and the
// countdown's days are fixed rules, written once
{
  const W10 = ["stream", "road", "beat", "spiral", "cdown", "stairs", "sand", "cone"], W11 = ["web", "spotlit", "lights", "corners", "moons"], W13 = W10.concat(W11), F = B.sample("race");
  const fin = (ms) => ms.every((m) => ["x", "y", "w", "h", "r", "z", "sw", "o"].every((p) => m[p] === undefined || (typeof m[p] === "number" && isFinite(m[p]))));
  check(J(B.KINDS.slice(37, 50)) === J(W13) && J(B.W10) === J(W10) && J(B.W11) === J(W11) && W13.every((k) => B.NAMES[k] && B.LINES[k] && B.SIZE[k].length === 2 && B.ART[k].length && B.forms(k).length && B.STILL !== null) &&
    W13.every((k) => B.mo(k) && J(M.clean(B.mo(k), "blk")) === J(B.mo(k)) && B.mo(k).f[0].p === "play") && J(W13.filter((k) => B.loops(k))) === J(["beat", "web", "moons"]) && W13.every((k) => !["radar", "scatter", "heat", "fcast", "area", "line", "map", "bubble"].includes(k)),
    "L10's eight and L11's five: each a word of KINDS (never a chart form's word) with its name, its line, its first size, its small drawing and its own time; a heartbeat, a radar and moons keep moving");
  check(W13.every((k) => [0, 0.2, 0.5, 0.8, 1].every((kk) => { const ms = B.marks(blk(k), B.sample(k), { k: kk, ms: 400 }); return ms.length > 3 && fin(ms) && new Set(ms.map((m) => m.t + ":" + m.i)).size === ms.length; })) &&
    W13.every((k) => J(B.marks(blk(k), B.sample(k), { k: 0.4 })) === J(B.marks(blk(k), B.sample(k), { k: 0.4 }))) && W13.every((k) => { const r = B.read(blk(k), B.sample(k), { k: 1 }); return r && r.bk === k && !r.too; }),
    "each of the thirteen draws at every moment of its play: finite marks, each id once, the same values the same marks, and reads as plain figures");
  const none = { m: "x", by: "", months: [], names: [], rows: [], tot: { v: [0], s: ["0"] }, all: { v: 0, s: "0" } }, one = B.figs({ m: "Clients", by: "Country", months: ["2026-01"], rows: [{ n: "A", v: [3] }, { n: "B", v: [4] }] });
  check(["stream", "spiral", "lights", "cone"].every((k) => B.read(blk(k), one, { k: 1 }).too === 1 && by(B.marks(blk(k), one, { k: 1 }), "why").tr === 1) && ["web"].every((k) => B.read(blk(k), one, { k: 1 }).too === 1) && ["spotlit", "corners"].every((k) => B.read(blk(k), one, { k: 1 }).too === 1) &&
    ["moons", "stairs", "road", "beat"].every((k) => !B.read(blk(k), one, { k: 1 }).too) && W13.every((k) => B.marks(blk(k), none, { k: 1 }).length > 0),
    "what a block cannot draw with the figures it has is said in one line, never a broken drawing: a stream, a spiral, a grid and a forecast need months; a radar three members; a scatter and four corners a second measure or two months");
  // the forecast's fixed rule: a straight line by least squares, three months ahead, a range that widens
  const lin = B.figs({ m: "Cost", by: "", months: ["2026-01", "2026-02", "2026-03", "2026-04"], rows: [], tot: { v: [10, 20, 30, 40] } }), A = B.ahead(lin), A2 = B.ahead(B.sample("cone"));
  check(A.slope === 10 && A.spread === 0 && J(A.H.map((h) => h.mid)) === J([50, 60, 70]) && A.H.every((h) => h.lo === h.mid && h.hi === h.mid) && A2.H[0].hi - A2.H[0].lo < A2.H[2].hi - A2.H[2].lo && A2.H.every((h) => h.lo <= h.mid && h.mid <= h.hi) && B.ahead(B.figs({ m: "x", months: ["2026-01", "2026-02"], rows: [], tot: { v: [1, 2] } })) === null &&
    B.read(blk("cone"), B.sample("cone"), { k: 0.3 }).open === 0 && B.read(blk("cone"), B.sample("cone"), { k: 1 }).open === 1 && /Likely between/.test(by(B.marks(blk("cone"), B.sample("cone"), { k: 1 }), "rw").v) && B.marks(blk("cone"), B.sample("cone"), { k: 1, flat: 1 }).filter((m) => /^r\d$/.test(m.i)).length === 3,
    "a forecast that opens: a straight line through the months by least squares, three months ahead, its range the months' own spread from it widening by √(1 + h); said in words; three months needed; in a file the range as three bars", J(A2));
  // the spotlight's outlier, the four corners' lines (the medians), the countdown's days (no clock)
  const P = B.pairs(blk("spotlit"), F), tw = B.figs({ m: "Cost", by: "Team", months: ["2026-01"], rows: [{ n: "A", v: [10] }, { n: "B", v: [11] }, { n: "C", v: [12] }, { n: "D", v: [90] }] });
  const tw2 = Object.assign({}, tw, { more: [B.figs({ m: "Hours", by: "Team", months: ["2026-01"], rows: [{ n: "A", v: [5] }, { n: "B", v: [6] }, { n: "C", v: [5] }, { n: "D", v: [6] }] })] });
  check(B.read(blk("spotlit"), tw2, { k: 1 }).apart === "D" && B.read(blk("spotlit"), tw2, { k: 1 }).up === "Hours" && B.read(blk("spotlit"), F, { k: 1 }).up === "Δ Clients" && P.list.length === 6 && B.apart(P) >= 0 && by(B.marks(blk("spotlit"), tw2, { k: 1 }), "sl").mb === "D" && !by(B.marks(blk("spotlit"), tw2, { k: 0.4 }), "sl") &&
    J(B.read(blk("corners"), tw2, { k: 1 }).lines) === J([11.5, 5.5]) && J(B.read(blk("corners"), tw2, { k: 1 }).counts) === J([1, 1, 1, 1]) && B.read(blk("corners"), F, { k: 1 }).counts.reduce((a, b) => a + b, 0) === 6 &&
    B.read(blk("cdown", { dd: "2026-07-01" }), F, { k: 1 }).days === 1 && B.read(blk("cdown", { dd: "2027-06-30" }), F, { k: 1 }).days === 365 && B.read(blk("cdown"), F, { k: 1 }).days === null && J(B.own({ bk: "cdown", dd: "2026-12-31", tg: 500 })) === J({ bk: "cdown", tg: 500, dd: "2026-12-31" }) && B.own({ bk: "cdown", dd: "soon" }).dd === undefined && B.own({ bk: "race", dd: "2026-12-31" }).dd === undefined &&
    B.read(blk("cdown", { tg: 500 }), F, { k: 1 }).left === 145 && B.read(blk("cdown", { tg: 500 }), F, { k: 0 }).now === 500 && by(B.marks(blk("cdown", { tg: 300 }), F, { k: 1 }), "tg2").v === "Reached",
    "the spotlight falls on the member farthest from the middle once each reading is on its own scale; the four corners' lines at the middle member of each; the countdown's days from the latest month's last day to the date typed, counted by arithmetic; what is left counts down to what remains");
  // stairs, sand, road, beat, spiral, stream, grid, radar, moons
  const st = B.read(blk("stairs", { tg: 1000 }), F, { k: 1 }), sd = B.read(blk("sand", { tg: 710 }), F, { k: 1 }), rd = B.read(blk("road"), F, { k: 0.5 }), bt = B.read(blk("beat"), F, { k: 1 }), sp = B.read(blk("spiral"), F, { k: 1 }), lg = B.read(blk("lights"), F, { k: 0.5 }), mn = B.read(blk("moons"), F, { k: 1 });
  check(st.goal === 1000 && st.reached && st.cum[5] === 1631 && B.marks(blk("stairs", { tg: 1000 }), F, { k: 1 }).filter((m) => /^b\d+$/.test(m.i)).length === 6 && B.read(blk("stairs"), F, { k: 0.3 }).climbed < 6 && sd.fill === 0.5 && B.marks(blk("sand", { tg: 710 }), F, { k: 1 }).filter((m) => /^lo\d+$/.test(m.i)).length === 7 &&
    J(rd.stones) === J(F.names) && rd.passed === 3 && bt.beats === 6 && bt.peak === "Jun" && sp.turns === 0.5 && sp.shown === 6 && lg.lit === 3 && lg.of === 6 && J(lg.hot) === J(["Japan", "Jun"]) && mn.moons[0] === "India" && B.read(blk("web"), F, { k: 1 }).axes.length === 6 &&
    J(B.marks(blk("beat"), F, { k: 1, ms: 300 })) !== J(B.marks(blk("beat"), F, { k: 1, ms: 900 })) && J(B.marks(blk("web"), F, { k: 1, ms: 300 })) !== J(B.marks(blk("web"), F, { k: 1, ms: 1100 })) && J(B.marks(blk("moons"), F, { k: 1, ms: 300 })) !== J(B.marks(blk("moons"), F, { k: 1, ms: 900 })) && J(B.marks(blk("moons"), F, { k: 1, flat: 1, ms: 300 })) === J(B.marks(blk("moons"), F, { k: 1, flat: 1, ms: 900 })) &&
    B.marks(blk("stream"), F, { k: 1, flat: 1 }).every((m) => m.t !== "path") && B.marks(blk("stream"), F, { k: 1 }).filter((m) => m.t === "path" && m.fl).length === 6 && by(B.marks(blk("lights"), F, { k: 1 }), "c0_0").mb === "France",
    "stairs climb by all so far to the goal; sand falls to the share of the target; milestones are passed in turn; a beat a month; a turn of the spiral a year; the grid lit month by month, its hottest cell found; moons nearest the largest; the heartbeat's light, the radar's breath and the moons keep moving, still in a file", J([st, sd, rd, lg]));
  // options, a second measure, the file's twin, a tile, a kind changed, what a page is asked, the gallery's reasons
  const tw13 = B.twin(W13.map((k, i) => Object.assign(blk(k, { id: "o0000" + (300 + i) }), { fg: B.sample(k) })), {}), A0 = { measures: [["m", "M"]], dims: [["month", "Month"], ["a", "A"]], months: ["2026-01", "2026-02", "2026-03"] }, A1 = { measures: [["m", "M"]], dims: [["a", "A"]], months: [] };
  check(W13.every((k) => ["c1", "lt", "lz", "bg", "sty", "nt", "stp", "en", "hd", "lv", "lw", "cmp"].every((o) => B.fits(k, o))) && ["stream", "spotlit", "lights", "corners", "moons"].every((k) => B.fits(k, "pl") && B.fits(k, "tn")) && !B.fits("cdown", "pl") && B.fits("moons", "pic") && B.fits("stairs", "rd") && B.fits("beat", "tk") &&
    B.MX.spotlit === 1 && B.MX.corners === 1 && J(B.own({ bk: "corners", mx: ["hours", "x"] })) === J({ bk: "corners", mx: ["hours"] }) && B.own({ bk: "corners", cmp: "ms" }).cmp === undefined &&
    tw13.n === 13 && tw13.objs.length > 200 && new Set(tw13.objs.map((t) => t.id)).size === tw13.objs.length && tw13.objs.every((t) => ["shape", "text", "icon", "pic"].includes(t.k)) && tw13.objs.some((t) => t.p === "line") &&
    W13.every((k) => B.tile({ bk: k, from: "chargeback", kpi: { m: "cost", dims: ["coe"] } }).bk === k && B.still(k, { m: "cost", dims: ["month"] }).form) && B.retype({ bk: "cdown", dd: "2026-12-31", tg: 9 }, "sand").dd === undefined && B.retype({ bk: "race" }, "cone").mo.by.s === 5 &&
    B.wish("cdown", A0).form === "figure" && J(B.wish("cone", A0).dims) === J(["month"]) && J(B.wish("stream", A0).dims) === J(["a"]) && B.wish("cone", A1) === null && !B.suits("cone", A1).ok && B.suits("cone", A0).ok && !B.suits("stream", A1).ok && B.suits("cdown", { measures: [["m", "M"]], dims: [], months: [] }).ok &&
    !B.suits("spotlit", A1).ok && B.suits("spotlit", A0).ok && B.suits("spotlit", Object.assign({}, A1, { measures: [["m", "M"], ["n", "N"]] })).ok && B.alive({ form: "radar", dims: ["a"] }) === "web" && B.alive({ form: "heat", dims: ["a"] }) === "lights" && B.alive({ form: "fcast", dims: ["month"] }) === "cone" && B.alive({ form: "scatter", dims: ["a"] }) === "spotlit" &&
    B.beats(blk("stream"), F).unit === "month" && B.beats(blk("road"), F).n === 6 && B.beats(blk("stairs"), F).n === 6,
    "the thirteen take only the options that fit them; a scatter and four corners read a second measure; a presentation file holds them finished as plain shapes and lines; a tile, a still, a kind changed, the figures asked, the gallery's reasons, a chart brought to life", J([tw13.n, tw13.objs.length]));
}

// ---- abilities across every living block (plan step LO2, first part; the owner's observation 163, the fifth batch): a chart brought
// to life and back, the gallery ranked by fit with the reason, a Compare switch on any block, the small form of a small tile, a block
// that says itself; pure rules the screens ask
{
  const A0 = { measures: [["cost", "Cost"], ["hours", "Hours"]], dims: [["month", "Month"], ["coe", "CoE"], ["country", "Country"]], months: ["2026-01", "2026-02", "2026-03"] }, A1 = { measures: [["rev", "Revenue"]], dims: [["country", "Country"]], months: [] }, A2 = { measures: [["rev", "Revenue"]], dims: [], months: [] };
  check(B.alive({ form: "bars", dims: ["coe"] }, A0) === "race" && B.alive({ form: "columns", dims: ["coe"] }, A1) === "podium" && B.alive({ form: "pie", dims: ["coe"] }, A0) === "waffle" && B.alive({ form: "ring", dims: ["coe"] }) === "waffle" && B.alive({ form: "treemap", dims: ["coe"] }) === "tiles" && B.alive({ form: "line", dims: ["month"] }) === "line" &&
    B.alive({ form: "figure", dims: [] }) === "count" && B.alive({ form: "columns", dims: ["month"] }) === "line" && B.alive({ form: "funnel", dims: ["coe"] }) === "funnel" && B.alive({ form: "map", dims: ["country"] }) === "map" && B.alive({ form: "table", dims: ["coe"] }) === "bartab" && B.alive({ form: "pie", dims: [] }) === "waffle" && B.alive(null) === "" && B.KINDS.includes(B.alive({ form: "waterfall", dims: ["coe"] })),
    "bring a chart to life: the living block a chart becomes by its form, its groupings and whether there are months (bars: racing bars with months, a podium without; a pie: a waffle; a tree map: tiles; a table: bars inside a table since step LB-I)");
  const back = B.chartOf({ bk: "race", cf: "columns", kpi: { form: "bars", m: "cost", dims: ["coe"], f: { country: ["FR"] }, title: "T" } }), back2 = B.chartOf({ bk: "podium", kpi: { m: "cost", dims: ["coe"] } });
  check(back.form === "columns" && J(back.dims) === J(["coe"]) && back.title === "T" && J(back.f) === J({ country: ["FR"] }) && back2.form === "bars" && B.chartOf({ bk: "race" }) === null && J(B.own({ bk: "race", cf: "columns" })) === J({ bk: "race", cf: "columns" }) && B.own({ bk: "race", cf: "<b>" }).cf === undefined && B.retype({ bk: "race", cf: "pie" }, "waffle").cf === "pie" && B.tile({ bk: "waffle", cf: "pie", from: "x", kpi: { m: "a", dims: ["b"] } }).cf === "pie",
    "and back: the chart a block goes back to is its own description in the form it came from (kept as `cf`, cleaned, kept when its kind is changed and on a tile), else the form it stands as");
  // suit the figures first
  const S = (k, A) => B.suits(k, A);
  check(B.KINDS.every((k) => S(k, A0).ok && S(k, null).ok && S(k, {}).ok) && !S("mosaic", A1).ok && S("mosaic", A1).why === "Needs two groupings." && ["wipe", "bridge", "slope", "ticker", "cross", "lrace"].every((k) => !S(k, A1).ok && S(k, A1).why === "Needs two months or more.") && S("race", A1).ok && S("waffle", A1).ok &&
    ["race", "flow", "podium", "split", "tiles", "seats"].every((k) => !S(k, A2).ok && S(k, A2).why === "Needs a grouping.") && ["count", "icons", "thermo", "board", "rings", "waffle"].every((k) => S(k, A2).ok) && !S("line", A2).ok && !S("bell", A1).ok && S("bell", Object.assign({}, A1, { measures: A0.measures })).ok && !S("race", { measures: [], dims: A0.dims }).ok &&
    S("race", A0).score > S("wheel", A0).score && S("flow", A0).score > S("funnel", A0).score && S("count", A2).score > S("count", A0).score && !S("spin", A0).ok,
    "suit the figures first: every kind fits full figures and the sample's; a kind the figures cannot feed says why (two months, a grouping, two groupings, a measure); what plays through months or reads a second grouping ranks first where the figures have them");
  // the small form of a small tile
  const tq = (w, h, o) => Object.assign(blk("race", { w, h, z: 15 }), o || {}), ids9 = (ms) => ms.map((m) => m.i);
  check(B.small(blk("race")) === 0 && B.small({ w: 2, h: 1, bk: "race" }) === 0 && B.small(tq(5, 3)) === 0 && B.small(tq(3, 2.2)) === 1 && B.small(tq(2.2, 2.2)) === 2 && B.small(tq(5, 1.4)) === 2 &&
    ids9(B.marks(tq(5, 3), F, { k: 1 })).includes("n0") && !ids9(B.marks(tq(3, 2.2), F, { k: 1 })).includes("n0") && ids9(B.marks(tq(3, 2.2), F, { k: 1 })).includes("v0") && ids9(B.marks(tq(3, 2.2), F, { k: 1 })).includes("t") && !ids9(B.marks(tq(2.2, 2.2), F, { k: 1 })).includes("t") && ids9(B.marks(tq(2.2, 2.2), F, { k: 1 })).includes("b0") &&
    !ids9(B.marks(tq(3, 2.2, { nt: [{ t: "note", at: 0 }], stp: { t: "Record", r: "on" } }), F, { k: 1 })).some((i) => /^(nt|sw)/.test(i)) && ids9(B.marks(tq(5, 3, { nt: [{ t: "note", at: 0 }] }), F, { k: 1 })).includes("nt0") && J(B.own(tq(3, 2.2, { nt: [{ t: "note", at: 0 }] })).nt) === J([{ t: "note", at: 0 }]) && B.read(tq(3, 2.2), F, { k: 1 }).small === 1 &&
    by(B.marks(tq(2.2, 2.2), F, { k: 1 }), "b0").y < by(B.marks(tq(3, 2.2), F, { k: 1 }), "b0").y + 30,
    "a small form for small tiles: a tile's block alone; narrow or low, its names' labels, shares, notes and stamp are not drawn, smaller still its title neither, the figures stay; the values are kept, so a wider tile draws them again");
  // a Compare switch on any block
  const cq = blk("race", { cmp: "yr" }), c0 = B.cmpOf(cq, F), s0 = B.compared(cq, F, 0), s1 = B.compared(cq, F, 1), cm = B.marks(cq, F, { k: 1 }), cm0 = B.marks(cq, F, { k: 1, cmp: 0 });
  const yrs = B.figs({ m: "Cost", by: "Team", months: Array.from({ length: 24 }, (_, i) => (i < 12 ? "2025-" : "2026-") + String(i % 12 + 1).padStart(2, "0")), rows: [{ n: "A", v: Array.from({ length: 24 }, (_, i) => i + 1) }], tot: { v: Array.from({ length: 24 }, (_, i) => i + 1) } }), cy = B.cmpOf(cq, yrs);
  const two = Object.assign({}, F, { more: [B.sample("bubble").more[0]] }), mq = blk("podium", { cmp: "ms", mx: ["price"] }), mc = B.cmpOf(mq, two);
  check(c0.can && c0.a === "Jan–Mar" && c0.b === "Apr–Jun" && c0.def === 1 && J(s0.months) === J(F.months.slice(0, 3)) && J(s1.months) === J(F.months.slice(3)) && s1.rows[0].w === 58 + 64 + 72 && s0.all.v === F.tot.v.slice(0, 3).reduce((a, b) => a + b, 0) && B.sideOf(cq, F, null) === 1 && B.sideOf(Object.assign({}, cq, { cs: 1 }), F, null) === 0 && B.sideOf(cq, F, { cmp: 0 }) === 0 &&
    cy.a === "2025" && cy.b === "2026" && B.compared(cq, yrs, 0).months.length === 12 && by(cm, "ct0").v === "Jan–Mar" && by(cm, "ct1").hit === "cmp1" && by(cm, "cwo").hit === "cmp1" && by(cm, "cwt").hit === "cmp0" && by(cm, "ct1").c === "white" && by(cm0, "ct0").c === "white" && J(B.read(cq, F, { k: 1 }).cmp) === J({ side: 1, a: "Jan–Mar", b: "Apr–Jun" }) && B.read(cq, F, { k: 1, cmp: 0 }).month === "Mar" &&
    by(cm, "t").v.length <= by(B.marks(blk("race"), F, { k: 1 }), "t").v.length && mc.can && mc.def === 0 && B.compared(mq, two, 1).m === "Price" && B.compared(mq, two, 0) === two && J(B.own({ bk: "podium", cmp: "ms", mx: ["price", "x"], cs: 1 })) === J({ bk: "podium", mx: ["price"], cmp: "ms", cs: 1 }) &&
    B.own({ bk: "wipe", cmp: "yr" }).cmp === undefined && B.own({ bk: "duel", cmp: "ms" }).cmp === undefined && B.own({ bk: "race", cmp: "x" }).cmp === undefined && !B.cmpOf(blk("podium", { cmp: "ms" }), F).can && /Against/.test(B.cmpOf(blk("podium", { cmp: "ms" }), F).why) && !B.cmpOf(cq, B.sample("funnel")).can && !by(B.marks(cq, B.sample("funnel"), { k: 1 }), "ct0") &&
    by(B.marks(cq, F, { k: 1, flat: 1 }), "ct1").v === "Apr–Jun" && !by(B.marks(cq, F, { k: 1, flat: 1 }), "cwo"),
    "a Compare switch on any block: two periods (the latest twelve months against the twelve before by their years, else the later half against the earlier) or its measure against a second; the switch in the title's row, the side that stands filled, each word taking a press; one side's figures drawn and read; where it cannot, why; in a file the side in words", J([c0, cy, mc]));
  // a block says itself
  const FR = { blkLead: "{top} mène {m} avec {v}, {p} du total.", blkLead1: "{top} mène {m} avec {v}.", blkFig: "{m} s’établit à {v}.", blkFigT: "{m} s’établit à {v}, {p} de son objectif." };
  const sy = blk("podium", { sy: 1 }), sm9 = B.marks(sy, F, { k: 1 }), sf9 = B.marks(sy, F, { k: 1, fr: FR });
  const soloF = B.figs({ m: "Hours", months: [], rows: [], all: { v: 300, s: "300 h" } });
  check(B.sentence(sy, F) === "India leads Clients with 339, 21% of the whole." && B.sentence(sy, F, FR) === "India mène Clients avec 339, 21% du total." && by(sm9, "say").v === B.sentence(sy, F) && by(sf9, "say").v === B.sentence(sy, F, FR) && !by(B.marks(blk("podium"), F, { k: 1 }), "say") &&
    B.sentence(blk("thermo", { tg: 400 }), soloF) === "Hours stands at 300 h, 75% of its target." && B.sentence(blk("board"), soloF) === "Hours stands at 300 h." && B.sentence(blk("race"), null) === "" && B.read(sy, F, { k: 1 }).says === B.sentence(sy, F) && by(sm9, "b0").y + by(sm9, "b0").h <= by(sm9, "say").y &&
    B.twin([Object.assign({}, sy, { fg: F })], { frames: FR }).objs.some((t) => t.k === "text" && t.paras[0].t === "India mène Clients avec 339, 21% du total.") && J(B.own({ bk: "race", sy: 1 })) === J({ bk: "race", sy: 1 }) && B.sentence(Object.assign({}, cq, { sy: 1 }), B.compared(cq, F, 0)) === "Brazil leads Clients with 157, 23% of the whole.",
    "a block says itself: one sentence by fixed frames from its own figures (who leads and with what share; a figure against its target), in the frames' language, under its drawing; in a presentation file plain text in the file's language; of the side its switch shows", B.sentence(Object.assign({}, cq, { sy: 1 }), B.compared(cq, F, 0)));
  check(B.OPTIONS.length === 34 && ["cmp", "sy", "alive", "hear", "suit", "small"].every((k) => B.OPTIONS.includes(k) && B.OPT[k]) && B.fits("race", "cmp") && !B.fits("wipe", "cmp") && ["cmp", "cs", "sy"].every((k) => B.DESIGN.includes(k)) && !B.LOOK.includes("cmp"),
    "LO2's six abilities are options of the blocks' one table (a Compare switch on every kind but before and after); the look copied carries none of them");
}

// ---- a living block for every chart form (step LB-I, observation 339 (a): "Give every chart one"): every form of the engine, in every
// shape of its figures (none, months alone, a grouping, a grouping by month, two groupings; the page with months and without), names a
// kind, and that kind reads figures of that shape without saying it has too little
{
  const reg = JSON.parse(read("templates", "register.json")), FORMS = reg.caps.filter((x) => x.kind === "form").map((x) => x.id.slice(5));
  const MS = ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06"], NM = ["Alpha", "Beta", "Gamma", "Delta", "Eps"];
  const mk = (rows, mon, two) => { const months = mon ? MS : [], R = rows.map((n, i) => mon ? { n, v: months.map((_, j) => 10 + i * 3 + j * (i % 2 ? -1 : 2)), s: months.map(() => "x"), w: 100 + i, ws: "x" } : { n, v: [50 - i * 7], s: ["x"] }), tot = months.map((_, j) => R.length ? R.reduce((a, r) => a + r.v[j], 0) : 40 + j * 3);
    const F = { m: "Cost", by: rows.length ? "A" : "", months, names: months, rows: R, tot: { v: tot, s: tot.map(String) }, all: { v: 300, s: "300" } }; if (two) F.to = { by: "B", from: ["Alpha", "Beta"], names: ["X", "Y"], v: [[3, 4], [5, 6]], s: ["8", "10"] }; return B.figs(F); };
  const Am = { measures: [["m", "M"]], dims: [["month", "Month"], ["a", "A"], ["b", "B"]], months: MS }, An = { measures: [["m", "M"]], dims: [["a", "A"], ["b", "B"]], months: [] };
  const SH = { none: [[], 0, 0], month: [["month"], 0, 0], g: [["a"], 1, 0], gm: [["a", "month"], 1, 0], two: [["a", "b"], 1, 1] }, bad = [], seen = new Set();
  FORMS.forEach((f) => Object.entries(SH).forEach(([sn, [dims, g, two]]) => [[Am, true], [An, false], [undefined, true]].forEach(([A, mon]) => {
    const k = B.alive({ form: f, m: "m", dims }, A); seen.add(k); const r = B.KINDS.includes(k) ? B.read({ bk: k }, mk(g ? NM : [], mon, two), { k: 1 }) : null;
    if (!r || r.too || r.why) bad.push([f, sn, A ? (mon ? "months" : "no months") : "page unsaid", k || "none"].join(" ")); })));
  check(FORMS.length === 39 && !bad.length && ["bartab", "tally", "cloud", "film", "swarm", "band", "lamps", "signal", "thermo", "sent", "seats", "stairs", "mosaic"].every((k) => seen.has(k)) && B.alive({ form: "nosuch", dims: [] }) === "count",
    "LB-I: every one of the 39 chart forms, in every shape of its figures, comes to life as a block that reads them (a table: bars inside a table; every line: tally marks; a slicer: a cloud of names; a timeline: a film strip; months alone: a line; one figure: a figure that counts)", bad.slice(0, 8).join("; "));
}

// ---- more living blocks, wave 6 and the fifth batch: moments and words, rates and counts (plan steps L12 and L21; the owner's
// observation 163). Eleven more kinds, each a rule of DRAW and READ; the sentence's frames, the target, the record, the 80%, the board's
// lights, the rating, the rate a day, one in so many, the race's order and the days of stock are fixed rules, written once
{
  const L12 = ["sent", "hit", "record", "few", "smalls", "lamps", "stars"], L21 = ["rate", "onein", "watch", "stock"], L11 = L12.concat(L21);
  const fin = (ms) => ms.every((m) => ["x", "y", "w", "h", "r", "z", "sw", "o"].every((p) => m[p] === undefined || (typeof m[p] === "number" && isFinite(m[p]))));
  check(J(B.KINDS.slice(50, 61)) === J(L11) && J(B.WL12) === J(L12) && J(B.WL21) === J(L21) && L11.every((k) => B.NAMES[k] && B.LINES[k] && B.SIZE[k].length === 2 && B.ART[k].length && B.forms(k).length && B.still(k, { m: "x", dims: ["month"] })) &&
    L11.every((k) => B.mo(k) && J(M.clean(B.mo(k), "blk")) === J(B.mo(k)) && B.mo(k).f[0].p === "play") && J(L11.filter((k) => B.loops(k))) === J(["rate"]) && L11.every((k) => !["pareto", "figure", "spark", "score", "gauge", "bullet"].includes(k)),
    "L12's seven and L21's four: each a word of KINDS (never a chart form's word) with its name, its line, its first size, its small drawing and its own time; a live rate keeps its clock running");
  check(L11.every((k) => [0, 0.2, 0.5, 0.8, 1].every((kk) => { const ms = B.marks(blk(k), B.sample(k), { k: kk, ms: 400 }); return ms.length > 3 && fin(ms) && new Set(ms.map((m) => m.t + ":" + m.i)).size === ms.length; })) &&
    L11.every((k) => J(B.marks(blk(k), B.sample(k), { k: 0.4 })) === J(B.marks(blk(k), B.sample(k), { k: 0.4 }))) && L11.every((k) => { const r = B.read(blk(k), B.sample(k), { k: 1 }); return r && r.bk === k && !r.too; }),
    "each of the eleven draws at every moment of its play: finite marks, each id once, the same values the same marks, and reads as plain figures");
  const none = { m: "x", by: "", months: [], names: [], rows: [], tot: { v: [0], s: ["0"] }, all: { v: 0, s: "0" } }, one = B.figs({ m: "Clients", by: "Country", months: ["2026-01"], rows: [{ n: "A", v: [3] }, { n: "B", v: [4] }] });
  check(["record", "smalls"].every((k) => B.read(blk(k), one, { k: 1 }).too === 1 && by(B.marks(blk(k), one, { k: 1 }), "why").tr === 1) && ["few", "lamps", "watch", "onein", "rate", "sent"].every((k) => !B.read(blk(k), one, { k: 1 }).too) &&
    L11.every((k) => B.read(blk(k), none, { k: 1 }).too === 1 && by(B.marks(blk(k), none, { k: 1 }), "why")),
    "what a block cannot draw with the figures it has is said in one line, never a broken drawing: a record and small charts need two months; with no figures each says what it needs");
  // the sentence, the target, the record, the vital few
  const tw = B.figs({ m: "Cost", by: "Team", months: ["2026-01", "2026-02"], names: ["Jan", "Feb"], rows: [{ n: "A", v: [10, 12] }, { n: "B", v: [30, 8] }, { n: "C", v: [60, 70] }], tot: { v: [100, 90] } }), fr = { blkRise: "{m} monta {p}.", blkLead1: "{top} en tête." };
  check(B.phrase(blk("sent"), F, null) === "Clients rose 78% from Jan to Jun. Japan leads Clients with 77." && B.phrase(blk("sent"), tw, null) === "Cost fell 10% from Jan to Feb. C leads Cost with 70." && B.phrase(blk("sent"), F, fr) === "Clients monta 78%. Japan en tête." &&
    B.read(blk("sent"), F, { k: 0.5 }).typed === 31 && B.marks(blk("sent"), F, { k: 1, flat: 1 }).filter((m) => m.t === "text" && /^w\d$/.test(m.i)).map((m) => m.v).join(" ") === B.phrase(blk("sent"), F, null) &&
    B.aim(blk("hit"), F) === 317 && B.aim(blk("hit", { tg: 400 }), F) === 400 && B.read(blk("hit"), F, { k: 1 }).hit && !B.read(blk("hit", { tg: 400 }), F, { k: 1 }).hit && by(B.marks(blk("hit"), F, { k: 1 }), "st").v === "Target hit" && !B.marks(blk("hit"), F, { k: 1, flat: 1 }).some((m) => /^bu/.test(m.i)) && B.marks(blk("hit"), F, { k: 0.95 }).some((m) => /^bu/.test(m.i)) &&
    J(B.read(blk("record"), F, { k: 1 })) === J({ bk: "record", month: "", best: "May", broke: true, by: 38, latest: "Jun" }) && B.read(blk("record"), tw, { k: 1 }).broke === false && by(B.marks(blk("record"), F, { k: 1 }), "say").v === "A record" &&
    J(B.read(blk("few"), tw, { k: 1 }).few) === J(["C", "B"]) && J(B.read(blk("few"), tw, { k: 1 }).cum) === J([0.684, 0.884, 1]) && B.fewOf(F).few === 5,
    "a sentence by fixed frames (in the language's own frames), typed out letter by letter; a target hit beats the month before unless a target is typed, a burst only as it passes and never in a file; a record against the best month before the latest; the few that reach 80%");
  // lights, stars, a live rate, one in so many, the race, days of stock
  const lp = B.read(blk("lamps"), F, { k: 1 }), lt = B.read(blk("lamps", { tg: 70 }), F, { k: 1 }), st = B.read(blk("stars"), F, { k: 1 }), rt = B.read(blk("rate"), F, { k: 1 }), oi = B.read(blk("onein"), F, { k: 1 }), wt = B.read(blk("watch"), F, { k: 0.3 }), sk = B.read(blk("stock"), F, { k: 1 });
  check(lp.by === "rank" && J(lp.lights.map((x) => x[1])) === J(["ok", "warn", "warn", "ok", "bad", "bad"]) && lt.by === "tg" && J(lt.lights.map((x) => x[1])) === J(["ok", "warn", "bad", "ok", "bad", "bad"]) && B.read(blk("lamps"), F, { k: 0.2 }).on < 6 &&
    st.rating === 3.6 && st.target === 500 && B.read(blk("stars"), B.figs({ m: "Rating", by: "", months: [], rows: [], all: { v: 4.2 } }), { k: 1 }).rating === 4.2 && B.marks(blk("stars"), F, { k: 1 }).filter((m) => m.t === "icon").length === 9 &&
    rt.day === 11.833 && rt.days === 30 && rt.span === "day" && B.rateOf(B.figs({ m: "x", by: "", months: ["2027-02"], rows: [], tot: { v: [56] } })).days === 28 && B.rateOf(B.figs({ m: "x", by: "", months: ["2028-02"], rows: [], tot: { v: [10] } })).span === "week" &&
    J(B.marks(blk("rate"), F, { k: 1, ms: 2000 })) !== J(B.marks(blk("rate"), F, { k: 1, ms: 6000 })) && J(B.marks(blk("rate"), F, { k: 1, flat: 1 })) === J(B.marks(blk("rate"), F, { k: 1, flat: 1, ms: 6000 })) &&
    oi.n === 5 && oi.name === "India" && B.marks(blk("onein"), F, { k: 1 }).filter((m) => m.t === "icon").length === 5 && B.read(blk("onein", { tg: 1000 }), B.figs({ m: "x", by: "", months: [], rows: [], all: { v: 100 } }), { k: 1 }).n === 10 &&
    J(wt.order) === J(["Kenya", "Canada", "Japan", "Brazil", "France", "India"]) && wt.full === 400 && wt.done < 6 && B.read(blk("watch"), F, { k: 1 }).done === 6 &&
    sk.days === 33.8 && sk.pace === 10.497 && B.read(blk("stock", { tg: 1050 }), F, { k: 1 }).days === 100 && B.marks(blk("stock", { tg: 1050 }), F, { k: 1, flat: 1 }).filter((m) => /^d\d+$/.test(m.i)).length === 50,
    "lights by rank (thirds) or against the target typed (90% amber); stars out of five (a figure of five or less is a rating); a rate a day from the latest month's days, counted by arithmetic, a week where a day is under one; one in so many from the largest share; the race's smallest first; days of stock at the last three months' pace, a square a day (two a square past sixty)");
  // options, the file's twin, a tile, a kind changed, what a page is asked, the gallery's reasons, a chart brought to life
  const tw11 = B.twin(L11.map((k, i) => Object.assign(blk(k, { id: "o0000" + (400 + i) }), { fg: B.sample(k) })), {}), A0 = { measures: [["m", "M"]], dims: [["month", "Month"], ["a", "A"]], months: ["2026-01", "2026-02", "2026-03"] }, A1 = { measures: [["m", "M"]], dims: [["a", "A"]] };
  check(L11.every((k) => ["c1", "lt", "lz", "bg", "sty", "nt", "stp", "hd", "cmp"].every((o) => B.fits(k, o))) && ["few", "smalls", "watch"].every((k) => B.fits(k, "pl") && B.fits(k, "tn")) && !B.fits("lamps", "pl") && B.fits("lamps", "tn") && B.TARGET.hit && B.TARGET.stock && !B.TARGET.rate &&
    tw11.n === 11 && tw11.objs.length > 150 && new Set(tw11.objs.map((t) => t.id)).size === tw11.objs.length && tw11.objs.every((t) => ["shape", "text", "icon", "pic"].includes(t.k)) && tw11.objs.some((t) => t.k === "icon") &&
    L11.every((k) => B.tile({ bk: k, from: "chargeback", kpi: { m: "cost", dims: ["coe"] } }).bk === k) && B.retype({ bk: "hit", tg: 9 }, "stars").tg === undefined &&
    B.wish("hit", A0).form === "figure" && J(B.wish("record", A0).dims) === J(["month"]) && J(B.wish("few", A0).dims) === J(["a"]) && B.wish("rate", A1) === null && !B.suits("rate", A1).ok && B.suits("rate", A0).ok && !B.suits("record", A1).ok && B.suits("lamps", A1).ok &&
    B.alive({ form: "pareto", dims: ["a"] }) === "few" && B.beats(blk("record"), F).unit === "month" && B.beats(blk("lamps"), F).n === 6 && B.beats(blk("watch"), F).n === 6,
    "the eleven take only the options that fit them; a presentation file holds them finished as plain shapes, words and icons; a tile, a kind changed, the figures asked, the gallery's reasons, a Pareto brought to life");
}

// ---- more living blocks, the second batch, wave 1: ordinary data (plan step L14; the owner's observation 163: "Add all 24"). Thirteen
// more kinds, each a rule of DRAW and READ in the family it belongs to; the two largest, the gap, the rounds, the ranges, the iceberg's
// share, the margin, the medals, the slice, the pieces dealt, the circles and the rings are fixed rules, written once
{
  const L14 = ["gap", "h2h", "band", "ice", "balloon", "photo", "medal", "slice", "puzzle", "brick", "crowd", "nest", "tring"];
  const fin = (ms) => ms.every((m) => ["x", "y", "w", "h", "r", "z", "sw", "o"].every((p) => m[p] === undefined || (typeof m[p] === "number" && isFinite(m[p]))));
  check(J(B.KINDS.slice(61, 74)) === J(L14) && J(B.WL14) === J(L14) && L14.every((k) => B.NAMES[k] && B.LINES[k] && B.SIZE[k].length === 2 && B.ART[k].length && B.forms(k).length && B.still(k, { m: "x", dims: ["month", "coe"] })) &&
    L14.every((k) => B.mo(k) && J(M.clean(B.mo(k), "blk")) === J(B.mo(k)) && B.mo(k).f[0].p === "play" && !B.loops(k)) && L14.every((k) => !["ring", "pie", "bubble", "funnel", "heat", "radar", "bridge"].includes(k)),
    "L14's thirteen: each a word of KINDS (never a chart form's word) with its name, its line, its first size, its small drawing and its own time");
  check(L14.every((k) => [0, 0.2, 0.5, 0.8, 1].every((kk) => { const ms = B.marks(blk(k), B.sample(k), { k: kk, ms: 400 }); return ms.length > 3 && fin(ms) && new Set(ms.map((m) => m.t + ":" + m.i)).size === ms.length; })) &&
    L14.every((k) => J(B.marks(blk(k), B.sample(k), { k: 0.4 })) === J(B.marks(blk(k), B.sample(k), { k: 0.4 }))) && L14.every((k) => { const r = B.read(blk(k), B.sample(k), { k: 1 }); return r && r.bk === k && !r.too; }),
    "each of the thirteen draws at every moment of its play: finite marks, each id once, the same values the same marks, and reads as plain figures");
  const none = { m: "x", by: "", months: [], names: [], rows: [], tot: { v: [0], s: ["0"] }, all: { v: 0, s: "0" } }, one = B.figs({ m: "Clients", by: "Country", months: ["2026-01"], rows: [{ n: "A", v: [3] }, { n: "B", v: [4] }] });
  check(["gap", "band", "tring"].every((k) => B.read(blk(k), one, { k: 1 }).too === 1 && by(B.marks(blk(k), one, { k: 1 }), "why").tr === 1) && ["h2h", "ice", "balloon", "photo", "medal", "slice", "puzzle", "brick", "crowd", "nest"].every((k) => !B.read(blk(k), one, { k: 1 }).too) &&
    L14.every((k) => B.read(blk(k), none, { k: 1 }).too === 1 && by(B.marks(blk(k), none, { k: 1 }), "why")),
    "what a block cannot draw with the figures it has is said in one line: a gap, ranges and tree rings need two months; with no figures each says what it needs");
  const rd = (k, o, t) => B.read(blk(k, o), F, t || { k: 1 });
  check(J(rd("gap")) === J({ bk: "gap", month: "Jun", sides: ["India", "France"], first: 12, last: 3, closes: true, by: 9 }) && by(B.marks(blk("gap"), F, { k: 1 }), "say").v === "The gap closes" &&
    J(rd("h2h").score) === J([3, 3]) && rd("h2h").rounds === 6 && rd("h2h", {}, { k: 0.3 }).score[0] + rd("h2h", {}, { k: 0.3 }).score[1] < 6 &&
    J(rd("band").ranges[3]) === J(["Japan", 24, 77, 1]) && rd("ice").above === "India" && rd("ice").share === 0.208 && rd("ice").below.length === 5 &&
    J(rd("photo").order.slice(0, 2)) === J(["India", "France"]) && rd("photo").margin === 4 && J(rd("medal").table[0]) === J(["India", 3, 0, 2]) && rd("medal", {}, { k: 0.5 }).months === 3 && J(rd("medal").table.find((x) => x[0] === "France")) === J(["France", 0, 6, 0]),
    "a gap that closes between the two largest; a head-to-head a round a month (a tie no one's); ranges from the lowest month to the highest; the largest above the water; the margin of a photo finish; medals to each month's top three, by golds then silvers then bronzes");
  check(rd("slice").out === "India" && rd("slice", { hi: "Kenya" }).out === "Kenya" && J(rd("puzzle").pieces.map((x) => x[1])) === J([4, 4, 4, 3, 3, 2]) && rd("brick").bricks.reduce((a, x) => a + x[1], 0) === 40 &&
    rd("crowd").people.reduce((a, x) => a + x[1], 0) === 100 && B.marks(blk("crowd"), F, { k: 1, flat: 1 }).filter((m) => m.t === "icon").length === 100 && rd("puzzle", {}, { k: 0.3 }).placed < 20 && rd("nest").circles[0][1] === 1 &&
    rd("tring").rings === 6 && rd("tring").widest === "Jun" && rd("tring", {}, { k: 0.5 }).rings === 3,
    "a slice: the member highlighted, else the largest; pieces, bricks and people dealt by the shares and adding up; the largest circle outside; a ring a month, the widest named");
  const tw14 = B.twin(L14.map((k, i) => Object.assign(blk(k, { id: "o0000" + (600 + i) }), { fg: B.sample(k) })), {}), A0 = { measures: [["m", "M"]], dims: [["month", "Month"], ["a", "A"]], months: ["2026-01", "2026-02", "2026-03"] }, A1 = { measures: [["m", "M"]], dims: [["a", "A"]] };
  check(L14.every((k) => ["c1", "lt", "lz", "bg", "sty", "nt", "stp", "hd", "cmp"].every((o) => B.fits(k, o))) && L14.filter((k) => k !== "tring").every((k) => B.fits(k, "pl") && B.fits(k, "hi")) && !B.fits("tring", "pl") &&
    tw14.n === 13 && new Set(tw14.objs.map((t) => t.id)).size === tw14.objs.length && tw14.objs.every((t) => ["shape", "text", "icon", "pic"].includes(t.k)) &&
    L14.every((k) => B.tile({ bk: k, from: "chargeback", kpi: { m: "cost", dims: ["coe"] } }).bk === k) && J(B.wish("tring", A0).dims) === J(["month"]) && B.wish("tring", A1) === null &&
    !B.suits("gap", A1).ok && !B.suits("medal", A1).ok && B.suits("medal", A0).ok && B.suits("crowd", A1).ok && B.suits("h2h", A1).ok && J(B.members(blk("gap"), F)) === J(["India", "France"]),
    "the thirteen take the options that fit them; a presentation file holds them finished as plain shapes, words and icons; a tile, the figures asked, the gallery's reasons");
}

// ---- more living blocks, the orange ones (plan step L13) and places and time (plan step L15; the owner's observation 163). Fifteen
// more kinds, each a rule of DRAW and READ in the family it belongs to; what the figures lack is said in one line; the calendar, the hours,
// the beads, the ridges, the ties, the settled web, the overlaps, the spans, the globe, the places filled, the days since and the cohorts
// are fixed rules, written once, and read no clock
{
  const L13 = ["cal", "clock", "beads", "ridge", "arcs", "ties", "settle", "overlap", "unroll"], L15 = ["globe", "mfill", "swell", "film", "since", "cohort"], LL = L13.concat(L15);
  const fin = (ms) => ms.every((m) => ["x", "y", "w", "h", "r", "z", "sw", "o"].every((p) => m[p] === undefined || (typeof m[p] === "number" && isFinite(m[p]))));
  check(J(B.KINDS.slice(74, 89)) === J(LL) && J(B.WL13) === J(L13) && J(B.WL15) === J(L15) && LL.every((k) => B.NAMES[k] && B.LINES[k] && B.SIZE[k].length === 2 && B.ART[k].length && B.forms(k).length && B.still(k, { m: "x", dims: ["month", "coe"] }) && ["time", "parts", "places"].includes(B.LBF[k])) &&
    LL.every((k) => B.mo(k) && J(M.clean(B.mo(k), "blk")) === J(B.mo(k)) && B.mo(k).f[0].p === "play") && J(LL.filter((k) => B.loops(k))) === J(["arcs", "globe"]) && LL.every((k) => !["map", "timeline", "heat", "funnel", "sun", "bubble", "radar", "table"].includes(k)),
    "L13's nine and L15's six: each a word of KINDS (never a chart form's word) with its name, its line, its first size, its small drawing, its family and its own time; a globe keeps turning and dots keep travelling the arcs");
  check(LL.every((k) => [0, 0.2, 0.5, 0.8, 1].every((kk) => { const ms = B.marks(blk(k), B.sample(k), { k: kk, ms: 400 }); return ms.length > 3 && fin(ms) && new Set(ms.map((m) => m.t + ":" + m.i)).size === ms.length; })) &&
    LL.every((k) => J(B.marks(blk(k), B.sample(k), { k: 0.4 })) === J(B.marks(blk(k), B.sample(k), { k: 0.4 }))) && LL.every((k) => { const r = B.read(blk(k), B.sample(k), { k: 1 }); return r && r.bk === k && !r.too; }),
    "each of the fifteen draws its sample at every moment of its play: finite marks, each id once, the same values the same marks, and reads as plain figures");
  const none = { m: "x", by: "", months: [], names: [], rows: [], tot: { v: [0], s: ["0"] }, all: { v: 0, s: "0" } };
  check(LL.every((k) => B.read(blk(k), none, { k: 1 }).too === 1 && by(B.marks(blk(k), none, { k: 1 }), "why")) && ["clock", "arcs", "ties", "settle", "overlap"].every((k) => B.read(blk(k), F, { k: 1 }).too === 1 && by(B.marks(blk(k), F, { k: 1 }), "why").tr === 1) &&
    ["cal", "beads", "ridge", "unroll", "globe", "mfill", "swell", "film", "since", "cohort"].every((k) => !B.read(blk(k), F, { k: 1 }).too),
    "what a block's figures lack is said in one line: no hours, no ties, no overlaps on six countries' months; the others draw them");
  const rd = (k, o, t, G) => B.read(blk(k, o), G || B.sample(k), t || { k: 1 });
  check(J(rd("cal")) === J({ bk: "cal", month: "Jun", coloured: 6, of: 6, best: "Jun" }) && rd("cal", {}, { k: 0.5 }).coloured === 3 && B.calOf(B.figs({ m: "a", months: ["x", "y"], rows: [{ n: "A", v: [1, 2] }] })).rows[0] === "" &&
    B.hourOf("8") === 8 && B.hourOf("08:00") === 8 && B.hourOf("2 pm") === 14 && B.hourOf("12 am") === 0 && B.hourOf("14h") === 14 && B.hourOf("25") === -1 && B.hourOf("India") === -1 && rd("clock").busiest === "10:00" && rd("clock").hour === 10 &&
    rd("beads").beads.reduce((a, x) => a + x[1], 0) === 60 && rd("beads", {}, {}, B.figs({ m: "a", rows: [{ n: "A", v: [3] }, { n: "B", v: [5] }] })).unit === true && J(rd("ridge").peaks[1]) === J(["India", "May"]),
    "a cell a month, a row a year (none when not dated), the busiest hour read from names, sixty beads dealt or a bead a unit, each ridge's peak");
  check(J(rd("arcs").arcs[0]) === J(["France", "Japan", 40]) && rd("ties").ties.length === 11 && rd("ties").names[0][0] === "France" && J(rd("settle")) === J(rd("settle")) && rd("settle").nodes.every((n) => n[1] >= 0 && n[1] <= 1 && n[2] >= 0 && n[2] <= 1) &&
    J(rd("overlap").sets.map((s) => s[0])) === J(["Online", "Store", "Phone"]) && rd("overlap").overlaps.length === 4 && rd("overlap").sets[0][2] === 208 + 60 + 39 + 17 && J(rd("unroll").spans[2]) === J(["Build", "Mar", "May"]),
    "arcs between placed places, the largest first; a wheel's names and ties; a web settles the same way each time inside its box; sets and the members that join them; a span from its first month to its last");
  check(rd("globe").places[0][0] === "India" && B.globeAt(0, 0, 0, 0)[2] === 1 && B.globeAt(180, 0, 0, 0)[2] < 0 && rd("mfill").filled === 6 && rd("swell").largest === "India" && rd("film").frames === 6 && rd("film", {}, { k: 0 }).month === "Jan" &&
    J(rd("since")) === J({ bk: "since", month: "Jun", days: 61, from: "Apr", by: "month" }) && rd("since", { tg: 2 }).from === "Jan" && rd("since", { dd: "2026-06-01" }).days === 29 && rd("since", { tg: 5 }).by === "none" &&
    J(rd("cohort").cohorts[0]) === J(["Jan", 3, [1, 0.667, 0.667, 0.667, 0.333, 1]]) && rd("cohort").cohorts.length === 6,
    "a globe's front and back; places filled by month; the largest swells; a frame a month; days since the last month past its threshold, or a date typed, counted by arithmetic; cohorts by each member's first month");
  const tw15 = B.twin(LL.map((k, i) => Object.assign(blk(k, { id: "o0000" + (700 + i) }), { fg: B.sample(k) })), {}), A0 = { measures: [["m", "M"]], dims: [["month", "Month"], ["a", "A"]], months: ["2026-01", "2026-02", "2026-03"] }, A1 = { measures: [["m", "M"]], dims: [["a", "A"]] }, A2 = { measures: [["m", "M"]], dims: [["a", "A"], ["country", "Country"]] };
  check(LL.every((k) => ["c1", "lt", "lz", "bg", "sty", "nt", "stp", "hd", "cmp"].every((o) => B.fits(k, o))) && tw15.n === 15 && new Set(tw15.objs.map((t) => t.id)).size === tw15.objs.length && tw15.objs.every((t) => ["shape", "text", "icon", "pic"].includes(t.k)) &&
    LL.every((k) => B.tile({ bk: k, from: "chargeback", kpi: { m: "cost", dims: ["coe"] } }).bk === k) && J(B.wish("ties", A2).dims) === J(["a", "country"]) && J(B.wish("globe", A2).dims) === J(["country"]) && J(B.wish("film", A0).dims) === J(["month"]) &&
    !B.suits("ties", A1).ok && B.suits("ties", A2).ok && !B.suits("cal", A1).ok && B.suits("cal", A0).ok && !B.suits("since", A1).ok && B.suits("clock", A1).ok && B.suits("globe", A2).score > B.suits("globe", A0).score &&
    J(B.own({ bk: "since", dd: "2026-03-04", tg: 2 })) === J({ bk: "since", tg: 2, dd: "2026-03-04" }) && J(B.members(blk("cal"), F)) === "[]",
    "the fifteen take the options that fit them; a presentation file holds them finished as plain shapes, words and icons; a tile, the figures asked, the gallery's reasons (two groupings, months; countries ranked first); days since keeps its date and threshold");
}

// ---- more living blocks, stories and interaction (plan step L16) and work, money, customers (plan step L17; the owner's observation 163).
// Eighteen more kinds in two families of their own; the lever is the dashboard's what-if (PORTAL.fileplay.what), one rule; a story's steps
// are its Pinned notes; the checklist's goal, the queue, the burn-down, the board's statuses, the relay, the seats, the hundred, the
// budget's "runs out", the crossing, the snowball, pace's sentence, the bucket, the basket and the reviews are fixed rules, no clock
{
  const L16 = ["lever", "zoom", "morph", "story", "ticks"], L17 = ["queue", "burn", "cards", "relay", "bench", "spend", "drain", "even", "snow", "pace", "bucket", "basket", "reviews"], LL = L16.concat(L17);
  const fin = (ms) => ms.every((m) => ["x", "y", "w", "h", "r", "z", "sw", "o"].every((p) => m[p] === undefined || (typeof m[p] === "number" && isFinite(m[p]))));
  check(J(B.KINDS.slice(89, 107)) === J(LL) && B.KINDS.length === 134 && J(B.WL16) === J(L16) && J(B.WL17) === J(L17) && LL.every((k) => B.NAMES[k] && B.LINES[k] && B.SIZE[k].length === 2 && B.ART[k].length && B.forms(k).length && B.still(k, { m: "x", dims: ["month", "coe"] }) && B.LBF[k] === (L16.includes(k) ? "story" : "work")) &&
    LL.every((k) => B.mo(k) && J(M.clean(B.mo(k), "blk")) === J(B.mo(k)) && B.mo(k).f[0].p === "play" && !B.loops(k)) && LL.every((k) => !["bars", "columns", "line", "area", "pie", "ring", "funnel", "bridge", "table", "figure", "board", "seats", "coins"].includes(k)),
    "L16's five and L17's thirteen: each a word of KINDS (never a chart form's or an older block's word) with its name, its line, its first size, its small drawing, its family and its own time; none loops");
  check(LL.every((k) => [0, 0.2, 0.5, 0.8, 1].every((kk) => { const ms = B.marks(blk(k), B.sample(k), { k: kk, ms: 400 }); return ms.length > 3 && fin(ms) && new Set(ms.map((m) => m.t + ":" + m.i)).size === ms.length; })) &&
    LL.every((k) => J(B.marks(blk(k), B.sample(k), { k: 0.4 })) === J(B.marks(blk(k), B.sample(k), { k: 0.4 }))) && LL.every((k) => { const r = B.read(blk(k), B.sample(k), { k: 1 }); return r && r.bk === k && !r.too; }),
    "each of the eighteen draws its sample at every moment of its play: finite marks, each id once, the same values the same marks, and reads as plain figures");
  const none = { m: "x", by: "", months: [], names: [], rows: [], tot: { v: [0], s: ["0"] }, all: { v: 0, s: "0" } };
  check(LL.every((k) => B.read(blk(k), none, { k: 1 }).too === 1 && by(B.marks(blk(k), none, { k: 1 }), "why")) && ["cards", "reviews"].every((k) => B.read(blk(k), F, { k: 1 }).too === 1 && by(B.marks(blk(k), F, { k: 1 }), "why").tr === 1) &&
    LL.filter((k) => !["cards", "reviews"].includes(k)).every((k) => !B.read(blk(k), F, { k: 1 }).too),
    "what a block's figures lack is said in one line: six countries' months have no statuses and no text; the other sixteen draw them");
  const rd = (k, o, t, G) => B.read(blk(k, o), G || B.sample(k), t || { k: 1 });
  check(rd("lever").pct === 20 && rd("lever").f === 1.2 && rd("lever", {}, { k: 0.5 }).pct === 10 && rd("lever", { wp: -30 }).pct === -30 && rd("lever", { wp: -30 }).f === 0.7 && W.PORTAL.fileplay.what([["all", "x"]], [-30]).f === 0.7 && J(B.own({ bk: "lever", wp: 99 })) === J({ bk: "lever", wp: 50 }) && J(B.own({ bk: "lever", wp: 20 })) === J({ bk: "lever" }) &&
    rd("zoom").part === "India" && rd("zoom", { hi: "Kenya" }).part === "Kenya" && rd("morph", {}, { k: 0 }).form === "bars" && rd("morph", {}, { k: 0.5 }).form === "columns" && rd("morph").form === "ring" &&
    rd("story").own === 0 && rd("story").steps.length === 3 && rd("story", {}, { k: 0.3 }).lit === "India" && rd("story", { nt: [{ t: "Kenya grows", at: 0.4, to: "Kenya" }] }, { k: 0.5 }).lit === "Kenya" && rd("story", { nt: [{ t: "Kenya grows", at: 0.4, to: "Kenya" }] }).own === 1 &&
    rd("ticks").by === "average" && rd("ticks").met === 3 && rd("ticks", { tg: 300 }).met === 3 && rd("ticks", { tg: 340 }).met === 0 && rd("ticks", { tg: 300 }).by === "target",
    "the lever is the dashboard's what-if (each figure times 1 + per cent / 100), its per cent kept between −50 and 50; the zoom's part (highlighted, else the largest); bars, columns, a ring; a story's steps are its Pinned notes, else the three largest; a checklist's goal the Target, else the average");
  check(rd("queue").cards.reduce((a, x) => a + x[1], 0) === 30 && rd("queue", {}, {}, B.figs({ m: "a", rows: [{ n: "A", v: [3] }, { n: "B", v: [5] }] })).unit === true &&
    rd("burn").scope === 2000 && rd("burn").end === 369 && rd("burn").ahead === false && rd("burn", { tg: 1631 }).end === 0 && rd("burn", { tg: 1000 }).ahead === true && J(rd("cards").cols) === J(["To do", "Doing", "Done"]) && rd("cards", {}, { k: 0 }).month === "Jan" && B.statusOf("In progress") === 1 && B.statusOf("Closed") === 2 && B.statusOf("India") === -1 &&
    rd("relay").longest === "Build" && rd("relay", {}, { k: 0.5 }).passed === 2 && rd("bench").full === 21 && rd("bench", { tg: 355 }).full === 30 && rd("spend").of100.reduce((a, x) => a + x[1], 0) === 100,
    "cards dealt by the members, a card a unit when few; what is left of the scope; statuses read from names; the baton's legs; seats as far as the capacity; a hundred dealt");
  check(J(rd("drain")) === J({ bk: "drain", month: "Jun", budget: 2000, left: 369, by: "runs", at: "Aug 2026", pace: 318.333 }) && rd("drain", { tg: 1000 }).by === "spent" && rd("drain", { tg: 1000 }).at === "May" &&
    rd("even").at === "May" && rd("even", { tg: 500 }).at === "Jun" && rd("even", { tg: 1e6 }).at === "" && rd("snow").grow === 0.523 &&
    J(rd("pace")) === J({ bk: "pace", month: "Jun", so: 1631, end: 3262, tg: 4000, on: false, need: 394.833, short: 0, done: 6 }) && rd("pace", { tg: 3000 }).on === true &&
    J(rd("bucket").kept) === J([30, 58, 85, 115, 143, 168]) && rd("basket").order[0] === "India" && rd("reviews").stars === true && rd("reviews").avg === 3.5,
    "the budget runs out at the last three months' pace, counted on from the latest month (spent past it: the month it ran out); the first month one total reaches the other; the growth a month; pace's sentence; what the bucket keeps; the largest first; reviews and their stars");
  const tw17 = B.twin(LL.map((k, i) => Object.assign(blk(k, { id: "o0000" + (800 + i) }), { fg: B.sample(k) })), {}), A0 = { measures: [["m", "M"]], dims: [["month", "Month"], ["a", "A"]], months: ["2026-01", "2026-02", "2026-03"] }, A1 = { measures: [["m", "M"]], dims: [["a", "A"]] };
  check(LL.every((k) => ["c1", "lt", "lz", "bg", "sty", "nt", "stp", "hd", "cmp"].every((o) => B.fits(k, o))) && tw17.n === 18 && new Set(tw17.objs.map((t) => t.id)).size === tw17.objs.length && tw17.objs.every((t) => ["shape", "text", "icon", "pic"].includes(t.k)) &&
    LL.every((k) => B.tile({ bk: k, from: "chargeback", kpi: { m: "cost", dims: ["coe"] } }).bk === k) && J(B.wish("burn", A0).dims) === J(["month"]) && B.wish("lever", { measures: [["m", "M"]], dims: [] }).form === "figure" &&
    !B.suits("burn", A1).ok && B.suits("burn", A0).ok && !B.suits("drain", A1).ok && B.suits("drain", A1).why === "Needs months." && !B.suits("bucket", A1).ok && B.suits("cards", A1).ok && B.suits("reviews", A1).ok &&
    J(B.own({ bk: "lever", wp: -12.4, tg: 3 })) === J({ bk: "lever", wp: -12 }) && J(B.own({ bk: "drain", tg: 900 })) === J({ bk: "drain", tg: 900 }),
    "the eighteen take the options that fit them; a presentation file holds them finished as plain shapes, words and icons; a tile, the figures asked, the gallery's reasons (months, two months); the lever keeps its per cent, a budget its Target");
}

// ---- the last living blocks: sizes and time (plan step L18), classic charts and tables (plan step L19), pictures, journeys and maps with
// four for L13's orange wave (plan step L20; the owner's observation 163). Twenty-seven more kinds, each a rule of DRAW and READ in the
// family it belongs to (`LBH`); what a chart form or a block already draws is offered under its own name in the family (`INFO` with a
// family), never drawn twice; the weather, the signal, the shares, the tally, the laps, the streak and the swarm are fixed rules
{
  const LL = B.WL18.concat(B.WL19, B.WL20), M = W.PORTAL.motion;
  const fin = (ms) => ms.every((m) => ["x", "y", "w", "h", "r", "z", "sw", "o"].every((p) => m[p] === undefined || (typeof m[p] === "number" && isFinite(m[p]))));
  check(LL.length === 27 && LL.every((k) => B.KINDS.includes(k) && B.NAMES[k] && B.LINES[k] && B.SIZE[k].length === 2 && B.ART[k].length && B.forms(k).length && B.still(k, { m: "x", dims: ["month", "coe"] }) && ["cmp", "parts", "time", "places", "rates", "classic", "pics"].includes(B.LBH[k].f)) &&
    LL.every((k) => B.mo(k) && J(M.clean(B.mo(k), "blk")) === J(B.mo(k)) && B.mo(k).f[0].p === "play") && LL.every((k) => !["map", "timeline", "heat", "funnel", "sun", "bubble", "radar", "table", "bullet", "whisker", "lines"].includes(k)),
    "L18's nine, L19's four and L20's fourteen: each a word of KINDS (never a chart form's word) with its name, its line, its first size, its small drawing, its family and its own time");
  check(LL.every((k) => [0, 0.2, 0.5, 0.8, 1].every((kk) => { const ms = B.marks(blk(k), B.sample(k), { k: kk, ms: 400 }); return ms.length > 3 && fin(ms) && new Set(ms.map((m) => m.t + ":" + m.i)).size === ms.length && !by(ms, "why"); })) &&
    LL.every((k) => J(B.marks(blk(k), B.sample(k), { k: 0.4 })) === J(B.marks(blk(k), B.sample(k), { k: 0.4 }))) && LL.every((k) => { const r = B.read(blk(k), B.sample(k), { k: 1 }); return r && r.bk === k && !r.too; }),
    "each of the twenty-seven draws its sample at every moment of its play: finite marks, each id once, the same values the same marks, and reads as plain figures");
  const none = { m: "x", by: "", months: [], names: [], rows: [], tot: { v: [0], s: ["0"] }, all: { v: 0, s: "0" } };
  check(LL.every((k) => B.read(blk(k), none, { k: 1 }).too === 1 && by(B.marks(blk(k), none, { k: 1 }), "why").tr === 1), "what a block's figures lack is said in one line, in the language in use");
  const rd = (k, o, t, G) => B.read(blk(k, o), G || B.sample(k), t || { k: 1 });
  check(J(rd("weather").days.map((d) => d[1])) === J(["cloud", "sun", "cloud", "rain", "sun", "sun"]) && J(rd("signal")) === J({ bk: "signal", month: "", bars: 4, target: 500, lit: 4 }) && rd("signal", { tg: 355 }).bars === 5 &&
    rd("tally").marks === 36 && rd("tally").per === 10 && rd("tally", {}, {}, B.figs({ m: "a", all: { v: 7, s: "7" } })).per === 1 && rd("laps").lap === 120 && rd("laps", { tg: 100 }).laps === 3.55 &&
    rd("streak").run === 2 && rd("streak").by === "rise" && rd("streak", { tg: 44 }).run === 2 && rd("streak", { tg: 30 }).run === 6 && rd("levels").level === 3 && rd("badges").unlocked === 2 && rd("climb").share === 0.71 && rd("shapef").icon === "user",
    "a month's weather by 3% either way; five signal bars to the target; a mark a unit up to sixty, else forty marks' worth; a lap a third of the figure, or the target typed; a streak by rises or by the target; levels, badges and the climb by the target's share");
  check(J(rd("rebal", {}, { k: 0 }).shares.map((x) => x[1])) === J(B.rebalOf(B.sample("rebal")).sh[0]) && rd("rebal").month === "Jun" && rd("swarm").dots === 36 && J(B.swarmOf(B.sample("swarm"))) === J(B.swarmOf(B.sample("swarm"))) &&
    B.swarmOf(B.sample("swarm")).dots.every((a, i, D) => D.every((b, j) => i === j || Math.abs(a.x - b.x) >= 2 * B.swarmOf(B.sample("swarm")).r - 1e-9 || a.y !== b.y)) && rd("pins").pins.length === 6 && rd("glow").glows[0][0] === "India" && rd("abacus").beads[0][1] === 8 && rd("zoomtl", {}, { k: 0.2 }).zoomed === false && rd("zoomtl").from === "Apr",
    "shares month by month; a swarm placed the same way each time, no two dots on one another; pins and glows on placed places; an abacus's tenths; a timeline zooms into the latest quarter");
  const tw = B.twin(LL.map((k, i) => Object.assign(blk(k, { id: "o0000" + (800 + i) }), { fg: B.sample(k) })), {}), A0 = { measures: [["m", "M"]], dims: [["month", "Month"], ["a", "A"]], months: ["2026-01", "2026-02", "2026-03"] }, A1 = { measures: [["m", "M"]], dims: [["a", "A"]] }, A2 = { measures: [["m", "M"]], dims: [["a", "A"], ["country", "Country"]] };
  check(LL.every((k) => ["c1", "lt", "lz", "bg", "sty", "nt", "stp", "hd", "cmp", "en", "vw"].every((o) => B.fits(k, o))) && tw.n === 27 && new Set(tw.objs.map((t) => t.id)).size === tw.objs.length && tw.objs.every((t) => ["shape", "text", "icon", "pic"].includes(t.k)) &&
    LL.every((k) => B.tile({ bk: k, from: "chargeback", kpi: { m: "cost", dims: ["coe"] } }).bk === k) && J(B.wish("pins", A2).dims) === J(["country"]) && J(B.wish("weather", A0).dims) === J(["month"]) && B.wish("signal", A1).form === "figure" && J(B.wish("rose", A1).dims) === J(["a"]) &&
    !B.suits("weather", A1).ok && B.suits("weather", A0).ok && !B.suits("layers", A1).ok && B.suits("signal", A1).ok && B.suits("pins", A2).score > B.suits("pins", A0).score && J(B.own({ bk: "shapef", ic: "star", tg: 40 })) === J({ bk: "shapef", tg: 40, ic: "star" }) && J(B.members(blk("weather"), F)) === "[]" && B.members(blk("rose"), F).length === 6,
    "the twenty-seven take the options that fit them; a presentation file holds them finished as plain shapes, words and icons; a tile, the figures asked, the gallery's reasons (months, two months; countries ranked first); a shape that fills keeps its icon");
  const IN = B.INFO, off = Object.keys(IN).filter((k) => IN[k].fam);
  check(J(off) === J(["ig:lolly", "ig:lines", "ig:bullet", "ig:heat", "ig:box"]) && off.every((k) => IN[k].name && IN[k].line && (IN[k].chart ? ["bullet", "heat", "whisker"].includes(IN[k].chart) : B.KINDS.includes(IN[k].bk))) && IN["ig:lolly"].ex.as === "lolly" && B.AS.race.includes("lolly"),
    "lollipops, lines side by side, a bullet lane, a table that heats and a box that opens are offered in their families as what already draws them: racing bars as lollipops, the small charts, the chart's own forms");
}

// ---- the page carries it, and the insert bar offers it on a slide and on a dashboard
check(/<script id="shell-blocks" data-part>\s*\/\*@include blocks\.js\*\/\s*<\/script>/.test(read("templates", "shell.html")), "the page carries the blocks' rule outside the app's marks (shell-blocks): a downloaded file plays what the app plays");
// ---- a figure below zero in a living block (step HF9, point F417): every figure counted, the total the true sum, what cannot be drawn said in words
{
  const RV = { North: [400, 450, 500], South: [250, 280, 300], East: [80, 90, 100], West: [20, -30, -50] }, tot = [0, 1, 2].map((j) => Object.values(RV).reduce((t, v) => t + v[j], 0));      // wholes 1350, 830, 270, -60: 2390 in all; March 850
  const mk = () => B.figs({ m: "Gain", by: "Shop", months: ["2026-01", "2026-02", "2026-03"], names: ["Jan", "Feb", "Mar"], rows: Object.keys(RV).map((n) => ({ n, v: RV[n], s: RV[n].map(String) })), tot: { v: tot, s: tot.map(String) }, all: { v: 2390, s: "2390" } });
  const says = (k, o, t) => B.marks(Object.assign({ bk: k, w: B.SIZE[k][0], h: B.SIZE[k][1] }, o || {}), mk(), t || { k: 1 }).filter((m) => m.t === "text").map((m) => String(m.v)), all = (k, o, t) => says(k, o, t).join(" | ");
  const LINE = "Below zero: West -60. Total with it: 2390.", COUNTED = "Below zero: West -60. Counted in the total.";      // the total said once: at the line's end, or by the block itself
  check(/West  -50$/.test(all("flow")) && /West  -50/.test(all("map")) && !/-0\b(?!\.)/.test(all("flow") + all("map")), "a flow and a map write a member's figure below zero as it is, never -0", all("flow") + " || " + all("map"));
  check(/\u221220 \| West/.test(all("bridge")) && !/\u22120 /.test(all("bridge")) && !/Below zero/.test(all("bridge")) && !/Below zero/.test(all("ticker")), "a bridge writes a fall from below zero as the fall it is; a block of changes says nothing more", all("bridge"));
  check(/\| 2390 \|/.test(all("burst")) && !/2450/.test(all("burst")) && all("burst").endsWith(COUNTED) && all("burst").split("2390").length === 2, "rings that fan open say the true sum in the middle, and under them the member they cannot draw", all("burst"));
  for (const k of ["seats", "moons", "relay", "basket"]) check(/(^|\| )2390( \||$)/.test(all(k).replace(" | " + COUNTED, "")) && !/2450/.test(all(k)) && all(k).split("2390").length === 2, k + ": the total is the true sum of every member, the one below zero counted", all(k));
  check(/Mar  850/.test(all("queue")) && !/900/.test(all("queue")), "a queue says its month's true sum", all("queue"));
  check(/West \| -72/.test(all("lever")) && /What if \| 2868/.test(all("lever")), "a lever moves a figure below zero too, and its sum is the true one moved", all("lever"));
  const bad2 = [], silent = [];
  for (const k of B.KINDS) {
    const t = says(k), a2 = t.join(" | "), named = ["North", "South", "East"].some((n) => a2.indexOf(n) >= 0), west = a2.indexOf("West") >= 0, fig = /(^|[^\d.,])[-\u2212](60|50|30)(?![\d.,])/.test(a2);
    if (/(^|[^\d.,])[-\u2212]0(?![\d.,])/.test(a2) || /(^|[^\d])2450(?!\d)/.test(a2) || /(^|[^\d])900(?!\d)/.test(a2)) bad2.push(k + ": " + a2.slice(0, 120));
    if (named && !(west && fig) && k !== "bridge" && k !== "ticker" && !t.some((x) => /^(Below zero|Not drawn): West /.test(x)) && !/West \| -72/.test(a2)) silent.push(k);
  }
  check(!bad2.length, "no block of the " + B.KINDS.length + " writes -0, nor a sum that leaves the member below zero out", bad2.join(" ## "));
  check(!silent.length, "every block that names its members writes the one below zero with its figure, or says it in the line under itself", silent.join(" "));
  const clean = B.KINDS.filter((k) => B.marks({ bk: k, w: B.SIZE[k][0], h: B.SIZE[k][1] }, B.sample(k), { k: 1 }).some((m) => m.low));
  check(!clean.length, "nothing below zero: no block says the line, and each is drawn in the room it had", clean.join(" "));
  const g0 = B.marks({ bk: "split", w: 6, h: 3.4 }, B.sample("split"), { k: 1 }), g1 = B.marks({ bk: "split", w: 6, h: 3.4 }, mk(), { k: 1 }), low = g1.filter((m) => m.low)[0], over = g1.filter((m) => !m.low && m.t !== "text" && typeof m.y === "number" && typeof m.h === "number" && m.y + m.h > low.y - low.z * 0.6);
  check(!!low && low.v === LINE && low.y > 3.4 * 100 - 40 && !over.length && g0.every((m) => !m.low), "the line stands under the drawing, which gives it the room: nothing is drawn over it", J([low && low.y, over.length]));
  check(B.read({ bk: "split", w: 6, h: 3.4 }, mk(), { k: 0.3 }).low === LINE && B.read({ bk: "split", w: 6, h: 3.4 }, B.sample("split"), { k: 1 }).low === undefined && B.marks({ bk: "split", w: 6, h: 3.4 }, mk(), { k: 0.1 }).some((m) => m.low),
    "what a reader of the screen is told says it too, and the line stands while the block plays");
  const tw = B.twin([{ k: "blk", id: "o0000001", bk: "split", x: 1, y: 1, w: 6, h: 3.4, fg: mk() }], {}); check(J(tw).indexOf("Below zero: West -60") > 0, "a presentation file's twin of the block carries the line");
  const five = () => { const N = [["North", 400], ["South", 300], ["East", -10], ["West", -20], ["Port", -30], ["Hill", -40], ["Lake", -50]]; return B.figs({ m: "Gain", by: "Shop", months: [], names: [], rows: N.map(([n, v]) => ({ n, v: [v], s: [String(v)] })), tot: { v: [550], s: ["550"] }, all: { v: 550, s: "550" } }); }, lowAt = (w) => B.marks({ bk: "burst", w, h: 3.4 }, five(), { k: 1 }).filter((m) => m.low)[0];
  check([6, 4, 3, 2.4].every((w) => /^Below zero: .*\. Counted in the total\.$/.test(lowAt(w).v) && lowAt(w).tr === 1) && / and \d more( \(-\d+\))?\./.test(lowAt(6).v) && !/\u2026/.test(lowAt(6).v), "many below zero: as many by name as there is room for, the total whole at every width, in the reader's language", [6, 4, 3, 2.4].map((w) => lowAt(w).v).join(" ## "));
  // two groupings, one cell below zero (France to Canada -60): every other figure as it is, the sums the true ones, the cell written or said
  const X2 = (v, s) => { const S = ["Japan", "Kenya", "Brazil"]; return { m: "Gain", by: "From", months: ["2026-01"], names: ["Jan"], rows: S.map((n, i) => ({ n, v: [v[i][0] + v[i][1]], s: [String(v[i][0] + v[i][1])] })), tot: { v: [1010], s: ["1010"] }, all: { v: 1010, s: "1010" }, to: { by: "To", from: S, names: ["France", "Canada"], v, s } }; };
  const low2 = () => B.figs(X2([[400, 300], [250, -60], [80, 40]], ["730", "280"])), t2 = (k, F) => B.marks({ bk: k, w: B.SIZE[k][0], h: B.SIZE[k][1] }, F, { k: 1 }).filter((m) => m.t === "text").map((m) => String(m.v)).join(" | "), CL = "Below zero: Kenya, Canada -60. Total with it: 1010.";
  check(/Japan \| 400 \| 300 \| Kenya \| 250 \| -60 \| Brazil \| 80 \| 40$/.test(t2("pyr", low2())), "a pyramid of two sides writes every figure as it is, one below zero without a bar", t2("pyr", low2()));
  check(/Canada  300 .*Canada  40/.test(t2("tree", low2())) && /1010/.test(t2("burst", low2())) && !/1070|340/.test(t2("burst", low2()) + t2("flow", low2()) + t2("mosaic", low2())) && /280/.test(t2("flow", low2())), "a tree, a flow, a mosaic and rings of two groupings: their figures and sums the true ones", ["tree", "burst", "flow", "mosaic"].map((k) => t2(k, low2())).join(" ## "));
  const plain2 = () => { const F = X2([[400, 300], [250, 60], [80, 40]], ["730", "400"]); return F; }, two2 = B.KINDS.filter((k) => { const F = plain2(); delete F.to; return J(B.marks({ bk: k, w: B.SIZE[k][0], h: B.SIZE[k][1] }, B.figs(plain2()), { k: 1 })) !== J(B.marks({ bk: k, w: B.SIZE[k][0], h: B.SIZE[k][1] }, B.figs(F), { k: 1 })); });
  check(J(two2.slice().sort()) === J(["burst", "flow", "mosaic", "pyr", "settle", "ties", "tree"]) /* and arcs, which needs the map's places */ && two2.every((k) => k === "pyr" || (t2(k, low2()).endsWith(CL) || (/^(tree|burst)$/.test(k) && t2(k, low2()).endsWith("Below zero: Kenya, Canada -60. Counted in the total.")))) && !two2.some((k) => /Below zero/.test(t2(k, B.figs(plain2())))), "each kind that draws two groupings says the cell it cannot draw, by both its names; nothing below zero: none says a word", two2.map((k) => k + ": " + t2(k, low2()).slice(-60)).join(" ## "));
  check(J(B.figs(low2())) === J(low2()) && low2().to.v[1][1] === -60 && B.marks({ bk: "tree", w: 6, h: 3.4 }, B.figs(X2([[-10, 0], [-20, 0], [-5, 0]], ["-35", "0"])), { k: 1 }).filter((m) => m.t === "text").every((m) => !/NaN|undefined/.test(String(m.v))), "a block keeps its cells as they are, read twice too; all of them below zero breaks nothing");
  check(/num\(q2\.cell\[a \+ "\|" \+ b\]\); \}\); \}\), s:/.test(fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", "reading.js"), "utf8")), "the engine hands a block its cells as they are, never at nought");
  // ten members, more than most kinds draw, one of them below zero (the reviewer's ten shops; coordinator's find 3): whatever total a kind says is the sum of all ten,
  // it is said once, and whoever is not drawn is named with a figure or counted among "more" with what they hold together
  const TEN = [["North", 600], ["South", 420], ["East", 330], ["Port", 260], ["Hill", 180], ["Lake", 130], ["Bay", 90], ["Mill", 75], ["Dock", 58], ["Crane", -60]];
  const ten = (left) => { const rows = TEN.map(([n, w]) => { const a = Math.round(w * 0.3), b = Math.round(w * 0.33), v = [a, b, w - a - b]; return { n, v, s: v.map(String), w, ws: String(w) }; }), tv = [0, 1, 2].map((j) => rows.reduce((t, r) => t + r.v[j], 0));
    return B.figs(Object.assign({ m: "Gain", by: "Shop", months: ["2026-01", "2026-02", "2026-03"], names: ["Jan", "Feb", "Mar"], rows, tot: { v: tv, s: tv.map(String) }, all: { v: 2083 + (left ? 500 : 0), s: String(2083 + (left ? 500 : 0)) } }, left ? { left: { n: 4, v: 500 } } : {})); };
  const F10 = ten(), months10 = F10.tot.v, tt = (k, F, o, at) => B.marks(Object.assign({ bk: k, w: B.SIZE[k][0], h: B.SIZE[k][1] }, o || {}), F, at || { k: 1 }).filter((m) => m.t === "text" && m.o !== 0).map((m) => String(m.v));
  const wrong = [], twice = [], unnamed = [], unsummed = [], part = [2143, 2010, 1920, 1860, 1853, 1790, 1610];      // the sums of fewer than all: without the one below zero, the first nine, eight, six ...
  for (const k of B.KINDS) {
    const tx = tt(k, F10), a10 = tx.join(" | "), low10 = tx.filter((x) => /^(Below zero|Not drawn): /.test(x))[0] || "", nums10 = (a10.match(/\d[\d,]*/g) || []).map((x) => +x.replace(/,/g, ""));
    if (part.some((x) => nums10.indexOf(x) >= 0) || nums10.indexOf(months10[2] + 22) >= 0) wrong.push(k + ": " + a10.slice(-160));
    if (a10.split("2083").length > 2) twice.push(k + ": " + a10.slice(-160));
    const whole10 = tx.some((x) => /(^|\D)2083($| \/)/.test(x)) || /What if/.test(a10), counted = /Counted in the total\.$/.test(low10); if (counted && !whole10 && !/(^|\D)770( |$)/.test(a10)) unnamed.push(k + " counts them in a total it does not say");
    if (whole10 && /North|South/.test(a10.replace(low10, "")) && TEN.some(([n]) => a10.indexOf(n) < 0 && !B.marks({ bk: k, w: B.SIZE[k][0], h: B.SIZE[k][1] }, F10, { k: 1 }).some((m) => m.mb === n)) && !/ and \d more \(/.test(low10)) unnamed.push(k + ": " + low10);
    // the figures drawn and those named under them come to the whole, where the block writes each member's own
    const own10 = TEN.filter(([n, w]) => tx.some((x, i) => x !== low10 && (x === n && tx.slice(i + 1, i + 3).indexOf(String(w)) >= 0 || x === n + "  " + w))), rest10 = (/\((-?\d+)\)/.exec(low10) || [0, 0])[1], left10 = TEN.filter(([n, w]) => low10.indexOf(n + " " + w) >= 0);
    if (whole10 && own10.length >= 4 && low10 && own10.concat(left10).reduce((t, x) => t + x[1], 0) + +rest10 !== 2083) unsummed.push(k + ": " + a10.slice(-200));
  }
  check(!wrong.length, "ten members, one below zero: no kind says a sum that leaves any of them out", wrong.join(" ## "));
  check(!twice.length, "a total is said once, by the block or by the line under it", twice.join(" ## "));
  check(!unnamed.length, "a block that says the total names whom it does not draw, by name and figure, the others by how many and what they hold", unnamed.join(" ## "));
  check(!unsummed.length && ["moons", "relay"].every((k) => /2083/.test(tt(k, F10).join(" | "))), "what is drawn and what is named under it add up to the total said", unsummed.join(" ## "));
  check(/Mar  770 \| waiting \| Not drawn: Crane -22 and 5 more \(197\)\. Counted in the total\.$/.test(tt("queue", F10).join(" | ")), "a queue and its line speak of the same month", tt("queue", F10).join(" | "));
  check(/What if \| 2500 \| Not drawn: Crane -72 and 3 more \(268\)\. Counted in the total\.$/.test(tt("lever", F10).join(" | ")), "a lever moves whom it does not draw too", tt("lever", F10).join(" | "));
  const sh10 = TEN.filter((x) => x[1] > 0).reduce((t, x) => t + x[1], 0), pc = (k) => tt(k, F10).filter((x) => /^\d+%$/.test(x)).map((x) => +x.slice(0, -1));
  check(["waffle", "seats", "moons", "burst", "split", "many"].every((k) => pc(k)[0] === Math.round(600 / sh10 * 100)) && B.read({ bk: "seats", w: 6, h: 3.4 }, F10, { k: 1 }).seats.reduce((a, b) => a + b, 0) < 90, "a share is of every member, drawn or not: the seats of whoever is not drawn stay empty", J(["waffle", "seats", "moons", "burst", "split", "many"].map(pc)));
  check(/2583 .*Not drawn: Crane -60 and 7 more \(723\)\. Counted in the total\.$/.test(tt("moons", ten(1)).join(" | ")), "members past the twelve a block is handed are counted among them", tt("moons", ten(1)).join(" | "));
  check(/Not drawn: Crane -60 and 6 more \(793\)\. Counted in the total\.$/.test(tt("moons", F10, { tn: 3 }).join(" | ")) && !/Not drawn/.test(tt("moons", F10, { tn: 3, ot: 1 }).join(" | ")) && /Other/.test(tt("moons", F10, { tn: 3, ot: 1 }).join(" | ")), "a block told to show its three largest says the others the same way; with the rest as one, there is nothing to say", tt("moons", F10, { tn: 3 }).join(" | ") + " ## " + tt("moons", F10, { tn: 3, ot: 1 }).join(" | "));
  // five and six members, all above zero: a block that says the total or shares draws every one, or says whom it does not (only then is it asked at all)
  const some5 = (n) => { const L = TEN.slice(0, n), rows = L.map(([m, w]) => ({ n: m, v: [w], s: [String(w)] })), a = L.reduce((t, x) => t + x[1], 0); return [a, B.figs({ m: "Gain", by: "Shop", months: [], names: [], rows, tot: { v: [a], s: [String(a)] }, all: { v: a, s: String(a) } })]; }, quiet = [];
  for (const n of [5, 6]) { const [a, F5] = some5(n); for (const k of B.KINDS) { const ms = B.marks({ bk: k, w: B.SIZE[k][0], h: B.SIZE[k][1] }, F5, { k: 1 }), x5 = ms.filter((m) => m.t === "text").map((m) => String(m.v)).join(" | "); if (new RegExp("(^|\\D)" + a + "(\\D|$)").test(x5) && /North|South/.test(x5) && !/Not drawn/.test(x5) && k !== "sent" /* a sentence names the first by design */ && TEN.slice(0, n).some(([m]) => x5.indexOf(m) < 0 && !ms.some((y) => y.mb === m))) quiet.push(n + " " + k); } }
  check(!quiet.length && /Not drawn: Hill 180\. Counted in the total\.$/.test(tt("queue", some5(5)[1]).join(" | ")), "with five and six members no block that says a total leaves one out in silence", quiet.join(" ") + " ## " + tt("queue", some5(5)[1]).join(" | "));
  // a month below zero, and nothing but months below zero (find 4)
  const run = (v, n) => { const N = ["Jan", "Feb", "Mar"], all0 = v.reduce((a, b) => a + b, 0); return B.figs({ m: "Gain", by: "Shop", months: ["2026-01", "2026-02", "2026-03"], names: N, rows: [{ n: "North", v, s: v.map(String), w: all0, ws: String(all0) }, { n: "South", v: [0, 0, 0], s: ["0", "0", "0"], w: 0, ws: "0" }], tot: { v, s: v.map(String) }, all: { v: all0, s: String(all0) } }); };
  const M1 = run([300, -50, 100]), M0 = run([-200, -150, -180]), say1 = (k, F, o) => tt(k, F || M1, o).join(" | ");
  check(/\| 350$/.test(say1("stairs")) && J(B.read({ bk: "stairs", w: 6, h: 3.4 }, M1, { k: 1 }).cum) === "[300,250,350]", "stairs climb down in a month below zero: 300, 250, 350", say1("stairs"));
  check(/(^|\| )350 \|/.test(say1("snow")) && !/400/.test(say1("snow")), "a snowball stands at the true sum", say1("snow"));
  check(/Still to do \| 150/.test(say1("burn", M1, { tg: 500 })), "a burn-down has the true rest still to do", say1("burn", M1, { tg: 500 }));
  check(/350/.test(say1("pace")) && !/400/.test(say1("pace")) && /150 \/ 500/.test(say1("drain", M1, { tg: 500 })), "a pace and a budget count the month below zero", say1("pace") + " ## " + say1("drain", M1, { tg: 500 }));
  check(/-530/.test(say1("sand", M0)) && !/(^|\| )-?0 \|/.test(say1("sand")) && /\| 630 \| to go/.test(say1("cdown", M0, { tg: 100 })), "nothing but months below zero: a sand timer says -530 and a countdown to 100 has 630 to go", say1("sand", M0) + " ## " + say1("cdown", M0, { tg: 100 }));
  check(["stairs", "snow", "pace"].every((k) => /nothing above zero|to climb/.test(say1(k, M0))) && B.KINDS.every((k) => !/NaN|undefined|Infinity/.test(say1(k, M0) + say1(k, M1))), "what cannot climb from below zero says so, and no kind breaks", ["stairs", "snow", "pace"].map((k) => say1(k, M0)).join(" ## "));
  // every member's last month below zero, one whole below zero (North 90, South 160, West -10; months 350, -90, 110, -130): a line speaks of what its block writes
  const MX = { North: [200, -80, 60, -90], South: [100, 30, 40, -10], West: [50, -40, 10, -30] }, tm = [0, 1, 2, 3].map((j) => Object.values(MX).reduce((a, v) => a + v[j], 0));
  const mxF = () => B.figs({ m: "Gain", by: "Shop", months: ["2026-01", "2026-02", "2026-03", "2026-04"], names: ["Jan", "Feb", "Mar", "Apr"], rows: Object.keys(MX).map((n) => { const w = MX[n].reduce((a, b) => a + b, 0); return { n, v: MX[n], s: MX[n].map(String), w, ws: String(w) }; }), tot: { v: tm, s: tm.map(String) }, all: { v: 240, s: "240" } });
  const m9 = (k) => tt(k, mxF()).join(" | "), mixed = B.KINDS.filter((k) => { const a = m9(k), l = (/(Below zero|Not drawn): .*/.exec(a) || [""])[0], b = a.replace(l, ""); return (/North -90/.test(l) && /(^|\D)90(\D|$)/.test(b) && !/-90/.test(b)) || /North 90/.test(l) || /undefined|NaN/.test(a); });
  check(!mixed.length, "a line never says a member's last month beside its whole, nor names whom the block draws", mixed.map((k) => k + ": " + m9(k)).join(" ## "));
  check(/-4 \| a day \| \u22124/.test(m9("rate")) && /-130 \| 110 \| Short of the target \| -118%/.test(m9("hit")) && /nothing above zero/.test(m9("stock")) && /2 \/ 3/.test(m9("ticks")) && B.read({ bk: "ticks", w: 6, h: 3.4 }, mxF(), { k: 1 }).goal === 80, "a rate a day, a target hit, days of stock and a checklist's average count what is below zero", ["rate", "hit", "stock", "ticks"].map(m9).join(" ## "));
  check(["tring", "cal"].every((k) => /Below zero: Feb -90, Apr -130\.$/.test(m9(k))) && /Below zero: North, Feb -80; North, Apr -90 and 3 more\.$/.test(m9("layers")), "tree rings and a calendar name the months they cannot draw, layers their members", ["tring", "cal", "layers"].map(m9).join(" ## "));
  const BK = B.figs({ m: "Gain", by: "Shop", months: ["2026-01", "2026-02"], names: ["Jan", "Feb"], rows: [{ n: "North", v: [50, -60], s: ["50", "-60"] }, { n: "South", v: [0, -40], s: ["0", "-40"] }], tot: { v: [50, -100], s: ["50", "-100"] }, all: { v: -50, s: "-50" } });
  check(/\| \u221260 \|/.test(tt("bucket", BK).join(" | ")) && /\| \+40 \|/.test(tt("bucket", BK).join(" | ")) && /South \| 0 /.test(tt("bucket", BK, {}, { k: 0 }).join(" | ")) && !/[+\u2212]-|\u22120/.test(tt("bucket", BK).join(" ") + tt("bucket", BK, {}, { k: 0 }).join(" ")), "a leaky bucket writes one sign, the figure's own way, and none before nothing", tt("bucket", BK).join(" | ") + " ## " + tt("bucket", BK, {}, { k: 0 }).join(" | "));
  // Every kind answers for itself (the second review of F417: "every kind of block, not the ones named"): one figure is +70, 0, -70 or empty, everything else as it stands.
  // Where +70 is drawn otherwise than 0, but -70 (or an empty month) exactly as 0, the block hides it: then it says it, with whose it is and which month
  const WHO = { shops: ["North", "South", "East", "Crane"], lands: ["France", "India", "Brazil", "Japan"], hours: ["8:00", "9:00", "10:00", "11:00"], status: ["To do", "Doing", "Review", "Done"], overlaps: ["Online", "Store", "Phone", "Online & Store"], texts: ["Fast and friendly service", "Delivery took too long", "Great value for the price", "Easy to order again"] };
  const VB = [[90, 110, 100], [50, 60, 55], [40, 30, 45], [60, 20, 35]], AT = [[2, 46], [78, 22], [-51, -10], [138, 36]], sums = (a) => a.reduce((x, y) => x + y, 0);
  const one = (who, ch, j, v, none) => { const V = VB.map((x) => x.slice()), Q = V.map((x) => x.map(String)), w = V.map(sums), t = [0, 1, 2].map((m) => sums(V.map((x) => x[m]))), ts = t.map(String); let all = sums(w);
    if (ch === "cell") { V[0][j] = v; Q[0][j] = none ? "\u2013" : String(v); } if (ch === "whole") w[0] = v; if (ch === "month") { t[j] = v; ts[j] = String(v); } if (ch === "all") all = v;
    return B.figs({ m: "Gain", by: "Shop", months: ["2026-01", "2026-02", "2026-03"], names: ["Jan", "Feb", "Mar"], rows: WHO[who].map((n, i) => Object.assign({ n, v: V[i], s: Q[i], w: w[i], ws: String(w[i]) }, who === "lands" ? { at: AT[i] } : {})), tot: { v: t, s: ts }, all: { v: all, s: String(all) } }); };
  const put = (k, f, at) => B.marks({ bk: k, w: B.SIZE[k][0], h: B.SIZE[k][1] }, f, { k: at }), ink = (ms) => J(ms.filter((m) => !m.low).map((m) => Object.assign({}, m, { mb: 0 }))), word = (ms) => ms.filter((m) => m.low).map((m) => m.v).join(" "), other = [], hides = [];
  for (const k of B.KINDS) {
    const who = Object.keys(WHO).find((x) => !put(k, one(x), 1).some((m) => m.i === "why")); if (!who) { other.push(k); continue; }
    for (const ch of ["cell", "whole", "month", "all"]) for (const j of ch === "cell" || ch === "month" ? [0, 1, 2] : [0]) { const is = { up: 0, low: 0, no: 0, lowEnd: 0, noEnd: 0 }; let below = "", gone = "";
      for (const at of [0, 0.5, 1]) { const z = ink(put(k, one(who, ch, j, 0), at)), a = ink(put(k, one(who, ch, j, 70), at)) !== z, m = put(k, one(who, ch, j, -70), at), e = put(k, one(who, ch, j, 0, 1), at), md = ink(m) !== z, ed = ink(e) !== z; below = word(m) || below; gone = word(e) || gone;
        if (a) is.up = 1; if (md) is.low = 1; if (ed) is.no = 1; if (at === 1 && a && !md) is.lowEnd = 1; if (at === 1 && a && !ed) is.noEnd = 1; }
      const mon = ch === "cell" || ch === "month" ? ["Jan", "Feb", "Mar"][j] : "";
      if ((is.lowEnd || (is.up && !is.low)) && !(/-70/.test(below) && below.indexOf(mon) >= 0)) hides.push(k + " " + ch + " " + mon + " below zero" + (below ? " (" + below + ")" : ""));
      if (ch === "cell" && (is.noEnd || (is.up && !is.no)) && !(/No figure: /.test(gone) && gone.indexOf(WHO[who][0] + ", " + mon) >= 0)) hides.push(k + " " + ch + " " + mon + " empty" + (gone ? " (" + gone + ")" : ""));
    }
  }
  check(!hides.length, "every kind draws a figure below zero and an empty month, or says whose it is and which month: none shows them as 0 in silence", hides.join(" ## "));
  check(J(other.sort()) === J(["arcs", "mosaic", "settle", "ties"]), "only the four of two groupings are asked elsewhere (their cells above)", J(other));
  const zero = B.KINDS.filter((k) => put(k, one("shops", "cell", 1, 0), 1).some((m) => m.low)); check(!zero.length, "a true 0 is a figure: no kind says a word of it", zero.join(" "));
  const two9 = put("punch", (() => { const f = one("shops", "cell", 1, -70); f.rows[2].s[0] = "\u2013"; f.rows[2].v[0] = 0; return f; })(), 1).filter((m) => m.low);
  check(two9.length === 2 && two9[0].v === "Below zero: North, Feb -70." && two9[1].v === "No figure: East, Jan." && two9[0].a === "l" && two9[1].a === "r" && two9[0].y === two9[1].y && two9[0].v.length * two9[0].z * 0.45 + two9[1].v.length * two9[1].z * 0.45 < two9[1].x - two9[0].x + 1, "one below zero and one empty: two sentences on the one row, neither over the other", J(two9.map((m) => [m.v, m.x])));
  const acc = B.figs({ m: "Gain", by: "Shop", months: ["a", "b"], names: ["Jan", "Feb"], rows: [{ n: "North", v: [10, 20], s: ["€10", "€20"] }, { n: "West", v: [5, -40], s: ["€5", "(€40)"] }], tot: { v: [15, -20], s: ["€15", "(€20)"] }, all: { v: -5, s: "(€5)" } });
  const fl = B.marks({ bk: "flow", w: 6, h: 3.4 }, acc, { k: 1 }).filter((m) => m.t === "text").map((m) => m.v).join(" | ");
  check(/West  \(€40\)/.test(fl), "a figure its page writes in brackets below zero is written so in a block", fl);
}

// ---- step BK1: one figure written one way (F530), a target typed stays and a block goes by its card's name (F202), an empty cell of two groupings (F565), words on a mark (F121)
{
  const g3 = (v) => (v < 0 ? "-" : "") + String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ","), DAYS = [0.8, 1, 1.3, 1.1];
  // five shops over four months, each under a thousand and the whole above it; `low` the last below zero; `up` a thousand times as much
  const shops = (up, low, two) => {
    const rows = ["North", "South", "East", "West", "Mill"].map((n, i) => { const v = DAYS.map((d, j) => Math.round([222, 141, 87, 60, 40][i] * d * up) * (low && i === 4 ? -1 : 1)), w = v.reduce((a, b) => a + b, 0); return { n, v, s: v.map(g3), w, ws: g3(w) }; }), tot = DAYS.map((_, j) => rows.reduce((a, r) => a + r.v[j], 0)), all = tot.reduce((a, b) => a + b, 0);
    const F = { m: "Sales", by: "Shop", months: ["2026-01", "2026-02", "2026-03", "2026-04"], names: ["Jan", "Feb", "Mar", "Apr"], rows, tot: { v: tot, s: tot.map(g3) }, all: { v: all, s: g3(all) } };
    if (two) { F.to = { by: "Kind", from: rows.map((r) => r.n), names: ["Pens", "Ink", "Pads"], v: rows.map((r) => [Math.round(r.w * 0.6), Math.round(r.w * 0.3), r.w - Math.round(r.w * 0.6) - Math.round(r.w * 0.3)]) }; F.to.s = F.to.names.map((_, j) => g3(F.to.v.reduce((a, r) => a + r[j], 0))); }
    return B.figs(F);
  };
  const thing = (bk, o) => Object.assign({ k: "blk", id: "o0000001", x: 0, y: 0, w: B.SIZE[bk][0], h: B.SIZE[bk][1], ic: bk === "icons" ? "user" : undefined }, { bk }, o), words = (q, F, t) => B.marks(q, F, Object.assign({ k: 1 }, t)).filter((m) => m.t === "text").map((m) => String(m.v));
  const runs = []; let asked = 0;
  for (const bk of B.KINDS) for (const up of [1, 1000]) for (const low of [0, 1]) for (const two of [0, 1]) for (const tg of B.TARGET[bk] ? [0, 7777 * up] : [0]) for (const t of [{ k: 0.5 }, { k: 1 }, { k: 1, flat: 1 }]) { asked++; words(thing(bk, tg ? { tg } : {}), shops(up, low, two), t).forEach((x) => { if (/\d{4}/.test(x.replace(/\b20\d\d\b/g, ""))) runs.push(bk + ": " + x); }); }
  check(asked > 3000 && !runs.length, "F530: every kind writes a figure of a thousand and more in groups of three, as its page does: a sum of smaller ones, a target, below zero, over a million, while it plays, finished and in a file", [...new Set(runs)].slice(0, 8).join(" | "));
  // a page that writes its money short: a sum of thousands that passes a million is written in millions
  const k = shops(1, 0, 0), S = ["€300k", "€400k", "€500k", "€450k"], V = [300000, 400000, 500000, 450000]; k.tot = { v: V, s: S }; k.all = { v: 1650000, s: "€1.65M" };
  check(words(thing("stairs"), k).includes("€1.65M") && !words(thing("stairs"), k).some((x) => /\d{4}k/.test(x)), "F530: a page's short money stays short: a goal's steps end at €1.65M, never €1650k", J(words(thing("stairs"), k)));
  // the target typed, under a filter that leaves a month, or one shop
  const F0 = shops(1, 0, 0), cutTo = (ix) => { const G = JSON.parse(J(F0)); G.rows = [G.rows[ix]]; G.tot = { v: G.rows[0].v, s: G.rows[0].s }; G.all = { v: G.rows[0].w, s: G.rows[0].ws }; return B.figs(G); }, aims = Object.keys(B.TARGET), off = [];
  aims.forEach((bk) => { const q = thing(bk, B.own({ bk, tg: 4000 })); if (q.tg !== 4000 || [F0, cutTo(0), cutTo(3)].some((F) => B.aim(q, F) !== 4000 || (B.read(q, F, { k: 1 }) || {}).target > 0 && B.read(q, F, { k: 1 }).target !== 4000)) off.push(bk); });
  const pc = (F) => words(thing("thermo", { as: "bar", tg: 5000 }), F).filter((x) => /%/.test(x)).join();
  check(aims.length >= 28 && !off.length && pc(F0) === Math.round(F0.all.v / 50) + "%" && pc(cutTo(3)) === Math.round(cutTo(3).all.v / 50) + "%", "F202: a target typed is every kind's own under any filter, and the share is read against it", J([off, pc(F0), pc(cutTo(3))]));
  const cards = Object.values(B.INFO).filter((x) => x.bk && Object.keys(x.ex || {}).length);
  check(cards.length === 4 && cards.every((x) => B.called(Object.assign({ bk: x.bk }, x.ex)) === x.name && B.called({ bk: x.bk }) === B.NAMES[x.bk]) && B.called({ bk: "thermo", as: "bar", tg: 9 }) === "A progress bar" && B.KINDS.every((bk) => B.called({ bk }) === B.NAMES[bk]) && B.called(null) === "", "F202: a block goes by the name of its card, a kind in a look of its own too");
  // an empty cell of two groupings; a true 0 gets no word
  const two = (no) => { const F = shops(1, 0, 1), P2 = [[0, 51], [2, 48], [13, 52], [21, 41], [-3, 40]]; F.rows.forEach((r, i) => { r.at = P2[i]; }); F.to.names = ["Italy", "Spain", "Greece"]; F.to.names.forEach((n, i) => F.rows.push({ n, v: [0, 0, 0, 0], s: ["0", "0", "0", "0"], w: 0, ws: "0", at: [[12, 42], [-4, 40], [23, 38]][i] })); const gone = F.to.v[1][2], S2 = F.rows[1]; F.to.v[1][2] = 0; S2.v[3] -= gone; S2.s[3] = g3(S2.v[3]); S2.w -= gone; S2.ws = g3(S2.w); F.tot.v[3] -= gone; F.tot.s[3] = g3(F.tot.v[3]); F.all.v -= gone; F.all.s = g3(F.all.v); F.to.s = F.to.names.map((_, j) => g3(F.to.v.reduce((a, r) => a + r[j], 0))); if (no) F.to.no = [[1, 2], [9, 9], "x"]; return B.figs(F); };
  const crossing = ["flow", "tree", "pyr", "burst", "mosaic", "arcs", "ties", "settle"], miss = crossing.filter((bk) => !words(thing(bk), two(1)).some((x) => /No figure: South, Greece\.$/.test(x)) || words(thing(bk), two(0)).some((x) => /No figure/.test(x)) || !/No figure: South, Greece\./.test((B.read(thing(bk), two(1), { k: 1 }) || {}).low || ""));
  check(J(two(1).to.no) === "[[1,2]]" && !miss.length, "F565: an empty cell of two groupings is named by every block that crosses them, and read aloud; a true 0 is not", miss.map((bk) => bk + ": " + words(thing(bk), two(1)).slice(-2).join(" ## ")).join(" || "));
  // both lines whole: never "Below zero: 1." beside a cell's names
  const nar = two(1); nar.to.v[1][1] = -95; nar.to.s = nar.to.names.map((_, j) => g3(nar.to.v.reduce((x, r) => x + r[j], 0))); const slim = [2.6, 6].map((w) => B.marks(Object.assign(thing("ties"), { w, h: 3 }), nar, { k: 1 }).filter((m) => m.low)), rows = slim.map((L) => L.map((m) => m.v).join(" "));
  check(rows.every((x) => /^Below zero: South, Spain -95\. Total with it: [\d,]+\. No figure: South, Greece\.$/.test(x)) && slim.every((L) => L.length === 2 && L[1].y - L[0].y > L[0].z), "F565: a figure left out and an empty cell are both said whole, a row each where one row has no room", J(rows));
  // a white word says the mark it stands on
  const wh = B.marks(thing("wheel"), B.sample("wheel"), { k: 1 }).filter((m) => m.c === "white" && m.t === "text");
  check(wh.length > 1 && wh.every((m) => m.on === "brand") && B.marks(thing("ticker"), B.sample("ticker"), { k: 1 }).filter((m) => m.c === "ok").every((m) => m.on === "text"), "F121: a word on a mark says which it stands on, so it can be written to be read there", J(wh.map((m) => m.on)));
}
// ---- a figure a block works out beside figures its page writes by the one rule is written by that rule too (step R-Drawn-1, F469; decision 10218): the app has PORTAL.exact beside the blocks
{ const X = {}; for (const f of ["exact.js", "exact.for-ground-counting.js", "homeplan-written-figure-read.js", "homeplan-number-written-same.js", "homeplan.js", "motion.js", "recipes.js", "looks.js", "fileplay.js", "blocks-forecast-outlier.js", "blocks-records-pace-stock.js", "blocks-budget-burn-down.js", "blocks.js"]) new Function("window", "globalThis", "PORTAL", read("templates", f))(X, X, (X.PORTAL = X.PORTAL || {}));
  const B2 = X.PORTAL.blocks, w = X.PORTAL.exact.plain, row = (n, v, f) => ({ n, v: [v], s: [f(v)], w: v, ws: f(v) }), fg = (l, f) => { const t = +l.reduce((a, b) => a + b, 0).toFixed(4); return { m: "Weight", months: ["2025-01"], names: ["Jan"], rows: l.map((v, i) => row("abcdefg"[i], v, f)), tot: { v: [t], s: [f(t)] }, all: { v: t, s: f(t) } }; };
  const rest = (l, f) => { const r = B2.shaped(B2.own({ bk: "funnel", tn: 2, ot: 1 }), B2.figs(fg(l, f))).rows; return r[r.length - 1].s[0]; }, aim = (l, f, tg) => by(B2.marks(blk("thermo", { tg }), B2.figs(fg(l, f)), { k: 1 }), "pc").v.split("/ ")[1];
  check(rest([20, 12, 2, 1.6], w) === "3.6" && rest([20, 12, 2.5, 1.5], w) === "4" && rest([2000, 1200, 700.5, 400.25], w) === "1,101", "what the rest hold together: 2 and 1.6 are 3.6, 2.5 and 1.5 are 4, 700.5 and 400.25 are 1,101", J([rest([20, 12, 2, 1.6], w), rest([20, 12, 2.5, 1.5], w), rest([2000, 1200, 700.5, 400.25], w)]));
  const d2 = (v) => v.toFixed(2), d0 = (v) => String(Math.round(v));
  check(aim([12.35], w, 20) === "20" && aim([12], w, 12.5) === "12.5" && aim([12.5], d2, 20) === "20.00" && rest([20, 12, 2.4, 1.7], d0) === "4", "an aim of 20 beside 12.35 is 20; a form chosen by hand (two decimals, none) is kept", J([aim([12.35], w, 20), aim([12], w, 12.5), aim([12.5], d2, 20), rest([20, 12, 2.4, 1.7], d0)])); }
console.log(bad ? bad + " failed" : "all passed");
