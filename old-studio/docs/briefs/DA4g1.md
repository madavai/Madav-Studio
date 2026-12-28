# DA4g1: Download a data source, with its values or as a template (the worker's brief)

Written 21 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). Pulled forward from the
sheet engine's last step (DA4g) because it needs no sheet engine and the owner called the template important. **One thing:
a data source's page gains Download, with two kinds of file.** Nothing is deleted.

Read first `CLAUDE.md`, the rule files `.claude/rules/data.md` (above all "A data source's own page", "The file's acts on a
data source's page", "Link by header; Rename a column", "The page of a source of the portal's own"), `everywhere.md` ("Download
is one window"), `viewer.md`, `ingest.md`, `checks.md`, `languages.md`, `docs/plan-data.md` Part A (A7 names this step), and
`docs/handoff-data.md`, D-6 (requirement 13), D-7 and "Steps built" (DA3a, DA3c2, DA3h, DA3c4a). Decisions 9080 to 9084
(`docs/adr/index.md`: extend the data build's line, change no other line).

## The owner's words this step carries out

- 20 December 2026 (D-6, 13): "Ability download data source into [a spreadsheet file] with values, or as a template with
  example 3 rows' values. Second option is important because it helps the user to use that template to create a fresh set of
  data and upload in later stages."
- 21 December 2026, asked with pros and cons: which rows "with its values" holds: **"The rows the page shows"** (every row,
  unless the search or a column's filter narrows them; then only those, and the count is said); the template's three example
  rows: **"The source's first three rows"** (real values of this source).
- 20 December 2026 (D-7): "always, always keep in mind the performance and the capability to handle high-volume data ... Do not
  set any minimal number of rows, columns, or data." 250,000 rows is the speed to hold, never a ceiling.
- 20 December 2026 (D-4): kind error handling: say why in one calm sentence, with the way to mend it.

## What the owner sees after DA4g1

- **A data source's page** (`#data-<id>`; Home > Data sources > a source): a new icon tile **Download** in the row of tools
  (after Drive, before Add a column; its words on hover, as the other tools). It opens **the one Download window** the app
  already has (the window a dashboard's Download opens), with two kinds of file for this source:
  - **"With its values"**: a spreadsheet file of the rows the page shows, with every column the page shows, under the names
    the page shows (a renamed column by its name, a column of the reader's own as its values). Its line in the window says how
    many rows it holds: "9,908 rows, 16 columns", or, where the search or a filter narrows them, "1,204 of 9,908 rows, 16
    columns: what the search and the filters let through".
  - **"As a template"**: a spreadsheet file with the header row and the source's first three rows as examples. Its line says
    what it is for: "The column names and three example rows: fill it with fresh rows and bring it back in with Upload". Its
    headers are **the file's own column names** (what a newer file is read by: a renamed column stands under the file's name,
    so the rename holds when the file comes back; a column of the reader's own is left out, the app works it out again).
- **The round trip works**: the template, its three example rows replaced by fresh rows, is brought in on the same page with
  Upload and is read as a newer file of this source: every column found, none "No longer there", the reader's renames, own
  columns, links and kinds kept.
- A source with fewer than three rows gives the rows it has; a source of typed or pasted figures downloads the same way.
- **A source of the portal's own** (`#data-k-<source>`, in a company that lists its pages): Download offers "With its values"
  alone in this step (its table as the page shows it). Its template is not built here: say it in the rules as a limit and in
  your report (the reader of such a source names its own template columns; the owner is asked).
- A large source: the window says "Preparing the file…" at once and the page stays alive while the file is written; when it
  is done it says so, as the window's other kinds do. Nothing is refused for its size.
- Where the reader may not change pages (`PORTAL.shell.pages.can()` false) Download still shows: it reads, it changes nothing.
- A phone's width, French and Spanish, light and dark: as the page's other tools.

## What to build

- **The rule first** (`templates/sources.js`, pure, checked in `tools/check-sources.mjs`): one function that makes both files'
  cells from a record and a list of rows, values in, values out, no row copied before it is written:
  `PORTAL.sources.sheet(d, { rows, template })` -> `{ head: [...], rows: [[...]], said }` or a like shape you choose and
  write down. "With its values": the derived, renamed table (`derive`, `renamed`), a grouping written by its name, a figure as
  a number, the month as the lines window writes it (`templates/views/lib/widgets/reading.js`, `openLines`'s Download: read
  how it writes each kind and write the same). "As a template": the kept record's own columns in the file's order under
  `labels` as the file has them (never `renamed`), no column of the reader's own, the first three rows.
- **The writer is the app's one writer of a spreadsheet file**, `PORTAL.sheet(ctx, file, title, head, rows)`
  (`templates/views/lib/kpihost.js`); never a second one. The shell hands the page the act (`templates/shell/documents.js`,
  on `PORTAL.shell.pages`; the shell's `offer` is what saves a file, as `templates/shell/shared.js` and `archive.js` call
  `PORTAL.sheet({ offer: offer }, …)`); the file's name is the source's name, with " template" for the template.
- **The window is the one Download window**: `PORTAL.present.download({ page, name, kinds: [{ k, name, line, go }] })`, as
  `templates/shell/settings.js` (about line 574) asks it for a page's own kinds. **Do not change `templates/present/`.** If the
  window cannot be asked from a data source's page without a change there, stop and tell the coordinator what stands in the
  way (with the lines), and carry on with the rule and the checks meanwhile.
- **The page** (`templates/views/data.js`): the tool `#ds-download`; the rows it hands over are the grid's shown rows (the
  grid's `api.shown()`, as the lines window uses it) and the columns' values asked a column once (`PORTAL.grid.column`), never
  a cell at a time.
- **Volume**: writing 250,000 rows must not freeze the page or fail without a word. Make the cells in slices and yield to the
  screen between slices; say "Preparing the file…" at once. **Measure and report**: the time to make and write the file for
  50,000 and for 250,000 rows of 12 columns (a made-up table in a small script under `tools/perf/`, run in the walk's
  browser), and the largest that was written. If 250,000 rows cannot be written as a spreadsheet file in the browser, do not
  invent a way round it: stop and tell the coordinator the figures (the choice is the owner's). `PORTAL.sheet` is the KPI
  engine's and every dashboard's: change it only where the slices need it, keep what every other caller gets byte for byte,
  and say exactly what you changed (the owner: "Everything we change into the existing engine becomes the core engine ... If
  it deviates and creates an issue, highlight it to me").
- **Words**: every new phrase in the three languages (`templates/shell/languages.js`). **The Help**: one entry "Download a
  data source" in the chapter Data, part "Data sources" (`templates/help/manual.json`, then `node tools/make-guide.mjs`);
  `tests/help_steps.json`: a line for DA4g1.
- **Rules**: at most four lines in `.claude/rules/data.md` (it stands near its limit of 200 lines: count it after your
  merge of `main`, and where your lines would pass it, shorten lines of this step, never drop another step's rule) and the
  full text in `docs/reference/data.md`; `docs/plan-data.md`: the step's note. No row of Admin Control
  (`templates/register.json` is not changed): Download a data source is the Data Factory's own.

## Shared files, and how

- `templates/shell/documents.js`, `templates/shell/themes.js` (the one line `PORTAL.shell.pages`), `templates/views/data.js`,
  `templates/shell/languages.js`, `templates/help/manual.json` and `tools/check-served.js` are also step DA3c4b's (pull
  request #562, building now) and the slides round's. Merge `origin/main` before your first commit and before your last
  checks; after a merge of `tools/check-served.js` run `node --check tools/check-served.js`.
- Never `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Checks

- `tools/check-sources.mjs`, a new part: both files' cells for a small table (a month, a grouping, a figure, an averaged
  figure, a renamed column, a column of the reader's own, a linked source); the template's headers are the file's own and its
  rows the first three; fewer than three rows; rows narrowed; nothing handed in is changed; a speed bound of your choosing for
  250,000 rows of 12 columns made into cells (write the measured time beside it).
- A walkthrough block of your own, "Download a data source (plan step DA4g1", before the walk's end, on `.test`: the tool on
  a file's source page; the window with its two kinds and their lines; "With its values" downloaded and read back (the walk
  reads a downloaded spreadsheet file elsewhere: use that way) with the rows and columns the page shows; the search narrowed,
  the line's count and the file follow; the template downloaded: the file's own headers and three rows; **the round trip**:
  the template with fresh rows brought in by Upload on the page is read as a newer file with nothing "No longer there" and a
  rename kept; a portal source's page offers "With its values" alone; 390 wide; French; no error.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-sources.mjs`, `check-grid.mjs`, `check-profile.mjs`, `check-help.mjs`, `check-barplan.mjs`,
  `check-core.mjs`, `check-register.mjs`, `node tools/make-guide.mjs --check`, `python3 -m engine build` (commit `site/`),
  `python3 -m engine build --test`, and with `node tools/check-block.js "// ---- <first words>" "// ---- <the next block's>"`
  your own block, DA3a's, DA3c2's, DA3h's and DA3c4a's, and one block of a dashboard's rows window that downloads a
  spreadsheet file (to prove `PORTAL.sheet` gives the others what it gave), each once. Known to fail on `main`, not yours:
  S18's "a tile shown from another dashboard … (390)", PT1's phone title row, N2's "a presentation's head is one line". Never
  the full walk.
- Screenshots (the tool, the window with its two kinds, light and dark, 390 wide) looked at before you report; none in the
  repository.

## Done when

The pull request from `claude/da-da4g1` into `main` is open (not a draft), mergeable, with the rules and the decisions written
and the plan's step noted, and you have sent the coordinator a report in plain words: what the owner sees and where, what you
built, each check and its result, the measured times at 50,000 and 250,000 rows, exactly what you changed in `PORTAL.sheet`
(or that you changed nothing), what you found that is not yours (left, named), the limits, and any question for the owner.
Do not merge.
