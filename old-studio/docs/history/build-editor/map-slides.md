# Map: how a slide is drawn and exported today, and what the "no slide template" decision touches

Read-only survey of branch `claude/charming-clarke-hi2dzl` (clean tree), 9 December 2026. Line numbers are those of this branch.
Input for observation 6, items bb and cc. In those items the design theme becomes three canvases (Cover, Main and Closing), and
two templates are deleted: a theme's own presentation program template, and the settings file's slide template (`"template"` in
`portal.config.json`). Cover and Closing can still be uploaded.

---

## 0. The short version

1. **One data block drives everything slide-shaped: `sl-data`.** The build writes it in `engine/build/slides.py` (`data()`, l. 703),
   reading the `.pptx` that `company.path("template")` names. In the page, `templates/shell.js` rewrites the block before the
   first page is drawn: `coUse` (l. 2664) lays a theme's own template and its own cover and closing over it, and `plUse`
   (l. 2693) lays the theme's slide plan over it as `frame.plan`. `templates/present.js` reads the block in `retake()` (l. 18)
   into `T` (the whole block) and `F` (`T.frame`). It reads it again whenever the `portal.brand` event fires.
2. **On the built page today the block is about 750 KB.** `parts` is 360 KB and `slides` is 234 KB, `logo` (with the logo file inside it) 20 KB,
   `screen` 20 KB, `back` 8.5 KB, `frame` 0.4 KB. Deleting the template removes most of this from every page and every snapshot.
