"""The presentation format's own preset shapes, read from their table (plan step SH1 of docs/plan-editor.md, section 17; the owner's
observation 172: "these shapes should have the features like [presentation program] shapes, where they can be connected and shapes
can be changed").

The format is an open standard and the standard itself defines each preset as data. templates/canvas/presetdefs.js is that data as
values (written by tools/make-presets.py), read by one rule of the canvas (`defOf`, `defHandles` in templates/canvas/objects.js).
tools/check-presets.mjs checks the rule in Node. This holds that it passes, that the table is values and names no company, and that
the canvas asks the one rule for a shape's outline, its sites and its handles."""
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Presets(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_reader_is_exact(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-presets.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_table_is_values(self):
        t = read("templates", "canvas", "presetdefs.js")
        rows = re.findall(r'^    (\w+): \[("[^"]*",){5}"[^"]*"\],?$', t, re.M)
        self.assertEqual(len(rows), 176)
        self.assertNotRegex(t, r"function|=>|\beval\b|<script|javascript:")
        self.assertIn("presetdefs.js", read("templates", "canvas", "parts.txt"))

    def test_the_canvas_asks_the_one_rule(self):
        o = read("templates", "canvas", "objects.js")
        self.assertIn("defOf(k, w, h, av)", o)                       # a shape's outline
        self.assertIn("defOf(q.p, +q.w || 0, +q.h || 0, av)", o)     # its connection sites
        self.assertIn("defHandles(p, w, h, av0)", read("templates", "canvas", "forms.js"))      # its adjust handles


if __name__ == "__main__":
    unittest.main()
