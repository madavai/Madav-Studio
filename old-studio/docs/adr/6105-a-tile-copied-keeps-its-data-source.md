# 6105. A tile copied keeps its data source

## Date

25 December 2026

## Status

Proposed

## The owner's words

The points F196, B17, F197 and B13 of `tests/points.json`, step CD1 (`docs/briefs/CD1.md`); F196 was asked for first among the dashboards' faults.

## The decision

- 6105: a chart copied to a dashboard of another data source keeps reading its own data source, by itself: never the dashboard it was copied from, never the other one's columns under the same keys. One function copies a tile, whatever asks for it (`PORTAL.tilecopy`). A filter set on the first dashboard stays there, and the message says so. The other option: the filter comes along as the tile's own; not taken, since the copy would then show less than its title says on a dashboard that shows no such filter.
- 6106: one list of dashboards, each once, with one switch, Copy or Live, on Copy. The other option: on Live, as Send to… did first before; not taken, since a copy changes with nothing the reader does not see. A live tile follows the first one's form, title, figures and filters; changed where it was sent it becomes a copy, said, with Undo. The other option: it cannot be changed there; not taken, since a dead panel says less.
- 6107: Copy on a dashboard makes the same dashboard under a new name, whole. "Make my own from this" is out of the code; single tiles are picked at New dashboard, From an existing dashboard.
- 6108: Duplicate stands in a chart's panel and three dots as in a text's; a paste stands beside the first, or beside the tile chosen.
- 6109: a dashboard that is its own data source and is deleted while others read its figures leaves them as a data source; Restore joins the two again. The other option: it cannot be deleted while others read it; not taken, since a delete has never been refused. The filters that dashboard kept go on holding for the tiles that followed it, for good, so that no figure changes by itself; whatever is made from the figures afterwards is read whole. A copy sent before this step that shows another column than its title names says so, with one press to put it right and one that says the title is right, and is never changed by itself.

## What follows

What a copy does with each key a tile can hold is written down, by kind (`tests/tile_keys.json`), and held against the cleaner itself. A tile may keep two new values: `whl` (its source read without the filters of the dashboard that is that source) and `li` (the tile it follows). What was kept before reads as before.
