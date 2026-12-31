// A dashboard's tiles asked as things (templates/views/lib/widgets/dmove.js, PORTAL.dmove; plan step OL-3, the owner's observations
// 247, 253, 274 and 288): what a tile is for the engines, what it may keep (by the motion engine's and the recipes' own cleaners),
// the tile as a thing, the connectors as values and where one lies on the tiles' boxes (the canvas's own rule; down the margin on a
// phone), a step's stop on a page. Pure: read here in Node with the engines it asks. Run by tests/test_dmove.py.
//   node tools/check-dmove.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { load } from "./check-canvas.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !extra ? "" : "  (" + extra + ")")); };
globalThis.PORTAL = globalThis.PORTAL || {};
new Function("window", fs.readFileSync(path.join(ROOT, "templates", "homeplan.js"), "utf8"))(globalThis);
for (const f of ["motion.js", "recipes.js", "looks.js", "spotlight.js"]) new Function("window", fs.readFileSync(path.join(ROOT, "templates", f), "utf8"))(globalThis);
const C = load(); globalThis.PORTAL.canvas = globalThis.PORTAL.canvas || C;
const W = (f) => fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", f), "utf8");
new Function("PORTAL", W("cards.js"))(globalThis.PORTAL); new Function("PORTAL", W("dmove.js"))(globalThis.PORTAL);
const D = globalThis.PORTAL.dmove, M = globalThis.PORTAL.motion, R = globalThis.PORTAL.recipes, J = (x) => JSON.stringify(x);
const src = W("dmove.js");

// 1. what a tile is
const chart = { id: "k1", type: "kpi", form: "bars", m: "cost", dims: ["team"] }, fig = { id: "k2", type: "kpi", form: "kpi", m: "cost" }, words = { id: "k3", type: "kpi", form: "text", kind: "text", ob: { k: "text", paras: [{ t: "Total 120" }], f: { pt: 18 } } };
const shape = { id: "k4", type: "kpi", form: "text", kind: "shape", ob: { k: "shape", p: "rect", f: { fill: "brand" } } }, far = { id: "k5", type: "far", from: "people", kpi: { form: "bars", m: "n" } }, place = { id: "k6", type: "kpi", form: "text", kind: "chart" };
check(D.kind(chart) === "chart" && D.kind(words) === "text" && D.kind(shape) === "shape" && D.kind(far) === "chart" && D.kind(place) === "" && D.kind(null) === "",
  "a tile is the kind of thing it holds, a chart of the one engine a chart; a place kept follows nothing", J([chart, fig, words, shape, far, place].map(D.kind)));
check(D.enterKind === undefined && D.stop === undefined,
  "step AF-A (audit AU2 F14): enterKind and stop, which nothing called, are deleted from PORTAL.dmove");

// 2. what a tile may keep: the engines' own cleaners
const mo = { by: { d: "time", how: "in", s: 0.6 }, f: [{ p: "fade", a: 0, b: 100 }, { p: "pt", a: 10, b: 20 }, { p: "x", a: 0, b: 999 }], html: "<b>" };
const cChart = D.clean(Object.assign({}, chart, { mo })), cWords = D.clean(Object.assign({}, words, { mo }));
check(J(cChart.mo) === J(M.clean(mo, "chart", { figure: 0, chart: 1, breathe: 0 })) && J(cWords.mo) === J(M.clean(mo, "text", { figure: 1, chart: 1, breathe: 0 })) && cChart.mo.f.every((f) => f.p !== "pt") && cWords.mo.f.some((f) => f.p === "pt"),
  "a tile's motion is cleaned by the motion engine for the kind it is (a chart takes no text size, a text does)", J(cChart));
const rc = [{ id: "r1", w: "click", t: "grow", v: 120 }, { id: "r2", w: "over", t: "eval", v: 1 }];
check(J(D.clean(Object.assign({}, shape, { rc })).rc) === J(R.clean(rc, "shape", { figure: 0, id: "k4" })) && !D.clean(Object.assign({}, place, { mo, rc })).mo,
  "its recipes by the recipes' own cleaner; a place kept keeps none");
