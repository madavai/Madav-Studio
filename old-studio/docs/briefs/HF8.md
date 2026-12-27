# HF8: Save and Copy of a large data source are quick, and say how far they are (the worker's brief)

Written 24 December 2026 by the coordinator (`session_01R7sWUJxzv3SQJYGZJe99ac`). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it. It is the owner's own find of tonight and merges with the fixes that come first.

**The owner (24 December 2026, 23:25 UTC, his screenshot: the window Copy a data source on his source Sales, 93,781 rows)**: "DTCKit can't make a copy. It's not fast. It takes some time." and "put that in one of your bug fixes". Then: Save on the same data source is slow too.

## Read, in this order
`AGENTS.md`, `CLAUDE.md`; `docs/handoff.md`, sections 3 and 6 (never edit it); `docs/briefs/dive/done.md` whole; `docs/briefs/TEN.md`, "How every one of the ten works" (it holds for you, with this session as the coordinator); `docs/briefs/REVIEW.md` (how your step is reviewed; point 8, the Help); the two points in `tests/points.json`; `.claude/rules/data.md`, `data-page.md`, `data-sheet.md`, `data-make.md`, `workspace.md` and the parts of their references you change; `tests/test_budgets.py` (how a time or a size is held).

## The two points
| Point | Today | Done when |
|---|---|---|
| **F455** | Copy a data source (the window Copy a data source, A free sheet, Make the copy) on a source of 93,781 rows: the copy is not made at once, and to him it seems it cannot be made | The copy is there quickly; while it is made the window says so and how far it is; it never seems to hang; it always ends with the copy or with a word why not. Every kind of copy the window offers |
| **F456** | Save on a data source of 93,781 rows takes a long time | Save is done quickly; while it works the page says so and stays usable (typing, scrolling); it never seems to hang |

## First find out, and tell the coordinator before you mend
Make a source of 93,781 rows by about 20 columns of your own (figures, words, dates, some formulas, a per cent; never the owner's file) and one of 250,000. Measure on `main`, in a browser at normal speed and with the processor slowed four times: the time of Save and of each kind of copy, how long the page does not answer (the longest task), and **where the time goes** (reading the sheet, working formulas out, making the record, the browser's store, the shared store, what draws on the source afterwards). Write that table to the coordinator in at most ten lines, with what you will mend. The cause is mended where it lives; a turning sign over a page that still stands still is not a mend.

## Hold with care
- **Nothing is lost and no figure changes**: a Save or a copy that is quicker writes cell for cell what `main` writes (compare the record before and after, on your sources and on the twelve of `tests/workbooks/`); Save shut half way (the tab closed, a reload) leaves the old record whole, never half a new one. HF5 (#1203: a Save never keeps a cut sheet) and HF4 (#1204) work in the same place tonight: take `main` in after each of their merges and look for your names.
- **A number holds it**: a budget in `tests/test_budgets.py` for Save and for a copy of 93,781 rows, red on `main` and green on your head; say the figures before and after in the pull request.
- Earlier versions, the bin, what reads the source (a dashboard's chart, a slide's table, a formula of another tab), Undo after Save: as on `main`.
- Others in your files tonight: MN1b (#1162), OE1c (#1159), WB1b (#1158) in `templates/shell/documents.js`, `templates/formula.js`, `templates/ingest.js`. Keep your change in parts of its own.

## Your branch and numbers
Branch `claude/da-hf8`, from `main`. Decisions 10010 to 10019. Nothing from outside; no other program's code, look or words.

## Report
Say the step back first, with the table of where the time goes. A draft pull request from the first push with "Where this stands". Each point gets a press kept for good, red on `main` and green on your head (of `tests/points.json` you write your points' `press` alone). Before "ready": the ten things of `done.md`, point 11, the walk's blocks of every file touched, the whole unit suite with the budgets once on the last head (a fix of this kind waits for it), the Help's entry or its reason in `tests/help_steps.json`, how the owner can check each point in the app's own button names. Never the full walk. A reviewer that did not build it presses both points; your session ends at the merge.
