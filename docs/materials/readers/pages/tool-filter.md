# tool-filter: what it must do

(This page replaces the first one sent. Corrected: a table typed on a dashboard CAN filter the page; what stays when page filters are switched off; the headings.)

## Read from
- 27 December 2026. Old Studio at commit 220bd77.
- Rules: .claude/rules/filters.md and docs/reference/filters.md (whole); the filter parts of docs/reference/kpi.md, present.md, pages.md and canvas.md.
- Behaviour: templates/filters.js, templates/filterways.js, templates/ticks.js (whole); the filter parts of templates/views/lib/kpihost.js; parts of templates/views/lib/widgets/headdraw.js, reading.js, options.js, chead.js, window.js, tables.js; templates/panel.js (how a typed figure is read); templates/viewer.js (searched only).
- Cases: tools/check-filters.mjs (whole), tools/check-ticks.mjs (the names of its cases).
- Help: the entries on filters in templates/help/manual.json. Open points: tests/points.json, docs/plan-next.md.

## What a person can do

### Words used on this page
- A **filter** stands on one column. It says which rows count.
- A **name** is one value of a column of words (Germany). A **figure** is a column of numbers (Sales).
- The **row of filters** is the line of buttons under a dashboard's title. A **chip** is a small button on the line below, one for each thing that is filtered.
- A **mark** is one bar, slice, dot or row of a chart.

### One filter (card 084)
- Press a filter's button (for example "Country: All"). Its list opens under it. Each value has beside it how many rows it has.
- Tick a value. It acts at once, with no "Apply". The list stays open, so several can be ticked. Every figure follows.
- Nothing ticked means everything shows.
- Type in the search over the list. Only the values that hold those letters stay.
- Press Clear. Every tick goes, the list stays open. Press Done, press elsewhere, or press Escape. The list shuts.
- Read the button. It says "All", or the one name, or a count with the column's plural ("3 countries"), or the rule in words ("Last 3 months").
- **A time**: over the ticks stand ready choices: This month, Last month, Last 3 months, This quarter, This year so far, Last year. Each shows the months it means today (for example "Sep to Nov 2026"). One press sets it. The same press again takes it off. A line under them says: "Counted from the newest month in the data: it moves on by itself."
- **Names, more ways**: under the ticks stands a switch "All but these" (what is ticked is left out). Under it a folded group "More ways" holds: Begins with, Contains, Does not contain, a switch "Empty only" (only where the column has empty cells), and "The largest" with All, 3, 5, 10.
- **A figure**: there is no list. There are two fields, "At least" and "At most" (empty says "Any"), and a choice "Or only": All, Top ten, Above average.
- What is typed is put on at Enter, on leaving the field, and when the list shuts.

### The row of filters of a page (card 085)
- Press + at the end of the row ("Add a filter"). A menu offers every column that is not in the row yet, first the columns of names and the month, then under the heading "Figures" the figures. Choose one: its button joins the row and its list opens.
- Press the small x on a filter ("Remove this filter"). The button leaves the row and what it filtered is let go. The x shows under the mouse; on a touch screen after a long press of about half a second.
- Read the line under the row. Each chosen name is a chip ("Country: Germany x"). A rule is one chip in words ("Month: Last 3 months (Sep 2026 to Nov 2026) x"). Press a chip: that name, or that whole rule, is taken off. "Clear all" takes everything off.
- Beside the chips stands how many rows are left: "111 of 900 rows".
- With nothing filtered the line says that every row is showing.
- Press a mark of a chart. The whole page is filtered to that mark, and a chip says so. Press the same mark again: it is let go.
- With a filter's list open, a line in it says which tiles it reaches: "Reaches every tile." or "Reaches 6 of 10 tiles. Not: Costs, Staff." The tiles that follow stand in a light frame, the others step back. After a press on a mark the same frame shows for about one second.
- Save what shows as a named view. The filters come back with it.

