"""A chart of several figures on two scales stands to its scale (step R-Drawn-3, point C20; decisions 10254 to 10258).

tools/scales-check.js draws Combined and Columns and line from made-up figures above nought, below it, on both sides, noughts, gaps, very large and very small, with and without a
person's own lowest and highest, with a trend, a year before laid over them and one member of a split as a line, and holds every figure against the height its scale says, worked out there by
a way that shares no code with the app; then the page downloaded beside the app."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


class Scales(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_figure_stands_where_its_scale_says(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "scales-check.js")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("each stands where its scale says", run.stdout)

    def test_combined_has_one_drawing_and_its_scales_one_rule(self):
        forms, viewer, axes = read("templates", "views", "lib", "widgets", "forms.js"), read("templates", "viewer.js"), read("templates", "views", "lib", "widgets", "axes.js")
        for name, src in (("the app", forms), ("a downloaded page", viewer)):
            self.assertEqual(src.count("PORTAL.mixDraw("), 1, name + " draws Combined by the one drawing")
            self.assertNotIn("PORTAL.plot.scales(", src, name + " lays no two scales by itself")
        self.assertIn("PORTAL.plot.scales(", axes, "two scales with no end of a person's own stand as every plot of two does")
        self.assertIn("PORTAL.axes.lay(", read("templates", "views", "lib", "widgets", "coldraw.js"), "Columns and line asks the same rule")
        self.assertIn('"views/lib/widgets/axes.js"', read("engine", "build", "slice.py"), "a downloaded page holds the rule")


if __name__ == "__main__":
    unittest.main()
