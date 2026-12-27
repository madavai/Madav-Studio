# The charts' panel: the pivot table built by dragging, and the boxes every chart takes next

The full text of the rules of `.claude/rules/chart-panel.md`, in the owner's words where he said them. A step that changes a rule changes both
files. The area holds the pivot table (step PT1) and, as they are built, the panel of every chart (step CP1): the boxes fields stand in are one
component for both.

## The pivot table: its rules and its drawing (step PT1, first part; decisions 9696 to 9712)

The owner, 23 December 2026: "I don't know how strong our dashboard pivot table matches with [a spreadsheet program's] capabilities."
"Yes, the pivot table is not dynamic in our dashboards. It doesn't get the same [feel]." On the mock
(`docs/briefs/mocks/pivot-table.html`): "This is great. The only thing missing is the filters for the pivot." "Make it so friendly to use:
drag, drop, click options. The user should not use their brain. It's all drag, drop, pick, choose, click." "All of this will be in the
dashboard. The data source will only be the data source: no table, charts, nothing in the data source."

- **What is kept is one value of a pivot's description, `pv`, the four boxes** (decision 9696): `{ r: [field] Rows, c: [field] Columns (two
  at most), v: [value] Values, f: [field] Filters, lay: "side", tot: 0, xv: "tot", st: "shut" }`; a field `{ k, g, w, top, min, out }` (a
  grouping's key, a day's, or a figure's used as a group; how its days are grouped; a figure's step; the n largest of each group; those of
  at least so much; the names left out), a value `{ m | k, ag, as }` with a measure of one's own (`op`, `mb`, `per`, `uname`, `unit`) as a
  description names it. The same field may stand twice (the day by year, then by quarter; a figure as it is and as a share), which `dims`
  and `more` cannot say: that is why it is a value of its own. Six rows, two columns, eight values, eight filters (`PORTAL.pivot.LIM`;
  for a pivot alone the engine's `NDIMP` 8 and `NMOREP` 7, `widgets/model.js`).
- **One cleaner, `PORTAL.pivot.clean(pv, known)`** (`templates/pivot.js`, pure: no page, no screen, no store, no clock; decision 9697):
  values only, known keys alone, a field once a box, down the side or across and never both. The engine's `clean` asks `pvIn`
  (`widgets/pivots.js`) before anything else: the pivot cleaned, and **the engine's own slots written from it** (`m`, `op`, `mb`, `per`,
  `uname`, `unit`, `dims`, `split`, `more`, `pas`, `top`; `PORTAL.pivot.slots`), so every rule that reads a description by its keys (a
  column gone, its title, a press that filters the page, a template, the assistant, the file's viewer) reads true values. A key the data
  does not hold stays kept and `fits` says so (`pvWhy`: "One of its fields is not in this data."), never silently dropped. The store keeps
  a slide's chart by the canvas's rule of plain values, a template's and the assistant's tile name a pivot by `m`, `dims`, `split`: nothing
  of either changes.
- **A pivot made before opens as it was** (decision 9698; `PORTAL.pivot.read`): its `dims` down the side, its `split` across (its twelve
  largest, as it drew them), its measure as it was shown (`pas`), its further measures beside the total alone (`xv: "tot"`), its groups
  shut (`st: "shut"`), `top` on its first row; three groupings or more open level by level. A pivot no longer needs a grouping across.
  Slots changed by their own keys (an option's row, a form taken, an idea) are read again and what they cannot say is kept
  (`PORTAL.pivot.merge`, `pvCarry` in `putOpt`); the key `pv` sets the four boxes whole (`setKey`).
- **Days by year, quarter, month, week and day are one rule, `PORTAL.periods`** (`templates/periods.js`, pure; decision 9699; section 19's
  step C2 begins here): `key(k, g)` ("2026", "2026-Q1", "2026-03", "2026-W11", a day), keys that sort as text in the order of time,
  `name(key)`, `offers(days)`: Year, Quarter, Month where a source holds months alone (every source today: the reader keeps a date as its
  month), Week and Day too where it holds days. A chart's axis takes it in CP1.
- **The working out** (decision 9700; `PORTAL.pivot.work(pv, S)`): the engine (`pvSrc`) hands the lines its filters let through as line
  numbers, every field as a column of the page's every line (`PORTAL.columns.group`, a member by its name, a day by its period, a figure
  in steps) and every value as a column. A value that is a line's own figure (sum, average, count, different, smallest, largest, middle,
  spread) is worked out in one pass a level pair down the engine's columns, added as whole ten-thousandths as `colsOf` adds
  (`PORTAL.exact`); **every total is worked out from the lines under it, an average, a middle or a count of different ones afresh, never
  added up**; an empty cell is no value. A measure that is not a line's own figure (people counted once, a ratio, a measure of one's own,
  a joined one) is asked of `cube` level pair by level pair through a grouping of the pivot's own (`VDIMS` in `keyFn`), is offered "as it
  is" alone, and its answers are found by their members' names. A line with no member under one of the fields is counted nowhere (the
  engine's rule). Worked out once per list of lines and pivot (`pvOnce` in `widgets/pivots.js`: the last four workings
  kept with a list of lines, never every pivot a reader tried; counted as `pivot`): an open, a shut, an order by a heading, a search and a
  look walk no line. 250,000 lines, three rows, two columns and three values are worked out in about a quarter
  of a second (`tools/check-pivot.mjs`, part 10).
- **The largest only, and at least** (decision 9701): `top` and `min` on a field keep the members of each group by the first value; what
  they leave out stands together as one row, "All others", so the rows always add up to their total (the mock hid them and kept them in
  the total); one left over is shown as itself. "All others" stands last whatever the order, has no rank and is ranked against by
  none; a press on its figure still shows its lines. The tile says what was gathered, as a pivot said it before ("The 5 largest of 12,
  the rest together.").
- **How a figure is shown** (decision 9702; `W.shown`): as it is; a share of its row, its column, all, its group; running along the
  columns and running in per cent; the change on the column before, as a figure and in per cent; the rank among the rows of its group,
  from the top and from the foot; the weight (a figure against what its row's and column's totals would give).
- **The drawing is `pivotForm` alone** (`widgets/pivots.js`; decisions 9703 to 9706): any number of rows with sub-totals at every level
  that open and shut, Open all and Shut all; up to two fields across, each member of the first over the second's and its total; every
  value under every column (a pivot kept before: its further values beside the total); rows in one column or side by side (`lay`);
  totals shown or hidden (`tot`); colour by value (`cf`: bars, scale, marks; each level of rows its own range); the order by a press on
  any heading (a figure largest first, then smallest, then as it was; the rows' heading by name); headings and the first column stay;
  the search in the rows; past 200 rows only the rows in view are elements. What a reader opens, shuts, orders and searches is the
  visit's (`LIVE.pv`); Open all and Shut all on the editing screen set how it starts (`st`), one step of Undo.
- **Filters where they are seen** (decision 9707): a row over the table (a field, what is kept, a cross; Add a filter) and a funnel on
  each heading of Rows and Columns; one list, the app's own (`PORTAL.ticks`, as `PORTAL.kpiHost.pop`), with a search, the largest only
  (Top 3, 5, 10) and at least; nothing ticked shows everything, Clear is All. What is kept is the names left out (`out`), so a member
  that comes with newer data is shown. A change is kept on the editing screen (one step of Undo), held for the visit where the
  dashboard is read (`HOLD`), a visit's on a slide or another page: the rule of a tile's From and To. A tile's own filter kept before
  (`f`) still narrows it and is said in the same row.
- **A press on a figure** (decision 9708) says what it is made of in the table's foot (its members, its figure, how many lines) with See
  the rows; a double press, or Enter, opens them: the dashboard's own window of lines (`openLines`), narrowed to that figure
  (`W.lines`). The arrows walk the figures. A press on a member still filters the whole page where every one of its fields is a
  grouping or a month. What a press on a figure did before (the page narrowed to its row and its column) is the foot's key Filter
  the page, offered where both are filters of the page. **Nothing a pivot had is lost** (the owner, 23 December 2026: "What I don't want
  to remove is the functionalities that we have"): every option row a pivot had before the step stands (the walk holds the list).
- **A file's empty cell** (decision 9711): a block's measure hands a line's own figure as the file holds it (`of`, `kpihost.js`), an
  empty cell no value: what a pivot's average, count, smallest and middle read; a file's count of rows is counted, never a figure.
- **A pivot kept before with the largest only and several groupings opens as it was** (decision 9712; the coordinator, 24 December
  2026: "must open as it was: the largest COMBINATIONS"): it showed the largest combinations of all its rows, the groups that hold one
  with their whole figure, and the other combinations only in the totals. That is one value of `pv`, `cut`, which only a pivot read
  from before carries (`read`); the slot `top` says it, so its option row stands. It leaves when a row field is given its own largest
  or at least (`clean`); a slot changed by its own key keeps it, and every field's own largest (`merge`). With one grouping the
  largest only is that field's own, "All others" shown, as before.
- **In a downloaded file** a pivot is the app's own, worked out there (decision 9965, "The pivot table, second part"); its spreadsheet
  (`EXPORT`) holds the table as it stands: every row field a column, every column's members in its heading.
- **Its rules stand after the shell** (decision 9710): the script `shell-pivot` (`periods.js`, `pivot.js`, `pivotdraw.js`), `data-part`; a pivot drawn
  before they have come waits for them (`PORTAL.late.of`). `beforeAppKB` is not raised.
- **Checks**: `node tools/check-pivot.mjs` (`tests/test_pivot.py`): the rules pure; the mock's 900 orders made again by its own rule and
  its figures asked for; every figure of every level against the lines picked one by one; the eight ways, the twelve showings, the
  largest only, filters, days, a figure in steps, a measure asked of the engine, what is kept, a pivot kept before, the sentence, the
  ready pivots, volume. The walk's block "PT1a: the pivot table, its rules and its drawing" on the walk's own dashboard.

## The pivot built by dragging: the right panel (step PT1, second part; decisions 9713 to 9719)

The owner, 23 December 2026: "In a dashboard, when a user selects a pivot table, the right panel gives this capability for the user to play
with the pivot table." "Make it so friendly to use: drag, drop, click options. The user should not use their brain. It's all drag, drop, pick,
choose, click." "Make sure it is well organized. Look and feel should look premium. Same design theme as the right panel in the data source.
Consistent behavior and look and feel." About 22:00 UTC: "What I don't want to remove is the functionalities that we have ... You will enhance
the existing [charts] with all the missing capabilities." 24 December: "it should work like what we want it to work, not just that the UI looks
like the feature, but that in the backend it fails."

- **The panel's cards of a pivot are sections of the one panel, in the form of the data source's** (decision 9713; `templates/pivotcards.js`,
  `PORTAL.pivotCards.secs`, read after the first screen in the script `shell-boxes`; never in a downloaded file): **Pivot table** (one
  sentence of what it shows, `PORTAL.pivot.says`), **Fields** (every column of the source a tile with its kind's icon, those in use lit, a
  field that finds one past eight), **Where they stand** (the four boxes), **the part in hand** (its card: its name in the head, the box it
  stands in), **Start from** (the ready pivots that fit the source, `PORTAL.pivot.ready`: by place, over time, the best, year on year; two of its
  groupings, the smaller across, where fewer than three fit; a source with no figure is offered its count of rows. Each is drawn small with
  its real figures, its first three rows and their first value, two to a row, an odd last one across: the engine hands them, `peek`, worked
  out by the one place `pvWork` when the card is opened and kept for the list of lines; point V3). They are `form: "top"`: names over tiles of one
  size, four to a row. The engine hands only what the data holds (`widgets/pivots.js` `pvCards`: the fields with their kinds, a field's
  members); `optsOf` hands the cards on, so a dashboard's tile, a chart on a slide and the window "A new chart" show the same cards by
  `PORTAL.optRows` (a row of the kind `own` is the rows a late part makes). **Every act sets the pivot's one value `pv` through the place's own
  doorway** (`ctx.set`): one step of the one Undo each, never joined with the one before however fast two follow (`optSet`'s `PVSTEP`, the
  editing screen's `chSet` asked `alone`). The part in hand is a visit's (`PORTAL.pivotCards.hand`), never kept; on the editing screen a
  heading pressed in the table, or its funnel, takes its part in hand too.
- **The boxes are a kind of row of `PORTAL.panel`** (decision 9714; `templates/fieldboxes.js`, `PORTAL.fieldBoxes`: the row `boxes`, and a row
  of tiles that says `drag` or `finds`; a row's `find` stays step PV2's: the words Find a setting finds it by), never a panel of the pivot's own, and they know no pivot: a place hands the boxes, what stands in
  each, the part in hand and what a move does. Every chart takes them next (step CP1): the boxes are a list, or a function of the place
  where they change with what is chosen (a chart's with its form), laid anew at the panel's next paint only when they differ. Section 17's three conditions hold and are checked
  (`tools/check-panel.mjs`): a row that says neither `boxes`, `drag` nor `finds` is drawn as before, to the letter; **everything a drag does is
  also done by a press and by the keys, on a phone too** (a mouse drags at once, a finger after a long press and a short one scrolls the
  panel as ever; a press on a tile opens "Where it goes", a press on a part its card with "Move it to" and "In its box"; on a part Alt and the
  arrows move it, Delete takes it out, the arrows walk the parts, and each move is said to a screen reader); the field that finds is the one
  field.
- **The click after a drag is the drag's, whatever the clock says** (step CH1, point F595, decision 10115; `templates/fieldboxes.js` `arm`): a browser
  sends a click after the letting go of a field or a part that was dragged. It was passed over within 400 ms of the drop alone; on a slow
  or a busy computer the drop's own work takes longer, so the click counted as a press, "Where it goes" opened unasked and the next
  drag landed on that list and was lost. Now the click is told by the press it ends: a drag marks it, the next press or that one click takes the
  mark away, and a press by the keys (a click with no `detail`) is always a press. The press of V13 holds it with "busy 600"
  (`tools/points.js`): each letting go costs the page 600 ms of work before the click, on any computer.
- **One rule of a move** (decision 9715; `PORTAL.pivot.why`, `move`, `out`, pure): where a part may stand and what it becomes there. A field
  of the source is added where it is dropped; a part goes from box to box, up and down in its box, out of them. A grouping in Values is
  counted; a figure in Rows or Columns groups them in steps; a date cannot be a value; a worked-out measure cannot group. A field stands once
  down the side or across and once among the filters: a date a second time takes the next group that is free (year, quarter, month). A figure
  a second time in Values comes shown another way (its share of all, of its row...). A part moved to Filters keeps the names it leaves out and
  loses its largest only. **Each limit is said in words when it is reached** ("Rows holds six fields at most.", "Columns holds two fields at
  most.", "Values holds eight at most.", "Filters holds eight at most."), and a refusal changes nothing.
- **The field that finds is one** (decision 9716; `templates/finder.js`, `PORTAL.finder`): step PV2's "Find a setting" taken out as a maker (its
  ids, its count, its list, its keys); the table's guide (`templates/tguide.js`) is its first caller, the pivot's Fields its second, where the
  tiles found stay and the others are put away. No place makes a field of its own.
- **Nothing a pivot had is lost** (decision 9717; `PORTAL.pivotCards.PLACE`): what the boxes say now leaves the option cards (the measure and
  the further measures: Values; the groupings and the split: Rows and Columns; the largest only: the part's card, "Keep"; show figures as: the
  part's card, "Show it as"), and **every other option row keeps its key and its card**: a measure of its own (divided by, a formula, its own
  name and unit, a named measure) in the card "What it counts", for the first measure in Values as before; how many, how many shown,
  the order and a filter on the tile in "Grouped by"; the filters of its own, what is left out, how figures and months are written, where text
  and figures stand, the highlight, figures and legend, its width and height. The card Look gains its five rows: row fields in one column or
  side by side, totals shown or hidden, sub-totals shown or hidden, further values under every column or beside the total, it starts open or shut. A pivot keeps the look
  it wears. Switched off in Admin Control (the row `pvbox`, "A pivot built by dragging", a Dashboard and a Slides switch; described as
  `dash:pivotbox`), the options stand as they did before the step and what was made keeps drawing.
- **What does not fit is greyed with its reason, never missing** (decision 9718): "Work it out as" is offered for a line's own figure (a
  measure worked out by its own rule says so; a grouping is counted or its different ones); "Show it as" a share only for what adds up (a sum,
  a count: an average, a smallest, a rate say why), running and the change only with a field in Columns; a day's group that already stands; the
  largest only before a figure stands in Values; a part that stands first or last. A share of a figure that no longer adds up is shown as it is.
- **In a downloaded page a pivot the file cannot work out stands whole and opens and shuts** (decision 9719, since 9965 for those alone; `widgets/pivots.js` `stood`, `board.stands`' `PVSTOOD`;
  `templates/viewer.js` `pvLive`): every row stands in the file (as many levels as 3,000 rows hold, the rest said), those under a shut group
  put away; the file's own viewer opens and shuts a group, Open all, Shut all and searches its rows, with nothing worked out. Its order and
  its filters stand as they stood when the file was made (the row over the table says what is kept); rows side by side go as they stand. A
  pivot kept before that keeps its largest combinations is no plain panel of the viewer (`PORTAL.filePlain`): the file carries the app's
  drawing, so the file shows what the screen showed. The spreadsheet holds the table as it stands (`EXPORT`). HTML first (the owner, 23
  December 2026): the dashboard, the slide and the downloaded page are built whole; an office file gets the figures right and plain.
- **A finger, a quick mouse, a slide** (points V21 and V23; under decisions 9714 and 9719): on a phone the four boxes stand one under the
  other, as wide as the sheet. A mouse is followed from the press on (the tile holds the pointer), so a quick flick whose first move already
  lies outside the tile still starts the drag and lands (found by CP1's worker). On a slide a pivot's table takes the room left in its
  place and scrolls inside it (`.slv-tile .wg-pvb`): its tile is never drawn smaller to fit (`PORTAL.slideKit.fit` finds nothing over), so
  its words keep the size every chart's have on a slide, read and presented. Its search is the house's one field there too: the one field
  leaves out a slide's canvas but not what a living chart's tile draws inside it (`.cv :not(.slv-tile *)`, both copies and
  `tests/test_fields.py`; the coordinator's word, 24 December, section 17 told). French and Spanish are walked: none of the panel's own words
  left in English, none cut.
- **The working out at volume** (the brief's half second for a drag at 250,000 lines; under decision 9700, no figure changed): the lines
  are walked once for the finest level of rows by the finest of columns; **every coarser level is rolled up from the cells of the one under
  it** (`rolled`, `up`): a sum in whole ten-thousandths, a count, a smallest and a largest, exactly as from the lines. What cannot be rolled
  up (the different ones, the middle, the spread, a sum not in whole units) reads the lines as before (`atOf`). A level's members are found
  by a table where it fits, not by a look-up a line (`grow`), and the same figure worked out the same way a second time, shown another way,
  is the first's (`filled`). Held by `tools/check-pivot.mjs`, which counts every figure a second way, line by line.
- **What a hand found on a file with empty cells and figures below nought** (the reviewer's F65, F66, F67, F71, F73, F74; pressed on the
  list's `pivot-gaps.csv`, each red first): a figure grouped in steps keeps its empty cells as a member of its own, named Not given, after
  its steps, so no line vanishes and the total is the whole; a step that is not whole says its own places (0 to 7.5). A grouping counted
  says the lines that name one: the member that says nothing (`none`, handed by the engine) is neither counted nor one of the different
  ones; a sum of empty cells alone is no figure, never a nought (`gaps`). A change in percent from nought or below is a dash with its
  reason; a running figure stays through a period with no lines. Ordered by a column, a row with no figure there stands last, whichever
  way it runs. **The order a heading was pressed into on the editing screen is kept with the pivot** (`so`, a look: one step of Undo; a
  visit's when read). **The lines behind the tile (More > Download) are the pivot's own**: what its Filters box and the names it leaves
  out let through (`ROWSOF`, read when asked). **A pivot's date field is called by its column's own heading** (`monthName`, handed from
  the file's page through the host: "Order date", never "Month" for it).
- **In the downloaded page, further** (point V22; the reviewer's F69; the coordinator's word of 24 December): a heading orders the rows
  within their groups by the value written beside each figure (`data-n`, `data-s`; the largest first, the smallest, then as it stood; a
  row with no figure last), by the file's own viewer (`pvLive`), nothing worked out. **A pivot the file cannot work out anew is a tile
  that stands as it stood** (`kind: "still"`, `kpihost.js`): never another table under its name when the file's head or filters change;
  where the file's own filters or a press on a chart narrow the page, it keeps its figures and says so in words ("As it stood when this
  file was made: it does not follow this file's filters."); every other works itself out there (decision 9965). **In the app, another
  measure chosen by a chart's head leaves the same pivot with the other figure**, worked out and shown as it was (`merge`). The showing
  "Weight" is called "Weight in the whole" (French "Poids dans l'ensemble", Spanish "Peso en el conjunto"; F70).
- **The picture a presentation file takes of a slide's pivot** (the reviewer's F68; HTML first, so no more than right and plain): the
  search, Open all, Shut all, the filters' row and the foot are put away by the stylesheet (`[data-export] .slv-tile`); as the tile is
  fitted into its place (`PORTAL.slideKit.fit` asks `PORTAL.pvFit`), the table is told how much smaller it is drawn to stand whole in
  its width (`--pvz`, never under half) and which rows do not fit (`wg-pvover`); they are left out and counted in one line under the
  table ("5 more rows"); the total stays.
- **How it looks and reads, as a hand found it** (the reviewer's F72, F75 to F82): the headings stay together at the top (`thead` sticks,
  never each cell over the other) and only the corner and the names' columns stay at the left, so a heading of a later row never stands
  over the corner; side by side every names' column stays (`--l1` ..., set by `widths`); a heading over several columns keeps its words in
  sight beside them (`wg-pvgl`, `--lw`). On a scale the figures are written in the text's colour, and an open group's row, a sub-total,
  stands out of the scale. The table's layout choices are a card of the pivot's own in the panel's one form, **Layout** (row fields,
  totals, sub-totals, further values, it starts: All open / All shut), each under its name and as wide as the card, so no word is cut in
  any language; a part's words wrap in its box. A part held a moment at the edge of the panel moves the panel under it; the fields'
  grid lets the wheel and a finger pass on to the panel. A name ticked in a filter's list leaves the list where it stood (the page is
  brought back under it, or the list keeps its own place). A field's tile says its owner's name as written, in every language, and a
  part says the app's words around it in the reader's ("Moyenne de Sales, part de la ligne"). **The sentence says all that narrows the
  figures**: a field's largest only (where it can leave any out), those of at least so much, the tile's own filter. Figures on the chart
  and Legend say nothing of a table: not shown for one, each with its reason (the baseline `tests/addchart_cases.json` says so). Year on
  year is drawn small by its years; an odd last ready pivot keeps the others' width inside its tile. A double press on a figure opens
  its rows and nothing else.
  **In a presentation file a slide's pivot is one picture** of it as it stands on the slide (`templates/present/export.js` `drawn`, `PORTAL.pvFit`
  measures it as the picture draws it): no search, no buttons, no foot; a little smaller where that alone makes it whole, else at its size;
  whole rows and whole columns alone, the total kept; one line counts what is left out ("5 more rows, 8 more columns"),
  and one says what the figures are narrowed to, the panel's own words (`PORTAL.pivot.narrows`: "Only Shop, keeping the 5 largest of
  Product."), since the filters' row is no part of the picture. **A filter's list
  stands at the very place while its names are ticked** (`stood`, of `PORTAL.menu.open` and `PORTAL.ticks.open`): its left, its top and its
  height, though what is drawn anew moves the heading it was opened from. A heading over several columns starts at their left.
  The table's own buttons (Open all, Shut all, Add a filter) keep their words on one line however little room they have. An order reads
  what each member is ordered by once, before it compares: at 250,000 rows a drag makes about a million calls fewer (`pivot.drag`
  `called` 2,900,000, lowered from 3,600,000).
- **The points V1 to V23 are pressed as a person presses them** (`tests/points.json`, `node tools/points.js V`; the rule of the round,
  `docs/briefs/dive/done.md`): the hand and the eye of the habits know a pivot's own words (`tools/habits.js`, `exports.pivot`, at its end):
  "pivot" (the table that shows, row by row), "sentence", "boxes", "field Country", "box Rows", "part Rows Country", "group Germany",
  "heading Sales", "figure Germany", "title <a tile's title>"; "drag field Country to box Rows", "drag part ... to nowhere" are a real
  mouse's drags; "go chart" opens the walk's slide with a chart. Each point's press stands beside its good, with what it leaves and why
  (`left`). A figure in steps is named by its first and its last where the figures and the step are whole (0 to 9, 10 to 19; point V9),
  else by where it begins and ends (0 to 0.5).
- **The look is kept with the pivot and works nothing out again** (points V10, V12, V14 of `tests/points.json`; under decisions 9717 and 9719,
  no new number): three more values of `pv`, each cleaned by `PORTAL.pivot.clean`. `sub: 0`: the sub-totals hidden apart from the totals of
  all (the row Look > Sub-totals, beside Totals): across, a first field's own total column is not drawn; down the side an open group says
  its name alone and a shut one its figures, plain; side by side an open group has no row of its own. `rest: 0` on a field of Rows or
  Columns that keeps its largest or those of at least so much (the part's card, "All others: In one row / Left out"): the row or column
  "All others" is not shown; it stays in every total, and the note says "the rest not shown". `op`: the groups that stand the other way
  than "It starts" says (two hundred at most): a group opened or shut by a press on the editing screen is kept with the pivot, one step
  of Undo, the focus staying on it, so what was open is open after a true reload and in the downloaded page; read, it is a visit's, as a
  filter; Open all, Shut all and "It starts" empty it, and so does a change of the fields in Rows. **A pivot's working out is named by its
  fields, values and filters alone** (`PORTAL.pivot.core`), and a look is handed to what was worked out (`W.look`): totals, sub-totals,
  how rows stand, what is open and All others in view walk no line (the brief's "no pass over the lines at ... a look"). In the page's file
  a group's figures hidden while it is open are written beside it (`data-v`), and the file's own viewer writes them when it is shut there.
- **Checks**: `tools/check-pivot.mjs` (the move's rule), `tools/check-panel.mjs` (the boxes by a real mouse, by the keys and by a finger; the
  finder; a plain row as before), `tools/check-register.mjs` and `tools/check-core.mjs` (`dash:pivotbox`, `pvbox`), `tools/check-help.mjs`
  (the entry "Build a pivot table by dragging its fields"), `tests/test_pivot.py`; the walk's block "PT1b: a pivot built by dragging".

## The pivot table, second part (step PT1b of the ten; decisions 9965 to 9973)

The owner, 24 December 2026, had not found the pivot table where a chart is made: it stood in the fourth row of the forms (point F311).

- **The pivot table stands fourth among the forms** (`FORMS`, `widgets/model.js`; F311): in the first row of Create a chart, in sight without a
  scroll, on a phone (two to a row) too, and in the first row of the right panel's and a tile's own list. One order for all of them.
- **A date by its weeks and its days** (F74, V8; decision 9966): where a file keeps the day a date gave (step IN2: `data.said`, after the
  row's columns), the page hands the engine where it stands (`o.days`, `views/sheet.js`; `env.day(k)` -> a line's day number), and Week and
  Day are offered for that field in Rows, Columns and Filters, beside Year, Quarter and Month; a line whose date is a month alone, a word or
  empty stays under its month or No date. `PORTAL.periods.day(n)` says a day's number as its day, with no clock. A date of months alone
  offers its three groups; Week and Day stand greyed with the reason beside another date that has them. Everything else of a dashboard goes by the month as before.
- **One drawing and one rule of its fields, for the app and a downloaded page** (V22; decision 9965): `PORTAL.pivotDraw(E)`
  (`templates/pivotdraw.js`) draws the table, its filters, its headings and its foot; `PORTAL.pivot.fields(A)` makes a field of the lines a
  column (names, periods, days, steps), reads the pivot's own filters and names the paths of a measure asked level by level. The engine
  (`widgets/pivots.js`) and the file's viewer (`viewer.js` `pivotOf`) hand them what they hold and draw nothing of a pivot themselves. So a
  pivot in a downloaded page opens, shuts, orders, searches and **filters as in the app**, by its own filters and by the page's, its totals
  worked out afresh from the file's rows; See the rows and Filter the page work there too. What is changed is the visit's. The file holds,
  beside its columns, a figure's empty cells, an averaged figure's own values (`p_<key>`) and a day's number (`y_<key>`), only where a pivot
  of it reads them; the rules and the drawing go only into a file that holds a pivot (`ASKED`, `engine/build/slice.py`). It replaces "nothing
  of the pivot's rules is in a file". A pivot with a measure joined from another source, one of another dashboard and one under a what-if go
  as the app drew them, and say so where the file is filtered. The figures of both are compared by `tools/charts-file.js` (26 pivots, as
  downloaded and after a filter pressed in both).
- **A pivot on a slide in the downloaded presentation** (V21; decision 9967): what a file keeps of a dashboard is its rows added up by the names its charts
  show (step SF1). A pivot whose figures are read line by line (an average, a count, a middle, a figure in steps, a week or a day) takes the
  rows themselves, the columns it names alone, and of a date its days alone (`lined`, `templates/filecut.js`); a sum stays added up.
- **Only what was changed changes** (F269; decision 9968): another measure chosen by the tile's head, or a further measure changed, taken off or
  added by its own key, touches that value alone (`values`, `PORTAL.pivot.merge`): a share of the same measure, a counted grouping and every
  other value stay.
- **Small looks** (F267, F268; decision 9969): different ones where every cell is empty is empty, never 0; each cell carries its own line
  (`border-collapse:separate`), since a browser leaves out some lines under the names, which stay in sight, where the page is drawn at another
  scale; the signs on the tiles (1st; the letter of a year, a week) are the reader's language's. A figure thinned out before its typeface had
  come is measured again once it has (`PORTAL.plot.room`).
- **A pivot of before is pressed** (V19): `go before` of `tools/points.js` opens the walk's dashboard with two pivots kept in the shape of before
  step PT1 (`files.before` of `tests/points.json`).
- **A pivot on a slide has all its hands** (V21, the review of 24 December 2026; decision 9970): a slide draws its chart by an engine whose own
  page does not show, so what hung on that page had no size. Its lists (a field's, Add a filter, a filter's) and the window See the rows opens
  stand in the root over the screen (`PORTAL.overRoot`, the element `#ed-wg` the editing screen's windows use, with their styles and their
  language). What is ticked is the chart's own: on the editing screen kept with the slide through the place's own doorway (`_keep` of the far
  chart's node: `chSet`, one step of Undo), read, presented and in a file for the visit alone (`LIVE.pv`, let go once the panel changes the
  pivot), that chart alone drawn again (`hdAgain`). A key pressed in such a list or window is no key of the show or of the presentation
  behind it, also after a press beside its controls; Escape shuts it alone.
