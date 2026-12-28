# 6040. The right panel in the new form, for a pane that asks

## Date

24 December 2026

## Status

Proposed

## The owner's words

"the right panel that we developed for data source has a similar theme. That is something that we will extend to the rest of the right panels." (24 December 2026). On the mock of the text's panel, `docs/briefs/mocks/panel-text.html`: "Yes, the text's panel is right, go ahead". His form, of 23 December (step PV1): "Let's go with the header on the top and all options left to right on the bottom, so we can have bigger tiles with both icon and text, easy to read"; "I'm very particular about spacing and alignment."

## The decision

- 6040: one list of the panes that wear the new form whole, in the one builder of panels (`PORTAL.panel.TOP`), by the card table's kind of what the pane is for. This step puts `text` on it, alone: a text on a slide, a text tile in hand on a dashboard, a text of a theme's page and of the band. They are one kind with the same cards, and a maker never asks the surface. A footer's text and a title are kinds of their own and wait for their step.
- 6041: a pane of the list has every card in the form, a shared card too (Size and position, Effects, Arrange). So no panel stands half new. Every other pane is laid exactly as before.
- 6042: every kind of row is laid by the builder, never by a card. A choice of any kind (a row of buttons, picture tiles, flags, acts, words) is a tile of the panel's one size, a drawing over a word. A figure and a font are half a line. Two figures stand side by side. A slider, a file, a gradient's stops, a text and a control of a place's own are as wide as the card under their name. A switch is a whole line.
- 6043: a tile says a short word where its row's word is long (`short`), and the row's own word on hover and to a screen reader. A choice that had no drawing gets one (`pics`), else its first letters. A short word that needs a shorter word of its own in French or Spanish, or whose plain entry in the word list means another thing, ends in an unseen mark (U+2060), as the list did before.
- 6044: what reaches a tile stays: the row's id on its group, the value, flag or act on the tile, an act's own id, checked or pressed, the class of the chosen one. So a check or a place that pressed a choice still presses it.
- 6045: the cards' icons are one table of the editing screen, by the card's id (`paneIcons`). Only a pane that wears the form shows them.
- 6046: the line of an effect and of a recipe is the heading of the rows under it (`sub`): its name at the left in the title's face, its small control at the right, a line over it.
- 6047: a card that asks for the form itself (a table's cards), in a pane that is not on the list, is laid as before this step. A table's panel stays pixel for pixel until its own kind joins the list.
- 6048: a colour is laid as in the table's panel: the default first, the theme's colours, the Colours window last. The list's question 2, by its recommended answer and the mock.
- 6049: in a pane that asks, Arrange has an icon over each word, as every other tile. Elsewhere it keeps its words alone. The list's question 3, by its recommended answer and the mock.
- 6050: a long choice is shown whole, four in a row (a shadow's 14 presets, lighting's 15). The list's question 4, by its recommended answer.
- 6051: the cards that start open are those of today. The list's question 7, by its recommended answer.
- 6052: Rotate's figure stands on its own line, as wide as every other figure, with the quarter turn and the two flips under it. The mock draws it one tile wide, where "359.9" would be cut.
- 6053: the tile for capitals says "Capitals". The mock writes it in upper case; nothing is written in upper case in the app.
- 6054: a heading is as high with its give-back arrow as without, so nothing moves when a value is changed.
- 6055: samples that wear colours of their own say the ground they are drawn for (`ground`), and in a pane of the new form their tile shows it where the app's face is the other one; where the faces agree the tile's own chip stays, and a pane that does not ask is not reached. A text style's "Aa" and a word style's "A" wear the colours of the theme's light face, so they are made for a light ground: the slide's own where it is light, else white (a dark slide, a dashboard's tile). Found by the hand check of the dark face: on main the samples of Body and Plain cannot be read there (1 and 1.1 to 1); in the new form they read 15.8 to 1. In the light face nothing changes.
- 6056: an effect's sample (the Effects card's tiles, a shadow's and a reflection's presets, On the words) says the same light ground as a style's, because a shadow is dark: in the dark face the fourteen presets of a shadow were fourteen alike blue boxes, as on main. What such a sample draws in the panel's own colour (None, Background blur) is that ground. Found by eye in the dark face.
- 6057: a tile's word is what the tile does, in every language. Now that the word stands under the tile, a word whose plain entry in the word list means another thing has one of its own (the unseen mark of 6043): Across, Down (for Distribute), Solid (letters and a gradient), Highlights, and Clear (a material as glass; the plain word takes a thing away). Flood (a light) and Divot (a hollow) are written nowhere else, so their entries themselves were put right. Middle is the middle place, and the pivot's median has the entry of its own (F504): the list had held the word twice.
- 6058: a person's own word stands under a tile as it was typed. The row says which of its choices are a person's (`mine`: the whole row, or `mine(k)` a choice); the word, the hover and what a screen reader hears are then never put into another language. "Shows in" is the first: a step a person named "Middle" stood as "Médiane" in French. On main its tiles are numbers and only the hover was put into French; a pane of the old form keeps that until its own step.
- 6059: no word of the panel is cut. A heading is one run of words with its unit (`pn-lw`) and goes on under itself; its give-back arrow keeps its room also while there is none, so nothing moves as a value is changed; two groups side by side keep their controls on one line. A card's name is never pressed together by its summary. The sentence of the card In words goes on under itself. A person's own word under a tile takes two lines at most, broken where it must, ends in "…" and is whole on hover. All in a pane of the new form alone: the other panels keep today's cut until their step. The arrow keys go from tile to tile and Space chooses, one set of keys for every grid of the app (the coordinator's word on the review); the Help says it.

## What follows

- The rule of step PN1 (a name at the left, its controls at the right) holds for every pane that is not on the list, until its own step.
- Each later step of `docs/briefs/PN1-list.md`, section 6, adds its kinds to the list, its cards' icons to the table and its short words to the rows. No card lays a row itself.
- Held by `tools/check-panel.mjs` (the form for every kind of row, and a pane that does not ask as it was), by `tools/panel-before.js` with `docs/briefs/PN1-list.json` and `tests/panel-text-before.json` (every card, row and choice of the text's panel, what stands inside its custom rows, and what 503 presses keep), and by the walk's block "PN1b".
