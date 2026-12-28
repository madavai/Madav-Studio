"""The one window (step EN6 of section 17, observation 459; the owner's row 6 of the audit EN1, "Make windows one", and row 19).

PORTAL.win.open (templates/win.js) makes every window over the page; tools/check-win.mjs opens windows of every kind in a browser. This
holds that it passes where a browser is at hand, that the window's look is one block, word for word in both stylesheets, that the page
behind is only dimmed, and that the two windows to type figures are one. That no other file makes a window: tests/test_core_engine.py."""
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


def browser():
    if not shutil.which("node"):
        return False
    return subprocess.run(["node", "-e", "require('playwright')"], capture_output=True, cwd=ROOT).returncode == 0


class Win(unittest.TestCase):
    @unittest.skipUnless(browser(), "no browser to open the window in")
    def test_the_maker(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-win.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_one_look(self):
        shell, view = read("templates", "shell.css"), read("templates", "styles", "portal.css")
        for name in ("the one window", "the one window on a phone and a tablet"):
            blocks = [re.search(r"/\* ---- " + name + r" \(.*?/\* ---- end of " + name + r" \*/", s, re.S) for s in (shell, view)]
            self.assertTrue(all(blocks), name)
            self.assertEqual(blocks[0].group(0), blocks[1].group(0), name + ": word for word in both stylesheets")
        for s in (shell, view):      # the page behind is only dimmed: no blur, no tint of its own
            for m in re.finditer(r"([^{}]*)\{([^{}]*)\}", s):
                if re.search(r"\.pz-(back|dlg)|\.(wg|dvs|cz|tp|br)-(win|veil|back)\b|dialog", m.group(1)):
                    self.assertNotIn("backdrop-filter", m.group(2), m.group(1).strip())
            self.assertNotRegex(s, r"\.wg-win\b|\.dvs-veil\b")

    def test_a_file_carries_it(self):
        html = read("templates", "shell.html")
        self.assertIn('<script id="shell-win" data-part>', html)
        self.assertIn("/*@include win.js*/\n/*@include eyelist.js*/", html)      # the playing slice: a dashboard's file opens its eye list in it

    def test_figures_are_typed_in_one_window(self):
        # since step AC1 (observation 493) no figures are typed where a chart is added: "Edit the figures" alone asks it
        self.assertNotIn("figuresWin(", read("templates", "editor", "drawing.js"))
        self.assertIn("PORTAL.figuresWin(", read("templates", "views", "lib", "widgets", "window.js"))
        self.assertEqual(read("templates", "views", "lib", "widgets", "model.js").count("PORTAL.figuresWin = function"), 1)


if __name__ == "__main__":
    unittest.main()
