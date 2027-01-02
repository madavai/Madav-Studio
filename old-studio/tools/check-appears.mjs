// Appears (step PS1; the points P69 to P71): the pure rules of `PORTAL.canvas.appears` on a slide's own list, the one step rule where a slide
// is presented, and what a presentation file keeps of them. Run by tests/test_appears.py; needs Node alone.
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0;
export function check(ok, what, got) { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAILS ") + what + (ok || got === undefined ? "" : "  " + JSON.stringify(got))); }
const read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), parts = (d) => read(d + "/parts.txt").split("\n").filter((l) => l.trim() && l[0] !== "#").map((l) => read(path.join(d, l.trim()))).join("");
const g = { setTimeout, clearTimeout, console, TextEncoder, TextDecoder }; g.window = g; g.globalThis = g; vm.createContext(g);
["motion.js"].forEach((f) => vm.runInContext(read(f), g, { filename: f })); vm.runInContext(read("canvas-model-rounding.js") + read("cells-table-rules.js") + read("cells-app-alone.js") + parts("canvas"), g, { filename: "canvas.js" }); vm.runInContext(read("deckfile.js"), g, { filename: "deckfile.js" });
const C = g.PORTAL.canvas, A = C.appears, J = JSON.stringify, plain = (x) => JSON.parse(J(x));
const text = (n) => ({ id: "otext001", k: "text", x: 1, y: 1, w: 4, h: 2, paras: Array.from({ length: n }, (x, i) => ({ t: "Point " + (i + 1), r: "b" })) }), box = (id) => ({ id, k: "shape", p: "rect", x: 5, y: 1, w: 1, h: 1 });
const strip = (L) => A.strip(L), marks = (L) => { const s = strip(L); return s ? s.steps.map((x) => (x.au ? "a" : "p") + (x.ex ? "x" : "")).join("") : ""; };
const ways = (L, i, wait = true) => { const s = strip(L), o = s.steps.map((x) => x.id); return plain(C.step({ order: o, at: i < 0 ? null : o[i], wait, au: s.steps.filter((x) => x.au).map((x) => x.id), out: s.out, things: L.filter((q) => q.k !== "steps").map((q) => ({ id: q.id, shows: q.shows || [], ap: q.ap, en: q.se && q.se.in, ex: q.se && q.se.out, g: q.g })) }).ways); };

console.log("1. a row writes a step, no strip needed");
let L = [box("oboxaaaa"), box("oboxbbbb"), text(3)];
check(A.set(L, ["oboxaaaa"], "press") === "" && C.stepsHid(L[0]) && marks(L) === "p" && L[1].ap === 1 && L[1].shows.length === 1, "On the next press: one step kept out of sight, under the slide's things", L);
check(ways(L, -1).oboxaaaa === "hide" && ways(L, -1, false).oboxaaaa === "" && ways(L, 0).oboxaaaa === "lit" && ways(L, -1).oboxbbbb === "", "presented it is not there before its press; read, it stands", ways(L, -1));
A.set(L, ["oboxbbbb"], "after"); check(marks(L) === "pa" && A.of(L, "oboxbbbb").way === "after" && ways(L, 1).oboxaaaa === "", "After the one before: a step taken by itself, the first stays as it is", marks(L));
A.set(L, ["oboxbbbb"], "press"); check(marks(L) === "pp" && plain(A.of(L, "oboxbbbb")).at === 2, "changed to On the next press: the same step, a press of its own");
A.set(L, ["oboxaaaa"], "with"); A.set(L, ["oboxbbbb"], "with"); check(!strip(L) && !L.some((q) => q.shows || q.ap), "With the slide again: nothing is left behind", L);

console.log("2. point by point");
L = [text(5), box("oboxaaaa")]; A.set(L, ["otext001"], "press"); A.points(L, "otext001", true); A.set(L, ["oboxaaaa"], "press"); const T = () => L.find((q) => q.k === "text");
check(T().pts === 1 && T().shows.length === 5 && marks(L) === "pppppp", "five points, five presses; the text is one text", marks(L));
T().paras.push({ t: "Point 6", r: "b" }); A.tidy(L); check(T().shows.length === 6 && plain(A.of(L, "oboxaaaa")).at === 7, "a point typed is a press more, right after the others", marks(L));
T().paras.splice(1, 4); A.tidy(L); check(T().shows.length === 2 && marks(L) === "ppp", "points taken out take their presses along", marks(L));
T().paras = [{ t: "Alone" }]; A.tidy(L); check(!T().pts && T().shows.length === 1 && marks(L) === "pp", "one point left: the text comes as one");
check(J(A.groups([{ t: "a" }, { t: "a1", lv: 1 }, { t: "" }, { t: "b" }])) === "[[0,1,2],[3]]", "an indented point and an empty line come with the point above");
L = [text(5)]; A.set(L, ["otext001"], "after"); A.points(L, "otext001", true); check(marks(L) === "aaaaa", "after the one before, point by point: they follow each other");

