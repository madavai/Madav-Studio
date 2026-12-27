# TH-D: one card Background, one order of cards

Observations 469, 470 and 471 of the design theme walkthrough (the owner, 22 December 2026; released by "complete"). Branch
`claude/s17-TH-D`, decisions 5490 to 5503 (`docs/adr/5490-one-card-background-one-order-of-cards.md`; 5504 to 5509 not used).
Coordinator: section 17, part 10. This file says what was built, what a person sees, the calls the worker made that the owner should
confirm, and what was checked.

## 1. What a person sees

- **One card "Background"**, the same rows in the same order, on the Hero (the home's band, from a theme's section Hero and from the
  front page's pencil), on a theme's cover, main page and closing page, on a presentation's own cover and closing, and on a single slide
  edited by itself:
  1. **Kind**: four tiles, Solid, Linear, Radial, Picture.
  2. **Colour**: the colour's circle (the one Colours window). With none of its own it shows the colour the page is given and says whose
     ("As the theme has it" on a slide, "As the house has it" on the band).
  3. **Angle**, **Presets**, **Stops**: only for a gradient (Angle only for Linear).
  4. **Picture**, **Fit** (Fill, Fit, Stretch, Tile), **Transparency**: only for a picture; Picture first asks for a file.
  5. **As it was**: one button, back to what the page is given ("The house's"; on a slide "The theme's"), shown once something is set.
  Under them a place keeps its own row: the main page "Band behind the title", a slide "Apply to all slides".
- So **the Hero gains a picture** (kept inside the band, with Fit and Transparency) and **the three pages and a single slide gain
  gradients**. A ground has one of the four: choosing Linear or Radial takes a picture off, choosing a picture takes a gradient off;
  each is one step of Undo.
- The card is named **Background** everywhere (never Appearance, never Ground), **open**, **second from the top** on the cover, the main
  page and the closing page (right under Basics), and second on the band's panel in a theme.
- **The right panel's title is the page's name** on all three: Cover page, Main page (it said "Look"), Closing page.
- **One name a card and one order** on the three pages: Basics, Background, Words, Colours, Fonts, Text sizes, Areas and shapes, Tiles,
  Animation, Page file, Theme. The shared cards (Basics, Colours, Fonts, Text sizes, Tiles, Theme) now stand on the cover and the
  closing page too; a change there acts on all three, as before. A card a page has nothing for is left out: the main page has no Words,
  Animation or Page file; a cover or closing that is the theme's own presentation file has no Background (its ground is its file's)
  and no Words.
- **"Ground" is "Background"** wherever a person reads it on the editing screen, in English (French and Spanish already said Fond and
  Fondo): the card, the colour "Dark background", a living block's row "Background" with "No background of its own", the fill "Slide"
  hint "The slide's own background, as if the shape let it through", the Shapes window's family "Backgrounds, patterns and dividers",
  the weather card's lines on a dashboard, what is said when a picture is taken or refused.
- **Where it is drawn**: the editing screen's stage and strip, Settings' theme cards, the front page's band, a slide where it is read
  and presented, a web page of slides (cover, pages, closing), a presentation file (a gradient is a real gradient fill of the slide's
  background, never a picture), a dashboard's downloaded file and the PDF report (the band with its picture).
- **What was set before stays and looks the same**: a colour, a picture with its Fit and Transparency, the band's colour or gradient,
  "Band behind the title".

## 2. What was built

- `templates/editor/ground.js` (a new part of the editing screen): `bgCard` (the one card), `bgCtx` (its keys round a place's own
  context), `bgIn`, `bgGd`, `bgPut`, `bgDone` (the thing that stands in for a ground while a fill row acts, and the write back in the
  same step), `bgKind`, `bgKindSet`, `bgStart`, `bgPresets`, `bgColour`, `bgPicNow`, `bgPicFile`, `bgPicTake`, `bgPicDrop`, `bgBack`.
- `templates/editor/hero.js`: the band's card `hground`, `heroIn`, `heroRow`, `heroPresets`, `heroGrad` and the fill part of `heroCtx`
  are deleted (the one card does it); the band's stand-in keeps a picture (`pic`), read and kept by `heroDoc` and `heroVals`.
- `templates/editor/panel.js`, `ends.js`: the cards Ground (main page) and Appearance (cover, closing) and a slide's rows Background and
  Picture are deleted with their keys (`ground.*`, `end.ground`, `end.fit`, `end.a`, `sl.bg`, `sl.pfit`, `sl.pa`, `faced`, `bgPicRows`);
  the cards renamed; the main page's panel named "Main page".
- `templates/editor/pane.js`, `templates/views/lib/widgets/cards.js`: a page's cards with nothing chosen come from the one card table
  (rows `tpage`, `slide`; `hero` is `hfollow`, `bg`, `hsize`) through `paneSecs({ page })`, `pageCards`, `pageCtx`.
- `templates/canvas/` (`model.js`, `objects.js`, `slides.js`, `renderer.js`, `guides.js`): a ground's gradient `ground.pic.g`
  (`gradOf`), a slide's `pic.g`, `resolve`, `frameOf` (`plan.pic.g`), `groundPic` with the palette, `groundCss`.
  `functions/api/store.js`: the strict copy (`cvGrad`).
- `templates/present/mode.js`, `pages.js`, `export.js`, `templates/deckfile.js` (`groundGrad`), `templates/shell/themes.js`, `decks.js`,
  `templates/views/lib/slide.js`: every drawer and writer of a ground.
