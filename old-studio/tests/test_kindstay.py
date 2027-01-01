"""A kind chosen by hand stays (step R-Filter-2, docs/briefs/R-Filter-2.md; the point F492 of tests/points.json; decision 10239).

One rule of the reader (`pgKept`, `pgChose` of templates/ingest.js), asked by a Save and by every door another file's rows come in by.
tools/check-kindstay.mjs holds it in Node, each answer worked out beforehand; tools/check-kindfamily.mjs over a made family of a
thousand sources, each beside what main says (tests/kinds_family.json); the folder with autopilot and the message with its
Undo are the walk's block "R-Filter-2"."""
import os
import shutil
import subprocess
import unittest
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class KindStays(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_choice_stays(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-kindstay.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_choice_on_its_column(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-kindfamily.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    def test_one_rule_in_one_place(self):
        with open(os.path.join(ROOT, "templates", "ingest.js"), encoding="utf-8") as f:
            s = f.read() + "".join(open(os.path.join(ROOT, "..", "packages", "ground-reading", "src", g), encoding="utf-8").read() for g in ("ingest-cells.ts", "ingest-figures.ts", "ingest-tables.ts", "ingest.ts")) + open(os.path.join(ROOT, "..", "packages", "ground-keeping", "src", "ingest-browser-store-unsaved.ts"), encoding="utf-8").read()
        self.assertEqual(s.count("data.kinds = nw.kinds"), 0, "a reading never replaces the kinds a person chose")
        self.assertEqual(s.count("pgChose(data, old, nw.kinds)"), 1)
        with open(os.path.join(ROOT, "templates", "shell", "documents.js"), encoding="utf-8") as f:
            page = f.read() + moved.left()
        self.assertEqual(page.count("map.kinds = old.kinds"), 0, "a Save hands the choices with the record, each led to its heading once, never a second time by a heading typed anew")


if __name__ == "__main__":
    unittest.main()
