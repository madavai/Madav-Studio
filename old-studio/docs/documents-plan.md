# The plan of Documents

Made by `docs/briefs/documents/plan.py` from `plan.json` and `design.md` beside it; never typed here. 25 December 2026. **Approved by the owner on 25 December 2026, not started, nothing is built**; what he asked and
decided: `docs/boards/8-living-documents.md`. The page with the mock: `docs/briefs/mocks/documents.html`. Every worker begins with `docs/briefs/documents/WORKER.md`.

40 steps now, each one worker session, and 7 for later. 110 things people do in a word processor: 48 there already, 19 has to grow, 24 new, 6 comes with the slides' round, 13 left out.

## The design

**One sentence**: a document is one long text with things standing in it, laid out on pages, opened in the editing screen of slides and
dashboards, drawn and changed by the engines they use.

### What is built, what is there

| Piece | Today | For Documents |
|---|---|---|
| The table of tools and Admin Control (`templates/core.js`, `register.json`) | three surfaces | a fourth, Documents |
| The editing screen (`templates/editor/`) | slides, a design theme, a dashboard, the home's band | used: a document opens as a dashboard does, its own store standing in for the slides' (`dashSL`, `heroSL` are the models) |
| Typing (`editor/typing.js`) | caret, words chosen across paragraphs, Undo by words, lists, other keyboards | used; the limit of 2,000 letters lifted for documents alone |
| A paragraph (`canvas/model.js`: `paras`, `runs`, `pf`, `mk`) | words, looks, indents, numbers | used; new: a style of its own, a thing in it |
| The rail, the right panel, the one table engine, the one chart engine, blocks, figures, filters | on slides and dashboards | used |
| Page size, footer, page number, cover, ground, logo, fonts, colours | in the design theme | used |
| Print, PDF, the downloaded page, versions, find, templates, Send to | one of each | used, each taught to read a document |
| **A text that goes on from page to page** | none | **new** (`canvas/flow.js`) |
| **A thing between two paragraphs, words around it** | none | **new** (the same file) |
| **Reading and writing a word processor's file** | a presentation's file | **new** for the text part, on the same ground (`wordread.js`, `wordfile.js`) |

### How a document is made

In the code a document is a **folio** (the word `document` is taken by the home's files); on the screen it is always "document".

- **Its record** `folio:<id>` stands in the browser's store where large data sources stand, never in the small one: a long text does not fit
  there. The list of names is small and stands with the lists of slides and dashboards. Both go through one cleaner, `PORTAL.flow.clean`, and the shared store's rule beside it.
- **Its values**: `{ v, title, theme, page: { w, h, m }, paras: [...], objs: [...], filt }`. `paras` are the canvas's own paragraphs. A
  thing in the text is a paragraph whose words are one stand-in letter and which names an object of `objs`; so choosing, cutting, Undo and
  paste treat it as a letter and nothing in the typing engine has to know of charts. `objs` are the canvas's own objects, live figures and
  charts as references, never a copy.
- **Its pages** are not kept, they are worked out: `PORTAL.flow.pages(heights, page)` is a rule of values, given the heights the browser
  measured. A change works out the pages from its paragraph on.
- **On the screen** it stays one text for the browser, so the caret and the choice cross pages by themselves. The sheets stand behind it;
  the room between two pages is an element inside the text of the kind a list's number is today, which the typing engine passes over (`skip` in `typing.js`).
- **The files** are read and written by rules without a screen: bytes in, a document's values out, and back. They are checked in Node.

### Decided here, for the owner to correct

- **Always live** (his word, 25 December): a figure follows its data; a PDF, a word processor's file and a signed copy keep those of the day.
- **Later, on his word (25 December)**: footnotes, captions, and an imported file that looks exactly the same (DOC20, which needs the footnotes).
  Until then a file comes in with all its content and a close look. **Dropped for now**: importing a PDF. Saving as a PDF stays.
- The typing engine is not copied. Where a document needs more of it, the slide's text gets it too, or a switch says who has it.
- Nothing from outside is taken in: no editor, no reader of files of someone else.

### Where it can go wrong

1. **Typing on pages** (DOC3a to DOC4c). Measured so far: 100,000 letters in one text without pages, about 16 ms a letter, on a computer. Not
   measured: with pages, with charts, on a phone, saving. DOC4c is a trial of its own that ends with a yes or no; nothing is built on it before the yes.
2. **A file of others** (DOC18a to DOC19b). Its content has to arrive whole; its look comes close, and what differs is said.
3. **The slides' files change at the same time** (`templates/editor/`, `templates/canvas/`). Documents gets files of its own (`flow.js`,
   `folio.js`, `folios.js`); a step names the lines it needs in a shared file, and the merges go one at a time.

### The order, and when it starts

- **Up to the trial DOC4c** most steps go one after the other: they touch the same files, and each stands on the one before.
- **Beside them**, from DOC2a on, the reader of a word processor's file (DOC18a, DOC18b): new files that meet nobody.
- **After DOC5a** many steps are free at once; no more than three of those that write in `flow.js` and `folio.js`.
- **A step is one session.** None is larger than medium. One that proves too large is cut early, at a point where what is merged works by itself.
- **When it starts (the owner, 25 December 2026)**: "Don't start anything. Let's approve the plan and keep it ready [...] I want to start these new projects
  after the data topic is completed." So: after the data topic and the fixes of what exists are done, and on his "start building".

## The cards of the right panel

What is chosen decides the cards, as on a slide. The cards of today are named as in `docs/briefs/PN1-list.md`.

| Chosen | Its cards, there today and used as they are | Step |
|---|---|---|
| Words | Styles, Typography, Paragraph, Lists, Letters, Leads to, Living sentence, In words | DOC3b |
| A text box | The same, with Text box, Box, Effects, Depth and light, Material | DOC5c |
| A table | Look, Number, Cell style, Colour by value, Table style, Rows and columns, Cells, Tidy, Formula, Table, Effects | DOC5a |
| A chart | Chart, What it counts, Grouped by, Filters of its own, Left out, Numbers and dates, Targets and colours, Labels, legend and scale, Look, Callouts, Then and now, Typography, Fill, Border, Effects | DOC5a |
| A living block | Block, What it counts, Grouped by, Filters of its own, Style, Colours, Labels and figures, Members, Shape, Notes and stamp, Typography, Fill, Border, Effects | DOC5c |
| A picture | Picture, Window, Appearance, Effects, Depth and light, Material | DOC5c |
| A shape | Look, Fills to a figure, Fill, Border, Line style, Text in the shape, Typography, Styles, Effects, Depth and light, Material | DOC5c |
| An icon, a logo | Icon or Logo, In words | DOC5c |

