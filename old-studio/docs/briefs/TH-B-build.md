# TH-B, the build record: the theme chosen in Settings dresses the app (observation 464)

Section 17, part 10. Branch `claude/s17-TH-B`, 22 December 2026, decisions 5511 to 5534
(`docs/adr/5511-the-theme-chosen-in-settings-dresses-the-app.md`): 5511 to 5524 the app's dress, 5525 to 5528 readable words on every
Brand colour (the owner: "Mend the rule"), 5529 to 5534 the Hero's two fonts (built on step TH-D, merged as #718).

## What a person sees
- **Settings > Design themes** (the dropdown), a theme's **star** in the list and the editing screen's **Default** switch choose the
  theme. The app then takes that theme's **Brand colour** (buttons, highlights, selected tabs, links, figures), its **Title font** on
  headings and names and its **Reading font** on everything else. The app's grounds (light and dark), its shapes and sizes, the Madav
  logo in the top bar, text size and text weight stay.
- **Standard** brings Madav's colour and its two fonts back.
- **Settings' two rows start as the theme's.** Font reads "The theme's fonts"; its list has that entry first (with the two fonts' names
  beside it), then the house's own: "Standard" (Madav's two fonts, by hand), the fonts the page carries, the device's. Brand colour's
  first choice reads "As the theme" with the theme's colour, lit while the app follows; beside it the circle that picks a colour.
- **A font or a colour set by hand in Settings wins**, in that browser, and the row shows the person's own choice. "The theme's fonts"
  and "As the theme" bring the theme back. Choosing a theme again (any theme, also the one that is the default) does the same.
- **A later change of the chosen theme's Basics is followed at once**, also while its editing screen is open; a colour or a font set
  by hand in Settings stays.
- **A dashboard set to House** wears what the app wears.
- **Settings > Design themes' list**: the default theme's line reads "The default · the slides, the front page and the app wear it"
  once it dresses the app. A default that was never chosen says on its star "Choose it again: the application takes its Brand colour
  and its two fonts"; a press does that.
- **The words**: Settings' hints on Font, Brand colour and Design themes, the list's lead, and the manual's step no longer say a theme
  never changes the app. The manual has a new entry, "Dress the app in your design theme". English, French and Spanish.
- **Basics reach Slides, Dashboards and Data** as before step TH-B (checked again after TH-A), each section's own colour and fonts
  winning there.
- **The Hero follows Basics' two fonts.** The band's name is drawn in the theme's Title font, every other word of the band in its
  Reading font, on the front page, on the theme's card in Settings, in Basics' overview and in the band of a downloaded dashboard. A
  word that was given a font of its own (its card Text, the row Family) keeps it, as a colour set on it stays.
- **The Hero has its own font rows.** A theme's section Hero (and the band's pencil on the front page) shows a card **Fonts** between
  Background and Size and place, with the rows **Title font** and **Reading font**. They start as Basics' fonts. A font chosen there
  is the band's own and wins: a small arrow beside the row marks it, and a click on the arrow gives the theme's font back. Undo and
  Redo carry it. With "Set its own" the band takes Madav's two fonts wherever its rows say none; its own rows still win.
- **A later change of Basics' fonts reaches the front page's band at once**, where the band has no font of its own.
- **Readable on every Brand colour.** On a pale Brand colour the words on a filled button are the colour's dark shade, never white. In
  the dark face a very dark Brand colour is shown lightened until it stands out, as a fill, a line and as ink.

