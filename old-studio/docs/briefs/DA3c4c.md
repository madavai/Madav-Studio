# DA3c4c: the last data controls leave the built-in pages; a template for the portal's own sources (the worker's brief)

Written 21 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). A small step of two parts,
both the owner's answers of 21 December (D-9 in `docs/handoff-data.md`): DA3c4b's worker found three data controls still on
the built-in pages, and DA4g1 left the portal's own sources without a template.

Read first `CLAUDE.md`, the rule files `.claude/rules/data-page.md` (above all "A dashboard only reads", "The page of a source
of the portal's own", "The file acts stand in the Data Factory alone", "Download a data source"), `data.md`, `everywhere.md`,
`pages.md`, `ingest.md`, `checks.md`, `languages.md`, and `docs/handoff-data.md`, "Steps built" (DA3c4b, DA4g1, DA3c4a) and
D-9. Decisions 9085 to 9089 (`docs/adr/index.md`: extend the data build's line, change no other line).

## The owner's words this step carries out

- 20 December 2026: "Dashboards cannot edit data or modify data. Data modification is always in Data Factory ... absolutely
  zero options to modify data."
- 21 December 2026, asked with pros and cons: the three controls left on the built-in pages: **"Delete them there"**; a
  template for the portal's own sources, above all the Budget: **"Yes, a small step"**.
- 20 December 2026 (D-6, 13): "as a template with example 3 rows' values. Second option is important because it helps the
  user to use that template to create a fresh set of data and upload in later stages."
- "When we say remove it, I think it's better to remove it in the codebase"; "Never remove a capability already built".

## What the owner sees after DA3c4c

**Part 1, the built-in pages** (a company that lists its pages; the test company):
- Chargeback, Projects and People: no **Restore** (`#xp-restore`) and no **Remove the budget** (`#xp-budget-off`) at the
  right of the title row. "Budget: <file>." stays as words where it stands, with no control beside it. "Open in Data
  Factory" stays.
- A tab of the operational page: no **Restore** / **Remove the file** (`#ops-restore`). What a block of the company's own
  says of its join ("Joined to the chargeback lines on …") stays as words.
- An empty block of the company's own: no button **Upload a file** (`#ob-upload`). Its box says in one calm sentence where
  the file is brought in ("Load its file on its page in Data sources.") and holds the same "Open in Data Factory" the other
  pages have, leading to that source's page.
- Each of these acts stands on the source's own page already (Upload; Restore the built-in data or Remove your file,
  `#ds-restore`): prove each there before you delete it here, and say in your report where the owner finds each.

**Part 2, a template for the portal's own sources**:
- On the page of a source of the portal's own (`#data-k-<source>`: Chargeback lines, Budget, the roster, the project plan,
  the change requests, the tickets), Download offers **"As a template"** beside "With its values". Its file holds **the
  column names that source's reader knows** (the reader's own template: `IN.template` for the chargeback lines,
  `IN.kinds[k].template` for the others, with the file and sheet names the reader gives, `file`, `sheet`) and, where the
  source has rows, its first three rows written under those names; a column the source does not hold stays empty.
- **On the Budget's page before any file is loaded** (the app as the owner opens it): Download shows and offers "As a
  template" alone: the header row, no example rows. The page's sentence then reads "There are no rows to show yet. Upload a
  file and its rows show here, or download a template to see which columns it needs." (three languages).
- **The round trip works**: the Budget's template with a few rows typed in, brought in by Upload on the Budget's page, is
  read with every column found (the reader's own words: nothing to explain), and its marks show on a dashboard's tile set
  against the budget.
- A block of the company's own (`ob-<name>`) has no template columns (`template: []`): it offers none; say so in the rules.
- Nothing else changes: the window, the tiles' names and icons and the notices are DA4g1's.

## What to build and what to delete (from the codebase: code, styles, words, checks)

1. `templates/views/lib/explore.js` (about lines 566 to 572): delete `backBtn` (`#xp-restore`) and `boff`
   (`#xp-budget-off`) and what only they used; `bsaid` ("Budget: <file>.") stays.
2. `templates/views/home.js`: delete `#ops-restore` (about line 2109) and what only it used, keeping the join's words
   (`#ob-file`); delete `#ob-upload` (about line 1974) and give the empty block its sentence and the shell's line
   (`PORTAL.shell.pages.here({ page: "ops-" + tab })`, as the filled block has it). The classes only these wore (`ob-up`, …)
   out of the stylesheets; the words only they said out of `templates/shell/languages.js`.
3. `PORTAL.shell.uploads`: `restore` and `choose` stay where the Data Factory's tile or page still asks them; a name nothing
   asks after 1 and 2 is deleted. Say what stayed and why.
4. **The guard** (`tests/test_dashreads.py`): it must fail when a dashboard's code asks `uploads.restore(` (add the act to its
   list, with a planted case); nothing new is excused. `home.js` is not one of its files today: say in your report whether
   the operational page's code should be (do not widen the guard without the coordinator's word).
