# Map: the design theme screen as it stands (before items bb and cc are built)

Repository `/home/user/DTCKit`, branch `claude/charming-clarke-hi2dzl`, read at commit `e4991b7`. Line numbers are those of that
commit. Paths are repository-relative.

The input for this map: observation 6 items bb and cc (`docs/observations.md` lines 553-656), items j to z (lines 328-552),
the "Design themes" and "The slide template" sections of `CLAUDE.md`, and the approved mock (Design canvas slug
`2eb30a43-7390-4432-9bbd-df818d77409a`, 27 boards; read: `canvas.json`, `Main`, `Look-full`, `Theme-list`).

---------------------------------------------------------------------------------------------------------------------------

## 0. The whole thing in one paragraph

A design theme today is **two halves kept apart**: its *values* (names, colours, the slide plan, and the hidden terms/ops/currency)
in `localStorage` (`portal.company` for the default theme, `portal.themes[].co` for the others), and its *files* (logos, emblem,
template, cover, closing, ground picture, shape pictures) as an IndexedDB record (`company` for the default, `theme:<id>` for the
others). **Only the default theme is ever applied**, once, before the first page is drawn: `brandIn` (shell.js 2720) reads the
record `company` → `coUse` lays the template, cover and closing over the `sl-data` block and puts the logo into `fp-data`, then
`plUse` lays the slide plan over `sl-data` (`PORTAL.brand.plan.apply`). `templates/brand.js` already rewrote the boot script's
`company`, every stylesheet's `/*@brand*/` tokens and the theme colour from `portal.company` at parse time (`texts`, brand.js
1964-1984). Everything that shows a slide (`templates/present.js`: screen, presentation file, a presentation file) reads one global
`T`/`F` from `sl-data` (`retake`, present.js 19-27) and re-reads on the `portal.brand` event. The editing screen is one modal card
(`coOpen`, shell.js 2912-4184): a settings column on the left (Title, Brand colour, Look and slides, uploads) and on the right a
preview column (the format ribbon fixed on top of a slide preview with rulers and a grid, then a front page band preview and the
cover and closing thumbnails). Save writes both halves and **reloads the page** (default theme) or returns to the list (other
themes). With the shared store on, the default theme is also sent to `functions/api/store.js` (values + files in 20 MB parts) and
taken by every browser (`coTake`).

---------------------------------------------------------------------------------------------------------------------------

## 1. Files, sizes, where each part lives

| File | Lines | What of the theme is in it |
|---|---|---|
| `templates/shell.js` | 6923 | Settings row (1559-1565), `PORTAL.colour` + Colours window (144-424), font list (`devHas` 1384, `fontGroups`/`fontOpen` 1600-1650, `PORTAL.shell.devFonts` 1612), `coUse`/`plUse`/`brandIn` (2656-2720), band record `hero*` (2721-2754), `CO_*` tables and file readers (2755-2834), shared store for the theme (2835-2908), **`coOpen` (2912-4184)**, theme list `th*` + `thOpen` (4185-4320), `PORTAL.shell.company` / `.themes` (4319-4320), New slide `slNew` (4384) and `SL_LAYOUTS` (4349), `shTake` → `coTake` (6701-6710), boot `Promise.all([... brandIn, heroIn])` (6922) |
| `templates/brand.js` | 2003 | Colours by contrast, the presentation program unzip and reader (`read`, `special`, `screen`, `coloursOf`, `stylesOf`, `derivedClean`), `one`/`graft`/`sameSize`, `animOf`/`transOf`, the slide plan rules (`pl*`, `PL_*`), `own`/`merged`/`terms`/`ops`, boot-time rewrite `texts`, the `PORTAL.brand` API (1985-2002) |
| `templates/ribbon.js` | 413 | `PORTAL.ribbon` (to be deleted; see section 7) and the data galleries the slides need: `ICONS` (87), `ICON_NAMES` (108), `SHAPES` (113), `GROUPS` (119), `NUMS` (120), `HEADS` (122); exported 411-412 |
| `templates/present.js` | 2273 | Every consumer of what the theme writes into `sl-data` (section 6) |
| `functions/api/store.js` | 337 | The shared copy of a theme: `company()` (73-140), `plan()` and its strict twins (142-220), `companyAsk` (240-269) |
| `templates/workspace.js` | – | `PARTS` (19-25: `company` → `portal.company`), `LOCAL` (27: `portal.theme-screen`), `isFile` (132: only `company`/`company|…` are files) |
| `templates/ingest.js` | – | `IN.kept/keep/forget` (1616-1618), records keyed `<kind>|<location.pathname>` (`keyOf` 1519) |
| `templates/shell.css` | 1822 | theme screen 659-890, theme list 1382-1399, screen full/split 1400-1411, slide plan 1412-1546, colour control + Colours window 1547-1651, ribbon 1652-1787, shapes on preview 1788-1810, band preview 1811-1818, boxes and logo areas on a slide 1819-1822 |
| `tools/check-served.js` | 6051 | `CO_OPEN` helper (38-45), `CW_SET` (48), the theme blocks (section 9) |
| `tools/check-store.mjs` | 227 | the store's company settings and the plan's cleaner against the page's (31-202) |
| `engine/build/slides.py`, `draw.py`, `engine/company.py` | 710 / 1113 / 360 | The build's twin of the template reader (`data()` slides.py 703-710; `"template"` in the settings, company.py 13, 327) |

---------------------------------------------------------------------------------------------------------------------------

## 2. Data shapes (what is kept, under what name)

### 2.1 `portal.company` (localStorage, `CO.KEY`, brand.js 1879): the default theme's values, the ones in force

```
{ name, short, product, productShort, currency,          // CO.NAMES; the screen sets only `name` (= `product`), clears short forms
  colours: { brand, strong?, ink?, deep?, title?, titleOnDark? },   // `brand` alone unless "Set the shades yourself"
  terms: { coe: { one, many, fr:{one,many}, es:{...} }, ... },     // off the screen; kept untouched by Save (d.terms)
  ops: [ "team" | { id, name, join, column } ... ],                 // off the screen; kept untouched by Save (d.ops)
  plan: <plan, 2.4> }
```
Read by `CO.own()` (brand.js 1880), merged with the build's by `CO.merged()` (1886-1902; also `title`, `pages`). A theme saved
before 9 December may still hold `theme`, fonts etc.: read without them.

### 2.2 Record `company` (IndexedDB `portal.data`, key `company|<path>`): the default theme's files

```
{ logo: { name, src },                       // the main logo, written where the one logo was (so nothing else changes)
  logos: [ { name, src } × ≤8 ],             // CO_LOGOS = 8; data:image/(svg+xml|png|jpeg|webp) (CO_LOGO regex 2776)
  emblem: { name, svg },                     // kept from before; no tile on the screen any more
  template: { name, data: <template data 2.5>, tpl?: { at, name, parts, size } },   // `tpl`: its stamp in the shared store
  cover:    { name, data: <one() 2.6>,     tpl? },
  closing:  { name, data: <one() 2.6>,     tpl? },
  gpic: { name, src, w, h },                 // the ground's picture (item f)
  spics: [ { name, src, w, h } | null × ≤8 ],   // pictures shown by `pic` shapes, by index (item w)
  when: ISO date }
```
A file's raw bytes (`raw`) live only while the screen is open (needed by `coSend`); `lean()` in `doSave` (4148) drops them.

### 2.3 `portal.themes` (localStorage, `TH_KEY`, shell.js 4192) and records `theme:<id>`

```
{ v: 1, def: "std" | "t<7 chars>", list: [ { id: "t<7>", name, co?: <2.1 shape> } ] }
```
`thRead` (4196-4209): ids `/^t[a-z0-9]{7}$/`, names ≤60; **the default's `co` is always dropped from the list** (its values are
`portal.company`). If the default is `std` but settings are in force (`CO.own() || coRec`: kept before themes, a backup, the
store), a theme "My theme" is made and made the default. Every non-default theme's files: record `theme:<id>` (same shape as 2.2).
The built-in look is the pseudo-entry `{ id: "std", name: "Standard" }`, never stored.

Not a named part of the workspace document: `portal.themes` goes under `more`; records `theme:<id>` go into `datasets`, not `files`
(`isFile` in workspace.js 132 only knows `company`). Backup/Restore still carry both.

### 2.4 The slide plan (`plan`, on a theme's values)

`{ shape?, house?, set: {name: value}, fmt?, boxes?, logos?, shapes? }` cleaned by `plClean` (brand.js 1636-1643):

