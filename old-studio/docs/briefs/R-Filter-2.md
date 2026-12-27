# R-Filter-2: a kind that stays, a rank month by month, a filter in a show (F492, F684, F742)

Written 27 December 2026 by the eighteenth coordinator (`session_01R7sWUK1PHjLKYqY82KaLGe`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observations 582, 587). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; the points in `tests/points.json`; `.claude/rules/filters.md`, `data-column.md`, `present.md` and `kpi.md` with the parts of their reference files they name; decisions 6137 and 6140; comment 8083991880 on #1339 (its number 8); `docs/history/check-f719-f757-2026-12-26.md` (F742). It starts once R-Total-1 and R-Filter-1 are on `main`.

## What is wrong today
1. **F492**: a kind chosen in Column kinds, then a Save in Edit and a newer file: the Save can forget the choice, the newer file reads the column as a grouping again, and a chart that adds it up loses its measure.
2. **F684**: a figure's own calculation Change on the month before (or a table's change) beside a filter of its own such as the 2 largest: the rank is taken over all that shows, not month by month as on the tile (what F626 leaves).
3. **F742**: in a show, a filter pressed on a step that has a view of its own, on to a step without one, and back: the press is gone (107,507 on the way, 478,696 after).

**Press each first.** What is right on `main` by now gets its press and nothing else.

## Done when
- **F492**: the kind chosen by hand stays through a Save, an Edit left without one, a renamed column, a reload, a newer file by hand and from a folder with autopilot, a second tab, a copy of the source; Undo takes it back. A column nobody chose for is read as on `main`. The choice for a calculated column (`look.tot`, R-Total-1) too.
- **F684**: every month is ranked by itself wherever the figure is drawn: the tile, its small lines, the table, the pivot table, a slide's chart, the downloaded page also after a press there. Worked out by hand first, with a member that is among the two largest in one month and not in the next: the month before is ranked by its own two largest, and the brief's builder says in the first message what the change then compares.
- **F742**: a step shows on the way back what it showed when it was left, also over two steps, over a slide between them and in the downloaded presentation; a press on a step without a view of its own as on `main`; the show ended and started again begins as it was kept, and nothing pressed in a show is written into the presentation.

## Take care
Decision 6137 lets a press made on the last steps go when one comes back from the next slide: that was decided on purpose and stays. The goal of a tile and `settle` in `templates/viewer.js` are R-Filter-1's.

If one of the three turns out larger than the other two together, say so at once: it is then cut off and the two go in first.

## How you work
- Branch `claude/step-r-filter-2` from `main`, on nothing that is not on `main`. Decisions 10239 to 10243, no other number. Other small steps run beside yours (`docs/handoff.md`, "The sessions that run"): each brief names its functions; a line in a function of theirs is asked for through the coordinator. Your first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched, and every check in `tests/` and `tools/` that names a function you changed or counts its callers: `check-namesdoors` caught R-Read-1 only in the group's run), side by side, never the whole suite, every finished point or the full walk: those are the reviewer's one run (`docs/briefs/ALONE.md`); the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
