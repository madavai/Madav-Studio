# SO1: a sort keeps every formula right (the worker's brief)

Written 24 December 2026 by the data build's fifth coordinator. XH1's worker, after WC1; its own pull request. Decisions 9832 to 9835.

**Found by a fresh reviewer (24 December 2026), on `main` too**: sorted Z to A in Edit, the running total of the top row reads `SUM(J$2:J3)` and the change to the row above `H2-H2`: wrong figures, nothing said. The owner: "it should work like what we want it to work, not just that the UI looks like the feature, but that in the backend it fails."

**What good looks like**: a list with Amount times Units, a running total and a change to the row above, sorted by any column, in Edit and by the heading: each formula gives the right answer for its new place, compared with figures worked out beforehand; one Undo brings all back; the same after Save and a reload.

**The rule (weigh it first)**: a sorted row takes its formulas along as if they were copied to their new row: what is relative follows the new place, what is fixed with $ stays. Sorting by a column of such formulas takes the values as they stood before. One rule for every table (a data source, a slide, a dashboard), in `templates/cells.js` and `templates/formula.js`; never a second way of sorting.

**Its cases**: a first row whose formula differs; a formula that points at one certain row without $; formulas in some rows alone; merged cells and groups (GR1); a total row; a column of one's own (`calc`, OE1); a sort in the view (it moves no row: nothing changes); 250,000 rows by counts. Where the rule gives a wrong answer it is refused in words or said, never silent.

Checks: a point of its own in `tests/points.json` (D95, its "good" above), red before; `check-cells`, `check-sheetface`; the blocks TE2b, TE2c, XH1, TE3, FS1; the whole suite. A draft pull request, a report with counts and limits. Do not merge.
