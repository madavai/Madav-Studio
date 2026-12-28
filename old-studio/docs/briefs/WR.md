# WR: the working rules by role (the group brief)

Prepared on 22 December 2026 for the owner, in a chat outside the repository, from a read-only look at `main` at 66f9f5f.
Nothing is built until the owner says "start building" to the coordinator who runs it.
The coordinator gives the decision numbers and chooses the worker's model (documents and one test: a simple step).

## Why

The owner, 22 December 2026: "sometimes I'm lost and tired telling the agents to follow certain guidelines and structures."
And: "I don't want to tell this to every session. It should be part of the template itself."

What the look found: the working rules were written for one session talking to the owner. Today five kinds of session
load them (direct, coordinator, worker, capture, walkthrough), and each kind's real rules stand somewhere else:
a brief, a handoff file, a prompt the owner pastes. Six rules said two things at once.

## The owner's six answers (22 December 2026, selectable prompts, each with pros and cons)

| Rule | The owner's answer |
|---|---|
| Merging | By role: a direct session merges on the owner's word; a coordinator after its own review, without waiting; a worker never. |
| Who speaks to the owner | In a coordinated build, the coordinator only. A worker's question reaches the owner through it. |
| Publishing | The coordinator updates the one link after each merge. A worker never publishes. A direct session publishes its own build. |
| The full walk | Once when a section or round closes. Workers run the targeted checks only. A direct session once before it closes. |
| Pace | One observation at a time while capturing. Building runs in parallel, where files do not meet. |
| When a coordinator hands over | At 60% of its context window the status is brought fully up to date; at 70% it stops at the next clean point and hands over by itself (decision 5575; the owner was to be asked at first). |

## What the owner will see

Nothing changes in the app.

1. A new session of any account, told only "Take over as coordinator of the data build", names its role, reads the
   status file and says in a few lines where things stand. No pasted prompt.
2. A worker's report names its role. It offers the owner no prompt, publishes nothing and merges nothing.
3. In the repository: `AGENTS.md` at the root, and `CLAUDE.md` about 45 lines shorter.

## WR1. The rulebook in (one worker)

Build:

- **`AGENTS.md` at the root**: the text the owner approved, copied word for word (its draft is deleted: `AGENTS.md` is the only copy).
- **`CLAUDE.md`**: the section "How the owner works with Claude" is replaced by the line `@AGENTS.md` and a short block
  "This project's settings": how many workers at once (five), the rule for a worker's model, where the one link is
  written, and the status files (`docs/handoff.md`; for the data build `docs/handoff-data.md`).
- **The old section, word for word**, goes into a new reference file, `docs/reference/working.md`, so the guard's
  "nothing lost" holds without retiring a line.
- **`.claude/rules/checks.md`**, "Push and merge every finished build, without being asked": reworded to the rule by
  role (the first answer above). The old line goes into `tests/rules/retired.txt`.
- **`.claude/after-compact.md`**, step 1: where it names `CLAUDE.md`, "How the owner works with Claude", it names
  `AGENTS.md`, "Everyone" and the session's own role.
- **The skill `merge-and-report`**: its references to the old section's titles point to `AGENTS.md`
  ("Direct session", "Coordinator", "Worker").
- **`tests/test_rules.py`**: reads `AGENTS.md` together with the root; holds that `CLAUDE.md` has the line `@AGENTS.md`,
  that `AGENTS.md` stays at or under 120 lines, and that none of its lines is longer than 200 characters.

Checks: `python3 -m unittest tests.test_rules tests.test_names tests.test_oldnames`, then
`python3 -m unittest discover -s tests`. If the names check objects to a word of `AGENTS.md`, say so and ask; do not
reword the owner's text alone. Nothing changes under `templates/`, `engine/` or `site/`.

What not to do:

- No other rule file, no handoff file, no observations file.
- No rewording of the approved text. A rule that looks wrong goes to the coordinator as a question.

Who else is in these files: every session loads `CLAUDE.md`, and a running session reads the new text at its next
start or compaction. Both coordinators are told before the merge. The slides round in the other account cannot be
messaged: write a line for it where it reads.

## WR2. A status in place of a growing handoff (each coordinator, at its own next handover; no worker)

A worker never edits a handoff file, so each coordinator does this for its own file.

- **The status keeps only what is in force**: who coordinates, what is merged, what is running (session, branch,
  pull request), what waits for the owner, the questions waiting for their step. It is rewritten, never added to.
  Aim: under 150 lines.
- **Every older block moves, word for word, into `docs/history/`**, as `handover-section-17-part9.md` already is.
  The status names the file.
- **The owner's captured words** (D-1 to D-21 in `docs/handoff-data.md`): ask the owner, as a selectable prompt,
  whether they move to `docs/observations.md` and their step's brief, with the status keeping the number only.
- **"The prompt for the next coordinator" becomes one line**: "Take over as coordinator of the data build of Madav
  Studio." Its standing half is `AGENTS.md`, "Coordinator"; its changing half is the status.
- **`docs/briefs/DA.md`**, "How a worker works with the coordinator": one line on top says the standing rules are
  `AGENTS.md`, "Worker" and "Coordinator". What stays is the data build's own detail. Nothing is removed.
- **`.claude/after-compact.md`**: what each role reads again is brought to the shorter files.

## Later, a brief of its own (not part of WR)

The rule files: filed by subject in place of by step, one short line a rule, and the guard measuring size and not
only lines. Today `CLAUDE.md` stands at 150 of 150 lines with lines of up to 687 characters, `canvas.md` is 197
lines and 63 KB, and one file of `templates/shell/` loads ten rule files. No two rule files were found to contradict
each other, so this is shortening and re-filing, not correcting. It needs its own "start building".

## The report

What the owner can try (the two trials under "What the owner will see"), the checks run with their counts, what was
changed in shared files, and the limits.
