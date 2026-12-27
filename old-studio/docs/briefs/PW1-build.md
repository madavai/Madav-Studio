# PW1, the record: the presenter view

Built from `docs/briefs/PW1.md` on `claude/s17-PW1`. Decisions 5905 to 5909. The mock: `docs/briefs/mocks/presenter-view.dc.html`.

## The points in my own words, before a line was written
- **P78a**: the presenter's window shows large what the room sees now (its theme, logo, live charts, filters, the step it stands on) and small what comes next, with its name; on the last slide a line says the show ends there. Whatever moves the show, in either window, both follow at once.
- **P78b**: under them the slide's note and the note of the step in hand; A- and A+ go through five sizes, kept on the device; a long note scrolls in its own card; a slide without one says so quietly.
- **P78c**: the time since the show began, Pause and Start again at 0:00, the hour of the day beside it. One clock: the notes panel in the show reads the same.
- **P78d**: a row of small slides, this one marked and scrolled to, a section's name over its first slide, no hidden slide; a press goes there.
- **P79**: Blank the screen covers all the room sees with the dark ground of the house theme; the presenter's window says so; pressed again, or on another slide, the slide is back with its steps.
- **P80**: digits and Enter in either window go to that place of the count ("3 / 17"); a number outside it is said and nothing moves.

## What was there
"Presenter window": a window with the notes, the step's note, the count, the clock and the next slide's name, written into it by `present/show.js` once a second.

## What stands now, point by point (what is pressed: the walk's block "PW1", 27 checks)
| Point | What was built | How it is followed to its end |
|---|---|---|
| P78a | This slide a twin of the room's nodes in a frame of the room's size; the next one the app's small drawing with live charts; "Last slide: The show ends here" | cover, slide, chart, steps, closing, by the room's arrow, Next, Page Down, space, Back, Play, a click on a small slide: every thing and bar compared with the room, place, size, words and strength; a mark clicked in the room; a dashboard filtered |
| P78b | A- and A+ in five sizes, the step's note under the slide's | the sizes measured, there again in the next window and after a reload; 60 lines scroll in the card; none said |
| P78c | Pause, Go on, Start again at 0:00, the hour; one clock with the notes in the show | read before and after a wait, in both windows |
| P78d | The row, sections, this one marked and in view | hidden slide absent, 62 slides, slide 44 asked for |
| P79 | The dark ground over the room, the line in the window | what a point on the screen hits, a caption, a message and the notes hidden; the step as it stood; every way back |
| P80 | Digits and Enter in both windows, Backspace takes one back | 5, 2, 9, 0, 12 and Backspace, 6 |

- Found true in the example ("Brenvo", 20 slides) too, slide by slide. A change stood in the window 40 to 140 ms after the key. With 62 slides the window is written in about 0.1 s.
- Help: the entry "The presenter view, a window of your own", three languages; the shortcut "A number, then Enter".
- The words "Cover" (in French and Spanish the transition's verb) in the show's notes and here are "Cover page".

## Shared files
- `templates/canvas/renderer.js`: `mini` takes `face`; `chart` is NW1's. `templates/canvas/guides.js`: the stepper says `more()`. `templates/shell/slides.js`: a small slide takes `ground`.
- `templates/views/lib/widgets/reading.js`: the engine says `tops()`, the figures a dashboard opens on. `templates/present/show.js`: a page's still copy can be made while the show runs, for this window alone.

## Limits
- A small slide shows a chart without what lies over it when it is presented (Play through time, then and now), and a dashboard's figures alone, without its texts and its free places. Drawn once a show: a filter set in the show changes this slide, not its small one.
- From a page opened from a disk a reload of this window shuts it, and says so.
- The planned time of P78c is not built: there is none in the show; the coordinator took it out of the brief.
- Found, not touched: a slide's own title that is a word of the app's list ("Open") is turned into French or Spanish in the show.

## Found on the way
- A small drawing the canvas made again as its icons came in lost its live charts; they are asked for again (`more`, `pwLook`).
- A dashboard's small picture came at times from the app's still copy of a page, which draws only the dashboard at the address, so it stood empty: a dashboard is always drawn from its figures.

## Size and speed
What must arrive before the first screen: 6,357.4 KB on main, 6,364.9 KB here (ceiling 6,430).

## The checks
- The whole suite at 67a83768: 745 tests (1 skipped), 107 component checks, none failed. After that main was taken in once more (MS1a, #985) and the parts that meet were run again.
- The walk, each block alone: PW1 26 on both pages; its neighbours: notes and drawing 3, FX24 15, FX15 10, ST4 10, FR-B 6, AL7 7, AL7b 4, DP1 7, OL-3c 15, AF-F 9, FX4 7, EN3 56, FX11 18, FX20 13, FX22 20, NF4 13, TH-G 77, S12b 13, SC-I 5. After the last merge: PW1, notes and drawing, FX24, FX15 and ST4 again; the others were run before NW1 and MS1a came in.

## After the coordinator's reading (24 December 2026)
- The notes leave the room's window as the presenter view opens; N brings them back.
- One maker of a slide's live charts in its small drawing, `PORTAL.shell.slides.charts` (`slCharts`), for the New screen and this window. The New screen's small slides so show a chart under the filters the slide keeps, as the slide does.
- P78, P79 and P80 have their presses in `tests/points.json` (P78a to P78d are its one point P78), pressed by `node tools/points.js P78 P79 P80`. New words of `tools/points.js`: `go pack`, `window <button>`, `to room`, `to window`, the looks `inside <thing>` and `spot x y`. Their state is `work`: `done` is for whoever did not build it (done.md, point 5), with `latest` set to the three.
- The slide's title turned into another language goes to FX27.
