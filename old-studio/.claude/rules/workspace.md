---
paths:
  - "templates/workspace.js"
  - "templates/views/home.js"
  - "templates/shell/**"
  - "docs/workspace-contract.md"
  - "tools/check-workspace.mjs"
---

# The workspace and the home

The binding rules, each by its owner's words in short. The full text, word for word as it stood in the instruction file, is `docs/reference/workspace.md`: read the part you change there before changing it. A step writes its rules into both (the reference in full, here the rule in one line).

## The workspace
- **The owner (5 December 2026, `docs/history/studio-plan.md`, piece 2)**: one document with a version.
- **What is kept is still written under the name each tool chose**: Settings > Back up writes this document; Restore reads it.
- **A part of the document is a line of `PARTS`**: a new feature that keeps something under such a name is carried without any work.
- **One seam for an account**: A tool never keeps something another way.
- **The document holds values and descriptions, never code**, and what it gives is cleaned as what is kept is (`sound`); a document from someone else is cleaned by the readers' own rules before it is kept (`clean`, `keptRules`, step SEC2).
- **Sections are the user's to make, name, order and remove**: the user's own alone are laid into the page's block (the build's sections and its hidden pages, the part `hidden`, left with step CL8: kept empty, left unread); what is archived or recently deleted is the part `shelf`.
- **Where a slide or a page of the user's own stands is the workspace's to say**: a slide lives in one place; No script names a section.
- `tools/check-workspace.mjs` (run by `tests/test_workspace.py`) checks the document and the sections' rule against a stand-in browser; the walkthrough block "The workspace" checks them in the page.

## Your documents (the home)
- The owner (6 December 2026, `docs/history/studio-plan.md`, piece 3; chosen: "one presentation" for Organization, "band on top, figures in previews", "live figures card", "as folders"): **the front page is the user's documents**.
- **Every presentation and dashboard is a document, by one fixed rule**: a slide of a presentation or of a section's page of slides is no document of its own; No script names a section or a page to decide this.
- **The home**.
- **Folders are a row of cards above the documents** (step N9): the user's own sections, each a colour and a parent (up to 48, six deep); a document's folder is `file` (a workspace kept before is carried once, `fv`); made in place on the dashed card; a path in the head; a tile filed by a drag onto a card (Undo); rename, colour (the default and Pick a colour), move into, order by a grip, delete (what was in it goes a level up, Undo); a file and a viewer show them read-only. A presentation's tile opens the page of its slides; A tile's three dots also give it an icon.
- **New**: A file dropped anywhere on the home.
- **The front page is arranged by the top pencil**: the side panel "Your front page"; the row of the title, search, kinds and New always stands; What is arranged is values.
- **No address and no capability goes**.
- The walkthrough block "Your documents" checks the home; the workspace block checks folders.
- **Keep my work in my drive (step DS1, observation 154)**: one switch in Settings; the workspace's own copy (`read`) saved by itself into the app's folder in the person's drive a few seconds after a change, at most five minutes after the first, only when something changed, data sets as files of their own uploaded only when changed; a status line, never silent; Continue from my drive puts it in place by Restore's path (`write`); a newer copy from another device asked, never overwritten silently; `portal.drive-keep` holds ids and times, never a token; `PORTAL.drive.keep`.
- **Keep my work saves a large data set (step DRV1, observation 434)**: a file up to 4 MB in one multipart request, a larger one by the drive's resumable way (a session, its `Location`, one `PUT`), as `PORTAL.drive.keep.way(bytes)` says with the body's bytes; through `kdReq`; no `Location` said as `drErr("net")`; decision 5200.
- **Dashboards follow the person by themselves (step DRV2, observation 434)**: the kind `dashboards` of the person's object (`KINDS`, `MINE`), an index joined entry by entry; description (`PORTAL.workspace.piece`, `give`) and figures as the person's files in parts (`?file=`, sizes from `?mine=stamps`), checked before kept, never cut; Recently deleted and deleted for good on both; the example never sent; a cleared browser gets them back by itself; decision 5210.

