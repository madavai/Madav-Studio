# 5662. One small card, one panel Saved views, one gallery of transitions

## Date

23 December 2026

## Status

Accepted

## The owner's words

Observation 459: "I don't want separate engines... I want one engine for similar objects that is used across." On the audit's rows
(`docs/briefs/EN1-audit.md`, part 8): 2 "Make cards one", the show's cards too; 3 "Make panels one"; 11 "Make it one". On what a press elsewhere
does (observation 457): "Keep and close".

## The decision

- **5662**: a small card that opens from a button is `PORTAL.menu.card` (`templates/menu.js`): the one menu's box, placing and closing rule. A place
  hands what the card holds.
- **5663**: a press elsewhere keeps what was typed and Undo takes it back; nothing typed only shuts; Cancel and Escape drop it.
- **5664**: a colour of a chart's legend is the right panel's one round swatch, with Standard colour beside it.
- **5665**: the show's seven cards stand over their own button, one at a time, as wide as what they hold; their keys go on to the show, Escape shuts
  the card alone. Time is one of them, as the mock shows it: a press elsewhere shuts it and its month stays set.
- **5666**: the panel Saved views has one maker, `PORTAL.sviews.open`; Needs attention is left as it is (observation 477 takes it out).
- **5667**: the gallery of transitions has one maker, `PORTAL.shell.present.look.gallery`, for the editing screen and the show.
- **5668**: the guard fails where a small card, the panel or the gallery is made a second time, with planted cases.
- **5669**: a menu or a card is measured at the window's left edge before it is placed, so one that grows never passes the window's side.

## What follows

About fifteen pieces of code each made, placed and shut a card their own way; in the show they stood in the middle of the bar at one fixed
width. A new card is now a call with what it holds. The rule in full: `docs/reference/ui.md`, "One small card, one panel Saved views, one gallery of
transitions"; every place: `docs/briefs/EN3-build.md`.
