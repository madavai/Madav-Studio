# 292. One short click on an arrow counts two or three

- State: Wish
- When: Later
- Stage: 11. After the move

## What we agreed

(placed after the move by the owner on 29 December 2026: "293 now, 292 after the move" (decision 70); read back to him when its stage comes)

A person clicks once, shortly, on the More or Less arrow beside a figure (a chart's Target, for one). When the browser itself hangs for more than about half a second at that moment, the figure goes on by 2 or 3 instead of 1.

The app takes a short click as one step, whatever the browser was doing: when the button's lift arrives, it reads how long the button was truly held, and takes back the steps it counted while it waited.

## Why you want it

One click must be one step. A figure that jumps by itself is a wrong figure the person did not choose.

## Good looks like

- One short click is one step, also when the browser hung across it.
- A held arrow still counts on, and stops the moment the pointer lifts.
- Every More and Less arrow made the same way behaves so, not only the Target's.
- A check holds it, and fails without the mend: it wants exactly one step for one short click, since how many too many differs from run to run (2 to 7 were seen). Nothing that was green turns red (decision 51).

## Ifs and buts

- It is rare: it was made to happen by stopping the browser's own process, and was not seen to come by itself. How often a person meets it is not known.
- It is a mend of the app: never inside a step that moves something.

## Not included

The check F348, which is red beside others for another reason (step 289).

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

29 December 2026: "Yes", to looking at the point F348 early. The reviewer of step 289 found this fault beside it.

### Agent understood

A rare fault of the app in the arrows that count while held, found while a check was looked at.

### Options and advice

Advised: after the move (stage 11), with the other faults of the app, because it is rare and the files it lies in are being moved. Earlier is possible: it is small.

### Turned down, and why

None.

### Still open

None until its stage comes.

## Reference

The report of the reviewer of step 289 (its "Tried"). `holdStep` in `old-studio/templates/panel.js`, line 149 on 29 December 2026. Follows step 289.

## Tried

None.
