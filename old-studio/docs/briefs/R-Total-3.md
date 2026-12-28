# R-Total-3: totals of divided and joined rates (F421, F325)

Written 27 December 2026 by the twentieth coordinator (`session_01R7sWUNcfQnxQy7o6wDPWsC`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observations 582, 587). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md` and `ALONE.md`; the points in `tests/points.json`; `docs/reference/data-column.md`, "A column of your own is added up or averaged as you say" (10205, 10206) and "A total says how it is made" (10235 to 10238); `docs/reference/kpi.md`, 9906 and 9907; `docs/reference/data-page.md` on joining. It starts once R-Total-2 is on `main`.

## What is wrong today
1. **F421**: a column of one's own, Sales divided by Units: its total adds the rows' prices up. 100/10 and 100/50 say 12; the price of all is 200/60, 3.33. Under the name of a rate ("Margin %") it is averaged instead: closer, and still not the margin of the whole.
2. **F325**: a rate that comes from a joined data source looks added up (read in the code, never pressed), while in its own source it is averaged.

**Press each first**, on `main` with R-Total-2 in it. What is right by now gets its press and nothing else.

## Done when
- **F421**: where nobody chose a Kind, the total of a column whose formula is one figure divided by another is the total of the first divided by the total of the second, over the rows that are counted there: the Total row, the line under the sheet, a group's line, a filter, a tile by a member or by month, a table tile, the pivot table, a figure, a slide's chart and table, a downloaded page also after a press there, the downloaded workbook with a formula that works it out again.
- **Which columns**: one division whose two sides are each a figure that adds up (a column of the file, or of one's own that adds up), with or without a plain number beside it (times 100, less a constant is no such column). Everything else (a rate less a rate, a rank, a running total, two divisions, a rate divided by something) stays to the letter as on `main`. Say in your first message which formulas you count as "one division", with twenty examples on both sides.
- **A Kind chosen by hand wins**, added up or averaged, as today; the way back to "divided" is there too (recommended: a third tile in the column's Kind, shown for such a column alone; it goes to the owner's list "To review").
- **The word beside the total** says it, by the one rule of `PORTAL.howmade` (a third word beside average and sum, short, in three languages; the word, its short form, its sign).
- **F325**: a joined column says what its own source says of it: averaged where it is averaged there, a Kind chosen there included, and it follows when that is changed. A joined column that is a division there and whose two sides are not joined is averaged, and says so.
- Rows with an empty cell or a nought below the line: they give no value of their own; name in the rule whether they count in the two totals (recommended: a row counts in both or in neither, so the total is the total of the prices one sees), and hold it everywhere the same.
- **Totals that stand change with this** where a divided column was added up: that is the point. The word beside it says how it is made from now on, and Undo of a Kind chosen gives back the old way. Name in the pull request every place where a kept slide or dashboard now says another figure.

Not this step: a formula written in a cell (a sheet's own cells keep their own Total row formulas as typed); how a total is chosen for a file's column (R-Total-1, R-Total-2).

## The proof, made for good
Seven steps of this round went back two to five times, each time for a fault one act beside the point. So: ONE rule in one sentence before the first line of code; and a proof that **counts through** every short order of acts (up to three) on a handful of small sheets, each beside the plain answer worked out from the rows, and beside `main` wherever nobody touched what this step is for. About a minute in the suite, the longer part once by hand. Red on `main` for the points, green on your head.

## How you work
- Branch `claude/step-r-total-3` from `main`, on nothing that is not on `main`. Decisions 10262 to 10264, no other number. Other small steps run beside yours (`docs/handoff.md`, "The sessions that run"): each brief names its functions; a line in a function of theirs is asked for through the coordinator. Your first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched, and every check in `tests/` and `tools/` that names a function you changed or counts its callers: `check-namesdoors` caught R-Read-1 only in the group's run), side by side, never the whole suite, every finished point or the full walk: those are the reviewer's one run (`docs/briefs/ALONE.md`); the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
