# WB1: a real workbook comes in as it was, held cell by cell (the workers' brief)

Written 24 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Two workers, one reader of files. Read `AGENTS.md` ("Everyone", "Worker"), `dive/done.md`, `MS1b.md`, `IN2.md`, the points D1, D4, D6, D9, D88 to D93 in `tests/points.json`, the rules `ingest.md`, `data-make.md`, `data-formula.md`.

**The owner (24 December 2026)**, with a workbook of his own: "the sheets created in the data source do not match. I think the VLOOKUP in the table [...] is not getting translated exactly the same in the data source. Looks like we need to do detailed testing on all scenarios." Before: "handle all of these situations, error handling, and use cases very, very well, with consistency and zero errors."

**His file never enters the repository** (it holds real names): the coordinator keeps it and runs every head against it. Its shape is below; build made-up workbooks of it.

## The rule since 03:47 UTC: a workbook opens here as it is there (it wins over everything below that says otherwise)

**The owner**: "I think when an [...] is uploaded, the data source should replicate the same as [the spreadsheet program]. Don't you think? From a user perspective, the user is expecting the same view and to work on it. What is your recommendation, complexity-wise, simplicity-wise, from a user perspective? Is it too complex to have the same view?"

Recommended and built so: **each sheet comes in as the sheet itself, every cell at its own address**, and the app finds the table in it for charts. Not a table made out of the sheet, as until now.

- **What the reader sees**: the same rows, columns, order, titles, empty rows, totals and summaries, A1 is A1. Then, in the same step where it is cheap, the look the file gives it: column widths, number forms, days, bold, fills, frozen rows, merged cells (D10); what cannot come along is named in one line.
- **Why it is the simpler way**: a formula keeps its addresses, so nothing is translated: a cell above the headings, an empty row, a share of the total, a look-up over a run of columns, SUBTOTAL above the headings read what they read there (most of D93, all that MS1b must hold still today). A summary shows as it looks with no rule of its own (D89). Two tables stand side by side as they do there (D88).
- **What stands for it already**: a data source started empty keeps a sheet of any layout: `typed`, `sheet` (`at`, forms, borders, merged cells, widths), the place of its headings (`source.head`, `PORTAL.sources.headAt`), and `anyRead` finds the table in it at Save. Tried by the coordinator on the owner's sheet that came in empty: pasted into an empty sheet it stands whole. So a file's sheet becomes such a record at bringing in; `rows`, `cols`, `dims`, `sums` for charts are made from it as at a Save. **Say first how you see it**, with what a record of 63,578 rows by 95 columns costs in size, opening and memory both ways (the words kept once, never twice, is the likely answer).
- **The table for charts**: found by the rule that stands, its headings marked in the sheet, and changed by one press ("This is the row of headings") where it was found wrong. Two tables on a sheet: the larger one feeds the charts, one press chooses the other. A summary sheet feeds no chart by itself unless it is chosen; its list does. **A sheet never comes in empty.**
- **What a source from a file can do stays**: a newer file (its sheet takes the old one's place, the look and the reader's own columns kept), filters, sort, checks, column cards, the look of a source in use (OE1), a downloaded file. A text file (CSV) is a sheet too, with its headings in row 1: nothing changes for it but the order of its columns.
- **Every sheet is ticked at first**, summaries too, now that they come in as they look; an empty one is not.
- What was brought in before opens as it was.

D92 becomes: an empty column stands where it stands there, with no name made up for it, and is offered nowhere for a chart. D4 is there by itself for a workbook.

## What his workbook is, and what came of it (version of 24 December, 02:48 UTC)

8 sheets, 30 MB: four summaries (pivot tables) made from one list; one sheet with a summary at the left and a small table of formulas beside it; the list itself, 63,578 rows by 95 columns under two rows of SUBTOTAL, 32 of the columns without a heading or a value, five hidden; a list of 338 rows with 38 empty columns, dates in three writings and two empty rows; an empty sheet.

| What | In the file | Here |
|---|---|---|
| The sheet of two tables | 17 rows by month, and 5 rows beside them | **an empty sheet**: a row of the second table taken as the headings, the first table's cells left out |
| The four summaries | 135, 980, 2,876 and 112 rows, a column a month, a grand total | not ticked; ticked, each is a long list (755, 5,984, 25,090, 150 rows), an empty column first, eight or nine empty ones between, the group's name on its first row alone (506 of 755 rows without one), its filters ("Chargeback: Yes") gone. The totals agree |
| The columns of the list | 95 in an order | 53 of 95 stand elsewhere (every figure went to the end) |
| Figures | up to 15 digits | cut to 4 decimals (17,519 of one column); the totals differ by one or two cents |
| "-", "N/A", "#N/A" | about 4,900 cells | empty |
| Words over 120 letters | 118 cells | cut |
| Columns with no heading and nothing in them | 32 and 38 | shown, as "Column 61" and so on |
| Days | days, some typed as 14/06/2026, some with a hidden space | months |
| Formulas | 89,161: IF, differences, products over the row's own cells, shared down 20,800 rows; SUMIF over whole columns 5,841 times; SUBTOTAL above the headings | figures; with #1043 83,316 alive, the 5,841 wait for whole columns. There is no VLOOKUP in it |