3. **With no template, the page already half-works.** `slides.data()` returns `{}`, and `retake()` falls back to a hard-coded
   frame (see §2.1; the numbers are the DTC template's own areas). Even then:
   - no cover or closing slide shows on screen: `framed()` needs `T.screen`;
   - `exportDeck` refuses the presentation program outright (l. 2072: `if (!T.parts) return Promise.reject(new Error("the template is not in this copy"))`);
   - `PORTAL.brand.plan.apply` does nothing (`if (plEmpty(p) || !sl || !sl.frame) return sl;`, brand.js l. 1828), so a
     theme's slide plan never reaches the slides;
   - `docs/company-settings.md` already says so (l. 44): "No presenting frame, no [presentation program]".
   **Removing the template therefore needs two new things:** a presentation package of the portal's own (§6), and a source for
   the frame, cover and closing that is not a template: the theme's three canvases, with the house theme's default Cover, Main
   and Closing as the Standard look.
4. **`templates/deckfile.js` (`PORTAL.deckfile.draw`) does not depend on any template.** It reads a page as the browser laid it out
   and writes DrawingML shapes. It stays as it is.
5. **Readers of `.pptx` that must stay** (§7):
   - `PORTAL.brand.unzip`;
   - `one`, `graft` and `sameSize`, with what they need: `order`, `chain`, `roles`, `spots`, `marks`, `plain`, `special`
     (the Reader with `preset`, tables, pictures and groups), `animOf`, `transOf` and `sizeOf`;
   - the presentation program reader of `deckin.js`, which needs only `unzip`.

   **Can go with the template:**
   - `read`, `three`, `found`, `frame`, `logo`, `back` and `pkg`;
   - `marked`, `places`, `held`, `titleOf` and `groundOf(z)`;
   - `coloursOf`, `stylesOf` and `derivedClean`;
   - `screen(z)`, `numOf` and `plFrame` in their template form;
   - in Python: `slides.py`, and `draw.py`, which only the tests use once `slides.py` is gone.
6. **New work that no current code does:**
   - turning an uploaded cover or closing slide into editable objects; today `special` gives SVG strings and text boxes for
     display, not values;
   - writing a canvas's objects back to a presentation file with the cover's animations kept. Today the slide XML is copied whole.
   - per-slide themes, which mean several frames in one show and several masters in one `.pptx`. Today `build()` makes one
     frame per presentation, and `exportDeck` uses one `T` for the whole deck.

---

## 1. What `sl-data` holds (the build: `engine/build/slides.py`, `engine/build/draw.py`)

### 1.1 `slides.data()` (l. 703), when a template is named

```
{ frame, logo, parts, slides, screen, template, found, back, colours, styles }
```

| Key | Made by | What it is | Read by |
|---|---|---|---|
| `frame` | `frame(z)` l. 292 | `w`, `h` (in), `footer` (the `ftr` placeholder's words: "©2026 Schneider Electric…"), `titleColor`, `font` (the template's; no longer applied), `ground` (`_ground`, the content slide's colour), `title`/`subtitle` `{x,y,w,h,pt,ph,al?,c?}`, `main {x,y,w,h}`. `ph` is the layout placeholder that the presentation program text box is written into (`type="title"`, `type="body" sz="quarter" idx="12"`, or `""` for a plain text box). | present.js everywhere (`F`); brand.js `plFrame`/`plApply`; shell.js theme screen (`PL.frameOf(builtSl)`) |
| `logo` | `logo(z)` l. 328 | The logo's place, found as the largest wordless picture or group that the template draws outside Main (less than 1/8 of the slide). `src` is a data URI of `company.path("logo")`. `None` when the template draws none. | present.js `build()` (`T.logo`), `frame()` (footer's top), `planLogo` (finds the template's logo drawing by its place); home.js l. 379 (band logo fallback); shell.js coUse |
| `parts` | `package(z)` l. 354 | The `.pptx` cut down to what cover, content and closing need: `[Content_Types].xml` (`@@SLIDE_TYPES@@`), `_rels/.rels`, `ppt/presentation.xml` (`<p:sldIdLst>@@SLIDE_IDS@@</p:sldIdLst>`, notes and handout lists and `extLst` stripped), `ppt/_rels/presentation.xml.rels` (`@@SLIDE_RELS@@`), the masters used (their `sldLayoutIdLst` cut), the layouts used, themes, media, `presProps`, `viewProps`, `tableStyles`. Pictures are `{b64}`; XML is kept byte for byte as text. | present.js `exportDeck` (copies every part, fills the markers, changes `sldSz` for a plan of another shape); `media()` (pictures for drawings); brand.js `numOf` (finds `sldNum` down the slide, layout and master chain) and `graft` |
| `slides` | `package` | `content: {xml, rels, dark}`. The content slide keeps only its `dt`/`ftr`/`sldNum` placeholders and loses its transition and timing. `@@SHAPES@@` goes before `</p:spTree>`. `dark` = `marks(z, CONTENT, 9001)`. `cover: {xml, rels}`: `_roles` puts `@@TITLE@@` and `@@BYLINE@@` into placeholders found by kind. `closing: {xml, rels, dark: marks(…,9501), plain}`. | `exportDeck`; brand.js `numOf`; `graft` (replaces `cover`/`closing`) |
| `screen` | `screen(z)` l. 619 → `draw.special` l. 1109 | `{cover, closing}`, each `{w, h (pt), ground: {color} or {part}, items: [{svg} or {text}, role?], plain: [forms drawn as a box]}`. On a cover the roles are `title` and `by`. | present.js `drawSpecial` (the cover or closing on screen, only in a downloaded HTML presentation), `S.present.thumb` (theme screen tiles) |
| `back` | `back(z)` l. 637 → `draw.behind` | What the template draws behind a page on its content slide (shapes of the layout and master, and words outside placeholders such as a legal line). The logo's own drawing is marked `role: "logo"`. | present.js `build()` (`parts.back`, `.pz-under`), `logoArt`, `S.present.under` |
| `template` | `data()` | The file's name. | Walkthrough; shell.js theme screen |
| `found` | `found(z)` l. 233 | `{cover, content, closing, of, marked}`: the numbers of the slides taken. | Theme screen ("which slide is which"); walkthrough `FOUND` |
| `colours` | `colours(z)` l. 656 | The theme's 6 accents, dk1/lt1/dk2/lt2. | brand.js `derivedClean` → theme screen accents (`#co-accents`), brand colour from accent1 |
| `styles` | `styles(z)` l. 669 | The title's and subtitle's `{pt,c,b,al,f}` down a presentation program's chain. | brand.js `plValues` (`derivedClean(sl).styles`), theme screen `#co-styles` |

### 1.2 How the template is read (the general rules: what goes with the template)

- `order` l. 72: the presentation's own order of slides. **Stays in JS:** `one()` uses it to take a file's first slide.
- `three` l. 198 and `found` l. 233: which slide is the cover, the content slide and the closing slide. Helpers: `_marked` l. 90
  (three plain boxes named Title, Subtitle and main), `_places` l. 113, `_title` l. 144 and `_held` l. 168 (areas taken from the
  layout's placeholders).
- `frame` l. 292, `logo` l. 328, `_spots` l. 240 (what the layout and master draw outside placeholders; a "mask" box of the
  ground's colour goes with what it covers), `_ground` l. 272, `_size` l. 267.
- `package` l. 354, `_roles` l. 564 (cover pattern), `marks` l. 518 (copies of the master's and layout's own shapes, theme
  colours written out, to dress on a dark ground), `plain` l. 507 (a slide with no background picture of its own), and `_chain` l. 489.
- `screen` l. 619 and `back` l. 637 → `draw.py`: `Reader` (l. 328) with `read`, `shape`, `text`, `run`, `levels`, `paint`,
  `outline`, `shadow`, `table`, `tstyle`, `edge`, `picture`, `group`, `ground`, `twin`, `by_line`, `curved`, and `lines`; plus
  `preset` l. 156, `adjusts` l. 64 and `pattern_marks` l. 300.
- `colours` l. 656 and `styles` l. 669.
- **Every one of these has a twin in `templates/brand.js`**, and CLAUDE.md says "change the two together". The twins are
  `order`, `marked`, `places`, `titleOf`, `held`, `three`, `found`, `spots`, `groundOf`, `frame`, `logo`, `back`, `pkg`,
  `roles`, `marks`, `plain`, `chain`, `Reader`/`special`, `preset`, `coloursOf`, `stylesOf`, and `read` l. 1571.

### 1.3 Who else in the build touches it

- `engine/build/portal.py`: `slides` is one of `SECTIONS` (l. 13, l. 16). `render()` writes its block. `other()` (the second
  company) re-reads `company.CONFIG`, so `tests/company/portal.config.json` → `tests/templates/Focus.pptx`.
- `engine/company.py`: `"template"` in the docstring (l. 13) and in `settings()` (l. 327). `path("template")` (l. 332).
- `engine/build/frontpage.py` `logo()` l. 36: a docstring that mentions the template. It reads `company.path("logo")`, not
  the template.
- `engine/build/fonts.py`: its docstring still calls Poppins "the slide template's font". Poppins stays as a Settings font
  choice; only the words change.
- Nothing else in `engine/` imports `slides` or `draw`. Tests import them (§5.4).

---

## 2. How a slide is drawn on screen (`templates/present.js`)

### 2.1 Reading the block: `retake()` l. 18, `fontSet()` l. 34

- `T = JSON.parse(#sl-data)`, and `F = T.frame` or this fallback:
  `{w:10,h:5.625, title:{x:.5,y:.444,w:9,h:.365,pt:22}, subtitle:{x:.5,y:.924,w:9,h:.238,pt:14}, main:{x:.5,y:1.276,w:9,h:3.77}}`.
  **These numbers are the DTC template's marked areas, typed into a script.** That breaks the "universal tool" rule. With no
  template they become the de facto Main layout, unless the house default Main canvas replaces them.
- `PX = 128` pixels to the inch; `SW`/`SH` is the stage size.
- Fonts: `TFAM`/`TFONT` is the house title font (Madav Display) and `RFAM`/`FONT` the reading font (Source Serif 4), both
  from `PORTAL.theme.fonts`. No font comes from a template.
- `retake` runs again on `document`'s `portal.brand` event, which `coUse` and `plUse` fire.

### 2.2 The frame of a content slide: `build()` l. 386, once per presentation

The `stage` (`.pz-stage`, `SW × SH`, scaled to the window by `placeStage()` l. 776) holds, in paint order:

| Part | Made from | Notes |
|---|---|---|
| `parts.back` (`.pz-under`) | 1. `PLN.pic`, the plan's ground picture (`.pz-plpic`, `picFill` l. 370). 2. `T.back.items` drawn by `slideOf` (the template's own drawing; its logo drawing is dropped where a logo file or a plan Logo area stands). 3. `PLN.band` (`.pz-plband`). 4. `planDrawn()` boxes (`.pz-plbox`, `boxCss`). 5. `PLN.shapes` via `shapeEl` (`q.z` puts a shape behind the template's drawing). | Does not move in a transition. |
| `parts.head` (`.pz-head`) holding `parts.title` (h1 `.pz-title`) and `parts.sub` (`.pz-sub`) | `F.title`/`F.subtitle` boxes, `F.titleColor`, `F.title.c` (`!important`), `.b`, `.al`, and the format ribbon's `fmtOf("title"/"subtitle")` through `boxCss`/`textCss` (l. 1257/1266) | Moves with the slide. A copy of it leaves with the old page (`headCopy`/`headOf`). |
| `parts.mark` (`.pz-mark`) | `fp-data.mark` (the animated emblem) in a shadow root; `MARK = 0.79` in, top right above the subtitle line | On screen only, never in a presentation program. Presenting stays as it is, so this stays. |
| `parts.foot` (`.pz-legal`) | `F.footer` + "Page N" (when the plan has no Page-number area). Top = `T.logo ? T.logo.y+T.logo.h-0.14 : F.h-0.35` | A legal line taken from the template's `ftr`. Without a template it has no source: in the new model it becomes a text object on the Main canvas. |
| `parts.num` (`.pz-num`) | `PLN.num` (plan Page-number area), `fmtOf("num")` | |
| `parts.logo` (`.pz-se`) | `LGSRC = PLN.logo.pick&&src`, else `T.logo.src`, else `PLN.logo.src`. Placed at `PLN.logo`, else at `T.logo`. Without a file, `logoArt(T, …)` moves the template's own logo drawing. | Without a template: a logo appears only where the Main canvas has a logo box. |
| `parts.logos` (`.pz-lgos`) | `PLN.logos` (logo areas after the first, `planDrawn`) | |

`frame(host)` l. 786 runs for every page shown:

- `host.style` with `groundCss()` (the ground's `--bg`, `--panel`).
- `plTiles(host)` l. 1505 applies the plan's tiles (`--rd-*` corner ladder `plCorner`, `--rd-pill`, `--ctl*`, and the tile's
  radius, shadow, border, padding and gap) and `mainCss(host)` (the ribbon's Main format), only under `:host([data-present])`.
  Tiles are found by `tilesOf` l. 1524, the build-steps rule, and marked `data-pl-tile`.
- `liftTiles(host)` l. 1374: with plan `boxes`, the last tiles leave the page flow and stand in the boxes (`liftPlace`).
- `place(id, host, F.title.w, 1)` → `plan()` l. 275 works out the title and subtitle and their sizes. The title shrinks, or
  takes two lines when there is no subtitle. With no subtitle, `tall` uses the subtitle area too. `fit()` l. 298 finds the
  narrowest width from `WMIN` 1200 to `WMAX` 3400 at which the page fits Main. `LOOSE` 0.88 centres a sparse page.
- The title, subtitle, page number (`pgN` counts a cover as page 1 when `T.slides.cover` is there) and footer text are written.

**What the frame needs from a theme, in the new model:** the Main canvas must give

- title and subtitle areas with their look (size, weight, alignment, colour, and the ribbon `fmt` values);
- the Main area;
- the ground (colour, gradient, picture);
- page-number and logo boxes;
- decoration objects (shapes, boxes, band, pictures, text such as a legal line);
- the tiles values.

Nearly all of this already exists as `F` plus `F.plan` (`plApply` in brand.js l. 1827). The difference is that today those
values are laid **over a template's frame**. Without a template the base must be the house default Main canvas.

### 2.3 Cover and closing on screen: `framed()` l. 136, `drawSpecial()` l. 750

- They are shown only when `S.set && S.cover && T.screen && auto && !solo`, that is in a **downloaded HTML presentation**
  (`data-pages` + `data-cover` on `<html>`, `portalHtml` in shell.js l. 1113). Inside the app, presenting never shows a
  cover. `slides0()` l. 138 puts `@cover` and `@closing` around the pages.
- `drawSpecial` builds `.pz-special.cover` or `.pz-special.closing[.plain]` from `T.screen.cover/closing` with
  `slideOf(box, d, title, by, parts)` l. 499:
  - the ground is a colour or a picture `part` (`media()` l. 455 reads `T.parts[part].b64`);
  - each item is an SVG piece or a text box (`textOf` l. 469 and `runOf` l. 462: runs with their template font, size,
    colour, weight, italic, spacing and shadow);
  - an item with an `sp` id goes into a `.pz-an` holder for animations;
  - `own()` l. 488 renames SVG ids so the same slide can stand twice.

  A cover whose drawing is missing shows the title alone (`.pz-covertitle.pz-bare`).
- `dressSpecial()` l. 733 and `dressUnder()` l. 729: on a dark ground of the show, colours below 4.5:1 turn white
  (`legible`), and pictures that dark get `.pz-white` (`tintOf`). This applies to a "plain" closing slide and to the
  template's `back` words.
- **Animations** (item y): `anPlay(box, d, o)` l. 536 plays `d.anim`, which `brand.js` `animOf` read from an uploaded cover
  or closing slide.
  - An effect targets `.pz-an[data-sp=<cNvPr id>]` and, optionally, a paragraph range `p` of `.pz-tx > p`.
  - Keyframes come from `anFrames` l. 627.
  - `next()`, `more()`, `finish()`, `seek()`, `resume()` and `start()` drive it from `step()` l. 339 and from a click on the slide.
  - `d.trans` (the file's own transition) feeds `trOf` for that slide.

  **To keep animations once a cover becomes editable objects, each object must keep its source `sp` id, and keep its
  paragraphs, unless an effect that targets it is dropped.**
- **Grounds** (`groundOf` l. 1202): the first swatch `["", "Template"]` in `GROUNDS` l. 1109 means "the frame's own ground".
  That is `F.ground`, when it is not white or when the plan sets it (`F.plan.pg`), and it is marked `own` so that presentation program
  leaves it to the template. In the new model it means "the theme's ground". The name "Template" in the options of the show
  would read wrongly.

### 2.4 The API the theme screen uses: `S.present` l. 2208

| Call | What it draws | Fate |
|---|---|---|
| `thumb(t, which, width, title, play)` | A cover or closing slide of `t.screen` scaled to a box, playing its animations with `replay()` | Becomes a thumbnail of a canvas (the strip on the left of the new screen). Keep the animation-play part. |
| `under(t, width, noLogo)` | A template's `back` | Goes with the template |
| `logoArt(t, w, h)` | A template's own logo drawing fitted to a box | Goes with the template |
| `shape(q, px, font)` → `shapeEl` | One theme shape (item w) | Stays: the seed of the canvas renderer for shapes |
| `page`, `open`, `look.*`, `deck`, `download`, `exportPage` | Unrelated to the template | Stay |

### 2.5 Seeds for one object renderer (screen) and one writer (presentation program)

These exist today and can be reused for canvas objects:

| Object | Screen | presentation program |
|---|---|---|
| Preset shape, line, arrow or elbow connector, text box, picture, icon (with words, fill or gradient of two, transparency, outline with width, dash and arrowheads, shadow, rotation, flips, groups) | `shapeEl` l. 1302, `shapeWords` l. 1342 (geometry from `brand.js` `plGeom` l. 1716, kinds `PL_SH_KINDS` l. 1685) | `shapeXml` l. 1457, `shText`, `shLn`, `shXfrm`, `shxShadow`; groups in `planShapes` l. 1471 |
| Title, subtitle, number with the ribbon format | `boxCss`, `textCss`, `textWords` | `textBox` l. 1956, `fillXml`, `lnXml`, `geomXml`, `shXml`, `bodyAttrs`, `fitXml`, `runAttrs`, `runKids`, `paraXml`, `paraAttrs`, `planNum` l. 2037 |
| Logo boxes | `.pz-plogo` | `planLogo` l. 2009, `planLogos` l. 1423 (`picBytes`, `fitIn`) |
| Boxes | `.pz-plbox` | `boxesXml` l. 1415 |
| Ground (colour or gradient) | `groundCss`/`groundApply` | `fileGround` l. 1884 |
| Ground picture | `picFill` | `planPic` l. 2049 / `withPic` |
| Transition | `moveSet`, keyframes | `fileMove` l. 1940 |
| Anything laid out as DOM | — | `PORTAL.deckfile.draw` (deckfile.js): **a general fallback writer**. A canvas rendered as DOM could be exported this way, with less fidelity than preset shapes with adjust values. |

Not yet covered by any writer: a **table object**. A slide's table component goes out through deckfile.js as text and boxes, not
as a presentation file table. A **chart object** on a slide is a live engine tile (`far`) and is written by deckfile.js as shapes.

---

## 3. The presentation export (`exportDeck`, present.js l. 2070)

Callers: the Download window (l. 249, the chosen pages with the cover's title, presenter and date) and
`S.present.exportPage(id)` (l. 2266, one page as cover, page and closing slide; the item `dl-deck` in shell.js l. 1725). Not
used for Chargeback (`NO_DECK`).

Step by step:

1. Refuses without `T.parts`. `gnd = groundOf(ids[0])` (the first page's ground stands for the whole deck), and `ink` turns
   white on a dark ground that is not the template's own.
2. **The cover:** `T.slides.cover.xml` with `@@TITLE@@` and `@@BYLINE@@` filled ("Presented by: X | date") and its own rels,
   unchanged otherwise, so a grafted cover keeps its `<p:timing>` and `<p:transition>`.
3. **On a dark ground:** `dress(sl.content.dark, gnd, files)`, and for a plain closing slide `dress(sl.closing.dark, …)`, via
   `legible` and `whiten`. These are copies of the template's master and layout shapes, colours below 4.5:1 made white and
   dark pictures re-written as white PNGs.
4. **The plan's extras:**
   - `planLogo(dmC || plainMarks(sl.content.dark))`: takes the template's drawn logo out of its place (found by matching
     `T.logo`'s box within 0.04 in) and puts the logo file, or that drawing, in the plan's Logo area;
   - `planPic` (the ground picture as `<p:bg><a:blipFill>`);
   - `planLogos` (more logos as pictures);
   - `planShapes` (theme shapes as presets, grouped; `back` and `front` lists).

   **The shapes go into the content layout** (`shLay`, found from `sl.content.rels`), so that they show in a presentation program's
   Slide Master view. They go on each slide instead (`shOn`) when:
   - the layout is shared with the cover or the closing slide;
   - the ground is dark;
   - a plan logo is set;
   - the content slide already hides its master's shapes.
5. **For each page:**
   - mount it off screen (`data-present`, `data-export`, 1600 px), then `plTiles`, `liftTiles` and `place(…, 1.14 slack)`;
   - `heads`: `plShapes()` (band) + `boxesXml()` + front shapes + more logos + the title `textBox(tph = F.title.ph || 'type="title"', …, face = TFAM)`
     + the subtitle `textBox(sph = F.subtitle.ph || 'type="body" sz="quarter" idx="12"', …)`;
   - **the content:** `PORTAL.deckfile.draw(host, {x, y, k, id:100})`, which returns `{xml, media, shapes}`. If that fails, the
     whole page goes in as a picture (`picture()` l. 1861, shape id 42) and is named (`asPictures`);
   - the slide is `fileMove(planned(fileGround(sl.content.xml.replace("@@SHAPES@@", heads + d.xml), dmC, gnd)), id)`, where
     `planned` = `withPic(planNum(…))`, then `shBack`, then `withMarks` (`showMasterSp="0"` plus the copies when a plan logo
     moved the template's).
6. **The closing:** `sl.closing.xml` (dressed on a dark ground when plain).
7. **The package:**
   - every `T.parts` entry is copied, with `@@SLIDE_IDS@@`, `@@SLIDE_RELS@@` and `@@SLIDE_TYPES@@` filled (slide ids
     256+k, rels `rIdSlide<k>`, content-type Overrides);
   - `sldSz` is replaced for a plan of another shape;
   - the layout gets the shapes when `!shOn`;
   - `zip()` l. 2179 stores the entries uncompressed with CRC; `[Content_Types].xml` comes first. `PORTAL.zip` is also used
     for spreadsheet, **so `zip` must stay.**

**The presentation file needs these from the template:**

- `T.parts`: the presentation, masters, layouts, themes, media, props and content types;
- `T.slides.content.xml/.rels/.dark`, `T.slides.cover.xml/.rels`, `T.slides.closing.xml/.rels/.dark/.plain`;
- `T.logo`, to find the template's logo drawing;
- `F.title.ph`/`F.subtitle.ph`, so the title is the layout's title placeholder;
- `F.footer` (the footer placeholder stays on the content pattern);
- the `sldNum` placeholder (kept unless the plan has a Page-number area).

**Shape ids in use** (one slide must not repeat an id). There is no shared counter:

| Ids | Used by |
|---|---|
| 35 | Page number |
| 36 | Plan logo |
| 38 | Band |
| 40, 41 | Title, subtitle |
| 42 | Content picture |
| 60+ | Boxes |
| 80+ | Logos |
| **100+** | **deckfile.js (one per shape)** |
| **901+** | **Theme shapes** |
| 961+ | Groups |
| 9001+ | Content marks |
| 9501+ | Closing marks |
| The original ids | A grafted cover or closing slide (`roles` keeps them) |

**deckfile.js counts up from 100 per page, so a dense page with more than 800 shapes would collide with the theme shapes
(901+).** A writer written from scratch should take ids from one counter per slide.

---

## 4. The page's own override path (what an editor sets in the app)

- `shell.js` `coUse(rec)` l. 2664, before the first page is drawn:
  1. When the theme has its own template (`rec.template.data`, made by `PORTAL.brand.read` on upload), it replaces
     `sl-data` whole. The `tfonts` key is dropped.
  2. Each `rec.cover`/`rec.closing` (made by `PORTAL.brand.one`) is grafted with `CO.graft(d, x.data)`.
  3. The logo `src` is set in `sl-data.logo` and `fp-data.logo`; the emblem goes into every `mark`.
  4. It fires `portal.brand`.
- `plUse()` l. 2693: `CO.plan.apply(old, p, colours, theme)` sets `frame.plan` and `F.*`. It also sets the ground picture
  (`gpic`), the Logo area's src (the theme's main logo), the ribbon's logo choice (`fmt.logo.lg`), the logo list and the
  picture shapes (`spics`). `p.house` is dropped when the theme has its own template.
- `brand.js` `plApply` l. 1827 writes only what the plan gives:
  - `F.w/h`, with `extra.size`;
  - per area `x/y/w/h/pt/b/al/c` and `off`;
  - Main when off (`plMainOf`);
  - `F.ground` + `pg`;
  - `band`, `logo`, `num`, `tiles`, `fmt` (ribbon), `boxes`, `logos`, `shapes` (with `q.d` from `plGeom`, and icons from
    **`PORTAL.ribbon.ICONS`**, l. 1861).
  - **When `templates/ribbon.js` is deleted, the icons' drawings must move somewhere else first, or icon shapes vanish
    (`if (!ip) return null`).**
- `plBase` l. 1750: what a plan starts from. It is `plFrame(sl)` (the template's frame + `logo` + `numOf(sl)`), or with
  `house` the house sizes (`PL_HOUSE` l. 1606) and the house ground. The logo and number spots are `PL_SPOT`. The tiles come
  from `plThemeOf(PORTAL.theme)`.
- `brand.js` `graft(data, x)` l. 1382 needs a package with `ppt/presentation.xml`, its rels and `[Content_Types].xml`, with
  the `@@SLIDE_RELS@@`/`@@SLIDE_TYPES@@` markers. It registers the uploaded slide's masters with fresh ids, adds the content
  types and replaces `slides[which]` and `screen[which]`. **It works on any package with those markers**, including a
  minimal one of the portal's own (§6).
- The shared store (`functions/api/store.js`):
  - `tpl` (the template file in parts, l. 135) is shared, and so are `cover` and `closing` (l. 129), which use the same part
    channel (`company=template&at=…&part=…`, key `company-tpl|at|i`);
  - `tools/check-store.mjs` l. 31–83 tests them;
  - shell.js `coSend`/`coTake` call them.

---

## 5. Inventory: everything that depends on the settings file's slide template (and on a theme's template)

Legend: **Goes** = deleted with the template. **Changes** = must be rewritten to read the theme's canvases. **Stays** = still needed.

### 5.1 Settings and assets

| Item | Status |
|---|---|
| `portal.config.json` `company.template` (`assets/template/DTC_Template.pptx`) | **Goes** |
| `assets/template/DTC_Template.pptx` | **Goes**: delete or keep only as a test fixture. It is the owner's file; ask. |
| `assets/template/schneider-electric.png` | **Stays**: `company.logo` points at it. The folder name `template` then misleads. |
| `assets/template/README.md` | **Changes** |
| `tests/company/portal.config.json`, `tests/company/few.config.json`: `"template": "tests/templates/Focus.pptx"` | **Goes** (the key) |
| `engine/company.py` docstring l. 13, `settings()` l. 327 (`"template"`), `path("template")` callers | **Goes** |

### 5.2 Build (Python)

| Item | Status |
|---|---|
| `engine/build/slides.py` (all of it), block `sl-data` | **Goes**, or **Changes** into a writer of the house theme's default Cover, Main and Closing as values; see §8 |
| `engine/build/draw.py` | **Goes** from the build (only `slides.py` calls it). It may stay as a **test oracle** for brand.js's Reader (decision, §9). |
| `engine/build/portal.py` `SECTIONS` (`slides`) | **Changes** |
| `engine/build/fonts.py` docstring ("the slide template's font") | Words only |
| `engine/build/frontpage.py` `logo()` docstring | Words only |

### 5.3 Page code

| Where | What | Status |
|---|---|---|
| `templates/shell.html` l. 66 | `<script id="sl-data" data-part>{}</script>` | **Changes**: keep the block for the theme's canvases, or retire it |
| `templates/present.js` | `retake` fallback numbers; `build()` (`T.logo`, `T.back`, `F.footer`, `logoArt`); `frame()` (`T.slides.cover` for numbering); `framed()`/`slides0()` (`T.screen`, `T.slides`); `drawSpecial`/`slideOf`/`textOf`/`media`/`dressSpecial`/`dressUnder`/`tintOf` (template drawings); `groundOf` ("Template" swatch, `F.ground`); `exportDeck` and `fileGround` (`g.own`), `dress`/`whiten` (template marks), `planLogo`, `plainMarks`, `withMarks`, `planShapes`' layout placement (`shLay`), `numOf` users; `S.present.thumb/under/logoArt` | **Changes** (the screen renderer and the writer move to canvas objects). `anPlay`/`anFrames`, transitions, grounds, build steps, notes, ink and the control bar **stay exactly** (the owner: presenting does not change). |
| `templates/deckfile.js` | Page → shapes | **Stays** |
| `templates/brand.js` | `read` l. 1571, `three`, `found`, `frame`, `logo`, `back`, `pkg`, `marked`, `places`, `titleOf`, `held`, `groundOf(z)`, `screen(z)`, `coloursOf`, `stylesOf`, `derivedClean`, `numOf`, `plFrame`, `NO_CONTENT`/`NO_SLIDES`/`NOT_DECK` wording ("template") | **Goes** (§7 lists what stays) |
| `templates/brand.js` | `plan.*` (`plBase` reads the template frame; `plApply` needs `sl.frame`) | **Changes**: base it on the Main canvas |
| `templates/shell.js` | `coUse` (`tplOwn`, logo into `sl-data`); `plUse` (`p.house` vs `coRec.template`); theme screen `coOpen` (template tile `#co-file-template`, `plSrc` l. 3215, `tplNow`, `builtSl` l. 2926, `#co-accents` from template, `#co-styles`, "The standard slides are in use", `sameSize` message l. 4075, thumbs l. 4087/4119, plan preview `under` l. 3701 and `logoArt` l. 3721); `coSend`/`coTake` (`tpl`); `NO_CONTENT` messages | **Goes** or **Changes**. The theme screen is replaced whole by the new editing screen. |
| `templates/views/home.js` l. 379 | The band logo falls back to `sl-data.logo.src` | **Changes**: fall back to `fp-data.logo` only |
| `templates/ribbon.js` | `ICONS` used by `brand.js` `plApply` | **Goes** (item cc). Move `ICONS` first. |
| `functions/api/store.js` | `tpl` (template parts) | **Goes**. The `cover`/`closing` file parts **stay** (they use the template's channel name; consider renaming the channel). |

### 5.4 Tests and tools

| File | Depends on | Status |
|---|---|---|
| `tests/test_template.py` (whole: Contract, 10 tests) | `slides.three/frame/logo/back/package/_roles/found`, Focus, Midnightblue, Beehive, Metropolis, `limits()` | **Goes** with `slides.py` |
| `tests/test_draw.py` | `draw.special/preset/table/pattern_marks`; `test_no_rule_reads_a_shape_s_name` reads `company.path("template")` and skips without one | **Goes** with `draw.py`, or **stays** as the oracle (§9) |
| `tests/test_brand.py`, template tests (page vs build): l. 65 read, 73 renamed, 88 nobody's, 95 forms, 111 real templates, 121 limits, 132 refused, 177 colours and styles, 204 build keeps brand colour, 218 graft (uses `slides.package` as the base) | `tools/check-template.mjs read/graft/special` | **Goes** or **Changes**. The graft test needs a base package that is not a template (§6). The Reader's parity (special and forms) needs an oracle or golden files. |
| `tests/test_brand.py`, non-template tests: l. 142 colours, 149 words, 166 ops, 288 emblem | | **Stays** |
| `tests/test_company.py` l. 42 (`path("template")` None) | | Adjust |
| `tests/test_company.py` l. 140–160 (`assertNotEqual(sl["frame"], ours["frame"])`: two companies' slide templates differ) | | **Breaks**: rewrite |
| `tools/check-template.mjs` | Modes `read`, `graft`, `special` | **Goes** or **Changes**. Modes `colours`, `css`, `mark`, `terms`, `words` and `ops` **stay**. |
| `tools/make-limits.py` | Imports `tests.test_template.limits` | **Goes** with it |
| `tools/make-formdeck.py`, `tests/templates/Forms.pptx` | | **Stays** if the uploaded cover's forms are still proved (Focus-based) |
| `tools/make-animdeck.py`, `tests/templates/Animated.pptx` | | **Stays** (cover animations) |
| `tests/templates/Focus.pptx`, `Midnightblue.pptx`, `Beehive.pptx` | | **Stays** as uploaded-cover and closing fixtures |
| `tests/templates/Metropolis.pptx` ("a cover alone: refused") | | Meaningless for a cover upload (its first slide is taken): retire or re-purpose |
| `tests/templates/README.md` | | **Changes** |
| `tools/check-start.js` | Nothing template-specific | **Stays** |

Walkthrough blocks in `tools/check-served.js`:

| Lines | Block | What it checks | Status |
|---|---|---|---|
| 49–51 | Header constants | `SL`, `FOUND`, `ENDPICS`, `TITLEC`, read from `sl-data` | **Changes**: re-base on the theme's description |
| 320–335 | Page download | A page as a presentation program, shapes not a picture | **Stays** (needs the own package) |
| 410–432 | Download window | The chosen pages as `.pptx` | **Stays** |
| 1831–1842 | Downloaded HTML presentation | Cover title, `.pz-coverby`, closing with images ≥ `ENDPICS-1` | **Changes** |
| 2564–2822 | The show | Grounds with `TITLEC`; l. 2768–2815 the presentation program ground and transition, "the cover stays the template's", and the dark ground with the template marks `SL.slides.*.dark` (`nine()`, `picsOf`) | **Changes** |
| 2946–3035 | Shared company settings | Uploads `Midnightblue.pptx` as the template and `Beehive.pptx` as the cover; `tpl` in the store | **Changes** |
| 3551–3586 | Any template | Cover and closing drawn from the template | **Goes** or **Changes** (the theme's canvases) |
| 3789–3952 | Your company | `#co-file-template`, refused file, `DTC_Template.pptx` as "Theirs.pptx" | **Changes** (screen replaced) |
| 3953–4006 | Any template's contract | Midnightblue, Beehive, Metropolis, presentation slide counts | **Goes** |
| 4007–4036 | More forms on a cover | Forms.pptx as a template | **Changes** (upload as a cover) |
| 4037–4105 | The template's limits | `make-limits.py` | **Goes** (or the presenter-line rule re-checked on an uploaded cover) |
| 4430–4540 | Decks in | `Annual review.pptx` | **Stays** |
| 4904–5054 | A design theme's uploads | Template, cover, closing, logos, accents, styles, graft in the presentation file | **Changes** |
| 5055–5143 | A cover's animations | Animated.pptx | **Stays** (re-based on the new screen; the presentation file must keep the timeline) |
| 5144–5283 | Slide plan | Template-derived values; Midnightblue | **Changes** |
| 5349–5477 | Theme review a–i | | **Changes** |
| 5478–5591 | The format ribbon | | **Goes** with the ribbon (its presentation program checks move to the panel) |
| 5592–5706 | Shapes on a theme's slides | Layout placement | **Changes** |
| 5707–5788 | Design themes list | | **Changes** |
| 5789–5860 | Front page band | | The theme screen's band preview **goes**; the band on the home stays |

### 5.5 Docs

| Doc | What depends on the template |
|---|---|
| `CLAUDE.md` | "The slide template" (whole section), "A universal tool" (`template` in the settings; the in-app template), "Design themes" (uploads, steps 1–4, slide plan derived from the template), "Download" rules ("open with the template's cover…"), "The company's template look", the presentation program rules ("dark ground… what the template draws by itself") |
| `docs/company-settings.md` | l. 9, l. 30, l. 44 row `template`, l. 167–177, and the whole "What a slide template must hold" (l. 214 onwards) |
| `docs/data-contract.md` | l. 145–160, "The slide template" (`sl-data`) |
| `docs/presentation-guidelines.md` | l. 60: "The areas come from `assets/template/DTC_Template.pptx`" |
| `docs/company-audit.md` | 3.4 |
| `docs/handoff.md` | |

---

## 6. A presentation export with no template: the portal's own minimal package

### 6.1 Where to write it

**In the page** (JS, beside `exportDeck`). The build reads no template, so it has nothing to give but the house theme's values.

The least disruptive shape is a function that returns **the same `{parts, slides}` shape `exportDeck` already consumes**:
markers `@@SLIDE_IDS@@`, `@@SLIDE_RELS@@`, `@@SLIDE_TYPES@@` and `@@SHAPES@@`, and `cover`/`closing` patterns with
`@@TITLE@@`/`@@BYLINE@@`. Then:

- `exportDeck`'s loop, `fileMove`, `fileGround`, `planPic`/`withPic`, `planNum`, `zip()` and `graft()` keep working unchanged;
- the cover and closing canvases (objects) are written into those patterns;
- an uploaded cover or closing slide that was not edited can still be grafted whole, keeping its animations byte for byte.

**Per-slide themes** (item cc: "any single slide can be switched to another theme and keeps it") mean the package carries
**one master + theme part + "Main" layout per design theme used in the deck**. `graft` already shows how to register an extra
master: fresh ids above every existing master and layout id, a rel in `presentation.xml.rels`, and an Override per part.
Each content slide then points at its own theme's layout, and `exportDeck` must take the frame (title and subtitle areas,
Main, number and logo) per slide, not from one `F`.

### 6.2 The parts

Sizes in EMU (914400 per inch).

| Part | Minimum content | Notes |
|---|---|---|
| `[Content_Types].xml` | `Default` for `rels`, `xml`, `png`, `jpeg`, `jpg` (and `svg`, `gif` if ever written); `Override` for `/ppt/presentation.xml` (`…presentation.main+xml`), each master (`…slideMaster+xml`), each layout (`…slideLayout+xml`), each slide (`…slide+xml`, filled at `@@SLIDE_TYPES@@`), each theme (`…theme+xml`), `presProps`, `viewProps`, `tableStyles`, and `docProps/core.xml` and `app.xml` if written | `zip()` already puts it first |
| `_rels/.rels` | `officeDocument` → `ppt/presentation.xml` (+ `core-properties`, `extended-properties` if docProps) | |
| `ppt/presentation.xml` | `p:presentation` with `xmlns:a/r/p`, `saveSubsetFonts="1"`. Children **in this order**: `p:sldMasterIdLst` (`<p:sldMasterId id="2147483648" r:id="…"/>`), `p:sldIdLst` (`@@SLIDE_IDS@@`), `p:sldSz cx="9144000" cy="5143500"` (16:9 at 10 × 5.625 in; 4:3 is 9144000 × 6858000; the plan's `size` still replaces it), **`p:notesSz cx="6858000" cy="9144000"` (required)**, optional `p:defaultTextStyle` | `graft` looks for `</p:sldMasterIdLst>` and `<p:sldIdLst>` |
| `ppt/_rels/presentation.xml.rels` | Masters, theme(s), `presProps`, `viewProps`, `tableStyles`, then `@@SLIDE_RELS@@` | |
| `ppt/slideMasters/slideMaster<n>.xml` + rels | `p:cSld` with `p:bg` (`<p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef>` or an explicit fill) and `p:spTree` (`nvGrpSpPr` with `cNvPr id="1" name=""` + `grpSpPr`; placeholders optional); **`p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1…accent6 hlink folHlink` (required)**; `p:sldLayoutIdLst` (ids ≥ 2147483649, unique across every master and layout); `p:txStyles` (`titleStyle`, `bodyStyle`, `otherStyle`, with `+mj-lt`/`+mn-lt` fonts). Rels: its layouts and its theme. | One per design theme in the deck |
| `ppt/slideLayouts/slideLayout<n>.xml` + rels | `p:sldLayout preserve="1"` with `type="titleOnly"` (Main) or `type="blank"` (cover, closing, From scratch), `p:cSld name="…"`, `spTree`, `p:clrMapOvr><a:masterClrMapping/>`. Rels: master. | See §6.3 for what goes in the Main layout |
| `ppt/theme/theme<n>.xml` | `a:theme` › `a:themeElements` › `a:clrScheme` (dk1, lt1, dk2, lt2, accent1–6, hlink, folHlink as `srgbClr`), `a:fontScheme` (`majorFont/latin typeface="Madav Display"`, `minorFont/latin typeface="Source Serif 4"`, plus empty `ea`/`cs`), **`a:fmtScheme` with three each of `fillStyleLst`, `lnStyleLst`, `effectStyleLst` (each `a:effectStyle><a:effectLst/>`) and `bgFillStyleLst` (required: a presentation program asks to repair a theme without a full `fmtScheme`)**, then `a:objectDefaults`, `a:extraClrSchemeLst` | The colours come from the design theme's shades (brand, strong, ink, deep) and the house faces. **Never typed**: read from `PORTAL.company.colours` / the theme record and `PORTAL.theme`. |
| `ppt/presProps.xml` | `<p:presentationPr/>` with namespaces | |
| `ppt/viewProps.xml` | A minimal `p:viewPr` | |
| `ppt/tableStyles.xml` | `<a:tblStyleLst def="{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}"/>` | Needed once a table object is written as `a:tbl` |
| `docProps/core.xml`, `docProps/app.xml` | Title = the deck's title | Optional; nice for the file's properties |
| `ppt/slides/slide<k>.xml` + rels | `p:sld` › `p:cSld` (optional `p:bg`) › `p:spTree` (`nvGrpSpPr` + `grpSpPr`, then shapes) › `p:clrMapOvr><a:masterClrMapping/>` › (transition) › (timing). Rels: its layout + its media. | `fileMove` inserts after `</p:clrMapOvr>` and `fileGround`/`withPic` after `<p:cSld>`, so keep those landmarks. The cover and closing patterns carry `@@TITLE@@`/`@@BYLINE@@` in the text object whose role is title or presenter. |
| `ppt/media/*` | PNG/JPEG only | `picBytes` already turns anything else into PNG. SVG needs `asvg:svgBlip` with a PNG fallback, so avoid it. |

### 6.3 What the Main canvas becomes in the file

- **The title** is the layout's `title` placeholder at the title area, so a presentation program's outline, accessibility checker and
  slide sorter see a real title. `F.title.ph = 'type="title"'`.
- **The subtitle** is a `body` placeholder at its area, or a plain text box. Today's default `sph` is
  `type="body" sz="quarter" idx="12"`, which must match a layout placeholder or it becomes an orphan. Simplest: `ph=""`,
  a plain text box.
- **The page number** is a `sldNum` placeholder in the layout, or today's `planNum` text box with an `<a:fld type="slidenum">`
  (works with no layout support).
- **Decoration objects** (shapes, band, boxes, ground picture, logo boxes, legal line):
  - in the layout, as `planShapes` does today when not shared (Slide Master view shows them);
  - or on each slide, as `shOn` does. On a dark ground write them on each slide with colours dressed by the same `legible`
    rule. **No `dark` marks or `showMasterSp="0"` copies are needed any more**: the portal writes these shapes itself.
- **The ground:** a colour or gradient is `p:bg` on each slide (`fileGround`), or the master's `p:bg`. The picture is `withPic`.
- **The fonts:** the text names Madav Display and Source Serif 4 (`TFAM`, `RFAM`) as today. On a computer without them
  presentation program substitutes. Embedding the fonts (`p:embeddedFontLst` with obfuscated `.fntdata` parts) is possible but new
  work. Note that "Madav Display" is the name the house theme gives to `fraunces-roman.woff2`; it is installed nowhere.

### 6.4 Cover and Closing in the file

| Origin | In the file |
|---|---|
| Designed from scratch | A slide on the theme's blank layout with its objects written as shapes (the §2.5 writers). The text objects with the roles title and presenter take the title, presenter and date that the Download window asks for. |
| Uploaded, never edited | `graft` as today (the file's own master, layout, theme and media; `<p:timing>`/`<p:transition>` kept), on top of the own package. |
| Uploaded, then edited (made editable) | It can no longer be grafted verbatim. Write its objects as shapes, **with their original `cNvPr` ids**, and copy the original `<p:timing>`, pruned of targets (`p:spTgt spid`) whose object was removed, and of paragraph ranges (`p:txEl/p:pRg`) that no longer exist. Copy the transition `<p:transition>`/`mc:AlternateContent` as is. Its pictures come from the record's own parts. See §9 for the decision. |

The closing's "plain" rule (a dark ground recolours a closing slide with no picture of its own) carries over as a property of
the canvas: does its ground follow the show's ground or not?

### 6.5 Mistakes that make a presentation program ask to repair a file

- `cNvPr id` repeated in one slide, or a `name` attribute missing. Take ids from one counter (§3).
- A rel `Id` repeated in one part.
- A relationship to a part that is not in the zip.
- Master or layout ids below 2147483648, or repeated.
- An Override missing for any slide, layout, master or theme.
- Elements out of schema order (`p:presentation`, `p:sld` children).
- Text outside `a:r/a:t`, or a `p:txBody` without `a:bodyPr` and `a:lstStyle`.

After writing it, render the file with `soffice --headless --convert-to pdf` (as CLAUDE.md asks) **and** open it in
presentation program once: LibreOffice is more forgiving than a presentation program about a missing `notesSz` or `fmtScheme`.

---

## 7. Readers of presentation files: what must stay

| Reader | Where | Why it stays |
|---|---|---|
| `unzip` | brand.js l. 81 | Every `.pptx` read in the page (an uploaded cover or closing, Bring in a presentation). Uses `DecompressionStream`. |
| `one(z, which, name)` | brand.js l. 1320, `PORTAL.brand.one` | An uploaded cover or closing slide: its first slide in the presentation's order, with layout, master, theme and media renamed `cv-…`/`cl-…`; `slide.xml` (cover: `roles()`), `slide.dark` (`marks`), `slide.plain`, `screen` (the drawing with `sp` ids), `anim`, `trans`, `size`. |
| `order`, `chain`, `relsOf`, `target`, `attr`, `rels`, `join`, `dirname`, `basename`, `normpath`, `inches`, `sizeOf`, `b64`, `parse`/`El` (ElementTree port) | brand.js | Used by `one` and the Reader |
| `roles` (+ `EMPTY_P`, `typed`) | brand.js l. 516 | An uploaded cover's title and presenter line. **Needed until the cover is made editable.** After that the roles may be properties of the objects instead. |
| `spots`, `marks`, `plain`, `top`, `emu` | brand.js | A closing slide's dark-ground copies. **Needed only while uploaded slides are grafted whole.** |
| `Reader` + `special` + `spidOf` + `preset`, `adjusts`, `patternMarks`, `table`/`tstyle`/`edge`, `picture`, `group`, `blip`, `ground`, `twin`, `byLine`, `text`/`run`/`levels`/`curved`/`lines`, `toHls`/`fromHls` | brand.js l. 553–1260 | Draws an uploaded slide on screen. **It is also the natural place for "made editable"**: a new mode that returns structured objects (kind, geometry or preset with adjust values, fill, outline, shadow, text runs, picture part with crop, group transform, table cells) instead of SVG and text. Today `shape()` computes all of these internally and serializes them to SVG at once. |
| `animOf` (+ `AN_*` tables, `anEffect`, `anPars`, `anPath`, `anDelay`, `anMs`), `transOf` (+ `TR_OF`, `TR_SIDE`, `TR_PRST`, `TR_TWO`) | brand.js l. 1427–1568 | Cover animations (item y) |
| `graft`, `sameSize` | brand.js l. 1382, l. 1416 | Puts an uploaded slide into the package. It needs a base package with markers: the own package of §6. |
| Deck reader | `templates/deckin.js` (`pptx()` l. 106 and its DOMParser helpers) | Bring in a presentation. It depends only on `PORTAL.brand.unzip`. **brand.js must keep exporting `unzip`** if the template code around it is removed. |

**Can go with the template** (brand.js):

- the template reader proper: `read` l. 1571, `three`, `found`, `marked`, `phOf`, `places`, `titleOf`, `held`, `groundOf(z)`,
  `frame`, `logo`, `back`, `pkg` l. 381;
- `screen(z)` l. 1262, `coloursOf`, `stylesOf`, `styleOf1`, `derivedClean`, `numOf` l. 1806, `plFrame` l. 1820;
- the messages `NO_CONTENT`, `NO_SLIDES`, and the "template" wording of `NOT_DECK`.

`marks`, `spots` and `plain` go too, once grafting whole is replaced by objects.

**The Python twins** (`slides.py`, `draw.py`) have no runtime use once the build reads no template. `tests/test_brand.py`
proves brand.js's Reader against them on 6 files. If they are deleted, that proof must become JS-only:

- golden drawings committed for Focus, Midnightblue, Beehive, Forms and Animated;
- or invariants (the rename test, "no rule reads a shape's name", the forms named in `plain`).

This decision is for the owner (§9).

---

## 8. On screen with no template: what replaces each input

| Today | Becomes (theme's canvases) |
|---|---|
| `F` (frame areas, ground, title colour, footer) | The Main canvas's title, subtitle, Main, number and logo objects, its ground, and its Look (title and subtitle sizes). The house default replaces the hard-coded fallback in `retake()`. |
| `F.plan.*` (band, boxes, logos, shapes, fmt, tiles, pic, num, logo, pg, size) | The Main canvas's objects and Look (tiles). The values already exist; only their base changes. |
| `T.back` (template's own drawing behind a page) | The Main canvas's decoration objects (drawn by the object renderer into `.pz-under`) |
| `T.logo` (place + company logo src) | The Main canvas's logo box(es) (upload only, item cc) |
| `F.footer` (legal line) | A text object on the Main canvas (or nothing) |
| `T.screen.cover/closing` (drawings) | The Cover and Closing canvases' objects, drawn by the same renderer. A not-yet-edited upload can keep its drawing. |
| `T.slides`/`T.parts` | The own package (§6) + objects written as shapes |
| "Standard" look = the build's template | The house theme's default Cover, Main and Closing, **as values** |

Where the defaults should live is a design decision. CLAUDE.md prefers values to code: "The theme is one file of values,
never code". Two options:

- a `slides` section in `themes/house.json`, handed to the page in `PORTAL.theme` by `engine/theme.py` `page()`. Colours as
  tokens (`brand`, `strong`, `deep`, `ink`, `grey`, `white`), never hex, so another company's brand fills them;
- a small JSON beside it, written into `sl-data` by a slimmed `slides.py`.

The mock's Main (`Main.dc.html`) places the title at 0.5, 0.45 in (w 9), the subtitle at 0.92, the content from 1.28, the
number at 0.5, 5.23 and a logo at 8.7, 5.17. The Look gives Title 24, Subtitle 12, Heading 14, Body 11 and Small 9 pt. These
are the DTC frame's numbers, now a design default.

**Presenting stays as it is** (the owner, item cc): the control bar, the list of slides, Home, build steps, story, grounds,
transitions, notes, presenter window, ink, the emblem top right, "both slides move", fitting a page into Main
(`plan`/`fit`/`place`, `WMIN`/`LOOSE`) and the build-step tiles (`tilesOf`). What changes is only what `build()` and
`drawSpecial()` draw from. **Per-slide themes** need `build()`'s frame (back, logo, number, footer) to be re-made when the next
slide wears another theme. Today the frame is built once per presentation, and the "back", logo and legal line deliberately
stay still during a transition. Between two themes they cannot all stay still (§9).

---

## 9. Open questions (for whoever designs the build; each to be asked as a selectable prompt)

1. **How far does the template's removal go?** (item cc: "How far the template's removal goes: to be asked.")
   - Remove both the settings key and a theme's template upload, the Python `slides.py`, and `sl-data`'s template keys.
   - `draw.py`: delete it, or keep it as the test oracle for brand.js's Reader?
   - `assets/template/DTC_Template.pptx`: delete it, keep it as a fixture, or keep it as a sample cover and closing to upload?
   - `tests/test_template.py`, `tools/make-limits.py`, Metropolis: delete them?
2. **Where the house default Cover, Main and Closing live:** in `themes/house.json` as values, in a new file, or in code.
3. **The own `.pptx` package:**
   - built in the page (recommended) or by the build;
   - one master per design theme in the deck (needed for per-slide themes) or a single master with every theme's layouts;
   - Main decoration in the layout (Slide Master view in a presentation program) or on each slide (simpler, and dark grounds need it anyway);
   - embed the house fonts or not.
4. **An uploaded cover or closing slide, once edited:**
   - write its objects as shapes and carry its timeline pruned, or keep grafting the original whole and lose edits in the file;
   - if an edit removes an animated object, or changes the paragraphs an effect builds by, drop the effect silently or say so
     on the slide's Animations list (the mock shows "From your file · animations kept" and a list of steps).
5. **"Made editable" coverage:** which forms become editable objects, and which become pictures. Candidates for pictures:
   - presets outside `PL_SH_KINDS`;
   - text on a curve, pattern fills and tables with merged cells;
   - SmartArt, charts and media (today drawn as a box and named in `plain`).

   Also: are the layout's and master's shapes of the uploaded file flattened onto the canvas as objects?
6. **Per-slide themes in a show:** when two neighbouring slides wear different themes, does the frame (ground, logo, legal
   line, number) cross-fade, or move with the slide? Today it deliberately stays still.
7. **Page numbering:** today the cover counts as page 1 (`pgN = n + 2` when there is a cover). Keep that when the cover is a
   theme's canvas?
8. **The "Template" ground swatch** in the show's options (`GROUNDS[0]`): rename it "The theme's" (it means the slide's own
   ground)?
9. **Store channel:** keep the `company=template&…part=` channel (and key prefix `company-tpl|`) for the cover and closing
   files, or rename it now that there is no template. Renaming affects `tools/check-store.mjs` and stored data.
10. **`PORTAL.ribbon.ICONS`** is read by `plApply` for icon shapes. Move it before the ribbon is deleted.
11. **Shape ids:** move every writer to one per-slide counter. Today deckfile.js counts up from 100 and theme shapes start at 901,
    so a page with more than 800 shapes collides.
