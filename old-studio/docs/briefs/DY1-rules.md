# DY1: what is taken for a day, and what never is

Written 26 December 2026 by the step's worker, as `docs/briefs/DY1.md` asks. One rule for a data source's sheet, a column of one's own, a table on a slide and on a dashboard. Decisions 10130 to 10134.

A file's day stands in its cell as words ("2026-01-05", "5 Jan 2026"). A file written month first is turned as it is read, so the sheet shows "5 Jan 2026" already: the order of another country is settled before a formula sees it.

**Written anew on 26 December 2026 after the review of e21883a2.** The first rule told part numbers from days by the share of codes in their column. One "FY26" among four months, or one "TBC1" among days typed by hand, made a SUMIF of 14 say 0. The bound since then, the coordinator's: **what a formula takes for a day on `main` stays a day; the step only adds days where `main` compares words; a doubt is decided cell by cell, never by a share of the column, and in doubt a figure stays what it is on `main`.**

## 1. Which words are a day (10130)

Each cell by itself, by the app's one reader of a day; what stands beside it never changes it.

| Words | What they are |
|---|---|
| 2026-01-05, 5 Jan 2026, 05/01/2026, 5.1.2026, 12-05-2026, 1-2-26, with an hour or without | a day |
| 9:05, 2:30 pm | an hour, a part of a day |
| Jan 2026, 2026-01 | a month: its first day beside a day or a figure; alike to the same month only, never to 1 Jan 2026 |
| Q1 2026 | a quarter: its first day beside a day or a figure; alike to its very words only |
| 3-4, 1-2, A-7, 2026-13, TBC1, H1 2026, W12 2026, FY26, 2026, 31/02/2026, n/a | never a day |
| 1,200.50, 25%, (15) | the figure they are; never a day |

**The one doubt**: words in figures alone with a short year or a dash (`1-2-26`, `12-05-2026`, `2026-01`, `5/1/26`) may be a part's number. Beside a day or a figure they are the day, as MAX, COUNTIF and sorting take them already. Two of them written differently (`1-2-26` and `01-02-26`) are not made one by this step: `=` and the exact look-ups go by their letters, as on `main`. One looked for that stands in the list itself is found as it is, for the nearest too.

## 2. How a day is compared (10131)

The cells: Due 2026-01-05, 2026-02-10, 2026-02-11, 2026-03-01, (empty), 2026-03-09. Paid 5 Jan 2026, 31/01/2026, (empty), 01/03/2026, n/a, 2026-04-01.

| Formula | Right | `main` |
|---|---|---|
| `=IF(due1>DATE(2026,2,28),"late","ok")` | ok | late |
| `=due1=DATE(2026,1,5)`, `=due1=paid1`, `=due1="5 Jan 2026"` | TRUE | FALSE |
| `=SUMPRODUCT((due>DATE(2026,2,28))*1)` | 2 | 5 |
| `=MATCH(paid1,due,0)`, XLOOKUP, VLOOKUP, HLOOKUP | row 1 | #N/A |
| `=VLOOKUP(DATE(2026,2,20),due...,TRUE)`, LOOKUP | the row of 2026-02-11 | #N/A |
| `=SWITCH(due1,DATE(2026,1,5),"yes","no")` | yes | no |
| an empty cell `>DATE(2026,2,28)` | FALSE | the same |
| n/a `>DATE(2026,2,28)` | TRUE: words stand after figures | the same |

**What must stay as on `main`, letter for letter** (MAX, MIN, COUNT, AVERAGE, COUNTIF, SUMIF, the conditions of the IFS, RANK, sorting):

| The list | Formula | Stays |
|---|---|---|
| 2026-01, 2026-02, 2026-03, 2026-04, FY26 beside 1, 2, 4, 8, 16 | `=SUMIF(A2:A6,">="&DATE(2026,2,1),B2:B6)` | 14 |
| the same | `=COUNT(A2:A6)` | 4 |
| Q1 2026, Q2 2026, Q3 2026, FY26 | `=COUNT(...)` | 3 |
| 05-01-2026, 12-02-2026, 09-03-2026, TBC1 beside 1, 8, 16, 32 | `=COUNTIF(A2:A5,">"&DATE(2026,2,1))`, SUMIF | 2, 24 |
| 3-4, 1-2-26, 12-05-2026, 01-02-26, A-7 | `=COUNTIF(A2:A6,"1-2-26")` | 2 |
| the same | `=MAX(A2:A6)` | 12 May 2026 |
| 2026-01, 2026-13, 2026-27 | `=COUNT(...)` | 1 |

COUNTIF over part numbers that look like days is a find for the list, not of this step.

- An exact look-up takes the very same words first, and only where there are none the same day. So whatever was found before is found still.
- A range that holds a plain figure stays a range of figures for MAX, COUNTIF and the like (point D110); a comparison cell by cell reads each cell by itself.
- Written in the formula in quotes, a whole date and a month by its name are a day. An hour (`"1:10"`), a quarter and words that may be a part's number stay words beside a figure, as on `main`: words stand after figures.
- A cell of the form Text is words in a comparison and in an exact look-up, as on `main`; what takes it for a day on `main` does so still.

## 3. What was kept before (10132)

The rule holds for a formula kept from before too: its figure was wrong. A source's figures are worked out anew by DW1's own mark, once, said in its one line, the version before in Earlier versions.

## 4. A column moved in the view (10133)

An order to look at: no figure and no address changes, before a Save and after it. In Edit a moved column takes the formulas that name it along, as a spreadsheet does.

A range whose columns stand apart in the view stays **one** range, of the very cells in the order they were named: `=SUM(B2:C4)` reads `=SUM(HSTACK(B2:B4,D2:D4))` there. It is never cut into two parts of a function, since a range is judged whole: whether it holds days or figures, and in which unit.

| Before the move | Stays |
|---|---|
| `=SUM(B2:C4)` over 1, 2, 3 and 10, 20, 16 | 52 |
| `=MAX(D2:E4)` over 100, 200, 300 beside days | 300, never 46082 |
| `=AGGREGATE(14,6,B2:C4,1)`, `=SUBTOTAL(4,D2:E4)` with a filter and without | the same figure |
| `=VLOOKUP("Rome",A2:D4,4,FALSE)`, `=COUNTIF(B2:C4,">9")` | the same figure |

**Limits, the same on `main`**: what counts places instead of naming cells says another thing once a column is dragged in the view: `=INDEX(2:2,4)`, `=MATCH("Price",1:1,0)`, `=OFFSET(A2,1,3)`, `=INDIRECT("C2")`, `=COLUMN(D2)`, `=ADDRESS(2,COLUMN(C2))`. A range that ends in a function, `=SUM(B2:INDEX(A2:D5,1,3))`, says #REF! where the columns it looks in stand apart.

## 5. In a downloaded workbook (10134)

| Cell | Goes out as |
|---|---|
| Q1 2026, 2026 Q1 | its words |
| 2026-01, 2026-1 | that month, written as it stands |
| Jan 2026 | that month, written Jan 2026, as today |
| H1 2026, W12 2026, 2026-W12, 3-4, FY26 | their words, as today |
| 1-2-26 | a day, as today |

A formula that takes a quarter for a day, asks for a day in figures (`COUNTIF(A2:A9,"1-2-26")`, read there by the country), or says another thing there for any other reason, goes out as its result.