- **A downloaded presentation counts as the app** (decision 9971): its sources go along added up, each row saying how many records it stands for
  (`~n`, `PORTAL.filecut`), so a figure's foot adds those up (`count` of `PORTAL.pivotDraw`; `summed` of the engine). The window of the rows is
  the app's alone: See the rows is greyed there, "A downloaded presentation holds the figures. The rows behind them open in the app." (no `lines`
  handed), as a downloaded dashboard's page still opens them.
- **In a low frame the figures come first** (decision 9972): under 420 pixels of the slide's own height the line that adds a filter and the foot
  give way, under 330 the notices and the empty tools too (`wg-slv`, a container of the slide's tile); what is filtered stays said, and the
  table scrolls. A frame 1.7 inches high shows two rows. In a low window (a phone on its side) a field's list still shows three names,
  scrolls as a whole and keeps Done in reach.
- **How a slide's pivot is checked** (decision 9973): by a real wheel, never by setting the scroll, in a browser started with
  `--window-size` as large as its page: in full screen the test browser hands a wheel on inside its own window alone (800 by 600 as it starts),
  so a wheel elsewhere over a show moves nothing, whatever the app does. A window left open (Download stays after its file) holds the page still.
- **The date in Add a filter** (F74) stands under its own column's heading, as in the boxes and in the downloaded page (`base("month")`). The Help
  has a pivot's filters, a figure pressed and See the rows as an entry of its own (`pivot-read`).

## What every drawn chart asks (step CP1f, the faults before the charts' panel; decisions 9720 to 9726)

A fresh reviewer pressed every option of all 34 forms by hand (24 December 2026; points C22, C42, C44 and C45 of `tests/points.json`). The owner,
23 December 2026: "Fix all the chart types."; "What I don't want to remove is the functionalities that we have: 3D, look and feel, and all
those capabilities."

- **One part for the app and a downloaded file, `PORTAL.plot`** (`templates/views/lib/widgets/plot.js`): no engine and no page of its own; read
  by the engine (`parts.txt`) and by a file's viewer (`viewer-src` in `shell.html`, `engine/build/slice.py`), so that neither draws otherwise.
  Held by `tools/check-plot.mjs` and the walk's block "CP1f".
- **The whole is the whole** (decision 9720): a sunburst kept its eight largest members, added up those alone and said a wrong total and wrong
  shares. The figure in the middle and every share are worked out over all the data; the members past the eighth stand together as All others
  (`rest`; one left over is shown as itself), grey, its outer ring the members gathered in it, each of which filters the page at a press. A
  sunburst with a figure below zero is drawn as bars and says so, as a pie, a ring and a tree map already were. A funnel (ten) and a radar
  (eight) say no whole: they say how many they show ("The 10 largest of 11."). A waterfall of a downloaded file counts its steps below zero.
- **A figure stands at its own column's end** (decision 9721): over it from zero up, under it below zero (`at`), the plot keeping room under
  its lowest column (`base`: 9 per cent, only where a figure is below zero and the figures show). Figures that would lie over each other or
  over another's column are thinned out once the chart has its size and whenever that changes (`room`, one observer, all readings before any
  writing): the first, the last and the highest first (`v-key`), a waterfall's whole columns first (`v-end`), then the larger; the hover says
  every one. A measure that is a change already wears its sign: `signedOf` never signs twice ("-+0.24M a month").