## Rules
- **The front page's band is fixed, and its editor's own**: three parts and nothing that turns; makes it editable in place; The logo uploaded there is the band's alone; The band is switched off altogether by the switch Band of Your front page; The picture's place may hold an icon of the one icon picker instead; every figure in the brand's strong colour.
- **The band designed by the user** (step N10): its own pencil on hover alone makes it editable; the app's logo and mark by default; one box, Picture or icon; its logo, name and picture dragged and sized freely with the canvas's `snap`, its height dragged, its ground the gradient card in the side panel The band; all values on its record (`g`, `h`, `lay`), scaled on a phone; a band kept before is laid out in a row until first moved.
- **A tile's contents chosen as blocks** (step N11): every tile is a stack of blocks the reader chooses (big figures, rows of small figures, charts, its figures turning, a presentation's slides, a document's preview), no fixed count; today's set by default, "As it was" gives it back; grip, size (one line, half, full) and cross only while arranging; "+ Add a block" is the one chooser, the tile's own first then any dashboard's, ticked; values under `portal.front` `tiles`; always live; a source gone says so.
- **Full screen on the front page**: The bar stays visible in full screen.
- **Full screen readable on any screen (plan step U15e; observation 135)**: on every page the page takes the screen's whole width, enlarged on a TV or projector, never below a laptop's size, a long page scrolls; the one pure rule `PORTAL.fullscale.scale` (`templates/fullscale.js`, `tools/check-fullscale.mjs`).
- **Full screen and My dashboard on the bar (plan step U7; since U14 on the bar itself, no More)**: Full screen on every page, My dashboard on the home.
- **Actions and decisions**.
- **Backup and restore**: a later feature that keeps something under such a name is carried without any work.
- **The band's one rule (plan step U11)**: what the band shows (logo, ground, ink, picture or icon, height, places) is `PORTAL.filelook.band`, asked by the front page and by every dashboard file, whose band says the dashboard's name.
- **A watched folder is this browser's (plan step U12)**: `portal.watch` is a name of `LOCAL`; the folder's handle in its own store (`portal-watch`), never in a backup.
- **The band pinned in a downloaded file (plan step U14, observation 118)**: `data-pin` on the file: the bar, the band, then the data in a room of its own that alone scrolls, never under or behind the band; not when printed.
- **The band's places (plan step U14)**: `PORTAL.filelook.place` moves, sizes by a corner and widens any thing of the band; the name's box moved anywhere as a logo is and widened sideways by its side handles (Alt and the arrows), the name's size kept; one Undo.
- **A document's icon (plan step U14, observation 119)**: `PORTAL.docicon` (`templates/docicon.js`): the default (the section's own, or its kind's) or the one chosen from the one icon picker, kept under `portal.docicons`; a click on a tile's icon or "Change icon…" in its three dots; "As it was" the default; on its tile (the home, a folder), the folder's and the page's head, Archive and Recently deleted, and before its name in the trail when one was chosen.
- **The home's row (plan step U14, observation 120)**: one row, never two: the search at the left, All · Dashboards · Presentations, Recently deleted and New at the right; "Your documents · N documents" off the screen (its code kept), the path kept while a folder is open; icons only as the window narrows by `PORTAL.barplan.row` (words from the left, New last), each named on hover and to a screen reader; since step CS1 (observation 401) the bar's own tools of the home at the left of All on a computer (`.claude/rules/ui.md`).
- **Arrange Home Page (plan step U15, observations 121, 122, 129)**: an icon alone at the row's right before New, named on hover; its window every tile with its switch and place, nothing else, nothing fixed (`PORTAL.homeplan` `tiles`, `turn`, `move`); "Manage" and the Folders window gone (New folder, three dots); folder cards one line at `--ctl-h`; every figure counts up in view by `runTo` (`homeplan.count`, `at`), not with reduced motion.
- **Figures that really count up; Animate (plan step U15f, observation 138)**: a figure waits at zero a moment in view with the page shown, then runs 1.6 s (`PORTAL.homeplan.anim`); each figure block's Animate switch, on by default, `anim: 0` kept, while arranging and in Add a block; never with reduced motion.
- **Animate always shown (observation 460, decision 5370)**: every block's row has the switch, "As it showed" (its figure counts by `runTo`) and slides too; where nothing moves it is greyed and says what to choose (hover, press); Add a block shows it from its opening, greyed until something ticked moves; one rule `PORTAL.homeplan.look`.
- **The trail's icon inline (plan step U15f, observation 139)**: a document's own icon stands inline before its name at the trail's size (`.crumbs .crumb-ic`); the bar one row everywhere, in and out of full screen.
- **Turning blocks of one's own (plan step U15b, observation 130)**: in "+ Add a block" ticks kept per dashboard; several figures or charts "Turning, one at a time" (`tfig`, `tchart`), one at a time on the home's beat, charts bare with dots to jump; items listed, reordered, removed and added inside while arranging; the beat and order one rule `PORTAL.homeplan.turning`, the values `PORTAL.homeplan.spin`; Animate off or reduced motion: nothing turns or counts.
- **The band as a small canvas (plan step U15c, observation 132)**: its pencil opens the insert bar Text · Picture · Icon · Line in "The band", any number of each (24 at most); the slide's eight handles (a side one way, a corner proportionally), the smart guides (`PORTAL.canvas.snap`), each object's card, Delete, Duplicate, one Undo; the logo, mark and name are ordinary objects (nothing lost); the record's `objs` and every operation are `PORTAL.filelook.kit`, never screen code.
- **Arrange Home Page is the one eye list (plan step U15d, observation 133)**: its icon layers with an eye (`PORTAL.cards.ICON`), its window `PORTAL.shell.eyes`: every tile its grip, arrows and eye, Undo and Done; rows `PORTAL.cards.rows("home")`, operations `PORTAL.homeplan.turn`/`move`, one step of the front page's Undo.
- **The home's row and folder cards (plan step U16)**: a row of the one helper `PORTAL.rowfit` (`PORTAL.barplan.fit`); their desktop height at 1024, 768 and 390, only words become icons.
- **No special My dashboard on the home (plan step U18)**: no tile `doc-my-dashboard`, no bar shortcut; New dashboard > From the KPIs you already have; an old one moved once (`PORTAL.sendto.moveMine`, `rekey`): with tiles an ordinary dashboard, empty gone.

