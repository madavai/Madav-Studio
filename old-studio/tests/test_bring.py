"""Bring your figures at full width, every column kept, then a Charts step (plan step U10 of docs/plan-editor.md; the owner's
observations 93 and 108).

What a file's columns become and which rows are not counted are the reader's rules (anyRead and rowsOut in templates/ingest.js); the
Charts step's list (the proposals ticked, added to from the gallery and reordered) is PORTAL.inserts.picks in
templates/views/lib/widgets/inserts.js. Each names no screen. tools/check-bring.mjs reads them alone, in Node; this holds that it
passes, and that the window, the engine and the page ask them instead of deciding again."""
import os
import shutil
import subprocess
import unittest

from engine import parts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Bring(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-bring.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_window_asks_the_rules(self):
        shell = parts.read("shell.js")
        start = shell.index("function brOpen(")
        win = shell[start:shell.index("function pgBase(", start)]
        for asked in ("PK.start(", "PK.tick(", "PK.add(", "PK.order(", "PK.chosen(", "PK.gallery(", "PK.same(", "PORTAL.sorter(", "PORTAL.chooser.row(", "count: st.count"):
            self.assertIn(asked, win)
        for gone in ("br-side", "br-map", "br-plan", "Built at once: "):
            self.assertNotIn(gone, win, "the left part of the window is gone")
        self.assertIn("built = o.charts ? picked(desc, o.charts) : null;", read("templates", "views", "lib", "kpihost.js"))
        self.assertIn("o.charts = d.charts", read("templates", "views", "sheet.js"))

    def test_nothing_is_left_out_by_itself(self):
        src = read("..", "packages", "ground-reading", "src", "ingest-tables.ts")
        start = src.index("function anyRead(")
        body = src[start:]
        self.assertNotIn('why = "many"', body)
        self.assertNotIn('why = "same"', body)
        self.assertNotIn('"empty"; notes.left.push', body)
        self.assertIn("rowsOut(best.slice(0, hi), body, count)", body)


if __name__ == "__main__":
    unittest.main()
