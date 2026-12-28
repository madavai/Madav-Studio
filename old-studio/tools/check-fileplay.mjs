// A file's dashboard downloaded keeps its what-if sliders (step FD3): node tools/check-fileplay.mjs
// The rule of templates/fileplay.js (PORTAL.fileplay) is pure: no page, no screen. Read here alone, it must give the sliders' product as
// the app counts it; the viewer, which reads a file, must ask it and carry it.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "fileplay.js"), "utf8");
const W = { PORTAL: {} }; new Function("window", "globalThis", SRC)(W, W);
const F = W.PORTAL.fileplay, J = JSON.stringify;
check(!/\b(document|localStorage|querySelector|addEventListener|getComputedStyle|Date)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the part names no page, no screen, no store and no clock: values only");

const w = F.what([["w:a", "Units"], ["w:b", "Price"]], [10, 20]);
check(Math.abs(w.f - 1.32) < 1e-12 && J(w.said) === J([["Units", 10], ["Price", 20]]), "the sliders' product, as the app counts it (+10% and +20%: times 1.32)", J(w));
check(J(F.what([["a", "A"], ["b", "B"]], [0, -10])) === J({ f: 0.9, said: [["B", -10]] }) && J(F.what([["a", "A"]], [80])) === J({ f: 1.5, said: [["A", 50]] }) && J(F.what([["a", "A"]], [])) === J({ f: 1, said: [] }), "a slider at 0 says nothing; a slider is kept within −50 and 50");
// the viewer carries the rule
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
const vw = read("templates", "viewer.js"), sh = read("templates", "shell.html");
check(/PORTAL\.fileplay\.what\(/.test(vw) && J(Object.keys(F)) === J(["what"]), "the viewer counts the sliders by it; the budget's rules left with the Budget (step BU1)");
const vs = sh.slice(sh.indexOf('id="viewer-src"'), sh.indexOf("</script>", sh.indexOf('id="viewer-src"')));
check(/@include fileplay\.js/.test(vs) && /<script id="shell-fileplay" data-part>\s*\/\*@include fileplay\.js\*\//.test(sh), "the rule goes along in a downloaded file's viewer, and in the app");

console.log(bad ? bad + " failed" : "all passed");
