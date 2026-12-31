// The page's reader of a presentation slide (templates/brand.js) on one file, for tests/test_brand.py, which holds its drawings to the
// goldens frozen from the build's reader before plan step D2 deleted it (tests/templates/golden/):
//   node tools/check-template.mjs special <file.pptx> <slide part | first> <key> [roles]   a slide as the reader draws it
//   node tools/check-template.mjs one <file.pptx> <cover | closing>                         its first slide as a theme's own cover or closing (`one`)
//   node tools/check-template.mjs preset '<[[kind, w, h, adjusts], ...]>'                   the presentation format's own forms (templates/canvas.js, `preset`)
// and the rules of the company's settings the build has too (engine/company.py):
//                                                            node tools/check-template.mjs colours '<json>' | mark <file.svg>
//                                                            node tools/check-template.mjs terms '<json>' '<neutral>' | words '<json>' '<[[text, lang], ...]>' '<neutral>' | ops '<[list, ...]>'
import fs from "fs";
import { execFileSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const script = (name) => execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", name], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 });   // a template by the one rule (engine/parts.py): the large scripts are folders of parts
globalThis.PORTAL = process.env.PORTAL_THEME ? { theme: JSON.parse(fs.readFileSync(process.env.PORTAL_THEME, "utf8")) } : {};      // what the build left of the theme (engine/theme.py, `page`)
for (const f of ["canvas-model-rounding.js", "cells-table-rules.js", "cells-app-alone.js", "canvas.js", "brand-names-words-colours.js", "brand.js"]) new Function(script(f))();      // the canvas first: the reader draws a presentation program's forms by its `preset`
const B = PORTAL.brand, [mode, a, b, c, d] = process.argv.slice(2);
const out = (v) => process.stdout.write(JSON.stringify(v));
try {
  if (mode === "special") out(await B.special(new Uint8Array(fs.readFileSync(a)), b, c, d === "roles"));
  else if (mode === "one") out(await B.one(new Uint8Array(fs.readFileSync(a)), b, path.basename(a)));
  else if (mode === "preset") out(JSON.parse(a).map((q) => PORTAL.canvas.preset(q[0], q[1], q[2], q[3] || {})));
  else if (mode === "colours") out(B.colours(JSON.parse(a)));
  else if (mode === "css") out(B.css(B.colours(JSON.parse(a))));
  else if (mode === "mark") out(B.mark(fs.readFileSync(a, "utf8")));
  else if (mode === "terms") out(B.terms(JSON.parse(a), JSON.parse(b)));
  else if (mode === "ops") out(JSON.parse(a).map((g) => B.ops(g)));      // the blocks of Ops KPIs a company lists (engine/company.py, ops)
  else if (mode === "words") {                                       // the boot script's rule (templates/shell.html) on the company's words
    new Function("PORTAL", fs.readFileSync(path.join(ROOT, "templates", "shell.html"), "utf8").match(/PORTAL\.words = function[^\n]*/)[0])(PORTAL);
    const T = B.terms(JSON.parse(a), JSON.parse(c)); out(JSON.parse(b).map(([s, l]) => PORTAL.words(s, l, false, T)));
  }
  else throw new Error("unknown mode " + mode);
} catch (e) { out({ error: e.message, words: !!e.words }); }