5. **The template's cells by one rule** (`templates/sources.js`, `PORTAL.sources.sheet`, or a small rule beside it; pure,
   in `tools/check-sources.mjs`): from the reader's template columns and the source's table, the header and up to three
   rows; which table column stands under which template column comes from what the reader already says (its `what` words
   and keys, `NAMED` of step DA3c4a): find the one place that knows it and ask it; never a second list of names. Where a
   name cannot be matched by that rule, the cell stays empty and your report lists it.
6. `templates/views/data.js`, `download(id, rec)`: for a built source the kind `template` as above; with no table
   (`!d`) the tool Download still shows where a template exists. The shell hands the reader's template (columns, file,
   sheet) through `PORTAL.shell.pages`; the writer is `PORTAL.sheet`, unchanged.
7. **The Help**: the entries that tell a reader to press Restore or Upload on a built-in page say the way as it now is; the
   entry "Download a data source" gains the portal's own sources' template (`templates/help/manual.json`, then
   `node tools/make-guide.mjs`); `tests/help_steps.json`: a line for DA3c4c.
8. **Rules**: at most four lines in `.claude/rules/data-page.md` (125 lines today, limit under 200) and the full text in
   `docs/reference/data-page.md`; `docs/plan-data.md`: the step's note. No row of Admin Control.

**Volume** (the owner: "always keep in mind the performance and the capability to handle high-volume data"): the template
reads at most three rows; nothing here may walk a source's rows. Say so in your report.

## Shared files, and how

- `templates/views/home.js`, `templates/views/lib/explore.js`, `templates/shell/documents.js`, `templates/shell/themes.js`
  (the one line `PORTAL.shell.pages`), `templates/views/data.js`, `templates/shell/languages.js`, `templates/help/manual.json`
  and `tools/check-served.js` are also the slides round's and two steps building beside you: **DA3p** (volume and speed:
  `templates/ingest.js`, `templates/grid.js`, `templates/profile.js`, `tools/perf/`) and **DA3d** (New data source:
  `templates/bringin.js`, the New menu, `templates/shell/documents.js`). Merge `origin/main` before your first commit and
  before your last checks; after a merge of `tools/check-served.js` run `node --check tools/check-served.js`.
- Never `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.
- Other blocks of the walk press the controls you delete (eight lines of `tools/check-served.js` name `xp-restore`,
  `xp-budget-off`, `ops-restore` or `ob-upload`; `grep -n` them): each is brought to the source's page (`#ds-restore`,
  `#ds-newer`; the walk's helpers `srcUp(page, kind)` and `srcBack(page, hash)` of step DA3c4b), with a short note naming
  this step. A check is never loosened; one whose subject no longer exists is deleted with its reason in a comment, and your
  report lists each by its words.

## Checks

- `tools/check-sources.mjs`: the template's cells for the Budget with no rows, with rows, for the chargeback lines and one
  more source; a column the source lacks stays empty; nothing handed in is changed.
- A walkthrough block of your own, "The last data controls off the built-in pages; a template for the portal's own sources
  (plan step DA3c4c", before the walk's end, on `.test`: no `#xp-restore`, `#xp-budget-off`, `#ops-restore`, `#ob-upload`
  on their pages; each act done on the source's page (a file restored, the budget removed); the empty block's sentence and
  its "Open in Data Factory"; the Budget's page with no file: Download with "As a template" alone, its header row read back;
  the Budget's round trip (template, rows typed, Upload, the marks on a tile); the chargeback lines' template with three
  rows; 390 wide; French; no error.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-sources.mjs`, `check-help.mjs`, `check-barplan.mjs`, `check-budget.mjs`, `check-workspace.mjs`,
  `node tools/make-guide.mjs --check`, `npm run check:start`, `python3 -m engine build` (commit `site/`),
  `python3 -m engine build --test`, and with `node tools/check-block.js "// ---- <first words>" "// ---- <the next block's>"`
  your own block, DA4g1's, DA3c4b's, DA3c4a's and **every block you changed, each once** (name each with its result). Known
  to fail on `main`, not yours: S18's "a tile shown from another dashboard … (390)", PT1's phone title row, N2's "a
  presentation's head is one line". Never the full walk.
- Screenshots (a built-in page's title row, the empty block, the Budget's page with its Download, light and dark, 390 wide)
  looked at before you report; none in the repository.

## Done when

The pull request from `claude/da-da3c4c` into `main` is open (not a draft), mergeable, with the rules and the decisions
written and the plan's step noted, and you have sent the coordinator a report in plain words: what the owner sees and where,
what you deleted (each name) and what stayed and why, each check and its result, every walk block you changed and every
check you deleted with its reason, which template columns could not be matched, what you found that is not yours (left,
named), and any question for the owner. Do not merge.
