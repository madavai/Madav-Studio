# 62. The place in a host is drawn out

- State: Done
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 58

## What we agreed

One small move for "A place in a host product" (`packages/ground-host`): 1 piece cut out of other files. Studio living inside another product. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/assist.js`, lines 431-447 (about 17 lines): messages from the page that holds the app. Steps 50 and 58 took stretches out of this file before: the lines are those of the file as it stands on 2 January 2027.
   Put into `packages/ground-host/src/assist-messages-page-holds.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "A place in a host product" has one home, can be understood alone, and can be changed without touching the rest.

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

### Rows that stay (2 January 2027: none for the work on checks; the reason read by the reviewer)

- Row 1 (`templates/assist.js`), in part: the listener at its moment, the order of its questions, whether this copy can draw, every send, `hello0`, and `host`, `probed`, `who` and `waits`,
  which `probe` and `askHost` in the same file read and write too. They are the page's own acts. With step 115, which takes the rest of `assist.js`.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-host.md`.

## Tried

- 2 January 2027, the reviewer of pull request 195 (`session_01R7sWUJr8QomeDqgjnCrmkM`), who did not build it: **step 62 signed**, its row in part, on `24381ba`; merged as `2c373fd`. The door believes, refuses and answers as `main` does.
  Built fresh, its own stand and messages, real https pages in a browser, old build beside new: 7,504 made-up messages to each build from five senders (two listed pages, a stranger, two sandboxed frames), 1,401 answers, none differs.
  32 steps differ in one letter of the browser's own error sentence for an old fault (`O[e]` and `P[e]`): no script listens for it, no person is shown it; no difference of the door.
  122 cases by hand: 17 differ in one thing, the data of a LISTED page is asked for twice where it was four times, the same value each time. The order holds: origin, and only then data; for nine origins off the list a trap laid in the data was touched 0 times, on both.
  A listed page whose window goes to a stranger before the answer comes: the stranger hears nothing. Through this door no unlisted page gets an answer, the talk or anything drawn, on `main` and here.
  Seven faults laid into the door, all seen; 31 breaks, each of the 14 functions emptied among them, all turn the step's tests red. Screens: 18,225 elements and 10 pictures the same as `main`'s.
  The mark of the rules, the print of the code, 119 script files, 90 `cut` names, both downloaded files byte for byte, a nudge and its Undo: `main`'s. Older checks: none red; four lines make `test_away.py`, `test_assist.py` and `test_menu.py` whole.
  Three checks still hold less, for a word in a note of a part's own file alone (`test_sec.py`, `test_sources.py`, `test_theme.py`): on the list. The old faults shown are steps 339 to 343.
  Not tried: another browser; the artifact inside Claude; the 120 seconds; `test_budgets.py` whole (GitHub's).
