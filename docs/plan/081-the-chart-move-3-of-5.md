# 81. The chart: move 3 of 5

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 80

## What we agreed

One small move for "Chart: what every chart shares" (`packages/object-chart`): 10 files moved. Its head, its options, its panel cards, its data. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/lib/widgets/model.js`, the rest of the file (about 648 lines): Two things in one: shared parts for any chart far from its page (countries, chart as a file's panel, picking a source, stickers), then the start of the chart engine with its forms,
measures…. First cut out, each into a file of its own in the old folder, for a later step: lines 162-387 into `old-studio/templates/views/lib/widgets/model.for-tool-bring-in.js`.
   Put into `packages/object-chart/src/model.ts`.
2. Take `old-studio/templates/views/lib/widgets/options.js`, the rest of the file (about 444 lines): Every option of a chart as plain values and how each is set, the window that makes a new chart, small drawings of the forms, and a dashboard handed to its downloaded file. First
cut out, each into a file of its own in the old folder, for a later step: lines 559-649 into `old-studio/templates/views/lib/widgets/options.for-object-chart-forms.js`; lines 652-831 into `old-studio/templates/views/lib/widgets/options.for-tool-hand-on.js`; lines 440-558 into
`old-studio/templates/views/lib/widgets/options.for-tool-screen.js`.
   Put into `packages/object-chart/src/options.ts`.
3. Take `old-studio/templates/views/lib/widgets/lines.js`, the rest of the file (about 353 lines): Cleans a chart's description, says why one cannot be drawn, finds the lines it counts under every filter and adds them up; also titles, colours and a press on a mark. Step 40 took
stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-chart/src/lines.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
4. Take `old-studio/templates/stand.js`, the whole file (about 260 lines): The rules of where a chart's fields stand: which boxes each form has, what a field dropped or moved makes of the chart, which option belongs in which card, and the sentence that says the….
   Put into `packages/object-chart/src/stand.ts`.
5. Take `old-studio/templates/views/lib/widgets/plot.js`, the rest of the file (about 203 lines): What every drawn chart asks: colours of a rise and a fall, room for the figures, scales with noughts, which form cannot show figures below zero, names along an axis. Step 34 took
stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-chart/src/plot.ts`.
6. Take `old-studio/templates/views/lib/widgets/headdraw.js`, the rest of the file (about 194 lines): Draws the head of every chart: its form button, Measure, By, filter, the three dots and their menu, the same in the app and in a downloaded page. First cut out, each into a file
of its own in the old folder, for a later step: lines 114-121 into `old-studio/templates/views/lib/widgets/headdraw.for-tool-hand-on.js`.
   Put into `packages/object-chart/src/headdraw.ts`.
7. Take `old-studio/templates/chartcards.js`, the whole file (about 172 lines): The right panel's cards for a chart: its fields, the boxes they are dropped into, the part in hand, the sentence.
   Put into `packages/object-chart/src/chartcards.ts`.
8. Take `old-studio/templates/glass.js`, the whole file (about 157 lines): A round lens moved over any chart, on a slide or a dashboard, that shows the same figures a year before.
   Put into `packages/object-chart/src/glass.ts`.
9. Take `old-studio/templates/views/lib/widgets/chead.js`, the whole file (about 136 lines): Decides what stands in a chart's head and in its three dots, on a dashboard, on a slide and in a downloaded file, and in which order.
   Put into `packages/object-chart/src/chead.ts`.
10. Take `old-studio/templates/views/lib/widgets/optrows.js`, the whole file (about 126 lines): Turns the options of a chart into rows of the right panel, once for every place that shows them.
   Put into `packages/object-chart/src/optrows.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Chart: what every chart shares" has one home, can be understood alone, and can be changed without touching the rest.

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

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-chart.md`. This is move 3 of 5 for this part.

## Tried

None.
