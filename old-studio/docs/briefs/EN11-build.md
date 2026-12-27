# EN11: the small ones, as built (section 17, 23 December 2026)

Brief: `docs/briefs/EN11.md`. Decisions 5650 to 5654 (`docs/adr/5650-the-small-things-made-one.md`). The rule: `docs/reference/everywhere.md`,
"The small things made one".

## What a person sees
- A phone's photo is taken in every place that takes a picture: the app makes it smaller by itself. GIF is taken everywhere too.
- A file that is refused is refused in the same words everywhere.
- On a phone or a tablet a tap on a bar of a home tile opens the dashboard, and no card flashes. A mouse and the keys show the card as before.
- A home tile's small bars wear their dashboard's own colour, in light and dark, and follow when its theme changes.
- The arrow keys through a presentation and what the browser keeps work as before.

## Every place that takes a picture, before and now
| Place | Before | Now (all: PNG, JPEG, WebP, GIF, SVG, up to 20 MB) |
|---|---|---|
| A slide's picture, a dashboard's picture tile, a shape's fill, a place kept for a picture | no GIF, 3 MB | kept inside the slide, 1,600 points across at most |
| A slide's background; the band's | no GIF, 5 MB | the same |
| A theme's pictures (its cover, main and closing pages; in place of a file's own) | no GIF, 3 MB | 2,400 points, a drawing stays one |
| A theme's background | no GIF, 5 MB | 2,400 points, a drawing stays one |
| The band's picture and logo; a theme's logos | with GIF and a web page (HTML), 3 MB | the same kinds; a moving one moves, 3 MB at most |
| A logo on a slide | the same kinds, 3 MB | the same; a moving one 500 KB at most, as before |
| A member of a living block | PNG, JPEG, WebP | all five; a square of 96 points |
| A person's photo (the old Leadership page) | any picture the browser reads | all five; a square of 192 points |
| An icon of one's own | SVG 400 KB, PNG, JPEG, WebP 220 KB | all five; a drawing too detailed is kept as a picture |
| A shape of one's own | SVG 400 KB; a PNG placed as a picture | all five; any picture, and a drawing too detailed, is placed as a picture |
| A slide file used as a template | as the file has it | the same, a GIF still moves |
| A presentation read into plain slides | 1,280 points across | the same |
| An emblem | an SVG alone, 2 MB | unchanged |

**The other rows.** The card over a mark: a KPI page, a built-in page, the home. A home tile's bars: a dashboard's three largest; in a company's
build the four sections' own small charts (which bars show and their figures unchanged). The arrow keys: a slide that is read, a cover, a
closing. The database: the data, a watched folder, the settings, the kept answers and, not in the audit, the slides (`shell/slides.js`).

## The calls made, for the owner to confirm
1. **A moving picture larger than 3 MB is refused in the band**, in words. It is kept whole to move, so the app cannot make it smaller; the
   other way is to take it standing still.
2. **A GIF inside a slide file brought in as a template still moves**, as it did; the decision says "elsewhere stands still", and nothing made
   before should be lost.
3. **A small animated WebP or PNG put on a slide by hand now stands still**: it moved before where it was small enough. This is the
   decision to the letter.
4. A drawing too detailed for an icon or a shape is taken as a picture instead of refused.
5. A large picture that shows through keeps doing so on a slide, and is made smaller; before, it got a white ground.

## Where the code is
`templates/pictures.js`, `templates/dbopen.js`, `views/lib/widgets/small.js` (new); `views/lib/kpihost.js` (`card`); `shell/templates.js` (the
arrow keys, `tpPicture`); `views/home.js` (`dressed`, `visOf`, `keptOf`); the places: `editor/typing.js`, `panel.js`, `ground.js`, `ends.js`,
`dashpanel.js`, `files.js`, `blocks.js`, `insert.js`, `icons.js`, `deckin.js`, `views/leadership.js`, `shell/themes.js`. Gone: `slidePic`,
`slideLogo`, `thPicture` (`PORTAL.shell.themes.picture`), `bandPic`, `shrinkUrl`, the home's `columns`, `rows`, `split` and their styles, two
cards, two listeners, four openers. The guard: `smalls` in `tests/test_core_engine.py`.