- **What stands below zero is drawn below zero** (decision 9721, found by pressing C44): a chart split by colour drew every part below zero as
  nought, and a bar below zero as a short bar to the right with a share without its sign. A stack's parts above zero stand up from it and
  those below hang from it, each side by the one rule of a stack (`PORTAL.stack.signed`); side by side and in split lines each stands on its
  own side; to 100% the parts are shares of all their lengths together; a bar runs to the left of zero, which is a line in its track
  (`PORTAL.plot.along`), split or not, and no share is said where some stand below zero, since they are no longer parts of one whole. A
  waterfall's figure stands at its own column too, its end below zero as well, on a quarter tile and in 3D (under the round foot).
- **A form that cannot show what stands below zero is drawn as one that can, and says so in one quiet line at its foot** (`PORTAL.plot.instead`):
  a pie, a ring, a tree map, a sunburst and a radar as bars, a stacked area as lines, a Pareto as columns, a chart to 100% as a stack. One
  rule, read by the app and by the downloaded page, never a second copy.
- **A fitted scale of split lines holds every line**, not the highest of each month alone.
- **The downloaded page says what the app says** (HTML first): `tools/charts-file.js` (`tests/test_charts_file.py`) draws every form in both from the same rows,
  as downloaded and after a filter pressed in both, and compares the kind of drawing, the figures, the names and that line. With it the file's
  viewer learned to draw bars, a pie, a ring, a tree map, a funnel and a waterfall over the months, a split chart by month as bars, to 100% and side by
  side, and a line's and an area's own figures; the extra line of the total under split lines, which the app never had, is gone.
