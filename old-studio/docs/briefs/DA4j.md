# DA4j: Add a column and Join made plain (the worker's brief)

Written 22 December 2026 by the data build's third coordinator (`session_01AxkzwYqAvZUTbuVSdqqAjA`). A small step. Read D-21
in `docs/handoff-data.md` first, then `CLAUDE.md`, the rule files `.claude/rules/data-page.md` ("The columns' acts on a data
source's page"), `data.md` ("One profile of a table"), `ui.md` (the one rail, the one field, the right panel's rows),
`languages.md`, `everywhere.md`, `checks.md`, and `docs/briefs/DA.md` ("How a worker works with the coordinator").
Decisions 9200 to 9207. Runs on Opus 5.5 at high effort. **Two parts, one pull request: Add a column, then Join.**

## The owner's words this step carries out

- 22 December 2026 (D-21), on the window "A column of your own" opened on a copy of Sales (it stood on Order ID, 51,683
  values): "Explain to me this concept of different options in adding a column. It's a bit confusing". Then: "improve the
  starting column and the three names in Add a column"; chosen: **"Combine values / Ranges / Calculate"**; and: **"Keep it
  simple and easy for the user to use it."**

## What the owner will see (say it so in your report; look at each in light, dark and at 390 px)

Home > Data sources > a source from a file > Add a column (`#ds-column`; the window of `pgColumn` in
`templates/shell/documents.js`):
1. **The three choices read "Combine values", "Ranges of a figure", "Calculate"** (the one rail, each with its icon), in
   French and Spanish too; every other place that names them (the Help, the chips under "Your columns", what a column's
   line says, the rules) uses the same words.
2. **One line under the rail says what the chosen one makes, with an example made from this source's own columns** (fixed
   frames through the app's words, the names `translate="no"`): Combine values: "Puts several values of one column under
   one name, for example Denmark and Sweden as one group." (two real values of the column it opens on); Ranges of a
   figure: "Sorts a figure into ranges, for example Order value under 500, 500 to 2,000, and more." (a real figure, round
   ends from its smallest and largest by the one profile); Calculate: "Works out a new figure for every row from two
   figures, for example Revenue minus Cost." (two real figures; with fewer than two figures the choice stays in its place,
   greyed, with its reason).
3. **Combine values opens on the grouping with the fewest different values, two at least** (Channel or Country on Sales),
   never on a column that is a key or nearly one (as many values as rows, by the one profile's facts asked once); the
   list "Values of" offers the groupings in that order, each with its count, the key-like ones last. Ranges opens on the
   first figure that is added up; Calculate on the first two figures.
4. **Simple to use**: the Name's hint proposes a name from what is chosen ("Country groups", "Order value ranges",
   "Revenue minus Cost") which the reader may type over; "Put the ticked values in it" waits greyed until a value is
   ticked and a group's name typed, and says why on hover and on a tap; nothing else is added. Count the clicks for one
   group of two countries before and after and say them in your report: it must not be more.

## The second part: Join, very simple (the owner, 22 December 2026, D-21)

On a picture of the window "Link with another file": "This also, keep it simple. The objective is to join two tables";
then: **"Remove all that unnecessary text in the middle of the tile. The user will know which tile and which tables he or
she wants to join. Keep it very, very simple. So, don't offer. Make a dashboard out of it here. Data source should be data
source. We should not mix dashboard and data source, and data source in dashboard."** How far: **"Delete from the
codebase"**.

**What the owner will see** (a source's page > the tool `#ds-link`; `pgLink` in `templates/shell/documents.js`):
1. The window's title reads **"Join with another data source"**, with no lead sentence under it; two rows only: **"Join
   with"** (the data sources that can be joined, the first chosen; its rows count beside it as today) and **"By the
   column"** (the headers both have, the first chosen); then the main button **"Join"** and Cancel. Nothing else stands in
   the window: no sentence of what was found, no line of the sources left out, no "Nearly the same" lines and no "Rename
   to …" buttons, no "Make a new dashboard of the two".
2. The tool's words on hover read "Join with another data source"; the line of chips on the page reads **"Joined"** (was
   "Linked"); French and Spanish too; the Help says the same words.
