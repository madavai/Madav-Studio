# 6153. A damaged presentation file opens with what can be read, and says so

## Date

26 December 2026

## Status

Proposed

## The owner's words

"The way in is built whole" (`docs/briefs/dive/done.md`, point 9); the points F719, F720 and F724 of `tests/points.json`; the brief `docs/briefs/OP1d.md`, cut to F719 and F720 on 26 December.

## The decision

- 6153: a part of a presentation file that is cut off, broken, missing, or not what the file's own check sum says of it no longer closes the file nor goes by in silence. What can be read of it is read, before the damage and after it, and the window names the slide with what is damaged, so a garbled line is told and never silent. A slide that opened before never opens worse: its damaged text is read both ways, passing over what cannot be a mark as before, and mending it, and the reading that holds more stands. A wrong check sum alone, with all else whole, opens the part whole and names it. (First built as "up to the first sign that cannot be"; the review of 26 December showed that this emptied slides that opened before.)
- 6154: a chart whose figures are damaged is left out and named. The other way, drawing the figures that can be read, would show a wrong total as if it were right.
- 6155: what is damaged stands first in the list of what does not come along, before what the app only draws another way: a person looks at the lost words first.

## What follows

Only the opening of a presentation reads this way. A cover, a closing slide or a workbook with a broken part is refused in words, as before. A file whose end is missing (a download that stopped) has lost its own list of parts, and is refused in words as well.
