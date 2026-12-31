"""The camera, scenes and things that travel (plan steps FX1 and F1, CT8 and LO2's Scenes of docs/plan-editor.md, sections 17 and 22).

Three pure rules, templates/camera.js, templates/scenes.js and templates/travel.js; tools/check-frd.mjs checks them in Node with the motion
engine and the canvas. This holds that it passes, that the page carries the rules, that the one step drawer, the controller's one cleaner,
the live drawing, the show and the presentation file ask them, and that each is a row of the core engine's table, on both surfaces."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class FrD(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-frd.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried(self):
        shell = read("templates", "shell.html")
        for name in ("camera.js", "scenes.js", "travel.js"):
            self.assertIn("/*@include %s*/" % name, shell)
        self.assertIn("camstep.js", read("templates", "editor", "parts.txt"))

    def test_the_camera_is_asked(self):
        self.assertIn("G.PORTAL.camera.clean(s.cm)", read("templates", "canvas", "objects.js"))
        self.assertIn('"data-cm"', read("templates", "canvas", "renderer.js"))
        guides = read("templates", "canvas", "guides.js")
        for name in ("CAM.view(", "CAM.tour(", "CAM.same("):
            self.assertIn(name, guides)
        ed = read("templates", "editor", "camstep.js")
        for name in ("function cmSec(", "function cmOver(", 'coreOn("camera")', "stepEdit("):
            self.assertIn(name, ed)
        out = read("templates", "present", "export.js")
        for name in ("CAMX.frame(", "CAMX.stops(", "lookMorph("):
            self.assertIn(name, out)

    def test_scenes_are_asked(self):
        self.assertIn("SC.clean(o.sc)", read("templates", "motion.js"))
        mover = read("templates", "canvas", "moving.js")
        for name in ("function sceneGo(", "SC.at(", "again("):
            self.assertIn(name, mover)
        ed = read("templates", "editor", "motion.js")
        for name in ("function scTake(", '"mc.scn"', "P.scenes.said", 'coreOn("scenes")'):
            self.assertIn(name, ed)
        self.assertIn('"sc"', read("templates", "views", "lib", "widgets", "dctl.js"))
        self.assertIn("ctlAll: function", read("templates", "views", "lib", "widgets", "hand.js"))

    def test_travel_is_asked(self):
        self.assertIn("G.PORTAL.travel.key(q)", read("templates", "canvas", "renderer.js"))
        self.assertIn("PORTAL.travel.keyOf(", read("templates", "views", "lib", "widgets", "reading.js"))
        self.assertIn('["travel", "Travel", "m", ""]', read("templates", "present", "show.js"))
        self.assertIn("PORTAL.travel.fly(", read("templates", "present", "shapes.js"))
        self.assertIn("PORTAL.travel.named(", read("templates", "present", "export.js"))

    def test_three_switches(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        for rid in ("camera", "scenes", "travel"):
            row = [r for r in core if r["id"] == rid]
            self.assertEqual(len(row), 1)
            self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"))
            self.assertEqual(row[0]["caps"], ["deck:" + rid, "dash:" + rid])

    def test_one_endless_canvas_is_asked(self):
        """Plan step AL7: the show's own part lays the pure rule's places and never fits a live slide; one row, two switches."""
        m = read("templates", "present", "map.js")
        for part in ("CAM.map(", ".over(", "CAM.fly(", 'C.allowed("places"'):
            self.assertIn(part, m)
        self.assertNotIn("frame(", m)
        self.assertIn("mpLeave(s[i]);", read("templates", "present", "mode.js"))
        self.assertIn("mpArrive();", read("templates", "present", "shapes.js"))
        self.assertIn("if (mpBusy())", read("templates", "present", "show.js"))
        self.assertIn("o.map = 1", read("templates", "shell", "decks.js"))
        self.assertIn("map.js", read("templates", "present", "parts.txt"))
        row = [r for r in json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"] if r["id"] == "places"]
        self.assertEqual(len(row), 1)
        self.assertEqual((row[0]["slides"], row[0]["dashboards"], row[0]["caps"]), ("on", "on", ["deck:places", "dash:places"]))


if __name__ == "__main__":
    unittest.main()
