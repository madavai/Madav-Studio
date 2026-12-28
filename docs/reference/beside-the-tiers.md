# Beside the tiers

What is not part of the app a person uses, but makes it, checks it or fills it.

## The page builder

It puts the scripts together into the one page. 35 files, each read whole.

### Its 35 files

| File | What it does, and what the reader noted | Lines |
|---|---|---|
| `engine/__init__.py` | One line that names the folder of the page builder. It does nothing by itself. | 2 |
| `engine/__main__.py` | The list of commands a person or a job types (read a file, build, publish copy, report, sign-in list) and the hand-over of each to the script that does it. / **Mostly.** It is the front desk of the builder, but it also starts the readers, the jobs, the sign-in list and the host project. / **Holds pieces of other parts:** Reading a file: says what each data file holds and where it came from (lines 32-37) / **Worth knowing:** It names each script by hand, so every move of a script changes this list. | 106 |
| `engine/build/__init__.py` | One line that names the folder of the build scripts. It does nothing by itself. | 2 |
| `engine/build/app.py` | Makes the app installable: its name card, its icons (drawn by itself when the company gives none), the small helper that lets it open with no network, and the safety rules the web address sends with the page. / **Mostly.** The offline helper and the headers are written here but run at the web address. / **Holds pieces of other parts:** What runs at the web address: the headers and the offline helper (lines 113-170) / **Worth knowing:** The offline helper is a script kept inside a text of another language; line 154 holds a mark newer versions of that language warn about. | 171 |
| `engine/build/artifact.py` | Writes the copy of the app that is published as the one shared link, with the example data beside it. | 24 |
| `engine/build/assist.py` | Puts what the assistant is told, its tools and the list of pages allowed to hold the app into the page. | 31 |
| `engine/build/borders.py` | Puts the countries' outlines into the page, for maps whose countries are filled by a figure. | 17 |
| `engine/build/fonts.py` | Puts the font a reader may choose in Settings into the page itself, so letters look the same with no network. | 26 |
| `engine/build/frontpage.py` | Gives the page the company's emblem and logo and the two pictures of the home's band. / **Mostly.** It only fills one block of the page, but it also rewrites the emblem drawing for the front page. / **Worth knowing:** The emblem is changed by looking for exact pieces of text in the drawing; the page has a strict reader for emblems, which is not used here. Its name says front page, though the logo also serves slides. | 59 |
| `engine/build/gallery.py` | Reads the company's own presentation templates from a folder, cleans each to plain values and hands them to the page. / **Mostly.** Most of the file is the cleaner of a template's values; only its end is the builder. / **Holds pieces of other parts:** Values and their cleaners: the cleaner of a template (lines 28-170) / **Written twice:** templates/gallery.js: the cleaner of a template, rule for rule in another language. / **Worth knowing:** It still cleans dashboard templates, which are then always left out: those lines serve only the match with the page's cleaner. | 203 |
| `engine/build/icons.py` | Packs the picker of 2,176 icons and the five brand marks small and hands them to the page. / **Worth knowing:** When the icon package changes, a build writes a new packed file into the assets folder: a build that changes its own source. | 78 |
| `engine/build/lean.py` | Takes the notes, the indentation and the empty lines out of scripts and stylesheets before they go into the page; nothing else is changed. | 176 |
| `engine/build/portal.py` | Puts the whole app together: every script, stylesheet and data block into one page, and the variants of it (test company, another company, an empty start, a separate web address). / **Worth knowing:** It lists by name the six rule files whose text marks every kept formula result (exact, ingest, formula and three more): splitting or renaming one makes every kept source work itself out anew. It swaps settings of other scripts while it runs. | 243 |
| `engine/build/roles.py` | Turns the roles file (or the directory groups) into what the page and the store may know: scrambled marks of addresses or groups with a role, never a name. / **Mostly.** Reading and judging the roles is access; only handing them to the page is the builder. / **Holds pieces of other parts:** Who may see and change: reading the roles and the groups (lines 26-57) / **Written twice:** functions/api/store.js, functions/api/assist.js: who is an editor. / **Worth knowing:** Two answers on purpose: with groups the page holds no list and has to ask the store. | 76 |
| `engine/build/sample.py` | Hands the sample content's name, colours and logo to the page as one more design theme. | 24 |
| `engine/build/shrink.py` | Makes the scripts of the page smaller by fixed rules: spaces go and names inside a function are written shorter. A script it cannot follow is left as it is. / **Worth knowing:** It reads only the older way of writing scripts: newer forms (let, const, arrows) are not shortened, without a word said in the build. | 476 |
| `engine/build/slice.py` | The one list of which parts of the app a downloaded dashboard file carries, and which may never go into a file. / **Mostly.** It is a list the builder reads, but what it says is what the reader of a downloaded file is made of. / **Holds pieces of other parts:** The reader of a downloaded file: the parts a file carries, and those refused (lines 16-95) / **Worth knowing:** About 60 files are named by path in a fixed order and about 40 refused by name: every file moved changes this list, and a refused file that is renamed is no longer refused, with nothing said. | 108 |
| `engine/build/split.py` | For the web address only, takes the scripts out of the one page into files of their own, so a second visit is quick; it can put them back exactly. / **Worth knowing:** It knows one script by name as the one that draws the first screen: moving what stands before or after it changes how fast the app opens. | 77 |
| `engine/build/worldmap.py` | Puts the outline of the land into the page, for every map. | 17 |
| `engine/build/yours.py` | Hands the page the icons and shapes of one's own that lie in two folders of the repository. | 64 |
| `engine/geo.py` | Turns a place on the globe into a point on the flat map. / **Written twice:** The same projection is written in templates/views/lib/widgets/forms.js, blocks.js, viewer.js and helpview.js. / **Worth knowing:** Its text speaks of a footprint page builder that is no longer there; only the two map readers use it. Five copies of one formula. | 30 |
| `engine/host.py` | Makes a folder with everything one company's own web address needs, and the steps to set it up in plain words. / **Moved here by the reading.** Labelled What runs at the web address before. It does not run at the web address: it puts together what will run there, by calling the build. / **Holds pieces of other parts:** What runs at the web address: names at the host, what looks like a secret (lines 42-159); What runs at the web address: settings files and the steps (lines 166-270) / **Worth knowing:** It copies the store and the assistant by their paths, so moving them breaks it. The sign-in policy file it speaks of is written by nobody in what I read. | 350 |
| `engine/ingest/borders.py` | Turns a public set of the world's countries into small outlines for the filled map, with fewer points and one shared line between neighbours. / **Moved here by the reading.** Labelled Reading a file before. No double of the page's reader: it prepares a drawing the app ships with, once, and reads nobody's figures. | 152 |
| `engine/ingest/worldmap.py` | Turns a public outline of the world's land into one drawing for the maps. / **Moved here by the reading.** Labelled Reading a file before. No double of the page's reader: it prepares a drawing the app ships with and reads nobody's figures. / **Worth knowing:** It also makes a grid and an outer line that the build no longer hands to the page. | 88 |
| `engine/pages.py` | Small helpers: write a file the same way on every computer, read or replace a block of data in the page, cut out the part that is published. / **Worth knowing:** The writing helper is used by almost every script of this folder, the readers and the sign-in list too. | 47 |
| `engine/parts.py` | Joins a large script back together from its parts, in the order of a list. / **Worth knowing:** The one place that knows how a folder of parts is read; checks and tools ask it too. | 62 |
| `engine/paths.py` | Says once where every folder is. / **Worth knowing:** Its note says built pages are not kept in the repository; they are. | 13 |
| `engine/snapshot.py` | Keeps the app as it stands as one file named after the latest month in the data, and a list of such files. / **Mostly.** It makes a page, so it is the builder, though it is meant to be started by a job. / **Worth knowing:** It cuts pieces of the page out by looking for exact text. The list of months is empty today. | 49 |
| `engine/theme.py` | Reads the house theme and turns it into the named colours, sizes, corners, shadows and fonts that every stylesheet uses; also checks the house's own slides. / **Mostly.** The builder writes the tokens, but which values make the look is the look itself. / **Holds pieces of other parts:** Words and the look: the theme as values and steps (lines 41-138); Values and their cleaners: the check of the house's slides (lines 196-252) / **Written twice:** templates/canvas: the cleaner of slides; colour reading also in engine/company.py / **Worth knowing:** It searches all scripts and stylesheets for the steps they use: a file outside the templates folder would lose its sizes. | 275 |
| `templates/canvas/parts.txt` | The order in which the parts of the slide script are joined into one. / **Worth knowing:** It takes two files from outside its folder first (the formulas and the rules of a sheet), so the slide cannot be joined without them. | 44 |
| `templates/editor/parts.txt` | The order in which the 54 parts of the editing screen are joined into one script. / **Worth knowing:** The parts share one inner room of names: a part moved out of this list loses what the others hold. | 110 |
| `templates/present/parts.txt` | The order in which the parts of the show and its files are joined into one script. / **Worth knowing:** The list mixes presenting on the screen with writing files, two parts of the blueprint. | 30 |
| `templates/shell.html` | The list of all scripts, stylesheets and data blocks of the page in the order they are read, with a first small script everything else needs. / **Moved here by the reading.** Labelled The shell before. It draws nothing of the shell: it is the recipe the builder fills in; its first script is ground. / **Holds pieces of other parts:** How a figure and a date are written: currency signs, company words, old names (lines 28-35); Parts of the screen: shared stylesheets, what is still to come (lines 36-57); The reader of a downloaded file: what a downloaded file carries (lines 399-445) / **Written twice:** engine/build/slice.py: the list of a file's parts; engine/company.py: signs and words. / **Worth knowing:** The order is a rule in itself: many scripts work only after others. | 494 |
| `templates/shell/parts.txt` | The order in which the parts of the shell are joined into one script. / **Worth knowing:** The parts here belong to at least seven parts of the blueprint, and they share one inner room of names. | 42 |
| `templates/views/lib/widgets/parts.txt` | The order in which the 51 parts of the charts' engine are joined into one script. / **Worth knowing:** Pure rules, chart forms, the page of a dashboard and the hands that move tiles stand in one list and share names; some of them are also carried one by one by a downloaded file. | 97 |

