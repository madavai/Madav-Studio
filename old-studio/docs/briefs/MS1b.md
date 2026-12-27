# MS1b: a workbook comes in with its formulas alive, between its sheets too (the worker's brief)

Written 24 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). MS1a's worker, branch `claude/da-ms1b` where the session may push it, else its own. Decisions 9804 to 9811. Read `dive/done.md`, the point D9 in `tests/points.json` (its "good" and its press: red today), `MS1a.md`, `FS1.md`, `FS2.md`, `WC1` (a whole column in a formula, built now by XH1's worker), the rules `data-formula.md`, `data-make.md`, `ingest.md`.

**The owner (23 December 2026)**: "if the file has formulas, our engine should be able to handle that very well." "Keep them live" (chosen). "remember to handle if there are formulas between two different sheets. We need to handle all of these situations, error handling, and use cases very, very well, with consistency and zero errors." And: "I don't want to overcomplicate our studio"; "HTML first": the way in is built whole, the file going out again stays simple.

## What good looks like

A workbook whose F2 is `D2*E2` comes in; F2 pressed shows the formula on the line on top and in the panel's own sentence with the headings; D2 changed, F2 and what adds it up follow at once, in this sheet, in another tab that reads it, in a chart drawn from it after Save. A formula the app does not know keeps the file's last figure and says "from the file" on the line on top and on the cell's hover; nothing shows an error that the file did not show. One line after bringing in: "124 formulas came in; 3 keep the file's figure." No window, no question.

## How (each as recommended; say in your first message what you see otherwise)

1. **The file's formulas are read once, in the readers that stand** (whole, in parts, the Python twin only where it keeps them): a cell's own formula, a formula shared down a column, an array's; its last figure beside it. Nothing is worked out while it is brought in: the file's figures show at once, and a cell is worked out when something it reads changes, or when it is asked in Edit.
2. **They become the app's own formulas by one pure rule** (values in, values out, its table of cases in `tests/sheets_cases.json`): names of functions in the file's form, signs, words, true and false, per cents; `C:C` by WC1; a cell past the table, a title over it, a total row left out, a column that stands elsewhere here (until IN2's part B keeps the order): every reference still means the cell it meant, or the formula keeps the file's figure; never one that looks right and means another row.
3. **Between sheets**: a reference to another sheet of the workbook that came in as a tab becomes FS2's way of reading another source by its headings where it names a column or a look-up over columns; one that names a single cell of another tab, or a sheet that was not ticked, keeps the file's figure and says which sheet it read. Tabs reading each other in a circle: as FS2 says it.
4. **Names of the workbook** (`Rate`, `Prices`): read as what they stand for; a name that stands for nothing here keeps the figure.
5. **A newer file** brings its own formulas with it; one typed here in a column of the reader's own stays (DA4c); the line says how many.
6. **What is not carried is counted and named once**: unknown functions (which ones, so FN2 and FN3 can be fed), a reference outside, a macro, a link to another file.
7. **A source in use** (OE1): its formulas show and are not typed over; a formula column of the reader's own is OE1's `calc`: one way of keeping it, not two.
8. **Volume**: 250,000 rows with a formula a row, three such columns: what bringing in, the record, the opening and one changed cell cost, measured before the way of keeping is chosen (a formula shared down a column is kept once, with where it holds).

## In two pull requests

A: the reading, the pure rule with its cases, a file of one sheet (D9 green). B: between tabs, names, a newer file, the count at volume. IN2 changes the same readers at the same time (SV1's worker: days, then the order and the money): say to each other which lines you take before you write in `ingest.js`, `table.py`, `documents.js`; the later one takes the earlier one in.

Checks: D9's press and every case; `check-sheetface`, `check-cells`, `check-sources`, `check-parts`; the blocks MS1a, NE1, SV1, FS1, FS2, DA4g2; the whole suite with the budgets; the downloaded workbook with its formulas brought in again says the same. No product name of another company in any file. A draft pull request marked ready, a report with counts and limits. Do not merge.
