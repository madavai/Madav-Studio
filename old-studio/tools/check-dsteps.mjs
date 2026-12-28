// Steps on a dashboard as values (plan step U6): node tools/check-dsteps.mjs
// The rules of templates/views/lib/widgets/dsteps.js (PORTAL.dsteps) are pure: no page, no screen. Read here beside the canvas's own
// rule (PORTAL.canvas: `step`, the strip's cleaning, `stepMark`) and the tabs' (PORTAL.tabs), with nothing of a browser, they must clean a
// strip and each tile's steps, hand the strip as a thing and keep what the slide's code changed on it as a new value (plan step AF-B), lose
// no tile when a step goes, light, dim or hide the tiles as a slide's things are, and say which tab shows a step.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { load } from "./check-canvas.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
load();
const W = path.join(ROOT, "templates", "views", "lib", "widgets");
new Function("PORTAL", fs.readFileSync(path.join(W, "tabs.js"), "utf8"))(globalThis.PORTAL);
const SRC = fs.readFileSync(path.join(W, "dsteps.js"), "utf8");
new Function("PORTAL", SRC)(globalThis.PORTAL);
const D = globalThis.PORTAL.dsteps, C = globalThis.PORTAL.canvas, J = JSON.stringify;
check(!/\b(document|window|localStorage|querySelector|addEventListener)\b/.test(SRC.replace(/^\/\/.*$/gm, "")), "the part names no page, no screen and no store: values only");
check(/C\(\)\.step\(/.test(SRC) && /C\(\)\.obj\(\{ k: "steps"/.test(SRC) && !/opacity|lit\s*:/.test(SRC.replace(/^\/\/.*$/gm, "")), "what a step does is the canvas's one rule, and a strip is cleaned by the slide's strip's own cleaning");

// cleaning
check(D.strip(null) === null && D.strip({ steps: [] }) === null && D.strip({ steps: [{ id: "bad id" }] }) === null, "no strip, or no step left, is no strip");
const s0 = D.strip({ steps: [{ id: "sa1", name: "  The   start ", c: "strong" }, { id: "sa1" }, { id: "sb2", c: "#12ab34" }, { id: "x" }], num: "abc", out: "hide", font: "Madav Display", pt: 99, play: 1, junk: 1 });
check(s0 && J(s0.steps.map((x) => x.id)) === J(["sa1", "sb2"]) && s0.steps[0].name === "The start" && s0.num === "abc" && s0.out === "hide" && s0.pt === C.STEP_PT[1] && s0.play === 1 && !("junk" in s0), "a strip is made safe as a slide's: each id once, names one line, the size within its limits, Play the flow kept (plan step ST4), nothing else kept", J(s0));
check(J(D.strip({ steps: Array.from({ length: 14 }, (_, i) => ({ id: "s" + i })) }).steps.length) === "9", "nine steps at most");
check(J(D.shows(["sb2", "sa1", "sa1", "zz", 3], ["sa1", "sb2"])) === J(["sa1", "sb2"]) && D.shows(["sq9"], ["sa1"]) === null && D.shows("no") === null, "a tile's steps: each once, in the strip's order, only those the strip has");
const t0 = D.tidy({ items: [{ id: "a", shows: ["sb2", "gone1"] }, { id: "b", shows: ["sa1"] }], steps: { steps: [{ id: "sa1" }, { id: "sb2" }] } });
check(J(t0.items) === J([{ id: "a", shows: ["sb2"] }, { id: "b", shows: ["sa1"] }]), "tidy: a tile in a step the strip lacks loses that step");
check(J(D.tidy({ items: [{ id: "a", shows: ["sa1"] }] }).items) === J([{ id: "a" }]), "with no strip a tile is in no step");

// the strip handed as a thing, and the one way a change is kept (plan step AF-B; the owner's observations 249 and 274: one code).
// Every change is made by the slide's own code on the things handed (templates/editor/steps.js): here nothing adds, names or removes
// a step; `keep` makes what was changed safe and gives a new value
check(!/function (start|add|rename|remove|drop|order|put|set|pace|colour|enterPut|part|read|track)\(/.test(SRC), "the part changes no step by itself: it reads, and it keeps what the slide's code changed (plan step AF-B)");
const A = { items: [{ id: "a" }, { id: "b", tab: "Costs" }, { id: "c" }], tabs: ["Costs"] }, was = J(A);
check(D.thing(A) === null && J(D.of({ id: "a" })) === "{}", "a dashboard with no strip hands none; a tile in no step keeps nothing of the steps");
const a1 = D.keep(A, { steps: [{ id: "sk1" }, { id: "sk2" }, { id: "sk3" }] });
check(a1 !== A && a1.steps.steps.length === 3 && J(a1.tabs) === J(["Costs"]) && J(A) === was, "keep: a strip where there was none; the tabs kept; what came in is not changed");
const q1 = D.thing(a1);
check(q1.id === "steps" && q1.k === "steps" && q1.tile === 1 && J(q1.steps) === J(a1.steps.steps) && q1.steps !== a1.steps.steps, "thing: the strip as a thing, the slide's strip's own values, a copy");
check(D.keep(a1, q1) === a1 && D.keep(a1, a1.steps) === a1, "keep where nothing changed: the same arrangement");
const [s1, s2, s3] = a1.steps.steps.map((x) => x.id);
const a2 = D.keep(a1, D.thing(a1), { a: { shows: [s1] }, b: { shows: [s2] }, c: { shows: [s2] } });
check(J(a2.items.map((x) => x.shows || null)) === J([[s1], [s2], [s2]]), "keep: each tile named as it was changed: a tile into a step");
check(D.keep(a2, D.thing(a2), { a: { shows: [s1] } }) === a2 && D.keep(a2, D.thing(a2), { nope: { shows: [s1] } }) === a2 && !D.keep(a2, D.thing(a2), { a: { shows: ["sbogus"] } }).items[0].shows, "keep refuses what changes nothing and a tile that is not there; a step the strip lacks is not kept");
const a2b = D.keep(a2, D.thing(a2), { a: { shows: [s3, s1] } }), a2c = D.keep(a2b, D.thing(a2b), { a: { shows: [s3] } });
check(J(a2b.items[0].shows) === J([s1, s3]) && J(a2c.items[0].shows) === J([s3]) && J(a2c.items[1].shows) === J([s2]) && !D.keep(a2, D.thing(a2), { a: {} }).items[0].shows, "a tile in several steps (in the strip's order), taken out of one; a tile not named keeps its own; one named with nothing is in no step");
const q3 = D.thing(a2); q3.steps[0].name = "  Costs  first ";
const a3 = D.keep(a2, q3);
check(a3.steps.steps[0].name === "Costs first" && D.keep(a3, D.thing(a3)) === a3, "a name typed on the thing is kept as one line (the canvas's own cleaning)");
const q4 = D.thing(a3); q4.steps.push({ id: "sk4", name: "Vendors" });
const a4 = D.keep(a3, q4);
check(a4.steps.steps.length === 4 && a4.steps.steps[3].name === "Vendors", "a step added on the thing is kept, last");
const qf = D.thing(a4); for (let i = 5; i < 14; i++) qf.steps.push({ id: "sk" + i }); check(D.keep(a4, qf).steps.steps.length === 9, "nine steps at most are kept");
const q5 = D.thing(a4); q5.steps.splice(1, 1);
const a5 = D.keep(a4, q5);
check(a5.items.length === 3 && J(a5.items.map((x) => x.shows || null)) === J([[s1], null, null]) && a5.items[1].tab === "Costs" && J(a5.tabs) === J(["Costs"]), "a step removed on the thing: each tile's place in it goes by the rule; no tile is lost, nothing else changes");
const q6 = D.thing(a5); q6.steps = [];
const a6 = D.keep(a5, q6);
check(!a6.steps && a6.items.length === 3 && a6.items.every((x) => !x.shows), "a strip with no step left is no strip; every tile stays");
check(!D.keep(a2, null).steps && D.keep(a2, null).items.length === 3 && D.keep(a2, null).items.every((x) => !x.shows) && D.keep(A, null) === A, "keep with no strip: the strip and every tile's place in it go");
const q7 = D.thing(a2b); q7.steps = [q7.steps[2], q7.steps[0], q7.steps[1]];
const a7 = D.keep(a2b, q7);
check(J(a7.steps.steps.map((x) => x.id)) === J([s3, s1, s2]) && J(a7.items[0].shows) === J([s3, s1]), "the steps put in another order on the thing: each tile's steps follow the strip's order");
const q8 = D.thing(a2); q8.num = "abc"; q8.out = "hide"; q8.steps[1].c = "#C0392B";
const a8 = D.keep(a2, q8);
const q8b = D.thing(a8); delete q8b.steps[1].c; q8b.what = 1;
check(a8.steps.num === "abc" && a8.steps.out === "hide" && a8.steps.steps[1].c === "#C0392B" && !D.keep(a8, q8b).steps.steps[1].c && !("what" in D.keep(a8, q8b).steps), "N16's look: numbering, a step's own colour (none: the theme's), what the others do; nothing else is kept");
const a9 = D.keep(a2, D.thing(a2), { a: { shows: [s1], se: { "in": "fly", from: "l", junk: 1 }, pk: { [s1]: ["North"], sbogus: ["x"] } }, b: { se: { "in": "fade" } } });
check(a9.items[0].se["in"] === "fly" && !("junk" in a9.items[0].se) && J(a9.items[0].pk) === J({ [s1]: ["North"] }) && !a9.items[1].se && !a9.items[1].shows, "how a tile comes in and what a step points at are kept with its steps, made safe by the canvas's rules; a tile in no step keeps neither", J(a9.items));
const o9 = D.of(a9.items[0]); o9.shows.push("x"); o9.se.d = 9;
check(J(D.of(a9.items[0])) === J({ shows: [s1], se: a9.items[0].se, pk: { [s1]: ["North"] } }), "of: what a tile keeps of the steps, as copies");
const setOut = (arr, v) => D.keep(arr, Object.assign(D.thing(arr), { out: v }));

// what the steps show
const ch = D.chips(a8, s2);
check(J(ch.map((x) => [x.mark, x.n, x.on, x.done])) === J([["A", 1, false, true], ["B", 2, true, false], ["C", 0, false, false]]) && ch[1].c === "#C0392B", "chips: A B C, how many tiles each lights, the one chosen and those before it", J(ch));
const noTabs = { items: a2.items.map((x) => ({ id: x.id, shows: x.shows })), steps: a2.steps };
const r1 = D.show(noTabs, s2, "");
check(J(r1.ways) === J({ a: "dim", b: "lit", c: "lit" }) && r1.next === s3 && r1.prev === s1, "a step chosen lights its tiles and dims the rest, as on a slide", J(r1.ways));
check(J(D.show(setOut(noTabs, "hide"), s2, "").ways) === J({ a: "hide", b: "lit", c: "lit" }) && J(D.show(setOut(noTabs, "stay"), s2, "").ways) === J({ a: "", b: "lit", c: "lit" }), "with Hidden the rest are hidden, with As they are they stay");
check(J(D.show(noTabs, null, "").ways) === J({ a: "", b: "", c: "" }), "no step chosen: everything as it is");
const hidT = { items: [{ id: "a", hide: 1, shows: [s1] }, { id: "b", shows: [s1] }], steps: a2.steps };
check(!("a" in D.show(hidT, s1, "").ways) && D.chips(hidT, null)[0].n === 1, "a hidden tile is not a thing of the steps");
// (plan step AF-B2: walking is the canvas's one player's, on the canvas's rule; the dashboard's own `walk` is deleted)
{ const order = D.strip(a2.steps).steps.map((x) => x.id), W = (at, by) => { const r = C.step({ order, at }); return by > 0 ? r.next : r.prev; };
  check(typeof D.walk === "undefined" && typeof D.secs === "undefined" && typeof D.spot === "undefined" && W(null, 1) === s1 && W(s1, 1) === s2 && W(s3, 1) === undefined && W(s1, -1) === null && W(null, -1) === undefined, "walking is the canvas's rule, asked by the one player (AF-B2: no walk, seconds or spotlight rule of the dashboard's own): from none to the first, on to the last, back through none"); }

// steps and tabs (decision 1313)
check(D.show(a2, s2, "").tab === "", "a step with a tile on the tab shown keeps that tab");
check(D.show(a2, s1, "Costs").tab === "" && D.show(a2, s2, "Costs").tab === "Costs", "a step whose tiles stand on none of the tab shown moves to the tab of its first tile");
check(D.show(a2, s3, "Costs").tab === "Costs" && D.show(a2, null, "Costs").tab === "Costs", "a step with no tile, or none chosen, leaves the tab as it is");

console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
