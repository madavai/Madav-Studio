"""The list of points holds itself (step DN1, docs/briefs/DN1.md; the rule: docs/briefs/dive/done.md; the owner, 23 December 2026: "How to
ensure agents will complete all of these points without assumptions, without confusion, and done looks good?" and "it should work like
what we want it to work, not just that the UI looks like the feature, but that in the backend it fails").

tests/points.json is the one list. `faults` says in words what is wrong with it: a point gone or in no state, one taken off with no word of
the owner, one said to be done with no "what good looks like", no press, a look that holds no end, or, once the run is in, a press that
fails or made no picture (the suite presses what the step last finished closed, `latest`; every point that has a press: `node tools/points.js all`,
before each merge). tools/points.js presses the points as a person does, and the habits of tests/habits.json with them; where Node or
its browser is missing the pressing is skipped and says so. A planted case proves each rule, the pressing's too.

A point of how the work is done (W, step LS1) has nothing to press in the app: what holds it are unit checks, named as `check`. It is held as
strictly: done with no check is red, as is one that names a check that is not there, that is skipped, or, of the points in `latest`, that
fails. A point somebody builds says what good looks like. The owner's words on a point (`words`) each begin with their day, the newest last."""
import json
import os
import re
import subprocess
import sys
import tempfile
import unittest
from unittest import mock

from tests.test_budgets import browser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if os.path.join(ROOT, "tools") not in sys.path:
    sys.path.append(os.path.join(ROOT, "tools"))
import pointsrule as rule
STATES = ("open", "work", "done", "agreed", "there", "out")
FINISHED = ("done", "agreed")
# how many points each list had when it was agreed: a letter may gain points, never lose one
AT_LEAST = {"D": 85, "B": 86, "P": 100, "C": 39, "F": 45, "W": 5, "V": 23}
LISTS = {"D": "data-sources.md", "B": "dashboards.md", "P": "presentations.md"}
read = lambda *p: json.loads(open_(os.path.join(ROOT, *p)))
LOOK = re.compile(r"^see ([a-f]+) (\{.+\})$")


def open_(at):
    with open(at, encoding="utf-8") as f:
        return f.read()


def looks(p):
    return [m for m in (LOOK.match(l) for l in p.get("press") or []) if m]


def unheld(p):
    """What is wrong with the checks a point of how the work is done names, in words."""
    if not p.get("check"):
        return ["is done with no check"]
    out = []
    for name in p["check"]:
        load = unittest.TestLoader()
        # the guard does not prove itself by running itself: one of its planted cases is named instead
        if not re.match(r"tests\.test_\w+(\.\w+){0,2}$", name) or re.match(r"tests\.test_points(\.Points\b.*)?$", name):
            out.append("names a check that cannot hold it: " + name)
            continue
        some = list(each(load.loadTestsFromName(name)))
        if load.errors or not some:
            out.append("names a check that is not there: " + name)
        elif any(getattr(t, "__unittest_skip__", False) or getattr(getattr(t, t._testMethodName), "__unittest_skip__", False) for t in some):
            out.append("names a check that is skipped: " + name)
    return out


def each(suite):
    for t in suite:
        if isinstance(t, unittest.TestSuite):
            yield from each(t)
        else:
            yield t


def proof(names):
    """The checks a point names, run by themselves: {ok, said}."""
    r = subprocess.run([sys.executable, "-m", "unittest"] + list(names), stdout=subprocess.PIPE, stderr=subprocess.STDOUT, cwd=ROOT, timeout=900)
    end = r.stdout.decode("utf-8", "replace").strip().split("\n")
    return {"ok": r.returncode == 0 and "skipped" not in end[-1], "said": " ".join([l for l in end if re.match(r"(?:FAIL|ERROR):", l)][:3] + end[-1:])}


