# TH-A, the build record: no section's values reach another (observations 463 and 472)

Section 17, part 10. Branch `claude/s17-TH-A`, 22 December 2026, decisions 5480 to 5486
(`docs/adr/5480-no-sections-values-reach-another.md`; 5487 to 5489 are not used).

## What a person sees
- **Slides and dashboards never change each other.** A colour set by hand among the slides' Colours (Small coloured text, Titles and
  figures, Dark ground) and the slides' tile corners, lines and shadows act on the slides alone. A dashboard and its tables that follow
  Basics take the Brand colour, the shade worked out from it, and the two fonts.
- **Dashboards > Titles and figures** shows the colour the figures are really drawn in. "Set its own" no longer copies the slides' blue.
- **Data** has four more rows: **Total colour** (after Figure colour; until chosen it follows the figure colour), **Bar colour** (the
  bars of a ranked list; until chosen the Brand colour), **Title font** and **Reading font** (until chosen Basics'). Nothing set in
  Dashboards changes a table's figures, Total, bars or fonts any more. The column Change keeps its two meaning colours.
- The sample in Dashboards holds the figures and a chart, no ranked list: the list is Data's and stands in Data's sample.

## What looks different for an existing theme
Nothing kept is rewritten. A theme with nothing set by hand looks as it did. Otherwise, on the dashboards that wear the theme:
1. **Small coloured text set by hand on the slides** (Brenvo's blue): figures, and a table's or list's figures and Total, that follow
   turn from that colour to the shade of the Brand colour (Brenvo: green), in light. In the dark they were the Brand colour already.
2. **Tile corners, lines or shadows set on the slides**: dashboards that follow go back to the app's own tile (corner 9, a line, a
   shadow). To have the slides' there too, set them in Dashboards.
3. **Dashboards that set their own colour or fonts**: tables, pivots and ranked lists no longer take them. Their bars turn to Basics'
   Brand colour, their Total to the figure colour (Basics' where figures are "As the text"), their titles and words to Basics' fonts,
   until Data has its own. This also holds for a theme that step DT3 marked "Set its own" by itself (its slides had set their own).
4. **"Set its own" chosen on Dashboards before this step** with a blue copied from the slides: that blue is kept, since it cannot be told
   from one chosen on purpose. The row now says "Set by hand" and shows it; its default, or Follow Basics, gives the green back.

## Calls made, for the owner to confirm
- **5484**: with Figures "As the text" the Total stays in Basics' colour (as every Total in the app), not in the text's: so a theme's
  plain tables look as they did.
- **5485**: a tile's corner, line and shadow stay Dashboards' on every tile, also round a table or a list. The title of a table's tile
  takes Data's Title font.
- **5486**: the ranked list is out of Dashboards' sample.
- **5482**: a figure colour set by hand in Dashboards shows in light only; in the dark figures take the chart colour, as before this
  step. The row says so on hover.
- A chart of horizontal bars on a dashboard IS the ranked list, so it takes Data's Bar colour, not Dashboards' Chart colour.

## Where the code is
- `templates/views/lib/widgets/dlook.js`: `basics` (new, the one rule of what Basics say), `wear`, `data`, `of`, `vars`.
- `templates/editor/sections.js`: `basicsLook`, `dashFollows`, `dataTheme`, `dataTot`, `dashInk`, Data's rows, `basFont`, `ovDash`;
  `shadesKept` is gone.
- `templates/styles/portal.css`: the holder's `--wd-…` and one rule for a tile that holds a table or a list; `.tbl .b`, `.wg-rctotal b`
  and a pivot's Total read `--dt-tot`.
- `functions/api/store.js` (`data`, the strict copy), `templates/shell/languages.js` (French and Spanish).
- None of the data build's files and none of TH-D's was changed.

## Checks
- The walk block "TH-A: no section's values reach another" (`tools/check-served.js`, in `tools/walk-app.json` too), at 1440 by 900, 1024 by
  1366 (touch) and 390 by 844, light and dark: 60 checks on the test page, 54 on the app's page (there the dashboard is the walk's empty
  one, so its charts and tables are read on the test page only). It holds a theme with the slides' colours, corners, lines and shadows set
  by hand beside a twin with nothing set by hand (their dashboards and tables are the same), then changes Slides, Dashboards and Data in
  turn and reads the other two, a dashboard that wears the theme after a fresh page, and a tile's own colour.
- Its neighbours pass: DT1, DT3, DT4 and DT5 on both pages; DT2, U8 and AF-G on the test page. DT3's block was brought to Data's nine
  rows and to Dashboards' sample without the list.
- `tools/check-dlook.mjs` (four checks more), `check-store`, `check-core`, `check-register`, `check-cards`, `check-filelook`;
  `tools/tokens.py --check`.
- Unit tests: the 60 files of `tests/` that read a changed file. All pass but `tests.test_budgets`: its suite ran
  into this session's time limit, so its scripts were run by themselves (`tools/perf/budget.js`, `still.js`, `late-check.js quick`): only
  `dash.addBlock` is over its ceiling, as known on main. `tests.test_split` failed
  once under load and passed when run again alone (known as flaky; it failed on main too when tried).
- The manual's entry "Design a theme in one place" still says what happens; no entry was added.

## Not done, not checked
- 464 (Basics reaching the hero and the app), 466, 467, 469 to 471, 473 to 475: not part of this step.
- The full walk was not run. Tables drawn by hand on a dashboard take Data's fonts by the same rule, but keep the app's colours, as
  before; they were not walked with a theme here. A browser without the stylesheet selector `:has()` (before 2023) shows the bars and
  fonts of a table's tile as Dashboards has them.
- A data source's own page wears no theme, so nothing changes there.
