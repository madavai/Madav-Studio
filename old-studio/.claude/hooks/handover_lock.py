"""The handover lock (step HL1, decisions 10050 to 10054 and 10058; step LS1, decision 10062): a session starts only with its role stated,
a new coordinator only once the handover is on main, and a worker only on a point of the list that says what good looks like.

The app runs it before every `create_session` (.claude/settings.json, PreToolUse) with the call as JSON on its input. It answers:
- nothing, for a reviewer, a checker, a capture or a walkthrough session (no git, no network, at once), for a worker that names its
  branch and a point it can build, and for a coordinator whose handover is on origin/main;
- a refusal in one sentence, for a start that states no role, and for a worker's that names no branch of its one task, or no point of
  origin/main's tests/points.json that is not finished and says what good looks like;
- a refusal that names everything missing of the handover and prints the eight steps out of .claude/skills/handoff/SKILL.md;
- one line that says the lock could not look, when something in here goes wrong: the start goes through.
As the hook it always ends with 0: an exit code of 2 would refuse a start, and Python gives that code by itself when a file is missing.

By hand, from the repository:
    python3 .claude/hooks/handover_lock.py --look       what is missing of the handover, where no hook fires
    python3 .claude/hooks/handover_lock.py --arrive     what the page leaves out, for the new coordinator before it accepts

What it reads on the page (docs/handoff.md), as the skill `handoff` names it:
- the line that begins "**Coordinator:" and holds the session that coordinates;
- the section "The short list of the handover": "Handed over by `session_...`", the history file, and the three headings of LISTS.
- its length: a new coordinator reads it whole, so at most LINES lines, and no line over LINE characters.
"This handover" is told from the last one by who signed it, never by dates: the short list and the history file both say
"Handed over by" the session the page names as coordinator. A file the new coordinator tidied away for the one before it
carries that one's name, however new it is. It cannot judge whether the lists are complete.
"""
import json
import os
import pathlib
import re
import subprocess
import sys
import time

PAGE = "docs/handoff.md"
SKILL = ".claude/skills/handoff/SKILL.md"
MAIN = "refs/remotes/origin/main"
# the page, the list, the plan and the tracker, and what was moved away
KEPT = [PAGE, "docs/plan-next.md", "tests/points.json", "docs/briefs/dive/plan.json", "docs/briefs/dive/track.json", "docs/history"]
SECTION = "The short list of the handover"
LISTS = ["The sessions that run", "Decided for the owner since the last handover", "Faults found since the last handover"]
# The page is read whole by every new coordinator: at most so many lines, and so many characters a line (the longest three are named).
LINES, LINE = 150, 200
SECONDS, FETCH = 30, 15    # for everything git does, and for the fetch alone; the app itself stops waiting at the hook's timeout

# Nobody's role is guessed from how a message is worded: every start states it, as a tag or as the first word of its title.
ROLES = ["coordinator", "worker", "reviewer", "checker", "capture", "walkthrough"]


def roles(call):
    """The roles this start states."""
    tags = call.get("tags") or []
    first = re.match(r"\W*([a-z]+)\b(?!['’]s)", str(call.get("title") or ""), re.I)
    said = {str(t).strip().lower() for t in ([tags] if isinstance(tags, str) else tags)} | {first.group(1).lower() if first else ""}
    return said & set(ROLES)


def names_branch(call):
    """Whether a worker's start names the branch of its one task."""
    if call.get("outcome_branch"):
        return one_step().is_workers(str(call["outcome_branch"]))
    return bool(re.search(r"(?<![\w/.-])" + one_step().BRANCH, str(call.get("prompt") or "")))


def one_step():
    """The script beside this one: what a worker's branch is called, and who coordinates, is written there once."""
    sys.dont_write_bytecode = True
    sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
    import one_step as beside
    return beside


def rule():
    """The one rule for where a point stands (tools/pointsrule.py), which the owner's page and the tracker ask too."""
    sys.dont_write_bytecode = True
    sys.path.append(str(pathlib.Path(__file__).resolve().parents[2] / "tools"))
    import pointsrule
    return pointsrule


