# 5511. The theme chosen in Settings dresses the app

## Date

22 December 2026

## Status

Accepted

## The owner's words

Observation 464: "in basics, brand color, title font, and reading font get carried to slides, dashboards, data, and hero. But the user
can set a different font and color in slides, hero, dashboard, and data, and in the respective section, that takes priority. Also, when
in settings, if the user chooses a theme as Brenvo or whatever theme, the band color, title font, and reading font are what get applied
across the application. The user can always change in settings, but this will be applied when the user chooses the theme." Chosen:
"Yes, replace it"; "App follows at once"; "An entry in each row"; "Both: titles and text"; "Yes, keep that split"; "Stay Madav until
chosen again"; a dashboard set to House: "Follow the app". On the fonts: "In settings, the current font gets defaulted to the theme
font. Whenever the user changes the theme, the theme font gets defaulted to the settings font, but the user can change and have a
different font for the application. If the user decides to change to a different font in settings, that has priority." Step TH-B,
released by the owner's "complete" (22 December 2026).

## The decision

- 5511: the design theme chosen in Settings (the default theme) gives the app three values and no more: its Brand colour, its Title font
  (headings and names) and its Reading font (everything else). The app's shapes, sizes, grounds, logo, text size and weight stay Madav's.
  For these three values it replaces "The application should always, always be Madav design" (9 December 2026), observation 45 and
  observation 430's choice 1. What a theme gives is one rule, `PORTAL.brand.dress`: Basics as they are kept, null while no theme dresses.
- 5512: the mark. A theme dresses the app only while the values in force (`portal.company`) hold `app: 1`. Only `thDefault` writes it, as
  a theme is chosen, and takes it off the values that go to wait. It is sent with the company's settings (the store keeps the figure 1
  alone), so every browser of the company is dressed; a backup carries it. A theme that was the default before this step holds none: the
  app stays Madav's until a theme is chosen ("Stay Madav until chosen again"). Nothing is written at a start.
- 5513: the theme that already is the default may be chosen again (Settings' dropdown, a press on its lit star). That gives it the mark,
  and it gives the theme back after a change by hand. Without it an app that stayed Madav's could never take its own default theme.
- 5514: the colour goes the one way a Brand colour chosen in Settings goes (`PORTAL.brand.app`, the page's tokens, the shades by the
  contrast rules). The order: the reader's own colour, then the theme's, then the build's.
- 5515: the fonts are laid by Settings' own rule (`fontsNow`): the Title font on `--font-title`, the Reading font on `--font`,
  `--font-read` and `--font-tool`, each over the house's own stack. A font chosen in Settings replaces both, as before.
- 5516: Settings' rows. The Font list's first entry is "The theme's fonts" while a theme dresses the app; "Standard" stays under it as
  Madav's two fonts chosen by hand, so nothing that could be chosen before is lost; the list's heading over the house's fonts reads "The
  house fonts". The Brand colour row's first choice reads "As the theme" with the theme's colour, and Pick is its circle alone, so the
  words fit. While no theme dresses the app both rows are as they were.
- 5517: a theme chosen lets the colour and the font this browser set by hand give way. Another person's own colour or font stays in
  their browser until a theme is chosen there, or the row's first entry is taken: nobody's own choice is lost by another's act.
- 5518: "App follows at once": as a change of the dressing theme's Basics is kept, the app is laid again (`thSave`, `appWear`), also
  while the theme's editing screen is open; another browser follows as it takes the company's settings.
- 5519: Standard has no values and no mark. Choosing it brings Madav's colour and fonts back and lets what was set by hand give way.
- 5520: the app's own swap of the built-in look for its copy, as that copy is opened to be changed, is marked (the app goes on following
  the default theme) but lets nothing set by hand give way: nothing looks different at that moment.
- 5521: a band that sets its own and has no ground of its own stands on the app's ground. That ground is the dark shade of the app's
  colour, so it becomes the dressing theme's, as it followed a Brand colour picked in Settings before.
- 5522: a downloaded file carries the app's colour as the page shows it, as it carried a colour picked in Settings; no code of the file
  or the viewer changed. A file's fonts stay the house's, as before.
