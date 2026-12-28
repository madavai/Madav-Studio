# FN2: the rules of an answer that fills several cells

Written 25 December 2026 by the step's worker, before the drawing, as `docs/briefs/FN2.md` asks. One rule each, for a data source's sheet, a slide's table and a dashboard's table alike; where a place differs it says so and why. Decisions 9656 to 9667.

The list every case below reads, on one sheet (row 1 the headings; C5 is empty, C7 holds a word):

| | A Country | B Product | C Units |
|---|---|---|---|
| 2 | France | Pens | 40 |
| 3 | Spain | Paper | 15 |
| 4 | France | Ink | 25 |
| 5 | Italy | Pens | |
| 6 | Spain | Pens | 60 |
| 7 | France | Paper | late |

**The words used**: the *first cell* holds the formula; the *answer* is what it gives, so many rows by so many columns; a *filled cell* is a cell the answer lies over, never the first one. A filled cell holds nothing of its own.

## 1. Where an answer stands (9656)

| Case | What the reader sees | What he is told |
|---|---|---|
| `=FILTER(A2:C7,A2:A7="France")` in E2 | E2:G4 = France, Pens, 40 / France, Ink, 25 / France, Paper, late | E2 pressed: the formula, and "It fills E2 to G4." |
| `=SORT(C2:C7)` in E2 | 15, 25, 40, 60, late, 0 (figures, then words, then the empty cell) | the same |
| `=A2:A7` in E2 | the six countries | the same |
| `=C2:C7*2` in E2 | 80, 30, 50, 0, 120, #VALUE! | the sixth cell alone says why: C7 holds "late" |
| `=SUM(C2:C7*2)` | #VALUE!, one cell | C7 holds "late" |
| `=SUM(IF(ISNUMBER(C2:C7),C2:C7*2,0))` | 280, one cell | |
| An answer of one row and one column | a cell as every formula's | |

- An empty cell of the list is 0 in an answer, as any formula that names an empty cell says 0; a word stays its word; a day stays a day, written as its own cell writes it; an error stands in its own cell and nowhere else.
- **A day, a month or an hour typed in a cell is that day everywhere** (set right after the review): put in order, compared, counted once of each kind, grouped and looked for as the day it is, however it is written, never by its letters. Days 1 Mar, 10 Feb and 5 Jan 2026 in D2:D4: `=SORT(D2:D4)` is 5 Jan, 10 Feb, 1 Mar; `=FILTER(D2:D4,D2:D4>DATE(2026,2,28))` is 1 Mar. Each cell of an answer is written as a day where it is one, by itself: `=D2:D5+1` over an empty D5 ends in 1.
- **Nothing answered** (`=FILTER(A2:C7,A2:A7="Peru")`): the first cell says `#CALC!`, and "No row passes the test. Give a third part for what to show then, such as "None"." With the third part: that word, one cell.

## 2. Something in the way (9657)

The answer needs every cell it lies over empty. A look, a format, a colour or a border is nothing in the way.

| Case | What the reader sees | What he is told |
|---|---|---|
| E2 needs E2:G4, F3 holds `North` | E2 says `#SPILL!`; F3 stays; E3, E4 stay empty | "There is something in the way: F3 holds "North"." and what to do: "Empty that cell, or move the formula to a free place." |
| F3 holds a space alone | the same | "F3 holds only a space." |
| F3 lies in a merged cell | the same | "F3 is a merged cell." and "Split the merged cell, or move the formula to a free place." |
| Two answers want one cell | the one that begins higher up (then further left) stands; the other says `#SPILL!` | "F3 belongs to the answer of D2." |
| The Total row is reached | rows are put in over it in the same act (section 3); none can be: `#SPILL!` | "The Total row is in the way." |
| What was in the way is emptied | the answer lies there at once | |

Nothing is ever written over, nothing is moved aside, in any of them.

## 3. Growing and shrinking; no room (9658)

