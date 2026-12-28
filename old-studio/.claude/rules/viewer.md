---
paths:
  - "templates/viewer.js"
  - "templates/shell/**"
  - "templates/views/lib/kpihost.js"
  - "templates/views/lib/widgets/**"
  - "engine/build/lean.py"
  - "templates/filelook.js"
  - "engine/build/slice.py"
  - "tests/test_slice.py"
  - "tools/check-filelook.mjs"
  - "tests/test_filelook.py"
  - "templates/eyelist.js"
  - "tools/check-headdraw.mjs"
  - "tests/test_headdraw.py"
---

# Downloaded files and the viewer

The binding rules, each by its owner's words in short. The full text, word for word as it stood in the instruction file, is `docs/reference/viewer.md`: read the part you change there before changing it. A step writes its rules into both (the reference in full, here the rule in one line).

## Rules
- **The whole portal as one file**: deleted from the codebase by step CS1 (below).
- **Follow-ups, all in the engine or the viewer**: a dashboard of sent tiles takes components of its own (My dashboard until U18); "Every block of Ops KPIs in one file" left with step CL8.
- **A downloaded file does not explain how the portal is made**: two kinds of HTML file, picked at download; what stands between `/*app<*/` and `/*>app*/`; a sentence that says what a click does is taken out of captions and hover hints there; Be honest about the first kind: a file that reacts to a click carries the program that does it, so packing makes it hard to read, never impossible; The built page carries no notes.
- **A page downloads as information with a small viewer of its own**: and no name beyond them; Nothing of the portal's program is in that file; The viewer mirrors the page's panels, so a change to a panel of the page is made in `viewer.js` too; A file keeps the page's order of names; A file holds only the lines its filters let through, so with a month filter on, what compares months (first and last month, new and stopped) is worked out from those months alone; Every page and block of the engine has its file without any work; A measure joined from another page goes along as figures, never as the join; "Information only" deleted by step CS1 (below).
- **A PDF report**.
- **spreadsheet with a chart of its own**.
- **A chart's head is the app's alone (plan step U5)**: a file drew no head and no three dots; since plan step U11 it draws the app's head (below).
- **A dashboard's steps in a file (plan step U6)**: a file of the whole portal carries the strip (`kept().steps`) and walks it; a viewer file shows every tile (since U11 it carries the strip as values).
- **A dashboard's theme in a file (plan step U8)**: `th` in `kpis` and the theme in `themes`; since U11 a viewer file wears the theme as values too.
- **Download asks the one table (plan step U9)**: `PORTAL.barplan.offers(...)`: `via` menu or window, `save` the files in one order (HTML, PDF, lines, a presentation file, a slide per step; a built-in page's data file left with step CL8).
- **A dashboard's file as the dashboard (plan step U11)**: the viewer carries `PORTAL.chead` and `PORTAL.filelook` (`viewer-src`), never a copy: each tile's head as the app's (Measure as icons on the title's row, the chart icon with every form of `filelook.forms`, three dots of `chead.dots({ where: "file" })`, a reader's KPI with the app's pills); the bar in the house look (no logo: TH-F; light or dark, `.v-btn`), no count of lines (step FX21); the front page's band (`filelook.band`, `bandHtml`) on the interactive file, information only and the PDF report's first sheet, never a presentation file, none when off, the name never twice; `look` and `steps` carried as values (since step DF1 the strip is the canvas's own and a step keeps all four ways, the bar holds five icons more, the tabs stand: the section below); `tools/check-filelook.mjs`, the block "A dashboard downloaded as HTML".
- **The band pinned at the top of a file (plan step U14, observation 118)**: a file with the band is `data-pin`: the band at its size and look, the data scrolling in its own room under it (`.fb-wrap ~ div`), never under or behind it; the viewer keeps its place there.
- **A stacked chart in a file (plan step U15f)**: the viewer carries `PORTAL.stack` and draws stacked columns and areas by it, as the app does.
- **The band's objects in a file (plan step U15c)**: a file draws the band's own objects as arranged (`PORTAL.filelook.band(...).objs`, `bandHtml` in `shell/views.js`), pinned as U14; without the name object the viewer shows its own title.
- **Motion in a file (plan step L1)**: a file of the portal carries `shell-motion` (`PORTAL.motion`) and the canvas's mover, both outside the app's marks, and plays what the app plays; information only and the PDF report hold the finished state.
- **Recipes in a file (plan step L2)**: a file carries `shell-recipes` beside the motion engine and plays every recipe; information only and the PDF report hold them finished.
- **Looks in a file (plan step L3)**: a file carries `shell-looks` beside the motion engine and moves between a slide's looks; information only and the PDF report show the first look, said.
- **Living blocks in a file (plan step L4)**: a file carries `shell-blocks` (`PORTAL.blocks`) beside the motion engine and plays every block from its page's figures, or from the figures the block keeps (`fg`) where its page is not part of the file; information only and the PDF report draw the finished state.
- **A living block in a downloaded dashboard file (plan step LD1, rewritten by step DF1)**: the block goes as itself, as values (`board.block`: `bk`, `fg`; a panel `kind: "block"`), drawn by `PORTAL.canvas.blockTile` and played by the canvas's mover as in the app, its figures counted again under the file's filters where it counts this page by one grouping; no `said`, no `board.still`; the portal as one file and a slide's HTML file carry the app and play it; information only and the PDF report draw it finished.
- **A dashboard's print goes through its tabs, never the strip's controls (plan step NF2, observation 150; since step HD1 of the ten by `PORTAL.dashfit.tour`)**: the live page's tabs, the tab shown, its tiles and what is kept are unchanged; the block "Downloads that break".
- **A file's dashboard keeps its sliders (step FD3)**: `what` on a panel (the levers and where they stood), `PORTAL.fileplay.what` (`templates/fileplay.js`, carried in `viewer-src`), Reset the real figures; nothing of editing goes in; `tools/check-fileplay.mjs`, the block "A file's dashboard downloaded keeps its sliders".
- **Spotlight in a file (plan step Y3)**: a file of the portal carries `shell-spotlight` (data-part); a dashboard downloaded as HTML carries `motion.js`, `spotlight.js` and `spotbox.js` in `viewer-src`, so a double click spotlights a tile there too, to the middle of the room under the file's band.

## A tile's own colours and filters in a page's file (plan step OL1b)
- **What a chart tile carries into its page's file**: `tone` (its own colour and the others', `PORTAL.fxTone`), set by the viewer only from a value of the one pattern `TONE_OK`; `only` (its own filters by name: months, members), under which the viewer counts that tile (`ownOf`, `OWN`), alone where it stands apart (`ap`), else with the filters pressed in the file (step FL1b), says its period and "Only …"; a new value a tile keeps that changes what it shows goes into its panel in the same step, with a check that the file shows what the app shows.

