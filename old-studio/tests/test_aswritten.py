"""A file is read as it is written (step RD1): tools/check-aswritten.mjs and tools/check-floor.mjs, whose answers were worked out by hand before the build."""
import shutil
import subprocess
import unittest

from engine.ingest import table
from engine.paths import ROOT


class AsWritten(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_reader(self):
        for tool in ("check-aswritten.mjs", "check-floor.mjs"):      # the answers worked out by hand; no row and no figure less than before the step
            run = subprocess.run(["node", str(ROOT / "tools" / tool)], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, encoding="utf-8")
            self.assertEqual(run.returncode, 0, run.stdout)
            self.assertNotIn("FAIL", run.stdout)

    def test_a_day_with_full_stops_stands_first(self):      # the same rule as `dayFirst` of templates/ingest.js
        for days, first in ((["05.01.2026", "06.01.2026"], True), (["05/01/2026", "06/01/2026"], False), (["12.31.2025", "01.05.2026"], False), (["05/01/2026 10:00:00.5", "06/01/2026 10:00:00.5"], False)):
            self.assertIs(table.day_first(days), first, days)
        self.assertEqual([table.month(d, None, table.day_first(["05.01.2026", "06.01.2026"])) for d in ("05.01.2026", "06.01.2026")], ["2026-01", "2026-01"])


if __name__ == "__main__":
    unittest.main()