def no_point(call, root):
    """Why a worker's start names no point it can build, in one sentence, or None. A start alone is looked at, never a running session."""
    points, git = rule(), Git(root)
    git("fetch", "--quiet", "--no-tags", "origin", "+refs/heads/main:" + MAIN)
    kept = lambda f: json.loads(git("show", "%s:%s" % (MAIN, f)))
    T, lacks = kept(points.LIST), []
    ids = points.named("%s\n%s" % (call.get("title") or "", call.get("prompt") or ""), T)
    at, held = points.where(T, kept(points.TRACK)) if ids else {}, {p["id"]: p for p in T["points"]}
    for i in ids:
        if i not in at:
            lacks.append("%s is not on main's list" % i)
        elif at[i][0] in points.FINISHED:
            lacks.append("%s is %s" % (i, "taken off the list by the owner" if at[i][0] == "out" else "finished"))
        elif not points.says_good(held[i]):
            lacks.append("%s does not say what good looks like (`good`)" % i)
        else:
            return None
    return "This worker's start names no point it can build (%s): name in its message or title one of main's %s that is not finished and says what good looks like, and start it again." % (
        "; ".join(lacks[:6]) + ("; and %d more" % (len(lacks) - 6) if len(lacks) > 6 else "") or "none is named", points.LIST)


class Git:
    """git in the session's own copy, all of it within SECONDS."""

    def __init__(self, root):
        self.root, self.end = str(root), time.monotonic() + SECONDS

    def __call__(self, *args, may_fail=False):
        env = dict(os.environ, GIT_TERMINAL_PROMPT="0", GIT_OPTIONAL_LOCKS="0")
        r = subprocess.run(["git", "-c", "core.quotepath=off"] + list(args), cwd=self.root, env=env, stdin=subprocess.DEVNULL,
                           stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                           timeout=min(FETCH if args[0] == "fetch" else SECONDS, max(1, self.end - time.monotonic())))
        if r.returncode and not may_fail:
            raise RuntimeError("git %s: %s" % (args[0], r.stderr.decode("utf-8", "replace").strip()[:200]))
        return None if r.returncode else r.stdout.decode("utf-8", "replace")


def section(text, title):
    """The words under a heading, to the next heading of its own level or above; None when it is not there."""
    m = re.search(r"(?mi)^(#{2,6})\s+(?:\d+\w*\.\s+)?%s\s*$" % re.escape(title), text)
    if not m:
        return None
    rest = text[m.end():]
    end = re.search(r"(?m)^#{1,%d}\s" % len(m.group(1)), rest)
    return rest[:end.start()] if end else rest


def signed(text, who):
    return bool(re.search(r"(?i)handed over by\W{1,4}%s\b" % re.escape(who), text))


def too_long(page):
    """The page over its length, in one sentence, or nothing."""
    lines = page.splitlines()
    over = ["%d lines (at most %d)" % (len(lines), LINES)] if len(lines) > LINES else []
    long = [i for i, l in enumerate(lines, 1) if len(l) > LINE]
    if long:
        first = sorted(sorted(long, key=lambda i: -len(lines[i - 1]))[:3])
        over.append("%d of its lines over %d characters (the longest: line %s)" % (len(long), LINE, ", ".join(map(str, first))))
    return ["%s is too long for the next coordinator to read whole: %s. Move what is over, word for word, into the history file and keep "
            "what is in force today." % (PAGE, "; ".join(over))] if over else []


