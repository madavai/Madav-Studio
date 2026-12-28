# The Madav House theme: the yardstick for this app's look

Written 13 December 2026 for the owner's observation 106, from Madav's own design book and value file as they stood in Madav's
repository on 12 December 2026 (commit 834fe48), summarised here because sessions of this repository cannot read that one. It is a
yardstick to measure against, not a second design: where this page and Madav's book differ, Madav's book is right and this page is
corrected. This app's values are `themes/house.json` (synced from Madav's value file on 19 November 2026).

## What it applies to

The app itself: the bar, the home, every window, panel, menu and control, dashboards' own chrome, the editing screen. **Not** what
a user designs: a slide's content, a design theme's colours, typefaces and shapes, a company's logo, a chart's own colours chosen
by its reader.

## The eight rules

1. **Two fonts: one names, one reads.** The title font (Madav Display) names and heads: page titles, section headings, tabs, the
   names of rows and cards, window titles, a number that stands alone with its unit. The reading font (Source Serif 4) reads and
   presses: descriptions, buttons, fields, chips, menus, table cells and headers. The code font is for code and file paths alone.
2. **Four text sizes**: title 30, heading 16, text 14, small 12.5 (each times the reader's text size). Titles, names and buttons
   medium (500); section headings semibold (600); reading text regular (400). Three weights. Sentence case; nothing in capitals.
3. **Two corners**: 9 for every box and button, 6 for small things inside them (chips, menu rows, ticks). A circle only for a
   face, a status dot, a round arrow and a colour picker's knob. **The switch is the one pill.**
4. **One button shape**: every button, field, dropdown and tab is one height (32); every list row and menu row one shorter
   height (28); a finger's reach on a touch screen (44). Three kinds of button: the one main button of a page (the accent), the
   outlined button, the plain one (words or an icon).
5. **One page layout**: a title, one line under it, the page's view controls at its right in one fixed order (Filter, Sort, Tiles
   or List), the main button; tabs or a search under it.
6. **One section layout**: a heading, one line under it, its controls at the right; then cards, rows, a table or the empty card.
   A search stands right under the heading of what it searches.
7. **One card and one row**: every card of a grid the same size (glyph and name, two lines, chips, a foot); a list of things is
   cards as tiles or as a list, by one switch.
8. **One menu format**: every menu, dropdown and list is rows of one line: an icon, the label (its explanation on hover), and at
   the right a note, a key, the tick on the chosen one, a switch or a submenu's arrow; a row that deletes in the bad colour.

## Manners

- A box rests a little forward: the panel's colour, one hairline, one corner, one resting shadow. Only floating things (menus,
  dialogs, toasts, tips) cast the floating shadow.
- Under the pointer a thing takes the accent's tint, and so does a press. **Nothing lifts, glows or moves.** The chosen thing
  takes the accent edge.
- Two faces, dark and light; a face is a second value of a token, and no screen knows which face it is on.
- The accent is for the main button, the chosen thing, focus and links. Ok, warn and bad only say a meaning.
- Motion: two durations (120 ms, 200 ms) and one ease. Only work in progress moves by itself; reduced motion stops it all.
- Text never escapes its box: it wraps, or is cut with the whole on hover. A control says exactly what happens.
- Gaps come from one scale (4, 8, 12, 16, 24, 32); a screen never chooses its own.
- **No local design**: a screen is composed of the shared pieces and only places them. A value lives in one place.

## Values that differ today between Madav's file and `themes/house.json` (found 13 December 2026)

| Value | Madav | Here |
|---|---|---|
| Touch height | 44 | 36 |
| List and menu row height | 28 | not a value of its own |
| Weights | 400, 500, 600 | 300, 400, 500, 600, 640 |
| The gap scale | seven named steps | none named |
| Floating shadow (dark) | 0 12px 32px at .45 | the same; (light) to be compared |
| Fourth part colour | amber, rgb(201,133,0); violet is "merged" | violet as fourth |

## Exceptions the owner granted (13 December 2026, observation 106)

| Where | What stays as the owner asked | What follows the book |
|---|---|---|
| Charts | A part lifts or brightens under the pointer; bars, columns, slices and lines have a sheen; 3D is a choice per KPI | Everything round a chart: its tile, head, legend, controls |
| Controls | A short choice as a row of buttons with icons; less and more on a figure; a colour as its circle | 14 px text on buttons and fields; 44 px by touch; a pager's arrows do not lift; the house corners |
| Settings | A reader's own font and text weight | The standard is the two fonts and three weights |
| Figures | A figure on a tile or in a table in the brand's colour | A figure that stands alone is in the title font |
| Menus | A filter's chosen row is lit, with the tick at its end; the owner's rule of 4 December | Every other part of the one menu format (rule 8) |

An exception is this table's row and nothing wider: the next screen does not copy it.