## What looks different for what exists: nothing, by itself
- **An app whose default is a company theme when this build arrives stays exactly as it looks**: Madav's colour and fonts, Settings'
  rows as they were ("Standard", the product's name on the colour). It takes the theme only when a theme is chosen in Settings after
  the build. The owner's way: Settings > Design themes, choose the theme again (it is already shown there), or press its star.
- A Brand colour or a font picked in Settings before the build stays, also after a theme is chosen in another browser. Choosing a
  theme in the same browser lets it give way.
- Once a theme is chosen: **a band that "sets its own" and has no ground colour of its own** stands on the dark shade of the theme's
  Brand colour, where it stood on Madav's dark blue. It always stood on the app's ground, which followed a Brand colour picked in
  Settings; that colour is now the theme's. A band with a colour or a gradient of its own is untouched.
- Once a theme is chosen: **a file downloaded from the app** has the theme's colour on its own bar's buttons, as it had a Brand colour
  picked in Settings before. No code of the file or the viewer changed; a file's fonts stay the house's.
- No kept value is rewritten at a start. The only new value is the mark, written when a theme is chosen.

### The Hero: what looks different, and for whom
- **A band that follows its theme's Basics and was arranged** (its pencil was used): its name now shows the theme's Title font, and a
  word with no font of its own the theme's Reading font. Before, its name stood in Madav's title face and its other words in Madav's
  reading font. This is what the owner was told will be visible ("a band arranged without choosing a font takes the theme's fonts").
- **A band marked "Set its own"** shows no difference. Every company theme's band that existed when step DT2 arrived was marked so,
  once per browser; such a band changes only when Follow Basics is chosen in its section Hero.
- A band never arranged showed the Title font on its name already; it does not change.
- A name kept with the house's title face is read as "no font of its own" (the carry-over wrote that face, never a person). The words
  other than the name of a band carried over from the old form stay in the face they were written in.
- A downloaded dashboard's band: a word now says the family it wears; where no theme font and no own font is in play the file is as
  before (the name in the file's title font, other words in its reading font).

### Readable words: what looks different
- **Madav's own blue is unchanged to the pixel, in both faces**: white words on it; it is bright enough for the dark face as it is,
  and its strong shade and its ink there are the build's own, as before the step. The walk holds it (the tokens against the build's
  shades, white words on every fill measured). The example's green is unchanged too.
- A middle or dark Brand colour is a little lighter **in the dark face only** (for instance violet `#7A5AF8` shows as `#9A82FA`), as
  fill, tint, line and ink, so that small words in it stand 4.5 to 1 on the dark panels.
- A pale Brand colour (a light yellow) carries its dark shade as the words on filled buttons, in both faces.
- A brand that had to be lightened for the dark face gives its lightened colour to the few marks that wrote the strong shade (a lit
  star, a count, a percent, two hovers). A brand that needed none, as Madav's, keeps its strong shade there.
- **A Brand colour already picked by hand in Settings** goes the same way as a theme's: the same words on its filled buttons (white,
  or its dark shade where white does not read), the same lightening in the dark face. Madav's own, picked or not, is unchanged.
- A count on the bar (the views' count, a page's filters, an open panel's) and a tick stood white on the brand's ink: in the dark face
  with a pale brand they now carry the brand's dark shade.
- **Measured in the walk**, as drawn, in the app and on a dashboard that wears the theme: with the pale `#FFE066` the words on its
  fills stand 10.55 to 1 (a count on its ink 4.62), its links and figures 3.93 to 4.07 in the light face (the house's own ink on the
  same screens: 3.89 to 4.03) and 12.64 in the dark; with the very dark `#101820` the words on its fills stand 17.89 in the light face
  and 3.02 in the dark (the house's own white on blue: 2.47), its links and figures 17 in the light face and 5.46 in the dark. In the
  light face a brand's small-text shade, the house's too, stands a little under 4.5 on the app's tinted panels: that is the shades'
  own rule, older than this step, and not changed.
- A dashboard that wears a theme: its tables' figures and its bars that follow Basics take the dark face's lightened colour in the dark.

## How the mark works ("Stay Madav until chosen again")
- The default theme's values are kept where they always were (`portal.company`; the company's settings in the shared store). A theme
  dresses the app only while those values hold **`app: 1`**.
- **Only a choice writes it**: `thDefault` (`templates/shell/themes.js`), called by Settings' dropdown, a theme's star and the editing
  screen's Default switch. It puts `app: 1` on the values that come into force and takes it off the values that go to wait in the list.
  A start, a restore, the once-per-browser passes and a save of a theme never add it.
- **It travels with the company**: `coSend` sends it with the settings, the store keeps the figure 1 alone
  (`functions/api/store.js`), `coTake` reads it. A second browser of the same company takes the settings, opens afresh as it always
  did for new settings, and is dressed. A backup carries it inside `portal.company`. Duplicate never copies it.
- **The same theme chosen again** gets the mark without any swap (with the shared store: sent first, kept only when the store took it).
- Standard has no values, so no mark: Madav's.
- One reader: `PORTAL.brand.dress()` (`templates/brand.js`). The page's first colours are worked out there before anything is drawn,
  so a dressed app opens in its theme with no flash of Madav's blue.

## Calls made, for the owner to confirm
1. **Another person's own colour or font** (5517): it stays in their browser when someone else chooses the company's theme, until they
   choose a theme or the row's first entry there. The other way (it gives way in every browser) needs the mark to be a stamp.
2. **A downloaded file's own bar** (5522) follows the app's colour, as before. The other way needs the file's writer changed.
3. **Settings' rows** (5516): "Standard" stays in the Font list as Madav's fonts by hand; the list's heading reads "The house fonts"
   (it read "The theme's fonts", which now is the first entry); "As the theme" stands in the place of the product's name while a theme
   dresses the app, and Pick is its circle alone so the words fit.
4. **The default chosen again counts as choosing** (5513), in the dropdown and by its lit star.
5. **Opening Standard to change it** makes its copy the default, as before; that copy is marked (5520), so its Basics then dress the
   app, but nothing set by hand gives way and nothing looks different at that moment.
6. **The band's house ground** follows the app's colour (5521), as above.
7. **Words typed on a dashboard's tile** (the canvas's own text) keep the house's fonts on a House dashboard (5523), as they did with
   a font chosen in Settings.