def missing_on_page(page, git, me):
    """What the page and the history on origin/main do not hold yet, a line each."""
    who, long = one_step().coordinates(page), too_long(page)
    if not who:
        return long + ["%s does not say who coordinates: a line that begins \"**Coordinator:\" and holds the session (`session_...`)." % PAGE]
    out = long
    if me and me != who:
        out.append("%s names %s as the coordinator, and this session is %s: whoever hands over stands there first." % (PAGE, who, me))
    short = section(page, SECTION)
    if short is None:
        return out + ["%s has no section \"## %s\" (signed \"Handed over by `%s`\", naming the history file, with the headings %s)."
                      % (PAGE, SECTION, who, ", ".join('"%s"' % h for h in LISTS))]
    if not signed(short, who):
        out.append("The short list on %s is not of this handover: it does not say \"Handed over by `%s`\"." % (PAGE, who))
    files = sorted(set(re.findall(r"docs/history/handover-[\w.-]+?\.md", short)))
    if not files:
        out.append("The short list on %s names no history file (`docs/history/handover-<build>-<date>.md`)." % PAGE)
    else:
        texts = [t for t in (git("show", "%s:%s" % (MAIN, f), may_fail=True) for f in files) if t is not None]
        if not texts:
            out.append("The history file the page names is not on main: %s." % ", ".join(files))
        elif not any(signed(t, who) for t in texts):
            out.append("The history file the page names is not of this handover: %s does not say \"Handed over by `%s`\"." % (", ".join(files), who))
    for h in LISTS:
        words = section(short, h)
        if words is None:
            out.append("The short list on %s has no heading \"### %s\"." % (PAGE, h))
        elif not re.search(r"\w", re.sub(r"(?m)^\s*\(.*\)\s*$", "", words)):    # the skill's own "(each with ...)" is no entry
            out.append("Nothing stands under \"%s\" on %s (write \"None.\" when there is none)." % (h, PAGE))
    return out


def missing_here(git):
    """What this session still holds of the page, the list, the plan, the tracker and the history that main does not."""
    out = []
    dirty = [l[3:] for l in git("status", "--porcelain", "--untracked-files=all", "--", *KEPT).splitlines() if l.strip()]
    if dirty:
        out.append("Not committed in this session: %s." % ", ".join(dirty))
    behind = []
    for name in git("diff", "--name-only", "--no-renames", MAIN, "HEAD", "--", *KEPT).splitlines():
        blob = git("rev-parse", "--verify", "--quiet", "HEAD:" + name, may_fail=True)
        if not blob and git("log", "--diff-filter=D", "--format=%H", MAIN + "..HEAD", "--", name).strip():
            behind.append(name + " (deleted here)")
        # an older version of main's own is no work of this session: only one that never stood on main is
        if blob and blob.strip() not in git("log", "-m", "--format=", "--raw", "--no-abbrev", "--no-renames", MAIN, "--", name):
            behind.append(name)
    if behind:
        out.append("Committed in this session and not on main: %s (merge it; if it is merged, take main into this branch)." % ", ".join(behind))
    return out


def steps(root):
    """The skill's eight steps, as they stand there."""
    text = (root / SKILL).read_text(encoding="utf-8")
    m = re.search(r"(?ms)^1\. .*?(?=^## |\Z)", text)
    if not m:
        raise RuntimeError("no steps in " + SKILL)
    return m.group(0).strip()


def look(root):
    git = Git(root)
    git("fetch", "--quiet", "--no-tags", "origin", "+refs/heads/main:" + MAIN)
    page = git("show", "%s:%s" % (MAIN, PAGE), may_fail=True)
    out = missing_on_page(page, git, one_step().me()) if page else ["%s is not on main." % PAGE]
    out += missing_here(git)
    if not out:
        return None
    return ("The handover lock: this starts a new coordinator, and the handover is not on main yet. Missing:\n%s\n\n"
            "The eight steps (%s; open it, it names each line the lock reads):\n\n%s\n\n"
            "If what you start is no coordinator, give it its own role alone (%s) and start it again."
            % ("\n".join("- " + l for l in out), SKILL, steps(root), ", ".join(ROLES[1:])))


