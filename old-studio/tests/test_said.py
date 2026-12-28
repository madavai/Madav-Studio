"""What the app says, made once (step EN9, observation 459, rows 16 to 18 of docs/briefs/EN1-audit.md): the message at the foot, "click
again" on a button and a notice at the corner stand in templates/said.js (PORTAL.said). tools/check-said.mjs runs it alone in Node; that no
other file makes one is the core engine's guard (tests/test_core_engine.py, rule b)."""
import os
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Said(unittest.TestCase):
    def test_the_three_makers_alone(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-said.mjs")], capture_output=True, text=True, encoding="utf-8", cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