| New card | What it holds | Step |
|---|---|---|
| **Document** | Nothing chosen: its theme, its filter, header line and footer, words counted. From today's This slide, Theme and Background | DOC3b |
| **Page** | A4, A5, Letter or own size, margins, page numbers | DOC4b |
| **Place** | How a thing stands in the text: in the line, left, right, whole width; its size. It takes the place of Size and position | DOC5b |
| **Part** | Sideways or upright, columns, from here on | DOC9 |
| **Contents** | Which headings, page numbers, dots | DOC12b |
| **Slide, Dashboard** | Which one is shown, and the way to open it | DOC15a |

**Not in Documents**: Appears, When … then, Motion, Motion style and Play through time are about presenting. Arrange (in front, behind) shows only where a thing stands beside the text.

## What can go on at the same time

| After | Steps |
|---|---|
| the start | DOC1 A column for Documents |
| group 1 | DOC2a What a document is, and how it is kept |
| group 2 | DOC2b A document on your home, DOC18a Read a Word file: paragraphs and styles |
| group 3 | DOC3a Typing in the editing screen |
| group 4 | DOC3b A style for each paragraph, and the card Document, DOC3c Saving a long text, measured, DOC4a Pages under the text |
| group 5 | DOC4b The card Page, the pages at the left, the theme's parts, DOC18b Import |
| group 6 | DOC4c The trial: does typing on pages feel right?, DOC16a Header line, a box around a paragraph |
| group 7 | DOC5a A table and a chart between paragraphs, DOC10a Lists as you type, DOC12a Headings at the left |
| group 8 | DOC5b The card Place: size, side, cut and paste, DOC5c The rest of the rail, DOC6a Live figures in a sentence, DOC8a A paragraph over two pages, DOC10b Headings numbered 1.1, tabs, DOC16b Words counted, symbols, quotes, text to table, DOC17a Find and replace |
| group 9 | DOC6b One filter over the document, DOC7a Read it, print it, PDF, DOC8b A table over many pages, DOC11 Words around a thing, DOC12b A contents page, DOC15a Slides and dashboards inside, DOC17b Earlier versions, DOC17c Templates, DOC19a A Word file: tables and pictures, DOC21a Save as a Word file: the text |
| group 10 | DOC7b A web page that stays alive, DOC9 Sideways pages and columns: the card Part, DOC15b Send to a document, DOC21b A Word file: tables, pictures, charts |
| group 11 | DOC19b A Word file: the page |
| group 12 | DOC22 A Word file: the page |
| group 13 | DOC25a Help, an example, three languages |
| group 14 | DOC25b The whole pressed again |

## Round 1. Write with live data

Your first version: write, add charts, tables and live figures, print and send. At its end a person can use Documents every day.

### DOC1. A column for Documents

- **What the owner gets**: Settings, Admin Control shows a fourth column, Documents. Each tool says there whether documents have it.
- **What good looks like**: Every switch of today works as before. A tool that comes later says Later and has no switch.
- **Uses, never builds again**: The one table of tools (register.json, core.js) and Admin Control, which draws itself from it.
- **The work, in this order**:
  1. Add the surface to the table's rules and to the three places that clean the switches.
  2. Give each of the table's rows its word for Documents: later with its step, or none for what is about presenting.
  3. Show the column in Admin Control, on a phone too.
  4. Bring the checks up to four surfaces, and write the rule down.
- **Not in this session**: no tool is switched on yet.
- **Files**: `templates/register.json`, `templates/core.js`, `templates/shell/admin.js`, `engine/company.py`, `functions/api/store.js`.
- **Its check**: check-core.mjs, test_core.py, test_company.py, check-store.mjs.
- **Needs**: nothing. **Size**: small.

### DOC2a. What a document is, and how it is kept

- **What the owner gets**: Nothing to see yet: the rule everything else stands on.
- **What good looks like**: 500 documents drawn at random and the hostile ones come out clean; one kept and read again is the same, value for value.
- **Uses, never builds again**: The store that keeps large data sources in the browser, part by part; The canvas's own cleaning of paragraphs and things.
- **The work, in this order**:
  1. Write the values of a document and their one cleaner: page, paragraphs, things, filter.
  2. Keep the record in the store for large things, the list of names in the small one.
  3. The same cleaner beside the shared store.
  4. Make, rename, duplicate, remove as rules.
  5. The check in Node.
- **Not in this session**: no page, no button.
- **Files**: `templates/canvas/flow.js` (new), `templates/shell/folios.js` (new), `functions/api/store.js`.
- **Its check**: check-flow.mjs (new).
- **Needs**: DOC1. **Size**: medium.

### DOC2b. A document on your home

- **What the owner gets**: Documents stands beside Presentations. New document opens the start screen you know.
- **What good looks like**: New, New document, Create: an empty document under its name. After a reload it is there. Rename, folder, duplicate, bin and Undo as for a presentation.
- **Uses, never builds again**: The home, its folders and search, the start screen, the bin (shell/archive.js).
- **The work, in this order**:
  1. Add the kind to the home's one list of kinds: the row, New's menu, a phone's bar.
  2. Add it to the start screen: empty, or from one you have.
  3. Its address, its tile with the first lines, its icon.
  4. Folder, duplicate, bin and Undo by the ways that are there.
  5. "Your documents" and "Search your documents" on the home mean every kind today: they become "Your work" and "Search your work", in three languages.
- **Not in this session**: opening shows the text only, not to be typed in.
- **Files**: `templates/homeplan.js`, `templates/views/home.js`, `templates/shell/templates.js`, `templates/shell/archive.js`, `templates/shell/folios.js`.
- **Its check**: check-homeplan.mjs, the walk's home and start blocks.
- **Needs**: DOC2a. **Size**: medium.
- **Points**: T1 Start an empty document (has to grow); T3 Start from a document you have (there already); T4 Saved by itself (there already); T5 Folders, rename, duplicate, bin, search (there already).

