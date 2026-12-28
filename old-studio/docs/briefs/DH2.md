# DH2: Make a dashboard off a data source's page; the rows' size and the look's Undo in the right pane (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The owner's
observation D-26 and his answers (`docs/handoff-data.md`, "the rows' size off the page; Make a dashboard off a data
source's page (D-26)" with what his picture's two marks show, and "D-26, the owner's answer"). A small step, on Opus.
Read first `CLAUDE.md`, `AGENTS.md` (your role: worker), `.claude/rules/data-page.md` (DA3d1's Make a dashboard, DA3e
the column's card, DA4e1 a look, DH1 the head), `.claude/rules/data.md`, `.claude/rules/everywhere.md`,
`.claude/rules/checks.md`; `docs/briefs/DA.md` ("How a worker works with the coordinator"). Decisions 9280 to 9287.

## The owner's words this step carries out

- 23 December 2026: "Section highlighted in blue. No need to have the size icons on the page. This can be in the right
  pane. Also, I'm thinking of removing the dashboard icon. Let's keep data source as data source. It's a little
  confusing to create a dashboard from a data source."
- "How far does Make a dashboard go - a & B": off the page's tools and off the line under the title, its code deleted;
  out of the column's card too. "Undo and Redo of the table's look - a": they go into the right pane with the size
  icons; the whole bar leaves the page.

## What the owner sees after DH2

- A data source's page has no Make a dashboard: no tile `#ds-make` in the tools; the line under the title still says
  "No dashboard draws on this yet." but holds no link (`#ds-none-make` gone); a column's card's Make a chart, "Place
  on…", no longer offers a new dashboard (an existing dashboard and a slide stay as places, exactly as they are).
  A dashboard is still started on the dashboards' side ("From your data", steps DA3d2 and DA3d3): nothing there
  changes, and what that side asks of the shell stays.
- The bar at the right over the table is gone: the rail of the rows' size (`#ds-rows`: Compact, Normal, Tall) and
  Undo and Redo of the table's look (`#ds-look-undo`, `#ds-look-redo`) stand in the right pane, in the column's
  card's section Look (the one side panel, `PORTAL.panel.build`; keep the ids), under Hide, Fit and Hold. They act
  as today (one line of `PORTAL.history` for the visit; `pgLook`). `#ds-hidden` ("N columns hidden") stays where it
  is. Ctrl+Z and Ctrl+Y for the look, where they work today, keep working.
- On a phone the same: the card's Look section holds them.

## Added before the start (the owner, 23 December 2026, D-28): Edit the data reads "Edit", with a pencil

"Just rename text as \"edit,\" or maybe change that with a pencil icon." So the button `#ds-figures` shows a pencil
(`PORTAL.icons`, the house's pencil, in the place of the small table) and the one word **Edit** (French Modifier,
Spanish Editar); its name for a screen reader and its hover stay "Edit the data"; greyed it says its reason as today;
while editing it wears the pressed look as today. Every check and Help entry that reads the words "Edit the data" on
the button is brought up to date (the Help may still call the act "Edit the data").

## What to build, and where

1. `templates/views/data.js`: the tools row (`mk`, `ds-make`, `ds-none-make`), the look's bar (`look…`, `#ds-rows`,
   the two buttons) and the column's card (`cardPaint`: the section Look; Make a chart's Place on…). The targets of
   Place on… come from `PORTAL.sendto.targets`: the data source's page leaves the new dashboard out where it asks
   (the place says what it wants; no test of a surface inside `sendto`).
2. **Delete what nothing else asks** (the owner: its code deleted): find every caller of the shell's act behind the
   tile (`PORTAL.shell.pages.dash`, `pgDash` in `templates/shell/documents.js`) and of `rec.make` / `rec.none`'s
   link; delete only what the dashboards' side and the column card's remaining places do not ask; words no longer
   said leave `templates/shell/languages.js`; say in your report what was deleted and what stayed with who asks it.
3. The Help (`templates/help/manual.json`: the entries that say Make a dashboard on a data source's page or the
   rows' size icons; then `node tools/make-guide.mjs`), `tests/help_steps.json`.
4. **Three walk blocks that fail on `main` and read a data source's page or the list, found by section 17's
   coordinator on the test page (a887a15 and later), each alone**: "Your data sources, a place to act on data" (U17:
   on a phone, dark, French, "... the Data Factory's page of a source says Utilisée sur (step DA3b3), nothing scrolls
   sideways"); "Older sources" (DM3: "... lists it under Older sources with Open, Bring back and Remove in its three
   dots ..." and "Remove asks a second click ..."); "The mock compared, section 16 closed" (S18: "a data source's
   page names a dashboard of one's own once, as a link under Used on ..."). Run each once on `main` as it stands,
   find the cause, and mend it where it lives: a fault of the app in the app, a check out of date brought to what the
   app does with the step that changed it named. If one is not the data build's, report it with what you found.

## What not to do

- The dashboards' side is not touched: the start window, "From your data", `brOpen`.
- No new card, panel or window; no row of Admin Control; the grid's rules and `PORTAL.sources.look` unchanged.
- Not `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.
- Section 17's EN steps change menu, window, rename and message lines in `templates/views/data.js`: merge `main`
  often; keep their change in a conflict.

## Checks

- The unit tests (all), `python3 tools/tokens.py --check`, `node tools/check-sources.mjs`, `node tools/check-grid.mjs`,
  `node tools/check-help.mjs`, `node tools/perf/budget.js` (the `data.look*` steps unchanged),
  `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`.
- With `node tools/check-block.js`, each once: the walk's blocks of DA3d1, DA3e, DA4e1, DH1, DA3a, DA3d3 and the
  three of point 4; mend every block that reads `#ds-make`, `#ds-none-make` or finds the rail and the two buttons on
  the page (they are in the card now; name this step); add a block "DH2: no Make a dashboard on a data source's page;
  the rows' size and Undo in the right pane" (light, dark, 390).

## Done when

The pull request from `claude/da-dh2` into `main` is open (not a draft), mergeable, the rules written (one line each
in `.claude/rules/data-page.md`, in full in `docs/reference/data-page.md`; older lines that say the tile, the link or
the bar brought up to date), the decisions numbered, and you have reported to the coordinator as the opening message
says, with what was deleted and what stayed, and the cause of each of the three blocks. Do not merge.
