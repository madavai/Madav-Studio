# OB458: the band on the slide engine

Observation 458 (the owner, 21 December 2026: "The right panel should give all capabilities of text. It should use the same engine that is
used by slides, and dashboards. I don't want a separate right sidebar for each capability"; chosen "Band on the slide engine" and "Like
slides"), with the audit EN1's rows 8 and 9. Branch `claude/s17-OB458`, decisions 5400 to 5419. Coordinator:
`session_01Axkzwa9QKeJzBVSHkBQuX4`. This file is the plan first, then what was built.

## 1. What a person sees

- **The home at rest**: the band as it stands today. A band never arranged is the row it always was (logo, line, name, picture). A band
  arranged before is drawn at the same places, sizes and colours.
- **The band's pencil** (on hover, on a tap on a touch screen, the top pencil's band pencil while arranging the home) opens **the slide's
  editing screen** with the band alone on its stage, as the pencil of a slide or a dashboard does. The home is not under it while the band
  is arranged.
  - The top line is the slide's: Back, "The band", Undo, Redo, Copy the look, Everything on this page, Rulers, Grid, Done, Properties.
    No Cancel: as on a slide, what is changed is kept and Undo takes it back. Escape does what it does on a slide.
  - The insert bar is the slide's bar with the band's four: Text (its seeds), Picture, Icon, Line, and the Hand.
  - A thing chosen shows **the slide's own cards** in the one right panel (the one card table): a text its Styles, Typography (font,
    size, weight, bold, italic, underline, colour, highlight, case), Paragraph, Lists, Text box, Letters, Size, Box (fill, gradient, border
    on or off, corners, padding), Effects, Arrange; a picture, an icon and a line theirs.
  - The hover outline and the accent frame with its eight handles are the editing screen's own. The frame in the text's own colour is gone.
  - Nothing chosen shows the band's own two cards: **Ground** (the editing screen's own Colour, Gradient, Angle, Presets and Stops rows,
    and "As it was: the house's") and **Size and place** (Height, Places "In a row", Objects "As it was"). The band's foot is dragged for
    its height, as before.
- **On a computer and a phone** the panel stands as it does for a slide (docked at the right; a low sheet on a phone).
- **On a tablet** (a touch screen 641 to 1366 wide) the panel is the pop-up in the middle with the band drawn small at its top, the screen
  behind still; a press outside the panel and the band is Done, what was changed kept, the note's Undo takes it back (observations 454,
  455, 457 as they were built).
- **A downloaded file** shows its band as before.

## 2. What moves where

| Today | After |
|---|---|
| The band's objects: `objs` of the band's own kit (`l`, `t`, `w`, `h` as shares; `x`, `s`, `wt`, `al`, `c`, `th`, `d`) | The canvas's own things (`k` text, pic, icon, shape `line`, logo) in inches at 96 pixels to the inch, on the same record, marked `v: 2` |
| Typing in place, moving, sizing, keys, guides: `heroGrab` (`templates/views/home.js`) | The editing screen's own (`templates/editor/`), opened by `PORTAL.editor.open({ mode: "hero", hero })` |
| The panel "The band": `heroPane`, `heroCard` | The one pane builder: `paneSecs`, the card table's row `hero` (`hground`, `hsize`) and each kind's own row |
| The gradient card copied for the band (`heroPresets`, the rows `hero-gk` … `hero-gpre`) | The editing screen's fill rows (`row("fill")`, `grad`, `ga`, `gpre`, `gstops`), asked for the band's ground |
| The band's menu (`heroChoose`), tools (`.hero-tools`) and keys | The canvas's menu, head icons and keys |
| The frame in the text's own colour (`portal.css` line 3102) | Deleted; the editing screen's hover outline and accent frame |
| The bar's Undo, Save and Cancel for the band (`PORTAL.shell.editor("home")`) | The editing screen's Undo, Redo and Done |
| The band's panel on a tablet (`heroMidOn`, `heroPrev`, `heroAway`) | The same rule on the editing screen's pane in the mode `hero` (`PORTAL.popMid`, `PORTAL.away`, `PORTAL.shell.kept`) |

