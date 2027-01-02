"""Two tabs of the browser never take each other's work (step HF13, points F650 and F665): tools/check-twotabs.mjs presses it in two real tabs, at one moment and a little apart; this runs it, in
two halves side by side, and holds that what a person makes is said to the one rule (PORTAL.join) wherever it is written whole."""
import os
import re
import subprocess
import unittest

from tests import moved
from tests.test_split import browser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def text(*p):
    with open(os.path.join(ROOT, "templates", *p), encoding="utf-8") as f:
        return f.read()


class TwoTabs(unittest.TestCase):
    def test_who_is_said(self):
        """Each part of the workspace document that is written whole into the small store has its line, and a record of files is never written past the join."""
        shell = "".join(text("shell", n) for n in sorted(os.listdir(os.path.join(ROOT, "templates", "shell"))) if n.endswith(".js")) + text("present", "deck.js") + text("views", "home.js")
        said = set(re.findall(r'"(portal[.-][a-z-]+)"', "".join(re.findall(r'(?:\[("portal[^\]]*)\]\.forEach\(function \(k\) \{ tabWay|tabWay\(("portal[.-][a-z-]+"))', shell) and [x for m in re.findall(r'(?:\[("portal[^\]]*)\]\.forEach\(function \(k\) \{ tabWay|tabWay\(("portal[.-][a-z-]+"))', shell) for x in m])))
        for name, key in (("AC_KEY", "portal.actions"), ("TR_KEY", "portal.trail"), ("FLOW", "portal.flow"), ("FR_KEY", "portal.front")):
            self.assertRegex(shell, r"(tabWay|tabs\.way)\(%s," % name, key)
            said.add(key)
        for key in ("SL_KEY", "DK_KEY", "SHOW_KEY", "NT_KEY", "ST_KEY"):
            said.add({"SL_KEY": "portal.slides", "DK_KEY": "portal.decks", "SHOW_KEY": "portal.show", "NT_KEY": "portal.notes", "ST_KEY": "portal.story"}[key])
        parts = set(re.findall(r'\["[a-z.]+", "(portal[.-][a-z-]+)"\]', text("keeping-app-alone.js")))
        self.assertGreater(len(parts), 20, "the parts of the document are read")
        # one value or a switch each, nothing of a person's work to join: the words asked of an assistant, the company's address, Admin Control's switches; the slides' own door; what is kept unread
        alone = {"portal.canvas", "portal.admin", "portal.site", "portal.slide-layouts", "portal.assist", "portal.bookmarks", "portal-theme", "portal.lang"}
        self.assertEqual(sorted(parts - said - alone), [], "written whole by every tab and said to nobody: a line of `tabWay` (templates/shell/slides.js)")
        for kind in ("deckend:", "theme:", "company", "hero"):
            for m in re.finditer(r'\b(?:IN|ask)\.keep\(([^,\n]+), "%s' % kind, text("shell", "decks.js") + text("shell", "slides.js") + moved.left()):
                self.assertEqual(m.group(1), "null", "%s is kept by the join of the database alone" % kind)

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_two_tabs(self):
        runs = [subprocess.Popen(["node", os.path.join(ROOT, "tools", "check-twotabs.mjs"), "--part", "%d/2" % i], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, cwd=ROOT) for i in (1, 2)]
        said = [r.communicate(timeout=500)[0] for r in runs]
        self.assertEqual([r.returncode for r in runs], [0, 0], "\n".join(l for s in said for l in s.split("\n") if not l.startswith("  ok"))[:6000])


if __name__ == "__main__":
    unittest.main()