8. **The dark face's threshold** (5528): 4.5 to 1 against the dark face's lighter panel, the figure small words need. A lower figure
   (3 to 1) would leave more middle colours untouched in the dark face and small coloured words harder to read. And the words on a
   fill keep white wherever white stands 2 to 1 on the brand: the house's own white on its blue measures 2.47, so a higher figure
   would change Madav's own buttons.
9. **The Hero's own fonts win in both states** (5530): while it follows Basics and while it sets its own. The other way (own rows only
   under "Set its own", as Dashboards flips to "Set its own" at the first change) would make a font choice also drop Basics' ground and
   logo, which nobody asked for. The band's model was already "wherever it has none of its own".
10. **Which word takes which font** (5529): the band's name the Title font, every other word the Reading font. A band has no title
    and body kinds as a slide has; the name is the one word the band knows by role.
11. **A name in the house's title face counts as "no font chosen"** (5532), so an arranged band takes its theme's Title font. A person
    who chose exactly Madav's title face for the name by hand, under a theme with another Title font, sees the theme's.
12. **A downloaded dashboard's band shows the Hero's fonts** (5534): it is the same band. Nothing else of the file changed.
13. **The focus ring** keeps the house's blue under every theme, as with a Brand colour picked in Settings before: it is the face's own
    token, not the Brand colour.

