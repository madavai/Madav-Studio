# R-Filter-1: tiles that count the wrong part of the data (F479, F638, F670)

Written 26 December 2026 by the eighteenth coordinator (`session_01R7sWUK1PHjLKYqY82KaLGe`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observation 582). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; the points in `tests/points.json`; `.claude/rules/filters.md` and `kpi.md` with the parts of their reference files on what you touch; the comments 8073478059 on #1288 (F638) and 8076611621 on #1315, item 8 (F670).

## What is wrong today
1. **F479**: a chart that steers the page: the pointer moved off it quickly, or a finger lifted at 390, and five tiles stay on that one month (4 of 4 quick moves).
2. **F638**: a tile leaves out a member its data does not have (a newer file without it; 0.25 left out, used on a source that says 25%). The table shows all 1,111 and says nothing. A tile's own filter does say "not in this data".
3. **F670**: a goal of last year, October and November pressed, a shop with nothing in October 2026: it is held against November 2025 alone, 636, where both months gave 1,503.

## Done when
- **F479**: however quickly the pointer leaves (in one move, out of the window, onto a menu, by a finger lifted, by a scroll under it), every tile is back at its whole figure within half a second. A slow move over the chart still steers as today, also after the page was drawn again under the pointer.
- **F638**: the tile says how many values it leaves out are not in this data, in the filter's own words and place, in three languages; its figure is the one of the rows it holds. No kept name is read as another one. A member that is back in a later file is left out again.
- **F670**: the goal is of the months pressed: 1,503. Where last year itself lacks one of them, the tile says which. With no month pressed everything stays as on `main`, the unfinished last month too.
- The same in the show, in the downloaded page after a press there, and after a reload.

## Take care
Several charts that steer; a steering chart taken away while it steers; a tile with a filter of its own; a goal by a column and a typed one (unchanged); a year to date; a month pressed that neither year holds; a dashboard with two sources; the size of the page before the first screen (`docs/briefs/dive/scripts/size.py` says how it is measured; the ceiling stays).

Not this step: F492, F684, F742.

Yours: `steerBind` and `steerWatch` in `templates/views/lib/widgets/forms.js` (about 128 to 150); `own` in `templates/filters.js` (162 to 181) and the notes in `widgets/kpi.js` (about 205 to 216); `goalMonths`, `goalTile` in `widgets/goals.js` and `prior` in `widgets/goal.js`; their twin for the downloaded page in `templates/viewer.js` (about 223 to 227).

## How you work
- Branch `claude/step-r-filter-1` from `main`, on nothing that is not on `main`. Decisions 10213 to 10217, no other number. Three other small steps run beside yours (R-Read-1, R-Total-1, R-Form-1, R-Filter-1 without your own): each brief names its functions; a line in a function of theirs is asked for through the coordinator, the first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched), side by side, never the whole suite, every finished point or the full walk: those are the group's one run; the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