| Part | Values (limits) | Where set on the screen |
|---|---|---|
| `shape` | `"16:9"` \| `"4:3"` (`PL_SHAPES` 1596) | Shapes and areas › Shape (`plShape` 3577) |
| `house` | `1`: the theme started on the house theme (`thHouse` 4217); with no template of its own its title/subtitle/ground are the house theme's (`PL_HOUSE` 1606) | set at creation only |
| `set["title.x/y/w/h"]`, same for `subtitle`, `main` | inches, `PL_NUM` (1600) | drag on the preview / ribbon Size |
| `set["title.pt/b/al/c"]`, `subtitle.*` | pt 6-72, 0/1, `PL_AL`, a token of `PL_TOKENS` (1596) or `#RRGGBB` | ribbon (item t: the Text rows left the column) |
| `set["<area>.on"]` | 0/1 (area off the slide) | the area's cross, "Off the slide" buttons (`plBack` 3559) |
| `set["logo.x/y/w/h/on"]`, `set["num.*"]` | inches; the logo's and page number's places (`PL_MARKS`), off until added (`PL_SPOT` 1606) | drag / ribbon |
| `set.ground` | `#RRGGBB` | Ground › swatches + Colours window (`plGround` 3580) |
| `set.band` | 0/1 (band behind the title, the brand's deep colour) | Ground › Band behind the title |
| `set["gpic.fit"]`, `set["gpic.a"]` | `fill/fit/stretch/tile`; transparency 0-95 | Ground › Fill, Transparency (`gpFit`, `gpA` 3611-3613) |
| `set["tiles.r/box/small/ends/ctl/shadow/border/pad/gap"]` | `PL_TILE` (1600), `PL_ENDS`, 0/1 (`PL_TILES` 1601) | Tiles and shapes (`plTileRows` 3622-3631) |
| `fmt: { title, subtitle, main, num, logo }` | each a format (`plFmt` 1656-1665): `font`, `pt`, `lh`, `ls`, `ind`, `sb`, `sa`, `fa`, `lw`, `pad`, `r`, `lg`; `va`, `al`, `an`, `list`, `ld`, `fit`, `dir`; `b`, `i`, `u`, `s`, `sh`; colours `c`, `hl`, `fill`, `fill2`, `ln` (`PL_FMT*` 1652-1655) | the ribbon on the area chosen |
| `boxes: [ {x,y,w,h,f?} × ≤12 ]` | a place for content (the slide's tiles fill Main, then the boxes in order); least 0.3 × 0.2 | Box tool (`plToolB` 4003), paste/duplicate |
| `logos: [ {x,y,w,h,lg} × ≤7 ]` | a logo area beside the first, `lg` = index into the theme's `logos` | "Add a logo area" (`plLogoB` 4005), paste/duplicate |
| `shapes: [ ... × ≤40 ]` | `plShapeClean` (1689-1707): `k` (`PL_SH_KINDS` 1685: 30 presets + `text`, `pic`, `icon`), `x,y,w,h`, `rot`, `fh`, `fv`, `z` (behind the template's own drawing), `g` (group), `t` (words ≤600), `a1`/`a2` (arrowheads, `PL_SH_HEADS`), `ic` (icon name), `p` (picture index into `spics`), `f` (a format, no `lg`) | ribbon Insert, drawing on the preview |

Rules: `plValues` (1782-1792) = `plBase` (1750-1771: from a template's frame and styles via `plFrame`/`numOf`, else the house
values via `plThemeOf` 1609-1615) + `shape` + `set` + fitted lists. `plEmpty` (1645): a plan that holds nothing changes nothing.
`plInk` (1793) writes a token out. `plMid` (1795), `plMainOf` (1800). Removed earlier and read without: `design`, `layout`,
`set.rule`, fonts, text sliders.

### 2.5 Template data (`CO.read`, brand.js 1571-1585; the build's `slides.data()` gives the same block `sl-data`)

`{ frame:{w,h,title,subtitle,main,titleColor,font,footer,ground}, logo:{x,y,w,h,src?}, parts:{path: xml | {b64}}, slides:{cover?,
content, closing?} (each {xml, rels, dark?, plain?}), screen:{cover?, closing?} (drawings), template: name, found:{cover,content,
closing,marked}, back:{w,h,items}, colours:{accent1..6, dk1, lt1, dk2, lt2}, styles:{title,subtitle:{pt,c,b,al,f}} }`.

### 2.6 A cover or closing slide of its own (`one(z, which, name)`, brand.js 1320-1380)

`{ which, name, parts (every part prefixed cv-/cl-), slide:{xml (cover: roles title/by), rels, dark?, plain?}, screen:{w,h,ground,
items:[{svg, role?, sp?, box?} | {text:{x,y,w,h,ins,anchor,wrap,paras:[{al,ml?,ls?,runs:[{t,pt,c,f,b?,i?,o?,sp?,cap?,sh?}],look}],
rot?}, role?, sp?, box?}], plain, anim?, trans?}, masters, types, defaults, size:[w,h], of }`.
With `ids` on (it is, for `one`), **each shape of the slide is its own item with its cNvPr id (`sp`) and box** (RP.read 1209-1258,
`spidOf` 1261): this is the natural seed for "an uploaded cover becomes editable" (cc): pictures and drawn shapes are SVG
fragments, words are `text` notes with paragraphs and runs. `anim` (`animOf` 1510-1536: `{steps:[{on, fx:[{sp,p,c,k,d,x,at,dur,rep,name,as}]}], odd, skip}`)
and `trans` (`transOf` 1545-1567: `{m,d,s,name?}`) name shapes by the same `sp`.

### 2.7 What `plApply` writes into `sl-data` (brand.js 1827-1871) — the contract present.js reads

`frame.title/subtitle/main` get `x,y,w,h,pt,b,al,c,off` only where the plan gives them (`given`); `frame.main` never off (the
page needs a place: `plMainOf`); `frame.ground` when `house` or `set.ground`; and `frame.plan = { size?:[w,h], pg?:1, band?:{x,y,w,h,c},
logo?:{x,y,w,h}|{off}, num?:{x,y,w,h,pt,c}|{off}, tiles?:{...changed}, fmt?:{area: inked format}, boxes?, logos?:[{x,y,w,h,lg}],
shapes?:[{..., d: geometry, ip: icon paths}], pic? }`. `plUse` (shell.js 2693-2718) then adds `frame.plan.pic` (the ground
picture with fit and alpha), `frame.plan.logo.src`/`.pick` (the main logo or the one chosen), each `logos[i].src` (resolved from
the record's `logos`), and each `pic` shape's `src` (from `spics`). **`plApply` returns `sl` untouched when `!sl.frame`**.

### 2.8 Other keys of the screen

- `portal.theme-screen` (LOCAL, this device): `{ split: 25-72, full: bool, plView: "full" | "empty" }` (4023-4040, 3644).
- `portal.company-shared` (`CO_AT` 2835): the store stamp this browser last took; `sessionStorage[CO_AT]` guards one reload per stamp.
- Back up/Restore (`bkKeys` 2608) carry `portal.company`, `portal.themes`, `portal.theme-screen` is LOCAL (dropped by the
  workspace document, but bkKeys does not exclude it).

---------------------------------------------------------------------------------------------------------------------------

## 3. `templates/shell.js`: function by function

### 3.1 Entry points

| Name | Lines | What | Called by |
|---|---|---|---|
| Settings row `#set-co`, button `#set-company` | 1559-1565 | "Design themes · The default theme: <name>" + Open → `thOpen()`; not for a viewer; only when `CO` | Settings panel (`drawPanel`) |
| `PORTAL.shell.company` | 4319 | `{ open: thOpen, kept: () => coRec }` | (no caller found outside shell.js) |
| `PORTAL.shell.themes` | 4320 | `{ open: thOpen, list() -> { def, list:[{id,name}] } }` | (no caller yet: ready-made for "New slide › Select a theme") |
| `CO` | 2663 | `PORTAL.brand` when `PORTAL.brand.on && IN` (not in a file, not without the store of files) | gate of everything below |

### 3.2 Applying the default theme at boot (keep the idea, change the source)

| Name | Lines | What | Data | Survive / delete |
|---|---|---|---|---|
| `coUse(rec)` | 2664-2690 | Saves `coWas = { sl, mark }` (the build's `sl-data` and emblem, for the editor's "standard" view); lays the theme's own **template** (`tplOwn`) or the build's `sl-data`, **grafts** cover/closing (`CO.graft`), drops `tfonts`, puts the main logo into `sl-data.logo.src` and `fp-data.logo`, the emblem into every block's `mark`; fires `portal.brand` | record `company` | Template part **deleted**; the cover/closing graft, logo and emblem placement **survive in a new form** (see gaps G2, G5) |
| `plUse()` | 2693-2718 | Lays `CO.own().plan` over `sl-data` via `CO.plan.apply`; adds ground picture, logo sources, logo areas' sources, `pic` shapes' sources; drops `house` when the theme has a template; fires `portal.brand` | `portal.company.plan`, `coRec` | Survives as "apply the theme to slides"; must become per theme, not only default (G1) |
| `brandIn` | 2720 | `dataIn → IN.kept("company") → coUse → plUse` | | awaited at boot (6922) |
| `coWas`, `coRec` | 2663 | module state: the build's blocks before the theme; the default theme's record | | |

### 3.3 Tables and file readers (2755-2834)

| Name | Lines | What | Survive / delete |
|---|---|---|---|
| `CO_IC` | 2755-2766 | icon paths of the screen | redraw in the Madav system |
| `CO_SHADES` | 2768-2769 | the four colours on the screen: brand, strong ("Titles and figures"), ink ("Small coloured text"), deep ("Dark ground") (item h) | **survive** (mock Look › Colours) |
| `CO_PPT`, `CO_LOGOS` (8) | 2772 | accept list; max logos | `CO_PPT` survives for cover/closing; `CO_LOGOS` changes meaning (logo per box) |
| `CO_PICS` | 2773-2775 | the three a presentation program tiles: `template`, `cover`, `closing` | `template` row **deleted**; cover/closing move onto their canvases |
| `CO_LOGO` | 2776 | regex of an accepted picture data URI | survive |
| `coLogos(rec)` | 2777-2780 | the logos a record holds (list, else the one `logo`) | survive while old records are read; new logo boxes carry their own file |
| `coFound(f)` | 2781-2785 | "cover: slide 1, content: slide 2 (areas marked)…" under the template tile | **delete** (template) |
| `coAnimSay(box, sc)` | 2788-2799 | the lines "Its animations: n steps…", "Comes in with…", "Played as … : …", "n effects … not played" | **survive** (item y; mock 19 shows the cover's animations) |
| `in2(x)`, `coSvgUrl(t)` | 2799-2800 | inches as written; SVG → data URI | survive |
| `coPic(kind, f)` | 2801-2834 | reads a chosen file: cover/closing `.pptx/.potx` ≤40 MB → `CO.one`; template ≤80 MB → `CO.read`; emblem SVG ≤2 MB; logo SVG/PNG/JPEG ≤3 MB (SVG cleaned by `CO.clean`); refuses in words; checks a picture can be shown | cover/closing/logo **survive**; template branch **delete**; emblem branch only if the emblem stays kept |

### 3.4 The shared store (2835-2908) — survive, re-cut

| Name | Lines | What |
|---|---|---|
| `CO_AT`, `coStamp`, `coWords`, `coPost(what, body)` | 2835-2843 | stamp key; error with words; POST `/api/store?company=…` |
| `coSend(o, r)` | 2844-2863 | Sends template, cover, closing as 20 MB parts each under its own stamp (≤8 parts), then the settings: `names`, `colours`, `logos`+`main`, `emblem`, `gpic`, `spics`, `tpl`, `cover`, `closing`, `plan`, `terms`, `ops` |
| `coBusy()` | 2864 | not under a window (`.co-back`) or a presentation |
| `coTake(st)` | 2865-2908 | On a new stamp: GET settings, rebuild `o` (values) and `r` (files; fetches a file's parts unless this browser has that stamp, `CO.read` for the template, `CO.one` for cover/closing), keep both, set the stamp, **reload once** |
| called from | `shTake` 6709 | after each `/api/store` answer |

Only the **default** theme goes through the store ("the default is everyone's"); other themes stay in this browser. Survive:
the theme's values and files shared; delete: the `template`/`tpl` channel (G3).

### 3.5 `coOpen(T)` — the editing screen (2912-4184)

`T`: `{ name }` for the default theme (values from `CO.own()`, files from `coRec`), `{ id, name, mine, rec }` for another
(`OTHER_T`). Not for a viewer. One modal card (`.pz-back.co-back` > `.pz-card.co-card`, role dialog).

**State** (2914-2928): `d` = the names + `terms` + `colours` + `ops` (copied from `mine`); `own` (shades set by hand); `pics =
{ emblem, template, cover, closing }`, `busy`, `errs`; `logos`, `mainAt`, `touched` (file changes counter), `lgSaid`, `lgOver`,
`lgBusy`; `gpic`; `sigNow()`/`startSig` (dirty check); `builtSl`/`builtMark`/`builtLogo` (the build's, from `coWas`); `eff()` the
colours in effect (`CO.colours`, contrast rules); `names()` = `CO.merged(d)`; `live` (`<style id="co-live">`: the whole page takes
the colours being chosen, until Save or Cancel).

**Frame and keys** (2929-2948): `shut()` (removes `live`, the card, the key listener, the ribbon's popups, `#pl-menu`); `onKey`
(Escape: a font list, a ribbon popup or the menu shut first; typing a shape's words ends typing; a drawing tool or chosen shapes
are let go; else the screen shuts); backdrop click shuts; head (`.co-head`: chip, title = theme name, a line of hint, close `x`).

**Sections, in order** (`form`, 4012): Title, Brand colour, Look and slides, Logos/template/cover/closing.

| Part | Lines | Elements / ids | What | Fate in the new design |
|---|---|---|---|---|
| `sec(ic, title, kids, id)` | 2943 | `.co-sec` | a section | becomes a panel section (`mk-sec`) |
| Title (`nameGrid`, `fields`, `NAMEW`) | 2944-2962 | `#co-name` (only `name` shown; `short`, `product`, `productShort` inputs built, returned null) | typing sets `d.name = d.product`, clears the short forms | **survive**: mock Look › Theme › Name. Note: today this is the *company's/product's* name (bar, cover, file names); the mock calls it the theme's Name. Decide whether a theme's name and the product name are one value (G8) |
| Brand colour (`pick`, `sw`, `setBrand`, `hex`) | 2963-2966 | `#co-pick`, `.co-sw` | the brand colour through `PORTAL.colour` (circle → Colours window) | **survive** (Look › Colours › Brand) |
| "Set the shades yourself" (`ownT`) | 2967-2974 | `#co-own` | toggles `own`; on: all four shades editable (the emblem's two dropped); off: brand only | survive in spirit: mock says "The brand colour sets the other three by contrast, until you change one" (no switch: a change marks it) |
| Shades (`shadeRows`, `shades`) | 2975-2980 | `.co-shade[data-shade]`, each a `PORTAL.colour`, ratio `.co-ratio` ("4.5 : 1", ok/low) | the four colours with their contrast | **survive** (the ratio is not on the mock; keep or drop is a design choice) |
| Template accents (`accRow`, `accMark`, `accBack`, `accBox`, `accents`, `tplGiven`, `accPaint`) | 2983-2998 | `#co-accents`, `#co-acc-changed`, `#co-acc-back` | six accents of the template as swatches; a template taken makes accent1 the brand; "Changed"; "As the template has it" | **delete** (template) |
| `colourSec` | 2999-3002 | `#co-colours` | the section | → Look › Colours |
| Logos (`lgIn`, `lgAdd`, `lgRow`, `lgE`, `lgCount`, `lgBox`, `lgTake`, `lgPaint`) | 3003-3044 | `#co-file-logo`, `#co-logo-add`, `#co-logos`, `#co-logo-err`, `#co-logo-count`, `#co-lg`, `#co-logo-none`; tile `.co-lgt` (click = main), `.co-lgx` (remove) | up to 8 logos, several at once, drop on the row; one is the main logo | **delete as a section** (cc: "the logo will be selected by clicking on that box, not a separate upload section"); the logo's file moves into each logo box (upload only) (G5) |
| `slFrame(fr)` | 3045-3049 | `.co-fr` | a template's frame in small | delete |
| `STYLE_AL`, `slStyles(v)` | 3050-3059 | `#co-styles`, `.co-style[data-style]` | the template's title/subtitle styles in words | delete |
| `picGrid` (tiles for `CO_PICS`) | 3060-3082 | per kind: `#co-file-<k>`, `#co-choose-<k>`, `#co-drop-<k>`, `.co-tile[data-pic]`, `#co-anim-<k>`; `take(f)`; drop on the tile | template/cover/closing upload, remove, warnings (another size), animation lines | template **deleted**; cover/closing **move to their canvases** (Upload a presentation slide, or design from scratch) |
| `painters`, `tRow`, `tSeg` | 3083-3098 | `.co-seg` | the screen's repaint list; a row; a row of buttons | rebuild in the new panel's components |
| Currency (`CURS`, `curNow`, `curOther`, `curRow`) | 3099-3106 | `#co-currency`, `#co-cur` | **built but never inserted** in the form (off the screen since 8 December) | survive as data only (`d.currency` saved) — do not put back on screen |
| Words of the trade (`TERMW`, `tLang`, `termOf`, `termPut`, `termGrid`, `termLang`, `termSec`) | 3107-3140 | `#co-terms`, `#co-term-<k>`, `#co-terms-<k>`, `#co-terms-sec` | **built, never inserted** | survive as data only (`d.terms` saved untouched). The DOM code is dead; deleting it is a removal question for the owner (CLAUDE.md: "Off the screen is not out of the app") |
| Blocks of Ops KPIs (`OPS_NAME`, `opsNow`, `opsRows`, `opsKeep`, `opsPaint`, `addOwn`, `opsSec`) | 3141-3196 | `#co-ops`, `#co-ops-add`, `#co-ops-sec` | **built, never inserted** | same as terms |
| Slide plan state (`PL`, `pl`, `plStart`, `plSelA`, `plDrag`, `plSig`, `PL_W`, `PL_F`, `PL_IC`) | 3197-3213 | | `pl` = the plan being edited; `plSelA` the area chosen ("title" first) | survive as the Main canvas's model |
| `plSrc`, `plTheme`, `plP`, `plV`, `plB`, `plGet`, `plPut`, `plR`, `plOver` | 3215-3223 | | where the plan starts (the theme's template, else `builtSl`); values now and derived; `plPut` deletes a value equal to the derived one | `plSrc` loses its template branch (G2) |
| Area helpers `plList`, `plAt`, `plKeys`, `plLeast`, `plName`, `plHits`, `plClamp`, `plPlace`, `plInk`, `plTitleInk`, `plAdd`, `plFree`, `plNew`, `plDrop` | 3226-3273 | | areas by key (`title`, `subtitle`, `main`, `logo`, `num`, `box<i>`, `lgo<i>`); never off the slide, never on another area, never below the least size; first free place; max 12 boxes / 7 extra logos | **survive** (canvas rules; mock: drag to move, pull an edge to size) |
| `plMark`, `plSeg`, `plRow`, `plSlide`, `plTick`, `plSwatches` | 3274-3319 | `.pl-mk` (changed, back to derived), `#pl-<n>` sliders/switches | a changed value is marked and its arrow gives it back | marks survive (mock: "Every value above is derived until you change it", "Back to the house look") |
| Ribbon glue `plSay`, `plClip`, `plBrush`, `PL_TXT`, `plFmtOf`, `plTidy`, `plFonts`, `plFontOf`, `plNumPt`, `plIsLogo`, `plFmtVals`, `plRbState`, `plFmtSet`, `plFmtCopy`, `plFmtLay`, `plCopy`, `plPaste`, `plAct` | 3320-3404 | | what the ribbon shows for the area chosen (values, changed, `has`, `actions`); a value from the ribbon kept where it belongs (place as a drag; title/subtitle text in `set`; else `fmt`); format painter; copy/paste/duplicate/remove | the **values and rules survive** (panel reads/writes the same names); `plRbState` becomes "what the Properties panel shows for this object" |
| Shapes `plSel`, `plEdit`, `RB`, `PL_TXT0`, `spics`, `plShs`, `plIsLine`, `plHolds`, `plShName`, `plShDefault`, `plSizeOf`, `plMembers`, `plSelShapes`, `plPickS`, `plShNew`, `plShTidy`, `plShDrop`, `plBoxOf`, `plBlocks`, `plOrder`, `plGroup`, `plAlign`, `plShCopy`, `plShPaste`, `plShRb`, `plShSet` | 3405-3508 | | shapes chosen (Shift adds, marquee), order by blocks (groups stay together), group/ungroup, align/distribute, copy/paste, the panel state for shapes, a value set on every shape chosen | **survive** (mock 10, 14-16); `plShName` reads `RB.SHAPES`/`RB.ICON_NAMES` (G4) |
| Shape pictures `spIn`, `spTake`, `plUsedPics` | 3509-3531 | `#pl-pic-file` | PNG/JPEG/WebP/SVG ≤3 MB into `spics` (≤8), a `pic` shape placed in the middle | survive (Picture on the insert bar) |
| `plShAct(n, arg)` | 3532-3551 | | Insert (`draw`, `pic`, `icon`) and the order/arrange actions | survive as the insert bar + panel actions |
| `plRb` = `PORTAL.ribbon({...})` | 3552-3557 | `#pl-rb` | sections font, insert, paragraph, box, size, order, arrange; `art` draws a shape kind by `PL.geom`; `fonts()` the house fonts then the device's; `onChange` → `plShSet`/`plFmtSet`; `onAction` → `plShAct`/`plAct` | **deleted** (cc); every capability moves to the Properties panel and the insert bar |
| Areas off the slide `plBack`, `plBackRow` | 3558-3567 | `#pl-areas`, `#pl-add-<a>`, `#pl-back-row` | a button per area that is off brings it back | survive (mock Look › "Areas of the Main template": Title, Subtitle, Main, Page number switches) |
| `plAll`, `plFrom` | 3568-3576 | `#pl-back-all`, `#pl-from` | "Back to derived" (formats too; drawn boxes/logos stay); a sentence of where values come from | survive ("Back to the house look") |
| `plShape`, `plMarkShape` | 3577-3579 | `#pl-shape-row` | 16:9 or 4:3 | **open question**: cc says "a fixed 16:9 canvas"; "From scratch is a blank 16:9 slide". Keep 4:3 or not: ask (G9) |
| Ground `plGround` | 3580-3584 | swatches: the theme's tile, page, the brand's dark shade, the dark page; + any colour | | survive (Look › Ground › Colour) |
| Ground picture `gpErr`, `gpIn`, `gpAdd`, `gpRm`, `gpName`, `gpE`, `gpTake`, `gpFit`, `gpA`, `gpRows` | 3585-3616 | `#pl-gpic-file`, `#pl-gpic-add`, `#pl-gpic-rm`, `#pl-gpic-name`, `#pl-gpic-err`, `#pl-gpic-fit`, `#pl-gpic-a`, `#pl-gpic-row/-fitrow/-arow` | PNG/JPEG/WebP/SVG ≤5 MB; Fill/Fit/Stretch/Tile; transparency | survive (Look › Ground › Picture, Fit, Transparency) |
| `plGrp` | 3617 | `.co-grp.pl-grp` | a group | → panel section |
| Slide tiles `T_IC`, `plTileRows` | 3618-3633 | `#pl-tiles-r`, `-box`, `-small`, `#pl-tiles-ends`, `-ctl`, `#pl-tiles-shadow`, `-border`, `-pad`, `-gap`; `#co-g-tiles` | nine values (item v), slides only | survive (Look › "The slides' tiles", all nine on the mock) |
| `planSec` | 3634-3641 | `#co-plan-sec`, groups `#co-g-areas`, `#co-g-ground`, `#co-g-tiles` | "Look and slides" | → the Properties panel with nothing chosen ("Look") |
| Preview `plRx`, `plRy`, `plStage`, `plTip`, `plWrap` | 3642-3643 | `#pl-slide`, `#pl-wrap`, `#pl-tip`, `.pl-corner` ("in") | slide at its true shape, rulers top/left, measure tip | **survive** (cc: "keep the canvas with its rulers in inches, its grid") |
| `plView`, `plViewSeg` | 3644-3646 | `#pl-view` | With content / Empty layout (kept in `portal.theme-screen`) | **not on the mock** (the mock shows content on Main); a removal question (G9) |
| `plMeas` | 3647 | `#pl-meas` | "10 × 5.63 in · 16 : 9" | survive or drop |
| `plTicks` | 3648-3658 | `.pl-tk`, `.pl-edge`, `.pl-num` | a ruler: tick each tenth, longer each half, a figure each inch, the chosen object's edges marked | survive |
| `plBoxCss`, `plTextCss`, `a0font` | 3659-3678 | | an area's format as CSS (preview only; the slides use `fmtCss` in present.js) | survive |
| `plPaint` | 3679-3749 | `.pl-area[data-area][data-in][data-chg]`, `.pl-tag` (name; measures `.pl-tm` on hover), `.pl-lgw`/`.pl-lgimg`, `.pl-numtx`, `.pl-tx`, `.pl-tiles`/`.pl-t` (sample tiles: "Cost this year 4.2M", "By month", "In short", "People 312", "Projects 48"), handles `.pl-h-<8>`, `.pl-x`, `.pl-gpic`, `.pl-band`, `.pl-blank` | draws the slide: ground, ground picture, shapes behind (`z`), the template's own drawing (`P0.under`), band, shapes in front, every area with its sample content | survive as the canvas painter; the `under` (template) branch goes |
| `plShQ`, `plShapesDrawn`, `plShapeFrames` | 3750-3787 | `.pl-shp[data-shp]`, `.pl-sx[data-shape]` (+ `.pl-rot`), `#pl-sed` (words typed on the shape) | shapes drawn by `PORTAL.shell.present.shape` (so screen = slide), frames over them to choose, move, size, turn | survive |
| `plStartEdit`, `plEdFocus`, `plEndEdit` | 3788-3801 | | typing a shape's words; an empty text box goes away | survive |
| `plAlignCss`, `plFill`, `plTipAt`, `plFocus` | 3802-3814 | | | survive |
| Pointer `pointerdown`/`pointermove`/`plUp`/`plGhost`/`plShMove`/`plShUp`, `dblclick`, `keydown`, `focusin` | 3815-3976 | `.pl-ghost`, `.pl-mq` | draw (Box tool, a missing area, a shape kind), move, size (8 handles), turn (Shift 15°), snap 0.1 in (Alt free), marquee, format painter, second click picks the area under a shape; keys: arrows (Alt 0.01, Shift sizes), Delete, Ctrl+C/V/D/G (+Shift ungroup), Enter/F2 type, Escape | survive (all of it is the canvas's direct manipulation) |
| Right-click `plMenu`, `plMenuShut`, `contextmenu` | 3978-3999 | `#pl-menu` (`.pl-menu`), icons from `PORTAL.ribbon.IC` | Copy, Paste, Duplicate, Remove; for shapes also Bring to front, Send to back, Group, Ungroup | survive (mock 16); icons must leave `PORTAL.ribbon.IC` (G4) |
| `ResizeObserver` on `plWrap` | 4001 | | repaint on resize | survive |
| Tools `plTool`, `plToolB` (Box), `plLogoB` (Add a logo area) | 4003-4006 | `#pl-tool-box`, `#pl-add-logo-area` | | Box: **open** (the mock's insert bar has no "Box": Text, Shape, Table, Chart, Picture, Icon, Logo) (G6); Logo: becomes the **Logo** button (a logo box, upload only) |
| `plSayEl`, `plRbBox`, `plPrev` | 4007-4010 | `#pl-say`, `.pl-rbw`, `#pl-prev` (`.pl-ph` head: "Slide", measure, tools, view seg) | | the status line survives; the ribbon box goes |
| `form` | 4012 | `.co-form` | the left column: Title, Brand colour, Look and slides, uploads | → the Properties panel |
| Front page band preview `band`, `tile` | 4014 (+ painted 4085-4099) | `.co-band`, `.co-logo`, `.co-bt`, `.co-bpic`, `.co-bm`, `.co-mini` ("A dashboard tile": built, not shown) | the front page band as the front page draws it (item m) | **code deleted** (cc: "the band preview's code is deleted"; the band itself, its pencil and Settings' switch stay) |
| Cover/closing preview `slides` | 4014 (+ painted 4100-4110) | `.co-slides`, `figure.co-slide[data-slide]` | thumbnails of the cover and closing in use (own, else the template's, else "The standard slide is in use") | → the strip's Cover and Closing thumbnails |
| `prev` | 4015 | `aside.co-prev` | the right column | → the canvas area |
| Foot `save`, `cancel`, `reset`, `note` | 4016-4019 | `#co-save`, `#co-reset` ("Back to the build's settings", confirm on second click), `.co-note` ("Shared with everyone who signs in." / "Kept in this browser only.") | | Done/Saved on the mock's top line; reset → "Back to the house look"? (the build's settings and the house look are not the same thing today) (G7) |
| Full screen and split `scr`, `body`, `split`, `scrKeep`, `splitSet`, `fullB`, `fullSet` | 4020-4040 | `#co-split` (drag, arrows), `#co-full` | this device's | the new screen is full-screen by nature; the split becomes the panel's width (keep it this device's) |
| `paint()` | 4043-4128 | | repaints: `live` CSS, painters, names' placeholders, colours and ratios, `accPaint`, `lgPaint`, the three tiles (status "Yours: <name>", warnings when a slide of its own has another size (`CO.sameSize`), animation lines, thumbnails with Replay `#co-replay-<k>` via `P.thumb(..., play)`), band, the two slide thumbnails; Save enabled when something changed | split between the canvas painter and the panel painter |
| `bad(t)` | 4129 | | an error in the foot | |
| `doSave()` | 4130-4171 | | builds `o` (names, colours, terms, ops, plan) and `r` (template/cover/closing lean, emblem, gpic, spics, logos + main); default: `IN.keep(r,"company")` / forget, `localStorage[CO.KEY]`, trail line, **`location.reload()`**; other theme: `thPut` then `thOpen()`; with the store: `coSend` first, refuses when a file's bytes are missing ("Choose … once more") | survive in a new form: the mock shows **Saved** (as you go) and **Done**; a reload per change would not be smooth (G7) |
| `doReset()` | 4172-4180 | | two clicks; other theme: `thPut(id,{},{})`; default: forget record + `portal.company`, reload; with the store: POST `{cleared:true}` | survive as "Back to the house look"/standard |
| Open | 4181-4183 | | `paint()`, slide-in, focus on the name | |

### 3.6 The list of themes (4185-4318)

| Name | Lines | What | Fate |
|---|---|---|---|
| `TH_KEY`, `TH_STD` | 4192 | `"portal.themes"`, `"std"` | survive |
| `thId`, `thName`, `thWrite` | 4193-4195 | id `t` + 7, name ≤60 | survive |
| `thRead()` | 4196-4209 | 2.3 | survive |
| `thOf`, `thFiles` | 4210-4211 | the entry; its files (default → `company`, std → null, else `theme:<id>`) | survive |
| `thHouse()` | 4217-4221 | a new theme: `{ plan: { house: 1, set: {} }, colours: { brand: PORTAL.theme.accent } }` (item a) | **survive and grow**: a new theme must start with the house theme's default **Cover, Main and Closing** (cc) |
| `thCopy(name, from)` | 4222-4229 | new (from = null → `thHouse`) or duplicate (values + files) | survive |
| `thPut(id, o, r)` | 4230-4235 | save a non-default theme (values in the list, files in `theme:<id>`) | survive |
| `thRemove`, `thRename` | 4236-4237 | remove (not the default), rename | survive |
| `thDefault(id)` | 4240-4262 | swap: the old default's values/files go under its own name, the new one's into `portal.company`/`company`; with the store, sends the new default first (`coSend`, or `{cleared}` for Standard); returns whether to reload | survive; its meaning narrows once a presentation and a slide carry their own theme (cc: "A presentation has a theme its new slides take; any single slide can be switched"; mock 2 shows "Default · Every new slide wears it") |
| `thEdit(id)` | 4263-4267 | opens `coOpen` with the right `T` | → opens the new screen |
| `TH_IC`, `thOpen()` | 4268-4318 | `#th-win` (`.pz-card.sx-card.th-card`), rows `#th-rows .th-row[data-id]` (`.def`, `.std`): `.th-star` (default), `.th-sw` (colour), `.th-name` (click opens; Standard: makes "My theme" and opens it), `.th-ren`, `.th-edit`, `.th-dup`, `.th-x` (disabled for the default); `#th-new-name`, `#th-new`; `.th-note` | **survive** (mock 4: a dialog over the screen, each theme with a slide thumbnail instead of a colour dot, "Standard · The build's own look · duplicate it to change it", "Default · 3 presentations wear it", star, Rename, Duplicate, Remove, New theme, "A new theme starts in the Madav house look") |

### 3.7 Pieces outside the theme screen that it relies on (all survive)

- `PORTAL.colour` (144-424): the colour circle and the Colours window (`#cw-*`, item z; the owner: "this will be the standard window").
  The theme uses it for the brand colour, the four shades, the ground and (via the ribbon) every format colour.
- Font list (`DEV_COMMON` 1377, `devHas` 1384, `fontGroups` 1600, `fontOpen` 1632, `PORTAL.shell.devFonts` 1612): the ribbon's
  font menu (house fonts first, then the device's). Mock 17 keeps a font menu.
- `PORTAL.shell.present.thumb/under/logoArt/shape` (present.js 2208-2240): the preview draws exactly as a slide draws.
- `wrote(...)` (the activity trail) on save, default, make, remove.
- New slide today: `slNew(o)` (4384) with `SL_LAYOUTS` (4349-4356: text, two, figs, steps, say, blank) and the reader's own
  layouts (`portal.slide-layouts`); `slMake` (4362); `PORTAL.shell.slides` (6552); the section's "New slide" tile (`ownSlides`
  in `views/home.js` 852). cc replaces the window's content with "Select a theme" (cards) / "From scratch".

---------------------------------------------------------------------------------------------------------------------------

## 4. `templates/brand.js`: the rules

### 4.1 Survive (used by the canvas, the slides, the store's twin or other features)

| Name | Lines | What / who else uses it |
|---|---|---|
| `colours(given)`, `css(c)`, `contrast`, `rgb`, `hexOf`, `darken`, `luminance` | 43-63 | the shades by contrast; the tokens; used by boot `texts`, the screen, `PL.ink` |
| `tRgba` (`rgba`) | 65-71 | a colour as written → rgba; `plThemeOf` |
| `mark(svg)`, `clean(svg)` | 72-80, 1975-1978 | an emblem as shown; an SVG with nothing that can act (logos, pictures) |
| `unzip`, `b64`, `parse`, `El` | 81-160 | the presentation program reader's ground floor; **also used by `templates/deckin.js` 107** (Bring in a presentation) |
| `order`, `chain`, `layoutOf`, `roles`, `typed`, `marks`, `plain`, `special`, `Reader` (`RP.*`), `preset`, `adjusts`, `patternMarks`, `spidOf` | 198-1261 | drawing a presentation slide (cover/closing of its own, and the build's twin). `preset` is compared with `draw.py` (`tests/test_brand.py`, `tests/templates/Forms.pptx`) |
| `one(z, which, name)` | 1319-1381 | **the cover/closing upload** (2.6); `PORTAL.brand.one` |
| `graft(data, x)` | 1382-1415 | lays an own cover/closing into a template's package (on screen `screen[which]`, in the file `slides[which]` + parts + master ids). **Needs a base package with `parts`, `ppt/presentation.xml`, its rels with `@@SLIDE_RELS@@` and `[Content_Types].xml` with `@@SLIDE_TYPES@@`** (G2) |
| `sameSize` | 1416 | another size is placed as it is and said |
| `AN_*`, `anOut`, `anLocal`, `anMs`, `anDelay`, `anPars`, `anPath`, `anEffect`, `animOf` | 1427-1536 | the cover's animations (item y) → `PORTAL.brand.anim`; played by `anPlay` in present.js |
| `TR_*`, `transOf` | 1537-1567 | the slide's own transition → `PORTAL.brand.trans` |
| The plan rules: `PL_AREAS`, `PL_MARKS`, `PL_ALL`, `PL_AL`, `PL_TOKENS`, `PL_SHAPES`, `PL_FITS`, `PL_ENDS`, `PL_NUM`, `PL_TILE`, `PL_TILES`, `PL_LEAST`, `PL_HOUSE`, `PL_SPOT`, `plThemeOf`, `r2`, `plColour`, `plOne`, `plClean`, `plEmpty`, `PL_FONT`, `PL_FMT_AREAS`, `PL_BOXES`, `PL_LOGOS`, `PL_FMT`, `PL_FMT_ONE`, `PL_FMT_ON`, `PL_FMT_COL`, `PL_LEAST_BOX`, `PL_LEAST_LOGO`, `plFmt`, `plPlaceOf`, `plExtra`, `plExtraNone`, `PL_SHAPES_MAX`, `PL_SH_LINES`, `PL_SH_HEADS`, `PL_SH_KINDS`, `plShapeClean`, `plHead`, `plGeom`, `plFitList`, `plFmtInk`, `plBase`, `plShapeOf`, `plFit`, `plValues`, `plInk`, `plMid`, `plMainOf`, `numOf`, `plFrame`, `plApply` | 1595-1871 | the Main template's model and how it is laid on slides. **Twin in `functions/api/store.js` (142-220): change the two together.** |
| `KEY`, `NAMES`, `own`, `word`, `merged`, `TERM_LANGS`, `plural`, `termWord`, `forms`, `terms`, `OPS`, `OPS_JOINS`, `ops` | 1879-1953 | the company's values (twin: `engine/company.py`, compared in `tests/test_brand.py`, `tests/test_company.py`) |
| `jsonEnd`, `TOKENS`, `texts(c)`, `setNames`, boot `here`/`BUILT`/`mine` | 1954-1984 | **the default theme's names and brand colour applied before anything is drawn** (the brand colour stays the app's accent: item v, aa) |
| `PORTAL.brand` | 1985-2002 | `colours, css, mark, clean, unzip, contrast, read, one, graft, sameSize, derived, SCHEME, anim, trans, plan:{clean, empty, values, base, apply, ink, mid, mainOf, shapeOf, frameOf, numOf, themeOf, fmt, shape, geom, SHAPES_MAX, SH_KINDS, SH_LINES, SH_HEADS, LEAST_BOX, LEAST_LOGO, BOXES, LOGOS, AREAS, MARKS, ALL, FITS, TOKENS, LEAST, TILES}, special, fixed, KEY, NAMES, own, merged, terms, plural, ops, OPS, built, rgba, on` |

### 4.2 The template reading: what the "template is deleted altogether" reaches

| Name | Lines | What | Note |
|---|---|---|---|
| `marked`, `phOf`, `places`, `titleOf`, `r4`, `held`, `three`, `found`, `spots`, `sizeOf`, `groundOf`, `frame`, `logo`, `back`, `pkg`, `top`, `emu`, `screen` | 211-455, 1262-1267 | find the cover/content/closing, the three areas, the logo's place, what the template draws behind, the package for the presentation file | `three`, `pkg`, `frame` etc. serve **`read` only** (`one` uses `order`, `chain`, `marks`, `plain`, `special`, `roles`); `special` is also the build's twin check (`PORTAL.brand.special`, `tools/check-template.mjs`) |
| `NO_CONTENT`, `NO_SLIDES`, `TYPES`, `KINDS`, `PRES`, `FOOT` | 163-176 | messages and package constants | `PRES` is used by `one` too |
| `SCHEME`, `coloursOf` | 1272-1278 | the template's colour scheme | **delete** (only `read`, the accents) |
| `styleOf1`, `stylesOf` | 1279-1302 | the content slide's title/subtitle styles | **delete** (only `read` and `plBase` via `derived`) |
| `derivedClean` (`PORTAL.brand.derived`) | 1303-1318 | cleans `colours`/`styles` | delete with them (callers: shell.js 2986, 2987, 3052, 3215; brand.js `plApply` 1829 passes `derivedClean(sl).styles` to `plValues`: rewrite `plApply` to start from the house default) |
| `NOT_DECK`, `said`, `read(bytes, opts)` | 1569-1585 | `PORTAL.brand.read` | delete; callers `coPic` 2813, `coTake` 2897. Tests: `tests/test_brand.py` 65-140, `tools/check-template.mjs` |
| "Layouts leftovers" | none found | `layouts`, `onLayout`, `layAt`, `read(..,{layouts})`, `plan.layout`, `plan.design` were deleted on 9 December; only the read-without remain (`plClean` ignores them; store test 126-129 sends them; walkthrough 5180/5376 asserts `#pl-designs`/`#pl-layouts` are absent) | keep the "read without" checks or drop them with the screen |

Python twins the template deletion reaches (the build reads no slide template): `engine/build/slides.py` (`data()` 703-710 reads
`company.path("template")`; returns `{}` without one), `engine/build/draw.py`, `engine/company.py` (`"template"` 13, 327), the
settings `portal.config.json` 52 (`assets/template/DTC_Template.pptx`) and `tests/company/portal.config.json` 9
(`tests/templates/Focus.pptx`), `tests/test_template.py`, `tests/test_draw.py`, `tests/test_brand.py`, `tools/check-template.mjs`,
`engine/build/fonts.py` (Poppins carried for the slide template), `docs/company-settings.md` ("What a slide template must hold"
214-288), CLAUDE.md "The slide template". **`special`/`preset` must survive for the uploaded cover/closing** even when the build
no longer reads a template; their Python twin then has nothing left to compare against except the tests' own fixtures.

---------------------------------------------------------------------------------------------------------------------------

## 5. `functions/api/store.js`: the shared copy

| Name | Lines | What | Fate |
|---|---|---|---|
| header comment | 1-31 | contract: GET stamp, GET settings, GET/POST template parts, POST settings or `{cleared}` | rewrite the template lines |
| `CO`, `CO_AT`, `PART` (20 MB), `PARTS` (8), `HEX`, `SHADES` (6), `NAMES`, `tplKey`, `tplAt` | 67-71 | keys and limits | survive (parts serve cover/closing) |
| `company(sent, by, now)` | 73-140 | keeps only: names, terms, ops, colours (6 shades), `logos`+`main` (8, 12 MB), `spics` (8, 12 MB), `gpic` (7 MB), `cover`/`closing` stamps, `logo`, `emblem` (2.2 MB, scripts stripped), `tpl`, `plan` | `tpl` **delete**; logos → per logo box (G5); add new Look values (G10) |
| `PL_*` twins, `planOne` | 142-163 | strict copy of `plOne` | change with brand.js |
| `plan(p)` | 164-172 | strict copy of `plClean` (null when empty) | change with brand.js |
| `PL_FONT`, `PL_FMT_*`, `planFmt`, `planPlace`, `planExtra` | 174-200 | twins of `plFmt`, `plPlaceOf`, `plExtra` | change with brand.js |
| `PL_SH_*`, `planShape` | 201-220 | twin of `plShapeClean` | change with brand.js |
| `editor(roles, by)`, `rolesOf` | 222-237 | only an editor saves | survive |
| `stampOf` | 238 | `{ at, by, cleared, tpl }` | drop `tpl` |
| `companyAsk` | 240-269 | GET settings / a part; POST a part (≤20 MB) or the settings (≤16 MB); refuses settings that name parts not all there (`FILES`: `tpl`, `cover`, `closing`); deletes parts no longer named | drop `tpl` from `FILES` |
| `onRequest` | 323-337 | routes `?company=`, `?templates=`, else actions/trail + stamps | survive |

Checks: `tools/check-store.mjs` 31-202 (template in parts 50-63, logos/cover/closing 64-89, roles 90-97, dropped theme values
98-105, terms 106-120, plan 121-154, fmt/boxes/logos 155-176, shapes 177-202), run by `tests/test_store.py`; walkthrough
"Shared company settings" (check-served 2946-3035) uploads `Midnightblue.pptx` as template (2982) and `Opening.pptx` as cover (2987).

---------------------------------------------------------------------------------------------------------------------------

## 6. `templates/present.js`: who reads what the theme writes (keep the contract, or move it)

`retake()` (19-27): one global `T` (sl-data) and `F` (`T.frame` or a built-in default frame), re-read on `portal.brand`.
`fontSet` (34-37): slide titles in the house title font, the rest in the reading font (no template font).

| Function | Lines | Reads | Role |
|---|---|---|---|
| `picFill`, `logoArt` | 370-394 | `F.plan.pic`; `T.back` logo item | the ground picture on screen; the template's own logo drawing |
| frame of a slide (in `frame`/`mark` area) | 395-430 | `F.plan.logo`, `F.plan.num`, `T.logo`, `T.back` | the logo (`LGSRC`: area's chosen, else the template's, else the main), page number `.pz-num`, `.pz-under` |
| `slideOf(box, d, title, by, parts)` | 499-535 | a drawing (`screen[which]`) | draws a cover/closing (also for `thumb`) |
| `anPlay`, `anFrames` | 536-700 | `d.anim` | the cover's animations (item y) |
| `dressUnder`, `dressSpecial` | 729-760 | | dark ground readability (closing `plain`) |
| `frame(host)` | 786- | `F`, `F.plan` | lays a page out as a slide |
| `groundOf(id)` | 1202-1240 | `F.ground`, `F.plan.pg` | the show's ground vs the theme's |
| `plCorner`, `fmtOf`, (1252-1300), `planDrawn` | 1241-1301 | `F.plan.tiles`, `F.plan.fmt`, `F.plan.boxes`, `F.plan.logos`, `F.plan.band`, `F.plan.shapes` | areas' formats, boxes, logo areas, shapes on screen |
| `shapeEl(q, px, font)` | 1302-1372 | a shape description | one shape drawn (also the editor's, via `present.shape`) |
| `unlift`, `liftPlace` and the boxes' placing | 1373-1422 | `F.plan.boxes` | the slide's tiles flow into the boxes |
| `planLogos`, `planShapes` | 1423-1504 | `F.plan.logos`, `F.plan.shapes` | presentation program: logo areas, shapes as presets |
| `plTiles(host)` | 1505- | `F.plan.tiles`, `fmtOf("main")` | the slides' tiles (item v), under `:host([data-present])` only |
| `fileGround` | 1884- | | ground in a presentation program |
| `plShapes` | 1966-2008 | `F.plan.shapes` | |
| `planLogo`, `withMarks`, `planNum`, `planPic`, `withPic` | 2009-2069 | `F.plan.logo/num/pic`, `F.plan.size` | the logo, number and ground picture in a presentation program |
| `exportDeck(meta, tell, pages)` | 2070-2200 | **`T.parts` (rejects without: 2072)**, `T.slides.cover/content/closing`, `sl.content.dark`, `F.plan.size` (2157) | the presentation file is the template's package with pages added |
| Download window | 212 | `T.parts ? asDeck : null` | **no presentation program choice without a template package** |
| `S.present.thumb/under/logoArt/shape/look...` | 2208-2271 | | the editor's drawing helpers |

---------------------------------------------------------------------------------------------------------------------------

## 7. The format ribbon (`templates/ribbon.js`), as far as the theme uses it

To be deleted (cc: "once the panel is built, the format ribbon is deleted from the codebase: its code, styles, words, checks;
every capability moves into the panel's sections"). What the theme screen gets from it, which must find a new home:

- **The capability list** (its header, ribbon.js 1-37): value names `font, pt, b, i, u, s, c, hl, va, al, an, lh, ls, list, ind,
  sb, sa, fill, fill2, fa, ln, lw, ld, pad, r, sh, fit, dir, x, y, w, h, lg, rot, fh, fv, z, a1, a2`; actions `painter, astpl,
  copy, paste, dup, remove, draw, pic, icon, rotl, rotr, fwd, bwd, front, back, group, ungroup, align (left/center/right/top/middle/
  bottom/h/v)`. Every one of these is set somewhere on the theme's Main today and must be reachable in the Properties panel or the
  insert bar / right-click.
- **Data galleries the slides themselves need**: `ICONS` (87, icon paths; **`plApply` reads `window.PORTAL.ribbon.ICONS` at
  brand.js 1861 to give an icon shape its drawing `ip`** — delete the ribbon and every icon shape vanishes from slides), `ICON_NAMES`
  (108; `plShName` 3413), `SHAPES` (113; the families and names; `plShName`), `HEADS` (122), `NUMS` (120, the limits), `IC`
  (`PORTAL.ribbon.IC` for the right-click menu icons, shell.js 3991). Move these to a home that outlives the ribbon (e.g. brand.js,
  beside `PL_SH_KINDS`) (G4).
- Other users of the ribbon (not the theme, but deleted with it): the studio's `stRibbon` (shell.js 547-560, `#st-rb`, dashboards
  and slides of one's own), `widgets.js` 2191-2373 and 3632-3973 (`fx`, `runs`, `FXK`, the component window's `#wg-p-rb`). cc:
  "the ribbon's Font and Box settings move into a dashboard's tile pane on the right". Not mapped here.

---------------------------------------------------------------------------------------------------------------------------

## 8. Styles (`templates/shell.css`)

| Lines | Block | Fate |
|---|---|---|
| 659-692 | "your company": the two-column card, sections, rows | replace |
| 693-791 | Blocks of Ops KPIs rows (`.co-ops`, `.co-orow`…) and terms grid | used by dead DOM only (3.5): goes with it if the owner says so |
| 792-806 | uploads (logos row, tiles) | replace |
| 807-863 | cover/closing animated tile, Replay, lines (`.co-replay`, `.co-anim`, `.co-anl`) | the look moves to the Cover/Closing canvas |
| 864-889 | "Settings > Your company: the theme" rows, segs | replace |
| 1382-1399 | the Design themes list (`.th-*`) | restyle (mock 4: thumbnails) |
| 1400-1411 | full screen `.co-whole`, split `.co-split` | replace |
| 1412-1512 | slide plan: band, section, preview, rulers (`.pl-rx/.pl-ry/.pl-tk/.pl-num/.pl-edge`), areas (`.pl-area`, `.pl-tag`, `.pl-tm`, handles), ghost, tip | the canvas's look, redrawn in the Madav system |
| 1513-1546 | review b-i: steppers, text colour, ground picture, logo/number areas | replace |
| 1547-1651 | one colour control + Colours window | **keep** (item z) |
| 1652-1733 | the ribbon | delete |
| 1734-1741 | ribbon under the studio Add row | delete (other mapper) |
| 1742-1769 | ribbon on the theme's preview | delete |
| 1770-1787 | Insert and Rotate-and-order galleries | redraw for the insert bar's menus |
| 1788-1810 | shapes on the preview (`.pl-shp`, `.pl-sx`, `.pl-rot`, `.pl-sed`) | keep the behaviour, redraw |
| 1811-1818 | the band preview (`.co-band`, item m) | **delete** (cc) |
| 1819-1822 | `.pz-lgos`, `.pz-plbox` on a slide | keep (slides) |

Rule from CLAUDE.md: write plain values, then `python3 tools/tokens.py` (no stylesheet writes a value; `tests/test_theme.py`).

---------------------------------------------------------------------------------------------------------------------------

## 9. The walkthrough blocks that check it (`tools/check-served.js`)

Helpers: `CO_OPEN(pg)` (38-45: `#set-company` → if no non-standard default, duplicate Standard `.th-row.std .th-dup` and star the
last row → `.th-row.def .th-edit`); `CW_SET(pg, sel, hex)` (48: the Colours window's Custom tab `#cw-tab-cus`, `#cw-hex`, `#cw-ok`);
`SL`, `FOUND`, `ENDPICS`, `TITLEC`, `BRAND` (49-51) read from the template in `sl-data`. Run one with `node tools/check-block.js
"<first comment line>" "<next block's first comment line>"`.

| Lines | Block (its first comment words) | Touches | After the redesign |
|---|---|---|---|
| 1831-1873 | "a downloaded HTML presentation: cover, the chosen pages, closing slide" | the template's cover/closing | must hold with the house default cover/closing |
| 1945-2031 | "A slide of the reader's own in the Organization section" | New slide window (`#slide-title`, layouts) | rewritten for New slide › Select a theme / From scratch |
| 2564-2615 | "The show" | grounds vs the theme's | holds |
| 2946-3035 | "The company's settings shared through the same store" | `CO_OPEN`, `#co-file-template` (2982), `#co-file-cover` (2987), `#co-save`, `#co-reset` | rewrite: no template; cover via its canvas |
| 3551-3586 | "Any template: the cover and the closing slide are drawn from the template's own parts" | `SL.screen` | becomes the house default cover/closing, or goes with the template |
| 3633-3685 | "Words of your trade, in Settings > Your company" | sets `portal.company.terms` directly, `CO_OPEN` 3644/3678 | holds (terms are data) |
| 3686-3788 | "Ops KPIs from any sources" | sets `ops`, `CO_OPEN` 3709/3779 | holds |
| 3789-3952 | "Your company, in Settings" | names, colour at once (`#co-pick`), `#co-file-template` refusals (3806, 3810), Save, `#co-reset` | rewrite (no template) |
| 3953-4006 | "Any template's contract" | `#co-file-template` with LibreOffice templates (3964) | delete with the template |
| 4007-4036 | "More forms on a cover" | `Forms.pptx` as template (4020) | move to "a cover uploaded is drawn form by form" (the cover upload still uses `special`/`preset`) |
| 4037-4105 | "The template's limits, closed" | `Limits.pptx` (4056) | mostly delete; the "title in the house title font" part holds |
| 4904-5054 | "A design theme's uploads and what its template gives" | `#co-file-logo`, `#co-logos`, refusals on each tile (4960-4962), `Focus.pptx` template (4968), accents, styles, cover/closing (4986-4991), a presentation program parts | rewrite: logo box upload, cover/closing on canvases |
| 5055-5143 | "A cover's animations" | `#co-file-cover` (5084), `#co-anim-cover`, `#co-replay-cover`, presentation file, a presentation program keeps the timeline | **keep** (cc keeps animations; the tile moves to the Cover canvas) |
| 5144-5283 | "A design theme's slide plan" | rulers, grid, no designs/layouts (5180), drag, fields follow, overlap, marks, two views, areas off/added/drawn, present and export, title place on screen and in a presentation program, template layout dragged (5244), tiles worn by a slide never the app | rewrite on the new canvas; the template part goes |
| 5284-5348 | "Settings' Font" | Settings' font dropdown | holds (not the theme) |
| 5349-5477 | "A design theme's review (items a to i)" | new theme on the house theme, steppers, one text colour, one section, ground picture, no dashboard (5376), four colours, logo/number places | rewrite (steppers left with item u; check what still applies) |
| 5478-5591 | "The format ribbon" | `#pl-rb*` everywhere | rewrite as Properties panel checks |
| 5592-5706 | "Shapes on a theme's slides" | `#pl-rb-shapes`, `#pl-rb-textbox`, `#pl-rb-icons`, order, group, align, gradient; slide and a presentation program presets | rewrite on the insert bar and panel |
| 5707-5788 | "Design themes" | list, new, default, Standard fixed, swap settings and files | holds, restyled |
| 5789-5860 | "the front page's band" | the band, its pencil, Settings' switch | holds (only the preview inside the theme screen goes) |
| 5861-5998 | "One colour picker" | the Colours window on the theme screen (`CO_OPEN` 5879), the band, the show's ground, the ribbon | rewrite the ribbon and theme-screen parts |
| 6001-6025 | "the names of what the browser keeps are neutral" | `dtc-` → `portal.` carry (may include company) | holds |

Ids the walk uses today (counts): `#pl-slide` 73, `#th-win` 26, `#co-pick` 26, `#set-company` 24, `#co-save` 18, `#co-plan-sec` 13,
`#co-reset` 12, `#co-logos` 11, `#co-file-template` 8, `#co-pics-sec` 7, `#pl-rb-fill` 6, `#co-file-logo` 6, `#th-new` 5,
`#pl-back-all` 5, `#co-accents` 5, `#pl-rb` 4, `#pl-add-*` 4, plus about sixty more `#pl-rb-*`, `#co-*`, `#pl-*` with 1-3 uses.
`tools/check-start.js` does not touch the theme screen.

Python/Node checks: `tests/test_brand.py` (template taken apart as the build does 65-140; colours 142; words 149; ops 166; a
template gives its colours and styles 177; the build keeps its brand colour 204; **cover and closing grafted whole 218**; emblem 288),
`tests/test_store.py` → `tools/check-store.mjs`, `tests/test_template.py`, `tests/test_draw.py`, `tests/test_company.py`,
`tests/test_workspace.py` (PARTS vs the contract), `tests/test_theme.py` (tokens).

---------------------------------------------------------------------------------------------------------------------------

## 10. What must survive (the owner asked for it) → its place in the new design

| Capability (asked) | Today | New home (bb/cc, mock) |
|---|---|---|
| Many themes, one default, Standard fixed and duplicable, rename, duplicate, remove | `thOpen`, `th*` | Settings › Design themes dialog (mock 4), with slide thumbnails |
| A new theme starts in the Madav house look (item a) | `thHouse` | + the house default Cover, Main and Closing (cc) |
| The Title (the name wherever one shows) | `#co-name` | Look › Theme › Name (G8) |
| Brand colour + three shades by contrast, changed shades kept and marked, the Colours window | `CO_SHADES`, `PORTAL.colour` | Look › Colours (four circles) |
| The brand colour is the app's accent (item v, aa) | boot `texts`, `live` | unchanged |
| Slides' tiles: nine values, slides only, never the app (items v, x) | `plTileRows`, `plTiles` | Look › The slides' tiles (all nine on the mock) |
| Ground colour, picture (Fill/Fit/Stretch/Tile, transparency), band behind the title | Ground group | Look › Ground |
| Areas: Title, Subtitle, Main, Page number, moved, sized, off and back, never overlapping, never off the slide, least sizes; measures only while moving (item l, cc) | `pl*` areas, `plTipAt` | on the canvas; switches in Look › Areas of the Main template |
| Several logos on a slide, each with its own logo (item j) | `logos[]` + `lg` | the **Logo** button places a logo box; its panel: upload only (cc) |
| Boxes of one's own as places for content (item k) | Box tool, `boxes[]` | not on the mock's insert bar (G6) |
| Each box's own text format: font (house first, then device), size, bold, italic, underline, strike, colour, highlight, super/subscript, alignment, vertical alignment, line and letter spacing, lists, indent, space before/after, fill, gradient, transparency, outline colour/width/dash, padding, corner, shadow, autofit, text direction, format painter, "as derived" (item t) | `fmt`, ribbon | Properties panel per object (mock 5-13: title, page number, logo, text box, shape, picture, table, chart) |
| Shapes: six families, text box, picture, icon; move, size, turn, flip, order (also behind), group, align, distribute; fill/gradient/transparency, outline, arrowheads, shadow; words typed on the shape (item w) | `shapes[]`, `plSh*` | insert bar (Text, Shape, Picture, Icon) + panel + right-click |
| Copy, paste, duplicate, remove: keys, icon, right-click (item r) | `plCopy/plPaste/plAct`, `plShCopy…`, `plMenu` | canvas keys + right-click (mock 16) |
| Rulers in inches, grid, a logo button (cc: "take away from our development") | `plTicks`, `--pl-g`, `plLogoB` | top line switches Rulers / Grid (this device's), Logo button |
| Cover and closing uploaded as a presentation slide, animations played on the theme screen (Replay), in a presentation file, own transition, a presentation program keeps them (item y) | `coPic`, `CO.one`, `graft`, `coAnimSay`, `anPlay` | the Cover and Closing canvases: Upload (made editable, G11) or design from scratch |
| Shared through the store (default theme) | `coSend`, `coTake` | unchanged minus the template |
| Hidden values kept untouched: currency, words of the trade, Ops blocks (settings file gives them; Save keeps them) | `d.currency`, `d.terms`, `d.ops` | must still ride along on save |
| The page's presenting: control bar, list of slides, build steps, story, grounds, presenter window (cc: "do not change") | present.js | untouched |
| Front page band, its pencil, Settings' switch | `heroClean`, `PORTAL.shell.hero`, `home.js` | untouched (only the preview inside the theme screen goes) |

---------------------------------------------------------------------------------------------------------------------------

## 11. What the new design deletes (as decided in cc)

1. **A theme's template upload and all it derived**: `CO_PICS` row `template`, `coPic` template branch, `coFound`, `slFrame`,
   `STYLE_AL`, `slStyles`, `#co-styles`, the accents (`accRow`, `accMark`, `accBack`, `accBox`, `accents`, `tplGiven`, `accPaint`,
   `#co-accents`, `#co-acc-changed`, `#co-acc-back`), "As the template has it", `plSrc`'s template branch, `plP`'s house-vs-template
   rule, the `under` drawing on the preview, `coUse`'s `tplOwn`, `coSend`/`coTake`'s template channel, `tpl` in the store's
   `company`/`stampOf`/`FILES`; in brand.js `read`, `coloursOf`, `stylesOf`, `styleOf1`, `derivedClean`, `SCHEME`, and whatever of
   `three`/`frame`/`pkg`/`logo`/`back`/`found`/`marked`/`places`/`held`/`spots`/`groundOf` nothing else needs.
2. **The settings file's own slide template** (the build reads no slide template): `"template"` in `portal.config.json` and
   `tests/company/portal.config.json`, `slides.data()`'s reading, `engine/company.py` `template`, the Python reader where nothing else
   needs it, `tests/test_template.py`, the walkthrough blocks 3551, 3953, 4007, 4037 in their template form. The Standard look
   becomes the house theme's default Cover, Main and Closing.
3. **The format ribbon** (`templates/ribbon.js`, `<script id="shell-ribbon">` shell.html 69-70, shell.css 1652-1769, its words in
   `WORDS`/`PATS`, `#pl-rb*`, `#st-rb`, `#wg-p-rb`, the walkthrough block 5478 and every `#pl-rb-*` check) once the panel holds it all.
4. **The front page band preview** (`band`, `tile` in `coOpen` 4014 and its painting 4085-4099, `.co-band`, `.co-logo`, `.co-bt`,
   `.co-bpic`, `.co-bm`, `.co-mini`, shell.css 1811-1818).
5. **The separate Logos section** (`lgIn`, `lgAdd`, `lgRow`, `lgE`, `lgCount`, `lgBox`, `lgTake`, `lgPaint`, `#co-lg`, `#co-logos`…)
   in favour of logo boxes with their own upload.
6. **The long settings column and its sections** (`form`, `sec`, `colourSec`, `planSec`, `#co-pics-sec`, the split `#co-split`, the
   foot `#co-save`/`Cancel`), replaced by the full screen (top line, strip, canvas, insert bar, Properties panel).

Not decided by cc, so ask before deleting (CLAUDE.md: "When the owner says remove, ask each time how far it goes"):
the With content / Empty layout switch (`plView`), the 4:3 shape (`plShape`), the Box tool (boxes of one's own), the dead DOM of
Currency/Words/Ops (3099-3196) and its CSS (693-791), the emblem branch of `coPic` and `rec.emblem`, "Back to the build's settings".

---------------------------------------------------------------------------------------------------------------------------

## 12. Gaps and risks for the builders (found while mapping)

- **G1. Only the default theme is ever applied.** `coUse`/`plUse` run once at boot on the record `company` and `portal.company`,
  writing into the one global `sl-data`; present.js keeps one `T`/`F`. Other themes are stored and never drawn except in their
  editor. cc needs "a presentation has a theme its new slides take; any single slide can be switched to another theme and keeps
  it", and New slide › Select a theme opens "that theme's Main page". So the apply step must become a function of (theme → frame,
  plan, cover, closing) and present.js must take the frame per slide (and the presentation export per slide: a deck whose slides wear
  different themes needs several layouts/masters in one file).
- **G2. Without a slide template there is nothing to lay a theme over.** `slides.data()` gives `{}` without a template; then
  `plApply` returns `sl` untouched (`!sl.frame`, brand.js 1828), `coUse`'s graft returns early (`!from.parts`, shell.js 2672),
  `exportDeck` rejects (`!T.parts`, present.js 2072) and the Download window offers no presentation program (present.js 212). Deleting the
  template means the page (or the build) must produce the house default package itself: a frame (areas), a content slide, a cover,
  a closing, and the presentation program parts (`ppt/presentation.xml` with `@@SLIDE_RELS@@`/`@@SLIDE_TYPES@@` placeholders that `graft`
  and `exportDeck` rely on, a master, a layout, a theme part, content types).
- **G3. The store's `tpl` channel** is the template's; the cover/closing use the same part mechanism (`tplKey`, `PARTS`): keep the
  parts, drop `tpl`, and make `companyAsk`'s `FILES` check cover/closing only.
- **G4. The ribbon holds data the slides need.** `plApply` takes an icon's drawing from `window.PORTAL.ribbon.ICONS` (brand.js
  1861); `plShName` reads `RB.SHAPES` and `RB.ICON_NAMES`; the right-click menu's icons are `PORTAL.ribbon.IC`. Move `ICONS`,
  `ICON_NAMES`, `SHAPES`, `HEADS`, `NUMS` (and the menu icons) before deleting ribbon.js, or every icon shape disappears from slides
  and the presentation file.
- **G5. The main logo feeds more than slides.** `rec.logo` (the main logo) goes to `sl-data.logo.src` (slides on screen and in
  presentation program) and to `fp-data.logo` (the front page band's default logo when the band has none of its own: home.js 379-381). With
  logos living inside logo boxes (upload only), decide what the theme's "main" logo is for the front page and the app, and how old
  records (`logos[]` + `lg` indices, `coLogos`) are read into boxes.
- **G6. Boxes of one's own (item k) are not on the mock's insert bar** (Text, Shape, Table, Chart, Picture, Icon, Logo, Ask Madav,
  zoom). Today a box is a *place for content* the slide's tiles fill in order, different from a shape (decoration). Ask where it goes.
- **G7. Save reloads the page.** `doSave` (4130-4171) ends in `location.reload()` for the default theme; `thDefault` too. The mock
  shows "Saved" as you go and "Done"; a reload per change would not be smooth. The reload exists because names and tokens are
  applied at parse time (`texts`) and `sl-data` once at boot (`coUse`/`plUse`). A live re-apply (rewrite `sl-data`, dispatch
  `portal.brand`) exists for the colours only (`live`).
- **G8. "Title" vs theme name.** The screen's only name field is the company's/product's name (`d.name = d.product`: bar, cover,
  file names). The mock's Look › Theme › Name shows the theme's name ("DTC House"), which today lives in `portal.themes[].name`
  (renamed in the list). These are two values; the mock shows one field.
- **G9. Choices on today's screen the mock does not show**: With content / Empty layout, 4:3, the contrast ratios beside the shades,
  "Set the shades yourself", the area fields' steppers (gone already with the ribbon), `#co-full`/`#co-split`. Ask before removing.
- **G10. New values on the mock that the plan does not have**: Look › **Typefaces** (Headings, Text) and **Text sizes** (Title,
  Subtitle, Heading, Body, Small in pt). cc chose "one shared look, set once (... a heading and a body typeface, four or five text
  sizes)", while item u deleted a theme's own fonts on 9 December. These need new plan fields, cleaned in `plClean` **and** the
  store's `plan` (twins), read by `plBase`/`plApply` and present.js. Also the mock's "Default: Every new slide wears it" switch in
  the Look panel duplicates the list's star.
- **G11. "An uploaded cover becomes editable."** Today an uploaded slide is a drawing (`screen.items`: SVG per shape with `sp` and
  `box`, `text` notes with paragraphs and runs) plus its package (`slide.xml`, parts) for the presentation file. Making it objects
  means converting those items into canvas objects (shapes, words, pictures) while keeping `sp` ids so `anim` still targets them,
  and writing the presentation program cover from the objects (or keeping the original part when untouched). `templates/deckin.js` already
  reads a presentation program's slides into components (placeholders' roles, lists, tables, pictures): a second reader to reuse or align.
- **G12. Shape `z`** means "behind the template's own drawing"; with no template it can only mean behind the other shapes/areas.
- **G13. The workspace** stores `portal.themes` under `more` and `theme:<id>` records as datasets, not files (`isFile`, workspace.js
  132); a new theme layout (three canvases, per-presentation theme) should get named parts and a line in `docs/workspace-contract.md`
  (`tests/test_workspace.py` compares `PARTS` with the contract).
- **G14. Docs to update with the build**: CLAUDE.md ("Design themes", "The slide template", "The company's settings are one section
  of one file" mentions the slide template), `docs/company-settings.md` (158-213 "In the app", 214-288 "What a slide template must
  hold"), `docs/workspace-contract.md`, `docs/data-contract.md` (sl-data), `docs/handoff.md`.
