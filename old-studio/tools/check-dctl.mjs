// Controllers on a dashboard and the what-if cockpit (templates/views/lib/widgets/dctl.js, PORTAL.dctl; plan step CT1, the owner's
// observations 174, 176, 238, 274 and 288): what a controller tile drives, what it offers at once, the list it steps through, where it
// stands, the value it adds to the page's filters, the lines that pass, the what-if's factor, what a tile follows, what a saved view
// keeps. Pure: read here in Node with the motion engine it asks. Run by tests/test_dctl.py.
//   node tools/check-dctl.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !extra ? "" : "  (" + extra + ")")); };
globalThis.PORTAL = globalThis.PORTAL || {};
new Function("window", fs.readFileSync(path.join(ROOT, "templates", "homeplan.js"), "utf8"))(globalThis);
new Function("window", fs.readFileSync(path.join(ROOT, "templates", "motion.js"), "utf8"))(globalThis);
const src = fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", "dctl.js"), "utf8");
new Function("PORTAL", ["widgets-dctl-does-line-pass.js", "widgets-dctl-press-mark.js"].map((f) => fs.readFileSync(path.join(ROOT, "templates", "views", "lib", f), "utf8")).join("\n") + src)(globalThis.PORTAL);
const partText = ["dctl-does-line-pass.ts", "dctl-press-mark.ts"].map((f) => fs.readFileSync(path.join(ROOT, "..", "packages", "ground-counting", "src", f), "utf8")).join("\n");
const D = globalThis.PORTAL.dctl, M = globalThis.PORTAL.motion, J = (x) => JSON.stringify(x);

const months = []; for (let y = 2024; y <= 2026; y++) for (let m = 1; m <= 12; m++) months.push(y + "-" + String(m).padStart(2, "0"));
const page = { months, dims: [{ key: "site", label: "Site", names: Array.from({ length: 30 }, (_, i) => "Site " + (i + 1)) }, { key: "team", label: "Team", names: ["North", "South", "", "West"] }], measures: [{ key: "cost", label: "Cost" }, { key: "hours", label: "Hours" }] };
const tile = (id, ck, dv, more) => Object.assign({ id, type: "kpi", form: "text", kind: "ctl", ob: { k: "ctl", ck }, dv }, more || {});

// 1. what a controller may drive, cleaned against the page
check(D.fits("slider", "month") && D.fits("chips", "member") && D.fits("dial", "what") && !D.fits("chips", "what") && !D.fits("switch", "month") && !D.fits("stepper", "member") && !D.fits("slider", "place"),
  "the four that step through a list drive a month or a member; a slider or a dial a what-if; a switch and a stepper nothing by themselves");
check(J(D.dv({ d: "month", v: "2026-03", x: "<b>" }, page)) === J({ d: "month", v: "2026-03" }) && J(D.dv({ d: "month", v: "1999-01" }, page)) === J({ d: "month" }) && D.dv({ d: "month" }, { months: [] }) === null,
  "a month's start is kept by its key only while the page has that month; no months, nothing to drive");
check(J(D.dv({ d: "member", g: "team", v: "South" }, page)) === J({ d: "member", g: "team", v: "South" }) && D.dv({ d: "member", g: "gone" }, page) === null && J(D.dv({ d: "what", m: "hours", v: 80 }, page)) === J({ d: "what", m: "hours", v: 50 }) && D.dv({ d: "what", m: "margin" }, page) === null && D.dv({ d: "place" }, page) === null && D.dv("month", page) === null,
  "a grouping or a measure the page no longer has is dropped; a what-if's start stays inside its limits; nothing else is a value");

// 2. it does the work (observation 176)
check(J(D.offer("slider", page)) === J({ d: "month" }) && J(D.offer("dial", page)) === J({ d: "month" }) && J(D.offer("play", page)) === J({ d: "month" }) && J(D.offer("chips", page)) === J({ d: "member", g: "team" }),
  "a slider, a dial and a play bar placed take the page's months; chips its first grouping of two to twenty-four members");
check(J(D.offer("slider", page, [{ d: "month" }])) === J({ d: "member", g: "team" }) && J(D.offer("chips", page, [{ d: "member", g: "team" }])) === J({ d: "month" }) && J(D.offer("chips", page, [{ d: "member", g: "team" }, { d: "month" }])) === J({ d: "member", g: "site" }),
  "what a controller already drives is not offered twice");