check(!/function (ease|mix|state|wear)\b/.test(src) && !/requestAnimationFrame|document\.|window\.|querySelector|Date\.now|Math\.random/.test(src),
  "no rule of motion of its own, and pure: no page, no element, no clock");

// 3. the tile as a thing
const boxes = { k1: { x: 0, y: 0, w: 480, h: 288 }, k3: { x: 496, y: 0, w: 240, h: 96 }, k4: { x: 0, y: 304, w: 192, h: 192 } };
const th = D.things([Object.assign({}, chart, { mo }), words, shape, Object.assign({}, far, { hide: 1 }), place], boxes, { view: "chargeback" });
check(th.length === 3 && J(th.map((q) => [q.id, q.k, q.x, q.y, q.w, q.h])) === J([["k1", "chart", 0, 0, 5, 3], ["k3", "text", 5.17, 0, 2.5, 1], ["k4", "shape", 0, 3.17, 2, 2]]) && !th[0].kpi && th[1].paras && th[2].p === "rect",
  "every shown tile with a box is a thing in inches; a text says its words, a shape its form", J(th));
const st = M.state(th, { ctl: {}, k: {}, ptr: null, ms: 300, from: { k1: 0 }, play: {} }, {});
check(st.things.k1 && st.things.k1.op > 0 && st.things.k1.op < 100, "the motion engine answers for a tile as for a slide's thing", J(st.things));
const st2 = M.state(th, { ctl: {}, k: {}, ptr: null, ms: 5000, from: { k1: 5000 }, play: {} }, {}), st3 = M.state(th, { ctl: {}, k: {}, ptr: null, ms: 5000, play: {} }, {});
check(st2.things.k1.op === 0 && st3.things.k1.op === 100, "a tile's own beginning (`drive.from`): not seen yet it stands at its start, however long the page has been open", J([st2.things.k1, st3.things.k1]));
const rs = R.state([{ id: "k4", k: "shape", x: 0, y: 0, w: 2, h: 2, rc: R.clean([{ id: "r1", w: "in", t: "fade", io: "in", s: 1 }], "shape", {}) }], { ms: 4000, from: { k4: 3500 }, fired: {}, ended: {}, k: {}, drag: {} }, {});
check(rs.keys["k4:r1"] && Math.abs(rs.keys["k4:r1"].k - 0.5) < 0.01, "a recipe \"as it comes in\" counts from the tile's own beginning too", J(rs.keys));

// 4. connectors as values
const arr = { items: [chart, words, shape], tabs: [], joins: [{ id: "j1", a: "k1", b: "k3" }, { id: "j1", a: "k3", b: "k1" }, { a: "k1", b: "k1" }, { a: "k1", b: "gone" }, { a: "k3", b: "k4", sa: 2, sb: 9, f: { lw: 2, html: "<i>" }, x: 1 }] };
const js = D.joins(arr);
check(J(js.map((j) => [j.id, j.a, j.b, j.sa, j.sb])) === J([["j1", "k1", "k3", undefined, undefined], ["j2", "k3", "k4", 2, undefined]]) && !("x" in js[1]) && !(js[1].f && js[1].f.html),
  "connectors cleaned: the same two tiles once, never a tile with itself or one that is gone, a side 0 to 3, its look by the canvas's cleaner", J(js));
const a1 = D.joinAdd({ items: [chart, words, shape] }, "k1", "k4"), a2 = D.joinAdd(a1, "k4", "k1"), a3 = D.joinPut(a1, "j1", { sa: 3, sb: 1 }), a4 = D.joinRemove(a3, "j1");
check(a1.joins.length === 1 && a2 === a1 && a3.joins[0].sa === 3 && a3 !== a1 && a1.joins[0].sa === undefined && !("joins" in a4) && J(Object.keys(a4)) === J(["items"]),
  "one added, refused a second time, changed, removed: each a new arrangement, what came in unchanged");
