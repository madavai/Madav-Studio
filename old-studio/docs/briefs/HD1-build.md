# HD1, the record: hand it on (every tab, slides, print, PDF, pictures, a sheet a tile)

The brief: `docs/briefs/HD1.md`. Branch `claude/s17-HD1`, pull request #1074, decisions 6000 to 6010 (`docs/adr/6000-a-dashboard-handed-on.md`). An older, finished step HD1 (#397, observation 355: the head of a page) used the same branch name; its history is joined, nothing of it is changed. In the
rules this one is "HD1 of the ten".

## The points in my own words, before a line was written
- **B81**: Present on a dashboard goes through all its tabs, page after page, a long tab in several pages cut between rows of tiles; the count, the arrows and the list go through all of them; a filter set on one page holds on the next; a tile calm until the pointer is on it.
- **B77**: a dashboard becomes a presentation named after it: a cover, a slide a page, its charts alive, nothing left out in silence.
- **B76, P90**: a PDF that looks like the screen, whole tiles side by side, words that can be searched, nothing of the app; a presentation's with its own cover and closing.
- **B80**: Ctrl+P gives that same print. **P91**: 1, 2, 4 or 6 slides a sheet, with notes or lines. **P92**: a slide as a sharp picture, or all in one zip.
- **B78**: a workbook with the rows as filtered and a sheet a tile.

## What was built
| Point | Before | Now | Where |
|---|---|---|---|
| B81 | The tab that was open, a screenful at a time | A page a page of every tab; "3 / 7"; the list names tab and place; on a phone a page is a tab | `dashfit.js` (`tour`, `pages`, `cut`), `present/paging.js`, `mode.js`, `pages.js`, `viewer.js` |
| B77 | One slide of the open tab, unreadable at eleven tiles | "Slides" in the Download window makes a presentation in the app; the presentation file is a slide a page too | `shell/slides.js` (`fromDash`), `widgets/handon.js`, `present/export.js` (`dashDeck`), `canvas/files.js` |
| B76, P90 | Tiles stacked at full width on A4, a code on every sheet | Pages at the slide's shape as they stand on the screen; the code on the first sheet; a presentation with its cover and closing, nothing else | `present/paper.js` |
| B80 | The browser printed the app's tools | The same print, read, edited or presented | `present/paper.js` |
| P91 | Not there | Slides on a sheet, Beside them; a long note whole on a sheet of its own | `present/paper.js` (`handouts`), `present/deck.js` |
| P92 | Not there | PNG at twice the size, one or a zip; a tile's own picture by one function | `present/paper.js` (`raster`, `savePictures`, `tilePicture`) |
| B78 | The rows alone | The rows, then a sheet a tile | `widgets/handon.js` (`figures`), `views/sheet.js` |

**Out of the code**: the old report's writer and its table layout (`shell/views.js`), a slide's second drawing for it (`views/lib/slide.js`), `PORTAL.tabs.report`.

