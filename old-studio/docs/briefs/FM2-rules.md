# FM2: an order to look at changes no figure, and one source says one figure

Written 26 December 2026 by the step's worker, as `docs/briefs/FM2.md` asks. One rule for a data source's sheet, a column of one's own, a table on a slide and on a dashboard. Decisions 10189 to 10194. DY1's page (`docs/briefs/DY1-rules.md`) stands, but for its limits, which are taken back here.

## 1. Over which columns a formula is worked out (10189; F713, F733)

**The columns as the source keeps them, never the order one looks at.** The order of the view changes how a formula reads on the page, and nothing else.

The cells: Item, Qty 1, 2, 3, Cost 10, 20, 16, Price 100, 200, 300 in A to D. Price is dragged between Qty and Cost.

| Formula | Stays | `main` after the drag |
|---|---|---|
| `=INDEX(3:3,4)` | 200 | 20 |
| `=MATCH("Price",1:1,0)` | 4 | 3 |
| `=OFFSET(A2,1,3)` | 200 | 20 |
| `=INDIRECT("C2")` | 10 | 100 |
| `=COLUMN(D2)` | 4 | 3 |
| `=ADDRESS(2,COLUMN(C2))` | $C$2 | $D$2 |
| `=SUM(B2:INDEX(A2:D4,1,3))` | 11 | #REF! |
| `=SUM(INDEX(A2:D4,2,2):INDEX(A2:D4,3,4))` | 541 | #REF! |

All 43 are in `tests/order_cases.json`, each in five orders, one after another and taken off again.

- **Typed while such an order shows**: the cells it names are the cells you see. What names no cell but counts places (`INDEX(2:2,4)`, `INDIRECT("C2")`, `COLUMN()`) counts the places the source keeps; else its figure would be another one at the next drag. Its cell says so on hover: "This formula counts the columns as the source keeps them, not as they show now."
- **A range that ends in a function**, typed over columns that stand apart there, says #REF! as before.
- **A column put in while such an order shows** is kept right after the column it was put behind. A range takes it in where it was put between two of the range's columns, as every range does, and nowhere else.
- **A column moved in Edit** is moved for good: the order that shows is the source's own from then on, as before.
- **An answer of several cells** typed there lies over the columns beside it as they show; those are kept beside each other.
- **Into a workbook** whose columns stand in another order, a formula that counts places goes out as its result.

## 2. A formula of another source (10190; F714)

Over the source above, looked at with Price before Cost:

| Formula in another source | Says | `main` |
|---|---|---|
| `=SUM('My figures'!B2:C4)` | 52 | #REF! |
| `=SUM('My figures'!B2:D4)` | 652 | #REF! |
| the same, once a column Fee with 1000 is put in between Price and Cost | 1652 | #REF! |

A range whose columns stand apart on the other page reads as those columns side by side, `HSTACK('My figures'!B2:B4,'My figures'!D2:D4)`, and is the same cells typed again. A column of the reader's own there is still #REF! with its reason. This replaces the half of 9945 that said #REF! for columns apart.

## 3. A new workbook, not touched (10191; F667)

Rent: 2 at 350, and the file says 600. Tea 20, Gas 80.

| Place | Says | `main` |
|---|---|---|
| the cell | 700 | 700 |
| the dashboard | 800 | 700 |
| both after a Save, a reload | the same | 700 and 800 |

The app works the file's formulas out as it is brought in, and its own figure stands everywhere. One line says "1 figure of "Stale" differs from the file" and leads to the first such cell; each says on hover "The file says 600 here" (the first 1,000 of a sheet, until figures, rows or columns are changed here). About says how many; the file's own figures are in Earlier versions. A formula the app does not work out keeps the file's figure, everywhere. A newer file is taken in the same way. A figure of today's date is no difference.

## 4. Hours typed as words (10192; F703)

1:30, 2:45, 0:15, n/a, 26:30, (empty):

