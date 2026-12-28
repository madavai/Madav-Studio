# process-data-source: what it must do

## Read from
- Day: 27 December 2026. Old Studio commit: `220bd77`.
- Rules in short: `.claude/rules/` data, data-page, data-make, data-sheet, data-column, data-formula, data-look. `docs/reference/data*.md` were searched, not read whole.
- Plans: `docs/briefs/DA.md`, `docs/briefs/RULES3.md`, `docs/plan-data.md` (A7), `docs/plan-next.md`, `docs/history/handover-data-build-2026-12-24.md`, `docs/observations.md` (1918 to 1960), the mock `docs/briefs/mocks/data-journey.html`.
- Behaviour: excerpts of `templates/` sources, views/data, shell/documents, profile, datarules, newer, versions, masters. Help: `templates/help/manual.json`.
- Faults: `tests/points.json`. The brief's `tools/points-list.py` does not exist in this checkout.
- Cases: `tools/check-sources.mjs`, `tools/check-datarules.mjs`, `tools/check-newer.mjs`, `tests/sheets_cases.json`.

Cards 061 to 065 are BUILT in the old Studio. Cards 102, 103, 108 and 110 are ONLY PLANNED. Card 104 has its rules built and checked, but no screen. Wherever this page describes something only planned, it says so.

