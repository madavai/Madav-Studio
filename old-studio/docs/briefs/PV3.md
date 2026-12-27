# PV3: try it by pointing: the cells show a choice before the click (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). One of five steps the owner chose on 23 December from a mock he tried: `docs/briefs/mocks/panel-options.html` (open it in a browser: it shows layout and behaviour; its code is a mock, nothing of it is copied, the look is the house theme's). His words: `docs/handoff-data.md`, "THE TABLE'S PANEL, AS THE OWNER CHOSE IT". Read that item, `docs/briefs/PV1.md`, `docs/briefs/TE3.md`, `CLAUDE.md`, `AGENTS.md` (worker), `.claude/rules/data-sheet.md`, `.claude/rules/ui.md`, `.claude/rules/everywhere.md`. Decisions 9560 to 9565. Branch `claude/da-pv3`. Starts when TE2d (#891) is merged (the sheet's drawing is `templates/gridsheet.js` then).

## The owner's words

Chosen in a prompt: "Try it by pointing". "How to make the user experience awesome by making the user feel good to work?"

## What the owner sees

- The pointer rests on a number form, a colour (fill, words, a border's), a font, a cell style, a table style, a colour by value: **the chosen cells show it at once**, as they would be; the pointer leaves: they are as they were; a click keeps it. A tile reached by the keys shows it the same way.
- Nothing is kept, sent or put on the line of Undo while it is only shown; the formula bar, the totals and the panel's own lit tiles do not change; a chart drawn from the data never sees it.
- It never lags the pointer: shown within a frame or two of the pointer resting (about a tenth of a second of rest first, so a pointer passing over tiles shows nothing), on the cells in view alone, at 250,000 rows as at ten.
- By touch there is no pointing: a tap keeps it, as today. With reduced motion it is shown without any fade.
- What cannot be done for the cells in hand shows nothing and says its reason, as its tile does.

## How

- **A shown choice is the act itself, tried**: `PORTAL.cells` gives the sheet as the act would leave it (an act never changes the sheet it was given), the drawing draws that sheet in place of its own and draws its own again; never a second way of drawing a look, never a style written on a cell by the panel.
- One way for every host (`PORTAL.tcards` asks its host: `show(act)` and `unshow()`), so a slide's and a dashboard's table gain it with their host (TE4a, TE4b); the data source's sheet first.
- Widths are not fitted anew for what is only shown; nothing is measured.
- Counted in the budgets `sheet.*`: a shown choice draws the rows in view once and asks no column.

**Not here**: acts that change data or the sheet's shape (a sort, a delete, a formula) are never shown ahead; the Formula card's own first rows stay as FS1 made them.

## Checks

The walk's block "PV3: …" with a real mouse (move, rest, leave, click; a pass over six tiles quickly showing nothing; the keys): what the cells show at each moment, the sheet's kept value unchanged until the click, Undo one step after it; a filter on; a merged cell; 250,000 rows by counts and by time. `check-cells`, `check-grid`, `check-panel`, tokens, build, all
unit tests; the blocks TE2b, TE2c, TE2d, TE3, TE3b, PV1.

## Done when

Rules and Help written. No product name of another company in any file. Open a draft pull request, mark it ready when the checks pass, report to the coordinator with pictures (light, dark, 390 px) beside the mock. Do not merge.
