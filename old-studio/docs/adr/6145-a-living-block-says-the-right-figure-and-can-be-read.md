# 6145. A living block says the right figure, goes by its card's name and can be read

## Date

26 December 2026

## Status

Proposed

## The owner's words

`docs/briefs/BK1.md`, on the points F202, F530, F565 and F121 of `tests/points.json`; `docs/briefs/dive/done.md`, point 11: "in the dark, every word and every sample can be read".

## The decision

- 6145: a figure a block works out itself (a sum, a target, what is left) is written in the size it has, though the figure it is written after is smaller: groups of three from a thousand on, and
  a page's short money in thousands or millions (`grown` in `templates/blocks.js`). A row's figure of the same size, where there is one, is the one it is written after.
- 6146: a block goes by the name of its card in the gallery: a kind in a look of its own (A progress bar, A timeline, A comparison pair, Lollipops that pop up) by that name, any other by its
  kind's (`PORTAL.blocks.called`). A title a person typed comes first. A target typed stays under every filter; an automatic one goes on following the figures (**to review**).
- 6147: an empty cell of two groupings is named by every block that crosses them ("No figure: South, Ink."), and read aloud; a true 0 is not. The page's engine hands the empty cells beside the
  figures (`to.no`); a page's own list is worked out each time.
- 6148: a word of a block nobody could read turns, and no other (**to review**): white on a mark too light for it is written in the theme's darkest colour, darker still where
  that needs it, in light and dark alike; on a dark ground, good, bad and the theme's own colours are written as much lighter as they need (`blkInk`, `templates/canvas/moving.js`). A small word
  can be read from 4.5 to one, a large one (24 and more, bold from 19 on, in the block's own size) from 3 to one: what could be read stays as it was. A colour a person chose is never changed.

## What follows

Kept blocks open with the same figures and the same options. On a theme with a light brand colour the white words on it are dark now. A presentation file keeps the white words.
