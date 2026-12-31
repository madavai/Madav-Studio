"""A presentation file opened as it is (step OP1; points P5 to P10): the one reading of such a file, and its test files made by hand."""
import os
import shutil
import subprocess
import sys
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tests"))
import opendecks  # noqa: E402


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class OpenDeck(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_reading(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-opendeck.mjs")], capture_output=True, text=True, encoding="utf-8", cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("checks passed", run.stdout)

    def test_the_files_are_the_ones_made_by_hand(self):
        for name, make in opendecks.FILES.items():
            with open(os.path.join(opendecks.OUT, name), "rb") as f:
                kept = f.read()
            made = make()
            self.assertEqual(sorted(parts(made).items()), sorted(parts(kept).items()), name + ": python3 tests/opendecks.py")

    def test_one_reading_not_two(self):
        # a presentation file is opened by one script; every other place asks it, or the theme's cover and closing reader it stands on
        self.assertNotIn("DOMParser().parseFromString(t, \"application/xml\")", read("templates", "deckin.js"))
        self.assertNotRegex(read("..", "packages", "ground-reading", "src", "deckin-text-web-page.ts"), r"DOMParser|application/xml|sldIdLst|ppt/slides")
        self.assertNotIn("PORTAL.brand.deck", read("templates", "brand.js") + read("..", "packages", "ground-words", "src", "brand-names-words-colours.ts") + read("templates", "brand-names-words-colours.js"))
        for f in ("shell/templates.js", "deckin.js", "opendeck.js", "editor/files.js"):
            s = read("templates", *f.split("/"))
            self.assertNotIn("sldIdLst", s, f)
            self.assertNotIn("ppt/slides", s, f)
        self.assertIn("PORTAL.deckRead.read(", read("templates", "deckin.js"))
        self.assertIn("PORTAL.deckRead.read(", read("templates", "shell", "templates.js"))

    def test_it_comes_after_the_shell_and_never_in_a_file(self):
        shell = read("templates", "shell.html")
        block = shell[shell.index('<script id="shell-deckin">'):]
        block = block[:block.index("</script>")]
        for f in ("deckread.js", "deckin.js", "opendeck.js"):
            self.assertIn("/*@include %s*/" % f, block)
            self.assertIn('"%s"' % f, read("engine", "build", "slice.py"))

    def test_what_is_left_out_speaks_three_languages(self):
        import re
        src = read("templates", "deckread.js")
        words = re.findall(r'\b\w+: "((?:[^"\\]|\\.)+)"', read("..", "packages", "ground-words", "src", "deckread-sentences-left-out.ts"))
        lang = read("..", "packages", "ground-words", "src", "languages.ts")
        self.assertGreater(len(words), 24)
        for w in words:
            self.assertIn('["%s"' % w, lang, w)
            if ":" in w:
                self.assertIn('["%s"' % w.split(":")[0], lang, w.split(":")[0])


def parts(data):
    import io
    import zipfile
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        return {n: whole(z, n) for n in z.namelist()}


def whole(z, name):
    import zipfile
    import zlib
    try:
        return z.read(name)
    except (zipfile.BadZipFile, zlib.error, EOFError):      # a part damaged on purpose (Torn.pptx): its packed bytes differ from one system's packer to another's
        return b"damaged"


if __name__ == "__main__":
    unittest.main()