- **In the middle of a ring** (`fit`): the figure and its words are as large as the hole allows, never wider; a sunburst's hole is 44 per cent of
  it (34 before); in 3D they stand in the middle of the tilted hole.
- **A rise and a fall take their colour by whether more is good** (decision 9722): `less(name)` reads the measure's name (a cost, an expense, a
  delay, a complaint... in English, French and Spanish). A word counts only as the thing measured: the name is read up to its first "after",
  "before", "per" ..., past an "of" that only counts ("Number of complaints"), its last word in English and its first in French and Spanish;
  what was sold, saved, avoided or solved is good; a word that is not known leaves more as better ("Profit after tax", "Tickets sold": more is
  better; "Sales incl. tax", "Profit and loss" and "Error-free days" too, point F114; the lists both ways stand in `tools/check-plot.mjs`). `tone` gives the house's good or bad
  colour (`--good`, new in the house theme beside `--bad`). For a waterfall by month, What changed and its list, and a column below zero. A
  waterfall whose parts only build up keeps its own colour; one that goes down too says "Adds to it" and "Takes from it". Choosing a colour
  by hand is point C41's.
- **Every line has one column Month** (decision 9723); **a timeline runs over its months alone**, whatever the chart before it had (9724); **the
  window's own preview names no menu** (9725); a downloaded file draws a waterfall, a pie or bars over the months itself
  (`PORTAL.filePanel`).
- **What a hand found next** (points F17 to F22):
  - **A radar stays inside its tile**: its height was set on the tile too, which wears the same class; its names stand in two lines of
    thirteen signs at most, cut with dots where even that is too short, in room kept for them at both sides (`PORTAL.plot.RADAR`, `spoke`).
  - **A map's figures lie over all its bubbles**, the largest first, each only where it finds room (`spread`); one on a hollow bubble, or wider than
    its bubble, is written in ink on a rim of the ground.
  - **A funnel says what it leaves out** because it stands below zero ("2 members stand below zero and are not shown.", `unsaid`).
  - **No two members of a chart wear one colour** (decision 9732): after the house's seven come the same again, paler (`shade`); a sunburst
    keeps seven members apart, as a pie does, the rest together.
  - **An axis of months** (decision 9733): the year stands once, under its January and under the first month, never after each name; as many names
    as stand whole, each or every second, third, fourth, sixth or twelfth, counted from a January (`months`, measured as the chart gets its size).
    A form of the months a person chose is kept as it is, and thinned the same way.
  - The figures over the last points of a line never lie on each other (`room`); held now with twenty-four months, on small tiles and a phone.
