# CL5b: the blocks with an Organization page, and the checks that were behind the app (section 17, 23 December 2026)

Asked by section 17's coordinator (23 December, ~11:00 and 11:18 UTC). How a block is moved: `docs/briefs/CL4-build.md`, `docs/briefs/CL5a-build.md`; the rule:
`docs/reference/checks.md`, "The walk's own small dashboard". No product code changed: a person sees nothing of this step. Decisions 5728 and 5729: not used.

## 1. The 21 blocks with an Organization page as "any page"
All 21 are off it and green on the app's page (`site/index.html`), which has none of the old pages.

| Block | Checks before | Now, the test page | Now, the app's page |
|---|---|---|---|
| Observation 442: while presenting on a tablet the slides' list and Home stand in the screen's corner, off the slide | 7 | 7 | 7 |
| an export never writes a figure that is still counting up: a page shown as a slide and left, then exported at once, | 1 | 1 | 1 |
| SEC2: a backup from someone else | 5 | 5 | 5 |
| Observation 444: on a tablet a presentation's own tools at its head's right end | 4 | 4 | 4 |
| What R6c left of a file's things | 5 | 5 | 5 |
| OL-6: Rename by a double click is a switch of Admin Control on slides too | 7 | 7 | 5 |
| What R6b left of a file's things | 6 | 6 | 6 |
| A theme worn by the slides | 7 | 7 | 7 |
| Themes without a cover or closing, and an uploaded slide read right | 14 | 14 | 14 |
| TH-C: a theme's tiles, one order, and the way back | 89 | 89 | 88 |
| Folders as a row of cards above the documents | 14 | 14 | 14 |
| A cover's animations | 10 | 10 | 10 |
| Everything of an uploaded slide is an ordinary thing | 11 | 11 | 11 |
| The New slide window's layouts and a slide's ground picture | 9 | 9 | 9 |
| One colour picker | 15 | 15 | 15 |
| A file's things are the canvas's own kinds | 15 | 15 | 15 |
| One experience for every presentation | 13 | 13 | 7 |
| TH-D: one card Background and one order of cards | 17 | 19 | 19 |
| A cover uploaded becomes editable | 32 | 32 | 32 |
| Deleting slides and presentations | 16 | 16 | 14 |
| Tables on a slide | 37 | 37 | 36 |
| **In all** | **334** | **336** | **324** |

- **Fewer checks on the app's page, more on the test page**: a part that reads only an old page stands under `OLDPG(page, id)` and leaves with that page: two hand-kept
  pages' own Undo (OL-6), the Organization section's page of slides (One experience, 6), a page of the portal among slides being deleted (Deleting, 2), a table beside a
  page's own content (Tables on a slide), a theme opened from a page (TH-C). Search the walk for `OLDPG(` to find them all.
- **TH-D has two checks more than before**: its web page of slides and a page's presentation file. They stood behind the question whether an old page's host was there;
  hosts are made when a page is first opened, so on neither page did they run any more, and nothing said so. They run now on a slide, on both pages.
- **Words changed because they named what is no longer read**: 444 ("two presentations' pages of slides"), "A theme worn by the slides" ("a slide presented").
- **444**: the tools' right end may stand 4 pixels in: a presentation's head keeps 4 at its sides, the Organization page's kept none.

## 2. The checks that were behind the app
Each looked into: none is a fault of the app.

| Block | Failed | Why | Now |
|---|---|---|---|
| A dashboard's steps are the slide's steps | 3 of 17 | what was done is said at the foot since EN9; the check read the top line | 17 |
| Looks: the same things arranged more than once | 1 of 22 | the same | 22 |
| DT4: a dashboard's downloaded file wears its theme's band | 6 of 66 | the same | 66 |
| RN1 (RN1c) | 1 of 11 | its third dashboard was never made: the way from a file to a dashboard has changed; it takes today's | 11 |
| Spotlight while presenting | 1 of 19 | presented, the board has less height, and the tile pressed lay below what shows; it is scrolled to first | 19 |
| Observation 457 | now and then | it waited for a message marked "kept"; the message is one with "The figures of ... were changed" now. It waits for the figure changed and an Undo, whatever the mark | 21 |
| EN10 | 1 run in 7 | no missing wait: its four windows run at once and shared three names never declared (`g2b`, `h1c`, `SEEN`), so one window read another's page. Declared | 60 |

## 3. Found on the way, nothing mended
1. **A design theme's card "Tiles" does nothing on a slide of one's own.** It says "They dress the tiles on a slide" (corner, border, shadow, padding, gap), and it
   dresses a built-in page presented as a slide (`templates/present/shapes.js`, `tilesOf`). A chart on a slide keeps the house's 9 pixels and its shadow under a
   theme with 3 and none. When the old pages leave, the card acts on no slide. Its check stays on the old page, under `OLDPG`.
2. **Asked**: a dashboard presented says its name twice, once as the show's title and once as the page's own (seen in the picture "3-dash-show" of the Spotlight block).

## 4. The blocks that still name an old page, and what each waits for (CL8 begins here)
Counted from the walk on this step's head (the rule of decision 5442): **77 of 379**, of which 9 are moved already. Lines of code in brackets.

