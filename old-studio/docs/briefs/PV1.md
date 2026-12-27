# PV1: a table's panel by one rule: the heading on top, tiles of an icon and a word under it (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The first of five steps the owner chose on 23 December from a mock he tried (`docs/briefs/mocks/panel-options.html`: open it in a browser; it shows
layout and behaviour, its code is a mock and nothing of it is copied; the look comes from the house theme). His words are in `docs/handoff-data.md`, "THE TABLE'S PANEL, AS THE OWNER CHOSE IT". Read that item, `docs/briefs/TE3.md`, `docs/briefs/TE3b.md`,
`CLAUDE.md`, `AGENTS.md` (worker), `.claude/rules/data-sheet.md`, `.claude/rules/ui.md`, `.claude/rules/editor.md` ("One pane builder"), `.claude/rules/everywhere.md`. Decisions 9536 to 9551. Branch `claude/da-pv1`, from TE3b's head; it merges after TE3b.

## The owner's words

"I like your right panel design." "If you see the screenshot, some section heading is on the top, and the options are on the bottom. In one section, headers or text is on the left, and options are on the right. Let's keep it consistent. Let's go with the
header on the top and all options left to right on the bottom, so we can have bigger tiles with both icon and text, easy to read." "I like that with big tiles, colorful, with a clear icon and clear explanation. Let's do that. Just keep the icon and the short
text of the icon, and the header stays on the top. All the options stay at the bottom of the title, left to right." "Some tiles are too big in your right panel. Sometimes some tiles deserve to be, and some can be small." "I'm very particular about spacing
and alignment. Whenever you have a window, center the window. Make sure the spacing is even on the right panel." Chosen in prompts: the icon over the word; tables now, the rest of the app next. (A colour a card was chosen first and taken back the same day: one colour.)

His picture marked two places of today's panel: in red the rows Freeze, Group, Column width, Row height (a name at the left, its options at the right): not wanted; in green the card Cells (its tiles under the card's name): wanted.

## What the owner sees (every card of a table's panel: Look, Number, Colour by value, Table style, Rows and columns, Cells, Tidy, Formula, the cell styles of TE3b)

- **One rule, no exception**: a card is groups; a group is its heading on top and, under it, its options from left to right.
  - A choice or an act is **a tile: a clear icon in colour over one or two words**, four in a row at the panel's usual width, every tile of the panel the same size.
  - A choice judged by seeing it is the same tile with **the reader's own value or a small picture in the icon's place** (number forms, date forms, table styles, colour by value, cell styles).
  - A value to set (font, size, decimals, a width, a text) is **its heading on top, the control under it**; two short ones may stand side by side as two groups.
  - A colour is **its heading on top, the theme's colours in a row under it**, the last of the row opening the app's one Colours window.
- **Nothing stands at the left of its options any more**, in any card; no icon stands without its word; no line of icons without a heading.
- **One colour** (the owner, 23 December, about 17:05 UTC, after seeing a colour a card in the mock and in the first build: "Color a card. I would like to go back to one color. Too many colors are becoming very flashy. One color is based on the [brand] color, which is blended well"): every card's icons, its head's and its tiles', wear the app's one brand colour on their tinted plate; the chosen tile is the accent's edge and tint. No value is added to the house theme; a section says no colour.
- **Spacing and alignment are measured**: one left edge for every heading and every first tile of a card, one gap between tiles and one between groups in every card, every tile's icon and word centred, no row of tiles of another width.
- Everything today's cards can do stays, with its reason where it is greyed; the right click offers the same acts by the same words.

## How

- **One builder, `PORTAL.panel`**: the form is a way a section asks for (a value of the section, as `kind` is), built once in `templates/panel.js`; section 17's panels do not ask for it, so nothing of a slide's text, shape or chart panel changes in this step. The lines of
  `templates/panel.js` and its stylesheet are section 17's: say first which lines, and the coordinator asks. Never a row, tile or heading drawn in `templates/tcards.js`, `tidy.js` or `fcard.js` themselves.
- The icons' colour is the accent the theme gives; no stylesheet writes a colour (`tools/tokens.py --check`).
- A tile's word is at most two short lines in English, French and Spanish at the panel's usual width and at its narrowest; a word that does not fit is shortened in the words' table, never cut on screen. 44 px by touch.
- What the cards say they wear (lit, mixed, greyed) and every act stay as TE3 and TE3b made them: this step changes how a row is laid, never what it does.
- The start's ceiling is 6,430 KB: the form is the panel's (after the shell); say both figures.

**Not here**: the panel opening the card that fits, Used lately, Find a setting (PV2); trying by pointing (PV3); a card opened big as a window or a tray (PV4); the quick bar at the cells (PV5); the other panels of the app (section 17's, after the owner has seen this one).

## Checks

A check that fails on today's panel, measured in the browser for every group of every card (all unfolded; the usual, the narrowest and the widest panel; light and dark; English, French, Spanish; 390 px): the heading's bottom above its options' top and their left edges equal;
every tile an icon (or a sample, a picture) and a word; tile widths, heights and gaps equal within 0.5 px across the panel; nothing wider than the card; no word cut. The walk's block "PV1: …" with pictures of every card. `check-panel`, `check-cells`, `check-cards`,
`check-core`, `check-help`, tokens, build, all unit tests; the blocks TE3, TE3b, TL1, FS1, FS2, FC1, TE2c, TE2d.

## Done when

The pull request from `claude/da-pv1` is open, ready, mergeable, the rule written into `.claude/rules/data-sheet.md` and its reference in the owner's words (and one line at `.claude/rules/ui.md`'s PN1 saying a table's panel follows this rule), reported to the coordinator with pictures
of every card, light and dark, beside the mock. No product name of another company in any file. Do not merge.
