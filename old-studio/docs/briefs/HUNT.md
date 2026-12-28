# HUNT: three searches for faults on `main`, by hand (read-only; the searchers' one brief)

Written 24 December 2026 by the coordinator. Why: a reviewer found by chance that a dashboard goes blank at a filter on a figure (F323); no check of ours had been red. The owner: "Keep stability as top priority: consistency, stability." The full walk presses what we once wrote down; you press what nobody wrote down. You are the searcher of **one** area; you mend nothing.

| Area | What you press |
|---|---|
| **A: dashboards and charts** | a dashboard from a file, from pasted cells, from two sources; every chart form, each option once; every filter kind; tabs, tiles moved, sized, copied, deleted; goals; tables; pivots; a mark pressed; saved views; the downloaded page of each |
| **B: data sources and sheets** | files of every kind and shape (untidy, words among figures, empty, below zero, days, money, 250,000 rows, workbooks of several tabs: `tests/`, `docs/briefs/wb1/`, files of your own); typing, formulas, sort, filter, groups, Undo and Redo in long mixed runs; Save, leaving, reload, a newer file, earlier versions, two tabs of the browser; downloads |
| **C: presentations** | a presentation from nothing, from layouts, from a file of one's own; every thing put on a slide; the show with steps, pen, presenter window; living blocks; themes; print, PDF, pictures, the presentation file and the downloaded page, opened again |

## How
1. Read `AGENTS.md`, `docs/handoff.md` sections 2 and 3, `docs/briefs/dive/done.md` (the ten things of point 11). `main` built fresh (`python3 -m engine build`, `--test`); a real mouse and real keys in a browser script, the page's own errors and the console caught **at every press**: a page error or a blank page is a find of the first kind.
2. **Look for four things, in this order**: the page breaks or goes blank | a figure is wrong (answers worked out beforehand; the same figure compared in the sheet, a chart, a slide, the download) | work is lost (Undo, Save, reload, two tabs) | the same thing behaves differently on a sheet, a slide and a dashboard. Looks and wording come last.
3. Go wide before deep: every way in once, then long mixed runs as a person would make them, also in the wrong order, twice, on empty things, on a phone at 390, in dark, in French and Spanish.
4. Before a find counts: seen twice, with the shortest steps that show it; since which merge, where that is quick to tell; not already on the list (`tests/points.json`, all F points) and not mended by an open pull request (list them with `gh api`; say if one touches it).

## What you hand in
`docs/briefs/hunt-<a|b|c>-found.md` on your own branch, a draft pull request from the first finds, pushed after each group: a table, a row a find: how bad (breaks | wrong figure | lost work | differs | small) | where | the shortest steps | what is seen, what is right | since when | the files a mend would touch. Then what you pressed and found right, in short, and what you did not reach. **A find of the first three kinds is sent to the coordinator the moment it is sure** (`send_message` to `session_01R7sWUM4pTMJRp7fw5Tcvho`, three lines), not at the end. No product code, no check changed; never `docs/handoff.md`, the points, the plan or the tracker. No model names, no product name of another company. Your session ends when your report is merged.
