"""One Undo (plan step OL3; the owner's observation 253: "one history per open document, the same on slides and dashboards"): the
rule of a line of steps stands in one place, templates/history.js (PORTAL.history); the editing screen, a dashboard's engine and
the shell's line of what is done with slides each make their line there and keep no stack of their own. tools/check-history.mjs
reads the rule alone, in Node; this runs it."""
import os
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class History(unittest.TestCase):
    def test_the_rule_alone(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-history.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
