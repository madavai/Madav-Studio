# What a user can do today: the checklist

Every capability a user of Madav Studio has today, read from the code (`templates/`), not from the plans. Each row is one thing
a user can do or choose, named as the app shows it, with where it lives in the code and an empty column "Shown in" to be filled
with the dashboard tile or slide of the fictional company that shows it. Rows are numbered so they can be ticked.

A mark in the first column:
- **[built-in]**: a page made from a file cannot use it today; only a built-in page of the portal can (see section 1.9).
- **[small]**: works on a page from a file only when the data set is small (up to 59 rows and 12 columns) or was typed or pasted.
- **[no file]**: not reachable through the app's own controls on a page from a file (it exists, but only the app's automatic
  build or a template sets it).
- **[gone]**: in this list since 13 December 2026, but no longer in the latest app (origin/main from 15 December 2026: the studio, the
  Add a KPI plus, the layout switch in the top bar, Compare and the special My dashboard were deleted); the row says what took its
  place, if anything. A dashboard is now made in the editing screen (rows 280 to 285).

"A page from a file" is a dashboard made with New dashboard / Bring your figures (`templates/views/sheet.js`, read by `anyRead`
in `templates/ingest.js`): its groupings are keyed `d0`, `d1`..., its figures `m0`, `m1`..., the count of rows `rows`.

---

## 1. Dashboards from a file

