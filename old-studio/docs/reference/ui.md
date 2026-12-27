# Look and controls: premium builds, the house theme, Settings, sizes and shapes: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/ui.md`.

## Mandatory for every build: modern, polished, premium

The owner: "Everything we build has to be the latest and very modern, very polished, exclusive, and have a premium feel. This is
mandatory for every build." And, on a plain form of dropdowns: "This is very, very boring. We are creating more modern dashboards.
Give it like a spreadsheet program does it, with icons. Make it very smooth. Don't build things that are very, very boring."

So, before anything is shown to the owner:
- **A short choice is never a dropdown.** Two to six options are a row of buttons with icons or a few words, the chosen one lit
  (the house's one rail, `.seg` and `.seg-b`, since observation 392; the KPI engine's `seg` in `lib/widgets/` draws it too), as on a
  spreadsheet's ribbon. A dropdown is only for a long list (a measure, a dimension).
- **Icons, not words alone**, wherever an icon says it (alignment, width, height, stacked or side by side, a chart's form). **Except
  Arrange in the editing screen's panel**, which is words in a grid (the owner, observation 46: "It's difficult to understand icon";
  round step R3): Order, Align, Distribute, Group.
- **A panel of the editing screen is cards with visual pickers** (the owner's observation 56 and the mock's "A · Cards with visual
  pickers", round step R3): see "A panel is data" under "The editing screen".
- **Dark and light are one look** (step N1, the owner's observation 76): a slide drawn small follows the mode (`mini` in `canvas/`:
  on the dark face's raised ground in dark mode, its colours by `reface` and the contrast rule; `o.own` keeps a theme's own look where a
  theme is chosen by its drawing; a file and a presentation file keep the theme's colours); page titles in the text colour, figures and
  links in the brand's; the change of mode is soft (`data-mode-shift`, the blocks "a soft change of mode" in `shell.css` and
  `styles/portal.css`). A new small drawing of a slide goes through `PORTAL.canvas.mini` and gets this without any work.
- **Smooth**: a change of state moves (a soft transition, a lift or a glow in the brand colour where the theme has them), never jumps; no motion with reduced motion.
- **Well aligned and roomy**: shared lines, groups with a heading, no stray hint lines that push fields apart, no empty halves.
- **Look at it before publishing** (a screenshot, light and dark) and ask: would this pass as a premium product of today? If it reads
  as a plain form, a default browser control or a wall of text, it is not finished.
- **A divider is the app's one divider** (step N6; the owner's observations 80 and 87, the mock's sections 8 and 14): `PORTAL.divider(o)`
  in `shell/` (`{ name, side: "before" | "after", now(), min, max, away, apply(w, away), label }` -> `{ el, width(), set(w, away),
  reset() }`; its look the block "one divider" of `shell.css`, taken into a view's shadow root as it is made). A thin line that shows its
  grip and "Drag · double click: default" under the pointer and turns the app's accent while dragged; a touch drag works; the arrows move
  it 16 pixels (Shift 64), Home and End to its least and most (Home puts away a side that may be put away), Enter or a double click gives
  the default; no motion with reduced motion. **Nothing set is today's look exactly** (the default is the place's own layout); what is
  dragged is kept on this device under its name (`portal.dividers`, a name of `LOCAL`). It owes nothing to slides or KPIs: the editing
  screen's strip and panel and the Add a KPI window use it; **a new divider goes through it, never a line of its own.**
This is in addition to "do not change a design unless asked": it is about how new things are built.

## The theme
- **Every new screen in the house theme, with the app's own objects (observation 294, 16 December 2026)**: the owner: "Remember, every new
  screen design change has to be aligned with the Madhouse theme design. Don't reinvent new objects and different tile shapes. I'm very
  particular about this." Every new screen, window, panel and control is made of the app's existing components (`PORTAL.panel`,
  `PORTAL.chooser`, `PORTAL.cards`, the right pane, the house's cards, tiles, chips, buttons and switches) and the house theme's tokens
  (`themes/house.json`: sizes, corners, shadows, type, colours); no new kind of object, tile shape or style of its own. A mock shown to the
  owner shows the layout and the behaviour; the build takes its look from the house theme, never from a mock's own stylesheet; where a
  mock's object differs from the house's, the house's wins and the build document says so.

The owner (5 December 2026, `docs/history/studio-plan.md`, piece 1): one theme for the tool and its pages, the Madav house theme. **Since
9 December 2026 the app is always the Madav house theme** (item q: "Remove the classic look from the codebase and everywhere, as an
application it always stays as per Madav house theme because this will go as a product inside Madav.ai"; item v: "There should not
be any functionality to change the Madav house theme on how the overall application is displayed"). The look the portal had before
(Classic, `themes/classic.json`), a company's `"theme"` in its settings and the second company's made-up theme
are deleted from the codebase. **Since 22 December 2026 (observation 464) three values of the app are the chosen design theme's**: its
Brand colour, its Title font and its Reading font ("The theme chosen in Settings dresses the app", below); everything else of the house
theme holds as it was: the app's shapes, sizes, grounds (light and dark) and logo are Madav's, and no stylesheet writes a value of its
own. **The app's accent is the app colour** (the reader's own from Settings > Brand colour; with none chosen there, the Brand colour of
the design theme chosen in Settings; with no theme chosen, the build's, which is the house theme's accent unless a company's settings
give one: `/*@brand*/`), and each reader keeps light or dark, text size, text weight and font in Settings.

**The theme chosen in Settings dresses the app** (step TH-B, observation 464 b, 22 December 2026; decisions 5511 to 5524). The owner:
"when in settings, if the user chooses a theme as Brenvo or whatever theme, the band color, title font, and reading font are what get
applied across the application. The user can always change in settings, but this will be applied when the user chooses the theme."
The owner's choices, each binding: **"Yes, replace it"** (the theme chosen in Settings dresses the app; Standard brings Madav's colour and
fonts back; the grounds, the Madav logo in the top bar, text size and weight stay); **"App follows at once"** (a later change of the chosen
theme's Basics is followed by the app at once, unless that colour or font was set by hand in Settings; that stays until a theme is chosen
again); **"An entry in each row"** (the Font list's first entry "The theme's fonts", the Brand colour row's "As the theme"; each row shows
whether the app follows the theme or the person's own choice); **"Both: titles and text"** (the app's headings and names take the theme's
Title font, everything else its Reading font; a font chosen by hand in Settings replaces both, as before); **"Yes, keep that split"** (the
default theme is the company's, for everyone who shares the store; a colour or font set by hand in Settings is kept per browser);
**"Stay Madav until chosen again"** (nothing changes by itself: an app that had a company theme as its default when the build arrived
takes a theme's colour and fonts only when a theme is chosen in Settings after it); a dashboard set to House wears what the app wears
("Follow the app"). It replaces, for these three values only, the owner's choices of 9 December 2026 ("The application should always,
always be Madav design"), of observation 45 (a theme's brand colour acts on slides only) and observation 430's choice 1.
**How it is built.** What the default theme gives the app is one rule, `PORTAL.brand.dress(values)` (`templates/brand.js`): `{ brand,
heading, body }` read from the theme's Basics as they are kept (`basics` while its slides set their own, else its colours' brand and its
Look's two typefaces), or null while no theme dresses the app. **The mark**: a theme dresses the app only while the values in force
(`portal.company`) hold `app: 1`. `thDefault` (`templates/shell/themes.js`) writes it as a theme is chosen (Settings' dropdown, a theme's
star, the editing screen's Default switch) and takes it off the values that go to wait; nothing else writes it, so a default theme of
before the build holds none and the app stays Madav's until a theme is chosen. The theme that already is the default may be chosen again
(the dropdown, a press on its lit star): that gives it the mark, and gives the theme back after a change by hand. The mark is sent with
the company's settings (`coSend`, `coTake`; the store's strict copy keeps `app: 1` alone, `functions/api/store.js`), so a second browser
of the same company is dressed too; a backup carries it with `portal.company`; Duplicate never copies it. Standard has no values and no
mark: Madav's colour and fonts. The app's own swap of the built-in look for its copy, as that copy is opened to be changed (`thEditNew`,
`{ swap: true }`), is marked too, since the app goes on following the default theme, but lets nothing set by hand give way.
**The colour** goes the one way a Brand colour chosen in Settings goes: `PORTAL.brand.app` and the page's tokens, the shades by the
contrast rules (`colours`), so a view, a House dashboard and a downloaded file take it as they take a colour chosen by hand; the reader's
own colour (`accent` in `portal-prefs`) comes first. **The fonts** are laid by Settings' own rule (`fontsNow`, `prefCss`, `applyPrefs` in
`templates/shell/settings.js`): the theme's Title font on `--font-title`, its Reading font on `--font`, `--font-read` and `--font-tool`,
each over the house's own stack; a font chosen in Settings (`font` in `portal-prefs`) replaces both. `"default"` is nothing chosen (the
theme's two fonts while one dresses the app, else the house's); `"house"` is the house's two chosen by hand, the entry "Standard" under
"The theme's fonts" while a theme dresses the app. **A theme chosen lets what this browser set by hand give way** (`appChosen`); **a
change of the dressing theme's Basics is laid as it is kept** (`thSave` compares `dress()` before and after, `appWear`); another browser
follows as it takes the company's settings. Settings' hints say it in three languages; no sentence on screen says a theme never changes
the app. One colour through `PORTAL.colour`, one font list (`fontOpen`), never a second.

**Readable on every Brand colour** (step TH-B, 22 December 2026; decisions 5525 to 5528). Found while 464 was built: a pale brand (a
yellow) put white words on pale buttons, and a very dark brand (a navy) made figures, links and lit words vanish in the dark face,
already with a colour picked by hand in Settings. The owner: **"Mend the rule"**: "the words on a brand-coloured button are white or the
brand's dark shade, whichever reads; in the dark face a very dark brand is shown lightened until it stands out; Madav's own blue stays
as it is." One rule, the canvas's (`templates/canvas/slides.js`), with its twin in `engine/company.py` (`on_accent`, `lit`;
`tests/test_brand.py` holds the page's tokens equal to the build's on a middle, the house's, two pale and two very dark brands):
`PORTAL.canvas.onAcc(brand, deep)` is the words on a fill of the brand, the house's own (white, `onAccent`) wherever it stands 2 to 1
on the brand, so the house's accent keeps its white words, else the brand's dark shade; `PORTAL.canvas.lit(brand)` is the brand as the
dark face shows it, itself where it stands 4.5 to 1 on the dark face's lighter panel (`panel2`, the ground of its menus and windows),
else mixed with white a hundredth at a time until it does. **Three tokens stand with the brand's** (`css` in `templates/brand.js` and
`engine/company.py`, `tokens` of the canvas, so a holder that wears a design theme has them too): `--on-acc` (it left the theme's
tokens: `engine/theme.py`), `--brand-lit`, `--brand-lit-rgb`. **In the stylesheets**: every rule that wrote white on a fill of the accent
reads `--on-acc` (a gradient of the accent and the states that said white again too); the dark face's `--acc`, `--acc-weak`,
`--acc-line` and `--acc-ink` read `--brand-lit`; the few rules that wrote the light face's strong shade as ink read the face's own
`--acc-strong` (light: `--brand-strong`; dark: `--brand-strong-lit`). **Madav's own blue is unchanged to the pixel, in both faces**
(the owner: "Madav's own blue stays as it is"): `--brand-strong-lit` is a fourth token, `PORTAL.canvas.litShade(brand, strong)` (twin
`lit_shade`): the strong shade itself while the brand needs no lightening in the dark face (the house's, any bright brand), else the
lightened brand; so the house's strong marks in the dark face are the build's own shade, as before the step, and only a brand that had
to be lightened gives them its lightened colour. The words on a fill of the brand's INK (a count on the bar, a tick) are the face's
`--on-acc-ink`: white in the light face, where the ink is the dark small-text shade, and `--on-acc` in the dark face, where the ink is
the brand itself (a pale brand carried white words there). Two small rules keep what they wrote before the step: a colour window's
hovered button reads `--acc` (the brand; lightened in the dark face), a chosen slide's number `--brand-ink`. **The proof is measured
in the walk** (block "TH-B", part 10): on a pale and on a very dark brand, in both faces, every filled button, lit choice, lit tab and
count, and every link and figure, in the app and on a dashboard that wears the theme, is read as drawn with the contrast of its words
against its ground, beside the house's own on the same screens (white on the house's blue measures 2.47 to 1; the house's ink 3.89 to
4.03 in the light face, 6.67 in the dark). A table's ink and the bars that follow Basics take the dark face's brand
on a dashboard that wears a theme (`--dt-ink-d`, `--dt-bar-d`; `PORTAL.dlook.wear`); a colour chosen by hand for a tile, a figure or a
bar is that colour on both faces. A new rule that puts words on the accent writes `color:var(--on-acc)`, never white, and a new ink of
the brand reads `--acc-ink` or `--acc-strong`, never a shade of the brand itself. Not changed: a slide's own things (the canvas's
`--cv-on`).

**The theme is one file of values, never code** (`themes/house.json`; `engine/theme.py`; `themes/README.md`): the colours of both
faces, the title font (Madav Display) and the reading font (Source Serif 4) with the files it carries (`themes/fonts/`), text
sizes and weights, corners, control height, shadows and motion, and the house's own slides (`slides`: its Cover, Main and Closing as a
design theme's three canvases, in its tokens only; see "The canvas"). A company that gives no brand colour wears its accent.

- **Every icon centred in its tile, across the app (observation 298, 16 December 2026)**: the owner: "Remember, in any such small tiles
  across the application, the icon should be centered and middle-aligned to make it look professional. All of this has to follow the Madav
  house theme design." In every small tile, key, chip, icon button and badge of the app the icon sits exactly centred horizontally and
  vertically, through the house's own components and tokens (the cause fixed in the component, never by nudging one icon); a walkthrough
  check measures every icon's centre against its tile's on the app's main screens (within 0.5 px).
- **On the ink (step BG1, 18 December 2026)**: the owner chose "Redraw Blocks, in BG1" (its ink 0.56 px right and 1.13 px high while its
  box was centred). So the check measures a drawing's ink (its paths' own box, placed by its viewBox), not its box, and names the rail's
  tool; a drawing whose ink is off in its 24-unit frame is moved inside it, its shapes kept: Blocks (-0.75, +1.5), Icon's star (+0.75
  down), Logo's stamp (1.9 up) and the layers drawing of Saved views and Everything on this page (1.5 down) are centred to 0.00.