## Collect and the basket (step OL-SD)
- **Collect while reading**: a row of a chart tile's three dots puts it in the basket (`PORTAL.collect`, `portal.basket`: values, forty at most); the pill at the bottom right makes a dashboard or a presentation of the pieces or adds them to the page that shows (`shell/basket.js`); its core row `collect`. The New menu: New dashboard, New presentation, Create with Madav, Data sources (step DA3b3: the home under the kind `data`; the window Your data sources is deleted).
- **Add to this dashboard lands on the tab shown (observation 362)**: the engine's `tabShown()` (`widgets/reading.js`) names the tab that shows; `bkAddHere` gives every piece that tab (none for Main), never a new Main.

## The presentation as read is kept in memory (plan step PF3, first part)
- **Nothing is read back to compare**: `cvRead` (`templates/shell/slides.js`) trusts what it read or wrote (`cvSeen`) until something writes, removes or clears `portal.canvas` through the browser's own `setItem`, `removeItem`, `clear` or another tab does (`storage`); a writer of the canvases sets `cvSeen = cvSeam` beside `cvRaw`, and never assigns the name on `localStorage` directly; the workspace remembers the text last written under it (`templates/workspace.js`, `BIG`).

## The home drawn again only when something it shows changed (plan steps PF8, PF7)
- **A return draws nothing again** when no name of storage written since it was drawn holds other text (`PORTAL.shell.stored`, the seam of `cvSeen`; the recent list by order and day), nor the day, face, language, width, switches or data blocks; its figures count again; its beat (`beatOn`) runs only while it shows.

