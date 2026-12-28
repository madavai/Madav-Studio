"""The handover lock (step HL1, decisions 10050 to 10054): .claude/hooks/handover_lock.py, run as the app runs it, with a call on its
input, in a copy of a small repository whose `origin` is a folder.

- a new coordinator's start is refused while the handover is not on main, with every reason and the skill's own eight steps;
- with the steps done it passes without a word; each missing thing alone refuses it, by its own reason and no other;
- a start states its role, as a tag or as the first word of its title, or it is refused in one sentence, and so is a worker's that names no
  branch; a worker's, a reviewer's and a checker's start as this project writes them is never touched: no git, not a word;
- a worker's start names a point of main's list that is not finished and says what good looks like, or it is refused in one sentence
  (step LS1, decision 10062);
- whatever goes wrong inside lets the start through, with one line that says the lock could not look.
"""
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
LOCK, BESIDE = ".claude/hooks/handover_lock.py", ".claude/hooks/one_step.py"
RULE = "tools/pointsrule.py"
SKILL = ".claude/skills/handoff/SKILL.md"
TOOL = "mcp__claude-code-remote__create_session"
NOW, BEFORE, OTHER = "session_01NowHandsOver", "session_01TheOneBefore", "session_01SomebodyElse"
FILE, OLD = "docs/history/handover-coordinator-9-2026-12-26.md", "docs/history/handover-coordinator-8-2026-12-25.md"

PAGE = """# The handover

## 0. The state

**Coordinator: the ninth** since 02:05 UTC, `%(now)s`, branch `claude/coordinator-9`. The eighth was `%(before)s`.

## The short list of the handover

Handed over by `%(now)s`. What this page held before: `%(file)s`.

### The sessions that run

| Step | Builder |
|---|---|
| HF2 | `session_01Builder` |

### Decided for the owner since the last handover

- A copy keeps its name.

### Faults found since the last handover

None.

## 1. What holds everything
""" % {"now": NOW, "before": BEFORE, "file": FILE}
HISTORY = "# What the page held until the ninth's handover\n\nHanded over by `%s`.\n\nThe old words.\n" % NOW
# the case of 25 December 2026: the file of the handover before, which the new coordinator wrote after it had taken over
TIDIED = "# Section 0 as the eighth left it\n\nHanded over by `%s`.\n\nThe ninth has taken over: `%s`.\n" % (BEFORE, NOW)

COORDINATOR = {"title": "Coordinator 10: Madav Studio", "tags": ["coordinator", "madav-studio"],
               "prompt": "Take over as coordinator of Madav Studio. Read the status file, check what is true now, and report to session "
                         "%s where things stand." % NOW}
# the form of real starts of 25 December 2026
WORKER = {"title": "HL1: the handover lock (builder)", "tags": ["madav-studio", "worker"], "outcome_branch": "claude/hl1",
          "prompt": "You are the BUILDER (worker) of step HL1 of Madav Studio, the handover lock, point D3, branch claude/hl1 from main. Your "
                    "coordinator is session_01R7: report to it alone with send_message, never to the owner.\n\nRead AGENTS.md "
                    "(\"Everyone\", \"Coordinator\", \"Worker\"). It blocks a session told \"Take over as coordinator of Madav Studio\"."}
REVIEWER = {"title": "Review HF5: the join with main", "tags": ["madav-studio", "reviewer", "urgent"],
            "prompt": "You are the REVIEWER of step HF5 of Madav Studio (a large workbook read whole), which you did not build. Your "
                      "coordinator is session_01R7: report to it alone.\n\nYour brief is docs/briefs/REVIEW.md with "
                      "docs/briefs/TAKEOVER.md (\"If you are the REVIEWER\")."}
CHECKER = {"title": "The whole unit suite on main, after three merges (3)", "tags": ["checker", "madav-studio"],
           "prompt": "Run the whole unit suite once on main and compare its red with the last run's. Your coordinator is session_01R7: "
                     "report to it alone, in at most ten lines. Change nothing."}


