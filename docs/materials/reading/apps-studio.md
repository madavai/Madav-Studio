# The shell: what the reading found

The part `apps/studio`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/shell.css` (4,541 lines): The look of the page, its windows, editing screen, side panel, show and Help.
  - Holds pieces of other parts: Presenting: show (lines 198-429); Bring in: bring in (lines 747-861); A free page: canvas, twin (lines 1481-1653); The workbench and the hands: editing (lines 1655-1968); Right panel: panel (lines 2796-2919); The reader of a downloaded file: file
    (lines 3377-3436); Find, ideas and help: Help (lines 3493-3854).
  - Written twice: Menu, rail, window, field, card, canvas: styles/portal.css
  - Worth knowing: Order matters. Fault: motion pz-rise named twice (269, 449): slide change Rise plays the notes move; hs-swt twice (3827, 4076).
  - Why this place: Split it; about 25 parts, no one owner. Cut: main blocks only.
  - The reader was not sure of its place.
- `templates/views/home.js` (1,620 lines): The front page: every document as a tile, folders, search, the band, arranging; also a presentation's page of slides, cover and closing.
  - Holds pieces of other parts: Text: figures count up (lines 28-105); Data source: source tiles (lines 1100-1150); Presentation: page of slides (lines 1417-1546).
  - Written twice: Slide arrows: views/lib/slide.js too.
  - Worth knowing: Calls three other processes. Saves by itself. Still reads blocks of deleted pages.
  - Why this place: Nearly all of it lists, files and names documents.
- `templates/shell/templates.js` (1,160 lines): The New screen where a dashboard, presentation or data source is started; presentation files brought in; templates and layouts of slides.
  - Holds pieces of other parts: Presentation: a file becomes slides (lines 1-209); Design theme and templates: templates, themes (lines 210-361); Presentation: slides, layouts (lines 808-1033); Design theme and templates: template files (lines 1034-1106); Presentation: what
    others may ask (lines 1107-1159).
  - Worth knowing: Publishes the presentations' list of functions. Glued piece.
  - Why this place: Mostly starts things of three processes, so it stands above them; bringing in is a fifth.
- `templates/shell/views.js` (718 lines): Shows a page for an address, with back and forward, full screen and light or dark; draws short lists as buttons; keeps worked-out answers between visits; and writes downloaded files.
  - Holds pieces of other parts: Keeping and sharing: answers kept between visits (lines 1-107); Parts of the screen: lists and rows of buttons (lines 127-196); Hand on: files: pages, band, foot, code (lines 428-716).
  - Worth knowing: The file writer copies the app's scripts into the file by name, so moving any script changes it. Glued piece.
  - Why this place: Four subjects; the last 290 lines write files.
  - The reader was not sure of its place.
- `templates/shell/settings.js` (570 lines): Settings: text size and weight, font, brand colour, language, backup, web address and the rest, and how they are laid on every page. Also what the Download button offers for the page shown.
  - Holds pieces of other parts: Typography: fonts of the device, sizes and weights (lines 1-159); Hand on: what Download offers (lines 516-559); Keeping and sharing: a kept record counts as a change (lines 561-569).
  - Worth knowing: The font list (437-506) is also the editing screen's. Text size reads every stylesheet and writes its sizes again (95-132). Glued piece.
  - Why this place: Settings is the shell's; the fonts and Download are not.
- `templates/shell/bar.js` (486 lines): The top bar and, on a phone, its menu and tab bar: which buttons show, where they stand, and the pencil that opens editing. Also keeps the filters a reader saves for a page.
  - Holds pieces of other parts: Filter: a page's saved filters, kept in the browser (lines 307-352).
  - Worth knowing: It creates the object every other script calls the shell (298-303), so nothing that asks the shell can run before it. Buttons of one's page are moved into the page and back. Glued piece of the shell.
  - Why this place: All the bar but one stretch, which keeps saved filters.
- `templates/shell/shared.js` (475 lines): What the shell does last: hide and order tiles, home actions, who reads, the trail of changes, the shared store, the assistant's hands, the start of the app.
  - Holds pieces of other parts: Who may see and change: who reads (lines 46-89); One door for every action: the trail of changes (lines 91-115); Keeping and sharing: the shared store (lines 116-210); Find, ideas and help: what the assistant reads and makes (lines 212-461).
  - Written twice: The store's answers follow functions/api/store.js
  - Worth knowing: The assistant's part makes dashboards and slides itself. Glued last.
  - Why this place: Seven subjects; the largest: the assistant.
  - The reader was not sure of its place.
- `templates/shell/archive.js` (388 lines): Archive and Recently deleted for every document. Also the log of actions and decisions, links to saved views, the keys, and the short help window.
  - Holds pieces of other parts: Presentation: put away, back (lines 94-115); Data source: the same for sources, dashboards (lines 116-204); Working together: actions, decisions (lines 239-312); Links between documents: saved view (lines 313-344); Find, ideas and help: keys,
    help (lines 345-387).
  - Worth knowing: Dashboards and sources are put away by one code (116-204). Glued piece.
  - Why this place: Only the shelf is the shell's.
  - The reader was not sure of its place.
- `templates/homeplan.js` (173 lines): The home's rules: the order of tiles and folders, what each small tile shows, the turning figures. Also reads a written figure and writes it at each moment while it counts up.
  - Holds pieces of other parts: How a figure and a date are written: a written figure read (lines 91-96); How a figure and a date are written: a number written the same way (lines 147-156).
  - Worth knowing: living.js looks up at the home for how a counting figure is written; by the comment the motion engine does too.
  - Why this place: Writing a counting figure is asked by living sentences too, so it belongs lower.
- `templates/barplan.js` (145 lines): Decides which icons the top bar shows, in which order, on a computer, a tablet and a phone. Also decides how any row of controls shrinks to icons, and which files Download offers for each kind of page.
  - Holds pieces of other parts: Parts of the screen: how any row of controls drops its words until it fits (lines 111-133); Hand on: what Present and Download offer for a kind of page (lines 134-142).
  - Worth knowing: The shrinking rule is measured and applied by another file (rowfit.js), so the two must move together.
  - Why this place: The bar's plan is the shell's, but the rule that shrinks any row and the table of what can be downloaded are asked from all over the app.
- `templates/shell/example.js` (87 lines): Gives every browser the made-up example company once, brings unchanged pieces up to date with a new version, and never gives back a piece the person deleted.
  - Worth knowing: It loads the page again after giving the example. Marked in its comment as temporary, for testing. Glued piece of the shell.
- `templates/shell/basket.js` (82 lines): The floating basket of charts collected while reading, and what can be made from it: a new dashboard, a new presentation, or added to what shows.
  - Worth knowing: What the basket holds is in templates/collect.js. It writes into a dashboard's kept arrangement directly (28, 53), past the dashboard's own code. Glued piece of the shell.
  - Why this place: It makes a dashboard and a presentation alike, so it uses two processes; only the shell may do that, and it works while reading, not editing.
- `templates/shell/admin.js` (81 lines): The window Admin Control in Settings: a switch for each capability on dashboards, on slides and in the data place.
  - Worth knowing: It draws the switchboard's one table and holds no rule of its own. One of the twenty pieces glued into the shell's one script, sharing hidden names (say, card, el, shared).
- `templates/docicon.js` (34 lines): Which icon stands for a document, the default of its kind or the one a person chose, and the cleaning of the kept choices.
  - Worth knowing: Pure rules. The icon's own cleaner is handed in by the caller.

## Its pieces in other files

- Home: in `templates/styles/portal.css`, lines 1895-2067.
- The home's folders and where a document stands: in `templates/workspace.js`, lines 88-197.
- Documents, folders: in `templates/shell/documents.js`, lines 1-90.
- Its status, notes and row in Settings: in `templates/shell/drive.js`, lines 280-354.
- Addresses and names: in `templates/shell/head.js`, lines 1-70.
- Names; opening the editor: in `templates/shell/decks.js`, lines 967-1018.
- Going there, laying the view, the Back button: in `templates/chapters.js`, lines 41-82.
- The address caught before the shell reads it, and what is said: in `templates/viewlink.js`, lines 39-53.
