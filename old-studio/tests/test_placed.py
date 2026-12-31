"""A chart's sentences on its scale, and a person's names that read like them (step WO1, point F529; decision 10107).

A frame of the word list is tried on any text that shows, so a frame such as "... across" was laid on a member called "Walk across" and on a
presentation called "What we do across". A sentence the app puts on a scale is therefore read in its own place alone (`PLACED` of
templates/shell/languages.js, each with its place; `tPlaced` of templates/shell/speak.js). tools/check-placed.mjs reads both files in Node and
holds, for every such frame, in French and Spanish, that it speaks in its place and is laid on no name anywhere else.

What a chart draws is also what its figures leave the app as (a workbook, copied cells, a presentation file): no word of it carries the mark
nobody sees (U+2060) that tells two entries of the list apart."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DRAWS = ["templates/viewer.js", "../packages/ground-words/src/plot-whether-less-measure.ts"] + ["templates/views/lib/widgets/" + n for n in ("kpi.js", "forms.js", "coldraw.js", "stock.js", "pie2.js", "small.js", "goals.js", "fillmap.js", "plot.js")]


class Placed(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_a_scale_speaks_in_its_place_and_a_name_stays(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-placed.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, cwd=ROOT)
        said = run.stdout.decode("utf-8", "replace")
        self.assertEqual(run.returncode, 0, said)
        self.assertIn("All checks passed", said)

    def test_what_a_chart_draws_carries_no_unseen_mark(self):
        for name in DRAWS:
            with open(os.path.join(ROOT, *name.split("/")), encoding="utf-8") as f:
                t = f.read()
            if name.endswith("fillmap.js"):
                with open(os.path.join(ROOT, "..", "packages", "ground-counting", "src", "fillmap-name-matched-country.ts"), encoding="utf-8") as f:
                    t += f.read()
            self.assertFalse("\\u2060" in t or "\u2060" in t, name + " draws a word with the unseen mark: its figures leave the app with it")


if __name__ == "__main__":
    unittest.main()