## Words and sample pages

Content the app starts with, and the Help's manual (108,922 lines of words). Not code.

### The 17 sample pages

| File | What it is | Lines |
|---|---|---|
| `engine/start/americas.json` | A sample page: americas | 11 |
| `engine/start/benchmark.json` | A sample page: benchmark | 94 |
| `engine/start/capabilities.json` | A sample page: capabilities | 97 |
| `engine/start/delivery.json` | A sample page: delivery | 299 |
| `engine/start/evolution.json` | A sample page: evolution | 70 |
| `engine/start/executive.json` | A sample page: executive | 11 |
| `engine/start/finance.json` | A sample page: finance | 79 |
| `engine/start/footprint.json` | A sample page: footprint | 36 |
| `engine/start/impact.json` | A sample page: impact | 43 |
| `engine/start/leadership.json` | A sample page: leadership | 120 |
| `engine/start/maturity.json` | A sample page: maturity | 67 |
| `engine/start/operations.json` | A sample page: operations | 37 |
| `engine/start/overview.json` | A sample page: overview | 100 |
| `engine/start/peoplestory.json` | A sample page: peoplestory | 77 |
| `engine/start/sections.json` | A sample page: sections | 129 |
| `engine/start/services.json` | A sample page: services | 242 |
| `engine/start/vision.json` | A sample page: vision | 27 |

## The checks that press the app

261 files in tools/. Small programs that try one part of the app, and helper tools. Not read whole.

### The 257 programs

