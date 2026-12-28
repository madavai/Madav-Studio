# What the reading found

Five readers read all 366 files of the app from the first line to the last, at its state 1b653ab0 of 27 December 2026.

## The numbers

| What | How many |
|---|---|
| Files of the app, each read whole | 366 |
| Files that hold pieces of more than one part | 200 |
| Files that belong to another part than their name suggested | 78 |
| Files that hold something written twice | 95 |
| Files that use something of a higher tier | 158 |
| Files written in TypeScript today | 0 |

## Where the code belongs, after cutting

A piece that belongs to another part is counted there, not in the file it stands in today.

| Tier | Files | About how many lines |
|---|---|---|
| Tier 1: the processes | 26 | 12,676 |
| Tier 2: the layouts | 9 | 3,269 |
| Tier 2: the things, and what a thing wears | 82 | 29,064 |
| Tier 2: the tools | 128 | 38,049 |
| Tier 3: the ground | 66 | 34,604 |
| What runs | 17 | 8,945 |

## A file is rarely one part

This is what would have to be gathered from other files, part by part.

| Part | Pieces in other files | About how many lines |
|---|---|---|
| **Values and their cleaners** `packages/ground-values` | 27 | 3,158 |
| **Hand on** `packages/tool-hand-on` | 26 | 1,991 |
| **Counting and data rules** `packages/ground-counting` | 31 | 1,917 |
| **Words and the look** `packages/ground-words` | 34 | 1,739 |
| **Chart: its forms** `packages/object-chart-forms` | 9 | 1,715 |
| **Keeping and sharing** `packages/ground-keeping` | 22 | 1,683 |
| **Chart: what every chart shares** `packages/object-chart` | 18 | 1,517 |
| **Presentation** `packages/process-presentation` | 10 | 1,487 |
| **Design theme and templates** `packages/tool-themes` | 16 | 1,435 |
| **The workbench and the hands** `packages/tool-workbench` | 17 | 1,397 |
| **Steps and motion** `packages/tool-steps` | 12 | 1,242 |
| **Shape** `packages/object-shape` | 6 | 1,229 |
| **Dashboard** `packages/process-dashboard` | 11 | 1,221 |
| **Filter** `packages/tool-filter` | 8 | 1,087 |
| **Find, ideas and help** `packages/tool-find` | 8 | 995 |
| **A free page** `packages/layout-free-page` | 11 | 972 |
| **Right panel** `packages/tool-panel` | 14 | 972 |
| **Appearance** `packages/object-appearance` | 16 | 866 |
| **Controller** `packages/object-controller` | 10 | 823 |
| **Links between documents** `packages/ground-links` | 5 | 758 |
| **Presenting** `packages/tool-presenting` | 5 | 743 |
| **Reading a file** `packages/ground-reading` | 6 | 666 |
| **How a figure and a date are written** `packages/ground-figures` | 13 | 665 |
| **Parts of the screen** `packages/tool-screen` | 11 | 631 |
| **The shell** `apps/studio` | 8 | 627 |
| **Bring in** `packages/tool-bring-in` | 5 | 504 |
| **Table** `packages/object-table` | 8 | 502 |
| **A grid** `packages/layout-grid` | 7 | 497 |
| **Formulas** `packages/ground-formulas` | 7 | 417 |
| **What runs at the web address** `apps/host` | 5 | 357 |
| **Data source** `packages/process-data-source` | 7 | 338 |
| **Undo and versions** `packages/tool-undo` | 7 | 332 |
| **Media** `packages/object-media` | 6 | 329 |
| **Who may see and change** `packages/ground-access` | 7 | 307 |
| **Typography** `packages/object-typography` | 4 | 302 |
| **Text** `packages/object-text` | 5 | 247 |
| **Working together** `packages/tool-together` | 4 | 226 |
| **The reader of a downloaded file** `apps/viewer` | 3 | 187 |
| **Chart: the living blocks** `packages/object-chart-blocks` | 1 | 140 |
| **Running by itself** `packages/ground-jobs` | 1 | 106 |
| **One door for every action** `packages/ground-door` | 2 | 88 |
| **A place in a host product** `packages/ground-host` | 1 | 17 |

## Five large scripts are each one piece cut into files

Their files are joined into one script when the page is built, and they share hidden names. No file of them can move alone.

| Today | Folder | Files | Lines | Parts inside | Mostly |
|---|---|---|---|---|---|
| **The shell** | `templates/shell/` | 21 | 15,434 | 19 | The shell, Data source, Presentation, Words and the look |
| **The editing screen** | `templates/editor/` | 54 | 14,616 | 30 | Steps and motion, The workbench and the hands, Chart: what every chart shares, Text |
| **The canvas** | `templates/canvas/` | 18 | 9,375 | 22 | Shape, Steps and motion, A free page, Values and their cleaners |
| **The show** | `templates/present/` | 14 | 4,153 | 6 | Presenting, Hand on, Words and the look |
| **The chart engine** | `templates/views/lib/widgets/` | 51 | 13,038 | 20 | Chart: what every chart shares, Chart: its forms, Dashboard, Counting and data rules |

