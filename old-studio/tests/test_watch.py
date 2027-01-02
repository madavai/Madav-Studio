"""A source watches a folder (plan step U12 of docs/plan-editor.md; the owner's observation 101).

Which file of a folder is newer, what is told and what autopilot does, Replace or Add by the source's own rule and what a browser that
cannot open a folder is offered are pure rules in templates/watch.js (PORTAL.watch), naming no screen; tools/check-watch.mjs checks
them in Node. This holds that it passes, and that the shell's part asks them instead of deciding again."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Watch(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-watch.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_the_rules_name_no_screen(self):
        src = read("templates", "watch.js")
        for word in ("document.", "querySelector", "showDirectoryPicker", "localStorage", "indexedDB", "addEventListener"):
            self.assertNotIn(word, src, word)

    def test_the_shell_asks_the_rules(self):
        part = read("templates", "shell", "watched.js")
        for call in ("WT.pick(", "WT.tell(", "WT.span(", "WT.how(", "WT.line(", "WT.offer(", "WT.sound("):
            self.assertIn(call, part, call)
        self.assertIn("watched.js", read("templates", "shell", "parts.txt"))
        self.assertIn("/*@include watch.js*/", read("templates", "shell.html"))
        self.assertIn('"portal.watch": 1', read("templates", "keeping-app-alone.js"))


if __name__ == "__main__":
    unittest.main()
