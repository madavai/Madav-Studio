# DA1a: one profile of a table, the rules, and About this data reads them (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **A short session**: the rules, their
check, and one place that reads them. Read first: `CLAUDE.md`, the rule files `.claude/rules/data.md` (made by DA0), `kpi.md`,
`everywhere.md`, `checks.md`, `languages.md` (full text `docs/reference/<area>.md`, the part you change), `docs/briefs/DA.md` ("How
every step is built", "Working beside the slides round", "How a worker works with the coordinator", the step DA1), `docs/plan-data.md`
Part A (A1's row "A profile of the columns", A2's point 3, A3's row Profile), and the mock `docs/briefs/mocks/data-journey.html`,
moments 3 and 5. This file wins over the group brief. DA1b (Bring your figures' fact per column, the suggestion's shape) is another
worker's, after you: build nothing of it, but shape `PORTAL.profile` so that it needs no change there.

## What the owner sees after DA1a

**Nothing new.** About this data (a dashboard's window, opened from Needs attention: Quality and Dictionary; `openAbout` in
`templates/views/lib/widgets/reading.js`) says **exactly what it says today, word for word**, now from the one rule. The owner's
answer of 20 December 2026 ("Facts and checks in Data Factory", `docs/briefs/DA.md`, "Data Factory: the name, and one place for each
thing"): the new facts of a column are shown in the Data Factory only, never on a dashboard; About this data gains nothing here.
**No row of Admin Control** (the owner's rule: the profile is a data core capability).

## Rules first: `templates/profile.js`, `PORTAL.profile`

Pure: values in, values out; no page, no element, no clock, no store. Checked by `tools/check-profile.mjs`, run by
`tests/test_profile.py`, **written and passing before `reading.js` is touched**.

- **A table is plain values, and no row is copied**: the shape a page from a file already has, the record `page:<id>` and the
  reader's result alike (`{ rows, cols, dims: { <key>: [names] }, sums, avg, labels, month, kinds }`; a grouping's cell is the index
  of its name). Read `IN.any`'s result, `anyRead` and `pgKind` in `templates/ingest.js` for it, and say the shape at the head of
  `profile.js`. The engine's own pages (the test company's chargeback, people...) hand in the same shape through **one** adapter in
  `reading.js` (a measure that is no column of a row, today's `m.val(m.add(null, row))`, is handed in as a list of one number a row).
- **`of(table)`** -> for each column its facts as values: `{ key, label, kind, n, empty, distinct, unique (every row another value),
  min, max, mean (a figure), below (how many below zero), zero, first, last (a month), top: [{ name, n, share }] (the commonest, 5 at
  most), pattern (the shape most values share, a letter as "A", a digit as "0": "SO-000000"; none when under 80 % share it) }`.
  A name that says nothing (today's `EMPTYNAME`: empty, "not given", "... not given", "unknown", "n/a", "(none)", "tbd") is empty.
- **`quality(table)`** -> today's findings as values, in today's order and with today's thresholds (read `quality()` in `reading.js`,
  lines 22 to 61): a grouping not given (over 20 % red, else amber; with the member to show, `go`), a figure below zero (with their
  sum), a figure of zero (over 20 % amber, else a note), rows with no month, months with nothing between the first and the last (four
  named, then "and N more months"), a latest month under 60 % of the mean of the three before it, lines that stand twice
  (`PORTAL.ledger.twice` stays the one rule of that: its count is handed in, never worked out a second time).
- **`say(finding, o)`**: the one place the words of a finding are made (`o`: how a count, a share, a figure and a month are written
  and the word for a row, handed in by the place that draws, so a page's own money format and "line"/"record" stay). It gives today's
  `{ t, text, sub, go }` **word for word**.
- **`line(column, o)`** (DA1b shows it; the rule and its check are yours): the one fact of a column in a line, by a fixed order:
  empty on every row; unique on every row; for a grouping how many empty (when any) and how many values; for a figure how many below
  zero (when any) and its range; for a month the first and the last. The mock's moment 3 shows the tone ("212 empty · 14 values",
  "0 to 22,480", "3 below 0"). Its sentences go through the app's words (French and Spanish in `WORDS`).
- **`shape(profile)`** (DA1b uses it; the rule and its check are yours): what `PORTAL.register.suggest(shape)` takes (`measures`,
  `month`, `grouping`, `countries`...: `holds` in `templates/register.js`), from a profile.
- **Asked once per data**: a profile of 93,781 rows by 24 columns is worked out once (the ledger's `once`, as `twice` is: by the
  identity of the list of rows) and only when a window asks; never at a page's start and never on a draw. Say in your report the
  time it takes on `sample/brenvo/files/sales-orders.xlsx`.
- **`tools/check-profile.mjs`**: every fact on small tables made in the check; then on Brenvo's eight files
  (`sample/brenvo/files/`) and the untidy files of `tests/messy.py`, read by the page's own reader in Node as `tools/check-parts.mjs`
  does: the same table always gives the same profile; the counts add up (empty + given = n). **Quality's words unchanged** is proved
  on the page: before you change `reading.js`, take `quality()`'s and `dictOf()`'s answers on the test company's pages and on a
  Brenvo dashboard (a small script with Playwright on `.test/index.html`), and compare after; say the comparison in your report.

## Grows (no second reader of a table: `tests/test_core_engine.py`)

- **`reading.js`**: `quality()` and `dictOf()` ask `PORTAL.profile` (their own loops over the rows go); `QKEPT`, the book and the
  shapes they return to their callers stay (`attention()`'s "In the data" part, the Quality tab, `go`). The Dictionary's two tables
  stay as they are, column for column (the commonest three without a share, as today).
- **`templates/shell.html`**: one line, where `profile.js` is read (with the rules the engine needs; say where and why in your
  report: it must be there before the widgets ask, and it must not grow what the first screen needs: decision 4500).
- **Help**: nothing changes on screen, so no entry changes. **Words** in French and Spanish for `line`'s sentences (DA1b shows them). **Rules**:
  the area `data`'s two files gain the profile's lines (one profile; a table as plain values; asked once; the words in one place).
  `.claude/rules/data.md`'s `paths:` gain `templates/profile.js`, `tools/check-profile.mjs`. **And bring the two files up to date
  with the owner's answers given after DA0's worker wrote them** (`docs/briefs/DA.md`, "Data Factory: the name, and one place for
  each thing", its five points and the owner's words, word for word in the reference): the first line of "The owner's standing
  choices" still says the page is opened "from its dashboard's tools, from Your data sources and from a Data tile". `CLAUDE.md`
  stands at 149 of 150 lines: add nothing to it. Decisions: the next free number is 9003.

## Shared files you touch, and how

`templates/views/lib/widgets/reading.js`, `templates/shell/languages.js`, `templates/shell.html`. Small changes only; say each in
your report.

## Checks

The unit tests (in the background, once: about eleven minutes); `python3 tools/tokens.py --check`; `node tools/check-profile.mjs`,
`check-core.mjs`; **its own walkthrough block** "One profile of a table (plan step DA1a ...)" in `tools/check-served.js` (a
dashboard of the test company and one made from a Brenvo file: what About this data's Quality and Dictionary say equals what
`PORTAL.profile` answers for that page, and the profile is asked only when the window opens); rerun unchanged: the About this data
block (the comment "About this data: what is off in the page's data", near line 1299 of `tools/check-served.js`) and "Needs
attention". One screenshot of each tab, to show nothing moved.

## Done when

Quality's and the Dictionary's words are unchanged, from the one rule; the page is not slower to open; the guards pass; a fresh build equals `site/`; the pull request is ready, with `main` merged in.