## The one text and picture in a file (plan step OL2)
- **What a tile of words or of a picture carries into its page's file**: plain values of its thing (`PORTAL.fxFile`: `box`, `ns`, `paras` as [role, style, [[words, style]]], `pic` with its address, size, crop, corner, transparency), drawn by the viewer's own `.v-thing` (no canvas in the file); an old file's panels still open.

## A dashboard's new values in a file (step OL-3, first part)
- **The portal as one file plays and draws them; a page's own file does not**: motion stands finished; a shape, an icon and a connector are drawn still there since step OL-3d (below).
## A shape, an icon and a connector in a page's own file (step OL-3, last part: OL-3d)
- **Drawn still, as values** (observation 271: the viewer stays apart, no core logic in the file): `PORTAL.fxFile` hands a shape or icon tile its finished outline (`shape`: `w`, `h`, `vb`, `els`, its words), read once from the canvas's own drawing (`fxShape`); `board.joins(ids)` hands each connector as its two panels, kind, ends, colour, width, dashes (`spec.joins`, written by `kpihost.js`).
- **The viewer's own few lines**: `shapeOf` (every value by one fixed pattern: `SH_D`, `SH_N`, `SH_C`) and `joinsLay` (side to side, foot to head, one column: down the left margin; laid again on a drawing and a resize); nothing moves; it replaces OL-3a's "null for a shape and an icon tile, a connector is not written".

