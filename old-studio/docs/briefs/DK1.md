# DK1: the window Column kinds can be searched, sorted and filtered (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The owner's observation D-30
(`docs/handoff-data.md`): "Add capability to sort based on column or functionality, or filter. This is helpful when there is a long
list of columns." The proposal there is built as it stands (the owner, away: "Any open point, go ahead with your recommendation").
Decisions 9354 to 9357. Branch `claude/da-dk1`. Starts once section 17's EN6 (one window) is merged. Read `AGENTS.md` (worker),
`.claude/rules/data-page.md`, `.claude/rules/ui.md`, `.claude/rules/everywhere.md`, `docs/briefs/DA.md`.

## What is seen

In the row that names the two columns ("Column / What it is") of the window Column kinds:
1. a field **Find a column**, narrowing the list as it is typed, by the column's name and its sample values;
2. **Column** sorts by a click: the file's order (as today, the first), A to Z, Z to A;
3. **What it is** sorts by kind (month, groupings, figures added up, averaged, left out), and beside it the kinds as a short rail with
   their counts ("Grouping 16", "Figure 7", "Left out 1"), a click showing only that kind, a second click all;
4. a line "5 of 24 columns" where not all show; where none fits, one calm sentence with a way back to all.

What was changed in a row that does not show is kept until Use these kinds, and the button says how many were changed. The counts
follow a change at once; a row whose kind was just changed stays where it is until the sort or the filter is pressed again, so
nothing jumps under the hand. The search, the sort and the filter end with the window; nothing is kept. With few columns (8 or
fewer) the row stays as it is today.

## How

`pgKinds` in `templates/shell/documents.js`; the rule of what shows in what order is pure, beside `PORTAL.sources.KINDS`
(`templates/sources.js`), checked in `tools/check-sources.mjs`; the house's field, rail and sort mark as they are, never new ones; the
three languages; the Help's line. The same list stands in Bring your figures (`.br-col`): if one function draws both, both have it; if
not, say so and leave it. A file of 200 columns stays smooth.

## Checks

A walk's block "DK1: …" with 24 columns (search, both sorts, each kind, a change kept while hidden, Use these kinds), light, dark,
390 px; the unit tests, tokens, `check-sources`, `check-help`; the blocks DA3c1, DA3h, DA1b. `beforeAppKB` stays under 6,600.

## Done when

The pull request from `claude/da-dk1` is open, ready, mergeable, one line in `.claude/rules/data-page.md` (near its 200 lines: say so
if it does not fit) with its text in the reference; report with pictures in light and dark. No product name of another company in any
file. Do not merge.
