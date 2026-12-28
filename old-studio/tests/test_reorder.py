"""One drag in every list (step EN10, observation 459, row 14 of docs/briefs/EN1-audit.md): a thing is put elsewhere in its list by
templates/reorder.js (PORTAL.reorder) alone. tools/check-reorder.mjs runs its pure rule in Node; that no other file moves one by a drag of
its own, and that the pages to present have one list, is the core engine's guard (tests/test_core_engine.py, rule b)."""
import os
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Reorder(unittest.TestCase):
    def test_the_order_alone(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-reorder.mjs")], capture_output=True, text=True, encoding="utf-8", cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