What stays where it is: the record's store and key (`PORTAL.shell.hero`, kind `hero`: `IN.keep`, `IN.forget`; nothing of `keyOf` or `follow`
is touched); the ground (`colour`, `g`) and the height (`h`) on the record, drawn by the band's own style; the switch Band of Your front
page; the row band of a band never arranged; the compact row on a phone; `PORTAL.filelook.band` as the one rule of what a band shows;
`bandHtml` and the viewer.

## 3. The record

`{ v: 2, w0, h?, off?, colour?, g?, roles?, objs }`: `objs` the canvas's things, cleaned by the canvas's own rule of a slide's thing
(`PORTAL.canvas.obj`), with the band's own rule for a picture's address (PNG, JPEG, WebP, GIF, APNG, SVG and a logo made as a web page,
as before: an animated logo stays animated); `roles` names by id the thing that is the logo, the name and the picture's place (kept only
while that thing stands), so the compact row on a phone and a file's name still find them. A logo or a mark the house gives is a logo box
(`lg: 0` the company's logo, `lg: 1` the house's mark or picture: the band's files by place), never copied.

## 4. The carry-over (once)

One pure rule, `PORTAL.filelook.carry(rec, given, at)`: a record kept before -> the record `v: 2`. It reads the old band by the rule
that always read it (`kit.read`: its logo, name, picture or icon, its places `lay`, its own objects `objs`) and writes each as a thing:
a text its words, size, weight, alignment and colour in the house's title face; a picture its file; an icon its icon and colour; a line
its direction, thickness and colour; places and sizes from shares to inches. The ground, the height and the switch are copied.

- **A band arranged before** (`objs` or `lay`) is carried as the app reads it (`heroIn`, `templates/shell/themes.js`) and written once
  under the same key; from then on the record says `v: 2` and is not carried again.
- **A band never arranged** has no places to carry: it stays the row until its pencil is used; then it is measured as it stands (as
  before) and becomes things on the editing screen, kept on the first change.
- **A file's band**: `PORTAL.filelook.band` reads both forms, so a file written from either shows the same band.
- The name's words: a name never typed says the product's name; carried into an arranged band it is written as its words.

## 5. What is deleted from the code

- `templates/views/home.js`: `heroGrab`, `heroCard`, `heroPane`'s rows, `heroChoose`, `heroIcon`, `heroAdd`, `heroDup`, `heroDel`,
  `heroRepic`, `heroPick`, `heroTake`, `heroFit`, `heroToolsAt`, `heroGuides`, `heroTall`, `heroHeight`, `heroPresets`, `heroGround`,
  `heroMidOn`, `heroMidOff`, `heroPrev`, `heroAway`, `heroSnap`, `heroDo`, `heroMat`, the band's line of Undo, and the band's part of the
  bar's Undo, Save and Cancel.
- `templates/filelook.js`: the kit's editing (`add`, `remove`, `dup`, `move`, `size`, `resize`, `put`, `order`, `row`, `set`, `tall`) and
  `place`; `kit.read`, `kit.clean`, `kit.box` and `kit.share` stay for the carry-over.
- `templates/styles/portal.css`, `templates/shell.css`: the band's own handles, tools, menu, guides, frames, insert bar and card.
- The words only those said (`templates/shell/languages.js`), and their checks.

## 6. Steps

1. The rules of values: `carry`, `band` for `v: 2`, the kit's editing deleted (`tools/check-filelook.mjs`).
2. The record: `heroClean` for `v: 2`, the carry as the app reads it; the home draws a band of things by the canvas's renderer.
3. The editing screen's mode `hero`: the stand-in store, the size, the bar, the gates, the band's two cards, the height's grip.
4. The home: the pencil opens the screen; the old editing deleted, with its styles and words.
5. A tablet: the pop-up in the middle, the preview, a press outside is Done.
6. A file's band from things.
7. The walk: the new block "Observation 458", the band's blocks rewritten for the new screen; the rules, the decisions, the Help.

## 7. Checks

- `tools/check-filelook.mjs`: the carry-over of every older form with nothing lost; a file's band from both forms.
- `tools/check-canvas.mjs`, `check-cards.mjs`, `check-away.mjs`, `check-core.mjs`, `check-inserts.mjs`; `tests.test_canvas`,
  `test_cards`, `test_filelook`, `test_workspace`, `test_homeplan`, `test_rules`, `test_names`, `test_oldnames`, `test_site`;
  `python3 tools/tokens.py --check`; a fresh build equals `site/`.
- The walk, on `.test/index.html` and `site/index.html`: the new block "Observation 458" (a text's border on and off, fill, font,
  italic; a picture, an icon and a line through the right panel's cards; the hover outline and the accent frame; an old band carried
  over; a downloaded file's band; Undo; the tablet's pop-up, preview and press outside), and the band's blocks: "the front page's band",
  "The band: its own pencil", "The band pinned in files", "The band as a small canvas", observations 447, 453, 454, 455, 457.

## 8. What was built

As planned above, in the steps of section 6, each committed and pushed on `claude/s17-OB458`. Decisions 5400 to 5416
(`docs/adr/5400-the-band-on-the-slide-engine.md`); 5417 to 5419 are not used. The rules: `docs/reference/workspace.md`, `editor.md`,
`canvas.md`, `viewer.md` (their last sections) and the areas' rule files.

- `templates/filelook.js`: `carry`, `things`, `inRow`, `PX`; `band` reads both forms; the kit's editing and `place` deleted.
- `templates/shell/themes.js`: `heroThings`, `heroClean` for `v: 2`, `heroGiven`, the carry as the record is read (`heroIn`, which also
  tells a home drawn earlier to draw its band again: step FX3's event, kept).
- `templates/views/home.js`: the band drawn by the canvas's renderer; `heroStart` opens the editing screen; the band's own editing deleted.
- `templates/editor/hero.js` (new part) and the mode `hero` in `head.js`, `screen.js`, `panel.js`, `pane.js`, with the gates that keep a
  slide's own capabilities off the band (`insert.js`, `typing.js`, `files.js`, `drawing.js`, `gestures.js`, `motion.js`, `looks.js`,
  `pagefilt.js`, `steps.js`, `ideas.js`).
- `templates/views/lib/widgets/cards.js`: the row `hero`. `templates/canvas/slides.js`: `look.wh`. `templates/shell/views.js`: `bandHtml`
  writes a thing's look. Styles and words: the band's own deleted, the screen's few added.
- Found while the walk was rewritten, and mended: a first gradient on the ground took two steps of Undo and left the panel unpainted for
  Linear (now one step); the ground's default said "Theme colour" (now "App colour"); a band's text offered "Change into a chart" (not
  offered); "Objects: As it was" placed the things for the default height (now for the height the band stands at).

The walk: the new block "Observation 458" (in `tools/walk-app.json`), and the band's blocks written against the editing screen with one
shared helper (`BAND` at the head of `tools/check-served.js`): "the front page's band", "One colour picker", "One icon picker", "One
default colour and Pick a colour", observation 447, "The band: its own pencil" (N10), "The band pinned in files" (U14), "The band as a
small canvas" (U15c), "The assistant's panel as the slides' right pane", "CS1: Upload, Folder and Drive act at once", observations 453,
454 and 457.

## 9. What a reader should know

- The band is arranged on the full editing screen, so the home's documents are not seen under it while it is arranged (they were, with
  the band's own panel). On a tablet the panel stands in the middle over that screen.
- No Cancel for the band any more: Undo, Redo and Done, as on a slide. On a tablet the note "kept · Undo" after a press outside puts the
  band back as it stood when it was opened.
- The band's "one box, picture or icon" menu and the tools over each object are gone with the band's own editing; a picture and an icon
  are added from the insert bar, and Duplicate and Delete stand in the panel's head, as on a slide.
- A text's cards on the band are a designed page's: Living sentence, Depth and light and Material show as they do on a cover page.
- A downloaded file draws a thing's plain look (decision 5414); an effect, a gradient inside a box, a crop and a shape other
  than a line are not drawn there.
- The manual has no entry on the home's band (`tests/help_steps.json`, `OB458`).

