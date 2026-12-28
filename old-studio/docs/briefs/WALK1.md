# WALK1: the full walk, once, on `main` (the walkthrough session's brief)

Written 24 December 2026 by the coordinator (`session_01R7sWUM4pTMJRp7fw5Tcvho`). You are the **walkthrough session** (`AGENTS.md`: "Everyone" and "Walkthrough session"); you have a coordinator, so you report to it and mend nothing. The owner sees your session on his screen and reads none of it: write there as little as you can.

**The owner (24 December 2026)**: "The full walk: yes, once, on `main`". "Start with the full walk, once, on main." And of the blocks named in `docs/handoff.md`, "Known to fail on main": "After the full walk, one point for each that is still red, saying whether the check or the app is wrong. Good: all green."

## What you do
1. **The head**: `main` as it stands when you start; write its commit into your report. Branch `claude/walk-1`; open a draft pull request with your report as soon as it has its first lines, and push after each part below, so that a stop loses nothing.
2. **Build and the quick guards**: `python3 -m engine build` (the committed `site/` must equal it), `python3 -m engine build --test`, `python3 tools/tokens.py --check`.
3. **Every unit test**: in four groups side by side (`units.sh` of `docs/briefs/data-coordinator-scripts.md`; the two browser ones each apart). Known red: `tests.test_workbook` (F314, hours); `tests.test_points` can fail under load: run a red module alone before you believe it.
4. **The two walks**, each with its own `TMPDIR` (the skill `full-walk`, point 3), after the unit suite, never beside it: `node tools/check-served.js` (the page with every page on the test company) and `node tools/check-start.js` (the empty start). About 25 to 30 minutes each. At most four processes at once on this machine.
5. **The published copy is not walked**: the owner's link is https://dtckit.pages.dev, behind its sign-in; no session can read it, and no artifact is published any more. Say so in the report; it serves what the host builds from `main`.
6. **Every block with a red check, run alone once more** (`node tools/check-block.js`, `blocks.sh`). Green alone: say "red under load only". Still red: find out **whether the check is behind or the app is wrong**. Press the thing by hand in the built page (a real mouse and real keys, the answer worked out beforehand), and keep what proves it: the values read, or a picture in your scratchpad named in the report. Begin with the ones `docs/handoff.md` names: "The right panel tidied", "DT1: a design theme's rail", "Design themes", "Older sources", U15d, TE2f's large sheet, "DA4g2" (red one time in six: run it six times), S14b, S6, SP3's block.
7. **Light, dark and a phone at 390** are in the walk; where a block is red only in one of them, say which.

## What you never do
- No product code and no check is changed, also not a check that is plainly behind: that is a worker's step. Nothing is published. Nothing runs on GitHub's machines: no workflow is started.
- You edit one file, your report. Never `docs/handoff.md`, `docs/handoff-data.md`, `tests/points.json`, the tracker's files or the observations.
- No model names in a commit, a pull request or a file. No brand names (`.claude/rules/everywhere.md`).

## The report: `docs/briefs/walk-1-found.md`
- The head, and the counts: unit tests run and failed; the page's walk, checks right and red; the empty start, right and red.
- One table, a row a red block or test: its name | checks red | alone: red or green | **the check's or the app's** | what a person sees (where it is the app's), with the steps to see it | what proves it | the files a mend would touch (so the mends can be cut into steps whose files do not meet).
- What you could not check, said plainly.

## How it ends
Mark the pull request ready and send the coordinator at most ten lines (`send_message` to `session_01R7sWUM4pTMJRp7fw5Tcvho`): the head, the three counts, how many blocks are the check's and how many the app's, the worst three by name, what was not checked. Send a line earlier only if you are blocked. The coordinator puts each row on the list (from F318) and hands the mends to workers; your session ends when your report is merged.
