"""The reader's memory of a cell's rules (step HF8): a text answers once a reading, and never with another column's answer.

tools/check-cellrules.mjs reads awkward columns side by side and each by itself, and columns whose answers were worked out by hand; it
breaks the memory, and the rules it stands on, seven ways on purpose and must see each."""
import shutil
import subprocess
import unittest

from engine.paths import ROOT


@unittest.skipUnless(shutil.which("node"), "Node is not installed")
class CellRules(unittest.TestCase):
    def test_a_cell_beside_others_is_read_as_it_is_alone(self):
        run = subprocess.run(["node", str(ROOT / "tools" / "check-cellrules.mjs")], capture_output=True, text=True, encoding="utf-8", timeout=300)
        self.assertEqual(run.returncode, 0, run.stdout[-3000:] + run.stderr[-2000:])


if __name__ == "__main__":
    unittest.main()
