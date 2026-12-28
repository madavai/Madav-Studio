# The ten steps after the deep dive (released by the owner, 23 December 2026)

Written by the data build's fifth coordinator. The three lists stand beside this file (`data-sources.md` D, `dashboards.md` B, `presentations.md` P); the owner read them joined as one page (https://claude.ai/artifact/S1KES6nF2KfTkiyDjmLoSS, private to the owner).

**The owner's words**: "Is your proposal to fix everything that is missing or that is not there completely? Since there is no mock, it is difficult to visualize. We don't need to create a mock for everything." Told: 87 of 271 points are there, 28 in work or planned, 101 in these ten steps, 55 later, each only if wanted, the small useful ones of them at the end of the ten; only added and completed, nothing taken away; a mock only for the four screens that are new: **the card of slide layouts, the filters, a figure with a goal, the presenter view**, each seen by the owner before that part is built; everything else with a picture as it merges. Then: "**Build the ten steps**". And, a few minutes later: "Now, ignore all those heavy ones. The objective of this tool is not to replicate the entire [office] suite. The key objective is [a spreadsheet program's] sheet and [a presentation program's] dashboard capabilities. Can you list me those 55 so that I can see what I really need, if any, from that?" So the heavy ones of the 55 are out; the list goes to him in plain words, with the few small ones worth keeping marked.

**When**: after the charts and the pivot. **Two choices put to the owner with a recommendation, taken as recommended (the standing word: "go ahead with your recommendation") and shown again in the filters' mock**: a page's filter also reaches a tile with a filter of its own, with a switch Stands apart and a small word on a tile that does (it replaces the rule OF1); sharing with a colleague waits until the ten are in.

## One team, one engine: who builds what (the owner, 23 December 2026, about 23:47 UTC)

"Make sure your work and Coordinator 17's worker sessions are not clashing. You guys are not duplicating. Working as one team, one engine. No duplication of the same work."

**One list for both teams**: `tests/points.json`; each point has one builder (`by`: `data` or `slides`), never two. Checked on that evening over every open branch: five points stood with both (B33 with FX26; P30, P35, P36, P45 with FX27): they are section 17's alone now.

**What both need is built once, by the one named here, and the other uses it**:

