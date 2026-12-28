---
paths:
  - "templates/filters.js"
  - "templates/filterways.js"
  - "templates/ticks.js"
  - "templates/views/lib/kpihost.js"
  - "templates/views/lib/widgets/lines.js"
  - "templates/views/lib/widgets/sviews.js"
  - "templates/views/lib/widgets/standing.js"
  - "templates/viewlink.js"
  - "templates/linkcard.js"
  - "templates/leftas.js"
  - "templates/views/lib/widgets/way.js"
  - "tools/check-filters.mjs"
  - "tools/check-viewlink.mjs"
  - "tests/test_filters.py"
  - "docs/briefs/FL1.md"
  - "templates/gridsheet.js"
  - "templates/sheetface.js"
  - "docs/briefs/FL2-cases.md"
---
# Filters

The binding rules in short. The full text is `docs/reference/filters.md`: read the part you change there before changing it. A step writes its rules into both (the reference in full, here the rule in one line).

## What a filter is (step FL1a; decisions 9846 to 9851)
- **One rule, `PORTAL.filters` (`templates/filters.js`, pure, no clock)**: a plain list of names, or a rule (all but these, begins with, contains, does not contain, the largest, a time that moves on, a figure's ends, its largest, above average); cleaned, worked out, said and compared there alone; never a second list of conditions (`tools/check-filters.mjs`).
- **What is kept is what was said, by the column it stands on** (`F: { column: list or rule }`, in a page's state, a saved view, a tile's `f`, a view of a slide); a plain list reads as before, figure for figure.
- **A time is counted from the newest month of the data**; where the data reaches past the present month (a plan), from the present one, which the place says (`PORTAL.kpiHost.present`); a newer file moves it on.
- **The largest and the average are worked out among the rows the other filters leave**, each by itself: the order never matters.
- **A page keeps its rules in `ST.W`**; `ST.settle` works them out into `ST.F` (members) and `ST.X` (a figure's ends) before the lines are read; a change goes through `ST.put`, `toggle`, `choose`, `drop`, `none`, never into `ST.F` beside a rule.
- **An empty cell is the empty value** (`PORTAL.filters.bare`), never the words "Not given".
- **The ways stand over and under the ticks of the one list** (`PORTAL.filterways`, rows of the panel, lent into the page by a slot; asked for late); a rule is one chip in words.
- **All that tie at the last place stay**, names and figures alike, and the chip says how many ("the 3 largest, 5 with ties"); letters count alike with their accents or without.
- **A downloaded page holds the rows the rules let through and says each rule in words** (`state.said`); a filter on a figure's ends cannot be taken off there. What ranks is ranked in the file itself by the same rule (`state.rank`, `PORTAL.filters` in the slice), among the rows before it.
- **A filter that leaves nothing hands on nothing**: `K.show` is told before anything is drawn, so no file holds the rows drawn before.
- **A figure typed is read by the panel's one field** (`big`, `typed`, step GF1), what is no figure is said; a filter counts lines, said beside the chips ("111 of 900 rows").

## What a filter reaches (step FL1b; decisions 9858 on)
- **A page's filters reach a tile with filters of its own too (it replaces OF1's "alone")**: `own` (`widgets/lines.js`) leaves out only what the page says of the columns the tile filters itself (`without`, `loose`, a view's `rows`, each with several columns); a click on a mark, a controller and a slide's page filters the same.
- **"Stands apart" is a tile's `ap`**: every line under its own filters alone; the switch in the filter button's list and in the card "Filters of its own" (there always, greyed without a filter: `idle`); no tile kept before is marked; the tile says "Only …" on a line of its own, in a file too.
- **It reaches every source by the column's name (B30; 9861 to 9863)**: `PORTAL.kpiHost.overs[page]` handed to each tile and each figure in words of another source (`under`); the list offers every source's names (`alsoIn`, `PORTAL.filters.AWAY`); a press on another source's mark filters the dashboard it is pressed on where that has the column, else that source's own page.
- **Whose name it is, is asked of what a source has, never of what a list shows just now (9934)**: `ownOf`, the engine's `find`, and `tidyAway` before anything is counted.
- **It says which tiles (B31)**: `board.reach` alone: "Reaches 6 of 10 tiles. Not: …" in the open list, a light frame on those that follow (`data-rch`), for a moment after a press; with the list shut a tile of another source says itself which filter that is on does not reach it (`missSay`, 9933).
- **A dashboard with no file of its own has the slides' one bar (9864)**: `slideFilt` with `wide`, its row and its choice kept with its view (`shown`, `ST.bf`); its board made before its row; its downloaded page says the filter in words (`ruled`, 9865).

- **A slide with charts of several sources has the same rule (9932)**: a name one of them lacks leaves nothing of it (a view's `set` with `all9`); a kept name none of them has is let go (`known`).

## A person's own words in a filter (step FL1b, F241; decisions 9930, 9931)
- **A column's own name is never translated**: what stands outside its page, and a row of several sources, goes through `ownAll`; a value stands whole in its button.
- **"Not given" typed is a name of its own**: kept as `PORTAL.filters.TYPED`, said by `PORTAL.filters.called` (the empty one "Not given (empty)" where both are), written out without its mark (`PORTAL.sources.written`).

## A filter on a figure has no list at all (step HF1, the fault F323; decision 9980)
- **Whatever reads the list in `templates/ticks.js` reads none where a place hands none** (`list: null`, a filter on a figure): mended there, never by a place's own empty list; `tools/check-ticks.mjs` ("no list at all"), the walk's block "EN5", the point B26.

## A saved view brings back what showed (step SV2, the points F494, B33 and F411; decisions 10067 to 10069)
- **One question, `shownNow` (`widgets/standing.js`)**: what a reader changed on a tile (`HOLD`, `BKHOLD`, `BKKIND`, a pivot's order and groups, a borrowed chart's months) becomes the view's tiles (`PORTAL.sviews.tile`); where a tile stood (its list's name, the level gone down to, a table's order `turned`, the colours put away on a legend, a typed table's filters, a block's side) is the view's `vs`, by name (`stand`); a new thing a visit changes on a tile is added there and in `VISIT` in the same step, never a second list.
- **Opening a view lets go of everything changed since** (`visitDrop`), Standard too; what-ifs, a search, a list's page, the look and the step in hand are no part of a view. A name gone from the data stays said, over no line; a view with no `vs` opens as it did.
- **Save what shows is asked about too where the page's own "My view" holds less than what shows**: Save as new takes the star "My view" had, Replace gives the view the name in hand; its Undo takes back the saving alone (`unsaved`), what was changed after stays. A split table's order is kept by its member's name; one the data has no more is said under the table (`gone`).

## A tile's own filters, one rule for the app and a page (step VF1, the points F616, F324, F423; decisions 10118 to 10120)
- **`PORTAL.filters.own` (`templates/filters.js`) alone narrows a tile by its own filters** (`f`: its lists, then its rules among what those leave; then the members it leaves out, `xf`): asked by the app (`own`, `widgets/lines.js`) and by a downloaded page (`ownOf`, `templates/viewer.js`), each handing its rows, names and words (`OWNIO`); never a loop over a tile's `f` in either.
- **A new kind of filter of a tile stands in `tools/filters-file.js`** (`OWN`), which presses the same filters in the app and in the page it writes and compares every tile (`tests/test_filters_file.py`: a part of each, `--short`; the whole by hand).

## What a figure is compared with is counted under its own filters (step DW1, F626, decision 10122)
- **One way to a tile's lines of other months, `own(def, "month")`** (`widgets/lines.js`): whatever month is pressed on the page, laid on by a controller or kept as its own filter, and under every other filter, the tile's own, its rules and the members left out first; asked by the month before, the year before, a goal of last year and "What changed" between two chosen months; never `without("month")` by itself.
- **What ranks is worked out in each month or period that is compared, by itself (10127)**: the largest and above average, through the one rule (`per` of `PORTAL.filters.own`, `list` of `own`, `span` in a downloaded page): a month compared says what it shows when it is pressed.

## The filters stay in sight (step FL3, the point B36; decisions 10163 and 10164)
- **One line under the bar, `PORTAL.kpiHost.pinned`** (`.xp-pin`): the row's own pills (`filters` with `pin`, `slideFilt`'s `pin`) for the filters that are on, never a second list; it takes no height, stands at the top of whatever scrolls the page, and is not there presented, printed or in a file.
- **The page stays where it was scrolled to as it is drawn again (`stay`)**: the browser holds nothing until the tiles stand, and what the head grew by is given back (`moved` in `tools/points.js`); **a mark pressed on a tile stays where it is in the window**, as far as the page is long enough (F745).

## A link to a view (step FL3, the point B35; decisions 10165 to 10167)
- **One rule, `PORTAL.viewlink` (`templates/viewlink.js`, pure)**: what shows, as values cleaned by the same `clean` on the way out and in, in the page's own address after the # (never sent to a server), coded by `PORTAL.anywhere.pack`, never a second code; caught before the shell reads the address.
- **What a view shows is `way` of the engine (`widgets/way.js`)**: the saved view, the tab, the controllers; a page takes it in by `handed` (its filters, each on the column of its name, before anything is counted) and `landed`; what it does not have is said (`missSaid`, `sayLost`: one note).
- **The names in a link are said in its card** (`templates/linkcard.js`); it is a capability of the row Page filters; a page with no address of its own shows the button greyed with its reason.

## As it was left (step FL3, the point B34; decisions 10168 to 10170)
- **One value, the link's (`PORTAL.viewlink.clean`), kept by `PORTAL.leftAs`** (`templates/leftas.js`, "portal.left", this device alone): in the tab's own store what this tab showed, in the browser's what was left last, a dashboard whole, never two tabs' filters mixed; a page's `leftOf` reads it once as it is first opened, `leaveAs` keeps it.
- **Filters nobody changed by hand are never left nor put back**: the dashboard opens with those of its view by now; a "My view" the page made by itself is no view chosen; what a link, a chapter or another page gave goes along with the first change by hand (`given9`). "portal.left" is in no backup (`ONLY`) and one value a dashboard between tabs (`tabWay`).
- **A step and the show leave nothing behind (10170)**: while the filters or the tab stand as a step laid them, or the tab as the show turned to it (`way.laid`, `readersOwn`), the reader's own from before the steps are what is left; the first change by hand under a step is the reader's own, and what stands then is left.
- **Kept only when what shows is other than as it opened, and in the browser's store only by a person's own press in that tab**: a link or a chapter only looked at, and a tab drawn anew for a newer file, take nobody's place.
- **Only what the person changed (`d`: filters, tab, view, controllers), and what was changed on the dashboard since always wins**: beside it a print of the arrangement (`wayPrint`); where that is another at the next opening, the arrangement shows and only the filters and controllers left are put on it; a filter pressed never leaves which view showed.
- **With a controller alone the line of chips says how many rows** (`tally`), never "Showing every row."
- **How a tab opened is noted too (`stands`)**: read again it opens the same way, never with what another tab left meanwhile.
- **A link, then a change by hand: the later act counts** (`PORTAL.viewlink.behind`, called by `keep`): what stands after the change comes back, read again and at the next visit, never the link's filter nor every row.
- **The later of the two counts**: the star pressed lets go of what was left (`drop`); what is changed after it stands tomorrow. A page read again shows what stood.
- **A figure of the dashboard shown elsewhere (a slide, another dashboard, the home) never reads what was left**: only its own page does.

## Days and conditions, on a sheet and on a dashboard (step FL2, the points D39, B25 and D38; decisions 10171 to 10174)
- **A time may be days (10171)**: `{ last, of: "day" | "week", back }` and `{ from, to }` (a day, or a month for its first or last day), both ends counted, a week from Monday; counted from the newest day of the data, from today where it goes past it; "Today" and "Yesterday" are said only where they are true (`ready`), else "Newest day" and "The day before".
- **A data source's sheet asks the same rule (10172)**: its filter is ticks, two ends, or `{ r: rule }` (a table's own list: `k: "r"`); each value asked once (`sieve`), what ranks among the rows the other filters leave (`rank`), before the search; never a condition of the sheet's own. What a value is, its column says (`asks`, `flAsks`).
- **One maker of the ways, `PORTAL.filterways`, for a sheet and a page**: conditions are tiles, a tile that needs a word or a figure leads to its field, a lit one pressed again is taken off; the calendar is its own; a place that stays standing says `still` and paints (`waysOn` of `templates/gridsheet.js`).
- **On a page a filter of days is two ends beside the months it touches (10173)** (`daily`, `X.month`, the day of a line by `PORTAL.kpiHost.dayIn`): a line whose file gave a month alone counts only where all of that month is asked for, so does a source that holds months; what is compared with a month before never counts a day outside (`"~days"` of `own`); the period a figure says is those days, in a downloaded page too (`spec.days`).
- **A column the place knows is days or figures offers their ways though words stand among them (10174)** (`offer`'s `sure`: half of its words), in Edit as in the view.
- **The cases and their answers**: `docs/briefs/FL2-cases.md`; `tools/check-filters.mjs`; the walk's block "FL2".

## Several levels, one's own order, a colour, and what is kept (step FL2, the points D35, D36, D40 and D41; decisions 10175 to 10179)
- **First by, then by (10175)**: a sheet's order is a list of levels, `by: [{ c, down, hand, top }]`, read by `PORTAL.grid.order` for a file's rows and by `ordered` of `PORTAL.cells` for typed ones; the view keeps them in its state (`key`, `dir`, `how`, `then`), Edit moves whole rows by the act `sort`; an empty cell stands last in every level, up and down; an order to look at moves no row (F691).
- **My own order is the column's, `mine` of the look, by its key (10176)**: names in a list, kept, followed to a new key and through a newer file; a name it does not know stands after those it names, by name, and is said (`sortNew`); its one rule is `PORTAL.names.sorter(names, PORTAL.names.by(dim))`, asked by a chart By name, a table's and a pivot's heading, a slicer, every filter's list and a downloaded page; never a second comparing of names. A chart never told an order opens as it did.
- **The card Sort is `PORTAL.sortcard`** (`templates/sortcard.js`): the panel's rows and boxes in the one small card; a place hands values and acts (`sortOpen` of `templates/views/data.js`); what a drag does a press and the keys do too.
- **The colours a column wears are read by `PORTAL.cells` alone (10177)**: `dyes`, `dyesIn`, `dyed`: a fill, the words' colour, what a rule gives it (a shade of a scale is none); a filter by colour is `{ dye: [...] }` (a table's own list: `k: "dye"`), asked before what ranks; a colour on top is a level (`top`, in the state `how` "c:..."); their names and samples `PORTAL.dyes`, never a code on screen.
- **Only this value (10178)** is a tick, or both ends of a figure, put on through `filterTo`: taken off as any filter is.
- **What is looked at is kept for the person, on the device (10179)**: `portal.sheet-views`, `PORTAL.sheetviews`: a source's filter and order as they stand, and views by name, by the columns' keys; the panel is `PORTAL.sviews.open`, the dashboards' and slides' own; no dashboard, row, figure or look is changed by it; a source removed takes its own along; one of the view's filters taken off in Edit is off after Save (`viewOff`), a Cancel gives it back.
- **The cases and their answers**: `docs/briefs/FL2-cases.md`, parts 3 and 4; `tools/check-sheetorder.mjs`; the walk's block "FL2b".

## A name left out that the data does not have (step R-Filter-1, the point F638; decision 10214)
- **Counted by the one rule, `gone` of `PORTAL.filters.own`, said by `goneSaid`**: "1 value it leaves out is not in this data", beside "of its filter"; no name is matched to another (0.25 is not 25%), the name stays kept and is left out again once it is back.
- **A file says what the app counted, never what its own rows lack**: `gone` on a panel; in a presentation the names left out go along (`sets` of `templates/filecut.js`), so one that is only not among the file's rows is not called missing.
- **At least and At most are typed as every figure is (step R-Typed, 10226)**, on a dashboard, a sheet and a table: the one reader, by the language alone, and the tag that says how it read (`docs/reference/chart-panel.md`, "A figure typed in a field").


## What ranks, on a slide too, is asked again after every change (step R-Filter-2, the point F742; decision 10240)
- **`ranked` of `lensMake` (`widgets/lines.js`)**: a mark pressed, a tick, a filter taken off a slide's view asks the largest again among the rows the other filters leave, as a dashboard does; so a view taken up again (a step gone back to, a saved view) shows what it showed.

## What compares two periods ranks each of them by itself (step R-Filter-3, the point F684; decisions 10259 to 10261)
- **Only what is known to compare two periods is ranked by itself, everything else keeps the rows it has**: Change on the one before and on a year before, the year to date on the year before, a table's Change, What changed, a pivot's Change across a date, the small line beside a change on the month before (`widgets/apiece.js`; `rowsFor` in `viewer.js`). A new calculation that compares joins `compares` and `comparesOf` in the same step.
- **Where the ranked members are what the tile names (rows, columns, colours, small charts, a level gone down to, a name chosen in it) it stays over all that shows (10260)**: one question, `PORTAL.filters.apiece`.
- **The tile says it (10261)**: "The change ranks each month by itself." (or "each period").
- **Where a ranking is taken out of a rule, only the ranking goes (`unranked`)**: the names ticked beside it, all but these and the words stay, never the whole rule left out.
- **The year so far at every point of an axis is asked in one pass** (`run` of `PORTAL.filters.own`, `runOf` in `widgets/apiece.js`, `soRun` in `viewer.js`), never the rows again for each point: 250,000 rows by day froze the page.
- **Held by `tools/apiece-check.js`** (`tests/test_apiece.py`, `--short`), which works every answer out from the rows and counts the rows a press walks: a new form or comparison is a tile there; the running sums by `tools/check-sofar.mjs`.
