# 6100. The show does what one expects

## Date

25 December 2026

## Status

Proposed

## The owner's words

"it should work like what we want it to work, not just that the UI looks like the feature, but that in the backend it fails." The points F190, F194, F430 and F433 of `tests/points.json`, step SW1 (`docs/briefs/SW1.md`).

## The decision

- 6100: the show's two keys at the top (the slides' list, Home) stand where no word of the slide stands: their old corner first, then the nearest free place at the top or in a margin, then the same at 24 pixels; a place once taken is kept from slide to slide while no word stands there. Where none is free they are that small, lie on the least, and are gone after a second and a half, three under a finger, while the bar at the foot stays its five seconds; the pointer near their place, a press, a tap and Tab bring them. Chosen over taking them into the bar at the foot, which the owner had moved them out of, and over hiding them on such a slide.
- 6101: what is drawn belongs to its slide until it is cleared or the show ends, with the pen in hand or not. A line is kept as shares of the slide, no longer of the window: now that it stays, a window that changes its size would have left it beside what it marks.
- 6102: Back from the slide after one with steps lands on its last step with nothing on its way, and goes back through them; of a story that forks, along the path that was walked. A slide reached any other way begins at its beginning. It replaces decision 581's "also coming back" (step S14b). A guess is asked for once: passed, its step holds nobody on the way back and on again, and no guess is read off a controller that came in anew.
- 6103: a finger drawn across is Next and Back, so a slide's steps come first, as with every other way on; not "to the next slide whatever steps are left", which would lose steps a presenter had prepared. Whose a finger is, the thing under it says (`touch-action`, a field, what scrolls sideways).
- 6104: both rules are pure, in the file every show carries (`templates/presenting.js`), so the app and a downloaded page answer alike.

## What follows

No option is added and nothing kept is changed.