check(D.offer("switch", page) === null && D.offer("stepper", page) === null && D.offer("slider", { months: ["2026-01"], dims: [] }) === null && J(D.offer("slider", { months: ["2026-01"], dims: page.dims })) === J({ d: "member", g: "team" }),
  "a switch and a stepper are offered nothing; one month alone is no list; then the first grouping");

// 3. the list it steps through and where it stands
const LM = D.list({ d: "month" }, page), LT = D.list({ d: "member", g: "team" }, page), LS = D.list({ d: "member", g: "site" }, page);
check(LM.keys.length === 24 && LM.keys[0] === "2025-01" && LM.keys[23] === "2026-12" && LM.words[2] === "Mar 2025" && D.list({ d: "month" }, Object.assign({}, page, { monthName: (k) => "M" + k })).words[0] === "M2025-01",
  "the months: the latest twenty-four, in order, written as the page writes a month");
check(J(LT.keys) === J([0, 1, 2, 3]) && LT.words[2] === "Not given" && LS.keys.length === 24 && D.list({ d: "what", m: "cost" }, page) === null,
  "the members: the first twenty-four by their place, an empty name said; a what-if steps through no list");
const tm = tile("k1", "slider", { d: "month" }), tt = tile("k2", "chips", { d: "member", g: "team", v: "South" }), tw = tile("k3", "dial", { d: "what", m: "hours" });
check(D.at(tm, null, page) === 23 && D.at(tm, { k1: 4 }, page) === 4 && D.at(tm, { k1: 99 }, page) === 23 && D.at(tile("k1", "slider", { d: "month", v: "2025-03" }), {}, page) === 2 && D.at(tt, {}, page) === 1 && D.at(tt, { k2: 3 }, page) === 3,
  "it stands where the reader put it, else on its start by name, else the latest month or the first member");
check(D.at(tw, {}, page) === 0 && D.at(tw, { k3: 12.4 }, page) === 12 && D.at(tw, { k3: -90 }, page) === -50 && D.name(tm, 2, page) === "2025-03" && D.name(tt, 3, page) === "West" && D.name(tw, 12, page) === 12,
  "a what-if stands on the real figures until moved, inside its limits; a position is named as a view keeps it");

// 4. the thing the canvas draws is the slide's controller
const qm = D.thing(tm, { k1: 4 }, page), qw = D.thing(tw, { k3: 10 }, page), q0 = D.thing(tile("k4", "stepper", null, { ob: { k: "ctl", ck: "stepper", lo: 3, hi: 10, at: 5 } }), null, page);
check(J(M.ctl(qm)) === J({ ck: "slider", list: LM.words, at: 4 }) && M.span(M.ctl(qm), null).label === "May 2025" && J(M.ctl(qw)) === J({ ck: "dial", lo: -50, hi: 50, at: 10 }) && J(M.ctl(q0)) === J({ ck: "stepper", lo: 3, hi: 10, at: 5 }) && qm.id === "k1" && qm.k === "ctl",
  "a controller tile's thing passes the motion engine's own cleaner: its list the page's, a what-if its range, a stepper as it is kept", J([M.ctl(qm), M.ctl(qw), M.ctl(q0)]));
check(D.thing({ id: "k9", ob: { k: "text" } }, null, page) === null && D.thing(null, null, page) === null, "what is no controller tile gives no thing");

// 5. what the controllers add to the page's filters
const tiles = [tm, tt, tw, tile("k5", "slider", { d: "month" }), tile("k6", "chips", { d: "member", g: "site" }, { tab: "Detail" }), tile("k7", "chips", { d: "member", g: "team" }, { hide: 1 })];
const P1 = D.pins(tiles, { k1: 4, k3: 10 }, page, { tab: "" });
check(J(P1.F) === J({ month: { "2025-05": 1 }, team: { 1: 1 } }) && J(P1.what) === J({ hours: 10 }) && J(P1.said) === J([{ id: "k1", label: "Month", value: "May 2025" }, { id: "k2", label: "Team", value: "South" }, { id: "k3", label: "What if", value: "Hours +10%" }]),
  "the tab's controllers as one more value of the page's filters, a what-if apart, each said; a grouping's first controller holds", J(P1));
