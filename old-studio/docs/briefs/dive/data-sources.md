# Data sources beside a spreadsheet program: what is there, partly there, half built, missing (RV1, one third of three)

Tried on 23 December 2026 on today's `main` (d870b5d2), the built app, in a browser with a real mouse and real keys (1440 by 900; the phone at 390 by 800 by touch). Files brought in: small order lists, a list of people, seven odd CSV files, a workbook of three sheets with formulas, colours, a note, a link and a list, a list of 60,000 rows, the example's 93,781 rows. "Read" marks a row that was only read in the code or only looked for on the screen. No chart, no pivot, no macro, nothing to remove.

How to read "Planned": a step with a brief (XH1, XH2, RC1, FV1, FN2, FN3, OE1, MS1a, PV3, PV4), a step of the plan without a brief (MS1b, OE2, DA4d, DA4e, DA5, DA7, DA10), or **"named only"**: it stands in the owner's approved order (one engine, then the most used additions, then the larger pieces; D-23) and no step holds it yet. "No" means nothing was found that plans it. "Decided" is an earlier decision of the owner's.

## 1. Bringing files in

| What people do | How often | In the Studio | What was tried and what happened | Planned already | Size and recommendation |
|---|---|---|---|---|---|
| 1. Bring in a list with dates and see each day | daily | **half built** | An order file with 2026-02-15: the cell and the field over it say "Feb 2026"; the day is gone from the sheet, the filter (months only) and the download. Written as a Day it says "1 Feb 2026", a day the file never held. Dates typed by hand keep their day | No (only "the month kept on its column", no brief) | **L**. Keep the day the file gave as the cell's own value; the month stays what charts group by, worked out from it |
| 2. Dates written with full stops (31.12.2025), usual in much of Europe | daily | **half built** | Under the heading Date they are read (as months). Under Datum or Paid on they become the figure 31,122,025 and are added up | No (IN1 did days written with a month's name) | **S**. Read a column of nn.nn.nnnn as days under any heading. A fault |
| 3. Numbers that name things (00012, order 00001) | daily | **half built** | Phone, Postcode and Code kept their noughts; SKU, Invoice and Order lost them: 00012 became 12 and was added up, also from a workbook where the cell was text | No | **S**. A column where a value begins with a nought is words, whatever its heading. A fault |
| 4. The columns in the order of the file | daily | **half built** | Order, Region, Product, Date, Units, Price, Sales, Channel came in as Order, Region, Product, Channel, Date, Units...; a workbook's first column Order stood fourth. The download keeps the new order | No | **M**. Keep the file's own order in the sheet; the groupings, the month and the figures stay the reader's business |
| 5. Empty cells stay empty | daily | **half built** | An empty e-mail shows the words "Not given" in the sheet, in Edit and in the downloaded file | No | **S**. Show it pale or empty in the sheet, write nothing into a file; "Not given" stays a chart's word |
| 6. Money and per cents of a file | daily | **half built** | $10.50 came in as 10.5 with no sign; 25% came in as 25. The same typed in the sheet keeps its sign and is 0.25 | No | **M**. Read the sign and the per cent as the cell's form, one meaning everywhere |
| 7. Figures with a comma or a full stop (1.234,50), brackets for minus | weekly | **there** | 1.234,50, 99,90, -15,00 and (20,00) all read right; semicolons and old accents (Zürich) too | | |
| 8. A title over the table, a total row under it | weekly | **there** | The title was passed over, the row Total left out | | |
| 9. A workbook's formulas | weekly | **missing** | F2 was D2*E2 in the file; here a figure with no formula | MS1b | As planned |
| 10. A workbook's look: colours, bold, widths, number forms, frozen rows | weekly | **missing** | The heading's fill, a yellow cell, dollar form, width of 30, frozen first column: none came in | No (MS1b names dates and per cents alone) | **M**. Bring in what the engine can wear already; say in one line what it cannot |
| 11. A workbook's rules, lists to choose from, notes and links | weekly | **missing** | A list, a colour rule, a note and a link in the file: none came in, nothing was said | No | **M**. After 10; until then name what was left out |
| 12. Several sheets in one file | weekly | **partly** | The window lists the sheets with a tick each and makes a data source of each; not tabs of one | MS1a | As planned |
| 13. A newer file of the same list | weekly | **partly** | It asks well (rows now, rows in the file, columns kept 8 of 8). It does not say which rows are new, gone or changed; after hand changes it is "Replace: your 1 change is lost" or "Keep mine", nothing between; a bold cell was lost too | DA4d, DA10; the look OE1 | **L**. Keep hand changes by the row's own name and play them again |
| 14. Files put one under the other (January, February) | weekly | **partly** | Read: only a watched folder or drive has "Add"; Upload only replaces | No | **M**. Upload asks Replace or Add; two data sources put under each other by their headings |
| 15. A table from a web page or an address that refreshes | rare | **missing** | Read: the ways in are Upload, Folder, Drive, Start empty | No | **M**. Last; needs a server for most addresses |
| 16. Other kinds of file (older workbooks, open documents, PDF tables) | rare | **partly** | Read: spreadsheet .xlsx, CSV, text, JSON, HTML are taken | No | **S**. The kind words name the way out; open documents first |

## 2. Typing, copying, moving

| What people do | How often | In the Studio | What was tried and what happened | Planned already | Size and recommendation |
|---|---|---|---|---|---|
| 17. Type over, Enter goes down, the last row grows | daily | **there** | Enter on the last row made a new one | | |
| 18. Undo by the keys after any act | daily | **half built** | Ctrl and Z works after typing. After any press in the panel, the quick bar or the right click it does nothing, nor do the arrows: the keys are no longer in the sheet. The Undo button works | No | **S**. After every act the keys go back to the cell in hand. A fault met every few minutes |
| 19. Leave, close or reload while editing | daily | **missing** | A cell typed, then back to the home, or a reload: the change was gone, nothing was asked or said | No (today's rule says the cells are let go) | **M**. Keep the unsaved sheet on this device and offer "Go on where you were"; no question needed |
| 20. Ctrl and S saves | daily | **missing** | Still in Edit, nothing saved | No | **S**. The same as the button Save |
| 21. Fill down, series, months | daily | **partly** | 1, 3 dragged gives 5, 7... 13. A double click on the square and more | XH1 | As planned |
| 22. Fill by example (type "Ann", the rest follows) | weekly | **missing** | First names typed beside full names: nothing offered, Ctrl and E does nothing | No | **M**. Offer the rest in pale words, Enter takes it; tried first on parts of a neighbour's words, joined words, capitals |
| 23. Paste as values, as the look, turned | daily | **missing** | Ctrl and Shift and V pasted the formula and the bold | XH1 | As planned |
| 24. Paste from another program with its look | daily | **missing** | A yellow bold cell from a web page came in as plain words | No (XH1 pastes only the look of our own cells) | **M**. Read fill, bold, colour, alignment, number form from what is pasted |
| 25. Copy to a mail or a document as a table | daily | **missing** | Only plain text is put on the clipboard: no grid, no look | No | **S**. Put a table beside the plain words |
| 26. Paste a picture | rare | **missing** | The cell chosen was emptied without a word | No | **S** for the fault (say no, change nothing); pictures in cells: later, L |
| 27. Several rows chosen, insert as many | daily | **half built** | Rows 3 to 5 chosen, Row above: one row came | XH1 names the keys, not the number | **S**. As many as are chosen, and the words say so |
| 28. Insert, delete, move, hide, sizes | daily | **there** | By the right click and the panel; hidden shown again by Show all | XH1 (keys, double click on the hidden place) | |
| 29. A new column by + Column, filled, saved | daily | **half built** | Its heading left empty and one cell typed: at Save a row of the data was taken for the headings, 5 rows became 3 and the page said "No longer there: Visit, City, Amount" | No | **S**. Give it a name of its own at Save. The gravest fault met |
| 30. A new line in a cell | weekly | **missing** | Not tried again (XH1's list) | XH2 | As planned |
| 31. Type in the last column's next cell, or far below | daily | **partly** | A saved source ends at its last row and column: no empty cells beside it, only + Row and + Column | No | **S**. Show some empty rows and columns in Edit; they are kept only when filled |
| 32. Go to a cell by its name | weekly | **missing** | The box that says E3 takes nothing | No | **S**. Type B900 or a name there; with 72 |
| 33. Data source of 60,000 to 90,000 rows | weekly | **there** | 93,781 rows open in about a quarter of a second; a sort, a filter, a typed cell at once; a save about two seconds | | |

## 3. Sorting, filtering, finding

| What people do | How often | In the Studio | What was tried and what happened | Planned already | Size and recommendation |
|---|---|---|---|---|---|
| 34. Sort by one column | daily | **there** | The arrows of the heading, in the view and in Edit | | |
| 35. Sort by several columns | weekly | **partly** | One after the other works (the later press leads); no place shows or sets the levels; Shift adds none | named only | **M**. A small list: first by, then by, dragged into order |
| 36. An order of one's own (Low, Medium, High; days of the week) | weekly | **missing** | Only A to Z and Z to A | No | **S**. "My own order", the values dragged, kept with the column |
| 37. Filter by ticking values, with a field to find | daily | **there** | Works, several columns at once, cleared by one press | | |
| 38. Filter figures and words by a condition | daily | **partly** | A figure: At least, At most. Words: ticks only. No holds, begins with, top ten, above average, empty | named only | **M**. The conditions under the ticks, as tiles |
| 39. Filter dates by day, week, last month, this year | daily | **half built** | From and To by month alone | named only | **M**, with 1 |
| 40. Filter or sort by colour; only this value by a right click | weekly | **missing** | Neither is offered | DA4e (colour, no brief); RC1 (value) | **S** after RC1 |
| 41. A saved view (this filter, this order) | weekly | **missing** | In the view the filter and the order were gone after a reload | DA4e (no brief) | **M**. Kept for me at once; named views one press away |
| 42. Find and replace | daily | **there** | The bar opens with Ctrl and H, steps through and replaces all | | |

## 4. How it looks

| What people do | How often | In the Studio | What was tried and what happened | Planned already | Size and recommendation |
|---|---|---|---|---|---|
| 43. Bold, fonts, fills, borders, alignment, wrap, slant | daily | **there** | All in the card Look; bold and borders tried | PV3 shows before the click | |
| 44. Number, money, date and other forms | daily | **there** | Twelve forms with the cell's own figure; 20 or more money signs | RC1 (a code of one's own) | |
| 45. Cell styles and table styles | weekly | **there** | Eight table styles, six parts, cell styles | | |
| 46. A total row | daily | **half built** | The row comes empty, each sum is put by hand. After Save it is counted as data: the line under the sheet went from 582 to 1,164 | No | **S** for the fault: never data. **S**: sums put at once, a list in the cell for average, count |
| 47. Colour by value: scale, bars, arrows, a rule, top, duplicates | weekly | **there** | Each drawn at once | | |
| 48. Several rules on one column, their order | weekly | **missing** | A second rule takes the first one's place | named only | **M**. A list of rules, dragged into order, each with a switch |
| 49. Colour a whole row by one column; a rule by a formula; dates (late, this week) | weekly | **missing** | Above, Below, Between, Holds; colours the cell alone | named only (whole row); the rest no | **M**. "Colour: the cell, the row"; dates as tiles; "a formula" last |
| 50. Colour by value on words | weekly | **partly** | A column of words begins with "Above 0", which colours nothing | No | **S**. Words begin with Holds and their own values |
| 51. More signs (traffic lights, flags, ratings) and own limits | rare | **partly** | Arrows and dots, limits set by the app | No | **S** |
| 52. Merge cells | weekly | **partly** | On a sheet made by hand; refused with a reason on a file's rows | Decided | |
| 53. Freeze up to here | weekly | **half built** | In Edit the first column alone; in the view "Hold here" holds up to any column. Rows below the headings: neither | No | **S**. One act, "Freeze up to here", in both |
| 54. Group rows by a column with sums | weekly | **there** | By Product, sums per group, shut and opened | | |
| 55. Group chosen rows or columns by hand, two levels | rare | **missing** | One column only | No | **M** |
| 56. Zoom of the sheet | weekly | **missing** | Read: nothing for it but the browser's | No | **S** |

## 5. Rules for what is typed, notes, protection

| What people do | How often | In the Studio | What was tried and what happened | Planned already | Size and recommendation |
|---|---|---|---|---|---|
| 57. A list to choose from in cells | weekly | **partly** | A list; its values are typed with commas, not taken from a column or another data source. "Atlantis" typed outside it stands with a red corner, no words | No | **S**. "From a column"; the reason said as it is typed |
| 58. Only a whole number, a date between, a length; a message; refuse or warn | weekly | **missing** | Only the list and the tick | named only | **M**. One card "What may be typed", with the kind words shown there |
| 59. A tick in cells | weekly | **partly** | On a column of Shop and Web every cell showed an empty box; the words were hidden, no warning | No | **S**. Offer it on empty or yes and no columns; else say what will happen |
| 60. Checks of a column | weekly | **half built** | Two are proposed, each a switch. The limits cannot be changed (10 to 87, from the data itself), none can be added; 9,999 typed was found after Save, not while typing; the row is not marked | DA5 is built so far; no step for these | **M**. Press the sentence to change it; add one; the cell marked as it is typed |
| 61. A note or a comment on a cell | weekly | **missing** | No act, no key | named only (notes) | **M**. A note first (a corner, words on hover), answers later with the workspace |
| 62. A link in a cell | weekly | **missing** | An address typed stays words; Ctrl and K does nothing | No (FN3 has the function) | **S**. An address opens by a small sign; Ctrl and K puts one on words |
| 63. Lock cells, a column, the headings | weekly | **missing** | No act | named only | **M**. "Keep from changes" per column, with OE1's one reason |
| 64. Two people at once; who changed what | weekly | **missing** | Not tried with two people. Read: kept in one browser | Decided: typing together left out | See 78 |

## 6. Formulas

| What people do | How often | In the Studio | What was tried and what happened | Planned already | Size and recommendation |
|---|---|---|---|---|---|
| 65. A formula by clicks, by headings, also from another data source | daily | **there** | A look-up from Managers brought "Ann"; the cards read as sentences | FV1, PV4 | |
| 66. The function's name and its parts offered while typing | daily | **missing** | =SU and =SUM( : nothing under the cell | FV1 shows parts in the panel, not at the cell | **S**. A short list under the cell, Tab takes it |
| 67. F4 for $ signs | daily | **missing** | F4 changed nothing | XH1 | As planned |
| 68. The chosen cell shows its result | daily | **partly** | A chosen cell shows its formula (or 2.5 for €2.5) in place of what it says; the field over it says it already | No (an earlier choice) | **S**. Ask the owner: result in the cell, formula in the field |
| 69. A date plus days is a date | daily | **half built** | 19/03/2026 + 7 shows 46107, also after Save; made a Date by hand it is right | No | **S**. A date plus or minus a number wears the date's form. A fault |
| 70. Errors explained | weekly | **partly** | A sentence on hover ("It uses a name the sheet does not know."); the card Formula says nothing of it | FV1 | As planned |
| 71. What feeds a cell, and what reads it | weekly | **partly** | The cells it reads are framed in colours; what reads this cell: nothing | No | **S**. "Used by" in the card, a press goes there |
| 72. Names for cells and lists (Tax, Regions) | weekly | **missing** | Read: none. Headings do much of it | named only | **M**. Name what is chosen in the box at the left; offered in formulas and lists |
| 73. FILTER, UNIQUE, LET and the single functions still missing | weekly | **missing** | =FILTER, =LET, =RAND say #NAME? | FN2, FN3 | As planned |
| 74. What must this be so that the result is...; a table of what ifs | rare | **missing** | Read: none | No | **M**. "Reach a result": three choices, the answer shown before it is kept |

## 7. Tidying and joining

| What people do | How often | In the Studio | What was tried and what happened | Planned already | Size and recommendation |
|---|---|---|---|---|---|
| 75. Remove duplicates, spaces, capitals, split, fill, look-alikes | weekly | **there** | Duplicates: found 1 of 7 rows and named them before anything was done | | The sign to split at should be the one the column holds (it began at Comma on full names) |
| 76. Join with another data source | weekly | **half built** | Joined by Region: a chip "Region → Managers" and nothing else. No column Manager or Target in the sheet, no word on rows without a match | No | **M**. Tick the columns to bring; they stand in the sheet, "Found for 27 of 40 rows" |
| 77. Add a column worked out from others | weekly | **half built** | The older window: two figures and one sign, beside the Formula card that does all | DA4c in the plan; OE1 (a column holds a formula) | **S** after OE1: the same card opens |

## 8. Keeping, going back, handing on

| What people do | How often | In the Studio | What was tried and what happened | Planned already | Size and recommendation |
|---|---|---|---|---|---|
| 78. Go back to yesterday's version | weekly | **missing** | After Save nothing brings the sheet back; no list of versions | DA7 (its history), no brief | **M**. Each Save and each newer file a line: when, what, "Bring back" |
| 79. Take a data source out by mistake | rare | **missing** | Removed at the second press; no Undo, no bin | No | **S**. Undo in the message; a bin for 30 days |
| 80. Change a data source that charts use | weekly | **half built** | Edit is greyed; its words promise "a later step" | OE1, DA4d | As planned |
| 81. Download with formulas, or values | weekly | **half built** | Both open; no colour, bold, money form or width goes along. With its formulas 00123 becomes 123 | No for the look | **M**. The look and the forms; the nought is a fault, **S** |
| 82. Download as CSV, or what is chosen or filtered | weekly | **missing** | Values, template, formulas, all workbooks | No | **S**. CSV as a fourth tile |
| 83. Print, or a PDF of the sheet | weekly | **missing** | The browser's print gave 3 pages with 30 of 60 rows, the buttons too | No | **M**. Print: every row, the headings on each page, fit to the width |
| 84. The list of data sources: order, folders, last changed | weekly | **partly** | Tiles and a search. The newest stood last; no order, no folders, no rename in its dots | No (HO1 is sizes) | **S**. Newest first; order by name or change; Rename in the dots |
| 85. Work on a phone | weekly | **partly** | Choose, type, save work; the whole menu opened (sent as an event: my finger's long press could not be made here) | XH1 (dividers) | See the faults: an empty band |

## The ten that matter most, in order

1. **The day of a date (1, 2, 39, 69).** Everyone's list has dates; here a file loses its days, some become figures, and a date plus seven is a number. *Form:* the day is kept as the cell's value, read under any heading and with full stops; the month is worked out for charts; the filter offers days, weeks and "last month" as tiles.
2. **A file comes in as it was (3, 4, 5, 6).** A person who sees columns moved, noughts gone and "Not given" in empty cells stops trusting the rest. *Form:* the file's own order, noughts, blanks, money and per cent signs; no question asked.
3. **Nothing typed is ever lost (19, 20, 78, 79).** Today an hour's typing goes with one press on Back. *Form:* kept on this device as it is typed, "Go on where you were"; Ctrl and S; a short list of versions with "Bring back".
4. **Save never turns the data over (29, 46).** A column without a name, or a total row, changes what every chart says. *Form:* the headings stay row 1, whatever is empty; the total row is a look with its sums put at once, never data.
5. **The keys stay in the sheet (18, 27).** Undo, arrows and typing die after each press in the panel. *Form:* after every act the cell in hand has the keys again; three rows chosen insert three.
6. **A workbook keeps its look, its formulas and its lists, in and out (9, 10, 11, 81, 24, 25).** It is what people bring on the first day. *Form:* what the engine wears already is read and written; one line names what was left out. MS1b first, then the look, then copy and paste.
7. **Join brings its columns into the sheet (76).** It is the look-up most people come for, and here it seems to do nothing. *Form:* tick the columns wanted; they stand at the right, with "Found for 27 of 40 rows".
8. **Filters by words, top and days; several sort levels; kept views (35, 36, 38, 39, 41).** Used every day, half there. *Form:* tiles under the ticks, "then by" lines to drag, a named view in one press.
9. **What may be typed, and checks of one's own (57 to 60, 48, 49).** Shared lists live by it. *Form:* one card: choose the kind, the limits, the kind words; the cell says so as it is typed; several colour rules in a list to drag, "the cell or the row".
10. **Print, PDF and CSV (83, 82).** The weekly report leaves the app here, and today half the rows are missing. *Form:* a window as Download has it: every row, the headings on each page, fit to the width.

Close behind: fill by example (22), a note on a cell (61), names offered while typing a function (66).

## Faults met on the way

Each was seen on the built app.

1. **A new column without a heading loses rows and headings at Save**. Bring in a list of 5 rows, Edit, + Column, type a word in its third row, Save: "3 rows", "No longer there: Visit, City, Amount". With a heading typed first it is right.
2. **The total row is counted as data after Save**. Edit, Table style, Total, right click its cell under Units, Sum, Save: the count says 13 rows for 12 and the sum 1,164 for 582.
3. **Dates with full stops become figures**. A CSV with the heading Datum or Paid on and 31.12.2025: the column is a figure, 31,122,025.
4. **Noughts at the front are lost** under SKU, Invoice, Order; and in Download, With its formulas, for a column that kept them on the screen.
5. **Ctrl and Z does nothing after a press in the panel, the quick bar or the right click**. Choose a cell, press Bold, then Ctrl and Z: still bold; the arrows do not move either. After the right click's Row above the keys are nowhere (the page's body).
6. **Pasting a picture empties the cell**. Copy a picture, choose a filled cell, Ctrl and V: empty, no word.
7. **What is typed is lost without a word** on Back, another address or a reload.
8. **A date plus a number shows 46107**.
9. **Several rows chosen, Row above puts in one**.
10. **"Not given" is written into empty cells, in the sheet and in the file downloaded**.
11. **Join shows nothing of what it joined**.
12. **With data sources but no dashboard or presentation, the home shows "No sections yet. Add data/sections.json and run: python3 -m engine build"**: a builder's sentence, no button New, no way to the list. Met because the example could not be fetched in my first tries; it should also stand once every document of the example is removed (read in `templates/views/home.js`, `home()`; not pressed).
13. **On a phone in Edit an empty band of about 60 points** stands between the buttons and the field over the cells. The quick bar was switched off in that try; unsure whether it is there with it on.
14. **Print holds only the rows drawn**: 30 of 60.
15. **A tick put on a column of words hides the words, without a word**.

## What could not be tried, and where this is unsure

- A watched folder, a drive, the workspace with a second person, a real phone (a long press by touch), a real spreadsheet program at the other end of a copy or a download (the files were read by a library instead).
- Not gone through: French and Spanish, the dark ground, a screen reader, a formula's result against a reference program, the portal's own sources.
- Steps in work at the same hour (XH1's second part, FV1, MS1a, TE4a, OE1) were judged by their briefs, not by their branches; what they bring may close more than is said here.
- "Partly" and "half built" are close: half built is used where a thing stands and gives a wrong or unfinished answer.