- `templates/filelook.js`, `templates/shell/themes.js`, `templates/views/home.js`: the band's picture (`pic` on the record,
  `PORTAL.filelook.ground(rec, under)`, `cols`, `heroClean`).
- Words: `templates/shell/languages.js` and the places that say them; the manual's entry "Set a page's background: a colour, a gradient
  or a picture" (`templates/help/manual.json`, `tests/help_steps.json` `THD`, `docs/guide/how-to.md`).
- Rules: `docs/reference/` and `.claude/rules/` of `themes` (the full text), `canvas`, `editor`, `deckfile`, `present`, `languages`,
  `workspace`, `viewer`.

## 3. Calls the worker made, for the owner to confirm or change

1. **A ground has one of the four** (5493): a picture and a gradient do not stand together; choosing one takes the other off (one
   Undo). Before, a page had a colour and, over it, a picture; that still holds (the colour shows through a picture's transparency).
2. **The gradient is kept in the picture's place** (5492). Nothing a person sees; it is why a gradient goes wherever a picture went
   (copied slides, Apply to all slides, the store) with no new code.
3. **Presets** (5494): the Background card offers five on all four places: the theme's two colours (on the band "The house's", as
   before), Light, Deep, Band, Sheen. The band's five are untouched (decision 5420). A shape keeps its six; "Fade out" and the shape's
   "The theme's" pair are not offered on a page's background. The brief said to ask before changing the band's list: it was not changed.
4. **The row "Stops" keeps its name** (the observation says "colours"): it is the fill's own row, named Stops on a shape too.
5. **Where the card stands on a single slide** (5502): after Theme, before Slide. Its rows Background and Picture left the card Slide.
6. **"Back to the house look"** stays at the foot of the main page's panel only (5499), though the shared cards now stand on all three.
7. **A first gradient on a page** runs downwards from its colour to a tint of the theme's brand (light ground) or a lighter shade (dark
   ground); the theme's own preset is one click away.
8. **The panel's second line for the main page** now reads "<theme> · designed here", as the cover's and the closing's do ("The cover,
   main and closing pages share it" is gone, since each page's panel now shows the shared cards).
9. **The Spanish word of "Delete the page"** is "Eliminarla" (5503): with the shared cards on a cover's panel the column of names is
   wider and "Eliminar la página" stood on two lines.
10. **A cover or closing from the theme's own file** shows the shared cards too, but no Background (as before: its ground is its file's).
11. **Ids**: the card's own rows are `ed-bg-kind`, `ed-bg-c`, `ed-bg-pic`, `ed-bg-fit`, `ed-bg-a`, `ed-bg-back`; the fill rows keep
    theirs (`ed-o-ga`, `ed-o-gpre`, `ed-o-gs`).

## 4. Not done, and why

- (Done on the coordinator's word: the register's `option:bg`, a living block's option, says "A block's background" in English;
  one value of `templates/register.json`, no row added or removed, nothing of the list `core`.)
- **Outside the editing screen** the word stands: the show's own option "Ground of the slide" (`templates/present/shapes.js`) and the
  Templates screen's sentences ("...its ground, its title, its fonts..."). 469 says "on the same editing screen"; the owner decides.
- **"Apply to all slides"** carries a gradient as it carries a picture (the same field), by construction; it has no check of its own in
  the walk.
- A band's picture set to Tile repeats at the picture's own size in pixels; a slide's tiles at its size in inches. On the home and in a
  file the band is one size, so they agree; a small drawing (Settings' card) shows the tiles larger in proportion.

## 5. What was checked

- `python3 -m engine build`, `python3 -m engine build --test` (the committed `site/` is the fresh build); `python3 tools/tokens.py --check`.
- `node tools/check-canvas.mjs` (a gradient cleaned, the fuzz with gradients against the store's copy, the frame, `groundCss`),
  `check-store.mjs`, `check-filelook.mjs` (the band's picture), `check-deckfile.mjs` (a deck with a gradient on its main page and
  cover), `check-cards.mjs` (the rows `tpage`, `slide`, `hero`), `check-core.mjs`, `check-register.mjs`, `check-help.mjs`.
- The unit tests: the whole `python3 -m unittest discover -s tests` (see the worker's report for the run and what fails on main).
- The walk, each block alone with `tools/check-block.js` on `.test/index.html`: the new block **"TH-D: one card Background and one
  order of cards"** (also on `site/index.html`, and in `tools/walk-app.json`), and the older blocks brought to the new card and
  names: the front page's band, One colour picker, The editing screen's frame, The panel's words fit, The panel as cards, A design
  theme's Look and Main, Cover and closing designed, DT1 to DT5, The slide create screen, An Organization page in the editing screen,
  The New slide window's layouts and a slide's ground picture, A presentation's own cover and closing (S12d and N12), R5, R6, R6b,
  R6c, R8, R8b, N3, N4, N10 (the band's pencil), N13, R2, L3, NF4, PH1, PN1, OL1, AS1, CS1, One icon picker, U8, R11, SH9/SH11, F32,
  observations 447, 453, 454, 457, 458, FX4, the band pinned in files, the band as a small canvas (the worker's report lists each
  result).
- Screenshots looked at: the three pages with a gradient, a radial gradient and a picture, in light and dark at 1440 and on a phone
  (390), and the Spanish cover panel.
- After main was merged into the branch (TH-A #706, FX7 #707 and the data build's steps): both pages built again, the tools' checks, the
  unit tests of the touched areas, the block "TH-D" on both pages, and the blocks TH-A, DT1, DT3, S7 and observation 458.
- Not run: the full walk (by the rule: once, at the session's end).