check(J(D.pins(tiles, {}, page, { tab: "Detail" }).F) === J({ site: { 0: 1 } }) && Object.keys(D.pins(tiles, {}, page).F).length === 3 && J(D.pins(tiles, { k1: 4 }, page, { off: true })) === J({ F: {}, what: {}, R: {}, said: [] }) && J(D.pins(tiles, {}, page, { tab: "" }).what) === J({}),
  "only the tab that shows; a hidden controller and a what-if on the real figures add nothing; switched off in Admin Control, nothing (`R`, a window of amounts, since plan step CT3)");
const C = { site: 0, team: 1, month: 2 }, rows = [[0, 1, "2025-05", 10], [0, 0, "2025-05", 20], [1, 1, "2025-06", 30], [2, 1, "2025-05", 40]];
check(J(D.keep(rows, C, P1.F).map((r) => r[3])) === J([10, 40]) && D.keep(rows, C, {}) === rows && D.keep(rows, C, { gone: { 1: 1 } }) === rows && J(D.keep(D.keep(rows, C, { site: { 0: 1 } }), C, P1.F).map((r) => r[3])) === J([10]),
  "the lines that pass every value; it adds on top of the page's own filters (observation 238); a grouping the lines do not hold narrows nothing");

// 6. the what-if is the tile's own rule
const two = [["w:cost", "Cost"], ["w:hours", "Hours"]];
check(J(D.levers({ hours: 10 }, two, "cost", page.measures)) === J({ f: 1.1, said: ["hours +10%"] }) && D.levers({ hours: 10 }, [["all", "Cost"]], "cost", page.measures).f === 1 && J(D.levers({ cost: -20 }, [["all", "Cost"]], "cost", page.measures)) === J({ f: 0.8, said: ["cost -20%"] }),
  "a tile takes the cockpit's per cent by its own levers, or as its own measure; a measure it does not read leaves it as it is");
check(Math.abs(D.levers({ hours: 10, cost: 10 }, two, "cost", page.measures).f - 1.21) < 1e-9 && J(D.levers({ hours: 10 }, [["rate", "Cost per hour"], ["hours", "Hours"]], "amount", [])) === J({ f: 1.1, said: ["hours +10%"] }) && D.levers(null, two, "cost").f === 1 && D.levers({ hours: 0 }, two, "cost").said.length === 0,
  "two measures multiply, as the tile's two sliders do; the built-in pages' Hours lever is touched by its name");

// 7. what a tile follows from a controller: what it shows, never where it stands
check(J(D.follows("chart")) === J(["month", "member", "top"]) && J(D.follows("blk")) === J(["play", "side", "top"]) && D.follows("text").length === 0 && D.follows("shape").length === 0,
  "a chart follows a month, a lit member and how many; a living block its playing, its side and how many; nothing else follows");
const mo = { by: { d: "ctl", id: "k1" }, ease: "spring", f: [{ p: "month" }, { p: "size", a: 1, b: 2 }, { p: "fade", a: 0, b: 100 }] }, time = { by: { d: "time", how: "in", s: 1 }, f: [{ p: "fade", a: 0, b: 100 }] };
check(J(D.mo(mo, "chart")) === J({ by: mo.by, ease: "spring", f: [{ p: "month" }] }) && D.mo(mo, "text") === null && D.mo(time, "chart") === time && D.mo(null, "chart") === null,
  "from a controller a tile never takes place, size, turn, fade or colour; a motion by time or the pointer is not this rule's");

// 8. a saved view keeps the positions by name
const V = D.view(tiles, { k1: 4, k3: 10 }, page);
check(J(V) === J({ k1: "2025-05", k2: "South", k3: 10, k5: "2026-12", k6: "Site 1", k7: "North" }) && D.view([{ id: "x", ob: { k: "text" } }], {}, page) === null,
  "a view keeps each controller's position by name (a month's key, a member's name, a per cent)", J(V));
const page2 = Object.assign({}, page, { dims: [page.dims[0], { key: "team", label: "Team", names: ["East", "North", "South"] }] });
check(J(D.viewPut(V, tiles, page2)) === J({ k1: 4, k2: 2, k3: 10, k5: 23, k6: 0, k7: 1 }) && J(D.viewPut({ k2: "Gone", k1: 7, zz: "x" }, tiles, page)) === J({}) && J(D.viewPut(null, tiles, page)) === J({}),
  "put back by name when the data is new (a member that moved is found, one that is gone is left out)", J(D.viewPut(V, tiles, page2)));

