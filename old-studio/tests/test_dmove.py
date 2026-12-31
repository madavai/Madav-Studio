"""A dashboard's tiles asked as things (plan step OL-3 of docs/plan-editor.md, section 17; the owner's observations 247, 253, 274 and
288).

What a tile is for the motion engine, the recipes and the looks, what it may keep, its connectors and where one lies are pure rules in
templates/views/lib/widgets/dmove.js (PORTAL.dmove), which owns no rule of motion or of a line: tools/check-dmove.mjs checks them in
Node. This holds that it passes, that the part is joined, and that the one mover is the one that moves a tile."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class TilesAsThings(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-dmove.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_part_is_joined_after_the_engine(self):
        parts = [l.strip() for l in read("templates", "views", "lib", "widgets", "parts.txt").splitlines() if l.strip() and not l.startswith("#")]
        self.assertIn("dmove.js", parts)
        self.assertGreater(parts.index("dmove.js"), parts.index("options.js"))      # after the engine's closure: a part of its own
        self.assertRegex(__import__("engine.build.split", fromlist=["built"]).built(), r"PORTAL\.dmove ?= ?\(function ?\( ?\) ?\{")      # shrunk (PF10)

    def test_one_mover_moves_a_tile(self):
        mover = read("templates", "canvas", "moving.js")
        self.assertIn("o.tile", mover)
        self.assertIn("drive.from[id] = msNow()", mover)
        self.assertEqual(mover.count("function mover("), 1)
        for engine in ("motion.js", "recipes.js"):
            self.assertIn("drive.from", read("templates", engine))
        rules = read("templates", "views", "lib", "widgets", "dmove.js")
        for own in ("function ease(", "function state(", "requestAnimationFrame"):
            self.assertNotIn(own, rules)

    def test_looks_and_a_click_on_a_tile_are_the_slides_own_rules(self):
        """Plan step OL-3b (the owner's observations 249, 274 and 288, use 5): a dashboard's looks are PORTAL.looks asked with the
        tiles as things, a tile's click the canvas's own cleaner and rule; the editing screen's cards are the slide's, reaching the
        tiles through the dashboard's doorway; no rule of the editing screen tests the surface."""
        rules, looks = read("templates", "views", "lib", "widgets", "dmove.js"), read("templates", "looks.js")
        for own in ("function mix(", "function between(", "function turn(", "function trigger("):
            self.assertNotIn(own, rules)
        self.assertIn("if (isObj(q) && q.tile && typeof q.id === \"string\")", looks)
        ed = read("templates", "editor", "looks.js")
        self.assertIn("function lkTiles()", ed)
        self.assertEqual(ed.count("function looksSec("), 1)
        can = ed[ed.index("function lkCan()"):ed.index("\n", ed.index("function lkCan()"))]
        self.assertNotIn("E.dash", can)
        self.assertNotIn("dashboards", can)
        steps = read("templates", "editor", "steps.js")
        self.assertEqual(steps.count("function clickSec("), 1)
        self.assertNotIn("q0 && q0.tile ? [] :", steps)             # the On click lines are no longer a slide's alone
        engine = read("templates", "views", "lib", "widgets", "kpi.js")
        # a tile's click is pressed by the canvas's one player, as a slide's thing's (step AF-G, the audit's row 23)
        self.assertIn("things: clkThings, go: clkGo", engine)
        self.assertNotIn("CV.trigger(", engine)
        self.assertIn("PORTAL.canvas.onTake(", engine)
        self.assertIn("C.onTake(", steps)
        self.assertIn("tile: { sel: \"[data-wg]\", attr: \"data-wg\", look: lookFly }", engine)
        import json
        row = [r for r in json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"] if r["id"] == "look"][0]
        self.assertEqual((row["slides"], row["dashboards"]), ("on", "on"))

    def test_a_tiles_shape_keeps_what_a_slides_shape_keeps(self):
        """Plan step OL-3b: a shape tile fills to a figure, turns inside its tile and is drawn by hand; the tile itself never turns
        (the owner's observation 323)."""
        win = read("templates", "views", "lib", "widgets", "window.js")
        self.assertIn('["j1", "j2", "br"].forEach', win)
        self.assertIn("var rot9 = (q.k === \"shape\" || q.k === \"icon\")", win)
        self.assertNotIn("A shape drawn by hand is drawn on a slide", read("templates", "editor", "insert.js"))
        self.assertIn("E.dtDrawWant", read("templates", "editor", "dashtable.js"))


if __name__ == "__main__":
    unittest.main()
