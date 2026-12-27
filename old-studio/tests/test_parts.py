"""The large scripts in parts (step RS7 of docs/plan-restructure.md).

templates/shell.js, editor.js, canvas.js, present.js and views/lib/widgets.js are each a folder of parts by area, listed in order in
the folder's parts.txt and joined by one rule, engine/parts.py `read`. This holds that each list names every part of its folder once
and nothing else, that no script stands both as a file and as a folder, that joining gives the bytes the build puts in the page,
and that every reader in tools/ goes through the rule.
"""
import re
import subprocess
import sys
import unittest

from engine import parts
from engine.build import lean, portal, shrink
from engine.paths import ROOT, TEMPLATES

IN_PARTS = ["canvas.js", "editor.js", "present.js", "shell.js", "views/lib/widgets.js"]


class Parts(unittest.TestCase):
    def test_the_five_are_in_parts(self):
        self.assertEqual(parts.scripts(), IN_PARTS)
        for s in IN_PARTS:
            self.assertFalse((TEMPLATES / s).exists(), "templates/%s stands both as a file and as a folder of parts" % s)

    def test_each_list_names_every_part_once(self):
        for s in IN_PARTS:
            listed = parts.names(s)
            self.assertEqual(len(listed), len(set(listed)), "%s: a part named twice" % s)
            own = ["languages.js"] if s == "shell.js" else []      # the shell's words: a script of its own after the first screen, `shell-words` (step SZ1)
            for p in own:
                self.assertIn("/*@include %s/%s*/" % (s[:-3], p), (TEMPLATES / "shell.html").read_text(encoding="utf-8"))
            here = sorted(f.name for f in parts.folder(s).iterdir() if f.name != parts.LIST and f.name not in own)
            beside = [p for p in listed if p.startswith("../")]      # a file of its own beside the folder, read with it (step DA4a1: the formula rules first in the canvas; step TE1a: the one rules file, PORTAL.cells, right after them)
            self.assertEqual(beside, ["../formula.js", "../cells.js"] if s == "canvas.js" else [], "%s: a part outside its folder" % s)
            self.assertEqual(sorted(p for p in listed if p not in beside), here, "%s: parts.txt and the folder differ" % s)
            for p in listed:
                text = (parts.folder(s) / p).read_text(encoding="utf-8")
                self.assertTrue(text.endswith("\n") or p == listed[-1], "%s/%s does not end a line: a part is cut between lines" % (s, p))

    def test_joining_gives_the_bytes_the_build_uses(self):
        html = portal.compose()
        for s in IN_PARTS:
            joined = "".join((parts.folder(s) / p).read_text(encoding="utf-8") for p in parts.names(s))
            self.assertEqual(parts.read(s), joined)
            self.assertIn(shrink.js(lean.js(joined.strip())), html, "%s joined is not what the page carries" % s)

    def test_the_command_writes_the_same_text(self):
        out = subprocess.run([sys.executable, "-m", "engine.parts", "present.js"], cwd=str(ROOT), stdout=subprocess.PIPE, check=True).stdout
        self.assertEqual(out.decode("utf-8"), parts.read("present.js"))

    def test_no_reader_opens_an_old_file(self):
        """A check under tools/ reads one of the five by the rule (`python3 -m engine.parts`), never as a file of templates/."""
        old = "|".join(re.escape(s.split("/")[-1]) for s in IN_PARTS)
        for f in sorted(ROOT.joinpath("tools").glob("*.*js")):
            t = f.read_text(encoding="utf-8")
            self.assertNotRegex(t, r'"templates",\s*"(%s)"' % old, f.name)
            self.assertNotRegex(t, r'templates/(views/lib/)?(%s)["\'`]' % old, f.name)


if __name__ == "__main__":
    unittest.main()
