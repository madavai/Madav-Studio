# Every chart type of a dashboard, beside what a spreadsheet program offers

Written 23 December 2026 by the data build's fifth coordinator, from the code on `main` (`templates/views/lib/widgets/`: `FORMS` in
`model.js`, `optsOf` in `options.js`, the drawings in `forms.js`), not each option tried by hand. The owner: "I want you to review
this for every other chart type. If we are missing what [a spreadsheet program] gives, if it is missing, I need the exact same
functionality on the right panel. The user should have the flexibility, and, like you did with the pivot table, make it so friendly to
use: drag, drop, click options. The user should not use their brain. ... Give me the list of your observations for every [chart]."
And: "All of this will be in the dashboard. The data source will only be the data source: no table, charts, nothing in the data source."

It stands on the round "Charts at the frontier" (`docs/sections-15-to-19.md`, section 19; `docs/plan-editor.md`; steps C1 to C12, none
of them built), which it does not repeat: the last column names the step. What no step holds yet is marked **new**.

**What stands stays (the owner, 23 December 2026, about 22:00 UTC)**: "What I don't want to remove is the functionalities that we have: 3D, look
and feel, and all those capabilities. You will enhance the existing [charts] with all the missing capabilities." Every form, every option of
`optsOf`, the 3D, the motion, the colours and the themes are kept; the mocks show what is added and the panel's layout, not a chart's look.

## What is missing on every chart

| What | Today | Step |
|---|---|---|
| Fields dragged into the chart's places (Along the axis, Values, Split by colour, Filters) in the right panel, as the pivot's mock | Lists to choose from | **new** (CP1) |
| Days by week, quarter or year, and back | Months alone | C2 |
| Sum, average, count, smallest, largest, different ones, chosen on the value | Fixed by the measure, or a measure of one's own | **new** (CP1, with the pivot) |
| A press on a part of the chart opens that part's choices | The panel alone | C1 |
| An axis's title, lowest and highest value, steps, reversed; in thousands or millions | From zero, fitted, logarithmic; gridlines on or off | C4 |
| Where the figures stand, and what they say (name, share) | On or off | C4 |
| Order by another figure, or by hand | Largest first, by name | C5; by hand **new** |
| An average line, a shaded range, error bars | A target or a limit (the budget leaves with step BU1, observation 485) | C3 |
| A curved trend | A straight one, 3 or 6 months ahead | C7 |
| The table of figures under the chart | The lines behind it, in a window | **new** |
| Gap between columns, a line's thickness and dashes | None | **new** (with C4) |

## Chart by chart

| Chart | Already there | Missing beside the list above |
|---|---|---|
| Columns | Stacked, to 100%, side by side; trend, target, small charts, 3D | Error bars; gap and overlap |
| Bars | Stacked, to 100%; rank | Side by side, gridlines, a target, the scale's choices |
| Line | Smooth, dots, trend, target | Straight or stepped, dots off, dashes, what an empty month does |
| Area | Stacked, to 100% | How see-through it is |
| Pie | Colours, share in its list, goes deeper | Name and share on the slices, a slice pulled out, turned, small slices in a second pie, how many slices |
| Ring | Its total in the middle | As the pie; the hole's size, more rings |
| Tree map | Share, goes deeper | Groups with their own heading inside one another |
| Sunburst | Two levels | A third level |
| Combined; Columns and line | Up to four figures, columns, line or area, left or right scale | A title and limits for each scale, a trend, figures below zero (drawn as nothing today) |
| Scatter; Bubble | Two or three figures, a press filters | A trend line, names beside the dots, error bars, dots joined, both axes' limits; bubble size |
| Waterfall | Steps, by month or member | A step set as a total, the joining lines on or off |
| Funnel | More than there | Nothing of its own |
| Pareto | The running share's line | Nothing of its own |
| Histogram | Bins chosen by the app, the long end gathered | How many bins, how wide, first and last |
| Box and whisker | Middle, quarters | The far points drawn (counted in the hint today), the average's mark, more than one box side by side |
| Radar | Split by colour | Filled or not, dots |
| Map | Bubbles by country | Countries filled by colour, regions, cities |
| Heat map | Split across | Which colours, at which values |
| Table | Up to five figures, change, rank | Fields dragged, totals within groups |
| Slicer | Every member as a button | Several across, in columns, its own search |
| Timeline | Months | Quarters, years, days; a span dragged |
| Gauge, Bullet, Big figure, Figure and trend, Scorecard, Figures in a row | More than there | Days by quarter or year |
| Forecast to year end | The average carried on, a target | Seasons, the band of what is likely |
| What changed, Started and stopped, List with columns, Every line | More than there | Days by quarter or year |
| Not there at all | | Stock (C9), filled map (C10), surface (C12), pie of pie (C9) |

## The proposal, in the order of use

1. **PT1, the pivot** as its mock (`docs/briefs/mocks/pivot-table.html`), with the four boxes and the filters as one central component.
2. **CP1** (`docs/briefs/CP1.md`): the same boxes at the head of every chart's right panel, days by week, quarter and year (C2), the value's sum, average,
   count; a mock with the owner first.
3. **C4, C3, C7, C1** and the small ones marked new: axes, figures, lines, error bars, curved trends, a press on a part.
4. The chart types that are missing (C9, C10, C12).

The engine's files are section 17's: its coordinator is asked who builds and when, before the first of them starts.

## The second look, by hand (24 December 2026)

The owner (about 02:41 UTC): "did you review every chart on missing capabilities like you did with Pivot Table, and has every detail been considered as part of improvement and fixes?" The list above was read from the code. A fresh reviewer who built none of it then pressed every option of all 34 forms by hand, light, on a computer, on the example's data. What came up, and where it stands now in `tests/points.json`:

- **Missed by the list, new points**: C40 this year beside last year; C41 a colour for one part.
- **Missed, written into a point that stood**: two or three measures on one chart, Along the axis and Split by changed with each other (C1); the scale's own figures, words under the axis read whole (C5); an order turned, the smallest so many, a number typed (C7); the legend at the left and right, a press on its word hides a colour (C4); a slicer and a timeline choose several and say what they steer (C31, C32); colours by value and a small trend in a table's rows (C30); lines on a split chart (C8, C9); a figure on the first, last or highest alone (C6). Copy a chart as a picture stood already (B79).
- **Faults, new points**: C42 a sunburst of more than eight members says a wrong total and wrong shares (the only one of wrong figures; `sun` of `templates/views/lib/widgets/forms.js`); C43 choices that show and do nothing; C44 words over each other, figures below zero in the wrong place; C45 small ones. A waterfall's colours by whether more is good are in C22.
- **Said to be there and are not finished**: the funnel (C23) and the Pareto (C24): open again.
- **Left out as not worth their weight** (the owner: "I don't want to overcomplicate our studio"): drop lines, high and low lines, up and down bars, series lines, minor gridlines, tick marks, a crossing point, a log scale's base, turning the 3D, a trend's equation, a title from a cell, stock with volume.
- **Not pressed in this look**: a phone, a slide, dark, a combined chart with figures below zero. The last round (point 7 of `docs/briefs/dive/done.md`) holds them; each step's own press does too.

**The order**: the faults first (C42, C44, C45, the colours of C22), as a small pull request of its own; then CP1a.
