# Presentation files: the slides' own package, uploaded slides, decks brought in: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/deckfile.md`.

## Design themes (continued)

- **A cover or a closing slide of its own plays its file's animations, as in a presentation program** (observation 6, item y; the owner: "if
  a presentation file is loaded/uploaded with animation in it... the animation is shown when using it as a slide on HTML here"; chosen:
  "as in [presentation program]", "the common set", on the tiles with Replay, in a downloaded HTML file, the file's own transition). `one`
  reads the slide's `<p:timing>` and `<p:transition>` by fixed rules into values kept on its drawing (`anim`, `trans`; `animOf`,
  `transOf`, `AN_ENTR`, `AN_EMPH`, `TR_OF` in `templates/brand.js`, `PORTAL.brand.anim`, `.trans`; only in the app, no Python twin):
  steps, each waiting for a click or following by itself, of effects with their shape (its own id; `special(.., ids)` gives each
  shape of the slide an item of its own with `sp` and `box`), its paragraphs, class, preset, direction, delay, length and repeat.
  About thirty common effects play as themselves (`anPlay`, `anFrames` in `present/`; each shape in a holder `.pz-an`): Appear,
  Fade, Fly In, Float In, Wipe, Split, Shape (circle, box, diamond, plus), Wheel, Wedge, Random Bars, Blinds, Zoom, Grow & Turn,
  Swivel, Bounce and their exits; Pulse, Colour Pulse, Grow/Shrink, Spin, Teeter, Transparency, Darken, Lighten, Desaturate,
  Blink; motion paths by their own points. **A rare effect plays as the nearest common one, by the fixed table, and the editing screen
  says so** ("Played as Fade: Dissolve In"); an effect a click on a shape starts is not played and said. In a presentation (and a
  downloaded presentation file) a shape that first comes in starts hidden; a step that follows by itself plays once the slide is
  in; a click on the slide, the right arrow, Space or Next plays the next step; when all have played the next press moves on;
  coming back the slide stands finished; with reduced motion it stands finished. **The slide comes in with its file's own
  transition** (mapped to the show's `TR`, the 2010 and 2013 ones inside `mc:AlternateContent` first), unless the reader set one
  for that slide. The old screen's tiles that played it went with that screen (plan step D1); the editing screen's cover or closing page
  plays it (its panel's Animations, each step with a presentation program's name, and Replay `#ed-replay`; since step S8 once as the file is taken in,
  on the file's layer). The presentation file keeps the slide's own timeline and transition (the content slide's are still taken out).
  `tools/make-animdeck.py` writes `tests/templates/Animated.pptx`; walkthrough block "A cover's animations" (on the editing screen's
  cover page).
- **A theme without a cover or a closing page, and an uploaded slide read right** (round step R5; the owner's observation 40: (1) "the
  flexibility to not include a cover page or a closing page. It can be just the main page"; chosen "Nothing: slides only"; (2) "some
  are going beyond the ruler size. The page-width alignment doesn't happen"; chosen "Scale to fit, centred" and "the nearest of the same
  kind"; decisions 728 to 739). It wins over the older rules of steps S7, S8 and S12d wherever they differ.
  - **A cover or a closing page may be none**: "Delete the page" in the page's own panel (`#ed-end-del`, `endOff` in `editor/`, one
    step of Undo) keeps it as it was, hidden (`off` on its canvas: `canvasOf` in `canvas/` and its strict copy in
    `functions/api/store.js`); the strip shows a dashed "Add a cover page" (or closing) tile (`#ed-add-cover`, `#ed-add-closing`; on a
    narrower window the row's button says it, `.ed-off`) that brings it back; the screen never stands on a page that is none. **The
    slides then start at the first page or end at the last**: `endsOf` in `shell/` writes `{ off: 1 }` into `sl-data`'s `ends` (and
    leaves the file of such a page out of `up`), present/ reads it by one rule (`offEnd`, `framedIds`: presenting, Preview, a
    downloaded presentation file) and the presentation file leaves the slide out. **A presentation made in that theme gets none of its
    own** (`dkEndFrom` copies the page hidden, so the page of slides' dashed tile puts it back), and **one whose first slide wears no theme
    gets neither** (`dkEnsure`).
  - **A slide of another size is scaled to fit, centred** (one rule, `PORTAL.canvas.fitIn(fw, fh, w, h)` -> `{ k, x, y }`, naming no
    slide or file): its things are made in the theme's inches (`fromFile(data, which, size)`, `scaleObj`: places, sizes, words' sizes,
    letter spacing, shadows in proportion) and kept so (`from.fit`: the slide they fit, `[w, h]`); a page kept before, or one whose theme's slide changed shape since,
    is fitted again as it is read (`fitted`, in the editing screen and in `endsOf`; the user's own things on it stay where they stood). What its layout and master draw stands in one
    layer scaled the same way, the bands at its sides in the slide's own ground (`fileDraw`, `slideOf`, `thumb` in `present/`, each
    given the slide's size). **In a presentation file** the grafted slide, its layout and its master are scaled by the same rule on their
    own words (`scaleXml`, called by `graft` in `brand.js`: every place and size, text size, letter spacing, inset, margin, line width,
    shadow, table column and row; a group's child frame alike), so `patch` reads the slide in the theme's inches. The panel says "It is
    scaled to fit, centred."
  - **A family the device lacks falls to the faces of its kind** (`faceKind`, `face`, `standIn`, `faceHas` in `canvas/`: with serifs,
    without, of even width, read from the family's name; unknown: without serifs): the renderer writes a thing's own family with the
    stand-ins of its kind (`ownFace`), never the house's reading face; the reader's drawing (`styleOf` in `brand.js`) and the locked
    layer (`runOf` in `present/`) ask the same rule. Typography says it under Family ("Open Sans Light is not on this device: a face
    without serifs stands in.", `#ed-o-fontnote`, `fontNote`). Words of a file's text that run past their box show past it, unless they
    shrink to fit (`fileWords`).
  - **A picture fill that does not turn with its form** (rotWithShape="0") stands upright, filling the box round the turned form, cut to
    the form (`RP.shape` in `brand.js`); **the half frame is drawn as itself** (`preset`). **The agenda's timing was read right**: its
    36 effects are one step that plays by itself as the slide begins (decision 738); nothing changed.
  - Its words speak French and Spanish. Walkthrough block "Themes without a cover or closing, and an uploaded slide read right (round step
    R5"; `tests/test_brand.py` reads four files made for the tests (`tests/templates/Dial.pptx`, `Agenda.pptx`, `Collage.pptx`,
    `Corner.pptx`, written by `tools/make-richdecks.py` from `tests/richdecks.py`: the owner's own left the repository by observation
    61, task T1); fixtures in `tools/check-canvas.mjs`.
    **Known limits**: (words inside a group of a file and the group itself were round step R6's, built: below); a turned picture that stays upright stays as the file turned it when the thing is turned again on the canvas; the panel names the
    kind that stands in, not the exact face.
- **Everything of an uploaded slide is a thing to change** (round step R6; the owner's observation 40, differences c and d and "Everything
  from the file becomes modifiable": "a group from a file comes in opened and kept as a group (every shape, picture, line and text inside
  is its own thing to choose, retype and recolour; they move as one until ungrouped)"; decisions 742 to 756). It wins over the older
  rules of steps S7 and S8 wherever they differ.
  - **A group of the file comes in opened and kept as a group.** The reader hands over each member of a group of a slide of a theme's own
    as a shape of its own (`RP.open`, `through`, `frameOf` in `brand.js`: its id, its box on the slide, the ids of the groups it stands
    in, outermost first, `grp`; what it is and how it is painted, `as`: `{ k: "shape" | "line" | "pic" | "table", fill?, ln?, lw? }`; a
    reading with its groups opened says `v: 2`). **One rule leads a box through a group's frame and back, `PORTAL.canvas.groupIn(box,
    frame)` and `groupOut(box, frame)`** (the members' own frame laid onto the group's place, flipped, then turned round its middle;
    plain numbers, naming no slide, file or kind of thing): the reader asks it to open a group, the written file to put a member back.
    `fromFile` makes each member an object (`art`, or a text where it holds words), **the members of one outermost group sharing the
    canvas's `g`**, and returns `groups` (`{ <a group's id>: [its members' ids] }`). **Words inside a group are ordinary texts**: their
    box is the member's own, they wrap in it, at the size the file says.
  - **Choosing**: a click on a member chooses its group; **a second click on a group chosen whole chooses the member under the pointer
    alone** ("One thing of the group is chosen."); while one member is chosen a press on another member chooses that one, a press
    anywhere else leaves the group (the press and release rules of `gestures` in `editor/`). A group is moved, sized and ordered as
    one, ungrouped and grouped again as any group.
  - **A file's thing is dressed, over its file's own drawing.** It is still drawn from its file (so a free form, a gradient or a
    picture cut to a form look as the file has them), and **one rule of the canvas's renderer lays the page's look on that drawing,
    `fileLook`**: a fill colour on every mark the file fills (`f.fill`, its transparency `f.fa`), an outline's colour and width on every
    mark it outlines (`f.ln`, `f.lw`; none at a width of nothing), **only where they differ from the file's own** (`fb.as`, from
    `fileDraw`), a picture of the theme's own in the place of its picture (`p` on the drawing, its place among the theme's `spics`;
    covering the frame the file's picture fills, `data-fr`, cut as the file cuts it), and its opacity and effects (`f.op`, `f.fx`). The
    look a thing starts with is its file's (`fromFile`: its one fill colour, its outline), so a panel says it and a change is told from
    it. **The panels** (`fileAs`, `filePicRow` in `editor/`; rows of the one builder): a shape Fill (the default and Pick a colour), Opacity,
    Border (Colour, Width) and Effects; a line Colour, Width, Opacity and Effects; a picture "Picture" (another picture in its place;
    taken off, the file's own is back), Opacity and Effects; a text Typography, Paragraph, its Box (fill and border, where its file
    draws one) and Effects; each then Arrange and Size and position; a table of the file is moved, sized and ordered. A value changed
    is marked against the file's and given back by its arrow ("As your file has it").
  - **Nothing stands locked for being busy**: a cover or a closing page holds **80 things of its own beside up to 600 of its file's
    own** (`LIMITS.fobjs` in `canvas/`, `CV_FOBJS` in the store's strict copy: change the two together; a drawing keeps `p` in both).
  - **Animations**: an effect that names a group plays on the members that stand, turning and growing round the middle of them all
    (`animFor(anim, objs, pmap, groups)`; holders carry `data-grp`; `nodes` of `anPlay` in `present/`), and goes with the last of them.
  - **A page kept while a group stood as one drawing is carried once** (`PORTAL.canvas.opened`, asked by `fitted`): the members stand
    where the drawing stood, as one group. A theme's file kept in a browser keeps the reading it was taken in with: its groups open once
    the file is chosen again.
  - **The written file is still the file's own slide, patched** (`PORTAL.deckfile.patch`: `into`, `frame`, `dress`): a member moved gets its
    place in its group's own frame (`groupOut`, outermost group first), a member removed leaves its group, a group left empty leaves the
    slide with the effects that name it, the top-level order follows the page (a group stands where its first member does); a fill, a
    border, a shadow and an opacity are written into the shape's own properties, each only where it differs from the file's, and a
    picture put in another's place is the shape's own picture, cut to cover. `tools/check-deckfile.mjs` and the block check the result.
  - Its four new sentences speak French and Spanish (`WORDS`). Walkthrough block "Everything of an uploaded slide is an ordinary thing
    (round step R6"; fixtures in `tools/check-canvas.mjs` (and a busy cover in the corpus the store is held to). **Known limits (they were round step R6b's, built for the most part: the next rule; decision 754)**: a file's thing is not yet one of the canvas's own kinds (a shape whose form is chosen, a connector that joins, a
    table of the page) and the slide is not written from its objects; a file's picture is not cropped or given a corner here; a shape
    the file fills with a gradient says "No fill" until a colour is chosen, and then wears one colour on all it fills; a shape left with
    its file's gradient keeps its opacity on screen only; the order of members inside a group, and ungrouping, are not written to the
    file; a turned member of a group stretched more one way than the other stands upright-boxed (no slant); the canvas keeps one level
    of group (the outermost).
- **A file's things are the canvas's own kinds** (round step R6b; decision 754, what R6 left of the owner's observation 40: "Everything
  from the file becomes modifiable"; decisions 757 to 772). It wins over the rules of R6 above wherever they differ.
  - **The reading says each shape in plain values, and one rule says its kind.** Beside its drawing, the reader says of every shape of a
    slide of a theme's own what it is (`as`, in `RP.shape`, `RP.picture`, `fillOf`, `ownForm` of `templates/brand.js`): its form by its
    own name with its adjustments (`p`, `av`), its fill (one colour with its transparency, or a gradient's stops with their places, its
    kind and its angle: `gs`, `gk`, `ga`), its outline (colour, width, dash; a see-through line's strength, `la`; a line's heads `a1`,
    `a2`), its drop shadow (`fx`), a picture's part of the file and its cuts (`part`, `crop`), its flips, and **whether the canvas draws
    all of it** (`own`: 1) or what it has no twin for (`why`: form, fill, outline, picture, words). A reading that says so is version 3
    (`v`). **`PORTAL.canvas.fileKind(as, words)`** gives the kind: `shape`, `line`, `pic`, `text` (a rectangle that holds words: a text
    with its box) or none. It reads what a shape is, never its name, its file or a company; the renderer's file hook, `fromFile` and the
    carry all ask it. **A new kind of thing a file may bring is a branch there and of the reading's `as`, never code in a screen.**
  - **`fromFile` makes the page's own kinds**: a preset shape a shape of the page (any form the canvas draws: the gallery's and the
    further ones, `FORMS`; its adjustments; its gradient's own stops; its border; its shadow), a line or connector a line of the page
    (its heads, its ends free: an end dragged onto a thing's dot joins it), a picture a picture (`fit: "crop"` with the file's cuts; its
    own file's picture, handed over by the file hook as `src`, until one of the theme's stands in its place: `p`), a rectangle with
    words a text whose Box is its own. **Each keeps its shape's id (`sp`)**, so the file's animations still play on it, and **nothing of
    the file's drawing stands behind it**. **What stays drawn from its file** (kind `art`, or a text over its file's drawing, as R6 left
    it) **says why in its panel** (`stayWhy`, `#ed-o-stay`): a free form, a pattern, a gradient or double outline, a picture cut to a
    form or kept upright in a turned form, words in another form than a rectangle or on a curve, a table ("tables stand on slides": a
    theme's canvas holds none), a chart.
  - **The model** (`docs/canvas-contract.md`; the cleaner and its strict copy in `functions/api/store.js`, changed together): a shape's
    `p` may be one of `FORMS` beside the gallery's, with `av` (up to eight whole numbers by their names, `adj`, `adj1`…; none on a
    line); a format's `gs` (two to eight stops: `{ p, c, a? }`) and `ga` (a linear gradient's angle, clockwise from left to right; none
    said: downwards) **stand only while the fill and the second colour still say the first and the last stop** (`PORTAL.canvas.stops`,
    asked by the cleaner and by whoever draws or writes a fill): a colour chosen anew makes it a gradient of the two colours the panel
    shows; a `pic` of a cover's or a closing page's file (`sp`) needs no picture of the theme's; a page says its things are of the
    page's own kinds (`from.own`).
  - **The panels are the ordinary ones**, under the strip "From your file": a shape's (Form, Fill with its gradient, Border, Text in
    the shape, Typography, Effects, Advanced, Arrange, Size), a line's (its two ends, colour, width, dash, heads), a picture's (its file
    or another in its place, Fit, Crop on the slide, Opacity, Alt text, Corner, Border, Effects); a value changed is marked against the
    file's and given back by its arrow. **Form** (`formGal`, `#ed-o-form`: the gallery's forms that are no lines, the one in use lit)
    is a row of **every** shape's Fill card, also one drawn here; a form the gallery does not offer says "As your file has it".
  - **A page kept before is carried once** (`PORTAL.canvas.owned`, asked by `fitted` after `opened`): each drawing the canvas now has a
    twin for becomes that kind where it stood (hidden, grouped, turned, flipped as it was), in the look the page gave it; a text takes
    its box's gradient. **A file kept in this browser with an older reading is read again from its own bytes** as the page opens or the
    theme is loaded (`coReread` in `shell/`: the record keeps `raw`), so its groups open and its things are carried without the file
    being chosen again; one with no bytes here stays as it was read, and is drawn as R6 drew it.
  - **The written file, and which rule a slide takes** (`PORTAL.deckfile.patch`). **While the page keeps the file's own structure** (every
    group of the file still a group with the same members in the file's order) **the file's own slide is patched where it stands**: a
    thing left as its file has it is only placed; a shape or a line whose look was changed (its form, gradient, border, heads, effects,
    words) is **written anew from its object under its file's own id** (`anew`: as any shape of the page is written, in its group's own
    frame), a picture takes its cuts and its corner (`cuts`), a text's box its gradient (`dress`). **Once the page orders a group's
    members otherwise, ungroups a group or groups the file's things another way, the slide's shapes are written in the page's own order
    and groups** (`flat`, `flatOut`): every shape of the file at its own place on the slide under its own id, the page's groups as plain
    groups (under the file's group id where they are all of one group of the file, so an effect on that group still plays); an effect
    that names a group no longer written is left out. Where a group of the file is flipped or lends its fill to its members, its shapes
    cannot leave it: the slide is patched and the order inside that group stays the file's. The result says which (`flat`) and what was
    written another way (`notes`); `said` still means the patch could not be made whole and the file's own slide stands.
  - **Three faults R6's checker named, all real, mended**: a table inside a turned group is laid upright at its box on the slide and
    turned by its place like every member (`RP.open`); a picture that stays upright in a form inside a turned group is turned back by its
    whole turn on the slide, and fills the box round the form as it stands there (`RP.shape`); a level or an upright line still drawn
    from its file takes the width typed, the room it is drawn in counted (`fileLook`).
  - Also: a form with a hole (a frame, a ring) keeps it open where the canvas draws it (`shapeEl`, even-odd); the object writer writes a
    form's adjustments and a gradient's stops and angle (`geom`, `fill` in `objects`).
  - Its ten new sentences speak French and Spanish (`WORDS`). Walkthrough block "A file's things are the canvas's own kinds (round step
    R6b"; fixtures in `tools/check-canvas.mjs` (and a cover of the page's own kinds in the corpus the store is held to) and
    `tools/check-deckfile.mjs`. **Known limits (R6c, decision 771)**: a table of a file is not the page's own table (a theme's canvas holds
    none); words in a form that is no rectangle, and a title, stay a text over the file's drawing; a text's insets and "no wrap" are
    still read from the file's reading, not kept on the object; inner shadows, glows, soft edges, a line's caps and its exact dash
    pattern are not said: a thing left as its file has it keeps them in the written file, one whose look is changed is written anew
    without them (a dash is a dash or dots); a line's connections in the file are not carried (it comes in free); a file's own picture
    fitted another way than by its cuts keeps its own cut in the written file; a drop shadow written anew is blurred half as wide as
    the file's; the page keeps one level of group; a rectangle or a picture thinner than 0.05 inches (a hairline), and a picture fitted
    inside its frame, stay drawn from the file; a copy of a file's own picture is refused, as a drawing's is.
- **What R6b left of a file's things** (round step R6c; decision 771; decisions 789 to 799). It wins over the rules of R6b above wherever
  they differ.
  - **Hairlines and a picture inside its frame are the page's own kinds.** A rectangle or a rounded one thinner than a shape of the page
    may be, filled, not outlined, is a line along its middle (as thick, in its colour; a rounded one with round ends, drawn short by half
    its thickness); a picture fitted inside its frame (a cut below nothing) stands where it shows, its cuts the ones it has (`fromFile`).
    In the written file each is placed back in its shape's own frame while only moved (`spot` in `PORTAL.deckfile.patch`), a hairline
    written anew as a line once its look or size changes.
  - **Said as values** (the format, `canvas/` and the store's strict copy, changed together): a text's four insets in inches and its
    words on one line (`ins`, `wrap: "none"`; a padding set by hand stands before them), a line's round or square ends (`cap`), its exact
    dash preset (`dp`, kept only while `ld` still says its kind: **one table, `PORTAL.canvas.DASHES`, one rule, `PORTAL.canvas.dash(f)`**,
    read by the renderer, the writer and the reader's drawing); an inner shadow is the page's inner shadow, soft edges its blur.
  - **A file's connections are carried**: each end of a connector joined in the file is joined to the nearest dot of that thing where
    the dot stands within a twentieth of an inch of the end (the page draws it as the file does), else free.
  - **A table of a file is the page's own table on a slide made from it** (`design`, R7's path: the reading's `as.tv`); **a theme's
    canvas still holds no table** (decision 759).
  - The reading is version 4 (`CO_READ` 4: a file kept with an older one is read again); a page carried by R6b is carried once more
    (`owned`, `from.own` 2). No new words. Walkthrough block "What R6b left of a file's things (round step R6c"; fixtures in
    `tools/check-canvas.mjs` and `tools/check-deckfile.mjs`. **Known limits (decision 799)**: glows went with R12, insets and wrap with R13,
    the rest with R6d (next rule); a thing covered by another of its file (the template's hairlines under the dial's curved words) is
    chosen through its group only.
- **What R6c left of a file's things** (round step R6d; decision 799; decisions 954 to 965). It wins over the rules of R6c above wherever
  they differ.
  - **Words in a form that is no rectangle, in one look, are a shape of the page holding them** (the reading says `as.one`: every run one
    look, the paragraphs one alignment; `wordsOn` in `fromFile`: `t`, one line a paragraph, and their look on the shape's format). In
    mixed looks they stay a text over the file's drawing and say so.
  - **Words on a curve**: the file's arch over the top, arch under the foot and circle are the page's own (`f.warp`: `arch`, `archdn`,
    `circle`, kept by `fmt` and its strict copy in `functions/api/store.js`: change the two together). **One rule, `PORTAL.canvas.curve(warp,
    w, h, size, chars)`** -> `{ d, len, size }` (the path in the box's pixels, its length, the words' size fitted to it as a presentation
    program fits them: as large as lets them run its length, never past half the box), drawn by `curveSvg` on a text (the renderer) and
    on a shape (`shapeWords` in `present/`); words being typed in place stand straight (`straight` of `draw`); written as the file's own warp (`a:prstTxWarp`). **A new curve is a line of `WARPS` and a
    branch of `curve`, of the reader's `WARP` and of the writer's `WARP`.** "Follows" (Straight, Arch, Arch under, Circle, `#ed-o-warp`)
    stands in the Text box card and a file's text's Paragraph card. Any other warp, or a curve in mixed looks, stays drawn from the file.
  - **A double outline is a value** (`as.cmpd` -> the format's `cmpd` of round step R11) on any form.
  - **A connector written anew stays joined in the file**: `patch` hands `PORTAL.deckfile.objects` the file's shapes still on the page
    (`o.ext`: `{ <key>: { q, at } }`), so `a:stCxn` and `a:endCxn` name them by their own ids.
  - **Inner shadows** are drawn on screen since R12 (a shape's as a filter of its drawing, a picture's as a layer over it); checked here.
  - The reading is version 5 (`CO_READ` 5, `from.own` 3; `owned` turns a text that stood over a form's drawing into that form with its
    words). Words with nothing drawn under them carry `as` on their text item. The freeform being drawn is `E.ffd` (R15 had shared `E.fd`,
    the cover file's drawing, and Enter on a file's cover threw). Its words speak French and Spanish. Walkthrough block "What R6c left of a
    file's things (round step R6d"; fixtures `r6d` in `tools/check-canvas.mjs` (also the store's corpus) and 5d of `tools/check-deckfile.mjs`.
    **Known limits**: a paragraph's animation on words that became a shape's plays on the whole shape; the curve's letters are spread
    along it, not bent as wide warps bend them; the owner's template keeps its four free forms drawn from the file.
- **A slide of one's own in its files** (plan step S10b; the owner's choices of observation 18: a theme's decoration on each slide, the
  fonts named, not embedded; decisions 263 to 273). **The presentation file writes it per object** (`ownSlide` in `present/`), in inches,
  with no measuring of a page: the slide is drawn once more off screen, whole (`data-export`, `host._cvExport` in `views/lib/slide.js`),
  and `PORTAL.deckfile.objects` writes what stands on it, the theme's main page included, on the slide itself (its ground and ground picture,
  shapes, words, logo boxes: one master serves every theme; a slide of another theme wears its own, a part hidden on the slide is not
  there), its title as the layout's title placeholder (`ph`: a real title for a presentation program's outline), its page number as the presentation format's own
  field (`num`), a note under a thing as a line of small words (`memo`); **a table is the presentation format's own table** (since plan step S13a: `a:tbl` in a `p:graphicFrame`, its rows as high as the slide draws
  them, `rows`: see "A table on a slide") and **a live chart is drawn as the page draws it**,
  alone at its box (`drawn`, `PORTAL.deckfile.draw(node, { self })`), as shapes in the view the slide keeps (plan step S14 kept it so); one that cannot be is
  that thing alone as a picture, and a slide that cannot be written so goes in whole as a picture, each named in the export's message. A
  ground chosen in the show stands instead of the slide's own, as on screen. A colour under a box's sheen (a chart's column) is laid under
  the sheen's stops in every presentation file (`over` in `deckfile.js`). **A file of the whole portal carries each slide's canvas whole and the
  themes its slides wear** (`canvas`, `themes` in `fp-data`, `PORTAL.shell.slides.files`; no `slide-<id>` in its `kpis`; a file made before
  still carries from its `kpis`): a slide of another theme reads and presents in its own look there (`slFileThemes`). **A file of
  information only and the PDF report hold the slide drawn from its canvas in an SVG of its shape** (`.slv-fit`), which the browser fits to
  the width it is read at with no program. Checked at the end of the block "Slides on the canvas" (a deck of three slides on two themes
  through `tools/check-deckfile.mjs` and LibreOffice, a whole-portal file, information only at 1440 and 390 px, the PDF report).

## Writing a slide, and decks in (continued)

- **Bring in a presentation** (`templates/deckin.js`, `PORTAL.deckIn`, its own script `#shell-deckin`; `dkBring`, `dkWin`,
  `dkPlan`, `dkMake`, `dkItems`, `dkChanges`, `dkRedo`, `dkFigs` in `shell/`): New > Bring in a presentation, or a file
  dropped on the home. **A presentation file (.pptx, .potx) is read in the page** (the unzip of `brand.js`), never drawn as it was:
  its slides in order, hidden ones left out, each placeholder's role (title, subtitle, text), lists with their levels and
  numbers, tables, a chart's own figures, pictures (made smaller, up to 24), notes; a Markdown or HTML file by its headings
  (`#`/`h1`/`h2` a slide, `###` a heading, `---` a new slide; an HTML file's scripts never run). An old .ppt is refused in
  words. The window says what the file holds and offers **Make it beautiful** or **Turn its figures into a dashboard**.
- **Make it beautiful is fixed rules, no model** (`beautify` in `deckin.js`): every slide stands in **the theme chosen in its window**
  (a row of themes, the default chosen: the owner's observation 16b; its whole look), drawn from its canvas (since
  plan step S15 `dkSlide` lays each slide's tiles on its canvas by `slOn`; Changes make a slide again in the theme the slides it replaces
  wear); a deck's own clicks and links are left out and said (decision 623); a short list of three to six points alone on its slide is tiles ("Name: text" gives a
  tile's title), numbered points are steps, more than seven lines or 110 words are split over slides of six, a table of more
  than eleven rows over slides of ten, **a table of figures (or a chart's own figures) is a live chart** (its figures a data
  set of the user's own, `PORTAL.shell.pages.make`, the chart by `LIVE.eng[k].chartOf`: one figure as columns, two to four
  side by side), a picture beside words takes a third; the first slide's single short line is its subtitle. **Every change
  is listed with its slide and is a switch** before the slides are made and afterwards (Changes in the strip): switched off,
  the slides it touched are made again from the file without it (the file is kept, `deck:<id>`). The same file always gives
  the same slides. A new rule is a line of `beautify` with a sentence in its change.
- **Turn its figures into a dashboard**: each table of figures of the file ticked becomes a dashboard of its own by the rules
  of piece 4 (`dkFigs`).
- Not for a viewer, not in a file (a file of the whole portal carries the presentations, `decks` in `fp-data`, to present).
  `tools/make-deck.py` writes a presentation file, a Markdown and an HTML file of the same deck; the walkthrough block "Writing a
  slide, and decks in" brings them in and checks each rule, Changes, the format ribbon (on My dashboard's texts), Present and the
  dashboards.

## The slides' own package

Since plan step D2 (the owner, 9 December 2026: "reprioritize D1 and D2, then remove the template concept so that the remaining
sessions do not test things that won't be applicable"; decision 201) **there is no slide template**: neither the settings file nor a
design theme names one, the build reads none (`engine/build/slides.py` and `draw.py` are deleted; the build writes `sl-data` as `{}`)
and nothing in the page reads one. Since plan step S9 every slide wears **the default design theme's Cover, Main and Closing**
(`applyTheme` in `shell/` writes them into `sl-data`: `theme`, `ends`, `up`), made from scratch on **the house's own**
(`themes/house.json` "slides", `PORTAL.theme.slides`), which stand while the default is Standard; a cover or a closing slide may be
**a presentation file of the theme's own** (its first slide, see "Design themes": `up` in `sl-data`). `assets/template/DTC_Template.pptx`
stays as the owner's file: nothing in the build reads it; the walkthrough uploads it as a cover.

The house Main's areas are the ones the owner marked on the content slide of that file (a slide of 10 x 5.625 in, 16:9), all 9.0 in
wide starting 0.5 in from the left:

| Area | Top | Height | Holds |
|---|---|---|---|
| Title | 0.45 in | 0.37 in | the page title |
| Subtitle | 0.92 in | 0.24 in | the subtitle if there is one; otherwise it may be taken by a long title or by a tall main area |
| Main | 1.28 in | 3.77 in (to 5.05 in) | the page's content |

**Nothing may be drawn outside these areas, ever.** The subtitle area is the only flexible one. The Main also places the page number
(bottom left, the cover being page 1: `cover: 1` on its number) and a logo box (bottom right), empty in the house's own (no company's logo stands in by itself since round step R1) and holding
a theme's own logo once it is given one. A theme's Main places, sizes and formats them as it likes, and its page number reads as it says (3, "3 of 8", "Page 3",
from where it starts, the cover counting or not: `numOf` on screen, the presentation format's own field with its words and the presentation's
`firstSlideNum` in the file).

`present/` takes its frame from the default theme's Main (`PORTAL.canvas.frameOf` on `sl-data`'s `theme`; the house's Main while the
default is Standard): the title, subtitle
and content areas, the page number and what the Main draws around a page (its logo box, `plan.objs`), drawn by the canvas's renderer
under the page (`.pz-cv`, `cvDeco`) and drawn again when the ground changes; the title's and subtitle's colours are the Main's (the
brand's strong shade, the house face's quiet text; the dark theme writes the title in the worn theme's brand, `--pz-tdk`, and a dark
ground turns them white). A downloaded presentation opens
with the house's own cover and ends with its closing slide (`cvSpecial`: the title asked for, the company's name, the presenter and the
date; a closing slide with no picture of its own takes a dark ground), or with the default theme's own (designed: `ends`; a file of
its own: `up`). The presentation file is **always the portal's own package** (`PORTAL.deckfile.pkg` in `deckfile.js`: one master, the layouts
"Main" and "Blank", a theme of the design theme's colours and the house theme's two typefaces, the house's cover and closing as
the presentation format's own shapes; a file of the theme's own grafted onto it, `PORTAL.brand.graft`, and patched where it was changed,
`PORTAL.deckfile.patch`), and every shape of a slide takes its id from one counter (`PORTAL.deckfile.ids`, shared with `PORTAL.deckfile.draw`), so
the theme's decoration and a dense page never meet. `tools/check-deckfile.mjs` (run by `tests/test_deckfile.py`, and by `tools/check-start.js`
on a file the browser wrote) checks a deck for what makes a presentation program ask to repair a file and renders it with LibreOffice: one page a
slide. **The owner opens one such file in a presentation program once** (a presentation program is stricter than LibreOffice; it cannot be done here).

