# FF3: the line under a chart by quarter or year says the right per cent, of the figures its tile shows (F698, observation 553)

Written 26 December 2026 by the sixteenth coordinator (`session_01R7sWUMg147bMuMW9Tt6Awj`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's yes of that day (observation 556). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; `docs/history/audit-2026-12-26.md`, 1; `.claude/rules/kpi.md`; `templates/notice.js` whole and who asks it.

## What is wrong today
The example's dashboard Finance, "Revenue against budget, by quarter": its line says "Dec 26 jumped to 13.28M, 1190% above the average of the 23 months before". By the page's own rows it is 14.8%. `pick` in `templates/notice.js` hands `find` the months of each member; for a member made from the month (a quarter, a year) the months outside it stand as 0, and `find` counts each 0 as a month. There is no number on the list for it, and none is made: it is held by a check of yours.

**F698, the same line**: over a live tile kept under a filter, after a newer file, it says "Apr jumped to 1,000", which is of the whole data, while the tile shows 200.

## Done when
- **F698**: the line speaks of the figures the tile shows, under its own filter and the page's, also after a newer file, a reload and in a second tab; its press is kept in `tests/points.json`.
- The line says what a person works out from the chart's own rows, or nothing where nothing stands out. First write down what the line should compare on a chart by week, quarter and year (CP1b made these periods), by month of one year split by year, and on one by a name: one sentence each, sent with your first message.
- A month that has no row is not a month with 0: in every notice, average and "months before". A true 0 stays 0.
- The same line in the show, in the downloaded page and in French and Spanish.
- A check that goes through many charts (every form with a line, by day, week, month, quarter, year, by a name, one and several measures, filtered, with gaps) and compares every figure of every line with one worked out by a way of its own; red on `main`.

## Take care
Two measures (revenue against budget); per cents and averages; figures below zero; a first month; one month alone; the last month not finished; a filter that leaves few rows. The other lines that say "above" or "below" (ideas, the hint, a sticker, Against last year): look whether they share the fault; if they do, mend them by the same one rule, and if that is large, ask first.

## How you work
- Branch `claude/step-ff3` from `main`, on nothing that is not on `main`. Decisions 10199, no other number. Two other small steps run beside yours (FF1: which line holds the names; FF2: merged cells): a line in a file of theirs is asked for through the coordinator.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11; the press or check of your step, red on `main`; the walk's blocks and unit tests of what you touched, side by side, never the whole suite nor the full walk; the rule in full in its reference file and in one line in its rule file; Help in three languages where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points (observation 545). `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- Report in at most ten lines, what is broken, unfinished or not checked first.
Yours: `templates/notice.js` and the line where it is asked.
