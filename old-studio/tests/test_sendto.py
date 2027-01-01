"""Send to any dashboard; no special My dashboard; Compare deleted (plan step U18 of docs/plan-editor.md; the owner's observations 126
and 134).

Which dashboards a tile can be sent to (every dashboard of the home, never the one it stands on), what lands (a live reference to its
page and KPI) and the one-time move of an old My dashboard are pure rules in templates/sendto.js (PORTAL.sendto), naming no screen;
tools/check-sendto.mjs checks them in Node. This holds that it passes, that a tile's Send to and a slide's "Put it in a presentation"
ask the same rule, and that nothing of My dashboard or Compare is left in the code ("Delete from the code")."""
import os
import re
import shutil
import subprocess
import unittest

from engine import doors

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


def code():
    """Every page script and stylesheet of templates/, joined; a script without its door (engine/doors.py), which names files and is never in the page."""
    out = []
    for base, _, files in os.walk(os.path.join(ROOT, "templates")):
        for n in files:
            if n.endswith((".js", ".css", ".html", ".json")):
                with open(os.path.join(base, n), encoding="utf-8") as f:
                    out.append((os.path.relpath(os.path.join(base, n), ROOT), doors.cut(f.read())[1]))
    return out


class SendTo(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-sendto.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_the_rules_name_no_screen(self):
        src = read("templates", "sendto.js") + read("templates", "sendto-old-moved.js") + read("..", "packages", "ground-keeping", "src", "sendto-old-moved.ts")
        for word in ("document.", "querySelector", "localStorage", "indexedDB", "addEventListener"):
            self.assertNotIn(word, src, word)
        self.assertIn("/*@include sendto.js*/", read("templates", "shell.html"))

    def test_one_send_to_rule(self):
        heads, decks = read("templates", "views", "lib", "widgets", "heads.js"), read("templates", "shell", "decks.js")
        self.assertIn("SX.dashboards(", heads)
        self.assertIn("SX.targets(", heads)
        self.assertIn("SX.land(", heads)
        self.assertIn("PORTAL.sendto.targets(", decks)
        self.assertIn("SX.moveMine(", read("templates", "shell", "documents.js"))

    def test_my_dashboard_is_deleted(self):
        self.assertFalse(os.path.exists(os.path.join(ROOT, "templates", "views", "mine.js")))
        for path, text in code():
            for word in ("portal-mine", "view-mine", "mine.js", "Add to My dashboard", "Show on My dashboard"):
                self.assertFalse(word in text, path + ": " + word)
            if path.replace(os.sep, "/") != "templates/shell/documents.js":      # the one-time move names what it moves
                for word in ("doc-my-dashboard", "#my-dashboard"):
                    self.assertFalse(word in text, path + ": " + word)

    def test_compare_is_deleted(self):
        for path, text in code():
            for word in ("LIVE.cmp", "cmpSides", "cmpPanel", "wg-cmp", "portal-cmp", "cmpIcon", "cmpPop", "Compare what shows"):
                self.assertFalse(word in text, path + ": " + word)
        self.assertIsNone(re.search(r'"cmp"', read("templates", "barplan.js")))
        # kept (observation 134): a figure's change on the month before, the chart form "Compare two months" (Needs attention, kept then, left the code with step CL7: observation 477)
        self.assertIn("Compare two months", read("templates", "views", "lib", "widgets", "kpi.js"))      # the engine's own (the Chargeback page named it too, until step CL8)
        self.assertNotIn("function attention()", read("templates", "views", "lib", "widgets", "reading.js"))


if __name__ == "__main__":
    unittest.main()
