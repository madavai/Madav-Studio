# 38. Counting: move 1 of 5

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 31

## What we agreed

One small move for "Counting and data rules" (`packages/ground-counting`): 10 pieces cut out of other files. Totals, periods, pivots, checks and business rules. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/blocks.js`, lines 3108-3202 (about 95 lines): budget, burn-down, break-even.
   Put into `packages/ground-counting/src/blocks-budget-burn-down.ts`.
2. Take `old-studio/templates/blocks.js`, lines 2190-2271 (about 82 lines): records, pace, stock.
   Put into `packages/ground-counting/src/blocks-records-pace-stock.ts`.
3. Take `old-studio/templates/blocks.js`, lines 1788-1840 (about 53 lines): forecast, outlier.
   Put into `packages/ground-counting/src/blocks-forecast-outlier.ts`.
4. Take `old-studio/templates/canvas/guides.js`, lines 1076-1144 (about 69 lines): series. Step 30 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-counting/src/guides-series.ts`.
5. Take `old-studio/templates/canvas/guides.js`, lines 723-746 (about 24 lines): sort. Step 30 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-counting/src/guides-sort.ts`.
6. Take `old-studio/templates/canvas/tabletools.js`, lines 16-37 (about 22 lines): table as figures.
   Put into `packages/ground-counting/src/tabletools-table-figures.ts`.
7. Take `old-studio/templates/dive.js`, lines 20-58 (about 39 lines): which grouping comes next and what each level shows.
   Put into `packages/ground-counting/src/dive-grouping-comes-next.ts`.
8. Take `old-studio/templates/exact.for-ground-counting.js`: exact adding. Step 31 cut it out of `exact.js` (lines 37-54 of that file as it was read).
   Put into `packages/ground-counting/src/exact-adding.ts`.
9. Take `old-studio/templates/grid.js`, lines 75-260 (about 186 lines): rows filtered, searched and ordered; what a filter offers.
   Put into `packages/ground-counting/src/grid-rows-filtered-searched.ts`.
10. Take `old-studio/templates/howmade.js`, lines 16-20, 31 (about 6 lines): which word a total needs, and which form fits.
   Put into `packages/ground-counting/src/howmade-word-total-needs.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Counting and data rules" has one home, can be understood alone, and can be changed without touching the rest.

## Good looks like

- Every row of the list stands at its new place.
- Each new file is TypeScript, with its types.
- The old folder no longer holds what moved.
- None of the new files uses anything of a higher tier.
- The part is used only through its front door.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").
- `docs/reference/where-every-file-goes.md` shows these rows as moved.

## Ifs and buts

- A stretch cannot be cut out without changing what the app does: it stays where it is, and the reason is written on this step.
- Something it needs has not moved yet: that stays in the old folder and is reached through the bridge.
- A check that passed before fails after the move: the step is not accepted. The check is never changed by whoever builds.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list. Making one what is written twice (stage 8). Any new ability. Any change to what a person sees.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put).

### Agent understood

One small move: the rows of the list are taken from the copy and put at their new place as they are, not written again.

### Options and advice

None.

### Rows that stay (29 December 2026: untouched, each until the step named; the full lines stand in pull request 96)

- Row 1, in part: `leverOf`, `zoomOf`, `morphOf`, `storyOf`, `ticksOf`, `queueOf`, `relayOf`, `benchOf`, `spendOf`, `basketOf`, `reviewsOf`, `wpOf`, `NOTUP`: they write a member's figure through `PORTAL.exact.cell` and `PORTAL.motion`, or ask what the drawing asks. With step 88.
- Row 2, in part: `frame`, `phrase`, `aim`, `hitOf`, `recordOf`, `fewOf`, `starsOf`, `oneIn`, `lapsOf`, and what is set while the script loads. With step 88.
- Row 3, in part: `series`, `ahead`, `pairs`, `daysTo`, `poly`, `along`: the forecast writes a member's figure, the rest is the drawing's. With step 88.
- Rows 4, 5 and 6 (series, sort, a table as figures), whole: they ask the table's rules in `cells.js`. With step 43, or right after it.
- Row 8 (the exact adding), whole: `PORTAL.exact.on` is a live switch that `add` reads at every addition; a moved `add` would not hear it. With step 40 (`views/lib/widgets/lines.js`).
- Row 9 (rows filtered, searched and ordered), whole: it asks `PORTAL.filters`, `names`, `ledger`, `sources` and `kpiHost`. Right after step 41; three small rules of days of `sources.js` move only with step 136.
- Row 10 (which word a total needs), whole: it asks the reader's rule of a rate and the language in use. After steps 48 and 37.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-counting.md`. This is move 1 of 5 for this part.

## Tried

29 December 2026, by a reviewer who did not build it, in three looks. Pull request 96.

Each piece was read beside the old lines, and 1.75 million answers were compared in three time zones, with empty, negative, very large and very small values, odd types and names and figures of other languages.
One difference: `level`, handed something that is no chart description, threw before and answers now; nothing in the app hands it one. What `PORTAL.blocks` (184 names) and `PORTAL.dive` (14) offer is the same.
All 134 living blocks were drawn, read and written flat by both builds: over a million comparisons, none different.
Built fresh: 117 of `main`'s 121 built files are the same byte for byte; `index.html`, `sw.js`, `shell-blocks` and `shell-dive` differ, four made scripts are new, and they come before the script that asks them on the page and in both downloaded files.
In a browser beside `main`, into the shadow roots: 121,554 elements, none different in words, place, size or path, no error: home, four slides with 36 blocks, the editing screen with a target typed and undone, the presentation,
a dashboard with 36 blocks, filtered, ten charts dived into and back up, a downloaded presentation and dashboard. "Cards by status" was seen on a slide and a dashboard.
All 176 old check programs ran with something that notes who asks for a name that left: two do. Three older checks were behind and are changed as decided, each with its "Check behind" line: `check-blocks` (217 right, as on `main`), `check-dive` (10),
and `test_blocks`, which had stayed green and held less. 29 functions broken one at a time: the changed checks see what `main`'s see.
Three gaps were found and mended in the same pull request: `test_blocks`; 13 edges the part's tests did not see; two reasons and one name in the papers.
Six blocks of the walk, five pressed points (B60, F202, F333, F417, F721) and the budget of calls: right. The rows that stay are untouched and their reasons true. All 21 thin lines written as `G.PORTAL` by hand are right.
GitHub ran the old Studio's unit checks on `2f30438`: 208 of 208 files, none new red; three known ones were red beside others and right alone.
Not tried: the full walk. Known limits: two breaks of the part's tests can change an answer on input the app never gives (a month such as "2026-13" in `paceOf`; a chart with two groupings of its own asked with none used in order); the pieces answer both as before.
