# DH1: a data source's page head made plain (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The owner's
observation D-22 (`docs/handoff-data.md`, "a data source's page head made plain (D-22)", with what his picture's three
marks show) and his answers ("The owner's answers to D-22, D-23 and D-24": rows 6, 7 and 8). A small step, on Opus.
Read first `CLAUDE.md`, `AGENTS.md` (your role: worker), `.claude/rules/data-page.md`, `.claude/rules/data.md` ("Checks
on a data source"), `.claude/rules/ui.md`, `.claude/rules/everywhere.md`, `.claude/rules/checks.md`; `docs/briefs/DA.md`
("How a worker works with the coordinator"). Decisions 9262 to 9267 (`docs/adr/index.md`: extend the data build's line
of the block 9200 to 9399).

## The owner's words this step carries out

- 22 December 2026, on a picture of a file's data source (a draft): "Remove that text in the red box. Move the title as
  shown below, like the dashboard and slides page, and move checks as an icon next to Edit the Data."
- 23 December 2026, to the three questions: "go with your recommendation." So: the facts move behind one small "About"
  icon beside Checks; the state's line and "Edited by hand" leave the head, the reason shows on Edit the data when it is
  greyed; the Checks icon wears an amber dot with the count when checks found something.

## What the owner sees after DH1

- Under the top bar, at the left of the page's own row: the data source's name, as a dashboard's and a presentation's
  title stands on their pages (the same size, font and place; read how `templates/views/sheet.js` and the shell draw a
  dashboard's title row and use the same component and classes, never a look of its own). The top bar no longer shows
  the name beside the back and forward arrows.
- No line of facts under the bar: `#ds-meta` ("<file> · 93,781 rows · 24 columns · loaded … · 7 figures … · by month")
  and the state's line `#ds-state` with `#ds-edited` are not drawn in the head.
- In the row of tools, just left of Edit the data: **Checks** as an icon tile (the page's own tile: the same maker as
  the row's other icon tiles, its name on hover and for a screen reader "Checks"); it opens the card Checks as the chip
  did (`aria-pressed` as today). When the kept checks found something it wears an amber dot with the count (the count
  `PORTAL.datarules.health` gives; the colour the theme's warning step; never colour alone: the count is a number and
  the tile's title says the words of `PORTAL.datarules.head`).
- Beside Checks, one small icon tile **About** (an "i" in a circle; `PORTAL.icons`): it opens in the one side panel
  (`PORTAL.shell.dock("ds-card")`, `PORTAL.panel.build`) a card "About this data source" with the facts as rows of
  values: the file (the newest file's name), rows, columns, loaded, what it holds (figures, how many averaged,
  groupings, by month), the watch where there is one, the state (Draft or in use, `stateSaid`'s words) and "Edited by
  hand: …" where there is one. The same values the head said, from `PORTAL.sources.record` as it is: no second
  wording, nothing new kept. A second click, Escape, a click elsewhere or leaving shut it, as the column's card.
- Edit the data greyed (a source in use) says its reason on hover and on a tap, as today (`pgEditable`'s `why`): check
  it does, on a phone too, since the state's line no longer says it.
- Unchanged: "No dashboard draws on this yet. Make a dashboard" (`#ds-none`) and "Used on …" stay where they are; the
  lines Your columns, Linked, Renamed; "Back to <the dashboard>" (`#ds-back`); the said line (`#ds-said`); a source of
  the portal's own gets the same head (its title, About with its facts, no Checks where it has none today).

## What to build, and where

1. `templates/views/data.js`: the head (about lines 85 to 125: `ds-head`, `ds-meta`, `state`, `health`) and the chip's
   maker (about line 261 to 331: `#ds-health`, `chkOff`); the row of tools. Keep the ids `ds-health` (now the tile) and
   add `ds-about`; `ds-meta`, `ds-state`, `ds-edited` become rows of the About card (keep the ids on the rows' values
   so the walk reads them there).
2. The title: where the bar's plan for the kind `data` draws the name today (the shell, `templates/shell/`; the bar's
   plan `PORTAL.barplan`), and where a dashboard's page draws its own; one way for all three kinds.
3. The home's tile, the bell and `PORTAL.sources.record` are not changed: the facts are still made there.
4. Words in the three languages (the app's words), the Help's entry of a data source's page where it names the line or
   the chip (`templates/help/manual.json`, then `node tools/make-guide.mjs`), a line in `tests/help_steps.json`.

## What not to do

- Nothing deleted from the codebase beyond the head's two lines as elements: the facts, the state and the edits stay
  values and are said in the About card.
- No change to the grid, the sheet, the checks' rules, the store. No row of Admin Control.
- Not `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.
- Section 17's steps EN2 (one menu), EN4 (names through `PORTAL.inplace`), EN6 (one window) and EN9 (one message) are
  changing, in `templates/views/data.js` and `templates/shell/`, only the lines that build a menu, a window, a rename
  or a message: merge `main` often; a conflict there is yours to merge, keeping their change; do not build a menu, a
  window or a message of your own (use what `main` has that day).

## Checks

- The unit tests (all), `python3 tools/tokens.py --check`, `node tools/check-sources.mjs`, `node tools/check-grid.mjs`,
  `node tools/check-datarules.mjs`, `node tools/check-barplan.mjs`, `node tools/check-help.mjs`,
  `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`.
- With `node tools/check-block.js`, each once: the walk's blocks of DA3a, DA3c1, DA3c2, DA4c1, DA5a, DA5b, DA4h and
  the phone's half of each that reads the head; mend every block that reads `#ds-meta`, `#ds-state`, `#ds-edited` or
  the chip (they read them in the About card now, and name this step); add a block "DH1: a data source's head made
  plain" (the title in the page's row and not in the bar; no line of facts; Checks and About as tiles left of Edit the
  data; the dot and its count after a check finds something; About's rows equal the record's values; light, dark, 390).
- Screens: the page in light, dark and at 390 px, a draft and a source in use, with and without something found.

## Done when

The pull request from `claude/da-dh1` into `main` is open (not a draft), mergeable, the rules written (one line each in
`.claude/rules/data-page.md`, in full in `docs/reference/data-page.md`; where an older line says the head's line or
the chip, bring it up to date), the decisions numbered, and you have reported to the coordinator as the opening
message says. Do not merge.
