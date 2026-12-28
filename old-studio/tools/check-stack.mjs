// The parts of a stacked chart (plan step U15f): node tools/check-stack.mjs
// The rule of templates/stack.js (PORTAL.stack) is pure: no page, no screen. Read here alone, it must give each part's top as a share of
// its stack, cumulative, so a part ends exactly where the next begins (no gap, no overlap that shows), each drawn from the stack's base
// with the lower parts in front, the last one ending at exactly 100, at any figures; and the engine (which draws the pages' month chart too since plan step OL-5) and a
// downloaded file's viewer must all ask it (one rule in the app and in a file).
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "stack.js"), "utf8");
const W = {}; new Function("window", "globalThis", SRC)(W, W);
const S = W.PORTAL.stack, J = JSON.stringify;
check(!/\b(document|localStorage|querySelector|addEventListener|getComputedStyle)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the part names no page, no screen and no store: values only");

const a = S.parts([30, 50, 20]);
check(a.total === 100 && J(a.parts.map((p) => p.top)) === J([30, 80, 100]) && J(a.parts.map((p) => p.z)) === J([3, 2, 1]), "three parts: each ends where the next begins, the last at 100, the lower in front", J(a));
const b = S.parts([1, 0, -4, null, "x", 2]);
check(b.total === 3 && J(b.parts.map((p) => [p.i, p.top])) === J([[0, 33.33], [5, 100]]), "nothing, below zero or not a figure is no part; the others keep their place in the list", J(b));
check(J(S.parts([])) === J({ total: 0, parts: [] }) && J(S.parts([0, -1])) === J({ total: 0, parts: [] }) && J(S.parts(null)) === J({ total: 0, parts: [] }), "a column of nothing draws no stack");
// at any figures and many parts: tops only grow, written to a hundredth, the last exactly 100, and each part is as tall as its share
let ok = true, worst = 0;
for (let n = 1; n < 400; n++) {
  const vs = Array.from({ length: 1 + (n % 9) }, (_, i) => ((n * 7919 + i * 104729) % 1000) / (1 + (i % 3)));
  const r = S.parts(vs), t = vs.reduce((x, v) => x + Math.max(0, v), 0);
  let prev = 0; r.parts.forEach((p, k) => { if (!(p.top >= prev) || Math.abs(Math.round(p.top * 100) - p.top * 100) > 1e-6) ok = false; const want = p.v / t * 100, got = p.top - prev; worst = Math.max(worst, Math.abs(want - got)); prev = p.top; });
  if (r.parts.length && r.parts[r.parts.length - 1].top !== 100) ok = false;
}
check(ok && worst <= 0.011, "at any figures: the edges only grow, written to a hundredth, the last at exactly 100, each part as tall as its share within a hundredth", String(worst));
check(J(S.tops([2, -1, 3, "4"])) === J([2, 2, 5, 9]) && J(S.order(3)) === J([2, 1, 0]) && J(S.order(0)) === J([]), "an area's tops, cumulative (every part kept so the months line up); its parts painted from the highest to the base");
{ const s = S.signed([20, -30, -45, 0]), n = S.signed([1, 2]); check(s.hi === 20 && s.lo === -75 && J(s.up.parts.map((p) => p.i)) === J([0]) && J(s.down.parts.map((p) => [p.i, p.top])) === J([[1, 40], [2, 100]]) && n.lo === 0 && !n.down.parts.length && J(n.up) === J(S.parts([1, 2])), "with figures below zero: those above stand up from it, those below hang from it, each side by the same rule (step CP1f)"); }
// one rule asked everywhere a stacked chart is drawn, in the app and in a file
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
const forms = read("templates", "views", "lib", "widgets", "coldraw.js") + read("templates", "views", "lib", "widgets", "forms.js"), vw = read("templates", "viewer.js"), sh = read("templates", "shell.html");
check((forms.match(/PORTAL\.stack\.signed\(/g) || []).length >= 2 && /PORTAL\.stack\.tops\(/.test(forms) && /PORTAL\.stack\.signed\(/.test(vw) && /PORTAL\.colDraw\(/.test(vw) && !/PORTAL\.stack\.(tops|parts)\(/.test(vw),
  "the engine's stacked columns, bars and areas and a file's viewer all ask the one rule, the viewer's columns and areas through the one drawing (coldraw.js, step CP1g; the built-in pages' own file, which held a month chart of its own until plan step OL-5, left the code with step CL8)");
const vs = sh.slice(sh.indexOf('id="viewer-src"'), sh.indexOf("</script>", sh.indexOf('id="viewer-src"')));
check(/@include stack\.js/.test(vs) && /<script id="shell-stack" data-part>\s*\/\*@include stack\.js\*\//.test(sh), "the rule goes along in a downloaded file's viewer, and in the app");
check(!/members\[s\]\.c\) \+ ";height:" \+ \(v \/ max \* 84\)/.test(vw) && /kind === "columns" && stacked/.test(forms), "no part of a stack is laid on the one under it by a height of its own any more");

console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
