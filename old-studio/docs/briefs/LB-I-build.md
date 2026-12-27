# LB-I · The build document (observation 339 (a))

Written by the worker of group LB-I, 18 December 2026, on `claude/s17-LB-I` (made from `origin/main` at `1648045b`). The brief is
`docs/briefs/LB-I.md` on `claude/charming-clarke-hi2dzl`. Decisions 3920 to 3949.

## The owner's words
Observation 339 (a): "Why is 'Bring to Life' not available for all charts?"; chosen: **"Give every chart one"**: a living block for every
chart form, tables, lists and month-only charts included. (339 (b), the icon staying pressed and a second click giving the chart back, is
the Bugs Session's BX2 and is not built here.)

## Decisions
- **3920** One rule, `PORTAL.blocks.alive(d, about)` (`templates/blocks.js`), names a kind for every chart: `ALIVE` gives each of the engine's
  36 forms the blocks that read its figures best, in order; the first that the chart's own figures can feed is taken.
- **3921** "Can feed" is the blocks' own `suits(kind, about)`, asked of the chart (its measure and `mx`/`m2`, its groupings other than the
  month, the page's months), never of the whole page: the block reads the chart's description, so the chart's shape decides.
- **3922** Where no listed block fits, the shape of the figures decides: a grouping, racing bars with months and a podium without (LO2's
  rule for bars); months alone, a line that draws itself; one figure, a figure that counts up. So no chart is left without one.
- **3923** No new kind was needed: every shape (none, months alone, a grouping, a grouping by month, two groupings; with and without the
  page's months) has an existing block that reads it without "too little". Hence no new register line, gallery card or Admin Control row.
- **3924** The page's months unsaid (no `about` handed in): the chart is taken to have months, as before (a heat map stays lights, a forecast a cone).
- **3925** A slide's chart is brought to life by the kind its card offered: `chAlive` (`editor/blocks.js`) asks `alive` of the description
  as its page reads it (`e.as`), as the card did; before, it asked the description as kept, and a scorecard or every line kept with a
  grouping its page drops could become a block with no rows.
- **3926** Bars, columns and Combined with a grouping keep LO2's rule (race with months, podium without) without asking `suits`.
- **3927** The Help's entry "Bring a chart to life, and take it back" says every chart has one, in three languages (`also: ["LBI"]`).

## The table of forms and their blocks
Shapes: **g** a grouping (with or without months), **2g** two groupings, **m** months alone (no grouping, the page has months), **1** one figure
(no grouping, no months). "→" is the order tried; the last column is what the shape gives when none of the listed blocks fits.

| Form | Its blocks, in order | m | 1 |
|---|---|---|---|
| figure (Big figure) | count | count | count |
| figs (Figures in a row) | count | count | count |
| gauge | count | count | count |
| bullet | thermo | thermo | thermo |
| score (Scorecard) | lamps → signal | signal | signal |
| spark (Figure and trend) | line | line | count |
| line, area | line | line | count |
| combo (Columns and line) | line | line | count |
| columns, bars, mix (Combined) | race with months, podium without (g) | line | count |
| pie, ring | waffle | waffle | waffle |
| treemap | tiles | line | count |
| sun (Sunburst) | burst | line | count |
| funnel | funnel | line | count |
| waterfall | bridge → toscale (g: bridge with months, side by side to scale without) | line | count |
| bridge (What changed) | bridge → stairs | stairs | count |
| pareto | few | line | count |
| map | map | line | count |
| heat (Heat map) | lights (g with months; podium without) | line | count |
| scatter | spotlit (with months or a second measure; podium otherwise) | line | count |
| bubble | bubble | line | count |
| radar | web | line | count |
| table | bartab (Bars inside a table) | line | count |
| pivot (Pivot table) | mosaic (2g) → bartab | line | count |
| keys (List with columns) | bartab | line | count |
| lines (Every line) | bartab → tally (Tally marks) | tally | tally |
| hist (Histogram) | swarm | line | count |
| whisker (Box and whisker) | band (g with months) → swarm | line | count |
| slicer | cloud (A cloud of names) | line | count |
| timeline | film (A film strip of months) → road | film | count |
| fcast (Forecast to year end) | cone → line | cone | count |
| flow (Started and stopped) | stream (g with months) → seats | line | count |
| text | sent (A sentence that writes itself) | sent | sent |

Measured with Chargeback's own engine (the walkthrough block, part 1): every form, as that engine makes a chart of it, names a block that
reads its figures; a scorecard and every line lose their grouping in the engine's cleaning and become signal bars and tally marks.

## Checks
- `tools/check-blocks.mjs`: every form of the register (36) in every shape of its figures, with and without the page's months and with
  them unsaid, names a kind that reads those figures without "too little"; LO2's check brought up to date (a table: bars inside a table;
  a pie with no grouping: a waffle against its target).
- The walkthrough block "LB-I: a living block for every chart form": the 36 forms against Chargeback's engine; on a slide eight charts
  (table, every line, slicer, timeline, scorecard, text, figures in a row, box and whisker) each hold "Bring it to life", come to life in
  place keeping the form they came from, and Undo gives the chart back.
- `tools/check-help.mjs` (the entry's `also`), `tools/make-guide.mjs`.

## Risks
- A dashboard tile shows the head's icon only where its ideas can be read (`heads.js` `ideaCan`): a tile of the form text has no ideas and so no icon there; on a slide it has one. Left as it is (a text tile is words, not a chart); say if it should change.
- A block chosen by `suits` can still draw little where the page's real figures are thin (one member, one month): it says so in one line, as every block does.