def git(where, *args):
    env = dict(os.environ, GIT_AUTHOR_NAME="t", GIT_AUTHOR_EMAIL="t@example.com", GIT_COMMITTER_NAME="t",
               GIT_COMMITTER_EMAIL="t@example.com", GIT_CONFIG_GLOBAL=os.devnull, GIT_CONFIG_NOSYSTEM="1")
    return subprocess.run(["git", "-c", "core.autocrlf=false", "-c", "commit.gpgsign=false"] + list(args), cwd=str(where), env=env,
                          check=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT).stdout.decode("utf-8")


class Copy(unittest.TestCase):
    def setUp(self):
        self.tmp = pathlib.Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, str(self.tmp), True)
        self.here = self.tmp / "copy"
        self.here.mkdir()
        git(self.tmp, "init", "-q", "--bare", "origin.git")
        git(self.here, "init", "-q")
        git(self.here, "checkout", "-q", "-b", "main")
        git(self.here, "remote", "add", "origin", str(self.tmp / "origin.git"))
        for f in (LOCK, BESIDE, RULE, SKILL):
            self.write(f, (ROOT / f).read_text(encoding="utf-8"))
        for f in ("docs/plan-next.md", "tests/points.json", "docs/briefs/dive/plan.json", "docs/briefs/dive/track.json"):
            self.write(f, "{}\n")
        self.points()
        self.write(OLD, TIDIED)
        self.write(FILE, HISTORY)
        self.write("docs/handoff.md", PAGE)
        self.land()

    def write(self, name, text):
        f = self.here / name
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_bytes(text.encode("utf-8"))

    def points(self, **where):
        """The list and the tracker: D1 done, D2 a wish, D3 can be built, D4 taken off, D5 worked before, F1 a fault, done by the tracker."""
        rows = [("D1", "done", "It works."), ("D2", "open", ""), ("D3", "open", "It stands."), ("D4", "out", "It stands."), ("D5", "there", ""),
                ("D6", "open", "As it should be by the report, find B8."), ("D7", "open", "As it should be. The title is whole."),
                ("F1", "work", "It is right."), ("F2", "work", "It is right.")]
        self.write("tests/points.json", json.dumps({"last": {"D": 7, "F": 2, "W": 0}, "points": [dict(id=i, what="x", state=s, good=g) for i, s, g in rows]}))
        self.write("docs/briefs/dive/track.json", json.dumps({"where": dict({"done": {"F1": "#1"}}, **where), "part": {}, "try": {}}))

    def land(self):
        git(self.here, "add", "-A")
        git(self.here, "commit", "-q", "-m", "x")
        git(self.here, "push", "-q", "origin", "HEAD:main")

    def run_lock(self, call, me=NOW, raw=None, tool=TOOL, path=None):
        env = dict(os.environ, CLAUDE_PROJECT_DIR=str(self.here))
        env.pop("CLAUDE_CODE_REMOTE_SESSION_ID", None)
        if me:
            env["CLAUDE_CODE_REMOTE_SESSION_ID"] = me.replace("session_", "cse_")
        if path is not None:
            env["PATH"] = path
        r = subprocess.run([sys.executable, str(self.here / LOCK)], env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                           input=(json.dumps({"tool_name": tool, "tool_input": call}) if raw is None else raw).encode("utf-8"))
        self.assertEqual((r.returncode, r.stderr), (0, b""))
        if not r.stdout:
            return None
        out = json.loads(r.stdout.decode("utf-8"))["hookSpecificOutput"]
        self.assertEqual(out["hookEventName"], "PreToolUse")
        return out

    def one_sentence(self, out, *words):
        """Refused in one sentence that says what to do."""
        self.assertEqual((out or {}).get("permissionDecision"), "deny", out)
        said = out["permissionDecisionReason"]
        self.assertNotIn("\n", said)
        self.assertEqual(len(re.findall(r"\.(?:\s|$)", said)), 1, said)
        for w in words:
            self.assertIn(w, said)

    def through(self, out):
        self.assertNotIn("permissionDecision", out)
        self.assertIn("could not look", out["additionalContext"])
        self.assertNotIn("\n", out["additionalContext"])


