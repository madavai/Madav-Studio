"""The lock on older checks: who built the work never decides alone that a check was wrong (observation 552, the first rule).

The app runs it before every shell command (.claude/settings.json, PreToolUse on Bash and on GitHub's own merge tool) with the call as JSON on its
input. Only what merges a pull request (`land.sh <number>`, `pulls/<number>/merge`, that tool) is looked at; every other one ends at once. The merge is
refused while the pull request changed an older check that nobody has decided. By hand:

    python3 .claude/hooks/older_checks.py <number>     what a pull request changed, and what of it is not decided yet
    python3 .claude/hooks/older_checks.py              the same for the branch you stand on, before it has a pull request

The decision is a comment in the pull request, written by who did not build the work (its reviewer), one line a check:

    Check behind: tools/check-served.js: DA3a, the filter a browser had comes back with the page
    Check behind: F339: the file's days are days from the first reading

A group reads the comments of its steps too: the open pull requests whose head it holds. What is an older check, and what is free (a new
check, lines added to an older one, a list of exceptions that gets shorter), stands in docs/reference/checks.md. A fault of its own
lets the merge through and says so. All sessions write under one name on GitHub: it sees that a decision is there, not whose it is.
"""
import ast
import collections
import json
import os
import pathlib
import re
import subprocess
import sys

POINTS = "tests/points.json"
CHECK = re.compile(r"tests/|tools/(?:check-|perf/|(?:points|pointsrule|whole|habits|heard|walkdash|tokens)\.)|\.github/workflows/|\.claude/hooks/older_checks\.py$")
SPARES = re.compile(r"_allowed\.json$|/words_twice\.json$")      # a list of what a check lets stand: longer is looser
OFF = re.compile(r"@(?:unittest\.)?(?:skip\(|expectedFailure)|\bskipTest\(|\b(?:it|test|describe)\.(?:skip|only|todo)\b|process\.exit\(0\)|sys\.exit\(0\)")
MERGE = re.compile(r"\bland\.sh[\"']?\s+[\"']?#?(\d+)|\bpulls/(\d+|\$\{?\w+\}?)/merge\b")
SHOWN = 12


def git(root, *args):
    r = subprocess.run(("git",) + args, cwd=str(root), stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=40)
    if r.returncode:
        raise RuntimeError(r.stderr.decode("utf-8", "replace").strip().splitlines()[-1:] or "git " + args[0])
    return r.stdout.decode("utf-8", "replace")


def there(root, commit, name):
    try:
        return git(root, "show", "%s:%s" % (commit, name))
    except RuntimeError:
        return None


def ask(root, what):
    """A list GitHub gives, all its pages."""
    out, page = [], 1
    while page < 30:
        r = subprocess.run(["gh", "api", "repos/{owner}/{repo}/%s%sper_page=100&page=%d" % (what, "&" if "?" in what else "?", page)],
                           cwd=str(root), stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=20)
        if r.returncode:
            raise RuntimeError(r.stderr.decode("utf-8", "replace").strip()[:200])
        got = json.loads(r.stdout.decode("utf-8", "replace"))
        out += got
        if len(got) < 100:
            break
        page += 1
    return out


# ---- what of a check is no longer what it was
def lost(was, now, where=""):
    """The places where a value of `was` is gone or another one in `now`. What is only added is no loss."""
    if isinstance(was, dict) and isinstance(now, dict):
        return [x for k in was for x in (lost(was[k], now[k], where + "/" + k) if k in now else [where + "/" + k])]
    if isinstance(was, list) and isinstance(now, list):
        left = [json.dumps(x, sort_keys=True) for x in now]
        out = []
        for i, x in enumerate(was):
            x = json.dumps(x, sort_keys=True)
            if x in left:
                left.remove(x)
            else:
                out.append("%s/%d" % (where, i))
        return out
    return [] if was == now else [where or "/"]


def raised(was, now, where=""):
    """The ceilings of the budgets that went up or are gone."""
    if isinstance(was, dict) and isinstance(now, dict):
        return [x for k in was for x in (raised(was[k], now[k], where + "/" + k) if k in now else [where + "/" + k])]
    numbers = isinstance(was, (int, float)) and isinstance(now, (int, float))
    return [where] if numbers and now > was else []


def says(name, text):
    """The lines of a script that do something, each with how often it stands there: a note, an empty line and a line moved are no change."""
    lines = (text or "").splitlines()
    if name.endswith(".py"):
        try:
            for n in ast.walk(ast.parse(text)):
                if isinstance(n, ast.Expr) and isinstance(n.value, ast.Constant):
                    last = getattr(n, "end_lineno", n.lineno)
                    lines[n.lineno - 1:last] = [""] * (last - n.lineno + 1)
        except SyntaxError:
            pass
    return collections.Counter(l.strip() for l in lines if l.strip() and not re.match(r"\s*(?://|#|\*|/\*)", l))


def points(was, now):
    """The points of the list whose press or whose ends are no longer what they were."""
    new = {p["id"]: p for p in now["points"]}
    out = []
    for p in was["points"]:
        q = new.get(p["id"], {})
        if q.get("state") == "out":
            continue
        if p.get("press") and p["press"] != q.get("press"):
            out.append((p["id"], "its press is another one" if q.get("press") else "its press is gone"))
        elif p.get("press") and set(p.get("ends") or "") - set(q.get("ends") or ""):
            out.append((p["id"], "it is followed less far than before"))
    return out


