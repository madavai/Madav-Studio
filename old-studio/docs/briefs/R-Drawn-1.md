# R-Drawn-1: a figure is written as it is: its decimals, its sign, and nothing where there is nothing (F469, F709, F502)

Written 27 December 2026 by the eighteenth coordinator (`session_01R7sWUK1PHjLKYqY82KaLGe`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observations 582, 587). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; the points in `tests/points.json`; `.claude/rules/kpi.md` and `data-page.md` with the parts of their reference files on how a figure is written (HF9, F438, IN2, F306).

## What is wrong today
1. **F469**: a tile whose figure is 1.6 says 2. `plain` in `templates/exact.js` keeps decimals only under one.
2. **F709**: the window with the rows behind a figure writes an empty cell as 0 (`openLines` in `templates/views/lib/widgets/reading.js`: `num(m.val(m.add(undefined, r)))`). Not pressed on `main` yet: press it first.
3. **F502**: a workbook's money column in $, and a file whose figures are in € added to it: the added €30.00 is drawn $30.00.

## Done when
- **F469**: 1.6 is 1.6 on the tile, in the hint, in a table, on an axis's words, in the show, in the downloaded page and in what is copied. A figure is written with the decimals it needs to be true at its size and no more: say your rule first with a table of answers (0.04; 1.6; 12.35; 99.95; 100.4; 1,234.56; 1,970,651.37; -1.6; 2 as 2; a per cent; money; a format chosen by hand, which always wins). **Large figures stay as they are today**: 1,970,651 gains no decimals, no tile grows wider, no word is cut.
- **F709**: an empty cell stands empty in that window, a typed 0 is 0, a figure below zero stays; its foot adds up what is there; sort, filter, search and Download as Excel the same.
- **F502**: a row added keeps the sign its own cell has: €30.00 is drawn €30.00 beside $20.00, after Save, a reload and in the downloaded workbook. What is added up over two currencies is said as the app says it for a file that holds both from the start: the same rule, never a second one.

## Take care
F469 moves words all over the app: write down before you build which checks and presses expect a rounded figure, and name them to the coordinator at once if they are many. A choice made on a tile, the pivot's own form, Colour by value, the living blocks and the notes under charts ask the same rule or stay as they are, said why. A figure is only written otherwise, never counted otherwise. The page before the first screen has a ceiling.

Yours: `plain`, `shape` and who writes a figure with them (`templates/exact.js`, `templates/figs.js`, `templates/views/lib/widgets/figures.js`); `openLines`; for F502 the way rows are added and what a cell wears (`wears`, `signIn`, `coinIn` in `templates/ingest.js` and the Add of `templates/shell/documents.js`), never `anyRead` nor `headsOver`.

## How you work
- Branch `claude/step-r-drawn-1` from `main`, on nothing that is not on `main`. Decisions 10218 to 10221, no other number. Other small steps run beside yours (`docs/handoff.md`, "The sessions that run"): each brief names its functions; a line in a function of theirs is asked for through the coordinator. Your first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched), side by side, never the whole suite, every finished point or the full walk: those are the group's one run; the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
