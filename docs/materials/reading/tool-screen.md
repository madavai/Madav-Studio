# Parts of the screen: what the reading found

The part `packages/tool-screen`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/shell/head.js` (735 lines): Opens the shell: which addresses exist and the names an owner gave pages and tiles. Then five controls every screen uses: the line dragged to size a panel, the side panel, the pop-up in the middle, a phone's sheet from below, and the
  colour window.
  - Holds pieces of other parts: The shell: addresses and names (lines 1-70).
  - Uses of a higher tier: The shell.
  - Worth knowing: The controls could stand as files of their own: they borrow two small makers of elements (72-82). Colour arithmetic (404-439) is pure. First of the glued pieces.
  - Why this place: Only its first 70 lines are the shell's.
- `templates/chooser.js` (361 lines): The one window of cards to start from or pick from: groups of cards with live drawings, a search, a side with options and a button that makes the choice.
  - Uses of a higher tier: The shell.
  - Worth knowing: It reaches into the dashboards' stylesheet and hides chart buttons by their class names, so it knows charts though it says it does not. Lines 100-145 (a drawing made only as it comes into view) are asked by other galleries too.
- `templates/menu.js` (217 lines): The one menu of the app: its box, its lines, where it stands beside its button, its keys and a second level.
  - Worth knowing: Its rules without a screen are lines 46-74. Carried by a downloaded file too, where the language of the app is missing: it asks for it with care.
- `templates/win.js` (195 lines): The one window of the app: its head, its foot, its cross, full screen, how it shuts, and the back arrow when one window came from another.
  - Uses of a higher tier: The shell.
  - Worth knowing: Three subjects: full screen (45-92), the window (93-151), the way back (152-189). It leans on the shell's rules for a phone, and the way back presses a button it finds by its words.
- `templates/sorter.js` (184 lines): A page of small tiles in order that are opened, chosen, dragged, copied and deleted with the keys, as the slides of a presentation.
  - Worth knowing: The rule of choosing one, several or a run (lines 49-61) is asked by the editing screen too. Its look stands in the dashboards' stylesheet. Marks in the text cut what a downloaded file may not have.
- `templates/rowfit.js` (156 lines): Keeps every row of buttons on one line: where the room is short, words give way to icons, then the row scrolls or goes on to a second line.
  - Uses of a higher tier: The shell.
  - Worth knowing: It holds a list of the rows of every screen by their class names, and it changes how the browser makes a view's inner page so that every one is watched. The rule itself stands with the shell's bar.
- `templates/reorder.js` (153 lines): The one drag that puts a thing elsewhere in its list: a line shows where it lands; the keys and a finger do the same, and the list scrolls along near an edge.
  - Worth knowing: It knows the class names of the home's folders, which light up under a dragged document: those would be handed in.
- `templates/ticks.js` (131 lines): The one list of values to tick, with its search, Clear and Done; and the one field for typing a figure, which says how it read what was typed.
  - Holds pieces of other parts: Right panel: the field of a figure, with its small arrows (lines 33-69).
  - Worth knowing: The field asks the rules of a sheet how a typed figure reads.
  - Why this place: The list is a tool of the screen; the field of a figure is a second subject in the same file.
- `templates/said.js` (124 lines): What the app says: the message at the foot with its Undo, "click again" before a delete, and a notice at the corner that stays until answered.
  - Worth knowing: To stand clear of what is at the foot it lists the bars and panels of other parts by name: a new or renamed one is covered until it is added here.
- `templates/away.js` (102 lines): The one rule for whatever a click opens: a press elsewhere or Escape shuts it, a window alone and never the one under it.
  - Worth knowing: It knows two names of other parts (the line said at the foot, one kind of dark window): those would become something handed in.
- `templates/inplace.js` (94 lines): The one way to rename anything where its name stands: the name turns into a field; Enter keeps, Escape gives the old one back.
  - Worth knowing: It also holds the rule that nothing is drawn anew while a field is being typed in; many places ask that.
- `templates/sheettabs.js` (92 lines): Draws the row of tabs under a sheet: choose a tab, name it, move, copy, take out, add one. It is handed names and says what was pressed.
  - Worth knowing: It wears a dashboard's tabs' look by its own comment. Its fixed names on the page begin with the data source's mark (ds-), so two such rows could not stand on one page yet.
  - Why this place: It knows nothing of a data source by its own words and reading: it is a plain row of tabs any sheet or place could use.
- `templates/eyelist.js` (66 lines): The window that lists everything on a dashboard or in a presentation, with an eye to show or hide each and arrows or a drag to move it.
  - Uses of a higher tier: Dashboard.
  - Worth knowing: Also carried by a downloaded file. It asks a dashboard's engine which words are a person's own.
  - Why this place: It only draws and asks its place, but its words and pictures name tiles and slides.
- `templates/finder.js` (44 lines): One small field that finds something by a word and lists what fits, with its keys.
  - Worth knowing: Read together with the cards of a table in one script, though the pivot asks it too.
- `templates/styles/ib.css` (25 lines): How the one small icon button looks, and the small tag and arrows of a field for figures.
  - Holds pieces of other parts: Right panel: the field of a figure (lines 11-24).
  - Worth knowing: Must stand before the other stylesheets, twice in the page.
  - Why this place: The button is the screen's; the second half dresses the field of a figure in lists and panels.

## Its pieces in other files

- About this data, rows behind a figure: in `templates/views/lib/widgets/reading.js`, lines 1-221.
- The window Create a chart: in `templates/views/lib/widgets/options.js`, lines 440-558.
- Lists and rows of buttons: in `templates/shell/views.js`, lines 127-196.
- Window, twin: in `templates/styles/portal.css`, lines 2729-2780.
- The list with eyes: rows, hide, order: in `templates/views/lib/widgets/cards.js`, lines 142-187.
- Tablet pop-up: in `templates/editor/hero.js`, lines 194-229.
- How any row of controls drops its words until it fits: in `templates/barplan.js`, lines 111-133.
- The menu with a search: in `templates/editor/figin.js`, lines 38-60.
- Shared stylesheets, what is still to come: in `templates/shell.html`, lines 36-57.
- Dividers: in `templates/editor/screen.js`, lines 177-193.
- Values under a value in a list to tick: in `templates/styles/gridedit.css`, lines 134-135.
