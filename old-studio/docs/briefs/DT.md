# Brief DT: the design theme as one place (observation 430)

**Status (20 December 2026):** the owner approved the proposal and the mock ("Design theme proposal is good"; on the mock: "Looks right")
and will start this build in a new session in a new account. Captured in `docs/observations.md`, observation 430 (the owner's words and
choices). Plan it as a group of steps under a coordinator, each step a worker on the stronger model (effort high), merged on the owner's
word after its targeted checks (check-step).

## The owner's request, in short
"Propose to me an idea where the design theme for slides, hero section, dashboard, data, or tomorrow, whatever capability you bring in, I
should be able to design at one place ... so that the user designs at one place and everything follows from there." A user working for
several companies keeps several heroes; a downloaded HTML carries the hero.

## The owner's choices (binding)
1. **A theme holds slides, the hero, dashboards and data** ("Slides, hero, dashboards, data"), and **every later capability adds its own
   section by itself**. The app's own frame (bar, menus, Settings, buttons) keeps the Madav house theme. **Replaced for three values by
   observation 464 (22 December 2026, step TH-B, `docs/briefs/TH-B-build.md`)**: the theme chosen in Settings gives the app its Brand
   colour, its Title font and its Reading font; the app's shapes, sizes, grounds and logo stay Madav's.
2. **Which hero shows** ("The theme each one wears"): the home shows the default theme's hero; a dashboard, and its downloaded HTML, show
   the hero of the theme that dashboard wears.
3. **The band's pencil stays** ("Keep it, edits save to the theme"): a change made on the band in place is saved into the theme the page
   wears; the same editor also stands in the theme's Hero section.
4. **The name stays "Design theme".**
5. **No band on a dashboard's page** (22 December 2026, asked by step DT3: "No band on dashboards"): a dashboard's page shows no band,
   as before; which theme's band a dashboard carries is the theme it wears (`PORTAL.shell.hero.worn(th)`, built in DT3), and its
   downloaded file shows that band from step DT4. So choice 2's "a dashboard ... show the hero" is the file's.

## What the user sees (the approved mock: three screens)
1. **Settings > Design themes**: one card per company theme (in the mock: Brenvo, the default, and two others). Each card shows the
   theme's hero band on top and its slide cover, its name, "Default" on the default, where it is used ("Home page · 6 dashboards · 3
   decks") and chips Slides · Hero · Dashboards · Data. "New theme" at the right (a new theme starts with the Madav theme's values;
   Duplicate copies one; Make default swaps, as today). A click on a card opens its editing screen.
2. **A theme's editing screen**: the bar (back arrow, "Design themes › <name>", Default, Undo, Save in the house colours, "The app's own
   frame keeps the Madav look"); a **rail of sections** on the left: **Basics** (colours, fonts, logo) · **Slides** (cover, closing,
   layouts) · **Hero** (the band and today's whole band editor: Text · Picture · Icon · Line, eight handles, ground Solid/Linear/Radial,
   height) · **Dashboards** (tiles, charts, figures) · **Data** (tables, lists, data views: header tint, figure colour, row lines) ·
   **Downloaded file** (the hero pinned on top, notices at the foot, the dashboard's name); under them "A new capability adds its own
   section here by itself, the same way it appears in Admin Control". The middle shows the section chosen; on Basics an overview of all four
   (a slide cover, the hero, a tile with bars, a table) that **change together when the Brand colour changes**. The right panel: Basics has
   Brand colour (its circle opens the one Colours window), Title font, Reading font, Logo; every other section has **"Follow Basics" /
   "Set its own"** (following, it changes with Basics) and its own rows.
3. **Where each theme shows**: the home wears the default theme's hero (the pencil on the band edits it, saved into that theme); a
   dashboard whose menu says "Theme: <another company>" changes its hero, tiles, charts and tables together; its downloaded HTML carries
   that theme's hero, pinned while the data scrolls, with no pencil.

## Where it stands in the code today (read before planning)
- Design themes: Settings > Design themes and the theme's editing screen (`templates/shell/**`, `templates/editor/**`, `templates/brand.js`);
  rules `.claude/rules/themes.md`, `docs/reference/themes.md` ("A design theme changes the slides only, never the app"; since U8 also a
  dashboard's own tiles when it wears one: `th` on its view, `PORTAL.dlook`).
- The hero (the band): one record per browser, kind `hero`, `PORTAL.shell.hero`, `heroClean`, `views/home.js` `band()`, `heroBg`,
  `heroInk`, its objects `PORTAL.filelook.kit` (`templates/filelook.js`, `tools/check-filelook.mjs`); put into `fp-data` as `hero` so a
  downloaded file carries it (`docs/reference/workspace.md`, the band's rules, and observations 98 and 118: the file's hero pinned).
- The core engine's one table: `templates/register.json` list `core`, rules `templates/core.js` (`PORTAL.core`), Admin Control
  (`docs/reference/everywhere.md`, observations 249 to 252 and 274): every capability is a row; a section of the theme should come from it.

## Rules the build must keep
- Never remove a capability already built: today's slide theme editing, the band's editor and pencil, the band switch, a dashboard's theme.
- The house theme stays on the app's frame; the rule "a design theme changes the slides only" is rewritten in the owner's words (choice 1)
  in `docs/reference/themes.md` and `.claude/rules/themes.md`.
- One central component per thing: a colour through `PORTAL.colour`, the band's objects through `PORTAL.filelook.kit`, a section of the
  theme from the core table; values, never code.
- Nothing lost: today's hero record becomes the default theme's hero on first load; a browser's backup carries the themes' heroes.
- Slides as close to the best presentation program as can be (observation 24g); premium look; light, dark and phone width.

## The steps, built (22 December 2026)
- **DT1**, built (pull request #649, `docs/briefs/DT1-build.md`): the editing screen's rail of sections and Basics flowing into every
  section ("Follow Basics" / "Set its own"); the overview.
- **DT2**, built (pull request #665, `docs/briefs/DT2-build.md`): the hero in the theme: per-theme hero, today's record migrated to the
  default theme; the band's pencil saves into the theme worn; Settings cards show the hero and the cover.
- **DT3**, built (pull request #674, `docs/briefs/DT3-build.md`): Dashboards and Data sections (tiles, charts, figures, tables, lists)
  through `PORTAL.dlook`; a dashboard's theme menu.
- **DT4**, built (pull request #680, `docs/briefs/DT4-build.md`): the downloaded file carries the hero of the theme its dashboard wears.
- **DT5**, built (branch `claude/s17-DT5`, `docs/briefs/DT5-build.md`): sections from the core table: a row declares its theme section,
  so a later capability appears by itself; Admin Control unchanged.
