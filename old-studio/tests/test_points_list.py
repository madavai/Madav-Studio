"""The one list looked through, added to and read (step LS1, decisions 10060 to 10066): tools/points-list.py and tools/pointsrule.py, and the
coordinator's scripts that write the list, each run as a session runs it, in a copy of the few files they read.

- Look: something like a wish is found before a new point is made, in every text of a point and in every state;
- Write: a point is always answered with its number; no number twice, no twin, no word of the owner lost, the form of the file kept;
- Page: docs/points.md is not behind the list, reads in plain words, and says the same as the tracker and the plan;
- Round: the owner's approval, one list; approved with his words, sent back with his words;
- Scripts: faults.py, move.py and landed.py go through the same way in and make the page anew."""
import importlib.util
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
if str(ROOT / "tools") not in sys.path:
    sys.path.append(str(ROOT / "tools"))
import pointsrule as rule

DIVE = "docs/briefs/dive"
TOOL, PAGE = "tools/points-list.py", "docs/points.md"


def load(name, at):
    spec = importlib.util.spec_from_file_location(name, str(at))
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


command = load("points_list", ROOT / TOOL)


class Copy(unittest.TestCase):
    """A small list in a folder of its own, no repository."""

    def setUp(self):
        self.at = pathlib.Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, str(self.at), True)
        for f in (TOOL, "tools/pointsrule.py"):
            self.put(f, (ROOT / f).read_text(encoding="utf-8"))
        row = lambda i, what, state, **more: dict(dict(id=i, what=what, often="", today="Not there", wanted="", step=0, by="data", state=state), **more)
        self.T = {"about": "x", "last": {"D": 4, "B": 1, "F": 3, "W": 1}, "latest": [], "points": [
            row("D1", "A saved view (this filter, this order)", "open", good="The filter is there after a reload.", words=["1 December 2026: Keep my view"]),
            row("D2", "Dark cells", "done", good="A cell is dark.", ends="a", press=["x"]),
            row("D3", "Print a sheet", "there"),
            row("D4", "Voting on cells", "out", word="Too much (the owner, 23 December 2026)"),
            row("B1", "A chart that sings", "done", good="It sings.", ends="a", press=["x"]),
            row("F1", "Undo loses a word", "work", good="No word is lost."), row("F2", "A phone cuts the title", "work", good="It is whole."),
            row("F3", "Copy is slow", "work", good="It is quick."), row("W1", "The way a step ends", "open", good="It ends.")]}
        self.K = {"about": "x", "asof": "x", "where": {"done": {"F1-F2": "On your link, #1"}, "back": {}, "build": {}, "next": {"F3": "x"}},
                  "work": [], "decided": [], "merged": [], "part": {}, "try": {"D2": "Press a cell.", "D3": "Press Print.", "B1": "Listen.", "F1": "Undo.", "F2": "Look."}}
        self.keep()

    def put(self, name, text):
        f = self.at / name
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_bytes(text.encode("utf-8"))

    def keep(self):
        self.put(rule.LIST, rule.list_text(self.T))
        self.put(rule.TRACK, rule.track_text(self.K))

    def run_it(self, *args, ok=True):
        r = subprocess.run([sys.executable, str(self.at / TOOL)] + list(args), stdout=subprocess.PIPE, stderr=subprocess.PIPE, cwd=str(self.at),
                           env=dict(os.environ, PYTHONIOENCODING="utf-8", PYTHONDONTWRITEBYTECODE="1", GIT_CEILING_DIRECTORIES=str(self.at.parent)))
        out, err = (x.decode("utf-8").replace("\r\n", "\n") for x in (r.stdout, r.stderr))
        self.assertEqual(r.returncode == 0, ok, out + err)
        return out if ok else err

    def refused(self, words, *args):
        """Said in words, and nothing is written."""
        before = {f: (self.at / f).read_bytes() for f in (rule.LIST, rule.TRACK)}
        self.assertRegex(self.run_it(*args, ok=False), "^Not written: .*" + words)
        self.assertEqual(before, {f: (self.at / f).read_bytes() for f in before})

    def now(self):
        """The list and the tracker as they stand, both in their form, and the page not behind."""
        T, K = rule.both(str(self.at))
        self.assertEqual((self.at / rule.LIST).read_text(encoding="utf-8"), rule.list_text(T))
        self.assertEqual((self.at / rule.TRACK).read_text(encoding="utf-8"), rule.track_text(K))
        self.assertEqual((self.at / PAGE).read_text(encoding="utf-8"), command.page(T, K))
        return {p["id"]: p for p in T["points"]}, T, K