## The knots to open first

### The table's rules, the formula engine and the file reader ask each other

The first two also stand inside the slides' canvas and take their limits from it, so the ground leans on a layout. Where those limits live must be decided before any of the three can move.

### The rules of a data source are called by the ground

The file of the data source's rules is the process's, yet formulas, versions, unsaved work, the reader and the store all call it. Its pure rules have to go down to the ground first.

### The one cleaner of what is kept looks up

It should lie at the bottom, but it asks charts, blocks, steps and motion for their own rules. A strict copy of parts of it stands at the web address and must change with it. Everything ever saved passes through it.

### The editing screen is one trunk

Its 54 pieces share one bundle of state. Opening, saving, Undo, two tabs, themes and dashboards all run through it. It has to be given doors before anything can be taken out.

### Some places know every kind of thing by name

The drawing of a slide, the press-and-drag rule, the panel's table of rows, and the list of what a copy keeps. Many also ask "slide or dashboard?" at each step. Each new kind of thing is a change in all of them.

### The chart engine runs the dashboard from inside

It is one script of 51 pieces. Tabs, steps, saved views, keeping and Undo of a dashboard are run from inside it, so Chart and Dashboard cannot be parted by moving files alone.

### In the shell, a dashboard and a data source lie in one list and one record

The two processes cannot be parted by moving lines. Beside it, all keeping in the app passes through the file of a person's slides.

### The show holds presenting, printing and downloading together

Fourteen pieces in one script with shared names. Presenting and handing on can only be parted once those names are.

### A downloaded file copies the app's scripts by their names

Moving or renaming any of those scripts changes every downloaded file. The file's own reader also draws most charts and adds up a second time.

### The company's settings script is two files in one

The company's names, colours and look, and the reader of a presentation file's slides, which is most of it.

### The two stylesheets dress nearly every part

Later rules correct earlier ones, so their order matters. Whole blocks stand word for word in both.

### Several lists name every file and its order

The page's recipe, the lists of parts, the list of what a downloaded page carries. Any file moved touches these.

## Files the reading placed elsewhere

