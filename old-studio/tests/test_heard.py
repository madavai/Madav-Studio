"""An error of the page is a red in every check that walks the app (step HF1, the fault F323: at + and a figure a dashboard went blank
and no check was red). tools/check-heard.js runs the walk's block cutter on blocks of its own whose pages throw, and the points on a copy
of the test page that throws; where Node, Playwright or its browser is missing it is skipped. That the ears stay is held here in words."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


def browser():
    if not shutil.which("node"):
        return False
    run = subprocess.run(["node", "-e", "const { chromium } = require('playwright'); chromium.launch().then((b) => b.close()).then(() => process.exit(0), () => process.exit(1))"],
                         capture_output=True, text=True, cwd=ROOT)
    return run.returncode == 0


class Heard(unittest.TestCase):
    def test_every_browser_of_a_check_has_the_ear(self):
        walk, cut, points = read("tools", "check-served.js"), read("tools", "check-block.js"), read("tools", "points.js")
        self.assertIn('browser.newContext = async (o) => { const c = require("./heard.js").ear(await newContext0(o), heard);', walk, "the walk hears every page of every browser it opens")
        self.assertIn('check(heard.length === 0, "no error of the page on any page of the walk"', walk)
        self.assertIn("heardOnce()", cut, "a block run alone is red by what its pages said")
        self.assertIn('require("./heard.js").ear(cx, errors);', points, "a point's press hears every page of its browser")
        self.assertIn('cx.on("weberror", ', read("tools", "heard.js"), "the one ear is the browser's own")
        self.assertNotIn('p.on("pageerror"', points, "one ear, the browser's: a page with one of its own is heard twice")

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_a_page_that_throws_is_a_red(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-heard.js")], capture_output=True, text=True, cwd=ROOT, timeout=900)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
