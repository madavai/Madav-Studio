# RF2: an average stays an average, everywhere (F313, F317, F314)

Written 24 December 2026 by the coordinator (`session_01R7sWUM4pTMJRp7fw5Tcvho`). You are the worker of this one step (`AGENTS.md`: "Everyone" and "Worker"). Read `docs/handoff.md` (never edit it), `docs/briefs/dive/done.md`, the three points in `tests/points.json`, `docs/reference/data-sheet.md` ("Wrong figures mended (step RF1 ...)"), `.claude/rules/kpi.md` and `docs/reference/kpi.md` on step NF1. Your first message to the coordinator says each point back in your own words, with what is unclear; what is unclear is not built until it is answered, the rest goes on.

**The owner, 24 December 2026**: "Mend wrong figures". And, asked whether a column he calculates himself and names as a rate should be averaged in totals: "Average rate columns".

## The three points, and what good looks like
| Point | Today | Good |
|---|---|---|
| F313 | A grouped table on a slide or a dashboard: a group's line over a column that is an average adds the averages up (Margin % of ten rows of 20 says 200). In a data source it is right since #1123 | The group's line says 20, on a slide's table and on a dashboard's table, folded and open, in the show, in the downloaded page and after a reload. **One rule**: the table asks the rule the data source's sheet asks (`PORTAL.cells.averages`, the Total row's own), never a second one of its own |
| F317 | A column of one's own formula (Add a column, Calculate) named as a rate, such as Margin %, is added up in the Total row, a group's line and charts (decision NF1: "a column of one's own adds up") | It is averaged **by the same rule that averages a file's own rate column**: find that rule and say it back before you build; no second rule of what a rate is. 20 in a data source's Total row and group's line, in a dashboard's tile and table, in a slide's chart, in the downloaded page and the downloaded workbook, after Save and a true reload, after Undo all as it was. A column of one's own that is no rate adds up as before. An empty cell is no value (NF1) |
| F314 | `tests.test_workbook` is red on `main` since #1096: the check's own reader takes hours of 30:00 for a plain figure; the app shows 30:00, which is right | The check knows hours and is green; the app is not changed for it |

## How
- Each wrong figure is reproduced by hand first, with the answer worked out beforehand; then a check that fails without the mend; then the mend where its cause lives, never in a screen.
- F317 changes what kept dashboards say: name in your pull request which kept things show another figure after it (a tile, a table's total, a chart on a slide), and hold with a check that a column of one's own that is no rate keeps its sum. The sentence of NF1 it replaces is reworded in `docs/reference/kpi.md` and `.claude/rules/kpi.md`, with its line in `tests/rules/retired.txt`.
- `done.md`, point 11, for these points: empty cells, words among figures, below zero; the downloaded page and workbook beside the app; Undo and Redo; what is folded or filtered away; a newer file; French, Spanish, dark, a phone at 390; the same on a sheet, a slide's table and a dashboard's table. The ten answers stand in the pull request.
- Nothing else: another fault you meet is named in your report, never mended. No new screen, no new option.
- Decisions 9905 to 9909. The list, the tracker and the status pages are the coordinator's. Targeted checks alone (the skill `check-step`) and the walk's blocks of every file you touch; never the full walk. Nothing runs on GitHub's machines. No model names in a commit, a pull request or a file.

## How it ends
Branch `claude/da-rf2`, `main` merged before your first commit and again before you report; a draft pull request from the start, pushed at every clean point, with "Where this stands" and one or two lines a point on how the owner can check it, in the app's own button names. To the coordinator at most ten lines (`send_message` to `session_01R7sWUM4pTMJRp7fw5Tcvho`), only when it is ready, when you are blocked, or with your first message. Someone who did not build it presses each point before the merge.
