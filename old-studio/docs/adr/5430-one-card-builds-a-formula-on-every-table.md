# 5430. One card builds a formula on every table of cells

## Date

22 December 2026

## Status

Accepted

## The owner's words

"Keep the user experience great, with simplicity, and avoid the user typing. Do your best for the user to select, click, and use the
functionality." (A7 of the data build, 20 December 2026); "Data Factory now, slides later" (22 December 2026, on step DA4b). Within the
core engine's rule (observations 249 and 274): "Any capability works one way"; a capability is built once, for every surface. The task
as written for step FC1 (`docs/history/handover-section-17-part9.md`, "FC1's task, as it was written").

## The decision

- 5430: the card that builds a formula by clicks is ONE file, `templates/fcard.js` (`PORTAL.fcard(host)`): `fcSec` and its state moved
  out of `templates/views/data.js` as they stood. Each place makes its own card with its own state; no place writes a row of it again.
- 5431: a place is a host of five things: the cell in hand and what is typed in it (`cur`), a click in the table (`ask(fn)`), what a
  cell shows and would show (`shows`, `would`), the one act that puts a formula (`put`), a repaint (`paint`); and what it names: its
  ids' and keys' beginnings, the card's id and name there, the word its sentences use (`on`: sheet or table), `follows`, `type`.
- 5432: on the editing screen a press on a cell of the table chosen answers `ask` (`E.tbAsk`, in `cellsStart`): the cell in use does not
  move, nothing is typed, nothing takes the focus; a drag names the cells it passes (a dashed edge, `ed-task`); it ends when no table is
  chosen. A dashboard's own table is typed on the slide's own stage, so the same press serves it.
- 5433: a place that does not say when its cell in hand changes (`follows: true`, the editing screen) has a card that looks as it is
  painted: another cell in use, or other words in it (typed, Undo), is read afresh; the card's own picks never read it afresh.
- 5434: the cells the formula in hand names are lit on the table in the sheet's four colours (`ed-tlit`), asked of the card as the
  table's tools are laid, only where the card is allowed there.
- 5435: a function chosen from Every function begins in the table's own formula field (the card Formula, `#ed-tb-fm`), as it begins in
  the bar over the sheet.
- 5436: what is typed stands in a table's cell by one function, `tbFmIn`: the card's result before it is put and the put itself read it,
  so a formula that answers a day shows a day in both.

## What follows

`docs/reference/canvas.md` and `docs/reference/data-page.md`, step FC1; the record `docs/briefs/FC1-build.md`. The sheet looks and works
as before (the data build's two walk blocks are unchanged). No formula is read or written outside `templates/formula.js`
(`tests/test_cells.py`); that file is not changed. 5437 to 5439 are the next page.
