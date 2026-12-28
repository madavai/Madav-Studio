"""A figure asked once: the ledger (plan step PF1 of docs/plan-editor.md; the deep review's D1, observations 276 and 338).

A page's engine keeps one book of answers (templates/views/lib/widgets/ledger.js, PORTAL.ledger), kept per data and per question,
nothing by the clock. tools/check-ledger.mjs reads that part alone, in Node, and where the engine and the editing screen ask it."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Ledger(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_a_figure_is_asked_once_and_stays_exact(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-ledger.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
