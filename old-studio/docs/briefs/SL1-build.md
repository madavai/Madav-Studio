# SL1, the card of slide layouts: the record of the build

The brief: `docs/briefs/SL1.md`. The measure: observation 494 and `docs/briefs/mocks/slide-layouts.dc.html`. Points P12 and P13. Decisions 5990 to 5999 (`docs/adr/5990-the-card-of-slide-layouts.md`).
The rules in full: `docs/reference/editor.md`, "The card of slide layouts". Nothing came from outside: no code, picture, word or font.

## Where to try it
A presentation, Change, New slide at the strip's foot; or New slide on a presentation's page, in a folder, on a phone. On a slide with content: the Slide panel, Layout, Change the layout (or the switch at the card's head).

## The rule of which thing takes which place
Title to title. Figures to the figures' places, charts to the chart's; what is over of the one to what is free of the other. A table to a chart's place still free, else to a text's. Texts and pictures to theirs. Where there are
more things than places the largest are taken, and they stand in the order they were read in, so two columns are never swapped. Shapes, lines, icons, groups, controllers, blocks and the strip of steps stay; a joined line follows
its things. What has no place stays where it was while it covers nothing there, else stands in a row at the foot; all is said, by its name where one thing has one: "Kept where it was: 1 shape. Set at the foot: 1 text, the chart Revenue by month."

## The files
- New: `templates/layouts.js` (the table, the rules, the card), `templates/editor/layoutcard.js` (what the editing screen answers, a press on an empty place), `tools/check-layouts.mjs`, `tests/test_layouts.py`.
- `templates/canvas/` (`objects.js`, `slides.js`, `renderer.js`): a chart's empty place. The store's strict copy is a theme's canvases alone, which hold no chart: untouched.
- `templates/shell/templates.js`: `slLayouts` opens the card; the New screen lost its two ways for a slide and keeps the templates; the drawing of a slide's live chart (`slLive`) is one function for both screens. `shell/slides.js`: `slNew` opens the card.
- `templates/editor/` (`gestures.js`, `steps.js`, `drawing.js`, `pane.js`, `insert.js`, `ends.js`, `head.js`): a line or a few each.
- `templates/shell.html`: `shell-layouts` after the panel, before the editing screen; nothing of it before the first screen. `templates/shell.css`: the card's own widths. `languages.js`: its words; the words of the two ways left.

## What changed for a person beside the card
- One press on an empty place fills it (before: a second press, for a picture a double click). An empty title or subtitle too, unless a title of two lines stands over its hint: then as before.
- While a title of two lines is typed, a press on its second line stays in it (before: it went to the empty subtitle's frame and ended the typing).
- A slide made with places from the home opens on its editing screen.
- Enter in New slide adds the layout last used in this visit (Chart and text at first), where it added a blank slide.

## Admin Control
No row of its own, by the coordinator's word (decision 5999; a line to the owner at the merge). A layout with a place for a chart, a figure, a picture or a text is not offered while that is switched off on slides.

## Limits
- On the editing screen at 1024 wide the strip is folded away, as before, so New slide is reached there by the Slide panel's Layout and the card's switch.
- What stands at the foot is small: a chart there is 1.4 to 1.9 inches high. More than the row holds (some twelve things and more) stay where they were and are said to cover something.
- A table or a card made smaller for the foot keeps its smaller words when another layout is chosen; Undo gives them back.
- A shape under the words stays under them; its colour may make them harder to read.
- Columns, the four pictures (named Lay out before), is otherwise unchanged and takes no notice of an empty place.
