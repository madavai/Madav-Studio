# FX17: each tab of a dashboard in a light box of its own; its steps on further lines (section 17, 23 December 2026)

The brief: `docs/briefs/FX17.md`. Observations 480 and 481. Decisions 5785 to 5787 (`docs/adr/5785-...md`).

## What was built
- **The tabs**: `.wg-tab` has the light line; `.wg-tab.on` a border of its own fill. The number (`i`) is gone from `widgets/kpi.js` and `viewer.js`, with its
  styles; the hover keeps "21 tiles". "+ Tab", the pencil and × are as they were.
- **The steps**: `.wg-schip` is `flex:1 1 120px` up to its words, so the line breaks by the least width and a line's steps share its room. What follows a
  step (the line to the next, the arrow on) never starts a line alone: the step keeps its room as a margin the follower takes back.
- **A narrow window (760 and less)**: the least is 88, the reach 44, no line between the steps, every step with its words.
- **Play the flow** as its icon keeps a finger's reach (it was 32 wide on a phone).
- **`templates/rowfit.js`**: `.wg-steps` is marked `two: "all"` (CL6's mark, on a phone too); before, the row was held on one line and swiped.

## How to (nine steps), lines of steps
| | Before | Now | A step's width |
|---|---|---|---|
| 1440 | 1, scrolled | 2 | 139 |
| 1024 | 1, scrolled | 2 | 126 |
| 390 | 1, the words hidden | 3 | 97 to 113 |

## Checks changed because the number went
The walk's "Tabs" (`Main5* Trends1`), U1's and DT1's counts: they read the hover now.
