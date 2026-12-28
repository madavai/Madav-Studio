# WALK1: what the full walk found

The walkthrough session's report on `docs/briefs/WALK1.md`, 24 December 2026. Nothing was mended and no check was changed.

## The head
`main` at `24752bae2edbdaae3b78c3a34e71088f4809a04d`. A fresh build equals the committed `site/`; `tools/tokens.py --check` is clean.

## The counts
- **Unit tests**: 787 run in four groups side by side, 1 failed (also alone), 1 skipped.
- **The empty start** (`tools/check-start.js`): 10 right, 0 red.
- **The page's walk** (`tools/check-served.js`): all 499 blocks once: 6,792 checks right, 82 red, 49 blocks not green, 11 of those stopped by an error.
- **The 49 run again, two at a time**: 48 not green again, 1 green (red under load only).
- **Of the 49: 11 are the app's (six causes), 37 the check's, 1 load.** The red unit test is the check's.

**How it was run.** Each block ran in a process of its own (cut as `tools/check-block.js` cuts), three and later four at a time, not as one long run: a block that throws ends the whole walk, and "The right panel tidied" does, at line 22936 of 41976. One stop at 18:33 UTC to go from three to four; the three blocks then running were started again.

## The app's: six causes, eleven blocks
"Line" is the block's line in `tools/check-served.js`.

| Cause | Blocks (line): checks red | What a person sees, and the steps | What proves it | Files a mend would touch |
|---|---|---|---|---|
| **A1. One name used twice in the widgets' script.** `figsOf(it)` in `handon.js` replaces `figsOf(key)` in `window.js`, because the parts are joined into one script | 2686 stopped; 14322 stopped; 31238 stopped; 33006 stopped; 35001: 1, stopped; 38195 (EN6): 1 | A dashboard with a chart of typed figures, its three dots: **"Edit the figures in Data Factory" is missing**. The window that edits a chart's own figures does not open | By hand: the menu read has 11 entries and not this one, while the source's figures are there. In a scratch copy with only that one function renamed, all six blocks are green | `templates/views/lib/widgets/handon.js` |
| **A2. The editing screen's phone menu stops at an empty entry** | 8066 (TH-G): 2, at 390 only, light and dark | At 390, edit a dashboard, press the three dots at the top: **only Preview; Rulers and Grid are missing**. A theme's Slides section also lacks Sample content. A script error each time | By hand with taps: "This page: Preview" alone, and "Cannot read properties of null (reading 'b')". In a scratch copy with the empty entry left out: "Editing: Rulers, Grid", no error, the block green (77 checks) | `templates/editor/screen.js` (the group "Editing"), or the list in `PORTAL.phoneSheet` |
| **A3. A tile hidden and shown again moves other tiles** | 18891 (U15d): 1 | A dashboard, "Everything on this dashboard", the eye of the first tile, pressed twice: **"by way" goes from the third row to the first of the charts, "by month" goes under it, gaps stay; also after a reload** | By hand at 1440: the order was month, shop, country, way; after it is way, shop, month, country, and the same after a reload | Not traced to a line; begin at `templates/eyelist.js`, `templates/views/lib/widgets/hand.js` and `places.js` |
| **A4. A second theme deleted quickly is ignored without a word** | 4887 (Design themes): 2 | The list of design themes, Delete on two themes within about a third of a second: **the second stays, nothing is said** | Four presses each: at 150 and at 300 ms every second press did nothing; at 1 second all four worked. The second red check follows from the first | `templates/shell/themes.js` (about lines 819 to 836, `busy`) |
| **A5. Notes of the example name rows that are gone** | 41788 (BU1): 1 | How to, the notes of a goal and of pivot tables: **they send the reader to "Target or limit", "By", "Split into columns by", "Largest only" and "Show figures as", which those charts' cards no longer have** | The check compares each note with the cards of that very chart; at least 8 names on 3 tiles (it prints the first 8 alone). Not pressed by hand | The example's notes: `sample/brenvo/build/howto-all.js`, `how-to-dashboard.js`, and what they are built into |
| **A6. A French word in the wrong gender** | 11623 (R19): 1 | The Colours window in French: **"Utilisés récemment" where "Utilisées récemment" is meant** | "Used lately" stands in the dictionary twice; the later one wins | `templates/tguide.js` line 133, `templates/shell/languages.js` line 209 |

## The check's: 37 blocks
"Hand": the thing was pressed or read in the built page and is right. "Read": judged from the check's source, the values it printed and the recorded rule, not pressed. Every one is red alone too. All mends are in `tools/check-served.js`, except where a file is named.