**Lines changed in the data build's files.** `ingest.js`: `opened(name)` is one line that asks `PORTAL.dbOpen`. `bringin.js`: `PICS`, `PIC_SAID` and the
`accept` and `takes` of the makes `pic`, `icon`, `shape`. `core.js` and `register.json`: none. The table's files: none.

**Near SP3.** `views/lib/kpihost.js`: the card alone (`tipOn` at the board's start is `card.on`; `card` stands before `phoneFilters`). `shell/views.js`: `db` of
the kept answers alone. `widgets/kpi.js`: `wearOf`, `wornNow` and `wearPaint` ask `PORTAL.smallChart`. `widgets/forms.js`: a bar's row and two column marks.

## The checks
- **The rules**: `tools/check-pictures.mjs` (15, new); every other `tools/check-*.mjs` passes, `check-split` now and then (the race known on main: 2 of 3
  runs alone). `tests.test_core_engine` (38, a planted case for each of the eight ways main had), `tests.test_pictures` (4, new); `tools/tokens.py --check`.
- **The whole unit suite, once, before the last merge of main**: 679 tests, two failed: `test_budgets` (`dash.addBlock`, 18 over 16: known on main) and
  `test_dlook`, which looked for the old name of the engine's question (brought to this step, passes). After the merge, the 66 of the parts touched pass.
- **The walk's block "EN11: the small ones"**: 19 checks, on `.test/index.html` and `site/index.html` (1440 light, 1024 by touch, 390 by touch in dark); it
  fails on main's page.
- **The walk's blocks of the places touched**, each alone, on `.test/index.html`: 56 blocks; all pass but one check, below. On
  `site/index.html` the 20 that run there: all pass but one check, below.
- **Neighbours brought to this step**: a logo refused at 20 MB (was 3), the kinds a picture takes (GIF joins), `check-bringin` and `check-core` read
  `pictures.js` first, `test_doors`, `test_sources` and `test_dlook` name the new places.

## Fails on main too, not mended
- "A design theme's Look and Main" on `site/index.html` alone: the chip's line pressed twice places one place for content.

## Not done
- A whole dashboard's chart put on a home tile by hand (Add a block) keeps the app's colour: the decision is about the small bars.
- A picture in a format the browser cannot show (HEIC on a computer) is refused in the same words; a phone hands its photos over as JPEG.
- The full walk was not run (a coordinator's, once).

## The data build's conditions, checked
- A browser that already holds a source of 5,000 rows, made on main's page, opens it on this page: the same databases at the same version, the same
  records, the same rows shown. `carry`, `follow`, `db`, `tx`, `putParted`, `HELD` are untouched; `dbopen.js` stands before `ingest.js`, and the reading
  worker opens no database.
- `check-sources`, `check-parts`, `check-bringin` pass; the budgets `data.start`, `data.keep` and `data.save` are within their ceilings; the walk's blocks
  DA3p2a (16), DA3p2b (10) and DA3p2d (18) pass.
- The page before the first screen is 6,522.5 KB (main 6,528.2, the ceiling 6,530): what went out weighs more than what came in.

## A fault of main, mended here on the coordinator's word
A downloaded HTML file of slides stopped ("bT is not defined") where a slide holds a table; several themes had nothing to do with it. It came with
TE1a (#779): the table's rules (`templates/cells.js`), now read by a file too, are handed `RUNS_ON` and `orderOf` for every table, and both stood in the
part of `canvas/guides.js` that a file leaves out. They now stand before that part, unchanged; no table file is touched. Its check: the walk's part
"A canvas slide in its files" (it failed on main, passes) and `tests.test_slice`, which holds that every name those rules are handed is in a file.
`tests/test_canvas.py` held the two as the app's alone and is brought to this. Seen on the way: a test of step DP2 in `tests/test_slice.py` stood below the
file's `unittest.main()`, so run by name it was no test at all; it stands in its class again and passes.

The same mend, word for word, reached main first as TE1a2 (#809); this branch now differs from main in none of it.
