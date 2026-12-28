# 5640. Every data source takes the columns' way; a file's answers are kept between visits

## Date

23 December 2026

## Status

Accepted

## The owner's words

Observation 476: "This dashboard how-to has more than 10 tabs, and each tab has multiple sections. When I open this dashboard, it is buggy.
It gets stuck. The user experience is not fluid and smooth ... that fix should be applicable across the application." Chosen: "Capture the
whole series"; the ceiling "No freeze over 0.2 s"; and, asked whether it should be built now, "Yes, this performance is critical. I want
this to be implemented." This page holds the series' third step (SP3), decisions 5640 to 5649. The rule it builds is the
analysis' (`docs/briefs/OB476-analysis.md`, part 4, row 3): "Every data source takes the columns' way, and a dashboard made from a file has
its answers kept between visits."

## The decision

- **5640**: a block's line (a dashboard made from a file, a block of Ops KPIs) holds, after its groupings, its month and its record, one
  plain column for each figure that is added up from the record alone: the very number its measure adds for that line. The measure says its
  column (`colsum`), as a built-in page's amount does, and `colsOf` finds the list of every line where the engine keeps it (`D.rows`, else
  the engine's own). One way of adding down a column, the one of plan step PF4; no second.
- **5641**: what is no plain column stays line by line, as on the built-in pages: people counted once, an average, a measure divided by
  another, a formula, a joined measure. A ratio or a formula with a joined part says `join` and is never a kept sum.
- **5642**: a file's lines are named by what they were made of: the mark the store gives each writing of a source's rows, together with a
  print of everything of the head the lines read (its columns in order, which are added up and which averaged, its month, the kinds chosen
  for its columns, the reader's own columns, its renames, its joins each with the mark of the joined source's rows, each grouping's names),
  and the app's code. A save that changes no row writes the head alone and keeps the mark, so the print is part of the name. The same name
  for the same lines in any visit; another after a newer file, a row changed, figures typed again, a column's kind changed, a column of
  one's own added, changed or taken away, a join made, or a new version of the app. Rows with no mark have no name: nothing is kept of
  them, as before. A new thing the lines read beside the rows goes into the print in the same step.
- **5643**: its answers are kept by the built-in pages' one rule, in the one store (`portal.answers`, `PORTAL.keptAnswers`): one record a
  data source, the first 300 answers, none over 6,000 cells, replaced when the name is another; values only. A dashboard drawn from another
  source keeps under its source's record. The record of a page that is no longer there is let go, once a visit.
- **5644**: the list of lines a page's filters let through is made once per list of every line and filters by the ledger's `once`, as a
  built-in page's, so it carries the lines' name and its sums are kept too.
- **5645**: the name stands in the head before a row is read, so a dashboard's kept answers are asked for as its rows start being read (the
  page that opens, a dashboard made ready for a figure shown elsewhere); the drawing waits for them at most a quarter of a second.
- **5646**: a dashboard whose rows have just been read takes its lines in first, in a task of its own, the line "Reading its rows…" still
  standing, and is drawn in the next task.
- **5647**: what is off in the data, which the bar's Needs attention count shows, follows the owner's "Last reading, then refresh": it is
  asked through a book of its own and kept between visits under the lines' name; where nothing is at hand, a page read in the app works it
  out a moment after it shows, in two tasks of its own, and tells the bar. The list Needs attention, About this data, a downloaded file and
  the checks work it out at once. It falls away with Needs attention (observations 477 and 478).
- **5648**: sparing the read of a borrowed dashboard's rows where its answers are kept is not built: a borrowed chart is drawn by that
  dashboard's engine, which cannot be made without its rows today. It is a step of its own.
- **5649** (the coordinator's, 23 December 2026, on this step's finding): a tile's ranked list of ideas (every idea tried on the tile,
  about 10 ms a tile) is worked out after the tiles show, a tile or two a task, by the readings' one queue after the readings, never a
  timer of its own. The head's Ideas icon stands at once where the tile may have ideas, so nothing in the head moves when the list comes,
  and a press on it works the list out then and there; a new tile's marker comes into the head with its list; an icon that stood for a
  tile with no idea after all is taken away then. The same ideas as before. What must be exact at once asks the list whole.

## What follows

`docs/reference/pages.md` ("The columns' way for every data source; a file's answers kept between visits") holds the rule in full; the walk's
block "SP3: the columns' way and answers kept" holds it as counts; `docs/briefs/SP3-build.md` holds the measurements. It leaves to the series'
next steps: animations (step 4), the measured case (step 5).
