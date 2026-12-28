# Right panel: what the reading found

The part `packages/tool-panel`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/editor/panel.js` (829 lines): Paints the right-hand panel and its head, reads and writes its values, and holds the table of nearly every row the panel can show.
  - Holds pieces of other parts: Design theme and templates: a theme’s look cards (lines 147-320); Appearance: gradients, fills, word styles (lines 430-545); Media: logos (lines 718-799); Media: web object (lines 800-829).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: The row table names rows of every kind of thing in one place.
  - Why this place: The panel’s trunk; it also holds the rows of themes, colours, words, logos and web objects.
- `templates/panel.js` (797 lines): The one builder of the right-hand panel and of any window’s rows: cards that fold, every kind of field, colours, tiles, and one width for all names.
  - Worth knowing: 112-113 lists by name the kinds of thing whose panel wears the new form. Folded cards are kept straight in the browser’s store (116-121).
- `templates/editor/pane.js` (304 lines): The one builder of the right-hand panel: which cards a chosen thing, tile or page gets, by one table, and the shared chart and look cards.
  - Holds pieces of other parts: Appearance: look cards of a box (lines 130-167); Chart: what every chart shares: the Chart card (lines 192-266).
  - Uses of a higher tier: Dashboard, Presentation.
  - Worth knowing: Every kind of thing is a branch here; it should be asked from the thing itself.
- `templates/editor/dashpanel.js` (263 lines): The right-hand panel of a dashboard: which cards a chosen tile gets, and how each value is read from the tile and put back.
  - Holds pieces of other parts: Media: a picture for a place (lines 36-46); A grid: place and size of a tile (lines 70-77).
  - Uses of a higher tier: Dashboard.
  - Written twice: The slide’s panel (editor/panel, editor/pane) answers the same keys
  - Worth knowing: Reads the dashboard again behind small memories; many errors are swallowed in silence.
  - Why this place: It is the panel, but written for one process: every value goes through the dashboard.
- `templates/quickbar.js` (246 lines): The small floating bar with the buttons used most while a sheet is edited; a person chooses what it holds from everything the right panel offers.
  - Holds pieces of other parts: Words and the look: its sentences in three languages (lines 237-245).
  - Uses of a higher tier: The shell.
  - Worth knowing: Only its usual buttons (line 24) name a table's acts. What it holds is kept by a rule in the shell's settings.
  - Why this place: By its own words and by reading it knows no table and no sheet: it reads the panel's rows and does what they do. The workbench would be the other home.
- `templates/views/lib/widgets/cards.js` (191 lines): The one table of which cards the right panel shows for every kind of thing on every surface, plus Copy the look and the list of everything on a page with its eyes.
  - Holds pieces of other parts: Appearance: Copy the look (lines 134-141); Parts of the screen: the list with eyes: rows, hide, order (lines 142-187).
  - Worth knowing: The rule that tells a tile's kind (line 42) is asked by the dashboard's layout, so it must sit below the panel. It knows slide, theme and dashboard by name.
  - Why this place: It covers texts, pictures, tables, shapes and themes, not only charts: it is the panel's table of contents.
- `templates/fieldboxes.js` (187 lines): Boxes that fields are dragged, pressed or moved by the keys into, and a grid of tiles that can be dragged or searched, as rows of the panel.
  - Written twice: The app’s one drag to reorder is another file; this has a drag of its own.
- `templates/tguide.js` (142 lines): Helps over a table's settings: opens the card that fits what was chosen, shows the settings used lately, and finds a setting by a word.
  - Holds pieces of other parts: Table: which card fits which kind of choice, and why it opened (lines 20-25); Words and the look: its sentences and search words in three languages (lines 126-141).
  - Uses of a higher tier: The shell.
  - Worth knowing: The search words of the table's cards stand here and not beside the cards, so a card moved needs its words moved too.
  - Why this place: It holds no rule of a table: it opens, lists and searches the cards of a panel; only its short list of what fits which choice speaks of tables.

## Its pieces in other files

- Values read, put: in `templates/editor/files.js`, lines 409-608.
- The picker’s window: in `templates/icons.js`, lines 291-466.
- List of everything, shown in the pane: in `templates/editor/gestures.js`, lines 7-172.
- Panel: in `templates/shell.css`, lines 2796-2919.
- The shared cards: in `templates/editor/dashmany.js`, lines 7-86.
- List of shapes: in `templates/editor/ends.js`, lines 163-205.
- Short cards: in `templates/editor/files.js`, lines 331-370.
- The field of a figure, with its small arrows: in `templates/ticks.js`, lines 33-69.
- Cards: in `templates/editor/hero.js`, lines 104-134.
- The card: in `templates/editor/figin.js`, lines 82-107.
- Card In words: in `templates/editor/ideas.js`, lines 142-166.
- The field of a figure: in `templates/styles/ib.css`, lines 11-24.
- Page number: in `templates/editor/files.js`, lines 247-253.
- Tidy card: in `templates/editor/tabletools.js`, lines 112-114.