// 10. one controller on several slides (observation 239: "A row in its card", "one position shared")
const cA = { k: "ctl", id: "oaaaaaa1", ck: "chips", nm: "Scenario", list: ["Low", "Base", "High"], at: 1, x: 1, y: 5, w: 3, h: 0.42 }, shp = { k: "shape", id: "obbbbbb1", p: "rect", x: 0, y: 0, w: 1, h: 1 };
check(D.bond(cA) === "saaaaaa1" && D.bond(Object.assign({}, cA, { sh: "szzzzzz9" })) === "szzzzzz9" && D.bond(Object.assign({}, cA, { sh: "<b>" })) === "saaaaaa1" && D.bond(shp) === "" && D.bond(null) === "",
  "a controller's key is the one it was put there with, else its own");
const put = D.standPut([shp], cA, "occcccc1"), cB = put.objs[1];
check(put.why === "" && put.objs.length === 2 && cB.id === "occcccc1" && cB.sh === "saaaaaa1" && J(cB.list) === J(cA.list) && cB.at === 1 && cB.x === 1 && cB.w === 3 && cB.list !== cA.list && J(M.ctl(cB)) === J({ ck: "chips", nm: "Scenario", sh: "saaaaaa1", list: ["Low", "Base", "High"], at: 1 }),
  "put on another slide it is the controller itself: its kind, name, values and place, kept by the motion engine's own cleaner", J(M.ctl(cB)));
check(D.standPut(put.objs, cA, "odddddd1").why === "It stands there already." && D.standPut([1, 2, 3, 4, 5, 6].map((i) => ({ k: "ctl", id: "oeeeeee" + i, ck: "dial" })), cA, "odddddd1").why === "A slide holds up to 6 controllers." && D.standPut([shp], cA, "obbbbbb1").why !== "" && D.standPut([shp], Object.assign({}, cA, { src: "obbbbbb1" }), "odddddd1").why === "A controller that reads a chart's months stands on its own slide." && D.standCan(Object.assign({}, cA, { lk: 1 })) !== "" && D.standCan(cA) === "",
  "refused in words: it stands there already, the slide holds six, it reads a chart's months or the looks");
const decks = [{ id: "s1", objs: [cA, shp] }, { id: "s2", objs: put.objs }, { id: "s3", objs: [shp] }];
check(J(D.standOn(D.bond(cA), decks)) === J(["s1", "s2"]) && J(D.standOn(D.bond(cB), decks)) === J(["s1", "s2"]) && D.standOn("", decks).length === 0 && J(D.standDrop(put.objs, "saaaaaa1")) === J([shp]) && D.standDrop(put.objs, "") === put.objs,
  "the slides it stands on, asked from any of them; taken off a slide, the rest of the slide stays");
const cA2 = Object.assign({}, cA, { ck: "slider", nm: "Case", list: ["Low", "Base", "High", "Peak"], at: 3 }), moved = Object.assign({}, cB, { x: 4, y: 2 }), sy = D.standSync([shp, moved], cA2);
check(sy.n === 1 && sy.objs[1].ck === "slider" && sy.objs[1].nm === "Case" && sy.objs[1].list.length === 4 && sy.objs[1].at === 3 && sy.objs[1].x === 4 && sy.objs[1].y === 2 && sy.objs[1].id === "occcccc1" && sy.objs[1].sh === "saaaaaa1" && sy.objs[0] === shp && D.standSync(sy.objs, cA2).n === 0 && D.standSync([shp], cA2).n === 0,
  "a change of its values on one slide is written to the others, each keeping its own place; nothing to write, nothing changed");

