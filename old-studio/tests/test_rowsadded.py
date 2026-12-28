# Rows added to a source are never lost, and what cannot be counted is named before they are added (step DW1, the point F590; tools/check-rowsadded.mjs)
import pathlib
import shutil
import subprocess
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent


@unittest.skipUnless(shutil.which("node"), "Node is not installed")
class RowsAdded(unittest.TestCase):
    def test_the_rules(self):
        out = subprocess.run(["node", str(ROOT / "tools" / "check-rowsadded.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, encoding="utf-8", cwd=str(ROOT))
        self.assertEqual(out.returncode, 0, out.stdout[-3000:])


if __name__ == "__main__":
    unittest.main()
