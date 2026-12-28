# DA3e: a column's card on a data source's page, and Make a chart (the worker's brief)

Written 21 December 2026 by the data build's second coordinator (`session_01AxkzwXmNSnLKWiAv7BRyHJ`). The last part of DA3
(`docs/briefs/DA.md`, DA3; the mock `docs/briefs/mocks/data-journey.html`, moment 5: "A click on a column's heading lights it and
the side pane shows its card"). Runs **beside DA3p2b** (a source's rows read when opened: `templates/ingest.js`,
`templates/shell/documents.js` `pagesIn`, `pgLoad`, the router) and DA4a1 (the formula rules moved): stay out of those.
Read first `CLAUDE.md`, the rule files `.claude/rules/data.md`, `data-page.md`, `ui.md`, `kpi.md`, `everywhere.md` ("The core
engine and Admin control"), `canvas.md` only for what `PORTAL.inserts` and `PORTAL.sendto` are; `docs/handoff-data.md`, "Steps
built" (DA1a, DA2a, DA3a, DA3c1, DA3h). Decisions 9123 to 9127 (`docs/adr/index.md`: extend the data build's line). Runs on
Opus 5.5 at high effort.

## What the owner sees after DA3e

- **On a data source's page (`#data-<id>`) a click on a column's heading lights the column and opens its card in the one
  right panel** (`PORTAL.panel`, the same panel, place and format as on slides and dashboards; on a phone the house's sheet
  from below): the column's name and kind; **Kind** as a row of choices (today's Column kinds' rail for that column: a change
  is `pages.kinds` as it is, the reader stays on the page); **Profile**: the one profile's facts for that column (values,
  empty, distinct; for a figure smallest, largest, average; for a month the first and the last; for a grouping the commonest
  three with bars), from `PORTAL.profile`, asked once for the source (the ledger's `once`); **Make a chart**.
- **Make a chart**: the chart that column makes (`PORTAL.inserts.column`, the gallery Bring your figures already uses), shown
  small in the card; its button **Place on…** (`PORTAL.sendto`, the one Send to: a dashboard drawn from the source, a new
  dashboard of the source, or a slide), and the chart lands there live. Nothing is copied from the rows.
- **Admin Control**: Chart (`chart`) is a working switch in the Data Factory column (off: no Make a chart in the card; the
  card stays); Collect while reading (`collect`): on where a chart made here can be collected (the chart's own Collect, as on
  dashboards), else say in the report why it stays `later` and for which step.
- A second click on the same heading, Escape, or a click elsewhere shuts the card; a sort stays the heading's arrow (say how
  the two are told apart: e.g. the arrow sorts, the name opens the card; the grid's keyboard order kept).

## What to build

1. **The rule first, pure** (`templates/sources.js`, checked in `tools/check-sources.mjs`): `column(record, key, facts)` gives
   the card as values (name, kind, its kind's choices from `PORTAL.sources.KINDS`, the facts to show in order with their
   words from `PORTAL.profile.say`, the chart's description from `PORTAL.inserts.column`); never a second reader of the rows.
2. **The page** (`templates/views/data.js`): the heading's click (through the grid's own head, `PORTAL.grid`: add what the
   grid needs as a description, `onHead`, never a second head), the lit column, the panel's cards by `PORTAL.panel.build`.
3. **The register** (`templates/register.json`): `chart` `"data": "on"`, `collect` as found; asked through
   `PORTAL.core.allowed(row, "data")`; the guard (g) of `tests/test_core_engine.py` holds a row on there is asked there.
4. **Help and words**: one Help entry (`templates/help/manual.json`), French and Spanish (`templates/shell/languages.js`).

## What not to do

- No checks proposed (DA5), no steps (DA4), no edit of cells; no second panel, chart gallery or Send to.
- Do not touch `templates/ingest.js`, `pagesIn`, `pgLoad`, the router (DA3p2b) or the formula rules (DA4a1).
- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Checks

- The unit tests (all; again after your last change), `python3 tools/tokens.py --check`, `node tools/check-sources.mjs`,
  `check-grid.mjs`, `check-profile.mjs`, `check-core.mjs`, `check-register.mjs`, `check-help.mjs`, `node tools/make-guide.mjs
  --check`, `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`.
- A walkthrough block of your own, "A column's card (plan step DA3e", before the walk's end: the card opens on a heading's
  click with its facts equal to the profile's; a kind changed there keeps the reader on the page; Make a chart shows the
  chart and Place on… puts it on a dashboard drawn from the source and on a slide, live; Admin Control's Data column of Chart
  off hides Make a chart; light, dark and 390 px; no page error.
- With `node tools/check-block.js`: your block, and once each DA3a's, DA3c1's (Column kinds), DA2a's (the grid), DA0's
  (Admin Control) blocks and the block of Send to. Never the full walk.

## Done when

The pull request from `claude/da-da3e` into `main` is open (not a draft), mergeable, with the rules written (one line in
`.claude/rules/data-page.md`, in full in `docs/reference/data-page.md`), the decisions numbered, the step noted in
`docs/plan-data.md` Part A, and you have reported to the coordinator: what the owner can try and where, the checks with their
counts, the shared files changed, the decisions, the limits, and what failed on `main` and was left. **Push after every
commit.** Do not merge.
