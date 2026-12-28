# The build, the app and its files: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/build.md`.

## How it fits together

1. **Sources** (`sources/`, later connectors): raw exports as they come from a tool or a person.
2. **Data** (`data/*.json`): one normalized file per section. This is the contract. See `docs/data-contract.md`.
3. **Templates** (`templates/`): the page code, in parts.
   - `shell.html` lists the parts; `shell.css` and `shell/` are the top bar, the router and the history.
   - `workspace.js`: everything a user keeps as one document, and the front page's sections as the user arranged them. See "The workspace".
   - `chooser.js`: the chooser, one component of the app (`PORTAL.chooser`): a window of things to start from, in groups of cards,
     from a description. The slide's chart window and the rows of themes are drawn with it. See "The Templates screen, the one place
     to start" under "Design themes".
   - `sorter.js`: the sorter, one component of the app (`PORTAL.sorter`): a page of tiles drawn small that are opened, chosen, put in
     order and removed, from a description. The page of a presentation's slides and a section's page are drawn with it. See "One
     experience for every presentation" under "Design themes".
   - `ribbon.js`: the format ribbon, one component of the app (`PORTAL.ribbon`). See "The format ribbon" under "Design themes".
   - `icons.js`: the app's one icon picker (`PORTAL.icons`): the package's icons, their drawing rule and the picker's window. See "An
     icon is chosen in the app's one icon picker".
   - `canvas/`: the canvas (`PORTAL.canvas`): one model for a theme's three canvases and a slide of one's own, its cleaner, the
     house's own slides and the rules that read a theme, its renderer, the galleries and shapes' geometry the editing screen, the
     ribbon, the theme's slides and the reader of an uploaded slide share, the one rule that lines boxes up while they are moved or sized (`snap`:
     smart guides, equal spacing, the same size), the one rule that joins a line's ends to the dots of things and brings the
     lines along (`join`), the one rule that says what a table shows (`TSTYLES`, `tlook`: its style in the theme's colours,
     its switches, its cells' own look, colour by value), the rules that read a figure, write it and say what a cell shows
     (`tnum`, `tfmt`, `tsay`: a number format, a total), the two rules on plain words a fill and a sort ask (`series`,
     `order`), the one rule that says what each thing of a slide does while a step is chosen, with what lays it on a drawing
     and makes a drawing's steps live (`step`, `stepShow`, `stepper`), and the one rule that says what shows after a click on a
     thing (`trigger`, with `onOf`: plan step S14c), and the one rule that says lengths in a unit (`unit`, `inUnit`, `ofUnit`: inches,
     centimetres, points; plan step S15b). See "The canvas", "Smart guides and same-size snapping", "Connectors that stay
     joined", "A table's look", "A table's figures, and the extras from a spreadsheet", "Steps on a slide", "Triggers on any
     object" and "The rulers, and lengths in a unit" under "Design themes".
   - `editor/` and `panel.js`: the editing screen (`PORTAL.editor`: a design theme's, and in slide mode a slide's of one's own) and
     its Properties panel built from data (`PORTAL.panel`). See "The editing screen" and "A slide's editing screen" under "Design themes".
   - `assist.js`: the assistant's interface, its entry point and its panel; `assistant.json`: what an assistant is told and its tools. See "A place for Madav.ai".
   - `present/`: the Present button: the organizer (which pages are in the deck, in what order, by drag and drop;
     Select all / Unselect all), the slide list that glides in from the left while presenting (the three lines in the control bar),
     presentation mode (each page as a slide on the default design theme's Main, `PORTAL.canvas.frameOf`) and the presentation export
     (the portal's own package, `PORTAL.deckfile.pkg`). It reads the default design theme from the `sl-data` block, which the page alone
     writes (`theme`, `ends`, `up`: `applyTheme` in `shell/`; `{}` from the build since plan step D2), and presents a theme's
     Preview in its place for a moment (`preview`, the editing screen's).
   - `deckfile.js`: a page as a presentation program shapes and text (`PORTAL.deckfile.draw`), used by the export in `present/`; and the portal's own
     presentation package and a canvas's objects as the presentation format's own shapes (`pkg`, `objects`, one counter of shape ids a slide `ids`:
     every deck: there is no slide template). See "The slides' own package".
   - `views/*.js`: one script per view (`home`, `data` (the Data Factory), `sheet` (a page made from a reader's own file)). (The built-in pages' views, with `views/lib/story.js`, `views/lib/edit.js`, a page edited in place, and `views/lib/explore.js`, left with step CL8.)
   - `views/lib/widgets/`: a page's KPIs as a list its reader can change (`X.board`). See "KPIs a reader arranges".
   - `styles/*.css`: the stylesheets the views use.
4. **Site** (`site/index.html`): all parts + data in one file, written by the build. This is what people open.

`engine/ingest/` turns a source into a data file. `engine/build/portal.py` composes the parts, fills the data
blocks and writes `site/index.html`. A view never reads a source, and an adapter never writes page code.

## Rules (continued)

- **Never hand-edit a data block.** Change `data/` (or the adapter) and run the build.
- **Only real data in pages.** Never invent figures. A section without a source shows an empty state
  that says what will appear. Statuses: Data ready, Needs data. What works carries no label (the owner removed "Live").
- **The app's icon is the company's emblem (or its own icons), written into the manifest itself** (`engine/build/app.py`: data URIs). As separate files behind
  the sign-in the icons did not reach the browser and the installed app showed a letter.
- `site/chargeback-detail.html` is the owner's own stand-alone chargeback page, copied as it is (one back
  link added). It is a separate file and is not part of the published artifact.
- **The portal stays self-contained.** One HTML file, data and photos inside, no network needed (the app's manifest, worker and icons
  beside it are only for installing it from its web address).
  The deck export needs no network either (the portal's own package is written in the page). (The one exception, the
  leadership chart's own presentation export, which loaded a library from the network on click, left with that page in step CL8.)
- **Installable as an app, "Madav Studio"** (its name in `portal.config.json`, "app"). The repository is private, in the organization `DTCKit`
  (`DTCKit/DTCKit`), and the app is served by Cloudflare Pages from the `site` folder of `main` at `https://dtckit.pages.dev`,
  behind Cloudflare Access: only the email addresses the owner lists can open it (the owner chose this over a public GitHub
  Pages site). The build writes `site/manifest.webmanifest`, `site/sw.js` (the installed app opens without a network) and the icons
  from `assets/app/` (`engine/build/app.py`; the name is in `portal.config.json`, "app"). The manifest link carries
  `crossorigin="use-credentials"`, without which a browser cannot fetch it behind the sign-in and offers no install. Settings offers
  "Install" when the browser can. The links stand outside the `<!--page-->` markers: the Claude artifact and downloaded pages do not
  carry them and cannot be installed. The served app is whatever is on `main`.
- **No job runs by itself since 23 December 2026** (the owner: "Yes, switch off the two scheduled GitHub jobs"): the refresh (every night before) and the email report (Mondays before) are started by hand, `workflow_dispatch` alone; where a line below says "once a night" or "Mondays", it is by hand now. A schedule comes back with a connected tool, on the owner's word.
- **The figures in short, by email, on a schedule** (the owner chose "scheduled email report"; `engine/report.py`, `report.json`,
  `python3 -m engine report [--send]`, `.github/workflows/email-report.yml`: Mondays, or by hand). The email holds sentences of fixed patterns (no model; the
  Executive summary's "In short", `views/executive.js`, which shared them, left with step CL8) and four
  figures, as text and as HTML, with a link to the app; totals only, never a line of detail. `report.json` says who gets it, from whom
  and through which mail server; **the server's user and password are only ever the NAMES of two secrets of the repository**
  (`MAIL_USER`, `MAIL_PASSWORD`), a value in their place is refused, and the password goes over a closed line only. Until the owner
  sets `"enabled": true`, an address, a sender and a mail server, the job says so and sends nothing. Without `--send` the report is
  only printed. `tests/test_report.py` sends to a stand-in server.
- **Earlier months: a snapshot of the portal per month** (the owner chose "scheduled snapshot"; `engine/snapshot.py`,
  `python3 -m engine snapshot`). The refresh job runs it after every build, once a night: the built portal is kept as one file,
  `site/snapshots/<year>-<month>.html`, **named after the latest month charged in the data, never after today's date**. While that
  month is the latest its snapshot is written again, so it ends as the portal stood when the month closed; an earlier month's is
  never touched again. `site/snapshots/index.json` lists them. In the app, Settings shows "Earlier months" (read from the web
  address only: not in the artifact, not in a downloaded file); a snapshot opens in the same tab as a file of its own, like the
  stand-alone chargeback page: its bar says "Snapshot · October 2026" with "Back to today", and it is a file (`data-file`,
  `data-snapshot`): nothing to upload, arrange or install. No model in the loop. A snapshot is about 5 MB; they are committed.
- **Keep the `<!--page-->` markers** in `shell.html`. The artifact step and "Download HTML" depend on them.
- **The five largest scripts are folders of parts** (step RS7 of `docs/plan-restructure.md`, 13 December 2026: "the five largest scripts... each
  become a folder of parts by area... put back together by ONE rule in a fixed order... so that the built site/index.html is byte for byte the
  same before and after"). `templates/shell.js`, `editor.js`, `canvas.js`, `present.js` and `views/lib/widgets.js` are the folders
  `templates/shell/`, `editor/`, `canvas/`, `present/` and `views/lib/widgets/`: each part a few hundred to two thousand lines of one area, cut
  between lines at the comment headings the file already had, the code moved and not changed. The one list of the page's scripts,
  `templates/scripts.json`, names a script's parts in their order, each with what it holds; the folder's `parts.txt` is made from it. **One rule joins them**, `engine/parts.py` `read`: the parts'
  text as it is, nothing added and nothing taken. Every reader goes through it: the build (`engine/build/portal.py`, which still names each
  script in `shell.html` as `shell.js`), the tests (`parts.read("canvas.js")`) and the Node checks (`python3 -m engine.parts canvas.js`, or the
  interpreter named by `PYTHON`); never a second way of joining. A new part is a file of its folder and a row of
  `templates/scripts.json`, then `python3 -m engine.scripts --write`; `parts.txt` is never changed by hand.
  `tests/test_parts.py` holds that each list names every part once, that no script stands both as a file and as a folder, that the join is what
  the page carries and that no check under `tools/` opens one of the old files.
- **One list names every script of the page** (step 9 of the move into Madav-Studio): `templates/scripts.json`, a row a file: which script of the page or
  which joined script it is a part of, at which place, and whether a downloaded file carries it. `engine/scripts.py` makes the rest from it: the
  five `parts.txt`, the `/*@include*/` lines of the scripts in `shell.html` (`viewer-src` too) and the four tuples of `engine/build/slice.py`.
  After a change of the list: `python3 -m engine.scripts --write`. The build stops where the list, the files and what is made from it do not agree.
  A new script of the page gets its tag in `shell.html` by hand as well. What else is still named by hand stands in the list, with its reason.

## The offline copy never keeps a signed-in person's answers (plan step PF0, 18 December 2026; the deep review's S9)
The worker the build writes (`WORKER` in `engine/build/app.py`, `site/sw.js`) kept every answer of the app's own address and gave a
kept answer back for any question of the same path. Since this step: what the shared store and the assistant answer (`/api/`) and what
the sign-in says (`/cdn-cgi/`) go to the network alone, never kept and never answered from the copy; a kept answer is given only for
the very question it answered; the page is the fallback of a page alone (a file that is not there gets no answer, never the page).
A new build is a new copy, so what an older worker kept goes with it. `tools/check-offline.mjs` runs the worker against a stand-in
browser; `tests/test_doors.py` starts it. Left for a later step: clearing the copy at sign-out.
- **A part of values is written without its indentation (plan step OL-3c; decision 2910)**. The owner (observation 257): no step makes the app slower or larger than the baseline. The built page carried the Help's manual and the register as they are written for people, indented, a value a line: about 250 kB of spaces and line breaks inside two scripts. `engine/build/lean.py` `data` writes a `.json` part as the same values with no indentation and no line breaks (`json.dumps`, `separators=(",", ":")`, `ensure_ascii=False`; key order kept; standard library; the same on every system), as `js` and `css` already take out comments, indentation and empty lines; `engine/build/portal.py` asks it for every `.json` part. The files in `templates/` stay as they are written. Compiled script 6,589 kB before, 6,355 kB after with step OL-3c in it (ceiling 6,600).

## The page's headers, and the offline copy at sign-out (step SEC, 19 December 2026; the deep review's S9, S10)
- **`site/_headers`** is written by the build (`headers()` in `engine/build/app.py`) and read by the host for the static files: no file
  read as another kind (`nosniff`), the referrer as the origin alone to other sites, and a policy enforced on what can break nothing seen
  here: `object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'` with the assistant's hosts of the company's
  settings. The script rule (`script-src 'self' 'unsafe-inline' https: blob:`, no eval) was reported only (`Content-Security-Policy-Report-Only`)
  until the owner had tried the drive's sign-in and picker and the leadership chart's presentation download at the address;
  **enforced since 19 December 2026** (the owner: both worked, no policy line in the console; `ENFORCE_SCRIPTS = True`). The functions set their own headers.
- **No eval at the address**: no script of the app or of a downloaded file runs text through `eval` (step PF10 deleted the file's
  runner `PORTAL.run` and the scrambling; the owner's Q3, "Shrink, no eval"). (The presentation library the leadership chart loaded, with its pinned version
  and its integrity value, left with that page in step CL8.) The drive provider's two scripts cannot be pinned (the
  provider serves them unversioned) and are listed for the owner.
- **The offline copy is cleared at sign-out** (the line above, "Left for a later step", is closed): the worker clears every cache of the
  app's own when the sign-in's address for leaving passes (`/cdn-cgi/access/logout`), and the page clears it when another person signs
  in on the same computer (`signedAs` in `templates/shell/shared.js`: a hash of the address kept, never the address).
  `tools/check-offline.mjs` holds both.

## The page at the web address with its scripts as files of their own (plan step PF6, 19 December 2026; the deep review's D5, P9, P15; decisions 4390 to 4396)
- **The owner's choice (Q4, part 7)**: "Separate at web address": at the web address the app's scripts are files of their own beside
  the page (faster repeat visits); downloads and the published artifact stay one file.
- **One file made, taken apart for the address alone**: the build makes the portal as one file (`portal.render`) as before;
  `engine/build/split.py` `split` writes each script of it that runs (an id, no type, but `boot`) into `site/js/<id>.<hash>.js`, named
  after its own text, and leaves `<script id="<id>" src="js/…"></script>` in its place and order. `whole` puts them back, byte for byte
  the one file (`tests/test_split.py`); a script file of an earlier build is removed. The artifact, a snapshot, another company's page
  (`--company`) and every download stay the one file.
- **Same order, same semantics**: the scripts run where they stood. Only the four after the script that draws the first screen
  (`shell-app`: `shell-deckfile`, `shell-present`, `shell-panel`, `shell-editor`), which ran after it already, wait until the page is
  read (`defer`), so they no longer share the line with what the home needs.
- **A script's own text through one function**: `PORTAL.code(id)` (`boot` in `templates/shell.html`) gives a script's text written in the
  page or, at the address, read once from its file (the browser's store); the whole portal downloaded (`portalHtml`), a dashboard's
  playing slice (`sliceSrc`) and the reader's worker (`templates/ingest.js`) ask it, never `textContent` of a script.
- **The browser keeps the files**: `site/_headers` gives `/js/*` `Cache-Control: private, max-age=31536000, immutable` (a name never
  holds anything else); the offline copy keeps them at install and answers them first with no network (`fixed` in the worker), and keeps
  the page once, under one key (`./`; it was asked for twice).
- **The checks read the one file**: a check that reads or serves `site/index.html` reads it with its files put back
  (`split.built()` in Python, `tools/whole.js` in Node); `tools/check-split.mjs` serves `site/` as the host does and holds the split
  page in a browser (every script from its file, `PORTAL.code`, the portal downloaded as one file, a second visit's scripts from the
  copy, the app without a network). The page's sizes are budgets on counts (`tools/perf/budgets.json` "page").
- **Measured** (`tools/perf/load.js`; `H2=1 node tools/perf/serve.js` serves over HTTP/2 as the host does): see `docs/briefs/PF6-build.md`.

## What the first screen does not need stands after the shell (plan step PF6b, 19 December 2026; the deep review's D5, second half; decisions 4500 to 4504)
- **After the shell** (4501): the Help's book (`shell-help`; until step CL8 also the chargeback lines, `cb-data`, and the leadership block, `lt-data`) stands
  after `shell-app` in `templates/shell.html`, in the one file and at the web address alike; at the address the Help then waits (`defer`)
  like the scripts after the shell. A block the shell reads before its first route stays before it.
- **One function says when they have come** (4502): `PORTAL.late()` (`boot`) is a promise kept once the element after the last block of
  its list stands, or the page is read; the list is exactly the blocks after the shell, in their order (`tests/test_split.py`). The
  shell's first route (`begin`) waits for it; nothing reads those blocks
  before it is kept.
- **The Help offered from the start** (4503): F1, "?" and Settings' How to asked before its file has run open the manual at DOMContentLoaded
  (its button on the bar and `CAN.help`, which stood while the page was still arriving, were deleted with the ? by step CS1, observation 401)
  (`helpComing` in `templates/shell/archive.js`); `tools/check-split.mjs` holds the keys and a Help asked before its file arrives.
- **Held by budgets** (4504): `tools/perf/budgets.json` "page": before the shell at most 8,300 KB (was 13,600), the waiting scripts at
  least 3,400 KB and the page's text after the shell at least 2,900 KB (`afterAppPageKBMin`). Measured: `docs/briefs/PF6b-build.md`.

## The map's land and the icons after the shell (plan step PF12, 19 December 2026; decision 4617)
- **After the shell** (4617): the map's land (`wm-data` since step FX6) and the icons (`ic-data`) stand after `shell-app`; `PORTAL.late()`'s list in `boot` names them (`["wm-data", "ic-data"]` since step CL8, when the built-in pages' `fo-data`, `cb-data` and `lt-data` left; equal to the blocks after the shell, `tests/test_split.py`). Their readers wait: `PORTAL.icons.ready()` asked before the block has arrived waits for `PORTAL.late()`; the map's land (since step FX6 `PORTAL.land`) is not kept as missing while the page is still arriving. The front page's data (`fp-data`) stays before the shell: the shell reads it while it starts (a theme's logo, and in a downloaded file its decks, slides, notes and actions).
- **Budgets "page"**: before the shell at most 6,500 KB (was 7,300; measured 6,841 -> 6,427), the page's text after the shell at least 3,400 KB (was 2,900).

## The example beside the page, the test company apart (step NV1, decisions 4911 to 4913)
- **The example**: `python3 -m engine build` copies `sample/brenvo/example.json.gz` (written by `tools/make-example.py` from the fictional
  company's backup) byte for byte to `site/example/brenvo.json.gz` (`portal.example`; removed when the source is gone). It is never put
  inside the page, the artifact's one file, a snapshot or another company's build: the app fetches it (`templates/shell/example.js`).
- **A company that lists no page carries no data**: `portal.render` builds a company whose settings say `"pages": []` (the app's own
  since step NV1) as `bare` does, every data file taken as missing but the map's land, so nothing of `data/` reaches the page.
- **The test company**: `python3 -m engine build --test [--out <folder>]` (`portal.test_company`) writes the app with every page and the
  made-up company's words (`portal.test_settings()`: `portal.config.json` without `pages`, `"sample"` the test company's settings) on
  `data/` into `.test/index.html`, one file, for the checks alone (`.gitignore`).

## The map's land is the engine's own block (step FX6, 22 December 2026, decisions 5460 and 5461)
- **What was wrong**: maps drew nothing in the app people open since step NV1 (#458, 20 December 2026). The land (`data/worldmap.json`)
  reached the page inside the Footprint page's block (`fo-data`), and a build leaves out the block of a page its company does not list;
  since NV1 the app lists none. The checks walk the test company's page, which lists every page, so they passed.
- **A block of its own** (5460): `wm-data` (`engine/build/worldmap.py`: width, height, land), in `portal.SECTIONS` and never in `portal.FOR`,
  so every build carries it: the app, the test page, another company's, an empty start, the artifact, a snapshot. It stands after the
  shell, first of `PORTAL.late()`'s list. `tests/test_start.py` holds that it is there whatever pages are listed.
- **One reader** (5461): `PORTAL.land()` (`templates/views/lib/widgets/model.js`, beside `PORTAL.atlas`) gives the land without the islands
  that lie across the map's edge, read once; the map form, the living blocks on the land and the Help's scene ask it and nothing else
  reads the block. (The Footprint page, which read the block as it is with its sea and grid lines in `fo-data`, left with step CL8.)
- **A page or a presentation downloaded whole** (`portalHtml`) always carries the land: any slide of it may hold a map.

## What the first screen never uses comes after it (step WL1, 23 December 2026; decisions 9370 to 9375)
- **The downloaded dashboard's viewer comes after the shell** (9370): the text block `viewer-src` (299 KB) and the list beside it (`viewer-slice`)
  are read only when a file is written, so they stand after the shell's blocks, in the one file and at the web address alike, and before the
  waiting scripts: at the very end of the page, the browser named those (the Help, the editing screen) sooner and they shared a slow line
  with what the first screen needs (a phone's first paint 0.2 s later, measured in turns). What asks
  whether the page can write such a file (`viewable`, `viewSpec`) answers as before while the page is still arriving; what writes one
  (`viewHtml`) waits until all of it has come. A downloaded dashboard is the same file, byte for byte.
- **One rule for "not here yet"** (9371): `PORTAL.late` (`boot` in `templates/shell.html`) says for any block or script of the page by its
  id: `comes(id)`, it stands or is still to come (never in a downloaded file, which carries what it carries); `of(id)`, a promise kept once
  it is all there (a block: a script of the page after it stands, or the page is read, never any element after it, since the shell itself
  puts elements at the page's end while a block is still arriving; a script: it has run); `ask(id, fn)`, what a press does: at
  once when it is there, else once when it has come, the last press alone. `PORTAL.late()` stays what the first route waits for. No place
  keeps a guard of its own: the Help's (`helpComing`) went into it, and Download, pressed before its window's script has come, opens it
  once it stands (before, such a press did nothing).
- **Six scripts more** (9372): the drawn sketch's reader (`shell-sketch`), the phrase box's (`shell-phrase`), the chooser of cards
  (`shell-chooser`), the reader of a presentation brought in (`shell-deckin`), the code of a live page (`shell-livecode`) and the eye
  list (`shell-eyelist`), 69 KB, stand right after `shell-app` and before the blocks (a downloaded file's icons are gathered from what
  stands before `ic-data`). At the address they wait (`defer`) and run in order, so the presenter and the editing screen, which come later,
  always find them; a place of the shell, the home or a data source's page that opens one of them asks `PORTAL.late.ask`.
- **What came after the shell already is asked for the same way** (9373): Download, a page's or a slide's pencil, the band's, the
  theme's screen, the front page's side panel, a data source's cards (`shell-present`, `shell-editor`, `shell-panel`): offered while they
  travel (`comes`) and opened once when they have come (`ask`; `due(id)` says it is still to come, for a place that must answer
  whether it opens). Before, such a press did nothing, opened the old way of changing, or was a fault.
- **What stays before the shell, and why** (9374): a script by which what is kept is cleaned (`shell-camera` with its scenes,
  `shell-stickers`, `shell-figart`: without it a slide's view or a chart's stickers would be dropped as a record is read, and lost at the next
  save); one whose control is drawn with a dashboard (`shell-spotlight`, `shell-dive`, `shell-anywhere`, `shell-ideabox`: a
  dashboard opened first would stand without it until it is drawn again); `shell-drive`, read by the shell as it runs; `shell-bringin`,
  which opens the device's own file chooser: a browser opens it only for the press itself, not for one that waited.
- **The ceiling comes down to what is won** (9375): before the shell 6,594 -> 6,228 KB; `beforeAppKB` 6,600 -> 6,430, the measure and
  200 KB of room; the floors up: `afterAppKBMin` 3,100 -> 3,400, `afterAppPageKBMin` 300 -> 600.
- **Checked**: `tests/test_split.py` (what stands after the shell, in the one file and at the address alike), `tools/check-late.mjs` (the
  test company's page as the address serves it and as the one file, everything after the shell held back: a first press on the home, a
  dashboard, a slide and a data source waits, then acts once, with no error; a dashboard's file is the same, byte for byte).
- **What it gives is room, not speed** (`tools/perf/load.js`, main and this step in turns, medians): the home drawn on the slow setting
  1.48 s before and 1.58 s after (seven passes; an earlier nine gave 1.80 and 1.61, so within what one run differs from the next), on
  the phone setting 3.69 and 3.72 s (four passes); no error on any pass. The home is drawn once its own data is in, and by then what waits has mostly come.
- **The countries’ borders (step CP2b, decision 9881)**: the block `bo-data` (`engine/build/borders.py`, from `data/borders.json`) stands in every build after the shell, so nothing of the first screen waits for it; the full rule: `docs/reference/kpi.md`.

## The words of the languages come after the first screen (step SZ1, 25 December 2026, point F555; decisions 10080 to 10084)
- **The French and Spanish words are a script of their own, `shell-words`** (10080): the one list and its frames (`WORDS`, `PATS`, 842 KB) stay in
  `templates/shell/languages.js`, where a new word is added as before; that file is no longer a part of the shell but a script right after the
  shell's two blocks (`wm-data`, `ic-data`), in the one file and at the web address alike. How the app speaks a language (the rule a text is
  looked up by, the watcher, the notes and the captions) is the shell's part `templates/shell/speak.js`. The lists are handed in once, by
  `PORTAL.shell.lang.give(words, frames, nt)`, and stand before whatever a part handed in earlier by `more`. What must arrive before the first
  screen fell from 6,408 to 5,566 KB; the ceiling of 6,430 KB stays.
- **A first screen in French or Spanish waits for them** (10081): `begin` asks `PORTAL.late.of("shell-words")` where the language in use is not
  English, so nobody sees a page in English first. What the shell draws before that (the bottom bar's names on a phone and a tablet) is not
  painted until the words have come (`data-unsaid` on the page: the icons stand, no word does, wherever it is). So that this wait is no longer than before, this one script after the shell is read where it
  stands (`SOON` in `engine/build/split.py`), never after the whole page (`defer`). In English nothing waits for it.
- **A language chosen before the words have come is taken at once** (10082) and spoken as they come (`give` goes through every page watched).
- **What is painted once and needs a script still to come is painted again when it has come** (10083): the first screen now stands earlier than what
  comes after it, so the pill Add (`railPaint`, once `shell-editor` has come) and the words a part hands in later (`more`: what stands is spoken
  once more) ask for it; before, a page that stood first kept no pill and an English "Quick bar" until it was drawn again.
- **A slide's shapes are drawn with the slide** (10084): their one drawing, `PORTAL.shapeArt` (`templates/shapeart.js`, `shell-shapeart`), was the
  presenter's and came after the shell, so a slide opened directly on a quick line stood without its shapes until it was drawn again. It is moved
  as it was before the shell, by the rule of step WL1: what is drawn with a page never stands after it. The presenter asks the same drawing.
- **Checked** by `tests/test_split.py` and `tools/check-late.mjs` (the words held back, at the address and in the one file, home and dashboard).

## There as soon as its page is (step HF10, 25 December 2026, point F574; decisions 6090 to 6093)
- **The cause**: a page opened directly on a slow computer is drawn before every script of the app has come. What draws a kept thing and still asked a
  script to come drew it without that part, and nothing drew it again: until step SZ1 a slide's shapes (their drawing was the show's: 18 of 20 slowed
  readings stood without them), and until this step the three below. The thing was kept all the while; it read as lost work.
- **A drawing that waits for a script says which, `data-due="<the block>"` on what stands in its place (step HF11's word, below; one word for both since they were joined)** (6090), and whoever holds it is told once the script stands, by the
  one rule that tells it that rows are in (`PORTAL.farNode`: `o.came`, else the holder's `again`; a dashboard through `PORTAL.farCame`). A pivot table is
  the one form that waits (`shell-pivot`): its own dashboard was drawn again, a slide, its small picture and another dashboard's chart were not, and said
  "…" for good at the web address. A small slide's kept picture (`slSmall`) is never one that still waits.
- **A cover or a closing that is a page of a file** (6091): its small picture is drawn by the show (`shell-present`); the frame stands empty until that has come and
  fills itself then (`dkEndMini`), on the page already or put there later: one drawn again only where it stood on the page stayed empty for good where the script came first. Before, it said "From your file" for good. Whether the band's logo moves (`heroOwn`) is asked once `shell-logostill` has come.
- **Have the slides been read? One question, asked in one place** (6092; points F585, F586, F597 to F600; `templates/shell/slides.js`). The app began after six seconds although the slides'
  database had not answered, and whatever read the slides took "not here yet" for "none": a slide stood empty; what was typed was gone, though the screen said Saved; a backup and a file
  held no slide; a presentation restored came back empty and its deleted copy went; Delete now took the figures a slide elsewhere still showed. **An answer that is not there yet never
  looks like an empty one.** The app waits for it before it begins (`cvReady`, waited for by `begin`; `route` draws nothing before). After one second the window says "Reading your
  slides…" (`cvHold`, over everything, the keys too): an answer at the usual pace is never announced. A page left meanwhile leaves all as it was.
- **It waits fifteen seconds at most, at every address, then opens with the question on**; a database that fails opens it at once. It says "Your slides have not been read yet, so they are
  not shown, changed, copied, deleted or sent.", with Read again. **Dashboards and data sources are used as ever.** Whatever shows, writes, deletes, brings back, copies or hands out a
  slide asks `slAsk()`, which refuses with that sentence: a slide or a presentation made, opened, copied, moved, edited, deleted, restored or shown, Undo and Redo of what was done with
  slides, a dashboard or a source deleted for good (a slide may use its figures), Back up and Restore. `cvPut` keeps nothing before, so nothing can say it is kept. A slide says so itself, without a
  pencil; its small picture "Not read".
- **What runs by itself waits for `cvIn`**, which is kept only by slides that have been read and never fails: what is past its days, the figures of a presentation deleted for good, a source
  no longer used, the example. **What makes a file asks `slAnswered()`** (a backup and the drive's copy, by `PORTAL.workspace.read`: `hold(name, text, ready)`) or `slides.unread()` (the
  Download window): "The slides could not be read from this browser, so no file was made."
- **What reads a data source is asked too** (`pgUnread(id)`, `templates/shell/documents.js`): a chart on a slide may draw on a source that stood here as the app opened (`cvStood`), so the source
  is in use, never "nothing draws on this yet": its data is kept as it was brought in, a column that goes is said, each with the reason ("…because your slides have not been read yet and one
  may read it."; `unread` handed to `PORTAL.sources.state`, `uses`, `needed`, `kept`). Its look, a newer file with the same columns and a copy work; a source made meanwhile is changed as ever: no slide can draw on it.
- **Slides that come later are taken in by themselves**: "Your slides have been read." is said, and the question is off. **What shows is drawn again only once no hand is in it** (`cvLand`): a
  field typed in, a sheet, a home or a page being edited, a menu, a window, the show and a mouse held are let go first; the page stays where it was scrolled to; a dashboard, which shows nothing of a slide, is not touched.
- **What another tab kept is read at the moment of the answer, never at the start** (`cvFresh`: the database, then its mark and its journal as they stand now, read again where another tab kept
  something in between): a journal read at the start was laid over newer work, and a browser's first start cleared the database another tab had filled meanwhile. There the two are joined
  (`PORTAL.join.three`).
- **A browser with no database, or one that refuses it and lists no slide**, opens at once: there is nothing to wait for and nothing is refused.
- **A new act on slides asks `slAsk()`, a new thing that runs by itself waits for `cvIn`, a new file asks `slAnswered()`**: never a test of `cvMode` of its own.
- **The price**: where the database takes longer than six seconds a dashboard waits as well, fifteen seconds at most, where it opened at six before.
- **The guard** (6093): `tools/check-direct.mjs` (`tests/test_direct.py`): every script after the shell held back, what stands afterwards compared thing for thing with a page nothing was held
  from; the database late, never answering, failing and not there at all: every act the very moment the app shows and the page left at once, what the browser keeps compared before and after. The press of F574
  reads a slide again twenty times at a sixth of the speed (`again`, `answers late`, `backup` of `tools/points.js`). A new drawing that asks a script after the shell is either moved
  before it (the rule of step WL1) or says what it waits for.

## Not read is never taken for empty: the records beside the slides (step HF12, 25 December 2026, points F630 and F631; decisions 6120 to 6122)
- **The fault**: a cover taken from a file keeps its pictures, its band and its bar in a record of its own (`deckend:cover-<id>`), and the app begins without waiting for it. Edit pressed before it was in, a picture added and Done wrote that picture alone over the
  whole record: the cover's own were gone for good. Its small picture stood without them until the page was left. The same without anything slow: a presentation put back from Recently deleted, or given its cover in another tab, never had its record read.
  And a reading that failed was told as "none is kept": another theme made the default emptied that theme's files, the default theme's and the front page's band; a theme's band kept wrote over its logos; a theme deleted and taken back came without its files;
  the first opening after the bands moved wrote over the band; a backup held no record and said nothing.
- **One question, HF10's, in its place** (6120; `templates/shell/slides.js`, "THE SAME QUESTION FOR WHAT IS KEPT BESIDE THE SLIDES"). `recRead(kind, take, again)` for what is drawn: a promise of whether it has been read, fifteen seconds at most; `take` is told
  when it comes, also later. `recSure(kind)` for whoever writes the record anew: the record, or it fails with "This has not been read yet. It is still kept, and nothing was changed." (`IN.NOTREAD`), said with Read again. The app begins no later than before.
- **A cover or a closing** (6121; `templates/shell/decks.js`): `dkDue` says whether its own files or its theme's are still to come. It is then drawn as a page that waits (`dkWaits`, `data-due="deckend"`), never as one without them, and the page itself stands in its place once
  they are here, wherever it is; nothing else is drawn anew, so nothing is taken out of a hand; "Not read" where they cannot be read. Its editing screen waits (`dkEndLoad`, "Reading your slides…" after a second) and reads them as they stand now, so what another tab added is
  not written over; it opens nothing it could not read. `dkOwnKeep` throws rather than write what has not been read. Present begins once they are here (`slides.wait`), the Download window makes its file then (`slides.unread(ids)`, `answered(ids)`), or both refuse in words.
- **A design theme's files that come late** are drawn once they have come wherever a slide wears the theme (`slThIn`, `slMiss`, by `cvLand`, which lets go of every hand first).
- **The browser's store is the last guard** (6122; `templates/ingest.js`): a kind whose reading failed (`LOST`) is written over and taken away by nobody until it has been read; a data source has its own guard (`behind`). A browser that opens no database keeps nothing there: it is
  asked as before. A theme deleted while its files cannot be read leaves them where they are, so its Undo gives all of it back. A backup and the drive's copy are not made without the records.
- **What needs none of this**: notes, captions, the basket, the lists of slides and presentations and a dashboard's own pictures stand in the browser's small store, read at once; a data source says itself that its rows are not read and is then not written; the file a presentation came from (`deck:`) is
  written once and only read after.
- **Checked** by `tools/check-records.mjs` (`tests/test_records.py`): each record three and ten seconds late, never there and failing, what a person does meanwhile, and what the browser keeps held against what it kept before; the presses of F630 and F631 (`answers late 7000 deckend:`, `gives`).

## What is still on its way is never taken for missing (step HF11, 25 December 2026, point F588; decisions 10110 and 10111)
- **The fault**: a presentation downloaded as a page drew its first slide before the block of the borders had been read. `PORTAL.late.comes` answered "no" for every block a downloaded page did not hold yet, so `PORTAL.borders` found none, kept
  "none" for good, and the slide, its small drawing in the strip and the show said "The borders are not part of this file". So it was on a fast computer too.
- **A downloaded page names the blocks that stand after its shell** (`data-comes` on its `<html>`, written by `portalHtml` in `templates/shell/views.js` from what it writes, a block left empty not named; decision 10110): `PORTAL.late.comes(id)` is
  true for one of them while the page loads, and false for whatever the file does not carry. The same answer serves the panel, the filters' ways, the words and every script a file holds after its shell. The icons wait for their block until it has come whole
  (`PORTAL.late.due`): one read by half was no list and was taken for none.
- **A chart drawn away from its own page is drawn again when what it waits for has come** (decision 10111): the form writes the block's name on what stands in its place (`data-due`: the filled map's borders, a pivot's rules), and `PORTAL.farNode`, the one
  drawer of such charts, asks its holder for it again (`came`, `again`, or `PORTAL.farCame` for a dashboard). `env.render` of the chart's own page never reached it: a slide, the strip and another dashboard's tile kept "The borders are on their way…"
  in the app as well. A small drawing that still waits is never kept as the slide's (`slSmall`), and paper and the presenter's window wait for it as for a source being read.
- **Checked** by `tools/check-fileslow.mjs` (`tests/test_split.py`): the file cut off before and in the middle of each of its later blocks, its first slide, a later one, the strip and the show; the app opened on a slide and on two dashboards before the borders
  have come. The press of F588.