const hl = D.held({ items: [Object.assign({}, shape, { rc: R.clean([{ id: "r1", w: "after", of: "ogone001", after: "r1", t: "grow", v: 120 }, { id: "r2", w: "click", t: "grow", v: 120 }], "shape", { id: "k4" }) })], joins: [{ a: "k4", b: "k1" }] });
check(!hl.joins && hl.items[0].rc.length === 1 && hl.items[0].rc[0].id === "r2", "a tile removed takes its connectors and what named it", J(hl));
let many = { items: Array.from({ length: 30 }, (_, i) => ({ id: "t" + i, type: "kpi", form: "bars" })) }; for (let i = 0; i < 29; i++) many = D.joinAdd(many, "t" + i, "t" + (i + 1));
check(many.joins.length === D.LIM.joins, "twenty connectors at most");

// 5. where a connector lies
check(J(D.sides(boxes.k1, boxes.k3)) === J([3, 1]) && J(D.sides(boxes.k3, boxes.k1)) === J([1, 3]) && J(D.sides(boxes.k1, boxes.k4)) === J([2, 0]) && J(D.sides(boxes.k4, boxes.k1)) === J([0, 2]),
  "tiles beside one another are joined across, one above the other down");
const p1 = D.path({ a: "k1", b: "k3" }, boxes), p2 = D.path({ a: "k1", b: "k4" }, boxes);
check(p1 && p1.pts[0].x === 480 && p1.pts[0].y === 144 && p1.pts[p1.pts.length - 1].x === 496 && p1.pts[p1.pts.length - 1].y === 48 && /^M480 144L/.test(p1.d) && p1.head.a === 0,
  "a connector leaves the middle of one tile's side and ends on the other's, its head pointing in", J(p1));
check(p2 && p2.pts[0].y === 288 && p2.pts[p2.pts.length - 1].y === 304 && p2.head.a === 90, "down from a foot to a top", J(p2));
const moved = Object.assign({}, boxes, { k3: { x: 0, y: 600, w: 240, h: 96 } }), p3 = D.path({ a: "k1", b: "k3" }, moved);
check(p3 && p3.sa === 2 && p3.sb === 0 && p3.pts[p3.pts.length - 1].y === 600, "a tile moved: the connector follows, by the sides that face one another now", J(p3));
check(D.path({ a: "k1", b: "nowhere" }, boxes) === null && D.path({ a: "k1", b: "k3" }, { k1: boxes.k1 }) === null, "a tile not shown here (another tab, hidden): no line");
const phone = { k1: { x: 16, y: 0, w: 343, h: 288 }, k3: { x: 16, y: 304, w: 343, h: 96 }, k4: { x: 16, y: 416, w: 343, h: 192 } }, pp = D.path({ a: "k1", b: "k4", sa: 3 }, phone, { narrow: 1, edge: 0, margin: 8 });
check(pp && pp.pts.length === 4 && pp.pts[1].x === 8 && pp.pts[2].x === 8 && pp.pts.every((p) => p.x <= 16) && pp.pts[0].y === 144 && pp.pts[3].y === 512,
  "on a phone (one column) it runs down the page's margin and never across a tile", J(pp));

// 6. a step's stop on a page: deleted with `PORTAL.dmove.stop` by step AF-A (audit AU2 F14: nothing called it)