| What it is, in its own first words | File | Lines | Written in |
|---|---|---|---|
| Every choice a chart's options offer changes what is seen | `tools/charts-acts.js` | 73 | JavaScript |
| What every chart could do before its panel was rebuilt, and that it still does | `tools/charts-before.js` | 179 | JavaScript |
| The downloaded page says what the app says | `tools/charts-file.js` | 116 | JavaScript |
| A tile that lives anywhere | `tools/check-anywhere.mjs` | 41 | JavaScript |
| Appears | `tools/check-appears.mjs` | 63 | JavaScript |
| its first line names a step, not a subject | `tools/check-assist.mjs` | 153 | JavaScript |
| A file is read as it is written | `tools/check-aswritten.mjs` | 183 | JavaScript |
| One rule for whatever a click or a tap opens | `tools/check-away.mjs` | 102 | JavaScript |
| The top bar's plan against a stand-in browser | `tools/check-barplan.mjs` | 202 | JavaScript |
| A title the app made is told from one a person typed, and follows its columns' names, and | `tools/check-behind.mjs` | 104 | JavaScript |
| Two or three measures of a chart beside each other, and the colours a press on a legend's | `tools/check-beside.mjs` | 27 | JavaScript |
| Run one block of the browser walkthrough alone, in a minute instead of twenty | `tools/check-block.js` | 21 | JavaScript |
| Living blocks | `tools/check-blocks.mjs` | 895 | JavaScript |
| A board to decide at | `tools/check-board.mjs` | 30 | JavaScript |
| Bring your figures' rules | `tools/check-bring.mjs` | 68 | JavaScript |
| its first line names a step, not a subject | `tools/check-bringin.mjs` | 104 | JavaScript |
| Callouts on data points | `tools/check-callouts.mjs` | 40 | JavaScript |
| The canvas's own rule on good, untidy and hostile documents | `tools/check-canvas.mjs` | 1,980 | JavaScript |
| One panel and one formatting model | `tools/check-cards.mjs` | 130 | JavaScript |
| The reader's memory of a cell's rules gives the answer its rule gives | `tools/check-cellrules.mjs` | 42 | JavaScript |
| A handmade sheet's own rules | `tools/check-cells.mjs` | 1,798 | JavaScript |
| its first line names a step, not a subject | `tools/check-chartforms.mjs` | 81 | JavaScript |
| A chart's head and its three dots as values | `tools/check-chead.mjs` | 126 | JavaScript |
| A mini-dashboard on a slide | `tools/check-chipf.mjs` | 30 | JavaScript |
| The chooser as a gallery window with previews and a side panel of options, opened by a sec | `tools/check-chooser.mjs` | 81 | JavaScript |
| The core engine's one table | `tools/check-core.mjs` | 262 | JavaScript |
| A slide saved on its own in the browser's database, its pictures by key | `tools/check-cvstore.js` | 114 | JavaScript |
| Checks on a data source, the rules | `tools/check-datarules.mjs` | 111 | JavaScript |
| A day is a day in every formula, what is none never is, and an order of columns to look at | `tools/check-daycases.mjs` | 92 | JavaScript |
| Days written with a month's name, and cells that hold two numbers, are no figure | `tools/check-days.mjs` | 42 | JavaScript |
| Controllers on a dashboard and the what-if cockpit | `tools/check-dctl.mjs` | 134 | JavaScript |
| A presentation file as a presentation program wants it | `tools/check-deckfile.mjs` | 1,100 | JavaScript |
| Find and replace through a presentation | `tools/check-deckfind.mjs` | 26 | JavaScript |
| A presentation's own sections against a stand-in browser | `tools/check-decksecs.mjs` | 111 | JavaScript |
| What is kept is there as soon as its page is, however late the rest comes | `tools/check-direct.mjs` | 217 | JavaScript |
| A dashboard you dive into | `tools/check-dive.mjs` | 32 | JavaScript |
| A dashboard's look from the design theme it wears | `tools/check-dlook.mjs` | 119 | JavaScript |
| A dashboard's tiles asked as things | `tools/check-dmove.mjs` | 141 | JavaScript |
| A document's icon as values | `tools/check-docicon.mjs` | 28 | JavaScript |
| A cover's or a closing slide's kept drawing | `tools/check-drawing.mjs` | 59 | JavaScript |
| "Choose from my drive" | `tools/check-drive.mjs` | 146 | JavaScript |
| Steps on a dashboard as values | `tools/check-dsteps.mjs` | 96 | JavaScript |
| What moves without an end moves only while it is in view, and without laying the page out | `tools/check-endless.mjs` | 94 | JavaScript |
| its first line names a step, not a subject | `tools/check-enter.mjs` | 53 | JavaScript |
| Exact decimals | `tools/check-exact.mjs` | 96 | JavaScript |
| The eye list everywhere | `tools/check-eyes.mjs` | 59 | JavaScript |
| How a formula works, in plain words | `tools/check-fhow.mjs` | 61 | JavaScript |
| The fictional company's eight spreadsheets read by the app's own reader of a file of any s | `tools/check-fictional.mjs` | 68 | JavaScript |
| Art made from the figures and a living miniature | `tools/check-figart.mjs` | 43 | JavaScript |
| Live figures in sentences | `tools/check-figs.mjs` | 40 | JavaScript |
| Wrong figures on a dashboard | `tools/check-figures.mjs` | 84 | JavaScript |
| What a downloaded file of chosen pages holds, as values | `tools/check-filecut.mjs` | 128 | JavaScript |
| A dashboard's file as the dashboard, as values | `tools/check-filelook.mjs` | 232 | JavaScript |
| A file's dashboard downloaded keeps its what-if sliders | `tools/check-fileplay.mjs` | 25 | JavaScript |
| A page that is drawn before all of it has come | `tools/check-fileslow.mjs` | 67 | JavaScript |
| Answers that fill several cells | `tools/check-fillfns.mjs` | 167 | JavaScript |
| What a filter is | `tools/check-filters.mjs` | 101 | JavaScript |
| its first line names a step, not a subject | `tools/check-floor.mjs` | 79 | JavaScript |
| A story that forks and steps with a condition on the data | `tools/check-forks.mjs` | 35 | JavaScript |
| The camera, scenes and things that travel | `tools/check-frd.mjs` | 68 | JavaScript |
| The scale of a page in full screen against a stand-in browser | `tools/check-fullscale.mjs` | 30 | JavaScript |
| A lens you drag | `tools/check-glass.mjs` | 46 | JavaScript |
| A figure and its goal | `tools/check-goal.mjs` | 63 | JavaScript |
| One grid, its rules | `tools/check-grid.mjs` | 173 | JavaScript |
| A diagram grown from a shape | `tools/check-grow.mjs` | 43 | JavaScript |
| The formulas of a made-up workbook whose figure in the app is not the figure the file kept | `tools/check-halves.mjs` | 88 | JavaScript |
| A handle on the chart, the chart as the slider, a pour between marks | `tools/check-handle.mjs` | 36 | JavaScript |
| A dashboard handed on, its pure rules | `tools/check-handon.mjs` | 45 | JavaScript |
| One tile head and one eye list for the app and a downloaded file | `tools/check-headdraw.mjs` | 77 | JavaScript |
| A line of figures is never taken for the names of the columns in silence | `tools/check-headfigs.mjs` | 128 | JavaScript |
| The row of names of a file | `tools/check-headrow.mjs` | 195 | JavaScript |
| An error of the page is a red in every check that walks the app | `tools/check-heard.js` | 48 | JavaScript |
| The Help's pure rules against a stand-in browser | `tools/check-help.mjs` | 193 | JavaScript |
| One Undo | `tools/check-history.mjs` | 130 | JavaScript |
| The home's pure rules against a stand-in browser | `tools/check-homeplan.mjs` | 113 | JavaScript |
| Hours typed as words are hours, what a cell holds is one answer, and the column decides wh | `tools/check-hourcases.mjs` | 43 | JavaScript |
| Ideas offered without annoying | `tools/check-ideas.mjs` | 118 | JavaScript |
| The one rule of naming in place against a stand-in page | `tools/check-inplace.mjs` | 70 | JavaScript |
| What a document's insert bar holds and the chart a column makes | `tools/check-inserts.mjs` | 49 | JavaScript |
| What two tabs of the browser made of the same thing, joined | `tools/check-join.mjs` | 178 | JavaScript |
| Business rules on a data source, the rules | `tools/check-judge.mjs` | 383 | JavaScript |
| An order to look at changes no figure | `tools/check-keptorder.mjs` | 80 | JavaScript |
| The kinds a person chose, over a made family of sources | `tools/check-kindfamily.mjs` | 208 | JavaScript |
| Column kinds | `tools/check-kinds.mjs` | 229 | JavaScript |
| A kind chosen by hand stays | `tools/check-kindstay.mjs` | 59 | JavaScript |
| What comes after the app's first screen, over a slow line | `tools/check-late.mjs` | 174 | JavaScript |
| The layouts of a slide | `tools/check-layouts.mjs` | 173 | JavaScript |
| A figure asked once | `tools/check-ledger.mjs` | 108 | JavaScript |
| A code to the live version on every still | `tools/check-livecode.mjs` | 44 | JavaScript |
| A living sentence | `tools/check-living.mjs` | 36 | JavaScript |
| The looks' rules | `tools/check-looks.mjs` | 116 | JavaScript |
| Names written differently, matched to one list | `tools/check-masters.mjs` | 247 | JavaScript |
| Depth, weight and material | `tools/check-matter.mjs` | 34 | JavaScript |
| A member's name is what the sheet shows, in every column but one that holds a workbook's f | `tools/check-membernames.mjs` | 89 | JavaScript |
| The one menu | `tools/check-menu.mjs` | 85 | JavaScript |
| What is written in cells merged over several rows | `tools/check-merged.mjs` | 139 | JavaScript |
| The functions still missing | `tools/check-morefns.mjs` | 160 | JavaScript |
| The motion engine's rules | `tools/check-motion.mjs` | 178 | JavaScript |
| A rule of the app is given once | `tools/check-names.mjs` | 50 | JavaScript |
| A data source kept from before, with a workbook's figures as names, says and keeps what it | `tools/check-namesdoc.js` | 60 | JavaScript |
| One amount, one name, whatever door it comes by | `tools/check-namesdoors.mjs` | 62 | JavaScript |
| What changed since the last file, the rules | `tools/check-newer.mjs` | 237 | JavaScript |
| The dashboard notices | `tools/check-notice.mjs` | 33 | JavaScript |
| The page and the shared store's objects together | `tools/check-objects.mjs` | 82 | JavaScript |
| The offline copy's worker against a stand-in browser | `tools/check-offline.mjs` | 50 | JavaScript |
| A presentation file opened as it is | `tools/check-opendeck.mjs` | 275 | JavaScript |
| A chart's options as rows of the one panel | `tools/check-optrows.mjs` | 112 | JavaScript |
| The order a chart's members stand in | `tools/check-order.mjs` | 25 | JavaScript |
| Shapes by rule, with dials, and the hand-drawn look | `tools/check-ownforms.mjs` | 164 | JavaScript |
| A person's own words are never translated, wherever they stand | `tools/check-ownwords.mjs` | 77 | JavaScript |
| The panel's rows in a window, and its grids of tiles, used by a caller of this file's own | `tools/check-panel.mjs` | 412 | JavaScript |
| The colour of one part of a chart | `tools/check-partcol.mjs` | 25 | JavaScript |
| Reading in parts against reading whole | `tools/check-parts.mjs` | 206 | JavaScript |
| Paste anything | `tools/check-pasteany.mjs` | 48 | JavaScript |
| The phrase box's reader | `tools/check-phrase.mjs` | 136 | JavaScript |
| The one rule of a picture brought in against stand-ins for a browser's picture, canvas and | `tools/check-pictures.mjs` | 62 | JavaScript |
| The pivot table's rules | `tools/check-pivot.mjs` | 367 | JavaScript |
| A chart's sentences on its scale and a person's names that read like them | `tools/check-placed.mjs` | 36 | JavaScript |
| A tile's place on a dashboard as values | `tools/check-places.mjs` | 155 | JavaScript |
| What every drawn chart asks | `tools/check-plot.mjs` | 56 | JavaScript |
| The show's two pure rules | `tools/check-presenting.mjs` | 38 | JavaScript |
| The presentation format's own preset shapes, read from their table | `tools/check-presets.mjs` | 103 | JavaScript |
| One profile of a table | `tools/check-profile.mjs` | 158 | JavaScript |
| The recipes' rules | `tools/check-recipes.mjs` | 103 | JavaScript |
| What is kept beside the slides is never written over before it has been read | `tools/check-records.mjs` | 120 | JavaScript |
| The self-updating register | `tools/check-register.mjs` | 327 | JavaScript |
| The story finds itself | `tools/check-remark.mjs` | 57 | JavaScript |
| The one drag | `tools/check-reorder.mjs` | 17 | JavaScript |
| Rows added to a source are never lost | `tools/check-rowsadded.mjs` | 71 | JavaScript |
| What the app says, made once | `tools/check-said.mjs` | 69 | JavaScript |
| What a chart says, in the language chosen | `tools/check-says.mjs` | 95 | JavaScript |
| Told by scrolling, a scrolling story | `tools/check-scrolly.mjs` | 50 | JavaScript |
| Send to any dashboard; no special My dashboard | `tools/check-sendto.mjs` | 57 | JavaScript |
| Walk through a built or published copy of the portal in a real browser and fail if anythin | `tools/check-served.js` | 45,388 | JavaScript |
| A data source as the one sheet its page shows | `tools/check-sheetface.mjs` | 253 | JavaScript |
| A sheet put in order by several columns, by an order of one's own and by a colour, and how | `tools/check-sheetorder.mjs` | 64 | JavaScript |
| Sketch to slide | `tools/check-sketch.mjs` | 68 | JavaScript |
| The keys of the editing screen of a slide, one table | `tools/check-slidekeys.mjs` | 18 | JavaScript |
| What of a data source leaves the app | `tools/check-sourceout.mjs` | 82 | JavaScript |
| The sources, a place to act on data; a folder linked to any dashboard | `tools/check-sources.mjs` | 832 | JavaScript |
| The page at the web address with its scripts as files of their own | `tools/check-split.mjs` | 86 | JavaScript |
| Spotlight while presenting against a stand-in browser | `tools/check-spotlight.mjs` | 52 | JavaScript |
| One data source with several tabs | `tools/check-srctabs.mjs` | 493 | JavaScript |
| The parts of a stacked chart | `tools/check-stack.mjs` | 43 | JavaScript |
| Where a chart's fields stand, as values | `tools/check-stand.mjs` | 99 | JavaScript |
| The browser check of an empty start | `tools/check-start.js` | 106 | JavaScript |
| its first line names a step, not a subject | `tools/check-stepback.mjs` | 54 | JavaScript |
| The steps made by a rule | `tools/check-stepby.mjs` | 64 | JavaScript |
| its first line names a step, not a subject | `tools/check-steps4.mjs` | 74 | JavaScript |
| its first line names a step, not a subject | `tools/check-stepsb.mjs` | 95 | JavaScript |
| its first line names a step, not a subject | `tools/check-steptime.mjs` | 34 | JavaScript |
| Stickers | `tools/check-stickers.mjs` | 49 | JavaScript |
| its first line names a step, not a subject | `tools/check-store.mjs` | 574 | JavaScript |
| A slide's saved views, as values | `tools/check-sviews.mjs` | 52 | JavaScript |
| A table on a dashboard as on a slide | `tools/check-tables.mjs` | 118 | JavaScript |
| How a chart's table looks | `tools/check-tablook.mjs` | 48 | JavaScript |
| The tabs of a dashboard as values | `tools/check-tabs.mjs` | 62 | JavaScript |
| its first line names a step, not a subject | `tools/check-template.mjs` | 34 | JavaScript |
| Then and now | `tools/check-thennow.mjs` | 20 | JavaScript |
| The one list of values to tick | `tools/check-ticks.mjs` | 62 | JavaScript |
| A tile copied, by one function, whatever asks for it | `tools/check-tilecopy.mjs` | 127 | JavaScript |
| Every key a tile of a dashboard can hold, asked of the engine's own cleaner and held again | `tools/check-tilekeys.mjs` | 106 | JavaScript |
| Play through time, one handle of time and the presenter's remote | `tools/check-timeplay.mjs` | 27 | JavaScript |
| Every order of up to four acts on a column's per cent and its Kind, counted through node t | `tools/check-totalacts.mjs` | 180 | JavaScript |
| Two tabs of the browser never take each other's work | `tools/check-twotabs.mjs` | 289 | JavaScript |
| What was typed and not saved, kept as its acts | `tools/check-unsaved.mjs` | 67 | JavaScript |
| The rules of earlier versions and their keeping, against a stand-in store | `tools/check-versions.mjs` | 137 | JavaScript |
| A link to a view of a dashboard | `tools/check-viewlink.mjs` | 30 | JavaScript |
| A source watches a folder | `tools/check-watch.mjs` | 107 | JavaScript |
| The one window opened in a browser with places of its own | `tools/check-win.mjs` | 60 | JavaScript |
| Controllers wired by a formula | `tools/check-wired.mjs` | 35 | JavaScript |
| Words copied in another program | `tools/check-wordsin.mjs` | 47 | JavaScript |
| The check that holds a workbook brought in | `tools/check-workbook.mjs` | 202 | JavaScript |
| Hold to see the working | `tools/check-working.mjs` | 34 | JavaScript |
| The workspace document against a stand-in browser | `tools/check-workspace.mjs` | 343 | JavaScript |
| A filter pressed in a downloaded page says what it says in the app | `tools/filters-file.js` | 359 | JavaScript |
| The habits people bring with them from a spreadsheet, pressed by a real mouse and real key | `tools/habits.js` | 159 | JavaScript |
| One ear for a browser of a check | `tools/heard.js` | 11 | JavaScript |
| its first line names a step, not a subject | `tools/help-book.mjs` | 19 | JavaScript |
| The load test's guard | `tools/load/guard.mjs` | 40 | JavaScript |
| Scenario 4's browsers | `tools/load/phones.mjs` | 32 | JavaScript |
| The load test's runner | `tools/load/run.mjs` | 196 | JavaScript |
| The load test's stand-in host | `tools/load/standin.mjs` | 88 | JavaScript |
| What a logo may try, read by the logo's one rule in the page, in the store and on every wa | `tools/logo-corpus.mjs` | 27 | JavaScript |
| its first line names a step, not a subject | `tools/make-animdeck.py` | 148 | Python |
| Three presentations the portal has never seen, to bring in | `tools/make-deck.py` | 160 | Python |
| A small price list as a workbook, for the points F334 and F335 | `tools/make-deskbook.py` | 67 | Python |
| The example every browser gets | `tools/make-example.py` | 273 | Python |
| The fictional company's eight spreadsheets, written by a script | `tools/make-fictional.py` | 1,683 | Python |
| its first line names a step, not a subject | `tools/make-formdeck.py` | 35 | Python |
| The guide document | `tools/make-guide.mjs` | 45 | JavaScript |
| Made-up workbooks whose sheets read each other, for the points D97, D98 and D99 | `tools/make-linkedbook.mjs` | 62 | JavaScript |
| its first line names a step, not a subject | `tools/make-mergedbook.mjs` | 8 | JavaScript |
| The document of every place that keeps a member by its name | `tools/make-namesdoc.mjs` | 61 | JavaScript |
| its first line names a step, not a subject | `tools/make-orderbook.py` | 77 | Python |
| The presentation format's own preset shapes as a table of values | `tools/make-presets.py` | 79 | Python |
| Three raw spreadsheet files the portal has never seen, as people send them, to measure "Br | `tools/make-raw.py` | 72 | Python |
| Writes the four presentation files made for the tests | `tools/make-richdecks.py` | 25 | Python |
| The made-up company | `tools/make-sample.py` | 371 | Python |
| its first line names a step, not a subject | `tools/make-sheetbook.py` | 163 | Python |
| A small workbook of four sheets, for the point D12 | `tools/make-tabsbook.py` | 45 | Python |
| The walk's own small dashboard and presentation, made as a person makes them | `tools/make-walkdash.js` | 57 | JavaScript |
| A small spreadsheet workbook with several sheets, for the browser check | `tools/make-workbook.py` | 62 | Python |
| The line under a chart says what a person works out from the chart's own rows | `tools/notices-check.js` | 186 | JavaScript |
| What a right panel held before it took the new form, and that it still holds and does all | `tools/panel-before.js` | 216 | JavaScript |
| its first line names a step, not a subject | `tools/panelpages.js` | 104 | JavaScript |
| The things whose right panel is held to what it was, and how each is opened and chosen as | `tools/panelstates.js` | 276 | JavaScript |
| its first line names a step, not a subject | `tools/percent-before.mjs` | 91 | JavaScript |
| Accessibility basics at run time | `tools/perf/a11y.js` | 31 | JavaScript |
| Save and Copy of a large data source, held by counts | `tools/perf/bigsave.js` | 70 | JavaScript |
| The budgets on counts | `tools/perf/budget.js` | 410 | JavaScript |
| What an action runs, counted | `tools/perf/calls.js` | 155 | JavaScript |
| Every figure the same | `tools/perf/columns-check.js` | 97 | JavaScript |
| The lines as columns, a model | `tools/perf/columns.js` | 77 | JavaScript |
| Copy a data source | `tools/perf/copy.js` | 36 | JavaScript |
| Download a data source | `tools/perf/download.js` | 59 | JavaScript |
| A file's data source edited as a sheet | `tools/perf/draft.js` | 35 | JavaScript |
| The figures exact decimals change | `tools/perf/exact-list.js` | 79 | JavaScript |
| Who holds what a gesture left behind | `tools/perf/holders.js` | 65 | JavaScript |
| What the page does while nobody touches it | `tools/perf/idle.js` | 64 | JavaScript |
| Work while in use | `tools/perf/interact.js` | 62 | JavaScript |
| its first line names a step, not a subject | `tools/perf/joined-check.js` | 77 | JavaScript |
| A large dashboard measured | `tools/perf/large.js` | 130 | JavaScript |
| its first line names a step, not a subject | `tools/perf/late-check.js` | 116 | JavaScript |
| What is kept that should have gone | `tools/perf/leaks.js` | 61 | JavaScript |
| The measuring kit of the performance audit | `tools/perf/lib.js` | 96 | JavaScript |
| Load | `tools/perf/load.js` | 41 | JavaScript |
| What each moment loads, reads and keeps | `tools/perf/moments.js` | 63 | JavaScript |
| The audit's numbers again, in a few minutes, against the ceilings of baseline.json | `tools/perf/run.js` | 29 | JavaScript |
| A made-up list of sales for the measures of a large data source's Save and Copy | `tools/perf/sales-file.js` | 25 | JavaScript |
| A save's size and time on a 40-slide presentation with pictures | `tools/perf/save.js` | 71 | JavaScript |
| A plain host for the measurements | `tools/perf/serve.js` | 23 | JavaScript |
| What the reader looks at to find a cell's record, on columns of every shape a workbook han | `tools/perf/shapes.js` | 20 | JavaScript |
| A handmade sheet at volume, measured | `tools/perf/sheet.js` | 154 | JavaScript |
| The sizes of a built portal page | `tools/perf/sizes.py` | 24 | Python |
| Slide editing measured, the closer looks | `tools/perf/slide-focus.js` | 57 | JavaScript |
| Slide editing measured | `tools/perf/slide.js` | 103 | JavaScript |
| Slide editing measured | `tools/perf/slidekit.js` | 101 | JavaScript |
| Memory | `tools/perf/soak.js` | 33 | JavaScript |
| What runs at start | `tools/perf/start.js` | 42 | JavaScript |
| its first line names a step, not a subject | `tools/perf/still.js` | 67 | JavaScript |
| Made-up files of known shape for the volume measures | `tools/perf/volume-files.js` | 96 | JavaScript |
| Volume and speed, measured | `tools/perf/volume.js` | 275 | JavaScript |
| its first line names a step, not a subject | `tools/points-list.py` | 241 | Python |
| The score of the round as one page | `tools/points-page.py` | 137 | Python |
| The points of the round pressed as a person presses them, each followed to its end | `tools/points.js` | 337 | JavaScript |
| The one list of the owner's requirements as values | `tools/pointsrule.py` | 287 | Python |
| its first line names a step, not a subject | `tools/sample_pages.py` | 798 | Python |
| A chart of several figures on two scales, Combined and Columns and line, stands to its sca | `tools/scales-check.js` | 133 | JavaScript |
| its first line names a step, not a subject | `tools/sheetsbook.mjs` | 121 | JavaScript |
| What a data source's page shows, as the walk reads it | `tools/sheetview.js` | 80 | JavaScript |
| its first line names a step, not a subject | `tools/table-acts.mjs` | 144 | JavaScript |
| The page the checks walk | `tools/testpage.js` | 33 | JavaScript |
| Turn the values a stylesheet writes into the theme's tokens | `tools/tokens.py` | 556 | Python |
| The walk's own small dashboard | `tools/walkdash.js` | 59 | JavaScript |
| The built page as the one file | `tools/whole.js` | 11 | JavaScript |
| Made-up workbooks, one a shape, for the check of every cell | `tools/workbooks.mjs` | 206 | JavaScript |

