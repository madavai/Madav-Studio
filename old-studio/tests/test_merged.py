"""Merged cells: what is written in cells merged over several rows counts for each of them (step FF2, the point D102, decision 10198).

Until this step the reader never read a workbook's merges: North merged over three products counted for the first alone, and the other two
stood under "Not given". The rule: in a column of names or days the word counts for each row it covers, in a column of figures once, on its
first row; the sheet keeps it once, with its merges, and a formula reads a covered cell as empty (docs/reference/ingest.md). tools/check-merged.mjs
holds every case of docs/briefs/FF2-rules.md with an answer worked out beforehand; this runs it, and holds that the rule stands in one place."""
import shutil
import subprocess
import unittest

from engine.paths import ROOT


class Merged(unittest.TestCase):
    def test_one_rule(self):
        reader = (ROOT / "templates" / "ingest.js").read_text(encoding="utf-8") + "".join((ROOT.parent / "packages" / "ground-reading" / "src" / f).read_text(encoding="utf-8") for f in ("ingest-cells.ts", "ingest-figures.ts", "ingest-tables.ts", "ingest.ts")) + (ROOT.parent / "packages" / "ground-keeping" / "src" / "ingest-browser-store-unsaved.ts").read_text(encoding="utf-8")
        self.assertEqual(reader.count("function coveredIn("), 1, "which rows a merged cell covers is found in one place")
        self.assertEqual(reader.count("coveredIn("), 5, "its note, itself, and who asks: it is asked by the reader of a file and of a Save, and by the sheet kept beside a record")
        cells = "".join(p.read_text(encoding="utf-8") for p in (ROOT / "templates" / "cells.js", ROOT.parent / "packages" / "ground-sheet" / "src" / "cells.ts", ROOT.parent / "packages" / "ground-sheet" / "src" / "cells-app-alone.ts", ROOT.parent / "packages" / "ground-sheet" / "src" / "cells-table-rules.ts", ROOT.parent / "packages" / "ground-values" / "src" / "cells-cleaners.ts", ROOT.parent / "packages" / "ground-figures" / "src" / "cells-figures-dates.ts"))
        self.assertEqual(cells.count("function says1("), 1, "what a covered cell says on a data source's sheet is one rule")

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_case(self):
        run = subprocess.run(["node", str(ROOT / "tools" / "check-merged.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, encoding="utf-8", cwd=str(ROOT))
        self.assertEqual(run.returncode, 0, run.stdout[-3000:])
        self.assertNotIn("FAIL", run.stdout)


if __name__ == "__main__":
    unittest.main()
