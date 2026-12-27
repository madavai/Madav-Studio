# 5915. What was copied last comes in, and where a thing leads

## Date

26 December 2026

## Status

Proposed

## The owner's words

The deep dive's points P41 ("Paste words from another program"), P57 ("Paste a picture or a screenshot"), P39 ("A link to a web address, a mail or a file") and P44 ("The common keys"); "Build the ten steps". Step PC1a (`docs/briefs/PC1a.md`).

## The decision

- 5915: words copied in another program are read by one pure rule of the canvas, `PORTAL.canvas.wordsIn`, into the values of a text: their bold, italics, links and lists stay, their font, size and colour do not (the theme's). "Words only" stands beside it, and Ctrl+Shift+V. A table with words beside it comes in as a table, the words as texts over, between and under it, in their order and with one Undo; on a dashboard the table alone, and it says where the words go (changed from the review: a table copied with its heading was a table before).
- 5916: what was copied last is what a paste brings. Until now things copied on the screen always went before what another program copied after them. They are put on the browser's clipboard with a mark of their own, so the two can be told apart; where a browser does not allow it the older order stands.
- 5917: a picture pasted is made by the maker of a picture dropped, on a slide, in an empty place for a picture, and on a dashboard, where Ctrl+V now waits for what the browser hands over, as on a slide. The menu's Paste asks the browser for it, so that a phone can paste too.
- 5918: a web address, a mail address, a page and another slide are set in one card, "Leads to", from the panel and by Ctrl+K, on words and on every thing a click may act on. A thing leads to one place.
- 5919: an address typed or pasted is http, https or mail, a link among pasted words too. A telephone number a file brought stays; none is typed here.
- 5920: the keys stand in one table, which the Help shows. Ctrl+L, E, R, K and F5 mean something to the browser too: they are taken only where a text, a thing or a slide is there for them, and never while a window is open. On a Mac the letters are the command key's.
- 5921: Ctrl+M makes a slide after this one at once, with a title and a text, in the theme of the slide before it; the button New slide keeps the card of layouts (observation 494). One Undo takes it away.

## What follows

Nothing kept is changed. Read in full: `docs/reference/editor.md`, "What was copied in another program comes in", and `docs/reference/canvas.md`. Held by `tools/check-wordsin.mjs`, `tools/check-pasteany.mjs` and the presses of the points.
