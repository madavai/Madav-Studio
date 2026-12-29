"""The page's code shrunk, never scrambled (step PF10; the owner's Q3, "Shrink, no eval"): engine/build/shrink.py.

Every script of the page parses after shrinking and has its inner names shortened; the same text gives the same text; a sample of
the language's corners runs alike before and after; a script's top names, properties and keys are never renamed; no file runner and no
`eval` stands in the page or in what a file carries.
"""
import os
import re
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

from engine.build import lean, shrink, portal

ROOT = Path(__file__).resolve().parents[1]
NODE = shutil.which("node")

SAMPLE = r"""
var log = [];
var top1 = (function () {
  var counter = 0, other = { counter: 1, get value() { return counter + this.counter; }, "quoted": 2, 3: 4 };
  function add(amount, again) { counter += amount; return again ? add(amount) : counter; }
  var named = function inner(n) { return n > 0 ? inner(n - 1) + 1 : 0; };
  try { throw new Error("x"); } catch (error) { var caught = error.message; log.push(caught); }
  for (var key in other) log.push(key);
  for (var i = 0, n = 3; i < n; i++) log.push(i);
  var pick = counter ? { a: 1 } : { b: 2 }, re = /a\/b/g, half = 10 / 2 / 5;
  switch (half) { case 1: log.push("one"); break; default: log.push("other"); }
  var plus = 1, minus = 2, sum = plus + +minus - -minus;
  var later = function () { return typeof undeclared === "undefined" && window_like; };
  var a = 7, b = function (x) { var a = x; return function () { return a + b.length; }; };
  log.push(add(2, true), named(4), other.value, other.quoted, other[3], re.test("a/b"), half, sum, JSON.stringify(pick), b(5)(), later(), a);
  return { add: add, log: log };
})();
var window_like = "global kept";
top1.add(1);
log.push(top1.log === log, window_like);
console.log(JSON.stringify(log));
"""


class Shrink(unittest.TestCase):
    def test_the_sample_runs_alike(self):
        out = shrink.js(lean.js(SAMPLE))
        self.assertIsNone(shrink.why(lean.js(SAMPLE)))
        self.assertLess(len(out), len(lean.js(SAMPLE)) * 0.8)
        for kept in ("window_like", "top1", ".counter", "counter:", "get value()", '"quoted"', "log.push", ".add"):
            self.assertIn(kept, out)
        for gone in ("amount", "again", "caught", "inner", "error"):
            self.assertNotRegex(out, r"\b%s\b" % gone)
        if not NODE:
            self.skipTest("no node")
        res = []
        for text in (SAMPLE, out):
            with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as f:
                f.write(text)
            try:
                res.append(subprocess.run([NODE, f.name], capture_output=True, text=True, timeout=60).stdout)
            finally:
                os.unlink(f.name)
        self.assertTrue(res[0].strip())
        self.assertEqual(res[0], res[1])

    def test_what_it_does_not_follow_is_left_as_it_was(self):
        for text in ("var f = (a) => a;\n", "let x = 1;\n", "var o = { a, b };\n", "function f() { with (o) { x; } }\n", "var t = `${a}`;\n"):
            self.assertIsNotNone(shrink.why(text), text)
            out = shrink.js(text)
            self.assertNotIn("\n\n", out)
        self.assertEqual(shrink.js("var t = `${a}`;\n"), "var t = `${a}`;\n")      # a template with a place: not read at all

    def test_every_script_of_the_page_is_renamed_parses_and_is_the_same_twice(self):
        html = portal.compose()
        names = []
        for m in re.finditer(r'<script(?: type="text/plain")? id="([\w-]+)"(?: data-part)?>(.*?)</script>', html, re.S):
            sid, text = m.groups()
            if sid.startswith("css-") or sid == "viewer-slice":
                continue
            self.assertNotRegex(text, r"PORTAL\.run\b|\beval\(", sid)
            names.append((sid, text))
        self.assertGreater(len(names), 60)
        # every part a script is made of is renamed: none falls back to spaces alone
        for m in re.finditer(r"/\*@include ([\w./-]+\.js)\*/", (ROOT / "templates" / "shell.html").read_text(encoding="utf-8")):
            from engine import parts
            text = lean.js(parts.read(m.group(1)).strip())
            if not parts.read(m.group(1)).startswith("// Made by tools/bridge.mjs "):
                self.assertIsNone(shrink.why(text), m.group(1))
            self.assertEqual(shrink._js(text, True), shrink.js(text), m.group(1))           # the same text twice, cache or none
        if not NODE:
            self.skipTest("no node")
        d = tempfile.mkdtemp()
        try:
            files = []
            for i, (sid, text) in enumerate(names):
                p = os.path.join(d, "%03d-%s.js" % (i, sid))
                Path(p).write_text(text, encoding="utf-8")
                files.append(p)
            script = "for (const f of process.argv.slice(1)) { try { new (require('vm').Script)(require('fs').readFileSync(f, 'utf8'), { filename: f }); } catch (e) { console.log(f + ': ' + e.message); } }"
            r = subprocess.run([NODE, "-e", script] + files, capture_output=True, text=True, timeout=300)
            self.assertEqual(r.stdout.strip(), "", r.stdout[:2000])
        finally:
            shutil.rmtree(d)


if __name__ == "__main__":
    unittest.main()