| File | Labelled before | After the reading | Why |
|---|---|---|---|
| `templates/cells.js` | Counting and data rules | **The sheet's own rules** | Holding and changing a sheet is most of it and is more than counting; no part is named for it. |
| `templates/shell/documents.js` | The shell | **Data source** | Mostly one process. |
| `templates/brand.js` | Words and the look | **Reading a file** | About 1,250 of 1,797 lines read presentation files; the settings, words, colours and look are the small rest: ground-words. |
| `templates/views/lib/widgets/kpi.js` | Chart: what every chart shares | **Dashboard** | Goals, forecast, what changed take 140 lines, counting and drawing mixed. Most is the dashboard. |
| `templates/shell/templates.js` | Bring in | **The shell** | Mostly starts things of three processes, so it stands above them; bringing in is a fifth. |
| `templates/canvas/objects.js` | A free page | **Values and their cleaners** | Its heart is the one cleaner; the other half is shapes’ outlines. |
| `templates/canvas/files.js` | Presentation | **Bring in** | Old-form tiles are a third; the larger part reads a file’s shapes into slide things. |
| `templates/views/lib/widgets/reading.js` | Chart: what every chart shares | **Dashboard** | To be split. The profile is already asked of the ground; the board is the dashboard's. |
| `templates/editor/steps.js` | The workbench and the hands | **Steps and motion** | Two thirds are steps and clicks; the last third is the workbench’s and only stands here. |
| `templates/views/lib/widgets/heads.js` | Chart: what every chart shares | **Dashboard** | One chart downloaded by itself is hand on. Most of the rest changes the dashboard's own tiles. |
| `templates/shell/head.js` | The shell | **Parts of the screen** | Only its first 70 lines are the shell's. |
| `templates/canvas/model.js` | A free page | **Values and their cleaners** | Mainly lists of allowed values and their cleaners. |
| `templates/editor/ends.js` | Design theme and templates | **Presentation** | Presentation. Two thirds is a presentation’s slide and pages; only the file of a theme’s page is themes. |
| `templates/shell.html` | The shell | **The page builder** | It draws nothing of the shell: it is the recipe the builder fills in; its first script is ground. |
| `templates/shell/shared.js` | Parts of the screen | **The shell** | Seven subjects; the largest: the assistant. |
| `templates/icons.js` | Shape | **Media** | An icon is a picture-like thing used by slides, tiles, the front page and the app alike, not a kind of shape. |
| `templates/views/lib/widgets/window.js` | Chart: what every chart shares | **Dashboard** | Hardly a chart in it: it holds other things inside a dashboard's tile. |
| `templates/canvas/sheetbook.js` | Table | **Reading a file** | It takes a file’s text in and gives values out, with no screen; the table is only what it hands over. |
| `templates/matter.js` | Appearance | **Chart: its forms** | More than half is ways to draw a chart; height and material are appearance. |
| `engine/host.py` | What runs at the web address | **The page builder** | It does not run at the web address: it puts together what will run there, by calling the build. |
| `templates/newer.js` | Reading a file | **Counting and data rules** | Counting. It reads no file; it compares two tables that are already values. |
| `templates/profile.js` | Reading a file | **Counting and data rules** | It reads no file: it counts over a table that is already values. |
| `templates/shell/watched.js` | Bring in | **Data source** | The rules are templates/watch.js; this part works by the data source's own functions, for no other process. |
| `templates/present/pages.js` | Design theme and templates | **Presenting** | Only the first part draws the main page, cover and closing; most is the show's frame and fit. |
| `templates/quickbar.js` | Table | **Right panel** | By its own words and by reading it knows no table and no sheet: it reads the panel's rows and does what they do. The workbench would be the other home. |
| `templates/editor/hero.js` | The shell | **Design theme and templates** | It is no app of its own. The band is worn by the home and is one section of a design theme; its editing is the theme tool’s, on the workbench. |
| `templates/versions.js` | Undo and versions | **Keeping and sharing** | Nothing here is seen: it is how versions are kept and worked out; the list a person sees is another file. |
| `templates/figart.js` | Chart: the living blocks | **Chart: its forms** | A form of chart. One more way a chart's own figures are drawn, kept on the chart, not a living block. |
| `templates/filters.js` | Filter | **Counting and data rules** | No screen, page or clock: values in, values out; a sheet, a page, a slide and a file all ask it. |
| `templates/sketch.js` | Shape | **Reading a file** | Neither Shape nor bring in: strokes in, readings out, no screen; it names charts, a table and a text as well as shapes. |
| `templates/views/lib/widgets/cards.js` | Chart: what every chart shares | **Right panel** | It covers texts, pictures, tables, shapes and themes, not only charts: it is the panel's table of contents. |
| `templates/views/lib/widgets/axes.js` | Chart: its forms | **Chart: what every chart shares** | The larger half is shared by several forms; only the last stretch is one form. |
| `templates/dive.js` | Dashboard | **Presenting** | A tool any chart can use, on a slide as on a dashboard; the place lends its charts. Presenting is the nearest tool, though it is also used while reading. |
| `templates/tilecopy.js` | The workbench and the hands | **Dashboard** | It speaks only of dashboards, their data sources, tabs and tiles; the workbench merely calls it. |
| `templates/glass.js` | Presenting | **Chart: what every chart shares** | It works while reading as well as presenting, always over a chart, drawing that chart a second time. |
| `engine/ingest/borders.py` | Reading a file | **The page builder** | No double of the page's reader: it prepares a drawing the app ships with, once, and reads nobody's figures. |
| `templates/tguide.js` | Table | **Right panel** | It holds no rule of a table: it opens, lists and searches the cards of a panel; only its short list of what fits which choice speaks of tables. |
| `templates/anywhere.js` | Chart: what every chart shares | **Hand on** | Neither. It hands a chart out to a web page; writing and reading the address is a rule of links, the chart itself is drawn by the engine. |
| `templates/editor/dashtable.js` | Table | **The workbench and the hands** | Named after tables, but it serves every kind of thing; it is the hand that takes one up. |
| `templates/canvas/wordsin.js` | Text | **Reading a file** | Text in, values out, no screen. |
| `templates/views/lib/widgets/goal.js` | Chart: its forms | **Chart: what every chart shares** | Its own comment and the engine use the rule for several forms, not one. |
| `templates/deckappears.js` | Reading a file | **Bring in** | Bring in. It reads no file: it takes what was read and lays it onto a finished slide, asking the slide for its limits and its groups of points. |
| `templates/endless.js` | Steps and motion | **One door for every action** | Knows no step and no surface: it is a watcher over the whole page. No ground part is named for drawing or motion; screen care fits only loosely. |
| `templates/editor/sketch.js` | Shape | **The workbench and the hands** | Not Shape (it makes six kinds of thing) and not bring in (nothing comes from outside): a drawing tool of the workbench. |
| `templates/views/lib/widgets/sviews.js` | Dashboard | **Filter** | Pure rules used by dashboards, slides and a data source's page alike, so no one process may own them; the nearest tool is the filter. |
| `templates/deckcharts.js` | Reading a file | **Bring in** | Bring in. The file is already read; this chooses one of the app's chart forms and writes a chart's description, asking the maps whether names are countries. |
| `templates/views/lib/widgets/markmenu.js` | Chart: what every chart shares | **The workbench and the hands** | What a mark offers is the chart's; the click, the hold and the menu work on any tile and know the editing screen. |
| `templates/board.js` | Controller | **Counting and data rules** | Neither. No drawing at all: values in, values out; the chart engine draws the board. |
| `templates/pictures.js` | Media | **Reading a file** | A file in, values out; things and tools of every kind use it, so it must lie below them. |
| `templates/present/paging.js` | Hand on | **Presenting** | It is the show's own movement; only the cutting (22-30) is also asked when printing or writing a file. |
| `templates/remark.js` | Steps and motion | **Counting and data rules** | Not Find (nothing is looked for by a person). The finding is counting with a sentence; only making the steps is Steps. |
| `templates/stickers.js` | Controller | **Chart: what every chart shares** | Neither. A sticker is a named setting of a chart's own options; it draws nothing and works nothing out. |
| `templates/sheettabs.js` | Data source | **Parts of the screen** | It knows nothing of a data source by its own words and reading: it is a plain row of tabs any sheet or place could use. |
| `engine/ingest/worldmap.py` | Reading a file | **The page builder** | No double of the page's reader: it prepares a drawing the app ships with and reads nobody's figures. |
| `templates/sendto.js` | The workbench and the hands | **Hand on** | Sending a thing on to another document; no hand on the page is in it. |
| `templates/chapters.js` | Chart: what every chart shares | **Links between documents** | A link between documents. The first half works out the view; the second half goes there and shows Back, which no ground may do. |
| `templates/scrolly.js` | Presenting | **Steps and motion** | It chooses steps and drives motion, and never runs while something is presented. |
| `templates/shell/basket.js` | The workbench and the hands | **The shell** | It makes a dashboard and a presentation alike, so it uses two processes; only the shell may do that, and it works while reading, not editing. |
| `templates/handle.js` | Controller | **Counting and data rules** | No handle is drawn here: only sums and cleaners, asked by the chart drawings. |
| `templates/scenes.js` | Steps and motion | **Controller** | A scene is values kept on a controller and names controllers alone; no step is in it. |
| `templates/shell/rail.js` | The shell | **The workbench and the hands** | Its subject is the editing screen's own row of tools, drawn by that screen; the shell only gives it a place on the bar. |
| `templates/wired.js` | Controller | **Formulas** | Pure sums: it is handed the formula reader and gives back values; nothing of a controller is drawn here. |
| `templates/views/lib/widgets/times.js` | Counting and data rules | **Chart: what every chart shares** | The periods themselves are counted elsewhere; this teaches the chart engine to use them and changes the engine's own tables of fields. |
| `templates/shell/versions.js` | Undo and versions | **Data source** | The rules and the window are other files (tool-undo); this one is only what a data source answers, tab by tab, by the source's own names. |
| `templates/canvas/headfit.js` | Text | **A free page** | It reads the title’s and subtitle’s places on a slide and what stands near them, so it is a rule of the slide more than of any text. |
| `templates/views/lib/widgets/svpanel.js` | Dashboard | **Filter** | The place hands it everything; a dashboard, a slide and a data source's sheet open the same panel. |
| `engine/exact.py` | How a figure and a date are written | **Counting and data rules** | A double of the page's exact decimals; three of its four rules add up, only the last rounds a figure for writing. |
| `templates/views/lib/widgets/beside.js` | Chart: its forms | **Chart: what every chart shares** | It serves five forms and the legend of all of them; only the bars are drawn here. |
| `templates/views/lib/widgets/ways.js` | Counting and data rules | **Chart: what every chart shares** | The sums are in the ground already; this makes the engine's measures out of them and says why a choice does not fit a form. |
| `templates/leftas.js` | Dashboard | **Keeping and sharing** | It only keeps and gives back one value per dashboard; what to do with it is decided on the page. |
| `templates/editor/figart.js` | Chart: the living blocks | **Chart: its forms** | These are ways a chart is drawn, not living blocks. |
| `templates/stack.js` | Chart: its forms | **Counting and data rules** | Pure sums with no screen in them; it could as well stay beside the forms that ask it. |
| `templates/oldlinks.js` | Links between documents | **Presentation** | It points at nothing and follows no link: it is a one-time repair of the texts of old slides and knows their columns and paragraphs. |
| `templates/howmade.js` | Counting and data rules | **Table** | The table that shows it. It counts nothing; it decides a word and draws it beside a total. |
| `templates/editor/timeplay.js` | Controller | **Chart: what every chart shares** | It is a value of a chart, drawn by the chart; no controller stands on the page. |
| `templates/linkcard.js` | Dashboard | **Working together** | It hands a view to someone else, which is sharing; only asking what shows is the dashboard's. |
| `templates/stamp.js` | Chart: what every chart shares | **How a figure and a date are written** | The larger half is how a date is written; a small half draws the line. |
| `templates/fileplay.js` | Hand on | **Counting and data rules** | It is one small sum, asked by a downloaded page and by a living block alike; nothing in it is about a file. |

