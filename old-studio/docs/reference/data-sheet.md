# Data Factory: the sheet, and the one table engine (the rules in full)

The full text of `.claude/rules/data-sheet.md`: the sections of steps DA4a1, DA4a3, DA4b, TE1a to TE1d, TE2a, TE2b and TE2f, moved here from
`docs/reference/data.md` by step TE2b (23 December 2026), word for word as they stood there. Where an older document names
`docs/reference/data.md` for one of them, it is here.

## More functions and a formula as picks (step DA4b; decisions 9156 and 9157)

- **The larger list of functions (decision 9156)**: thirty more lines of the one table of `templates/formula.js` (`MORE`, joined into
  `FNS`), the everyday set N15c lacked: ROUNDUP, ROUNDDOWN, INT, MOD, POWER, SQRT, MEDIAN, PRODUCT, COUNTBLANK, NOT, IFS, ISBLANK,
  ISNUMBER, ISTEXT, TRIM, UPPER, LOWER, PROPER, SUBSTITUTE, FIND, VALUE, TEXTJOIN, YEAR, MONTH, DAY, WEEKDAY, DAYS, DATEDIF, EDATE,
  EOMONTH (N15c had ROUND, ABS, SUMIF, COUNTIF, AVERAGEIF, COUNTA, AND, OR, IFERROR, CONCAT, LEFT, RIGHT, MID, LEN, TODAY and DATE
  already). A line marked `one` takes single values. Slides', dashboards' and the Data Factory's tables work them out alike, and a
  spreadsheet's formula that uses one is live when it is brought in (`known`). `PORTAL.formula.names` stays N15c's 27 names (the
  canvas's check holds that list word for word), `all` names the 57 (61 since step FS1). What a file saved and the app does not work out stays "from
  the file" as before. A table that says `days` (a handmade sheet, whose cells keep no format) has a formula that answers a day
  written as a day; a slide's table is unchanged.
- **A formula as picks and back (decision 9157)**: pure rules of `PORTAL.formula`, between the app's marks (a downloaded file does
  not carry them): `cards` (thirteen, as values: its key, group, name, the words that begin its sentence, its parts, each a pick of
  cells, a cell, a value, a short list or a count), `parts(text)` (the card and its parts where a card writes that formula, else
  null), `write(p)` (its text; nothing while a part is missing), `told(p)` (the plain words as pieces; the brief named it `say`,
  which the file had already given to another rule), `term(typed)` and `shown(term)` (a part typed, and as it reads), `refs(text)`
  (the cells a formula names, where each stands in its text, the same cells the same colour), `why(error)` and `about(name)` (the
  sentences, through the app's words in French and Spanish). A new card is a line of `CARDS` with its branch of `pkRead` and
  `pkWrite`. The tree of a formula keeps a reference's `$` (`ar`, `ac`), so a part written back keeps it.
- **Checks**: `tools/check-cells.mjs` part 9; the canvas's checks unchanged (`tools/check-canvas.mjs`).

## The sheet engine's rules, first part (step DA4a1; decisions 9128 to 9132)

The owner, 20 December 2026 (A7): "Let's use a single engine. If there is more to be added, let's upgrade the existing table
engine." And the same evening, the thirteen requirements of D-6 (`docs/handoff-data.md`): selection of several columns, rows and
cells with the mouse, insert and delete, columns and rows moved, colour, a mass edit of the chosen cells, a paste that grows the
sheet. On 21 December 2026, asked whether this step may move the formula rules out of `templates/canvas/tables.js`, which the data
build had never been allowed to change: **"Allow this one move"**. Step DA4a is cut in parts: **DA4a1** (this one) the pure rules
and their check, no screen; **DA4a2** the handmade sheet on screen (selection, row numbers, the right-click menu and the panel).
What the owner sees after DA4a1: nothing looks different; a table on a slide or a dashboard works out its formulas as before.

- **The formula rules are one file (decision 9128).** The rules of a table's formulas (step N15c: the reader of a formula's letters,
  its tree, the table of functions `FNS`, `tcalc`, `tres`, `tput`, `shift`, `follow`, `known`, `dated`) moved word for word into
  `templates/formula.js`, `PORTAL.formula`: lines 393 to 797 of `tables.js` as they stood on `main` are the file's moved text,
  byte for byte (proved by `diff` of the two ranges, empty). Slides, dashboards and the Data Factory work a formula out by these
  rules alone; never a second formula engine. `tables.js` keeps its names as thin calls, so nothing else of `templates/canvas/`,
  `editor/` or `present/` changed and the canvas's checks pass as they were.
- **Read first wherever the canvas is (decision 9129).** The file is the canvas's first part (`templates/canvas/parts.txt`:
  `../formula.js`), joined by the one rule of parts (`engine/parts.py`), so the app's page, a downloaded file (its script
  `shell-canvas`) and every check that reads `canvas.js` have it, with no reader changed. The formulas read a figure and a date as
  the table does: the table hands in its own readers and the canvas's limits once (`PORTAL.formula.reads`), asked when a rule is
  first used; never a second reader. Values in, values out: no element, no store; the one clock read is TODAY's, as it was.
- **A handmade sheet is the table's own shape grown (decision 9130).** `PORTAL.cells` (`templates/cells.js`, pure; the name
  `PORTAL.sheet` stays the spreadsheet writer's): a sheet is `{ rows: [[cell]], cw, rh }`, a cell the table's (`t` its words, `fm`
  its formula from its "=" on, `f` its look), a width a column and a height a row (0: as it comes); `sheet(o)` cleans one (every row
  as wide as the widest, a cell's words at the table's limit, a look by the canvas's rule), `blank(rows, cols)` makes one. The limit
  the table engine holds for a handmade sheet is the plan's, 5,000 rows by 200 columns (`LIMIT`); it guards the sheet a person types
  in, not a file's size (a file's rows have no stop, decision 9090). Every act is `act(sheet, a) -> sheet`: a new sheet, the one it
  was given never changed (a cell no act touched may stand in both); the same act twice gives the same sheet. The selection is
  values: `select(sheet, sel, how)` for a click on a cell, a column's head, a row's number or the corner, `shift` (a shift-click or
  a drag) running from where the selection began; `box(sheet, sel)` the cells it covers as the sheet now stands.
- **The acts ask the one engine of each thing (decision 9131).** A cell typed (`put`: "=" first is a formula); a column put in to
  the left and a row above (`insert`), taken out (`delete`: one always stays), moved (`move`): a formula's references follow by
  `PORTAL.formula.follow` (#REF! where the cell is gone, a range takes in what is put in among it); the fill handle (`fill`): figures,
  months, days and words ending in a number carried on by the canvas's one fill rule (`PORTAL.canvas.series`, a thousand at a time,
  unbroken), `copy` repeats, up and left count back, a formula shifted by `PORTAL.formula.shift` with a `$` held; a paste of a
  spreadsheet program's clipboard (`paste`: tabs and new lines, split by the one grid's `PORTAL.grid.paste`) laid from a cell and
  growing the sheet past its edge; a mass edit of the chosen cells (`edit`: a formula shifted from the first cell, as a
  spreadsheet's Ctrl+Enter); a colour on the chosen cells as a look (`colour`: a colour the canvas's one rule takes, `PORTAL.canvas.fmt`;
  "none" takes it off), never data. Past the limit an act does what fits and `why(sheet, a)` says the rest in words, by sizes alone:
  "A sheet holds up to 5,000 rows and 200 columns: …", "A sheet keeps at least one row and one column.", "That is not a colour
  this sheet can use."; never a crash. The words are English until the screen of DA4a2 puts them through the app's words.
- **Guarded by counts, never milliseconds (decision 9132).** `visits()` counts the cells the acts visit (a copy, a set, the passes
  `follow` makes over the cells before and after). `tools/check-cells.mjs` (run by `tests/test_cells.py`) holds at 5,000 rows by 200
  columns (1,000,000 cells): a cell typed at most rows + columns + 1; a row put in with no formula in the sheet at most one pass of
  the cells (whether it holds a formula) and the lines; a column put in at most two passes; a row put in or a column moved where
  the sheet holds a formula at most seven passes; a block of 3 by 3 pasted, 100 cells edited, a colour on a whole column and a fill
  of 1,000 rows each by the rows they copy. Measured on this step: a cell typed 5,201 visits; a row put in 1,000,199; a column put
  in 1,999,800; with a formula 5,974,602 and 6,968,805; a paste 5,618; an edit 7,100; a colour on a column 1,010,000; a fill
  206,001. The check also runs every act on small sheets with known results (55 checks).

## One table engine: a table's rules in the one rules file (step TE1a; decisions 9270 to 9277)

The owner, 23 December 2026 (`docs/handoff-data.md`, D-23's fourth part): "I do not want to see two engines: one table engine. In
other words, one [spreadsheet] capability used everywhere. Whenever a user draws a table, be it in a dashboard, be it in a
presentation, be it in a data source, or be it in future capabilities, it has to be one engine." And: "the current table already
has table formatting and table coloring, so don't delete the existing." Section 17's coordinator, whose files `templates/canvas/`
are, agreed this move on 23 December: "YES ... word for word NOW, before EN5 and EN7", on three conditions: rules only (no menu,
card, window or element code moves or changes), the same names (nothing that asks the canvas changes), one step at a time in
those files. The map of the whole engine is `docs/briefs/TE.md`; this step's brief `docs/briefs/TE1a.md`.

What the owner sees after TE1a: nothing looks different. A table on a slide and on a dashboard, a handmade sheet and every file
work exactly as before. The product is that a table's rules stand in one file that the sheet can ask, which TE1b to TE2d put on
screen.

- **The one rules file is read with the canvas (decision 9270).** `templates/cells.js` (`PORTAL.cells`) is the canvas's part right
  after the formula rules (`templates/canvas/parts.txt`: `../formula.js`, then `../cells.js`), joined by the one rule of parts
  (`engine/parts.py`), so the app's page, a downloaded file (its script `shell-canvas`) and every check that reads `canvas.js`
  have it, with no reader changed. The page reads it nowhere else: its own script `shell-cells` in `templates/shell.html` is gone.
  What the file asks of the canvas, the formula engine and the grid it asks when a rule is used (`C()`, `F()`,
  `G.PORTAL.grid.paste`), never when it is read: it is read before all three. The fallback the brief named (a new pure part
  `../cellrules.js`) was not needed.
- **A table's rules stand in a scope of their own, `PORTAL.cells.rules` (decision 9271).** The file has names of its own with
  other meanings (`whole`, `words`, `table`, `sheet`, `cellOf`, `more`, `paste`, `fill`, `look`, `colour`), so the moved rules
  stand inside one function, `tableRules`, called once, whose answer is `PORTAL.cells.rules`: inside it `whole` is the canvas's,
  which rounds and answers `undefined`. Nothing in the scope names anything of the file around it but `G`, the page's global.
- **The move is word for word (decision 9272).** From `templates/canvas/tables.js` as it stood on `main`: lines 1 to 194 (the
  styles and switches `TMIN`, `TPAD`, `HAIR`, `FIRM`, `RULE`, `TSTYLES`, `TSTYLE`, `TPARTS`; the cell `CELL_F`, `SIDES`, `edgeOf`,
  `cellOf`; `NFS`, `CVS`, `NF_P`, `NF_NG`, `nfOf`; `CV_OP`, `cvOf`; the cleaner `table(o)`; `dvOf`; `FLS`, `flOf`) and lines 206
  to 391 (`thid`, `tcover`; `moneySigns`, `tnum`, `roundUp`, `apartBy3`, `curSign`, `tfmt`; `MON`, `DAY0`, `monthOf`, `dayNo`,
  `tdate`, `tdfmt`, `tdOf`; `tbody`, `ttick`; `tsay`). From `templates/canvas/tabletools.js`: lines 1 to 109 (`tshow`, `tview`,
  `tgroups`, `tvals`), 155 to 172 (`tfind`, `trepl`, with `tlow`, the small helper only they ask) and 254 to 271 (`tkeep`). The
  525 lines stand in the rules file byte for byte, their notes and their indentation too, in that order with an empty line
  between the five runs. Proved by comparing the lines themselves: the five ranges of the old files equal the text between the
  scope's first note and its `on`; every old line that did not move stands in the canvas's two files in its old order, none
  lost; what is new there is five lines that read the names from the rules, the notes, and the two lines of the hand-in; the rules file
  outside the scope differs in its head's sentence about when it is read and in the one word `rules: tableRules()`.
- **Handed in once by the canvas (decision 9273).** What the rules ask of the canvas they are handed, as `PORTAL.formula.reads`
  hands the formulas theirs: `TRULES.reads(function () { return { LIMITS, CELLS, RUNS_ON, isObj, num, whole, words, colour, fmt,
  runs, orderOf, tres }; })` in `tables.js`, asked when a rule is first used and again until the canvas has read its last part
  (`RUNS_ON` is set later in the canvas). Never a second copy of a helper. `seriesOf` is asked by no moved rule and is not handed
  in; `PORTAL.SIGNS` is read from the page's global by `moneySigns`, as it was. The 60 by 12 limit is what is handed in
  (`LIMITS`): no rule holds a number of it, and it ends in TE4.
- **The canvas keeps answering under the same names (decision 9274).** `tables.js` and `tabletools.js` keep every moved name,
  a function and a value alike, by reading it from the rules where it stood (`var tnum = TRULES.tnum, TSTYLES = TRULES.TSTYLES`),
  `TRULES` being `PORTAL.cells.rules`: the thinnest call there is, and no second `function tnum(` anywhere in the page code (a
  thin function of the same name would be one, and `tests/test_canvas.py`, which counts one `function tnum(text)` in the canvas,
  passes unchanged); so `PORTAL.canvas.table`, `tfmt`, `tnum`, `tshow`,
  `tview`, `tvals`, `TSTYLES` and the rest, the exports of `guides.js`, what the formula engine is handed (`tnum`, `tdate`,
  `tdOf`, `dayNo`, `roundUp`, `apartBy3`, `MON`, `DAY0`) and everything in `templates/editor/`, `templates/present/`,
  `templates/views/` and the checks are unchanged. `templates/formula.js` is not changed. Until TE4.
- **Left where it is (decision 9275).** In the canvas: `tcols` (a slide's inches), `tfigs` and `LFORMS` (a chart's figures from
  a table), the file writers (`csvText`, `tcsv`, `tsheet`, `thash`), `tlink`, the workbook reader (`book`, `bookTable`, `nfCode`,
  `pasteTable`, `gridTable`), `tfMenu` (element code), and `tlook` with `sparkCols` in `templates/canvas/slides.js`. `tlook` is
  three things in one function: a column's facts for colour by value (the figures between the header and the total row, their
  least, most and largest, the cells a rule lights, the top N, the duplicates, the icons' thirds, a row's small line: these ask
  only `tbody`, `tcover`, `tnum`, `tdate` and the rule, but answer colours already read from the palette), each cell's look (the
  style's part, the bands, a fill set by hand, the ground mixed and the words made legible: the palette's `ink`, `mix`, `lum`,
  `legible`, `hexOf`), and the lines between cells (the style, a cell's own edges, the palette). It walks every cell and begins
  with `tres` and `tcover`, an array a cell. A later step cuts it there: the column's facts as a rule of values that names a
  colour's token, counted and kept by column for the sheet (TE1c); the palette read where a cell is drawn.
- **Guarded (decision 9276).** `tests/test_cells.py`: the rules file is the canvas's second part and read nowhere else, its
  reads stay lazy; each moved function is one rule of the scope, answered by `PORTAL.cells.rules`, and read from there by the canvas, which defines none;
  the table's own names (`tnum`, `tfmt`, `tsay`, `tshow` …) are defined in no other script; each value is the scope's and read
  there by the canvas; the canvas hands in exactly what the scope asks; three planted cases (a rule written back into the
  canvas, a second copy in another script, a value of the canvas's own) are found. `tests/test_core_engine.py`: `tableRules` is a
  single point (`ONCE`), a second one planted in the canvas is found. `tools/check-cells.mjs` reads the file with the canvas, and
  its line "no clock" now names the clock itself (today's date and the page's timers), since the table's rules count a day from
  the date they are handed. The canvas's own checks pass unchanged.
- **A downloaded file carries the rules file whole (decision 9277).** The canvas's script grew by 18,192 bytes as built (681,312
  from 663,120; 6,766 gzipped as a file carries it), which is the sheet's own rules; the script `shell-cells` (16,789 bytes) is
  gone, so the app itself grew by 1,403 bytes, the names read and the scope's frame. The sheet's acts are not marked as the
  app's alone: TE2d draws a page's view with the sheet, also in a file.
- **Every name the canvas hands in stands in a downloaded file too (step TE1a2, decision 9298).** Both hand-ins of
  `templates/canvas/tables.js` (`TRULES.reads`, `PORTAL.formula.reads`) are asked in a downloaded file as in the app, and two of
  their names, the list `RUNS_ON` and the rule `orderOf`, stood in a part of `templates/canvas/guides.js` between the app's marks,
  which a file leaves out: a downloaded file of slides stopped with "RUNS_ON is not defined" as soon as a table was read. Both now
  stand right before that part, word for word; `seriesOf` and the names `PORTAL.canvas.series` and `order` stay the app's alone. A
  name added to a hand-in is never put between the app's marks. `tools/check-canvas.mjs` reads the canvas as a downloaded file
  carries it (the app-only parts dropped by the page's own rule, `pack`), asks both hand-ins for every name, and reads a table, a
  formula and a date with its month's full name there. `tests/test_slice.py` holds that each name handed in stands
  outside the marks.

## One cell, and a table through a sheet and back (step TE1b; decisions 9300 to 9311)

The second step of the one table engine (`docs/briefs/TE.md`, `docs/briefs/TE1b.md`). The owner, 23 December 2026: "I do not want to
see two engines: one table engine ... Whenever a user draws a table, be it in a dashboard, be it in a presentation, be it in a data
source, or be it in future capabilities, it has to be one engine." "The current table already has table formatting and table
coloring, so don't delete the existing." And (22 December, D-20): "No ceiling, 250,000 fast."

What the owner sees after TE1b: nothing looks different. A sheet can hold everything a table holds, and a table passed through a
sheet comes back exactly as it was. No act sets these things yet (TE1c) and nothing draws them (TE2b). All of it stands in
`templates/cells.js`.

- **The one cell shape (decision 9300).** A sheet's cell is its words alone (a string), or an object where it holds more, by the
  table's own keys: `{ t, fm?, ff?, f?, nf?, bd?, runs?, r? }`, with a formula's own `g` and `sh` as before. Read in, it is cleaned by
  the table's one cleaner (`PORTAL.cells.rules.cellOf`, which asks `nfOf`, `edgeOf`, the canvas's `fmt` and `runs`); an object with
  words alone becomes its words. A formula's cell has no runs. A merge (`cs`, `rs`) is the sheet's, not the cell's (below);
  `cell(s, r, c)` answers it with the cell, its keys in the table's order.
- **The counts (decision 9301).** `fs` and `ls` (formulas and looks a column) became one list a kind, `ct`, in the order of `KINDS`:
  `fm`, `f`, `nf`, `bd`, `runs`, `r`. A band that holds any of them has the same counts a column (`h`), one that holds none has no
  such key. `set` (every act that writes a cell), `cutAt`, `knit`, `remove`, `grown` and the reading in keep both right; rows taken
  out subtract their bands' counts and walk no cell. `holds(s, kind, at)` answers for the sheet, a column (`at.c`), a band (`at.r`: a
  row of it) or a column of a band, and for merges (`"mg"`) from their list. `has` is `holds` for a formula; `rich` asks them all.
- **By place: a merge and a hidden row (decision 9302).** Kept as `{ l, g }`: the list as it stood when it was set and how many inserts,
  deletes and moves (`tr`) there were then. Asked, it is read through those since (`through`), as a formula's references are, and the
  answer is remembered with the list; no act rewrites it, so 200,000 hidden rows cost a row put in nothing. `tr` is noted where the
  sheet holds a formula, a merge or a hidden row. A merge's columns go by place too, though the brief names only its rows: a merge
  is a run of columns, and a column put in inside it, or its first one taken out, has no single number to hang on; one way for both
  of its sides is a formula's range again.
- **By number: what a table's value says of a column (decision 9303).** `tv` holds the table's own values as its cleaner gives them, with
  `cv[].c`, a small line's `cv[].f`, `fl[].c`, `dv[].c`, `gb.c` and `hc[]` as the column's own number (`colId`). `values(s)` turns them
  into places and passes them through the cleaner for the sheet as it now is: a column gone is left out (and comes back with Undo,
  since the values are not touched), a small line whose first column is gone reads the figures right before it, hidden rows that are
  now the header or the total row show, never every column hidden.
- **One cleaner, asked with its limits (decision 9304).** What the table's cleaner did for a table's own values is a rule of its own in the
  same scope, `tkeys(o, out, n, cols, L)`, which `table(o)` asks; `cellOf`, `cvOf` and `flOf` take the same last argument `L`, the most
  rows and columns. None said is the table's 60 by 12, as before; a sheet says no limit. The lines themselves are the canvas's own,
  and the canvas's checks pass unchanged. Nothing of the sheet reads `LIMITS.rows` or `LIMITS.cols`; the 120 letters of a cell, the
  thirty values of a list and the length of a formula are shared.
