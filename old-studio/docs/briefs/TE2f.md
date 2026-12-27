# TE2f: find and replace on the sheet (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Part of the one table engine: read
`docs/briefs/TE.md`, `docs/briefs/TE1c.md` (its decisions in `docs/reference/data.md`: `find`, `replace`), `docs/briefs/TE2a.md`, then
`CLAUDE.md`, `AGENTS.md` (worker), `.claude/rules/data-page.md`, `.claude/rules/data.md`, `.claude/rules/ui.md`,
`.claude/rules/canvas.md` (N15d: a slide's table has find and replace: the same words and choices). Decisions 9378 to 9383. Branch
`claude/da-te2f`. TE2b draws the sheet's looks beside you in `templates/grid.js` and `templates/views/data.js`: merge `main` often.

## The owner's words (D-28)

"In edit mode, I need an option to Ctrl+F, search, and edit, like [a spreadsheet program] provides you ... search, and edit based on a
word, or that flexibility to play with data is a key."

## What the owner sees (a data source, Edit)

Ctrl+F (Cmd on a Mac), or a search icon in the row of the formula bar, opens one slim bar over the sheet, never a window over it:
- **Find**: as it is typed, every hit is marked in the sheet, the first one chosen and brought into view, "3 of 128"; Enter and Shift+Enter
  go on and back; Escape shuts it and leaves the cell in hand.
- **Replace** (Ctrl+H opens it unfolded): Replace (this one, then on to the next) and Replace all, which says "128 replaced", one step of
  Undo; what cannot be replaced (a formula's result) is counted in words.
- Behind one icon: match capitals, the whole cell, only the chosen cells, look in formulas.
- In the page's view (not editing) Ctrl+F puts the caret in the search field there is, with what was chosen; nothing else changes there.
- On a phone the bar is one row with its replace row under it.

## How

The rule is the engine's (`find`, `replace` of `PORTAL.cells`), in runs with the page's turn between, so 250,000 rows by 50 columns never hold
the page; the hits a list of places kept until the sheet changes; marks only on the rows in view (few elements, as TE2a's frames). The bar
is the house's own controls. The same bar must serve a slide's and a dashboard's table with TE4: write nothing that only fits this page.
The browser's own Ctrl+F is taken only while the sheet or its bar has the keys.

## Checks

A walk's block "TE2f: …" (each of the above, light, dark, 390 px, a sheet of 250,000 rows by counts), `check-cells`, `check-grid`,
`check-help` (the keys page names both keys), the unit tests, tokens, build; the blocks TE2a, DA4a2, DA4b, DA4c1, DA3a. The start's
ceiling is 6,430 KB: say what the page measures.

## Done when

The pull request from `claude/da-te2f` is open, ready, mergeable, rules written (`.claude/rules/data-page.md` is at 198 of its 200 lines: put
the sheet's line where there is room and say where), reported to the coordinator with pictures. No product name of another company in any
file. Do not merge.
