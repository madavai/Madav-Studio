"""Controllers on a dashboard and the what-if cockpit (plan step CT1 of docs/plan-editor.md, section 17; the owner's observations 174,
176, 238, 274 and 288).

What a controller tile drives on its page, the value it adds to the page's own filters, the what-if's factor and what a saved view
keeps are pure rules in templates/views/lib/widgets/dctl.js (PORTAL.dctl), which owns no slider, no easing and no second way of
narrowing: tools/check-dctl.mjs checks them in Node. This holds that it passes, that the part is joined, and that the controller is
the motion engine's one."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class ControllersOnADashboard(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-dctl.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_part_is_joined(self):
        parts = [l.strip() for l in read("templates", "views", "lib", "widgets", "parts.txt").splitlines() if l.strip() and not l.startswith("#")]
        self.assertEqual(parts.count("dctl.js"), 1)
        self.assertRegex(__import__("engine.build.split", fromlist=["built"]).built(), r"PORTAL\.dctl ?= ?\(function ?\( ?\) ?\{")      # shrunk (PF10)

    def test_one_controller_and_one_way_of_narrowing(self):
        rules = read("templates", "views", "lib", "widgets", "dctl.js") + read("..", "packages", "ground-counting", "src", "dctl-does-line-pass.ts") + read("..", "packages", "ground-counting", "src", "dctl-press-mark.ts")
        for own in ("function ease(", "function span(", "function state(", "function ctl(", "requestAnimationFrame", "addEventListener"):
            self.assertNotIn(own, rules)
        engine = read("templates", "motion.js")
        self.assertEqual(engine.count("function ctl("), 1)
        self.assertEqual(engine.count("function span("), 1)

    def test_one_controller_on_several_slides_is_one_step_of_undo(self):
        """Observation 239: the row in the controller's card; one value kept by the controller's own cleaner; one Undo step."""
        self.assertIn('if (typeof o.sh === "string" && SH.test(o.sh)) c.sh = o.sh;', read("templates", "motion.js"))
        shell = read("templates", "shell", "slides.js")
        stand = shell[shell.index("function slStand("):shell.index("function slStandSync(")]
        self.assertIn("histDo(", stand)
        self.assertIn("edits: [x]", stand)
        self.assertIn("stand: { on: slStandOn, set: slStand }", read("templates", "shell", "templates.js"))
        card = read("templates", "editor", "motion.js")
        self.assertIn("E.line.push(histStep())", card[card.index("function standSet("):card.index("function standMenu(")])
        mover = read("templates", "canvas", "moving.js")
        self.assertIn("mover.shared", mover)
        self.assertEqual(mover.count("function mover("), 1)

    def test_a_dashboard_asks_the_one_controller_and_the_one_filter_rule(self):
        """Observations 238, 274 and 288: a controller tile is the slide's controller; it narrows through the page's own reading."""
        import json
        rows = dict((r["id"], r) for r in json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"])
        self.assertEqual(rows["ctl"]["dashboards"], "on")
        self.assertIn("dash:cockpit", rows["ctl"]["caps"])
        w = lambda f: read("templates", "views", "lib", "widgets", f)
        self.assertIn("ctl: 1 };", w("window.js"))                      # a tile that holds the canvas's own thing
        head = w("model.js")
        self.assertEqual(head.count("env.cur = function"), 1)           # the page's lines narrowed in one place
        self.assertIn("PORTAL.dctl.keep(rows, C, p.F)", head)
        self.assertIn("PORTAL.dctl.levers(cwhat, leversOf(def), def.m", w("kpi.js"))      # the what-if is the tile's own factor
        self.assertIn("onCtl: ctlMoved", w("kpi.js"))                   # the page's one mover, never a second
        self.assertEqual(w("kpi.js").count("onCtl:"), 1)
        editor = read("templates", "editor", "motion.js")
        self.assertNotIn("E.dash", editor[editor.index("function ctlCan("):editor.index("function ctlCan(") + 120])
        self.assertIn("S.ctl = function () { var q = mcOne(); return q ? ctlCard(q) : null; };", read("templates", "editor", "dashpanel.js"))
        self.assertEqual(editor.count("function ctlCard("), 1)          # one card on both surfaces


if __name__ == "__main__":
    unittest.main()
