# 5370. Animate on every block's row, and in Add a block from its opening

## Date

21 December 2026

## Status

Accepted

## The owner's words

Observation 460: "We had the capability to animate numbers and tiles. I don't see that when I add a block. What happened to that
functionality? Was it removed?" Chosen: "Always shown".

## The decision

- 5370: every block's row on an arranged tile of the home has Animate, "As it showed" too, by the one switch and the one rule
  (`PORTAL.homeplan.look` and `anim`, `anim: 0` kept with the block).
- 5371: a document's own preview ("As it showed") counts its figure up through `runTo`, as every figure of the home does; it was written flat
  before. Switched off, its figures stand still and a section's own do not turn.
- 5372: slides of a presentation already turned with no switch; they have it now (`look("slides").turns`).
- 5373: where nothing would move (a chart, a preview with no figure, one slide) the switch is greyed in its place and says what to choose, on
  hover and on a press; it changes nothing. Whether a preview or slides move is what their drawing says (`MOVES`), never a second list.
- 5374: "+ Add a block" shows the row Animate from its opening, greyed with "Tick a figure, or two charts to turn." until something ticked
  moves, then working at once. A row of choices is never searched (`choice` of a chooser's group); a greyed card is not made by a double click.

## What follows

A new kind of block says in `PORTAL.homeplan.look` whether it counts or turns; its row has the switch by itself.
