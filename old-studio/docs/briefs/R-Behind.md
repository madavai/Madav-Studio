# R-Behind: figures and titles that stay behind (F535, F531, F721)

Written 27 December 2026 by the eighteenth coordinator (`session_01R7sWUK1PHjLKYqY82KaLGe`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observations 582, 587). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; the points in `tests/points.json`; `docs/history/check-points-1-2026-12-26.md` ("The last word": F535, F531) and `docs/history/check-f719-f757-2026-12-26.md` (F721); comments 8058657006 on #1234 and 8083432263 on #1342; the rules on what a chart's title is and on the seam between a source and what draws on it (`.claude/rules/kpi.md`, `canvas.md`, `ingest.md`).

## What is wrong today
1. **F535**: a slide's chart made from a source of 250,000 rows; on the source Upload, a newer file, Replace the existing data, and at once to the presentation. The chart says 125,000 while the source already holds 250,000 for it, until the page is loaded again; nothing says so. A dashboard follows.
2. **F531**: a workbook of two sheets, the first with `Name, (empty), Units` over alma, x, 12 / bern, y, 20 / cork, z, 30; a chart "12 by alma" of a dashboard put on a slide; on the source, Row 1 pressed as the names. The dashboard says "Units by name", the slide's chart still "12 by alma" over the right figures (62).
3. **F721**: racing bars on a slide changed from one data source to another keep their first title: "Sales (EUR) · Shop" stands over 500, 300, 100, -50 of Profit by Region.

**Press each first.** What is right on `main` by now gets its press and nothing else.

## Done when
- **F535**: a slide's chart, a table linked to the source and a living block, on the open slide and in the strip's small pictures, take the new figures when the keeping has ended, without a reload and without a press; so do the show if it runs, and a second tab. While the keeping goes on the old figure may stand; what a dashboard says meanwhile, a slide says too.
- **F531**: a title the app made by itself follows the names its columns have now; one a person typed stays, also one typed the same as the app's own once. The hint, the axis and the words of the chart as well. By every way a name changes: another line of names, a column renamed, a newer file.
- **F721**: the title the app made follows the figures chosen, on every kind of living block and by every way they are changed (another source, another column, another member); one a person typed stays. Undo and Redo take the figures and the title in one step.
- The same after a Save, a reload, in the show, in the downloaded page and presentation. A slide kept by an older app opens as it was; its title follows only at the next change of its figures or names, and a title nobody can tell from a typed one stays.

## Hold it against ordinary slides
Before "ready": a family of slides made on `main` (charts, tables and blocks, with titles of the app and typed ones, titles emptied on purpose, a presentation in French) opened in your build: nothing moves until a figure or a name changes. A title a person typed is never changed, in none of them.

Not this step: how a figure is written (R-Drawn-1); a chart whose column has gone; the point's older titles of tiles on a dashboard, which follow already.

Yours: where a slide hears that a source has changed (`templates/shell/slides.js`, `documents.js`, `templates/editor/`), the title of a chart and of a living block on a slide. R-Read-1 (`pgTableAt` in `documents.js`), R-Form-1 (the sort) and R-Typed (the fields of a panel) run beside you.

## How you work
- Branch `claude/step-r-behind` from `main`, on nothing that is not on `main`. Decisions 10244 to 10247, no other number. Other small steps run beside yours (`docs/handoff.md`, "The sessions that run"): each brief names its functions; a line in a function of theirs is asked for through the coordinator. Your first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched, and every check in `tests/` and `tools/` that names a function you changed or counts its callers: `check-namesdoors` caught R-Read-1 only in the group's run), side by side, never the whole suite, every finished point or the full walk: those are the reviewer's one run (`docs/briefs/ALONE.md`); the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