- **Free now**: held by EN3, EN8 or FX11, which are merged. The next batch, as CL5a's first wave (small to medium each), 14: Cover and closing designed (154); One icon picker (132); Every way a slide is made writes a canvas slide (124); The Steps and Controllers galleries (96); Shapes that know a figure or their words (104); The bottom rail sized to what is on, centred, and easier to see (233); CS1: the Download window's kinds of file as small tiles (46); CS1: one field of the house for every place a user types (45); CS1: one rail of the house for every row of choices (61); OL-SD: one kind of dashboard, one way to start, one Save as (180); One Bring in window for slides and dashboards (134); FR-B: play through time, one handle of time and the presenter's remote (67); FR-S F31: a tile that lives anywhere (61); Observation 451: whatever a click or a tap opens shuts at a press elsewhere or on another key (84).
- **Waits for EN7** (it runs), 6: The chart gallery and chart icons Set 2 (87); A chart on a slide: full options and its head (99); A new chart from any source (112); One tile and its controls, one chart window (90); D5's two leftovers deleted from the code (43); AM1: Add a chart takes one or many; a component changed into a chart again (76).
- **Waits for FX13** (the home's Figures for a dashboard made from a file), 4: A front page tile's contents chosen as blocks (97); Arrange Home Page, the folder cards compact, a chart block bare, figure blocks that count up (115); Turning blocks of one's own, figures and charts (97); One click adds; stacked charts without seams; room round a table; the panel open; figures that really count up (148).
- **Not moved, needs writing anew or a cut**: a part of each stays, a part leaves with the old pages, 3: the page's KPIs arranged by the reader (views/lib/widgets.js): add any form, mistakes are said, remove, undo, kept, reset (113); a link on a slide: the page it leads to opens as it is, with a way back to the slide on top (32); The slide create screen (257).
- **A figure joined on an ID, or the portal's own sources**: needs a second made-up file joined to the first; what checks only an own source leaves, 7: one head on Projects and People too (filters above the summary, the emblem on the right), and filters saved on Chargeback (66); The insert bar on a dashboard (101); The phrase box: a few words read by fixed rules into a block (92); The page of a source of the portal's own (110); SP2: one draw a change (88); Your data sources, a place to act on data; a folder linked to any dashboard (173); The last data controls off the built-in pages; a template for the portal's own sources (96).
- **The data build's word first**, 13: Wrong figures on a dashboard (83); Downloads that break (69); A budget file keeps its own columns as groupings (68); One profile of a table (71); One grid, read mode (77); A data source's own page (107); The file's acts on a data source's page (119); The portal's own sources in the Data Factory (123); The window Your data sources is gone (64); The file acts stand in the Data Factory alone (88); DH1: a data source's head made plain (50); Link by header; Rename a column (106); CS1: the tour deleted; Settings' Help row reads How to (30).
- **The three largest**: cut into blocks first, a worker each, 3: filters apply to the whole page and to what is downloaded; the front page fits one screen (705); a downloaded HTML presentation: cover, the chosen pages, closing slide (1146); Under the pointer (1847).
- **Leaves with the removals of CL6 and CL7** (review, story, weather, notices), but for what stays of each, 5: Chapters and review mode (45); Tell it as a story (47); FR-S F32: the weather of the business (61); 441: the weather and the KPIs out of range chosen like a tile (61); FR-N: the dashboard notices; health as behaviour (65).
- **Waits for CL8, leaves with the old pages**, 13: the Organization pages always open as slides (145); the support team's KPIs on the Operations KPIs page: counted from the roster, and everything narrows on a click (119); Chargeback downloaded by itself: no Back, Forward, trail or "All sections", and the emblem still animated (26); Projects and People: their KPIs are arranged and added to in the same way as Chargeback's (23); the blocks of Operations KPIs: each one's KPIs are a reader's to arrange, and a cost joined on an ID equals the block's own (41); a downloaded HTML file of chosen pages (the whole portal's file deleted by step CS1): it carries a reader's KPIs, and nothing in it arranges them (20); uploading a chargeback export: read in the page with the same rules as the Python adapter, kept in this browser only (132); An Organization page in the editing screen (266); Organization is a presentation (150); What R8 left of Organization (147); The Organization pages' tiles are ordinary charts (94); AF-C: the built-in pages' summary is tiles of the one engine (48); TD4: stickers (44).
- **Moved; a guarded part leaves with CL8**: `OLDPG(`, and in two a question of their own, 8: A theme worn by the slides (92); TH-C: a theme's tiles, one order, and the way back (95); Tables on a slide (302); One experience for every presentation (164); Deleting slides and presentations (192); OL-6: Rename by a double click is a switch of Admin Control on slides too (59); Folders as a row of cards above the documents (95); FX11: small faults found on the way (63).
- **Moved; an old page's name is only a word there**, nothing to do, 1: TH-F: a downloaded file without the logos, its foot one line, its words the theme's (107).

## What the next worker needs
- **A file of slides to open**: take the app's own, `PORTAL.shell.saveHtml([slides], { title, by, date })`; a file patched by hand with `data-pages` knows no slide of one's own.
- **A presentation keeps the cover and the closing it was made with.** To see a theme's cover as it stands now, make a presentation now
  (`PORTAL.shell.decks.make(name, [id])`, which moves the slide).
- **A slide belongs to one presentation**: the same slide in two leaves the second empty, with no pencil.
- **A seed that writes `portal.slides` or `portal.decks` whole** takes the walk's own slides away: use the block's own slide there.
- **An old page opened by its address starts the show by itself; a slide of one's own does not**: `PORTAL.shell.present.deck([id], id)`.
