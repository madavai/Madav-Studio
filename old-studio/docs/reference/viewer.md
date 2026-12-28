# Downloaded files and the viewer: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/viewer.md`.

## Rules (continued)

- **The whole portal as one file: deleted from the codebase by step CS1** (observation 391, the owner: "remove following option "Whole
  Portal", "Information Only." and its text"; chosen "Delete from the codebase"). Its tile in the Download window, its Share
  (`PORTAL.shell.savePortal`, `sharePortal`, `canShare`), their words and checks are gone; a downloaded HTML file is a page's own file or a
  presentation of chosen pages (`portalHtml(only, set)`, which carries what those pages need and nothing else: step SF1, at the end). Where an older line here or in another reference names "a file of the whole portal", it now reads "a
  downloaded HTML file".
- **Follow-ups, all in the engine or the viewer.** (1) and (2), the budget in a page's file and in a KPI's sentences, left with step BU1.
  (3) **My dashboard takes components of its own** (`parts: true` in `views/mine.js`; `MINE`
  in `lib/widgets/` for its wording): the plus adds a heading, a text, a figure, a table, a picture or a chart of any page beside
  the KPIs sent there. (4) "Every block of Ops KPIs in one file" left the code with the blocks of Ops KPIs (step CL8).
- **A downloaded file does not explain how the portal is made** (the owner: "the downloaded file does not have any logic or any
  information that, using that, anybody can reverse engineer. The downloaded shared file should be just information and the dashboard").
  The owner chose **two kinds of HTML file, picked at download**: (1) the interactive file, whose filters and clicks work and which can
  save a filtered copy: its program is the page's own code as the build shrinks it (`engine/build/shrink.py`, step PF10: never scrambled, no `eval`), without
  the scripts of pages it does not hold (`PORTAL.from`) and without what only the web address and the app use (**what stands between
  `/*app<*/` and `/*>app*/`** in `lib/widgets/`: arranging, the window that adds a KPI, sharing; a new feature of that kind goes between
  such marks); (2) **"Information only"** (`plainHtml` in `shell/`; `#dl-plain` in a page's Download menu, a tick box in the Download
  window): each page as it shows, written down with its stylesheet and **no script at all**; links between its pages still work, a page
  with tabs is written once per tab, nothing else reacts, and what cannot be used there is put away so the file reads as a report (the filter row, buttons that only act,
  search fields; a choice shows as its chosen text; the chips say what is filtered; **a sentence that says what a click does is taken out of captions and hover hints there**, the rest of the caption stays, and the app's own captions are unchanged). **Be honest about the first kind: a file that reacts to a click carries the
  program that does it, so shrinking makes it hard to read, never impossible.** Only the second kind has nothing to take apart.
  **The built page carries no notes**: `engine/build/lean.py` takes comments, indentation and empty lines out of every script and
  stylesheet as the build puts them in (`templates/` keeps them; the tests check that nothing else changes). The upload readers
  (`ingest.js`) were never part of a downloaded file.
- **A page downloads as information with a small viewer of its own** (the owner: "there has to be a way where only information can
  still be interactive based on the data available only in that sheet and filters and without giving the core logic in that HTML"; the
  owner chose "small separate viewer", "replace both" kinds above with it, and "Chargeback, then the rest"). The file holds the lines the
  page's filters let through **and no name beyond them**, a short list of what to show, the page's stylesheet and `templates/viewer.js`:
  a viewer written apart from the portal that can only tick filters, add up and draw (tiles, chart by month, compare two months, month
  by month, ranked list, breakdown, every line), with filters that narrow each other, clicks that filter the file, and "Download a copy"
  (a further file with only what its filters show). **Nothing of the portal's program is in that file**: no shell, no engine, no reader
  of source files, no joins, no arranging. A page says what its file holds (written by `viewHtml` in `shell/`): each standard KPI by its id as one of the
  viewer's panels, and a reader's own KPI the nearest way the viewer knows. **The viewer mirrors the page's panels, so a change to a
  panel of the page is made in `viewer.js` too**, and the walkthrough compares the file's figures with the page's. (Done first for
  Chargeback, Projects and People, built on `lib/explore.js`: they left with step CL8.) The viewer also knows a table with one row per
  member (`keys`), who started and stopped (`flow`), cost per hour (`rates`) and a tile's `calc`,
  and draws a short choice as a row of buttons as the page does. **A file keeps the page's order of names** (a file's names
  are numbered in the page's order, so two members with the same figure stand in the same order), and the walkthrough compares every
  tile, table, list and chart of the file with the page. **A file holds only the lines its filters let through, so with a month filter on, what compares
  months (first and last month, new and stopped) is worked out from those months alone.** Until a page has `file()`, it still downloads
  as the packed file or as the PDF report.
  **Every page and block of the engine has its file without any work** (`viewer` on its editor, written in `PORTAL.kpiHost.block`): the
  records its filters let through, its groupings, its measures and a fixed set of panels (a tile per measure, a line per year and a
  column per month where it has two years, by month, a ranked list for its first groupings, every record), then a reader's own KPIs the
  nearest way the viewer knows. **A measure joined from another page goes along as figures, never as the join** (each ID's worth, counted
  once: `ids` and `worth` in the viewer). A page made from a file downloads this way.
  **"Information only" for several pages: deleted from the codebase by step CS1** (observation 391): its tick in both Download windows,
  `PORTAL.shell.savePlain`, a page's kind `plain` and their words; its writer (`plainHtml`, `plainWrite`) serves the PDF report alone,
  every page written as it shows with no script. Where an older line names "information only", the PDF report alone holds what it says.
  The packed file stays the one that presents (cover, slides, arrows).
- **(Since step HD1 of the ten, `docs/reference/present.md`, "Handed on": pages as they stand on the screen, written by `present/paper.js`.) A PDF report** (the owner chose "PDF report"; `reportHtml`, `savePdf`, `PRINT` and `WHOLE` in `shell/`): "This page as PDF" in a
  page's Download menu and "PDF report" in the Download window (with the cover's title, presenter and date). The pages are written as
  they show now (the information-only writer, so nothing is drawn again and no library is used), in the light theme, a cover with the
  list of pages first, each page starting a sheet of its own (A4 landscape), in its wide layout drawn smaller, a tile never cut by
  the end of a sheet; then the browser's own print window opens, where "Save as PDF" makes the file. Inside the Claude artifact a
  print window cannot open: there the report is handed over as a file that prints the same way once opened, and the message says so.
- **spreadsheet with a chart of its own** (the owner chose "[spreadsheet program] with live charts"; the sixth argument of `PORTAL.sheet` in `lib/kpihost.js`,
  `XLS` and `chart` on a KPI's `EXPORT` in `lib/widgets/`). A KPI that is a chart of one grouping (columns, bars, line, area, pie,
  ring, Pareto, waterfall, histogram, funnel, combined) downloads "Its figures as Excel, with a chart": the workbook holds the figures
  and, beside them, a chart of a spreadsheet's own drawn from those cells (stacked, side by side or to 100% as on the tile, in the portal's
  colours), so a figure changed in a spreadsheet program changes the chart. A figure, a table or a KPI of several groupings downloads its figures alone.
  The chart is written in the page as the workbook is (no library). After changing it, open a workbook of each kind (LibreOffice
  renders it: `soffice --headless --convert-to pdf`).

## A chart's head is the app's alone (plan step U5)
- **The owner (14 December 2026, observations 90 and 91)**: a downloaded file draws neither the head of a chart (its form, Measure,
  By) nor its three dots (`app-only`, `[data-export]`); the file keeps working as before. Plan step U11 mirrors the final head in the
  files: the form drawn as its icon, Measure and By as the file's own choices, the source named in its top right corner.
## A dashboard's steps in a file (plan step U6)
- **The owner (14 December 2026, observation 94: "I like bringing the steps concept into the dashboard. That way, a user can build a dashboard like a storyline", chosen "Each step lights its tiles"; observations 88 and 90)**: a file of the whole portal carries a dashboard's strip and each tile's steps with its arrangement (`kept().steps`) and walks
  them as read; a page's viewer file ("information only") carries no program and shows every tile; plan step U11 mirrors the final look
  in the files.