def faults(T, lists=None, run=None, K=None):
    """What is wrong with the list `T`; `lists` {letter: the numbers its document names}; `run` {id: {ok, said, shot}} of tools/points.js, and
    of `proof` for a point of how the work is done; `K` docs/briefs/dive/track.json, which says where a point stands."""
    out, seen = [], {}
    for p in T["points"]:
        if p["id"] in seen:
            out.append(p["id"] + " stands twice")
        seen[p["id"]] = p
    for k, n in AT_LEAST.items():
        last = T["last"].get(k, 0)
        if last < n:
            out.append("the list %s ends at %d, it had %d" % (k, last, n))
        want = set(range(1, max(n, last) + 1)) | set((lists or {}).get(k, ()))
        out += ["%s%d is gone from the list" % (k, i) for i in sorted(want) if "%s%d" % (k, i) not in seen]
    at = {i: ("build" if p.get("state") == "work" else "", "") for i, p in seen.items()}
    if K:
        try:
            at = rule.where(T, K)
        except rule.Fault as e:
            out.append("the list and the tracker do not agree: %s" % e)
    for i, p in seen.items():
        say = lambda t: out.append(i + " " + t)
        if at[i][0] in rule.BUILDING and not rule.says_good(p):
            say("is being built and does not say what good looks like")
        days = [rule.when(w) for w in p.get("words") or []]
        if (0, 0, 0) in days or days != sorted(days):
            say("holds words of the owner without their day, or not the newest last")
        if p.get("check") and i[0] != "W":
            say("names a check: only a point of how the work is done is held by one, every other by its press")
        if p.get("state") not in STATES:
            say("is in no state: " + str(p.get("state")))
        if p.get("state") in ("out", "agreed") and "the owner" not in p.get("word", ""):
            say("is %s with no word of the owner" % p["state"])
        for l in p.get("press") or []:
            if l.startswith("see") and not LOOK.match(l):
                say("has a look that names no end: " + l)
        if p.get("state") in FINISHED and i[0] == "W":
            if not p.get("good"):
                say("is done with no word of what good looks like")
            for t in unheld(p):
                say(t)
            if run is not None and i in T["latest"] and not run.get(i, {}).get("ok"):
                say("does not hold: " + run.get(i, {}).get("said", "its checks were not run"))
        elif p.get("state") == "agreed" and i[0] == "F":      # a fault is done when the one who found it pressed it again: the tracker says so
            if not p.get("good"):
                say("is done with no word of what good looks like")
            if K and i not in [n for ids in K["where"]["done"] for n in rule.span(ids)]:
                say("is agreed, and the tracker does not say that it is done")
        elif p.get("state") in FINISHED:
            ends, held = p.get("ends", ""), set("".join(m.group(1) for m in looks(p)))
            if not p.get("good"):
                say("is done with no word of what good looks like")
            if not p.get("press"):
                say("is done with no press")
            if not ends:
                say("is done and names none of the six ends")
            out += ["%s: no look of its press holds the end %s" % (i, e) for e in ends if e not in held and p.get("press")]
            if ends:
                out += ["%s leaves out the end %s with no reason" % (i, e) for e in "abcdef" if e not in ends and not (p.get("left") or {}).get(e)]
        if run is not None and i in T["latest"] and p.get("press") and p.get("state") in FINISHED + ("there",):
            r = run.get(i)
            if not r:
                say("was not pressed")
            else:
                if not r["ok"]:
                    say("does not work: " + r["said"])
                if not r.get("shot"):
                    say("was pressed and made no picture")
    out += ["%s names a file that is not there: %s" % (n, f["path"]) for n, f in (T.get("files") or {}).items() if isinstance(f, dict) and f.get("path") and not os.path.exists(os.path.join(ROOT, f["path"]))]
    out += ["%s is made by a tool that is not there: tools/%s" % (n, f["make"]) for n, f in (T.get("files") or {}).items() if isinstance(f, dict) and f.get("make") and not os.path.exists(os.path.join(ROOT, "tools", f["make"]))]
    pressed = [i for i, p in seen.items() if p.get("press") and p.get("state") in FINISHED]
    if pressed and not (set(pressed) | {i for i, p in seen.items() if p.get("check") and p.get("state") in FINISHED}) & set(T["latest"]):
        out.append("latest names no finished point, so the suite would press none")
    return out


def numbers(name):
    """The numbers a list's document gives its rows."""
    at = os.path.join(ROOT, "docs", "briefs", "dive", name)
    return set(int(n) for n in re.findall(r"^\| *(\d+)(?:\.| *\|)", open_(at), re.M)) if os.path.exists(at) else set()


def press(*args):
    run = subprocess.run(["node", os.path.join(ROOT, "tools", "points.js")] + list(args), capture_output=True, text=True, cwd=ROOT, timeout=900)
    return run, (json.loads(run.stdout.strip().split("\n")[-1]) if run.stdout.strip() else {})


