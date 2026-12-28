# 5460. The map's land is the engine's own block, not a page's

## Date

22 December 2026

## Status

Accepted

## The owner's words

None of its own: a fault found by the cleanup's list (`docs/briefs/CL2-list.md`, "Maps do not draw in the app").

## The decision

- 5460: the land is a block of its own (`wm-data`), in every build, whatever pages the company lists.
- 5461: `PORTAL.land()` is its one reader; the Footprint page reads the same block and keeps only its sea and grid lines.
- 5462: a downloaded dashboard carries the land once, and only when it draws a map chart or a living block on the land.
- 5463: where a country stands goes into a file as values, by the app's one table; the viewer's second table is deleted.

## What follows

`docs/reference/build.md` and `docs/reference/viewer.md`, step FX6. When the Footprint page is deleted (observation 461), `fo-data` and
`engine/build/footprint.py` go with it and nothing of a map changes. 5464 to 5469 are not used.
