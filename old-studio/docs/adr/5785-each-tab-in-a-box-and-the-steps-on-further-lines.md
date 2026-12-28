# 5785. Each tab in a light box of its own; the steps on further lines

## Date

23 December 2026

## Status

Proposed

## The owner's words

"I want each tab to be shown inside a tile box ... it still remains a rail ... non-selected tiles still will have a light tile border ... Remove
numbers at the end of the tab. Just show the tab text." (observation 480). "Even for steps, I want it on the second line, not a scroll ... When the
size becomes smaller, reduce the width of the step." (observation 481).

## The decision

- 5785: the box of a tab is the theme's light line (`--line`) and its pill corner, the ones the rail itself has; the chosen tab's border is its fill. The
  number of tiles stays on hover alone ("21 tiles").
- 5786: a step starts at a least width (120, on a narrow window 88), which says where a line ends, and grows to its words (180 at most): so it gets
  narrower first and goes on the next line only when even its least does not fit. The stylesheet does it alone, so the app, the show and a downloaded
  file (which has no `PORTAL.rowfit`) cannot differ. In `PORTAL.rowfit` the row is marked `two: "all"`: a phone too.
- 5787: at 760 and narrower the short line between two steps is not drawn, so three steps stand on a line at 390 and nine take three lines; every step
  shows its words there, where before only the chosen one did.

## What follows

A slide's own strip is another row, sized by its box on the slide, and stays. A dashboard's looks ("Team, Board") stay.
