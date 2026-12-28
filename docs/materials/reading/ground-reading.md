# Reading a file: what the reading found

The part `packages/ground-reading`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/ingest.js` (3,270 lines): Reads any file of figures into plain values, also in the background, and keeps the browser's saved files.
  - Holds pieces of other parts: Values and their cleaners: a record: newer file, added rows, changed kind (lines 939-950, 2107-2558); Counting and data rules: front page totals (lines 1121-1156); Keeping and sharing: the browser's store, unsaved typing (lines 2854-3004,
    3075-3241).
  - Uses of a higher tier: Data source, Dashboard.
  - Written twice: Figures and days: templates/cells.js; the reading: engine/ingest/table.py
  - Worth knowing: BestT (line 1903) is never declared, so it is global. For the five fixed readers (970-1534) I found no caller in templates; checks use them. The background reader starts this whole script again.
- `templates/brand.js` (1,798 lines): The company's names, words and colours, and the reader that turns a slide of a presentation file into a drawing and values.
  - Holds pieces of other parts: Words and the look: names, words, colours, look (lines 31-74, 1410-1560, 1696-1726); Hand on: a cover laid into a written file (lines 1185-1255); Values and their cleaners: cleaner of drawings (lines 1561-1695, 1727-1745).
  - Uses of a higher tier: A free page, Hand on.
  - Written twice: Settings rules: engine/company.py; drawing cleaner: functions/api/store.js; unpacking: templates/ingest.js
  - Worth knowing: It stops with an error without the slides' canvas. As it loads it rewrites the page's texts.
  - Why this place: About 1,250 of 1,797 lines read presentation files; the settings, words, colours and look are the small rest: ground-words.
- `templates/deckread.js` (792 lines): Reads a presentation file slide by slide into plain values: places, words, pictures, tables, charts and notes. It names what cannot come along.
  - Holds pieces of other parts: Words and the look: the sentences for what is left out (lines 70-94).
  - Uses of a higher tier: A free page, Media.
  - Worth knowing: It is built on the slide reader inside templates/brand.js and replaces pieces of it, so the two move together. It asks the slides' canvas for patterns, word boxes and web addresses, and two more scripts for which chart to draw and how things appear.
- `engine/ingest/table.py` (767 lines): Reads a table out of any file people hand over (workbook, text, web page, list) and understands untidy headings, figures, days and currencies.
  - Written twice: templates/ingest.js: files, columns, figures, months, currencies, number formats of a workbook.
  - Worth knowing: It knows less than its twin by design (no formulas, no merged cells, no notes under a table), so the two are alike only where the checks compare them.
  - Why this place: A double: its own text says it is the page's reader function by function; it is the base of five readers here.
- `templates/canvas/sheetbook.js` (396 lines): Reads a spreadsheet file: its sheets, cells, formats, formulas, filters and colour rules, and turns a chosen range into a table as values.
  - Holds pieces of other parts: How a figure and a date are written: a file’s number format as the app’s own (lines 51-111).
  - Why this place: It takes a file’s text in and gives values out, with no screen; the table is only what it hands over.
- `engine/ingest/chargeback.py` (301 lines): Reads a cost export with untidy headings and turns it into rows by month, person, project and cost centre, with its totals.
  - Holds pieces of other parts: Counting and data rules: kind of work, vendor names, totals (lines 131-261); The page builder: keeping the page it came from (lines 264-280).
  - Written twice: templates/ingest.js: the same reader, to be changed together.
  - Worth knowing: Its link back leads to a page of the app that no longer exists. It adds amounts the plain way, not by the exact rule.
  - Why this place: A double: the page's reader holds the same columns and rules in another language.
- `templates/sketch.js` (200 lines): Reads rough strokes by fixed rules as one of thirteen simple drawings, and says which figures a drawn chart is filled with.
  - Holds pieces of other parts: Chart: what every chart shares: figures for a chart (lines 188-197).
  - Worth knowing: Names the living block that stands for each chart (27).
  - Why this place: Neither Shape nor bring in: strokes in, readings out, no screen; it names charts, a table and a text as well as shapes.
- `engine/ingest/chr.py` (157 lines): Reads a list of change requests, one row each, and keeps every one with its effort and its date.
  - Written twice: templates/ingest.js: the same reader, function by function.
  - Worth knowing: What it writes is put on no page by the build I read.
  - Why this place: A double: the page's reader (another lot) says itself that it follows this one function by function.
- `engine/ingest/resources.py` (154 lines): Reads the list of people, one row each, and keeps who is here, since when and in which team.
  - Written twice: templates/ingest.js: the same reader, function by function.
  - Worth knowing: It also holds the one rule that reads a day, which two other readers borrow: that rule belongs with the shared table reader.
  - Why this place: A double: the page's reader (another lot) says itself that it follows this one function by function.
- `engine/ingest/projectplan.py` (143 lines): Reads a project plan, one row for each project and person, with dates and planned cost.
  - Written twice: templates/ingest.js: the same reader, function by function.
  - Worth knowing: What it writes is put on no page by the build I read; the page script its text names is gone. It borrows its reading of a day from the people reader.
  - Why this place: A double: the page's reader (another lot) says itself that it follows this one function by function.
- `engine/ingest/incidents.py` (136 lines): Reads tickets counted by month, one row for each year, type and group, and joins rows that come twice.
  - Written twice: templates/ingest.js: the same reader.
  - Worth knowing: What it writes is put on no page by the build I read; the page script its text names is gone.
  - Why this place: A double: the page's reader (another lot) has a stretch named after this one.
- `templates/canvas/wordsin.js` (125 lines): Reads words copied in another program into clean text values: bold, links, lists, line by line; never runs or shows the copy.
  - Worth knowing: Uses the style reader of the table paste in canvas/tabletools.
  - Why this place: Text in, values out, no screen.
- `templates/pictures.js` (98 lines): The one rule for a picture brought in: which files, how large, made smaller to what each place keeps, and the words when refused.
  - Written twice: canvas/files 198-212 reads a picture’s size from its bytes itself
  - Worth knowing: Its list (34-44) names who keeps what. Draws unseen in the browser.
  - Why this place: A file in, values out; things and tools of every kind use it, so it must lie below them.
- `engine/ingest/leadership.py` (28 lines): Takes a leadership page that was changed in the browser and saves its people and photos back into the project.
  - Worth knowing: The page it reads left the app: the page of today has no such block, so only an old file can be read. Likely to be deleted, on the owner's word.
  - Why this place: No double of a file's reader: it reads back a page of the app itself.
- `engine/ingest/__init__.py` (2 lines): One line that names the folder of readers. It does nothing by itself.
  - Why this place: No rules here, so nothing of it is a double.

## Its pieces in other files

- A file's formula taken in: in `templates/formula.js`, lines 1889-2050, 2167-2179.
- A drawing file read into outlines as values: in `templates/canvas/forms.js`, lines 555-727.
- Text and web page read into plain slides, and which kind a file is: in `templates/deckin.js`, lines 16-133.
- The language a workbook writes months in: in `templates/formula.js`, lines 2051-2159.
- Pasted cells: in `templates/canvas/tabletools.js`, lines 225-309.
- Says what each data file holds and where it came from: in `engine/__main__.py`, lines 32-37.