// 7. a dashboard's looks (plan step OL-3b): the looks' own rules asked with the tiles as things
{
  new Function("PORTAL", W("places.js"))(globalThis.PORTAL);
  const L = globalThis.PORTAL.looks;
  const items = [{ id: "cb-a", type: "kpi", form: "bars", at: [1, 1, 6, 4] }, { id: "cb-b", type: "kpi", form: "kpi", at: [7, 1, 6, 4] }, Object.assign({}, words, { id: "cb-w", at: [1, 5, 12, 2] }), { id: "cb-r", type: "kpi", form: "bars" }];
  const th = D.lookThings(items);
  check(J(th[0]) === J({ id: "cb-a", k: "chart", tile: 1, x: 1, y: 1, w: 6, h: 4 }) && th[2].tile === 2 && th[2].k === "text" && J(th[2].f) === J({ pt: 18 }) && th[3].x === undefined,
    "a tile is handed to the looks as a thing: its place and size in the grid's units, what it holds, its own thing's look; a tile in rows has no place", J(th));
  check(J(L.can(th[0])) === J(["x", "y", "w", "h", "op", "hide"]) && J(L.can(th[2])) === J(["x", "y", "w", "h", "op", "c", "pt", "hide"]) && J(L.can(th[3])) === J(["op", "hide"]) && L.can({ id: "oabcdefg", k: "chart" }).indexOf("w") < 0,
    "a tile takes a place and a size in a look (a slide's chart takes a place only), never a turn; a tile in rows only what shows", J([L.can(th[0]), L.can(th[2]), L.can(th[3])]));
  const a1 = L.add(th, null, "Look 2", "Look 1"), t2 = a1.objs.map((q) => q.id === "cb-b" ? Object.assign({}, q, { x: 1, y: 7, w: 12, h: 9 }) : q.id === "cb-a" ? Object.assign({}, q, { hide: 1 }) : q);
  const it2 = D.lookItems(items, t2), n = D.looksNorm(it2, a1.looks);
  check(a1.id === "k2" && a1.looks.on === "k2" && J(it2[1].at) === J([1, 7, 12, 9]) && it2[0].hide === 1 && J(n.items.map((t) => [t.at || null, t.hide || 0])) === J(items.map((t) => [t.at || null, 0])) && J(n.looks.list[1].at) === J({ "cb-a": { hide: 1 }, "cb-b": { x: 1, y: 7, w: 12, h: 9 } }) && !n.looks.on,
    "a look added and arranged is kept as a slide keeps it: the first look's tiles as they were, the second what differs (a place, a size, hidden); never the look in hand", J(n));
  const dirty = { list: [{ id: "k1", nm: "A" }, { id: "k2", nm: "<b>B</b>", at: { "cb-b": { x: 99, y: 2, w: 1, h: 99, rot: 45 }, "cb-r": { x: 3, hide: 1 }, gone: { hide: 1 }, "cb-w": { pt: 30, c: "brand" } } }], on: "k2" };
  const cl = D.looksClean(dirty, items);
  check(J(cl.list[1].at) === J({ "cb-b": { x: 12, y: 2, w: 2, h: 40 }, "cb-r": { hide: 1 }, "cb-w": { c: "brand", pt: 30 } }) && cl.list[1].nm === "b B /b" && !cl.on && D.looksClean({ list: [{ id: "k1" }] }, items) === null,
    "a dashboard's looks are cleaned by the looks' own cleaner against the tiles: the grid's limits, no turn, no place for a tile in rows, a tile that is gone dropped, the look in hand never kept", J(cl));
  const mv = D.more({ joins: [{ a: "cb-a", b: "cb-b" }], looks: n.looks }, items), hand = D.more({ looks: a1.looks }, items, { hand: 1 });
  check(mv && mv.joins.length === 1 && J(mv.looks) === J(n.looks) && hand.looks.on === "k2" && D.more({ looks: { list: [] } }, items) === null, "a view keeps its looks beside its connectors; the page holds the look in hand as the looks' rules made it", J([mv, hand]));
  const mid = L.between(D.lookThings(n.items), n.looks, "k1", "k2", 0.5, { ease: "steady" });
  check(mid["cb-b"].x === 4 && mid["cb-b"].w === 9 && mid["cb-a"].op === 50 && !mid["cb-a"].hide, "the in-between is the looks' own: a tile half way to its place and size, a tile that leaves half faded", J(mid));
  check(!/function (mix|between|turn|norm)\(/.test(src), "the dashboard owns no rule of a look: it asks PORTAL.looks");
}
// 8. what a click on a tile does (plan step OL-3b): the canvas's own cleaner and rule, asked for a tile
{
  const ids = ["cb-a", "cb-b", "cb-w"], t = (on) => D.clean({ id: "cb-a", type: "kpi", form: "bars", on }, { ids }).on || null;
  check(J(t({ do: "hide", things: ["cb-b", "cb-b", "gone", "<x>"], html: 1 })) === J({ do: "hide", things: ["cb-b"] }) && t({ do: "hide", things: ["gone"] }) === null && J(t({ go: "tab", to: "  North <b>  region " })) === J({ go: "tab", to: "North b region" }) && J(t({ go: "step", to: "sa" })) === J({ go: "step", to: "sa" }) && t({ go: "rel", to: "next" }) === null && t({ go: "tab", to: "" }) === null,
    "a tile keeps what a click does by the canvas's own cleaner: other tiles by their ids, each once, a tile that is gone dropped; a tab by its name; never along a presentation", J([t({ do: "hide", things: ["cb-b", "gone"] }), t({ go: "tab", to: "North" })]));
  check(C.onOf({ go: "tab", to: "North" }) === null && C.onOf({ do: "hide", things: ["cb-b"] }) === null, "a slide's thing keeps no tab and no tile: the rule is asked for a tile, or it is a slide's");
  const things = [{ id: "cb-a", on: { do: "toggle", things: ["cb-b"] } }, { id: "cb-b" }, { id: "cb-w", on: { go: "tab", to: "North" } }], s0 = C.trigger({ things }), s1 = C.trigger({ things, hid: s0.hid, lit: s0.lit, press: "cb-a" }), s2 = C.trigger({ things, hid: s1.hid, lit: s1.lit, press: "cb-w" });
  check(J(s0.hid) === J(["cb-b"]) && J(s1.hid) === "[]" && s1.did === "toggle" && s2.did === "go" && J(s2.go) === J({ go: "tab", to: "North" }), "the canvas's one rule acts on tiles as it is: what a toggle names starts hidden, a click shows it, a click that goes says the tab", J([s0, s1, s2]));
}
// 9. a tile follows a controller by itself (plan step CT1c): by what it shows alone, by the motion engine's own state and wear
new Function("PORTAL", W("../widgets-dctl-does-line-pass.js") + W("../widgets-dctl-press-mark.js") + W("dctl.js"))(globalThis.PORTAL);
const ctlT = { id: "kc1", type: "kpi", form: "text", kind: "ctl", ob: { k: "ctl", ck: "slider", lo: 0, hi: 100, at: 0 } }, stepT = { id: "kc2", type: "kpi", form: "text", kind: "ctl", ob: { k: "ctl", ck: "stepper", lo: 3, hi: 10, at: 5 } };
const blkT = { id: "k7", type: "kpi", form: "text", kind: "block", bk: { bk: "race", cmp: "yr" } }, linked = { id: "k8", type: "kpi", form: "text", kind: "lchart" };
const byC = (id, f) => ({ by: { d: "ctl", id: id }, f: f.map((p) => (p === "fade" ? { p: p, a: 0, b: 100 } : { p: p })) });
check(J(D.fol(chart)) === J(["month", "member", "top"]) && J(D.fol(blkT)) === J(["play", "side", "top"]) && !D.fol(far).length && !D.fol(words).length && !D.fol(shape).length && !D.fol(linked).length && !D.fol(ctlT).length && J(D.fol(chart)) === J(globalThis.PORTAL.dctl.follows("chart")),
  "what a tile may follow from a controller is PORTAL.dctl's list: a chart of the one engine its month, lit member and how many, a block its playing, side and how many; a chart of another page, a linked chart, words, a shape and a controller nothing");
const f1 = D.clean(Object.assign({}, chart, { mo: byC("kc1", ["month", "fade", "top"]) }), { ctls: ["kc1"] }), f2 = D.clean(Object.assign({}, chart, { mo: byC("kc1", ["month"]) }), { ctls: ["kc2"] }), f3 = D.clean(Object.assign({}, words, { mo: byC("kc1", ["fade"]) }), { ctls: ["kc1"] }), f4 = D.clean(Object.assign({}, chart, { mo: byC("kc1", ["fade"]) }), { ctls: ["kc1"] }), f5 = D.clean(Object.assign({}, chart, { mo: byC("k1", ["month"]) }), { ctls: ["k1"] });
check(J(f1.mo) === J({ by: { d: "ctl", id: "kc1" }, f: [{ p: "month" }, { p: "top" }] }) && !f2.mo && !f3.mo && !f4.mo && !f5.mo,
  "a chart tile keeps a motion its controller drives: its month and how many, never its fade or place; none once the controller is gone, none for a text tile, none by itself", J([f1, f2, f3, f4, f5]));
const tm9 = D.clean(Object.assign({}, chart, { mo: { by: { d: "time", how: "in", s: 1 }, f: [{ p: "month" }, { p: "fade", a: 0, b: 100 }] } }));
check(tm9.mo && J(tm9.mo.f.map((f) => f.p)) === J(["fade"]), "time and the pointer move and fade a chart tile; its month is a controller's", J(tm9));
check(M.clean(byC("kc1", ["month"]), "chart") === null && !!M.clean(byC("kc1", ["month"]), "chart", { chart: 1, tile: 1 }) && !!M.clean(byC("oabc1234", ["month"]), "chart") && M.clean(byC("<b>", ["month"]), "chart", { chart: 1, tile: 1 }) === null,
  "the motion engine takes a tile's id as a controller's only when asked for a tile; a slide's rule is unchanged");
const items9 = [ctlT, stepT, Object.assign({}, chart, { mo: byC("kc1", ["month", "member"]) }), Object.assign({}, blkT, { mo: byC("kc2", ["top", "play"]) }), Object.assign({}, words, { mo: byC("kc1", ["month"]) }), Object.assign({}, chart, { id: "k9", mo: byC("gone", ["month"]) })];
const fo9 = D.followers(items9), ctl9 = (at, n) => [{ k: "ctl", id: "kc1", ck: "slider", lo: 0, hi: 100, at: at }, { k: "ctl", id: "kc2", ck: "stepper", lo: 3, hi: 10, at: n }];
const L9 = { k1: { months: ["2026-01", "2026-02", "2026-03"], members: ["Ops", "Run", "Build"] } }, s9 = D.follow(fo9, ctl9(50, 7), L9), s10 = D.follow(fo9, ctl9(100, 4), L9);
check(J(fo9.map((f) => [f.id, f.k])) === J([["k1", "chart"], ["k7", "blk"]]) && J(D.ctls(items9)) === J(["kc1", "kc2"]),
  "the tiles that follow a controller that stands: a chart and a block; a text tile and one whose controller is gone do not", J(fo9));
check(s9.k1.mi === 1 && s9.k1.li === 1 && s9.k7.top === 7 && s10.k1.mi === 2 && s10.k7.top === 4 && typeof s9.k7.play === "number" && J(D.follow([], ctl9(0, 5), {})) === "{}",
  "what each shows now is the motion engine's own state: the month and the member its controller's place picks, as many as the stepper says", J([s9, s10]));
const d9 = { id: "k1", form: "bars", m: "cost", dims: ["team"], f: {}, top: 0 }, w9 = D.worn(d9, s9.k1, L9.k1), w10 = D.worn(Object.assign({}, d9, { f: { team: ["Ops"] } }), { top: 4 }, {});
check(J(w9.f) === J({ month: ["2026-02"] }) && J(w9.lit) === J(["Run"]) && J(d9.f) === "{}" && !d9.lit && w10.top === 4 && J(w10.f) === J({ team: ["Ops"] }) && D.worn(d9, null) === d9,
  "a chart tile's description is worn by the motion engine's own wear: its month its month filter, its lit member its Lit, how many its Largest only; what is kept is not changed", J([w9, w10]));
const th9 = D.things(items9, { kc1: { x: 0, y: 0, w: 300, h: 60 }, k1: { x: 0, y: 80, w: 480, h: 288 }, k7: { x: 0, y: 400, w: 480, h: 288 } }, {});
check(J(th9.map((q) => [q.id, q.k, q.fol || null, q.cmp || null])) === J([["kc1", "ctl", null, null], ["k1", "chart", ["month", "member", "top"], null], ["k7", "blk", ["play", "side", "top"], "yr"]]) && th9[1].mo.by.id === "kc1",
  "a tile as a thing says what it may follow from a controller, a block that compares its sides", J(th9.map((q) => [q.id, q.fol, q.mo])));

console.log(bad ? bad + " FAILED" : "all passed"); process.exit(bad ? 1 : 0);
