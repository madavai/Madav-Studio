# 5895. A dashboard's file holds the columns it reads; the speaker's notes stay out until switched on

## Date

24 December 2026

## Status

Proposed

## The owner's words

None: found by the data build's deep dive and by step SF1 (`docs/briefs/SF1.md`, points 3 and 4). Decided by the recommended answer, as he asked (23 December 2026: "I will go with your recommendations").

## The decision

- 5895: the HTML file of a dashboard holds the months and the columns that a tile the file counts names (its measures, its groupings with every level of its path, its split, its own filter) and that its filters stand on;
  no heading, member or figure of another column. The other way, every column of the source, puts what nobody sees on the page (a salary, a customer) into a file for others.
- 5896: every row stays, one by one. Added up (as a presentation's charts are, 5884) the file would be smaller, but "The records behind it" lists and counts each row in every dashboard's file.
- 5897: in the file, By and Measure offer the columns it holds. "The records behind it" shows those alone and says so. The kind "The lines as Excel" keeps every column: it is chosen for the lines.
- 5898: the speaker's notes (of a page, a presentation, a step) go into the HTML page and the presentation file only where the Download window's switch "Speaker's notes" is on; it is off at first and then as this device had it.
  One place answers (`PORTAL.shell.notes.files`), asked by every writer, so a slide's own Download follows it too. The other ways: always in (a sent file tells what was meant for oneself), or never (one presents from the file).
- 5899: a dashboard's own HTML file never holds a note: nothing in it can show one. The switch stands there for the presentation file alone.

## What follows

A tile the file counts by one more column names it in `asked` (`templates/views/lib/kpihost.js`), else that column is not in the file. A new kind of note for the speaker is cut in `PORTAL.filecut`.
