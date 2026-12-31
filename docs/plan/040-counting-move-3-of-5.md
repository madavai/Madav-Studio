# 40. Counting: move 3 of 5

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 18, 20, 21, 39

## What we agreed

One small move for "Counting and data rules" (`packages/ground-counting`): 9 pieces cut out of other files. Totals, periods, pivots, checks and business rules. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/lib/widgets/dctl.js`, lines 168-193 (about 26 lines): does a line pass the filters; the what-if's factor.
   Put into `packages/ground-counting/src/dctl-does-line-pass.ts`.
2. Take `old-studio/templates/views/lib/widgets/dctl.js`, lines 248-252 (about 5 lines): a press on a mark.
   Put into `packages/ground-counting/src/dctl-press-mark.ts`.
3. Take `old-studio/templates/views/lib/widgets/fillmap.js`, lines 18-50 (about 33 lines): a name matched to a country, the five steps.
   Put into `packages/ground-counting/src/fillmap-name-matched-country.ts`.
4. Take `old-studio/templates/views/lib/widgets/goal.js`, lines 29-85 (about 57 lines): goal, borders, change, the same months a year before.
   Put into `packages/ground-counting/src/goal-borders-change-same.ts`.
5. Take `old-studio/templates/views/lib/widgets/lines.js`, lines 217-439 (about 223 lines): lines let through, sums, order.
   Put into `packages/ground-counting/src/lines-let-through-sums.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
6. Take `old-studio/templates/views/lib/widgets/noted.js`, lines 10-36 (about 27 lines): which period is over, whether a figure can only grow.
   Put into `packages/ground-counting/src/noted-period-over-whether.ts`.
7. Take `old-studio/templates/views/lib/widgets/tablook.js`, lines 52-61 (about 10 lines): totals, averages and changes of a column.
   Put into `packages/ground-counting/src/tablook-totals-averages-changes.ts`.
8. Take `old-studio/templates/views/lib/widgets/times.js`, lines 35-49 (about 15 lines): the period of each line.
   Put into `packages/ground-counting/src/times-period-line.ts`.
9. Take `old-studio/templates/views/sheet.js`, lines 10-28 (about 19 lines): figures of a joined source.
   Put into `packages/ground-counting/src/sheet-figures-joined-source.ts`.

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

### Rows that stay (31 December 2026: none for the work on checks; each reason tried by the reviewer)

- Row 5 (`views/lib/widgets/lines.js`), in part: `LAG`, `monthSeen` and `back1` (the drawing gives `LAG` another value, and the three only say a month's name), and the line that makes `CUBES`, the page's book of sums (it remembers, and `cforms.js` and `reading.js` ask that very object).
  With step 81, which takes the rest of `lines.js`.
- Row 6 (`views/lib/widgets/noted.js`), in part: `SEEN`, what a drawing run dry leaves behind (it remembers, is given another value while the page runs, and `kpi.js` writes into it). With step 82, which takes the rest of `noted.js`.
- Row 7 (`views/lib/widgets/tablook.js`), `had`, moved on 31 December 2026 with step 42, pull request 143, into `packages/ground-counting/src/figures.ts`; signed with step 42. The one line in `tablook.js` that asks it stays until `tablook.js` goes.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-counting.md`. This is move 3 of 5 for this part.

## Tried

None.

- 31 December 2026, the reviewer of pull request 123 (`session_01R7sWUJcnEqbMHcrWNHMNvm`), who did not build it: **step 40 signed, all nine rows** (5, 6 and 7 in part), on `bdeef86`, and the join with the first move of Formulas on `223ca3c`; merged as `9ba9b29`.
  11,058 charts drawn on ten dashboards of the example, both builds: none different. Home, 12 dashboards, the presentation, a downloaded dashboard and presentation: about 32,000 elements, twice; nothing differs that does not also differ between two runs of `main`.
  The part's walk blocks green; 37 of 37 points right.
- **One line is new: `yearPut` looks before it writes into a table of sums** (`Object.isFrozen`). The old script was not strict and passed over the write; strict, 536 charts a year back could not be drawn.
  It is the same as the old script for a frozen table, an open one, one from another window, with or without a calculation: 3,939 charts a year back show the same figures as on `main`.
  Not the same for a table only partly writable (one locked field, sealed, or a field that can only be read): the old script passed over it, the new one stops. Nothing in the Studio makes such a table: the ledger freezes a table whole,
  and of about 7,700 met in the browser none was partly writable.
  The silent pass is an old write that does nothing (with the tables left open `main` draws the same charts); no step for after the move.
- Every older check "check behind", 23 files. 17 of 408 counts of `tests/test_budgets.py` rise a little, none over its ceiling: a dashboard opened 612,729 to 612,908, a filter 59,500 to 59,629, a block undone 346,509 to 346,856. Handing the questions over once would be wrong:
  2,838 of 11,058 charts counted otherwise. A nudge 29,773 and a scroll 83,392, as before.
  The page's scripts +28,988 bytes; a downloaded dashboard +8,588; 117 script files added to none; names that begin with "cut" 52 to 61.
- Thirteen checks held less and are whole with their lines (decision 83). Eleven more read the whole chart engine, which lost eight more pieces: their rows on `docs/reference/checks-that-hold-less.md` now name this step too.
- Not done by the reviewer: the editing screen element by element, dark, phone width; the full walk.