### A table's filter that filters the page
- A table typed by hand on a dashboard has a switch in its panel: "Its filters filter this dashboard". It is off at first.
- Switched on, the person ticks values in the filter at the table's heading. The page's filter of the same name takes the same values, and every tile follows. Taken off in the table, it is taken off the page.
- The same switch stands on a table on a slide ("Its filters filter this slide").
- A table of figures drawn from a data source has no such switch. A press on one of its rows filters the page, as a press on any mark does.

### A filter of one tile
- Press the small filter button at the top of a chart's tile ("Filters of its own"). First a list of columns opens, each with how many values it keeps. Press a column: its values stand to tick, with a way back to the columns. The button lights up while a filter is on.
- "Take every filter off" clears the tile's own filters.
- "Stands apart" (a switch, only with a filter of its own): the page's filters pass this tile by.
- The tile says its own filter in a small line under the drawing: "Only Kind: Lamp." If it stands apart: "Only Kind: Lamp, whatever the page's filters say."

### On a slide
- While editing, a row "Page filters" above the slide has the same +, the same buttons and lists. What is chosen is how the slide opens.
- While presenting, a Filter button beside the arrows, or the key L, opens the same row over the slide. Done or Escape shuts it. A small line at the lower right says what is filtered. Leaving the slide gives it back as it was kept.

## The rules

### What is kept
1. There is one rule for what a filter is, for a page, a tile, a slide, a saved view and a downloaded page. No place has a second one.
2. A filter keeps what the person SAID, never the result of that day. "Last 3 months" is kept as those words, so a newer file moves it on. "Contains berg" also holds for a name that comes in later.
3. A filter is one of: a plain list of names; all but these names; begins with, contains, does not contain (they may be joined, and joined with "all but"); the N names with the most, by a figure; a time that moves on; on a figure: at least, at most, the N largest rows, above average.
4. Two filters are the same when they say the same; the order of the names does not matter.
5. Filters are kept by the column and by the NAMES, never by a place in a list.

### How rows are chosen
6. All filters hold together: a row must pass every one.
7. "At least" and "At most" both include the end itself.
8. An empty cell passes no filter on a figure. Nought is a figure and passes "at least 0".
9. Large and small letters are alike. Letters with and without accents are alike ("zur" finds "Zürich"). This is for Begins with, Contains and Does not contain.
10. The largest and the average are worked out LAST, among the rows all the other filters leave, each by itself. So the order in which filters were set never changes a figure.
11. All that tie at the last place stay. The chip says so: "the 3 largest, 5 with ties".
12. The average leaves empty cells out. "Above average" means more than it, not equal to it.
13. "The largest" names are counted by the data's first figure that is added up, and by the number of rows where there is none.
14. A rule that fits no name lets no row through. It is not the same as "no filter".

### Time
15. A time is counted from the newest month IN THE DATA, not from today's date.
16. Only where the data goes past the present month (a plan, a budget to December) is it counted from the present month. The line then says so: "Counted from the present month, since the data goes past it: it moves on by itself."
17. "So far" ends with the newest month. "Last 3 months" is that month and the two before it. "Last month" is the one before it.
18. A ready choice with no month in the data stays in its place, greyed, and says: "The data has no such months."
19. A month ticked beside a ready choice turns it into a plain list of the months ticked.
20. The months are the finest step on a dashboard. There is no filter by day, week or own dates there.

### What a list offers
21. Filters narrow each other. A list offers only the names that still have rows under the OTHER filters. A ticked name always stays in its own list, so it can be unticked.
22. Names stand with the most rows first. Months stand in their order.
23. The search shows over more than 8 values. With no match the list says "No match."
24. An empty cell is called "Not given". If someone really typed the words "Not given" in the column, the two are kept apart, and the empty one is called "Not given (empty)".
25. A person's own column names and values are never translated.

