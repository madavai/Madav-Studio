# CC1: a column's card, compact, by the panel's rule; Make a chart and the Checks button leave (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Branch `claude/da-cc1`. Decisions 9592 to 9599. It starts when PV1 (#910) is on `main`: the card is drawn with PV1's tiles, never with tiles of its own.

## The owner's words (23 December 2026, about 18:25 to 18:45 UTC; in full in `docs/handoff-data.md`, the three items "CAPTURED, 23 December 2026, about 18:25 / 18:35")

- "I think we do not need a separate tile and a sidebar for checks. This can be covered every time a user selects a column: the right panel that opens up. In that, for each column, the checks can also be shown. Let's avoid unnecessary, too many things, which is kind of duplication." Chosen: "Off the screen, no mark".
- "Why do we need to make a chart at a column level? It doesn't add real value. Also, on the right column, there's a lot of space used between different lines. I think we can represent this in a little more compact manner. That way, scrolling can be reduced." Chosen: Make a chart "Off the card and out of the code".
- "Follow the same design that we are building it for the right panel in edit cells, so it looks consistent. Tile size and everything. Let's use a consistent approach."
- On the mock (`docs/briefs/mocks/column-card.html`: open it in a browser; it shows layout and behaviour, its code is a mock, nothing of it is copied): "Build the compact card".

## What the owner sees

1. **A column's card is built by the rule of the table's panel (PV1)**: every group a heading on top, what it offers under it from left to right; a tile is an icon over a short word, four in a row, every tile the panel's one size; one colour, the brand colour; the same gaps as the table's panel, measured.
2. **About this column**: its facts as four tiles of a value over its word (as the mock: Kind, Filled, Different, Empty; for a figure or a day the four that say most, by one rule in `PORTAL.sources.column`, never chosen by hand); the pairs that remain (Shortest and Longest, and the like) two on a line; Kind stays changeable as today (a press on its tile opens today's choice). Every fact of today stays reachable: what does not fit the tiles and the line stands behind "Show all", never deleted (DC1's and DC2's facts: where it is used, its formula, where it comes from, the deeper profile, "Show them").
3. **Most common**: five values, each one line with its bar and its count; "Show all n" opens the rest in place; a press on a value does what it does today.
4. **Look**: one row of tiles: Hide, Fit width, Hold here (Let go when held), Sort (the heading's own sort, each press the next of its states, the tile lit while sorted). On a phone Move left and Move right stay, as tiles.
5. **The rows' size and the look's Undo and Redo**: they are the table's, not the column's. **Never remove a capability**: first find where the reader reaches them in the view and in Edit without the column's card. If the table's own panel (`templates/tcards.js`) offers them in both, they leave the column's card. If in the view nothing else offers them, they stay in the card as one more row of tiles under the heading "Rows" (Small, Usual, Large, Undo; Redo beside it), and you say so in your report: the coordinator tells the owner.
6. **Checks**: the column's switches as today, in the card only.
7. **Make a chart leaves, with its code**: the card's group "Make a chart", its small chart (`cardShot`), Place on… and Collect (`cardActs`), their words in `templates/shell/languages.js`, their styles, their Help, their rules, their checks. What other places still use stays (`PORTAL.sendto`, the basket, `PORTAL.sources.column`'s other values): delete only what nothing reads any more, and name each thing deleted in your report. The core table's row `chart`: its Data column says what is true after this (if nothing in the Data Factory column makes a chart any more, by the table's own way of saying so; ask the coordinator before changing a row's meaning for slides or dashboards).
8. **The Checks button of the page's head leaves, with its side panel of all columns** (`tool("ds-health", …)`, `chkPaint` and what only it uses, in `templates/views/data.js`). The checks themselves, a data source's health on its tile, the check of a newer file, "In Checks" lines that lead to a check (they now open that column's card at its Checks), and the issues stay. No mark in a heading.
9. With this the card of a usual column fits a laptop's screen without scrolling (the mock: 673 px against 1,307).

## How

- `templates/views/data.js` (the card), `templates/sources.js` (its values), the tiles of PV1 (`templates/tcards.js` or where PV1 put the tile builder: use it as it is; if a line of `templates/panel.js` is needed, ask the coordinator first: it is section 17's).
- Rules first: `.claude/rules/data-column.md` and `docs/reference/data-column.md` (the lines of DA3e's Make a chart and DH2's "The rows' size… stand in the column's card" are reworded or retired on purpose: `tests/rules/retired.txt`), `.claude/rules/data-page.md` for the head's button, Help.
- A check that leaves with what it checked is removed with a line in your report; never a check skipped to get green.
- One Edit for every data source is being talked through with the owner: change nothing of when Edit is greyed.

## Checks

The walk's block "CC1: …": the card of a text column, a figure, a day and an ID: every tile one size and the size of the table's panel's tiles (measured), four in a row, gaps equal, no "Make a chart", the card's height against the window, "Show all", each Look tile against what the old button did, the head without the Checks button, a check's line opening the column's card at Checks; light, dark, 390 px. The blocks DA3e, DH2, DC1, DC2, DA5a, DA5b, TE2d brought up to date and passing. `check-sources`, `check-core`, `check-register`, `check-help`, tokens, build, all unit tests. By hand with a real mouse.

## Done when

Rules and Help written. No product name of another company in any file. Open a draft pull request, mark it ready when the checks pass, report to the coordinator with pictures (light, dark, 390 px) beside the mock and the list of what was deleted. Do not merge.