console.log("3. what goes");
L = [box("oboxaaaa"), box("oboxbbbb")]; A.set(L, ["oboxaaaa"], "press"); L.find((q) => q.id === "oboxaaaa").se = { out: "fade" }; A.tidy(L);
check(marks(L) === "ppx" && ways(L, 0).oboxaaaa === "lit" && ways(L, 1).oboxaaaa === "hide", "no press after it: one of its own is added, and there it goes", marks(L));
A.set(L, ["oboxbbbb"], "after"); check(marks(L) === "papx" && ways(L, 1).oboxaaaa === "", "a step taken by itself does not take it away", marks(L));
A.set(L, ["oboxbbbb"], "press"); check(marks(L) === "pp" && ways(L, 1).oboxaaaa === "hide", "another press comes: the added one is not needed", marks(L));
L = [Object.assign(box("oboxaaaa"), { se: { out: "zoom" } })]; A.tidy(L); check(marks(L) === "px" && ways(L, -1).oboxaaaa === "" && ways(L, 0).oboxaaaa === "hide", "a thing that stands with the slide goes at the first press", L);

console.log("4. a slide with a strip");
const own = () => [{ id: "ostrip01", k: "steps", x: 1, y: 0, w: 5, h: 0.4, steps: [{ id: "sa", name: "Look" }, { id: "sb" }] }, Object.assign(box("oboxaaaa"), { shows: ["sa"] }), Object.assign(box("oboxbbbb"), { shows: ["sa"] })];
L = own(); A.set(L, ["oboxaaaa"], "press"); check(marks(L) === "pp" && L[1].shows[0] === "sa" && ways(L, 1).oboxaaaa === "" && ways(L, 1).oboxbbbb === "dim", "it waits for the step it shows in and is never dimmed after it", ways(L, 1));
A.set(L, ["oboxaaaa"], "after"); check(marks(L) === "pap" && L[2].shows[0] === "sa", "after the one before: a chip of its own right after, the other thing stays where it was", marks(L));
A.set(L, ["oboxaaaa"], "with"); check(marks(L) === "pp" && J(L[0].steps) === J(own()[0].steps), "with the slide: the strip is as the person made it", L[0].steps);
L = own(); for (let i = 0; i < 7; i++) { L.push(box("oboxcc0" + i)); A.set(L, ["oboxcc0" + i], "press"); } check(strip(L).steps.length === 9 && !strip(L).steps.some((s) => s.un) && (L.push(box("oboxdddd")), A.set(L, ["oboxdddd"], "press")) === "" && strip(L).steps[9].un === 1 && plain(A.of(L, "oboxdddd")).unseen && ways(L, 8).oboxdddd === "hide" && ways(L, 9).oboxdddd === "lit", "a strip shows nine steps: the tenth press works and is kept out of sight");
const off = L.splice(0, 1)[0]; A.shut(L, off); check(C.stepsHid(strip(L)) && strip(L).steps.length === 8 && !L.find((q) => q.id === "oboxbbbb").shows, "the strip taken off: what its rows wrote stays, out of sight");

console.log("5. kept and read again");
L = [text(3), box("oboxaaaa")]; A.set(L, ["otext001"], "press"); A.points(L, "otext001", true); A.set(L, ["oboxaaaa"], "after"); const once = plain(C.clean({ v: 1, slides: { slide01: { objs: plain(L) } } }, "slide")).slides.slide01.objs, twice = plain(C.clean({ v: 1, slides: { slide01: { objs: plain(once) } } }, "slide")).slides.slide01.objs, said = (l) => J(l.map((q) => [q.id, q.shows, q.ap, q.pts, q.steps, q.by]));
check(said(once) === said(L) && J(once) === J(twice), "a slide cleaned as it is read keeps every press, and is the same cleaned again", once);

console.log("6. the presentation file");
const f = await g.PORTAL.deckfile.objects(L, { theme: null, files: {}, name: "ap", enter: true }), tm = f.timing || "";
check((tm.match(/<p:cond delay="indefinite"\/>/g) || []).length === 3 && (tm.match(/<p:pRg st="0" end="0"\/>/g) || []).length > 0 && /<p:pRg st="2" end="2"\/>/.test(tm) && /build="p"/.test(tm), "three clicks, a point each", tm.length);
check((tm.match(/nodeType="afterEffect"/g) || []).length === 1, "what comes after the one before is the format's own After Previous");
check(!/name="Steps/.test(f.xml), "nothing of the steps is drawn");
const again = [box("oboxaaab")]; A.set(again, ["oboxaaab"], "press"); again.forEach((q) => { if (q.id === "oboxaaab") q.se = { out: "fade" }; }); A.tidy(again); const tidied = JSON.stringify(again); A.tidy(again); check(/"ex":1/.test(tidied) && JSON.stringify(again) === tidied, "tidied twice a slide is the same, the press in which a thing goes too: an undone slide is the slide it was");
const first = [box("oboxaaaa")]; A.set(first, ["oboxaaaa"], "after"); const f2 = (await g.PORTAL.deckfile.objects(first, { theme: null, files: {}, name: "ap", enter: true })).timing; check(/evt="onBegin"/.test(f2) && !/clickEffect/.test(f2), "the first after the one before starts as the slide opens");
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
