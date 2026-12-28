# 5400. The home's band on the slide engine

## Date

21 December 2026

## Status

Accepted

## The owner's words

Observation 458: "When a user enters text on the right panel, the user should be able to decide if the user wants to add a border or not.
The right panel should give all capabilities of text. It should use the same engine that is used by slides, and dashboards. I don't want a
separate right sidebar for each capability." Chosen: "Band on the slide engine" and "Like slides". Observation 459: "I want one engine for
similar objects that is used across."

## The decision

- 5400: the band's texts, pictures, icons and lines are the canvas's own things. The band's record says `v: 2` and holds
  `{ v, w0, h, off, colour, g, roles, objs }`: `objs` in inches at 96 pixels to the inch (`PORTAL.filelook.PX`), cleaned by the canvas's
  own rule of a slide's thing (`heroThings`, `templates/shell/themes.js`: the kinds text, picture, icon, logo box and shape). It is kept
  through the same store under the same name (`hero`); `keyOf` and `follow` are not touched.
- 5401: the band's pencil opens the slide's editing screen, `PORTAL.editor.open({ mode: "hero", hero })`, with the band alone on its stage
  at its own shape; the slides' store is stood in for by the band (`heroSL`), as a dashboard's is. The home is not under the screen while
  the band is arranged.
- 5402: the band is a designed page for the core engine's table (`barKind()` says `end`): its rail is Text, Picture, Icon, Line and the
  Hand. The Shape chip reads Line and one press adds a line across the band. No strip, no Preview or Present, no slide's own acts, no
  table, chart, steps, living block, controller or look; a text or a picture of the band is not changed into a chart.
- 5403: a thing chosen shows the cards the one card table names for its kind (`PORTAL.cards.of`, `paneSecs`), the slide's own. With
  nothing chosen the table's row `hero` names the band's two cards, Ground and Size and place (`heroCards`).
- 5404: the ground is set by the editing screen's own fill rows (Colour, Gradient, Angle, Presets, Stops), asked for a thing that stands
  in for the ground (`cv().gd`, never drawn or chosen) through `heroIn`; "As it was" gives the house's back. A first gradient starts from
  the ground as it stands and is one step of Undo. On the record it stays `colour` or `g`, as before. Its default colour is the app's
  ("App colour"): the band wears no design theme.
- 5405: the band's size is the page's: `look.wh` (width and height in inches), which `PORTAL.canvas.size` honours. Its height is a row
  (64 to 360 pixels) and a grip at its foot; a thing that would stand under the foot is brought inside.
- 5406: a band kept before is carried over by one pure rule, `PORTAL.filelook.carry(rec, given, at)`. A band arranged before (its own
  objects, or its three things at places of their own) is carried as the app reads the record and written once; from then on the record
  says `v: 2`. A band never arranged stays the row it was until its pencil is used; then it is measured as it stands and becomes things,
  kept on the first change.
- 5407: `roles` names by id the thing that is the logo, the name and the picture's place, while that thing stands: the compact row of a
  phone and a file's own name find them so.
- 5408: the logo and the mark the house gives are logo boxes that name the band's files by place (`lg: 0` the company's logo, `lg: 1` the
  house's picture or mark), never copied into the record. A box takes a file of the band's own by the band's own rule of a picture (an SVG
  and an animated logo stay what they are); taken away, the box holds what the house gives it again.
- 5409: no Cancel, as on a slide: what is changed is kept 400 ms later, Undo and Redo are the screen's own line, Done shuts, and Escape
  does what it does on a slide. It replaces the bar's Save and Cancel for the band.
- 5410: on a tablet (a touch screen 641 to 1366 wide) the right panel is `PORTAL.popMid`'s card in the middle with the band drawn small at
  its top (`#ed-hero-prev`, a copy of the stage's drawing in which nothing acts, drawn again with every change); a press outside the panel,
  the band and the screen's own lines is Done (`PORTAL.away`), what was changed is kept and the note's Undo puts the band back as it stood
  when it was opened.
- 5411: on a computer and a phone the panel stands as it does for a slide (docked; a low sheet): a press elsewhere on the screen shuts
  nothing, Done shuts. It replaces observation 457's "the band's panel shuts at a press elsewhere" on those two.
- 5412: while arranged, a thing shows the editing screen's own hover outline and, chosen, the accent frame with its eight handles. The
  frame in the text's own colour is deleted.
- 5413: the home draws a band of things with the canvas's own renderer (`PORTAL.canvas.draw`) on a stage scaled to the band's width; a
  phone keeps the compact row, drawn from the roles.
- 5414: a downloaded file still draws its band by the file's own few lines (observation 271: no canvas in a page's file):
  `PORTAL.filelook.things(rec, given, o)` hands each thing as plain values in shares of the band, `bandHtml` writes them. A file draws a
  text's face, weight, italic, underline, case, spacing, padding, ground, border and corners, a thing's turn and opacity, a line's
  direction, width and dashes; it does not draw an effect, a gradient inside a box, a crop or a shape other than a line.
- 5415: deleted from the codebase: the band's own panel and card (`heroPane`, `heroCard`), its typing, moving, sizing, guides, tools, menu
  and keys (`heroGrab` and what it called), its copy of the gradient card, its insert bar, its part of the bar's Undo, Save and Cancel, the
  kit's editing and `place` (`PORTAL.filelook`), their styles and their words. `kit.read`, `kit.clean`, `kit.box` and `kit.share` stay,
  for the carry-over alone.
- 5416: "Places: In a row" lays every thing in a row across the band at its size (`PORTAL.filelook.inRow`); "Objects: As it was" gives the
  logo, the name and the mark as the house has them, at the height the band stands at. One step of Undo each.

## What follows

A new capability of a slide's text, picture, icon or line shows on the band the day it is built, with no change of the band. A new kind
of thing the band may hold is a kind of `heroThings` and a chip of the designed page's rail; what a file draws of it is a value of
`PORTAL.filelook.things` and a line of `bandHtml`.
