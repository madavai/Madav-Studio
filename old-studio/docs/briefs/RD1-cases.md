# RD1: the rules and the page of cases, written before the build

Step RD1 (`docs/briefs/RD1.md`), 26 December 2026. "`main`" is 7754b36, read with the reader itself. Each answer was worked out by hand first; the kept check holds this list.
In the table, "words" is a grouping by the cells as written, "days" the day kept in the row and grouped by its month.

## The rules
1. **Days among words (F283).** Under any heading: more than half of the filled cells are whole days, and what is left holds no digit. Under a heading that names a date the rule is as it was. A day with a year of two digits
   and dashes (3-4-25) counts for nothing here: it may be a part number. Such a column is the month only where no column of nothing but days stands in the table; else it groups by its months. The word stays in its cell.
2. **A note under the table (F394)**, written anew on 26 December after the review. **No row `main` keeps is lost unless the file itself says that it is none.** A line at the very end with one filled cell, words, is a note only where
   - it stands after the table's one plain total (Total in the first filled cell, a figure beside it, a row over it; with a total for each group the next group may follow, so nothing is said); or
   - it stands after an empty line, in a list whose rows stand together (two rows at least, no empty line over them or between them); or
   - it begins with Note, Source, Remark and the like and a colon, and no other line says that or has a name alone; or it begins with the star or dagger a heading or a cell over it carries.
   A line with a second filled cell is a row, always. A line under a note that says nothing of itself is a row, and then so is the note. A colon, a bracket, a full stop or a star alone says nothing. "Count them" counts a note as it counts a total.
3. **What the cells hold, before the heading (F320)**, written anew on 26 December after the review. **No figure `main` has right turns.** Only for a heading whose word for a rate is margin or per cent, and only where most cells carry a sign of money: added
   up. Per cents: averaged. Plain figures say nothing, whatever their size: the heading decides, as on `main`. A price, a score, an average, a rate per hour stay averaged, also in money.
4. **Two currencies (F286).** Two currencies among the figures of one column: nothing is added up, by the rule two units have (SV1). In a new source it groups; in a source in use it stays the figure it is, not added, and its tiles say why. The same where added rows
   bring another currency. C$, A$ and $ are three; US$ and $ are one; figures with no sign beside one currency are that currency's, as today.
5. **A page of several tables (F389)**, written anew on 26 December after the second review.
   - **A new source**: each table by itself; the larger (most filled cells) is ticked, the others are offered.
   - **A table's first row is its names only where it can be told from a row**: its cells are marked as headings, or it has words over columns of figures. Where it cannot, it stays a row, and that is said. Such a table goes on with the one over it where it has the
     same columns, a heading between them or not ("South has no names of its own: its 15 rows are read with this table"); else its columns are called Column 1, Column 2.
   - The first table of a page is read as `main` reads it. The names alone in a table over the rows, and the same names said again with no heading between, are one table.
   - **A source kept from a page read as one table goes on being read so**: every table's rows, as `main` reads them. Only a source made of one table among several is met by that table.
6. **JSON (F392)**, cut down on 26 December after the third review. The list a file was read by is read cell for cell as `main` reads it: a record is a record, and no list, group or empty value beside a column changes it. Nothing in it is ever a note. Each further list is
   a table of its own, ticked. Lists and groups within the records, and the values beside the lists, are **named as not brought in**, a list of records with its count. A list in its cell with commas and a group's parts as columns are not built: F392 stays open for them. The reason:
   beside the three faults found, a Save would read "net, total" out of the kept words and take the row for a total again, so such cells need a mark of their own through every reading.
7. **A source in use keeps its kinds.** A newer file, and a Save, read each column as the kind it has there: rules 1 to 4 never turn one round.

