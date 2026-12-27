# WK-C: the full walk's checks that are behind the app (F357 to F387, F512, F544)

Written 25 December 2026 by the coordinator (`session_01R7sWUNDvgXoFuxyDpivLBa`). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Why.** The full walk of 24 December found 37 blocks red because the check is behind, not the app (`docs/briefs/walk-1-found.md`). As long as they are red, nobody sees a true fault among them. The owner, 24 December 2026: "After the full walk, one point for each that is still red, saying whether the check or the app is wrong. Good: all green."

## Read, in this order
`AGENTS.md`, `CLAUDE.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/TEN.md`, "How every one of the ten works" (it holds for you, with the session above as the coordinator); `docs/briefs/walk-1-found.md` whole; `.claude/rules/checks.md`; the points F357 to F387, F512 and F544 in `tests/points.json`; `docs/handoff.md`, section 7 (never edit it).

## The step
For each red block, on today's `main`:
1. **Run it alone** (`node tools/check-block.js`). Green by now: say since when, if a merge tells it, and go on.
2. **Press the thing by hand** in the built page, with a real mouse and real keys, the answer worked out beforehand. All of them, those marked "Read" in the report first: there nobody has pressed yet.
3. **The app is right**: bring the check up to what the app rightly does. Never loosened: it asks as much as before, of the new place, the new number, the new words. Show it red once: break in a copy what it guards.
4. **The app is wrong**: leave the check red and mend nothing in the app. Name it in the pull request with its steps, and tell the coordinator: it gets a number.
5. Where a block stopped half way, what stands after the stop was never seen: run it to its end and treat what comes in the same way.

F512 names S13a, S13c, N15a and N15b; F544 names "A slide's change touches one thing" and the slides from before the canvas (the reviewer of #1228 named the block "Slides from before the canvas", comment 8058273211): find the block by its words. "The right panel tidied" (F374) is the least sure: the table's rows have no name at the left; `.claude/rules/ui.md`, "The right panel", says which rule holds for a table's panel since PV1.

Three small ones with them, since they are the same work: F513 (two quick taps under load), F491 (a test that checks nothing), F548 (the press of D78 under load). Never a longer wait where a sign can be waited for.

## Done when
- Every block of the report, of F512 and F544 is green alone, twice, and green beside three others; or stands named as the app's, with its steps.
- No check asks less than before: a table in the pull request, a row a block: what it asked, what it asks now, what was pressed by hand, what turned it red.
- No file of the app is changed: `templates/`, `engine/`, `functions/` and `site/` are as on `main`.

## Your branch, files and numbers
Branch `claude/wk-c`, from `main`. Your files: `tools/check-served.js`, `tools/walk-app.json`, `tools/check-*.mjs` where a block names one, `tests/messy.py`, `tools/habits.js` or the file the habit stands in, and the `press` lines of F357 to F387, F491, F512, F513, F544 and F548 in `tests/points.json`. **Other steps add blocks of their own to `tools/check-served.js` all day**: change only the lines of your blocks, take `main` in after each merge, and never move or rename a block. `docs/points.md` stays as `main` has it. Decisions, if any: 10077 to 10079.

## Report
Say the step back first, in at most ten lines (`send_message` to the session above). A draft pull request from the first push, with "Where this stands"; push after every five blocks. If it proves too large, say so early: the first twenty merge by themselves, the rest gets a session of its own. Never the full walk. A reviewer that did not build it breaks what the checks guard and looks that they turn red.
