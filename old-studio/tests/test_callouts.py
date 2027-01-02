"""Callouts on data points (plan step Y2 of docs/plan-editor.md, section 17; the owner's observation 95, idea E, and observation 158:
"Hide, come back").

One rule, PORTAL.callouts (templates/callouts.js): a chart's `co` (a note a point, the point named by the canvas's one rule), which
notes stand and how many are hidden by the points a drawing holds, and where a note stands for any chart form. tools/check-callouts.mjs
checks the pure rules in Node. This holds that it passes, that the page carries the rule, that the canvas, the renderer and a dashboard's
tiles keep and lay it, and that the editing screen offers it once for a slide and a dashboard, switched by the core engine's row `notes`."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


def body(src, head):
    """A function of a script, from its head to the next function that stands as deep."""
    i = src.index(head)
    pad = src[src.rindex("\n", 0, i) + 1:i]
    j = src.find("\n" + pad + "function ", i + 1)
    return src[i:j if j > 0 else len(src)]


class Callouts(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-callouts.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_kept_and_laid(self):
        self.assertIn('<script id="shell-callouts" data-part>\n/*@include callouts-kept-note-notes.js*/\n/*@include callouts.js*/', read("templates", "shell.html"))
        self.assertIn("CO.clean(o.co)", read("templates", "canvas", "objects.js"))
        self.assertIn("CO.lay(n, q.co || null)", read("templates", "canvas", "renderer.js"))
        # a tile's notes are cleaned by their own rule in the one cleaner of what a tile wears (F682), and every cleaner of a tile asks it
        lines, heads, kpi = (read("templates", "views", "lib", "widgets", f) for f in ("lines.js", "heads.js", "kpi.js"))
        wear = body(lines, "function wearIn(")
        self.assertIn('["co", PORTAL.callouts]', wear)
        self.assertIn("x[1].clean(d[x[0]])", wear)
        self.assertIn("o[x[0]] = v", wear)
        self.assertIn("wearIn(out, d, ", body(lines, "function clean(d) {"))      # a chart, and a tile of every other kind
        self.assertIn("wearIn(o, d, true)", body(heads, "function foreign(d) {"))      # a chart of another source
        self.assertIn("wearIn(winKeep(s, it, true), it, true)", body(kpi, "function tidy("))      # a page's standard tile
        self.assertIn("PORTAL.callouts.lay(node, it.co)", read("templates", "views", "lib", "widgets", "reading.js"))
        self.assertIn("notes.js", read("templates", "editor", "parts.txt"))

    def test_one_switch(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        row = [r for r in core if r["id"] == "notes"]
        self.assertEqual(len(row), 1)
        self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"))
        self.assertIn('coreOn("notes")', read("templates", "editor", "notes.js"))


if __name__ == "__main__":
    unittest.main()
