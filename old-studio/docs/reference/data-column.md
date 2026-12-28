# Data Factory: a column's card (the full text)

The full text of the rules that `.claude/rules/data-column.md` holds in short: a column's card on a data source's page. The sections
of steps DA3e and DH2 stood in `docs/reference/data-page.md` until step DC1 (23 December 2026) and were moved here as they stood; the
rest of DH2 (the page itself) stays there. Read the part you change here before changing it.

## A column's card, compact (step CC1, decisions 9592 to 9599)

The owner, 23 December 2026, on a picture of the head's button Checks with its panel open: **"I think we do not need a separate tile and a sidebar for checks. This can be covered every time a user
selects a column: the right panel that opens up. In that, for each column, the checks can also be shown. Let's avoid unnecessary, too many things, which is kind of duplication."** (chosen: "Off the screen,
no mark"). On a picture of the card of City: **"Why do we need to make a chart at a column level? It doesn't add real value. Also, on the right column, there's a lot of space used between different lines. I
think we can represent this in a little more compact manner. That way, scrolling can be reduced."** (chosen: "Off the card and out of the code"). **"Follow the same design that we are building it for the
right panel in edit cells, so it looks consistent. Tile size and everything. Let's use a consistent approach."** On the mock (`docs/briefs/mocks/column-card.html`): **"Build the compact card"**. The brief: `docs/briefs/CC1.md`.

- **One form (9592).** `secsOf` in `templates/views/data.js` describes the card for `PORTAL.panel.build`: About this column, Most common, Look and Rows say `form: "top"` (step PV1), so their headings, tiles, gaps and the
  number of tiles to a row are the table's panel's; Checks keeps the panel's switches. The order is About this column, Most common, Look, Checks, Rows. The same card stands in the view's panel and in the sheet's (`cardOf`).
- **What says most (9593).** `PORTAL.sources.leads(kind, facts)` gives `tiles`, `line` and `rest`. A grouping: Filled, Different, Empty; then More than once of a column that names its rows, else Shortest and Longest. A
  figure: Smallest, Largest, Average; then two of Filled, Total, Middle value. A month: First, Last, Filled; then Different and Empty. A fact that is not there gives its place to the next of the order. Filled is the share of
  the rows that say something, never "100%" where one is empty and never "0%" where one is not. The first tile is what the column is, in one word (Grouping, Month, Figure; in full on hover): pressed, its five choices open under
  the tiles as tiles; where the kind cannot be changed the tile only says it. The tile Empty shows the empty rows alone, or leads to the check that found them. A tile that only says a value is no button: the panel's
  `still(ctx, key)`, asked of section 17's coordinator for this step, with a tile's word and hover as a function of ctx.
- **Show all (9594).** `behind(row)` hides a row until `CARD.open.all`; nothing of DA3e, DC1 and DC2 is gone: the other facts two to a line with Show them, the way to Tidy, look-alikes, the small pictures, then under a heading each
  Where it is used, Formula, Where it comes from, Changes. What is opened (Show all, the kinds, the values) holds while that column's card stands, also across a redraw; another column's card begins shut. The card's head says how many places use the column.
- **Most common (9595).** `valueList`: five values, a line of 28 pixels each (44 by touch): the name, a bar as long as its count beside the commonest's, the count and its share. Show all opens every value in its place, ten in view, with the field
  past ten values; Show fewer shuts it. A press is the column's own filter, as in step DC2. In a column that names its rows every value stands once, so the card is folded until the reader opens it.
- **Look and Rows (9596).** Hide, Fit width, Hold here, Sort; the tile Hold here is lit and reads Let go while the columns are held up to this one. Sort is the heading's own arrow (`api.sort(c)`): each press the next of its states, the tile lit
  while the rows stand sorted by the column (`api.sorted(c)`, its words on hover). In the view nothing but this card offers the rows' size and the look's Undo and Redo (Ctrl+Z by the keys alone), so they stay in it, as
  the brief asked where no other place has them: a card of their own, Rows, the last, folded at first since they are the whole table's; its head says the size in force.