### What a filter reaches
26. The page's filters also reach a tile that has a filter of its own: both hold together. If both stand on the same column, the tile's own counts there.
27. "Stands apart" makes the tile count under its own filters alone. It can only be on where the tile has a filter of its own; without one it is greyed.
28. A page's filter reaches charts of other data sources too, by the NAME of the column (large and small letters alike). Country filters every source that has a column Country.
29. A source without that column is not reached, and its tile says so in a line: "Product does not reach this tile: Costs has no such column."
30. A filter on a figure does not reach another source. The tile says it is not reached.
31. The list offers the names of ALL sources on the page. A name one source does not have leaves nothing of that source, and its tiles say that nothing matches.
32. A dashboard with no data source of its own (only charts of others) has the same row. It opens with the columns two sources share, or else the first source's, 5 at most. Its lists have ticks only, no ready times and no "More ways".
33. A typed table's filter reaches the page only where the switch is on, the table has a heading row, and a heading has the same name as one of the page's columns of names (large and small letters alike). Months never. Only ticked values pass over, not a condition on a figure.

### Which filters show, and what is remembered
34. Which filters stand in the row is kept with the dashboard's view. A dashboard made from a file opens with its first 6 columns of names.
35. Adding or removing a filter from the row can be undone. An undone removal comes back with what was chosen in it.
36. Ticking a value is reading, not editing: it is not a step of Undo. Changing a TILE'S own filter while editing is one step of Undo.
37. A reader who may not edit can still filter and keep views.
38. Limits: a typed condition 80 letters; the largest names 1 to 100; the largest rows 1 to 1,000; a time 1 to 60 periods, begun at most 60 back; a named view 12 a page; a slide 8 filters.

### Typing a figure
39. All usual ways are read: 1,000 · 1 000 · 1.234,5 · 1000 € · $1000 · 1.5k · a minus sign of any kind.
40. What is no figure is said ("This is not a figure: abc") and the field shows the old figure again.
41. If At least passes At most, the one typed last holds and the other is let go, with a notice: "At most was taken off: it was below At least." This happens once typing has ended, never on the way ("1" of "1500").

### In words
42. The words of a rule: "Last 3 months" · "This year so far" · "at least 1,000" · "at most 5" · "1,000 to 2,000" · "the 10 largest" · "above average" · "all but Rome, Not given" · "contains “berg”" · "begins with “B”, does not contain “x”" · "the 3 largest by Sales". One or two names are written out; three or more say "3 chosen".

### In a downloaded page
43. The file holds only the rows the filters let through, and each rule is said in words.
44. A rule on a figure cannot be taken off there, because the other rows are not in the file. It says: "This file holds these rows alone."
45. A ranking ("the 3 largest") is worked out again in the file, among what is filtered there. So the file holds the rows from before the ranking.

### How to read the test cases
- The cases use plain names for the parts of a rule; a builder may keep them another way: names, allBut, beginsWith, contains, doesNotContain; largest with by (the names with the most, by a figure); last, of and before (3 months, begun so many before the newest); atLeast, atMost; topRows; aboveAverage. The empty name "" is an empty cell.
- times.json: `data` lists the months that have rows ("2025-01..2026-11" is every month between, both included); `present` is the present month where it is given; `greyed` means the choice cannot be pressed.
- rows.json: every case is on table T1 below. `rows` are the row numbers that pass; `kept` is how many a ranking kept.
- The expected answers were worked out by running the old Studio's own filter rule. T1 and the cases on it were made for this page. The old check also compares the rules on 800 made-up rows with a second way of working them out; a builder should do the same.

