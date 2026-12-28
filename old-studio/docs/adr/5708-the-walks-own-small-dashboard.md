# 5708. The walk has its own small dashboard, and blocks move onto it

## Date

23 December 2026

## Status

Accepted

## The owner's words

"Move checks first, then delete" (observation 461; `docs/briefs/CL2-list.md` part 7, answer 2) and "Except Brenvo, delete all other example
pages" (answer 3).

## The decision

- 5708: a walk block that needs a dashboard or a slide opens the walk's own: `tests/walk_dashboard.json`, a workspace document as the example
  is, made once by the app itself from a made-up file (`tools/make-walkdash.js`: a month, five groupings, three measures, 360 rows; and a
  presentation of three slides). A browser asks for it with `newContext({ dash: true })` and holds it before its page opens.
- 5709: its names are `WD` (`tools/walkdash.js`), the same in a block and in the page, so a block never types a column's key.
- 5710: `PORTAL.flow`, the drawer of a flowing line, stands in the engine (`widgets/model.js`), unchanged.
- 5711: the map's land needed nothing more: step FX6 made it the engine's own block (decisions 5460 to 5463).
- 5712: a block is moved with the same number of checks and the same words. A block that checks only what leaves with the old pages, or with
  the four removals of observations 477 and 478, is not moved: it goes with them, named in the record.

## What follows

`docs/briefs/CL4-build.md`: how a block is moved, the traps, the blocks left. The rule: `docs/reference/checks.md`, "The walk's own small
dashboard".