- **Columns, a line and an area are drawn once** (decision 9734; points F108, F109, F111, F112 and F115): the downloaded page had four drawings of its own beside
  the app's one, and each knew less than it. There is one now, `PORTAL.colDraw` (`widgets/coldraw.js`), read by the app and by the page: columns, a line, an area,
  the columns with a line and the running share, split or not, with a target or a limit, a what-if, a trend and a fitted or logarithmic scale. It counts
  nothing: the place hands it what is counted (`cube` in the app, `cubeOf` in `viewer.js`) and how it says, marks and presses things.
  - **What a chart wears goes with its panel** (`PORTAL.fileWorn`): its target, scale, trend, members' own colours, figures and legend switched off, gridlines and
    sides, so a filter pressed in the page takes nothing away.
  - **A split chart's members are the same in both**: ranked by the chart's own measure under the filters in force, the four largest apart (all where there are
    five), coloured in that order.
  - **Side by side, a group that says one figure says its longest column's**, also where that one stands below zero (`PORTAL.figures.labels`, `long`).
  - A tile that opens on the app's own drawing thins its figures and months at the width it has in the page.
  - A chart that opens as the app drew it and shows a part of its members has its way on to the next part in the page; from then on the page draws it.
  - Beyond twelve members or months the lowest below zero says its figure too, beside the first, the last and the highest; of split lines the lowest
    line's own (F214). The end of a waterfall over the months ("Ends at") stands whole, and the months it would touch give way (F215).
  - `tools/charts-file.js` compares 316 drawings, before and after a filter: split by many members with their colours, a target, figures off, a fitted scale, a
    trend, a gauge, a bullet, 3D on a quarter tile. The entries of the downloaded page's columns, line, area, combined columns and Pareto in
    `tests/charts-before.json` were brought up to date with it: the same picture, told by other classes.
- **In Create a chart the first press on another form counts** (point F113): a field left by that press hands its figure over between the press going down and up;
  the gallery is made again once the press is through.