## The same thing written twice

The readers saw only their own lot, so there are more.

| File | What is written again, and where |
|---|---|
| `engine/build/gallery.py` | templates/gallery.js: the cleaner of a template, rule for rule in another language. |
| `engine/build/roles.py` | functions/api/store.js, functions/api/assist.js: who is an editor. |
| `engine/company.py` | brand.js, core.js, filelook.js, drive.js, workspace.js, shell.html, canvas/slides.js, functions/api/store.js |
| `engine/exact.py` | templates/exact.js: the same rule in another language. |
| `engine/geo.py` | The same projection is written in templates/views/lib/widgets/forms.js, blocks.js, viewer.js and helpview.js. |
| `engine/ingest/chargeback.py` | templates/ingest.js: the same reader, to be changed together. |
| `engine/ingest/chr.py` | templates/ingest.js: the same reader, function by function. |
| `engine/ingest/incidents.py` | templates/ingest.js: the same reader. |
| `engine/ingest/projectplan.py` | templates/ingest.js: the same reader, function by function. |
| `engine/ingest/resources.py` | templates/ingest.js: the same reader, function by function. |
| `engine/ingest/table.py` | templates/ingest.js: files, columns, figures, months, currencies, number formats of a workbook. |
| `engine/report.py` | How amounts are shortened (M, k) is written here on its own. |
| `engine/theme.py` | templates/canvas: the cleaner of slides; colour reading also in engine/company.py |
| `functions/api/assist.js` | functions/api/store.js: who is asking, and who is an editor. |
| `functions/api/store.js` | brand.js, filelook.js, core.js, dlook.js, canvas/*, icons.js (copies by hand); assist.js: who asks |
| `templates/assist.js` | engine/build/gallery.py and assistant.json list the same chart forms and kinds of part by hand. |
| `templates/assistant.json` | templates/assist.js: the lists of chart forms and kinds of part. |
| `templates/blocks.js` | widgets/inserts.js: the list of kinds; widgets/forms.js, viewer.js, engine/geo.py: map projection |
| `templates/board.js` | The small text cleaner is written again in stickers.js, anywhere.js, dive.js and more. |
| `templates/brand.js` | Settings rules: engine/company.py; drawing cleaner: functions/api/store.js; unpacking: templates/ingest.js |
| `templates/canvas/forms.js` | Within itself: a path of an outline is read three times (128-169, 380-416, 586-631) and the arc sums twice (155-163, 367-378). |
| `templates/canvas/model.js` | functions/api/store.js: strict copy of the theme cleaner |
| `templates/canvas/objects.js` | functions/api/store.js: strict copy |
| `templates/canvas/ownforms.js` | canvas/forms.js: another reader of a path (152-166 here); arcs by curves again (146-150) |
| `templates/canvas/slides.js` | engine/company.py: readable words on a colour |
| `templates/cells.js` | templates/ingest.js reads a figure by its own copy |
| `templates/chapters.js` | Its filter cleaner (line 23) is a stand-in for the one in views/lib/widgets/sviews.js. |
| `templates/chartcards.js` | Same job as templates/pivotcards.js for the pivot. |
| `templates/chipf.js` | views/lib/widgets/dctl.js is the same for a dashboard. |
| `templates/core.js` | By its own comments the switches' cleaner is also in engine/company.py and functions/api/store.js, the theme sections' cleaner in functions/api/store.js |
| `templates/deckfile.js` | Writing boxes in the same format also stands in present/shapes.js |
| `templates/drive.js` | engine/company.py cleans the same drive settings for the build |
| `templates/editor/blocks.js` | A menu row built by hand five times here, and again in editor/appear |
| `templates/editor/dashpanel.js` | The slide’s panel (editor/panel, editor/pane) answers the same keys |
| `templates/editor/forks.js` | Its menu of figures repeats the one in editor/figin |
| `templates/editor/thennow.js` | editor/timeplay has the same card, switch and menu. |
| `templates/editor/timeplay.js` | editor/thennow has the same card, switch and menu. |
| `templates/fcard.js` | The folding of capitals and accents for a search is also in fhow.js; the drawings of Sum, Largest, Smallest are also in tcards.js. |
| `templates/fhow.js` | The list of every function by name stands here twice (by group, by parts), and again in fpicks.js twice. |
| `templates/fieldboxes.js` | The app’s one drag to reorder is another file; this has a drag of its own. |
| `templates/filelook.js` | functions/api/store.js holds the logo's rule word for word (compared: only the indent differs); engine/company.py the foot's cleaner |
| `templates/fillfns.js` | Grouping and totals across are also worked out in pivot.js; the straight line through figures also in morefns.js, for one column. |
| `templates/filters.js` | Its calendar arithmetic is done again, the other way, in filterways.js. |
| `templates/filterways.js` | A day's number made a date (line 66) beside filters.js. |
| `templates/gallery.js` | engine/build/gallery.py holds the same cleaner |
| `templates/handle.js` | The limits of a what-if stand here and in views/lib/widgets/dctl.js. |
| `templates/helpview.js` | The map's formula of templates/views/lib/widgets/forms.js, and by hand the look of nearly every screen of the app. |
| `templates/ideabox.js` | The list places itself and shuts itself by its own code, though templates/menu.js and away.js do both for all. |
| `templates/ingest.js` | Figures and days: templates/cells.js; the reading: engine/ingest/table.py |
| `templates/judge.js` | templates/periods.js and core.js hold the same day arithmetic |
| `templates/linkcard.js` | Copying to the clipboard with its fallback is also in templates/anywhere.js. |
| `templates/morefns.js` | The straight line through two columns is also in fillfns.js. |
| `templates/notice.js` | Its calendar (days in a month, day of the week) stands beside that of filters.js. |
| `templates/oldlinks.js` | By its own comment the measures and wording follow the carry in templates/canvas/files.js |
| `templates/pasteany.js` | templates/ingest.js reads a cell as a number and splits a pasted table by its own rules too |
| `templates/periods.js` | templates/core.js and judge.js hold the same count of days from a date |
| `templates/pictures.js` | canvas/files 198-212 reads a picture’s size from its bytes itself |
| `templates/pivotcards.js` | The same job as templates/chartcards.js for every other chart: rows, part in hand and sentence are written twice. |
| `templates/present/export.js` | The zip's checksum is also in templates/livecode.js |
| `templates/present/mode.js` | The app's own steps are animated in templates/canvas/guides.js by other frames |
| `templates/present/words.js` | templates/shell/languages.js holds the rest of the dictionary |
| `templates/register.json` | Many abilities stand twice, for slides and dashboards (369-472) |
| `templates/sendto.js` | Tilecopy also says what lands on another dashboard |
| `templates/shapeart.js` | A text’s words are drawn in canvas/renderer |
| `templates/shell.css` | Menu, rail, window, field, card, canvas: styles/portal.css |
| `templates/shell.html` | engine/build/slice.py: the list of a file's parts; engine/company.py: signs and words. |
| `templates/shell/languages.js` | sourceout.js and sourcepaper.js carry their own sentences; about 30 English texts stand twice in this list |
| `templates/shell/mine.js` | The short sign of a text (148) is also in shell/shared.js and four other files |
| `templates/shell/shared.js` | The store's answers follow functions/api/store.js |
| `templates/shell/speak.js` | Month names in other languages are also in the reading and figure files |
| `templates/shell/themes.js` | The shared list is also in functions/api/store.js |
| `templates/shell/watched.js` | Reading and joining a newer file follows the same steps as an upload by hand in shell/documents.js |
| `templates/stamp.js` | The names of the months are listed again in filterways.js, thennow.js and timeplay.js. |
| `templates/styles/portal.css` | Menu, rail, window, field, card, canvas: shell.css |
| `templates/thennow.js` | Its month names and month list are the same as in templates/timeplay.js. |
| `templates/tilecopy.js` | Sendto also says what lands on another dashboard |
| `templates/timebar.js` | The small play bar under a single chart is drawn a second time in templates/timeplay.js. |
| `templates/timeplay.js` | Month names and lists as in thennow.js; a second play bar beside timebar.js. |
| `templates/viewer.js` | Draws most chart forms and adds up again beside views/lib/widgets |
| `templates/views/home.js` | Slide arrows: views/lib/slide.js too. |
| `templates/views/lib/kpihost.js` | templates/viewer.js: counting under filters |
| `templates/views/lib/slide.js` | Slide arrows: views/home.js too. |
| `templates/views/lib/widgets/axes.js` | Combined repeats much of what coldraw.js does for columns with a line. |
| `templates/views/lib/widgets/coldraw.js` | axes.js draws columns with lines a second time for Combined. |
| `templates/views/lib/widgets/dctl.js` | templates/chipf.js does the slide's half of driving. |
| `templates/views/lib/widgets/dlook.js` | Its comment says the cleaners of the theme's two sections stand again in functions/api/store.js, to be changed together. |
| `templates/views/lib/widgets/goal.js` | The breaks of a line at an empty month (line 104) are written again; coldraw.js has the same. |
| `templates/views/lib/widgets/hand.js` | several.js moves several tiles the same way. |
| `templates/views/lib/widgets/headdraw.js` | The small makers of an element and an icon stand in it twice. |
| `templates/views/lib/widgets/options.js` | What a form can do is listed also in model.js and templates/stand.js. |
| `templates/views/lib/widgets/several.js` | hand.js drags one tile; this does it for several. |
| `templates/views/lib/widgets/sviews.js` | templates/sheetviews.js keeps the views of a data source's sheet beside this. |
| `templates/views/lib/widgets/ways.js` | The pivot has the same ways for its own values. |
| `templates/watch.js` | Writing a day and hour by hand with English month names also stands in templates/drive.js and shell/archive.js |
| `templates/working.js` | Writing a count with separators by language (line 21) is done apart from the one way figures are written. |

## What looks up

### Files of the ground that use something above the ground (27)

| File | Its part | What it uses |
|---|---|---|
| `templates/cells.js` | The sheet's own rules | A free page, Table, Chart: what every chart shares, Dashboard, Data source, Filter, The shell |
| `templates/canvas/objects.js` | Values and their cleaners | Chart: what every chart shares, Chart: the living blocks, Steps and motion, Hand on |
| `templates/viewlink.js` | Links between documents | Filter, Chart: what every chart shares, Parts of the screen, The shell |
| `templates/chapters.js` | Links between documents | The shell, Presenting, Dashboard |
| `templates/names.js` | Counting and data rules | Filter, Chart: what every chart shares, Data source |
| `templates/shell/mine.js` | Keeping and sharing | Dashboard, Data source, The shell |
| `templates/brand.js` | Reading a file | A free page, Hand on |
| `templates/canvas/model.js` | Values and their cleaners | Text, Dashboard |
| `templates/deckread.js` | Reading a file | A free page, Media |
| `templates/ingest.js` | Reading a file | Data source, Dashboard |
| `templates/judge.js` | Counting and data rules | Data source, Find, ideas and help |
| `templates/newer.js` | Counting and data rules | Data source, The shell |
| `templates/register.js` | The switchboard | Steps and motion, Shape |
| `templates/versions.js` | Keeping and sharing | Data source, Undo and versions |
| `templates/fhow.js` | Formulas | The shell |
| `templates/fpicks.js` | Formulas | Data source |
| `templates/fwords.js` | Words and the look | The shell |
| `templates/masters.js` | Counting and data rules | Data source |
| `templates/morefns.js` | Formulas | A free page |
| `templates/present/words.js` | Words and the look | The shell |
| `templates/profile.js` | Counting and data rules | Data source |
| `templates/remark.js` | Counting and data rules | Steps and motion |
| `templates/shell/languages.js` | Words and the look | The shell |
| `templates/shell/speak.js` | Words and the look | The shell |
| `templates/unsaved.js` | Keeping and sharing | Data source |
| `templates/views/lib/widgets/order.js` | Counting and data rules | Chart: what every chart shares |
| `templates/workspace.js` | Keeping and sharing | The shell |

### A process that uses another process (4)

| File | Its part | What it uses |
|---|---|---|
| `templates/sheetface.js` | Data source | Dashboard |
| `templates/sheetviews.js` | Data source | Dashboard |
| `templates/shell/documents.js` | Data source | Dashboard, Presentation |
| `templates/views/sheet.js` | Dashboard | Data source |

## Built, but not in use

Three sets of rules are finished and wait for their screen. They move as they are.

| File | What it is |
|---|---|
| `templates/newer.js` | What changed since the last file |
| `templates/masters.js` | Names written differently, matched to one list |
| `templates/judge.js` | Business rules on a data source |

These seem to serve nothing any more. Whether each is moved or left behind is the owner's decision.

| File | What the reading found |
|---|---|
| `templates/oldlinks.js` | A one-time repair of slides made until 11 December 2026. |
| `engine/ingest/leadership.py` | It reads back a page that has left the app; only an old file can be read. |
| `engine/ingest/chr.py, incidents.py, projectplan.py, resources.py` | What they write is put on no page by the build. |
| `templates/ingest.js, lines 970-1534` as read; lines 1039-1513 and 1594-1683 in the copy | Five fixed readers for which the reading found no caller in the app; the checks use them. |
| `engine/pull.py` | Its list of addresses is empty today, so it fetches nothing. |
| `engine/report.py` | Switched off today, with no address to send to. |
| `templates/styles/portal.css, lines 420-693` | Leftovers of pages that were removed. |
| `templates/gallery.js, lines 75-88` | Dashboard templates: none of that kind is made any more. |
| `templates/viewer.js` | Parts of it serve old built-in pages. |

## Faults seen while reading

Seen by reading, not tried in the app.

| File | What was seen |
|---|---|
| `functions/api/assist.js` | With roles set by directory groups, the assistant at the web address takes everyone for an editor. The store beside it has the right rule. |
| `templates/fhow.js` | The help of the function LOG describes its base wrongly: one entry is written twice and the later one wins. |
| `templates/shell.css` | Two names are used twice. One effect: the slide change "Rise" plays the notes' movement. |
| `templates/canvas/renderer.js` | Line 919: a line of code stands behind a comment, so a button role is never set. |
| `templates/editor/screen.js` | Line 249: code stands behind a comment, so the screen's spoken name is not renewed after a rename. |
| `templates/ingest.js` | Line 1903: a name is never declared, so it is shared by the whole page. |
| `templates/sortcard.js` | Two entries of its list of words are empty by a stray comma. |

## Places that were not certain

Decided by the owner on 28 December 2026, in step 4 (decision 47). The rows of `docs/reference/where-every-file-goes.md` say the same.

| File | Placed by the reading | Why it was not certain | Decided |
|---|---|---|---|
| `templates/endless.js` | One door for every action | Knows no step and no surface: it is a watcher over the whole page. No ground part is named for drawing or motion; screen care fits only loosely. | `packages/ground-door` |
| `templates/filelook.js` | Hand on | Four subjects in one file; only the third stretch is about a downloaded page. | `packages/tool-hand-on` |
| `templates/shell.css` | The shell | Split it; about 25 parts, no one owner. Cut: main blocks only. | `apps/studio`, for what is left once every part's block is cut out |
| `templates/shell/archive.js` | The shell | Only the shelf is the shell's. | `apps/studio` |
| `templates/shell/drive.js` | Bring in | More than half of it is keeping the work in a drive, not bringing a file in. | `packages/ground-keeping`, with only choosing a file in the drive as a stretch of `tool-bring-in`: signing in to the drive serves keeping too, and the ground may not ask a tool |
| `templates/shell/shared.js` | The shell | Seven subjects; the largest: the assistant. | `apps/studio` |
| `templates/shell/views.js` | The shell | Four subjects; the last 290 lines write files. | `apps/studio` |
| `templates/styles/portal.css` | Chart: what every chart shares | Split it; charts are only a part. Cut: main blocks only. | `packages/object-chart`, for what is left after the cuts |

## Read again on 28 December 2026

The copy is one day newer than the reading. The 38 files of `templates/` and `engine/` that changed were read again, whole, in step 4; what changed in each stands in `docs/reference/where-every-file-goes.md`, "What is newer than the reading".
The numbers and tables above are those of the reading. What the second reading changes in them:

| File | What is different now |
|---|---|
| `templates/ingest.js` | A new stretch for Values and their cleaners, lines 1514-1593: another table of a sheet counted, and what a person chose on it. It stands in the middle of the five fixed readers that are left behind. The second reader in the page builder has none of the new rules for two tables on a sheet, so the two readers are further apart. |
| `templates/assist.js` | A new stretch for A place in a host product, lines 255-271: the app in Madav's window, speaking through the connector file. A second way of standing in a host, beside the messages. |
| `templates/viewer.js` | Written twice, new: which rows a tile that compares two periods is counted on, beside the new `templates/views/lib/widgets/apiece.js`. |
| `templates/assistant.json` | What an assistant is told now stands in it twice, for one with tools and one without: a rule changed in one is changed in the other by hand. |
| `engine/build/assist.py` | The build now reads a file outside `templates/` and `engine/`: `madav/madav-connector.js`. Without it the build fails. |
| `templates/views/lib/widgets/parts.txt` | The chart engine is joined from 52 parts, not 51: `apiece.js` is new, and the forms, lines, pivots and goals lean on it. |
| `templates/shell/themes.js` | Two stretches of the reading began too early: sharing through the store is lines 517-614, what others may ask is lines 1005-1012. |

Seen while reading again, not tried in the app, and not mended in the move: in `templates/ingest.js` the reader now calls itself while the table it found is kept in one shared name, so an inner call may leave another table for the outer one (line 2606);
and line 3669 calls the workbook's `beside` where the unsaved typing seems to mean its own. Both are for the coordinator to write down as steps for Later, if they hold.

## How the reading was made

### What was done

- All 366 files of the app, the page builder and the web address were read whole, from the first line to the last, by five reading sessions, each a lot of its own.
- For each file the reader wrote what it does, the part it belongs to, the stretches that belong to other parts, what it uses of a higher tier, and what is written twice.
- Size and language of every file were measured by a script.

### What was not done

- The checks in tools/ and tests/ were not read whole. They are listed by their own first words.
- The Help's manual and the sample pages are words and data; they were not read line by line.
- Each reader saw only its own lot, so a twin in another lot can be missing.
- The line numbers of a piece are a reader's estimate, to find the place, not to cut by.
- Nothing was run and nothing was pressed in the app.
- The owner's own files were not opened.


## What was decided about it on 27 December 2026

- The nine things that seem to serve nothing any more are all left behind, not moved.
- The seven faults seen while reading are mended after the move, each as a step of its own.
- Rules that draw nothing live with the tool or thing they are about.
- The sheet's own rules get a part of the ground of their own.
- The eight files whose place a reader was not sure of are read again whole by the step that moves them.
