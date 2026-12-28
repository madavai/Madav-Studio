# FV2: one formula panel however it is reached; a formula column wears the sign (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Branch `claude/da-fv2`, QB2's worker, right after QB2 is merged. Decisions 9772 to 9775. Read `docs/briefs/FV1.md`, `.claude/rules/data-formula.md`, `data-sheet.md`, `everywhere.md`.

## The owner's words (23 December 2026, about 23:01 to 23:05 UTC, on FV1 in the app)

1. (A picture: a whole column chosen in Edit, a red box round the card Formula at the foot of the right panel, unfolded with "Shows the smallest of a heading..., Put it in A1, Start again".) "Even if a user clicks a formula on the right side, it should take them to the formula right panel that you have developed. The user experience has to be the same whether the user navigates from the formula icon on the top or directly in the right panel."
2. "And the formula icon on the top of the window, make it brand color filled."
3. (A picture: a column "Running total of Cost of goods (EUR)" made with a formula, a red box round the Σ in its heading.) "If a column is created using a formula, use the F icon (formula icon) with a small tile icon with band color fill." (Read as: brand colour; told to him.)
4. "When data is downloaded to [a spreadsheet program], only the header text gets copied. None of these icons get copied, to keep it simple."

## What is built

1. **The card Formula of the right panel leads, it no longer unfolds.** Its row stands where it stands, with its sign and name, and what the cell or column holds in its own words at the right ("Smallest"); a press anywhere on it opens the panel for formulas (`fmOpen`), exactly as the sign on top does: same first screen, same formula filled in where the cell holds one, same cross and Escape back, the panel then as it was left. Every other way that opens the card today (the menu's Formula..., the quick bar's, Find a setting, PV2's "it opens what fits", Sum's "Another total", a column's card) goes the same one way. What only the unfolded card could do and the panel cannot is looked for first and named in your first message; nothing is lost. Dead code of the unfolded form on a sheet goes with it.
2. **The sign on top is filled with the brand colour always**, its drawing in the brand's own contrast colour, by the same form as the quick bar's tile (QB2): hover and pressed say whether the panel is open. In light, dark and every design theme; its contrast measured.
3. **A column whose cells are made by a formula shows the ƒ in its heading in place of its kind's icon**: a small tile filled with the brand colour, the ƒ in the contrast colour, in the same slot (`gd-k`) and no wider than it, in the view and in Edit; its hover says "Made with a formula: adds up Units where Country is France" by the formula's own sentence, then the kind as before. What counts as such a column is one pure rule in `PORTAL.sources` or `PORTAL.cells` (most of its filled cells under the heading hold a formula of one form; a single formula in a column of typed figures does not), asked once per sheet value, never at a scroll or a key. A column of the reader's own made by Add a column wears it too. A column's card says it at its tile Kind; its kind can be changed as before.
4. **Downloads write a heading's text alone**: true today; a check holds it for every kind of download, a copy to the clipboard and "Every tab, one workbook" (MS1a), with a formula column in it.

A table on a slide and on a dashboard has the unfolded card (TE4a). Say in your first message what it takes for the panel to stand there by the same code; it is built here only if it is small, else it goes to TE4b.

## Checks

Each of the four first as a check that fails; `check-fhow`, `check-cells`, `check-sheetface`, `check-sources`, `check-panel`, `check-help`, tokens; the blocks FV1, PV2, QB2, PV5, FC1, FS1, FN1, TE3, TE4a, CC1, DA4g1; all unit tests with the budgets on your own machine; pictures in light, dark, 390 px, French.

## Done when

Rules and Help written in the owner's words; no product name of another company in any file; a draft pull request, ready when the checks pass; a report with pictures and counts. Do not merge.
