# Data Factory: the look of a data source whose data is not changed here

The rules in full of a look kept beside a data source's data: a file's table worked as a look (DA4e1, moved here from
`docs/reference/data-page.md` word for word by step OE1) and one Edit for every source (OE1); in one line each in `.claude/rules/data-look.md`.

## A file's table worked as a look (step DA4e1, decisions 9240 to 9249)
**(Since step TE2d, 23 December 2026: the look is kept, cleaned and acted on as here; it is drawn by the one sheet, and a column is moved and sized by its letter; `docs/reference/data-sheet.md`, "A data source's view and its edit are one sheet".)**

The owner (20 December 2026, D-6): on every table "hide and unhide, widths with auto-fit, row height (Compact, Normal, Tall on a
file's table), columns moved". "A layout is a look, never data." A7: "Keep the user experience great, with simplicity, and avoid
the user typing. Do your best for the user to select, click, and use the functionality." D-21 (22 December 2026): "Keep it simple
and easy for the user to use it."

- **A look is values, by one pure rule (decision 9240)**: `PORTAL.sources.look` (`templates/sources.js`; `tools/check-sources.mjs`
  part 4p). A look is `{ order: [key], hide: [key], cw: { key: inches }, hold: n, rows: "compact" | "tall" }`, by the columns'
  keys, and only what differs from the table as the file gives it is kept: `clean(look, cols)` drops an unknown key (a column
  that is gone drops out), puts a new column after those in its order, never hides every column, holds a width between 0.4 and
  12 inches, and without `cols` cleans only the look's shape; `apply(cols, look)` gives the columns as the grid draws them
  (`cols: [{ key, at, w }]`, `hold`, `rows`, `hidden`); the acts are values in, values out and never change the look handed in:
  `hide` (the last column shown stays), `show`, `showAll`, `move(key, to)` (to stand before the column now shown at that place),
  `size(key, inches)`, `fit(key, inches)` (never past 4 inches by itself: `FIT`), `hold(n)`, `rows(kind)`. Nothing in it reads a
  row. Never a second rule of which columns show, in what order or how wide.
- **The one grid draws by a look (decision 9241)**: a description may hold `look` (what `apply` gives) and the grid's `look(v)`
  draws by another: its head, its total's line and the rows in view alone. Only what is drawn follows it (`vis`: the places of the
  columns drawn, in their order); the state, the sort, the filters, the search, `at(i, c)`, `light(c)` and `said.col(c)` keep
  naming a column by its place in `cols`, so a look asks no order, no column and no profile, and the place's kept search, sort and
  filters need no change. The columns held stand at the left by the browser's own sticking (`gd-held`, where each stands read
  once it is laid out: `pin`), drawn always, also where only the columns in view are built (past 30). Rows Compact and Tall are a
  class of the grid (`gd-compact`, `gd-tall`); the rows' one height is measured afresh (`rowsOf`'s `again`), so the last row is
  still reached. A grid with no look and no `said.look` is the grid it was.
- **A head worked by the mouse and the finger, said to the place (decisions 9241 and 9242)**: only where the place hears a look
  (`said.look`): an edge to drag on each head (`.gd-rz`), a double click on it, the head dragged past six points, a right click
  and a long press. The grid says each as values and keeps nothing: `{ k: "size", c, v }`, `{ k: "fit", c }`, `{ k: "move", c, to }`,
  `{ k: "menu", c, x, y }`. A click that ends a drag or follows a long press is no click, so the column's card does not open.
  **One way of dragging a head for both modes**: `edgeDrag` (a head's edge followed by the mouse) and `dropMark` (the house's one
  line where a moved head would land) are written once in `templates/grid.js`; the handmade sheet's heads and the file's table's
  heads both ask them; never a second.
- **A sized column is exactly as wide as it was made (decision 9243)**: where a narrow table leaves room, only the columns with no
  width of their own take it up (worked out once the table stands on the page and again as its room changes); with no column
  sized the stylesheet stretches every column as before.
