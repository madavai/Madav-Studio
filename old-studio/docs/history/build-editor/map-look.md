# The new editing screen: the look, as the build must reproduce it

Input for the people who design and build observation 6, items bb and cc (with z and j to y already built). Read-only study of
the approved mock and of today's app; nothing in the repository was changed.

- Mock: Claude artifact "Design theme: the new editing screen (mock)", slug `2eb30a43-7390-4432-9bbd-df818d77409a`, version
  `1796800639-df14`; 27 artboards under `project/` (`canvas.json`), styled by `project/mock.css` over the Madav design system
  installed in `project/ds/madav/` (`tokens.json`, `components/bundle.css`, `README.md`, `house-theme-book.md`).
- Every artboard was rendered 1:1 in Chrome from the files themselves, with the Madav fonts, and measured (label widths, clipped
  text, field positions). **The renders are in `/tmp/claude-0/s/006402754024/scratchpad/cc/shots/<artboard>.png`** (27 PNGs and
  `report.json`); the copy of the mock they came from is `/tmp/claude-0/s/006402754024/scratchpad/cc/render/`. Look at them beside
  this text. The Madav M picture inside "Ask Madav" is a broken image in the renders (its blob is not in the artifact's files).
- The owner's latest words override the mock wherever they differ (see section 13). In particular the insert bar wears the
  **component-kinds chip design** the owner chose after the mock was drawn, and the colour window is the **Colours window already
  built** (item z), not the mock's grid.

---------------------------------------------------------------------------------------------------------------------------------

## 1. How to write the CSS in this repository

- Values are written plain, as the house theme has them, then `python3 tools/tokens.py` turns them into steps: `font-size:12.5px`
  -> `var(--fz-12_5)`, `border-radius:9px` -> `var(--rd-9)`, `font-weight:500` -> `var(--fw-500)`, `.12s`/`120ms` -> `var(--du-120)`,
  a colour -> `var(--cl-…)`, a shadow -> `var(--sd-…)` (kept in `themes/house.json` `shadowSteps`). `--check` fails on a stray value.
- Heights, widths, paddings, gaps and offsets are NOT tokenised: write them in px (the house's units: 2, 4, 8, 12, 16, 24, 32).
- **Never a brand hex**: `var(--brand)`, `rgba(var(--brand-rgb),a)`, `var(--acc)`, `var(--acc-weak)`, `var(--acc-ink)`
  (`tests/test_company.py` fails on a hex of the brand). Face colours only through the face tokens below.
- Prefer the shadows that exist: `var(--shadow)` (a box at rest) and `var(--shadow-float)` (menus, windows, floating bars).
- The house theme lifts nothing under the pointer (no `translateY` on hover); a state changes by colour, edge or tint.
- Shell (document) styles go in `templates/shell.css`; anything drawn inside a view's shadow root reads `templates/styles/portal.css`.
  A block used in both (e.g. "one colour control") is written in both and changed together.

## 2. The design system's tokens, in the app's names

The mock uses the design system's names; the app has its own names for the same house values (`engine/theme.py`, FACE).

| Mock / design system | Light / dark value | Write in the app |
|---|---|---|
| `canvas` | rgb(252,251,248) / rgb(23,21,18) | `var(--bg)` |
| `panel` | #fff / rgb(32,31,28) | `var(--panel)` |
| `tint` (neutral ground of a chosen row, a seg track) | rgba(62,55,42,.05) / rgba(233,228,220,.07) | `var(--panel-2)` (rgb(245,245,244) / rgb(46,45,41): the same colour laid on the panel) |
| `line` | rgba(62,55,42,.12) / rgba(233,228,220,.11) | `var(--line)` |
| `line-strong` | .24 / .22 | `var(--line-firm)` |
| `text` | rgb(38,34,26) / rgb(239,234,226) | `var(--tx)` |
| `text-2` (the line under a name, labels) | rgb(92,85,74) / rgb(170,163,150) | `var(--tx1)` |
| `text-3` (hints, units, times) | rgb(120,112,98) / rgb(156,149,137) | `var(--tx2)` |
| `accent` (the mock sets it to the brand green) | the brand | `var(--acc)` / `var(--brand)` |
| `accent-tint` (under the pointer) | accent at 10% (light) / 16% (dark) | `rgba(var(--brand-rgb),.1)` (as `.co-seg`, `.cw-ib`, `.pl-menu` already do) |
| chosen ground | accent at 14% | `var(--acc-weak)` |
| `accent-down` (main button held) | accent 80% + black | `color-mix(in srgb,var(--acc) 80%,#000)` |
| words on the accent | #fff | `var(--on-acc)` |
| `plate` (white knobs, handles) | #fff | `#fff` (-> `var(--cl-ffffff)`) |
| `ok` | rgb(28,135,80) | **no app token** (FACE does not emit it): use `var(--acc-ink)` for "Saved" and "animations kept", or `var(--s3)` |
| `part-2` (guides) | rgb(217,89,38) | `var(--s2)` |
| `bad` | rgb(170,45,38) | `var(--bad)`, `rgba(var(--bad-rgb),.1)` |
| `shadow-rest` | the house's | `var(--shadow)` |
| `shadow` (floating) | 0 12px 32px rgba(62,55,42,.16) | `var(--shadow-float)` |
| `scrim` | rgba(38,34,26,.25) | keep the app's window backdrop (`.pz-back`) |
| focus | 2px accent outline, 2px off | keep the app's `:focus-visible{outline:2px solid var(--focus);outline-offset:2px}` |
| `radius` 9 / `radius-small` 6 | | `9px` / `6px` (`--rd-9`, `--rd-6`; the house's `--rd-pill` is also 9) |
| `control` 32 | | `var(--ctl-h)` (32; 36 on touch/phone) |
| `list-row` 28 | | `28px` |
| `icon` 16 / `icon-large` 24 / `icon-box` 32 / `dot` 8 | | px |
| `size-small` 12.5 / `size-text` 14 / `size-heading` 16 / `size-title` 30 | | `12.5px` / `14px` / `16px` / `30px` |
| `weight-regular/medium/semibold` | 400 / 500 / 600 | `400` / `500` / `600` |
| `fast` 120 / `normal` 200 / `ease` | | `120ms` / `200ms` / `var(--ease)` |
| `font-title` (Madav Display) / `font` (Source Serif 4) | | `var(--font-title)` / `var(--font-read)` (in the shell `--font` is the reading font too) |
| switch 28×16 | | **the app's switch** (every `input[type=checkbox]`, 34×20, `shell.css` "A switch wherever…"); never a tick box |

## 3. Every screen of the mock and the state it shows

Five groups (canvas.json notes n1 to n6). Sizes are the artboards'.

| # | Artboard | Size | What it shows |
|---|---|---|---|
| 1 | `Main` | 1440×900 | Theme screen, Main canvas, **nothing chosen**: panel = the theme's **Look**; rulers on, grid on; strip Cover/Main/Closing with Main lit; insert bar with **Logo**; zoom 78%. |
| 2 | `Look-full` | 424×2160 | The Look panel whole (static close-up, titled "Properties", chip "Theme · Look"): Theme, Colours, Typefaces, Text sizes, Areas of the Main template, The slides' tiles, Ground, foot "Back to the house look". |
| 3 | `Theme-new` | 1440×900 | A **new theme** in the house look (blue brand #06AEFE, dark ground #26221A); Main shows empty Title/Subtitle/Main area/number; a tinted **banner** over the canvas ("A new theme starts in the Madav house look…"). |
| 4 | `Theme-list` | 1440×900 | Settings › **Design themes** window over the screen: rows with a 96×54 thumbnail, name, line, star (default), Rename, Duplicate, Remove; "New theme" primary at the foot. |
| 5 | `P-title` | 1440×900 | The **Title** of Main chosen: selection outline + 8 handles, ruler spans lit; panel Typography, Paragraph, Size and position (folded, "9 × 0.37 in"), Box (folded, "No fill · no border"), Effects (+). |
| 6 | `P-number` | 1440×900 | The **Page number** chosen: Page number (Reads 3 / 3 of 8 / Page 3, Start at, On the cover, Show the page number), Typography, Size and position (X, Y, Width, Height). |
| 7 | `P-logo` | 1440×900 | A **logo box** with a file: file tile (dtc-logo.svg, "SVG · 4 KB · cleaned", replace), "Drop a file on the box…", Fit (Fit/Fill), Size and position + Keep its shape, Arrange (folded). |
| 8 | `Logo-new` | 1440×900 | The **Logo button** in use (lit) on the **Closing**: a new empty logo box with a dashed "Drop a logo" drop area, a tip "Logo box placed"; panel: empty drop card with "Upload a logo", formats note, Size and position. |
| 9 | `P-textbox` | 1440×900 | A **slide's** create screen (Organization › Q3 2026 quarterly review): no strip, rulers on, **grid off**, no Logo button; a numbered-list **text box** chosen; panel Typography, Paragraph, **Lists**, Size and position, Box, Effects. |
| 10 | `P-shape` | 1440×900 | A **shape** chosen (green callout), **rotation handle**; panel Size (W, H, Rotate + quarter turn/flip), Appearance (Fill, Gradient, Opacity, Radius, Border, Padding, Fit text, Text direction), **Effects with its + menu open** (Drop shadow, Inner shadow, Layer blur, Background blur), Advanced (Filter, Backdrop, Blend mode), Arrange (Order, Behind the theme's drawing, Align, Distribute, Group); foot Copy the look / As the Look has it. |
| 11 | `P-picture` | 1440×900 | A **picture** chosen: Picture (file, Fit Fill/Fit/Crop, Crop on the slide, Opacity, Alt text), Size + Keep its shape, Appearance (Radius, Border), Effects, Advanced, Arrange. |
| 12 | `P-table` | 1440×900 | A **table** chosen with its two round **+** at the right and bottom edges; panel Table (Columns, Rows, Resize, Cell role, Column widths, Header row, Banded rows), Size, Layout (Padding), Appearance (Fill, Lines, Radius), Effects, Advanced › Typography. |
| 13 | `P-chart` | 1440×900 | A **live chart** chosen: Chart (note "Live: a click on a column filters Chargeback.", Figures from, Form, Measure, By, Months, Lit), Tile (Title, Figures, Legend), Appearance (Colour, Others, Look Flat/3D), Size and position (folded). |
| 14 | `Insert-draw` | 1440×900 | **Drawing a shape**: Shape tool lit, its quick gallery (4×4) over the bar, a dashed draw box, a guide line across the slide, the cursor cross, a tip with the measure; panel = the **Slide** (Theme Wears + Select a theme, Slide: Transition, Speed, Background, Notes; Where it stands). |
| 15 | `Insert-galleries` | 1440×640 | Close-ups: the **shapes gallery in families**; Picture-or-icon with **Icons** (search, 8-wide grid, Upload a picture) and with **Picture** (drop card, Choose a picture). |
| 16 | `Right-click` | 1440×900 | **Two things chosen** (chart + shape) and the **right-click menu** (Cut, Copy, Paste, Duplicate · Bring to front, Send to back · Group, Ungroup · Comment, Copy the look · Remove, each with its key); panel "Two things": Arrange. |
| 17 | `Font-menu` | 1440×900 | The Title chosen, the **Family** menu open: The house fonts (Madav Display "Headings" ✓, Source Serif 4 "Text"), Carried in the page (Poppins), On this device (Arial, Calibri, Georgia, Segoe UI, Verdana), Every font on this device…, search at the foot. |
| 18 | `Colours` | 1440×900 | The Colours window, Standard and Custom side by side (mock's own grid version; **superseded by the built honeycomb window**, item z). |
| 19 | `Cover` | 1440×900 | The **Cover uploaded and made editable**: "Design from scratch / Upload a cover" switch floating over the canvas (Upload lit), the cover's title chosen; panel strip "From your file · animations kept", **Animations** (3 steps chip, step list, Replay, "Comes in with a Fade, 0.7 s, as the file has it."), Typography, Paragraph, Size and position, Box, Effects. |
| 20 | `Cover-scratch` | 1440×900 | The **Cover designed from scratch**, nothing chosen: panel Cover (Made From scratch/Uploaded, Upload a cover, note), Appearance (Background, Picture), Words on the cover (Title, Second line, Presenter "Asked when downloading"), Shapes (list), Animations (+). |
| 21 | `Closing` | 1440×900 | The **Closing**, nothing chosen: Closing (Made, Upload a closing), Appearance (Background), Words (Title, Second line, Contact), This slide (Transition, Always the last slide). |
| 22 | `NS-tiles` | 1440×1040 | Organization's tiles **as today**, the "New slide" tile lit (tip "Pick a theme, or start from scratch"). No change to build. |
| 23 | `NS-window` | 1440×1040 | The **New slide window**: Select a theme (4 cards, nothing chosen, "Manage themes"), "or", **From scratch** card, "Nothing is chosen yet.", Cancel, Create the slide (disabled). |
| 24 | `NS-create` | 1440×900 | The create screen on DTC House's Main: the title being **typed on the slide** (caret), subtitle placeholder "Add a subtitle (optional)", main area placeholder "Add text, a figure, a table, a chart or a picture: the bar below, or drop a file here"; panel = Title. |
| 25 | `NS-scratch` | 1440×900 | A slide **from scratch** (no theme): panel = Slide with Theme "None yet", the note, **2×2 theme cards**, Slide, Where it stands. |
| 26 | `NS-added` | 1440×1040 | The new slide among the tiles ("Your slide" chip), as today. No change to build. |
| 27 | `NS-list` | 420×720 | The list of slides with the new one (22), as today. No change to build. |

Classes defined in `mock.css` but drawn on no artboard (leftovers of an earlier version; ignore): `mk-strip-deck`, `mk-addbetween`,
`mk-newslide`, `mk-thchip`, `mk-bubble`, `mk-size` (`mk-above`/`mk-below`), `mk-accs`, `mk-acc`, `mk-logos`, `mk-lg*`, `mk-word`,
`mk-fslides`, `mk-q`.

## 4. The editing screen's frame

A full-window layer (the mock draws it with its own top line, not the app's bar). Window 1440×900 in the mock.

```
+-- top line 48 -------------------------------------------------------------------------------------------------+
| <- Design themes > DTC House                                   ✓ Saved  [ruler][grid] | [Preview] [Done] [▣] |
+--------+------------------------------------------------------------------------+------------------------------+
| strip  |      in |0    1    2  …  10   (horizontal ruler, 22px above the slide) |  +-- panel 380 (mock 360) --+ |
| 192    |      0  +------------------------------------------+                  |  | head                     | |
| (theme |      1  |                 the slide                |                  |  | sections …               | |
| screen |      …  |         (fit; rulers, optional grid)     |                  |  |                          | |
| only)  |         +------------------------------------------+                  |  |                          | |
|        |              [ insert bar, floating, 24 from the bottom ]  [zoom]     |  +--------------------------+ |
+--------+------------------------------------------------------------------------+------------------------------+
```

### 4.1 Top line (`.mk-top`)
- Height **48px** (control 32 + 16), padding `0 12px`, gap 4px, `border-bottom:1px solid var(--line)`, ground `var(--bg)`.
- Left: Back (icon button, arrow-left) · kicker (**12.5px, `--tx2`**, e.g. "Design themes" / "Organization") · chevron 12px `--tx2` ·
  the document's name (**`--font-title` 14px / 500, `--tx`**: theme name, slide or deck title, "New slide").
- Right: "Saved" (12.5px `--tx2`, a 12px check before it; it says "Saving…" while writing) · Rulers and Grid toggles (icon buttons,
  `aria-pressed`; on = tinted ground and the icon in the accent) · a 1px × 24px divider in `--line`, 4px side margins · **Preview**
  (outlined, play icon) · **Done** (primary) · the **panel** toggle (boxed icon button; on = accent edge and accent icon).
- In the app: the icon buttons are **`.ib`** (the bar's own, boxed 34px; `.ib.on` = brand edge, `--acc-ink` icon, `--acc-weak`
  ground); Preview is **`.tb`**, Done is **`.tb.pz-go`** (the lit primary). This keeps the editor's line the same family as the app's
  bar; the mock's unboxed icons are the design system's plain `IconButton` (see 13).

### 4.2 The strip (theme screen only)
- Left column **192px** wide, under the top line, padding `16px 12px`, gap 12px. No strip on a slide's create screen.
- Heading "This theme": `--font-title` 12.5px / 500, `--tx1`, indented 24px (to sit over the thumbnails, not the numbers).
- Each item: a number column 12px (title font 12.5, `--tx2`, right-aligned, 2px top offset) and gap 8px; thumbnail **144×81**
  (16:9), corner 6px, `var(--shadow)`, `outline:1px solid var(--line)`; the chosen one `outline:2px solid var(--acc);
  outline-offset:2px`; its name under it 4px (title font 12.5px / 500, `--tx1`): **Cover, Main, Closing**.
- Under them the hint "Every content slide wears Main." (12.5px `--tx2`, indented 24px). The thumbnails are live drawings of the
  three canvases at 144px wide, never pictures.

### 4.3 The canvas
- Ground `var(--bg)`. The slide is drawn at its true 16:9 shape (10 × 5.625 in), corner 6px, `var(--shadow)`,
  `outline:1px solid var(--line)`, its own ground (white, a theme's dark ground, a picture).
- **The slide clips what it draws at its edge** (`overflow:hidden` on the drawing; only the selection outline and handles may
  pass the edge). The mock lets a cover's rings run over the ruler, the strip and the panel (`Cover-scratch`, `Closing`,
  `Logo-new`): do not reproduce that.
- Place: centred in the room between the strip (or the window's left) and the panel, with at least 40px on each side (room for
  the rulers' 22px) and at least 104px below (the insert bar's room). Mock positions: theme screen slide at x 232, y 205,
  784×441; slide screen x 136, y 205. When the panel closes or opens the slide re-centres with a 200ms ease (no jump).
- Zoom: "fit" by default; the percentage is the drawn width over 10 in at 96 px per inch (the mock's "78%" for 784px is a label,
  not a rule: at 96 dpi it reads 82%).

### 4.4 Rulers in inches (switchable; on by default, kept for this device)
- Two rulers **16px** thick (the app's existing preview uses 18px: either is fine, one value), 6px from the slide's top and left
  edges (ruler at −22px), a 16×16 corner square reading "in" (`--tx2`).
- Inch ticks 10px tall in `--line-firm`, tenth ticks 4px in `--line`, a 1px `--line-firm` base line along the slide side.
- Figures at every inch, tabular, `--tx2`, 3px after their tick. Mock: 12.5px, which crowds a 16px ruler; **use 10px** (one size,
  every figure). **The last figure ("10") must not wrap**: the mock breaks it into "1/0" at the ruler's end (`white-space:nowrap`,
  anchor the last figure before its tick).
- The chosen object's extent is lit on both rulers: a band of `rgba(var(--brand-rgb),.16)` with 1px (app: 1.5px) `var(--brand)`
  edges. App part: `.pl-rx/.pl-ry`, `.pl-tk`, `.pl-span`, `.pl-edge` (shell.css "the slide plan").

### 4.5 Grid (switchable; theme screens on, a slide's screen **off** by default; kept for this device)
- Lines every **half inch**, 1px, over the slide's drawing, under the selection; no pointer events.
- Mock colour: the accent at 18% (`color-mix(in srgb,var(--acc) 18%,transparent)`). On a dark ground the app already switches to
  white at 14% (`.pl-slide.pl-dark::after`); keep that rule ("a ground darker than a fifth of white is dark").
- App part: `.pl-slide::after` with `--pl-g`.

### 4.6 The insert bar (floating, bottom centre under the slide)
- A floating box: ground `var(--panel)`, `1px solid var(--line)`, corner 9px, `var(--shadow-float)`, padding `6px 8px`, gap 2px,
  `bottom:24px`, centred under the slide (`left:50%` of the slide, `translateX(-50%)`).
- **Wear the component-kinds chips** (the owner's choice after the mock: "This is a beautiful design to have for panels in the create
  screen… use relevant icons"): each tool is the look of `.wg-box .wg-gal .wg-kinds .wg-form` in `portal.css`:
  - 62px high, about 64px wide, corner 9px, no border, transparent ground, padding `5px 2px`, gap 3px, words under the chip
    (11px, `--tx1`; one line, "…" if needed).
  - the icon in a **chip** 34×30, corner 9px, padding `6px 8px`, ground `var(--panel)`, ring `0 0 0 1px` of `--line` at 70%
    (`--sd-17d358`), stroke 1.7, icon colour `var(--acc-ink)`.
  - under the pointer: ground `rgba(var(--brand-rgb),.09)`.
  - **the tool in use**: ground `var(--acc-weak)` and an inset 1.5px ring of the accent at 70% (`--sd-3cbc05`); its chip filled
    `linear-gradient(180deg,color-mix(in srgb,var(--acc) 82%,#fff),var(--acc))` with a white icon (`--sd-7acbad` inner light).
  - focus: 2px accent outline, 2px off.
- Tools, in order: **Text, Shape, Table, Chart, Picture, Icon, Logo** (Logo on a theme's three canvases only; a slide adds a
  picture), a 1px × 40px divider in `--line`, **Ask Madav** with a small "Soon" tag (it is shown, never acts: faded words, the
  chip at full colour, the tag a 22px chip `--panel-2` ground, 12.5px/500 `--tx1`, corner 6px; or a tag pinned at the chip's
  top-right), a divider, then **zoom**.
- Icons fitting each tool (the owner: "Don't use these same icons. Use relevant icons"): Text = a T with its bar; Shape = a
  triangle, square and circle together; Table = a 3×3 grid; Chart = columns on an axis; Picture = a frame with a hill and sun;
  Icon = a smiling face (or a star); Logo = a stamp (the mock's); Ask Madav = **the app's assistant sparkle** (`#portal-assist`'s
  icon): the app carries no Madav M file and the house book forbids redrawing the M.
- Zoom: two icon buttons 28px (minus, plus) around the figure (`--font-title` 12.5px, tabular, `--tx`, min-width 44px, centred);
  a click on the figure gives back "fit".
- The mock (drawn before that choice) shows plain glyph buttons 48px wide with the word under (12.5px `--tx1`, icon 16px
  `--tx`; on = `--panel-2` ground, icon in the accent): superseded.

### 4.7 The panel (Properties)
- Floating on the right: `right:12px`, `top:48+12 = 60px`, `bottom:12px`, ground `var(--panel)`, `1px solid var(--line)`,
  corner 9px, `var(--shadow-float)`. Width: mock **360px**; **build 380px** (the house's `pane`), see section 12, item 1.
- Opened and closed by the top line's panel toggle and the panel's own ×; it never covers the slide (the slide re-centres).
- **Head** (one row, `border-bottom:1px solid var(--line)`, padding `0 8px 0 16px`, gap 12px, ~66px high): an icon box 32×32
  (`.at-box` look: `--panel`, 1px `--line`, corner 9px, `var(--shadow)`; icon 16px in `var(--acc-ink)`), then two lines: the
  **name** (`--font-title` 14px / 500, `--tx`: "Look", "Title", "Logo box", "Shape", "Two things", "Slide", "Cover"…) and the
  **where** line (12.5px `--tx1`: "On the Main canvas", "On the slide "Three hubs"", "DTC House · nothing chosen"), then the ×
  (32px icon button, `--tx1`, tint under the pointer). The where line may take **two lines** (line-clamp 2), the whole under the
  pointer; the mock cuts it with "…" (section 12, item 3).
- **Body** scrolls under the fixed head (thin scrollbar shown under the pointer). Sections one under another, each
  `padding:16px`, parted by a 1px `--line` hairline (no hairline above the first).
- The body may open with a **strip** (e.g. "From your file · animations kept"): margin `12px 16px 0`, padding `8px 12px`, corner 9px,
  ground `rgba(var(--brand-rgb),.12)` (mock: the ok colour at 12%), no border or shadow, its icon in `var(--acc-ink)`, 14px `--tx`.
- **Foot** (Look, Shape): `padding:16px`, `border-top:1px solid var(--line)`, wraps, gap 8px: an outlined button with an icon
  ("Back to the house look", "Copy the look", "As the Look has it") and a quiet line (12.5px `--tx1`).

## 5. The panel's parts, one look each

These are the rules the build applies everywhere in the panel (they also fix the cramped text, section 12).

**One type scale, three sizes only:**

| Role | Font | Size / weight | Ink | Line |
|---|---|---|---|---|
| Panel head name, section heading, file/step/theme names | `--font-title` | 14 / 500 | `--tx` | 1.25 |
| Values in fields, buttons, menus, switch words | `--font-read` | 14 / 400 (buttons 500) | `--tx` | 1 inside a 32px field |
| Labels, units, notes, the where line, chips, quiet lines | `--font-read` | 12.5 / **500** for labels, 400 otherwise | labels `--tx1`; units, notes, hints `--tx2` | 1.25 labels, 1.5 notes |

(Labels at 500 are the design system's own field label, `at-field-l`; the mock's 400 reads thin.) Numbers in fields use
`font-variant-numeric:tabular-nums`. Sentence case everywhere, no capitals.

**Section head** (`.mk-sh`): one row, min-height 28px, `--font-title` 14/500 `--tx`, its tail at the right (gap 8px): a reset
chip ("As the Look has it", "As the theme has it": the 22px chip, `--panel-2` ground, 12.5/500 `--tx1`, rotate-ccw icon 12px), a
quiet summary of a folded section (12.5 `--tx2`: "9 × 0.37 in", "No fill · no border"), an add button (28px icon button, plus),
a fold chevron (16px `--tx2`, `rotate(90deg)` when open, 200ms ease). The whole head of a folding section is its button.
12px between the head and its first row.

**Row** (`.mk-r`, the app's `.co-row`): a grid of **label 120px | field 1fr**, gap 12px, min-height 32px (`--ctl-h`),
`align-items:center`, 8px between rows. A third column of 32px for a row with an end button (`.mk-r3`: "No fill", "Each corner apart",
"Remove the shadow"). **Every row has its label in the label column; nothing stands under a label (no stacked label rows) and no
row leaves its label empty** (section 12, items 5 to 7). Left edges: section head, labels, notes and full-width controls all start
at the body's 16px inset; every field starts at 16 + 120 + 12 = 148px.

**Note** (`.mk-note`): 12.5/400 `--tx2`, line 1.5, full width, under the section head, never between two rows of fields.

**Text field** (`.at-input`; app `.co-f input`): height `var(--ctl-h)`, corner 9px, `1px solid var(--line-firm)`, ground
`var(--bg)` (the app's field on a white panel; the mock draws `--panel` with `var(--shadow)`, see 13), padding `0 12px`, 14px
`--tx`; focus: border `var(--brand)` with the soft ring `--sd-890a7c` (`0 0 0 3px rgba(brand,.18)`); placeholder `--tx2`;
invalid: `var(--bad)` edge with `rgba(var(--bad-rgb),.1)` ground. A field that holds a sentence (a title, a second line, a contact,
alt text, a chart's title) **grows to two or three lines** instead of cutting its words (section 12, item 4).

**Number field with a unit**: the same field at a **fixed 96px** width (never stretched across the column), left in the field
column; the value left, the unit inside at the right (12.5 `--tx2`: `pt`, `px`, `in`, `%`, `°`, `s`, `×`), and **the app's
steppers inside the right edge** (`.pl-steps`/`.pl-stb`: two 18px-wide chevrons, a tenth of an inch a step, Shift ×10, arrows and
Shift+arrows too, repeating while held: item b). Units by kind: place and size **in** (2 decimals), type **pt**, corners, borders and
padding **px**, opacity/transparency **%**, rotation **°**, speed **s** (1 decimal), line height **×**.

**Position and size** (every "Size and position"): two rows, not a two-up grid with ragged labels:
`Position | [X 0.50 in] [Y 5.22 in]` and `Size | [W 0.50 in] [H 0.25 in] [lock]`. Each half a 1fr field with its letter **inside**
as a prefix (12.5 `--tx2`, as the mock's "Col 1 auto" column-width fields), gap 8px; the lock is a 32px icon button for "Keep its
shape" (pressed = on). Rotation is a third row `Rotate | [0 °] [quarter turn] [flip across] [flip up and down]`.

**Segmented row** (a short choice of 2 to 4): **the app's `.co-seg`** (one track: 2px padding, `1px solid var(--line-firm)`,
corner 9px, ground `var(--bg)`; buttons `calc(var(--ctl-h) - 6px)` high, padding `0 10px`, 12px words, `--tx1`; under the pointer
`rgba(brand,.1)`; **chosen lit**: `var(--brand)` ground, `var(--on-acc)` words, 500), stretched to the field column with equal
buttons. Icons where an icon says it (align, vertical align, bullets, border style, fit) with the words on hover and for screen
readers (`SEGONLY`-style); icon + word where both fit. A choice that does not fit in the field column in short words gets shorter
words, never a stacked label: "Fit text: Off · Shrink · Grow", "Text direction: Across · Up · Down" (section 12, item 7).

**Dropdown** (a long list only: a family, a weight, a measure, a grouping, the months, a theme): `.at-dd wide` look = the field
with the value at the left and a chevron 16px `--tx2` at the right that turns 180° while open; its list is the app's own
(`soften` in `shell.js`: the portal's list, the chosen one ticked). The Family field shows "Aa" in the family's face before its name
(title font, `--tx1`).

**Switch rows**: a switch with words is a **full-width row**: the words at the left in the label's style (12.5/500 `--tx1`; or
14/400 `--tx` when they are the row's only words), the app's switch at the right edge (`.set-row` pattern: `justify-content:
space-between`). Examples: "Every new slide wears it" (Default), "Show the page number", "On the cover", "Keep its shape" (as the
lock above, or a switch row), "Behind the theme's drawing", "In the list of slides", "Always the last slide", "Behind the title"
(Band), "Figures on the columns", "Header row", "Banded rows". **Never a tick box** (the mock draws ticks for Header row and Banded
rows: use switches; the app's rule "A tick box is a switch").

**Icon button rows** (Style B I U S x² x₂; Order; Align; Distribute; Indent): 32px icon buttons (`--tx1`, corner 9px, tint under the
pointer, `aria-pressed` on = `--acc-weak` ground and `--acc-ink` icon), gap 2px, starting at the field column's left.

**Colour row**: a field-shaped button holding the **colour's circle** (the app's one colour control, `PORTAL.colour` /
`.cpk-sw`, `calc(var(--ctl-h) - 6px)` round) and the **colour's name** (14px `--tx`: "Brand", "Titles and figures", "Small coloured
text", "Dark ground", "Quiet text", "White", "None" with the checkered circle, "As the theme has it"); a click anywhere on it opens
**the Colours window** (`PORTAL.colour.open`, item z: Standard honeycomb and Custom, New over Current, OK, Cancel). **No hex code
beside a colour** (item z; the mock's Look panel writes "#3DCD58": not built, see 13). A changed value carries the app's
give-back arrow (`.pl-mk`) at the row's end.

**Slider with a value** (Opacity, Transparency, Speed): `[72px number field][the app's .co-sl range]` in the field column, gap 8px;
`.co-sl`: 4px track, the brand up to the value and `--line-firm` after it, a 16px thumb (`--panel`, 2px `--brand` edge,
`var(--shadow)`).

**Buttons inside the panel**: outlined `.tb`/`.btn` look (height `--ctl-h`, corner 9px, `1px solid var(--line-firm)`, `--panel`,
12.5px/500 with a 16px icon, padding `0 14px`): "Select a theme", "Speaker notes", "Crop on the slide", "Upload a cover",
"Choose a picture", "Replay", "Group", "Ungroup". A button that acts on the row stands in the field column with a label in the
label column ("Notes | [Speaker notes]", "Crop | [Crop on the slide]", "File | [Upload a cover]").

**File tile** (a logo box's file, the ground's picture, a picture): a box (`--panel`, 1px `--line`, corner 9px, padding 12px), one
row: a 32×32 preview on the checkered ground (`repeating-conic-gradient` of `--line-firm`, 8px squares) showing the file, two lines
(name `--font-title` 14/500 `--tx`, one line with "…", the whole on hover; "SVG · 4 KB · cleaned" 12.5 `--tx1`), and a 32px
"upload another file" icon button at the right.

**Empty drop card** (a logo box with no file, Picture in the gallery): a box, padding `32px 16px`, centred column, gap 8px: an image-plus
icon 24px `--tx2`, "Drop a logo on the box, or choose a file." 12.5 `--tx1`, an outlined "Upload a logo" button. While a file is
dragged over it: dashed `var(--brand)` edge and `rgba(var(--brand-rgb),.08)` ground. Under it the formats note (12.5 `--tx2`):
"SVG, PNG or JPEG, up to 3 MB. Each logo box holds its own file."

**List of things inside a section** (a cover's Shapes, a cover's animation steps): one box (`--panel`, 1px `--line`, corner 9px),
rows parted by hairlines, each row padding `8px 12px`, gap 12px: an icon 24px on a `--panel-2` square of corner 9px (padding 4px),
two lines (name 14/500 title font; line 12.5 `--tx1`, one line with "…"), a tail at the right (12.5 `--tx2`, tabular: "0.6 s").

**Theme cards in the panel** (a slide from scratch: "Select a theme"): 2 columns, gap 8px; each card the app's choice card
(`.sl-lay`: `--panel`, `1px solid var(--line-firm)`, corner 9px, padding 8px, gap 4px; chosen = `var(--acc)` edge, `var(--acc-weak)`
ground, ring `--sd-890a7c`): a live mini of the theme's Main canvas 132×74 (1px `--line` outline, corner 6px), its name (title font
14/500), its line (12.5 `--tx1`).

## 6. The panel, object by object (what each shows)

Sections in order; (f) = folded by default with its summary at the right of its head.

- **Look** (theme screen, nothing chosen on Main): Theme (Name; Default switch row) · Colours (note "The brand colour sets the other
  three by contrast, until you change one."; Brand; Titles and figures; Small coloured text; Dark ground) · Typefaces (note; Headings;
  Text: see 13) · Text sizes (Title 24, Subtitle 12, Heading 14, Body 11, Small 9 pt: **one per row**, 96px fields) · Areas of the
  Main template (f; note "Drag an area on the slide to move it, pull an edge to size it. A logo is a box of its own: the Logo button
  places one."; Title, Subtitle, Main, Page number: each its place as a quiet chip and its switch) · The slides' tiles (f; note "They
  dress the tiles on a slide, never the app."; Tile corners 9, Box corners 6, Small corners 4 px; Controls Round ends | As boxes;
  Control height 32 px; Shadows None | House; Border 1, Padding 16, Gap 12 px) · Ground (f; Colour; Picture file tile with replace and
  remove; Fit Fill | Fit | Stretch | Tile with icons; Transparency field + slider; Band switch row "Behind the title") · foot "Back to
  the house look" + "Every value above is derived until you change it."
- **Title / a text** on a canvas: Typography (reset chip; Family; Size with steppers; Weight; Style icons; Colour; Highlight; Case
  Typed | Aa | AA) · Paragraph (Align 4 icons; Vertical 3 icons; Line height ×; Letter space pt) · Lists (text box only: Bullets
  none | bullets | numbers icons; Indent icons; Space before, Space after pt) · Size and position (f) · Box (f: fill, border, padding,
  corner, as the ribbon's Box had) · Effects (+).
- **Page number**: Page number (Reads 3 | 3 of 8 | Page 3; Start at; On the cover switch row; Show the page number switch row) ·
  Typography (Family; Size; Colour "Quiet text"; Align 3 icons) · Size and position.
- **Logo box** (file): Logo (file tile; note "Drop a file on the box on the slide to replace it.") · Size and position (with Keep its
  shape) · Arrange (f). **New/empty**: Logo (empty drop card + formats note) · Size and position · Arrange (f). Owner: "a logo box's
  panel: upload only" (see 13 about the mock's Fit row).
- **Shape**: Size (Size W/H + lock; Rotate with quarter turn and flips) · Appearance (Fill with "No fill" end button; Gradient Solid |
  Linear | Radial; Opacity; Radius with "Each corner apart"; Border none | solid | dashed | dotted icons; Padding; Fit text; Text
  direction) · Effects (+ menu: Drop shadow, Inner shadow, Layer blur, Background blur; each effect a row with its value and a remove
  end button) · Advanced (f: Filter, Backdrop, Blend mode dropdowns) · Arrange (Order 4 icons; Behind the theme's drawing switch row;
  Align 6 icons; Distribute 2 icons; Group | Ungroup buttons) · foot Copy the look, As the Look has it.
- **Picture**: Picture (file tile; Fit Fill | Fit | Crop; Crop on the slide; Opacity; Alt text) · Size (lock) · Appearance (Radius;
  Border) · Effects · Advanced (f) · Arrange (f).
- **Table**: Table (Columns, Rows numbers; Resize dropdown "Shrink text to fit"; Cell role dropdown; Column widths: a full-width
  sub-label then a 2-column grid of fields "Col 1 auto", "Col 3 0.9 in"; Header row and Banded rows **switch rows**) · Size (Width) ·
  Layout (Padding, each side apart) · Appearance (Fill, Lines "Hairline", Radius) · Effects · Advanced (f: Typography: Font size,
  Font weight, Font style Normal | Italic).
- **Chart** (live): Chart (note "Live: a click on a column filters Chargeback."; Figures from (dropdown with a database icon); Form;
  Measure; By; Months; Lit) · Tile (Title; Figures switch row; Legend Below | Above | Hidden) · Appearance (Colour; Others; Look
  Flat | 3D) · Size and position (f). **Form uses the app's chart drawings** (`chartArt` in office suites colours in `.wg-cic` chips, as
  the Add window and a tile's chart icon do), not the mock's 16px line glyphs.
- **Two things / several**: Two things chosen (note) · Arrange (as a shape's) · Size and position (f).
- **Slide** (a slide's screen, nothing chosen): Theme (Wears: the theme as a dropdown with its brand dot; "Select a theme" button)
  · Slide (Transition; Speed field + slider; Background colour "As the theme has it"; Notes "Speaker notes") · Where it stands (note
  "It takes its place among the section's tiles and is presented like every other page."; Section; In the list of slides switch row).
- **Slide from scratch**: Theme ("None yet" chip in the head; note "This slide wears no theme yet: the house fonts, and no logo,
  page number or theme shapes. Pick one and your words, boxes and charts stay as they are."; 2×2 theme cards) · Slide · Where it
  stands.
- **Cover, nothing chosen**: Cover (Made From scratch | Uploaded, see 13; Upload a cover; note "A presentation file: its first slide
  comes in as boxes you can move and retype; its animations are kept.") · Appearance (Background; Picture) · Words on the cover (Title;
  Second line; Presenter, placeholder "Asked when downloading") · Shapes (list) · Animations (+, f).
- **Cover uploaded, a thing chosen**: strip "From your file · animations kept" · **Animations** (head chip "3 steps" in the accent ink;
  the steps list: each row an icon (mouse-pointer for "on a click", clock for "after the last"/"with"), "1 · Fade" and "The title, as
  the slide comes in", tail "0.5 s"; under it Replay (outlined, rotate-ccw icon) and the quiet line "Comes in with a Fade, 0.7 s, as the
  file has it.") · Typography · Paragraph · Size and position (f) · Box (f) · Effects. The words come from the built reader
  (`coAnimSay`, `animOf`, `transOf`; a rare effect "Played as Fade: Dissolve In"); Replay is the built `#co-replay-<k>`.
- **Closing, nothing chosen**: Closing (Made; Upload a closing) · Appearance (Background) · Words (Title; Second line; Contact) · This
  slide (Transition; Always the last slide switch row).

## 7. On the canvas

- **Selection**: `outline:2px solid var(--acc); outline-offset:2px`; **8 handles** at the corners and middles, 8px squares, white
  (`#fff`) ground, `1px solid var(--acc)`, corner 2px, `var(--shadow)`, centred on the edge. App part `.pl-h` (9px, 1.5px edge,
  `--panel` ground, corner 2px): use it; the one pixel does not matter. Cursors: nwse/ns/nesw/ew by handle, move on the body.
- **Rotation handle** (shapes, pictures, text boxes): a 1px `var(--acc)` stem 32px tall above the top middle and a 12px white circle
  with a `1px solid var(--acc)` edge at its end; cursor a turning arrow.
- **No toolbar beside the selection** and no ribbon: details are in the panel.
- **Measure tip only while moving or sizing** (owner's choice): one line "2.81 × 1.53 in" (or "X 0.50 · Y 5.22 in" while moving)
  near the pointer (12px right and below), gone on release. Use the app's `.pl-tip` (a small pill, `--tx` ground, `--panel` words,
  11px, tabular). The mock's tip also carries a hint ("Lined up with the chart's top. Shift keeps it square, Alt draws from the
  centre.") in a 260px box: keep the measure only; the keys go into Help.
- **Guides**: 1px lines across the whole slide where an edge or middle meets another's or the slide's, only while dragging. The
  mock draws them in `part-2` (orange, the app's `var(--s2)`); the app's own guides on dashboards are `.wg-guide` (`portal.css`:
  #e0338a, a middle dashed). Recommend the app's one guide look on slides too, so a slide and a dashboard agree.
- **Drawing a new thing** (a tool chosen): crosshair cursor; a dashed 2px `var(--acc)` box with `rgba(var(--brand-rgb),.1)` ground,
  corner 6px, snapped to a tenth of an inch (Alt free). App part `.pl-ghost`.
- **Several chosen**: each thing keeps a thin outline (1px accent) and one bounding box carries the handles (the mock draws two full
  sets of handles: avoid; one set reads cleaner).
- **Typing on the slide**: the text box is chosen while typed; a 2px caret in the accent; an empty title shows "Title of the slide"
  and an empty subtitle "Add a subtitle (optional)" as placeholders in `--tx2` italic; the empty main area shows a dashed
  `rgba(62,55,42,.24)` frame (corner 6px) with "Add text, a figure, a table, a chart or a picture: the bar below, or drop a file
  here" centred in 12px `--tx1`. Placeholders never print, present or export.
- **Table on a slide**: two round "+" buttons, 24px, white ground, `1px solid var(--line)`, `var(--shadow)`, a 12px plus in the
  accent: one 12px right of the table level with the header row ("Add a column"), one 10px under the table at its left ("Add a
  row"); while the table is chosen. Cells typed in place; the column edges drag (ew-resize, a 2px accent line while dragged).
- **Logo drop box** (a logo box with no file, on any canvas): dashed 1px border, corner 6px, centred icon (image-plus 16px) and
  "Drop a logo" (12.5px), gap 4px. On a dark ground white (`#fff` edge, white at 12% ground, white words); on a light ground
  `--line-firm` edge, `rgba(var(--brand-rgb),.06)` ground, `--tx1` words. **When the box is narrower than ~110px the words go and
  the icon stays** (the mock's "Drop a logo" runs out of its 94px box). While a file is dragged over: accent edge, tint ground.
- **The Cover/Closing way** (over the canvas, top-left, 16px above the horizontal ruler): a small floating box (`--panel`, 1px
  `--line`, corner 9px, `var(--shadow-float)`, padding 4px) holding **a `.co-seg`** of two: "Design from scratch" (pencil) |
  "Upload a cover" / "Upload a closing" (file-up). See 13: the panel repeats it.
- **Banner** (a new theme's first visit): over the canvas, aligned with the slide's left edge and width, 24px under the top line;
  ground `rgba(var(--brand-rgb),.1)`, no border or shadow, corner 9px, padding `8px 12px`, a sparkle icon in `var(--acc-ink)`,
  14px `--tx`; **it wraps to two lines** (the mock cuts it at "…upl…") and carries a × to put it away for good (this device).

## 8. Floating menus and galleries

- **Shape quick gallery** (above the Shape tool, 10px over the bar): a floating box (`--panel`, 1px `--line`, corner 9px,
  `var(--shadow-float)`, padding 8px), a grid of **4 columns of 32px icon buttons**, gap 4px; the chosen shape `--acc-weak` ground
  and accent icon. Tooltips are words ("Rounded rectangle", "Right arrow"), never icon names (the mock's titles are lucide names:
  "squircle", "arrow-big-right", "move-up-right").
- **Shapes gallery in families** (`Insert-galleries` left): a floating box 420px, padding 16px, gap 12px: "Shapes" (title font
  14/500), then each family's label (12.5/500 `--tx1`) and its row of 32px icon buttons (`--tx` icons). **Content = the presets the
  ribbon already exports** (`ribbon.SHAPES`: Basic shapes, Lines and arrows, Block arrows, Stars, Callouts, Brackets, as a presentation program's
  own presets); the mock's families (Basic, Arrows, Lines, Callouts, Stars and marks) and its lucide drawings only show the look.
- **Picture or icon** (`Insert-galleries` middle and right): a floating box 420px, padding 16px, gap 12px; a `.co-seg` of two
  (Picture | Icons, with icons), full width; **Icons**: a search field (32px, the glass icon 16px `--tx2`, placeholder "Search
  icons"), an 8-column grid of 32px icon buttons (content = `ribbon.ICONS`, named by `ICON_NAMES`), an outlined "Upload a picture"
  and the quiet line "Icons take the colour of the text around them."; **Picture**: the empty drop card ("Drop a picture here, or
  choose one.", "Choose a picture") and "PNG, JPEG, WebP, GIF or SVG, up to 5 MB. It is made smaller in the page."
- **Right-click menu**: **the app's `.pl-menu`** (already built for the theme preview: fixed, `--panel`, 1px `--line`, corner 12px,
  padding 6px; rows 32px, `18px | words | key` grid, gap 10px, 13px words, 16px icons, keys 11.5px `--tx2`; hairlines between
  groups; hover `rgba(brand,.1)`; disabled .4). Mock: 260px wide, rows 28px with 14px words and 12.5px keys, the design system's
  menu. Contents: Cut, Copy, Paste, Duplicate | Bring to front, Send to back | Group, Ungroup | Copy the look | Remove (in `var(--bad)`,
  "Delete"). "Comment" is in the mock but the app has no comments: leave it out (13). Change `.pl-menu`'s shadow to
  `var(--shadow-float)` (it uses `--sd-587db2`, a shadow of the old look).
- **Font menu** (Family): **the app's Settings Font list** (`fontPick`, `fontOpen`, `.set-font*`): groups "The house fonts"
  (Madav Display with "Headings", Source Serif 4 with "Text"), "Carried in the page" (Poppins), "On this device" (measured common
  families), "Every font on this device…", the search at the foot; each name in its own face; the chosen one ticked in the accent.
  Opens under the field (4px), at least 244px wide, its right edge on the field's right edge.
- **Colours**: **the built Colours window** (`PORTAL.colour.open`, `dialog.cw`, 468px, Standard honeycomb + greys + the theme's
  colours; Custom square, lightness bar, RGB | HSL, Hex, Transparency where the place can use it, eyedropper; New over Current;
  OK, Cancel). The owner: "this will be the standard window we will use across the application". The mock's `Colours` artboard (a
  12×6 grid) is not built.
- **Effects + menu**: a menu under the + of the section head (as `.pl-menu`): Drop shadow, Inner shadow, Layer blur, Background blur,
  each with its icon.

## 9. Windows

- **New slide** (`NS-window`): the app's window (`card()` in `shell.js`, `.pz-card`, over `.pz-back`), about **760px** wide,
  padding 24px, gap 12px.
  - Head: "New slide" (the app's window title: `.pz-card h2`, 18.3/600 in `--acc-ink`; the mock uses the title font 16/600 `--tx`) and
    the × (`.cw-ib`: a `--ctl-h` square, corner 9px).
  - Lede (14px `--tx1`): "It goes into Organization and the list of slides. Choose how it starts."
  - "Select a theme" (title font 14/500) with "Manage themes" at the right (a link in `--acc-ink`, 14px/500; it opens Design themes).
  - **Theme cards**, 4 to a row (2 on a narrow window), gap 8px: the app's choice card (`.sl-lay` look, chosen = brand edge,
    `--acc-weak`, ring): a live mini of the theme's Main canvas **150×84** (1px `--line` outline, corner 6px), name (title font 14/500),
    line (12.5 `--tx1`: "The default", "Dark ground", "A band behind the title", "The build's own look"). **Nothing preselected.**
  - "or" divider: 12.5 `--tx2` centred between two 1px `--line` rules, 12px gaps.
  - **From scratch** card: one row, padding 12px, gap 16px: a blank 150×84 slide (dashed `1px var(--line-firm)`, corner 6px, white
    ground, a dashed-square icon 24px `--tx2` centred), then "From scratch" (title font 14/500) and "A blank 16:9 slide in the house
    fonts: no logo, page number or theme shapes. A theme can be chosen later, from its panel." (12.5 `--tx1`, may wrap).
  - Foot: a status line at the left (12.5 `--tx2`: "Nothing is chosen yet." / "DTC House is chosen."), Cancel (`.tb`) and
    "Create the slide" (`.tb.pz-go`, disabled and faded until a card is chosen). A double click on a card creates at once.
- **Design themes** (`Theme-list`, today's `#th-win`, `thOpen`): keep the window; each row gains the theme's **Main canvas as a
  96×54 live thumbnail** (corner 6px, 1px `--line` outline) where the colour dot stood; name (title font 14/500), line (12.5 `--tx1`:
  "Default · 3 presentations wear it", "Made 2 December · not used yet"); at the right the star (default; on = filled in
  `--brand-strong`), Rename (pencil), Duplicate, Remove, 32px icon buttons. The default row on `--panel-2` with an accent edge;
  the mock also adds a "Default" chip **and** the filled star, which crowds the row ("…presentations w…" cut): one of the two (the
  star) is enough. Foot: "New theme" (`.tb.pz-go` with a plus) and "A new theme starts in the Madav house look." (12.5 `--tx1`).

## 10. Motion (the house: one ease, two speeds; no lift, no glow)

- Under the pointer: ground/edge/ink change in **120ms** `var(--ease)`.
- The panel: opens 200ms (opacity 0→1 and 12px from the right), closes the same way back; when the chosen thing changes, its content
  cross-fades in 120ms (never a jump in height: the head stays, the body swaps).
- Folding sections: 200ms height and chevron turn. Menus and galleries: fade in with a 4px drop in 140ms (the app's `rb-in` keyframes in `shell.css`; keep them when the ribbon goes).
- The slide re-centres in 200ms when the panel or strip changes the room; zoom steps animate the scale in 200ms.
- The selection outline and handles appear at once (it is feedback, not decoration); the measure tip fades in 72ms (`.pl-tip`).
- `prefers-reduced-motion:reduce`: none of it.

## 11. Dark face and narrow windows (not drawn in the mock)

- Dark face: the same tokens' dark values (canvas rgb(23,21,18), panel rgb(32,31,28), lines and inks as in section 2); the
  slide keeps its own colours; rulers' figures `--tx2`; the grid follows the slide's ground, not the app's face. Look at every screen
  in both faces before publishing (CLAUDE.md).
- Below about 1180px the panel floats over the canvas's right (the canvas does not shrink under it); below 900px the strip folds into
  a "Canvases" button in the top line; on a phone the panel is a sheet from below and the insert bar scrolls sideways (5 chips in
  view), as the studio frame does (`.wg-dock` sheet, `.st-tools` at the bottom).

## 12. Where the mock's panel text looked cramped, and how to set it well

Measured on the renders (Chrome, Source Serif 4 / Madav Display as carried). The owner: "in the create screen on the right tab, the
text sometimes looks a little not so great".

1. **Labels wrap in the 96px label column.** "Titles and figures" (105px) and "Small coloured text" (117px) break onto two lines
   in every Look panel (`Main`, `Look-full`, `Theme-new`, `Theme-list`, `Colours`), so the colour rows look uneven. Every other label in
   the mock is ≤ 93px ("Column widths"), then 88 ("Control height"), 85 ("Text direction"), 84 ("Transparency", "Small corners").
   **Fix: a 120px label column** (fits every label the mock uses; the longest is 117px), and a **380px panel** so the field column stays
   at the mock's ~214px (380 − 2 border − 32 padding − 120 − 12).
2. **Ragged two-up grids.** Text sizes (Main, Theme-new) and every "Size and position" put two fields per line with `auto`-width
   labels, so the fields start at different places (Title 1121px, Heading 1144px, Small 1127px; X 1101px, Width 1130px; Y 1270px,
   Height 1303px). **Fix:** text sizes one per row; position and size as `Position | X… Y…` and `Size | W… H… [lock]` with the
   letter inside the field (section 5).
3. **The head's where line is cut** ("DTC House · Cover, Main and Closing s…", "On the slide "Charged back by month" ·…").
   **Fix:** shorter words ("Cover, Main and Closing share it"; "On "Charged back by month" · live") and up to two lines.
4. **Values cut inside fields**: "Charged back by month, 2026 (€M)" (230px in 192), "Questions and ideas are we…" (225 in 192),
   "[contact@yourcompany.co…" (194 in 192), "Ground.png", "hub-monterrey.jpg". **Fix:** sentence fields grow to two or three lines;
   file names cut with "…" and whole on hover; the 380px panel.
5. **Switch words wrap beside their switch**: "Behind the theme's drawing" (187px in 182: two lines, `P-shape`, `Right-click`);
   "Every new slide wears it", "Show the page number", "In the list of slides", "Always the last slide" fill their column to the
   pixel. **Fix:** switch rows full width, words left, switch right.
6. **Rows with an empty label**: "Show the page number", "Keep its shape", "Crop on the slide", "Upload a cover/closing", "In the
   list of slides", "Always the last slide", "Behind the theme's drawing" hang in the field column under nothing: the eye reads them
   as misaligned. **Fix:** every row has a label, or is a full-width switch row.
7. **Stacked labels mixed with side labels**: "Fit text", "Text direction" (`P-shape`), "Made" (Cover, Closing), "Fit" (Look's
   Ground), "Headings"/"Text" (Typefaces in Main, Theme-new) put the label above the control while every other row puts it beside.
   **Fix:** always beside; shorter choice words so the row of buttons fits the field column.
8. **A number field with distant buttons**: Size = an 84px field, then two text-size buttons pushed to the far right, a hole between.
   **Fix:** the steppers inside the field (`.pl-steps`) and, if the two "smaller/larger" buttons stay, right after the field (gap 4px).
9. **Wide empty number fields**: two-digit values in 234px fields with "pt" at the far end (`Look-full` Text sizes, tiles). **Fix:**
   96px number fields, left in the column.
10. **Thin labels**: 12.5px Source Serif at 400 in `text-2` reads faint beside 14px values. **Fix:** labels at 500 (the design
    system's own field label weight), values at 400.
11. **Too many sizes in a row**: 14px values, 12.5px labels and units, 12px seg words, 13px fields in today's app. **Fix:** the three
    sizes of section 5 only (14, 12.5 and the seg's 12 as the app's controls have it), tabular figures in every number field.
12. **Tiny chart-form glyphs** (six 16px line icons in 32px chips) are hard to tell apart. **Fix:** the app's chart drawings.
13. **The rulers' last figure wraps** ("1" over "0") and the 12.5px figures crowd a 16px ruler. **Fix:** 10px figures, no wrap.
14. **The theme list's line is cut** ("Default · 3 presentations w…") by a chip, a filled star and four icon buttons. **Fix:** no
    "Default" chip beside the filled star; the row's buttons show under the pointer only (always on touch).
15. **Lucide names as tooltips** in the galleries ("squircle", "move-up-right"). **Fix:** words.

The panel grid, in one place: 16px inset · label 120px · gap 12px · field 1fr (≈214px) · end button 32px · rows 32px with 8px
between · 12px under a section head · sections 16px padding with a hairline between · labels 12.5/500 `--tx1` · values 14/400 `--tx`
· units and notes 12.5/400 `--tx2` · section heads `--font-title` 14/500.

## 13. Where the mock and the owner's rules differ (to settle, recommendation first)

1. **Insert bar look**: the mock's plain glyph buttons vs. the owner's later choice of the component-kinds chips. Build the chips
   (section 4.6).
2. **Colour rows show a hex code** in the Look panel ("#3DCD58", "Dark ground · #0A2F24") while item z says "a colour is its circle
   alone… no codes beside a colour". Recommend: circle + the colour's **name** (as the mock's other panels do: "Titles and figures",
   "Quiet text", "Brand at 45%"), the code only inside the Colours window.
3. **The Colours window**: build none; open the existing one (item z, the owner's "standard window").
4. **Typefaces in the Look** (Headings: Madav Display, Text: Source Serif 4, dropdowns): item u deleted a theme's own fonts on the
   same day, while item cc's "one shared look" names "a heading and a body typeface". Recommend: show the two house fonts as facts
   (read-only rows with "Carried inside the page, so every device shows them.") unless the planners decide the theme may choose a
   carried font; per-object Family dropdowns (Title, Text box) stay as the mock draws them.
5. **Logo box panel**: the owner chose "upload only"; the mock adds Fit (Fit | Fill), Size and position and Arrange. Recommend: the
   Logo section holds only the file (tile or empty drop card) and its note; Size and position and Arrange stay, as for every object on
   a canvas; drop the Fit row (the logo always fits its box).
6. **Cover/Closing "Design from scratch | Upload" appears twice** (a floating switch over the canvas and "Made" in the panel).
   Recommend: keep the floating switch over the canvas (always visible) and in the panel only "Upload a cover" with its note.
7. **"Comment"** in the right-click menu: the app has no comments; leave it out.
8. **Tick boxes** (Header row, Banded rows) must be switches (CLAUDE.md).
9. **Fields**: the mock's field is the design system's (`--panel` ground, `var(--shadow)`, 14px); the app's Settings fields are
   `--bg` ground, `--line-firm` edge, no shadow, 13px. Recommend the app's field look with 14px values (one field look across the
   app's windows and this panel).
10. **Segmented rows**: the mock's (white chip on a tint) vs the app's `.co-seg` (lit in the brand). Recommend `.co-seg` (the app's
    "chosen one lit" rule and the look the owner approved in Settings and the kinds row).
11. **Top line icon buttons**: the mock's unboxed glyphs vs the app bar's boxed `.ib`. Recommend `.ib` so the editor reads as the
    app's own; the panel toggle in both is boxed with an accent edge.
12. **Transition as a dropdown** (Slide, Closing panels): the app has a gallery of 28 drawn transitions (`transOpen`, `#pz-trans`).
    Recommend the field shows the current transition and opens that gallery; Speed stays in the panel.
13. **Background** (Slide panel): the app's show has fourteen grounds plus one's own (`GROUNDS`, This slide's pane). Recommend the
    colour row opens the Colours window with the fourteen grounds as its "theme's colours" row, or a swatch row under the field.
14. **"Lit" on a chart** is a free-text field in the mock ("July, August, September"): a chooser of months (the months' list), not
    typing.
15. **The format ribbon**: the computed task says it is deleted; the owner's last word keeps it on dashboards, My dashboard and the
    studio frame until dashboards are reworked. Either way **the panel must not depend on `ribbon.js` or `.rb-*` styles**; its data
    (`SHAPES`, `ICONS`, `ICON_NAMES`, `IC`) should move to a shared place the panel and the ribbon both read.
16. **Ask Madav's mark**: the mock shows the Madav M picture; the app has no M file and the house book forbids redrawing it. Use the
    app's assistant sparkle.

## 14. Today's app parts the new screen must reuse (not new controls)

| Need | App part (file) | Notes |
|---|---|---|
| Control height | `--ctl-h` (`shell.css`: `var(--ctl)` 32, `var(--ctl-touch)` 36 on touch and ≤760px) | every field, button, seg |
| Outlined button | `.tb` (`shell.css`; `.btn` in `portal.css` inside a view) | 12–12.5px, padding `0 14px`, corner 9 |
| Primary button | `.tb.pz-go` | the lit brand gradient |
| Icon button (bar) | `.ib`, `.ib.on` (`shell.css`) | 34px boxed |
| Small icon button in a window head | `.cw-ib` (Colours window) | `--ctl-h` square, corner 9, tint under the pointer |
| Row with its name beside | `.co-row` + `.co-rl` (`shell.css`, "Settings > Your company: the theme") | label column set to 120px in the panel |
| Short choice | `.co-seg` (`shell.css`) | the chosen one lit in the brand |
| Slider | `.co-sl` (`shell.css`) | 4px track, 16px thumb |
| Number steppers | `.pl-num`, `.pl-steps`, `.pl-stb` (`shell.css`; `plStep`, `plTry` in `shell.js`) | item b |
| Give-back arrow on a changed value | `.pl-mk` | rotates under the pointer |
| Switch | `input[type=checkbox]` switch (`shell.css`, and `portal.css` in views) | never a tick |
| Colour | `PORTAL.colour(input, { swatch, label })`, `.cpk-sw`; window `PORTAL.colour.open`, `dialog.cw` | item z |
| Font list | `fontPick`, `fontOpen`, `fontGroups`, `.set-font*` (`shell.js`, `shell.css`) | groups, faces, search |
| Dropdown list | the shell's own list (`soften` in `shell.js`) for every `<select>` | long lists only |
| Windows | `card()`, `.pz-card`, `.pz-back`, `.pz-top`, `.pz-foot` (`shell.js`, `shell.css`) | New slide, Design themes |
| Choice cards | `.sl-lay`, `.sl-lay.on` (`shell.css`) | theme cards |
| Theme list | `thOpen`, `#th-win`, `.th-*` | add the 96×54 thumbnail |
| Canvas pieces | `.pl-wrap`, `.pl-rx/.pl-ry`, `.pl-corner`, `.pl-tk`, `.pl-span`, `.pl-edge`, `.pl-slide::after` (grid), `.pl-h` (handles), `.pl-ghost`, `.pl-tip`, `.pl-blank`, `.pl-lgw` (logo), `.pz-num` (`shell.css`) | the slide plan's preview, built for items b–i |
| Right-click menu | `.pl-menu` (`shell.css`; `plStage` contextmenu in `shell.js`) | shadow to `--shadow-float` |
| Insert bar chips | `.wg-form`, `.wg-kinds`, `.wg-gal .wg-kinds .wg-form`, `.wg-form .icon`, `.wg-form.on .icon` (`portal.css`) | the owner's "beautiful design" |
| Chart forms | `shape`, `chartArt`, `.wg-cic` (`lib/widgets.js`, `portal.css`) | drawings in colour |
| Shapes and icons | `ribbon.SHAPES`, `ribbon.ICONS`, `ribbon.ICON_NAMES`, `ribbon.IC` (`templates/ribbon.js`) | data only, moved out |
| Cover animations | `animOf`, `transOf` (`brand.js`), `anPlay` (`present.js`), `coAnimSay`, `#co-replay-<k>`, `#co-anim-<k>` (`shell.js`) | the step list and Replay |
| Uploads | `coPic` (cover/closing a presentation program, logos SVG/PNG/JPEG ≤3 MB), `lgTake`, `gpTake` (ground picture ≤5 MB) | file rules and words |
| Transitions, grounds | `transOpen`, `TR`, `GROUNDS` (`present.js`) | Slide and Closing panels |
| Assistant icon | `#portal-assist` icon (`shell.js`) | Ask Madav |
| Guides while dragging | `guides` (`lib/widgets.js`), `.wg-guide` (`portal.css`) | one guide look |

Not to be built again: a second colour picker, a second font list, a second switch, a second menu, a second segmented control.
