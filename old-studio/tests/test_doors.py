"""The doors closed by plan step PF0 (the deep review's S2, S3, S8, S9; S1 and S4 are tests/test_inbox.py): the emblem goes through
one rule that reads and rewrites it, in the store and in the page, and one place writes it into the page; who is asking is one rule
in both functions; the offline copy never keeps a signed-in person's answers."""
import io
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*parts):
    with io.open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


def scripts():
    for folder, _, names in os.walk(os.path.join(ROOT, "templates")):
        for n in sorted(names):
            if n.endswith(".js"):
                p = os.path.join(folder, n)
                yield os.path.relpath(p, ROOT).replace(os.sep, "/"), read(os.path.relpath(p, ROOT))


def between(text, a, b, pad=""):
    i, j = text.find(a), text.find(b)
    if i < 0 or j < 0:
        return ""
    return "\n".join(l[len(pad):] if l.startswith(pad) else l for l in text[i:j].split("\n"))


class Emblem(unittest.TestCase):
    def test_the_rule_is_one_text_in_the_store_and_the_page(self):
        a = between(read("functions", "api", "store.js"), "// ---- the emblem's rule: begin", "// ---- the emblem's rule: end ----")
        b = re.sub(r"\??: (?:string|number|Raw|Names|Marks|Tag|Rule|Attr)(?:\[\])?(?: \| null)?(?= = |[,;)]| \{)", "", between(read("..", "packages", "ground-values", "src", "brand-cleaner-drawings.ts"), "// ---- the emblem's rule: begin", "// ---- the emblem's rule: end ----", "  "))
        self.assertGreater(len(a), 2000)
        self.assertEqual(a.split("\n", 1)[1], b.split("\n", 1)[1])

    def test_the_logos_rule_is_one_text_in_the_store_and_the_page(self):
        # step TH-E (observation 468): a logo is read by the band's one rule on every way in, the store's copy the same text
        marks = ("// ---- the logo's rule: begin", "// ---- the logo's rule: end ----")
        a, b = between(read("functions", "api", "store.js"), *marks), re.sub(r"\??: (?:string|number|Raw|Names|Marks|Tag|Read|Attr|Pair)(?:\[\])?(?: \| null)?(?= = |[,;)]| \{)", "", between(read("..", "packages", "ground-values", "src", "filelook-logo-cleaner.ts"), *marks, "  "))
        self.assertGreater(len(a), 5000)
        self.assertEqual(a.split("\n", 1)[1].rstrip(), b.split("\n", 1)[1].rstrip())
        themes = read("templates", "shell", "themes.js")
        self.assertIn('if (logo) return PORTAL.shell.hero.pic(f);', themes, "a slide's logo and Basics' are read by the band's reader")
        self.assertIn("PORTAL.filelook.logoSrc(x.src) : \"\"; }", themes)

    def test_no_search_for_bad_words_stands_in_for_the_rule(self):
        for name in (("functions", "api", "store.js"), ("templates", "brand.js"), ("..", "packages", "ground-values", "src", "brand-cleaner-drawings.ts"), ("..", "packages", "ground-words", "src", "brand-names-words-colours.ts"), *(("..", "packages", "ground-reading", "src", n) for n in sorted(os.listdir(os.path.join(ROOT, "..", "packages", "ground-reading", "src"))) if n.startswith("brand-"))):
            text = read(*name)
            self.assertNotIn("<script[\\s\\S]*?<\\/script", text, "%s: the emblem is read and rewritten, never searched" % name[-1])
        self.assertRegex(read("..", "packages", "ground-values", "src", "brand-cleaner-drawings.ts"), r"function clean\(svg: unknown\): string \{ return emClean\(svg\); \}"); self.assertIn("  var DRAWS = G.PORTAL.cutBrandNamesWordsColours.drawingsCleaner(), clean = DRAWS.clean, drawing = DRAWS.drawing, filesRule = DRAWS.filesRule;\n", read("templates", "brand.js"))
        store = read("functions", "api", "store.js")
        self.assertEqual(len(re.findall(r"emblem\.svg", store)), 5, "the store names an emblem's drawing where it is saved and where it is served, each time through the rule")
        self.assertEqual(len(re.findall(r"emClean\((?:c\.)?emblem\.svg\)", store)), 2)

    def test_one_place_writes_a_blocks_mark_and_through_the_rule(self):
        writers = []
        for name, text in scripts():
            for m in re.finditer(r"(?<![\w.])([\w.\]]+)\.mark\s*=(?!=)\s*([^;]+);", text):
                if m.group(1) in ("parts", "ST", "o", "d", "mark = ST"):
                    continue                                          # a node of the show, the engine's own emblem node, a tile's label, the home band's flag
                writers.append((name, m.group(0)))
        self.assertEqual(writers, [("templates/shell/themes.js", "old.mark = m;")], "a block's mark is written in one place")
        themes = read("templates", "shell", "themes.js")
        self.assertIn("var m = CO.mark(CO.clean(rec.emblem.svg));", themes)
        rules = read("..", "packages", "ground-keeping", "src", "themes-company-theme-shared.ts")      # coUse, coSend and coTake read it there since step 51
        self.assertEqual(len(re.findall(r"emblem\.svg", themes + rules)), 5, "a new place that reads an emblem's drawing goes through CO.clean: see coUse and coTake")
        self.assertIn("var sv = ask.svg(c.emblem.svg);", rules)
        self.assertIn("svg: function (t) { return CO.clean(t); }", themes)

    def test_what_is_set_as_markup_is_a_blocks_mark(self):
        # every place that sets the emblem as markup reads a data block's `mark`, which only the rule writes (above) and the build
        for name, text in scripts():
            for m in re.finditer(r"innerHTML\s*=\s*([^;]*\bmark\b[^;]*);", text):
                self.assertRegex(m.group(1), r"^(D\.mark( \|\| \"\")?|ctx\.data\(\"fp-data\"\)\.mark \|\| \"\"|JSON\.parse\(document\.getElementById\(\"fp-data\"\)\.textContent\)\.mark \|\| \"\")$",
                                 "%s sets something else than a block's mark as markup: %s" % (name, m.group(0)))


