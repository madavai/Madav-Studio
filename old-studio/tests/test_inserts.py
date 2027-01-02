"""What a document's insert bar holds and the chart a column makes (plan step U2 of docs/plan-editor.md; the owner's observations 92,
94 and 108).

Which chips a document's insert bar holds (a dashboard: Text, Table, Chart, Steps, Ask Madav), Text's seeds, and the chart each column
of a data set makes are rules of values in one part of the KPI engine, templates/views/lib/widgets/inserts.js (PORTAL.inserts), which
names no page and no screen. tools/check-inserts.mjs reads that part alone, in Node; this holds that it passes, and that the editing
screen and a dashboard built from a file ask it instead of deciding again."""
import os
import shutil
import subprocess
import unittest

from engine import parts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Inserts(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_of_the_bar_and_the_columns_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-inserts.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_screen_and_the_engine_ask_the_one_rule(self):
        self.assertEqual(parts.names("views/lib/widgets.js")[:2], ["tabs.js", "inserts.js"])
        ed = parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js") + parts.read("../../packages/ground-values/src/hero-band-kept.ts")
        self.assertIn("P.inserts.bar(barKind())", ed)
        self.assertNotRegex(ed, r"TOOLS\.filter\(function ?\(t\) \{\s*return !\(E\.dk", "the bar's chips are the rule's, never filtered in the screen")
        eng = parts.read("views/lib/widgets.js")
        self.assertIn("PORTAL.inserts.column(", eng.split("function byCol(")[1].split("\n  }\n")[0])
        with open(os.path.join(ROOT, "templates", "views", "lib", "kpihost.js"), encoding="utf-8") as f:
            host = f.read()
        self.assertIn("PORTAL.inserts.column(", host.split("function auto(")[1].split("function lay(")[0])


if __name__ == "__main__":
    unittest.main()
