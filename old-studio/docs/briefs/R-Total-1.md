# R-Total-1: you choose whether a column of your own is added up or averaged (F458, F444)

Written 26 December 2026 by the eighteenth coordinator (`session_01R7sWUK1PHjLKYqY82KaLGe`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observation 582). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; the points in `tests/points.json`; `.claude/rules/data-column.md`, `data-make.md` and `data-sheet.md` with their reference files; the rule RF2 wrote (`isRate` in `templates/sources.js`, `rated` in `templates/ingest.js`, decisions 9903 to 9909).

## What is wrong today
1. A calculated column "Share %" with 50, 30, 20 says 33.33 as its total, and nothing lets a person say that it is added up: a file's columns have a Kind, a calculated one has none (F458).
2. A table typed on a slide or a dashboard has no Kind for its columns either (F444).

## Done when
- **A calculated column has the same Kind as a file's**: in its card and in the window Column kinds, Figure, added up or Figure, averaged. Share % set to added up says 100; averaged 33.33. With the 20 filtered away: 80 and 40.
- **A column of a table typed on a slide or a dashboard** the same, in its own card. The same three figures give the same two answers.
- The choice holds everywhere the figure is drawn, each figure worked out before: the total row, the line under the sheet, a group's subtotal, a dashboard's tile and table, the pivot table, a chart on a slide, the downloaded page also after a filter pressed there, the downloaded workbook (SUM or AVERAGE, worked out again).
- It is kept through Save, a reload, a newer file, a rename, a change of its formula that still gives figures, a copy of the source, and a second tab. Undo and Redo, one step each.
- **Where nobody chose, nothing moves**: every column reads as on `main` today.

## Take care
A column of your own that reads another one of your own (`isRate` asks it); a column written as a per cent; one that gives words (no such choice); two sources joined; a chart made before the choice; what is kept is a value, cleaned by the one rule wherever it is shared.

Not this step: F459 and F481 (the same column typed and from a file), F421 and F325 (a divided and a joined rate). They follow as R-Total-2 and R-Total-3; leave your rule ready for them.

Yours: `isRate`, `derive`, `KINDS` and the column's kind in `templates/sources.js` (about 386 to 470; the formulas from 1587 on are R-Form-1's; you own the file where the two meet); the column's card in `templates/views/data.js` (about 378 to 412 and 496 to 506); in `templates/shell/documents.js` `tbAverages` and the window Column kinds (about 1518 and 1655 to 1726); the card of a table on a slide and a dashboard.

## How you work
- Branch `claude/step-r-total-1` from `main`, on nothing that is not on `main`. Decisions 10205 to 10209, no other number. Three other small steps run beside yours (R-Read-1, R-Total-1, R-Form-1, R-Filter-1 without your own): each brief names its functions; a line in a function of theirs is asked for through the coordinator, the first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched), side by side, never the whole suite, every finished point or the full walk: those are the group's one run; the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
