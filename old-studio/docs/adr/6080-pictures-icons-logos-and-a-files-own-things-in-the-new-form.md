# 6080. Pictures, icons, logos and a file's own things in the new form

## Date

25 December 2026

## Status

Proposed

## The owner's words

"the right panel that we developed for data source has a similar theme. That is something that we will extend to the rest of the right panels." (24 December 2026). On the mock of the text's panel: "Yes, the text's panel is right, go ahead". The panels of this step go ahead by the coordinator's recommendation while the owner is away (observation 527).

## The decision

- 6080: every kind that is left of a slide's own things joins the one list of panes that wear the form (`PORTAL.panel.TOP`), wherever it stands: a picture and a layout's empty place for one, an icon, a logo box, a live object; a title and a subtitle (`head`), a page number, a footer's text, a box, the main area; a file's own things (`fshape`, `fpic`, `fline`, `filepic`, `fileline`, `fileshape`, `fileart`, `filewords`, `art`). `live` and `page` stand in the card table and nothing makes a thing of them today: they are on the list, so one made later wears the form.
- 6081: a layout's empty place for a chart is a chart's and waits for the charts' step.
- 6082: a picture's tile of a dashboard that holds no picture yet wears the form too. Its cards are the tile's own, so the dashboard's pane says its kind to the builder for that tile alone; every other tile is laid as ever.
- 6083: the first circle of a colour (F572) shows the colour the theme gives, with a link in it, and its hover names both ("Theme colour, Brand"). A colour of the theme's that is the same is that one circle, never two beside each other. It is lit only where that colour is worn. Where a thing wears no colour nothing is lit, and the row says so on hover ("No fill"). The strike stays where a row has no default colour at all.
- 6084: this holds in a pane that wears the form in full. A table's and a chart's colours keep their first circle until their own step, since those panels stand as they were.
- 6085: Solid, Dashed and Dotted, and the dash types, are drawn 40 wide in a chip of 48, as every line drawing. A dash type is its own marks and gaps by one scale, whole marks alone, so that each is told from every other (F573). "As its kind" shows a row of dashes over a row of dots, since it is the one or the other. The drawings are given by `pics`, which since this step stands before a choice's own drawing, so a pane of the old form keeps its icons.
- 6086: a figure typed under Green from or Amber from is one step of Undo, by the panel's own rule for figures typed in one go (F575).
- 6087: one word for the arrowhead Stealth in Spanish: Afilada under the tile, Flecha afilada on hover (F576).
- 6088: a live object's Plays (Always, On hover, Still) had words alone; each has an icon of the app's one set.
- 6089: a file's own animations are said whole, on as many lines as they need, Replay is as wide as its card, and the strip "From your file" ends where the cards end.

## What follows

- Held by `tools/panel-before.js --set pictures` with `tests/panel-pictures-before.json` (forty-two states, 1,585 presses, written from `main` before the step), by `tools/check-panel.mjs` and by the walk's block "PN2b". The things and how each is chosen stand in `tools/panelstates.js`, which both read.
- The kinds that are left: living blocks, steps and controllers (P106), a slide, a cover, a closing, the band and a design theme (P105), a dashboard and the home (B87), charts and tables.
