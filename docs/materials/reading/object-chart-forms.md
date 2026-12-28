# Chart: its forms: what the reading found

The part `packages/object-chart-forms`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/views/lib/widgets/forms.js` (668 lines): Draws most forms of chart: a big figure, gauge, bars, pie, tree map, heat map, map, scatter, table, radar, funnel and more.
  - Holds pieces of other parts: Controller: dragging a mark, a chart that steers the others (lines 43-175); Controller: the board to decide at, drawn and kept (lines 176-252).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: A stretch of the one engine. Plans and boards are saved on the device right here (60-62, 192-194). The table form also hands its sheet to the download as it draws: no drawing, no sheet.
- `templates/matter.js` (392 lines): A thing’s height, light and material, and charts drawn as falling pieces, as liquid or as a walk through the months.
  - Holds pieces of other parts: Appearance: light, shadow (lines 51-75); Appearance: dressed, lit (lines 164-243).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: Hides the chart’s own drawing and lays another in its place.
  - Why this place: More than half is ways to draw a chart; height and material are appearance.
- `templates/pivotdraw.js` (286 lines): Draws the pivot table: headings, rows that open and shut, sub-totals, filters on headings, sorting, search, and what a figure is made of. The same drawing serves the app and a downloaded file.
  - Uses of a higher tier: Parts of the screen.
  - Worth knowing: Handed everything it needs, it works nothing out: a good pattern to copy. It opens the app's menu and tick list, which therefore also travel into a file. The file's reader depends on the marks it writes on rows and cells.
- `templates/views/lib/widgets/coldraw.js` (236 lines): Draws columns, a line and an area, split or not, with a second line, a target, a trend and a what-if, for the app and a downloaded page alike.
  - Holds pieces of other parts: Chart: what every chart shares: the smooth curve, a figure's small course, breaks at gaps: pure, used by many drawings (lines 204-235).
  - Written twice: axes.js draws columns with lines a second time for Combined.
  - Worth knowing: One function of about 180 long lines; it is handed all it needs, so it can move as it is.
- `templates/figart.js` (219 lines): Draws a chart's figures as art (rings, ribbons, rays, dots) or as a small living town where each house is a member.
  - Uses of a higher tier: Steps and motion.
  - Worth knowing: Called only through templates/matter.js, whose value it shares: they move together. Its movement leans on the one watcher of endless motion.
  - Why this place: A form of chart. One more way a chart's own figures are drawn, kept on the chart, not a living block.
- `templates/views/lib/widgets/more.js` (195 lines): Four more forms: a row of figures, every line as a table, a list of members with columns, and started and stopped month by month.
  - Holds pieces of other parts: Chart: what every chart shares: small sums shared by these forms, and a table's sheet for a download (lines 20-36) (lines 5-55).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: A stretch of the one engine. The making of a table's sheet (line 24) is used by other tables too. The forms read two compared months that the page holds, so they ask the page, not only their own figures.
- `templates/views/lib/widgets/pivots.js` (192 lines): Hands the pivot table its lines and figures from the page, asks for its drawing, and says what its panel cards need to know of the data.
  - Holds pieces of other parts: Hand on: what a file is told; a pivot fitted for a presentation file (lines 81-113).
  - Uses of a higher tier: Dashboard, The shell.
  - Worth knowing: A stretch of the one engine. It asks where the pivot stands (its dashboard, a slide) to decide how a change is kept. What a line's own figure is (line 22) is used all over the engine.
- `templates/pivotcards.js` (168 lines): The right panel's cards of a pivot table: fields, the four boxes, the part in hand, ready pivots to start from, and the layout.
  - Uses of a higher tier: Right panel, Parts of the screen, The shell.
  - Written twice: The same job as templates/chartcards.js for every other chart: rows, part in hand and sentence are written twice.
  - Worth knowing: It leaves out the older option cards by the names of their keys, so an option renamed elsewhere would come back or vanish.
- `templates/views/lib/widgets/fillmap.js` (151 lines): Finds countries by their names in three languages, fills them by their figure in five steps, and sets down the bubbles of the bubble map so that none covers another.
  - Holds pieces of other parts: Counting and data rules: a name matched to a country, the five steps (lines 18-50).
  - Worth knowing: Holds a list of everyday country names of its own, beside the borders' data.
- `templates/views/lib/widgets/cforms.js` (118 lines): Connects four later forms of chart (stock, pie of pie, filled map, bubble map) to the engine: what each keeps, its options, whether the data fits, and what is handed to its drawing.
  - Worth knowing: Not a script of its own: a stretch out of the middle of the one engine, using many names defined in the files joined before and after it. It cannot be loaded alone.
- `templates/views/lib/widgets/stock.js` (99 lines): The stock chart: finds the highest, lowest, opening and closing columns by their names, works out a mark a day and draws them.
  - Worth knowing: Handed all it needs; moves as it is, and goes into a downloaded file.
- `templates/views/lib/widgets/pie2.js` (86 lines): A pie whose small slices stand in a second pie or a bar beside it: which slices go there, and the drawing.
  - Worth knowing: Handed all it needs; moves as it is.
- `templates/views/lib/widgets/goals.js` (72 lines): Asks the page's lines for a figure's goal and what it is compared with, hands them to the drawing, and makes the five cards of options of a figure.
  - Holds pieces of other parts: Chart: what every chart shares: which months and lines a goal is counted from (lines 1-21).
  - Worth knowing: A stretch of the one engine, not a script of its own. A table's Total row card stands here though it is no figure.
- `templates/editor/figart.js` (38 lines): The panel rows for a chart drawn as art or as a small living town, and the chart laid behind the whole slide.
  - Uses of a higher tier: Right panel.
  - Why this place: These are ways a chart is drawn, not living blocks.

## Its pieces in other files

- Charts drawn: in `templates/viewer.js`, lines 459-1563.
- Forms: in `templates/styles/portal.css`, lines 867-1063.
- Scorecard, forecast: in `templates/views/lib/widgets/kpi.js`, lines 1-140.
- Small drawings: in `templates/views/lib/widgets/options.js`, lines 559-649.
- The Combined chart: in `templates/views/lib/widgets/axes.js`, lines 110-168.
- A part moved between the boxes: in `templates/pivot.js`, lines 563-616.
- The figure with its goal, drawn: in `templates/views/lib/widgets/goal.js`, lines 86-122.
- Chart drawn with matter: in `templates/editor/matter.js`, lines 11-33.
- Bars beside each other: in `templates/views/lib/widgets/beside.js`, lines 28-36.
