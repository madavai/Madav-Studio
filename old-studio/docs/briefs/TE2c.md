# TE2c: the one heading row, sorting and filtering in the sheet (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Part of the one table engine: read
`docs/briefs/TE.md`, `docs/briefs/TE1c.md`, `docs/briefs/TE2a.md`, `docs/briefs/TE2b.md` with their decisions in the references, the owner's
D-24 (both parts), D-25 and "The owner's answers to D-22, D-23 and D-24" in `docs/handoff-data.md`; then `CLAUDE.md`, `AGENTS.md` (worker),
`.claude/rules/data-page.md`, the sheet's rules (`.claude/rules/data-sheet.md`, split off by TE2b), `.claude/rules/ui.md`,
`.claude/rules/themes.md` (observations 430 and 464). Decisions 9410 to 9421. Branch `claude/da-te2c`. Starts at TE2b's merge. FS1 is built
beside you (`templates/fcard.js`, `templates/formula.js`, lines of `templates/views/data.js`): merge `main` often.

## The owner's words

"I like the data source view. Just add a header and row count. I like the way the header row is displayed with the filter button with an
icon. Keep that. The same should be available in edit mode." On the heading's look (D-25): "No, let's keep it as of today with the tinted
option" (Settings > Design themes > Data > Header: Tinted or Plain, Header tint).

## What the owner sees (a data source, Edit)

- **Row 1 is the view's heading row**: each heading with its kind's icon, its name, its sort arrow and its filter button, drawn exactly as the
  page's view draws them today, under the letters and beside the number 1. A name is changed by typing in it, as every cell; `B2` stays the
  first row of data. A click on the name chooses the cell; the arrow and the button act.
- **The arrow sorts** the rows by that column, A to Z, then Z to A: one act that moves whole rows (formulas go with their row), one step of Undo.
  The arrow says how the column stands only while it still stands so.
- **The button filters** by the list the view has (values to tick with their counts and a search, a figure from and to, a month from and to),
  on the app's one list of things to tick. Rows left out are not drawn, the numbers jump and turn the accent colour, a line over the sheet
  says each filter as a chip with its cross and "118 of 250 rows".
- **What is done with a filter on touches the rows that show, and only those**: a colour, clear, fill, copy, delete rows, replace all, the tidy
  tools, the line of sums. What cannot be done so says why. Typing in a filtered column does not make its row vanish until the filter is
  pressed again ("Apply again" in its list).
- **A row with a merged cell is not sorted or filtered**, said in words, as decided.
- **Both here and in the page's view the heading wears the theme's Header option** (Tinted with the theme's tint, or Plain); a sheet that
  has a table style of its own keeps that style's heading, the icons and buttons legible on it. Light, dark, every built-in theme.

## Decided for the owner (he is away: "go ahead with your recommendation")

- In Edit a sort moves the rows, as in a spreadsheet program; in the page's view it stays an order of the reader's own that is not kept.
- A filter set in Edit is kept with the sheet, as a slide's table keeps its own; **it hides rows and never takes them out of the data**: every
  chart still counts them, and the line over the sheet says so once.
- No search field in Edit: Ctrl+F is it (TE2f).

## How

- **One heading cell**, one function that both modes call (the read grid's `head()` in `templates/grid.js` is where it is written now), never a
  second drawing. The kind of a column by its number (`colId`): the record's own, a new column's by the reader's own rule, asked once.
- The acts are the engine's (`sort`, `filter`, `order`, `plan` of `PORTAL.cells`); the two forms of a filter's value (the grid's and the
  table's) become one here: say which stays and how the other is read. No formula engine, order or list beside those there are.
- "The rows that show" is the box as a list of runs, made in one place that every act asks; at 250,000 rows with half of them left out no act
  may make a list a row for each cell: guard by counts (`sheet.*` budgets), say the measures.
- The theme's option is read where a dashboard's table reads it (`--dt-head` of the holder), no value of its own in a stylesheet.

**Not here**: the page's view becoming this sheet (TE2d), a column's card in Edit (TE2d), the panel (TE3), a slide's or a dashboard's table (TE4).

## Checks

A walk's block "TE2c: …" with each of the above, both modes' heading compared as drawn, light, dark, 390 px (a finger's button), French;
`check-cells` (acts over the rows that show, against the same act on a sheet of those rows alone), `check-grid`, `check-help`, all unit tests,
tokens, build; the blocks TE2a, TE2b, TE2f, TL1, DA4a2, DA4a3, DA4c1, DA4e1, DA3a, DC1. The start's ceiling is 6,430 KB: say the page's size.

## Done when

The pull request from `claude/da-te2c` is open, ready, mergeable, rules and Help written, reported to the coordinator with pictures (the view's and
the sheet's heading side by side, a filter on). No product name of another company in any file. Do not merge.
