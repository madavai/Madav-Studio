# FC1, the build record: the card that builds a formula by clicks, on a slide's table and a dashboard's table

A piece of section 17, built after the data build's steps DA4b (#666), DA4b2 (#683) and DA4c1 (#684). Branch `claude/s17-FC1`,
22 December 2026, decisions 5430 to 5439 (`docs/adr/5430-one-card-builds-a-formula-on-every-table.md`,
`docs/adr/5437-build-a-formula-is-a-card-of-its-own-on-a-table.md`).

## What a person sees
- **A table chosen on a slide** has one more card in the right pane, right under Formula (the field a formula is typed in): **Build a
  formula**. With a cell in use it asks "What should this cell show?" and offers thirteen picks in plain words in five groups: Add up,
  Average, Count, Smallest, Largest, Round a figure; If … then; Join words, A part of words; Today, Days between, Month of; Look at
  another cell.
- **A pick asks its parts one at a time.** For Add up the row "The cells" reads "Click or drag in the table…": a drag over B2 to B4 in
  the table names them. While the drag passes, the cells wear a dashed edge; the cell in use (B5) stays where it is and nothing is typed
  in the cells pressed. The card then says "Adds up B2 to B4", the row reads "B2:B4 · 120, 95, 140", the result shows ("Result 355")
  and the cells named are outlined on the table in colour. A part can also be typed (the row "… or type it", only while the part waits).
- **Put it in the cell** writes the formula (`=SUM(B2:B4)`): the cell shows 355, the card Formula shows the formula. One step of Undo.
- **A cell that already holds such a formula** opens the card filled in, in plain words, each part a small coloured chip; a chip pressed
  and picked again in the table changes the formula at once (one step of Undo). A formula typed by hand is said so: "This cell holds a
  formula typed by hand. Change it in the card Formula, or pick what the cell should show instead."
- **Every function** opens the list of the engine's 57 names with what each does; one clicked begins in the card Formula's field.
- **A dashboard's own table** (a table tile in hand on a dashboard's editing screen) has the same card in the same place, working the
  same way; the formula is kept with the tile and taken back by the dashboard's one Undo.
- **Settings > Admin Control** has one more row, "Build a formula" (under Look and words): a switch on Dashboard, on Slides and on Data
  Factory, all on. Switched off on a surface, the card is not shown there; the formulas it made stay in their cells, are worked out and
  can still be typed (the card Formula on a table, the bar over a sheet).
- **In the Data Factory** the sheet looks and works as before while the switch is on: its card Formula is the same card, from the same
  file now. Switched off there, the card, the bar's button "Build a formula" and the menu's row "Formula…" go at once; the panel's other
  cards and the bar stay.
- **French and Spanish**: the card's name (Construire une formule, Crear una fórmula), its question, its picks, the part that waits
  ("Cliquez ou faites glisser dans le tableau…", "Haga clic o arrastre en la tabla…"), the sentence and the button. Cells' names and
  figures stay as they are.
- **On a phone** the pane stands under the slide, the table above it: a part is picked by a tap on a cell, or typed.
- **The Help**: the entry "Build a formula by clicking" says in its last step that a table on a slide or a dashboard has the same card.

## Where the code is
- `templates/fcard.js` (new): `PORTAL.fcard(host)`, the card: `fcSec` and its state as they stood in `templates/views/data.js`, asking a
  host of five things (`cur`, `ask`, `shows` with `would`, `put`, `paint`) and the names a place gives (`id`, `key`, `sec`, `title`, `on`,
  `follows`, `type`). Read by the page after `cells.js` (`templates/shell.html`, the script `shell-fcard`); never in a downloaded file.
- `templates/views/data.js`: the card's code is gone from it; the sheet's host `FCD` stands where it stood, and the nine lines that
  called `fcLoad`, `fcShow`, `fcSec`, `fcGet`, `fcCtxSet` or read `FC` call `FCD`; `fcOn()` and one listener of `portal:core` under it,
  asked where the card is put in the panel, by the bar's button (`fxBar`) and by the menu's row Formula…. Nothing else of the file is
  changed.
- `templates/editor/tabletools.js`: `tbFc` (the table's host), `tbFmIn` (what is typed stands in a cell: taken out of `tbFmSet` so the
  result before it is put reads the same rule), the card in `tbSecs` after `tfm`, two lines of `tbGet` and `tbSet` (the keys `tb.fc.…`).