class Who(unittest.TestCase):
    def test_who_is_asking_is_one_text_in_both_functions(self):
        a = between(read("functions", "api", "store.js"), "// ---- who is asking: begin", "// ---- who is asking: end ----")
        b = between(read("functions", "api", "assist.js"), "// ---- who is asking: begin", "// ---- who is asking: end ----")
        self.assertGreater(len(a), 2000)
        self.assertEqual(a, b)

    def test_the_header_is_read_in_one_place_each(self):
        for f in ("store.js", "assist.js"):
            code = "\n".join(l for l in read("functions", "api", f).split("\n") if not l.lstrip().startswith("//"))
            self.assertEqual(code.count("cf-access-authenticated-user-email"), 1, "%s takes the address through `who` alone" % f)
            self.assertEqual(code.count("await who(request, env)"), 1)

    def test_no_value_of_the_hosts_settings_is_written_here(self):
        for f in ("store.js", "assist.js"):
            text = read("functions", "api", f)
            self.assertNotRegex(text, r"ACCESS_(TEAM_DOMAIN|AUD)\s*[:=]\s*[\"']", "the settings are named, never given a value in the code")


class Offline(unittest.TestCase):
    def test_the_worker_leaves_the_stores_answers_alone(self):
        from engine.build import app
        self.assertNotIn("ignoreSearch", app.WORKER.split("\n", 6)[6], "a kept answer is given only for the very question it answered")
        self.assertIn("own(url)) return;", app.WORKER)
        built = read("site", "sw.js")
        self.assertIn("function own(url) { return /^\\/(api|cdn-cgi)(\\/|$)/.test(url.pathname); }", built)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_worker_against_a_stand_in_browser(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-offline.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout[-3000:])


if __name__ == "__main__":
    unittest.main()
