# FX30, the record: what a fresh reviewer met on the presenter view and the titles

The brief: `docs/briefs/FX30.md`. Branch `claude/s17-FX30`, decisions 5955 to 5964 (`docs/adr/5955-what-the-room-sees-is-the-slide-as-it-is.md`); the second part 5965 to 5969 (`docs/adr/5965-a-controller-and-a-sample-wear-the-face-they-stand-on.md`).

## The points in my own words, before a line was written
- **1 (P78)**: a slide edited and presented at once: the room, the presenter's large slide and the small ones show the words as they were just left, whatever was edited (a title, a text, a thing moved), from the first moment.
- **2 (P30)**: a title takes 200 characters; as the last one is typed the screen says that this is the most, while typing, and Enter cuts nothing.
- **3 (P30)**: a title of two lines is whole while it is chosen, as when it is let go; the panel says the size given and the size drawn ("24, drawn at 18").
- **4 (P35)**: a text that shrinks to its box is whole in every small picture: the strip while editing, the strip while reading, the presenter's row and next slide.
- **5 (P36)**: words typed are taken back a step at a time after the box was left, too: the last words, the ones before, then the box.
- **6 (P36)**: what was taken back comes back, every step of it, in the order it went, in a text and in a title.
- **7 (P78)**: what the pen draws in the room stands on the presenter's large slide as it is drawn.
- **8 (P78)**: "No notes for this slide." in French and Spanish. **9**: a small slide's title has the slide's own colour in the dark.
- Beside them: the row of buttons at 800 by 600; a slide's name follows its title until a person names the slide; Ctrl+A in reading and in the show marks nothing; "Full screen ended ..." goes with the show; a slide's steps in the dark; a person's title is never turned into French in part; the panel's head Typography on one line; the show's bar goes as the screen is blanked.

## What was built
| Fault | Its cause | Now | Where |
|---|---|---|---|
| 1. The room and the large slide went back to the old title | The presenter's window wakes the dashboards' view for its small charts; the new host stood in sight for a moment, a "resize" was sent, and the show fitted that page over the slide with the slide's name as its title (its subtitle went too) | A host is out of sight until its page is shown; the show fits the one page that shows | `shell/views.js`, `present/shapes.js`, `present/export.js`, `views/lib/slide.js` |
| 2. A title cut to 80 on Enter | The value was cut at every letter, the words on the screen were not | 200 letters; full, only what is new gives way, and it is said as the last letter is typed | `editor/typing.js`, `shell/slides.js`, `decks.js`, `templates.js`, `deckin.js` |
| 3. A title of two lines cut by its frame; "24 pt" | The frame is the box, the words stand taller than it; the panel says what is set | The frame is as high as the words; "24, drawn at 18.2 pt" | `editor/drawing.js`, `editor/panel.js`, `panel.js` |
| 4. Shrink cut in the small pictures | The rule measures, and a small drawing is made before it stands in the page | Worked out as soon as it is laid out, kept for the next copy | `canvas/renderer.js` |
| 5. The whole box went at one Undo | The words' own line was thrown away as they were left, one step for all | Their steps lie on the document's line; a dashboard's tile the same on its own | `history.js`, `editor/typing.js`, `widgets/hand.js` |
| 6. Redo lost words | The same: what was taken back while typing went with the words' line | It is on the document's Redo | the same |
| 7. The pen | A line drawn changes no node, and the window follows nodes | The drawing tells the window | `present/show.js` |
| 8. "No notes for this slide." | Not in the list of words | French and Spanish | `languages.js` |
| 9. White small titles in the dark | On a dark ground a colour that cannot be read becomes white; the show writes the title in the brand | On the app's dark face a title wears the brand | `canvas/renderer.js` |

**Beside them**: the keys of the presenter's window stand in one row under the clock from 641 to 899 pixels, Back and Next in sight; Ctrl+A does nothing where nothing can be chosen; "Full screen ended …" goes with the show;
a slide's steps stand on the dark face's own ground; a chart's title on a slide stays as typed in French and Spanish; a card's head is one line; the bar goes as the screen is blanked.

**Not built, said to the coordinator**: a slide's name that follows its title. The owner chose the opposite (observation 48, 11 December 2026).

## The presses
P30, P35 and P36 have their first press, P78's begins with the edit and the pen: each stops on main 76c9bfae and works here. New words of `tools/points.js`: `thing dbl <words>`, `thing click beside`, `pane <card>`, `draw x y x y`, the looks `cut <selector>` and
`drawn <selector>`. Their state stays `work`: `done` is for whoever did not build it. P30, P35 and P36 have no "What good looks like" yet: that is the coordinator's to write.