class Lock(Copy):
    def reasons(self, **more):
        out = self.run_lock(COORDINATOR, **more)
        self.assertIsNotNone(out, "the start was let through")
        self.assertEqual(out.get("permissionDecision"), "deny", out)
        return re.findall(r"(?m)^- (.*)$", out["permissionDecisionReason"].split("The eight steps")[0])

    def only(self, words, **more):
        got = self.reasons(**more)
        self.assertEqual(len(got), 1, got)
        self.assertIn(words, got[0])

    def page(self, old, new):
        self.assertIn(old, PAGE)
        self.write("docs/handoff.md", PAGE.replace(old, new))
        self.land()

    # ---- the steps are done
    def test_done_passes(self):
        self.assertIsNone(self.run_lock(COORDINATOR))
        self.assertIsNone(self.run_lock(COORDINATOR, me=None))     # a session that does not know its own id

    def test_the_skill_shows_a_list_that_passes(self):
        """What the skill tells a coordinator to write is what the lock reads."""
        shown = re.search(r"(?ms)^\s*```\n(.*?)^\s*```", (ROOT / SKILL).read_text(encoding="utf-8")).group(1)
        shown = re.sub(r"(?m)^   ", "", shown)
        filled = shown.replace("`session_...`", "`%s`" % NOW).replace("docs/history/handover-<build>-<date>.md", FILE)
        self.assertNotEqual(shown, filled)
        self.write("docs/handoff.md", "**Coordinator: the ninth**, `%s`\n\n%s" % (NOW, filled))
        self.land()
        self.assertEqual([r.split(" on docs")[0] for r in self.reasons()], ["Nothing stands under \"%s\"" % h for h in (
            "The sessions that run", "Decided for the owner since the last handover", "Faults found since the last handover")])
        self.write("docs/handoff.md", re.sub(r"(?m)^\(each .*\)$", "None.", (self.here / "docs/handoff.md").read_text(encoding="utf-8")))
        self.land()
        self.assertIsNone(self.run_lock(COORDINATOR))

    # ---- nothing is done
    def test_refused_with_the_eight_steps(self):
        self.write("docs/handoff.md", "# The page\n\n**Coordinator: the ninth**, `%s`\n" % NOW)
        self.land()
        self.only("no section")
        said = self.run_lock(COORDINATOR)["permissionDecisionReason"]
        skill = (ROOT / SKILL).read_text(encoding="utf-8")
        for n in range(1, 9):
            step = re.search(r"(?m)^%d\. .*$" % n, skill).group(0)
            self.assertIn(step, said)
        self.assertNotIn("## When you cannot start it yourself", said)

    def test_the_steps_are_read_from_the_skill(self):
        self.write(SKILL, "# Hand over\n\n1. A step of another day.\n\n## More\n\nNo step.\n")
        self.page("None.", "")
        said = self.run_lock(COORDINATOR)["permissionDecisionReason"]
        self.assertIn("1. A step of another day.", said)
        self.assertNotIn("No step.", said)

    # ---- each missing thing alone
    def test_page_names_no_file(self):
        self.page("`%s`" % FILE, "the history")
        self.only("names no history file")

    def test_file_not_on_main(self):
        git(self.here, "rm", "-q", FILE)
        self.land()
        self.only("is not on main: " + FILE)

    def test_file_of_the_handover_before(self):
        self.page(FILE, OLD)
        self.only("not of this handover: " + OLD)

    def test_list_of_the_handover_before(self):
        self.page("Handed over by `%s`" % NOW, "Handed over by `%s`" % BEFORE)
        self.only("does not say \"Handed over by `%s`\"" % NOW)

    def test_each_heading(self):
        for h, words in (("The sessions that run", "| HF2 | `session_01Builder` |\n"),
                         ("Decided for the owner since the last handover", "- A copy keeps its name.\n"),
                         ("Faults found since the last handover", "None.\n")):
            with self.subTest(h):
                self.page("### %s\n" % h, "")
                self.only("no heading \"### %s\"" % h)
            with self.subTest(h + ", empty"):
                rows = "| Step | Builder |\n|---|---|\n" + words if "HF2" in words else words
                self.page(rows, "")
                self.only("Nothing stands under \"%s\"" % h)

    def test_a_page_too_long(self):
        # 25 December 2026: every new coordinator read 184 lines and 40 KB, and the tenth was full after 38 minutes
        for more, says in (("a line\n" * 150, " lines (at most 150)"), ("y" * 201 + "\n", "1 of its lines over 200 characters (the longest: line ")):
            with self.subTest(says):
                self.page("## 1. What holds everything\n", "## 1. What holds everything\n" + more)
                self.only(says)

    def test_a_page_within_its_length(self):
        self.page("## 1. What holds everything\n", "## 1. What holds everything\n" + "a line\n" * 90 + "x" * 200 + "\n")
        self.assertIsNone(self.run_lock(COORDINATOR))

    def test_nobody_coordinates(self):
        self.page("**Coordinator: the ninth**", "The ninth")
        self.only("does not say who coordinates")

    def test_page_names_another_coordinator(self):
        self.only("names %s as the coordinator, and this session is %s" % (NOW, OTHER), me=OTHER)

    def test_not_committed(self):
        self.write("tests/points.json", "{\"last\": 1}\n")
        self.only("Not committed in this session: tests/points.json")

    def test_a_new_file_not_committed(self):
        self.write("docs/history/handover-more.md", "x\n")
        self.only("Not committed in this session: docs/history/handover-more.md")

    def test_not_on_main(self):
        self.write("docs/briefs/dive/track.json", "{\"a\": 1}\n")
        git(self.here, "commit", "-q", "-a", "-m", "here alone")
        self.only("Committed in this session and not on main: docs/briefs/dive/track.json")

    def test_not_landed_only_pushed_to_its_branch(self):
        """The page is right in this session and on its branch, and main has the old one: main is what counts."""
        self.page("None.", "")
        self.write("docs/handoff.md", PAGE.replace("None.", "- F487: a new one."))
        git(self.here, "commit", "-q", "-a", "-m", "put right")
        git(self.here, "push", "-q", "origin", "HEAD:claude/coordinator-9")
        got = self.reasons()
        self.assertEqual(len(got), 2, got)
        self.assertIn("Nothing stands under", got[0])
        self.assertIn("not on main: docs/handoff.md", got[1])

    def test_behind_main_is_nothing_missing(self):
        """Main moved on after this session's own merge; another file of the session is its own business."""
        start = git(self.here, "rev-parse", "HEAD").strip()
        self.write("tests/points.json", "{\"last\": 2}\n")
        self.land()
        git(self.here, "checkout", "-q", start)
        self.write("scratch.txt", "x\n")
        self.assertIsNone(self.run_lock(COORDINATOR))

    def test_main_is_fetched(self):
        """What another copy merged a moment ago is seen, though this one never fetched it."""
        self.page("None.", "")
        there = self.tmp / "there"
        git(self.tmp, "clone", "-q", "-b", "main", str(self.tmp / "origin.git"), "there")
        (there / "docs/handoff.md").write_bytes(PAGE.encode("utf-8"))
        git(there, "commit", "-q", "-a", "-m", "put right")
        git(there, "push", "-q", "origin", "HEAD:main")
        self.assertIsNone(self.run_lock(COORDINATOR))

    # ---- a kept file taken away here
    def test_deleted_here(self):
        git(self.here, "rm", "-q", "docs/plan-next.md")
        git(self.here, "commit", "-q", "-m", "gone here alone")
        self.only("not on main: docs/plan-next.md (deleted here)")
        git(self.here, "push", "-q", "origin", "HEAD:main")
        self.assertIsNone(self.run_lock(COORDINATOR))

    # ---- every start states its role, and none is guessed
    def test_who_is_held(self):
        self.page("None.", "")
        for call in (COORDINATOR, {"tags": ["coordinator"]}, {"tags": "coordinator"}, {"tags": [" Coordinator "], "title": "Madav Studio"},
                     {"title": "Coordinator 10"}, {"title": "coordinator: Madav Studio", "tags": ["madav-studio"]},
                     {"tags": ["worker", "coordinator"], "outcome_branch": "claude/step-x"}):
            with self.subTest(call):
                self.assertIn("The handover lock", (self.run_lock(call) or {}).get("permissionDecisionReason", ""))

    def test_no_role_is_refused(self):
        """Also where the message or the title leaves no doubt: nothing is read out of the words."""
        roles = ("coordinator", "worker", "reviewer", "checker", "capture", "walkthrough", "a hunt is a checker")
        for call in ({}, {"tags": []}, {"tags": ["madav-studio", "urgent"]}, {"tags": ["hunt"], "title": "Hunt C"},
                     dict(WORKER, tags=["madav-studio"]), dict(REVIEWER, tags=None), dict(CHECKER, tags=["madav-studio"]),
                     {"title": "Madav Studio", "prompt": COORDINATOR["prompt"]}, {"title": "The tenth coordinator"},
                     {"title": "Coordinator's scripts"}):
            with self.subTest(call):
                self.one_sentence(self.run_lock(call, path=""), "states no role", *roles)

    def test_a_worker_names_its_branch(self):
        for more in ({"outcome_branch": None}, {"outcome_branch": "claude/coordinator-9"}, {"outcome_branch": "claude/s17-capture-3"},
                     {"outcome_branch": "claude/dreamy-hamilton-pri2j8"},
                     {"outcome_branch": "claude/coordinator-9", "prompt": "Build HF9 as claude/da-hf2 did."}):
            with self.subTest(more):
                self.one_sentence(self.run_lock(dict({"tags": ["worker"], "prompt": "Build HF9 on main."}, **more), path=""), "names no worker's branch",
                                  "claude/step-<name>")
        for call in ({"outcome_branch": "claude/step-hl2"}, {"prompt": "Your branch: `claude/da-hf9`, from main."}, {"prompt": "branch claude/wk-a."},
                     {"outcome_branch": "claude/s17-hf6"}, {"outcome_branch": "claude/hl2"}):
            with self.subTest(call):
                self.assertIsNone(self.run_lock(dict(call, tags=["worker"], title="D3: it stands")))

    def test_others_are_never_touched(self):
        """Nothing of the handover is there, and git cannot even be found: not a word."""
        shutil.rmtree(str(self.here / "docs"))
        self.write(".git/HEAD", "broken")
        for call in (REVIEWER, CHECKER, {"tags": ["capture"]}, {"tags": ["walkthrough"]}, {"title": "Reviewer of HF5"},
                     {"title": "Checker: the suite on main"}, {"tags": ["Reviewer"], "prompt": COORDINATOR["prompt"]}):
            with self.subTest(call):
                self.assertIsNone(self.run_lock(call, path=""))
        self.assertIsNone(self.run_lock(COORDINATOR, tool="mcp__claude-code-remote__list_sessions", path=""))

    # ---- a fault of its own
    def test_broken_input(self):
        for raw in ("", "no json", "[]", "null", "{}", json.dumps({"tool_name": TOOL}), json.dumps({"tool_name": TOOL, "tool_input": "x"}),
                    json.dumps({"tool_name": TOOL, "tool_input": {"tags": 5}})):
            with self.subTest(raw):
                self.through(self.run_lock(None, raw=raw))

    def test_no_network(self):
        git(self.here, "remote", "set-url", "origin", str(self.tmp / "nowhere.git"))
        self.through(self.run_lock(COORDINATOR))

    def test_a_fetch_that_hangs(self):
        """An address that takes the call and never answers: the wait ends by itself, well before the app's own limit."""
        import importlib.util
        import socket
        import time
        from unittest import mock
        spec = importlib.util.spec_from_file_location("handover_lock", str(self.here / LOCK))
        lock = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(lock)
        self.assertLessEqual(lock.FETCH, 15)
        with socket.socket() as deaf, mock.patch.object(lock, "FETCH", 1), mock.patch.dict(os.environ, CLAUDE_PROJECT_DIR=str(self.here)):
            deaf.bind(("127.0.0.1", 0))
            deaf.listen(1)
            git(self.here, "remote", "set-url", "origin", "git://127.0.0.1:%d/x" % deaf.getsockname()[1])
            start = time.monotonic()
            self.through(lock.answer(json.dumps({"tool_name": TOOL, "tool_input": COORDINATOR})))
            self.assertLess(time.monotonic() - start, 8)

    def test_the_script_beside_it_is_gone(self):
        (self.here / BESIDE).unlink()
        self.through(self.run_lock(COORDINATOR))
        self.through(self.run_lock(WORKER))

    def test_no_repository(self):
        self.write(".git/HEAD", "broken")
        self.through(self.run_lock(COORDINATOR))

    def test_no_git(self):
        self.through(self.run_lock(COORDINATOR, path=""))

    def test_no_skill(self):
        self.page("None.", "")
        (self.here / SKILL).unlink()
        self.through(self.run_lock(COORDINATOR))

    # ---- by hand
    def look(self, way="--look", **more):
        env = dict(os.environ, CLAUDE_CODE_REMOTE_SESSION_ID=NOW.replace("session_", "cse_"), **more)
        r = subprocess.run([sys.executable, str(self.here / LOCK), way], env=env, stdin=subprocess.DEVNULL,
                           stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        self.assertEqual(r.stderr, b"")
        return r.returncode, r.stdout.decode("utf-8")

    def test_by_hand(self):
        self.assertEqual(self.look(), (0, "The handover is on main: the new coordinator can be started." + os.linesep))
        self.page("None.", "")
        code, said = self.look()
        self.assertEqual(code, 1)
        self.assertIn("Nothing stands under", said)
        git(self.here, "remote", "set-url", "origin", str(self.tmp / "nowhere.git"))
        code, said = self.look()
        self.assertEqual(code, 1)
        self.assertIn("could not look", said)
        self.assertIn("python3 %s --look" % LOCK, (ROOT / SKILL).read_text(encoding="utf-8"))

    def test_on_arrival(self):
        """What the page leaves out: open pull requests named neither by number nor by branch, and what was merged after it changed."""
        fake = self.tmp / "bin"
        fake.mkdir()
        rows = [("12", "claude/da-hf4", "By its number"), ("13", "claude/da-hf5", "By its branch"), ("1", "claude/da-hf", "Neither"),
                ("77", "claude/step-x", "Nor this")]
        gh = fake / "gh"
        gh.write_text("#!%s\nimport sys\nassert 'state=open' in sys.argv[2]\nif 'page=1' in sys.argv[2].split('&'): print(%r)\n"
                      % (sys.executable, "\n".join("\t".join(r) for r in rows)), encoding="utf-8")
        gh.chmod(0o755)
        path = str(fake) + os.pathsep + os.environ["PATH"]
        self.page("- A copy keeps its name.", "- HF4 (#12) and HF5 (`claude/da-hf5`).")
        code, said = self.look("--arrive", PATH=path)
        self.assertEqual((code, said.splitlines()), (1, ["Open and not on docs/handoff.md: #1 Neither (claude/da-hf).",
                                                         "Open and not on docs/handoff.md: #77 Nor this (claude/step-x)."]))
        self.write("later.txt", "x\n")
        self.land()
        self.assertRegex(self.look("--arrive", PATH=path)[1].splitlines()[2], r"^Merged after docs/handoff.md last changed: \w+ x\.$")
        self.page("- A copy keeps its name.", "- #1, #12, #13 and #77.")
        code, said = self.look("--arrive", PATH=path)
        self.assertEqual(code, 0, said)
        gh.write_text("#!%s\nimport sys\nif sys.argv[2].endswith('&page=1'):\n    for n in range(100): print('12\\tx\\ty')\n"
                      "elif sys.argv[2].endswith('&page=2'): print('501\\tclaude/da-z\\tOn the second page')\n" % sys.executable, encoding="utf-8")
        self.assertEqual(self.look("--arrive", PATH=path)[1].splitlines(),
                         ["Open and not on docs/handoff.md: #501 On the second page (claude/da-z)."])
        gh.write_text("#!%s\nimport sys\nsys.exit('no answer')\n" % sys.executable, encoding="utf-8")
        code, said = self.look("--arrive", PATH=path)
        self.assertEqual(code, 1)
        self.assertIn("could not be read (no answer)", said)
        self.assertIn("python3 %s --arrive" % LOCK, (ROOT / SKILL).read_text(encoding="utf-8"))

    # ---- it is there
    def test_the_app_runs_it(self):
        hooks = json.loads((ROOT / ".claude" / "settings.json").read_text(encoding="utf-8"))["hooks"]["PreToolUse"]
        ((one,),) = [h["hooks"] for h in hooks if h["matcher"] == TOOL]
        self.assertIn("\"$CLAUDE_PROJECT_DIR/%s\"" % LOCK, one["command"])
        # Python ends with 2 when the script is not there, and 2 refuses every start: the command never ends so
        self.assertTrue(one["command"].endswith("|| true"), one["command"])
        self.assertGreater(one["timeout"], 30)


class Point(Copy):
    """No worker starts without a point of main's list that says what good looks like (step LS1)."""

    def start(self, prompt="", title="The step", **more):
        return self.run_lock(dict({"tags": ["worker"], "title": title, "outcome_branch": "claude/step-x", "prompt": prompt}, **more))

    def test_a_point_that_can_be_built(self):
        for call in ({"prompt": "Build D3."}, {"title": "D3: it stands"}, {"prompt": "the points D1 to D3"}, {"prompt": "F2, then nothing"}, {"prompt": "Build D7."}, {"prompt": "D1, D2 and D3."}):
            with self.subTest(call):
                self.assertIsNone(self.start(**call))
        self.assertIsNone(self.run_lock(WORKER))

    def test_each_reason(self):
        for prompt, words in (("Build the page.", ["(none is named)"]), ("", ["(none is named)"]), (None, ["(none is named)"]),
                              ("Build D1.", ["D1 is finished"]), ("Build D5.", ["D5 is finished"]), ("Mend F1.", ["F1 is finished"]),
                              ("Build D2.", ["D2 does not say what good looks like"]), ("Build D4.", ["D4 is taken off the list by the owner"]),
                              ("Build D77.", ["D77 is not on main's list"]), ("Build D6.", ["D6 does not say what good looks like"]),
                              ("Build D1, D2 and D77.", ["D1 is finished; D2 does not say what good looks like (`good`); D77 is not on main's list"]),
                              ("Step HD3, as AD3 and D3x, d3, branch claude/da-d3.", ["(none is named)"])):
            with self.subTest(prompt):
                self.one_sentence(self.start(prompt), "names no point it can build", "tests/points.json", "start it again", *words)
        self.one_sentence(self.start(" ".join("D%d" % n for n in range(80, 90))), "D85 is not", "; and 4 more")

    def test_main_is_what_counts(self):
        """The list as this copy holds it, committed or not, is not asked: main's is, as it stands now."""
        old = (self.here / "tests/points.json").read_text(encoding="utf-8")
        self.write("tests/points.json", old.replace('"D2", "what": "x", "state": "open", "good": ""', '"D2", "what": "x", "state": "open", "good": "It is so."'))
        self.assertNotEqual(old, (self.here / "tests/points.json").read_text(encoding="utf-8"))
        self.one_sentence(self.start("Build D2."), "D2 does not say what good looks like")
        there = self.tmp / "there"
        git(self.tmp, "clone", "-q", "-b", "main", str(self.tmp / "origin.git"), "there")
        shutil.copy(str(self.here / "tests/points.json"), str(there / "tests/points.json"))
        git(there, "commit", "-q", "-a", "-m", "written")
        git(there, "push", "-q", "origin", "HEAD:main")
        git(self.here, "checkout", "-q", "--", "tests/points.json")
        self.assertIsNone(self.start("Build D2."))

    def test_nobody_else_needs_one(self):
        for role in ("reviewer", "checker", "capture", "walkthrough", "coordinator"):
            with self.subTest(role):
                self.assertIsNone(self.run_lock({"tags": [role], "prompt": "Look at the page."}))

    def test_a_fault_lets_the_start_through(self):
        def broken(name, text=None):
            if text is None:
                git(self.here, "rm", "-q", name)
            else:
                self.write(name, text)
            self.land()

        self.points(next={"D77": "x"})
        self.land()
        self.through(self.start("Build D2."))      # the list and the tracker do not agree
        self.one_sentence(self.start("Build it."), "(none is named)")      # that needs no tracker
        for name, text in (("tests/points.json", "no json"), ("docs/briefs/dive/track.json", "{}"), ("docs/briefs/dive/track.json", None), ("tests/points.json", None)):
            with self.subTest((name, text)):
                broken(name, text)
                out = self.start("Build D2.")
                self.through(out)
                self.assertIn("its point stands on main's tests/points.json", out["additionalContext"])
                self.points()
                self.land()
        (self.here / RULE).unlink()
        self.through(self.start("Build it."))
        self.write(RULE, (ROOT / RULE).read_text(encoding="utf-8"))
        self.through(self.run_lock(WORKER, path=""))      # no git
        git(self.here, "remote", "set-url", "origin", str(self.tmp / "nowhere.git"))
        self.through(self.start("Build it."))


if __name__ == "__main__":
    unittest.main()
