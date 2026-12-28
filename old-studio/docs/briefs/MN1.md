# MN1: mends of what the owner can use today (the worker's brief)

Written 24 December 2026, 06:00 UTC, by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Read first: `AGENTS.md` ("Everyone", "Worker"), `CLAUDE.md`, `docs/handoff-data.md` whole, `docs/briefs/dive/done.md` whole, the rules `data-page.md`, `data-sheet.md`, `data-formula.md`, `data-make.md`.

**The owner (24 December)**: "yes, fix all of it. The stability is key for the success of [Madav] Studio."

A fresh reviewer pressed what is on the owner's link (main bdc36334) against answers worked out beforehand. 8,200 cells of 31 kinds of formula came out right; these did not. The files it used stand in `docs/briefs/mn1/` (made-up; they become your tests' files or are made by a script there, and leave this folder). Each is a point of `tests/points.json` with what good looks like. Branch `claude/da-mn1`. Decisions 9886 to 9895.

## First pull request: wrong figures (F93 to F98), today

- **F93. A dashboard of a second tab.** `ordC.xlsx` (tabs Other, Customers): a dashboard made from Customers; go to the tab Other, Upload `ordD.xlsx`, Replace, open the dashboard. Right: Dee 4, Cy 3, Bo 2, Ann 1. Seen: Bo 4, Ann 3, Not given 2, Cy 1 until a reload; a slide's chart keeps all its old figures until a reload. From the tab the chart draws on it is right. So what the app learnt of EACH tab's record at a first drawing is forgotten for each (`pgFresh`, `PORTAL.sources.readers`), by a folder's file too.
- **F94. Undo writes a figure nobody typed.** Type 111 over 100, Enter, press the blank page (or the page's title, the name box, the formula line, light or dark, a tab that is refused, the panel's search, Trim spaces), Ctrl+Z. Right: 100. Seen: 11, then 111, then 100; Save keeps the 11 (the browser's own Undo inside the cell). XH1's #1060 is about one entry one step: read it first, its worker is `session_01AxkzwaVUKMdhfR53dQhGXc`; say who writes what.
- **F95. ROW() (and COLUMN) where rows over the table are left out.** `rowno.xlsx` (a title, an empty row, headings), `=ROW()-3`: the file 1, 2, 3, 4, the app -1, 0, 1, 2, in charts too after Save. A formula of the file whose answer hangs on its place keeps the file's figure until the sheet stands as it is (WB1b); typed here it says the row on the screen.
- **F96. TEXT.** "000" on 10: 010; "ddd" and "dddd" of a day: Tue, Thursday, in the reader's language as the file's; "h:mm AM/PM"; "0.00;(0.00)" on -3.25: (3.25); "0.0#" on 1234.5: 1234.5; "#,##0", "0%", "dd.mm.yyyy", "mmm yy". The app has a writer of number forms (TE3b): one writer, never a second. A form it does not know: the file's word stays, marked; typed here, the formula says which part it does not know.
- **F97.** `=SUBSTITUTE(E2,"-","",1)` was right in the file and is #ERROR! here: its fourth part, and XLOOKUP's fifth and sixth, are taken; and any formula whose parts the app cannot take keeps the file's word, never an error.
- **F98.** `=0.1+0.2=0.3` and `=1-0.9=0.1` are TRUE: compared as people see them, to fifteen digits.

## Second pull request (F99 to F107)

- **F99.** "Per left" = Units / Stock with one #DIV/0!: change any cell, Save, and the column is a grouping and gone from the measures; the next newer file says "No longer in the file: Per left" and "New in this file: Per left". It stays a figure; the error is marked and left out of a sum with a word.
- **F100.** 12 sheets, two named Jan and Feb as they come in; a cell changed in each, Save, the file again: "New in this file: Month 1, Month 2", "No longer in the file: Jan, Feb". A tab keeps the file's own name of its sheet through every save.
- **F101. The tick** on yes, Web, no, Shop, yes, maybe: Web, Shop and maybe show as empty boxes, a press on one writes TRUE over the word; "Press again to put it on" stands after it is on; a chart shows yes, Yes, TRUE as three. Only yes and no (in three languages, TRUE, FALSE) become ticks; a word keeps its word and has no box; a chart counts yes, Yes and TRUE as one.
- **F102.** Five cells typed: "Edited by hand: 1,891 changes" (what followed by formula is counted); it stands twice.
- **F103.** 390 px, 12 tabs: the page becomes 1,042 px wide. **F104.** 390 px: a tap in the middle of a row's number does nothing (its lower half is the height's edge).
- **F105.** `=C3/0` explained as #REF!; `=ROUND()` as "a bracket that is not closed"; `=INDEX(A2:A7,99)` as "The cell was taken out"; `=C2:C7` as "found words".
- **F106.** "From the file" without why (days shown as months, columns moved), with the file's letters: #1065 (WB1a) has part of it; read it and take what it leaves.
- **F107.** Spanish: "Two sheets are called Data but for capitals" stays English and names the wrong sheet; "Format" in the card Number; French writes "Jour" for a person's column Day; a tab being renamed is a white box on a blue pill; in Add a chart the title has the ring of a field in hand and typing goes nowhere.

Also: D9's kept press is red at its end c (it looks for a tile "Worth by item", the dashboard proposes "Units by item"): the press, not the app.

## How it is finished

Each red first, in a block of the walk and the pure checks, then green; then press it yourself with the reviewer's steps. Files others hold now: `gridsheet.js`, `views/data.js` (GR1, SV1, WC1, OE1's second part), `formula.js` (WC1 #1060, D110), `shell/documents.js` (WB1, VS1): say your lines to the coordinator in your first message, keep them few, take `main` in often. The whole unit suite once with the budgets before "ready". The same reviewer presses all again; then it merges. English, French, Spanish; light, dark, 390 px. Nothing comes from outside. Rules in one line where one changes. Never merge, never write to the owner.