## A slide saved on its own in the browser's database, pictures by key (plan step PF3b)
- **Each slide under its id in the database `portal-canvas`, its pictures by key in `pics`** (`templates/shell/slides.js`): a save writes the slides that changed (journal `portal.canvas-new` first), the page holds the whole in memory and draws once it is read (`cvReady`); a writer calls `cvPut`/`cvKeep`; `portal.canvas` is the door for a whole presentation (Restore, seeds), the marker `portal.canvas-db`; no database: as before; `PORTAL.workspace.hold`; `tools/check-cvstore.js`, `tools/perf/save.js`.

## What is kept of one's own sources (step DM3)
- **One rule, `PORTAL.workspace.keeps`** (`templates/workspace.js`), for the browser and the person's object (`shell/mine.js`): a used source is never set aside or removed; an unused one older than `days` (company `keep`, 90, typed or pasted by default) goes to the Data Factory's Older sources (since step DA3b3; the window Your data sources is deleted), whole and working, not counted against the 50; brought back or removed only by the person (Remove, two clicks); core row `older`; `tools/check-workspace.mjs`, the block "Older sources".

## The home on a phone (step PHN4, observation 356)
- **The compact band** (chosen "Compact band"; it replaces N10's and U15c's "scaled on a phone"): at 640 and narrower the band is one row from its own logo, name and picture (`PORTAL.filelook.band`'s `logo`, `text`, `art`), about half its height, the pencil in its corner off the picture; an arranged band keeps its objects and its stage on a computer and while it is arranged; the row of the documents: New its plus alone.

- **The home's row on a phone (observation 358)**: a search key that opens the field across the row (× or Escape closes and clears), the kinds three even icons (the chosen one tinted), + the one filled key, all 44 high; a computer's row unchanged.

## A Delete on every tile while arranging the home (step CS1, observation 399)
- **The bin among a tile's tools, before its pin**: on every tile (`docDelCan`), the one delete `docDel` (the shelf's, "Moved to Recently deleted · Undo"), no pop-up; the home stays arranged; a dashboard of one's own is the shelf's kind "dashboard" (figures left in the page store, `pgRemove` past seven days).


## The example added beside what is kept (step NV1)
- **`PORTAL.workspace.add(doc)`**: a document cleaned as `write`'s and added, nothing replaced (a list takes the things it lacks by id, an object the names it lacks two levels deep, a kept value or record stays; the document's default theme becomes a theme of the list, its files `theme:<id>`); the shell's part `example.js` adds the example once per browser (`portal.example`) and opens the page again.

## The example in every browser, every version (observation 436)
- **Every browser, every version; deleted, gone there for good (decision 5180)**: `example.js` asks `example/brenvo.v` each opening; `portal.example` remembers each piece's mark as given and the pieces deleted; `PORTAL.workspace.give` gives what is missing, replaces what is unchanged, keeps what the person changed, leaves out what was deleted (Recently deleted, a Remove); put back, it is the person's again. The mark in the browser reads every name a piece is kept under, not only the example's (step FX3, decision 5381).

## The home's row and a folder (observations 405 to 407)
- **No second New in a folder, no "Your documents"**: a folder's path starts at its own name, the bar's Back steps up out of it (`PORTAL.shell.upFirst`); on a computer the home's row reads the kinds, the search, then at the right the page's tools and New last (its order since step HO1, below).

