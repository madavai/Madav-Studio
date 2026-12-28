"""One worker session, one task (step HL1, decision 10059): a worker's commits and pushes stay on its one branch, until it is merged.

The app runs it before every shell command (.claude/settings.json, PreToolUse on Bash) with the call as JSON on its input. A command that
is no commit and no push ends at once. The session's first commit or push in its own copy of the repository says what it is, in a note in
that copy's git folder (NOTE):
- on a worker's branch (BRANCH) it is the worker of that branch. From then on a commit or a push is refused on any other branch, and
  once a pull request from its branch was merged after the note was written. A merge from before does not count: a branch is taken over
  by a second session here, and a worker that already runs when it gets this gets its note then.
- on any other branch (a coordinator's, a capture's, a direct session's) it is never held.
A commit is judged by the copy it is made in: one in a scratch worktree or a scratch clone is none of this session's. A push is judged by
where it goes: only one to the project's own origin counts, never one to a folder or to another repository. Never held either: a
detached head, a tag, and the session the status page names as coordinator. Whatever goes wrong in here lets the command through; it
always ends with 0. It is a reminder, not a wall: what it does not see stands in docs/reference/checks.md.
"""
import json
import os
import re
import sys

# A worker's branch. Written here alone: the handover lock asks it too, when a worker is started.
BRANCH = r"claude/(?:(?:da|wk|step)-|s17-(?!capture(?:-|$))|hl)[a-z0-9][\w.-]*"
NOTE = "madav-session"
PAGE = "docs/handoff.md"
ASK = 8     # seconds for the one question to GitHub
END = "Tell the coordinator that this session is finished and that the next step needs a new worker session; build nothing more here."


def is_workers(name):
    return bool(re.match(BRANCH + r"\Z", name or ""))


def me():
    """This session as the project writes it, or nothing."""
    m = re.match(r"(?:cse|session)_(\w+)\Z", os.environ.get("CLAUDE_CODE_REMOTE_SESSION_ID", ""))
    return "session_" + m.group(1) if m else ""


def coordinates(page):
    """The session the page's line "**Coordinator: ..." names, or nothing."""
    m = re.search(r"(?m)^\*\*Coordinator:.*?\b(session_\w+)", page or "")
    return m.group(1) if m else ""


def run(cwd, *args, **more):
    import subprocess
    r = subprocess.run(list(args), cwd=cwd, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                       env=dict(os.environ, GIT_OPTIONAL_LOCKS="0", GIT_TERMINAL_PROMPT="0"), timeout=more.get("timeout", 5))
    return r.stdout.decode("utf-8", "replace").strip() if r.returncode == 0 else None


# ---- what a command commits and pushes
def pieces(command):
    """The command as its simple commands (lists of words) and the signs between them."""
    import shlex
    text = command.replace("\\\n", " ")
    text = re.sub(r"(?ms)(<<-?[ \t]*(['\"]?)(\w+)\2[^\n]*\n).*?^[ \t]*\3[ \t]*$", r"\1", text)    # what a heredoc holds is no command
    text = re.sub(r"(?m)^[ \t]*#.*$", "", text)
    lex = shlex.shlex(text, posix=True, punctuation_chars=";&|()\n")
    lex.whitespace, lex.whitespace_split, lex.commenters = " \t\r", True, ""
    words = []
    for t in lex:
        if t and not t.strip(";&|()\n"):
            yield words
            yield t
            words = []
        else:
            words.append(t)
    yield words


FIRST = {"then", "do", "else", "if", "elif", "while", "until", "!", "{", "time", "command", "exec", "env", "nohup"}
TAKES = {"push": {"-o", "--push-option", "--receive-pack", "--exec", "--repo"}, "git": {"-c", "--namespace", "--config-env"}}


