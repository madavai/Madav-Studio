# Keeping and sharing: what the reading found

The part `packages/ground-keeping`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/workspace.js` (536 lines): Describes everything a person keeps as one document, for backup and restore. It also holds the home's folders, the bin, and the rule for unused sources.
  - Holds pieces of other parts: The shell: the home's folders and where a document stands (lines 88-197); Data source: which unused sources are set aside (lines 235-283).
  - Uses of a higher tier: The shell.
  - Worth knowing: It replaces the browser's own way of writing to its store for the whole page (73-83), so it must load early, before anything is kept.
  - Why this place: The document and its cleaning are keeping; the folders are the home's and are written into the page.
- `templates/join.js` (326 lines): Joins what two open tabs of the browser changed in the same thing, so neither takes the other's work away, and keeps every tab's copy of what is saved the same.
  - Worth knowing: Two layers in one file: pure joining of values (52-191) and the talk between tabs (192-323). Tabs left open from an older version of the app are still answered, so its messages may not change form in a move.
- `templates/versions.js` (230 lines): Keeps earlier versions of a document in the browser's database, sharing the parts that did not change, decides which are kept and for how long, and tells what a save did.
  - Holds pieces of other parts: Counting and data rules: rows and columns of two states matched (lines 95-135); Undo and versions: what a save did, said in words (lines 136-154).
  - Uses of a higher tier: Data source, Undo and versions.
  - Worth knowing: It asks the data sources for how a record is cut into parts (sources.js); that rule must come down first.
  - Why this place: Nothing here is seen: it is how versions are kept and worked out; the list a person sees is another file.
- `templates/shell/mine.js` (194 lines): Carries a person's own work to the shared store and takes it back on another device: plans, boards, typed figures, and dashboards with their figures.
  - Holds pieces of other parts: Dashboard: a dashboard packed, sent, put in place (lines 22-143).
  - Uses of a higher tier: Dashboard, Data source, The shell.
  - Written twice: The short sign of a text (148) is also in shell/shared.js and four other files
  - Worth knowing: Presentations are not carried yet. It changes the reading store's functions while running (189-190). Glued piece.
  - Why this place: Keeping with the host: nothing is drawn. But a third is about dashboards.
- `templates/unsaved.js` (100 lines): Keeps on the device what was typed and not saved yet, and does it again when the page is opened next. It also tells everyone who asks that the page is about to be hidden or closed.
  - Holds pieces of other parts: Formulas: a sheet's typed changes written as values and done again (lines 58-62, 69-96).
  - Uses of a higher tier: Data source.
  - Worth knowing: It asks the data sources how a day is written. The second cut is about a sheet's rules and should stand beside them wherever the sheet's rules go. It listens to the browser's own hiding and closing of the page.
- `templates/leftas.js` (39 lines): Remembers on this device how each dashboard was left (filters, tab, saved view, controllers), so that it opens that way next time.
  - Worth knowing: One thing is not ground: it counts every press and key in the window to know whether a person acted in this tab. That must be handed in from outside. It does nothing in a downloaded file.
  - Why this place: It only keeps and gives back one value per dashboard; what to do with it is decided on the page.
- `templates/dbopen.js` (22 lines): The one place that opens the browser's own database, for everything the app keeps there.
  - Worth knowing: Uses the browser's storage but no screen.

## Its pieces in other files

- The database, read and written: in `templates/shell/slides.js`, lines 232-585.
- The browser's store, unsaved typing: in `templates/ingest.js`, lines 2854-3004, 3075-3241.
- The work saved in the drive and continued from it: in `templates/shell/drive.js`, lines 141-279.
- The company's theme shared through the store: in `templates/shell/themes.js`, lines 491-614.
- Answers kept between visits: in `templates/shell/views.js`, lines 1-107.
- The shared store: in `templates/shell/shared.js`, lines 116-210.
- The saved copy: parts, timing, newer copy, status words: in `templates/drive.js`, lines 108-194.
- Parts: in `templates/sources.js`, lines 1049-1135.
- Two tabs joined: in `templates/shell/slides.js`, lines 42-105.
- One’s own icons: in `templates/icons.js`, lines 228-289.
- Backup: in `templates/shell/documents.js`, lines 2763-2812.
- Keeping: in `templates/editor/head.js`, lines 864-906.
- Joining lists: in `functions/api/store.js`, lines 44-76.
- The name a page's answers are kept under: in `templates/views/sheet.js`, lines 29-51.
- Read and kept: in `templates/collect.js`, lines 64-82.
- The old one moved: in `templates/sendto.js`, lines 68-83.
- What is kept on this device: in `templates/ideabox.js`, lines 32-46.
- How long kept: in `engine/company.py`, lines 525-538.
- The talk kept: in `templates/assist.js`, lines 203-213.
- The looks used last, kept on this device: in `templates/tcards.js`, lines 92-101.
- A kept record counts as a change: in `templates/shell/settings.js`, lines 561-569.
- Small choices kept on this device: in `templates/gridsheet.js`, lines 653-654, 1333.
