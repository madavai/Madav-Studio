# 441 build document · The weather and the KPIs out of range chosen like a tile

Worker for observation 441 of section 17 (part 9), on `claude/s17-441` (made from `origin/main` at `6194817`). Coordinator:
`session_01Axkzwa9QKeJzBVSHkBQuX4`; capture session `session_01AxkzwaswRWvGQbmvQSZYRF`. Decisions 5020 to 5039.

## The owner's words (20 December 2026, observation 441)
- "Why can I not change the section when I click on it? Also, why is there a grey background behind it?"
- Chosen **"Choose it, show its card"**: on the editing screen a click chooses the weather card or the "KPIs out of range" line like a
  tile, and the right panel shows its card (show or hide it; for the weather, its look).
- The grey ground, the owner's own answer: **"The switch should be on the right panel when the user clicks on the weather card"**: the
  weather's switch (today "The weather of the business" in the Dashboard card, `dWxRow`) and the choice of its light on the dashboard's
  ground stand in the weather card's own panel.

## Where things are
- The weather row: `wxOn`, `wxDo`, `wxNow`, `wxRow` in `templates/views/lib/widgets/kpi.js` (~398-411), drawn by `templates/weather.js`
  (`draw`, `light`), put on the board in `templates/views/lib/widgets/reading.js` (~744); kept as the arrangement's `mv.wx`
  (`mvWith`, `PORTAL.dmove.more` in `widgets/dmove.js`).
- The alerts line: `alerts(grid)` in `templates/views/lib/widgets/model.js` (~779).
- What is chosen on the editing screen: `sel`, `select`, `STEPSEL`/`stepsChoose` (the strip, the model followed here) in
  `widgets/hand.js`; the doorway `O_DASH.api` (`hand.js` ~856-1150).
- The panel: `dashPanel`, `dHead`, `dCtx`, `dWxRow` in `templates/editor/dashpanel.js`; the one builder `paneSecs`
  (`templates/editor/pane.js`); the one card table `PORTAL.cards.of` (`KINDS`, `CARD` in `widgets/cards.js`).
- The core table: `templates/register.json` (`core.rows`, row `wx`); a slide's weather is the Slide card's `sl.wx` (`editor/ends.js`),
  its sky behind the slide: a click on it chooses the slide, whose card holds the switch already (nothing to build on slides).
- A downloaded file: `board.fileMore` (`widgets/options.js`, `fl.wx`), the viewer's sky and light (`templates/viewer.js` ~1757).
- The walk block of the weather: "FR-S F32: the weather of the business" in `tools/check-served.js` (~28786).
- Fence: S19 (`claude/s17-S19`) touches `kpi.js` at ~256 only; 440 (`claude/s17-440`) `portal.css` ~2040-2063, `explore.js`, `kpi.js`
  ~1126. This build keeps off those lines.

## Decisions
- **5020** The weather row and the alerts line are "bands" of the board: chosen on the editing screen as the strip is (`BANDSEL`, one of
  `wx`, `al`), a tile or the strip chosen lets a band go and the other way round; `O_DASH.api.band()`, `bandChoose(k)`.
- **5021** Their cards come from the one card table: kinds `weather` (card `wx`, core row `wx`) and `alline` (card `alline`, core row
  `alline`), made by `paneSecs({ band })`; the panel's head names the band.
- **5022** The weather card: "Show the weather" (`d.wx`, id `ed-dt-wx` as before) and "Its light on the dashboard" (`d.wxl`; the
  arrangement's `mv.wxn: 1` when off; on by default, as today); the Dashboard card's switch moves there (`dWxRow` deleted).
- **5023** The alerts card: "Show the line" (`d.al`; `mv.aln: 1` when hidden; shown by default); the line still tells the bar's Needs
  attention; a tile's rule is changed on the tile (said in the card's note).
- **5024** A band that is off stays reachable on the editing screen alone: a faint dashed band in its place ("The weather of the
  business · Off", "KPIs out of range · Hidden"), chosen by a click like the real one; read, presented and in a file nothing of it shows.
- **5025** The alerts line's show and hide is a setting of the dashboard, as its Layout is: no core row (the line itself has none, and a
  row must be on for slides too, the guard's (f); a slide has no such line). The weather's card is the core row `wx`'s (`CARD`); with
  `wx` off on dashboards a chosen weather shows the one "Switched off" card.
- **5027** The Dashboard card keeps one line, Weather ("The weather of the business", `ed-dt-wxgo`), that chooses the weather's card: the
  old place of its switch still leads there (the capture session agreed, 21 December 2026).
- **5026** A downloaded file follows the light: `fl.wn: 1` when the light is off; an older file lights the board as before.

## Order of work
1. Engine: `BANDSEL`, the bands' clicks and the placeholders, `mv.wxn` and `mv.aln` kept and cleaned, the doorway.
2. Editor: the band's pane and head, the two cards, the Dashboard card's switch moved.
3. Core row `alline` and its description `dash:alline`; words in three languages; the Help entry.
4. The file's light.
5. The walk block brought to it and a new block for 441; targeted checks; screenshots.

## Progress
- [x] 1 engine
- [x] 2 editor
- [x] 3 words, Help (entry `dash-outrange`, `business-weather` brought to the new clicks; no core row: 5025)
- [x] 4 file
- [x] 5 checks (blocks FR-S F32, 441, Alerts, U3 (one failure also on main), OL1; unit tests; screenshots 1440 and 390, light and dark)