def places(command, cwd):
    """For each commit and push of the command: which it is, the folder it runs in, its copy's top, the branches it goes to (None: a
    detached head), and for a push where to."""
    known, stack, dirs, branch, before, tags = {}, [], [], {}, {}, set()

    def value(word):
        """The word with what this command and the shell know put in; None when that cannot be told from here."""
        word = re.sub(r"\$(?:\{(\w+)\}|(\w+))", lambda m: known.get(m.group(1) or m.group(2), os.environ.get(m.group(1) or m.group(2), "\0")), word)
        return None if re.search(r"[\0`$]", word) else os.path.expanduser(word)

    def within(where, word):
        word = value(word)
        return None if where is None or word is None else os.path.normpath(os.path.join(where, word))

    for p in pieces(command):
        if isinstance(p, str):
            for c in p:
                if c == "(":
                    stack.append(cwd)
                elif c == ")" and stack:
                    cwd = stack.pop()
            continue
        words = list(p)
        while words and (words[0] in FIRST or re.match(r"\w+=", words[0]) or words[0] == "timeout"):
            w = words.pop(0)
            if w == "timeout":
                while words and re.match(r"-|\d", words[0]):
                    words.pop(0)
            elif "=" in w:
                name, _, said = w.partition("=")
                said = value(said)
                known[name] = "\0" if said is None else said
        if words[:1] == ["export"]:
            for w in words[1:]:
                name, _, said = w.partition("=")
                known[name] = value(said) or "\0"
        if words[:1] == ["popd"] and dirs:
            cwd = dirs.pop()
        if words[:1] in (["cd"], ["pushd"]):
            to = [w for w in words[1:] if not re.match(r"-\w|--$", w)]
            if words[0] == "pushd":
                dirs.append(cwd)
            cwd = within(cwd, to[0] if to else "~")
        if not words or os.path.basename(words[0]) != "git":
            continue
        where, words = cwd, words[1:]
        while words and words[0].startswith("-"):
            w = words.pop(0)
            if w == "-C" and words:
                where = within(where, words.pop(0))
            elif w in TAKES["git"] and words:
                words.pop(0)
            elif re.match(r"--(?:git-dir|work-tree)", w):
                where = None
        if not words or where is None or not os.path.isdir(where):
            continue
        does, words = words[0], words[1:]
        if does == "tag":
            tags.update(w for w in words if not w.startswith("-"))
        top = run(where, "git", "rev-parse", "--show-toplevel") if does in ("checkout", "switch", "commit", "push") else None
        if not top:
            continue
        if top not in branch:
            branch[top] = run(where, "git", "symbolic-ref", "--short", "HEAD")
        if does in ("checkout", "switch"):
            to = goes_to(where, words, branch[top], value)
            if words[-1:] == ["-"]:
                to = before.get(top) or run(where, "git", "rev-parse", "--abbrev-ref", "@{-1}")
            before[top], branch[top] = branch[top], to
        elif does == "commit":
            yield does, where, top, [branch[top]], None
        elif does == "push":
            to, targets = pushed(where, words, branch[top], value, tags)
            yield does, where, top, targets, to


def goes_to(where, words, now, value):
    """The branch a checkout or a switch leads to; None for a detached head or one that cannot be told."""
    for i, w in enumerate(words):
        if re.match(r"-\w*[bBcC]$|--(?:create|force-create|orphan)$", w) and i + 1 < len(words):
            return value(words[i + 1])
    names = [w for w in words if not w.startswith("-")]
    if "--" in words or len(names) != 1:
        return now if names or "--" in words else (None if "--detach" in words else now)
    name = value(names[0])
    if name is None or "--detach" in words or "-d" in words:
        return None
    if "-t" in words or "--track" in words:
        return name.partition("/")[2]
    if any(run(where, "git", "rev-parse", "--verify", "--quiet", r + name) for r in ("refs/heads/", "refs/remotes/origin/")):
        return name
    return None if run(where, "git", "rev-parse", "--verify", "--quiet", name + "^{commit}") else now     # else it is a file


