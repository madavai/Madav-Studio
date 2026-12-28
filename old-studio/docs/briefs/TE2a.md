# TE2a: choosing and moving in the sheet as in the best spreadsheet program (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Part of the one table engine:
read `docs/briefs/TE.md` whole first, then `CLAUDE.md`, `AGENTS.md` (your role: worker), `.claude/rules/data-page.md` ("A handmade
sheet on screen", "Formulas by clicking", "A click names a cell"), `.claude/rules/data.md`, `.claude/rules/ui.md`,
`.claude/rules/checks.md`; `docs/handoff-data.md`, D-23. Decisions 9342 to 9353. Branch `claude/da-te2a`. Starts once section 17's
EN6 is merged (EN2 is: a menu is `PORTAL.menu.open` alone).

## The owner's words

"In the edit cell, I need the user experience of [a spreadsheet program], where, with the mouse, I should be able to drag and select
multiple columns and multiple rows: that smooth flow ... Today, it's one-cell selection, so try to bring the best of all [its]
capabilities while playing with cells ... This is a significant topic for users to get addicted to this tool." His mock, which he
called good: https://claude.ai/artifact/3DineLojeY2n4SfJQEni91 (the working cells part).

## What the owner sees after TE2a (a data source, Edit)

1. **Choosing**: a drag across the letters or the numbers chooses several columns or rows, Shift and a click on a head a run of them
   (check what works today and mend what does not); Ctrl or Cmd with a click or a drag adds another range, column or row; Ctrl+A the
   table, a second time the whole sheet. A head that is chosen already, dragged, moves its columns or rows as today.
2. **It is plain what is chosen**: a strong frame round each range, a light fill in it, the cell in hand white with its own frame,
   the letters and numbers of the range lit; the square at the corner to fill. In light and in dark, by the house's tokens.
3. **The line under the sheet**: for the chosen cells Sum, Average, Count, Smallest, Largest (figures only where there are any), at
   once also for whole columns of 250,000 rows; a click on a figure copies it.
4. **The keys**: arrows and Tab as today; Ctrl with an arrow to the end of the data, with Shift choosing on the way; Home, End,
   Ctrl+Home, Ctrl+End; Page Up and Down; F2; Delete clears; Ctrl+D and Ctrl+R fill down and right; Ctrl+Space the column,
   Shift+Space the row; Ctrl+; today; Alt+Enter a new line in a cell if a cell may hold one (say so if not). Enter after a Tab run
   goes back to the run's first column. On a Mac Cmd stands for Ctrl.
5. **Copy and move**: a copied or cut range wears a moving frame until it is pasted or Escape; a range dragged by its frame moves (with
   Ctrl held it is copied), formulas following as the one engine says; a double click on the fill square fills down as far as the
   column beside it goes; a paste of a range copied here keeps formulas and looks, a paste from elsewhere reads as today.
6. **Smooth**: a drag at the sheet's edge scrolls on; at 250,000 rows by 50 columns nothing waits.
7. **On a phone or tablet**: a tap chooses, the range has two round handles to drag, a long press opens the menu as today.

## How it is built

- One selection, as values, in `PORTAL.cells` (`select`, `box`; several ranges in the form step TE1c gives, which the coordinator
  sends you): never a second in the grid. What an act takes of several ranges is TE1c's; where an act takes one alone, `why` says it.
- **How several ranges are written (TE1c's worker, 23 December; on `claude/da-te1c`, `templates/cells.js`)**: one selection keeps its
  shape `{ by: "cells" | "cols" | "rows" | "all", a, b }`; several are a plain list of these in the order chosen, `[sel, sel]`, no new
  field. `select(s, sel, how)` takes and answers one: Ctrl or Cmd and a click adds `select(s, null, how)` at the end, Shift grows the
  last. `box(s, sel)` one box, `box(s, [sel, …])` a list. The acts that take a list: edit, colour, look, nf, border, clear, merge, split,
  cv, dv, hide, show, replace, and `find`. One range alone: insert, delete, move, size, fill, text (copy), paste: for several, one act a
  range, a delete or an insert from the last line to the first, all one step of Undo.
- `templates/grid.js` (`sheetEdit`) draws and listens; the frames are few elements over the sheet, never a class on every cell of a
  range: a column of 250,000 rows chosen makes no row an element.
- The totals' line asks the engine once a selection, a column's figures kept until that column changes (the ledger's `once`), late
  where the range is large, never at a scroll.
- The formula bar's and the card's picking of cells (`ask`, `lit`) stay as they are; a click still names a cell while a formula is
  typed.
- A screen reader hears what is chosen (one quiet line, `role="status"`), the words in the three languages; the Help's page of keys.

## What not to do

No new format or panel (TE3), no drawing of number formats, borders or merges (TE2b), not the view's grid (TE2c, TE2d), no find and
replace (TE2f), nothing on slides' and dashboards' tables (TE4): but write nothing that only fits a data source, since TE4 uses it.

## Checks

A walk's block "TE2a: …": each of the seven with a real mouse and real keys, light, dark, 390 px; counts, not times: the budgets
`sheet.*` and new ones for a column chosen, a drag, the totals' line (`sheetRows`, `sheetAct`). The unit tests (all, again after your
last change), tokens, `check-cells`, `check-grid`, `check-menu` where there is one, `check-help`, build and commit `site/`, the test
page; the walk's blocks DA4a2, DA4a3, DA4b, DA4b2, DA4c1, DA3c3, FC1. `beforeAppKB` is 6,600: say what the page measures; past it,
stop and ask.

## Done when

The pull request from `claude/da-te2a` into `main` is open, ready, mergeable, the rules written (a line each; where a rule file is
near its 200 lines, ask the coordinator), pictures of a range, several ranges and columns chosen in light and dark sent with the
report: keys and gestures as a list, what differs from the best practice and why, counts, shared files, limits. No product name of
another company in any file. Do not merge.
