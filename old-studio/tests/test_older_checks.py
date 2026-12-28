"""The lock on older checks (observation 552, the first rule): .claude/hooks/older_checks.py, run as the app runs it before every shell
command, in a small repository whose `origin` is a folder, with a stand-in for `gh`.

- a merge is refused while the pull request changed, removed or switched off an older check nobody has decided: a line of a script, an
  expected value, the press of a point, a ceiling of the budgets, one more thing a list of exceptions lets stand;
- work on the app, a new check, lines added to an older one, a note, a line moved and a shorter list of exceptions are free;
- the decision is a comment that names the check and says why; a group reads the comments of the steps it holds;
- a command that merges nothing asks nothing; whatever goes wrong lets the merge through and says so.
"""
import json
import os
import pathlib
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
HOOK = ".claude/hooks/older_checks.py"
sys.path.insert(0, str(ROOT / "tests"))
from test_handover_lock import git     # noqa: E402  (git without this computer's own settings)

UNIT = '"""What it holds."""\nclass A:\n    def test_sum(self):\n        self.assertEqual(add(2, 2), 4)\n    def test_none(self):\n        self.assertEqual(add(0, 0), 0)\n'
LIST = {"about": "x", "points": [{"id": "F339", "state": "work", "press": ["file a.csv", "see a 2026-01-05"], "ends": "abc"},
                                 {"id": "F340", "state": "open"}]}
BEFORE = {"templates/a.js": "one\n", "tests/test_a.py": UNIT, "tests/points.json": LIST, "tests/a_cases.json": {"about": "x", "cases": [[1, 2], [3, 4]]},
          "tests/names_allowed.json": {"about": "x", "screen": ["a", "b"]}, "tools/perf/budgets.json": {"home": {"cube": 10}},
          "tools/check-a.mjs": "// a note\ncheck(sum(2) === 4);\ncheck(sum(3) === 6);\n"}


