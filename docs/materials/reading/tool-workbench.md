# The workbench and the hands: what the reading found

The part `packages/tool-workbench`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/views/lib/widgets/hand.js` (1,221 lines): The hands on a dashboard being edited: choosing, drawing, moving and sizing a tile, adding one, and the long list of all the editing screen may ask or change.
  - Holds pieces of other parts: Dashboard: tiles made, copied, renamed (lines 483-660); Dashboard: a tile's values set (lines 663-872); Dashboard: the doorway for the editing screen (lines 873-1218).
  - Uses of a higher tier: Dashboard, The shell.
  - Written twice: several.js moves several tiles the same way.
  - Worth knowing: A stretch of the one engine. The doorway has about a hundred acts.
  - Why this place: The hands are the workbench's; from line 483 on it changes the dashboard's own tiles.
- `templates/editor/head.js` (992 lines): Opens and shuts the editing screen, holds its words and drawings, and does its Undo, saving and joining of two tabs’ work.
  - Holds pieces of other parts: Dashboard: stand-ins (lines 277-321); A free page: slide (lines 434-495); Design theme and templates: pages (lines 532-614); Undo and versions: pictures (lines 616-634); Working together: two tabs (lines 635-775); Undo and versions: undo (lines
    776-861); Keeping and sharing: keeping (lines 864-906).
  - Uses of a higher tier: Presentation, Dashboard.
  - Why this place: The workbench’s trunk, with other parts grown on it.
- `templates/editor/screen.js` (808 lines): Builds the whole editing screen: top line, strip of slides, room, insert bar and panel, their layout at every width, and what is said at the foot.
  - Holds pieces of other parts: Presentation: strip, sections, renaming (lines 265-605); Design theme and templates: a theme’s three pages (lines 606-638); Parts of the screen: dividers (lines 177-193).
  - Uses of a higher tier: Presentation, Dashboard.
  - Worth knowing: Line 249: code stands behind a comment on the same line, so the screen’s spoken name is never renewed after a rename.
  - Why this place: A third of it is the strip of slides and sections, which is a presentation’s.
- `templates/editor/drawing.js` (784 lines): Draws what is edited, again whole or only what changed; the one window that adds a chart; a chart’s card and values; frames, handles, rulers.
  - Holds pieces of other parts: Chart: what every chart shares: add a chart, its values (lines 197-562); Design theme and templates: sample tiles (lines 563-593); How a figure and a date are written: units of length (lines 615-635).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: The widest mix so far.
  - Why this place: Half is the stage and its hands, half is charts.
- `templates/editor/gestures.js` (736 lines): The hands on the slide: choose, move, size, turn, draw, crop, drop a file; and the list of everything on the page.
  - Holds pieces of other parts: Right panel: list of everything, shown in the pane (lines 7-172).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: One long press-and-drag rule knows tables, charts, lines, steps, points and callouts by name: each new kind adds a branch.
- `templates/editor/insert.js` (711 lines): The insert bar’s tools and galleries, placing a new thing; also merging shapes, editing their points and lines that stay joined.
  - Holds pieces of other parts: Shape: galleries, merge, points (lines 183-483); A free page: free place (lines 494-508); Shape: joined lines, handles (lines 509-643).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: 204-205 keeps own shapes straight in the browser’s store.
  - Why this place: Half is the bar and placing, half is shapes.
- `templates/editor/dashtable.js` (140 lines): Takes a tile’s own thing (table, text, picture, shape, line) in hand on a dashboard: lays the slide’s stage over the tile and keeps each change.
  - Uses of a higher tier: Dashboard.
  - Worth knowing: A slide’s stage inside a dashboard: the bridge between the two layouts.
  - Why this place: Named after tables, but it serves every kind of thing; it is the hand that takes one up.
- `templates/editor/sketch.js` (115 lines): Rough strokes drawn on the page, said as what they read as, then made real as a shape, a table, a text or a filled chart.
  - Uses of a higher tier: Dashboard.
  - Worth knowing: Knows every kind it makes by name.
  - Why this place: Not Shape (it makes six kinds of thing) and not bring in (nothing comes from outside): a drawing tool of the workbench.
- `templates/views/lib/widgets/inserts.js` (107 lines): Says what the bar for adding things holds on a slide, a theme page and a dashboard, which chart a column makes by itself, and the list of charts picked while a dashboard is made.
  - Holds pieces of other parts: Chart: what every chart shares: the chart a column makes (lines 65-80); Dashboard: the charts picked for a new dashboard (lines 81-104).
  - Worth knowing: Pure. The bar's places come from the table of switches; the long list of living blocks (line 38) is typed out here by hand.
  - Why this place: The bar is the workbench's; more than half is about charts made from columns.
- `templates/views/lib/widgets/markmenu.js` (102 lines): The menu of a right click or a long press on a tile and on one of its marks: show only this, see the rows, leave this out, then the tile's own lines.
  - Holds pieces of other parts: Chart: what every chart shares: what a mark stands for and offers (lines 13-36); Dashboard: a change kept, or held for the visit (lines 37-56).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: A stretch of the one engine. It swallows the click that ends a long press.
  - Why this place: What a mark offers is the chart's; the click, the hold and the menu work on any tile and know the editing screen.
- `templates/shell/rail.js` (77 lines): The button Add at the foot of a dashboard or slide that is being read: it opens the row of tools, and a tool picked opens editing with that tool in hand.
  - Uses of a higher tier: The shell.
  - Worth knowing: It waits up to four seconds for the editing screen by asking again and again (34-39). Glued piece of the shell.
  - Why this place: Its subject is the editing screen's own row of tools, drawn by that screen; the shell only gives it a place on the bar.
- `templates/collect.js` (73 lines): The basket of charts collected while reading: its rules, and where this browser keeps it.
  - Holds pieces of other parts: Values and their cleaners: what a piece is, cleaned (lines 16-62); Keeping and sharing: read and kept (lines 64-82).
  - Worth knowing: Reaches the browser’s small store directly, not through one keeper.
  - Why this place: Neither wholly. It hands charts on to another document; the basket seen is the shell’s, and its rules could be ground.
- `templates/slidekeys.js` (30 lines): The one table of the editing screen’s keys: which key means what, and the list the help shows.
  - Worth knowing: A key and its help line stand in two lists held together by names.

## Its pieces in other files

- Editing: in `templates/shell.css`, lines 1655-1968.
- Formula bar, menu, panel: in `templates/views/data.js`, lines 967-1267.
- Dots, edges: in `templates/views/lib/widgets/heads.js`, lines 461-610.
- Lining up: in `templates/canvas/guides.js`, lines 748-874.
- Copy, paste, order: in `templates/editor/steps.js`, lines 595-695.
- Keys: in `templates/editor/steps.js`, lines 735-832.
- Dragging, removing, menu: in `templates/views/lib/widgets/several.js`, lines 162-215.
- Tile actions: in `templates/editor/dash.js`, lines 136-181.
- Frame and actions: in `templates/editor/dashmany.js`, lines 88-128.
- Menus: in `templates/editor/steps.js`, lines 696-733.
- Choosing several: in `templates/views/lib/widgets/several.js`, lines 7-37.
- What a hand holds: in `templates/editor/dash.js`, lines 46-72.
- Own copy, keys: in `templates/editor/pastein.js`, lines 13-36.
- Align: in `templates/canvas/guides.js`, lines 668-685.
- Common keys: in `templates/editor/leads.js`, lines 89-98.
- Press on an empty place: in `templates/editor/layoutcard.js`, lines 29-37.
- Align, spread: in `templates/editor/typing.js`, lines 572-579.
