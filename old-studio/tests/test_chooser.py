"""The chooser as a gallery window with previews and a side panel of options (plan step SH1 of docs/plan-editor.md, section 17; the
owner's observations 173 and 175: "a very similar design theme like Living Blocks, where the user can preview and see the options").

The window's new parts are optional values a caller hands in (templates/chooser.js: `wide`, `full`, `say`, a group's `size`, `side`);
it stays the app's one chooser. tools/check-chooser.mjs opens it in a browser with a second caller that is not the Shapes window
(as the Steps and Controllers windows will be). This holds that it passes where a browser is at hand, that the parts are named in the
one component, and that the Shapes window is that component and no window of its own."""
import os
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


class Chooser(unittest.TestCase):
    @unittest.skipUnless(browser(), "no browser to open the window in")
    def test_a_second_caller(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-chooser.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_one_component(self):
        c = read("templates", "chooser.js")
        for part in ("desc.wide", "desc.full", "desc.say", "group.size", "desc.side()", "P.panel.rows("):
            self.assertIn(part, c)
        s = read("templates", "editor", "shapes.js")
        self.assertIn("P.chooser.open({ id: \"ed-shw\"", s)
        self.assertIn("wide: true", s)
        self.assertNotIn("document.body.appendChild", s)            # no window of its own
        self.assertIn("shapes.js", read("templates", "editor", "parts.txt"))

    def test_what_the_panel_sets_is_the_right_bars_own(self):
        s = read("templates", "editor", "shapes.js")
        for value in ("base.t = st.t", "f.fx = [", "f.ins = st.ins", "f.grad = \"lin\"", "C.obj(base, E.which)"):
            self.assertIn(value, s)


if __name__ == "__main__":
    unittest.main()