- The data changes, the answer is as long as it now is: C3 made 0 or a row added in the list read, at once; cells it no longer reaches are empty again.
- **Too few rows or columns**: as a paste does, the sheet or the table gets those it lacks in the same act (one step of Undo). In a data source with a Total row they go in over it. A page's table grows up to its own limit (60 rows, 12 columns).
- **Where no act made it** (a newer file, a watched folder, another source or another tab's Save brought more rows):

| Where | What happens | What the reader sees |
|---|---|---|
| A data source's sheet | the missing rows come by themselves, empty, at the foot (over the Total row), where the figures are worked out anew after the other source; never while a cell is in hand (it comes as the hand leaves it) | the longer answer, its charts with it; nothing typed moved |
| A table on a slide, on a dashboard, presented, in a file | the same by itself, up to its own limit, as its figures are read anew, where the cells under it are empty; nothing else of the slide moves | the longer answer |
| It would cover something typed, or the limit is reached | nothing is moved, nothing is covered | `#SPILL!` and the sentence, in the show and in a file too; in the panel **Add them** where rows can be added. Never a part of an answer in silence; a table that is only read says it in its cell: "#SPILL! B3 is in the way", "#SPILL! 69 rows are missing" |

- **What counts as a row**: rows that hold only an answer are rows as any other: a chart, a count, a filter and the CSV read them as they are seen. The answer grows, they grow with it; it shrinks, the cells it left are empty and no chart, count or file holds a row left from before (an empty row is no row of the data, as today).
- It never takes a row or a column away again: empty ones stay, a Save leaves out empty rows at the end, as today.

## 4. What may be typed (9659)

- A filled cell takes no word, no formula, no paste, no fill, no list, no tick, no cut, no replace: the act does nothing at all, and says "This cell belongs to the answer of E2. Change the formula there." with **Go to E2**. It holds for every act that writes, by one question, `PORTAL.cells.lies`.
- An act whose range holds the first cell too (Delete over E2:G4, a paste over all of it) is done: the formula goes, its answer with it. Delete over filled cells and typed ones together empties the typed ones; over filled cells alone it says the sentence above.
- The bar over the cells shows, in a filled cell, the first cell's formula in grey; it is not typed in there.
- A look, a number's form, a colour, a border, a width: put on a filled cell as on any other. A merge over one is refused with the sentence.

## 5. Read by others (9660)

| Case | Answer |
|---|---|
| `=E3` where E2 fills E2:G4 | France, as any cell |
| `=SUM(G2:G20)` | 65: the filled cells count as figures typed there |
| `=E2#` | the whole answer, again |
| `=ROWS(E2#)`, `=SUM(INDEX(E2#,0,3))`, `=COUNTIF(E2#,"France")` | 3, 65, 3; it grows with the answer, no address to change |
| `=E3#` (no first cell), `=A2#` | `#REF!`: "E3 holds no formula that fills cells." |
| E2 reads one of the cells it fills | `#CYCLE!`, as any ring |

## 6. Rows, columns, sort, filter (9661)

- **A row put in or taken out** inside the answer: the typed cells beside it move, the answer lies again from its first cell without a gap. **Its columns are one thing** (set right after the review): none is moved, put in between or taken out alone, "The answer of E2 lies over these columns: move them all together."; the whole of it moves along, and a Save or a look never puts another column between them. The first cell's own row taken out takes the formula and its answer (Undo brings both).
- **Sorting the rows**: the columns an answer lies over keep their place, first cell and answer, and it is worked out anew from the sorted list; every other column goes with its row. Such a column that also holds typed words in those rows: refused, "The answer of E2 lies over these rows, beside words typed there. Give it columns of its own first." Sorting *by* a filled column: refused, "This column is the answer of E2 and stands in its own order. Use SORT in the formula." In the view (an order to look at, nothing moved) every row goes with all it shows.
- **A filter** hides rows with what they show; the answer keeps its cells. It reads the whole list, hidden rows too, as every formula does (SUBTOTAL alone asks what shows). A filter on a filled column finds what it shows.

## 7. Copy, cut, fill (9662)

- The first cell copied, alone or with its answer: the formula, its references moved as ever; it fills from where it is laid. Filled cells copied without it: their words and figures. Copied out of the app: what shows.
- The first cell cut and pasted, or dragged by its frame: the answer goes along. Filled cells alone are not cut or dragged (the sentence of section 4).
- The fill square on a first cell copies the formula; copies that want one another's cells say `#SPILL!` each with its reason.

## 8. Undo, Save, a reload, a newer file (9663)

- One act, one step: what was typed and what it filled come and go together.
- A Save keeps the words of every cell as it shows, so charts, dashboards and other sources read an answer as figures typed, and beside them where each answer lay (`ov`: row, column, how many rows, how many columns), so that opened again its cells are filled ones and not typed ones. A record without that list reads as today.
- What cannot be worked out just then (a source that is gone, the later functions' rules on their way, a downloaded page whose source is elsewhere) keeps the whole answer it had, marked as today.
- RANDARRAY is as RAND: another one only when a cell of its sheet changes; the one saved is the one shown.
- **A source with an answer, opened and saved by an old tab** (the app from before this step): that app knows neither the function nor which cells are filled, so its Save would leave the answer's words standing as if they were typed. Beside the words a source keeps, for each answer, how large it was and a short count made of its words (`built.fills`, which the old app hands on untouched). Opened here again, words that still make that count beside their formula are the answer's: they are let go, the answer lies there anew, and one line says so once. Where the old tab changed one of them, nothing is guessed: the first cell says `#SPILL!`, its sentence names the cell, and the panel offers **Empty what is in the way** (it says how many cells; one step of Undo). In a slide's or a dashboard's table nothing is left over: its filled cells hold no words of their own.
- A newer file for a source: a kept sheet's formulas go as they do today; an answer never lies over a new row: it says what is in the way.
- **A column of one's own** on a source whose data is kept: one answer a row, so a formula of several cells is refused as it is typed: "This formula fills several cells; a column needs one answer for each row."

## 9. What draws on it, and what leaves the app (9664)

| Place | Rule |
|---|---|
| A chart, a dashboard, a filter, a look-up from another source | reads the saved words: the answer as figures |
| A table on a slide, a dashboard's table; presented, printed, a small drawing | the same engine, the same cells |
| The page downloaded | as in the app; a filter pressed there leaves the answer as it is; the rules go along only where a formula asks for them |
| CSV, "With its values" | the words and figures that show |
| A workbook, with its formulas | the formula in its first cell under its name there, with the cells it fills, marked as an answer that grows; every filled cell its figure. A whole column in it goes as its rows (`A$2:A$7`): `A:A` has the heading and every empty row there. A formula that answers one cell, as a look-up does, goes as it always did |
| A workbook brought in | a formula marked so in the file fills here; one over a fixed range of cells (the older kind) too, where the app's answer has that very size, else the file's figures stay with their reason; the figures its cells held are the answer's, not typed words |
| An older formula of a file with no such mark, that names a range where one value belongs (`=A2:A7*2` in row 4) | means the cell of its own row: it comes in as `=@A2:A7*2` and shows the file's figure |

## 10. Blanks, words, errors, a ring (9665)

- FILTER keeps the rows whose condition is yes (a figure other than 0 counts as yes); a word or an error in the condition is the answer: an error, never a row left out in silence.
- UNIQUE takes "Pens" and "pens" for one, as the app's comparing does everywhere; an empty cell is one value, shown as 0.
- SORT puts figures, then words, then no and yes, then errors, empty cells last, both ways round; equal ones keep their order.
- Ranges of two sizes worked out together (`=A2:A7&C2:C4`): `#N/A` in the cells one of them does not reach; one row or one column goes with every other.
- A ring is `#CYCLE!` in the first cell, whichever cell is asked first; an answer that would lie over a cell it reads as empty is one.

## 11. 250,000 rows (9666)

- An answer is held as its rows, never a cell object each; which answer lies over a cell is found by halves; the sheet keeps where the formulas that may fill stand a band of 256 rows, so a change reads one band again.
- `=FILTER`, `=UNIQUE`, `=SORT` over 250,000 rows: each reads each column once; a scroll, a key elsewhere and a look work none of it out again (counts in `tools/check-cells.mjs` and the budgets `sheet.vol*`).
- A formula of one row filled down 250,000 rows (`=TEXTSPLIT(A2," ")`): only the rows that show are worked out.

## 12. What stood before (9667)

- A formula that answers one cell today answers that very figure: SUM, a look-up, INDEX of one cell, `=ROW(A2:A9)` (the first), `=INDEX(A2:C9,2)` (its first column).
- **What was written before keeps its answer, letter for letter, until its cell is typed again** (the coordinator's second point; one rule for a data source, a slide and a dashboard, so no line and no new place for messages is needed). A formula given several cells where one value belongs (`=C2:C7*2`, `=IFERROR(C2:C7*2,0)`) said `#VALUE!`, or what stands behind it (0). Kept from before, it is worked out by the rule of before, alive: it follows its cells as ever and says what it said. Typed from now on, it works its cells out one by one; the cell keeps that it is one of the new ones (`fa`), and nothing is written about any other formula.
- Its cell says so where it matters: on hover and in the panel "This formula stands as it was written. Open its cell and press Enter, and it works out all its cells.", with the button **Work it out anew**.
- Stricter than what was agreed for a kept `#VALUE!`, because of what reads it: `=IFERROR(E2,0)` or `=COUNT(E2:E9)` beside it would otherwise change in silence.
- An older version of the app that saves such a sheet drops `fa`: the formula says `#VALUE!` there and here, until it is typed again; never another figure.
- Several rows given to ROW or COLUMN inside another function: all of them (`=SUM(ROW(A2:A9))` typed now is 44; kept from before 2). XLOOKUP that brings back several columns gives the whole row. `=B:B` fills; a formula of a whole column is never given rows without end: it takes those the sheet has.
- An unknown function keeps the file's figure, all its cells, as today.
