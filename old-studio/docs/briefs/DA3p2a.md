# DA3p2a: a data source kept in parts (the worker's brief)

Written 21 December 2026 by the data build's second coordinator (`session_01AxkzwXmNSnLKWiAv7BRyHJ`). Step DA3p2 ("Volume and
speed", second part; `docs/plan-data.md` A8 and the reference's "Volume and speed, measured") is cut in short parts so that no
session runs long:

- **DA3p2a (this brief)**: a source's rows are kept in parts, so no source meets the ceiling of one stored value; where the
  browser still refuses, the app says the true reason in one sentence.
- DA3p2b: only a source's head is read as the app opens; its rows when its page or a dashboard of it is opened.
- DA3p2c: no reload of the app after a save on a data source's page (`pgAgain`).
- DA3p2d: the small mends of DA3p1's list, and the one line that tells a reader what volume the app handles (D-9).

**Build only DA3p2a.** Read first `CLAUDE.md`, the rule files `.claude/rules/data.md` ("Volume and speed", "The build's ways"),
`data-page.md`, `ingest.md`, `workspace.md`, `company.md`, `checks.md` (PF1 to PF12: budgets on counts), `everywhere.md`;
`docs/reference/data.md`, "Volume and speed, measured (step DA3p1)", whole; `docs/handoff-data.md`, D-7, D-9, D-11 and
"Steps built", DA3p1. Decisions 9095 to 9099 (`docs/adr/index.md`: extend the data build's line, change no other line).

## The owner's words this step carries out

- 20 December 2026 (D-7): "Do not set any minimal number of rows, columns, or data. Super speed, maximum performance."
- 21 December 2026 (D-11), asked what DA3p2 mends first: **"Keep a source in parts"**: a data source is stored in pieces and
  read only when its page or a dashboard of it is opened (the reading is DA3p2b). And, for where a source is still too
  large to keep, **"Yes, one sentence"**: the app says the true reason and what helps now, never "a private window, or
  storage switched off or full" when that is not the reason.

## What the owner sees after DA3p2a

- **A file of 500,000 rows by 50 columns, or 1,500,000 rows by 12, becomes a data source** (DA3p1 measured both refused:
  the browser's store takes at most about 127 MB as one value); its page opens and scrolls; a save on its page (Add a
  column, Rename, a newer file) keeps it.
- **Where the browser refuses all the same** (its room for this site is full), the card says so in one sentence of the
  true reason and what helps now (remove a data source not needed, fewer columns, the file split); the sentence "a private
  window, or storage switched off or full" is said only where storage cannot be used at all.
- Nothing else looks different.

## What is there today (read before you change it; line numbers of `main` at 18b44b9)

- `templates/ingest.js` 1584 to 1760: one database `portal.data`, one store `uploads`, keys `keyOf(kind)` =
  `<kind>|<location.pathname>`; `tx`, `kept(kind)` (a `get`), `keep(record, kind)` (a `put`, then `moved()`), `forget`,
  `everything()` (a cursor over every key of this path, each record whole: `{ kind: record }`), `restore(all)` (deletes every
  kind of this path, puts every given one, one transaction), `follow(d)` 1619 (inside the Claude artifact only: a kind with no
  record at this path takes the newest record kept under another path, then every other path's keys are deleted).
- A data source is the record `{ data, name, when }` under the kind `page:<id>`; `data.rows` (an array of arrays) is the bulk;
  `dims` (a grouping's values) can be large where a column has a value a row. Built by `anyRead` 1142 and `pgPack` 1231.
- Who reads or writes whole records: `templates/shell/documents.js` (`pagesIn` 461, `pgSave` 1089, `pgAdopt` 845,
  `pgRemove` 1076, Back up `bkSave` 1379 and its restore `bkPick` 1412, the cards at 102, 480, 824, 1095, 1129, 1416),
  `templates/shell/watched.js` (102, 158, 176), `templates/shell/archive.js` 148 to 168, `templates/shell/mine.js`
  (`mdRead` 101 sends `JSON.stringify(IN.kept(…))` to the person's store in 8 MB parts, `mdTake` 54 takes them back, 188 wraps
  `keep`, `forget`, `restore`), `templates/workspace.js` (`records()` 331, `pieces` 413 to 422 hash each record, 465, 472,
  480, `give` 513), `tools/perf/volume.js` 251 and `tools/perf/budget.js`.

## What to build

1. **The rule first, pure** (`templates/sources.js`, `PORTAL.sources`, checked by `tools/check-sources.mjs`, a new part):
   `parts(record)` gives `{ head, parts }`: the head is the record with `data.rows` replaced by a count and the number of
   parts (say the field names in the reference), each part a slice of rows of a fixed size (choose it so that a part of 50
   columns stays far under the ceiling, e.g. 25,000 rows; say why in the reference); `whole(head, parts)` gives the record
   back exactly (`JSON.stringify` equal); a record with no `rows` (an empty dashboard, a drawn one with `of`, a portal source's
   upload) is its own head with no parts. Also measure whether `dims` needs the same at 1,500,000 rows with an ID column; if
   it reaches a tenth of the ceiling, part it the same way, else say so.
2. **The store keeps a `page:` kind in parts, and nobody above it knows** (`templates/ingest.js`): `keep` writes the head
   under the kind's key and each part under a key of its own for that kind (a form no other kind can take, with the path
   after it as every key has), in one transaction, and deletes the parts a smaller record no longer has; `kept` reads the
   head and its parts and gives `whole`; `forget` deletes the parts too; `everything` gives each kind once, whole, and never
   a part as a kind; `restore` writes a `page:` kind in parts; `follow` carries a kind's parts with its head and deletes the
   other path's parts with their heads. **A record kept before this step** (one value, `rows` inside) reads as before and is
   written in parts the next time it is kept (no migration pass). Every caller listed above stays as it is: the person's
   store, the workspace, Back up and the archive go on getting and giving whole records (say in your report if one cannot).
3. **The true reason in one sentence** (one place, the card the save paths already share; never a second card): where `keep`
   is refused, tell apart (by the error's name, `QuotaExceededError`, and `navigator.storage.estimate()` where the browser
   has it) "the browser's room for this site is full" from "storage cannot be used here" (a private window, storage switched
   off). The first says how much this browser keeps for the app and what helps now (remove a data source no longer needed;
   fewer columns, or the file split); the second keeps today's sentence. In the three languages
   (`templates/shell/languages.js`). The same at every path that says "could not be kept" for a source (the list at 102,
   480, 824, 1095, 1129, 1416 and `pgSheets` 527): one function gives the words.
4. **The measures** (`tools/perf/volume.js`): run `node tools/perf/volume.js 500000 50 csv laptop --only=bring,page,acts` and
   `1500000 12` the same; both must now be kept. Write the new rows into the reference's tables ("Volume and speed, measured"),
   with what the store holds (`keptMB`) and whether the time to keep and to open cold changed at 250,000 by 12 (run that too).
   Add one budget on counts if one fits (e.g. a save at 250,000 rows writes the parts once and reads none back); no budget on
   milliseconds.

## What not to do

- Not DA3p2b: the app still reads every source whole as it opens (`pagesIn`); views stay synchronous. Not DA3p2c: `pgAgain`
  stays. No change to what a record holds, to `PG_MAX`, to the grid, the profile or the KPI engine.
- No limit, cap or warning on rows, columns or data.
- No second store, database or key scheme for anything but a source's parts; the other kinds of the store are untouched.
- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Shared files, and how

- `templates/ingest.js`, `templates/workspace.js`, `templates/shell/mine.js`, `templates/shell/languages.js`,
  `tools/perf/*` are also the slides round's (DRV1 and DRV2 built the person's store's 8 MB parts in `mine.js`: do not change
  that transport; it gets whole records from `IN.kept` as before). Merge `origin/main` before your first commit and before
  your last checks.

## Checks

- The unit tests (all; again after your last change; `tests/test_split` and two tests of `tests/test_objects` fail on `main`
  already: name them, leave them), `python3 tools/tokens.py --check`, `node tools/check-sources.mjs`, `check-parts.mjs`,
  `check-workspace.mjs`, `check-store.mjs`, `check-ledger.mjs`, `check-help.mjs`, `node tools/make-guide.mjs --check`,
  `node tools/perf/budget.js`, `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`.
- A walkthrough block of your own, "A data source kept in parts (plan step DA3p2a", before the walk's end: a source made in
  the page with more rows than one part is kept in more than one key of the store (read the store in the check), reopens
  whole after a reload (rows and a figure equal), a save on its page keeps it, Remove deletes every part, and a record kept
  in the old single form (put by the check) opens and is written in parts after a save; the true-reason card's words for a
  refused save (make `keep` refuse with `QuotaExceededError` in the check). Seconds, not minutes.
- With `node tools/check-block.js`: your block and once each the blocks of DA3p1, DA3a, DA3c1, DA3c2, "Bring your figures",
  DM3 (Older sources), the Back up block and DRV2's (the person's store). Never the full walk.

## Done when

The pull request from `claude/da-da3p2a` into `main` is open (not a draft), mergeable, with the rules written (one line in
`.claude/rules/data.md`, "Volume and speed", in full in `docs/reference/data.md`), the decisions numbered, the step noted in
`docs/plan-data.md` Part A, and you have reported to the coordinator: what the owner can try and where, the new measured rows,
the checks with their counts, the shared files changed, the decisions, the limits, and what failed on `main` and was left.
Do not merge.