## What a person can do
### The words used here
- A **data source** is one table, or several tables as tabs, that charts and dashboards draw from. A dashboard only reads: every change to data is made on the data source's own page.
- A **column kind** is one of: Month; Grouping (names); Figure, added up; Figure, averaged; Left out.
- **Draft**: nothing draws on the source. **In use**: a dashboard, a joined source, or a chart or table on a slide or another page draws on it.
- A **newer file** is a later file for the same source.
### The list (card 061)
- Opens Data sources on the home: sees one tile per source with its name, file, rows, columns, when it was loaded, whether it watches a folder, and what its checks say. Under "All" the same tiles stand after dashboards and presentations.
- Two groups. "Your figures" says how many there are and "kept in this browser only". "Older sources" holds typed or pasted ones that nothing uses and nobody opened for 90 days.
- Searches: every word typed must be in the name, the file's name or a tab's name. Capitals do not count.
- Presses New, New data source (or that button in the empty list): one window opens with Upload, Folder, Drive and Start empty in one row. A file can also be dropped on the window, or on the home.
- Chooses a file: sees how many rows, the month, figures and groupings; then a line per column with its name, up to three values, one fact ("212 empty · 14 values") and its kind as five icons to change it. Names the source, presses "Make the data source", and its page opens. No chart is asked for.
- Chooses a workbook of several sheets: sees every sheet listed with its rows, ticked if it holds something. Gets one source with a tab per ticked sheet, or presses "A data source of each sheet".
- Presses Start empty: an empty sheet of 100 rows by 26 columns opens, first cell in hand, its name a field on top. Nothing is in the list until the first Save.
- Opens a tile's three dots: Open; Copy…; Earlier versions; Bring back (older ones only); Remove; and the rows that file it in a folder.
### The page as a sheet (card 062)
- Sees the name as the title, "Used on" with a link to each dashboard, the tools, a search, the whole sheet, a line of totals, and the tabs at the foot.
- Scrolls every row, sorts by the arrow beside a heading, filters by the funnel, searches. A chip says each filter and its cross takes it off. This is only a way of looking: no data changes, and no dashboard changes.
- Chooses cells, a column by its letter, a row by its number: sees sum, average, count, smallest and largest, and can copy.
- Presses Edit (a pencil): the same sheet, in the same place, now takes typing. The formula line stands where the search stood. Undo, Redo, Cancel and Save stand beside the pencil. Nothing moves.
- Presses Save (or Ctrl+S, Cmd+S): sees what changed in a count, "12 cells changed, 2 rows deleted, 1 column deleted." Every chart that draws on it follows at once.
- Presses the plus at the foot while editing: gets an empty tab. Double-clicks a tab to rename it; drags it to move it; copies it or takes it out from its small arrow. Each act is said with its Undo.
- Brings a newer file with Upload: sees rows now, rows in the file, columns kept, columns gone and new, then chooses "Replace the existing data", "Add to the existing data" or Cancel.
- Downloads: "With its values" (the rows and columns as shown), "As a template" (the file's headings and three example rows), "With its formulas" (only where there are any), "Every tab, one workbook" (only with several tabs).
- Copies: typed figures at once; a file's source asks "A free sheet" or "Another file source". The copy stands on its own and brings no dashboard.
- Changes the look: hides, sizes, moves and holds columns, and sets row height. This works on a source in use too.
### About (card 063)
- Presses About: a panel says Its file (file, loaded, newer files), Its table (rows, columns, what it holds, formulas that came with the file, what other sources its formulas read, each a link), Its tabs (rows of each) and Its state (draft or in use, why its data is kept, edited by hand).
### A column's card (card 064)
- Presses a heading's name or letter: the column is chosen and its card opens at the side. A second press, Escape or a press elsewhere shuts it.
- **About this column**: four tiles, the kind first, then the three facts that say most; two more facts on one line. Pressing Kind offers the five kinds. Pressing Empty shows only the rows with an empty cell.
- **Most common**: the five commonest values with a bar, a count and a share. "Show all" opens every value, with a search. Pressing a value shows its rows; pressing again shows all.
- **Look**: hide, fit width, hold here, sort. **Checks**: proposed checks, each with a switch, what it found, and "Show them". **Rows**: row height, Undo, Redo.
- **Show all** adds: the other facts; probably one value; how the values spread; rows by month; where it is used (each place a link); its formula; where it comes from; what changed.
### A column worked out (card 065): two ways, both built
- **In the sheet**: in Edit, chooses the first empty cell of a column and presses the formula sign. Picks "what should this cell show?" from tiles in plain words, answers each part from a list of headings or by a press in the sheet, and sees the answer for the first rows before anything is kept. "Fill the whole column" writes it into every row as one step of Undo. A column filled under an empty heading is given a name.
- **Add a column** (also on a source in use): a window with three choices.
  - Combine values: ticks values of one column, names the group, puts them in it. The rest keep their own name or go under "Other".
  - Ranges of a figure: writes where ranges change, such as 100, 500, 1000. Sees "Below 100 · 100 to 500 · 500 to 1,000 · 1,000 and above".
  - Calculate: a figure plus, less, times or divided by another figure or a number.
- The new column stands after the file's columns, is listed under "Your columns", can be a filter, a grouping or a measure, and is changed or removed from its own card.

## The rules
### Making and counting
- Up to 50 sources in use in one browser; a source with tabs counts once; older sources do not count. Past it: "This browser keeps up to 50 sources in use. Remove one in Data sources first." This is said before any file is read.
- Up to 100 tabs in a source: "A data source holds up to 100 tabs. Leave one out first."
- There is NO limit on rows or columns. The speed held to is 250,000 rows on an ordinary laptop. If the device runs short of room, one sentence says so.
- Every column of a file is kept. The app proposes the kind by fixed rules; only the person sets "Left out".
- Total, sub-total and title rows are not counted, and this is said: "1 total row: not counted, so figures aren't doubled." A switch "Count them" counts them.
- A source is kept whole or not at all. If one tab cannot be kept, none is.
- After a paste of two rows or more into a new empty sheet, one line asks "The first row is the column names": Yes is in force, No beside it. No names them Column A, Column B…, and every row stays.
- Names: 60 letters at most. A copy is "&lt;name&gt; copy", then "&lt;name&gt; copy 2".
### Draft or in use
- A draft may be changed freely, whatever its size. Typed, pasted and started-empty sources stay changeable even when in use.
- A source from a file that is in use keeps its data. Edit still opens, for the look, for sorting to look, and for renaming columns. Typing says why: "Its data is kept as it was brought in, because Sales reads it." and the way out: "To change it, copy this data source or correct the file."
- A look goes on whole columns or on the headings there, never on one cell. A newer file keeps the look.
- Draft says: "Draft: nothing draws on this yet, so you can change anything." In use counts: "In use: 2 dashboards, 1 linked data source and 2 charts on slides or other pages draw on this."
### Editing and saving
- Nothing is changed until Save. Cancel gives everything back. What was typed and not saved is kept on this device and offered again.
- An act is refused in words, never silently.
- With a filter on, an act touches only the rows that show.
- A count of changes: a cell typed over is one, a heading too; a row or a column added or deleted is one, never counted as its cells.
- The Total row stays last, is never data, and is never counted by a chart.
### Columns
- A rename never changes the file's own heading, so charts, joins and newer files still find the column. An empty name: "Give the column a name." A taken name: "This data source already has a column Sales." Two names are the same when their letters and digits are the same: capitals, spaces and punctuation do not count; accents do.
- Up to 12 columns of one's own by Add a column. Up to 12 places where ranges change. The first 400 values are listed for Combine values. A name there holds 40 letters.
- A range takes its lower end: 100 stands in "100 to 500".
- A calculated value is kept to four decimals. An empty cell gives no value, never 0. A division by zero gives no value. A constant 0 to divide by is refused: "A figure cannot be divided by zero."
- A calculated column is added up, unless its name says a rate or a per cent ("Margin %"): then it is averaged. One amount less another, named "Margin", is added up.
- A change that would take a column away from a chart is greyed and names it: "The chart “By team” on Sales would lose this column."
- Up to six joins of two sources, by a heading both have, never by comparing values.
### The facts on a column's card
- Empty means: an empty cell, "Not given", "… not given", "unknown", "n/a", "(none)", "tbd". The words "none" and "-" are values.
- Filled is rounded down, so 99.9% reads 99% and never 100%. Less than one per cent says "under 1%".
- The three leading facts, in this order, taking the first there are. Grouping: Filled, Different, Empty. Figure: Smallest, Largest, Average. Month: First, Last, Filled.
- A column names its rows when it has more than one value and at least 19 in 20 of its filled cells differ. Then it says "More than once", and Most common is folded.
- Far off: with at least 8 figures, a figure further outside the middle half than three times that half's width. If the middle half has no width, nothing is far off.
- Probably one value: the same letters and digits. Never for values without a letter, and never where a sign such as + or # tells them apart. They are named, never merged by the app.
### Checks
- Six kinds: never empty; no value twice; one of a list; between two figures; a pattern; a date. A check is picked, never written. It marks; it never blocks.
- Proposed by fixed rules: never empty, where at most 5% are empty; no value twice, where every row differs; one of a list, for 2 to 12 values that stand twice on average; a pattern, for more than 12 values where at least 80% share a shape; between, from the smallest to the largest; a date, for the month.
- The source's tile says "All checks pass" or "2 checks found something". Only checks switched on count. A newer file is checked at once. At most 200 checks are kept.
### A newer file
- A column with the same name and kind is the same column. Renames, own columns, joins, checks and the look stay.
- Add: with a month column, the file's months take the place of the same months and every other month stays. Without one, its rows go after the others.
- Edited by hand before: it always asks, also when a folder is watched. "Replace: your 12 changes stay in Earlier versions" or "Keep mine: the new file is set aside".
- Tabs are matched by the sheet's exact name. A renamed sheet with the same columns is asked, never guessed. A new sheet is offered and not ticked. A tab whose sheet is gone keeps its last rows and says so.
### Removing and going back
- Remove moves the source, its tabs and the dashboards drawn from it to Recently deleted for 30 days, with an Undo. If formulas of another source read it, it asks first; those keep their last figures.
- A tab that something draws on is not taken out: a window names what does and offers a copy.
- Earlier versions: every version of today and yesterday, then the last of each day for 30 days. Looking changes nothing.

## The awkward cases, and what happens

| Case | What happens |
|---|---|
| No source yet | The list is empty and shows the button New data source. |
| Search finds nothing | It says so; no button to make one is shown there. |
| 50 sources already | New data source refuses in words before any file is read. |
| A file with no table | Refused with the reason. Nothing is made. A workbook in which no sheet holds a table is refused too. |
| One sheet without a table beside others | It comes in as a tab, as it stands. No chart can use it; only its look can be changed. |
| A presentation file chosen as a data source | It is opened as slides instead. |
| Reading fails, or the file has a password | "This file cannot be used", the reason, "Nothing was changed." |
| The browser's room is full | One sentence says how much room there is and what helps. The data stays as it was; no half source. |
| An empty cell | Empty in the sheet and in a download. A chart, a filter and the card call it "Not given". |
| A figure column with words in some cells | The words stay in the cells. They count as no figure, never 0. The card says how many. |
| Two currencies or units in one column | Not added up; it is said. |
| Column with no heading | If it holds something it is called Column D, by its letter, and this is said. If it holds nothing it is no part of the table. |
| Headings stand under a title | The sheet stays as in the file. Sort, group, filter and remove duplicates are refused in one sentence. |
| 250,000 rows | Only the rows in view are drawn. Rows are read when the page opens, never for the list. Saving says how far it is. |
| 40 columns or more | Only the columns in view are drawn. Column kinds gets a search, a sort and a filter by kind from nine columns on. |
| On a phone by touch | A tap chooses, a second tap edits, a long press on a letter or number opens the menu. The panel opens only when asked for. The card offers Move left and Move right in place of dragging. |
| By the keys | Arrows, Tab and Enter move; Shift grows the choice; F2 edits; Escape gives the words back; Ctrl+Z and Ctrl+Y undo and redo; Ctrl+S saves; Ctrl+C copies in the view too. |
| Typing in the view, without Edit | Nothing changes. "Press Edit to change the cells." |
| Leaves, reloads or closes while editing | Opened again: "You have changes that are not saved, from 14:20." with Go on and Let them go. |
| A newer file came in between | The line says the unsaved words no longer fit. They are never laid over other data; they can be copied. |
| Two windows typing in the same source | Each window keeps its own unsaved words. For a Save over the other's Save, see Known faults. |
| Save with nothing changed | "Nothing was changed." |
| The same newer file again | Every column and figure is as before; "The columns are the same as before." |
| A newer file lacks a column | It is said by name. A chart that used it says so in its tile. A rename waits and comes back with the column. |
| The base of a calculated column is gone | The column is not shown; its description waits. It must be said (see Known faults). |
| A formula reads its own cell, or sources read each other in a ring | Refused, or shown as a loop. It never hangs. |
| A formula reads a source that was removed | The last figure stays, marked, with the reason. |
| A formula cannot be worked out | A short sign in the cell. On hover and in the panel: what is wrong, why, and what to press. |
| Opens an address of a source that is not in this browser | Goes to the home. |
| A person who may only read | No tool that changes data. They can look, sort, filter and download. |
| Bringing in switched off by an administrator | The way is not offered, a dropped file is refused in words, and sources made before stay. |
| Print from the browser | The rows as shown, up to 2,000, headings on every page, and how many more there are. |

## Known faults of the old Studio: do not copy
Its fault list marks most of these as being worked on. Except where marked "seen", I did not check whether they are mended at this commit.
- Seen at this commit: an empty cell stands in the lowest range of Ranges of a figure, as if it were 0. Right: "Not given".
- A calculated column can vanish after a newer file, unsaid. Right: it is worked out from the new rows, or its loss is said first.
- A kind chosen by hand could be forgotten after a Save and a newer file. Right: it stays through every Save and file.
- A column set to Left out cannot be taken in again. Right: the same window lists it and brings it back.
- A calculated column cannot be told to add up or to average. Right: the person can choose, as for a file's column.
- A column headed Margin that holds amounts was averaged for its name. Right: what the cells hold decides first.
- A changed kind made the column lose its width, place and hiding. Right: it keeps them.
- Two windows on one source: the later Save wrote over the earlier one, unsaid. Right: say it, and let the person keep both or choose.
- Acts on hidden or folded rows changed them without a word. Right: what is not in sight is never changed in silence.
- A filter put on in the view was dropped as Edit opened. Right: it stays.
- With "Add to the existing data", a column read as another kind became a second column of the same name. Right: ask, never two of one name.
- A download did not say that hidden columns were left out and hidden rows were in. Right: one rule for both, said before the press.
- Saving one cell of 93,781 rows took 6 to 13 seconds, and copying such a source seemed to hang. Right: about 3 seconds at most, with progress.
- A file of figures alone was refused, though the same figures typed in were taken. Right: take it.
- A refused Save was said below the screen on a phone. Right: bring it into sight.
- A total typed as a plain row was counted again by the Total row. Right: a sum under the data is never counted again.
- A look put on one cell was lost at a newer file, unsaid. Right: it stays, or it is said before.

## For each card
### Card 061. The list of data sources
Built. Ifs and buts, proposed:
- no source yet: the empty list shows one button, New data source (from the old Studio)
- 50 in use: refused in words before a file is read (from the old Studio)
- a file dropped on the home: the same window opens with that file read (from the old Studio)
- a workbook of several sheets: one source with a tab per ticked sheet (from the old Studio)
- a typed source unused and unopened for 90 days: it moves under Older sources, whole, and is never deleted by itself (from the old Studio)
- a watched folder brings a newer file: it is told, or used at once with an Undo where autopilot is on (from the old Studio)
- two sources get the same name: nothing stops it there; whether to number the second (not there: the owner decides)
### Card 062. A data source as a sheet
Built. Ifs and buts, proposed:
- Edit pressed: not one row or column moves (from the old Studio)
- a file's source in use: Edit opens for its look and names, and says why its data is kept (from the old Studio)
- closed without saving: Go on or Let them go when it is opened again (from the old Studio)
- a tab something draws on is taken out: refused, with the names of what draws on it (from the old Studio)
- a newer file for a source edited by hand: Replace or Keep mine is always asked (from the old Studio)
- a sort or filter in the view: only a way of looking, gone after the visit (from the old Studio)
- two windows save the same source: say it, and keep both where the cells differ (not there: the owner decides)
### Card 063. About a data source
Built. Ifs and buts, proposed:
- typed or pasted: the file line says "Typed or pasted figures" (from the old Studio)
- one tab only: the part Its tabs is not shown (from the old Studio)
- edited by hand: "Edited by hand: 12 changes since the file was loaded." (from the old Studio)
- a tab not in the newest file: its line says so (from the old Studio)
- nothing draws on it: the page says "No dashboard draws on this yet." and About says Draft (from the old Studio)
- a source its formulas read is gone: its last name and "A data source that is gone" (from the old Studio)
### Card 064. A column's card
Built. Ifs and buts, proposed:
- all cells empty: Filled says 0% and Most common lists nothing (from the old Studio)
- every value different: Most common is folded and "More than once" is said (from the old Studio)
- a press on Empty while a check found the same rows: it leads to that check (from the old Studio)
- a large table, over 20,000 rows: the costly facts are worked out when they come into view (from the old Studio)
- while editing: facts are of the data as last saved, and it says so (from the old Studio)
- values that look alike: named together with a way to make them one, never merged unasked (from the old Studio)
- nothing uses the column: "Nothing draws on this column yet." (from the old Studio)
### Card 065. A column worked out by a formula
Built. Ifs and buts, proposed:
- an empty cell among the figures: no value, never 0 (from the old Studio)
- a division by zero: no value in a calculated column (from the old Studio)
- the column already holds something: it is said, and filling it is not the button that stands out (from the old Studio)
- the formula would read its own column: refused in words (from the old Studio)
- a row is added later: whether the column's formula fills it by itself (not there: the owner decides)
- a name another column has: refused, the window stays open (from the old Studio)
- a formula column added in the sheet of a file's source in use: today only Add a column can (not there: the owner decides)
### Card 102. Your own columns by picking
ONLY PLANNED. Built today are only the window Add a column (three kinds) and the formula tiles in the sheet. The plan: one card at the side, the whole set of formulas by headings, built by picks, on a draft and on a source in use alike; and a column whose values are typed row by row, kept by the row's ID, with a list to choose from or a tick. The file's own data is never touched. Ifs and buts, proposed:
- each pick: the first rows show the result before it is kept (from the old Studio)
- a column made in the simpler window: it opens in the new card with the same figures (not there: the owner decides)
- a newer file: a typed value goes to the row with the same ID (not there: the owner decides)
- the table has no column that names its rows: a typed column is not offered, and why is said (not there: the owner decides)
- a row's ID is gone in the newer file: its typed value is listed, never lost in silence (not there: the owner decides)
- an ID stands twice: ask which row, never guess (not there: the owner decides)
### Card 103. Corrections that stay
ONLY PLANNED, with some answers of the owner. The plan: the file's values are never overwritten. A correction is a marked change in a list: seen, switched off, removed, undone, and made again on every newer file. A row left out and a row added by hand are marked changes too (the owner, 22 December 2026). A mass change, trimming, splitting and filling down could be such changes, each shown before it is kept. Built today: a draft is edited in place, and a newer file replaces all of it or none. Ifs and buts, proposed:
- the newer file already holds the corrected value: the correction is said to be no longer needed (not there: the owner decides)
- the newer file holds a third value in that cell: ask, never overwrite in silence (not there: the owner decides)
- the row of a correction is gone: it is named in a list and waits (not there: the owner decides)
- the column of a correction is gone: it waits and is said (not there: the owner decides)
- the newer file brings a row with the key of one added by hand: say so and offer to drop yours (not there: the owner decides)
- one correction is switched off: the file's value shows again at once (not there: the owner decides)
### Card 104. What changed since the last file
RULES BUILT AND CHECKED, NO SCREEN. Built on screen today: only the row counts and the columns kept, gone and new, before the file is used. The rules find eleven things, in this order: rows new; rows gone; rows that read otherwise; columns new; gone; renamed; values never seen; figures far off; likely duplicates; new values that look like one already there; a total that moved far. Each has a count, up to three examples and what to do: Show them, Earlier versions, Rename a column, Column kinds, Checks, Remove duplicates, Make look-alikes one. Rows are matched by the column that names them, else by what they hold. A total moved far when it moved over a quarter more than the rows did, changed its sign, or came from nothing. Ifs and buts, proposed:
- the same file again: "Nothing changed since the last file." (from the old Studio)
- the first file: "The first file: there is none before it to compare with." (from the old Studio)
- the rows in another order: nothing changed (from the old Studio)
- a far-off figure that stood there before: not said again (from the old Studio)
- no column in common: every row is new and every row is gone, none is listed (from the old Studio)
- where it is shown, and for how long: on the page after the file, until it is shut (not there: the owner decides)
### Card 108. A table kept by hand, with a form
ONLY PLANNED. Built today: Start empty gives a free sheet, with no fixed kinds and no form. The plan and its mock: at the start a person says the table is kept by hand; its columns have kinds (text, number, money, date, from a list); a form under the sheet has a field per column and the button Add; the change history stands beside it. Later ideas in the plan: a person, a tick, a link to a row of another source. Ifs and buts, proposed:
- a value that does not fit its column: refused in words beside its field, the rest of the form stays (not there: the owner decides)
- a column "from a list": the form offers the list, nothing else can be typed (not there: the owner decides)
- an ID that is there already: said before Add (not there: the owner decides)
- a paste with values that do not fit: the fitting ones come in, the others are named (not there: the owner decides)
- on a phone: the form fills the screen, a field under the other (not there: the owner decides)
- a form half filled and left: kept and offered again, as unsaved cells are (not there: the owner decides)
### Card 110. Who changed what
ONLY PLANNED. The owner asked for it before the hand-kept table. Built today: Earlier versions of the whole source with their time and what was changed; no name and no history of one row. The plan: each change is kept as who, what and when, from the first one ("today 10:42, tier Silver to Bronze"), and a row can have a stage (New, In work, Done). Ifs and buts, proposed:
- a row never changed: it says when it came in and with which file (not there: the owner decides)
- a change made by a newer file: the file is named as the one who changed it (not there: the owner decides)
- nobody is signed in: "on this device" in place of a name (not there: the owner decides)
- a row is deleted: its history stays and the row can be brought back (not there: the owner decides)
- 1,000 cells changed in one act: one line with its count (not there: the owner decides)
- a row is moved or sorted: its history goes with it (not there: the owner decides)

## Not found
- Cards 102, 103, 108, 110: no code; only the plan, the owner's answers and a mock. Card 104: no screen.
- A name for the person who changed something: not found anywhere in the data sources.
- A measured share "ready 96%": in the mock only. The built health counts checks, not a share.
- How long a change history is kept, and who may see it: not decided in what I read.
- More cases than the files sent hold: the formulas are in `tests/formula_cases.json` (another part), days in `tests/days.json`, everyday habits of a sheet in `tests/habits.json`, and the rest of the workbook cases in `tests/sheets_cases.json`.