8. **A source an older app kept with two currencies added up** opens with its total as it was. A newer file: the window says "More than one unit, so not added up: Fee" before it is used, and each tile says why there is no total.
9. **A source an older app kept with 05.01.2026 as 1 May** opens as it was. A newer file reads the day first, and the window says it before anything is used, a folder's notice too: "Datum: its days are read with the day first now. 5 Jan 2026 stood here as 1 May 2026."
10. **A source in use never holds fewer rows than `main` gives it from the same file unless the person is told, at that very place, what stayed out** (the fifteenth coordinator, 26 December). The places: the window of a newer file by hand, a watched folder's
    notice, its "Used", and a folder that takes a file by itself. What can stay out: a note under the table, the values beside a list, another table of the page, another list of the file. One function says it (`leftOut`), and every place asks it.
11. **One currency spelled two ways is one**: USD$5 and $6, AUD$5 and A$6, 5 $ CA and CAD 6 are added up, as on `main`. A currency is told only by a sign or letters of a closed list: k, M and mn beside a sign say how much, never what money.
12. **What `main` reads is the floor, held in the reader itself** (the fifteenth coordinator, 26 December). A rule of this step may add. It takes away a row only for F394's reason (the line is a note by the file's own word), and a column's being a figure only for F286's (two real currencies).
    Where the reason is not certain, `main`'s reading stands: so a line after an empty line or a total that begins further in than the names (`,Plan`) is a row whose name is missing. **Whatever is left out is said with its count**, also where only three of them are named.

**The check of rule 12**: `tools/check-floor.mjs` makes files at random from a seed (lists with commas, semicolons and tabs, pages, JSON with lists, groups, empties and further lists, cells handed over as text and saved again) and reads each as a new source and as the newer file
of a source kept on `main`. It knows each reason because it made the file. 1,200 files against `main`'s kept answers in the suite; once 480,000 live beside `main`'s reader. The head that was sent back (92a6227) is red in 8 of its lines.

**The check of rules 5 and 10**: every table of the repository's files, the untidy ones, the points' own and lists made at random, read as a new source and as a newer file of a source in use. The rows taken and the rows named as left out are together
never fewer than `main` counts (its numbers are kept in `tests/aswritten_main.json`), and where no row is named the sums are `main`'s, but for what rules 1 to 4 change by their own words. The places themselves are pressed in the walk's block "RD1".