- `templates/editor/gestures.js`: `cellsStart` and the pointer's move and release know the gesture `ask` (three short parts).
- `templates/editor/tables.js`: `tbLay` asks the card for the cells to light, draws them (`ed-tlit`) and the cells being named
  (`ed-task`), lets a waiting click go when no table is chosen.
- `templates/views/lib/widgets/cards.js`: `tfc` in the row `table` after `tfm`; `CARD.tfc = "fcard"`. `templates/editor/pane.js` is not
  changed.
- `templates/register.json`: the row `fcard` of `core.rows` (after `lvs`; `slides`, `dashboards` and `data` all `on`, no `offAt`, no
  `tool`) and its two descriptions `deck:fcard`, `dash:fcard` (before `deck:places`). `templates/core.js` and `templates/formula.js`
  are not changed. `tools/check-core.mjs`: the rows that stand on Data now name `fcard`, and one check of its three switches.
- `templates/shell.css`: two lines (`.ed-tlit`, `.ed-task`, the cursor while a part waits), the theme's steps only.
- `templates/shell/languages.js`: three sentences (the table's words) in French and Spanish. `templates/help/manual.json`: one entry's
  last step and its `also`.

## The owner's two choices (asked through the coordinator, about 08:08 UTC)
- The card on a slide's and a dashboard's table: **"Own card: Build a formula"** (a card of its own right under Formula).
- Its switch in the column Data Factory: **"Yes, a switch there too"**: the row `fcard` is on on all three; the sheet's card, its bar
  button and its menu row ask it. Read in `docs/handoff.md` and `docs/observations.md` on main (#708); no message reached this session.

## Calls made while building, for the owner to confirm
1. **The cells a formula names are outlined on a slide's table** while the card holds that formula (as the sheet lights them). On a
   slide nothing was lit before; with the switch off nothing is.
2. **Every function begins the formula in the card Formula's field** on a table (on the sheet: in the bar over it).
3. **The Help**: one sentence in the data build's entry "Build a formula by clicking" rather than a second entry of the same steps.
4. **The row's Spanish name is "Crear una fórmula"**, the words the app already had for the sheet's button (the coordinator was first
   written "Construir una fórmula").
5. **The row carries two descriptions in the register**, `deck:fcard` and `dash:fcard` (rule RG1: every capability built carries its
   description); the coordinator was first written `caps: []`.
6. **Switched off on Data Factory while the sheet's panel is open**, the card's section is hidden in place (the panel is not built
   again), and a part that waited for a click waits no longer.
7. **The list Every function is made when it is first shown**, not with the panel (on the sheet too): the 57 buttons were built with
   every pane of a table, which made a slide's pane slower for nothing; what a person sees is the same.

## What was checked
See the message to the coordinator for each check's result on the head commit. In short: both builds; the tokens; `check-core`,
`check-register`, `check-cards`, `check-canvas`, `check-cells`, `check-help`; the unit tests; the walk's block "FC1" on the test page and
on the app's own page (`tools/walk-app.json`); its neighbours (the data build's "Formulas by clicking" and "DA4b2", unchanged; a slide's
table: S13a, S13c, N15c; a dashboard's table: U3b, U3c; Admin Control OL0; the one pane OL1; the panel's words S4); screenshots in
light, dark and at a phone's width.

## Found beside the step
- The walk's block "A table's formulas (plan step N15c" reads what was kept 420 ms after a change and then clicks a cell: a save that
  comes late keeps the cell's formula text in place of its saved result while the cell is typed ("from the file" check). It failed
  twice while the card still built its list with every pane and passes since; the block itself was not changed. Told to the
  coordinator.
- On a touch screen at a phone's width (a browser told it has touch), a tap on a cell of the table chosen took no cell in use in a
  trial, on this branch and on main alike: the card Formula shows the first cell under the header row (A2), and a formula built goes
  there. A tap does name a cell for a part of the card that waits (tried: "Adds up B3", result 95, the cell lit). Not changed here.

## What was not done
- The full walk (a session's end only).
- A picture or a demonstration of its own in the Help.
- On a phone the pane covers the lower half of the screen: a table that stands low on a slide is reached by scrolling the slide; no
  change was made to how the pane stands there.
