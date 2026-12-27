# 6025. A layout keeps what can be read and says the rest

## Date

24 December 2026

## Status

Proposed

## The owner's words

None of his own on these ten: they are faults hand checks found (F227 to F229, F248 to F251, F254, F255, F316), in the order he said of the whole round: "it should work like what we want it to work, not just that the UI looks like the feature, but that in the backend it fails."

## The decision

- 6025: nothing is made smaller at the foot of a changed slide than it can be read (`least`). A chart keeps 1.4 by 1 inches, a figure 1.2 by 0.6, words 6.5 points, a table its words whole. The row gives each thing its own width instead of equal columns. What finds no room stays where it was, and the line says "No room to stand clear". Every thing with words counts, a shape's own words too. Each change begins at the place and the size a thing had before any layout moved it, kept with it (`l0`), never at what the last change left.
- 6026: a title or a subtitle taken off a slide comes back with its words when a layout brings it back. Where a text of the slide says the same words (a title of an opened file), it comes back empty, so nothing stands twice.
- 6027: a picture in a picture's place fills it to its edges. A cut or an outline it had before goes with that, since it left a part of the place empty. One Undo gives it back.
- 6028: what was turned and now stands upright is said, "Set straight". Every kind a slide holds is said by its own name.
- 6029: New slide with the cover chosen adds the first slide, right after the cover. The card says where the new slide goes, at its foot, and the drawing carries the number the slide gets.
- 6030: a slide with a ground of its own, or in a theme the presentation does not wear, is drawn small on that ground in the dark app too, by the same rule as in the show. A slide with no ground of its own still follows the app's face (observation 76, "Follow the mode").
- 6031: a chart's title on a slide is never cut: two lines, then smaller letters down to seven tenths, then a third line. A dashboard's tile keeps its one line.
- 6032: in a file, a list or a table with more rows than its box holds shows the rows with room and one line, "6 more rows", in the place of its page buttons, as a pivot table does.
- 6033: what the app had said goes as a show begins. After What, slide by slide is opened, Enter opens the file.
- 6034: a day on a cover, in every download, is written by one maker in the reader's language (`PORTAL.shell.lang.day`).

## What follows

A slide keeps the name it was given or its place, "Slide 3", also after its title is typed (observation 48): that half of F228 is not changed.
