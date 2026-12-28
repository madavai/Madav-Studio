# A member's name is what the sheet shows, and a source kept from before says what it said (step KN1, points F503 and F539; templates/names.js):
# the rules without a page (tools/check-membernames.mjs), one name an amount by every door rows come in by (tools/check-namesdoors.mjs) and a document kept from before, opened in the app (tools/check-namesdoc.js).
import pathlib
import shutil
import subprocess
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = ROOT / ".test" / "index.html"


def run(name):
    return subprocess.run(["node", str(ROOT / "tools" / name)], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, encoding="utf-8", cwd=str(ROOT))


@unittest.skipUnless(shutil.which("node"), "Node is not installed")
class Members(unittest.TestCase):
    def test_the_rules(self):
        out = run("check-membernames.mjs")
        self.assertEqual(out.returncode, 0, out.stdout[-3000:])

    def test_one_name_by_every_door(self):
        out = run("check-namesdoors.mjs")
        self.assertEqual(out.returncode, 0, out.stdout[-3000:])

    @unittest.skipUnless(PAGE.exists(), "the checks' page is not built")
    def test_a_document_kept_from_before(self):
        out = run("check-namesdoc.js")
        if "Cannot find module 'playwright'" in out.stdout or "Executable doesn't exist" in out.stdout:
            self.skipTest("no browser here")
        self.assertEqual(out.returncode, 0, out.stdout[-3000:])


if __name__ == "__main__":
    unittest.main()