| T1 row | Town | Kind | Month | Sales | Units |
|---|---|---|---|---|---|
| 1 | Rome | Lamp | 2026-01 | 100 | 1 |
| 2 | Rome | Shade | 2026-02 | 300 | 2 |
| 3 | Bergen | Lamp | 2026-02 | 50 | 9 |
| 4 | Bergen | Shade | 2026-03 | 250 | 1 |
| 5 | Heidelberg | Lamp | 2026-03 | 250 | 0 |
| 6 | Heidelberg | Shade | 2025-12 | 20 | 4 |
| 7 | (empty) | Lamp | 2026-01 | (empty) | 3 |
| 8 | (empty) | Shade | 2026-03 | 80 | 0 |
| 9 | Paris | Lamp | 2025-11 | 250 | 2 |
| 10 | Paris | Shade | 2026-03 | 10 | 5 |

## The awkward cases, and what happens

| Case | What happens |
|---|---|
| Nothing passes the filters | The page says: "Nothing matches this combination. Remove a filter to see the rows again." No chart shows old figures and none shows noughts. |
| Nothing passes, and the page is downloaded | The file, the spreadsheet and the lines hold no rows and say: "Nothing matches this combination: this file holds no rows." Never all rows. |
| The column has only empty cells left | The list offers "Not given" with its count. |
| Two ends the wrong way round in something kept | They are turned round when read. |
| A kept filter names a column that is gone | That filter is left out. (The old Studio did not always say so: see faults.) |
| A kept name is gone from the data | It is let go. While a data source is still being read, the name is kept and asked again once it is in. |
| A newer file brings the name | It counts from then on. |
| A newer file brings January | "Last 3 months" and the others move on by themselves; a list of ticked months stays as it was. |
| A month is missing in the data | "Last 3 months" stays three calendar months; it holds the ones the data has. |
| Data ends two years ago | "This month" is the newest month of the data. The words over the choice show which. |
| A mark is pressed while a rule stands on that column | The rule is narrowed to that one name. The same press again gives the rule back as it stood. |
| A mark is pressed whose chart comes from another source | The page is filtered by the column's name if it has that column, so all sources follow. If it has not, that other source's own page is filtered. |
| "All but these" is switched on with nothing ticked | Nothing is filtered yet; the switch stays on, and the next tick leaves that name out. |
| All ticks are taken off one by one | The filter is gone; the button says "All". |
| Many values (thousands) | A search stands over the list. A place may draw only a first part; it then says "Showing the first N. Type to narrow." |
| By touch | The search does not take the cursor by itself, so the keyboard does not cover the list. A tap on a mark filters at once, as a click does. |
| On a phone (640 wide or less) | The row becomes one button "Filters" with the number that are on. It opens a sheet from below: a line for each filter with what is chosen and an x, "Add a filter", and each filter's list inside the sheet with a way back. After a tick the sheet stands where it was. |
| A long row on a computer | The buttons go on to a second and third line. Nothing scrolls sideways. |
| A list near the window's right edge | It moves left so that it stays whole. |
| By the keys | From the search, Enter ticks the first value left, arrow down goes into the list. Escape shuts the list and the button has the focus again. Where months hold days, Right opens a month and Left shuts it. |
| Escape after typing in a condition | The list shuts and what was typed is put on, not lost. |
| Two lists at once | Only one is open. Opening another shuts the first. |
| Two readers | A filter is each reader's own while reading; nobody else's page changes. |
| Page filters switched off by the administrator | The row is not drawn. The chips of what is filtered already stay, so it can be taken off. A typed table's filter then filters that table alone. |
| While presented | The + and the x are away; the filters can still be used. |
| A tile with its own filter, page filtered on the same column | The tile's own filter counts for that column; the page's other filters still reach it. |
| A living block of another source | It is not reached and says so. |
| A slide opened right after a fresh start | The kept choice is put on as soon as that source's rows are in. |
| A typed table without a heading row, or no heading that fits | Its filter filters the table alone. |