The faults are points of their own too: F27 to F35 and F40 to F45, each with its press (F38 left the list on the owner's choice; F36, F37 and F39 are PS1's). Each is red on main and green here. More words of `tools/points.js`: `lang fr`, `size 800 600`, the looks `ink`,
`ground`, `lines`, `rows`, `clear` and `marked page`.

## The second part: the five leftovers, F117 to F121
| Point | Its cause | Now | Where |
|---|---|---|---|
| F117. A controller's words in the dark | The words follow the ground, the boxes they stand on did not (white on white); on a slide's own dark ground too, in the light app as well | One rule for what a chip stands on, for steps and controllers | `canvas/renderer.js`, `editor/stepgal.js` |
| F118. Ctrl+A in a downloaded presentation | The rule left files out | It holds there too, and in a downloaded dashboard | `shell/archive.js`, `viewer.js` |
| F119. "There is no slide 9" after the show | Only one message of the show was taken away with it | Whatever the show says is, by one function | `present/*.js` |
| F120. A chart's title of 113 letters cut in silence | The panel's lines stop at their most, and the browser says nothing | Every line of the panel that is full says so, in three languages | `panel.js`, `languages.js` |
| F121. The samples of living blocks in the dark | Drawn in the light page's colours on a dark card; and a card followed the device's face, not the one the reader set in the app | Drawn in the app's face, and the card wears it and follows it | `editor/blocks.js`, `chooser.js`, `shell/views.js` |

Each has its press, red on main 476e0dcc and green here; their state stays `work`. A new look of `tools/points.js`: `reads <selector>`. It asks for the words that are not chosen: what is chosen is white on the brand
colour everywhere in the app (the house theme), under three to one, and that is not changed here.

## Changed because the rule changed
The walk's block "Words and pictures as one" (OL2) held that words typed in one go are one step, on a dashboard and on a slide: it now holds a step a word.

## Limits
- The Title of the window Create a chart (`widgets/options.js`, the data build's) still stops at 80 letters in silence; a line of the panel says it.
- While a text with Shrink on is typed its words are not made smaller until it is left, as before.
- A table's cell is one step of Undo once left, as in a sheet; what was taken back of it comes again whole.
- On a dashboard a chart's title that reads as the one the app gives is still said in the reader's language (step FX26), also where a person typed those very words.

## Checks
| Check | Result |
|---|---|
| The block "FX30", on the test page and on the app's page | 16 checks each, pass. On main's page, before the 16th (the card's head) was added, all failed but "no error on the way" |
| The points | P30, P35, P36, P78, P79, P80, F27 to F35, F40 to F45: 21 of 21 work to their end; P30, P35, P36, P78 and the fifteen F points stop on main's page |
| Neighbours, each alone, on the test page | 60 blocks, before the last two merges of main. The panel's words (a card's head was cut), the two blocks of charts on a slide (the same cause) and OL2 (the old rule) failed, were mended and pass; "The right panel tidied" fails its 2 checks as on main |
| The whole unit suite, three copies side by side, on 1e60aef5 | 754 tests, 1 skipped; one failed: the guard of the core engine, on a second maker of a line of Undo. Mended; that guard, `test_points`, `test_site` and `test_rules` pass since |
| After main came in once more (#1008) | `test_site`, `test_split`, `test_canvas`, `test_history`, `test_core_engine`, `test_rules`, `test_adr`, `test_help`, `test_names`: 102 tests pass; the blocks FX30 and PW1 pass; the component checks of canvas, core, panel, history, register, deckfile and optrows pass; the whole suite was not run again |
| The page before the first screen | 5,952.9 KB on main, 5,956.1 KB here (ceiling 6,430) |

## Checks of the second part
| Check | Result |
|---|---|
| The walk's block "FX30" | 24 checks pass; the seven of the five points fail on main's page, the one of F229 (what the panel said stayed after Edit and in the show) on the page built before its mend |
| The points F117 to F121 | 5 of 5 work to their end; each stops on main's page |
| The blocks of every file touched, each alone | All pass but two that fail the same checks on main: "The right panel tidied" (2) and "The chart gallery and chart icons Set 2" (2) |
| The whole unit suite, three copies side by side, on 60936691 | 761 tests, 1 skipped; one failed, a guard of the cards' component (it named the app's theme): the rule moved into the shell. That guard and the ones of the built page, the rules, the names and the core engine pass since; the whole suite was not run again |
| `check-canvas`, `core`, `panel`, `history`, `register`, `chooser`, `optrows`, `pictures`, `deckfile`, `split` | pass |
| The page before the first screen | 5,968.4 KB on main, 5,968.7 KB here (ceiling 6,430) |
