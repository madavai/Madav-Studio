# RC1: the right click holds what people use every day (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Branch `claude/da-rc1`. Decisions 9688 to 9695. Starts when TE4a (#903), ER1 and the first of XH1's pull requests are on `main`. Read `docs/handoff-data.md` ("CAPTURED, 23 December 2026, about 21:55 UTC: THE RIGHT CLICK"), `docs/briefs/PV5.md`, `XH1.md`, `TE3b.md`, the rules `data-sheet.md`, `ui.md`, `everywhere.md`, `docs/briefs/DA.md`.

## The owner's words

With a picture of the window Format Cells of [a spreadsheet program], its tab Number boxed: "Do we have this right-click number? For most of the options on the right panel, at least the most important ones that are used every day by users, we should make sure we have it."

## Today (`PORTAL.tcards` `menu`, main at b2bfde2e)

Copy, Cut, Paste, Clear; Sum; insert and delete rows and columns, hide on whole lines; Sort A to Z, Z to A; Merge, Split where they can. No number form, no look, no filter, no formula.

## What the owner sees

1. **Lines in the order of use, each with its icon, its key at the right; a line with a small arrow opens its choices beside it** (on a phone under it): Copy, Cut, Paste, **Paste only** (the values, the look, turned; XH1's acts) | Insert, Delete, Hide (what is chosen says rows or columns; cells alone offer both) | **Number** (the twelve forms with the cell's own figure as the sample, one decimal fewer and more, thousands; its last line opens the card) | **Look** (Bold, Italic, Underline; Align; Fill colour and Colour of the words as the theme's circles; Borders; Cell style; Copy look, Clear look) | **Sort and filter** (A to Z, Z to A, Only this value, Not this value, Filters on or off) | **Formula** (Sum, Average, Count, Largest, Smallest; Build a formula, which opens FV1's panel) | Merge, a list, a tick | Clear (the words, the look, all) | **Format cells…** with Ctrl and 1: the panel opens at Number.
2. **On a letter or a number of the edges** the lines that fit: insert, delete, hide, show, width or height, fit, freeze up to here, sort, filter, Number, Look; on a heading the filter and the column's card.
3. At most twelve lines at the first level; nothing greyed that never applies there; what cannot be done now greyed with its reason.
4. **A form by its code**: under Your own the card Number takes a code typed as in a spreadsheet (`#,##0.00;[Red](#,##0.00)`), read by the one reader of codes (`nfCode`), shown on the cell's own figure before it is kept; a code with a part no form here has is refused in kind words that name the part; a short list of ready codes to start from. It is kept as the form it reads to, never as a code beside it.
5. The same menu on a slide's and a dashboard's table, through the same cards; what a page's table adds (Copy the look, Find and replace, Remove the table) stays.

## How

The menu is read from the cards' own rows, as the quick bar is (`quick()`): no act, word or icon of its own; one list says what stands in it and in which order. The app's one menu (`PORTAL.menu`), its second level a menu beside it by the same component: if it has none, ask the coordinator before adding it (section 17's file). By keys: the menu key and Shift and F10, arrows into and out of the second level, a letter jumps.

**From XH1's second part (added 23 December 2026)**: its line "Paste only" (the values, the look, turned) stands in the menu already: laid out with the rest, never a second one. And one line of the menu switches the offered word off and on ("Offer words from this column"; XH1's report says where its switch is read), kept on this device.

## Checks

The walk's block "RC1: …": every line pressed by a real mouse against its tile in the panel; cells, a row, a column, a heading, the corner; the samples; a code read, one refused; a phone's long press; light, dark, French; a slide's table. `check-cells` (codes both ways), `check-cards`, `check-help`, tokens, build, all unit tests; the blocks TE2a, TE3b, TE4a, PV5, XH1.

## Done when

Rules and Help written. No product name of another company in any file. Open a draft pull request, mark it ready when the checks pass, report to the coordinator. Do not merge.
