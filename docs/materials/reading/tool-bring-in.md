# Bring in: what the reading found

The part `packages/tool-bring-in`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/canvas/files.js` (980 lines): Turns old-form tiles, and slides of an uploaded presentation file, into things of a slide; lays things out again.
  - Holds pieces of other parts: Presentation: old tiles and slides carried over (lines 2-350); A free page: laid out again, room for a thing (lines 352-445).
  - Worth knowing: 185-253 convert dashboard tiles. Fitting and ungrouping rules (459-487, 582-606) are layout rules in the middle.
  - Why this place: Old-form tiles are a third; the larger part reads a file’s shapes into slide things.
- `templates/editor/files.js` (613 lines): Brings files in (slides, spreadsheet, web design, pasted figures); also the Effects and Arrange cards and the one reader and writer of panel values.
  - Holds pieces of other parts: Right panel: page number (lines 247-253); Appearance: effects (lines 254-329); Right panel: short cards (lines 331-370); Appearance: fill (lines 372-408); Right panel: values read, put (lines 409-608).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: The editing screen’s script ends in this file, so it must stand last.
  - Why this place: Under half brings in; the rest is the panel.
- `templates/bringin.js` (399 lines): The one way a file comes into the app: upload, the newest file of a folder, a drive, or a file dropped on a place. It opens the choosers, checks that the file fits and hands it to the place that asked.
  - Uses of a higher tier: The shell.
  - Worth knowing: The rules (97-154) are pure, the rest draws. It reaches up only to say a line at the foot of the app. The list of what can be made names slides, data, logo, backup, so it knows the names of processes. Folder and drive are filled in later by two shell files
    (watched.js, drive.js).
- `templates/shell/drive.js` (355 lines): Signs in to a person's cloud drive, lets them choose a file there, and, as a second subject, saves all their work into that drive by itself and brings it back on another device.
  - Holds pieces of other parts: Keeping and sharing: the work saved in the drive and continued from it (lines 141-279); The shell: its status, notes and row in Settings (lines 280-354).
  - Uses of a higher tier: Data source, The shell.
  - Worth knowing: The only file that talks to drive makers' web addresses, written into the code. Signing in is shared by both subjects. Glued piece of the shell.
  - Why this place: More than half of it is keeping the work in a drive, not bringing a file in.
  - The reader was not sure of its place.
- `templates/deckin.js` (235 lines): Reads a presentation file, a plain text with headings or a web page into simple slides, and can lay crowded slides out again by fixed rules or pick out their tables of figures.
  - Holds pieces of other parts: Reading a file: text and web page read into plain slides, and which kind a file is (lines 16-133).
  - Worth knowing: No drawing, but it needs the browser's own reader of web pages. Whether a text is a figure is a small test of its own here, beside the reader's rule in ingest.js. The sentences said to the reader stand in the code.
  - Why this place: The first half turns a file into values (reading), the second half is what bringing in offers to do with them.
- `templates/drive.js` (196 lines): The rules for choosing a file in a person's own drive, and for keeping a saved copy of all their work in that drive: when to save, what changed, what to ask when another device saved later.
  - Holds pieces of other parts: Keeping and sharing: the saved copy: parts, timing, newer copy, status words (lines 108-194).
  - Written twice: engine/company.py cleans the same drive settings for the build
  - Worth knowing: The rules hold English sentences for the screen. Named like a second file, shell/drive.js, which does the acting.
  - Why this place: Two subjects: a file chosen in a drive is bringing in, the saved copy of the work is keeping.
- `templates/opendeck.js` (194 lines): Opens a presentation file as it is: lays its slides out, makes its pictures, brings its charts to life, and says slide by slide what did not come along. Holds the window with the ways to use the file, and About this presentation.
  - Uses of a higher tier: Presentation, Data source, The shell.
  - Worth knowing: The making (20-100) and the windows (102-191) could part. It keeps chart figures as a data source, so bringing in a presentation reaches into two processes. It borrows windows, buttons and limits through a set handed over by the shell's presentations
    (decks.js).
- `templates/editor/pastein.js` (170 lines): Takes what is pasted: cells become a table, figures a living block, words a text with their looks, a picture a picture; what fits nowhere is said.
  - Holds pieces of other parts: The workbench and the hands: own copy, keys (lines 13-36); Text: size of pasted words (lines 127-136).
  - Why this place: A paste brings something in from outside, as a file does; only copy and paste inside the screen (13-36) is the workbench’s.
- `templates/pasteany.js` (136 lines): Says what a paste is: words, a picture, a table or figures; sets the cells out, names missing headings and proposes a chart or living block.
  - Written twice: templates/ingest.js reads a cell as a number and splits a pasted table by its own rules too
  - Worth knowing: A second, simpler reader of numbers, used only to decide whether a paste is figures; the two can disagree. Writing cells as text with commas stands in deckin.js and opendeck.js as well.
- `templates/watch.js` (135 lines): The rules for a data source that follows a folder or a file in a drive: which file is newest, what is told, what is used by itself, what is refused.
  - Written twice: Writing a day and hour by hand with English month names also stands in templates/drive.js and shell/archive.js
  - Worth knowing: Pure rules, though the sentences for the notice are written here in English.
- `templates/deckappears.js` (123 lines): Turns the entrances and exits a presentation file gives its things into the app's own steps, and counts what cannot be played as the file had it.
  - Worth knowing: No screen, but it knows the slide's things and steps by their inner form, so it cannot stand in the ground.
  - Why this place: Bring in. It reads no file: it takes what was read and lays it onto a finished slide, asking the slide for its limits and its groups of points.
- `templates/deckcharts.js` (112 lines): Turns a chart read from a presentation file into a table of figures and a live chart drawn from it, says what is drawn another way, and checks that no figure was lost.
  - Worth knowing: Knows the names of all chart forms and their options; a new or renamed form must be followed here.
  - Why this place: Bring in. The file is already read; this chooses one of the app's chart forms and writes a chart's description, asking the maps whether names are countries.

## Its pieces in other files

- Typed figures, sources, new chart: in `templates/views/lib/widgets/model.js`, lines 162-387.
- Bring in: in `templates/shell.css`, lines 747-861.
- Large file: in `templates/shell/documents.js`, lines 91-163.
- Cells copied and pasted: in `templates/editor/tables.js`, lines 325-383.
- Typed figures edited: in `templates/views/lib/widgets/window.js`, lines 375-405.
