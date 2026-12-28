"""One worker session, one task (step HL1, decision 10059): .claude/hooks/one_step.py, run as the app runs it before every shell command,
in a small repository whose `origin` is a folder, with a stand-in for `gh`.

- the first commit or push on a worker's branch notes it; from then on any other branch is refused, also one the same command checks out
  or pushes to, and so is the branch itself once it was merged after the note, never for a merge from before;
- a coordinator, a capture, a direct session, a detached head, a tag and a commit in a scratch worktree or clone are never held, and a push
  counts only where it goes to the project's own origin;
- a worker that already runs, whose branch had merges before and which takes this in, goes on: commit, push, `main` joined again;
- a command that is no commit and no push asks nothing; whatever goes wrong lets the command through.
"""
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import time
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
HOOK = ".claude/hooks/one_step.py"
ME, MINE = "session_01Worker", "claude/da-hf9"
sys.path.insert(0, str(ROOT / "tests"))
from test_handover_lock import git     # noqa: E402  (git without this computer's own settings)


class OneStep(unittest.TestCase):
    def setUp(self):
        self.tmp = pathlib.Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, str(self.tmp), True)
        self.here = self.tmp / "copy"
        self.here.mkdir()
        git(self.tmp, "init", "-q", "--bare", "origin.git")
        git(self.here, "init", "-q")
        git(self.here, "checkout", "-q", "-b", "main")
        git(self.here, "remote", "add", "origin", str(self.tmp / "origin.git"))
        self.page("session_01TheCoordinator")
        self.commit()
        git(self.here, "push", "-q", "origin", "main")
        git(self.here, "checkout", "-q", "-b", MINE)
        self.bin = self.tmp / "bin"
        self.bin.mkdir()
        self.merges()

    def page(self, who):
        f = self.here / "docs" / "handoff.md"
        f.parent.mkdir(exist_ok=True)
        f.write_bytes(("# The page\n\n**Coordinator: the ninth**, `%s`\n" % who).encode("utf-8"))

    def commit(self):
        git(self.here, "add", "-A")
        git(self.here, "commit", "-q", "--allow-empty", "-m", "x")

    def merges(self, *rows, fails=False):
        """What `gh` answers for the merged pull requests of MINE; every question it was asked stands in the file `asked`."""
        gh = self.bin / "gh"
        gh.write_text("#!%s\nimport sys\nopen(%r, 'a').write(sys.argv[2] + '\\n')\nif %r: sys.exit(1)\nif sys.argv[2].endswith(':%s'): print(%r)\n"
                      % (sys.executable, str(self.tmp / "asked"), fails, MINE, "\n".join(rows)), encoding="utf-8")
        gh.chmod(0o755)

    def asked(self):
        f = self.tmp / "asked"
        return f.read_text(encoding="utf-8").splitlines() if f.exists() else []

    def hook(self, command, cwd=None, me=ME, raw=None, path=None, **more):
        env = dict(os.environ, CLAUDE_PROJECT_DIR=str(self.here), CLAUDE_CODE_REMOTE_SESSION_ID=me.replace("session_", "cse_"),
                   PATH=str(self.bin) + os.pathsep + os.environ["PATH"] if path is None else path)
        call = {"tool_name": "Bash", "cwd": str(cwd or self.here), "tool_input": dict({"command": command}, **more)}
        r = subprocess.run([sys.executable, str(ROOT / HOOK)], env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                           input=(json.dumps(call) if raw is None else raw).encode("utf-8"))
        self.assertEqual((r.returncode, r.stderr), (0, b""))
        if not r.stdout:
            return None
        out = json.loads(r.stdout.decode("utf-8"))["hookSpecificOutput"]
        self.assertEqual((out["hookEventName"], out["permissionDecision"]), ("PreToolUse", "deny"))
        return out["permissionDecisionReason"]

    def note(self):
        f = self.here / ".git" / "madav-session"
        return json.loads(f.read_text(encoding="utf-8")) if f.exists() else None

    def noted(self):
        self.assertIsNone(self.hook("git commit -m x"))
        self.assertEqual(self.note()["branch"], MINE)

    # ---- the note
    def test_first_commit_or_push_notes_the_branch(self):
        for command in ("git commit -qm x", "git push -u origin " + MINE):
            with self.subTest(command):
                self.assertIsNone(self.hook(command))
                self.assertEqual((self.note()["session"], self.note()["branch"]), (ME, MINE))
                (self.here / ".git" / "madav-session").unlink()

    def test_another_session_in_a_copy_of_the_folder_has_its_own_note(self):
        self.noted()
        git(self.here, "checkout", "-q", "-b", "claude/da-other")
        self.assertIsNone(self.hook("git commit -m x", me="session_01Second"))
        self.assertEqual((self.note()["session"], self.note()["branch"]), ("session_01Second", "claude/da-other"))

    # ---- another branch
    def test_another_branch_is_refused(self):
        self.noted()
        git(self.here, "branch", "claude/da-old")
        for command in ("git checkout -b claude/da-hf10 && git commit -m x", "git switch -c claude/step-new; git commit -am x",
                        "git checkout -qb claude/wk-b\ngit commit -m x", "git checkout claude/da-old && git add -A && git commit -m x",
                        "git push origin HEAD:claude/da-hf10", "git push -q origin claude/da-old", "git push origin +HEAD:refs/heads/main",
                        "git push origin %s claude/da-old" % MINE, "B=claude/da-old; git checkout $B; git commit -m x",
                        "cd %s && git push origin HEAD:main 2>&1 | tail -3" % self.here, "git -C %s push origin HEAD:main" % self.here,
                        "git checkout -b mine-alone && git commit -m \"$(cat <<'EOF'\nit's done\nEOF\n)\"",
                        "# what isn't a command\ngit push origin HEAD:main", "if true; then git push origin HEAD:main; fi", "timeout 60 git push origin HEAD:main"):
            with self.subTest(command):
                said = self.hook(command)
                self.assertIsNotNone(said, "went through")
                self.assertIn("This session works on %s: commit and push there; another step needs a new worker session." % MINE, said)
                self.assertNotIn("finished", said)      # its own step is still open
        git(self.here, "checkout", "-q", "claude/da-old")
        self.assertIn("claude/da-old", self.hook("git commit -m x"))
        self.assertIsNone(self.hook("git checkout - && git commit -m x"))
        self.assertIsNone(self.hook("git push --tags"))
        self.assertEqual(len(self.asked()), 2, "GitHub was asked for a branch that is refused anyway")

    def test_its_own_branch_goes_on(self):
        self.noted()
        (self.here / "a file").write_text("x", encoding="utf-8")
        git(self.here, "tag", "v1")
        for command in ("git commit -m x", "git push", "git push -u origin %s" % MINE, "git push -q origin HEAD", "git push origin HEAD:%s 2>&1 | tail -1" % MINE,
                        "git add -A && git commit -q -F - <<'E'\nWhat it says:\ngit push origin main\nE\ngit push -q", "git checkout -- . && git commit -m x",
                        "git checkout origin/main 'a file' && git commit -m x", "git checkout 'a file'; git commit -m x",
                        "git fetch origin main && git merge origin/main && git push", "git push origin v1:refs/tags/v1",
                        "(git checkout main); git checkout %s; git commit -m x" % MINE, "git checkout main; git checkout - && git commit -m x",
                        "echo \"git push origin main\"", "git tag v9 && git push origin v9",
                        "git push origin v1", "git push origin tag v1", "git push --tags", "# git push origin main\ngit commit -m x"):
            with self.subTest(command):
                self.assertIsNone(self.hook(command))

    # ---- merged
    def test_merged_after_the_note_is_refused(self):
        self.noted()
        self.merges("41 2026-01-01T00:00:00Z", "77 2099-01-01T00:00:00Z")
        for command in ("git commit -m x", "git push"):
            with self.subTest(command):
                said = self.hook(command)
                self.assertIn("is merged (%s, #77)" % MINE, said or "")
                self.assertIn("Tell the coordinator that this session is finished and that the next step needs a new worker session", said)
                self.assertEqual(len(re.findall(r"\.(?:\s|$)", said)), 2, said)

    def test_merged_before_the_note_is_not(self):
        """The branch was used before, and merged, up to a moment ago: this session is another one."""
        self.merges("41 2026-01-01T00:00:00Z", "76 " + time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(time.time() - 2)))
        self.noted()
        self.assertIsNone(self.hook("git commit -m x"))
        self.assertIsNone(self.hook("git push"))

    # ---- who is never held
    def test_never_held(self):
        self.merges("77 2099-01-01T00:00:00Z")
        for name in ("claude/coordinator-10", "claude/s17-capture-3", "claude/dreamy-hamilton-pri2j8", "claude/rules", "main"):
            with self.subTest(name):
                git(self.here, "checkout", "-q", "-B", name)
                for command in ("git commit -m x", "git push origin HEAD:claude/coordinator-11", "git checkout -b claude/da-x; git commit -m x"):
                    self.assertIsNone(self.hook(command))
                self.assertEqual(self.note()["branch"], "")
                (self.here / ".git" / "madav-session").unlink()
        self.assertEqual(self.asked(), [])

    def test_a_workers_branch(self):
        sys.path.insert(0, str((ROOT / HOOK).parent))
        import one_step
        for name in ("claude/da-mn1b", "claude/s17-hf6", "claude/wk-a", "claude/hl1", "claude/step-new-words", "claude/s17-op1-2a", "claude/da-v1.2"):
            self.assertTrue(one_step.is_workers(name), name)
        for name in ("claude/coordinator-9", "claude/s17-capture-3", "claude/s17-capture", "claude/dreamy-hamilton-pri2j8", "claude/boards-1-surface",
                     "main", "", None, "claude/da-", "x/claude/da-hf9", "claude/hello world"):
            self.assertFalse(one_step.is_workers(name), name)

    def test_a_detached_head(self):
        self.noted()
        git(self.here, "checkout", "-q", "--detach")
        self.assertIsNone(self.hook("git commit -m x"))

    def test_the_coordinator_of_the_page(self):
        """One who once worked on a step's branch and coordinates now, by the page here or by the one on main."""
        self.noted()
        self.assertIsNotNone(self.hook("git push origin HEAD:main"))
        self.page(ME)
        self.assertIsNone(self.hook("git push origin HEAD:main"))
        self.commit()
        git(self.here, "push", "-q", "origin", "HEAD:main")
        git(self.here, "fetch", "-q", "origin")
        self.page("session_01Behind")
        self.assertIsNone(self.hook("git push origin HEAD:main"))

    def test_a_scratch_copy(self):
        self.noted()
        self.merges("77 2099-01-01T00:00:00Z")
        git(self.here, "worktree", "add", "-q", "-b", "try", str(self.tmp / "tree"))
        git(self.tmp, "clone", "-q", str(self.tmp / "origin.git"), "clone")
        for where in (self.tmp / "tree", self.tmp / "clone"):
            for command, cwd in (("git commit -m x", where), ("cd %s; git commit -m x && git push ../elsewhere.git" % where, None),
                                 ("git -C %s commit -m x" % where, None), ("pushd %s && git checkout -b y && git commit -m x" % where, None), ("S=%s\ncd $S/%s\ngit commit -m x" % (where.parent, where.name), None)):
                with self.subTest(command, cwd=cwd):
                    self.assertIsNone(self.hook(command, cwd=cwd))
        self.assertIsNotNone(self.hook("(cd %s; git commit -m x); git push origin HEAD:main" % (self.tmp / "tree")))
        self.assertIsNotNone(self.hook("cd %s; git push origin HEAD:main" % self.here, cwd=self.tmp / "tree"))
        self.assertIsNotNone(self.hook("pushd %s; popd; git checkout -b z; git commit -m x" % (self.tmp / "tree")))

    # ---- a push is judged by where it goes
    def test_a_push_elsewhere_is_no_push_of_the_project(self):
        """To a folder, a file: address, another repository, a remote that is one: never refused, and it writes no note."""
        scratch = self.tmp / "scratch.git"
        git(self.tmp, "init", "-q", "--bare", "scratch.git")
        git(self.here, "remote", "add", "try", str(scratch))
        git(self.tmp, "clone", "-q", str(scratch), "clone")
        elsewhere = ["git push %s HEAD:main" % scratch, "git push file://%s HEAD:main" % scratch, "git push ../scratch.git HEAD:main",
                     "git push try HEAD:main", "git push https://example.com/some/thing.git HEAD:main",
                     "cd %s && git push origin HEAD:main" % (self.tmp / "clone"), "git push $SOMEWHERE_UNKNOWN HEAD:main"]
        for command in elsewhere:
            with self.subTest(command):
                self.assertIsNone(self.hook(command))
                self.assertIsNone(self.note(), "it wrote the note")
        self.noted()
        self.merges("77 2099-01-01T00:00:00Z")
        for command in elsewhere:
            with self.subTest(command, noted=True):
                self.assertIsNone(self.hook(command))
        git(self.here, "config", "branch.%s.remote" % MINE, "try")
        self.assertIsNone(self.hook("git push"))

    def test_the_projects_origin_by_any_name(self):
        """By its address, through a second remote or from a scratch clone: it goes to the project."""
        self.noted()
        origin = self.tmp / "origin.git"
        git(self.here, "remote", "add", "same", "file://%s" % origin)
        git(self.tmp, "clone", "-q", str(origin), "clone")
        for command in ("git push %s HEAD:main" % origin, "git push same HEAD:main", "cd %s && git push origin HEAD:main" % (self.tmp / "clone")):
            with self.subTest(command):
                self.assertIsNotNone(self.hook(command))
        git(self.here, "remote", "set-url", "origin", "https://github.com/Some/Project")
        for address, same in (("https://github.com/some/project.git", True), ("git@github.com:Some/Project.git", True),
                              ("ssh://git@github.com/Some/Project", True), ("https://github.com/some/project-two", False)):
            with self.subTest(address):
                self.assertEqual(self.hook("git push %s HEAD:main" % address) is not None, same)

    # ---- a worker that already runs
    def test_one_that_runs_already_goes_on(self):
        """Its branch has commits, a push and a merge from before; `main` brings the rule in; it commits, pushes and joins `main` again."""
        self.commit()
        git(self.here, "push", "-q", "origin", MINE)
        self.merges("41 2026-01-01T00:00:00Z")
        other = self.tmp / "other"
        git(self.tmp, "clone", "-q", "-b", "main", str(self.tmp / "origin.git"), "other")
        for name in ("the rule", "later"):
            (other / name).write_text("x", encoding="utf-8")
            git(other, "add", "-A")
            git(other, "commit", "-q", "-m", name)
            git(other, "push", "-q", "origin", "main")
            for args in (("fetch", "-q", "origin", "main"), ("merge", "-q", "--no-edit", "origin/main"),
                         ("commit", "-q", "--allow-empty", "-m", "on"), ("push", "-q", "origin", MINE)):
                self.assertIsNone(self.hook("git " + " ".join(args)))
                git(self.here, *args)
        self.assertEqual(self.note()["branch"], MINE)

    # ---- it costs nothing, and a fault of its own stops nobody
    def test_other_commands_ask_nothing(self):
        self.merges("77 2099-01-01T00:00:00Z")
        shutil.copy(str(self.bin / "gh"), str(self.bin / "git"))      # git is asked nothing either
        for command in ("ls", "git status", "git log --oneline | head", "grep -rn commit docs", "git fetch origin main && git merge origin/main",
                        "git checkout -b claude/da-x", "git log --grep=commit"):
            with self.subTest(command):
                self.assertIsNone(self.hook(command, path=str(self.bin)))
        self.assertIsNone(self.note())
        self.assertEqual(self.asked(), [])

    def test_a_fault_lets_it_through(self):
        self.noted()
        self.merges(fails=True)
        self.assertIsNone(self.hook("git commit -m x"))
        self.assertEqual(len(self.asked()), 2)
        self.merges("77 2099-01-01T00:00:00Z")
        self.assertIsNotNone(self.hook("git commit -m x"))
        for raw in ("", "no json", "[]", "{}", json.dumps({"tool_name": "Bash"}), json.dumps({"tool_name": "Bash", "tool_input": {"command": 5}})):
            with self.subTest(raw):
                self.assertIsNone(self.hook("", raw=raw))
        self.assertIsNone(self.hook("git commit -m x", path=""), "no git, no gh")
        self.assertIsNone(self.hook("git commit -m 'never closed"))
        self.assertIsNone(self.hook("git commit -m x", _host="another computer"))
        (self.here / ".git" / "madav-session").write_text("broken", encoding="utf-8")
        self.assertIsNone(self.hook("git commit -m x"))

    def test_github_that_never_answers(self):
        sys.path.insert(0, str((ROOT / HOOK).parent))
        import one_step
        from unittest import mock
        self.assertLessEqual(one_step.ASK, 8)
        gh = self.bin / "gh"
        gh.write_text("#!%s\nimport time\ntime.sleep(20)\n" % sys.executable, encoding="utf-8")
        env = {"PATH": str(self.bin) + os.pathsep + os.environ["PATH"], "CLAUDE_CODE_REMOTE_SESSION_ID": ""}
        start = time.monotonic()
        with mock.patch.object(one_step, "ASK", 1), mock.patch.dict(os.environ, env):
            self.assertRaises(subprocess.TimeoutExpired, one_step.refusal, "git commit -m x", str(self.here), str(self.here))
        self.assertLess(time.monotonic() - start, 8)

    def test_the_app_runs_it(self):
        hooks = json.loads((ROOT / ".claude" / "settings.json").read_text(encoding="utf-8"))["hooks"]["PreToolUse"]
        ((one,),) = [h["hooks"] for h in hooks if h["matcher"] == "Bash"]
        self.assertEqual(one["command"], "python3 \"$CLAUDE_PROJECT_DIR/%s\" || true" % HOOK)


if __name__ == "__main__":
    unittest.main()