## Where the code is
- `templates/brand.js`: `dress` (new), `worn` (the app's colour in force), `app`, the first colours of the page.
- `templates/shell/settings.js`: `dressOf`, `faceOf`, `fontsNow`, `prefCss`, `applyPrefs`, `appWear`, `appChosen`, `accentRow`
  (`first`), the Font list (`fontGroups`' `first`, the key `house`, `fontOwn`), the three hints.
- `templates/shell/themes.js`: `thDefault(id, o)`, `thSave`, `coSend`, `coTake`, `thCopy`, `thEditNew`, the list's star and words.
- `functions/api/store.js`: `app` in the company's settings. `templates/shell.css`: the Brand colour row while "As the theme" stands.
- `templates/shell/languages.js` (French and Spanish), `templates/help/manual.json` (`app-theme`; the step of `theme-one-place`),
  `tests/help_steps.json` (`THB`), `docs/guide/how-to.md`.
- The rule reworded: `CLAUDE.md`, `.claude/rules/ui.md`, `.claude/rules/themes.md`, `docs/reference/ui.md`, `docs/reference/themes.md`,
  `docs/reference/company.md`; six lines of the old instruction file in `tests/rules/retired.txt`; a note under observation 430 and in
  `docs/briefs/DT.md`.
- Readable words: `templates/canvas/slides.js` (`onAcc`, `lit`, `tokens`), `templates/brand.js` and `engine/company.py` (`css`, the
  twin), `engine/theme.py`, `templates/shell.css` and `templates/styles/portal.css` (the dark face's tokens, `--acc-strong`, the rules
  that read `--on-acc`), `templates/views/lib/widgets/dlook.js`.
- The Hero's fonts: `templates/filelook.js` (`fonts`, `faced`, `given`, `carry`, `things`, `band`), `templates/editor/hero.js`
  (`heroFaces`, `heroOut`, `heroFontPut`, the card `hfaces`), `templates/views/lib/widgets/cards.js` (the row `hero`),
  `templates/shell/themes.js` (`heroClean`, `bandWear`, `bandLay`, `bandOf`, `bandOpen`, `bandMini`, `thSave`),
  `templates/views/home.js` (`band`), `templates/shell/views.js` (`bandHtml`: one condition, a name with no family); the manual's entry
  `band-fonts`; the rules in `docs/reference/themes.md`, `workspace.md`, `viewer.md` and their rule files.
- None of the data build's files was changed. `templates/editor/hero.js` was changed only after TH-D's merge. In
  `templates/shell/views.js` (TH-F works on `footHtml` and `fileBar` there) one condition of `bandHtml` changed, nothing else.

## Checks
- The walk block "TH-B: the theme chosen in Settings dresses the app" (`tools/check-served.js`, in `tools/walk-app.json` too), at 1440
  by 900, 1024 by 1366 (touch) and 390 by 844, light and dark: **175 checks on the test page, 175 on the app's page, all passing.** It
  holds: a company theme that was the default leaves the app Madav's; chosen again it dresses the app (the tokens of the app and of
  the page that shows, a lit button, a heading, a line); the rows' words and hints in three languages; a House dashboard; a font and a
  colour by hand and the way back; Basics followed at once but not over a colour set by hand; another theme by its star; Standard; a
  default never chosen and its star; Basics reaching Slides, Dashboards and Data with a section's own font winning; **the Hero** (a
  band arranged without a font takes Basics' two fonts and a word set by hand keeps its own; the card Fonts in its place and its rows;
  its own Title font winning, Undo and Redo; Set its own and Follow Basics; what is kept; the front page, the theme's card and a
  file's band after Done; a later change of Basics reaching the front page at once); readable words on a pale and on a very dark Brand
  colour and Madav's own unchanged, measured as the coordinator asked (every filled button, lit choice, lit tab and count, every
  link and figure, in the app and on a dashboard that wears the theme, each with the contrast of its words against its ground stated
  in the check, beside the house's own on the same screens; Madav's tokens held to the build's shades in both faces); and, once at 1440: a theme that became the default by itself (step TH-F's once-only carrying of
  the foot makes "My theme" the default while Standard was) holds no mark, so the app stays as it was, a colour and a font set by hand
  kept and Settings' rows as before.
- Blocks brought to the step, each naming it: "Settings' Font", "Madav by default", "Design themes", DT2, DT3, TH-A, U8 (the app's
  dress and the readable rule); the six checks that list the band's cards (in "the front page's band", DT2 twice, TH-D, "The band: its
  own pencil", AS1) now read Background, Fonts, Size and place.
