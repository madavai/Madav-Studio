# 55. Links: move 2 of 2

- State: Building
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 54

## What we agreed

One small move for "Links between documents" (`packages/ground-links`): 2 files moved. One document pointing at another. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/chapters.js`, the rest of the file (about 42 lines): See the detail: from a chart far from its page, opens that page at exactly the view the chart shows; a Back button returns. First cut out, each into a file of its own in the old folder, for a
later step: lines 41-82 into `old-studio/templates/chapters.for-apps-studio.js`.
   Put into `packages/ground-links/src/chapters.ts`.
2. Take `old-studio/templates/viewlink.js`, the rest of the file (about 39 lines): Makes a link that opens a dashboard with the same filters, tab, saved view and controllers, and reads such a link when the page opens. First cut out, each into a file of its own in the old folder,
for a later step: lines 39-53 into `old-studio/templates/viewlink.for-apps-studio.js`.
   Put into `packages/ground-links/src/viewlink.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Links between documents" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-links.md`. This is move 2 of 2 for this part.

## Tried

None.