| The piece | Built by | Used by |
|---|---|---|
| Drafts, "Go on where you were", versions and "Bring back" (step 2) | data (SV1 begins it for a sheet) | dashboards and presentations |
| What a paste may bring, and its words where it brings nothing | data (SV1, for a sheet), as one rule of its own file | slides (FX27, then step 6 makes a picture or a text of it) |
| The right-click menu's lines for a thing chosen | data (RC1), through `PORTAL.menu` | slides and tiles (step 6) |
| Several things chosen, "Mixed" in the panel | the panel's own rows as the table's cells have them (`PORTAL.panel`) | slides and tiles (step 6) |
| Find and replace | data (`templates/findbar.js`, there) | slides (step 9) |
| A web address on words, a cell, a tile, a slide's thing | slides (step 9) | data (step 10) |
| Print and PDF: the page, its headings, fit to the width | slides (step 7) | data (a source's print) |
| Filters: the ready choices, conditions, sort levels, saved views (step 5) | data | dashboards, slides, a source |
| The window to add a chart (AC1), the panel of a chart (CP1), the pivot (PT1) | data | slides |
| The two ways on top of a window (NW1) | slides | data (AC1) |

**So that two never write in one file at a time**: a step says its files before it starts; a file of the other team is asked for by name; the merges go one after another, "merging now" and "merged" between the two coordinators; the later branch takes the earlier one in and runs its checks again; `tests/test_core_engine.py` fails when a second one of a piece appears. Before a step of the ten is given out, its coordinator compares it with every open branch of the other.

## HTML first: what it does to the ten (the owner, 23 December 2026, about 23:52 UTC)

"Madav Studio is an HTML-driven ecosystem, so priority is given to HTML first. My objective is to keep the user locked into Madav Studio, not to go into [an office suite], so we don't have to build an overly complicated solution focusing on [its presentation and spreadsheet programs]." The rule is point 9 of `done.md`. For the steps:

- **Step 1**: the way in stays whole (D1 to D6, D9, D10). The way out (D81) is small: values, formulas, a nought at the front and a number's own form; no colours, bold or widths in the file. D11: what a file held of rules, notes and links is named in one line, no more, until step 10 has them.
- **Step 3** (section 17): the way in stays: text, notes, pictures, charts as live charts. A file's table style and its animations are brought in only as far as the app has them already.
- **Step 6**: a picture or a table copied into a mail stays; nothing for one office program alone.
- **Step 7** (section 17): the show, the downloaded HTML page, print and PDF come first and carry the step. "Slides from the dashboard" (B77) are slides in Madav Studio. The spreadsheet file (B78) holds the rows and, a sheet a tile, its figures; no charts.

Said to section 17 for its half; no point leaves the list by this, each is written smaller.

**The mocks**: filters (step 5) https://claude.ai/artifact/6DPrtZuqspn1VZWK7dDsVW, `docs/briefs/mocks/filters.html`; a figure with its goal (step 8) https://claude.ai/artifact/2gi8NzqaRmF9B5B8YT2w6D, `docs/briefs/mocks/goal-figure.html`; shown to the owner on 24 December 2026. **Approved as they are (the owner, 24 December 2026, about 02:06 UTC: "approved for mocks")**, the page filter that reaches a tile with a filter of its own and its switch "Stands apart" (in place of the rule OF1) included. Steps 5 and 8 are built to match them, after the charts and the pivot; a fresh reviewer lays each beside its mock.

## 1. A file comes in as it was (large)

- **Today**: A file's days become months, its columns change places, 25% becomes 25, and its colours and formulas stay behind. It is the first thing a person coming from [a spreadsheet program] sees.
- **Then**: Every day, figure, sign, colour, width and formula stands as in the file. What goes out again is right, and plain. One line names what could not come along.
- **Rows**: D1 Bring in a list with dates and see each day, D2 Dates written with full stops, D3 Numbers that name things, D4 The columns in the order of the file, D5 Empty cells stay empty, D6 Money and per cents of a file, D9 A workbook's formulas, D10 A workbook's look: colours, bold, widths, number forms, frozen rows, D11 A workbook's rules, lists to choose from, notes and links, D81 Download with formulas, or values

## 2. Nothing typed is ever lost (middle)

- **Today**: One press on Back loses an hour of typing, and yesterday's version is gone after Save.
- **Then**: “Go on where you were”, Ctrl and S, and a short list of versions with “Bring back”: one way for sources, dashboards and presentations.
- **Rows**: D19 Leave, close or reload while editing, D20 Ctrl and S saves, D78 Go back to yesterday's version, D79 Take a data source out by mistake, B72 See earlier versions and go back, P96 Go back to an earlier version, compare two

## 3. Open your own presentation as it is (large)

- **Today**: The Upload window has no such choice, and the other way loses bullets, links, notes and charts without a word.
- **Then**: “Open it as it is” first in the window. What cannot be kept is listed in words.
- **Rows**: P5 Open an existing presentation as it is and go on working, P6 Have an uploaded presentation put into the house's look, P7 Open a file's text as it was, P8 Open a file's charts, P9 Open a file's tables with their look, P10 Keep a file's speaker notes, animations and slide names

## 4. Layouts to choose from (middle)

- **Today**: A new slide is blank; every box is drawn by hand. A dashboard starts blank or from data.
- **Then**: New slide opens eight layouts drawn in your theme; the same card changes a slide's layout and keeps its content. A few ready dashboards by subject.
- **Rows**: P12 Add a slide by choosing a layout, P13 Change the layout of a slide that has content, P24 Several masters or layouts in one theme, P3 Start from a ready-made design with sample slides, P26 Try a ready colour set or font pair on the whole presentation, B3 Start from a ready-made dashboard by subject

## 5. Filters the way people know them (large)

- **Today**: No “this month”, no top ten, no words that contain; filters scroll out of sight and are gone tomorrow.
- **Then**: Ready choices above the list, several sort levels to drag, saved views, a link that opens the page as filtered, one filter over several sources.
- **Rows**: D35 Sort by several columns, D36 An order of one's own, D38 Filter figures and words by a condition, D39 Filter dates by day, week, last month, this year, D41 A saved view, B24 Dates as "this month", "last 3 months", "this year so far", moving on by themselves, B25 From one day to another, a week, a quarter, B26 Filter by a figure, B27 All but these; begins with; contains, B29 The page's filter also reaches a tile that has a filter of its own, B30 One filter for charts of several data sources, B31 Say which tiles a filter or a press reaches, B34 Come back tomorrow and find the filters as left, B35 Send a link that opens the page with these filters, B36 The filters stay in sight while scrolling

## 6. Paste anything, choose several, right click (middle)

- **Today**: A picture pasted on a slide does nothing. Several tiles or texts cannot be changed together. A right click on a tile is dead.
- **Then**: Paste makes a picture or a text box; Shift and a press chooses several, the panel changes them all; a right click opens what can be done.
- **Rows**: D24 Paste from another program with its look, D25 Copy to a mail or a document as a table, P41 Paste words from another program, P57 Paste a picture or a screenshot, P32 Restyle several texts at once, P44 The common keys, B9 Choose several tiles and move, size, colour or delete them together, B10 Line tiles up, equal widths, equal gaps, B14 Move a tile by the arrow keys, B16 Right-click a tile for what can be done, B79 Copy a chart as a picture into an email

## 7. Hand it on: print, PDF, every tab (large)

- **Today**: Presenting a dashboard, and its slides file, take the open tab alone. Printing a source gives half the rows. A presentation's PDF misses its cover.
- **Then**: A tab is a page, in the show and in the file. Every row prints. A PDF looks like the screen. CSV and pictures too.
- **Rows**: D82 Download as CSV, or what is chosen or filtered, D83 Print, or a PDF of the sheet, B76 A PDF, B77 Slides from the dashboard, B78 The dashboard as a spreadsheet file, B80 Print with Ctrl+P, B81 Show it full screen in a meeting, page after page, P90 Save as PDF, P91 Print handouts or notes pages, P92 A slide or all as pictures

## 8. Figures that say how you are doing (middle)

- **Today**: A big figure has no goal and no colour, four of them fill half a screen, and a table has no total row.
- **Then**: A goal typed or from a column, green, amber or red; a small figure tile; Colour by value and a Total row in a dashboard's table; when the figures were brought in.
- **Rows**: B18 A small figure tile, four or six in a row, nothing on it but the figure, B46 A figure with its goal, and green, amber or red, B53 One colour for one member on every chart, and colours chosen for the page, B55 A total row under the columns, B56 Bars, colour scales, marks and "red when under" in a table, B68 See when the figures were last brought in

## 9. Presenting and slides, as people know them (large)

- **Today**: “Appears on the next press” needs a strip on the slide; the presenter window shows no slides; small slides show charts as grey boxes.
- **Then**: One row “Appears” for everything, point by point for lists; this slide and the next with your notes; charts seen small; web links; find across all slides.
- **Rows**: P69 Make a thing appear on the next press, P70 Bring in bullets one by one, P71 Entrances and exits, P78 Presenter view: this slide, the next slide, notes, clock, P79 Blank the screen for a moment, P80 Jump to a slide by its number, P86 Notes for the speaker, P19 See every slide small, P27 Slide numbers, P28 A footer and a date on every slide, P37 Find and replace through the presentation, P39 A link to a web address, a mail or a file, P17 Hide a slide

## 10. The sheet goes deeper (large)

- **Today**: Join shows a chip and no columns; only a list can limit what is typed; no notes, links, locks or names.
- **Then**: Join brings its columns in, “Found for 27 of 40 rows”; one card says what may be typed; several colour rules, whole rows too; notes, links, a locked column.
- **Rows**: D76 Join with another data source, D77 Add a column worked out from others, D48 Several rules on one column, their order, D49 Colour a whole row by one column; a rule by a formula; dates, D57 A list to choose from in cells, D58 Only a whole number, a date between, a length; a message; refuse or warn, D60 Checks of a column, D61 A note or a comment on a cell, D62 A link in a cell, D63 Lock cells, a column, the headings, D22 Fill by example, D66 The function's name and its parts offered while typing, D71 What feeds a cell, and what reads it, D72 Names for cells and lists, D14 Files put one under the other, D53 Freeze up to here

## Left out (the owner, 23 December 2026: "I don't want to overcomplicate our studio")

None of these is built or proposed again unless the owner asks: D15 A table from a web page or an address that refreshes, D16 Other kinds of file, D26 Paste a picture, D31 Type in the last column's next cell, or far below, D32 Go to a cell by its name, D50 Colour by value on words, D51 More signs, D52 Merge cells, D55 Group chosen rows or columns by hand, two levels, D56 Zoom of the sheet, D64 Two people at once; who changed what, D68 The chosen cell shows its result, D74 What must this be so that the result is...; a table of what ifs, D84 The list of data sources: order, folders, last changed, B11 Put tiles under a heading, or in a frame that moves and folds as one, B12 Lay one tile over another, B20 Copy a tab with everything on it, B21 A filter for one tab only, B41 Dive into any chart by any grouping, B42 Go from a figure to a page of detail, already narrowed to it, B47 Be told when a figure crosses a line, B61 A button or a word that leads to another page, or to a web address, B66 An order of its own for the phone, tiles left out there, B69 Figures that renew themselves, B70 Give the dashboard to a colleague, to look only or to change, B71 Comment on a chart, answer, tick it off, B73 Send it by email every Monday, B74 Put it in another web page, B84 Work it by the keyboard, B85 Hear it with a screen reader, P4 Start from an outline or a text, P11 Ask the assistant for a presentation, P21 Slide size: wide, standard, portrait, own, P22 Large presentations, P38 Spelling, P42 Symbols and special characters, P43 Equations, P51 Guides of one's own, P53 Lock a thing in its place, P60 Brightness, contrast, saturation, tint of a picture, P61 Remove a picture's background, P63 Video or sound, P64 Record the screen or oneself; place a 3D model, P67 Turn a bullet list into a diagram, P73 See and change the order and time of all animations, P82 Enlarge a part of the slide, P84 Rehearse with times, P85 Captions of what is said, P88 Charts one can change in that file, P93 Save as a film, P94 Comments, P95 Work on it together at once, P97 Say what a thing shows, for those who cannot see it, P98 Check accessibility, P99 Design suggestions.