- **The seam (decision 9305).** `sheet(o)` reads a table whole (merges as the cleaner reads them, in reading order: cut at the edge, none
  over an earlier one, what lies under one emptied; found by the columns they reach across, never cell by cell); `table(s)` gives what
  the cleaner gives, its keys in its order. So `cw` and `rh` are there only where one is set (before: always, as noughts). It stays an
  object a cell, for small sheets.
- **What a record keeps (decision 9306).** `more(s, r0, r1)` adds, each only where there is one: `nf`, `bd`, `runs`, `r`
  (`[row, column, value]`), `mg` (`[row, column, rows, columns]`, by the row it starts in), `hr` (rows), a `1` after the text of a
  formula a file worked out, and `tb`, the table's values with their columns by place, with the slice that holds the first row. A
  sheet with none of it keeps byte for byte what it kept. `v` stays 2: the lists there were read the same, a record with no new list is
  a record kept before, and a 3 would make an app one version older read a sheet as words alone and lose its formulas.
- **Cut by the one rule (decision 9307).** `SHEET_LISTS` of `templates/sources.js` (answered as `PORTAL.sources.SHEET_LISTS`) names the lists
  once, the new ones after the three there were, so parts written before are found in their order; `cutsOf` in `templates/ingest.js`
  reads the same list.
- **The acts there were (decision 9308).** A cell whose words change (a key, a paste, a mass edit, a fill) keeps what it wears (`wears`: look,
  number format, borders, role) and loses the runs of its old words. A line put in inside a merge is the merge's. A merge whose first row
  or column is taken out while others stay goes on from the first left with all its cell held, as the table's own editing has it.
  A move that would tear a merge, or land inside one, is not made, as the table's own editing makes none; `why` says "A merged cell is
  in the way: split it first.", a sentence the app already has in its three languages.
- **Volume (decision 9309).** At 250,000 rows by 50 columns of plain words `sheet(o)` visits 12,500,000 values and every act what it visited
  before (a row taken out 3,248 where it was 3,251); no ceiling of part 13 changed. Memory: the check walks every band and finds no
  value that is not a string and no band with counts; measured in Node, the sheet takes 98.4 MB before and after. In time, one run
  each on the build's machine: reading that sheet in 220 ms (180 before), a colour on a column of 250,000 formulas 62 ms (48), a fill
  39 ms (38), a key and a row put in or taken out 0.1 ms.
- **The page's weight.** The rules add 5.5 KB to the script `shell-canvas`, which the app and a downloaded file read. The owner,
  23 December 2026, asked "May I raise the start-size ceiling from 6,530 to 6,600 KB for the table engine?": "Yes". So `beforeAppKB`
  of `tools/perf/budgets.json` is 6,600 for the table engine; with this step the page measures 6,534.04. It is code alone, no data.
- **A look that was lost, mended (decision 9310).** On `main` a look on a formula's cell, read back from a record's short lists, was not
  counted (the count was taken after the cell had changed): typed over, the cell kept its look on screen and the next save dropped it.
  The reading in now works on a copy.
- **The check (decision 9311).** `tools/check-cells.mjs` part 15 runs `tools/check-canvas.mjs` beside itself and listens to its cleaner: every
  table that check cleans (221), clean and as it was before cleaning (one left out: its width is written as words, which a sheet
  reads and a table does not), a table with every key at once, one of 200 rows by 30 columns; the kept lists through `parts` and `whole` at
  30,000 entries each; 300 made-up runs of inserts, deletes and moves against a plain list of where each line went, in bands of 256
  and of three rows, every count against the cells; the volume. `tools/check-store.mjs` cleans the same corpus.

Left for later: `pgSheet` and `pgRetype` in `templates/shell/documents.js` name the short lists one by one (`fm`, `f`, `at`), so a save
of a sheet drops the new ones until those two hand on every list of `more`: due before the first act that sets one (TE1c). `pgWord`
trims a cell's words as they are kept, and runs that no longer spell their words are none. An act that writes under a merge (a paste
over one) leaves words there that the seam does not empty: TE1c's. The ticked values of a filter stay in a record's head, however many.
`tbDelRow` and `tbDelCol` of `templates/editor/tables.js` hand a merge's cell on without its number format; the sheet hands it on whole.

## The acts of one table engine, and its rules at volume (step TE1c; decisions 9312 to 9323)

The third step of the one table engine (`docs/briefs/TE.md`, `docs/briefs/TE1c.md`). The owner, 23 December 2026: "One table engine ...
Whenever a user draws a table, be it in a dashboard, be it in a presentation, be it in a data source, or be it in future capabilities,
it has to be one engine." "Don't delete the existing." "No ceiling, 250,000 fast."

What the owner sees after TE1c: nothing looks different. A sheet can be given everything a table can be given, at 250,000 rows, and a
save keeps it. TE2b draws it; TE2a and TE3 give the controls. The rules stand in `templates/cells.js`.

- **The acts (decision 9312).** Each `act(sheet, a) -> sheet`, never in place. `why(sheet, a)` says what cannot be done, in the sentence
  the editing screen already says for a table; the sheet is then the one handed in.

  | Act | Its values |
  |---|---|
  | `look` | `box`, `f`: every name the table's cleaner lets a cell carry (`CELL_F`: b, i, u, s, font, pt, fw, c, hl, case, al, an, lh, fill, fill2, dir, list); "" or null as its style has it; `at`: the cell in hand |
  | `nf` | `box`, `nf`: null as typed; `{ k, d?, p?, ng?, cur? }`; without `k` the values alone change the format there is |
  | `border` | `box`, `what`: all, out, in, t, r, b, l, none, back; `line` `{ c, w?, d? }` |
  | `clear` | `box`, `what`: look, words, all |
  | `merge`, `split` | `box` |
  | `set` | `v`: head, band, total, fcol, lcol, bcol, st, fit, cpad, fzr, fzc, fr, fd; 0, "" or null: off |
  | `cv` | `box`, `rule`: null, `{ k, ... }`, or a rule's values alone |
  | `dv` | `box`, `rule`: null, `{ k: "tick" }`, `{ k: "list", v? }` |
  | `hide`, `show` | `what`: row or col, `box` (`show` with none: every one) |
  | `group` | `by`: a column or null; or `shut`: words, "all", null |
  | `filter` | `c`, `f`: a table's filter or null; no `c`: every one cleared |
  | `sort` | `by`: `[{ c, down? }]`, the first column first |
  | `replace` | `w`, `by`, then `cells` (what `find` gave) or `box`; `whole`, `caps`, `in` |

  A bold or a weight is kept only where it differs from what the cell's style writes; a kind of number format keeps the decimals, the
  way below zero and the currency there were; an edge between two cells is written on both; a merge takes the words of its first cell
  that shows some, its first cell's look and format and the edges round the box; a filter and a frozen heading row put the header row on.
  Clearing a look takes the look, the number format, the borders and the look of single words; a merge, a rule by value and a list stay.
- **Several ranges (decision 9313).** A list of boxes, `[{ r0, r1, c0, c1 }, ...]`, in the order they were chosen; `box(s, [selection, ...])`
  gives it from a list of selections. Every act that takes `box` takes one or a list. Each range is grown until no merged cell is
  cut by it, as the table's own selection is. Borders and merges are made range by range; a mass edit's formula is shifted from the
  first range's first cell.
- **What a whole column wears (decision 9314).** A look, a number format or borders put on a whole column, or on more than half of one
  longer than 256 rows (every row but the heading), is held once: `wr`, by the column's own number, `{ f?, nf?, bd? }`. The cells that
  then differ say their own; a cell that has none where its column has says 0. `cell`, `look`, `holds`, `tells`, `tone` answer what the
  cell shows; a formula reads a day or a per cent by its column's format. A row put in, and the rows a paste adds, wear the column's; a
  cell typed or pasted over keeps what it wears; a filled cell wears what the cell it was filled from shows; a column moved takes it
  along, a new column has none; a sort moves a cell's own with its row and leaves the column's. A smaller range is held cell by cell.
  `table(s)` writes it out cell by cell, so the round trip of TE1b holds. Borders cut a box into its corners, sides and middle and the
  cells round it, so a whole column's edges are held once too.
- **Sort as an act (decision 9315).** The rows between the header and the total row, by one or several columns: `PORTAL.canvas.order` asked once
  a column from the last to the first (it keeps rows it finds alike in their order). Whole rows move with all they hold, their
  heights, hidden rows and merges along a row; a merge across rows refuses it. A formula's references to cells of its own row go with
  it, every other stays as it is written, a `$` holds its row: `PORTAL.formula.sorted`, cut out of `follow`, which asks it. A sort is
  noted on the formula (`so`) and read when it is asked, so 250,000 formulas are not rewritten.
- **An order over the rows (decision 9316).** `order(s, st, memo)` answers the rows of the body that show, in their order, nothing moved:
  `st` `{ q, fl, by, only }` (no `fl`: the filters the sheet keeps). Filters and search are `PORTAL.grid.order`'s, whose column may now say
  itself what a filter of its own shape lets through (`keeps`: three lines of `templates/grid.js`); the test of a filter is the table's
  (`flTest`, which `tshow` asks); the sort is the act's. The memo: a sort alone passes over no row, a key more looks among the rows found.
  A search reads what a cell shows before its number format.
- **What one cell shows (decision 9317).** `tells(s, r, c, { rows, sign })` answers `tsay`'s cell; `tone(s, r, c, { rows })` its part, its own
  look and what its value makes of it; `edges(s, r, c, { up, down })` the edges set by hand round it; `groups(s, rows)` and `subtotal(s, group, c,
  rows)` a grouped sheet. They ask the rules the table's own answers are now made of: `tword`, `cvLit`, `sparkAt`, `flTest`, `tgadd`, `tgcell`.
  `rows` is what `order` answered: a total, a subtotal and a colour by value then count the rows that show, as a filtered table's do.
- **A column's facts (decision 9318).** Its total, its least and most figure, the last of the top ones and how often its words are met
  are worked out band by band when first asked and kept with the very list a band's column is. A cell typed makes one new list, so one
  band is read again and no other column; a band with formulas keeps its facts until a result of that column is forgotten
  (`turn(c)` of `PORTAL.formula.live`). `tlook` keeps the drawing and asks `tcv` for the facts; `sparkCols` is a rule.
  Whether a column holds figures alone (`figd`) is asked by several cards of one paint (the columns a goal may stand in, a small chart's
  neighbours), and each answer walks every band's count: it is kept with the sheet it was asked of, since a sheet is a value and an act gives a new one; a
  column that holds a formula is asked each time (step CH1, point F270, decision 10116: one replace in 250,000 rows looked at 23,019 cells, 12,261 since).
- **Find and replace (decision 9319).** `find(s, w, o)`: the whole sheet, the ranges of `box`, the rows `from` to `to` (a run, so the page keeps its
  turn), whole words, capitals, in what is typed (a formula its text) or in what shows. `replace` changes what is typed, in one act;
  looking in what shows, a formula is left. How many cells: as many as `find` answers. `tfind` and `trepl` ask the same rule (`tmatch`).
- **A save keeps all of it (decision 9320).** `pgRetype` goes through `more(s, a, b, pgWord)` and `PORTAL.sources.SHEET_LISTS`; `pgSheet` hands the
  kept sheet on whole. The record says how many columns the sheet has (`m`, as `n` its rows), so what stands in a column or a row with no
  words is kept. As words are tidied, the runs are cut to spell them still, and the words a filter, a group and a list name are tidied
  alike. `v` stays 2; an app one version older reads the lists it knows.
- **TE1b's named limits (decision 9321).** Nothing is written under a merged cell; a paste leaves such words out and says so; a fill that
  meets a merged cell is refused. `tbDelRow` and `tbDelCol` hand a merge's number format on.
- **One line of the canvas's order (decision 9322).** `PORTAL.canvas.order` compared words by `localeCompare` with options, whose reader the
  browser makes anew each time: 250,000 different words took 14.9 seconds. Its reader is made once (`ALIKE`, `templates/canvas/guides.js`): 1.4
  seconds, and the same order on made-up lists, which the check holds. `tvals` no longer carries an order of its own for a downloaded file:
  since TE1a2 a file has the one order.
- **Volume (decision 9323).** At 250,000 rows by 50 columns of words and figures, values visited and time, one run on the build's machine:
  a look on the whole sheet 70,128 (7 ms), borders round every cell 98,544 (6 ms), a number format on a column 979 (under 1 ms), a merge
  3,093, a rule by value 20, 100,000 rows hidden 200,020 (17 ms), a sort by one column 12.75 million (0.5 s) and by two 13 million (1.7 s: every
  cell moved once), a filter's order 0.2 s, a search's first 0.9 s and a key more 6 ms, a column's first colour by value 50 ms and after a key
  one band (1 ms), a column's first total about 40 ms, the whole sheet searched 1.4 s in runs. The page measures 6,565.5 KB before the
  first screen (6,539.46 on `main` before this step; its ceiling 6,600).

Limits. **For TE2b, `wrap`** (done there, decision 9361): a cell has none of its own, since the table's cleaner (`CELL_F`) keeps none, so it wraps as a table's does; the
act `look` takes it the day `CELL_F`, the store's strict copy and the drawing have it. A look on less than half of a long column is held cell by cell (100,000 rows: 70 ms). A search passes over a word's
number format. A key typed while a search is on reads the columns again at the next order. The editing screen keeps its own copy of what
a rule by value starts from (`tbCvSet`, `tbCvVal`) until TE4.

## Per cent the spreadsheet way (step TE1d; decisions 9324 to 9329)

A small step of the one table engine (`docs/briefs/TE.md`, `docs/briefs/TE1d.md`). The owner, 23 December 2026: "For open questions, go with
your recommendation": a per cent the spreadsheet way (0.25 shows as 25%), with the tables made before converted once, so none of
them reads differently.

What the owner sees after TE1d: every table made before reads as it did. From now on Per cent put on 0.25 shows 25% (and on 4 it
shows 400%), 25 typed into a cell written as a per cent is 25%, and a typed cell and a formula's cell agree.

- **One figure (decision 9324).** `tnum("25%")` is 0.25 with `pct`; `tfmt` writes a figure under `pct` (or one typed with the sign, with no
  format) times 100 (`hundred`, fifteen figures, so 28.5% never becomes 28.499%). Decimals as typed are counted as they show (`tdec`: 0.125 is
  12.5%, 25% as a number is 0.25). A sort, a total, a subtotal, colour by value, a filter, the fill handle, the workbook's writer and reader and
  the formula engine take that figure; the divisions by 100 that stood in five places are gone. A chart made from a table writes a column named
  in "%" in hundredths, as the chart engine reads a measure of per cents (`tfigs`), so a linked chart says what it said.
- **What is typed (decision 9325).** `tper(t, nf)`: in a cell written as a per cent a plain figure of 1 or more is so many per cent (25: "25%"), a
  smaller one is the figure (0.25 shows 25%), as a spreadsheet program has it; a sign typed, a currency, words and a formula stay. Asked where
  words are typed: the cell, the formula bar, a paste, a list's value, replace, and the sheet's `put`, `paste` and `edit`. A format put on
  a cell never rewrites its words. A limit (a filter's, a colour rule's) on a column of per cents is shown and typed in per cent and
  kept as the figure (20: 0.2).
- **The mark (decision 9326).** `pc: 1` on the table, written by `PORTAL.cells.rules.table`, so every place that cleans a table has it: a slide, a
  dashboard's tile, a template, a slide pasted, a backup restored, a downloaded file. The shared store hands a table on as it was sent,
  marked or not. A sheet in hand always reads the new way: `sheet(o)` reads an unmarked one through the same rule, `table(s)` writes the mark, and
  a record's `sheet` keeps `pc` where the sheet has a number format or a table's values (`more`). A workbook and pasted cells come in marked.
- **What is converted (decision 9327), by `tmend`, once.** A plain figure under a per cent format gets its sign beside its last digit, its runs of
  words along ("(25)": "(25%)"; "2.5k": "2500%"). A filter's values, the groups shut and a list's values follow the words; a limit is divided by 100
  where that lets the same cells through. Where the same figure stood typed both ways and a filter, a rule of duplicates or a group names
  the words, one is written "25 %", so they stay two values. A formula is not touched: its result was kept as a per cent already.
- **`h`, a format read as before (decision 9328).** A formula read a plain 25 under a per cent format as 25 (`=A2*B2/100`), so changing the
  words alone would have changed its answer. The formats of a column that a formula names (`PORTAL.formula.columns`), or of a table linked to
  a data set, say `h`: the words are "25%", and the formula reads 25 still. A per cent typed under another number format (25% shown as 25), and
  a total written another way than its column, say `h` too. Another format chosen drops it.
- **What no reading gives again (decision 9329).** Over a column that mixes per cents and plain figures: a total worked out becomes the words
  it showed (it no longer follows its column); a filter by condition becomes the values it showed; a scale, bars, arrows and a top N there
  colour by the new figures. Words that name a per cent show its sign now: a group's heading and a chart's category say 25% where they
  said 25, and a filter's list names 25% once where it stood in it twice. Plain figures in a column of ticks stay as they are.