## Known faults of the old Studio: do not copy
- **1.000 in English** was read as 1 in one place and as 1,000 in another (F443). Right: one way everywhere. The owner decides which.
- **Undo after a filter** did not take the filter back (F468). Right: Undo takes it back, or the way back is in plain sight.
- **A tile's own filter was lost** when a saved view was opened again; it counted everything (F494). Right: a view brings back the page's filters, each tile's own, Stands apart, the tabs and the order.
- **A newer file with a column renamed or gone** dropped a filter and changed charts in silence on a dashboard nobody had arranged (F408). Right: every tile stays and says what is missing; no filter goes without a word.
- **Filters were gone after a reload** (B34). Right: the page, its tab and its filters stand as they were left, with Clear all beside them; a name that is gone is said.
- **After scrolling down nothing said that a filter was on** (B36). Right: a thin line with the chips stays at the top, on a phone too, covers no heading and makes nothing jump.
- **A press on a bar left only that bar in the chart**, so a second could not be pressed or compared (B39). Right: the chart keeps all its bars, the pressed one lit; Ctrl and a press adds a second; Escape takes all off.
- **A tile that stands apart changed in a downloaded page** when something was pressed there (F423). Right: it keeps its figure.
- **A mark pressed in a downloaded page of several sources did nothing** (F496), and on a slide that is read only one source followed (F424). Right: the same as choosing it in the list.
- **The list in the downloaded page** showed sums and another order than the app's list of row counts (F414). Right: the same list, figures and order.
- **A page filter on a slide that is read** opened no list (F344). Right: it opens wherever it is shown.
- **The list at a heading jumped** by some 47 points after the first tick, so the next press hit another name; on a phone it showed two names (F78). Right: it stays still and shows at least six.
- **A filter on a figure blanked the whole page** once, because the list of ticks was expected to be there (F323, mended). Right: a filter with no list is a normal case; check it.
- **A column of the person's own named like a word of the app** was translated (F241, mended). Right: own words are never translated.
- **"Copy a link to this view" did not exist** (B35). Right: a link opens the page with this tab and these filters and says what it could not set.

## For each card

### Card 084. One filter
Ifs and buts, proposed:
- Nothing is ticked: everything shows and the button says "All" (from the old Studio)
- A ticked name has no rows left under the other filters: it stays in the list with 0, so it can be unticked (from the old Studio)
- More than 8 values: a search stands over the list; on a touch screen it waits for a tap (from the old Studio)
- "Last 3 months" and a newer file comes: it moves on by itself, counted from the newest month in the data (from the old Studio)
- Several tie at the last place of "the 3 largest": all of them stay and the words say how many (from the old Studio)
- A figure typed that cannot be read: it is said, and the old figure stays (from the old Studio)
- "1.000" typed in English: one reading everywhere, 1 or 1,000 (not there: the owner decides)
- A filter from one day to another, a week, a calendar to pick from: wanted, never built (not there: the owner decides)

### Card 085. The page's filter bar
Ifs and buts, proposed:
- A chart comes from another data source: the filter reaches it by the column's name, else the tile says that it does not (from the old Studio)
- A tile has a filter of its own: both hold together, unless its switch "Stands apart" is on (from the old Studio)
- A mark or a row of a table is pressed: the whole page is filtered to it, the same press again lets it go (from the old Studio)
- A typed table's filter: it filters the page only with its switch on and a heading of the same name (from the old Studio)
- A filter in the heading of a table of figures or a pivot table: it narrows that table only; whether it should filter the page too (not there: the owner decides)
- Nothing passes: the page says so and a download holds no rows (from the old Studio)
- On a phone: one button "Filters" with a count, and one sheet from below (from the old Studio)
- The page is reloaded, opened tomorrow, or scrolled down: the filters stay as they were left and stay in sight (not there: the owner decides)

## Not found
- A filter in the heading of a pivot table or in the list of the rows behind a figure that filters the page: both stay their own.
- Days, weeks, own dates, an own order of the names, filter by colour, "ends with": only wishes on its list.
- A stated limit for how many values a page's list draws: none found; the page draws them all.
- Whether Clear all should also reset sliders and other controllers: the old Studio leaves them; the only reason found is that a controller is no filter.
