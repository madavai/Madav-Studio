# SV1: Save never changes what a person's data says, and nothing typed is lost (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Branch `claude/da-sv1`, one worker, the standard model at high effort; it starts at the first free place, before every step that only adds. Decisions 9760 to 9771. Read `AGENTS.md`, `.claude/rules/data-page.md`, `data-sheet.md`, `ingest.md`, `everywhere.md`, `docs/briefs/DA.md` ("How a worker works with the coordinator").

## Why

The deep dive the owner asked for (`docs/briefs/RV1.md`, 23 December 2026) pressed a data source as a person does on the first day, and met faults that change the data or lose it without a word. The coordinator pressed 1 to 5 and 8 again on `main` (d870b5d2): each is as told. The owner: "error handling, and use cases very, very well, with consistency and zero errors."

## The faults, each with how to meet it

1. **A new column without a heading turns the table over at Save.** Bring in `Visit,City,Amount` with five rows; Edit, + Column, type a word in its third row, Save: "3 rows", "No longer there: Visit, City, Amount": the row with the word was taken for the headings. *Wanted*: on a sheet whose headings are row 1, row 1 stays the headings whatever is empty in it, at every Save; a column with no heading that holds something is given a name of its own ("Column D", the next free one), said once in the line of the save; a column wholly empty is left out, as today. A sheet pasted or started from empty, whose headings are really lower down, is read as today the first time alone.
2. **The total row becomes data at Save.** Edit, Table style, Total, Sum in its cell under Units, Save: 13 rows for 12, the sum 1,164 for 582, in every chart too. *Wanted*: the total row is a look with its formulas, kept beside the sheet, never a row of the data: not counted, not summed, not sorted among the rows, not drawn by a chart, not read by the profile or a check; it stands under the last row as rows are added, and is written into a download as the last row where the look goes along. As it is switched on, the figures' sums are put at once (observed: the row comes empty).
3. **A day written with full stops is read as a figure** under any heading but Date (`Datum`, `Paid on`: 31.12.2025 becomes 31,122,025 and is added up). *Wanted*: a column whose values are days in any form the reader knows is read as days under any heading; a figure such as 1.234,50 stays a figure. Its twin in Python alike.
4. **Leading noughts are lost** under SKU, Invoice, Order (00012 becomes 12 and is added up), also where a workbook's cell is text, and in Download "With its formulas" for a column that showed them. *Wanted*: a column where a value begins with a nought followed by a digit holds names of things, never a figure, whatever its heading; a workbook's text cell stays text; every download writes what the cell says.
5. **A picture pasted empties the cell.** *Wanted*: a paste that holds no words changes nothing and says so once ("A picture cannot stand in a cell yet. Nothing was changed.").
6. **What is typed is lost without a word** on Back, another address, a reload or a closed tab while editing. *Wanted, no question asked*: the unsaved sheet is kept on this device as it is typed (at a quiet moment, what changed alone, counted; never at every key; at 250,000 rows by its acts, never the whole sheet), and as the source is opened again it says "You have changes that are not saved, from 14:20." with **Go on** and **Let them go**. Save and Cancel clear it. **Ctrl+S** (Cmd+S) saves, as the button does.
7. **"Not given" is written into empty cells**, in the sheet, in Edit and in a downloaded file. *Wanted*: a cell empty in the file is empty in the sheet and in the file; a chart, a filter and the profile say "Not given" as they do today.
8. **A day plus or less a number shows 46107.** *Wanted*: it wears the day's own form; a day less a day stays a number.
9. **A tick put on a column of words hides the words** without a word. *Wanted*: offered at once on empty cells and yes/no columns; elsewhere its tile says what it is for and changes nothing until pressed a second time, with the words "The words stay in the cells; a tick is shown in their place."
10. **Print writes only the rows drawn** (30 of 60, with the buttons). *Wanted, the small mend alone*: the browser's own print of a data source's page holds every row up to 2,000 with the heading on each page and no buttons, and says how many more there are; a print of its own is a later step.

A fault that turns out larger than it reads is said to the coordinator, never half mended. **Not here**: the day of a date kept (a file's days read as months), the file's own order of columns, money and per cent signs, versions, CSV: they are on the owner's list.

## How

- The rule of 1, 2, 7 stands where a sheet becomes a table (the shell's `pgRetype` and what it calls, `PORTAL.sources`, `PORTAL.cells.said`), pure and first, with values in and out; never a check in the view. What a table is told of its headings is a value handed in, never guessed again at each Save.
- 3 and 4 in the one reader and its Python twin, with files in `tests/messy.py`; every untidy file of before reads as before (compare all, name each change).
- 6 beside the kept record (`PORTAL.ingest`'s store), one key a source; a source of several tabs (MS1a) a key a tab.
- Say in the first message which files MS1a, OE1, XH1 and QB2 have open that you need, and take their merges in.

## Checks

Each fault first as a check that fails, then mended: `tools/check-sources.mjs`, `check-cells.mjs`, `check-parts.mjs`, the unit tests of the readers, a walk block "SV1: nothing turned over, nothing lost" pressed by mouse and keys, on a phone too, in light and dark, French and Spanish. All unit tests with the budgets on your own machine; the blocks NE1, TE2a to TE2f, TE3, XH1, MS1a, DA4g1, DA4g2, DA4c1 and "A handmade sheet". `PORTAL` start size unchanged.

## Done when

Rules and Help written in the owner's words; no product name of another company in any file; a draft pull request, ready when the checks pass; a report with pictures and the counts. Two pull requests are welcome (1 to 5 first: they change data). Do not merge.