class Look(Copy):
    def first(self, words):
        return self.run_it("--find", words).splitlines()[0]

    def test_the_likest_first_in_every_state(self):
        self.assertEqual(self.first("save my view with its filter"), "D1 A saved view (this filter, this order) (Waiting; shares: save, view, filter)")
        self.assertRegex(self.first("a cell in the dark"), r"^D2 .*\(Done; shares: ")
        self.assertRegex(self.first("vote on a cell"), r"^D4 .*\(Left out by you; shares: ")
        self.assertRegex(self.first("copying takes long"), r"^F3 .*shares: copying\)")

    def test_every_text_of_a_point_is_read(self):
        for field in ("what", "today", "wanted", "good", "words"):
            with self.subTest(field):
                self.T["points"][-1][field] = ["1 December 2026: a giraffe"] if field == "words" else "a giraffe"
                self.keep()
                self.assertRegex(self.first("giraffes"), "^W1 ")
                self.T["points"][-1][field] = [] if field == "words" else "x"

    def test_nothing_like_it(self):
        self.assertRegex(self.first("the giraffe"), "^No point shares a word with this")


class Write(Copy):
    def test_a_new_point(self):
        self.assertIn("Point D5 is new: A  giraffe".replace("  ", " "), self.run_it("--new", "D", "A  giraffe", "--today", "None", "--good", "It stands.", "--says", "I want  a giraffe"))
        P, T, K = self.now()
        p = P["D5"]
        self.assertEqual((p["what"], p["today"], p["good"], p["wanted"], p["state"], T["last"]["D"]), ("A giraffe", "None", "It stands.", "It stands.", "open", 5))
        self.assertEqual(p["words"], [rule.today() + ": I want a giraffe"])
        self.assertEqual([x["id"] for x in T["points"]][3:6], ["D4", "D5", "B1"])      # with its own letter
        self.assertEqual([x for x in T["points"] if x["id"] != "D5"], self.T["points"])      # nothing else moved

    def test_a_wish_may_stand_without_good(self):
        self.assertIn("written before it is built", self.run_it("--new", "B", "A giraffe", "--today", "None", "--says", "A giraffe, please"))
        self.assertNotIn("good", self.now()[0]["B2"])

    def test_what_is_refused(self):
        full = ("--today", "x", "--good", "y")
        self.refused("this is D1 already", "--new", "B", "a saved VIEW, this filter; this order", *full)
        self.refused("this is D4 already", "--new", "D", "Voting on cells", *full)
        self.refused("no list has the letter Q", "--new", "Q", "A giraffe", *full)
        self.refused(r"needs how it is today \(--today\)", "--new", "D", "A giraffe", "--good", "y")
        self.refused(r"needs what good looks like \(--good\)", "--new", "D", "A giraffe", "--today", "x")
        for vague in ("As it should be by the report, find B8.", "By the report."):
            self.refused(r"needs what good looks like \(--good\)", "--new", "D", "A giraffe", "--today", "x", "--good", vague, "--says", "y")
            self.refused("said on the point itself", "--change", "D1", "--says", "x", "--good", vague)
        self.refused("needs its name", "--new", "D", " ", *full)

    def test_a_join_left_with_its_marks(self):
        self.put(rule.TRACK, "<<<<<<< HEAD\n" + rule.track_text(self.K))
        self.assertRegex(self.run_it("--write", ok=False), "^Not written: .*track.json cannot be read .* was a join left with its marks")

    def test_main_is_ahead(self):
        """Two sessions never give one number: main's list has gone further than this copy's."""
        git = lambda *a: subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false"] + list(a), cwd=str(self.at),
                                        check=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
        origin = self.at / "origin.git"
        git("init", "-q", "--bare", str(origin))
        git("init", "-q")
        git("remote", "add", "origin", str(origin))
        old = dict(self.T, last=dict(self.T["last"]))
        self.T["last"]["D"] = 9
        self.keep()
        git("add", "tests")
        git("commit", "-q", "-m", "x")
        git("push", "-q", "origin", "HEAD:main")
        self.T = old
        self.keep()
        self.refused("main's list ends at D9 already and this copy's at D4: take main in first", "--new", "D", "A giraffe", "--today", "x", "--good", "y")
        self.assertIn("Point B2 is new", self.run_it("--new", "B", "A giraffe", "--today", "x", "--good", "y"))

    def test_a_point_changed(self):
        said = self.run_it("--change", "D1", "--says", "Also the colours", "--good", "Filter and colours are there after a reload.")
        self.assertIn("This is D1, A saved view (this filter, this order). I changed it: his words, what good looks like.", said)
        p = self.now()[0]["D1"]
        self.assertEqual(p["words"], ["1 December 2026: Keep my view", rule.today() + ": Also the colours"])
        self.assertEqual((p["good"], p["today"], p["state"]), ("Filter and colours are there after a reload.", "Not there", "open"))

    def test_a_point_taken_off_and_asked_for_again(self):
        self.run_it("--change", "D4", "--says", "I do want it")
        p = self.now()[0]["D4"]
        self.assertEqual((p["state"], p.get("word"), p["words"]), ("open", None, ["23 December 2026: Too much", rule.today() + ": I do want it"]))

    def test_a_change_that_is_refused(self):
        self.refused("D2 is done: what he wants now is a new point", "--change", "D2", "--says", "x")
        self.refused("F1 is done", "--change", "F1", "--says", "x")
        self.refused("his words are missing", "--change", "D1", "--good", "x")
        self.refused("D77 is not on the list", "--change", "D77", "--says", "x")


