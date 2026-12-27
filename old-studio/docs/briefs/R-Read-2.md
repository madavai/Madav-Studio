# R-Read-2: a sheet with titles and formulas, and a data source once misread (D93, F538)

Written 27 December 2026 by the eighteenth coordinator (`session_01R7sWUK1PHjLKYqY82KaLGe`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observations 582, 587). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; the points in `tests/points.json`; `docs/reference/ingest.md`, "The row of names of a file" and "A sheet that holds two tables"; `docs/history/check-points-1-2026-12-26.md` (D93, F537 with F538); comments 8099828682 on #1369 and 8102266274 on #1368. It starts once R-Read-1 is on `main`.

## What is wrong today
1. **D93**: the formulas are done and pressed. What was missing is the chart: a sheet with `Rate 2` or a title in rows 1 to 3, the names in row 5 (Item, Units, Price, Worth, Running) and beside the list two columns without a name (Biggest 180, Price of Ink 20). The first row of the list became the names, and a chart counted 9 units for 10. FF1 and R-Read-1 have changed this reader since: **press it first**; what is right now gets its press and nothing else.
2. **F538**: a source an older version read wrong (`Town,, / Oslo,A,1 / Rome,B,2 / Lima,C,4`: its names are Oslo, A, 1), and its next file with Bern, D, 8, where no word comes again. 3 rows and 14 for 4 rows and 15, by hand and from a folder with autopilot, and nothing is said. Where a word comes again it asks since FF1.

## Done when
- D93: the chart, the tile and the table over such a sheet count every row (10 units), after a Save, a reload, a newer file with one row more, in the downloaded page; Undo gives back what stood.
- F538: the names the source holds stand in the new file as a row of data, right under a line that may be the names: the window asks which line holds them, as for a new file; from a folder with autopilot the file waits. One press gives 4 rows and 15; a name given by hand, the source's own columns and its charts stay. The file after that is not asked again.
- **A source that was read right is never asked** and reads its next file as on `main`: this is the measure of the step.

## Hold it against a family of ordinary files
Before "ready", make a family and count it beside `main`, as a new source and as the next file: titles over names that are figures or years (30, 60, 90; 2025, 2026), names missing over one or two columns, a list whose first row comes again further down, one of one or two rows, a list sorted another way, a file without any names, a workbook with a title and notes beside the list. Right on `main` and wrong here: none.

**The press itself**: another line pressed as the names on the source's page (`pgNamesAt`) hands over bare figures, so $20.00, $10.50 and €30.00 come back as 60.5 (comment 8110553062 on #1411, find 1; R-Drawn-1 mended the same for the Save, `pgRetype`). Since F538 leads a person to that press, it keeps each figure's money as the Save does.

Not this step: D107 (R-Read-3); Add over a source once misread keeps its old rows as they were read (named, Replace puts it right); headings renamed in Edit beside a second table (8109240785).

Yours: `headsOver`, `turnedOf`, `placed`, `namesAt` and what they ask in `templates/ingest.js` (about 1700 to 1900); the question's place in `templates/shell/documents.js` (`brNames`). `tablesIn`, `cutTo` and `tableOf1` are R-Read-1's and stay as they are.

## How you work
- Branch `claude/step-r-read-2` from `main`, on nothing that is not on `main`. Decisions 10229 to 10231, no other number. Other small steps run beside yours (`docs/handoff.md`, "The sessions that run"): each brief names its functions; a line in a function of theirs is asked for through the coordinator. Your first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched, and every check in `tests/` and `tools/` that names a function you changed or counts its callers: `check-namesdoors` caught R-Read-1 only in the group's run), side by side, never the whole suite, every finished point or the full walk: those are the reviewer's one run (`docs/briefs/ALONE.md`); the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