def arrive(root):
    """What the page leaves out, seen without anybody's word: a line each."""
    git = Git(root)
    git("fetch", "--quiet", "--no-tags", "origin", "+refs/heads/main:" + MAIN)
    page, out, n = git("show", "%s:%s" % (MAIN, PAGE), may_fail=True) or "", [], 1
    try:
        while True:
            r = subprocess.run(["gh", "api", "repos/{owner}/{repo}/pulls?state=open&per_page=100&page=%d" % n, "--jq",
                                ".[] | [(.number | tostring), .head.ref, .title] | @tsv"], cwd=str(root), stdin=subprocess.DEVNULL,
                               stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=20)
            if r.returncode:
                raise RuntimeError(r.stderr.decode("utf-8", "replace"))
            rows = r.stdout.decode("utf-8", "replace").splitlines()
            for number, branch, title in (l.split("\t", 2) for l in rows):
                if not re.search(r"#%s\b" % number, page) and not re.search(r"(?<![\w/.-])%s(?![\w/-])" % re.escape(branch), page):
                    out.append("Open and not on %s: #%s %s (%s)." % (PAGE, number, title, branch))
            if len(rows) < 100:
                break
            n += 1
    except Exception as e:
        out.append("The open pull requests could not be read (%s): compare them with %s by hand." % (" ".join(str(e).split())[:200], PAGE))
    last = git("log", "-1", "--format=%H", MAIN, "--", PAGE).strip()
    for l in git("log", "--first-parent", "--format=%h %s", "%s..%s" % (last, MAIN)).splitlines():
        out.append("Merged after %s last changed: %s." % (PAGE, l))
    return out


def on_arrival():
    """`--arrive`: what a new coordinator settles before it accepts, however it was started."""
    try:
        out = arrive(pathlib.Path(__file__).resolve().parents[2])
    except Exception as e:
        out = ["The arrival check could not look (%s: %s)." % (type(e).__name__, e)]
    print("\n".join(out) or "Every open pull request stands on %s, and nothing was merged after it last changed." % PAGE)
    return 1 if out else 0


def by_hand():
    """`--look`: the same look, for a start the hook cannot see (another account, a session whose copy has no hook yet)."""
    try:
        why = look(pathlib.Path(__file__).resolve().parents[2])
    except Exception as e:
        why = "The handover lock could not look (%s: %s)." % (type(e).__name__, e)
    print(why or "The handover is on main: the new coordinator can be started.")
    return 1 if why else 0


def answer(raw):
    """What the app is told about this call, or None: it goes ahead and nothing is said."""
    said = set()
    try:
        data = json.loads(raw)
        if not str(data["tool_name"]).endswith("create_session"):
            return None
        said = roles(data["tool_input"])
        root = pathlib.Path(os.environ.get("CLAUDE_PROJECT_DIR") or pathlib.Path(__file__).resolve().parents[2])
        if "coordinator" in said:
            why = look(root)
        elif not said:
            why = ("This start states no role: give it one as a tag, or as the first word of its title, and start it again (%s; a hunt "
                   "is a checker)." % ", ".join(ROLES))
        elif "worker" in said and not names_branch(data["tool_input"]):
            why = ("This worker's start names no worker's branch for its one task: name it as outcome_branch or in its message (claude/step-<name>, "
                   "or claude/da-, claude/s17-, claude/wk-, claude/hl) and start it again.")
        else:
            why = no_point(data["tool_input"], root) if "worker" in said else None
        return why and {"permissionDecision": "deny", "permissionDecisionReason": why}
    except Exception as e:
        fault = " ".join(("%s: %s" % (type(e).__name__, e)).split())[:300]
        return {"additionalContext": "The handover lock could not look (%s), so the start was let through: %s" % (fault, (
            "see yourself that its point stands on main's tests/points.json, is not finished and says what good looks like."
            if "worker" in said and "coordinator" not in said else "if this starts a new coordinator, check the steps of %s yourself." % SKILL))}


if __name__ == "__main__":
    if sys.argv[1:] in (["--look"], ["--arrive"]):
        sys.exit(by_hand() if sys.argv[1] == "--look" else on_arrival())
    said = answer(sys.stdin.buffer.read().decode("utf-8", "replace"))
    if said:
        print(json.dumps({"hookSpecificOutput": dict(said, hookEventName="PreToolUse")}))
