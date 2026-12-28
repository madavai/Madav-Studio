# Making things by hand, writing on a tile, a tile's look (the studio frame deleted): reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/studio.md`.

## The studio frame is deleted from the codebase (plan step D5)

The owner (12 December 2026, observation 91: "Look at this: duplicate options, poor user experience. Let's remove all of this and design
something that is consistent in slides and dashboards when the object is of similar nature."; chosen: **"Deleted, after moving"**; 14
December 2026, observation 111, three red boxes on Chargeback: the Add row with the format ribbon under it, the strip of hand tools, the
column "Your documents" and "Sources": "Which step are we in, cleaning up all these old capabilities?"): **the studio frame is deleted
from the codebase, now that all it did lives in the one editing screen** (plan steps U1 to U10). Gone, with their styles, their words in
the three languages and their checks: the Add row (`#studio-add`), the format ribbon on pages (`#studio-fmt`), the strip of hand tools
(`#studio-tools`), the docked pane (`.wg-dock`), the column of documents and sources (`#studio-rail`), the frame's icon in More
(`#portal-studio`), the setting `portal.studio`, `PORTAL.shell.studio`, `studioFmt`, `studioTools`, `studioPane`, `STUDIO` on an engine,
and the plus's button that stood in the page unseen (`#portal-add`; the shell's way to a page's own `add` that D5 left, `PORTAL.shell.bar.add()`, was deleted by plan step D6).
`tests/test_frame.py` holds that none of these names comes back; the walkthrough block "The studio frame deleted" checks the page.

