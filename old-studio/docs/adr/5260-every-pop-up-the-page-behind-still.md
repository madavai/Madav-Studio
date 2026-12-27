# 5260. Every pop-up of the app, the page behind still

## Date

21 December 2026

## Status

Accepted

## The owner's words

Observation 455: "Whenever there is a pop-up, for example, the band, when I'm trying to change the pop-up, the background screen also
changes. Also, with the pop-up, I'm unable to scroll. The pop-up screen has to be in the center of the screen, and when the user is
working on that, only that screen changes, not the background. The back screen bubbles." And: "Want these issues to be reviewed across
the application, not just one case." With observation 454: "Centred, page still".

## The decision

Decision 5252's one rule, `PORTAL.popMid`, is given to every pop-up by itself: `PORTAL.popMid.sync` (one observer of the page in
`templates/shell/head.js`) hands each window (`.pz-back`), the Colours and icon windows, Actions and decisions and Review (`.ac-box`),
Settings and the bar's menus (`body > .menu`), a phone's sheet (`.bm-sheet`) and Ask Madav on a phone to `popMid(card, { stay })` while it
shows, and lets it go as it goes. `stay` keeps the card in its own place and only holds the page; a window's veil is laid over the visual
viewport (above a keyboard). On a tablet `.ac-box` and Settings stand in the middle (`.pop-mid`). The page held still keeps a computer's
scroll bar's room (`pop-gut`); a part that scrolls sideways or inside a view's root still scrolls. A phone's windows keep rising from the
foot (step PHN6): the owner's words were said of an iPad. Work panels docked beside a page stay free (observation 451). `PORTAL.away` is
unchanged; on a touch screen a finger that starts outside a pop-up without a veil shuts it.

## What follows

A new pop-up of one of these kinds is held by itself; a new kind is one selector of `POPS`.
