# 5650. The small things made one: pictures, the card over a mark, a tile's bars, two helpers

## Date

23 December 2026

## Status

Accepted

## The owner's words

"I don't want separate engines... I want one engine for similar objects that is used across." (observation 459). Row by row, after a mock of
each: pictures "Make it one"; the card over a mark "Just open it"; a home tile's bars "Dashboard's colour"; the helpers "Join all three".

## The decision

- 5650: `PORTAL.pictures` reads, checks and makes smaller every picture brought in; what each place keeps is one table (`KEEPS`), so a place
  differs by a row of values, never by code. Up to 20 MB everywhere, one set of words.
- 5651: a moving picture stays whole where it moves (the band, a logo, a slide file's own as the file has it), so there the most is what the
  place keeps (3 MB; 500 KB on a slide) and a larger one is refused in words. Making it still would lose what the person chose it for, in
  silence (observation 468). An outline that cannot be taken as an icon or a shape is taken as a picture.
- 5652: `PORTAL.kpiHost.card` is the one card over a mark; a finger's own focus never shows it.
- 5653: `PORTAL.smallChart` draws a home tile's bars and the engine's own bars and marks; the theme on a dashboard's holder is laid by it for
  both. A tile wears the theme of the view its dashboard opens with.
- 5654: the database's opener is a small central file, `PORTAL.dbOpen`, not a part of `ingest.js`: a copy of the portal does not carry
  `ingest.js`, and Settings and the kept answers open a database there. The arrow keys are one listener of the shell, by the address.

## What follows

A new place that takes a picture adds a row to `KEEPS` and asks `take`. The guard (`smalls`, `tests/test_core_engine.py`) fails on a second
reader, a second card, bars drawn by the home, a second listener or a second opener.
