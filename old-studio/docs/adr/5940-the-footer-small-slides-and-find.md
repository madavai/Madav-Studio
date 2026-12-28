# 5940. The footer, small slides with their charts, find through a presentation, and what a hidden slide takes along

## Date

24 December 2026

## Status

Proposed

## The owner's words

"Build the ten steps" (23 December 2026). "What good looks like" of the points P28, P19 and P37 in `tests/points.json`, the brief `docs/briefs/PS1.md`
("The number, the footer and the date are parts of the theme's Main"; "Small slides with live charts ... drawn once and kept until something of the slide
changes"; "Find is the data build's `templates/findbar.js`"), and the points F36, F37 and F39 a fresh reviewer found. The questions of the step were answered by
section 17's coordinator on 24 December.

## The decision

- 5940: the footer is one text of the theme's main page (`ofooter1`, its `ft`): words, and the day it is shown, a day typed or none. The day is said in the
  reader's language. It stands on slides, never on a cover or a closing, on one line: many words (ninety letters at most) are made smaller, never cut.
- 5941: a slide switches it off in its own card Slide; the theme is not touched.
- 5942: in a presentation file the day it is shown is the format's own date field; in a PDF it is the day the PDF was made.
- 5943: the small slides of the strip, of a presentation's page and of the list while reading draw their charts live, as they come into view, one after the
  other, and keep the drawing until the slide or its data changes. The home's tiles keep the chart's sign: a chart there would read a presentation's data
  before anyone opened it.
- 5944: find looks in the titles, subtitles, texts, shapes, tables and notes of every slide in order, the cover, the closing and hidden slides too, and opens
  the slide of the place it is at. A chart's words come from its data and are not searched. What does not show (a hidden thing, a table's hidden
  or filtered row) is counted, said ("2 more are hidden.") and left as it is, as on a sheet. A table chosen keeps its own find.
- 5945: one press of Replace all is one step of Undo over all the slides and notes it changed, in the screen's own line: what was done
  before it is taken back after it, each in its turn.
- 5946: where a presentation is read there is Find alone; Replace is on the editing screen. In a downloaded page Ctrl+F is the browser's own.
- 5947: the footer and the find are capabilities of the core engine's row Text, with no switch of their own: neither has anything to do on a dashboard, and a
  row that says "none" there is the owner's to allow.
- 5948: in the Download window a hidden slide wears a crossed eye, and one line says how many are left out. Switched on, it goes along and is a slide of
  the HTML page as any other; a presentation file marks it hidden, as step U15d decided. It adds to decision 5938. Present never shows a hidden slide: from a hidden slide it
  begins at the next one shown; with every slide hidden nothing is presented, and it is said.
- 5949: a number typed in the show that is no slide is said for two seconds, small. Escape clears a typed number first and only then ends the show, in full
  screen too.

## What follows

The rules: `docs/reference/themes.md`, `editor.md`, `present.md`, `deckfile.md`, "step PS1". The checks: `tools/check-deckfind.mjs` (`tests/test_deckfind.py`),
`tools/check-canvas.mjs` and `tools/check-deckfile.mjs` (the footer), the walk's block "PS1", and the points' own presses.
