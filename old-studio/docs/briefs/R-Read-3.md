# R-Read-3: a list printed page by page (D107)

Written 27 December 2026 by the eighteenth coordinator (`session_01R7sWUK1PHjLKYqY82KaLGe`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observations 582, 587). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; the points in `tests/points.json`; `docs/reference/ingest.md`, "The row of names of a file", "A sheet that holds two tables" and what it says of title and total rows (`rowsOut`, `map.count`); `docs/briefs/WB1.md`. It starts once R-Read-1 is on `main`; if R-Read-2 is at work in the same reader, wait for it.

## What is wrong today
A list printed page by page holds its titles and its headings again on every page. They count as rows of data: a column of figures then holds words, and a chart shows a member called "Region".

## Done when
- **A row that says the whole line of names again, word for word, is no data.** It is left out of what charts count at once, the way title and total rows are, and the place that names those says how many ("2 lines that repeat the names"). One press counts them again, one more leaves them out.
- The title lines right above such a repeated heading, the same as those over the first one, go with it. A page's own subtotal or "Carried forward" follows the rule for totals as on `main`.
- The sheet stands as in the file, also in its download; the totals are then the list's own: three pages of `Region, Month, Qty` with 4, 4 and 2 rows give 10 rows and the sum worked out before.
- The same after a Save, a reload, a newer file with one page more, a folder with autopilot, on a dashboard, a slide and in the downloaded page; for a workbook and a text file.

## Hold it against a family of ordinary files
Before "ready", make a family and count it beside `main`: a row that holds one or some of the names only ("Other, , ", a member called as a column is), a list of one text column in which its own heading is a member, two tables one under the other with the same names (R-Read-1 decides those: say what you see before you build), sections each with its own title and the names again, names in another case or with spaces, a heading over two lines. Right on `main` and wrong here: none; a row that is not the whole line of names again is never left out.

Not this step: D93 and F538 (R-Read-2); headings that differ from page to page.

Yours: `rowsOut` and `map.count` in `templates/ingest.js`; the words that name what was left out, in the window New data source and on the source's page. `tablesIn` is R-Read-1's.

## How you work
- Branch `claude/step-r-read-3` from `main`, on nothing that is not on `main`. Decisions 10232 to 10234, no other number. Other small steps run beside yours (`docs/handoff.md`, "The sessions that run"): each brief names its functions; a line in a function of theirs is asked for through the coordinator. Your first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched, and every check in `tests/` and `tools/` that names a function you changed or counts its callers: `check-namesdoors` caught R-Read-1 only in the group's run), side by side, never the whole suite, every finished point or the full walk: those are the reviewer's one run (`docs/briefs/ALONE.md`); the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
