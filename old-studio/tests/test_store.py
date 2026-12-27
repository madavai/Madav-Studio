"""The shared store's rule (functions/api/store.js), against a stand-in for the store. Needs Node; skipped without it."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Store(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_store_joins_what_browsers_send_by_one_fixed_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-store.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
