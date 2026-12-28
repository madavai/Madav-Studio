"""What moves without an end moves only while it is in view, and without laying the page out (observation 476, step SP4).

One watcher, templates/endless.js; tools/check-endless.mjs holds it in a browser, with every endless animation the stylesheets write. This
holds that it passes, that the page and a downloaded file carry the watcher, that whoever moves things frame by frame asks it, and that no
endless animation of a drawing's part is written with the properties that lay the page out every frame."""
import os
import re
import shutil
import subprocess
import unittest

from engine.build import slice as playing

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Endless(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-endless.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertRegex(run.stdout, "all passed|skipped: no browser")

    def test_carried_by_the_page_and_a_file(self):
        shell = read("templates", "shell.html")
        self.assertIn('<script id="shell-endless" data-part>\n/*@include endless.js*/', shell)
        self.assertLess(shell.index("endless.js"), shell.index("away.js"), "it hears a root from its making: before any script that makes one")
        self.assertIn(("shell-endless", "endless.js"), playing.SCRIPTS)

    def test_whoever_loops_asks_it(self):
        for part in (("canvas", "moving.js"), ("figart.js",), ("figs.js",), ("editor", "blocks.js"), ("editor", "stepgal.js"), ("present", "mode.js"), ("views", "home.js")):
            self.assertRegex(read("templates", *part), r"\bendless\b", "/".join(part))
        self.assertNotIn("setTimeout(function () { G.requestAnimationFrame(loop)", read("templates", "figart.js"))

    def test_a_drawing_moves_by_transform(self):
        # an SVG's part moved by `translate`, `scale` or `rotate` on its own is laid out every frame; by `transform` it is not
        for f in ("shell.css", "styles/portal.css"):
            for name, body in re.findall(r"@keyframes\s+((?:wx|fo|mark)-[\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*)", read("templates", *f.split("/"))):
                self.assertNotRegex(body, r"[{;]\s*(?:translate|scale|rotate)\s*:", f + " " + name)
        self.assertIn('" style{animation:none!important}', read("templates", "icons.js"), "the style element inside a moving icon is not moved with it")

    def test_the_connectors_do_not_wake_themselves(self):
        kpi = read("templates", "views", "lib", "widgets", "kpi.js")
        self.assertIn("if (moved()) joinGo(", kpi, "a size told once more lays nothing: only a tile that stands elsewhere does")


if __name__ == "__main__":
    unittest.main()