## The band arranged on a tablet (observation 447)
- **A text's frame fits its words, the tools stay on the screen, the panel from below on a tablet**: `heroFit` sets each text's frame (and kept height, not counted as a change) to its lines; tools under an object where the band has no room above (`heroToolsAt`, `hero-tdn`); on a touch screen 641 to 1366 `#hero-pane` rises from below at 540 (`html[data-band]`), a phone and a computer unchanged.
- **The band one colour to its edge on every screen (observation 453, "Remove on computer too")**: the home's band has no glow on a computer, a tablet or a phone, at rest and arranged; its ground is one colour, or the colour or gradient the person gave it (decision 5280).
- **The band's panel on a tablet, a pop-up in the middle (observation 454, chosen "Centred, page still" with a live preview)**: on a touch screen 641 to 1366 `#hero-pane` is `PORTAL.popMid`'s card (between the bar and the tab bar, 540 at most, scrolling itself, the page behind still) with the band drawn small at its top (`heroPrev`, a copy that acts on nothing, drawn again on each change); it replaces 447's panel from below on a tablet; a phone and a computer unchanged.
- **A line of the activity removed by its cross (step FX2)**: Settings > Activity > Recent, a cross a line (`trailDrop`), gone from this browser and later backups; none where the activity is shared (the store keeps its lines); no line the app writes by itself names a company (decision 5282).

## The home's band on the slide engine (observation 458, decisions 5400 to 5416)
- **The band's things are the canvas's own**: the record `v: 2` (`w0`, `h`, `off`, `colour`, `g`, `roles`, `objs` in inches at `PORTAL.filelook.PX`), cleaned by the canvas's rule of a slide's thing (`heroThings`), the same store and name; never a kit, a panel, a card, a menu or keys of the band's own (deleted from the codebase: it replaces N10's, U14's, U15c's and 447's editing of the band).
- **Its pencil opens the slide's editing screen**: `PORTAL.editor.open({ mode: "hero", hero })` (`heroStart`), the band alone on the stage, its ground with the band's own five gradient presets; the rules of that screen: `.claude/rules/editor.md`.
- **A band kept before is carried over once**, nothing lost, by the pure `PORTAL.filelook.carry`: an arranged one as the record is read (`heroIn`), a band never arranged when its pencil is first used (`heroMeasure`); the house's logo and mark are logo boxes by place (`lg` 0 and 1), never copied.
- **The home draws it by the canvas's renderer**, a phone its compact row from `roles`; `PORTAL.filelook.band` reads both forms; on a tablet the pop-up in the middle and a press outside is Done, on a computer and a phone the slide's panel (a press elsewhere shuts nothing).

## The band in the theme (step DT2, observation 430)
- **The home shows the default theme's band, its pencil saves into that theme**: the record `hero` as before (FX3's wait and `keyOf` untouched); `heroStart` hands the shell's one opener `PORTAL.shell.hero.open`; the block's `wear` (`deep`, `brand`, `face`) is the ground and face of the theme a band follows, read by `PORTAL.filelook.given` on the home and in a file; the home hears `portal.hero` when the default or what it wears changes.
- **A backup carries every theme's band** (`hero`, and `hero` inside `files["theme:<id>"]`, `portal.bands`); `PORTAL.workspace.add` brings a document's default theme's band with that theme, never over the browser's own; the full rule: `.claude/rules/themes.md`.

## The band's two fonts (step TH-B, observation 464)
- **`fonts` on the band's record** ({ `heading`, `body` }, cleaned by `heroClean`) and `read` in the block's `wear`; the rule: `.claude/rules/themes.md`.

## The band's picture (step TH-D, observation 471)
- **`pic` on the band's record** ({ `src`, `fit`, `a`, `w`, `h` }, cleaned by `heroClean`, in the gradient's place); one rule says its ground as ONE stylesheet value, `PORTAL.filelook.ground(rec, under)` (the picture over its colour, its transparency a veil), and `cols` its ink's colours: the front page, Settings' cards, the editing screen and a file's band all ask them.

