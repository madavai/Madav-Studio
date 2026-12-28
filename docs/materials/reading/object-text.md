# Text: what the reading found

The part `packages/object-text`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/editor/typing.js` (581 lines): Typing in place: words kept as values with their looks, Undo word by word, lists and levels, a box grown to its words; also pictures, crop and copying a look.
  - Holds pieces of other parts: Undo and versions: undo while typing (lines 146-191); Media: pictures, crop (lines 440-532); Media: icon changed (lines 533-542); Appearance: copy a look (lines 543-571); The workbench and the hands: align, spread (lines 572-579).
  - Uses of a higher tier: Undo and versions, Right panel, Dashboard.
  - Why this place: 439 of 580 lines are typing; the rest was only put here.
- `templates/figs.js` (166 lines): Live figures inside sentences: a chart’s figure or a clock kept as values and written anew in the words.
  - Holds pieces of other parts: Words and the look: dates and clock (lines 66-78).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: Its clock counts from when the page was shown and listens to every click of the page.
- `templates/living.js` (150 lines): A sentence whose figures are dragged or worked out by a formula and whose words are pressed to change: its values, its sums, and the drawn words made alive.
  - Holds pieces of other parts: Formulas: figures read, worked out (lines 54-89).
- `templates/editor/leads.js` (109 lines): Where a thing or its words lead: one small card for an address, a slide or a page; also the shortcut keys a slide’s screen adds.
  - Holds pieces of other parts: The workbench and the hands: common keys (lines 89-98); Typography: side and size by key (lines 100-108).
  - Uses of a higher tier: Right panel, Parts of the screen, The workbench and the hands.
  - Worth knowing: Pages of the app are listed through the shell.
  - Why this place: A card of links. The kept value and what an address is are ground-links; the card is a tool over any thing, not only text.
- `templates/editor/figin.js` (108 lines): Puts a live figure of a dashboard, or one of the clock, into the words being typed, and the card that lists them.
  - Holds pieces of other parts: How a figure and a date are written: the clock’s figures (lines 22-37); Parts of the screen: the menu with a search (lines 38-60); Right panel: the card (lines 82-107).
  - Uses of a higher tier: Right panel, Parts of the screen.
- `templates/editor/living.js` (60 lines): The card Living sentence: which figures of a text can be moved or are worked out, and which words are pressed to change.
  - Uses of a higher tier: Right panel.

## Its pieces in other files

- Words, web address, marks: in `templates/canvas/model.js`, lines 490-582.
- Figures count up: in `templates/views/home.js`, lines 28-105.
- Words: in `templates/canvas/renderer.js`, lines 18-62.
- A shape’s words: in `templates/shapeart.js`, lines 175-195.
- Size of pasted words: in `templates/editor/pastein.js`, lines 127-136.
