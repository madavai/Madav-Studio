# PN-1: every right panel of the app as it stands, so that none is forgotten and no option is lost

Written 24 December 2026 by the worker of step PN-1, first half (a list and a mock; no product code). `main` at `ecf2444`.
The points it serves: P102 to P106 and B87 of `tests/points.json` ("The new right panel").

The owner's words (24 December 2026): "the right panel that we developed for data source has a similar theme. That is something that we will extend to the rest of the right panels."
The form (his words of 23 December, `docs/briefs/PV1.md`): the heading on top, under it big tiles of an icon in colour over a short word, four in a row, one brand colour, all of one size, rows that end at the edge. Nothing a person has today is lost.

The mock of the text's panel in that form: `docs/briefs/mocks/panel-text.html` (open it in a browser).
The same list as data, for a later check: `docs/briefs/PN1-list.json`.

## 1. How this list was made, and what it is worth

- The test page was built fresh (`python3 -m engine build --test`) and opened in a browser. Each panel was reached as a person reaches it: a thing chosen on a slide, a tile chosen on a dashboard, a section of a design theme pressed, the pencil of the home and of the band.
- While each panel stood, the one builder of panels (`PORTAL.panel.build`, `templates/panel.js`) was listened to: every card it was handed, with every row, its kind, its key, its id and its choices. So the list is what the app itself asks for, not what was read off the screen and not what the code seems to say.
- A row that only shows in some state (a second colour once a gradient is chosen) is in the list all the same, marked *only when it applies*.
- What could not be pressed in this session is in section 7, read from the one card table and named as such.
- What a listening cannot see is in section 8. It matters: 213 of the 1049 rows are a control of a place's own (`custom`), mostly a button that opens a list, and the items of those lists are not in this list.

## 2. In short

- **46 panels pressed**, on five surfaces: slides (18), a design theme (13), the home (4), dashboards (10), data sources (1). Section 7 names the kinds that were read and not pressed.
- They are made of **122 cards** by their ids. A card that holds other rows on another kind of thing counts as another form of it: **188 forms** in all.
- Those forms hold **1049 rows** and **1271 choices** inside rows. A person meets far more, since the same card stands on many panels: 2,226 rows and 3,186 choices when each panel is counted whole.
- The rows by kind: `custom` 213, `seg` 196, `num` 128, `button` 108, `text` 85, `colour` 68, `tiles` 67, `switch` 61, `slider` 37, `font` 18, `file` 15, `flags` 13, `pair` 12, `words` 10, `stops` 6, `samples` 4, `place` 4, `acts` 2, `turn` 2.
- **Already in the new form**: the table's cards alone (`table`, `tcells`, `tcst`, `tlines`, `tlook`, `tnumber`, `tstyle`, `ttidy`, `tvalue`), on a slide and on a dashboard, and the cards of a data source's sheet, a column's card and the pivot table (section 4). Every other card stands with a name at the left and its control at the right.
- **The text's panel today**: 18 cards, 144 rows, 227 choices with every effect and one recipe added. Opened whole at the panel's 380 pixels it is 6,178 pixels high: seven screens of scrolling.
- **The new form is longer.** In the mock, drawn from the same list: as the text's panel opens (five cards open, thirteen folded) today's form is 1,912 pixels high and the new one 2,589; with every card open 6,418 and 9,818. A tile is 64 high where an icon button was 32 (section 9, question 7).
- The mock's text stands on a slide that also holds a strip of three steps, so its card Appears has the row Shows in: it counts 144 rows and 233 choices.
- Of the 196 short choices (`seg`), 115 are picture tiles named only on hover and 55 more are icons alone. The new form wants a short word under every one: 894 choices in the old cards, 404 different words, 136 of them longer than ten letters, each to be said short in English, French and Spanish.

## 3. The panels

| # | Panel | Where | Reached by | The builder's kind | Cards | Rows | Choices | Point |
|---|---|---|---|---|---|---|---|---|
| 1 | Text box | a slide of one's own | a text chosen | `text` | 18 | 144 | 227 | P102 |
| 2 | Shape | a slide of one's own | a shape chosen | `shape` | 19 | 105 | 226 | P103 |
| 3 | Line or connector | a slide of one's own | a line chosen | `shape` | 7 | 44 | 124 | P103 |
| 4 | Several things | a slide of one's own | two or more things chosen | `many` | 4 | 27 | 60 | P103 |
| 5 | Picture | a slide of one's own | a picture chosen | `pic` | 13 | 49 | 95 | P104 |
| 6 | Place for a picture | a slide of one's own | an empty place of a layout chosen | `pic` | 4 | 24 | 48 | P104 |
| 7 | Icon | a slide of one's own | an icon chosen | `icon` | 7 | 38 | 71 | P104 |
| 8 | Logo box | a slide of one's own | a logo box chosen | `logo` | 4 | 24 | 48 | P104 |
| 9 | Live object | a slide of one's own | an HTML design chosen | `html` | 5 | 29 | 51 | P104 |
| 10 | Slide | a slide of one's own | nothing chosen | `slide` | 6 | 35 | 20 | P105 |
| 11 | Title or subtitle on a slide | a slide of one's own | the theme's title or subtitle chosen | `head-part` | 7 | 31 | 43 | P105 |
| 12 | Living block | a slide of one's own | a living block chosen | `blk` | 24 | 143 | 128 | P106 |
| 13 | Step strip | a slide of one's own | the strip of steps chosen | `steps` | 13 | 55 | 41 | P106 |
| 14 | Controller | a slide of one's own | a controller chosen | `ctl` | 4 | 44 | 62 | P106 |
| 15 | Chart on a slide | a slide of one's own | a chart chosen | `chart` | 26 | 106 | 134 | no point yet |
| 16 | Linked chart | a slide of one's own | a chart made from a table chosen | `chart` | 12 | 51 | 81 | no point yet |
| 17 | Place for a chart | a slide of one's own | an empty place of a layout chosen | `chart` | 4 | 24 | 48 | no point yet |
| 18 | Table on a slide | a slide of one's own | a table chosen | `table` | 17 | 177 | 287 | new form since PV1 |
| 19 | Design theme: Basics | a design theme | the section Basics | `basics` | 1 | 5 | 0 | P105 |
| 20 | Design theme: Hero | a design theme | the section Hero | `hero` | 4 | 16 | 15 | P105 |
| 21 | Design theme: Dashboards | a design theme | the section Dashboards | `dash` | 3 | 8 | 6 | P105 |
| 22 | Design theme: Data | a design theme | the section Data | `data` | 2 | 10 | 8 | P105 |
| 23 | Design theme: Downloaded file | a design theme | the section Downloaded file | `file` | 9 | 31 | 50 | P105 |
| 24 | Cover page | a design theme, section Slides | the cover page, nothing chosen | `end` | 11 | 44 | 21 | P105 |
| 25 | Main page | a design theme, section Slides | the main page, nothing chosen | `look` | 9 | 44 | 24 | P105 |
| 26 | Closing page | a design theme, section Slides | the closing page, nothing chosen | `end` | 11 | 44 | 21 | P105 |
| 27 | Title on a theme's page | a design theme, section Slides | the title chosen | `head` | 7 | 31 | 43 | P105 |
| 28 | Text on a theme's page | a design theme, section Slides | a line of the cover chosen | `text` | 13 | 57 | 103 | P105 |
| 29 | Main area | a design theme, section Slides | the main area chosen | `main` | 3 | 23 | 23 | P105 |
| 30 | Page number | a design theme, section Slides | the page number chosen | `num` | 3 | 14 | 6 | P105 |
| 31 | Logo box on a theme's page | a design theme, section Slides | a logo box chosen | `logo` | 3 | 11 | 19 | P105 |
| 32 | The band | the home's band | the band's pencil, nothing chosen | `hero` | 3 | 15 | 13 | P105 |
| 33 | Text on the band | the home's band | a text chosen | `text` | 13 | 57 | 103 | P105 |
| 34 | Logo box on the band | the home's band | a logo box chosen | `logo` | 3 | 12 | 19 | P105 |
| 35 | Your front page | the home, arranged | the top pencil on the home | `front` | 4 | 8 | 5 | B87 |
| 36 | Dashboard | a dashboard | the top pencil, nothing chosen | `dash` | 2 | 9 | 5 | B87 |
| 37 | Tile: big figure | a dashboard | a big figure chosen | `tile-figure` | 24 | 71 | 97 | no point yet |
| 38 | Tile: chart | a dashboard | a chart chosen | `tile-chart` | 24 | 84 | 90 | no point yet |
| 39 | Tile: table of figures | a dashboard | a table of figures chosen | `tile-table` | 20 | 78 | 92 | no point yet |
| 40 | Tile: text | a dashboard | a text tile in hand | `text` | 15 | 59 | 108 | P102 |
| 41 | Tile: shape | a dashboard | a shape tile in hand | `shape` | 16 | 83 | 182 | P103 |
| 42 | Tile: table of one's own, its cells | a dashboard | a table tile in hand | `table` | 14 | 154 | 243 | new form since PV1 |
| 43 | Tile: table of one's own, the tile | a dashboard | a table tile chosen | `tile-owntable` | 8 | 23 | 27 | B87 |
| 44 | Steps on a dashboard | a dashboard | the strip of steps chosen | `steps` | 11 | 46 | 21 | P106 |
| 45 | Controller on a dashboard | a dashboard | a controller chosen | `tile-ctl` | 3 | 32 | 48 | P106 |
| 46 | Data source: About | a data source | the button About | `about` | 3 | 7 | 0 | facts only |

"The builder's kind" is what the panel is called when it is built (`opts.kind`): the reader's folded and opened cards are kept by it on the device (`portal.panel`). A check can find a panel by it.
"No point yet": the six points name text, shapes, pictures, a slide and a theme, living blocks and steps, a dashboard itself and the home. A chart on a slide and a dashboard's chart, big figure and table of figures are named by none (section 9, question 1).

Every panel on the editing screen stands under one head (`paneFrame`, `templates/editor/panel.js`: `.ed-ph`): the thing's icon, its name, where it stands, its quick actions and the cross. For a text: Change into a chart (`ed-hchart`), Copy the look (`ed-brush`), Duplicate (`ed-hdup`), Delete (`ed-hdel`), Everything on this slide (`ed-hlay`), the cross. A part of the theme changed on a slide has a foot, "As the theme has it" (`ed-astheme`). The head and the foot are part of what must not be lost.

## 4. Which already wear the new form

| Where | Its cards | Made in |
|---|---|---|
| A table on a slide and a table tile's cells | `tlook` Look, `tnumber` Number, `tcst` Cell styles, `tvalue` Colour by value, `tstyle` Table style, `tlines` Rows and columns, `tcells` Cells, `ttidy` Tidy, `table` Table | `templates/tcards.js`, `templates/tidy.js`, `templates/editor/tabletools.js` |
| A data source's sheet (the same cards, by `PORTAL.tcards`) with Tidy `ds-q-t` and Formula `ds-q-f` | as above | `templates/views/data.js` |
| A column's card of a data source | `ds-c-about`, `ds-c-vals`, `ds-c-look`, `ds-c-rows` (and `ds-c-checks`, which does not ask for the form) | `templates/views/data.js` |
| The pivot table's cards, inside a chart's panel once its form is a pivot table | `pvs`, `pvf`, `pvw`, `pvp`, `pvl`, `pvg` | `templates/pivotcards.js` |

Inside a table's panel four cards are still in the old form, since they are shared with every other thing: `tfc` Formula (a card of its own, `templates/fcard.js`), `fx` Effects, `size` Size and position, and `stepsin`, `words`, `click`, `motion`, `arrange` after them. So a table's panel is half new today: the first step of the rebuild ends that.

About a data source (`ds-a-of`, `ds-a-in`, `ds-a-tabs`, `ds-a-st`) is facts with nothing to set: a name at the left, its fact at the right. It holds no option.

## 5. What the panels share

- **One builder.** Every panel is `PORTAL.panel.build(host, cards, ctx, opts)`. A card says `form: "top"` to be laid in the new form; one that does not is laid as ever. The form is laid there alone, so it is built once.
- **One card table.** Which cards a thing shows, and in which order, is `PORTAL.cards.of` (`templates/views/lib/widgets/cards.js`, `KINDS`: 41 kinds). The order everywhere: Appears, the look in hand, the kind's own cards, its look, Size, then In words, When … then, Motion, Arrange.
- **One dictionary of rows.** A text, a shape, a line, a picture, an icon, a title, a box and a file's own things take their rows from `row(k, q)` (`templates/editor/panel.js`, about a hundred rows by a short key). A row changed there changes on each of them.
- **The cards most panels hold** (of the 46 pressed):

| Card | Its name | Panels that hold it | Forms |
|---|---|---|---|
| `size` | Size and position | 32 | 3 |
| `arrange` | Arrange | 20 | 1 |
| `fx` | Effects | 19 | 5 |
| `stepsin` | Appears | 16 | 3 |
| `typo` | Typography | 16 | 6 |
| `depth` | Depth and light | 16 | 2 |
| `matl` | Material | 16 | 2 |
| `click` | When … then | 15 | 3 |
| `motion` | Motion | 14 | 6 |
| `words` | In words | 11 | 2 |
| `border` | Border | 9 | 3 |
| `box` | Box | 7 | 2 |
| `shwin` | Window | 7 | 2 |
| `fill` | Fill | 7 | 2 |
| `follow` | Basics | 7 | 2 |
| `styles` | Styles | 6 | 1 |
| `para` | Paragraph | 6 | 2 |
| `letters` | Letters | 6 | 1 |
| `bg` | Background | 6 | 4 |
| `chart` | Chart | 6 | 6 |

So ten cards (`size`, `arrange`, `fx`, `stepsin`, `typo`, `depth`, `matl`, `click`, `motion`, `words`) are on the text's panel and on most others. Whoever rebuilds the text's panel rebuilds them for everyone.

- **One head** for every thing chosen (`paneFrame`), one side pane for every docked panel (`.fl-pane`, `PORTAL.sidePane`, 380 pixels as it opens, a sheet from below on a phone).
- **One window for a colour** (`PORTAL.colour`), one list of fonts, one icon picker, one menu (`PORTAL.menu`): a row only opens them.

## 6. The order to rebuild them, and in how many steps

Six steps. The first alone; then at most three side by side.

