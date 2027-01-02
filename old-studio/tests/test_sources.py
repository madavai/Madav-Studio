"""The sources, a place to act on data (the Data Factory; the window Your data sources of then is deleted, step DA3b3); a folder linked to any dashboard (plan step U17 of docs/plan-editor.md; the owner's
observations 125 and 127).

The owner's rule "a folder or an upload belongs to a source, never to a collection of tiles" (which actions a dashboard offers and on
which source, or "Figures from: …"), and a source's line, are pure rules in templates/sources.js (PORTAL.sources),
naming no screen; tools/check-sources.mjs checks them in Node. This holds that it passes, and that the shell and the dashboards ask them
instead of deciding again: the folder watching stays U12's PORTAL.watch and the drive U13's PORTAL.drive, never a second one."""
import os
import shutil
import subprocess
import unittest
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Sources(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-sources.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_the_window_is_gone(self):
        """Step DA3b3 (the owner: "Delete from the codebase"): the window Your data sources is deleted, the Data Factory is the one
        list. No script, stylesheet or Help entry opens it, reads it or names it; a comment may tell that it is deleted."""
        for folder, _, files in os.walk(os.path.join(ROOT, "templates")):
            for name in files:
                if not name.endswith((".js", ".css", ".json", ".html")):
                    continue
                path = os.path.join(folder, name)
                with open(path, encoding="utf-8") as f:
                    for n, line in enumerate(f, 1):
                        where = "%s:%d" % (os.path.relpath(path, ROOT), n)
                        self.assertNotIn("srcOpen", line, where)
                        self.assertNotIn("src-win", line, where)
                        at = line.find("Your data sources")
                        if at < 0:
                            continue
                        told = ("//" in line[:at] or "/*" in line[:at] or line.lstrip().startswith("//")) and ("DA3b3" in line or "deleted" in line)
                        self.assertTrue(told, where + " names the window Your data sources, which is deleted (step DA3b3)")

    def test_the_rules_name_no_screen(self):
        src = read("templates", "sources.js") + read("..", "packages", "ground-keeping", "src", "sources-parts.ts") + read("..", "packages", "ground-counting", "src", "sources-columns-changes-headings.ts") + read("..", "packages", "ground-formulas", "src", "sources-workbook-formulas.ts") + read("..", "packages", "ground-links", "src", "sources-who-reads-joins.ts")
        for word in ("document.", "querySelector", "showDirectoryPicker", "localStorage", "indexedDB", "addEventListener"):
            self.assertNotIn(word, src, word)
        self.assertIn("/*@include sources.js*/", read("templates", "shell.html"))

    def test_the_shell_asks_them(self):
        docs, watched = read("templates", "shell", "documents.js") + moved.left(), read("templates", "shell", "watched.js")
        self.assertIn("SRCS.acts(", docs)
        # "Open its page" alone is no action of a source any more: its pages are links
        self.assertNotIn('"Open its page"', docs)
        # one watching, one drive: the dashboards' control is U12's own
        self.assertNotIn("showDirectoryPicker", docs)
        for view in (("views", "sheet.js"),):      # (the built-in pages and the home's blocks of Ops KPIs asked it too, until step CL8) sheet.js: every dashboard of one's own says where the tiles shown on it take their figures (step OL-SD; a dashboard of sent tiles before it)
            self.assertIn("PORTAL.shell.pages.here(", read("templates", *view), view)

    def test_a_source_is_kept_in_parts_by_the_one_rule(self):
        # step DA3p2a (decisions 9095 to 9099): the store cuts a `page:` kind by PORTAL.sources' rule and joins it by the same; every path
        # that says a source could not be kept asks one function; the app never begins before the kept pages are in
        store, docs, shell = read("templates", "ingest.js") + read("..", "packages", "ground-keeping", "src", "ingest-browser-store-unsaved.ts"), read("templates", "shell", "documents.js"), read("templates", "shell", "shared.js")
        for name in ("S.parts(record)", "S.pieces(head)", "ask.sources().whole(", "whole: S.whole,"):
            self.assertIn(name, store, name)
        self.assertEqual((store.count("ask.open("), store.count("ask.open(name, [STORE])"), store.count("PORTAL.dbOpen(name, stores)")), (1, 1, 1), "one database, one store: a source's parts are keys of it")      # opened by the one opener since step EN11
        self.assertIn("function keptWhy(e)", docs)
        said = "(a private window, or storage switched off or full)"
        for part in ("documents.js", "shared.js", "watched.js", "templates.js"):
            text = read("templates", "shell", part) + (moved.left() if part in ("documents.js", "shared.js") else "")
            self.assertLessEqual(text.count("keep data here " + said) + text.count("keep more data here " + said), 1 if part == "documents.js" else 0, part + " says why a source could not be kept by itself")
            self.assertNotIn("pgFail()", text, part + ": the card is not told the refusal")
        self.assertIn("Promise.all([pagesIn, brandIn, heroIn]).then(begin, begin)", shell.split("setTimeout(function () {")[-1], "the app's start does not wait for the kept pages, the home's band and the default theme")

if __name__ == "__main__":
    unittest.main()