**The data build's files** (named to the coordinator before): `templates/views/lib/widgets/` `handon.js` (new), `parts.txt`, `hand.js` (Put on a slide asks `slideItem`), `kpi.js` (lends `hand`), `heads.js` (a tile's picture), `reading.js` (`tops`, `sheet`, `data-pz-page` heard), `window.js` (`blockShow`: a block plays as its page comes), `tabs.js` (`report` deleted); `templates/views/sheet.js` (the workbook's further sheets).

## Numbers
The example's Sales dashboard, 38 tiles in four tabs: PDF of 17 pages in about 5 s, presentation file in 8 s, slides in the app in 4.4 s, workbook in 2.8 s. A presentation of 20 pages: PDF in 2.1 s, pictures in 3.6 s. 166 tiles: a workbook of 133 sheets in 5 s.

## Pressed by hand before "ready" (`docs/briefs/dive/done.md`, 11)
1. **Empty cells, words, below zero, nothing**: a file with blanks, "n/a", a day missing and -20: the sum 2, the month without a name 7, South -20 in red below the line, the same on the screen, in the PDF, on the slide and in the workbook (a blank stays blank there). A dashboard of one tile and an empty tab: one page, the empty tab none.
2. **The downloaded page and workbook beside the app**: the file's own Present goes through the same 17 pages, 38 tiles once each; after Germany is chosen the workbook, the PDF and the slides say 324,120, the screen's figure.
3. **Undo and Redo**: nothing of a print, a picture or a file changes anything; the presentation made is a new document, deleted and given back as any.
4. **What is not in sight**: a tile taken off by its eye is in no page, print, slide or sheet; a hidden slide in no print, picture or show; the filtered rows in none.
5. **After it was first drawn**: a newer file (sum 902) is in the PDF at once and on the slides made before it.
6. **What was kept before**: nothing new is kept. The neighbours' blocks: below.
7. **A phone**: a tab a page, scrolled as it reads there; the Download window's kinds in one row, nothing wider than 390.
8. **French and Spanish**: every new word; a person's titles, tabs and names as typed.
9. **Dark**: the window and the show; paper is always light.
10. **The same on a dashboard, a presentation, a slide**: the one Download window, the one print, the one picture.

## How to check it (for the tracker's "try")
- **B81**: Open a dashboard with tabs, press Present, then the Right arrow: every tab comes, a long one in several pages; the bar says 3 / 7.
- **B77**: A dashboard, Download, Slides, Make the slides: a presentation of its name opens, a slide a page, its charts alive.
- **B76**: A dashboard, Download, PDF, Make the PDF, then Save as PDF in the print window: the pages look like the screen.
- **B80**: Press Ctrl and P on a dashboard, a presentation or a slide: the pages stand in the print window, no button of the app on them.
- **B78**: A dashboard, filter it, Download, the spreadsheet file: the first sheet has the rows, then a sheet a tile with its figures.
- **P90**: A presentation, Download, PDF, Make the PDF: your cover, every slide a page, your closing.
- **P91**: The same, Slides on a sheet 4, Beside them Lines: four slides a sheet with lines to write on.
- **P92**: A slide, Download, Pictures: a sharp picture; from the presentation, all of them in one zip.

## Limits
- A PDF is made in the browser's own print window (the brief's choice): a person chooses Save as PDF there. Inside the Claude artifact, where no print window opens, a file is handed over that prints the same way.
- The browser's own menu > Print is told of too late to draw the pages: it prints the page as it stands without the app's tools.
- A tile's title that is cut on the dashboard is cut in the PDF as well.
- A chart that shows a distribution writes the figures of its members' bands, not the members, in the workbook.
- A read slide of a presentation cuts a chart's title where "See the detail" stands beside it, as before.
- PS1 (hidden slides in the Download window) was not merged when this was finished: its lines about the eye are taken over word for word.
- Nothing came from outside: no library, font, icon or picture.

## Checks
| Check | Result |
|---|---|
| The eight points | 8 of 8 work to their end; all eight stop on main's page. Their state stays `work`: `done` is for whoever did not build them |
| The block "HD1 of the ten" | passes on the test page and on the app's page (38 tiles in four tabs, its file, one tile, a phone, sixty slides, a long note, no room) |
| Neighbours, each alone, on the test page | 12 on the final tree, 69 in all: blocks of the show, the Download window, files, the presenter and the Help. Seven read what this step changed and were brought to it (DP1, Y3, FX13, FX20, FX22, SF1, CS1's words); "DT1: a design theme's rail" fails as on main |
| What they found in this step | a living block on a further page had played unseen; the show opened on the first tab, not the open one; Down and Up did nothing. Mended, in the app and in the file |
| The whole unit suite | last whole run on 8cf3abfd: 757 tests, 112 component checks, seven failed, all mended and rerun one by one. **On the final head it was stopped before its end** (the sessions were closed); no failure up to there |
| Fresh build, `check-split`, `tokens.py --check`, `check-handon`, `check-help`, `test_rules`, `test_adr` | pass |
| The page before the first screen | 5,971.9 KB on main, 5,974.5 KB here (ceiling 6,430) |
| Not run | the full walk (a worker never does) |

## Where this stands (24 December 2026, 08:10 UTC, the sessions being closed)
- **Done**: all eight points, both parts, whole; also a presented tile's head icons (calm; they come with the pointer on that tile, by the keys, on a tap, and go with the show's bar).
- **Half done**: nothing.
- **Next**: the unit suite once on the head; a fresh reviewer presses the eight points; PS1 (#1055) meets `present/deck.js` (the eye, hidden slides): keep both; the "How to check it" lines go into `track.json`.
- **Learnt**: a dashboard's pages are cut while the page is laid at 1200, so nothing that measures may read it under the last page's transform; a tile on a further page is there but unseen, so whatever plays or counts must ask `data-out`; the show must start from `PG.now`, never from the page's address.
