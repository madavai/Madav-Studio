# 5848. The show's bar comes on a click or a move of the mouse, and fades to nothing

## Date

23 December 2026

## Status

Proposed

## The owner's words

"Keep Escape as it is. Only with a mouse click on the screen or mouse activation on the screen, bring the bottom bar alive, and if no action, after 5 minutes, it fades away." Asked which of the two holds: "5 seconds". What brings it:
"Moving a mouse as it is today" (observation 491 and "The owner's answers on 483 to 491").

## The decision

- 5848: one rule, `wake()` in `PORTAL.showBar` (`templates/presenting.js`), for the app's show and a downloaded file's. The other way, one in `present/` and one in `viewer.js`, is two rules to keep alike.
- 5849: the show begins with the slide alone, the bar gone. The other way, the bar for the first five seconds, shows a person where it is, but stands on the first slide with nobody having asked for it; the hand that pressed Present moves
  the mouse in the same moment anyway.
- 5850: a key that opens a card of the bar (T) shows the card and not the bar. The other way, the bar with its card, makes an exception to "only a click or a move".
- 5851: a downloaded dashboard's bar stands over its page, as the app's. The other way, its row at the foot kept, leaves an empty strip when the bar is gone.
- 5852: a move counts from 8 pixels on the screen, measured from where the mouse last rested for a second. Fewer, and a table that trembles brings the bar; more, and a small move made on purpose is lost.

## What follows

A new card opened from the bar sets its button's `aria-expanded` (the one menu does) and the bar waits for it. A check that presses a key of the bar moves the mouse first.