| Step | What | Points | Its files | Can run beside |
|---|---|---|---|---|
| 1 | **The builder learns the form for every kind of row, and the text's panel wears it.** The ten shared cards come with it. The owner sees it before anything else is built. The rule "a name at the left" (`.claude/rules/ui.md`, `.claude/rules/editor.md` and their references) is brought up to date here. | P102 | `templates/panel.js`, `templates/shell.css`, `templates/editor/panel.js` (the dictionary of rows), `templates/editor/pane.js`, `templates/editor/files.js`, `appear.js`, `living.js`, `matter.js`, `ideas.js`, `steps.js` (the card When … then), `recipes.js`, `motion.js` (the card Motion) | nothing |
| 2 | Shapes, lines, connectors, several things; pictures, icons, logos, a live object; a title, a subtitle, a page number, a box, the main area; a file's own things | P103, P104 | `templates/editor/pane.js`, `templates/editor/panel.js`, `templates/editor/files.js`, `shapes.js`, `window.js` | 3, 5 |
| 3 | Living blocks, the strip of steps, controllers | P106 | `templates/editor/blocks.js`, `steps.js`, `camstep.js`, `forks.js`, `looks.js`, `stepsby.js`, `steptime.js`, `spotstep.js`, `stepparts.js`, `motion.js` (the controller's card) | 2, 5 |
| 4 | A slide, a cover, a closing, the band, a design theme and its sections | P105 | `templates/editor/ends.js`, `ground.js`, `sections.js`, `hero.js`, `foot.js`, and the theme's page cards in `templates/editor/panel.js` | 5, 6; after 2 (they meet in `editor/panel.js`) |
| 5 | A dashboard itself, a table tile's own card, the home while it is arranged | B87 | `templates/editor/dashpanel.js`, `templates/views/home.js` | 2, 3, 4, 6 |
| 6 | A chart on a slide, a linked chart, a dashboard's chart, big figure and table of figures, with Callouts, Then and now, Play through time, With matter, Window | no point yet | `templates/editor/pane.js` (the Chart card), `templates/views/lib/widgets/optrows.js`, `notes.js`, `thennow.js`, `timeplay.js`, `matter.js`, `window.js` | 4, 5; after 2, and after the charts' own steps that are running (CP1a, CP2b, PT1b), which work in the same files |

Why this order:

- Step 1 must be alone. The form is the builder's, and the text's panel holds the ten cards every panel holds. Until it is merged no other step knows what a slider, a pair of figures, a switch, a file or a list looks like in the form.
- Steps 2 and 3 do not meet: step 2 keeps to the dictionary of rows and the things drawn by it, step 3 to the parts that make their own cards.
- Steps 2 and 4 meet in one file, `templates/editor/panel.js` (the dictionary for step 2, the theme's page cards for step 4). So 4 comes after 2.
- Step 6 waits for the charts' steps: their files are the chart's option rows.
- Two files every step touches and no order can part: the words in three languages (`templates/shell/languages.js`) and the built page (`site/`). They are why merges go one at a time already.

**A panel should never stand half new.** A shared card (`size`, `fx`) turned to the new form for the text would show new on a shape whose own cards are still old. So step 1 lets a whole pane ask for the form (the kinds that wear it, one list), and a shared card is laid new only in a pane that asks. Each later step adds its kinds to that list. Recommended; it is a choice of the build, not of the owner.

## 7. Read from the code, not pressed

These kinds stand in the one card table. Their cards are made by the same makers as the panels pressed, so their rows are in section 10 under the same card ids; but nobody pressed them in this session, and a check must.

| Kind | Its cards, in order | Why not pressed |
|---|---|---|
| A dashboard's picture tile (`pic`) | `pic`, `shwin`, `size`, `look`, `fx`, `depth`, `matl`, `adv`, `words`, `click`, `motion` | needs a file from the device |
| A dashboard's icon tile (`icon`) | `icon`, `size`, `words`, `click`, `motion` | the icon picker's window did not answer the probe |
| A dashboard's living block (`block`) | as a slide's living block, without Arrange | the gallery asks for figures in a second window |
| A dashboard's linked chart (`lchart`), a place for a chart (`place`), a standard tile (`std`) | `lchart` or `place` or `chart`, then `typo`, `fill`, `border`, `fx`, `depth`, `matl`, `size` | no such tile on the test dashboard |
| A footer's text (`foot`) | `foot` (a theme alone), `typo`, `size` | the house theme's main page has none |
| A place for content (`box`), a drawing of a file (`art`), `live`, `page` | `box` or `live` or `page`, `size`, `arrange` | not on the test pages |
| A thing of an uploaded file's own slide: `fshape`, `fpic`, `fline`, `filepic`, `fileline`, `fileshape`, `fileart`, `filewords` | `lookin`, `anim` (the file's animations), then the kind's ordinary cards | needs an uploaded presentation |
| A presentation's own cover and closing (`end`) | `bg`, `pwords`, `areas`, `anim`, `move`, `end` | the probe's call did not open it |
| The card of a capability switched off (`coreoff`) | one card that says so | needs Admin Control |
| A column's card and the sheet's panel of a data source | section 4 | already in the new form |
| The cards `lookin` (the look in hand), `steplk`, `spot`, `anim`, `dials`, `text` (a shape's words), `lchart`, `figs`, `live`, `page`, `place`, `many` on a dashboard | by their makers | each needs a state of its own: a second look, a spotlight step, a shape with dials |

Not right panels, and not in this list: the assistant's pane (it holds no option), Settings, and the windows. The windows share the panel's rows (`PORTAL.panel.rows`, about thirty calls in eleven files: Download, Send to, Copy, Join, Rename a column, the icon picker's side, Create a chart's cards). The owner's rule names them too ("Panels and windows"): they are a round of their own after the panels.

## 8. What a listening cannot see

1. **What stands inside a `custom` row** (213 rows). Most are a button that opens the app's one menu. Their items are choices a person has today and they are not in this list. Seen while pressing the text's panel: Appears (With the slide, On the next press, After the one before); Driven by (Nothing, A new slider, The pointer across the slide, The pointer over it, Time as the slide comes in, Time in a loop, Time on a press, The clock each minute, The time of day, The date through the year, The scroll); Add a recipe (six ready ones). The check of step 1 must press each such button and keep its items.
2. **Rows that come only when something is added.** An effect brings its own rows (a drop shadow: nine; 3-D: thirteen), a recipe eighteen, a follower one line each, a step its own cards. The text's panel was pressed with every effect and one recipe, so those are in the list; the other panels were pressed as a new thing stands.
3. **A chart's options** (`ch-what`, `ch-by`, `ch-filt`, `ch-outs`, `ch-fmt`, `ch-aim`, `ch-lab`, `ch-look`, and a big figure's `ch-goal`, `ch-ghow`, `ch-gcmp`, `ch-gsize`) are what the engine says for the chart's form. One columns chart, one big figure and one table of figures were pressed, of 34 forms. The charts' own list is `docs/briefs/charts-list.md`.
4. **A living block's rows** change with its kind (well over a hundred kinds). One, a bar race, was pressed.
5. **What is said on hover** (a hint, a reason why a choice is greyed) is not in the list.
6. **Three notes are not word for word.** In the app the card `adv` Advanced (`templates/editor/files.js`, line 347) and the card `end` of a cover and of a closing page (`templates/editor/ends.js`) name one presentation program's file; all three sentences stand in the allow-list `tests/names_allowed.json`, so they are known and no new fault. No product name stands in a document, so this list and the mock say "A presentation file" in their place.

## 9. Open questions, the recommended answer first

1. **A chart's panel belongs to no point.** A chart on a slide, a linked chart, and a dashboard's chart, big figure and table of figures are 6 of the 46 panels, and among the largest.
   - *Recommended: one more point and step 6, after the charts' own steps are merged.* For it: nothing is forgotten and nobody works in the files the charts' builders hold. Against it: until then a chart's panel is the one old panel beside new ones.
   - Or: count them under B87. For it: no new point. Against it: B87 says "a dashboard itself", and a slide's chart would be built by a dashboard's step.
2. **A colour: one circle, or the theme's colours in a row?** The older rule (observation 82, step N4) says a colour is one circle that opens the Colours window and "never a row of swatches". The table's panel, chosen later (23 December), shows the theme's colours in a row with the window as its last circle.
   - *Recommended: the row, as the table's panel.* For it: it is his later word and what he saw and liked; one press for the usual colours. Against it: a text's panel has six colours, so six rows of circles.
   - Or: one circle under its heading. For it: shorter. Against it: two forms of a colour in one app.
   The mock shows the row.
3. **Arrange keeps its words alone (a standing rule: "Icons, not words alone: except Arrange"), or gets icons like every other tile?**
   - *Recommended: an icon over the word, as everywhere.* For it: his newer rule is "no exception", and the tiles line up with the rest. Against it: it ends an exception he once chose.
   - Or: words alone, in tiles of the same size. For it: nothing he chose changes. Against it: the one card without icons.
   The mock shows icons.
4. **A choice with more than eight pictures** (a shadow's 14 presets, a bevel's 13, lighting's 15, word styles' 10).
   - *Recommended: all of them as tiles, four in a row, in a card that starts folded.* For it: nothing is hidden behind a second press. Against it: long cards.
   - Or: the first two rows and a tile "All". For it: shorter. Against it: one more press, and a tile that is not a choice.
5. **Does the whole pane turn at once, or card by card?** (section 6). *Recommended: a pane at once*, so no panel is seen half new. No real case against it but a list of kinds to keep.
6. **The short words.** 894 choices (404 different words) are named today by a word on hover, often a long one ("Each word capitalised", "Offset: bottom right"). Each needs a word of one or two short lines in three languages. *Recommended: the builder of each step proposes them in a table in its pull request, and the reviewer reads the table.* The owner is asked only where a word is the name of a thing he named.

7. **The new form is a third to a half longer** (section 2). The text's panel opens with Appears, Living sentence, Styles, Typography and Leads to open, the other thirteen folded.
   - *Recommended: keep which cards start open as today, and each folded card saying its value in its head.* For it: nothing a person is used to moves; the tiles are his word. Against it: more scrolling inside an open card.
   - Or: only Typography open for a text. For it: the first screen holds what is used most. Against it: Styles and Appears are a press further away than today.
   The mock opens as today; "Open every card" shows the longest it can be.

## 10. Every panel, with its cards in order

A letter in brackets is the form of that card on that panel (section 11).

### Slides

**1. Text box** (a slide of one's own; a text chosen; kind `text`): `stepsin` (a), `lvs`, `styles`, `typo` (a), `para` (a), `lists`, `leads`, `tbox`, `letters`, `size` (a), `box` (a), `fx` (a), `depth` (a), `matl` (a), `words` (a), `click` (a), `motion` (a), `arrange`

**2. Shape** (a slide of one's own; a shape chosen; kind `shape`): `stepsin` (b), `shlook`, `shfig`, `look` (a), `border` (a), `lstyle`, `text`, `typo` (b), `styles`, `letters`, `fx` (b), `depth` (a), `matl` (a), `adv`, `words` (b), `click` (b), `motion` (b), `arrange`, `size` (a)

**3. Line or connector** (a slide of one's own; a line chosen; kind `shape`): `stepsin` (b), `line`, `lstyle`, `size` (a), `fx` (b), `click` (b), `arrange`

**4. Several things** (a slide of one's own; two or more things chosen; kind `many`): `stepsin` (b), `many`, `arrange`, `size` (a)

**5. Picture** (a slide of one's own; a picture chosen; kind `pic`): `stepsin` (b), `pic` (a), `shwin` (a), `size` (a), `look` (b), `fx` (b), `depth` (a), `matl` (a), `adv`, `words` (b), `click` (b), `motion` (c), `arrange`

**6. Place for a picture** (a slide of one's own; an empty place of a layout chosen; kind `pic`): `stepsin` (b), `pic` (b), `size` (a), `arrange`

**7. Icon** (a slide of one's own; an icon chosen; kind `icon`): `stepsin` (b), `icon`, `size` (a), `words` (b), `click` (b), `motion` (b), `arrange`

**8. Logo box** (a slide of one's own; a logo box chosen; kind `logo`): `stepsin` (b), `logo` (a), `size` (a), `arrange`

**9. Live object** (a slide of one's own; an HTML design chosen; kind `html`): `stepsin` (b), `html`, `shwin` (b), `size` (a), `arrange`

**10. Slide** (a slide of one's own; nothing chosen; kind `slide`): `slname`, `sltheme`, `bg` (a), `slide`, `looks`, `where`

**11. Title or subtitle on a slide** (a slide of one's own; the theme's title or subtitle chosen; kind `head-part`): `typo` (a), `para` (b), `size` (a), `box` (b), `fx` (b), `depth` (a), `matl` (a)

**12. Living block** (a slide of one's own; a living block chosen; kind `blk`): `stepsin` (b), `blk`, `blko-what`, `blko-by`, `blko-filt`, `blks`, `blkc`, `blkl`, `blkm`, `blkf`, `blkp`, `blkn`, `shwin` (b), `typo` (c), `fill` (a), `border` (b), `fx` (c), `depth` (a), `matl` (a), `size` (a), `words` (b), `click` (b), `motion` (d), `arrange`

**13. Step strip** (a slide of one's own; the strip of steps chosen; kind `steps`): `steps` (a), `stepc`, `looks`, `stfont`, `out`, `cam` (a), `stepp`, `stepvw`, `stepfx`, `within`, `flow` (a), `size` (a), `arrange`

**14. Controller** (a slide of one's own; a controller chosen; kind `ctl`): `stepsin` (b), `ctl`, `size` (a), `arrange`

**15. Chart on a slide** (a slide of one's own; a chart chosen; kind `chart`): `stepsin` (b), `chart` (a), `notes`, `tn`, `tplay`, `mtr`, `ch-what` (a), `ch-by` (a), `ch-filt` (a), `ch-outs` (a), `ch-fmt` (a), `ch-aim` (a), `ch-lab` (a), `ch-look` (a), `shwin` (b), `typo` (c), `fill` (a), `border` (b), `fx` (c), `depth` (a), `matl` (a), `size` (a), `words` (b), `click` (b), `motion` (e), `arrange`

**16. Linked chart** (a slide of one's own; a chart made from a table chosen; kind `chart`): `stepsin` (b), `chart` (b), `fill` (a), `border` (b), `fx` (c), `depth` (a), `matl` (a), `size` (a), `words` (b), `click` (b), `motion` (f), `arrange`

**17. Place for a chart** (a slide of one's own; an empty place of a layout chosen; kind `chart`): `stepsin` (b), `chart` (c), `size` (a), `arrange`

**18. Table on a slide** (a slide of one's own; a table chosen; kind `table`): `tlook`, `tnumber`, `tcst`, `tvalue`, `tstyle`, `tlines`, `tcells` (a), `ttidy`, `tfc`, `table` (a), `fx` (d), `size` (a), `stepsin` (b), `words` (b), `click` (b), `motion` (f), `arrange`

### Design theme

**19. Design theme: Basics** (a design theme; the section Basics; kind `basics`): `basics`

**20. Design theme: Hero** (a design theme; the section Hero; kind `hero`): `follow` (a), `bg` (b), `hfaces`, `hsize`

**21. Design theme: Dashboards** (a design theme; the section Dashboards; kind `dash`): `follow` (b), `dcharts`, `dtiles`

**22. Design theme: Data** (a design theme; the section Data; kind `data`): `follow` (b), `dtables`

**23. Design theme: Downloaded file** (a design theme; the section Downloaded file; kind `file`): `follow` (b), `dfile`, `dfoot`, `dfoot-0`, `dfoot-1`, `dfoot-2`, `dfoot-3`, `dfoot-4`, `dfoot-5`

**24. Cover page** (a design theme, section Slides; the cover page, nothing chosen; kind `end`): `follow` (b), `bg` (c), `pwords` (a), `colours`, `faces`, `sizes`, `areas` (a), `tiles`, `move`, `end` (a), `theme`

**25. Main page** (a design theme, section Slides; the main page, nothing chosen; kind `look`): `follow` (b), `bg` (d), `colours`, `faces`, `sizes`, `areas` (b), `foot`, `tiles`, `theme`

**26. Closing page** (a design theme, section Slides; the closing page, nothing chosen; kind `end`): `follow` (b), `bg` (c), `pwords` (b), `colours`, `faces`, `sizes`, `areas` (a), `tiles`, `move`, `end` (b), `theme`

**27. Title on a theme's page** (a design theme, section Slides; the title chosen; kind `head`): `typo` (a), `para` (b), `size` (a), `box` (b), `fx` (b), `depth` (a), `matl` (a)

**28. Text on a theme's page** (a design theme, section Slides; a line of the cover chosen; kind `text`): `lvs`, `styles`, `typo` (a), `para` (a), `lists`, `tbox`, `letters`, `size` (a), `box` (a), `fx` (b), `depth` (a), `matl` (a), `arrange`

**29. Main area** (a design theme, section Slides; the main area chosen; kind `main`): `box` (b), `typo` (d), `size` (a)

**30. Page number** (a design theme, section Slides; the page number chosen; kind `num`): `num`, `typo` (e), `size` (a)

**31. Logo box on a theme's page** (a design theme, section Slides; a logo box chosen; kind `logo`): `logo` (a), `size` (a), `arrange`

### Home

**32. The band** (the home's band; the band's pencil, nothing chosen; kind `hero`): `bg` (b), `hfaces`, `hsize`

**33. Text on the band** (the home's band; a text chosen; kind `text`): `lvs`, `styles`, `typo` (a), `para` (a), `lists`, `tbox`, `letters`, `size` (a), `box` (a), `fx` (b), `depth` (a), `matl` (a), `arrange`

**34. Logo box on the band** (the home's band; a logo box chosen; kind `logo`): `logo` (b), `size` (a), `arrange`

**35. Your front page** (the home, arranged; the top pencil on the home; kind `front`): `fa-s-blocks`, `fa-s-order`, `fa-s-look`, `fa-s-hidden`

### Dashboards

**36. Dashboard** (a dashboard; the top pencil, nothing chosen; kind `dash`): `dash`, `looks`

**37. Tile: big figure** (a dashboard; a big figure chosen; kind `tile-figure`): `chart` (d), `ch-what` (b), `ch-by` (b), `ch-goal`, `ch-ghow`, `ch-gcmp`, `ch-gsize`, `ch-filt` (b), `ch-outs` (b), `ch-fmt` (b), `ch-aim` (b), `ch-lab` (b), `ch-look` (b), `shwin` (b), `typo` (f), `fill` (b), `border` (c), `fx` (e), `depth` (b), `matl` (b), `size` (b), `words` (a), `click` (c), `motion` (a)

**38. Tile: chart** (a dashboard; a chart chosen; kind `tile-chart`): `chart` (e), `notes`, `tn`, `tplay`, `mtr`, `ch-what` (c), `ch-by` (c), `ch-filt` (b), `ch-outs` (c), `ch-fmt` (c), `ch-aim` (c), `ch-lab` (c), `ch-look` (b), `shwin` (b), `typo` (f), `fill` (b), `border` (c), `fx` (e), `depth` (b), `matl` (b), `size` (b), `words` (a), `click` (c), `motion` (f)

**39. Tile: table of figures** (a dashboard; a table of figures chosen; kind `tile-table`): `chart` (f), `ch-what` (c), `ch-by` (d), `ch-filt` (b), `ch-outs` (b), `ch-fmt` (b), `ch-aim` (b), `ch-lab` (b), `ch-look` (c), `shwin` (b), `typo` (f), `fill` (b), `border` (c), `fx` (e), `depth` (b), `matl` (b), `size` (b), `words` (a), `click` (c), `motion` (f)

**40. Tile: text** (a dashboard; a text tile in hand; kind `text`): `lvs`, `styles`, `typo` (a), `para` (a), `lists`, `leads`, `tbox`, `letters`, `size` (b), `box` (a), `fx` (b), `depth` (a), `matl` (a), `click` (c), `motion` (a)

**41. Tile: shape** (a dashboard; a shape tile in hand; kind `shape`): `shlook`, `shfig`, `look` (a), `border` (a), `lstyle`, `text`, `typo` (b), `styles`, `letters`, `fx` (b), `depth` (a), `matl` (a), `adv`, `click` (c), `motion` (b), `size` (c)

**42. Tile: table of one's own, its cells** (a dashboard; a table tile in hand; kind `table`): `tlook`, `tnumber`, `tcst`, `tvalue`, `tstyle`, `tlines`, `tcells` (b), `ttidy`, `tfc`, `table` (b), `fx` (d), `size` (b), `click` (c), `motion` (f)

**43. Tile: table of one's own, the tile** (a dashboard; a table tile chosen; kind `tile-owntable`): `table` (c), `typo` (f), `fill` (b), `border` (c), `fx` (e), `depth` (b), `matl` (b), `size` (b)

**44. Steps on a dashboard** (a dashboard; the strip of steps chosen; kind `steps`): `steps` (b), `stepc`, `looks`, `stfont`, `out`, `cam` (b), `stepp`, `stepvw`, `stepfx`, `within`, `flow` (b)

**45. Controller on a dashboard** (a dashboard; a controller chosen; kind `tile-ctl`): `stepsin` (c), `ctl`, `size` (b)

### Data sources

**46. Data source: About** (a data source; the button About; kind `about`): `ds-a-of`, `ds-a-in`, `ds-a-st`


## 11. Every card, with every row and every choice

A line a row: its name, the builder's kind, what a figure may be, its key, its id in the page, then its choices by their words. "(no name)" is a row as wide as its card. Where a card has more than one form, each is listed with the panels that hold it.

### `stepsin` Appears

Form (a). On: Text box. note: "Where the slide is presented. Read or printed, everything stands.".

- **Appears** · custom · key `ap.way`
- **Point by point** · switch · key `ap.pts` · id `ed-ap-pts` · *only when it applies*
- **(no name: as wide as the card)** · custom · key `ap.un` · *only when it applies*
- **How it comes** · custom · key `se.in` · *only when it applies*
- **How it comes** · tiles (one) · key `se.in` · id `ed-ways-in` · 9: At once / Fade / Fly / Wipe / Zoom / Typewriter / Split / Rise / Draw · *only when it applies*
- **From** · seg, icons alone · key `se.from` · id `ed-se-from` · 4: Left / Right / Top / Bottom · *only when it applies*
- **How it goes** · custom · key `se.out`
- **How it goes** · tiles (one) · key `se.out` · id `ed-ways-out` · 9: Stays / Fade / Fly / Wipe / Zoom / Typewriter / Split / Rise / Draw · *only when it applies*
- **Towards** · seg, icons alone · key `se.to` · id `ed-se-to` · 4: Left / Right / Top / Bottom · *only when it applies*
- **Waits** · num 0 to 10 s · key `se.d` · id `ed-se-d` · *only when it applies*
- **Lasts** · num 0.2 to 5 s · key `se.s` · id `ed-se-s` · *only when it applies*

Form (b). On: Shape, Line or connector, Several things, Picture, Place for a picture, Icon, Logo box, Live object, Living block, Controller, Chart on a slide, Linked chart, Place for a chart, Table on a slide. note: "Where the slide is presented. Read or printed, everything stands.".

- **Appears** · custom · key `ap.way`
- **Point by point** · switch · key `ap.pts` · id `ed-ap-pts` · *only when it applies*
- **(no name: as wide as the card)** · custom · key `ap.un` · *only when it applies*
- **Shows in** · flags · key `st` · id `ed-st-in` · 3: Plan / Build / Run
- **How it comes** · custom · key `se.in` · *only when it applies*
- **How it comes** · tiles (one) · key `se.in` · id `ed-ways-in` · 9: At once / Fade / Fly / Wipe / Zoom / Typewriter / Split / Rise / Draw · *only when it applies*
- **From** · seg, icons alone · key `se.from` · id `ed-se-from` · 4: Left / Right / Top / Bottom · *only when it applies*
- **How it goes** · custom · key `se.out`
- **How it goes** · tiles (one) · key `se.out` · id `ed-ways-out` · 9: Stays / Fade / Fly / Wipe / Zoom / Typewriter / Split / Rise / Draw · *only when it applies*
- **Towards** · seg, icons alone · key `se.to` · id `ed-se-to` · 4: Left / Right / Top / Bottom · *only when it applies*
- **Waits** · num 0 to 10 s · key `se.d` · id `ed-se-d` · *only when it applies*
- **Lasts** · num 0.2 to 5 s · key `se.s` · id `ed-se-s` · *only when it applies*
- **Points at** · custom · key `st.pk` · *only when it applies*

Form (c). On: Controller on a dashboard. note: "The steps this tile shows in: walking the steps lights it in these.".

- **Shows in** · flags · key `st` · id `ed-st-in` · 3: Step 1 / Step 2 / Step 3
- **How it comes** · custom · key `se.in` · *only when it applies*
- **How it comes** · tiles (one) · key `se.in` · id `ed-ways-in` · 9: At once / Fade / Fly / Wipe / Zoom / Typewriter / Split / Rise / Draw · *only when it applies*
- **From** · seg, icons alone · key `se.from` · id `ed-se-from` · 4: Left / Right / Top / Bottom · *only when it applies*
- **How it goes** · custom · key `se.out` · *only when it applies*
- **How it goes** · tiles (one) · key `se.out` · id `ed-ways-out` · 9: Stays / Fade / Fly / Wipe / Zoom / Typewriter / Split / Rise / Draw · *only when it applies*
- **Towards** · seg, icons alone · key `se.to` · id `ed-se-to` · 4: Left / Right / Top / Bottom · *only when it applies*
- **Waits** · num 0 to 10 s · key `se.d` · id `ed-se-d` · *only when it applies*
- **Lasts** · num 0.2 to 5 s · key `se.s` · id `ed-se-s` · *only when it applies*
- **Points at** · custom · key `st.pk` · *only when it applies*

### `lvs` Living sentence

On: Text box, Text on a theme's page, Text on the band, Tile: text.

- **Figures** · text · key `lv.none` · id `ed-lv-none`
- **A word to press** · text None to 240 · key `lv.w.new` · id `ed-lv-wn`

### `styles` Styles

On: Text box, Shape, Text on a theme's page, Text on the band, Tile: text, Tile: shape.

- **Text styles** · seg, picture tiles named on hover · key `ts.text` · id `ed-o-tstyle` · 7: Title / Heading / Subheading / Body / Quote / Caption / Label
- **Word styles** · seg, picture tiles named on hover · key `ts.word` · id `ed-o-wstyle` · 10: Plain / Outline / Hollow / Gradient / Deep / Shadow / Lifted / Glow / Neon / Reflection

### `typo` Typography

Form (a). On: Text box, Title or subtitle on a slide, Title on a theme's page, Text on a theme's page, Text on the band, Tile: text. chip in its head: "As the Look has it".

- **Family** · font · key `f.font` · id `ed-o-font`
- **(no name: as wide as the card)** · custom · key `f.fontnote` · *only when it applies*
- **Size** · num 6 to 400 pt · key `f.pt` · id `ed-o-pt`
- **Weight** · seg, icons alone · key `f.fw` · id `ed-o-fw` · 5: Light text / Regular text / Medium text / Semibold text / Bold text
- **Style** · flags · key `f.style` · id `ed-o-style` · 6: Bold / Italic / Underline / Strikethrough / Superscript / Subscript
- **Colour** · colour · key `f.c` · id `ed-o-c`
- **Highlight** · colour · key `f.hl` · id `ed-o-hl`
- **Case** · seg · key `f.case` · id `ed-o-case` · 3: As typed / Each word capitalised / Capitals

Form (b). On: Shape, Tile: shape. starts folded; note: "The shape's own words: a double click types them.".

- **Family** · font · key `f.font` · id `ed-o-font`
- **(no name: as wide as the card)** · custom · key `f.fontnote` · *only when it applies*
- **Size** · num 6 to 400 pt · key `f.pt` · id `ed-o-pt`
- **Weight** · seg, icons alone · key `f.fw` · id `ed-o-fw` · 5: Light text / Regular text / Medium text / Semibold text / Bold text
- **Style** · flags · key `f.style` · id `ed-o-style` · 4: Bold / Italic / Underline / Strikethrough
- **Colour** · colour · key `f.c` · id `ed-o-c`
- **Align** · seg, icons alone · key `f.al` · id `ed-o-al` · 4: Align left / Centre / Align right / Justify

Form (c). On: Living block, Chart on a slide. starts folded; note: "Family and colour dress every word in it; size, style, highlight and alignment its title.".

- **Family** · font · key `f.font` · id `ed-o-font`
- **Size** · num 6 to 96 pt · key `f.pt` · id `ed-o-pt`
- **Style** · flags · key `f.style` · id `ed-o-style` · 4: Bold / Italic / Underline / Strikethrough
- **Colour** · colour · key `f.c` · id `ed-o-c`
- **Highlight** · colour · key `f.hl` · id `ed-o-hl`
- **Align** · seg, icons alone · key `f.al` · id `ed-o-al` · 3: Align left / Centre / Align right

Form (d). On: Main area. starts folded; chip in its head: "As the Look has it"; note: "The words of the tiles in it, on a slide.".

- **Family** · font · key `f.font` · id `ed-o-font`
- **(no name: as wide as the card)** · custom · key `f.fontnote` · *only when it applies*
- **Size** · num 6 to 96 pt · key `f.pt` · id `ed-o-pt`
- **Weight** · seg, icons alone · key `f.fw` · id `ed-o-fw` · 5: Light text / Regular text / Medium text / Semibold text / Bold text
- **Style** · flags · key `f.style` · id `ed-o-style` · 4: Bold / Italic / Underline / Strikethrough
- **Colour** · colour · key `f.c` · id `ed-o-c`
- **Align** · seg, icons alone · key `f.al` · id `ed-o-al` · 4: Align left / Centre / Align right / Justify
- **Line height** · num 0.7 to 3 × · key `f.lh` · id `ed-o-lh`
- **Letter space** · num -5 to 20 pt · key `f.ls` · id `ed-o-ls`

Form (e). On: Page number. chip in its head: "As the Look has it".

- **Family** · font · key `f.font` · id `ed-o-font`
- **(no name: as wide as the card)** · custom · key `f.fontnote` · *only when it applies*
- **Size** · num 6 to 96 pt · key `f.pt` · id `ed-o-pt`
- **Colour** · colour · key `f.c` · id `ed-o-c`
- **Align** · seg, icons alone · key `f.al` · id `ed-o-al` · 3: Align left / Centre / Align right

Form (f). On: Tile: big figure, Tile: chart, Tile: table of figures, Tile: table of one's own, the tile. starts folded; note: "Family and colour dress every word in it; size, style, highlight and alignment its title.".

- **Family** · font · key `t.font` · id `ed-dt-font`
- **Size** · num 6 to 96 pt · key `t.pt` · id `ed-dt-pt`
- **Style** · flags · key `t.style` · id `ed-dt-style` · 4: Bold / Italic / Underline / Strikethrough
- **Colour** · colour · key `t.c` · id `ed-dt-c`
- **Highlight** · colour · key `t.hl` · id `ed-dt-hl`
- **Align** · seg, icons alone · key `t.al` · id `ed-dt-al` · 3: Align left / Centre / Align right

### `para` Paragraph

Form (a). On: Text box, Text on a theme's page, Text on the band, Tile: text. starts folded.

- **Align** · seg, icons alone · key `f.al` · id `ed-o-al` · 4: Align left / Centre / Align right / Justify
- **Line height** · num 0.7 to 3 × · key `f.lh` · id `ed-o-lh`
- **Letter space** · num -5 to 20 pt · key `f.ls` · id `ed-o-ls`

Form (b). On: Title or subtitle on a slide, Title on a theme's page.

- **Align** · seg, icons alone · key `f.al` · id `ed-o-al` · 4: Align left / Centre / Align right / Justify
- **Vertical** · seg, icons alone · key `f.an` · id `ed-o-an` · 3: Top / Middle / Bottom
- **Line height** · num 0.7 to 3 × · key `f.lh` · id `ed-o-lh`
- **Letter space** · num -5 to 20 pt · key `f.ls` · id `ed-o-ls`
- **Space before** · num 0 to 72 pt · key `f.sb` · id `ed-o-sb`
- **Space after** · num 0 to 72 pt · key `f.sa` · id `ed-o-sa`

### `lists` Lists

On: Text box, Text on a theme's page, Text on the band, Tile: text. starts folded.

- **Bullets** · seg, icons alone · key `list` · id `ed-o-list` · 3: No list / Bullets / Numbers
- **Indent** · acts · key `ind` · id `ed-o-ind` · 2: Decrease the indent / Increase the indent
- **Space before** · num 0 to 72 pt · key `f.sb` · id `ed-o-sb`
- **Space after** · num 0 to 72 pt · key `f.sa` · id `ed-o-sa`

### `leads` Leads to

On: Text box, Tile: text.

- **Page** · custom · key `to`
- **Note** · text None to 400 · key `memo` · id `ed-o-memo`

### `tbox` Text box

On: Text box, Text on a theme's page, Text on the band, Tile: text. starts folded.

- **Vertical** · seg, icons alone · key `f.an` · id `ed-o-an` · 3: Top / Middle / Bottom
- **Left, right** · pair 0 to 1 in · key `ins.l, ins.r` · id `ed-o-inslr`
- **Top, bottom** · pair 0 to 1 in · key `ins.t, ins.b` · id `ed-o-instb`
- **Wrap text in the box** · switch · key `f.wrapon` · id `ed-o-wrap`
- **Fit text** · seg, picture tiles named on hover · key `f.fit` · id `ed-o-fit` · 3: As typed / Shrink text / Grow box
- **Direction** · seg, picture tiles named on hover · key `f.dir` · id `ed-o-dir` · 4: Across / Downward / Upward / Stacked
- **Follows** · seg, picture tiles named on hover · key `f.warp` · id `ed-o-warp` · 4: Straight / Arch / Arch under / Circle
- **Columns** · num 1 to 6 · key `f.cols` · id `ed-o-cols`
- **Between columns** · num 0 to 2 in · key `f.cgap` · id `ed-o-cgap`

### `letters` Letters

On: Text box, Shape, Text on a theme's page, Text on the band, Tile: text, Tile: shape. starts folded.

- **Letters** · seg, picture tiles named on hover · key `f.tfk` · id `ed-o-tfk` · 3: Solid / Gradient / Hollow
- **Second colour** · colour · key `f.tc2` · id `ed-o-tc2` · *only when it applies*
- **Angle** · num 0 to 359 ° · key `f.tga` · id `ed-o-tga` · *only when it applies*
- **Outline the letters** · switch · key `f.tlnon` · id `ed-o-tlnon`
- **Outline colour** · colour · key `f.tln` · id `ed-o-tln` · *only when it applies*
- **Outline width** · num 0.25 to 6 pt · key `f.tlw` · id `ed-o-tlw` · *only when it applies*
- **On the words** · seg, picture tiles named on hover · key `tfx.kinds` · id `ed-o-tfx` · 4: None / Shadow / Glow / Reflection

### `size` Size and position

Form (a). On: Text box, Shape, Line or connector, Several things, Picture, Place for a picture, Icon, Logo box, Live object, Title or subtitle on a slide, Living block, Step strip, Controller, Chart on a slide, Linked chart, Place for a chart, Table on a slide, Title on a theme's page, Text on a theme's page, Main area, Page number, Logo box on a theme's page, Text on the band, Logo box on the band. starts folded.

- **Position** · pair -30 to 60 in · key `x, y` · id `ed-pos`
- **Size** · pair 0 to 60 in · key `w, h` · id `ed-wh`
- **Scale** · pair 1 to 1000 % · key `sc.w, sc.h` · id `ed-scale`
- **Keep its shape** · switch · key `lock` · id `ed-lock`
- **Rotate** · turn · key `rot` · id `ed-rot`

Form (b). On: Tile: big figure, Tile: chart, Tile: table of figures, Tile: text, Tile: table of one's own, its cells, Tile: table of one's own, the tile, Controller on a dashboard. starts folded.

- **Width** · seg, picture tiles named on hover · key `d.size` · id `ed-dt-size` · 5: A quarter / A third / Half / Two thirds / Full width

Form (c). On: Tile: shape. starts folded.

- **Width** · seg, picture tiles named on hover · key `d.size` · id `ed-dt-size` · 5: A quarter / A third / Half / Two thirds / Full width
- **Rotate** · turn · key `rot` · id `ed-rot`

### `box` Box

Form (a). On: Text box, Text on a theme's page, Text on the band, Tile: text. starts folded.

- **Fill** · colour · key `f.fill` · id `ed-o-fill`
- **Gradient** · seg, picture tiles named on hover · key `f.grad` · id `ed-o-grad` · 3: Solid / Linear / Radial
- **Second colour** · colour · key `f.fill2` · id `ed-o-fill2`
- **Border** · seg, picture tiles named on hover · key `f.ld` · id `ed-o-ld` · 4: None / Solid / Dashed / Dotted
- **Border colour** · colour · key `f.ln` · id `ed-o-ln`
- **Border width** · num 0.25 to 12 pt · key `f.lw` · id `ed-o-lw`
- **Corners** · seg, picture tiles named on hover · key `f.r` · id `ed-o-rk` · 4: Square / Soft / Round / Pill
- **Corner** · num 0 to 40 px · key `f.r` · id `ed-o-r`
- **Padding** · num 0 to 96 px · key `f.pad` · id `ed-o-pad`

Form (b). On: Title or subtitle on a slide, Title on a theme's page, Main area. starts folded.

- **Fill** · colour · key `f.fill` · id `ed-o-fill`
- **Gradient** · seg, picture tiles named on hover · key `f.grad` · id `ed-o-grad` · 2: Solid / Linear · *only when it applies*
- **Second colour** · colour · key `f.fill2` · id `ed-o-fill2` · *only when it applies*
- **Border** · seg, picture tiles named on hover · key `f.ld` · id `ed-o-ld` · 4: None / Solid / Dashed / Dotted
- **Border colour** · colour · key `f.ln` · id `ed-o-ln` · *only when it applies*
- **Border width** · num 0.25 to 12 pt · key `f.lw` · id `ed-o-lw` · *only when it applies*
- **Corners** · seg, picture tiles named on hover · key `f.r` · id `ed-o-rk` · 4: Square / Soft / Round / Pill
- **Corner** · num 0 to 40 px · key `f.r` · id `ed-o-r`
- **Padding** · num 0 to 96 px · key `f.pad` · id `ed-o-pad`

### `fx` Effects

Form (a). On: Text box. + in its head: "Add an effect".

- **Effects** · seg, picture tiles named on hover · key `fx.kinds` · id `ed-fx-kinds` · 8: None / Shadow / Inner shadow / Glow / Soft edges / Reflection / 3-D / Background blur
- **Drop shadow** · custom · key `fx.0` · id `ed-fx-0`
- **Presets** · seg, picture tiles named on hover · key `fx.0.pre` · id `ed-fx-0-pre` · 14: Offset: bottom right / Offset: bottom / Offset: bottom left / Offset: right / Offset: centre / Offset: left / Offset: top right / Offset: top / Offset: top left / Perspective: upper left / Perspective: upper right / Perspective: below / Perspective: lower left / Perspective: lower right
- **Colour** · colour · key `fx.0.c` · id `ed-fx-0-c`
- **Transparency** · slider 0 to 100 % · key `fx.0.tr` · id `ed-fx-0-tr`
- **Size** · num 1 to 200 % · key `fx.0.s` · id `ed-fx-0-s`
- **Blur** · num 0 to 100 pt · key `fx.0.b` · id `ed-fx-0-b`
- **Angle** · num 0 to 359 ° · key `fx.0.ang` · id `ed-fx-0-ang`
- **Distance** · num 0 to 50 pt · key `fx.0.dist` · id `ed-fx-0-dist`
- **Height** · num 1 to 200 % · key `fx.0.sy` · id `ed-fx-0-sy` · *only when it applies*
- **Slant** · num -80 to 80 ° · key `fx.0.kx` · id `ed-fx-0-kx` · *only when it applies*
- **Inner shadow** · custom · key `fx.1` · id `ed-fx-1`
- **Presets** · seg, picture tiles named on hover · key `fx.1.pre` · id `ed-fx-1-pre` · 9: Offset: bottom right / Offset: bottom / Offset: bottom left / Offset: right / Offset: centre / Offset: left / Offset: top right / Offset: top / Offset: top left
- **Colour** · colour · key `fx.1.c` · id `ed-fx-1-c`
- **Transparency** · slider 0 to 100 % · key `fx.1.tr` · id `ed-fx-1-tr`
- **Blur** · num 0 to 100 pt · key `fx.1.b` · id `ed-fx-1-b`
- **Angle** · num 0 to 359 ° · key `fx.1.ang` · id `ed-fx-1-ang`
- **Distance** · num 0 to 50 pt · key `fx.1.dist` · id `ed-fx-1-dist`
- **Glow** · custom · key `fx.2` · id `ed-fx-2`
- **Colour** · colour · key `fx.2.c` · id `ed-fx-2-c`
- **Size** · num 0 to 100 pt · key `fx.2.b` · id `ed-fx-2-b`
- **Transparency** · slider 0 to 100 % · key `fx.2.tr` · id `ed-fx-2-tr`
- **Soft edges** · custom · key `fx.3` · id `ed-fx-3`
- **Size** · num 0 to 100 pt · key `fx.3.b` · id `ed-fx-3-b`
- **Reflection** · custom · key `fx.4` · id `ed-fx-4`
- **Presets** · seg, picture tiles named on hover · key `fx.4.pre` · id `ed-fx-4-pre` · 6: Tight reflection, touching / Half reflection, touching / Full reflection, touching / Tight reflection, 4 pt offset / Half reflection, 4 pt offset / Full reflection, 4 pt offset
- **Transparency** · slider 0 to 100 % · key `fx.4.tr` · id `ed-fx-4-tr`
- **Size** · num 1 to 100 % · key `fx.4.s` · id `ed-fx-4-s`
- **Distance** · num 0 to 100 pt · key `fx.4.d` · id `ed-fx-4-d`
- **Blur** · num 0 to 100 pt · key `fx.4.b` · id `ed-fx-4-b`
- **3-D format and rotation** · custom · key `fx.5` · id `ed-fx-5`
- **Bevel** · seg, picture tiles named on hover · key `fx.5.bv` · id `ed-fx-5-bv` · 13: None / Round / Relaxed inset / Cross / Cool slant / Angle / Soft round / Convex / Slope / Divot / Riblet / Hard edge / Art deco
- **Bevel width** · num 0 to 100 pt · key `fx.5.bw` · id `ed-fx-5-bw` · *only when it applies*
- **Bevel height** · num 0 to 100 pt · key `fx.5.bh` · id `ed-fx-5-bh` · *only when it applies*
- **Depth** · num 0 to 200 pt · key `fx.5.dz` · id `ed-fx-5-dz`
- **Depth colour** · colour · key `fx.5.dc` · id `ed-fx-5-dc`
- **Contour** · num 0 to 50 pt · key `fx.5.cw` · id `ed-fx-5-cw`
- **Contour colour** · colour · key `fx.5.cc` · id `ed-fx-5-cc`
- **Material** · seg, picture tiles named on hover · key `fx.5.mat` · id `ed-fx-5-mat` · 10: Matte / Warm matte / Plastic / Metal / Dark edge / Soft edge / Flat / Soft metal / Clear / Powder
- **Lighting** · seg, picture tiles named on hover · key `fx.5.lit` · id `ed-fx-5-lit` · 15: Three point / Balanced / Soft / Harsh / Flood / Contrasting / Morning / Sunrise / Sunset / Chilly / Freezing / Flat / Two point / Glow / Bright room
- **X rotation** · num 0 to 359.9 ° · key `fx.5.rx` · id `ed-fx-5-rx`
- **Y rotation** · num 0 to 359.9 ° · key `fx.5.ry` · id `ed-fx-5-ry`
- **Z rotation** · num 0 to 359.9 ° · key `fx.5.rz` · id `ed-fx-5-rz`
- **Perspective** · num 0 to 120 ° · key `fx.5.pv` · id `ed-fx-5-pv`
- **Background blur** · custom · key `fx.6` · id `ed-fx-6`
- **Blur** · num 0 to 100 pt · key `fx.6.b` · id `ed-fx-6-b`

Form (b). On: Shape, Line or connector, Picture, Title or subtitle on a slide, Title on a theme's page, Text on a theme's page, Text on the band, Tile: text, Tile: shape. starts folded; + in its head: "Add an effect".

- **Effects** · seg, picture tiles named on hover · key `fx.kinds` · id `ed-fx-kinds` · 8: None / Shadow / Inner shadow / Glow / Soft edges / Reflection / 3-D / Background blur

Form (c). On: Living block, Chart on a slide, Linked chart. starts folded; + in its head: "Add an effect".

- **Shadow** · switch · key `f.sh` · id `ed-o-sh`
- **Effects** · seg, picture tiles named on hover · key `fx.kinds` · id `ed-fx-kinds` · 4: None / Shadow / Inner shadow / Glow

Form (d). On: Table on a slide, Tile: table of one's own, its cells. starts folded; + in its head: "Add an effect".

- **Effects** · seg, picture tiles named on hover · key `fx.kinds` · id `ed-fx-kinds` · 2: None / Shadow

Form (e). On: Tile: big figure, Tile: chart, Tile: table of figures, Tile: table of one's own, the tile. starts folded; + in its head: "Add an effect".

- **Shadow** · switch · key `t.sh` · id `ed-dt-sh`
- **Effects** · seg, picture tiles named on hover · key `fx.kinds` · id `ed-fx-kinds` · 4: None / Shadow / Inner shadow / Glow

### `depth` Depth and light

Form (a). On: Text box, Shape, Picture, Title or subtitle on a slide, Living block, Chart on a slide, Linked chart, Title on a theme's page, Text on a theme's page, Text on the band, Tile: text, Tile: shape. starts folded; note: "Read or presented, a raised thing casts its shadow and the light follows the pointer; a file shows it flat, with its shadow.".

- **Height** · slider 0 to 5 · key `f.hz` · id `ed-o-hz`

Form (b). On: Tile: big figure, Tile: chart, Tile: table of figures, Tile: table of one's own, the tile. starts folded; note: "Read or presented, a raised thing casts its shadow and the light follows the pointer; a file shows it flat, with its shadow.".

- **Height** · slider 0 to 5 · key `t.hz` · id `ed-dt-hz`

### `matl` Material

Form (a). On: Text box, Shape, Picture, Title or subtitle on a slide, Living block, Chart on a slide, Linked chart, Title on a theme's page, Text on a theme's page, Text on the band, Tile: text, Tile: shape. starts folded; note: "Glass catches the light, paper has a grain and a cut edge, neon glows in the thing's own colour.".

- **Material** · seg, picture tiles named on hover · key `f.mat` · id `ed-o-mat` · 4: None / Glass / Paper / Neon

Form (b). On: Tile: big figure, Tile: chart, Tile: table of figures, Tile: table of one's own, the tile. starts folded; note: "Glass catches the light, paper has a grain and a cut edge, neon glows in the thing's own colour.".

- **Material** · seg, picture tiles named on hover · key `t.mat` · id `ed-dt-mat` · 4: None / Glass / Paper / Neon

### `words` In words

Form (a). On: Text box, Tile: big figure, Tile: chart, Tile: table of figures.

- **In words** · custom · key `words.0`
- **Ideas** · button · key `words.ideas` · id `ed-sn-ideas`

Form (b). On: Shape, Picture, Icon, Living block, Chart on a slide, Linked chart, Table on a slide. starts folded.

- **Ideas** · button · key `words.ideas` · id `ed-sn-ideas`

### `click` When … then

Form (a). On: Text box. + in its head: "Add a recipe".

- **On click** · seg, picture tiles named on hover · key `on.do` · id `ed-on-do` · 6: Nothing / Shows / Hides / Shows or hides / Highlights / Goes
- **Things** · button · key `on.pick` · id `ed-on-pick` · *only when it applies*
- **Goes to** · seg, icons alone · key `on.go` · id `ed-on-go` · 4: A step of this slide / Another slide / A page of the portal / Along the presentation · *only when it applies*
- **Which** · custom · key `on.to` · *only when it applies*
- **Pointer over** · custom · key `rc.list.0`
- **When** · custom · key `rc.w`
- **Follows** · custom · key `rc.of` · *only when it applies*
- **Then** · custom · key `rc.t`
- **Grows to** · num 20 to 400 % · key `rc.v` · id `ed-rc-grow`
- **Turns by** · num -1440 to 1440 ° · key `rc.v` · id `ed-rc-turn` · *only when it applies*
- **Counts to** · num 0 to 1000000000000 · key `rc.v` · id `ed-rc-count` · *only when it applies*
- **Times** · num 1 to 12 · key `rc.v` · id `ed-rc-times` · *only when it applies*
- **Colour** · colour · key `rc.c` · id `ed-rc-c` · *only when it applies*
- **Path** · seg, picture tiles named on hover · key `rc.pa` · id `ed-rc-pa` · 4: Line / Arc / Wave / Loop · *only when it applies*
- **Goes** · pair -30 to 30 in · key `rc.dx, rc.dy` · id `ed-rc-d` · *only when it applies*
- **Fades** · seg, icons alone · key `rc.io` · id `ed-rc-io` · 2: In / Out · *only when it applies*
- **Does** · seg, icons alone · key `rc.do` · id `ed-rc-do` · 2: Shows / Hides · *only when it applies*
- **Things** · custom · key `rc.th` · *only when it applies*
- **Look** · custom · key `rc.lk` · *only when it applies*
- **Lasts** · slider 0.2 to 10 s · key `rc.s` · id `ed-rc-s` · *only when it applies*
- **Moves** · seg, picture tiles named on hover · key `rc.ease` · id `ed-rc-ease` · 3: Soft / Spring / Steady
- **Preview** · button · key `rc.prev` · id `ed-rc-prev`

Form (b). On: Shape, Line or connector, Picture, Icon, Living block, Chart on a slide, Linked chart, Table on a slide. starts folded; + in its head: "Add a recipe".

- **On click** · seg, picture tiles named on hover · key `on.do` · id `ed-on-do` · 6: Nothing / Shows / Hides / Shows or hides / Highlights / Goes
- **Things** · button · key `on.pick` · id `ed-on-pick` · *only when it applies*
- **Goes to** · seg, icons alone · key `on.go` · id `ed-on-go` · 4: A step of this slide / Another slide / A page of the portal / Along the presentation · *only when it applies*
- **Which** · custom · key `on.to` · *only when it applies*

Form (c). On: Tile: big figure, Tile: chart, Tile: table of figures, Tile: text, Tile: shape, Tile: table of one's own, its cells. starts folded; + in its head: "Add a recipe".

- **On click** · seg, picture tiles named on hover · key `on.do` · id `ed-on-do` · 6: Nothing / Shows / Hides / Shows or hides / Highlights / Goes
- **Things** · button · key `on.pick` · id `ed-on-pick` · *only when it applies*
- **Goes to** · seg, icons alone · key `on.go` · id `ed-on-go` · 3: A tab of this dashboard / A step of this dashboard / A page of the portal · *only when it applies*
- **Which** · custom · key `on.to` · *only when it applies*

### `motion` Motion

Form (a). On: Text box, Tile: big figure, Tile: text. starts folded; + in its head: "Add what follows".

- **Driven by** · custom · key `mo.by`
- **Follows** · flags · key `mo.has` · id `ed-mo-has` · 7: Place across / Place down / Size / Turn / Fade / Colour / Text size · *only when it applies*
- **Lasts** · slider 0.5 to 20 s · key `mo.s` · id `ed-mo-s` · *only when it applies*
- **Moves** · seg, picture tiles named on hover · key `mo.ease` · id `ed-mo-ease` · 3: Soft / Spring / Steady · *only when it applies*
- **Preview** · button · key `mo.prev` · id `ed-mo-prev` · *only when it applies*

Form (b). On: Shape, Icon, Tile: shape. starts folded; + in its head: "Add what follows".

- **Driven by** · custom · key `mo.by`
- **Follows** · flags · key `mo.has` · id `ed-mo-has` · 6: Place across / Place down / Size / Turn / Fade / Colour · *only when it applies*
- **Lasts** · slider 0.5 to 20 s · key `mo.s` · id `ed-mo-s` · *only when it applies*
- **Moves** · seg, picture tiles named on hover · key `mo.ease` · id `ed-mo-ease` · 3: Soft / Spring / Steady · *only when it applies*
- **Preview** · button · key `mo.prev` · id `ed-mo-prev` · *only when it applies*

Form (c). On: Picture. starts folded; + in its head: "Add what follows".

- **Driven by** · custom · key `mo.by`
- **Follows** · flags · key `mo.has` · id `ed-mo-has` · 5: Place across / Place down / Size / Turn / Fade · *only when it applies*
- **Lasts** · slider 0.5 to 20 s · key `mo.s` · id `ed-mo-s` · *only when it applies*
- **Moves** · seg, picture tiles named on hover · key `mo.ease` · id `ed-mo-ease` · 3: Soft / Spring / Steady · *only when it applies*
- **Preview** · button · key `mo.prev` · id `ed-mo-prev` · *only when it applies*

Form (d). On: Living block. starts folded; + in its head: "Add what follows".

- **Driven by** · custom · key `mo.by`
- **Follows** · flags · key `mo.has` · id `ed-mo-has` · 6: Place across / Place down / Fade / Plays / Side shown / How many · *only when it applies*
- **Lasts** · slider 0.5 to 20 s · key `mo.s` · id `ed-mo-s` · *only when it applies*
- **Moves** · seg, picture tiles named on hover · key `mo.ease` · id `ed-mo-ease` · 3: Soft / Spring / Steady · *only when it applies*
- **Preview** · button · key `mo.prev` · id `ed-mo-prev` · *only when it applies*

Form (e). On: Chart on a slide. starts folded; + in its head: "Add what follows".

- **Driven by** · custom · key `mo.by`
- **Follows** · flags · key `mo.has` · id `ed-mo-has` · 7: Place across / Place down / Fade / Month / Lit member / How many / Window of months · *only when it applies*
- **Lasts** · slider 0.5 to 20 s · key `mo.s` · id `ed-mo-s` · *only when it applies*
- **Moves** · seg, picture tiles named on hover · key `mo.ease` · id `ed-mo-ease` · 3: Soft / Spring / Steady · *only when it applies*
- **Preview** · button · key `mo.prev` · id `ed-mo-prev` · *only when it applies*

Form (f). On: Linked chart, Table on a slide, Tile: chart, Tile: table of figures, Tile: table of one's own, its cells. starts folded; + in its head: "Add what follows".

- **Driven by** · custom · key `mo.by`
- **Follows** · flags · key `mo.has` · id `ed-mo-has` · 3: Place across / Place down / Fade · *only when it applies*
- **Lasts** · slider 0.5 to 20 s · key `mo.s` · id `ed-mo-s` · *only when it applies*
- **Moves** · seg, picture tiles named on hover · key `mo.ease` · id `ed-mo-ease` · 3: Soft / Spring / Steady · *only when it applies*
- **Preview** · button · key `mo.prev` · id `ed-mo-prev` · *only when it applies*

### `arrange` Arrange

On: Text box, Shape, Line or connector, Several things, Picture, Place for a picture, Icon, Logo box, Live object, Living block, Step strip, Controller, Chart on a slide, Linked chart, Place for a chart, Table on a slide, Text on a theme's page, Logo box on a theme's page, Text on the band, Logo box on the band. starts folded.

- **Order** · words · key `order` · id `ed-ar-order` · 4: Bring to front / Send to back / Bring forward / Send backward
- **Align** · words · key `align` · id `ed-ar-align` · 6: Left / Centre / Right / Top / Middle / Bottom
- **Distribute** · words · key `dist` · id `ed-ar-dist` · 2: Across / Down
- **Group** · words · key `group` · id `ed-ar-group` · 2: Group / Ungroup
- **Merge shapes** · seg, picture tiles named on hover · key `merge` · id `ed-ar-merge` · 5: Join / Combine / Split / Overlap only / Cut out · *only when it applies*

### `shlook` Look

On: Shape, Tile: shape. starts folded.

- **Look** · seg, picture tiles named on hover · key `sh.look` · id `ed-o-look` · 7: Solid / Outline / Soft gradient / Tint with an edge / Hand-drawn / Stripes / Cross-hatch
- **Roughness** · slider 1 to 40 · key `sh.hw` · id `ed-o-hw` · *only when it applies*
- **Hand** · button · key `sh.hs` · id `ed-o-hs` · *only when it applies*
- **Glass** · switch · key `sh.glass` · id `ed-o-glass`
- **Frost** · slider 0 to 24 · key `sh.frost` · id `ed-o-frost` · *only when it applies*
- **See-through** · slider 0 to 95 % · key `sh.clear` · id `ed-o-clear` · *only when it applies*
- **Glow** · switch · key `sh.glow` · id `ed-o-glow` · *only when it applies*

### `shfig` Fills to a figure

On: Shape, Tile: shape. starts folded.

- **Fills to a figure** · switch · key `sh.kf` · id `ed-o-kf`
- **Figures from** · button · key `sh.kffrom` · id `ed-o-kffrom` · *only when it applies*
- **Target** · num 0 to 1000000000000 · key `sh.kftg` · id `ed-o-kftg` · *only when it applies*
- **Filled** · slider 0 to 100 % · key `sh.kfv` · id `ed-o-kfv` · *only when it applies*
- **Follows by** · seg · key `sh.kffm` · id `ed-o-kffm` · 4: Fill / Colour / Size / Turn · *only when it applies*
- **Green from** · num -1000000000000 to 1000000000000 · key `sh.kfgr` · id `ed-o-kfgr` · *only when it applies*
- **Amber from** · num -1000000000000 to 1000000000000 · key `sh.kfam` · id `ed-o-kfam` · *only when it applies*

### `look` Fill

Form (a). On: Shape, Tile: shape.

- **Form** · button · key `form` · id `ed-o-form`
- **Points** · button · key `pts` · id `ed-o-pts`
- **Fill** · seg, picture tiles named on hover · key `f.fk` · id `ed-o-fk` · 6: None / Colour / Picture / Texture / Pattern / Slide
- **Colour** · colour · key `f.fill` · id `ed-o-fill`
- **Gradient** · seg, picture tiles named on hover · key `f.grad` · id `ed-o-grad` · 5: Solid / Linear / Radial / Rectangular / Path
- **Angle** · num 0 to 359 ° · key `f.ga` · id `ed-o-ga` · *only when it applies*
- **Presets** · seg, picture tiles named on hover · key `gpre` · id `ed-o-gpre` · 6: Fade out / Light / Deep / Band / Sheen / The theme's · *only when it applies*
- **Stops** · stops · key `f.gs` · id `ed-o-gs` · *only when it applies*
- **Picture** · file · key `f.fpic` · id `ed-o-fpic` · *only when it applies*
- **Tile** · switch · key `f.ftile` · id `ed-o-ftile` · *only when it applies*
- **Texture** · seg, picture tiles named on hover · key `f.tex` · id `ed-o-tex` · 8: Paper / Canvas / Linen / Sand / Granite / Wood / Cork / Mesh · *only when it applies*
- **Tint** · colour · key `f.fill` · id `ed-o-texc` · *only when it applies*
- **Pattern** · seg, picture tiles named on hover · key `f.pat` · id `ed-o-pat` · 28: 10 per cent / 25 per cent / 50 per cent / 75 per cent / Light across / Dark across / Light down / Dark down / Light downward slant / Light upward slant / Dark downward slant / Dark upward slant / Small grid / Large grid / Diagonal cross / Small check / Large check / Dotted grid / Bricks / Slanted bricks / Weave / Wave / Zigzag / Trellis / Plaid / Divot / Spheres / Shingles · *only when it applies*
- **Foreground** · colour · key `f.fill` · id `ed-o-patfg` · *only when it applies*
- **Background** · colour · key `f.fill2` · id `ed-o-patbg` · *only when it applies*
- **Transparency** · slider 0 to 95 % · key `f.fa` · id `ed-o-ffa` · *only when it applies*
- **Opacity** · slider 0 to 100 % · key `f.op` · id `ed-o-op`

Form (b). On: Picture.

- **Corners** · seg, picture tiles named on hover · key `f.r` · id `ed-o-rk` · 4: Square / Soft / Round / Pill
- **Corner** · num 0 to 40 px · key `f.r` · id `ed-o-r`
- **Border** · seg, picture tiles named on hover · key `f.ld` · id `ed-o-ld` · 4: None / Solid / Dashed / Dotted
- **Border colour** · colour · key `f.ln` · id `ed-o-ln` · *only when it applies*
- **Border width** · num 0.25 to 12 pt · key `f.lw` · id `ed-o-lw` · *only when it applies*

### `border` Border

Form (a). On: Shape, Tile: shape.

- **Border** · seg, picture tiles named on hover · key `f.ld` · id `ed-o-ld` · 4: None / Solid / Dashed / Dotted
- **Colour** · colour · key `f.ln` · id `ed-o-ln`
- **Width** · num 0.25 to 12 pt · key `f.lw` · id `ed-o-lw`
- **Dash type** · seg, picture tiles named on hover · key `f.dp` · id `ed-o-dp` · 11: As its kind / Short dashes / Round dots / Dashes / Dots / Long dashes / Dash and dot / Long dash and dot / Short dash and dot / Long dash, dot, dot / Short dash, dot, dot · *only when it applies*

Form (b). On: Living block, Chart on a slide, Linked chart. starts folded.

- **Colour** · colour · key `f.ln` · id `ed-o-ln`
- **Width** · num 0 to 12 pt · key `f.lw` · id `ed-o-lw`
- **Dash** · seg, picture tiles named on hover · key `f.ld` · id `ed-o-ld` · 3: Solid / Dashed / Dotted · *only when it applies*
- **Corners** · seg, picture tiles named on hover · key `f.r` · id `ed-o-rk` · 4: Square / Soft / Round / Pill
- **Corner** · num 0 to 40 px · key `f.r` · id `ed-o-r`

Form (c). On: Tile: big figure, Tile: chart, Tile: table of figures, Tile: table of one's own, the tile. starts folded.

- **Colour** · colour · key `t.ln` · id `ed-dt-ln`
- **Width** · num 0 to 12 pt · key `t.lw` · id `ed-dt-lw`
- **Dash** · seg, picture tiles named on hover · key `t.ld` · id `ed-dt-ld` · 3: Solid / Dashed / Dotted · *only when it applies*
- **Corners** · seg, picture tiles named on hover · key `t.r` · id `ed-dt-rk` · 4: Square / Soft / Round / Pill
- **Corner** · num 0 to 40 px · key `t.r` · id `ed-dt-r`

### `lstyle` Line style

On: Shape, Line or connector, Tile: shape. starts folded.

- **Compound** · seg, picture tiles named on hover · key `f.cmpd` · id `ed-o-cmpd` · 5: Single / Double / Thick and thin / Thin and thick / Triple
- **Ends** · seg, picture tiles named on hover · key `f.cap` · id `ed-o-cap` · 3: Flat / Round / Square
- **Join** · seg, picture tiles named on hover · key `f.jn` · id `ed-o-jn` · 3: Round / Bevel / Mitre
- **Transparency** · slider 0 to 95 % · key `f.lt` · id `ed-o-lt`
- **Gradient** · switch · key `f.lgr` · id `ed-o-lgr`
- **Stops** · stops · key `f.lgs` · id `ed-o-lgs` · *only when it applies*
- **Angle** · num 0 to 359 ° · key `f.lga` · id `ed-o-lga` · *only when it applies*

### `text` Text in the shape

On: Shape, Tile: shape. starts folded.

- **Vertical** · seg, icons alone · key `f.an` · id `ed-o-an` · 3: Top / Middle / Bottom
- **Left, right** · pair 0 to 1 in · key `ins.l, ins.r` · id `ed-o-inslr`
- **Top, bottom** · pair 0 to 1 in · key `ins.t, ins.b` · id `ed-o-instb`
- **Wrap text in the box** · switch · key `f.wrapon` · id `ed-o-wrap`
- **Fit text** · seg, picture tiles named on hover · key `f.fit` · id `ed-o-fit` · 3: As typed / Shrink text / Grow box
- **Direction** · seg, picture tiles named on hover · key `f.dir` · id `ed-o-dir` · 4: Across / Downward / Upward / Stacked
- **Follows** · seg, picture tiles named on hover · key `f.warp` · id `ed-o-warp` · 4: Straight / Arch / Arch under / Circle
- **Columns** · num 1 to 6 · key `f.cols` · id `ed-o-cols`
- **Between columns** · num 0 to 2 in · key `f.cgap` · id `ed-o-cgap` · *only when it applies*
- **Padding** · num 0 to 96 px · key `f.pad` · id `ed-o-pad`

### `adv` Advanced

On: Shape, Picture, Tile: shape. starts folded; note: "A presentation file leaves the blend mode out.".

- **Blend mode** · seg, picture tiles named on hover · key `f.bl` · id `ed-o-bl` · 6: Normal / Multiply / Screen / Overlay / Darken / Lighten

### `line` Line

On: Line or connector.

- **Colour** · colour · key `f.ln` · id `ed-o-lnc`
- **Width** · num 0.25 to 12 pt · key `f.lw` · id `ed-o-lwl`
- **Dash** · seg, picture tiles named on hover · key `f.ld` · id `ed-o-ldl` · 3: Solid / Dashed / Dotted
- **Dashes** · seg, icons alone · key `f.fl` · id `ed-o-fll` · 3: Still / Flow along / Flow back · *only when it applies*
- **Dash type** · seg, picture tiles named on hover · key `f.dp` · id `ed-o-dp` · 11: As its kind / Short dashes / Round dots / Dashes / Dots / Long dashes / Dash and dot / Long dash and dot / Short dash and dot / Long dash, dot, dot / Short dash, dot, dot · *only when it applies*
- **Start** · seg, icons alone · key `a1` · id `ed-o-a1` · 6: No arrowhead / Triangle / Open arrow / Stealth arrow / Oval / Diamond
- **Start size** · seg, picture tiles named on hover · key `z1` · id `ed-o-z1` · 9: Width small, length small / Width small, length medium / Width small, length large / Width medium, length small / Width medium, length medium / Width medium, length large / Width large, length small / Width large, length medium / Width large, length large · *only when it applies*
- **End** · seg, icons alone · key `a2` · id `ed-o-a2` · 6: No arrowhead / Triangle / Open arrow / Stealth arrow / Oval / Diamond
- **End size** · seg, picture tiles named on hover · key `z2` · id `ed-o-z2` · 9: Width small, length small / Width small, length medium / Width small, length large / Width medium, length small / Width medium, length medium / Width medium, length large / Width large, length small / Width large, length medium / Width large, length large · *only when it applies*

### `many` Shapes and lines

On: Several things.

- **Form** · button · key `mform` · id `ed-o-mform`
- **Start** · seg, icons alone · key `ma1` · id `ed-o-ma1` · 6: No arrowhead / Triangle / Open arrow / Stealth arrow / Oval / Diamond
- **End** · seg, icons alone · key `ma2` · id `ed-o-ma2` · 6: No arrowhead / Triangle / Open arrow / Stealth arrow / Oval / Diamond
- **Width** · num 0.25 to 12 pt · key `mlw` · id `ed-o-mlw`

### `pic` Picture

Form (a). On: Picture.

- **Picture** · file · key `pic` · id `ed-pic`
- **Fit** · seg, picture tiles named on hover · key `pfit` · id `ed-o-pfit` · 3: Fill / Fit / Crop
- **On the slide** · button · key `crop` · id `ed-o-crop`
- **Opacity** · slider 0 to 100 % · key `f.op` · id `ed-o-op`
- **Alt text** · text None to 200 · key `alt` · id `ed-o-alt`

Form (b). On: Place for a picture. note: "A place for a picture: it shows only here, until it holds one.".

- **Picture** · file · key `pic` · id `ed-pic`

### `shwin` Window

Form (a). On: Picture. note: "Any shape as a window: the picture shows through it. In a presentation file it is the picture cropped to that shape, exactly.".

- **Shape** · button · key `wn.p` · id `ed-wn-p`
- **Behind it** · button · key `wn.move` · id `ed-wn-move` · *only when it applies*

Form (b). On: Live object, Living block, Chart on a slide, Tile: big figure, Tile: chart, Tile: table of figures. note: "Any shape as a window: it shows through it, moved and drawn larger as you set. In a presentation file it is a still picture inside the shape.".

- **Shape** · button · key `wn.p` · id `ed-wn-p`
- **Across** · slider -100 to 100 % · key `wn.x` · id `ed-wn-x` · *only when it applies*
- **Up and down** · slider -100 to 100 % · key `wn.y` · id `ed-wn-y` · *only when it applies*
- **Zoom** · slider 100 to 400 % · key `wn.z` · id `ed-wn-z` · *only when it applies*

### `icon` Icon

On: Icon.

- **Icon** · button · key `ic` · id `ed-o-icon`
- **Weight** · slider 0.5 to 3 · key `iw` · id `ed-o-iw`
- **Animation** · seg, icons alone · key `motion` · id `ed-o-motion` · 2: Static / Animated
- **Plays** · seg, icons alone · key `play` · id `ed-o-play` · 2: Always / On hover · *only when it applies*
- **Colour** · colour · key `f.c` · id `ed-o-c`

### `logo` Logo

Form (a). On: Logo box, Logo box on a theme's page. note: "SVG, PNG, JPEG, WebP, GIF or a web page (HTML), animated too, up to 20 MB (3 MB for one that moves). A logo changed here is this slide's alone: the theme keeps its own. In a presentation file an animated logo is a still picture.".

- **Logo** · file · key `logo` · id `ed-logo`

Form (b). On: Logo box on the band. note: "A logo changed here is the band's alone: the slides keep the company's.".

- **Logo** · file · key `logo` · id `ed-logo`
- **(no name: as wide as the card)** · custom · key `hard` · id `ed-hard-logo` · *only when it applies*

### `html` HTML object

On: Live object. note: "Plays inside its box only. It can't reach the app or the internet. In a presentation file it becomes a still picture.".

- **File** · file · key `hx.file` · id `ed-html`
- **Plays** · seg · key `hx.play` · id `ed-html-play` · 3: Always / On hover / Still

### `slname` This slide

On: Slide.

- **Name** · text None to 80 · key `sl.name` · id `ed-sl-name`

### `sltheme` Theme

On: Slide.

- **Wears** · custom · key `sl.wear`
- **Its look** · button · key `sl.edit` · id `ed-sl-theme` · *only when it applies*
- **Its parts** · button · key `sl.parts` · id `ed-sl-parts` · *only when it applies*
- **Apply theme to all slides** · button · key `sl.all.theme` · id `ed-all-theme`
- **Apply parts to all slides** · button · key `sl.all.parts` · id `ed-all-parts` · *only when it applies*

### `bg` Background

Form (a). On: Slide.

- **Kind** · seg, picture tiles named on hover · key `bg.kind` · id `ed-bg-kind` · 4: Solid / Linear / Radial / Picture
- **Colour** · colour · key `f.fill` · id `ed-bg-c`
- **Angle** · num 0 to 359 ° · key `f.ga` · id `ed-o-ga` · *only when it applies*
- **Presets** · seg, picture tiles named on hover · key `gpre` · id `ed-o-gpre` · 5: The theme's / Light / Deep / Band / Sheen · *only when it applies*
- **Stops** · stops · key `f.gs` · id `ed-o-gs` · *only when it applies*
- **Picture** · file · key `bg.pic` · id `ed-bg-pic` · *only when it applies*
- **Fit** · seg, icons alone · key `bg.fit` · id `ed-bg-fit` · 4: Fill / Fit / Stretch / Tile · *only when it applies*
- **Transparency** · slider 0 to 90 % · key `bg.a` · id `ed-bg-a` · *only when it applies*
- **As it was** · button · key `bg.back` · id `ed-bg-back` · *only when it applies*
- **Apply background to all slides** · button · key `sl.all.ground` · id `ed-all-bg`

Form (b). On: Design theme: Hero, The band.

- **Kind** · seg, picture tiles named on hover · key `bg.kind` · id `ed-bg-kind` · 4: Solid / Linear / Radial / Picture
- **Colour** · colour · key `f.fill` · id `ed-bg-c`
- **Angle** · num 0 to 359 ° · key `f.ga` · id `ed-o-ga` · *only when it applies*
- **Presets** · seg, picture tiles named on hover · key `gpre` · id `ed-o-gpre` · 5: The house's / Light / Deep / Band / Sheen · *only when it applies*
- **Stops** · stops · key `f.gs` · id `ed-o-gs` · *only when it applies*
- **Picture** · file · key `bg.pic` · id `ed-bg-pic` · *only when it applies*
- **Fit** · seg, icons alone · key `bg.fit` · id `ed-bg-fit` · 4: Fill / Fit / Stretch / Tile · *only when it applies*
- **Transparency** · slider 0 to 90 % · key `bg.a` · id `ed-bg-a` · *only when it applies*
- **As it was** · button · key `bg.back` · id `ed-bg-back` · *only when it applies*
- **(no name: as wide as the card)** · custom · key `hard` · id `ed-hard-bg` · *only when it applies*

Form (c). On: Cover page, Closing page.

- **Kind** · seg, picture tiles named on hover · key `bg.kind` · id `ed-bg-kind` · 4: Solid / Linear / Radial / Picture
- **Colour** · colour · key `f.fill` · id `ed-bg-c`
- **Angle** · num 0 to 359 ° · key `f.ga` · id `ed-o-ga` · *only when it applies*
- **Presets** · seg, picture tiles named on hover · key `gpre` · id `ed-o-gpre` · 5: The theme's / Light / Deep / Band / Sheen · *only when it applies*
- **Stops** · stops · key `f.gs` · id `ed-o-gs` · *only when it applies*
- **Picture** · file · key `bg.pic` · id `ed-bg-pic` · *only when it applies*
- **Fit** · seg, icons alone · key `bg.fit` · id `ed-bg-fit` · 4: Fill / Fit / Stretch / Tile · *only when it applies*
- **Transparency** · slider 0 to 90 % · key `bg.a` · id `ed-bg-a` · *only when it applies*
- **As it was** · button · key `bg.back` · id `ed-bg-back` · *only when it applies*

Form (d). On: Main page.

- **Kind** · seg, picture tiles named on hover · key `bg.kind` · id `ed-bg-kind` · 4: Solid / Linear / Radial / Picture
- **Colour** · colour · key `f.fill` · id `ed-bg-c`
- **Angle** · num 0 to 359 ° · key `f.ga` · id `ed-o-ga` · *only when it applies*
- **Presets** · seg, picture tiles named on hover · key `gpre` · id `ed-o-gpre` · 5: The theme's / Light / Deep / Band / Sheen · *only when it applies*
- **Stops** · stops · key `f.gs` · id `ed-o-gs` · *only when it applies*
- **Picture** · file · key `bg.pic` · id `ed-bg-pic` · *only when it applies*
- **Fit** · seg, icons alone · key `bg.fit` · id `ed-bg-fit` · 4: Fill / Fit / Stretch / Tile · *only when it applies*
- **Transparency** · slider 0 to 90 % · key `bg.a` · id `ed-bg-a` · *only when it applies*
- **As it was** · button · key `bg.back` · id `ed-bg-back` · *only when it applies*
- **Band behind the title** · switch · key `band` · id `ed-band`

### `slide` Slide

On: Slide.

- **Transition** · custom · key `move.m`
- **Direction** · seg, icons alone · key `move.d` · id `ed-move-d` · *only when it applies*
- **Speed** · num 0.2 to 3 s · key `move.s` · id `ed-move-s` · *only when it applies*
- **Apply transition to all slides** · button · key `sl.all.move` · id `ed-all-move`
- **Footer** · switch · key `sl.foot` · id `ed-sl-foot` · *only when it applies*
- **Layout** · button · key `sl.layout` · id `ed-sl-layout`
- **Columns** · acts · key `sl.lay` · id `ed-sl-lay` · 4: One column / Two columns / Three columns / A large one and the rest beside it
- **Slide file** · file · key `sl.file` · id `ed-sl-file`
- **Spreadsheet** · file · key `sl.sheet` · id `ed-sl-sheet`
- **Caption** · text None to 300 · key `sl.story` · id `ed-sl-story`

### `looks` Looks

On: Slide, Step strip, Dashboard, Steps on a dashboard. + in its head: "Add a look"; note: "Arrange the same things twice or more: the app works out every step in between. Add a look, then move, size, turn or colour things in it.".

- **Name it** · custom · key `lk.names` · *only when it applies*
- **Scrub** · custom · key `lk.scrub` · *only when it applies*
- **Moves** · seg, picture tiles named on hover · key `lk.ease` · id `ed-lk-ease` · 3: Soft / Spring / Steady · *only when it applies*
- **Lasts** · slider 0.2 to 6 s · key `lk.s` · id `ed-lk-s` · *only when it applies*
- **Play** · button · key `lk.play` · id `ed-lk-play` · *only when it applies*

### `where` Where it stands

On: Slide. note: "A slide stands in one place: its presentation (and a section of it), or by itself in a folder of the home.".

- **Section** · custom · key `sl.sec`
- **Folder** · custom · key `sl.folder`
- **Presentation** · custom · key `sl.deck`
- **In the list of slides** · switch · key `sl.flow` · id `ed-sl-flow`

### `blk` Block

On: Living block.

- **Kind** · custom · key `bk.bk`
- **Figures** · custom · key `bk.figs`
- **Title** · text None to 80 · key `bk.name` · id `ed-bk-name`
- **Bars** · num 3 to 10 · key `bk.top` · id `ed-bk-top`
- **Shows** · seg, picture tiles named on hover · key `bk.sh` · id `ed-bk-sh` · 3: Both / Figure / Gauge · *only when it applies*
- **Target** · num 0 to 1000000000000 · key `bk.tg` · id `ed-bk-tg` · *only when it applies*
- **By the date** · text None to 10 · key `bk.dd` · id `ed-bk-dd` · *only when it applies*
- **What if** · num -50 to 50 % · key `bk.wp` · id `ed-bk-wp` · *only when it applies*
- **Since the date** · text None to 10 · key `bk.dd` · id `ed-bk-dds` · *only when it applies*
- **Stages** · text None to 200 · key `bk.st` · id `ed-bk-st` · *only when it applies*
- **Drawn as** · seg, picture tiles named on hover · key `bk.ly` · id `ed-bk-ly` · 2: Tree / Org chart · *only when it applies*
- **Icon** · custom · key `bk.ic` · *only when it applies*
- **Each icon** · num 0 to 1000000000000 · key `bk.per` · id `ed-bk-per` · *only when it applies*
- **Each coin** · num 0 to 1000000000000 · key `bk.per` · id `ed-bk-coin` · *only when it applies*
- **Sides** · seg, picture tiles named on hover · key `bk.sd` · id `ed-bk-sd` · 2: Two members / Two measures · *only when it applies*
- **Sides** · seg, picture tiles named on hover · key `bk.sd` · id `ed-bk-sdm` · 2: Two months / Two measures · *only when it applies*
- **Sides** · seg, picture tiles named on hover · key `bk.sd` · id `ed-bk-sds` · 2: Its split / Two measures · *only when it applies*
- **One side** · custom · key `bk.sa` · *only when it applies*
- **Other side** · custom · key `bk.sb` · *only when it applies*
- **Against** · custom · key `bk.mx0` · *only when it applies*
- **Compare** · custom · key `bk.cmp`
- **Against** · custom · key `bk.mx0` · *only when it applies*
- **Stands on** · custom · key `bk.cs` · *only when it applies*
- **Compare** · custom · key `bk.cmpw` · *only when it applies*
- **Up** · custom · key `bk.mx0` · *only when it applies*
- **Size** · custom · key `bk.mx1` · *only when it applies*
- **Uses** · custom · key `bk.use` · *only when it applies*
- **From** · custom · key `bk.pa` · *only when it applies*
- **To** · custom · key `bk.pb` · *only when it applies*
- **Before** · custom · key `bk.pa` · *only when it applies*
- **After** · custom · key `bk.pb` · *only when it applies*
- **Colour** · colour · key `bk.c1` · id `ed-bk-c1`
- **Speed** · custom · key `bk.sp`
- **Plays** · custom · key `bk.how` · *only when it applies*
- **Living block** · button · key `bk.chart` · id `ed-bk-chart`
- **Preview** · button · key `bk.prev` · id `ed-bk-prev`

### `blko-what` What it counts

On: Living block.

- **Measure** · custom · key `bk.o.m`
- **Divided by** · custom · key `bk.o.per`

### `blko-by` Grouped by

On: Living block.

- **By** · custom · key `bk.o.dim.0`

### `blko-filt` Filters of its own

On: Living block. starts folded.

- **Month** · custom · key `bk.o.f.month`
- **Shop** · custom · key `bk.o.f.d0`
- **Country** · custom · key `bk.o.f.d1`
- **Way** · custom · key `bk.o.f.d2`
- **Product** · custom · key `bk.o.f.d3`
- **Seller** · custom · key `bk.o.f.d4`

### `blks` Style

On: Living block.

- **Style** · seg, picture tiles named on hover · key `bk.sty` · id `ed-bk-sty` · 5: Clean / Bold / Outline / Soft / Hand-drawn
- **Drawn as** · custom · key `bk.as`
- **New blocks** · button · key `bk.keep` · id `ed-bk-keep`

### `blkc` Colours

On: Living block.

- **Palette** · custom · key `bk.pl`
- **Stands out** · custom · key `bk.hi`
- **By a rule** · custom · key `bk.cr`
- **The figure** · num 0 to 1000000000000 · key `bk.cv` · id `ed-bk-cv` · *only when it applies*
- **Member** · custom · key `bk.mem`
- **Its colour** · colour · key `bk.mcc` · id `ed-bk-mcc`
- **Its colour** · button · key `bk.mc0` · id `ed-bk-mc0` · *only when it applies*

### `blkl` Labels and figures

On: Living block.

- **Title** · switch · key `bk.lt` · id `ed-bk-lt`
- **Names** · switch · key `bk.ln` · id `ed-bk-ln`
- **Figures** · switch · key `bk.lv` · id `ed-bk-lv`
- **Shares and targets** · switch · key `bk.lp` · id `ed-bk-lp` · *only when it applies*
- **Says itself in a sentence** · switch · key `bk.sy` · id `ed-bk-sy`
- **Words** · seg, picture tiles named on hover · key `bk.lz` · id `ed-bk-lz` · 3: Small / Normal / Large
- **Figures as** · seg, picture tiles named on hover · key `bk.lw` · id `ed-bk-lw` · 3: As their page writes them / Short: 1.2k, 3.4M / Whole numbers

### `blkm` Members

On: Living block.

- **Shows** · custom · key `bk.tn` · *only when it applies*
- **The rest as one** · switch · key `bk.ot` · id `ed-bk-ot` · *only when it applies*
- **Order** · custom · key `bk.or` · *only when it applies*
- **Member** · custom · key `bk.mem`
- **Its picture** · custom · key `bk.pic`

### `blkf` Shape

On: Living block.

- **Corners** · seg, picture tiles named on hover · key `bk.rd` · id `ed-bk-rd` · 3: Sharp / Normal / Curved
- **Thickness** · seg, picture tiles named on hover · key `bk.tk` · id `ed-bk-tk` · 3: Thin / Normal / Thick · *only when it applies*
- **Gaps** · seg, picture tiles named on hover · key `bk.gp` · id `ed-bk-gp` · 3: Tight / Normal / Wide
- **Background** · seg, picture tiles named on hover · key `bk.bg` · id `ed-bk-bg` · 3: None / Card / Tint

### `blkp` Motion style

On: Living block.

- **Its parts** · seg, picture tiles named on hover · key `bk.sq` · id `ed-bk-sq` · 2: One by one / Together · *only when it applies*
- **At its end** · seg, picture tiles named on hover · key `bk.hd` · id `ed-bk-hd` · 3: No pause / Brief / Lasting
- **Comes in** · custom · key `bk.en`
- **Plays as it comes into view** · switch · key `bk.vw` · id `ed-bk-vw`

### `blkn` Notes and stamp

On: Living block.

- **The period before, faint behind** · switch · key `bk.gh` · id `ed-bk-gh`
- **Note** · text None to 60 · key `bk.nt0` · id `ed-bk-nt0`
- **Shown** · custom · key `bk.na0` · *only when it applies*
- **Pinned to** · custom · key `bk.no0` · *only when it applies*
- **Another note** · text None to 60 · key `bk.nt1` · id `ed-bk-nt1` · *only when it applies*
- **Shown** · custom · key `bk.na1` · *only when it applies*
- **Pinned to** · custom · key `bk.no1` · *only when it applies*
- **Another note** · text None to 60 · key `bk.nt2` · id `ed-bk-nt2` · *only when it applies*
- **Shown** · custom · key `bk.na2` · *only when it applies*
- **Pinned to** · custom · key `bk.no2` · *only when it applies*
- **Stamp** · text None to 16 · key `bk.spt` · id `ed-bk-spt`
- **Stamped** · custom · key `bk.spr` · *only when it applies*

### `fill` Fill

Form (a). On: Living block, Chart on a slide, Linked chart. starts folded.

- **Fill** · colour · key `f.fill` · id `ed-o-fill`
- **Second colour** · colour · key `f.fill2` · id `ed-o-fill2` · *only when it applies*
- **Transparency** · slider 0 to 95 % · key `f.fa` · id `ed-o-fa` · *only when it applies*
- **Padding** · num 0 to 96 px · key `f.pad` · id `ed-o-pad`

Form (b). On: Tile: big figure, Tile: chart, Tile: table of figures, Tile: table of one's own, the tile.

- **Fill** · colour · key `t.fill` · id `ed-dt-fill`
- **Second colour** · colour · key `t.fill2` · id `ed-dt-fill2` · *only when it applies*
- **Transparency** · slider 0 to 95 % · key `t.fa` · id `ed-dt-fa` · *only when it applies*
- **Padding** · num 0 to 96 px · key `t.pad` · id `ed-dt-pad`

### `steps` Steps

Form (a). On: Step strip. + in its head: "Add a step"; note: "A click on a chip on the slide takes its step in hand: then a click on a thing puts it in that step or takes it out.".

- **Step 1** · custom · key `stn.0`
- **Step 2** · custom · key `stn.1`
- **Step 3** · custom · key `stn.2`
- **Steps from** · seg, icons alone · key `sp.by` · id `ed-sp-by` · 5: By hand / From the script / The remarkable / From the arrows / From a chart's months
- **Script** · text None to 4000 · key `sp.say` · id `ed-sp-say` · *only when it applies*
- **Chart** · custom · key `sp.mc` · id `ed-sp-mc` · *only when it applies*
- **Found** · custom · key `sp.byf` · *only when it applies*
- **The steps** · button · key `sp.byg` · id `ed-sp-byg` · *only when it applies*
- **Numbering** · seg, picture tiles named on hover · key `sp.num` · id `ed-sp-num` · 2: Figures / Letters
- **Timeline** · button · key `sp.tl` · id `ed-sp-tl`
- **Walkthrough** · button · key `sp.rec` · id `ed-sp-rec`

Form (b). On: Steps on a dashboard. + in its head: "Add a step"; note: "Choose a tile, then put it in a step in its panel. Walking the steps lights each step's tiles.".

- **Step 1** · custom · key `stn.0`
- **Step 2** · custom · key `stn.1`
- **Step 3** · custom · key `stn.2`
- **Steps from** · seg, icons alone · key `sp.by` · id `ed-sp-by` · 5: By hand / From the script / The remarkable / From the arrows / From a chart's months
- **Script** · text None to 4000 · key `sp.say` · id `ed-sp-say` · *only when it applies*
- **Chart** · custom · key `sp.mc` · id `ed-sp-mc` · *only when it applies*
- **Found** · custom · key `sp.byf` · *only when it applies*
- **The steps** · button · key `sp.byg` · id `ed-sp-byg` · *only when it applies*
- **Numbering** · seg, picture tiles named on hover · key `sp.num` · id `ed-sp-num` · 2: Figures / Letters
- **Timeline** · button · key `sp.tl` · id `ed-sp-tl`
- **Walkthrough** · button · key `sp.rec` · id `ed-sp-rec`
- **The strip** · button · key `sp.drop` · id `ed-sp-drop`

### `stepc` Step 1's colour

On: Step strip, Steps on a dashboard.

- **Colour** · colour · key `sp.c` · id `ed-sp-c`

### `stfont` Typography

On: Step strip, Steps on a dashboard.

- **Family** · font · key `sp.font` · id `ed-sp-font`
- **Size** · num 6 to 40 pt · key `sp.pt` · id `ed-sp-pt`

### `out` Outside the step

On: Step strip, Steps on a dashboard.

- **The others** · seg, icons alone · key `sp.out` · id `ed-sp-out` · 6: Dimmed / Hidden / As they are / Trail / Build up / Spotlight

### `cam` Step 1's camera

Form (a). On: Step strip. note: "Walking the steps flies the view from one step to the next. Take a step in hand: its view stands on the slide as a frame; drag it to move it, its handle to zoom.".

- **View** · seg, icons alone · key `sp.cmm` · id `ed-sp-cmm` · 3: Whole / Its things / A place of its own
- **Zoom** · slider 1 to 8 × · key `sp.cmz` · id `ed-sp-cmz` · *only when it applies*

Form (b). On: Steps on a dashboard. note: "Walking the steps tours the dashboard: the view moves to each step's tiles, wherever they stand.".

- **View** · seg, icons alone · key `sp.cmm` · id `ed-sp-cmm` · 2: Whole / Its tiles
- **Zoom** · slider 1 to 8 × · key `sp.cmz` · id `ed-sp-cmz` · *only when it applies*

### `stepp` Step 1's pace and note

On: Step strip, Steps on a dashboard.

- **Seconds** · num 1 to 60 s · key `sp.ss` · id `ed-sp-ss`
- **Note** · text None to 400 · key `sp.nt` · id `ed-sp-nt`
- **Waits for** · custom · key `sp.wt` · id `ed-sp-wt`
- **The answer** · custom · key `sp.wa` · id `ed-sp-wa` · *only when it applies*

### `stepvw` Step 1's view

On: Step strip, Steps on a dashboard. note: "Walking the steps puts each step's filters on the charts, and the charts move from one to the next.".

- **Filters** · button · key `sp.vwtake` · id `ed-sp-vwtake`
- **Saved view** · button · key `sp.vwv` · id `ed-sp-vwv` · *only when it applies*
- **The view** · button · key `sp.vwclr` · id `ed-sp-vwclr` · *only when it applies*

### `stepfx` Step 1's path

On: Step strip, Steps on a dashboard.

- **Choices** · custom · key `sp.fk` · id `ed-sp-fk`
- **Then goes to** · custom · key `sp.nx` · id `ed-sp-nx`
- **The story's map** · custom · key `sp.map` · id `ed-sp-map` · *only when it applies*
- **In the story** · custom · key `sp.wh` · id `ed-sp-wh`
- **Figure** · custom · key `sp.whf` · id `ed-sp-whf` · *only when it applies*
- **Rule** · custom · key `sp.whop` · id `ed-sp-whop` · *only when it applies*
- **Number** · custom · key `sp.whv` · id `ed-sp-whv` · *only when it applies*
- **Now** · custom · key `sp.whs` · id `ed-sp-whs` · *only when it applies*

### `within` Inside a step

On: Step strip, Steps on a dashboard.

- **Its things come** · seg, picture tiles named on hover · key `sp.tm` · id `ed-sp-tm` · 3: Together / One after another / Overlapping

### `flow` Play the flow

Form (a). On: Step strip.

- **By itself, once the slide is in** · switch · key `sp.play` · id `ed-sp-play`
- **Each step** · slider 1 to 10 s · key `sp.s` · id `ed-sp-s` · *only when it applies*
- **My pace** · button · key `sp.rp` · id `ed-sp-rp`
- **My pace** · button · key `sp.rpn` · id `ed-sp-rpn` · *only when it applies*
- **Recording** · button · key `sp.rps` · id `ed-sp-rps` · *only when it applies*
- **Recorded** · button · key `sp.rpc` · id `ed-sp-rpc` · *only when it applies*
- **Scroll** · switch · key `sp.sc` · id `ed-sp-sc`

Form (b). On: Steps on a dashboard.

- **By itself, once the dashboard is read** · switch · key `sp.play` · id `ed-sp-play`
- **Each step** · slider 1 to 10 s · key `sp.s` · id `ed-sp-s` · *only when it applies*
- **My pace** · button · key `sp.rp` · id `ed-sp-rp`
- **My pace** · button · key `sp.rpn` · id `ed-sp-rpn` · *only when it applies*
- **Recording** · button · key `sp.rps` · id `ed-sp-rps` · *only when it applies*
- **Recorded** · button · key `sp.rpc` · id `ed-sp-rpc` · *only when it applies*
- **Scroll** · switch · key `sp.sc` · id `ed-sp-sc`

### `ctl` Controller

On: Controller, Controller on a dashboard.

- **Kind** · seg, picture tiles named on hover · key `mc.ck` · id `ed-mc-ck` · 11: Slider / Dial / Play bar / Chips / Compare switch / Stepper / Range / Dropdown / List / Pad / Knob
- **Name** · text None to 40 · key `mc.nm` · id `ed-mc-nm`
- **Drives** · custom · key `mc.dv`
- **Steps through** · seg, icons alone · key `mc.src` · id `ed-mc-src` · 3: A range / Values / A chart's months
- **Chart** · custom · key `mc.chart` · *only when it applies*
- **Filter** · custom · key `mc.fl` · *only when it applies*
- **From, to** · pair -1000000000 to 1000000000 · key `mc.lo, mc.hi` · id `ed-mc-range`
- **Values** · text None to 600 · key `mc.list` · id `ed-mc-list` · *only when it applies*
- **Scenes** · text None to 300 · key `mc.scn` · id `ed-mc-scn` · *only when it applies*
- **Now** · button · key `mc.sck` · id `ed-mc-sck` · *only when it applies*
- **The scene lit** · button · key `mc.scr` · id `ed-mc-scr` · *only when it applies*
- **Up, from, to** · pair -1000000000 to 1000000000 · key `mc.lo2, mc.hi2` · id `ed-mc-range2` · *only when it applies*
- **Across is** · text None to 40 · key `mc.nx` · id `ed-mc-nx` · *only when it applies*
- **Up is** · text None to 40 · key `mc.ny` · id `ed-mc-ny` · *only when it applies*
- **Starts at** · num -1000000000 to 1000000000 · key `mc.at` · id `ed-mc-at`
- **Second at** · num -1000000000 to 1000000000 · key `mc.at2` · id `ed-mc-at2` · *only when it applies*
- **Each value** · slider 0.2 to 10 s · key `mc.s` · id `ed-mc-s` · *only when it applies*
- **It stands on** · custom · key `mc.on`
- **Worked out from** · custom · key `mc.wf` · id `ed-mc-wf` · *only when it applies*
- **Formula** · custom · key `mc.wfm` · id `ed-mc-wfm` · *only when it applies*
- **Gives way** · custom · key `mc.wfg` · id `ed-mc-wfg` · *only when it applies*

### `chart` Chart

Form (a). On: Chart on a slide. note: "Live: drawn by its page from its data. A click on a mark of the chart chosen filters this page's charts on the slide; the slide keeps its own view.".

- **Figures from** · custom · key `ch.from`
- **Form** · seg, picture tiles named on hover · key `ch.form` · id `ed-ch-form` · 21: Columns / Bars / Line / Area / Pie / Ring / Pie of pie / Tree map / Table / Scatter / Columns and line / Waterfall / Combined / Pivot table / Funnel / Pareto / Radar / Histogram / What changed / List with columns / Started and stopped
- **Title** · text None to 80 · key `ch.title` · id `ed-ch-title`
- **Note** · text None to 400 · key `memo` · id `ed-ch-memo`
- **Months** · custom · key `ch.months`
- **Lit** · custom · key `ch.lit`
- **Living block** · button · key `ch.alive` · id `ed-ch-alive`
- **Elsewhere** · button · key `ch.web` · id `ed-ch-web`
- **Its page** · button · key `ch.page` · id `ed-ch-page`
- **Its view** · button · key `ch.view` · id `ed-ch-view`

Form (b). On: Linked chart. note: "Hidden: only the chart is read, presented and downloaded. It still follows the table's figures and filters.".

- **Linked to** · custom · key `ch.l.to`
- **Form** · custom · key `ch.l.form`
- **Title** · text None to 80 · key `ch.l.title` · id `ed-lk-title`
- **The table** · seg · key `ch.l.hide` · id `ed-lk-hide` · 2: Shown / Hidden
- **Colour** · colour · key `ch.c1` · id `ed-ch-c1`

Form (c). On: Place for a chart. note: "A place for a chart: it shows only here, until it holds one.".

- **Chart** · button · key `ch.add` · id `ed-ch-add`

Form (d). On: Tile: big figure.

- **Figures from** · custom · key `o.from`
- **Form** · seg, picture tiles named on hover · key `o.form` · id `ed-dt-form` · 7: Big figure / Figure and trend / Pivot table / Scorecard / Forecast to year end / Figures in a row / Every line
- **Title** · text None to 80 · key `o.title` · id `ed-dt-title`
- **Note** · text None to 400 · key `d.memo` · id `ed-dt-memo`
- **Months** · custom · key `o.months`
- **Living block** · button · key `o.alive` · id `ed-dt-alive`
- **Elsewhere** · button · key `o.web` · id `ed-dt-web`

Form (e). On: Tile: chart.

- **Figures from** · custom · key `o.from`
- **Form** · seg, picture tiles named on hover · key `o.form` · id `ed-dt-form` · 19: Columns / Bars / Line / Area / Pie / Ring / Pie of pie / Tree map / Table / Scatter / Columns and line / Waterfall / Combined / Pivot table / Funnel / Radar / Histogram / List with columns / Started and stopped
- **Title** · text None to 80 · key `o.title` · id `ed-dt-title`
- **Note** · text None to 400 · key `d.memo` · id `ed-dt-memo`
- **Months** · custom · key `o.months`
- **Lit** · custom · key `o.lit`
- **Living block** · button · key `o.alive` · id `ed-dt-alive`
- **Elsewhere** · button · key `o.web` · id `ed-dt-web`

Form (f). On: Tile: table of figures.

- **Figures from** · custom · key `o.from`
- **Form** · seg, picture tiles named on hover · key `o.form` · id `ed-dt-form` · 19: Columns / Bars / Line / Area / Pie / Ring / Pie of pie / Tree map / Table / Scatter / Columns and line / Waterfall / Combined / Pivot table / Pareto / Radar / Histogram / Box and whisker / Sunburst
- **Title** · text None to 80 · key `o.title` · id `ed-dt-title`
- **Note** · text None to 400 · key `d.memo` · id `ed-dt-memo`
- **Months** · custom · key `o.months`
- **Living block** · button · key `o.alive` · id `ed-dt-alive`
- **Elsewhere** · button · key `o.web` · id `ed-dt-web`

### `notes` Callouts

On: Chart on a slide, Tile: chart.

- **Callouts** · button · key `co.add` · id `ed-co-add`

### `tn` Then and now

On: Chart on a slide, Tile: chart.

- **Then and now** · custom · key `tn.on` · id `ed-tn-on`

### `tplay` Play through time

On: Chart on a slide, Tile: chart. note: "Read or presented, Play draws it month by month; the editing screen, a presentation file and a PDF show it finished.".

- **Play through time** · custom · key `tp.on` · id `ed-tp-on`

### `mtr` With matter

On: Chart on a slide, Tile: chart. note: "Every figure stays the true figure; the editing screen and a file show it at rest.".

- **Drawn as** · custom · key `mt.k` · id `ed-mt-k`

### `ch-what` What it counts

Form (a). On: Chart on a slide.

- **Measure** · custom · key `ch.o.m`
- **Divided by** · custom · key `ch.o.per`
- **Formula** · custom · key `ch.o.op`
- **Its own name** · text None to 30 · key `ch.o.uname` · id `ed-ch-o-uname`
- **Calculation** · custom · key `ch.o.calc`

Form (b). On: Tile: big figure.

- **Measure** · custom · key `o.m`
- **Divided by** · custom · key `o.per`
- **Formula** · custom · key `o.op`
- **Its own name** · text None to 30 · key `o.uname` · id `ed-dt-o-uname`

Form (c). On: Tile: chart, Tile: table of figures.

- **Measure** · custom · key `o.m`
- **Divided by** · custom · key `o.per`
- **Formula** · custom · key `o.op`
- **Its own name** · text None to 30 · key `o.uname` · id `ed-dt-o-uname`
- **Calculation** · custom · key `o.calc`

### `ch-by` Grouped by

Form (a). On: Chart on a slide.

- **By** · custom · key `ch.o.dim.0`
- **One more** · custom · key `ch.o.dim.add`
- **Split into colours by** · custom · key `ch.o.split`
- **Largest only** · custom · key `ch.o.top`
- **How many** · switch · key `ch.o.count` · id `ed-ch-o-count`
- **Show** · custom · key `ch.o.n`
- **Order** · seg · key `ch.o.sort` · id `ed-ch-o-sort` · 2: Largest first / A–Z
- **Small charts** · custom · key `ch.o.multi`
- **A filter on the tile** · custom · key `ch.o.slice`

Form (b). On: Tile: big figure.

- **A filter on the tile** · custom · key `o.slice`

Form (c). On: Tile: chart.

- **By** · custom · key `o.dim.0`
- **One more** · custom · key `o.dim.add`
- **Split into colours by** · custom · key `o.split`
- **How many** · switch · key `o.count` · id `ed-dt-o-count`
- **Small charts** · custom · key `o.multi`
- **A filter on the tile** · custom · key `o.slice`

Form (d). On: Tile: table of figures.

- **By** · custom · key `o.dim.0`
- **Then by** · custom · key `o.dim.1`
- **One more** · custom · key `o.dim.add`
- **Split into columns by** · custom · key `o.split`
- **Largest only** · custom · key `o.top`
- **Rank** · switch · key `o.rank` · id `ed-dt-o-rank`
- **Other measures** · custom · key `o.xm`
- **Change** · switch · key `o.chg` · id `ed-dt-o-chg`
- **How many** · switch · key `o.count` · id `ed-dt-o-count`
- **Show** · custom · key `o.n`
- **Order** · seg · key `o.sort` · id `ed-dt-o-sort` · 2: Largest first / A–Z
- **A filter on the tile** · custom · key `o.slice`

### `ch-filt` Filters of its own

Form (a). On: Chart on a slide. starts folded.

- **Month** · custom · key `ch.o.f.month`
- **Shop** · custom · key `ch.o.f.d0`
- **Country** · custom · key `ch.o.f.d1`
- **Way** · custom · key `ch.o.f.d2`
- **Product** · custom · key `ch.o.f.d3`
- **Seller** · custom · key `ch.o.f.d4`

Form (b). On: Tile: big figure, Tile: chart, Tile: table of figures. starts folded.

- **Month** · custom · key `o.f.month`
- **Shop** · custom · key `o.f.d0`
- **Country** · custom · key `o.f.d1`
- **Way** · custom · key `o.f.d2`
- **Product** · custom · key `o.f.d3`
- **Seller** · custom · key `o.f.d4`

### `ch-outs` Left out

Form (a). On: Chart on a slide. starts folded.

- **Leave out from** · custom · key `ch.o.xf.new`
- **Leave out those under** · custom · key `ch.o.lo.m`

Form (b). On: Tile: big figure, Tile: table of figures. starts folded.

- **Leave out from** · custom · key `o.xf.new`

Form (c). On: Tile: chart. starts folded.

- **Leave out from** · custom · key `o.xf.new`
- **Leave out those under** · custom · key `o.lo.m`

### `ch-fmt` Numbers and dates

Form (a). On: Chart on a slide. starts folded.

- **Figures as** · seg, picture tiles named on hover · key `ch.o.nf` · id `ed-ch-o-nf` · 6: As the measure is / Number: 1,234 / Thousands: 1.2K / Millions: 1.23M / Currency: €1,234 / Accounting: a figure below zero in brackets
- **Decimals** · seg, picture tiles named on hover · key `ch.o.dec` · id `ed-ch-o-dec` · 4: As fits / No decimals / One decimal / Two decimals

Form (b). On: Tile: big figure, Tile: table of figures. starts folded.

- **Figures as** · seg, picture tiles named on hover · key `o.nf` · id `ed-dt-o-nf` · 6: As the measure is / Number: 1,234 / Thousands: 1.2K / Millions: 1.23M / Currency: €1,234 / Accounting: a figure below zero in brackets
- **Decimals** · seg, picture tiles named on hover · key `o.dec` · id `ed-dt-o-dec` · 4: As fits / No decimals / One decimal / Two decimals
- **Text stands** · seg, picture tiles named on hover · key `o.align` · id `ed-dt-o-align` · 4: As the chart sets it / Left / Centre / Right
- **Figures stand** · seg, picture tiles named on hover · key `o.nalign` · id `ed-dt-o-nalign` · 4: As the chart sets it / Left / Centre / Right

Form (c). On: Tile: chart. starts folded.

- **Figures as** · seg, picture tiles named on hover · key `o.nf` · id `ed-dt-o-nf` · 6: As the measure is / Number: 1,234 / Thousands: 1.2K / Millions: 1.23M / Currency: €1,234 / Accounting: a figure below zero in brackets
- **Decimals** · seg, picture tiles named on hover · key `o.dec` · id `ed-dt-o-dec` · 4: As fits / No decimals / One decimal / Two decimals
- **Months as** · custom · key `o.df`

### `ch-aim` Targets and colours

Form (a). On: Chart on a slide. starts folded.

- **Target or limit** · num · key `ch.o.target` · id `ed-ch-o-target`
- **What if** · switch · key `ch.o.what` · id `ed-ch-o-what`
- **A drag on a mark** · seg, picture tiles named on hover · key `ch.o.hd` · id `ed-ch-o-hd` · 3: Nothing: a click filters / What if: drag a mark up or down / Pour: drag a mark onto another, the total kept
- **A board to decide at** · switch · key `ch.o.bd` · id `ed-ch-o-bd`
- **In words** · switch · key `ch.o.say` · id `ed-ch-o-say`

Form (b). On: Tile: big figure, Tile: table of figures. starts folded.

- **What if** · switch · key `o.what` · id `ed-dt-o-what`
- **In words** · switch · key `o.say` · id `ed-dt-o-say`

Form (c). On: Tile: chart. starts folded.

- **Target or limit** · num · key `o.target` · id `ed-dt-o-target`
- **Trend** · custom · key `o.trend`
- **What if** · switch · key `o.what` · id `ed-dt-o-what`
- **A drag on a mark** · seg, picture tiles named on hover · key `o.hd` · id `ed-dt-o-hd` · 3: Nothing: a click filters / What if: drag a mark up or down / Pour: drag a mark onto another, the total kept
- **Steers the page** · switch · key `o.sl` · id `ed-dt-o-sl`
- **In words** · switch · key `o.say` · id `ed-dt-o-say`

### `ch-lab` Labels, legend and scale

Form (a). On: Chart on a slide. starts folded.

- **Figures** · switch · key `ch.o.lab` · id `ed-ch-lab`
- **Legend** · seg, icons alone · key `ch.o.leg` · id `ed-ch-leg` · 3: Legend below / Legend above / No legend
- **Gridlines** · switch · key `ch.o.grid` · id `ed-ch-o-grid`
- **Scale** · seg, picture tiles named on hover · key `ch.o.sc` · id `ed-ch-o-sc` · 3: The scale starts at zero / Fitted to the figures (a line) / Logarithmic

Form (b). On: Tile: big figure, Tile: table of figures. starts folded.

- **Figures** · switch · key `o.lab` · id `ed-dt-o-lab`
- **Legend** · seg, icons alone · key `o.leg` · id `ed-dt-o-leg` · 3: Legend below / Legend above / No legend

Form (c). On: Tile: chart. starts folded.

- **Figures** · switch · key `o.lab` · id `ed-dt-o-lab`
- **Legend** · seg, icons alone · key `o.leg` · id `ed-dt-o-leg` · 3: Legend below / Legend above / No legend
- **Gridlines** · switch · key `o.grid` · id `ed-dt-o-grid`
- **Scale** · seg, picture tiles named on hover · key `o.sc` · id `ed-dt-o-sc` · 3: The scale starts at zero / Fitted to the figures (a line) / Logarithmic

### `ch-look` Look

Form (a). On: Chart on a slide. starts folded.

- **Colour** · colour · key `ch.c1` · id `ed-ch-c1`
- **Others** · colour · key `ch.c2` · id `ed-ch-c2` · *only when it applies*
- **Look** · seg · key `ch.o.look` · id `ed-ch-look` · 2: Flat / 3D

Form (b). On: Tile: big figure, Tile: chart. starts folded.

- **Colour** · colour · key `t.acc` · id `ed-dt-acc`
- **Others** · colour · key `t.oth` · id `ed-dt-oth` · *only when it applies*
- **Width on the page** · seg, icons alone · key `o.size` · id `ed-dt-o-size` · 5: A quarter / A third / Half / Two thirds / Full width
- **Height** · seg, icons alone · key `o.tall` · id `ed-dt-o-tall` · 3: Low / Standard / Tall
- **Look** · seg · key `o.look` · id `ed-dt-o-look` · 2: Flat / 3D

Form (c). On: Tile: table of figures. starts folded.

- **Colour** · colour · key `t.acc` · id `ed-dt-acc`
- **Others** · colour · key `t.oth` · id `ed-dt-oth` · *only when it applies*
- **Width on the page** · seg, icons alone · key `o.size` · id `ed-dt-o-size` · 5: A quarter / A third / Half / Two thirds / Full width
- **Height** · seg, icons alone · key `o.tall` · id `ed-dt-o-tall` · 3: Low / Standard / Tall

### `tlook` Look

On: Table on a slide, Tile: table of one's own, its cells. **new form**; starts folded.

- **Style** · tiles (many) · id `ed-tb-flags` · 4: Bold / Italic / Underline / Strike
- **Align** · tiles (one) · key `tb.w.f.al` · id `ed-tb-al` · 3: Left / Centre / Right
- **Up and down** · tiles (one) · key `tb.w.f.an` · id `ed-tb-an` · 3: Top / Middle / Bottom
- **Font** · font · key `tb.w.f.font` · id `ed-tb-font`
- **Size** · num 6 to 96 pt · key `tb.w.f.pt` · id `ed-tb-pt`
- **Wrap and borders** · tiles (many) · id `ed-tb-wrap` · 2: Wrap / Borders
- **Indent** · num 0 to 4 · key `tb.w.f.ind` · id `ed-tb-ind`
- **Borders** · tiles (acts) · id `ed-tb-bd` · 8: All / Outside / Inside / None / Above / Under / Left edge / Right edge · *only when it applies*
- **Line style** · tiles (one) · key `tb.w.pen.d` · id `ed-tb-pen-d` · 3: Solid / Dashed / Dotted · *only when it applies*
- **Line colour** · colour · key `tb.w.pen.c` · id `ed-tb-pen-c` · *only when it applies*
- **Line width** · num 0.25 to 6 pt · key `tb.w.pen.w` · id `ed-tb-pen-w` · *only when it applies*
- **Fill colour** · colour · key `tb.w.f.fill` · id `ed-tb-fill`
- **Colour of the words** · colour · key `tb.w.f.c` · id `ed-tb-c`
- **Highlight** · colour · key `tb.w.f.hl` · id `ed-tb-hl`
- **The look** · tiles (acts) · id `ed-tb-lk` · 3: Copy look / Clear look / More
- **Weight** · tiles (one) · key `tb.w.f.fw` · id `ed-tb-fw` · 5: Light / Regular / Medium / Semi-bold / Bold · *only when it applies*
- **Case** · tiles (one) · key `tb.w.f.case` · id `ed-tb-case` · 3: As typed / Each word / Capitals · *only when it applies*
- **Direction** · tiles (one) · key `tb.w.f.dir` · id `ed-tb-dir` · 5: Across / Slant up / Slant down / Upward / Downward · *only when it applies*
- **Bullets** · tiles (one) · key `tb.w.f.list` · id `ed-tb-list` · 3: No list / Bullets / Numbers · *only when it applies*
- **Gradient** · tiles (one) · key `tb.w.f.grad` · id `ed-tb-grad` · 2: Solid / Linear · *only when it applies*
- **Line height** · num 0.7 to 3 × · key `tb.w.f.lh` · id `ed-tb-lh` · *only when it applies*
- **Second colour** · colour · key `tb.w.f.fill2` · id `ed-tb-fill2` · *only when it applies*

### `tnumber` Number

On: Table on a slide, Tile: table of one's own, its cells. **new form**; starts folded.

- **Format** · samples · key `tb.w.nf.k` · id `ed-tb-nf` · 12: As typed / Number / Money / Accounting / Per cent / Short / Date / Text / Scientific / Fraction / Duration / Your own
- **Fraction as** · samples · key `tb.w.nf.p` · id `ed-tb-nfr` · 5: Halves / Quarters / Eighths / Tenths / Two digits · *only when it applies*
- **Duration as** · samples · key `tb.w.nf.p` · id `ed-tb-ndu` · 2: Minutes / Seconds · *only when it applies*
- **Date as** · samples · key `tb.w.nf.p` · id `ed-tb-np` · 9: Day / Weekday / Full month / Figures / Month / Quarter / Time / Seconds / Day and time · *only when it applies*
- **Words before** · text None to 20 · key `tb.w.nf.pre` · id `ed-tb-npre` · *only when it applies*
- **Words after** · text None to 20 · key `tb.w.nf.suf` · id `ed-tb-nsuf` · *only when it applies*
- **Decimals** · num 0 to 6 · key `tb.w.nf.d` · id `ed-tb-nd`
- **Thousands** · tiles (one) · key `tb.w.nf.th` · id `ed-tb-nth` · 2: Apart / Together · *only when it applies*
- **Money’s sign** · button · key `tb.w.sign` · id `ed-tb-cur` · *only when it applies*
- **Three letters** · text None to 3 · key `tb.w.nf.cur` · id `ed-tb-ncur` · *only when it applies*
- **Below zero** · tiles (one) · key `tb.w.nf.ng` · id `ed-tb-ng` · 4: Minus / In red / Brackets / Red brackets · *only when it applies*

### `tcst` Cell style

On: Table on a slide, Tile: table of one's own, its cells. **new form**; starts folded.

- **Choose a style** · tiles (acts) · id `ed-tb-cs` · 6: Title / Total / Good / Bad / Note / Input

### `tvalue` Colour by value

On: Table on a slide, Tile: table of one's own, its cells. **new form**; starts folded.

- **Colour the figures by** · tiles (one) · key `tb.w.cv.k` · id `ed-tb-cv` · 8: None / Colour scale / Data bars / Arrows / A rule / Top, bottom / Duplicates / Small chart
- **Where it is** · tiles (one) · key `tb.w.cv.op` · id `ed-tb-cvop` · 4: Above / Below / Between / Holds · *only when it applies*
- **Figure** · num -1000000000000000 to 1000000000000000 · key `tb.w.cv.a` · id `ed-tb-cva` · *only when it applies*
- **And** · num -1000000000000000 to 1000000000000000 · key `tb.w.cv.b` · id `ed-tb-cvb` · *only when it applies*
- **Words** · text None to 60 · key `tb.w.cv.w` · id `ed-tb-cvw` · *only when it applies*
- **Shown as** · tiles (one) · key `tb.w.cv.s` · id `ed-tb-cvs` · 2: Arrows / Dots · *only when it applies*
- **Shown as** · tiles (one) · key `tb.w.cv.s` · id `ed-tb-cvsp` · 2: Line / Bars · *only when it applies*
- **From column** · num 1 to 9999 · key `tb.w.cv.f` · id `ed-tb-cvf` · *only when it applies*
- **Which** · tiles (one) · key `tb.w.cv.low` · id `ed-tb-cvlow` · 2: Largest / Smallest · *only when it applies*
- **How many** · num 1 to 9999 · key `tb.w.cv.n` · id `ed-tb-cvn` · *only when it applies*
- **Its colour** · colour · key `tb.w.cv.col` · id `ed-tb-cv-col` · *only when it applies*

### `tstyle` Table style

On: Table on a slide, Tile: table of one's own, its cells. **new form**; starts folded.

- **Choose a style** · tiles (acts) · key `tb.w.st` · id `ed-tb-st` · 8: Grid / Light / Accent / Banded / Dark / Ruled / Framed / Filled
- **Parts of the table** · tiles (many) · id `ed-tb-is` · 6: Header / Total / Banded rows / Banded columns / First column / Last column

### `tlines` Rows and columns

On: Table on a slide, Tile: table of one's own, its cells. **new form**; starts folded.

- **Insert** · tiles (acts) · id `ed-tb-in` · 4: 3 rows above / 3 rows below / 2 columns left / 2 columns right
- **Move and hide** · tiles (acts) · id `ed-tb-do` · 4: Delete / Move / Hide / Show all
- **Fit** · tiles (acts) · id `ed-tb-fit` · 4: Fit width / Fit height / Even columns / Even rows
- **Column width** · num 0.4 to 6 in · key `tb.w.w` · id `ed-tb-w`
- **Row height** · num 0.25 to 6 in · key `tb.w.hgt` · id `ed-tb-h`
- **Freeze** · tiles (many) · id `ed-tb-fz` · 2: Headings / First column
- **Group** · tiles (acts) · id `ed-tb-grp` · 3: By column / Open all / Shut all

### `tcells` Cells

Form (a). On: Table on a slide. **new form**; starts folded.

- **Copy and paste** · tiles (acts) · id `ed-tb-cl` · 5: Copy / Cut / Paste / Paste only / Clear
- **Find and fill** · tiles (acts) · id `ed-tb-cf` · 2: Find / Set all
- **Merge** · tiles (acts) · id `ed-tb-mg` · 2: Merge / Split
- **Set all to** · text None to 400 · key `tb.w.text` · id `ed-tb-mass` · *only when it applies*
- **Set the cells** · button · key `tb.w.massgo` · id `ed-tb-massgo` · *only when it applies*
- **Sort** · tiles (acts) · id `ed-tb-sort` · 2: A to Z / Z to A
- **In cells** · tiles (many) · id `ed-tb-dv` · 2: A list / A tick
- **Its values** · text None to 600 · key `tb.w.dv.v` · id `ed-tb-dvv` · *only when it applies*

Form (b). On: Tile: table of one's own, its cells. **new form**; starts folded.

- **Copy and paste** · tiles (acts) · id `ed-tb-cl` · 5: Copy / Cut / Paste / Paste only / Clear
- **Find and fill** · tiles (acts) · id `ed-tb-cf` · 2: Find / Set all
- **Merge** · tiles (acts) · id `ed-tb-mg` · 2: Merge / Split
- **Set all to** · text None to 400 · key `tb.w.text` · id `ed-tb-mass` · *only when it applies*
- **Set the cell** · button · key `tb.w.massgo` · id `ed-tb-massgo` · *only when it applies*
- **Sort** · tiles (acts) · id `ed-tb-sort` · 2: A to Z / Z to A
- **In cells** · tiles (many) · id `ed-tb-dv` · 2: A list / A tick
- **Its values** · text None to 600 · key `tb.w.dv.v` · id `ed-tb-dvv` · *only when it applies*

### `ttidy` Tidy

On: Table on a slide, Tile: table of one's own, its cells. **new form**; starts folded.

- **What to tidy** · tiles (acts) · id `ed-td` · 6: Duplicates / Spaces / Capitals / Split / Fill / Look-alikes
- **Columns** · custom · key `tb.t.cols` · id `ed-td-cols` · *only when it applies*
- **The same in** · button · key `tb.t.same` · id `ed-td-same` · *only when it applies*
- **Keep** · tiles (one) · key `tb.t.keep` · id `ed-td-keep` · 2: First / Last · *only when it applies*
- **Written** · tiles (one) · key `tb.t.as` · id `ed-td-as` · 4: As a name / Capitals / Lower case / Sentence · *only when it applies*
- **Split at** · tiles (one) · key `tb.t.by` · id `ed-td-by` · 5: Comma / Space / Semicolon / Dash / Another sign · *only when it applies*
- **The sign** · text None to 10 · key `tb.t.own` · id `ed-td-own` · *only when it applies*
- **With the value** · tiles (one) · key `tb.t.from` · id `ed-td-from` · 2: Above / Below · *only when it applies*
- **Fill these too** · tiles (many) · id `ed-td-also` · 1: n/a, unknown · *only when it applies*
- **Lines** · tiles (many) · id `ed-td-flat` · 1: On one line · *only when it applies*
- **(no name: as wide as the card)** · custom · key `tb.t.groups` · *only when it applies*
- **(no name: as wide as the card)** · custom · key `tb.t.will` · *only when it applies*
- **(no name: as wide as the card)** · custom · key `tb.t.go` · *only when it applies*

### `tfc` Formula

On: Table on a slide, Tile: table of one's own, its cells.

- **(no name: as wide as the card)** · custom · key `tb.fc.say`
- **In one press** · tiles (acts) · id `ed-fc-sum` · 2: Sum / Another total
- **(no name: as wide as the card)** · custom · key `tb.fc.find`
- **By headings** · words · key `tb.fc.g.By headings` · id `ed-fc-headings` · 11: Look up / Add up where… / Count where… / Average where… / Largest where… / Smallest where… / Share of the total / Growth against the row above / Running total / Rank / Working days between
- **Figures** · words · key `tb.fc.g.Figures` · id `ed-fc-figures` · 6: Add up / Average / Count / Smallest / Largest / Round a figure
- **Choices** · words · key `tb.fc.g.Choices` · id `ed-fc-choices` · 1: If … then
- **Words** · words · key `tb.fc.g.Words` · id `ed-fc-words` · 2: Join words / A part of words
- **Dates** · words · key `tb.fc.g.Dates` · id `ed-fc-dates` · 3: Today / Days between / Month of
- **Cells** · words · key `tb.fc.g.Cells` · id `ed-fc-cells` · 1: Look at another cell
- **The cells** · button · key `ed-fc-sum-0` · id `ed-fc-sum-0` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.0` · id `ed-fc-sum-0-t` · *only when it applies*
- **The cells** · button · key `ed-fc-avg-0` · id `ed-fc-avg-0` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.0` · id `ed-fc-avg-0-t` · *only when it applies*
- **The cells** · button · key `ed-fc-count-0` · id `ed-fc-count-0` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.0` · id `ed-fc-count-0-t` · *only when it applies*
- **The cells** · button · key `ed-fc-min-0` · id `ed-fc-min-0` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.0` · id `ed-fc-min-0-t` · *only when it applies*
- **The cells** · button · key `ed-fc-max-0` · id `ed-fc-max-0` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.0` · id `ed-fc-max-0-t` · *only when it applies*
- **The figure** · button · key `ed-fc-round-0` · id `ed-fc-round-0` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.0` · id `ed-fc-round-0-t` · *only when it applies*
- **Decimals** · seg · key `tb.fc.p.1` · id `ed-fc-round-1` · 3: 0 / 1 / 2 · *only when it applies*
- **This cell** · button · key `ed-fc-if-0` · id `ed-fc-if-0` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.0` · id `ed-fc-if-0-t` · *only when it applies*
- **Compared** · seg · key `tb.fc.p.1` · id `ed-fc-if-1` · 6: > / &lt; / = / ≥ / ≤ / ≠ · *only when it applies*
- **With** · button · key `ed-fc-if-2` · id `ed-fc-if-2` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.2` · id `ed-fc-if-2-t` · *only when it applies*
- **Then show** · button · key `ed-fc-if-3` · id `ed-fc-if-3` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.3` · id `ed-fc-if-3-t` · *only when it applies*
- **Else show** · button · key `ed-fc-if-4` · id `ed-fc-if-4` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.4` · id `ed-fc-if-4-t` · *only when it applies*
- **The first words** · button · key `ed-fc-join-0` · id `ed-fc-join-0` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.0` · id `ed-fc-join-0-t` · *only when it applies*
- **Between them** · seg · key `tb.fc.p.1` · id `ed-fc-join-1` · 4: Space / Nothing / Comma / Hyphen · *only when it applies*
- **The second words** · button · key `ed-fc-join-2` · id `ed-fc-join-2` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.2` · id `ed-fc-join-2-t` · *only when it applies*
- **Which part** · seg · key `tb.fc.p.0` · id `ed-fc-part-0` · 2: Start / End · *only when it applies*
- **How many letters** · num 1 to 99 · key `tb.fc.n.1` · id `ed-fc-part-1` · *only when it applies*
- **The words** · button · key `ed-fc-part-2` · id `ed-fc-part-2` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.2` · id `ed-fc-part-2-t` · *only when it applies*
- **The first date** · button · key `ed-fc-days-0` · id `ed-fc-days-0` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.0` · id `ed-fc-days-0-t` · *only when it applies*
- **The second date** · button · key `ed-fc-days-1` · id `ed-fc-days-1` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.1` · id `ed-fc-days-1-t` · *only when it applies*
- **The date** · button · key `ed-fc-month-0` · id `ed-fc-month-0` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.0` · id `ed-fc-month-0-t` · *only when it applies*
- **The cell** · button · key `ed-fc-look-0` · id `ed-fc-look-0` · *only when it applies*
- **… or type it** · text None to 120 · key `tb.fc.t.0` · id `ed-fc-look-0-t` · *only when it applies*
- **(no name: as wide as the card)** · custom · key `tb.fc.prev` · *only when it applies*
- **(no name: as wide as the card)** · custom · key `tb.fc.eg` · *only when it applies*
- **(no name: as wide as the card)** · custom · key `tb.fc.put` · *only when it applies*
- **Something else** · button · key `tb.fc.other` · id `ed-fc-other` · *only when it applies*
- **Every function** · button · key `tb.fc.all` · id `ed-fc-all`
- **(no name: as wide as the card)** · custom · key `tb.fc.list` · *only when it applies*

### `table` Table

Form (a). On: Table on a slide. **new form**; starts folded.

- **(no name: as wide as the card)** · custom · key `tb.fm`
- **Rows** · num 1 to 60 · key `tb.rows` · id `ed-tb-rows`
- **Columns** · num 1 to 12 · key `tb.cols` · id `ed-tb-cols`
- **Margins** · pair 0 to 96 px · key `tb.cpad.x, tb.cpad.y` · id `ed-tb-cpad`
- **Shrink text to fit** · switch · key `tb.fit` · id `ed-tb-shrink`
- **Corners** · tiles (one) · key `f.r` · id `ed-o-rk` · 4: Square / Soft / Round / Pill
- **Corner** · num 0 to 40 px · key `f.r` · id `ed-o-r`
- **Filter row** · tiles (acts) · key `tb.fr.on` · id `ed-tb-fr` · 1: Add filters
- **Filter row** · tiles (acts) · key `tb.fr.off` · id `ed-tb-fl` · 2: Clear all filters / Remove · *only when it applies*
- **The slide** · switch · key `tb.fd` · id `ed-tb-fd`
- **Chart** · tiles (acts) · key `tb.chart` · id `ed-tb-mk` · 2: Make it a chart / Linked chart
- **Download** · tiles (acts) · key `tb.down` · id `ed-tb-down` · 2: Spreadsheet / CSV
- **Data set** · button · key `tb.ln` · id `ed-tb-ln`
- **Link** · tiles (acts) · key `tb.lnx` · id `ed-tb-lnx` · 2: Refresh / Unlink · *only when it applies*

Form (b). On: Tile: table of one's own, its cells. **new form**; starts folded.

- **(no name: as wide as the card)** · custom · key `tb.fm`
- **Rows** · num 1 to 60 · key `tb.rows` · id `ed-tb-rows`
- **Columns** · num 1 to 12 · key `tb.cols` · id `ed-tb-cols`
- **Margins** · pair 0 to 96 px · key `tb.cpad.x, tb.cpad.y` · id `ed-tb-cpad`
- **Shrink text to fit** · switch · key `tb.fit` · id `ed-tb-shrink`
- **Corners** · tiles (one) · key `f.r` · id `ed-o-rk` · 4: Square / Soft / Round / Pill
- **Corner** · num 0 to 40 px · key `f.r` · id `ed-o-r`
- **Filter row** · tiles (acts) · key `tb.fr.on` · id `ed-tb-fr` · 1: Add filters
- **Filter row** · tiles (acts) · key `tb.fr.off` · id `ed-tb-fl` · 2: Clear all filters / Remove · *only when it applies*
- **The dashboard** · switch · key `tb.fd` · id `ed-tb-fd`
- **Chart** · tiles (acts) · key `tb.chart` · id `ed-tb-mk` · 2: Make it a chart / Linked chart
- **Download** · tiles (acts) · key `tb.down` · id `ed-tb-down` · 2: Spreadsheet / CSV
- **Data set** · button · key `tb.ln` · id `ed-tb-ln`
- **Link** · tiles (acts) · key `tb.lnx` · id `ed-tb-lnx` · 2: Refresh / Unlink · *only when it applies*

Form (c). On: Tile: table of one's own, the tile. note: "The one table: its cells, filters, formats and formulas are changed in the table's own panel.".

- **Title** · text None to 80 · key `d.f.title` · id `ed-dt-f-title`
- **Its cells** · button · key `d.table` · id `ed-dt-table`
- **Its filters filter the dashboard** · switch · key `d.fd` · id `ed-dt-fd`

### `basics` Basics

On: Design theme: Basics. note: "Every section follows these until it sets its own.".

- **Brand colour** · colour · key `b.brand` · id `ed-b-brand`
- **Title font** · font · key `b.heading` · id `ed-b-heading`
- **Reading font** · font · key `b.body` · id `ed-b-body`
- **Logo** · file · key `b.logo` · id `ed-b-logo`
- **(no name: as wide as the card)** · custom · key `hard` · id `ed-hard-basics` · *only when it applies*

### `follow` Basics

Form (a). On: Design theme: Hero. note: "Following Basics, the band stands on the theme's brand colour, takes its two fonts and shows its logo, wherever it has none of its own.".

- **This section** · seg · key `hb.follow` · id `ed-follow` · 2: Follow Basics / Set its own

Form (b). On: Design theme: Dashboards, Design theme: Data, Design theme: Downloaded file, Cover page, Main page, Closing page. note: "Following Basics, the brand colour and the two fonts change here whenever they change there.".

- **This section** · seg · key `follow` · id `ed-follow` · 2: Follow Basics / Set its own

### `hfaces` Fonts

On: Design theme: Hero, The band. note: "The band's name takes the Title font, every other word the Reading font, wherever no font was chosen on the word itself.".

- **Title font** · font · key `hb.heading` · id `ed-hero-heading`
- **Reading font** · font · key `hb.body` · id `ed-hero-body`

### `hsize` Size and place

On: Design theme: Hero, The band.

- **Height** · num 64 to 360 px · key `hb.h` · id `ed-hero-h`
- **Places** · button · key `hb.row` · id `ed-hero-row`
- **Objects** · button · key `hb.fresh` · id `ed-hero-fresh`

### `dcharts` Charts and figures

On: Design theme: Dashboards. note: "A dashboard that wears this theme draws its charts, figures and titles with these.".

- **Chart colour** · colour · key `d.brand` · id `ed-d-brand`
- **Titles and figures** · colour · key `d.strong` · id `ed-d-strong`
- **Title font** · font · key `d.heading` · id `ed-d-heading`
- **Reading font** · font · key `d.body` · id `ed-d-body`

### `dtiles` Tiles

On: Design theme: Dashboards.

- **Tile corners** · num 0 to 32 px · key `d.r` · id `ed-d-r`
- **Lines** · seg · key `d.border` · id `ed-d-border` · 2: Shown / None
- **Shadows** · seg · key `d.shadow` · id `ed-d-shadow` · 2: Shown / None

### `dtables` Tables and lists

On: Design theme: Data. note: "The tables, lists and data views of a dashboard that wears this theme.".

- **Header** · seg · key `t.head` · id `ed-t-head` · 2: Tinted / Plain
- **Header tint** · colour · key `t.headc` · id `ed-t-headc`
- **Figures** · seg · key `t.fig` · id `ed-t-fig` · 2: In colour / As the text
- **Figure colour** · colour · key `t.figc` · id `ed-t-figc`
- **Total colour** · colour · key `t.totc` · id `ed-t-totc`
- **Bar colour** · colour · key `t.barc` · id `ed-t-barc`
- **Row lines** · seg · key `t.lines` · id `ed-t-lines` · 2: Shown / Hidden
- **Title font** · font · key `t.heading` · id `ed-t-heading`
- **Reading font** · font · key `t.body` · id `ed-t-body`

### `dfile` On top and at the foot

On: Design theme: Downloaded file. note: "The band stays on top while the data scrolls. A file downloaded before keeps what it shows.".

- **The band** · seg · key `f.band` · id `ed-f-band` · 2: Shown / None
- **Dashboard's name** · seg · key `f.name` · id `ed-f-name` · 2: In the band / Below it
- **Foot** · seg · key `f.foot` · id `ed-f-foot` · 2: Shown / None

### `dfoot` The foot

On: Design theme: Downloaded file. + in its head: "Add a link"; note: "The day the file was made is always on its last line; what is typed here shows with it, and a row left empty shows nothing.".

- **About** · text None to 240 · key `f.about` · id `ed-f-about`
- **Website** · text None to 300 · key `f.web` · id `ed-f-web`
- **Rights** · text None to 80 · key `f.rights` · id `ed-f-rights`

### `dfoot-0` Link 1

On: Design theme: Downloaded file.

- **Name** · text None to 40 · key `f.ln0.name` · id `ed-f-ln0-name`
- **Address** · text None to 300 · key `f.ln0.url` · id `ed-f-ln0-url`
- **Shape** · seg, picture tiles named on hover · key `f.ln0.shape` · id `ed-f-ln0-shape` · 7: Globe / People / Video / Chat / Camera / Mail / Link
- **Remove** · button · id `ed-f-ln0-x`

### `dfoot-1` Link 2

On: Design theme: Downloaded file.

- **Name** · text None to 40 · key `f.ln1.name` · id `ed-f-ln1-name`
- **Address** · text None to 300 · key `f.ln1.url` · id `ed-f-ln1-url`
- **Shape** · seg, picture tiles named on hover · key `f.ln1.shape` · id `ed-f-ln1-shape` · 7: Globe / People / Video / Chat / Camera / Mail / Link
- **Remove** · button · id `ed-f-ln1-x`

### `dfoot-2` Link 3

On: Design theme: Downloaded file.

- **Name** · text None to 40 · key `f.ln2.name` · id `ed-f-ln2-name`
- **Address** · text None to 300 · key `f.ln2.url` · id `ed-f-ln2-url`
- **Shape** · seg, picture tiles named on hover · key `f.ln2.shape` · id `ed-f-ln2-shape` · 7: Globe / People / Video / Chat / Camera / Mail / Link
- **Remove** · button · id `ed-f-ln2-x`

### `dfoot-3` Link 4

On: Design theme: Downloaded file.

- **Name** · text None to 40 · key `f.ln3.name` · id `ed-f-ln3-name`
- **Address** · text None to 300 · key `f.ln3.url` · id `ed-f-ln3-url`
- **Shape** · seg, picture tiles named on hover · key `f.ln3.shape` · id `ed-f-ln3-shape` · 7: Globe / People / Video / Chat / Camera / Mail / Link
- **Remove** · button · id `ed-f-ln3-x`

### `dfoot-4` Link 5

On: Design theme: Downloaded file.

- **Name** · text None to 40 · key `f.ln4.name` · id `ed-f-ln4-name`
- **Address** · text None to 300 · key `f.ln4.url` · id `ed-f-ln4-url`
- **Shape** · seg, picture tiles named on hover · key `f.ln4.shape` · id `ed-f-ln4-shape` · 7: Globe / People / Video / Chat / Camera / Mail / Link
- **Remove** · button · id `ed-f-ln4-x`

### `dfoot-5` Link 6

On: Design theme: Downloaded file.

- **Name** · text None to 40 · key `f.ln5.name` · id `ed-f-ln5-name`
- **Address** · text None to 300 · key `f.ln5.url` · id `ed-f-ln5-url`
- **Shape** · seg, picture tiles named on hover · key `f.ln5.shape` · id `ed-f-ln5-shape` · 7: Globe / People / Video / Chat / Camera / Mail / Link
- **Remove** · button · id `ed-f-ln5-x`

### `pwords` Words

Form (a). On: Cover page.

- **Title** · text · key `w.title` · id `ed-w-title`
- **Second line** · text None to 120 · key `w.line2` · id `ed-w-line2`
- **Presenter** · text · key `w.by` · id `ed-w-by`

Form (b). On: Closing page.

- **Title** · text None to 120 · key `w.title` · id `ed-w-title`
- **Second line** · text None to 120 · key `w.line2` · id `ed-w-line2`
- **Contact** · text None to 120 · key `w.contact` · id `ed-w-contact`

### `colours` Colours

On: Cover page, Main page, Closing page. note: "The brand colour sets the other three by contrast, until you change one.".

- **Brand** · colour · key `colour.brand` · id `ed-c-brand`
- **Titles and figures** · colour · key `colour.strong` · id `ed-c-strong`
- **Small coloured text** · colour · key `colour.ink` · id `ed-c-ink`
- **Dark background** · colour · key `colour.deep` · id `ed-c-deep`

### `faces` Fonts

On: Cover page, Main page, Closing page. note: "The house fonts are carried inside the page, so every device shows them.".

- **Headings** · font · key `font.heading` · id `ed-font-heading`
- **Text** · font · key `font.body` · id `ed-font-body`

### `sizes` Text sizes

On: Cover page, Main page, Closing page.

- **Title** · num 6 to 96 pt · key `sizes.title` · id `ed-size-title`
- **Subtitle** · num 6 to 96 pt · key `sizes.subtitle` · id `ed-size-subtitle`
- **Heading** · num 6 to 96 pt · key `sizes.heading` · id `ed-size-heading`
- **Body** · num 6 to 96 pt · key `sizes.body` · id `ed-size-body`
- **Small** · num 6 to 96 pt · key `sizes.small` · id `ed-size-small`

### `areas` Areas and shapes

Form (a). On: Cover page, Closing page.

- **(no name: as wide as the card)** · custom · key `shapes`

Form (b). On: Main page. starts folded; note: "Drag an area on the slide to move it, pull an edge to size it. A logo is a box of its own.".

- **Title** · place · key `area.title` · id `ed-area-title`
- **Subtitle** · place · key `area.subtitle` · id `ed-area-subtitle`
- **Page number** · place · key `area.num` · id `ed-area-num`
- **Logo** · place · key `area.logo` · id `ed-area-logo`

### `tiles` Tiles

On: Cover page, Main page, Closing page. starts folded; note: "They dress the tiles on a slide, never the app.".

- **Tile corners** · num 0 to 32 px · key `tiles.r` · id `ed-tile-r`
- **Box corners** · num 0 to 32 px · key `tiles.box` · id `ed-tile-box`
- **Small corners** · num 0 to 24 px · key `tiles.small` · id `ed-tile-small`
- **Controls** · seg, icons alone · key `tiles.ends` · id `ed-tile-ends` · 2: Round ends / As boxes
- **Control height** · num 20 to 48 px · key `tiles.ctl` · id `ed-tile-ctl`
- **Shadows** · seg · key `tiles.shadow` · id `ed-tile-shadow` · 2: None / House
- **A border round each tile** · switch · key `tiles.border` · id `ed-tile-border`
- **Padding** · num 0 to 40 px · key `tiles.pad` · id `ed-tile-pad`
- **Gap** · num 0 to 48 px · key `tiles.gap` · id `ed-tile-gap`

### `move` Animation

On: Cover page, Closing page. starts folded; note: "A cover designed here comes in with its transition; one from your file keeps its own animations.".

- **Transition** · custom · key `move.m`
- **Direction** · seg, icons alone · key `move.d` · id `ed-move-d` · *only when it applies*
- **Speed** · num 0.2 to 3 s · key `move.s` · id `ed-move-s` · *only when it applies*

### `end` Page file

Form (a). On: Cover page. note: "A presentation file: its first slide opens every presentation as it is, with its animations and its transition.".

- **File** · file · key `end.file` · id `ed-end-upload`
- **No cover page** · button · key `end.del` · id `ed-end-del`

Form (b). On: Closing page. note: "A presentation file: its first slide ends every presentation as it is, with its animations and its transition.".

- **File** · file · key `end.file` · id `ed-end-upload`
- **No closing page** · button · key `end.del` · id `ed-end-del`

### `theme` Theme

On: Cover page, Main page, Closing page.

- **Name** · text None to 60 · key `name` · id `ed-name`
- **Title** · text None to 80 · key `title` · id `ed-title`
- **Slide size** · seg · key `size` · id `ed-size` · 2: 16 : 9 / 4 : 3
- **The default theme** · switch · key `default` · id `ed-default`
- **The build's settings** · button · key `reset` · id `ed-reset`

### `foot` Footer

On: Main page. note: "One line at one place on every slide. The cover and the closing slide have none.".

- **On every slide** · switch · key `ft.on` · id `ed-ft-on`
- **Words** · text None to 90 · key `ft.t` · id `ed-ft-t` · *only when it applies*
- **Date** · seg, icons alone · key `ft.d` · id `ed-ft-d` · 3: The day it is shown / A day you choose / No date · *only when it applies*
- **Day** · custom · key `ft.day` · *only when it applies*

### `num` Page number

On: Page number.

- **Reads** · seg · key `reads` · id `ed-num-reads` · 3: 3 / 3 of 8 / Page 3
- **Start at** · num 1 to 99 · key `start` · id `ed-num-start`
- **On the cover** · switch · key `cover` · id `ed-num-cover`
- **Show the page number** · switch · key `show` · id `ed-num-show`

### `fa-s-blocks` Blocks

On: Your front page.

- **Band** · switch · key `b.band` · id `set-hero`
- **Pinned** · switch · key `b.pinned` · id `fa-b-pinned`
- **Recently opened** · switch · key `b.recent` · id `fa-b-recent`
- **Documents** · switch · key `b.docs` · id `fa-b-docs`

### `fa-s-order` Order of the blocks

On: Your front page.

- **Order** · custom · key `blocks`

### `fa-s-look` Layout

On: Your front page.

- **View** · seg, icons alone · key `view` · id `fa-view` · 3: List / Small tiles / Big tiles
- **Density** · seg · key `dense` · id `fa-dense` · 2: Roomy / Compact

### `fa-s-hidden` Hidden tiles

On: Your front page.

- **Hidden** · custom · key `hidden`

### `dash` Dashboard

On: Dashboard. note: "Click a tile to change it: its chart, its words, its fill, its border. A click on a text types in it.".

- **Its tiles** · button · key `d.all` · id `ed-dt-all`
- **Layout** · seg, icons alone · key `d.lay` · id `ed-dt-lay` · 2: In rows / Free canvas
- **Snap to columns** · switch · key `d.snap` · id `ed-dt-snap` · *only when it applies*
- **Theme** · custom · key `d.wear`

### `ch-goal` Goal

On: Tile: big figure.

- **(no name: as wide as the card)** · tiles (one) · key `o.goal` · id `ed-dt-o-goal` · 4: Type it / A column / Last year / None

### `ch-ghow` How it shows

On: Tile: big figure.

- **(no name: as wide as the card)** · tiles (one) · key `o.gs` · id `ed-dt-o-gs` · 4: Bar / Ring / Line / Words

### `ch-gcmp` Compare with

On: Tile: big figure. starts folded.

- **(no name: as wide as the card)** · tiles (one) · key `o.cw` · id `ed-dt-o-cw` · 3: Last year / Last month / Nothing

### `ch-gsize` Size

On: Tile: big figure. starts folded.

- **(no name: as wide as the card)** · tiles (one) · key `o.sm` · id `ed-dt-o-sm` · 2: Small / Full

### `ds-a-of` Its file

On: Data source: About.

- **File** · custom · key `file` · id `ds-a-file`
- **Loaded** · custom · key `when` · id `ds-a-when`

### `ds-a-in` Its table

On: Data source: About.

- **Rows** · custom · key `rows` · id `ds-a-rows`
- **Columns** · custom · key `cols` · id `ds-a-cols`
- **What it holds** · custom · key `holds` · id `ds-a-holds`

### `ds-a-st` Its state

On: Data source: About.

- **(no name: as wide as the card)** · custom · key `state` · id `ds-a-state`
- **(no name: as wide as the card)** · custom · key `kept` · id `ds-a-kept`