## A dashboard's theme in a file (plan step U8)
- **The owner (14 December 2026, the owner's observation 91 ("… one table (as N15e), themes for dashboards (a design theme a dashboard may wear, the house theme by default), the same top-bar tools on both"; observation 90, "I don't want the user to feel two different objects inside the same application"; observation 82, one default colour and Pick a colour; observations 72 and 106, the app always wears the Madav house theme; observation 108, "Yes, rules first"))**: a file of the whole portal carries the theme each dashboard wears (`th` in `kpis`) and
  the theme itself (`themes` in fp-data, by its own key, the default theme's too), so the file's dashboard is read in it; a page's viewer
  file ("information only") carries no program and draws its tiles in the house theme until plan step U11.
- **The owner (14 December 2026, observation 91: told the differences, the owner ticked every one to become one: "… the same top-bar tools on both"; the top bar: "kept: the pencil, Present, Download, Saved views (with their count), Needs attention, Upload … the same on a dashboard and a slide")** (plan step U9): **Download asks the one table of Present and Download**, `PORTAL.barplan.offers({ kind, has })`: `via`
  "menu" (the page's own menu) or "window" (the portal's Download window: inside a presentation that presentation alone, by observation
  78, which a slide always stands in; else chosen pages), and `save`, the files offered in one order: `html`, `pdf`, `lines`, `deck`,
  `steps`, each only where the page has it (`plain`, information only, deleted by step CS1; `json`, "its data file", which only a built-in page had, left with step CL8); its window offers every file a
  slide's window does, in the same order, and adds its lines.
## A dashboard's file as the dashboard (plan step U11)
- **The owner (13 December 2026, observation 98: "The downloaded HTML does not respect the format of the application. It downloads in an
  unorganized way. Also, the capabilities, like changing the graph and other things, are left out"; chosen "All four", the lines "Keep as it
  is", "Every dashboard file"; and the same day: "any dashboard downloaded as HTML gets a hero section on the top", "Band with the
  dashboard's name", with the band off "No band then", "HTML and PDF")**: every dashboard file
  (a dashboard from a file; the one viewer, `templates/viewer.js`) looks and acts as the dashboard. The viewer carries the app's
  own rules, never a copy: the page's `viewer-src` holds `views/lib/widgets/chead.js` (`PORTAL.chead`) and `templates/filelook.js`
  (`PORTAL.filelook`) before `viewer.js`. Each tile's head as the app's (`dress` in the viewer, as `dress` in `lib/widgets/`): the title on
  the left; on its row at the top right the Measure as icons (`.wg-meas`, `.sel-io`), the chart icon (`.wg-chartb`) with every form the
  viewer draws (`filelook.forms`: by month columns, line, area; by a grouping twelve, the tile's own first; drawn with the app's chart
  drawings, carried as values in `art`), and three dots (`chead.dots({ where: "file" })`: its figures as a spreadsheet, the tile as a
  picture, the lines behind it; nothing that arranges); the other choices on one line under the title (`.wg-under`); a KPI of the reader's
  own (`own` on its panel) with the app's form icon and Measure and By pills (`chead.head` with mode "file"); each figure of a row of
  figures with its own three dots. A form chosen in a file draws the tile in it with the same figures, for the moment. The file's bar in
  the house look (`fileBar` in `shell/`; no logo since step TH-F): light or dark (`#v-theme`, which also turns the viewer's roots), Download
  a copy as `.v-btn` (the house corner, no round ends); no count of lines (step FX21).
  **The front page's band on top** (`bandHtml` in `shell/`, asking `PORTAL.filelook.band`, the same rule the front page's band asks): its
  logo, its ground (a colour or a gradient), its picture or icon, its height and its places as arranged on the front page, its text the
  dashboard's name; on the interactive file, the information-only file of one dashboard and the first sheet of its PDF report; never a
  presentation file; none when the band is off in Settings; with the band there the name is not said again (no title in the page, no
  trail in the bar). The design theme the dashboard wears (`look`: `PORTAL.dlook`'s values, `board.wear()`) and its strip of steps
  (`steps`: the chips and, for each step, what each tile does as `PORTAL.dsteps.show` says, `board.steps(ids)`; each panel says its tile,
  `wg`) go along as values the viewer draws from. The lines a file carries stay as they are.

- **Since step DF1 (observations 349 and 350)**: what U11 carried as values the file now also plays. The strip is the canvas's own (`PORTAL.canvas.stripTile`, from `steps.thing`), a step is laid by the canvas's one player and keeps all four ways (`PORTAL.filelook.lit`: "lit", "dim", "faint", "hide"; before, "lit" and "faint" were dropped and those tiles showed in full); the bar holds six icons more (`PORTAL.filelook.bar`), left of light or dark and Download a copy; the dashboard's tabs stand beside the filters. The section "A dashboard's file shows and plays what the app shows" below is the rule.

## The band pinned in a file (plan step U14)
- **The owner (14 December 2026, observation 118; chosen: "Hero section stays pinned in its current size and format. Only the data below
  scrolls.")**: `bandHtml` stays the one band; a file that carries it is marked `data-pin` (`viewHtml`, and a plain file of
  one dashboard when it is not a report to print). The shell's stylesheet then lays the page out on a screen as a column, the bar, the
  band (`.fb-wrap`) and the data (`.fb-wrap ~ div`), and the data alone scrolls, in the room under the band; nothing passes under or
  behind it. The viewer keeps its scroll there when it draws again (`host.scrollTop`), as it kept the window's before. Printing is as
  before.

- **A stacked chart in a file (plan step U15f, observation 136)**: the viewer carries `PORTAL.stack` (`templates/stack.js` in `viewer-src`) and draws a stacked month chart's columns and areas by it, as the app does: no line between two parts in a file either.

- **The band drawn as arranged in a file (plan step U15c; the owner, observation 132: "downloaded files draw the band as arranged")**: a dashboard's file draws the front page's band from `PORTAL.filelook.band(...).objs`, every object in its order at its shares of the band (texts sized by its width, `cqw`; the line, the icons and the pictures), pinned as U14 says; the name object says the dashboard's name; a band whose name was taken away leaves the viewer its own title.

- **Motion in a file (plan step L1)**. A downloaded HTML file of the portal, of pages or of a presentation carries the motion engine's rules as a part of its own (`shell-motion`, `templates/motion.js`) and the canvas's mover (`templates/canvas/moving.js`, before the canvas's app marks): a slide of one's own plays in the file as it does in the app (its controllers, the pointer, time). A file of information only and the PDF report draw the finished state (the engine's twin), as they play nothing.
- **Recipes in a file (plan step L2)**. A downloaded HTML file carries `shell-recipes` (`PORTAL.recipes`) beside the motion engine,
  outside the app's marks, and plays every recipe; information only and the PDF report hold every recipe finished.

## Downloads that break (plan step NF2)
- **The owner (15 December 2026, observation 150, relayed by the restructuring coordinator; fault 15)**: "This page as PDF" on a page with
  tabs opens no print window ("Failed to execute 'getComputedStyle'... not of type 'Element'"), and on the live page the last tab
  disappears, its tile moves under a new tab "Main" with a rename box left open; the built report lists "Main1 / Overview1 / Regions1 /
  + Tab". The step's row: "opens its print window, the live page's tabs untouched (no lost last tab, no new "Main", no "1" suffixes in
  the report)".
- **(Out of the code since step HD1 of the ten: a dashboard's print goes through its tabs by `PORTAL.dashfit.tour`, `docs/reference/present.md`, "Handed on".) The rule**: a page's report (the PDF report and information only, `plainWrite` in `shell/views.js`) presses only a page's tabs
  (`[role=tablist] [role=tab]`), never another control of the strip (a dashboard's "+ Tab", its rename and remove). What each sheet is
  is the pure rule `PORTAL.tabs.report(page, tabs)` (`lib/widgets/tabs.js`): from the page `{ id, name }` and its tabs as values (a
  dashboard's kept name, "" its Main; another strip's text) a sheet a tab, named "<page>: <tab>" by the tab's own name (never its count),
  its address, and the tab shown before, shown again at the end. In the copy the tabs become links named as the tabs, the strip's
  controls are left out. The live page keeps its tabs, the tab shown, its tiles and what is kept. Checked by `tools/check-tabs.mjs`
  (run by `tests/test_tabs.py`) and the walkthrough block "Downloads that break".

## A file's dashboard keeps its sliders (step FD3)
- **The owner (observations 114 and 150)**: "FD3: a file's dashboard downloaded as HTML carries the budget marks and the chosen sliders" (the
  budget's marks left with step BU1). The file shows and answers, it does not edit: nothing else of the app's editing goes into it.
- **The rule**: when a dashboard made from a file is written as a viewer file (`kpiHost`'s `viewer()`), a tile with the what-if carries
  `what` (`levers`, each slider's name, and `at`, where it stood when the file was written: the board's `play(d)`); the viewer draws the
  app's bar (`.wg-what`), each figure times `PORTAL.fileplay.what`'s product, the real figure beside it, Reset the real figures; nothing of
  it is kept. "Download a copy" keeps the sliders where they stand. The rule is carried in `viewer-src` beside `PORTAL.chead`,
  `PORTAL.filelook` and `PORTAL.stack`. Checked by `tools/check-fileplay.mjs` (run by `tests/test_fileplay.py`) and the walkthrough block
  "A file's dashboard downloaded keeps its sliders". A file downloaded before step BU1 carries its own viewer and opens as it was.
- **Looks in a file (plan step L3)**. A downloaded HTML file carries `shell-looks` (`PORTAL.looks`) beside the motion engine, outside
  the app's marks, and moves between a slide's looks as the app does; a file of information only and the PDF report show the first look
  and say so.
- **Living blocks in a file (plan step L4)**. A downloaded HTML file carries `shell-blocks` (`PORTAL.blocks`) beside the motion engine,
  outside the app's marks, and plays every block from its page's figures as the app does; where a block's page is not part of the
  file, it is drawn from the figures it keeps (`fg`: those of the day they were chosen). A file of information only and the PDF
  report draw each block in its finished state.
- **Spotlight in a file (plan step Y3; decision 1828)**. A downloaded file of the portal carries `shell-spotlight` (data-part, outside
  the app's marks); a dashboard downloaded as HTML carries the motion engine, `spotlight.js` and `spotbox.js` in `viewer-src` (renamed
  as the rest of the viewer), so a double click on a tile spotlights it to the middle of the room under the file's pinned band, and
  Escape puts it back. Nothing of it is written into a file: a presentation file, information only and the PDF report never show it.
- **A living block in a downloaded dashboard file (plan step LD1; decision 1792; rewritten by step DF1, decision 3554)**. A dashboard downloaded as HTML is the file's own viewer (`templates/viewer.js`) with the playing slice (below). A tile holding a living block goes into that file as itself, as values: the engine's `board.block(tile)` gives the block as the tile shows it (`bk`, cleaned by `PORTAL.blocks.tile`) and its figures as the dashboard counts them at the download (`fg`); the panel is `{ kind: "block", bk, fg, m, by }`. The viewer draws it by the canvas's own block drawer (`PORTAL.canvas.blockTile`) and plays it by the canvas's mover, as the app does; where the block counts this page's lines by one grouping the viewer counts its figures again under the file's filters (`figsOf`, handed to `PORTAL.blocks.figs`), else it keeps the figures it came with. No line under it says it stands finished (`said` and `board.still` are deleted). The portal as one file and a slide's HTML file carry the app (L4) and play the block; a file of information only and the PDF report draw it in its finished state at once (`data-plain-out`).

## A tile's own colours and filters in a page's file (plan step OL1b; decisions 2464 to 2466)
- The owner (16 December 2026, on what OL-1 left unchecked): "No, I want this to be completed now." Observation 258: "Do not make any
  assumptions. Highlight risks, highlight challenges, and bring it to notice."
- A page's downloaded file draws each tile of the reader's own from a panel of values (`PORTAL.filePanel`, `kpihost.js`). Since plan
  step OL1b a chart tile's panel carries: **`tone`** `{ acc, oth }`, its own chart colour and the colour of the members it does not
  light (`PORTAL.fxTone` in `widgets/window.js`, from the look's `acc`, `oth`, `oa`), which the viewer sets as the two properties the
  app's tile wears and only where the value fits the one pattern `TONE_OK` (a hexadecimal colour, a colour of the page's own, either
  at a strength): nothing else is ever written into a style; and **`only`** `{ month: [keys], <grouping>: [names] }`, the tile's own
  filters where the file holds that grouping. The viewer counts such a tile under `only` alone (`ownRows`; `OWN` and `OWNM` while it is
  drawn), as the app does ("a KPI with filters of its own counts every line under those alone"), writes its period from its own
  months and adds the app's sentence "Only …, whatever the page's filters say". A filter set in the file does not reach it.
- Not carried: the members a tile lights (the viewer does not light members); a chart tile's fill, border and typography; a tile
  changed in its colour alone (until step FX12 it stayed one of the file's own panels, decision 2423; since then every tile is its own).

## The one text and picture in a page's file (plan step OL2)
- A downloaded page's file keeps its own small viewer and nothing of the canvas (observation 271). `PORTAL.fxFile(d)` gives a tile of
  the one text or picture as plain values: `box` (the box's style), `ns` (the words' style), `paras` (each paragraph as its role, its
  style and its words as [words, their style]) or `pic` (its address, its alternative text, its size in pixels, its crop or fit, its
  corner, its transparency). `templates/viewer.js` (`FORM.text`) draws them as `.cv.v-thing > .cv-t > p[data-r]` and `.v-thing.v-pic`,
  with the stylesheet's own rules for the roles; a panel of an older file (a note) still draws.

## A dashboard's new values in a file (step OL-3, first part)

A file of the whole portal carries the app, so it plays a tile's motion and recipes, draws a shape tile, an icon tile and the
connectors and takes a spotlight step as the app does. A page's own file (the small viewer, kept apart by the owner's choice,
observation 271) plays nothing and draws no canvas: a tile's motion stands finished (the tile as it is); `PORTAL.fxFile` answers
null for a shape and an icon tile, and a connector is not written (until step OL-3d, below).

## A shape, an icon and a connector in a page's own file (step OL-3, last part: OL-3d)
Decided for the owner's rule (observation 271: "Keep the separate viewer": the file carries no core logic): **drawn still, as
values**. When the file is written the app hands the viewer each shape or icon tile's finished outline: `PORTAL.fxFile` answers
`shape` ({ `w`, `h`: pixels as drawn; `rot`; `vb`: the drawing's own room; `els`: each mark as its kind, its geometry, its
turnings, its fill, its border, the border's width, dashes, ends and joins, how strong each shows, the fill's rule; `t`, `ts`:
its words, their size, colour, alignment and weight }), read once from the canvas's own drawing of the thing (`fxShape`: the
thing is drawn out of sight by `thingTile` and its marks are read, so no rule of a shape is written twice; a fill that is no
plain colour goes as its first colour). Each connector goes as values too: `board.joins(ids)` (`spec.joins`, written by
`views/lib/kpihost.js`): the two panels it joins, its kind, its two ends, its colour where it has one
of its own, its width, whether it is dashed. The viewer draws them with a few lines of its own: `shapeOf` builds the marks, each
value read by one fixed pattern (`SH_GEO`, `SH_D`, `SH_N`, `SH_C`, `SH_T`, `SH_E`), with the words over them; `joinsLay` lays a
line between the sides the two panels face one another by as the file's own page stands (side by side: from side to side; one
under the other: from foot to head; in one column, a phone: out by the left, down the margin and back in), in one layer over
the tiles, laid again when the page is drawn or its width changes. Nothing moves; a shape that fills to a figure stands at the
figure of the day the file was made; the colours are those of the face (light or dark) the file was made in.

## A dashboard's file shows and plays what the app shows (step DF1; decisions 3550 to 3565)
- **The owner (18 December 2026, observation 349)**: "Screenshot 1 is from the application. Screenshot 2 is the downloaded file. In the downloaded file, why is the view not the same? The step doesn't work, and the "Compare 2 months" has a different chart. Also, "Compare 2 months" has an animation which is not working in the downloaded file." Chosen: **"Same view and animation"**: the downloaded dashboard file shows what the app shows (the steps' highlighted and faded tiles, stacked columns by any grouping, a living block as its own chart) and carries the motion and living-block engine, so blocks animate as in the app. This replaces plan step LD1's "the file's small viewer carries nothing of the app and plays nothing" for a dashboard's file.
- **The owner (18 December 2026, observation 350)**: "In the downloaded copy, I want the following options to be included. Present icon; Everything on this dashboard icon; Full screen icon; Play this dashboard, read it to me, tell this as a story, all of that, and tabs to be included in downloaded file". On how much of the app goes in, chosen: **"Yes, playing slice only"**: only what shows and plays that dashboard; never slides or their editor, any editing screen, the Help, Admin Control's table, the readers and joins, the shared store, the sign-in or the assistant. Sharing is from Madav's side.
- **The playing slice is one list**: `engine/build/slice.py`. `PARTS`: the files written into `viewer-src` (the pure rules a file asks: a chart's head, the tabs, the cards, the steps, the file's look, the stack, the sliders' play, the motion engine, the spotlight, the full-screen scale, the story; the file's own viewer last). `SCRIPTS`: the page's own scripts handed by their id (the looks, the living blocks, the figures, the living figures, the chip's filter, the recipes, the canvas, the home's figure rule, the ideas). `REFUSED`: what may never be on either. `tests/test_slice.py` holds that the page carries exactly the list and nothing refused. A new part a file needs is added in the same step, in `templates/scripts.json`: `slice.py`'s lists and `viewer-src` are made from it (`python3 -m engine.scripts --write`).
- **The same code, never a copy**: the page hands its own scripts as they are when it writes a file (`sliceSrc` in `templates/shell/views.js` reads the ids from `viewer-slice`, which the build fills in); what a file never explains is left out of them by the marks of `pack`; everything stands under the file's own name, never the app's global. The company's names, colours and currency (never where its drives are) and the house theme go along as values. A page that is itself a downloaded file hands none: the viewer then draws as before the step and offers none of the icons.
- **Values only as data**: the file's data block holds values: each panel, the strip as the canvas's thing (`steps.thing`) with each tile's place in it (`steps.of`) and what the rule said (`steps.ways`), a block's `bk` and `fg`, the tabs (`tabs.list`, `tabs.of`, `tabs.now`), what the eye list hides (`hid`), each tile in words (`says`), the language (`lang`).
- **What the viewer asks of the slice**: a step: `PORTAL.canvas.stripTile`, `stepMarks`, `stepper` (asked to find tiles as the page's engine asks it); a split chart by a grouping: `PORTAL.stack`; a living block: `PORTAL.blocks.thing`, `figs`, `PORTAL.canvas.blockTile`, `mover`; Play this dashboard: the stepper's flow, else `PORTAL.canvas.thingPlay` in `readOrder` under `PORTAL.spotbox.dark`; the tabs: the values of `PORTAL.tabs.list`; the eye list's icon: `PORTAL.cards.ICON`; Full screen: `PORTAL.fullscale.scale`. The viewer mirrors only what the page's engine itself does around them (which tile, which figures, where the board is).
- **The bar**: `PORTAL.filelook.bar()` in the owner's order (Present, Everything on this dashboard, Full screen, Play this dashboard, Time), each the app's own icon (`PORTAL.filelook.ICON`, which the page's tools ask too), written by `fileBar` left of light or dark and "Download a copy", shown by the viewer where the file can do it. On a phone one row of icons.
- **Present in a file**: a file holds no slides and nothing of the app's presentations (the presenting engine is a refused part). The dashboard is shown on the viewer's stage, laid by the app's own presenting rule since step DP2 (`PORTAL.dashfit`, a part of the playing slice; `docs/reference/present.md`, "One presenting rule for a dashboard, app and file"): laid out once at 1200 pixels and scaled as one to the screen's width, up to a third too tall scaled whole, longer it moves inside the stage (Next and Back its steps first, then a screenful); the arrows walk its steps, its bar plays and reads it, F is full screen, Escape leaves.
- **Information only and the PDF report stay as they are**: no icon, nothing plays.
- **Checks**: `tests/test_slice.py`, `tools/check-filelook.mjs` (the four ways, the strip's thing, the bar), the block "A downloaded dashboard plays like the app".

## The foot of a downloaded page (step TH-F, 22 December 2026, observation 473; decisions 5550 to 5557; it replaces step BR1's)
- **The owner (22 December 2026, observation 473)**, with a screenshot of a theme's section Downloaded file: "Remove everything highlighted
  in the red box: top logo on the bottom, created by logo in that section. In the dates, just show dates. Remove the text called "file
  made" and the box in green. Just show Ccopyright 2026 Madav PLLC". How far: "Every download, delete". The fields: "Good catch. Move this
  footer section from settings into theme download file right panel." The links: "On the right side, in green links, instead of showing one
  below another, show links next to each other." It replaces the wish of 18 December 2026 (step BR1): the app's logo and the words about the
  app at the bottom of a page downloaded as HTML are deleted from the code, not switched off.
- **What it shows**: one line, the day the file was made at the left, the date alone, in the language in use ("22 December 2026", "22
  décembre 2026", "22 de diciembre de 2026"), and "Copyright <the file's own year> <holder>" at the right. Over it, only where the theme
  gives them, a line of text at the left and at the right the website and up to six links **side by side in one row**, wrapping only where
  the room is too narrow (a link longer than the room ends in "…"). Each link a name, an address and one of the plain shapes `FOOT_SHAPES`:
  globe, people, play, chat, camera, mail, link; no company's logo. What is empty is not drawn.
- **Never in any file**: the app's logo (in the bar, `fileBar`; in the bar of slides downloaded as a web page, `MARK` in `shell/bar.js`, and
  not carried by that file either, `portalHtml`; in the foot), who made it, "all rights reserved", a word before the date
  (`tests/test_filefoot.py`). The bar keeps its tools, light or dark and Download a copy; the band stays the theme's own.
- **Whose words**: a file takes the foot of the theme its dashboard or slides wear, the default theme's where they wear none (`fileWear`,
  `W.set`; the theme's section Downloaded file, `docs/reference/themes.md`), each word the theme does not set the settings' (`PORTAL.foot`,
  `docs/reference/company.md`). The PDF report has one foot, on its last sheet: that of the theme this sheet's page wears (`wearKey`: a
  dashboard's, a slide's own).
- **Where**: the last thing of a page, under its data. The interactive file (`viewHtml`) writes it
  inside the viewer's host, which shows it after the data through a `slot` (`templates/viewer.js`), so in a pinned file it scrolls with
  the data in the room under the band; the PDF report on its last sheet alone; never in a presentation file (`PORTAL.filelook.foot` gives
  null for "deck"); slides downloaded as a web page have none, as before.
- **One rule**: `PORTAL.filelook.foot(PORTAL.foot, { set, year, date, kind })` with `footOf` (whose words stand), `footKeep` (the twin of
  `foot` in `engine/company.py`: words without markup, an address only https, a link also mailto, at most six links) and `footSet` (only what
  was set). Links open where they are clicked (the owner's rule: no new tab); no script.
- **The switch**: the core engine's row `ffoot` (group "look"), on by default on slides and dashboards; `footHtml` asks it on the page's own
  surface (a dashboard "dashboards", any other page "slides"); a theme leaves the foot out by its row Foot.
- **Checks**: `tests/test_filefoot.py`, `tools/check-filelook.mjs`, the walkthrough blocks "The foot of a page downloaded as HTML" and "TH-F: a
  downloaded file without the logos".
## The live code and the scroll (plan rows F11, ST6 with F10; group FR-G, decisions 4064 to 4068)
- **`PORTAL.livecode`** (`templates/livecode.js`, pure, checked module for module against golden codes by `tools/check-livecode.mjs`): `make(text)` the standard's code (bytes, level M, versions 1 to 10, the eight masks scored by the standard's four penalties), `svg`, `png` (stored, its CRC and Adler sums), `b64`, `where(view, at)` the https address the app is served from, its question and fragment left, then "#" and the page; none framed, in a downloaded file or from a disk.
- **`PORTAL.liveCode(id)`** (`shell/views.js`) asks the core row `livecode` (group Look and words) on the page's surface and the address. The print's mark `.lv-code` (shell.css: hidden on screen, fixed in the foot corner of every printed page): laid on `beforeprint` for the page that shows (`#lv-print`), and written at the end of the PDF report and of a file of information only.
- **`scrolly.js` is in the playing slice** (`engine/build/slice.py`), so a dashboard downloaded as HTML rides the scroll as the app does.
## One tile head and one eye list for the app and a downloaded file (step HD1, observation 355, decisions 4250 to 4269)
- **The owner (19 December 2026, BX2)**, from two screenshots of a downloaded dashboard: "Why do tiles have different functionalities in
  the downloaded file? Every tile's icons and everything are supposed to be consistent. It is supposed to be a single code. Does it mean
  there are two separate codes inside the logic? Why do different tiles have different options? Also, the hide and close option: why is
  the behavior experience different than the application? Why can't you keep it consistent?" Chosen: "One shared head": the tile's head,
  its icons, its three dots and Everything on this dashboard are one piece used by the app and by the file alike (only the controls go
  into the file, not the engine that reads sources or makes KPIs), with a check that fails when the two differ again.
- **Step A, one head**: `PORTAL.headDraw` (`templates/views/lib/widgets/headdraw.js`, a part of the engine's widgets and of the playing
  slice, after `chead.js`) draws every tile's head: the form button with the chart's own drawing and its pop-up of forms, Measure and By as
  icon tiles with their menus, the filter of its own, and the three dots with their menu. `PORTAL.farNode.head` and `.dots` are these two;
  the viewer hands each tile as values and an engine of the file's own (`e`: `art`, `about().forms` the forms it draws for that grouping,
  `put(d, key, v)` its form, Measure or grouping chosen for the visit), with `mode: "file"` (by `PORTAL.chead`: no filter of its own, a
  file's filters are its own row; nothing kept; no Ideas). In a file the Measure and By of a tile change its figures by the file's
  own counting; a grouping chosen across the months is drawn in a form that follows it (columns by month, bars by a member); a living
  block's form button is its kind; every line has its form alone (no Measure); amount over hours its By alone (`noM`). The viewer's
  `formsBtn`, `pills`, its own three dots and every Measure, Show, By, Rows, "Break down by" and Chart control are deleted; what only a
  file chooses (the two months compared) stays on one line under the title. A trend keeps the split it was made with, as the app's tile
  does; the file's own "Split by" list is deleted (observation 355, 19 December 2026; the owner chose "Delete the file's list").
- **Step B, one eye list**: `PORTAL.eyelist` (`templates/eyelist.js`, on the page as `shell-eyelist` and in the playing slice) is the one
  window of Everything on this dashboard, Arrange Home Page and a presentation's list: each row its icon, name, arrows and eye; Undo and
  Done; Escape or a click beside it shuts it. The app opens it through `PORTAL.shell.eyes` (kept at once, the place's own Undo); a file
  opens it from its bar's eye icon: an eye hides a tile, an arrow moves it among its tab's tiles (`PORTAL.cards.place`), Undo takes back
  what was done since the file opened; nothing is kept after the file is closed, as before. The file's drop-down (`#wg-eyes-pop`) is deleted.
- **Checks**: `tools/check-headdraw.mjs` (run by `tests/test_headdraw.py` where a browser is present) opens a dashboard of the app and its
  file downloaded as HTML, reads every tile's head with `PORTAL.headDraw.dump` and fails where `PORTAL.headDraw.same` finds a difference
  (the app's own controls aside: a filter of its own, Ideas, Bring it to life, Back), then works Measure, By and the eye list in the file;
  the blocks "A dashboard downloaded as HTML" and "A downloaded dashboard plays like the app" read the shared head and window.

## The downloaded file shrunk, not scrambled (step PF10)
- **The owner's choice (Q3, 19 December 2026): "Shrink, no eval"**: the build strips comments and spaces and shortens inner names by a
  fixed rule (the same file every time); the scrambling and `eval` are deleted (`PORTAL.run` in `templates/shell.html`, the old `pack` in
  `shell/views.js`), so the file is smaller, opens sooner, works with the browser's script rule (SEC's policy) and is still hard for a
  person to read. **The shrinker** is `engine/build/shrink.py` (standard library only), run by the build on every script after
  `lean.js`: the spaces between tokens that need none go, a line break that may end a statement stays, and a name a function declares
  inside itself (a `var`, a parameter, a function, a `catch`) is written shorter; a script's top names (the page's globals), properties,
  keys and every name another part or the page asks for are never renamed; syntax the reader does not follow leaves a script unrenamed
  (`shrink.why`). Every downloaded file carries the scripts as the page has them, so each is shrunk with nothing done at download.
  What protects the app stays what is left out (DF1's playing slice, the marks `/*app<*/`); the file's foot says who made it (BR1).
  `tests/test_shrink.py` holds that every script parses, is renamed, and is the same on two runs.

## A downloaded file carries what the app shows (step FL1; observations 349 and 350, "Same view and animation", "playing slice only")
- Carried, each the app's own part and never a copy: `notice.js` (notices read from a chart's figures), `matter.js` (depth and material),
  `timeplay.js` and `timebar.js` (the handle of time and its one bar, moved out of `present/time.js`, which asks it).
- Each keeps its core-table switch: `board.fileMore` writes `fl` ({ nt, mt, mh }, 1 or 0) when the file is written; a part off is not carried; what was made stays (333).
- The viewer's `flair` reads the file's own lines (`flSeries`), lays the notices by `PORTAL.notice.lay`, a tile's `fx` by `PORTAL.matter.dress`
  flat (shadow at rest, neon a glow, paper a shadow; no pointer, no tilt); one Time button opens the handle's one bar, which plays the file's own month filter, and All months gives the
  reader's own filter back. Reduced motion: still marks, Play goes to the last month. A presentation file and a chart's pieces, tanks and walk keep their still form.

## The live code and a tile on a website lead to the app's own address (step DM2, 19 December 2026)
- **`PORTAL.livecode.where(view, { own, href, framed, file })`**: the app's own web address set in the company's settings
  (`PORTAL.company.address`, Settings > Web address) comes first, also inside another page's frame and in a downloaded file (the live
  version is known); an `own` that is no https address without question or fragment is none, and today's rule stands (the address the app
  is served from, none framed, in a file or from a disk). `PORTAL.liveCode` hands it.
- **`PORTAL.anywhere.baseOf(o)`**: Put it on a website builds its code on the set address first, so it is offered wherever the app is
  opened (inside the Claude app too); with none, the page's own address at the web address, else none (as before).
- The foot's words left Settings for a design theme's section Downloaded file (step TH-F, observation 473). The walk block "The app's web
  address and the foot in Settings".

## The Download window's kinds as small tiles; Whole portal and Information only deleted (step CS1, observation 391; observation 368 (a))
- **The owner (19 December 2026, observation 391)**: "Change these four big tiles into small icons Titles with one-line text: HTML,
  PowerPoint, PDF, and remove following option "Whole Portal", "Information Only." and its text. Reset Order". Chosen: "Icon and title
  only" (each kind a small tile with its icon and title, no line under it; its explanation on hover); Reset order "Remove it"; "Delete from
  the codebase"; a single page's Download window "Same small tiles" (one Download window, one look).
- **The kinds of file** (`templates/present/deck.js`: `KINDS`, `kindTile`, `kindsPaint`): one row of small tiles that wraps, each an icon
  of the one icon component (`PORTAL.icons`: HTML `file-code`, the presentation file `presentation`, PDF `file-text`, the lines as a
  spreadsheet `file-spreadsheet`, Data file `braces`) and its title; what it makes is the tile's `title` (on hover, and a screen reader's description), never a line under
  it; the chosen one the accent's edge and ground, the tile hover's border (TH1); the portal's window and a page's own (`openPage`) alike.
- **Deleted from the codebase**: Whole portal with its Share (`savePortal`, `sharePortal`, `canShare`, `portalFile`), Information only
  (`#dl-plain`, `.pz-plain`, `savePlain`, a page's kind `plain`, `barplan`'s `plain`), the Download window's Reset order (its pages are
  reordered by dragging or their arrows; the Present window keeps its own), their words in the three languages and their checks. Kept:
  `portalHtml` (a page's own file, a presentation of chosen pages), the PDF report's writer (`plainHtml`, `plainWrite`, `reportHtml`,
  `savePdf`) and the still state it writes in (`data-plain-out`); the Help's place `plain` is the PDF report.
- **On a phone and an iPad** (`PORTAL.phoneNav`'s query): the Download window scrolls inside itself by every window's one rule (observation
  368 (a), `.pz-back>.pz-card{overflow-y:auto}` in shell.css), never a scroll of its own; the walkthrough block "CS1: the Download
  window's kinds of file as small tiles" holds that a finger's swipe reaches its foot at 393 by 852 and 1024 by 1366.

## A file's band from the canvas's things (observation 458, 21 December 2026; decision 5414)
- The viewer stays apart (observation 271): a downloaded file draws its band by its own few lines, never by the canvas. For a band of
  things (`v: 2`) `PORTAL.filelook.things(rec, given, o)` hands each thing as plain values in shares of the band (`l`, `t`, `w`, `h`): a
  text its words, size, weight, alignment, colour, face, italic, underline, strike, case, line height, letter spacing, padding, anchor,
  ground, border and corners; a line its width, colour, direction, ends and dashes; an icon; a picture or a logo box its file; a thing's
  turn and opacity. `bandHtml` (`shell/views.js`) writes them; `PORTAL.filelook.band` reads both forms of the record, so a file written
  from either shows the same band, pinned as step U14, the name the dashboard's.
- What a file does not draw of a thing: an effect, a gradient inside a box, a crop, a shape other than a line.

## A dashboard's file wears its theme's band (step DT4 of the design themes, 22 December 2026; decisions 5340 to 5347)
- **The band of the theme the dashboard wears** (the owner's choice 2 of observation 430: "The theme each one wears"): `fileWear(spec)`
  (`shell/views.js`) asks `PORTAL.shell.hero.worn(th)` with the key the engine's `board.wear()` says (`look.th`) and hands `bandHtml` and
  `footHtml` that theme's band and its section Downloaded file. The band is read from the browser's own store, so `viewHtml`
  answers with a promise. A dashboard that wears none, or the default theme, reads the front page's block as before. The key
  is taken out before the file is written: a file names no theme's key.
- **What the theme's section says of a file**: the band shown or none (none: no `data-pin`, the name in the page and the bar, as with the
  band switched off), the dashboard's name in the band or below it (the viewer's own title, the path of a band whose name was taken away,
  step U15c), the foot shown or none. The viewer is unchanged (observation 271).
- **Settings' switch Band of Your front page takes the band off altogether**, as before: with it off no file shows one, whatever theme the
  dashboard wears; the theme's section then says so and shows no row of the band.
- **The PDF report of one dashboard** wears the same; a presentation file
  has none, as before.
- **The section's sample asks the same writers** (`PORTAL.shell.fileLook`): what a file's bar, band or foot becomes is changed there once.

## A file that draws a map carries the land once (step FX6, decisions 5462 and 5463)
- **The land once, only when a map is drawn** (5462): `landOf` (`templates/shell/views.js`) puts `land` into what the file's viewer is handed
  when one of its panels is a map chart or a living block drawn on the land (`PORTAL.blocks.ONLAND`: a map that breathes, arcs, a map that
  fills, countries that swell, pins, a glow); before, each map chart carried its own copy, and a living block none, so it stood without
  its land. A dashboard with no map carries neither. The file's own copy ("Download a copy") keeps it.
- **Where a country stands, as values** (5463): `places` holds the place of each of the file's names that is a country, worked out by the app's
  one table (`PORTAL.atlas`) as the file is written, so a country given by its code stands on the map as in the app; the viewer's own second
  table of countries is deleted, and its living blocks are handed the places too (before, they said they needed countries).

## A file's band with a picture on its ground (step TH-D, 22 December 2026; observation 471)
- A dashboard's downloaded file and the PDF report's first sheet draw the band's picture with no code of their own: `PORTAL.filelook.band` hands `bg` as the one stylesheet value of `PORTAL.filelook.ground` (`docs/reference/workspace.md`), written into `--fb-bg` by `bandHtml`; the address is a picture kept inside the file, never one elsewhere.

## A file's band says the fonts it wears (step TH-B, 22 December 2026; observation 464 (a))
- A word of a file's band says the family it wears in its plain values (`ff` of `PORTAL.filelook.things`): its own, else the band's
  Title font on its name and its Reading font on every other word; `bandHtml` writes a name with no family in the file's title font
  (`var(--font-title)`), every other word with none in its reading font. Nothing else of a downloaded file and nothing of the viewer
  changes with the step: the file's own chrome and fonts are as they were.

## A dashboard's file is the dashboard on the screen (step FX12, 23 December 2026; observations 98, 349 and 350: "Same view and animation"; decisions 5730 to 5734)
- **What was wrong**: every dashboard is made from a file since the built-in pages left the app, and such a dashboard's HTML file held a short
  list of panels of its own ("Sales per month", "Largest shop values", "Every record") whatever stood on the screen, and left every tile still
  as its file made it to that list: a tile removed was still there, two were missing, a connector or a step between such tiles was lost.
- **The tiles, and nothing beside them** (5730): `kpihost.js` writes a panel for each tile of `board.tiles()` (the arrangement as it stands, with
  what was changed on a tile for the moment), in its order.
  The records are no panel: they stand behind their count (`every`), in the one window (`PORTAL.win`), as in the app.
- **Counted where the viewer can, drawn by the app where it cannot** (5731): `PORTAL.filePanel` says the panel. Where it has none (a chart of
  another dashboard, a calculation, a figure divided, an average, a table typed by hand, a controller, figures in a row) the tile goes as the
  app draws it (`board.stands`: the board's own drawer, once, out of sight; its tools, ids and whatever acts taken off), in a `<template
  id="v-still-n">` beside the values, never inside them; once the file is filtered otherwise it says that it stands as it stood (a chart of
  another dashboard never follows this page's filters, so it says nothing). A tile the viewer counts but whose own words it has none for
  (`PORTAL.filePlain`: how figures are written, small multiples, a trend line, sentences, its members' colours) opens on the app's drawing
  too and is counted by the viewer from the first filter, Measure or By on. **A new option of a chart the viewer does not draw goes into
  `filePlain` in the same step.**
- **Places, look and looks** (5732): `place` (each tile's grid lines on a free canvas, by the app's one rule `seatsOf` and `PORTAL.places.span`; one
  column under 1000 pixels, as the app; a chart fills its place by `PORTAL.dashfit.fill`, the app's rule too), `over`, `wear` (its look as the
  canvas's `boxStyle` gives it, its note) and `looks` (their names, what each hides and where it puts each tile; the row after the tabs; a step
  that names a look shows it, by `PORTAL.looks.stepLook`).
- **The same words**: a tile's title alone (no count of members), every month's figure on up to twelve columns, the latest month on the one
  before, the largest members with the rest together (`top`), a table's own columns (`tb`: a column a grouping, a column a member it is split
  by, its other measures, the change, the share), the notices read of its members too, under the tile's
  own filters where it has some (`underOwn`), its months or its members by the app's rule (`PORTAL.notice.timed`).
- **Under the page's filters** (5733): the file's row holds the filters the page's line shows; months chosen on the page stay chosen in the file,
  which holds no other months.
- **Not in the file, as before**: the filter button and Ideas of a tile's head, what a click on a tile does.
- Checks: the block "FX12: a dashboard's file is the dashboard on the screen"; "A downloaded dashboard plays like the app" and "The looks' row…"
  on the walk's own dashboard.

## A dashboard's lines, two months chosen in its file, its slide without tools (step FX13, 23 December 2026; observation 461; decisions 5757 to 5761)
- **The lines as a spreadsheet** (5757): the one Download window of a dashboard made from a file offers the kind `lines`
  (`settings.js` asks the page's engine, `lines`). The rows are those behind its count of lines (its filters and controllers: `records()` of
  `kpihost.js`), with every column of its data source under the names it shows, by the data source's own rule (`PORTAL.sources.sheet`; a month
  as it is kept, so the file reads back), written by the one writer `PORTAL.sheet` in slices (`linesFile` in `views/sheet.js`).
- **"Compare two months" in the HTML file** (5758): a tile that says what changed between two months has From and To under its title (`twoOf`,
  `twoPick` in `viewer.js`), as bars and as a list (`filePanel` hands a list as the kind `compare`), also on a tile that opened as the app drew it.
  Each tile has its own pair, for the visit; it starts where the dashboard stood (the month before, or a year before); a month chosen counts
  every month of the file whatever its month filter says. The year to date compares two stretches, so it offers none.
- **A slide of a presentation file holds no tool of the page** (5759; `:host([data-export])` in `styles/portal.css`): no second title, no "+ Tab",
  no row of filters, no buttons of a tile's head; its named tabs stay with the one shown lit; one line says what is filtered (`.xp-said`).
  A rule for a page's own root is written `:host([data-export])`: `[data-export] .x` alone matches a copy's holder, never the page.
- **A figure's way of being written is one rule** (5760): `PORTAL.exact.shape` (lifted from the engine), asked by the engine and by the viewer
  (`fmt` on a panel, `fmtAs`), so a notice in the file says 13.28M where its tile does.
- **The period a figure says follows the page's month filter** (5761; `periodSaid` in `kpihost.js`).
- **A controller in a dashboard's HTML file stands still**; the Help says so (a slide's keeps it alive).
- Checks: the block "FX13: what only the built-in pages could", `tools/check-exact.mjs`.

## A dashboard's file agrees with itself; its report without tools (step FX14, 23 December 2026; decisions 5768 and 5769)
- **The file's lines are the board's** (decision 5768; `board.rows()` in `kpihost.js`): what the filters AND the controllers let through, so a tile
  the file counts says what a tile drawn by the app says. Before, a controller at February left the counted tiles at the whole year.
- **A tile that counts otherwise opens on the app's drawing** (`alone`): one with a filter of its own or two months of its own while the file does
  not hold every line, one a controller drives by itself, every tile under a what-if of the cockpit (`board.led`).
- **What the app draws for a file is drawn whole** (`board.stands`): a typed table and a linked chart are drawn at once (`_paint`; they stood empty),
  and a list of the tile (From and To, a filter on the tile) is written as the words chosen, as in the PDF report.
- **Two months chosen on the dashboard** (`two` on the panel) are what the file's From and To start at.
- **The PDF report of a dashboard** (decision 5769; `copy` in `shell/views.js`) holds no tool of the title's row, no "+ Tab", no three dots, no sticker's
  button, and no strip of tabs where Main stands alone.

## A controller inside its tile in a file (step FX18, 23 December 2026)
- **A controller stands in a file as the app drew it, in pixels** (`board.stands`); its tile there may be narrower than when the file was written (downloaded at 1440, opened at
  1024: 63 pixels out). In a file it is never wider than its tile and stands in its middle (`.v-still .cv-xtile>.cv-ctl`, `styles/portal.css`).
- Checks: the block "FX18", a file downloaded at 1440 and opened at 1440, 1024 and 390.
- **In the file's own colours (step FX20)**: its figure, its line and its knob's ring take the file's look (`--tx`, `--line-firm`, `--panel`), light or dark as the reader turns it, whichever look it was
  downloaded in; the colours the app wrote on it are of that look alone (dark on dark, or white on white). The walk's block "FX20" measures both ways.

## The PDF report: its code in a foot of its own, no tool printed (step FX26, decisions 5874 and 5875)
- **(Since step HD1 of the ten the code of a dashboard's PDF stands on its first sheet alone.) The code to the live version stands in a foot under every sheet** (`.lv-foot`, a table's foot, which a print repeats, in `#hosts`): the tiles of a sheet end above it. The browser's own Print of a page keeps the corner mark (`#lv-print`).
- **What is a tool is not printed**: ideas, the sticker's button and its peel, the way to a tile's source, Reset and the sliders of a What if at nought (`copy` in `shell/views.js`); a scenario that is set is printed with its percent.

## A downloaded file holds its own pages alone (step SF1, 23 December 2026; decisions 5880 to 5883)
- **The fault**: an HTML file of one presentation held the words, the speaker's notes, the captions and the actions of every other presentation in the browser, the arrangement of every
  dashboard, the front page, the names of the folders and the design themes no page of the file wears.
- **One table, allowed by name** (`PORTAL.filecut`, `templates/filecut.js`, values only): the writer (`portalHtml` in `shell/views.js`) gathers what is kept (`keptAll`) and asks once for "the
  pages of this file". `front` cuts the block `fp-data` (slides and their canvases, presentations with their sections, covers and closings, notes, captions, actions, pages taken off their section's
  page, a dashboard's arrangement, the themes worn), `slides` the default design theme (`sl-data`: only where a page wears it; its cover and closing only where the file plays them), `sections` the
  sections (`sx-data`: the pages' own, with those pages alone; never the person's folders), `company` the company's settings (never a drive).
- **A name that is not in the table is not in a file.** A step that keeps something a file has to show writes its name there with its cut; until then it stays out by itself. The writer reads nothing
  kept beside `keptAll`.
- **What is written about a page** goes by its address: a slide's, its presentation's cover and closing, the presentation's own only where the file holds it whole. An action with no page is in no file.
- **The front page's arrangement, its band's words and the documents' own icons are in no HTML file** (a file has no home); a dashboard's file shows its band as before (`bandHtml`). The front page's
  figures go only with a section's page and the executive summary, which read them.
- **A file made from a downloaded file** is cut by the same rule.
- Checks: `tools/check-filecut.mjs` (`tests/test_filecut.py`), and the walk's block "SF1": every kind of file of one presentation, one dashboard, one data source, one tile and chosen pages, unpacked and
  read for the words of everything that was not chosen.

## A downloaded presentation carries the figures its charts read (step SF1's second part, 23 December 2026; decision 5884)
- **The fault** (`docs/briefs/dive/presentations.md`, fault 2): in the HTML file of a presentation every live chart of a dashboard of one's own said "This KPI belongs to , which is not part of this file or has no data".
- **What goes in** (`PORTAL.filecut.asks` and `figures`, asked by `figuresOf` in `shell/views.js`; the block `fs-data`): for each dashboard a thing of the file reads (a chart, a living block, a live figure in a text, a
  page filter, a controller that drives one) the columns those things name and the months, the rows their own filters let through, and the names that stand in those rows. A grouping only filtered by keeps
  the members it names, the rest blank. **Added up**: one row for each combination, `~n` how many rows it stands for, an average as [its sum, how many values]; row by row only for a chart that lists every row.
  Never the source's other columns, its file's name, its formulas or its checks. A joined source carries the linked column and the figures asked of it.
- **How it is read**: `shell/slides.js` holds it as a dashboard of one's own is held, so the engine draws a chart in the file by the very code of the app: a click on a mark, the filters, the handle of time, the
  head. The engine reads the three marks where they stand: `~n` and `thing`, `hund` (`PORTAL.kpiHost.described`, `hundred`), a pair in `PORTAL.figures.mean`. A chart named by its dashboard's tile (`std`) is written as that tile's description.
- **By and Measure in the file offer the columns the file carries**; "See the detail" is not there (the dashboard's page is not in the file).
- Size: the example's presentation about 400 KB for seven sources of some 180,000 rows; a source of 250,000 rows 2 KB for a chart by shop and one by month, 2.2 MB for one by 50,000 customers.
- Checks: `tools/check-filecut.mjs`, the walk's block "SF1b": each chart word for word as in the app, also after a click on a mark, and what the file must not hold.

## A dashboard's file holds the columns it reads; the speaker's notes are a switch (step SF2, 24 December 2026; decisions 5895 to 5899)
- **The fault**: a dashboard's HTML file held every column of its source, also those no tile shows (in the example: a yearly salary, the cost of goods, an order's ID), and the notes of its steps, which nothing in it can show.
- **What goes in** (`PORTAL.filecut.page`, asked by the writer of such a file, `viewSpec` in `shell/views.js`; the second writer, `blocksWrite`, left the code with step CL8): the months, the columns named by the tiles the file counts itself (`asked`, gathered where each tile's
  panel is made in `views/lib/kpihost.js`: its measures, all its groupings with every level of its path, its split, its own filter; a hidden tile's too), and those its filters stand on. A tile the file shows as the app drew it brings no column.
  With nothing counted, its rows are counted. The budget beside them is told apart by the same groupings alone, exactly added up.
- **Every row stays**, one by one: "The records behind it" lists each, with those columns alone, and says "Only the columns this page uses are in this file." By and Measure offer the columns the file holds. Every column is in the kind "The lines as Excel".
- **What its filters alone bring is said in the Download window** (`#dl-brings`, for the HTML page): "Its filters bring their columns too: Product, Seller", three names at most and how many more, nothing to choose; none where a tile names each of them
  (`extra` of the page's api, `views/lib/kpihost.js`, asked without making the file). A filter crossed off takes its column out of the file.
- **The speaker's notes** (of a page, a presentation, a step's `nt`) go into an HTML page of slides and a presentation file only where the Download window's switch "Speaker's notes" (`#dl-notes`, `notesRow` in `present/deck.js`) is on: off at
  first, then as this device had it (`portal.file-notes`, a name of `LOCAL`, in no backup). Every writer asks `PORTAL.shell.notes.files()`; `PORTAL.filecut.front` leaves them out (`hush` takes a step's note out of any kept strip), `notesOf` of
  `present/export.js` writes no notes page. The PDF report has none and no switch; a dashboard's own HTML file never holds one, so its switch stands for the presentation file alone.
- Sizes (the example): Sales 8.2 to 5.1 MB, Suppliers 2.1 to 0.7 MB, People 1.5 to 1.3 MB; 250,000 rows of 15 columns read by 5: 20.3 to 6.8 MB of values.
- Checks: `tools/check-filecut.mjs`, the walk's block "SF2" (each tile as in the app, a mark pressed, the records, a further copy, By, what must not be in it; the switch off, on, after a true reload, in both kinds of file, three languages, a phone).

## A dashboard's spreadsheet file (step HD1 of the ten, 24 December 2026; the point B78, decision 6010)
- **Its first sheet the rows** the filters let through with all their columns, as before; **then a sheet a tile**, tab after tab, with the figures it shows, a figure as a figure: what the tile's own "Its figures" gives (`figsOf` in `templates/views/lib/widgets/handon.js`), a table with its formulas' results, a histogram its bands, a block its members.
  Words, a shape, a controller have none and get no sheet; a tile taken off the page by its eye neither. The tile's whole name stands over its figures; the sheet's is made fit by the one pure rule `sheetNames` (30 letters, nothing a sheet may not carry, none twice whatever the letters' size).
- **A table's sheet holds every column it shows, every row (step S17-Fc, F264, decision 6038)**: `sheetCols(cols, rows)` (`widgets/more.js`) from the table's own columns; a share (`of`: the whole) is a per cent, a drawing is left out, `head` a column's longer name; a figure that is not there is empty (`fig`), its Total row stands last. `fig` is asked of a member's own row alone: "All others" and the Total, Average or Count row are no member and always say their figure. A ranked table's "#" is the place its tile says. A downloaded page's own table the same (`TCOLS`, `templates/viewer.js`); one that opens as the app drew it (a ranked one) gives the columns and rows that go with the drawing (`sheet` of `board.stands`, `said()` of `sheetCols`). Presented, a downloaded page's heading says its tab with its name (`headed`, F266, decision 6036).
- **No charts and nothing to work out again there** (the owner, HTML first: "the way out is simple and right"). Written by the one writer `PORTAL.sheet` (`{ more }`). 166 tiles take about 5 seconds.

## A pivot in a downloaded page (step PT1b of the ten, decision 9965)

- **It is worked out there** by the app's own rules (`PORTAL.pivot`) and drawn by its one drawing (`PORTAL.pivotDraw`), handed only to a file that holds a pivot
  (`ASKED`, `engine/build/slice.py`): it opens, shuts, orders, searches and filters as in the app, by its own filters and by the file's. The full text is in
  `docs/reference/chart-panel.md`, "The pivot table, second part".

## A page counts as the app does when a filter is pressed in it (step VF1; decisions 10118 to 10120)
- **The tile's own filters (10118, F616)**: a panel carries `only` (the filters as `board.counts` gives them), `word`, `xf`, `lo` and `ap`; `ownOf` counts by `PORTAL.filters.own`, under the filters pressed in the page but on the columns the tile filters itself, or on every row where it stands apart. "Only ..." is said once: the app's drawing, with which a tile may open, says it already. No rows left: "Nothing to show under these filters.", as in the app, never a 0.
- **A rate (10119, F324)**: until this step a column that is averaged (a rate of the file, Margin % worked out) was no measure of the page, so every tile on it stood as it stood and said so. It is one now: `avg` names the column with each row's own figure, a blank none; `sums` averages it by `PORTAL.figures.mean` and `meanOf`. `counted(mk)` tells what is counted (people, IDs: a member with none is not there) from a rate, where 0 is a figure; `noPart` keeps a rate out of a pie, a ring, a tree map, a funnel, a Pareto and a waterfall, as the app's `formWhy`. A tile whose form cannot show its figures stands with the app's own words. The pivot's column of its own (`p_`) is gone.
- **What the page does not hold (10120, F423)**: a page written under a filter holds the rows that filter lets through and no others. A tile that stands apart, or that filters the very column the page was filtered by, asks for rows that are not there. They are not added: whoever gets the page could read them, and the person who sent it had filtered them out. `owned` compares the rows such a tile counts (`board.counts`; for the largest and the average, the rows they are chosen among) with those the page holds. All there: it is counted live. Else it stands as the app drew it (`still`), with no Measure and By, which would count from a part: one apart is right so for ever and says nothing; any other says "As it stood when this file was made: it does not follow this file's filters."
- **A living block under a filter of its own** is counted by the same rule (until then a page counted every row for it).
- **A presentation (10118)**: `figures` of `templates/filecut.js` read a rule as a list with no names, so a chart with "contains" had no row at all in the file, and "at least 8,000" was asked of rows added up. Now names pass by `PORTAL.filters.fits`, a rule on a figure keeps the rows as they are (`raw`), and "the largest" takes along the figure it counts by, the data's first where it names none.
- **Not in this step**: a calculation on a tile (one measure by another, a running total) stands and says so; small multiples become one chart once the page is filtered, with the right total.
- **A what-if of the cockpit** goes into the page as the factor it lays on that tile and its words (`wf`), beside the tile's own sliders, and stays whatever is pressed; a chart that follows a controller stands as the app drew it and says so.
- **How many show at once (F619)**: a funnel and a heat map by months take the number chosen (`n`), as every other form did; two countries' names of one country are averaged over both's rows; a list of what changed with one month left says that two are needed.
- **Blanks alone are no figure**: where the rows that show hold nothing but blanks in a tile's column, its figure is `null`, never 0 (F435), and every form says it as the app does: a figure, a figure with a goal, a gauge, a bullet and a scorecard "–" with "No figure" or "no goal set", no share, no status and no change on the month before; a line or an area "No figure to show under these filters.". Until this step a scorecard with a goal threw on it, and an error in one tile stops the page: the filter pressed is not taken and nothing is drawn again. `tools/filters-file.js` presses a month in which a rate is blank and one in which a sum is, on every form a figure can stand in (`--only blanks`).
- **A column that is gone (found when the steps were joined)**: a newer file may come without a column a tile reads. The app says so in the tile ("It filters on something that is not in this data.") and counts nothing. `board.counts` asks the same question (`fits`) first and answers with those words alone; until then it counted before it asked, met a column with no name and refused the whole page ("Could not create the file"). Before this step the page was written, but such a tile stood in it without its filter, with the figure of all the rows. A living block on such a column shows in the page what it shows in the app, and says nothing of following; a figure whose goal's column is gone stands and says that it does not follow. `tools/filters-file.js` brings a newer file without three of the columns under 50 tiles and six living blocks and writes the page (`--only gone`); its presentations hold six such charts.
- **Data with no months**: the line under a figure says what the figure covers, and a source with no month has nothing to say there; until this step the page ended such a line on an empty dot ("55 on average ·"), under a sum on `main` already. It is written only where something follows it, as in the app (`tools/filters-file.js --only nomonth`).

## A step's own view in a downloaded page (step SW2, 26 December 2026; point F707; decision 6140)
- A step of a slide or a dashboard may keep a view of its own (plan step Y6: names, months, a rule by words, the largest, a range or what is above the average of a figure, or a saved view by its name). In a downloaded page it was let go in silence: every step showed the figures of all, 1,970,651 where the app shows 324,120.
- **A presentation**: `asks` of `templates/filecut.js` reads the filters of a step's view as it reads a chart's own (`{ form, f }`), so their columns go along: the names it asks for, the others blank and still counted; a range or a rank keeps the rows apart. A step that names a saved view of its slide takes that view's filters along as the file is written (`figuresOf`, `shell/views.js`): the file carries no list of saved views.
- **A dashboard's own page**: the page settles each view by its one filter rule beside its own filters (`viewed`, a state of the moment, `PORTAL.kpiHost.state(null, …)`; `board.stepViews`) and hands it on as values, `steps.vw`: { months, F, rank, X, said, none }. The viewer lays them as the state of its filters (`stepView`), walked by the app's one `PORTAL.canvas.viewWalk`, so the way back is the app's too. The columns such a view reads go into the page (`page` of `filecut.js`).
- **No row goes in for a step's sake**: a page made with a filter on holds the rows that filter leaves (step SF2). A step whose view asks for another row keeps the page's filter, and the file says so on that step ("This step’s own filters are not in this file: it was made with a filter on."); a copy made in the file with a filter on says the same.
  The steps after such a step that keep no view stand under the page's own filters too and say the same, as in the app they stand under that step's view (`G` in the viewer's state).
- **What a step ranks is answered by the app, once, and never ranked again in the page** (the coordinator's rule, 26 December, after two wrong figures: "above average" in a page of the sales of at least 5,000 said 689,736, the app 1,211,209; "Germany, the 2 largest shops" beside a tile "only Spain" said 74,076,
  the app 58,841). The app ranks among the rows of the view and every tile takes that answer, leaving out only the columns it filters by itself (`without`, `kpihost.js`); so the page takes the one answer along, `steps.vw[id].an`: the members let through and, for a figure, a mark on each row (a column `r_~n`). A range is a
  mark too: a figure no tile shows is not in the file. `lines0` of the viewer lays the answer with the filters, a tile's own columns left out.
- **A filter pressed over such a step**: the page asks the question again (`an.q`, by `PORTAL.filters.settle`, once for the page and never once a tile) only where it holds every row and the figure anyway; else the answer stays and its chip says "as it stood when this file was made". The page's own filters that rank are answered by the same few lines (`filtAnswer`).
- **A step cannot follow where a row is missing that one of its tiles shows there**, asked tile by tile with the tile's own filters (`asked9`, `kpihost.js`), and of what compares months among the months the file has; never by a guess from the filters.
- **In a presentation the app's own rule asks the figure again**, so a figure only a view asks a range or "the n largest" of goes along as stand-ins, in the same order and on the same side of every end (`likes`, `filecut.js`). For "above average" and "the largest by" a figure it goes along itself: they are worked out from it.
- **A step's tab, its look and its view are one going there (step SW2)**: the tab its tiles stand on is settled first, then the page is drawn once under the step's view, then the look; on a dashboard in the app (`stepLaid`, `widgets/kpi.js`) and in its page (`stepLaid`, `viewer.js`), there and back. A view laid first and nothing after it left the tiles of another tab out of sight.
- **What ranks counts as a filter of the page** (`filtNow`): a tile that stands as it was made says so on a step that ranks too.
- **Whose names a step brings in: the ones it says, never the others** (one function for both kinds of file, `veil` of `templates/filecut.js`; the coordinator, 26 December: "A column that goes along only for a step's view carries the values that view names, and the rest blank,
  unless a tile or a filter standing on the page shows that column"). A member a plain list names keeps its name; the others are marks, one for all that every view treats alike, in or out; for the largest each stands by itself, unnamed. In a dashboard's page a mark has no name (its places in `steps.vw` are
  turned along); in a presentation, where the app's own rule reads the words again, it is a word of the view that the same views let through. Such a column is none of the list of the records.
- **A view brings in only what a thing of its slide reads** (`asks`): one that names a dashboard no chart, block or figure of that slide reads brings nothing of it into the file.
- **A tab pressed in a page keeps the step in hand (step SW2)**: until this step the page let go of the step as a tab was pressed (`tabStrip` in `templates/viewer.js`); the app keeps it and lays it on the tab that shows, so with a step's own view the second tab showed the figures of all. The page does as the app does now (the walk's block "SW2").

## A page shows what the dashboard shows (step VF2, 26 December 2026; decisions 10155 to 10162)
The brief: "the downloaded page shows what the app shows ... One rule for the app and the page, never a second counting in the page: what the app works out is asked of the same code."
- **A chart of another source is counted in the page too (decision 10155, point F496: "The press filters the downloaded page as it filters the app")**: until then such a chart stood in the page as the app drew it, and nothing pressed there reached it; on a dashboard with no file of its own nothing could be pressed at all. The writer (`viewer()` in `templates/views/lib/kpihost.js`) now hands the tiles of a source (`farOf`, one group a source; a copy that reads its source without that one's own filters, `whl`, a group of its own) to that source's own engine, under the dashboard's filters (`E.under`, `E.lines`), which answers with its part of the file (`far`): its months, names, measures, rows and panels, made by the very code that makes a dashboard's own. `join9` puts the parts together: each source holds the columns a filter of the dashboard stands on, the dashboard those a mark of theirs can be pressed for; the names of a filter that only another source has stand after the dashboard's own (`mine`), the months the same (`ownM`); a dashboard with no lines of its own has its one bar's filters (`bar`, `row` of `slideFilt`). `PORTAL.filecut.page` cuts every part to the columns its tiles read. Whoever gets the page holds no row of a source that the page does not show, as before (decision 10120).
  In the page (`templates/viewer.js`) `sourceOf` makes of each part what the viewer keeps of the dashboard's own, and `inside(x, fn)` lays it in the place of it while a tile of that source is counted and drawn, and again when something on that tile is pressed (`on`, `held`, `heldAll`): one viewer, one way of counting. `settle` puts the dashboard's filters on a source by the column's name, a name found by `PORTAL.names.meet`; `farPick` is the app's rule of a press (decision 9861): the dashboard where it has the column and the name, else that source alone, whose filter is let go by the button at the tile's top right; a copy says that the press filters nothing here. A tile says in the app's words which filter does not reach it (`farSays`). A living block of another source keeps to its own view in the app, so it does here (`of`: its source's columns, for those words). "Download a copy" cuts each part by the one way (`cutTo`).
- **A page opens as the dashboard stood (decision 10156, point F516)**: what a visit changed besides the tiles is asked of the one question a saved view asks (`standOf`, step SV2) and goes along by name: `dr` { dims, path, at: a panel for each level } for a chart that goes deeper by a click, `ord` for the order pressed on a table's heading, `hid` for the colours put away. The page goes on from there: a click goes a level down (`DEEP`, `down`), the names over the chart lead back up (`crumbOf`), at the last level a click shows only that member with those gone through, all as the app does. A chart that opens on the app's own drawing had marks that did nothing and said nothing until something else was pressed: the first time a pointer or the keys reach it, the viewer's own drawing is made beside it and each mark hands its press and its hover to the mark of the same name there (`wake`).
- **Rows without a month (decision 10157, point F450)**: the page said "undefined 15", the app the figure with no word. Both say "No month" now (`mon`, `monYear`), and in a heat map over the months those rows stand in a column of their own, so a row adds up to its total.
- **A figure of a month of its own (point F686)**: what it is compared with is counted without that month, as `own(def, "month")` does in the app (step DW1); the spreadsheet of one tile is counted under the tile's own filters too (`within`).
- **A figure joined from another source is a figure at 0 (point F527)**: the viewer took every such measure for people counted and left out whoever has none; only people are left out now.
- **A table linked to a source (decision 10158, point F419)**: in a downloaded presentation it was drawn from the source as the file holds it, which is the cut its charts read: rows added up, figures wrong and a heading "undefined". It is brought up to what the source holds as the file is written, and stands so.
- **A filter's list (point F414)** says how many rows each name has, the most first, as the app's; until then the page said a sum.
- **The order, the names and the cards (decision 10159)**: a chart ordered by name kept that order only until something was pressed in the page (F659): the app's own sorting stands once now, `PORTAL.names.ordered`, asked by the app's cube and by the viewer's `asked` for every form that takes an order (which members stand apart is still told by their figures). A pivot's heading over a column of money used as names went by its letters, "$10.00" before "$2.00" (F660): the page did not hold the app's table of signs; `sliceSrc` hands it. A figure said it covers the months the page holds, not those of the data ("Nov 2025 to Feb 2026" for "to Mar 2026", F416): `span` of the file is every month of the data where the page holds fewer, and the words are `PORTAL.filters.period`, one rule for both. A mark's card left out what a click does (F651, a map; seen on every form but the columns): whoever makes a mark act (`on`) tells its card (`_said`). A cell of a heat map over the months shows only its row and month there too. A funnel's card says its share of the first, a split bar's its share of the whole, a bridge's its figure whole.
  A chart of several groupings and no colours (country and kind, as bars) became a chart of the first alone once a filter was pressed. Its groupings are one there now (`by`: their keys joined), a member one combination of them, named, ordered, lit and pressed as in the app (`sevOf`, `kOf`, `eachOf`). A line or an area over a grouping keeps its colours.
- **One figure by another, a calculation, small charts, a number followed (decision 10160)**: such a tile stood as it was downloaded and said that it does not follow (F628), small charts became one chart (F627), a chart whose number of bars a controller sets stood too (F642). How two totals become one figure (`worked`), how it is written (`nice`), what a calculation makes of a chart's figures (`derive`: running total, share, changes, moving averages, year to date) and of one figure (`one`) moved out of the engine into `PORTAL.figures`, asked by the engine and by the viewer. The engine says of a tile's own measure what it is made of and how it is written (`board.made`); the page keeps it under a key of its own (`made`), which no Measure list of another tile offers. Small charts (`multi`) are the viewer's own columns, once a member, on one scale, a mark showing its member and the chart's. `board.worn` is a tile's description with the number its controller gives it as the page is made; the controller itself stands still in a page, so a month or a lit member it sets still makes a tile stand.
- **What stands has its arrows (decision 10161, F643)**: "1 to 10 of 13" and no way to the last three. `board.stands(id, true)` draws each part the arrows lead to, at most forty, and the page shows them one at a time; past forty it says that the names after these are not in the page. They are the names the app shows under the filters the page was written with, none besides.
- **A further copy made in the page (decision 10161)**: "Download a copy" under a filter wrote the tiles that open on the app's drawing with that first drawing, so they said the figures of before the filter (on `main` too, for a tile the viewer has no words for). A copy written under other filters than the page itself says so (`anew`) and draws every tile it counts. A tile that asks for rows the copy will not hold (it stands apart, it filters the very column filtered in the page, its other months are asked of every row) is not counted from what is left: it goes into the copy as it stands (`freezeOf`), each part of its list with it, by the rule the app writes a page by (`owned`). Where a tile stands goes along by name (`standsAt`).
- **A filter goes into a file as the person set it (F738, found by this step's reviewer)**: a tile keeps "Only Channel: Shop"; a page filter that leaves none of those rows, then Download, HTML. The app says "Nothing to show"; the page took the tile's filter for a name the data does not have and showed the page's whole figure, without "Only ...", and "Shop, Web" was said as "Web". A page knows the names of the rows it holds alone, so a name or a month it does not know is asked for all the same there (`ASIO` beside `OWNIO` in `viewer.js`); only a name the data itself has no more is left out, by the engine, before (`board.counts`). A downloaded presentation had the same fault by its own cut: with every chart under filters of its own the file holds their rows alone, so "This month" was the newest month of those rows, and a slide's page filter on a name none of them has was let go. The names its filters ask for go along as names, and the months of the data as a list (`sets`, `months` in `filecut.js`), without a row for them. `--only "as set"` presses 180 tiles under each of three page filters; `--only rules` is a page made while a rule filters: the largest two, above average, at least, the ten largest, the last three months, all but some, with calculations, small charts, goals, liquid, then and now and a second source.
- **Only what the page shows goes in (F496, found by this step's reviewer)**: the first form of this step kept, for another source, the columns of that source's own page filters, so a page with one chart "Sales by region" held every client's name with each sale, though nothing on it showed or offered them. Another source hands no filter of its own (`spec.filters` is empty for `far`), a column goes along where one of its charts here reads it or a filter of this dashboard offers it. A column of either side that goes along only so that a mark pressed on the one filters the other says the names that can be pressed; any other name of it is one "…" (`veil` in `join9`), and it stands in no list of rows. The rows of another source are added up to one a month and name, `~n` saying how many (`summed` in `filecut.js`); line by line only where a chart asks each row (a filter on a figure, a pivot, a stock chart) or a figure is an average or counts people once. One bar chart's data is as large at 250,000 rows as at 300. A dashboard with no lines of its own offers the filters of its one bar, so those columns go in, and the Download window names them (`extra`). `--only names` writes the page, a copy made in it and a presentation, and searches each for names nothing shows.
- **A page for one client carries that client alone (F496, the review's second find)**: a chart of another source "Only Client: Client7" put the other forty-nine clients with their sales into the page, since the page counted the chart from the source's rows and left them out itself; `main`'s page, where such a chart stood as drawn, held Client7 alone. Whoever sends a page for one client may not send the others along. `cutFar` (`templates/views/lib/kpihost.js`) now lays down what goes in, for all the charts of a source together, once every source has said what it shows:
  - **A name** goes in where a chart groups by its column and holds it in its rows, where this dashboard offers that column as a filter, or where a mark of that name can be pressed on another chart here. Any other name of the column is one "…".
  - **A figure** goes in in the rows of a chart that reads it. A row no chart can show says only what the filters offered here count, how many there are of each of their names (`~n`).
  - **A chart's own filter** goes along as a mark, 1 or 0, on the rows it lets through (`t_0`, `t_1`; the panel's `fl`), with its words as the app says them (`sd`) and the columns it stands on (`fk`, so a filter pressed on the same column is set aside, as in the app). Its month stays a filter, since the month before is counted without it. So neither the names nor the figures it filters by go in for the filter's sake.
  - **A chart that holds names back** (its filter ranks, or it shows the largest only, or leaves out who has too little) must have all of them to say who is the largest under another filter. It is counted where the other charts show all it asks for; else it stands as the app drew it, as on `main`, and says so once a filter is pressed.
- **Whatever a tile keeps under a member's name goes into a page for the names it can show, and for no other.** A tile keeps more than its rows: a note pinned to "Client08" says "late payer", a colour is kept for "Client09". Once the tile leaves that client out, neither the name, nor the note's words, nor the colour is in the page or in a copy made in it. Such values were found one by one three times, so there is one list and one question:
  - **The list is `PORTAL.names.handed`** (`templates/names.js`), one for the app's writer and for a copy made in the page: its notes (`co`), its members' colours (`colors`, a combination of names too), the members put away (`hid`), the order pressed on a member's column (`ord`), the names its filters ask for (`only`), those left out (`xf`), a pivot's (`out`, `op`, `so`), a table's colours by value (`tb.cv`), a living block's (`mc`, `pic`, `hi`, the member a note stands at; of its figures' description only what the page reads), each level of a chart that goes deeper; and the parts a step points at (`parts`). The view a step keeps is not in the page: the page does not use it.
  - **The question is what the tile can show in that page**: the names in the rows its own filters let through, of every column its By offers there, and its months; in the app `canOf` (`kpihost.js`), beside `cutFar`, which decides the same for the rows of another source, in a copy `canIn` (`viewer.js`), of the copy's rows. A tile that stands as the app drew it: the names its drawing says on its marks.
  - **Of a hidden note only that there is one**: it goes as a note without name and words, so "2 notes hidden" stays true. A filter by three names or more says how many there are, so a name no row holds goes without its words, and is still counted.
  - **What the tile itself says stays**: a filter by one or two names writes them on the tile, and a level gone down to is written over it.
  - **A dashboard's own rows**: every row its filters let through stands in its page behind the count of lines, as before, so a name one of its tiles leaves out by itself is there as a row; its note's words and its colour are not.
  - **A copy made under a filter** leaves out the app's drawings it never opens on and the sentences said under other filters: both held names the copy does not.
  - Held by `tools/filters-file.js --only kept`: ten forms and a block with all of these at once, for a client shown and two left out, of another source and of the dashboard's own, the whole page searched, a copy, a copy under a filter and a copy of that; and what the app shows, notes and all, the page shows.
  - Its Measure and By offer only what the file holds for all of its rows (`no`).
  A copy made in the page is cut from what the page holds, so it holds no more. The dashboard's own source is as it was: its rows go in whole for the columns read, and its filters offer the names. `--only names` writes sixteen dashboards of one source, a filter of each kind, and looks for each of its forty-nine names in the page, a copy, a copy under a filter and a copy of that; it compares the charts with the app beside it.
- **What a tile is measured on (F687, F738, found by this step's reviewer)**: under a page filter "then and now" said the filtered rows for what the app takes from every row, and a tile apart with "above average" was measured in a copy on the rows the copy holds. Which rows a tile is measured on is one question now, `PORTAL.filters.asks`: "every" (then and now, the walk through the year), "before" (its own filter ranks), else its "own". The app's writer (`owned` in `kpihost.js`, with `board.counts`) and a copy made in the page (`freezeOf` in `viewer.js`) ask it and see whether the file holds those rows; if not, the tile goes along as the app drew it: then and now for good, since no filter reaches it in the app either; the walk with the month it shows, saying that it stands, since in the app it goes to a month pressed. Play through time keeps following the filters and loses its handle alone, which is said. The rows never go in for its sake.
- **A page made while a rule filters**: who is the largest is settled once under every filter as it stands, also for a tile that sets one of them aside for its own (`ranked9`); "all but these" lets through names and months only another source has; names a rule lets through are not lit on the dashboard's own charts, as in the app.
- **Said as the app says it**: the months chosen are said among every month the page knows, not the dashboard's own (`chosenIn`); "does not reach this tile" stands once (`data-miss`); a copy keeps the months of the data (`span`) and says which it no longer holds (`lacks`); a kept tile does not lose its figure under a month without rows; a box leaves out who has no figure (F746); a table's change compares the last two months its rows have (F747); a ring over the months goes by time.
- **The comparison is stricter, not looser**: tiles that say "This page holds only its own months." were passed over; now every other word of them is compared, and only on a page written under a month filter (`outSaid`). A round puts its rule on through the page's one filter rule and stops if no filter is on: the first form of `rules` had none on and proved nothing.
- **What a chart wears over its figures (decision 10162, F687)**: a chart as liquid, as weight, as art or as a town, a walk through the year, with notes on its marks, then and now or with a handle of time stood in a page as a plain chart. What it wears goes along as values (`co`, `tn`, `tp`, `mt`), and the app's own drawings lay it there (`PORTAL.callouts`, `thenNow`, `timePlay`, `matter`, `figArt`), handed the viewer as their engine (`overEng`: the months, the figures, the same chart under other months), so it follows a filter pressed there. Matter is drawn at rest; then and now, the walk and the handle of time keep their own handles, since without them half of what they say could not be seen. The three scripts a page does not always need go only into one that holds such a chart (`ASKED` of `engine/build/slice.py`). A chart that stands as the app drew it stands with them, at rest.
- **Held by `tools/filters-file.js`**: rounds with charts of two further sources (`sources`), a dashboard as it stood (`stood`), rows without a month (`gaps`), a joined figure (`joined`), a month of its own (`own month`), thirty-five charts ordered by name (`by name`) and what a figure covers (`covers`), small charts and a number followed (`small`), a tile that stands and its arrows (`parts`), forty and more charts of one figure by another or a calculation (`worked`), fifteen with something worn over them (`worn`), each mark's card compared where a round says `cards`, a linked table (`presentation`), and every filter's list.

## Where steps SW2, CP1b, FL2 and VF2 meet in a downloaded page (group 6, 26 December 2026)
- **What ranks is answered once, for the page, a step's view and another source alike** (`filtAnswer`): SW2 and VF2 had each written that rule; one stands.
- **One order of members, `asked` in `templates/viewer.js`**: in the data's order, by name, by another figure, by hand, turned round, over one grouping or several joined; a column's own order (`PORTAL.names.by`, several groupings: `PORTAL.names.several`) is followed in each.
- **What a chart keeps under a name since CP1b and FL2 goes through VF2's one list** (`PORTAL.names.handed`: `pc`, an order's `hand`; `PORTAL.names.mined`: a column's own order), in the app's writer and in a copy; a date's quarter, week and day are known by `PORTAL.periods.called`. Held by `tools/filters-file.js --only kept`.
- **A press on a quarter or a week on a chart of another source** filters by its months or days (`membersOf`, `pick`, `farPick`).
- **Where a step keeps a view of its own, a chart of another source stands as the app drew it and says so**, as before VF2: that view is settled over the dashboard's own rows alone. The rows a step asks for are told by the tiles' filters before any name is left out of them.

## The line under a chart in a page (step FF3, 26 December 2026; observation 553, point F698; decision 10199)
- `flSeries` hands the notice what a tile is drawn from in this page: `notedOf` works it out from the page's rows under the tile's own filters, the level it stands at and what is
  pressed there (`within`), by the rule written in `docs/reference/pages.md`, "The dashboard notices". What the page cannot know by itself, the last period that
  is over in the whole source (`ntOver`), is written into it as `noted.over`, a date field and a measure each (`""`: by every row), for the dashboard's own source and for each other source it
  shows; a tile with months of its own carries its own as `nc`; the measures that can only grow (`ntGrow`) go along as `noted.grow`. (Not `over`: that
  name is the page's list of the tiles laid over others.) The months pressed in the page are asked there (`ntCut`). A figure tile says its
  line there too, as in the app. The line is English in a page, as every word of a page is, and its per cent is written so.