def pushed(where, words, now, value, tags):
    """Where a push goes (a remote's name or an address; None when it cannot be told), and the branches it writes there."""
    names, skip = [], False
    for w in words:
        if skip or w.startswith("-") or re.match(r"\d*[<>]", w):
            skip = not skip and (w in TAKES["push"] or bool(re.match(r"\d*(?:>>?|<)$", w)))
            continue
        names.append(value(w))
    if not names:
        names = [run(where, "git", "config", "branch.%s.remote" % now) or "origin"]
    if names[1:2] == ["tag"]:
        return names[0], []
    out = []
    for ref in names[1:]:
        source, _, to = (ref or "").lstrip("+").rpartition(":")
        source = source or to
        tag = source in tags or (run(where, "git", "rev-parse", "--verify", "--quiet", "refs/tags/" + source)
                                 and not run(where, "git", "rev-parse", "--verify", "--quiet", "refs/heads/" + source))
        if ref and not to.startswith("refs/tags/") and not tag:
            to = re.sub(r"^refs/heads/", "", to)
            out.append(now if to in ("HEAD", "@") else to)
    return names[0], out if names[1:] or "--tags" in words else [now]


def is_origin(own, where, to):
    """Whether a push from `where` to this remote or address goes to the project's own origin."""
    def plain(address, folder):
        here = os.path.join(folder, re.sub(r"^file://", "", address))
        if os.path.isdir(here):
            return os.path.realpath(here)
        return re.sub(r"(?:\.git)?/*$", "", re.sub(r"^(?:\w+://)?(?:[^@/]+@)?([^/:]+):?/?", r"\1/", address)).lower()
    home, away = run(own, "git", "remote", "get-url", "--push", "origin"), to and (run(where, "git", "remote", "get-url", "--push", to) or to)
    return bool(home and away) and plain(home, own) == plain(away, where)


# ---- the rule
def merged_since(top, branch, since):
    """The number of a pull request from this branch that was merged after `since` (a time as GitHub writes it), or nothing."""
    said = run(top, "gh", "api", "repos/{owner}/{repo}/pulls?state=closed&per_page=100&head={owner}:" + branch, "--jq",
               ".[] | select(.merged_at != null) | \"\\(.number) \\(.merged_at)\"", timeout=ASK)
    late = [l.split() for l in (said or "").splitlines() if len(l.split()) == 2 and l.split()[1] > since]
    return late[-1][0] if late else None


def refusal(command, cwd, own):
    """Why this command is refused, or None. `own`: the session's own copy of the repository."""
    if not re.search(r"\bgit\b", command) or not re.search(r"\b(?:commit|push)\b", command):
        return None
    import time
    for does, where, top, targets, to in places(command, cwd):
        targets = [t for t in targets if t]
        if not targets or not (os.path.realpath(top) == os.path.realpath(own) if does == "commit" else is_origin(own, where, to)):
            continue
        note = os.path.join(own, run(own, "git", "rev-parse", "--git-path", NOTE))
        mine = None
        if os.path.exists(note):
            with open(note, encoding="utf-8") as f:
                mine = json.load(f)
        if not mine or mine["session"] != me():
            mine = {"session": me(), "branch": targets[0] if is_workers(targets[0]) else "",
                    "since": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}
            with open(note, "w", encoding="utf-8") as f:
                json.dump(mine, f)
        if not mine["branch"]:
            return None
        if me():
            pages = [run(own, "git", "show", "refs/remotes/origin/main:" + PAGE)]
            if os.path.exists(os.path.join(own, PAGE)):
                with open(os.path.join(own, PAGE), encoding="utf-8") as f:
                    pages.append(f.read())
            if me() in [coordinates(p) for p in pages]:
                return None
        other = [t for t in targets if t != mine["branch"]]
        if other:
            return "This session works on %s: commit and push there; another step needs a new worker session. (This would go to %s.)" % (
                mine["branch"], other[0])
        number = merged_since(own, mine["branch"], mine["since"])
        if number:
            return "The task of this session is merged (%s, #%s). %s" % (mine["branch"], number, END)
    return None


def main():
    try:
        data = json.loads(sys.stdin.buffer.read().decode("utf-8", "replace"))
        call, own = data["tool_input"], os.environ.get("CLAUDE_PROJECT_DIR")
        if data["tool_name"] != "Bash" or call.get("_host") or not own:
            return
        why = refusal(call["command"], data.get("cwd") or own, own)
    except Exception:
        return      # it could not look: the command goes through
    if why:
        print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": "deny", "permissionDecisionReason": why}}))


if __name__ == "__main__":
    main()