3. Where no data source can be joined, the same small card says one short sentence ("No other data source of yours has a
   column under the same header.") and Close; nothing more.
4. Only where nothing at all would be found (no value of the column is in the other) the window still refuses in one
   short sentence under the rows, as today; a join never fails silently.

**Deleted from the codebase**, with their words in three languages, styles, Help text and checks: `#link-quiet` and its
four parts (`out`, `near` with the buttons "Rename to …", `kind`), the sentence of what was found, "Read as the same", the
window's lead, the button "Make a new dashboard of the two" and the code only it used. **What stays**: the rule of what
can be joined (`PORTAL.sources.linkable`, by header, never by values: DA3h's rule 1 and 2 stand), Rename a column as its
own tool on the page (`#ds-rename`), a dashboard made "of the two" before (it keeps drawing: `of` two sources is read as
before; say in your report what still makes or reads one), how a join counts (`linked`), the kept `links`. Parts of
`linkable`'s answer nothing reads any more (`out`, `near`, `kind`) go from the rule and its check too, if nothing else
asks them (say what does). The id `#ds-link` and the kept key `links` do not change; DA3h's lines in the rule files and
the reference are rewritten to say what holds now, with the owner's words above.

## What to build

- The rule of where it opens and in what order, pure, in `templates/sources.js` (`PORTAL.sources.columnStart(record,
  facts)` -> `{ group: [keys in order], band: key, calc: [a, b], eg: { group, band, calc } }`: values for the frames,
  never sentences), from the one profile (`PORTAL.profile`, asked once through the ledger, never a second reader of the
  rows); checked in `tools/check-sources.mjs` (a new part: a key column is last, a column of one value is not offered
  first, a source with no figure, with one figure, with no grouping).
- The window (`pgColumn`): the three names, the line, the order, the hints, the greyed states; what is kept (`calc` kinds
  `group`, bands, formula) is not changed, so every column made before reads as before.
- The words in `templates/shell/languages.js`, the Help's entry in `templates/help/manual.json`
  (`node tools/make-guide.mjs`), the rules in `docs/reference/data-page.md` and one line each in
  `.claude/rules/data-page.md` (it is near its 200 lines: split by subject if needed, as `tests/test_rules.py` says).
- The walk: the blocks that open Add a column and press its choices by their words are brought along (find them:
  `grep -n "Group values\|Bands of a figure\|pt-kind\|ds-column" tools/check-served.js`), and your own short block.

## What not to do, and who else is in these files

- No new kind of column, no formula language, no panel in place of the window (that is step DA4c3); nothing on a
  dashboard (`tests/test_dashreads.py`); never `templates/canvas/`, `templates/editor/`, `templates/present/`,
  `templates/deckfile.js`, `templates/brand.js`. No row of Admin Control.
- Merging around you today: DA4h (#686: `srcLead`), DA3p2d (#673: the store, `PORTAL.sources.parts`, one line of
  `pgCells`), DA4c1 (#684: `pgCells`, `pgRetype`, `pgNewer`, `PORTAL.sources.state`, `edits`), DA3d3 (`brOpen`,
  `shell/templates.js`), DA4a3 (`templates/cells.js`, the sheet). Stay in `pgColumn` and your one new function; merge
  `origin/main` before your first commit, at each merge the coordinator announces and before your last checks. **Push
  after every commit.**

## Checks

The skill `check-step`: the unit tests, `python3 tools/tokens.py --check`, `node tools/check-sources.mjs`,
`check-profile`, `check-help`, `node tools/make-guide.mjs --check`, and with `node tools/check-block.js` the blocks you
changed, DA3c1's the blocks of DA3h (Link by header; Rename a column) brought to the simple window, and your own new block "DA4j: Add a column and Join made plain". Each block once. Report as `docs/briefs/DA.md`
says, with where each change is seen, step by step from the home.
