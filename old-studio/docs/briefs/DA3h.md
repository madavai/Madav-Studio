# DA3h: Link with another file offers only what can be linked, by header; Rename a column (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **One thing: two data sources
are linked on a column both have, by its header, never by a look at its values; the window offers only what can be linked and
says kindly why something cannot.** Read first `CLAUDE.md`, the rule files `.claude/rules/data.md` (above all "Data Factory:
one place for each thing", the sections of DA3c1 and DA3g, "The build's ways"), `everywhere.md`, `ui.md`, `languages.md`,
`checks.md`, `docs/plan-data.md` Part A, and `docs/handoff-data.md` (D-4 and "Steps built": DA3c1, DA3g). Decisions from the
number the coordinator names in your opening message (`docs/adr/index.md`).

## The owner's words this step carries out (20 December 2026, about 21:35 to 21:45 UTC; a screenshot of the window)

- "currently, the pop-up option gives you all possible pages in the dropdown. I am thinking only the page that is relevant for
  linking should be shown so that we don't confuse the user... Keep the performance in your mind."
- "Only allow tables to link if they have common fields, and only those attributes to be available for the user to pick that
  can be linked. That way, the user knows what he can link, which page he can link, and which field he can link, so the user
  does not make any mistakes. That way, we also control the system by not allowing the user to link and have messy data."
- "Everything we change into the existing engine becomes the core engine, even if it's used in the dashboard and tiles. If it
  deviates and creates an issue, highlight it to me. I will make a decision."
- Asked how strong a match of values must be: **"Matching should not be based on the values. The matching should be based on
  the data source key field, that is, the header row... Linking based on values is always risky. I want a very strong, tight
  rule like [a spreadsheet program]. Key fields or the header row are the ones we will link to data sources. A header row may
  not necessarily be a key field, but linking should not be based on the values of the columns or rows."**
- Chosen (selectable prompts): a source that cannot be linked is left out, with **"One quiet line"** that says so; two columns
  that hold the same thing under different headers: **"Rename in Data Factory"**; must the column be a key on the other side:
  **"Any shared header"**.
- "Make sure error handling is managed well. For example, when a user renames, the user may enter a space in front of it or a
  space between two words, and then it's not the same. Also, educate the user in an easier way, without annoying them, about
  why the files are different: there is a space in front of the name, things like that. Give the best user experience from an
  error handling perspective."

## What the owner sees after DA3h

**The window Link with another file** (a data source's page, the tool `#ds-link`; the house window as it is):

- **"Link to"** lists only the data sources that have at least one column with the same header as a column of this one. The
  first is chosen.
- **"On the column"** is one list in place of today's two: the headers both have. Choosing one chooses the column on both
  sides. Nothing else can be picked, so no pick can be wrong.
- **Under it, as today, what was found**, now as information and no longer as what decides the offer: "219 of this data
  source's 220 Dealers are found in Sales. Its figures (…) become measures here." and whether the column is a key there: "Sales
  has one row for each Dealer" or "Sales has several rows for a Dealer: its figures are added up for each." With **none
  found** the link is not made, as today, and the line says why in plain words and what to look at ("No Dealer of this data
  source is found in Sales. The two columns have the same header but hold different things.").
- **One quiet line at the foot** (small, muted, never a warning's colour, nothing to dismiss), only when it has something to
  say, each part at most one sentence:
  - the sources left out: "2 other data sources share no column with this one: Stock, Budget plan."
  - **headers that are nearly the same** (by their text alone: one letter's difference, a plural, one inside the other), each
    with what differs and one button: "Nearly the same: Workshops here, Workshop in Sales. Rename to Workshop". The button
    renames this source's column (the act below) and the window offers the link at once.
  - a header both have that is not a grouping on one side: "Dealer ID is read as a figure in Stock. Make it a grouping in
    Column kinds to link on it."
- **No source can be linked**: the window is the same card as today's "No other source to link", with the quiet line's parts,
  so the reader sees why and what would help; never an empty list.
- **Add its figures here**, **Make a new dashboard of the two** and **Cancel** stay; the limit of six links and its words stay.
- The window's words say "this data source" and "the other data source" (it stands in the Data Factory), in the three languages.

**What "the same header" means** (said once in the Help, never as a message the reader must read): capitals, spaces (in front,
behind, two in a row, a space that cannot be seen), underscores, hyphens, full stops and other punctuation do not count;
letters and digits do. " Dealer ID", "dealer_id" and "Dealer-Id" are one header. Where two headers were read as the same though
they are written differently, the chosen column's line says so quietly: "Read as the same: “dealer_id” here, “Dealer ID” in
Sales."

**Rename a column** (new, on the data source's page, for a source of the reader's own):

- A tool **Rename a column** (`#ds-rename`) beside Column kinds, an icon tile as the others. Its window: **the column** (a
  list), **its new name**, and above the field **the headers of the reader's other data sources that this one does not have,
  as chips** ("Dealer · Sales"): a click takes the name, so the reader need not type.
- **What is typed is tidied, never refused for a space**: spaces in front and behind go, several become one, a space that
  cannot be seen goes; the window shows the name as it will be kept. Refused, each with one sentence beside the field while
  typing (the button waits, nothing pops up): an empty name; a name another column of this data source has (by the rule of
  the same header: "This data source already has a column Dealer."); a name over 60 characters is cut and said.
- **A renamed column** shows its new name everywhere this source is read (its page, its dashboards, a chart's lists); its
  charts, filters and links keep working, because the column's key does not change. Under the page's head a line **Renamed**
  beside Your columns and Linked: a chip a column, "Workshop → Dealer", its cross puts the file's own name back.
- **A newer file keeps the rename** (Upload, a folder's, a drive's file, Edit the figures): the column is found by the file's
  own header and named again. If the newer file no longer has that header, the rename waits, said on the chip
  ("not in the newest file"), and nothing breaks.
- The saved notice names what happened ("Column renamed: Workshop is now Dealer") with the one Undo where the page's other
  acts have it.

**A link made before this step** on two different headers stays and keeps working; it is listed under Linked as it is. It is
never removed and never re-judged.

**Nothing else changes**: how a link counts (the other's figures for each value, each value once), the limit of six, the
dashboards. No row of Admin Control (the owner's rule: core to data alone).

## What to build

- **The rule, pure and first** (`templates/sources.js`; "values in, values out"):
  - `PORTAL.sources.header(text)` -> the header as it is compared (the rule above; Unicode letters and digits kept, case
    folded; accents kept as written). `PORTAL.sources.tidy(text)` -> the name as it is kept (trimmed, spaces made one,
    invisible spaces removed, cut at 60).
  - `PORTAL.sources.linkable(mine, others)` -> `{ offers: [{ id, title, on: [{ a, b, label, as: [written here, written there] }] }],
    out: [{ id, title }], near: [{ id, title, a, here, there, why }], kind: [{ id, title, label, side }] }` from **the columns'
    headers and kinds alone** (`mine` and each of `others`: `{ id, title, cols: [{ key, label, kind }] }`, what
    `PORTAL.sources.record` already says of a source). It reads no row and no value. `near` by the headers' text only (an
    edit distance of one or two on the compared form, a plural's ending, one inside the other on a word's edge; say the rule
    you take as a decision, with its examples in the check).
  - `PORTAL.sources.renamed(d)` or the same inside `derive`: one place applies a source's kept renames to its labels, asked by
    the page, the dashboard and the record; never a second.
  - Which columns can link: what today's window lists (a grouping of the source, `dims`); a column of the reader's own
    (a group, bands) as today's window treats it. Say in your report what you found.
- **The window** (`templates/shell/documents.js`, `pgLink`): `others` and the two pickers come from `linkable`; `overlap` stays
  only for the line of what was found and the refusal at none; `best()` (the pair with the most values in common) is deleted:
  the first offer and its first header in this source's column order are chosen. The key's sentence from the one profile
  (`PORTAL.profile.of`, asked once through the ledger as the page does), never a second count. The window's ids: `link-to`
  stays; one `link-on` in place of `link-a` and `link-b`; `link-add` stays.
- **Rename** (`templates/shell/documents.js` beside `pgKinds`; handed as `PORTAL.shell.pages.rename`): kept in the source's
  record as values, `names: { <column key>: { from: <the file's header>, to: <the name> } }`, carried across a newer file with
  what the reader changed (`PG_CARRY` in `templates/ingest.js` and where a kept record is made from a read: find the one
  place), cleaned where kept values are read (unknown keys dropped, names tidied). The act through `pgSave` and `pgAgain` as
  Add a column does; the one undo as the page's other acts have it. `PORTAL.sources.record` says a renamed column
  (`was: <the file's header>`); the page (`templates/views/data.js`) draws the tool and the line Renamed.
  The sheet engine's steps (DA4a on; `PORTAL.prep`, DA4d) will read `names` as steps: keep it plain values so they can.
- **Words** in the three languages (`templates/shell/languages.js`); every sentence above through the app's words. **The
  Help**: the entry of Link with another file brought to the new window, a short entry "Why two files cannot be linked" (the
  same header; what does not count; nearly the same; a figure made a grouping), an entry for Rename a column; then
  `node tools/make-guide.mjs`.
- **Rules**: a section of its own in `.claude/rules/data.md` and in full in `docs/reference/data.md`, with the line **"One
  rule of what can be linked: every place that joins two data sources asks `PORTAL.sources.linkable` (the sheet engine's look
  up, DA4f; the rules across data sources, DA6); never by a look at values, never a second rule."** `docs/plan-data.md`: the
  step's note.
- **No change** to `templates/register.json` and none to how a link is counted (`linked` in `templates/views/sheet.js`).

## Shared files you touch, and how

- Two other workers of the data build run beside you: **DA3b3** (deletes the window Your data sources: `srcOpen` and its
  helpers in `templates/shell/documents.js`, the New menu's line in `home.js`, `sheet-sources` in `sheet.js`, words, Help) and
  **DA3c4a** (the page of a source of the portal's own: `route`, `idOf` and `record` in `templates/sources.js`, `srcRecord`
  and the factory in `documents.js`, the tools' row of `templates/views/data.js`, `home.js` about line 1641). Change only what
  is named here; merge `origin/main` before your first commit and before your last checks; after a merge of
  `tools/check-served.js` run `node --check tools/check-served.js` and keep both blocks; run the unit tests again after the
  last merge.
- `templates/shell/documents.js`, `languages.js` and `templates/ingest.js` are also the slides round's: touch only `pgLink`,
  the rename and `PG_CARRY`'s one word.
- Never `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Checks

- `tools/check-sources.mjs`, a part of its own: `header` (a space in front, behind, two inside, a no-break space, capitals,
  underscore, hyphen, full stop; digits and accents kept), `tidy`, `linkable` (only shared headers offered; a source with none
  in `out`; `near` with each of its reasons; a figure on one side in `kind`; no row or value handed in: the test hands sources
  without rows), **and its speed**: 200 sources of 200 columns each answered within a bound you set and say (it compares
  names only, so it is small).
- The walk: every block that opens the window (`link-to`, `link-a`, `link-b`: DA3c1's, DA3g's, the older "Link with another
  file" blocks) is brought to the new window with a note naming this step; where its two test files link on different headers
  the block renames first (which checks the rename) or uses a shared header; none is loosened. List each block you changed.
- A walkthrough block of your own, "Link by header; Rename a column (plan step DA3h", before the walk's end: three sources
  (one sharing a header, one sharing none, one with a nearly same header): "Link to" holds only the first; the quiet line
  names the second and offers the third's rename; one click renames and the link is offered; a header with a space in front
  and other capitals in a file is the same header; the line "Read as the same"; the rename's window (a chip taken without
  typing; a name with spaces in front and two inside kept tidy; an empty name and a name already there each said beside the
  field, the button waiting); the chip Renamed and its cross; a newer file keeps the rename; a link made on different headers
  before (planted as a kept record) still draws; none found is refused in words; 390 wide; French; no error.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-sources.mjs`, `check-profile.mjs`, `check-grid.mjs`, `check-parts.mjs`, `check-help.mjs`,
  `check-core.mjs`, `check-workspace.mjs`, `node tools/make-guide.mjs --check`, `python3 -m engine build` (commit `site/`),
  `python3 -m engine build --test`, and with `node tools/check-block.js "// ---- <first words>" "// ---- <the next block's>"`
  your own block and every block you changed, each once (name each with its result; one that failed on main before you is
  named as such, not fixed). Never the full walk.
- Screenshots (the window with offers and the quiet line; no source to link; the rename's window with its chips and each
  refusal; the page with Renamed; light, dark, 390 wide) looked at before you report; none in the repository.

## Done when

The pull request from `claude/da-da3h` into `main` is open (not a draft), mergeable, with the rules and the decisions written,
the plan's step noted in `docs/plan-data.md`, and you have sent the coordinator a report in plain words: what the owner sees and
where, what you built and deleted, each check and its result with the speed measured, the walk's blocks you changed, **anything
that deviates from the owner's words or creates an issue elsewhere (the owner decides)**, what you found that is not yours
(left, named), and any question for the owner. Do not merge.
