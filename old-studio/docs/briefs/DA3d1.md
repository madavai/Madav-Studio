# DA3d1: New data source, and a source by itself (the worker's brief)

Written 21 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). Step DA3d
(`docs/plan-data.md` A8) is cut in two so that no session runs long: **DA3d1 (this brief) is the data side**: New data
source in the New menu, a data source that stands by itself, and Make a dashboard on its page. **DA3d2** is the dashboard
side (New dashboard's first row "From your data", and Admin Control's Dashboard column of Upload, Folder and Drive as a
dash); its brief is written from your report. **This is the first half of the two-way engine: data first, a dashboard
later, or never.**

Read first `CLAUDE.md`, the rule files `.claude/rules/data.md`, `data-page.md` (all of it: it is the page you grow),
`everywhere.md` ("One way to bring data in": the one engine `PORTAL.bringin`, its rail, `go`, `MAKES`), `workspace.md`,
`ingest.md`, `templates.md`, `checks.md`, `languages.md`, `docs/plan-data.md` Part A with A8, the mock
`docs/briefs/mocks/data-journey.html` (moments 1 and 2), and `docs/handoff-data.md`: D-1 (the two-way engine), D-3 with
DA3d's answers, D-7, D-8, D-9 and "Steps built" (DA3a, DA3b1, DA3c2, DA3g, DA3c4b). Decisions 9100 to 9104
(`docs/adr/index.md`: extend the data build's line, change no other line).

## The owner's words this step carries out

- 20 December 2026: "A user can create a dashboard by uploading a file, so that file becomes a data source, or a user can
  load raw data into a data source. A dashboard can be created out of that raw data source, so it's a two-way engine. A data
  source can feed to a new dashboard, or when the dashboard is created using a data file, that file becomes a data source."
- 20 December 2026: "Dashboards cannot edit data or modify data ... If a user wants to bring in a new file, upload a new file,
  or modify a new file, playing with data stays in Data Factory." Chosen: **"Yes, keep the one-move start"** (New dashboard
  still makes a dashboard from a file in one move: DA3d2's part).
- Where one lands after a file is brought in through New data source: **"On its data page"** (the new data source's page,
  with a button Make a dashboard; a source can stay a source).
- 21 December 2026, the New menu's line "Data sources", which only opens the list: **"Replace it"**: the menu reads New
  dashboard, New presentation, Create with Madav, **New data source**; the line "Data sources" is deleted from the menu's
  code; the list stays the home's kind and the phone's tab.
- 20 December 2026 (D-4): kind error handling: tidy what is typed, never refuse for what cannot be seen, say why in one calm
  sentence with the one click that mends it. (D-7): "always keep in mind the performance and the capability to handle
  high-volume data ... Do not set any minimal number of rows, columns, or data."

## What the owner sees after DA3d1

- **Home > New > New data source** (in the place of the line "Data sources"; also the button in the heading of Your figures
  under the kind Data sources, which today reads Bring your figures: one act, one wording, decide which words it wears and
  say so). It opens **one screen with every way in a row**, the house's one rail of the bring-in engine: **Upload**,
  **Folder**, **Drive**, and the two ways that need no file, **Paste** and **Type in** (as Bring your figures offers them
  today). A way that cannot act stays in its place, greyed, with its reason. Nothing about a dashboard is asked.
- After the file is read, the step the reader knows (what each column is, with each column's fact: Bring your figures'
  window as it is) and then **the new data source's own page** (`#data-<id>`), not a dashboard. The page is DA3a's page with
  every tool it has; the reader stays there.
- **A data source by itself**: it shows under Home > Data sources (Your figures) and **under no other kind**: no dashboard
  tile was made for it. Its page says so in "Used on": where nothing draws on it yet, one calm line in that place, "No
  dashboard draws on this yet.", and the button **Make a dashboard**.
- **Make a dashboard** (an icon tile in the page's tool row, with its words on hover, and the same act in that line): makes
  a dashboard drawn from this source, at once, named after it, and opens it; the source's page then lists it under "Used
  on". Pressed again it makes a second dashboard of the same source (named "<source> 2"), as "Make a new dashboard of the
  two" already makes one drawn from a source. Every source of the reader's own has the tool, also one made the old way.
- **Nothing changes for what exists**: a dashboard made from a file before this step keeps its file as its own source and
  both stay where they are; New dashboard still starts as today (DA3d2 changes it); Remove on a source's tile says what it
  takes with it, as today, and a source by itself takes nothing with it.
- The sentences that still say "Remove one in Sources first." read "… in Data sources first." (three languages).
- A phone's width, French and Spanish, light and dark: as the rest of the home and the page.

## What to build

- **The make** (`templates/bringin.js`, `MAKES`): one new make for a data source brought in by itself (the plan names it
  `source`; `where: "data"`, so its three ways ask `PORTAL.core.allowed(row, "data")`, working switches since DA3c2); the
  screen is the engine's own rail (`rail`), never a picker or a window of its own; Paste and Type in are the ways Bring your
  figures has, reached from the same row. Read how `brOpen` (`templates/shell/documents.js`, the start window Bring your
  figures) and `PORTAL.bringin.go` meet today, and grow that; never a second reader, a second column step or a second
  window. Say in your report exactly what `brOpen` now does for each caller.
- **A source by itself** is the owner's rule made true in what is kept: today every source of the reader's own is a page
  from a file whose dashboard is listed under Dashboards (`documents()`, `pgList`, `pgRoute`). Decide the smallest honest
  form (for example a mark on the page's entry that it has no dashboard of its own, so that `documents()`, the routes, the
  workspace document, Back up and the store never list or carry a dashboard that does not exist, while everything that
  walks the sources still finds it), write it down as a decision, and prove in `tools/check-sources.mjs` and
  `tools/check-workspace.mjs` that: a source by itself is no document; it is carried by Back up and brought back; "Older
  sources", the limit of sources in use (`PG_MAX`) and Remove treat it as a source; a record kept before this step reads as
  before (no migration of what exists).
- **Make a dashboard**: a dashboard drawn from the source in the form DA3g set (`of`, `title`, `filters`, `tpl`, `charts`;
  `pgOwn`, `pgData`), made by the shell (`templates/shell/documents.js`, handed on `PORTAL.shell.pages`), its tiles the
  standard layout a file's dashboard gets today. `PORTAL.sources.record` says what the page needs (`used` empty, the act);
  the page (`templates/views/data.js`) draws the tool (`#ds-make`) and the line.
- **The New menu** (`templates/views/home.js`, about line 1851: `docs-new-src`): the line reads New data source and opens
  the screen; its old act (show the list) is deleted with its words; `PORTAL.shell.pages.sources` (`srcLead`) stays for the
  names after "Figures from:". The heading's button `#docs-bring` under Data sources does the same act.
- **Words** in the three languages (`templates/shell/languages.js`); **the Help**: an entry "Bring data in as a data source"
  and one "Make a dashboard from a data source" in the chapter Data (its parts: Bring data in; Data sources; Columns, links
  and figures), the entries that name the New menu's old line brought along (`templates/help/manual.json`, then
  `node tools/make-guide.mjs`); `tests/help_steps.json`: a line for DA3d1.
- **Rules**: a section of its own in `.claude/rules/data-page.md` (125 lines today, limit under 200) and in full in
  `docs/reference/data-page.md`; the lines of DA3b1's and DA3b3's sections that name New's line `docs-new-src` and
  `#docs-bring` brought to this step; `docs/plan-data.md`: the step's note. No row of Admin Control; `templates/register.json`
  is not changed in this part (the Dashboard column of the three ways is DA3d2's).
- **The guard** (`tests/test_dashreads.py`, `tests/dashreads_allowed.json`): the entry `start` stays until DA3d2; if what
  you change makes it read differently, bring its words along, never loosen it.

**Volume** (D-7): nothing you add may read a source's rows on a click that does not need it: Make a dashboard copies no
row (a drawn dashboard reads its source's record); the list and the page ask what they ask today. The step DA3p1 is
measuring the page beside you: add no walk of rows, and say so in your report.

## What not to do

- No change to New dashboard's start window or to a dashboard's page (DA3d2), to the readers (`templates/ingest.js`), to what
  a file's dashboard looks like, or to `templates/canvas/`, `templates/editor/`, `templates/present/`,
  `templates/deckfile.js`, `templates/brand.js`.
- No line that says what volume the app handles (DA3p2 writes it into the bring-in screen, from measured figures).
- Nothing built is lost: Bring your figures' every way (a file, a folder, a drive, paste, type in), the column step and its
  facts, the dashboards that exist.

## Shared files, and how

- `templates/bringin.js`, `templates/shell/documents.js`, `templates/shell/themes.js` (the one line `PORTAL.shell.pages`),
  `templates/views/home.js`, `templates/views/data.js`, `templates/shell/languages.js`, `templates/help/manual.json`,
  `templates/workspace.js` and `tools/check-served.js` are also the slides round's and two steps building beside you
  (DA3c4c: the last data controls off the built-in pages, a portal source's template; DA3p1: the row limit lifted, the app
  measured). Merge `origin/main` before your first commit and before your last checks; after a merge of
  `tools/check-served.js` run `node --check tools/check-served.js`.

## Checks

- `tools/check-bringin.mjs` (the new make and its ways for the surface `data`), `tools/check-sources.mjs` and
  `tools/check-workspace.mjs` (a source by itself, as above), `tools/check-barplan.mjs`.
- A walkthrough block of your own, "New data source; a source by itself (plan step DA3d1", before the walk's end, on `.test`:
  the New menu's lines (no "Data sources" line); the screen's ways in a row; a file brought in lands on its data page; it
  stands under Data sources and under no other kind (All, Dashboards); "No dashboard draws on this yet." and Make a
  dashboard; the dashboard made, opened, listed under Dashboards and under the page's "Used on"; a second one; Remove the
  source by itself (nothing else goes); a pasted table and a typed one the same way; Back up and bring back keep a source
  by itself; an older dashboard from a file unchanged; 390 wide; French; no error.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-bringin.mjs`, `check-sources.mjs`, `check-workspace.mjs`, `check-core.mjs`, `check-register.mjs`,
  `check-help.mjs`, `check-barplan.mjs`, `check-store.mjs`, `node tools/make-guide.mjs --check`, `npm run check:start`,
  `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`, and with
  `node tools/check-block.js "// ---- <first words>" "// ---- <the next block's>"` your own block and **every block you
  changed, each once**, with at least: "Bring your figures", DA3a, DA3b1, DA3b3, DA3g, the New menu's block (N2) and CS1's
  "Upload, Folder and Drive act at once". Known to fail on `main`, not yours: S18's "a tile shown from another dashboard …
  (390)", PT1's phone title row, N2's "a presentation's head is one line". Never the full walk.
- Screenshots (the New menu, the screen of ways, the page of a source by itself, light and dark, 390 wide) looked at before
  you report; none in the repository.

## Done when

The pull request from `claude/da-da3d1` into `main` is open (not a draft), mergeable, with the rules and the decisions written
and the plan's step noted, and you have sent the coordinator a report in plain words: what the owner sees and where, how a
source by itself is kept and what proves that nothing else learns of it, what `brOpen` does for each caller now, each check
and its result, every walk block you changed, what you found that is not yours (left, named), **what DA3d2 must change**
(New dashboard's start window, by file and function; each place a dashboard still brings a file in; the three rows'
Dashboard column and the guard's rule that meets it), and any question for the owner. Do not merge.
