"""Art made from the figures and a living miniature (group FR-J: plan rows F13 and F14).

One rule, templates/figart.js; tools/check-figart.mjs checks its pure rules in Node. This holds that it passes, that the page carries
the rule, that the chart's one value and one way of laying it (PORTAL.matter) hand both kinds to it, that the editing screen offers them
in the chart's Drawn as with the art's own rows, and that each is one row of the core engine's table on both surfaces."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class FigArt(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-figart.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn("/*@include figart.js*/", read("templates", "shell.html"))
        matter = read("templates", "matter.js")
        self.assertIn("FA.clean(mt)", matter)      # one value: the chart's `mt`, one cleaner
        self.assertIn("FA.lay(box", matter)        # one way of laying it
        rule = read("templates", "figart.js")
        self.assertNotIn("Math.random", rule)      # nothing by chance: the figures and the names decide
        editor = read("templates", "editor", "figart.js")
        for fn in ("function faArtRows(", "function faWorldSaid(", "function faFill("):
            self.assertIn(fn, editor)
        self.assertNotRegex(editor, r"(?m)^    var ")      # a part's own `var` after the editor's `return api` is never set
        self.assertIn("figart.js", read("templates", "editor", "parts.txt"))
        card = read("templates", "editor", "matter.js")
        self.assertIn('art: coreOn("art")', card)
        self.assertIn('world: coreOn("mini")', card)
        for css in (read("templates", "shell.css"), read("templates", "styles", "portal.css")):
            self.assertIn(".fa-house{", css)

    def test_one_row_each(self):
        reg = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))
        core = reg["core"]["rows"]
        for rid in ("art", "mini"):
            row = [r for r in core if r["id"] == rid]
            self.assertEqual(len(row), 1, rid)
            self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"), rid)
            self.assertEqual(row[0]["caps"], ["deck:" + rid, "dash:" + rid], rid)


if __name__ == "__main__":
    unittest.main()