- **Make a chart out of the code (9597).** Deleted: the card's group, its small chart (`cardShot`), Place on… and Collect (`cardActs`, `cardMenu`, `cardSlide`, `cardSay`, `cardId`), `PORTAL.shell.pages.place`, the value `chart` of
  `PORTAL.sources.column` (and `summary`, which only the old card's heads said), their words, styles, Help and checks. `PORTAL.sendto`, `bkInbox`, the basket and `PORTAL.inserts.column` stay: others ask them. The core table's rows Chart and Collect
  while reading name no state on data, which Admin Control draws as a dash; a switch kept there before is cleaned as it was and decides nothing.
- **Checks in the card alone (9598).** Deleted: the head's button `#ds-health` with its dot and count (`chkTile`), the panel of every column (`chkPaint`), `CHK`, their words and styles. The rules (`PORTAL.datarules`), what is kept, the health on a source's
  tile, the check of a newer file and Show them are as they were. The thin line at a heading's foot (step DA5a) stays: the coordinator's word, 23 December 2026, since the owner was not shown it when he chose; no new mark is added.
- **Measured (9599).** At 1440 by 900 the card of a grouping of fourteen values is 734 pixels, an ID's 636, a figure's 542, a day's 502 (tiles of 64, step PV1b), in a panel of 776; before, 1,307 for City.
- **Limits**: with Show all open the card is as long as what it holds. At 390 pixels the sheet from below shows a part of the card at a time and scrolls, as every panel does.
- **Checks**: `tools/check-sources.mjs` part 4k, `tools/check-core.mjs` (the third surface), `tools/check-panel.mjs` (`still`); the walk's block "CC1: a column's card, compact", and DA3e, DH2, DC1, DC2, DA5a, DA5b, TE2d brought up to date.

## A column's card and Make a chart (step DA3e; decisions 9123 to 9127)

**(Since step CC1, above: the card's form is the compact one; Make a chart, Place on… and Collect (decision 9127) are out of the code, and Chart and Collect have no place on data.)**

The brief (`docs/briefs/DA3e.md`, the coordinator of 21 December 2026), the last part of DA3 (`docs/briefs/DA.md`), the mock's moment 5:
"A click on a column's heading lights it and the side pane shows its card: its kind as the rail of today's Column kinds, its profile
(empties, values, smallest and largest, the commonest with bars), the checks proposed for it, and Make a chart (the chart a column
makes, placed on a dashboard or a slide)". The checks proposed are DA5's; nothing of a cell is edited here.

- **One rule of the card, `PORTAL.sources.column(record, key, facts, o)`** (`templates/sources.js`, pure, `tools/check-sources.mjs`
  part 4k): the card of one column as values: its name, kind, words and icon; `kinds` the choices of `PORTAL.sources.KINDS` in their
  order with the one in force lit, or null where Column kinds does not change it (a column of the reader's own, changed where it was
  made; every column of a source of the portal's own, whose readers fix what each column is); `summary` the one profile's line
  (`PORTAL.profile.line`); `facts` in one order (Values, Empty, Distinct; a figure's Smallest, Largest, Average; a month's First and
  Last); `top` a grouping's commonest three with their share; `chart` the chart that column makes by `PORTAL.inserts.column` (the
  measure the source's first figure added up, else its first averaged, else the rows; an averaged figure is a ratio, a big figure).
  The facts are the one profile's, handed in (asked once for the source by the ledger's `once`, as the grid's filters ask it), never
  counted again; the words of a count, a figure, a month and a share are the page's own writers (decision 9123).
- **(Since step TE2d, 23 December 2026: what follows of the head is gone from the code: a column's card opens as its column is chosen in the one sheet, by its name or its letter; `docs/reference/data-sheet.md`, "A data source's view and its edit are one sheet".)**
  **The grid's head knew a card (decision 9124)**: a place that opens a column's card gives the one grid `onHead(c, button)`
  (`PORTAL.grid`, read mode): each heading is then its kind's slot, its name as a button (`.gd-n`, "About the column …", pressed while
  its card stands) and the sort as an arrow beside it (`.gd-h.gd-so`, "Sort by …", the arrow's drawing showing the order), then its
  filter; a click never does both, and the keys go name, arrow, filter as they went heading, filter. `light(c)` lights a column (its
  head the accent's edge, its cells the tint, drawn again where they stand; -1 none). A place without `onHead` (the lines window) keeps
  its heading that sorts, as it was. A heading with a card is wider by eight letters, at least fourteen, so its name stays readable.
- **The card in the one side panel (decision 9125)**: `PORTAL.shell.dock("ds-card")`, the slides' pane's card (on a phone and below
  820 the sheet from below, over the tab bar), its head the kind's icon, the column's name and ×, its body the one panel builder
  (`PORTAL.panel.build`, kind `column`): **Kind** (summary: its words) with the row "What it is", the five kinds as icon tiles named on
  hover, where the reader may change pages and Column kinds changes it, else its words; **Profile** (summary: the profile's one fact)
  a row a fact, name left and figure right, and a grouping's commonest three with their bars; **Make a chart** (summary: the chart's
  title) the chart drawn small and live (`PORTAL.farNode` from the source's own page key, in `PORTAL.chooser.live`, as Bring your
  figures draws its gallery), then Place on… and Collect. The page makes room for it (`html[data-colcard]`) as for the front page's
  panel. A second click on the same name, Escape (when no window or menu stands), a click elsewhere (a row, the page's head; not the
  card, its menu, a window over it or a column's head: sorting or filtering keeps the card) and leaving the page shut it; a redraw of
  the page keeps it on the same column; typing the figures shuts it.
- **A kind changed there is Column kinds' own change (decision 9126)**: `PORTAL.shell.pages.kinds(id, { <key>: <kind> })`, `pgKinds`
  with the kinds chosen, the same `IN.page.rekind` and `pgSave` with no window, then `pgAgain`: the reader stays on `#data-<id>`; the
  dashboards drawn from it follow when opened next. Column kinds' window stays as it was.
- **Place on… is the one Send to (decision 9127; "A new dashboard of …" deleted by step DH2)**: the house's one menu (`.mn`, `PORTAL.away`) lists the dashboards drawn from the
  source (its "Used on", each once by `PORTAL.sendto.targets`), "A new dashboard of <source>", each slide of the reader's own and "A new
  slide"; what lands is `PORTAL.sendto.land`'s live reference to the source's page and the chart's description (the source's own
  dashboard takes it as a chart of its own), never a copy of a row. A dashboard takes it in its inbox (`pages.place`, the shell's one
  landing `bkInbox`, which the basket's "Add to this dashboard" asks too); "A new dashboard of …" is `pgDash(id, null, [tile])`, the
  tile in the new dashboard's inbox before it opens; a slide is `PORTAL.shell.slides.put` (the canvas's one rule of tiles on a slide).
  The card says once where it went with the way to it ("Open the dashboard", "Open the slide"); the reader stays on the page.
- **Admin Control (the core engine's table)**: Chart (`chart`) reads `"data": "on"` and its `at` names the data page, asked as
  `PORTAL.core.allowed("chart", "data")`: off, the card has no Make a chart and stays (Kind and Profile are data's own, no row);
  Collect while reading (`collect`) reads `"data": "on"`, asked as `PORTAL.core.allowed("collect", "data")`: the card's Collect puts
  the chart in the one basket (`PORTAL.collect`, collected on `data-<id>`), pressed while it is there, a second press takes it out. A
  switch changed acts on the card at once (`portal:core`). The rail of the data page names Chart alone and no screen draws a rail
  there (`PORTAL.inserts.rail` never asks it).
- **Not on this card**: a source of the portal's own has no Make a chart (its page draws no chart from its table), no Kind choices;
  the checks proposed (DA5), steps (DA4) and an edit of cells are not built here. A kind changed reloads the page, so the card is shut
  after it (it is opened again with a click).
- **Volume**: the card reads the one profile asked once a source (93,781 rows of the sample's sales file: the card opens at once
  after the first profile); the grid lights a column by drawing again the rows in view only.
- **Checks**: `tools/check-sources.mjs` part 4k, `tools/check-core.mjs` (the third surface: Chart and Collect working switches on data),
  the walk's block "A column's card (plan step DA3e" and the Admin Control block (OL0) brought to Chart and Collect on data.

## The table's look in the card (step DH2, decisions 9281, 9283 and 9284; the owner's words stand in `docs/reference/data-page.md`)

**(Since step CC1: Place on… is gone; the rows' size, Undo and Redo are tiles of the card Rows, `#ds-rows`; decision 9284 stands.)**

- **None from a column's card (decision 9281)**: Place on… lists the dashboards drawn from the source and the slides; "A new dashboard of …" is
  deleted. The page simply does not add it: `PORTAL.sendto.targets` never held it and knows no surface. Where no dashboard draws on the
  source the menu begins with the slides, with no dividing line over them.
- **The rows' size, Undo and Redo in the card (decision 9283)**: rows of the section Look, under Hide, Fit and Hold (and a phone's Move left and
  Move right): Row height, the panel's `seg` of icons alone (`#ds-rows`, its choices by `data-v`), and Changes, the panel's `acts`
  (`#ds-look`: `#ds-look-undo`, `#ds-look-redo`), each off while it has nothing to do. Never buttons of the page's own. They act on the whole
  table, whichever column's card is open; one line of `PORTAL.history` for the visit and `pgLook`, as before.
- **A change paints the card in place (decision 9284)**: the section's rows read the look as they are painted, so `lookCard` asks the panel's
  `paint` and never builds the card again: the card keeps its scroll, the button keeps the caret, the small chart is not drawn afresh. A
  column that is hidden has no card: it shuts, as before.

## Where a column is used, its formula, where it comes from (step DC1, decisions 9288 to 9297)

**(Since step CC1 the three sections are groups behind the card's Show all; what they say and their rules are as below.)**

The owner (23 December 2026, D-27), on a picture of the column Region's card: **"This is an interesting capability, showing details on
the right bar for a column, but I think we can show more details, which helps the user, than just a few. What more can we show for a
given column? If there is a formula involved, we can show that. If this is used in a dashboard, which dashboard can we give a link to?
What other properties of this column can be shown there? It's a very interesting concept."** To the proposal and its two steps: "yes".
This is the first step (`docs/briefs/DC1.md`); the deeper profile and the changes are DC2.

- **Three sections over Profile (decision 9288)**: after Kind come Where it is used (`#ds-c-used`), Formula (`#ds-c-made`, only for a column
  of the reader's own) and Where it comes from (`#ds-c-from`), each a card of the panel that is shut or open as the reader leaves it
  (kept per kind of panel, as every section is). `cardMore` in `templates/views/data.js` makes them, through `PORTAL.panel.build`; a
  list stands under its small heading, a link a line (`ds-pg`) and, quieter, what it is there for.
- **Where it is used (decision 9289)**: Dashboards (one line a tab that draws on it, "Detail · as a measure"; as a measure, as a grouping, as
  a chart's filter, a filter of the page, in the saved view "…"), Slides and other pages (the slide by its name with its presentation and
  the chart's name; the home; another page), Joined by this column with, Your columns that read it. The section's head counts the places.
  Nothing: "Nothing draws on this column yet." The checks stay the section Checks'.
- **The links (decision 9290)**: a dashboard opens on the tab named (the engine's own `kpiLive.tab`, for the visit), a slide where it
  stands, a source its page; a column's opens that column's card in place, the caret on the card's cross.
- **The rule of it, `PORTAL.sources.uses` (decision 9291)**: pure, on the records as they are held (heads will do). Who draws from the source
  is `readers`; a column is named by its key as `rekey` and `adopt` name it, as a value or as a key of a tile; joined, a figure goes
  by "j<the link's id>_<key>" on the other source's dashboards. What is written for people (a title, a note, a name) and a filter's
  values are passed over, so a value that reads like a key is no use of it. A trend, a forecast and what changed read the months
  though they do not name them. A page's filters are its opening view's own (`shown`), else the dashboard's list with the columns of
  one's own, else every grouping; the month always, as the page draws them.
- **What a dashboard opens with (decision 9292)**: a dashboard with no view of its own keeps no tiles: `pgOpens` (`templates/shell/documents.js`)
  makes them from the record's columns alone by the engine's own rules (`PORTAL.kpiHost.described`, then `picked`, `fill` or `auto`), so
  nothing is drawn and no engine is woken; a chart placed elsewhere by its id (`std`) is found among them. `srcUses` hands this over
  with the records, the kept tiles, the slides' canvases, the home's tiles and `linkable`'s offers; nothing is kept, no row is read.
- **Formula (decision 9293; its sentence is this very column's since step DC2, decision 9339)**: the one sentence of what such a column does is `PORTAL.sources.columnLine(kind, eg)`: Add a column's `#col-line`
  asks it with its example, the card with the column's own names and sign ("plus" and "divided by" added to "minus" and "times").
  Then its groups with their values (twelve groups, six values each at most) and what is in no group, or its ranges by the names the table
  shows (`ranges`, `derive`'s own), and the columns it reads as links.
- **No change in place (decision 9294; replaced by Change it, step DC2, decision 9338)**: a column of one's own can today only be added and taken out, so the card says "To change it, remove
  it and add it again." and offers Remove the column, `pages.drop` as its chip's cross asks, done by a second press.
- **Where it comes from (decision 9295)**: "Column 3 of 24" (the file's order with one's own columns after, whatever the table's look; its letter
  once TE2 shows letters), the file's own heading where renamed, the file's name or "Typed or pasted figures", "A column of your own", and
  Can be joined by it with: `linkable`'s offers for this column (`pgLinkable`, asked by the window Join too), less those already joined
  by it. A join brings figures to a dashboard and never a column into the table, so no column says "By a join with …".
- **A source of the portal's own (decision 9296)**: its pages are drawn by their own code, so the card names the pages that read the source and
  not which column each reads; it has no Formula and nothing it could be joined with.
- **What landed is said by the app's one message (step EN9's rule; decision 9290 too)**: the card's own line under it ("… now shows on …", "On “…”", with the
  way to it, step DA3e) is `PORTAL.said.say` at the foot, its way a button of the message; it has no Undo, as before. Remove the column asks
  twice by the panel's `confirm`, which is `PORTAL.said.sure`. Never a message or a "click again" of the card's own.
- **When (decision 9297)**: worked out as the card is made (opened, or drawn again after a change of the source), once (`uses` of the ledger);
  never at a scroll, a sort, a key or a change of the look. The budget `data.card` holds it at 250,000 rows.
- **Limits**: a figure of the source inside a formula typed on a slide's own table is not named (the table keeps its cells, not the
  column); a page of the portal's own is named without its columns.
- **Checks**: `tools/check-sources.mjs` part 4q; the budget `data.card`; the walk's block "DC1: a column's card says where it is used"; DA3e's
  check of the dark panel waits for its colour (as the theme changes, `html[data-mode-shift]` lays a cross-fade of 0.2 s over the
  whole screen, up to a third of a second late; the check read the colour at 300 ms, so in some runs in the middle of it).

## The deeper profile, the changes, and Change it (step DC2, decisions 9330 to 9340)

**(Since step CC1 the section Profile is the card About this column and Most common: what says most as tiles, the rest behind Show all; Distinct reads Different.)**

The second step of the owner's D-27 (his words above; to the proposal: "yes"): sections 4 and 6 of the proposal, and the way to change a
column of one's own (`docs/briefs/DC2.md`).

- **Profile, by what the column is (decision 9330)**: the facts of before first (Values, Empty, Distinct; Smallest, Largest, Average; First,
  Last), the rest under them. A grouping: every value with its count, its share and its bar, the commonest first, in a list that scrolls in
  its own place, six in view; past twelve values a field finds one by its words; Shortest and Longest (by their characters, where they
  differ); Probably one value. A column that names its rows (`PORTAL.profile.id`: more than one value and as many as 19 in 20 of the
  rows that say something, the rule Add a column orders its groupings by): More than once, how many values. A figure: Total (never of an
  averaged one), Middle value, Zero, Below zero, Far off, Words, no figure, and How the values spread. A month: Rows by month from the
  first to the last, and Months with nothing, named (twelve, then "and N more"). A day is kept as its month, so a column of days says months.
- **The one profile grown for one column (decision 9331)**: `PORTAL.profile.more(table, key, facts)` works out what is dearer from the facts
  already there: a grouping's from its values, no row read; a figure's in one pass and one sort. `PORTAL.profile.rows(table, key, what, more)`
  gives the rows a fact names ("empty", "twice", "far", "words") when they are asked. The words and which fact can show its rows are
  `PORTAL.sources.deeper` and `column` (`show`, `check`). The months with nothing are one function with what `quality` finds. All of it stands
  between the app's marks, so a downloaded file does not carry it. `quality`, `say` and `line` are as they were, word for word.
- **Far off, the rule (decision 9332)**: put the values in their order and take the middle half of them, from a quarter to three quarters of
  the way. A value is far off when it lies further outside that middle half than three times its width. Under eight values nothing is called
  far off, nor where the middle half has no width (half of the values are the same). The picture How the values spread has twelve steps of
  one width from the smallest to the largest of the values that are not far off, and says that the others are left out.
- **Look-alikes, the rule (decision 9333)**: two values are probably one when their letters and digits are the same, capitals, spaces and
  punctuation aside: the rule headers are compared by, `PORTAL.sources.header`, asked and not written again. Two exceptions, so that values
  that differ on purpose are not named: a value with no letter in it is never one of them ("1.5" and "15"), and a sign that says something
  keeps two apart ("+", "#", "%", "<", ">", "=", a minus at the end, the point or the comma inside a figure: "A+" and "A-", "1.5 kg" and
  "15 kg"). They are named together with their counts, the commonest group first, twelve groups at most; nothing is merged.
- **Show them (decision 9334)**: a fact's rows are the grid's own state `only`, as the card Checks shows a check's (`prof:<what>:<key>`); a
  value, and values that are probably one, are the column's own filter (`filters`). One at a time: each lets the one before go. The button stays
  pressed while its rows show alone; a second press, or the chip's cross, brings every row back. After a save on the page they are found
  afresh. Where the section Checks has a check that found the same rows (never empty, a date, no value twice), the line reads In Checks and
  leads to it, opening the section where it is folded: what is off is not said twice.
- **When (decision 9335)**: `more` is asked once per list of rows and column (the ledger's `once`), at once for a table of up to 20,000 rows, else
  when Profile comes into view ("Working out more…" stands there meanwhile); a section the reader folded is not made until it is opened
  (the panel's `lazy`). Never at a scroll, a sort or a key: those only repaint which button is pressed. Only the values in view are elements
  (`PORTAL.grid.slice`); past the browser's tallest element the scroll stands for the way through the list, as the grid's does.
- **Words where a figure should stand (decision 9336)**: a figure column's cell that holds words is read as no value (step NF1). The reader
  now keeps which rows those are, by the figure's key (`words: { m0: [16] }`; places alone, never the words; a figure with none has an empty list; a list of more than 25,000 is cut by the store's
  one rule of parts, `PORTAL.sources.parts`, so no head holds it): `anyRead`; `IN.page.align`
  puts them under the page's keys, `add` where the rows stand now, `rekind` under a new key, and a grouping made a figure lists the names
  that were no number (they count 0, as before). They are among the empty cells too. A source kept before has no list and says nothing
  until its next file or save. A cell edited as a sheet: the words are not in the sheet (the table keeps none), so after a save nothing is left of them.
- **Changes (decision 9337)**: a section under Profile, there only where there is something to say: Changed by hand ("2 cells", a heading
  written anew one of them), Renamed from, The newest file ("Brought it in", or "Does not have it": its rows were added to a table that had the
  column). The cells are counted a column at a save (`edits` gives `at`) and kept with the head as `source.edits.by`, by the column's key,
  followed through a heading written anew and a kind changed; where cells were changed before they were counted so, no column says a
  figure until a newer file. `source.fresh` and `source.missing` are written by `align` and `add` and carried through a save of the sheet.
  Typed and pasted figures have no file to differ from and no count.
- **Change it (decision 9338)**: a button of the section Formula, over Remove the column. On groups and ranges it opens the window, as follows; on a column that calculates it opens the source's sheet with the Formula card, and its other kinds stand behind Change its kind (step OE1c, 9940, `docs/reference/data-look.md`). `pages.column(id, <the column's id>)` opens Add a
  column's own window filled in as the column was made (its kind, name, groups, ranges, figures and sign), its button "Change the column";
  the id is kept, so the key is and every chart, filter and tile stays. A grouping turned into a figure, or back, would take another key:
  that choice is greyed while something draws on the column, its reason naming the first chart ("The chart “Margin by area” on Slide 2 would
  lose this column."), else the filter or the saved view; where nothing draws on it the change is free.
- **The sentence (decision 9339)**: "Sales minus Cost, worked out for every row.", "Puts the values of Region into 2 groups.", "Sorts Sales into 3
  ranges.", with the columns by the names they show; Add a column's own line keeps its example (`columnLine`).
- **The small pictures (decision 9340)**: bars of the app's own look (`.ds-cspr`), each with its words on hover and for a screen reader
  ("100 to 105: 4 rows"); no chart engine.
- **Limits**: a look-alike of accents alone ("Orleans", "Orléans") is not named, as headers are compared.
- **Checks**: `tools/check-profile.mjs` part 4b, `tools/check-sources.mjs` part 4r (and 4k, 4q brought up to date); the budgets `data.card`,
  `data.cardMore`, `data.cardAgain` (`profileMore`); the walk's block "DC2: a column's card, the deeper profile".

## Tidying a sheet's columns (step TL1, decisions 9384 to 9395)

The owner, 23 December 2026 (D-29, `docs/handoff-data.md`): **"Don't forget to add a capability to remove duplicates, things like that ...
Make that easy."** Built as proposed to him (the ideas of that section, point 4), by the brief `docs/briefs/TL1.md`.

- **Six acts and one card (decision 9384)**: Remove duplicates (`once`), Trim spaces (`trim`), Capitals (`caps`), Split a column (`parts`), Fill
  the empty cells (`gaps`), Make look-alikes one (`alike`), each an act of `PORTAL.cells` (`templates/cells.js`, "tidying a sheet"), in the app
  alone (between the app's marks). The screen is one card, `PORTAL.tidy(host)` (`templates/tidy.js`), a description for `PORTAL.panel.build`,
  built as the card Formula is (`PORTAL.fcard`): it asks its place for the sheet, the columns chosen, one act and a repaint, and knows nothing
  else of it. The data source's sheet is its first host; a slide's and a dashboard's table come with TE3 and TE4.
- **Two rows are the same (decision 9385)**: where every ticked column shows the same words, a formula by its result, spare spaces aside (a
  save tidies them the same way). Capitals count: values that differ in capitals are look-alikes, another tool. A row that says nothing in
  any of the ticked columns (`PORTAL.profile.empty`: empty, "n/a", "unknown" ...) is never a double, so rows without an ID are not lost.
  The first or the last of them is kept.
- **Whole columns (decision 9386)**: a tool works on the columns chosen, else the column in hand, from under the headings (`head`: the place says its
  first row is the headings; else the sheet's own switch) to the last row that holds anything, never the total row. The headings are never
  changed, so charts and joins keep finding their columns. Remove duplicates compares by every column that holds something at first, each a
  tick; opened from a letter's menu or from a column's card it starts with that column alone.
- **Said before, done once (decision 9387)**: `ahead(s, a)` gives a walk: `more(cells)` reads that many cells and says when it is done, `sum()`
  what the act would do (cells or rows, formulas left, three examples of different values, the new columns, the groups). The act asked right
  after takes that walk's result and reads nothing again; what only chooses among what was found (which one is kept, a group left out) begins
  no other. The card reads 20,000 cells at once, more in runs of 12 ms with the page's turn between ("Counting…").
- **A formula and a merged cell (decision 9388)**: a formula's cell that would have changed stays as it is and is counted in words. An act that would
  cut a merged cell (a row of a merge across rows, a split inside a merge across columns) is refused with the table's own sentence.
- **Many rows at once (decision 9389)**: the rows that go are taken out in one pass (`taken`): a band that loses none is shared as it is; heights,
  looks and hidden rows go with their rows; where every row went is noted once (`tr`), in pieces marked `still` (every line left keeps
  its order), and a formula finds its line among them by halves (`PORTAL.formula.went`, `stays`), with the same answers as as many single
  deletes (held by the check).
- **Capitals (decision 9390)**: as a name every word begins with a capital (New York, O'Neil, but men's), as a sentence the first word and those
  after a full stop; a figure and a date stay as they are. An abbreviation is not known (USA becomes Usa): the examples show it before.
- **Split (decision 9391)**: at a comma, a space (any run of them), a semicolon, a dash (any of them) or a sign typed; as many new columns as
  the most parts found, headed by the column's heading and a number no other heading has; parts lose their spare spaces and an empty end;
  words the sign does not part stand in the first new column; the column itself stays.
- **Fill (decision 9392)**: a cell that says nothing takes the value above, or below: empty, spaces alone, or the app's own words for a file's empty cell of a
  grouping ("Region not given"). Words a person wrote for nothing ("n/a", "unknown", "(none)", "tbd") may be true: they stay, a value like any
  other, unless the switch "Also n/a and unknown" is on (`also`; off at first, there only where the columns hold any, with how many). Which is
  which is `PORTAL.profile.written`, beside `empty` and nowhere else; `empty` is as it was. Capitals and Split leave every word that says nothing. A row with nothing in it at all stays empty.
- **Look-alikes (decision 9393)**: the profile's rule (decision 9333), handed out as `PORTAL.profile.alike` and asked, on the values the sheet shows
  now. Each group is written as it is met most (spare spaces aside; the first in the sheet where two are met as often) and is a tick of the
  app's one list (`PORTAL.ticks`). Another spelling is not chosen here: Capitals, or a cell typed, comes first.
- **The ways to it (decision 9394)**: the card Tidy of the sheet's side panel, the six lines Tidy of a letter's menu, and a column's card: under More
  than once of a column that names its rows, Remove duplicates…; under Probably one value, Make look-alikes one…. They open the sheet with the
  column chosen and the tool in hand. Where the cells cannot be changed now they stand greyed with the reason Edit says; a column of the
  reader's own has none. A file's source in use keeps its rows: marked steps that play again on a newer file are DA4d's.
- **After, and the weight (decision 9395)**: the card says what was done in the place of the count until the sheet or a choice changes, so a second press
  does nothing twice; the app's one message says it with Undo. The card is read after the shell, so the start carries the rules alone.
- **Limits**: a record tidies spare spaces at a save, so Trim spaces finds them in what was typed or pasted since; a tool runs on whole columns,
  never on part of one.
- **Checks**: `tools/check-cells.mjs` part 18 (each tool on small sheets, 250,000 rows by 50 by counts); the walk's two blocks "TL1: …".

## A column of your own is added up or averaged as you say (step R-Total-1, 26 December 2026; the points F458 and F444; decisions 10205 and 10206)

- **A calculated column has the Kind of a figure (10205, point F458)**: Figure, added up or Figure, averaged, in its card (the tile Kind) and in the window Column kinds, beside the file's columns; no other kind, since what a
  column gives is its formula's. Share % with 50, 30 and 20 says 33.33 by the reader's rule of a rate and 100 once it is set to added up; without the 20, 40 and 80. A grouping or ranges of one's own have no such choice.
- **What is kept is a value of the source's look**: `look.tot`, { the column's key: "sum" or "avg" }, cleaned by `PORTAL.sources.look.clean` (a figure of one's own that is there, one of the two words, nothing else). So it is
  kept as an order of one's own is (`look.mine`): a rename, a changed formula, a Save in Edit, a newer file, a copy, a second tab and an earlier version carry it, and it is one step of the look's Undo and Redo (`totPut` of
  `templates/views/data.js`). While a formula gives words the choice rests; giving figures again, it holds again.
- **One place asks it**: `PORTAL.sources.isRate`, before `PORTAL.ingest.page.rated`. `derive`, the sheet in Edit (`F.grownAs`) and every drawing ask that, so the Total row, a group's line, a tile, a table, the pivot table, a slide's
  chart and the downloads say one figure. A column of one's own that reads another follows that one's choice, as it follows a file column's Kind. One written as a per cent stays one: added up it says 100%.
- **Its sum in a kept Total row goes along** (`pgKindTotal`, as for a file's column since RF2), so the downloaded workbook holds SUBTOTAL(9, ...) or SUBTOTAL(1, ...) and works it out again; a total typed another way stays as it was typed.
- **A column of a table typed on a slide or a dashboard (10206, point F444)**: the card Table has the row What it is with the same two tiles, for a chosen column (or a cell of it) that holds figures. Kept with the table
  as `kd` ([{ c: its place, k: "sum" | "avg" }]), cleaned by the table's one cleaner (`tkeys`), changed by the act `kd` of `PORTAL.cells`; it goes with its column when columns are put in, moved, hidden or deleted, and into a copy.
  `tbAverages` asks it after what a linked source says and before the reader's rule. A column linked to a source shows its Kind greyed with the reason. A chart made of the table (`tfigs` `kinds`) takes the choice into its data source.
- **Where nobody chose, nothing moves**: every column reads as before. The same column typed and from a file (F459, F481) is R-Total-2's, a divided and a joined rate (F421, F325) R-Total-3's.
- **Checks**: the parts R-Total-1 of `tools/check-sources.mjs` and `tools/check-cells.mjs`, the walk's block R-Total-1, the presses of F458 and F444.

## A kind chosen by hand stays (step R-Filter-2, 27 December 2026; the point F492; decisions 10239 and 10241)
Two kinds chosen in Column kinds, then a Save or a newer file whose cells read as one of the two by themselves: that choice was dropped, for the reader kept only what differed from its own reading and put its list in the place of the kept one. The next file with more words than figures read the column as a grouping again, and a chart that added it up said "Its measure is not in this data". One choice alone held, so it was seldom seen.
- **10239, one rule: a choice belongs to the column it was made on.** Every reading leads it once to the heading that column has now: at a Save by the column's place in the sheet (`went`, made by `pgWent`: a heading typed anew, two that change places, one that takes another's name, a repeated or an emptied heading, a column deleted beside them), with a file by the source's own columns, the names given to them and other letters. The choice of a column that is not there waits. A column that comes new under its heading takes it up (it is the same column come back, by a file, by rows added or typed in Edit); a column that stood in the source never does, whatever it is called now.
- **A column typed anew has two names (the second review)**: the one it has now and the one its file gives it, for the program that writes the file knows nothing of the new one. Its choice answers to both. Stock made a figure, called Left in Edit, and a file that still says Stock: Stock is a figure, 17, as on main; before this it was a grouping with no total, and Level made a grouping was added up to 9. For the names themselves nothing is new: in such a file Left is gone and Stock is there again under the key it had, as on main. Chosen first and typed anew then, or the other way round, is the same; with Add the rows stand under Stock beside Left, both as chosen. A heading that another column has now is that column's; where that one goes away with it, it was its own. A column typed in under the old heading in Edit, while the first one stands there, is another one. A name typed and typed over, which no file ever gave, is forgotten.
- **What it cannot tell**: Stock and Level change places in Edit, and a file still means them the old way. Its headings are the ones the source has, so each column takes the kind of the one called so now; main takes the file's side here and is wrong with a file that uses the new names. Nothing in the file says which it is.
- **Where the names are kept**: `alias` of the record ({ a heading a file gave: the one its column has now }), written by `pgChose` alone, only for a column whose heading was typed anew.
- **In the code**: `pgKept` says it to the reader before it knows what each column is, `pgChose` to what is kept (asked by `pgAlign` and `pgAdd`, through which a Save, a copy and every newer file pass: Replace, Add, a watched folder with and without autopilot, a drive, one tab or several). What waits stands among `kinds` under the heading its column had, as it always did; only where another column has that heading now it stands beside them (`waits`), and goes back once the heading is free.
- **What the sheet itself says comes last**: a column under the form Text names things, by the heading the sheet has now. It is told once, for that column alone, a repeated heading too; before, a second "Amount" under Text made the first one names.
- **What went wrong on the way (the first review)**: the choices were led to a heading typed anew twice, once by the Save and once by the reader, so a Text column that took "Amount" from its neighbour made that one a grouping (Total said nothing for 150, the rooms added up to 1,515); and Level's waiting choice won over the figure Stock that was called Level (nothing for 25). On main the second one went wrong too where Level was deleted in Edit.
- **The line of the names pressed on a source's page** gives every column another heading at once; a choice goes along by the column's place.
- **What nobody chose for is read as before**, and no kind is written down for it.
- **10241, Undo**: "Column kinds changed: <the source>" is said with Undo (`pgKindsPut` of `templates/shell/documents.js`), for the window and for the column's card. It gives the record back as it stood, so a column has its key again and the charts that drew on it wake up. It is there until the source changes again, as the Undo of a version brought back is. A figure of one's own keeps its Undo in the look's line (10205).
- **Where main says something else and nobody opened Column kinds**: a kind that Add wrote down for a column, or the form Text, stood under a heading; on main another column that took that heading got it. It stays with its column now. Nothing else differs (`tools/check-kindfamily.mjs`).
- **Checks**: `tools/check-kindstay.mjs` and `tools/check-kindfamily.mjs` (`tests/test_kindstay.py`: a made family of 1,020 sources told step by step, and every order of up to three acts out of twenty-three, 11,270 stories beside main and beside the plain answer; where somebody chose, the choice stands on its column; where nobody did, kind and total are main's, `tests/kinds_family.json`; 120 of them begun by main's build), the press of F492, the walk's block "R-Filter-2".

## A total says how it is made, and a column made a per cent is averaged (step R-Total-2, 27 December 2026; the points F459 and F481; decisions 10235 to 10238)

- **A column of figures made a per cent as a whole is averaged (10235, point F459)**, as one whose cells a file writes in per cent is and as a table typed on a slide has it: Growth with 0.1 and 0.2 says 15%, no longer 30%.
- **The one rule: the act alone** (the coordinator, 27 December 2026, after the step's review). A Kind is turned by a person's act on the whole column's form: the right click on its letter, its card, the bar or the keys with the
  whole column chosen, the painter pressed on its letter, a form pasted over the whole of it; and by the same act that takes the per cent off. At that moment, said there, one step of Undo with it. **Nothing else ever turns it**: no
  Save, no newer file, no rows put in or taken out, no count of how many cells look like a per cent. Per cents put on single cells turn nothing, on every cell under the heading neither: the total stays added up and says "sum"
  where it shows a per cent. Where all looks of a source are its columns' (its data is not changed here) a form given to one cell is its column's, so it turns.
- **Where the act is noted, and nowhere else**: in Edit by the sheet itself (`tn`, `noting` of `templates/cells.js`; asked by `PORTAL.cells.perSet`), so Undo, Redo and a page left with changes have it by themselves; once saved in the source's look, by the
  column's key (`look.per`, { key: 1 }). Nothing of it is written among the kinds (`kinds`, a calculated column's `look.tot`), so nothing of it has to be taken out of them.
- **One value for everything that draws on the column**: `avg` of the record is what the reader or a person says, and the acts beside it (`pgNoted` of `templates/ingest.js`; one's own column: `PORTAL.sources.isRate`). Every reading (a Save, a newer
  file, rows added) is made on the record without the acts (`pgBare`), so it reads as it did before the step, and they are laid on after it. The sheet asks `F.kindIn`, the look is laid by `PORTAL.sources.perLaid`.
- **Taken off again, the column is what it was**, since nothing else was changed. The note goes along with its column under a heading typed anew, to a newer file, into a copy and an earlier version, and goes with its column.
- **A Kind chosen by hand is the person's from that moment** (Column kinds, a column's card): it ends the act (`pgRekind`), and no act on the form touches it, with the per cent on or off. What Add wrote down among the kinds is nobody's choice
  and is marked so (2 of the note). A choice is led to the heading its column has now by R-Filter-2's one rule (`pgChose`), so the note never says that a person chose: `kinds` alone does.
  A column that was away and comes back under a heading whose kind a person chose meanwhile has that kind: the act yields (`pgNoted`).
- **One act, one step of Undo**: the column's own sum in the Total row becomes its average in the act (`turning` of `templates/cells.js`), and back; a total typed another way stays. The line under the sheet says it ("Growth shows per cents: its
  total is averaged now."); the line of sums at the sheet's foot says nothing of an averaged column, as before.
- **A source kept before this step does not move**: a column made a per cent then keeps its sum and says "sum" beside it, whatever is done to its rows; its Kind chooses the other, or the per cent taken off and put on.
- **Every total says how it is made (10236, point F481)**: "average" before each averaged total and each group's averaged figure; "sum" where the column is added up although the reader's rule would average it (`PORTAL.ingest.page.rated`: a name that says a rate, or
  figures that are per cents). Market share % with 60, 70 and 65 says "sum 195" typed on a slide and "average 65" from a file. No total changed its figure for it. A margin in money is added up everywhere, so it says nothing, and so do plain figures.
- **Where**: a table on a slide and on a dashboard, a data source's sheet, a table tile's Total row (a cross table's too), a pivot table's total, sub-totals and group lines; in the show, on paper (a slide, a dashboard), in the downloaded page and in the presentation file. A total typed as its
  column's own SUM, AVERAGE or SUBTOTAL says it too; any other formula says nothing. A row called Average and a value called Average say it by their name already. The downloaded workbook holds its SUM, AVERAGE or SUBTOTAL as before.
- **One rule and one drawing (10237)**: `PORTAL.howmade` (`templates/howmade.js`), never a word of a place's own. `of` says which, `lay` puts the word before the figure (after it where the cell's words stand at the left, between the sign and the figure of accounting), `fit` the same
  for the presentation file. The word takes what the figure leaves of its line: the word, else its short form (avg, moy., med.), else its sign (Ø, Σ), else nothing; no row is higher for it, no column wider, no figure cut (`.howm` of the stylesheets). It is said whole on hover and to a screen
  reader, and copied words hold the figure alone, since the word is drawn, never written into the cell.
- **A downloaded page (10238)** has not the reader's rule: each of its tables says which columns are averaged (`av`) and which say that they are added up (`ad`), a measure of its charts says it itself (`how`). The app never keeps them.
- **A file's own row of sums** under its rows (a workbook downloaded with its formulas and brought in again) says it as the Total row does (`sumRow`), whether or not the switch Total is on.
- **Checks**: `tools/check-totalacts.mjs` (`tests/test_totalacts.py`): every order of up to four acts on six small sources, each beside the plain answer and, where no act on the column's form is in it, beside `main`
  (`tests/totalacts_main.json`, written by main's own code): the sheet, its Total row with its word, a chart and the download; and, crossed with R-Filter-2, every order of up to five of: the per cent on and off, a Kind either way, a heading typed anew, two that change places, a Save, a
  file with the first headings, the Undo of a Kind. The parts R-Total-2 of `tools/check-cells.mjs` and `tools/check-sources.mjs`, the walk's block R-Total-2, the presses of F459 and F481.

## The total of a column that divides, and of a joined rate (step R-Total-3, 27 December 2026; the points F421 and F325; decisions 10262 to 10264)

- **What was wrong**: Paid each, Sales by Units. 100 by 10 and 100 by 50 are 10 and 2, and the total said 12, the two prices added up. The price of all is 200 by 60, 3.33. Called a rate ("Margin %") it was averaged: nearer, and still not the margin of the whole.
- **10262, the one rule**: the total of a column of one's own that is one division is the total of what stands over the line divided by the total of what stands under it, both over the counted rows in which the column itself has a figure. A row with an empty
  cell on either side, a word there, or a nought under the line has no figure of its own, so it counts in neither total: the total is the total of the prices one sees. It is so wherever a total stands: the Total row, the line under the sheet, a group's
  line, a filter, a tile by a member or by month, a table tile and its Total row, a cross table, a pivot table, a figure, a slide's chart and table, the downloaded page (also after a press there), the presentation file and the downloaded workbook.
- **Which columns**: one division, one column by one column, both added up (a column of the file, or one of one's own that is added up), with or without plain numbers that only multiply or divide: Sales / Units, 100 * Sales / Units, Sales / Units * 100%,
  (Sales) / (Units), Sales / (Units * 12), -Sales / Units, and "Sales divided by Units" of the older window. **Everything else is as it was**: a number added or taken away, a third column, two divisions, a division by a division or by a rate, a side that is
  averaged, two units in a side, a function (ROUND, IF, IFERROR, SUM), a fixed cell, the row above, another data source's column, a share of the total, a rank, a running total, and a formula written in a cell of a sheet or a table.
  A side that is no longer added up (its Kind, a per cent put on it) ends the division, and the column is what the reader's rule makes of it; so does a side that is taken out.
- **A per cent put on such a column is its form alone**: it was averaged with decision 10235, and stays the total by the total. The note is kept, so it is averaged if the formula stops being a division.
- **What is kept is nothing new**: the division is found in the formula whenever the table is worked out (`ratio`, `divided` of `templates/sources.js`), and stands beside the table as `over` ({ key: { a, b, n, m, sn, sm } }: the two columns, what their totals
  are multiplied and divided by in the record, and the same for the cells of a sheet, which write 25% where the record keeps 25). The key stands in `avg` too, so whatever knows that a rate is never added up knows it of this one: no pie, no share, no
  running total. Whoever works out a total asks `over` first (`PORTAL.figures.over`, `overOf`; a measure's `pair` in the charts; `dividedIn`, `divSum` in `templates/cells.js`), and never averages or adds up the column's own figures.
- **A list of single rows shows the column, each row with its own figure**, as it always did: a table of Every line (one with its columns chosen too), The records behind it with its spreadsheet, About this data, and the first two in a downloaded page. One question
  is asked in one place, `PORTAL.figures.each`: what is added up stands there, and a division that is no rate by its name (`each` of `over`; in the charts a measure's `each`: the row's own figure, how it is written, the total's words). A rate, the file's own or one
  named so ("Margin %"), never stood in these lists. The total of such a list is the two totals divided, over the rows it shows, and says "divided" (`PORTAL.howmade.told` within a sentence). A stock chart in a downloaded page reads such a price a row at a time too.
- **The line under the sheet** ("All 5", or "2 of 5 rows" under a filter; a sheet without a Total row) says it too, with its word (`F.foot`, `PORTAL.cells.divTotals`, a run of rows at a time). It says nothing of an averaged column, as before.
- **The workbook works it out again**: the Total row holds =SUBTOTAL(9,C2:C6)/SUBTOTAL(9,D2:D6), read by the app as this total where a row has no figure (`divAt`); in a file, where some row has none, both sums are asked of the rows that have one:
  =SUMIFS(C2:C6,E2:E6,">-999999999999999")/SUMIFS(D2:D6,E2:E6,">-999999999999999"). Under a filter it follows what shows, as every Total row does. A total typed by hand stays as it was typed.
  A Total switched on for a source nobody typed in is kept with its look alone and worked out as the source opens: it asks the division first there too, never the average.
- **A downloaded page** holds both sides beside the column, not to be seen as columns (`o_`, `u_`), so a press there divides the totals of what is left.
- **10263, the third way**: a column that is one division shows three tiles for its Kind, on its card and in Column kinds: Figure, added up; Figure, averaged; Figure, divided. The third is chosen while nobody chose, and is the way back: it takes the
  choice out of `look.tot` again (no third word is kept). A Kind chosen by hand wins, as before, and Undo of it gives back what stood. No other column shows the third. The word beside such a total is "divided" (divisé, dividido), short "div.", the sign ÷, by
  `PORTAL.howmade` alone, always said, as "average" is. In a pivot table's "Work it out as" the same way is called Divided; Sum, Average and the others stay to be chosen there. To be reviewed by the owner.
- **10264, a joined column says what its own source says of it (F325)**: a rate read from a joined source is averaged where it is averaged there (the reader's rule, or the Kind chosen there), added up where it is added up there, and follows when that is changed.
  Each value of the linked column brings its sum and how many figures it holds, so the average is over the other source's rows, each once; a row without a figure is no nought. It wears a per cent as it does in its source.
  A column of one's own of the joined source, a division or any other, is not offered at all: only the columns its file has can be joined, so none of them comes here as a division.
- **What a kept slide or dashboard says otherwise from now on**: a divided column nobody chose a Kind for, wherever a total of it stands, and a rate of a joined source. A pie, a tree map, a funnel, stacked columns, a share or a running total of such a
  column say that a rate cannot be shown so, as they do of every rate. Where "Work it out as" was chosen by hand in a pivot table, it stays.
- **Checks**: `tools/check-divided.mjs` (`tests/test_divided.py`): every order of up to three acts out of fourteen on seven small sources, asked in nine places, and a run of its own over formulas on both sides of the line, a table that is typed in, a formula changed in Edit
  and a joined source; each beside the plain answer worked out from the rows and, where nobody touched a division or a joined rate, beside `main` (`tests/divided_main.json`, written by main's own code with `--write`); the walk's blocks R-Total-3 and R-Total-3, second part (the lists of single rows); the presses of F421 and F325.
