# Files of others, for the tests

These are not the portal's. They are here to prove that a presentation slide is read by general rules (`templates/brand.js`, the
page's reader: what a cover or a closing slide of a design theme's own is drawn from), on files nobody prepared for the portal.
There is no slide template any more (plan step D2 of `docs/plan-editor.md`): a theme's cover and closing slide are designed on its
canvas or uploaded as a presentation file, whose first slide is the one used.

They are presentation templates that come with LibreOffice (`share/template/common/presnt/*.otp`), each converted
as it is with `soffice --headless --convert-to pptx`. Nothing in them was changed.

| File | Slides | What it proves |
|---|---|---|
| `Focus.pptx` | 4 | a first slide with a centred title and a presenter's line; the first slide found by the presentation's own order |
| `Midnightblue.pptx` | 3 | a title that stands on a dark band its layout draws; a callout drawn as itself on its last slide |
| `Beehive.pptx` | 2 | a first slide drawn over a layout full of shapes |
| `Forms.pptx` | 4 | Focus with a presentation program's common forms on its cover (`tools/make-formdeck.py`, the same deck as `forms()` in `tests/decks.py`, written before the brackets were added to it): 48 forms drawn as themselves, a moon drawn as its box and named, a heart filled with a picture, an oval with a pattern, a table drawn by its own style with a cell over two columns, and a chart named |
| `Animated.pptx` | 3 | Midnightblue with its first slide animated (`tools/make-animdeck.py`), for a design theme's cover: a title that fades in by itself, a click that flies a box in with a ring zooming in and a box dissolving in after them (played as Fade), a click that wipes three points in one at a time, a click that spins a square while a star moves along its path, a click that fades the star out; the slide comes in with a presentation program 2010's Cube |
| `Dial.pptx` | 1 | written from nothing by `tools/make-richdecks.py` (`tests/richdecks.py`; task T1, in the place of the owner's files of observation 40, which left the repository by observation 61), 13.33 by 7.5 inches: a dial of 38 things in one group (gradients of three stops with inner shadows, solid circles, pills, eleven pictures, three cut, a sentence that wraps, a free form and a double ring drawn from the file) and six steps joined by five connectors (a long dash-dot, a system dash, arrowheads) |
| `Agenda.pptx` | 1 | the same maker: an agenda whose 36 effects are one step that plays by itself (22 fade in a quarter of a second apart, 14 grow and shrink for ever, the last ending at 7.25 s) |
| `Collage.pptx` | 1 | the same maker: six pictures in frames (two cut), a title, a line and a caption |
| `Corner.pptx` | 2 | the same maker: a half frame turned 45 degrees filled with a picture that stays upright (rotWithShape="0"), a heading in a family few devices have (Open Sans Light); a second slide of words, shapes and a picture |

## The goldens (`golden/`)

Plan step D2 (docs/plan-editor.md) deleted the slide template and with it the build's own reader of a presentation slide
(`engine/build/draw.py`). The page's reader (`templates/brand.js`, the Reader) stays: it draws a cover or a closing slide of a
theme's own (a presentation file uploaded on the editing screen). Before `draw.py` went, its drawings of these files were frozen
here (at commit 76609d0), one file each: the first slide as a cover (`cover`, with the title's and the presenter's roles) and as a
closing slide (`closing`), and the last slide as a closing slide (`end`). `tests/test_brand.py` holds the page's reader to them,
and to the same drawing with every shape renamed (no rule reads a shape's name). One change since: the two bands of the table
in `Forms.json` (the theme's accent at a tint of 40 and of 20), which the old reader drew too dark (F246, step OP1). The builders of the files made for the tests
(`small()`, `forms()`, `sample()`) are `tests/decks.py`.
