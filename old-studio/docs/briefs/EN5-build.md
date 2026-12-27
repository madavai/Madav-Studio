# EN5, the build record: one list of values to tick (observation 459, row 4)

Section 17, part 11. Branch `claude/s17-EN5`, 23 December 2026, decisions 5670 to 5675 (`docs/adr/5670-one-list-of-values-to-tick.md`). The
rules: `docs/reference/ui.md`, "One list of values to tick". The brief: `docs/briefs/EN5.md`. The owner's word: "Make lists one".

## What a person sees
- **Ticking values is the same list everywhere.** A chart's funnel, "A new chart" and the right panel's Filters open the list a page's filter has: a
  search when there are more than eight values, beside each value how many lines it has, the largest first, Clear and Done. A tick acts at once.
- **Nothing ticked shows everything**, as before. Clear takes every tick off and leaves the list open; Done, Escape or a press elsewhere shuts it.
- **A chart's funnel keeps its way back to the columns**, with how many are ticked in each. While ticking, what was typed in the search and how
  far the list was scrolled now stay.
- **The page's filter itself did not change**, but for one mend: after Escape its button has the focus again.
- **"A new chart"**: choosing what to filter on opens the list under that field, no longer a box in the window that pushed the rest down.

## Every place, and what it keeps
| Place | What it holds, as before | What is new there |
|---|---|---|
| A page's filter (a dashboard, a slide's page filters, Chargeback, Projects, People, the Ops blocks) | search, figures, largest first, Clear, Done, at once; on a phone its sheet | Escape gives its button the focus (the audit's part 6, number 3) |
| Add a filter | the filters not shown yet | none: Escape shuts it since EN2 (checked) |
| The Data Factory's grid, a column's filter | the same list already (`PORTAL.kpiHost.pop`), its two ends for a figure or a month | none |
| A chart's funnel: a chart's tile and a living block's | "Filters: …", the columns with how many are ticked, the way back, Take every filter off, several in one go | search, figures, Clear, Done; the search and the scroll stay |
| "A new chart" and "Change a KPI" | the field "Choose what to filter on" / "Add another filter on…", a chip a value with its cross, several filters one after another | the list under the field, figures, Clear; the search only above eight values (it always stood); "Done, add another filter" is Done |
| The right panel: Filters of its own | a row a column with what is chosen, several in one go | search above 8 (it was 12), figures, Clear, Done |
| The right panel: Left out | a row a column that leaves values out | the same; its figures under the chart's filters |
| The right panel: Lit, Columns, Other measures | several in one go | the same list with Clear and Done; no figure (a column or a measure has none; Lit: see the calls) |
| A table's column (`tfMenu`) | everything | not touched: the data build's |
| A downloaded file's page filters (`viewer.js`) | its own drawing | not touched: "Keep files apart" (observation 271) |

## How a table's column would ask it (for the data build)
`PORTAL.ticks.open(o)`, `templates/ticks.js`, described at its top. It needs no KPI engine, so the canvas can call it. For a downloaded file's tables add
`"ticks.js"` after `"menu.js"` in `PARTS` of `engine/build/slice.py` and its line in `viewer-src` of `templates/shell.html`.
```js
PORTAL.ticks.open({ by: key, host: root, label: "Filter: " + name, many: "values", own: true,
  list: vals.map(function (v) { return [v.t, v.n, v.say || v.t || "(Empty)"]; }),       // key, how many, words
  on: function (t) { return !!tick[t]; }, toggle: function (t) { ...; o.done(filters); }, clear: function () { ... },   // each acts at once
  above: [{ t: "A → Z", fn: ... }, { t: "Z → A", fn: ... }, null, { id: "cv-tf-all", t: "Select all", stay: true, role: "menuitemcheckbox", on: all, fn: ... }],
  below: [conditionsNode] });                                                             // a line of PORTAL.menu.row, or a node of its own
```
A table that draws itself again at a tick and takes its key away hands one object as `keep` each time and opens the list again (`again: true`), as a
chart's funnel does (`headdraw.js`, `FLAT`). When it asks, take `TICKS_LATER` out of `tests/test_core_engine.py` (a check says so).

## Calls made, for the owner to confirm
1. **The figure beside a value is how many lines it has**, as in a page's filter, not the chart's own measure: it is there for every chart, also one of
   an average or a formula, and it is the same number in all four places.
2. **A value no line has under the chart's other filters is not offered**, and the largest stands first, both as in a page's filter. Before, a chart's
   lists held every value by the alphabet. A value already ticked always stays.
3. **Lit has no figure beside its values**: it lights marks whose figures the chart shows; it is no filter.
4. **Escape with words in the search clears the words first**, a second one shuts the list (the app's one rule for Escape).

## Where the code is
- `templates/ticks.js` (new): `PORTAL.ticks` (`box`, `open`, `MANY`), in the script `shell-menu`. Its look: `.pop` in `styles/portal.css` as it was, `.tks` there and
  in `shell.css` for the editing screen.
- `views/lib/kpihost.js`: `pop` asks `PORTAL.ticks.box` (its body moved out). `views/lib/widgets/options.js`: `offers` (the values and their figures), `fopen`
  ("A new chart"). `views/lib/widgets/headdraw.js`: the funnel. `editor/drawing.js`: `chMenuRow`'s several-at-once.
- Deleted: the list of "A new chart" (its search, rows and "Done, add another filter"), the funnel's ticked lines, the right panel's ticked menu, the styles
  `.wg-fbox`, `.wg-opts`, and two listeners for Escape (`kpihost.js`, `explore.js`).
- The guard: `tests/test_core_engine.py` (`TICK_LIST`), `tests/test_ticks.py`, `tools/check-ticks.mjs`.

## Lines changed in the data build's files
None.

## Checks
- **Its own block "EN5"** (`tools/check-served.js`, named in `tools/walk-app.json`), at 1440, 1024 (touch) and 390, light and dark, French at 1024: 56 checks on
  `.test/index.html`, 56 on `site/index.html`. On main's built page every list but the page's filter fails, and that one's Escape at 1440. At 390 the
  right panel is not walked: a phone has the same row in its sheet.
- **The neighbours on `.test/index.html`**, each alone, counts of checks passed: the filters of the whole page 94, One head on Projects and People 7, A chart on a slide 7, A new chart from any
  source 11, Charts on a slide stay live 10, One tile and its controls 14, Ideas on a tile 32, The design options of every living block (LO1, FT1), More
  living blocks wave 3 11, The standard tiles get the chart head (FT2) 11, One right-pane builder (OL1) 13, OL1b 9, One single logic 10, OL-3c 15, One grid
  11, A data source's own page 19, The page of a source of the portal's own 23, Observation 457 21, Observation 451 15, A column's card 15, No
  reload after a save 10, The small mends of volume 18, EN2 38; and two pieces of the walk without a heading of their own (the window that adds a
  KPI; the tools and filters of 4 December).
- **LO1 failed once in "Colours" while three blocks ran at a time**, before a member list was filled; it passes by itself, as on main.
- **Brought to the step** (the owner's decision changes what they read): these tick a value in the one list (`.tks`, `#ed-menu .opt`) where they ticked in the
  old ones: the KPIs, A chart on a slide, A new chart from any source, Charts on a slide stay live, LO1 with FT1, FT2, OL1, OL1b. What they expect is the same.
- **In Node**: `tools/check-ticks.mjs` 18 (new), and `check-menu`, `check-away`, `check-headdraw`, `check-core`, `check-register`, `check-help`, `check-grid`,
  `check-sources`, `check-bringin`, `check-datarules`, `check-canvas`, `check-deckfile`, `check-fileplay`, `check-said`, `check-store`, `check-workspace`: all pass.
  `python3 tools/tokens.py --check` passes.
- **The whole unit suite**: 686 tests, two failures. `tests.test_budgets` is main's own (`dash.addBlock`: `cube0` and `sums` 18 over 16; no ceiling was
  touched). `tests.test_cells` was this step's: `tools/check-cells.mjs` reads `kpihost.js` by itself, without the list; mended (`pop` asks `PORTAL.ticks` as it is
  called) and run again. After the last merge of main (DH3): the tests of the list, the cells, the menu, the guard, the rules, the slice and the split,
  every `tools/check-*.mjs`, and on `site/index.html` the neighbours `tools/walk-app.json` names.
- **The page before the first screen**: 6,541.5 KB of 6,600 (main 6,539.5).
- **Looked at**: every place at 1440, 1024 and 390, light and dark, beside the mock.

## Not done
- **A table's column**: the data build's (above). **The four Ops blocks' own Escape listeners** (`chrkpi.js`, `projectkpi.js`, `incidentkpi.js`, `support.js`) stay: those files are deleted in the cleanup.
- **`CLAUDE.md`** does not name `PORTAL.ticks` among the central components: that file changes only on the owner's word. Proposed: "a list of values to
  tick through `PORTAL.ticks`".
