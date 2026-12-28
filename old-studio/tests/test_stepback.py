"""Going back over a step that laid a view (step SW2, docs/briefs/SW2.md; the point F637 of tests/points.json).

One walk of the steps' views for a slide and a dashboard, PORTAL.canvas.viewWalk (templates/canvas/guides.js), pure but for its surface's
own hooks. tools/check-stepback.mjs checks it in Node, each answer worked out by hand. This holds that it passes and that both surfaces
tell it which steps led to the one that stands."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class StepBack(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_walk(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-stepback.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    def test_both_surfaces_say_the_way(self):
        for f in (("templates", "views", "lib", "slide.js"), ("templates", "views", "lib", "widgets", "kpi.js")):
            s = read(*f)
            self.assertIn(".viewWalk(", s, f[-1])
            self.assertIn(".way()", s, f[-1])
            self.assertIn(".landing()", s, f[-1])


if __name__ == "__main__":
    unittest.main()