## The unit checks

339 files in tests/, of which 212 are checks; the rest are their test files. Not read whole.

### The 212 checks

| What it is, in its own first words | File | Lines | Written in |
|---|---|---|---|
| its first line names a step, not a subject | `tests/__init__.py` | 1 | Python |
| Presentation files made for the tests | `tests/decks.py` | 223 | Python |
| The sample chargeback export, written out again the untidy ways a person or a tool might h | `tests/messy.py` | 367 | Python |
| Presentation files made by hand, for the reading of a presentation file | `tests/opendecks.py` | 960 | Python |
| Four presentation files made for the tests | `tests/richdecks.py` | 302 | Python |
| Who may sign in | `tests/test_access.py` | 345 | Python |
| its first line names a step, not a subject | `tests/test_adr.py` | 72 | Python |
| A tile that lives anywhere | `tests/test_anywhere.py` | 43 | Python |
| When a thing appears | `tests/test_appears.py` | 45 | Python |
| The assistant | `tests/test_assist.py` | 104 | Python |
| A file is read as it is written | `tests/test_aswritten.py` | 26 | Python |
| Whatever a click or a tap opens shuts at a press elsewhere | `tests/test_away.py` | 77 | Python |
| The top bar's plan | `tests/test_barplan.py` | 42 | Python |
| Figures and titles that stay behind | `tests/test_behind.py` | 67 | Python |
| Where a chart's fields stand | `tests/test_beside.py` | 21 | Python |
| Living blocks | `tests/test_blocks.py` | 92 | Python |
| A board to decide at | `tests/test_board.py` | 44 | Python |
| The company's settings in the page follow the same rules as the build | `tests/test_brand.py` | 317 | Python |
| its first line names a step, not a subject | `tests/test_bring.py` | 53 | Python |
| The one Bring in window | `tests/test_bringin.py` | 46 | Python |
| The budgets on counts | `tests/test_budgets.py` | 269 | Python |
| Callouts on data points | `tests/test_callouts.py` | 63 | Python |
| The canvas | `tests/test_canvas.py` | 492 | Python |
| One panel and one formatting model on a dashboard | `tests/test_cards.py` | 92 | Python |
| The reader's memory of a cell's rules | `tests/test_cellrules.py` | 21 | Python |
| The sheet engine's rules, first part | `tests/test_cells.py` | 293 | Python |
| its first line names a step, not a subject | `tests/test_chartforms.py` | 59 | Python |
| Every choice a chart's panel offers changes that chart | `tests/test_charts_acts.py` | 24 | Python |
| its first line names a step, not a subject | `tests/test_charts_before.py` | 25 | Python |
| The downloaded page says what the app says | `tests/test_charts_file.py` | 24 | Python |
| A chart's head and its three dots as values | `tests/test_chead.py` | 57 | Python |
| A mini-dashboard on a slide | `tests/test_chipf.py` | 41 | Python |
| The chooser as a gallery window with previews and a side panel of options | `tests/test_chooser.py` | 52 | Python |
| The engine on columns, with the ledger for dashboards | `tests/test_columns.py` | 80 | Python |
| The company's settings | `tests/test_company.py` | 231 | Python |
| The core engine's one table and Settings > Admin Control | `tests/test_core.py` | 80 | Python |
| The core engine's guard | `tests/test_core_engine.py` | 1,314 | Python |
| A dashboard only reads | `tests/test_dashreads.py` | 320 | Python |
| Checks on a data source, the rules | `tests/test_datarules.py` | 25 | Python |
| A day is a day in every formula, and what only looks like one is not | `tests/test_daycases.py` | 35 | Python |
| Days written with a month's name are never read as figures | `tests/test_days.py` | 48 | Python |
| Controllers on a dashboard and the what-if cockpit | `tests/test_dctl.py` | 77 | Python |
| The portal's own presentation package | `tests/test_deckfile.py` | 50 | Python |
| Find and replace through a presentation | `tests/test_deckfind.py` | 35 | Python |
| A presentation's own sections | `tests/test_decksecs.py` | 37 | Python |
| What is kept is there as soon as its page is, however late the rest comes | `tests/test_direct.py` | 58 | Python |
| A dashboard you dive into | `tests/test_dive.py` | 55 | Python |
| A dashboard may wear a design theme, the house theme by default | `tests/test_dlook.py` | 63 | Python |
| A dashboard's tiles asked as things | `tests/test_dmove.py` | 84 | Python |
| A document's icon | `tests/test_docicon.py` | 32 | Python |
| its first line names a step, not a subject | `tests/test_doors.py` | 116 | Python |
| "Choose from my drive" | `tests/test_drive.py` | 95 | Python |
| Steps on a dashboard as values | `tests/test_dsteps.py` | 81 | Python |
| What moves without an end moves only while it is in view, and without laying the page out | `tests/test_endless.py` | 54 | Python |
| its first line names a step, not a subject | `tests/test_enter.py` | 68 | Python |
| Exact decimals | `tests/test_exact.py` | 72 | Python |
| The example's dashboards fill their rows | `tests/test_example_rows.py` | 108 | Python |
| The eye list everywhere | `tests/test_eyes.py` | 61 | Python |
| How a formula works, in plain words | `tests/test_fhow.py` | 41 | Python |
| One field | `tests/test_fields.py` | 62 | Python |
| Art made from the figures and a living miniature | `tests/test_figart.py` | 57 | Python |
| Live figures in sentences | `tests/test_figs.py` | 46 | Python |
| Wrong figures on a dashboard | `tests/test_figures.py` | 24 | Python |
| A downloaded file holds what its own pages need, and nothing else | `tests/test_filecut.py` | 26 | Python |
| The foot of a downloaded page | `tests/test_filefoot.py` | 97 | Python |
| A dashboard downloaded as HTML looks and acts as the dashboard | `tests/test_filelook.py` | 43 | Python |
| A file's dashboard downloaded keeps its what-if sliders | `tests/test_fileplay.py` | 22 | Python |
| Answers that fill several cells | `tests/test_fillfns.py` | 39 | Python |
| What a filter is | `tests/test_filters.py` | 39 | Python |
| A filter pressed in a downloaded page says what it says in the app | `tests/test_filters_file.py` | 24 | Python |
| A story that forks, steps with a condition on the data, controllers wired by a formula | `tests/test_forks.py` | 69 | Python |
| No two forms of the engine draw with the same class | `tests/test_formclasses.py` | 67 | Python |
| The studio frame is deleted from the codebase | `tests/test_frame.py` | 108 | Python |
| The camera, scenes and things that travel | `tests/test_frd.py` | 90 | Python |
| The scale of a page in full screen | `tests/test_fullscale.py` | 30 | Python |
| The gallery of templates | `tests/test_gallery.py` | 227 | Python |
| A lens you drag | `tests/test_glass.py` | 59 | Python |
| A figure and its goal | `tests/test_goal.py` | 24 | Python |
| One grid, its rules | `tests/test_grid.py` | 55 | Python |
| A diagram grown from a shape | `tests/test_grow.py` | 40 | Python |
| A handle on the chart, the chart that steers, a pour between marks | `tests/test_handle.py` | 45 | Python |
| A dashboard handed on | `tests/test_handon.py` | 40 | Python |
| The handover lock:.claude/hooks/handover_lock.py, run as the app runs it, with a call on i | `tests/test_handover_lock.py` | 527 | Python |
| One tile head and one eye list for the app and a downloaded file | `tests/test_headdraw.py` | 71 | Python |
| A line of figures is never taken for the names of the columns in silence | `tests/test_headfigs.py` | 19 | Python |
| Which row of a file is its row of names | `tests/test_headrow.py` | 20 | Python |
| One head and one card | `tests/test_heads.py` | 60 | Python |
| An error of the page is a red in every check that walks the app | `tests/test_heard.py` | 44 | Python |
| The Help, the application's user manual | `tests/test_help.py` | 95 | Python |
| One Undo | `tests/test_history.py` | 16 | Python |
| The home's pure rules | `tests/test_homeplan.py` | 44 | Python |
| One host project per company | `tests/test_host.py` | 243 | Python |
| The one icon picker | `tests/test_icons.py` | 91 | Python |
| Ideas offered without annoying | `tests/test_ideas.py` | 59 | Python |
| The refresh job's doors | `tests/test_inbox.py` | 152 | Python |
| One way to rename | `tests/test_inplace.py` | 50 | Python |
| What a document's insert bar holds and the chart a column makes | `tests/test_inserts.py` | 39 | Python |
| What two tabs of the browser made of the same thing, joined | `tests/test_join.py` | 49 | Python |
| Business rules on a data source, the rules | `tests/test_judge.py` | 26 | Python |
| An order to look at changes no figure | `tests/test_keptorder.py` | 46 | Python |
| Column kinds | `tests/test_kinds.py` | 44 | Python |
| A kind chosen by hand stays | `tests/test_kindstay.py` | 38 | Python |
| The layouts of a slide | `tests/test_layouts.py` | 32 | Python |
| A figure asked once | `tests/test_ledger.py` | 23 | Python |
| A living sentence | `tests/test_living.py` | 41 | Python |
| The load test's scripts | `tests/test_load.py` | 129 | Python |
| Looks | `tests/test_looks.py` | 60 | Python |
| Names written differently, matched to one list | `tests/test_masters.py` | 26 | Python |
| Depth, weight and material | `tests/test_matter.py` | 59 | Python |
| A member's name is what the sheet shows, and a source kept from before says what it said | `tests/test_members.py` | 36 | Python |
| One menu format | `tests/test_menu.py` | 91 | Python |
| Merged cells | `tests/test_merged.py` | 31 | Python |
| The functions still missing | `tests/test_morefns.py` | 38 | Python |
| The motion engine | `tests/test_motion.py` | 114 | Python |
| No product name of another company in the code, the checks or the documents | `tests/test_names.py` | 64 | Python |
| What changed since the last file, the rules | `tests/test_newer.py` | 45 | Python |
| The dashboard notices | `tests/test_notice.py` | 62 | Python |
| The line under a chart says what the chart's own rows say | `tests/test_notices.py` | 23 | Python |
| The page and the shared store's objects together | `tests/test_objects.py` | 45 | Python |
| The lock on older checks:.claude/hooks/older_checks.py, run as the app runs it before ever | `tests/test_older_checks.py` | 159 | Python |
| The old names out of the code | `tests/test_oldnames.py` | 78 | Python |
| One worker session, one task:.claude/hooks/one_step.py, run as the app runs it before ever | `tests/test_one_step.py` | 312 | Python |
| No name given twice in one scope of a script | `tests/test_onename.py` | 330 | Python |
| A presentation file opened as it is | `tests/test_opendeck.py` | 81 | Python |
| A chart's options as rows of the one panel | `tests/test_optrows.py` | 44 | Python |
| The order a chart's members stand in | `tests/test_order.py` | 21 | Python |
| Shapes by rule, with dials, and the hand-drawn look | `tests/test_ownforms.py` | 57 | Python |
| A person's own words are never translated | `tests/test_ownwords.py` | 22 | Python |
| its first line names a step, not a subject | `tests/test_pagetools.py` | 56 | Python |
| What a right panel held before it took the new form | `tests/test_panel_before.py` | 93 | Python |
| What the right panels of living blocks, a strip of steps and controllers held before they | `tests/test_panel_living.py` | 49 | Python |
| What the right panels with nothing chosen held before they took the new form | `tests/test_panel_pages.py` | 52 | Python |
| What the right panels of a picture, an icon, a logo, a live object, a title, a page number | `tests/test_panel_pictures.py` | 47 | Python |
| its first line names a step, not a subject | `tests/test_panel_rows.py` | 26 | Python |
| its first line names a step, not a subject | `tests/test_panel_steps.py` | 28 | Python |
| The colour of one part of a chart | `tests/test_partcol.py` | 21 | Python |
| The large scripts in parts | `tests/test_parts.py` | 63 | Python |
| No two parts of the editing screen declare the same function, and no app-only part opens i | `tests/test_parts_names.py` | 80 | Python |
| Paste anything | `tests/test_pasteany.py` | 71 | Python |
| The phrase box | `tests/test_phrase.py` | 59 | Python |
| its first line names a step, not a subject | `tests/test_pictures.py` | 61 | Python |
| The pivot table built by dragging | `tests/test_pivot.py` | 143 | Python |
| A chart's sentences on its scale, and a person's names that read like them | `tests/test_placed.py` | 36 | Python |
| A tile's place on a dashboard as values | `tests/test_places.py` | 43 | Python |
| What every drawn chart asks | `tests/test_plot.py` | 21 | Python |
| The list of points holds itself | `tests/test_points.py` | 386 | Python |
| The one list looked through, added to and read | `tests/test_points_list.py` | 437 | Python |
| Checks for the portal | `tests/test_portal.py` | 435 | Python |
| Is it presented? One question,, asked in one place | `tests/test_presenting.py` | 100 | Python |
| The presentation format's own preset shapes, read from their table | `tests/test_presets.py` | 46 | Python |
| One profile of a table | `tests/test_profile.py` | 24 | Python |
| Checks for the connectors | `tests/test_pull.py` | 116 | Python |
| One rail | `tests/test_rails.py` | 107 | Python |
| Recipes, "When.. | `tests/test_recipes.py` | 55 | Python |
| What is kept beside the slides is never written over before it has been read | `tests/test_records.py` | 42 | Python |
| The self-updating register | `tests/test_register.py` | 39 | Python |
| The story finds itself and the real world feeds the slide | `tests/test_remark.py` | 59 | Python |
| One drag in every list | `tests/test_reorder.py` | 15 | Python |
| The email report | `tests/test_report.py` | 127 | Python |
| Roles.json | `tests/test_roles.py` | 71 | Python |
| Rows added to a source are never lost, and what cannot be counted is named before they are | `tests/test_rowsadded.py` | 19 | Python |
| The mark a kept source remembers of the rules its formulas were worked out by | `tests/test_ruled.py` | 39 | Python |
| The instruction file in parts | `tests/test_rules.py` | 101 | Python |
| What the app says, made once | `tests/test_said.py` | 15 | Python |
| What a chart says, in the language chosen | `tests/test_says.py` | 23 | Python |
| A chart of several figures on two scales stands to its scale | `tests/test_scales.py` | 38 | Python |
| Told by scrolling, a scrolling story, a code to the live version | `tests/test_scrolly.py` | 75 | Python |
| its first line names a step, not a subject | `tests/test_sec.py` | 211 | Python |
| The front page names no section, page or company, and the build names no section | `tests/test_sections.py` | 28 | Python |
| Send to any dashboard; no special My dashboard; Compare deleted | `tests/test_sendto.py` | 75 | Python |
| A data source as the one sheet its page shows | `tests/test_sheetface.py` | 77 | Python |
| The page's code shrunk, never scrambled | `tests/test_shrink.py` | 107 | Python |
| The app's own web address, set in Settings > Web address, and the foot's words and links | `tests/test_site.py` | 96 | Python |
| Sketch to slide | `tests/test_sketch.py` | 50 | Python |
| The playing slice of a downloaded dashboard file | `tests/test_slice.py` | 111 | Python |
| What of a data source leaves the app | `tests/test_sourceout.py` | 48 | Python |
| The sources, a place to act on data; a folder linked to any dashboard | `tests/test_sources.py` | 80 | Python |
| The page at the web address with its scripts as files of their own | `tests/test_split.py` | 159 | Python |
| Spotlight while presenting | `tests/test_spotlight.py` | 45 | Python |
| One data source with several tabs, from a file of several sheets | `tests/test_srctabs.py` | 168 | Python |
| The parts of a stacked chart | `tests/test_stack.py` | 23 | Python |
| Where a chart's fields stand | `tests/test_stand.py` | 21 | Python |
| An empty start for a new company | `tests/test_start.py` | 103 | Python |
| its first line names a step, not a subject | `tests/test_stepback.py` | 35 | Python |
| The steps made by a rule | `tests/test_stepby.py` | 47 | Python |
| its first line names a step, not a subject | `tests/test_steps4.py` | 63 | Python |
| its first line names a step, not a subject | `tests/test_stepsb.py` | 82 | Python |
| its first line names a step, not a subject | `tests/test_steptime.py` | 57 | Python |
| Stickers | `tests/test_stickers.py` | 47 | Python |
| The shared store's rule, against a stand-in for the store | `tests/test_store.py` | 20 | Python |
| A slide's saved views, as values | `tests/test_sviews.py` | 43 | Python |
| A table on a dashboard as on a slide | `tests/test_tables.py` | 68 | Python |
| How a chart's table looks | `tests/test_tablook.py` | 23 | Python |
| The tabs of a dashboard as values | `tests/test_tabs.py` | 38 | Python |
| The theme | `tests/test_theme.py` | 201 | Python |
| Then and now | `tests/test_thennow.py` | 41 | Python |
| One list of values to tick | `tests/test_ticks.py` | 33 | Python |
| A tile copied, by one function, whatever asks for it; a whole dashboard copied | `tests/test_tilecopy.py` | 75 | Python |
| Play through time, one handle of time and the presenter's remote | `tests/test_timeplay.py` | 48 | Python |
| A Kind is turned by a person's act on the whole column's form alone, and one chosen by han | `tests/test_totalacts.py` | 22 | Python |
| Two tabs of the browser never take each other's work | `tests/test_twotabs.py` | 45 | Python |
| What was typed in a data source and not saved yet is kept on this device as its acts | `tests/test_unsaved.py` | 40 | Python |
| Earlier versions of a data source | `tests/test_versions.py` | 39 | Python |
| The line that says what volume the app handles | `tests/test_volume_line.py` | 42 | Python |
| The browser walk's own lists, read without a browser. | `tests/test_walk.py` | 27 | Python |
| A source watches a folder | `tests/test_watch.py` | 42 | Python |
| The one window | `tests/test_win.py` | 59 | Python |
| A word stands in the dictionary once | `tests/test_wordsonce.py` | 72 | Python |
| The check of every cell of a workbook brought in | `tests/test_workbook.py` | 94 | Python |
| Hold to see the working | `tests/test_working.py` | 44 | Python |
| The workspace document against a stand-in browser, and the contract that describes it | `tests/test_workspace.py` | 67 | Python |
| Icons and shapes of one's own built in from the repository. | `tests/test_yours.py` | 49 | Python |

