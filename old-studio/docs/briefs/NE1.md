# NE1: a new data source starts empty, as a sheet; Paste and Type in leave (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Branch `claude/da-ne1`. Decisions 9600 to 9615 (the data build's fourth block, 9600 to 9799, `docs/adr/index.md`). Read `docs/handoff-data.md` ("DECIDED BY THE OWNER, 23 December 2026, about 19:30 UTC: A NEW DATA SOURCE STARTS EMPTY"), `docs/briefs/TE2d.md`, `docs/briefs/DA.md` ("How a worker works with the coordinator"), `.claude/rules/data-make.md`, `.claude/rules/data-sheet.md`, `.claude/rules/everywhere.md` ("One way to bring data in").

## The owner's words (23 December 2026, about 19:25 UTC)

"When creating a new data source, the options we have are 'Bring your own file,' and then we have an option called 'Paste.' I would want to remove that option. Instead, we give the user the option to create from empty, so then it goes into a data source with empty cells. It's like [a spreadsheet program], a new sheet, and the user can paste there, or the user can manually input. The user experience also remains the same." Earlier the same day: "when we are creating a new data source, it should be plain cells where the user can type and paste." Chosen in prompts: Start empty replaces "Both Paste and Type in"; they go "Off the screen and out of the code"; the first row pasted or typed becomes "Column names, asked once".

## What the owner sees

1. **New data source offers Upload, Folder, Drive and Start empty** (the one rail of `PORTAL.bringin`; today: `templates/shell/documents.js`, `SRC`, `br-how` with Paste and Type in, the box `#br-paste` and the small grid). Start empty makes a data source of the reader's own at once and opens its page: the one sheet (`sheetEdit` of `templates/gridsheet.js`), empty cells, **Edit already on**, the cell A1 in hand; its name typed in place (`PORTAL.inplace`), a usual name until then.
2. **Pasting and typing there is the sheet's own** (the quick bar and the panel as everywhere). What today's Paste and Type in do when they read must not be lost: the same reader's rules (names of columns, figures, days, months, per cent, money; the column kinds offered) hold for what stands in the sheet when it is saved. Find where each rule lives today and name, in your report, where it lives after; a rule that only the box had moves to the engine, never copied.
3. **The first row**: after the first paste (or at the first Save of typed cells) one small line over the sheet says "The first row is the column names" with Yes in force and No beside it; No gives the columns usual names (Column A…) and keeps the row as data. Asked once a data source; never a silent guess, never a window.
4. **Save** makes it a data source as every other (its kinds, its checks offered, Make a dashboard); **Cancel on a source never saved** asks nothing and leaves no empty data source behind.
5. **Paste and Type in leave the window and the code**: the box, the small grid, their words in `templates/shell/languages.js`, their Help, their rules, their checks; what else still uses a piece stays, and each thing deleted is named in your report. Data sources made by them before are ordinary data sources and open as before (a check holds it).
6. The home's line and the Templates screen's "New data source" say what is true after this ("A file or an empty sheet…").

## How

- The window is `PORTAL.bringin`'s one rail; Start empty is a way of it only if the core table says so: ask the coordinator before adding or changing a row of `templates/register.json` (`up`, `fold`, `drive` are rows; decide with the table's own rule whether "empty" is a fourth row or the place's own make, and say which in your report).
- Section 17's step CL8 is taking the old uploads out of `templates/shell/documents.js` and the old readers out of `templates/ingest.js` at the same time: take `main` in often, touch only the lines of New data source, and tell the coordinator before you change a function CL8's brief names (`docs/briefs/CL8.md`).
- One Edit (OE1) and the column's card (CC1) are other steps: build nothing of them.

## Checks

The walk's block "NE1: …": Start empty opens the sheet with Edit on; a paste of a table with a heading row, of one without, of figures with days and months; the line of the first row, Yes and No; typed cells; Save, the kinds read as the old Paste read the same cells (the same fixture through both, before the old one is deleted: keep the comparison's result in the check); Cancel leaves nothing; an old pasted source opens; light, dark, 390 px. The blocks of DA3d1, DA3b2, DA4a, TE2d and every block that used Paste or Type in brought to the new way. `check-bringin`, `check-sources`, `check-cells`, `check-core`, `check-register`, `check-help`, tokens, build, all unit tests. By hand with a real mouse and a real paste.

## Done when

Rules and Help written. No product name of another company in any file. Open a draft pull request, mark it ready when the checks pass, report to the coordinator with pictures (light, dark, 390 px) and the list of what was deleted. Do not merge.