### DOC3a. Typing in the editing screen

- **What the owner gets**: A document opens in the screen of your slides and you type as long as you like.
- **What good looks like**: Forty pages pasted and typed in without a lag. Done, reload: all there. Undo goes back word by word, then out of the typing. A Japanese keyboard and an accent type right.
- **Uses, never builds again**: The typing engine (editor/typing.js): caret, words chosen, Undo, lists, other keyboards; The way a dashboard opens in this screen (dashSL): its own store stands in for the slides'.
- **The work, in this order**:
  1. Open the screen for a document: its store stands in for the slides', as a dashboard's does.
  2. Draw one long text on a white sheet, by the drawing a slide's text has.
  3. Hand it to the typing engine and lift the limit of 2,000 letters there, for documents alone.
  4. Join the words' Undo with the document's.
  5. Hide what a document has not: Steps, Notes, Preview's steps.
- **Not in this session**: one endless sheet, no pages; the panel shows the text as on a slide.
- **Files**: `templates/editor/folio.js` (new), `templates/editor/head.js`, `templates/editor/typing.js`, `templates/canvas/renderer.js`, `templates/canvas/model.js`.
- **Its check**: check-canvas.mjs unchanged; the walk's typing blocks on a slide.
- **Needs**: DOC2b. **Size**: medium.
- **Points**: T10 Type a text of any length (has to grow); T11 Choose words, lines, paragraphs, all (there already); T12 Undo and redo, word by word (there already); T13 Copy, cut and paste inside the document (there already); T14 Accents, other alphabets, a phone's keyboard (there already); T15 Dictate (there already); T90 Spelling marked (there already).

### DOC3b. A style for each paragraph, and the card Document

- **What the owner gets**: Title, Heading, Body and the others for the paragraph you stand in. With nothing chosen: the card Document.
- **What good looks like**: A heading set: the paragraph after it stays Body. Another theme, or a style changed in it: every heading follows.
- **Uses, never builds again**: The text's cards: Styles, Typography, Paragraph, Lists, Letters; The design theme's text styles.
- **The work, in this order**:
  1. A paragraph keeps its style by name.
  2. Its look read from the theme, what is set by hand on top.
  3. The cards Styles, Typography, Paragraph and Lists act on the paragraphs chosen.
  4. Clear the look.
  5. The card Document: theme, ground, name.
- **Not in this session**: the filter comes with DOC6b, words counted with DOC16b.
- **Files**: `templates/canvas/model.js`, `templates/canvas/slides.js`, `templates/editor/panel.js`, `templates/editor/pane.js`, `templates/editor/folio.js`.
- **Its check**: check-canvas.mjs, the panel blocks of a slide's text.
- **Needs**: DOC3a. **Size**: medium.
- **Points**: T24 Font, size, bold, italic, underline, struck out (there already); T25 Colour and marking (there already); T26 Raised, lowered, capitals (there already); T27 Outline, shadow, glow (there already); T28 Copy the look (there already); T29 Clear the look (has to grow); T30 Title, Heading, Subheading, Body, Quote, Caption (has to grow); T31 Change a style once, the whole document follows (has to grow); T33 Left, centre, right, both edges (there already); T34 Line height, space before and after, indent (there already); T37 Bullets and numbers with levels (there already).

### DOC3c. Saving a long text, measured

- **What the owner gets**: Nothing new to see: a long document opens, types and saves fast.
- **What good looks like**: 100,000 letters: a key, a new line, Undo, saving and opening each under a limit written down, on a computer and slowed to a phone.
- **Uses, never builds again**: The browser's store and its parts; tools/perf, the measured cases.
- **The work, in this order**:
  1. Save only the part that changed.
  2. The measured case, kept for good.
  3. Two windows on one document: the later one says so, nothing is lost.
  4. What does not hold the limit is mended here.
- **Files**: `templates/canvas/flow.js`, `templates/shell/folios.js`, `tools/perf/`.
- **Its check**: The new case in tests/test_budgets.py.
- **Needs**: DOC3a. **Size**: small.

### DOC4a. Pages under the text

- **What the owner gets**: The text stands on A4 pages while you type and goes on to the next by itself.
- **What good looks like**: A line added on page 2 of 50: the pages after it move at once. The caret and a choice of words go over a page's end.
- **Uses, never builds again**: The room a list's number has inside a text today, which the typing engine passes over (skip in typing.js).
- **The work, in this order**:
  1. The rule that says what stands on which page, given the heights: values in, values out.
  2. Worked out from the changed paragraph on, never from the start.
  3. The sheets behind the text, the room between pages inside it.
  4. A paragraph that does not fit goes to the next page whole.
- **Not in this session**: A4 with fixed margins; a paragraph is not cut.
- **Files**: `templates/canvas/flow.js`, `templates/editor/folio.js`, `templates/editor/typing.js`.
- **Its check**: check-flow.mjs on pages worked out beforehand.
- **Needs**: DOC3a. **Size**: medium.
- **Points**: T43 Real pages while you type (new).

### DOC4b. The card Page, the pages at the left, the theme's parts

- **What the owner gets**: A4, A5, Letter, own size, margins. The pages small at the left. Footer, date, page number and cover of your theme.
- **What good looks like**: Letter with wide margins: cut anew at once. The footer stands on every page but the cover.
- **Uses, never builds again**: A page of any size, rulers, the strip of slides, zoom; The theme's ground, logo, footer, date, page number, cover.
- **The work, in this order**:
  1. The card Page.
  2. The strip shows pages, small, and goes to the one pressed.
  3. Ruler and zoom for the page in view.
  4. The theme's ground, logo, footer, date and number on every page.
  5. Add cover page.
- **Files**: `templates/editor/panel.js`, `templates/editor/screen.js`, `templates/editor/folio.js`, `templates/canvas/flow.js`.
- **Its check**: The walk's strip and ruler blocks on a slide.
- **Needs**: DOC4a, DOC3b. **Size**: medium.
- **Points**: T44 A4, A5, Letter or your own size (there already); T45 Margins (there already); T49 Page numbers (there already); T50 Another first page (there already); T51 A cover (there already); T52 Draft or Secret behind the text (there already); T53 Colour or picture as the page's ground (there already); T54 Your design theme (there already); T55 Rulers, zoom, pages small at the left (there already).

