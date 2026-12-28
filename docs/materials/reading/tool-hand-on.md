# Hand on: what the reading found

The part `packages/tool-hand-on`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/deckfile.js` (2,031 lines): Writes an editable presentation file: what the browser has drawn, or a slide's things, as the format's own shapes, tables, words and effects. Also changes a slide of an uploaded file.
  - Uses of a higher tier: Data source, The shell.
  - Written twice: Writing boxes in the same format also stands in present/shapes.js
  - Worth knowing: Two halves: 132-650 reads the screen; 652-2028 works from values and also runs without a browser (a slide's things, cover and closing, an uploaded slide changed, the empty file, sections, notes). It must know every kind of thing, so each new kind changes it.
- `templates/present/export.js` (837 lines): Writes a presentation file: each slide as shapes and words that can be changed, its transitions, steps, notes, sections and the map. Ends with the Present button and everything the rest of the app may ask of the show.
  - Holds pieces of other parts: Presenting: the Present button and all others may ask of the show (lines 710-835).
  - Uses of a higher tier: Presentation, The shell.
  - Written twice: The zip's checksum is also in templates/livecode.js
  - Worth knowing: One function of 400 lines (265-681) holds slides, map, notes and sections together. Its zip packer (682-708) serves spreadsheets too. The show cannot be asked anything until this last glued piece has run.
  - Why this place: The last part is the show's door to the app, not a file.
- `templates/filelook.js` (545 lines): How a downloaded page looks: the band on top, the foot, the bar's icons, the steps. Also the rule that makes a given logo safe by leaving out any program in it.
  - Holds pieces of other parts: Design theme and templates: the band as values: fonts, ground, old forms (lines 76-334); Values and their cleaners: the logo's cleaner (lines 389-542).
  - Written twice: functions/api/store.js holds the logo's rule word for word (compared: only the indent differs); engine/company.py the foot's cleaner
  - Worth knowing: The logo rule guards safety and must stay the same text in two places. The band is still read in three older forms.
  - Why this place: Four subjects in one file; only the third stretch is about a downloaded page.
  - The reader was not sure of its place.
- `templates/present/paper.js` (312 lines): Puts slides and dashboards on paper and into pictures: the pages to print or save as PDF, handouts with notes or lines, a picture of a slide or of one tile.
  - Uses of a higher tier: Presentation, Dashboard, The shell.
  - Worth knowing: It prints by copying the live page and removing what paper must not show, by one long list of class names (22): a new button on a tile must be added there. It presses a chart's own page arrows to print its further parts. Glued piece of the show, though it runs
    without one.
- `templates/filecut.js` (245 lines): Decides what a downloaded file may hold: only the pages chosen and only the columns, rows and names those pages need, never anything else kept in the browser.
  - Uses of a higher tier: Presentation.
  - Worth knowing: A list of allowed names: anything new that is kept stays out of a file until it is written here. It must know the kept form of every process, chart, filter and pivot, so any move of those forms touches it. It protects privacy: a slip here leaks data.
- `templates/livecode.js` (199 lines): Makes the small square code that a phone's camera reads, leading from a printed page or file to its live version, and says which address it leads to and in which corner it fits.
  - Worth knowing: Pure, and stands alone. It writes a picture file by hand (png), separate from any other picture writer.
- `templates/sourceout.js` (195 lines): What of a data source goes into a downloaded file, and the sentences that say what leaves and what stays: everything, what shows, or the cells chosen, as a workbook, plain text or paper.
  - Holds pieces of other parts: Words and the look: its sentences in French and Spanish (lines 162-194).
  - Uses of a higher tier: Data source, The shell.
  - Worth knowing: The rules (19-91) are values only and could stand apart from the window (92-159).
  - Why this place: It is handing on, but of a data source alone: it asks the source's page for its sheet, tabs and records.
- `templates/anywhere.js` (140 lines): Lets one live chart be placed on any other web page: writes it into an address, gives the code to paste, and shows that chart alone when such an address is opened.
  - Holds pieces of other parts: Links between documents: a description cleaned, written into an address and read back (lines 28-79); What runs at the web address: the page that shows one tile alone (lines 82-105).
  - Uses of a higher tier: The shell.
  - Worth knowing: Its packing of values into an address also serves a link to a view. It starts itself as the page loads.
  - Why this place: Neither. It hands a chart out to a web page; writing and reading the address is a rule of links, the chart itself is drawn by the engine.
- `templates/sourcepaper.js` (135 lines): Puts a table on paper: breaks words into lines, fits the columns, cuts the rows into pages, shows a preview and prints.
  - Holds pieces of other parts: Words and the look: its sentences in French and Spanish (lines 123-134).
  - Uses of a higher tier: The shell.
  - Worth knowing: It knows no data source: any table handed to it prints. A second maker of printed pages beside present/paper.js, which copies what is drawn while this one works its pages out.
- `templates/sendto.js` (86 lines): Where a tile or slide can be sent, what lands there, and a one-time move of an old personal dashboard.
  - Holds pieces of other parts: Keeping and sharing: the old one moved (lines 68-83).
  - Uses of a higher tier: Dashboard.
  - Written twice: Tilecopy also says what lands on another dashboard
  - Worth knowing: Knows dashboards by the form of their key.
  - Why this place: Sending a thing on to another document; no hand on the page is in it.
- `templates/views/lib/widgets/handon.js` (77 lines): Hands a dashboard on: its tiles as things for slides, and the figures each tile shows as sheets of a spreadsheet file.
  - Holds pieces of other parts: Dashboard: the answers given to the shell (lines 60-76).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: A stretch of the one engine. It reads some figures back out of drawn tiles (a histogram, figures in a row): changing a drawing changes the spreadsheet.
  - Why this place: What it does is handing on, but it reads the engine's own list of tiles from inside.

## Its pieces in other files

- Page's file: in `templates/views/lib/kpihost.js`, lines 304-656.
- Files: pages, band, foot, code: in `templates/shell/views.js`, lines 428-716.
- The dashboard for its file: in `templates/views/lib/widgets/options.js`, lines 652-831.
- Cells for a file: in `templates/sources.js`, lines 916-1048.
- Workbook writer: in `templates/views/lib/kpihost.js`, lines 14-120.
- A formula written into a file: in `templates/fpicks.js`, lines 495-598.
- Files written: in `templates/canvas/tabletools.js`, lines 55-143.
- Things as values for a file: in `templates/views/lib/widgets/window.js`, lines 276-358.
- A copy: in `templates/viewer.js`, lines 2365-2443.
- A cover laid into a written file: in `templates/brand.js`, lines 1185-1255.
- Finished, for a file: in `templates/motion.js`, lines 320-382.
- Kinds of file, a page's own Download window: in `templates/present/deck.js`, lines 280-341.
- A presentation's Download, inside the window Present uses: in `templates/present/deck.js`, lines 361-420.
- What Download offers: in `templates/shell/settings.js`, lines 516-559.
- A file’s foot and band: in `templates/editor/sections.js`, lines 150-187.
- A tile's names cut to what a file shows: in `templates/names.js`, lines 108-145.
- File's plain shapes: in `templates/blocks.js`, lines 3720-3754.
- The same in the file: in `templates/present/shapes.js`, lines 83-117.
- What a file is told; a pivot fitted for a presentation file: in `templates/views/lib/widgets/pivots.js`, lines 81-113.
- A file’s own triggers: in `templates/recipes.js`, lines 231-255.
- A chart downloaded: in `templates/views/lib/widgets/heads.js`, lines 1-23.
- Its rows as a spreadsheet: in `templates/views/sheet.js`, lines 76-93.
- What Present and Download offer for a kind of page: in `templates/barplan.js`, lines 134-142.
- As a file: in `templates/editor/tabletools.js`, lines 229-237.
- A picture put on the clipboard: in `templates/views/lib/widgets/headdraw.js`, lines 114-121.
- The printed table: in `templates/styles/gridedit.css`, lines 131-133.
