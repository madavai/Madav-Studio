# 5865. The theme's cover or closing is added as it is now, never the deleted one put back

## Date

23 December 2026

## Status

Proposed

## The owner's words

"Change the text to Add Closing Slide. Similarly, add a tile called Add Cover Slide. ... since we are using a given theme, the user should be able to
put back the theme's cover slide too. ... if a user updates the theme after a presentation is created, the user can create an updated cover slide or a
closing slide." Chosen: "The theme's page, as now"; "Add as a slide beside it" (observation 492).

## The decision

- 5865: Add cover slide and Add closing slide always stand, at the foot of the editing screen's strip and on the presentation's page of slides, from one
  list and one code (`decks.ends.ADD`, `decks.ends.add`). "Put the cover back" and "Put the closing back" leave the code.
- 5866: what comes is the page of the theme the presentation wears as that theme stands now. Where none stands it is the cover or the closing; where one
  stands it is an ordinary slide beside it, and the first cover and the last closing keep what only they have (the show's first page stays the first cover).
- 5867: such a slide is a copy at that moment: its pictures inside it, the parts of the theme's main page off it. It wears the presentation's theme, not
  "no theme": the presentation's theme is read from its first slide, which a second cover is, and its colours follow as every slide's.
- 5868: a theme's page that is a slide of a file comes as a slide of a file does; its animations are not kept.
- 5869: on the cover and the closing Add section keeps its place at the strip's foot, greyed, and says why; before, it was not there.

## What follows

Nothing kept before is changed. A cover deleted before this step stays deleted, its words kept with the presentation; the key brings the theme's page in its
place, and Undo gives that state back.
