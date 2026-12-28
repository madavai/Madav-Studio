# 5270. A press outside a window keeps and closes

## Date

21 December 2026

## Status

Accepted

## The owner's words

Observation 457: "whenever there is a pop-up or a window, when I click outside of that pop-up or anywhere on the screen, it should go away.
Even now, the system is expecting me to go and click on the cross button to close that window. It should behave like the industry
standard." Chosen: "Keep and close".

## The decision

Decisions 5270 to 5277 (their words in `docs/reference/ui.md`, "A window shuts at a press outside it"):

- 5270: every window is handed to the one rule `PORTAL.away` as `win`; the top one alone shuts; no window listens to its own veil.
- 5271: a press is let go where it began, a drag shuts nothing; a press on the veil never reaches the page under it.
- 5272: what was changed of a thing that is there is kept; what a window only offers to do is its button's alone, so a press outside is
  its Cancel there.
- 5273: the screen's own Undo takes it back, else the one note "Your change is kept" with Undo.
- 5274: the band's panel shuts by its Done; the band it arranges, the bar's Undo, Save and Cancel and the panel's divider are its own.
- 5275: Review, a tile's note, a new tab's name and "Reading the file" shut the same way.
- 5276: the two work panels, the Colours window, Bring in's window, the show's list of slides and the manual stay as they are.
- 5277: Escape shuts the last thing the rule holds, that one alone, as its Cancel where it has one; a watched folder's menu is handed over.

## What follows

A new window calls `PORTAL.away.open(card, { win: true, shut })`; one that changes a thing that is there hands a `shut` that keeps the change
and gives its Undo (`PORTAL.shell.kept`) where the screen has none.