class Points(unittest.TestCase):
    maxDiff = None

    def setUp(self):
        self.T = read("tests", "points.json")

    def test_the_list_is_whole(self):
        lists = {k: numbers(n) for k, n in LISTS.items()}
        self.assertEqual(faults(self.T, lists, None, rule.both()[1]), [])
        self.assertFalse(os.path.exists(os.path.join(ROOT, "docs", "briefs", "dive", "points.json")), "one list, never a second")

    def test_the_files_keep_their_form(self):
        """One form, written by one rule: a point changed is its own lines alone, so open pull requests do not meet."""
        T, K = rule.both()
        for name, text in ((rule.LIST, rule.list_text(T)), (rule.TRACK, rule.track_text(K))):
            self.assertTrue(open_(os.path.join(ROOT, *name.split("/"))) == text, name + " is not in its form: write it with tools/pointsrule.py")

    def test_the_checks_of_the_work_hold(self):
        """What holds a point of how the work is done is run here for the points the step last finished closed, as a press is."""
        mine = [p for p in self.T["points"] if p["id"][0] == "W" and p["state"] in FINISHED and p["id"] in self.T["latest"]]
        for p in mine:
            got = proof(p["check"])
            self.assertTrue(got["ok"], p["id"] + ": " + got["said"])

    def test_the_score_page_shows_every_point(self):
        """The page made of the list alone, before anything was pressed, and of a run: every point once, its own words made safe."""
        from importlib import util
        spec = util.spec_from_file_location("points_page", os.path.join(ROOT, "tools", "points-page.py"))
        page = util.module_from_spec(spec)
        spec.loader.exec_module(page)
        self.assertEqual(sorted(page.STATES), sorted(STATES))
        text = page.page(self.T, {})
        self.assertEqual(text.count('<details class="pt '), len(self.T["points"]))
        self.assertNotIn("<img", text)
        run = {"D1": {"ok": False, "said": "", "holds": "c", "shot": "D1.jpg", "when": "2026-12-24T01:02"}}
        text = page.page(self.T, run)
        self.assertEqual(text.count("<img"), 1)
        self.assertIn("<b>Works in part</b> Right: in what draws on it. Not yet: the result", text)

    def test_every_done_point_works_to_its_end_and_every_habit(self):
        if not browser():
            self.skipTest("No browser is installed")
        run, got = press("--json", "suite")
        self.assertTrue(got, run.stdout + run.stderr)
        held = {i: {"ok": True} for i in self.T["latest"] if i[0] == "W"}      # those are run by the check above
        self.assertEqual(faults(self.T, None, dict(held, **got["points"]), rule.both()[1]), [])
        H = read("tests", "habits.json")["habits"]
        self.assertEqual(sorted(h["id"] for h in H), sorted(got["habits"]))
        self.assertEqual([i + ": " + r["said"] for i, r in got["habits"].items() if not r["ok"]], [])
        self.assertEqual(got["errors"], [])