## Twelve made-up workbooks, and what they showed (24 December 2026, 04:25 UTC)

A fresh reviewer brought twelve workbooks of the kinds companies use into the app of `main` (made-up; `docs/briefs/wb1/`, moved to the tests' own files or made by a script there when the check is built): a budget with groups, an income statement with month sheets, a project plan, a timesheet, people with a named table and a filter left on, a stock list with look-ups, a dashboard sheet, an invoice and a form, a report of three tables with a crosstab and a printed list, a loan model with macros counted from 1904, orders with names and dates, dates from 1904. The owner's page: https://claude.ai/artifact/P2Pprb7RzXErEsqEsdwMhD; the points D96 to D109. What it adds to this brief:

- **A cell of another sheet or a named cell is live** (D97), against `MS1b.md`, point 3: with every cell at its own address it is that sheet's cell. So are look-ups to other sheets, a sum through sheets (D98) and a table's column by its name (D99), turned into addresses at bringing in.
- **A reader of a sheet as it is exists**: the one that brings a table to a slide (`templates/canvas/tabletools.js`) reads looks, number forms, formulas, merged cells, typed lists and colour rules, and kept 390 formulas of these books alive, all right. One engine: it is grown, or moved to where both read it, never a second. Its limits seen: one block a sheet, few columns, no list that stands on another sheet, no rule by a formula, no groups, "Apr 26" read as 1 April 2026.
- **Wrong figures of today that must end**: headings that are dates or stand in two or three rows (the first line of data becomes the headings); a line dropped where the table beside it has its Total; days, times and hours by the cell's own form, never by the heading's name; 1904; a merged label counted once (D102); rows of a filter or a fold counted (D103); the app's own sum line (D101). Names with digits (D96) are SV1's worker's.
- **An array formula keeps the file's figure** (D109): the engine answers #VALUE! to `=MAX(IF(...))`, so making it live would turn a right figure into an error.
- **What stays behind is one line with counts** (D105); macros too (D100); hidden sheets behind one button (D104).
- **Left out**: locked cells, page setup, tick boxes laid over a sheet.

## The check that holds it: every cell, not a sample

`tools/check-workbook.mjs <file.xlsx>` (and a list of made-up books the unit suite runs): the file read by a second, small reader of its own (the zip and its sheets, nothing of the app's), then brought in through the app's own reader and shell; **each cell of each sheet compared**, value and place, and each formula's figure after a true recalculation. It prints, a sheet: rows and columns there and here, cells that differ with their address and kind, the totals, what was left out and whether the app said so. A difference that is not in the list of allowed ones (each with its reason and the owner's or the coordinator's word) is red. It takes any file, so the coordinator runs it on the owner's; it never prints more than the first 24 letters of a cell.

The books: one a shape, small, made by a script: a title and two rows of totals above the headings; two tables side by side; one under the other; a summary alone, with filters, two and three groups, nested names, grand totals; a summary beside a list; empty rows and columns between; columns without a heading, with and without values; hidden rows, columns and sheets; merged headings in two rows; words of 5,000 letters, line breaks, spaces that do not break; "-", "N/A", errors; 15 digits, tiny and huge figures, per cents, money, noughts in front, days in five writings, the 1904 count, times; one of each formula family (the row's own cells, shared, whole columns, SUMIF, VLOOKUP and INDEX with MATCH on the same sheet and on another, a share of a total row, a cell of the title, a running total, SUBTOTAL, an array, a name); 63,000 rows by 95 columns.

## Who builds what

**MS1b's worker**: this step, after #1043, before anything of MS1b's part B: the check of every cell with its books first (the rule above is what it holds), then the sheet as it is, then the two tables, the summaries, the look (D10) as far as cheap; whole columns with XH1's WC1.

**SV1's worker**: IN2, whose rules both ways need: D4 the order (text files, and the table for charts), D90 every figure whole, D91 what a cell says stays; the days; money and per cents. Not D92.

The two write in `ingest.js` and `documents.js` at the same time: each says its lines first, the later one joins.

Checks: the step's own, `check-parts`, `check-srctabs`, `check-sources`, the blocks MS1a, MS1b, SV1, NE1, DA3a, the whole suite with the budgets, and the coordinator's run on the owner's file. Decisions 9812 to 9823.
