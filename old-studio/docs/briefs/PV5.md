# PV5: a quick bar at the cells (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). One of five steps the owner chose on 23 December from a mock he tried: `docs/briefs/mocks/panel-options.html` (open it in a browser: it shows layout and behaviour; its code is a mock, nothing of it is copied, the look is the house theme's). His words: `docs/handoff-data.md`, "THE TABLE'S PANEL, AS THE OWNER CHOSE IT". Read that item, `docs/briefs/PV1.md`, `docs/briefs/TE3.md`, `CLAUDE.md`, `AGENTS.md` (worker), `.claude/rules/data-sheet.md`, `.claude/rules/ui.md`, `.claude/rules/everywhere.md`. Decisions 9574 to 9579. Branch `claude/da-pv5`. Starts when TE2d (#891) is merged, after PV3 where it can (the bar's choices are shown by pointing too).

## The owner's words (23 December 2026, about 16:45 UTC)

"Quick bar is good. I would say a very small floating icon where you can minimize it into a small icon or bring that quick bar back. Try to give quick bar options that are most regularly used, like it is used in [a spreadsheet program]. Try to see what [it] uses. Try to give those capabilities in that quick bar so it's friendly for the user."

And, about 17:00 UTC: "Can you make the quick bar customizable, where the user can decide what they want to have in the quick bar, unless it is not too complex to do and does not impact the efficiency? Not all users may want to have the same quick bar options. Also, when an option has more than one (for example, left, right, [centre]), in the
quick bar, show the dropdown so that, on the icon on the right side, there is a small dropdown, and then it shows multiple options."

## What the owner sees

- **A choice of several is one button with a small arrow at its right**: the button does the choice last used (it shows which); the arrow opens the others as the app's one menu, the one in force ticked: Align (left, centre, right), Fill colour and Colour of the words (the theme's colours, None, and the Colours window), Borders (the gallery's
  choices), Sum (Sum, Average, Count, Largest, Smallest). Pointing at a line of such a menu shows it on the cells where PV3 is in. By the keys: the arrow key down on the button opens it.
- **Each reader chooses what the bar holds**: its gear opens the one list to tick (`PORTAL.ticks`) with **everything the right panel offers** (the owner: "whatever the right panel offers should be part of that list in the quick bar, so the user can choose"), under its cards' names, in the panel's order: the list is read from the cards' own values, never written a second time, so a tile added to a card is offered at once; ticked ones stand in the bar; "Back to the usual" gives the first set back. Kept on this device with the reader's other choices; nothing is sent. The bar stays one row: what does not fit
  the sheet's width goes behind one "more" arrow at its end, never a second row. It costs nothing while working: the bar is a list of names, read once as it is drawn.

- With cells chosen in a sheet being edited, **one small bar stands over the column letters, in line with the chosen cells** (never past the sheet's edges, never over a cell), with what is used most, as the small bar of the best spreadsheet program has it: words smaller and larger; Bold, Italic; Fill colour, Colour of the words (each the last colour used, a
  press on its small arrow the theme's colours); Borders (the small gallery); Centre; Merge and centre; Money, Per cent, Thousands apart; one decimal fewer, one more; Copy the look; Sum. The mock shows the row (`docs/briefs/mocks/panel-options.html`).
- **It floats, and the reader puts it anywhere** (the owner, about 17:10 UTC: "The floating quick bar has to be movable. The user should be able to drag and position it anywhere on the screen so that it does not annoy him. When the user clicks on the minimize button and it becomes a small icon, allow that icon to move and position wherever the user wants it to. For that
  minimize icon, make it an X cross. Once the quick bar is minimized to an icon, can you change it to an interesting icon, not just a symbol?"): taken by the dots at its start and dragged, it stays where it was put, whatever is chosen next, kept on this device; until it is moved it stands over the letters in line with the chosen cells; two presses on its dots, or
  "Back to the usual", put it back there. It never leaves the window, also when the window is made smaller.
- **Its last button is a cross: it makes the bar one small round icon**, a drawing of its own in the brand colour (a wand with sparks in the mock: `PORTAL.icons`, never an emoji, never the M), not a plain symbol; the icon is dragged anywhere the same way and stays there; a press on it brings the bar back at that place. Small or whole is kept on this device.
- Each does exactly what its tile in the panel does (the same act, the same greying with its reason, the same step of Undo, the same word on hover with its key); pointing shows a choice on the cells where PV3 is in.
- It is not there in the view (nothing can be changed there), while a cell's words are being typed, while a card is open big, or by touch (a finger has the panel's big tiles). On a data source whose data cannot be changed (LK1) the buttons that change data are greyed.
- **Switched off and on** in the sheet's right click and in Settings; kept on this device; a row of the core engine's table as every capability (`.claude/rules/everywhere.md`), with its Data switch, and the slides' and dashboards' when their tables have the sheet's edges (TE4b).

## How

The bar is a list of acts by their names, asked of `PORTAL.tcards` (`does`, `why`), drawn with the house's icon buttons; no act, word or icon of its own. Its place is worked out from the letters' row the sheet already draws; nothing is measured at a key.

## Checks

The walk's block "PV5: …": each button against its tile, the bar's place for a choice at the left edge, the right edge and scrolled sideways, off and on kept, not in the view, not while typing. `check-core`, `check-register`, `check-grid`, `check-cells`, tokens, build, all unit tests.

## Done when

Rules and Help written. No product name of another company in any file. Open a draft pull request, mark it ready when the checks pass, report to the coordinator with pictures (light, dark, 390 px) beside the mock. Do not merge.