| Block (line) | Red | Why the check is behind | Proof |
|---|---|---|---|
| The walk's start | 2 | A dashboard is presented and written page by page since HD1: "1 / 6" and six slides, not one | Hand: six pages, each with its own tiles |
| Filters (846) | 1 | The line now also says "30 of 360 rows" | Hand: 1,970,651 becomes 212,798 for one shop |
| A file as a page (1213) | 2 | An empty column is no filter since F294; `docs/reference/ingest.md` still says every grouping is | Read |
| Under the pointer (2951); SF2 (39871) | stopped, stopped | They aim at a tile's icon before the pointer is on the tile; at rest the title lies there | Hand: with the pointer on the tile every icon takes the press, 10 tiles, 1440 and 1024 |
| CL6 (16635) | 3 | The same for the three dots; and one more thing stands in the row of filters (18, not 17) | Hand for the dots, read for the rest |
| Reading in parts (3321) | stopped | `tests/messy.py` writes three workbooks (1904, days, money) with no expected answer beside them | The files listed: 3 without |
| Objects on a canvas, S6 (6175); D5 (17444); OL-2p (26194) | 1, 4, 8 | Steps of typing stay steps once the words are left (FX30); they expect one Undo for all. The later red checks in 17444 and 26194 follow from it | Hand: each Undo takes a word or a look back; a text added goes at the second |
| Y1 (28321) | 1 | The same rule while typing (FX27) | Read |
| DT1 (6786) | 6 | FX27 took the line under the rail out | Read: the rest of the check holds at every width and face |
| Tables on a slide (8729); a table's filters (13212); a table's formats (13360) | 1, 1, 1 | They look for the printed table in the document; since HD1 each printed page has a root of its own | Hand for a plain table: it is in the print, right, with no script. Merged cells, filter and formats not pressed |
| The New menu, N2 (11850) | 1 | It expects a group of built-in sources, which left the app | Read |
| Steps on a dashboard, U6 (16160) | 1 | It chooses a step of the second tab, then presents: the show opens on the tab that was open (HD1) | Hand: from the first page the arrow walks both steps, then the pages |
| U11 (17601) | 1 | It wants a figure's icons in the title's row; a figure's tools are drawn only under the pointer | Read: the figure's tools have no size at rest, the charts' stand in the row |
| Older sources, DM3 (19229) | 2 | The three dots also hold "Earlier versions" (#1113) | Read: Remove still asks twice and removes |
| FD1 (19847) | 1 | The Help has one part more, the pivot table (#1046) | Read |
| Ideas (20883) | 2 | A figure's icons stand higher than its head (GF1) | Hand at 1440: within the tile. The phone not pressed |
| Timeline, ST3 (22363) | 1 | The first match is now the notes' heading, "Notes" | Read |
| The right panel tidied (22936) | 2, stopped | The table's panel is new; `ed-fb-w` is gone | Read. **Least sure**: the table's rows have no name at the left, and no recorded word was found that they may |
| FX13 (29901) | 1 | It looks at the first tile's form icon; a figure at 1024 shows its three dots alone | Hand |
| FX14 (29978) | 1 | It changes the small copy in the presentation's list, not the chart on the slide | Hand: the chart follows at once, to June, July and August |
| Observation 450 (32962) | 1 | It taps a Settings key that has no size on a touch screen, so nothing was tapped | Hand: no such key at 390 and 1024 |
| TE2a (35432) | 2 | A cell holds a new line now (#1101); a whole column is written C:C | Read: the formula's answers are the ones expected |
| ER1 (35815) | 2 | Twelve tools, not eleven (Earlier versions) | Read: one line at 390 and 360 |
| DA3p2d (36657) | 1 | It looks for the filter's list where it no longer hangs | Hand on 300 rows: the list offers its values. Not on 200,001 |
| DA4e1 (36930); DK1 (37347) | 8, 5 | The columns stand in the file's own order (#1085, #1096); they expect groupings, month, figures | Read |
| SP2 (37507) | 2 | It reads a figure from an element that is empty now | The tile itself says 122,985, the same as the borrowed one |
| EN5 (37683) | stopped | After Clear it finds no list, at 1440 | Hand: the list stays after Clear, 3 of 3. **Why the check misses it was not found** |
| EN3 (38358) | 3, stopped | A lens is one press since BU1, not a card, and greyed where there is no year before | Hand for the dashboard, read for the show |
| CL7 (38650) | 2 | The figure as in SP2; a goal has "Green from" and "Amber from" again since GF1 | Read |
| FX18 (38975) | 1 | A figure's notice stands at its foot by its own rule (`order:1` in `styles/portal.css`) | Read |
| MN1, F95 (41545) | 1 | Every row stands at its own address (#1096), so 1 and 2 stand two rows lower | Read |

**The unit test** `tests.test_workbook` (F314): the check's, as already recorded. It writes four figures of money.xlsx as numbers where the app reads hours. File: `tests/test_workbook.py` or its second reader.

## Red under load only
"The design options of every living block" (21698, LO1): 1 red in the walk, green alone.

## The blocks the brief names
- Red alone: "The right panel tidied", DT1, "Older sources", S6 (all the check's); "Design themes" and U15d (the app's, A4 and A3).
- Green in the walk and again after it: TE2f, S14b, SP3. DA4g2: green in the walk and six times out of six after it.

## What was not checked
- **The published copy**: https://dtckit.pages.dev is behind its sign-in and no session can read it. It serves what the host builds from `main`.
- **What stands after the stop** in six blocks: 2951, 3321, 22936, 37683, 38358, 39871. (The other five that stopped ran to their end, green, in the scratch copy of A1.)
- The lines marked "Read" above were not pressed by hand.
- The scratch copy was a proof alone: nothing of it is in this branch.