## A dashboard's file shows and plays what the app shows (step DF1, observations 349 and 350)
- **The playing slice is one list**: `engine/build/slice.py` (`PARTS` written into `viewer-src`, `SCRIPTS` the page's own scripts handed by id, `REFUSED`: no editing screen, slides' screens, presenting engine, Help, register or core table, reader, join, store, drive, assistant); a part a file needs is added in `templates/scripts.json`, which these are made from (`python3 -m engine.scripts --write`), held by `tests/test_slice.py`.
- **The same code, never a copy; values only as data**: the page hands its scripts as they are (`sliceSrc`, the marks of `pack`, the file's own name), the company without its drives and the house theme as values; a panel, the strip's `thing` and `of`, a block's `bk` and `fg`, `tabs`, `hid`, `says`, `lang` are values.
- **The viewer asks the slice where the app asks it**: steps by `PORTAL.canvas.stripTile`, `stepMarks`, `stepper` (four ways: "lit", "dim", "faint", "hide"); a split chart by any grouping stacked by `PORTAL.stack`; Play by the stepper or `thingPlay`; full screen by `PORTAL.fullscale`.
- **The bar**: `PORTAL.filelook.bar()` and `ICON`: Present, Everything on this dashboard, Full screen, Play this dashboard, Time, left of light or dark and "Download a copy"; the dashboard's tabs beside the filters; one row of icons on a phone.
- **Present and a story in a file are the viewer's stage, laid by the app's one rule** (`PORTAL.dashfit`, a slice part since step DP2: laid out once at 1200, scaled as one, page after page by its `tour` since step HD1 of the ten; a story's slide whole), with the slice's players; a file holds no slides; information only and the PDF report stay as they are.

## The foot of a downloaded page (step TH-F, observation 473; it replaces BR1's)
- **One line: the date at the left, "Copyright <the file's year> <holder>" at the right** ("In the dates, just show dates"; "Every download, delete"): no logo in any file's bar or foot (slides as a web page too), no word about the app or before the date, deleted from the code; over the line, only where the theme gives them, a line of text and at the right the website and links side by side, wrapping where the room is too narrow; the words of the theme the file's page wears (`fileWear`; the PDF report: its last sheet's page, `wearKey`), else the settings' `PORTAL.foot`; `footHtml` by `PORTAL.filelook.foot`, the core row `ffoot`; never a presentation file; `tests/test_filefoot.py`, the block "TH-F".
## The live code and the scroll (plan rows F11, ST6 with F10)
- **`PORTAL.livecode`** (`templates/livecode.js`, pure: the standard's code, level M, versions 1 to 10; `where` the https address the app is served from, none framed, in a file or from a disk) and **`PORTAL.liveCode(id)`** (`shell/views.js`, asks the core row `livecode`): the print's corner mark `.lv-code` (on `beforeprint`, in the PDF report and a file of information only), only on paper; `scrolly.js` is in the playing slice, so a dashboard's file rides the scroll.

## One tile head and one eye list for the app and a file (step HD1, observation 355)
- **One head**: `PORTAL.headDraw` (`views/lib/widgets/headdraw.js`, in the playing slice) draws every tile's head (form, Measure, By, filter, three dots) for the app (`PORTAL.farNode.head`/`.dots` are it) and the file (an engine of values, `mode: "file"`); no head, Measure, By, Rows or Split by control of the viewer's own (a trend keeps the split it was made with, as the app's).
- **One eye list**: `PORTAL.eyelist` (`templates/eyelist.js`, `shell-eyelist` and the slice) is Everything on this dashboard's one window (rows, arrows, eyes, Undo, Done) in the app and the file; in a file for the visit alone; `tools/check-headdraw.mjs` (`tests/test_headdraw.py`) fails when the app's and a file's heads differ.

## The downloaded file shrunk, not scrambled (step PF10)
- **"Shrink, no eval"** (the owner's Q3): `engine/build/shrink.py` shortens every script's spaces and inner names by a fixed rule (never a global, a property, a key); no scramble, no `PORTAL.run`, no `eval`; every file carries the page's scripts as they are; `tests/test_shrink.py`.
- **A file carries what the app shows (step FL1, observations 349, 350)**: the slice carries `notice.js`, `matter.js`, `timeplay.js`, `timebar.js`; `board.fileMore` writes `fl` (nt, mt, mh) from the core table's rows when the file is made (off: not carried) and each tile's `fx`; the viewer's `flair` lays notices and matter flat (never a pointer or tilt); one handle (`PORTAL.timeBar`, the show's own bar) plays the file's own month filter; a presentation file keeps its still form.

## The app's own address in the live code and a tile on a website (step DM2)
- **The set address first**: `PORTAL.livecode.where(view, { own })` and `PORTAL.anywhere.baseOf({ own })` lead to `PORTAL.company.address` when it is set (also framed and in a file), else as before.

## The Download window's kinds as small tiles (step CS1, observation 391)
- **Small tiles, an icon and the title** (`KINDS`, `kindTile` in `present/deck.js`, the one `PORTAL.icons`), what each makes on hover; Whole portal (its Share), Information only (`savePlain`, `plain`) and the Download window's Reset order deleted from the codebase (an older line's "a file of the whole portal" reads "a downloaded HTML file", its "information only" the PDF report); on a phone and an iPad the window scrolls to its foot by every window's one rule (observation 368 (a)), never a scroll of its own.

## A file's band from the canvas's things (observation 458)
- **Plain values, no canvas in the file**: `PORTAL.filelook.things` hands each thing of a `v: 2` band in shares with its look, `bandHtml` writes them; `band` reads both forms; an effect, a gradient in a box, a crop and a shape other than a line are not drawn in a file.

## A dashboard's file wears its theme's band (step DT4, decisions 5340 to 5347)
- **`fileWear` hands the writers the theme's band and its section Downloaded file** (`PORTAL.shell.hero.worn` by the engine's `look.th`, which is never written into a file); `viewHtml` answers with a promise; none worn: the front page's block as before; one dashboard's PDF report the same; the viewer unchanged.
- **A file that draws a map carries the land once (step FX6)**: `landOf` (`shell/views.js`) puts `land` and `places` (where each of its countries stands, by `PORTAL.atlas`) into what the viewer is handed when a map chart or a block of `PORTAL.blocks.ONLAND` is on it, else neither; the viewer holds no table of countries.

## A file's band with a picture (step TH-D, observation 471)
- **No code of its own**: `PORTAL.filelook.band`'s `bg` is the one value of `PORTAL.filelook.ground` (`--fb-bg`), in a dashboard's file and the PDF report.

## A file's band says the fonts it wears (step TH-B, observation 464)
- **`ff` of `PORTAL.filelook.things`**: a word's own family, else the band's Title font (its name) or Reading font; a name with none is written in the file's title font; nothing else of a file or the viewer changes.

## A dashboard's file is the dashboard on the screen (step FX12, observations 98, 349, 350)
- **Its tiles and nothing beside them**: a panel a tile of `board.tiles()`, in its order; the records behind their count (`every`, `PORTAL.win`).
- **Counted by the viewer (`PORTAL.filePanel`), else as the app draws it** (`board.stands`, a template `v-still-n` beside the values, never inside them; it says that it stands as it stood once the file is filtered); a tile with words the viewer has none for (`PORTAL.filePlain`) opens on the app's drawing; a new chart option the viewer does not draw goes into `filePlain` in the same step.
- **`place`, `over`, `wear`, `looks`**: a free canvas's places (`seatsOf`), a tile's look and note, the looks' row; the row of filters as the page shows it, months chosen kept.

## A dashboard's lines, two months chosen in its file, its slide without tools (step FX13, decisions 5757 to 5761)
- **The kind `lines` for every dashboard made from a file**: the rows behind its count of lines, every column, by `PORTAL.sources.sheet` and `PORTAL.sheet`.
- **From and To on a tile that says what changed** (`twoOf`, `twoPick`), each tile its own pair for the visit; none for the year to date.
- **A presentation file's slide holds no tool of the page**: `:host([data-export])` hides the title's row, "+ Tab", the filters, a tile's buttons (`[data-export] .x` alone never matches a page's own root); what is filtered is one line, `.xp-said`.
- **How a figure is written is `PORTAL.exact.shape`**, the engine's and the viewer's (`fmt` on a panel); the period follows the page's month filter (`periodSaid`).

## A dashboard's file agrees with itself (step FX14, decisions 5768 and 5769)
- **Its lines are `board.rows()`** (filters and controllers); a tile that counts otherwise (`alone`, `board.led`) opens on the app's drawing, drawn whole at once (`_paint`) with a list's chosen words.
- **The PDF report holds no tool of a dashboard** (`.xp-top`, `.wg-tabadd`, `.wg-more`, Main alone).

## A controller inside its tile in a file (step FX18)
- **Never wider than its tile, in its middle** (`.v-still .cv-xtile>.cv-ctl`): what the app drew in pixels fits a narrower tile.
- **In the file's own look (step FX20)**: its figure and line take `--tx` and `--line-firm` there, never the colours written on it by the look it was made in.

## The PDF report (step FX26)
- **Written by `present/paper.js` since step HD1 of the ten** (`.claude/rules/present.md`, "Handed on"): a dashboard's code on its first sheet, never on a tile; no tool of a tile is printed: a new one joins the list `GONE` there.

## A downloaded file holds its own pages alone (step SF1, decisions 5880 to 5883)
- **One table, allowed by name**: `PORTAL.filecut` (`templates/filecut.js`) says what of the browser goes into an HTML file, each name with its cut to the file's pages; a name not in it stays out by itself, so a new kept thing a file must show is written there (`front`, `slides`, `sections`, `company`), never added beside it in `portalHtml`; no other presentation's words, notes or actions, no folder, no home, no theme no page wears; `tools/check-filecut.mjs`, the walk's block "SF1".
- **The figures its charts read go along (decision 5884)**: `PORTAL.filecut.asks`, `figures` (block `fs-data`): of each dashboard the columns the file's things name, their own filters' rows, added up (`~n` rows, an average as [sum, count]), never another column, name or row; held as a dashboard's data is (`shell/slides.js`), so the engine draws it as in the app; a new thing that reads a dashboard keeps `from` or [key, grouping], else its columns are not in the file; the walk's block "SF1b".
- **A dashboard's file holds the columns it reads, every row (step SF2, decisions 5895 to 5897)**: `PORTAL.filecut.page` cuts what `viewer()` says to the months, the columns its counted tiles name (`asked` in `kpihost.js`) and its filters'; a tile the file counts by one more column names it there; the records behind it say so.
- **The speaker's notes are a switch (step SF2, decisions 5898, 5899)**: in no file until "Speaker's notes" of the Download window is on, then as this device had it; every writer asks `PORTAL.shell.notes.files()`; never in the PDF report nor a dashboard's own HTML file.

## A dashboard's spreadsheet file (step HD1 of the ten, decision 6010)
- **The rows as filtered, then a sheet a tile with the figures it shows** (`PORTAL.sheet`'s `more`, the engine's `hand.figures`), named by the one `sheetNames` (`widgets/handon.js`); a table's with every column it shows, by the one `sheetCols` (`widgets/more.js`, step S17-Fc); no charts; `tools/check-handon.mjs`.

## A pivot in a downloaded page (step PT1b of the ten, decision 9965)
- **Worked out there by the app's own rules and drawn by its one drawing** (`PORTAL.pivot`, `PORTAL.pivotDraw`; `pivotOf` in `viewer.js`): it filters, orders and opens as in the app, under the file's filters too; `.claude/rules/chart-panel.md`.

## A page counts as the app does when a filter is pressed in it (step VF1; decisions 10118 to 10120)
- **A tile's own filters by the app's one rule** (`ownOf`: `only`, `word`, `xf`, `lo`, `ap`; `.claude/rules/filters.md`); an empty tile says the app's words.
- **A rate goes into the page, each row's own figure (`avg` on a measure, F324)**, averaged by `PORTAL.figures.mean` over the rows that show, a blank left out; never a share, a pie or a stack of rates (`noPart`); a pivot reads the same column.
- **Rows the page's filter left out are never put in (F423)**: a tile whose rows the page does not hold (`owned` in `kpihost.js`) stands as the app drew it, without Measure and By; one apart (`ap`) says nothing more, its figure is right for ever; any other says that it does not follow, as does one with a name chosen in its own list, or a month or a lit member a controller sets; the page's what-if goes along as its factor (`wf`).
- **A presentation's rows are cut by the same rule** (`figures` of `templates/filecut.js`): a rule by words by `PORTAL.filters.fits`, a rule on a figure keeps every row apart, the largest take the figure they are counted by along.
- **Blanks alone are no figure, in every form**: "–" and "No figure", no goal, share, status or change, never 0 and never an error (one tile that throws stops the page's filters); `tools/filters-file.js --only blanks`.
- **A column that is gone never refuses a download**: `board.counts` asks `fits` before anything is counted, so a tile or a living block on a column a newer file no longer has goes into the page with the app's own words, never counted without its filter; `tools/filters-file.js --only gone`.
- **Data with no months: no dot with nothing after it** under a figure, as in the app (`tools/filters-file.js --only nomonth`).

## A step's own view in a downloaded page (step SW2, point F707, decision 6140)
- **Each step shows in the file what it shows in the app**: a step's view is read by `asks` (`templates/filecut.js`) as a chart's own filter, a saved view goes along by its filters; a dashboard's page carries `steps.vw`, settled by the page's own rule (`viewed`), walked by the one `viewWalk`; a new kind of filter works there in the same step. A tab pressed in the page keeps the step in hand and its view, as in the app; a step goes to its tab, then its view, then its look, in the app and the page. In a presentation file a slide per step is drawn under its step's view (`_cvExport({ at })`); one slide for all says that the steps' filters are not in it.
- **A column that goes along for a step's view alone holds the names that view says and no other** (`veil` of `templates/filecut.js`, for a dashboard's page and a presentation's): the rest are marks, in or out, and it is none of the records' columns.
- **No row goes in for a step's sake**: a page made with a filter on holds those rows alone and says on which step it cannot follow (a row one of its tiles shows there is missing), also on the steps after it that keep none; never a wrong figure in silence.
- **What a step ranks is answered by the app once and goes along (`steps.vw[id].an`: members, and marks on the rows), never ranked again in the page**, every tile leaving out only its own columns; after a press the page asks again only where it holds every row and the figure, else the chip says that the answer stands. A figure no tile shows stays out: a mark, in a presentation a stand-in (`likes`).

## A page shows what the dashboard shows (step VF2; decisions 10155 to 10162)
- **A chart of another source is counted in the page too (10155, F496)**: `viewer()` asks that source's own engine for its part (`far`, `farPut`, `join9` in `kpihost.js`: `srcs`, a panel's `src`), cut by `PORTAL.filecut.page` as the dashboard's own; the one viewer counts and draws it while it is in hand (`inside`, `AT`; whatever is pressed later goes through `held`), never a second counting. The dashboard's filters reach it by the column's name (`settle`), a mark pressed there filters the dashboard where it has the column, else that source alone (`farPick`, `FS`); what does not reach a tile is said (`farSays`). Only rows the page shows go in; a living block of another source keeps to its own view, as in the app.
- **A page opens as the dashboard stood (10156, F516)**: the level gone down to (`dr`), the order pressed on a table's heading (`ord`), the colours put away (`hid`), by name, from the one question `standOf`; it goes down and up from there. A mark of a tile that opens on the app's drawing acts and says its hover (`wake`): the mark of the same name in the viewer's own drawing, never one at the same place.
- **Rows without a month are said, "No month" (10157, F450)**, in the app and in the page (`mon`), and stand in a column of their own over the months; **a figure of a month of its own says its change** (`ownOf`: `all` without its own month, F686); **a figure joined from another source is a figure at 0** (`counted` is people alone, F527).
- **A table linked to a source goes with its own rows (10158, F419)**: `told` in `shell/views.js` brings it up to what the source holds as the file is written; in the file `pgLinked` is null, since the source there is the charts' cut.
- **A filter's list is the app's (F414)**: names with how many rows, the most first, then the names only another source has (`offers`).
- **The order, the names and the cards are the app's (10159; F659, F660, F651, F416)**: members by name by the one rule `PORTAL.names.ordered`, in every form (`asked`); money used as names goes by its amount (`PORTAL.SIGNS` in `sliceSrc`); what a figure covers by `PORTAL.filters.period` over every month of the data (`span`), never only those the page holds; a mark that acts says "Click to show only this" (`on` tells `hint`); several groupings without colours are one, a member a combination (`sevOf`).
- **One figure by another and a calculation are counted in the page (10160, F628)**: one rule for both, `PORTAL.figures.worked`, `derive`, `one`; the engine says how such a measure is written (`board.made`), the page knows it (`made`, never offered to another tile); small charts (`multi`, `manyOf`, F627) and the number a controller sets (`board.worn`, F642) go along.
- **What still stands as the app drew it has its arrows (10161, F643)**: each part of its list goes along drawn (`parts`, at most 40), only under the page's own filters.
- **What a chart wears over its figures (10162, F687)**: notes, then and now, play through time, matter (`co`, `tn`, `tp`, `mt`) go along as values and are laid by the app's own drawings, handed the viewer as their engine (`overEng`, `o.eng`); matter at rest, but the walk's and then and now's own handles; their scripts only in a page that holds one (`ASKED`). A new thing worn over a chart takes `o.eng` in the same step.
- **A further copy made in the page says what the page says (10161)**: `anew`, `freezeOf`, `standsAt`: no tile of it opens on the app's first drawing once a filter was pressed, one whose rows the copy will not hold goes as it stands, the level, the colours put away and a table's order go along; a round with `copy: 1` holds it.
- **A filter goes into a file as the person set it, never as what is left of it (F738)**: a name or a month no row of the file has is asked for all the same, and nothing left is said as nothing (`ASIO` in `viewer.js`; a presentation: `sets`, `months` of `filecut.js`); a page made while a rule filters (the largest, above average) works it out as the app, asked once under every filter as it stands (`ranked9`): `--only "as set"`, `rules`, `presentation`.
- **Only what the page shows goes in (F496)**: a column of another source goes along for a chart that reads it or a filter this dashboard offers, never for that source's own filters; one that goes for a press alone says only the names a chart shows (`veil`), its rows are added up (`summed`, `~n`) unless a chart asks each row (`raw`); `--only names` searches the written files.
- **A page for one client carries that client alone (F496, `cutFar` in `kpihost.js`)**: of another source a name goes in only where a chart, a filter offered here or a mark that can be pressed says it, else "…"; a figure only in the rows of a chart that reads it; a chart's own filter goes along as a mark on its rows (`t_`, `fl`, its words `sd`), never as what it leaves out; one that holds names back (the largest, above average, too little) is counted only where the other charts show all it asks for, else it stands; Measure and By offer what is whole for its rows (`no`). A new way for a chart to leave something out is a case of `only` in `tools/filters-file.js --only names`.
- **Whatever a tile keeps under a name goes in for the names it can show, by one list, `PORTAL.names.handed`** (`templates/names.js`; asked by the app's writer through `canOf` in `kpihost.js` and by a copy through `canIn` in `viewer.js`): notes, members' colours, those put away, the order by a member's column, filters, a pivot's names, a table's colours by value, a block's own, the parts a step points at; of a hidden note only that there is one. A new value kept under a name is written into that list and into the round `--only kept` in the same step.
- **What a tile is measured on is one question, `PORTAL.filters.asks`**: every row (then and now, the walk), the rows before its own ranking, or its own; where the file does not hold them all the tile stands as the app drew it, asked by the app's writer (`owned`) and by a copy (`freezeOf`) alike; play through time then goes without its handle and says so (`notp`): `--only measured`.
- **All held by `tools/filters-file.js`** (`--only sources`, `stood`, `gaps`, `joined`, `"own month"`, `"by name"`, `covers`, `small`, `parts`, `worked`, `worn`, `names`, `kept`, `measured`, `rules`, `presentation`; `--random <a number>` by hand; a tile that says a month is not in the page is compared in every other word, `outSaid`; a round with `cards: 1` compares each mark's card too): a new thing a dashboard shows is a round there.

## The line under a chart in a page (step FF3, decision 10199)
- **The app's rule over the page's own rows**: `notedOf` (`viewer.js`) is `widgets/noted.js` for the page (`.claude/rules/pages.md`, "The dashboard notices"); the last period that is over, a date field and a measure each, and the measures that can only grow go along as `noted` (`over`, `grow`), on the page and on each source; `tools/notices-check.js` holds both to the rows.

## Where SW2, CP1b, FL2 and VF2 meet (group 6)
- **One answer to what ranks (`filtAnswer`), one order of members (`asked`)** in `templates/viewer.js`; an order by hand, the colour of one part and a column's own order go into a page through `PORTAL.names.handed` and `mined` alone (`tools/filters-file.js --only kept`); a date's names by `PORTAL.periods.called`.
- **Where a step keeps a view of its own, a chart of another source stands as drawn and says so.**
