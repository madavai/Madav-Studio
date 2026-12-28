"""The refresh job's doors (plan step PF0; the deep review's S1, S4 and S7): the inbox asks the checkout it belongs to and
never starts git inside an uploaded folder; a folder carrying git's own files is refused; an uploaded page is read and never
published; the refresh job hands a step only the secrets it names and leaves no token on disk."""
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from engine import inbox                                             # noqa: E402

GIT = shutil.which("git")


def git(folder, *args):
    env = dict(os.environ, GIT_AUTHOR_NAME="t", GIT_AUTHOR_EMAIL="t@example.com", GIT_COMMITTER_NAME="t", GIT_COMMITTER_EMAIL="t@example.com",
               GIT_AUTHOR_DATE="2026-01-02T03:04:05Z", GIT_COMMITTER_DATE="2026-01-02T03:04:05Z")
    subprocess.run(["git", "-c", "init.defaultBranch=main", "-c", "commit.gpgsign=false"] + list(args), cwd=str(folder), env=env, check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


class Inbox(unittest.TestCase):
    def test_git_is_asked_by_the_checkouts_name_never_in_the_folder(self):
        with tempfile.TemporaryDirectory() as d:
            ops = Path(d) / "opsdata"
            (ops / "Chargeback").mkdir(parents=True)
            (ops / ".git").mkdir()
            f = ops / "Chargeback" / "a.csv"
            f.write_text("x\n", encoding="utf-8")
            with mock.patch.object(inbox.subprocess, "run") as run:
                run.return_value = mock.Mock(stdout="1767323045\n")
                self.assertEqual(inbox._when(f, ops), 1767323045)
            cmd, kw = run.call_args[0][0], run.call_args[1]
            self.assertIn("--git-dir=" + str(ops / ".git"), cmd)
            self.assertIn("--work-tree=" + str(ops), cmd)
            self.assertIn("safe.bareRepository=explicit", cmd)
            self.assertEqual(cmd[-1], "Chargeback/a.csv", "the file is named from the checkout's own folder")
            self.assertEqual(kw["cwd"], str(ops), "git is started in the checkout, never in the uploaded folder")
            self.assertNotEqual(kw["cwd"], str(f.parent))

    @unittest.skipUnless(GIT, "git is not installed")
    def test_the_newest_file_is_the_one_committed_last_in_the_enclosing_checkout(self):
        with tempfile.TemporaryDirectory() as d:
            ops = Path(d) / "opsdata"
            (ops / "Chargeback").mkdir(parents=True)
            git(ops, "init")
            (ops / "Chargeback" / "b.csv").write_text("b\n", encoding="utf-8")
            git(ops, "add", "."); git(ops, "commit", "-m", "b")
            (ops / "Chargeback" / "a.csv").write_text("a\n", encoding="utf-8")
            git(ops, "add", ".")
            env = dict(os.environ, GIT_AUTHOR_NAME="t", GIT_AUTHOR_EMAIL="t@example.com", GIT_COMMITTER_NAME="t", GIT_COMMITTER_EMAIL="t@example.com",
                       GIT_COMMITTER_DATE="2026-02-02T03:04:05Z")
            subprocess.run(["git", "-c", "commit.gpgsign=false", "commit", "-m", "a"], cwd=str(ops), env=env, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            os.utime(str(ops / "Chargeback" / "b.csv"), (4102444800, 4102444800))      # changed last, committed first
            self.assertEqual(inbox.source("Chargeback", "chargeback", ops, Path(d) / "none").name, "a.csv")

    @unittest.skipUnless(GIT, "git is not installed")
    def test_a_folder_that_carries_gits_own_files_is_refused_and_nothing_is_started(self):
        # the kind of input that passed in the review: an uploaded folder laid out as a repository of its own, whose settings
        # name a program. Here the program would write a file: it must never be written.
        with tempfile.TemporaryDirectory() as d:
            ops, mark = Path(d) / "opsdata", Path(d) / "started"
            folder = ops / "Chargeback"
            folder.mkdir(parents=True)
            git(ops, "init")
            (folder / "a.csv").write_text("a\n", encoding="utf-8")
            (folder / "HEAD").write_text("ref: refs/heads/main\n", encoding="utf-8")
            (folder / "objects").mkdir(); (folder / "refs").mkdir()
            (folder / "config").write_text("[core]\n\trepositoryformatversion = 0\n\tbare = false\n\tfsmonitor = \"touch %s; false\"\n\tpager = \"touch %s\"\n"
                                           % (mark, mark), encoding="utf-8")
            with self.assertRaises(inbox.Refused) as e:
                inbox.newest(folder, ops)
            self.assertIn("git's own files", str(e.exception))
            # and were the folder read all the same, asking for a file's date starts nothing of the folder's
            inbox._when(folder / "a.csv", ops)
            self.assertFalse(mark.exists(), "a program named by an uploaded folder was started")
            for n in ("HEAD", "config"):
                (folder / n).unlink()
            (folder / "sub").mkdir(); (folder / "sub" / ".git").mkdir()
            self.assertEqual(inbox.newest(folder, ops).name, "a.csv", "a folder inside is no data file and is not looked into")
            (folder / ".git").write_text("gitdir: elsewhere\n", encoding="utf-8")
            with self.assertRaises(inbox.Refused):
                inbox.newest(folder, ops)

    def test_a_link_to_a_file_elsewhere_is_no_data_file(self):
        with tempfile.TemporaryDirectory() as d:
            folder, out = Path(d) / "People", Path(d) / "outside.csv"
            folder.mkdir(); out.write_text("x\n", encoding="utf-8")
            try:
                os.symlink(str(out), str(folder / "z.csv"))
            except (OSError, NotImplementedError):
                self.skipTest("this system makes no links")
            self.assertIsNone(inbox.newest(folder))

    def test_an_uploaded_page_is_read_and_never_published(self):
        seen = []

        class Reader:
            @staticmethod
            def run(f, **kw):
                seen.append(kw)
        from engine.build import portal
        with tempfile.TemporaryDirectory() as d:
            f = Path(d) / "export.html"
            f.write_text("<html><body></body></html>", encoding="utf-8")
            kinds = (("People", "people", "Resources data", "resources"), ("Chargeback", "chargeback", "chargeback data", "chargeback"))
            with mock.patch.dict(sys.modules, {"engine.ingest.chargeback": Reader, "engine.ingest.resources": Reader}), \
                    mock.patch.object(inbox, "KINDS", kinds), mock.patch.object(inbox, "source", lambda *a, **k: f), \
                    mock.patch.object(portal, "run", lambda: 0), mock.patch.object(inbox, "ROOT", Path(d)), mock.patch("builtins.print"):
                inbox.run()
        self.assertEqual(seen, [{}, {"detail": False}], "the chargeback reader is told not to keep the page; the others are asked as before")
        text = (ROOT / "engine" / "inbox.py").read_text(encoding="utf-8")
        self.assertIn("reader.run(f, detail=False)", text)
        chargeback = (ROOT / "engine" / "ingest" / "chargeback.py").read_text(encoding="utf-8")
        self.assertRegex(chargeback, r"if detail:\n\s+keep_detail\(export\)")
        self.assertEqual(len(re.findall(r"keep_detail\(", chargeback)), 2, "one place keeps a source page, and only when asked")


class Job(unittest.TestCase):
    """The refresh job as it is written (it runs only on the host)."""
    text = (ROOT / ".github" / "workflows" / "refresh-data.yml").read_text(encoding="utf-8")
    code = "\n".join(l for l in text.split("\n") if not l.lstrip().startswith("#"))

    def test_no_step_is_handed_every_secret(self):
        self.assertNotIn("toJSON(secrets)", self.code.replace(" ", ""))
        job_env = re.search(r"\n    env:\n((?:      .*\n)+)", self.code)
        self.assertFalse(job_env and "secrets." in job_env.group(1), "no secret is set for the whole job")

    def test_no_checkout_leaves_its_token_on_disk(self):
        uses = re.findall(r"uses: actions/checkout@[^\n]+\n((?:\s{8,}.*\n)+)", self.code)
        self.assertEqual(len(uses), 1, "this repository alone: the first company's data repository is fetched no more (step NV1)")
        self.assertNotIn("OpsData", self.code)
        for u in uses:
            self.assertIn("persist-credentials: false", u)

    def test_the_step_that_reads_uploaded_files_holds_no_token_of_the_repositories(self):
        step = self.code[self.code.index("python -m engine pull") - 400:self.code.index("python -m engine pull")]
        step = step[step.rindex("- name:"):]
        self.assertNotIn("OPSDATA_TOKEN", step)
        self.assertNotIn("github.token", step)
        self.assertNotIn("GITHUB_TOKEN", step)


if __name__ == "__main__":
    unittest.main()
