# FS2: a formula reads another data source, by its headings (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The second part of the owner's D-29
(`docs/handoff-data.md`), built as brainstormed. Read `docs/briefs/TE.md`, `docs/briefs/FS1.md` with its decisions in `docs/reference/data-formula.md`, D-4
and DA3h (linking by header alone), then `CLAUDE.md`, `AGENTS.md` (worker), `.claude/rules/data-formula.md`, `data-sheet.md`, `data-page.md`,
`data.md`. Decisions 9456 to 9469. Branch `claude/da-fs2`. Starts at FS1's merge (1de2ffff). Beside you: TE2c
(`templates/grid.js`, `cells.js`), TE3 (`views/data.js`' panel), section 17's cleanup CL7 and CL8 (they take lines out of `templates/sources.js` and
`shell/documents.js`: the bell, the old pages' uploads): merge `main` often.

## The owner's words

"Formulas like [a look-up] ... Make that easy ... the user selects the formula and then has a dropdown to select the header, rather than ... where you
have to go and click, click, click, click." "Matching should not be based on the values ... the header row" (D-4).

## What the owner sees

- In the sentences of the card Formula, every list of headings has, under this table's headings and the other lists of the sheet, **each other data source by its name with
  its headings**: "Bring [Price · Price list] from the rows where [Product ID] is the same as [this row's Product ID]". Only sources that can go with this table are offered first (a heading
  in common, `PORTAL.sources.linkable`), the others behind "Every data source"; with a search. The matching heading is proposed.
- The same for Add up where, Count where, Average where, and Share of the total: "Add up [Sales · Orders] where [Region] is [this row's Region]".
- **It is live**: when the other data source changes (Edit, a newer file, a watched folder), the figures follow, in the sheet and in every chart drawn from it.
- In the bar the formula reads as words one can type: `=XLOOKUP(A2, 'Price list'[Product ID], 'Price list'[Price])`; typing `'` offers the names. A source or a column renamed is followed.
- A source that is removed asks first, naming the columns that read it; a formula whose source is gone says so in words on its cell and keeps its last figures until it is changed.
- About this data and a column's card say where its figures come from, with a link; "Used on" of the other source names this one.
- **A column filled where its heading is empty is given one** ("Price"), with the same Undo (left over from FS1).

## How

- **One new kind of term in the one engine** (`templates/formula.js`): a column of a named table. It holds the source's id and the column's key, never its name: the name is drawn. The engine asks a
  place for the column (`reads`), as it asks a range, and keeps it as it keeps a range (its index and sums of FS1), forgotten when that source changed.
- **The kept text of a formula names the id and the key in one form the cleaner knows** (values, never code); older versions of the app read it as an error in words, never a crash.
- What reads what is one walk with the links and the drawn dashboards (`PORTAL.sources.needs`, `readers`): a source is in use when a formula reads it; its rows are loaded first (`pgLoad`) and
  the page says "Reading the figures…". **A loop** (this reads that, that reads this) is refused as it is made, in words.
- When a source is saved, those that read it are worked out again the way a save is (in slices, never holding the page) and their charts follow; at 250,000 rows on both sides: say the measures, guard by counts.
- **A table on a slide or a dashboard** has the same through the same card; a downloaded page or presentation carries the figures as they are.
- **Download a data source with its formulas**: a cell that reads another source is written as its figure, counted and said once, as DA4g2 does.
- The Admin Control row is `fcard`'s; no new one.

**Not here**: several sheets in one data source (round 3), names for ranges, lists that fill.

## Checks

`tools/check-cells.mjs` and `tools/check-sources.mjs` new parts (the term both ways, a rename, a source gone, a loop, readers and needs, the kept form cleaned by the store too: `check-store`); a walk's
block "FS2: …" with two data sources (each sentence, live after a change, a newer file, the bar typed by hand, removed, a chart that follows, the heading given), light, dark, 390 px, French; the blocks FS1, DA4b, FC1,
DA3h, DA4j, DA3p2b, DA3p2c, DA4g2, DH3; all unit tests, tokens, build, the budgets. The start's ceiling is 6,430 KB: say the page's size.

## Done when

The pull request from `claude/da-fs2` is open, ready, mergeable, rules and Help written, reported to the coordinator with pictures. No product name of another company in any file. Do not merge.