// 11. a range, a dropdown and a list (plan step CT3), a pad and a knob (plan step CT6) on a dashboard: through the same pins
{
  const pg = Object.assign({}, page, { measures: [{ key: "cost", label: "Cost", ext: [10, 990.5] }, { key: "hours", label: "Hours" }] });
  check(D.fits("range", "month") && D.fits("range", "span") && !D.fits("range", "member") && D.fits("drop", "member") && D.fits("list", "month") && D.fits("knob", "member") && D.fits("pad", "what") && !D.fits("pad", "month") && !D.fits("drop", "what"),
    "a range drives a window of months or of amounts; a dropdown, a list and a knob a month or a member; a pad two what-ifs");
  check(J(D.offer("range", pg)) === J({ d: "month" }) && J(D.offer("range", pg, [{ d: "month" }])) === J({ d: "span", m: "cost" }) && J(D.offer("drop", pg)) === J({ d: "member", g: "site" }) && J(D.offer("pad", pg)) === J({ d: "what", m: "cost", m2: "hours" }) && J(D.offer("knob", pg)) === J({ d: "member", g: "team" }),
    "it does the work (observation 176): a range the months, a dropdown the longest grouping, a pad the first two measures, a knob as chips");
  const rg = tile("r1", "range", { d: "month" }), P = D.pins([rg], { r1: [20, 15] }, pg);
  check(J(D.at(rg, {}, pg)) === J([18, 23]) && J(Object.keys(P.F.month)) === J(["2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09"]) && P.said[0].value === "Apr 2026 to Sep 2026",
    "a range on the months: the latest six at first; its window pins every month between the handles (crossed or not)", J(P.said));
  const sp = tile("r2", "range", { d: "span", m: "cost" }), PS = D.pins([sp], { r2: [800, 100] }, pg);
  check(J(D.at(sp, {}, pg)) === J([10, 991]) && J(D.pins([sp], {}, pg).R) === J({}) && J(PS.R) === J({ cost: [100, 800] }) && PS.said[0].value === "100 to 800" && J(D.within([{ c: 5 }, { c: 100 }, { c: 500 }, { c: 801 }], PS.R, (r) => r.c)) === J([{ c: 100 }, { c: 500 }]),
    "a window of amounts (observation 239): the whole at first pins nothing; narrowed, only the lines inside it");
  const dd = tile("d1", "drop", { d: "member", g: "site" }), L = D.list(dd.dv, pg, "drop");
  check(L.words.length === 31 && L.words[0] === "All" && L.keys[0] === null && D.at(dd, {}, pg) === 0 && J(D.pins([dd], {}, pg).F) === J({}) && J(D.pins([dd], { d1: 27 }, pg).F) === J({ site: { 26: 1 } }) && D.name(dd, 27, pg) === "Site 27",
    "a dropdown: \"All\" first and every one of thirty members (beyond the chips' 24); \"All\" pins nothing, a member pins it");
  const pd = tile("p1", "pad", { d: "what", m: "cost", m2: "hours" }), PP = D.pins([pd], { p1: [20, -10] }, pg), th = D.thing(pd, { p1: [20, -10] }, pg);
  check(J(PP.what) === J({ cost: 20, hours: -10 }) && PP.said.length === 2 && th.lo === -50 && th.hi2 === 50 && th.at === 20 && th.at2 === -10 && th.nx === "Cost" && th.ny === "Hours" && J(M.ctl(th)) !== "null",
    "a pad: across one what-if, up the other, each said; its thing the motion engine's pad", J(th));
  const V = D.view([rg, sp, dd, pd], { r1: [20, 15], r2: [800, 100], d1: 3, p1: [20, -10] }, pg);
  check(J(V) === J({ r1: "2026-09|2026-04", r2: "800|100", d1: "Site 3", p1: "20|-10" }) && J(D.viewPut(V, [rg, sp, dd, pd], pg)) === J({ r1: [20, 15], r2: [800, 100], d1: 3, p1: [20, -10] }),
    "a saved view keeps two values by name (\"a|b\") and puts them back", J(V));
}

// 9. how many, and nothing of a screen
check(D.MAX === 6 && D.count(tiles, "") === 5 && D.count(tiles, "Detail") === 1 && D.count(tiles) === 6 && !D.full(tiles, "") && D.full(tiles.concat([tile("k8", "dial", null)]), ""),
  "six controllers a tab, as a slide holds six");
check(!/document|window\.|querySelector|addEventListener|requestAnimationFrame|localStorage|innerHTML/.test(src + partText) && !/function (dctl)?(ease|span|state)[(<]/i.test(src + partText),
  "the rules touch no page and own no slider, easing or state of their own");

console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
