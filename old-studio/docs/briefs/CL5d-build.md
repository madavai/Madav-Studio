# CL5d: the three largest blocks of the walk, cut and moved off the old pages (section 17, 23 December 2026)

Brief: `docs/briefs/CL5d.md`. How a block is moved: `docs/briefs/CL4-build.md`, `CL5a-build.md`, `CL5b-build.md`; the rule: `docs/reference/checks.md`, "The walk's own
small dashboard". No product code changed: a person sees nothing of this step. No decision number used.

## 1. What was done
- The three blocks are **86 blocks** now, each with a browser of its own, cut by what they check; each new header ends with "(step CL5d)" (the first of the third keeps its old one).
- **61 stand on the walk's own dashboard, its slides or the home**, and run on the app's page; their names are in `tools/walk-app.json`.
- **25 check only what leaves**: each is named "leaves with the old pages: ..." and stands under `OLDPG(page, id)`. CL8 deletes them by that name.
- **No check went.** Where one check read something that stays and something that leaves, it is two now, which is why there are more than before.
- Two checks failed on main, both behind the app since FX12 (a dashboard's file holds its own tiles, no `.tile` any more): "budget in a file" and "A page from a
  file downloads as information". They read the file as it is now and pass.
- Shared: `WD.all` in `tools/walkdash.js` (the ten tiles' names, for an arrangement that shows none of them); `carriedKit` at the head of the walk (a browser that kept
  slides from before the canvas, for three blocks).

## 2. The tables
Before: each old block run whole on main's test page. Now: each new block alone, with `tools/check-block.js`, on this branch with main merged in. "-": empty there, as meant.

### 1. "filters apply to the whole page and to what is downloaded; the front page fits one screen"

| Block | Test page | App's page |
|---|---|---|
| filters apply to the whole page and to what is downloaded: a dashboard's own file, its figures, its clicks, its further copy | 7 | 7 |
| leaves with the old pages: Projects and People as files | 4 | - |
| a page with no file of its own downloads as the packed file, its program shrunk, or as the PDF report, with none | 6 | 6 |
| on each tile, without the pencil: removed, resized by its edge, the arrangement kept as a view under a name | 6 | 6 |
| the further forms and choices of a KPI: pivot, funnel, Pareto, bullet, text, 3D, a click that goes deeper | 18 | 18 |
| alerts: a KPI out of range on its tile, over the page and in the bell; its figures in sentences; what if | 5 | 5 |
| leaves with the old pages: the alerts on the front page's tile | 1 | - |
| a budget: its file recognised, a KPI set against it, its sentences, its marks in the page's own file | 7 | 7 |
| tabs inside a page, and a free canvas | 3 | 3 |
| a KPI shown on another page; about this data; the PDF report's cover; an empty dashboard | 5 | 5 |
| leaves with the old pages: the blocks of Operations KPIs hold a KPI of another page and download by themselves | 3 | - |
| any file as a page of its own: read, built, filtered, downloaded, listed, removed | 5 | 5 |
| combined charts, trends, small charts, how figures are written, a legend's colour, pivots, slicers, notes, the weight of the text | 21 | 21 |
| leaves with the old pages: a short choice of a block as a row of buttons | 2 | - |
| leaves with the old pages: a block of Operations KPIs a reader arranged, in a downloaded file | 1 | - |
| full screen: the front page takes the screen's whole width | 3 | 3 |
| **In all: 94 before, 97 now** (86 that stay, 11 that leave with the old pages) | **97** | **86** |

### 2. "a downloaded HTML presentation: cover, the chosen pages, closing slide"

| Block | Test page | App's page |
|---|---|---|
| a downloaded HTML presentation: cover, the chosen slides, closing slide | 3 | 3 |
| a phone: no sideways scrolling, every menu whole, every button with its words | 8 | 8 |
| leaves with the old pages: the built-in pages at a phone's width | 3 | - |
| leaves with the old pages: figures joined on IDs on Operations KPIs | 4 | - |
| a new KPI page is one description handed to the central engine | 4 | 4 |
| a slide of one's own from its section's New slide to its removal | 9 | 9 |
| leaves with the old pages: a page's three dots where its texts cannot be changed | 1 | - |
| presenting: notes for the speaker, a presenter window, a pen, a highlighter and a laser | 3 | 3 |
| leaves with the old pages: the Executive summary | 1 | - |
| a slide kept as a layout starts the next slide | 1 | 1 |
| analysis: a scorecard against goals, a forecast to the year's end, what changed; no search | 2 | 2 |
| teamwork: the actions and decisions log, the roles, the activity kept in this browser | 9 | 9 |
| a text of the reader's own on an empty dashboard | 1 | 1 |
| leaves with the old pages: every block of Operations KPIs in one file | 1 | - |
| a workbook with several sheets becomes one data source a sheet | 2 | 2 |
| matching the columns of a budget file by hand | 5 | 5 |
| leaves with the old pages: matching the columns of the chargeback and of the change requests | 5 | - |
| a page from a file, kept up: columns of one's own, a join, a newer file, a backup and its restore | 5 | 5 |
| bring your figures: files, pasted cells and typed figures become a dashboard | 14 | 14 |
| the reading tools over a page's KPIs: the records behind a figure, what needs attention, saved views | 4 | 4 |
| the show: build steps, captions and grounds, auto-play, a wall screen | 4 | 4 |
| a component of a dashboard changed into a chart | 2 | 2 |
| a table pasted and a chart of one's own figures on an empty dashboard | 3 | 3 |
| the show's transitions and grounds, on the screen and in the presentation file | 10 | 10 |
| one chart icon on every tile that can be drawn in more than one way | 1 | 1 |
| one control: every field, choice and button of a page's lines is one height, by touch too | 5 | 5 |
| **In all: 101 before, 110 now** (95 that stay, 15 that leave with the old pages) | **110** | **95** |

### 3. "Under the pointer"

| Block | Test page | App's page |
|---|---|---|
| Under the pointer (step HT8) | 3 | 3 |
| leaves with the old pages: a standard tile's chart button under the pointer | 1 | - |
| a first visit: no tour, Help and its keys | 3 | 3 |
| the languages: French and Spanish on a dashboard, English back | 3 | 3 |
| the shared store: an action written in one browser shows in another | 1 | 1 |
| leaves with the old pages: the keys to Projects, and French on Chargeback | 3 | - |
| the company's settings shared through the store | 12 | 12 |
| leaves with the old pages: a theme's tile corner on a page presented | 1 | - |
| the page's tools in the bar and on the title's row; a legend under its chart | 3 | 3 |
| leaves with the old pages: a block's measure chosen by its icon | 1 | - |
| leaves with the old pages: a standard tile in another form | 1 | - |
| leaves with the old pages: a standard tile's chosen form in a downloaded file | 1 | - |
| the names of the compact tools in French | 1 | 1 |
| a new chart's window is a format pane | 4 | 4 |
| a file too large for this device | 1 | 1 |
| reading in parts: a large file a piece at a time, the page still answering | 3 | 3 |
| every form of a KPI in a dashboard's downloaded file | 1 | 1 |
| leaves with the old pages: the forms of a KPI in a block's downloaded file | 1 | - |
| more French and Spanish: a dashboard's own sentences | 1 | 1 |
| leaves with the old pages: Chargeback's and the Executive summary's sentences in French and Spanish | 1 | - |
| a filter's chosen row, a centred legend, and the show's list of slides | 2 | 2 |
| a tile's head, and its menu that acts at once | 2 | 2 |
| filters a reader adds and removes, saved views with a star, rows or canvas | 6 | 6 |
| leaves with the old pages: a starred view on the front page's tile | 1 | - |
| both slides move in every transition | 5 | 5 |
| both slides move in a presentation file | 2 | 2 |
| slides from before the canvas: carried at boot, read as cards, on a phone and by a viewer | 7 | 7 |
| slides from before the canvas, presented | 4 | 4 |
| slides from before the canvas, in their files | 3 | 3 |
| the house's own cover and closing slide | 3 | 3 |
| leaves with the old pages: the front page from a data file | 3 | - |
| the theme's editing screen is about looks alone | 1 | 1 |
| leaves with the old pages: the words of a company's trade | 5 | - |
| leaves with the old pages: Operations KPIs from any sources | 11 | - |
| your company in Settings: Title, colour, logo, and back to the build's | 6 | 6 |
| a design theme changes the slides, never the app's shapes | 2 | 2 |
| the workspace: one document, sections of one's own | 4 | 4 |
| leaves with the old pages: a section of the build switched off | 1 | - |
| your company and the workspace in a downloaded file and for a viewer | 2 | 2 |
| more forms on an uploaded cover | 3 | 3 |
| your documents: the home's tiles, search, New, folders, a dropped file | 7 | 7 |
| leaves with the old pages: the sections of the build among the documents | 3 | - |
| writing a slide, and decks in | 6 | 6 |
| templates: the gallery, a presentation and a dashboard from one, saved, shared | 13 | 13 |
| **In all: 137 before, 148 now** (114 that stay, 34 that leave with the old pages) | **148** | **114** |


## 3. Found on the way, nothing mended
1. **The presenter window ends the show.** A presentation started with Present takes the full screen (`templates/present/show.js`, `start`); opening the presenter window makes the
   browser leave it, and leaving it ends the show (`shapes.js`, `fullscreenchange`), which closes the presenter window at once. Seen in Chromium, with Present and with
   `present.deck`. The old check opened an Organization page by its address, which takes no full screen. The moved check runs in a browser that gives none.
2. **"Only the slides with a caption" does nothing in a presentation shown by itself**: the switch turns, every slide still plays (`deck.js`, `slides()`: `|| solo`). From the
   home's Present, with everything ticked, it works, and the check starts there.
3. **A wall screen started from the home does not go on after it loads itself afresh**: what was ticked for the show is not kept, so it says "Switch on at least one page to
   present." With a presentation it goes on, and the check uses one.
4. **The home's tile of a dashboard made from a file says neither "3 alerts" nor "Saved filters"**; only the tiles of the built-in pages do (`templates/views/home.js`, `alertPill`,
   `cutNow`). When those pages leave, the home loses both. Their two checks stand under "leaves with the old pages".