### DOC4c. The trial: does typing on pages feel right?

- **What the owner gets**: You try it yourself, on your computer and your phone.
- **What good looks like**: Fifty pages: each measured limit of DOC3c holds with pages. A person who did not build it types for half an hour and writes down what disturbs.
- **Uses, never builds again**: The measured cases of DOC3c.
- **The work, in this order**:
  1. Measure the 50-page case on both.
  2. Arrow keys, Home, End, Page down, a choice across ten pages, by mouse and by finger.
  3. Mend what disturbs.
  4. Write yes or no, with the figures, and show the owner.
- **Not in this session**: nothing is built on it before the yes.
- **Files**: `templates/editor/folio.js`, `templates/canvas/flow.js`, `templates/editor/typing.js`.
- **Its check**: The measured case with pages.
- **Needs**: DOC4b, DOC3c. **Size**: small.

### DOC5a. A table and a chart between paragraphs

- **What the owner gets**: Table and Chart on the rail put it where the caret stands. It moves with the text.
- **What good looks like**: Words typed above push it down, over a page's end too. One Delete takes it, one Undo brings it back. Its panel is the one it has on a slide.
- **Uses, never builds again**: The one table engine, the one chart engine, Add a chart, their cards.
- **The work, in this order**:
  1. A paragraph that holds a thing: for the typing engine one letter.
  2. Draw the thing in its place by the canvas's drawing.
  3. Choose it, and show its cards.
  4. Table and Chart on the rail, with their windows.
  5. Switch both on in the table of tools.
- **Not in this session**: whole width only.
- **Files**: `templates/canvas/flow.js`, `templates/editor/folio.js`, `templates/editor/insert.js`, `templates/editor/drawing.js`, `templates/register.json`.
- **Its check**: The table and chart blocks of the walk on a slide.
- **Needs**: DOC4c. **Size**: medium.
- **Points**: T56 Add a table, choose rows and columns (there already); T57 Merge, split, widths, heights, borders, looks (there already); T58 Sums and formulas (there already); T59 Sort and filter (there already); T63 A chart of a dashboard (there already); T64 A new chart made here (there already).

### DOC5b. The card Place: size, side, cut and paste

- **What the owner gets**: A thing in the middle, at the left, at the right or as wide as the text, made larger with the mouse, cut, copied and dragged.
- **What good looks like**: A chart cut on page 1 and pasted on page 4 is the same chart. From a slide into a document and back too.
- **Uses, never builds again**: Handles, guides and sizing (editor/gestures.js); Cut, copy, paste and Undo of things.
- **The work, in this order**:
  1. The card Place.
  2. The handles, inside the text's width.
  3. Cut, copy, paste, duplicate, from and to a slide.
  4. Drag it to another paragraph.
- **Not in this session**: words do not run beside it: DOC11.
- **Files**: `templates/editor/panel.js`, `templates/editor/gestures.js`, `templates/editor/folio.js`.
- **Its check**: The walk's gesture blocks on a slide.
- **Needs**: DOC5a. **Size**: medium.

### DOC5c. The rest of the rail

- **What the owner gets**: Blocks, Picture, Shape, Icon, Logo, Text box and Controller work in a document.
- **What good looks like**: Each pressed once, chosen, changed in its card, kept after a reload, in light, dark and on a phone.
- **Uses, never builds again**: Blocks, Picture, Shape, Icon, Logo, Text box, Controller, with their galleries and cards.
- **The work, in this order**:
  1. One tool after the other, each by the way a slide has.
  2. A picture pasted or dropped in.
  3. What is far from view is drawn when it comes near.
  4. Switch each on in the table of tools.
- **Files**: `templates/editor/insert.js`, `templates/editor/folio.js`, `templates/register.json`.
- **Its check**: Each tool's own block of the walk; 50 pages with 40 things measured.
- **Needs**: DOC5a. **Size**: medium.
- **Points**: T65 A pivot table (there already); T66 Living blocks, infographics (there already); T74 Place, crop, border, shadow (there already); T76 Shapes, lines, arrows, text boxes (there already); T77 Icons and logos (there already); T78 Diagrams: process, cycle, tree (there already).

### DOC6a. Live figures in a sentence

- **What the owner gets**: Insert a figure on the rail, or type =.
- **What good looks like**: The figure is the dashboard's; a newer file in the data source and it follows. More and less follow it.
- **Uses, never builds again**: Live figures and the living sentence (figs.js, editor/figin.js).
- **The work, in this order**:
  1. = at the start of a word opens the list of figures.
  2. The figure in the text as in a slide's text.
  3. The card Living sentence.
  4. A table from a data source.
- **Files**: `templates/editor/figin.js`, `templates/editor/folio.js`.
- **Its check**: check-figs.mjs.
- **Needs**: DOC5a. **Size**: small.
- **Points**: T62 A table from a data source that stays up to date (there already); T67 A live figure in a sentence (there already); T68 Words that follow the figure (there already).

### DOC6b. One filter over the document

- **What the owner gets**: A filter at the top turns the whole document to one country or month.
- **What good looks like**: Spain, Poland (no earlier year) and all: every figure, word, table and chart against figures worked out beforehand.
- **Uses, never builds again**: Page filters (editor/pagefilt.js, filters.js).
- **The work, in this order**:
  1. The filter row over the page, kept on the document.
  2. Handed to every figure, table, chart and block.
  3. A thing with a filter of its own stands apart, and says so.
  4. The filter's place in the card Document.
- **Files**: `templates/editor/pagefilt.js`, `templates/editor/folio.js`, `templates/canvas/flow.js`.
- **Its check**: check-filters.mjs.
- **Needs**: DOC6a, DOC5c. **Size**: medium.
- **Points**: T69 Read it for one country or month (there already).

### DOC7a. Read it, print it, PDF

