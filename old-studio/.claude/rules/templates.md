---
paths:
  - "templates/gallery.js"
  - "templates/chooser.js"
  - "templates/shell/**"
  - "engine/build/gallery.py"
  - "tests/test_gallery.py"
---

# Templates and the Templates screen

The binding rules, each by its owner's words in short. The full text, word for word as it stood in the instruction file, is `docs/reference/templates.md`: read the part you change there before changing it. A step writes its rules into both (the reference in full, here the rule in one line).

## Design themes
- **A slide file as a template, exactly as designed**: What is kept is values; Both cleaners keep a designed slide's canvas by its shape alone; One rule makes a slide of a file a slide of one's own, `PORTAL.canvas.design(reading, size)`; a picture of the file; what the page has no twin for; what the layout and master draw; Every slide of a file is read by `PORTAL.deckRead.read(bytes, name)` (step OP1); The shell turns each `make` into a picture kept inside the slide; Where one of one's own is kept; a record of this browser; Known limits (R7b, decision 788).
- **The Templates screen, the one place to start**: One screen from a description; From a template and From a description left it; The theme is a small dropdown beside the search; when a slide is added it starts on the theme of the slide it follows; A presentation's templates are drawn in the theme chosen; when a slide is added Add this slide (`#tp-add1`, the slide shown) and Add all N slides (`#tp-addall`); one step of the page of slides' Undo; A built-in template is taken off the list; one rule reads such text leniently; Draw stays pressable while there is text; what cannot be drawn is said beside Draw; a drawing the browser does not finish in 20 seconds is said; The chooser stays one central component; A new window of cards to start from goes through it; Since round step R17 it is also a gallery; `PORTAL.chooser.live(o)`, the one rule that draws a thing small only once it comes into view; A new gallery of real things drawn small goes through it; Since step N11 a group may be ticked (`multi`: several cards lit); Compact, and Bring a template in the house theme; Six tiles to a row at 1440 px; the name and one line; The line never cuts a word; Every box is a tile of the house theme.

## Templates
- **The owner (7 December 2026, `docs/history/studio-plan.md`, piece 8; chosen**: a gallery of templates, each a look, a layout and an approach, always in the company's design.
- **A template is a description, never code**: a template brings its layout and words only; `clean` in the build and in the page are the same rule: change the two together; A figure never travels in a template.
- **Where they come from**.
- **The gallery**: drawn live from its description; the theme its slides wear, chosen there.
- **A presentation from a template**: its transition as the presentation's own.
- **A template file**: the hint words written on a slide stay as the template gives them.
- **A new built-in template is a file in `gallery/` and a line of `gallery/index.json` (with its words in `WORDS` for the two languages); a new part or tile form is a line of `KINDS`/`FORMS` in both cleaners, its drawing in …**.

## The New screen; Save as out of the code (step NW1, observations 486 and 489; decisions 5825 to 5835; it replaces step OL-SD's start window, From what you have and Save as)
- **One screen for a dashboard, a presentation and a data source** (`tpOpen`): the ways as large cards on top (`#nw-ways`, the chooser's `size: "way"`), an icon filled in the Brand colour each, one chosen as it opens; what it offers under them at once (`UNDER`), nothing over the screen; the card at the right says what Create makes (`what`); every row ends at the same edges (the walk's block "NW1").
- **From an existing dashboard / presentation** (`have`): every one a key, the chosen one's tiles as they look today or its slides, ticked one by one, kept per kind; no tiles of dashboards in a presentation; single tiles of a dashboard are picked here, a whole one is Copy (step CD1; Remix is out of the code).
- **Files through `PORTAL.bringin`'s one rail and drop zone; a copy by `pages.copyWays` and `copy`; an empty sheet by `pages.startEmpty`**: never a reader, picker or copy of the screen's own.
- **Templates are a presentation's alone, from a file or the company's**, under Bring your own template; no built-in one; a dashboard made from one before keeps its `tpl`.
- **Nothing of one's own is saved as a template or a layout**: Save as is out of the code (tool, window, rows, layouts of a slide and a tab, core row `saveas`); what was kept is said once (`tpLeft`) and never deleted: it stays unread, in the browser, in a backup and in the shared store.

## Small tiles (step EN8, observation 459: "I want more compact tiles for this starting card")
- **The cards to start from are `PORTAL.chooser`'s small tiles** (decisions 5690 to 5692; they replace N7's six to a row with a line, the foot and the marks): a tap chooses each alike, the side says what is in it (a template's first slide and its slides' names), Create at the foot, a double click starts at once; a template's own page behind "See its slides" with Download and Remove, its main button at the foot; never a card to start from of a screen's own (the guard).
