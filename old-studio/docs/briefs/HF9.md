# HF9: wrong figures in charts, tiles and living blocks (the worker's brief)

Written 24 December 2026 by the coordinator (`session_01R7sWUJxzv3SQJYGZJe99ac`). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it. It is one of the fixes for wrong figures, which merge first.

## Read, in this order
`AGENTS.md`, `CLAUDE.md`; `docs/handoff.md`, sections 3 and 6 (never edit it); `docs/briefs/dive/done.md` whole; `docs/briefs/TEN.md`, "How every one of the ten works" (it holds for you, with this session as the coordinator); `docs/briefs/REVIEW.md` (point 8, the Help, with it); the points below in `tests/points.json` (`today`, `good`, `ends`); `.claude/rules/kpi.md`, `chart-panel.md`, `canvas.md`, `pages.md` and the parts of their references you change.

## The points, a fault at a time, pushed after each
| Point | Today | Done when |
|---|---|---|
| **F438** | A tile whose figure is 0.6 shows 1 | A figure below one keeps its decimals: 0.6; the same rule wherever a tile, a table and a chart's label write a figure |
| **F435** | A line chart with a blank among its figures draws the blank as a point at 0 | A blank is a gap in the line, never a point at 0; in every form that draws a line or an area |
| **F436** | A chart with a point below zero: the point stands on the zero line with no word | Drawn below the zero line, to its size; a form that cannot show a figure below zero says so in words |
| **F417** | A living block on a slide with a figure below zero leaves it out and says a wrong total (Rings that fan open: 875 for 850; Flow; A pyramid of two sides) | Every figure counted, the total the true sum; what it cannot draw it says in words. Every living block looked at, not the three alone |
| **F434** | A gauge, a bullet or a living block with a target: all of it chosen, 0.75 typed: it becomes 185,000.75 | What is typed over a chosen figure replaces it: 0.75 |
| **F440** | A figure changed in the window Edit the figures has no Undo | Undo takes the change back, one step; Redo brings it again |
| **F408** | A dashboard never arranged, after a newer file with a column renamed or gone: the window says every tile stays; then every chart of the lost column is a chart of another column under a new title, a tile and the page's filter are dropped, without a word | A dashboard left as built keeps the promise an arranged one keeps: each tile stays and says that its measure is not in this data; no chart changes its column and no filter is dropped in silence |
| **F439** | The charts-file check T60 (a 3-D column chart): red now and then, for some every time | Told apart once, first: the app writes the figure wrong, or the check is behind; then mended where it lives. Tell the coordinator which before you mend |

Each "Done when" is followed to its ends (`done.md`, point 2): on a dashboard, on a slide and in a data source's look wherever the thing is offered; after Save and a true reload; in the show, the downloaded page and the presentation file; after Undo and Redo; with empty cells, words among figures and figures below zero; light, dark, a phone at 390, English, French, Spanish.

## Hold with care
- **One rule for one thing**: how a figure is written is the engine's one rule (find it before you write a line; never a second beside it); a blank and a figure below zero are told once for every form.
- **A check red without each mend**, and the walk's blocks of every chart form you touch: a change of how a blank or a figure below zero is drawn reaches every dashboard kept on `main`: open three kept there and compare pictures before and after; name every one that changed and why it is right.
- Others in your files tonight: CP1a (#1146) and PT1b (#1149) in `templates/panel.js` and the charts' cards; OP1-2a (#1156) in the charts a file brings; HF2 (#1194) in targets and Money (F434 stands beside its `holdStep`: read its pull request first, and if it mends F434 already say so and leave it). Take `main` in after each of their merges and look for your names.
- Not yours: F437 (=SUM of one cell holding a word), which waits for MN1b and WB1b in `templates/formula.js`.

## Your branch and numbers
Branch `claude/da-hf9`, from `main`. Decisions 10030 to 10039 (HF7 holds 10020 to 10029). Nothing from outside; no other program's code, look or words.

## Report
Say the step back first, in at most ten lines, with what is unclear (`send_message` to `session_01R7sWUJxzv3SQJYGZJe99ac`). A draft pull request from the first push with "Where this stands". Each point gets a press kept for good, red on `main` and green on your head (of `tests/points.json` you write your points' `press` alone). Before "ready": the ten things of `done.md`, point 11, the walk's blocks of every file touched, the whole unit suite with the budgets once on the last head (a fix of this kind waits for it), the Help's entry or its reason in `tests/help_steps.json`, how the owner can check each point in the app's own button names. Never the full walk. A reviewer that did not build it presses every point; your session ends at the merge.
