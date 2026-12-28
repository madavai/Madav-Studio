# The canvas contract

What a design theme's three canvases (its cover, its main template, its closing slide) and, from step S10 of
`docs/plan-editor.md`, a slide of one's own hold. The owner's words are observation 6, items bb and cc, in
`docs/observations.md`; the build plan is `docs/plan-editor.md` (section 3 is the model this contract makes exact).

**Values, never code.** Everything kept is objects placed in inches, each of a known kind, with a format of known names.
**One rule cleans it**: `PORTAL.canvas.clean(doc, which)` in `templates/canvas.js`. **The store keeps a strict copy** of the
theme's rule for the default theme shared with everyone (`canvas(doc)` in `functions/api/store.js`): change the two together.
`tools/check-store.mjs` runs both on one corpus (a theme with every kind, the hostile documents, 500 drawn at random) and fails
on any difference; `tools/check-canvas.mjs` (run by `tests/test_canvas.py`) checks the rule itself.

What the rule does with what it is given (a kept record, the shared store's answer, a file): an unknown field or kind is
dropped; a value out of range is brought into its range; a number written as words is no number; an object that cannot be
read where it stands is left out; a document that is no document gives `null` (the reader then takes the default). Never an
error on screen. Cleaning what was cleaned changes nothing.

Status (10 December 2026, steps S1 to S9): the model, its cleaner and the store's copy, the house's own slides, the rules that
read a theme, the renderer and the presentation writer exist. Every company (since step D2 deleted the slide template) presents in its
default design theme's Main (since S9; the house's own while the default is Standard) and opens and ends with that theme's cover and
closing slide (designed or uploaded; else the house's own), on screen and in the portal's own presentation package.
**The editing screen's frame and the Look (S4)**: a theme opened on the new screen (`PORTAL.shell.themes.edit(id)`;
`templates/editor.js`, `templates/panel.js`) keeps its canvases as `canvas` in its values. **Since S9 (10 December 2026) the canvas is
what a theme is**: every theme kept before it is carried at boot (`carry.theme`, its plan removed in the same write; a slide template
kept before D2 read as plain values and frozen there), Settings > Design themes opens the editing screen, `applyTheme` (`shell.js`)
writes the default theme into `sl-data` (`theme`: its look, its Main and the files that page names; `ends`; `up`), `present.js` takes
its frame from it (`frameOf`, with the page number's `reads`, `start` and `cover` on screen and in the presentation file), and the
shared store keeps `canvas` (its strict copy, `canvas` in `functions/api/store.js`). **Since D1** the old theme screen and the slide
plan's rules (`PORTAL.brand.plan`, the store's `plan`) are deleted: `carry.theme` is the one reader of a kept plan, the store keeps no
plan (one an older page sends is dropped) and a plan it kept before is carried by each browser as it takes it. **The main page's own things (S5)**: on the same screen the title, the subtitle, the
page number, a logo box, a place for content and the main area have their panels; their values are the format's names below (and
`reads`, `start`, `cover`, `lg`). A logo box's file is uploaded into it (upload only) and joins the theme's logos by its place (its
`logos`, eight at most: a box's own file is replaced in its place when nothing else names it); the theme's main logo (`logo` in its
files) is the file of the main page's first logo box that holds one of its own. **A slide of one's own (S10a, S10b, S11)** is drawn
from its canvas wherever it is read and written to a presentation file per object; since S11 an editor's slide opens in the same editing screen
in slide mode (`PORTAL.editor.open({ mode: "slide", slide })`), which writes its canvas whole (`PORTAL.shell.slides.keep`): its own
objects, what it changes of its theme's parts (`own`) and its ground (`bg`). Since S13a a table is made, typed, sized and merged there
(a table is a slide's own kind: see "A table's cells"); since S14 a live chart is placed and changed there (see "A chart on a slide").

## The documents

| `which` | Shape |
|---|---|
| `"theme"` | `{ v: 2, look?, cover?, main?, closing? }`: a theme's look and its three canvases (each left out when it cannot be read: the house's own then stands) |
| `"slide"` | `{ v: 1, slides: { "<id>": { objs, own?, bg?, pic?, of? } } }`: what stands on each slide of one's own (kept in this browser as `portal.canvas` since plan step S10a); an id is that of `portal.slides` (`[a-z0-9]{4,12}`), at most 120 slides |

### The look (`look`)

| Field | Values |
|---|---|
| `size` | `"16:9"` or `"4:3"` |
| `sizes` | `{ title, subtitle, heading, body, small }`, each in points, 6 to 96 |
| `fonts` | `{ heading, body }`: a typeface's family name each (decision 3 of the plan); for the theme's slides only, never the app |
| `tiles` | the slides' tiles, only those changed: `r` 0 to 32, `box` 0 to 32, `small` 0 to 24, `ends` `round` or `box`, `ctl` 20 to 48, `shadow` 0 or 1, `border` 0 or 1, `pad` 0 to 40, `gap` 0 to 48 |
| `band` | 1: a band behind the title (left out when off) |
| `house` | 1: a theme that started on the house theme |

### Basics (`basics`, beside `canvas` in a theme's values; step DT1 of the design themes)

Kept only while the theme's slides set their own; none: the slides follow, and what they wear (`colours`, `look.fonts`, their logo boxes)
is Basics. `{ brand, heading, body, lg }`: a colour `#RRGGBB`, two typefaces' names ("" the house's), which of the theme's logos (-1 none).
Cleaned by `PORTAL.brand.basics` (`templates/brand.js`) and its strict copy `basics` in `functions/api/store.js` (`tools/check-store.mjs`).

### Dashboards and Data (`dash`, `data`, beside `canvas` in a theme's values; step DT3 of the design themes)

Each kept only while that section of the theme sets its own; none: the section follows Basics alone (a dashboard that wears the theme
takes Basics' brand with the shades worked out from it and its two typefaces, its tiles as the app draws them; its tables a header tinted
with Basics' brand, figures, Total and bars in Basics' colours, its two typefaces, lines between rows). Nothing of the slides (a colour set
by hand, `tiles`) reaches either, and nothing of `dash` reaches a table or a list (step TH-A, observations 463 and 472).
- `dash`: `{ colours: { brand, strong?, ink?, deep?, title?, titleOnDark? }, heading, body, r?, border?, shadow? }`: the charts' colour
  with the shades set by hand (the rest follow it), two typefaces' names ("" the house's), a tile's corner (0 to 32), its line and its
  shadow (1 or 0; not given: as the app draws a tile).
- `data`: `{ head, fig, lines, tot?, bar?, heading?, body? }`: a table's header tint and its figures' colour, each `""` (none: the
  house's header, figures as the text), `"theme"` (Basics' colour) or `#RRGGBB`; the lines between rows, 1 or 0; and, each kept only
  where it is set (step TH-A), the Total's colour `#RRGGBB` (none: the figures' colour; with the figures as the text, Basics'), a ranked
  list's bars `#RRGGBB` (none: Basics' brand) and two typefaces' names (none: Basics').
Cleaned by `PORTAL.dlook.dash` and `PORTAL.dlook.data` (`templates/views/lib/widgets/dlook.js`) with their strict copies `dash` and `data`
in `functions/api/store.js` (`tools/check-store.mjs`); `PORTAL.dlook.wear` is the one rule that reads them.

### Downloaded file (`file`, beside `canvas` in a theme's values; step DT4 of the design themes)