class Page(Copy):
    def test_the_page_is_not_behind_the_list(self):
        T, K = rule.both()
        self.assertTrue((ROOT / PAGE).read_text(encoding="utf-8") == command.page(T, K), "%s is behind the list: python3 %s --write" % (PAGE, TOOL))

    def sections(self, text):
        out = {}
        for part in re.split(r"(?m)^## ", text)[1:]:
            name, rest = part.split("\n", 1)
            out[name] = re.findall(r"(?m)^- \*\*([A-Z]\d+) ·", rest)
        return out

    def test_every_point_once_where_the_tracker_has_it(self):
        T, K = rule.both()
        here = self.sections(command.page(T, K))
        self.assertEqual(list(here), ["Waiting", "Being built", "Done", "Approved", "Left out by you"])
        self.assertEqual(sorted(i for ids in here.values() for i in ids), sorted(p["id"] for p in T["points"]))
        track = load("track", ROOT / DIVE / "track.py")
        rows = track.load()[0]
        self.assertEqual({k for name, keys, says in command.PARTS for k in keys}, {k for k, w, c in track.SAYS})
        for name, keys, says in command.PARTS:
            self.assertEqual(sorted(here[name]), sorted(r["id"] for r in rows if r["st"] in keys), name)

    def test_the_plan_counts_as_the_page_does(self):
        """With points he approved and one he sent back, too: the tracker's page, the plan and his page made from one list."""
        for f in ("track.py", "track.html", "plan.py", "plan.html"):
            self.put(DIVE + "/" + f, (ROOT / DIVE / f).read_text(encoding="utf-8"))
        self.put(DIVE + "/plan.json", json.dumps({"asof": "x", "hold": [], "rounds": [{"name": "x", "why": "x", "steps": [{"k": "A", "name": "x", "see": "x", "points": "D1 W1 F3 F2"}]}]}))
        self.run_it("--approve", "all", "--but", "F2", "--says", "Good")
        T, K = self.now()[1:]
        self.put("a.xlsx", "x")
        track = load("track_there", self.at / DIVE / "track.py")
        rows, K = track.load()
        self.put("out/index.html", track.page(rows, K, str(self.at / "a.xlsx")))
        r = subprocess.run([sys.executable, str(self.at / DIVE / "plan.py"), str(self.at / "out")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
        self.assertEqual(r.returncode, 0, r.stdout.decode("utf-8", "replace"))
        page = command.page(T, K)
        self.assertEqual({k: sorted(v) for k, v in self.sections(page).items()},
                         {"Waiting": ["D1", "F2", "F3", "W1"], "Being built": [], "Done": ["D3"], "Approved": ["B1", "D2", "F1"], "Left out by you": ["D4"]})
        self.assertIn("4 points are done, 4 are left", (self.at / "docs/plan-next.md").read_text(encoding="utf-8"))
        self.assertIn("**4 of 8 points are done, 3 of them approved by you.**", page)

    def test_no_name_is_cut(self):
        """Every name of the real list stands on the page as it stands on the list."""
        T, K = rule.both()
        there = dict(re.findall(r"(?m)^- \*\*([A-Z]\d+) · (.*?)(?<!\\)\*\*", command.page(T, K)))
        for p in T["points"]:
            name = re.sub(r"\\([\\*_\[\]~|])", r"\1", there[p["id"]].replace("<span>$</span>", "$")).replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&")
            self.assertTrue(re.search(r"\w", name), p["id"])
            self.assertEqual(name, command.dot(rule.flat(p["what"]).replace("`", "")), p["id"])

    def test_the_links_lead_somewhere(self):
        text = command.page(*rule.both())
        heads = {command.anchor(h) for h in re.findall(r"(?m)^##+ (.+)$", text)}
        self.assertEqual(set(re.findall(r"\]\((#[^)]+)\)", text)) - heads, set())
        self.assertNotRegex(text, r"(?m)^\||`|\$(?!</span>)")
        self.assertLess(len(text.encode("utf-8")), 400000)      # GitHub shows a larger page as its bare text

    def test_a_line(self):
        self.T["points"][0].update(what="A *view* of [mine]", good="It stands (HF2, #1162) at $5 and <b>. The rest is in docs/briefs/LS1.md. It is kept.")
        self.K["where"]["link"] = {"D1": "On your link, #3"}
        self.keep()
        self.run_it("--write")
        text = (self.at / PAGE).read_text(encoding="utf-8")
        self.assertIn(r"- **D1 · A \*view\* of \[mine\].** It stands at <span>$</span>5 and &lt;b&gt;. It is kept. *Part of it can be used already.*" + "\n", text)
        self.assertIn("- **D2 · Dark cells.** A cell is dark. <br>**Try it:** Press a cell.\n", text)
        self.assertIn("- **D3 · Print a sheet.** It worked before this round. <br>**Try it:** Press Print.\n", text)
        self.assertIn("- **D4 · Voting on cells.** <br>**Your word:** Too much (the owner, 23 December 2026).\n", text)
        self.assertIn("<details>\n<summary>1 point, press to see</summary>", text)
        self.assertIn("## Approved\n\nNothing yet.\n", text)
        self.assertIn("**5 of 8 points are done.**", text)

    def test_a_word_beside_what_is_not_simply_being_built(self):
        for key, words in command.BESIDE.items():
            self.K["where"] = {"done": {}, key: {"F3": "x"}}
            text = command.page(self.T, self.K).split("## Being built")[1].split("## Done")[0]
            self.assertIn("**F3 · Copy is slow.** It is quick. *%s*\n" % words, text)
        self.K.update(where={"done": {}}, part={"D3": "F3"})
        self.assertIn("*Works in part: what is missing has numbers of its own.*", command.page(self.T, self.K).split("## Being built")[0])

    def test_a_long_text_is_cut_at_a_sentence_or_a_word(self):
        self.assertEqual(command.short("One. " + "Two words " * 40), "One.")
        long = command.short("word " * 200)
        self.assertRegex(long, r"^(word )+…$")
        self.assertLess(len(long), 280)

    def test_what_is_for_builders_goes_or_the_text_stands_whole(self):
        for text, said in (("It is kept (HF2, #1162). See docs/briefs/LS1.md. It is right.", "It is kept. It is right."),
                           ("Seen in tools/points.js alone", "Seen in tools/points.js alone"), ("The walk's check: CL6 (16635)", "The walk's check: CL6 (16635)"),
                           ("(HF2)", "(HF2)"), ("", "")):
            self.assertEqual(command.plain(text), said)


class Round(Copy):
    def test_one_list(self):
        said = self.run_it("--round")
        self.assertEqual(re.findall(r"(?m)^- (\w+) ", said), ["D2", "B1", "F1", "F2"])      # not D3, which worked before the round
        self.assertIn("4 points", said.splitlines()[0])
        self.assertIn("- D2 Dark cells. How to try it: Press a cell.", said)

    def test_all_approved(self):
        self.assertIn("D2 B1 F1 F2", self.run_it("--approve", "all", "--says", "All good"))
        P, T, K = self.now()
        for i in ("D2", "B1", "F1", "F2"):
            self.assertEqual((P[i]["state"], P[i]["word"]), ("agreed", '"All good" (the owner, %s)' % rule.today()))
            self.assertEqual(rule.where(T, K)[i][0], "agreed")
        self.assertEqual((P["D3"]["state"], P["F3"]["state"]), ("there", "work"))
        self.assertIn("Nothing is done that waits", self.run_it("--round"))
        self.assertIn("## Approved\n\n[Data sources: 1]", (self.at / PAGE).read_text(encoding="utf-8"))

    def test_some_approved_and_the_rest_is_asked_again(self):
        self.run_it("--approve", "D2", "F1-F2", "--says", "Good")
        self.assertEqual(re.findall(r"(?m)^- (\w+) ", self.run_it("--round")), ["B1"])

    def test_all_but_these(self):
        said = self.run_it("--approve", "all", "--but", "D2,F1", "--says", "Good, but two are too dark")
        self.assertIn("Approved by the owner: B1 F2\nOpen again, with his words: D2 F1\n", said)
        P, T, K = self.now()
        self.assertEqual([P[i]["state"] for i in ("B1", "F2", "D2", "F1", "D3")], ["agreed", "agreed", "open", "open", "there"])
        for i in ("D2", "F1"):
            self.assertEqual(P[i]["words"], [rule.today() + ": Good, but two are too dark"])
        self.run_it("--change", "D1", "--says", "x")
        self.refused("not asked of him: D1", "--approve", "all", "--but", "D1", "--says", "x")

    def test_what_all_but_refuses(self):
        self.refused("not asked of him: D1 D77", "--approve", "all", "--but", "D1", "D2", "D77", "--says", "x")
        self.refused("--but goes with --approve all", "--approve", "B1", "--but", "D2", "--says", "x")
        self.refused("his word", "--approve", "all", "--but", "D2")
        self.run_it("--approve", "all", "--but", "D2", "D2", "B1", "F1-F2", "--says", "None is")      # named twice, and none is good
        self.assertEqual({p["state"] for i, p in self.now()[0].items() if i in ("D2", "B1", "F1", "F2")}, {"open"})

    def test_the_suite_presses_none_that_is_open_again(self):
        self.T["latest"] = ["B1"]
        self.keep()
        self.run_it("--back", "B1", "--says", "x")
        self.assertEqual(self.now()[1]["latest"], ["D2"])

    def test_his_answer_never_turns_a_check_red(self):
        """The real list, with nothing approved yet, in a copy: one point approved, all but two, all; after each, what the coordinator's
        delivery runs on the list is green. (Two of `latest` go back: what the suite presses follows.)"""
        real = self.at / "real"
        def light(a, b):      # what the presses bring in has only to be there
            pathlib.Path(b).write_bytes(b"") if a.endswith((".pptx", ".xlsx", ".pdf", ".png", ".jpg")) else shutil.copyfile(a, b)
        for f in ("tools", "tests", ".claude/skills", ".claude/hooks", "docs/briefs/dive"):
            shutil.copytree(str(ROOT / f), str(real / f), copy_function=light, ignore=shutil.ignore_patterns("__pycache__"))
        shutil.copy(str(ROOT / PAGE), str(real / PAGE))
        T, K = rule.both(str(real))
        done = [i for ids in K["where"]["done"] for i in rule.span(ids)]
        for p in T["points"]:
            if p["state"] == "agreed":
                p["state"] = "work" if p["id"] in done else "done"
                p.pop("word")
        free = [p["id"] for p in rule.asked(T, K)]
        two = [i for i in free if i in T["latest"]][:2] or free[:2]
        start = rule.list_text(T)
        for args in ([free[0]], ["all", "--but", ",".join(two)], ["all"]):
            with self.subTest(args):
                rule.write(str(real / rule.LIST), start)
                rule.write(str(real / rule.TRACK), rule.track_text(K))
                env = dict(os.environ, PYTHONIOENCODING="utf-8", PYTHONDONTWRITEBYTECODE="1")
                for run in ([str(real / TOOL), "--approve"] + args + ["--says", "Good, see #1253 and docs/points.md"],
                            ["-m", "unittest", "tests.test_points_list.Page", "tests.test_points.Points.test_the_list_is_whole",
                             "tests.test_points.Points.test_the_files_keep_their_form", "tests.test_points.Points.test_the_score_page_shows_every_point"]):
                    r = subprocess.run([sys.executable] + run, cwd=str(real), env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
                    self.assertEqual(r.returncode, 0, r.stdout.decode("utf-8", "replace")[-3000:])

    def test_approved_is_his_word_alone(self):
        self.refused("his word alone", "--approve", "all")
        self.refused("not asked of him: D1", "--approve", "D1", "D2", "--says", "x")
        self.refused("not asked of him: D3", "--approve", "D3", "--says", "x")

    def test_sent_back(self):
        self.run_it("--approve", "B1", "--says", "Good")
        for i in ("D2", "F2", "B1", "D3"):
            with self.subTest(i):
                self.assertIn(i + " is open again", self.run_it("--back", i, "--says", "It is too dark"))
                P, T, K = self.now()
                self.assertEqual((P[i]["state"], rule.where(T, K)[i][0], P[i]["words"][-1]), ("open", "next", rule.today() + ": It is too dark"))
                self.assertNotIn("word", P[i])
                self.assertNotIn(i, K["try"])
                self.assertRegex((self.at / PAGE).read_text(encoding="utf-8").split("## Being built")[0], r"\*\*%s · .*\*You sent it back\.\*\n" % i)
        self.assertEqual(P["B1"]["words"][0], rule.today() + ': "Good"')
        self.assertEqual(K["where"]["done"], {"F1": "On your link, #1"})
        self.refused("D1 is not done", "--back", "D1", "--says", "x")
        self.refused("his words are missing", "--back", "F1")


class Scripts(Copy):
    """The coordinator's own scripts, on the same small list."""

    def setUp(self):
        super().setUp()
        for f in ("faults.py", "move.py", "landed.py", "ends.py"):
            self.put(DIVE + "/scripts/" + f, (ROOT / DIVE / "scripts" / f).read_text(encoding="utf-8"))
        for f in ("tests/__init__.py", "tests/test_points.py", "tests/test_budgets.py"):
            if (ROOT / f).exists():
                self.put(f, (ROOT / f).read_text(encoding="utf-8"))

    def script(self, name, *args, ok=True, **env):
        r = subprocess.run([sys.executable, "-W", "ignore", str(self.at / DIVE / "scripts" / name)] + list(args), stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                           cwd=str(self.at.parent), env=dict(os.environ, PYTHONIOENCODING="utf-8", PYTHONDONTWRITEBYTECODE="1", GIT_CEILING_DIRECTORIES=str(self.at.parent), **env))
        said = r.stdout.decode("utf-8", "replace")
        self.assertEqual(r.returncode == 0, ok, said)
        return said

    def test_faults(self):
        q = {"where": "next", "held": "Found by a reviewer", "by": "slides", "list": [["Weekly", "A giraffe", "It falls", "It stands"], ["Rare", "An ape", "It sits", "It climbs"]]}
        self.put("q.json", json.dumps(q))
        self.assertIn("F4-F5", self.script("faults.py", str(self.at / "q.json")))
        P, T, K = self.now()
        self.assertEqual(P["F4"], dict(id="F4", what="A giraffe", often="Weekly", today="It falls", wanted="It stands", step=0, by="slides", state="work", held="Found by a reviewer", good="It stands"))
        self.assertEqual((T["last"]["F"], rule.where(T, K)["F5"]), (5, ("next", "Found by a reviewer")))
        self.assertEqual(list(K["where"]["next"])[0], "F4-F5")
        self.assertIn("Nothing is written: this is F4 already", self.script("faults.py", str(self.at / "q.json"), ok=False))
        self.assertEqual(self.now()[1], T)

    def test_move(self):
        self.script("move.py", "F3|build|With a builder")
        P, T, K = self.now()
        self.assertEqual(rule.where(T, K)["F3"], ("build", "With a builder"))
        self.assertIn("Nothing is written: D1 is done by its state", self.script("move.py", "D1|done|x", ok=False))
        self.assertEqual(self.now()[2], K)

    def test_landed(self):
        """A merge: a fault, a point with its press and one of how the work is done; one whose list holds no press stays."""
        self.T["points"][-1]["check"] = ["tests.test_budgets"]
        self.keep()
        self.put("docs/handoff-data.md", "x\n")
        self.put("bin/gh", "#!%s\nimport sys\nprint({'.body': '- F3: Copy it.\\n- W1: Nothing to press.\\n- D1: Look.', '.merge_commit_sha': 'abcdef0123'}[sys.argv[-1]])\n" % sys.executable)
        (self.at / "bin/gh").chmod(0o755)
        said = self.script("landed.py", "12", "F3 W1 D1", "Quick", "Copy it", "v1", PATH=str(self.at / "bin") + os.pathsep + os.environ["PATH"])
        self.assertIn("W1 done", said)
        self.assertIn("D1 STAYS open", said)
        P, T, K = self.now()
        at = rule.where(T, K)
        self.assertEqual([at[i][0] for i in ("F3", "W1", "D1")], ["done", "done", "open"])
        self.assertEqual((K["try"]["W1"], K["merged"][0][1:]), ("Nothing to press.", ["#12", "Quick", "Copy it"]))

    def test_the_tracker_makes_the_page(self):
        self.assertIn("python3 tools/points-list.py --write", (ROOT / DIVE / "scripts/tracker.sh").read_text(encoding="utf-8"))


class Skills(unittest.TestCase):
    """The two skills tell a session the commands as they are."""

    def test_the_commands_stand_in_the_skills(self):
        for skill, words in (("capture-observation", ("--find", "--new", "--change", "--back", "with its number")), ("merge-and-report", ("--round", "--approve", "--back"))):
            text = (ROOT / ".claude/skills" / skill / "SKILL.md").read_text(encoding="utf-8")
            for w in words:
                self.assertIn(w, text, skill)
            for flag in re.findall(r"points-list\.py (--\w+)", text):
                self.assertIn(flag, command.__doc__)


if __name__ == "__main__":
    unittest.main()
