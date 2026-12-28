---
paths:
  - "templates/pivot.js"
  - "templates/pivotdraw.js"
  - "templates/views/lib/widgets/goal.js"
  - "templates/views/lib/widgets/goals.js"
  - "templates/periods.js"
  - "templates/pivotcards.js"
  - "templates/fieldboxes.js"
  - "templates/stand.js"
  - "templates/chartcards.js"
  - "templates/finder.js"
  - "templates/views/lib/widgets/pivots.js"
  - "templates/views/lib/widgets/optrows.js"
  - "templates/views/lib/widgets/plot.js"
  - "templates/views/lib/widgets/axes.js"
  - "tools/scales-check.js"
  - "templates/views/lib/widgets/beside.js"
  - "templates/editor/chartpart.js"
  - "tools/charts-before.js"
  - "tools/charts-file.js"
  - "templates/views/lib/widgets/options.js"
  - "templates/views/lib/widgets/times.js"
  - "templates/views/lib/widgets/ways.js"
  - "templates/views/lib/widgets/order.js"
  - "templates/views/lib/widgets/partcol.js"
  - "tools/charts-acts.js"
  - "templates/panel.js"
  - "templates/viewer.js"
  - "tools/check-pivot.mjs"
  - "tools/check-panel.mjs"
  - "tests/test_pivot.py"
  - "docs/briefs/PT1.md"
  - "docs/briefs/CP1.md"
---

# The charts' panel: the pivot table built by dragging, and the boxes every chart takes next

The binding rules, each by its owner's words in short. The full text is `docs/reference/chart-panel.md`: read the part you change there before changing it. A step writes its rules into both (the reference in full, here the rule in one line).

## The pivot table: its rules and its drawing (step PT1, first part; decisions 9696 to 9712)
- **One value, `pv`, the four boxes** (`r`, `c`, `v`, `f`; a field's `g`, `w`, `top`, `min`, `out`; a value's `ag`, `as`), cleaned by `PORTAL.pivot.clean` (`templates/pivot.js`, pure, after the shell); the engine's slots (`m`, `dims`, `split`, `more`, `pas`, `top`) are written from it at every `clean` (`pvIn`); a pivot kept before is read (`read`), slots changed by their own keys read again (`merge`); days are `PORTAL.periods` (`templates/periods.js`), for every chart's axis next.
- **Worked out once per list of lines and pivot** (`PORTAL.pivot.work`, `pvOnce`: the last four kept a list, counted `pivot`): a line's own figure down the engine's columns, exact as `colsOf`; any other measure asked of `cube` level by level; every total from its lines, never added up; an open, a shut, an order, a search walk no line; `top` and `min` leave one row "All others" (a pivot kept before with several groupings keeps its largest combinations, `cut`, until a row field is given its own); drawn by `widgets/pivots.js` alone (`pivotForm`), past 200 rows only those in view.
- **Filters in the row over the table and on a heading are the one list** (`PORTAL.ticks`), kept on the editing screen, held read (`HOLD`), a visit's on a slide; a figure pressed says its lines in the foot, See the rows is `openLines`; a new pivot's file opens on the app's drawing (`filePlain`); `tools/check-pivot.mjs`, the walk's "PT1a".

