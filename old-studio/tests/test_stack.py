"""The parts of a stacked chart (plan step U15f; the owner's observation 136: "why is there a white line? ... all lines should look super
professional and perfect"). Each part's top as a share of its stack, cumulative, each drawn from the stack's base with the lower parts in
front, is one rule of values, templates/stack.js (PORTAL.stack), asked by the engine's columns, bars and areas, the pages' month chart and
a downloaded file's viewer. tools/check-stack.mjs reads it alone, in Node; this holds that it passes."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Stack(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_parts_of_a_stack_are_one_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-stack.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