- **What stood before CP1 is a list** (decision 9726): `tests/charts-before.json`, read by `tools/charts-before.js` from the app at 7c6d2f27 (the
  pivot's entry from dc069a42): 35 forms, each in every way it can be set up, with every option of `optsOf`, its choices, what a choice does
  beyond its own key and the drawing it gives, the marks that can be pressed, the three dots, and every chart in a downloaded page and in a
  presentation file. `tests/test_charts_before.py` finds every entry again. `--against <built page>` compares two built pages picture by
  picture, light and dark, flat and 3D. An entry is written again only where a step means to change it, and its pull request says which.

## A figure and its goal, small or full (step GF1, first part; points B18 and B46; decisions 9836 to 9839)

The owner approved the mock as it is (24 December 2026, 02:06 UTC: "approved for mocks"): `docs/briefs/mocks/goal-figure.html`; the brief is `docs/briefs/GF1.md`.

- **The rule (decision 9836)**: `PORTAL.goal` (`templates/views/lib/widgets/goal.js`) takes the figure, the goal, whether lower is better and two
  borders in per cent of the goal (green from 100, amber from 90 until changed) and gives the tone (`g`, `a`, `r`), its word (On goal, Nearly,
  Behind), the per cent reached (the goal over the figure where lower is better) and how far off. Below the goal it never says 100%. Where the
  goal or the figure is not above zero a per cent means nothing: the side of the goal gives the colour, and no per cent, bar or ring is shown.
  The figure is drawn by the same part (`draw`), in the app and in a downloaded file, whose viewer only counts its own lines. A target of a
  gauge, a bullet or a chart (`good`) and a scorecard's line ask it too; what they show stays.
- **The share of a goal keeps its sign (F110)**: `share`, asked by a figure, a gauge, a scorecard and a forecast, in the app and in a file: a figure of
  -15,653 against 10,000 says −157%, never 157%. A border said in the card Colour is rounded to the better side (`edge`): for a goal of 15, lower better, "amber
  up to 16.6", never 17, which is red.
- **A target is typed as people write it (F137)**: 200m, 1.5k, 2 bn, 200,000, 1.234,5, by the one reader a sheet has (`PORTAL.cells.rules.tnum`), never a second; the
  field then shows what was understood ("200,000,000"). The panel's figure field asks it where its row says `big`: a chart's options, a living block's Target, a
  shape's Target, Green from and Amber from. "90%" is 90 there. Words change nothing; emptied, there is no goal.
- **A figure kept with a target or a limit before** opens with the same goal, number and side; its rows "Target or limit" and "It is" are "The goal" and
  "Good when it is" in the card Goal. `tools/charts-before.js` holds everything else of a figure as it was (`MOCK`, its one named exception).
- **Where the goal comes from (decision 9837)**: typed (`target`); a column of the source (`gk: "col"`, `gm`), added up or averaged as that column is,
  under the filters the figure is under; the same months a year before (`gk: "year"`), asked of the lines without the months' filter. More than
  twelve months shown, or no figures a year before: words, no colour. "Type it" pressed and nothing typed is `gk: "type"`: the tile asks for it,
  no figure is made up. The column begun with is the one whose name says a goal.
- **What it is compared with (`cw`)**: the latest month on the one before (also with one month filtered), the shown months on a year before, or
  nothing; with more than a year shown, the latest year so far on the same months before it, said "2025 on 2024". A rise is green where more is good.
- **The size (decision 9838)**: Small (`sm`) begins a quarter wide and offers a sixth; it shows no sentence and no notice, only what a filter of its own says.
  Full keeps the sentence, the line and its two ends. A dashboard made at once from a file starts as before.
- **The tools (decision 9839)**: on a figure tile the head's tools stand in one line within the tile, over the end of its title, under the pointer, the keys or an
  open menu alone; nothing round the tile is covered (F159). Where the line has no room (under 320 px), and while the page is edited, whose panel holds them
  all, the three dots alone stand there; on a phone they stay; presented, exported or written to a file none is there.
- **What the hand check found (F154 to F163)**: Green from and Amber from count once the field is left, never digit by digit (`late`), and one that cannot be is said;
  More and Less go by a tenth of the figure's own size (830,000 by 10,000). A goal of a column is divided as its figure is. A goal whose cells are all empty under the
  filters is no goal: "Its goal has no figure under these filters.", never 0, in the page too (its empty cells go along as no value). A page downloaded under a
  filter opens on the app's drawing of a figure that is compared with months it does not hold. Every figure of a row stands on one line in one size, with a ring, a
  sentence or without; the ring stands beside it, or under the change where there is no room. A goal is said with its decimals (`PORTAL.goal.write`: 0.75, never 1;
  2,400.5, never 2,401: F232); the Sticker's button lies over no figure, ring or bar, and is its plus alone on a narrow tile (F231); a tile a page shows as the app drew it has the
  app's room over its title (F230); a goal of 0 or less says why no ring and no bar shows. The card Size stands on a slide too. The bar's per cent is said to a screen reader.
- **A goal of last year is of the months asked for (step R-Filter-1, 26 December 2026; the point F670, decision 10215).** Until then it was of the months this year has a row in: October and November pressed, a shop with nothing in October 2026, and 800 was held against November 2025 alone (636, "On goal") where the two months gave 1,503.
  - **Which months are asked for**: the tile's own month filter, else all of these together: the page's, the view a slide's chart stands under, the filters of the dashboard a borrowed chart stands on, a controller's, the month under the pointer (`goalAsked`; in a downloaded page `askedMs`, and for a chart of another source `ASK`, set by `settle`). A month the data does not have at all counts too (`env.monthsAsked`). None, every month of the data (`PORTAL.goal.some`), or a filter of days: as before.
  - **`PORTAL.goal.months(asked, shown, had)`** gives the months that show and those asked for whose month a year before has rows. A month neither year holds is left out.
  - **"Compare with: Last year" is of the same months**: it is one value with the goal. The goal's height in the line is its share a month of those months.
  - **What last year has no figure in is named (decision 10216)**: "No figure in Oct 2025", up to three months, else how many. In between, the goal is the sum of the others and stands; where last year's data begins later there is no goal, as before, and the line names the month in place of "No figures from a year before". Not one of them has a figure: the words of before.
- **Checks**: `node tools/check-goal.mjs` (`tests/test_goal.py`); the walk's block "GF1a"; the presses of B18 and B46 in `tests/points.json`.

## Every chart built by dragging, in the one right panel (step CP1a; decisions 9727 to 9731)

The owner (23 December 2026): "I need the exact same functionality on the right panel. The user should have the flexibility, and, like you
did with the pivot table, make it so friendly to use: drag, drop, click options. The user should not use their brain. It's all drag, drop,
pick, choose, click." "Make sure it is well organized. Look and feel should look premium. Same design theme as the right panel in the data
source. Consistent behavior and look and feel." And over it all: "Just to make sure the design remains the same, what you're going to add
is missing capabilities to the existing design. ... What I don't want to remove is the functionalities that we have". The mock is
`docs/briefs/mocks/charts-panel.html`. The panel holds every option a chart had; what it adds is said at its end (9960 to 9964).

- **The panel of a chart is the data source's form (9727)**, on a dashboard, on a slide and in the window Create a chart: the card **Chart**
  (the sentence of what it shows, the gallery of forms with a field that finds one past twelve, Figures from, and what can be done with it as
  tiles: its figures, its page, the kept view, a website, the living block), **Fields**, **Where they stand**, the part in hand, then
  Compare, Columns, Shape, Axis, Figures, Lines to compare, Trend, Order, Title and legend, Numbers and months, Going deeper, What if,
  Sentences under it, Left out, Look, Its size; the thing's own cards (Callouts, Typography, Fill ...) follow. The first four stand open, the others
  folded, each saying at its right what is chosen in it (short: its name is never cut). In the window the sentence is a card of its own, What it shows. The title, the note,
  the months and the members it lights stand where they belong (`chartRows`, `templates/editor/pane.js`).
- **Where a field may stand is one table of values, `PORTAL.stand` (9728)** (`templates/stand.js`, pure): the boxes of each form by the names a
  person reads there (a pie its Slices, a scatter One dot for each and Across, then up, a map its Places), what is in them, what a move
  makes of the description, which card an option stands in, and the sentence. The cards themselves are `PORTAL.chartCards`
  (`templates/chartcards.js`), drawn by the one panel and its boxes (`PORTAL.fieldBoxes`); both in the script `shell-boxes`, never in a
  downloaded file. **A move is one option of the engine, the key `mv`** (`{ f, from, i, to, at }`, or `swap`), set through `setKey` as any other, so the
  engine checks it, and it is one step of Undo in each of the three places, never joined with the next (`PVSTEP`; `chSet` `alone`). Nothing
  new is kept: the description has the keys it always had.
- **Nothing a chart had is lost (9729)**: every row of `optsOf` stands in a card (`CARD`), as tiles where it was a short choice or a switch; an option of
  one field or one value (its calculation, its own name, what it is drawn as) stands in the card of the part in hand and shows while that
  part is in hand. What the boxes say themselves is left out: the lists "One more" and an empty "Split into colours by". `optsOf` still hands
  `secs` as before, for a chart's filter icon, a living block and the list of what stands; the cards are `cards` beside them. Switched off in Admin Control
  (the core row `chbox`, "A chart built by dragging", `dash:chartbox`) the options stand in their old cards; what was made keeps drawing.
- **What a drop does (9730)**: a field of words goes along the axis, into the colours or the filters, a figure into the values; a place for one
  takes the new one and lets the old one go; where the number is fixed (a scatter's two figures) it changes places; a place for several
  that is full says so. A field put in Filters stands there as "all" until its values are ticked, and that wait is the visit's, never kept. The last field a chart
  needs cannot be taken out. Each refusal is said in words and changes nothing. **Swap** (In its box) lets the first field along the axis and the one in the
  colours change places by one press.
- **By a press and by the keys too (9731)**: a field pressed offers the boxes by name, the one that cannot take it greyed with its reason; Alt and
  an arrow at the side moves a part to the next box, past one of the other kind (the values stand between the axis and the colours; a row of boxes says so by `past`, a pivot has none); a finger holds a
  part to lift it.
- **Checks**: `tools/check-stand.mjs` (`tests/test_stand.py`), `tools/check-optrows.mjs`, `tools/check-register.mjs`, `tools/check-help.mjs` (the entry "Build a chart by
  dragging its fields"; the chapter Charts has two parts since), the walk's block "CP1a"; `node tools/charts-before.js`: every option of every form of
  before still found and doing the same.
- **What came into `main` beside it**: a figure's goal cards (step GF1) stand as they are, each with its drawing (`AS_IS` of `stand.js`); a stock chart has the places Along the
  axis and Highest, lowest, closing, opening, its four columns in one card, Its figures; a pie of pie has a pie's places, its choices in Shape; a filter that is a rule (step FL1) is
  said in the box Filters and in the sentence; that the page's filters pass the chart by (`ap`, step FL1b) is a switch under whichever filter is in hand; the order As in the data (step OP1) is a third tile of Order.
- **Two or three measures beside each other** (decision 9960; point C1): a second and a third figure dropped into Values of columns, bars, a line, an area or a radar stand beside the
  first, each a colour with its name in the legend. Kept as `xm`, the key a table's further columns have; at most two beside the first. One rule and one drawing for the app and a
  downloaded file, `PORTAL.beside` (`widgets/beside.js`): to the drawings the measures are what the members of a split are, so columns stand side by side, bars one under the other,
  areas lie over each other with a line each and are never stacked, and no "Total" is said, since two measures add up to nothing. The colours are the values then: a field dropped
  into Split by colour is refused in words, and on a chart that is split a second figure takes the first one's place, as before. A measure of one's own stands first. A target, a
  trend, a calculation, small charts, a what-if and a board are for one measure, as they are for a chart without a split. Where only the largest are kept, All others are the same
  members for every measure. The lens a year before (S17-Fa) shows each measure's own year before, on the chart's scale, a month empty only where no measure has a figure.
- **A press on a part of a chart opens that part's card** (decision 9961; point C4), where the reader edits, on a dashboard and on a slide alike: the title and the legend open Title and
  legend, a figure Figures, the axis or a name Axis (or the field along the axis, where a form has no such card), a target's line Lines to compare, a trend's line Trend, a column, a
  slice, a dot or a line the value or the field its colour stands for. What is under the pointer is told by where it stands (`PORTAL.chartCards.at`), so it holds under a slide's editing
  layer too; the keys take what has the focus. The part is lit (`data-lit-part`) while its chart is the one chosen; the card the press before opened folds again; nothing of it is kept.
  In Edit such a press no longer filters; read and presented, a mark filters as ever. Switched off with `chbox`. The code: `templates/editor/chartpart.js`.
  **A tile's own things take their press themselves**: its head's buttons, their lists, a pager, a field are no part of the drawing, whatever lies under them (`theirs` in `chartcards.js`; the
  review of 24 December: By, Measure and Change the chart had stopped answering). What is said follows: in Edit a mark's card says "Click to change it" (`PORTAL.kpiHost.card`), a chart on a slide
  that a click on a part opens its card and that it filters read or presented (`chSaysPress`).
- **The legend's four sides, and its words** (decision 9962): under, over, at the left, at the right (`leg` "", "a", "l", "r"; on a phone the sides stand under). A reader's press on a
  word puts that colour away, a second brings it back, the last one that shows brings them all back. It is the visit's, never kept, and a downloaded page has its own. The totals over
  the columns, the shares and the hover are those of what shows ("Total of those shown"); what does not add up is counted again over the lines that show; a quiet line says it. The
  scale follows what shows; the order of the members does not jump. In a downloaded page a chart that opens as the app drew it does the same (`live`).
- **Figures that can be read** (decision 9963; points F18, F218): a map's figures are written again whenever the map changes its size, never smaller than 11 pixels on the screen; one wider
  than its bubble stands only where it lies on no other bubble; so a small map shows fewer, and the hover says the rest. On a phone a figure is wider than its column: one that would
  brush the next column is thinned out. Side by side, each figure stands over its own column (`data-at`), is thinned out before it touches another of its group, and none leaves the drawing. Every word of a mark's card, a legend and a trend is in the reader's language (F219).
- **Why a form is not offered** (decision 9964; point F220): the forms a chart cannot take stand greyed after the others, in the panel's gallery and in the list of a chart's head, each with
  its reason on hover, said on a press (`formsOf`). A mark's card is put away when its mark leaves the page or another page is opened (`PORTAL.plot.goes`), and a member with
  nothing stands as 0 in the downloaded page as in the app (F221). A radar split by colour keeps its shapes in the page, and a tile that stands there as drawn wears its panel's width.
- **A word stands inside its tile** in English, French and Spanish, in the panel and its gallery: where a translation is wider, the word list gives a short one (the word and two word joiners,
  `short` in `templates/panel.js`) and the whole one is on hover. **The Help names only cards the panel has** (`tools/check-help.mjs`: the titles of `CARD` and those a chart brings itself).

## A table's total and its colours; when the figures came (step GF1b, points B55, B56, B68 and F233; decisions 9925 to 9927)
- **A chart that is a table looks by one rule, `PORTAL.tablook`** (`widgets/tablook.js`, pure, in the app and in a file's slice): what it keeps (`cv`, a rule of
  `PORTAL.cells` a column, by the columns' own keys, which stay theirs when another column comes or goes; `tot`), its total and its colours. It is the tile's look:
  no figure of the data is changed.
- **The card Colour by value is the one of every table of cells** (`PORTAL.tcards`), asked for the sheet the engine makes of what the table shows
  (`editor/figtable.js`), a column at a time, on a dashboard and on a slide; never a second set of rules, tiles or drawings. A colour is drawn by the canvas's one
  `cvFacts`, `cvFace` and `byValue`, a slide's table's own. "All others" is no member: it is not coloured and counts in no scale.
- **A row without a figure wears no colour (decision 9925)**: where every cell behind a figure is empty or a word, the table says nothing or 0 there, but no sign, bar,
  ground or goal judges it, and it counts in no average, no count and no scale; a 0 that was typed is a figure and is judged. So it is in the Total row, with a colour
  on the table or none (`PORTAL.tablook.counts`, `had`, `whole`): for a column of the split, for a second measure, a what-if, a figure divided by another. The average of a change is
  the average of the rows' changes, a month with nothing being 0 there, as the row says; a row with nothing in both months is not in it. A goal that is empty or a word judges
  nothing. The page downloaded keeps such a cell empty (`nil` in `kpihost.js`), so that it says the same.
- **By goal** is one more way of that card, so a source's sheet, a slide's table and a chart that is a table have it alike: the goal typed, or the row's own in another
  column (a hidden one still counts), more or less is better (begun with by the heading, `PORTAL.plot.less`), the two borders. `PORTAL.goal.rate` decides. The sign
  is a tick, a diamond or a warning, with its word for a screen reader: a diamond, not the mock's line, which reads as a minus before a figure ("- 389").
- **The card Total row**: none, Total, Average or Count, under the rows on every page of the table, never sorted among them, of the rows that show. Total is each
  column's own function over all of it: a share is 100%, a change is worked out from the totals, a measure that does not add up says the whole's own figure.
- **When the figures were brought in (`PORTAL.stamp`, B68)**: "Figures of 23 December, 22:40" at a dashboard's foot, in About this data and in the page downloaded: the
  source's own `source.loaded`, else its entry's time; several sources each with its name; none said where a source has none.
- **What a downloaded page does not hold is said (F233, decision 9926)**: the file names the months the data has under the same filters and it does not hold
  (`lacks`); where last year or the month before needs one of them (`PORTAL.goal.out`), the figure says "This page holds only its own months.", with no colour and no
  change, never "No figures from a year before" and never a goal counted from the part of last year the file does hold.
- **A goal typed with a full stop (F233, decision 9927) is read by the language alone since step R-Typed (decision 10226)**: "A figure typed in a field", below. Until then 185.000 was 185,000
  in every language and 1.125 was 1,125 in a field that keeps two decimals.
- **Checks**: `node tools/check-tablook.mjs` (`tests/test_tablook.py`); the walk's block "GF1b"; the presses of B55, B56, B68 and F233.

## A figure typed in a field (step R-Typed, 27 December 2026; F443 and F449; decisions 10226 to 10228)
The owner, asked "When someone types 1.000 in English in a goal or a filter, should it mean one thousand or one?" (observation 583): **"One"**.
- **One reader, by the language alone, never by the field (decision 10226)**: `figTyped` of `templates/cells.js` (`PORTAL.cells.rules`), over the reader a sheet has (`tnum`). One full stop
  with three figures after it is the decimal sign in English (1.000 is 1, 185.000 is 185, 1.125 is 1.125, said as 1.13 where a field keeps two decimals) and parts thousands in French and Spanish
  (1.000 is 1,000). A comma with three figures after it parts thousands everywhere (185,000). After a lone nought nothing is parted, in any language: 0.750 and 0,750 are 0.75, -0,125 is -0.125. 1.234.567, 1.234,5, 200m, 1.5k,
  90% (90) and -5 are what they were. A size with a full stop keeps it a decimal sign (1.250m is 1.25 million).
- **Where it is asked**: every row of the panel that says `big` (`typed`, `large` of `templates/panel.js`): a figure's goal and a chart's options, the target of a gauge, a bullet, a line and a
  living block, a living block's "The figure", a shape's Target and borders, the Goal and, since this step, the Figure and the And of Colour by value, a filter's At least and At most; and the two
  fields that are not the panel's, by `PORTAL.ticks.figure`: the ends of a sheet's filter (`templates/grid.js`, `filterList`) and the filter menu of a table (`tfMenu`), in a downloaded page too, whose own language is English; and "At least" under a pivot's own
  funnel (`templates/pivotdraw.js`), in the app and in a file.
  Also so: "Each icon" and "Each coin" of a living block, "In steps of" and "Or those of at least" of a pivot, which read 185,000 as 185 too. These four, the Figure, the And and "The figure" say `big: "typed"`: read and said so, their arrows by one as before.
  Those two were the browser's own fields of figures before: 200m was read there as 200, 1.234.567 as 1.2346, and Colour by value read 185,000 as 185.
  A size, a distance or a turn (`num`) is no figure of the data and reads as before, and so do a cell of a sheet and a file.
- **The field says how it read what is typed (decision 10227)**: while it is typed a small tag on its upper edge says "= 185" where the figure is read other than it is written (`PORTAL.ticks.tells`,
  `.fig-read` in `templates/styles/ib.css`, which the shell and the views both wear); it covers no word and nothing moves for it. Once the field is left it holds the figure, its thousands apart.
  Words are no figure: the field takes its last one back and says so.
- **The arrows of such a field are its own, in a list too (decision 10227)**: the up and the down arrow step it by one, one press after another, and the list it stands in never takes them for its lines
  (`PORTAL.menu` leaves them to the browser's own field of figures, which this one is no more); Home, End and the Page keys leave the hand in it. A step says `input` and then `change`, as the browser's field did,
  so a pivot's own funnel, which hears `change` alone, counts by it at once; what the browser says again as the field is left is let go, so it is one step of Undo. The small arrow at its right end takes the
  field in hand, and held it steps on until the mouse lets go. All of it stands in `PORTAL.ticks.figure`, never in the list or in a place (`tools/check-panel.mjs`; F443's press: a sheet's filter, a pivot's funnel, the downloaded page).
- **What a field wrote itself is never read again (decision 10227)**: a goal kept from before keeps its figure, with more decimals than its field says too; Enter on a field nothing was typed in changes
  nothing. In French and Spanish a figure with three decimals is said with a fourth ("1.1250"), for "1.125" typed there is 1,125 (`figField`).
- **A typed figure is not lost under load (F449, decision 10228)**: the walk's check of a living block's rule read what is kept once, 450 ms after Enter; a slide is kept 400 ms after a change and in
  an idle moment, so beside other browsers it came later (600 to 800 ms with the processor slowed). Since step HF2 the check waits for the figure. Pressed side by side in four browsers, slowed, left by
  Enter, Tab, a press on another row, two figures in one moment and Done: every figure was kept. The app needed no mend.
- **Checks**: `node tools/check-panel.mjs` (the table in three languages, in three kinds of field), the walk's block "A figure typed in a filter of a table", the presses of F443 and F449.

## Two looks of a dashboard's chart (step WO1, 25 December 2026; F558, F562, F563; decisions 10108 and 10109)
- **The button that leads to the data source says so (decision 10108; 5510 before it)**: "Edit the figures in Data Factory" is a line of its own right under Figures from (`templates/editor/dashpanel.js`), for a small tile holds two short lines and
  cut words as long as these; step CP1 had shortened them for it. A slide's chart keeps its tile "Edit the figures", whose window opens over the slide.
- **The Colour and the Others of a dashboard's chart are the theme's colours in a row, as on a slide (9539)**: `dTheme`, the colours of the theme the dashboard wears (`pal` of the engine's `wear`), else the app's; the first circle gives the dashboard's own back, the last opens
  the Colours window, which has the same row on top. The tile's own Typography, Fill and Border stay as they were on both.
- **The notice under a figure stands 12 under it (F563)**, with a line and without: on a dashboard the tile's own step between its parts, never that and the notice's older 8 (`templates/styles/portal.css`).
- **Checks**: the presses of F558, F562 and F563; the walk's blocks PN1 and FX18.

## A choice that acts, a date's days, and this year beside last year (step CP1b, 26 December 2026; C43, C2, C3, C40, C7, C41; decisions 10135 to 10142)
The points: "Every switch and choice a chart's panel shows changes the chart as it says; one that has nothing to do on a form is not shown there." "Day, Week, Month, Quarter, Year stand beside the field; a press redraws it,
its labels fit, and the sum of all its columns stays the same." "January to December along the axis, a colour a year, each year its own total in the legend. The months still to come are empty, not nought."
- **What a choice has to do is said once, for the chart as it stands (C43, decision 10135)**: `ACTS` and `acts(d, k)` of `widgets/options.js`; a row that does nothing on this form is not shown, a single choice that does nothing goes from its
  row (`choicesOf`). Figures off takes the figures off every form (`PORTAL.plot.mute`); on a form that kept showing them before, off is kept as `lab: "none"`, so a chart kept earlier with the switch off opens with the figures it always showed.
  The form a chart already has, pressed again, changes nothing. The check: `node tools/charts-acts.js` presses every choice of every form in several states and fails where the picture stays (`MEANT`, `SAME` and `FIGURES` name what is meant).
- **It is asked of the drawing that stands, never of the form's name (C43, the review of #1333)**: a chart that cannot show what stands below zero is drawn as bars, columns or lines (`PORTAL.plot.instead`), and has their Order, Figures and Show (`drawnAs`).
  A choice is hidden only where pressing it changes nothing on this very chart: `tools/charts-acts.js` presses what is not shown as well (`cx.every`), on a second page of rows with a member below zero, one with no figure, one that is the only one and two months missing.
- **A tile's word and sign go by its value, never by its place (the third review of #1333)**: `TILE` and `SIGN` of `templates/stand.js` are read by the choice's value, so one taken out of a row (`choicesOf`), or put before it (a small figure's A sixth), moves no other's word.
  `tools/charts-acts.js` presses every tile of every option on every form and holds its word against what it sets, by a list of its own (`WORDS`), and reads the orders and the scale off the chart. A new word is written into both.
- **A chart kept before opens as it was (C43)**: a choice that did nothing on its form until this step (figures as and decimals of a list, a scorecard, figures in a row; the order of a list with columns; the height of a chart of steps; how the names of bars stand; words under a figure) is read only
  where it was pressed since: `act: 1` (`idleOut`, `actKeep` of `widgets/lines.js`; set by `setKey` and `asForm`). Without it the panel shows what the chart does.
- **A radar with the years in its colours leaves a month empty, whether its rows hold no figure or there is no row (C40)**: `PORTAL.plot.has`, its corners and dots in the app and in a file. Split by any other field it stands as it always did: a member no row stands for is drawn at the middle.
- **A right click on a period (B16 with C2)**: the mark names the quarter, Show only this filters its months, See the rows shows its rows (`markOf`, `tmPairs`).
- **A date's days (C2, decision 10136)**: the row Its days by stands in the card of the date itself, along the axis or in the colours. Kept as `pg: { <date field>: "y" | "q" | "m" | "w" | "d" }`, only where it is not what the field is by itself, beside the
  real field, so whoever reads which columns a chart needs reads true and an older app shows its months. The periods are the pivot's, `PORTAL.periods`; nothing else counts a week (30 December 2024 is of week 1 of 2025).
  `timed(d)` (`widgets/times.js`) gives the engine the description as it is drawn, the date under a key of its own ("month:q"), which `DIM`, `keyFn`, `colsOf`, `text` and `isOn` know, so every form counts and draws it as any grouping, in the order of time. A list that
  holds months alone greys Day and Week: "This date holds months alone: its days are not in the file."
- **A press on a period (decision 10137, to review)**: a quarter or a year filters the page to its months; a week or a day of a date the page filters by month filters nothing, and its card says so (`tmPairs`, `tmStill`). A trend, a moving average and a change run
  by the period shown and name no month then ("Trend: 12 a quarter, carried 3 quarters ahead").
- **This year beside last year (C40, decision 10138)**: a date alone along the axis dropped once more, into Split by colour, gives Year (`sy: 1`, `dims` and `split` the same field). `PORTAL.beside.years` gives every month of a year its place; a month without a figure is
  empty, never nought. Columns, bars, a line, an area, a radar; a table and a heat map a column a year. By quarter and by week the same. The lens a year before says "Both years stand in this chart already."
- **A title the app made follows (decision 10139)**: "Sales by month" by quarter is "Sales by quarter", with Year in the colours "Sales by month and year"; a title that was typed stays (`putOpt`).
- **How a value is worked out (C3, decision 10140)**: "Sum, Average, Count, Different ones, Smallest, Largest. Average of Sales by region shows the average of the rows, not of sums". The row Work it out as stands under Measure in the card of that very
  value, the pivot's words and signs. Kept as `ag: { <measure or field of words>: "avg" | "count" | "diff" | "min" | "max" }`, only where it is not what the value is by itself; `ways(d)` (`widgets/ways.js`, asked first by `timed`) hands the engine a measure of its own
  ("m0~avg"), which `MEAS` knows and no list offers. The figures are `PORTAL.figures.way`'s, line by line, the app's and a downloaded page's one rule and the pivot's figures: an empty cell and a word are no value, so in no average and no count; every total, column
  and year is worked out from its own lines, never from the figures of its parts. A count adds up; an average, a smallest and a largest do not, so they are no slice of a pie, no stage of a funnel and never stacked; every form that cannot show it so
  greys the choice with its reason (`wyNot`). A rate, a formula, people counted once and rows keep their own rule: every other tile greyed, "This measure is worked out by its own rule, the same for every total."
  A field of words dropped in Values is counted, or its different ones; a date is not. An average under a hundred keeps its decimals (46.7, under the pointer 46.67: `PORTAL.figures.mid`, the pivot's too). A chart turned into a pivot and back keeps its ways.
- **The order (C7, decision 10141)**: "The columns stand by another figure or as dragged by hand; a new member that comes with a newer file stands last, and the hand's order stays. Any order is turned by a second press; the largest or the smallest so many, with a number
  typed; the order holds for the colours of a split, the legend and a funnel's stages too." One rule, `PORTAL.order` (`widgets/order.js`, pure, the app's and a downloaded page's): Largest first, By name, As in the data, Another figure (`sort: "by"`, the measure in
  `sb`), By hand (`sort: "hand"`, the names in `hand: { <grouping>: [...] }`, "*" for several groupings together). The way it has, pressed again, turns it round (`up`), and its tile says so ("Smallest first", "Z to A"). By hand starts from the order that shows; its list in the
  card Order is one box of `PORTAL.fieldBoxes` (`one`), a line dragged by its grip, by a finger, or moved by Alt and the arrows. A member with no figure stands after the others both ways; one the list does not name stands last; the rest together always last.
  `so` says that the colours of a split and a funnel's stages follow: it is kept with every order chosen since this step, so a chart kept before, ordered by name, keeps its colours the largest first. `tl` and How many: the smallest so many, and a number typed (60 at most).
  A chart over time stands in the order of time. A sunburst stands largest first or as in the data, up to eight members in its inner ring; By name is offered on it, on a tree map, a pie of pie and a box and whisker only where two members have the very same figure (`ties`), the one thing it moves there. A Pareto chart, a tree map, a pie of pie, a histogram and the maps are made of their size and take no other order; a pivot, a stock chart, a box and whisker and a list with columns keep the orders they have.
- **The word for those that find room (step R-Drawn-2, point F409; decision 10223)**: a funnel that shows some of its members says which: "The 10 largest of 23." where the largest stand first, "The 10 first of 23." in every other
  order, and so over time (months, weeks, quarters, years) and as in the data, where the first ones in that order are what is drawn (`PORTAL.order.which(d, stood)`, asked by the app and a downloaded page). A funnel over months shows its first
  ten and not its ten largest: each stage is read against the one before it, which would be another month than the one before if some were left out between. How many holds in a downloaded page for months too. Checked: `tools/check-order.mjs`,
  the press of F409.
- **A colour for one part (C41, decision 10142)**: "Click one bar in Edit and give that bar its own colour; the others keep theirs. It stays that member's after a newer file and in another order." The card of the part pressed holds Colour of this part and
  that part's name; the card Look holds the colours of a rise, a fall and the whole of a chart of steps, and of what stands below zero, only where there is one. Kept as `pc: { <the member's name>: "#rrggbb" }` ("=<name>" for a measure of a combined chart) and `tones: { up, dn, at, neg }`.
  One rule, `PORTAL.partCol` (`widgets/partcol.js`, the app's and a downloaded page's): laid on the chart once it is drawn, a mark known by what it says, so no form knows of it; a part's own colour goes before a tone. A member the file no longer has colours nothing and is remembered.
  On a slide the canvas's cleaner keeps the names of `colors` and `pc` and the list `hand["*"]` as the reader wrote them (`chartPlain`, `templates/canvas/tabletools.js`): `plain` keeps the keys of a description alone, so "Station shop" lost its colour when the slide was kept.
  In a chart split by colour a part's colour is the legend's (`colors`), the same everywhere on the chart. A colour is chosen through `PORTAL.colour`, an own colour stays in another design theme.
- **A rate or an average split by colour is not stacked (C3)**: columns stand side by side, bars one under the other, each colour a bar (`_bo`, `PORTAL.beside.bars`).
- **A file's head and sheet**: Measure names the measure an average is of, By the date a quarter is of, a field of words counted by its own words; a tile's spreadsheet is counted by its period and stands in its order; a heat map and a slicer keep their order and Largest only (`templates/viewer.js`).
- **A file**: a downloaded page counts the same by the same periods (`tOf`, `tFn`, `kOf` of `templates/viewer.js`); a presentation file takes the day of each row along only for a chart by week or by day, and each row as it is where a value is no sum (`templates/filecut.js`).
- **Checks**: `tools/charts-acts.js`, `tools/charts-file.js` (the app beside the page downloaded), `tools/charts-before.js` (what was kept opens as it was), `tools/check-stand.mjs`, `check-beside.mjs`, `check-pivot.mjs`, `check-filecut.mjs`, `check-glass.mjs`; the walk's block "CP1b"; `check-figures.mjs`, `check-order.mjs` (`tests/test_order.py`), `check-partcol.mjs` (`tests/test_partcol.py`); the presses of C43, C2, C3, C40, C7 and C41.

## The two scales of Combined and of Columns and line, a trend on one figure, one member as a line (step R-Drawn-3, 27 December 2026; C20; decisions 10254 to 10258)
The point: "Combined: each scale has its own title, lowest and highest; a trend may stand on one figure; a figure below zero is drawn below the line, on both scales with their noughts on one line. One member of a split can be a line while the others stay columns."
- **One rule lays both scales, `PORTAL.axes.lay` (`templates/views/lib/widgets/axes.js`, pure, in the app and in a downloaded page; decision 10254)**: a scale runs from its lowest to its highest. An end a person typed is never moved. An end left empty is worked out
  from the figures, nought always among them, the trend's own figures too, and gives way so that both noughts stand on one line. With no end typed the two scales are laid by `PORTAL.plot.scales` as since step HF9, to the letter. Where the typed ends leave no place for one
  line (the left from 0, figures below zero at the right), each scale has its own nought, drawn as a line with a small 0 at its own side; a nought that is not on a scale is not drawn. Combined is drawn by one drawing, `PORTAL.mixDraw`, for the app and the page (before,
  each had its own); Columns and line stays `PORTAL.colDraw`'s, which asks the same rule.
- **What is past an end is cut there, never in silence (decision 10255)**: a small triangle at the edge, pointing where the figure goes on, in the panel's colour on a column and in the figure's own on a line; the figure over the column and the hint say the whole figure, the hint also
  "over the highest of its scale, cut there". A line and an area leave the plot where they cross its edge (`trim`) and come back; a figure past the edge has no dot. A column on a scale whose nought is not on it (a lowest over nought) carries the same mark where it starts.
  A figure cut below stands with its label under the plot, so the room under it is kept wherever a figure is below nought.
- **What is kept, and its rows (decision 10256)**: `ax: { l: { t, lo, hi }, r: { t, lo, hi } }`, each only where a person gave it, cleaned by `PORTAL.axes.clean`; six rows of the card Axis (`axRows` of `widgets/options.js`: Title, Lowest and Highest at the left, at the right), the right three only
  while a figure stands there. A limit is typed whole before it counts (`late`), read by the one reader of a typed figure. A highest that does not stand above its lowest is refused in words and changes nothing; two kept the wrong way round are read the right way round.
  **The rule and the rows are made for every axis (C5)**: another chart takes `ax.l`, the three rows and `lay` with one side; no second form of a title or a limit. The scales' words over the chart ("Up to 300", "From -200 to 80") say the typed ends, else the figures' own.
- **A trend on one of the figures (decision 10257)**: the trends of the other charts (`trend`: a line, 3 or 6 periods ahead), on Combined and on Columns and line over time, and "The trend of" (`ta`: the figure's place, none for the first). Worked out by `PORTAL.axes.trend`, the one least-squares line
  (Columns, Line and Area ask it too), over the periods in which that figure is there: a month with none is no point of it. Drawn dashed in the figure's colour on the figure's scale, the periods ahead as that figure is drawn; the legend says whose it is.
  It moves with its figure in the boxes and goes with it (`trended` of `templates/stand.js`), and goes when the form changes to one that has not that figure.
- **One member of a split as a line (decision 10258)**: "One as a line" in the card of the field in Split by colour (`sln`: the member's name, a period by its key), on columns stacked or side by side, a year beside another too; not to 100%. The others stand as if it were not among them; the line stands on
  the one scale they share, a period without a figure a gap. Over a stack stands the total of the columns alone and the hint calls it "Total of the columns", counted from their own lines (people once). Gathered in All others, filtered or put away, there is no line and the columns are as ever.
- **A small figure below nought hangs under the line** in Combined, in Columns and line and in Forecast to year end (`PORTAL.plot.stand`): the least height a column has to be seen by lay over the line before. Plain columns were left as they were.
- **Under the lens** (a year before) both drawings are laid from the figures' own lowest and highest of both years (`ll`, `lr`, `l2l` in `_sc`): the lowest was forgotten before, and what stood below nought was drawn as nothing there.
- **In a presentation file** the chart stands as its drawing, in shapes that can be changed, as every live chart does; both scales, titles, marks and the trend with it.
- **Checks**: `node tools/scales-check.js` (`tests/test_scales.py`): some twelve thousand made charts, each figure held against the height its scale says, worked out there; the press of C20; `tools/charts-acts.js`, `tools/charts-before.js`, `tools/charts-file.js`.