### 1.1 Making the dashboard

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 1 | New dashboard (home, New) | Opens the Templates screen on dashboards: Blank, or one of the built-in dashboard templates | `templates/views/home.js` `docs-new-dash`; `templates/shell.js` `tpOpen` | Executive overview: Home > New > Dashboard, the Templates screen, Blank dashboard (executive/new-dashboard-templates.png, new-dashboard-blank.png) |
| 2 | Bring your figures: a file | Reads a spreadsheet workbook (.xlsx), CSV, HTML table or JSON, untidy or not, on this device; one line per column with its kind; a map of the dashboard that will be built | `shell.js` `brOpen` (how "file"); `ingest.js` `anyRead` | Sales: sales-orders.xlsx brought in, named Sales |
| 3 | Bring your figures: paste cells | The same window from pasted cells | `shell.js` `brOpen` (how "paste") | Executive overview: the year quarter by quarter, cells pasted (executive/pasted-cells.png) |
| 4 | Bring your figures: type figures | A grid to type a small data set | `shell.js` `brOpen` (how "type") | Targets for 2027: three columns typed in the grid, a row added (executive/typed-figures.png) |
| 5 | A workbook with several sheets | Each sheet ticked becomes a dashboard of its own | `shell.js` `brOpen` (the sheets' ticks) | People: people-2026.xlsx, sheets "People by month" and "People" ticked, two dashboards (People, People roster) |
| 6 | Column kinds in the window | Each column as Month, Grouping, Figure added up, Figure averaged, Left out; the file is read again at once | `shell.js` `BR_KINDS`; `ingest.js` `anyRead` (`map.kinds`) | Executive overview: rating and headcount averaged in the window; Finance by department: Forecast (EUR) left out |
| 7 | The reader's fixed rules | Totals and sub-totals left out; the first date column is the month, a second one left out; months written across columns made one month column; a share, rate, score, price or time per row averaged; a code is no figure | `ingest.js` `anyRead`, `across` | Sales: List price and Days to deliver averaged, no total row |
| 8 | Built at once | The dashboard opens complete: lead figures with the change on the month before, by month, by each grouping, a table; "Built at once from your figures" says why, "Got it" puts it away | `views/lib/kpihost.js` `auto`, `why`; `views/sheet.js` `#sheet-built` | Sales: built at once, "Got it", then reshaped by hand |
| 9 | A row counted as a thing | A column named "... ID" with a value of its own on nine rows in ten names the count ("Tickets", "Orders") | `kpihost.js` `PORTAL.kpiHost.things` | People roster: a row counted as "Persons" ("Persons on the roster: still with us, or left") |
| 10 | A dashboard from a template | A template's tiles filled with the file's figures by fixed rules | `shell.js` `tpUseDash`; `templates/gallery.js` `clean`; `kpihost.js` `fill` | Finance by department: made from the template "Budget review" with finance.xlsx (finance/from-the-template) |
| 11 | A file dropped on the home | Starts Bring your figures with that file | `views/home.js` (drop zone "Drop the file here") | Executive overview: the quarters as a CSV file dropped on the home (executive/home-file-over.png, home-file-dropped.png) |
| 12 | Up to 50 data sets and pages | The window says which of the fifty it is and how much storage is used | `shell.js` `PG_MAX`, `#page-room` | Brenvo: eleven dashboards kept in one browser (workspace-backup.json) |
| 13 | Large files read in parts | A file read in the background, a window shows the progress, Cancel stops it; up to 200,000 rows a page | `ingest.js` `inParts`, `worker`, `stop` | Sales: an 11 MB workbook of 93,781 rows |
| 280 | Bring your figures in two steps | 1 · Columns (what each column is, which are filters), then 2 · Charts: the charts it will make, ticked or not (Tick all, Untick all) | `templates/shell/` (Bring window, `#br-next`, `#br-picks`) | Every Brenvo dashboard (executive/pasted-cells.png, executive/typed-figures.png: Columns, then Charts) |

### 1.2 Tile forms (the Add a KPI window's gallery and the chart icon on a tile)

What each form needs is the engine's rule `fits` in `templates/views/lib/widgets.js` (`FORMS`, `ONE`, `NODIM`, `TWO`).
"Groupings" counts the dimensions (By, Then by); "split" is "Split into colours by" (or columns, for a table, heat map, pivot).

| # | Form (as the app shows it) | What it needs | Where in the code | Shown in |
|---|---|---|---|---|
| 14 | Big figure | One measure, no grouping | `widgets.js` `figure` | Finance, tab 1: Against the budget, "Revenue 2026" (151.1 m); Executive overview, tab 2: The year at a glance, "Revenue 2026, million euros" |
| 15 | Columns | A measure, 1 to 5 groupings (a split counts); may be split | `widgets.js` `columns` | Sales, tab 1: The year, "Revenue against the same month a year before"; Sales, tab 3: Countries and channels, "Revenue by channel, month by month" |
| 16 | Bars | A measure, 1 or more groupings; may be split | `widgets.js` `bars` | Sales, tab 3: Countries and channels, "The ten largest countries, as a share of revenue" |
| 17 | Line | A measure, groupings (usually the month); may be split | `widgets.js` `columns` (line) | Sales, tab 1: The year, "Revenue year to date, against the year before" |
| 18 | Area | As a line | `widgets.js` `columns` (area) | Sales, tab 2: Products, "Bicycles sold each month: the flagship from March 2026" |
| 19 | Pie | One grouping, no split; a measure that adds up (not an averaged figure) | `widgets.js` `pie`, `formWhy` | Sales, tab 4: Dealers and customers, "How customers pay" |
| 20 | Ring | As a pie | `widgets.js` `pie` | Sales, tab 3: Countries and channels, "Channels in the fourth quarter of 2026" |
| 21 | Tree map | One grouping or more, no split; a measure that adds up | `widgets.js` `treemap` | Sales, tab 2: Products, "Revenue by product line and product" |
| 22 | Table | A measure, groupings; a split makes columns | `widgets.js` `table` | Sales, tab 4: Dealers and customers, "The twenty largest dealers in 2026" |
| 23 | Map | One grouping keyed `country` (a page from a file never has it: its groupings are `d0`, `d1`...) | `widgets.js` `world`, `land`, `fits` ("A map shows one dimension: country") | Sales, tab 3: Countries and channels, "Revenue 2026 by country, on the map" |
| 24 | Heat map | A grouping and a split (its columns) | `widgets.js` `heat` | Sales, tab 3: Countries and channels, "Revenue by country, month by month in 2026" |
| 25 | Scatter | A grouping and a second measure ("Across the chart") | `widgets.js` `scatter`; `TWO` | Production, tab 3: Plants and lines, "Each line in 2026: hours stood still against bicycles short of plan" |
| 26 | Columns and line | A grouping and a second measure ("The line shows") | `widgets.js` `combo`; `TWO` | Marketing, tab 1: What a euro brings, "Spend and orders, month by month" |
| 27 | Waterfall | By month, or a grouping with a measure that adds up | `widgets.js` `waterfall`, `falls` | Sales, tab 3: Countries and channels, "Revenue in 2026, region by region" |
| 28 | Gauge | A target above zero (or the budget, built-in) | `widgets.js` `gauge` | Sales, tab 1: The year, "Revenue 2026 against the plan" |
| 29 | Figure and trend | Months in the data; no grouping | `widgets.js` `spark` | Sales, tab 1: The year, "Bicycles sold in 2026", "Gross profit in 2026" |
| 30 | Combined | Two to four measures, each columns, a line or an area, on the left or right scale ("The first is drawn as", "Measure 2", "Drawn as", "Scale") | `widgets.js` `mix`; `more` | Sales, tab 1: The year, "Revenue and days to deliver, month by month" |
| 31 | Pivot table | Groupings and a split for its columns; several values ("One more"); "Show figures as" (share of row, column, whole, running along the row); "Highlight" (data bars, colour scale, marks) | `widgets.js` `pivot`; rows `pas`, `cf` | Sales, tab 3: Countries and channels, "Region by channel, as a share of each region" |
| 32 | Funnel | Exactly one grouping; a measure that adds up; largest first | `widgets.js` `funnel` | Marketing, tab 1: What a euro brings, "Orders by channel, 2026, largest first" |
| 33 | Pareto | A grouping other than the month; a measure that adds up | `widgets.js` `pareto` | Sales, tab 2: Products, "Accessories: the few that make most of the revenue"; Sales, tab 4: Dealers and customers, "Dealers: a fifth of them make most of the revenue" |
| 34 | Bullet | A target above zero (or the budget, built-in) | `widgets.js` `bullet` | Sales, tab 1: The year, "Days to deliver in 2026" |
| 35 | Radar | A grouping | `widgets.js` `radar` | How to, part 2 (Maps and points): Radar: the four bicycles in the four regions, In words |
| 36 | Histogram | A grouping (the spread of its members' figures) | `widgets.js` `hist` | Sales, tab 4: Dealers and customers, "How dealers' revenue is spread" |
| 37 | Box and whisker | Exactly two groupings: the groups, then what is spread inside each | `widgets.js` `boxes`, `whisker` | Sales, tab 4: Dealers and customers, "Days to deliver: the spread in each channel" |
| 38 | Sunburst | Two groupings or more; a measure that adds up | `widgets.js` `sun` | Sales, tab 2: Products, "Bicycles by model and frame size" |
| 39 | Bubble | Three measures: up, across ("Across the chart") and the size ("The size of a bubble") | `widgets.js` `scatter` (bubble); `mz` | Marketing, tab 2: Channels and campaigns, "Each campaign of 2026: what it cost, the orders it brought, its revenue (the size)" |
| 40 | Slicer | A grouping; a list of its members that filters the page (a filter, not offered on a slide) | `widgets.js` `slicer` | Sales, tab 4: Dealers and customers, "Dealer tier" |
| 41 | Timeline | Months; a strip of months that filters the page | `widgets.js` `slicer` (timeline) | Marketing, tab 1: What a euro brings, "The months: a click shows one" |
| 42 | Scorecard | One measure and up to three more, each with "Its goal" and "It is" (goal or limit) | `widgets.js` `score` | Sales, tab 4: Dealers and customers, "The year on one card" |
| 43 | Forecast to year end | Months and a measure that adds up | `widgets.js` `fcast` | Sales, tab 4: Dealers and customers, "Revenue forecast to the end of the year" |
| 44 | What changed | Months, one grouping other than the month, a measure that adds up; "Compare" on the month before, a year before, or year to date | `widgets.js` `bridge`; `CMPS` | Sales, tab 1: The year, "What changed from 2025 to 2026, product by product" |
| 45 | Text (a text tile) | Words of the user's own: see 1.5 | `widgets.js` `KINDS`, `part` | Sales, tab 1: the statement under the hero; Marketing, tab 1 and Executive overview, tab 2: texts typed with the insert bar's Text |

### 1.3 Tile options (the pane of a tile: "What it counts", "Grouped by", "Filters of its own", "Numbers and dates", "Targets and colours", "Labels, legend and scale", "Look")

All rows are `optsOf` and `setKey` in `widgets.js`; a row that does not apply says why on hover.

| # | Option (as the app shows it) | What it does, and which forms take it | Where in the code | Shown in |
|---|---|---|---|---|
| 46 | Measure | The figure counted; chosen by its icon; also "My measure: <name>" | `optsOf` row `m` | Sales, every tile |
| 47 | Divided by | One measure divided by another, worked out from each group's totals (not an averaged figure, not with a formula) | row `per` | Sales, tab 2: Products, "Revenue per bicycle sold, by model" |
| 48 | Formula | Minus, Times, or As a percent of another measure ("The other measure") | rows `op`, `mb`; `OPS` | Sales, tab 1: The year, "Discount as a share of revenue, month by month in 2026"; Sales, tab 4: Dealers and customers, "Discount as a share of revenue, by dealer tier"; Production, tab 2: Quality, the named measure "Defect rate" |
| 49 | Its own name / Its own unit | A name of its own for the measure; a unit for a formula or a division | rows `uname`, `unit` | Sales, tab 1: The year, "Discount as a share of revenue, month by month in 2026" (Discount on revenue, %) |
| 50 | Named measure: Keep it | A formula or division kept under its name and offered for every KPI of the page ("Forget it" takes it back) | row `name`; `nameIt`, `unname` | Production, tab 2: Quality, "Defect rate" kept and used by "Defect rate by line, 2026" |
| 51 | Calculation | Running total, Share of the total, Change on the previous month (and in percent), Change on the same month last year (and in percent), Average per month, Moving average of 3 or 6 months, Year to date, Year to date on the year before; on a big figure: Average per month, latest month on the one before, year to date on last year (columns, bars, line, area, table without a split; figure, gauge) | row `calc`; `CALC`, `CALC1`, `calcsFor` | Sales, tab 1: The year, "Revenue against the same month a year before" (in percent), "Revenue year to date, against the year before", "Revenue, three-month moving average and its trend"; Sales, tab 3: Countries and channels, share of the total |
| 52 | By / Then by / One more | Up to five groupings in all, highest level first | rows `dim.N`, `dim.add`; `NDIM` | Sales, tab 3: Countries and channels, "Revenue by region: click to go to countries, then cities" |
| 53 | Split into colours by (columns by) | A second grouping as colours (or a table's, heat map's, pivot's columns) | row `split` | Sales, tab 3: Countries and channels, "Revenue by channel, month by month" |
| 54 | The parts stand: Stacked, Stacked to 100%, Side by side | Columns, bars, area that are split (side by side: columns) | row `mode`; `MODES`, `MODEF` | Sales, tab 2: Products, "Each bicycle's share of revenue, by region" (to 100%) |
| 55 | Largest only | The 3, 5, 10 or 20 largest, the rest together (columns, bars, line, area, table, pivot, funnel, Pareto, heat map; not by month) | row `top`; `TOPS`, `TOPF` | Sales, tab 3: Countries and channels, "The ten largest countries"; Sales, tab 4: Dealers and customers, "The twenty largest dealers in 2026" |
| 56 | Rank | Number each by its rank (bars, table) | row `rank` | Sales, tab 3: Countries and channels, "The ten largest countries"; Sales, tab 4: Dealers and customers, "The twenty largest dealers in 2026" |
| 57 | Show | How many at a time: 5, 8, 10, 12, 15, 20, with arrows to the next part | row `n`; `ROWS` | Production, tab 2: Quality, "The main defects, largest first" (five shown) |
| 58 | Order | Largest first, or by name | row `sort` | Production, tab 2: Quality, "The main defects, largest first"; Executive overview, tab 2: the quarters in order of name |
| 59 | Deeper (drill-down) | Go deeper by a click, one grouping at a time inside the tile (columns, bars, pie, ring, tree map, line, area, funnel, Pareto; two groupings or more) | row `drill`; `DRILLF` | Sales, tab 3: Countries and channels, "Revenue by region: click to go to countries, then cities" |
| 60 | Small charts | The same chart once per member of a grouping, on one scale (columns, line, area; no split) | row `multi`; `MULTIF`, `NMULTI` | Production, tab 1: Output against plan, "Bicycles short of plan, each plant on its own" |
| 61 | A filter on the tile | A list inside the tile, for this KPI only | row `slice` | Sales, tab 3: Countries and channels, "The two new countries, Poland and Portugal" (a channel list on the tile) |
| 62 | Filters of its own | Several filters on the tile itself, months included; the KPI counts under those alone | rows `f.<key>` | Sales, tab 1: The year, "Revenue 2026 against the plan" (months of 2026); Sales, tab 3: Countries and channels, "The two new countries" (Poland, Portugal) |
| 63 | Figures as | As the measure is, Number, Thousands, Millions, Currency, Accounting (below zero in brackets) | row `nf` | Sales, tab 1: The year, millions everywhere; Sales, tab 3: Countries and channels, the heat map in thousands |
| 64 | Decimals | As fits, none, one, two | row `dec` | Sales, tab 1: The year, "Days to deliver in 2026" (one decimal) |
| 65 | Months as | Jan, Jan 26, January 2026, 01/2026, 2026-01 | row `df`; `DFS` | Sales, tab 2: Products, "Bicycles sold each month" (Jan 26) |
| 66 | Text stands / Figures stand | Left, centre, right (figure, bars, table, pivot, text) | rows `align`, `nalign` | People, tab 1: Who we are, "Functions at the end of 2026" (text left, figures centred) |
| 67 | Show figures as | Share of the row, of the column, of the whole, running along the row (pivot) | row `pas` | Sales, tab 3: Countries and channels, "Region by channel, as a share of each region" |
| 68 | Highlight | Data bars, colour scale, marks high/middle/low (pivot) | row `cf` | Sales, tab 3: Countries and channels, "Region by channel" (colour scale) |
| 69 | Set against: The budget | A mark at each member's budget and the gap; needs the budget file and the measures Amount or Hours; a page from a file is never given the budget | row `vs`; `vsWhy`, `budget`, `VSF` (`env.budget`, set by `lib/explore.js` only) | Finance, tab 1: "Revenue 2026 month by month, set against the plan of 150 million" (the plan uploaded as the budget, Upload data) |
| 70 | Target or limit / It is | A target (more is better) or a limit (less is better): figure, gauge, columns, line, area, combo, bullet, scorecard, forecast; no split | rows `target`, `limit`; `AIM` | Sales, tab 1: The year, "Revenue 2026 against the plan" (target), "Days to deliver in 2026" (limit) |
| 71 | Amber from / Green from (colour rules) | Red, amber, green by value (figure, bullet, figure and trend, columns, bars, table, funnel; no split); green below amber means less is better | rows `amber`, `green`; `RAGF`, `rag` | Sales, tab 1: The year, "Bicycles sold in 2026" (amber); Sales, tab 4: Dealers and customers, "The twenty largest dealers in 2026" |
| 72 | Alerts | A KPI out of range says so: the bell on the tile, "N KPIs out of range" over the page, the count in the bar, on the Executive summary | `widgets.js` `alerts`, `alertOne`; `shell.js` `PORTAL.shell.alerts` | Sales, every tab: "3 KPIs out of range" |
| 73 | Trend | A trend line, or the trend and 3 or 6 months ahead (columns, line, area by month; no split, no small charts) | row `trend`; `TRENDS`, `TRENDF` | Sales, tab 1: The year, "Revenue, three-month moving average and its trend" (3 months ahead) |
| 74 | What if | Sliders on the tile, from -50% to +50%, the scenario beside the real figures, Reset (figure, figure and trend, columns, line, area, bars, table; no calculation, split or small charts). Two sliders (cost per hour and hours) only where the page has Amount and Hours **[built-in]**; one slider on a page from a file | row `what`; `whatBar`, `leversOf`, `WIF` | Sales, tab 1: The year, "Gross profit in 2026" (one slider) |
| 75 | In words | The figures said in sentences of fixed patterns (figure, figure and trend, gauge, bullet, columns, bars, line, area, pie, ring, tree map, table, funnel, Pareto, waterfall, combo, combined, radar, heat map) | row `say`; `insights`, `SAYF` | Sales, tab 1: The year, "Discount as a share of revenue, month by month in 2026", "What changed from 2025 to 2026" |
| 76 | Figures | Figures on the chart, on or off | row `lab` | Production, tab 3: Plants and lines, "Passed first time, by plant" (figures off); Executive overview, tab 2, every chart split by year |
| 77 | Legend | Below (default), above, or none | row `leg` | Production, tab 3: Plants and lines, "Passed first time, by plant" (legend above) |
| 78 | Gridlines | Across a chart with columns or a line | row `grid` | Sales, tab 1: The year, "Revenue and days to deliver, month by month" |
| 79 | Scale | From zero, fitted to the figures, logarithmic (columns, line, area) | row `sc` | Production, tab 3: Plants and lines, "Passed first time, by plant" (scale fitted) |
| 80 | Width on the page | A quarter, a third, half, two thirds, full width | row `size`; `SIZES` | Sales, every tab (a quarter, a third, half, full width) |
| 81 | Height | Low, standard, tall | row `tall`; `TALL` | Sales, tab 1: The year, the hero (tall); Sales, tab 1: The year, the moving average (low) |
| 82 | Look: Flat or 3D | Smooth round solids, for every form that is a drawing | row `look`; `SOLID` | Sales, tab 4: Dealers and customers, "How customers pay" (3D) |
| 83 | A member's own colour | A click on a legend's swatch: the app colour or Pick a colour; "Standard colour" gives the chart's own back | `widgets.js` `swatch`, `colours` (`colors`) | Production, tab 3: Plants and lines, "Passed first time, by plant" (Plant 2 in its own colour, from the legend) |
| 84 | Figure and trend with the change on the month before **[no file]** | Made by the automatic build and templates (`chg`); no row of the pane sets it | `widgets.js` `clean` (`chg`); `kpihost.js` `auto` | |
| 85 | Title | Typed first, required | `widgets.js` `openWin` `#wg-f-title` | Sales, every tile |
| 86 | Figures from | Switch the KPI to another source: its title, form and look kept; what the new source lacks is dropped and named | `widgets.js` `fromRow`, `saidRow`, `carryDef` | Service, tab 1: "Tickets by priority, as a share of each month", Figures from… in its menu (service/figures-from.png) |

### 1.4 A tile's own head and its "more" menu

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 87 | The chart icon | Change the chart: the forms that fit this KPI as tiles to pick | `widgets.js` `chartPick` | Service, tab 2: Warranty and workshops, "Warranty cost, month by month" (made columns from the chart icon) |
| 88 | Change this KPI **[gone]** | Opens its pane (docked in the studio, or the window) — In the latest app: “Change this chart” in the tile's menu opens its options in the editing screen's panel. | `quickTools` `mi("change")` | |
| 89 | Move to a tab / A new tab… | Put the tile in a tab of the page | `quickTools` `fold("tab")` | Sales, tab 1: The year, the hero moved to the new tab "The year" |
| 90 | Send to another page: Copy to | Copies the KPI to another page of the engine | `sendTo` | How to: the tiles of How to, part 2, sent whole with Send to > Copy to (notes and sizes kept), then moved to their tabs |
| 91 | Send to another page: Show on | Shows it, live, on another page (My dashboard among them) — In the latest app: My dashboard is no longer special: Show on and Copy to reach every dashboard of the home (U18). | `showOn` | Executive overview, tab 1: From the six dashboards, live from Finance, Suppliers, Service, Production (defects per bicycle built), People (headcount), Marketing (orders for each euro) and Targets for 2027 |
| 92 | Put on a slide | On one of the user's slides or a new slide made for it; it stays live; "Open the slide" | `slideRows`, `onSlide`; `shell.js` `slPut` | Annual review, appendix: the Sales tile "What changed from 2025 to 2026, product by product" put on its appendix slide |
| 93 | Add a note / Change the note | A note under the KPI, on the page, its slide and in a downloaded file | `memoPick` (`memo`) | Sales, tab 1: The year, "Revenue and days to deliver, month by month" (the note on April to July) |
| 94 | Width (in rows layout) | A quarter to full width; Move earlier, Move later | `quickTools` (`wg-mw`, `nudge`) | Production, tab 1: Output against plan, the small charts widened to two thirds from the menu |
| 95 | Download: Its figures as a spreadsheet, with a chart | A workbook with its figures and a chart of its own | `downloads` (`xls`); `PORTAL.sheet` | Finance, tab 1: "Actual by account group and quarter, 2026" (finance/tile-actual-by-account-group.xlsx) |
| 96 | Download: The records behind it | The lines behind the tile, searchable, sortable, with a spreadsheet download | `downloads` (`lines`); `openLines` | Finance, tab 1: the records behind "Actual by account group and quarter, 2026" (finance/tile-records-behind-it.xlsx) |
| 97 | Download: The tile as a picture | A PNG of the tile | `downloads` (`png`); `picture` | Finance, tab 1: "Actual by account group and quarter, 2026" as a picture (finance/tile-actual-by-account-group.png) |
| 98 | Remove from this page | With Undo | `quickTools` `mi("remove")` | Sales: the eleven tiles of the automatic build removed |
| 99 | Drag by its title | Moves the tile; the others move aside | `quickTools` (grip) | |
| 100 | Edit the figures **[small]** | Change the figures in a grid where the chart stands; every chart keeps its form and place | `quickTools` `mi("figures")`; `openFigures`; `shell.js` `pgCells` (59 rows, 12 columns), `pgRetype` | Executive overview, tab 1: "Targets for 2027", its figures edited where the table stands (executive/edit-the-figures.png) |

### 1.5 Text tiles, pictures and links on a dashboard (the studio's Add row and its More)

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 101 | Add: Figure, Chart, Table **[gone]** | A big figure, a chart or a table of the page's figures, placed at once and chosen — In the latest app: the insert bar's Chart (Add a chart, then A new chart) and Table (rows 283, 284). | `shell.js` `ST_ADD`; `widgets.js` `studioAdd` | |
| 102 | Add: Text | A text of the user's own, typed on the tile itself — In the latest app: the insert bar's Text, then Text (row 283). | `ST_ADD` (text); `typeIn`, `newText` | Marketing, tab 1 and Executive overview, tab 2: the insert bar's Text |
| 103 | Add: Picture **[gone]** | A picture of the user's own — In the latest app: no picture tile on a dashboard: the insert bar offers Text, Table, Chart, Steps. | `ST_ADD` (pic) | |
| 104 | Add: Link | A link to any page of the portal (or a saved view) — In the latest app: the insert bar's Text, then Link (row 283). | `ST_ADD` (link); `KINDS.link` | |
| 105 | More: Heading, List, Steps, Statement | Words of those kinds — In the latest app: the insert bar's Text, then Heading, List or Statement; Steps is the insert bar's own Steps (row 283). | `shell.js` `ST_MORE` | Marketing, tab 1: a Statement; Executive overview, tab 2: a Heading (the insert bar's Text) |
| 106 | More: A figure you type, A table you type **[gone]** | A figure or a table with no data behind it; the table is the slide's table with the same panel — In the latest app: a table: the insert bar's Table; a figure you type: gone. | `ST_MORE` (`figown`, `tableown`); `widgets.js` `tileTableOpen`; `editor.js` `open({ mode: "tile" })` | Executive overview, tab 2: the four priorities of 2027 typed in the insert bar's Table |
| 107 | The format ribbon on a tile **[gone]** | Font, size, bold, italic, underline, colour, alignment, the box's fill, border, corner and shadow, as values on the tile — In the latest app: the editing screen's panel, one formatting model for dashboards and slides (U3). | `templates/ribbon.js`; `widgets.js` `fxSet`, `fxChange` | |
| 108 | Copy the look (the brush) | The look of one tile given to another — In the latest app: the editing screen's format painter in its top bar. | `widgets.js` `brushOn` | |

### 1.6 The page and its layout

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 109 | Filters as pills | A filter is one pill with its name; a cross removes it; a plus adds one; the page asks which groupings are filters | `kpihost.js` `page`; `views/sheet.js` (`shown`); `widgets.js` `shown` | Sales: Month, Country, Region, Channel, Product line, Product |
| 110 | Click to filter | A click on a mark filters the whole page; filters narrow each other | `widgets.js` `press`, `click1` | Marketing: a click on "Social" in the funnel filters the page (view "Social only") |
| 111 | Tabs | Tabs beside the title; add, rename, remove, move tiles between them | `widgets.js` `tabStrip`, `tabTools` | Sales: four tabs |
| 112 | Saved views | A view keeps the tiles, filters, tab and comparison under a name; a star marks the one the page opens with; Standard brings the build back; up to 12 | `widgets.js` `viewsPop`, `saveView`, `starView`; `shell.js` `#portal-views` | Sales: "2026 only", "Flagship", "Both years" (starred) |
| 113 | Compare **[gone]** | With a year before, the months before, or two values of a grouping — In the latest app: deleted (U18); nothing in its place. | `widgets.js` `cmpPop`, `CMPK`; `shell.js` `#portal-cmp` | |
| 114 | Needs attention | One icon with one count: KPIs out of range, what moved, what is off in the data | `widgets.js` `attnPop`, `attention`; `shell.js` `#portal-attn` | Sales: the count in the bar |
| 115 | About this data | Quality by fixed rules (groupings not given, figures below zero or zero, months with nothing, a thin latest month, lines twice) with "Show them"; and a dictionary of every measure and grouping | `widgets.js` `openAbout`, `quality`, `dictOf`; `shell.js` `#portal-data` | Service: Needs attention > About this data (service/about-this-data.png, about-this-data-dictionary.png) |
| 116 | The records of the page | "N rows" on the page's line: the lines behind what shows, with a spreadsheet download | `widgets.js` `lineRow` (`#wg-lines`), `openLines` | Sales: "93,781 records" |
| 117 | Add a KPI (the plus) **[gone]** | The window: title, a gallery of real charts, the pane; Add — In the latest app: the insert bar's Chart: Add a chart, then A new chart and Place the chart (row 284). | `shell.js` `#portal-add`; `widgets.js` `openWin` | |
| 118 | Layout: in rows or a free canvas | Tiles in rows, or placed and sized freely (they never lie on each other unless Lay over) — In the latest app: Layout is a row of the dashboard's panel in the editing screen. | `shell.js` `#portal-lay`; `widgets.js` `toFree`, `toRows`, `freeArrange` | Marketing, tab 1: What a euro brings, a free canvas (the panel's Layout) |
| 119 | The studio frame **[gone]** | Left: documents and sources; top: Add row and format ribbon; right: the pane of the tile chosen; folded by its icon — In the latest app: deleted (D5): the editing screen (row 280). | `shell.js` `studioPane`, `stPaint*`; `widgets.js` `STUDIO` | |
| 120 | Making by hand: the tool strip **[gone]** | Select, Text, Table, Chart, Picture drag out a place; Undo, Redo; Lay over — In the latest app: deleted with the studio: the insert bar (row 283). | `shell.js` `ST_TOOLS`, `#st-over`; `widgets.js` `setTool`, `landNew` | |
| 121 | Eight handles | A chosen tile is sized by its handles; what it lands on moves aside (Alt: lies over) | `widgets.js` `handles`, `grab` | |
| 122 | A column dragged onto the page **[gone]** | A column of a source dragged from the studio's sources is a chart; dropped on a chart it joins it — In the latest app: Add a chart, One of its columns (row 284). | `widgets.js` `dropCol`, `addCol`, `byCol` | Executive overview, tab 2: "Headcount at quarter end", from Add a chart, One of its columns |
| 123 | Undo and Redo | Fifty steps; the line's Undo, the strip's and Ctrl+Z — In the latest app: Undo and Redo in the editing screen's top bar. | `widgets.js` `pushUndo`, `undoLast`, `redoLast` | |
| 124 | Full screen | The whole page on one screen | `shell.js` `#portal-full` | Executive overview, tab 2 full screen (executive/full-screen.png) |
| 281 | A dashboard in the editing screen | Edit (the pencil) opens the dashboard in the slide's editing screen; Done leaves it | `templates/editor/dash.js`, `editor/screen.js`; `#portal-edit`, `#ed-done` | Every Brenvo dashboard, made in the editing screen (executive/editing-screen.png) |
| 282 | Tabs as the strip | The editing screen's strip: + Tab, a name typed, Rename, Move up and down, Remove the tab | `templates/editor/dash.js` (`#ed-dt-add`, `dashName`, `dashMenu`) | Every Brenvo dashboard's tabs, made with + Tab in the strip |
| 283 | The insert bar on a dashboard | Text (Text, Heading, List, Statement, Link), Table, Chart, Steps | `templates/editor/screen.js` (`PORTAL.inserts.bar`) | Marketing, tab 1 (Text, Statement); Executive overview, tab 2 (Heading, Text, Table) |
| 284 | Add a chart | A chart from any source: one of its columns, a new chart (its window: gallery and rows), or a chart as it stands on its page; Place the chart | `templates/editor/` (`#ed-chart-win`, `#ed-ch-col`, `#ed-ch-what`, `#ed-chart-make`) | Every chart of the eight dashboards: Add a chart, A new chart; Executive overview: One of its columns |
| 285 | A dashboard wears a design theme | The dashboard's panel: Theme | `templates/editor/dashpanel.js` (`#ed-dt-wear`) | |

### 1.7 The page's own columns, links and data

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 125 | Add a column: values grouped | A grouping of the user's own, values put together under one name | `shell.js` `pgColumn`; `views/sheet.js` `derive` (group) | Suppliers: "Sourcing region" (Europe, Asia) grouped from Supplier country |
| 126 | Add a column: a figure in bands | A figure cut into bands ("Below 100", "100 to 500"...) | `pgColumn`; `derive` (band) | Production: "Downtime band" (0.5, 2, 4 hours), used in "Shifts by downtime, 2026" |
| 127 | Add a column: a formula | Two figures (or a figure and a number) added, less, times, divided, row by row | `pgColumn`; `derive` (calc) | Production: "Units short" (planned minus built), used in "Bicycles short of plan" |
| 128 | Your columns (chips) | The user's columns listed; a cross removes one | `views/sheet.js` `.sh-own`; `shell.js` `pgDrop` | Suppliers: the chips of its own columns ("Sourcing region") in the page's tools |
| 129 | Link with another file | Another source linked on a column both have: its figures become measures here ("Rows (other)", each figure) | `shell.js` `pgLink`; `views/sheet.js` `linked` | Suppliers, tab 2: linked with Production by plant and month: "Parts bought for each bicycle built, by plant" |
| 130 | Make a new dashboard of the two | A dashboard drawn from two linked sources | `shell.js` `pgLink` ("a new dashboard of the two"), `pgOwn` | Suppliers: a dashboard of the two made (suppliers/dashboard-of-the-two-made.png), then removed |
| 131 | Newer file | A newer version of the file: every KPI, tab and layout stays; what is gone or new is named | `shell.js` `pgRefresh`; `ingest.js` `pgAlign`, `pgAdd` (Replace or Add) | Suppliers: the November copy replaced by the full year (18,153 records) |
| 132 | Column kinds (after the page is made) | Change a column's kind; a KPI that used it says so | `shell.js` `pgKinds`; `ingest.js` `pgRekind` | Suppliers: "Average days late" and "Lead time in days" set to averaged (Column kinds; in the full run the window found them averaged already) |
| 133 | Sources | Every source of figures, the user's and the portal's; rename, remove, open | `shell.js` `srcOpen` | Suppliers: Sources (suppliers/sources.png) |
| 134 | Save as a template | The tiles, their order and widths kept as a template of the user's own (never a figure) | `views/sheet.js` `#sheet-tpl`; `shell.js` `tpSaveDash`; `kpihost.js` `abstract` | Finance: saved as the template "Budget review" |
| 135 | Remove this page | Click twice | `views/sheet.js` `#sheet-remove` | Suppliers: the dashboard of the two removed (click twice) |
| 286 | Watch a folder | A source that follows a folder: its newest file taken as the newer file | `templates/watch.js`; `#sheet-watch` | |

### 1.8 Downloads of a page

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 136 | This page as HTML | Its figures with their filters and a small viewer of its own (not the portal's program); the viewer draws every form, keeps saved views, filters by click | `shell.js` `viewHtml`; `templates/viewer.js` | Finance: finance/finance-page.html.zip |
| 137 | This page as PDF | A report: open it and print it, or save it as PDF | `shell.js` `PORTAL.shell.savePdf` | Finance by department: finance/finance-by-department-page.pdf |
| 138 | This page as a presentation file | One slide in the default design theme, with cover and closing; editable shapes and text | `present.js` `exportPage`; `templates/deckfile.js` | Finance: finance/finance-page.pptx |
| 139 | This page as a presentation file, a slide per step | Where the page has steps | `present.js` `exportPage(h, { steps: "each" })` | |

### 1.9 Only on the built-in pages (a page from a file cannot use these)

| # | Capability | Why a page from a file cannot | Where in the code | Shown in |
|---|---|---|---|---|
| 140 | Map | Needs a grouping keyed `country` | `widgets.js` `fits`, `asForm` | Sales, tab 3: Countries and channels, "Revenue 2026 by country, on the map" |
| 141 | Set against the budget | Only boards built by `lib/explore.js` are given the budget (`budget: true`), with an uploaded budget file and the measures Amount or Hours | `widgets.js` `vsWhy`; `explore.js` | Finance, tab 1: "Revenue 2026 month by month, set against the plan of 150 million", with Against the budget: More is better (the months under the plan in the alert band) |
| 142 | What if with two sliders (cost per hour and hours) | Needs the measures Amount and Hours | `widgets.js` `leversOf` | Sales, tab 4: Dealers and customers, "Revenue 2026: what if more bicycles sold at a higher price" (Units and List price) |
| 143 | Resources counted once, cost per hour, projects and cost centres counted **[built-in]** | Measures of the built-in data (`people`, `rate`, `projects`, `ccs`); a file has sums, averages and the count of rows | `widgets.js` `MEAS` (default) | |
| 144 | Upload data (Replace or Add, match columns by hand) **[built-in]** | A built-in page's upload icon; a page from a file uses Newer file | `shell.js` `#portal-upload` | |
| 145 | The lines as a spreadsheet (Download menu) **[built-in]** | Chargeback, Projects, People only; a page from a file has "N rows" (row 116) | `shell.js` `dl-xlsx`, `exploreReg` | |
| 146 | Saved filters followed by the front page's figures **[built-in]** | The front page's tiles of built-in pages | `shell.js` `PORTAL.saved` | |

---

## 2. Slides and presentations

### 2.1 Making a presentation and its slides

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 147 | New presentation | The Templates screen on presentations: Blank, or a template, in the theme chosen | `views/home.js` `docs-new-deck`; `shell.js` `tpOpen` | Annual review: made with New presentation, Blank |
| 148 | Add a slide (in a presentation) | The Templates screen: "Add this slide" or "Add all N slides"; one step of Undo | `shell.js` `tpOpen` (`#tp-add1`, `#tp-addall`) | Annual review, slides 3 to 14 and the appendix (New slide in the strip) |
| 149 | Your layouts: Save as a layout | A slide kept as a layout; a new slide can start from it | `shell.js` `slAsLayout`; `tpOpen` ("Your layouts") | |
| 150 | Lay out (a slide's panel) | One column, two columns, three columns, a large one and the rest beside it | `editor.js` `LAYS`, `layOut` | |
| 151 | The page of slides (the sorter) | Choose with Ctrl and Shift, reorder by drag, Duplicate (Ctrl+D), Copy, Paste, Move to another presentation, Rename, Delete with Undo and Redo | `templates/sorter.js`; `shell.js` `ops` (`opDuplicate`, `opCopy`, `opPaste`, `opMove`, `opOrder`, `opRemove`), `hist` | Annual review: its closing page chosen with Ctrl and a click and deleted (Delete), "Thank you" being a slide of its own |
| 152 | A presentation's own cover and closing | "Cover page" and "Closing page": title and presenter typed; designed from scratch or a presentation file; "As the theme has it" | `editor.js` `open({ mode: "end" })`, `ed-end-*`; `shell.js` `decks.ends` | Annual review, slide 1: its own cover (title, second line, presenter typed; its own ground; a mark of two joined circles and the wordmark) |
| 153 | In the list of slides | A slide ticked into the flow of the presentation or taken out | `editor.js` `#ed-sl-flow` | |
| 154 | Where it stands | A slide in a presentation, a section's page of slides, or by itself | `editor.js` section `where` | |
| 155 | Save as a template (a presentation) | Its slides kept as a template: Words and layout, or Layout only | `shell.js` `tpSaveDeck`, `tpSaveWin` | |
| 288 | A presentation's own sections | Headings in the strip of slides (Add section under the strip or a right click), named, folded, renamed, dragged with their slides; the slide panel's Section; kept in the presentation file | `templates/editor/screen.js` (`secAdd`, `#ed-ds-sec`, `#ed-sec-name`); `templates/decksecs.js` | Annual review: The year; What sold, where; The spring; People and money; 2027 (annual-review/sections.png) |

### 2.2 The slide's editing screen

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 156 | The pencil opens the editing screen | Strip of slides on the left, the slide, the Properties panel; dividers size them | `shell.js` `slEdit`; `editor.js` `open`, `dividers` | Annual review, every slide (editor.png) |
| 157 | The insert bar | Text, Shape, Table, Chart, Steps, Picture, Icon, Logo (and More when narrow) | `editor.js` `TOOLS`, `pick` | Annual review: Text, Shape, Table, Chart, Steps, Icon |
| 158 | Zoom | Smaller, larger, fit the slide | `editor.js` `#ed-zoom*` | Annual review, slide 2: a step larger while the cards were laid out, then fitted |
| 159 | Rulers, grid and units | Rulers on or off, a grid, lengths in inches, centimetres or points | `editor.js` `#ed-rulers`, `#ed-grid`, `UNITW` | |
| 160 | Smart guides and same-size snapping | Lines up with edges and centres, sizes match others; arrows never snap | `canvas.js` `snap`; `editor.js` `guides` | |
| 161 | Undo and Redo, and kept as it changes | Every change kept 400 ms later | `editor.js` (`E.undo`, `E.redo`) | |
| 162 | Copy, cut, paste, duplicate; drag with Ctrl leaves a copy; Shift keeps level | Gestures as in a presentation program | `editor.js` `gestures` | |
| 163 | The list of everything on the slide | Groups as rows with members; the eye hides or shows; drag (or Alt and an arrow) reorders; double click or F2 renames | `editor.js` (selection list) | |
| 164 | Preview and Present from the screen | The screen shuts and the slides play | `editor.js` `#ed-preview` | |

### 2.3 Object kinds (`KINDS` in `templates/canvas.js`) and what the editor lets a user do with each

| # | Object (chip) | What a user can do with it | Where in the code | Shown in |
|---|---|---|---|---|
| 165 | Text | Typed on the slide; Styles (Title, Heading, Subheading, Body, Quote, Caption, Label); word styles (Plain, Outline, Hollow, Gradient, Deep, Shadow, Lifted, Glow, Neon, Reflection) | `canvas.js` `TEXT_STYLES`, `WORD_STYLES`; `editor.js` `stylesSec` | Annual review, every slide (titles and words typed on the slide) |
| 166 | Typography | Font, size, weight, bold, italic, underline, strike, colour, highlight, case; superscript and subscript; a word chosen while typing takes its own look | `editor.js` rows `font`, `pt`, `fw`, `style`, `c`, `hl`, `case`; `WK` | Annual review: size, weight, family (Poppins for figures and headings), colour on every slide |
| 167 | Paragraph and Lists | Alignment (left, centre, right, justify), line height, letter spacing, space before and after; bullets or numbers, indent | rows `al`, `lh`, `ls`, `sb`, `sa`, `list`, `ind` | Annual review: centred and right-aligned words (slides 2, 4, 9, 12), letter spacing (the wordmarks) |
| 168 | Text box | Where its words stand (top, middle, bottom), insets, wrap, shrink or grow to fit, direction (across, turned, stacked), words on a curve (arch, arch down, circle), columns and the room between them | `editor.js` `tboxSec`; `canvas.js` `WARPS`, `curve` | Annual review: words at the foot of the box (slide 2's cards), in the middle (slide 4's quarters, the Agenda link); a text in a rounded box (the Agenda link) |
| 169 | Letters | Letters filled solid, with a gradient or hollow; an outline and its width; effects on the letters | `editor.js` `lettersSec` | |
| 170 | Shape | The quick sixteen, and every shape: basic shapes, lines and arrows, block arrows, stars, callouts, brackets (34), plus forms a file brings | `editor.js` `QUICK`, `formGal`; `canvas.js` `SHAPES`, `FORMS` | Annual review: rounded rectangles, ovals, rectangles, a triangle, a pentagon arrow, lines and connectors (slides 2 to 14) |
| 171 | Shape's adjust handles | Yellow handles change a form (corners, arrow heads, star depth) | `canvas.js` `adjust`, `shaping` | Annual review, slide 8: the pentagon arrow's point made deeper with its yellow handle |
| 172 | A letter typed on a shape | Words in the shape; "Text in the shape" card | `editor.js` `tboxSec(q, true)` | Annual review: words in shapes on slides 5, 7, 8, 10, 11 |
| 173 | Merge shapes | Join, Combine, Split, Overlap only, Cut out (two shapes or more) | `editor.js` `MERGE`, `mergeDo`; `canvas.js` `merge` | Annual review, slide 1: the mark, two circles joined into one shape |
| 174 | Edit points, freeform and scribble | Points moved, added, removed; a freeform drawn; a scribble smoothed | `editor.js` `ptsStart`; `canvas.js` `points`, `smooth` | Annual review, slide 8: a scribble drawn by hand under the first cause, smoothed |
| 175 | A shape or an icon of one's own | An SVG drawing read as a shape or an icon | `editor.js` `#ed-shape-file`; `canvas.js` `svgOf` | |
| 176 | Fill | None, colour, gradient (linear, radial, rectangle, path; presets Fade out, Light, Deep, Band, Sheen, The theme's; stops on a bar), picture (fit or tile), texture (8: paper, canvas, linen, sand, granite, wood, cork, mesh), pattern (28), the slide's ground; transparency | `editor.js` rows `fk`, `grad`, `gpre`, `gstops`, `fpic`, `ftile`, `tex`, `pat`, `op`; `canvas.js` `PATTERNS`, `TEXTURES` | Annual review: colour fills everywhere; no fill on the open circles (slides 5 and 7) |
| 177 | Border and line style | Solid, dashed, dotted, ten dash patterns, colour, width; compound (double, thick and thin, triple), cap, join, transparency, a gradient on the line | rows `ld`, `ln`, `lw`, `dp`, `cmpd`, `cap`, `jn`, `lt`, `lgr`; `canvas.js` `DASHES` | Annual review: border colours and widths (slides 5, 7), dashed lines (slides 8, 9) |
| 178 | Effects | Shadow, Inner shadow, Glow, Soft edges, Reflection, 3-D (bevels, materials, lighting, rotation), Background blur; presets | `editor.js` `FXN`, `FXD`, `BVN`, `MTN`, `LTN`, `fxSec`; `canvas.js` `FX_PRESETS` | Annual review: a drop shadow on slide 3's five cards and slide 4's quarter points |
| 179 | Advanced: blend mode | Normal, Multiply, Screen, Overlay, Darken, Lighten | `editor.js` `BLENDS`, `advSec` | Annual review, slide 7: the country circles at 80% opacity, multiplied where they meet (FR and BE) |
| 180 | Lines and connectors | Line, arrow, elbow, curve; heads (5 kinds) and their sizes at each end; joined ends stay joined to a shape's sites; the way it takes (bends); yellow handles move a bend | `canvas.js` `LINES`, `ENDS`, `join`, `SITE_OF`, `corners`; `editor.js` rows `a1`, `z1`, `a2`, `z2` | Annual review: curved connectors joined through four points (slide 4), elbow connectors (slides 5, 8, 11), straight arrows (slides 8, 10); colours, widths and a dash |
| 181 | Picture | Upload, Fill, Fit or Crop (crop on the slide), corner, border, transparency, alt text, effects | `editor.js` `picRow`, rows `pfit`, `crop`, `op`, `alt` | |
| 182 | Icon | The one icon picker: the five Madav marks and over two thousand icons; weight; Static or Animated (Always, On hover); colour | `templates/icons.js` `open`; `editor.js` rows `icon`, `iw`, `motion`, `play`, `c` | Annual review: icons on slides 2, 7, 8, 13 (the battery animated on slide 8) |
| 183 | Logo | A logo box of the slide's own with its own file, or the theme's; Remove on this slide; "As the theme has it" | `editor.js` `slideLogoSec`; `canvas.js` `KINDS.logo` | |
| 184 | HTML object (live object) | An HTML design, animation or object of the user's own, played in a locked frame (always, on hover, or still); a whole website page refused | `editor.js` `htmlSec`, `fileTake`; `canvas.js` `htmlRule`, `htmlFrame` | |
| 185 | Size and position | Left, top, width, height, rotation, flip, in the unit chosen | `editor.js` `sizeSec` | Annual review, every object placed by its X, Y, W, H |
| 186 | Arrange | Bring to front, Send to back, forward, backward; Align left, centres, right, tops, middles, bottoms; Spread across or down; Group, Ungroup | `editor.js` `arrangeSec` | Annual review: each card grouped (slides 3 and 13); slide 3's cards aligned by their tops and spread across; slide 11's site boxes the same |
| 187 | Leads to and Note (a text) | A text that leads to a page of the portal or a saved view; a line under it | `editor.js` `leadsSec` | Annual review, slide 13: each priority's heading leads to its dashboard (Service, Sales) |

### 2.4 Tables on a slide

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 188 | Table (chip) | Rows and columns placed; cells typed in the cell itself; add and delete rows and columns, sizes, merge and split cells | `editor.js` `tbSecs`, `tbDo`; `canvas.js` `table` | Annual review, slide 11 (a table typed in its cells, Tab to the next one) |
| 189 | Table styles and parts | Grid, Light, Accent, Banded, Dark, Ruled, Framed, Filled; header row, banded rows, total row, first column, last column, banded columns | `canvas.js` `TSTYLES`, `TPARTS`, `tlook` | Annual review: header row and banded rows (slide 6), header and total row (slide 11) |
| 190 | Cells | Fill, borders on each side, padding, alignment, direction, lists, the words' look | `canvas.js` `CELL_F`, `SIDES` | |
| 191 | Formats | Number, currency (a column's own currency), percent, short (1.2K), date and time; below zero with a minus, in red, in brackets | `canvas.js` `NFS`, `tfmt`, `tsay`, `tdate` | Annual review, slide 6: figures with their thousands apart; the change as a per cent, no decimals, red below zero |
| 192 | Colour by value | Colour scale, data bars, highlight by a rule, icons (arrows, dots), top or bottom, duplicates, a small line in a cell | `canvas.js` `CVS`, `tlook` | Annual review: arrows by value on slide 6's change, data bars on slide 11's Joined |
| 193 | Formulas | A formula bar; SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, IF, AND, OR, ROUND, ABS, SUMIF, COUNTIF, AVERAGEIF, IFERROR, VLOOKUP, XLOOKUP, INDEX, MATCH, TEXT, CONCAT, LEFT, RIGHT, MID, LEN, TODAY, DATE; errors said (#REF!, #DIV/0!...) | `canvas.js` `FNS`, `tcalc`, `formula` | Annual review: =IFERROR(D2/C2-1,"new") filled down (slide 6), =B2-C2 (slide 11), written in the Formula card |
| 194 | Sort and filter | A sort on a column; a filter row: values ticked, greater than, less than, between, top | `canvas.js` `FLS`, `tshow`, `tfMenu` | Annual review, slide 6: sorted by 2026, the largest first; a filter row, the accessories ticked off on Line |
| 195 | Tools | Freeze rows and columns, hide rows and columns, group by a column with subtotals, a list or a tick in a column, find and replace, download as CSV or a spreadsheet, link to a data set | `canvas.js` `thid`, `tgroups`, `ttick`, `tfind`, `trepl`, `tcsv`, `tsheet`, `tlink` | |
| 196 | Fill handle | Series as a spreadsheet makes them (numbers, months, days, in three languages) | `canvas.js` `series`, `RUNS_ON` | Annual review: slide 6 (the formula filled down), slide 11 (Q1 filled to Q4, the net filled down) |
| 197 | Copy and paste cells | The browser's own copy, cut and paste; a merged cell kept whole | `editor.js` `onClip` | |
| 198 | Make a linked chart | A chart drawn from the table on the same slide (columns, bars, line, area, pie); a figure typed changes it | `editor.js` `#ed-tb-lchart`; `canvas.js` `tfigs`, `LFORMS` | Annual review, slide 6 (the chart drawn from the table brought in) |
| 199 | Bring in a table (a spreadsheet) | A sheet and a range of a workbook, with its formats, formulas, filters and look | `editor.js` `sheetTake`; `canvas.js` `sheet.book`, `sheet.table` | Annual review, slide 6: products-2025-2026.xlsx, its one sheet, A1:D11 |

### 2.5 Charts on a slide

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 200 | Add a chart (Chart chip) | The app's one chooser: sources as chips with how many charts each has, every chart of that source drawn live; one column by itself | `editor.js` `chartWin`; `templates/chooser.js` | Annual review, slides 5, 10 and 12 (the only live charts) |
| 201 | A new chart (Figures from) | Any dashboard or block, a data set, or Type or paste | `widgets.js` `PORTAL.farNew` | |
| 202 | Put on a slide (from a dashboard) | A dashboard tile placed on a slide, live | `widgets.js` `onSlide`; `shell.js` `slPut` | Annual review, appendix: "What changed from 2025 to 2026, product by product" put on the appendix slide from its tile's menu |
| 203 | A chart's own view | Its form, title, months (all, latest, last 3/6/12, a year), members lit; a click on a mark filters the charts of that page on the slide; the slide goes back to its view when left | `editor.js` `chartSecs` (`ch.form`, `ch.title`, `ch.months`, `ch.lit`) | Annual review, slide 5: its own title on the slide |
| 204 | Colour and Others | The chart's colour and the colour and transparency of the members not lit | `editor.js` `ed-ch-c1`, `ed-ch-c2` | Annual review, slide 5: the chart's colour |
| 205 | Every option of the dashboard tile | The pane's cards (1.3) on the chart of the slide; kept with the slide, the dashboard never touched | `editor.js` `chOpts`, `chOptRows`; `widgets.js` `opts`, `put` | Annual review, slide 12: Order "By name" on the slide, so the quarters run 2025 Q1 to 2026 Q4 |
| 206 | Change it · In its page; Edit the figures | Open the chart's page; change its figures where they stand **[small]** | `editor.js` `#ed-ch-figs` | |

### 2.6 Live pieces, pages and uploaded designs

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 207 | Upload a slide file (.pptx, .potx) | Its slides shown small, ticked; one replaces this slide, several follow; every shape, group, text, picture and table is a thing to change | `editor.js` `#ed-sl-file`, `fileTake`; `shell.js` `slBring`; `brand.js` `deck` | |
| 208 | Upload a slide of Madav Studio as HTML | A slide or presentation downloaded as HTML read back as slides, editable | `shell.js` `slHtmlSlides` | |
| 209 | A page of the portal as a slide, live piece **[built-in]** | An Organization page delivered as slide things; each figure tile a live piece; "Edit its texts", "Fill the main area" | `editor.js` (`page`, `live`); `canvas.js` `apart` | |

### 2.7 Steps, triggers and motion (what exists today)

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 210 | Steps (the step strip) | Named steps of a slide (up to 9); each thing says the steps it shows in; outside the step: dimmed, hidden or as it is | `editor.js` `stripSecs`, `showsSec`; `canvas.js` `step`, `OUTS` | Annual review: slides 3, 8, 9 and 13 (the things of the steps so far shown, the others hidden) |
| 211 | A step's colour, numbers or letters, font | Its circle's colour, 1 2 3 or a b c, the circles' font and size | `canvas.js` `stepMark`, `stripOf` | Annual review: letters a to e in the accent colour (slide 3); numbers, the last step in the accent colour (slide 8) |
| 212 | Play the flow | Plays the steps on the screen | `editor.js` section `flow` | Annual review, slide 8: the cause and effect played as a flow (it plays by itself when presented) |
| 213 | On click (triggers) | A click on a shape, text, picture, icon, table or chart shows, hides, shows-or-hides or highlights other things, or goes to a step, a slide or a page | `editor.js` `withClick`; `canvas.js` `trigger`, `ON_DO`, `ON_GO` | Annual review: slide 4, a click on a quarter shows its story; the agenda's cards go to their parts and every slide's Agenda link goes back (on texts: see the report) |
| 214 | Transitions | 29: None, Glide, Fade, Push, Wipe, Split, Reveal, Shape, Uncover, Cover, Rise, Zoom, Flip, Cube, Doors, Box, Clock, Blinds, Fall over, Gallery, Switch, Random, Pan, Ferris wheel, Conveyor, Rotate, Orbit, Fly through; direction and speed; Apply to all slides | `present.js` `TR`, `DIRS`; `editor.js` `moveRows` | Annual review: Fade by default; Rise (agenda), Push (slide 3), Cube (slide 8), Doors (slide 11), Zoom (slide 13) where a part starts |
| 215 | Animated icon | An icon that moves, always or on hover | `editor.js` rows `motion`, `play` | Annual review, slide 8 (the battery icon) |
| 216 | An uploaded cover or closing plays its file's animations | The file's own entrance effects and transition play; a rare effect plays as the nearest common one, and the screen says so | `editor.js` `animSecOf`, `animList`, `#ed-replay`; `canvas.js` `animFor` | |

There is no entrance or exit animation a user sets on a thing of a slide today: build steps (row 210), triggers (213),
transitions (214) and animated icons (215) are the motion a user makes.

### 2.8 Design themes, masters and the slide's look

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 217 | Settings > Design themes | The default theme (the one the slides wear), Manage themes…: make (from the Madav theme's values), Duplicate, remove, make default; Standard | `shell.js` `thOpen`, `thDrop`, `thDefault` | Design themes: the theme the built-in sample content gives a new browser renamed and removed (Remove this theme); Annual review: the theme Brenvo, made the default |
| 218 | A theme's editing screen (its masters) | Its Cover, Main and Closing pages, each with title, subtitle, page number, logo, main area and places for content | `editor.js` (theme mode); `canvas.js` `house`, `THEME` | Annual review: Brenvo's main page (a footer line and the wordmark where the logo box stood) |
| 219 | Theme: Colours, Typefaces, Text sizes | The brand colour and its shades (slides only), heading and body fonts, sizes | `editor.js` sections `colours`, `faces`, `sizes` | Poppins for headings; Annual review: brand, small coloured text and dark ground; Poppins for headings |
| 220 | Theme: Ground, the slides' tiles, Areas of the main page, Page number | The slides' ground, the tiles' border, shadow and ends, the main area, how the number counts and where it starts | `editor.js` sections `ground`, `tiles`, `areas`, `num` | Annual review: the page number of Brenvo's main page on every slide |
| 221 | Cover and closing from a presentation file | "Design from scratch" or a file of the theme's own, with its animations and transition | `editor.js` `#ed-end-scratch`, `#ed-end-upload`, `endTake` | |
| 222 | A slide's theme (Wears) | Pick a theme per slide; "Change the theme"; "As the theme has it" gives the theme's parts back; apply to every slide | `editor.js` section `sltheme` | |
| 223 | Background | The slide's ground colour (the theme's or Pick a colour), a picture of its own (fill or fit), on every slide | `editor.js` `#ed-sl-bg`, `bgPicRows` | Annual review: the cover's own ground, slide 14's dark ground |
| 224 | The one Colours window | The app colour, or Pick a colour (every colour of the app) | `shell.js` `PORTAL.colour.two` | Annual review: every colour picked |

### 2.9 Presenting

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 225 | Present | This page as a slide, this presentation, or chosen pages in order; Start from this page | `present.js` `#portal-present`, `#pz-start` | Annual review: the show, from the cover |
| 226 | The show's options | Build steps, auto-play every 10, 20, 30 or 60 seconds (a wall screen that loads afresh each hour), captions (a story), the slide's ground (14 grounds and a colour of one's own) | `present.js` `show`, `SECS`, `GROUNDS`, `#pz-opts` | |
| 227 | Notes for the speaker and the presenter window | Notes (N), a window of its own with the next slide and a clock | `present.js` (notes, "Presenter window") | presenter.png; Annual review: notes on every slide |
| 228 | Draw on the slide | A pen (D), take the last line back, clear the slide | `present.js` ("Draw on the slide (D)") | |
| 229 | In the show | Slide list (three lines), Home, full screen (F), larger and smaller text, the time since it started, "3 / 17"; links lead out and back | `present.js` | Annual review: the show's bar, count |
| 230 | Caption | A line everyone sees under the slide | `editor.js` `#ed-sl-story` | |

### 2.10 Files: in and out

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 231 | Bring in a presentation | A presentation file, Markdown or HTML: "Make it beautiful" (fixed rules, the theme chosen, each change a switch), or "Turn its figures into a dashboard", or keep its layouts as a template | `shell.js` `dkBring`; `templates/deckin.js` | |
| 232 | Download this presentation: a presentation file | Its slides in order with its own cover and closing, a slide switched off left out; each object editable; a table as the format's own table; a live chart drawn as shapes | `present.js` `download`; `templates/deckfile.js` | Annual review: annual-review-2026.pptx |
| 233 | Download: a slide per step | Each step a slide of its own | `present.js` (`dl-deck-steps`) | Annual review: annual-review-2026-a-slide-per-step.pptx |
| 234 | Download: HTML, Information only, PDF report | A presentation that opens in a browser; one with no program in it; a cover and each page on a sheet | `present.js` (download window); `shell.js` `portalHtml`, `plainHtml`, `savePdf` | Annual review: annual-review-2026.pdf |
| 235 | Share… | The file handed to the device's share sheet where it can | `present.js` `#dl-share` | |

### 2.11 The templates gallery (built in, `gallery/index.json`)

| # | Template | Kind | Group | Shown in |
|---|---|---|---|---|
| 236 | Monthly review | presentation, 7 slides | Reviews | |
| 237 | Quarterly business review | presentation, 7 | Reviews | |
| 238 | Board update | presentation, 6 | Reviews | |
| 239 | Weekly status | presentation, 4 | Projects | |
| 240 | Project status | presentation, 5 | Projects | |
| 241 | Project kick-off | presentation, 6 | Projects | |
| 242 | Lessons learned | presentation, 5 | Projects | |
| 243 | Product launch | presentation, 6 | Projects | |
| 244 | Team overview | presentation, 6 | People | |
| 245 | New joiner welcome | presentation, 6 | People | |
| 246 | Budget review | presentation, 6 | Money and operations | |
| 247 | Operations review | presentation, 6 | Money and operations | |
| 248 | Strategy on a page | presentation, 5 | Money and operations | |
| 249 | Incident review | presentation, 5 | Money and operations | |
| 250 | Risk and compliance review | presentation, 5 | Money and operations | |
| 251 | Sales pipeline review | presentation, 6 | Sales and customers | |
| 252 | Customer account review | presentation, 6 | Sales and customers | |
| 253 | Executive overview | dashboard, 9 tiles | Reviews | |
| 254 | Cost review | dashboard, 7 tiles | Money and operations | |
| 255 | Service desk | dashboard, 8 tiles | Money and operations | |
| 256 | Sales performance | dashboard, 8 tiles | Sales and customers | |
| 257 | Team in figures | dashboard, 9 tiles | People | |
| 258 | Project portfolio | dashboard, 7 tiles | Projects | |

(Each template's group is the `group` of its file in `gallery/`.)

| # | Capability of the Templates screen | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 259 | Search, kind and the theme dropdown | Find a template; a presentation's templates drawn in the theme chosen | `shell.js` `tpOpen`; `chooser.js` `live` | |
| 260 | Yours, and the company's | The user's own templates (up to 24); the company's shared through the shared store (behind the sign-in) | `shell.js` `tpMine`, `tpCompany`, `tpShare` | |
| 261 | Download a template / Drop a template file | A template as a JSON file, and brought into another browser | `shell.js` `#tp-dl`, `#tp-drop`, `tpFileRead` | |
| 262 | Designed slides | A slide file kept as a template exactly as designed | `shell.js` `tpSlideFile`; `canvas.js` `design` | |

---

## 3. Everything else a user meets

| # | Capability | What it does | Where in the code | Shown in |
|---|---|---|---|---|
| 263 | The home: Your documents | Every dashboard and presentation, newest first; search; kinds (Dashboards, Presentations); order | `views/home.js` | |
| 264 | Folders | Made, named, coloured, nested (six deep), ordered; a tile filed by a drag; "Manage" | `views/home.js`; `templates/workspace.js` `sections` | |
| 265 | A document's menu | Open, Rename, Present, Save as a template, an icon of its own, Archive, Delete (Recently deleted, seven days), Put back | `views/home.js` (`data-do`); `workspace.js` `shelf` | |
| 266 | Your front page (the top pencil) | The band (logo, name, picture or icon, dragged and sized, its gradient), tiles as blocks (big figures, small figures, charts, turning figures, slides, a preview), pinned, hidden pages, layout | `views/home.js` (`fa-*`, `fr-*`) | |
| 267 | New: Create with Madav | The assistant's panel (row 272) | `views/home.js` `#docs-new-ask` | |
| 268 | Your data sources | The Sources window from the home | `views/home.js` `#docs-new-src` | |
| 269 | My dashboard **[gone]** | KPIs sent from any page, components of one's own, how many pages are kept — In the latest app: deleted (U18): every dashboard of the home receives what is sent. | `views/mine.js`; `widgets.js` (`MINE`) | |
| 270 | Actions and decisions | What was agreed, who does it and by when; a spreadsheet download | `shell.js` `acOpen`, `#portal-actions` | |
| 271 | Settings | Text size, text weight, font, brand colour (the app's), language, design themes, Back up and Restore, Original pages (Bring back), Help and Tour, Install, Activity (recent changes, a spreadsheet), Reset all | `shell.js` `drawPanel` | Sales: Settings > Back up (showcase/workspace-backup.json) |
| 272 | The assistant (Madav, the bar's icon) | A panel beside the page, kept per document, suggestions, a microphone; it answers only when a host page's assistant answers, inside the hosted artifact, or at the web address once the owner adds a key (else the panel says nobody answers). Without any assistant: New > From a description (paste a description, see it, Draw) and `PORTAL.assist.draw` | `templates/assist.js`; `functions/api/assist.js` | |
| 273 | Ask Madav in the slide editor | A chip marked "Soon": not built | `editor.js` `#ed-ask` | |
| 274 | Languages | English, French, Spanish: the bar, windows, filters, measures, chart names and months; names from the data stay | `shell.js` `PORTAL.shell.lang`, `WORDS` | |
| 275 | Light and dark | The bar's switch; slides follow their own ground | `shell.js` `#portal-theme` | Sales, tab 1 in dark |
| 276 | Roles: editor and viewer | A viewer reads, filters, searches and downloads; an editor also uploads, edits and arranges (behind the sign-in) | `shell.js` `viewer`, `who`; `roles.json`, `access.json` | |
| 277 | The whole portal as one file | Every page in one HTML file, its slides and presentations to present | `shell.js` `portalHtml` | |
| 278 | Install | The portal in a window of its own | `shell.js` `#app-install` | |
| 279 | Help | What each tool is for, the keyboard shortcuts (? key) and the tour | `shell.js` `helpOpen`, `tour` | |
| 287 | Help: the user manual | The ? in the top bar: the manual, each task as steps, with "Try it" that shows where to click | `templates/help.js`, `helpview.js`, `help/manual.json`; `#portal-help` | |

---

Not listed: sections 16 and 17 of `docs/plan-editor.md` (dashboards in the slide's editing screen; dashboards and slides told as
stories: playing through time, races, flows), which are not built.