- **The page (decisions 9244 to 9246)**: `templates/views/data.js`, the functions `look…`. A column's card has the section Look
  after Profile: Hide this column, Fit its width, Hold the columns up to here ("Let the held columns go" on the column the hold
  ends at; greyed on the last column), and on a phone (`PORTAL.phoneNav`) Move left and Move right; a head's menu (`#ds-lk`, the
  house's `.mn`) holds the same three. Fit reads the column's heading and its first 1,000 rows where they stand (`lookFit`: no
  column asked of the grid, counted `lookFit`) and asks the sheet's own fitting rule (`PORTAL.cells.wide`). One quiet line above
  the table where something is hidden (`#ds-hidden`): "2 columns hidden" (a click lists them by name, each with its switch) and
  Show all. At the right of the search (in the column's card since step DH2) the house's rail of three icons (`#ds-rows`: Compact rows, Normal rows, Tall rows on
  hover) and Undo and Redo (`#ds-look-undo`, `#ds-look-redo`; Ctrl+Z, Ctrl+Y while the table shows and nothing is typed in): one
  line of `PORTAL.history` for the visit, a step the look as it was, each step kept as it is stepped to.
- **Kept with the source, never in its data (decision 9247)**: the record's `look`, carried by `PG_CARRY`; one act of the shell,
  `pgLook(id, look)` (`PORTAL.shell.pages.look`), kept by `pgSave`: no row changes, so the store writes the head alone
  (`headPut`), and nothing that reads the source is drawn again (no `pgFresh`: a look changes nothing a dashboard reads). Only on
  a source that the reader may change (`pages.can()`). A record kept before has no look and draws as before.
- **Download follows the page (decision 9248; built as recommended, the owner decides)**: "With its values" is "the rows the page
  shows": `PORTAL.sources.sheet`'s `cols` names the columns the page shows in its order, so a hidden column is left out; "As a
  template" is the file's own columns as before. A dashboard, Make a dashboard and Add a column are offered every column.
- **A newer file (decision 9249)**: the look is by the columns' keys, so the order, the widths and what is hidden stay; a column
  that is gone is drawn nowhere at once (`apply` cleans) and leaves the kept look at its next change; a new column stands last.
- **Volume**: a size, a move, a hide and a row height at 250,000 rows draw the head and the rows in view again; the budget's steps
  `data.lookSize`, `data.lookFit`, `data.lookMove`, `data.lookHide`, `data.lookRows` hold `gridOrder` 0, `gridCol` 0, `profile` 0,
  `partPut` 0 and `headPut` 1 (`lookFit` 1 for a fit alone).
- **Limits**: the search and a filter still read a hidden column (a filter on one keeps its chip); a head's edge is dragged by a
  mouse (a finger fits it from the card or the menu); no row of Admin Control; the handmade sheet keeps its own widths and heights.

## One Edit for every data source; one whose data is kept takes looks alone (step OE1; decisions 9580 to 9590)

The owner (23 December 2026): "Where is the edit button? I don't want two different experiences. This is not friendly for the user ... The experience to edit has to be the same: one edit button
on the top." "The user clicks on the edit button, then the screen just stays the same. It becomes an editable view with the capability to edit." "Coming to the data source that is already in use ...
the user can only modify look and feel beautification (font change, color, size, etc.) and not change the data in the cells." "A user can always copy a data source and create a new dashboard, so
maintaining the sanity of an existing data source which is connected to a dashboard is key." Chosen in prompts: "The same Edit button"; "Whole columns and the table".

- **Edit opens for every source of a reader who may change pages, never greyed (9580)**: `pgEditable(id)` answers `{ ok, why }` as before and, where the data is not changed there, `looks: true`,
  `kept` (the reason) and `why` (the reason with the ways out). Which sources those are did not change: a file's source something draws on. Typed figures, a small file's table and a draft are edited as they were, one kept up from a folder or a drive too while nothing draws on it. A viewer has no Edit.
- **"Looks alone" is one value of the sheet, `lk`, the place's words (9581)**: `PORTAL.cells.looks(s, why)` makes a sheet one, `looks(s)` says the words. `why` answers them for every act that writes
  data, puts a line in, takes one out or moves a row, `act` then gives the very sheet back; the panel's tiles, the right click, the quick bar, Tidy, Formula, Find's Replace, the keys and the formula bar
  all ask it. Never a list of greyed controls in a screen. A tile whose reason is found in `templates/tcards.js` names its act once (`NEEDS`). The formula card's rows are greyed by the page (`formSec`),
  so `fcard.js` knows nothing of it.
- **A look goes on whole columns or the row of headings (9582)**: `boxesOf` grows whatever range is handed in; a column that is worked out wears one too. In the sheet a cell pressed, or stood on by the
  keys, chooses its column (`ofCol`), the cell staying the one in hand, and one line says why; a drag, or Shift, chooses a range to add up and copy, as in the view; what is copied is what is chosen. The
  edge between two columns is said by the one that was given it alone, so a column moved leaves no line behind.
- **What the columns wear is kept with the record's `look`, by their keys (9583)**: `wear` (a whole column: `f`, `nf`, `bd`), `top` and `end` (its heading and its last cell, where they wear another),
  `tb` (the table's style, its parts, colour by value, filters, each column by its key), `high` (the row of headings, every other row). `PORTAL.cells.worns` reads it off a sheet, `wearing` lays it on one,
  `wornKept` is its one cleaner, asked by `PORTAL.sources.look.clean`. No list a row: at 250,000 rows by 50 columns six looks are some 400 letters. A last cell's edge is why `end` is there: "Outside"
  has a line under the last row, which a newer file has elsewhere.
- **Save writes the look alone (9584)**: `PORTAL.shell.pages.look(id, look, sheet)`; no row, no redraw of what reads the source; budgets by counts: `headPut` 1, `partPut` 0. Where the source keeps a sheet
  (edited by hand before something drew on it), the looks of its single cells stand beside its words as they did and are written with the look (`pgBeside`), a list that reads the same staying the very list.
- **A newer file wears it all (9585)**: `look` is in `PG_CARRY`; a column that is gone is left out as the look is laid (it is found again if a later file has it), a new one wears the table's style. A file
  edited freely keeps what its whole columns wear there too, so its next file wears it; typed figures keep theirs with their cells, as before.
- **Why, in one wording, `PORTAL.sources.kept` (9586)**: "Its data is kept as it was brought in, because Costs and Sales board read it. To change it, copy this data source or correct the file." The quiet
  line, a greyed tile, a cell typed in (with the button Copy this data source beside it) and About say it. A later step's "replace this value everywhere in the column" takes its place in the second sentence.
- **Rows (9588)**: one row is not hidden (said: a newer file could not keep it); a row's height is every row's (`ra`), the headings' its own; Group by, and the sort of the panel and of the right click, move
  rows for good and are greyed; a filter hides rows and changes none: it is kept by its column's key and its words. The total row is step SV1's one
  (`totalled`, `docs/reference/data-make.md`), put on by its switch alone (`byTotal`): the look says that it is on, never a figure, so its sums are worked out from the rows there are, a newer file's too,
  and of those that show under a filter.
- **A heading's arrow sorts in Edit as in the view (9588)**: "the screen feel for the user should be the same": an order to look at, the largest first of a figure, nothing moved and nothing kept, no step of Undo.
  The order the view stood in stands in Edit too. The sheet itself (`doc()` of the sheet's handle) keeps its rows; `PORTAL.cells.lineup(s, c, down)` says the order, `picked(s, rows, true)` is the same rows in
  it, with the table's values and the rows a filter leaves out, a formula by its result; every look goes on both, Save and the formula bar read the sheet itself. So a formula, and the look of a single
  cell made before the source was read, never move.
- **A column is renamed where it stands (9589, the second part)**: the owner: "Yes, charts follow it". In Edit a double click on its name, F2, or two taps on a phone type it by the app's one way to name
  (`PORTAL.inplace`, `nameIt` of the sheet); `PORTAL.sources.naming` says why a name cannot be given, for the window Rename a column too. In the engine it is `put` on the row of headings with `name`, the one act
  on words a sheet of looks takes, so a name is a step of Undo; Save keeps it with the look in one write (`pgLook`, `names`: `PORTAL.sheetface` `named`), as the record's `names`, never in the file's labels, and
  what reads the source is drawn again. Proven by the walk before it was switched on: a figure, bars and a table on a dashboard, another source's formula, a check, a slide's chart follow by the column's key with
  the same figures. A name says nothing of what the figures are: "Margin %" renamed "Profitability" showed 0.4 for 40% in every chart, and money no longer led. The rules that read it off a heading
  (`PORTAL.kpiHost.percent`, the figures that lead) ask what the file calls the column (`filed`, put beside the names by `PORTAL.sources.renamed`); a downloaded file is told "%" alone, never the heading.
- **A slide's own table that is linked to a source reads it, whoever may change it (9590)**: pressed on `main`, a table linked to a file of 80 rows was never filled again: it read the source by `pgCells`, which
  answers only where the cells may be typed in, and the link itself puts the source in use; and a rename left the old heading at any size. A link that never fills again looks right and fails behind. Now
  `PORTAL.shell.pages.linked(id, then)` gives a link the names and the first rows, as many as a slide's table holds (59), at any size and in any state; where there are more, the line said as it is linked says
  so. A column is held by its key (`ln.c`, what each was called as the table was last filled), so a renamed one keeps its place, look and cells and takes the new name; a link kept before finds it by the file's
  own heading; a heading typed another way on the slide is the table's own, as before. A cell typed by hand in a column that is linked goes at the next refresh, as step N15d has it, one step of Undo.
  Nothing a person types goes without a word: as such a cell is typed over (in the cell, the formula bar, by a paste or a fill) the line says "This cell comes from the data source: the next refresh brings its
  value back. Unlink the table to keep yours.", once a sitting, with Unlink beside it (`tbLinkSay`). A table filled for the first time by its columns' keys, which may have stood still until then, says how many
  of its cells now show the source's values, never that they had been typed: what it was last filled with was never kept cell by cell, so a cell the source itself changed is counted too. The slide's small pictures are drawn with the table as the
  source has it (`farStill`).
- **A column is added, and it holds a formula (9591, the third part)**: the owner: "In the change mode, the user can only add new columns"; chosen: "Formula only". + Column under the sheet, and Column left and
  right of the panel, put a column in and open the panel for formulas on it; the formula put in any one of its rows goes down the whole column, one step of Undo. In the engine a sheet of looks takes these acts
  and no other on data: `insert` and `delete` of such a column, `put` and `edit` of a formula in it (`PORTAL.cells.grows(s, a)`: null, nothing to do with one; "", done; else why not; `gained` does it), with the
  columns made or changed in `s.mk` and those the source has in `s.mo`. A value typed in it, a formula that reads one fixed cell, its own column (through another too), another source or another tab, and a
  thirteenth column are refused in words; for one fixed cell the coordinator's: "A formula here reads columns, not one cell: a newer file has another value there. Type the figure itself, or use the whole column."
  While a new one waits to be saved the rows are put in no other order, since "the row above" and "so far" read them as the source has them; an order that stood ends as the column is made.
- **Kept by the columns' keys (9591)**: a cell's place means nothing in a newer file, so what is kept names columns: `{k}` this row's value, `{k<}` the row's above, `{k:}` the whole column, `{k^}` from the first
  row down to this one (`keyed(text, row, last row, name)`, and `unkeyed` for any other rows and places; words in quotes left alone; a range over several columns of one row written one by one). It is a column of
  the reader's own like the three there were (`calc`, kind `fm`, up to twelve in all), so dashboards, slides, filters, checks, links and another source's formula read it by its key as they read those; the key is
  one rule's (`PORTAL.sources.ownKey`), which five places worked out for themselves until then. `is` says what it gives, settled the first time it is worked out: any words, a day or a yes and no: a grouping;
  figures: added up, or averaged where its column is written as a per cent.
- **Its values are kept, not worked out at each reading (9591)**: measured at 250,000 rows (Node, a column each): this row's product 1.1 s, a condition 0.7 s, a share 1.3 s, added up where 3.0 s, a running total
  1.0 s, a rank 1.7 s, growth 1.1 s to work out, against 1.5 to 5.7 MB kept: every opening of a dashboard would have waited one to three seconds a column. So `made` holds them beside the rows, a list a column,
  in the store's parts where they are long; `PORTAL.sheetface.works` works them out in slices of 20,000 rows wherever a source is kept without them. A newer file's record never carries them (`made` is not in
  `PG_CARRY`), which is what makes it work them out again. In the browser a share of a group's total over 250,000 rows is there 0.2 s after Enter and saved in about 6 s, the page never held longer than 0.8 s.
- **A formula changed (9591)**: Change it on the column's card, or a formula typed in the column in Edit. Where it gives words now and gave figures before, or the other way round, and something draws on the column,
  nothing is kept and the first chart is named. A column whose columns are gone from a newer file stands aside as every column of the reader's own does.
- **One way to a column that calculates (step OE1c; the point D77: "the same card opens"; decision 9940)**: Add a column has its three choices as before; Combine values and Ranges stay in the window, **Calculate** shuts it and opens
  the source's own sheet with a new column at its end, named as the window's Name says, and the one Formula card on it: put by clicks, the answer seen before it is put. The same on a source nothing draws on: its cells could
  be typed in, so for that one Edit the sheet takes looks and such columns alone (`COLWAY`, `COLKEPT` of `templates/views/data.js`): "A column is made here: the cells of the data source stay as they are.", and a figure typed in one says how to
  change it (Save or Cancel, then Edit). Edit itself is as it was there. Change it on the card of a column that calculates leads to the same place. What the older window asked with (two lists, a sign, a number) is out of the code.
- **A sheet that is not one table (9940)**: a workbook's sheet with its headings lower down, months across, or a total or a title between its rows has other rows than its table, so "this row", "every row" and "so far" would read others in the
  sheet than the table has, and a column made there was let go at Save. For that Edit the table the app reads out of it stands there (`PORTAL.sheetface.of` with `table1`), the column is made on it and saved, and the sheet shows it beside its rows as it
  shows every column of the reader's own. The look of the file's columns is not changed there (`gt`), for that look belongs to the sheet. In use, + Column in such a sheet's own Edit says to press Add a column, then Calculate. A sheet that holds no table says so.
- **Columns of the older window (9941)**: kept as they were (`calc`, `a`, `op`, `b` or `num`), read as they were. Opened by Change it they stand as a formula with the very same figures: `={a}-{b}`; only where it divides by a nought the formula says so, `IF(COUNT(a,b)<2,"",IF(b=0,"",a/b))`,
  since such a row has no value (step RF2, 9909; before that it was 0). Saved as it stands nothing of it changes; changed, it is kept as a formula under the same id, so its key and every chart stay. Its figures were rounded to four decimals; a formula's are not, and a new formula that divides by a nought gives no value.
- **A rate is averaged (with step RF2's 9906 and 9907)**: a column of a formula follows the rule of a calculated column, `PORTAL.sources.isRate`: two figures and a sign as the older window's, a larger formula by the name a person gave it ("Margin %"); a name the app proposed ("From Price and Units", "Running total of Price") says nothing of it, so it adds up. Asked as the figures are read (`derive`) and in Edit (`F.grownAs`, with every other column of that Edit, so a rate less a rate not saved yet is one too), so the Total row and
  the line of sums say the same before a save and after it.
- **An empty cell (9941; the coordinator, 24 December 2026: "no value where the older window gave none, never a 0 that an average then counts")**: a formula of a sheet reads an empty cell as nought; a column of one's own gave none, and does. Where such a formula reckons with a cell of the row itself or of the row above (+ - * / ^, also within the
  functions that only round or turn a figure: ROUND, ABS, INT, MOD ...) and that cell is empty, the row has no value (`guarded(text)`: the text as it is worked out, `=IF(OR(B2="",C2=""),"",B2*C2)`). It is asked where the sheet hands a formula to the engine (`source`), by the card's answer (`trial`) and by what is kept (`works`), so all three say the same; the cell, the
  formula row and the card's sentence show the formula as it was written. A comparison, words joined, a condition, a sum and every other function keep their own way with an empty cell. Words among the figures give an error in Edit and no value once kept. 250,000 rows of a product: 2.9 s to the answer, as before.
- **Ranges of a figure (9941; F350, found by a hunt for faults, 24 December 2026)**: a row whose figure is empty stood under "Below 10", or in whichever range a nought falls in, and was counted there by every chart. It stands under "Not given" now, after the ranges, only where there is such a row. A chart kept before that is grouped, split or filtered by such a column shows it: fewer
  rows, and less of any other figure, in that range, and "Not given" beside them; the figure itself sums as before.
- **Its name (9941)**: the older window proposed one, taken where nothing was typed. A column put in is "New column" only until its formula is put: then "Amount plus / minus / times / divided by Units" (or a number), "Share of Amount", "Running total of Amount", else "From Amount and Units", numbered where it is taken, forty letters at most; it follows the formula
  until a name is given, in the reader's language as it is made (`called`, `nm` of the sheet, `say` handed by the grid). One without a formula is not kept at all. No two columns are kept under one name: the number stands within the forty letters, and a long name is cut between two words (`PORTAL.cells.freeName`, asked as the name is made and again at Save, where two long names typed by hand can agree in what is kept of them).
- **From a grouping to a calculation and back (9941)**: Change it on groups or ranges offers Calculate as before: the column takes a formula in its place (`PORTAL.cells.turned`), under its name and id. On the card of a column that calculates Change it opens the formula, so its other kinds stand behind a button of their own, **Change its kind**, which opens the window. Both are greyed
  while something draws on the column, by the chart's name, or another column of one's own reads it, for a grouping and a figure go by other keys; on the card the reason stands in words under the buttons, for a finger as for a mouse.
- **A formula stands in every row (9940)**: a whole column, and "down to this row", are written with their fixed ends (`$B$2:$B$9`), so every row of the sheet shows what is kept; and the formula is put in every row whatever a filter shows (a filter set in that Edit filled the rows that showed alone, each reading another row, and Save let the column go). The sum under a new column is said as it will be kept:
  figures are added up, a per cent or a column with words is not (`F.grownAs` of `templates/sheetface.js`).
- **A very small figure (9941)**: a cell reads "5e-7" as words, so a figure below 0.000001 is handed to the sheet and to the formula with all its digits (`digits`); the older window worked with it, and so does the formula. A figure past 1,000,000,000,000,000 gives none, the one engine's own limit for every formula.
  A figure typed with its power of ten ("1e3", HF7's one rule `powered`) is handed on as the figure by `PORTAL.sources.columnOf` too, so a column of one's own, and any formula that reads the column from elsewhere, counts it once it is kept as it does in Edit.
- **A row of one's own column without a value, read by another formula (9941; the coordinator, 25 December 2026: "one rule for what a formula is handed for such a row, asked by both, never two")**: where the row divides by nothing or holds words, the
  cell that is named hands on its error, as in any sheet: `=IF(H2>1,1,0)` has no value there, `=IFERROR(H2,5)` is 5, and a chain of such columns carries it on. Where a cell it reads is empty it is an empty cell, as an empty cell of the file is. Whatever reads the whole column (the Total row, the line of
  sums, a share, an average, a running total) passes both by. The rule stands once, in the engine (`quiet`, asked by `at` and by a range of `templates/formula.js`). A kept column shows such a cell blank: for a formula that reads it, it says its own formula (`whyless` of `templates/cells.js`,
  `mo[slot].by`), in Edit and where the columns are worked out to be kept (`works`), an older column of two figures and a sign too (`PORTAL.sources.readAs`). `tools/check-sheetface.mjs` walks twenty formulas over such rows, three ways, and holds Edit = kept = dashboard.
- **A column that another reads (9941, 9942; the coordinator, 25 December 2026: "every column that reads the changed one, however far down the chain, is let go and worked out anew")**: who reads a column is told by one rule, `PORTAL.sources.ownReaders(d, keys)`: the reader's own columns made of it, directly or through another of them. A formula changed takes them along
  at once in Edit (`gained` of `templates/cells.js`: their own formulas stand in their cells again, one step of Undo with it) and at Save (`F.mades`), and so do groups and ranges changed in their window (`unmade`); a column stands only where what it is made of stands (`fmStands`), so Column kinds and a newer file name the chart on the last of a chain. A column that another reads is not taken out (9591):
  its cross under Your columns is greyed with the card's own sentence. Held by the walk's block "OE1c, a column that another reads" (every act, a chain of three, a slide and a filter on its last) and by `tools/check-sheetface.mjs`.
- **Said before it is done (9942; the point D80: "What would leave a chart without its figures is said, with the chart's name, before it is done")**: until then a column's cross took it out at once, and Column kinds and a newer file said "a KPI that uses it says so in its tile". One
  rule now, `srcLoses(id, keys)` of `templates/shell/documents.js`, over `uses` and `needed`: taking out a column of one's own or a join (its number of rows is a figure a chart draws on as well) asks in a window ("The chart “Margin” on Slide 1 would lose this column."; Remove it, Cancel) where something draws on it, and goes at once where nothing does;
  Column kinds says it under its list as a kind is chosen (added up or averaged is no loss); the window of a newer file says it over its rows (`PORTAL.sources.lost`: the file's columns that are gone and those of one's own that read them). A chart a dashboard opens with goes by the name it shows.
- **Not saved, and kept (9943)**: columns made and not saved went when the page was left. They are kept with the looks now, as what they are: where each stood, its name, width and look, and its formula by the columns' keys; so they stand again on a newer file's rows, one that reads another too.
- **Long lists of values and the earlier versions (OE1c)**: a column's values over 25,000 rows are cut in parts by the store; which lists a record's maps hold is one list, `PORTAL.sources.MAPS` (`words`, `made`), read by the store's cut, its head (`cutsOf`) and the earlier versions (`marks` of `templates/versions.js`): a map one of them did
  not know read empty after a reload. A column added is named in the earlier versions ("Column added: Worth").
- **A filter of the view in Edit (9944, the point F240)**: one way on every source, the one written here first for a source whose cells are typed in. On a source in use the view's filters narrowed what was drawn beside the sheet, so + Column showed every row under a chip that still said "South"; they are the sheet's own there too now, a column made keeps them, and only an order of the view ends, for a formula reads the rows as they stand. Changes brought back with Go on bring their own filters, and that is forgotten once they are back: a filter ticked after Save stands at the next Edit. For cells typed in: it was dropped, 10 rows became 40. There a filter is the sheet's own and is kept with it, so the view's are put on the sheet before it opens: what is typed, cleared or filled reaches the rows that show, as under any filter; they are no step of Undo and no change
  to be saved; a chip takes one off; Save lifts what still stands as the view had it, for it was the reader's alone; what was changed in the list is the sheet's own, and so is a filter ticked there again, though it reads the same. The order of the view does not come along there: a sort in that Edit moves the rows. On a phone the line under the sheet stands over the bar at the foot on every source.
- **Looks that were not saved (with step SV1's keeping)**: what was changed in such an Edit and not saved is kept on the device as typed words are, by the one keeping (`PORTAL.unsaved`), and offered with Go on as
  the source is opened again. Its mark is "look.": a source that is put in use while typed words wait does not take them as looks, nor the other way round; then only Let them go is offered, with why. The acts
  are those of the sheet itself, whatever order its rows were looked at in, and they come back as one step of Undo.
- **What a reviewer met who did not build it (24 December 2026)**: a file's source of 40 rows that a dashboard drew on took data (5000 typed, saved, the dashboard with it): the exception for a small file (step DA4c1) is gone,
  by the owner's word of 23 December, "maintaining the sanity of an existing data source which is connected to a dashboard is key"; typed, pasted and started-empty sources, and a file's source typed over before this step
  (`pgLegacy`, `source.free`), stay as they were; a small file's source is typed over only while nothing draws on it, and `source.free` is given to none anew. A slide's own table linked to a small source reads it as any other (9590). The total row was counted with the rows (a sum twice as large) and went
  missing in the view once the rows were sorted. A look on a chosen row painted the whole table: rows take none, with one reason, while the row of headings does; a range takes it on its whole columns, and from then on those
  columns are what is chosen. A refusal gave way to another line as Enter moved on: it stays until the next press or act; on a phone it lay behind the bar at the foot, so the app says it over the bar, and a second tap on a
  cell says it. A cell pressed opened Rows and columns, nearly all greyed: Look opens. Small chart was put on where it could draw nothing: greyed with why, there and on every sheet (`PORTAL.cells.sparks`). Looks brought back
  over a hidden column were painted without the rest being laid again. Words typed and not saved before a dashboard drew on the source were said not to fit, as if the source had changed: now it is said that something
  draws on it, and they can be copied, here and on the source's page.
- **What the second press found (24 December 2026)**: with the total row on, a kept filter gave 458.75 in Edit and 2,047.25 in the view, for its formula was a SUBTOTAL and the view asks the filter as the reader's own. The
  coordinator: it adds up the rows that show, in both, and its hover says "15 of 60 rows". What stands in the row may say SUM or SUBTOTAL, by which was put on first: `footOver` reads both as the sum of the rows that show, and
  `picked` writes it over the rows it holds, so a search, a filter and an order of the view answer alike; the blue line of totals stands no more while it is on. A formula of another kind in that row is worked out as it
  stands. A filter put on in the view went as Edit was pressed, though the order came along: both come along now, the reader's own there too (`visits`), taken off by a chip and never kept; the button of such a column makes it
  the sheet's own, so its list offers every value again. Two looks not saved went as a newer file was used in the middle of Edit, for they were kept as the acts that made them, which fit those rows alone: they are kept as
  the look they make, by the columns' keys (`looksOf`), laid on the new rows (`looksLaid`), one step of Undo. On a phone the line under the sheet lay behind the bar at the foot after Edit and after the first tap: it is held
  over the bar, and what the view said over that bar goes as Edit opens (F236). A column a formula works out has its sum in the Total row too, kept nowhere (F235); a file "With its formulas" holds every row, so a kept
  filter is lifted for it and formula and result agree (F234). On a chosen row the font, the colour dots and the bar's colour arrow looked live: greyed with the reason, by two lines of `templates/panel.js` that ask the row's own `off`.

Checks: `tools/check-cells.mjs` part 29, `tools/check-sheetface.mjs`, the walk's blocks "OE1", "OE1, second part", "OE1, third part" and "OE1c"; the presses D77, D80, F85 and F240 of `tests/points.json`.

## What a column wears holds through a save and a newer file (step HF2, points F334 and F335, 24 December 2026; decisions 10007 and 10009)
- **F334, what was wrong**: Money put on a column of a data source that a dashboard reads; after Save the cells showed "undefined 2.5". The card Number's Money in the app's own sign is the form
  `{ k: "cur" }`, which names no currency (`cur`). A source in use keeps the form with its look by the column's key (`look.wear`), and its sheet is laid from the record: a cell's words are the
  record's figure written "as its cell is typed" by the one rule `figWords` (`PORTAL.cells.rules`, step IN2, part B). That rule knew only a file's money, which always names its currency, and
  looked the sign up by no name. It stands since step IN2 wrote a cell's words by its column's form (24 December 2026); a source nothing reads keeps its typed words and never asked the rule.
- **The rule**: under money that names no currency a cell's words are the figure as it is, with every digit it has; the form the column wears writes the sign as it is drawn (`curSign`: the
  app's own). Under a named currency, a per cent and hours the words are as before ("$10.50", "25%", "14:30"). Nothing is mended in a screen: the page, a reload, the sheet in Edit, the copy of a
  download and what a save compares all read the one rule.
- **Held by**: `tools/check-sheetface.mjs` (a file's source whose column wears the form: its sixty cells word for word the record's figures; red without the rule: "undefined 0.25"), and the press
  of F334 (a figure below zero too; Undo and Redo of the form, Save, a reload, the dashboard's tile unchanged, the downloaded page, the downloaded workbook brought in again).
- **F335, what was wrong** (the steps of the reviewer who found it): a list whose column Units holds a word among its figures ("x"); a dashboard reads it; Edit, Money on Units, Save: €1,010.
  A newer file of the same columns with figures alone in Units: 5,000. Money, Bold and the column's width were gone. A column of words is a grouping (key `d2`), one of figures alone a
  measure (`m1`): the newer file's column is found by its heading and its kind, so it came back under a new key, and the look, kept by the columns' keys, stayed on `d2`, which no column has.
  The order of the columns never decided. It stands since a look is kept by key (step DA4e1) beside an alignment by heading and kind (step DA3c).
- **The rule (decision 10009)**: a look follows its column to the key it has now. `PORTAL.sources.look.follow(look, to)` (`templates/sources.js`, pure: `to` { the key before: the key now })
  names every place of a look that holds a column by the new key: `order`, `hide`, `cw`, `wear`, `top`, `end`, and a colour rule's and a filter's column in `tb`. It is asked in the one place
  that knows a column went and came back under another key: `went` of `templates/ingest.js`, which already tells the formulas of other sources (`keys`, `PORTAL.sources.keyNow`). The other
  way round too (figures alone before, a word now).
- **Beside it, the same cause as F334 by other doors**: Money given in the app read "undefined 100" after a newer list by Replace in the same order, and "undefined 10" in every cell, old rows
  and new, after Add to the existing data (a list onto a list, a workbook onto a workbook, in use or not): wherever the sheet is laid from the record, `figWords` was asked. With F334's rule
  all of them stand. A workbook's own Money is the file's: when the newer workbook writes plain figures they show plain, when it writes money they show money (decision 9799: the file's form
  comes with each file; a form chosen by hand wins); that is held too.
- **Held by**: `tools/check-sheetface.mjs` (the two files aligned: the column under its new key, its place, width and wear with it; red without the rule) and the press of F335: the reviewer's
  steps with Bold and a width, a reload and the downloaded workbook; Replace and Add, a list and a workbook, in use and not; a workbook replaced; a workbook's own Money; another order with a
  named sign. On `main` it reads 5,000 and "undefined 100", "-undefined 5", "undefined 18.5".
- **Named, not mended**: what else is kept by a column's key stays behind when its kind changes: its rename (`names`), its kind chosen by hand (`kinds`), a kept filter (`filters`), its
  data rules (`checks`), and a dashboard's charts drawn on it (the point F280).
- **The review's find, the same rule's per cent (F334)**: Units 120, a cell chosen, Per cent: 12,000%. After Save 120%; after one more edit and Save plain 120, and Money put on another column was
  gone at the save after its own too. Two causes, both where the sheet is laid from the record. (1) A record keeps a file's per cents as they are written (25 for 25%) and every other figure as it
  is; `figWords` wrote a per cent sign under any per cent form, so 120 became the words "120%", a hundredth of what the form had shown. The same reading stood in the downloaded workbook
  (every per cent divided by a hundred) and in what the formulas of other sources read. One rule now, `PORTAL.sources.perKept`: per cents as written only where the file itself
  writes them (`filed`, the record's `forms`), asked by all three; `figWords` takes the file's own form as `own`. (2) The sheet as the file gives it was handed the form chosen in the app as
  if it were the file's, so the next save, which keeps a form only where it is another than the file's, took it for the file's and dropped it. The base sheet wears the file's own forms
  (`nf0`); the chosen one is laid over it with the look.
- **The second review's find, a file's own per cents under another form (F334)**: Share written 25% in the file, a dashboard reads it; Money on Share: €0.25; after Save €25, at every later save and after a
  reload, and Per cent chosen again read 2,500%. `figWords` wrote the sign only while the form laid over the column was Per cent, so under Money the record's 25 became the words "25". On `main` too at the
  first save; there the next save lost the form and brought 25% back. **The rule**: what a record's figure is worth is said by the file's form alone, never by the one laid over it: the words of a file's per
  cent are "25%" under every form (`own` of `figWords`; an hour of the file "14:30" likewise), so the sheet before a save, after it and after a newer file reads the same words. `PORTAL.sources.perKept(d, key)`
  asks no form any more: the downloaded workbook writes a quarter and another source's formula reads a quarter, whatever the column wears. "As typed" over a file's per cents is the file's own 25%, so no form is
  kept for it. A record kept before the mend is mended as it is opened: its figures never changed, only their words.
- **A filter on such a column is in the cell's figures**: at least 0.25 under Money, at least 25% under per cent, in the view as in Edit (`perOf`, `inRecord` of `templates/sheetface.js` ask the record a hundred
  times that). Before, the view asked 25 where the cell held a quarter, so a filter taken along into Edit hid every row.
- **A form goes into a file with the decimals the app shows (the third review's find)**: 0.25 under Number was written with the form `#,##0`, so the workbook showed 0 (12.5 showed 13, on `main` too): a form that
  names no decimals shows every decimal a figure has, and the file was not told how many. One rule, `nfShown(nf, x)` of `PORTAL.cells.rules`, gives the form with the decimals its cell shows, asked by all three
  that write one: a source's rows and a kept sheet (`PORTAL.sources.sheet`) and a table on a slide or a dashboard (`tsheet`), its total too (162.5% was written `#,##0%`). For Number, Money, Per cent, Short and
  one's own; Accounting has its two decimals in both. A cell that says "25%" and wears Money goes as money. `tests/percent-before.json` was recorded by the writer that lost the decimals: a file is held to it by its
  cells, their values and their forms, the decimals by a check of their own (`tools/check-canvas.mjs`, 32 cells red without the rule). A source's column under Short goes as its plain figure, every decimal, as before.
- **Held by**: `tools/check-sheetface.mjs` (eleven forms and As typed on per cents, hours and plain figures: the same before Save, after it, after the next, and Per cent chosen again; the filter; the workbook and
  the formula; red without the rule: "25", "2,500%", 134.5 for 1.345) and the press of F334 (a list and a workbook, in use and not, a source with cells of its own, the download, a newer file, a formula, the tile).
- **Named, not mended**: a plain figure given Duration keeps its hours' words after a save, so Per cent chosen then still shows the hours, as on `main`; a filter kept by `main` in Edit while such a column wore Number was kept as 20 for the 25 the cells then showed, so it reads "at least 2,000%" and lets no row through until it is taken off; a dashboard and a column's card say a file's per cents as
  the file writes them (33.6 on average) whatever form the sheet wears; the record that `main` wrote as words ("undefined 100" on a source nothing reads) stays as it was written.
