# 39. Counting: move 2 of 5

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 34, 38

## What we agreed

One small move for "Counting and data rules" (`packages/ground-counting`): 10 pieces cut out of other files. Totals, periods, pivots, checks and business rules. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/ingest.js`, lines 1121-1156 (about 36 lines): front page totals.
   Put into `packages/ground-counting/src/ingest-front-page-totals.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
2. Take `old-studio/templates/notice.js`, lines 32-117 (about 86 lines): what counts as a spike or a record, and which period is over. Step 33 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-counting/src/notice-counts-spike-record.ts`.
3. Take `old-studio/templates/sortcard.js`, lines 11-20 (about 10 lines): an own order begun, laid on the values there are now, and kept. Step 34 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-counting/src/sortcard-order-begun-laid.ts`.
4. Take `old-studio/templates/sources.js`, lines 405-484, 569-748, 1353-1411 (about 319 lines): own columns, changes, headings, health.
   Put into `packages/ground-counting/src/sources-columns-changes-headings.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
5. Take `old-studio/templates/thennow.js`, lines 18-39 (about 22 lines): which years and months may be compared, and the two chosen.
   Put into `packages/ground-counting/src/thennow-years-months-may.ts`.
6. Take `old-studio/templates/timeplay.js`, lines 27-60 (about 34 lines): which months a frame shows, what each act does.
   Put into `packages/ground-counting/src/timeplay-months-frame-shows.ts`.
7. Take `old-studio/templates/versdiff.js`, lines 14-128 (about 115 lines): two states of a sheet compared. Step 34 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-counting/src/versdiff-two-states-sheet.ts`.
8. Take `old-studio/templates/versions.js`, lines 95-135 (about 41 lines): rows and columns of two states matched.
   Put into `packages/ground-counting/src/versions-rows-columns-two.ts`.
9. Take `old-studio/templates/viewer.js`, lines 88-158 (about 71 lines): adding up, order.
   Put into `packages/ground-counting/src/viewer-adding-up-order.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
10. Take `old-studio/templates/views/lib/widgets/beside.js`, lines 19-27 (about 9 lines): figures of several measures or years side by side.
   Put into `packages/ground-counting/src/beside-figures-several-measures.ts`.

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

### Rows that stay (31 December 2026: untouched, none for the work on checks; each reason tried by the reviewer)

- Row 1, `front` in `ingest.js`: nobody asks for it, and it only counts the record of a fixed reader that is left behind (decision 22). By the coordinator's word of 31 December 2026 it stays in what is left of `ingest.js`, beside those readers, and goes when they go; no step takes it.
- Row 4, in part, `perLaid` in `sources.js`: the only piece that writes into the record it is handed, and it asks `bare` and `noted` of `ingest.js`, which have not moved; in strict a frozen record would stop it with an error where today it passes. With step 136.
- Row 9, a file's summary in `viewer.js`: `lay` gives `S`, `C`, `MI` and `DIM` other values for each source of a downloaded file. With the step that moves `viewer.js`.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-counting.md`. This is move 2 of 5 for this part.

## Tried

None.

- 31 December 2026, the reviewer of pull request 113 (`session_01R7sWUJX2DUZECihZFuEcyU`), who did not build it: "Step 39, signed by its reviewer on 44ebc85, 31 December 2026. Fresh build of the branch and of `main`.
  Every moved function compared with the old line by its syntax tree: the same, but for the names of parameters that change their kind and what is handed in.
  2.18 million made-up questions of my own on four pieces (notice, versions, versdiff, sources), old lines loose, new ones strict, and again with everything frozen: none answered otherwise; breaks put in on purpose were seen.
  In a browser beside `main`, into the shadow roots, 10,530 compared, none different. Walk blocks FR-N, FR-B, HF5, CP1a, VS1e, VS1c green; points C1, C40, D77, D78, F342, F345, F421, F566 right. The 38 red programs have `main`'s count with their lines.
  Signed again on 39634f4, 31 December 2026: the older checks changed exactly as decided, the nine new questions each red with their piece broken, the built Studio the same byte for byte as on 44ebc85."
- Checks that held less and are whole again with the reviewer's lines (decision 83): check-notice, check-thennow, check-timeplay, check-beside, check-sources, `test_sources.py`, `test_cells.py`, `test_srctabs.py`, `test_daycases.py`, `test_formfollow.py`.
  The reviewer knows of none that holds less now.
- Not checked: the full walk; dark and phone width.
