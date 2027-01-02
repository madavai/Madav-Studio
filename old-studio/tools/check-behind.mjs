// A title the app made is told from one a person typed, and follows its columns' names (step R-Behind, F531 and F721; decisions 10244 and 10245), and a dashboard being edited takes newer figures (F535): node tools/check-behind.mjs, run by tests/test_behind.py.
// The names a source's columns had (PORTAL.sources.calledNext, calledBy) and the engine's rule of a title (the table WAYS9 of templates/views/lib/widgets/lines.js) are pure values, read here as the page
// reads them; what only a browser can show stands in the presses of F531, F535 and F721 (tests/points.json).
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url"; import { execFileSync } from "node:child_process";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || extra === undefined ? "" : "  (" + J(extra) + ")")); };
globalThis.window = globalThis; globalThis.PORTAL = { theme: JSON.parse(read("themes", "house.json")) }; if (typeof globalThis.addEventListener !== "function") globalThis.addEventListener = () => {};
new Function(fs.readFileSync(path.join(ROOT, "templates", "canvas-model-rounding.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-table-rules.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-app-alone.js"), "utf8") + execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", "canvas.js"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 }))();
["fpicks-functions-do-examples.js", "fpicks.js", "ingest-file-plain-values.js", "ingest.js", "sources-columns-changes-headings.js", "sources.js", "exact.js"].forEach((f) => new Function(read("templates", f))());
const S = PORTAL.sources;

// 1. the names a source keeps
const rec = (labels, more) => Object.assign({ title: "A", cols: ["d0", "m0"], sums: ["m0"], dims: { d0: ["x"] }, labels, rows: [[0, 1]] }, more);
let a = rec({ d0: "alma", m0: "12" }), b = S.calledNext(a, rec({ d0: "Name", m0: "Units" }));
check(J(b.called) === J([{ d0: "alma", m0: "12" }]), "another line of names: what they were is kept", b.called);
const same = S.calledNext(b, rec({ d0: "Name", m0: "Units" })); check(J(same.called) === J(b.called), "a newer file under the same names carries it along", same.called);
check(S.calledNext(a, rec({ d0: "alma", m0: "12" })).called === undefined, "no name changed: nothing is kept");
const c = S.calledNext(b, rec({ d0: "Name", m0: "Pieces" })); check(J(S.calledBy(c)) === J([{ d0: "Name", m0: "Units" }, { d0: "alma", m0: "12" }]), "each time before, whole, the newest first", S.calledBy(c));
const back = S.calledNext(c, rec({ d0: "alma", m0: "12" })); check(S.calledBy(back).some((x) => x.d0 === "Name" && x.m0 === "Pieces"), "an earlier version brought back knows the names it takes the place of", back.called);
const ren = rec({ d0: "Shop", m0: "Sales" }), were = S.namesNow(ren); ren.names = { m0: { from: "Sales", to: "Takings" } }; check(J(S.calledNext(ren, ren, were).called) === J([{ m0: "Sales" }]), "a column renamed in the record's own place", ren.called);
const own = rec({ d0: "Shop", m0: "Sales" }, { calc: [{ id: "q1", name: "Half", kind: "calc", a: "m0", op: "/", num: 2 }] }), own2 = S.calledNext(own, rec({ d0: "Shop", m0: "Sales" }, { calc: [{ id: "q1", name: "Part", kind: "calc", a: "m0", op: "/", num: 2 }] }));
check(own2.called && Object.values(own2.called[0]).join() === "Half", "a column of the reader's own", own2.called);
let z = a; for (let i = 0; i < 30; i++) z = S.calledNext(z, rec({ d0: "n" + i, m0: "12" })); check(z.called.length === 20, "twenty changes at most", z.called.length);

// 2. whose a title is: the engine's own words, over names that stand in for a page's
const T = read("templates", "views", "lib", "widgets", "lines.js"), from = T.indexOf("  function low(t)"), mid = T.indexOf("  var WAYS9 = {"), end = T.indexOf("  // ---- the lines a KPI counts"), autoEnd = T.indexOf("\n  }\n", from) + 4;
check(from > 0 && mid > 0 && end > mid, "the rule stands in the engine's part");
const eng = (labels, called) => new Function("PORTAL", "labels", "called", `var MEAS = {}, DIM = {}, TWO = {}, NODIM = { figure: 1, fcast: 1 }, env = { called: function () { return called; } };
  ["m0", "m1"].forEach(function (k) { MEAS[k] = { label: labels[k] }; }); DIM.month = { key: "month", label: "Month" }; ["d0", "d1"].forEach(function (k) { DIM[k] = { key: k, label: labels[k] }; }); var DIMS = Object.keys(DIM).map(function (k) { return DIM[k]; });
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); } function copy(x) { return JSON.parse(JSON.stringify(x)); } function clean(d) { d.dims = d.dims || []; return d; } function timed(d) { return d; } function eff(d) { return MEAS[d.m]; } function calcWord() { return ""; }
  ${T.slice(from, autoEnd)}\n${T.slice(mid, end)}\nreturn { way: titleWay, say: titleSay, titled: titled, labels: function () { return J(MEAS) + J(DIM); } }; function J(x) { return JSON.stringify(x); }`)(Object.assign(PORTAL, { beside: { on: () => false } }), labels, called);
const now = { m0: "Units", m1: "Costs", d0: "Name", d1: "Town" }, E = eng(now, [{ m0: "12", d0: "alma" }]), bars = { form: "bars", m: "m0", dims: ["d0"] }, says = (d, t, blk) => E.titled(d, t, blk), was = E.labels();
check(says(bars, "12 by alma") === "Units by name", "F531: the app's own follows the names", says(bars, "12 by alma"));
check(says(bars, "12 \u00b7 alma", true) === "Units \u00b7 Name", "a living block's, the way it was made", says(bars, "12 \u00b7 alma", true));
check(says({ form: "bridge", m: "m0", dims: ["d0"] }, "What changed in 12, by alma") === "What changed in units, by name", "a template's What changed");
check(says({ form: "fcast", m: "m0" }, "12 to the year's end") === "Units to the year's end", "a template's forecast");
check(says({ form: "bars", m: "m0", dims: ["d0", "d1"] }, "12 by alma and town") === "Units by name and town", "a name that never changed beside two that did");
for (const t of ["Our best", "12 by Alma", "12", "", "12 by alma!", "12 by town"]) check(says(bars, t) === t, "a person's stays: " + J(t), says(bars, t));
check(E.labels() === was, "the names of the page are as they were after it was asked");
check(eng(now, []).titled(bars, "12 by alma") === "12 by alma", "with no earlier name known, nothing is touched");
// F721: the way it was made, said of other figures
const way = E.way(bars, "Units \u00b7 Name", true), F = eng({ m0: "Profit", m1: "x", d0: "Region", d1: "y" }, []); check(way === "said" && F.say(bars, way) === "Profit \u00b7 Region", "F721: the figures of another source, named the same way", [way, F.say(bars, way)]);
check(E.way(bars, "My race", true) === "" && F.say(bars, "") === "", "a typed one is of no way");

// 3. a dashboard being edited is drawn once no hand holds it, and the screen then holds the engine it was drawn by (F535; decision 10246): the rule of templates/editor/dash.js over stand-ins
const D = read("templates", "editor", "dash.js"), d0 = D.indexOf("    function dashDraws(fn)"), d1 = D.indexOf("    function dashGive()");
check(d0 > 0 && d1 > d0, "the rule stands in the editing screen's part");
const screen = () => {
  const said = [], engine = (n) => ({ n, holds: () => S9.busy, stays: (on) => said.push(n + (on ? " stays" : " goes")), over: () => { said.push(n + " over"); return { line: "his" }; }, took: (w) => said.push(n + " took " + w.line) });
  const S9 = { said, busy: false, waits: [], stands: engine("old"), location: { hash: "#page-a" } }, E = S9.E = { dashN: { scrollTop: 40 } }, O = S9.O = { api: S9.stands, at: "page-a", now: () => S9.stands };
  S9.draw = () => { S9.stands = engine("new"); E.dashN.scrollTop = 0; said.push("drawn"); }; S9.redraw = () => said.push("drawn");
  Object.assign(S9, new Function("E", "O_DASH", "P", "location", "save", "dFresh", "setTimeout", "clearTimeout", "requestAnimationFrame", D.slice(d0, d1) + "; return { draws: dashDraws, drawn: dashDrawn };")(E, O, {}, S9.location, () => said.push("kept"), () => {}, (f) => S9.waits.push(f), () => {}, (f) => f())); return S9;
};
let s = screen(); check(s.draws(s.draw) === true && J(s.said) === J(["drawn", "old over", "new took his"]) && s.O.api.n === "new" && s.E.dashN.scrollTop === 40, "nothing in hand: drawn at once, the new engine takes over, the page stands where it stood", s.said);
for (const [hold, let9] of [["words being typed", (x, on) => { x.E.typing = on; }], ["a hand on the screen", (x, on) => { x.E.grip = { held: () => on }; }], ["the engine's own hand", (x, on) => { x.busy = on; }]]) {
  s = screen(); let9(s, true); s.draws(s.draw); const at = J(s.said); let9(s, false); (s.waits.shift() || (() => {}))(); check(at === J(["old stays"]) && J(s.said) === J(["old stays", "drawn", "old over", "new took his"]) && s.O.api.n === "new", "it waits for " + hold + ", the engine in hand still answering, and is drawn once let go", s.said);
}
s = screen(); s.E.typing = true; s.draws(s.draw); s.draws(s.draw); s.drawn(true); check(s.said.filter((x) => x === "drawn").length === 1 && s.O.api.n === "new" && !s.E.figs, "the screen shuts while it waits: drawn then, once", s.said);
s = screen(); s.E.typing = true; s.draws(s.draw); s.location.hash = "#home"; s.drawn(true); check(!s.said.includes("drawn") && s.said.includes("old goes"), "left for another page: not drawn there, the old engine answers no more", s.said);
s = screen(); s.E.t = 1; s.draws(s.redraw); check(J(s.said) === J(["kept", "drawn"]) && s.O.api.n === "old", "another source's figures, the same engine: what waits to be kept first, nothing handed over", s.said);
s = screen(); s.E.shut = true; check(s.draws(s.draw) === false && !s.said.length, "a screen that is shut leaves it to the page");
// 4. the hand on the screen (F535): it is let go when the person lets go, never because something says so for them. The rule `handMade` of templates/editor/dash.js over a window that stands in for the browser's
const h0 = D.indexOf("    function handMade("), h1 = D.indexOf("    // the dashboard drawn anew while it is edited"); check(h0 > 0 && h1 > h0, "the hand is a rule of its own");
const handOf = () => {
  const ear = {}, W = { addEventListener: (k, f) => { (ear[k] = ear[k] || []).push(f); }, removeEventListener: (k, f) => { ear[k] = (ear[k] || []).filter((x) => x !== f); } }, ours = { on: false };
  const thing = () => { const l = {}, n = { l, addEventListener: (k, f) => { l[k] = f; }, removeEventListener: (k) => { delete l[k]; } }; return n; };
  // on a head without the rule the hand is what its screen asked then, so that each way below says by itself whether it holds
  const H = h0 > 0 ? new Function(D.slice(h0, h1) + "; return handMade;")()(W, () => ours.on) : (() => { let down = false; ["pointerdown", "pointerup", "pointercancel"].forEach((k) => W.addEventListener(k, (e) => { down = e.type === "pointerdown"; })); return { held: () => down, off() {} }; })();
  const say = (type, o) => (ear[type] || []).slice().forEach((f) => f(Object.assign({ type }, o)));
  return { H, W, ear, ours, thing, held: () => H.held(), p: (type, o) => say("pointer" + type, Object.assign({ pointerId: 1, pointerType: "mouse", isPrimary: true, button: 0, buttons: type === "up" ? 0 : 1 }, o)), say,
    put: (at, n) => say("touchstart", { touches: { length: n }, composedPath: () => [at] }), lift: (at, n, k) => { if (at.l[k || "touchend"]) at.l[k || "touchend"]({ type: k || "touchend", currentTarget: at, touches: { length: n }, targetTouches: { length: 0 } }); } };
};
const FING = { pointerId: 7, pointerType: "touch" }, act = (name, fn) => { const h = handOf(), l = []; fn(h, () => l.push(h.held() ? "held" : "free")); return [name, l]; };
for (const [[name, got], want] of [
  [act("a tile, a field, a size, a frame drawn by the mouse: until the button is let go", (h, at) => { h.p("down"); at(); h.p("move"); at(); h.p("up"); at(); }), "held held free"],
  [act("the app's one drag begins, and says `pointercancel` for no pointer: the hand holds on", (h, at) => { h.p("down"); h.ours.on = true; h.say("pointercancel", {}); at(); h.p("move"); at(); h.ours.on = false; h.p("up"); at(); }), "held held free"],
  [act("Escape ends that drag with the button still down: until it is let go", (h, at) => { h.p("down"); h.ours.on = true; h.say("pointercancel", {}); h.ours.on = false; at(); h.p("up"); at(); }), "held free"],
  [act("the window left in that drag, the lift never told: the next move with no button", (h, at) => { h.p("down"); h.ours.on = true; h.say("pointercancel", {}); h.ours.on = false; h.p("move"); at(); h.p("move", { buttons: 0 }); at(); }), "held free"],
  [act("a drag that still follows the pointer is never let go by a move", (h, at) => { h.p("down"); h.p("move", { buttons: 0 }); at(); h.p("up"); at(); }), "held free"],
  [act("the browser drags a link or words: until its drag has ended", (h, at) => { h.p("down"); h.p("cancel"); at(); h.say("dragend", {}); at(); }), "held free"],
  [act("a finger drags a tile: until it is lifted, also from a thing that has left the page", (h, at) => { const n = h.thing(); h.p("down", FING); h.put(n, 1); h.ours.on = true; h.say("pointercancel", {}); at(); h.ours.on = false; h.p("up", FING); at(); h.lift(n, 0); at(); }), "held held free"],
  [act("a finger scrolls, the browser takes its pointer: until it is lifted", (h, at) => { const n = h.thing(); h.p("down", FING); h.put(n, 1); h.p("cancel", FING); at(); h.lift(n, 0); at(); }), "held free"],
  [act("the browser takes the touch away, the tab hidden", (h, at) => { const n = h.thing(); h.p("down", FING); h.put(n, 1); h.p("cancel", FING); h.lift(n, 0, "touchcancel"); at(); }), "free"],
  [act("two fingers: until the last is lifted", (h, at) => { const n = h.thing(), m = h.thing(); h.p("down", FING); h.put(n, 1); h.p("down", { pointerId: 8, pointerType: "touch", isPrimary: false }); h.put(m, 2); h.p("up", FING); h.lift(n, 1); at(); h.p("up", { pointerId: 8, pointerType: "touch" }); h.lift(m, 0); at(); }), "held free"],
  [act("a lift that never came holds nothing for ever: the next press is a new one", (h, at) => { h.p("down", FING); h.p("down", { pointerId: 9, pointerType: "touch" }); h.p("up", { pointerId: 9, pointerType: "touch" }); at(); }), "free"],
  [act("the other button opens a menu: nothing is held", (h, at) => { h.p("down", { button: 2 }); at(); }), "free"],
]) check(got.join(" ") === want, name, got.join(" "));
const o9 = handOf(); o9.H.off(); if (h0 > 0) check(Object.values(o9.ear).every((l) => !l.length), "the screen shut, it hears nothing more");
// 5. a slide's small drawing (the strip, the presentation's page, the home) is remembered by how the sources of the figures in it are kept (F535): the same text while nothing of them changed, another with
// whatever their figures or names come from, and no row read. The rule `pgAsKept` of templates/shell/documents.js over stand-ins
const Q = read("templates", "shell", "documents.js"), q0 = Q.indexOf("  var pgRowsN = 0;"), q1 = Q.indexOf("  function pgLoad(id) {"), R5 = read("templates", "canvas", "renderer.js"); check(q0 > 0 && q1 > q0, "how a source is kept is said in one place");
check(/key = key0 \+ kept\(\) \+/.test(R5) && R5.includes("FROM.map(PG.asKept)"), "a small drawing is remembered by it, each time it is painted");
if (q0 > 0) {
  new Function(read("templates", "views", "lib", "widgets-ledger-figure-asked-once.js") + read("templates", "views", "lib", "widgets", "ledger.js"))(); const marks = new Map(); let asked = 0;
  const rows = (m, n) => { const l = new Proxy(Array.from({ length: n || 2 }, () => [0, 1]), { get(o, k, r) { if (/^\d+$/.test(String(k))) asked++; return Reflect.get(o, k, r); } }); if (m) marks.set(l, m); return l; };
  const base = () => ({ cols: ["d0", "m0"], sums: ["m0"], labels: { d0: "Shop", m0: "Sales" }, dims: { d0: ["North", "South"] }, rows: rows("aaaaaaa1") }), data = { a: base(), b: Object.assign(base(), { rows: rows("bbbbbbb1") }), page: { of: "a" } };
  const needs = (id) => (id === "page" ? ["a"] : id === "a" && data.a.links ? ["a", "b"] : [id]), kept = new Function("PORTAL", "IN", "pagesData", "pgNeeds", Q.slice(q0, q1) + "; return pgAsKept;")({ ledger: PORTAL.ledger, sources: { loaded: (d) => Array.isArray(d.rows) } }, { mark: (r) => marks.get(r) || "" }, data, needs);
  const was = kept("page-a"); check(!!was && kept("page-a") === was && kept("a") === was, "asked again, nothing changed: the same text", was); data.a.labels = JSON.parse(J(data.a.labels)); data.a.title = "Another title"; check(kept("page-a") === was, "the same values made anew, another title of its own: the same text");
  for (const [name, fn, look] of [["a newer file (its rows written anew)", (d) => { d.rows = rows("aaaaaaa2"); }], ["a column renamed", (d) => { d.names = { m0: { from: "Sales", to: "Takings" } }; }], ["a kind changed", (d) => { d.avg = ["m0"]; }], ["a kind of one's own column chosen, its source looked after before", (d) => { d.look = { cw: { d0: 90 }, tot: { fq1: "avg" } }; }, { cw: { d0: 90 } }], ["a column of one's own made a per cent", (d) => { d.look = { cw: { d0: 90 }, per: { fq1: 1 } }; }, { cw: { d0: 90 } }], ["a member's name", (d) => { d.dims = { d0: ["Nord", "South"] }; }], ["a column of one's own", (d) => { d.calc = [{ id: "q1" }]; }], ["a source joined", (d) => { d.links = [{ to: "b" }]; }], ["its rows not in yet", (d) => { d.rows = { v: "aaaaaaa1" }; }], ["rows with no mark", (d) => { d.rows = rows(""); }]]) {
    const old = data.a; data.a = Object.assign({}, old, look ? { look } : null); const was = kept("page-a"); fn(data.a); const now = kept("page-a"); check(now !== was && kept("page-a") === now && kept("page-page") !== was, name + ": another text, and it stays", now); data.a = old; }
  data.a.links = [{ to: "b" }]; const two = kept("page-a"); data.b = Object.assign({}, data.b, { rows: rows("bbbbbbb2") }); check(kept("page-a") !== two, "a newer file of the source joined to it: another text"); check(asked === 0, "no row is read for it", asked);
}
console.log(bad ? bad + " failed" : "All checks passed"); process.exit(bad ? 1 : 0);