class Planted(unittest.TestCase):
    """Each rule of the guard fails on the case it is there for."""

    def list(self, **more):
        p = {"id": "D1", "what": "x", "state": "done", "good": "It stands.", "ends": "ab", "left": {e: "Not of this one." for e in "cdef"},
             "press": ["file a.csv", 'see a {"cells": {"A1": "x"}}', "reload", 'see b {"cells": {"A1": "x"}}']}
        p.update(more)
        rest = [{"id": "%s%d" % (k, i), "what": "x", "state": "open"} for k, n in AT_LEAST.items() for i in range(1, n + 1) if (k, i) != ("D", 1)]
        return {"last": dict(AT_LEAST), "latest": ["D1"], "points": [p] + rest}

    def says(self, T, words, run=None, lists=None):
        self.assertTrue(any(words in f for f in faults(T, lists, run)), "%s not among %s" % (words, faults(T, lists, run)))

    def test_a_right_list_has_no_fault(self):
        self.assertEqual(faults(self.list(), {"D": {1, 85}}, {"D1": {"ok": True, "said": "", "shot": "D1.png"}}), [])

    def test_done_asks_for_everything(self):
        for state in FINISHED:
            word = {"state": state, "word": "Good (the owner)"}
            self.says(self.list(good="", **word), "what good looks like")
            self.says(self.list(press=[], **word), "no press")
            self.says(self.list(ends="", **word), "none of the six ends")
            self.says(self.list(ends="abc", **word), "holds the end c")
            self.says(self.list(left={}, **word), "leaves out the end c with no reason")
        self.says(self.list(press=['see {"cells": {}}']), "names no end")
        T = self.list()
        T["files"] = {"a.xlsx": {"path": "tests/workbooks/gone.xlsx"}, "b.xlsx": {"path": "tests/points.json"}, "c.csv": ["A,B"], "d.xlsx": {"make": "gone.py"}, "e.xlsx": {"make": "points.js"}}
        self.assertEqual(faults(T), ["a.xlsx names a file that is not there: tests/workbooks/gone.xlsx", "d.xlsx is made by a tool that is not there: tools/gone.py"])

    def test_no_point_leaves_in_silence(self):
        T = self.list()
        T["points"].pop()
        self.says(T, "V23 is gone")
        T["last"]["V"] = 22
        self.says(T, "ends at 22, it had 23")
        self.says(T, "V23 is gone")
        self.says(self.list(), "D86 is gone", lists={"D": {86}})
        self.says(self.list(state="later"), "in no state")
        self.says(self.list(state=None), "in no state")
        self.says(self.list(state="out"), "no word of the owner")
        self.says(self.list(state="agreed"), "no word of the owner")
        T = self.list()
        T["points"].append(dict(T["points"][5]))
        self.says(T, "stands twice")

    def work(self, **more):
        """A list whose latest point is one of how the work is done, finished and held by a check."""
        T = self.list()
        p = next(p for p in T["points"] if p["id"] == "W1")
        p.update({"state": "done", "good": "It is held.", "check": ["tests.test_points.Planted.test_a_right_list_has_no_fault"]}, **more)
        T["latest"] = ["W1"]
        return T

    def test_a_point_of_the_work_is_held_by_its_checks(self):
        ok = {"W1": {"ok": True, "said": "OK"}}
        self.assertEqual(faults(self.work(), None, ok), [])
        self.assertEqual(faults(self.work(state="agreed", word="Good (the owner)"), None, ok), [])
        self.says(self.work(good=""), "W1 is done with no word of what good looks like")
        for none in ([], None):
            self.says(self.work(check=none), "W1 is done with no check")
        self.says(self.work(check=[], press=["go home"], ends="a"), "W1 is done with no check")      # a press is not what holds it
        for name in ("tests.test_nowhere", "tests.test_points.Nobody", "tests.test_points.Planted.test_nothing", "tests.test_points.Skipped.nothing"):
            self.says(self.work(check=[name]), "W1 names a check that is not there: " + name)
        for name in ("tools.points", "tests/test_points.py", "json", "tests.test_points", "tests.test_points.Points"):
            self.says(self.work(check=[name]), "W1 names a check that cannot hold it: " + name)
        import tests.test_points as here
        class_ = type("Skipped", (unittest.TestCase,), {"test_one": lambda self: None})
        one = type("One", (unittest.TestCase,), {"test_one": unittest.skip("x")(lambda self: None)})
        with mock.patch.object(here, "Skipped", unittest.skip("x")(class_), create=True), mock.patch.object(here, "One", one, create=True):
            for name in ("Skipped", "Skipped.test_one", "One", "One.test_one"):
                self.says(self.work(check=["tests.test_points." + name]), "W1 names a check that is skipped: tests.test_points." + name)
        self.says(self.work(), "W1 does not hold: FAIL", {"W1": {"ok": False, "said": "FAIL: x"}})
        self.says(self.work(), "W1 does not hold: its checks were not run", {})
        self.says(self.list(check=["tests.test_points.Planted"]), "D1 names a check: only a point of how the work is done")
        self.says(self.list(press=[], check=["tests.test_points.Planted"]), "D1 is done with no press")

    def test_the_checks_are_run(self):
        """A check that fails, and one that skips as it runs, hold nothing."""
        with tempfile.TemporaryDirectory(dir=os.path.join(ROOT, "tests"), prefix="planted_") as d:
            with open(os.path.join(d, "test_x.py"), "w", encoding="utf-8") as f:
                f.write("import unittest\n\nclass X(unittest.TestCase):\n    def test_right(self): pass\n    def test_wrong(self): self.fail('no')\n"
                        "    def test_skips(self): self.skipTest('not here')\n")
            at = "tests.%s.test_x.X." % os.path.basename(d)
            self.assertTrue(proof([at + "test_right"])["ok"])
            got = proof([at + "test_right", at + "test_wrong"])
            self.assertFalse(got["ok"])
            self.assertIn("FAIL: test_wrong", got["said"])
            self.assertFalse(proof([at + "test_right", at + "test_skips"])["ok"])

    def test_a_point_being_built_says_what_good_looks_like(self):
        T = self.list()
        p = next(p for p in T["points"] if p["id"] == "D2")
        K = {"where": {"done": {}, "back": {}, "link": {}, "next": {}}, "part": {}, "try": {}}
        self.assertEqual(faults(T, None, None, K), [])
        p["state"] = "work"
        self.says(T, "D2 is being built and does not say what good looks like")
        p["good"] = "As it should be by the report, find B8."
        self.says(T, "D2 is being built and does not say what good looks like")
        p["good"] = "It stands."
        self.assertEqual(faults(T), [])
        p.update(good="", state="open")
        self.assertEqual(faults(T), [])      # a wish may stand without it
        for key in ("link", "back"):      # the tracker says that somebody has it
            self.assertTrue(any("D2 is being built" in f for f in faults(T, None, None, dict(K, where={"done": {}, key: {"D2": "x"}}))), key)
        self.assertEqual(faults(T, None, None, dict(K, where={"done": {}, "next": {"D2": "x"}})), [])

    def test_the_list_and_the_tracker_agree(self):
        K = {"where": {"done": {}}, "part": {}, "try": {}}
        says = lambda T, words, **more: self.assertTrue(any(words in f for f in faults(T, None, None, dict(K, **more))), faults(T, None, None, dict(K, **more)))
        says(self.list(), "D2 is done by its state on the list alone", where={"done": {"D2": "x"}})
        says(self.work(state="work"), "W1 is done by its state on the list alone", where={"done": {"W1": "x"}})
        says(self.list(), "D2 stands twice", where={"done": {}, "next": {"D1-D2": "x"}, "back": {"D2": "y"}})
        says(self.list(), "not on the list, or in another state: D99", where={"done": {}, "next": {"D99": "x"}})
        T = self.list()
        next(p for p in T["points"] if p["id"] == "F1").update(state="agreed", good="It works.", word="Good (the owner)")
        says(T, "F1 is agreed, and the tracker does not say that it is done")
        self.assertEqual(faults(T, None, None, dict(K, where={"done": {"F1": "#1"}})), [])

    def test_the_owners_words_have_their_day(self):
        self.assertEqual(faults(self.list(words=["1 December 2026: A.", "25 December 2026: B."])), [])
        for words in (["A."], ["25 December 2026: B.", "1 December 2026: A."]):
            self.says(self.list(words=words), "D1 holds words of the owner without their day, or not the newest last")

    def test_the_run_is_held(self):
        ok = {"ok": True, "said": "", "shot": "D1.png"}
        self.says(self.list(), "was not pressed", {})
        self.says(self.list(), "does not work: A1", {"D1": dict(ok, ok=False, said="A1")})
        self.says(self.list(), "made no picture", {"D1": dict(ok, shot="")})
        self.says(dict(self.list(), latest=["D2"]), "press none")
        self.says(self.list(state="there"), "does not work", {"D1": dict(ok, ok=False, said="A1")})
        self.assertEqual(faults(self.list(state="open"), None, {"D1": dict(ok, ok=False, said="A1")}), [])

    def test_the_pressing_itself_fails_on_a_wrong_look(self):
        """A press that expects what is not so fails, on every page a point may belong to, and one that expects what is so passes."""
        if not browser():
            self.skipTest("No browser is installed")
        plan = read("tests", "points-planted.json")
        with tempfile.TemporaryDirectory() as d:
            run, got = press("--json", "--list", os.path.join(ROOT, "tests", "points-planted.json"), "--pics", d, "all")
            self.assertTrue(got, run.stdout + run.stderr)
            for p in plan["points"]:
                r = got["points"][p["id"]]
                self.assertEqual(r["ok"], p["right"], p["id"] + ": " + r["said"])
                self.assertTrue(r["ok"] or p["because"] in r["said"], p["id"] + " fails for another reason: " + r["said"])
                self.assertGreater(os.path.getsize(os.path.join(d, r["shot"])), 5000)

    def test_all_presses_every_point_that_has_a_press(self):
        """`all` presses the points not finished yet too (step HF1: B26 was red on main for a day, never pressed): a finished one that is
        red fails the run, one not finished yet that is red is named and does not."""
        if not browser():
            self.skipTest("No browser is installed")
        point = lambda i, state, right: {"id": i, "what": i, "state": state, "step": 0, "press": ["go home"] + ([] if right else ["click css #points-not-there"])}
        with tempfile.TemporaryDirectory() as d:
            def run(points):
                with open(os.path.join(d, "list.json"), "w", encoding="utf-8") as f:
                    json.dump({"files": {}, "latest": [], "points": points}, f)
                return press("--json", "--list", os.path.join(d, "list.json"), "--pics", d, "all")
            r, got = run([point("A1", "done", True), point("A2", "work", False), point("A3", "open", True)])
            self.assertEqual(sorted(got["points"]), ["A1", "A2", "A3"], r.stdout + r.stderr)
            self.assertEqual((r.returncode, got["later"], got["points"]["A2"]["ok"]), (0, ["A2"], False), r.stdout + r.stderr)
            r, got = run([point("A1", "done", False), point("A2", "work", False)])
            self.assertEqual((r.returncode, got["later"]), (1, ["A2"]), r.stdout + r.stderr)


if __name__ == "__main__":
    unittest.main()
