# PV4: a card opened big, as a window in the middle or a tray under the sheet (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). One of five steps the owner chose on 23 December from a mock he tried: `docs/briefs/mocks/panel-options.html` (open it in a browser: it shows layout and behaviour; its code is a mock, nothing of it is copied, the look is the house theme's). His words: `docs/handoff-data.md`, "THE TABLE'S PANEL, AS THE OWNER CHOSE IT". Read that item, `docs/briefs/PV1.md`, `docs/briefs/TE3.md`, `CLAUDE.md`, `AGENTS.md` (worker), `.claude/rules/data-sheet.md`, `.claude/rules/ui.md`, `.claude/rules/everywhere.md`. Also `docs/briefs/FS1.md`, `docs/briefs/FS2.md`, `.claude/rules/data-formula.md`. Decisions 9566 to 9573. Branch `claude/da-pv4`. Starts when TE2d (#891) and FS2b (#892) are merged; PV1 gives the cards their form beside you.

## The owner's words

"Working in data is complex, and let us say the user is working on formulas. The right panel section is too congested. Maybe we want to give the user zoom-out for that tile, and it comes in the center of the screen. The user can work in a bigger view and then close it." Of the two ways in the mock: "Both are great. Can you give this
option for the user to decide, because on the phone, the center window is good? On the laptop, the tray under the sheet, when working with formulas, is good. Somewhere on the tile, give the user both if it is not too complex." And, with a picture of the mock's window and an empty place marked in a row: "I'm very particular about spacing and
alignment. Whenever you have a window, center the window. Make sure the spacing is even on the right panel."

## What the owner sees

- **Every card of a table's panel has one small button in its head that opens it big**; the same card, the same rows, the same state: nothing is a second card. Shut (its cross, Escape, the button again) it is back in the panel as it stood.
- **Two places, the reader's choice**: a **window in the middle** of the screen, or a **tray under the sheet** that leaves the sheet in view. One button in the big view's head moves it from one to the other; the choice is kept on this device. The first time: the tray for Formula on a computer, the window for the others; **on a phone always the
  window** (from below, as every window there).
- **The window steps aside**: with "Pick cells" pressed (and whenever the Formula card asks for cells) the window shrinks to one bar at the foot, the sheet is free, each press on a cell answers the card, and one press brings the window back. In the tray the sheet is free all the time.
- **The Formula card uses the room**: the sentences at the left, the sentence in hand with its parts as lists of the headings in the middle, the answer for the first rows and "Found for 118 rows, not for 2." under it, This cell and The whole column at its foot; the field for a formula typed by hand over them all. The other cards lay their groups side by side.
- **Spacing and alignment, measured**: the window stands exactly in the middle of the screen; it is as wide as its card asks, never wider; inside, every group stands on one grid of columns, a group as many columns wide as it has tiles, **every row ending at the same right edge**, one gap between tiles and between groups, the same margin on all four sides.
  **Every tile is the same size as every other, in every card's window and tray, and the same as in the panel wherever the room allows** (the owner, 23 December, about 16:40 UTC: "in those pop-up screens or on the right panel, try to keep tile sizes consistent wherever possible so that it looks more organized"): a window is made wider or narrower by whole columns, never by stretching its tiles. A value's control takes the rest of its row. In the tray the card stands in the tray's middle on the same grid.

## How

- **The card's own body is moved, never made twice**: the panel's builder keeps one set of rows; the big view is another place and another layout for them (how many columns a card asks and where each group stands there are values the card says, read by one rule). A slide's and a dashboard's table gain it with their host; the data source's sheet first.
- The window is the app's one window (`PORTAL.win.open`), the tray a part of the page under the sheet that takes its height from the sheet (the sheet keeps at least eight rows in view; else the window is offered alone); nothing new floats. Focus goes in and comes back; Tab stays inside the window; the tray is reached by one key from the sheet.
- While a card is big, its place in the panel says so in one line; the panel's other cards work as always.
- Words in three languages; after the shell; the start's ceiling is 6,430 KB.

## Checks

A check that measures, for every card in both places, at 1280, 1440 and 1920 wide and 390 px: the window's middle against the screen's (0.5 px), each row's right edge against the card's, the gaps, the four margins; one tile size over every card's window and tray; that a row moved big and back is the very element (one set of ids); picking cells with the window aside and in the tray; the choice kept over a
reload; a phone. The walk's block "PV4: …" with pictures. `check-panel`, `check-cells`, `check-help`, tokens, build, all unit tests; the blocks FS1, FS2, FC1, TE3, TE3b, PV1, TE2d.

## Done when

Rules and Help written; the rule for every window (centred, equal gaps, rows that end at the edge) written once in `docs/reference/ui.md` in the owner's words with its line in `.claude/rules/ui.md`. No product name of another company in any file. Open a draft pull request, mark it ready when the checks pass, report to the coordinator with pictures (light, dark, 390 px) beside the mock. Do not merge.