5. **A pivot in a dashboard's file writes the heading of its total in small letters** ("Total sales (eur)", in the app "Total Sales (EUR)"). The check reads that heading
   without its capitals, and every figure and name exactly.
6. **Languages**: a tile's note ("The 10 largest of 12, the rest together.") and "Showing every row." stay English in French and Spanish; what a tile notices keeps the language it
   was first written in until the page is opened again (that one leaves with CL6).
7. **Matching a budget's columns by hand**: a column left at "Not in this file" is kept as a grouping, while the window says that it is left out.
8. **The third slide of the walk's own document is empty**: its two shapes carry a key the canvas does not read (`shape`, not `p`), so `WD.shapes` draws nothing. Its title and
   its place are all these blocks use.

## 4. What a reviewer may ask
- **Filters kept** are read under "sheet" or under the dashboard's own key: today all of them share one name; step FX14 changes it. Then the first of the two can go.
- **Matching columns by hand** stays with the Budget, so it is checked there; the chargeback's and the CHRs' own stand beside it and leave.
- **Reading in parts**: the first check still reads every untidy file of `tests/messy.py`, the old readers' too; it needs no page, and follows that list when CL9 shortens it.
- **"The words of a company's trade"** and **"Operations KPIs from any sources"** stand under `OLDPG` too: they leave with CL9 at the latest ("Delete both").
- **The keys**: "G then P goes to Projects" leaves; "G then H goes to the home" is checked in its place.
- **A theme's tile corner** on a page presented stands on the old page, as CL5b's finding 1 says: it does nothing on a slide of one's own.
- **The app page's list is 61 blocks longer** (the brief). Should it be too long for the owner's "Own short list", taking the names out of `tools/walk-app.json` is all it needs.