**No font comes from a file** (the owner, 9 December 2026, items o and p): **a slide's title and subtitle are written in the house
theme's title font** (or, since plan step S9, the heading typeface the default theme's Look chooses, decision 3, and its body
typeface for the rest: `F.fonts`, the house's standing in where a device lacks them) (Madav Display; `.pz-head` takes `--font-title`, `TFONT` measures it) **and everything else on a slide in its
reading font** (Source Serif 4; the stage's `FONT`), both carried in the page so every device has them (`fontSet` in `present/`).
The presentation file names the same families explicitly (the title's and subtitle's text box, `TFAM`; the page number, `RFAM`). The show
offers no choice of font. A cover or a closing slide that is a file of the theme's own is drawn as its file draws it, its fonts
included. `tests/templates/` holds decks of others (LibreOffice's own) and the files made for the tests, with the build's former
drawings of them (`golden/`); `tests/test_brand.py` and the walkthrough blocks "A cover uploaded becomes editable" and "More forms on a
cover" read them. **Never write a slide's file name, number or a shape's name into a rule**; after changing a rule of the reader, take
each of those files in as a cover and render a deck. `.pz-back` is the dark backdrop of a window: never give that class to anything else.

The owner's decisions for slides, on screen and in the exported file:
- A page is always one slide: its content is scaled down to fit the main area, never split.
- Every slide looks the same within the main area: the content starts at its left edge and spans its full width; when it
  nearly fills the area it is stretched to the bottom edge, and when there is little of it, it is centred instead.
  A page with no subtitle starts at the subtitle line and uses that area too (the owner's rule: the subtitle is optional).
- A title too long for its line shrinks when there is a subtitle; with no subtitle it may take two lines over both areas (since step FX27 the canvas's one rule, `headFit`).
- The exported deck is the theme's cover (title, presenter and date asked at export), one content slide per page
  (title and subtitle as text in the house theme's title font; **the content as shapes and text that can be changed in a presentation program**, see below)
  and the theme's closing slide, always, in the portal's own package (the house's own unless the theme designs or uploads its own).
- **A page in a presentation program is editable, not a picture** (the owner: "Currently, it is downloading as an image. I want to download it as
  editable information... I can change boxes, text, everything, and circles in a presentation program"). `templates/deckfile.js` (`PORTAL.deckfile.draw`)
  reads the page as the browser has laid it out and writes it again as the presentation format's own shapes, in the same places and paint order: a
  tile is a rounded rectangle with its fill, outline and shadow; a pill, a button, a numbered circle or a table cell is one shape with
  its words inside; every other text is a text box with the page's font, size, weight, colour, alignment and line pitch; a drawing
  (SVG) becomes circles, boxes, lines and freeforms; photos and logos stay pictures, cut and rounded as on the page. It needs nothing
  from a view: **a new page is editable without any work**, so do not add export code to a view. Only what a presentation program has no shape for
  stays a small picture inside the slide: an animated drawing (the emblem), a drawing with filters or masks, and a part cut to a frame
  (the map's land). A line the page cuts short ("Enterprise Integratio…") is cut at the same place. If a page cannot be written as
  shapes for any reason, that page alone goes in as a picture and the message names it (`asPictures` in `present/`); the file is
  always produced. **The text is in the house theme's fonts (Madav Display, Source Serif 4): on a computer without them a presentation program
  shows another font and words may run a little wider.** After changing `deckfile.js`, export every page, open the file (LibreOffice renders it: `soffice --headless --convert-to
  pdf`) and compare each slide with the page.
- On screen only: the company's animated emblem top right, the same size on every slide, ending above the subtitle line (the owner chose
  a smaller emblem on every slide so that a page without a subtitle can use the subtitle area). Outside
  presentation mode the emblem is on the front page only: the owner removed the band on top of sub-pages (it repeated the
  title), so a page starts with its way back and its title. A logo bottom right, in the Main's logo box, is the design
  theme's own (the sample content's theme brings the test case's, `assets/template/`); the house's own Main shows none.
- Pages wear the house theme's fonts (its reading font, its title font for titles); a slide's title and subtitle are always the
  house theme's title font, never a file's.
- A slide is never enlarged beyond its optimal size, and a page with little on it is not stretched: it stands in the middle
  of the area (`WMIN` and `LOOSE` in `present/`).
- **A slide's own logo and a live object in a presentation file (step N13)** (the owner's observation 83: "a still picture of its
  first frame in a presentation file"; decision 1139): `objects` in `deckfile.js` writes a logo box of a slide from its own file
  (`src`) where it has one, else from the theme's by its place, fitted in its box as before. A live object (the kind `html`) is
  written as the presentation format's own picture at its place and size: the still picture the canvas makes of it
  (`PORTAL.canvas.htmlStill`, or `o.still(q)` where the caller gives one), drawn once by the page (`picBytes`); a presentation file
  runs nothing, so none of the object's text is written. Where no still picture can be made, `html` is said among what was left
  out. Fixture in `tools/check-deckfile.mjs`.
- **A filtered table in a presentation file (step N15a)** (the owner's observation 84, chosen: "a presentation file and the PDF hold
  the rows the filter shows"): the presentation writer reads the table as it shows, `PORTAL.canvas.tview(table)` (the canvas's one rule
  of rows shown, `tshow`, over the filters kept): the header row, the rows its filters show and the total row, the total adding up the
  rows shown and the bands following them; each row at the height the slide drew it (`o.rows(q)` measured by the row's place in the
  table, `of`; a row left out is drawn hidden there), a shrunk cell's size likewise (`o.fits`). What a reader filtered for the moment
  is never written: a file holds what is kept. Fixture in `tools/check-deckfile.mjs`.
- **A table's formats in a presentation file (step N15b)** (the owner's observation 84): each cell is written as it shows
  (`PORTAL.canvas.tsay`): a date in its way, a short figure, a figure in brackets and a column's own currency as plain words; a figure
  below zero in red is its run's colour (the theme's `bad`); a cell a rule lights (above, below, between, words, top or bottom, the
  values met twice) is its cell's fill (`tlook`); an arrow or a dot by value is a character (▲ ▼ ▶ ●) in its colour before the words; a
  small line or bars of the row's figures have no twin in a presentation program's table and are left out (as data bars). Fixture in
  `tools/check-deckfile.mjs`.
- **A hidden slide in a presentation file (plan step U15d; the owner, 14 December 2026, observation 133: "Show this icon with an eye icon even on the previous screen. That way, the user can hide and unhide tiles without going to change mode. Also, bring this icon even on the home page, where, by clicking on that, the user should be able to hide and unhide the presentation or dashboard tiles on the home page... Also, once you go inside the slides or presentation window, the same button where the user can quickly hide and unhide tiles on the screen"; chosen: "One icon, one list", "Its own step after U15c")**: a slide of one's own hidden by its eye stays in the presentation file, written whole, its `<p:sld>` marked `show="0"` as a presentation program marks a hidden slide (`add` in `present/export.js`, asking `PORTAL.shell.decks.hidden(key)`); `deckfile.js` is unchanged.

- **A slide with motion in the presentation file (plan step L1; decision 1522)**. The section's standing rule: "a presentation file takes the nearest twin or the finished state and says so." The file writer decides nothing itself: `PORTAL.deckfile.objects(list, o)` hands a list that holds a thing with motion or a controller to the motion engine's twin (`PORTAL.motion.twin(list, { palette, lists })`) and writes what comes back: every follower in its finished state (its place, its size about its middle, its turn, its opacity, its colour, its text size, the figure in its words at its number, a live chart at its last month and lit member), every controller as plain shapes and words at its end with its name and value ("Month: Mar"); no timing is written for it. What the twin says goes back as `moved`, and the export (`present/export.js`) says it once a slide with the pictures and the clicks: "On <slide>, what moves stands in its finished state." (`moves`). The slide drawn for the file (`views/lib/slide.js`, `scene` with `file`) is drawn from the same twin, so a chart read from the drawing and the shapes written agree. `tools/check-deckfile.mjs` (2g) writes such a slide in Node and reads the finished state back.
- **A slide with recipes in the presentation file (plan step L2; decision 1539)**. Mock section 7: "click recipes become the format's
  own triggers". `objects` asks `PORTAL.recipes.twin`: a recipe on a click the format has (grows, turns, a shape's colour, fades out,
  shows or hides another thing) is the format's own trigger on the thing clicked (Grow/Shrink, Spin, Fill Color, a Fade out, another
  thing's entrance or exit), in the same interactive sequence as S14c's own first click on it; every other recipe stands finished; the
  download says "recipes on a click are the file's own triggers" (`recs`) and "what moves stands in its finished state";
  `tools/check-deckfile.mjs` 2h.

## A presentation's own sections in its files (plan step NF4)
- **The owner (15 December 2026, observation 150; the brief)**: "A presentation file: write the sections as the format's own sections
  (the file's section list) … a file brought in with sections keeps them."
- **Written (decision 1601)**: `PORTAL.deckfile.sections(runs)` writes the format's own list of sections, the presentation part's
  extension (`p14:sectionLst`), every slide of the file in exactly one: the cover in the first, the closing in the last, a slide's
  further slides (a slide per step) in its own, slides before the first section in a first section named after the presentation; none
  when no slide stands in a section. `present/export.js` asks `PORTAL.shell.decks.sec(key)` for each page. `tools/check-deckfile.mjs`
  (2m) writes one and reads it back; its package check says a slide in no section, in two, or a section with no name.
- **Read (decision 1602)**: `templates/deckin.js` reads a file's list of sections (each slide keeps its section's name); "Make it
  beautiful" makes the presentation's sections from it, a section where the name changes.
- **A slide with looks in the presentation file (plan step L3; decision 1640)**. Mock section 3: "In a presentation file each look
  becomes a slide with the format's own morph transition." `ownSlide` (`present/export.js`) asks `PORTAL.looks.frames`: a slide a look, in
  the looks' order; with a slide per step (as asked when downloading), each step a slide in the look it shows. The first comes in with the
  slide's own transition; every other with the presentation format's own morph (`lookMorph`: by object, in the looks' time, inside the
  format's alternate content, so a presentation program that does not know it fades instead). The things carry the same name from slide
  to slide ("!!" and the thing's id: the format's way of saying two shapes are the same thing), so each moves, grows, turns and changes
  colour to its next look. The page numbers count the slides added (`framesOf`). The download says "On <slide>, each look is a slide of
  its own, with the file's morph transition between them." The writer decides nothing of the in-between itself.
- **A slide with living blocks in the presentation file (plan step L4; decision 1652)**. The brief: "A presentation file: the nearest
  twin (the finished state: the last month's ranking, the full gauge, the timeline to today), said in the download's words."
  `objects` asks `PORTAL.blocks.twin` with each block's figures as they are now (`PORTAL.canvas.blkFigs`) and decides nothing itself:
  a block is written as plain shapes and words a presentation program can edit, in its finished state, in its group and its steps.
  What the format has no plain twin for is written as its nearest: the gauge as a bar filled to its share, the flow without its
  bands, the map without its land; a word's box is as wide as its letters are estimated. What is said goes back with what moves
  (`moved`), so the download says "what moves stands in its finished state" once a slide.
- **L5's blocks in the presentation file (plan step L5; decision 1667)**. `PORTAL.blocks.twin` writes L5's six as L4's: plain shapes and words in their finished state, ids of their own, in the block's group and steps; a wheel's stages as ellipses (its ring is decoration and left out), a funnel's bands and a thermometer as rectangles, a tree's boxes and its lines as rectangles, rings as bars filled to their share (as the gauge), the icons of icons that fill as the canvas's own icon kind, each filled or not (an editable drawing in a presentation program).
- **The full gallery and an action button in a presentation file (plan step SH1; decisions 1902, 1909 and 1911)**. The owner (observation 172): the rest of a presentation program's gallery, "All of it", each "with the features like [presentation program] shapes". The writer needed nothing new for the shapes: `objects` writes any shape as `a:prstGeom` by its kind with its adjustments by their names (`geom(q, f, q.p, q.av)`), so each of the 141 kinds that joined the gallery is the presentation format's own preset in the file, with what an adjust handle set, never a picture and never a free form; its lighter and darker parts are the preset's own. Reading a file, a flowchart's process, alternate process, terminator and decision are kinds of the gallery now and are read as themselves (they were read as a rectangle, a rounded rectangle and a diamond: `OWN_FORMS` in `templates/brand.js`), so a flowchart written back keeps what its boxes mean. A click that goes along the presentation (`on.go` "rel") is written on the thing as the format's own jump, `a:hlinkClick` with no relation and the action `ppaction://hlinkshowjump?jump=` nextslide, previousslide, firstslide, lastslide or lastslideviewed; an action button is therefore the format's own action button with its action. Reading an action back from a file is not built for any click. `tools/check-deckfile.mjs` 2f-2 (every one of the 141 by its name, in order; adjustments by their names) and the deck with clicks (the jump).
- **A living block's design options in a presentation file (plan step LO1; decision 1873)**. The owner (15 December 2026, observation 163), asked what a presentation file keeps of pictures, notes and the ghost: "Keep all three, editable". The presentation program shows a block as a still, so the file holds its finished state, asked of the blocks' own twin (`PORTAL.blocks.twin`, as since L4; `deckfile.js` hands it the theme's palette and decides nothing itself): every mark as a plain shape or words, in the colours the options give (a member's own colour, the palette's, a rule's good and bad written out), an outline as a line with no fill, the block's ground as a shape behind; **a member's picture kept in the file as a picture** (the canvas's own kind `pic`), an icon as the canvas's own icon; **each note as its box and its words, and the stamp as its frame and its word turned as on the slide, all of them things that can be edited**; **the period before as its faint shapes behind**. What a still cannot hold is left out and nothing stands in its place: the entrance (no curtain, no question, the block stands in), the hand-drawn unsteadiness (the shapes are plain), the pause, the order of its parts. A picture that is a web address is drawn where the app can reach it and is not written to the file. The download's words still say that living blocks stand in their finished state.

## Notes pages, and Trail and Build up in a presentation file (plan step ST4)
- **The owner (observation 174)**: a note per step for the presenter, "joins the slide's notes in a file". Before this step a presentation file held no notes at all; now a slide with notes of its own or a step with a note gets the format's own notes page.
- **Pure rules** (`templates/deckfile.js`): `notesText(slide, steps, at)` the words: the slide's notes, then "Step n · name: note" for each step with a note, in order; with `at` (a slide per step, as many slides as steps) that step's note alone. `notesMaster()` one notes master with its colour map and a theme of its own (`ppt/theme/theme2.xml`, a copy of the slide's); `notesPage(text, slide)` a page with the slide's picture and the body a paragraph a line, joined to its slide and the master. `present/export.js` writes them as it adds each slide (its relationship, the content types, the master's place in `presentation.xml`).
- **Trail and Build up**: a slide per step shows each step as it stands (a faint thing at 30 per cent of its own opacity); a slide written whole brings a thing that says no entrance of its own in with the format's own fade on its first step's click, so what comes next is not there yet; Trail's faintness on later clicks is not written (said in the plan's limits).
- **Checks**: `tools/check-steps4.mjs` (the text, the page, the master); the walkthrough block "Before and after the step" (a file downloaded: one notes page, its words in order, the master, the content type, `p:notesMasterIdLst`).

## A step's part and a spotlight step in a presentation file (plan steps ST2 and ST7)
- **A slide per step**: a live chart is drawn as the step shows it (its marks lit and faint); a spotlight step lays a free form over the slide, black at 72 per cent with the step's stop cut out (`PORTAL.spotlight.hole`, the even-odd rule). Written whole, neither: the download says "the parts a step points at are lit only in a slide per step" and "the spotlight's light is laid only in a slide per step". A timeline's new order (plan step ST3) is the strip's order, written as before.
## Shapes by rule, the hand-drawn look and glass in a presentation file (plan step SH6)
The owner (15 December 2026, observation 172), the mock's words for what a file keeps: "Where the dials land on a form the presentation format has (a hexagon, a 5-point star), that preset with its own adjust value; anything else an editable freeform"; a blob "An editable freeform, standing still"; the hand-drawn look "The wobbly outline as an editable freeform"; glass "A half-clear fill and the format's own glow. The frost has no twin: in a file the glass is clear, and the download says so"; observation 235, hatched: "in a presentation file the format's own pattern fill".
- **A shape by rule**: the writer asks `PORTAL.canvas.own.file(q, free)` and decides nothing itself: `{ p, av }` where the dials' outline equals a preset's own (compared point by point with the preset as the canvas draws it: a triangle, a diamond, a pentagon, a heptagon, a hexagon when twisted flat, a star of 4, 5, 6, 7, 8, 10, 12, 16, 24 or 32 points with its depth as `adj`), else a custom geometry of the rule's free form. A shape a line is joined to, and a hand-drawn one, is always the freeform, and a freeform written so carries **the shape's own connection sites in the canvas's order** (guides `sxN`, `syN`), so a connector holds on at the same place.
- **The hand-drawn look**: the filled outline as a freeform moved by `PORTAL.canvas.hand` (the same amounts; not line for line the screen's); the line keeps its width and colour.
- **Hatched** is written as the format's `pattFill` (already built); **glass** as its half-clear fill and the format's glow; the frost is not written and the export says once a slide "On <slide>, glass is clear: its frost is not kept in a file." (`objects` answers `frost`, `present/export.js` says it).
- **A breath** has no twin: the motion engine's twin writes the form at rest and says a thing that moves stands in its finished state.

## Madav's own shapes in a presentation file (plan step SH3)
Each of the thirty-nine is written as an editable freeform (the canvas's `own.file`: none equals a preset, the duplicates were left out) with its own connection sites and its words; a spiral as an open path; never a picture.

## Shapes with depth and symbols for work in a presentation file (plan step SH10)
The owner (observation 172): "in a file flat editable shapes"; the shapes session's review: "a depth shape in a file is ONE editable
shape, not a group ... how the format's own cube and bevel are defined". Each of the nineteen is one editable freeform with its own
connection sites and its words; a depth shape's front is one path and each face a path of its own whose fill is the format's own shade
(`lighten`, `lightenLess`, `darken`, `darkenLess`: `freePaths` reads `fs`), never a group, never a picture. Read back (`RP.outline` in
`brand.js`) a path with such a fill keeps its tag and is drawn with the same shades. Limit, said: with a gradient or a picture fill, a
presentation program lays its shade over the shape's own fill, so in the file the faces are that fill lighter or darker, not its main
colour (one shape is kept, as the review asks first).

## Shapes that know a figure or their words in a presentation file (plan step SH7)
The mock's idea 5: "In a file: two freeforms (the shape and its filled part) at the figure as it is that day, the figure as words": the
shape written pale (its fill at a quarter) with the figure as its words when it has none, and its filled part the canvas's own merge of
its outline with the lower share of its box (`merge` "overlap"), a freeform in its colour turned with it. Idea 6: "The format's own shapes
with its own 'resize the shape to fit its text'": a label that fits its words is written with `wrap="none"` and `spAutoFit`. Idea 7: "The
format's own callout with its tail where it points": the callout's adjust values as they stand; in the file the tail no longer follows.

## A recorded pace and a chart's months in a presentation file (plan steps ST8, ST5, ST9; decisions 3766, 3771, 3777)
- **A recorded pace is the format's own rehearsed timings**: written whole, a strip with `rp` writes its steps' entrances as one group that starts with the slide (`onBegin`), each step's inner group at its time (`PORTAL.stepTime.delays`, summed), its first effect `afterEffect`; the slide's transition carries `advTm` (`advOn` in `present/export.js`: `stepTime.adv`; a slide per step: that step's seconds). A chart's months stand in the file as the last month (every month), written whole or a slide per step: a step's view is not put on a file's charts (as Y6's). A step that waits is an ordinary next step.

## A story that forks and steps with a condition in a presentation file (plan steps FX3, FX4, FX6; decision 3877)
- **The steps that hold on the day of the download**: `present/export.js` writes a slide of one's own from `PORTAL.forks.held` (`heldOf`: a skipped step, a choice or a jump to it and a thing only in it left out); the slides a slide per step counts and its notes too. With a slide per step a step that offers choices carries a button a choice, the format's own link (`hlinksldjump`) to its step's slide (`zfk-<step>` read by the slide's `link`); written whole, its steps follow one another and the file's sentence says so. A wired controller stands at the values the editing screen kept (the mock's "The values shown").
## A code to the live version, the scroll in a file (plan rows F11 and ST6; group FR-G, decisions 4064, 4066 to 4068)
The owner (observation 163): "A code to the live version" (on every still of a file or printout). Plan row F11: "A code to the live version on every still (file, PDF, print)". ST6: "an HTML download yes, a presentation file no".
- **Every slide of a presentation file** with a live address (`PORTAL.liveCode(id)`) carries a picture of the code (`PORTAL.livecode.png`, scale 4, stored rows) 0.7 in square in its first free corner (step FX27, below), named "The live version", its description the address, and the format's own link (`hlinkClick`, an external relationship) to the same address; written at `add` (`liveIn`), the one place every slide passes; the cover and the closing carry none unless a slide had no free corner. The core row `livecode` off on the slide's surface: none.
- **A strip told by scrolling** is written as before (the steps follow clicks); the notes of what was left say so ("the steps follow the scroll only where it is read in the app or its downloaded page").
## One endless canvas in the file (plan step AL7b; decisions 4370 to 4380)
The owner (observation 176): "It should leave the slide", "A7 one endless canvas (the deck as a map of places the show flies between)". Plan row AL7: "in a file the places as slides with morph".
- **When**: a presentation file is written with the map on (`mpFileOn(ids)` in `present/map.js`: `map` on the presentation's own look, else the show's) and two places at least; the core row `places` switched off keeps what was made (observation 333): a presentation whose map was on writes its map. Without the map nothing changes.
- **The places** are `PORTAL.camera.map`'s, the show's own plane (the slides that are no cover or closing, NF4's sections as districts), in inches at the slide's size.
- **Held, then written in order**: `add` holds every place's slides until all are written (`present/export.js`, `mapOut`), so nothing before a place moves; a page's number counts the held slides (`planned`).
- **One name a thing**: every top-level shape of a place is named "!!m<place>-…" by the pure rule `PORTAL.deckfile.mapNames(xml, tag)`; a slide of one's own names its things "!!m<place>-<id>" before they are written (`mpName`), so the same thing carries the same name on its slides, its neighbours' and the whole map, and the format's morph moves it.
- **The neighbours**: each place's slide carries the slide before (its last) and after (its first) behind its own shapes, copied at the difference of the two places' boxes by the pure rule `PORTAL.deckfile.beside(xml, rels, others)`: moved by their top-level offset, ids renumbered after the slide's own (a joined line's ends with them), a picture's or link's relationship copied under a new id (the media shared by name), a placeholder a plain shape; a page number and the live code not copied; a neighbour that would lie outside -30 to 60 inches is left out.
- **The transition**: a place's first slide comes in with the format's morph (`lookMorph`, the camera's 0.8 s), its own transition taken off (`mapUntr`); its further slides (a slide per step, look or stop) keep theirs.
- **The whole map**: one slide more after the last place, before the closing: its title "The whole map" (the layout's title), every place on a box of its slide's ground with its district's name over it, a slide of one's own as its things scaled into its box (`PORTAL.canvas.scaleObj` and its look's sizes in proportion; a live chart drawn at that scale), a page as one picture of its content and its title; it comes in with morph. It is counted in the pages (`extra`) and in the last section of the sections' list.
- **Said**: the Download window's note "One endless canvas: each slide carries its neighbours on the map, and a last slide shows the whole map, with the file's morph between them."
- **Checks**: `tools/check-deckfile.mjs` 2r (the two pure rules and a deck of two places and the whole map, LibreOffice one page a slide); the walkthrough block "AL7b".
- **Not built**: a page's own shapes paired with its picture on the whole map (it fades into it); a page's shapes scaled.

## A ground's gradient in a presentation file (step TH-D, 22 December 2026; observation 471; decision 5497)
- **A real gradient, never a picture**: a page's or a slide's own gradient (`ground.pic.g`, `docs/reference/canvas.md`) is written as the slide's own background by one rule, `PORTAL.deckfile.groundGrad(g, palette)`: `<p:bg><p:bgPr><a:gradFill>` with its stops in their places at their transparency, `<a:lin>` at its angle (as a fill's: 0 from left to right, 90 downwards, none said: downwards) or `<a:path path="circle">` from the middle for Radial; "" where it is none.
- **Who asks it**: the package's content slide for the theme's main page (`pkg`, `bg(c, g)`), a cover or a closing written from its canvas (`end`: before its colour; a closing with a gradient is not "plain", so the deck's dark ground does not take its place), and the export for a content slide and a slide of one's own (`planPic` in `templates/present/export.js`: `{ bg, rel: "" }`, laid by `withPic` as a picture's background is).
- **A deck brought in reads what it read**: no reader is changed by this step.
- **Checks**: `tools/check-deckfile.mjs` (a deck whose main page and cover hold a gradient: every part, the fills as written); the walk block "TH-D" (a file downloaded from the app, read back and checked by the same tool).

## A logo that moves is a still picture in a file (step TH-E, 22 December 2026; observation 468; decisions 5545 to 5547)
- **The still shows the finished logo, never an empty first moment.** One rule, `PORTAL.logoStill` (`templates/logostill.js`): `moves(src)`
  says whether a picture moves by itself; `still(src)` gives its finished moment as a PNG: of one that plays once its end (unless the end is
  blank), of one that repeats the last of its fullest moments, twelve looked at over one round (a GIF, PNG or WebP: 24 frames at most). How
  full a moment is counts what is there and how far it is from the first moment's ground, so a logo that fills its box is not taken for
  an empty one. A drawing's moment is set in its own text (`standAt`: its CSS animations paused there, its own begun that long ago, one that
  has ended holding its last value).
- **Who asks it**: the export's `picBytes`, for a logo box alone (`picture(src, logo)` of `deckfile.js` says so); a picture of a slide is
  written as before. The PDF report's text goes through `stand`.
- **The download says so** once: "An animated logo is a still picture in this file: it shows the finished logo." (`stoodSaid`), as words of
  their own beside what else is said, in the three languages; the logo rows say it before, on hover.
- **Limit**: a browser with no frame decoder gives a GIF's, PNG's or WebP's own first picture; a drawing needs none.
- **Checks**: the walk block "TH-E" (six kinds read back from a downloaded file, each whole).

## The code to the live version covers nothing; a slide brought in keeps its own name (step FX27, 24 December 2026; decisions 5889, 5893)
- **The deep dive's fault 3**: "on every content slide 'BRENVO' reads 'BREN' and the code". The code stood in the foot's right corner whatever was there.
- **One rule, `PORTAL.livecode.corner(boxes, W, H, z, m)`** (pure): the first free corner of the foot's right, the foot's left, the top's right, the top's left; a thing as
  large as the slide is its ground; null where none is free. The boxes are the slide's own as written, turned things by the box round them, and what its layout
  and its master draw under it (`boxesIn` in `present/export.js`). A title's box counts in its whole width.
- **A slide with no free corner goes without**; then, and only then, the cover and the closing carry the code in a free corner of theirs, leading to the first slide (`liveEnds`).
- **A slide brought in is named by the words of its title** (`titleSaid` in `templates/brand.js`: the slide's own title placeholder; `design` in `canvas/files.js` hands it on),
  never by its largest text, as before; with no title of its own it stands unnamed and is called by its place ("Slide 4").
- **Checks**: `tools/check-livecode.mjs`, `tools/check-canvas.mjs`, the walk's block "FX27".

## When a thing appears, in a presentation file (step PS1, 24 December 2026)
- **One slide, the format's own clicks**: each press is a click of the main sequence, what comes after the one before is After previous, what comes first by itself starts
  with the slide, a point is its paragraph (`p:pRg`, `build="p"`). The strip that is never drawn is not written (`stepsHid`). "A slide a step" is for a strip that shows alone.
- **Numbers**: the file's own field, `firstSlideNum` so that the first slide says what the strip says; a counted cover carries its own (`coverNum`).
- `node tools/check-appears.mjs` 6; the point P27 reads the file's fields.
- **The footer's day is the format's own date field** (`<a:fld type="datetime3">`, a run marked `dt` by the canvas; step PS1, decision 5942), in the language of the app when it was written; a day typed is plain words.

## Open your own presentation as it is (step OP1, first part, 24 December 2026; decisions 5970 to 5979)
- **"The way in is built whole: a person's own presentation must open here as it was, or he never starts"** (`docs/briefs/dive/done.md`, point 9; the points P5 to P10 of `tests/points.json`).
  What a file can hold and what each becomes here: `docs/briefs/OP1-table.md`, a row a thing.
- **One reading, `PORTAL.deckRead`** (`templates/deckread.js`, in `#shell-deckin`, asked through `PORTAL.late`; never in a downloaded file): `read(bytes, name, { step })` gives
  `{ name, size, slides, parts, of, bad }`, a slide `{ screen, title, part, sec, hide, notes, trans, acts, left, at }`; it stands on the cover's reader (`PORTAL.brand.core.Reader`), whose
  questions (`formMore`, `photoMore`, `fillMore`, `lineMore`, `seeMore`, `cellFill`, `cellMore`, `runMore`, `laid`) it answers for a whole presentation, so a theme's cover and closing are read
  as before. `plain(rd)` gives the same slides as plain words and tables, for "Make it beautiful", "Turn its figures into a dashboard" and a template; `pictures(deck, rd)` their pictures. A new
  thing a file may bring is a branch there and of the canvas's `fromFile` or `design`, never code in a screen, and a row of the table.
- **A look the file only names**: the format's own built-in table styles are named in a file by an id and not written out; `TS_ID` says which family and which of the six colours an id
  means, and the ten families' looks are the app's own few rules (`styleOf`). The ids are the format's; no style's text stands in the code.
- **A file written with less than the format asks for** (no layout, no master, no theme, no size, parts named from the root) opens on a plain one of the app's own, laid beside the file's parts
  (`based`, `sizeOf`).
- **What is made of it is the canvas's**: `PORTAL.canvas.design(reading, size)` with a reading marked `whole` keeps each thing at its place in proportion, as the canvas's own kind: a paragraph's
  level, mark, numbering, indents and spaces (`lv`, `mk`, `pf`), a run's `u`, `s`, `sup`, `sub`, `hl`, `web`, a free form with its shades, a picture's cut, window, frame and transparency, a pattern, a
  picture fill, effects, a table with its style, borders, joined cells and row heights; it says what it could not (`lost`) and what is still to be made into a picture (`make`), which
  `PORTAL.pictures.take` makes. A text shape's words stand in the form's own room (`wb`), a file's colours stay on any ground (`ck`).
- **The window and what it says** (`templates/opendeck.js`, `PORTAL.deckOpen`): `win(src, into, fname)` with Open it as it is first and chosen; `left(rd)` the rows of what does not come along
  (`LEFT`, one table of sentences in three languages, each with its slides); `slides(rd, o)` makes them, four pictures at a time, with a progress line after a third of a second and Cancel;
  the browser's room is asked first (`space`, `why`) and said where it is not enough. `about(id)` is About this presentation. The shell keeps them (`dkTake`: the slides, their notes, how
  each comes in, the sections, the hidden ones; `src: 2` on the presentation; `deck:<id>` of the browser's records `{ asis, name, when, n, left }`, the list as keys, never sentences).
- **A presentation file by its name is always a presentation** (`PORTAL.deckIn.isDeck`): a damaged one, one locked with a password and one of the old format are said as what they are, never handed to
  the data's reader; a show, a template and a file with macros are the same format, and a macro is never read.
- **A slide's name**: the words of its title; with no title, the name the file gives the slide (`cSld name`), else "Slide 3". What the app writes says a slide's name there where the slide has no title
  (`templates/present/export.js`), so a presentation handed out and opened again has its names.
- **Limits**: one text holds 2,000 letters or 60 lines, what is beyond is said with its slide; a font the device lacks shows the nearest; tabs inside a line are spaces; a link inside a table's cell, comments, times, films and sounds are named and not brought; what the layout and
  the master draw is one picture behind the slide; a slide holds 240 things, what is beyond is drawn into its ground, said.
- **Checks**: `tools/check-opendeck.mjs` (`tests/test_opendeck.py`), on files made by hand by `tests/opendecks.py` (no company's file, ever); what the app writes of them is read back the same; the points P7 and P9
  pressed (`tests/points.json`); the walk's block "OP1".

### A file the app wrote, opened again (step OP1c, 26 December 2026; the point F428; decision 5985)
- **The code to the live version is a mark of the file, never a thing of the slide** (`codeOf` in `templates/deckread.js`): told by all the app wrote it with, its name (in a file of one map, its place's)
  and a link to the very address its description says; a picture that lacks any of it is a picture of the person's own. Read by no way in: as it is, Make it beautiful, a template, a slide's Upload.
- **What did not come along is told by its reason** (`told`): a shape the app has, only smaller than its smallest (0.05 inch), is said as that (`tiny`), "A drawing the app has no shape for" only where it is one.

### A file's entrances in the row Appears (step OP1c, 26 December 2026; the point P10; decisions 5986, 5987)
- **What good looks like, as it was agreed**: "The speaker's notes stand in Notes, each slide bears its own title as its name, sections and hidden slides are kept, and an entrance the app has plays in the show as Appears; one it has not is named in the list of what did not come along."
- **The rule is `PORTAL.deckAppears`** (`templates/deckappears.js`; values in, values out), asked once a slide by `told` of `deckread.js`, over what the cover's reader says of a file's movements (`PORTAL.brand.anim`); it
  writes the ordinary values of the row Appears (`ap`, `shows`, `se`, `pts`, a strip `by: "rows"`), never a second player.
- **A click is a press; what starts once the one before has ended is a step taken by itself**; what starts together is one step, each thing with its own wait. The way, its side and its length are the file's, a wait up to 10 seconds and a length up to 5 (what is cut is said); "Appear" is at once,
  letter by letter is Typewriter at the file's own pace, a hand of the clock over a shape is Draw.
- **A way the app has not plays as the nearest, and is named by what a person saw**: turning (Zoom), bouncing (Rise), stripes (Wipe), out of a shape (Zoom), round like a clock's hand (Fade), any other (the nearest one).
- **A list comes point by point** where each point has a press of its own; a line under a point comes with it, said; an order or a mix the app has not: the list comes in whole at the first of them, said; **a list of which some lines
  never move stands whole from the start, said: nothing ever waits that the file has standing there.**
- **A list has one way for all of its points, the first one's**: points that each come in their own way are said. Points that go again stay, and a thing that comes or goes a second time plays its first time: each said as that, never as an emphasis.
- **Movements a file wraps in the format's choice block are read** (`chosen`, `movesOf` in `deckread.js`): the first choice that holds any, else what stands for the others; a bounce at an entrance's end is said as the nearest one playing.
  **Whatever movement is passed over is counted and named, never silent**: the window says "Everything on its slides comes along" only where nothing was.
- **What goes, goes at its press**; one that goes by itself, or at a press in which nothing else comes while others follow, goes at the next press, said; one that stands from the start and goes later waits for a step taken by itself as
  the slide opens, said (it covers what the file covers until its press).
- **Limits**: a slide holds 60 steps, two of them for what goes; what comes in later stands from the start, said. An emphasis, a path and what a click on a thing starts are no entrances: named, not played. A movement of a thing the
  file does not hold moves nothing.
- **Checks**: `tests/templates/open/Comes.pptx` and `Again.pptx` (`comes` and `again` in `tests/opendecks.py`), a slide a rule; `tools/check-opendeck.mjs` "P10", the way back through the app's own writer too; the point P10 pressed in the show and in a downloaded page.

### A file's diagrams as their shapes (step OP1c, 26 December 2026; the point P5; decision 5988)
- **A diagram made by another program's own tool is read as the drawing the file keeps of it** (`drawn` in `templates/deckread.js`), one group of ordinary shapes at the diagram's place, before anything else asks what the frame holds (`members`), so a
  diagram in a group, "Make it beautiful" and an entrance meet shapes. It is said ("A diagram: it came in as shapes"): what made it, its own tool, does not come along.
- **Which drawing is a diagram's is what its own data names**; where it names none, the one drawing of a slide with one diagram. Two that cannot be told apart, a drawing that cannot be read or is empty, and a file without one: the
  diagram stays named ("A diagram left out"), never guessed and never drawn from its data.
- **A shape's words stand in it** where the drawing gives them the form's own room; in another place, or at another turn, they are a text of their own over it, in the same group. A form that only holds others is not brought.
- **Checks**: `tests/templates/open/Drawn.pptx` (`drawn` in `tests/opendecks.py`); `tools/check-opendeck.mjs` "P5"; the point P5 pressed, with a file of 100 slides.

### The title of a slide opened from a file (step OP1c, 26 December 2026; the point F330; decision 5989)
- **A file's title is a text of the slide, marked as its title (`hd`, kept by the canvas's cleaner on a slide's text alone)**; a layout gives it the title's place: its words, its look and its entrance stay its own, its words smaller only
  where they are higher than the place, and no empty title nor empty subtitle of the theme comes over it. Undo and the next layout begin where it stood first, as for any thing (`l0`).
- **A presentation opened before the mark** is known by its slide's name (`headWords().name`): the one text that says it. Two texts, or none, and nothing is taken for a title. A theme's title that says something stays the title.
- **Checks**: `tools/check-layouts.mjs` "F330" (every layout in every theme); the point F330 pressed.

### A damaged file (step OP1d, 26 December 2026; the point F719; decisions 6153 to 6155)
- **What can be read stands there, and what is damaged is named by slide**: a slide's own part, what it leads to, its layout, its master and theme, its notes, a picture, a chart, a diagram's drawing, the file's own list of its slides; cut off in the
  middle, broken inside, or not in the file. The keys `bad`, `torn`, `thing`, `tChart`, `tPic`, `tDia`, `tNotes`, `tLay`, `tList` of `LEFT`, first in the list, once a slide.
- **How a part is known to be damaged**: `PORTAL.brand.unzip(bytes, rest)` keeps in `torn` each part whose bytes, length or check sum are not what the file says of it; `parse` marks a text that does not close as it began (`open`). `rest` (`deckread.js`)
  unpacks such a part up to its first wrong sign, where the browser gives nothing. A damaged text is read on past the damage. Without `rest` (a cover, a closing slide, a workbook) such a file is refused in words, as before.
- **Never worse than before**: `best` reads a slide with a damaged part both ways, `parse(text)` (what cannot be a mark is passed over, as it always was) and `parse(text, 1)` (a broken mark mended: a name but one letter wrong is that mark, `MARKS`; a mark with
  a wrong sign in it keeps the values that can be read; a closing one closes the last of its name); the reading that holds more things and letters stands (`holds`). Words whose place is what is damaged get a plain one (`placed`).
- **A value stands between double or single quotes** (`attr`), as the format allows: a file with single ones is sound, and reads the same.
- **One thing never takes the others along**: a thing of a slide, of a group or of a layout that cannot be read is passed over by itself and named. A chart with damaged figures is not drawn with half of them.
- **A layout, a master or a theme of which nothing can be read** is the app's own plain one (`based`). A list of slides that is damaged: its slides are found by their names, those it still names first.
- **Limits**: a file whose end is missing has lost its list of parts and is refused in words.
- **Checks**: `tools/check-opendeck.mjs` "F719": `Torn.pptx`, a slide a kind of damage, and every part of `Usual.pptx` broken in turn: each slide that differs is named; one bit wrong early, in the middle and late, packed and not: the words that still stand unhurt stand on the slide; the point F719 pressed.

### Letters one by one in a presentation file (step OP1d, 26 December 2026; the point F724)
- **Typewriter lasts in the file as long as in the app**: `enterFx` shares its length among the letters of the text, or of the point, as the file says them (`lettersOf`); `deckappears.js` adds them up again (`takes`).

### A file's charts as live charts (step OP1, second part, 24 December 2026; the point P8; decisions 5980 to 5984)
- **What good looks like, as it was agreed**: "The slide "Sales by quarter" shows its chart with the file's own figures, in the file's colours, as a live chart: a press on it opens its cards, and its figures can be seen and changed. A kind the app has not is drawn as the nearest one and says so."
- **The rule is `PORTAL.deckCharts`** (`templates/deckcharts.js`; values in, values out). `plan(fig)`: from what the one reading gives of a chart (`as.fig`) the table its figures are kept as, the kinds of its columns, the form and what of it stands otherwise (`near`). One row of figures and several kinds in one chart, points, prices: a wide table, a column each. Several rows of one kind: a long table (a name, its row, its figure), so that they can be stacked; its columns are named by the file's axis titles, else Category, Series and Value. `kpi(plan, d)`: the chart's description over the record the app's one reader made of that table. `whole(plan, d)`: every row, name and figure is there as it was handed over; where it is not, no chart is drawn and the slide says "A chart".
- **Said by slide where the app draws another way** (`near`; the keys `c…` of `LEFT`, three languages): bars side by side (columns side by side, until C13), areas one behind the other, lines stacked on each other, prices without three of them, a surface, a ring of several rows, a pie with a second one, stacked columns beside a line, more than four rows of several kinds, points of several rows, points joined by a line, more than 300 points, a waterfall's sums, an axis title, a funnel in an order of its own, a map of names that are no countries the app knows (bars; a map of countries is the filled map of step CP2b, asked of the borders' own names; one name among them that is none is said before opening and stands with its figure in the line under the map, which is whole inside the tile on a slide, in the show and in a downloaded page: the map gives it the room), a radar of too few or too many names, more than 25 rows. Every figure of the file stands in the chart's figures all the same.
- **A chart that is not drawn is named with its slide and why, before the presentation opens** (`deckCharts.why`): its figures are not in the file, or one of them has 16 digits or more, which the app's reader keeps as words (so long a run of digits is an account or a serial number).
- **Colours**: a row's, a slice's or a column's own colour is kept by the member's name (`kpi.colors`; `namedInks` in `canvas/tabletools.js` lets a name of several words stay a key: `plain` dropped it). A colour the file leaves to its design is the design's accents in turn, as the format says it.
- **Where the charts come in**: Open it as it is, and a slide's own Upload by the same code (`figures` in `opendeck.js`, `bringNow` in `editor/files.js`): the slides are read first with a place kept for each chart, the source is made (`tbFigs`), then the places are filled (`tbFigsTo`).
- **Limits**: a chart stands on the app's own card with the app's type, not on the file's frame and ground; the sign of a currency in a chart's labels is not kept; the marks of a chart of prices are the app's rise and fall.
- **Checks**: `tools/check-opendeck.mjs` (42 charts of `Charts.pptx` and `Kinds.pptx`, each answer worked out from what `tests/opendecks.py` wrote); P8 pressed (`tests/points.json`); part 6 of the walk's block "OP1": sixteen charts with the same words, marks and colours in the app and in the downloaded page, before a press on a mark and after it.

## A dashboard's presentation file (step HD1 of the ten, 24 December 2026; decision 6009)
- **A slide for each page of each tab**, by the one rule the show and the print cut by (`PORTAL.dashfit.tour`; `docs/reference/present.md`, "Handed on"), so every tile is readable; until this step a dashboard was one slide, its other tabs left out. The cover carries the dashboard's name, the closing is the theme's.
  While the file is written the page that shows is asked of `XP` (`present/paging.js`), the live page is given back as it stood. A dashboard whose steps are written a slide a step does so as before.
- **Checks**: `tools/check-deckfile.mjs <file>` on the file the browser wrote, the walk's blocks "HD1 of the ten" and "Downloads that break".

## A drawing is cut at its own frame (step CP2b, decision 9939)
On the screen a drawing hides what reaches over its frame (a map drawn closer than the world); a presentation file's shapes are not cut by themselves, so the land of such a map covered the slide.
What reaches over the frame is cut as lines before it is written (`CUT`, `frameOf`, `cutSegs` in `templates/deckfile.js`): a filled shape closed along the frame, a line in the pieces that show, a
thing wholly outside left out. A drawing that lets its parts out (`overflow: visible`) is written whole. Checked by the walk's block "CP2b": no part of a map reaches beyond its tile.
