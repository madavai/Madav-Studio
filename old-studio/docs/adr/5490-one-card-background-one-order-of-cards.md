# 5490. One card Background, and one order of cards on a theme's three pages

## Date

22 December 2026

## Status

Accepted

## The owner's words

Observation 469: "Call it as background, not appearance, in all three pages, and the sequence should be the same. If you are showing it on
the top, show it on the top everywhere." Asked whether the word also changes in the Hero section and the colour's name: "Change it
everywhere". Observation 470: "Cover page, main page, and closing page have different headers for the tiles in the right panel. It has to be
consistent, else the user will get confused." Chosen: "Show on all three". Observation 471: "in the hero section background, the user
should be able to upload a picture, even for the hero section. For the cover page, main page, and closing page, also give gradient options
like it is there in the hero section. Let's make that background consistent across all." A single slide: "Yes, single slides too".
Released for building: "complete" ("Where two of them touch the same thing, the later one holds: the sequence of cards is 470's, the
Background card's rows are 471's").

## The decision

- 5490: ONE card "Background", one code (`bgCard`, the editor's part `templates/editor/ground.js`), on the home's band (a theme's section
  Hero), a theme's cover, main and closing page, a presentation's own cover or closing, and a slide of one's own. Its rows, in this
  order: Kind (Solid, Linear, Radial or Picture), Colour, Angle, Presets, Stops, Picture, Fit, Transparency, "As it was" (back to what the
  page is given). A place adds its own row under them and nothing else: a theme's main page "Band behind the title", a slide "Apply to
  all slides". The cards Appearance (cover and closing), Ground (main page, band) and the slide's rows Background and Picture in its
  card Slide are deleted from the code.
- 5491: the gradient's rows are the editing screen's own fill rows (`ga`, `gpre`, `gstops`), as the band's ground has asked them since
  decision 5404; they keep their ids (`ed-o-ga`, `ed-o-gpre`, `ed-o-gs`). A thing stands in for the ground for the moment of a row's own
  rule (`E.gIn`, `bgIn`): the band's is kept with its document as before, a page's is made from its ground as it is kept (`bgGd`) and
  written back in the same step (`bgPut`, called by `edit` through `bgDone`). The card's own keys are `bg.kind`, `bg.pic`, `bg.fit`,
  `bg.a`, `bg.back`; one context answers them round the place's own (`bgCtx`).
- 5492: what is kept keeps its names. A page's ground stays `ground` ({ `c`, `pic` }); its gradient stands IN ITS PICTURE'S PLACE,
  `ground.pic.g` ({ `k`: "rad" or none for linear, `a`: the angle as a fill says it, 0 from left to right and 90 downwards, none said:
  90, `s`: two to eight stops by the fill's own rule }), cleaned by the canvas's `gradOf` (the store's strict copy `cvGrad`); the
  ground's colour is its first stop. A slide's own stays `bg` and `pic` (`pic.g`). So whatever carries a ground's picture carries the
  gradient with no line of its own: a slide copied, moved, applied to all, brought in, a theme sent through the store.
- 5493: a ground has one of the four. Linear or Radial takes the picture's place (a theme's main page gives its file back), a picture
  the gradient's; Solid leaves the colour. Each is one step of Undo. A first gradient on a page runs downwards from its colour (towards
  a tint of the theme's brand on a light ground, towards a lighter one on a dark ground); the band's starts as it always did.
- 5494: the presets are the Background card's own five on the four places: the house's two colours (named "The theme's" on a page,
  from the theme's dark shade to its brand), Light, Deep, Band and Sheen from the ground's first colour (`bgPresets`). The band's are the
  five it had, at the stops they had (decision 5420 stands: "Keep the band's own"); a shape's fill keeps its six. "Fade out" is not
  offered on a ground: it would fade to the ground's own colour.
- 5495: the band gains a picture: `pic` ({ `src`, `fit`, `a`, `w`, `h` }) on its record, kept inside it (read by the one rule of a
  ground's picture, PNG, JPEG, WebP or SVG up to 5 MB, drawn smaller until it fits a slide's limit), cleaned by `heroClean`. One rule
  says the band's ground everywhere it is drawn, `PORTAL.filelook.ground(rec, under)`: the picture over the band's colour (else the
  colour it stands on), filling it as it says, its transparency a veil of that colour, so one stylesheet value draws it on the front
  page, in Settings' cards, on the editing screen, in a dashboard's file and in the PDF report. `PORTAL.filelook.cols` says the colour
  its words are read against. A picture taken on a band with no colour of its own writes the colour it stood on, so every drawer agrees.
- 5496: everything that draws a ground draws the gradient: the canvas's one drawer of a ground's layer (`groundPic`, handed the
  palette; `groundCss` writes it by the rule of a fill's stops), so the stage, the strip, every small drawing, a slide read and
  presented with its own frame; the show's frame (`plan.pic.g` from `frameOf`, its colours said; `.pz-plgrad`); a theme's and a
  presentation's own cover and closing in the show (`gpic: { g }`).
- 5497: in a presentation file a ground's gradient is the slide's own background as a REAL gradient fill, never a picture:
  `PORTAL.deckfile.groundGrad(g, palette)` (its stops in their places at their transparency, linear at its angle or radial from the
  middle), asked for a content slide (`pkg`, `planPic`), a slide of one's own and a cover or closing (`end`). A deck brought in reads
  what it read: no reader is changed.
- 5498: with nothing chosen a page's cards, and their order, are asked of the one card table (`PORTAL.cards.of`, rows `tpage` and
  `slide`) by the one pane builder (`paneSecs({ page })`, `pageCards`, `pageCtx`), as a thing's and the band's are. The order on a
  theme's three pages is ONE: Basics, Background, Words, Colours, Fonts, Text sizes, Areas and shapes, Tiles, Animation, Page file,
  Theme. A card a page has nothing for is not made (the main page has no Words, Animation or Page file).
- 5499: the shared cards (Basics, Colours, Fonts, Text sizes, Tiles, Theme) stand on the cover, the main and the closing page alike; a
  change there acts on all three, as it always did. A presentation's own cover or closing holds none of them (nothing there writes a
  theme). "Back to the house look" stays the main page's foot.
- 5500: one name a thing: the panel's title is the page's name on all three ("Main page", never "Look"); "Words on the cover" is
  Words, "Typefaces" Fonts, "Areas of the main page" and "Shapes" Areas and shapes, "The slides' tiles" Tiles, "Animations" and "This
  slide" Animation, the page's own card Page file. The card table's ids: `bg`, `pwords` (never `words`, the sentence card's), `areas`,
  `anim` and `move`, `end`.
- 5501: the word "ground" a person reads on the editing screen is "background", in the three languages' lists: the card, the colour
  "Dark background", a living block's row Background and "No background of its own", the fill "The slide's background" and its hint,
  the Shapes window's family "Backgrounds, patterns and dividers", the weather card's lines, what is said when a picture is taken or
  refused. Names inside the code and what is kept do not change.
- 5502: on a slide the card Background stands after Theme and before Slide (what a slide sets wins over its theme, as before); its
  colour with none of its own says "As the theme has it".
- 5503: the Spanish word of the button "Delete the page" is "Eliminarla": with the shared cards on a cover's panel the column of names
  is wider, and "Eliminar la página" stood on two lines.

5504 to 5509 are not used.

## What follows

A new place that sets a ground asks `bgCard` and `bgCtx` and adds a branch of `bgWhere`; it never builds rows of its own. A new way a
ground is filled is a value of `ground.pic` and a row of the card, drawn by `groundPic` and written by `groundGrad`'s neighbour in the
file. The words "ground" left in the show's own options ("Ground of the slide") and in the Templates screen are outside the editing
screen and stand as they were; the owner decides whether they follow.
