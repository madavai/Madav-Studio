# DC1: a column's card says where it is used, its formula and where it comes from (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The owner's
observation D-27 (`docs/handoff-data.md`, "a column's card says much more (D-27)": his words, his picture, the
proposal he said yes to). The first of two steps: this one builds the proposal's sections 1 to 3; DC2 builds the
deeper profile and the changes. **Starts after DH2 is merged** (both change the column's card in
`templates/views/data.js`). Read first `CLAUDE.md`, `AGENTS.md` (your role: worker), `.claude/rules/data-page.md`
(DA3e the column's card, DA3c1 the reader's own columns, DA3h a rename and what can be linked, DA3g a dashboard only
reads, DA4c1 `readers`, DH2), `.claude/rules/data.md` (the one profile, the build's ways, volume), `.claude/rules/
everywhere.md`, `.claude/rules/checks.md`; `docs/briefs/DA.md`. Decisions 9288 to 9297.

## The owner's words this step carries out

"This is an interesting capability, showing details on the right bar for a column, but I think we can show more
details, which helps the user, than just a few. What more can we show for a given column? If there is a formula
involved, we can show that. If this is used in a dashboard, which dashboard can we give a link to? What other
properties of this column can be shown there? It's a very interesting concept." To the proposal and its two steps:
"yes".

## What the owner sees after DC1

In a column's card (the one side panel, as today), three new sections, above Profile, each shut or open as the
panel's sections are:

1. **Where it is used**: every dashboard that draws on this column (a tile's measure, grouping or filter, a page's
   filter, a saved view), every chart placed on a slide or another page that reads it, by name, each a link that
   opens it (a dashboard with its tab; a slide in its presentation); the joins made by this column ("Joined with
   <source> by this column"); the columns of one's own whose formula, groups or ranges read it, each a link that
   opens that column's card; the checks that are on for it are the section Checks' as today. Where nothing uses it:
   one calm sentence, "Nothing draws on this column yet."
2. **Formula** (only for a column of the reader's own: Combine values, Ranges of a figure, Calculate): what it does
   in plain words (the words Add a column's line says, `#col-line`'s rule, never a second wording), the columns it
   reads, each a link to that column's card, and "Change it", which opens Add a column filled in as today's way
   allows (if today there is no way to change one, only to take it out, say so in your report and offer what exists).
3. **Where it comes from**: its place in the table (its letter once TE2 shows letters; until then "Column 3 of 24"),
   the file's own heading where it was renamed ("In the file: …", `names`), the file's name, "A column of your own"
   or "By a join with <source>" where that is so, and the other data sources that hold the same heading and could be
   joined by it (`PORTAL.sources.linkable`'s answer, each a link to that source's page).

## What to build, and where

1. **Rules first, pure** (`templates/sources.js`): grow `PORTAL.sources.column(record, key, facts, o)` (or a rule
   beside it, `uses`) to give these values from what is handed in: the records that draw on the source
   (`PORTAL.sources.readers`, `needs`; a drawn dashboard's `tpl`, `charts`, `filters`, the kept tiles), the source's
   `calc`, `links`, `names`, `labels`, and the other sources' heads. Values in, values out; no element; no row read
   (a column is named by its key in what a dashboard keeps: read how `rekey` and `adopt` name them; a chart on a
   slide by the way the shell lists every source's charts). `tools/check-sources.mjs`: a new part with small records
   and known answers, a column used nowhere, used by a tile, a filter, a join, another column's formula.
2. The shell hands over what the rule needs (`templates/shell/documents.js`, `PORTAL.shell.pages…`): one act that
   gives the readers' records as values; nothing kept, no row read; a dashboard whose record is not read yet is
   named from its head.
3. `templates/views/data.js`, `cardPaint`: the three sections as rows of values through `PORTAL.panel.build`
   (links are the house's link look, `ds-pg`); worked out when the card opens, never at a scroll, a sort or a key.
4. The Help's entry of a column's card (`templates/help/manual.json`, `node tools/make-guide.mjs`,
   `tests/help_steps.json`), the words in the three languages.

## Added before the start (23 December 2026)

- **DH2 is merged** (#793): the column's card's section Look also holds Row height and Changes (Undo, Redo), a change
  paints the card in place (`lookCard`, `CARD.pn`), and Place on… offers no new dashboard. Build on that.
- **A check of the card that comes and goes on `main`**: the walk's block "A column's card (plan step DA3e", its check
  "in dark the card is the dark panel; at 390 px it is the sheet from below and nothing runs sideways", fails about
  every second run (it reads a colour a fixed time after the theme changes). Mend it by the rule of
  `.claude/rules/checks.md`, "A check waits for the condition it reads": wait for the condition, never a fixed time;
  run the block three times to show it holds. If the app itself is slow to change the colour, say what you found.
- **The rule files**: `.claude/rules/data-page.md` stands at 197 of its 200 lines. Move the rules of a column's card
  (DA3e's part, DH2's lines about the card, and this step's) into a new pair, `.claude/rules/data-column.md` (the same
  `paths:` front matter as `data-page.md`) and `docs/reference/data-column.md`, word for word, and name the new rule
  file in the Data Factory row of `CLAUDE.md`'s table (that one row only: a split of rules already decided, no rule
  changed); `tests/test_rules.py` must hold (every line still in exactly one reference file).
- **Runs on Opus 5.6 at high effort** (the owner, 23 December).

## What not to do

- A dashboard still only reads: no data act lands on a dashboard (`tests/test_dashreads.py`).
- No second reader of a table, no second rule of what draws on a source, no new store key.
- Not the deeper profile, the format or the changes (DC2, TE). No row of Admin Control.
- Not `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`;
  the KPI engine's files (`views/sheet.js`, `views/lib/`) are read, not changed: section 17 works there (SP3); if
  the rule needs a line there, ask the coordinator first.

## Checks

- The unit tests (all), `python3 tools/tokens.py --check`, `node tools/check-sources.mjs`, `node tools/check-grid.mjs`,
  `node tools/check-help.mjs`, `node tools/perf/budget.js` (the `data.*` steps: opening a card reads no row and asks
  the profile as today; add a count if a new pass is made), `python3 -m engine build` (commit `site/`),
  `python3 -m engine build --test`.
- With `node tools/check-block.js`, each once: the walk's blocks of DA3e, DA3c1, DA3h, DA4j, DA3g, DH2 and a new
  block "DC1: a column's card says where it is used, its formula and where it comes from" (a source with a
  dashboard, a filter, a join and a column of one's own; each link opens its place; nothing used: the sentence;
  light, dark, 390).

## Done when

The pull request from `claude/da-dc1` into `main` is open (not a draft), mergeable, the rules written (one line each
in `.claude/rules/data-page.md`, in full in `docs/reference/data-page.md`), the decisions numbered, and you have
reported to the coordinator as the opening message says. Do not merge.