def held(root, base, head):
    """[(check, what happened to it)] between where the work left `main` and its head."""
    start = git(root, "merge-base", base, head).strip()
    rows = [x for x in git(root, "diff", "--name-status", "-z", "-M100%", start, head).split("\0") if x]
    out, i = [], 0
    while i < len(rows):
        kind, name = rows[i][0], rows[i + 1]
        i += 3 if kind in "RC" else 2
        if kind in "ARC" or not CHECK.match(name) or name.endswith(".md"):
            continue
        if kind == "D":
            out.append((name, "it is gone"))
            continue
        if name.endswith(".json"):
            was, now = json.loads(there(root, start, name)), json.loads(there(root, head, name))
            if name == POINTS:
                out += points(was, now)
                continue
            was, now = ({k: v for k, v in x.items() if k != "about"} if isinstance(x, dict) else x for x in (was, now))
            if SPARES.search(name):
                gone, said = lost(now, was), "lets more stand"
            elif name.startswith("tools/perf/"):
                gone, said = raised(was, now), "a ceiling is higher or gone"
            else:
                gone, said = lost(was, now), "expects something else"
            if gone:
                out.append((name, "%s: %s%s" % (said, ", ".join(gone[:3])[:150], " and %d more" % (len(gone) - 3) if len(gone) > 3 else "")))
            continue
        was, now = (says(name, there(root, c, name)) for c in (start, head))
        off, gone = [l for l in now - was if OFF.search(l)], [l for l in was if was[l] > now[l]]
        if off:
            out.append((name, "switched off: " + off[0][:110]))
        elif gone:
            out.append((name, "%d of its lines changed or gone, the first: %s" % (len(gone), gone[0][:110])))
    return out


# ---- what was decided
def decided(texts):
    """The checks the comments name as behind, each with a reason somebody can read."""
    return {m.group(1) for t in texts for m in re.finditer(r"(?im)^[\s>*-]*Check behind:\s*[`*]*([^\s`:*,]+)[`*]*\s*:\s*\S.{9,}$", t or "")}


def comments(root, number, head):
    """The comments of the pull request, and of the open ones whose head it holds (a group's steps)."""
    numbers = [number]
    for p in ask(root, "pulls?state=open"):
        if p["number"] != number and p["head"]["sha"] != head:
            try:
                git(root, "merge-base", "--is-ancestor", p["head"]["sha"], head)
                numbers.append(p["number"])
            except RuntimeError:
                pass
    return [c.get("body") for n in numbers for kind in ("issues/%d/comments", "pulls/%d/reviews") for c in ask(root, kind % n)]


def look(root, number):
    """What is not decided yet, in words, or nothing."""
    git(root, "fetch", "-q", "origin", "+refs/heads/main:refs/remotes/origin/main")
    git(root, "fetch", "-q", "origin", "refs/pull/%d/head" % number)
    head = git(root, "rev-parse", "FETCH_HEAD").strip()
    found = held(root, "refs/remotes/origin/main", head)
    if not found:
        return None
    known = decided(comments(root, number, head))
    return words([x for x in found if x[0] not in known], "#%d" % number)


def words(open_, what):
    if not open_:
        return None
    more = "\n- and %d more: python3 .claude/hooks/older_checks.py" % (len(open_) - SHOWN) if len(open_) > SHOWN else ""
    return ("%s changed older checks, and nobody who did not build it has decided that:\n%s%s\nThe step's reviewer looks at the app itself: is the "
            "check behind, or is the work wrong? A wrong one goes back to its builder, and the check stays as it was. One that is behind is named in a "
            "comment in the pull request, a line each: Check behind: %s: <the reason, in plain words>. Never write that line for work you built, and "
            "never merge another way." % (what, "\n".join("- %s: %s" % x for x in open_[:SHOWN]), more, open_[0][0]))


def number_of(command):
    m = MERGE.search(command)
    said = m and (m.group(1) or m.group(2))
    if said and said.startswith("$"):
        n = re.search(r"\b%s=[\"']?(\d+)" % re.escape(said.strip("${}")), command)
        said = n and n.group(1)
    return int(said) if said else None


def answer(raw):
    """What the app is told about this call, or None: it goes ahead and nothing is said."""
    number = None
    try:
        data = json.loads(raw)
        given = data["tool_input"]
        number = given.get("pullNumber") or given.get("pull_number") if str(data.get("tool_name")).endswith("merge_pull_request") else number_of(str(given.get("command") or ""))
        if number is None:
            return None
        why = look(pathlib.Path(os.environ.get("CLAUDE_PROJECT_DIR") or pathlib.Path(__file__).resolve().parents[2]), number)
        return why and {"permissionDecision": "deny", "permissionDecisionReason": why}
    except Exception as e:
        if number is None:
            return None
        return {"additionalContext": "The lock on older checks could not look at #%d (%s), so the merge was let through: see yourself that each older "
                                     "check it changed was decided by its reviewer." % (number, " ".join(str(e).split())[:200])}


if __name__ == "__main__":
    here = pathlib.Path(__file__).resolve().parents[2]
    if sys.argv[1:]:
        said = look(here, int(sys.argv[1].lstrip("#")))
        print(said or "Every older check it changed is decided, or it changed none.")
        sys.exit(1 if said else 0)
    if sys.stdin.isatty() or not os.environ.get("CLAUDE_PROJECT_DIR"):
        SHOWN = 1000
        said = words(held(here, "origin/main", "HEAD"), "This branch")
        print(said or "This branch changed no older check.")
        sys.exit(0)
    said = answer(sys.stdin.buffer.read().decode("utf-8", "replace"))
    if said:
        print(json.dumps({"hookSpecificOutput": dict(said, hookEventName="PreToolUse")}))