## The pivot built by dragging: the right panel (step PT1, second part; decisions 9713 to 9719)
- **The cards are sections of the one panel** (`templates/pivotcards.js`, `PORTAL.pivotCards`, the script `shell-boxes`, never in a file): Pivot table (the sentence), Fields, Where they stand, the part in hand, Start from (each ready pivot drawn small with its real figures, `peek`), in `form: "top"`; the engine hands what the data holds (`pvCards`), `optsOf` the cards, so a tile, a slide's chart and "A new chart" show them by `PORTAL.optRows` (kind `own`).
- **Every act sets `pv` through the place's doorway**: one step of Undo each, never joined as a burst (`PVSTEP`; `chSet` `alone`); the part in hand is a visit's (`hand`), a heading pressed on the editing screen takes it too.
- **The boxes are a kind of row of `PORTAL.panel`** (`templates/fieldboxes.js`, `PORTAL.fieldBoxes`: `boxes`; a row of tiles with `drag` or `finds`), knowing no pivot, taken by every chart next (CP1): its boxes a list, or a function where they change with the form; a row that says none of the three is drawn as before; everything a drag does is also done by a press and by the keys, a finger too (a long press); a mouse is followed from the press on (a quick flick lands); on a phone the boxes stand one under the other; `tools/check-panel.mjs`.
- **The click after a drag is the drag's, told by the press it ends, never by the clock** (step CH1, point F595, decision 10115; `arm` in `templates/fieldboxes.js`); V13's press holds it ("busy 600" of `tools/points.js`).
- **One rule of a move** (`PORTAL.pivot.why`, `move`, `out`): what a part becomes in a box, a date's next free group, a figure a second time shown another way; each limit said in words, a refusal changes nothing.
- **The field that finds is one** (`templates/finder.js`, `PORTAL.finder`): PV2's Find a setting and the pivot's Fields; no place makes a field of its own.
- **Nothing a pivot had is lost** (`PLACE`): what the boxes say leaves the option cards; every other row keeps its key and card ("What it counts", "Grouped by", folded); Look gains five rows; switched off (`pvbox`, `dash:pivotbox`) the options stand as before.
- **The look is kept and works nothing out again**: sub-totals hidden (`sub`), All others left out of view and still in every total (`rest`), a group opened one by one on the editing screen (`op`; a visit's when read); the working out is named by `PORTAL.pivot.core`, a look handed to it (`W.look`).
- **The points V1 to V23 are pressed by `node tools/points.js V`**, by a pivot's own words of the habits' hand (`tools/habits.js` `pivot`: sentence, boxes, field, box, part, group, heading, figure, title; a drag "to box", "to nowhere"); a whole figure's step is named by its first and last (0 to 9).
- **Empty cells and figures below nought**: a figure's empty cells are a member of their own (Not given) among its steps; a grouping counted and its different ones leave the empty member out; a sum of empty cells alone is no figure; a change in percent from nought or below is a dash; what has no figure stands last in an order; the order pressed in Edit is kept (`so`); the lines behind the tile are the pivot's own; its date field is called by its column's heading.
- **Its look, as a hand found it (F72, F75 to F82)**: headings stay together at the top, only the corner and the names' columns at the left; a heading over several columns keeps its words in sight; an open group's row stands out of the scale; the table's layout choices are the card Layout in the panel's one form; a held part moves the panel at its edge; a ticked name leaves its list at the very place (`stood`); own names stay as written, the app's words around them are the reader's; the sentence says all that narrows the figures.
- **What does not fit is greyed with its reason, never missing**: a way to work out for a line's own figure, a share only of what adds up, running and change with a field in Columns.
- **On a slide a pivot's table takes the room left and scrolls inside its place**: its tile is never drawn smaller to fit (`.slv-tile .wg-pvb`), read and presented.
- **A pivot the file cannot work out** (a joined measure, another dashboard's) **stands whole there** (`stood`, `E.still`) and the viewer opens, shuts and orders it (`pvLive`); office files get the figures right and plain (HTML first): a slide's pivot is one picture in the presentation file (`pvFit`), what is left out counted in a line, what it is narrowed to said in another (`narrows`).

## The pivot table, second part (step PT1b of the ten; decisions 9965 to 9973)
- **The pivot table stands fourth among the forms** (`FORMS`; F311): in sight without a scroll wherever a chart is made, on a phone too; never moved down again.
- **A date by its weeks and days** where the file keeps its days (`env.day(k)`, from `data.said`); a line without a day stays under its month; `PORTAL.periods.day` (9966).
- **One drawing, `PORTAL.pivotDraw`, and one rule of its fields, `PORTAL.pivot.fields`, for the app and a downloaded page (9965)**: the engine and the viewer hand them what they hold; the page's pivot orders and filters as the app's, worked out from the file's rows (`y_` columns only where a pivot reads them); its script goes only into a file that holds one (`ASKED` of `engine/build/slice.py`); a new thing a pivot shows goes into the drawing, and into `PIVOTS` of `tools/charts-file.js`.
- **A slide's pivot in a downloaded presentation (9967)**: figures read line by line take the rows themselves, their columns alone (`lined`, `filecut.js`).
- **Only what was changed changes (9968)**: a measure set by its own key touches that value alone (`merge`); different ones of empty cells are empty, each cell carries its own line, a tile's sign is in the reader's language (9969).
- **A pivot on a slide has all its hands (9970)**: its lists and its rows' window open over the screen (`PORTAL.overRoot`, `#ed-wg`), never on the page that does not show; a tick is kept with the slide on the editing screen (`_keep`), else the visit's; no key pressed there moves the show.
- **A downloaded presentation counts as the app (9971)**: rows held added up count by what each stands for (`count`); See the rows is greyed there with its reason (no `lines`). **In a low frame the figures come first (9972)**: the foot and the tools give way, the table scrolls (`wg-slv`).
- **A slide's pivot is checked by a real wheel (9973)**, in a browser started with `--window-size` as large as its page: in full screen a wheel outside the test browser's own window (800 by 600) moves nothing, whatever the app does.

## What every drawn chart asks (step CP1f; decisions 9720 to 9726)
- **One part for the app and a downloaded file, `PORTAL.plot`** (`widgets/plot.js`; `tools/check-plot.mjs`): a drawing never decides these itself.
- **The whole is the whole (9720)**: a figure in the middle and every share are worked out over all the data; what finds no room stands as All others with its figure and share (`rest`); a chart that shows some members and no whole says how many ("The 10 largest of 11."); a sunburst with a figure below zero is drawn as bars, as a pie is.
- **A figure stands at its own column's end (9721)**, under it below zero (`at`, room kept by `base`), never over another figure or another's column: thinned out by measuring (`room`), the hover says it; in a ring never wider than its hole (`fit`).
- **What stands below zero is drawn below zero (9721)**: a stack's parts above it stand up, those below hang from it (`PORTAL.stack.signed`), a bar runs to its left (`along`), a split line under it, and no share is said there.
- **A form that cannot show it is drawn as one that can and says so in one line** (`PORTAL.plot.instead`: a pie, ring, tree map, sunburst or radar as bars, a stacked area as lines, a Pareto as columns, 100% as a stack); the downloaded page reads the same rule and says what the app says, form by form (`node tools/charts-file.js`, `tests/test_charts_file.py`).
- **A rise and a fall by whether more is good (9722)**: `less(name)` reads what is measured, never every word ("Profit after tax" and "Tickets sold" are more-is-better; an unknown word too), `tone`: the house's `--good` and `--bad`, for a waterfall, What changed, its list and a column below zero.
- **No two members of a chart wear one colour (9732)**: after the house's seven the same again, paler (`shade`); **an axis of months (9733)** says the year once, under its January, and as many names as stand whole (`months`); a radar's names in two lines inside its tile (`spoke`), a map's figures over its bubbles where they find room (`spread`), a funnel says how many stand below zero (`unsaid`); the app and a file alike.
- **Columns, a line and an area are drawn once (9734)**: `PORTAL.colDraw` (`widgets/coldraw.js`), for the app and the downloaded page, split or not, with target, trend and scale; `viewer.js` never draws them itself; what a chart wears goes with its panel (`PORTAL.fileWorn`), so a filter pressed in the page loses nothing; a split's members are ranked by the chart's own measure and coloured in that order in both.
- **What stood before CP1 is a list, `tests/charts-before.json` (9726)**: every option, choice, mark, three dots, downloaded page and presentation file of every chart, found again by `node tools/charts-before.js` (`tests/test_charts_before.py`); an entry changes only where a step means it to, said in its pull request.

## A figure and its goal (step GF1; decisions 9836 to 9839)
- **One rule and one drawing, `PORTAL.goal`** (`widgets/goal.js`, pure, in the app and in a file's slice): the figure, its goal, whether lower is better and the two borders give the colour, the sign, the word (On goal, Nearly, Behind), the per cent and how far off; a gauge, a bullet, a chart's target line and a scorecard ask it (`met`, `rate`) and look as before; whether lower is better starts as `PORTAL.plot.less` says it of the measure's name, never by a second list (`tools/check-goal.mjs`).
- **A colour never says it alone** (a sign and a word beside it); below its goal a figure never says 100%; a goal or a figure not above zero gives no per cent; a goal that cannot be compared (last year of more than twelve months, no year before) is said in words, never in a colour.
- **A goal of last year is of the months asked for (step R-Filter-1, F670, 10215)**: `goalAsked` (`widgets/goals.js`) and `askedMs` (`viewer.js`) say which, whoever asks (tile, page, view, controller, pointer), `PORTAL.goal.months` adds those this year has no row in; "Compare with: Last year" the same; none or every month asked for, or days: as before; what last year lacks is named (`lacks`), with no goal where its data does not reach back.
- **What a figure keeps** (`figure`, `spark`): `target` typed or `gk` "col" with `gm`, "year", "type" (nothing typed yet: no figure is made up); `limit` lower is better; `gb`, `gs`, `cw`, `sm`; its five cards (Goal, Colour, How it shows, Compare with, Size) are rows of `optsOf` (`goalCards`, `widgets/goals.js`), the kind "tiles" of `PORTAL.optRows`; against the budget it is drawn as before.
- **A target is typed as people write it** (F137): the panel's "num" with `big` asks the one reader of a typed figure (`PORTAL.cells.rules.figTyped`, over the sheet's `tnum`: 200m, 1.5k, 2 bn, 1.234,5) and shows what was understood; every row where a target or a goal is typed says `big` (`tools/check-panel.mjs`).
- **A small figure** (`sm`, `.wg-small`): its name, figure, change and goal alone; widths a quarter and a sixth; two in a row on a phone, four on a tablet; its figure shrinks to its tile, never cut; **a figure tile's tools stand within it, in one line over its title, only under the pointer or the keys** (no room, or edited: the three dots alone); the figures of a row stand on one line in one size (F159, F161) and never while presented.

## Every chart built by dragging, in the one right panel (step CP1a; decisions 9727 to 9731)
- **A chart's panel is the data source's form (9727)**, on a dashboard, a slide and in Create a chart: Chart (the sentence, the gallery, Figures from, what to do with it), Fields, Where they stand, the part in hand, then the options card by card, folded, each saying at its right what is chosen; title, note, months and lit members stand where they belong (`chartRows`).
- **Where a field may stand is one table of values, `PORTAL.stand` (9728)** (`templates/stand.js`, pure: `boxes`, `read`, `move`, `cards`, `says`); its cards are `PORTAL.chartCards`, never in a file; a move is the engine's own option `mv` through `setKey`, one step of Undo; nothing new is kept.
- **Nothing a chart had is lost (9729)**: every row of `optsOf` has its card (`CARD`), an option of one field or value shows while that part is in hand; only "One more" and an empty split are the boxes' own; `secs` stays for its other readers; switched off (`chbox`, `dash:chartbox`) the old cards stand.
- **What a drop does (9730)**: a place for one changes it (a figure in Values of columns, bars, a line, an area or a radar stands beside the first: 9960), a full place for several says so, the last field needed stays; a field in Filters waits for its values, for the visit; a refusal is said and changes nothing; Swap lets the axis and the colours change places.
- **The same by a press, the keys and a finger (9731)**: Alt and a side arrow go past a box of the other kind (`past`).
- **Two or three measures beside each other (9960; C1)**: `xm` on columns, bars, a line, an area and a radar, one rule `PORTAL.beside` (`widgets/beside.js`, the app and a file): each a colour with its name, side by side, never stacked, never with a field in the colours, no "Total"; `tools/check-beside.mjs`.
- **A press on a part opens its card (9961; C4)**: only where the reader edits, dashboard and slide alike (`editor/chartpart.js`; `PORTAL.chartCards.at`, `light`): title, legend, figure, axis, target, trend, mark; nothing is filtered there; the head's buttons and lists, a pager and a field keep their own press (`theirs`); a reader's own press filters as ever; switched off with `chbox`.
- **The legend stands under, over, left or right (`leg` "", a, l, r), and a reader's press on a word of it puts its colour away, a second brings it back (9962)**: the visit's, never kept; totals and shares are of what shows and one line says so ("Hidden: Pads. The totals leave it out."); the app and a file.
- **A map's figures are never under 11 px on the screen and a phone's figure never brushes the next column, side by side it stands over its own (`data-at`; 9963; F218)** (`PORTAL.plot.told`, `thin`); every word of a mark's card and of a legend in French and Spanish (F219).
- **A form that does not fit stands greyed after the others with its reason, in the panel and in the head's list (9964; F220)** (`formsOf`); a mark's card goes when the mark or the page does (`PORTAL.plot.goes`); a member with nothing stands as 0 in a file too (F221).

## A table's total and its colours; when the figures came (step GF1b)
- **A chart that is a table: one rule, `PORTAL.tablook`** (`widgets/tablook.js`): its colours by value (`cv`, by the columns' keys) are the one card of `PORTAL.tcards` over a sheet made of what shows (`editor/figtable.js`), drawn by the canvas's `cvFace` and `byValue`, never a second set; its Total row (`tot`) is each column's own function over the whole, never added up, never sorted; `tools/check-tablook.mjs`, the walk's "GF1b".
- **By goal is a way of Colour by value** for a sheet, a slide's table and a chart alike; `PORTAL.goal.rate` decides; a tick, a diamond or a warning, never a line (it reads as a minus).
- **A row without a figure wears no colour** and counts in no average, count or scale, in the app and in the page downloaded; a typed 0 is a figure.
- **What a downloaded page does not hold is said (F233)**: `lacks`, `PORTAL.goal.out`: "This page holds only its own months.", never "no figures", never counted from a part.
- **A figure typed is read by the language alone, in every field (step R-Typed, 10226 to 10228, in place of F233's 185.000)**: 1.000 is one in English, one thousand in French and Spanish; one reader, `figTyped` (`templates/cells.js`), asked by a panel's row that says `big` and by `PORTAL.ticks.figure` (a sheet's filter, a table's filter menu), never a browser's own field of figures; a tag on the field says "= 185" while it is typed; what a field wrote itself is never read again; its arrows are its own in a list too and say `input` and `change` (`PORTAL.ticks.figure`, never the list).
- **"Figures of 23 December, 22:40"** is `PORTAL.stamp`'s alone, from the source's own time; none is made up.
- **A dashboard's chart (step WO1, decision 10108)**: "Edit the figures in Data Factory" is a line of its own under Figures from, never a small tile; Colour and Others are the theme's colours in a row (`dTheme`: the theme worn, else the app's), the Colours window last; the notice under a figure stands 12 under it, with a line and without.

## A choice that acts, a date's days, years beside each other (step CP1b)
- **A choice a panel shows acts on this chart, or is not shown (C43, 10135)**: `acts(d, k)` of `widgets/options.js`; a new option or form is pressed by `tools/charts-acts.js`; figures off is `PORTAL.plot.mute`.
- **Hidden only where a press changes nothing on this very chart**: `acts` is asked of the drawing that stands too (`drawnAs`: a pie with a figure below zero is bars); a choice that begins to act on a form is read only with `act: 1` (`idleOut`, `widgets/lines.js`), so a chart kept before opens as it was.
- **A tile's word and sign stand under their value** (`TILE`, `SIGN` of `templates/stand.js`), never by their place; a new one also into `WORDS` of `tools/charts-acts.js`, which presses each.
- **On a radar with years in its colours no figure and no row are both empty, never 0**: `PORTAL.plot.has`; split by another field it stands as before.
- **A date by day, week, month, quarter or year (C2, 10136)**: `pg` beside the real field, counted by `PORTAL.periods` alone; `timed(d)` (`widgets/times.js`) is the description as it is drawn; ask `isT` and `timely`, never `=== "month"`, of a grouping that is drawn.
- **A press on a quarter or a year filters the page to its months; on a week or a day of months it filters nothing and says so (10137)** (`tmPairs`, `tmStill`).
- **This year beside last year (C40, 10138)**: `sy`, `PORTAL.beside.years`; a month to come is empty, never nought.
- **A title the app made follows a change of the period, one typed stays (10139)** (`putOpt`).
- **A value as a sum, average, count, different ones, smallest or largest (C3, 10140)**: `ag` beside the real key, `ways(d)` (`widgets/ways.js`), the figures `PORTAL.figures.way` alone, line by line, in a file too; never an average of averages, never stacked or a slice.
- **The order of a chart's members is `PORTAL.order`'s alone (C7, 10141)** (`widgets/order.js`, the app and a file): by another figure (`sb`), by hand (`hand`, by name; a new member last), turned round (`up`) by a second press, the smallest so many (`tl`); `so`: the colours of a split and a funnel's stages too; a chart kept before is `plain`; a funnel's that find room are the largest, or over time and in any other order the first (`which(d, stood)`, 10223).
- **A colour for one part is `PORTAL.partCol`'s alone (C41, 10142)** (`widgets/partcol.js`, the app and a file): `pc` by the member's name, `tones` for a rise, a fall, the whole and below zero, laid on once a chart is drawn, never in a form; a chart split by colour keeps its legend's `colors`. What a tile keeps by a member's name goes into `chartPlain` (`templates/canvas/tabletools.js`), or a slide loses it.

## The two scales of a chart of several figures (step R-Drawn-3; C20; decisions 10254 to 10258)
- **One rule lays them, `PORTAL.axes.lay` (`widgets/axes.js`, the app and a file)**: a typed end is never moved, an empty one is worked out and gives way so that both noughts stand on one line; where typed ends allow none each scale has its own, marked 0 at its side. No end typed: `PORTAL.plot.scales`, to the letter. Combined has one drawing, `PORTAL.mixDraw`; Columns and line is `PORTAL.colDraw`'s.
- **Past an end a figure is cut with a mark, never in silence**: its label and hint say the whole figure; a column that does not start at nought says so where it starts.
- **`ax: { l: { t, lo, hi }, r }`, three rows a side in the card Axis (`axRows`)**: the one form of an axis's title, lowest and highest, for every chart that takes one next (C5); a lowest over the highest is refused in words.
- **A trend stands on one figure (`ta`), on its scale, over the periods that have it** (`PORTAL.axes.trend`, every chart's one line); it moves and goes with its figure (`trended`, `templates/stand.js`).
- **One member of a split as a line, `sln`**: the total over a stack, and "Total of the columns" in the hint, are of the columns alone.
- **A new way a scale can be drawn is a case of `tools/scales-check.js`** (`tests/test_scales.py`), which works the heights out by itself.
