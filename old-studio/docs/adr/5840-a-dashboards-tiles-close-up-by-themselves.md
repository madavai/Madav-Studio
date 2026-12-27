# 5840. A dashboard's tiles close up by themselves

## Date

23 December 2026

## Status

Proposed

## The owner's words

"When working with dashboards, the space should dynamically adjust. Currently, it is expecting the user to drag and drop tile one below another. The
space should be adjusted by the system if the user wants. The user will change the size of the tile." Asked whether always or by a switch: "Always, by
itself" (observation 490).

## The decision

- 5840: after a person's act (a tile sized, moved, deleted, added, brought by a copy, sent from another dashboard, hidden or shown again, put on
  another tab) the other tiles of its tab close up at once. The rule is values alone, `PORTAL.places.close` where tiles have places and
  `PORTAL.places.fill` in rows: the others are taken in the order they are read, each to the first free place from the top that it fits; then every band
  empty across the page goes. No tile changes its size. One place asks it: the step of Undo says how the tiles stood, what is kept compares.
- 5841: the tile in hand keeps the place it is given. Let go past the middle of another tile it stands under that one, let go over it
  before that in that one's row; a tile added comes into view, clear of the bar at the foot; an empty band over it is closed
  with the rest, so it comes up with them. A tile hidden and shown again counts as in hand.
  A tile is never lower than what it holds, and said so: before, a place lower than that made its rows grow and every tile beside it with them. A pull that
  changes nothing takes no step of Undo and leaves rows as rows.
- 5842: a tile passes one before it only into a hole that one does not fit. Nothing passes a tile that is as wide as the page and is no chart (a heading,
  a table, a picture, a shape, a living block, a page's own part): what stands under a head stays under it, even where a hole beside a smaller tile
  over the head stays empty. A chart as wide as the page can be passed, and so can a plain sentence (words
  with no heading among them): the owner's own picture, Sales, The year, holds one.
- 5843: "a free canvas" is what the person chose under Layout, kept with the view (`mv.free`), or a tab that holds a zone. The first drag of a tile gives
  a dashboard in rows places of the same kind, and that was the cause of the gaps: such a dashboard is no free canvas, closes up, and Layout says In rows
  (pressed, it gives the even rows back). A dashboard kept before with places holds no such word: it opens as it was and closes up at its first
  act; Free canvas chosen once keeps it open.
- 5844: a step up or down (an arrow, one row in the panel) goes on past the next tile, since closing up would give a single row back.
- 5845: a tile laid over others with Alt pushes nothing, leaves no hole that counts, and goes with the tile it lies on.
- 5846: what closes up moves there in view in 360 ms, the tile let go from where the hand left it; at once where less motion is asked for. Undo puts
  all back at once, as before.
- 5847: a phone's one column keeps its order; tiles that have places still close up on it, so the computer finds no band.

## What follows

A dashboard in rows keeps rows: its order alone changes. A dashboard is never laid again by being opened, by a saved view or a look put on, by a tab's
new name, or as the page's own arrangement comes back. A tile on a dashboard has no lock, so none is asked.
