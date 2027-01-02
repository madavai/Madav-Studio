"""What two tabs of the browser made of the same thing, joined (step HF6, point F418): the rule stands in one place, templates/join.js
(PORTAL.join); the slides' store, the lists of slides and of presentations and a slide's editing screen ask it and write no joining of
their own. tools/check-join.mjs reads the rule alone, in Node; this runs it and holds who asks."""
import os
import re
import subprocess
import unittest

from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def text(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Join(unittest.TestCase):
    def test_the_rule_alone(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-join.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    def test_who_asks(self):
        """One joining and one hearing of the page going away: the store, the lists and the editing screen ask them, none has its own."""
        shell, head = text("templates", "shell", "slides.js"), text("templates", "editor", "head.js")
        parts = {n: text("templates", "shell", n) for n in ("slides.js", "decks.js", "speak.js", "speak.for-process-presentation.js")}
        for name, key in (("slides.js", "SL_KEY"), ("decks.js", "DK_KEY"), ("speak.for-process-presentation.js", "NT_KEY"), ("speak.for-process-presentation.js", "ST_KEY")):
            self.assertIn("TABS.keep(%s)" % key, parts[name], "what every tab holds is kept through the one rule PORTAL.join.tabs")
            self.assertNotIn("setItem(%s" % key, "".join(parts.values()) + moved.left(), "and written nowhere else")
        for n in ("slides-database-read-written.ts", "slides-two-tabs-joined.ts"):
            self.assertNotIn(".setItem(", text("..", "packages", "ground-keeping", "src", n), "nor by a rule that left slides.js, under whatever word it is handed the store")
        self.assertIn("TABS.over(k9, String(arguments[1]), old9)", parts["slides.js"], "a kept list written by another way (Restore) is told as a change of its own")
        for part, name in ((("editor", "screen.js"), "paintDeck"), (("views", "home.js"), "drawnBy")):
            self.assertRegex(text("templates", *part), name + r"[\s\S]{0,260}inplace\.wait\(", "a name in hand is never drawn over")
        self.assertIn("showTabs.keep(SHOW_KEY)", text("templates", "present", "show.js"), "how each slide comes in, the same")
        self.assertIn("dkTidy(v, true)", parts["decks.js"], "a kept list of presentations is read whole: every slide it names")
        self.assertNotRegex(head[head.index("function tabIn()"):head.index("function keepFirst()")], r"shutNow|SL\.edit", "taking the other tab's work in never opens the screen afresh")
        self.assertEqual(text("templates", "editor", "screen.js").count("{ keepFirst(); var k"), 2, "nor does a step of this tab's own, before what waits is kept")
        self.assertIn("J.three(b0 || undefined, sl[id], theirs)", shell, "a slide held back in the database is joined by the rule")
        self.assertIn("J.pictures(base, mine, theirs)", head, "a slide's screen joins the other tab's work as pictures, by the rule")
        self.assertIn("g.result === was[p[0]]", shell, "a slide is written only where the database holds what this tab takes it to hold")
        self.assertIn('id="shell-join"', text("templates", "shell.html"), "the rule comes with the shell")
        editor = "".join(text("templates", "editor", n) for n in sorted(os.listdir(os.path.join(ROOT, "templates", "editor"))) if n.endswith(".js")) + text("templates", "editor-tabletools-formula-typed-said.js") + text("..", "packages", "ground-values", "src", "hero-band-kept.ts")
        for word in ("pagehide", "visibilitychange"):
            self.assertNotIn(word, editor, "when the page goes away is heard in one place, templates/unsaved.js")
        self.assertEqual(len(re.findall(r"P\.unsaved\.leaving\(", head)), 1, "the editing screen asks the one hearing, once")
        self.assertEqual(len(re.findall(r'addEventListener\("pagehide"', text("templates", "unsaved.js") + text("templates", "unsaved-sheet-typed-changes.js"))), 1)
        self.assertIn("pushUndo(own)", head, "this tab's own form of a thing the other tab changed later is a step of its line")
        self.assertIn("ed.changed()", shell, "a slide deleted in another tab is kept where it was changed here")
        self.assertIn("lineAside(E.lineKey, E.lineB", head, "a slide's line of steps is put aside as its screen shuts")
        self.assertNotIn("E.line.push({ hist: 1 })", editor, "a step of the page of slides taken on a screen's line knows which step it stands for (histStep)")
