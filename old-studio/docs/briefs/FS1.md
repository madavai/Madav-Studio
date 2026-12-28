# FS1: a formula is a sentence with headings, first part (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The owner's observation D-29
(`docs/handoff-data.md`: his words; the ideas given to him, points 1 to 3), built as proposed (he, away: "Any open point, go ahead with
your recommendation"). Read `docs/briefs/TE.md`, then `CLAUDE.md`, `AGENTS.md` (worker), `.claude/rules/data-page.md` ("Formulas by
clicking"), `.claude/rules/data.md`, `.claude/rules/canvas.md` (N15c, FC1: the card `templates/fcard.js` is one for the sheet, a slide's
and a dashboard's table), `.claude/rules/ui.md`; the decisions 9156 to 9163, 5430 to 5439, 9342 to 9353 in their references. Decisions
9396 to 9399 and the block after it the coordinator gives (9400 on, `docs/adr/index.md`: add the row). Branch `claude/da-fs1`. TE2f and
TE2b are built beside you in `templates/views/data.js` and `templates/grid.js`: merge `main` often.

## The owner's words

"Formulas like [a look-up] ... Make that easy ... the user selects the [look-up] formula and then has a dropdown to select the header, rather
than [a spreadsheet program], where you have to go and click, click, click, click. Make those formulas intuitive ... where the user has to
understand the formula."

## What the owner sees (the card Formula, in a data source's sheet and in a table on a slide or a dashboard)

The card asks "What should this cell show?" as today, with a field to search by what one wants or by a function's name, and new cards:
- **Look up**: "Bring [Price] from the rows where [Product ID] is the same as [this row's Product ID]": every part a list of the
  table's **headings**, the matching heading proposed (the same heading rule, `PORTAL.sources.header`); where another part of the sheet
  holds the list (its own headings to the right or below), that table can be chosen by its headings; what to show where nothing is
  found ("Not found", empty, words of one's own).
- **Add up where**, **Count where**, **Average where**: "Add up [Sales] where [Region] is [North]" with one or two conditions; the
  condition's value a list of the column's own values, a figure with greater, less or between, or this row's own.
- **Share of the total**, **Growth against the row above**, **Running total**, **Rank**.
- **If … then** with its condition by headings.
A sentence is read as it is built, in plain words with the chosen parts as chips; **the first three rows' results show before it is put**,
and for a look-up "found for 118 rows, not for 2". Then **This cell** or **The whole column** (every row under the heading, one act, one
Undo). A cell or a range can still be picked by a click for every part, as today: headings are offered first, never the only way.
A formula made so opens again as its sentence; one written by hand that says the same does too.

## How

- What is put is an ordinary formula of the one engine (`templates/formula.js`), written with cells and whole columns (`C2:C120`, a `$` where the
  part must not move), so it works everywhere, downloads as a working formula, and follows inserts and moves: never a second kind of
  formula. A function that is missing for it (two conditions: SUMIFS, COUNTIFS, AVERAGEIFS; RANK) is a line of the one table `FNS`.
- A new card is a line of `CARDS` with its branch of `pkRead` and `pkWrite` (as step DA4b's rule says), its headings a new kind of part
  the host answers (`heads()`): a sheet with headings in row 1, a slide's table with its head switch; without headings the letters stand.
- At 250,000 rows a whole column of look-ups must not be a search a row: an index of the looked-up column made once and kept until it
  changes (the engine's kept ranges); say the measure, guard it by counts.
- Lists are the house's (`PORTAL.ticks` or the menu), never a new one; the words in the three languages.

**Not here**: a look-up from ANOTHER data source (step FS2: live, by its headings); lists that fill; formula sentences on a file's own column
in use (DA4c3).

## Checks

`tools/check-cells.mjs` new parts: each card written, read back, its answer on small sheets; the counts at volume. A walk's block
"FS1: …" in the sheet and on a slide's table (each card, the first rows shown, This cell, The whole column, Undo, opened again), light, dark,
390 px, French; `check-canvas`, `check-tables`, `check-help`, `check-late`, the unit tests, tokens, build; the blocks DA4b, DA4b2, FC1, N15c,
TE2a, DA4g2. The start's ceiling is 6,430 KB: say what the page measures.

## Done when

The pull request from `claude/da-fs1` is open, ready, mergeable, rules and Help written, reported to the coordinator with pictures and the list
of cards with the formula each writes. No product name of another company in any file. Do not merge.