Kept only while that section of the theme sets its own; none: it follows, and a file shows all three. `{ band, name, foot }`, each 1 or 0:
whether the downloaded file of a dashboard that wears the theme shows the theme's band, whether the dashboard's name stands in it (0: below
it), whether the foot stands under the data; and since step TH-F, only those this theme sets (a key present is set, also when empty; none:
the settings' `foot`), the foot's words: `about` (240 letters), `web` (https), `rights` (80 letters, the copyright's holder), `links` (six at
most, each `{ name, url, shape }`, https or mailto, a shape of `FOOT_SHAPES`). Cleaned by `PORTAL.filelook.fileKeep` (`templates/filelook.js`) and its strict copy `file` in
`functions/api/store.js` (`tools/check-store.mjs`); read by the file's writer alone (`fileWear`, `templates/shell/views.js`).

### The sections the core engine's table adds (`sects`, beside `canvas` in a theme's values; step DT5 of the design themes)

Kept only while such a section sets its own; a section that follows has no entry. `{ "<row id>": { "<key>": value } }`: by the id of the
row of the core engine's table that declares the section (`sect`, `templates/register.json`), the values of its declared rows, a whole
number from 0 to 99 (a choice's option) or `#RRGGBB` (a colour); 24 sections and 8 keys each at most. Cleaned by `PORTAL.core.sectsKeep`
(`templates/core.js`) and its strict copy `sects` in `functions/api/store.js` (`tools/check-store.mjs`); a section the table does not
know is kept as it is. Read by `PORTAL.core.sectNow(id, own, brand)`: its own values where its rows take them, else what it follows (a
choice its first option, a colour Basics' Brand colour).

### A canvas (`cover`, `main`, `closing`)

| Field | Values |
|---|---|
| `objs` | the objects in paint order, at most 80; on a cover or a closing page those are its own things, beside up to 600 of its file's own in all (things with `sp`; round step R6) |
| `ground` | `{ c?, pic? }`: a colour (a token or `#RRGGBB`); how a picture fills the slide: `{ fit: fill \| fit \| stretch \| tile, a: 0 to 95, p? }` (its transparency in percent): the theme's ground picture (`gpic` in its files), or with `p` (0 to 7) one of the theme's pictures (`spics`) by its place (step S7: a cover's or a closing page's own picture) |
| `made` | cover and closing only: `"scratch"` (designed on the canvas) or `"upload"` (a slide of a file) |
| `from` | cover and closing only, the facts of the file it came from: `{ name, at, size, anim, trans, fit }` (its name, its stamp, its size in bytes, how many steps of animation it holds, its transition's name; `fit: [w, h]` since round step R5: the theme's slide in inches its things stand scaled to fit, centred; a page kept before without it, or fitted to a slide of another shape, is fitted again as it is read, `PORTAL.canvas.fitted`) |
| `off` | cover and closing only (round step R5): 1 when the theme has no such page. It is kept as it was, hidden: presenting and every file start at the first slide or end at the last, a presentation made in the theme gets none of its own (its own copy kept hidden, `off`), the editing screen's dashed tile brings it back |
| `changed` | cover and closing only: 1 when an uploaded slide was changed on the canvas (its objects differ from what `fromFile` makes of its file: step S8) |
| `alt` | cover and closing only: the other way of making the page, kept aside while one is in force (step S8): `{ objs, ground?, move? }`. With an uploaded slide in force it is the page designed here; designed here, it is the uploaded slide's objects as they were left. Cleaned as a canvas's `objs`, `ground` and `move` are |
| `move` | cover and closing only: the transition it comes in with when it is designed here, `{ m, d?, s? }`: the show's name of one (`glide` for the show's Glide), a direction (one letter), seconds (0.2 to 3, a tenth); none: as the presentation has it. A file's own transition stays the file's |

### A slide of one's own

| Field | Values |
|---|---|
| `objs` | the slide's own objects, at most 80 (only the kinds a slide may hold, below) |
| `own` | what the slide changes of the parts of its theme's main page (plan step S11; observation 13c: "the theme's parts on a slide are editable per slide"), by the part's id (`title`, `subtitle`, `num`, or a thing's own id: a logo box, a shape, a text, a picture, an icon, a place for content with a look): `{ hide: 1 }` (the part is not on this slide) or the part whole as this slide has it (its kind `k`, its place, its size and its look, cleaned as a thing of a main page; never its id, never its words, which are the slide's title and subtitle). Never the place for content (`main`); a part under another kind's fixed name, a name that is no part's and a part with no place are left out; at most 80. A part changed on a slide is that slide's own until it is given back ("As the theme has it" removes its entry); a slide that wears another theme starts from that theme's parts |
| `bg` | its own ground: a colour |
| `pic` | its own ground picture (plan step S12c; the owner's observation 24e): `{ src, fit, a, w?, h? }`: `src` a PNG, JPEG, WebP or GIF as a data address of at most 700,000 characters (kept inside the slide, as a slide's own pictures are; an SVG or a larger file is drawn again into one that fits before it is kept), `fit` `fill` (the default), `fit`, `stretch` or `tile`, `a` its transparency 0 to 95, `w` and `h` its own size in pixels (whole, kept only together). What is no such picture is dropped. It stands in the place of its theme's ground picture on that slide; with a ground colour of its own and no picture of its own a slide shows no picture |
| `of` | the stamp of what it was carried from (`stamp`, below: what the KPI engine kept for a slide made before the canvas, `portal.widgets["slide-<id>"]`), on a canvas carried between plan steps S10a and D3, which kept it without the record's pictures. Since plan step D3 nothing writes it: such a canvas is carried again whole from its record at boot, written without `of`, and the record is removed (decision 650); one to forty letters, figures, `.`, `:`, `_` or `-` |
| `theme` | only in what was kept of a page's layout (below; until step CL8): the theme the page wore on its own, `std` or a theme's id (`t` and seven letters or figures); left out, the default one |

**What was kept of a page of the portal laid out as a slide** (plan step S11b; delivered as a slide's own things by round step R8)
stands in the same document under the page's own name, `slides["page-<route>"]` (`[\w-]{1,60}`). The built-in pages left the code
with step CL8 and no screen opens such a layout any more; the cleaner still reads it as it is (`objs`, `own`, `bg`, `pic`, the `theme`
it wore and `tk`: `1` as it was delivered, `2` once it was changed; up to 240 things, `LIMITS.pobjs`), so a document that holds
one keeps it. Its live block (the kind `page`) and its live pieces (the kind `live`) are no kinds of thing any more: they are left
out as any unknown kind is. The rule that read a page, `PORTAL.canvas.apart`, left with the pages.

## An object

Every object has `id`, `k` (its kind), `x`, `y`, `w`, `h` (inches, two decimals; `x` and `y` from −30 to 60, `w` and `h` from the
kind's least size to 60). **An object whose place or size is not a number cannot be placed and is left out.**

| Field | Values |
|---|---|
| `id` | a theme's areas are named after their kind (`title`, `subtitle`, `main`, `num`: one of each on a canvas, a second is left out); every other object `o` and seven of `a-z0-9`. An id that cannot be read, or one that stands twice, is given the first free `o0000000`, `o0000001`… so the same list always gets the same ids; `PORTAL.canvas.obj(o, where)` alone gives a new random one |
| `rot` | turned, in degrees, one decimal, more than 0 and less than 360 |
| `hd` | slides of one's own only, a text: 1, it is the title of a slide opened from a file (step OP1c): a layout gives it the title's place |
| `l0` | slides of one's own only: where the thing stood before a layout moved it (step S17-Fb): `{ b: [x, y, w, h], to: [x, y, w, h], r?, t?, u?, k?, d?, p?, i?, s?, c? }`, numbers alone; read by a change of layout alone (`PORTAL.layouts`), never drawn |
| `fh`, `fv`, `lock`, `hide` | 1: flipped across, flipped up and down, keeps its shape while sized, not drawn (an area switched off) |
| `g` | the group it belongs to, 1 to 999 |
| `f` | its format (below) |
| `to` | slides only: the page it leads to, a route's name or `bm-<id>` (`[\w-]{1,60}`: an address that runs code leads nowhere) |
| `memo` | slides only: a note drawn under it, one line, 400 characters |
| `ph` | slides only: 1 while its words are a template's hint words, or, on a text with no words, a picture with no file or a chart with no `from` (step SL1; `fig`: 1 where it was made for a figure), 1 for **a layout's place that holds nothing yet** (plan step S12c; `unfilled`): such a place is left out of everything a slide shows (read, presented, drawn small, written to a file; no room, no tile) and is drawn on the editing screen alone, where it says what it is for; typed or given a file it is a text or a picture like any other, and emptied again it is a place again. A picture with `ph` is the one picture kept without a `src` |
| `shows` | slides only (plan step S14b): the steps of the slide's step strip it shows in, by their ids (`s` and one to eight of `a-z0-9`), in the strip's order, each once; kept only while the slide's one strip names them (none: in no step, shown on every step). Never on the strip itself, never on a theme's part (`resolve` leaves it out) |
| `on` | slides only (plan step S14c), on a shape, a picture, an icon, a text, a table or a live chart: what a click on it does, one action: `{ do: "show" \| "hide" \| "toggle" \| "highlight", things: [ids] }` (other things of the same list by their ids, each once, at most as many as a slide holds) or `{ go: "step" \| "slide" \| "page", to }` (a step's id; an address of `[A-Za-z0-9_-]`, 1 to 60: a slide, a page of the portal, a saved view `bm-<id>`). Kept only while what it names stands in the same list as a thing of the slide's own (never the step strip or a layout's empty place; a show or a toggle never the thing itself), a step only while the strip names it; with nothing left to act on it goes. Never on the strip, an empty place or a theme's part (`resolve` leaves it out); no theme holds one. See "Triggers on any object" below |
| `mo` | slides of one's own only (plan step L1; the owner's observations 97 and 141), on a shape that is no line, a text, a picture, an icon, a table or a live chart, never a place still empty or a page's layout: what it follows, `{ by, ease?, f }`. `by` the driver: `{ d: "ctl", id }` (a controller of the same list), `{ d: "ptr", on: "slide" \| "thing" }`, or `{ d: "time", how: "in" \| "loop" \| "play", s }` (0.3 to 20 seconds); `ease` "spring" or "steady" (none: soft); `f` one to six followers, one to a property: `{ p, a, b }` with `p` one of `x`, `y`, `size` (inches), `turn` (degrees), `fade` (per cent), `colour` (a theme's colour by its name or #RRGGBB), `pt` (points), `count` (a text whose words say a figure), or `{ p: "month" \| "member" }` on a live chart by its description. Cleaned by the motion engine's own rule (`PORTAL.motion.clean`, `templates/motion.js`); kept only while its controller stands in the same list (`held`) |
| `looks` (on a slide, beside `objs`) | slides of one's own only (plan step L3; the owner's observations 97 and 145): `{ ease?, s?, list: [{ id, nm, at? }] }`, two to eight looks; the slide's own arrangement is the first look, a later look keeps for a thing only what differs (`x`, `y`, `w`, `h`, `rot`, `op`, `c`, `pt`, `hide`, `fh`, `fv`); cleaned by `PORTAL.looks.clean`. A step's `lk`, a recipe's Then `look` (`lk`) and a controller's `lk: 1` name a look only while the slide has it |
| `pf` (on a slide, beside `objs`) | slides of one's own only (plan step OL-3c; the owner's observations 275 and 288): its page filters, `{ d: [[page, grouping]], f?: { page: { months: [keys], F: { grouping: [names] } } } }`: the filters it offers, each a grouping of a page whose figures stand on the slide (at most eight, none twice), and what is chosen to start with, by the members' names (a month by its key), only of a filter it offers (the shape a saved view keeps). Cleaned by `PORTAL.canvas.pageFilt`; drawn and changed by the dashboard's own filter bar (`PORTAL.kpiHost.slideFilt`); none when it offers no filter |
| `wx` (on a slide, beside `objs`) | no longer kept: the weather of the business (plan row F32) left the code with step CL7 (observation 477). A slide kept with it opens as any other and the value is dropped at the next save. |
| `blk` (a living block) | slides of one's own only (plan step L4; the owner's observation 97): its place, its kind `bk` (`race`, `flow`, `count`, `wipe`, `line`, `map`), where its figures come from and their description as a live chart keeps them (`from`, `kpi`), its title `name`, its own options (`top` 3 to 10, `tg` a target, `sh` `fig` or `gauge`, `pa` and `pb` two months by their keys, `c1` a colour) and the figures it last read (`fg`: `{ m, by, months, names, rows: [{ n, v, s, at? }], tot, all, to? }`); cleaned by `PORTAL.blocks.own` and `figs`; it follows a driver by `mo` with the follower `play`, and takes `on`, `rc` and looks as a chart does; six at most a slide. |
| `role` | cover and closing only: `title`, `line2`, `by` (the presenter and date, asked when downloading), `contact` |
| `sp` | cover and closing only: the id of the uploaded slide's shape it is (`\d{1,9}`, as an animation names it) |

### The kinds

| `k` | Where | Least size (in) | Its own fields |
|---|---|---|---|
| `title`, `subtitle` | the three canvases | 0.8 × 0.2, 0.8 × 0.15 | `t` (its words, 600 characters) on a cover or a closing slide; on Main the words come from each slide |
| `main` | Main | 1.5 × 0.8 | (the place a page's content takes) |
| `num` | Main | 0.2 × 0.1 | `reads` `n` (3), `nof` (3 of 8) or `page` (Page 3); `start` 1 to 99; `cover` 0 or 1 (whether the cover counts: the house's Main and a theme carried say 1, the cover being page 1) |
| `logo` | everywhere since step N13 (a theme's three canvases; a slide of one's own, and a part of its theme as a slide has it in `own`) | 0.3 × 0.1 | on a slide `src`: a file of the slide's own, kept inside the slide as a slide's picture is (a PNG, JPEG, WebP or GIF as a data address of at most 700,000 characters; `lg` is then −1); never on a theme's canvas. `lg`: which of the theme's logos (0 to 7), or −1: the logo the company's settings name (also when it cannot be read); a page holds eight logo boxes on the editing screen |
| `box` | Main | 0.3 × 0.2 | (a place for content: a page's further tiles fill it); twelve on the main page on the editing screen |
| `shape` | everywhere | 0.05 × 0.05 (a line none, but not both 0 unless one of its ends is joined) | `p`: one of the 31 presets of the shapes' gallery (`SHAPES`: `rect` … `rightBrace`, the lines `line`, `arrow`, `elbow`, `curve`); words as `paras`, or `t` (600 characters), never on a line; a line's arrowheads `a1`, `a2`: `tri`, `arrow`, `stealth`, `oval`, `diamond`; what a line's ends are joined to, `j1`, `j2`, and the way an elbow or a curve takes, `way` (step S6c: "Lines that stay joined" below) |
| `text` | everywhere | 0.05 × 0.05 | `paras` (below; an empty list when it has none) |
| `pic` | everywhere | 0.05 × 0.05 | on a theme's canvas `p`: which of the theme's pictures (0 to 7, `spics` in its files); on a slide `src`: a PNG, JPEG, WebP or GIF as a data address of at most 700,000 characters; `fit` `fill`, `fit` or `crop`; `crop` `[left, top, right, bottom]` as shares (each 0 to 0.95, the two of a side together less than 1); `alt`, 200 characters |
| `icon` | everywhere | 0.05 × 0.05 | an icon of the app's one icon picker (`templates/icons.js`, plan step S11c): `ic` its name in the package (Lucide's: `[a-z0-9]+(-[a-z0-9]+)*`, at most 48 letters), `iw` its weight (0.5 to 3), `motion: "animated"` and `play: "hover"` only when so (Static and Always say nothing); its colour is `f.c`. An icon kept with no weight was placed before step S11c: its old name (one of the 37 of the former gallery, `OLD` in `icons.js`, `CV_OLD` in the store) is read as its Lucide twin at 1.8, the weight it was drawn with |
| `table` | a slide only (plan step S13a; the owner's observation 12: no table on a theme's cover, main or closing page) | 0.5 × 0.2 | `rows` (below), its switches, each 0 or 1 and left out when 0: `head`, `band`, `total`, `fcol`, `lcol`, `bcol` (a header row, banded rows, a total row, a first column, a last column, banded columns), `st` its style (a key of `PORTAL.canvas.TSTYLES`, left out for the first one, the plain grid; plan step S13b, "A table's look" below), `cw` a width per column in inches (0: an equal share of what the others leave; left out when all are 0), `rh` a height per row in inches (0: as high as its words need; left out when all are 0; a row is never lower than its words need), `fit` `shrink` (its cells' words shrink to fit their column, plan step S13c: "A table's figures, and the extras from a spreadsheet" below) or `none`, `cpad` `[top, right, bottom, left]` in inches, 0 to 1 (every cell's margins; left out: 0.05, 0.08, 0.05, 0.08, `PORTAL.canvas.TPAD`), `cv` colour by value, one rule a column (plan step S13c, below). `fr` 1: its filter row (plan step N15a; kept only with the header row), `fl` its filters, one a column (plan step N15a: "A table's filters" below). Its own `h` follows its rows where it is made (the editing screen writes the height it is drawn at) |
| `chart` | slides | 1 × 0.6 | `from` (the page that draws it), and `std` (a standard KPI's id) or `kpi` (a KPI's description: plain values only, at most six deep, 60 items and 20,000 characters; the engine's own rule reads it when it is drawn); `name`, 80 characters; since plan step S14 its colours: `c1` (its marks'), `c2` (the others' where it lights some), each a token or `#RRGGBB`, and `a2`, the others' transparency in per cent (0 to 95, left out at 55). A chart with neither `std` nor `kpi` is left out |
| `art` | cover and closing | none (but not both 0) | `sp` is needed: a drawing or picture of the uploaded slide, drawn from its file by its shape's id. Since round step R6 it is dressed over that drawing: its format's `fill`, `fa`, `ln`, `lw`, `op` and `fx`, and `p` (0 to 7): the theme's picture that stands in the place of its own; `g` where it is a member of a group of the file |
| `steps` | a slide of one's own only (plan step S14b; the owner's observation 25: never on a theme's canvases), one to a slide | 1 × 0.2 | **the step strip**: `steps`, its steps in order (at most nine, each `{ id, name? }`: an id `s` and one to eight of `a-z0-9`, once; a name on one line of at most 40 letters, none said: "Step 2" in the language in use; `c` its own colour, plan step N16: a theme colour by its name or `#RRGGBB`, none said: the slide's theme colour); `num` `abc` its circles in letters (none said: figures); `font` and `pt` the circles' family and size in points, 6 to 40 by halves (none said: the slide's text font, as large as the strip's height draws it); `out` what the things outside the step chosen do, `hide` or `stay` (left out: dimmed); `play` 1 when the flow plays by itself once the slide is in; `s` its seconds a step, 1 to 10 (left out at 2.5). It keeps no turn, format, link, note or steps of its own. See "Steps on a slide" below |
| `html` | a slide only (step N13; the owner's observation 83: "a user can upload HTML design, HTML animation, or HTML object, but not an HTML entire website page"); never on a theme's canvas | 0.5 × 0.3 | **a live object**: `src`, its file's text kept as text (at most 700,000 characters) and only while the fixed rule `htmlRule` lets it through; `nm` its file's name; `play` `hover` or `still` (none said: always). No turn, no flip, no format, no link, no note, no click: the cleaner drops them. It is only ever shown in the locked frame (`htmlFrame`) or as its still picture (`htmlStill`) |
| `ctl` | a slide of one's own only (plan step L1), at most six to a slide in the editing screen | 0.4 × 0.2 | **a controller** that things of the slide follow: `ck` its kind (`slider`, `dial`, `play`, `chips`), `nm` its name, and what it steps through: `lo` and `hi` (a range, 0 to 100 unless said), `list` (2 to 24 values of at most 24 characters; a play bar and chips always hold one) or `src` (a live chart of the same list by its id: that chart's months), `at` where it starts (a figure of its range, or a place in its list), `s` a play bar's seconds a value (0.2 to 10). No turn, format, link, note, click or motion of its own. Cleaned by `PORTAL.motion.ctl` |

### The format (`f`)

Today's names stay (the format ribbon's, so the slides and the presentation file read them as before), with the editing
screen's new ones. A format that holds nothing is left out.

| Names | Values |
|---|---|
| `font` | a family's name (60 characters, no `" \ ; : < > { } ( ) /`) |
| `pt` 3–96 (6 until round step R8: a page's small print on a slide is under six points; the store's strict copy alike; a run's `sz` too), `lh` 0.7–3, `ls` −5–20, `ind` 0–4 (whole), `sb` 0–72, `sa` 0–72 | size in points, line spacing, letter spacing in points, list level, space before and after in points |
| `fa` 0–95, `lw` 0–12, `pad` 0–1, `r` 0–40 | a fill's transparency in percent, an outline's width in points, padding in inches, corner in pixels |
| `fw` 300–700, `op` 0–100 | **new**: weight (to the nearest hundred; `b: 1` reads as 600), the object's opacity in percent |
| `va` `sup` \| `sub`; `al` `left` \| `center` \| `right` \| `justify`; `an` `t` \| `m` \| `b`; `list` `bullet` \| `number`; `ld` `solid` \| `dash` \| `dot`; `fit` `shrink` \| `grow` \| `none`; `dir` `h` \| `v90` \| `v270` | as the ribbon's |
| `case` `title` \| `upper`; `grad` `lin` \| `rad`; `bl` `multiply` \| `screen` \| `overlay` \| `darken` \| `lighten` | **new**: the reader's words in title case or capitals (the app's own words never are); a gradient's kind (with `fill2`); a blend mode (on screen only: a presentation file leaves it out) |
| `b`, `i`, `u`, `s`, `sh` | 0 or 1 (`sh`: a shadow, read as one drop shadow) |
| `c`, `hl`, `fill`, `fill2`, `ln` | a colour: a token of the theme (`brand`, `strong`, `ink`, `deep`, `dark`, `grey`, `white`, `panel`), a `#RRGGBB` picked by the reader, or `none` |
| `fx` | **new**: effects, at most four (eight, one of each kind, since round step R12: see "Effects" at the end), each `{ t, … }`: `drop` and `inner` (shadows: `x`, `y` −50–50 and `b` 0–100 in points, `c` a colour, `a` its strength 0–100), `blur` and `bgblur` (the object's own, what is behind it: `b` 0–100) |

A colour is a token's name unless the reader picked one; a token is read against **the theme the slide wears**.

### Words

`paras: [{ t, runs?, r?, lv? }]`: at most 60 paragraphs and **2,000 characters an object on a slide, 600 on a theme's canvas**,
counted over all its paragraphs; a paragraph past the limit is left out, the one the limit falls in is cut there.

| Field | Values |
|---|---|
| `t` | the words as typed: a line break kept, every other control character out. **Markup is words**: it is kept as letters and always drawn as text, never read as markup |
| `r` | its role: none (a paragraph), `h` (a heading), `b` (a bullet, its level `lv` 1 to 4; 0 left out), `n` (a numbered step), `v` (a figure's value), `q` (a statement), `by` (the line under it), `go` (a link's pill: only on an object that leads somewhere, `to`) |
| `runs` | the words formatted while typing: `[{ t, b, i, u, s, sup, sub, c, hl, f, sz, w, cs, ls }]`, kept only while they spell `t` exactly; runs that carry nothing are left out; a run's colour as above, `sz` 6 to 96; `w` a weight between plain and bold (300, 500, 600; `b` says the nearer one beside it), `cs` its case (`upper`, `title`, `none`: as typed where the text itself is in capitals), `ls` the room between its letters in points (step TX1) |

### A table's cells

`rows: [[{ t, runs?, r?, cs?, rs?, f?, nf?, bd? }]]`: at most 60 rows of 12 columns, 120 characters a cell (a line break in a cell is kept);
every row as wide as the widest (filled with empty cells); a cell that is no cell is an empty one; a table with no rows has one
empty cell. A cell's `r`: `h` (a heading cell) or `v` (a figure: it stands right); its `runs` as a paragraph's; its own look `f`
and its edges `bd` (plan step S13b) are described under "A table's look"; how its figure is written, `nf` (plan step S13c), under
"A table's figures, and the extras from a spreadsheet".

**A merged cell** (plan step S13a) carries `cs` and `rs`: how many columns and rows it spans (whole numbers above 1; left out
otherwise). The grid stays whole: the cells under a merged one are kept, empty. The rule cleans spans in reading order: a span is
cut at the table's edge; one that would lie over an earlier merged cell is a plain cell; what lies under a merged cell is `{ t: "" }`
and carries no span of its own. `PORTAL.canvas.tcover(table)` says, for each place of the grid, which cell shows there (`[row,
column]` of the cell itself or of the merged cell over it).

**Its columns as drawn**, `PORTAL.canvas.tcols(table)` (one rule for the renderer, the editing screen and the presentation file): a
column with a width of its own has it, the others share equally what is left (0.15 inches at the least), and together they are
always the table's own width (widths that say more or less are brought to it in proportion). `PORTAL.canvas.figure(text)` says
whether a cell's words are a figure (digits with their separators, a sign, a per cent, k, M or bn, a currency): the editing screen
marks a column's cells `v` once every cell of it that holds words (under the header row) holds a figure, as the carry of a slide
made before does.

**A table stands on slides only**: the theme's rule (`clean(doc, "theme")`) leaves one out, and so does the store's strict copy,
which holds no table rule (no theme can hold one), so the table's fields need no twin there.

### A table's look (plan step S13b)

**What is kept is values, and only what was chosen.** On the table: `st` (its style's key) and the six switches. On a cell, only
what was set on it by hand:

| Field | What it holds |
|---|---|
| `f` | the cell's own look, by the format's own names and with their limits: `font`, `pt`, `fw`, `b`, `i`, `u`, `s`, `c`, `hl`, `case` (its words), `al` (`left`, `center` or `right`; never `justify`), `an` (`t`, `m`, `b`), `lh` (its paragraph), `fill` and `fill2` (its ground: a colour, and a second one the fill runs down to; `fill2` is kept only with a `fill` that is a colour), and since plan step S13c `dir` (its words turned a quarter: `v90` down the cell, `v270` up it; `h` is left out) and `list` (its lines as a list: `bullet` or `number`; a line break ends a line). Any other name of a format is dropped; an empty `f` is left out; since step TE2b `wrap` `on`, which a data source's sheet alone asks (its words take the lines they need; a slide's table wraps without it) |
| `bd` | the cell's own edges: `{ t, r, b, l }` (top, right, bottom, left), each `0` (no line there, the style's own line too) or `{ c, w?, d? }`: a colour (a token or `#RRGGBB`), a width in points (0.25 to 6; 1 is left out), a dash (`dash` or `dot`; solid is left out). A side that is neither is left out; an empty `bd` is left out. The editing screen writes an edge on both cells it lies between |

**A style is a description, never a drawing** (`PORTAL.canvas.TSTYLES`: `[key, name, description]`, eight of them: `grid` "Grid",
`light` "Light", `accent` "Accent", `bands` "Banded", `dark` "Dark", `ruled` "Ruled", `frame` "Framed", `filled` "Filled"). A
description names only the theme's tokens: a colour as `[token, strength in per cent]`, a line as `[token, strength, width in
points]`. It says the lines between rows (`h`) and between columns (`v`), the table's own edges (`top`, `foot`, `side`), every
other cell's ground (`body`), the tint of every second row and column (`band`, `bcol`), and for the header row, the total row,
the first and the last column (`head`, `total`, `fcol`, `lcol`): a ground (`fill`), its words' colour (`c`), whether they stand in
the stronger weight (`b`), the line under the header row (`under`) and over the total row (`over`). So every theme has every style
at once, and the same theme always gives the same table. A new style is one more line of `TSTYLES` with its name in the word list.

**One rule says what shows**, `PORTAL.canvas.tlook(table, palette, ground)`, read by the renderer, by the presentation writer and
by the editing screen's panel and gallery, so the slide, the file and the panel agree. It returns `cell[row][column]` (for a
merged cell, the cell that shows there): `{ part, fill, fill2, ink, bold, dark, bar? }`; `h[row][column]` (the line over each row, and
under the last) and `v[row][column]` (the line before each column, and after the last): `{ c, a, w, d }` or none; and
`ink(row, column, colour)` (a run's colour read against that cell's ground). The order:

- **A cell's part**: the header row (the first row while `head` is on, and any cell marked `h`), else the total row (the last row
  while `total` is on and the table has more than one row), else the first column (`fcol`), else the last (`lcol`).
- **Its ground**: the cell's own `fill` (with `fill2`, a gradient downwards); else its part's ground; else the band of its row
  (every second row counted from the table's first, never the header row) while `band` is on; else the band of its column (every
  second column) while `bcol` is on; else the style's `body`; else the table's own fill. `fill: "none"` on a cell is no ground at all.
- **Its words**: the cell's own `c`; else its part's colour (only while the cell has no ground of its own); else the table's own;
  else the theme's `dark`. **A colour that cannot be read on the cell's own ground** (its fill laid over the slide's ground, darker
  than a fifth of white, and less than 4.5 to 1) **is white**, as every word on a canvas is. Its weight: the cell's own, else the
  stronger one in a part that says `b`.
- **A line**: the edge set by hand on the cell over it or before it, else on the other cell (`0` is no line); else, on the table's
  own edge, the table's own outline (`f.ln`, `lw`, `ld`) and then the style's `top`, `foot` or `side`; else the line under the
  header row or over the total row; else the style's `h` or `v`. No line runs through a merged cell.

**A table with no style shows its dividers** (the owner's observation 30a): the plain grid draws a thin line between its columns
as between its rows, and round it (one pixel on a slide at 128 to the inch; a firmer one under the header row in the brand).
**The table whole**: its `f.r` rounds its outer corners and its `f.fx` (a drop shadow) or kept `sh` is cast by the table's own
box; both are drawn on screen and have no twin in a presentation program's table (written square, without a shadow).

### A table's figures, and the extras from a spreadsheet (plan step S13c)

**What is kept is values, and the figure as it was typed.** Nothing here rewrites a cell's words: a format only says how they show.

| Field | Where | What it holds |
|---|---|---|
| `nf` | a cell | how its figure is written: `{ k, d? }`. `k` is `num` (a number, its thousands apart), `cur` (the currency: the sign the app's one rule gives, `PORTAL.sign()`, before the figure, a minus before the sign) or `pct` (the figure times a hundred with a per cent sign: 0.25 shows 25%, step TE1d). `d` is its decimals, a whole number from 0 to 6; left out: as many as were typed. `h` 1 is written by the cleaner alone, on a table made before step TE1d (below). Any other kind, or a format that is no description, is dropped. A cell whose words are no figure shows them as they are |
| `f.dir`, `f.list` | a cell | its words turned and its lines as a list (in the table of "A table's look" above) |
| `cv` | the table | colour by value: `[{ c, k, col? }]`, at most one rule a column, in the order of the columns. `c` is the column (a whole number the table has), `k` is `scale` (a colour scale) or `bars` (data bars), `col` its colour (a token or `#RRGGBB`; left out: the theme's brand). A rule for a column the table has not, or of another kind, is dropped |
| `fit` | the table | `shrink`: every cell's words stand on one line, smaller until they fit their column |
| `cpad` | the table | every cell's margins |

**One rule reads a figure as it was typed**, `PORTAL.canvas.tnum(text)` -> `{ v, d, pre, suf, pct, grp }` or nothing: thousands
apart by a comma, a point, a space or an apostrophe; a decimal point or a decimal comma (both: the last one parts the decimals;
one comma that is not followed by exactly three digits is a decimal comma); a minus, or brackets, below zero; a currency's sign
(`PORTAL.SIGNS`) or its three capital letters, before or after; a per cent, which is its part of one ("25%" is 0.25); `k`, `M` or `bn` in short. `d` is the decimals typed,
`grp` whether its thousands stood apart. A date, a code and words are no figure. **One rule writes it**,
`PORTAL.canvas.tfmt(figure, nf, { sign? })`: by `nf` as above (a half goes up); with no `nf`, as it was typed (its own sign, per
cent and thousands).

**A per cent is read the spreadsheet way since step TE1d, and `pc` says so.** The cleaner writes `pc: 1` on every table. A table
without it was made before: a figure under a per cent format was then itself with a sign (25 showed 25%), so it is read once
(`PORTAL.cells.rules.tmend`) and shows what it showed: "25" becomes "25%", the words a filter, a group and a list name and the limits of a
filter and of colour by value go along, and a format says `h` where a formula, a data set or a total would otherwise come out
another figure. Whoever writes a table by hand says `pc: 1`, or it is read as one made before.

**One rule says what every cell shows**, `PORTAL.canvas.tsay(table, { sign? })` -> `[[{ t, fig?, total? }]]`, read by the renderer,
by the presentation writer and by the editing screen: a cell with `nf` whose words are a figure shows it written by its format;
every other cell its words. **A total** (the table's `total` on, more than one row): an empty cell of the last row, under a column
whose every cell that holds words is a figure (the rows `PORTAL.canvas.tbody(table)` gives: under the header row, over the total
row; a merged cell counts once), shows their sum (`total: true`), written by that cell's own `nf`, else as the column's first
figure is written (its `nf`, else its sign and per cent), with the most decimals the column's figures have and their thousands
apart where any has them. A total cell that holds words shows them: typed over, a total is kept as typed.

**Colour by value is part of the look's one rule** (`tlook`): for a column with a rule, each cell under the header row and over
the total row whose words are a figure takes, for `scale`, a fill of the rule's colour at a strength from 8 per cent (the least
figure) to 60 (the most; all alike: 34), unless the cell has a fill of its own; for `bars`, `bar: { c, a, v }`: a band of that
colour at 42 per cent, as long as its figure is large against the largest (`v` from 0 to 1). The renderer draws a bar as a band
from the cell's left, 62 per cent of its height; **a presentation file table has no data bars: they are left out of the file**, and a
scale is the cells' own fills there.

**How it is drawn** (`tableOf` in the renderer): a turned cell by the browser's own writing mode (`vertical-rl`, `sideways-lr`), its
row as high as its words need; a list as its lines, each with its mark (a bullet in the theme's brand colour, or its number);
**"Shrink text to fit"** (`PORTAL.canvas.tfit(table node)`, after the table is laid out: once it has a width): each cell's words
on one line, smaller in steps of a twentieth until they fit, never under half their size (a cell whose words still do not fit
wraps as before, at its own size; never a turned cell); the cell says how much smaller it was drawn (`data-k`), which the
presentation file reads through `o.fits(table)`. The cell the editing screen is typing (`o.typed(table, row, column)`) shows its
words as kept: never the figure its format writes, a total or shrunk words (`data-raw`).

**Two rules on plain words, the app's alone** (between the `/*app<*/` marks, beside `snap` and `join`; they name nothing of a
slide, a theme or a table, so any other grid of words can ask them):

- `PORTAL.canvas.series({ src, n, copy?, back? })` -> the `n` words that carry `src` on, outward from it (what a fill handle
  writes). Two or more figures: the straight line through them, written as the first is (its sign, per cent and thousands), each
  with the decimals it needs (no even step: two decimals finer). Names that follow one another (months and weekdays, whole and
  short, in English, French and Spanish; quarters): the next ones by their step, round again after the last, in the capitals of
  the first. Words ending in a number with the same words before it: counted on (noughts in front kept). One name or one such
  text alone is counted on by one; one figure or any other word, and whatever follows no rule, is repeated in its order; `copy`
  only repeats; `back` runs before the first (a series counted back).
- `PORTAL.canvas.order({ keys, down? })` -> the places of `keys` in order (what a sort gives): figures first, the smallest first
  (read by `tnum`), then words from A to Z (a number inside words by its size), nothing last; `down`: words from Z to A, then
  figures, the largest first, nothing still last. What is equal keeps its order.

### A table's filters (plan step N15a)

**What is kept is values.** On the table: `fr` 1 (the filter row: a filter button on every heading; kept only while the header row is
on, and the editing screen turns the header row on with it) and `fl`, the filters, one a column at the most, in the order of the
columns, each `{ c, k, ... }` (its column and its kind, `PORTAL.canvas.FLS`): `v` the values it shows ticked (`v`: a cell's words as
kept, trimmed, each once, at most as many as a table has rows, each as long as a cell keeps; `""` an empty cell); `gt` and `lt` the
figures greater or less than `a`; `bt` the figures from `a` to `b` (kept low to high); `top` the `n` largest figures (a whole number, 1
at the least). A filter of another kind, of a column the table does not have, or a second one of a column is left out; with the filter
row off there are none. A column put in, taken out or moved takes its filter along (as its colour by value).

**One rule says which rows show**, `PORTAL.canvas.tshow(table, fl?)` -> `{ rows: [true | false], n, of, on, cols, merged? }`: the
header row and the total row always show; a row between shows where every filter lets it (`fl`: filters laid over the kept ones for
the moment, while a slide is read or presented); where a merged cell reaches across rows no row is left out (`merged`). A figure is
read as a cell's figure always is (`tnum`). `PORTAL.canvas.tview(table, fl?)` is the table as it shows: its rows shown, their heights,
`of` the place each had; read as any table is (`tlook`, `tsay`), so the bands and the total row follow the rows shown (a total adds up
the rows shown). `PORTAL.canvas.tvals(table, c, fl?)` gives a column's values for its menu (`{ t, say, n }`, in the app's one order,
from the rows the other filters let through). **A new kind of condition is a kind of `FLS` and a branch of `tshow`, never code in a
screen.**

**The renderer** draws the table as it shows; a row left out stands in its place as a hidden row (`tr[hidden][data-hid]`), so every
cell keeps its `data-rc`. Where the filter row is on each heading carries its filter button (`.cv-tfb`, filled where a filter is on;
the heading keeps room for it): read or presented a button that opens the filter menu, `PORTAL.canvas.tfMenu({ q, c, fl, from, x, y,
done, sort?, host? })` (the house's menu rows: its heading, A → Z and Z → A where the screen sorts, Search values, Select all and the
column's values ticked, By condition for a column of figures, Clear this filter, Apply), which filters the table for the moment: the
drawing's holder keeps it by the table's id (`draw`'s `tf`) and lets it go when the slide is left. On the editing screen it is drawn
too and the screen's own layer takes the press; a small drawing and a file draw none. **The presentation writer and the file of
information only** hold the rows the kept filters show (the writer reads `tview`, a row's measure by its place).

### A table's formats (plan step N15b)

**What is kept is values, and a cell's words as typed.** A cell's `nf` may also be `{ k: "short", d?, ng?, cur? }` (1.2K, 3.4M, 1.1bn:
one decimal unless `d` says, a needless `.0` dropped, 999,950 written 1M) and `{ k: "date", p }` (`p`: `d` 12 Dec 2026, `n`
12/12/2026, `m` Dec 2026, `q` Q4 2026, `t` 14:30, `dt` 12 Dec 2026 14:30; nothing else of a date's format is kept). Every figure's format
(`num`, `cur`, `pct`, `short`) may say how a figure below zero shows, `ng`: none kept is a minus, `r` in red, `b` in brackets, `rb` in red
in brackets (nought never); `cur` (on `cur` and `short`) a currency of the column's own, three capitals, its sign by the app's one rule
(`PORTAL.sign({ currency })`). The table's `cv` may also hold, one rule a column (`PORTAL.canvas.CVS`): `{ k: "hi", op, a?, b?, w?, col? }`
(`op` `gt`, `lt`, `bt` with `a` and `b` kept low to high, or `has` with `w`, the words held, trimmed, 60 at most), `{ k: "icons", s }`
(`arrows` or `dots`), `{ k: "top", n, low?, col? }` (the `n` largest, `low` 1 the smallest; `n` 1 at the least), `{ k: "dup", col? }`,
`{ k: "spark", s, f?, col? }` (`line` or `bar`; `f` the column its figures start from). Anything else is left out.

**One rule each.** `PORTAL.canvas.tdate(text)` -> `{ v, day, time }` or null: a date as a spreadsheet counts days (since 30 December
1899, a time its part of a day): 2026-12-12, 12/12/2026 (the day first unless the first cannot be a month), 12 Dec 2026, Dec 12, 2026,
Dec 2026, 2026-12, Q4 2026, 2026 Q4, with or without a time (14:30, 2:30 pm), or a time alone; month names in English, French and
Spanish, whole or short. `PORTAL.canvas.tdfmt(v, p)` writes it. `tfmt` writes the new formats; `tsay` says each cell (`date`: the
day's number of a date shown; `red`: a figure below zero shown in red); a column whose figures are dates has no total; `order` sorts a
date by its day, so a date column sorts as dates whatever way each was typed. `tlook` says the new rules cell by cell: `lit` (the
kind that lit it) with a tint of the rule's colour as its fill, under a fill set by hand; `icon` `{ s, lv, c, k }` (an arrow up, flat
or down, or a dot, by the third of the column's range its figure stands in, in the theme's `ok`, `warn` and `bad`); `spark` `{ s, v,
z, c, k }` (the row's figures in the columns of its range, from 0 to 1, `z` where nought stands). The palette carries `ok`, `warn` and
`bad`, the app face's own. **A new format is a kind of `nf` and a branch of `tfmt`; a new rule or icon a kind of `cv` read by `tlook`;
never code in a screen or in the writer.** A filter (step N15a) and a sort read a cell's words as kept, never its format.

### A table's formulas (plan step N15c)

**What is kept is values.** A cell may hold `fm`: its formula's text from its "=" on, as typed (one line, 1,000 letters at the most;
anything that does not start with "=" and one more letter is left out), beside `t`, the words it shows: its result as it was last
worked out (a figure plainly, fifteen figures at the most, never a power of ten; in a cell whose `nf` is `pct`, as a per cent). `ff` 1
(only with `fm`) says a formula the app does not work out: its `t` is the result a file saved and is never changed by the rule. A cell
with `fm` keeps no `runs`.

**One rule works a table out.** `PORTAL.canvas.tcalc(table)` -> for each cell with a formula the app works out `{ v, t }` (its value:
a number, words, true or false, or `{ e }` what went wrong; the words it shows), else null. `PORTAL.canvas.tres(table)` -> the table
with every result as its cell's words (the cell then says `calc` 1, and `err` where it went wrong; the table itself where it has no
formula): `tsay` (each cell says `fm`, `err`, `ff`), `tlook`, `tshow`, `tview`, `tvals` and the presentation writer start from it, on
the whole table before any row is left out. `PORTAL.canvas.tput(table)` writes the results into the cells' `t` in place (the editing
screen, at each change; true when one changed). A formula's letters are read into a tree by one reader (numbers, words in double
quotes, TRUE and FALSE, references `A1`, `$A$1` and `B2:B9`, `+ - * / ^ &`, `= <> < > <= >=`, `%`, brackets, a name and its values
parted by `,` or `;`; 400 parts and 60 levels at the most) and worked out by the lines of `FNS` (`PORTAL.canvas.formula.names`):
SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, IF, AND, OR, ROUND, ABS, SUMIF, COUNTIF, AVERAGEIF, IFERROR, VLOOKUP, XLOOKUP, INDEX, MATCH,
TEXT, CONCAT, LEFT, RIGHT, MID, LEN, TODAY, DATE. **Nothing of a formula is ever run as a script, and it reaches only the cells of
its own table. A new function is a line of `FNS`, never code in a screen.** What a cell says when it goes wrong
(`PORTAL.canvas.formula.errors`): `#REF!`, `#DIV/0!`, `#NAME?`, `#VALUE!`, `#N/A`, `#NUM!`, `#CYCLE!`, `#ERROR!`.

**References.** `PORTAL.canvas.formula`: `addr(r, c)` -> "C4" and `at("C4")` -> `[r, c]`; `known(text)` -> whether the app works the
formula out (it reads, every name is of the set, no other sheet): one that is not is kept with `ff`; `shift(text, rows, cols)` -> the
formula for a place so many rows down and columns across (a `$` holds); `snap(table)` then `follow(table, snap, sort?)` -> every
formula's references said anew after rows or columns were put in, taken out or moved (true when a text changed); `dated(table, r, c)`
-> whether the formula answers a day.

**The renderer** writes each cell as `tsay` says (`data-date`, `data-neg` in red), lights a cell by `lit` (`data-lit`), draws an icon
before its words (`svg.cv-ic`, `data-icon`) and a small line or bars across the cell (`svg.cv-spark`, `data-spark`). **The presentation
writer** writes each cell as it shows: a red figure's run in the theme's `bad`, a lit cell's fill, an icon as a character (▲ ▼ ▶ ●) in
its colour before the words; a small line or bars in a cell have no twin in a presentation program's table and are left out (as data
bars). The file of information only and the PDF draw the slide, its icons and small lines too.

### A table's tools (plan step N15d)

**Its filters as the page's (step AF-E1).** A table may hold `fd` 1: its filters filter the page it stands on (a slide's charts, by
`PORTAL.tables.tofilt`; a dashboard's tile keeps the same word beside its table). Anything else is dropped.

**What is kept is values.** A table may hold `fzr` 1 (its heading row frozen: only with `head`) and `fzc` 1 (its first column); `hr`
(the places of the rows hidden: whole numbers between the header and the total row, each once, in order) and `hc` (the columns hidden:
never every one); `gb` `{ c, shut? }` (its rows grouped by column `c`; `shut` the words of the groups shut, sixty at the most); `dv`
(one rule a column, in the order of its columns: `{ c, k: "list", v }`, thirty values at the most, trimmed, each once in any capitals,
or `{ c, k: "tick" }`); `ln` `{ s, h?, c? }` (`c`: up to twelve pairs of a column's key and the name it had, since step OE1; a data set's own id, four to twelve small letters and figures, and a mark of what the table last
took from it). Nothing else of them is kept.

**One rule each.** `PORTAL.canvas.thid(table)` -> `{ r, c, nr, nc }` the rows and columns hidden as they act (no row where a merged
cell reaches across rows; no column a merged cell reaches across; one column at the least shows). `tcols` gives a hidden column
nought. `tshow` leaves hidden rows out (`hid`: how many). `tgroups(table, shown?, shut?)` -> the groups: `{ a, b, key, n, shut, cells }`
(`cells`: the group's row of subtotals, each cell `sub` 1, its column's cell `gkey`). `tview(table, fl?, { shut? })` -> the table as it
shows: `of` (-1 for a group's row), `oc` (the columns that show), `sub` (each row's group or null); `cv` and `dv` named by the columns
that show. `ttick(words)`; `tsay` says a tick as ☑ or ☐ (`tick` 1 or 0) and a group's row (`sub`). `tfind(table, words)` -> `[[r, c]]`;
`trepl(table, words, by, at?)` -> how many cells changed, in place. `tcsv(table)` -> text with commas; `tsheet(table, { name })` ->
the files of a workbook of one sheet (for `PORTAL.zip`). `thash(cells)`; `tlink(table, cells, same?)` -> the table with the data set's
rows (`same`: in place). `tkeep(table, snap)` -> the tools follow their rows and columns after a step (`formula.snap` before it).

**The renderer** draws a group's row (`tr[data-sub]`, `data-shut`; its chevron `.cv-tgb`, a button where the slide is read or
presented, opening or shutting it for the moment), a tick (`td[data-tick]`, `svg.cv-tick`), a frozen cell (`data-frozen`, sticky on
the slide's ground) and a frozen table that holds more rows than its frame (`data-scroll`); a hidden row stands as a hidden row in its
place; a hidden column is not drawn. **The presentation writer** reads `tview`: the hidden rows and columns left out, the groups'
rows in, ticks as ☑ ☐.

### A chart linked to its table, and the same table on a dashboard tile (plan step N15e)

**What is kept is values.** A chart of a slide's own may name a table on the same slide instead of a page: `{ k: "chart", tb, lf?, lt?,
c1? }`, `tb` the table's id (`o` and seven small letters or figures), `lf` its form (`bars`, `line`, `area` or `pie`; none: columns),
`lt` its title (one line, 80 letters at the most), `c1` its colour. It holds no `from`, `std` or `kpi`; a theme's page holds none. The
table hidden is the thing's own `hide`, as the eye of the list of everything keeps it. A dashboard's table tile keeps `tb`, a table
cleaned by the table rule (`PORTAL.canvas.obj(..., "slide")`), and `fd` 1 where its filters filter the dashboard.

**One rule of a chart's figures from a table.** `PORTAL.canvas.tfigs(table, { fl?, shut?, cur?, words? })` -> `{ names, kind, cells,
figN, first, cats, series: [{ name, c, v }] }` or null: read from `tview` (the filters kept, or `fl` for the moment; the groups shut, or
`shut`; hidden rows and columns left out; a group's row of subtotals left out; every formula's result), the rows under the header row
and over the total row. "Make it a chart" (plan step S14) keeps `cells` as figures of one's own; a linked chart draws `cats` and
`series`. `LFORMS` lists the forms.

**The renderer** draws a linked chart from the drawing's every thing (`o.all`, a hidden table too; else the list drawn): an `svg` of
shapes in the chart's box (`.cv-lchart`, `data-tb`): columns, bars, a line, an area or a pie; six series and forty rows at the most;
its scale's figures short; the legend under it; its colour `c1` (the theme's brand where it says none), then the theme's deep, grey and
lighter shades. Its words carry `translate="no"`. A table that is gone, or holds no figures, leaves a dashed frame that says so. Where a
slide is read or presented, a filter or a group set for the moment on the table draws its linked charts again (`relink`), and
`o.tfDone(id, filters)` is told. **The presentation writer** asks the caller to draw it (`drawn`), as a slide's live charts; a hidden
table is left out of every file.

**A dashboard tile's table.** `PORTAL.canvas.tableTile(node, table, { tf, done })` draws the table as wide as its node, in the app's mode
(the dark face's raised ground and `reface`), live: its filter buttons and groups act for the moment (`tf`, held by the tile), `done`
told when a filter is set. `PORTAL.editor.open({ mode: "tile", tile: { table, name, up, keep(table), back(), fd(), setFd(on) } })` opens
the slide's editing screen on that table alone (`data-tile` on the screen: no strip, no insert bar, no preview, no slide's actions),
with the same Table panel; what is kept is handed back by `keep`.

## The house's own slides

`"slides"` in `themes/house.json`, handed to the page as `PORTAL.theme.slides` (`engine/theme.py` checks them: `slides`): a theme
document's `look`, `cover`, `main` and `closing`, **places in inches, colours as the theme's tokens only, no words and no name**, so
any company's brand colours and logo dress them. `PORTAL.canvas.house()` reads them through the rule above (nothing of them is
dropped: `tools/check-canvas.mjs`); **Standard** (`std()`) is them; a new theme starts from them.

| Canvas | What stands on it |
|---|---|
| Look | 16:9; Title 24, Subtitle 12, Heading 14, Body 11, Small 9 pt; the house theme's own two typefaces (its title font and its reading font) |
| Cover | the `deep` ground; two rings and a dot in the `brand` colour (at 55 % and 30 %); a logo box (the settings' logo); the title (`role: title`, 40 pt, white), a second line (`role: line2`, 14 pt, brand), the presenter's line (`role: by`, 11 pt, white at 70 %); the three lines start on one left edge (the two lines have no inset, `pad` 0, as the title has none) |
| Main | a `white` ground; the title (0.5, 0.45, 9 × 0.37 in, the Look's Title size, `strong`), the subtitle (0.5, 0.92, 9 × 0.24, `grey`), the place for content (0.5, 1.28, 9 × 3.77), the page number (0.5, 5.23, the Small size, `grey`; the cover counts, so the first page of content is 2), a logo box (8.7, 5.17, 0.8 × 0.3) |
| Closing | the `deep` ground; a ring in the `brand` colour; the title (44 pt, white), a second line (`line2`) and a contact line (`contact`), both empty and on the title's left edge (`pad` 0); a logo box |

Their words come from where they are used: on a cover the title is the deck's title (else the product's name), the second line
the theme's own words (else the company's name), the presenter's line the presenter and the date asked when downloading (not drawn
without them); a closing's title its own words (else "Thank you", the app's word, in French and Spanish too); a line with nothing
to say is not drawn.

## The rules that read a theme

| Rule | Gives |
|---|---|
| `look(theme)` | the theme's look laid over the house's: its size, its five text sizes, its typefaces, its tiles, its band |
| `palette(colours)`, `ink(token, palette)` | a token as a colour: `brand`, `strong`, `ink`, `deep` from the theme's colours (by default those in force, `PORTAL.company.colours`; a shade not given follows the brand, `deep` the dark), `dark`, `grey`, `panel` from the house theme's light face, `white` white; `none` and an unknown name are no colour |
| `resolve(theme, slide, o)` | what a slide of one's own shows: its theme's Main without the guides (the place for content, a box with no look of its own), the title and the subtitle with the slide's words (`slide.title`, `slide.lead`), no subtitle without words (outside the editor), each part as the theme has it or as this slide has it (`own`, by the part's id: hidden, or the part whole and of the same kind; else the theme's), then its own objects; its ground is `slide.bg`, else its theme's Main's. The theme's objects are marked `of: "theme"`, one the slide changed `mine` too |
| `unfilled(q)` | whether a thing is a layout's place that holds nothing yet: `ph` on a text with no words, on a picture with no `src` or on a chart with neither `from` nor `tb` (made by `PORTAL.layouts`, `templates/layouts.js`, step SL1; a template's picture to choose is one) |
| `framed(own, slide)` | whether a slide keeps its theme's still frame while it is presented (never with a ground picture of its own, `slide.pic`: step S12c): it changes nothing of its theme's parts but, at most, the title's and the subtitle's place and look; a slide that hides or changes another part brings its own frame, as a slide of another theme does (`present.js`, `views/lib/slide.js`) |
| `mainOf(theme)` | the place for content of a theme's main page (`{ x, y, w, h }`), the house's where the theme has none |
| `rehome(objs, from, to, S)` | a slide's own things moved to another theme (plan 3.9): when every one stands inside the old place for content (`from`), all are made smaller in proportion (never larger) into the new one (`to`); else each keeps its place and is only kept on the slide (`S`: its size). What went in is not changed |
| `lay(objs, area, how)` | a slide's own things laid out in the place for content, in reading order (the Slide panel's "Columns"): `"1"`, `"2"`, `"3"` columns, or `"big"` (a large one and the rest beside it), a gap of 0.12 inches; a thing that keeps its shape (`lock`) stands in the middle of its cell; a turn is taken off; the order of the layers stays |
| `room(objs, theme)` | where a thing put on a slide that holds things already goes: `{ area }` under the lowest thing in the place for content while 0.8 inches or more are left there, else its lower third, `{ area, over: true }` (over what is there; said) |
| `toFlow(objs, theme)` | what stands on a slide as tiles of twelve columns again (plan 3.10; the inverse of the carry), in reading order (by `y`, then `x`): a text by its paragraphs' roles (a heading, a list, steps, a statement, a figure, a link, else a text), a table, a picture of its own, a live chart; its width the nearest of the engine's widths (3, 4, 5, 6, 7, 8, 12); where it leads, its note and a hint kept. A shape and an icon have no tile: counted in `left`. `{ items, left }`. Read by the assistant for a slide the editing screen keeps (`shell/shared.js`) |
| `scratch()` | what a slide from scratch wears: the house Main's title, subtitle and place for content on a white ground; no logo, no page number, no shapes |
| `canvas(theme, which)` | one of a theme's canvases (`cover`, `main`, `closing`), the house's own where the theme has none |
| `says(obj, o)` | what an object's words say, by one rule for the screen and the presentation file: the words the download gives for its role (`o.words`: the deck's title, the presenter and the date), else its own, else a cover's title the product's name, a closing's title "Thank you" (`app`: the app's own word), a cover's second line the company's name; nothing when a line has nothing to say (it is not drawn) |
| `frameOf(theme, o)` | the frame a page wears as a slide (present.js's `F`): `w`, `h`, `footer` (none), `ground`, `title` and `subtitle` (place, size, weight, alignment, colour, a presentation program's placeholder), `main`, and `plan`: the decoration in paint order (`objs`), the places for content with their look (`boxes`), the page number (`num`: place, size, colour, how it reads, or `off`), the slides' tiles, the areas' own further formats (`fmt`; the main area's whole format, its size, alignment, colour, its weight as set and a border that is none (`ln: "none"`) included, for the tiles in it), a band behind the title, the ground's picture, a size that is not 16:9. Its colours are written out. With the house's Main it is the frame a page wears today (the title, subtitle and content areas within a hundredth of an inch) |
| `lum`, `contrast`, `legible` | the contrast rule: 4.5 to 1 against a ground, or against both ends of a gradient (present.js reads it here) |
| `fromFile(data, which, size?)` | an uploaded cover's or closing slide's own shapes as objects (step S8; `PORTAL.brand.objects` is the same rule): the slide as `templates/brand.js` `one` reads it (`data.screen`, or the drawing itself), `which` cover or closing -> `{ objs, pmap, more, fit, groups }` (`groups`: each group of the file with its members' ids, round step R6; `more`: how many shapes beyond the 600 a page holds of its file's own). One object a shape of the slide's own, in its order, named after its id (`o` + its id in base 36 + `f`; a cover's title `title`), at its box in inches with its turn: a shape that holds words is a `text` (on a cover its title placeholder the `title`, `role: title`, its presenter's placeholder `role: by` with no words of its own: the download gives them), its paragraphs and runs with the look the canvas holds (each run's family, size, colour, weight and slant; the first paragraph's alignment; the box's anchor, line spacing and fitting; a spacing of letters, capitals, a shadow or a transparency every run has), a line break inside a paragraph beginning another (`pmap`: where each of the file's paragraphs begins, by shape id); any other shape an `art`. A closing has no roles. More than 80 shapes: the first 80, and `more` says how many more (the page then stands whole, as before step S8). The same file always gives the same objects, cleaned by `clean` |
| `fitIn(fw, fh, w, h)`, `scaleObj(q, F)`, `fitted(page, screen, size)` | round step R5: a drawing of one size scaled to fit a box of another, centred (`{ k, x, y }`, the same size to a hundredth: `{ k: 1, x: 0, y: 0 }`); a file's object scaled by it (place, size, words' sizes, letter spacing, shadow); a cover or closing page whose file's things (`sp`) stand fitted to another slide than `size` (or, kept before R5, at the file's own size) fitted to `size`, marked `from.fit: [w, h]`. `fromFile` with `size` gives the things scaled (and `fit`) |
| `faceKind(fam)`, `face(fam)`, `standIn(fam)`, `faceHas(fam)` | round step R5: a family's kind by its name (`serif`, `sans`, `mono`; unknown: `sans`), the family with the faces of its kind standing in for it, those faces alone, and whether this device draws the family (measured). The renderer writes a thing's own family with the stand-ins of its kind, never the house's reading face |
| `groupIn(box, frame)`, `groupOut(box, frame)` | round step R6: a box led through a group's frame and back. `frame`: `{ x, y, w, h, rot?, fh?, fv?, cx, cy, cw, ch }` (the group's place, its turn and flips, its members' own frame); `box`: `{ x, y, w, h, rot?, fh?, fv? }`. `groupIn` gives the member as it stands outside the group (an upright box, its turn, its flips, and `kx`, `ky`: how much wider and higher its own drawing is drawn there); `groupOut` the box of a thing standing outside as the member's own box in the frame. Plain numbers in any one unit; they name no slide, file or kind of thing |
| `opened(page, screen, size)` | round step R6: a cover's or a closing page kept while a group of its file stood as one drawing, read with a file whose groups are opened: a thing that names a group gives its place to the group's members (moved and sized as the drawing was, hidden as it was, one group); the same page where no thing names a group. `fitted` asks it first |
| `owned(page, screen, size)`, `fileKind(as, words)`, `stops(f)` | round step R6b: the carry of a page kept while its file's things were drawings, the one rule that says the kind a shape of a file is on the page, and whether a gradient's stops still stand. See "A file's things as the canvas's own kinds" |
| `animFor(anim, objs, pmap, groups?)` | an uploaded slide's animations by what stands on it now (step S8): an effect whose shape was removed or switched off, or whose paragraphs are no longer there, is left out and counted (`gone`); an effect that names a group of the file (`groups`, from `fromFile`) stays while any member of the group stands; a paragraph's place follows `pmap`; a step left empty goes; a step that waited for a click still waits for one. `{ steps, odd, skip?, gone? }`, null for a slide with none |
| `tiles(theme)` | the slides' tiles as the house theme has them, the nine values a theme may change (`r`, `box`, `small` corners, `ends` round or box, `ctl` height, `shadow`, `border`, `pad`, `gap`): its tile, box and small corners, its controls' ends and height, its shadow, a border, a padding of its text size and a seventh, a gap of its text size. The editing screen's Look shows them; present.js lays only those a theme changed |
| `carry.theme(values, o)` | a theme kept before the canvas (its slide plan, `plan` in its values) as its canvases, by the rules that drew it (section 4 of `docs/plan-editor.md`): every value the plan does not set comes from the frame it started from (`o.base`: its own template's frame and text styles when it has one, else the slides in use; with none, the house's Main); a theme that started on the house theme writes its title, subtitle and ground as the house theme does; a value it sets wins. Its areas become Main's `title`, `subtitle`, `main`, `num` and logo boxes (an area off is `hide`), its boxes, logo areas and shapes objects in the old paint order (those behind first), its formats keep their names (a kept `sh` is one drop effect), its ground, band, tiles, sizes and shape go to `main.ground` and `look`. The slide is made 10 inches wide, every place and a text's size in points in proportion. A theme that holds a canvas already is read as it is; the same values always give the same canvas. `o`: `{ base, own, main (its main logo's index, -1 for none), gpic, theme }`. A cover and a closing slide of its own are carried at S7; until then the house's stand |
| `carry.slide(record, o)` | a slide made before the canvas (plan step S10a, section 4 of `docs/plan-editor.md`): what the KPI engine kept for it (`portal.widgets["slide-<id>"]` or a file's `kpis`), read as the engine reads it (its first twelve views; the starred one by an id of its own, one kept before the star by the name that showed last; its inbox after it; a tile once; up to forty) -> `{ objs, tabs, views, left }`: the tiles of no tab (with none, of the first tab) laid out in the Main of the theme it wears (`o.theme`) as objects: in rows of twelve columns, each row as high as its words need and a chart, a table, a picture or a text sharing what is left, or where a free canvas had them (a column the Main's twelfth, a row of 56 px of a page 1,200 px wide), all made smaller into the Main where they reach beyond its foot, the last ones in the Main's places for content; a component as words with their roles (a heading `h`; a list `b` and steps `n`, a bullet or a number typed before a point taken off; a statement `q` and `by`; a figure `v`, its name and `by`; a link `go`) with its runs, a table (a column of figures standing right) and a picture of its own (`src`) under a heading of their title, a live chart of another page (`chart`: `from`, `std` or `kpi` without its empty values); its size in proportion (its kind's standard size on a page is the Look's for that role), its colours the theme's tokens (the titles' colour `strong`, text `dark`, quiet text `grey`) or the house face's own written out, its words fitting their box (`fit: "shrink"`), a note under it (`memo`), where it leads (`to`) with "Open <page>" under its words (`o.name(to)`); `tabs`: every other tab in order with its tiles (each becomes a slide of its own); `views`: the names of its other views; `left`: what could not be carried (a KPI of the slide's own data, a chart of no page). Fixed rules: the same record gives the same objects |
| `flow(items, theme, o)` | tiles laid out in a theme's Main by the same rule, as objects (a way of making a slide that still writes tiles, until plan step S15) |
| `stamp(value)` | a short stamp of a value (the same value, the same stamp) |
| `carry.base(data)` | a slide template a theme kept before plan step D2 (its record's `template.data`, as the deleted template reader wrote it) as the plain values `carry.theme` starts from (`o.base`): `{ frame: { w, h, ground, title, subtitle, main, logo, num: null }, styles: { title, subtitle } }`, each area its `x y w h` and a title's `pt b al c`, the logo's place it gave; null when it holds no title or no place for content; anything else of the kept data left out. Read for the carry alone (`thBase` in `shell.js`); `tools/check-canvas.mjs` freezes a record with a template keeping its places (step D1) |

## The renderer

`PORTAL.canvas.draw(root, list, o)` draws a list of objects into `root` (an element in the document, or in a view's root), each
placed absolutely at `o.px` pixels to the inch (128 on a slide), in paint order; `o`: `px`, `theme` or `look`, `colours`, `files`
(`logos`, `spics`, `logo`), `ground` (to know a dark one), `words` (`title`, `line2`, `by`, `contact`), `which` (cover, main or
closing), `page` and `pages`, `show` (build steps), `editor` (guides), `mini`, `chart(obj)`, `art(obj)` and `file(obj)` (step S8: for an
object of an uploaded slide, `{ back, ins, wrap }`: its own drawing from the file, upright at its box, the insets of its words in
inches and whether they wrap; `present.js`'s `fileDraw(d, parts).file`).

- **Words** are `.pz-tx` boxes of `<p>`, one a paragraph (so a cover's animations name a paragraph as before), each with its role's
  size from the Look (a heading, a figure at the Title's size × 1.2, a statement at the Heading's × 1.3, the line under it at the
  Small size) in the theme's heading or body typeface; an object's own `f.pt` sets its body size and its roles keep their proportions.
  **Words always say their colour** (a slide never takes the app's light or dark face); on a dark ground (darker than a fifth of
  white) a word or an icon below 4.5 to 1 is white, and a link's pill writes in the brand where its ink cannot be read, else white. A text box's words are inset as a presentation program insets them (0.05 in above and
  below, 0.1 in at the sides) unless its `pad` says otherwise; a title and a subtitle have none. **The user's own words carry
  `translate="no"`** (a deck's and a slide's words, the presenter's line, the company's and the product's names, a table's cells, a
  shape's words): the language watcher leaves them; only the app's own words ("Thank you", "Page <n>") speak French and Spanish.
  **No colour and no font is typed in the renderer**: a colour is a token read against the theme, a typeface and what stands in for
  it are the theme's (`PORTAL.theme.fonts`; with none given, the words take the family of what holds them).
- **A kept shadow** (`sh`) is one drop shadow (decision 37): a shape's is drawn by present.js's own drawing on the shape itself and
  never again round it; any other object's is the effect it becomes, straight down 2.88 points, blurred 4.32, in the theme's `dark`
  at 30 % (an effect with no colour of its own takes the theme's `dark` too).
- **Shapes** are drawn by present.js's own drawing of a theme's shape (`PORTAL.shell.present.shape`), so the slide, the editing screen
  and the presentation file agree; **pictures** fill, fit or are cropped, with their corner and outline; **icons** are their line
  drawing by the package's own rule at their weight and colour, animated where chosen (standing still on the editing screen, in a
  small drawing, in a file of information only and with reduced motion); **tables** are a real table (a header row, a column of figures standing right with its heading, its columns
  at the widths `tcols` gives, a row at least as high as its `rh`, a merged cell spanning its columns and rows, cell padding, a line
  break in a cell kept; each cell carries `data-rc`, its row and column, for the editing screen), **its look by `tlook`** (plan step
  S13b): each cell's ground, words and weight, and every line drawn once (a cell draws the line over it and before it, and at the
  table's edge the line after it and under it; borders are separate, never collapsed, so the browser chooses no winner); two cells
  that share one plain ground with no line between them lap a pixel, so no hairline of the slide's ground shows where a slide is
  drawn smaller or larger (the lap is drawn a pixel short of the cell's other edges, so a row's top and foot stay sharp); the
  table's own box carries its rounded corners and its shadow, and every cell of a table with rounded corners is drawn as its
  corner cells are (each with a corner too small to see), so a line keeps one weight along its whole length; **what a cell says
  by `tsay`** (plan step S13c: a figure by its format, a total worked out, `data-sum`), a data bar, a turned cell, a list's lines and
  words shrunk to fit as "A table's figures, and the extras from a spreadsheet" describes; a **logo box** shows the theme's logo it names, else the logo the company's settings name, always fitted;
  a **chart** is drawn by `o.chart(obj)`, else (and always in a small drawing) as a chart's drawing in the brand colour unless
  `o.art(obj)` gives its form's own; **art** by `o.file(obj)` (its file's own drawing, flipped in its box where the canvas flips it),
  else `o.art(obj)`. An object of an uploaded slide (`sp`) stands in a holder of its own as large as the slide (`.pz-an[data-sp]`, its
  box in `data-box`), so its file's animations play on it; a text's own shape from the file is drawn under its words (`.cv-back`), its
  words inset as the file insets them and on one line where the file keeps them so.
- Every object carries `data-cv` (its id) and `data-k` (its kind), and one with a role `data-role` (a cover's or a closing slide's
  title, second line, presenter's or contact line).
- An object with `sp` stands in a holder as large as the slide (`.pz-an[data-sp]`, turning round the shape's middle), as an
  uploaded cover's shapes do, so `anPlay` plays its animations unchanged. With `o.show` every object that is not the theme's carries
  `data-pz-step` in paint order.
- Their look (a bullet, a step's circle, a statement's line, a link's pill as the app's own, a table, a chart's place, the guides) is
  the block "a canvas" at the end of `templates/shell.css` and of `templates/styles/portal.css`, word for word (`tests/test_canvas.py`).

`PORTAL.canvas.mini(view, width, o)` is the same drawing made smaller, at the slide's own shape, for the strip of a theme's canvases,
the list of themes, the Templates screen, a presentation's strip and the home's previews: `view` is `{ theme, which, slide, colours,
files, words, page }`; a second call with the same canvas gives a copy at once (kept by a stamp of what it shows, the last 80; a
drawing that holds an icon drawn before the icons were read shows its copy made again once they are, step S11c); it is
drawn only once it comes into view (`o.now` draws at once); `o.fluid` makes it as wide as what holds it (a tile of the home, the strip
of a presentation's slides: `PORTAL.shell.slides.mini`, a slide in the theme it wears without its page number). A note (`memo`) is
drawn by the renderer in one line of small words under its object (`.cv-memo`), a build step with it. The walkthrough block "The canvas renderer" checks every object's place,
both roots, both faces, the dark ground, the roles, the holders, the steps and the small drawings, the house Cover's and Closing's
one left edge, a shadow drawn once and the user's words left untranslated in French, on both companies.

## Made on the editing screen (step S6)

What `templates/editor.js` writes is the model above, cleaned by `clean` like anything read back (`made()` in
`tools/check-canvas.mjs` is such a theme, checked against the page's and the store's cleaners):

- **A text** placed from a seed holds its paragraphs with their roles (a list's `b`, steps' `n`, a statement's `q` and `by`, a figure's
  `v` and `by`, a heading's `h`); what is typed keeps those roles (a new line takes its line's role, Tab sets a bullet's `lv`), words
  formatted while typed are `runs` (only while they spell the paragraph), pasted words are plain. A text box with no `fit` grows and
  shrinks to its words (its `h` written as it is typed or formatted); `fit: shrink` makes the words smaller on screen until they fit
  (the renderer's `fitWords`, where the drawing is laid out), `fit: none` keeps its size.
- **A shape** starts with a look of its own (`f`: the brand's fill, an outline in `strong` of 1 point, white words; a line, a bracket
  or a brace `ln: brand`, `lw: 2`; an arrow `a2: tri`); a line drawn right to left or upward is turned (`fh`, `fv`). Its own words are
  plain paragraphs (`paras: [{ t }]`, no roles, no runs).
- **A picture** on a theme's canvas names one of the theme's pictures by its place (`p`), keeps its shape (`lock: 1`); cropped, its
  `fit` is `crop` and `crop` its shares in hundredths. **An icon** has no colour until given one (drawn in the theme's `dark`).
- **Effects** (`fx`) are at most four (eight since round step R12, one of each kind); a kept `sh` is written as a drop effect once its effects are changed. **A group** is a shared
  `g`; arranged things move by their group.

## A cover and a closing page (step S7)

A theme's cover and closing slide are **designed here** (the canvas's objects and ground) or are **a presentation file of the theme's
own** (its first slide, read by `templates/brand.js` `one`, kept whole in the theme's record as `cover` or `closing`: `{ name, data,
raw }`). `made` says which is in force; the file is kept while the page is designed here, so the switch over the slide (Design from
scratch | Upload a cover) goes back and forth without choosing it again, and the panel takes it out. A file kept before the canvas
(the canvas as the house has it) is read as `made: "upload"` with its `from` when the editing screen opens it. Until step S8 a file's
slide stood whole and locked: nothing of the canvas was drawn over it and no tool acted on it.

**From step S8 a file's slide in force is made editable**: its objects are its own shapes (`fromFile`), the page designed here kept
aside in `alt` (and the file's objects there while the page is designed here, as they were left, so the switch goes back and forth
without losing either); what its layout and master draw stays the file's own, under them. Words are retyped, a drawing moved, sized,
turned, flipped or removed; a thing of the page's own may be added. Its animations are `animFor` its objects. **Since round step R6
(the owner's observation 40: "Everything from the file becomes modifiable")** a group of the file comes in opened and kept as a group
(each member an object with its place on the slide, the members of one outermost group sharing `g`; the reader's items say the groups a
member stands in, `grp`, and what it is and how it is painted, `as`; `fromFile` returns `groups`), a drawing is dressed over its file's
own drawing (a fill, a border, an opacity, effects, a picture of the theme's in the place of its own: the renderer's `fileLook`, only
where the page's look differs from the file's), a text takes its box's fill and border and its effects, and a page holds up to 600
things of its file's own beside its own 80 (a slide of more stands whole and locked). **A file of another size is scaled to fit, centred** (round step R5; the owner's observation 40.2a): one rule,
`fitIn(fw, fh, w, h) -> { k, x, y }`, scales its things into the theme's slide (`fromFile(data, which, size)`, `scaleObj`: places, sizes,
words' sizes, letter spacing and shadows in proportion); what its layout and master draw is drawn in one layer scaled the same way, the
bands at its sides in the slide's own ground (`fileDraw`, `slideOf`); in a presentation file its own slide, layout and master are scaled by
the same rule on their own words (`scaleXml` in `templates/brand.js`, called by `graft`), so a patch reads the slide in the theme's
inches. `changed` says it differs from its file. **What the slides wear**: a slide of a file
changed on the canvas is written into `sl-data`'s `ends` as a designed one is, with `up: 1` (its objects; the file's drawing, parts and
slide stay where they were); one left as its file has it stands as before.

**What the slides wear** (one fixed rule, `endsOf` in `templates/shell.js`, at boot and when Done leaves the editing screen): a
default theme's cover or closing canvas that it keeps (one that differs from the house's) is designed, unless it says `upload` and its
file is there; designed, it is written into `sl-data` as `ends: { look, cover?, closing? }` (each `{ objs, ground, gpic?, move?, files:
{ logos, spics, logo } }`: its picture and the files it names, written out), which `templates/present.js` draws (`cvSpecial`, its
transition through `trOf`) and writes in a presentation file. An uploaded one stands beside the portal's own package as `up` and is
grafted onto it when a presentation file is written; one changed on the
canvas (`ends[w].up`) is drawn from the file's own drawing under its objects, its animations by what still stands (`fileDraw`,
`fileSpecial` in `present.js`), and its own slide is patched in a presentation file (`PORTAL.deckfile.patch`, below). One the theme leaves
as the house has it is the house's own (no slide template since step D2).

## A presentation's own cover and closing (step S12d)

The owner's observation 24d ("the new presentation should have a cover page and a Closing page so that, if needed, the user can
modify the text and add some changes"; chosen "The deck's own copies"). A presentation of one's own keeps a cover and a closing
**on its own line of `portal.decks`** (`cover`, `closing`), each **a canvas cleaned by the rule of a theme's cover and closing page**
(`PORTAL.canvas.clean({ cover | closing: page }, "theme")`: the fields of "A canvas" above, `made`, `from`, `changed`, `move` and
`alt` included), with two fields of the presentation's own beside it (`dkEndClean` in `templates/shell.js`):

| Field | What it is |
|---|---|
| `th` | The theme it was copied from: `"std"` or a theme's id. Its look, its colours and **the files its things name** (a logo box's `lg`, a picture's `p`, a ground picture, the presentation file of an uploaded slide) are read from that theme, by their place; a theme removed since is the default's. Nothing of the theme is ever written by a presentation |
| `off` | `1` when it was deleted: hidden, kept as it was (Undo, or "put back", shows it again) |
| `fl` | `1` while it holds files of its own (step N12): the record `deckend:<page>-<id>` of this browser holds what differs from its theme's files, by place (a list's place, or a single file; `0` where the theme's was taken off), and is laid over the theme's wherever it is drawn, played or written (`dkRec`). Absent: its theme's files alone, as `th` says |

Made when the presentation is made, from the theme its first slide wears (none said, from scratch: the default's; a page the theme
leaves as the house has it: the house's); a presentation kept before gets them the first time its page of slides opens. A page
designed on the theme comes without the file the theme keeps aside (`alt`, `from`, `changed` go); one that is the theme's own
presentation file in force stays so (`made: "upload"`), standing on the theme's file.

**On a presentation's own cover the title (`t` of its `title`) and the presenter's line (the `paras` of its `role: "by"` text) are
typed**, for that presentation alone (on a theme's cover both stay the download's). Where no title is typed the cover says the
presentation's name; a presenter named when downloading stands in the typed line's place.

**Resolved to be drawn, played and written** by `dkEndPlay(deck, which)` in `templates/shell.js`, through the rule that resolves a
theme's (`endsOf`): `{ th, colours, look, off, own?, up?, view? }`: `own` a designed page, or a file's slide changed since (its objects,
ground, picture, transition and the files they name, with the look and the colours of its theme); `up` the file of the theme's own it
stands on while that is in force; `view` what a small drawing shows. `PORTAL.shell.decks.ends` hands them on: `play(routes)` for
`templates/present.js` (every route a slide of one presentation: its cover first and its closing last unless `off`, in the place of the
default theme's; also where a presentation file or a presentation file of those slides alone is written), `mini(deck, which, width)`
for a tile, a strip and the card it is read on, `load`, `raw`, `keep`, `again` and `back` for the editing screen and the page of
slides. **A downloaded file carries them resolved** (`deckends` in `fp-data`, beside `decks`: by the presentation's id, `{ cover, closing,
says, by }`, each page as above, `says` what its cover says where no title is asked for; a presentation file of a theme's own that
several stand on goes once, in `_up`, named by its place; a file of chosen pages carries those of the presentations it holds a slide
of; cleaned by the canvas's rule as it is read): a file holds no theme to read them from. A cover that stands on its theme's own
presentation file says the presentation's name until a title is typed on it (the file's sample title is none).

## In a presentation file

`templates/deckfile.js` writes a canvas as the presentation format's own shapes (step S3; `docs/plan-editor.md`, section 7), in the page and in
Node, with the renderer's rules (`says`, tokens read against the theme, a word or an icon below 4.5 to 1 on a dark ground white):

| Function | Gives |
|---|---|
| `PORTAL.deckfile.ids(from)` | one counter of shape ids for a slide, from 2: the theme's decoration, the title, the subtitle, the page number and the page's own shapes (`PORTAL.deckfile.draw(host, { ids })`) all take their ids from it |
| `PORTAL.deckfile.objects(list, o)` | a promise of `{ xml, rels, media, left, next }`: a title, a subtitle and a text as text boxes (paragraphs with their roles' sizes, bullets, numbered steps, runs, insets, anchor, direction, fitting), a shape as the presentation format's own preset (a line, an arrow, an elbow and a curve as a connector with its heads; an end joined to a thing names that thing's id and its site, so the line follows in a presentation program too: step S6c, "Lines that stay joined" below), a picture filled, fitted or cropped with its corner and transparency, an icon as one free form of its package's static shapes at its weight and colour (`PORTAL.icons.paths`), a logo box as its logo fitted in it (a dark logo on a dark ground written again in white), a box with a look of its own, a group as a presentation program's group, effects as its shadows and soft edges; **a table as the presentation format's own table** (plan step S13a: `a:tbl` in a `p:graphicFrame`: its columns at the widths `tcols` gives, its rows at the heights `o.rows(obj)` measured, else its `rh`, else one line of its words; a merged cell as `gridSpan` and `rowSpan` with the cells under it marked `hMerge` and `vMerge`; a figure and its column's heading right; runs, a line break, the cell's padding as its margins; **its look as the cells' own properties, read from `tlook`** (plan step S13b; never a named table style, so the file looks the same in any program): the switches as `firstRow`, `firstCol`, `lastRow`, `lastCol`, `bandRow`, `bandCol` on `a:tblPr`; in each `a:tcPr` its four sides (`a:lnL`, `a:lnR`, `a:lnT`, `a:lnB`: the line's colour at its strength, its width, `solid`, `dash` or `sysDot`; a side with no line as a width of 0 with no fill), then its ground (`a:solidFill`, a tint as the colour with its alpha; `a:gradFill` of two stops downwards; `a:noFill`), and its `anchor`; the cell's alignment and its line height on its paragraph; its words' family, size, weight, italic, underline, strikethrough, capitals, colour and highlight on each run (a run's own look first; title case written out, a presentation program having no such cap); a table's rounded corners and shadow are not written; **since plan step S13c a cell is written as it shows** (`PORTAL.canvas.tsay`: a figure as its format writes it, a total worked out, as plain words standing right), a colour scale as the cells' own fills (data bars have no twin: left out), the cells' margins as `marL`, `marR`, `marT`, `marB` on every `a:tcPr`, words turned as `vert="vert"` (down) or `vert="vert270"` (up), a list in a cell as one paragraph a line with a hanging indent and the presentation format's own bullet (`a:buChar`, in the theme's brand colour) or number (`a:buAutoNum`), and words a table shrank to fit at the size the slide drew them (`o.fits(obj)`: by `"row,column"`, how much smaller); never inside a group); `left` names what is not written (a live chart with no `drawn`; a drawing of an uploaded slide, which stays in its file's own slide: `patch`; a picture that cannot be read). `o`: `ids`, `theme` or `look`, `colours`, `files`, `ground`, `words`, `which`, `bytes(src)` (any picture as PNG or JPEG: the page's own drawing; without it a PNG or JPEG is read as it is), `white(src, ground)`; and for a slide of one's own (step S10b) `ph` (`{ title: 'type="title"' }`: the title written as the layout's placeholder), `num` (`{ page, pages }`: the page number written as the presentation format's own field with its words) `drawn(obj, ids)` (a live chart, or a page's own content, drawn by the caller: a promise of `{ xml, rels, media }`, present.js drawing the thing as the page draws it, `PORTAL.deckfile.draw(node, { self: true })`, else as a picture) and `rows(obj)` (a table's rows as high as the slide draws them, in inches); a note under a thing (`memo`) is a line of small words under its box |
| `PORTAL.deckfile.end(c, o)` | a promise of `{ xml, rels, media, plain, left }`: a cover or a closing slide written from its canvas (step S7): its ground's colour, its picture as a shape behind everything (cut, fitted, stretched or tiled, at its transparency), its objects by `objects`; a closing with no picture of its own takes the deck's dark ground. With `o.hide` (a slide template's layout) the slide hides the layout's and the master's shapes and says its own ground, even a white one. `o`: `look`, `palette` or `colours`, `ground`, `words`, `which`, `files`, `bytes`, `white`, `hide`, `ids` |
| `PORTAL.deckfile.patch(xml, o)` | a promise of `{ xml, rels, media, left, said }`: an uploaded cover's or closing slide's own XML (as grafted) patched with what its canvas holds now (step S8; `docs/plan-editor.md` section 7): a shape moved, sized or turned gets its `a:xfrm` written (also where a placeholder took its place from its layout), a drawing flipped on the canvas is flipped again from the file's own; words retyped or given another look replace the paragraphs of its `p:txBody`, its `a:bodyPr` and `a:lstStyle` kept (its anchor, insets and fitting where the canvas changed them; the cover's title and presenter's line as the markers the export fills); a shape removed (or switched off) leaves the tree and the timeline is pruned (`prune`): its effects, paragraph ranges that no longer exist, an interactive sequence its trigger was, empty groups and steps, the build list; a thing added is written by `objects` in the canvas's order with ids above every id of the slide. Nothing else of the slide is touched. A patch that cannot be made says why in `said`; the export then keeps the file's slide as it is and says so. `o`: `objs`, `screen` (the file's drawing), `which`, `look`, `palette` or `colours`, `ground`, `files`, `bytes`, `white` |
| `PORTAL.deckfile.prune(timing, gone, para)` | a slide's `p:timing` with what is gone taken out (`gone(spid)`; `para(spid, st, end)` gives a paragraph range again or null); "" when nothing of it is left |
| `PORTAL.deckfile.pkg(o)` | a promise of the portal's own package `{ parts, slides: { content, cover, closing }, own: true }`: the presentation (16:9 or 4:3 by the Look, a notes size), one master (a white ground, the title's placeholder where the theme's Main has it, a presentation program's colour map, the text styles in the theme's typefaces and the Look's sizes), the layouts "Main" (the title's placeholder) and "Blank", one theme (its colours the theme's shades and the house face's, its two typefaces, a presentation program's full set of formats), the properties; the theme's cover and closing slide on "Blank", written by `end` (those the theme designs, `o.ends`, else the house's), the cover's title and presenter's line as the markers present.js's export fills (`@@TITLE@@`, `@@BYLINE@@`); a closing slide with no picture of its own takes the deck's dark ground |

`tools/check-deckfile.mjs` (run by `tests/test_deckfile.py`) builds a deck in Node from them and checks what makes a presentation program ask to repair
a file (a shape or rel id twice, a rel to a part that is not there, a part with no content type, master and layout ids, the notes
size, the theme's formats, a text body's properties, the order a presentation program reads, and every connection of a connector: in the
connector's own properties, naming a shape or a picture of the slide and a site its preset has), and renders it with LibreOffice
where the machine has it: one page a slide. It also grafts the first slide of five test templates onto the portal's own package as a cover, changes it on
its canvas (a text retyped, a drawing moved and turned, one an effect moves removed, a text added), patches it and checks that the patch
adds nothing wrong to what the file holds (step S8). `tools/check-start.js` downloads a presentation file from the build with no template and checks it the same way.
A slide of one's own (step S10b) is written by `present.js` (`ownSlide`) from the slide as it is drawn off screen (`_cvExport` in
`views/lib/slide.js`: what `resolve` gives, its theme's main page included, on the slide itself): `objects` with `ph`, `num`,
`drawn`, `rows` and `fits` (a table is the presentation format's own table since step S13a, its rows as high as the slide draws them; since step S13c its shrunk words at the size the slide drew them), its ground the slide's own (a ground chosen in the show instead), its theme's ground picture the slide's background picture.
A file of the whole portal carries each slide's canvas as `canvas` in `fp-data` (the `"slide"` document above, its pictures too) and the
themes its slides wear as `themes`.

## Lining things up (step S6b)

`PORTAL.canvas.snap(desc)` is the one rule for where a box goes while it is moved or sized by hand, and what is drawn while it is
held (the owner's observation 24b, "Full smart guides"). It takes plain boxes in whatever unit they come in and knows nothing of
what they are: no slide, no theme, no kind of thing. It keeps nothing and draws nothing. The editing screen asks it from its one
gesture and draws what it returns; nothing of it is kept in a canvas (a thing keeps only the place and size it ends with).
It is the app's alone (between the `/*app<*/` marks at the end of `templates/canvas.js`): a downloaded file does not carry it.

| Given | Meaning |
|---|---|
| `op` | `"move"`: the box goes where an edge or the middle of it meets a line, or where it stands evenly spaced. `"size"`: the sides its handle moves meet a line, or the box becomes as wide or as high as another |
| `box` | `{ x, y, w, h }`: where the pointer has the box, before anything holds it |
| `edges` | a size: the sides the handle moves, of `n`, `e`, `s`, `w` (`"se"`: the lower right corner); the sides across stay |
| `others` | the other boxes `[{ x, y, w, h }]`: lined up with, spaced against, sized as. One with no place (`{ w, h }`) is only sized as |
| `frames` | boxes that are only lined up with (a page, its main area) |
| `reach` | how near counts, in the boxes' own unit (none: nothing is lined up, only the step holds) |
| `grid`, `base` | the step that holds where nothing is in reach, and where it starts (`{ x, y }`; none: from nought). A sized side is counted from `base` too |
| `least` | a size: `[w, h]`, the least the box may be. A box that keeps its shape (`ratio`) is then the least at which both sides are as large as they must be, its shape kept, also when it is pulled to nothing or past the corner across |
| `ratio` | a size by a corner: the box's width over its height, kept (the nearer line or size on either axis holds, the other follows) |
| `match` | `false`: a sized box is not set against the others' sizes (a line) |

| Returned | Meaning |
|---|---|
| `x`, `y`, `w`, `h` | the box where it goes |
| `guides` | `[{ axis: "x" \| "y", at, from, to }]`: a line at `at` on that axis, from `from` to `to` on the other, through the box and every box and frame that shares it |
| `gaps` | `[{ axis, from, to, at }]`: an arrow along that axis in a gap (`at`: where it lies on the other axis); equal gaps come in twos, on one line where the three boxes stand side by side |
| `sizes` | `[{ axis: "w" \| "h", size, of }]`: the boxes that are as wide (as high) as the box is now, `of` their places in `others` |
| `by` | `{ x, y }`: what holds each axis: `"line"`, `"gap"`, `"size"`, `"grid"` or `""` |

The rules: on each axis the nearest in reach wins, a line before a gap or a size that is as near; with nothing in reach the step
holds. **Lining up**: the left, middle and right (the top, middle and foot) of the box against those of every other box and frame.
**Equal spacing** (a move): among the others that stand in the box's row (for a move across) or column (for a move down), between
the nearest on each side, or as far from the nearest as that one stands from the next one on the same side. **The same size** (a
size): the box's width against the others' widths and its height against their heights, each by itself; a size no larger than the
reach is not matched. What is no box (no number where one is due) is passed over; the rule never fails.

**On the editing screen** (`templates/editor.js`, the block "smart guides"): the others are every other thing drawn on the page,
a turned thing by the box round it; the frames are the slide and its main area (a theme's main page has it as a thing; a slide, in
the theme it wears); the reach is six pixels of the screen, the step a tenth of an inch (with Alt: no reach, a hundredth); a turned
thing's own place stays on the tenth of an inch (`base`), and a turned thing that is sized is given the others without their
places. A group, or several things sized by their box, are one box (the box round them all). A place drawn with a tool is a
`"size"` from the point it was pressed at, which is itself lined up first. The arrows of the keyboard do not ask the rule.

## Lines that stay joined (step S6c)

A line (`line`, `arrow`, `elbow`, `curve`) may be joined at each of its ends to a thing of the same canvas, and then follows that
thing (the owner's observation 24b, "Stay joined, follow"). What is kept is values on the line; where the line lies is still its
place, its size and its flips, so whoever only draws a canvas (a presentation, a small drawing, a file) needs nothing new.

| Field | Values |
|---|---|
| `j1`, `j2` | what the line's start and its end are joined to: `{ id, d }`, the id of a thing in the same list and one of that thing's four dots (`d`: 0 the middle of its top, 1 of its left side, 2 of its foot, 3 of its right side, a presentation program's order for a rectangle; the dots turn with a turned thing). Kept only on a line; dropped when the thing is not in the list, may hold no end, or is the line itself |
| `way` | an elbow or a curve only: the way it takes from its start to its end. None: across, down in the middle and across (a presentation program's `bentConnector3`, `curvedConnector3`); `v`: down, across in the middle and down; `hv`: across then down, one bend; `vh`: down then across (a presentation program's `bentConnector2`, `curvedConnector2`) |

**Since round step R9** (connectors redesigned): an end may instead be `{ id, s }`, `s` the place of one of the thing's own
connection sites in `PORTAL.canvas.sites(thing)` (0 to 23; each form's own list, in the order a presentation file has them; a join
kept as `{ id, d }` stays on the middle of that side); `way` may also be `h4`, `v4` (four parts) and `h5`, `v5` (five), across or
down first; a line that bends keeps `bend` (one to three lengths in inches, -60 to 60, to a hundredth, from its start in its own
frame: as many as its way has bends, one for none and `v`, two for `h4` and `v4`, three for `h5` and `v5`; any other count is
dropped; none: half way) and `hb: 1` (set by hand; only with `bend`). `PORTAL.canvas.route(w, h, way, bend)` gives the corners.
The rule's `lay` and `follow` take and return `bend` (and `hand`, `was`, `margin`, `avoid`; an end's `box`); `path` gives a line's
corners and a handle per bend; `bend` moves one. A box may carry `sites` (`[{ x, y, out }]`, parts of its width and height).

`PORTAL.canvas.joins(obj)` says what may hold an end: a shape that is no line, a text, a picture, an icon, a table, a place
for content (`box`) and, since plan step S14, a live chart (`chart`, decision 550). Not the title, the subtitle, the page number, a
logo box, the main area or a drawing from an uploaded slide; never a line. A join is checked against the list its line stands in: each canvas
of a theme by itself, a slide's own `objs`; a theme's line as a slide has it (`own`) keeps the joins it names, which are the
theme's own parts (on a slide a line joins things of its own standing: the slide's own things among themselves, the theme's
parts among themselves). A line with a joined end is kept however short (two things that touch); a line that names nothing is at
least 0.05 inches long, as before. (The editing screen makes no line shorter than that by hand unless both its ends are joined:
decision 482.) The store's strict copy does the same (`cvJoins`, `cvJoinOf`, the list-level rule of `cvObjs`
in `functions/api/store.js`). `LINES` and `BENDS` name the lines and those that bend; `geom` draws a line by its `way`, a head
pointing the way its end runs; `lay` (Columns) gives a joined line no place of its own.

`PORTAL.canvas.join(desc)` is the one rule for where a line's ends join and where a joined line lies. Like `snap` it takes plain
boxes and points in whatever unit they come in, knows nothing of what they are, keeps nothing and draws nothing, and is the app's
alone (between the `/*app<*/` marks at the end of `templates/canvas.js`).

| `op` | Given | Returned |
|---|---|---|
| `"dots"` | `box`: `{ x, y, w, h, rot }` | `[{ d, x, y, out }]`: its four dots in the order above, turned with it about its middle; `out`: the way a line leaves the box there (`[0, -1]` at an upright box's top) |
| `"near"` | `at`: a point; `boxes`; `reach`; `skip`: `[{ i, d }]`, dots that may not be taken | `{ i, d, x, y, out }`: the nearest dot of the boxes within the reach (`i`: its box's place in `boxes`), or `null` |
| `"ends"` | `line`: `{ x, y, w, h, fh, fv, rot }` | `[{ x, y }, { x, y }]`: its start and its end, two corners of its box (flipped across: the start on the right; flipped up and down: at the foot), turned with a turned line |
| `"lay"` | `from`, `to`: points, each with the `out` of the dot it is joined at (none: joined to nothing); `bends`; `way`; `step`: what a place is kept to | `{ x, y, w, h, fh, fv, way }`: the box round the two ends (each brought to the step first) and the corner the line starts at |
| `"follow"` | `lines`: `[{ x, y, w, h, fh, fv, rot, bends, way, from, to }]`, an end that names a box as `{ i, d }`; `boxes`; `step` | a place per line as `lay` gives it: an end that names a box stands on that dot as the box is now, an end that names none stays where it is; the place is upright (a turned line stands unturned from then on); `null` for a line that names no box |

**The way a line that bends takes** (`lay`): ends that leave their dots the same way (both across, or both up and down) run on,
bend in the middle and run on (none, or `v`); ends square to one another make one bend (`hv`, `vh`); an end joined to nothing
follows the other; with neither joined the line keeps the `way` it is given. What is no box and no point is passed over; the rule
never fails.

**On the editing screen** (`templates/editor.js`, the block "lines that stay joined"): the boxes are the things of the page that
may hold an end (`joins`; on a slide, those of the line's own standing); the reach is six pixels of the screen, the step a
hundredth of an inch. With a line's tool in hand, and while an end is dragged, the dots of the things near the pointer show and
the one the end would join is lit; a line drawn or an end let go there keeps the join. Every change made on the screen lays the
joined lines of the page again before its step of Undo is taken (`edit`, `rejoinAll`), and a thing moved, sized or turned by hand
takes its lines along while it is held (`trail`). An end whose thing is gone, taken off the slide or may hold none is free again
where it stood. A line with a joined end, chosen by itself, is not dragged or nudged.

**In a presentation file** (`objects` in `templates/deckfile.js`): a joined end is `a:stCxn` or `a:endCxn` in the connector's own
`p:cNvCxnSpPr`, naming the id the thing was written with and the site of its preset nearest to the dot (the table `SITES`, worked
out from ECMA-376's shape definitions: a rectangle's four sites are the four dots; an oval's are 0, 2, 4 and 6; a flipped
thing's sides are swapped; an icon's free form lists the four dots as its sites when a line names it). The presets are `line`
(a straight line), `straightConnector1` (an arrow), `bentConnector3` and `curvedConnector3` (a bend in the middle),
`bentConnector2` and `curvedConnector2` (one bend); a way that runs down first is the same connector turned a quarter in a box
swapped about its middle, flipped so that both ends stand where they stand on the slide. Where the thing has no site in
presentation program (a table's frame) or is not written, the line is written where it stands, free.

## The galleries and the geometry

`templates/canvas.js` is also the one home of what the format ribbon, the theme's slides and the editing screen share:
`SHAPES` (the shapes' gallery in the usual six families; the icons are the one icon picker's since step S11c, `PORTAL.icons`), `HEADS`
(a line's arrowheads), `NUMS` (the limits of a value in the ribbon), `IC` (the buttons' drawings); `preset` (a presentation program's
own forms, the rule of the build's former `engine/build/draw.py` word for word, held to its frozen drawings by `tests/test_brand.py`:
the reader of an uploaded slide in `templates/brand.js` draws by it),
`geom` (a shape's outline with its arrowheads; an elbow or a curve by the `way` it takes) and `fixed`, `n` (numbers as Python writes them).

## Limits

| What | Limit |
|---|---|
| Objects | 80 a canvas; 240 on a slide of one's own made of a delivered page (`pg: 1`, round step R8b) and in what was kept of a page's layout |
| Words | 60 paragraphs; 2,000 characters an object on a slide, 600 on a theme's canvas; 600 for a title's `t` and a shape's `t` |
| Tables | 60 rows × 12 columns, 120 characters a cell |
| A theme's files | 8 logos, 8 pictures (indexes 0 to 7) |
| A slide's picture | 700,000 characters |
| A note | 400 characters; a picture's words 200; a chart's name 80; a file's name 120 |
| A chart's description | 20,000 characters, six deep, 60 items a list or record |
| Slides | 120 |
| Steps | 9 a strip, one strip a slide; a step's name 40 characters |

## A chart on a slide (plan step S14)

A `chart` holds where its figures come from (`from`), what it is (`std`, a standard KPI of that page, or `kpi`, a description in the
engine's own words) and its colours (`c1`, `c2`, `a2`). **Its view is its own, kept with the slide** (the owner's observation 11b):
its months and any other filter are the description's own filters (`kpi.f`, by name: `{ "month": ["2026-08", "2026-09"] }`), the
members it lights its `kpi.lit` (names, at most 60; a month by its key); with no filter said it shows every line of its page, never
under that page's filters. A click on one of its marks while the slide shows is not kept: it lasts while the slide shows. A standard
KPI changed on a slide becomes the slide's own `kpi` (its name kept as `name`). What a description holds and how it is drawn is the
engine's (`views/lib/widgets.js`: `clean`, `fits`; `lit` is cleaned there too); the canvas keeps it as plain values only.

## Steps on a slide (plan step S14b)

A slide of one's own may hold **one step strip** (`k: "steps"`, the kinds' table above): its named steps in order, what the things
outside the step chosen do (`out`: dimmed, the default, at 40 per cent of their strength; `hide`; `stay`), whether the flow plays by
itself (`play`) and its seconds a step (`s`). **Every other thing of the slide's own says the steps it shows in** (`shows`); a theme's
part is in no step. The cleaner keeps a step of a thing only while the slide's strip names it (`objs`), so a strip removed takes every
thing's place in its steps with it. No store twin: no theme holds a strip.

**One rule says what each thing does while a step is chosen**, on plain values (`PORTAL.canvas.step`, outside the app's marks):

```
step({ order: [ids], things: [{ id, shows?: [ids], g? }], at: an id or null, out: "dim" | "hide" | "stay" })
  -> { at, i, n, ways: { <id>: "lit" | "dim" | "hide" | "" }, next, prev }
```

`lit`: in the step chosen; `dim` or `hide` outside it, as `out` says; `""` as it is: a thing in no step, every thing while no step is
chosen, and with `out` `stay` a thing outside the step. A group counts as one thing: where any of its members shows, all of it shows.
`next` is the step after the one chosen (from none, the first; after the last, nothing), `prev` the one before (from the first, none:
`null`; from none, nothing). Beside it, for whatever the renderer drew: `stepShow(root, at, o)` lays the rule's answer on the drawing (a
thing lit stands as itself with a soft glow of the theme's brand, `--cv-glow`, a thing dimmed at 40 per cent of its strength, a thing
hidden fades away and takes no click, its note under it with it; the strip's chip lit, those before it done; `o.editor`: a thing that
would be hidden stays faint, to be clicked; `o.now`: at once; `o.file`: no glow), and `stepper({ root })`, a drawing's steps made live
(choose a step, walk them, play the flow, stop). The renderer writes on each node the steps it shows in (`data-shows`) and its group
(`data-g`), and on the strip its steps (`data-steps`), its `out` (`data-out`), its flow (`data-play`, `data-s`) and, once laid, the
step chosen (`data-at`).

Where it is read: the editing screen (a step taken in hand), the slide read as a card (its chips and its Play button), a presentation
(the arrows walk the steps before the next slide; the flow plays by itself where the strip says so) and a downloaded presentation. A
file of information only and the PDF report show every step. **In a presentation file**, as asked when downloading: one slide with
everything shown, or a slide per step (each step's things written as themselves, the others at 40 per cent of their strength or left
out as the strip says, the strip with that chip lit; the first with the slide's own transition, the others with a quick fade).

**A step's own colour, numbers or letters, and its font** (plan step N16): a step's mark on its circle is one rule,
`stepMark(i, num)` (its place in figures, or a letter where the strip says `abc`). The renderer writes a step's own colour on its chip and
on the line before it (`data-c`, `--cv-sc`; its tint `--cv-sw`; its glow `--cv-sg`): its circle wears it always, its chip's edge and
tint when chosen, the line once the step is reached (`done`, laid by `stepShow`), and `stepShow` lights the step's things with that glow
(else `--cv-glow`). A step with no colour of its own looks as before. A presentation file writes each circle in its colour with its
mark; the glow is the screen's.

## Triggers on any object (plan step S14c)

A thing of a slide's own may say **what a click on it does** (`on`, the object's table above): show, hide, show or hide (`toggle`), or
light (`highlight`) other things of the slide, or go to a step of the slide's strip, another slide or a page of the portal. No store twin: no theme holds one.

**One rule says what shows after a click**, on plain values (`PORTAL.canvas.trigger`, outside the app's marks):

```
trigger({ things: [{ id, on?: { do, things } | { go, to }, g? }], hid?: [ids], lit?: [ids], press?: id })
  -> { hid: [ids], lit: [ids], did: "" | "show" | "hide" | "toggle" | "highlight" | "go", to: [ids], go: null | { go, to } }
```

With `hid` left out, the start: every thing a show or a toggle names is hidden (a group as one: the whole group), as a presentation program keeps a
thing its trigger brings in; nothing lit. `press`: the thing clicked; a thing of a group with no click of its own acts as the first of its
group that has one. What a click acts on is the whole group of each thing it names, never the thing itself for a show or a toggle. A show
takes them out of the hidden, a hide puts them in, a toggle puts each group in or out, a highlight lights them (another highlight's light
goes out; the same click again puts it out); a go says where to go and changes nothing. A thing that does nothing, or no thing, leaves
the state as it is (`did` `""`).

`stepShow(root, at, { hid, lit })` lays that state over the step's look (a thing hidden by a click is hidden, one lit by a click lit,
over what the step chosen says), and `stepper({ root, go })` holds it: it reads what each thing does from the drawing (`data-on`: the
action, `data-on-to`: what it names or where it goes; `data-g`), answers a click on a thing (`press`), hands a slide or a page to
`go({ go, to })`, chooses a step a click goes to, undoes what clicks did when a step is chosen by any way or when it is reset, and stops
the flow on a click that acts. The renderer writes `data-on` and `data-on-to` on every thing with a click, and, where the drawing is live
(not a small drawing, the editing screen or `play: false`), `.cv-act` with the focus (`tabindex="0"`) and `role="button"` (a table and a
chart keep their own role); a group's other things take the click too.

Where it acts: the slide read as a card and presented (Preview too); a click on a
chart's mark stays the chart's (the engine sets `wgMark` on the event), and so does a click on a control inside a thing. A file of
information only and the PDF report show everything. **In a presentation file** (`PORTAL.deckfile.objects` with `o.link(to)`: the file name
of the slide an address is in the file, or `""`): a show, a hide and a toggle are interactive sequences started by a click on the thing
(`nodeType="interactiveSeq"`, `evt="onClick"` on its `p:spTgt`), a presentation program's Fade in (preset 10, entrance) and Fade out (exit), a
toggle its two click groups; a thing in a group as its group, a thing's note with it, a live chart as the one group it is written as;
a go to a slide of the file is the thing's `a:hlinkClick` (`ppaction://hlinksldjump`) by a relation of the slide's own kind. The
objects' result carries `timing` (the slide's `<p:timing>`, written after its transition) and `clicks` (how many have no twin: a
highlight, a step, a page, a slide the file does not hold).

## A file's things as the canvas's own kinds (round step R6b)

The owner's observation 40 ("Everything from the file becomes modifiable"), what round step R6 left (decision 754). A shape of an
uploaded cover or closing slide that the canvas has a twin for is one of the canvas's own kinds, drawn by the canvas with nothing of
its file's drawing behind it; it keeps its shape's id (`sp`), so the file's animations still play on it.

**What the reading says** (`templates/brand.js`; a reading that says it has `v: 3`). Each item of a shape of the slide's own carries
`as`, plain values:

| field | what |
|---|---|
| `k` | `shape`, `line`, `pic` or `table` |
| `p`, `av` | the form by its own name (`rect`, `ellipse`, `roundRect`, one of the gallery's or of `FORMS`; a line: `line`, `elbow`, `curve`, with `way` for one bend) and its adjustments by their names |
| `fill`, `fa` | one fill colour and its transparency in per cent |
| `gs`, `gk`, `ga` | a gradient: its stops `[{ p, c, a? }]` (place in per cent, colour, transparency), its kind (`lin`, `rad`) and a linear one's angle in degrees, clockwise from left to right |
| `ln`, `lw`, `ld`, `la` | the outline: colour, width in points, `dash` or `dot`, and a see-through outline's strength in per cent where the outline is all the shape draws |
| `a1`, `a2` | a line's heads at its start and its end (`tri`, `arrow`, `stealth`, `oval`, `diamond`) |
| `fx` | a drop shadow: `[x, y, blur, colour, strength]` in points and per cent |
| `part`, `crop` | a picture: its part of the file and its cuts `[l, t, r, b]` as shares |
| `fh`, `fv` | its flips as it stands on the slide |
| `own` or `why` | `own: 1` where the canvas draws all of it; else `why`: `form` (a free form, or a form the canvas does not draw), `fill` (a pattern), `outline` (a gradient or a double outline), `picture` (cut to a form, or kept upright in a turned form), `words` (on a curve) |

**The one rule**: `fileKind(as, words)` -> `"shape"`, `"line"`, `"pic"`, `"text"` (a rectangle that holds words) or `""` (it stays
drawn from its file: kind `art`, or a text over its file's drawing). `fromFile`, the renderer's file hook (`present.js`,
`fileDraw(...).file(q)`: no `back` for a thing of the page's own kinds; `src`, a file's own picture) and the carry ask it.

**What the model gains** (the cleaner, `clean(doc, "theme")`, and its strict copy in `functions/api/store.js`, changed together):

| field | on | what |
|---|---|---|
| `p` | a shape | also one of `FORMS` (the forms `preset` draws beyond the gallery's): `rtTriangle`, `parallelogram`, `trapezoid`, `heptagon`, `octagon`, `decagon`, `dodecagon`, `upDownArrow`, `notchedRightArrow`, `star7`, `star10`, `star12`, `star16`, `star24`, `star32`, `cloud`, `plus`, `heart`, `donut`, `arc`, `pie`, `chord`, `frame`, `halfFrame`, `snip1Rect`, `snip2SameRect`, `round1Rect`, `teardrop` |
| `av` | a shape that is no line | (since round step R10 also set by the form's adjust handles on the editing screen, through `PORTAL.canvas.adjust`) its form's adjustments: up to eight whole numbers (-1,000,000 to 1,000,000) by the names `adj`, `adj1` to `adj8`, in the order of their names; a rounded rectangle's `adj` is its corner |
| `f.gs` | a format | a gradient's own stops, two to eight: `{ p (0 to 100), c (a colour: a token or #RRGGBB), a? (1 to 100: its transparency) }`. **Kept only while `f.fill` says the first stop's colour and `f.fill2` the last one's** (`stops(f)`): a colour chosen anew makes it a gradient of those two colours |
| `f.ga` | a format with `gs` | a linear gradient's angle, 0 to 359.99 degrees clockwise from left to right; none said: 90 (downwards) |
| `pic` with `sp` | a cover's or a closing page's | a picture of its file's own: no `p` is needed (its file's picture shows, by the hook); with `p`, one of the theme's pictures stands in its place |
| `from.own` | a cover's or a closing page's file facts | 1: its file's things stand as the page's own kinds (made so, or carried once by `owned`) |

**The carry**: `owned(page, screen, size)` -> the page with each `art` the canvas now has a twin for made that kind where it stood
(its place, size, turn, group, `hide`, `lock`; a flip turned over from the file's own), in the look the page gave it over the file's
(a fill in the place of a gradient; no border at a width of nothing; `op`; `fx`; the theme's picture `p`, then `fit: "fill"`); a text
takes its box's gradient, dash and shadow where the page says none; `from.own` set. The same page (the same object) where there is
nothing to carry: no file facts, `from.own` already, or a reading older than version 3. `fitted` asks it after `opened`.

**In the written file** (`PORTAL.deckfile.patch`): see CLAUDE.md, "The written file, and which rule a slide takes". The result carries
`flat` (1 where the slide's shapes were written in the page's own order and groups) and `notes` (what was written another way);
`said` means the patch could not be made whole.

**Stays drawn from its file** (kind `art`, or a text over its file's drawing): a free form; a pattern fill; a gradient or a double
outline; a picture cut to a form or kept upright in a turned form; words in a form that is no rectangle, or on a curve; a cover's
title; a table (a theme's canvas holds no table); a chart or a diagram (their box, named).

## What R6b left of a file's things (round step R6c)

The reading is version 4. New fields of a format (page and the store's strict copy alike):

| field | on | what |
|---|---|---|
| `f.ins` | a text (any kind with words) | its four insets `[left, top, right, bottom]` in inches, 0 to 1; a padding (`pad`) set stands before them |
| `f.wrap` | a text | `"none"`: its words on one line, as its file keeps them |
| `f.cap` | a shape or a line | `"rnd"` or `"sq"`: the line's ends |
| `f.dp` | a shape or a line with `ld` | the exact dash preset (a name of `DASHES`); **kept only while `ld` still says its kind** (a dotted preset with `dot`, any other with `dash`: `dash(f)`) |
| `from.own` | a cover's or a closing page's file facts | 2: carried, or made, by a reading of version 4 (`owned` carries a page of 1 once more) |

From a file (`fromFile`): a hairline (a filled, not outlined rectangle or rounded one thinner than 0.05 in) is a `line` shape along
its middle; a picture fitted inside its frame stands where it shows; a connector's ends join the nearest dot within 0.05 in (`j1`,
`j2`); an inner shadow is an `inner` effect and soft edges a `blur`. On a slide made from a file (`design`) a table is a `table`
object (the reading's `as.tv`); a theme's canvas still holds none. **Still drawn from its file**: a free form; a pattern fill; a
double outline; a picture cut to a form or kept upright in a turned form; words in a form that is no rectangle, or on a curve; a
table on a cover; a chart or a diagram.

## A slide of a file as a slide of one's own (round step R7)

Nothing kept changed shape. `PORTAL.canvas.design(reading, size)` makes, from a reading of one slide of a file (`PORTAL.deckRead`, step OP1; `PORTAL.brand.deck` then:
version 3, groups opened), a slide of one's own's canvas as the slide's rule keeps it, but for the pictures still to be made: an object
or the slide's `pic` may carry `make` (`{ part }`: the reading's picture by its path; `{ svg, w, h }`: a drawing in the file's points),
which the page turns into a `src` before the canvas is cleaned (a `pic` with neither is left out by the cleaner). Texts carry one padding
(`f.pad`, the smallest of the file's four insets, the box moved to keep the words where they stood) and `fit: "shrink"`. No object names
its file (`sp`) and none is `art`. Fixture: `design` in `tools/check-canvas.mjs`.


## Fill and line (round step R11)

The owner's observations 50 ("Fill and Line") and 9b (a gradient with stops). All of it is values on an object's format `f` (and two
on a line), cleaned by `fmt` in `templates/canvas.js` and its strict copy `cvFmt` in `functions/api/store.js` (change the two together).

| Field | On | What it holds |
|---|---|---|
| `fk` | a format | the fill's kind beside a colour or a gradient: `pic` (a picture), `tex` (a texture), `pat` (a pattern), `bg` (the slide's own ground let through). Kept only with what it needs; a format with `fk` keeps no `gs`, `ga` or `grad`, and no `fill2` unless it is a pattern |
| `fpic` | `fk: "pic"` | `{ p }` (a theme's picture by its place among `spics`) or `{ src }` (a slide's own, kept inside it: never on a theme's canvas, never in the store); `tile: 1` with `tw`, `th` (one tile's size in inches, 0.1 to 20) |
| `tex` | `fk: "tex"` | one of `PORTAL.canvas.TEXTURES` (paper, canvas, linen, sand, granite, wood, cork, mesh): a tile of 96 pixels made by fixed rules (`texture(name, hex)`) over the fill's colour (`fill`), the same picture for the same name and colour |
| `pat` | `fk: "pat"` | one of `PORTAL.canvas.PATTERNS` (28 of the file format's own presets, each 8 by 8 dots): drawn in `fill` on `fill2` (`patternTile`) |
| `grad` | a format | also `rect` (from the middle as a rectangle) and `path` (from the middle along the form's outline; on the page drawn as `rect`) beside `lin` and `rad` |
| `cmpd` | a format | a compound line: `dbl`, `thickThin`, `thinThick`, `tri` (none: one line). On the page one thick beside one thin is drawn as two even lines |
| `jn` | a format | a line's join: `rnd` (as drawn when none is said), `bev`, `mit` |
| `lt` | a format | the line's transparency in per cent, 0 to 95 |
| `lgs`, `lga` | a format | a line's own gradient: two to eight stops `{ p, c, a? }`, sorted by place, kept only while the first stop is the line's colour (`ln`; `PORTAL.canvas.lstops`); its angle in degrees (none: across) |
| `z1`, `z2` | a line | an arrowhead's size at its start and its end: two letters of `s`, `m`, `l` (its width, then its length: small, medium, large); `mm` is said by nothing (`PORTAL.canvas.headSize`: two, three or five times the line's width) |

Existing names keep their meaning: `gs` and `ga` (a fill's own stops and angle, round step R6b), `dp` and `cap` (round step R6c). On the
editing screen the panel's rows are visual pickers of the one builder (`templates/panel.js`: a `seg` of tiles, `small` for a gallery of
many, and the row kind `stops`: a gradient's stops on a bar). In a presentation file: a pattern is `a:pattFill`, a picture or a texture
the shape's own `a:blipFill` (stretched, or `a:tile`), the ground `useBgFill="1"`, `rect` and `path` `a:path path="rect"` and `"shape"`,
`cmpd`, the join, the line's transparency and gradient on `a:ln`, the head sizes as `w` and `len` of `a:headEnd` and `a:tailEnd`.

## Effects (round step R12)

The owner's observations 50 ("Effects") and 8. All of it is values in a format's `fx`, cleaned by `fxOne` in `templates/canvas.js` and its
strict copy in `functions/api/store.js` (change the two together): **at most eight effects, one of each kind**, each `{ t, … }` with only
what its kind keeps (a value beyond its limit brought into it, a name that is none left out).

| Kind `t` | What it keeps |
|---|---|
| `drop` | a shadow outside: `x`, `y` (−50–50 pt), `b` blur (0–100 pt), `a` strength (0–100 %; the panel says its transparency), `c` a colour; `s` its size (1–200 %); `sy` its height (1–200 %) and `kx` its slant (−80–80°): **a shadow in perspective**, laid from the thing's foot |
| `inner` | a shadow inside: `x`, `y`, `b`, `a`, `c` |
| `glow` | `b` its size (pt), `a`, `c` |
| `blur` | soft edges: `b` (pt) |
| `refl` | a reflection: `a` its strength at the start (%), `s` its size (1–100 % of the thing's height), `d` its distance (pt), `b` its blur (pt) |
| `3d` | the 3-D format and rotation: `bv` a bevel (`PORTAL.canvas.BEVELS`, twelve of the file format's own), `bw`, `bh` its width and height (pt); `dz` the depth (0–200 pt) and `dc` its colour; `cw` the contour (0–50 pt) and `cc` its colour; `mat` the material (`MATERIALS`, ten); `lit` the lighting (`LIGHTS`, fifteen); `rx`, `ry`, `rz` the turn about each axis (0–359.9°); `pv` the field of view (0–120°; none: no perspective) |
| `bgblur` | a blur of what stands behind: `b` |

The presets of a shadow are values (`PORTAL.canvas.FX_PRESETS`: nine outer, nine inner, five in perspective), its offset from an angle and
a distance one rule (`shadowAt`). **On the page they are drawn as near as a browser can** (the renderer's `effects`, a shape's own
drawing in `shapeEl` of `templates/present.js`: an inner shadow, a bevel lit in its material, a contour and a depth as a filter of the
drawing; a shadow of its own size or in perspective as a copy of the form behind it; a glow as soft shadows round it; a reflection by the
browser's own; the turns as a 3-D transform): close, not identical. **In a presentation file they are said exactly** (`fxXml` in
`templates/deckfile.js`): `a:glow`, `a:innerShdw`, `a:outerShdw` (with `sx`, `sy`, `kx` and `algn="b"` for one in perspective),
`a:reflection` and `a:softEdge` in the effect list, then `a:scene3d` (the camera, orthographic or in perspective with its field of view,
its turn `a:rot`, the lighting) and `a:sp3d` (bevel, depth, contour, material). A glow of a slide file taken in is read as a `glow`
(`as.gl`).

## Text options and word styles (round step R13)

The owner's observations 50 ("Size and text") and 52 (heading styles). All of it is values in a format, cleaned by `fmt` in
`templates/canvas.js` and its strict copy `cvFmt` in `functions/api/store.js` (change the two together).

| Value | What it says |
|---|---|
| `ins` | a text's four insets, left, top, right, bottom, in inches (0 to 1; round step R6c's field, now set in the panel); a padding `pad` set by hand stands before them |
| `wrap` | `"none"`: its words on one line |
| `dir` | `h`, `v90`, `v270` and `stk` (letters one under another) |
| `cols`, `cgap` | two to six columns (one is none) and the room between them in inches (0 to 2; none said: 0.3) |
| `tfk` | the letters' own fill: `"grad"` (a gradient from the words' colour `c` to `tc2`, at `tga` degrees clockwise from left to right, none said: 90, downwards) or `"none"` (hollow letters, kept only with an outline) |
| `tln`, `tlw` | the letters' outline: its colour and its width in points (0.25 to 6) |
| `tfx` | effects on the words: a `drop` shadow, a `glow`, a `refl`ection, one of each, each as an effect of `fx` keeps it |

**One rule says how words look on the page**, `PORTAL.canvas.wordCss(f, col, k)` (the renderer's text, present.js's words of a shape):
the gradient laid on each line (so a box's own fill stays its own), the outline, a shadow and a glow as the words' own shadows, a
reflection, columns filled one after another, stacked letters. **In a presentation file** each run says its outline (`a:ln`), its fill
(`a:gradFill`, `a:noFill`) and its effects (`a:effectLst`), the text body its columns (`numCol`, `spcCol`) and stacked letters
(`vert="wordArtVert"`).

**Two galleries, values made from the theme**: `TEXT_STYLES` (Title, Heading, Subheading, Body, Quote, Caption, Label: `textStyle(name,
look, faces)` from the look's sizes and its heading and body faces, the theme's colours by name; it sets `TS_KEYS`) and `WORD_STYLES`
(Plain and nine decorative styles in the theme's own colours: `wordStyle(name)`; it sets `WS_KEYS`); `styled(f, kind, name, look, faces)`
lays one on a format, clearing only the keys its kind names.

A slide made from a slide file (round step R7, `design`) keeps each text's own four insets and its wrap where every inset is an inch or less.

## Free forms (round step R14)

The owner's observation 52 (Merge shapes). A free form is a shape whose outline is its own points; merging shapes makes one.

| Value | What it says |
|---|---|
| `p: "free"` | on a `shape`: its form is the outline in `fp`; no adjustments (`av` is not kept) |
| `fp` | up to 256 closed runs, each a list of whole numbers, x then y, from 0 to 100000 across the shape's box (three points at least), 4000 points in all; filled by the even-odd rule, so a run inside another is a hole; a run too short, of an odd count or holding what is no number is left out; a free form with no run left is no object; any other form keeps no `fp` |

Cleaned by `freeBoth` in `templates/canvas.js` (`freeOf` before round step R15) and its strict copy `cvFree` in `functions/api/store.js` (change the two together).
`geom("free", w, h, { fp })` gives one path (`M … L … Z` a run). In a presentation file: one `a:custGeom` with one `a:path
w="100000" h="100000"`, each run a `moveTo`, its `lnTo`s and a `close`.

**Its curves and open runs (round step R15, observation 50: edit points, a freeform, a scribble).** Beside `fp`, a free form may keep:

| Value | What it says |
|---|---|
| `fq` | one entry a run of `fp` (same order): `0` (closed, straight sides), `[1]` (open, straight sides) or `[open, then five numbers a point: its kind (0 corner, 1 smooth, 2 straight), the handle that comes into it and the one that goes out, x then y]`, whole numbers across the box from -1000000 to 1100000; a side whose two handles stand on its ends is straight. An entry that does not fit its run is `0`; with no entry but `0` there is no `fq` |

An open run is a line of its own, never filled. `geom("free", w, h, { fp, fq })` gives the closed runs as one path (a curved side a
`C`) and each open run as a path that is not filled. In a presentation file a curved side is an `a:cubicBezTo`, an open run an
`a:path` of its own with `fill="none"`. The rule: `points({ op: read | write | local | near | insert | remove | move | kind | segment })`
and `smooth({ pts, tol?, reach? })` in `templates/canvas.js` (their description is at their head).

**The rule that makes them** (between the app's marks; plain values, naming nothing of what the forms stand on):

| Call | Gives |
|---|---|
| `outline({ paths, scale, box: { x, y, w, h, rot?, fh?, fv? }, tol? })` | each path (as `geom` writes it, `scale` units to the inch, 72 none said) as a part: its closed runs of `[x, y]` in inches where the box puts them, curves cut into chords within `tol` inches (0.001) |
| `merge({ op, things: [[part…]…], grid?, least? })` | `{ pieces: [{ x, y, w, h, fp, area }] }`; `op`: `join`, `combine`, `overlap`, `cut` (the first without the later ones), `split`; a thing is inside where any of its parts is; `grid`: each piece's box set on that grid round its outline; `least`: no box smaller; nothing left: no piece |


## A thing's own name and whether it is hidden; drawings of one's own (round step R16)

The owner's observations 52 (the list of everything on a slide) and 55 (one's own shapes and icons).

| Value | What it says |
|---|---|
| `nm` | on any thing but a page's block: its own name, one line of 60 letters at most (the list of everything shows it; a presentation file writes it as the shape's name). Cleaned in `one` of `templates/canvas.js` and in `cvOne` of `functions/api/store.js` (change the two together) |
| `hide` | (kept before) the thing is not drawn where the page is read, presented or written to a file. A theme's part that a slide hides is kept in that slide's `own` as its whole copy with `hide: 1` (before R16 `ownOf` dropped it); `framed(own, slide)` is false for a slide whose title or subtitle is hidden so, so the slide brings its own frame |

An icon of one's own is named `u-…` (this browser's, `portal.icons-own`: `{ v: 1, list: [{ n, t, s: [[0 | 1, "M…"]] } | { n, t, src }] }`,
the outlines' numbers whole on 2400 across the icon's 24, `src` a PNG, JPEG or WebP picture of at most 300,000 letters) or `y-…` (built
in from `assets/icons/yours/`, block `yo-data`); a thing names it by `ic` as it names any icon. A shape of one's own is kept in this
browser as `portal.shapes-own` (`{ v: 1, list: [{ id, t, fp, fq?, r }] }`, forty at most) or built in from `assets/shapes/`; placed, it
is an ordinary free form (`p: "free"`, `fp`, `fq`) and owes nothing to the list it came from.

| Call | Gives |
|---|---|
| `svgOf({ text, as: "shape" })` | `{ fp, fq?, r }`: an SVG's outlines as a free form across its box and its width over its height; or `{ why }` |
| `svgOf({ text, as: "icon" })` | `{ s: [[0 \| 1, "M… L… C… Z"]] }`: each element's outlines, by their line (0) or filled (1), absolute, whole numbers on 2400; or `{ why }` |

## What R8 left (round step R8b)

- **A slide of one's own made of a delivered page** keeps `pg: 1` on its canvas (`portal.canvas`, under the slide's id): its list of
  things may then hold what a page's layout held (`LIMITS.pobjs`, 240) in the place of a slide's 80. Any other value is dropped.
  Nothing else of the slide differs: every thing is cleaned by the slide's rule. (The delivery itself left with the built-in pages in step CL8; such a slide stays.)
- **`reface(objs, dark)`** returns the things with their typed colours (`#RRGGBB`) brought to a dark (`true`) or a light ground:
  `f.fill`, `f.fill2` and `f.ln` where they have no colour of their own (the three parts of the colour within 0.14 of one another)
  and `f.c`, a run's `c` and a table's cells' the same, have their lightness mirrored (`1.1 - l`, never under 0.1) where they stand
  on the wrong side of the middle for that ground. A theme's token, a coloured fill or line and a theme's part are returned as
  given; what it is handed is never changed; asked again for the same face it changes nothing.

## Logos on a slide and live objects (step N13)

- **A logo box on a slide** (the owner's observation 83: "the user can change that logo or add new logos when creating new slides or
  modifying a presentation ... He can delete it, he can add a new one, and he can change the logo for a slide"). The theme's logo
  boxes are the default: a slide wears them as parts of its theme, drawn from the theme's files by their place (`lg`). A slide may
  hold a file of its own for one: on a logo box of the slide's own (`objs`) and on the theme's box as this slide has it
  (`own[<id>]`), as `src`, cleaned as a slide's picture is; `one(o, where, page, own)` keeps it only on a slide and on a part a slide
  has (`ownOf`), never on a theme's canvas, so the store's strict copy of the theme's rule is unchanged. The renderer and the
  presentation writer read `src` first, then the theme's file by `lg`; a box with neither shows nothing where the slide is read.
- **`htmlRule(text)`** -> `{ ok, why }`: the one fixed rule that says whether a file's text is a self-contained design or a page of
  a website, in values, naming no site. `why` holds, in this order, the codes that refuse it: `empty` (no markup), `large` (more
  than 700,000 characters), `script`, `style`, `pic`, `font` (loaded from another site: an address that starts `http:`, `https:`,
  `ftp:`, `ws:`, `wss:` or `//` in a script's `src`, a `link`, an `@import`, a `url(...)`, a `src`, `srcset`, `poster`, `href`,
  `data` or `background`), `net` (its script names `fetch(`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`,
  `importScripts` or `serviceWorker`), `frames` (`iframe`, `frame`, `frameset`, `embed`, `object`, `portal`), `beside` (an address
  that is neither inside the file, `data:`, `blob:`, `#...`, nor of another site: a file beside it; a script's `import`),
  `links` (an `a` or `area` that leads elsewhere than `#...`, a `base`, a refresh, a script that sets `location`, opens a window
  or submits), `menu` (`nav`, `role="navigation"`), `forms` (`form`, `input`, `textarea`, `select`), `long` (more than 1,500
  characters of words, more than five headings or more than three `section`/`article`). The same text always gives the same
  answer; the cleaner keeps an `html` object only while `ok`.
- **`htmlDoc(src)`** is what a locked frame shows: one first line that lets nothing load, send or post
  (`default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:;
  font-src data:; base-uri 'none'; form-action 'none'`) and keeps it inside its box, then the file's own text unchanged.
  **`htmlFrame`** (the renderer's own) is the one place an uploaded file's text is shown: an `iframe` with `sandbox="allow-scripts"`
  and nothing else (so no origin of the app's: it reaches neither the page, its storage nor its address), `referrerpolicy
  ="no-referrer"`, no pointer and no keyboard, drawn at 96 points to the inch of its box and scaled with the slide; a frame that
  loads a second time has left its file and is taken off, its still picture standing. Never `allow-same-origin`, never the text
  put into the page.
- **`htmlStill(q)`** -> a picture's address or `""`: the same file drawn with no script (its markup and styles inside an SVG
  picture: a picture runs nothing and loads nothing), at the size of its box. The renderer shows it in a small drawing (`o.mini`),
  where `o.still` is said, where the object is set to stand still, until the pointer is over one that plays on hover, and under a
  playing frame out of sight (a file with no program takes the frame off and shows it). The presentation writer writes it as a
  picture at the object's place (`o.still(q)` may give another), or says `html` left out where none can be made.

## A spreadsheet's table brought in whole (plan step N15f)

Nothing new is kept: what is brought in is the table of "A table on a slide" and the sections after it (its cells' `t`, `nf`, `f`,
`bd`, `cs`, `rs`, `fm`, `ff`; the table's `head`, `cw`, `rh`, `fr`, `fl`, `fzr`, `fzc`, `hr`, `hc`, `dv`, `cv`, `nm`). The rule is
`PORTAL.canvas.sheet` (templates/canvas.js):

- `book(read, names)` -> `{ ok, why, sheets: [{ name, hidden }], macros, links }`: `read(name)` gives a part's text, `names` the parts
  the workbook holds; `why` "none" (no sheet) or "large".
- `used(book, i)` -> `[r0, c0, r1, c1]` or null; `box(book, i)` the sheet's whole used box; `of(book, i)` `{ big, more, charts, pivots, cells }`.
- `peek(book, i, box)` -> `[[{ t, fm?, fill?, c?, b? }]]`: what each cell shows (a formula as its own letters).
- `table(book, i, range?)` -> `{ table, said }` or null; `paste(html)` -> the same, or null where the words hold no table.
- `said`: `rows`, `cols`, `range`, `live`, `file`, `other`, `out`, `merged`, `fr`, `filters`, `lostF`, `frozen`, `hidR`, `hidC`, `lists`,
  `rules`, `lostR`, `charts`, `pivots`, `macros`, `links`, `cutR`, `cutC`, `look`, and `pasted` from a paste.
- `range(words)` -> a box or null; `say(box)` -> "A1:E5".

A table holds sixty rows by twelve columns; a sheet is read to 5,000 rows, 200 columns and 60,000 cells, a part to 24 million letters,
pasted words to 3 million. The test workbook: `tools/make-sheetbook.py`.

## What a presentation file brought to a text (step OP1)

A paragraph may keep `lv` (0 to 4), `mk` (`{ s, c?, z? }` or `{ n, at?, c?, z? }`) and `pf` (`{ l, i, sb, sa, lh, al, pt }`: inches for `l` and `i`, points for the rest but `lh`, a factor); a run may keep `web`
(an address by `PORTAL.canvas.web`). A look (`f`) may keep `ck: 1` (its words' colours stay on any ground), a shape `wb: 1` (its words in the form's own room). A cell holds 600 letters. Nothing kept before
changes: none of them is written unless a file or a person gives it. Fixtures: `tools/check-canvas.mjs`, `tools/check-opendeck.mjs`; the store's strict twins in `functions/api/store.js`.
