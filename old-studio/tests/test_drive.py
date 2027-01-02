""""Choose from my drive" (plan step U13 of docs/plan-editor.md; the owner's observation 101, the later way).

When it is offered, the company's drives (public app ids alone, never a secret), and what a drive's picker hands back as U12's folder
entries are pure rules in templates/drive.js (PORTAL.drive), naming no screen; tools/check-drive.mjs checks them in Node. This holds
that it passes, that engine/company.py's `drives` is the same settings rule, and that the shell's part asks U12's rules, never a second set."""
import json
import os
import shutil
import subprocess
import unittest
from tests import moved

from engine import company

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Drive(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-drive.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_build_cleans_the_settings_as_the_page_does(self):
        def node(flag):
            return json.loads(subprocess.run(["node", os.path.join(ROOT, "tools", "check-drive.mjs"), flag], capture_output=True, text=True, cwd=ROOT).stdout)
        given, page = node("--given"), node("--cases")
        self.assertEqual(len(given), len(page))
        for g, p in zip(given, page):
            self.assertEqual(company.drives(g), p, json.dumps(g))

    def test_no_secret_is_kept(self):
        got = company.drives([{"name": "A", "way": "picker", "client": "GOCSPX-abcdefghijk", "key": "AbCdEfGhIjKlMnOpQrStUvWxYz012345678",
                               "project": "1234567890", "secret": "x"},
                              {"name": "B", "way": "graph", "client": "abc8Q~secretvalue1234", "password": "x"}])
        self.assertEqual([d["client"] for d in got], ["", ""])
        self.assertTrue(all("secret" not in d and "password" not in d and not d["ready"] for d in got))

    def test_the_settings_list_the_drives_as_the_owner_set_them(self):
        # The owner registered the first drive and chose to keep its public ids in the settings (observation 155, 15 December 2026:
        # "Yes, put them in"); the second stays unset ("Ignore it for now"). A step never fills an id the owner did not give; a value of
        # a secret's shape is still refused by the rule (test_no_secret_is_kept).
        got = company.settings()["drives"]
        self.assertGreaterEqual(len(got), 2)
        self.assertEqual([d["way"] for d in got[:2]], ["picker", "graph"])
        self.assertTrue(got[0]["ready"], "the first drive's public ids, given by the owner, keep it ready")
        self.assertTrue(got[0]["client"].endswith(".apps.googleusercontent.com") and got[0]["project"].isdigit())
        self.assertFalse(got[1]["ready"], "the second drive stays unset until the owner registers it")

    def test_the_shell_asks_the_rules(self):
        part = read("templates", "shell", "drive.js")
        for call in ("DR.settings(", "DR.offer(", "DR.files(", "DR.link(", "DR.fail(", "wtFrom("):
            self.assertIn(call, part, call)
        watched = read("templates", "shell", "watched.js")
        self.assertIn("DR.again(", watched)
        for call in ("WT.pick(", "WT.tell("):
            self.assertIn(call, watched.split("function wtFrom")[1], call)
        self.assertIn("drive.js", read("templates", "shell", "parts.txt"))
        self.assertIn("/*@include drive.js*/", read("templates", "shell.html"))
        for word in ("document.", "fetch(", "localStorage", "window.open"):
            self.assertNotIn(word, (read("templates", "drive.js") + read("templates", "drive-saved-copy-parts.js") + read("..", "packages", "ground-keeping", "src", "drive-saved-copy-parts.ts")).replace("officedocument.", ""), word)

    def test_the_work_is_kept_in_the_drive_by_the_rules(self):
        # step DS1 (observation 154): the shell's part asks PORTAL.drive.keep for what is saved, when, newer or not and the words;
        # the copy is the workspace's own (read), put back by Restore's own path (write); the sign-in is the one of Choose from my drive
        part = read("templates", "shell", "drive.js").split("Keep my work in my drive")[1]
        rules = read("..", "packages", "ground-keeping", "src", "drive-work-saved-continued.ts")
        for call in ("KD.split(", "KD.plan(", "KD.join(", "KD.newer(", "KD.due(", "KD.status(", "KD.offer(", "KD.device(", "WS.read(", "WS.write(", "WS.watch(", "drSign("):
            self.assertIn(call, part, call)
        self.assertNotIn("initTokenClient", part + rules, "no second sign-in")
        self.assertNotIn("sessionStorage", part + rules)
        # what this browser keeps is ids and times, never a token: one key, written by one function, outside the workspace's copy
        self.assertEqual((part.count("localStorage.setItem("), rules.count(".setItem(")), (0, 1))
        put = rules.split("function keep(")[1].split("\n")[0]
        self.assertIn("setItem(KEY,", put)
        self.assertIn('KEY = "portal.drive-keep"', rules)
        self.assertNotIn("drTok", rules + part.split("KW = ")[1].split("function kdOffer")[0])
        self.assertIn('"portal.drive-keep": 1', read("templates", "keeping-app-alone.js"))
        # a record kept is a change of the workspace, so an upload is saved too
        self.assertIn("moved(); return v;", read("..", "packages", "ground-keeping", "src", "ingest-browser-store-unsaved.ts"))
        # Settings asks for the row; Choose from my drive beside Watch a folder on a computer
        self.assertIn("PORTAL.shell.drive.keep.row(setRow, grp)", read("templates", "shell", "settings.js"))
        self.assertNotIn("function wtSide", read("templates", "shell", "watched.js"))      # the pair beside a page's Upload is deleted (step DA3c4b): Drive stands on the source's page
        self.assertIn("wy.drive.show", read("templates", "views", "data.js"))      # Drive beside Folder, each acting at once (step CS1, observation 398), on the data source's page since step DA3c2
        self.assertNotIn("sheet-drive", read("templates", "views", "sheet.js") + read("..", "packages", "ground-counting", "src", "sheet-joined-source.ts") + read("templates", "views", "lib", "sheet-joined-source.js"))
        self.assertNotIn("WF.side(", read("templates", "shell", "documents.js") + moved.left())


if __name__ == "__main__":
    unittest.main()
