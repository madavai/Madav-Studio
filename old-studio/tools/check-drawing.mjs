// A cover's or a closing slide's kept drawing (step SEC, the deep review's S5, second half): `PORTAL.brand.drawing` reads it again by the
// emblem's own rule before the show puts it into the page (templates/present/mode.js, `drawn`). Two things are held:
//   1. nothing is lost: every drawing the page's own reader makes of every test file (tests/templates/*.pptx, as a cover and a closing)
//      comes back the same, but for the mark on its ids;
//   2. nothing runs: drawings that carry a script, a handler, foreign content, a link, a picture from elsewhere or text after the
//      drawing come back with none of it.
// Run by tests/test_sec.py; on its own: node tools/check-drawing.mjs
import fs from "fs";
import { execFileSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const script = (name) => execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", name], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 });
globalThis.PORTAL = {};
for (const f of ["canvas-model-rounding.js", "cells-table-rules.js", "cells-app-alone.js", "canvas.js", "brand-names-words-colours.js", "brand.js"]) new Function(script(f))();
const B = PORTAL.brand;
let bad = 0;
const check = (ok, what) => { console.log((ok ? "  ok    " : "  FAIL  ") + what); if (!ok) bad++; };

// 1. nothing of the reader's own drawings is lost
const self = (s) => s.replace(/<(\w+)([^>]*)><\/\1>/g, "<$1$2/>");
let n = 0, same = 0;
const dir = path.join(ROOT, "tests", "templates");
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".pptx")).sort()) {
  for (const w of ["cover", "closing"]) {
    let d; try { d = await B.one(new Uint8Array(fs.readFileSync(path.join(dir, f))), w, f); } catch (e) { continue; }
    for (const it of (d.screen && d.screen.items) || []) if (it.svg) { n++; if (self(B.drawing(it.svg).replace(/emb-/g, "")) === self(it.svg)) same++; }
  }
}
check(n > 100 && same === n, "every drawing of the test files comes back as it was, but for its ids' mark (" + same + " of " + n + ")");
check(B.drawing(B.drawing('<g id="a"><path d="M0 0L1 1" fill="url(#a)"/></g>')) === B.drawing('<g id="a"><path d="M0 0L1 1" fill="url(#a)"/></g>'), "read again, the answer gives itself");

// 2. nothing runs
const HOSTILE = [
  '<script>window.__x=1</script><rect width="1" height="1"/>',
  '<rect width="1" height="1" onload="window.__x=1"/>',
  '<g onclick=window.__x=1><rect width="1" height="1"/></g>',
  '<foreignObject><div xmlns="http://www.w3.org/1999/xhtml"><img src=x onerror="window.__x=1"></div></foreignObject>',
  '<a href="javascript:window.__x=1"><rect width="1" height="1"/></a>',
  '<image href="javascript:window.__x=1" data-part="ppt/media/image1.png"/>',
  '<image xlink:href="https://example.invalid/t.png" width="1" height="1"/>',
  '<rect style="fill:url(https://example.invalid/t)" width="1" height="1"/>',
  '<set attributeName="href" to="javascript:window.__x=1"/><animate attributeName="onload"/>',
  '<rect width="1" height="1"/></svg><img src=x onerror="window.__x=1">',
  '<style>@import url(https://example.invalid/x.css)</style><rect width="1" height="1"/>',
  '<iframe src="https://example.invalid"></iframe><use href="https://example.invalid/x.svg#a"/>',
  '<rect width="1" height="1" data-part="&quot; onload=&quot;window.__x=1"/>',
  '<text>&lt;script&gt;</text><SCRIPT >window.__x=1</SCRIPT >',
];
const RUNS = /<\s*(script|foreignObject|iframe|a|set|animate|style|img)\b|\son[a-z]+\s*=|javascript:|https?:|\/\/example/i;
HOSTILE.forEach((h, i) => { const c = B.drawing(h); check(!RUNS.test(c), "a hostile drawing (" + (i + 1) + ") comes back with nothing that runs or reaches out: " + JSON.stringify(c).slice(0, 90)); });
check(B.drawing('<image data-part="ppt/media/image1.png" x="0" y="0" width="10" height="10" preserveAspectRatio="none"/>').indexOf('data-part="ppt/media/image1.png"') > 0, "a picture keeps its part's name, so the page sets its address from the file's own bytes");

// 3. the show reads it through the rule, at both places it draws a file's drawing
const mode = fs.readFileSync(path.join(ROOT, "templates", "present", "mode.js"), "utf8");
check((mode.match(/drawn\(it\.svg\)/g) || []).length === 1 && (mode.match(/fix\(drawn\(inner\)\)/g) || []).length === 1 && !/\+ it\.svg \+|fix\(inner\)/.test(mode), "the show puts a file's drawing into the page only through the rule");
if (bad) { console.log(bad + " failed"); process.exit(1); }
console.log("all passed");