## The other folders

| What it is | Folder | Files | What it holds |
|---|---|---|---|
| **The documents** | `docs/` | 812 | Plans, briefs, decisions, the rules in full, the history. 475 in briefs/, 141 in history/, 130 in adr/, 30 in reference/, 25 in pages at the top, 10 in boards/. |
| **The built app** | `site/` | 116 | What the page builder writes. Never edited by hand; made again by every build. |
| **Sample content** | `sample/` | 72 | Made-up companies and files to try the app with. |
| **The data of the test company** | `data/` | 25 | Values the pages are filled with when checked. |
| **Fonts, icons and map outlines** | `assets/` | 46 | Taken from outside, each with its licence beside it. |
| **The house theme** | `themes/` | 6 | Madav's colours, fonts and sizes. |
| **Rules and skills for the agents** | `.claude/` | 44 | How sessions work in this project. |
| **A small store of its own** | `objects/` | 4 | Settings of the store for larger files. |
| **Where new data files are dropped** | `inbox/` | 5 | One note per kind of data. |
| **The automatic checks** | `.github/` | 4 | Settings of the checks that run on every change. |
| **The owner's own files** | `private/` | 2 | Not opened. |
| **Files at the top** | `.gitattributes, .gitignore, .nojekyll, AGENTS.md, CLAUDE.md, README.md` and 11 more | 17 | The project's own rules, its settings and its front page. |
