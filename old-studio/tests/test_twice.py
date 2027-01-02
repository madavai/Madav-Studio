"""Nothing is counted twice (step R-Twice, docs/briefs/R-Twice.md; the points F460, F497 and F498 of tests/points.json; decisions 10248 to 10250).

One question says whether a row adds up the rows over it, the reader's own (`rowsOut` of templates/ingest.js), asked by a
sheet being typed in through `PORTAL.cells.adds`. tools/check-twice.mjs holds it through every order of up to three acts on
small sheets, each beside the plain answer worked out from the rows and beside main (tests/twice_main.json)."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class NothingTwice(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_order_of_acts(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-twice.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    def test_one_question_in_one_place(self):
        s = read("templates", "ingest.js") + "".join(read("..", "packages", "ground-reading", "src", f) for f in ("ingest-cells.ts", "ingest-figures.ts", "ingest-tables.ts", "ingest.ts")) + read("..", "packages", "ground-keeping", "src", "ingest-browser-store-unsaved.ts")
        self.assertEqual(s.count("var A_TOTAL ="), 1, "the words for a total stand once, in the reader")
        cells = read("templates", "cells.js") + read("..", "packages", "ground-sheet", "src", "cells.ts") + read("..", "packages", "ground-sheet", "src", "cells-app-alone.ts") + read("..", "packages", "ground-sheet", "src", "cells-table-rules.ts") + read("..", "packages", "ground-values", "src", "cells-cleaners.ts") + read("..", "packages", "ground-figures", "src", "cells-figures-dates.ts")
        self.assertEqual(cells.count("IN.totalWord(t)"), 1, "a sheet asks the reader's word, never a list of its own")
        self.assertEqual(cells.count("function addsUp("), 1)


if __name__ == "__main__":
    unittest.main()
