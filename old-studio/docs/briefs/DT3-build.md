# DT3, the build record: Dashboards and Data in the theme (observation 430)

Step 3 of 5 of `docs/briefs/DT.md`. Branch `claude/s17-DT3`, 22 December 2026, decisions 5320 to 5332
(`docs/adr/5320-a-design-theme-dresses-dashboards-and-data.md`; 5333 to 5339 are not used).

## What a person sees
- **A theme's editing screen** has five sections in its rail: Basics, Slides, Hero, **Dashboards**, **Data**. On a phone the row shows the
  name of the section in hand and the icons of the others.
- **Dashboards**: in the middle a live sample of a dashboard in the theme (three figures, a chart of columns, a ranked list). In the
  right panel the card Basics ("Follow Basics" / "Set its own"), then Chart colour, Titles and figures, Title font, Reading font, and
  Tile corners, Lines, Shadows.
- **Data**: in the middle a live table and a ranked list. In the panel the card Basics, then Header (Tinted / Plain), Header tint,
  Figures (In colour / As the text), Figure colour, Row lines (Shown / Hidden).
- **Following Basics**, a dashboard takes the Brand colour with its shades and the two fonts; a table's header is tinted with the Brand
  colour, its figures stand in the theme's colour, lines stand between its rows. A row changed while the section follows makes it set its
  own, and the top line says so. "Set its own" changes nothing by itself.
- **Basics' overview** shows, under the slides' pages and the band, a tile with bars and a table. They change with the Brand colour.
- **A dashboard's theme** is chosen on its editing screen, card Dashboard, row Theme: the one dropdown of themes, "House" first (the
  app's own look), then the default theme and the others, each drawn tiny, "Manage themes…" last (it leaves the dashboard's screen as
  Done does and opens Settings > Design themes). The cards of themes that stood under the row are gone.
- **A dashboard that wears a theme** changes its tiles, charts, figures and tables together. One that wears none is as the app draws it.
  The app's frame keeps the Madav house theme.
- **Settings > Brand colour** says under it: "The colour of the application. A design theme's colours never change it."

## How it is kept
- Following keeps nothing. "Set its own" keeps `dash` or `data` beside the theme's values, as `basics` is (the form:
  `docs/canvas-contract.md`, "Dashboards and Data").
- Once per browser (`portal.dlooks`): a theme that a kept dashboard wears is marked so that the dashboard looks as it did. Its Data sets
  its own with the plain table (no tint, figures as the text, lines). Where its slides set their own since DT1, its Dashboards sets its
  own with what the slides wear. A theme no dashboard wears follows; so does every new theme.
- A dashboard still keeps only which theme it wears (`th` on its view). What it is drawn with is worked out each time by `PORTAL.dlook`.

## Where the code is
- `templates/views/lib/widgets/dlook.js`: `wear(slides, values, o)`, `dash`, `data`; a table's values in `of` (`L.data`) and `vars`
  (`--dt-head`, `--dt-fig`, `--dt-line`, and `--dt-ink-l` / `--dt-ink-d`).
- `templates/styles/portal.css`: the rules at the sheet's end (`:where(.wg-worn)` for `.tbl`, `.wg-pv`, `.gd-t`, `.rk .val`).
- `templates/shell/slides.js`: `slDash` (`PORTAL.shell.slides.dwear`); `slFiles` and `slFileThemes` carry `dwear` in a file of the whole
  portal. `templates/views/lib/widgets/kpi.js`: `wearOf` asks `dwear`.
- `templates/shell/themes.js`: `dlooksFirst`, `PORTAL.shell.hero.worn`, `dash` and `data` in `coSend` and `coTake`.
- `templates/shell/templates.js`: `thDrop`'s option `house`. `templates/editor/dashpanel.js`: `dWearDrop` (the row Theme).
  `templates/editor/ends.js`: `themeTiles` without House (a slide's cards).
- `templates/editor/sections.js`: `sectList`, `onOv`, `dashFollows`, `dashNow`, `dataNow`, `dataTheme`, `sectApart`, `sectJoin`,
  `sectPut`, `sectLook`, `sectSections`, `sectCtx`, `sampleHost`, `ovDash`, `ovData`, `ovPieces`. Hooks in `head.js` (`snap`, `restore`,
  `sectClean`, the section opened), `panel.js`, `screen.js`, `drawing.js`, `steps.js`, `gestures.js`.
- `functions/api/store.js`: `dash`, `data` (strict copies). `templates/shell.css`: the row of five, the sample's host, the dropdown in
  the pane. `templates/shell/languages.js`: French and Spanish.

## Checks
- The walk block "DT3: a design theme's Dashboards and Data" (`tools/check-served.js`, in `tools/walk-app.json` too), at 1440 by 900,
  1024 by 1366 (touch) and 390 by 844, light and dark, on the test page and on the app's page. On the app's page the dashboard is the
  walk's empty one, so a figure, a chart and a table are read on the test page only.
- `tools/check-dlook.mjs` (35 checks), `tools/check-store.mjs` (the two cleaners against the page's).
- Brought to the step, the app's behaviour kept: the blocks DT1 and DT2 (five sections), U8 and AF-G (the dropdown where the cards were);
  `tests/test_dlook.py` (the theme's sections are the one part of the screen that names the rule); `tests/test_core_engine.py`
  (`sectSections()` in `SECTIONS`).

## What DT4 needs
- **The band of a dashboard's file**: `PORTAL.shell.hero.worn(th)` gives the band of the theme a dashboard wears, with what it wears
  (`{ id, band, given, wear, deep, brand }`; none, or a theme removed since: the default theme's). `bandHtml(name, kind)` in
  `templates/shell/views.js` still reads the home's block (`fp-data`); it needs the dashboard's `th` (the engine's `wear().key`, or the
  kept view's `th`) and that promise's band and `given` in the place of `D.hero` and `FL.given(D, ...)`.
- A dashboard's file already carries the theme's Dashboards and Data: `board.wear()` hands the holder's values and the viewer lays every
  one of them on the grid. Nothing to do there.
- A file of the whole portal carries `dwear` per theme (`fp-data`, `themes`); the band of each theme is not in it yet.

## Known, left as it is
- **A dashboard's page shows no band**, as before (the owner, 22 December 2026, asked by the coordinator: "No band on dashboards"); so
  "changes its band" shows nowhere on screen until DT4 gives the file its band.
- A figure colour of one's own is one colour for the light and the dark face; "Theme colour" follows the face.
- The text tiles of a dashboard (drawn by the canvas) keep the house's colours for a colour named by the theme, as before this step.
- The data grid (`.gd-t`) has its three rules, read wherever it stands inside a holder that wears a theme. Whether a data source's own
  page can wear a theme was not looked at: none of the Data Factory's files was changed and no page of it was walked here.
- Not tried: a newer example delivered to a browser after the once-per-browser pass (if it writes the example theme's values again,
  that theme follows Basics from then on).
- `themeTiles` (a slide's theme cards) and `slThemeRow` are still there for the engines' step.
- The manual has no entry on design themes yet (`tests/help_steps.json`, `DT3T`: with step DT5).
- Sections are still a list in `sectList()`; DT5 reads them from the core engine's table.
