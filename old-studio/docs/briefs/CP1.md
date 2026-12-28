# CP1: every chart in the one right panel, with everything a spreadsheet program offers, nothing taken away (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Branch `claude/da-cp1`. Decisions 9720 to 9759. Starts when PT1a is on `main`; one worker in `templates/views/lib/widgets/` at a time, so PT1b and this step agree the order of their merges through the coordinator. Read `docs/handoff-data.md` (the newest items on the charts), `docs/briefs/charts-list.md` (what each chart has and lacks), `docs/briefs/PT1.md`, `docs/briefs/PV1.md`, `docs/plan-editor.md` section 19 (C1 to C10: what each extends, and its two rules "nothing twice", "friendly to switch on"), the rules `kpi.md`, `editor.md`, `ui.md`, `everywhere.md`, `viewer.md`, `checks.md`, `docs/briefs/DA.md` ("How a worker works with the coordinator"). **The mock: `docs/briefs/mocks/charts-panel.html`** (press and drag everything; layout and behaviour only).

## The owner's words (23 December 2026)

"If we are missing what [a spreadsheet program] gives, if it is missing, I need the exact same functionality on the right panel. The user should have the flexibility, and, like you did with the pivot table, make it so friendly to use: drag, drop, click options. The user should not use their brain. It's all drag, drop, pick, choose, click." "Make sure it is well organized. Look and feel should look premium. Same design theme as the right panel in the data source. Consistent behavior and look and feel." "Fix all the chart types. Chart types: I need every capability [it] offers. That's super important."

**And the rule over all of it**: "Just to make sure the design remains the same, what you're going to add is missing capabilities to the existing design. ... What I don't want to remove is the functionalities that we have: 3D, look and feel, and all those capabilities. You will enhance the existing [charts] with all the missing capabilities." So the charts keep their drawing, 3D, motion, colours and themes; the mock shows what is added and the panel's layout, never how a chart looks; what it does not show is not taken away.

## Before a line is changed

**A list of everything that stands**: each of the 36 forms with every row of `optsOf` it offers (key, choices, when greyed), every act of its head, three dots, menu and marks, on a dashboard, on a slide, in a downloaded file, in a presentation file. Written by a script into a file of values the checks read (`tests/charts-before.json`): **after each pull request every entry is found again and does the same**, and a set of charts kept before draws the same picture as before (compared on the walk's dashboard and the example, light and dark, flat and 3D).

## What the owner sees

1. **A chart chosen: the right panel in the data source's form**: the sentence of what it shows; the cards **Chart** (the gallery, the house's own icons), **Fields**, **Where they stand** (the boxes that form has, as PT1 makes them: Along the axis, Values, Split by colour, Filters; Across, up, size; Slices; From, To), the part in hand, then **Shape, Axis, Figures, Lines to compare, Trend, Order, Title and legend**, and cards for what stands today and is not in the mock (What if and a drag on a mark, Targets, In words, Going deeper and small charts, Left out, Number forms and months, Look with 3D, Its size). Folded cards say their state at the right. Only what fits the chosen form shows; what waits says for what.
2. **A press on a part of the chart opens its card** (C1: an axis, a figure, a mark, the legend, a line, the title), where the reader edits; a reader's own press goes on filtering, as today.
3. **What is added**, form by form as `charts-list.md` says: days by week, quarter, year (`PORTAL.days` of PT1); how a value is summed, chosen in place; an axis's titles, lowest and highest, steps, reversed, thousands and millions, for each scale of Combined; where figures stand and what they say; average, middle, a target typed or dragged, a usual range, error bars (a share, a figure, the spread); trends straight, curved, faster, slower, moving, carried on with their band, on Scatter and Bubble too with how well they fit; order by another figure and by hand; the room between columns, overlap; a line straight, smooth, stepped, its stroke, dashes and dots; a slice pulled out, turned, the hole's size, small slices in a second pie; bins; far points and the average's mark; Radar filled; the table of figures under the chart; Bars side by side with gridlines, scale and a target; Combined drawing what is below zero.
4. Light, dark, phone, keys, a screen reader; English, French, Spanish.

## In pull requests, each merged on its own

- **CP1a**: the list of what stands and its check; the panel's form for every chart with today's options and PT1's boxes; no new capability. The coordinator shows him this one first.
- **CP1b**: C1, days, how a value is summed, order.
- **CP1c**: axes, figures, shape, the table under the chart.
- **CP1d**: lines to compare, error bars, trends.
- The missing chart types are steps of their own after it (CP2: stock, filled map, a second pie, surface; CP3: Gantt, Sankey, a map of points, then dumbbell, slope, lollipop, calendar).

## How

- One maker of the option rows for the panel and the window A new chart (`PORTAL.optRows`); a new choice is a row of `optsOf` and a branch of `setKey`, cleaned by one rule in its three places, only what differs kept; described in `templates/register.json`.
- Built once for dashboards and slides, switches in the core table; drawn the same in the show, the downloaded file and the presentation file, or said plainly where a file cannot hold it.
- `beforeAppKB` 6,430 is never raised: options, their drawings and the panel's parts are asked late. The budgets' counts hold: a press in the panel draws one tile.
- `templates/panel.js` is section 17's: a line of it is asked of the coordinator first. The portal's own Budget and "Set against: The budget" leave the code with section 17's step BU1 (observation 485, the owner: "Yes, all of it"): not in the list of what stands, nothing built on them; a Target typed on a chart stays.

## Checks

The list of before against after; the walk's block of each pull request with a real mouse, each chart form; charts kept before; a slide, a file; light, dark, 390 px, French. `check-optrows`, `check-panel`, `check-core`, `check-register`, `check-store`, `check-assist`, `check-chead`, `check-help`, `check-deckfile`, tokens, build, all unit tests, the budgets.

## Done when

Rules and Help written in the owner's words. No product name of another company in any file. A draft pull request, ready when the checks pass; reports to the coordinator with pictures beside the mock and beside the same chart before. Do not merge.
