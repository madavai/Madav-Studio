# 5815. The home's row, one height a kind, and a view for all four lists

## Date

23 December 2026

## Status

Proposed

## The owner's words

"Move this "+ New" to the right side as the rightmost tile next to icons" (observation 483); "Keep standard tile sizes. It is super important for
consistency" (observation 484; chosen: "One per kind"); "give the user more options to see it as: a list view; a small tiles view; a big tiles view, which is
current" (observation 487; chosen: "One choice for all", "Only in Big tiles", "The home's four lists").

## The decision

- 5815: the row reads the kinds, the search; at the right the page's icons, View, Recently deleted, New last; one height, one line, ending at the tiles' edge.
- 5816: Recently deleted is an icon named on hover, without a number. It is a bin; where something is archived it is the archive's box and its name says so.
- 5817: no New data source beside Your figures; a heading that stood only to hold it is not drawn.
- 5818: a dashboard's and a presentation's tile 352 pixels high, a data source's 174, 8 lower with Density Compact, whatever the width or the reader's size: what the
  fullest usual tile of its kind needs. A longer line ends in "…" and says itself whole on hover.
- 5819: a tile whose own blocks are more than it holds keeps the height and moves inside, so nothing a person chose is lost; while arranging, a tile is as high as it needs.
- 5820: View is kept with the front page (`view` of `portal.front`), one choice for the four lists; Big tiles until chosen otherwise. A front page
  changed in another tab is read again at once.
- 5821: the row's icon opens the app's one menu with the three by name. A key that goes round them by presses would hide what the next one is.
- 5822: List and Small tiles are drawn inside the home's one tile, so everything a tile does is the same code; no figure is worked out for them.
- 5823: a small tile shows the kind's icon; where the reader gave the document another icon that one shows, and the kind's drawing stands small after the name. A data
  source's line in the list says its file, rows and day where a document says when.
- 5824: the kinds stand in one order wherever the home lists them: Data sources, Dashboards, Presentations (observation 520: "reorder the sequence in both rail and
  the list"). It is one list, `PORTAL.homeplan.KINDS`: the row's rail (All first), New's menu (Create with Madav last, as it is no kind) and the tab bar of a phone and a
  tablet (Home first, Settings last). The New screen keeps its own.

## What follows

A front page kept before opens as it was, in Big tiles. Its sizes, Density and blocks wait while another view is chosen and are back with Big tiles.
