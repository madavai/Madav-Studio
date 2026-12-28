# FULL1: the full test of the whole app, once, on `main` (27 December 2026)

Written by the twenty-first coordinator, `session_01R7sWUJf2gAAVC956cffUj7` (look at the line "Coordinator" of `docs/handoff.md` on `main` before you report). The owner, asked whether to run it now: **"Run the full test now"** (observations 600 and 601). He wants to know whether the app works end to end: the single parts, the parts together, the whole app. Five sessions side by side, each on its own machine; your message names your part. You are a **walkthrough session** with a coordinator (`AGENTS.md`: "Everyone" and "Walkthrough session"): you test and report, you mend nothing, you never speak to the owner.

## The head
`main` at fbae6419 or later; its code is 010c35e0 (R-Behind, R-Form-2, R-Read-1 with its second part, R-Filter-3 and R-Twice of today are in it). It stands still while you test: nothing is being built. First: `python3 -m engine build` must equal the committed `site/`, `python3 -m engine build --test`, `python3 tools/tokens.py --check`; after `npm ci`.

## The five parts
| Part | What | How |
|---|---|---|
| **A. The single parts** | the whole unit suite, every file of `tests/test_*.py` | in parts side by side (at most four processes); `test_budgets` alone at the end; `node tools/check-start.js` (the empty start) after that |
| **B. The parts together, first half** | every point of `tests/points.json` that has a `press`, those at the odd places of that order (the 1st, 3rd, 5th ...) | `node tools/points.js <ids>`, some 20 ids a run, at most four runs at once |
| **C. The parts together, second half** | the same, those at the even places | the same |
| **D. The whole app, first half** | the walk `tools/check-served.js`: every block whose header line stands before line 23744 | each block in a process of its own, as `docs/briefs/walk-1-found.md` says ("How it was run") and `tools/check-block.js` cuts them; at most four at once |
| **E. The whole app, second half** | the blocks from line 23744 on | the same |

## A red one
1. **Alone once more**, nothing beside it. Green then: "load".
2. Still red: is it named in `docs/handoff.md`, section 7 ("Known to be red")? Then the same lines as there: "known". Other lines: go on.
3. **Not known: does it stand on d4bbdfdc**, `main` before today's five steps (a worktree of its own, built there)? Red there with the same line: "older". Green there: "today", and name the step (`git log d4bbdfdc..origin/main -- templates engine tools tests`).
4. **Is the check behind, or is the app wrong?** Press the thing itself in the built page with a real mouse and real keys, the answer worked out beforehand. What a person sees decides, never the check's words. An unfinished point (its `state` is `open`, or its F-number is on `docs/plan-next.md`) that is red is no find: count it as "not finished".
5. Of what is wrong in the app say how bad: lost work | a wrong figure kept | a wrong figure on the screen | broken | looks wrong; and how often a person would meet it (every day, every week, rarely).

## What you never do
Mend, change a check, publish, merge, edit `docs/handoff.md`, `tests/points.json`, the tracker's files or the observations; start another session. No new point is numbered (observation 545). No model name in a commit or a file, no real name of a file of the owner's.

## The report
One comment in the pull request the coordinator names, or, where your message names none, a file of your own `docs/briefs/full-1-<a, b, c, d or e>.md` on a branch of your own in a draft pull request: the counts (run, green, load, known, older, today, not finished), then one table, a row a red one that is not load: its name | known, older or today | **the check or the app** | what a person sees, with its steps | how bad, how often | the file a mend would touch. Then what you could not check, plainly. Push after each hour's work, so that a stop loses nothing.

To the coordinator (`send_message`): at once, in three lines, anything that is **the app's and lost work or a wrong figure of every day**. At the end at most ten lines: the counts, how many are the app's, the worst three, what was not checked. Then end your turn.
