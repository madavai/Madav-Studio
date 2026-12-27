# R-Filter-3: a rank month by month (F684)

Written 27 December 2026 by the worker of R-Filter-2 (`docs/briefs/R-Filter-2.md`), on the coordinator's word: F684 was larger than F492 and F742 together, so it was cut off as that brief says. What stands under "How you work" there holds here too, but for the branch and the numbers: branch `claude/step-r-filter-3`; the decisions are given by the coordinator.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md` and `ALONE.md`; the point F684 and the press of F626 in `tests/points.json`; `docs/reference/filters.md`, "What a figure is compared with is counted under its own filters" (10122, 10127 and their limits).

## What is wrong today
A figure's own calculation Change on the month before, or a table's change, beside a filter of its own such as the 2 largest: the rank is taken over all months that show, then the months are compared. The tile's "Compare with: Last month" ranks each month by itself since F626, so two tiles beside each other say two changes of the same thing.

## The answers from the rows (worked out by hand from `tests/walk_dashboard.json`, Sales, filter Country: the 2 largest)
Over all ten months the two largest are Germany and India (617,281). Month by month they are others:

| Month | Its own two largest | Together | Change on the month before |
|---|---|---|---|
| Jan | Poland, Brazil | 58,640.5 | |
| Feb | Poland, Germany | 51,559 | -7,081.5 |
| Mar | Germany, India | 66,033.5 | +14,474.5 |
| Apr | Germany, India | 66,567.5 | +534 |
| May | Germany, India | 79,791.5 | +13,224 |
| Jun | Germany, Mexico | 69,309 | -10,482.5 |
| Jul | India, Canada | 46,852 | -22,457 |
| Aug | India, Germany | 47,036.5 | +184.5 |
| Sep | Germany, India | 67,507.5 | +20,471 |
| Oct | Germany, Spain | 93,219 | **+25,711.5, +38%** |

India is among the two largest in September and not in October; Spain the other way round.

## Pressed on `main` 950eef5 (`go tour` with tiles of one's own), all under that filter
| Where | It says | By the rows |
|---|---|---|
| Figure, Calculation On the month before, and in % | +10,424 and +15% | +25,712 and +38% |
| Columns by month, Change; a line, Change in % | Oct +10,424, +15%; Feb -3,953 ... | the table above |
| Table by month, Change | Oct +10,424 | +25,712 |
| Table by Way with the switch Change | Total +10,424, 15% (In the shop -18,653, Online +29,077) | each way's part of each month's own two; in all +25,712 |
| Figure with its months (the small trend), its change | +15% on Sep | +38% |
| What changed, The latest month on the month before, by Way | 67,508 to 77,932 | 67,508 to 93,219 |
| What changed, Two months of your choice | right (F626) | |
| Figure, Compare with: Last month | 38%, right (F626); its small line ends at "Oct 77,932" beside that 38% | the line's months are the ones compared |

**Not pressed**: the pivot table's Change and Change %, a slide's chart, the downloaded page (also after a press there), the downloaded presentation, the changes on a year before and the year to date, a chart by quarter, week or day, small charts, a chart of another source, above average and "the 5 largest rows" under a calculation.

## The rule recommended
**Whatever compares two periods ranks each of them by itself**, as 10127 has it for the tile: a month in a chart, a table or a pivot by month; a quarter, a week or a day where the chart runs by them; the year so far and the same months a year before each as one period. Whatever compares nothing (a plain chart by month, a running total, a share, an average) ranks over all that shows, as on `main`.

**A table whose rows ARE the ranked members, and its Total, stay as on `main`** (to review): with the 2 largest countries as rows, India's -2,808 is true of India; ranked by month it would read -32,418, as if India had fallen to nothing, and Spain would have no row. The same for a chart that names the ranked members itself. "What changed" between two months of one's choice does show them so since F626; that stays.

**To say**: the line under the chart, "Only Country: the 2 largest.", should tell that each month has its own; in three languages.

## Where it lives
- The one rule takes a column of the row: `per` of `PORTAL.filters.own` (`templates/filters.js`); `own(def, "", null, 1)` (`widgets/lines.js`) already ranks in each month by itself and is asked by `pickRows` alone. By quarter, week or day it needs the period of a row, not its month.
- In the app: `kpi0` (`o.rows` before `derive`, `single`, `spark`, `bridge`, `_chg` through `months2`), `goalTile` (the small line), `pvWork` for a pivot. The figure itself, a table's other columns and the shares keep the rows they have.
- In a downloaded page: `ownOf` of `templates/viewer.js` (`all` is ranked by month already, `span` by a period), read by `calcOf`, `tableOwn`, the small trend, the bridge and the pivot. A page holds the rows before the ranking, so it can.
- `tools/filters-file.js` presses the same tiles in the app and in the page it writes: a round for this belongs there.

## Done when
As R-Filter-2's brief says for F684: every month is ranked by itself wherever the figure is drawn, the tile, its small lines, the table, the pivot table, a slide's chart, the downloaded page also after a press there; and nothing that compares no periods has moved.
