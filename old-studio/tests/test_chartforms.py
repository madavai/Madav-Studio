"""The chart forms of step CP2 (docs/briefs/CP2.md): their rules are pure and stand in one file each, drawn by the app and by a downloaded page alike."""
import json
import shutil
import subprocess
import unittest
from pathlib import Path

from engine import parts
from engine.build import slice as SL

ROOT = Path(__file__).resolve().parent.parent
MINE = ("stock.js", "pie2.js", "fillmap.js")


class ChartForms(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "node is not here")
    def test_rules(self):
        r = subprocess.run(["node", "tools/check-chartforms.mjs"], cwd=str(ROOT), stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, encoding="utf-8")
        self.assertEqual(r.returncode, 0, r.stdout)

    def test_one_drawing_for_the_app_and_a_file(self):
        shell = (ROOT / "templates" / "shell.html").read_text(encoding="utf-8")
        for f in MINE:
            self.assertIn(f, parts.names("views/lib/widgets.js"))
            self.assertIn("views/lib/widgets/" + f, SL.PARTS)
            self.assertIn("/*@include views/lib/widgets/%s*/" % f, shell)

    def test_pure(self):
        for f in MINE:
            t = (ROOT / "templates" / "views" / "lib" / "widgets" / f).read_text(encoding="utf-8")
            for word in ("localStorage", "getElementById", "Date.now", "innerHTML", "env."):
                self.assertNotIn(word, t, f)

    def test_the_borders(self):
        """A public set, told where it is from; in every build, after the shell, and nothing of the first screen waits for it."""
        notice = (ROOT / "assets" / "geo" / "NOTICE.md").read_text(encoding="utf-8")
        self.assertIn("public domain", notice)
        shell = (ROOT / "templates" / "shell.html").read_text(encoding="utf-8")
        self.assertLess(shell.index('id="viewer-src"'), shell.index('id="bo-data"'))
        self.assertIn('LATE = ["wm-data", "ic-data"]', shell)
        self.assertIn('"public domain"'[1:-1], (ROOT / "data" / "borders.json").read_text(encoding="utf-8")[:300])

    def test_the_land_and_the_date_line(self):
        """F175: a ring over the date line ran back across the whole map, a white strip through the north; it is cut there."""
        from engine.ingest.worldmap import cut
        land = json.loads((ROOT / "data" / "worldmap.json").read_text(encoding="utf-8"))
        wide = []
        for part in land["land"].split("M")[1:]:
            xs = [float(p.split(",")[0]) for p in part.rstrip("Z").split("L")]
            wide.append(max(xs) - min(xs))
        self.assertLess(max(wide), land["width"] / 2)
        parts = cut([(170, 60), (-170, 60), (-170, 70), (170, 70), (170, 60)])
        self.assertEqual(sorted((min(x for x, _ in p), max(x for x, _ in p)) for p in parts), [(-180, -170), (170, 180)])
        self.assertEqual(cut([(0, 0), (10, 0), (10, 10), (0, 0)]), [[(0, 0), (10, 0), (10, 10), (0, 0)]])


if __name__ == "__main__":
    unittest.main()