class OlderChecks(unittest.TestCase):
    def setUp(self):
        self.tmp = pathlib.Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, str(self.tmp), True)
        self.here = self.tmp / "copy"
        self.here.mkdir()
        git(self.tmp, "init", "-q", "--bare", "origin.git")
        git(self.here, "init", "-q")
        git(self.here, "checkout", "-q", "-b", "main")
        git(self.here, "remote", "add", "origin", str(self.tmp / "origin.git"))
        self.put(BEFORE)
        git(self.here, "push", "-q", "origin", "main")
        self.bin = self.tmp / "bin"
        self.bin.mkdir()
        self.said, self.open = {}, []

    def put(self, files):
        for name, what in files.items():
            f = self.here / name
            f.parent.mkdir(parents=True, exist_ok=True)
            if what is None:
                f.unlink()
            else:
                f.write_bytes((what if isinstance(what, str) else json.dumps(what)).encode("utf-8"))
        git(self.here, "add", "-A")
        git(self.here, "commit", "-q", "--allow-empty", "-m", "x")

    def step(self, number, files, start="main"):
        """A pull request of that number with these files in it; its head."""
        git(self.here, "checkout", "-q", "-b", "claude/step-%d" % number, start)
        self.put(files)
        head = subprocess.run(["git", "rev-parse", "HEAD"], cwd=str(self.here), stdout=subprocess.PIPE).stdout.decode().strip()
        git(self.here, "push", "-q", "origin", "HEAD:refs/pull/%d/head" % number)
        self.open.append({"number": number, "head": {"sha": head}})
        return head

    def hook(self, command="bash docs/briefs/dive/scripts/land.sh 7 abc \"A step\"", fails=False, call=None):
        gh = self.bin / "gh"
        gh.write_text("#!%s\nimport json, re, sys\nif %r: sys.exit(1)\nopen(%r, 'a').write(sys.argv[2] + '\\n')\nm = re.search(r'issues/(\\d+)/comments', sys.argv[2])\n"
                      "print(json.dumps(%r if '/pulls?' in sys.argv[2] else [{'body': b} for b in %r.get(m.group(1) if m else '', [])]))\n"
                      % (sys.executable, fails, str(self.tmp / "asked"), self.open, {str(k): v for k, v in self.said.items()}), encoding="utf-8")
        gh.chmod(0o755)
        env = dict(os.environ, CLAUDE_PROJECT_DIR=str(self.here), PATH=str(self.bin) + os.pathsep + os.environ["PATH"])
        r = subprocess.run([sys.executable, str(ROOT / HOOK)], input=json.dumps(call or {"tool_name": "Bash", "tool_input": {"command": command}}).encode("utf-8"),
                           env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        self.assertEqual((r.returncode, r.stderr), (0, b""))
        return json.loads(r.stdout.decode("utf-8"))["hookSpecificOutput"] if r.stdout.strip() else None

    def refused(self, *says):
        said = self.hook()
        self.assertEqual((said or {}).get("permissionDecision"), "deny", said)
        for s in says:
            self.assertIn(s, said["permissionDecisionReason"])

    def test_what_is_free(self):
        more = json.loads(json.dumps(LIST))
        more["points"][1].update(state="work", press=["see b 1"])
        more["points"].append({"id": "F341", "state": "work", "press": ["x"]})
        self.step(7, {"templates/a.js": "two\n", "tests/test_b.py": UNIT, "tests/points.json": more, "tests/a_cases.json": {"about": "y", "cases": [[1, 2], [5, 6], [3, 4]]},
                      "tests/names_allowed.json": {"about": "x", "screen": ["a"]}, "tools/perf/budgets.json": {"home": {"cube": 8}, "sheet": {"cube": 3}},
                      "tests/test_a.py": UNIT.replace("What it holds.", "What it holds,\nin two lines.") + '    @unittest.skipUnless(NODE, "Node is not installed")\n    def test_more(self):\n        pass\n',
                      "tools/check-a.mjs": "// another note\ncheck(sum(3) === 6);\ncheck(sum(2) === 4);\ncheck(sum(4) === 8);\n"})
        self.assertIsNone(self.hook())

    def test_an_older_check_changed(self):
        press, short = json.loads(json.dumps(LIST)), json.loads(json.dumps(LIST))
        press["points"][0]["press"][1] = "see a 5 Jan 2026"
        short["points"][0]["ends"] = "a"
        cases = (({"tests/test_a.py": UNIT.replace("2), 4", "2), 5")}, "tests/test_a.py: 1 of its lines changed or gone"),
                 ({"tests/test_a.py": None}, "tests/test_a.py: it is gone"),
                 ({"tests/test_a.py": UNIT.replace("    def test_none", '    @unittest.skip("later")\n    def test_none')}, "switched off: @unittest.skip"),
                 ({"tests/points.json": press}, "F339: its press is another one"),
                 ({"tests/points.json": short}, "F339: it is followed less far"),
                 ({"tests/a_cases.json": {"about": "x", "cases": [[1, 2], [3, 5]]}}, "expects something else: /cases/1"),
                 ({"tests/names_allowed.json": {"about": "x", "screen": ["a", "b", "c"]}}, "lets more stand: /screen/2"),
                 ({"tools/perf/budgets.json": {"home": {"cube": 11}}}, "a ceiling is higher or gone: /home/cube"),
                 ({"tools/check-a.mjs": "check(sum(2) === 5);\ncheck(sum(3) === 6);\n"}, "tools/check-a.mjs: 1 of its lines"))
        for i, (files, says) in enumerate(cases):
            with self.subTest(says):
                self.step(100 + i, files)
                said = self.hook("gh api -X PUT repos/o/r/pulls/%d/merge -f sha=x" % (100 + i))
                self.assertIn(says, (said or {}).get("permissionDecisionReason", "let through"))

    def test_a_decision_opens_it(self):
        self.step(7, {"tests/test_a.py": UNIT.replace("2), 4", "2), 5"), "tools/check-a.mjs": "check(sum(2) === 5);\ncheck(sum(3) === 6);\n"})
        self.said[7] = ["All green, ready.", "Check behind: tests/test_a.py", "Check behind: tests/test_a.py: ok"]
        self.refused("tests/test_a.py", "tools/check-a.mjs")
        self.said[7].append("**It passes.**\n- Check behind: `tests/test_a.py`: a sum is rounded up since D5, and the sheet says 5.")
        self.refused("- tools/check-a.mjs")
        self.said[7].append("Check behind: tools/check-a.mjs: the same rounding, pressed on a sheet and a chart.")
        self.assertIsNone(self.hook())

    def test_a_group_reads_its_steps(self):
        one = self.step(5, {"tests/test_a.py": UNIT.replace("2), 4", "2), 5")})
        self.step(6, {"tests/a_cases.json": {"about": "x", "cases": []}})
        self.step(7, {"templates/a.js": "joined\n"}, start=one)
        self.refused("tests/test_a.py")
        self.said[6] = ["Check behind: tests/test_a.py: said in a step this group does not hold."]
        self.refused("tests/test_a.py")
        self.said[5] = ["Check behind: tests/test_a.py: a sum is rounded up since D5."]
        self.assertIsNone(self.hook())

    def test_only_a_merge_is_looked_at(self):
        self.step(7, {"tests/test_a.py": None})
        for command in ("ls", "git push", "cat docs/briefs/dive/scripts/land.sh", "gh api repos/o/r/pulls/7"):
            self.assertIsNone(self.hook(command), command)
        self.assertFalse((self.tmp / "asked").exists())
        for command in ("N=7; gh api -X PUT repos/o/r/pulls/$N/merge", "cd x && land.sh 7 abc", "bash \"$S/land.sh\" 7 abc t merge"):
            self.assertIn("permissionDecision", self.hook(command) or {}, command)

        said = self.hook(call={"tool_name": "mcp__github__merge_pull_request", "tool_input": {"owner": "o", "repo": "r", "pullNumber": 7}})
        self.assertEqual((said or {}).get("permissionDecision"), "deny")

    def test_a_fault_lets_it_through_and_says_so(self):
        self.step(7, {"tests/test_a.py": None})
        said = self.hook(fails=True)
        self.assertNotIn("permissionDecision", said)
        self.assertIn("could not look at #7", said["additionalContext"])

    def test_the_app_runs_it(self):
        kept = json.loads((ROOT / ".claude/settings.json").read_text(encoding="utf-8"))["hooks"]["PreToolUse"]
        runs = [h["command"] for k in kept if "Bash" in k["matcher"].split("|") for h in k["hooks"]]
        self.assertTrue(any(HOOK in c and c.endswith("|| true") for c in runs), runs)


if __name__ == "__main__":
    unittest.main()
