# DT2, the build record: the band in the theme (observation 430)

Step 2 of 5 of `docs/briefs/DT.md`. Branch `claude/s17-DT2`, 22 December 2026, decisions 5310 to 5319
(`docs/adr/5310-each-design-theme-holds-its-own-band.md`; 5320 to 5329 are not used).

## What a person sees
- **The home** shows the default theme's band. A band kept before this step looks exactly as it did.
- **The band's pencil** opens the band of the theme the page wears (the default) on the slide's editing screen, as observation 458 built it,
  and what is changed is saved into that theme.
- **A theme's editing screen** has a third section in its rail, **Hero**, after Basics and Slides. Its middle is the band on that same
  editing screen (the band's insert bar, its things' cards, Ground, Size and place), the theme's rail kept at its left; the first card is
  Basics: "Follow Basics" / "Set its own". **Basics' overview** shows the band under the slides' pages; while the band follows, it changes
  with the Brand colour and the logo.
- **Settings > Design themes** is cards: each theme's band on top and its slide cover under it, its name, the star, and Rename, Edit,
  Duplicate and Remove. A new theme starts with the house's band; Duplicate copies the band; a theme deleted takes its band with it. A
  theme is renamed where its name stands.
- **Another theme made the default**: the home shows that theme's band; the band that was in force waits with its own theme.
- **A backup** carries every theme's band; Restore puts them back.

## How it is kept
- The band in force is the default theme's, the record `hero`, as it always was. Any other theme's band is `hero` inside its files
  (`theme:<id>`; the built-in look's, while another theme is the default, under `theme:std`). `thDefault` swaps them. No new kind of
  record: `keyOf`, `follow` and `TAIL` are not touched, and step FX3's wait at the start is as it was.
- Following Basics keeps nothing. "Set its own" is `own: 1` on the band's record. Following, a band with no ground of its own stands on
  the theme's dark shade of its Brand colour and the house's logo box shows Basics' logo; setting its own, it stands on the house's
  ground and shows the theme's main logo, as before.
- Once per browser (`portal.bands`) the band of a default theme of one's own is marked "Set its own" as it is first read, so nothing
  changes by itself. A new theme follows.
- The front page's block holds what the default theme's band wears (`wear`: `deep`, `brand`, `face`; `logo` as before), written by the
  shell (`bandLay`) and read by one pure rule, `PORTAL.filelook.given`, on the home, in the shell and in a downloaded file.

## Where the code is
- `templates/shell/themes.js`: `bandsFirst`, `thBasics`, `bandWear`, `bandLay`, `bandKept`, `bandPut` (`bandQ`), `thWhole`, `bandFiles`,
  `bandOf`, `bandMini`, `bandPic`, `bandOpen`; `thDefault`, `thCopy`, `thRemove`, `thLoad` (`band`), `thEditNew(id, { sect, need, old })`;
  the cards (`thThumb` the cover, `thBand`, rename by `PORTAL.inplace`); `PORTAL.shell.hero.open`, `of`, `mini`; `heroClean` keeps `own`.
- `templates/filelook.js`: `given`; `band` answers `given.deep`; `carry` keeps `own`.
- `templates/views/home.js`: `heroStart` hands the shell's opener; `heroHouse`, `heroLook` and the row's name read `wear`; `portal.hero`
  reads the block's `logo` and `wear` again. `templates/shell/views.js`: `bandHtml` asks `given`.
- `templates/editor/`: `sections.js` (`sectList`, `sectSet`, `ovHero`), `head.js` (`settle`, `sectHero`, `E.ht`, `E.band`, `E.need`,
  `files()`), `hero.js` (`heroWear`, `heroOf`, the card `hfollow`, the mark in the document), `screen.js` (Back, Done, the rail, the top
  line), `panel.js` (the head). `templates/views/lib/widgets/cards.js`: the row `hero` is `hfollow`, `hground`, `hsize`.
- `templates/workspace.js`: `add` brings a document's band with its default theme. `templates/shell.css`: the cards, the section's grid.
- Words: `templates/shell/languages.js` (French and Spanish).

## Checks
- The walk block "DT2: the band in the theme" (`tools/check-served.js`, in `tools/walk-app.json` too), at 1440 by 900, 1024 by 1366
  (touch) and 390 by 844, light and dark; "DT1" holds the rail's three sections and the overview's four pieces.
- `tools/check-filelook.mjs` (`given`, the followed ground in a file, the mark carried), `tools/check-workspace.mjs` (a backup's bands, `add`).
- Brought to the step, the app's behaviour kept: the block "Design themes" (a card with its band over its cover, where it read the list's
  96 by 54 drawing of the main page); "DT1" (three sections; on a phone the band is reached by scrolling the overview, which ends at the
  panel); `tests/test_heads.py` (a theme's row is a card, no longer a card as a row).
- Found by the block "A theme worn by the slides" and mended: a theme whose Basics name no logo keeps showing its main logo on the band
  (decision 217), following or not.

## What DT3 needs
- **A dashboard that wears a theme shows that theme's band**: `PORTAL.shell.hero.of(id)` gives any theme's band with what it wears
  (`{ band, given, wear, deep, brand }`); `PORTAL.filelook.band(band, given, o)` is still the one rule of what a band shows, and
  `given.deep` carries the followed ground. Today the home's block (`fp-data`: `hero`, `logo`, `wear`) is the only place a band is read
  from: a dashboard's band (the viewer's, and DT4's file) needs the band of the theme named by the dashboard's `th`, handed the same way.
- **A section of its own**: a line of `sectList()`, a piece of `ovPieces()`. A section whose middle is another mode of the screen does as
  Hero does (`sectHero`: `settle()`, then open over the held layer; `E.ht` on the other side with `go` and `leave`). Dashboards and Data
  can stay inside the theme's mode, as Slides does.
- **Follow Basics / Set its own for dashboards**: `thBasics(values)` (the shell) reads Basics from what is kept; `PORTAL.dlook` still
  reads what the slides wear.
- The theme's dropdown of a dashboard is the existing `thDrop` (the engines' review, row 12).
- The rail has three sections now; in a phone's row three fit with their words at 390. A fourth and fifth need DT1's open question
  answered (icons alone, or closer).

## Known, left as it is
- A band is this browser's: it is not sent through the shared store with the default theme (decision 5317), as it never was.
- A theme's card shows its main page in the place of the cover where the theme has no cover page or its cover is a file of its own left
  as its file has it.
- The band's small drawing lays a band never arranged out as the carry-over does (logo, name, picture at their first places), which is
  near, not to the pixel, how the home's row stands before the pencil is first used.
- Moving between Hero and the other sections starts each screen's line of Undo anew; what was changed is kept.
- A band's own texts keep the font they were written in; "Follow Basics" gives the Title font to a band never arranged only.
- Text and things of the band that name a theme colour are drawn in the app's colours, as on the home.
- The manual has no entry on design themes yet (`tests/help_steps.json`, `DT2T`: with step DT5).