- Neighbours on the test page, all passing, run on the branch with main merged in (TH-D, WR1, TH-F and the data build's steps):
  TH-F (43), DT4 (66), DT2 (99), TH-D (17), Observation 458 (10), Settings' Font (11), Madav by default (9), Design themes (12), The
  house theme kept everywhere (9), the two Help blocks (8, 7), A theme worn by the slides (8), Settings compact (10), One default
  colour and Pick a colour (7), The colour window (12), DT1 (71), DT3 (137), TH-A (60), DT5 (72), A dashboard may wear a design theme
  (8). Before TH-F's merge, on the Hero's code: FX4 (7), the front page's band (12), The band: its own pencil (13), The band pinned in
  files (11), The band as a small canvas (9), Observations 447 (5), 453 (8), 454 (6), 457 (20), The front page arranged by the top
  pencil (15). After the readable rule, before the Hero part: A tile's hover lights its border (5), Observation 456 (40), The bottom
  rail (35).
- Neighbours on the app's page, with main merged in: TH-B (150), TH-F (42), DT4 (66), DT2 (99), TH-D (17), Observation 458
  (10), Settings' Font (11), Design themes (12), DT1 (71), DT3 (131), TH-A (54), DT5 (72): all passing. Before TH-F's merge: FX4
  (7), Observations 453 (8), 454 (6), 457 (20).
- Component checks, all passing: `tools/check-filelook.mjs`, `check-cards`, `check-store` (the mark: the figure 1 alone),
  `check-workspace`, `check-dlook`, `check-core`, `check-register`, `check-help`, `check-history`, `check-canvas`, `check-bringin`;
  `python3 tools/tokens.py --check` passes.
- Unit tests, the whole suite, on the head with main merged in through TH-E (#723), TH-G (#721), DA3d3 (#701) and DA3p2d's second
  part (#715; main at 3017bc0): 667 tests, all pass but the one known on main, `tests.test_budgets` (`dash.addBlock`: `cube0` and `sums` 18 over 16). `tests.test_split`'s browser walk (`tools/check-split.mjs`) passed in the last full runs and failed in two earlier ones at
  its download ("Execution context was destroyed, most likely because of a navigation"), the failure the status file names as flaky
  on main: run alone it passed and failed in turn (about 1 run in 3 failed here, 1 in 5 on main itself the same hour). `npm run
  check:start` (the empty start): all checks pass.
- On that head: TH-B and DT2 on both pages, TH-G and Settings' Font on the test page (figures in the lines above and below).
- **After the coordinator's nine messages were read** (they reached the worker only after its report): the strong shade of the dark
  face (`--brand-strong-lit`), the words on a fill of the ink (`--on-acc-ink`) and the measured proof. On that state: TH-B 175 on
  each page; on the test page The house theme kept everywhere (9), Madav by default (9), Settings' Font (11), Design themes (12), DT3
  (137), TH-A (60), TH-G (77), A dashboard may wear a design theme (8), The colour window (12), The bottom rail (35), One default
  colour and Pick a colour (7), Settings compact (10), DT2 (99), DT1 (71): all passing. `check-dlook` and `tests.test_brand` hold the
  new token and its twin; the token check passes. With main merged in once more (63a3985, the handover): TH-B 175 on each page again,
  Madav's lit star and tint held as drawn; `tests.test_rules` passes. The whole unit suite again: 667 tests, the same two known failures
  (`tests.test_budgets`; `tests.test_split`'s flaky walk, which passed alone on the third try).
- **TH-G's block brought to the step** (it was merged while this step was built): three of its checks expected a dashboard's bars in
  the theme's colour itself in the dark face; with the readable rule a dashboard's bars are that colour lightened there. They now ask
  the canvas's rule (`SHOWN`), as DT3's and TH-A's do. A slide's own things keep the colour itself, as the check still holds.
- **Found on main, not from this step: "Observation 458" fails one check since TH-E's merge** ("a band kept in the older form is
  carried over ... nothing lost"): the block expects the band's SVG logo back byte for byte (`K1.objs[0].src === SVGU`), and TH-E's
  reader of a logo now writes the drawing's `width` and `height` into it. Main at aac34df gives the same result with the same seed
  (checked in a separate copy). Left for the coordinator: whether the check or the reader is to change is TH-E's.
- Pictures looked at: the dressed app in light at 1440 (three themes), Settings' rows and Font list, the Design themes window at 390
  dark and 1024 light, a pale and a very dark Brand colour before and after the mended rule; the Hero's card Fonts at 1440 light and
  dark and on a phone (390, touch), and the front page's band after Done.

## Not done, not checked
- The full walk was not run (a worker never runs it).
- The second browser of a company (the shared store's round trip in a real browser) was not walked: the store's rule is held by
  `tools/check-store.mjs`, the page's reading by the block's seeded values.
- A presentation file and the PDF report were not looked at with a dressing theme. A downloaded dashboard's band with the Hero's fonts
  was checked as values (`PORTAL.filelook.band`), not opened as a file in a browser.
- A word of the band given a text style (Title, Heading) keeps the family the style wrote, as on a slide. A name kept before the step
  with a theme's Title font of that time keeps it until the band's section is opened and kept once.
- The words typed on a dashboard's tile keep the house's fonts on a House dashboard; a slide's own things and the leadership page keep
  their own tokens under the readable rule.
- Known on main, not from this step: `tests.test_budgets` (`dash.addBlock`: `cube0` and `sums` 18 over 16); the walk blocks "The
  editing screen's frame" and "Spotlight while presenting".
