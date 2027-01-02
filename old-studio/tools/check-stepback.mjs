// Going back over a step that laid a view (step SW2, point F637): the pure walk of the steps' views, `PORTAL.canvas.viewWalk`, on values, each answer worked
// out by hand. A slide's surface holds a filter a page and lays one over the other (`over`), a dashboard's holds one. Run by tests/test_stepback.py; Node alone.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0;
function check(ok, what, got) { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAILS ") + what + (ok || got === undefined ? "" : "  " + JSON.stringify(got))); }
const read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), parts = (d) => read(d + "/parts.txt").split("\n").filter((l) => l.trim() && l[0] !== "#").map((l) => read(path.join(d, l.trim()))).join("");
const g = { setTimeout, clearTimeout, console, TextEncoder, TextDecoder }; g.window = g; g.globalThis = g; vm.createContext(g);
vm.runInContext(read("motion.js"), g, { filename: "motion.js" }); vm.runInContext(read("canvas-model-rounding.js") + read("cells-table-rules.js") + read("cells-app-alone.js") + parts("canvas"), g, { filename: "canvas.js" });
const C = g.PORTAL.canvas;

// a surface: `views` what each step keeps; `now` what stands. `one`: a dashboard, whose one filter is replaced whole
function walk(views, one) {
  const ids = Object.keys(views), S = { now: {}, puts: 0 };
  const W = C.viewWalk({ of: (id) => views[id] || undefined, now: () => Object.assign({}, S.now), root: () => null, over: one ? undefined : (a, b) => Object.assign({}, a, b),
    put: (v, whole) => { S.puts++; S.now = one || whole ? Object.assign({}, v) : Object.assign({}, S.now, v); }, same: one ? (a, b) => JSON.stringify(a) === JSON.stringify(b) : undefined });
  S.go = (id, way, land) => { W.go(id, id ? way || ids.slice(0, ids.indexOf(id) + 1) : [], land); return say(S.now); };
  S.reset = () => W.reset(); return S;
}
const say = (v) => Object.keys(v).sort().map((k) => k + "=" + v[k]).join(" ") || "all", run = (S, L) => L.map((id) => S.go(id)).join(", ");
const FIVE = { a: 0, b: { p: "North" }, c: 0, d: { p: "South" }, e: 0 };

console.log("1. there and back");
for (const one of [false, true]) {
  const S = walk(FIVE, one), who = one ? "a dashboard: " : "a slide: ";
  let r = run(S, ["a", "b", "c", "d", "e"]); check(r === "all, p=North, p=North, p=South, p=South", who + "on the way there a step with no view leaves the charts as they stand", r);
  r = run(S, ["d", "c", "b", "a", null]); check(r === "p=South, p=North, p=North, all, all", who + "on the way back each step as it stood", r);
  r = run(S, ["a", "b", "c", "b", "c", "d", "c"]); check(r === "all, p=North, p=North, p=North, p=North, p=South, p=North", who + "to and fro", r);
}

console.log("2. come back to from the next slide");
{ const S = walk(FIVE); let r = S.go("e", null, true); check(r === "p=South", "its last step stands under what the steps before it lay", r);
  r = run(S, ["d", "c", "b", "a", null]); check(r === "p=South, p=North, p=North, all, all", "and back through them, though none was walked here", r);
  const N = walk({ a: 0, b: 0 }); r = N.go("b", null, true); check(r === "all" && N.puts === 0, "steps that keep no view: nothing is laid and nothing drawn again", [r, N.puts]); }

console.log("3. what the presenter pressed");
{ const S = walk(FIVE); S.go("a"); S.now = { p: "West" }; let r = run(S, ["b", "c", "d", "c", "b", "a"]); check(r === "p=North, p=North, p=South, p=North, p=North, p=West", "a press on a step is there again when it is come back to", r);
  const L = walk(FIVE); L.go("a"); L.go("b"); L.now = { p: "East" }; r = run(L, ["c", "b"]); check(r === "p=East, p=East", "also a press on a step with a view of its own, the step after it keeping none", r);
  const M = walk(FIVE, true); M.go("a"); M.go("b"); M.now = { p: "East" }; r = run(M, ["c", "b", "a", "b"]); check(r === "p=East, p=East, all, p=North", "a dashboard's too; taken again on the way there it is the step's own view", r);
  const T = walk({ a: 0, b: 0, c: { p: "North" } }); T.go("a"); T.go("b"); T.now = { p: "West" }; r = T.go("a"); check(r === "p=West", "no step on the way back laid a view: the press stays, as ever", r);
  const U = walk(FIVE); run(U, ["a", "b", "c"]); U.now = { p: "West" }; r = U.go("b"); check(r === "p=North", "a step with a view of its own lays it again", r); }

console.log("4. two pages on one slide, a chip pressed, a story that forks");
{ const S = walk({ a: 0, b: { p: "North" }, c: { q: "May" }, d: 0 }); let r = run(S, ["a", "b", "c", "d"]); check(r === "all, p=North, p=North q=May, p=North q=May", "each step its own page's charts", r);
  r = run(S, ["c", "b", "a"]); check(r === "p=North q=May, p=North, all", "back: the other page's charts give their view up too", r);
  S.reset(); S.now = {}; r = S.go("d", null, true); check(r === "p=North q=May", "come back to: both", r);
  const T = walk(FIVE); r = [T.go("d"), T.go("c"), T.go("a")].join(", "); check(r === "p=South, p=North, all", "pressed straight to a later step, then back to ones never seen: as the story has them", r);
  const F = walk({ a: 0, b: { p: "North" }, c: { p: "South" }, d: 0 }); r = [F.go("a", ["a"]), F.go("c", ["a", "c"]), F.go("d", ["a", "c", "d"]), F.go("c", ["a", "c"]), F.go("a", ["a"])].join(", "); check(r === "all, p=South, p=South, p=South, all", "along the path that was taken, never the other", r);
  F.reset(); F.now = {}; r = F.go("d", ["a", "c", "d"], true); check(r === "p=South", "and come back to along it", r); }
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
