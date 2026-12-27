# 5620. One way to rename: every name typed where it stands

## Date

23 December 2026

## Status

Accepted

## The owner's words

"I don't want separate engines... I want one engine for similar objects that is used across." (observation 459; asked what Rename… should
do, chosen: "Type in place", everywhere, and a dashboard on the home gets Rename in its three dots)

## The decision

- 5620: `PORTAL.inplace` holds every name typed in the app, with two doors on one set of keys and ends: `edit` (the name turns into the
  field) and `field` (a field that always stands). A row of the right panel is a property's field and stays the panel's.
- 5621: an empty name is refused everywhere and never takes a given name off; where a thing has a name of its own underneath, the words say
  it, and typing it gives it back (or the panel's field does, for a slide, a step and a dashboard's tile).
- 5622: on the home the document itself is renamed from its three dots, said with its Undo; a name the front page had given the tile steps
  aside with it. A slide that stands by itself, shown there as a presentation, has Rename too.
- 5623: the window that asked for a presentation's title alone is deleted; a window that asks for more than a name stays (a section's three
  texts, a page tile's name and text, Rename a column).
- 5624: the show's pencil makes the names pressable and opens the first; a press on a name types it, Tab goes on to the next (before, every
  name was a field at once).

## What follows

A new place that names a thing asks `PORTAL.inplace`; the core engine's guard fails on a field of its own (`namers`,
`tests/test_core_engine.py`), and `tools/check-inplace.mjs` holds the rule.