- 5523: a dashboard set to House wears what the app wears with no code of its own (its page's tokens). The words typed on a tile are the
  canvas's own and keep the house's fonts, as with a font chosen in Settings before.
- 5524: the manual gains "Dress the app in your design theme"; every sentence on screen that said a theme never changes the app is
  reworded, in three languages.

- 5525 (the owner, found while this was built: "Mend the rule": "the words on a brand-coloured button are white or the brand's dark
  shade, whichever reads; in the dark face a very dark brand is shown lightened until it stands out; Madav's own blue stays as it
  is"): the words on a fill of the brand are one token, `--on-acc`, worked out from the brand: the house's own white wherever it stands
  2 to 1 on the brand, else the brand's dark shade. Every stylesheet rule that wrote white on a fill of the accent reads it.
- 5526: the dark face shows the brand lightened until it stands 4.5 to 1 on that face's lighter panel (`--brand-lit`); its fills, tints,
  lines and ink read it, and the few rules that wrote the light face's strong shade as ink read a face's own `--acc-strong`. A brand
  already bright enough, as the house's, is itself, and keeps its own strong shade there too (`--brand-strong-lit`, `litShade`): so
  Madav's own blue is unchanged to the pixel in both faces, and only a brand that had to be lightened gives its strong marks that
  colour. The words on a fill of the brand's ink (a count, a tick) follow the face (`--on-acc-ink`): white in the light face,
  `--on-acc` in the dark, where a pale brand carried white words.
- 5527: one rule, the canvas's `onAcc` and `lit`, with its twin in `engine/company.py`. The page's tokens and the canvas's tokens carry
  the three values, so a dashboard that wears a theme reads too; its tables' ink and the bars that follow Basics take the dark face's
  brand. A colour chosen by hand for one tile, a figure or a bar stays that colour on both faces.
- 5528: the threshold of the dark face is the one small words need (4.5 to 1), so also a middle brand that stood under it is a little
  lighter in the dark face; the example's green and the house's blue stand as they are. A slide's own things and the leadership page
  keep their own tokens.

- 5529 (observation 464 (a): "the user can set a different font ... in slides, hero, dashboard, and data, and in the respective section,
  that takes priority"): the Hero has two fonts. Its name wears the Title font, every other word the Reading font, wherever no font was
  chosen on the word itself. One rule says them, `PORTAL.filelook.fonts`: the band's own, else Basics' while it follows, else the
  house's. A band that sets its own takes the house's where its rows say none, as it takes the house's ground and logo.
- 5530: the band's own two fonts are kept on its record (`fonts`: `heading`, `body`) and set in a card Fonts of its section, where
  observation 470's order puts it (Basics, Background, Fonts, Size and place); they win while it follows and while it sets its own. A
  row marks a font of the band's own with its arrow; the font the band would wear anyway is never kept.
- 5531: the name follows by holding no font. On the editing screen it holds the Title font as its family while the screen is open, and
  is kept with none where that is still the band's Title font; a name given another font by hand keeps it. The band's own fonts and
  the switch Follow Basics are part of the document, so Undo and Redo carry them.
- 5532: a name kept before this step with the house's title face is read with no font: the carry-over wrote that face, never a person,
  and so "a band arranged without choosing a font takes the theme's fonts". The carry-over gives a name no font from now on; the other
  words of a band carried over stay in the face they were written in.
- 5533: every place that draws the band asks the one rule: the front page, Settings' cards, Basics' overview, a phone's compact row
  and a downloaded file's band. A change of the default theme's Basics reaches the front page's band as it is kept.
- 5534: a downloaded file's band says the family each word wears; a name with none is written in the file's title font. Nothing else of
  a file and nothing of the viewer changes.

## What follows

- What a person sees, what looks different for what exists, the calls to confirm and the checks: `docs/briefs/TH-B-build.md`.
- `templates/brand.js` (`dress`, `worn`, `app`), `templates/shell/settings.js` (`dressOf`, `fontsNow`, `appWear`, `appChosen`, the two
  rows), `templates/shell/themes.js` (`thDefault`, `thSave`, `coSend`, `coTake`, `thCopy`, the list's star), `functions/api/store.js`
  (`app`), `templates/shell.css`, `templates/shell/languages.js`, `templates/help/manual.json`.
- The rule: `docs/reference/ui.md` and `.claude/rules/ui.md`, "The theme chosen in Settings dresses the app"; `docs/reference/themes.md`.
- Readability: `templates/canvas/slides.js` (`onAcc`, `lit`, `tokens`), `templates/brand.js` and `engine/company.py` (`css`),
  `engine/theme.py` (`--on-acc` left the theme's tokens), `templates/shell.css` and `templates/styles/portal.css` (the dark face's
  tokens, `--acc-strong`, the rules that read `--on-acc`), `templates/views/lib/widgets/dlook.js` (`bar2`, the dark face's ink).
- The Hero's fonts: `templates/filelook.js` (`fonts`, `faced`, `given`, `carry`, `things`, `band`), `templates/editor/hero.js`
  (`heroFaces`, `heroOut`, `heroFontPut`, the card `hfaces`), `templates/views/lib/widgets/cards.js` (the row `hero`),
  `templates/shell/themes.js` (`heroClean`, `bandWear`, `bandLay`, `bandOf`, `bandOpen`, `bandMini`, `thSave`), `templates/views/home.js`
  (`band`), `templates/shell/views.js` (`bandHtml`, one rule of a name with no family); the rule: `docs/reference/themes.md`, "The Hero
  follows Basics' two fonts and has two of its own". Checks: `tools/check-filelook.mjs`, `tools/check-cards.mjs`, part 9b of the block.
- Checks: the walkthrough block "TH-B: the theme chosen in Settings dresses the app" (in `tools/walk-app.json` too); the blocks
  "Settings' Font", "Madav by default", "Design themes", DT2, DT3, TH-A and U8 brought to the step; `tools/check-store.mjs` (the mark),
  `tools/check-dlook.mjs` and `tests/test_brand.py` (the readable rule and its twin), `tools/check-help.mjs`.
