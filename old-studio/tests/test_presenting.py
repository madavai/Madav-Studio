"""Is it presented? One question, `PORTAL.presenting()` (templates/presenting.js, step FX22), asked in one place: the app's show sets the
class `presenting`, a downloaded file's own show the attribute `data-presenting`, and a script that reads one of them by itself never acts
in the other. Only the two shows write their mark; everything else asks."""
import os
import re
import shutil
import subprocess
import unittest

from engine.build import slice as playing

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(ROOT, "templates")
WRITES = {      # who says that a show stands or ends, and how often
    "present/show.js": ['root.classList.add("presenting")'],
    "present/shapes.js": ['root.classList.remove("presenting")'],
    "viewer.js": ['setAttribute("data-presenting", "1")', 'removeAttribute("data-presenting")'],
}
MARK = re.compile(r"""["'`.\[#]presenting\b(?!\()|data-presenting|dataset\.presenting""")


def read(path):
    with open(os.path.join(T, path), encoding="utf-8") as f:
        return f.read()


def code(text):
    """The script without its comments (a comment may name the marks)."""
    return re.sub(r"(?m)(^|\s)//.*$", r"\1", re.sub(r"(?s)/\*.*?\*/", "", text))


def alone(path, text):
    """The places of a script that read or write a mark by themselves, past what it may write."""
    c = code(text)
    for w in WRITES.get(path, []):
        c = c.replace(w, "", 1)
    return [m.group(0) for m in MARK.finditer(re.sub(r"\bPORTAL\.presenting\(\)|\bP\.presenting\(\)", "", c))]


class Presenting(unittest.TestCase):
    def test_no_script_reads_a_mark_by_itself(self):
        found = []
        for folder, _, names in os.walk(T):
            for n in names:
                p = os.path.relpath(os.path.join(folder, n), T).replace(os.sep, "/")
                if n.endswith(".js") and p != "presenting.js":
                    found += [p + ": " + x for x in alone(p, read(p))]
        self.assertEqual(found, [], "ask PORTAL.presenting() (templates/presenting.js)")

    def test_the_guard_sees_each_way(self):
        for bad in ('if (document.documentElement.classList.contains("presenting")) return;', 'd.hasAttribute("data-presenting")',
                    'document.querySelector(".presenting")', "x.matches('html.presenting')", "de.dataset.presenting"):
            self.assertTrue(alone("views/home.js", bad), bad)
        self.assertEqual(alone("views/home.js", 'if (PORTAL.presenting()) return; // while presenting: the class "presenting"'), [])
        self.assertTrue(alone("viewer.js", 'a.setAttribute("data-presenting", "1"); a.setAttribute("data-presenting", "1");'), "each mark is written once")

    def test_carried_by_the_page_and_a_file(self):
        html = read("shell.html")
        self.assertIn('<script id="shell-presenting" data-part>\n/*@include presenting.js*/', html)
        self.assertLess(html.index('id="shell-presenting"'), html.index('id="shell-away"'), "before whoever asks it")
        self.assertEqual(playing.PARTS[0], "presenting.js")
        q = read("presenting.js")
        self.assertIn('classList.contains("presenting")', q)
        self.assertIn('hasAttribute("data-presenting")', q)


    def test_one_rule_of_the_shows_bar(self):
        """The bar of a show comes and goes by `PORTAL.showBar` alone (step FX24): the two shows hand it their bar, and nothing of theirs brings it."""
        q = code(read("presenting.js"))
        self.assertEqual(q.count("function wake()"), 1)
        self.assertEqual(len(re.findall(r"\bwake\(\)", q)), 4, "itself, a move, a click, the focus Tab brings")
        for n in sorted(os.listdir(os.path.join(T, "present"))) + ["../viewer.js"]:
            if n.endswith(".js"):
                self.assertNotRegex(code(read("present/" + n)), r"\bwake\(|[\"']idle\b", n)
        for n in ("present/show.js", "viewer.js"):
            self.assertEqual(code(read(n)).count("PORTAL.showBar("), 1, n)
        for css in ("shell.css", "styles/portal.css"):
            self.assertRegex(read(css), r"\.idle\{opacity:0;pointer-events:none;", css)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_where_its_keys_stand_and_whose_a_finger_is(self):
        """The two pure rules of step SW1 (F190, F433), against a stand-in page."""
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-presenting.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_each_show_asks_them(self):
        """One rule of the finger and one of the corner: no show listens for a touch itself, no other script places the keys."""
        for n in ("present/show.js", "present/pview.js", "viewer.js"):
            self.assertEqual(code(read(n)).count("PORTAL.swipe("), 1, n)
        for n in sorted(os.listdir(os.path.join(T, "present"))) + ["../viewer.js"]:
            if n.endswith(".js"):
                self.assertNotRegex(code(read("present/" + n)), r"touch(?:start|move|end)", n)
                if n != "corner.js":
                    self.assertNotRegex(code(read("present/" + n)), r"\bnav\.style|clearSpot", n)


if __name__ == "__main__":
    unittest.main()