## The cases
| Cells | Heading | `main` | Worked out |
|---|---|---|---|
| 31.12.2025, 05.01.2026, 17.02.2026 | Datum, Paid on, Worth, Code | days | days, no total |
| 05.01.2026, 06.01.2026 | Datum | **1 May, 1 June** | 5 and 6 January: a date with full stops has the day first (with strokes, 05/01/2026 and 06/01/2026, the rule stays as it is) |
| 1.234,50 and 99,90 beside them | Preis | 1234.5, 99.9 | the same, total 1334.4 |
| 00012, 00013, 14 (a list; a workbook's text cell) | Order, Worth, Date | words | words, no total |
| 31.12.2025, offen, 05.01.2026 | Datum, Paid | **words** | days Dec 2025 and Jan 2026, "offen" in its cell |
| 12/31/2025, open, 01/05/2026 | Paid | **words** | 31 Dec 2025, 5 Jan 2026 (month first: 31 is no month) |
| 03/04/2026, open, 05/06/2026 | Paid | **words** | 3 April, 5 June (day first, as a column without words; 03/04 beside 05/04 is March and May there, and so it is here) |
| 2025-12-31, (blank), open, 2026-01-05 | Paid | **words** | days; the blank stays blank |
| 31.12.2025, offen, offen, offen, 05.01.2026 | Paid | words | words: less than half are days |
| 31.12.2025, tbc, TBC, tbd, -, n/a, ?, 05.01.2026 | Paid | **words** | days: such a stand-in counts neither for nor against, and stays in its cell |
| 31.12.2025, tbc, tbc, offen | Paid | words | words: one day, one word |
| 2025-12-31, 12, 2026-01-05 | Paid | words | words: a figure among them |
| 31.12.2025, 45.13.2026, 05.01.2026 | Paid | words | words: no such day, and it holds digits |
| 3-4, 5-6, x, 7-8 and 3-4-25, 5-6-27, x, 7-8-22 | Part | words | words |
| 2024, 2025, offen | Paid | words | words |
| 0711 123, 555-1234, 01.23.45.67.89, +49 170 1234567 | Tel | words | words |
| -$5, ($6), $7 | Fee | -4 | -4 |
| $5, €6, £7 | Fee | **18** | not added up; three groups |
| $5, $6, 7 | Fee | 18 | 18 |
| 5 EUR, 6 USD, 7 EUR; a workbook's formats $ and € | Fee | **18** | not added up |
| $1200.50, $300, $99.50 | Margin | **average 533.33** | 1600 |
| 1200.50, 300, 99.50 and 45, 38, 52, -120 | Margin, Margin EUR | average 533.33 and 3.75 | the same: plain figures |
| 12%, 30%, 9% | Margin, Sales | average 17% | average 17% |
| 0.12, 0.3, 0.09 and 12, 30, 9 | Margin | average | average |
| $12, $30, $9 | Price, Average fee | average 17 | average 17 |
| Pen 2, Ink 3, Total 5, "Note: made up" | | **3 rows** | 2 rows; the note named |
| Pen 2, Ink 3, "Ben" | | 3 rows | 3 rows |
| "Item, Units", Pen 2, Ink 3, "Project: Alpha, 5" (a space after the comma) | | 3 rows, 10 | the same |
| Task, Owner: Plan Ann; Build; Follow up: call Ben; Paint; Clean | | 5 rows | the same |
| the same with "Note: call Ben" in the middle or last | | 5 rows, 3 rows | the same: a name alone is usual there |
| Pen 2, Ink 3, "(to be hired)", "Call Ben about it.", "* Ben Miller" | | rows | the same |
| an empty line between every row, "Ben" last; Pen 2, Subtotal 2, Ink 3, Subtotal 3, "Ben", "Cara" | | 4 rows | the same |
| 4,000 lists made at random of which the file says nothing | | every row | every row |
| table of 2 rows, table of 1 row (X, Y / p, 9) | | **4 rows, no total** | 2 rows, Units 5; the other offered |
| Jan (20 rows), Feb (20 rows, the same names), each under its heading: new | | 41 rows, the names as one | 20 rows, Feb offered |
| the same kept on `main`, a newer page (21 and 20) in its folder | | 41 Units | 41 Units |
| North (names, 20 rows), South under a heading (15 rows, no names) | | 35 rows | 35 rows, South named |
| the same, South with three columns | | 35 rows | North 20; South offered: 15 rows, Column 1 to 3 |
| `{"n":"A","tags":["a","b"],"more":{"x":1}}` | | two empty columns, nothing said | the same columns; "not brought in: tags, more" |
| `[{"n":"Ann","u":30,"tags":["net","total"]},{"n":"Ben","u":6,"tags":["gross"]}]` | | 2 rows, 36 | the same |
| `discount` 5, [], 7 in three records | | 12 | 12 |
| `[{"price":3,"size":{"w":1,"h":2}}]` | | read, size empty | the same; size named |
| 5 k$, 3 M$; 5 k$, $300; 5 M£, £3 | Fee | 3,005,000; 5,300; 5,000,003 | the same |
| 5 k$, 3 k€ | Fee | 8000 | not added up |
| Pen 2, Ink 3, Total 5, then Cash, Card, Loan, Gift, Bond | | 7 rows | 2 rows; "5 lines, the first of them line 5 … “Cash”, “Card”, “Loan” and 2 more" |
| `{"rows":[2 rows],"items":[1 row]}` | | **2 rows, nothing said** | two tables: 2 rows and 1 |
| each column above over 250,000 rows, in parts and whole | | | the same answer, and no slower than `main` by more than a tenth |

F286's text in the list says 35; $5, €6 and £7 come to 18 on `main`. The fault is the same.
