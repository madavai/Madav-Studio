"""A document's icon (plan step U14 of docs/plan-editor.md; the owner's observation 119): each document keeps its default icon and may have
one chosen from the app's one icon picker, kept as a value with the document. The rule is templates/docicon.js (PORTAL.docicon), which names
no page and no screen; tools/check-docicon.mjs reads it alone, in Node. This holds that it passes and that every place a document's icon
stands asks it."""
import os
import shutil
import subprocess
import unittest

from engine import parts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class DocIcon(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule_is_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-docicon.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_every_place_asks_the_one_rule(self):
        self.assertIn("PORTAL.docicon", parts.read("views/home.js"), "the home's tiles, folders and heads")
        shell = parts.read("shell.js")
        self.assertIn("PORTAL.docicon", shell, "the trail and Archive and Recently deleted")
        with open(os.path.join(ROOT, "templates", "shell.html"), encoding="utf-8") as f:
            self.assertIn("/*@include docicon.js*/", f.read())


if __name__ == "__main__":
    unittest.main()
