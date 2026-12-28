# PW1: the presenter view

First `docs/briefs/S17-WORKER.md`, then `docs/briefs/dive/done.md` (how a point is finished: it holds for every point below), then observation 495 in docs/observations.md and the mock `docs/briefs/mocks/presenter-view.dc.html`. Decisions 5905 to 5909. Released by the owner, 23 December 2026: "Build presenter view", as the mock shows it, in place of today's Presenter window (`#pz-presenter`, `templates/present/show.js`). It starts when #982 (with FX24) is on main. Your first message to me says each point back in your own words, with what is unclear.

| Point | What good looks like (press it on the example's presentation, two windows open) |
|---|---|
| P78a This slide and the next | The window shows the slide the room sees, large, with its live charts and its steps as far as they have come, and the next one small with its name; on the last slide it says that the show ends there. Both change within a blink of the show's own change, from either window, by the arrows, a click, a clicker, Play. Pictures are true to the slide: theme, own logo, cover, closing, a dashboard presented. |
| P78b Notes | The notes of this slide, and of the step that stands, in a type that A- and A+ make smaller and larger in five sizes, remembered on the device; long notes scroll; none: a quiet line says so. |
| P78c Clock | The time since the show began; Pause and Start again; the hour of the day beside it; a planned time (Time in the show) shows what is left, as today. |
| P78d Small slides to jump to | A row of small pictures, this one marked and in view, a press goes there in the show; hidden slides are not offered; sections named. |
| P79 Blank the screen | A button: the room sees the ground of the theme's dark, nothing else, the presenter's own window says so in a line; pressed again, or any move to another slide, the slide is back where it stood, its steps too. No key for it (B, comma and full stop have meanings). |
| P80 By number | A figure and Enter in the presenter's window or in the show goes to that slide; a figure that is no slide says so and nothing moves. |

- **Everything today's window does stays**: a step's note, the count, the clock, the next name; a show that goes on in one window when the other is shut; a reload of either.
- **How a slide is drawn there**: by the canvas's one renderer and the app's way of small slides with live charts (NW1 has it for "slides as they really look"), never a second one; a deck of 60 slides opens the window in under a second, small slides as they come into view.
- **Looks**: the house theme, dark by itself in a dark room as the app's face says; rows end at the edge; 1440, 1024 and a phone held beside the laptop; three languages. It looks like Madav's, not like another program's: the mock is the measure.
- The bar's rule (FX24) is untouched: nothing in the presenter's window brings the room's bar.
- Files: `templates/present/**`, `languages.js`, Help, your walk block. Not P86 (notes while editing) nor P19: they come with step 9.