- **No stylesheet writes a value of its own.** A corner, a text size, a weight, a duration, a shadow and a colour are each a step,
  **named after the value it has in the house theme, so a step's value is its name**: `var(--rd-9)`, `var(--fz-12_5)`,
  `var(--fw-600)`, `var(--du-120)`, `var(--sd-<key>)` (the shadow kept under its key in `house.json`, `shadowSteps`),
  `var(--cl-dc3b2a-120)` (a colour, its alpha in thousandths); the colour of what failed is the face's own (`var(--bad)`,
  `rgba(var(--bad-rgb),.12)`); a pill is `--rd-pill`, a round button of a bar `--rd-btn`, a control's height `--ctl-h` (the
  theme's `--ctl`, `--ctl-touch`), a font `--font` (the page's), `--font-title`, `--font-read`, `--font-tool`, `--font-code`.
  **Write a new rule with plain values as the house theme has them, then run `python3 tools/tokens.py`**, which turns them into
  steps (`--check` fails when a stylesheet writes a value; `tests/test_theme.py` runs it and checks that every step is the value
  it is named after). The house theme lifts nothing under the pointer: no rule moves a thing up on hover. A face's tokens (`--bg`,
  `--panel`, `--tx`, `--line`, `--s2`, `--warn`, `--bad`, `--shadow`...) are given by the theme at `/*@theme*/`, after
  `/*@brand*/`: a stylesheet does not define them. (The steps were named after Classic's values until 9 December; they were
  re-based on the house theme with every page's look measured the same before and after.)
- **The build hands the theme to the page twice**, as it hands the company: the tokens at the head of every stylesheet (inside
  `@supports (--theme:1){ ... }`) and `PORTAL.theme` for the scripts (the house theme's values, its fonts marked `carried`, and
  `slide`, the further font the page carries: Poppins, a reader's choice in Settings). **No stylesheet and no script names the
  theme, and a script reads a font, a face's colour or a control's height from `PORTAL.theme` or from the page's tokens**, never
  types one.
- **Settings' font choice**: the standard is the theme's reading font; beside it Poppins and Segoe UI and the device's fonts (see
  "Settings' Font is a dropdown"). A choice sets text and headings, for this reader alone.
- **The tests build every company under the house theme**: a check reads a control's height, a font or a size from the page
  (`--ctl`, `PORTAL.theme`), never types it.
- **The house theme's values are the yardstick's (step HT2, 13 December 2026, observation 106: "The entire application should align
  with [the Madav house] theme design principles. Wherever it is not aligned, it has to be realigned"; `docs/house-audit.md`,
  section 3; `docs/reference/house-principles.md`).** In `themes/house.json`: a finger's reach on a touch screen is 44
  (`control.touch`, `--ctl-touch`; it was 36: at phone width or by touch every control of one height is 44); a list and menu row
  has a height of its own, 28 (`control.row`, `--ctl-row`); the weights are three, regular 400, medium 500, semibold 600 (300 and
  640 are no longer the house's; a reader's own text weight in Settings stays, an exception the owner granted); the gaps come from
  one scale, named `space` (xs 4, s 8, m 12, l 16, xl 24, xxl 32), handed to the page as `--sp-4` to `--sp-32`; the shadows are a
  box at rest (`shadow`), a floating thing (`shadowFloat`) and the focus ring (`shadowFocus`, `--shadow-focus`); the fourth part
  colour stays violet (light rgb(130,80,223), dark rgb(163,113,247)), for the charts' sake: `--s4` is only a chart's default
  series, and the owner's exception keeps charts as they are, so the yardstick's amber is not taken. Each value lives there alone and reaches the page as a token at
  the head of the stylesheets and in `PORTAL.theme`; a check reads it from the page. Stylesheets start reading the new tokens in
  the steps after HT2 (`docs/house-audit.md`, section 5).
- **Four text sizes and three weights (step HT3, 13 December 2026, observation 106; `docs/history/house-audit.md`, section 5)**: the
  text of the app's own screens is in the theme's four sizes, title 30, heading 16, text 14, small 12.5 (each times the reader's
  text size), and its three weights, 400, 500, 600. `tools/tokens.py` snaps every size a stylesheet writes to the nearest of the
  four and every weight to the nearest of the three (a tie goes up), so `--check` refuses any other; a rule is written with plain
  values and the tool run afterwards. A control's own text (a button, a field, a dropdown, `.btn`, `.tb`) is 14, the text size
  (the owner's ruling: "Madav's sizes, keep my controls"). A window's title is 16, medium (500), in the text colour, one rule
  (`.pz-card h2` in `templates/shell.css`, which the Colours, icon, chooser and Help windows take). What the app does not design keeps
  its sizes and weights, as a stretch of a stylesheet between the comments `@sizes kept: <why>` and `@sizes kept end`: a slide's
  content (a canvas, the editing screen's stage, the legal line of a shown slide) and a chart's own drawing (the owner's exception; a chart's tile,
  head and legend follow the book). Nor does it touch a reader's own text size and weight in Settings, or what a user or a design
  theme sets on a slide or a tile. Where a size no longer fits, the fix is in its one place, never a size of its own. A short room cuts a name with … and shows it whole on hover (the
  home's team in one row; the editing screen's theme name on its top line at phone width).
- **Two corners and two shadows (step HT4, 13 December 2026, observation 106; `docs/history/house-audit.md`, section 5)**: the app's
  own screens have two corners, 9 for every box and button (a window, a menu, a card, a field, a button) and 6 for the small things
  inside them (a chip, a menu row, a tick, a tone cell, a numbered badge). `tools/tokens.py` snaps every corner a stylesheet writes
  to the nearest of the two (a tie goes up), so `--check` refuses any other. A circle (50%) stays only where the yardstick has one
  (a face, a status dot, a round arrow, a colour picker's knob) and where the owner's exception says so (a colour as its circle); a
  numbered badge or an icon's disc is 6. The switch is the one pill: `corners.switch` in `themes/house.json` (`--rd-switch`), on
  the tick box drawn as a switch and the show's switch. The ends of a control stay `--rd-pill` (9 in the house theme), because a
  design theme may round them on a slide. Shadows: a box rests with the resting shadow (`--shadow`); only floating things (menus,
  dialogs, toasts, tips, a tile being dragged) cast the floating one (`--shadow-float`); the editing screen's insert bar, its panel
  and the format ribbon rest. `tools/tokens.py` reads a shadow layer by layer: a ring or a hard edge stays (a focus ring, the
  chosen thing's accent edge, a hairline); a sheen (an inset light or shade with an offset or a blur) and a glow go; a lift becomes
  the resting shadow, or the floating one when it is large (a blur of 16 or more, an offset of 8 or more). So no sheen on table
  cells, a row of buttons or a main button. `shadowSteps` keeps only the shadows still asked for. Left as they are: slides and what
  a design theme or a user sets; a chart's own drawing, its 3D, its lift and its sheen (the owner's exception), though not its tile;
  a reader's choices in Settings. Such a stretch of a stylesheet stands between `@sizes kept` comments, which keep its corners and
  shadows as well as its sizes. Counts and pictures: `docs/history/house-audit/ht4/` (deleted in step CL1, in git history at d5fbc6c1).
- **Gaps from one scale and two durations (step HT5, 13 December 2026, observation 106; `docs/history/house-audit.md`, section 5)**:
  the gaps, paddings and margins of the app's own screens come from the theme's scale, `space` (4, 8, 12, 16, 24, 32), and every
  movement takes one of the theme's two durations, 120 ms (`motion.fast`) or 200 ms (`motion.normal`), with the one ease
  (`--ease`). `tools/tokens.py` snaps every px length a stylesheet writes for a gap, a padding or a margin to the nearest step (a tie
  goes up; under 2 is no gap, 0) and writes it as `var(--sp-<n>)` (a pull back as `calc(-1*var(--sp-<n>))`), so `--check` refuses any
  other. Left as written: more than 32 (the room kept for a thing of its own size, an icon or a bar), a negative margin of 2 or less (a
  line laid over its neighbour's: tiles sharing their lines), a length in em or %. Every duration of a transition or of an animation
  that runs once is snapped to the nearer of the two (a tie goes up) and its curve becomes `var(--ease)` (a layer with no curve takes
  it too; linear and steps stay); a delay keeps its time. Only work in progress moves by itself: an animation that repeats (a
  spinner, the dots of an answer coming, the emblem) keeps its period. Reduced motion stops it all: the theme sets `--du-120` and
  `--du-200` to almost nothing (`engine/theme.py`; not zero, so the end of a move still comes), beside the rules that already say
  `transition:none` or `animation:none`. A snap that makes a word or a control no longer fit is fixed in its one place with the scale,
  never with a value of its own: a row of buttons' inner buttons are as high as the row less its insets
  (`calc(var(--ctl-h) - 2*var(--sp-4) - 2px)`), a field's room for the give-back arrow is the arrow and a step
  (`calc(var(--sp-24) + var(--sp-4))`), the editing screen's panel cards and the Add a KPI window at phone width give their fields
  the width they had, and the insert bar's tools stand side by side with no gap, so every one shows at 1440 px in each language. Left as they are: slides and what a design theme or a user sets (a canvas, in `shell.css` as in
  `styles/portal.css`, stands between `@sizes kept` comments, which keep its gaps and motion too); a chart's drawing and its motion
  (the owner's exception); the show's transitions, a value that reads `--pz-dur` (a slide's own motion, with the seconds the reader
  chose); a reader's choices in Settings. Counts and pictures: `docs/history/house-audit/ht5/` (deleted in step CL1, in git history at d5fbc6c1).
  A pull back that lays a handle, a knob or a small button on its point (half its own size, or its size and a gap) is a size, not a
  gap (found by the full walk after the gap, 13 December 2026): it is written from the thing's own size, `--hs` (`calc(-.5*var(--hs))`),
  so the snap leaves it; snapped, the editing screen's handles and a table's fill handle and sort button stood off their points.
- **One control height (step HT6, 13 December 2026, observation 106; `docs/history/house-audit.md`, section 5)**: every button,
  field, dropdown and tab of the app's own screens is one height, the theme's control height, `--ctl-h` (`control.height`, 32; at
  phone width or by touch `control.touch`, 44), the bar's buttons included (they were 34 by a rule of their own). Every list row and
  menu row is the row height, `--row-h` (`control.row`, 28; by touch a finger's reach, 44); a menu's own format (its icon, label,
  note and corner) is step HT7's. In a row of controls everything pressed stands at the control height: a row of buttons (a `seg`)
  is `--ctl-h` and a button inside it the row less its insets (`calc(var(--ctl-h) - 2*var(--sp-4) - 2px)`, or `100%`); a field's
  box is `--ctl-h` and its input fills it. The two tokens are set once, in the "one control everywhere" blocks of
  `templates/shell.css` (`:root`) and `templates/styles/portal.css` (`:host`); a screen writes no height of its own for a control.
  `tools/tokens.py` keeps it so: in a rule whose every selector ends at a button, a field, a dropdown, `.btn`, `.tb` or `.ib`, a
  height or min-height of 24 to 44 px becomes `var(--ctl-h)`, so `--check` refuses one; a row's and an inner button's height are
  written with their token by hand. A height that makes a word or a control no longer fit is fixed in its one place with the
  tokens, never a value of its own: at phone width the bar's buttons are 44 high and a step narrower
  (`calc(var(--ctl-h) - var(--sp-4))`, 4 apart), so a page's tools keep the rows they had; the editing screen's zoom figure stands
  at the control height between its two buttons. Left with their own heights: icons, pictures, faces and badges; a chart's drawing
  and a table's cells; a slide's content and what a design theme or a user sets (a canvas, its handles and the rulers' corner);
  the owner's exceptions (a short choice as a row of buttons with icons, in the house shape; less and more on a figure; a colour as
  its circle); Settings' rows (each holds a control); the switch. Counts and pictures: `docs/history/house-audit/ht6/` (deleted in step CL1, in git history at d5fbc6c1).
- **One menu (step HT7, 13 December 2026, observation 106; `docs/history/house-audit.md`, section 5; house rule 8)**: every menu,
  dropdown and list of the app's own screens is one format: rows of one line each, an icon where one says it, the label (its
  explanation in the row's title, on hover), and at the right a note or a key, the tick on the chosen one, a switch or a submenu's
  arrow; a row that deletes in the bad colour; one corner (the box 9, a row 6), one row height (`--row-h`), one text size (14, a
  note 12.5), the floating shadow. One shared rule makes it: the box takes `.mn` and each row `.mn-r` (its parts: an svg or `.mn-i`
  the icon, a swatch or a spacer included; a span, `b` or `.mn-l` the label; `small`, `em`, `kbd` or `.mn-n` the note or key;
  `.mn-on` the chosen row and its tick; `.mn-sub` a submenu's arrow; `.mn-bad` a row that deletes; `.mn-h` a heading; `hr` a
  divider). The block "one menu" stands word for word in `templates/shell.css` and `templates/styles/portal.css` (a menu in a
  view's root reads the second; `tests/test_menu.py` holds the two alike). A row's parts are written with `:where()`, so a family's
  own size of a swatch, written after the block, still holds. A family's own rule keeps only where its box stands, how wide it is
  and how it comes in; a new menu takes the two classes and has the format without any work. The families: Settings and its lists
  (Font, Language, Design themes), Download, the Templates screen's menu and the soft dropdown
  (`templates/shell/`, whose list now takes the classes instead of writing its own style); a document's, a folder's, New and the
  hero's menus (`templates/views/home.js`); a tile's menu, Put on a slide and a tile's head lists (`views/lib/widgets/`); a
  filter's list and Add a filter (`views/lib/kpihost.js`, the figure a note at the right); a tile's menu on a page of tiles
  (`templates/sorter.js`); the editing screen's right-click menu and its lists of words (`.ed-tol`, `templates/editor/`).
  Nothing a menu does changed: the same rows, order, actions and keys. Left as they are: the format ribbon's own pickers that are
  galleries (the editing screen's galleries, a tile's chart forms, icons, colours), slides, charts, and the owner's exceptions.
  Pictures and counts: `docs/history/house-audit/ht7/` (deleted in step CL1, in git history at d5fbc6c1).
- **A divider of a menu stands between two lines (24 December 2026, a reviewer's press of the sheet's right click)**: never beside another, first or last; `PORTAL.menu.box` leaves such a one out for every menu, so a place
  hands in its groups and never counts them (`tools/check-menu.mjs`). A line's `fn(event, line, at)` is told where its menu stood, for one that opens the next in its place.
- **Under the pointer, the tint (step HT8, 13 December 2026, observation 106; `docs/history/house-audit.md`, section 5; the house's
  manners: "Under the pointer a thing takes the accent's tint, and so does a press. Nothing lifts, glows or moves. The chosen thing
  takes the accent edge")**: under the pointer and when pressed, a thing of the app's own screens takes the accent's tint,
  `--accent-tint` (the yardstick's name; set once beside `--acc-weak` in `templates/shell.css` `:root` and `templates/styles/portal.css`
  `:host`, the same value), and nothing else: nothing lifts, glows, grows, moves, slides or gains a shadow (no `transform`,
  `translate`, `scale`, `rotate`, `filter` or `box-shadow` in a hover or press rule), and no accent edge, which is the chosen
  thing's alone (`.on`, `.open`, `[aria-expanded="true"]` and the like keep theirs, as does focus with its ring). A main button keeps
  its own fill under the pointer (`.btn.pri`, `.src-b.pri`); a disabled button does not answer; the home's hero (the page-wide band)
  takes no tint; a colour's circle and a slider's knob keep their colour and do not grow; a tip comes in by its opacity alone; a
  pager's arrows take the tint and do not lift (the owner's ruling; they no longer fill with the full accent); a table's row takes
  the tint, and its green edge is the chosen row's alone. The band's pencils, the stage's table add and sort buttons, a tile's resize handle and a
  page's go link take the tint too (no longer the full accent). The menus' one rule (HT7) takes the same token. `tools/tokens.py` keeps it
  so: in a rule whose every selector is under the pointer or pressed, it drops a move, a growth, a glow and a shadow, and `--check`
  refuses what is left (such a value in a rule that also names a thing not under the pointer, and an accent border or outline under
  the pointer). Left exactly as they are, each between `@sizes kept` comments: a chart's own drawing (a part lifts or brightens under
  the pointer, its sheen, its 3D: the owner's exception; a treemap's cell, a line's dot, a column, a bar, a box, a slice), a slide's
  content and the show (a thing of a slide that leads somewhere, the editing screen's stage: a slide's object's hover outline and its
  handles), what a design theme or a user sets, and the owner's other exceptions. Counts and pictures: `docs/history/house-audit/ht8/` (deleted in step CL1, in git history at d5fbc6c1).
- **A tile's hover lights its border, not its whole ground (step TH1, observation 303, 16 December 2026)**: the owner, with a screenshot
  of a made dashboard's big chart tile washed in the app colour under the pointer: "Whenever the mouse is over some tile, the tile
  background becomes the brand color. Sometimes, if the tile is big, it looks odd. Instead of making the entire background the brand
  color, can you just highlight the border of the tile with a glow of the background color, instead of the entire tile?" Then widened:
  "across the application, not just in the dashboard". So every tile and card of the app that answers the pointer keeps its own ground
  under it; its edge takes the app colour (`--acc`) and the house's focus ring is its glow: `border-color:var(--acc);
  box-shadow:var(--shadow),var(--shadow-focus)` (the resting shadow and 3 px of the app colour at 22%; no new value), the same on
  dashboards and slides, big and small, light and dark; with reduced motion no transition. The tiles: a dashboard's tile (a page's own,
  a made dashboard's, a table's or a block's, a slide's live chart: `.wg`, `.wg-far`), the home's cards (`.door`, `.doc`), a house card
  (`.cd`) that is a link or a button, a presentation's slide tiles (`.so-tile`, the add tile's
  drawing, the side list's thumbnails `.dk-thumb`), the Templates screen (`.tp-tile`, `.tp-start`, `.tp-th`), the galleries' and windows'
  cards (the chooser's `.cz-c` but its chips, the chart forms `.wg-form`, the panel's tiles `.pn-tile`, a table's looks `.ed-tsc`), the
  sources' and the right panels' cards (`.src-row`, `.dn-opt`, `.at-row`, `.ac-row`, `.sh-row`; a late action keeps its red edge and takes
  the ring), the Help's cards (`.hm-card`, `.hm-way`). One block, "one hover for every tile", word for word in `templates/shell.css` and
  `templates/styles/portal.css`, just before HT9's block (which stays last); its rule between `@tile hover` comments, which
  `tools/tokens.py --check` holds to that border and that ring alone (the one exception to HT8's tint). A chosen tile (`.on`: a sharp
  solid edge in the brand, often a 2 px ring), a lifted one (its deep shadow), a dragged one (faded, or an outline with a dashed ghost
  where it lands), a sizing one (a dashed outline) and a waiting one keep their own marks, so the soft ring of the hover never reads as
  chosen. Keys, chips, icon buttons, menu rows and list rows keep HT8's tint; a chart's part keeps the owner's exception. The walkthrough
  block "A tile's hover lights its border" sweeps the app's screens: no tile-sized thing changes its ground under the pointer, and every
  tile takes the edge and the ring.
- **One head and one card (step HT9, 13 December 2026, observation 106; `docs/history/house-audit.md`, section 5; house rules 1, 5,
  6 and 7)**: one page head, one section head and one card, each a shared rule in one place, so the next page gets them without any
  work. A head is `.hd` (a window's `.pz-top` is one too): its title, the line under it (`.hd-l`, the reading font at the text size,
  beside the title in `.hd-m`) and its controls at its right (`.hd-x`). The page's title is `.pg-t`: the title size (30), medium, the
  title font, the text colour (the dashboards' title, which was regular at a size that shrank to 16 on a phone; a section page's and a
  presentation's own title). A section's heading is `.sc-t`: the heading size (16), semibold, the title font ("Your documents" and a
  folder's head on the home, a KPI tile's head, tagged once where the KPI engine places a tile, `templates/views/lib/widgets/`). A
  name is `.cd-n`: the heading size, medium, the title font, on one line cut with the whole on hover (a card's and a row's name, and a
  window's title, the HT3 rule, now in this block). A card is `.cd`: one box (the panel, a hairline, the box corner, the resting
  shadow), its glyph and name, two lines `.cd-d` (the reading font at the text size, cut after two), chips, and a foot `.cd-f` at its
  bottom, so the cards of a grid stand alike; a list of things is the same card as a row (`.cd-row`). The home's documents, the
  Templates screen's cards (their description stays in the card's title, on hover, as step N7 made them compact) and the Design themes
  rows wear it. A figure that stands alone with its unit (a document's, a KPI tile's) is in the title font; its colour stays the
  brand's (the owner's exception). The reading font reads: the line under a head, descriptions, buttons, fields, chips, table cells.
  The block "one head and one card" stands last and word for word in `templates/shell.css` and `templates/styles/portal.css`
  (`tests/test_heads.py`); its layout is written with `:where()`, so a family keeps where its parts stand, and the type is the block's
  alone (the families' own sizes and weights of these titles and names are gone). Nothing a page does changed. Left as they are: the
  home's band (what the user designs there, its text size included), slides, a chart's
  drawing, what a design theme or a user sets (a tile's own font, size and weight in its panel win over the head), and the owner's
  exceptions. Pictures: `docs/history/house-audit/ht9/` (deleted in step CL1, in git history at d5fbc6c1).
- **One field (observation 400, CS1, 19 December 2026)**: the owner, with a screenshot of the home's new folder name field drawn as
  the browser's own field: "This input screen is not as per the Madhav House theme design. Fix it. This is applicable across the
  application wherever there is an input screen"; and of its tick: "why is Enter shown as a tile? ... That is supposed to be a button
  ... Follow the Madav house theme design". Every place a user types on the app's own screens (a name, a search, a number, a date, a
  note; `input` of a typed kind and `textarea`) and the right panel's fields that open a list (`.pn-in`) are the house's one field: the
  reading font (`--font-read`) at 14, `--ctl-h` high (32; 44 by touch), a text of several lines by its rows (`height:auto`, at least
  `--ctl-h`, padding 8 and 12, line height 1.5), corner 9 (`--rd-9`), a 1px border in the firm line (`--line-firm`) on the panel's ground
  (`--panel`), the text `--tx`, the hint `--tx2`; typing: the accent edge (`--acc`) with the focus ring (`--shadow-focus`), never the
  browser's outline; a field disabled or read-only is quieter (the faint line, the page's ground, `--tx2`); light and dark alike (tokens
  only). One block, "one field", word for word in `templates/shell.css` and `templates/styles/portal.css` before the head and card
  block (`tests/test_fields.py`); it is written with `:where()` and weighs nothing, so a family's rule keeps only where its field stands
  and how wide (a width, a flex, a grid place, a minimum height of a text, a code font for code, a search's magnifier), and each family's
  own field look (round ends, the page's ground, 12.5 text, a focus of its own) is deleted. A field drawn bare inside a box of its own
  keeps that, and the box is the house's field (the Templates screen's and the icon picker's search box, the Colours window's figures,
  a panel's and a window's stepper: corner 9, the firm line on the panel, the accent edge and ring while typing). A cell of a grid
  (`[data-r]`) and anything in a slide's canvas (`.cv`) are content, never this field; a name changed in place keeps its place's size
  and font (the editing screen's slide and section names, a tile's title and tab, the Sections window's rows that read as words until
  pointed at); a phone's filter sheet keeps its 16 (the phone's own look). A field's Enter is the house's main button beside it (`.tb
  .pz-go` on the app's own screens; on a page `.btn.pri`, the same look), never a tinted tile, and a field never stands inside a tile of
  its own: the home's New folder is the colour, the field and the main button "Create" on the page (`.fd-making` has no ground and no
  edge), and a folder renamed in place is the field alone, its card standing back (`.fd-naming`). The walkthrough block "CS1: one field
  of the house for every place a user types" holds it on the home, in the Download window's cover, in Actions and in the Colours window.
- **One rail (observation 392, CS1, 19 December 2026)**: the owner, with a screenshot of Add a chart's window "Bring your figures" and
  its two rows marked ("1 · Columns" "2 · Charts", "Upload a file · Paste · Type in") and one of the Bring in window (its ways as three
  icon tiles, "What to make"): "Make sure all rails across the application follow the Madhouse theme design. I don't want different
  code for different placeholders. Fix that." Chosen "Lit pill in a tray" and, for a steps row, "Same rail, keep numbers". Every row of
  two to six choices on the app's own screens (a short choice, a window's ways, a steps row, a pair of buttons or a step control that
  stand joined, a row of icon buttons that each act at once) is the house's one rail: the tray `.seg`, a 1px border in the house's line
  (`--line`) on the panel's ground (`--panel`), corner 9 (`--rd-9`), an inset of 4 (`--sp-4`), `--ctl-h` high; its buttons `.seg-b`,
  the row's height less its insets (`calc(var(--ctl-h) - 2*var(--sp-4) - 2px)`), corner 6 (`--rd-6`), the reading font at 12.5 (a
  short choice keeps the chip's small size, HT3), each its icon (where the choice has one; none invented) and its word; the chosen one
  (`.on`, `aria-checked="true"`, `aria-pressed="true"`, styled the same) filled with the app colour (`--acc`), its words and icon white
  (`--on-acc`); the others clear, the tint (`--accent-tint`) under the pointer (HT8); the focus ring (`--shadow-focus`), never the
  browser's outline; a button that acts on nothing at 40 per cent; light and dark from the tokens. A steps row keeps its numbers in the
  same look, the current step lit. One block, "one rail", word for word in `templates/shell.css` and `templates/styles/portal.css`
  (`tests/test_rails.py`): where a rail stands, how wide and how its buttons share the row are written with `:where()` and stay the
  family's own (a width, a flex, a grid of equal columns, an icon alone's square, a phone's layout); the look and a button's inner
  layout carry weight, so no generic rule for a button spreads it. Every family that drew it its own way is drawn by it and its own
  look deleted: the KPI engine's `wg-seg`, the shell's rows made of a short dropdown (`sel-seg`, `segs()`: its sheet keeps only what
  hides the dropdown and the words of a row of icons alone), the editing screen's and its panel's (`co-seg`, `pn-seg`, the units, the
  canvases, the cover's switch, the narrow window's pager), Bring your figures' and the Templates screen's (`br-seg`), Actions' and a
  review's (`ac-seg`), the Bring in window's (its ways no longer the bottom rail's tool chips), the chooser's, the Colours window's and
  the icon picker's, the show's options (`pz-o-seg`), Admin Control's filters, the Download window's Steps row and its kinds of file
  (centred in the window, observation 403: "change tiles to rail as per house design and make it centre aligned"), Settings' steppers
  and pairs (`.set-size.grp`), the default colour and Pick a colour (`cpk-two`), a data quality box's tabs
  and the Help's pictures of these rows. Not a rail and left alone: a chart's own parts (`fo-seg`, `op-seg`),
  a list of steps, the slicer's buttons with figures, a gallery of tiles, tabs, a slide's content, the canvas and the editing stage.
  The walkthrough block "CS1: one rail of the house for every row of choices" reads it from the page in light and dark.
- **Rules below that say a size, a corner, a height, a font or a shadow were written for the look before 5 December (Classic)**:
  read them with the house theme's values. "A pill", "26px high", "14px corners", "Poppins" read as "the theme's control corner",
  "the theme's control height", "the theme's tile corner", "the theme's reading font".

## Rules (continued)

- **The owner's observations of 4 December 2026 replace earlier rules below wherever they differ** (all 45, with the decisions
  taken from a mock, are in `docs/observations.md`; read it before changing the bar, a tile, a filter, the Add window or the show).
  Built so far (piece 1):
  - **No search** (the owner: "Remove search"): no glass, no "/" or Ctrl+K, no asking in words, no command list; Help and the tour
    no longer name it. Do not bring it back. (The assistant's panel of piece 9 is another thing, chosen by the owner on 7 December: see "A place for
    Madav.ai".)
  - **No template download** (the owner: "Remove template download, now that any file can be uploaded"): no `#portal-template`.
    A file with other names is matched by hand ("Match the columns yourself").
  - **The My dashboard icon shows on the front page only** (`paintMine` in `shell/`). Actions and decisions stays on every page.
  - **The animated emblem is on the front page only** (the owner: "Remove the logo from the individual KPIs page"; chosen: every
    page but the front page): not in a KPI page's head (`PORTAL.kpiHost.emblem` gives an empty, hidden place), not in a page's
    file, not in a slide's top right corner (a slide's title uses the full width). A cover's own file keeps what it draws.
  - **No text under a tile's title** (`.panel-head .cap` is not shown, on any tile of any page, and nothing on hover in its
    place). A message that stands in place of a chart stays. Do not add a caption to a tile.
  - **A legend is centred under its chart.**
  - **Every control has one height, the theme's, with 12px text** (`--ctl-h`: the house theme's 32px, where a phone or a touch screen keeps 36px).
  - **A tick box is a switch** (a track with a round knob that slides: every `input[type=checkbox]`, `.sh-tick`, `.ac-tick`;
    the blocks "observations of 4 December" at the end of `shell.css` and `styles/portal.css`). A view still makes a checkbox;
    never draw a box with a tick. **A filter's list of values has no box: the chosen row is lit with a tick at its end.**
  - **The list of slides**: a row is its name alone (no second line, in the Present and Download windows too), no line of
    instructions; **one pencil in the list's head** (`#pz-names`) turns every name into a field, and a changed name is the
    page's name everywhere (`PORTAL.shell.labels`, key `title`: list, tile, trail, the slide's title).
- **The emblem's words are white only on a dark ground of the brand** (the front page's band, the cover). On a light ground (a slide, a
  page) they keep their own colour (`--mark-title`: the brand's `title` shade, in the dark theme `titleOnDark`), with nothing behind them: the owner
  rejected the disc of the brand's deep colour that was put behind white words on slides.
- **No text or list under a page's content** (the owner: "remove these sections. It's not doing anything... remove that text at the bottom
  of every page. It's not required"): no "Downloads planned for this section" under a section's tiles, no closing line of text under the
  front page or under a dashboard. Do not add a footer note to a page.
- **Pages are wide** (the owner: "even before going into full screen, make this [Madav Studio] portal a wide page so that we get maximum space"):
  a page uses the window's width, up to 2400px (`.wrap`), not 1320px as before.
- **Text size changes the text alone** (the owner: "size increase in settings increases the entire page, not the fonts proportionally"):
  tiles, spacing and width stay; every font size of a stylesheet is written once more times `--fs` (`sized` in `shell/`, read from the
  stylesheet's own rules; no `zoom`). **A slide has its own text size, A- and A+ in the slide's bar** (also the + and - keys; the owner:
  "on a big screen the fonts look very small... in the bottom tools, give me an option to increase/decrease the font size"), kept in the
  browser (`prefs.slide`). The slide is still one screen: the text grows inside its tiles and the slide is fitted again, so on a full page
  the gain is smaller than the figure chosen. The presentation slide takes the slide's size. **What holds a text grows with it** (the owner: "the numbers and the
  circles are misaligned, so proportionally everything has to align"): a rule with a font size and a small fixed box (60px or less: a
  numbered circle, a button, a filter's field) has its box scaled too, fixed columns of a grid widen, and a box of fixed size round a
  text with its own rule says `--grow:1` (`.ps-ring`). A text inside a drawing (the map) is not scaled. After adding a page, look at its slide at the largest size.
- **The top bar is exactly as wide as the pages** (up to 2400px), and the word "Portal" is not used: the trail starts at the product's short name
  and page headers show only the page's name. Photos of people are always whole, never overlapping or cropped.
- **The top bar the same on every page (plan step U7, 14 December 2026; the owner's observation 91: "Too many top-bar icons"; asked
  which stay, "the same on a dashboard and a slide": kept the pencil, Present, Download, Saved views (with their count), Needs attention,
  Upload (a page's own data file), and at the right end Theme and Settings, "Keep both"; the rest "Into the editing screen": Add (+) is
  the insert bar's Chart, Rows or canvas a choice in the dashboard's panel; Compare, Actions and decisions and Full screen under one
  "More" (three dots) at the bar's end. "Nothing deleted.")**: the bar shows, left to right, the pencil, Present, Download, Saved views
  with its count, Upload, More, Theme and Settings, on a dashboard, a slide, a presentation's page, the home and every
  other page alike; an icon that does nothing on a page is not shown there (Saved views and Compare on a dashboard alone, Upload where the
  page has a data file of its own). **More** is the one menu (`.mn`, `.mn-r`): Compare, Actions and decisions and Full screen,
  and on the home My dashboard (the studio frame's fold was deleted with the frame by plan step D5); each row is the button it stands for (its count at the right, a
  tick when it is on), a choice it opens stands under More. More shows only when it holds something. There is **no plus** on the bar: a
  chart is added with the pencil, then the insert bar's Chart (the one Add a chart). On a phone (640 px or narrower) Download, Saved
  views and Upload fold into More, first in it. **Which icons and in what order is one pure rule**,
  `PORTAL.barplan.plan({ kind, can, narrow })` in `templates/barplan.js` (no page, no element named; checked by
  `tools/check-barplan.mjs`, run by `tests/test_barplan.py`): the bar (`paintBar` in `shell/bar.js`) says only what the page can do
  (`CAN`) and shows what the plan answers; `PORTAL.shell.bar` gives the plan, `can` and the kind as values. A new icon of the bar is a
  line of the plan, never a button shown by its own rule; add no new icon to the bar (observation 91).
- **One set of sizes and shapes on every page** (the last two blocks of `styles/portal.css`; the owner: "consistency is
  key, deviate only where unavoidable"). Tile: 14px corners, padding 16px 18px. Tile heading 16px/650 in the text colour.
  Body text 14px/1.5. Intro 15px. Note 12.5px. Label 12px/650, written as a name (never upper case). Box inside a tile, or a row you can pick: 10px
  corners. Buttons, tags, chips, bars: pills. Numbers and ticks: circles. Icons: squares with 10px corners. A new page uses
  these and adds no sizes of its own. Known exceptions: the dense evolution timeline (13px) and the two statements
  (vision 26px, finance 18px).
- **The company's look (on every page)** (written as "the company's template look" before plan step D2 deleted the slide
  template). The owner wants the dashboard and the presentation to be one experience, that of a presentation file in the company's design
  (for the test case, the owner's reference file: five example slides, 100 layouts). Decided so far: the slide areas stay the ones
  marked in `DTC_Template.pptx` (since plan step D2 they are the house Main's, the same places, and the file is no longer read by the
  build; a design theme's Main may place them otherwise); the look applies in both modes; the theme's fonts are carried inside the
  page; text is the brand's deep colour, titles and figures its strong colour,
  **the design of a page does not change: every section stays inside its tile, with border, fill and shadow** (the owner rejected
  a flat version without tiles: only font and text colours change); the dark theme stays the portal's own. The shell marks every view `data-look="brand"`; the rules are the
  `:host([data-look="brand"])` block at the end of each stylesheet. The first page is drawn once the font has loaded, so that what
  a view measures (names fitted into tiles, titles) is measured in the theme's fonts.
- **Tiles that stand side by side share their lines** (the owner on Finance: "the tiles are of different sizes... align with the lower tiles
  on the right... those three tiles have to have the same size"): parallel columns start and end on the same lines, tiles of one kind
  are one size, and a strip that belongs to the whole page starts at the left edge. Put such a page on one grid, not on two
  columns laid out separately.
- **Text uses its tile.** A text inside a tile runs the tile's full width (no `max-width` that leaves part of the tile empty: the
  owner rejected the empty right half of the Vision tile), and never runs over its tile: tiles grow to their fullest text and stay
  one height per row.
- **Nothing is written in upper case, anywhere in the app** (the owner: "I don't like all caps anywhere in the app"): no
  `text-transform:uppercase` in any stylesheet, and no name typed in capitals. Labels and small headings are written as names, first
  letter only. The only capitals left are abbreviations (KPIs, CHRs, CoE) and the emblem's own artwork.
- **Shortcuts and Help** (the owner ticked "command palette and shortcuts" and "first-visit tour and help"; `helpOpen` in `shell/`;
  the tour was deleted from the codebase by step CS1, observation 397, below). The command list went with the search the owner removed
  on 4 December ("No search" above; plan step D4 swept its last helper). Keys: "?" Help, G then H (the front page; the keys to Chargeback,
  Projects and Ops KPIs left with those pages in step CL8), T the theme; never while typing or presenting. **Help** (`.hp-card`; also in Settings, its button
  "How to"): six short topics and the keys, anywhere and while presenting; a new key goes into `KEYS` or `KEYS2`.
- **Settings is compact** (step N5; the owner's observation 77 and the mock's section 7, "thats good"; `drawPanel`, `setRow`, `setDrop` in
  `shell/`, the block "Settings, compact" at the end of `shell.css`): one house panel, one line per setting (a small icon, its name,
  its control), every control 184 px wide, the control height and the house corners, in one column on one grid (the names' column 104
  px, wider where a language's words need it, never a cut word); a hint on hover only, never a sentence under a row. In order: Text
  size, Text weight, Font (dropdown), Brand colour (the default and Pick…), Language (a dropdown of the portal's own, `#set-lang`, its
  list `#set-lang-list`), Design themes (dropdown with Manage themes…), Backup, Help (Help, Tour,
  Install), then Editor or Viewer, Activity (Recent shows the last six, and the spreadsheet download) and Earlier months (a dropdown of the snapshots) where
  they apply; "Reset all" at its foot (text size, weight, font and brand colour). **No Mode row** (the top bar's switch) and **no band
  switch** (Your front page's Band, step N8). A new setting is one `setRow` with its control at the one width; never a sentence under a row.
- **Settings has a text weight** (the owner: "an option there to increase the weight of the text, also increase and decrease"): Lighter,
  Standard, Heavier, Heaviest, on the weights both fonts really have (300, 400, 600, 700; `bump` in `shell/`), kept in the browser.
## Look and feel

These are now values of the house theme (see "The theme"): the colours, fonts and shapes below are those of the look before 5 December (Classic, deleted), taken from the owner's existing chargeback page and leadership slide; read them with the house theme's values. The rules about how charts, dropdowns and connectors behave hold under every theme.

- The brand colour (fills, borders, names on white tiles), blue `#42B4E6` (domain leaders), white text on both.
- Font stack: `"Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif`.
- Light and dark faces through CSS tokens on `:root`; every colour is a token, given by the theme. The first face follows the device.
- **Charts have depth; 3D is a choice per KPI** (the owner: "the chart looks very static and flat... give 3D and a more
  modern look and feel"; chosen: "both, chosen per KPI"). Every bar, column, slice and line on every page has a sheen, rounded ends,
  grows in and brightens under the pointer (the block "charts with depth" at the end of `styles/portal.css`; colours and
  figures unchanged; no motion in an export or with reduced motion). **A line or an area is one flowing curve** through its figures
  (`PORTAL.flow` in `lib/widgets/model.js`, its own copy in `viewer.js`): it never rises above or dips below the figures beside a point.
  A reader's KPI can instead be drawn in **3D** (`look: "3d"` in its description, "Look" in the Add window; columns, bars, pie, ring,
  columns and line, waterfall: `.wg-3d`). **3D means smooth round solids, never flat faces** (the owner rejected the first version,
  blocks with skewed faces: "I want it very smooth... one layer to another layer transition has to be clean, absolutely smooth, fluidic
  flow"): a column is a cylinder, the layers of a stacked one are one solid that meet on the curve of the upper layer's base with no gap,
  line or shadow between them, a bar is a cylinder lying down, a pie has a rim in its slices' own colours and one light across it.
  **3D works for every form that is a drawing, not only columns** (the owner: "make sure... it works for all chart types"; `SOLID` in
  `lib/widgets/`): a line is a band with thickness, an area has a wall behind it, tree-map boxes and heat cells are raised, dots and
  map bubbles are balls, a funnel, a bullet and a gauge are round bars; only a figure, a table and a text have nothing to raise.
  **A 3D chart stands on a floor plate seen from the same angle** instead of the flat axis line (the owner: "the axis lines... not
  aligning with the 3D view"), the round bases sit in its middle, and **there is no shadow under the solids** (the owner: "remove that
  shadow below the cylinders").
  **A part lifts under the pointer** (the owner: "as the user moves his mouse around different sections, that section should lift and
  come out a bit... wherever, in whichever chart, it makes sense"): a slice comes out of its pie along its own direction (each slice is a
  group `.wg-sl` with `--dx`, `--dy`; in 3D its part of the rim moves with it), and a column, a bar, a funnel row, a tree-map box, a heat
  cell and a map bubble rise a little (the block "a part lifts under the pointer" in `styles/portal.css`). A new form gets a lift too.
  **Nothing stays behind when a slice comes out** (the owner: "look at that dual feel. Fix that"): a 3D pie's light is carried by each
  slice, never drawn once over the whole. **No white line between the slices of a pie or a ring, nor between the layers of a column**
  (the owner: "remove that white border between every cut"). **A chosen slice has no dark line round it** (the owner: "it looks odd:
  black borders"): it is the slice that stays out. **A line is one smooth curve with a dot at every figure** (the owner: "not a
  sharp cut, and at every KPI, there's a dot in that line"; `.wg-pt`, on the pages, in the engine and in the viewer).
- **A dropdown is the portal's own, everywhere** (the owner: "like a Windows dropdown. It should be smooth, aligning to the design, like a
  tile... this tile has an inner layer"): closed, it is a pill with one soft edge and no second ring inside it when it has the focus; its
  list is drawn by the shell (`soften` in `shell/`, for every view's root and the shell's own windows): rounded, in the page's colours,
  the chosen one ticked, with the keyboard. The dropdown itself stays a `<select>` (its value, its change event), so a view needs nothing:
  **never build a dropdown list in a view**. On a touch screen the device's own picker stays.
- **A filter with nothing chosen says "All"**, not "All employee types" or "All months" (the owner: "just show All. That's good enough"):
  its name stands above it already. On the pages, in the engine and in the viewer.
  **A chosen part never has a dark line round it** (the owner: "at any given time, I don't want these black border lines"): a chosen
  column, bar, cell, dot or funnel row stays bright with a soft glow in its own colour and the parts beside it step back; no `outline`
  or border in the text colour on any mark of a chart.
  A new chart form uses the same classes (`.col .sg`, `.rk .track i`, `svg.wg-pie`) so it gets both looks without work. In a presentation program
  the shapes keep their plain colours.
- **One connector style everywhere: a straight thin line with no arrowhead** (`--arrow-w`, `--arrow-c` in `styles/portal.css`). The owner
  removed the heads from every arrow in the portal ("I don't like this arrowhead"; earlier also rejected: solid triangles, curved elbows).
  (The two exceptions the owner asked for, the Evolution page's timeline and the block arrow of Benchmarking with peers, left with those pages in step CL8.) No page gets an arrow style of its own.
- **The owner (14 December 2026, observation 91: told the differences, the owner ticked every one to become one: "… the same top-bar tools on both"; the top bar: "kept: the pencil, Present, Download, Saved views (with their count), Needs attention, Upload … the same on a dashboard and a slide")** (plan step U9): **Saved views and Needs attention stand on a slide that holds live charts** as on a dashboard (`ONLY.views`
  is a dashboard and a slide in `templates/barplan.js`; the slide's paint says `views` and `attn` only then); the bar reads the page as a
  slide still (`barKind` checks a slide before what a page says it has). A slide without charts shows neither. On a phone both fold into
  More with Download, as a dashboard's do. **Present and Download ask one table**, `PORTAL.barplan.offers({ kind, has })` ->
  `{ present, via, save }`, so a dashboard and a slide offer alike where they can (`tools/check-barplan.mjs`).
- **A newer file is told at the foot of the page (plan step U12; since step CL7 there alone)**: a newer file a watched folder holds, a
  folder to allow again and a drive to sign in to again are told as a notice at the foot of the page (`.wt-note`, a toast: the
  floating shadow is its own; its name `.cd-n`; buttons `.tb`), across the width on a phone, on opening and at Check now, and said first in the source's watch line with
  their act in its one menu; the bar's Needs attention, which counted them, is out of the code (observation 477).
- **No More on the top bar; every icon on the bar itself (plan step U14, 14 December 2026; the owner's observation 123: "remove this
  three-dot. I don't want this more option, its not user friendly. There is enough space on the top. Always show all icons on every page";
  asked how far: "Don't hide them under three dots... show all available options in that row"; on a phone "Smaller icons, one row")**:
  this replaces observation 91's "under one More". The bar's More is deleted from the codebase (its button, its menu, its rows, its words);
  nothing is hidden behind anything: every icon a page can use stands on the bar in one order, the pencil (with Undo, Save and Cancel while
  a page is changed in place), Present, Download, Saved views, About this data, Upload, Compare, Actions and decisions,
  Full screen, My dashboard (on the home), then Theme and Settings, each named on hover. On a phone (640 px and narrower) the same icons,
  smaller and with tighter gaps (`tools-sm`), stay one row that scrolls sideways when they are more than the width; never a menu. Which and
  in what order is the pure rule `PORTAL.barplan.plan({ kind, can, narrow }) -> { bar, small }` (`templates/barplan.js`), checked by
  `tools/check-barplan.mjs`; the tour's stops follow the bar.
- **The bar on a phone: one three-line button and its sheet (step PHN1, 19 December 2026; the owner's observation 356: "on the top row,
  there are too many icons to scroll. Maybe we can move that under one small icon with three lines. Click on that, and it will list down
  the options. Think innovative and make it look more premium. Phone user experience"; chosen "Sheet from below"; "Make sure to align with
  the Madav house theme design")**: this replaces U14's "on a phone ... one row that scrolls sideways; never a menu" on a phone alone (640
  px and narrower); a wider window's bar is unchanged and nothing is removed. On a phone the bar holds the mark, Back and Forward (only
  while there is somewhere to go), the page's whole name (the home's: the app's name) (the trail's last step, in the title font, centred) and the three-line button
  (`#portal-menu`), every one the same square key (`--ctl-h`, 44 by touch); while a page is changed in place Undo, Save and Cancel stay
  beside it. The button slides up the one side panel's card (`fl-pane`, its head `fl-ph`, step AS1) as a sheet from below
  (`#portal-menu-sheet`), 8 px from the edges and above the home bar, its grabber and head dragged down to shut it, Escape, the × or a tap
  beside it too: every tool the plan puts in its `sheet` as a quiet key (the panel, its line, the accent's ink, 44 by 44) with its name
  under it, four to a row, "This page" first, then "The app" (Theme, Settings, Help, and Install app where the browser offers it), a
  count kept on its key. A key presses the bar's own button, so each tool does exactly what it did; a menu or panel that opens under its
  button opens under the three-line button (`barAnchor`, asked by the three-line sheet's menus and Saved views). The rule is
  `PORTAL.barplan.plan({ kind, can, narrow })`: on a phone `{ bar, small, menu, sheet: { page, app } }` (`tools/check-barplan.mjs`). The
  bar starts under the notch (`#shell` padded by the safe area), so an app put on the home screen is never hidden behind it; the pill
  Add stands under the bar and scrolls with the page, never over the bar. The walkthrough blocks U7, U9, U14 and H1 read the phone's
  tools from the sheet.
- **One sheet from below on a phone (steps PHN1 and PHN2, 19 December 2026; observation 356, chosen "Sheet from below" and "One Filters
  sheet")**: `PORTAL.phoneSheet(o)` (`templates/shell/head.js`, beside the one side panel) slides up the one side panel's card (`fl-pane`, its
  head `fl-ph`) from the bottom, 8 px from the edges and above the home bar, over a veil: its grabber, its head (a ‹ when `o.back` is
  given, its name, its ×) and `o.body`; dragged down by the grabber or the head past a third of its height, Escape, the × or a tap on the
  veil shut it (`o.shut()` is told), `quiet()` takes it away without telling (a place that draws itself again); Tab stays inside. It
  stands in the document, so its look is shell.css's block "the phone's menu" (`.bm-*`) alone. The bar's menu (PHN1) and a page's
  Filters (PHN2) use it; a new sheet on a phone goes through it, never a sheet of its own. On a touch screen nothing in it takes the
  focus when it opens, so no row or key is lit as if chosen.
- **Windows on a phone rise from below (step PHN6, 19 December 2026; the owner's observation 356: "Windows: the Help, Settings, Bring
  in, Download, Everything on this dashboard, Admin Control as sheets from below, nothing cut")**: at 640 and narrower the one window
  (`.pz-back` and its `.pz-card`), Actions and decisions and Review (`.ac-box`) and Settings (`.menu.set`) stand at the foot of the
  screen as the sheets do, 8 px from the edges and above the home bar, rising with the sheet's motion; nothing of them runs past the
  screen at 320, 375, 393 or 430. A window's list of rows is one column that never grows past its width: a row's name gives way (two
  lines, then cut), its switch and its arrows keep their size and line up from row to row; at 360 and narrower a window's padding and
  a row's gaps are the smaller steps of the scale. A window's foot of several buttons wraps on a phone with its main button whole on
  its own line (over U16's sideways scroll there, which cut the last button). The Help's chapters stand four to a row, all in view.
  The look is shell.css's block "windows on a phone", before the one head and one card; no window draws a phone look of its own.
- **A phone's top row and a window's height (observation 358, 19 December 2026; the owner: "Move the filter on the top row"; "When you
  have template selection, the pop-up scroll doesn't work"; chosen "Funnel key, count badge" and "Back only")**: at 640 and narrower the
  bar shows Back alone, only while there is a page to go back to; Forward, while it works, is the first key of the three-line sheet's
  "This page". A page's own Filters (the button of the page's head drawn by `PORTAL.kpiHost` on a phone) hand themselves to the bar
  (`PORTAL.shell.barFilt`): a funnel key beside the three lines (`#portal-filt`), as large as the bar's other keys, with the count of
  filters on as a badge and lit while any is; it presses the page's button, which opens the one Filters sheet. The page's own row of
  Filters goes (`.filters.fl-inbar`), and the line of what is filtered stands only when something is (`.chips.chips-none`); a slide's
  filters, a tile's own and a downloaded file's keep their place. A window's height on a phone is never written in `vh` (a phone's
  `vh` counts the screen behind the browser's bars): every window's limit is `100dvh` less both safe areas and 24, the template
  window's own height the same.
- **A window swiped shut on a phone (observation 359 (b), 19 December 2026; asked from BX2's handoff "A grabber and a swipe down on every
  window", chosen "Add grabber and swipe")**: at 640 and narrower every window that rises from the foot (`.pz-back`'s card, Actions and
  decisions and Review `.ac-box`, Settings `.menu.set`) wears the sheet's grabber over its top, out of its layout, and is swiped down by
  it or by its head as the sheets are: it follows the finger, let go past a third of its height it shuts by its own way (its Close,
  else Escape, which every window answers), let go short it settles back; its × stays. One swipe for every card that rises from the
  foot, `PORTAL.phoneSheet.swipe(card, grip, o)`, and one grabber for a card that is not a sheet, `PORTAL.phoneSheet.grab(card, o)`
  (`templates/shell/head.js`); the sheets, the windows and the editing screen's Properties use them, never a swipe of their own. A
  window takes them by itself as it is put in the page (one watcher of the document's body); no window's code changes. A computer's
  window has none. The look: shell.css, "a window's grabber", after "windows on a phone".
- **A phone's touch feel (observation 365, 19 December 2026; the owner: "I need [a phone maker's app store] kind of quality not just web
  quality"; chosen "Touch feel", and the house rules' exceptions "Keys press in" and "Spring motion", on a phone alone)**: at 640 and
  narrower no grey flash under a tap (`-webkit-tap-highlight-color`), no zoom on a double tap (`touch-action: manipulation` on the
  page), no words chosen by a long press on a button, a tab, a menu row or a grabber; a key (`button`, `[role=button]`) sinks to 0.96
  under the finger (`scale`, never `transform`, so a key placed by a transform keeps its place; the phone's browser lights `:active` once
  the page listens to touches, `shell/head.js`) and comes back in 120 ms, while nothing of a slide's own content or the editing stage's
  layer presses in; whatever rises from the foot (a sheet, a window, the editing screen's Properties) follows the finger, gives a little
  when pulled up, shuts when let go past a third of its height or flicked down (at least `PORTAL.phoneSheet.FLICK`, 0.5 points a
  millisecond, over 12 points: it slides away, then shuts by its own way), and springs back when let go short; the spring is a third
  motion of the house theme on a phone alone (`motion.spring` 360 ms and `motion.springEase` in `themes/house.json`, the tokens
  `--spring-t` and `--spring-ease`, almost nothing with reduced motion); while a sheet or a window stands the page behind it neither
  scrolls nor bounces. One block of each stylesheet ("a phone's touch feel"), a kept stretch (`@sizes kept`) since it is the owner's
  exception to HT8 and HT5; a computer keeps the house's rules.
- **Pages that slide on a phone (observation 365, step 2, 19 December 2026; chosen "Moving between pages" and, for the swipe back, "Only
  where none exists")**: at 640 and narrower a page reached by a link or by the bar's Back slides: forward the new page comes in from the
  right over the page left, which eases a little to the left; Back sends the page left away to the right over the page before; the bar
  and the pill Add stand still. The browser's own view transition where it has one (both pages move), else the new page alone slides in
  (`.pg-in`). The browser's own Back (its button, or its swipe, which already moved the page), the first page, reduced motion,
  presenting, the editing screen and a downloaded file draw as before. In the app installed on the home screen (display mode standalone
  or full screen), which has no swipe of its own, a swipe from the left 20 points moves the page with the finger: let go past a third of
  the screen or flicked, it goes on out and the page before shows; short, it springs back; in a browser its own swipe back is kept. The
  router's `pgHash`, `pgWay`, `pgSlides` and `PORTAL.shell.edgeBack` (`templates/shell/views.js`); the look shell.css's "pages that
  slide on a phone", a kept stretch (the owner's exception to HT5).
- **The tab bar on a phone (observation 365, step 3, 19 December 2026; chosen "Bottom tab bar", its places "Home, Dashboards, Slides,
  Settings", and for Add "Stays at the top")**: at 640 and narrower four places stand at the foot within the thumb's reach, each its icon
  (`PORTAL.icons`: house, layout-dashboard, presentation, settings) over its name: Home, Dashboards and Slides open the home showing
  that kind alone (the home's own kind, `PORTAL.docsKind(k)` in `templates/views/home.js`: all, dashboard, presentation, at the top
  level, no folder open; told by the event `portal:docskind`), Settings presses the bar's own Settings (which stays in the three-line
  sheet: nothing is removed). The place the page belongs to is lit in the accent's ink (the home by its kind; a dashboard: Dashboards;
  a presentation, a slide or a page read as slides: Slides; Settings while it stands), lit again whenever the bar is painted. It is not
  drawn in a downloaded file and stands away while the editing screen is open or a show is presented; the top keeps the page's name and
  the three lines, the pill Add stays under the bar. Its height is `--tabs-h` (measured), the page's end clears it and what stands at
  the foot (the basket's pill, the notices, the tour's offer, the chapters' way back) moves up over it; a computer has none.
  `templates/shell/bar.js` (the tab bar), shell.css "the tab bar on a phone"; the Help's entry "Use the app on a phone" has its step.
- **Large titles and glass on a phone (observation 365, step 4, 19 December 2026; chosen "Large titles, glass bars" and, for the house
  rules HT4 and RL1b, "Frosted glass" on a phone alone)**: at 640 and narrower, while the page's own big title (`.pg-t` of the view
  shown) stands below the bar, the bar leaves the page's name out, and the name comes into the bar (a fade and a short rise, 200 ms) as
  the title scrolls under it, as a phone app's large title gives way to its bar; a page with no big title (the home) keeps the name
  (`html.lt-big`, `ltPaint` in `templates/shell/bar.js`, on scroll once a frame, on painting the bar and on a resize). The top bar, the
  tab bar and the sheets from below are frosted glass: their own ground or panel, mostly opaque (72, 74 and 80 in a hundred), the page
  blurred and saturated through them, so every word on them reads as before; solid where the browser draws no blur or the reader asks
  for less transparency; windows keep their plain card, a computer the house's plain panel and its name. shell.css "large titles and
  glass on a phone", a kept stretch (the owner's exceptions to HT4's "no sheen" and RL1b's plain panels).
- **The top bar solid on a phone and a tablet (observation 452, 21 December 2026; the owner: "Top bar: if you see on the top, it's not
  clearly visible"; chosen "Solid bar")**: on a phone and a tablet (`PORTAL.phoneNav`) the top bar is solid in the page's own colour
  (`--bg`), with no blur, as on a computer; it stands under the device's status line (`top:env(safe-area-inset-top)`), whose room is
  filled in the page's colour (`body::before`), so neither the status line nor the page scrolled under it runs into the bar's mark and
  keys. It replaces observation 365 step 4's frosted glass for the top bar only: the tab bar and the sheets from below keep their glass.
  shell.css "large titles and glass on a phone"; decision 5250.
- **The phone's navigation on a tablet (observation 367, 19 December 2026; the owner: "Remember, what you're building should align with
  [tablet] also"; chosen all four parts, "Touch screen to 1366", and for the bar: "Navigation has to be Same experience as on the phone, with
  the pixels and the width aligning to [tablet], but don't make tiles and icons too big. They will follow the standard house theme design
  approach. Don't make it look weird.")**: one rule says where the phone's navigation stands, `PORTAL.phoneNav` (`templates/shell/head.js`:
  a phone, 640 and narrower, or a screen worked by a finger, pointer coarse and no hover, up to 1366 wide: a tablet in portrait and
  landscape, never a laptop with a mouse); the bar's plan (`NARROW`), the pages that slide, the large titles and a dashboard's filters
  (`PORTAL.kpiHost.phone`) ask it, and the stylesheets write the same query for the bar on a phone, the touch feel, the pages that
  slide, the tab bar, the large titles and glass, and a dashboard's head (its tools in the three-line sheet, its filters behind the
  Filters key, so its title and tabs are never run over). On a tablet the house's sizes are kept and nothing is stretched: the sheet from
  below at most 540 wide in the middle, the tab bar's places at most 140 wide each in the middle, the pill Add under the bar; the pages
  keep their own layout at their width (tiles several to a row, a tile's own head, windows as cards in the middle); a narrow computer
  window with a mouse keeps the computer's bar. shell.css "a phone's navigation on a tablet", styles/portal.css "a phone's navigation
  on a tablet too".
- **Six phone faults (observation 368, 19 December 2026; the owner: "I still have the observations in the pop-up. I'm unable to scroll
  down ... Move the New button to create dashboard slides to the top row of the main page, and increase the dashboard and presentation
  all icon sizes ... When I click on search and then when I click somewhere on the phone, it should cancel the search ... Only when the
  user clicks on the hero section, show that change button quietly ... On the top bar of the main screen, you will have New + Light Mode
  screen and the three lines")**: on a phone and a tablet a window scrolls inside itself when it holds more than the screen (Download's
  last field and its button in reach); the home's top bar is New (the home's own, handed over by `PORTAL.shell.barNew`, the house's main
  key, its menu under it), Switch light and dark (`PORTAL.barplan.plan` keeps it on the home's narrow bar) and the three lines; New
  leaves the home's row there, and the row's search and kinds icons are 20 (the bar's size); an empty search closes at a tap anywhere
  else (with words typed it stays; its × clears them); on a touch screen the band's pencil stands away (hover never shows it there)
  until the band is tapped, then shows quietly for four seconds. A computer keeps all of it as it was.
- **Add on a phone's top bar (observation 369, 19 December 2026; the owner: "In a dashboard page, move that add option to the top row,
  and you will get enough space between the top row and the title. Remove that space and move the title above, so this looks more
  professional."; it replaces observation 365's "Stays at the top" for Add)**: on a phone and a tablet (`PORTAL.phoneNav`) the pill Add
  is the top bar's key beside Filters and the three lines (`#portal-railkey`, `templates/shell/rail.js`, the house's main key as New's);
  it opens and shuts the rail, which stands under the bar as before; the pill itself stands away (`html.rr-onbar`) and the page's
  room starts right under the bar, the title with it (over RN1c's room kept for the pill there). A computer keeps the pill.
- **The home's top bar, its row and a back key everywhere on a phone (observation 371, 19 December 2026; the owner: "Remove the text
  "Madav" on the top bar. This is not Madav, so don't add any text there. Let's use that space to have the Madav logo on the left ...
  and then a few icons on the right side ... when in Home, there is no need to show Dashboard, Slides, and All again. By default, always
  show All, and make Search a bigger tile, longer, instead of just icon. Also, whenever there is a pop-up button or pop-up window ...
  always add a back arrow with the house theme tile format"; chosen "A: M and MADAV" and "Back arrow always takes back to the previous
  screen from where it was navigated from")**: on a phone and a tablet the home's top bar has no word: the app's mark at the left (the
  band's own logo beside it deleted from the code by observation 446, chosen "Delete from the code", which replaces "A: M and MADAV" for
  the wordmark; the M stays), New, Switch light and dark and the three lines at the right; the home's row is its search alone, a long field (its × while words are typed), the kinds being the tab bar's;
  the home shows All when the app is opened and on Home's tap, and keeps the kind it showed when it is reached again (Back from a
  document; step DA3f, the owner's choice of 20 December 2026, which replaces "always show All" above for every kind alike:
  `docs/reference/data.md`); every sheet from below and every window (`.pz-back`'s
  card, `.ac-box`, Settings) has a back key at its head's left, a house key with its line: a sheet's own way back (a list to its rows)
  or it shuts; a window opened by a key of the three-line sheet goes back to the sheet (`PORTAL.phoneSheet.from`), else back to the page.
  Its × and its swipe stay. The bar repaints what it shows by the page when the page shows (`portal:route`), since a page that slides
  is shown a moment after its address. A computer keeps all of it as it was.
- **Full screen readable on any screen (plan step U15e; the owner's observation 135)**: in full screen the page and the bar are enlarged
  as a whole by the one rule of the scale (`PORTAL.fullscale.scale`, `templates/fullscale.js`: a laptop's 1440 × 810 the reference, never
  below 1, never above 3); the house's sizes (text 30/16/14/12.5, controls 32, menu rows 28) stay as they are and are only multiplied,
  so a page reads on a TV or a projector as it does on a laptop. Never shrunk to fit: a long page scrolls.

- **One row of controls everywhere; icons without words on a phone and a tablet (plan step U16; the owner, 14 December 2026, observation 124: "On phone and iPad, based on their screen size, wherever it is possible to show relevant objects as an icon without texts, so that everything stays in the same row"; observation 131: "When the screen size is small, why are these tiles becoming so big? They need to remain compact at their original size. Just text becomes icons. They look very odd. Same with folders. Don't change the tile size and make it look odd. Always, based on the screen size, they should look premium, professional, and organized.")**: every row of controls of the app (the top bar, the home's row, a page's filters and its line of tools, a tile's head, the tabs and steps strips, the editing screen's top line, insert bar and panel head, a window's head and row of buttons) stands on one line at every width. As the window narrows a control that has an icon drops its words, by the one pure rule `PORTAL.barplan.fit` (`templates/barplan.js`; U14's `row` is it, with the search as its flexible part), checked by `tools/check-barplan.mjs`; the words stay for a screen reader (visually hidden) and the control is named on hover. The screen only measures and applies it, through the one helper `PORTAL.rowfit` (`templates/rowfit.js`) and its one table of rows; a new row of controls is a line of that table, never a rule of its own. A control keeps its compact size on a narrow window: its height (`--ctl-h`, 32), its corner and its gaps never grow; only a touch screen (`pointer: coarse`) takes the finger's reach (44), a narrow window never does. A row that does not fit even as icons scrolls sideways (`rf-scroll`), never onto a second line, but for a page's filters and a tile's icons (step CL6, below); a dropdown's list inside it opens whole. The top bar never drops to a second row under the name: the mark's name goes first, the trail gives way, the tools scroll sideways on a phone. A window is never wider than the screen.
- **A tile's title keeps room to be read (step S18, the mock compared)**: in the one row of a tile's head the title is the part that
  takes what is left, and it keeps as least as much as its words take, up to 180 px and two fifths of the head (never under 56),
  before its choices give up their words (`PORTAL.rowfit`, `headLeast`); found in a dashboard's editing screen, where the stage is
  narrower and "Compare two months" read "Compare…".
- **A full row of filters or of a tile's icons goes on a second line (step CL6, decision 5716; the owner, 23 December 2026, observation 479: "Scrolling
  is annoying. Change that to: second line, when there is one first line that is full, show it on the second line. ... If it's more in one row, show
  it in the second row, but not as scrolling")**: two rows of the helper's table are marked `two`: the page's filters wrap (in the stylesheet, so a
  downloaded file's do too), a tile's icons stand on a line of their own under its title, at the right (`rf-two` on its head). From a tablet's
  width up (641); a phone keeps the one line that is swiped (chosen "Phone stays as it is"), and every other row keeps the rule it has (chosen
  "Filters and a tile's icons"). Words give way to icons first, as before. A downloaded file carries no helper: there a title keeps its room and
  its icons wrap by the stylesheet alone (`wg-file` on its grid). What a title's words take is measured by the words (`wordsWide`), never by the
  box they stand in: of four figures side by side one stood on two lines and three on one.
- **The Help icon and the manual (plan step H1; the owner's observations 144 and 146, the exception to observation 91)**. The owner:
  "A Help icon on the top bar"; "capture every capability of this application in that help... as a user manual with examples, maybe
  with some real animation pictures, and how to click. Make it very interactive, intuitive, and realistic, like the user is creating
  one, so make it really beautiful". Its ? on the top bar of every page and at the right end of the editing screen's top line was taken
  off by step CS1 (observation 401, "Off the bar on every page", the last section of this file): Settings' Help row ("How to"), the ?
  key and F1 open the manual (a downloaded file has no manual): the app's own full-page view over whatever is open
  (never a window or a pop-up of its own), which leaves the page or the editing screen beneath exactly as it was; Escape shuts it.
  It is made of the shared pieces alone: a head line, the chapters down the side as the one menu's rows (`.mn`, `.mn-r`, the chosen
  one `.mn-on`), entries as the one card (`.cd`, `.cd-n`, `.cd-d`, `.cd-f`), a page's title `.pg-t` and the line under it `.hd-l`,
  section headings `.sc-t`, buttons `.ib` and `.tb`, icons through `PORTAL.icons`; every size, gap, corner and colour a token; under
  the pointer the tint alone; no new shadow or value in the house theme. An entry's page: where it is found, an animated demonstration
  on a stage (the app's own editing screen drawn at its real sizes on 960 by 540 with the app's classes and scaled as a whole; the
  slide on it is slide content, in the slide's look, between `@sizes kept` comments; it takes no pointer and a screen reader reads the
  steps instead), Play, Pause and Replay, the numbered steps beside it (the one the film has reached lit; a click on a step takes the
  film there), the example, what plays where, and Try it. With reduced motion the film stands at each step's finished picture and Play
  walks from step to step. On a phone it is one column, the film on top. The older Help window's keys, topics and tour are the
  manual's page "Keyboard shortcuts" (a downloaded file keeps that window under the ? key). What the manual holds is values, never
  markup or a script: `templates/help/manual.json`, read by the pure rules `PORTAL.help` (`templates/help.js`).
- **The manual is organised for its reader (plan step H1; the owner's observation 147)**. The owner: "When you are building this help,
  make sure it is very well organized for the user to understand how to use it and where to use it. For example, playing with
  dashboard tiles: you show it in the dashboard... Don't randomly structure it as each step. It should be user-friendly, and the user
  should be able to read it, understand it, and use it. That is the whole purpose." So the manual is organised by where the user is
  and what they want to do, never by the plan's steps: a chapter is a place of the app (Getting started, The home and your
  documents, Slides, Dashboards, Charts, Data and sources, Presenting, Files and downloads, Design themes and templates, The
  assistant, Settings) with one opening line that says what can be done there; a part of a chapter is one thing a user sets out to
  do ("Bring a slide to life"), with its own opening line and its entries numbered in the order they are read, the basics first;
  an entry is named by what the user does in plain words ("Put a slider on a slide") and its one line names the app's own thing; its
  head says its chapter, its part and its place in the order, its foot leads to the entry before and after; its demonstration is
  drawn in the place it is used (a slide's motion on a slide's editing screen, a dashboard's tile on a dashboard). No plan step and
  no section number is shown to a user, in the app or in the guide document: the step is a hidden value for the guard alone.

- **Settings' Keep my work (step DS1)**: one row after Help, its name "Keep my work", its control the drive's name and a switch in the
  184 px box; under it the status line and Continue from my drive (the owner's status line, observation 154); a note at the foot of the
  page only when it needs the person.
- **The ideas' marker and list (plan step RG2 of `docs/plan-editor.md`, section 17; decisions 1686 to 1688, 1694)**. The owner (observation 157): "We have to make it a very, very nice user experience"; it must never annoy: quiet, optional, reversible. One component for a dashboard's tile and a slide's thing, `PORTAL.ideabox` (`templates/ideabox.js`, in the page, not in a downloaded file): `marker` (a button `.idm` reading "✦ n ideas", n from 1 to 3: in a tile's head a control of the house, 32 high with 14 px text in the accent ink, no ground of its own, `--accent-tint` under the pointer and while its list is open; beside a slide's thing 28 high on the panel's ground with the floating shadow, since it floats over the slide); `open` (the list: a `.mn` of the one menu rule fixed on the page, 360 wide at most, beside the tile or thing where there is room, right then left, else under its marker, always whole on the screen and following a scroll or a new size; its head "✦ Ideas" and the name, the sentence on one line with its words as chips, each opening its short list in the list itself; the top 3 as rows of the menu, each one line: the name, the reason in short, "Apply" at its end under the pointer; "More ideas" with how many and "Not now"; More ideas shows the search field and every idea, "Fewer ideas" the top 3 again); never modal (`aria-modal="false"`, no veil, the page under it answers as before), Escape and a click away close it and give back what was previewed; by mouse and keys one click or Enter applies, the arrows move among the rows; by touch the first tap previews on the tile and the second applies (rows 44 high); pointing at a row asks the place to preview after 140 ms and leaving to give back after 120 ms. What was looked at, applied or dismissed is kept on this device (`localStorage` `portal.ideas`; `sessionStorage` `portal.ideas.made` until a made dashboard is first drawn), read and written only through `PORTAL.ideas.cleanKept`, `meet` and `mark`. Where RG2 follows the house principles: text 14 and 12.5, weights 400, 500 and 600, corners 9 (the list) and 6 (rows, chips, the marker), rows 28 and controls 32, gaps from `--sp-*`, under the pointer `--accent-tint` only, the floating shadow on the two things that float (the list, the marker over a slide); no rule of its own for a menu or a card.

- **The Properties panel's head as one compact row (plan step PH1 of `docs/plan-editor.md`, section 17; decisions 1750 to 1754)**. The owner (observation 160): "Why is this section so big and so unorganized?" The head of the right-hand panel, for every thing chosen on a slide, a tile on a dashboard's editing screen and the slide's or dashboard's own cards, is one row about 48 high (at most 56; 44-high controls by touch): the thing's icon (16, no box, no shadow: the head does not float) and its name (14, weight 500) at the left with where it stands beside it ("On this slide", "On this dashboard"; 12.5 in `--tx2`); at the right its quick actions (Copy the look, Duplicate or Put on a slide, Delete; on a phone the list of everything) and the cross, each the app's control `--ctl-h`, transparent, `--accent-tint` under the pointer only (Delete keeps its red). Nothing wraps: the name and where it stands end in an ellipsis, the whole read on hover. On a phone the same row without where it stands. The head is a fixed part of the panel and the cards scroll in their own area under it, never beneath it. The class `.ed-ph` is the head's alone: no other component may use it (the phrase box's grid rule had taken it and stacked the head's parts).
- **The chooser as a gallery window with previews and a side panel of options (plan step SH1 of `docs/plan-editor.md`, section 17; decision 1904)**. The owner (observations 173 and 175): "a very similar design theme like Living Blocks, where the user can preview and see the options"; the same asked for the Steps and Controllers windows. One component, the app's chooser (`templates/chooser.js`), grown by optional parts that are values a caller hands in; a window that names none of them is the window it was. `desc.wide`: the groups stand in one scroll, each heading staying in view while its group scrolls; a row of markers above names the groups (the one in view lit, a press goes there, nothing is put away by it); a panel stands at the right, under the scroll on a narrow screen. `desc.full: { id, more, less }`: a button that makes the window as large as the screen and back; Escape first brings it back, then closes. `desc.say: { id, label, placeholder, go, none, read }`: one field with its button; what is typed puts away the cards that do not hold every word (a group with none left goes whole, with its marker); `read(words)` may say what the caller read; the button, or Enter in the field, makes what is chosen, else the first card left. `group.size` "tile": small tiles, a drawing with its name under it; a card with `live` stays the large card. `desc.side()`: what the panel shows for the card chosen, `{ title, own, line, draw(width), rows }`; a row is values and two functions, the caller keeps what is chosen: text, seg, looks (each option drawn by the caller), range, button, own (a control of the caller's own, such as a colour's two choices); the drawing is made again after every change. The answer of `open` gains `side()` and `full(on)`. How another window calls it (plan step SG1): `PORTAL.chooser.open({ id, title, lede, wide: true, full: { more, less }, say: { label, go: { words }, read }, groups: [{ id, title, size: "tile" or cards with `live`, items }], chosen, pick, state, side: function () { return { title, line, draw, rows: [...] }; }, go: { words }, make })`. Its look is the block "the chooser as a gallery window" of `templates/shell.css`, from the house tokens only (text 30/16/14/12.5, corners 9 and 6, controls 32, markers and panel buttons 28 as menu rows, under the pointer `--accent-tint`); made for both sizes: full screen has larger tiles and cards and a roomier panel. The Living blocks window is not moved onto it in this step. `tools/check-chooser.mjs` opens it in a browser with a second caller and holds every part.
- **The Shapes window's rows of SH2 (plan step SH2; observation 217: "The left side is text, and the right side is the buttons")**. The panel's Pin is a row with its name on the left and its button on the right (a chooser's `button` row with a label stands in two columns, `.cz-sbutton:has(> .cz-sl)`); "Recent and pinned" and "This design theme's shapes" are groups of tiles as every family. The chooser's `say.read` may answer `keys`, the cards kept while the field holds words, in place of every word in a name; a caller that does not is unchanged. The pluses that grow a diagram (plan step SH5) are round, white, the accent's plus, quiet (opacity) until pointed at, the accent's tint under the pointer, 24 pixels and 32 for a finger.

## The chooser's button words and a note row (plan step SG1)
- Two more optional values of the one gallery window (`PORTAL.chooser.open`), for the Steps and Controllers windows: `desc.goWords()` -> the button's words for the card chosen now (repainted with the foot line; none: `go.words`), and a side row `{ kind: "text", lines }` with `lines` above 1 drawn as a field of several lines (`.cz-stext textarea`, the house's field look, tokens only). A window that names neither is the window it was. Every row of the side panel keeps observation 217's rule: the name on the left (`.cz-sl`), the controls on the right, wrapping there; a text row stands whole (text by nature).
- **The right panel tidied: the name on the left, the controls on the right (plan step PN1 of `docs/plan-editor.md`, section 17; decisions 2040 to 2052)**. The owner (observation 217): "This is about the right panel. I want a little bit of tidiness here. Some of the sections look unorganized... The left side is text, and the right side is the buttons, windows, or tiles. It can be one below another rather than having one full-wide tile. Pickers can be just a picker round icon. It doesn't have to be two big tiles for color pickers... If the right section is not enough, you can position them one below another, but not in a wide window. If the user drags the right panel width, then everything comes in one row, so make it dynamic." **A standing rule for every card of every panel, on slides and dashboards, and for every later step**: every row is its name in the label column and its controls in the field column; nothing is as wide as the card except what is text by nature (a sentence, a note, a formula) or a list a place draws (`wide`); controls that do not fit the field column go one below another **in the field column**, at the panel's edge, never a block across the card; as the panel is dragged wider they come back into one row. It is CSS that wraps (`flex-wrap` in the field column; a grid of words flips its basis by the column's own width), never a table of breakpoints. **A colour is one round swatch** (the owner chose "One round swatch"): the control's size, at the right of its name, showing the colour in force (over a checkerboard when transparent, a warning mark beside it when hard to read); a click opens the app's one Colours window (`PORTAL.colour.open`), the theme's colours first, then any colour, and in its foot the default ("Theme colour", "App colour": `def`, `ondef`), which gives the default back and closes. **A choice drawn as tiles is icons, the name on hover** (the owner chose "Icons, name on hover"): compact buttons of their drawing alone, the control's height (44 by touch), the chosen one lit, each named on hover and to a screen reader. Arrange keeps its words (observation 46), at the right of its names. A file stands in the field column. The builder gives all of it (`templates/panel.js`: `seg` with `tiles`, `words`, `colour`, `file`, `stops`; the block "the right panel tidied" of `shell.css`); a `custom` row returns one control for the field column and is `wide` only for text or a list. `PORTAL.colour.two` (the default and "Pick a colour") stays where no panel row is (Settings' App colour, a window's side, a tile's palette). This replaces, for a panel's rows, every older sentence that puts a picker under its name as wide as the card, hides a picker's name, or draws a colour as two buttons.

## Settings > Admin Control (plan step OL0, 16 December 2026)
- The owner (observation 251): "Mock looks right - in the existing settings, on the top right, in that section, add one additional topic
  called Admin Control. That Admin Control window will be like this. Do not create a complete settings table." So the Settings panel
  keeps every row it has and gains one, **Admin Control**, with a button Open, after Help (for editors: not a viewer, not a downloaded
  file). Its window is the approved mock's main part (`docs/briefs/mocks/admin-control.html`), in the house theme: one line of what it
  is, a search ("Find a capability"), the filters All, Not on both and New, the table (Capability, Dashboard, Slides; the groups; a row
  per process with its icon, its name and a line, and a switch under each surface). Where a capability is not built on a surface yet the switch's place says "Later"; where it
  does not belong, a dash; the reason is its hint and is read out (the words "Always on" are deleted since step OL-4: observation 275).
- "Keep it easy, friendly, and super dynamic": the window draws its rows, its groups and its rails from the core engine's table
  (`PORTAL.core.rows`, `groups`) and names no capability itself, so a capability added to the table is a row by
  itself; a row added within the last sixty days (its `since`) wears "New". A switch turned is kept at once, said on the top line,
  written into the activity trail, and works with no fresh page. Under 760 px the rows' lines are left out.
- **Admin Control inside its card; its rail pictures deleted (step BG1a, 18 December 2026)**: the owner (observation 319, a screenshot of
  the window over the Ops KPIs page, the list and Close below the card): "Fix this bottom section. Why is this coming out of the tile? I
  expect better quality of work from Claude." The cause: the window's middle part took its height from the screen (72%, at most 760 px)
  while the card stops at 780 px with rows as tall as their content, so on a tall screen the list and Close hung below it. So the card's
  rows are the head, the middle (what is left, never more) and Close, at every size and full screen; in the middle the line and the
  search and filters stand still and only the list scrolls, its column heads held at its top. Observation 320 (the window's foot, "How it
  looks: the bottom rail", its line and the Dashboard and Slides pictures): "Also, remove the section in red. I don't need that. It's
  unnecessary information."; chosen "Delete from the code": the heading, its line, the pictures, the lit place of a switch just turned
  on, their styles, words and checks are deleted; the real rails, every switch and what it does are untouched.

## The bottom rail sized to what is on, and tinted glass (plan step RL1, 16 December 2026)
- The owner (observation 279, with a screenshot of a dashboard's rail: Text, an empty place, Table, Chart, Blocks, Steps, empty places,
  Ask Madav): "the rail size can be made dynamic based on the options available. Right now, it looks very odd. You are keeping the rail
  size the same in both scenarios, and the space between those tiles looks very odd. ... the rail size can be dynamically sized based on
  the number of tiles it has, based on what is activated. 2. That rail and the white background are so close that it is so difficult to
  visualize the rail. Can you have a rail border, or maybe a very light glow of app color?" Observation 280: "those tiles can be app band
  color, with the icon dynamically aligning based on the color"; then "The black icons look horrible on that"; chosen from the mock's
  version 3 (`docs/briefs/mocks/rail-visibility.html` on the coordinating branch): **"3 · Tinted glass"**.
- So the editing screen's rail (a slide, a theme's page, a cover, a closing, a dashboard: one rail, `barTools` in
  `templates/editor/screen.js`) draws only the tools that are on there, in the core engine's one order; a tool switched off in Settings >
  Admin Control, not built there or not held by that kind of page takes no place. The empty place of plan step OL0 (`.ed-slot`, the class
  `noslots`, `fitBar`'s step for it) is deleted from the code. The rail is as wide as its tools and stays centred on the room the panel
  leaves; a switch turned resizes it at once. The phone's rail (at the top, scrolling sideways) and the closer fits (`snug`, `tight`, More) stay.
- The look: frosted glass washed with the app colour (`color-mix` of `--acc` 14% into the panel at 70%, a backdrop blur and saturation),
  a thin edge of the app colour (35%), the house's resting shadow; where a browser has no backdrop blur, the panel solid with the same
  tint. Each tool's chip a key in `--brand-key` with a white icon and its word under it in the text colour; Ask Madav a quiet tile (a
  dashed line, its icon and word in the second text colour). Under the pointer the house's tint; the tool in use the panel with a ring of
  the key colour; "from" mode and the focus ring as before. The band's own insert row (`.hero-ins`) is not the rail and keeps its look.
- `--brand-key` (and `--brand-key-rgb`): the app colour darkened by the one rule `darken(brand, 3.2)` of `templates/brand.js` until a
  white icon stands 3.2 to 1 on it (a colour already that dark is itself), written with the other `--brand` tokens by `css()` there and
  in `engine/company.py`; worked out wherever the tokens are written, never kept, so Settings > App colour changes it at once. Never a
  dark icon on the app colour.
- **The rail on the plain panel again (step RL1b, observation 297, 16 December 2026)**: the owner: "the rail background tile reverted to
  the previous color. I think it was white or something, but retain icons and the small tiles' color matching with the band. The initial
  plus button stays like you have designed it now. Just that when the rail is shown full, the background tile removes that tint color." So
  the rail (`.ed-bar`, on the editing screen and opened from reading) is the house's plain panel (`--panel`, the house's line and resting
  shadow; no tint, no backdrop blur); the keys stay `--brand-key` with white icons, Ask Madav's M tile and the pill Add (tinted glass) as
  they were. The tinted glass above holds for the pill alone.
- **Icons centred in the rail's keys (step RL1b, observation 297)**: the owner: "can you position icons inside those small tiles, center- and
  middle-aligned correctly?" The cause: a key (`.ed-chip`, 34 by 30) had a padding of 8 that left 14 px for an 18 px icon (and 18 for the
  M's 20), so the grid's centring spilled it 2 px down (the M 2 px aside); the key has no padding, its grid centres the icon. The
  walkthrough measures every key's, the M's and the pill's icon centre against its tile's (within 0.5 px), light and dark, at 1440 and a
  phone, and every small icon tile of the main screens (observation 298).
- **Ask Madav wears the M (observation 282)**: the owner, "And ask: Madav.ai icon should be Madav M logo." Its chip shows the app's own
  mark, the picture the settings name (`mark`, `assets/app/mark.png`, handed to the page as `PORTAL.mark`, as the top bar shows it), on its
  quiet tile (the panel's ground, a thin line); with no mark given, the spark as before. One maker, `railAsk` (`templates/editor/head.js`).
- **The rail one click from reading (observations 281, 282, 287)**: the owner, "why do we need to make this rail only visible when you
  click on the Change button? In the center of the screen at the bottom, give an icon. Click on that, and the rail smoothly fades in, so
  the user doesn't have to go and click on Change to add an object." The closed control chosen: design 2 of
  `docs/briefs/mocks/rail-open.html`, the labelled pill "Add". The answers (observation 287): a tool picked opens the one editing screen
  exactly as Change does and the tool acts at once; the pill on a dashboard read (from a file or made by hand) and on a slide of
  one's own read, for an editor only; the same rail component with a small × at its end, clicking only, no drag while reading; its own row
  of the core table, "Add from reading" (`readadd`, Dashboard and Slides switches, described in the register as `dash:railread` and
  `deck:railread`); on a phone the pill at the top where the phone's rail stands. So `templates/shell/rail.js` draws the pill (tinted
  glass, a white plus on `--brand-key`, the word Add) when `railWhere` says so: an editor (`CAN.edit`, not a viewer), not editing, the
  editing screen shut, not in a downloaded file, the page a dashboard or a slide of one's own, and `PORTAL.core.allowed("readadd", ...)`;
  presenting hides it (`html[data-presenting]`). A click fades the rail in, made by the editing screen's own rule (`PORTAL.editor.rail`:
  `railChip` for each tool of `railTools(kind)`, `railAsk`, a ×), the pill fading out; Escape, the × or a pointer down anywhere else fade
  it out, and nothing is changed or kept. A tool picked presses the pencil and, the screen ready, asks it `api.tool(k)`, which does what
  that chip on the screen's own rail does (`pick`). Reduced motion: no fade.
- **The pill by what the page is (step RL1b, observation 295)**: the owner, "Why is this appearing on the homepage?" (the pill stood on
  the home, over the leaders' row of "Know your organization"). `railWhere` reads the page by its address and view, never by whether its
  editor edits like a dashboard (the front page's editor always has a `dash`): the bar's own reading of the address (`barKind`) says
  "slide" for one's own slide (`slide-<id>`, a route of one's own) and "dashboard" for a page of figures, and of those only a page with a
  view of its own is a dashboard (one from a file or made by hand); a page the front page's view draws (the home,
  a section, a presentation's page of slides, its cover or closing) never shows the pill.

## A full-screen button on every large window (step WIN1 of section 17, decisions 2770 to 2789)
- **The pill clear of the page on a phone (step RN1c, observation 308, 17 December 2026)**: the owner chose "Move the pill clear": on a phone the pill Add (`#portal-railadd`, at the top since RL1) must never cover anything on a dashboard's title row (title, tabs, tools, N records) nor a slide of one's own read; on a desktop nothing changes; the pill's look, behaviour and Admin Control row unchanged; PT1's row unchanged. At 760 and narrower, while the pill stands (not while editing or presenting), the page's room (`#hosts`) starts under it, by the house's tokens (`--ctl-h` and `--sp-8`, `templates/shell.css`). Checked in the RN1 block: on a phone, on a file's dashboard and a slide of one's own read, the pill's box meets no control of the title row and each tab's and tool's centre answers with that control.
- **The one full-screen button of a window (the owner, 16 December 2026, observation 296)**: "across the application, any pop-up screen
  with a lot of information should have a full-screen icon on the top so the user can expand the screen." Chosen: "Now, its own small
  step". Every large window (one that holds a grid, a list, a table or a form that can be longer than one screen) asks the one component
  `PORTAL.win.full(card, o)` (`templates/win.js`) for its button; no window draws a full-screen button of its own (the chooser's word
  button and the KPI window's own "Full window" became it, keeping their ids). The button stands at the top right of the window's head,
  just before its × where it has one: the house's icon button (`.ib`; inside a view's shadow root and in the icon picker, the × of those
  windows) with the bar's Full screen icon (four corners), turned inward when expanded; its name on hover and to readers, "Full screen",
  then "Back to its size" (`aria-pressed`). Expanded, the window fills the screen edge to edge as the house's galleries do in full screen:
  no corner, no border, no shadow, its padding kept; its grids take the width and its long part the height (`.win-full`, the same rule in
  `shell.css` and `styles/portal.css`). The state is remembered per window for the session (`sessionStorage`, `portal.winfull`). Escape
  first brings a window in full screen back to its size, then, pressed again, closes it (the coordinator's answer, 16 December 2026: "Escape
  first brings a full-screen window back to its size, then closes it, everywhere ... never remove a behaviour already built"; one rule in
  `templates/win.js`, before the window hears the key). The icon stands exactly in the middle of its button (observation 298: "the icon
  should be centered and middle-aligned"). On a phone (640 px and narrower) the windows already take the width: no button and no rule.
  Where a window already fills the screen (the Help's manual, the editing screen) there is no button. The windows with the button:
  Templates (the Start window), every chooser window (Add a chart, Shapes, Steps, Controllers), Bring your figures, Your data sources,
  Match the columns, From a description, Admin Control, the eye list, Design themes, Archived and recently deleted,
  a downloaded file's Help, Add or Change a component, Edit the figures, Add or Change a KPI, About this data and the lines' window,
  Figures of your own, the icon picker. Not: message, progress and short windows, the Colours window, menus and popovers.


## One side panel (step AS1, observations 289 and 291)
- **The owner (16 December 2026, observation 291)**: "Let's keep consistent behavior, look, and feel. Right pane: make it the same as the slides right pane and the Ask [Madav] right pane, same design." So every panel docked
  beside a page is the slides' right pane: the card `.fl-pane` (12 px from the bar and the edges, the border, the corner, the resting
  shadow; `shell.css`, "the floating pane"), its head `.fl-ph` (one compact row, its name `.fl-pn`, its × and quick actions `.ib` with no
  border), and its width the app's one divider through `PORTAL.sidePane` (`templates/shell/head.js`): at its left edge, from the width it
  always had to half the window, each panel its own (`portal.dividers`), written to the root (`--as-pw`, `--dk-pw`) for the page's room.
  The slides' Properties (`.ed-pane`), the assistant (`#assist`) and every panel of `PORTAL.shell.dock` ("Your front page", "The band")
  wear it; a new side panel goes through `PORTAL.shell.dock` or `PORTAL.sidePane`, never a look of its own. On a phone the sheet is
  8 px from the edges, rounded all round, with no divider. The row "Its contents · Change the band" of Your front page was removed with
  it (the band's own pencil and the top pencil's band pencil change the band).
- **Its edge and its cards (the owner, 16 December 2026, with Madav.ai's panel as the model)**: "There is no need to have a divider line. Just make the right panel width adjustable. Also, the tiles inside the right panel should be center-aligned between the left and right edges." "Make
  it look really top-notch professional." So a side panel's divider draws no line and no grip (`.dvd.fl-dv`, `.ed .dvd.ed-dvp`): the
  pointer turns to resize at the panel's edge, the grip shows only to the keys; the panel's cards (`.ed-pb>.pn`, `.fa-pb>.pn`) stand
  8 px from both edges and 8 apart; a row of chips in a panel is centred. "Everything on this page" (observation 299, "why can't we show
  this on the right panel itself?") is a view of the pane (`layersSet`), never a box of its own.

## One shared stylesheet (plan step PF7; the deep review's P14)
- **One parsed sheet a text, shared by every root that wears it (plan step PF7; the deep review's P14: "The stylesheet is copied into every view", 93 `<style>` elements in 23 shadow roots holding 7.6 MB of stylesheet text; decisions 4350 and 4351)**: `PORTAL.sheets` (in the page's first script, `templates/shell.html`) gives a root its stylesheets as named sheets in their order (`put(root, name, text)`: a view's `view`, `seg`, `prefs`; a window's or a screen's `base`, `own`; the show's `pz-plbrand`, `pz-pltiles`; the divider's `dvd`), adopted where the browser can (one `CSSStyleSheet` a text, shared), else as `<style data-sh>` in the same order. Adopted sheets stand after a root's `<style>` elements, so whatever a root adds after its sheet goes through `put` too, never a `<style>` of its own beside an adopted sheet; `named(root, name)` stands where code kept a style element; `text(root)` and `sheets(root)` are what a root wears, for a picture, a file or a copy (`present/export.js`, `present/show.js`, `views/lib/widgets/heads.js`, `shell/views.js`). Never copy `css-portal`'s text into a root.

## The tour deleted; Settings' Help row reads "How to" (step CS1, observation 397)
- **The owner (19 December 2026)**: "Delete the concept of tour, and in the settings, on the highlighted section, rename that as "How to"
  instead of "Help"." Chosen: the tour "Delete from the codebase"; the rename "Button reads How to". Deleted: `tourStart`, `tourOffer`,
  `STOPS`, `PORTAL.shell.tour` and `tourOffer` (`shell/archive.js`), its start on a first open (`shell/shared.js`), Settings' Tour button,
  "Take the tour" in Help and on the manual's page Keyboard shortcuts (`helpview.js`), the `.tour-*` styles, their keyframes and shadows,
  the kept value `portal.tour` (the workspace's `settings.tour`), its words in three languages and every check of it (the walkthrough's
  lines that set `portal.tour` to keep the tour away). Settings' Help row keeps its name, Help; its one button reads "How to" (Comment
  faire, Cómo hacerlo) and opens the manual, its line "What each tool is for and the keyboard shortcuts. Also the ? key."; the ? key and
  F1 stay (the bar's ? left the bar by observation 401, below). An older line that names the tour (its stops, its offer, `seenTour`) is
  history.

## The owner's logo alone at the top (step CS1, observation 394)
- **The owner (19 December 2026)**, with a logo attached (a blue folded "M" with "Studio" written across it in script, 897 by 819,
  transparent): "Change the Madav Studio logo on the top of the application to the attached logo, and remove the text "Madav Studio".
  The Logo also follow on a phone as well." Chosen: "Everywhere the M shows" (the top bar on a computer and a phone, the Ask Madav
  tile, the assistant panel and the installed app's home-screen icons all take the new logo; a downloaded file shows none since step
  TH-F, observation 473); "As tall as the buttons" (32 px in the bar, the bar's height unchanged).
- **The bar's start**: the link to the front page (`#portal-brand`, `.bar-brand`, `templates/shell/bar.js`) holds the logo alone, the
  picture the settings name (`mark`, handed to the page as `PORTAL.mark`), as tall as the bar's buttons (`--ctl-h`: 32 with a mouse,
  a finger's 44 by touch, where the phone's square key holds it whole, `object-fit: contain`), its width by its shape. The product's
  name as the build gives it is the link's `title` (on hover) and its `aria-label` (a screen reader), never words on the bar; a
  downloaded file's bar holds no logo (step TH-F, observation 473: "Every download, delete"). Round step R1's
  "a small M at its start beside 'Madav Studio'" is replaced; the trail's first step stays put away (`crumb-home`).
- **The pictures**: the owner's file is kept as given, `assets/app/logo-original.png` (658 KB, the source; never shipped in the
  page). The page carries small copies made from it once and committed (the build never resizes: it stays byte-identical and uses no
  optional library): `assets/app/mark.png` (the logo trimmed to its shape, 96 high: the bar, the assistant's head, its button and its
  big breathing logo, Ask Madav's tile), and the installed
  app's icons `icon-180.png`, `icon-192.png`, `icon-512.png` composed as before (the logo centred on a black disc, transparent
  corners, inside the disc's safe circle). Each a palette PNG with its soft edges kept. The home's band (`band-logo.webp`,
  `band-mark.png`) is the band's own picture, a user's to change, and is left as it was.

## The home's and a presentation's tools in the page; the ? off the bar (step CS1, observations 401 and 402)
- **The owner (19 December 2026)**, introducing it as "important and sensitive", with a screenshot of the home (1440 wide, light): the
  Help icon (?) at the top bar's right marked in red; the pencil, Present, Download, the data icon and Actions and decisions marked in
  green, an arrow from them down to the row above the documents, its tip just left of "All · Dashboards · Presentations": "On the main
  screen, remove the help icon from the top bar and all the sections highlighted in green. Move it below as shown." Then with a
  screenshot of a presentation's page of slides ("Organization", 16 slides): "slides page - same / remove your documents sections".
  Chosen: the Help icon "Off the bar on every page"; a phone "Phone stays as today"; "Every page of a presentation" (its page of
  slides, a slide being read, its cover and its closing); "Your documents" "Delete its code".
- **The ? off the bar**: no Help icon on the top bar of any page, in the phone's three-line sheet ("The app" holds Theme and
  Settings) or at the right end of the editing screen's top line (`ed-help` and its sheet's "The app" deleted). `help` is no id of
  `PORTAL.barplan` any more (`END` is Theme and Settings), the bar's `portal-help`, `CAN.help` and its wait for the Help's file are
  deleted, the manual no longer lights a bar button as it opens, and its own demonstrations draw the bar without a ? (the entry "Find
  your way in the Help" says Settings' How to, the ? key and F1, its film clicking Settings). Kept: the manual itself, Settings' Help
  row and its "How to", the ? key and F1, everywhere they worked (also over the editing screen). It replaces plan step H1's "one ?
  the last icon at the right of the bar on every page, the same on the editing screen's top line".
- **The home's own tools in its row** (a computer and a tablet with a mouse): the tools of the top bar left of Full screen (the pencil
  that arranges the home, Present, Download, the eye list Arrange Home Page, Actions and decisions) stand in the home's one row of the documents (observation 120), at the left of All · Dashboards · Presentations,
  in the bar's order, each the house's icon button named on hover, their counts and dots with them; the search keeps the left, New the
  right, the row one row at 1440 and 1024 (`PORTAL.rowfit` measures them as part of the row). The home's top bar holds the logo, Back
  and Forward, Full screen, Theme and Settings; while the home is arranged its Undo, Save and Cancel stay on the bar where they were,
  the pencil lit in the row.
- **A presentation's own tools on its first line**: on a presentation's page of slides (its own and a section's page drawn as slides,
  and a presentation put away), a slide of one's own read, its cover and its closing, the same tools (with
  Review and its dot, Saved views where the page has them) stand at the right end of the page's first line under
  the bar, as a dashboard's actions stand at the right of its title's row (plan step DT1): a section's and a put-away presentation's
  title row (its `.hd-x`), a presentation's head (`.dk-head`), a slide's or a cover's line `.xp-top` after the presentation's arrows.
  The top bar holds the logo, Back and Forward, the trail, Full screen, Theme and Settings.
- **One code, the bar's own buttons**: the plan says which (`PORTAL.barplan.plan({ kind, can, narrow, down })`: with `down` true and
  not `narrow`, everything the bar would show left of Full screen but Undo, Save and Cancel is answered as `down`, in the bar's order;
  a phone's answer unchanged); a view that holds a place hands it to the bar each time it draws (`PORTAL.shell.barDown(place)`, the
  place given a `<slot name="bar-tools">`); the bar's own buttons, with their handlers, counts, dots and names, stand in `#portal-down`,
  a light child of the view's host slotted there (`display: contents`), never a copy; they go back to the bar on every other page; a
  show that takes the pencil gives it back by painting the bar again as it ends (`present/shapes.js`). Its look: `.bar-dn` (the bar's
  gap, at the right end of its line; at the left of All in the home's row), hidden where nothing stands in it; `#portal-down` keeps
  the bar's own accent ink (`--acc-ink`, which a view's host lights otherwise), so the buttons are exactly the bar's icon buttons at
  rest and under the pointer, their counts and dots too (the owner's standing rule, observation 404).
- **"Your documents" deleted from a presentation's pages**: the way back over a section's page of slides, over a slide
  read (with its arrow, "Your documents" or the section's name), over a cover or a closing (the presentation's name) and over a put-away
  presentation is deleted from the code (`views/home.js` `section`, `endPage`, `shelvedPage`; `views/lib/slide.js`); the bar's Back,
  the trail and the logo lead there. Kept on purpose: the editing screen's own trail ("Your documents" in `E.kick`), the home's folder path ("Your documents › …") and the
  words of the list (still read there).
- **A phone and a tablet** (`PORTAL.phoneNav`): unchanged; the three-line sheet holds the tools ("This page"), the places stand hidden.
- **What it replaces**: plan step U7's "the same on every page" holds for every other page (a dashboard, a page of the
  portal), whose bar is unchanged but the ?; plan step H1's ? on the bar and the editing screen's top line.
- **Checks**: `tools/check-barplan.mjs` (11: no Help anywhere; 12: `down`), `tests/test_help.py` (no ? on the bar or the top line),
  `tools/check-split.mjs`, `tools/check-help.mjs` (the manual's scene clicks Settings), the walkthrough block "CS1: the home's and a
  presentation's tools in the page (observations 401 and 402)", and the older blocks brought to it (U7, U9, U14, H1, DT1, PT1, the
  slide read, the cover, a section's slide, Your documents): the manual opened by F1 where they clicked the ?.

## A delete in the house's delete colour (observation 404, CS1)
- **The owner (19 December 2026)**: "As per the house theme design, delete is supposed to be red. Why can't you follow the house theme design for any UI changes?" Every control that deletes (a menu row `.mn-bad`, a source's Remove `.bad`, the arranging tile's bin `.fa-tb.fa-del`) is in the bad colour (`--bad`), at rest and under the pointer; a new control is checked against the house's own component for its kind (a delete in `--bad`, a main button `pz-go`, a field the one field, a row of choices the one rail) before it is reported.

## The logo and Back take you home; a back arrow on every page (observation 431, CS1)
- **The owner (20 December 2026)**: "Clicking on the Madav logo or the back arrow should take you to the homepage. Every page should have
  a back arrow." (The owner had opened a folder on the home and thought the dashboards were gone: since observation 406 a folder's path
  starts at its own name.)
- **The logo**: a click on the bar's logo (`#portal-brand`, `templates/shell/bar.js`) always opens the home at its top, out of any
  folder, from every page, also on the home inside a folder where the address does not change. One code: the logo asks the home to leave
  its folder (`PORTAL.shell.homeTop`, set by `templates/views/home.js`; the home is made first when the page was opened elsewhere), then
  the link goes to `#home` as before and the page stands at its top. The kind chosen and a search stay as they were.
- **Back from a folder**: the bar's Back steps up one folder a click in a folder inside a folder, then to the home's top
  (`PORTAL.shell.upFirst`, observation 406, kept).
- **Back on every page**: the bar's Back stands on every page; on a page with nothing before it in the shell's trail (one opened by its
  own address) the home is put before it (`homeFirst` in `templates/shell/views.js`), so Back is never disabled there and leads to the
  home (Forward back to the page); only the home's top with nothing before has no way back. A file of chosen pages and a page alone keep
  theirs. The Help manual's full-page view and the editing screen keep their own Back at their head's left.
- **Back on a window opened from a window** (one code, `templates/win.js`, `PORTAL.win`): a window opened from another window wears, at
  the start of its head, the head's own icon button (the house's `.ib`; the Colours and icon windows' quiet `.cw-ib`) with the bar's back
  arrow, named "Back": it shuts the window by its own Close or Cancel and shows the window it came from. It comes two ways: a window
  that opens while another stands open (a chooser or the Colours window over a window: the one beneath shows again); and a place inside a
  window that shuts it and opens the next says, just before, how its window opens again (`PORTAL.win.from(fn)`: every row of Settings,
  `fromSet`; every action of Your data sources). A window opened from a page keeps its × alone (the bar's Back is on the page).
- **A phone and a tablet** (`PORTAL.phoneNav`): their bar and windows are the phone's own (observation 371: every window has a back key
  there); nothing is added to them, and `PORTAL.win.from` hands their back key the same way back (`PORTAL.phoneSheet.from`).
- **Checks**: the walkthrough block "CS1: the logo and Back take you home (observation 431)".

## The Brand colour kept when the browser's storage is full (observation 438)
The owner (20 December 2026): "Today, in the settings, if I am trying to change the band color, the application is not allowing me. I
select a color, and I click on the "Use This" button. It reverts back to the default color." Then "fix issue"; chosen: "Keep it, and say
so". The cause: when the browser's small store for the page is full, `applyPrefs` could not write `portal-prefs` and said nothing, so
the colour showed for the visit and was gone at the next opening.
- **Kept twice** (decision 4990): `applyPrefs` (`templates/shell/settings.js`) writes `portal-prefs` as before and, when the colour
  changed, `accent` into the browser's database `portal.prefs` (store `prefs`, key `accent`; `accDb`); "" when the build's colour is
  chosen again, so the two never disagree.
- **Read back** (decision 4991): as the page starts, when `portal-prefs` holds no colour, `portal.prefs` is read and its colour is put in
  force by `accentUse` (a moment of the build's colour may show first); a colour chosen meanwhile wins.
- **The visit's colour** (decision 4992): `PORTAL.brand.app(hex)` keeps the colour in memory (`ACC` in `templates/brand.js`) and
  `accent()` answers it from then on, so a later rewrite of the company's values (Admin Control, Web address) keeps it too.
- **Said when lost** (decision 4993): when neither store can keep it, the note at the foot of the page (the app's `.wt-note`, `#acc-note`)
  reads "Your colour could not be kept" and "This browser's storage is full. The colour shows until the app is closed.", with Close; in
  French and Spanish (`WORDS`). Nothing else changes; with storage free the row behaves as before.
- **Checks**: the walkthrough blocks "Settings compact (step N5)" and "Madav by default (round step R1)".

## The band's logo grows with its box (observation 439)
The owner (20 December 2026): "When I increase the size of the logo in the hero section, why is the logo not proportionally increasing
its size? The whole objective of increasing is being defeated." Then: "If you see, there is enough space on the logos' top and bottom.
The user should be able to expand the logo size until the band's maximum... It's a bug." Then "Fix logo size now".
- **The cause and the fix** (decision 4994): the plain band's rule `.brand.front .brand-logo{max-width:240px}` (96 px on a phone) also
  held in the arranged band, because it outranked the stage's own rules, so a logo box pulled wider than 240 px kept a logo of at most
  240 px. The arranged band's rule is now `.hero-stage>.hero-it>.brand-logo{width:100%;height:100%;max-width:none}`: the logo is its
  box's size, drawn whole; the box itself is sized by `PORTAL.filelook.kit` as before. The plain band (and its phone row) is unchanged.
- **Checks**: the walkthrough blocks "the front page's band", "The band: its own pencil, one Picture or icon place" and "The band as a
  small canvas of one's own objects".

## A dashboard's tabs wrap; its tools fold into a ⋯ (observation 440, 20 December 2026)
The owner: "I think tabs and right column icons are overlapping. Let's move tabs as a row below the title. Below tabs will be filters for
that tab, and the icons stay in the same row as the title." Chosen: many tabs "Wrap to a 2nd line" (every tab always visible, no
sideways scroll of the tabs); a narrow window "Move icons under three dots with more options." (in place of the words giving way or a
sideways scroll).
- **Two exceptions to "One row of controls everywhere" (U16)**: a dashboard's tabs, in their own row under the title (`.xp-tabrow`),
  wrap to a second line and further: `PORTAL.rowfit` fits every other tabs' strip as before and leaves that one alone
  (`.wg-tabs:not(.xp-tabrow > .wg-tabs)`, `templates/rowfit.js`). A dashboard's title row never scrolls sideways: its
  tools that do not fit go on a second line (step FX21, observation 488); the full rule in `docs/reference/kpi.md`, "A dashboard's title row holds the page's tools".
- **The steps go on further lines too (step FX17, decision 5786; the owner, 23 December 2026, observation 481: "Even for steps, I want it on the
  second line, not a scroll. A scroll is not friendly. When the size becomes smaller, reduce the width of the step.")**: a dashboard's row of steps
  (`.wg-steps`) never scrolls sideways, on a phone neither: each step gets narrower first, down to its least (120; 88 at 760 and narrower), its number
  always there and its words cut by "…", then the steps go on a second line and a third. The arrow back stands first, the arrow on beside the last
  step. The stylesheet does it alone, so the show and a downloaded file have it; `PORTAL.rowfit` marks the row `two: "all"`.
- **One ⋯ on the row (step FX12)**: the tools' box (`.xp-top`) is kept from drawing to drawing while the title's row round it is made anew, so each
  new row's fitter found the ⋯ of the row before and took it for a tool: the fitter first takes away every ⋯ that is not its own.

## An empty tab's box at every width (observation 448)
Found by 440's worker on 21 December 2026; the owner: "Capture and fix it". A tab with no tile showed its box "No KPIs in this tab yet…"
one column of twelve wide at 641 and 390 px (66 px), because the box (`.empty.wg-none.w12`, `templates/views/lib/widgets/reading.js`)
took its width only from `.wg-grid>.w12`, which holds from 1000 px up, while a tile (`.wg-row`) spans twelve at every width.
- **The fix** (decision 4995): `.wg-grid>.wg-none{grid-column:1/-1}`: the box is the grid's whole width at every size, as a tile is.
- **Checks**: the walkthrough blocks "A dashboard in the slide's editing screen (plan step U1)" and "440: a dashboard's tabs on their
  own row"; an empty tab measured at 1440, 641 and 390 px.

## A long note of the top bar on a phone wraps under the bar (step S19b, decision 5161)
- **The owner (21 December 2026, S19's choice 2)**: "Wrap under the bar": on a phone a long note of the top bar wraps under the bar for
  its four seconds and is read whole. It replaces decision 4953's cut with … on a phone (a finger cannot hover, so the end of a long note
  was never read there). At 640 pixels and narrower the note (`#shell-note`, `.bar .tools>.note`) stands under the bar across the whole
  width, on the bar's own ground with the bar's line under it, its words wrapping (`templates/shell.css`); nothing runs past the window
  and the page under it does not move; after its four seconds it is gone, as before. A computer and a tablet are unchanged: the note
  stands in the bar's one row, gives way, cut with … and whole on hover (4953). The walk's block "S19b: a long note of the top bar".

## A slide's pager on a phone's bar; a dashboard's own tools in its head on a tablet (observation 449, 21 December 2026)
Two points the workers of 443 and 445 left, answered by the owner (`docs/observations.md`, "After 442 to 447 merged"):
"a slide read on a phone still has a row above the slide holding only the pager"; chosen **"Phone too"**: "the pager stands on a phone's
bar as on a tablet, and that row goes". And "a dashboard's own title-row tools (Play, Read it to me, …) still go into the three-line
sheet" on a tablet; chosen **"Yes, same as home"**: "on a tablet they stand on the page's bar or head where they fit, as the home's do".
- **The pager on a phone's bar** (decision 5170): `pgPaint` (`templates/shell/bar.js`) asks only `PORTAL.phoneNav`: on a phone too a
  slide read, a cover or a closing shows `#portal-pager` on the bar and its first line, holding the pager alone, goes (decision 5111's
  rule); it replaces decision 5112's "a phone keeps the pager on its own first line". A computer is unchanged.
- **The phone's tight bar** (decision 5171): the mark, Back, the page's name, the pager, Add and the three lines on one row, every key
  44 square by touch; at 640 and narrower the pager's count has no least width and no gap round it, the bar's tools never shrink while
  the pager shows (`.bar .tools:has(>.bar-pager:not([hidden]))`, `templates/shell.css`), and the name gives way with … (the top bar's
  row of `PORTAL.rowfit` gives the name no least width there, `barLeast` in `templates/rowfit.js`): about 42 px at 390.
- **Narrower than 380 the name stands hidden** (decision 5172): its room would hold one letter and its …, so it is hidden
  (`visibility:hidden`, its place kept) and the slide's own title, right under the bar, says it; nothing runs past the screen at 360.
- **A dashboard's own tools in its head on a tablet** (decision 5173): on a tablet (`PORTAL.tabletNav`, 641 to 1366 by touch) the title
  row's `.xp-top` (since step FX21 the bar's own tools first, then Play this dashboard, A lens, Dive in, a source's
  way, PHN3a) stands in the page's head as on a computer (`templates/styles/portal.css`: hidden at 640 and narrower alone); the page's
  filters stay behind the bar's Filters key and every other piece of observation 367 is as it was.
- **What does not fit goes on a further line** (step FX21; it replaces decisions 5174 and 5175, the fold into the sheet): the three-line
  sheet of a tablet's dashboard keeps Full screen, Theme and Settings, as a presentation's does (observation 444). A phone is unchanged.
- **Checks** (decision 5177): `tools/check-barplan.mjs` (449's checks of `more`); the walkthrough blocks "Observation 449: a slide's pager
  on a phone's bar too" (360x780, 390x844 dark, a computer at 1440) and "Observation 449: a dashboard's own tools in its head on a
  tablet" (820x1180 light and dark, 1024x1366 dark, 1366x1024, a narrow tablet window with a long title, 390, 1440); observation 443's
  block no longer expects a phone's first line.

## A tablet's bar holds the page's tools (observation 445, 21 December 2026)
The owner, from an iPad, the bar's three-line sheet on the home ringed in red with an arrow up to the bar's keys; chosen **"Tools on the
bar"**: "on a tablet the page's tools stand on the bar and at a presentation's head's right end as icons, as on a computer; the
three-line sheet keeps only what does not fit; a phone unchanged. It narrows observation 367 (the phone's navigation carried to a
tablet) for the bar's tools." This section builds the bar; a presentation's head is observation 444's.
- **What a tablet is** (decision 5130): the one rule of decision 5120, `PORTAL.tabletNav` (`tbOn()` in `templates/shell/bar.js` asks it:
  a screen worked by a finger, no hover, 641 to 1366 wide). Everything else of observation 367 (the tab bar,
  pages that slide, large titles and glass, the touch feel, the Filters key, Add on the bar, New on the home's bar) stays as it is.
- **The rule** (decision 5131): `PORTAL.barplan.plan` takes `fit`, the places the tablet's bar has for the plan's keys: Undo, Save and
  Cancel (and the home's Switch light and dark) take theirs first, as on a phone; every other tool a phone puts in the sheet stands on
  the bar in the bar's own order when all fit (no three lines, not `small`); else as many as fit less one, the three lines take the last
  place, and the sheet holds only those past them (its keys still press the bar's own buttons). Without `fit` a phone's answer is the
  same as before. With 444's `tablet` (a presentation's page that holds a place), its own tools stand in its head (`down`) by 444's rule
  and `fit` is not used there; the home and every other page take `fit`, a slide read too (its first line goes up with its pager, 443), so its tools stand on the bar where they fit (decision 5134; 444's walk block reads them on the bar or in the sheet, each once).
- **The places measured** (decision 5132): `tbFit()` reads the bar's row: its width less the mark, Back and Forward,
  at least 160 px for the page's name (`NAME_MIN`) and the keys of their own (New, Filters, Add, a note), divided by a key and its gap
  (`--ctl-h`, 44 by touch). The bar is painted again when New or Filters is handed to it, when one of the keys of its own
  shown by the paint changes the room (once), and on a resize (a tablet turned).
- **Seen**: at 1024x1366, 1366x1024 and 820x1180 the home's pencil, Present, Download, Arrange Home Page, Actions and decisions, Full
  screen, New, Switch light and dark and Settings on the bar, no three lines; a dashboard at 820 its tools on the bar and the three lines
  for the rest (Full screen, Switch light and dark, Settings, the title row's own); at 641 the first tools and the three lines; a phone
  (390) and a computer (1440) unchanged.
- **With 443's pager, never twice** (decision 5133): the bar's `#portal-pager` is a key of its own for `tbFit` (counted at its own
  width), so a slide read holds the pager and the tools on one row at 820, 1024 and 1366; a slide's first line that keeps another tool
  stands without its own `.slv-pager` while the bar's shows (`pgPaint`, `.slv-pager[hidden]`), and gets it back with the bar's gone.
- **Checks**: `tools/check-barplan.mjs` (445's five checks), the walkthrough block "Observation 445"; BX5's check of observation 367
  now asks for the three lines only where a tool does not fit (820, not 1180).

## A presentation's tools at its head on a tablet (observation 444, 21 December 2026; decisions 5120 to 5126)
The owner sent a screenshot from an iPad (IMG_0590): a presentation's page of slides, its head row's right end ringed in red, empty. On a
computer that place holds the page's own tools (step CS1, "The page's own tools in the page"); on a tablet they stood only in the
three-line sheet. Chosen (with 445): **"Tools on the bar"**: "on a tablet the page's tools stand on the bar and at a presentation's head's
right end as icons, as on a computer; the three-line sheet keeps only what does not fit; a phone unchanged. It narrows observation 367
(the phone's navigation carried to a tablet) for the bar's tools."
- **What a tablet is (decision 5120)**: one rule, `PORTAL.tabletNav` (`templates/shell/head.js`, beside `PORTAL.phoneNav`): a screen
  worked by a finger from 641 to 1366 px wide, `(min-width:641px) and (pointer:coarse) and (hover:none) and (max-width:1366px)`, that is
  the phone's navigation wider than a phone. A phone (640 and narrower) is never a tablet; a computer with a mouse is neither. Every place
  that asks what a tablet shows asks this one rule (observation 445's home bar too).
- **The plan's answer (decision 5121)**: `PORTAL.barplan.plan` takes `tablet`; with `narrow`, `tablet` and `down` on any page but the home
  it answers the phone's plan (the bar's three lines, `small`) with the computer's `down` (everything the bar would show left of Full
  screen but Undo, Save and Cancel), and the sheet's "This page" without those; `menu` stays while the sheet holds anything. A phone's
  and a computer's answers are unchanged (`tools/check-barplan.mjs`).
- **Where they stand (decision 5122)**: the same place as a computer's (`PORTAL.shell.barDown`, `#portal-down` slotted, `.bar-dn`): the
  right end of the first line of a presentation's page and a section's page of slides (a slide read: decision 5127); the
  bar's own buttons with their handlers, counts and dots, 44 high by touch (the house's touch size).
- **What the three-line sheet keeps (decision 5123)**: Full screen, Theme and Settings (and Forward while it works); nothing is left out.
- **The home's row is not touched (decision 5124)**: the documents' row's place (`.docs-dn`) is never handed `tablet` here; what the
  home's bar shows on a tablet is observation 445's.
- **A tablet turned or a window resized (decision 5125)**: the bar paints again when `PORTAL.tabletNav` changes, as it does for
  `PORTAL.phoneNav`.
- **A slide read on a tablet (decision 5127, with observation 443's "pager up")**: a slide read, a cover or a closing whose first line
  holds its pager (`.slv-pager`) loses that line on a tablet, its pager on the bar's row; so the page's tools are not moved into it
  (`tablet` is not handed where the place's row holds a pager) and stay in the three-line sheet: the pager shows once and the slide
  starts higher. A presentation's page of slides and a section's page of slides, which have no pager, hold the tools at their head.
- **Checks (decision 5126)**: the walkthrough block "Observation 444" at 1024×1366, 1366×1024 and 820×1180 with touch, light and dark
  (a presentation's page, a slide read with the bar's pager, the home's row, the sheet) and a phone at 390.

## A slide's pager on a tablet's bar (observation 443)
The owner (21 December 2026, part 9 capture, IMG_0591, chosen "Off the slide, pager up"): "a slide read shows its pager "‹ n / N ›" on
the bar's row, and the row it had of its own goes, so the slide starts higher". On a tablet the bar's tools stay on the bar
(`PORTAL.phoneNav`), so the first line of a slide read (`.xp-top`, `templates/views/lib/slide.js`; a cover's or closing's,
`templates/views/home.js` `endPage`) held the pager alone, an empty band between the bar and the slide.
- **The bar shows the page's pager** (decision 5110): on a tablet (`PORTAL.phoneNav` and wider than 640) the bar's `#portal-pager`
  (‹, the count, ›; `templates/shell/bar.js` `pgPaint`) stands first among the bar's keys, before Add and the three lines, wherever the
  page shown has a first line's `.slv-pager`; its count is the page's (`.slv-at`: "n / N", "Cover page", "Closing page") and its arrows
  lead where the page's lead (`#slide-prev`, `#slide-next`), greyed where the page's are; the page's own pager stays in its root.
- **The first line goes when the pager is all it holds** (decision 5111): `pgPaint` hides that `.xp-top` (`.xp-top[hidden]` in
  `templates/styles/portal.css`) and gives it back as soon as the width is a phone's or the screen a computer's; nothing else of the
  view changes.
- **A phone and a computer unchanged** (decision 5112): a phone keeps the pager on its own first line (that line holds the pager alone
  there too, as it did on a tablet: reported, not changed); a computer's first line holds the pager and the page's own tools.
  Since observation 449 ("Phone too", decision 5170) a phone shows the pager on its bar as a tablet does; a computer unchanged.
- **Checks**: the walkthrough block "Observation 443: a slide's pager on a tablet's bar" (1024 by 1366, 1366 by 1024 dark, 820 by 1180
  with touch; a phone at 390 and a computer at 1440 unchanged).

## A pop-up in the middle, the page behind still (observation 455's rule, first given to the band's panel by observation 454, 21 December 2026)
The owner: "The pop-up screen has to be in the center of the screen, and when the user is working on that, only that screen changes, not
the background." One rule for every pop-up that asks for it, **`PORTAL.popMid(card)`** (`templates/shell/head.js`; decision 5252): the card
(`.fl-pane.pop-mid`, shell.css's block "a pop-up in the middle") stands in the middle of what the screen shows between the bar and the
tab bar, read from the visual viewport (`--pm-top`, `--pm-h`, followed as a keyboard comes and goes), the tablet's sheet width (540) at
most, and scrolls inside itself (`overflow:auto`, `overscroll-behavior:contain`); while any such card stands the page holds still
(`html.pop-still`: the viewport does not scroll or bounce; a wheel or a finger outside a part of the card that scrolls is not taken), and
the bar stays where it stands. `release()` gives the card back to its own place and the page free when the last one goes. In this step
only the band's panel on a tablet asks it; observation 455 across the app is a later step that gives it to each pop-up.

## Every pop-up of the app, the page behind still (observation 455, 21 December 2026; decision 5260)
- **The owner (21 December 2026)**: "Whenever there is a pop-up, for example, the band, when I'm trying to change the pop-up, the
  background screen also changes. Also, with the pop-up, I'm unable to scroll. The pop-up screen has to be in the center of the screen,
  and when the user is working on that, only that screen changes, not the background. The back screen bubbles." And: "Want these issues
  to be reviewed across the application, not just one case."
- **One rule, `PORTAL.popMid`, given to every pop-up by itself** (`templates/shell/head.js`): as a pop-up comes into the page or shows
  (a window `.pz-back`, the Colours and icon windows `dialog.cw`, `dialog.icp`, Actions and decisions and Review `.ac-box`, Settings and
  the bar's menus `body > .menu`, a phone's sheet `.bm-sheet`, and Ask Madav where it is a sheet over the page, a phone) it is handed to
  `PORTAL.popMid(card, { stay })`, and let go as it goes, hides or shuts (`PORTAL.popMid.sync`, one observer of the page); no place calls
  a rule of its own. While any stands the page holds still (`html.pop-still`; on a computer its scroll bar keeps its room, `pop-gut`,
  so nothing shifts sideways), a wheel or a finger moves only a part of the pop-up that scrolls, sideways too, inside a view's root too,
  and a word typed moves nothing behind it; what a pop-up scrolls never carries on into the page (`overscroll-behavior:contain`).
- **Where each stands**: a window in the middle of what the screen shows (its veil laid over the visual viewport, `.pz-back.pop-hold`,
  so above a keyboard; on a touch screen its card no taller than that); on a tablet (`PORTAL.tabletNav`) Actions and decisions, Review
  and Settings in the middle between the bar and the tab bar (`MID`, `.pop-mid`), Settings at its own width; on a computer Settings and
  Actions and decisions stay at the bar's key that opens them, as a menu does; a menu stays under its key everywhere; **a phone's windows
  keep rising from the foot (step PHN6)**: the owner's words of observation 455 were said of an iPad, and a phone's sheet from below is
  the phone's own way, chosen in PHN6. The band's panel on a tablet asks it itself (observation 454).
- **The work panels stay free (observation 451, "Work panels stay")**: a side panel docked beside a page (Ask Madav, Your front page, the
  band's panel on a computer and a phone, the editing screen's right panel) leaves the page free beside it and scrolls itself; Ask Madav
  holds the page still only on a phone, where it is a sheet over the page.
- **The close rule is unchanged**: `PORTAL.away` (observation 451) shuts a pop-up at a press elsewhere; on a touch screen a finger that
  starts outside a pop-up without a veil shuts it, as before.
- The walk block "Observation 455: every pop-up in the middle or its own place, the page behind still, the pop-up scrolling itself".

## A pop-up stands out from the page in the dark face (observation 456, 21 December 2026; decision 5261)
- **The owner (21 December 2026)**: "Also, can you make a little variation in the color of the pop-up and the backend? Both look the same
  dark black. It's very difficult to visualize and work on it." Chosen "Lighter panel, dim page"; "reviewed across the application".
- **Three values of the house theme, nothing in a stylesheet** (`themes/house.json` `faces`, `engine/theme.py` `FACE`): `pop` (a
  pop-up's, a panel's and a window's ground: dark rgb(46,44,40) over the page's rgb(23,21,18)), `popLine` (its firmer edge: dark
  rgba(233,228,220,.30) over the page's lines at .11) and `veil` (the dim laid over the page behind: dark rgba(0,0,0,.62), light
  rgba(0,0,0,.45), the light windows' veil as it was). The light face gives `pop` and `popLine` as `initial`, so there each keeps its
  own ground and edge (`var(--pop, <its own>)`): the light face is unchanged but for the dimming.
- **Where**: a window's card (`.pz-card`), Actions and decisions and Review (`.ac-box`), Settings (`.menu.set`), every menu (`.mn`, the
  same line in both stylesheets), the one side panel and a phone's sheet (`.fl-pane`, `.bm-sheet` and its glass), the Colours and icon
  windows (`.cw-card`, `.icp-card`).
- **The page dimmed by one rule on both faces**: a window's veil (`.pz-back`), a phone's sheet's veil (`.bm-veil`, before a fog of the
  page's colour) and the Colours and icon windows' backdrop are `var(--veil)`; Settings, Actions and decisions, Review and a pop-up in
  the middle, which have no veil of their own, dim the page under them and under the bar (`body::after`, a press goes through it to the
  page and shuts them by `PORTAL.away`); a menu under its key and a work panel dim nothing. This changes the light face's sheets (a dim
  where a fog was), Settings and Actions and decisions (now dimmed behind) and the Colours window's backdrop (.32 to .45).
- The walk block "Observation 456: in the dark face a pop-up stands out from the page: a lighter ground, a firmer edge, the page dimmed".

## Whatever a click opens shuts at a press elsewhere (observation 451, 21 December 2026; decisions 5242 to 5246)
- **The owner (21 December 2026)**: "Next, this bug is across all three: laptop, phone, and iPad. When a user clicks on something, if the
  user clicks somewhere outside of that window, somewhere on the screen, or clicks on a different icon, the previous should go away.
  Currently, across the application, if a user clicks on a specific icon tile, the expectation is to go back and click on it again to
  cancel it. It should be seamless, like any other application. If a user clicks somewhere else, that should go away." Chosen "Work
  panels stay": the editing screen's right panel and the Ask Madav side panel stay open while the slide or the dashboard is pressed and
  close with their ×; everything else closes on a click elsewhere or another key. (IMG_0602: Settings opened over the list of KPIs out of
  range, the two stacked.)
- **One rule, `PORTAL.away`** (decision 5242; `templates/away.js`, the page's script `shell-away` right after the boot and a part of the
  playing slice, `engine/build/slice.py`): `open(box, { by, shut })` when something opens, `done(box)` when the place shut it itself.
  A press (a pointer's, a finger's, a pen's; heard on the document before anything else, through every view's own root) that is not
  inside what is open nor on its opener shuts it by its own `shut`; opening another shuts what is open unless it was opened from inside it
  (a list in Settings stands with Settings); a press on its own opener is that key's (its click toggles it); a new address shuts
  everything, what says `stay` apart (decision 5423, below); a box taken out of the page is let go. The fault of IMG_0602 was that each key stopped its click and each place waited for
  a click to reach the document.
- **What follows the address itself stays** (`stay`, step FX5, 22 December 2026, decision 5423): the show's Transitions and Options draw
  themselves again for the slide an arrow leads to (`showPaint`), so a new address leaves them open, as before 451, which had shut them; a
  press elsewhere, another key and the end of the show still shut them. The show's small cards (the lens and dive, Read
  it to me) belong to one slide and go with it.
- **What a key on a panel's own ground opens stays with the panel** (step FX10, 22 December 2026): the things an entry's `by` gives as a
  function are its own ground (the band's panel on a tablet: the stage, the top line, the rail), so a press on them shuts nothing, and what
  such a key opens (the Text chip's menu) does not shut the panel as it opens; `of` says where a thing stands that no key opened (a right
  click's menu on the band). A press really outside still shuts both. In the editing screen every menu, gallery and the list of Insert a
  figure is handed to the rule by the one menu since step EN2 (`PORTAL.menu`, asked by `menuOpen` in `editor/steps.js`; `menuHeld` before).
- **What stays** (decision 5243): a window over the page with its veil (`.pz-back`, `aria-modal`) is no press elsewhere for what it covers
  (the Colours window a tile's palette opened); such a window kept its own way (its veil, its ×, Escape) until observation 457 handed it to
  the rule (below). The work panels are never handed
  to the rule. Escape keeps each place's own handling.
- **Every place moved onto it** (decision 5244): Settings, its lists (`setDrop`, the
  font list) and the Download menu (`shell/settings.js`), Actions and decisions (`shell/archive.js`), the pill Add's rail (`shell/rail.js`),
  the basket's menu (`shell/basket.js`), every sheet from below (`PORTAL.phoneSheet`: the ≡ sheet, a tile's sheet, the Filters' sheet,
  the show's ⋯), the portal's own dropdown list (`shell/views.js`), the
  Templates screen's theme list and menu (`shell/templates.js`), the home's menus (`views/home.js`: a tile's three dots, a folder's,
  New), the sorter's menu (`sorter.js`), a table's filter menu (`canvas/tabletools.js`), a dashboard's bar panel (Saved
  views: `widgets/heads.js` `barPop`) and a slide's (`views/lib/slide.js`), a tile's three dots (`widgets/headdraw.js`),
  its form picker (`widgets/heads.js`), a tab's menu and "From a layout" (`widgets/kpi.js`), the stickers' tray (`widgets/model.js`), a
  series' colour (`widgets/lines.js`), a filter's list and Add a filter (`PORTAL.kpiHost.filters`), a chart's card on a touch screen
  (`tapCard`), the editing screen's menu (`editor/steps.js` `menuAt`), and the show's Transitions, Options, the lens
  and dive (`present/`). A new place that opens through one of these, or calls `PORTAL.away.open`, has it by itself.
- **A filter's list** (decision 5245): it goes at once; the page is told (`done`, else `press`) once the press ended, unless the press
  drew the page again (another filter's list opened, a click in the page), so a press on another filter opens that one at once.
- **Left as they are** (decision 5246; the windows and Review since handed to the rule by observation 457, below): a window with a veil
  already shuts at a press on its veil (Download, the chooser, Bring in's window); the one Bring in offer (`templates/bringin.js`, the Data Factory's file) already shuts at a press outside it; a downloaded
  file's own lists (`viewer.js`); the home's empty search (it shuts at a tap away by its own rule, observation 368 (d)); the editing
  screen's slide filter bar keeps its own click as well (`editor/pagefilt.js`, now also the list's rule).
- **Checks**: `node tools/check-away.mjs` (the rule against a stand-in page); the walkthrough block "Observation 451: whatever a click or a
  tap opens shuts at a press elsewhere or on another key" (a computer 1440, an iPad 1024 by 1366 by touch light and dark, a phone 390, the
  home).

## A window shuts at a press outside it, "Keep and close" (observation 457, 21 December 2026; decisions 5270 to 5276)
- **The owner (21 December 2026)**: "I clearly said: whenever there is a pop-up or a window, when I click outside of that pop-up or anywhere
  on the screen, it should go away. Even now, the system is expecting me to go and click on the cross button to close that window. It
  should behave like the industry standard. Clicking anywhere else should take it away. Example: I'm trying to change the band color of the
  hero section. I have the pop-up, and I click outside. The pop-up should go." Chosen "Keep and close": a press outside a window with
  changes not yet confirmed keeps them and shuts the window (Undo takes them back); no question before it shuts.
- **Every window goes through the one rule** (decision 5270): `PORTAL.away.open(card, { win: true, shut })`, `card` the window's box inside
  its veil. Opening a window shuts nothing under it and nothing opened over it shuts it; a press anywhere outside the card shuts the top
  window alone, with what was opened from inside it, never the window under it; a new address leaves a window to its own act. No window
  listens to its own veil any more: every window of `card(title, lines, buttons, out)` (`shell/documents.js`: Admin Control, Web address,
  Design themes, Rename, Save as…, Archived and recently deleted, Restore, the upload windows…), Match the columns,
  Bring your figures, a source's own windows (`pgWin`), the Download and Presentation windows, the start window, the chooser's galleries,
  Arrange Home Page and Everything on this dashboard (`eyelist.js`), Put it on a website, From a description, the icon window, a downloaded
  file's Help, Dive in, and the engine's (a KPI's window, A new chart, Edit the figures, Figures of your own, About this data, the lines
  behind a figure).
  (Step NW1: Save as is out of the code; "The New screen; Save as out of the code", `docs/reference/templates.md`.)
- **What a press is** (decision 5271): the press is let go where it began; a finger dragged on the veil shuts nothing, and the page behind
  stays still (observation 455). A press on the veil is spent on shutting the window: its click never reaches the page under it.
- **What is kept** (decision 5272): a field still being typed in gives its words first. What was changed of a thing that is there is kept as
  the window's own button keeps it, when that button could be pressed: Web address (one the rule refuses stands again as it was),
  Rename, a source's column kinds and a renamed column, Edit the figures, a KPI changed in its window, a living block's and a shape's
  figures, an icon changed, a note on a tile, a tab's name typed. What a window only offers to do (make, bring in, place what is picked,
  delete, restore) is done by its button alone: there a press outside is its Cancel. A change kept at once (Admin Control's switches, the
  eye lists, the themes, the order of the pages presented) stays kept.
- **Undo** (decision 5273): where the screen has an Undo of its own (a dashboard, the editing screen) the change is one step of it; else the
  one message at the foot (`PORTAL.shell.kept(undo, gone)`, `shell/settings.js`; since step EN9 made by `PORTAL.said`, eight seconds): "Your
  change is kept", Undo. A source's change opens the page afresh: the data before stands in the record `watch-undo:kept` and the note comes back
  after it (`portal.kept`, this tab alone); the record goes with the note.
- **The band's panel** (decision 5274): `#hero-pane` is handed to the rule with what is its own (`heroOwn`: the band it arranges, the bar's
  Undo, Save and Cancel, the panel's divider), on a computer, a tablet and a phone; a press anywhere else, or a new address, is its Done,
  and the note's Undo puts the band back as it stood before it was arranged. A press on the band goes on arranging it.
- **Other pop-ups that waited for their key** (decision 5275): Review (its pins, and the page while a tile is chosen, are its own; a comment
  half written waits for the next time), a tile's note and a new tab's name; "Reading the file" shuts and the reading goes on (its Cancel
  alone stops it).
- **Escape, and a watched folder's menu** (decision 5277; found by the audit EN1, observation 459): Escape shuts what the rule holds, the
  last opened first and that one alone, when no place answered the key itself; by the place's `esc` where it hands one, which is its Cancel
  (a window, a note, a tab's name: Escape keeps nothing), else by its `shut` (the band's panel: Done, with the note's Undo). A search
  field with words is cleared first. So a page filter's list, "Add a filter" and every window of `card()` answer Escape now, which they did
  not. The menu of a watched folder (`shell/watched.js`) is handed to the rule and keeps no listener of its own.
- **Left as they are** (decision 5276): the two work panels of observation 451 (the editing screen's right panel, Ask Madav); the Colours
  window (its backdrop is Cancel); Bring in's window and its offer (`templates/bringin.js`, the Data Factory's file; the offer is the one small card since step EN3) and the show's list of slides, which already shut at a press outside by their own way; the manual, a whole page and no window.
- **What the app says at the foot is no press outside (step FX19, 23 December 2026, decision 5796)**: the message (`PORTAL.said`, `#said`)
  stands over a window, so a press on it, its Undo above all, leaves the window as it is; a list or a menu opened from the window shuts, as
  at any press elsewhere.
- **Checks**: `node tools/check-away.mjs`; the walkthrough block "Observation 457: a window and the band's panel shut at a press anywhere
  outside them" (a computer 1440 by 900, an iPad 1024 by 1366 and a phone 390 by 844 by touch).

## The one window (step EN6, observation 459, rows 6 and 19 of the audit EN1; decisions 5625 to 5634)
- **The owner (21 December 2026)**: "Make windows one", after a mock; offered and not taken: leave the small questions as they are. "Add a
  chart" is the model. Every window over the page has its title and a line under it, a × at the corner, full screen beside it on the large
  ones, its buttons at the foot's right with the main one last, and the page behind only dimmed (the charts' own blur and green tint are
  gone). A window with nothing to confirm has no foot. Its size, what it holds, its buttons' words, observation 457's closing rule and a
  phone's sheet stay. And row 19: the two windows to type figures are one window round the one grid.
- **One maker** (decision 5625): `PORTAL.win.open(o)` in `templates/win.js` makes the veil (`.pz-back`), the card (`.pz-card`), its head
  (`.pz-top`), what it holds in one part that scrolls (`.win-b`) and its foot (`.pz-foot`); nothing else does. A place hands it values and
  nodes: `title`, `line`, `lead`, `tools`, `body`, `foot` (its buttons, the main one with the class `pz-go`), `said`, `full`, its size by its
  own class (`cls`), and what its closings do (`esc`, `out`, `key`, `closed`); it is handed back `w` (`el`, `body`, `line()`, `buttons()`,
  `close()`...). The full list is at the head of the file. Its look is two blocks, word for word in `shell.css` and `styles/portal.css`
  (`tests/test_win.py`): "the one window" and "the one window on a phone and a tablet".
- **Where it stands** (decision 5626): over the page; in a view's own root (`root`: a chart's windows, whose insides wear the page's look), the
  same window, a phone's sheet too (`PORTAL.phoneSheet.look`, `PORTAL.popMid`, asked by the maker); over everything, in the browser's top layer
  (`top`: the Colours window and the icons, which open over a window or a presentation).
- **How it shuts** (decision 5627): the × and Escape are its Cancel (`esc`, else it shuts); a press outside is the place's own (`out`), else
  the same. A search with words in it is cleared first by Escape; a list opened from inside it goes first. The Colours window alone stands
  apart from the rule (`apart`): its backdrop is its Cancel. "Reading the file": its × and Escape put the progress away and the reading goes
  on, as a press outside does; its Cancel alone stops it.
- **The foot** (decision 5628): the place names its buttons; one that names the main one first is turned round, so the main one is always
  last. Where the only button was Close, or a Cancel beside choices that act at once, there is no foot: its × says it. What a window says of
  what is chosen (`said`) stands at the foot's left.
- **The line under the title** (decision 5629): the words that led each window; where a window had none a short one was added, in three languages.
- **Tab stays inside the window** (decision 5630), as Bring in's did.
- **Figures typed** (decision 5631): `PORTAL.figuresWin` (`views/lib/widgets/model.js`, beside the grid it holds) is "Figures of your own" and
  "Edit the figures": each hands its title, its words and what its button and a press outside do.
- **Its ground** (decision 5634): in the light face the panel's, on every window (the page's own stood on the page's cream before); in the dark face
  observation 456's lighter ground. Nothing inside a window paints the page's ground as a band of its own.
- **What is no window** (decision 5632): the editing screen, the Help and a theme's Preview (each the whole screen, no veil, no card), a
  phone's sheet (`PORTAL.phoneSheet`), the panels at the side (Actions and decisions, Review, Ask Madav), the small cards from a button. The
  file's own viewer opens its eye list in the one window: `win.js` is in the playing slice.
- **The guard** (decision 5633): `tests/test_core_engine.py`, `windows`: a veil, a card, a head or a foot of a window, a modal dialog, the top
  layer or a window handed to the closing rule outside `templates/win.js` fails the checks.
- **Checks**: `node tools/check-win.mjs` (`tests/test_win.py`); the walkthrough block "EN6: one window for the whole app".

## One menu for the whole app, and the one dropdown of themes (step EN2, observation 459, 23 December 2026; decisions 5610 to 5616)
- **The owner**: "I don't want separate engines... I want one engine for similar objects that is used across."; on the menus "Make menus one";
  on the themes "The dropdown everywhere" (`docs/briefs/EN1-audit.md`, part 8, rows 1 and 12). What a person sees and every place with what it
  keeps: `docs/briefs/EN2-build.md`.
- **One builder, `PORTAL.menu`** (decision 5610; `templates/menu.js`, the page's script `shell-menu` right after `shell-away`, and a part of the
  playing slice, `engine/build/slice.py`, so a downloaded file's heads have it): the box `.mn`, its lines `.mn-r`, its placing and its keys, for
  every menu, dropdown and list that opens from a key, on a slide, on a dashboard, in the Data Factory and round them. A place says what its
  lines are and what each does (`open({ by, rows })`); it builds no box, places none and hears no key of its own. HT7's block of the stylesheet
  is what it wears; a family keeps only its width and how high it may grow.
- **Three habits, the same everywhere** (decision 5611): the arrow keys walk the lines and go round, Home and End reach the first and the last (a
  grid of tiles by its columns with Up and Down); a menu stands under its key, over it where there is no room below, and never covers it, as low
  as the room needs with its own scroll (a right click's stands at the point); a press elsewhere, on another key or Escape shuts it, Escape
  gives its key the focus again. Shutting is `PORTAL.away` alone: a menu keeps no listener of its own on the page.
- **It stands over everything** (decision 5612): the browser's top layer where there is one, so a tile, a window or a slide drawn small never
  cuts it; it stays in the root it was put in, so it wears that root's styles. It moves with its key as the page scrolls and goes when its key
  has left the window. Settings alone may place itself (`own`: a phone's window from the foot, a tablet's card in the middle).
- **What stays as it was**: every line, word, icon, note, tick, switch and act; the font list's search; the phrase box's typing (its field keeps
  the focus, the arrows light a line, Enter and Tab take it: `typed`); a chart's three dots on a phone open the sheet from below, its lines the
  menu's own (`PORTAL.menu.box`); galleries (forms, shapes, transitions) keep their tiles in the one box.
- **A small card that is no list of lines** (decision 5613; for steps EN3 and EN5): `open({ by, box, walk: false })` gives a card of words, a field
  and buttons the same box, placing, Escape and press elsewhere, and leaves its arrows to its fields; `out` is what a press elsewhere does
  instead (keep what was typed), `esc` its Cancel, `again` opens it anew from the same key, `stay` on a line keeps a list to tick open.
- **The theme is one dropdown wherever it is chosen** (decision 5614): `thDrop` (`PORTAL.shell.themes.drop`): a swatch, the name, "The default",
  "Manage themes…". A slide's right panel (the row Wears, `#ed-sl-wear`), a dashboard's (`#ed-dt-wear`), Settings, the Templates screen, Make it
  beautiful (`#dk-themes`) and the assistant's card of a presentation (`KIT.themes`). House stands first where a dashboard chooses alone; "No
  theme" only where a plain slide can be made. The cards of themes are deleted from the codebase: `themeTiles`, `slThemeRow`; never a second
  way to choose one. "Manage themes…" leaves the place as its own Done or cross does and opens Settings > Design themes.
- **The guard** (decision 5615): `tests/test_core_engine.py` fails where a box `.mn` is made outside `templates/menu.js` (a planted case proves
  it) or `thDrop` twice; `tests/test_menu.py` that every family opens through it; `node tools/check-menu.mjs` the pure rules (where it stands,
  the line a key leads to) and the keys against a stand-in page.
- **What is not a menu and stays its own** (decision 5616): the side panels, windows,
  phone sheets, the icon and colour windows (since step EN3 the show's cards and Bring in's offer stand on this box too, below), and a page filter's list, which stands in the filters' own card (its box is
  `PORTAL.menu.box`'s; the list to tick, a table's column's included, is step EN5's).
- **Checks**: `node tools/check-menu.mjs`, `tests/test_menu.py`, `tests/test_core_engine.py`, `tests/test_away.py`; the walkthrough block "EN2: one
  menu for the whole app, and the one dropdown of themes".

## One small card, one panel Saved views, one gallery of transitions (step EN3, observation 459, 23 December 2026; decisions 5662 to 5669)
- **The owner**, on the audit's rows 2, 3 and 11 (`docs/briefs/EN1-audit.md`, part 8): "Make cards one", the show's cards too; "Make panels one"
  (Saved views alone: Needs attention leaves the app, observation 477); "Make it one". What a person sees and every place: `docs/briefs/EN3-build.md`.
- **A small card that opens from a button is `PORTAL.menu.card({ by, title, kids, ... })`** (decision 5662; `templates/menu.js`): the menu's box
  (`.mn.mn-card`), its placing and its closing rule, with the menu's own options. A place hands what the card holds and nothing else: it makes no
  box, places none, keeps no listener and hands nothing to `PORTAL.away`. The card is as wide as what it holds (a place may cap it in its
  stylesheet), stands by its own button inside the screen, and by `else` where that button does not show (a phone's keys in a sheet).
- **Keep and close** (decision 5663; observation 457): a card with a field hands `out`, what a press elsewhere does: a note is kept, a tab is added by
  the name typed, nothing typed only shuts; Undo takes it back. **Cancel and Escape drop it** (a promise made to the owner, checked in the walk):
  they only shut the card, so nothing typed is ever kept by them.
- **A colour of a chart's legend is the right panel's one round swatch** (decision 5664; `palette` in `widgets/lines.js`): the panel's own row in the
  card, showing the colour in force; the Colours window has any colour and the app colour in its foot; Standard colour gives the chart's own.
- **The show's cards** (decision 5665; `pzCard`, `pzUp`, `pzShut` in `present/show.js`): Options, Transitions, Time, A
  lens and Dive in, each over its own button, one at a time. A key pressed in one goes on to the show (`keys`), so an arrow still leads to the
  next slide; Options, Transitions and Time stay as the slide changes (`stay`); Escape shuts the card and the show stays; Time's month stays
  as it was set when its card is shut. In a downloaded file the handle of time keeps its own place (observation 271).
- **Saved views is one panel** (decision 5666; `PORTAL.sviews.open`, `widgets/svpanel.js`, beside its pure rules in `sviews.js`): a dashboard and a slide hand their views and what each act
  does; the star shows where a place hands `star` (a dashboard alone).
- **The gallery of transitions is one** (decision 5667; `transGal` in `present/shapes.js`, asked as `PORTAL.shell.present.look.gallery({ now, own, travel,
  cols, pick })`): "As the presentation has it", then every transition in its group, one size of picture, its whole name (a long one onto a
  second line, never cut). The editing screen shows it as a menu's gallery, the show in its card with direction, speed and its two buttons.
- **The guard** (decision 5668; `tests/test_core_engine.py`, `small_cards`): a card handed to the closing rule by its own place, put in the top layer or
  made as a small dialog anywhere but `templates/menu.js` fails the checks, and so does a second maker of Saved views or of the gallery; what is
  no small card is named there (the window, the sheets, the panels at the side, a filter's list until step EN5, a table's column's card).
- **Measured from the window's edge** (decision 5669): a menu or a card that grows after it opened (its words in another language) is measured at
  the left edge and then placed, so it never stands past the window's side.
- **Checks**: `node tools/check-menu.mjs`, `node tools/check-away.mjs`, `tests/test_core_engine.py`, `tests/test_away.py`; the walk's block "EN3: one small card".

## What the app says, made once (step EN9, observation 459, rows 16 to 18 of the audit EN1; decisions 5635 to 5639)
The owner (22 December 2026): "I don't want separate engines... I want one engine for similar objects that is used across." On the audit's
rows: 16 **"Foot everywhere"**, 18 **"Make it one"**, 17 **"Join all three"**.
- **One file, `templates/said.js` (`PORTAL.said`)**, its look in `templates/shell.css`; the
  armed button wears its own, set on it and taken off again, whichever root it stands in;
  no other file makes a message, a "click again" or a notice (the core engine's guard, rule b; `tools/check-said.mjs`).
- **The message, `say(words, o)`**: what was just done, one at a time, at the foot in the middle, eight seconds (longer only where a place
  waits for something, `ms`), over whatever stands there: a phone's and a tablet's tab bar, "+ Add", the insert bar, a sheet, a notice. The
  words stay each place's own. "Saved" stays in the editing screen's top bar; Undo and Redo in the bars and Ctrl+Z stay.
- **How a place says what was done, and its Undo**: it calls `PORTAL.said.say("...")` right after the change (the shell's `say`, the editing
  screen's `say` and a dashboard's `state.said` lead there). Where the change was a step of a line of `PORTAL.history` made with
  `back` (the document's own Undo), the Undo stands beside the words by itself (`PORTAL.history.just`, a step of the last 800 ms). A place
  with no line hands `undo` (the home's folders and Recently deleted, "Your change is kept"); a hint says `undo: false`; `redo` stands beside
  "Undone: ..."; `acts` are ways on ("Open the slide"), before Undo.
- **Two places that speak in the same moment are both heard** (a dashboard's "On Slide 1" and the shell's "lies over what stood there"): their
  sentences stand in the one message; the same place speaking again takes its own words back.
- **An Undo never takes back another step**: a further step takes the Undo off the message (the words stay), a step taken back elsewhere
  takes the message away (`PORTAL.history.moved`), and so does another page.
- **"Click again", `sure(button, words, title)`**: the words stand on the button itself, in red, four seconds, then the button is as it was; one
  that is only an icon grows for that moment; a line of a menu says it on itself and the menu stays (`again` on a line of `menuAt`; `confirm`
  on a panel's button). What deletes with a window ("Delete it now?") or at once with Undo stays so.
- **A notice, `corner({ id | src, kind, title, of, line, more, acts })`**: at the corner until it is answered (a watched folder, the drive, a
  colour that could not be kept); `cornerOff(id)` takes it away.
- **A downloaded file** carries `said.js` in its slice: a chart's head says there what it says in the app, in the same place.

## One drag in every list (step EN10, observation 459, row 14 of the audit EN1; decisions 5655 to 5659)
The owner, after the mock: **"A line everywhere"**; offered and not taken: things make way everywhere.
- **One file, `templates/reorder.js` (`PORTAL.reorder(box, o)`)**; no other file puts a thing elsewhere in its list by a drag of its own (the
  core engine's guard, rule b; `tools/check-reorder.mjs` its pure rule `put`). It carries its own look: the line in the app's accent, three
  pixels, and a faint copy that follows the pointer while the thing itself stands paler in its place.
- **What shows where it lands is a line between two things**: above or below in a list, left or right among tiles. Which of the two is read
  from the page (a thing with another beside it, or with room for one, is a tile), never told by the place. Nothing makes way, nothing
  lights up; under a veil no thing answers the pointer meanwhile. A folder's card that takes a tile lights as before (`onto`): that is what
  it is dropped on, no place in a list.
- **Alt and an arrow move it in every list**, by the same rule and the same change as the drag, and what had the focus in the thing has it
  again. The small up and down arrows press the same step (`step(el, by)`).
- **A finger**: a small grip drags at once; anything else once a finger has rested on it 350 thousandths of a second (as a tablet's own
  drag did), so a list and a page still scroll; a tile's title is no small grip (`rest`). The menu a resting finger asks for waits, and
  comes if nothing was dragged. Near an edge the list scrolls along. Escape lets go and nothing is moved. The click that ends a drag opens nothing.
- **A place says only what is its own**: which things (`of`), by what (`grip`), which go together (`keys`: the slides chosen), beside which
  (`to`: a tile among its own tab's), where a drop there really puts it (`aim`: a section after another's last slide), and its change
  (`order` or `land`). It says what was moved by `PORTAL.said.say` right after.
- **The lists**: the page of slides, the charts proposed; the strip's slides and sections; the list of everything (while editing, and its
  window for a presentation, a dashboard, the home and a downloaded dashboard); the timeline's steps; a dashboard's tiles in rows and its
  tabs; the home's tiles, pinned tiles, folders, a tile's blocks and their figures, the order of the front page's blocks; the pages to
  present and to download.
- **Not a list**: a thing moved on a canvas, a tile put at a place of a free dashboard, a divider, a sheet; a file dropped (`PORTAL.bringin.zone`).

## One list of values to tick (step EN5, observation 459, row 4 of the audit EN1; decisions 5670 to 5675)
The owner: "I don't want separate engines... I want one engine for similar objects that is used across."; on this row **"Make lists one"**
(`docs/briefs/EN1-audit.md`, part 8). Every place with what it keeps: `docs/briefs/EN5-build.md`.
- **One file, `templates/ticks.js` (`PORTAL.ticks`)**, in the page's script `shell-menu`, right after the menu. The page filter's list is the
  model and did not change: a search, a figure beside each value, the chosen ones ticked, Clear and Done; a tick acts at once and nothing
  ticked shows everything. `box(o)` gives the list to a place that stands it itself (a page's filter row and a phone's sheet as
  `PORTAL.kpiHost.pop`, the Data Factory's grid); `open(o)` opens it from a key on the one menu (`PORTAL.menu`), its foot always in sight.
- **A place hands values, never a list**: `list` ([key, figure, words]), `on`, `toggle`, `clear`; the list asks `on` again after each press, so a
  change the place refused is never shown as ticked. Lines of its own stand over and under it (`above`, `below`: a way back, a sorting, conditions).
  A place that draws itself again at a tick hands one object `keep` each time: the words typed, the scroll and the value in hand stand again.
- **The search stands over more than eight values** (`PORTAL.ticks.MANY`), the cursor in it but on a touch screen; the arrow down leads from it to
  the first value and Enter ticks it.
- **A chart's own filter** (its funnel, "A new chart", the right panel) offers what the page filter offers: the values with a line under the
  chart's other filters of its own, each with how many, the largest first, the months in their order; a value kept that the data no longer has
  stays, to be taken off (`offers` in `views/lib/widgets/options.js`; an option's `opts()` gives [value, words, figure]).
- **Escape on a page filter's list** is `PORTAL.away`'s alone: a page keeps no listener of its own for it, so the key has the focus again.
- **A table's column** keeps its own list until the data build's table engine asks this one (`TICKS_LATER` in the guard).
- **Checks**: `node tools/check-ticks.mjs`, `tests/test_ticks.py`, the guard's rule b (`tick_lists`), the walkthrough block "EN5: one list of values to tick".

## The house's icon button, written once (step TE2a)

`.ib`, the icon button (its size, corner, edge, ground, icon, hover, pressed, at rest), stood in `templates/shell.css` alone. A view stands in a
shadow root of its own, which the shell's stylesheet does not reach, so the formula bar's button, Undo and Redo on a data source's page were
the browser's own grey square buttons from the day they were built. The block is `templates/styles/ib.css` now, put by `templates/shell.html`
before both stylesheets, so whatever a place says after it wins. In the views it is worn by those three and by a slide's Earlier and Later
(`.slv-step`, which has a look of its own and keeps it); a filter's cross on a phone (`.fs-x`) stands in the shell and always had it. The
walk's block "TE2a" holds that no button of a data source's page in edit mode is the browser's.

## The rows of a window are the panel's (step EN8, observation 459, row 10 of the audit EN1: "Make rows one"; decisions 5686 to 5695)
The owner (22 December 2026): "I don't want separate engines... I want one engine for similar objects that is used across." Of the rows of
choices inside a window, after a mock: **"Make rows one"** (offered and not taken: the show's options keep their own).
- **One builder, `PORTAL.panel.rows(rows, opts?)`** (`templates/panel.js`): the right panel's own rows with no card round them, for a window, a
  gallery's side or a small card: `{ el, paint(), measure() }`. A row is values as in the panel (`ctl`, `label`, `opts`, `when`, `off` ...) and may
  hold its own `get()` and `set(v, o)`; it is painted again after every change. A place hands values, never a row of its own.
- **How they stand**: the names at the left in one column (as wide as the longest, measured in the language in use), every bar of choices one
  width on one line, the panel's one switch. On a phone a bar that has no room stands under its name, the window's whole width, no word cut.
- **An explanation is a small quiet line under the name** (`line`), or under the control where it follows what is chosen (`under`).
- **A switch's row is one press** (promised to the owner): the whole row, name and line included, flips it, at a computer and by touch, so it is
  never harder to hit than the show's larger switch was (42 by 24); on a touch screen the row is a finger's reach.
- **Where**: the show's options, the sides of the Shapes, Steps and Controllers windows (`PORTAL.chooser`), the icon window, Bring in's "What to
  make" and "Your drive", the Download window (the cover's three fields, Steps on a slide), Save as a template, Save as a layout (a slide, a
  tab), Rename, A new presentation, Put it in a presentation, Make it beautiful's changes, Put it on a website, Match the columns,
  A column of your own, Join, Rename a column, Copy, the names in New data source and Make a dashboard, and the rulers' card.
  (Step NW1: Save as is out of the code; "The New screen; Save as out of the code", `docs/reference/templates.md`.)
- **Not these**: Settings keeps its own list (the owner); a table is no list of rows (Admin Control, New data source's columns, Column kinds); a window's ways
  at its top are its rail.
- **Two grids for the panel** (asked by the data build for its panel of cells, `docs/briefs/EN8-notes.md`): `ctl: "tiles"`, icon tiles with one
  short word (`kind` "acts", "one" or "many", `cols` 2 to 4, three on a phone, `off` greys one with its reason on hover and on a press), and
  `ctl: "samples"`, two to a row, each writing `sample(ctx, key)` on its first line in the Title font over its word, one chosen. Tab reaches
  each, the arrows, Home and End walk the grid. (A third kind, `line`, several groups of icons on one line, went with step PV1: nothing asked for it any more.)
- **A tile that only says something (step CC1, section 17's coordinator's yes of 23 December 2026)**: `still(ctx, key)` on a row of `tiles` or `samples`; a tile it answers true for is a `div` of the same class, size and place, read as text
  by a screen reader: no role, no `aria-pressed`, never the chosen look, no hover, no hand (`.pn-still`); a press does nothing, the arrows pass over it, and a row of such tiles alone takes no stop. A tile's word (its second value) and its hover (its
  fourth) may be functions of ctx: `paint()` writes them again on the tile that stands, so its name follows and the caret stays. A row that says neither is drawn as before. First asked by a column's card (`docs/reference/data-column.md`).
- **The panel comes after the shell** (step WL1): a window with such rows opens through `PORTAL.late.ask("shell-panel", ...)`, never before it stands. A
  downloaded HTML presentation carries the panel (`shell-panel` is a `data-part`), since it carries the show and its options.
- **The guard** (`tests/test_core_engine.py`, `rows_own`): a switch, a row's box or a dropdown beside a name made outside `panel.js` fails, a
  planted case for each; what is named there is not a row: Settings' two lists, and three switches that stand beside another control inside
  one field of a row the panel makes (Play through time, Then and now, As a backdrop).
- **Checks**: `node tools/check-panel.mjs` (`tests/test_panel_rows.py`), `node tools/check-chooser.mjs`; the walkthrough block "EN8: one kind of
  row in every window, one small card to start from".

## A greyed button's key in the phone's sheet (step BU1, 24 December 2026)
- **A key of the phone's sheet looks as its button does**: `PORTAL.phoneSheet.key` (`templates/shell/head.js`) carries `aria-disabled` and the button's reason as the key's title; it is drawn as a
  disabled key is, and a press shuts the sheet and presses the button, which says why. Met on "A lens" at 390 px on a dashboard of twelve months. Held by the walk's block "BU1".

## A figure field in hand holds what is typed (step HF2, point F333, 24 December 2026; decisions 10005 and 10006)
- **What was wrong**: a gauge, a bullet or a living block with a target; all chosen in the field and 0.75 typed: it became 185,000.75 (a living block 2,500,000.75). The first 0 was no target to the
  keeper (a gauge needs one above zero; a living block read 0 as "none"), the panel was painted, and its painter wrote the kept or the automatic figure into the field under the hand; ".75" was then
  typed after it. It stands since the panel's figure field writes the keeper's figure into a field that has the keys whenever the two differ (step S4, 9 December 2026), met by every keeper that
  refuses or replaces a figure half typed.
- **The rule, in the panel alone** (`numField` of `templates/panel.js`): a field that has the keys and was typed in (`hand`, set at a key, let go at Enter, when the field is left and at More, Less
  and the arrow keys) is never written into by a paint. When it is left it says what is kept: the figure its keeper holds after the put, which is the one typed, or the one before where the keeper
  refused it (the keeper says why), or the automatic one where the field was emptied. No screen and no keeper works around the painter.
- **A figure with an automatic one** (a living block's Target, Each icon, Each coin and the figure of its colour rule: `bkAuto` of `templates/editor/blocks.js`): above zero it is kept as typed; an
  empty field (`none` on its row) gives the automatic one back; a 0 gives nothing back and changes nothing: once typed whole, "This figure is above zero. Empty the field for the automatic one."
  A gauge's and a bullet's target has no automatic figure: a 0 and an empty field are refused in the engine's own words, the target before stays.
- **A figure half typed is refused without a word**: the 0 on the way to 0.75 is no target, and its reason ("A gauge needs a target above zero.") was said at that key and stood over the figure
  typed after it. A chart's option refused while it is typed (`o.live`) says nothing, on a dashboard (`templates/editor/dashpanel.js`) and on a slide (`chPut`, `templates/editor/drawing.js`); typed
  whole (Enter, the field left) the reason is said, in the reader's language.
- **Where a figure rests at 0** (icons, the days since, the break-even crossing: their own target is none; any other whose figures give it none) a 0 typed there is that none, taken without a word; only
  where the app has a figure of its own above zero is a 0 refused. Asked of the block as it stands, its own figure left out (`bkRests` of `templates/editor/blocks.js`), never by a list of kinds: a list named two
  of the three (the two reviews' finds).
- **Held by**: `tools/check-panel.mjs` (two fields whose keepers answer as a gauge's and a living block's do, typed key by key; red without the rule: 185,000.75 and 2,500,000.75), and the press of
  F333 in `tests/points.json` (a gauge and a bullet on a dashboard, icons, a break-even crossing and a progress bar on a slide; Undo, a reload, the downloaded page). Two figures typed in one field within 0.9 seconds
  are one step of Undo (`BURST`, `templates/history.js`), so the press waits a second where it means two steps.
- **What is typed in a field is kept for the thing the field was opened for, once, never for another (step PN2d, 26 December 2026; the owner: "Mend typed figures now", observation 546)**:
  the browser says "change" as a field loses the keys, and by then a press on another thing has chosen it; it says it again after Enter. So `templates/panel.js` (`handOf`, `leave`) holds
  the one field typed in (`HAND`); a place that chooses something else as the pointer goes down keeps it first, once it knows what was pressed (`PORTAL.panel.leave()`: the editing screen's
  canvas, a gradient's stop); what the browser says afterwards of a field already kept, of one nothing was typed in, or once the panel stands for another thing (`opts.who()`, handed by the
  editing screen), is let go; the panel is painted once more as such a field is left. For every field of every panel, a figure, words, a slider's figure, a gradient's stop, a place's own.
- **The press that follows a typed figure always reaches what it pressed (step PN2d, from its review)**: a figure is never kept before the press is read. Keeping a column's width or a table's
  rows lays the sheet anew: kept as the pointer went down, the cell pressed was gone, the press lost, and the next words typed over the heading that stood in hand. So a sheet (`mousedown`), a
  tile (its click) hear the browser's own "change" in its time; a cell of a slide's table is known by its row and column before `leave()`; the strip is not drawn anew between a press on it and
  its click (`E.stripIn`, `templates/editor/screen.js`). A new place that chooses on `pointerdown` works out what was pressed, then calls `leave()`, then chooses.
  Held by `tools/check-panel.mjs` and the walk's block "PN2d".

## A held arrow stops when the pointer lifts (step HF2, point F348, 24 December 2026; decision 10008)
- **What was wrong**: one click on the More arrow beside an empty "Target or limit" of a chart, and the target counted on by itself without end (4, 12, 20 ... 920); every chart chosen
  afterwards got a growing target of its own, and all of it was kept: saved, and in the downloaded page ("Target 31,000" in the check). The arrow's first step gave the chart a target where
  none was; the rows that wait for a target then show, so the panel was laid anew and the arrow pressed was no longer on the page. `holdStep` (`templates/panel.js`) heard the pointer lift on
  that arrow alone, so the lift was never heard, and its timer stepped on for good, writing through the panel's keeper into whatever was chosen. It stands since the held arrow (step S4,
  9 December 2026) met a field whose step lays its panel anew (a chart's options in the panel, step R18, #173).
- **The rule, in the one place**: a held arrow hears the lift at the window (the pointer up or cancelled, the window left), wherever the pointer is by then; and a timer whose arrow is no
  longer on the page, or is greyed, stops itself, so nothing can be written by an arrow left behind. One click is one step; held, it steps on while the arrow stands and stops at the lift.
  Where the first step lays the panel anew, the hold ends with that step: the next press steps on from there.
- **Held by**: `tools/check-panel.mjs` (a field whose first step lays its panel anew: one click is one put; a hold stops at a lift beside the arrow; an arrow taken off the page steps no
  more: red without the rule, 11 puts after one click), and the press of F348 (More, More, Less, Undo and Redo one step each, two other tiles chosen and left as they were, Save, a reload, the
  downloaded page).

## The charts to choose from, drawn larger (step CT1, observation 525; decision 10073)
The owner (25 December 2026), of the gallery in the card Chart of a chart's right panel: **"remove the background tile and show those charts a little bigger, like it was shown before. Keep it inside the big tile line now."** Chosen: A of the mock `docs/briefs/mocks/chart-tiles.png`.
- **A grid says that its icons are drawings**: `art: true` on a row of `tiles` (`gridOf` in `templates/panel.js`, the class `pn-art`). Each stands 28 px high and 34 wide with nothing behind it, in the middle of its tile, its word under it, a word on two lines
  too; the tile stays 64 px high, with its edge, its chosen look and its greyed look, and three rows stand whole. One rule in `templates/shell.css` ("a grid whose icons are drawings"), never one by a gallery's id and never `!important`.
- **Asked by the charts' gallery alone** (`chartTop` in `templates/editor/pane.js`, so a dashboard's chart and a slide's): every other grid of every panel keeps its 16 px icon on its small tinted tile. Create a chart (its charts drawn live) and the head's list
  of forms (22 px, on one line) have looks of their own and are untouched.
- **Checks**: the point C55 (`node tools/points.js C55`, whose word "art" measures such a grid), `node tools/check-panel.mjs`.

## The right panel in the new form, for a pane that asks (step PN1b, 24 December 2026; decisions 6040 to 6059)
- **The owner (24 December 2026)**: "the right panel that we developed for data source has a similar theme. That is something that we will extend to the rest of the right panels." On the mock of the text's panel (`docs/briefs/mocks/panel-text.html`): "Yes, the text's panel is right, go ahead". The form is his of 23 December (step PV1, `docs/reference/data-sheet.md`): the heading on top, under it tiles of one size from left to right, four in a row, an icon or a sample over a short word, one brand colour, even gaps, rows that end at the edge. Nothing a person has today is lost.
- **One list of the panes that wear it (6040, 6041)**: `PORTAL.panel.TOP` in the one builder (`templates/panel.js`), by the card table's kind of what the pane is for. A place hands that kind as `opts.of` (the editing screen: `paneKind`), `PORTAL.panel.wears(kind)` answers, and `opts.form: "top"` asks outright. Step PN1b put `text` on it, alone: a text chosen on a slide, a text tile in hand on a dashboard, a text of a theme's page and of the band (one kind, the same cards; a maker never asks the surface). A pane of the list has every card laid in the form, a shared card too (Size and position, Effects, Arrange), so no panel stands half new. Every other pane is laid exactly as before, by the rule of step PN1 above (a name at the left, its controls at the right), until its own step adds its kind. A footer's text (`foot`), a title and a subtitle (`head`) are kinds of their own and wait. A later step adds its kinds to the list and nowhere else.
- **Every kind of row is laid by the builder, never by a card (6042)** (`fullOf`, `fullRow`, `choiceOf`): a choice of any kind ("seg" as a row of buttons, as picture tiles or acting by itself, "flags", "acts", "words", and "tiles", "samples" as before) is the panel's tiles, 64 high, four to a row at the usual width, a drawing over a word, the chosen one lit by the accent; a "num" and a "font" are half a line, so two short ones stand side by side; a "pair" is its two figures side by side, each with its letter; a "turn" is its figure and under it the quarter turn and the two flips as tiles; a "slider" keeps its figure beside it; a "colour" is the default, the theme's colours and the Colours window's own circle last, as in the table's panel (6048); a "file", a gradient's "stops", a "text" and a "custom" are as wide as the card under their name; a "switch" and a "place" are a whole line, the words at the left; a "button" whose name says what its words say has no name over it. A `custom` row that says `sub` (an effect's line, a recipe's line) is the heading of the rows under it: its name at the left in the title's face, its small control at the right, a line over it (6046). A heading is as high with its give-back arrow as without (6054).
- **A short word under a tile, the whole word on hover (6043)**: a row says `short: { value: word }` where a choice's word does not fit two short lines in English, French and Spanish, and `pics: { value: drawing }` where a choice had no drawing (a drawing's paths, a function, or an icon of the app's one set by its name); with neither, the choice's own word and its first letters. The row's own word stays what a hover and a screen reader say. A short word that needs a shorter word of its own in another language, or whose plain entry of the word list means another thing, ends in U+2060, never seen (`templates/shell/languages.js`). The builder of each step proposes the short words in a table in its pull request, for the owner to read.
- **A sample stands on the ground it is drawn for (6055)**: a row whose drawings wear colours of their own says the ground they are made for (`ground(ctx)` -> `{ c, dark }`). In a pane that asks, their tile shows that ground where the app's face is the other one (`.pn-smp-l` in the dark face, `.pn-smp-d` in the light face, `--smp`; the stylesheet decides by the face); where the faces agree the tile's own chip stays, and a pane that does not ask is not reached. A text style's "Aa" and a word style's "A" wear the colours of the theme's light face (the canvas's palette), so the editing screen says a light ground for them: the slide's own where it is light, else white (a dark slide, a dashboard's tile). So in the dark face a sample reads as on a light slide, and in the light face nothing changes. Found by the hand check of the dark face: on main the samples of Body and Plain read 1 and 1.1 to 1 there.
- **An effect's sample too (6056)**: the tiles of Effects, a shadow's and a reflection's presets and On the words say the same light ground, because a shadow is dark and cannot be seen on a dark tile; what such a sample draws in the panel's colour (None, Background blur) is that ground (the chip sets `--panel`, `--panel-2` and `--line-firm` for what stands in it).
- **A tile's word is what the tile does (6057)**: a word whose plain French or Spanish means another thing gets one of its own with the unseen mark U+2060 (Across, Down, Solid, Highlights, a material's Clear); a word written nowhere else is put right in its entry (Flood, Divot). Middle is the middle place in every panel; the pivot's median is the one with the mark (F504). The walk's block "PN1b" reads them in the three languages.
- **A person's own word stays as typed (6058)**: a row whose choices a person named says so (`mine: true`, or `mine(k)` for a choice; "Shows in" by a step's name), and the tile's word, its hover and its name for a screen reader are never put into another language.
- **No word of the panel is cut (6059)**: a heading and its unit are one run of words (`.pn-lw`) that goes on under itself, the give-back arrow's room kept always; a card's name is never pressed together by its summary (`.pn-fold>.pn-st`); the sentence of In words goes on under itself (`.ed-sn`); a person's own word under a tile takes two lines at most, broken where it must, and is whole on hover. In a pane that asks alone (`.pn-full`). The walk's block measures drawn words, with every arrow shown.
- **What reaches a tile stays (6044)**: the row's id on its group, `data-v` (a choice), `data-k` (a flag), `data-a` and the act's own id (an act, a word, a turn), `aria-checked` or `aria-pressed`, `.on`; a reason greys a tile and is said on a press, a plain no disables it. A check or a place that pressed a choice by these still presses it.
- **The cards' icons are one table (6045)**: `paneIcons` of `templates/editor/pane.js`, by the card's id, icons of the app's one set; `paneWear` gives them only to a pane that wears the form, so no other pane changes. A step that turns a kind adds its cards there, never in a card's maker.
- **A card that says `form: "top"` itself, in a pane that is not on the list, is laid as before this step (6047)**: a table's panel, a data source's sheet, a column's card and the pivot's cards stay pixel for pixel; a table's panel turns whole when its kind joins the list.
- **Decided by the list's recommended answers, for the owner to review (6048 to 6053)**: a colour as the table's panel; in a pane that asks Arrange has an icon over each word (elsewhere its words alone, observation 46); a long choice shown whole, four in a row; the cards that start open are today's; Rotate's figure on its own line (the mock's, one tile wide, would cut "359.9"); the tile for capitals says "Capitals" (nothing is written in upper case).
- **Shapes, lines, connectors and several things (step PN2a, 25 December 2026; decisions 6070 to 6079)**: the kinds `shape`, `line` (a straight one, a bent one, a connector) and `many` are on the list, wherever they stand: a slide, a shape's tile on a dashboard, the band, a design theme's page. An uploaded file's own shape and line (`fshape`, `fline`) came with its pictures (step PN2b). The builder learnt what their rows asked: a figure that may be large (`big`: a target, a threshold) has the whole line; the drawings of a row that says `lazy` (the textures, worked out dot by dot) are made when it first shows; a tile's word is an entry of the word list, never a pattern of it ("Open <a name>" put "Ouvrir arrow" under an arrowhead); a gradient's stop is one line as wide as the card. A sample shows what it dresses: a pattern's and a look's tile (Stripes, Cross-hatch) is drawn in its own colours, where the icons' own line, inherited, made most of them one plain square; an arrowhead is as wide as its chip. Two things that differ light nothing and leave their figure empty, and one press changes them all in one step, as before. Held by `tools/panel-before.js --set shapes` (`tests/panel-shapes-before.json`: twenty states, written from `main` before the step) and by the walk's block "PN2a".
- **Pictures, icons, logos and a file's own things (step PN2b, 25 December 2026; decisions 6080 to 6089)**: every kind left of a slide's own things is on the list, wherever it stands: a picture and a layout's empty place for one, an icon, a logo box, a live object, a title, a subtitle, a page number, a footer's text, a box, the main area, and a file's own shape, picture, line, words, cut picture, drawn shape, drawn line and table. A picture's tile of a dashboard that holds none yet wears it too (`dof` in `templates/editor/dashpanel.js`: the one tile's own pane that says its kind). The patterns' and looks' samples of a file's own shape are drawn in their own colours with it. **The first circle of a colour never looks like no colour (F572)**, since a press of it paints: it shows the colour the theme gives with a link in it (`.pn-th`), its hover names both ("Theme colour · Brand"), a colour of the theme's that is the same is that one circle, and it is lit only where that colour is worn; where a thing wears none nothing is lit and the row says so on hover; the strike stays where a row has no default colour, and in a pane that does not wear the form in full (a table, a chart) until its step. **A line's kinds are told apart at a tile's size (F573)**: Solid, Dashed, Dotted and the dash types are drawn 40 wide (`dashPics`, `dashTypes`); a dash type is its own marks and gaps by one scale, whole marks alone (`dashMarks`), and every drawing is told from every other: compared two by two by `DRAWN` of `tools/panelstates.js`, which `tools/panel-before.js` and the walk ask, handed by `pics`, which stands before a choice's own drawing since this step. A file's own animations are said whole, on as many lines as they need. Held by `tools/panel-before.js --set pictures` (`tests/panel-pictures-before.json`: forty-two states, written from `main` before the step) and by the walk's block "PN2b"; the things and how each is chosen stand in `tools/panelstates.js`, which both read.
- **Living blocks, a strip of steps and controllers (step PN2c, 25 December 2026; decisions 6110 to 6119)**: a living block of every kind (`block`), the strip of steps (`strip`) and a controller of all eleven kinds (`ctl`) are on the list, on a slide and as a dashboard's tile (a dashboard's pane says to the builder what its tile is: `dof` in `templates/editor/dashpanel.js`). The shared cards Appears, When … then and Motion came with them, as in every pane of the list; in a chart's and a table's pane they stay as they are. The builder learnt two things. **Choices that stand beside other things in a row of a place's own are the panel's tiles too**: a `custom` row is handed `tiles(row)` as its third thing, in a pane that wears the form alone (none in another); a formula's four signs (`ed-mc-wfo`, whose own style is deleted) and the names a look may start from (`ed-lk-name`) use it, so a place never draws a choice of its own in such a pane. **A colour's row that names no colours of a theme shows the place's own** (`opts.theme`, on a dashboard those of the theme it wears, else the app's); where the place hands none it stays its one swatch. A block's filter is named by its column's whole name (it was cut after 14 letters for the old form's column of names). The step's order is dragged in the Timeline under the slide, as before; the panel has no dragging. Held by `tools/panel-before.js --set living` (`tests/panel-living-before.json`: of all 134 kinds of block the rows that show and the lines of the menus that differ; one block, its tile, the strips, every controller, motion and a living sentence pressed choice by choice) and by the walk's block "PN2c".
- **A slide, a cover, a closing, the band and a design theme, with nothing chosen (step PN2d, 26 December 2026; decisions 6127 to 6136)**: `slide`, `tpage` (a theme's three pages, a presentation's own cover and closing), `hero` (the band, a theme's section Hero), `tfile` (Downloaded file) and `tsect` (a theme's other sections, one a capability declares too) are on the list. The builder learnt what their colours asked: a row whose page is given a colour that is not the row's default (`given(ctx)`, `follow(ctx)`) has it as its first circle, and a press of it gives it back with nothing kept, while the Colours window keeps its own default in its foot; the lit circle says what its place says of it (As the theme has it, Follows the brand, Set by hand, a contrast); the warning of a colour hard to read stands after the circles; a theme's own colours have the theme's circles (`themeInks`, `opts.theme`). A list stays a list (the looks, the shapes, a file's animations). Held by `tools/panel-before.js --set pages` (`tests/panel-pages-before.json`) and the walk's block "PN2d".
- **Held**: `tools/check-panel.mjs` (the form for every kind of row in a pane that asks; a pane that does not, and a card of its own form in it, as they were); `tools/panel-before.js` (`tests/test_panel_before.py`): a text chosen on a slide against `docs/briefs/PN1-list.json` (every card, row and choice) and against `tests/panel-text-before.json`, written from `main` before the step (what stands inside each custom row and behind each + of a card's head, and what a press of every choice, switch, figure, colour, field and menu item keeps, each given back by one Undo); the walk's block "PN1b" (measured in three languages, light and dark, at 390 with a finger).