- **What the owner gets**: Done shows the document as a reader sees it. Download gives a PDF and paper.
- **What good looks like**: The PDF has the pages of the screen and the figures of the day; a word is found in it.
- **Uses, never builds again**: The one Download window, the print of slides (present/paper.js).
- **The work, in this order**:
  1. The reading view, on a phone without pages.
  2. The document's pages as sheets for the one print.
  3. The Download window with a document's own kinds.
  4. Links and headings in the PDF.
- **Files**: `templates/present/paper.js`, `templates/present/deck.js`, `templates/shell/folios.js`.
- **Its check**: The PDF's pages counted and read, light and dark.
- **Needs**: DOC5c. **Size**: medium.
- **Points**: T94 Print (there already); T95 PDF with links that work (there already).

### DOC7b. A web page that stays alive

- **What the owner gets**: One file that opens in any browser, with no internet, and still filters.
- **What good looks like**: The downloaded file beside the app: the same figures, after a filter too.
- **Uses, never builds again**: The viewer in a downloaded page (viewer.js), its filters.
- **The work, in this order**:
  1. The document in the file, with only what it uses.
  2. The viewer reads a document.
  3. Its filters and charts work there.
  4. The size measured.
- **Files**: `templates/viewer.js`, `templates/shell/folios.js`, `engine/build/lean.py`.
- **Its check**: check-filecut, check-fileplay.
- **Needs**: DOC7a, DOC6b. **Size**: medium.
- **Points**: T96 One web page that stays alive (there already).

## Round 2. Everything a word processor has

Now it becomes a full word processor. Most of these steps can run side by side.

### DOC8a. A paragraph over two pages

- **What the owner gets**: A long paragraph goes on over the page's end. New page on the rail.
- **What good looks like**: No line cut in two, no lonely line, no heading alone at the foot; the same in the PDF.
- **Uses, never builds again**: The pages of DOC4a.
- **The work, in this order**:
  1. Cut a paragraph at a line: the room between pages inside it.
  2. Two lines at least on each side.
  3. A heading goes with the text under it.
  4. New page here.
- **Files**: `templates/canvas/flow.js`, `templates/editor/folio.js`.
- **Its check**: Pages worked out beforehand, line by line.
- **Needs**: DOC5a. **Size**: medium.
- **Points**: T41 Heading stays with its text, no lonely line (new); T46 A new page here (new).

### DOC8b. A table over many pages

- **What the owner gets**: A long table goes on, its heading row on each page.
- **What good looks like**: 80 rows: none cut, the total at the end, the same on screen and in the PDF.
- **Uses, never builds again**: The table engine's drawing (canvas/tables.js).
- **The work, in this order**:
  1. Cut a table at a row.
  2. Repeat the heading row, only drawn.
  3. A row higher than a page.
  4. Cells chosen across pages.
- **Files**: `templates/canvas/flow.js`, `templates/canvas/tables.js`, `templates/editor/folio.js`.
- **Its check**: The table blocks on a slide stay green.
- **Needs**: DOC8a. **Size**: medium.
- **Points**: T60 A long table over pages, heading row repeated (new).

### DOC9. Sideways pages and columns: the card Part

- **What the owner gets**: One wide page among upright ones; a part of the text in two columns.
- **What good looks like**: Page 4 sideways, 3 and 5 upright, on screen, in the PDF and printed.
- **Uses, never builds again**: Columns of a text, any page size.
- **The work, in this order**:
  1. A part of a document begins at a paragraph and has its page and columns.
  2. The card Part.
  3. The pages worked out part by part.
  4. The PDF's page sizes.
- **Files**: `templates/canvas/flow.js`, `templates/editor/panel.js`, `templates/present/paper.js`.
- **Its check**: check-flow.mjs, the PDF's page sizes.
- **Needs**: DOC8b. **Size**: medium.
- **Points**: T40 Columns (there already); T47 Upright and sideways in one document (new).

### DOC10a. Lists as you type

- **What the owner gets**: "1. " or "- " begins a list; Tab goes a level in; the first line can stand in.
- **What good looks like**: One Undo turns the list back into what was typed. On a slide's text the same.
- **Uses, never builds again**: Bullets, numbers and five levels, the indent values.
- **The work, in this order**:
  1. The rule for what typed signs become.
  2. The act and its Undo.
  3. First line in, the others out, in the card Paragraph.
  4. The same on slides.
- **Files**: `templates/canvas/model.js`, `templates/editor/typing.js`, `templates/editor/panel.js`.
- **Its check**: The rule in Node; the slide's list blocks.
- **Needs**: DOC4c. **Size**: small.
- **Points**: T19 Lists and headings made while typing (new); T35 First line in, the others out (has to grow).

### DOC10b. Headings numbered 1.1, tabs

- **What the owner gets**: Headings count 1, 1.1, 1.2. Tabs on the ruler.
- **What good looks like**: A chapter moved to the front: every number is right.
- **Uses, never builds again**: How a number is written and where it starts (marksOf in model.js); The ruler.
- **The work, in this order**:
  1. Numbers that count through levels.
  2. Their switch in the card Document.
  3. Tab stops in a paragraph.
  4. Set and moved on the ruler.
- **Files**: `templates/canvas/model.js`, `templates/editor/screen.js`, `templates/editor/typing.js`.
- **Its check**: The rule in Node.
- **Needs**: DOC10a, DOC4b. **Size**: medium.
- **Points**: T38 Headings numbered 1, 1.1, 1.2 (new); T39 Tabs on the ruler (new).

### DOC11. Words around a thing

- **What the owner gets**: A picture, a chart or a box stands at the side and the words run past it.
- **What good looks like**: Also over a page's end, moved by hand, in the PDF.
- **Uses, never builds again**: Moving and sizing a thing, guides.
- **The work, in this order**:
  1. A thing at the side of its paragraph, kept as values.
  2. The lines beside it shorter.
  3. The pages worked out with it.
  4. Left and right in the card Place.
- **Files**: `templates/canvas/flow.js`, `templates/editor/folio.js`, `templates/editor/gestures.js`.
- **Its check**: The lines beside it, screen and PDF.
- **Needs**: DOC8a, DOC5b. **Size**: medium.
- **Points**: T75 Words around a picture (new).

### DOC12a. Headings at the left

