# TE3b: the new ways to write a number, and a cell's style in one click (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). From the owner's D-23, second part, and the
lists "New, proposed" under Numbers and Look on the page he approved (https://claude.ai/artifact/3DineLojeY2n4SfJQEni91). Read `docs/briefs/TE.md`,
`docs/briefs/TE3.md`, `docs/briefs/TE1d.md` with their decisions, then `CLAUDE.md`, `AGENTS.md` (worker), `.claude/rules/data-sheet.md`, `.claude/rules/canvas.md` (S13c, N15b),
`.claude/rules/ui.md`. Decisions 9470 to 9483. Branch `claude/da-te3b`. Starts at TE3's merge.

## The owner's words

"On the right panel, there's a lot more to be included, for example, decimals, the number format, and accounting. A lot of things are missing. Make sure you're considering that, and
this is like an alternative to [a spreadsheet program]. And this has to be a central engine."

## What the owner sees (the card Number; the same on every table once TE4 is in, and drawn on a slide's and a dashboard's table from this step on)

- New live samples beside the ones there are: **Accounting** (the sign at the cell's left edge, brackets below zero, a dash for zero, figures one under another), **Text** (what is
  typed stays as typed: 00123 keeps its zeros, no figure is counted), **Scientific** (1.23E+04), **Fraction** (1 1/2; halves, quarters, eighths, tenths or up to two digits), **Duration** (26:30), and **One of your own**.
- **Thousands** on or off; decimals to 6 as today; a money's sign from the app's one list.
- **One of your own**: words before and after the figure ("0.0 kg", "Q" 3), built from three small fields with its sample above, never a code to learn; what a file brought in with a code of its own is read into it
  where it can be, and said where it cannot.
- **Dates**: with the weekday (Tue 15 Dec 2026), the month in full, a time with seconds.
- **Indent** in and out, and **words turned at an angle** (45 up, 45 down, straight up, straight down) in the card Look.
- **A cell's style in one click**, a card of six live samples: Title, Total, Good, Bad, Note, Input: each a look and a number's form from the theme's colours, legible in light and dark; Clear the look takes it off.
- Keys, in the sheet: Ctrl+Shift+1 number, 4 money, 5 per cent, 3 date, 6 scientific, 7 a frame round it, minus takes the borders off; Ctrl+B, I, U, 5 (struck through). In the Help's page of keys.

## How

- **A form is a value of the one list `NFS`** (`templates/cells.js`), cleaned by `nfOf`, written by `tfmt` and `tword`: a new `k` with its few values; nothing else decides how a figure is written. The slide's drawing,
  the sheet's `draws`, a chart that reads a table, the finder and the file writers take it by asking that rule. Accounting is two pieces of text on one line: the drawings lay `[left, right]`, one answer of the rule.
- **Text changes what a cell is**: a cell under it is no figure to `tnum`, a formula, a sort, a chart; say what happens to a cell that held a figure (it keeps its words) and to a formula put in one.
- **The kept value is small and strict**: the store's copy of the cleaner takes the new values (`functions/api/store.js`, `tools/check-store.mjs`); an older app shows such a cell as it is typed, never a crash.
- **To a file and back**: the spreadsheet writer writes each form's own code (`templates/canvas/tabletools.js`), `nfCode` reads it back to the same value; the presentation file writes the words as shown.
- A cell's style writes looks and forms, never a name that later changes them.
- Everything at volume as the forms today: a column's form held once (`wr`), no figure walked.

**Not here**: a style of a table saved as one's own, colour rules that colour a whole row (round 2), limits on typing.

## Checks

`check-cells` (each form, both ways, zero, below zero, rounding at the edge, a column, a formula's result), `check-canvas`, `check-store`, `check-tables` (file and back), `check-deckfile`; a walk's block "TE3b: …"
(each sample pressed, seen in the sheet and the same table on a slide, a file downloaded and brought in again, the keys, the styles), light, dark, 390 px, French and Spanish; the blocks TE3, TE2b, S13a, N15b, DA4g2, TE1d;
all unit tests, tokens, build. The start's ceiling is 6,430 KB: say the page's size.

## Done when

The pull request from `claude/da-te3b` is open, ready, mergeable, rules and Help written, reported to the coordinator with pictures. No product name of another company in any file. Do not merge.
