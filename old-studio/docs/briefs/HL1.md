# HL1: the handover lock (the worker's brief)

Written 25 December 2026 by the coordinator (`session_01R7sWUJxzv3SQJYGZJe99ac`). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). It changes how sessions work, not the app: `site/` stays as it is.

**Why.** The eighth coordinator handed over without reading the skill `handoff` and left out decisions, faults and the clean-up of the status page. The owner, 25 December 2026, 02:37 UTC: "Why did you miss reading the skill? How do I make sure this is not repeating with the next coordinate?" A lock was explained to him in plain words; to "Do you want me to ask the ninth coordinator to have this handover lock built?" he answered "Yes" (02:40 UTC). What he was told it cannot do: judge whether the lists are complete.

## First: does it work at all?
Find out in a cloud session, by trying it, whether a `PreToolUse` hook of `.claude/settings.json` fires on `mcp__claude-code-remote__create_session`, and whether a block reaches the model with its words. Try it with a hook that blocks a title made for the try, so that no session is started. If it does not fire, build nothing: write the coordinator what you saw and one other way.

## What is built
1. **The hook** in `.claude/settings.json` on that one tool, with a small script beside it (Python 3.8, standard library, or `sh`). It acts only when the session being started is a new coordinator (its title or its first message says that it takes over as coordinator, or its tags hold `coordinator`). A worker's, a reviewer's and a checker's start passes untouched and at once, also when its prompt names "your coordinator is session_...": this is the case that must never be stopped.
2. **It blocks a coordinator's start, saying why, unless on `origin/main`** (fetched by name, with a time limit): `docs/history/` holds the file of this handover; `docs/handoff.md` names that file; nothing of the page, the list or the tracker is uncommitted or unpushed in the session that hands over; and the page holds the short list: the sessions that run, the decisions taken for the owner since the last handover, the faults found since then. Say in the skill how the script tells "this handover" from the last one (a rule a script can hold, such as the page naming a history file that is newer than the last coordinator's entry).
3. **When it blocks it prints the eight steps** of `.claude/skills/handoff/SKILL.md`, read from that file, never a second copy.
4. **The skill `handoff`**: the short list is named there with its headings; and the new coordinator, before it accepts, compares the page with the open pull requests and with the reviewers' comments since the last handover, and names what is missing.
5. **A fault in the script never stops anybody**: whatever goes wrong inside it (no network, no git, input of another form) lets the start through with one line that says the lock could not look.

## Held by checks (`tests/`, in the unit suite)
A coordinator's start without the steps is blocked, with the reason and the eight steps; with them it passes; each missing thing alone blocks; a worker's, a reviewer's and a checker's start as this project writes them (take three real prompts' form) is never touched; broken input and a broken repository let it through. Each red without its part.

## Not yours
`AGENTS.md` and `CLAUDE.md`: a line that would have to change there is written to the coordinator, who asks the owner. The permission lists of `.claude/settings.json` stay as they are. No other hook.

Branch `claude/hl1`, from `main`. Decisions 10050 to 10054; the rule in one line in `.claude/rules/checks.md` and in full in `docs/reference/checks.md`. No Help entry (nothing a user of the app does). Before "ready": the checks above, `tests.test_rules`, `test_names`, `test_oldnames`, `test_adr`, and the whole unit suite once.

## Added by the owner before the merge (25 December 2026, 03:04 UTC); this wins over what stands above

> "Before HL1 merges, add four things. The template `madavai/madav-project-template` has working examples in `tools/handover-lock.mjs` and `tools/one-step.mjs`. 1. Don't guess a coordinator from its wording. Every new session must state its role, or it can't start. 2. Add the template's arrival check, which lists open pull requests missing from the status page. 3. One worker session, one task: refuse its commits after its task is merged or on another branch. Fit this to our branch names, and don't stop workers already running. 4. If I write to an old coordinator, it passes my words to the current one and changes nothing."

The examples are read, not copied line by line: this project's hooks are Python 3.8, standard library, and its page, its branches and its sessions are its own.

### 1. The role is stated, never guessed
- A start states its role **as a tag, or as the first word of its title**: coordinator, worker, reviewer, checker, capture, walkthrough. The message's wording is not looked at any more: every rule that reads it comes out of the lock, and its checks with it. `coordinator` beside another role's tag is a coordinator.
- A start that states none is refused, with one sentence that names the roles and how to give one. This includes a start that is plainly a worker's: it is started again with its tag.
- A worker's start names its branch (`outcome_branch`, or in its message) by the pattern of point 3, or is refused in one sentence.
- A fault inside the script still lets every start through with its one line.

### 2. The arrival check
`python3 .claude/hooks/handover_lock.py --arrive`: the open pull requests that `docs/handoff.md` on `origin/main` names neither by number nor by branch, and what merged after the page last changed. One line each; when the pull requests cannot be read it says so. The skill's part "When you are the new coordinator" begins with it, and keeps by hand what it cannot see: the reviewers' comments and the running sessions.

### 3. One worker session, one task
A second hook (`PreToolUse` on `Bash`), a script of its own beside the lock:
- **Which branch is a worker's**: `claude/da-*`, `claude/s17-*`, `claude/wk-*`, `claude/hl*` and from now on `claude/step-*`, written once and asked by both scripts. Never held: `claude/coordinator-*`, a capture branch (`claude/s17-capture-*`), a direct session's own branch (any other name), a detached head, a session that the page's line "**Coordinator: ..." names.
- The session's first commit (or push) on such a branch notes the branch and the time, in the working copy's own git folder. From then on a commit or a push is refused **on another branch** (also one the same command checks out or pushes to), and **once a pull request from its branch was merged after that note was written**. A merge from before does not count: here a branch is taken over by a second session, and a name may have been used before.
- **A worker that already runs is not stopped**: it gets this only when it takes `main` in, and then its note is written for the branch it is on, at that moment. Prove it on a copy of a branch as it stands tonight: take the lock in, commit, push (to an origin of your own), join `main` again: nothing refused.
- A scratch worktree or a scratch clone of the same session is not the session's work: nothing is refused there.
- The refusal says in two sentences what is wrong and that the coordinator is told: this session is finished, the next step needs a new worker session.
- It runs before every shell command: a command that is no commit and no push costs nothing but the start of the script (say how many milliseconds); the question to GitHub is asked only for a commit or a push of a session that is held, with a short time limit; whatever goes wrong lets the command through.

### 4. The owner writes to an old coordinator
In the skill `handoff`, step 7: after it has stopped, an old coordinator that the owner writes to changes nothing, sends his words, as he wrote them, to the current coordinator (the page's line names the session) and answers him with its link. The new coordinator's part says the other half: such words are the owner's, checked in the old session where something great hangs on them, and answered to him in the new one.

### Checks, numbers
Each of the four has checks that are red without it, in `tests/`, run as the app runs the scripts (JSON on the input, a stand-in for `gh`, small repositories of their own). Decisions 10050 to 10054, 10058 and 10059. `AGENTS.md` and `CLAUDE.md` stay untouched: his words here do not name them. The whole unit suite once on the last head; then a reviewer presses the whole of it.