Where each thing the frame did is reached now (never a capability removed):
- **Adding**: the editing screen's insert bar (Text with Heading, List, Statement and Link; Table; Chart; Steps), plan step U2.
- **Drawing a place with the mouse**: a chip of the bar arms drawing, as on a slide (`DASH.draw(kind, part)`, `arm`, `band` in
  `lib/widgets/hand.js`): Table since plan step U3b, **Text and Chart since plan step D5**. A seed of Text arms it ("Draw the text's
  place on the dashboard, or click where it goes."); a drag or a click gives the tile its place; the same seed chosen again places it
  by itself, after the tab's tiles (a Link is placed at once). The Chart chip arms it ("Draw the chart on the dashboard, or click where
  it goes."); the place drawn opens Add a chart and the chart chosen lands there (`ECHART`, read by `placeChart`); the chip pressed
  again opens Add a chart by itself. Escape lets an armed chip go. **A double click on the empty dashboard writes a text there.**
- **Lay over**: Alt while a tile is placed or moved (plan step U4); the strip's button is gone.
- **A column dropped on a chart to join it**: the panel's "Grouped by" ("One more") and "Split into colours by", and the chart's head
  "By" (plan steps U3 and U5); a column as a chart of its own is Add a chart's "One of its columns" (plan step U2).
- **Formatting, and "As the theme has it"**: the panel's cards and the give-back arrow of each value (plan step U3).
- **Picture** (the owner, 14 December 2026, observation 113: "No new pictures"): a dashboard keeps and changes the pictures it has
  (its panel's "Another picture", its title, Delete), a new one is no longer added.
- **"A figure you type"**: Chart's "Bring figures", "Type or paste the figures", with the Big figure form (observation 113).
- **The grid of words a table tile was first typed in**: a table is drawn by the bar's Table and typed in place (plan step U3b); a
  table tile made before is typed the same way.
- **The documents and the sources**: the home's list and Sources, as before the frame; a dashboard's own columns in Add a chart.
- **Undo, Redo, Delete, the arrows**: the editing screen's own (plan steps U1 and U4).

What stays of the frame's time, in the engine (`lib/widgets/hand.js`, the part named `studio.js` until D5):
- **Put on a slide** links a dashboard and a presentation (`onSlide`, `slideRows`; an icon of the panel's head on the editing screen (plan step U3), in
  every tile's "more" menu, and "Send to > Show on <slide>"): one of the user's slides or "A new slide" (`PORTAL.shell.slides.put`,
  `slPut`: since plan step S15 the tile is laid on the slide's canvas by the one rule of tiles on a slide, `slOn`, without leaving the
  page; the owner's observation 16a). The page's line then says **"On “<slide>”" with "Open the slide"** (nine seconds), which opens
  that slide's editing screen with the tile chosen (`PORTAL.shell.slides.edit(key, { select })`). A standard KPI or a reader's own goes
  as a live chart drawn by its own page (the form chosen on the tile kept), a tile from another page as itself, a component as words.

## Making things by hand

The owner (7 December 2026, `docs/history/studio-plan.md`, piece 6; "as Claude's whiteboard does it"; chosen: "becomes a free canvas",
"push aside; hold Alt to overlap"): **direct manipulation on the dashboard, in the engine**, since plan step D5 on the editing screen
alone (`editOn`: the screen holds the dashboard, `DASH.listen`).

- **A chip armed drags out a place** (`hands`, `band` in `lib/widgets/`): a band snapped to the twelve columns says what it will
  be ("4 rows × 3 columns" for a table: a row per 38px, a column per 118px dragged); a click without a drag takes the
  kind's own size (`DEFAT`). **A page in rows gives its tiles places at the first gesture** (`landNew`, `freeMap`: each tile
  where it shows, one Undo; since step FX23 they close up by themselves, and only Layout's Free canvas makes a free canvas); the panel's Layout gives rows back. A new tile takes the place drawn (`NEXT`, read by `here`).
- **Writing on the tile itself** (`typeIn`, `typed`, `typeWrite`, `typeEnd`): a text, a heading, a list, steps or a statement
  is written in fields of the tile (`.wp-ed`, contenteditable, pasted as plain text); a table in its grid (`PORTAL.gridWith`:
  cells from a spreadsheet pasted). A text drawn with the bar's Text, a double click on the empty dashboard, or a second click on a chosen text
  tile starts it (on the editing screen); Escape or a click elsewhere ends it. What is typed is kept as it is typed (`saveNow(.., .., true)`: no
  redraw), one Undo per typing; **a new tile left empty goes away**.
- **The chosen tile has eight handles** (`handles`, `.wg-hd-*`) and **moves by its body** (a drag of 6px or more: a click on a
  mark still filters), sizes from any handle (`grab`); a ghost says its width ("6 of 12 columns"), **guides** show where its
  edges or middle meet another's (`guides`). **What it lands on moves aside** (`place`); **with Alt it lies
  over** (`over: 1` on the item, kept with the view; moved again without Alt it pushes aside).
- **Undo is a stack** (`undos`, `redos`, `pushUndo`, `undoLast`, `redoLast`, `backTo`: fifty steps; every `apply`, the first
  change of a pane, a typing session and a gesture are one step each); the line's Undo and the editing screen's (its button, Ctrl+Z) are the same.
- Mouse and touch (pointer events; `touch-action:none` on the dashboard while a chip is armed, and on a chosen tile).
  Not for a viewer, not in a file, not while presenting: `canHand`.

- **A new text and a text beside a taller tile (observation 363, 20 December 2026, BX6)**: the Norvelo session: "A new text reads 'Your
  text' and typing on it adds to those words; a text beside a tall chart is as tall as it, its words at its top", so a click in its middle
  landed on nothing. The owner chose "Empty, cursor in it" and "Click anywhere types". A new text of the insert bar's Text starts with no
  words (`SEED.text` in `editor/head.js`), typed at once; while it is empty a grey hint "Your text" stands where its first line is
  (`hintPaint` in `editor/typing.js`, the class `ed-hint` and the property `--ed-hint`, `aria-placeholder`), gone at the first letter; on a
  dashboard its empty tile's own note ("Text, Write a text.") stands away while it is typed (`wg-pted`, set by the engine's `thingEd`). A
  text beside a taller tile keeps the row's one height ("Tiles that stand side by side share their lines"); on the editing screen a click
  anywhere in its chosen tile where its words are not types at the end of its words (`picks0` asks `ASKS.type`, the editing screen's
  `typeStart(id, "end")`). Checks: the walk block "BX4/BX5" (BX6's two checks).
## Writing a slide, and decks in

The owner (7 December 2026, `docs/history/studio-plan.md`, piece 7; chosen: format "both", "a deck holds your slides", "also tables
into charts", "theme colours, plus a picker"): **a slide is written as in a presentation program, and a deck from elsewhere
comes in, in the design theme chosen** (since plan step S15; the company's slide template it once came in was deleted by plan step D2).

- **A tile's look is values on the tile, never HTML** (observation 6, item t; the format ribbon these names came with stood under the
  frame's Add row until plan step D5; the editing screen's panel writes them since plan step U3, through `PORTAL.cards.write`):
  `fx` (font, pt, b, i, u, s, c, hl, va, al, an, lh, ls, ind, sb, sa, fill, fill2, fa, ln, lw, ld, pad, r, sh) on every tile and `runs`
  on a text component (`{ title | note | val: [{ t, b, i, u, s, c, hl, sup, sub, f, sz }] }`), cleaned by `fxClean` and `runsClean`.
  **While a text is written** (`typeIn`) and words of it are chosen (`WSEL`), the font, size, bold, italic, underline, strikethrough,
  colour, highlight, superscript and subscript go to **those words alone**; paragraph and box always to the whole tile. One Undo per
  change. **A colour is one of the theme's nine by its name** or a `#RRGGBB` picked with the app's one colour control. **A component
  formatted with the bar of 7 December keeps its look** (`tsz`, `tw`, `tc`, `align` read as before). Drawn by `fxOn` and `runSpan`; a
  page's file carries them as plain styles (`PORTAL.fxFile`); **the presentation file keeps them as the presentation format's own
  runs** (`rpr` in `deckfile.js`). Where a dashboard is read, a component's own window still has the central ribbon
  (`templates/ribbon.js`, `partRibbon`, `fxPart`: Font, Paragraph, Box); the ribbon's Size and position and Arrange sections, which no
  place showed, were deleted from the codebase by plan step D6 (observation 140).
- **This slide** (the slide's own pane of 7 December: its layout, the ground of the slides, how it comes in) **is deleted from the
  codebase** (plan step D3): since plan step S11 its choices are the Slide panel's of the slide's editing screen (Lay out in one, two
  or three columns or a large one and the rest; Background; how it comes in, kept where the Transitions window keeps it); the ground
  of the slides is the show's (its options, `#pz-o-ground`), as before.

## What plan steps U1 to U3b moved into the editing screen, in short
- **U1** (observation 91: "Pencil opens the editing screen"): a dashboard reads cleanly; the pencil opens it in the editing screen.
- **U2** (observation 92: "The entire left bar is confusing"; chosen "Inside Add a chart"): the insert bar adds; a source's column is
  Add a chart's "One of its columns" (`PORTAL.inserts.column`).
- **U3** (observation 91): the chosen tile's options and its format are the cards of the slide's own panel; Put on a slide is an icon
  of the panel's head; the one writer of a tile's look is `PORTAL.cards.write`.
- **U4** (observation 91, the strip of hand tools marked in red): the chosen tile's body and eight handles, the ghost with its size,
  the guides, Alt to lay over and one Undo a gesture (`editOn`); rows or canvas is the dashboard panel's Layout; the arrows nudge.
- **U5** (observations 90 and 91): a tile's head, its three dots and its source arrow as on a slide; the engine's own add window never
  opens on the editing screen (`DASH.asks` lends it the screen's Add a chart).
- **U3b** (observation 110: "Why is insert table different in dashbaord ? We agreed to have the same as the slide with table insert with mouse drag and drop and all of its capabilities on the right panel"):
  a table tile is drawn with the bar's Table and typed in place with the slide's Table panel (`PORTAL.tables.drawn`).

- **U15f** (the owner (14 December 2026, observation 136): "When I'm trying to add a table or a chart, I need to click two times on the icon below, check it, and fix it. If you look at the graph, why is there a white line? The graphs are inconsistent in that position, or all lines should look super professional and perfect. Review and fix it. When inserting a table, make sure the table is not inserted very close to the border of the type. If you see it's difficult to click on those options (the three dots), leave enough space on the left, top, bottom, and right so it's user-friendly for working on it."): one press of the bar's Table, Text's seeds and Chart adds on a dashboard (`DASH.insert(kind, part, point, said)`), at the first free place of the tab shown, or where the chip is dropped; the line above ("a chip of the bar arms drawing") holds since U15f for nothing the bar adds: the engine's drawing (`DASH.draw`, `arm`, `band`) is kept and a double click on the empty dashboard still writes a text there.

## Words and pictures as one; one look; one Undo (plan step OL2)
- **The owner (observation 253 and observations 270 to 283; the coordinator's answers recorded as observation 287)**: a dashboard's
  text and picture tiles are the canvas's text and picture, drawn by the same code, with every capability a slide's text and picture
  have, in the one pane. A tile of words keeps `kind: "text"` and the thing itself under `ob` (its paragraphs with their roles, its
  runs, its look `f`); a tile of a picture keeps `kind: "pic"` and its picture thing under `ob`. Both are cleaned by `thingClean`
  (`lib/widgets/window.js`) through `PORTAL.canvas.obj`, and drawn by `PORTAL.canvas.thingTile`.
- **Converted once**: a tile kept with an old kind (a heading, a text, a list, steps, a statement, a figure typed, a link, a picture,
  a table of lines) is converted by `partNew` as it is read (`clean` in `lib/widgets/lines.js`), by the canvas's own carry
  (`PORTAL.canvas.tileThing`): its title becomes the first paragraph, a heading at the title's size and weight (the owner's choice),
  a picture's caption the tile's note, a table of lines the one table (`tb`). Old dashboards, backups and downloaded files open.
- **Picture on a dashboard's insert bar** (this replaces observation 113's "No new pictures" above): one press adds the place for a
  picture, its file is chosen in the pane; the seeds of Text are the slide's seven.
- **In hand on the editing screen**: a click on a tile of words or of a picture takes its thing in hand on the screen's stage, laid
  over the tile (`E.dt`, `editor/dashtable.js`), so typing, the words chosen, runs, lists, Leads to, crop, Another picture and every
  card are the slide's code. The dashboard's own typing (`typeIn`, `typeWrite`, `typed`, `wordsSet`, `fxPart`), `PFIELDS`, the
  `wp-*` drawing, the component's own window (`openPart`) and the format ribbon (`templates/ribbon.js`) are deleted from the codebase.
  Where a dashboard is read, Change on a text or a picture opens the editing screen with that tile chosen (the owner's choice).
- **One look**: one set of fields, one cleaner (`PORTAL.canvas.fmt`), one reader and writer (`PORTAL.canvas.lookRead`, `lookWrite`);
  a tile keeps its look under `fx`, a canvas thing under `f`. `PORTAL.cards.clean`, `read` and `write` are deleted. One rule knows
  both sets of colour names (the canvas's `TOKENS` and a page's own, `PAGE_INKS`); nothing kept changes colour. A chart's own colours
  are `acc`, `oth`, `oa` in the look on both surfaces; a slide chart's `c1`, `c2`, `a2` are converted once when read; a linked chart's
  and a living block's `c1` stay as they are.
- **One Copy the look**: the editing screen's one copier (`E.brush`, `brushTop`); the dashboard's own (`dashBrush`, the engine's
  `FXBRUSH`) is deleted. A look goes between a thing and a tile by the one cleaner.
- **One Undo**: `PORTAL.history` (`templates/history.js`) is the one rule of a line of steps: fifty steps, a burst within 900 ms one
  step, `make()` giving `push`, `undo`, `redo`, `can`, `mark`, `since`, `back`, `drop`, `cut`, `calm`, `clear`. The dashboard's line
  (`LINE` in `lib/widgets/kpi.js`), the editing screen's (`E.line`) and the shell's (`HIST.line`) are made by it; none keeps a stack
  of its own (`undos`, `redos`, `E.undo`, `E.redo`, `state.hist` are deleted). Each change to a thing in hand is one step (the owner's
  choice: "Each change its own step"), a typing session one step, a new text's first typing joins its creation, as on a slide;
  "which filters show" stays a step; a filter's value and saved views stay out. `tools/check-history.mjs`, `tests/test_history.py`.

## A right click on a tile and on a mark; a tile copied as a picture (step PC1b, 26 December 2026, points B16 and B79; decisions 5922 to 5925)
- **The menu is the three dots' own (5922).** A right click on a tile opens, at the pointer, what its three dots offer: the same entries (`PORTAL.chead.dots`), the same acts, the same drawing (`PORTAL.headDraw.open`), handed over by the tile
  itself (`node._tools`). On the editing screen the tile is chosen first, and Cut and Copy stand before Duplicate, as their keys do. Shift and F10, or the menu key, opens it for the tile chosen. A text, a picture or a shape in hand opens the
  same menu, with what only the thing in it can do before its lines (Copy the look, Change shape, Edit points); a table's cells keep their own. Presented, while a step is built or a line is armed, and in a downloaded page nothing opens.
- **A mark has three lines of its own, first (5922).** On a bar, a slice, a point, a name of a legend that filters, a row of a table or a figure of a pivot: Show only this (what a click there does; it reads Show all again while that one alone
  shows), See the rows (the lines of that mark alone, whatever filter is on), Leave this out. A row that names several columns is all of them together, and Leave this out then asks which. A mark says itself what it names (`_mk`), made by the engine
  that drew it, so a chart of another data source opens that source's rows. "All others" and a chart with no marks that filter have the tile's lines alone.
- **Outside Edit only what a reader can do (5923).** Open its page, Collect, Put it on a website, Download, Copy as a picture, Back to the dashboard as kept: nothing that changes the dashboard. The three dots stay as they were. A link in a text and
  words being marked keep the browser's own menu. A finger held on a mark opens it; held elsewhere on a tile that is read, a figure of a table or a pivot among it, it shows a figure's working, as before (plan step TD7), and the next tap or hold is its own, and on the editing screen it opens the menu anywhere on a tile.
- **Leave this out is the chart's own (5924).** On the editing screen it is the tile's "Leave out from" (`xf`), one step of Undo; read, it is held for the visit with its Undo. It never touches the page's filters or another tile. A month is left
  out with the chart's own filter, which the line says.
- **Copy as a picture (5925, B79)** stands right after Download on every kind of tile, in the app and in a downloaded page. It is the very picture the download makes, at twice its size, with its title and without its tools. The browser is asked at
  the press itself, the picture handed over as it is made. A browser that does not allow it says so and offers the file.
- **Checked**: `tools/check-chead.mjs`, the walk's block "PC1b" (nineteen forms), the presses of B16 and B79.

## Several tiles chosen, lined up, and moved by the arrow keys (step PC1b, 26 December 2026, points B9, B10 and B14; decisions 5926 to 5929)
- **How they are chosen (5926).** On the editing screen: Shift and a press anywhere on a tile takes it to those chosen or lets it go, in rows and on a free canvas; a frame drawn from an empty place or the page's margin takes the tiles that stand
  whole in it (with Shift beside those chosen before); Ctrl+A takes every tile of the tab that shows (it chose nothing on a dashboard before: step FX27); by a finger the menu's "Choose with others", after which each press takes one more, until
  a press beside the tiles. Nothing in a tile hears such a press and no word is marked. Escape, a press on an empty place, another tab and Done let go of all (another tab of one tile too: Delete took what was not in sight). Two or more are `MANY` (`widgets/several.js`), and then no one tile is in hand.
- **What is done with them (5927)** is one step of Undo each: dragged by any of them they keep how they stand to each other and line up as one tile does; Delete, Duplicate, Cut, Copy and paste (the copies are chosen then; on a free canvas they
  stand under the first ones, to each other as those do); a tab, as long as it holds no more than its 40; the look. By a title in rows they
  go together to the new place and the page stays in rows; dropped where they stood, that is said and nothing is there to undo. The panel says how many and shows Arrange, Size, Typography, Fill, Border and Effects, each from the maker a slide's things have. A value they do not share reads Mixed. A
  colour followed in the Colours window goes to all of them, Cancel gives each its own back. The order in front or behind stays one tile's.
- **Lined up (5928, B10).** Same width (the first one chosen says it), Same height (the highest says it; in rows a tile that is as high as what it holds is named) and Fill the row, in rows and on a free canvas: up to six side by side, one height,
  the last one ending at the page's edge, more on rows of their own. On a free canvas also a slide's own rows Align and Distribute, by the slide's rule (`PORTAL.canvas.lineUp`). Tiles never lie on each other: lined up they would, so the later
  ones stand clear, under or beside those before.
- **The arrow keys (5929, B14).** In rows Left and Right go one place earlier or later, Up and Down to the nearest row that way in which the tile can stand once the others have closed up. On a free canvas a column or a row (a quarter with "Snap to
  columns" off), three with Shift. A text's or a table's tile moves as every other, unless its words or cells are in use. What happened is said ("“Sales” stands at place 2 of 7."); what cannot move says why, and nothing is offered to undo. In a
  window so narrow that the tiles stand under each other the keys say that. A key pressed in the panel, the top line or the bar stays theirs, as before.
- **Checked**: `tools/check-canvas.mjs`, `tools/check-places.mjs`, the walk's block "PC1b: several tiles chosen", the presses of B9, B10 and B14.
