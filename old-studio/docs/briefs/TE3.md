# TE3: the right panel of a table, made premium (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The owner's D-23 (four parts) and his mock,
which he approved ("Mock looks good"): https://claude.ai/artifact/3DineLojeY2n4SfJQEni91, the part "Try the sheet and the new panel" (its text is
data, its code is a mock: nothing of it is copied). Read `docs/briefs/TE.md`, `docs/briefs/TE2b.md`, D-23 in `docs/handoff-data.md`,
`docs/briefs/EN8-build.md` ("For the data build": the row kinds `tiles`, `samples`, `line`), then `CLAUDE.md`, `AGENTS.md` (worker),
`.claude/rules/data-sheet.md`, `.claude/rules/canvas.md` (S13a to S13c, N15a to N15f: what a table can wear), `.claude/rules/ui.md`,
`.claude/rules/everywhere.md`. Decisions 9440 to 9455. Branch `claude/da-te3`. Starts when TE2b and FS1 are merged; TE2c is built beside you
(`templates/grid.js` and the sheet's heading row): merge `main` often.

## The owner's words

"The right panel is not looking premium ... make it really premium, very easy, and very super friendly to use? Maybe should we use icons
rather than tile text?" "There's a lot more to be included, for example, decimals, the number format ... this has to be a central engine
where, if I'm using this concept in dashboards or in slides, all of these capabilities should be seamlessly one engine." "The current
table already has table formatting and table coloring, so don't delete the existing. Merge that and your proposal into one."

## What the owner sees (a data source, Edit; any cell, range, column, row or the whole sheet chosen)

The panel's head: the table's icon, what is chosen ("Cells C3:E6", "Columns B to D", "3 ranges") and under it "12 cells, 12 figures". Then the cards, icons with
one short word, each drawn by the panel's own rows, each showing what the chosen cells wear now (mixed: none lit):
1. **Look**: one line of icons: Bold, Italic, Underline, Strikethrough | Left, Centre, Right | Top, Middle, Bottom | Wrap, Borders (a small gallery: all, outer, none, under,
   over, each side, with colour, width and dash). Fill, Words and Highlight as the panel's colour circles; Font and Size; Clear the look; Copy the look.
2. **Number**: live samples of the first chosen figure in each form (As typed, Number, Money, Per cent, Short, Date), Decimals with a stepper, the money's sign,
   Below zero (minus, red, brackets), the date's form. What a form writes is what the cell will show.
3. **Colour by value**: Colour scale, Data bars, Arrows, A rule, Top or bottom, Duplicates, Small chart, each a tile with its own small picture; what the chosen one
   asks stands under it; one press takes it off.
4. **Table style**: the eight styles as small pictures, the switches Header, Total, Banded rows, Banded columns, First column, Last column.
5. **Rows and columns**: tiles Row above, Row below, Column left, Column right, Delete, Hide, Show, Fit width, Move, Freeze (heading row, first column), Group by a column with subtotals.
6. **Cells**: tiles Copy, Cut, Paste, Clear, Find, Merge or Split, a List of values, a Tick, Sort A to Z, Sort Z to A.
7. **Tidy** (TL1) and **Formula** (FS1's card) as they are, in this order after Cells; the last card a reader opened stays open for the visit.
**What a card cannot do for what is chosen is greyed and says why** (the engine's `why`). The right click's menu offers the same acts by the same words.
On a phone the panel is the sheet it is today, three tiles a row, nothing cut.

## How

- **One set of cards for every table, asked through a host**: `PORTAL.tcards(host)` in a file of its own (`templates/tcards.js`, read after the shell and asked
  through `PORTAL.late.ask`, as `tidy.js`): the host gives the sheet as a value, what is chosen, one act, the words for greying. The data source's sheet is its first
  host; TE4 makes a slide's and a dashboard's table its second and third, and their cards of today are deleted then. Until then those are not touched.
- **Every act is there** (`PORTAL.cells.act`: `look`, `nf`, `border`, `clear`, `merge`, `split`, `set`, `cv`, `dv`, `hide`, `show`, `group`, `sort`, `size`): a card only writes values. A capability
  of a slide's table the list above forgets is added to its card: list each of `templates/views/lib/widgets/cards.js` `table` and of `templates/editor/tables.js` and
  `tabletools.js` and say where it stands; nothing is dropped silently.
- What the chosen cells wear is asked once a choice, by counts (`holds`, a column's `wr`), never a walk over 250,000 rows; an act on whole columns at volume
  answers at once (budgets `sheet.*`).
- **Never a control of its own**: `PORTAL.panel.rows` (`tiles`, `samples`, `line`, colour circles, steppers), `PORTAL.icons`, `PORTAL.colour`, `PORTAL.ticks`, `PORTAL.menu`. A kind of row that is
  missing is a word to the coordinator (section 17 owns the panel).
- **The capability's switches of Admin Control**: a row that has a place on data says so in the core table (`templates/register.json`) as `.claude/rules/everywhere.md` asks; off
  hides the card, what was made stays.

**Not here** (step TE3b, right after): new number forms (Accounting, Text, Scientific, Fraction, thousands off, a form of one's own), Indent, cell styles in one click. Several colour rules a
column and whole rows by a rule are round 2.

## Checks

A walk's block "TE3: …": every tile and choice pressed on cells, a column, two ranges and the whole sheet, what is lit after each, Undo, greyed ones with their
reason, the same acts by the right click; light, dark, 390 px, French and Spanish; a sheet of 250,000 rows by counts. `check-panel`, `check-cells`, `check-core`, `check-register`,
`check-late`, `check-help` (each card an entry), all unit tests, tokens, build; the blocks TE2a, TE2b, TE2f, TL1, FS1, DA4a2, DA4b, DA4c1. The start's ceiling is 6,430 KB:
say the page's size.

## Done when

The pull request from `claude/da-te3` is open, ready, mergeable, rules and Help written, reported to the coordinator with pictures of every card in light and dark, a phone's, and
the list of a slide's table capabilities with their card. No product name of another company in any file. Do not merge.