- **What the owner gets**: The strip shows pages or headings, to press and to drag.
- **What good looks like**: A chapter dragged up moves with all that stands in it; one Undo.
- **Uses, never builds again**: The strip, its sections, dragging in it (sorter.js).
- **The work, in this order**:
  1. Pages or Headings over the strip.
  2. The headings read from the text, by level.
  3. Press: go there.
  4. Drag a chapter.
- **Files**: `templates/editor/screen.js`, `templates/editor/folio.js`, `templates/canvas/flow.js`.
- **Its check**: The strip of a presentation as before.
- **Needs**: DOC4c, DOC3b. **Size**: small.
- **Points**: T80 Headings at the left, press and drag (has to grow).

### DOC12b. A contents page

- **What the owner gets**: Contents on the rail makes the list with its page numbers.
- **What good looks like**: A heading renamed or moved: the contents say so. A line leads there, in the PDF too.
- **Uses, never builds again**: Links that lead to a page.
- **The work, in this order**:
  1. The contents as a thing in the text.
  2. Worked out again when pages change, without a circle.
  3. The card Contents.
  4. Links to a heading.
- **Files**: `templates/canvas/flow.js`, `templates/editor/folio.js`, `templates/editor/panel.js`.
- **Its check**: Page numbers against the pages.
- **Needs**: DOC12a, DOC8a. **Size**: medium.
- **Points**: T81 A contents page (new); T83 Links to a heading, a slide, a dashboard (has to grow).

### DOC15a. Slides and dashboards inside

- **What the owner gets**: Two new keys on the rail, Dashboard and Slide.
- **What good looks like**: The slide is changed in its presentation: the document shows it. One that was taken out says so.
- **Uses, never builds again**: The small drawing of a slide; A tile that lives anywhere.
- **The work, in this order**:
  1. A slide as a thing, by its small drawing.
  2. A tile, or a whole dashboard.
  3. The window to choose from.
  4. The card with the way to open it.
- **Files**: `templates/editor/insert.js`, `templates/shell/decks.js`, `templates/editor/folio.js`.
- **Its check**: check-anywhere.mjs.
- **Needs**: DOC5b. **Size**: medium.
- **Points**: T70 A tile or a whole dashboard (has to grow); T71 A slide (new).

### DOC15b. Send to a document

- **What the owner gets**: Send to, on a tile and on a slide, offers your documents.
- **What good looks like**: Sent, it stands at the end of the document chosen. A slide can lead to a document.
- **Uses, never builds again**: Send to (sendto.js), Leads to.
- **The work, in this order**:
  1. Documents in the list of Send to.
  2. Where it lands, and its Undo.
  3. Documents in Leads to, on slides and dashboards.
- **Files**: `templates/sendto.js`, `templates/shell/decks.js`, `templates/shell/documents.js`.
- **Its check**: check-sendto.mjs.
- **Needs**: DOC15a. **Size**: small.
- **Points**: T72 Send a chart from a dashboard or a slide to a document (has to grow); T73 A link to the document from a slide or a dashboard (has to grow).

### DOC16a. Header line, a box around a paragraph

- **What the owner gets**: A line at the head of the page, and a ground or a line around a paragraph.
- **What good looks like**: The header stands on every page but the first, if you choose so.
- **Uses, never builds again**: The theme's footer; A text box's Box card.
- **The work, in this order**:
  1. The header as the footer is, in the card Document.
  2. The box around a paragraph, over a page's end.
  3. Both in the PDF.
- **Files**: `templates/editor/foot.js`, `templates/editor/panel.js`, `templates/canvas/flow.js`.
- **Its check**: The theme's footer on slides as before.
- **Needs**: DOC4b. **Size**: small.
- **Points**: T36 A coloured box or a line around a paragraph (has to grow); T48 Header and footer (has to grow).

### DOC16b. Words counted, symbols, quotes, text to table

- **What the owner gets**: Words counted, a small window with signs, quotes put right, text into a table and back, words dragged.
- **What good looks like**: Each pressed once, with Undo, in light, dark and on a phone.
- **Uses, never builds again**: The table engine; The panel's rows.
- **The work, in this order**:
  1. Words, letters and pages counted, of all and of what is chosen.
  2. The window with signs.
  3. Quotes and dashes by the language, with one Undo.
  4. Text into a table and back.
  5. Chosen words dragged.
- **Files**: `templates/editor/folio.js`, `templates/editor/typing.js`, `templates/editor/panel.js`.
- **Its check**: Each its own press.
- **Needs**: DOC5a. **Size**: medium.
- **Points**: T18 Drag words to another place (new); T20 Quotes and dashes put right while typing (new); T22 Symbols and special letters (new); T61 Text into a table and back (new); T91 Words counted (new).

### DOC17a. Find and replace

- **What the owner gets**: Ctrl+F in a document.
- **What good looks like**: Replace all, then one Undo; found in tables too.
- **Uses, never builds again**: The one find bar (findbar.js) and its rules for a presentation.
- **The work, in this order**:
  1. A document's own rules for the one find bar.
  2. The word brought into view and marked.
  3. Replace one, replace all.
- **Files**: `templates/findbar.js`, `templates/editor/folio.js`.
- **Its check**: The find blocks of a presentation.
- **Needs**: DOC5a. **Size**: small.
- **Points**: T89 Find and replace (there already).

### DOC17b. Earlier versions

- **What the owner gets**: Yesterday's version, what was changed since, and Bring back.
- **What good looks like**: Words added and taken out are marked; Bring back, then Undo.
- **Uses, never builds again**: The one engine and the one list of versions (versions.js, verslist.js, versdiff.js).
- **The work, in this order**:
  1. A document in the one engine of versions.
  2. What differs between two, paragraph by paragraph.
  3. Both side by side in the one list.
- **Files**: `templates/versions.js`, `templates/versdiff.js`, `templates/verslist.js`, `templates/shell/folios.js`.
- **Its check**: check-versions.mjs.
- **Needs**: DOC3c, DOC5c. **Size**: medium.
- **Points**: T103 Earlier versions, bring one back (there already).

### DOC17c. Templates