## 5. For the next worker
- **`MINE_PARTS` writes the list of dashboards whole**: put the walk's own back after it, then open the page again.
- **`kpiHost.page` can be asked with the walk's own data** (`PORTAL.shell.pages.data(WD.id)`).
- **A section of the reader's own** (`PORTAL.workspace.sections.set`) has the New slide tile that Organization had.
- **"Apply to all" in a presentation is that presentation's own look**, not `portal.show`.
- **The show's bar has a button more on some slides** (Play this slide, a chart's): compare its width on two slides of one kind.

## 6. Decided by the coordinator (23 December)
- Faults 1 to 5 go to a step of their own (FX15). Of fault 4, "3 alerts" on a tile leaves with Needs attention (observation 477); "Saved filters" is kept.
- The app page's list keeps all 61 blocks: that is the page people open.

## 7. Checks
- The 86 blocks, each alone, with main at 57c0131 (SP4, SP5, CL5b) merged in: 355 checks on the test page, 295 on the app's page, none failed. After that run one line was made
  stricter (the total in "any file as a page of its own" is read to the figure) and its block run again on the app's page: 5.
- One after another they take about 31 minutes on the test page and 25 on the app's (three side by side: about 10 and 8). The three old blocks, run beside each other: 5, 12 and 15 minutes.
- `node --check`; `tests.test_rules`, `tests.test_core_engine`, `tests.test_names`: 53 tests; `tokens.py --check`; `check-split`; a fresh build equals `site/`.
- The block headers: 381 on main, less 3, and 86: 464. The unit suite and the full walk were not run (no product code; the brief).