- **Held by** `tests/percent-before.json`: 70 tables as they were kept, with every word, colour, row, chart figure, text file and workbook cell they
  gave, recorded by the rules of `main` before the step (`tools/percent-before.mjs`), compared read once and read twice on a slide
  (`tools/check-canvas.mjs`), as a sheet and a record (`tools/check-cells.mjs` part 17), through the store (`tools/check-store.mjs`), on a tile and through a
  workbook (`tools/check-tables.mjs`); the check also holds that without the reading most of them would say something else. The walk's block
  "TE1d: per cent the spreadsheet way", and "TE1d: the filter menu on figures and on per cents" (the menu opened and each condition used on a
  slide read and made, and on a dashboard's table read and typed in place).

## Choosing and moving in the sheet as in the best spreadsheet program (step TE2a; decisions 9342 to 9353)

The first step of the one table engine that is felt in the hand (`docs/briefs/TE.md`, `docs/briefs/TE2a.md`). The owner, 22 December 2026:
"In the edit cell, I need the user experience of [a spreadsheet program], where, with the mouse, I should be able to drag and select
multiple columns and multiple rows: that smooth flow ... Today, it's one-cell selection, so try to bring the best of all [its]
capabilities while playing with cells ... This is a significant topic for users to get addicted to this tool."

The screen is the one grid's edit mode (`sheetEdit`, in `templates/gridsheet.js` since step TE2d), the rules are pure and stand in `templates/cells.js` between the
app's marks (a downloaded file chooses no cell and carries neither). Nothing in them names a data source: TE4 uses them for a slide's and
a dashboard's table.

- **A click chooses a cell (decision 9342).** Before, it put the caret in the cell's words, so after a click Delete, the arrows and Ctrl+C worked
  on letters. Now a click chooses, typing replaces the cell's words, a double click, F2 or (by touch) a second tap edits them where they
  stand, with the caret where it was pressed; Escape gives them back as they were, as the formula bar does. A chosen cell shows no caret
  and no words marked. The caret of another field (the bar, a field of the panel) leaves it before another cell is chosen (`leave`), so what
  it holds goes where it was meant. A letter being composed (an accent, another writing system) keeps its first key and has its own Enter,
  arrows and Escape. The small grid of typed figures (a chart's own figures on a slide, Bring your figures' Type in: `edit` in `templates/grid.js`,
  cells with no letters) is other code and keeps its click as it was.
- **A formula typed in the cell takes cells by a click (decision 9342).** While the cell in hand holds a formula being typed and a name can go where
  its caret stands, a click writes the cell's name, a drag the range, a letter its column under the heading, as the formula bar does and by
  its one rule (`PORTAL.formula.insert`; `naming`, `named` in the grid, so a slide's table has it with TE4): the cell in hand stays, the cells
  named are lit, the next click takes the place of the name just written. Where no name can go a click puts what is typed and moves.
- **One selection or a list (decision 9343).** The grid keeps `{ by, a, b }` or a list of these, the form step TE1c gave, and `chosen()` hands on
  `sel`, `box` (one or a list) and `last` (the last range's box). Ctrl or Cmd with a click or a drag adds a range, a column, a row; Shift
  grows the last; a head chosen among others, pressed and let go, is chosen alone; a chosen head dragged moves what is chosen, as
  before. A drag across the letters or the numbers chooses their run.
- **Drawn as a few frames (decision 9344).** From below: a tint a range, the cell in hand on its own ground, the frames, the numbers and
  the headings' row, that row's own tint, cell and frames. The headings' row stays while the rest scrolls, so a range that takes it in
  is two parts. A part under it is cut to what is in view and 1,200 points round it: a column of 250,000 rows is one small element, and
  no choice makes a row an element. A frame stays the element it is while it is there, so a press on it is not lost.
- **The line under the sheet (decision 9345).** What is chosen, and Sum, Average, Count, Smallest, Largest (figures only where there are any; Count
  counts the cells that hold something); a click on a figure copies it, plain. A figure is what the table's rules read as one, a formula
  by its result, a day is none; written as its cells are where they all have one format, exact by `PORTAL.exact`; per cents
  as the figures they are and written in per cent (step TE1d: 25% and 50% are 75%, 0.75). A cell two ranges share counts once. Whole columns are added up without their heading, as a letter clicked into a formula names them. Asked once a selection
  of a sheet's value; past 20,000 cells in runs with the page's turn between them ("Adding up…"); a band's figures are kept with the very
  list they were read from, so a key reads one band again.
- **The keys (decision 9346).** Ctrl with an arrow to the end of the data (`jump`), Home, End, Ctrl+Home, Ctrl+End (`last`), Page Up and Down, each with
  Shift choosing on the way; Ctrl+A the table round the cell (`block`), again the whole sheet; Ctrl+Space the column, Shift+Space the row; Delete
  clears every range; Ctrl+D and Ctrl+R (one row or column alone takes what stands before it; a whole column is filled under its heading);
  Ctrl+; today; Enter after a run of Tabs goes back under its first cell. Cmd stands for Ctrl on a Mac, where Ctrl and a click is the menu.
- **A drag follows the pointer (decision 9347).** `place(x, y)` finds the row and the column by how the sheet is laid, so a drag goes on past an
  edge, faster the further out and the longer; it is heard on the window, and Escape lets it go.
- **A range carried (decision 9348).** `{ k: "carry", from, to, copy, of }`. Moved: its cells, looks and merges go, its formulas read what they read, and
  every formula that names one of its cells, or a run whole in it, names it where it went; one that names a cell it was laid over says #REF!; a run
  it was only a part of stays. It is noted once in `tr` and read through when asked (`PORTAL.formula.carried`), so no formula is rewritten.
  Copied: each formula is shifted as the fill square shifts it; a `to` an exact number of times its size is filled whole. A column longer
  than half of its sheet hands on what its whole column wears, held once. A range is not laid over a part of a merged cell: `why` says so.
- **The moving frame (decision 9349).** A copied or cut range wears it until it is pasted or Escape; a cut one stays where it is until then (before, it
  was cleared at once). The sheet as it stood is kept with the text given to the clipboard (a sheet is never changed, so nothing is
  copied): a paste of that very text lays the range itself; any other text is read as before, and so is this one once a row or a column
  was put in, taken out or moved. What a range was laid over is said, with Undo.
- **Several ranges in one act (decision 9350).** Clear, a mass edit, a colour and a look take the list; Insert, Delete, a width and a height are one
  act a run of lines, from the last to the first, and one step of Undo; Move, Copy, the fill square and a drag by the frame take one range,
  and the sheet says so.
- **By touch (decision 9351).** A tap chooses and brings no keyboard; two round handles (a finger's reach of 50) grow the range, of a column or a
  row too; a long press opens the menu, on a cell as on a head.
- **The sheet's height on a phone (decision 9352).** At 664 points of height what stands round the sheet left it none: at 640 wide or 700 high and
  under it is as tall as its rows up to 56% of the screen, and the page scrolls.
- **One line a cell (decision 9353).** A cell holds one line (its words are kept, read and saved so): Alt+Enter says it.

**Volume**, at 250,000 rows by 50 columns, one run on the build's machine: a column chosen and added up 0.15 s (again 0.07), nine columns dragged
across 1.1 s in the background, the whole sheet's 12.5 million cells 4.2 s in the background with no task over 0.1 s; Ctrl with an arrow to
the last row 0.1 s; a column copied 0.23 s, pasted 0.29, cleared 0.11. A scroll costs what it did (the rows made, not the choice).

**What differs from the best practice, and why.** A click on a range already chosen with Ctrl does not take it out again. Enter and Tab leave a
chosen range, they do not walk inside it. A range laid over filled cells is not asked about first: Undo gives them back. Copy of the whole large sheet makes its text at once.


## The sheet draws everything a table can wear (step TE2b; decisions 9358 to 9369)

The step of the one table engine that is seen (`docs/briefs/TE.md`, `docs/briefs/TE2b.md`). The owner, 23 December 2026: "One table engine ...
Whenever a user draws a table, be it in a dashboard, be it in a presentation, be it in a data source ... it has to be one engine." "The current
table already has table formatting and table coloring, so don't delete the existing." "The way it operates, and the look and feel in the data source
should be the same when the sheet is added in slides or the dashboard."

What the owner sees after TE2b: a data source, Edit. A sheet that holds a look shows it as the same table shows it on a slide: money, per cents, days;
bold, colour, fill, side, wrapped words; borders; merged cells; colour by value of every kind; a tick and a list, used in the cell; the table's style and
switches; hidden rows and columns, groups with their subtotals, the first column that stays. The controls come with TE3; until then a look arrives by a paste
from a slide's or a dashboard's table, by a sheet kept with one, and by what the panel sets. A sheet with none looks as it did.

- **One answer to how a sheet is drawn (decision 9358).** `PORTAL.cells.plan(s)` answers its lines, as `tview` does for a whole table: null where every row
  shows in its place, else which row or group each line is. `draws(s, r, c, o)` answers one cell as `tsay` and `tlook` do: its words, part, fill, second colour,
  colour of words, weight, bar, icon, small line, what a rule lit, whether it stands at the right, and its four lines (by hand, else the header's or the
  total's, else the style's). It asks `tells`, `tone` and `edges` of TE1c. `tools/check-cells.mjs` compares both with the canvas's own answers for every table
  of TE1b's corpus and 900 made-up ones, filtered, hidden and grouped, light and dark. `templates/canvas/` was not to be changed, so `tlook` still holds its
  own writing of the same rule: the check keeps the two alike until TE4 makes `tlook` ask this one.
- **The colours (decision 9359).** A colour's name becomes the slides' own colour by the rule a slide's table asks (`PORTAL.canvas.palette`, `ink`); the ground
  is the app's own panel, light or dark. On the dark one, colours typed for a white slide are brought over by `reface`, as on a dashboard's tile, and words that
  cannot be read on their fill are white (`legible`). A see-through fill is written as the colour it makes on that ground, so a cell that stays covers what
  scrolls under it. The face changed while the sheet stands, it is coloured again. A sheet that says no style and no part of one (`asTable`) keeps its own
  hairlines and its own heading row, with what its cells wear on them; the heading row is TE2c's.
- **The cell in hand (decision 9360).** It shows what is typed in it (14500, a formula), every other what it looks like ($14,500). A tick stays a tick, wrapped
  words stay wrapped and a total worked out stays there until something is typed. What a field cannot show stands in a view over it (`.gd-v`), which gives way
  while the cell is typed.
- **`wrap` (decision 9361).** A new value of a cell's look, `wrap: "on"` (`CELL_F`; `fmt` in `templates/canvas/model.js` and its strict copy in the store take the
  word; a shape's `none` is no cell's). Without it a sheet's cell stays on one line. A row with no height of its own is as high as its wrapped words need (a
  list, larger letters too): measured when it is in view, kept for the visit, the first row in view staying where it stood. A slide's table does not ask it and
  wraps as before. Typed, a cell has one line (decision 9353).
- **Merged cells (decision 9362).** Drawn once over what they cover, each a box of the sheet's own layers and not a cell of its table: one that begins 200,000
  rows above still shows, and a redraw never takes the field being typed in. One that runs on under the headings, or past the column that stays, is cut there in
  two, the second part showing the same. Chosen, dragged onto, walked over and typed in as one cell; a range takes it whole, as every act does. **In a file's
  rows no cell is merged** (the owner's answers of 23 December): a table pasted there comes apart, its words in the first cell (`flat`).
- **Lines left out and put in (decision 9363).** Hidden rows and columns and rows filtered out are not drawn, the keys pass over them, and a double line in the
  heads says where they are. Each group has its line of subtotals, with no number, the arrow beside its name shutting and opening it (one act, one step of
  Undo). The first row always shows: it is the headings.
- **What stays (decision 9364).** The heading row stays as it did (`fzr` changes nothing there). The first column (`fzc`) is held as the read grid holds one,
  with its own layers for the tint, the frames and merged cells; the cell in hand is always brought clear of it.
- **A column read once, after its cells show (decision 9365).** A colour by value, a total and a subtotal need their whole column. `owed(s, c, plan)` says how much
  of it is unread; past 20,000 values the cells are drawn without it, and the column is then read in runs with the page's turn between them (`warm`) and drawn
  again. The facts are kept a band, now for the rows that show as well (a sheet with hidden rows or groups read its columns whole at every key before), and the
  lines (`plan`) are kept until a row is hidden or a cell of a column they read changes.
- **A table copied elsewhere (decision 9366).** The editing screen's Copy hands the table to `PORTAL.grid.hold` beside the text it gives the clipboard; a paste of
  that very text lays it (`PORTAL.cells.brings`): the whole table on a sheet that holds no more than it covers is that table, style, switches and widths with it
  (`take`); a part of it is carried as a range copied in the sheet is, its columns bringing their colour by value and their list or ticks. It holds for the visit,
  in this window; any other text is read as before.
- **A range a formula names is one frame (decision 9367)**, in its colour, drawn as the selection's is: never a mark on each of its cells; so is the range being
  named.
- **A tick and a list (decision 9368).** A click on a tick's box or the space bar turns it (TRUE, FALSE, as on a slide). The arrow at the end of the cell in hand,
  or Alt with the arrow down, opens its list, the house's one menu; words that are none of the list wear a small corner.
- **In the app alone (decision 9369).** What draws a sheet stands between the app's marks in `templates/cells.js` until a downloaded file draws one (TE2d).

**Volume**, at 250,000 rows by 50 columns, one run on the build's machine, the sheet wearing a style, a format, six colours by value, wrapped words, a merged cell
of 200,000 rows and a column that stays: opened in 0.17 s, its six columns coloured within 3 s after; a scroll 0.10 to 0.25 s (a plain sheet's 0.08 to 0.13 in
the same run), a cell put 0.1 to 0.15 s, a colour's rule changed 0.1 s. With 100,000 rows hidden a cell put 0.1 s (1.5 s before the facts of the rows that show
were kept), grouped 0.1 s (4 s before). Counted by the budgets `sheet.look*`.

**What a slide does and the sheet does not.** "Shrink text" is not done (a sheet's column is widened); a cell's margins are. A slide's letters are larger, so its
rows are higher. The filter's button on a heading is TE2c's: rows a kept filter leaves out are left out here, with no button yet. The line under the sheet adds up
hidden rows too. One row alone, grouped and with a total, has no total in a sheet.

## The right panel of a table: one set of cards (step TE3; decisions 9440 to 9450)

The owner, D-23 (22 and 23 December 2026): "The right panel is not looking premium ... make it really premium, very easy, and very super friendly to
use? Maybe should we use icons rather than tile text?" "There's a lot more to be included, for example, decimals, the number format ... this has to be a
central engine where, if I'm using this concept in dashboards or in slides, all of these capabilities should be seamlessly one engine." "The current table
already has table formatting and table coloring, so don't delete the existing. Merge that and your proposal into one." The mock he approved: "Mock looks good."

What the owner sees (a data source, Edit): the panel's head says what is chosen ("Cells C3:E6", "Columns B to D", "3 ranges") and under it how many cells and
figures; then Look, Number, Colour by value, Table style, Rows and columns, Cells, Tidy and Formula. Look and Number stand open at first; a card a reader opens or
folds stays so on the device (the panel's own memory, kind "sheet").

- **One set of cards for every table (decision 9440).** `PORTAL.tcards(host)`, `templates/tcards.js`, read after the shell (`shell-tcards`, asked through
  `PORTAL.late.ask`). The host gives the sheet as a value, what is chosen, one act (one step of Undo), the next cells pressed, how wide a line is drawn and the
  colours it is drawn in; the file names no place. The data source's sheet is its first host (`tcards()` in `templates/views/data.js`, whose cards Format, Rows and
  columns and Cells are deleted). A slide's and a dashboard's table keep the cards they have until step TE4.
- **A card writes values, by the panel's own rows (9441).** Every act is one of `PORTAL.cells`; a tile that cannot act is greyed and says the engine's own sentence
  (`why`), or one of the file's few where the engine has none (nothing is hidden, one column cannot be made even). The rows are the kinds of `PORTAL.panel`
  (`tiles`, `samples`, colour circles, figures); Borders, Set all and More unfold their rows in the card, never a window. Delete, Hide and Move ask rows or
  columns by the one menu where cells are chosen, and act at once where letters or numbers are.
- **What is lit (9442).** `PORTAL.cells.worn(s, box)` gives what all the chosen cells wear, a name left out where they differ. A column of a band where no cell says
  its own is one answer (its column's), so 250,000 rows are asked in about a value a band and column; where cells say their own they are read in runs of 20,000 with
  the page's turn between, and the panel is painted again. The check holds it against the plain walk of every cell (`tools/check-cells.mjs`, part 23).
- **A sample is the act itself (9443).** The first chosen figure (looked for among 2,000 cells) is put on a sheet of one cell, the format is given by the act `nf`
  and the cell is asked what it says. With no figure chosen the forms are shown on 1234.5 and 15 Dec 2026. Decimals pressed on figures as typed makes them numbers.
- **A style's picture is the engine's (9444).** A small sheet of five rows by four columns in that style, its cells asked by `draws` in the sheet's own colours, light
  and dark, with the parts that are on; drawn again only when those change. Its shapes of one colour are one path, and a folded card is built as it is opened (`lazy`): the
  app fades every element as it turns light or dark, so a panel of many small shapes made that slow.
- **One way to sort**: the tiles ask the sheet's own `sort(c, down)`, what the heading's arrow does (step TE2c), so its words and the lit arrow are the same from both.
- **`head: 1` (9445).** A data source's sheet says nothing of a header row; its first row is the headings by the place's rule. `sort`, `hide` and `dv` take `head: 1`
  and leave that row out, as TL1's acts do. A table style chosen there brings its header with it; pressed again, both go. Group turns the header row on, as Freeze does.
- **A total row (9446)** is put under the last row that holds something and left empty, so it is worked out as it is drawn and Save keeps no row of data for it. Its first
  cell that is empty and adds nothing up shows "Total" as a hint, in the row's own look (`totalAt` in `templates/grid.js`): never kept, as "Heading" in an empty heading. Since step SV1 a data source's total row has its sums in it at once and is kept beside the rows: `docs/reference/data-make.md`.
- **A figure stands at the right with a style as without.** In a column of figures of a sheet (`figured`), under its heading; a side set by hand wins, and a table brought
  from a slide, whose cells say which are figures, keeps its own.
- **Words after the first screen.** The cards' words in French and Spanish stand in `templates/tcards.js` and are handed to the app's one list as that file is read
  (`PORTAL.shell.lang.more`), so nothing of them weighs on the start.
- **The menu and the tiles are one list (9447)**: `ACTS`, a word and an icon each; the menu ends with the ways into Look, Number, Colour by value, Set all and Formula.
- **Admin Control (9448)**: the core table's row `table` has a place on data. Off there, Look, Number, Colour by value and Table style go at once, in the panel and in the
  menu; Rows and columns and Cells stay, because a sheet cannot be worked without them; what was made stays and is drawn.
- **A colour (9449)** of the theme is kept by its name, another as it is. What the Colours window tries is one step of Undo; its Cancel gives that step back, so cells of
  several colours keep them.
- **Two lines of icons (9450).** The brief asked for one line; at the panel's width twelve icons are too small for a finger, so the words' look and sides stand on one and
  top to bottom, Wrap and Borders on the next, as the mock wrapped them.
- **Two lines of the panel (agreed with section 17, 23 December 2026).** In `templates/panel.js` a colour row's `off` greys its circle (the line stood inside a comment, so
  it never ran), and `on` of a grid of tiles may answer null: that tile only acts, and says no `aria-pressed` beside one that stays pressed (`tools/check-panel.mjs`).

Where each capability of a slide's table stands (`templates/views/lib/widgets/cards.js` `table`, `templates/editor/tables.js`, `tabletools.js`), for step TE4:

| A slide's card | Its capability | Here |
|---|---|---|
| Table | rows and columns counted | the head's count; Row above and below, Column left and right |
| Formula, Build a formula | the cell's formula, the card | the formula bar; the card Formula |
| Style | the eight styles, the six switches | Table style |
| Style | the outer corner | not here: the look of a thing on a page, which a sheet is not; it stays with the thing in TE4 |
| Typography | family, size, bold, italic, underline, strikethrough, colour, highlight | Look |
| Typography, Paragraph | weight, case, line height, direction, bullets | Look, More |
| Paragraph | across and up and down | Look |
| Figures | format, date as, decimals, below zero, currency | Number |
| Figures | colour by value, its seven kinds and all they ask | Colour by value |
| Figures | sort | Cells |
| Figures | a total row | Table style, Total |
| Figures | make it a chart, a linked chart | not here: a column's card makes a chart (DA3e), chosen cells with DA4g; it stays with the thing in TE4 |
| Filters | the filter row, clear, its filters filter the page | the sheet's heading row (step TE2c); the page's filters stay with the thing in TE4 |
| Tools | freeze, hide, show, group, open and shut | Rows and columns |
| Tools | a list or a tick, its values | Cells |
| Tools | find and replace | Cells, Find (the one bar of TE2f) |
| Data | download, a link to a data set | not here: the data source's own Download; a linked table is step TE5's; both stay with the thing in TE4 |
| Cells | fill, gradient, second colour; borders by side, colour, width, dash | Look (the gradient under More) |
| Cells, on the format bar | Copy the look | Look |
| Rows and columns | insert, remove, merge, split, even, width, height | Rows and columns; Merge and Split in Cells |
| Layout | margins, shrink to fit | not yet here: a sheet draws margins it was given (TE2b), its cards get the two rows with TE4 |
| Effects, Size, Arrange | the thing's own | stay with the thing in TE4 |

Checks: `tools/check-cells.mjs` part 23, `tests/test_cells.py`, the walk's block "TE3".

## A table's panel by one rule: the heading on top, tiles of an icon and a word under it (step PV1; decisions 9536 to 9546)

The owner, 23 December 2026: "I like your right panel design." "If you see the screenshot, some section heading is on the top, and the options are on the bottom. In one section, headers or text is on the left, and options are on the right.
Let's keep it consistent. Let's go with the header on the top and all options left to right on the bottom, so we can have bigger tiles with both icon and text, easy to read." "I like that with big tiles, colorful, with a clear icon and clear
explanation. Let's do that. Just keep the icon and the short text of the icon, and the header stays on the top. All the options stay at the bottom of the title, left to right." "Some tiles are too big in your right panel. Sometimes some tiles
deserve to be, and some can be small." "I'm very particular about spacing and alignment." Chosen in prompts: the icon over the word, a colour a card (taken back the same day: 9540), tables now and the rest of the app next. The brief is `docs/briefs/PV1.md`, the mock he
tried `docs/briefs/mocks/panel-options.html`. For a table's panel this takes the place of step PN1's rule (a name at the left of its control).

- **The form is the panel's (9536).** A section of `PORTAL.panel.build` says `form: "top"`, and may give `icon` (before the card's name). Its rows are the same descriptions as anywhere; `rowOf` lays a row's name
  over its control, and `measure` leaves the names out of the label column. A section that does not say it is drawn as before: a text's, a shape's, a chart's, a table's and a dashboard's panel on the slides and dashboards, and eight windows'
  rows, were compared before and after at 1440 and 390 pixels, the markup, the label column and every place alike. The card Formula takes the form where its host says so (`form`): the data source's sheet does, a slide's table not yet.
- **An option is a tile (9537).** `tiles` and `samples` stand on one grid: `--g` tiles to a row (`measure`: 3 under 304 pixels of the panel, 4 to 520, 6 to 760, then 8), each 64 high (9546), its icon or picture 24 high, a sample as high as its one or two lines, and its word on up to two
  lines. A sample keeps 8 pixels clear on each side; one that does not fit there on two lines is written as much smaller as it needs (`smaller`), never cut. What is no choice stays what it is: a text, a figure with its less and more, a font, a list, and the
  one button that carries a card's work out ("Remove 3 rows", "Set the cells", "The whole column").
- **In the middle, and lower (9546, step PV1b).** The owner, on the merged panel, 23 December 2026: "Can you position the tile and the text in the center of the tile box? It is centered above. Also, if possible, can you make the tile a little
  more compact? Either way, the content in the tile should be center-aligned and center-middle aligned." So the icon and its word are one thing in the middle of the tile, across and down, the space over it equal to the space under it within a pixel,
  with one line of words or two. This takes the place of PV1's rule that every icon stands on one line across a row. The tile was 72 high.
- **Side by side (9538).** `half` on a row gives it half the card, so two short groups share a line and their tiles stay on the grid. Where only three tiles stand in a row a half is the whole width.
- **A colour (9539).** None, the theme's colours (the very list the Colours window is given; one colour met twice stands once), then a circle that opens the one Colours window and wears the colour in force where it is none of the theme's. Where
  the chosen cells differ no circle is ringed. A circle is 28 pixels, by touch 36 with a finger's reach of 44 round it.
- **One colour (9540).** A colour a card was chosen from the mock, built and seen, and taken back by the owner the same day: "Color a card. I would like to go back to one color. Too many colors are becoming very flashy. One color is based on the
  [brand] color, which is blended well." So every icon, in a card's head and in its tiles, wears the app's accent as the theme gives it (`--acc-ink`), on a tint of itself. A red below zero, the signs of Arrows and the pictures of a table style keep the colours they stand for.
- **The words (9541).** The tile says the short word, its name in full on hover ("Holds", "Holds the words"). The short words stand with the cards' others in `templates/tcards.js`, French and Spanish beside them.
- **What changed in what a card offers (9542 to 9545).** Colour by value has a tile None, and a second press on the lit tile still takes it off (9542). Thousands apart is two tiles, Apart and Together, and Tidy's switch "Also n/a and unknown" is one
  tile (9543). What More opens in Look stands under its tile, so the tile stays where it was pressed (9544). The row kind `line` is gone from the panel: only these cards asked for it (9545).
- **Checks**: the walk's block "PV1: a table's panel by one rule" (every group of every card in five states; light, dark, French, Spanish, the panel at 640 pixels, 390 and 320 pixels), `tools/check-panel.mjs`.

## A table's panel helps: it opens the card that fits, keeps what was used lately, finds a setting (step PV2; decisions 9552 to 9559)

The owner, 23 December 2026, chosen in a prompt, all of them: "It opens what you need", "Used lately", "Find a setting". And: "Working in data is complex ... The right panel section is too congested." "How to make the user experience awesome by making the
user feel good to work?" The brief is `docs/briefs/PV2.md`, the mock he tried `docs/briefs/mocks/panel-options.html`.

- **9552, one helper for every table's panel.** `PORTAL.tguide(host)` (`templates/tguide.js`, in the script `shell-tcards`) stands between the panel's head and its cards. It holds no word, act or rule of what the cards offer. A place gives it: `id` (as the cards' ids
  begin), `sheet` (the element cells are chosen in), `cards` (the element the panel stands in), `sum` (the id of the tile that puts a total in one press), `kind()` and `lately()` (the cards' own), `formula()` (whether the one cell in hand holds a formula), `busy(kind)`
  (whether a card is in work) and `paint()`. The place puts `el` over the cards and `key` (the magnifier) in the head, calls `take(panel, sections, ctx)` when the panel is built, `chose()` when another choice was made, `hand()` when it leads the reader to a card, `paint(off)`
  with the panel's own paint and `shut()` at the end. A data source's sheet is the first place; a slide's and a dashboard's table are the next.
- **9553, what is chosen is one pure rule.** `PORTAL.cells.kind(sheet, { sel, box, cur, n, head })` answers "cols", "rows", "all", "figures", "days", "words", "sum" (one empty cell right under or beside a figure), "empty", or "" while the choice is not counted. It reads the
  counts `totals` has already and a few cells, so 250,000 rows cost what ten do. Half figures or more are figures; the heading row is words even where it holds a year; dates open Number and are called dates. "sum" is given in exactly the cells where `summed` puts a total (`tools/check-cells.mjs`, part 27).
- **9554, the card that fits opens and the others shut.** Figures and dates: Number. Words: Look. A whole column, row or sheet: Rows and columns. An empty cell by figures: Formula, with the tile Sum lit as proposed. A quiet line over the cards says why and is a `status` for a
  screen reader. It follows at the end of a choice, never while a range is dragged; by the arrow keys once they rest (450 ms). An empty cell elsewhere has no card of its own: what stands open stays. One cell that holds a formula keeps the card Formula where that is open,
  since it shows the cell's sentence; from any other card it is a figure or words. The card comes into view in one movement.
- **9555, the reader's hand wins.** A card opened or shut by hand, by a menu's line or by Find a setting, and the panel follows no more until the next kind of choice is made by the mouse or a finger. The line then goes, and its room stays, so no card moves under the hand. A card in work is
  not shut: Set all, Copy look, a part of a formula that waits for cells, a tool of Tidy as columns are chosen for it. `PORTAL.panel`'s `open(id, on)` goes the head's one way and keeps nothing; it does not shut a card that holds the focus.
- **9556, Used lately.** The last choices of look (a form, a colour, a style, bold, a side, a border, a size) as `[what, value]` in `portal.lately`, on this device, never sent: 24 kept, up to five shown, as many as one row has room for. A colour is kept by the theme's name. A size or decimals has
  one place, the last. A part of a form (a way to write a date, a money's sign) is kept with its form and used with it. Each is read against the cards' rows, so what no card offers is dropped. Lit: the chosen cells wear it. What takes a look off is not shown, and what changes the data is not kept. The quick bar (step PV5) holds the same last choice on its buttons (`quick().last` of `templates/tcards.js`): a look used in the panel is the bar's and the other way round; the bar's own keeping holds only what is no look (Merge, Sum) and where it stands.
- **9557, Find a setting reads the sections themselves.** `PORTAL.tguide.list(sections, ctx)` and `find(list, words)`: a row by its name, an option by its own, then a row's other words (`find` on the row), then its card's name; each word typed begins one of theirs, in English and the reader's
  language, accents aside. A row's `when` may carry `need` (`[[a row's key or id, the choices it waits for], ...]`) and `open` (what unfolds it). No list of settings is written anywhere.
- **9558, what cannot be done is found too**, greyed, its reason under its name ("Choose first: Fraction (Format)") and said when pressed. A setting taken opens its card, unfolds what holds it, comes into view, is lit for a moment and holds the keys.
- **9559, the other checks.** The walk's blocks about the cards themselves start with every card open, so there `PORTAL.tguide.FITS` is emptied; a context that says `cards: true` meets the panel as a reader does.

## The newer ways to write a figure, words at an angle, a cell's style in one click (step TE3b; decisions 9470 to 9483)

The owner, D-23: "On the right panel, there's a lot more to be included, for example, decimals, the number format, and accounting. A lot of things are missing. Make sure
you're considering that, and this is like an alternative to [a spreadsheet program]. And this has to be a central engine." The brief is `docs/briefs/TE3b.md`.

What the reader sees (a data source, Edit): the card Number holds twelve samples of the first chosen figure, the new ones Accounting, Text, Scientific, Fraction, Duration
and Your own; Thousands apart is a switch; a date may show its weekday, its month in full or a time with seconds. The card Look has Indent, and its Direction the two
angles. The card Cell style has six samples. The same table on a slide or a dashboard is drawn alike from this step on; its panel there comes with step TE4.

- **One list, one cleaner, one writer (9470).** `NFS` in `templates/cells.js`: `acc` (the currency's sign at the left edge, brackets below nought, a dash for nought), `text`,
  `sci` (1.23E+04), `frac` (`p` "2", "4", "8", "10", or "99": up to two digits), `dur` (26:30; `p` "s" with its seconds), `own` (`pre` and `suf`, twenty letters each). `th` 0
  says the thousands are not apart (`num`, `cur`, `acc`, `own`). `nfOf` keeps only what a kind has, so a form pressed over another keeps what the two have in common. A
  kind an older app does not know is dropped by its cleaner and the cell shows as typed. The shared store has no cleaner for a table (it stands on slides alone and is carried
  as sent), so only its copy of a look's cleaner grew, by the two angles (`tools/check-store.mjs`).
- **A figure is asked of its cell (9471).** `tnum` reads words. `tfig(cell)` reads them by the cell's form: none under Text; "26:30", "1 1/2" and "1.2E+4" are figures under their
  own forms alone, so words of a table made before never become figures by themselves. The total, the line under the sheet, colour by value, subtotals, a small line,
  a chart (`tfigs`), the file writer and the formula engine (handed `tfig` through `reads`) ask it. A sort and a filter's condition are tried on words, so they are given
  `tkey(cell)`: a mark nobody sees before words that are no figure, plain digits for a duration, a fraction and a power of ten.
- **Text (9472).** What is typed stays as typed. A cell that held a figure keeps its words. **A formula typed in such a cell is worked out and its result is words** (a spreadsheet
  program would keep the formula's letters, which surprises people): taken by the worker, for the owner's review. A formula that adds up a range, or the cell named by itself, passes over it; one that
  names the cell alone gets its words (`=B2` gives 00123).
- **Accounting (9473)** is `tacc`: [the sign, the figure, ")" or ""]. The third piece is laid unseen after a figure with no bracket, so digits stand under digits in any font.
  `PORTAL.canvas.laid` lays it in the renderer and in the sheet; a presentation file writes the sign, a tab and the figure, the tab at the cell's right edge. Read as one text
  it is "€ (1,234.50)", and `tnum` reads that back (brackets after a sign, a dash for nought), as cells copied from a spreadsheet program say it.
- **Durations and fractions (9474).** A duration is days, so the difference of two times is one and a plain 1.5 shows 36:00. Minutes are cut (26:30:59 shows 26:30), as a
  spreadsheet program does. A fraction with a fixed lower figure is not made smaller (1 4/8), as the same code shows in the file; "up to two digits" is the nearest of 1 to 99.
- **A save (9475).** The reader sees words, not forms. `readAs(s, c)`: "text" where every cell of the column (its first thousand rows) is Text, so the column names things and 00123
  stays; else a function that gives a duration, a fraction and a power of ten as plain figures in the text handed to the reader. `typed` keeps the words typed. The
  heading's icon asks the same.
- **Files (9476).** Codes written: `_("€"* #,##0.00_);…`, `@`, `0.00E+00`, `# ?/8`, `# ??/??`, `[h]:mm`, `#,##0.0" kg"`, `ddd d mmm yyyy`, `d mmmm yyyy`, `hh:mm:ss`, `0.00` for thousands not
  apart. `nfCode` reads them and what a workbook writes by itself (11, 12, 13, 42, 44, 46, 48, 49). A currency is only read where the words beside the figure are its sign, so "Runs"
  is no rand. A code with no form here is counted in `said.codes` and said in the window that brings the table in. A plain `0.00` was brought in as its rounded words
  before; it is a number with two decimals now and keeps every figure.
- **A cell's style (9477).** Title, Total, Good, Bad, Note, Input. A tint is one of the theme's colours on white, a shade the same on black; in dark the sheet brings them over by its
  own rule (`reface`), each at 4.5 to 1 or better. Nothing keeps the style's name, so nothing changes a cell later; the tile is lit while the cells wear just that.
- **Indent and angles (9478).** `ind` 0 to 4, each nine tenths of a letter's height, from the side the words begin at. `slant` says how high and wide words at half a right angle
  stand; the headings' row grows by it and is one line again after (`--gd-hh` follows the row since this step). They lean over the next cell where their own is narrow. A cell of a
  presentation file has no angle: it is written upright (`vert270`, `vert`).
- **Keys (9479).** Ctrl (Cmd) with Shift and 1, 4, 5, 3, 6, 7 and the minus; with B, I, U and 5. The digit is the key's place, so any keyboard's does. The Help has a page of them.
- **At volume (9480).** A form on a whole column is held once (`wr`): under 5,000 values passed over at 250,000 rows.
- **Not carried (9481).** Accounting with no currency (codes 41 and 43) comes in as a number with brackets, as before; a short form's code writes its decimals and not its K or M, as before.
- 9482 and 9483 are not used.
## A table on a slide and on a dashboard has the one panel (step TE4a; decisions 9490 to 9505)

The owner (23 December 2026): "One table engine ... Whenever a user draws a table, be it in a dashboard, be it in a presentation, be it in a data source,
or be it in future capabilities, it has to be one engine." "If I'm using this concept in dashboards or in slides, all of these capabilities should be
seamlessly one engine." "Don't delete the existing."

What the owner sees: a table chosen on a slide or on a dashboard shows the cards a data source's sheet shows, Look, Number, Cell style, Colour by value, Table style,
Rows and columns, Cells, Tidy and Formula: the same tiles, words, order, greying with its reason and samples. The panel's head says what is chosen with its
count ("Cells B2:C3 · 4 cells, 2 figures"; no cell: its rows by its columns). What only a table on a page has comes after them in one card, Table, then
Effects, Size and position and the thing's other cards. The right click on a cell, on a column's bar and on a row's bar offers a sheet's lines by the same
words, then the page's own. Find and replace is the one bar over the table.

- **One host for both (decision 9490).** `tbHost` (`templates/editor/tabletools.js`) is the second and third place of `PORTAL.tcards`, `PORTAL.tidy` and
  `PORTAL.findbar`, as FC1 made the table a place of `PORTAL.fcard`. It gives the table as a sheet through the one seam (`tbSheet`: `PORTAL.cells.sheet(q)`,
  kept while the rows and the table's own values stay the same, let go in `tbRoles`), what is chosen in the grid's form (`tbChosen`: `sel`, `box`, `last`,
  `cur`; a row or a column chosen whole by its bar as rows or columns), and takes an act. A dashboard's table in hand is the same thing on the same stage, so
  nothing asks the surface.
- **Every act is the engine's, laid as one step (9491).** `tbRun(a, o)` asks `PORTAL.cells.why`, then `PORTAL.cells.act`, and lays `PORTAL.cells.table(s)`
  in the table's place by `tbPut` inside one `edit()`: the rows and the table's own values (the one list `TB_KEYS` of `templates/editor/head.js`, which names
  `pc`) and nothing else, so what a thing carries beside its table (its place, its look `f`, `fd`, `ln`, `sh`, its steps and motion) is never touched. The
  columns' widths are the thing's, so `tbRun` carries them through a column put in, taken out, moved or sized. A list of acts is one step; a figure dragged in
  the panel is a burst.
- **The cards are named by rule (9492).** The one card table's row of a table is `tlook`, `tnumber`, `tcst`, `tvalue`, `tstyle`, `tlines`, `tcells` (a "t" and each
  card's own word, as `PORTAL.tcards` names it), `ttidy`, `tfc`, `table`, then `fx` and `size`. The editing screen holds no list of them (`tbSecs`); the guard
  of `tests/test_core_engine.py` (`table_cards`) fails a second card of a table's look, and a planted case proves it.
- **The card Table (9493)** holds what only a table on a page has: first the field of the cell in use (its formula or its words, typed there as in the
  cell; first until step TE4b gives the table a bar of its own), then rows and columns as figures, the cells' margins, Shrink text to fit, its corner, the filter row (Add filters, Clear all filters, Remove), "Its filters filter this
  slide" (dashboard), Make it a chart, Make a linked chart, Download and the link to a data set. Its head says its rows by its columns and what it is linked to.
  It is laid by step PV1's rule (`form: "top"`): every name over its options; Rows and Columns side by side; the corners, the filter row, Make it a chart and
  Linked chart, Download (Spreadsheet, CSV) and the link's Refresh and Unlink are tiles of an icon and a word, the whole words said on hover; the data set is the
  one button whose words are its name; the two switches stay switches, as wide as the card (`.pn-form .pn-swr`, one rule of the panel's stylesheet, with
  section 17's yes), and Margins and Corner keep the arrow that gives a changed value back: the form's row in `templates/panel.js` makes its name with the arrow
  where the row says `mark` and is found by both keys where it holds two figures (a row that says no `mark` is drawn as before; `tools/check-panel.mjs` holds
  the arrow, the keys and the switch's width, and fails without either line). A tile's id is its group's and its key
  (`ed-tb-fr-on`, `ed-tb-fl-clear`, `ed-tb-fl-off`, `ed-tb-mk-chart`, `ed-tb-mk-lchart`); Shrink text to fit is `ed-tb-shrink`.
- **No cell chosen is the whole table (9494)**, as it always was: `tbChosen` says `by: "all"`. A header row that is bold by its style keeps no Bold of its own,
  as before.
- **The head (9495)** is the cards' own answer (`tcards.said()`, `tbSaidOf`), after where the thing stands.
- **The right click (9496).** `tbMenu` is `tcards.menu()`'s lines under the names they had in this menu, then the page's own: Copy the look, the filter row,
  Clear all filters, Find and replace, Make a linked chart, Remove the table. A right click on a row's or a column's bar chooses it whole, unless it is among
  those chosen so, and opens the same menu (`templates/editor/gestures.js`); before, it let go of the table.
- **Find and replace is the one bar (9497).** `tbFindOpen` gives `PORTAL.findbar` the sheet, the cell in hand, the marks and an act; Ctrl+F and Ctrl+H with a
  cell in hand, the tile Find and the menu's line open it over the table's place. What is found is marked by `tbLay` on the screen's layer; the bar is shut for
  another table and told first, in `tbLay`, of a table changed and of another cell chosen. Replace all is one step.
- **It stands whole beside the right panel (step WO1, F561, decision 10109).** `fbPut` (`templates/editor/tables.js`) puts it over the table, else under it, inside the room the panel leaves (`E.cover`) and over its sheet on a phone
  (`E.sheet`), wherever the table stands; its arrow lets it grow where it is, unless that would take it out of the room. The press of F561, the walk's block PN1.
- **With a filter on (9498)** what is done touches the rows that show, as in a sheet (decision 9414). `PORTAL.cells.totals` no longer fails where a filter
  leaves no row of the chosen cells showing (one line of `templates/cells.js`).
- **Held to what the old cards did (9499).** Before any of them was deleted, each was pressed by its own code on the corpus of step TE1b and written down:
  `tests/table-acts-before.json`, 406 presses of 29 kinds, each with the table before and after (`node tools/table-acts.mjs --record` reads the old code
  from the commit before this step). `tools/check-cells.mjs` part 16 holds the engine's acts to it (308 acts of 22 kinds) and part 28 the cards pressed over
  the new host: 353 presses give the very table; 53 are no longer the same press, each for one of ten reasons the check names.
- **What differs, by design (9500).** Total row puts a row of its own under the last one that holds something, saying "Total" in its first cell (9446),
  where the old switch dressed the last row. The pen starts in the grey of a table's own lines. A mark's arrow and the chip "As the style has it" are gone:
  None, Auto, the lit tile pressed again and Clear look give a value back. What cannot be done is a greyed tile with its reason, said on a tap, where the old
  card acted and then said so. Decimals pressed on figures as typed make them numbers (9443). A row or a column put in becomes the cell in use. The row of a
  list's values stands only where the columns chosen hold a list. The card that builds a formula is named Formula, as on a sheet.
- **A sort keeps the cell in use with its row (9501)**: `tbSort` looks where that very row stands after the engine's sort; with two rows alike the cell
  in use stays where it is. The editing screen asks no rule of order itself.
- **A paste is one run of acts (9502).** `tbPaste` reads the text by `tsvRead` (cells in quotes), puts in the rows and columns it needs and writes the cells
  as one step; the engine's own paste does not read quotes.
- **Deleted (9503)**: see the table below. The old cards' words that nothing says any more left `templates/shell/languages.js` (72 entries), their styles
  `templates/shell.css`. The page before the first screen is 6.5 KB lighter than main's as it stood (6,258.9 to 6,252.5 KB; ceiling 6,430), the editing screen's script about 33 KB lighter (881 to 848 KB when the step began).
- **One ceiling raised, with its reason** (`tools/perf/budgets.json`, as its rule asks): `slide.addTable` may call 165,000 functions where it was 140,000. A table
  added on a slide now builds and paints the one set of cards in step PV1's form, Look and Number open: about a hundred tiles and the chosen figure written
  in twelve forms as samples, each the act itself on one cell (9443). Measured 155,910; `main` with the screen's own cards 116,416; every other step of the
  budgets reads as on `main`. The cause was mended as far as it is small: a sample of a row that does not show (Fraction as, Duration as, Date as) is no
  longer asked (`templates/tcards.js`; 28 samples a paint were 12, and 164,525 calls 155,910; `tools/check-cells.mjs` part 28 counts them).
- **The choosing, the typing and the drags on the stage stay (9504)** until step TE4b: `tbPick`, the fill handle, the grips, the lines, the keys.
- **Left for a step of its own, TE4a2 (9505)**: the heading's filter list as the one list (`filterList` of `templates/grid.js`; a slide's table keeps
  `PORTAL.canvas.tfMenu`), and a figure typed in a table made from now on standing at the right by a mark on the table.

| The old card or act | Where it went |
|---|---|
| Table: rows, columns, corner | the card Table |
| Formula (`tfm`): the field of the cell in use | the card Table's field; the card that builds a formula (`tfc`) is named Formula |
| Style: the gallery, the six switches (`tbGallery`, `tbThumb`, `TB_SW`) | Table style: the styles drawn by `draws`, the parts of the table as tiles |
| Style: borders, the pen (`tbEdge`, `tbPen`) | Look: Borders unfolds All, Outside, Inside, None and the four sides, the line's colour, width and dashes |
| Typography and Paragraph (`tbFget`, `tbFset`, `tbFont0`, `tbFig`, `TB_TYPO`) | Look; weight, case, line height, direction, bullets and a gradient under More |
| Figures: format, decimals, the money's sign, below zero, a date's form (`tbKeys`) | Number, with samples |
| Figures: colour by value (`tbCvCols`, `tbCvMap`, `tbCvNow`, `tbCvSet`, `tbCvVal`) | Colour by value |
| Figures: sort, totals (`tbTotals`) | Cells: A to Z, Z to A; Table style: Total |
| Figures: Make it a chart, Make a linked chart | the card Table |
| Filters: Add filters, Clear all filters, Remove, its filters filter the page | the card Table; the heading's button and menu stay |
| Tools: freeze, hide, show, group (`tbHide`, `tbShow`, `tbHidWords`, `tbGroup`) | Rows and columns |
| Tools: a list or a tick (`tbDvList`, `tbDvRule`, `tbDvSet`) | Cells |
| Tools: find and replace (`tbFindRows`, `tbFindNext`, `tbReplace`, `.ed-find`) | the one bar, `PORTAL.findbar` |
| Data: download, the link to a data set | the card Table |
| Cells: fill, gradient, borders by side; Copy the look (`tbLook`, `tbTargets`) | Look |
| Rows and columns: insert, remove, move, merge, split, even (`tbAct`, `tbCan`, `tbInsRow`, `tbInsCol`, `tbDelRow`, `tbDelCol`, `tbMoveRow`, `tbMoveCol`, `tbMerge`, `tbEven`) | the engine's acts through `tbRun`: Rows and columns; Merge and Split in Cells |
| Layout: margins, Shrink text to fit | the card Table |
| `tbGet` and `tbSet` for all of these | the cards' own `get` and `set`; `tbGet` and `tbSet` keep the card Table's rows and hand the rest on by its key |
| 37 icons of `TB_IC` | the cards' own icons |

Checks: `tools/check-cells.mjs` parts 16 and 28, `tests/test_cells.py`, `tests/test_core_engine.py`, the walk's block "TE4a", and the older blocks brought to
the new cards (S13a to S13c, N15a to N15f, TE1d, FC1, U3b, U3c).

## Find and replace on the sheet (step TE2f; decisions 9378 to 9383)

The owner, 23 December 2026 (D-28): "In edit mode, I need an option to Ctrl+F, search, and edit, like [a spreadsheet program] provides you ... search,
and edit based on a word, or that flexibility to play with data is a key." The brief is `docs/briefs/TE2f.md`.

- **One slim bar over the sheet, never a window over it (decision 9378).** Ctrl+F (Cmd on a Mac) or the search icon at the end of the formula bar's row
  opens it; Ctrl+H opens it with its replace part. Find: every cell that holds the words is marked as they are typed, the first one from the
  cell in hand is chosen and brought into view, "3 of 128"; it is cells that are counted, as on a slide. Enter goes on and Shift+Enter back,
  round the sheet; Escape shuts the bar and gives the cell in hand the keys. Replace changes this one and goes on (with the cell in hand none of
  them, it goes to the next first); Replace all changes every one. Enter in the second field is Replace, Ctrl+Enter Replace all, and after a
  replace Ctrl+Z in the bar undoes the replace. Behind one icon, lit while one is on: Match capitals, The whole cell, Only the chosen cells, Look
  in formulas, on the app's one list of things to tick (`PORTAL.ticks`); with no range chosen its line stands greyed and says why. None said, the search looks in what a cell shows; Look in formulas, in what is typed in it. Only the chosen cells takes the
  range chosen when the bar opened or since, and a dashed line shows it, because what is found is chosen in its turn. On a phone the bar is one
  row with its replace row under it.
- **The bar is every table's (decision 9379).** `PORTAL.findbar(o)` (`templates/findbar.js`) names no data source: it asks its place for the sheet as a
  value of `PORTAL.cells`, the cell in hand, what is chosen, a cell chosen without taking the keys (`choose`), the marks (`marks`), one act
  and a sheet several acts made (`became`). A slide's table keeps the rows of its panel (`tbFindRows`) until step TE4 gives it this bar. It
  stands in a script of its own after the shell (`shell-findbar`), so the start does not wait for it. Its look is in
  `templates/styles/gridedit.css` with the prefix `gf`: `fb-` belongs to the home's band.
- **What is found is read in runs and kept (decision 9380).** `PORTAL.cells.seek(s, w, o, was)` finds what `find` finds, a band at a time from the row of the
  cell in hand on, about 12 ms and then the page's turn. The rows a column of a band holds it in are kept with that very list, as the totals'
  figures are: after one replacement 256 cells are read again, never the sheet; a formula's column is read again when a result of it is
  forgotten. Every change of the sheet is followed at once, so a replace never works on places of the sheet before it. Measured at 250,000 by 50:
  3,389,528 cells found in 2.1 s and 237,726 in 0.6 s; every one of these replaced in 1.1 s; the longest task 83 ms.
- **The marks are few (decision 9381).** Drawn in the tint's layer for the rows in view alone, asked again at a scroll; cells beside each other are one
  mark, and runs of the same width under each other too. The cell in hand keeps its own ground and frame.
- **Replace all is one step of Undo, and says what stayed (decision 9382).** A band at a time (`replace` with its `cells`), then laid as one act. "128
  replaced." and, in words, how many show a formula's result and how many are written by their format: these stay as they are. A sheet
  changed while it runs is left alone and the bar says so. `tmatch` has one more choice, `cell` (the whole cell), for a table and a sheet alike.
- **Whose Ctrl+F it is (decision 9383).** In Edit it is taken while the sheet, the formula bar or the bar has the keys; elsewhere the browser's own opens. In
  the page's view it puts the caret in Search these rows with the words chosen on the page, while no other field, window or menu has the keys.
- **Held by** `tools/check-cells.mjs` part 19 and the walk's block "TE2f".

**Where it meets what a sheet draws (decisions 9380 and 9381, grown by step TE2b).** The coordinator, 23 December 2026: a cell found "is marked and chosen where the sheet has
merges, hidden rows, a shut group and frozen rows (a hit in a hidden row: say what happens, choose the calmest)".
- **Found is what is drawn.** With Look in formulas off, `seek` finds what `draws` writes in a cell: money, a day, and the total a last row
  works out in an empty cell, which asks its whole column and is therefore read after the cells, in
  runs of its own (`rest`): at 250,000 rows by 50 columns the count stands after 0.3 to 0.7 s and the hits in totals join it within about 6 s, the first time alone. A replace counts such a total with the formulas' results. A
  tick is a box, not a word; a group's own line holds no cell, so its name and subtotals are not found.
- **Where nothing shows, it is counted and left.** A hidden row or column, a row a filter leaves out, a shut group: what the reader put away stays
  away. The bar says "2 more are hidden." after what it replaced (`hidden()` of `seek`), the arrows pass over them and Replace all leaves them as they are; shown again, they are found.
  Opening the group or the row by itself was not chosen: a search would then change how the sheet stands.
- **The marks** follow the lines as they are drawn (never over a group's own line), take a merged cell whole, also where it begins out of view, and stand in the column
  that stays. A mark is a light tint (14 in 100) with a ring in the warning colour and one in the panel's inside it, so it is seen on a fill of
  any colour and the words under it are read.

## Groups that fold with + and − (step GR1; decisions 9824 to 9831)

The owner, 24 December 2026: "I realized we haven't built into data source cells the concept of the plus button, expand, and hide." Then: "Build the groups". Kept small on purpose ("I don't want to overcomplicate our studio").

- **Values, never a hidden line (9824).** `og` of a sheet: rows `{ l: [[first, last, folded]], g }`, kept as they stood and read through the inserts and deletes since, as merged cells are; columns `[[their own numbers, folded]]`. It is kept in `sheet.tb.og` (rows by place, columns by the places of theirs). One stands in another, never across it; two of one depth that touch are one, or both signs would stand on one line; seven deep at the most; a merged cell stands whole in it or not at all; never the headings, never every column. `tieTidy` is the one cleaner.
- **A row put in grows it, one taken out shrinks it, the last takes it away (9825)**; moved, a whole group goes along, and a line leaves or joins it where it is dropped (`tieMoved`: known in the act, where it is said which lines were taken hold of).
- **A fold leaves lines out of what is drawn (9826)**: `plan(s)` for rows, `columns(s)` for columns (`columns(s, true)`: which are not hidden, for Save, "N columns hidden" and the double line). `plan(s).rows` still names every row, so totals, a colour by value, formulas, filters, copies and files count them. Opening a group never shows a row hidden by hand.
- **Drawn by the one grid (9827)**: a lane a depth beside the numbers and over the letters, 18 wide, 30 by touch; the sign on the line after the group, so it does not move when pressed; where no line follows, on the line before, half as high where two meet. The room (`NW`, `--gd-tw`, `--gd-th`) is there only where a group is. What stands at a line is found by halving, for that line alone.
- **Where it is pressed (9828)**: the card Rows and columns, Group: Chosen lines and Ungroup, and Every group: By column, Open all, Shut all; the right click on numbers or letters; Alt, Shift and an arrow; the quick bar's list. Cells alone: it asks rows or columns. By column and groups by hand do not stand at once: the second press takes the other off, one step of Undo.
- **In the view (9829)** a sign works without Edit and is kept by `pages.fold`, which writes the folded state alone. Sorted, filtered or searched there, the groups of rows stand aside (the rows stand in another order); those of columns stay. A sort in Edit is refused in words.
- **What is found in a fold opens it (9830)**, and so does any cell led to (`tieShow`); it is said.
- **A newer file (9831)** keeps the groups of columns by their headings; those of rows go with the older rows, and it is said. A file's own groups come with step WB1.
- **Pressed by hand by a reviewer who did not build it (the points F57 to F64)**: what was chosen and goes out of sight whole, by whatever act, gives way to the cell that shows (`fixed`, `shown1`), so the frame, the panel, a copy and Delete mean one cell; a line moved one step goes past a closed group and past what is hidden (`stepTo`), in the panel, a column's card and the view; the line a pressed sign stands on is where it was after the fold (`held`), also beside a group longer than the window; a column moved in the view joins or leaves a group by the act Edit uses and it is kept (`tiesMoved`, `pages.fold` with `all`), Undo gives both back; the layer of the headings' frames stands under the lanes (`--gd-th`); a newer file by Add lays its rows under the sheet that stands (`stood` of the reader's `add`, `pgGrows`, `pgGrown`), so groups, hidden rows and looks stay, and nothing is said to be lost.
- **SUBTOTAL with 101 to 111 leaves a folded group out**, as it leaves rows hidden by hand (a workbook's figure stays the file's figure); every other sum counts it.
- **As many lanes as groups stand deep**: the last of the levels stands over the numbers and the letters. **One column always shows**: the last beside a closed group is not hidden, and a group of every column that shows does not close; both say why.
- **For a table on a slide or a dashboard**: its values would hold `og` (the canvas's cleaner of a table), its drawing (`tview`, the renderer) leave folded lines out and draw the line and the sign, and a press in the show turn them; a slide has no numbers or letters to stand beside, so the room is a question of its own.
- **Checks**: `tools/check-cells.mjs` ("GR1"; 250,000 rows with 5,000 groups in three depths), the walk's block "GR1", the point D55 (`node tools/points.js D55`).

## The right click holds what people use every day (step RC1; decisions 9688 to 9695)

The owner, 23 December 2026: "Do we have this right-click number? For most of the options on the right panel, at least the most important ones that are used every day by users, we should make sure we have it."

- **One list, read from the cards (9688).** `PORTAL.tcards` `menu(more)` says which rows of the cards stand in the right click and in which order; the words, icons, samples, keys and acts are the rows' own (`rowsAll`, `ACTS`, `quick()`), as the quick bar's are. A data source's sheet (`sheetMenu0`) and a page's table (`tbMenu`) ask the same function and hand in only what they alone have (`more`: `insert`, `look`, `sort`, `formula`, `size`, `own`, `card`, `brush`, `keys`).
- **Twelve lines at most at the first level (9689)**, for cells, a heading, rows, columns and the corner. What the brief named beyond twelve stands a level down: A list and A tick under Insert, Merge under Look, Clear under Delete (whole rows: a line of its own; whole columns: under This column), Hide a line of its own. On a column and a heading Formula stands under This column too (on a page's table under Table).
- **Never greyed where it never applies (9690)**: such a line is left out (no sort on a row, no merge in a file's rows, no value to filter by on a heading); what cannot be done now is greyed and says why on hover and on a press. A line whose tile a card greys is greyed by the same words (`held`), so a source in use, which takes looks alone (step OE1), says so on every line that would change its data. With Admin Control's switch Table off the lines that dress cells go (Number, Format cells, the rows of Look, Clear the look, Clear all of it); Merge, Copy the look and the quick bar's switch stay under Look, as they stood before.
- **A second level is the one menu's (9691)**: a line's `rows` (`templates/menu.js`; `second`, `rests`, `M.side`): beside the line, at the left where the right has no room, under it on a phone; a mouse that rests on it, a press, Right and Enter open it; Left and Escape go back to the line, and so does a finger's second tap on it; a line pressed in it shuts them all. `letters`: a letter jumps. `cells`: small keys side by side (the theme's circles).
- **One decimal fewer never adds one (9692)**: where no number of decimals is set it counts from what the figure shows (`fewer` of the row Decimals), for the menu, the quick bar and the panel's minus alike; one more starts at two as before.
- **Only this value, Not this value (9692)**: the act `filter` with the words of the cell in hand; Not takes it out of those ticked, so one follows another. On a column that has a filter of another kind Not says so and does nothing.
- **A form by its code (9693)**: under Your own; `PORTAL.canvas.nfCode(code, true)` reads it as a file's cell is read and names in `lost` the part no form here has (a condition, a colour but red below zero, noughts put before, a denominator, AM and PM, words the form does not hold, a way of its own for nought). A file's cell is read as it was (`lost: 1`, quietly less). Shown on the cell's own figure with nothing of its present form; kept as the form.
- **The words offered while one types (9694)** are switched under Insert (`PORTAL.grid.guesses`), on this device.
- **Not here (9695)**: rows held up to a line below the headings (point D53, step 10); a page's table has no Format cells line, its panel stands beside it.
- **Checks**: `tools/check-menu.mjs`, `tools/check-cells.mjs` ("RC1"), the walk's block "RC1" (every line against its tile by a real mouse, the others against answers worked out beforehand), TE4a (the same lines on a slide and a dashboard; what the menu held before it had levels, line by line, with the switch Table on and off), the point D127.

## The one heading row, sorting and filtering in the sheet (step TE2c; decisions 9410 to 9421)

The owner, 23 December 2026 (D-24, second part): "I like the data source view. Just add a header and row count. I like the way the header row is displayed
with the filter button with an icon. Keep that. The same should be available in edit mode." On the heading's look (D-25): "No, let's keep it as of today with
the tinted option." The brief is `docs/briefs/TE2c.md`.

What the owner sees (a data source, Edit): row 1 is the view's heading row, under the letters and beside the number 1; the arrow sorts, the button filters by
the list the view has; rows left out are not drawn and the numbers that stay jump, in the accent colour; a line over the sheet says each filter as a chip with
its cross, "118 of 250 rows", and once that the charts still count every row.

- **One heading cell (decision 9410).** `headCell` and `headSet` in `templates/grid.js`: the kind's icon, the name, the arrow, the button. The view and the sheet
  call the same two; only the name's element is the place's own (the view's button that opens the column's card, the field the heading is typed in). Its look is
  the view's, written once (`.gd-hd`, `.gd-k`, `.gd-so`, `.gd-f` of `templates/styles/portal.css`); the sheet's row is as high as the view's (a control and its
  line, 45 by touch), and a column with no width of its own is wide enough for its name with the icon and the two buttons. A heading
  of the reader's own source is never translated, in the view as in Edit (`mine` of the grid's description): before, French read "Part" over a column named Share. A column
  with nothing under its heading (`PORTAL.cells.bare`, kept a band) has no icon and none of the two buttons until it holds something, but where its own filter is on.
- **What a column is (decision 9411).** By the column's own number (`colId`): the kind the record has for the heading it stood under as the sheet was opened, so
  it stays when the heading is typed over or the column moved. A column put in since is asked of the reader's own rule, `PORTAL.ingest.page.kindOf` (`colKind`,
  taken word for word out of `anyRead`, which asks it too), over its first thousand rows, once, and again only when that column changed; so is a column of the
  record's whose words are no longer what they were: figures or months typed over with words, and words typed over with figures (as Save reads them), while a column
  of digits that was a grouping when the sheet was opened stays one. In a column of figures
  a cell that reads as a figure stands at the right, as in the view (`figured`, the class `gd-nr`); where words stand by hand wins, and a table style of the sheet's own keeps its own rule.
- **The arrow (decision 9412).** One act, `sort` with `head: 1` (the first row is the headings, though no header row is switched on): the smallest first, then the
  largest. Which column the rows were last put in order by goes along with the sheet, Undo included, and the arrow shows it only while `stood(s, c, down)` says the
  rows that show still stand so: read a band at a time and kept with the band's list, by the two halves of the one order (`PORTAL.canvas.order` `rank`, `apart`). What it did is
  said as the column is: "A to Z", "the smallest first", "the oldest first".
- **A filter is marked, never worked out again under the reader's hand (decision 9413).** As a filter is pressed each row it leaves out gets a mark on its band
  (`x`). A row put in, taken out, moved or sorted goes with its mark; a cell typed moves no line. "Apply again" in the list (`{ k: "filter", again: 1 }`) looks at
  the rows as they stand. A sheet read in is marked once. Until this step the lines were worked out anew after a key in a filter's column. Where the cell in hand
  is left out, the hand moves to a row that shows and the place is told once (`fix`, `MOVED`), so the panel and the bar name the same cell; so after Undo, a cross and
  "Apply again".
- **What is done with a filter on touches the rows that show, and only those (decision 9414).** `runs(s)` is the one place every act asks: the rows that show as runs,
  made once a filter; null where no filter acts. A set, a colour, a look, a format, borders, clear, fill, copy, paste, delete, heights, replace, the six tidies, the
  words given to the clipboard and the line of sums ask it. A fill, a copy and a paste run on over the rows that show as if no other stood between them. A border runs
  round them. `tools/check-cells.mjs` part 21 holds twenty-four acts against the same act on a sheet of those rows alone. A row hidden by hand is left alone too
  while a filter is on; with none it is as before.
- **A sort puts every row in order, those left out too (decision 9415)**, as on a slide's table: those that show stand sorted, and the sheet still does once the filter
  is lifted.
- **What cannot be done says why (decision 9416).** A row with a cell merged across rows is neither sorted nor filtered; with a filter on, cells across rows are not
  merged, and a move (rows dragged, a range cut or dragged) with rows left out among them is not made.
- **One form of a filter is kept, the table's (decision 9417)**: `{ c, k, ... }` (`flOf`), with a slide's table and with a sheet. It gained what the view's list can say:
  `bt` with one end open (at least, at most) and `mo`, from a month to a month. The grid's form (`{ in }`, `{ min, max }`, `{ from, to }`) is how the one list speaks
  and what a file's rows hold for the visit; `PORTAL.cells.filterOf` reads it into the table's and `filterAs` gives it back. TE2d, where a file's rows become the sheet,
  leaves the table's alone.
- **A sheet with no header row's look keeps it so (decision 9418).** `fr: 2` says that the first row is the headings by its place: a filter then switches on no header
  row, so the sheet is not dressed as a table; the last filter lifted, nothing is left of it. A slide's filter row stays `fr: 1` with `head: 1`.
- **One list (decision 9419).** `filterList` in `templates/grid.js` makes what `PORTAL.ticks` takes, for the view and the sheet: values with their counts and a search,
  the two ends of a figure (typed in per cent in a column of per cents) or of a month. A column whose words are not nine in ten what it is shows ticks. A filter from a
  slide's table the list has no field for (more than, less than, the largest) is said over it. The ticks of one sitting are one step of Undo; Alt and the arrow down
  on a heading opens it, as on a slide's table.
- **The theme's Header option (decision 9420).** The page takes the tint alone of the default theme (`PORTAL.smallChart.heading`, `--dt-head` by `PORTAL.dlook.vars`, as a
  dashboard's table reads it): Tinted with the theme's tint, or Plain, today's grey; the view and the sheet alike, no value of its own in a stylesheet. A sheet with a
  table style of its own keeps that style's heading, its icon and buttons in its words' colour.
- **A filter is the sheet's, no search field in Edit (decision 9421).** It is kept in the record's `sheet.tb` (`fr`, `fl`), no migration; no chart, count or save leaves a
  row out for it. Ctrl+F looks for words (TE2f) and only counts what is left out.

**Mended on the way**: a heading merged across columns, and a merged cell in the column that stays, stood under the table's own cells since TE2b (a layer that stays is
a stacking ground of its own), so they could not be seen.

**Volume**, at 250,000 rows by 50 columns with every other row left out (the most runs there can be), one run in Node: a filter pressed reads its column once and marks
each row once (375,020 values); a colour on a whole column 0.08 s, a fill down it 0.03 s, ten columns cleared 0.09 s, 62,500 rows deleted 0.1 s, a border round a column
0.2 s, a column copied 0.05 s; a key in the filter's column visits 1,284 values. A look on half of the rows of a column is an object for each of them (125,000 a column),
since a column holds one look for all of its rows; nothing else makes one a cell.

**Limits.** The editing screen of slides and dashboards still changes every row chosen with a filter on, until its table asks these rules (TE4), and its filter menu has
no field for a month's ends or for one end alone. The page's view does not show a filter kept with the sheet (TE2d). A heading merged across the edge of the column that
stays shows its buttons only in the part under the mouse there is room for; its filter opens by Alt and the arrow down.

## A data source's view and its edit are one sheet (step TE2d; decisions 9422 to 9435)

Built on 23 December 2026 (branch `claude/da-te2d`, brief `docs/briefs/TE2d.md`), the step the drawing steps were made for. The owner (D-24): "For
me, data source view and edit cells view should be the same. Currently, whatever changes I make in edit view are not visible in data source view.
At any given time, it has to be the same view. Just in edit cells, the user can edit the cells ... Make data source view the same as edit cell
view. Do not create two engines; it should be one. Just in edit mode, the user can edit the cells. Simple."

- **A data source's page draws its rows by the one sheet, always (9422)**: `PORTAL.grid(host, { mode: "read" | "edit", sheet, … })`, `sheetEdit` of
  `templates/gridsheet.js`, for a file of any size, a typed table and a source of the portal's own alike: letters, numbers, the corner, the heading row,
  every look, a formula's result. The page makes its sheet in one place (`draw` of `templates/views/data.js`; the element is `#ds-fig-grid` in both, in
  `#ds-grid` while it is read and in `#ds-edit` while its cells are typed in). Never a second drawing of a data source's rows (`tests/test_sheetface.py`).
- **Edit adds and moves nothing (9423)**: the cells can be typed in, the formula bar stands in the search's very place, the acts that change stand
  under the sheet. Going in and coming out (Save and Cancel) the sheet is found where it stood: the row at its top with its offset, the scroll
  sideways, the cell in hand, by the rows and the columns' keys (`placeOf`, `placeIn`, the grid's `place` and `put`), also from a view that is sorted
  or filtered; the reader's own order is kept beside it and stands again as Edit is left (`keepAs`, `backAs`). What was said after a save stands under
  the sheet, so it pushes nothing down.
- **How a record becomes the sheet is one pure rule, `PORTAL.sheetface` (`templates/sheetface.js`) (9424)**: values in, values out; it gives the sheet
  with the looks laid on it, the reader's order, what a filter offers, the line of totals, and what of the sheet a save keeps. A file's rows are a
  sheet whose cells are read as they are asked (`PORTAL.cells.lazy`, a band of a column at a time from the record's own lists), so nothing is copied
  as the page opens; a cell shows word for word what the view wrote before. A typed table, and a file edited by hand, is the sheet the source keeps.
  The profile, the checks, the order and the line of totals go on reading the record's lists.
- **What is worked out is a column of the sheet that is not typed in (9425)**: the reader's own columns and the joined ones stand after the sheet's own,
  quieter; an act leaves them out and says "This column is worked out from the others: it is changed in its card." (`ro` of a sheet, `PORTAL.cells.isOwn`,
  `plus`, `less`); a save never keeps one. They follow a cell typed over once it is saved.
- **The reader's own order moves nothing (9426)**: a search, a sort, a column's filter and the rows a check shows are the grid's state (`state`: columns
  by their number), worked out by the place (`order`) and drawn as a sheet of those rows (`PORTAL.cells.picked`), so choosing, adding up and copying are
  the sheet's own on them; the row numbers stay the rows' own, in the accent's colour while they do not follow each other. A total row, a title and an
  empty line of a typed table show at rest and are left out as soon as an order is asked, as the record leaves them out. Where a cell is merged over
  several rows no order can be asked, and the note says why.
- **A filter kept with the sheet begins the reader's own state (9427)**: it shows with its chip; lifted, it is lifted for the visit and what is kept stays.
- **The two looks are read as one (9428)**: the look of a file's table (`look` of the record: order, hidden, widths, held, rows) and what the sheet itself
  says of its columns (one hidden, the first that stays) are one look for the drawing (`F.look`), laid on the sheet as it is drawn
  (`PORTAL.cells.laid`); each is kept where it was, no migration. As a file's sheet is saved its look is read off it again by the columns' keys, and a
  renamed column goes back under the name its file gives it, so a newer file still finds everything (`F.kept`).
- **In the view cells are chosen as in Edit (9429)**: ranges, several ranges, letters, numbers, the corner, the keys; the line under the sheet adds them up;
  Ctrl+C copies them. Typing, a paste, F2 and Delete change nothing and say so in the quiet line ("Press Edit to change the cells.", or why this source
  cannot be edited). The first cell is in hand with no frame until the reader chooses (`gd-calm`).
- **A heading is its column's, as its letter is (9430)**: pressed, the column is chosen and its card opens in the right panel; pressed again, or Escape, the
  card shuts and the column stays chosen; a sort keeps it chosen. A column is moved by its letter once it is chosen, sized by its letter's edge, in
  the view and in Edit alike; in the view each is a step of the look's Undo.
- **A column's card stands in the view and in Edit alike (9431)**: one maker, `cardOf`. In Edit it stands in the sheet's panel beside the cells' cards, one
  press apart (the rail "Cells | Column", `#ds-way`, only while one column is chosen); it opens on the card where the card stood as Edit was pressed, else
  on the cells. There what changes the record, shows rows alone or leads away is greyed with "Save or cancel the changes first."; the look acts on the
  sheet; once something was changed a line says the facts are of the data as it was saved. A link in it never lets typed cells go.
- **The line of totals is the sheet's last line (9432)**, held at its foot: what the record adds up, for the rows that show; while the cells are typed in it
  follows them a moment after the last key, reading only the columns that changed (`PORTAL.cells.sameColumn`).
- **Volume (9433)**: 250,000 rows by 50 columns open, scroll, sort and are searched with the counts they had (budgets `data.*`), the sheet's own counts
  beside them (`sheetRows`: only the rows in view are elements). Past the browser's tallest element the scroll is scaled, so the last row is reached
  in the sheet too, typed in or read. The measures: "Volume and speed, measured".
- **The read drawing is a dashboard's lines window's alone (9434)**: what only a data source's page used of it is deleted from `templates/grid.js` and its
  stylesheet (the look, held columns, a heading that opens a card, a column lit, the checks' bands, rows a check names, sized heads). It stays for the
  window The lines behind (`openLines`), which a downloaded file carries too, where the table engine's sheet is not; and the small typed table stays for
  a slide's figures (Bring your figures' Type in left the code with step NE1): both move with step TE4.
- **The sheet's drawing is read after the shell (9435)**: `sheetEdit` stands in a file of its own, `templates/gridsheet.js` (`PORTAL.grid.sheet`), in the one script
  `shell-tcards` with the rule that makes the sheet and the panel's cards, since the first screen needs none of them; a data source's page opened before it has come says
  "Reading its rows…" and draws once. What it shares with the other drawings (the heading cell, a filter's list, an edge dragged, the rows in view, a cell's field) it asks
  of `PORTAL.grid.kit`, never a second one. The script has no `data-part`, so no downloaded file carries it (nothing in a file draws a sheet; with it a slide's file threw as it opened,
  the review of the step). The page before the first screen: 6,418 KB before the step, 6,372 after, the ceiling 6,430.
- **A press acts where it was made** (the review of the step): the page is wider without a card, so a card never goes while a press is on its way. A tool of the page acts first
  (`toolsFirst` of `templates/views/data.js`): Edit takes the column's card along, About and Checks change the card themselves, any other shuts it as it begins; a cell or a letter
  pressed is chosen where it stood, and the choice shuts the card. Pressed elsewhere, the card goes at once, as before.
- **A panel takes room from the sheet, never the column it is about**: as a card or the panel opens, the sheet scrolls sideways just enough that the column in hand stays in view, in
  the view and in Edit (`near`).
- **What is said in the quiet line of the view goes at the reader's next act** (a press in the sheet, a cell chosen by a key, a sort, a filter, a search; `once`, `hush`).
- **What a column answers is asked once a column, never a cell** (the review of the step): its kind in the view (`kindAt`), the app's currency signs (`moneySigns`), a band of a
  file's column read down the record's own list (`run` of `PORTAL.cells.lazy`). Five screens of rows by 12 columns scrolled: 159,791 calls of the page before, 78,563 after (the budget `data.scroll`).
- **A scroll makes only the rows that come into view** (`rowsOf` of `templates/grid.js`, for every drawing of rows): those that stay are the elements they were (before, every row in
  view and twelve on each side was made again at each step). A jump past every row that stands, and rows drawn anew (a sort, a search), draw those in view and two on each side at once, the spare ones a moment later.
  Measured on a quiet page of 250,000 rows by 12 columns, 100 points of scroll a frame: style, layout and script together 344 ms before the step, 285 after, no frame lost.
- **The whole table's totals are added up once**: a search or a filter that is cleared shows them again at once (`F.foot` of `PORTAL.sheetface`).
- **A cell whose other source is gone says so in the view as in Edit** (step FS2's mark, `gd-aw`), in an order of the reader's own too: the reason is read from the sheet itself,
  since the rows a view lets through hold a formula's result alone.

## The quick bar at the cells (step PV5; decisions 9574 to 9579)

The owner, 23 December 2026: "Quick bar is good. I would say a very small floating icon where you can minimize it into a small icon or bring that quick bar back. Try to
give quick bar options that are most regularly used ... so it's friendly for the user." "Can you make the quick bar customizable, where the user can decide what they want
to have in the quick bar ... Not all users may want to have the same quick bar options. Also, when an option has more than one (for example, left, right, [centre]), in the
quick bar, show the dropdown so that, on the icon on the right side, there is a small dropdown, and then it shows multiple options." "Whatever the right panel offers should
be part of that list in the quick bar, so the user can choose." "The floating quick bar has to be movable. The user should be able to drag and position it anywhere on the
screen so that it does not annoy him ... For that minimize icon, make it an X cross. Once the quick bar is minimized to an icon, can you change it to an interesting icon,
not just a symbol?" The mock he tried: `docs/briefs/mocks/panel-options.html`.

- **Read from the cards, never written a second time (decision 9574).** `PORTAL.quickbar(host)`, `templates/quickbar.js`, in the script `shell-tcards`. It walks the
  sections the panel is built from (`secs()` of `PORTAL.tcards`, then Tidy's tools and the Formula card's own sentences) once, as the bar is first drawn, and makes an entry a
  tile: an act or a switch is a button; a choice of several (Align, Borders, a table style) one entry; each number form one; a figure (Size, Decimals, Row height) one entry of
  two buttons; a colour one; a field that is typed in opens the panel at it. Its act, its reason when greyed, what is lit and its word are the row's. What only unfolds a card
  is not offered, but what it unfolds is. `quick()` of `PORTAL.tcards` says the little the rows cannot: Merge and centre, Merge and Split as one button; Sum, Average, Count,
  Largest and Smallest as one (step FN1's acts); a short sign where a sample is too long; the keys. A row that does not apply is greyed.
- **Merge and centre** is an act of the cards (`mergec`): the merge and Centre, one step of Undo.
- **Where it stands (9575).** In the mock there is an empty strip between the formula bar and the letters. The sheet has none since step TE2d, whose rule is that nothing moves
  into Edit, and a bar over the letters would keep them from being pressed. So it stands over the formula bar's line, its left edge in line with the chosen cells, kept between
  the sheet's two edges and off the page's name and Edit. Where fewer than 360 points are left beside them (390 px with a mouse) it begins small; opened by the reader
  it stays open (`min: 0`), over what is there, until it is moved or made small. The place comes from `x()` of the sheet (the widths it is laid with and its scroll);
  the page is measured only when the sheet's size, the window or the page's scroll changes.
- **It floats (9576).** Dragged by its dots it stays where it was put, whatever is chosen next, and is drawn back inside a window made smaller without forgetting its place. Its
  cross makes it small. Until step ER1 that was one round icon that floated and was dragged too. The owner, 23 December 2026: "Toolbar, floating toolbar, tile icon. When minimized, keep it in the same row as Edit, Save, and [Cancel]
  instead of round. Keep the same tile format like other icon tiles. Let's keep it consistent, but I like the icon design with [brand] color." So small it is the first tile of the title's row (`#ds-quick`, the host's `tile`), a thin
  line after it: the wand of `PORTAL.icons` on the brand colour. The tile stands there as long as there is a bar at all, so nothing in the row shifts: lit while the bar is open, when a press makes it small; pressed while small, the bar opens
  where it last stood (`flip`). None by touch, nor where the bar is switched off. Two presses on the dots, or "Back to the usual", put the bar back at the cells.
- **In the middle at every Edit, its tile always filled (the owner, 23 December 2026; it wins over the two points above).** With a picture of the bar open in the title's row and of its tile, pale while the bar was open: "When the user
  clicks on the edit, make sure you show the floating toolbar in the center of the screen, and the icon tile of the floating toolbar is filled with the house brand color." So each press on Edit opens the bar in the middle of the sheet's own
  width (what the right panel leaves), its middle on the tools' middle, and it does not follow the chosen cells (`line` of `templates/quickbar.js`; the host's `spot` gives the sheet's edges, the title's line, the formula bar's top and foot).
  Where the name and the tools leave under 260 points around the middle (an empty source, whose name is a field) it stays on that line, as near the middle as it covers nothing: over the letters it hid the headings that are typed there.
  Only where the line has no room at all (1024 wide with the panel open) it stands in the middle just under the formula bar, on the line of the letters, which it covers until it is dragged or made small; on a sheet under 480 wide it begins small. Small or dragged holds until the editing ends (`held()`, a new object when the page is drawn to be read); `min` and `at` are no longer kept, and what an older visit kept is not read.
  The tile wears the brand colour open and small; `aria-pressed` and its hover ("Make the quick bar small", "Open the quick bar") say which.
- **A choice (9577)** is kept as last used on the device; a colour of the theme by its name, so it follows the theme. Escape in a menu opened by the keys gives the button the
  focus, opened by the mouse the cell. A press never takes the keys from the cell.
- **What it holds (9578).** `{ off, ch, last }` under `portal.quick`: `ch` names only what differs from the usual, so a later usual set reaches everyone. Until
  step QB2 the list was the app's one list of ticks, a line an entry. What does not fit is moved, the very buttons, into one small card behind the arrow at the end.
- **When it is not there (9579)**: in the view, while a cell or the formula bar is typed in, by touch or with no mouse at all, while a sheet is saved, and where it is off.
  Its row `quick` of the core table is on for Data and says `later:TE4b` for slides and dashboards, where a table has no sheet's edges yet: two entries of
  `tests/core_engine_allowed.json` let that stand, taken by the coordinator under the owner's standing word of 23 December ("Any open point, go ahead with your
  recommendation ... I will review it later"), not a fresh yes; TE4b takes both out.
- **Not built here**: a choice shown on the cells by pointing (step PV3: every press goes through its entry's `go`); a source that cannot be edited (LK1: the bar greys by what
  the cards say).
- **Checks**: the walk's block "PV5: the quick bar at the cells"; `tools/check-core.mjs`.

## The quick bar's list by groups (step QB2; decisions 9550 and 9551)
The owner, 23 December 2026, with a picture of the gear's list and of "Fraction as: Eighths" standing in the bar as words: "Can you add their icons into the list so it is easy for the user, and we can choose and always
remember to save the user's last selection until the user changes it again? Do you think it makes sense to limit the maximum to 30 on the floating row?" And: "Also, instead of giving every value as a list, maybe we
should give the user the option to either select that section or individual values, but in the same row."

- **A row a group (decision 9550).** `read()` of `templates/quickbar.js` makes of each row of the panel's cards what the bar can hold: the row whole (`k: "pick"`, its `vals`), one button with its arrow that does the value
  used last (the arrow of a row of switches, as Bold and Italic, opens the app's one list to tick, `PORTAL.ticks`, which stays while several are pressed), and each value as a button of its own. A row of one thing (Font, Size, a colour) is that thing. The gear's list (`choose`) draws them under their cards' names: a tick, a drawing and the group's
  name, then its values as the bar's own buttons, lit where they stand on the bar by themselves; both may be on. On a narrow window the values go under the name.
- **What was chosen before is read as it is**: a choice's name (`f.al`, `bd`) is the whole group, as it was, an act's or a number form's (`f.b`, `nf.k:cur`) its value. New names: a value of a choice (`f.al:left`) and a
  row of acts or switches whole (`g:flags`). Nothing is converted.
- **Kept until changed**: `ch` under `portal.quick`; a look's last choice in the one list Used lately shows (`portal.lately`, step PV2), what is no look (Merge, Sum, a row of acts whole) in `last` of `portal.quick`, where a choice made before that
  list was there is still read. The list holds 24, and beyond them the newest of each kind, so no button forgets; a choice that takes a look off (No list, As typed) is in it for the button, never shown as a chip. The walk closes the page and opens it anew.
- **The search** finds a group by its name and a value by its own, lit in its row (`qb-hit`); Enter ticks the first found. The list is one stop for Tab: left and right go along a row, up and down from row to row; a row
  is a group for a screen reader, its tick a checkbox, a value pressed or not.
- **A panel of the bar's own**, in `PORTAL.menu.card`, with the search, Clear and Done of the app's lists: `PORTAL.ticks` holds one tick a line and is as it was before step PV5 (its `head` is gone, nothing asked for it any more).
- **At most 30 (decision 9551).** A button counts as one, a whole group too; "14 of 30" stands beside the search. At 30 what is not ticked is greyed: "The bar holds 30. Take one off first." A bar that held more before keeps
  all of it.
- **A drawing or a sign.** What the panel shows as a sample, a word or a figure stands in the bar as a drawing or a sign of three letters at most (`signs` of `quick()` in `templates/tcards.js`): Eighths is /8. A figure is its
  drawing with a minus and with a plus, its value on hover; a cell style and a table style their small pictures (`pics`, drawn anew when the theme or the sheet's parts change, `worn`). None is wider than two buttons. A
  greyed button says its name before its reason, since a sign alone does not name it.
- **Check**: the walk's block "QB2: what the quick bar holds, by groups".

## The everyday habits of a spreadsheet (step XH1; decisions 9648 to 9655)

The owner, 23 December 2026, with a picture of a sheet in Edit (boxes round the divider between two letters, the corner over the row numbers, the divider between two row
numbers): "when I click on those dividers (individual column), or when I select the corner top left and click on that, it auto-adjusts the column. Make sure that is part of
the solution. Things like this ensure all of these are included. These are genuine user experiences. These are points where people will move from [it] to [the] Studio."

- **The list is values, and a check presses it (decision 9648).** `tests/habits.json`: a habit, its presses, what must be true after them; `tools/habits.js` presses each with
  a real mouse, real keys or a finger, in the walk's block "XH1". A habit is held only by a line there: a step that adds one adds its line.
- **A divider is every chosen column's or row's (decision 9649).** `sized(what, i)`: where the divider's own column is chosen whole (its letter, a run, letters taken with
  Ctrl, the corner), a double click fits every one chosen and a drag makes every one that wide; else its own alone. Rows likewise, in the view the columns too. One act, one
  step of Undo. `fitCols` takes runs of columns, reads them 20,000 cells at a time with the page given its turn, and sizes them all at the end by one act; asked again while
  it reads, the new ones wait their turn. `sheetFitRun` counts the runs (the budget `sheet.volFitAll`: 250,000 rows by 50 columns).
- **A divider by a finger (decision 9650).** Pulled it sizes, tapped twice it fits (`sizeHead`, by the one `edgeDrag`, which follows a finger too). It is wider to a finger than
  it looks (`.gd-touch .gd-rz::after`), it does not scroll the sheet, and it is lit while pressed; without that a browser gives the press to the letter around it.
- **What is new in the engine is an act or a pure rule of `PORTAL.cells` (decision 9651)**, so a slide's and a dashboard's table can ask it: `fill` with `flip` (Ctrl held: a
  series is copied, one figure counted on by one), days carried on as days in the way they are written (`rules.tdays`: 2026-01-30 was followed by 2026-01-34 before), `beside`
  past an empty column, the act `lay` (what was copied laid as its values alone, its look alone, or turned, its formulas by `PORTAL.formula.turned`), `between(s, box, { what, at,
  to, copy })` (cells put in between, by the act `slide`: the lines of those columns alone move on, close up or change places, and a formula
  follows as after the same with whole rows, `PORTAL.formula.slid`: a sum of them all stays the sum of them all), `wordFor` (the one word of the column that begins so,
  in the 2,000 cells next to it at the most), `size` with a list `by`. A name's four forms are `PORTAL.formula.hold` (`templates/fpicks.js`), asked by the cell and by the
  formula bar.
- **The moving line stays until Escape or a change (decision 9652)**, so what is copied is pasted as often as wanted; Enter pastes it once and ends it. Ctrl, Shift and V, and
  "Paste only" (one line of the menu, one tile) lay it another way; from words of elsewhere the values or turned, the look only from cells of the sheet.
- **A word is offered in the cell itself (decision 9653)**: the rest of it stands chosen behind the caret, so typing on writes over it and Delete takes it away; Enter or Tab takes
  it, written as it stands in the column. `PORTAL.grid.guesses(false)` turns it off on this device, `guesses(true)` on again, `guesses()` says which (`portal.offers`; the switch was called `offers` until 24 December 2026 and so wrote over what a filter offers: no filter opened on a list from a file; `tools/check-names.mjs` holds that no rule on `PORTAL` is given twice); the line of
  the right click that does it is RC1's. Never in a column of figures, never a heading, a formula, nor where two words begin so.
- **The keys (decision 9654)** stand in `templates/gridsheet.js`: Ctrl with plus, minus, 9, 0, 1, Enter, Shift and L, Shift and V; F4 in a formula and outside (`again1`: the last
  look, form, lines, mass edit, merge or line put in, taken out, sized or hidden, done on what is chosen now). In the view what only looks works (the filters' buttons, a column
  hidden and shown as a look), what changes says how the cells are opened. Ctrl and W, T, N are the browser's; the Help says what there is instead.
- **The keys go back to the cell in hand after any act (decision 9654)**, in one place, `keysBack` of `templates/gridsheet.js`, through which every act asked for from outside the
  sheet goes (`act`, `undo`, `redo`, `sort`, `move`, `fit`): a tile of the panel, the quick bar, a menu's line, Undo's button. A field that is typed in, a window or a menu still
  open keeps them, and so does a button the reader came to by the keys. The cell in hand then shows what the act gave it (a date's form), not what is typed in it (9360), until it is
  typed in or another cell is chosen (`WORN`): the reader sees what a tile did.
- **Whatever was pressed in the panel, the keys are the cell's (decision 9794, pressed by a reviewer who did not build it)**: a card's heading folded or unfolded by the mouse (`keys` of the sheet's api), a Copy, a Cut and a Paste
  asked for from the menu, the panel or the quick bar go through `keysBack` too, so Undo, the arrows and typing go on; one walks from a Copy to where it is pasted.
- **Nothing to paste changes nothing (decision 9795)**: with an empty clipboard Paste and Paste only, by the menu, the tile, the keys, say "There is nothing to paste. Nothing was changed." (`PORTAL.pasteany.takes`, the one rule; a
  picture keeps its own sentence, also from the menu, where what the clipboard holds is asked). Paste only of a right click asks where that menu stood (a line's `fn` is handed the place by `PORTAL.menu`), never in the window's corner.
  The values of what was cut are copied, never moved: "The values are pasted. Copied, not moved."; what was cut stays in hand and an ordinary paste still moves it, so no formula that reads it is broken unseen.
- **Two ends of months go on by ends of months (decision 9796)**: 31 Jan and 28 Feb give 31 Mar, 30 Apr (`rules.tdays`, on a page's table too). What is typed in the line on top stands in the cell as it is typed (`typed` of the
  sheet's api), until it is kept or given up.
- **One entry is one step of Undo, however slowly it is typed (decision 9792)**: from its first key to the Enter, Tab or click that ends it; until now a pause of 0.9 s while typing cut it, and one Undo left half a word in the cell.
  What is typed joins the step the entry began with (`begin`, `from0`, `LINE.since`; `act`), never by the clock, and so does the empty row that Enter on the last row adds (`join`). Two entries in one cell are two steps, however
  quickly they follow. Ctrl and Z while still typing takes back what was typed since the entry began; Ctrl and Y brings it again. The line on top gives its words as one act when it is left, as before.
- **Pressed by a reviewer once more (step WC1; decisions 9654, 9794 and 9649 as they were meant)**: Turned of formulas alone gives the same answers: what they read among the copied cells turns with them, what they read beside
  them stays that very cell (`turned` with the cells copied, `box`). What was just put in is what is chosen, all of it and only it, from the menu, the panel and the keys alike, below or above, also where the chosen lines stand
  apart (`taken`): typing and Delete never meet a line that was there. Enter in a field of the panel gives the keys back to the cell; Ctrl and Z, Ctrl and Y on anything of the panel that is not typed in are the sheet's; an act
  that cannot be done says so and gives the keys back (`keys` of the sheet's api, `say` of the cards' host).
- **As many lines are put in as are chosen (decision 9654)**, by the menu, the panel and the keys, and the menu's line and the panel's tile say so ("3 rows above"). With whole rows chosen no column is, so the tile puts in one column at the cell in hand, and the other way round.
- **Kept on this device (decision 9655)**: which totals the line at the foot shows (`portal.sums`, only those switched off).
- **For TE4b, a page's table**: the acts above are ready for it; what it must give is its own keys and presses for them: the divider for every column chosen, the square with Ctrl
  and by two presses, the edge with Shift, a letter with Ctrl, Ctrl and Enter, F4, the offered word, Enter to paste, Ctrl with plus, minus, 9 and 0, the double line. A day is carried on there already: `PORTAL.canvas.series` asks `rules.tdays`.
- **On a page's table already** (step TE4a gave it the same cards): Paste only, laid from what was copied on a page (`PORTAL.grid.hold`, `layHeld` of `templates/tcards.js`) and grown as far
  as such a table may; as many rows or columns put in as are chosen, where its old panel put in one (`tools/check-cells.mjs`, part 28, counts each).
- **Not built here**: a new line in a cell (Alt and Enter says "A cell holds one line."): the engine's cell holds one, but its field, the reader, a paste and a copy each lose it.

## A handmade sheet at volume, first part: the rules and the measures (step DA4a3; decisions 9198 and 9199)

(The second part, which lifts the limit, follows below: "A handmade sheet at volume, second part".)

The owner, 22 December 2026 (D-20 of `docs/handoff-data.md`), on the Copy window's "A sheet holds up to 5,000 rows and 200
columns; this has 93,781 rows.": "Why is this limited to 5,000 rows? We agreed the application should be able to hold up to 50,000
rows and 50 columns." Asked how large a free sheet should be: **"250,000 rows"**; and the choice handed to this step, word for
word: **"No ceiling, 250,000 fast"**. With the standing rule of 20 December (D-7): "Do not set any minimal number of rows,
columns, or data. Super speed, maximum performance". So a handmade sheet (typed or pasted figures, a file's draft opened by Edit
the data, a copy made as "A free sheet") has no ceiling of its own, like every data source, and at 250,000 rows by 50 columns
every act answers at once: measured first, guarded by counts, the limit lifted only then. The step is two pull requests: **this
first part** is the rules and the measures (the limit still stands in the app, nothing looks different but for the two faults
mended below); **the second part** is the screen and Save at volume, and the limit and its sentences deleted.

- **How a sheet is held (decision 9198).** The table's own shape, `{ rows: [[cell]], cw, rh }`, is an object a cell and a list a
  row: at 250,000 rows by 50 columns twelve and a half million objects, and until this step every act copied the list of rows (and,
  where the sheet held one formula, every cell twice to ask each where it went). A sheet is now held so that a plain cell costs
  its words alone and an act shares what it does not touch (`templates/cells.js`, its head says the shape in full): the rows stand
  in **bands of 256** at most (`bands`, with `at` the first row of each); in a band each column is a list of its own
  (`c[slot]`: the words of that column's cells in the band, top to bottom); a plain cell is a string, a column of a band never
  typed is not there at all, and a cell is an object (`t`, `fm`, `f`) only where it holds a formula or a look; the columns'
  order is one list (`co`: column j reads the slot `co[j]`), so a column put in, taken out or moved changes that list alone and
  touches no row; widths are a list a column, heights are kept only where one was set (`rh`, by row); two lists count the
  formulas and looks a slot holds (`fs`, `ls`), so whether a sheet holds any is known without a walk. An act copies the list of
  bands, the band it writes in (its list of columns) and each column of it that changes: a cell typed at 250,000 by 50 visits
  1,284 values (5,201 at 5,000 by 200 before). A row put in cuts one band in two and joins what is small again (`cutAt`, `knit`),
  so a sheet worked on for long keeps few bands. Every act still gives a new sheet and never changes the one it was given; a
  sheet of 250,000 empty rows by 50 holds no cell.
- **Nobody outside the rules reads that shape (decision 9198).** `PORTAL.cells` answers what a sheet holds: `rows(s)`, `cols(s)`,
  `cell(s, r, c)` (the table's cell: `{ t, fm?, f? }`), `raw` (what is typed in it), `look`, `shows` (what it shows: a formula
  its result), `result` (a formula's value and words), `width`, `height`, `has(s)` and `has(s, c)` (a formula in the sheet, in a
  column), `rich(s)` (more than words), `colId(s, c)` (a column's own number, which stays its own through an insert, a delete and a
  move), `said(s, r0?, r1?)` (rows of what every cell shows, all of them or a run). The one grid's sheet mode
  (`templates/gridsheet.js` `sheetEdit`), the data source's page (`templates/views/data.js`), the store's side
  (`templates/shell/documents.js` `pgSheet`, `pgRetype`) and the walkthrough ask these; `tests/test_cells.py` holds that none of
  them names how a sheet is held.
- **The seam with the table engine of slides and dashboards (decision 9198).** `sheet(o)` reads the table's shape in: rows of
  cells, or rows of plain words (a typed source's kept `typed`), with `cw` and `rh` as lists; a sheet handed in is itself.
  `table(s)` writes the table's shape out, exactly as before. What a record keeps as its `sheet` (a sheet that holds a formula, a
  look, a width or a height) stays the table's shape, so **a record kept before reads as it is, with no migration**, a copy of a
  source (`PORTAL.sources.copy`) and a newer file (`templates/ingest.js`) carry it as they did, and a table of a slide or a
  dashboard made from those cells shows what the sheet shows (the check works both out and compares them). `templates/canvas/`,
  `templates/editor/` and `templates/present/` are not changed.
- **Formulas are worked out when asked, by the one engine (decision 9199).** `PORTAL.formula` grew, no second engine was made:
  `live(src)` works a formula out the first time its cell is asked and keeps the result, from a description of a table
  (`{ n, m, at(r, c), days }`, a cell an object or its plain words); `tcalc(q)`, which slides and dashboards call, **is that same
  calculator asked for every cell in the table's order**, so the three surfaces run one set of rules (the checks of N15c, DA4a1
  and DA4b pass as they were: `tools/check-canvas.mjs`, `tools/check-tables.mjs`, `tools/check-cells.mjs`). It notes who read
  whom (a single cell by its place, a range by its column), so `touch(boxes)` forgets only the results that read a changed cell,
  then those that read these; past a fixed amount of looking it forgets everything, and each result is worked out again when next
  asked. A range of 64 cells or more is read once and kept until one of its cells changes, and so is what a function made of
  ranges and plain values alone answers (a SUM of a whole column written under every row is one walk of the column, not one a
  row). A chain of formulas deeper than the browser's own stack (each row reading the row above, 250,000 deep) is worked out from
  its far end; the cells that wait stay marked, so a chain that points back at its own start says #CYCLE!. A plain figure such
  as `12.5` is read without the table's long reader, to the same value. `PORTAL.cells` holds one calculator a sheet's value
  (`shows`, `result`) and carries it on to the sheet an act gives, telling it which cells changed: a key in a cell works out
  again only what read that cell.
- **No act rewrites a formula it does not write (decision 9199).** An insert, a delete and a move of rows or columns are noted
  on the sheet (`tr`: where each line went, in pieces `[from, to, by]`) and a formula written before them (`g`: how many there
  were when it was written) reads its references through them when it is asked: `PORTAL.formula.moved(text, rows, cols, n0, m0)`
  gives the same text as `follow` gives for the same change (a reference goes where its cell went, #REF! where it is gone, a
  range's two ends follow their cells and give way inward), which the check holds on made-up changes against `follow` itself. A
  formula filled by the handle or set by a mass edit keeps its source's text and how far it went (`sh`), and the engine reads it
  shifted as it stands, so a fill of 250,000 rows writes 250,000 small values and rewrites no text. So a row put in above 250,000
  formulas visits about 2,500 values. What it costs later: where rows or columns were put in, taken out or moved since a formula
  was written, the formula's text is written out the first time it is asked (once a cell): asking every one of 250,000 such
  formulas (a Save) takes 3 to 4 seconds of work in Node against 0.7 where none moved; the second part does that in slices.
- **A formula names a row of up to seven figures (decision 9199).** The reader of a formula's letters took a row number of five
  figures at most, so `=B250000` read as a name the table does not know. It takes seven now (`fmLex`, `at`, `insert`). This is
  the one thing a slide's or a dashboard's table can feel: a formula naming a row past 99,999, such as `=A123456`, said #NAME? and
  now says #REF! (a cell that is not there). The coordinator was told before the merge.
- **Guarded by counts (decisions 9198, 9199).** `tools/check-cells.mjs` (115 checks, run by `tests/test_cells.py`): part 12, at
  5,000 by 200, with every ceiling lowered to what a sheet in bands does (a cell typed 277 visits, 5,201 before; a row put in 21,
  1,000,199 before; a column put in 200, 1,999,800 before; with a formula in the sheet 21 and 199, 5,974,602 and 6,968,805
  before); the one act that visits more is a look on a whole row (51,420; 5,400 before), since a row is no longer one list: it
  copies every column of one band. Part 13, at **250,000 by 50**, each act under a ceiling that says what it guards: a cell typed
  and a formula typed 1,284 (the list of bands, one band's columns, one column of it); a row put in under 250,000 formulas 2,487,
  a row taken out 3,251, rows moved to the far end 4,340 (bands cut and joined, no formula rewritten); a column put in 51, taken
  out 49, moved 50 (the list of columns alone); a fill of a formula down 250,000 rows 502,978, a colour on a whole column
  549,827, a mass edit of a column to a formula 549,826 (one column of every band); 1,000 rows by 50 pasted 165,227; a look on a
  whole row 13,877; a height on a row 1. And: a formula is not worked out as the sheet is made; a SUM of a whole column reads
  its cells once, asked again nothing, after a change elsewhere nothing, after a change of a cell it read itself alone; 249,999
  formulas that divide by one column's SUM read 1,249,997 cells in all (the column once, a few a formula; 62 thousand million if
  each walked the column); a chain of 250,000; a chain that points back at itself; bands of three rows give the same sheet after
  600 made-up acts; `moved` against `follow` on more than 500 made-up changes. Beside the check, the new and the old rules were
  run side by side on 16,800 made-up acts (every act, with formulas, looks, widths and heights; bands of 1, 2, 3, 5 and 256 rows)
  and gave the same sheet and the same words each time; that comparison needed the old file and is not kept.
- **Two faults of the screen mended on the way (found by the measuring tool; both there since step DA4a2, on a sheet of more
  than 40 columns).** The first scroll of such a sheet made the table again from empty, so the scroll fell back to the first
  rows (the table now keeps its height while its rows are made again); and a sideways scroll with a cell in hand was pulled back
  to that cell (a scroll's redraw leaves the reader's scroll where it stands). And step DA4b2's widths (a column with no width
  of its own as wide as its cells need), merged while this step was built, read the sheet through its own rules: a column is
  found again after an insert, a delete or a move by its own number (`colId`; by its heading cell before, which a plain cell no
  longer has), and of a long sheet the heading and the first 1,000 rows are read (`FIT_ROWS`: it guards the time a sheet takes
  to open, not what it holds; the head's double click fits a column to all of its rows).

### Measured: a handmade sheet before and after the rules changed

`node tools/perf/sheet.js [rows] [cols] [laptop|slow]` (or `matrix`), new in this step: a typed data source is made,
its sheet opened as a person does (Edit the figures) and grown to the size asked by pastes of 50,000 rows made by seed in the
page; then each act is done where a person does it (a key in a cell, a formula typed, the fill handle drawn to the last row, the
menu's Insert and Delete, Undo, Redo, a head's double click, Save, the sheet opened again). For these first measures a flag of the tool, `--lift`, raised the limit the rules
still carried, for the test alone, to measure what stood behind it; the flag went with the limit in the second part. Milliseconds until what was asked stands on the page, laptop
profile, 22 December 2026; "before" is `main` as it stood (b18df19), "after" this first part (the rules changed, the screen and
Save as they stood). The longest task is within a few milliseconds of each figure. Sort is not a sheet's act (a sheet is typed
in; a sort is the read mode's and a dashboard's), so it is not measured here.

| Act | 5,000 by 200 before / after | 50,000 by 50 before / after | 250,000 by 12 before / after | 250,000 by 50 before / after |
|---|---|---|---|---|
| A paste of 50,000 rows (5,000 at the first size) | 905 / 845 | 2,986 / 1,969 | 890 / 559 | 1,975 / 1,753 |
| A key in a cell (the first, then the next) | 352, 12 / 174, 14 | 336, 14 / 172, 8 | 29, 12 / 22, 8 | 27, 12 / 18, 11 |
| A SUM of a whole column typed | 181 / 114 | 474 / 142 | 240 / 255 | 473 / 250 |
| A key in a cell that SUM reads | 140 / 106 | 417 / 77 | 167 / 116 | 640 / 111 |
| A formula typed | 147 / 113 | 375 / 133 | 145 / 51 | 306 / 221 |
| The fill handle drawn to the last row | 190 / 133 | 678 / 117 | 1,362 / 123 | 1,287 / 177 |
| A key after the fill | 312 / 150 | 935 / 118 | 934 / 109 | 952 / 102 |
| A row put in | 1,008 / 179 | 4,270 / 164 | 6,381 / 271 | 43,707 / 120 |
| A row taken out | 998 / 54 | 4,540 / 61 | 6,566 / 104 | 55,899 / 62 |
| A column put in | 1,049 / 50 | 5,726 / 34 | 7,608 / 105 | 57,153 / 103 |
| A column taken out | 1,163 / 39 | 4,134 / 54 | 7,744 / 133 | 61,702 / 50 |
| Undo | 88 / 52 | 481 / 53 | 1,529 / 38 | 901 / 69 |
| Redo | 106 / 52 | 630 / 32 | 981 / 38 | 902 / 45 |
| A column fitted to its words (the head's double click) | 210 / 46 | 1,354 / 41 | 1,955 / 53 | 2,034 / 77 |
| Save | 7,821 / 8,768 | 18,382 / 16,812 | 25,046 / 19,929 | 76,656 / 92,005, then not kept |
| The sheet opened again | 303 / 180 | 1,146 / 181 | 1,873 / 381 | not reached |
| Memory held once grown, MB | 54 / 38 | 118 / 72 | 148 / 85 | 535 / 303 |
| Memory held after the acts, MB | 80 / 39 | 202 / 76 | 332 / 246 | 936 / 322 |
| Memory held after Save, MB | 119 / 80 | 304 / 202 | 480 / 440 | not reached |

How the "before" at 250,000 by 50 was taken: on `main` as it stood the tool could not scroll such a sheet past its first rows
(the first of the two faults above), so that one run had the same two-line mend of the scroll and nothing else. Its figures were
taken while other checks ran on the machine and may be a little high; the others ran alone.

### What is still slow after the first part, and named (the second part's work)

- **Save.** One task of 8.8 s at 5,000 by 200, 17 to 20 s at 50,000 by 50 and 250,000 by 12, and 92 s at 250,000 by 50, where
  the sheet is then not kept: "This browser does not let the page keep data here (a private window, or storage switched off or
  full)". The sheet is turned into rows of words, tidied cell by cell, written as one text of a file, read by the reader of a
  file, aligned to the columns the charts use and kept, all in the click's own task. The second part does it in slices or in the
  reading worker, says "Saving…" with what it has done, and keeps the sheet at that size.
- **A paste of 50,000 rows by 50**: 1.8 to 2 s (the text split into two and a half million cells by the one grid's rule, then
  set cell by cell). It is one act and its Undo is at once; the second part looks at splitting it straight into the bands.
- **A SUM of a whole column of 250,000 cells**: about 0.25 s the first time it shows and 0.1 s when a cell it reads changes (the
  column is read again). Within "at once" for one such formula; fifty of them in view would each read their column.
- **Memory**: 303 MB for 250,000 by 50 of typed figures (535 before), most of it the words themselves; after Save more, since
  what is kept stands beside the sheet until the page is left.
- **Not changed yet, on the screen**: where each row begins is a list made again at each act (250,000 numbers, a few
  milliseconds); a sheet taller than the browser's tallest element (about 980,000 rows of the usual height) does not reach its
  last rows; the head's double click reads every row of its column in one task (77 ms at 250,000 rows of plain figures, longer
  where they are formulas).

## A handmade sheet at volume, second part: no ceiling, the screen and Save (step DA4a3; decisions 9208 to 9213)

The second of the step's two pull requests. What the owner sees: the sentence "A sheet holds up to 5,000 rows and 200 columns" is
gone from under the sheet and from every note; a paste, a fill and an insert grow a sheet past it; a file's draft of any size
has Edit the data; Copy… offers "A free sheet" at any size, nothing greyed; Save says how far it is and the page stays alive
while a large sheet is saved. What earlier sections of this file and of `docs/reference/data-page.md` say of the sheet's limit
(steps DA4a1, DA4a2, DA4i, DA4c1: "up to 5,000 rows by 200 columns", "larger than a sheet holds", the greyed "A free sheet") is
replaced by this section; they stand as the record of what those steps built.

- **No ceiling, and no sentence of one (decision 9208).** `PORTAL.cells.LIMIT` is deleted with every use of it: `sheet`, `blank`,
  `insert`, `fill`, `paste` and `grown` take what they are given, `why` no longer answers for an insert, a fill or a paste (it
  still says "A sheet keeps at least one row and one column." and "That is not a colour this sheet can use."); the grid's Row
  and Column buttons and the menu's Insert are never greyed by size; the store's side keeps what was typed at any size (`pgTidy`
  cuts nothing by size; `pgEditable` answers yes for a draft of any size; `PG_WIDE` is deleted). The words deleted from the code,
  the three languages and the Help: "A sheet holds up to 5,000 rows and 200 columns" (under the sheet, and as the reason of a
  paste, a fill and an insert), "A sheet holds up to N rows and M columns; this has K rows." / "… columns." (the Copy window),
  "This table is larger than a sheet holds (5,000 rows by 200 columns). Changing a cell of it comes in a later step." The line
  under the sheet reads "A cell takes words, a figure or a formula that begins with =." (`#ds-fig-how`, gone with step ER1; `#ds-fig-limit` is gone).
  The Help says "No fixed size: 250,000 rows answer at once.", "The file's table becomes a sheet, whatever its size" and "A free
  sheet is offered at any size." Where a device is short of memory the one sentence of the store's true reason says so
  (`keptWhy`), as for every source.
- **The Copy window (decision 9208).** `PORTAL.sources.copyWays` gives its ways with a name and a line and nothing else: `ok` and
  `why` are gone, since no way can be greyed (a memory that is full is the window's own message, `PG_COPY_FULL`, as before).
  With them went the greyed button, its title, its tap and the paragraph `#cp-why`: **the fault the owner saw, the limit's
  sentence standing twice after a tap on the greyed choice (the line under the rail and the window's message), has nothing left
  to stand**. "A free sheet" is first and chosen, at any size; `copy(record, "sheet")` no longer answers null for a long table.
- **Save never holds the page (decision 9209).** Until this step a save turned the whole sheet into rows of words, tidied them
  cell by cell, wrote one text of a file, read it by the reader of a file, aligned it to the columns the charts use and kept it,
  all in the click's own task (8 s at 5,000 by 200, 77 to 92 s at 250,000 by 50, where it then failed to be kept). Now
  `pgRetype(id, null, sheet, { said })` (`templates/shell/documents.js`): (1) the sheet's words are read and tidied in slices of
  2,000 rows (`pgSlices`: a slice at a time for 20 ms, then the screen's turn), an empty row left out and its place noted; (2)
  for a file's source the table as it stood is written out the same way and the rows that read the same from the top and from
  the end are counted in slices, so the count of edits (step DA4c1) walks only what lies between (decision 9212); (3) the file's
  text is made in pieces of 4,000 rows; (4) it is read as typed figures are and put under the keys the charts already use by
  **one job of the reader, `PORTAL.ingest.retyped`** (`anyRead` then `pgAlign`, the same two rules as before, the record as it
  stood handed over without its rows): for a sheet past 200,000 cells (`PG_BIG`) the text is a Blob and the job runs in the
  reading worker, which says how far it is; a small sheet is read on the page at once, as before; (5) the record is kept in
  parts as every source is. The page says under "Saving…" what it is doing ("Reading the figures…", "Writing them out…",
  "Reading them as a file is read…", "Keeping them…", each with the share done where it is known), and the sheet and the
  formula bar take no key until the save ends (`inert`): what is saved is the sheet as it stood at the click. A chart's small
  table of figures typed where the chart stands (`pgRetype(id, cells)`) is read whole, as before.
- **What a record keeps of a sheet (decision 9210).** Its words, `typed`, as before (what every cell shows, rows of strings,
  empty rows and trailing empty columns left out). Beside them, only where the sheet holds more than its words, `sheet` as short
  lists, never an object a cell: `{ v: 2, n, at?, cw, rh, fm, f }`: `n` the sheet's rows; `at` the sheet's row of each row of
  words, kept only where empty rows were left out; `cw` a width a column; `rh` the heights that were set, by row; `fm` the
  formulas, `[row, column, text]` each; `f` the looks, `[row, column, look]` each (`PORTAL.cells.more(s, r0, r1)`, asked in
  slices). `PORTAL.cells.sheet({ rows, at, n, cw, rh, fm, f })` reads them back: a formula's cell has the formula and, as its
  words, its result as last worked out. **A record kept before (its `sheet` the table's own shape, `rows` of cells) reads as it
  is; there is no migration**, and it is written as lists by its next save. In the store the lists stand on step DA3p2d's cut
  (merged while this step was built): `typed` is cut in parts by `PORTAL.sources.parts` as that step made it, and a sheet's own
  list of more than 25,000 entries (`fm`, `f`, `at`: a formula filled down 250,000 rows) is cut by the same rule, 100,000 entries
  a piece, after the words; a shorter list, the widths and the heights stay in the head, which is all the app reads as it opens.
  Never a second cut: `lists`, `pieces`, `whole` and the store's comparison of two heads (`cutsOf`) each gained the three names.
  What `typed` costs: at 250,000 by 50 twelve and a
  half million words beside the rows the charts read, about a third of what the page holds after a save (865 MB); it must stay,
  because it is the only record of what was typed (a figure typed "1,250.50" is kept by the reader as 1250.5, a heading as a
  name), and it was kept in this step's runs as it is.
- **The screen at volume (decision 9211).** Where each row begins was a list made again at every act (250,000 numbers); it is a
  rule, `topOf(at)`: the one row height times the row's place, and the difference of every row above whose height was set (the
  heights that were set, summed once a sheet); `rowsOf` takes the rule in place of the list (`tops`). A column's fit to its
  words read every row in one task: `fitCols` reads a sheet of 20,000 rows at most at once, as before, and a longer one in runs
  of 20,000 rows with the screen's turn between, the note saying which column ("Fitting column B…"; `PORTAL.cells.letters`).
  A pasted text was split into cells four times for one paste (what it can do, its words twice, the act): the one grid keeps the
  last split until the sheet says the paste is done (`PASTED`); a paste of 50,000 rows by 50 went from 1.8 s to 0.9 s. A test of
  "one cell's text" no longer copies the text.
- **Guarded (decision 9213).** `tools/check-cells.mjs` part 13 (above), without a limit to raise; `tools/check-sources.mjs`
  ("A free sheet and Another file source are offered at any size"; `edits` as DA4c1's checks hold it); `tests/test_cells.py`
  (no `LIMIT`, no sentence of one in the code, the languages or the Help; a save writes no table of a cell each, reads no sheet
  whole in one go and aligns nothing on the page); the budgets `sheet.volKey`, `sheet.volInsert`, `sheet.volColumn`,
  `sheet.volUndo` of `tools/perf/budgets.json`, on a sheet grown to 250,000 by 50 (a key: one act, no row made an element, no
  column measured; a row put in, a column put in and Undo: only the rows in view made again, 42 measured); the walkthrough's
  block "DA4a3: a handmade sheet with no ceiling" (12,000 rows by 60 columns pasted whole, the first scroll to the end, a SUM of
  a column, a row put in above and Undo, Save saying how far it is with the sheet kept still, the sheet whole after a reload),
  and the blocks of DA4a2, DA4i and DA4c1 brought to what the app now does (each names this step).

### Measured: a handmade sheet when the step was done

The same tool and machine as above, 22 December 2026, the limit gone (no `--lift`). Milliseconds; "before" is `main` before the
step (the first table's "before").

| Act | 5,000 by 200 before / now | 50,000 by 50 before / now | 250,000 by 12 before / now | 250,000 by 50 before / now |
|---|---|---|---|---|
| A paste of 50,000 rows (5,000 at the first size) | 905 / 470 | 2,986 / 911 | 890 / 345 | 1,975 / 932 |
| A key in a cell (the first, then the next) | 352, 12 / 63, 10 | 336, 14 / 53, 10 | 29, 12 / 25, 9 | 27, 12 / 26, 9 |
| A SUM of a whole column typed | 181 / 178 | 474 / 176 | 240 / 213 | 473 / 295 |
| A key in a cell that SUM reads | 140 / 70 | 417 / 98 | 167 / 142 | 640 / 202 |
| A formula typed | 147 / 104 | 375 / 75 | 145 / 49 | 306 / 105 |
| The fill handle drawn to the last row | 190 / 108 | 678 / 119 | 1,362 / 176 | 1,287 / 164 |
| A key after the fill | 312 / 151 | 935 / 170 | 934 / 210 | 952 / 271 |
| A row put in | 1,008 / 166 | 4,270 / 152 | 6,381 / 202 | 43,707 / 261 |
| A row taken out | 998 / 118 | 4,540 / 90 | 6,566 / 137 | 55,899 / 159 |
| A column put in | 1,049 / 96 | 5,726 / 108 | 7,608 / 139 | 57,153 / 176 |
| A column taken out | 1,163 / 69 | 4,134 / 79 | 7,744 / 110 | 61,702 / 217 |
| Undo | 88 / 67 | 481 / 64 | 1,529 / 62 | 901 / 58 |
| Redo | 106 / 60 | 630 / 66 | 981 / 50 | 902 / 82 |
| Save, from the click to the page drawn again | 7,821 / 8,706 | 18,382 / 21,298 | 25,046 / 23,945 | 76,656, not kept / 96,175, kept |
| Save: the longest the page is held | 7,093 / 724 | 17,854 / 396 | 24,564 / 520 | 76,640 / 2,087 |
| The sheet opened again | 303 / 158 | 1,146 / 221 | 1,873 / 266 | not reached / 834 |
| Memory held once grown, MB | 54 / 38 | 118 / 72 | 148 / 85 | 535 / 302 |
| Memory held after the acts, MB | 80 / 43 | 202 / 106 | 332 / 246 | 936 / 464 |
| Memory held after Save, MB | 119 / 71 | 304 / 187 | 480 / 395 | not reached / 865 |

Where a save's time goes at 250,000 by 50 (what the page said, and when): the sheet's words read and tidied 4.7 s; the file's
text made 2.3 s; read as a file is read, by the worker, 84.5 s; kept and the page drawn again 4.7 s. A column fitted to its words
(the head's double click) now answers at once and does its reading in runs, so it has no single figure here.

### What is still slow when the step was done, and named

- **The reader of a file is what a large save waits for.** It reads about 140,000 cells a second (the same speed a file of that
  size is brought in at: "Volume and speed, measured" above, 44.7 s for 250,000 rows by 50 columns of a file), so a save of
  twelve and a half million cells takes about a minute and a half, in the worker, with the page alive and saying how far it is.
  It is the reader's own speed (`anyRead`), which this step did not change; a step that makes the reader faster makes every save
  and every file brought in faster. A save's whole time is therefore not shorter than before at the sizes that could be saved
  before; what changed is that the page is not held.
- **The longest the page is held during a save of 250,000 by 50 is 2.1 s**, once, as the record comes back from the worker and
  is kept (the browser copies it between the worker, the page and its store). 0.4 to 0.7 s at the smaller sizes.
- **A SUM of a whole column of 250,000 cells**: 0.2 to 0.3 s when it first shows and when a cell it reads changes (the column
  is read again), and again after a row or a column is put in (the calculator starts afresh after such an act): that is what
  the 0.15 to 0.27 s of the acts above is, on a sheet where such a SUM stands in view. A sheet without one answers in under 0.1 s.
- **A paste of 50,000 rows by 50** takes 0.9 s (the text split into two and a half million cells, each set in its band).
- **Memory**: 302 MB for 250,000 by 50 of typed figures once grown (535 before), 865 MB after a save, when the kept record
  (the rows the charts read and the words as typed) stands in the page beside the sheet until the page is left.
- **A sheet taller than the browser's tallest element** (about 980,000 rows of the usual height) does not reach its last rows,
  in the sheet as in the read mode of the one grid: not built here (the grid's one drawing of rows, `rowsOf`, would carry it
  for both).
- **Where rows or columns were put in above many formulas**, the next save writes their references out (once a formula): 3 to 4
  s of work for 250,000 of them, done inside the save's slices.

## A sort keeps every formula right (step SO1, 24 December 2026, decisions 9832 to 9835)

Found by a fresh reviewer, on `main` too: sorted in Edit, the running total of the top row read `SUM(J$2:J3)` and the change to the row above `H2-H2`: wrong figures, nothing said. The owner: "it should work like what we want it to work, not just that the UI looks like the feature, but that in the backend it fails."

- **The rule weighed first (9832)**: "a sorted row takes its formulas along as if they were copied to their new row". Worked out beside the one built, on a list of four rows: the two agree wherever every row holds the same formula. They part where the first row says it another way (`=B2`, then `=C2+B3` down; or an empty cell, then `=B3-B2`), the usual way to begin a running total and a change: copied, the row that comes to stand first reads the heading and says #VALUE!, and the first row's own line ends up in the middle. And one cell that points at a certain row without $ would point at another.
- **The rule built (9833)**: a column made by one formula that says something of the order the rows stand in keeps its formulas in their places, and they are worked out for the new order: a running total is one of the new order, a change is to the new row above. Every other formula goes with its row: what it reads of its own row goes with it, what it reads elsewhere is read where it stands, as before. What says something of the order is `PORTAL.formula.ranks(text, row)`: another row named by its place, or a run from a fixed row to the formula's own. What makes a column is `made(s, c)` (step FV2), which now takes the second formula where the first row's is another; such a column wears the sign of a formula too.
- **What its cells wear goes with their rows (9833)**: a coloured row stays coloured whole. A merged cell that covers a cell of such a column is said ("A merged cell is in the way: split it first."), never sorted.
- **By such a column itself (9834)**: the rows go by the values as they stood before; the column then says the new order. No refusal.
- **What it costs (9835)**: such a column is not moved, so it costs less than one that is; 64 of its rows are read to know it. One Undo brings all back. One engine: a data source's sheet, a slide's and a dashboard's table. A sort in the view moves no row and changes nothing.
- **Limits**: a figure typed over a cell of such a column keeps its place too, and a quiet line says so after the sort ("1 typed figure in Total stayed in its place."; `PORTAL.cells.stayed`; on a data source's sheet, a slide's table does not say it yet). The app sorts whole tables; there is no sort of a chosen part. Where fewer than half of a column's filled cells hold the one formula, each formula goes with its row, as before.
- **Checks**: part 30 of `tools/check-cells.mjs` (six columns against figures worked out beforehand; twice in a row, by the column itself, with a formula that reads it; a coloured row, a merged cell; counts at 250,000 rows), the habit `sortrun`, the point D95.

## A new line inside a cell (step XH2, 24 December 2026, decisions 9680 to 9686)

The owner (23 December 2026): "Things like this ensure all of these are included. These are genuine user experiences. These are points where people will move from [a spreadsheet program] to [the] Studio." Alt and Enter did nothing here, and a line that came in with a file or a paste was lost on the way: a save made it a space, a copied cell came back as two.

- **One mark, one cleaner a side (9680)**: a new line in a cell is `\n`; `\r\n` and `\r` become it in the words of a cell (`words` of `templates/cells.js`), in both readers of a file (`clean` of `templates/ingest.js` and of `engine/ingest/table.py`) and in `PORTAL.grid.plain`, which a save's words go through (spare spaces taken out line by line). A heading is one line: its new line is a space, as every reader squeezes a heading.
- **Typed (9681)**: Alt and Enter in a cell, on a cell not yet opened (at its end), in the line on top and in the field of a slide's and a dashboard's table (the card Table); Enter alone keeps the cell and goes down. By a finger: the key "New line in the cell", in Find's place while the line on top is typed in. A cell of several lines is typed in a text box in the field's place (`asLines`, `asLine`), the same caret, keys and Undo; the line on top opens to five lines at the most over the sheet while it is typed in.
- **Shown (9682)**: a cell shows its lines without Wrap, and its row grows as a wrapped one does, asked for rows in view alone; a row sized by hand keeps its height; a cell without a new line costs one look at its words. Printed, the lines stand too.
- **Copied and pasted (9683)**: text copied out has such a cell in quotes (`quoted`), a quote in it doubled; pasted, a cell in quotes is one cell (`split` of `templates/grid.js`); a quote inside words is a quote, one never closed closes nothing.
- **Read as one line (9684)**: what is looked for, put in order, compared by a filter's condition or a look-alike, offered as a word: `flat` reads a new line as a space. A filter's list keeps two cells that differ only by it apart. A formula reads the lines as they are, `CHAR(10)` joins with one; a formula typed over two lines is the formula.
- **Tidied (9685)**: Trim spaces leaves the lines; its tile On one line makes them one.
- **The small table typed for one chart (9686)** (`PORTAL.grid`, mode edit) shows such a cell on one line and keeps its lines until it is typed in.
- **Limits**: a source kept before this step whose save made spaces of new lines keeps the spaces. A source is downloaded as a spreadsheet file; there is no plain text file of it, so that way out is not there to keep them.
- **Checks**: part 32 of `tools/check-cells.mjs`; `breaks.csv` of `tests/messy.py`; the habits `nlcell` to `nlsort`; the point D30.

## Wrong figures mended (step RF1, 24 December 2026, decisions 9900 and 9902)

The owner, 24 December 2026: "Mend wrong figures".

- **Group by a column (9900, point F238)**: a data source's first row is its headings, though no switch says so. `group` puts the header row on for such a sheet before it sorts, so the headings are never sorted in among the rows and the Total row counts every one.
- **A sort of few formulas (9902, point F273)**: `made` needs more than two formulas to know what a column shares. A column of one or two that say something of the order (`PORTAL.formula.steps`: its own row beside another row by its place, or a run from a fixed row to its own), with nothing else in the column, keeps its places as a longer one does. Where typed cells stand beside them the sort is refused: "A formula here reads another row by its place, among typed cells: sorted, it would be wrong. Give it a column of its own first." A formula of its own row, and a total of a range, go with their row as before.
- **Checks**: the part RF1 of `tools/check-cells.mjs`.
- **The Total row under the view's own filter or order (9904, point F310)**: a source whose data is kept is drawn in Edit through the view's filter and order. Total put on or taken off there, by its button, Undo or Redo, now goes into that order too (`footed1` of `templates/gridsheet.js`); before, the page met an error and the row was drawn only after Save. Held by the walk's block RF1.
- **An average and a filter (point F237)**: a file's own average stays one whichever came first, the filter or the Total; it was right on `main` at 59b4265 already and is held by a check now.
- **A group's line (9903, point F312)**: with the rows grouped by a column, a group's line averages a column its Total row averages and adds up every other one. One rule says which: the source's page hands it to the sheet's rules (`PORTAL.cells.averages`), and the Total button asks the same. An empty cell is not counted, a group with no figure says nothing. A downloaded workbook holds no group lines.

## An average stays an average in every table (step RF2, 24 December 2026, decisions 9905 to 9909)

- **A table on a slide or a dashboard (9905, points F313 and F318)**: a group's line and the Total row average a column that is a rate, folded and open, under a filter, in the show, the downloaded page and the downloaded workbook (`SUBTOTAL(101, ...)`). The table asks `PORTAL.cells.averages` as a source's sheet does: the shell hands the one answer for tables under no source's name (`tbAverages` of `templates/shell/documents.js`). A column linked to a source is what that source's record says, a kind chosen by hand with it; any other is typed, and of those a per cent (its heading or its cells) that is not called a share, and a name that says a rate itself (rate, ratio, average) are averaged, by the reader's one rule (`PORTAL.ingest.page.kindOf`, `typed`): a typed list of prices has its total. A data source goes on averaging a column headed Price, so such a table copied into one says its average there. An empty cell is not counted; a group with no figure says nothing.
- **A column headed otherwise in Edit**, such as one pasted over, is no longer what its record says: until Save it is read off its new heading and words, as Save reads it (`kindIn` of `templates/views/data.js`).
- **A kind changed by hand** between added up and averaged (the column's Kind, or Column kinds) takes the column's own sum in a kept Total row along (`pgKindTotal`); a total typed another way stays as it was typed.
- **The total over folded groups** averages the rows, never the groups' averages: a group's cell carries its sum and how many figures it holds (`sa`).
- **A downloaded page** has no source to ask, so each of its tables says which columns are averaged (`av`, places of columns; `farAverages`, the cleaner `tkeys`). The app never keeps it.
- **A calculated column in the downloaded workbook (9908)**: "With its values" writes its total in the Total row, read off the sheet that shows; before it was left blank.
- **Checks**: the parts RF2 of `tools/check-cells.mjs` and `tools/check-sources.mjs`, the walk's block RF2, the presses of F313 and F317 to F319.

## Merged cells on a data source's sheet (step FF2, 26 December 2026; the point D102; decision 10198)
A workbook's merged cells stand on its sheet since this step, so what a sheet of a data source (one that says whose it is, `own`) does with them is here; a table on a slide or a dashboard is as it was. The rule of what they count for: `docs/reference/ingest.md`.
- **What a covered cell says is one rule, `says1` of `templates/cells.js`** (`saysAt`): in a column of names or days, in the merged cell's first column, its word; in one of figures nothing, but on its first row. Which columns hold figures `PORTAL.sheetface` tells the
  sheet (`namesIn`, `mf`). A filter, its list with its counts (`overTold`), a search and an order ask it (`under1`), so they keep and count the rows a chart counts.
- **Narrowed or sorted to look at, the merged cells come apart** (`picked`): each row with its word, a figure on its first row; taken off, the sheet is as in its file. `whySort` lets an order that moves nothing through (`look`).
- **In Edit a filter and rows hidden by hand work row by row** (`tall0`): the merged cell is drawn over those of its rows that show. An act that moves rows would tear them from their word, so it is
  said in one sentence and done at the second press (`X.aparts`, `apart` of the act, `asunder`): the merged cells come apart, each row with what it says and what it wore, and the rows are put in order, one act and one step of Undo. A sort by every way
  (a heading's arrow, the tiles, the right click, several columns) and Group by column ask so; Remove duplicates compares the rows with their words, and its card says beside the count that the cells come apart. A page's own table refuses, as before.
- **Whole columns or whole rows chosen are those alone** (`boxes0`): most reports have a title merged over every column, and nothing done to one column (its money, its colour, cleared, hidden, copied) reaches the others by it. A choice of cells still takes a merged cell whole.
- **Lines may change their places within a merged cell** (`torn`), but its first, which holds the word. **An order to look at that takes a merged cell's columns apart leaves its word in its own column** and keeps where they all were (`mergesGo`, a fifth value), so put back it is whole.
- **Out of the app** (`joins`): a workbook keeps each merged cell whose rows and columns all go (`o.merges` of `PORTAL.sheet`); where some stay out, and in a text always, each row says its word. A table that has no merged
  cells is handed each row's word too (`pgFilled` of `templates/shell/documents.js`: a slide's linked table, and its window Edit the figures, whose Save lost the word in silence before). On paper a merged cell whose first row stays out says it on the next.