- **What the owner gets**: Save as a template; start from one: report, minutes, offer, agreement, letter.
- **What good looks like**: Minutes started: the day of today, the company's theme.
- **Uses, never builds again**: The one Templates screen (gallery.js, chooser.js).
- **The work, in this order**:
  1. A document kept as a template.
  2. In the one Templates screen.
  3. Five of Madav's own, in three languages.
- **Files**: `templates/gallery.js`, `templates/shell/templates.js`, `engine/build/gallery.py`.
- **Its check**: test_gallery.py.
- **Needs**: DOC5c. **Size**: small.

## Round 3. Files of others

A Word file in and out. The reader is a rule without a screen, so it can be built beside round 1. Importing a PDF was dropped by you for now; saving as a PDF is in round 1.

### DOC18a. Read a Word file: paragraphs and styles

- **What the owner gets**: Nothing to see yet: the rule that reads the words.
- **What good looks like**: Ten real files: every word there, in its order, with its style and look.
- **Uses, never builds again**: Unpacking a file, reading its parts and colours (brand.js, deckread.js).
- **The work, in this order**:
  1. What both readers use moved into one place, presentations unchanged.
  2. The text part: paragraphs, runs, tabs, breaks.
  3. Styles by their names and what they are built on.
  4. A damaged or locked file says so.
  5. The check in Node.
- **Not in this session**: no lists, no tables.
- **Files**: `templates/wordread.js` (new), `templates/deckread.js`, `templates/brand.js`.
- **Its check**: check-wordread.mjs (new); every deck check unchanged.
- **Needs**: DOC2a. **Size**: medium.

### DOC18b. Import

- **What the owner gets**: Import, or a file dropped on the home, becomes a document, with its lists and links.
- **What good looks like**: A file with three levels of numbers: the same numbers. Two seconds for thirty pages.
- **Uses, never builds again**: How a file's list numbers are read (deckread.js); The one Bring in, its drop and its words (bringin.js).
- **The work, in this order**:
  1. Lists and their numbers, links.
  2. The make Document in the one Bring in.
  3. On the start screen and by a drop on the home.
  4. One line that says what was not kept.
- **Files**: `templates/wordread.js`, `templates/bringin.js`, `templates/shell/templates.js`, `templates/shell/folios.js`.
- **Its check**: check-bringin.mjs.
- **Needs**: DOC18a, DOC3b. **Size**: medium.
- **Points**: T6 Open a Word file and go on working (has to grow).

### DOC19a. A Word file: tables and pictures

- **What the owner gets**: Tables with merged cells, widths and grounds; pictures in their place.
- **What good looks like**: The same tables cell by cell, the pictures in their size.
- **Uses, never builds again**: The table engine's cells; Pictures brought in by one rule (pictures.js).
- **The work, in this order**:
  1. Tables into the table engine's cells.
  2. Pictures through the one rule.
  3. Boxes and shapes with words: as text boxes, or as paragraphs, said.
- **Files**: `templates/wordread.js`.
- **Its check**: check-wordread.mjs.
- **Needs**: DOC18b, DOC5c. **Size**: medium.

### DOC19b. A Word file: the page

- **What the owner gets**: Size, margins, sideways parts, columns, headers and footers. Notes stand numbered at the end.
- **What good looks like**: The ten files beside their originals: nothing missing, the look close, one line for what differs.
- **Uses, never builds again**: The parts of a document of DOC9.
- **The work, in this order**:
  1. Page and parts.
  2. Headers and footers.
  3. Footnotes as notes at the end.
  4. Marked changes: as accepted, said.
  5. The ten files compared, by hand.
- **Files**: `templates/wordread.js`.
- **Its check**: The ten files kept as cases.
- **Needs**: DOC19a, DOC9, DOC16a. **Size**: medium.
- **Points**: T7 A Word file with tables, headers, footnotes (has to grow).

### DOC21a. Save as a Word file: the text

- **What the owner gets**: Download offers a Word file with text, styles and lists.
- **What good looks like**: It opens in its own program with real headings and lists, and no word of repair.
- **Uses, never builds again**: Packing a file and writing words (deckfile.js, PORTAL.zip).
- **The work, in this order**:
  1. The packing, shared with presentations.
  2. Paragraphs, runs, styles by name.
  3. Lists and numbered headings.
  4. In the Download window.
- **Files**: `templates/wordfile.js` (new), `templates/present/deck.js`.
- **Its check**: check-wordfile.mjs (new) against the published format.
- **Needs**: DOC10b. **Size**: medium.

### DOC21b. A Word file: tables, pictures, charts

- **What the owner gets**: Tables as real tables, pictures, charts and slides as sharp pictures.
- **What good looks like**: Out and in again: the same tables. The figures are those of the day.
- **Uses, never builds again**: Writing a table and a picture (deckfile.js).
- **The work, in this order**:
  1. Tables with merged cells and looks.
  2. Pictures.
  3. Charts, blocks and slides as still pictures.
  4. Live figures as words.
- **Files**: `templates/wordfile.js`.
- **Its check**: Out, read by our own reader, compared.
- **Needs**: DOC21a, DOC5c, DOC8b. **Size**: medium.

### DOC22. A Word file: the page

- **What the owner gets**: Headers, sideways parts, columns, contents, things at the side.
- **What good looks like**: Ten documents out and in again: compared value by value.
- **Uses, never builds again**: The still pictures of charts made for the PDF.
- **The work, in this order**:
  1. Page and parts.
  2. Headers, footers, page numbers.
  3. Contents that the other program can renew.
  4. Things at the side.
  5. The round trip.
- **Files**: `templates/wordfile.js`.
- **Its check**: The round trip kept as a check.
- **Needs**: DOC21b, DOC19b, DOC12b, DOC11. **Size**: medium.
- **Points**: T97 A Word file (has to grow).

### DOC25a. Help, an example, three languages

- **What the owner gets**: An example document of Brenvo, the Help's pages, French and Spanish.
- **What good looks like**: No English word left, no word cut, on a phone too.
- **Uses, never builds again**: The Help, the example company, the languages.
- **The work, in this order**:
  1. The example document.
  2. The Help's entries.
  3. Each screen read in three languages.
  4. The switches in Admin Control pressed off and on.
- **Files**: `templates/help/`, `sample/`, `templates/shell/languages.js`.
- **Its check**: The language and help checks.
- **Needs**: DOC7b, DOC15b, DOC16b, DOC17a, DOC17b, DOC17c, DOC22. **Size**: medium.

