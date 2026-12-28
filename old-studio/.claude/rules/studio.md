---
paths:
  - "templates/shell/**"
  - "templates/views/lib/widgets/**"
  - "templates/styles/portal.css"
---

# Making things by hand, writing on a tile, a tile's look (the studio frame deleted)

The binding rules, each by its owner's words in short. The full text is `docs/reference/studio.md`: read the part you change there before changing it. A step writes its rules into both (the reference in full, here the rule in one line).

## The studio frame is deleted from the codebase (plan step D5)
- **The owner (observations 91 and 111: "Deleted, after moving")**: no Add row, no format ribbon on pages, no strip of hand tools, no docked pane, no column of documents and sources, no icon of it in More, no setting `portal.studio`, no `PORTAL.shell.studio`, `STUDIO` or `#portal-add`; never bring one back (`tests/test_frame.py`, the walkthrough block "The studio frame deleted").
- **Everything a dashboard is changed with stands on the one editing screen**: the insert bar adds, the panel's cards format and hold a chart's options, the screen's Undo; nothing new is built beside it on a page as it reads.
- **A chip of the insert bar arms drawing on a dashboard, as on a slide**: Table (U3b), Text's seeds and Chart (D5) through `DASH.draw(kind, part)`; a drag or a click gives the place; chosen or pressed again it is placed by itself (Chart: Add a chart opens by itself); Escape lets go; a double click on the empty dashboard writes a text. Since U15f one press adds (`DASH.insert`), a drag of the chip places it; the drawing stays in the engine (a double click writes a text).
- **A picture on a dashboard is the canvas's picture (plan step OL2; it replaces observation 113's "no new picture")**: Picture stands on a dashboard's insert bar; a picture kept is changed ("Another picture"), cropped, dressed and removed as on a slide; a typed big figure is Chart's "Type or paste the figures" with the Big figure form.
- **Lay over is Alt**; a column joins a chart in the panel ("Grouped by", "Split into colours by") or the chart's head "By".
- **Put on a slide**: an icon of the panel's head and a row of a tile's three dots; "On “<slide>”" with "Open the slide".
- **No hidden way to a page's own add (plan step D6, observation 140: "Delete both from the code")**: `PORTAL.shell.bar.add()`, the page's `add` and `PORTAL.chead.win` are deleted; "A new chart" is reached by the pencil and the insert bar's Chart (`tests/test_frame.py`).

## Making things by hand
- **The owner (7 December 2026, `docs/history/studio-plan.md`, piece 6)**: direct manipulation on the dashboard, in the engine (`lib/widgets/hand.js`), on the editing screen alone (`editOn`).
- **A chip armed drags out a place**: A page in rows gives its tiles places at the first gesture; they close up by themselves (step FX23, `.claude/rules/kpi.md`).
- **Writing on the tile itself**: a new tile left empty goes away.
- **The chosen tile has eight handles**: What it lands on moves aside; with Alt it lies over.
- **Undo is the one history (plan step OL2)**: `PORTAL.history.make()` (`templates/history.js`) is the line of steps of a dashboard (`LINE`), of the editing screen (`E.line`) and of the shell's decks (`HIST.line`): fifty steps, every `apply`, a typing session and a gesture one step each (`pushUndo`, `undoLast`, `redoLast`, `backTo`); no part keeps a stack of its own (`tools/check-history.mjs`); a thing in hand on a tile steps on the dashboard's line; a filter's value and saved views stay out.
- **Mouse and touch (pointer events; `touch-action:none` on the dashboard while a chip is armed, and on a chosen tile)**; not for a viewer, in a file or while presenting (`canHand`).

- **A new text and a text beside a taller tile (observation 363)**: a new text starts empty, the cursor in it and a grey hint "Your text" until the first letter (`SEED.text`, `hintPaint`, `.ed-hint`; its empty tile's own note stands away while typed, `.wg-pted`); a chosen text tile clicked where its words are not types at their end (`ASKS.type`), the row's one height kept.
## Writing a slide, and decks in
- **The owner (7 December 2026, `docs/history/studio-plan.md`, piece 7; chosen**: a slide is written as in a presentation program, and a deck from elsewhere comes in, in the design theme chosen.
- **A tile's look is values on the tile, never HTML**: a tile of words or of a picture keeps the canvas's own thing (`ob`: its paragraphs, runs and look `f`), typed and dressed by the slide's code; any other tile keeps `fx`; both are one set of fields with one cleaner, reader and writer (`PORTAL.canvas.fmt`, `lookRead`, `lookWrite`) and one rule of colour names (plan step OL2); the presentation file keeps them as the presentation format's own runs.
- **The format ribbon and the component's own window are deleted from the codebase (plan step OL2, observation 287)**: Change on a read text or picture opens the editing screen with that tile chosen; never bring either back (`tests/test_frame.py`, `tests/test_canvas.py`).
- **This slide**: is deleted from the codebase.
## A right click on a tile and on a mark; a tile copied as a picture (step PC1b, points B16 and B79; decisions 5922 to 5925)
- **No second list**: a tile's lines are its three dots' own (`node._tools`, drawn by `PORTAL.headDraw.open` at the pointer); a new act of a tile goes into `PORTAL.chead.dots`, never into the menu; a mark's three (Show only this, See the rows, Leave this out) stand before them, in `widgets/markmenu.js` alone.
- **A mark says what it names itself**: `paired` (`widgets/lines.js`) gives every press of a mark its `mk` (`markOf`); a new form's mark is pressed through `click0`, `click1`, `click` or `picks2`, or it has no lines; `tools/check-served.js`, "PC1b", asks every form.
- **Read, only what changes nothing** (`READS`); what is left out there is the visit's (`HOLD`), on the editing screen it is the tile's `xf`, one Undo; never a filter of the page.
- **Copy as a picture is the download's drawing** (`picture`, `PORTAL.shell.tilePicture`; a file's `picture`) handed to `PORTAL.headDraw.copy`; refused by the browser, it says so and offers the file.
## Several tiles chosen, lined up, moved by the arrow keys (step PC1b, points B9, B10 and B14; decisions 5926 to 5929)
- **One choice, `MANY` in `widgets/several.js`** (then `sel` is ""): Shift and a press, a frame, Ctrl+A (the tab's tiles that show), "Choose with others" by a finger; whatever acts on tiles asks `handIds()`; never a second list of what is chosen. Another tab shown lets go of what stands on the one before, one tile or several (`tabLeft`): nothing acts on what is not in sight.
- **The slide's rules, not a copy**: `PORTAL.canvas.picked`, `inFrame`, `lineUp` (boxes in, values out) serve a slide's things and a dashboard's tiles; the look by `PORTAL.canvas.lookWrite`; the panel is the card table's row `tiles`, its cards the slide's makers (`templates/editor/dashmany.js`), Mixed where they differ.
- **Tiles never lie on each other**: lined up or made wider, the later ones stand clear; `PORTAL.places.settle`, `close` and `fill` take a list in hand; Fill the row by `PORTAL.places.shares`.
- **An arrow key moves what is chosen everywhere** (`arrowDo`): in rows a place or a row, on a free canvas a column or a row (three with Shift); one step of Undo a press; it says where the tile stands, or why it cannot, then with no Undo beside it.