## A dashboard's own figures on the home (step FX13, decisions 5755 and 5756)
- **Add a block offers every dashboard's tiles of one figure** (by their names, in their order; with none its measures' totals, said), each as its tile writes it, read by the engine's `ones()` and `one()` alone (the tile's drawer run dry, no board drawn), never a sum of the home's; a block keeps where the figure stands (`{ from, std | kpi, name }`, `PORTAL.homeplan.spin.fig`) and says in words when the tile or the dashboard is gone.

## "Saved filters" on the home's tile of a dashboard (step FX15, decision 5778)
- **Said beside "Yours" where its starred view keeps filters** (`PORTAL.saved.get`); two marks stand under the name; the tile's own total stays the whole file's, and the hover never says otherwise.

## The home's row, one height a kind, and View (step HO1, observations 483, 484, 487; decisions 5815 to 5824)
- **The row**: the kinds and the search at the left; at the right (`.docs-acts`) the page's tools, View, Recently deleted as an icon (`#docs-shelf`: named on hover, no number) and New last; every control `--ctl-h` high on one line, the row ending at the tiles' edge; a phone and a tablet keep New on the top bar; no second New data source beside Your figures (`#docs-bring` in the empty list alone).
- **One height a kind ("One per kind")**: in Big tiles every dashboard's and presentation's tile is 352 high (Compact 344), every data source's 174 (166), at every width and size of the reader's; a new line in a tile stands on one line, "…" where it is too long and its whole on hover (`title`); a tile of the reader's own blocks (`fb-own`) moves inside; only while arranging a tile is as high as it needs.
- **View is one choice for the four lists**: `view` of `portal.front` ("list", "small"; none: big), cleaned by `frClean`, set by `frView` alone (the row's icon `#docs-view`, the panel's row `#fa-view`), offered nowhere else; List and Small tiles are `slimTile` inside the one `docTile`, so the three dots, naming, filing, arranging and the keys are the same code; nothing in them moves and no figure is worked out; sizes, Density and blocks are Big tiles' alone, kept while away; the pinned row, Recently opened and the folders follow.
- **The kinds in one order (observation 520)**: Data sources, Dashboards, Presentations, by the one list `PORTAL.homeplan.KINDS`, read by the row's rail (All first), New's menu (Create with Madav last) and the tab bar of a phone and a tablet; never an order of a place's own.
- **A home with no document is no dead end** (`startHere`): the row with New stands and one calm place says how to start, with the way to the data sources that exist (under All they stand there themselves: point F222); never a developer's command on a screen.

## What a dashboard's tile says on the home (step FX29, decisions 5910 to 5912)
- **The figure its dashboard shows first, bars a person knows**: `PORTAL.homeplan.lead` over the opening view's tiles (an average or another dashboard's figure passed over; none: the rows counted); the bars by `PORTAL.inserts.first` (few values that repeat, never a number on every row), else twelve months, else none; from the kept summary, no row read; one kept before says the rows counted until its source is next read.

## Folders on every list of the home, each its own (step HO2, observation 496; decisions 5950 to 5954)
- **The owner: "Only shows data source-related folders in data source page. The presentation page shows only presentation-related folders. Same for dashboards."**: which folders a list shows and what each holds there is `PORTAL.homeplan.folders(list, docs, kind)` alone: one that holds a thing of the list, one with such a folder in it, or an empty one made under that list; All shows every one, a data source's too (`src`; point F222), and a folder opened there every kind it holds; nothing is moved.
- **One folder code**: Data sources has all of it (New folder, a drag, the three dots, open, rename, colour, delete with Undo), in the three views; a source is filed by its tile's key (`data-<id>`); never a second folder code for a list.
- **A folder keeps the list it was made under as `k`** ("data", "dashboard", "presentation"; under All none), cleaned by the workspace's `sound`; one without it is one of before.
- **What is made inside a folder of data sources**: a data source stands in it (`srcInto`, however it was made; in a folder open under All too); a dashboard or a presentation does not. A source removed for good leaves its folder (`sections.unfile`).
- **A folder's path is one line** as soon as it opens; up to 1100 wide on a line of its own above the row.