### DOC25b. The whole pressed again

- **What the owner gets**: All of it tried by someone who built none of it.
- **What good looks like**: Every point pressed to its end. Slides, dashboards and data sources as before.
- **Uses, never builds again**: The walk, the list of points, reviewers who built none of it.
- **The work, in this order**:
  1. Every point, light, dark, phone.
  2. The full walk once.
  3. What is found goes on the list and back to a session.
  4. The owner's own try.
- **Files**: `tests/points.json`.
- **Its check**: The full walk.
- **Needs**: DOC25a. **Size**: medium.

## Round 4. Later

Agreed for later, not now. Cut into sessions when their turn comes.

### DOC13. Footnotes

- **What the owner gets**: A small number in the text, its note at the foot of the same page.
- **What good looks like**: A note added in front: all numbers right. A long note goes on at the foot of the next page.
- **Uses, never builds again**: Raised letters, the typing engine for the note's words.
- **The work, in this order**:
  1. Room at the foot of a page for its notes.
  2. Endnotes at the end, by one choice.
- **Files**: `templates/canvas/flow.js`, `templates/editor/folio.js`.
- **Its check**: Notes against their pages, screen and PDF.
- **Needs**: DOC8a. **Size**: medium.
- **Points**: T84 Footnotes and endnotes (new).

### DOC14. Captions and "see Figure 2"

- **What the owner gets**: Figure 1, Table 2 under a thing; "see Figure 2" in the text stays right.
- **What good looks like**: A figure put in front: every number and every "see" is right.
- **Uses, never builds again**: The style Caption, live figures in a sentence as the model.
- **The work, in this order**:
  1. Numbers that count things.
  2. A word in the text that says a thing's number.
- **Files**: `templates/canvas/flow.js`, `templates/editor/folio.js`.
- **Its check**: check-flow.mjs.
- **Needs**: DOC5a. **Size**: small.
- **Points**: T85 Captions with numbers (new); T86 "See Figure 2" that stays right (new).

### DOC20. A Word file with the same look

- **What the owner gets**: Page for page as in the original.
- **What good looks like**: Pictures of our pages laid over pictures of the original, for ten files: the same words on the same pages. What differs is listed, file by file.
- **Uses, never builds again**: What a file's text keeps already: indents, room, line heights.
- **The work, in this order**:
  1. A font that is missing replaced by one as wide, and named.
  2. Floating pictures and boxes.
  3. The measuring tool that lays the pictures over each other.
- **Files**: `templates/wordread.js`, `templates/canvas/flow.js`, `tools/` (the measuring).
- **Its check**: The measure per file, kept, so it can only get better.
- **Needs**: DOC19b, DOC11, DOC13. **Size**: large.
- **Points**: T110 A Word file looks as in its own program (new).

### DOC26. A letter for every row

- **What the owner gets**: One letter and a data source: a letter for each dealer.
- **What good looks like**: 212 dealers: the third and the last read, both right.
- **Uses, never builds again**: Data sources, live figures, print.
- **The work, in this order**:
  1. The document drawn once a row.
- **Needs**: DOC22. **Size**: medium.
- **Points**: T98 A letter for every row of a list (new).

### DOC27. Fill in and sign

- **What the owner gets**: Blanks, a date, a drawn signature. What is signed is a PDF of that day.
- **What good looks like**: The data changes a month later: the document follows, the signed copy does not.
- **Uses, never builds again**: Drawing by hand.
- **The work, in this order**:
  1. The blank as a thing in a sentence.
- **Needs**: DOC7a. **Size**: medium.
- **Points**: T99 Blanks, date, signature (has to grow).

### DOC28. Remarks and marked changes

- **What the owner gets**: A remark beside a line; changes to accept or refuse.
- **What good looks like**: Three changes: one accepted, one refused, one left. The Word file carries them.
- **The work, in this order**:
  1. Both, for documents alone.
- **Needs**: DOC17b. **Size**: large.
- **Points**: T105 Remarks beside a line (new); T106 Changes to accept or refuse (new).

### DOC29. Share and write together

- **What the owner gets**: A link that is always the newest, who may see and change by folder, two people at once.
- **What good looks like**: Two windows, one paragraph: nothing is lost.
- **Uses, never builds again**: The sharing that Boards needs too.
- **The work, in this order**:
  1. Two people's words joined.
- **Needs**: DOC17b. **Size**: large.
- **Points**: T101 A link that is always the newest (has to grow); T107 Who may see, who may change, by folder (has to grow); T108 Two people at once (new).

## In no step

| | What people do | | Note |
|---|---|---|---|
| T2 | Start from a template | comes with the slides' round | Slides, point P3 |
| T8 | Open a PDF as a document | left out | Dropped by you for now, 25 December. Saving as PDF stays |
| T9 | Files of the old kind, or of other programs | left out | It says how to save them as a file it reads |
| T16 | Paste from mail, web and other programs, clean | comes with the slides' round | Slides, point P41 |
| T17 | Paste a picture or a screenshot | comes with the slides' round | Slides, point P57 |
| T21 | The keys people know | comes with the slides' round | Slides, point P44 |
| T23 | Mathematical formulas | left out | Not chosen by you, 25 December |
| T32 | A large first letter | left out | Can come when someone asks |
| T42 | Sort a list, number the lines | left out |  |
| T79 | Bright, contrast, ground removed; video and sound | left out | You left them out on slides |
| T82 | Links to the web and a mail | comes with the slides' round | Slides, point P39; then also in the PDF |
| T87 | Sources and a list of them | left out | For studies; can come when someone asks |
| T88 | An index of words | left out | For books; can come when someone asks |
| T92 | Grammar, other words, translation | left out | For Madav's assistant, when it comes |
| T93 | A check that everyone can read it, words for pictures | left out | Not chosen by you, 25 December |
| T100 | Labels and envelopes | left out |  |
| T102 | A password on a PDF | left out | Can come after DOC11 |
| T104 | Compare two versions | comes with the slides' round | Slides, point P96, being built now |
| T109 | Macros and other programs' things inside a file | left out | A program in a file is never run |