| Formula | Says | `main` |
|---|---|---|
| `=MAX(...)*24` | 26.5 | 0 |
| `=SUM(...)*24` | 31 | 0 |
| `=COUNT(...)` | 4 | 0 |
| `=COUNTIF(...,">"&1/24)` | 3 | 0 |
| `=SUMIF(pay,">1",...)*24` | 29.5 | 0 |

- An hour is a part of a day, as `=A2+A3` has it already; a cell of the form Time, or TEXT, writes it as an hour.
- Hours past a whole day (26:30) are hours too. Else the largest of them would be left out in silence.
- Beside a figure or a day in one range an hour stays words, as before. A sum passes typed days by, as before.

## 5. What a cell holds (10193; F704)

ISNUMBER, ISTEXT, ISNONTEXT, TYPE and T answer as COUNT counts the cell: a typed day, month or hour is a figure. A quarter (Q1 2026) is its words, as in a workbook (the reviewer's verdict, 26 December 2026). Words of the form Text, a heading, words written in the formula and words a formula makes (TEXT) are words.

| Cell | ISNUMBER | ISTEXT |
|---|---|---|
| 2026-01-05, 5 Jan 2026, Jan 2026, 9:05, 1-2-26 | TRUE | FALSE |
| n/a, 3-4, A-7, Q1 2026 | FALSE | TRUE |
| 2026-01-05 in a cell of the form Text | FALSE | TRUE |

## 6. Two part numbers (10194; F706)

Part: 3-4, 1-2-26, 12-05-2026, 01-02-26, A-7.

| Formula | Says | `main` |
|---|---|---|
| `=COUNTIF(part,"1-2-26")` | 1 | 2 |
| `=COUNTIF(part,"<>1-2-26")` | 4 | 3 |
| `=COUNTIF(due,"5 Jan 2026")` over 2026-01-05 and 5 Jan 2026 | 2 | 2 |

**The column decides** (the coordinator, 26 December 2026): where it holds a code, words with a digit that are no day, no month and no hour (A-7, 3-4, TBC1), or a plain figure, two words that may be a part's number are the words they are to a condition. Only words with a year of two figures (1-2-26) can be a part's number there: a whole year (01-03-2026) and a month in figures (2026-01) are always the day or the month they are, whatever stands beside them. Where every such word reads as a day they are days, as on `main`:

| The column | Formula | Says | `main` |
|---|---|---|---|
| 05-01-2026, 5-1-2026, n/a | `=COUNTIF(column,"05-01-2026")` | 2 | 2 |
| 05-01-2026, 5-1-2026, A-7 | the same | 2 | 2 |
| 2026-01, 2026-02, 2026-03, Total9 | `=COUNTIF(column,"2026-2")` | 1 | 1 |
| 01-02-26, 12-05-26, 3-4-26 | `=VLOOKUP("1-2-26",column,1,FALSE)` | #N/A | #N/A |

- Every function with a condition goes by this. `=` between two cells, MATCH and an exact look-up go by the letters of two such words, a whole year or not, as 10130 has it: so the three always agree, and a doubt is said (#N/A), never settled in silence.
- FY26, H1 2026, W12 2026 and 1/2026 are spans of time, no codes; n/a says nothing.
- Beside any other way to write that day they are the day: 1-2-26 is counted with 1 Feb 2026.
- **Limit**: a column of part numbers that all happen to look like days is a column of days, as on `main`.

**What changed of `main`'s 1,920 recorded answers**: 25, each listed in `tests/days_since.json`. 12 are F706's own list, 3-4, 1-2-26, 12-05-2026, 01-02-26, A-7: six formulas (four COUNTIF, a SUMIF, a SUMIFS), each with and without the form Text, took 1-2-26 and 01-02-26 for one part. 13 are ISNUMBER of a typed day, month or hour, which said FALSE of what COUNT counts.

## 7. Into a workbook

A formula over hours that another program reads as words (MAX, SUM, COUNTIF, a comparison) goes out as its result; `=E2*24` and `=E2+E3` stay alive. So do ISNUMBER and the like over days; over what goes there as words they go as their result.
