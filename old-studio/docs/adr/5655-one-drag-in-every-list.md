# 5655. One drag in every list, and one list of the pages to present

## Date

23 December 2026

## Status

Accepted

## The owner's words

Observation 459: "I don't want separate engines... I want one engine for similar objects that is used across." On the audit EN1's rows: 14
"A line everywhere" (after the mock; things making way everywhere was offered and not taken), 15 "Make it one". This page holds step EN10,
decisions 5655 to 5661.

## The decision

- **5655**: one file moves a thing in its list, `templates/reorder.js` (`PORTAL.reorder`); the core engine's guard fails on a second. It is
  built on the pointer, not on the browser's own drag, because only so are the line, the keys, a finger and Escape the same in every list.
- **5656**: whether the line lies above or below, or stands left or right, is read from the page (something beside it, or room for it), so no
  place says it and a grid that becomes one column on a phone is right by itself.
- **5657**: a finger drags at once by a small grip and elsewhere after it has rested 350 thousandths of a second; a dashboard tile's title
  counts as elsewhere. A list scrolls under a finger that moves at once.
- **5658**: a tile dragged onto a folder on the home (not while arranging) is this drag too. The link of the tile is no longer carried by the
  browser's own drag, for example onto the browser's row of tabs; a click with Ctrl still opens it there.
- **5659**: the timeline's steps, the front page's blocks and a tile's blocks join though the audit did not list them: they are lists put in
  another order. A tile at a place of a free dashboard does not: it is a canvas.
- **5660**: the pages to present have one list, `pageList` (`templates/present/deck.js`), for the window Present, the Download window and the
  show; the pencil stands in the first and the last.
- **5661**: a presentation's heading in that list can be dragged, as its arrows already moved it: Alt and an arrow had to move it there.

## What follows

A new list that can be put in another order calls `PORTAL.reorder` and says its change by `PORTAL.said.say`. A slide dropped on a section's
heading joined it by taking the section away (found on the way): the slide dropped is now told to the shell, and the section starts at it.
