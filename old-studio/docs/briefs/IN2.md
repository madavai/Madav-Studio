# IN2: a file's list comes in with its days, its order and its money (the worker's brief)

Written 24 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). SV1's worker, after MS1a (#985) and SV1's second part (#1031). Decisions 9784 to 9787, then 9797 to 9799. It begins step 1 of the ten ("A file comes in as it was", `dive/steps.md`) early, because its first half is a fault that gives wrong figures. Read `dive/done.md` (the rule), the points D1, D4, D6 in `tests/points.json` (their "good" and their presses stand there: red today, green when you are done), IN1's and SV1's rules in `.claude/rules/ingest.md` and `data-make.md`.

**The owner**: "HTML first ... My objective is to keep the user locked into Madav Studio": the way in is built whole, since a person's own list must open here as it was. And: "I don't want to overcomplicate our studio": one way of keeping a day, no second store of values beside the rows.

## Two pull requests, in this order

**A. A workbook's own formats, and the day itself (D1; `claude/da-in2`)**
1. A workbook's cell that is a day by its number format is a day under any heading (today 46,068 is added up where the heading does not say Date). The formats are read once a file, in all three readers (the whole reader, the one in parts, the Python twin), days, times and noughts (`00000`) alone in this part; a format of the reader's own country counts as the built-in one it stands for; a day in the older 1904 count comes in on its right day.
2. **The day the file gave is the cell's own value** (2026-02-15 shows 15 Feb 2026, in the reader's way of writing a day), in the sheet, in Edit, after Save, in a newer file, in the downloaded file; **the month stays what charts, periods and filters group by**, worked out from it. The filter of that column offers months and, under each, its days.
3. A list whose dates are all the first of a month, or are written as months ("Jan 2026", "2026-01"), stays months: nobody is shown a day the file never held.
4. What is kept already opens as it was; its days come with the next file, and the line says so once.
5. **Volume**: 250,000 rows with a day each: say what the kept record and the opening gain in size and time before you choose how the day is kept (a column of day numbers beside the month's is the likely one, packed as the figures are); `beforeAppKB` is not raised.

**B. The file's order, and its money and per cents (D4, D6)**
1. The sheet's columns stand in the file's own order, in the view, in Edit, after a newer file and in every download; groupings, month and figures stay the reader's business inside.
2. `$10.50` and `25%` keep their sign and form as the column's own form (the one the panel's card Number sets, never a second one), in words from a text file and by the number format from a workbook; one currency a column: with two in one column the figures stay, the sign of each cell stays with it, and the total says no sign. `25%` is a quarter for a formula, as typed.
3. A form the reader or a look chose before wins over the file's.

## Held, whatever you choose

Every chart, filter, formula, check, dashboard and downloaded page that stood before says the same figures (the 34 untidy files read before and after: each difference listed, with why it is right). A second date groups by its months as today and shows its days in its cells. MS1a's tabs: every rule on every tab. SV1's rules (the row of headings, noughts, 31.12.2025, an empty cell) stand.

## What good looks like

The "good" of D1, D4, D6 in `tests/points.json`, pressed to its ends in light and dark, on a phone, in French and Spanish; and in the downloaded HTML page of a dashboard made from the list. What is unclear is said back in your first message, before you build it: how a chart by day is asked for (recommended: By offers Day beside Month, Quarter, Year through `PORTAL.periods`, once PT1a is in; nothing changes by itself), and what a filter's list says at 250,000 rows with 700 days (recommended: the months, a month opened shows its days).

## Not in it

A workbook's formulas (D9, step MS1b), its colours, widths and frozen rows (D10), what it held of rules, notes and links (D11), the look in a downloaded file (left out: HTML first). No name of another company in any file. Each part: its points green in `tests/points.json`, the whole unit suite with the budgets, the blocks touched, a draft pull request marked ready, the report with counts and limits. Do not merge.
