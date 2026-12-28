# The owner's observations of 4 December 2026 (after pull request 60)

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

Captured one by one with the owner's answers. "Mock" means: the owner chooses from the mock page before it is built.
Everything is built in the engine, the shell or the shared stylesheets, never on one page.

## Add a KPI window (`openWin` in `lib/widgets.js`; the component window follows the same order)

1. The title stands on top, above the chart icons. It **must be typed**: the field starts empty and "Add to the page" stays off until it is filled.
2. All chart icons stand inside one big tile. Flat (as the usual gallery) or each in its small tile: mock.
3. The preview of the chart stands right under the chart icons. Pinned while the options scroll, or scrolling away: mock.
4. The KPI's own filters stand after the preview. The two explaining sentences go; only the label "Define filters".
5. Every dropdown and field is sized to what it holds and packed from the left, one row per group (the Measure row is too wide too).
   A window too narrow for a row: wrap or shrink: open, asked with the mock.
6. The options (What it counts, Grouped by, Numbers, Labels, Targets, Size) are reorganised like an office suite: mock
   (ribbon, format pane, tabbed dialog).

## Top bar

7. The My dashboard icon shows on the front page only.
8. Search is removed everywhere: the glass, the / key, Ctrl+K, asking in words, the command list; the tour and Help lose it too.
9. The template download is removed completely.
10. Actions and decisions stays on every page.

## KPI tiles

11. No text under a tile's title, on any tile of any page, and nothing on hover in its place (figures lines and notes included).
    A message that stands in place of a chart ("A Pareto chart needs...") is not such a line (my reading, said to the owner).
12. A legend is always centred under its chart.
13. The measure is a tile's own: its icons stand on the title's row, top right, beside the chart icon, with the word "Measure" beside them.
14. Any icon of a tile stands on the title's row, top right.
15. A tile's dropdowns (From, To, By, Split by, Show, Rows): on the title's row, or on one line under it: mock.
16. The floating strip of a tile (grip, "Tab...", note, Remove) goes: it pops up on hover, covers the tile's icons, does not look
    like the tile, and "Tab..." as a dropdown is unclear. Replacement: mock (one "more" icon with a menu; quiet icons on the
    title's row; only under the pencil).

## Page tools

17. The row of tools over the KPIs moves to the top bar. Grouped or one for one: mock.
18. One "Needs attention" icon with one count replaces the bell, the triangle and the shield's count; its panel has three parts:
    KPIs out of range, what moved, what is off in the data. The dictionary stays reachable from it.
19. One "Saved" icon replaces the disk (saved filters) and the bookmark icon.
20. Views and bookmarks are one thing: a saved view keeps the arrangement and what the page is filtered to (tab and comparison
    too), under one name, in one list. One can be the one the page opens with; the front page's figures follow its filters
    (my reading: to confirm in the mock).
21. Rows or free canvas: both stay, and the switch stays a visible icon, in the top bar.
22. The pencil's green bar is simplified: mock. Proposal: the bar goes; Add a KPI is the plus alone; Reset to standard, the
    view's name, Keep as a new view and Delete this view are in the saved-views panel; the sentence of instructions goes.
23. Share and Load (a view as a file) are removed.
24. The pencil on a KPI page: decided with the replacement of the floating strip (16).

## Filters

25. Filters are the reader's choice: a filter can be removed, and any grouping of the page's data added (on Chargeback also
    Function and Location, not shown to begin with).
26. The window that makes a page from a file lists the file's groupings with a tick each, the first six ticked.
27. The set of filters is kept with each saved view. The standard view shows the standard set.
28. Removing a filter releases its values.
29. How to add and remove (a plus at the end and a cross on each; or one icon with a tick list): mock.
30. Filters narrower (name inside the pill; or name above at about 140px): mock.
31. Every dropdown, search field and selection across the app more compact, one height: mock (30, 28, 26px).

## Emblem

32. The animated emblem leaves every page but the front page: the KPI pages, their downloaded files, the top right corner of
    every slide. Only the front page and the cover keep it.

## Slide transitions and the show (`present.js`)

33. About 25 transitions, all that can be done well in a browser, grouped as a presentation program groups them. The slide stays live.
34. One gallery of small drawings with names replaces the two rows of words; a click sets it for the slide that shows,
    "Apply to all slides". A window of its own or inside the show's options: mock.
35. Speed: a slider, with the seconds beside it.
36. Direction, where a transition has it.
37. Random.
38. The presentation file carries the transition, direction and duration as the presentation format's own. No sound, no time per slide.
39. More grounds: a fixed set of plain tints and soft gradients as swatches, plus a colour of the reader's own.
    Open: text on a ground too dark or bright; whether the presentation file carries the ground (today: never).

## Switches

40. Every tick box becomes a switch (a track with a round knob that slides).
41. A filter's list of values: a switch on every row, or a lit row with a tick mark: mock.

## The list of slides

42. One pencil in the list's head makes every row's name editable; a changed name is the page's name everywhere (list, tile,
    trail, the title on the slide).
43. The second line of every row goes, whatever it says.
44. The instruction ("Tick the pages to show. Drag a page...") goes.
45. The count ("26 of 26 pages in the flow") and the note at the foot stay.

## Decided from the mock (the private artifact "DTC Portal: proposals to choose from", slug 4b534cab-b1eb-4c37-91ad-560c5f8097da; its source is not in the repository)

- 1/6 Add a KPI: **format pane** (the chart on the left, the options in a pane on the right, one per line, in sections that open
  and shut; "Define filters" on top of the pane). Below about 900px the pane goes under the chart and the chart stays pinned.
  A row too narrow wraps, packed from the left.
- 2 Chart icons: **flat**, as the usual gallery, inside one tile.
- 3/15 A tile's dropdowns: **one line under the title**, each with its name beside it; only Measure and the chart icon on the title's row.
- 4/16/24 A tile's actions: **one "more" icon** (three dots), last on the title's row, with a menu: Move to a tab, Note, Width,
  Download, Remove (and Change, Send to, Edit the figures where they apply). A tile is dragged by its title; its right edge sets
  its width. **No pencil on KPI pages**; a change is kept at once, with Undo for a moment.
- 5/17 Top bar: **grouped**: Needs attention, Compare, Saved views, the rows-or-canvas switch; the line count clickable beside
  what is filtered.
- 5/19/20 Saved views **as drawn**: a view keeps the tiles, the filters and which filters show, the tab and the comparison; a star
  marks the view the page opens with; the front page's figures follow that view's filters. "Standard" is the first line.
- 6/22 The green bar goes, its parts as in the mock's table.
- 7/30 A filter: **the name inside the pill**, sized to its text.
- 7/29 Adding and removing: **a plus at the end, a cross on each** (the cross under the pointer; a long press on a touch screen).
- 8/31 Every control **26px** high, text 12px; a phone keeps 30px.
- 9/41 A filter's list of values: **the chosen row lit, with a tick**; no box. Switches everywhere else.
- 10/34 Transitions: **a window of its own**, opened by a Transitions button in the slide's bar.
- 11/39 Grounds: fourteen swatches (two dark) and a colour of the reader's own; **on a dark ground the text turns white by a fixed
  rule** (the ground's darkness) and the tiles take the dark look; **the presentation file carries the ground** on content slides
  (cover and closing slide stay the template's).

## Built

All 45 are built, in five pieces (pull requests 61, 62, 64, 65 and 66). The open points of 39 were settled as the mock said:
a dark ground turns the words white by a fixed rule, and the presentation file carries the ground.

# The owner's observations of 8 December 2026 (after pull request 123)

Written down as they arrive, numbered, in the owner's own words; each gets what its screenshot shows, the part of the app
it touches and its status once known. On 8 December the owner chose to take them **one by one** rather than list them all first: each is asked about, built and
merged on its own, in the order the owner names.

1. "There are too many things. I see a lot of things duplicated. Before we develop any new things, I want to understand and
   simplify what I find is an issue or duplication."
   No screenshot. Touches the whole app. Reading: no new feature is started until what is duplicated has been listed,
   understood and simplified; this stands before every later observation. "No capability removed" still holds: a duplicate
   is folded into one place only when the owner says so. Status: open.

2. (The owner's "first point" of the second message.) "On the hero section in the main page, remove that animation because
   the hero section has to be fixed. Every time that animation text increases or decreases, the hero section keeps changing
   its size, so let's remove that animation in the hero section."
   Screenshot (the front page): a red box round the band's lit figure and its words, an amount and the achievement
   it stands for, four lines of text beside the figure. The mark is on
   the figure that turns, not on the emblem at its right. Touches the front page's band (`home()` in `views/home.js`, the
   band's lit figure). **Status: done** (8 December 2026, the pull request that holds this note). Built as the owner's
   answers below say: `band`, `heroPlace`, `heroLook` in `views/home.js`; `PORTAL.shell.hero`, `heroClean` and the Settings
   switch `#set-hero` in `shell.js`; `logo` in `engine/build/frontpage.py`; the walkthrough block "the front page's band".
   The owner's answers (8 December):
   - In place of the turning figure: **nothing**.
   - "The way the hero section should work is like a placeholder. A placeholder where the user uploads should work. If the
     user uploads a static image, then you display the static image. If the user uploads an animated document, then an
     animated document. If the user does not upload anything, then there is nothing to show. The hero section will have three
     parts: logo; on the left section, a long text; on the right side, we give another placeholder for the user to upload."
   - Whether the document tiles below the band keep turning their figures: not answered (left as they are until asked).
   - "Let's change the way the hero section works. The user should be able to click on an edit. Add pencil button in the top
     row. When the user clicks on that, it should make the hero section editable. In edit mode: user should be able to upload
     a logo on the left, where we have the Schneider Electric logo today. User should be able to type text. On the right
     side, user should be able to upload anything, give a placeholder, and then user should be able to choose hero color.
     Give the color selection option."
   - Chosen from the prompts: the colour is **any colour only** (a picker, no ready swatches); the right side takes
     **pictures, still or animated**; the logo uploaded on the band is **the band's alone** (slides and files keep the
     company's logo).
   - "Also, the user should have the capability to switch off the hero section altogether if he does not want to have it."
   - "Switching off, switch on hero. Put that in settings."

3. (The owner's 2.) "If you observe the screenshot, there's a duplication of the company template. On the main screen, we
   have something called 'Make It Yours.' In settings, we have something called 'Your Company.' Again, in settings, we have
   text size, text weight, and font. Again, 'Your Company' and 'Make It Yours' also have this, so there's a lot of
   duplication on the same topic."
   Screenshots: on the front page a red box round the button "Make it yours" (the home's tool row, beside Sources and New);
   in Settings a red box round "Text size", "Text weight" and "Font" (Standard, Poppins, Segoe UI) and a second round "Your
   company · Names, colour, logo, emblem and slide template · Set up". Touches the home's tool row (`views/home.js`),
   Settings (`shell.js`: the text size, weight and font rows; `coOpen`, Settings > Your company and its Theme section). The
   same subject (how the app looks: company, theme, fonts, sizes) is reached from three places. An instance of observation 1.
   Status: partly done (8 December): "Make it yours" left the front page and "Your company" is Settings > Design themes; the text size, weight and font rows of Settings wait for what a theme holds.

4. (The owner's 3.) "The objective is to allow a user to have his own theme, be it for personal use or company use. A user
   should be able to have more than one theme, with one theme set as the default. A user should be able to create a dashboard
   or a slide using any themes that he selects. When creating a new dashboard or a new slide, the first option is for the
   user to choose which theme. If he does not select, the default theme is applied."
   No mark of its own; said with the screenshots of 3, as what the one place for looks is for. Touches the theme
   (`engine/theme.py`, `templates/brand.js`, `PORTAL.theme`, `theme` in `portal.company`), the workspace document (several
   themes kept, one the default), the New windows (dashboard, slide, presentation, from a template, bring your figures) and
   every document's record (which theme it wears). Today there is one theme for the whole app, changed in parts. Status: open.

5. "Remove all this Schneider-specific text displayed in the backend. This tool is supposed to be universal."
   Screenshot (Settings > Your company): red boxes round the grey hint words inside the empty fields: Company "Schneider
   Electric", Short form "Schneider", Product "Digital Technology Centers", Product, short "DTC"; and in "Words of your
   trade" both columns, One and Many: "CoE / CoEs", "CHR / CHRs", "Work ID / Work IDs", "SESA ID / SESA IDs", "Eole ID /
   Eole IDs", "Cluster / Clusters". Not marked but of the same kind in the same window: the preview at the right (the
   test company's logo and name on the band, "Time at Schneider", its cover and closing slide). Touches `coOpen` in
   `shell.js` (the fields' hints are the build's own settings, read from `PORTAL.company` and its `terms`) and what the
   window's preview shows. The owner's rule of 5 December ("a universal tool") applied to the settings screen: a field
   must not show one company's words as its hint. To ask before building: what an empty field shows instead (a neutral
   example, or nothing), and whether the preview is meant too. Status: open.

6. "We will redesign your company data. I would like to call it a design theme. I will give requirements on what needs to
   be changed."
   No screenshot. Touches Settings > Your company (`coOpen` in `shell.js`) and everything that names it ("Your company" in
   Settings, Help, the tour, `WORDS` in French and Spanish). Decided here: the screen is redesigned and is called "Design
   theme". The requirements are still to come from the owner: nothing is designed or built until they are given. Belongs
   with 3, 4 and 5 (one place for looks, several themes, no company's words as hints).
   The owner's requirement, first step (8 December): "In Settings, rename your company as Design Teams [Design themes].
   Inside that, a user can create multiple themes. Right now, we have your company and setup. It is just one setup. What I
   want is: instead of your company, we will rename it as theme. When you click on that, give an option to create a new
   theme, as many themes as the user wants. One theme can be set as default. First, build that, then we will change what
   should be inside a theme."
   Chosen from the prompts: a new theme starts as **a copy of the default**; the app's built-in look is in the list as
   **"Standard", fixed, can be duplicated**; **"Make it yours" leaves the front page** (Settings is the one place).
   **Status: first step done** (8 December 2026, its own pull request): Settings > Design themes, the list (`thOpen`), New,
   Duplicate, Rename, Remove, the default star (`thDefault`), "Standard" fixed, "Make it yours" off the front page. **Still
   open: what a theme holds** (the owner gives it next), and with it 4 (a theme per dashboard or slide) and 5 (the hints).
   The owner's requirement for what a theme holds (8 December): "A user can upload a company template. If a template is
   uploaded, derive details from the template: the font, colors, the format, and everything. Can this be done without a
   model? Is it working today? Then, once it's derived, the user should be able to change that. That's option one. Option
   two: the user may not have a template. The user may want to define the design details."
   Where it stands today (checked in `templates/brand.js`): a presentation file template is read in the page by fixed rules, no
   model. Its cover, content slide (title, subtitle and main areas), closing slide, logo place and ground are derived and
   used; its two fonts are derived, and worn by the pages only when the template embeds the font file or one is given; **its
   colour scheme is read only to draw its own slides: the app's brand colour is not taken from it** (typed by hand today).
   Chosen from the prompts (8 December): the template's **first accent is the brand colour, the others offered** as swatches;
   the template's fonts are **used when the device has them**; Settings keeps text size, weight and font, and **"Font" becomes
   a dropdown of the fonts the laptop has**. On the screen's other parts: "Rename company as Title. Remove the rest."
   Then, with screenshots of the theme's screen:
   - "Remove all of these sections highlighted in red": red boxes round Short form and Product, short; round Product; round
     Currency; and round the whole of Words of your trade. Company is not boxed (it becomes Title). Blocks of Ops KPIs is in
     view below, not boxed.
   - "Remove these sections too": the Theme section's **Motion** (length of a motion, rise under the pointer, glow) and
     **Colours** (face, text in the brand's dark colour, the twelve colours of a face).
   - On "Logo, emblem and slide template": "give the user the option to 1. upload a logo. The user can upload more than one
     logo. 2. Option to upload a template (presentation file type only) 3. Option to upload Cover Slide (presentation file type
     only) 4. Option to upload Closing slide (presentation file type only)".
   - On the Theme section's **Text** and **Shapes** groups (sizes, weights, corners, controls, control height, shadows):
     "Retain this section. This is interesting. Now, what I want is: on the right side, whenever a user uploads a template,
     or if a user does not upload a template, I want you to give a preview of how a slide will appear. By changing these
     options, the preview should change and show how it will appear. Let us define a plane. Let's define how a slide with the
     position of tiles, subtitle, and everything should appear, how complex it is to copy from a template, and ensure it's
     perfect. The user should either derive from the template, or the user should be able to pick and choose here what
     should be the template. I'm trying to make it more consistent because we are working on this without model - propose
     options to me. Recommend to me what the best way to do that is."
   Not answered yet (asked once, not to be asked again unless the owner raises them): which of several logos is the one in
   use; whether the Emblem tile stays; whether "The template's fonts" box stays.
   The owner's decision on the slide plan (8 December): "I would recommend A, B, and C. If the user uploads a template, then
   it's A. If the user does not have a template, then we need to give option B: ready-made designs, standard designs. In
   either case, if the user uses A or B, we should allow the user to: drag and drop; define his own width, tile, and subtitle
   sizes; reposition. We need to allow the user to customize how the slide should look for him." Chosen from the prompts: with
   no template, **a few starting designs**; places are set by **dragging on the preview**; the order is **uploads, derive,
   preview, picker**, each step tested and confirmed. So: one slide plan, filled from a template or a starting design, then
   one editor for both (guard rails: a grid, no overlap, inside the slide, least sizes, one click back to what was derived).
   And: "This theme here and all of its definitions are applicable for the dashboard also." So whatever a theme defines
   (colours, fonts, text, shapes, what is derived from a template) reaches dashboards as it reaches slides, and the live
   preview shows a dashboard beside the slide.
   And: "When you are defining the right preview, I want the grid so that the user knows the measurements. This is my theme
   screen. Give the option to make it full screen so that the user gets the best of the screen while defining his theme. The
   center part between the left settings and the right preview: make it a movable, adjustable window." So: the preview
   carries a grid with its measures (with the slide plan, step 3); the screen has a full-screen button (`#co-full`) and the
   line between settings and preview is dragged (`#co-split`), both kept for this device (`portal.theme-screen`): built.
   The aim in the owner's words: "Make this theme in such a way that your engine should be so good at adopting everything
   from a template and then allowing the user to change. For the situation where there is no template, the user should have
   the flexibility to define the template, either by selecting an existing template option or by building it from scratch. It
   has to be super dynamic, customizable, user-friendly, and flexible, and the user can design multiple options for himself."
   On the section "Blocks of Ops KPIs" (a screenshot of it: Support team, Projects, CHRs, Run Support, each "The portal's own
   block", and "A block of your own"): "Remove this. This is again specific to the Schneider Electric current example."
   And: "Again, do not limit to what I requested. My requirement is simple: a super dynamic capability for a user to adopt
   from his company or his template and modify it, or rebuild a template from options or absolutely from scratch, with full
   flexibility. That becomes a base for all the slides and dashboards that the user will create. Give maximum flexibility and
   options, which also will help this tool to make Madav.ai one of the finest, robust tools."
   On what "remove" means: "I don't want to have legacy unused code in the system. When we say 'remove it,' I think it's
   better to remove it in the codebase. What do you recommend?" Chosen: **"Delete both layers now"** (the screen's code and the
   browser's handling of those values, and also the currency, the words of the trade and the list of Ops blocks in the
   settings file and the build: the built-in pages write neutral words and the euro unless a data file names a currency; the
   four blocks of Ops KPIs are fixed, a block of one's own is gone), and for later removals **"ask me each time"**.
   **That wider deletion was a mistake and is undone** (8 December, the same day). It changed the words on Chargeback and Ops
   KPIs (CoE to Department, CHRs to Change requests) and removed the currency and the Ops blocks from the build. The owner:
   "Do not overengineer what I did not request. I requested to remove these from theme design. I did not ask you to change in
   chargeback." and "Revert back chargeback data's changes. It has nothing to do with design. Any dashboard will have filters
   based on what was loaded from the file. Do not mix things. Your job is to focus on fixing, right now, the design theme."
   The commit was reverted whole: the pages, the readers, the settings file and the store are as before. What stays removed is
   what the owner marked on the theme's screen, and only there.
   Status: **the screen as marked is built** (one Title; Short form, Product, Product short, Currency, Words of your trade,
   Blocks of Ops KPIs, Motion and Colours off the screen; full screen and the dragged line), waiting for the owner's word to
   merge. **Still to build, in the order chosen**: the uploads (several logos, template, cover, closing), deriving colours,
   fonts and text styles from the template, the slide plan with its live preview and grid, the layout picker, and the
   Font dropdown in Settings.
   **Steps 1 and 2 built** (8 December 2026, waiting for the owner's word): the uploads (up to eight logos with one the main, a
   template, a cover slide and a closing slide as presentation files whose first slide takes the template's place on screen and in
   the presentation file; the Emblem tile off the screen; neutral words where a theme has none) and what is derived from a
   template (its first accent as the brand colour with the six accents as swatches, its fonts worn where carried or on this
   device and said so, its title and subtitle styles shown, not yet applied). Not yet answered, so built as the screen reads
   best: the main logo is the one the app uses; "The template's fonts" stays under the template.
   **Step 3 built** (8 December 2026, waiting for the owner's word): the slide plan, one record of values derived from the
   template or the slides in use, four starting designs and From scratch, every value changed marked and given back, the areas
   dragged on a live preview with a grid, rulers and measures (With content or Empty layout), a dashboard beside it, and the
   plan applied to slides on screen and in the presentation file; nothing changed, nothing moves.
   **Step 4, the Font dropdown and sharing the plan built** (8 December 2026, waiting for the owner's word): the template's layouts
   drawn small in the Slide plan, a click makes one the content slide (on screen and in the presentation file); Settings' Font is a
   dropdown of the theme's fonts and those of the device; the slide plan, the layout with it, goes through the shared store.

   The owner's review of steps 1 to 4 (8 December, evening), in the owner's words, item by item:
   a. "New theme will always, when not copied from existing theme, by default, have Madav theme colors and details. It gets
      overwritten based on the uploaded template, or the user can manually change."
   b. "In the shape and area section, the X Y width/height tiles: currently, it's only input. Give an option to increase or
      decrease on the right side of the tile."
   c. "Text tile and subtitle color options don't give green. This is not for Schneider. Give just one option to choose any color."
   d. "Can you move this shape and areas, text, ground, tiles, and on the top, under theme, you again have fonts, text, shapes?
      Move everything under one section rather than breaking into two separate sections."
   e. "Fonts: I requested you to give a dropdown to choose from the system fonts. [Madav's] display will be the default font. If
      the font is not available on a phone or Mac, but other fonts are, the user should be able to choose what is available in
      the system." (Read as: in the theme's fonts, a dropdown of the device's fonts; the Madav theme's font is the default.)
   f. "For ground, give the option to add a background picture, like [presentation program], where a background image can be added."
   g. "On the right side, why do we have that dashboard section? Remove that dashboard title by month in chart preview. Think
      it's not required. Only remove preview. Don't remove the capability behind where it is applicable for the dashboard."
   h. "In brand color: six colors are Schneider-specific. Just the titles and figures, brand, dark ground, small colored text.
      Just keep four of them. Remove emblem words, dark theme. I'm assuming dark ground is for dark theme."
   i. "In this slide creation, on the right side, give an option where the user wants to position the logo and the page
      numbers. That way, when the user positions that window, the logo is displayed there, and the page number is displayed
      there. If it is not used, then that section can be used for the main page."
   Status: **items a to i built** (8 December 2026, waiting for the owner's word): a new theme starts on the house theme (its look,
   its accent, `plan.house`: the slides' texts, ground and tiles in its values; the starting designs in its sizes and colours);
   steppers on the area fields; one picker for a title's and a subtitle's colour; one section "Look and slides" (Start from, Fonts,
   Text, Shapes and areas, Ground, Tiles and shapes, each control once); the look's fonts as Settings' own dropdown of the theme's and
   the device's fonts; a picture on the ground (Fill, Fit, Stretch, Tile, transparency) on screen and as the presentation slides' own
   background; no dashboard in the preview; four brand colours; the Logo and Page-number areas, on screen and in the presentation file.
   Judged here, not asked: with no template of its own, the slides' areas stay those in use (only their texts, ground and tiles are
   the house theme's), since the slides really stand on that template; the theme's tile corner and shadows stand for the plan's own
   two (one control each).

   The owner asked (9 December) what the four brand colours are and where they are used (answered: Brand for fills, lines,
   charts and chosen buttons; Titles and figures for titles and large figures; Small coloured text for links and names; Dark
   ground for the front page band, the dark slide ground and the phone's bar). Then: "Do not start building. Capture all
   requirements. Once I say 'start building,' only then start." New requirements are written below until then.

   Requirements of 9 December (captured, not built until "start building"):
   j. "Allow the user to copy and paste more than one logo on a slide. Right now, it only allows one logo option." Screenshot:
      the slide preview in Empty layout with the Logo area at the bottom right (the main logo drawn in it), boxed in red; the
      theme has two logos uploaded. Reading: a slide's layout can hold several logo areas, each showing a chosen logo of the
      theme, added by copy and paste (and by a button), each moved and sized on its own.
   k. "If a user wants to draw a box when in an empty layout, I am unable to draw a box. As I said, template creation has to be
      flexible. For example, let's say I want to have two boxes in the main all the time as a template, so I should be able to
      add boxes. Allow that flexibility." Reading: in the slide plan, boxes of the user's own can be drawn on the preview
      (Empty layout and With content), inside the main area or anywhere on the slide, as many as wanted; they are part of the
      template, so every slide of a theme carries them.
   l. "Remove that dimension in page number and logo. It's a little annoying. Just add section, page number, and logo. The user
      should be able to increase, decrease, or position the size. Same for main, subtitle, title: remove that dimension. When the
      mouse is hovered on that section, show the dimension, but no need to show it constantly on the slide." Screenshot: red
      boxes round the measures written on the Page number label ("0.6, 5.2 · 1.9 × 0.3 in") and on the Logo label ("8.9 · 0.7 ×
      0.6"), the Logo label also covering the logo. Reading: an area shows only its name; its measures appear on hover (and while
      dragging); moving and sizing stay as they are.
   m. On the preview's band ("Front page, cover and closing slide"; screenshot: a dark navy band with the logo in white, the
      title "Madav" in white and "1,248" in blue): "If the logo is in blue, why is it coming in white? Where is this background
      color coming from? Same for the text color: where is it coming from?" Answered: the background is the theme's Dark ground
      colour; the logo is turned white by a filter on purpose, the old rule for a logo on a dark band (`.co-logo` in shell.css);
      the title is always white; "1,248" is a sample figure left from the band that turned figures, in the Brand colour. This
      preview is out of step with the real front page band, which since 8 December shows the logo in its own colours when it is
      the band's own, has no turning figure, and takes any colour of the editor's with the words white or dark by contrast.
      Chosen (9 December): the preview band **matches the real front page band** (logo in its own colours, the title, no
      sample number; colour and words by the same rules).
      Asked "Where will the band color come from?"; chosen: **Dark ground, unless set on the band** (as today: the theme's
      Dark ground colour; a colour picked with the pencil on the front page overrides it for the band; the preview shows the same).
   n. "Look and slide section move up, before logos, templates, cover, and closing slide." Reading: on the theme's screen the
      section "Look and slides" stands above "Logos, template, cover and closing slide" (order: Title, Brand colour, Look and
      slides, Logos, template, cover and closing slide).
   o. "Remove template font." Asked how far; chosen: **delete it from the codebase**: the box "The template's fonts" on the theme
      screen, uploading font files for a template, and carrying a template's embedded fonts (screen, build, store, checks and docs:
      `engine/build/tfonts.py`, the `tf*` rules in `brand.js`, `coTfOf`, `tfiles`, `tests/test_tfonts.py`, the walkthrough block
      "The template's own fonts", `"fonts"` in the second company's settings and `tests/templates/Fontface.pptx`'s role). A
      template's font is then used only where the device has it (the measured rule of step 2 stays). Said beforehand: the second
      test company's template loses its carried font.
   p. "The rule is simple: the font comes from the chosen font in title [and] reading. If that font does not exist, then the
      Madav Display Standard font is applied." Reading: a theme has two fonts, chosen in its Fonts group: the title font and the
      reading font. Pages and slides use them. A chosen font that a device does not have gives way to the Madav house theme's
      own font for that part: "Madav Display" for titles and "Source Serif 4" for reading (both carried in the page, so every
      device has them). No other source of fonts: not the template's, not a font file of the template (item o).
   q. On the Theme row of "Look and slides" (screenshots: "Madav house" and "Classic" as two buttons, red boxes round them;
      choosing Classic turned both fonts to Poppins): "What is this theme, Madav House and Classic?" Answered: the two built-in
      looks in `themes/`; Madav house the app's default, Classic the portal's look before 5 December. Then: "Remove the classic
      look from the codebase and everywhere, as an application it always stays as per Madav house theme because this will go as
      a product inside Madav.ai." So: Classic is deleted everywhere (`themes/classic.json`, its fonts, every place that offers or
      reads it, tests and docs); the Theme row and "Back to the house theme" leave the screen (one look only); the app is always
      the Madav house theme, under which a theme of the user's changes only its own values. Said beforehand: Classic is today
      the reference every stylesheet's steps are named after (`--rd-14`, `--fz-12_5`, `tools/tokens.py`, `ladder` in
      `engine/theme.py`), so the steps are re-based on the Madav house theme; every page's look must stay as it is under the
      house theme (measured before and after). The second test company's made-up theme (`tests/theme.json`) stays as a test of
      a theme file of one's own, unless the owner says otherwise.
   r. Screenshot of "Look and slides": a red box round the starting designs (As in use, Ruled, Centred, Band, Minimal, From
      scratch), a green box round the preview's "With content / Empty layout" switch. "Remove these themes marked in red. We have
      in green, as shown, either from template or empty layout. That's good enough. Let's keep it simple. Just allow the user to
      draw boxes and multiple logos. By default, give one [layout] like you have in empty layout. The user can change the
      dimension, copy, recreate, or do whatever they want. Ask me questions if it is not clear." Reading: no starting designs; a
      theme's slide layout comes either from its uploaded template or, with none, from one default layout (title, subtitle, main
      area, a logo, the page number, as the Empty layout shows today); the user then edits it freely on the preview: draw boxes
      (item k), add logos (item j), move and size every area, copy an area, remove one and draw it again. The preview's two
      views (With content, Empty layout) stay.
      Chosen (9 December): the six starting designs are **deleted from the codebase**; the template's layouts picker is
      **deleted from the codebase too** (the thumbnails, both readers' listing of layouts, the stored choice, the store field, checks); copying an area is **Ctrl+C / Ctrl+V and a Duplicate icon**, and
      "Right-click, copy, paste, and duplicate also should work" (a menu on right-click with Copy, Paste, Duplicate, and Remove);
      **one page number** (moved, sized or switched off), several boxes and logos.
      **Status: the deletion built** (9 December 2026, waiting for the owner's word): the starting designs, "As in use", "House
      theme" and the "Start from" group, and the template's layouts picker (both readers' listing, `plan.layout`, the store's field,
      the test and the walkthrough block) are gone from the codebase; a theme's layout is its template's or, with none, the one
      default layout (the slides in use, with the house theme's title, subtitle and ground). Boxes of one's own, several logos and
      copying an area (items j, k and the copy, paste and duplicate here) wait for their own step.
   Chosen for j and k (9 December): a box of one's own is **a place for content** (the slide's tiles fill the boxes in order;
   it may carry a fill and an outline); each logo area's logo is **chosen per area** from the theme's logos (a new area starts
   with the main logo).

   s. Screenshot of the Brand colour section with "Set the shades yourself" on, a red box round the Dark ground swatch:
      "Whenever you are giving, anywhere in the application, a color picker, always give the option to enter a hash code. It's
      along with red, blue, and green. It's easier to get those hash code numbers, paste, and keep it consistent everywhere."
      Reading: every colour picker of the whole app (the brand colour and its shades, the text colours of a slide plan, the
      ground, the front page band's colour, a slide's ground of one's own, a tile's colours, a text's format bar, a chart
      member's colour, a page's ink...) is one control of the app's own: the colour, a field for the hash code (#rrggbb, a
      pasted code taken with or without the #), and three fields for red, green and blue (0 to 255), all kept in step; the
      device's own picker can still be opened from it. Applies everywhere, not only on the theme screen (the owner's word).
   t. Screenshot of "Look and slides": the Fonts group (Title font Madav Display, Reading font Source Serif 4), the Text group
      (sliders, then the Title and Subtitle rows: size in pt, Regular or Bold, alignment, colour) and "Shapes and areas" (Title,
      Subtitle, Main, Logo, Page number with X, Y, Width, Height). "Where does the main section, sub title font come from? I only
      see title and reading font. It's confusing." Answered: today a slide's title and subtitle are written in the slide
      template's own heading font where the device has it, else in the font the page carries for slides (Poppins), not in the
      theme's Title font; the Main area's content is written in the Reading font; the Page number takes the subtitle's colour at
      a small size. Then: "Instead of giving it here as a constant, can we give it on the right-side box, where the user can
      choose different fonts and sizes, like Windows, to choose font, alignment, and color at each window level? What do you
      say?" Reading: the text's format leaves the settings column; on the preview (the right side), a click on an area chooses
      it and a format bar as in a word processor or a presentation program sets that area's own font, size, weight, alignment and colour.
      And: "Or give one font, alignment, everything. The user will select a box on the right and define the font. I want more
      flexibility for the user to customize all of this font and alignment by box." So every box (title, subtitle, main, page
      number, each box drawn) has its own text format, set on the preview.
      Chosen (9 December): the format stands in **a ribbon fixed at the top of the preview** and acts on the box chosen. **"Let's
      keep this theme for a presentation program only. We will come to the dashboard in a while. I think clubbing the dashboard and Slides in
      one theme could be confusing. For now, for our discussion, let's assume this theme is only for Slide."** Options: "I want
      maximum features of the vendor capabilities with regard to font alignment capabilities, which are must-haves, something that
      Claude uses in a design whiteboard", ticked: italic and underline, vertical alignment, line and letter spacing, the box's
      fill, outline and padding (on every box). The Main box's format sets **the text inside its tiles on slides** (tile
      headings, figures, text); dashboards keep their own.
      Chosen next (9 December): the Fonts group and the Text sliders on the left are **left for the dashboard talk** (untouched;
      only the Title and Subtitle rows move to the ribbon). A box's font list is **the theme's two fonts first, then the fonts
      this device has**, with item p's fallback (the Title box Madav Display, the others Source Serif 4). The ribbon also has:
      text extras (strikethrough, highlight, A+ and A-, superscript and subscript, justify), paragraphs (bullets and numbering,
      indent, space before and after), box behaviour (autofit: shrink the text, grow the box or neither; text direction; outline
      dash; corner roundness; shadow; transparency), a format painter and "As the template has it". And: **"I want all of this as
      a central capability. We will use this inside the dashboard, inside slides when creating an individual slide. Create these
      the vendor capabilities as a central capability."** So the ribbon is one component of the app, used on the theme's preview,
      on a slide of one's own and on a dashboard.
      Chosen last (9 December): **the ribbon replaces the format bar of 7 December** (`fmtBar` in `lib/widgets.js`; text
      formatted with it keeps its look, read into the ribbon's values; the old bar's code is deleted, confirmed before deleting).
      **It formats the whole box, and selected words while typing** (font, size, bold, italic, underline, strikethrough, colour,
      highlight, superscript and subscript on the selected words; paragraph and box settings always on the whole box).
   u. Screenshot of "Look and slides", a red box round the whole Text group (the sliders Text, Small text, Headings, Titles, Text
      weight, Heading weight, Strong weight, and the Title and Subtitle rows): "Now that we will manage all of these on the right
      side with the panel, do we really need this on the left side?" Answered: the Title and Subtitle rows go to the ribbon
      (item t); the sliders do not touch a slide at all (they size the app's pages and dashboards). Asked how far it goes.
      Chosen (9 December): the seven sliders are **deleted from the codebase** (the sliders, their stored values, their checks; a
      theme saved with them is read without them; the dashboard theme gets its text settings anew later). Settings' own Text size
      and Text weight stay. Also leaving the left side: **the areas' X, Y, Width and Height fields** (they stand in the ribbon for
      the box chosen, as a presentation program's Size and Position) and **the Fonts group, deleted from the codebase** (the group, the
      theme's own font choice, its uploaded font files, stored values and checks). Each box picks its font in the ribbon, the
      house fonts (Madav Display, Source Serif 4) first and as the fallback: this replaces item p's "chosen font in title
      reading" (its fallback stays). The app's pages always wear the house fonts; Settings' own font choice for a reader stays.
   v. Screenshot of "Look and slides", a red box round "Tiles and shapes" (Tile corners, Box corners, Small corners, Controls
      Round ends or As boxes, Control height, Shadows None / Classic / Madav house, Border, Padding, Gap, and the line "The
      corners, the controls and the shadows are the theme's own, on dashboards and slides. A border, a padding and a gap are the
      slides'."): "This is dangerous. See all of these corners: box corners, small corners. These dimensions should be applicable
      for the content or the section inside the slide on the right side. They should not change the application look and feel.
      The application should always, always be Madav design. There should not be any functionality to change the Madav house
      theme on how the overall application is displayed. Is there any confusion?" Reading: **a design theme changes slides
      only, never the app**; the app is always the Madav house theme. What a slide's tiles look like (corner, border, shadow,
      padding, gap) is set on the right, for the content inside the slide.
      Chosen (9 December): **the app-look controls and the mechanism behind them are deleted from the codebase** (a theme's power
      to change the app's look, the settings file's option to name another app theme, the second test company's made-up app
      theme; the app is the Madav house theme in code; values a theme saved before are ignored). **The brand colour stays the
      app's accent too** (the app keeps the house look and takes the theme's brand colour as its accent, as now). Slide tiles:
      "What you have today on the left-hand side, keep that section, but make it applicable only for the slide." Settings'
      light or dark, text size, text weight and font stay as each reader's comfort. Then (9 December): the section keeps **all
      nine controls, mapped to slides** (Tile corners and Shadow, Border, Padding, Gap the slide's tiles; Box corners the boxes
      inside a tile; Small corners small marks such as pills; Controls and Control height the pills and buttons a slide shows),
      none of them touching the app. **The section is the default for every tile on the theme's slides; the ribbon overrides
      it for a box chosen on the preview** (its own fill, outline, padding, corner or shadow, marked as changed, with a way back).
      **Status: the section for slides built** (9 December 2026, waiting for the owner's word): the nine controls are values of the
      slide plan (`tiles.*`), the house theme's own until changed, worn only by a slide (on screen and in the presentation file), never
      by the app (measured before and after); Shadows offers None and the house theme's. The ribbon's override for a box chosen
      waits for the ribbon.
   w. "Thin rule under it. Remove that from the left side. On the right side, wire ribbon: allow the user to add shapes, colour
      fill, to design the template." Reading: the Ground group's "Thin rule under it" switch leaves the left side; the ribbon on
      the preview gains an Insert part: shapes the user adds to the slide's design, each with its colour fill.
      Chosen (9 December): **the thin rule is deleted from the codebase** (switch, stored value, slide and a presentation program drawing,
      checks; a line shape replaces it); **Band behind the title stays** on the left. Insert offers **every kind asked**: basic
      shapes (rectangle, rounded rectangle, oval, triangle, diamond, pentagon, hexagon), lines and arrows (line, arrow, elbow
      connector: a slide's own design may have arrowheads), a presentation program's extras (block arrows, stars, callouts, chevrons,
      brackets), a text box and a picture or icon. **A shape is decoration**: content never flows into it; it may hold words of
      its own, formatted by the ribbon; a box (item k) stays the place for content. **A shape stands on every content slide of
      the theme**, on screen and in the presentation file (as a slide master's). Also: front and back order (behind the template's
      own drawing too), rotate, flip, group, align and distribute, and fill as a colour, a gradient of two colours or with
      transparency, an outline's colour, width and dash, and a shadow.
      **Status: the thin rule deleted** (9 December 2026, waiting for the owner's word): its switch, its stored value, its drawing
      on a slide and in the presentation file, its words and checks.
      **Status: Insert built** (9 December 2026, waiting for the owner's word): the ribbon's Insert (the shapes' gallery in six
      families, a text box, a picture, the icons' gallery) and Rotate and order (turn, flip, order, behind the template's drawing,
      group, align, distribute) on the theme's slide preview; a shape is decoration with words of its own, filled with a colour,
      a gradient or transparency, outlined, with arrowheads on a line and a shadow; it stands on every content slide on screen and
      in the presentation file as the presentation format's own preset, in the content slides' layout (a slide master's shapes) or, where those
      slides hide it, on each of them. Walkthrough block "Shapes on a theme's slides".
   x. "What is the purpose of border, padding, and gap? Do we need that for the slide?" Answered: they set the tiles inside a
      slide's Main area (a line round each tile; the space inside a tile; the space between tiles). Chosen (9 December): **keep
      them, as decided in item v** (the section's default, the ribbon's override for a box chosen).
   y. "Cover slide and closing slide. Make sure: if a presentation file is loaded/uploaded with animation in it. It's managed to consider
      that, and the animation is shown when using it as a slide on HTML here. Are you able to manage that?" Answered: yes for the
      common effects. A presentation file keeps its animations as a timeline of steps (`<p:timing>`: each shape's effect, entrance,
      emphasis, exit or a path, its trigger, delay and length), which can be read by fixed rules and played on the drawn slide;
      today the cover and closing slides are drawn still. Video and sound in a slide are not played; an animated GIF moves.
      Chosen (9 December): **as in a presentation program** ("with" and "after" steps run by themselves, each "on click" step waits for a
      click, the right arrow or Next, then the next slide; going back shows the slide finished); **the common set** (about 30
      entrance, emphasis, exit and motion-path effects as a presentation program plays them; a rare one as the nearest and named on the theme
      screen); played **on the theme screen's Cover and Closing tiles** (with Replay), **in a downloaded HTML file**, and the
      uploaded file's **own slide transition** is used when that slide comes in. This is for the separately uploaded cover and
      closing slides (not the main template's first and last slide). The presentation file keeps their own animations.
      **Status: built** (9 December 2026): `animOf`, `transOf` in `templates/brand.js`, `anPlay` in `templates/present.js`, the tiles'
      Replay and line (`coAnimSay`); the test file `tests/templates/Animated.pptx` (`tools/make-animdeck.py`); walkthrough block "A cover's animations".
   **Status of items j, k, l, m, n, t, u, the ribbon's part of v and the copy and paste of r: the first part of the ribbon built**
   (9 December 2026, waiting for the owner's word): the format ribbon as one component of the app (`templates/ribbon.js`,
   `PORTAL.ribbon`: Font, Paragraph, Box, Size and position, Arrange), fixed at the top of the theme's slide preview and acting on
   the area chosen; the Text rows and the areas' fields off the left side; each area's own format (`fmt`), boxes drawn with the Box
   tool and filled by the slide's tiles in order, logo areas each with its logo, Ctrl+C, Ctrl+V, Duplicate and a right-click's menu
   (one page number only); measures on hover and while dragging; the screen's order Title, Brand colour, Look and slides, uploads;
   the band preview as the front page draws it. Applied on screen and in the presentation file. Insert (item w) is built since: see
   item w.
   **Status of item t's last answers: built** (9 December 2026, waiting for the owner's word): the same ribbon under the studio
   frame's Add row, fixed, on a slide of one's own and on every page of the engine, acting on the tile chosen (a text component
   whole; any other tile's title and box; its column, row, width and height on a free canvas), and on the words chosen while a text
   is written (font, size, bold, italic, underline, strikethrough, colour, highlight, superscript, subscript), one Undo per change;
   kept as values (`fx`, `runs`), never HTML; on screen, in a page's file and as the presentation format's own runs. The format bar of 7 December
   is deleted from the codebase (its code, styles, words and checks); a text formatted with it keeps its look (Light reads as
   regular). With the studio folded, a component's window has the same ribbon.

   **The owner's review of the build of items j to y (9 December 2026): "No, I am not happy with the build. I think there are a lot
   of issues. Let's fix them one by one."**
   z. Two screenshots. (1) The Brand colour section, red boxes round the hash and R, G, B capsule beside the brand colour's circle
      and round the four capsules beside Brand, Titles and figures, Small coloured text and Dark ground. (2) The colour window that
      opens from the circle (a square of shades, a hue slider, an eyedropper, the colour, and R, G, B fields with an arrow that
      switches them): "Remove the section highlighted in red. I did not ask you to give it in that format. In the second picture, I
      wanted you to give option 2: enter hash code to find the color." Reading: no codes beside a colour; the hash code is typed in
      the window that opens from the colour, as its second way of entering a colour beside R, G, B.
      Then: "I just give the option to click on the color, and I expect the selection so the user can select the color
      combination like it's in the vendor", with a screenshot of an office suite's Colors window: two tabs, Standard and Custom;
      Custom holds the square of colours with a cross, a lightness bar with its arrow, "Color model: RGB", Red, Green and Blue each
      with its arrows, Hex (#156082), Transparency (a slider and a percentage), New over Current, OK and Cancel. Reading: a colour
      shows as its circle alone; a click opens the app's own Colors window as the usual, for every colour of the app.
      And: "Make sure the window's edges are Madav house theme design." the usual layout, the house theme's look (its corners,
      lines, shadow, fonts and faces).
      **Status: built** (9 December 2026, waiting for the owner's word): a colour is its circle alone everywhere; a click opens the
      Colours window (Standard: a honeycomb, greys and the theme's colours; Custom: the square with its cross, the lightness bar,
      RGB or HSL, Hex, Transparency where the place can use it, an eyedropper; New over Current; OK and Cancel), in the house
      theme; the ribbon's colour menus end with More colours…. The capsule of item s is deleted from the codebase (its code,
      styles, words and checks). The window is titled "Colours" and says "Colour model", as the app writes colour everywhere.
      **The owner's word (9 December 2026)**, with a screenshot of the window's Standard tab: "This is a beautiful design. Wherever
      across this application we have a color picker, this will be the standard window we will use across the application."
      Checked (9 December): fifteen places choose any colour and every one opens the Colours window; four are fixed sets (the
      template's accents, the four pen colours while drawing, a KPI's green and amber thresholds, a pivot's highlight). The pen keeps
      its four colours (the owner's choice).
   bb. "I want you to ask questions if it is not clear. This is a big change. I've decided to redesign how a template is created,
      and we will reuse the same concept in creating a new slide also." (Captured while the Colors window is built; the
      redesign's requirements follow.)
   cc. "I was looking at Claude Code's slides in artifacts. I want to adopt that simplicity and beauty in how the slide is created,
      as well as some of our thoughts. Questions?" Looked at (Claude's Slides artifact type): one slide at a time on a fixed 16:9
      canvas with wide margins, a strip of slides, the slide edited directly (words, moving a thing), one shared look for every slide
      (a small set of colours, two typefaces, one scale of four or five sizes, set once), a design system as the source of that
      look, a few layouts repeated, one idea per slide, a footer band, simple shapes, icons and connectors, motion on arrival and
      steps on a click, a transition per slide, speaker notes, sections as an outline.
      Chosen (9 December): adopt **all four**: **the editing screen** (the slide large in the middle, a strip of slides on the left,
      a small toolbar beside what is clicked, a quiet side panel; it replaces the long settings column with the ribbon on top),
      **editing on the slide itself** (type a title in place, drag to move, pull an edge to size; no number fields unless asked),
      **a template is a set of layouts** (cover, section, content, two columns, big number, quote, closing, each designed on the
      canvas; a new slide picks one) and **one shared look, set once** (a few colours, a heading and a body typeface, four or five
      text sizes, for every slide). **A new template starts with a ready set of layouts in the Madav house look**; an uploaded
      presentation program replaces the set with its own layouts. **Formatting is a small toolbar beside the selection** (font, size, bold,
      colour, alignment; "More" opens the full set in the side panel; every capability of the ribbon stays). **A presentation opens
      in the same editing screen with the same tools**; New slide offers the template's layouts.
      Then (9 December): **the design theme screen is replaced by the new editing screen** (its side panel's tabs: Look and Files;
      nothing that exists is lost, it moves). On the pages as slides: "When a slide is created from blank or a slide is created with
      help of Madav model, every slide will have an option to choose from one of the themes, and for that slide, that particular
      theme applies. Keep aside the dashboard for now from theme. This theme concept is for slides only." On the cover and closing:
      "Today, give the option to upload a cover and a closing page. In this theme, we will have a canvas to design. The main page is
      a template. A cover and a closing can also be designed from scratch or can be uploaded. But everything follows the same
      concept of Claude's slides design."
      Chosen next (9 December): **a theme holds three canvases: the cover, one main template, the closing** (this replaces "a set of
      layouts": every content slide wears the one main template). **A presentation has a theme its new slides take; any single slide
      can be switched to another theme and keeps it.** **An uploaded cover or closing becomes editable on the canvas** (its shapes,
      words and pictures become boxes to move and retype; its animations kept where the canvas can carry them). Then: "Can you create
      me a mock for this before we build?"
      And: "When you are creating buttons, the floating rails, and the sidebar in the canvas screen, I want every element to follow
      Madav House theme design principles. No standalone design." So every button, toolbar, floating rail, side panel, tab, field
      and menu of the new screen is the Madav design system's own (its components and tokens), never a style of its own.
      And: "In mock, I want to see every detail screen, the sidebar, everything."
      Five screenshots of Claude's slides editor: "These are screenshots from Claude on how the details are captured. Look at how
      every button and everything is smooth. I want it even more beautiful, easy to use, and aesthetically perfect, using Madav house
      theme design." What they show (red boxes round the Properties icon at the top right and round the floating bar at the bottom):
      a quiet top line (View, + Add slide; on the right Present with its menu, the Properties icon, comments, Share); the slides'
      strip on the left with a + between slides; the slide large on a grey ground; **one floating bar at the bottom centre** (Text,
      Shapes with a menu, Table, a shape with its gallery of rectangle, rounded, oval, diamond, four arrows, line, arrow; Ask Claude)
      and the zoom (40 %) floating at the bottom right; a small comment bubble over what is chosen; a table with + at its edges to add a
      row or a column; **a Properties panel on the right, opened by the icon, showing only what the chosen thing has**: nothing chosen,
      Presentation (Size Widescreen 16:9), Slide (Transition), Appearance (Background); a shape, Size (Width, Height in px), Appearance
      (Fill with its code, Opacity with a slider, Radius, Border as None, solid, dashed, dotted), Effects with + (Drop shadow, Inner
      shadow, Layer blur, Background blur), Advanced (Filter, Backdrop, Blend mode); a table, Table (Columns, Rows, Resize "Shrink text
      to fit", Cell role, Column widths, Header row), Size, Layout (Padding), Appearance, Effects, and Advanced's Typography (Font size,
      weight, style Normal or Italic, Line height, Letter space, Case, Decoration, Line style and colour, Family, Numerals, Colour,
      Stroke width and colour) and Effects (Text shadow, Filter, Backdrop, Transform, Blend mode). Every field one soft grey pill, its
      name on its left, its unit inside it; sections parted by a hairline.
      Then: "Remove the panel we created. I want to adopt Claude's approach: you click on the object, and the panel shows on the right
      with details, easy to modify. The panel details vary based on the selected object." So: no toolbar beside the selection and no
      ribbon; a click on an object opens the Properties panel on the right with that object's details. Chosen (9 December): once the
      panel is built, **the format ribbon is deleted from the codebase** (its code, styles, words, checks); every capability moves into
      the panel's sections for the objects it applies to; the values it kept (a box's format, words formatted while typing) stay and
      are read by the panel.
      Screenshot of today's preview (Slide 10 x 5.63 in, 16:9; rulers in inches on top and left; a grid; "An empty slide. Draw an area
      on it, or add one beside."; two icon buttons and With content / Empty layout at the top right): "One thing I want to take away
      from our development is canvas with a ruler and a button to add a logo. In the new design, the logo will be selected by clicking
      on that box, not a separate upload section. Any questions?"
      Chosen (9 December): **keep the canvas with its rulers in inches, its grid and a button to add a logo**. A logo box's panel:
      **upload only** (a new file for that box). And: "Remove the concept of uploading a template. It creates inconsistency. Only the
      cover page can be uploaded, the closing page can be uploaded, and the main page has to be created using canvas. Give a button
      which says 'Logo'. Inside that box, the logo can be uploaded either in cover page, closing page or main page." So: no presentation program
      template upload; the Main canvas is designed on the canvas only; the cover and the closing may be uploaded (or designed); a
      "Logo" button places a logo box on any of the three canvases, and the logo is uploaded inside that box. How far the template's
      removal goes: to be asked.
      And: "Remember, you have to make this template creation, which is also used in new slide creation, absolutely beautiful, and it
      should not appear that we have copied from Claude. It has to represent Madav design." And: "Also, remove the front page from
      this design. Template creation is only for the cover page, closing page, and main page." (The theme screen shows no front page
      band; how far its removal goes: to be asked when it is built.)
      **The mock** (9 December 2026): the Design canvas "Design theme: the new editing screen (mock)",
      https://claude.ai/artifact/6mTyGQEjmsZuGnH5jwKuyj, 23 screens in five groups (the theme screen; click a thing, its panel; insert,
      menus and colours; cover and closing; presentations), in the Madav design system with the brand green as the accent.
      Chosen on it (9 December): **the size in inches shows only while moving or sizing**; **the Logo button is on a theme's canvases
      only** (a presentation's slide adds a picture); **a new slide wears the presentation's theme** until that slide is switched.
      Then: "When creating a new slide, one of the options that should be presented to the user is 'Select a theme.' If a theme is
      selected, that theme's default main page is presented by default so that the user can update content in it. If a theme is not
      selected, then the user can create a new slide from scratch. Are we aligned?" Chosen (9 December): **inside a presentation too,
      New slide always asks** (nothing preselected: a theme, or from scratch; this replaces "a new slide wears the presentation's
      theme"); **a slide from scratch is a blank 16:9 slide in the house fonts** (no logo, page number or theme shapes), **and can
      take a theme later** from its panel ("Select a theme"), its content kept and placed in the theme's main area.
      And: "Also, do not change the way the current presentation approach is set up. The toolbar on the bottom, all other capabilities
      that are there in the slides presentation, and the sidebar: don't change it. What we are building is only to create a new theme,
      a new slide. Are we aligned?" Aligned: presenting stays exactly as it is (the slide's control bar, the list of slides and Home,
      build steps, story, grounds, the presenter window). And, on editing later: "let us say I have 10 slides. If I click on any slide
      to change, the change screen brings back all the options that were there while creating a page. In the right panel, you click
      on a box, and the right panel opens." So **a slide is changed in the same new screen it was created in**.
      Three screenshots (an Overview slide while presenting, a red box round the slide's control bar; the list of slides open, Slides
      "21 of 24 pages in the flow" with a switch, a number, arrows and Reset order; the Organization section's tiles, red boxes round the
      top bar's icons and round the tiles ending with "New slide"): "This is how, today, it is organized. Once a slide is created, do not
      change this. It's perfect. The only thing is, when a user clicks on 'New Slide,' you will take the user to the create screen, and
      once the slide is created, that gets added to this list. Are we aligned?" Aligned: **the section's tiles, the top bar, the list of
      slides and the presenting bar stay as they are**; New slide opens the create screen (a theme's Main page, or from scratch); the slide
      made is added to the section's tiles and to the list of slides; a click on it to change it opens the same create screen. The mock's
      "Presentations" group is redrawn to show this flow.
      The mock redrawn (27 screens; the group "New slide", 22 to 27). Chosen on it (9 December): on a slide's create screen **rulers on,
      grid off, both switchable** (kept for this device); **the title is typed on the slide** (the New slide window asks only for a theme
      or From scratch; the tile and the line in the list take the title typed).
      **"start building"** (9 December 2026). Chosen before building: **the template is deleted altogether**: a theme's template upload
      and all it derived (its file, colours, styles, accent swatches, "As the template has it"), **and the settings file's own slide
      template too** (the build reads no slide template; the Standard look becomes the house theme's default Cover, Main and Closing;
      this touches the build, the presentation export and both test companies); **the band preview's code is deleted** (the band itself on
      the front page, its pencil and Settings' switch stay); **slides of one's own made before open in the new create screen too** (their
      parts become objects on the canvas, live charts stay live); **the ribbon's Font and Box settings move into a dashboard's tile pane
      on the right** (dashboards keep every format they have).
      And: "Remember, everything in our application is HTML view, intuitive, interactive, and absolutely smooth. In mock, in the create
      screen on the right tab, the text sometimes looks a little not so great. I'm assuming once you build, it will come out really well."
      So the panel's text (labels, values, headings) is set with care when built: one type scale, aligned columns, no cramped or
      clipped words.
      And: "Do not disturb dashboards for now. Once we finish slides, we will go to dashboards. One thing I want you to focus on in slides
      is tables. Make sure it is as smooth as it is in Claude Slides." So: **dashboards are left exactly as they are** (the format ribbon
      stays on dashboards, My dashboard and the studio frame for now; it leaves only the theme screen and slides; its code is deleted
      once dashboards are reworked; this replaces "into the tile's pane on the right" for now). **Tables on a slide are a focus**: typed
      in their cells in place, Tab and the arrows between cells, + at the right and bottom edges to add a column or a row, columns sized
      by dragging, a header row, cells pasted from a spreadsheet, and the table's panel (columns, rows, resize, cell role, column widths,
      header row, its look and its text).
      Screenshot of today's row of a component's kinds (Chart, Heading lit, Text, List, Steps, Statement, Figure, Table, Picture, Link:
      each an icon in a soft rounded chip with its name under it, the chosen one filled in the brand colour with a soft ring): "This is a
      beautiful design to have for panels in the create screen. Don't use these same icons. Use relevant icons, but this design is nice.
      It is better than Claude." Chosen (9 December): **the create screen's insert bar at the bottom wears this design** (Text, Shape,
      Table, Chart, Picture, Icon, Logo, Ask Madav as such chips, the tool in use lit), with icons fitting each tool.
      And (9 December 2026): "I will be away. I don't want you to wait for my decisions. If you have any decisions to be made, go with
      your recommendation. When I come back, I would like to see the complete build done. Once the build is done, make sure to remove all
      unnecessary, unused code so that we don't have any chunk legacy code in the codebase." So: every open choice is taken with the
      recommended option and listed for the owner; the whole build is finished; then unused code is swept out (what dashboards still use
      stays, as dashboards are left alone); the full walk, publishing and the handoff close it; the merge waits for the owner's word.
   aa. Same screenshots: "Why is this window not in Madav's house theme? The square, the boxes, the tiles, the text. Why is the
      application window not in the Madav house theme?" Looked at: in a fresh browser the window is in the house theme (Source Serif
      4, Madav Display, 9 px corners); the owner's shows Poppins (most likely Settings > Font chosen in that browser) and the green
      of the theme's brand colour, which the app wears as its accent (item v: "App accent too"). Open questions asked.
      Chosen (9 December): **the brand colour stays the app's accent** (as built). The font: asked again.

   dd. "One small addition: Can the rulers be smaller boxed, and should I have the option to switch uoff the ruler, change ruler
      sizes on the blank white page?" Looked at (9 December, the editing screen as built in S4): the rulers are bare ticks and
      figures in inches beside the slide (16 px, no band); the Rulers icon of the top line switches them on and off (kept for this
      device; on a phone the icon leaves the top line); the corner where they meet says "in"; no unit to choose. Chosen (9 December
      2026): **a slim band** (each ruler a slim rounded band, 12 px instead of 16, in the panel's colour with a hairline edge,
      smaller figures, closer to the slide); **the corner's menu and the top bar** (the corner where the two rulers meet becomes a
      button on the page; a click opens a small menu: Rulers on or off, Units; the top bar's icon stays; on a phone the corner is
      the way in); **"sizes" are units** (inches, centimetres or points; the panel's X, Y, W, H use the same unit, so the ruler and
      the numbers always agree; not the ruler's thickness, not a slide size of one's own); **built as its own step at the end**
      (S15b of `docs/plan-editor.md`, after S15 and before the clean-up steps, so it serves a theme's canvases and a slide's alike).
      Status: built (step S15b, 11 December 2026; decisions 638 to 649 of the plan): slim bands, the corner's menu (Rulers, Units),
      the corner staying with the rulers off, and every length of the screen in inches, centimetres or points, kept in inches.

   ee. "make the sample tiles fade back while a shape is chosen" (9 December 2026, after the S6 check said the sample tiles of the
      main page were drawn over the things placed in the main area). Built at once (decision 181): while a thing of one's own (a
      shape, a text, a picture, an icon) is chosen on the main page with Sample content on, the sample tiles step back to a faint
      layer with a soft fade; with nothing chosen, or the main area or a place for content chosen, they stand again; no motion with
      reduced motion. Status: built, checked (block "Objects on a canvas", both companies).

7. "This concept of your documents, sources, then there is a dashboard on the top row. Everything is confusing and
   duplicated. I need to simplify this. I will give a requirement."
   Screenshot (the front page): three red boxes. (a) In the top bar, the My dashboard icon (the grid, `#portal-mine`).
   (b) The home's row of tools and its folders: "Your documents · 6 documents", the search, All / Dashboards /
   Presentations, and the chips All, Organization, Chargeback, Ops KPIs (Americas), Projects, People, Folders. (c) The
   button "Sources" beside "Make it yours" and New. Also in view, not marked: "My dashboard" is the first tile among the
   documents (so it is reached from the bar's icon and from a tile), and each folder chip holds exactly one document of
   the same name. Touches the home (`home()` in `views/home.js`: the tool row, the folders, the documents), the bar's My
   dashboard icon (`paintMine` in `shell.js`), Sources (`srcOpen`) and the Folders window (`secOpen`). An instance of
   observation 1. The owner will give the requirement: nothing is designed or built until then. Status: open, waiting for
   the owner's requirement.

8. Backlog, not to be built yet (10 December 2026, after S9). Asked whether D1 should add the format controls the old theme
   screen's ribbon gave and the editing screen has no row for, the owner said: "Capture this as backlog items, and I want to
   review if they're really required, and we can add it later. Technically, I believe Claude slides have these options on the
   right sidebar when you select a box, so I want to check when I have a full solution. If something is missing, we will add it
   later. Do you want to mix things?" The controls: a shadow on the main area and on places for content (`sh`, still kept and
   drawn); a Box (fill, border, corner, padding, shadow) on the page number and logo boxes; Fit text and Direction on the title
   and subtitle. D1 deletes the old screen and adds none of them. Status: backlog, for the owner's review once the editor is
   whole.

9. The owner's review of S9 in the preview (10 December 2026): "Overall, it's a great build. Impressive." Two points:
   (a) "When I click on Table and Chart, nothing happens." On the editing screen's insert bar the two chips are drawn but do not
   act yet by the plan (decision 67): Table comes with S13 (tables on a slide), Chart with S14 (charts on a slide, live); on a
   theme's own pages Chart is not offered ("Charts stand on slides"). A click only says so in a hint the owner did not see, so it
   reads as broken. The owner: "If it's planned in later steps, don't worry. I will wait." Status: closed, nothing changes; S13 and S14 build them.
   (b) "When I select the gradient option for a box design, I need the capability to select gradient colors like an office suite.
   If it's too big, we can park it later. We can always add additional requirements at last. The priority is to fix issues now."
   Today a Box's gradient is Solid, Linear (and Radial on a text box or shape) with one second colour, top to bottom. the usual
   gradient: several stops on a bar (each a colour, a place and a transparency, added and removed), a type (linear, radial,
   rectangular, path), an angle or a direction from presets, and preset gradients. The owner chose "park it in the backlog". Status:
   backlog, built after the editor is whole with the other added requirements.

10. The second test company is deleted from the codebase (10 December 2026): "Also, can you remove all this first company and second
   company? The full work can be done on the main company. That is good enough." Asked how far, the owner chose "Delete it from the
   codebase", and "Right after D1, before the merge". Goes: `tests/company/` (the made-up company, its logo and its list of pages),
   `npm run check:other` and the `.other` build, the parts of the unit tests that build it, and every rule and note that asks for it
   (CLAUDE.md, the handoff, the plan, `.claude/workflows/editor-build.js`). Stays: the engine's `--company` option (another company is a
   settings file, the universal tool) and the empty start of `tools/check-start.js`, built from the main company's own settings with no
   data instead of the made-up company's. The full walk then runs on the main company and the published copy. Order: D1 lands, this
   deletion in its own session (unit tests and the main company's blocks it touches), then pull request DTCKit/DTCKit#126 is merged.
   Status: done (10 December 2026). `tests/company/` (the company, its logo, `few.config.json` and its own gallery template) is gone,
   with `npm run check:other`, the `.other` build (the engine's default folder for `build --company` is now `.company`) and every rule
   that asked for it. The unit tests that read its files now write what they need: `tests/test_company.py` builds another company
   from a settings file and a logo it writes, `tests/test_gallery.py` a company's own templates folder, `tests/test_theme.py` another
   company's brand colour. `npm run check:start` (`tools/check-start.js` with no arguments) builds the main company's own settings
   with no data, and with a list of pages from `.few/few.config.json`, which it writes. History (built steps' status lines,
   decisions, the handoff's past sessions) keeps its mentions as history.

11. Charts on a slide, before step S14 (10 December 2026). The owner: "Can we discuss on S14, I want to make sure we have the same
   understanding of how to deal with these live charts. What exactly are we doing with charts?" After S14 was explained (a chart on a
   slide is live, drawn by the page its figures come from; four ways to get one: a KPI that exists, a new chart in a page's own Add
   window, figures of one's own, a source's column; a Chart panel; a presentation program as shapes), the owner chose:
   (a) "Dashboard unchanged": a chart changed on a slide (its form, colours, months) is the slide's own; the dashboard's tile stays as
   it is; the figures still come live from the page's data.
   (b) "Its own, saved with the slide": a chart on a slide carries its own filters, set when the slide is built and kept with it, so
   every presentation shows the same view whatever the dashboard is filtered to that day. A click on a mark while presenting still
   filters live, and the slide goes back to its saved view afterwards. This changes the plan's S14 (which had the chart follow its
   page's filters and a click filter that page) and the rule "Everything on a slide is live" in CLAUDE.md for slides: S14 builds it
   this way and updates both.
   (c) "No, slides only": no chart on a theme's cover, main or closing page (as built: "Charts stand on slides").
   Status: built in plan step S14 (11 December 2026; decisions 547 to 563 of `docs/plan-editor.md`): the Chart chip of a slide's
   editing screen opens the window that chooses a chart (a page, a KPI it has, a new one in its page's own window, a column by itself,
   figures of one's own); a chart changed on a slide is the slide's own description, the dashboard's tile untouched (a); it keeps its
   own filters and the members it lights with the slide, is drawn from every line of its page whatever that page is filtered to, and a
   click on one of its marks filters the slide's charts of that page while the slide shows, never the page, the slide reading as kept
   once it is left (b); a theme's pages still say "Charts stand on slides" (c). A standard tile drawn by its page alone with no words of
   what it shows still follows its page (known limit, for the owner's review). Also built: "Make it a chart" on a table, and a live
   chart holding a line's end.

12. Tables on a slide, before step S13 (10 December 2026). The owner: "Let's discuss S13 tables the same way." After S13 was explained
   (the Table tool, typing in cells, Tab and the arrows, paste from a spreadsheet program up to 60 × 12, the round + and the cross, column widths
   dragged, a figure column standing right, the Table panel, a real a presentation program table), the owner chose, and on the cells asked: "Try to
   cover as much as a presentation program key important table capabilities. Propose me more options to choose". Chosen, all to be built:
   - Look: **a gallery of 6 to 8 table styles** drawn in the theme's colours (as a presentation program's Table Design), then the switches: header
     row, banded rows, **total row, first column, last column, banded columns**; **borders per edge** on chosen cells (all, outside,
     inside, top, bottom, left, right, none, with pen colour, width and dash); **a table's shadow and rounded outer corners**; **a cell's
     gradient fill**.
   - Cells: **merge and split cells**; **colour per cell or row** (fill and text colour); **alignment per cell** (left, centre, right;
     top, middle, bottom).
   - Rows and columns: **insert above, below, left, right** (the right-click menu and the panel, beside the round + on the edges);
     **distribute rows or columns evenly**; **an exact row height** (typed or a row's border dragged); **move a row or column** by
     dragging it.
   - Text and figures: **number formats** (currency in the company's currency, %, thousands, decimals); **cell margins**; **text
     direction** (90° or 270°); **lists inside a cell** (bullets, numbering).
   - Beyond a presentation program, from a spreadsheet program: **totals that add up** (with Total row on, each figure column's total kept as typed); **sort by a
     column** (a click on a header); **colour by value** (a colour scale or data bars on a figure column).
   - **"Make it a chart"**: a table of figures becomes a data set of one's own and a live chart in its place (built with S14).
   - **Tables on slides only**: no table on a theme's cover, main or closing page (the plan allowed it; decision 13 changes for tables).
   Everything also written as the presentation format's own table properties where a presentation program has them (merged cells, borders, fills, margins,
   direction, alignment); what a presentation program has no twin for (sort, colour by value as a live rule) is written as it shows.
   **Split into two steps** (about twice S13's size; the owner chose "Two steps, S13a and S13b"), each its own session and review:
   **S13a** making and typing tables, paste from a spreadsheet program, rows and columns (insert, remove, move, distribute, widths and heights), merge
   and split, and the presentation program table; **S13b** the look and the extras (the style gallery and switches, borders, fills and gradients,
   colour per cell or row, alignment, margins and direction, lists, number formats, totals, sort, colour by value). The session that
   reaches S13 first splits it in `docs/plan-editor.md` and in `.claude/workflows/editor-build.js` (STEPS: S13a, S13b). Status:
   S13a built (10 December 2026: the table made, typed, pasted, its rows and columns, merge and split, the presentation format's own table; its
   status line in section 10 of `docs/plan-editor.md` says what the owner can see, decisions 356 to 372; checked and pushed, its
   checker's one round: decisions 373 to 378). **S13b built (11 December 2026)**, as observation 31 cut it: the gallery of eight
   styles in the theme's colours and the six switches, borders per edge with the pen's colour, width and dash, a cell's fill with
   its gradient, text colour and alignment per cell, the table's shadow and rounded outer corners, each as the presentation format's own table
   properties where a presentation program has them (its status line in section 10 of the plan says what the owner can see; decisions 483 to
   510). **S13c built (11 December 2026)**: number formats for the cells chosen (as typed, a number with its thousands apart, the
   company's currency by the app's one rule, a per cent, with decimals; the figure kept as typed), cell margins, text direction
   (a quarter down or up the cell), lists inside a cell (bullets or numbers, a new line by Alt+Enter), "Shrink text to fit",
   totals that add up (an empty cell of the total row under a column of figures, following every figure typed; typed over, kept as
   typed), sort by a column (a button on its heading, the panel and the cells' menu; a one-time reorder, one Undo) and colour by
   value (a colour scale or data bars), each a value on the cell or the table, and in the presentation file as the presentation format's own where
   it has them (data bars have no twin and are left out); its status line in section 10 of the plan says what the owner can see;
   decisions 512 to 545. Still to build: "Make it a chart" with S14; formulas on the backlog (observation 30d).
   **How it must feel** (the owner, while it was being written down: "Make sure when you are covering tables, it is super smooth,
   user-friendly, and easy to edit, update, and modify. The user should feel they are in a spreadsheet sheet or a presentation program."). So S13a and
   S13b are checked against these, as a spreadsheet file and a presentation program behave: a click on a cell of a chosen table puts the caret there at once (no
   second click needed), typing over a chosen cell replaces it, F2 or a double click edits it; a drag or Shift+click chooses a range of
   cells, Ctrl+A the whole table, and a range is lit as in a spreadsheet program; Delete clears the chosen cells; Ctrl+C and Ctrl+V copy a range out to
   spreadsheet and back in, keeping rows and columns; a double click on a column's border fits it to its widest text; the pointer turns into
   the resize arrows on a border and the move hand on a row's or column's grip; every change shows at once with no wait, Undo and Redo
   take back one gesture each, and nothing jumps or reflows under the hand while typing. The step's walkthrough block types, chooses,
   pastes and resizes with the keyboard and the pointer as a person would, and its screenshots are looked at before publishing.

13. A slide in the editing screen, before step S11 (10 December 2026). The owner: "Let's discuss S11 the same way", and while it was
   being explained: "When creating a new slide, do not show the cover page and closing page." Chosen:
   (a) **No cover or closing page while making or changing a slide**: the editing screen's strip on a slide holds the slides of its
   presentation (a single slide alone), never the theme's cover and closing pages; the New slide window shows a theme's main page only.
   (b) **Preview and Present from a slide play the slides only** ("The slides only"): this slide, or its presentation's slides from
   it, with no cover or closing; a presentation presented from the home or downloaded still opens and ends with them.
   (c) **The theme's parts on a slide are editable per slide** ("Editable per slide"; this changes the plan's decision 5, which kept
   them the theme's): on one slide the theme's logo box, shapes and page number can be moved, sized, restyled or removed; a part
   changed on a slide is that slide's own and later changes of that part in the theme no longer reach it; every other part and slide
   still follows the theme; "As the theme has it" on the part gives the theme's version back.
   (d) **On a slide only the editing screen** (the owner: "None of that is required. A chart can be added via Chart. The old ribbons on
   the top: everything is overcomplicated. Let's keep slide creation simple, like we have designed. When an existing tile needs to be
   added, it has the same screen."): no documents rail, Add row, format ribbon or floating tool strip on a slide; a chart only from the
   Chart chip (S14); "Put on a slide" from a dashboard opens the slide in the same editing screen with the tile placed (S15). Asked how
   far, the owner chose "Off slides, slide-only code deleted": the code only slides used is deleted from the codebase in step D3, as
   planned; the same tools stay on dashboards, My dashboard and pages from files, untouched. Status: S11 built and merged (DTCKit/DTCKit#130, 10 December 2026); the slide-only code was deleted in D3 (11 December
   2026: the board a slide was changed on, its tools, "This slide", the walk's key that reached it); observations 24a and 27 change how
   a slide opens (S12b).

14. Organization slides in the editing screen (10 December 2026). The owner: "Also, existing organization slides can be modified."
   Asked how, the owner chose "Open in the editor, page stays live": an Organization page (Overview, Finance, Vision...) opens in the
   same editing screen as a slide of one's own; its own content stands as **one live block**, drawn from its data file as today and
   updated when the data is refreshed, which can be moved and sized, its texts still edited in place (values only, as the pencil does);
   around it one's own text, shapes, pictures, tables and charts are added, and its title and the theme's parts changed as on any slide
   (observation 13c). Not "Make it my slide" (taking the page apart into pieces). Built as **a step of its own, S11b**, after S11 ("A
   step of its own, S11b"); the session that reaches it adds it to `docs/plan-editor.md` and `.claude/workflows/editor-build.js`.
   Status: built in S11b and merged (DTCKit/DTCKit#131, 10 December 2026).

15. The New slide window, before step S12 (10 December 2026). The owner: "Discuss S12 next". After S12 was explained (the window's
   ways in, the theme cards of each theme's main page only, From scratch, Create the slide, the title typed at once), the owner chose:
   (a) **The default theme is chosen when the window opens** ("Default theme chosen"): one click on Create, or Enter, makes the slide;
   another card or From scratch can still be chosen (the mock had nothing chosen).
   (b) **No "Start from" row on an empty slide** ("No row"). Asked what then becomes of slide layouts, the owner chose "Cards in the
   New slide window": **the layouts saved with "Save as a layout" stand as cards in the New slide window beside the themes ("Your
   layouts")** and a slide can start from one; **the six built-in starting layouts go** (a theme or From scratch replaces them; deleted
   from the codebase with the old slide path in D3); "Save as a layout" stays; "Lay out in 1, 2 or 3 columns" on a slide stays.
   (c) **From scratch is a completely blank white slide** ("Completely blank"; the plan had the house title and subtitle): nothing on
   it, named "New slide" until a title is added.
   Status: built in S12 and merged (DTCKit/DTCKit#133, 10 December 2026); observations 24 and 27 change it again (S12b, S12c). The six
   starting layouts' code went in S15 and their last styles in D3 (11 December 2026).

16. Every way a slide is made, before step S15 (10 December 2026). The owner: "Discuss S15". After S15 was explained (templates, a
   deck brought in, the assistant and Put on a slide land as canvas slides in the editing screen, placed by one fixed rule), the owner
   chose:
   (a) **Put on a slide stays on the dashboard** ("Stay, with 'Open the slide'"): a short note says "On <slide>" with "Open the slide",
   which opens the editing screen with the tile placed there; several tiles can be put on slides in a row.
   (b) **The theme is chosen in each window** ("Chosen in its window"): the template's, Bring in a presentation's and the assistant's
   card show the theme cards with the default chosen, as the New slide window does.
   (c) **A template brings its layout and words only** ("Layout and words only"; this replaces the owner's choice of 7 December, "ground
   and transition", for the ground): its slides, parts, hint words and what to say; its transition stays the presentation's. Asked how
   far its ground goes, the owner: "If a template or a theme has a background, in a new slide, if that theme is used, everything is
   adopted from the theme. That's the whole objective of having a default or preset theme, including a background image." So **the look
   of a slide made from a template, a deck or the assistant is the theme's whole**: background, background picture, colours, fonts,
   logo. A template's own ground is then a value no screen uses: by the owner's rule against hidden values it is deleted from the
   codebase (the built-in templates in `gallery/`, Save as a template, a template file, both cleaners and the store's copy; a template
   kept with one is read without it), unless the owner says otherwise when S15 is built.
   Status: built in S15 (11 December 2026): every way a slide is made (Put on a slide, a template, a deck brought in, the assistant)
   lays its tiles on the slide's canvas by one rule; the dashboard says "On <slide>" with Open the slide (its editing screen, the tile
   chosen); the theme is chosen in each window (the New slide window's row of themes, the default chosen); no template and no assistant's
   description carries a ground (the assistant's is left out and said). Its status line in section 10 of `docs/plan-editor.md` says what
   the owner can see; decisions 624 to 637.

17. One icon picker for the whole app (10 December 2026). The owner sent `Madav_icon_picker_1.zip` (kept as it came in
   `assets/icons/madav-icon-picker/`: the icons' data, the picker, its demo, README and licence; its fonts left out, the house theme
   carries its own): "This has a list of all icons, with an option to add an icon either with an animation or static, and also the
   capability to increase the weight of the icon. Now, in our studio, wherever there is an option to select an icon, I want to use this
   concept, where the user is prompted to select the list of icons (whether static or animated) and increase the weight and font. The
   font selection, we will follow the standard that you have developed." The package: 2,176 Lucide icons (ISC licence, some MIT from
   Feather: keep `LICENSE.txt` with them), each static or animated (plain CSS inside the SVG), playing always or on hover, a line weight
   from 0.5 to 3, a colour; `MadavIconPicker.svg(settings)` rebuilds an icon from `{ name, motion, play, weight, color, size }`.
   The owner chose:
   (a) **Rebuilt in the app's style** ("Rebuilt in the app's style"): its icons, their animations and its rule for drawing one are
   used; the picker is drawn as one of the app's own windows: the house fonts, the app's one Colours window with the theme's colours
   first (not the package's eight swatches), French and Spanish, the editing screen's look.
   (b) **A step of its own, S11c, after S11** ("A step of its own, after S11").
   (c) **One icon picker everywhere** (the owner: "Wherever we use an icon picker, this will be the central concept. We will not build
   something separate. We may continue to add more icons to it, but it will be one icon picker in the application."): it replaces the
   canvas's small gallery (`ICONS`, `ICON_NAMES` in `templates/canvas.js`) in the editing screen (themes and slides: the Icon chip and
   an icon's "change it") and the format ribbon's Insert on dashboards, My dashboard and pages from files; **and it is new on the front
   page's band and on a document's tile** (an icon chosen for them). Icons placed before keep their look (each old name mapped to its
   Lucide twin); an icon keeps its settings, so "change it" reopens the picker on them; more icons are added to its data, never a second
   picker. A new place that chooses an icon goes through it, as a new colour goes through the Colours window (CLAUDE.md gets the rule).
   (d) Weight: the icon's line weight (0.5 to 3); "font": the picker follows the house fonts.
   Also: the icons' data (1.6 MB, 0.23 MB compressed) goes into the page compressed and is unpacked the first time the picker opens; a
   downloaded file carries only the icons used; an animation plays on screen, in a presentation and in a downloaded HTML file, and
   stops with reduced motion; the presentation file has the icon as an editable shape at its weight and colour, standing still.
   Status: built in S11c and merged (DTCKit/DTCKit#132, 10 December 2026); an 'Add icon' button is backlog (observation 29).

18. A canvas slide in its files, before step S10b (10 December 2026). The owner: "Let's discuss S10b the same way". After S10b was
   explained (presentation program per object with the title in the presentation format's own title box; information only and the PDF report; the whole
   portal's file carrying the slides and the themes they wear; Back up and Restore holding them), the owner chose:
   (a) **A theme's decoration on each slide** ("On each slide"; the plan's decision 22): the logo, shapes and ground picture are
   ordinary shapes of every slide, so a slide whose theme parts were changed (observation 13c) keeps them in a presentation program too; one master.
   (b) **The fonts named, not embedded** ("Name them only"): as today; without them a presentation program shows a near font.
   Status: built in S10b (10 December 2026): every slide of one's own goes into a presentation file per object with its theme's logo,
   shapes and ground picture on the slide itself, one master, the fonts named (the plan's section 10, S10b's status line; decisions
   263 to 273).

19. The close of the editor build, before D3 and D4 (10 December 2026). The owner: "Let's discuss D3 and D4 the same way". After they
   were explained (D3: the old slide path deleted with its code, dashboards untouched; D4: unused code, words, styles and helpers swept,
   the documents brought up to date; then S16's full walk, publish, handoff), the owner chose:
   (a) **Dashboards keep the format ribbon in this build** ("Later, as its own item. When you are building this editing screen style of
   right-hand panel, build it as a central component. We will use that in dashboards later, but in this current build, let us not touch
   dashboards for now."): the editing screen's right-hand panel (`templates/panel.js`, `PORTAL.panel`) stays **one central component**,
   built as data and owing nothing to themes or slides, so a dashboard tile can use it later; no step of this build touches a
   dashboard. **Backlog** (after the editor): dashboards move from the format ribbon to that right-hand panel (the plan's section 9),
   and `ribbon.js` is then deleted with its words and checks.
   (b) **Each step is merged after the owner reviews it** ("After each step you review"): as with S1 to D1, a step is built and
   checked, reviewed in the preview, and merged into main on the owner's word, so the live app grows step by step; S16's full walk
   still closes the build.
   Status: decided, for D3, D4, S16 and every step's merge.

20. The close, before step S16 (10 December 2026). The owner: "Let's discuss S16 the same way". After S16 was explained (the full walk
   on the main company and the empty start, publish and the walk on the copy served, the 27 screens of the mock compared, the records,
   the merge on the owner's word and the complete list), the owner chose:
   (a) **Published to the main link, the preview kept** ("Main link, keep the preview"): the portal's main artifact (its address in
   `portal.config.json`) gets the finished editor; the preview artifact stays for testing later steps.
   (b) **One review page** ("One review page"): a single published page with each of the mock's 27 screens beside the build's, light
   and dark, a line per screen on any difference, easy to read on a phone.
   (c) **The backlog reviewed together first** ("Review it together first"): after S16 the backlog (observation 8's format controls,
   9b's suite-style gradient, 19a's dashboards on the right-hand panel, and whatever the owner adds) is gone through item by item;
   nothing of it is built before the owner orders it.
   Status: decided, for S16.

21. Lighter checks per step (10 December 2026). The owner: "I think testing with every slide for every step is unnecessary. If it
   works on one slide, it should work on any slide. What do you think?" Answered: partly; one slide of each DISTINCT kind (each kind
   goes through different code), not one slide in all. The owner chose "Yes, and a lighter checker too": from S10b on, each step tests
   one example per distinct case it touches, languages and widths only where words or layout change (one representative check), light
   and dark only for screens it changes, the exhaustive sweep left to S16's full walk; and the independent checker fixes and checks
   again at most ONE round (was two). Written into `.claude/workflows/editor-build.js` (the testing rule in every prompt, one round).
   Status: in force from S10b.

22. Build on without stopping (10 December 2026). The owner: "I will be away, and do not wait for me to test and confirm until I come
   back and ping you. Continue to build the next step once you have completed the current step. For example, if you finish STN A,
   merge, move to the next STN B. Finish, move to the next. Don't stop until I ping you and say, 'I want a review.'" So, until the owner
   says "I want a review": the coordinating session merges each step into main as soon as it is built, checked and pushed (its own pull
   request from claude/charming-clarke-hi2dzl, the branch then brought level with main), and at once starts the next step in **a new
   session of its own** (one step per session stands), in the order S10b, S11, S11b, S11c, S12, S13a, S13b, S14, S15, S15b, D3, D4, S16;
   the owner's phone is told as each step lands. This suspends, until the owner's ping, "the next step starts only after the owner has
   reviewed the last one" and "merge on the owner's word" (CLAUDE.md). It stops by itself, and tells the owner, if a step does not pass
   its check, a merge cannot be made cleanly, or a question only the owner can answer comes up; and after S16, since the backlog is
   reviewed with the owner first (observation 20c). Status: in force until the owner says "I want a review".

23. The model per step (10 December 2026). The owner: "If any of next steps need Fable 5.2, feel free to use it. I will leave you the
   decision to choose a model based on its complexity." The coordinator's choice, by each step's weight: **Fable 5.2** for the hardest
   steps, where the most new behaviour meets the most existing code: **S11** (the slide editing screen), **S11b** (Organization slides
   as one live block), **S13a** and **S13b** (tables, the owner's focus, to feel like a spreadsheet program or a presentation program) and **S14** (live charts with
   their own saved filters); **Opus 5.5** for S11c, S12, S15, S15b, D3, D4 and S16. A step session's model is set when it starts; the
   build workflow's agents take the session's model.

24. Slides in use, after S12 (10 December 2026). The owner, with a screenshot of the New slide window (two theme cards, "My theme"
   lit as the default and "Standard", each a white thumbnail with only a short title line and a small logo; "or"; From scratch as a
   dashed empty box; the foot "The theme My theme is chosen." and a pale "Create the slide"):
   (a) **Edit only on Edit.** "When a slide is created and when a presentation mode completes and ends, the screen ends in slide
   editing mode, which is wrong and may create confusion for the user to modify it. A slide should only go into edit mode when the
   user clicks on Edit." And: "Also, clicking on a newly created slide takes you to edit mode." (Today, since S11 and S12, an
   editor's slide opens in its editing screen at once: decisions 277 and 342 to 349.)
   (b) **Shapes as in a presentation program.** "Adding shapes: It works, but I need it to be higher premium quality, like a presentation program:
   When you add a box and you're trying to add another box, the system should show their alignment: it is in the same row.
   When you're increasing the length or width of the text of the box, it is trying to adjust to the other boxes in the same row, like
   it does in a presentation program. When you are trying to add an arrow, you should be able to connect between the dots of other objects, like
   circle shapes, from one point to another joining point. That makes it easier to work with shapes, which is missing in our
   application. Review it and ask me questions if it's not clear to you. Make working with shapes seamless like a presentation program."
   (c) **A New slide window that looks professional.** "Creating a new slide: the pop-up that gives you an option is a little vague.
   Can you make it look more interesting, like it was in the previous template, where it showed more professionally."
   (d) **A presentation has a cover and a closing page.** "When I am creating a new presentation using any theme, the new presentation
   should have a cover page and a Closing page so that, if needed, the user can modify the text and add some changes. The Cover and
   closing pages should not only appear when user is creating an individual slide." (Observation 13a/b decided that a slide's strip,
   Preview and Present show no cover or closing.)
   (e) **A background picture on any slide.** "For every new slide, on the right-side panel, add an option to add a background image.
   Currently, it is only available in theme, but a slide should also have that capability to add a background image."
   (f) **Editing a presentation as in a presentation program.** "When working with multiple slides or a presentation with more than one slide,
   give an option to click on Edit, where all the pages are shown on the left side. In the center, you have the page, and on the right
   side, you have the right bar for editing, like a presentation program."
   (g) **A standing instruction for every slide build** ("take this as instructions"): "Whenever you are working on slides, one of your
   objectives is to bring the experience close to a presentation file, always. For users, Madav users, if they start using the studio, they
   should never feel they need to use a presentation program. That's the objective. Always keep this while designing slides." (Written into
   CLAUDE.md.)
   The owner chose (10 December 2026): (a) **"Only on the pencil"**: everywhere (after Create, after a presentation ends, a click
   on its tile) a slide of one's own shows as it reads; the top bar's pencil opens the editing screen; Done or Back returns to the read
   view (replaces decision 277 and S12's opening straight into the screen). (d) **"The deck's own copies"**: a new presentation
   starts with its theme's cover and closing as its first and last pages in the strip; their words and things are changed for that
   presentation alone, the theme stays as it is; Present plays them; a single slide gets none (amends observation 13a/b for
   presentations). (b) connectors **"Stay joined, follow"**: shapes show their connection dots while a line is drawn; its end joins
   one and stays joined; moving or resizing either shape moves the line; straight, elbow and curved connectors with arrowheads; real
   connectors in presentation files. (c) **"[presentation program]'s layout gallery"**: the New slide window shows the themes as a row on top,
   then the chosen theme's layouts drawn large and live with sample words (Title, Title and content, Two content, Comparison, Section
   header, Picture with caption, Blank) and the saved layouts beside them (brings layouts back, which observation 15 removed).
   And then: (b) **"Full smart guides"**: lines when edges or centres line up with another shape or the slide, equal-spacing arrows
   when three shapes are evenly spaced, and while resizing a box snaps to the same width or height as a box in its row with an
   equal-size mark; Alt moves freely. (c) layouts **"Made from its Main"**: each layout is the theme's Main page with its content
   area split by a fixed rule (two columns, a comparison, a picture with its caption...), so every theme, Standard included, has them
   at once. **Order: "Two steps after S13a"**: **S12b** (edit only on the pencil; a presentation edited in the editing screen with
   all its pages in the strip, its own cover and closing among them; a picture on any slide's ground in its Slide panel, as the
   theme's main page has it; the New slide window as a presentation program's layout gallery) and **S6b** (smart guides, same-size snapping,
   connectors that stay joined), both before S13b; models Fable 5.2 for both (observation 23's rule: the most new behaviour). The new
   order: S13a, S12b, S6b, S13b, S14, S15, S15b, D3, D4, S16. **"Yes, build on"**: this is "start building" for observation 24;
   observation 22's mode resumes (merge each step and start the next until the owner says "I want a review").
   Status: (a) and (f) built in S12b (10 December 2026): a slide of one's own reads after Create, when a presentation or a
   Preview ends and on a click on its tile; the top bar's pencil alone opens the editing screen, and Done or Back return to the slide as
   it reads; the pencil opens the editing screen with every slide of the presentation (or of the section) down the left, the slide in
   the centre and the panel on the right. (g) is in CLAUDE.md. **(c) and (e) built in S12c (10 December 2026)**: New slide opens a gallery drawn by the app's one chooser
   (`templates/chooser.js`): the themes as a row, the chosen theme's seven layouts and From scratch drawn live with sample words
   (each made from the theme's main page by one rule), the saved layouts in their own row; a layout's places say what they are for on
   the editing screen and are typed over or take a file, and are never read, presented or written to a file; the Slide panel has
   Picture, Fit and Transparency for the slide's own ground, kept inside the slide, presented and written to a presentation file as that
   slide's own background (decisions 412 to 430 of the plan). **(d) built in S12d (11 December 2026)**: a new presentation has a
    cover page and a closing page of its own (the deck's own copies of its theme's, kept on the presentation: the theme is never
    changed by them), first and last on its page of slides and in the editing screen's strip; the pencil opens one in the editing
    screen, where its words and things are changed for that presentation alone; it is deleted like a slide (hidden, with Undo)
    and put back; Present plays them and the files of that presentation alone hold them; a slide by itself has none (decisions 431
    to 447 of the plan). Since observation 31 the rest is built as S6b (smart guides, same-size snapping) and S6c (connectors).
    **(b)'s smart guides and same-size snapping built in S6b (11 December 2026)**: in the editing screen (a theme's pages, a slide,
    a page of the portal, a presentation's cover and closing) a thing moved near another's edge or middle, the slide's or the main
    area's, meets it exactly and a thin line in the brand colour runs through everything that shares it; at the end of a row or a
    column, or between two things, it stands evenly spaced and an arrow lies in each of the two equal gaps; sized, it becomes as
    wide or as high as another thing and both wear an equal mark, and the side its handle moves meets lines too; a thing drawn
    with a tool starts and ends on the lines and sizes it is near ("when you add a box and you're trying to add another box, the
    system should show their alignment"); a turned thing counts by the box round it, a group as one thing; with nothing near the
    tenth of an inch holds as before, Alt moves freely, the arrows of the keyboard never snap (decisions 448 to 461 of the plan;
    one rule on plain boxes, `PORTAL.canvas.snap`). **Noticed while building, for the owner's review** (decision 461): several
    things chosen that are no group are not dragged together (a press on one chooses it alone), as before this step; a presentation program
    drags them together. Connectors that stay joined are S6c.
    **(b)'s connectors built in S6c (11 December 2026)**: in the editing screen (a theme's pages, a slide, a page of the portal, a
    presentation's cover and closing) a line's tool in hand shows four dots on the thing the pointer is near (a shape, a text, a
    picture, an icon, a table, a place for content), the one a press would start on lit; a line let go on a dot sits there and
    stays joined ("you should be able to connect between the dots of other objects... from one point to another joining point");
    moving, sizing or turning either thing, by hand, by the keys or in its panel, moves the line's end with it, an elbow or a
    curve bending again; the line chosen shows its two ends, filled while joined; an end pulled away is free, pulled onto another
    dot it joins that one; a thing removed leaves the line where it stood; copies made together stay joined to the copies. The
    gallery's lines are the straight line, the arrow, the elbow and, new, a curved connector, each with its arrowheads. In a
    presentation file each is the presentation format's own connector, joined to its shapes there too (decisions 463 to 481 of the plan; one
    rule on plain boxes, `PORTAL.canvas.join`). **Noticed while building, for the owner's review**: a line leaves a dot straight
    towards its other end and is not routed round things (between two dots that face the same way an elbow runs straight
    across, where a presentation program swings it out and round); a line with a joined end is not dragged as a whole (a presentation program lets go of
    both ends and moves it): one of its ends is dragged instead, and the screen says so; a presentation program itself was not opened here,
    so how it draws a connector turned a quarter is for the owner's one look at a downloaded file.

25. Parts of a slide linked to one another (10 December 2026). The owner, with a screenshot of the Services delivery slide while
   presenting (red marks: the chip "1 Demand" lit in the row of chips Demand, Design, Build, Run, Regions; and the large block "DTC
   Services Delivery" with its Design, Build and Run tiles standing dimmed, as "Regions" does, while Domains, Programs and Business /
   Regional Teams are lit; "Play the flow" top right): "I have this observation. I want to get guidance from you on how to achieve
   this. Take the slide which we already have, where clicking on the top decides to show the other section. Basically, one section is
   linked to the other section, where it makes an animation. Very intuitive. The content of pages is linked to other topics. How are
   we going to achieve this in creating new slides? These were created by the model, but I want this capability for the user when
   creating new slides."
   Guidance given: the slide is three things, none of them code: named steps, which things belong to each step, and one rule (a
   step chosen lights its things, the rest step back; "Play the flow" walks them). The owner chose (10 December 2026):
   (a) **Both capabilities** ("I want both capabilities: steps on a slide and triggers on any object. The user should have
   flexibility to bring their creativity to life. The user can create images or some shapes, and then clicking on that should trigger
   something else. Give that flexibility."): **Steps on a slide** (a step strip inserted from the insert bar, numbered chips named by
   typing; a thing's steps set by choosing a chip and clicking the things, or under "Shows in" in the thing's panel; a group is one
   thing; "Play the flow" a switch with a speed; while presenting a chip's click lights its part and the right arrow walks the steps
   before the next slide) and **triggers on any object** (any shape, picture, icon, text, table or chart: "On click" show, hide,
   highlight or toggle chosen things, go to a step, a slide or a page, as a presentation program's triggers). Both kept as values on the slide.
   (b) **"User picks: Dim, Hide, Stay"** for the things outside the chosen step (a row of three in the strip's panel; Dim first).
   (c) presentation program: **"Asked when downloading"**: one slide with everything lit, or one slide per step.
   (d) Order: **"After S14 charts"**, built without waiting like the others: **S14b** (steps on a slide) and **S14c** (triggers on any
   object), each a session of its own, on Fable 5.2. The order is now S13a, S12b, S6b, S13b, S14, S14b, S14c, S15, S15b, D3, D4, S16.
   Status: steps on a slide built in plan step S14b (11 December 2026; decisions 573 to 598 of `docs/plan-editor.md`): the insert
   bar's Steps chip places a step strip of numbered chips named by typing; with the strip chosen, a chip takes its step in hand and a
   click puts a thing in it or takes it out (a group as one thing), or "Shows in" in the thing's panel; Dim, Hide or Stay for the
   others (b); "Play the flow" a switch with its seconds; presented, a chip's click lights its part and the right arrow walks the steps
   before the next slide; a presentation file asks one slide or a slide per step (c). Triggers on any object: built in plan step S14c
   (11 December 2026; decisions 600 to 621): a shape's, a picture's, an icon's, a text's, a table's or a live chart's panel has On click
   (Shows things, Hides things, Shows or hides things, Highlights things, Goes somewhere: a step, another slide, a page), its things
   picked on the slide as a step is; read and presented, a click on it does so (what it shows starts hidden; a click on a chart's mark
   still filters); the presentation file keeps a show, a hide and a show-or-hide as the presentation format's own triggers and a go to a slide as its
   hyperlink.

26. Central components, to be reused on dashboards (10 December 2026). The owner: "Just a side note to make sure we are building
   things as a central component so that we can reuse them in the dashboard later. If it is not done, we just take a backlog item
   where we make these capabilities an engine to be used beyond slides." So: **a rule for every step still to build** (tables, smart
   guides and connectors, charts on a canvas, steps, triggers, the layout gallery): each capability is a component of its own that
   takes a description and owes nothing to slides or themes (as `canvas.js`, `panel.js`, the Colours window and the icon picker are),
   never code written into the slide's screen alone; the step's report says what is central and what is not. **Backlog** (reviewed
   after S16, with observation 19a's dashboards on the right-hand panel): whatever a step left tied to slides is made an engine for use
   beyond slides, and dashboards are moved onto it. Written into the build workflow's instructions.
   Status: in force from S12b; the backlog item stands. **S12b's own account** (10 December 2026): central are the sorter
   (`templates/sorter.js`, `PORTAL.sorter`: a page of tiles drawn small that are opened, chosen, ordered and removed, from a
   description; its rule of selection `PORTAL.sorter.pick`), Archive and Recently deleted (`PORTAL.workspace.shelf` and
   `PORTAL.shell.shelf`: any document of the home by a description of its kind), and the small drawing of a page
   (`PORTAL.shell.present.mini`; the canvas's `mini` takes a live block and fits a long title). Tied to slides, for the backlog: what a
   page of slides holds and the operations on slides with their Undo (`PORTAL.shell.slides.ops` and `.hist` in `shell.js`), the home's
   description of a page of slides (`slidesPage` in `views/home.js`), the Rename window (a presentation, a section, a tile:
   `docRename`), and the editing screen's strip, which chooses by the sorter's rule but is drawn by the screen itself (`editor.js`).
   **S6b's own account** (11 December 2026): central is the rule itself, `PORTAL.canvas.snap` (`templates/canvas.js`): where a box
   that is moved or sized goes and what to draw (lines, arrows in equal gaps, the boxes of one size), on plain boxes in any unit,
   naming no slide, theme or kind of thing (`tests/test_canvas.py` holds it to that), so a dashboard's free canvas can ask it as it
   is. Tied to the editing screen, for the backlog: saying what stands round a thing (`around`, `hull`: the things drawn on a slide,
   its main area) and drawing the marks (`marks`: one SVG on the screen's layer, with its look in `shell.css`); a dashboard would
   bring its own of both.
   **S6c's own account** (11 December 2026): central are the rule, `PORTAL.canvas.join` (`templates/canvas.js`): the dots of a
   box, the dot an end would join, a line's ends, a line's place and the way it bends, and lines laid again when their boxes
   move, on plain boxes and points in any unit, naming no slide, theme or kind of thing (`tests/test_canvas.py` holds it to
   that); what a line keeps (`j1`, `j2`, `way`) with its cleaner in the page and in the store; how a line is drawn by its way
   (`geom`); and the presentation writer's connectors (`PORTAL.deckfile.objects`). A dashboard's free canvas could ask the rule as it
   is. Tied to the editing screen, for the backlog: drawing the dots and a line's two ends (with their look in `shell.css`),
   saying which things of a page may hold an end (`holders`: on a slide, things of the line's own standing), and asking the rule
   whenever a place changes (`rejoin` inside `edit`, `trail` while a thing is held); a dashboard would bring its own of the three.
   **S13b's own account** (11 December 2026): central are the gallery of table styles and the one rule that reads them
   (`PORTAL.canvas.TSTYLES`, each a description in the theme's tokens; `PORTAL.canvas.tlook(table, palette, ground)`: what every
   cell and every line of a table shows, from plain values; `tests/test_canvas.py` holds the styles to the theme's tokens and the
   three readers to the one rule), the cleaner of a cell's own look and edges, the renderer's table and the presentation writer's
   (`PORTAL.deckfile.objects`): a table anywhere else would be cleaned, drawn and written by them as it is. Tied to the editing
   screen, for the backlog: the Table panel's rows and its gallery's cards (a list of rows for `PORTAL.panel`, but its getters and
   setters are the screen's: `tbGet`, `tbSet`, `tbFset`), the pen, Copy the look between cells, and the table's tools on the
   slide (the grips, the lines, the cross), which act through the screen's own line of Undo; a dashboard's table would bring its
   own of these.
   **S13c's own account** (11 December 2026): central are the rules that read a figure as it was typed, write it by a format and
   say what every cell of a table shows (`PORTAL.canvas.tnum`, `tfmt`, `tsay`, `tbody`: plain values in, plain words out; the
   currency's sign from the app's one rule), colour by value inside the look's one rule (`tlook`), the cleaner of the new values,
   the renderer's table and the presentation writer's: a table anywhere else would be cleaned, drawn and written by them as it is;
   and **two rules on plain words that owe nothing to slides, themes or tables** (`PORTAL.canvas.series`: what a fill writes;
   `PORTAL.canvas.order`: a sort's order; `tests/test_canvas.py` holds them to that), which any other grid of words can ask as
   they are. Tied to the editing screen, for the backlog: the fill handle and the heading's sort button (drawn on the screen's
   layer, pressed through its one gesture), which cells a fill covers and what it copies of a cell's look, the rows a sort may
   move, the typing of a list in a cell, and the panel's getters and setters for the new rows; a dashboard's table would bring
   its own of these and ask the same rules.

27. One experience for every presentation (10 December 2026). The owner, with three screenshots: (1) the home, Presentations chosen,
   red marks round the two tiles of the owner's own ("Test", 3 slides; "New slide", 2 components on its first slide) and round the
   wide tile "Know your organization"; (2) the Organization section's page: every page as a tile with "Open", the owner's "New slide"
   tiles marked "Your slide" among them, and the dashed "New slide" tile at the end; (3) the presentation "Test" in the editing
   screen: its three slides in the strip on the left, the slide in the middle, the Slide panel on the right. The owner: "we have two
   kinds of slides: 'Know Your Organization' and the slides that I created with a presentation I created with more than one slide.
   When I click on 'Know Your Organization,' it goes into a screen where it shows me all slides completed and the capability to create
   a new slide. Slides take me to presentation mode, and I can click on Edit. The new presentation I created, if I click on that, it
   straightaway takes me to edit mode. I want one single user experience to bring the best of both. Once slides are created, or once a
   presentation is created with more than one slide, when you click on that tile, it should behave like 'Know Your Organization.' It
   goes inside, and it shows all the slides. Now the user can click on one slide and edit, or give a click on it like in 'Know Your
   Organization.' You click on the Edit button on the top. It allows you to edit text of all the slides. I need one additional
   capability where, like a presentation program, clicking on Edit should show all slides on the sides so the user can edit in the center screen.
   The user experience across the application has to be consistent and the same. I hope it's clear. Ask me questions."
   The owner chose (10 December 2026): (a) **"Live small drawings"**: a click on a presentation's tile opens the page of its slides,
   each a tile with the slide itself drawn small and its title under it, in order, "New slide" at the end, drag to reorder; the
   Organization page gets the same drawings instead of text-only tiles, so both look alike. A click on a slide there opens it to read
   as a slide. (b) **The pencil opens the presentation program-style editor**, on the page of slides or on any one slide: all slides down the
   left, the chosen slide in the centre, the panel on the right; renaming the presentation and reordering are done there and on the
   page by drag. (c) **"Yes, the same everywhere"**: Organization works the same way, the pencil opening the editor with every
   Organization page in the strip (each a live block, S11b); renaming a tile or the section moves into the editor and the tile's
   three dots. (d) A single slide not in a presentation **"Opens to read; pencil edits"**: a click opens it as a slide like every
   other page of its section; the pencil opens the editor with the section's slides in the strip.
   **How it is built** (the coordinator's split, to keep steps small): **S12b** is the one experience (observation 24a and f and this
   one: read on a click, the pencil alone edits, the page of slides, the editor's strip of every slide, Organization the same);
   **S12c** is observation 24c, d and e (the New slide window as a presentation program's layout gallery, a presentation's own cover and closing,
   a picture on any slide's ground). The order: S13a, S12b, S12c, S6b, S13b, S14, S14b, S14c, S15, S15b, D3, D4, S16.
   Status: built in S12b (10 December 2026). (a) A presentation's tile on the home opens the page of its slides (`#deck-<id>`): each
   slide drawn small with its number and name, "New slide" at the end, a drag puts one elsewhere; the Organization page is the same
   page, each of its pages drawn small as its slide (a live copy of the page, not a picture), with no text tiles; a click reads a
   slide. (b) The pencil, on the page of slides or on one slide, opens the editing screen with every slide in its strip; a
   presentation's name is typed on the screen's top line (and Rename… in its tile's three dots). (c) Organization the same: every page
   of the section in the strip, each a live block, the screen moving from one to the next without closing; a tile's name is typed
   under its drawing in the strip, the section's on the top line, and both have Rename… in their three dots ("Edit tiles" is gone,
   each of its capabilities kept: the plan's status line of S12b says where). (d) A single slide reads on a click; the pencil opens it
   with its section's slides in the strip.

28. Deleting slides and presentations (10 December 2026). The owner, with two screenshots (the home: a red mark on the three dots of
   the presentation tile "Test"; the Organization page: a red mark at the top right corner of a tile, where a slide's tile has no
   control of its own): "The next observation is about deleting slides and presentations. The user experience is not great. On the
   main page, on those three buttons, there is no option to delete a presentation file or delete a presentation. Give the option to delete,
   and then, when the user clicks on it, give a pop-up for second confirmation if the user still wants to delete. Same once inside:
   when the user is trying to change, give the user options to delete multiple slides. Currently, it's a little complicated. The user
   has to go into every slide and then click on 'Remove slide.' Keep the user experience like a presentation program, where the user can select
   multiple slides and delete, with the capability to undo with Ctrl+Z or an undo button. I want to bring a closer a presentation program
   experience."
   The owner chose (10 December 2026; and: "I will wait for your recommendation. What is the best way to do it? I'm just giving what
   I see", so where nothing is said the recommended way, the presentation format's own, is taken): (a) **several slides chosen in the editor's
   strip and on the page of slides** (Ctrl or Shift and a click, then Delete; each tile of the page also has three dots with Delete,
   Duplicate and Move; the same keys for Duplicate, Ctrl+D, and Copy and Paste of slides). (b) **Slides go with no pop-up, with Undo**
   (a line "N slides deleted · Undo"; Ctrl+Z or the Undo button brings them back). (c) **A presentation is deleted from its tile's
   three dots on the home** (Delete, then a pop-up to confirm), **with Undo for a moment** (a line on the home for about ten seconds).
   (d) In a selection that holds the portal's own pages: **"Delete yours, hide theirs"** (one's own slides are deleted; a page of the
   build is taken out of the section's page and the flow and can be put back from the Folders window; the line says how many of each).
   (e) **Archive and Recently deleted** (the owner: "I am thinking of giving an option to archive, where a presentation is archived
   and stored for 1 week. After that, it is deleted automatically for good, but the user can always unarchive and bring it back. Do
   you think it's a good option?"; advised yes, with the name "Recently deleted" for what goes after a week; chosen "Both: Archive and
   Recently deleted"): **Archive** puts a presentation away for as long as the user likes (off the home, never removed, Unarchive
   brings it back); **Delete** sends it to **Recently deleted** for seven days, each listed with its days left, with Restore and
   "Delete now" (the only step that asks to confirm, since it cannot be undone); after seven days it is removed the next time the
   app is opened (this browser's own: there is no server). This replaces (c)'s pop-up and ten-second Undo. **Slides stay as
   presentation program** ("Presentations only... Let's keep the experience as a presentation program. I think in a presentation program, once you save and close, you
   cannot undo it"): a deleted slide comes back by Undo while the editor is open, and is not kept afterwards. **Dashboards: "Later, as
   a backlog item"**: built as a central component for any document of the home, used by presentations now; dashboards join after the
   editor build (backlog, with observations 19a and 26).
   Status: built in S12b (10 December 2026). (a) and (b): on the page of slides and in the editing screen's strip, Ctrl and Shift
   choose several; Delete (and a tile's three dots) removes them with no pop-up, and a line says how many, with Undo; Ctrl+Z, the Undo
   button and Redo bring them back and take them away again, with their canvases, notes, captions and transitions; Ctrl+D duplicates,
   Ctrl+C and Ctrl+V copy and paste, into another presentation too; nothing of a deleted slide is kept once the page of slides is
   left. (d) In a mixed selection one's own slides are deleted and the portal's pages hidden ("1 slide deleted, 1 page hidden"); the
   Folders window lists the hidden pages, each with "Put back". (e) A presentation's three dots on the home have Archive and Delete
   (no pop-up: to Recently deleted for seven days, with Undo for a moment); the home's tool row opens what is put away (two parts,
   each with its count; a deleted one with its days left, Restore and "Delete now", which alone asks); what is past seven days goes
   the next time the app is opened. A single slide of one's own on the home is archived and deleted the same way. Dashboards: backlog,
   as decided. Checked and fixed by the step's checker (10 December 2026): Undo of a deletion puts back only what that step
   changed, so a slide made since with New slide, or a name typed since, is never taken away by it; Ctrl+Z after Ctrl+D in the
   editing screen's strip leaves the screen open on the slide the copy was made from.

29. More icons in the one icon picker (10 December 2026). The owner: "In icons, I hope you have given flexibility to add more icons
   as I create them." Answered: the picker reads one data file (the owner's package, `assets/icons/madav-icon-picker/`,
   `engine/build/icons.py`), so icons or a newer package the owner sends are added to it and show after the next build; there is no
   way yet to add one's own icon in the app. The owner chose **"Both ways"**: packages the owner sends keep growing the built-in set,
   and the picker gets an **"Add icon"** button for one's own SVG files (cleaned as a logo is, listed under "Yours" with a name,
   taking weight and colour where drawn in lines, kept in this browser and carried by backups and whole-portal files); and **"Backlog,
   after S16"** for that button.
   Status: the package way works today; the upload button is backlog, reviewed after S16.

30. Tables after S13a (10 December 2026). The owner, with a screenshot of a slide in the editing screen holding a table of 3 rows by
   7 columns (the word "wewq" typed in its first cell; only the lines between the rows show, no line between the seven columns; the
   Table panel on the right has Rows, Columns, Header row, Insert, Remove, Merge, Distribute, Size and position, Arrange and nothing
   for the words): "Few observations on the table: If you look at the table, there is no divider highlighted. For text inside the
   table, I don't have an option to change the format of that text. I should be able to change the font, the color of the text, and
   everything like a presentation program. Selecting a cell and dragging option for numbers or text: I need that functionality. If you have not
   captured it, consider it."
   Taken as recommended, a presentation program's and a spreadsheet's own way (the owner: "I will wait for your recommendation"):
   (a) **The dividers show**: a new table and a table with no style draws a thin line between its columns as between its rows (and
   round it), so every cell is seen; S13b's styles and borders per edge then change them.
   (b) **The words in cells are dressed as any text** (not only alignment and a cell's colour, observation 12): with cells chosen, the
   panel has Typography (font, size, weight, italic, underline, strikethrough, colour, highlight, case) and Paragraph (alignment across
   and up and down, line spacing, lists) for those cells; with words chosen while typing in a cell, for those words alone (runs, Ctrl+B,
   I, U), as in a text box; Copy the look works between cells; presentation files keep it as the table's own runs.
   (c) **The fill handle, as a spreadsheet's**: the chosen cell or range has a small square at its lower right corner; dragged down or across
   it fills the cells it covers: one cell copied (a number, a text), two or more cells continued as a series (1, 2 gives 3, 4; a step
   kept; months and weekdays by name; a text ending in a number counted on: "Week 1", "Week 2"); Ctrl held copies instead; a double
   click fills down as far as the column beside it is filled; one Undo.
   (d) The owner, in one line: **"In other words, it's [spreadsheet program] capabilities inside slides."** That is the measure for every tables step
   (with observation 12's "feel they are in an [spreadsheet program] sheet or [presentation program]"). Asked how far, the owner chose **"Formulas, later
   (backlog)"**: S13b builds the essentials (typing, ranges, paste, the fill handle, text and number formats, totals, sort, colour by
   value); **formulas in cells** (=A1+B2, SUM, AVERAGE, MIN, MAX, COUNT, ROUND, IF, recalculated, carried by the fill handle; results
   in presentation files) are a backlog item, reviewed after S16.
   (e) With a second screenshot (the first row chosen: its grip at the left lit green, and a small round cross right beside the grip,
   to its left): "Also note: the deleting-a-row icon (cross mark) is very close to selecting the row, so there's a high possibility
   the user may delete a row while selecting the row. Make that experience better." First taken as "no cross beside a grip"; the
   owner corrected it: "No, do not remove that delete option. What I meant is that the delete and row selection are very close to
   each other, so that the user can make a mistake, but I need deleting a row or deleting a column capability." So: **the cross stays**
   for a row and for a column, **set apart from its grip**: it shows only once the row or column is chosen (never under the pointer
   alone), stands a clear gap away from the grip (about half a grip's length, never touching it, at the grip's far end), is drawn as
   a delete (the bad colour under the pointer, named "Delete row" or "Delete column"), and a row or column deleted comes back by
   Undo, said in a line ("Row deleted · Undo"). The Delete key on a whole row or column chosen, the right-click menu and the panel's
   Remove delete too, as now.
   Status: **(a), (b) and (e) built in S13b (11 December 2026)**, with observation 12's look: every cell is seen (a table with no
   style draws its dividers, and every table made before now shows them); the Table panel has Typography and Paragraph for the
   cells chosen, and for the words chosen while a cell is typed (Ctrl+B, I, U), with Copy the look between cells (lists inside a
   cell came with S13c, with observation 12's formats); the cross shows only once a row or a column is chosen by its grip, a clear
   gap beyond the grips at the far end of what is chosen, in the bad colour under the pointer, named "Delete row" or "Delete
   column", and the top line says "Row deleted" with Undo. **To confirm on review**: where the cross stands (decision 501 of the
   plan reads "at the grip's far end" as the far end of the row or column chosen, 14 pixels beyond the grips), and that Delete
   deletes only rows or columns chosen by their grip and empties cells chosen any other way (decision 502). **(c) built in S13c
   (11 December 2026)**: the cells chosen have a small square at their lower right corner; dragged down, up or across it fills
   the cells it passes (outlined, a tip saying the last word): one cell copied, two or more figures carried on by their step (1, 2
   gives 3, 4; no even step: the straight line through them), a month's, a weekday's or a quarter's name carried on by name (in
   English, French and Spanish), a text ending in a number counted on; Ctrl held copies; a double click fills down as far as the
   column beside it is filled; one Undo; a filled cell wears its source's look and number format; refused in words through a
   merged cell. Lists inside a cell are built with it (observation 12's formats). **To confirm on review**: that one month's
   name or one "Week 1" alone is counted on while one figure alone is copied (decision 533, as a spreadsheet file), and that where the fill
   handle meets one of the table's own handles it shows in that handle's place (decision 536). (d) formulas stay on the backlog.

31. Smaller steps (10 December 2026). The owner, as S12b ran past two and a half hours: "Its taking long". Explained: S12b carries
   four observations at once (24a, 24f, 27, 28), the largest step yet. The owner chose **"Split the big ones"**: a step as large as
   S12b is split before it starts, so each lands in about an hour. Split now (the coordinator's cut):
   - **S12c** the New slide window as a presentation program's layout gallery and a picture on any slide's ground (24c, 24e); **S12d** a
     presentation's own cover and closing (24d).
   - **S6b** smart guides and same-size snapping; **S6c** connectors that stay joined (24b).
   - **S13b** a table's look (observation 12's style gallery and switches, borders per edge, shadow, corners, gradient; 30a the
     dividers; 30e the delete cross set apart from the grip) and the words in cells dressed as any text (30b); **S13c** cells and
     extras (observation 12's number formats, cell margins, text direction, lists in cells, totals, sort, colour by value; 30c the fill
     handle).
   The order: S12b (building), S12c, S12d, S6b, S6c, S13b, S13c, S14, S14b, S14c, S15, S15b, D3, D4, S16. Fable 5.2 for S12c, S12d, S6b,
   S6c, S13b, S13c, S14, S14b, S14c; Opus 5.5 for the rest.
   Status: in force.

32. Lighter testing (10 December 2026). The owner: "Yes, I think it's good to have smaller steps so that I can review and test and give
   the feedback, and also keep testing light because I will anyway test and give the feedback." Chosen **"Quick check only"**: the
   builder runs the unit tests, the style check and only the step's own new walkthrough block, and looks at the changed screens once;
   the second agent stays as a quick read of about twenty minutes for real faults (breaks, crashes, lost work, broken test scripts,
   wrong keys, missing asks), fixing those alone; small cosmetic points are listed for the owner, not fixed. The full walk stays for
   S16. Written into `.claude/workflows/editor-build.js` (it overrides observation 21's longer lists). Status: in force from S12c.

33. A new coordinating session (10 December 2026). The owner: "This coordinator session has been very long. Do you recommend moving into
   a new session? Are you good? All the guidelines and observations that I have provided are well captured." Advised yes; the
   coordinator's routine (the order, the models, the briefs, the merge, the watch) was written into `docs/handoff.md`, "The coordinating
   session". The owner chose **"Wait until S12b is merged"**: the coordinator of 10 December merges S12b, starts S12c, then starts the
   new coordinator and switches its own hourly check-in off, so two coordinators never merge. And: "Do not make any assumptions. We
   discussed a lot of things. Make sure everything is captured and well documented in the new handoff." The owner talks to the
   coordinating session (not to the step sessions) and is told on the phone once per merged step.
   Status: in force.

34. Finish the plan first; observations wait for the end (11 December 2026). The owner, after the full status report: "What I want you
   to do is finish all pending steps. Meanwhile, I am testing and capturing all my observations. Once you finish everything, we will
   build the fix. I don't want to deviate from the plan." So: the coordinator builds on through every pending step of the plan (S6c,
   S13b, S13c, S14, S14b, S14c, S15, S15b, D3, D4, S16), merging each as it lands, without new scope. Observations the owner sends while
   this runs are written down here in the owner's words and **not built** until the plan is finished; they are then settled with the
   owner (questions with the question tool) and built as a fix round after S16. A step that fails its check, a merge that is not clean
   or a question only the owner can answer still stops the run and is said. Also found on 11 December: pushing a merge commit to the
   work branch right after merging made Cloudflare deploy it only as a branch preview, so the app stayed old; the coordinator now
   waits for the app's own deploy before levelling the branch.
   And: "Keep the testing light, as I will anyway test and confirm the results... I want you to focus on build completion."
   Observation 32's quick check stands for every remaining step (it is in `.claude/workflows/editor-build.js` since S12c); the full
   walk stays for S16 alone.
   Status: in force.

35. S14 rebuilt on Opus after the Fable limit (11 December 2026). The first S14 session (Fable, `session_01AxkzwY9ePkaaefJiV8EF9Q`)
   stopped at 09:36 UTC on Fable's usage limit (it resets 16 December 2026, 11:00 UTC) with nothing pushed. The owner chose
   **"Continue on opus"**: S14 was started afresh on Opus (`session_01AxkzwZLZkeLPDfP7GKLXVU`) and every later step runs on Opus.
   Asked "Is it a risk on opus?", the coordinator answered that the same workflow, checker and merge checks guard every step, that Opus
   was always planned for S15 onwards, and that Opus has a usage limit of its own (a step that stops on it is said and nothing merged).
   Status: in force (S14b to D4 were built on Opus).

36. A review after S14 (11 December 2026). The owner: **"Stop after next build. I want to review after continue."** S14 was merged
   (#143) and nothing started; the owner then said **"Continue"**: S14's eight open choices for S14b were taken as recommended and the
   build went on in build-on mode (observation 22). The owner also asked to **"Continue next step in new builder session"**: every
   step runs in a session of its own (it already did).
   Status: done.

37. "What exactly are 15 features?" (11 December 2026). The owner did not understand "every way a slide is made writes a canvas slide"
   (S15). It was explained in plain words: before S15, some ways of making a slide (Put on a slide, a template, a presentation brought
   in, the assistant, Duplicate, Save as a layout) still made the old kind of slide (a grid of dashboard tiles); since S15 each of them
   makes a slide of the editing screen at once, in the theme chosen in its window. **Lesson for every later report: say what the owner
   will see and do, in plain words, never the plan's step title alone.**
   Status: in force.

38. Stop after D4 for the owner's observations (11 December 2026). The owner: **"Stop after D4, and I will share all my observations and
   feedback."** S15b (#147), D3 (#148) and D4 (#149) were merged; S16 has **not** started; the coordinator's hourly check-in
   (`trig_0133h1KejtzFETo53AsfT4jh`) is switched off. The owner then asked whether to give the feedback in a new coordinator session
   (advised yes: everything merged, nothing running), and: **"Can you make sure everything is captured in the handoff and status update
   document without any assumptions? I would like to see you update what has been done so far, all step updates, and what each step has
   done, so that the new session does not have any confusion or a shortage of information."** Written into `docs/handoff.md`, "Status
   at the end of 11 December 2026" at its head.
   Next: the owner's observations are captured here first (the owner's words, what a red mark shows), open questions asked with the
   question tool, nothing built until the owner says "start building"; then a fix round, then S16.
   And: **"Also remember, I will be continuing in a new cloud account, not this account, so make sure you update everything and store
   it in Git."** Everything is in the repository; what stays with the old account (the two artifacts, the session ids, the hourly
   check-in, its model limits) and what the new account does about each is written in `docs/handoff.md`, "Status at the end of
   11 December 2026".
   Status: in force.

# The owner's observations after D4 (11 December 2026, in the new Claude account; capture only until "start building")

39. Templates: one screen to start from (11 December 2026). Screenshot: the Templates window (New > From a template): the title
   "Templates · A layout and a storyline, always in your company's design. A template holds no figure: yours come in when you use
   it.", a search, All / Presentations / Dashboards, the chips All 23, Reviews 5, Projects 5, People 3, Money and operations 7, Sales
   and customers 3, the tiles (Monthly review, Quarterly business review, Board update, Weekly status, Project status, Project
   kick-off, Lessons learned, Product launch…), "23 templates", "Add a template file" and Close. No red mark: the whole window is
   shown as the screen to adopt. The owner:
   (1) "Today, we have multiple template themes and multiple screens, which is confusing. Let's have one template, and I would like
   to use the template that we have. Lets Adopt the template page from option when you create a new > from a template."
   (2) "When you click on 'New Presentation,' there is no need to show another template screen like we have today. Let's use the
   same one from 'Template.' In these template Screen, show a small tile or dropdown options to select a theme. Also, the user
   should be able to create a presentation using a template without a theme. Don't make the theme mandatory for the user to select."
   (3) "And a new option: 'Remove from template.' Be 'New dashboard' or 'New presentation.' Always start with this 'from template'
   option, so there's no need to have a separate option called 'from a template.'" (Read as: remove "From a template" from the New
   menu; New dashboard and New presentation each open the Templates screen.)
   (4) "Admin should be able to remove default templates option from list".
   (5) "Under New, we have an option from a description. In that, Draw is not working. When I enter JSON and click on Draw, nothing
   happens. Fix it. Also, move this option inside the Template screen."
   Touches: the home's New menu (`views/home.js`), the Templates window (`tpOpen` in `shell.js`, `templates/gallery.js`), the New
   slide window when it makes a presentation (`slNew`), the From a description window (`fromWindow` in `templates/assist.js`), the
   built-in gallery (`gallery/`), the shared store's `templates`.
   **The owner's choices (11 December 2026):**
   - **A "Blank" card first** on the Templates screen ("Blank presentation", "Blank dashboard"): one click makes an empty one, as
     New presentation and New dashboard do today (a blank dashboard opens what New dashboard opens today: your figures, or the KPIs
     you have; the coordinator's reading, to confirm).
   - **New slide is replaced too** ("Replace it too"): New slide inside a presentation or a section opens the Templates screen, not
     the New slide window of S12 and S12c. There: "Blank slide" first; a template clicked shows its slides and **one of them, or all
     of them, is added** after the current slide ("Pick one slide or all").
   - **The seven slide layouts are dropped, deleted from the codebase** ("Drop the seven layouts", "Delete from the codebase"):
     Title, Title and content, Two content, Comparison, Section header, Picture with caption, Blank and the rule that makes them
     (`LAYOUTS`, `layout`, `sampled` in `canvas.js`). Slides already made from one keep what stands on them; the dashed "Click to
     add text" places stay (templates' slides use them). This reverses observation 24c ("a presentation program's layout gallery").
   - **The old New slide window is deleted from the codebase** (its description `slNew`, its styles, words and checks); the shared
     card component (`PORTAL.chooser`) stays where other places use it.
   - **Your own saved layouts are kept** ("Save as a layout" stays), shown as a group "Your layouts" on the Templates screen when a
     slide is added.
   - **Without a theme = plain white slides** ("No theme" beside the themes: the template's layout and words on white, no logo, no
     background; a theme can be put on later in each slide's panel). The theme is never mandatory.
   - **The theme is a small dropdown on top** of the Templates screen (beside the search: the themes each with a tiny drawing, plus
     "No theme"); the template tiles are drawn in the theme chosen.
   - **Removing a built-in template**: "For now, make it editable for everyone. Once we move this into Madav.ai, we will manage the
     admin." So every editor can remove a built-in template; it is gone **in this browser only, with "Put back"** (a "Removed
     templates" line at the foot lists them).
   - **From a description**: a button at the foot of the Templates screen beside "Add a template file"; it leaves the New menu;
     Draw is fixed (the coordinator reproduces the fault before briefing a worker).
   - "From a template" leaves the New menu (the screen is reached from New dashboard, New presentation and New slide).
   Status: captured and settled; nothing built (waits for "start building").

40. Cover page and closing page (11 December 2026). No screenshot. The owner:
   (1) "When creating a template or theme, the user should have the flexibility to not include a cover page or a closing page. It
   can be just the main page. Give the option to delete the cover page and closing page."
   (2) "For the closing page or cover page, when an existing a presentation program with animations and images is uploaded, not everything is
   uploaded 100% as it is. Some of the objects are not modifiable and some are going beyond the ruler size. The page-width alignment
   doesn't happen. we need to review this."
   Touches: a design theme's editing screen (its strip of cover, main and closing; the switch "Design from scratch | Upload a
   cover"), what a presentation, a presentation file and a presentation file open and end with (`applyTheme`, `ends`, `up`,
   `decks.ends`), and the reader of an uploaded slide (`one`, `special` in `brand.js`; `fromFile` in `canvas.js`; `fileDraw` in
   `present.js`: a slide of another size "is placed as it is and said"; a drawing from a file is moved and sized but never
   recoloured; a slide of more than 80 shapes stands as one locked layer).
   **The owner's choices (11 December 2026):**
   - **A theme may have no cover page and no closing page** ("Nothing: slides only"): each can be deleted on the theme's editing
     screen; presenting, the HTML file and the presentation file then start at the first slide (or end at the last); a new
     presentation in that theme gets no cover (or closing) page of its own; the theme's strip shows a dashed "Add a cover page"
     (or closing) tile that brings it back.
   - **An uploaded slide of another size is scaled to fit, centred** ("Scale to fit, centred"): everything in proportion, the whole
     slide inside the page width; another shape leaves even bands at the sides, filled with the slide's own background.
   - **Everything from the file becomes modifiable** (all four ticked): shapes recoloured (Fill, Border, Opacity), pictures
     replaced, cropped and given a corner, the words dressed fully (font, size, colour, alignment, effects), and a slide of more than
     80 shapes no longer one locked layer.
   - **The owner attaches the file tested with** (or screenshots with red marks); each difference from a presentation program is written down
     here before a fix is planned. Waiting for the file.
   **The owner's four example files** (sent 11 December 2026; kept in `docs/history/observations-files/40/` until observation 61 took them out (task T1; the history keeps them), with, for each, its first slide
   as LibreOffice renders it, `<name>.as-it-should-look.png`, and the app's editing screen after it is taken in as a cover,
   `<name>.in-the-app.png`): `MDS7.pptx` (an infographic: a dial and five coloured pills), `Corporate-slide.pptx` (a photograph cut
   to a triangle, a title block), `Photo-collage.pptx` (four photographs round four coloured squares, headings and paragraphs),
   `MDS6-Agenda.pptx` (a dark agenda with a grid of icons, 36 animation effects). All four are 13.33 x 7.5 in, the same shape as
   the theme's 10 x 5.63 in slides but larger.
   **What the coordinator saw, file by file (nothing fixed; each is a line of the fix round):**
   a. **All four: the right and lower quarter of the slide is cut off.** A slide of another size "stands as it is", so a
      13.33 in slide on a 10 in page loses everything past the ruler (the pills' ends, the title block, a photograph). This is the
      owner's "going beyond the ruler size" and "page-width alignment". Fix chosen: scale to fit, centred.
   b. **All four: the words are in the wrong typeface.** The files use a plain sans (Inter, Arial); where the device lacks the
      file's font the app falls back to the house's serif, so "MADAV STUDIO", "AGENDA", "objectives" read as a book face and run
      wider. A missing font should fall back to a face of the same kind (sans for sans).
   c. **Words inside a group lose their box**: in MDS7 "Subscribe to our channel to watch more such videos and enjoy." runs on one
      line across the dial instead of wrapping inside it; in Photo-collage each paragraph of "Lorem ipsum…" runs on one line across
      the photographs instead of its justified block; "MADAV DESIGNS / BUSINESS PRESENTATIONS" loses its second and third lines'
      look.
   d. **A group is one locked "Drawing"**: MDS7's 36 shapes, 15 pictures and 5 connectors come in as 3 things (two drawings and a
      picture), because nearly everything sits in one group; its words cannot be retyped and no pill, icon or dot can be chosen by
      itself. Photo-collage: 31 of 34 things are drawings; only 3 texts can be retyped. This is the owner's "some of the objects
      are not modifiable". (Groups should open into their own things, as a presentation program's Ungroup.)
   e. **Corporate-slide: the photograph is wrong inside its triangle**: the file shows the city upright under a blue sky; the app
      shows the picture turned and enlarged (the buildings lie on their side), so the picture fill's crop and turn are not read as
      a presentation program has them.
   f. **Corporate-slide: one form is "Drawn as a box: halfFrame"** (the small teal mark over the title is a presentation program's half-frame
      form, which the reader does not know).
   g. **MDS6-Agenda: 36 effects are read as one step** ("1 · Fly In + 35, as the slide comes in, 7.3 s"). Likely right (they all
      follow one another by themselves), to be checked in a presentation program by the owner: does the agenda build by itself or on clicks?
   h. Not seen wrong: grounds, gradients, shadows, the soft glows, the photographs' frames, the icons, the vertical word
      "INFOGRAPHIC", the dark picture behind the agenda.
   **The owner's further choices (11 December 2026):** a group from a file comes in **opened and kept as a group** (every shape,
   picture, line and text inside is its own thing to choose, retype and recolour; they move as one until ungrouped, as in
   presentation program); a file's font is used where the device has it, otherwise **the nearest of the same kind** stands in (a sans for a
   sans), the panel saying which; the Agenda's timing: **"Not sure, check it"** (the worker reads the file's timing closely and
   the coordinator reports what it finds).
   Status: captured; (1) and the choices of (2) settled; the differences a to g are the fix round's list for uploaded slides.

41. presentation slides as templates (11 December 2026). The owner, after sending the four example files of observation 40: "also,
   some of these slides I intend to give them as a template. Inside the template, I should be able to upload these slides, where
   the user can use these beautiful slides and create a presentation."
   Today: a template is a description (a layout and hint words, no look of its own; observation 16c: "a template brings its layout
   and words only"), "Add a template file" reads only the app's own template files, and a presentation file is taken in either as a
   theme's cover or closing (as designed, observation 40) or through "Bring in a presentation" (its words read and laid out
   afresh in the theme, never drawn as it was). So a designed presentation slide cannot be offered as a template yet.
   Touches: the Templates screen (observation 39), the reader of an uploaded slide (`brand.js`, `canvas.js` `fromFile`), what a
   template is (`gallery.js`, `engine/build/gallery.py`, `gallery/`, the store's `templates`), a slide's canvas.
   **The owner's choices (11 December 2026):**
   - **Exactly as designed**: a slide made from such a template comes in as the file has it (background, colours, pictures, shapes,
     animations), every piece a thing to retype, recolour, move or replace (as observation 40 makes a cover); the theme chosen is
     not laid over it. (This is a second kind of template beside the layout-and-words kind of observation 16c, which stays.)
   - **One template, all its slides**: a file is one template named after it; for a new presentation it gives all its slides, from
     New slide one slide or all.
   - **Both reaches** ("Both: built-in from Git, uploads are mine"): presentation files put in the repository's gallery folder (or sent
     to the coordinator) are built in for everyone; a file uploaded in the app shows under "Yours" in that browser, until Madav.ai
     gives it an account to live in.
   - **One option to bring templates from outside** (the owner: "Maybe you can club 'Upload file,' 'Upload JSON file,' or 'Enter
     JSON' and draw everything as one option, where the user can bring templates from outside"): **"Bring a template"**, one button
     at the foot of the Templates screen; its window has three ways as a row of buttons: Upload a presentation file, Upload a template
     file, Paste a description (with Draw). It replaces "Add a template file" and observation 39's "From a description" button.
   Status: captured and settled; nothing built. Depends on observation 40's fixes to the reader of an uploaded slide (scale to
   fit, fonts, groups opened, everything modifiable) and on observation 39's Templates screen.

42. Organization is just another presentation (11 December 2026). Screenshot: the editing screen on the Organization page "DTCs
   enable Schneider Electric Business" (Business impact; the strip on the left headed "Organization" with DTC overview, Vision and
   values, Business impact, Capabilities, Footprint, Operations, Services delivery…; "New slide" and "Rename" at its foot). The
   page's own content is chosen as one block (its green frame with eight handles round the subtitle line, the six tiles and the
   footnote); the panel on the right says "The page's own content · Live · drawn by the page, from its data", "Edit its texts",
   "Fill the main area", Size and position, Arrange (order only). **A red box is drawn round the six tiles inside the block**
   (a figure and its words in each): none of them can be chosen, moved, sized, restyled or removed
   by itself. The owner: "If there is a box or any content inside a template section on the main page, it is not allowing editing.
   example is organization slides: unable to edit the box inside the layout box. Section highlighted in red. I'm unable to edit
   anything. Also, organization is not a template. Organization is just another presentation. Don't make it a placeholder where
   all presentations should go inside that. Remove that lock. Organization is just another presentation. I should be able to edit
   it, everything, delete it, and modify it. Treat it like just another presentation."
   This reverses observation 14 (chosen then: "Open in the editor, page stays live", one live block; not "Make it my slide").
   Touches: every Organization page (`views/*.js`, drawn from `data/*.json`), the live block (`KINDS.page`, `plOpen`, `laid…`
   in `present.js`, S11b), the sections as places where slides and presentations stand (`sections.of`, "Your slide" among a
   section's tiles), hiding a page of the portal instead of deleting it (S12b), the in-place editor (`views/lib/edit.js`).
   **The owner's choices (11 December 2026):**
   - **Simple pages are taken apart, special drawings stay one piece** ("Simple pages apart, special drawings as one piece"): a page
     of tiles and text (Business impact, Overview, Vision and values, Capabilities, Finance…) becomes an ordinary slide whose every
     tile, text and picture is an object of its own (chosen, moved, sized, restyled, retyped, deleted). A special drawing (the
     leadership chart, the footprint's world map, the operations wheel, the services-delivery flow) comes in as **one thing**:
     moved, sized, put in another order or **deleted**; a double click still changes the words inside it (the leadership chart
     keeps its own editor); it keeps drawing from the data. Which pages count as special is settled per page when the piece is
     planned (the coordinator lists every Organization page with its reading before a worker starts).
   - **Live figures stay live** on the slides that show figures from the data (Executive summary, Americas operations KPIs): each
     figure tile is a live object that keeps reading the data and can be moved, sized, restyled or deleted.
   - **The slide is the owner's from then on** ("No: the slide is mine now"): a simple page is delivered once as an ordinary slide;
     a newer data file no longer changes its texts; only the live figure tiles and the special drawings keep reading the data.
   - **Organization is a presentation like any other, never a place other presentations stand in** ("Never inside another
     presentation"): it holds only its own slides; a new presentation is its own tile on the home; New slide inside Organization
     adds a slide to it as in any presentation; slides of one's own that sit in Organization today become a presentation of their
     own ("My slides").
   - **It can be deleted**: Archive, or Delete to Recently deleted for seven days with Restore, as any presentation; its slides are
     deleted (not hidden) with Undo. **Plus "Bring back the original"**: one button in Settings brings the Organization presentation
     back as first delivered, also after the seven days.
   - **The old lock is deleted from the codebase where unused** ("Deleted where unused"): the simple pages' own page code, the
     "hide instead of delete" rule for the portal's pages and the Folders window's list of hidden pages with "Put back" go once
     nothing uses them; the live block stays only as the holder of a special drawing.
   - The fault was met **only on Organization slides** (not on a slide of one's own or a theme's main page).
   **The list of pages, confirmed by the owner (12 December 2026: "Yes")**: *special drawings* (one live block, deletable, a double
   click for its words): the leadership chart, Footprint's world map, the Operations wheel, the Services delivery flow, the Evolution
   timeline, the two Benchmarking drawings; *live figure tiles* (each tile a live object): Executive summary, Americas operations
   KPIs; *simple* (taken apart into an ordinary slide): Overview, Vision and values, Business impact, Capabilities, Governance, RACI
   and Internal (as tables), Catalogue, Coverage, SLA, People story, Finance.
   **Two more words of the owner for R8 (12 December 2026)**: "Page that steps, keep them as steps and links" (what a page steps or
   links must stay working once it is taken apart: its steps the slide's own step strip, its links working links, out of the
   presentation and back); and "Also page where there is location. I have ed that kind if animation" (read: "I have liked that kind of
   animation": the page with locations, Footprint's world map, keeps its animation wherever it is read, presented, drawn small or
   opened in the editing screen: one live block, never a still drawing; any other page whose map animates the same way).
   Status: built in round step R8 (12 December 2026; decisions 936 onwards of `docs/plan-editor.md`), waiting for review; what is
   left is named R8b there.

43. A blank slide inside a presentation (11 December 2026). No screenshot. The owner: "Inside a presentation, when I add a new slide
   and when I select 'Blank' or 'From Scratch,' it should not restrict that slide to this theme. blank slide is blank slide or it
   should follow that presentation theme".
   Today: the New slide window picks a theme first (the default chosen), so its "Blank" layout is that theme's main page with the
   title and subtitle taken off (still its background, logo and page number), and "From scratch" is a white slide with no theme. A
   presentation itself keeps no theme: each slide wears its own, and its cover and closing are copied from the theme of its first
   slide. With observation 39 the New slide window goes and New slide opens the Templates screen with "Blank slide" first.
   **The owner's choices (11 December 2026):**
   - **Two cards, both** ("Two cards: both"): when a slide is added, the Templates screen's first cards are **"Blank slide"** (an
     empty slide in the theme shown in the dropdown: its background, logo and page number, an empty title to type) and **"Empty
     white slide"** (nothing at all, no theme); the user picks which each time.
   - **A theme per slide stays** ("No, keep a theme per slide"): a presentation keeps no theme of its own; when a slide is added
     from inside a presentation the theme dropdown starts on the theme of the slide the user was on (so "Blank slide" follows the
     presentation as it stands), and another theme or "No theme" can be picked there.
   Status: captured and settled; nothing built. Built with observation 39's Templates screen.

44. No Schneider logo by default (11 December 2026). No screenshot. The owner: "Why is the Schneider logo coming when I click on the
   logo? This is supposed to be a universal application. Remove Schneider tagging from default objects".
   Today: a logo box with no file of its own shows the logo the company's settings name ("Your company's logo", `.given()`), and the
   test case's settings file (`portal.config.json`, "company") names the Schneider Electric logo; so the Logo chip on a theme's
   page, and the logo box of the Standard theme's main page on every slide, draw it. The same settings give the front page's band
   its logo, the product's name, the brand colour, the emblem and the app's icon.
   **The owner's choices (11 December 2026):** "Schneider is just an example Scenario. This is a Madav application."
   - **An empty logo box is an empty "Drop a logo" place**, on the editing screen only; read, presented or downloaded it shows
     nothing. No company's logo ever appears by itself.
   - **How far** (all four ticked): logo boxes in the editor; **the Standard theme's slides** (its main page, cover and closing show
     no logo and no company name; a theme of one's own adds its logo); **the front page band** (no Schneider logo, emblem or product
     name by default; the pencil adds one's own); **names, colour and app icon** (the default company name, the product name
     "DTCOps", the brand green and the app's icon become neutral Madav ones; the Schneider test settings move out of the defaults
     into a sample settings file used only for testing).
   - **The Organization presentation's content and the figures stay as sample data** (edited or deleted like any presentation).
   - **The default name is "Madav Studio"** (the owner, asked again: "Madav Studio"): the top bar, the browser tab, the installed
     app and downloaded file names; short form "Madav"; the app's colour is observation 45's.
   - **The app's icon: the owner sends the Madav logo** (SVG or PNG); until it arrives a plain icon is drawn by the build.
   - **The live app: Madav by default, Schneider as a theme**: it opens as Madav Studio with no Schneider logo on defaults; the
     Schneider logo, colour and name live in a design theme ("Schneider Electric") that slides can wear, and in the sample content.
   **The Madav logo arrived** (11 December 2026, `M2.zip`): one file, `M2.png`, 528 x 414, transparent ground: a folded letter M
   in blue (light sky blue to a deeper blue in its folds). Kept as `docs/history/observations-files/44/Madav-logo-M2.png` until it is built
   in as the app's icon. Its blue is the house theme's own accent (#06AEFE), so the default app colour already matches it.
   **The owner's further choices**: the app icon's ground: "I will give new logo with background" (a second file is coming; the
   transparent one is used where a ground is not needed); inside the app the logo shows in **the top bar only** (a small M at its
   start beside "Madav Studio"), not on slides, the front page band or logo boxes.
   **The logo with a background arrived** (11 December 2026, `M.zip`): `M.png`, 717 x 717, the same blue M centred on a black
   disc, transparent outside the disc. Kept as `docs/history/observations-files/44/Madav-logo-M-on-black.png`: it is the app's icon (the
   installed app, the browser tab); the transparent M is the top bar's.
   Status: captured and settled; nothing built.

45. The theme's colour changes the whole application (11 December 2026). No screenshot. The owner: "Changing band color in theme is
   changing the Entire application band color. band colour in Theme is only for slides. Lets add Band Color in Setting which is
   applicable across application. If user choose band colour in theme and if that theme is used in presentation or slide, then that
   get priority in slides".
   Today: the default design theme's brand colour (the Look's Colours: Brand, with its shades) is also the app's accent (buttons,
   the lit choice, titles and figures on every page, the front page's band); the rule of 9 December (item v) kept it so on purpose:
   "the brand colour stays the app's accent too". The front page's band also has a colour of its own, set with the pencil there.
   **The owner's choices (11 December 2026):**
   - "Band colour" is **the theme's Brand colour**: it and its shades act **on slides only** (slides, covers, closings and the files
     made from them); a theme used by a slide or a presentation has priority there.
   - **Settings gets an app colour** ("One colour, shades follow"): Settings > "App colour", one circle that opens the Colours
     window; the darker shades for titles and small text are worked out by contrast; "Madav's own" gives the house colour back. It
     applies across the application and never changes with a theme.
   - **Dashboards and every page that is not a slide wear the app colour from Settings**.
   This replaces the rule of 9 December (item v) that "the brand colour stays the app's accent too".
   Status: captured and settled; nothing built.

46. Arrange in words, not icons (11 December 2026). Screenshot: a slide's editing screen with a green rectangle chosen; the panel on
   the right (Rectangle · On this slide) shows Gradient, Opacity, Border, Border colour, Border width, Padding, Fit text, Direction,
   Typography, Effects, Advanced, On click · Does, and **a red box round the Arrange section**: Order (four icons), Align (six
   icons), Distribute (two icons, greyed), Group (two icons, greyed); "Copy the look" and "As the Look has it" at the foot. The
   owner: "Arrange on right bar > alignment, order, distribute, group, > Change it to text rather than an icon representation on the
   right bar. It's difficult to understand icon".
   (CLAUDE.md's standing rule, "Icons, not words alone, wherever an icon says it", gives way here: these icons do not say it.)
   **The owner's choices (11 December 2026):** **Arrange is words only, in a grid** ("Words only, in a grid"): Order: Bring to
   front, Send to back, Bring forward, Send backward; Align: Left, Centre, Right, Top, Middle, Bottom; Distribute: Across, Down;
   Group: Group, Ungroup; buttons with words and no icon, two or three to a row. Shown the other icon-only rows (Gradient, Border,
   Fit text, Direction, On click's "Does") as words, as icons with words and as they are, the owner chose **"Keep them all as
   icons"**: only Arrange changes.
   Status: captured and settled; nothing built.

47. "Apply to all slides", as in a presentation program (11 December 2026). No screenshot. The owner: "When I am modifying a slide in a
   presentation and when I apply changes at slide level like background or change a theme, I need option line in a presentation program to
   apply for all slides" (read: "an option like in a presentation program").
   Today: the Slide panel of the editing screen sets, for the one slide, Theme ("Wears"), how it comes in (transition, direction,
   speed), Background (colour), Picture with Fit and Transparency, Lay out, Notes, Caption. Only the show's Transitions window has
   "Apply to all slides".
   **The owner's choices (11 December 2026):**
   - **Which settings** (all four ticked): **Theme** (every slide of the presentation wears the theme this slide wears; what stands
     on each is kept and moved into the new theme's content area); **Background colour and picture** (with its fit and
     transparency); **Transition** (with direction and speed); **Changes to the theme's parts** (a logo, page number or shape of
     the theme moved, restyled or removed on this slide is changed the same way on every slide).
   - **A button under each setting**: in the Slide panel a small "Apply to all slides" under Theme, under Background, under the
     transition and with the theme's parts, each applying just that setting; one step of Undo each; a line says how many slides
     ("Applied to 8 slides").
   - **Content slides only**: the presentation's Cover page and Closing page keep their own design.
   Status: captured and settled; nothing built. (For a slide that is in no presentation, "all slides" has no meaning and the
   button is not shown: the coordinator's reading.)

48. A new slide cannot be named (11 December 2026). No screenshot. The owner: "Currently im unable to change or give name to new
   slide. everything is created with default name as New slide."
   Today: a slide has no name of its own; its name everywhere (its tile, the strip, the list of slides, the trail) is the title
   typed on the slide, and a slide with no title is named "New slide" (decision 340). A slide with no title box (Blank, From
   scratch, a slide whose title was taken off) therefore cannot be named at all; a page of the portal's own has "Rename…" in its
   tile's three dots and its name typed under its drawing in the strip, a slide of one's own has neither.
   **The owner's choices (11 December 2026):**
   - **A Name field in the Slide panel** (its first row): the one place a slide is named.
   - **Name and title are always two separate things**: the name is only what is typed as a name; the title written on the slide
     never names it (this replaces "the title is the slide's name everywhere" of S11 and decision 340).
   - **A slide never named is "Slide 3" by its place** in its presentation (not "New slide").
   Open for planning (the coordinator's readings, to confirm): slides made before keep their title as their name once (so no
   existing slide suddenly reads "Slide 3"); a slide in no presentation counts by its place among its neighbours.
   Status: captured and settled; nothing built.

49. A slide of a presentation also shows by itself (11 December 2026). No screenshot. The owner: "why is new slide getting created
   also as standalone when created as part of existing presentation."
   Known since S12 (the handoff's "What the owner may notice", S12): a presentation made from the home stands in no folder, yet its
   slides are listed among the first section's tiles (Organization's page of slides shows them as "Your slide"), by the workspace's
   older rule for a slide without a section (`sections.of`: "else in the first section that holds tiles"). Whether the owner also
   sees it elsewhere (the home's documents, the list of slides while presenting, the Present and Download windows) is asked.
   **The owner's answers (11 December 2026):** seen in three places: **inside Organization** (a tile "Your slide" on its page of
   slides), **on the home page** (a separate document tile beside the presentation's own; by the rule of piece 7 a presentation's
   slides are not listed apart, so this is a fault to reproduce before a worker is briefed) and **in the list of slides and the
   Present window**. **The rule wanted: a slide lives in exactly one place**: a slide made inside a presentation belongs to that
   presentation only and shows on its page of slides and nowhere else: not in Organization, not as its own tile on the home, not
   by itself in other lists (the Present and Download windows list the presentation, with its slides under it).
   Goes with observation 42 ("Organization holds only its own slides").
   Status: captured and settled; nothing built. To do before briefing: reproduce the home page's second tile.

50. Shapes and connectors as a presentation program's (11 December 2026). Three screenshots.
   (1) The app's editing screen: at the left a free curved line and a free elbow line; at the right three green rectangles, an
   elbow joined from the foot of the upper right one to the top of the lower left one (its two round ends showing). The elbow
   leaves the upper box, turns at once just under it, runs across and then down: its bend hugs the box and cannot be moved.
   (2) presentation program: a rounded rectangle chosen, **a red box round the small yellow handle at its upper left corner** (dragged, it
   makes the corners rounder or squarer); at the right three boxes, an elbow connector from the foot of the upper one to the top of
   the lower left (its bend half way between them) and a curved connector with arrowheads swinging out under the two lower boxes,
   joined to their feet.
   (3) presentation program: the elbow connector chosen: a green dot on each joined end and **a red box round the yellow handle in the middle
   of its cross segment** (dragged, it moves where the connector bends).
   The owner: "Shapes user experience is not great. For example, arrows: even though they are curved arrows, it works like a box. I
   should be able to reposition it, drag it, and arrange it like it's in a presentation program. The way arrows are designed in this application
   is not at all good. It's designed as a box rather than connecting points and reorganizing those connecting points like
   presentation program. I want this to be redesigned. Like a presentation program, I draw on those connecting points, so it is flexible. Also, in that
   square shape, I should be able to make that more curved or more square. That is also missing. Overall, shapes are not
   user-friendly in our application. I want it designed and capable, very, very close to a presentation program's capabilities."
   Today (S6c's known limits): a line leaves a dot straight towards its other end and is not routed round things; an elbow's or a
   curve's bend has no handle; the dots are the middles of a box's four sides, not each form's own sites; a line with a joined end
   is not dragged as a whole; several things chosen that are no group are not dragged together (decision 461). A shape's own
   adjustments (a presentation program's yellow handles: a rounded rectangle's corner, an arrow's head, a callout's pointer…) are drawn as the
   file or the gallery gives them and cannot be changed (only a "corner" figure in the panel).
   **The owner's choices (11 December 2026; everything offered was ticked):**
   - **Connectors** (all four): **a yellow handle on the bend** (a chosen elbow or curved connector shows it on its middle part;
     dragged, it moves where the line bends or how far the curve swings); **a presentation program's routing** (a connector leaves a shape
     straight out of the side it is joined to, bends half way, and swings out and round when both ends face the same way);
     **drag the whole line** (any line, joined or not, by its body; a joined connector dragged away lets go of its shapes; dragged
     by an end it joins again); **each shape's own connection points** (where a presentation program puts them for each form, not the middles
     of its box's four sides).
   - **Yellow handles on every shape that has one in a presentation program** (a rounded rectangle's corner, an arrow's head and shaft, a
     callout's pointer, a star's points, a chevron's notch, a trapezoid's slope, a pie's angles…), kept as the shape's own
     adjustment in the presentation file.
   - **Also**: several chosen shapes dragged together without grouping (decision 461 is reversed); Ctrl+drag leaves a copy, Shift
     keeps a drag level or upright, turning snaps every 15 degrees with Shift; **Change shape** (into another form, keeping size,
     colours and words); **typing at once into a chosen shape**.
   - **Edit points and freehand, in this round** ("In this round"): a presentation program's Edit points (the corners and curves of any outline
     dragged) and drawing a freeform or a scribble.
   - **The right sidebar gets a presentation program's Format Shape panel** (the owner: "a lot of capabilities on the right sidebar are missing
     that are available in the Format panel in a presentation program for shapes"; every group offered was ticked):
     *Fill and Line*: a gradient with stops as office suites (several stops, each a colour, a place and a transparency; linear, radial,
     rectangular, path; angle or direction; presets: this is backlog item 9b, now in this round); picture, texture and pattern
     fill, and the slide's background as a fill; line styles (compound lines, more dashes, cap, join, a gradient line,
     transparency); arrowheads' kind and size at each end.
     *Effects*: shadow presets and full settings (outer, inner, perspective; colour, transparency, size, blur, angle, distance);
     glow and soft edges; reflection; 3-D format and rotation (bevels, depth, contour, material, lighting; rotation and
     perspective; said to the owner: the largest of these, and a browser draws it only roughly).
     *Size and text*: scale in per cent and lock aspect ratio; text box options (vertical alignment, the four inside margins each
     by itself, wrap text in shape, the three autofit choices, direction with stacked); columns in a shape; text fill, outline and
     effects (a gradient or picture inside the letters, an outline, shadow, glow and reflection on the words).
   This also takes in observation 8's backlog of format controls. Each is written as the presentation format's own property in the presentation program
   file where a presentation program has it.
   Status: captured and settled; nothing built. A large body of work: the coordinator cuts it into several pieces before
   "start building" and names a model for each.

51. A native Madav Studio product; no the vendor or a presentation program name in the code (11 December 2026). No screenshot. The owner: "All of
   this has to be designed and built such that the vendor should not sue me. These are built like native Native Madav Studio
   Product. Never use anywhere in the code the presentation program name or tag."
   A standing rule for every piece from now on. It changes the words of observation 24g ("bring the experience close to
   presentation program, always") only in this: the experience is measured against the best presentation programs, but built as Madav
   Studio's own (its own names, icons, drawings and look), never as a copy of the vendor's.
   Today (counted on 11 December): the word "[presentation program]" stands 557 times in the code (templates, engine, functions, tools, tests:
   comments, names of things, and words the user reads: "This page as PowerPoint", "A [presentation program] file (.pptx or .potx)") and 1,068
   times in CLAUDE.md and the docs; "[the vendor]" 5 and 14; "[spreadsheet program]" 162 and 287; "Office" 66 and 133 (among them "a chart's icon is a
   small drawing of that chart as office suites draws it, in the usual colours" and the Colours window "as the usual"). The script
   `templates/deckfile.js` and names such as `PORTAL.deckfile` carry the file format's name.
   **The owner's choices (11 December 2026):**
   - **Sweep everything, old and new**: a piece of work of its own takes the names the vendor, a presentation program, spreadsheet, Word and Office out
     of all code, comments, names of things (`deckfile.js`, `PORTAL.deckfile`…), checks and tools, and a test fails if one comes back; new
     code never uses them.
   - **On screen the product names stay** ("Keep the product names on screen"): where the app tells the user what kind of file it
     reads or writes ("Download as [presentation program]", "A [presentation program] file (.pptx or .potx)", "as [spreadsheet program]"), the product's name is said. The
     coordinator's reading of the two answers together, to confirm: these sentences (and their French and Spanish) are the only
     place in the code where the names may stand, kept in one list the test allows; nothing else on screen (a feature's name, a
     hint, a comparison: "as [presentation program] does") uses them.
   - **The documents: everything rewritten** (CLAUDE.md, the plan, the contracts, the handoff, this file, quotes and history
     included): the names give way to neutral words ("a presentation program", "the .pptx file", "a spreadsheet program"); where
     the owner's own quoted words held a name, the neutral words stand in square brackets so the quote stays honest.
   - **The two look-alikes become Madav's own** ("Yes, redraw as Madav's own"): the chart icons (drawn "as office suites draws them, in
     the usual colours": blue, orange, grey, gold) are redrawn in Madav's colours and style, and the Colours window (the usual
     honeycomb with Standard and Custom tabs) gets a Madav layout that keeps every capability (the theme's colours, a colour field,
     hex, RGB and HSL, transparency, the eyedropper); **a mock of both is shown to the owner first**.
   - **Every new capability of observations 39 to 50 is designed as Madav Studio's own**: its own names for panels and commands,
     its own icons and drawings, its own layout; what a presentation program does is the measure of what a user can do, never a
     look to copy. (Said to the owner: the coordinator is not a lawyer; the open file formats .pptx and .xlsx are public
     standards that any program may read and write, and saying a file opens in a named product is ordinary practice, but a
     lawyer's review before Madav Studio is sold is the owner's to arrange.)
   The owner confirmed the reading ("Reading is right").
   Status: captured and settled; nothing built.

52. Four missing options on slides (11 December 2026). No screenshot. The owner: "Add below mission options [read: missing options]:
   Like a presentation program add different heading styles. Shapes cutting option > Shapes format > merge shapes. Selection pane if it is not
   too complex. Format Painter".
   Today: (1) a text is made from six seeds (Text, Heading, List, Steps, Statement, Figure) and dressed by hand in Typography;
   there is no gallery of ready heading or text styles. (2) Shapes cannot be merged or cut by one another. (3) There is no list of
   everything on a slide (only a cover's or closing's page panel lists its "Shapes"). (4) "Copy the look" exists (the right-click
   menu and a panel's foot: the next thing pressed takes the look), but not as a visible button.
   **The owner's choices (11 December 2026):**
   - **Heading styles: both galleries**: a gallery of **text styles made from the theme** (Title, Heading, Subheading, Body, Quote,
     Caption, Label: one click dresses the chosen text) and a gallery of **decorative word styles** for big headings (outlined,
     gradient-filled, shadowed, glowing letters; these use observation 50's text fill, outline and effects).
   - **Merging shapes: all five**: with two or more shapes chosen, Join (one outline of all), Combine (joined, the overlap cut
     out), Split (every overlapping piece its own shape), Overlap only (what they share), Cut out (the first minus the others);
     the result is one editable shape, kept in the .pptx file. (Madav's own names, observation 51.)
   - **The list of everything on a slide: its own window from the top bar** ("Its own window from the top bar"): a button on the
     editing screen's top line opens a floating panel beside the slide: each thing with its name, an eye to hide or show it, a
     drag to change the order, a click to choose, a double click to rename.
   - **Copy the look: a brush button on the top bar**, beside Undo and Redo: one click and the next thing pressed takes the look;
     a double click keeps it on until Escape; for shapes, texts, pictures and table cells; named "Copy the look".
   Status: captured and settled; nothing built.

53. The chart window is boring (11 December 2026). Screenshot: the editing screen on a new slide of Organization with the window "A
   chart on this slide · Live: drawn by its page from its data, with a view of its own that the slide keeps." open. "Figures from":
   a row of plain cards, each a grey database icon in a pale box with a name (Chargeback, lit; Projects; People; Ops KPIs: Support…;
   Ops KPIs: Projects; Ops KPIs: CHRs; Ops KPIs: Run Sup…; Chargeback c…, cut at the edge, with a scroll bar under the row). "A
   chart of it": cards of unequal look: "A new chart" (a plus), "The three figures" and "Month by month" (a small grey chart glyph
   in an empty box), "Charged back per month", "Compare two months", "Break down by any dimension", "Largest projects", "Largest
   cost centres" (small chart drawings in blue, orange and grey), each with "As it stands on its page"; Cancel and "Place the
   chart". No red mark: the whole window is meant. The owner: "Adding a chart gives this option. This is very, very, very boring,
   not at all matching with the theme. Make this pop-up screen blend well, like the template screen, and the icons like that.
   Everything looks very boring. Make it more interesting. Can the graphs show the real graph from its source? Really want it to
   be very polished, very beautiful, exclusive, and have a premium feel."
   **The owner's choices (11 December 2026):**
   - **Every chart card is the real chart, drawn live** from the source's real figures, small, in the slide's theme colours, as it
     will stand on the slide; cards draw as they scroll into view; a figure or a table shows its real figure or first rows.
   - **The sources are chips on top, like the Templates screen**: a row of chips with an icon and a count ("Chargeback 9",
     "People 7"…) and a search field beside them; all the room below is for the real charts; one's own figures, a file and typed
     figures are a "Your figures" chip and a "Bring figures" button.
   - **A mock first**: one published page shows the new chart window (light and dark) beside the Templates screen for the owner's
     approval before a worker builds it; the same page holds the mocks of observation 51 (the chart icons, the Colours window).
   - **The dashboards' Add-a-KPI window too** ("Dashboards' Add window too"): it gets the same treatment in this round (this is
     the one place where this round touches a dashboard; observation 19a's "dashboards are not touched" gives way here by the
     owner's word).
   The owner, then: "I want to see a mock of this before build. I want 2-3 options." So the mock shows **two or three different
   designs** of the chart window to choose from, not one.
   Status: captured and settled; nothing built. Before building: the mock.

54. A chart on a slide: its source link as an icon, and full chart options (11 December 2026). Screenshot: the editing screen on a
   new slide of Organization with the chart "Charged back per month" chosen (stacked columns Jan to Oct, the legend Internal,
   External, Other under it). **A red box round the band under the legend**, which holds only the pill "↗ From Chargeback" and
   empty room across the chart's whole width. **A second red box round the whole right-hand panel**: Chart (a note; Figures from:
   Chargeback; Form: five icons; Measure: Amount; By: Month; Months: All months; Change it: "In its page"), Tile (Title, Figures
   on the chart, Legend), Appearance (Colour: Brand; Look: Flat / 3D), Size and position, On click. The owner:
   (1) "This below link: when the chart is added from the source, that section is taking a lot of space. Place that from the chart
   back as an icon on the top corner where you are giving the option to change the graph type. Just position it as an icon with
   that slash mark and remove the bottom space. Is that clear for you?"
   (2) "Also, when the chart is added on the right panel chart options, I need full chart options to change anything and
   everything. Like, when a new chart is added in the dashboard, I should be able to change the parameter, dimension, everything.
   When the chart is added into a presentation program [read: into a slide], I need options on the top to change the chart type, measure, all
   that the dashboard gets."
   Today: the pill under a chart leads to its page (and a second pill shows when a click has filtered it); the Chart panel offers
   six forms, one measure, one grouping and a quick choice of months, and sends everything else to "Change it · In its page" (that
   page's own Add window: up to five groupings, a split, filters of its own, calculations, the largest N, targets and colour
   rules, labels, legend and scale, number formats, what-if, say it in words…).
   **The owner's choices (11 December 2026):**
   - **The source link is an arrow icon in the chart's top right corner**, beside the chart-type icon (its name on hover: "From
     Chargeback: open it"); the band under the chart goes. **Everywhere such a chart stands**: on slides, on My dashboard and on
     any page that shows a chart drawn by another page.
   - **A filter put on by a click is a second small icon beside the arrow** (a filter icon with a dot, only while a filter is on; a
     click takes it off); no room is used under the chart.
   - **Every chart option in the right panel, in sections** that open and shut: What it counts (measure, formula, calculation),
     Grouped by (up to five, split, the largest N), Filters of its own, Numbers and dates, Targets and colours, Labels, legend and
     scale, Look; every change shows on the slide at once; "Change it · In its page" goes.
   - **The chart on a slide carries a dashboard tile's small head, while editing and while reading**: the chart-type icon,
     Measure, its other choices and the arrow to its source. In the editing screen a change is kept with the slide; while reading
     or presenting it is for that moment and the slide goes back to its kept view afterwards (as a click on a mark does).
   Status: captured and settled; nothing built.

55. One's own shapes and icons (11 December 2026). No screenshot. The owner: "Next point: for shapes and icons, give the user the
   ability to upload his own shapes and icons."
   Today: icons come only from the one icon picker's built-in set (2,176); shapes only from the gallery's presets; a picture can be
   uploaded, but it is a picture (not recoloured, not a shape). Observation 29 put an "Add icon" button for one's own SVG files on
   the backlog ("Both ways… Backlog, after S16"); this brings it into this round and adds shapes.
   **The owner's choices (11 December 2026):**
   - **SVG, plus PNG as a fixed picture**: an SVG becomes a real icon or shape (its colour, and a line drawing's weight, can be
     changed; sharp at any size); a PNG is accepted but keeps its own colours; every file cleaned as a logo is.
   - **A "Yours" group in each picker**: the icon picker gets "Add icon" and a "Yours" group first in its list; the Shape gallery
     gets "Add shape" and a "Your shapes" row; each can be named, searched and removed. (Still the app's one icon picker.)
   - **An uploaded shape can do everything a built-in shape can**: fill, gradient, border, effects, words inside it, connection
     points, merging and point editing (observations 50 and 52); written to the .pptx file as an editable shape. (A PNG shape is a
     picture: the coordinator's reading.)
   - **Kept in this browser, carried by backups and files, and also built in from Git** ("Also built in from Git"): files the owner
     sends are added to the built-in set for everyone, as with icons and templates.
   Status: captured and settled; nothing built.

56. The right-hand panel's design, other options to see (11 December 2026). No screenshot (the panel is the one in the screenshots
   of observations 46 and 54). The owner: "The right panel design is not very appealing to me. The way all the options are
   presented, it's not bad, but I would like to see two more different options mocked. If there is a better way to show it. The
   icon's position: something is not very appealing. I would like to see other options in mock."
   So: the mock page (observations 51 and 53) also shows the editing screen's right-hand panel as it is today beside **two more
   different designs**, the placing of its icons among what differs; the owner chooses before anything is built.
   **The owner's answers (11 December 2026):** what bothers: **too long, too much scrolling**; **looks like a plain form**; **the
   icons are too small or unclear** (not ticked: the icons sitting far from their labels). The two new designs: **one is "Cards
   with visual pickers"** (each section a soft card; choices shown as small live drawings, a gradient shown as a gradient, a
   border as a line; labels above the control); **the other is the coordinator's to decide** ("One option, I will let you decide.
   Keep user experience in mind."). Both must take in what observations 46, 50 and 54 add to the panel (Arrange in words, the
   full shape format, the full chart options), so the panel does not get longer still.
   Status: captured and settled; nothing built. Before building: the mock (today's panel and two new designs).

57. The mocks, before the build (12 December 2026). The owner, after observation 56: "These are good for now. Let's start with the
   ones you need to give me a mock. I will confirm your mock option, and then you can plan steps on how you are going to execute
   this and what model will be used for what step."
   The mock page is published: https://claude.ai/artifact/DPjK7wENCCMU9P1YBEXmZG (private to the owner; its source is
   `docs/history/mocks/after-d4-mocks.html`). It shows, in Madav's look, light and dark, with charts drawn from the real chargeback
   figures: (1) the window that adds a chart to a slide, three designs (A Gallery, B Pick and preview, C Shelves; observation 53);
   (2) the right-hand panel: today's beside A "Cards with visual pickers" and B "Tabs" (Style, Text, Layout, Actions; the
   coordinator's pick for the second design; observation 56); (3) the Templates screen with the theme dropdown, Blank first, a
   template from a slide file and "Bring a template" (observations 39, 41, 43); (4) chart icons: today's beside Set 1 (one
   colour in three strengths) and Set 2 (blue and clay) (observation 51); (5) the colour window as Madav's own (observation 51).
   **The owner's choices (12 December 2026):** the right-hand panel: **A · Cards with visual pickers**; chart icons: **Set 2**
   (blue and clay); the Templates screen: **confirmed** as drawn; the chart window: **A · Gallery**. The colour window: **confirmed** as drawn
   ("Colour window - confirm").
   Status: every mock chosen; the plan of steps is section 14 of `docs/plan-editor.md`; nothing built.

58. How the round is run (12 December 2026). The owner, shown the plan's table: "Now prepare a detailed plan organizing these into
   different steps. Each step will be executed by a separate session, and I want you to recommend to me what model is required for
   each step. You will act as a coordinator." The detailed plan is section 14 of `docs/plan-editor.md` (how it is run, then each
   step: what it builds, what it removes, its checks, its model and why, its size); a page of it for the owner is published
   (its source `docs/history/mocks/after-d4-plan.html`).
   Then: "Every time a worker session completes, review and merge. just Notify here for me on step completion and what has been
   accomplished in that step. Do not stop until I say 'stop'. Every time a session is completed, archive that session and start a
   new session. Remember, do not just update in memory. I want you to keep a handoff and summary document so that context is well
   managed and hallucination is taken under control."
   So: build-on mode for the whole round (no review points; the coordinator stops only on the owner's "stop", a step that fails,
   a merge that is not clean, or a question only the owner can answer); each finished step is reviewed, merged, its session
   archived, the owner told in the coordinating conversation what the step accomplished, and the next session started; the state
   is kept in the repository after every step: `docs/handoff.md` (where things stand, what is next) and
   `docs/history/round-summary.md` (one entry per step: what was built, its pull request, its preview version, its known limits, the
   decisions taken), never in a session's memory alone.
   And: "Any objects, or most objects, build it as a central ecosystem so that it can be used even in a dashboard or future
   capabilities." (Observation 26 again, for this round: every object and capability, shapes, connectors, fills, effects, text
   styles, merge, the list of things, the panel's cards, the chart gallery, the colour window, the Templates screen, is a central
   component that takes a description and owes nothing to slides or themes, so a dashboard or a later feature can use it as it
   is; each step's report says what is central and what is still tied to slides.)
   **"Yes: start building"** (the owner, 12 December 2026, asked whether this is the go-ahead). The list of Organization pages for
   R8 (simple, special, live figures): "I'll correct it before R8".
   Status: in force; the round has started with R1.

59. The third capability: data (12 December 2026; a brainstorm with a session acting as data advisor, captured at the owner's
   word; **not part of the round R1 to R20; nothing is built until the owner says "start building"**). The owner: "currently it is
   about creating beautiful slides and amazing dashboards. The next two topics I want to cover in this application are: Playing
   and managing with data. A dashboard is about using data and presenting that data as beautiful KPIs. The third capability that I
   want to develop in this application is modifying data. Data validation, data improvisation, data intelligence, data mapping >
   capability to manage, play, and enrich data." And: "I am trying to connect the dots, slides, dashboards, and data. Tomorrow,
   after that, it will be project management, so every new capability that we build is all interconnected, for which data is the
   source."
   Chosen by the owner from selectable prompts:
   a. **How changing data works: "Both, user picks"**: a data set is either *from files* (the original is never changed; every
      clean, map or enrich action is a step of a recipe, a list of values, that replays on a newer file) or *hand-kept* (a table
      typed or pasted and edited directly, with a form to add a row); asked once, when the data set is made.
   b. **For the first build, all four families**: Profile and validate; Clean and shape; Map and master lists; Relationships and
      lineage.
   c. **Existing data: "New data sets first"**: the Data screen works on the user's own files and hand-kept tables; Chargeback,
      People, Projects, CHRs and Run Support stay as they are and join later.
   d. **Where master lists, column meanings and mappings live: "This browser, shaped for an account"**: in the workspace document,
      ready for Madav.ai to store later; nothing through the shared store.
   e. **The assistant: "Rules first, assistant later"**: proposals come from fixed rules; the assistant proposes steps as a card
      to approve only once the recipe's steps exist.
   What was proposed to the owner and not objected to (to be settled with mocks before a plan):
   - **Data is the third kind of document**, beside a presentation and a dashboard: a tile on the home, a screen of its own in the
     editing screen's frame: top line (name, Saved, Undo, Redo, a health score, Done); Steps on the left (a recipe's steps in words,
     each shown, switched off or removed; a hand-kept table's change history); the grid in the middle, each heading with its
     meaning's icon, how full it is and a small distribution, a cell with an issue marked; the cards panel on the right; Issues at
     the foot.
   - **Profile and validate**: per column filled, distinct, smallest, largest, commonest values (a click filters the grid); rules
     as descriptions (Required, Unique, Range, One of a list, Format, Exists in another data set), proposed from the profile; an
     Issues list by rule with Show the rows, Fix all, Ignore, Accept; a newer file is checked as it arrives.
   - **Clean and shape**: Trim, Case, Split, Merge, Fill down, Find and replace, Change kind, Remove duplicates, months across
     into rows, total rows out, a row made the headings; each previewed (how many cells change, before and after).
   - **Map and master lists**: value mapping (the file's values to clean names, near matches proposed by a fixed rule and
     confirmed, remembered for the next file; what is unmapped is an issue); master lists as hand-kept tables shared by every data
     set; column mapping (today's match window) moved here.
   - **Relationships and lineage**: a column has a meaning from a short gallery (Person, Project, Cost centre, Country, Money,
     Date, Organization unit), proposed and confirmed; a model view of data sets joined where columns share a meaning, with how
     many values match; "Used by" on a data set and a column (KPIs, dashboards, slides), said before a column is removed or
     renamed; from a chart, "Where this comes from".
   - **Intelligence by fixed rules, no model**: what changed since the last file, likely duplicates, outliers, suggested links,
     rules and meanings; all as proposals in the Issues list; one accepted becomes a step or a rule.
   - **The hand-kept table**: column types as icons (text, number, money, date, a choice from a master list, a person, a tick, a
     link to a row of another data set), a form made from the columns, a change history, later a board and a calendar view.
   - **The bridge to project management**: a project plan is a hand-kept data set with the meanings Project, Person, Date and
     Status, a board and a timeline view, rules such as "end after start", joined to chargeback on the project's ID.
   - **Proposed order of steps**: the Data screen with grid and profile; the hand-kept table; Clean and shape with the recipe;
     Validate with Issues; Map with master lists; meanings, model view and lineage; intelligence.
   Known limits said to the owner: everything is kept in the browser (a page from a file holds 200,000 rows; shared, governed data
   needs Madav.ai's storage); intelligence without a model is rules; a recipe stays about 25 kinds of step, not a query language.
   f. **Further directions, all four chosen** (the owner: "what more can we do with regard to data management? We are building
      the future"): *data that keeps itself fresh* (a data set pulls from a tool or a shared folder on a schedule, runs its steps
      and rules, and tells only when something is wrong); *one shared business vocabulary* (a metric and a meaning defined once,
      used by every dashboard, slide and later project plan); *ask and act on data* (a question in words answered with the rows
      behind it, an answer made a chart, a slide or an action, a watched metric that opens an action); *trust and control* (who
      may see or change which data set and column, sensitive columns masked in downloads, versions with a way back). Said to the
      owner: the first and the last need Madav.ai's account and storage; reading a free question needs the assistant (a model),
      the counting stays fixed rules.
   **The mock**: `docs/history/mocks/data-screen-mock.html`, published as https://claude.ai/artifact/5Pk3oJ46kMmUh479WfeGTf (slug
   `2391726e-cc5a-4ccc-ac1e-ddebf4c9e66e`): eight screens (Profile, Clean, Issues, Map, Model, Hand-kept; the future: Data hub,
   Vocabulary), each with its open questions "To decide".
   g. **The owner's understanding, confirmed** (12 December 2026): "we have dashboards, and we have slides. Now we are going to
      build data. A user can build data using this data or upload a file and work on that data. Then these data tables and the data
      engine can be used in the dashboard to create KPIs. We are making sure all of these capabilities are connected to each other."
   h. **Business rules** (the owner: "Will this also cover defining complex business rules in this data model?"; chosen: "A rule
      builder: when, then"): rules in words, no code: When conditions over several columns (and linked data sets, totals of a
      group) Then flag an issue, set a value or a category, or leave the row out; named, ordered, tried on the data first, replayed
      on every newer file. Approvals and actions opened by a rule are kept for the project management build.
   **The plan's choices** (the plan is `docs/plan-data.md`, steps DT1 to DT8 with DT3a, DT3b and DT4b; the owner: "prepare a plan
   of steps for the first build"):
   i. **Existing files: "Yes, they become data sets"**: every page from a file is a data set and its dashboard draws on it.
   j. **Bad data: "Mark, never block"**: charts still draw; a tile and a slide's chart carry a mark that leads to the issues.
   k. **Order: "In parallel, now"**: the data build runs beside the round R6 to R20, with care for the files both change (the
      shell, the home). The words "start building" for DT1 are asked for separately.
   Status: captured, mocked and planned; nothing built; on the branch `claude/amazing-noether-xmipr7`, unmerged at the owner's word.

60. A blunt arrowhead, and the adjust handles (12 December 2026, on R6's build). The owner's screenshot marks in red the head of an
   arrow, the bend of an elbow connector between two rectangles and the top edge of a chosen rectangle: "Why is the arrowhead edge not
   sharp? The arrow is supposed to be sharp. Which step are we covering where shapes and lines have that yellow option to tweak the
   shape and the alignment?" Answered: the yellow option is the adjust handle: the connector's bend handle is R9, every form's
   adjust handles R10. The arrowhead: chosen "In R9, with connectors" (it ends in a sharp point; R11 still adds its kinds and sizes).
   Status: the arrowhead and the connector's bend handle built (R9, 12 December 2026); every form's adjust handles planned (R10).

61. The four slide files of observation 40 are test material only (12 December 2026). The owner: "Those files are only for your
   reference to test. No need to include that as part of this repo." Asked how far: chosen "Out of the repository entirely": the
   built-in templates MDS6-Agenda and MDS7 leave "Designed slides", the four files and their pictures leave
   docs/history/observations-files/40/ and gallery/slides/, the checks that read them are rewritten on files the repository's own tools make;
   the way to build in slide files of a company's own stays (its folder empty). The history keeps them; not cleared unless asked.
   Status: built (task T1, 12 December 2026): four files made by tools/make-richdecks.py (tests/templates/Dial, Agenda, Collage,
   Corner) carry what the checks read.

62. Madav brand icons in the one icon picker (12 December 2026). The owner, with a package of five icons (the M, the M with the web
   address, the wordmark, the MADAV.ai wordmark, the tagline; still, looping and on hover; the picker's data format; owned by
   Madav): "Can you add attached icons as part of the icon picker list, as part of the application core... include this in one of
   the upcoming sessions wherever you feel appropriate." Kept in assets/icons/madav-brand-icons/. Status: built (task T1, 12
   December 2026): part of the picker's core data, the five marks lead its grid as its Brand group and "Madav" finds them.

63. Make animations like the Footprint map's on one's own slides (12 December 2026). The owner, of the page with locations (the
   Footprint world map, kept one live piece by R8): "Also page where there is location. I have ed that kind if animation"; then
   "Can add this feature request to backlog to create such animations". So: a way for a user to build that kind of animation on a
   slide of their own (places on a map that appear and move as the map's do), central, not tied to the Footprint page.
   Widened by the owner the same day: "Don't restrict to map, I need such animation capabilities s across slides. Lets brainstorm at
   end": animation capabilities of that kind for anything on any slide, not maps alone.
   Status: backlog; brainstormed with the owner at the end (after S16) before anything is planned; nothing built.

## Observations 64 to 78 (12 December 2026, given while S16 ran; capture only, nothing built)

The owner: "I will keep sharing observations. Do not build anything. Just capture everything." Each is in the owner's words, with what
the red marks of a screenshot show and the choices taken. The mock the owner reviewed (front page arranged, folders, the band, Settings)
is `docs/history/mocks/front-page-mock.html`, published as the private artifact https://claude.ai/artifact/Y6qocEEWopg7tvCXK9hZQx (slug
fbdc17f4-f8de-4a22-8b1b-2457a71bbfed). A follow-up to an observation is written under it as "70 (…)". Where a later choice changes an
earlier one, the later wins (75 removed the left pane; 78 keeps Present on the bar).

64. The app's name and mark in the top bar turn blue under the pointer (12 December 2026). The owner, with a screenshot of the home
    page: "With mouse hover on Madav Studio and logo, it makes the background bluish. Remove that background blue. Just give the
    capability to click on it and bring it back to the main screen." What it is: `.bar-brand:hover{background:var(--acc-weak)}` in
    `templates/shell.css` (round step R1). Wanted: no blue ground under the pointer; a click still leads to the front page (it already
    does). Status: captured; nothing built.
65. The home's New menu is too wide and too big (12 December 2026). The owner, with a screenshot of the menu under New on the home
    page (red box round the whole menu: New dashboard, New presentation, Bring in a presentation, Ask the assistant, each with an icon and
    a line of words under it): "make this window small and compact. its too wide and big". Seen: the menu runs about half the window's
    width, set by the long second line of "Bring in a presentation". Wanted: a small, compact menu. Status: captured; nothing built.
    Chosen (12 December 2026): "Icons and names only": four short lines, an icon and a name each, no second line, a small list about
    240 px wide; the longer words said under the pointer.
    Follow-up (12 December 2026): the owner asked "why do we need bring in presentation here ? its already in templates". The
    difference was explained: Templates > A slide file keeps a file's slides as designed, as a template; Bring in a presentation
    re-lays a file in the theme ("Make it beautiful") or turns its tables into a dashboard, and runs when a file is dropped on the
    home. Chosen: "Keep it as it is" (asked twice, same answer): Bring in a presentation stays on the New menu, one of the four
    compact lines.

66. Rename "Ask the assistant" to "Create with Madav" (12 December 2026). The owner: "Rename Ask the assistant > Create with Madav".
Asked how far it goes; chosen "Everywhere": the home's New menu line reads "Create with Madav", and the assistant is named Madav
wherever the app names it (the top bar icon's name on hover, `#portal-assist`, "Assistant"; the panel's heading and its label;
other words that say "the assistant" such as "Ask the assistant, or say what to make"), with French and Spanish to match. A product
name, never another company's. Status: captured; nothing built.

67. The assistant panel's head and its "switched off" message (12 December 2026). The owner sent a screenshot of the home with
the assistant panel open: a red box round the panel's head (the sparkle icon, "Assistant", "Switched off here") and a green box
round the empty state (the large sparkle icon, "The assistant is switched off here", "At this address Claude answers once the owner
switches it on in Cloudflare. You can still draw a description: paste it below or use New > From a description."). The owner: "i
will give logo for redbox and content for green box". So: the head's icon is replaced by a logo the owner will send (and, by
observation 66, its name is Madav); the empty state's words are replaced by text the owner will send. Noted beside it: that text
still names "New > From a description", which round step R4 took off the New menu (it is now Templates > Bring a template > Paste a
description). Status: waiting for the owner's logo and text; nothing built.

68. The Templates screen's tiles are too big (12 December 2026). The owner sent a screenshot of the Templates screen with a green
box round the first row of tiles (Blank presentation, Blank dashboard, Monthly review, Quarterly business review; four to a row, a
large drawing, the name and two lines of words, the kind and its slides): "tile are very big, make these tile compact". Chosen
"Smaller, 6 to a row": a smaller drawing, the name, one line "Presentation · 7 slides"; the description on hover and in the
template's detail. About twice as many templates in view. Status: captured; nothing built.

69. Bring a template: looks plain, leaves empty room, and its boxes are not in the house theme (12 December 2026). The owner sent two
screenshots of the Templates screen's "Bring a template" view. (1) "A slide file": a red arrow from the "All templates" button up to the
Templates icon in the header, and a red box round the empty strip at the right of the dashed drop zone (the zone stops short of the
window's edge). (2) "Paste a description": red boxes round the empty strip at the right of the preview and the empty room under the
preview (the preview box is shorter than the text field beside it, so the two do not end on one line). The owner: "make it loook better
and supe rprofessional. also all tile should be Madv Huse theme design. why there is deviation". Chosen for the arrow: "Back arrow in the
header": no "All templates" button; a back arrow stands in the Templates icon's place and the head reads "Templates › Bring a template",
freeing a row. Wanted: every box of the view (the drop zone, the text field, the preview) a tile in the Madav house theme's look (its
corners, lines, ground, shadow), as the rest of the app; the view uses the window's whole width with no empty strips; the text field and
the preview stand side by side at one height; premium, polished. Status: captured; nothing built.

70. The front page made the user's to arrange; the band's own pencil; one place for a picture or an icon (12 December 2026). The
owner sent two screenshots of the home: the top bar's pencil marked red and the band marked red (as it is, and in its edit state: Logo,
the name field, the colour circle, Picture, Icon). The owner: "This is a little bit of a big change. The top change icon (pencil):
clicking on that should be the change for the entire front page, reorganizing the tiles, dashboard, everything. For the hero section,
on the top-right corner, give a pencil. With mouse over, the pencil should appear. Click on it, and the change comes into the picture.
Also, it is very difficult for the user to understand that there is an option to upload a logo, picture, and icon in the section. I am
thinking of uploading the Madav logo on the left and the Madav Yum logo on the right as the default, where users can change. The
second observation I made is that when I upload a picture on the right side, it uploads either one of the. Having two boxes for picture
and icon is confusing. Just replace that box with one box because I think it only allows one object to be entered today. Now that can
be a picture or an icon, to avoid confusion."
Answers: the top pencil arranges the front page "however the user wants, except the Search New button. All dashboard presentations:
that line remains fixed. The user cannot remove that": order of tiles (drag), tile size, hide or show tiles, tile words and figures
all ticked; "I need more options. What can be organized on the main page with the change? Also, we need to remove some of these
duplicate options on tiles and folders. We will discuss later... Can you propose options to me in a mock? Currently, it looks very pale
and duplicated, and the way folder creation is not user-friendly. I want to make it a really top-notch, highly professional,
high-premium application. Using the Madhouse theme design, propose a mock to me." Order once arranged: "Mine, with a way back" (new
documents at the end; a "Newest first" control gives the automatic order back). The band's right side by default: "Madav M Logo" (the
M mark). The band's left side by default: "I will give Logo" (waiting for the owner's file). The band gets a pencil at its top right,
shown on hover, which alone makes it editable; its right place becomes one box, "Picture or icon". Status: a mock is to be proposed;
nothing built.

71. The band's logo and picture are fixed once uploaded; let the user size and place them (12 December 2026). The owner sent a
screenshot of the band being edited, with the MADAV wordmark ("built to think with you") on the left and the M on the right, each with
its upload and delete buttons: "Both on the right side and the left side, once the logo or images are uploaded, allow the user to resize
the size and the position where the user can place these. Some logos can be very big, wide, or very small. Give the flexibility to the
user to make it look big or small based on their need. Currently, it's fixed the moment you upload." Wanted: on both places, once a
file or an icon is in, handles to make it larger or smaller (its shape kept) and a way to place it (moved within its place: start,
middle, end, up and down), kept with the band's record. Shown in the mock of observation 70, section 5. Status: captured; nothing built.

72. Every design is the Madav house theme, with no deviation (12 December 2026). On the front page mock (round corners ending in
pills on the buttons, chips, search field and rows of choices), the owner: "Why are you using curved end for tiles as an option? I
clearly said Madhouse theme design. Anything we design on UI has to be Madhouse theme design. I don't want deviations. It has to blend
with the Mother.ai application." So: every mock and every build uses the house theme's own corners (themes/house.json: small 6, box,
tile, pill and button 9 px; no fully round ends), its colours, fonts, lines and shadows; the mock was corrected. Status: a standing rule.

70 (chosen (12 December 2026).) From the mock (https://claude.ai/artifact/Y6qocEEWopg7tvCXK9hZQx), the owner chose "B with the side
panel": arranging in place (grip, S M L Wide, the tile's pencil, the eye) plus a side panel "Your front page" listing the page's blocks
(band, pinned, recently opened, documents) with switches and drag, the density, and the hidden tiles. The other sections of the mock
(what can be arranged, folders in one step, the band's pencil and one Picture or icon place, sizing and placing the logos, observation
71) stand as drawn unless the owner says otherwise; the duplicates (section 6) are to be discussed later.

73. The band designed by the user, within its own space (12 December 2026; widens 71). The owner: "For the logo in the hero section,
do not fix it based on the size of the logo like the current one. You propose it on the screen, then the user should be able to resize
it. Also, can you allow the user to move that logo to the left with the mouse? Some logos may have a lot of space on the left, so they
want to move to the left rather than fixing it at one place. Is it doable? Can you give that flexibility to the user? In other words,
give the user flexibility to design and organize his or her hero section based on their company needs. Current hero design is very
standard and fixed. Let's give the user their own design, but within that section or within that space." Chosen "Its things, placed
freely": while the band's pencil is on, the logo, the name and the picture-or-icon are each dragged anywhere inside the band and sized by
their corners (the logo's and picture's shape kept; the name's text size with it), with guides that line them up (the canvas's one
`snap` rule); the band's height can be dragged too; an uploaded logo is first proposed at a size that fits the band, then the user sizes
it. Nothing else can be added. Kept with the band's record (places and sizes as values), carried by a downloaded file; on a phone the
band keeps the same arrangement scaled. Status: captured; nothing built.

74. The band's ground as a gradient the user sets (12 December 2026). The owner: "In the current picture, I see there is a
possibility of a gradient background color, but when the user is trying to change the color, it only gives a fixed color. The gradient
color is good. How do we achieve that, like you have done: dark blue on the left and lighter blue on the right?" (The band's default
ground is a gradient; its colour circle sets one plain colour only.) Chosen "Full control always": the band's pencil shows the whole
gradient card, the one the editing screen's Fill uses (round step R11): Solid, Linear or Radial (Rectangular and Path where they fit),
the stops on a bar (a click adds one, each its colour through the Colours window with its transparency, its place, Delete removes), the
angle, and presets made from the colour; the default stays today's dark-to-lighter gradient. The words keep turning white or dark by
contrast against the ground (judged on its stops). Kept with the band's record as values; carried by a downloaded file. Status:
captured; nothing built.

75. Fewer icons on the top bar; Sources; folders redesigned (12 December 2026). The owner sent a screenshot of the home with three
icons of the top bar marked red (the assistant's sparkle, `#portal-assist`; the Folders window's lines, `#portal-sections`; Present),
the folder chips row marked red (All 7, Organization 1, Chargeback 1, Ops KPIs (Americas) 1, Projects 1, People 1, + Folders) and
Sources marked green: "There are too many duplicate icons on the top row. Let's remove all of that marked in red. What is the purpose of
those sources? When a user can click on each tile and go inside, why do we need that? I want to understand. On all folders, I am not
comfortable with the way the folders are designed. Your thoughts?" Explained: a tile is a document; a source is the data file behind
one or more dashboards (a newer file, column kinds, links, remove, in one place); every built section is also a folder of itself, so the
chips repeat the tiles. Chosen:
- the three icons "Off the bar, kept elsewhere": the assistant through New > Create with Madav (observation 66); the Folders window's
  work through the new folders (its hidden pages' Put back kept); Present on each presentation's tile and inside a presentation. Nothing
  deleted from the codebase.
- Sources "In the New menu": the button beside New goes; New gains "Your data sources" (the same Sources window); each dashboard keeps
  its own Upload.
- folders "Left sidebar library": a slim left sidebar in the house theme: All, Pinned, Recent, the user's own folders (a colour each,
  made in place), then Archive and Recently deleted at its foot; the build's documents are no folders of themselves; a tile is filed
  by dragging it onto a folder. (This changes section 4 of the front-page mock of observation 70.) Status: captured; nothing built.

75 (folders (12 December 2026).) The owner: "update the mock with the left sidebar folders" (done: the mock shows the library in the
front page and in its section 4); and "User should be able to ad folders, lead folders: organize however efficient it feels to them."
Read as: add folders, folders inside folders, rename, colour, reorder and delete (the documents stay), each as the user likes; shown in
the mock (a folder inside "Finance"; a folder's three dots: New folder inside, Rename, Colour, Delete).
75 (folders, again (12 December 2026).) The owner: "yes, folders inside folders I think the left pane is not ergonomically nice. Remove
the left pane. Give me other options. I don't want to make that screen more compact." So no left pane: the left sidebar library is
dropped. Folders inside folders confirmed. The mock's section 4 now shows four options that keep the page's full width: A a row of
folder cards above the documents with a path heading, B a path with a folder menu (a tree), C folders as tiles among the documents, D a
folders drawer that slides over. Waiting for the owner's choice.
75 (folders, chosen (12 December 2026).) "A · Folder cards row": the user's folders as small cards above the documents (a colour each,
a dashed "New folder" card); a click opens one and the heading becomes a path ("Your documents › Board pack › 2027"); a tile is filed by
dragging it onto a card; folders inside folders, rename, colour, reorder, delete (the documents stay); the build's documents are no
folders of themselves; hidden pages are put back from the folders' place. Status: captured; nothing built.

76. Dark and light, one look everywhere (12 December 2026). The owner sent two screenshots in dark mode: the home (the "New
presentation" tile's slide drawn on a white ground; headings in white, figures in the brand blue) and a presentation's page of slides
(Cover and Closing on navy, Slide 1 on white, the title "New presentation" in the brand blue, "Cover page" white, "New slide" blue):
"When in dark mode, everything should be consistent. Look at some slides: they show a white background. Some of the fonts are in white
color, and some fonts are in brand color. Keep it consistent. When the user clicks on dark mode, everything transitions to dark mode.
When in light mode, everything transitions to light mode." Chosen:
- slides drawn small (tiles, the page of slides, the editing screen's strip) "Follow the mode": in dark mode on a dark ground with light
  words by the rule the show already uses for a dark ground (`reface`, the dark-ground contrast rules), the theme's own colours kept where
  they read; back to light in light mode; a downloaded file and a presentation file keep the theme's own colours.
- text "Names in text, figures in brand": headings, page titles and tile names in the text colour of the face; figures and links ("New
  slide", "Open …") in the brand colour, in both modes.
- the change of mode moves smoothly (a soft transition), never with reduced motion.
Also seen: an empty slide's drawing shows a blurred blue pill in its middle (on its home tile and on the page of slides), likely its
empty "Add a title" place drawn where only the editing screen should draw it: to be found and fixed. Status: captured; nothing built.

77. Settings: compact, organized, in the house theme (12 December 2026). The owner sent a screenshot of the Settings panel with the
whole panel marked red, an empty square beside Text size's A- marked red, the Language row (English, Français, Español as three wide
buttons) and the Front page band row marked red: "The settings section is also too big, has too much information, is unorganized, and
looks unprofessional. Make it better with a premium, professional application. Make sure tiles, objects and sections are aligned with
the Madav house theme design. Each one has a different shape. I don't like it. Why do we have front page band color and app color? Also,
language: make it a dropdown. Font: dropdown. Tile size is different and not aligned with the Madhouse theme. I want everything to be
aligned with the Madhouse theme, and I want this to be compact." Explained: App colour is the whole app's accent; the band's colour is
its own ground (its pencil); the Settings row is the band's on/off, which observation 70 moves into arranging the front page. Chosen
"Compact grouped panel": the same panel from the bar at about half its height, house-theme cards with headings: Appearance (light or
dark, text size, weight, font as a dropdown, app colour), Language (a dropdown), Design themes, Data (back up, restore, bring back the
original), Help; one short hint per group, on hover; every control one shape and height (the house theme's corners); the Front page band
row leaves Settings; the stray empty square beside Text size is a fault to remove. A mock to be shown. Status: captured; nothing built.
77 (review of the mock (12 December 2026).) The owner, on the Settings mock with red marks (the empty room beside Text size, "App
colour", Language's heading repeated on its row, Design themes' head, the room after Data's buttons, Help's group): "Rename app color
with brand: brand color or something. Use a different word, and don't use that two-line language on the first line and again on the
second line. Keep it, as I said, compact and single-line. Same for design themes, help, everything in a single line, with small icons,
and everything has to be right-aligned. Try to keep the right-side icons, dropdowns, or tiles the same width so that it looks
organized. Again, all of those tiles' look and feel have to align with the Madhouse theme. Why are you designing a non-Madhouse theme?
How many times should I tell that?" And: "Remove mode from here. We already have an icon in the page top bar." The mock was redone: one
white house panel, no cards inside; one line per setting (small icon, name, its control on the right), every control one width (220
px), one height (32 px) and the house corners (9 px), right-aligned in one column: Text size, Text weight, Font (dropdown), Brand colour
(renamed from App colour; a dropdown with More colours…), Language (dropdown), Design themes (dropdown with Manage themes…), Backup (Back
up, Restore), Original pages (Bring back), Help (Help, Tour, Install); Reset all at its foot; hints on hover only; no Mode row.
77 (narrower (12 December 2026).) The owner: "This is better, but still, there is space between the left text and the right tiles. Make the width a little even more compact." The panel is now as wide as its names and controls (about 340 px; the names' column 104 px, the controls 184 px).
77 (approved (12 December 2026).) The owner, on the narrower Settings mock: "thats good".

78. Present and Download follow where you are; a presentation's head made compact (12 December 2026). The owner sent a screenshot of a
presentation's page of slides with red marks on the bar's Download icon, the "Your documents" way back, and the page's own Present
button: "Once inside a presentation, remove that duplicate of the Present button. If the user clicks on Present inside the presentation,
tie in the presentation: only offer presenting this particular presentation. When downloading, only offer downloading this
presentation. Only on the home page, when the user clicks on Present or Download, offer everything available in this application,
either for Present or Download. Am I clear in my explanation? Also, on this page, at the top heading, there's too much space used. Make
it look more professional." Asked about observation 75 (Present off the bar); chosen "Keep it on the bar": Present stays in the top bar
everywhere (the assistant and Folders icons still come off). Rules: inside a presentation (its page of slides, a slide of it, its cover
or closing) the bar's Present presents that presentation alone and Download offers that presentation alone (its slides in its order,
no list of the app's other pages); on the home page Present and Download offer everything in the app; the page's own Present button is
removed. The head of a presentation's page is made compact: the way back, the title, "Yours" and the count of slides on one or two
lines, not four (e.g. a back arrow and "Your documents › New presentation" with "1 slide · Yours" beside it), in the house theme.
Status: captured; nothing built.

79. A presentation's own cover and closing: upload as a theme's can; plain house cover and closing (12 December 2026). The owner sent
   two screenshots of a presentation's own cover page and closing page on the editing screen, with red marks round the two blue ovals
   (the arc and its dot on the cover, the arc on the closing) and round the panel's Shapes section (Oval, Oval, Logo box): "What
   happened to the upload option in the cover and closing page? I don't see the option to upload now. Also, in the standard template,
   remove all those oval designs for the cover and closing page. Keep it a plain, simple cover and closing page. Let the user decide
   how they want to design it." Explained: a presentation's own cover and closing (plan step S12d, decision 435 and `DK_FILES`) keep no
   file of their own; the upload switch is a design theme's cover's alone. Chosen:
   - a presentation's own cover and closing take uploads as a theme's do: "An external presentation slide, which becomes a cover page.
     Like we did for [the test company] previously with animations" (the "Design from scratch | Upload a cover" switch: a presentation
     file's first slide as this presentation's cover or closing, its animations played, editable as in steps S7, S8, R5, R6 to R6d), and
     logos and pictures (the "Drop a logo" box, pictures on the page and as its ground), all kept with that presentation alone (written
     into the presentation's own record, never into its theme).
   - the house's own Cover and Closing (Standard, `themes/house.json` "slides") become plain: the ground, the title, the second line,
     the presenter or contact line and an empty logo box (shown as "Drop a logo" only on the editing screen); no ovals. "Also remove
     where they are": the two ovals are taken off every design theme and every presentation's own cover or closing that still holds them
     exactly as the house drew them; anything a user changed stays.
   Status: captured; nothing built.

80. Dividers that size the editing screen's strip and panel (12 December 2026). The owner sent a screenshot of a slide's editing screen
   with red lines on the edge between the left strip of slides and the slide, and on the edge between the slide and the right panel:
   "Like [presentation program], I want a drag option, a divider between the left slides and the center part, and the ability to drag,
   with the left section becoming smaller. Similarly, on the right side, I need the capability for that right part tile to be able to
   drag left to make that width bigger, so that will just scroll the users. Give that flexibility. By default, show what you're
   showing." Chosen: two dividers that are dragged (a thin line that shows its grip under the pointer, by the keys too); today's widths
   stay the default; the widths are remembered on this device (a double click on a divider gives its default back); the left strip
   goes narrower, its drawings smaller, and dragged fully to the left it is put away, a small handle at the edge bringing it back; the
   right panel goes wider up to about half the window (its rows' controls widening with it), never narrower than today's; the slide
   takes the room left. On every editing screen (a theme's pages, a slide, a page of the portal, a presentation's own cover and
   closing). Shown in the mock's section 8 (docs/history/mocks/front-page-mock.html). Status: captured; nothing built.

81. The Properties panel made compact and aligned; the slide's actions on the top line (12 December 2026). The owner sent four
   screenshots of the editing screen's panel (a slide's panel: This slide, Theme, Slide with its Picture drop place, Where it stands and
   the buttons at its foot; a rounded rectangle's panel: Fill, Border, Text in the shape), with red marks on the empty strip down the
   panel's right side (the room kept for the arrow that gives a value back), the empty room after short buttons (My theme, Edit, No
   section, New presentation, the width field), the empty end of the row of colour swatches and of the gradient tiles, the large Picture
   drop place, the sentence "A slide stands in one place: …", the "in" of the four inset fields, the tiles of the Border kinds, and the
   word "Downwar|d" cut over two lines; and a green mark on the foot's Present, Download, Duplicate, Save as a layout, Save as a template,
   Remove: "These are a few screenshots, but it is the same across all options. If you look at the screenshots, your new design is good,
   but it looks very unorganized and unprofessional. There's so much space on the right. The tiles are not aligned. Some tiles are big,
   and tiles are small. There is unnecessary text where it is not required. For example, 'Upload file' can be a simple name and an
   upload icon. Also, in the new look, I think each section consumes a lot of space with a picture and text. We can make it compact and
   try to have the maximum in the same row so that we can reduce the crop. Keep the look that you have designed now, but make it more
   compact with both a preview and text, like you're showing. If there are just tiles, one tile should be right-aligned, especially for
   increasing or decreasing sizes. Give a button to increase and decrease, for example, left, right, top, and bottom. It's only a text
   input option. Keep it consistent, and I would like to see a mock for this. In the right sidebar, I see, again, Present, Download,
   Duplicate, Save as Layout, Save as Template, and Remove. Remove from the sidebar and move them to the top row as icons. With mouse
   over, show the description." Chosen for the actions: "The screen's top line" (beside Undo, Redo, Preview, Done; a name on hover).
   Read as, for every panel of the editing screen: no empty strip on the right (every control ends at the panel's edge; the arrow that
   gives a value back sits inside the row); every control of a row one width, as wide as its column; a row with a single control has it
   right-aligned at that one width; visual pickers kept (a small drawing with its word) but smaller, more to a row (e.g. Fill's kinds,
   Gradient's kinds, Border's kinds each one row); swatches spread across the row; a file row is its name and an upload icon, never a
   drop place; sentences of explanation only on hover; every number field has the same − and + buttons (insets too), its unit shown
   once in the row's name, not in each field; no word cut. Mock: section 9 of docs/history/mocks/front-page-mock.html. Status: captured;
   nothing built.

82. One default colour and "pick your own", everywhere (12 December 2026). The owner, on section 9 of the mock with a red box round the
   Fill card's row of eight colour circles: "This is good. On those color options, remove those multiple options. Just propose the
   default Madav color and then an option for the user to choose his own color. There's no need to give so many options, and it looks
   awesome. This is applicable everywhere. Don't offer so many color options. Default house theme color, and the user can pick whatever
   color he wants." Chosen: wherever a row of preset colours stands beside a colour (the panel's swatches, the format ribbon's colour
   menus, a legend's colours, the band, and every other place), it becomes two: the default colour and "Pick a colour" (the app's one
   Colours window); on a slide the default is the brand colour of the theme the slide wears (Standard: Madav's blue), elsewhere Madav's
   blue; the Colours window itself is kept as it is (its theme colours, Tones and Used lately). The mock's section 9 shows it. Status:
   captured; nothing built.

83. Logos on any slide, and a slide continued from an existing file (12 December 2026). The owner sent two screenshots: a presentation's
   own cover with its logo box chosen (red mark; the panel has Size and position and Arrange, no file) and a slide with the theme's logo
   box chosen ("Part of the theme"; Size and position only): "This was working well before. What happened to the ability to upload a
   logo? Clicking on that logo icon doesn't give me any option to upload. Fix it. Also, for any slide, I should be able to upload an
   existing [presentation program] or HTML slide file and continue from there." Explained: a logo box was given a file only on a theme's
   editing screen (and a presentation's own cover keeps none: observation 79). Answers, in the owner's words:
   - Logos: "User defines a theme. Whatever is in the theme gets copied to the slide, and it is shown. The real logo is shown in the
     presentation while modifying, and the user can change that logo or add new logos when creating new slides or modifying a
     presentation. ... Theme is where the user can default. That gets copied to the presentation. It is shown in the presentation in the
     edit mode, but during modifying a slide or a presentation, the user can overrule the theme's default. He can delete it, he can add a
     new one, and he can change the logo for a slide." Read as: the theme's logos are the default, copied into a presentation and its
     slides and shown (the real logo) while editing; on a slide (and a presentation's cover and closing) a logo box takes a file of its
     own (upload in its panel and by dropping on it), and logos are added, changed or deleted per slide, never changing the theme.
   - A slide file: "Pick which slides": on any slide, "Upload a slide file" shows the file's slides small; one picked replaces this
     slide, several make this the first and the rest follow right after it; each is fully editable (as round step R7's slide file).
   - HTML: "page from this app, and if another user using [Madav] Studio can share slides in HTML format, a user can upload those slides
     into their system and modify that. ... What is not allowed here is uploading any HTML which has no context, but a user can upload
     HTML design, HTML animation, or HTML object, but not an HTML entire website page." Chosen: a slide or presentation downloaded from
     Madav Studio as HTML (also one another user shares) comes back as its slides, fully editable; any other HTML design, animation or
     object is "A live object": placed and sized like a picture, playing its own animation locked inside its box (no reach to the app or
     the internet), its inside not editable (replaced by a newer file), a still picture of its first frame in a presentation file; "A
     fixed rule" refuses an entire website page, said in words: anything loaded from the internet (scripts, styles, pictures, fonts of
     other sites), links to other pages, a site menu, forms, or more than one screen of content.
   Mock: section 10 of docs/history/mocks/front-page-mock.html. Status: captured; nothing built.

84. A table's filters, more formats and spreadsheet tools, and the same table in dashboards (12 December 2026). The owner, with a
   screenshot of a table on a slide and its panel (Table, Style, Typography, Paragraph, Figures, Cells, Rows and columns): "Table format
   is excellent. I see you have given a sort option. Can you also give an option to add filters? If a filter is added, the values
   beneath are part of that filter. Also, an option to clear filters or remove filters from the top line, the same as [spreadsheet
   program]. Don't use the word [spreadsheet program] in the code. What other things can you add more as options to the table? I'm
   unable to recollect. Maybe more format options on the data, and I would like to add this [spreadsheet] or table capability also into
   dashboards. This is a great capability with all features on the right bar. What more can we add for this table capability?"
   Chosen (every option offered was ticked):
   - Filters: a filter button on each heading (the column's values with ticks and a search; by condition for figures: greater than,
     between, top 10; a filtered heading marked); "Clear this filter", and on the table "Clear all filters" and "Remove the filter row";
     a reader or the audience filters live while a slide is read or presented (back to the slide's own state once left); a presentation
     file and the PDF hold the rows the filter shows. No product name in the code.
   - Formats: dates and times (12 Dec 2026, 12/12/2026, Dec 2026, Q4 2026; sorted as dates); short figures (1.2K, 3.4M, 1.1bn), negatives
     red, in brackets or with a minus, a currency per column; rules and icons (a colour when a value is above, below or between figures
     or its text holds words; arrows or dots by value; top or bottom N; duplicates marked); bars and trends in a cell (a small line or bar
     from the row's figures).
   - Tools: formulas (=SUM, AVERAGE, MIN, MAX, COUNT, IF, per cent, cell references A1 and B2:B9, worked out live; backlog 30d); freeze
     the heading row or the first column, hide and show rows and columns, group rows by a column with subtotals that open and shut; lists
     and ticks in cells (a cell that offers a list of allowed values, or a tick), find and replace; download the table as a spreadsheet or
     CSV, and link it to one of the user's data sources so it refreshes with a newer file.
   - A chart from a table: the owner asked "Can a table data be converted to a chart option be added?"; told that "Make it a chart"
     (plan step S14) replaces the table; chosen "Chart beside, kept linked": the table stays, a chart of its figures is placed beside
     it, a change of a figure changes the chart and a filter on the table filters it; the action also among the table's head icons.
   - Dashboards: "The same table everywhere": one central table component; a dashboard tile can be this table with the same panel and
     every option above, and its filters may filter the whole dashboard.
   Status: captured; nothing built.
   84 (follow-up, 12 December 2026). The owner: "When a chart is created out of a table, give the option to hide the table and hide and
   unhide the table section, so that the user may want to show in the presentation only the chart, not the table. Give that
   flexibility." Read as: a table that feeds a linked chart can be hidden and shown again ("Hide the table" / "Show the table" in the
   chart's panel and in the table's own, and the eye in the list of everything on the page, round step R16); a hidden table is not read,
   presented or written to a file, only the chart is; the chart stays linked and keeps following the table's figures and filters; on
   the editing screen the hidden table is reached from the chart's panel or the list to change its figures.
   Mock: section 11 of docs/history/mocks/front-page-mock.html. Status: captured; nothing built.

85. A spreadsheet's table brought in whole, by upload or paste (12 December 2026). The owner: "Is it possible to give a capability
   where a table with all formulas, design, filters, and everything prepared in [spreadsheet program] is uploaded here and/or copied
   and pasted here, and it works with all the details? Is it doable?" Explained: a spreadsheet file (.xlsx) carries its values, number
   formats, fonts, fills, borders, merged cells, widths and heights, formulas (their text and last result), filters, frozen panes,
   hidden rows and columns, lists in cells and colour rules, and all of that can come in; its own charts, pivot tables, macros and links
   to other files come in as their values, said; the clipboard carries the look and the values, not formulas or filters. Chosen:
   - formulas worked out live: "The common set": arithmetic and references, SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, IF, AND, OR, ROUND,
     ABS, SUMIF, COUNTIF, AVERAGEIF, IFERROR, VLOOKUP, XLOOKUP, INDEX and MATCH, TEXT, CONCAT, LEFT, RIGHT, MID, LEN, TODAY, DATE; any
     other keeps the result the file saved, marked "from the file";
   - "Pick sheet and range": the workbook's sheets drawn small; one picked proposes its used table, a range may be dragged; each pick is
     one table on the slide; a formula that points to another sheet keeps its saved result;
   - paste "Say so, offer upload": the values and the look come in, and the app says "Formulas and filters come with the file: upload it
     to keep them."
   With observation 84's table (filters, formats, tools; the same table in dashboards). Mock: section 12 of
   docs/history/mocks/front-page-mock.html. Status: captured; nothing built.

86. "Add a chart" on a slide: no source chosen for the user, and a new chart whose figures can come from any source (12 December 2026).
   The owner sent two screenshots: the slide's "Add a chart" window (the chips Chargeback 8, Projects 10, People 12, Ops KPIs: Support
   team 5, Ops KPIs: Projects 6, Ops KPIs: CHRs 5, Ops KPIs: Run Support 6, + Bring figures; Chargeback lit; a red box round the card "A
   new chart · Any measure, any grouping, in its page's own window") and the "Add a KPI" window that card opened (Measure, Divided by,
   Formula, Grouped by Month, Add a dimension): "When I selected 'Add a Chart New' and then when I go inside, how did the system choose
   'Chargeback'? There could be many available dashboards. Also, on the right side, I don't have an option to choose my own dimensions.
   What is the logic that it has to go to a chargeback dashboard? Why not something else? The objective of adding a new dashboard is
   giving the user flexibility to add anything and everything from the available options or create it on the slide itself. Share with
   me your understanding. Let's brainstorm a bit." Explained: the window lights the first chip of its list (Chargeback) by itself, and
   "A new chart" opens that source's own Add window, which knows only that source's measures and dimensions; another source means closing
   it and starting again from another chip. Chosen:
   - "None until you pick": no chip is lit when the window opens; "A new chart" stands first and opens the builder with "Figures from"
     empty as its first question; the other cards of a source show once a source is picked.
   - "One source, switchable": the new chart's builder starts with "Figures from" (every dashboard and block, the user's data sets, and
     Type or paste); switching it keeps the form, title and look, and drops (and names) the measures, dimensions and filters the new
     source does not have; up to five dimensions of that source, as in the engine's Add window.
   - typing or pasting figures stays behind the dashed "Bring figures" chip ("Keep it under Bring figures").
   Mock: section 13 of docs/history/mocks/front-page-mock.html. Status: captured; nothing built.

87. The Add a KPI window's options pane, as the slide's panel; a divider between the chart side and the options (12 December 2026).
   The owner sent three screenshots of the "Add a KPI" window (opened from a slide: "Add to the slide"): its right pane (Define filters;
   What it counts: Measure, Divided by, Formula, Its own name, Its own unit, Named measure, Calculation; Grouped by: Month, Add a
   dimension, Split into colours by, The parts stand, Largest only) marked red whole, and its lower cards (Numbers, dates and text:
   Figures as, Decimals, Months as, Text stands, Figures stand, Show figures as, Highlight; Labels, legend and scale: Figures on the chart,
   Legend, Gridlines, Scale; Targets, colours and trend; Size and look): "Even for the charts picker organize the right panel like we
   agreed for the right panel in slides. It looks left-aligned and unorganized. Each tile has a different width and size, and it looks
   unprofessional. Make it right-aligned and make it look consistent across the application. I don't want to have each object
   representing its own way, but I like the compact approach in this view where everything is in one line. Also, add a divider between
   the right panel and the left section where the user can drag section. If the user is dragging to the left, make the graph below and the
   multiple graph option on the top smaller. Keep it very dynamic."
   Read as, for the Add a KPI window wherever it opens (a slide, a dashboard, My dashboard, docked in the studio): its options are laid
   out as observation 81's panel: one line per option (its name left, its control right), every control of a row one width and ending
   at the pane's edge, right-aligned, the same height and the house theme's corners; rows of choices one width each; no empty strip;
   the compact one-line rows kept. A divider between the left side (the gallery of charts on top and the chart under it) and the options
   pane, dragged as observation 80's (remembered on this device, a double click gives the default back): dragged left, the options pane
   widens and the gallery's cards and the chart below shrink with it, live. Also seen: in "Highlight" the words "Running" and "None"
   stand over one another (a cut row) — a fault to fix. Mock: section 14 of docs/history/mocks/front-page-mock.html. Status: captured;
   nothing built.

88. A step's own colour, numbers or letters, and the chip's font (12 December 2026). The owner sent a screenshot of a slide's step strip
   chosen (Step 1, Step 2, Step 3 chips; the panel's Steps card with "No name yet" fields), with red marks round the first chip's numbered
   circle and round the empty room before each step's name field: "When we add a step against each step number, can you give a color
   picker for that circle? The user will have flexibility to pick different colors if needed. By default, always give the theme color.
   If no theme is selected, then band theme color. Also, users should be able to change either numerical or alphabetical, the text
   inside, and its font. What do you think? Is it overcomplicated?" Answered: not overcomplicated if it stays in the strip's panel.
   Chosen: each step's row of the Steps card gets its colour circle in that empty room (the default and Pick a colour, observation 82:
   the slide's theme colour, Madav's own colour where the slide wears no theme), "Circle and its glow": the step's colour paints its
   numbered circle and the glow round the things in that step when it is shown (and the line leading to it); numbering "1 2 3 and A B C
   only", one choice for the whole strip as tiles; the circle's text font and size in the strip's own Typography card. Kept with the
   strip as values (in a presentation file the circle takes the colour; the glow is the screen's). Mock: section 15 of
   docs/history/mocks/front-page-mock.html. Status: captured; nothing built.

89. A front page tile's contents chosen by the user: blocks added from a picker (12 December 2026). The owner sent a screenshot of the
   front page's tiles (Ops KPIs (Americas), Chargeback, Projects, People; Know your organization) with red boxes round each part of a
   tile: the lit figure and its words, the row of small figures, the chart, the organization's strip of figures and the leadership photos:
   "I want to give the user flexibility on what tiles or KPIs the user wants to show on the tile for both the dashboard and presentations.
   I want a unified logic where the user can define it. Where there's a plus button, you can click and add one of the KPIs and the graphs
   that the user likes to see, or the user may not want to see anything. It should be customizable by the user. What do you think? Is it
   doable? If it's doable, when a user is trying to add, you need to design it such that the user is given options to select and add
   rather than creating it. I will let you propose, but I really want you to think and propose. This is something that makes this front
   page really awesome, so let's give the user the best user experience."
   Proposed and taken: one model for every tile (dashboards and presentations): its heading and question, then a stack of blocks the user
   chooses (none at all is allowed: the name and its Open line alone). A + at the foot of the stack opens a picker in the gallery's style
   (the chooser, as Add a chart) of real things drawn live: a figure (large), a row of small figures (ticked), a chart the dashboard
   already has, and for a presentation its slides as a small carousel, the people strip, the strip of figures; one click adds, nothing is
   built or configured. Each block is dragged to another order, removed by its cross, and sized one line or full. Chosen:
   - "Its own first, then any": the picker opens on the document's own figures and charts; "From another dashboard" brings any other
     dashboard's KPI or chart onto this tile.
   - "Arranging mode only": the + and the blocks' handles show only while the top pencil is on (observation 70's arranging mode).
   - "Today's set, now editable": every tile starts with the blocks it shows now; "As it was" gives them back.
   - "Always live": a block follows its source's latest data and saved filters, as the front page does today.
   Kept with the front page's arrangement (values: each tile's blocks, their sources by key, order and size); carried by a downloaded
   file; a block whose source is gone says so in its place. Status: captured; nothing built.
   89 (follow-up, 12 December 2026). The owner: "Do not restrict it to 4 tiles, 1 graph, or 1 big number. Allow the user to define it
   because the user now has the capability to decide the width of a tile. The user may want to have 1 dashboard with big. Based on the
   space available, the user should be able to add more tiles. Give that complete flexibility to the user to decide how many tiles, how
   many graphs, and how many big numbers the user wants to add." So no fixed count anywhere: a tile holds as many blocks as the user adds
   (big figures, rows of small figures, charts, in any mix and order; no "one chart, one big number, four small figures" rule); blocks
   lay themselves out in the room the tile has (a wide tile puts blocks side by side, a narrow one stacks them), so a tile made wide (one
   dashboard large across the page) takes more; the front page holds as many tiles as the user arranges (observation 70's sizes S, M, L,
   Wide). A block's own size (one line, half, full) is the user's. Mock: section 16 of docs/history/mocks/front-page-mock.html.
   70 (the band's left logo, 12 December 2026). The owner sent the logo for the band's left side: the MADAV wordmark over "built to
   think with you", in Madav's blue on a clear ground: "This is for the left-side logo for the hero section." Kept as
   `assets/app/band-logo.webp` (the file as sent, 2000 by 470 pixels). The same mark stands in the brand package as a drawing,
   `assets/icons/madav-brand-icons/static/madav-tagline.svg`, sharp at any size: N10 uses the drawing as the band's default left logo
   and keeps the file beside it; the user may replace it, size and place it (observations 71, 73).
   70 (the band's right logo, 12 December 2026). The owner sent the right-side logo as a file (M2.zip holding M2.png, 528 by 414
   pixels, a clear ground): the M of Madav in its blue, with its folded shading: "This is for the right-side logo for the hero section."
   Kept as `assets/app/band-mark.png`; N10 uses it as the band's default right-side picture (in the one Picture or icon place), which
   the user may replace, size and place.

90. One application, not two: dashboards and slides feel the same (12 December 2026; a standing rule). The owner, starting the
   dashboard observations: "First, I want a seamless feel and integration between the dashboard and slides. I don't want the user to
   feel two different objects inside the same application. This is the fundamental ask. Wherever you see that yourself, highlight it,
   and when you're designing, always keep this as discipline." So, for every design and build from now on: a dashboard and a slide
   share one way of choosing, moving, sizing, formatting, adding and undoing, one right-hand panel, one chart window, one table and
   one set of controls; where the two still differ, the difference is said to the owner and proposed away. The differences seen so far
   are listed with observation 91 (the owner's choices on them).

91. Dashboards and slides made one: the differences, and the studio frame replaced by the one editing screen (12 December 2026).
   Told the differences seen (two editors; two chart windows; ribbon against panel cards; 12 columns against inches; two tile menus;
   two tables; dashboard-only top-bar tools; themes for slides only; two Undo histories), the owner ticked every one to become one:
   one editor and panel, one chart window, one formatting model, one tile and its controls, one way of placing (free with smart guides
   and same-size snapping on dashboards too, "Snap to columns" kept as a choice), one table (as N15e), themes for dashboards (a design
   theme a dashboard may wear, the house theme by default), the same top-bar tools on both. Then, with a screenshot of a dashboard in the
   studio frame (red boxes round the Add row with the format ribbon under it, round the strip of hand tools at the page's left, and a
   small red square over the top bar's icons): "Look at this: duplicate options, poor user experience. Let's remove all of this and
   design something that is consistent in slides and dashboards when the object is of similar nature." Chosen:
   - "Pencil opens the editing screen": a dashboard reads cleanly (filters and clicks work) and the top pencil opens it in the same
     editing screen as a slide (insert bar: Figure, Chart, Table, Text, Picture, Link…; the same Properties panel cards; Copy the look;
     the list of everything; one Undo); Done returns to reading.
   - "Deleted, after moving": every capability of the studio frame (adding, a source's column dragged onto the page, formatting, Undo,
     the documents and sources column) first moves into the one editing screen; then the studio frame's code, styles, words, settings
     and checks are deleted from the codebase; nothing left half removed.
   - the small red square: "Too many top-bar icons": a page's own tools on the top bar (attention, compare, saved views, rows or canvas,
     the studio's fold and the rest) are cut down and made the same as on slides (to be asked in detail).
   - "After N16, its own round": section 15 is finished first; this is section 16, planned and mocked with the owner first.
   Status: captured; nothing built.
   91 (the top bar, 12 December 2026). Asked which icons stay on the top bar, the same on a dashboard and a slide: kept: the pencil,
   Present, Download, Saved views (with their count), Needs attention, Upload (a page's own data file), and at the right end Theme and
   Settings ("Keep both"). The rest "Into the editing screen": Add (+) is the insert bar's Chart, Rows or canvas a choice in the
   dashboard's panel; Compare, Actions and decisions and Full screen under one "More" (three dots) at the bar's end. Nothing deleted.

92. The studio's left column replaced: a dashboard's own tabs, its columns inside Add a chart (12 December 2026). The owner sent a
   screenshot of Chargeback in the studio frame with a red box round the left column (Your documents: Chargeback, Ops KPIs (Americas),
   Organization, Projects, People, My dashboard; Sources: Chargeback lines, Tickets file, People roster, Project plan, List of CHRs with
   its columns Month, Region, Domain…): "The entire left bar is confusing. It's not user-friendly. It's very confusing. What is the
   purpose of it? If I'm inside a chargeback screening, why am I seeing so many other objects? Let's redesign this. This is really
   horrible. Let's make it easy for the user to pick and choose, rather than confusing the user." Explained: it lists every document (to
   jump) and every source with its columns (to drag one onto the page as a chart); it goes with the studio frame (observation 91).
   Chosen, for section 16:
   - "Its own tabs, like a slide strip": a dashboard's editing screen has on its left the dashboard's own tabs (Main and any added),
     drawn small, as a presentation's editing screen has its slides: a click switches, drag to reorder, add, rename; nothing of other
     documents; the strip narrowed or put away by its divider (observation 80).
   - "Inside Add a chart": the drag of a source's column becomes the chart picker's "One of its columns": this dashboard's own columns,
     each drawn as the chart it makes, picked and placed; another source only by switching "Figures from" (observation 86).
   - "Home and the trail only": another document is reached by the home or the trail (Your documents › Chargeback), as from a slide.
   Mock (observations 90 to 92): section 17 of docs/history/mocks/front-page-mock.html. Status: captured; nothing built.

93. Bring your figures redesigned: the whole width for the columns, nothing left out by itself, every grouping a filter, a charts step
   (12 December 2026). The owner sent two screenshots of the "Bring your figures" window with a chargeback workbook read (7,298 rows,
   Month, 2 figures, 13 groupings): a red box round its left part under the file (the sentence on titles and totals, "Built at once: 9
   tiles", the map of tiles, the line on the browser's storage) and a red box round the Filter column (COE, Manager, Global functions
   switched off; Finance controller "Left out · the same on every row"): "When I try to create a dashboard using upload functionality, I
   need some changes. First, let's change the design of this page. Remove the left side marked in red. It's unnecessary, and it's
   consuming space. Let us optimally and best utilize the entire space, making it professionally top-notch. Second, when I upload an
   [spreadsheet program], why are not all headers part of that list, and why is some of the filter switched off? If an [spreadsheet program] is uploaded, or an HTML or
   whatever document with table data is uploaded, I don't want logic to ignore any rows or columns. I want you to review and give me
   your observations. I want to see a mock of how we are presenting this, and let's make it user-friendly on the page. When a user uploads
   a file and filters are all issued, before making a dashboard, do you think we should give the user what charts they want to have in
   the dashboard, or will it be overcomplicated? I will let you guide." Explained: the reader leaves out a column empty or the same on
   every row, and rows that are a title, a total, a sub-total or a grand total, or have no month; the first six groupings are filters.
   Chosen:
   - the window uses its whole width: the left part (its sentences, the map of tiles, the storage line) goes; what was read stands as a
     row of figures in its head, the columns as one full-width list (each column, its few values, its kind as icons, its filter switch);
   - "All listed and kept": every column of the file is listed and kept; one with a single value says "same on every row" and is kept
     as a grouping; the user may still set any column to "Left out";
   - "Shown, not counted": rows that are a title, a total or a sub-total are listed ("3 total rows, 1 title row: not counted, so
     figures aren't doubled") with a switch to count them; nothing is left out without being said;
   - "All on": every grouping starts as a filter;
   - "Yes, pick from the proposals": a second step, "Charts", shows the proposed charts drawn live from the file, each ticked; untick,
     add from the gallery, reorder by a drag; then "Make the dashboard". (Changes the reader's rules in `anyRead`, `templates/ingest.js`,
     and the window `brOpen` in `shell.js`; no Python twin.) Mock: section 18 of docs/history/mocks/front-page-mock.html. Status: captured;
     nothing built.

94. A dashboard's insert bar: the slide's bar, with fewer objects, Steps and Ask Madav (12 December 2026). The owner, on the mock's
   section 17 with a red box round the dashboard's insert bar (Figure, Chart, Table, Text, Picture, Link, Icon as plain buttons): "Let's
   make sure this section format is the same and the design format is the same as we have in slides. Let's discuss the objects and the
   option in this. Do we really need all of it for the dashboard? I would like to add the assistant option here, coming soon, as well."
   Proposed: the slide's own bar (the same chips, icon over its word, the same order and look); Figure folded into Chart (Big figure is
   a form of a chart), Link into Text (a seed of Text, as on slides). Chosen for a dashboard's bar: Chart, Table, Text, Steps, and the
   chip "Ask Madav" with its "Soon" badge as on slides (it says it is coming; later it opens Create with Madav for that dashboard);
   not Picture, Icon or Shape. On Steps: "I like bringing the steps concept into the dashboard. That way, a user can build a dashboard
   like a storyline. Give the option to add a step and then choose different dashboards based on the step. It's a nice-to-have
   capability."; asked what a step does, chosen "Each step lights its tiles": tiles are put into Step 1, 2, 3 and walking the steps
   lights that step's tiles and dims or hides the rest, as on a slide (the canvas's one `step` rule). For section 16. (Picture and Icon
   left the dashboard's bar: a dashboard that holds one keeps it and it is still changed and removed; nothing kept is lost.)
   Mock: section 17 of docs/history/mocks/front-page-mock.html (its insert bar). Status: captured; nothing built.

95. Ideas asked for: dashboards and slides told as stories (12 December 2026; proposals, none chosen yet). The owner: "What more can be
   done with regard to dashboards? Come up with ideas and proposals. What more can we do? What more can be added? What more can be given
   to the user so that the dashboard and slides together bring creativity, innovation, and storytelling into reality?" Sixteen ideas were
   proposed in four groups; asked which to capture, the owner ticked all and said of each group: "Can you show me all of this in a mock
   so that I can visualize and then pick and choose if I need it or not? I'm unable to visualize everything now." The mock is
   `docs/history/mocks/story-ideas-mock.html` (published privately: https://claude.ai/artifact/AKBan1GRgwNx3eAenZdFnM), each idea a small picture,
   several answering a click:
   From dashboard to story: A Tell it as a story (a dashboard made a presentation by fixed rules); B Live figures in sentences; C Record
   a walkthrough (clicks recorded as steps); D Steps that change the view (a saved view or month per step, the charts animating).
   Charts that explain themselves: E Callouts on data points; F Play through time; G Then and now (a slider between two periods); H
   Spotlight while presenting (a tile enlarged, the rest dimmed).
   Visuals driven by data: I Data-driven shapes and icons (traffic lights, progress rings, pictograms, arrows); J Infographic blocks; K
   Animated maps and flows (observation 63); L A mini-dashboard on a slide (charts with one shared filter chip).
   Rhythm and sharing: M The month in five slides (the same story rebuilt each month); N Chapters (a slide opens its dashboard at that
   view and back); O Review mode (comments pinned, replied, resolved); P Story templates (filled from a dashboard chosen).
   Every one by fixed rules, no model in the loop, live data, one experience on dashboards and slides (observation 90).
   The owner, on the mock (13 December 2026): "keep all of them, add to the plan". All sixteen are planned as section 17 of
   docs/plan-editor.md (steps Y1 to Y16, S19), after section 16. Asked where the user finds them, the owner chose "Yes, in place":
   each where the user already works (the insert bar, the chosen thing's panel, the top line, while presenting, the Templates screen),
   no separate features menu; the placements are listed in section 17. Status: planned; nothing built.

96. How the rounds are coordinated: one after another, a fresh coordinator a section, documents not memory (13 December 2026; a
   standing rule). The owner: "I think I prefer doing it sequentially rather than in parallel. We will finish 15, then we will go to
   16, then we will go to 17. Does it make sense? For each of these steps, can you clearly define what model will be used?" (the models
   are in each step's row of the plan: Opus unless it says Fable). Then: "Once the new coordinator finishes 15, the coordinator will hand
   it over to the new coordinator for 16. Once 16 is done, that coordinator will hand it over to the new coordinator for 17. Let's not
   have one coordinator doing everything, and the hallucination begins. Put clear guidelines: all coordinators will not just use their
   memory, but they will maintain a document where they detail and capture everything for the worker sessions." Chosen "Hand over
   automatically": at its section's end a coordinator writes its handover, starts a fresh coordinator for the next section, tells the
   owner and stops. The rules are section 18 of docs/plan-editor.md (a brief file per step written before its worker starts,
   `docs/briefs/<step>.md`; the round summary and the handoff after every merge; a handover file per section; a fact in no file is
   unknown).
   96 (models, 13 December 2026). The coordinator had moved N3 and N15f from Opus to Fable in the plan ("models by complexity"); asked,
   the owner chose "Yes, keep Fable for both". The models of section 15 as they stand in the plan: Fable for N3, N13, N15c and N15f, Opus
   for every other step. A model is changed only on the owner's word (plan section 18, rule 4).

## Observation 97: living slides, animation without a model (13 December 2026; brainstorm, nothing decided, nothing built)

97. The owner, going back to the open topic of animations (observation 63, plan step Y11): "HTML allows us to think exceptionally
   creatively and build anything and everything. Animate. Now, I know this works great with an assistant or model. You define the
   requirement, and the model can build it. I am trying to accommodate maximum capabilities without models' need... How can we design
   an ecosystem in this application where, based on a certain prompt or maybe preset rules, all these animations can be included in
   slides? We had this on the location mix, where the user drags the mouse, and the font and the maps change, but I don't want to
   restrict it to that particular example. That's an example. Things like that, I should be able to bring that life and live capability
   into slides. Now, let us brainstorm: how do we do this?"
   **Proposed in the brainstorm (for the owner to choose from; none chosen yet):**
   - **The principle**: an animation is values, never code: *a driver* (what makes it move) x *a follower* (what moves) x *a mapping*
     (how one becomes the other). The location mix is one case: the pointer's place (driver) picks a month (mapping) and the map's
     dots and the figure's size follow. One engine under steps (S14b), triggers (S14c) and the story steps Y5, Y6, Y8, Y9, Y11.
   - **Drivers**: time (as the slide comes in, in a loop, Play), a click or a step (built), the pointer (over a thing, its place across
     a thing, a drag), a controller placed on the slide (a slider, a dial, chips, a play bar), data (a value changes, a filter).
   - **Followers**: any property of any thing (place, size, turn, opacity, colour, fill level, text size, a figure counting, a line
     drawing itself, a path travelled), a chart's own view (month, filter, lit member), and a thing's whole look ("states").
   - **Five ways in, none needing a model**: (A) a gallery of living blocks filled from data (a map that scrubs through months,
     racing bars, counting figures, flows with moving dots, a timeline that plays, before and after, a gauge that fills); (B) recipes,
     "When ... then ..." built from menus (On click grown into On hover, On drag, While playing, When a value changes); (C) states and
     morph: the user designs two or more looks of the same things and the app moves between them; (D) a controller thing that other
     things follow; (E) a phrase box read by fixed rules ("racing bars of cost by CoE by month" picks a block and fills its slots).
     And the way out for anything else: (F) an HTML object brought in (observation 83), and the assistant's description, which would
     fill the same values when a model answers.
   - **Said honestly**: without a model the reach is the vocabulary times its combinations, not "anything"; a presentation file takes
     the nearest twin or the finished state; a downloaded HTML file and presenting play everything.
   **The owner's answers (13 December 2026)**: ways in: "All five" (living blocks, recipes, states and a controller, the phrase box;
   every one ticked); next: "Mock it"; when it is built: "Decide after the mock" (open).
   **The mock**: `docs/history/mocks/living-slides-mock.html`, published at https://claude.ai/artifact/3Ws9Lpzbkad7a4wVJLKrCS (slug
   `145dbfb6-9bcf-4919-934c-3c108965b01b`, version `1797121291-f46b`). Seven sections, all working: 1 the idea (driver, mapping,
   follower); 2 one controller, many followers (a slider, the pointer across the slide or time drive a map's dots, a figure, a month
   and columns); 3 looks the app moves between (three looks, scrub, Soft, Spring, Steady); 4 recipes (four drivers by six effects);
   5 six living blocks (racing bars, flow, counting figures and a gauge, before and after, a timeline that plays, a map that
   breathes); 6 the phrase box read by fixed rules (says what it understood and what it did not); 7 a thing's Motion card and what
   plays where. Not yet in the plan: placement waits for the owner's word after the mock.
   **Placement and blocks (the owner, 13 December 2026)**: built "Inside section 17", first in that round; the first set of living
   blocks is the mock's six and all three further families ticked: process and cycle, org and tree, pictograms and progress. In the
   plan as steps L1 to L6 of section 17 (models confirmed by the owner, "As proposed": Fable for L1, L3 and L4, Opus for L2, L5 and L6).
   **Kept simple (the owner, 13 December 2026, a rule for every living slides step)**: "Make sure the user experience is friendly and
   easy to bring this animation into life in slides. Don't make it overly complicated. Don't add more unnecessary screens." So: no new
   screen and no new window for motion. Living blocks and controllers are chips of the insert bar that exists; a block's figures are
   chosen in the chart's own chooser; Motion is one card of the Properties panel that exists, shut until wanted, with one line per
   choice; Looks stand beside Steps on the slide; the phrase box is one field inside the living blocks' gallery. A thing comes alive
   in one or two clicks from a preset, and the finer values are there only for whoever opens the card.

## Observation 98: a dashboard downloaded as HTML does not look or act like the dashboard (13 December 2026; reviewed, nothing built)

98. The owner, with two screenshots (Chargeback in the app, red marks round each tile's icons at its top right: Measure as three
   icons, the chart icon, the three dots; and the same page downloaded as `madav-chargeback.html`, red marks round each tile's head,
   where Measure, Split by and Chart stand as rows of words under the title, and round the empty top right corner of a tile): "The
   downloaded HTML does not respect the format of the application. It downloads in an unorganized way. Also, the capabilities, like
   changing the graph and other things, are left out. Can you review and provide your observations before we decide what to fix?
   Also, giving these capabilities in the HTML, does it allow anyone to reverse engineer our application's capability? I don't think
   so, right? HTML is just data and graphs and numbers. It does not have a Python program or whatever."
   **Reviewed (the cause)**: a page's file is drawn by a small viewer written apart from the app (`templates/viewer.js`), which kept
   the tile's head of before 4 December and was never brought to the app's (piece 2: every icon on the title's row). What differs:
   (1) Measure is three buttons with words on a line under the title, not three icons at the top right; (2) the form of a chart is
   "Columns, Line, Area" in words on one tile only, and no tile has the chart icon with every form, though the viewer can already
   draw about thirty forms; (3) Split by, From, To, By share that line with them, so a tile's head is two or three lines high and the
   charts start lower; (4) no three dots (nothing: not even the figures as a spreadsheet or the tile as a picture); (5) the file's
   bar has no Madav mark, no light or dark switch, and its "Download a copy" button has round ends (not the house theme, observation
   72); (6) no count of lines beside "Showing everything". Left out on purpose and unchanged: arranging, adding a KPI, saved views,
   upload (the owner's rule: only at the web address and in the app).
   **On reverse engineering (said to the owner)**: no Python and nothing of the build ever reaches a file. But a file that answers a
   click does carry a program, in JavaScript: the viewer. It can only filter, add up and draw; the app's engine, readers, joins,
   editor and themes are not in it. Giving it the chart icon adds how charts are drawn, which is common knowledge. The larger thing a
   file gives away is its data: every line the filters let through (38,664 here).
   **The owner's choices (13 December 2026)**: fix "All four" (the same tile head, the chart icon with every form, three dots for a
   file, the bar in the house look; every one ticked); the lines in a file: "Keep as it is"; which files: "Every dashboard file". In
   the plan as step U11 of section 16, after D5; model: "Opus" (the owner).
   **A band on top of the file (the owner, the same day)**: "Also, any dashboard downloaded should have a hero section (main page hero
   section) on the top. Any dashboard downloaded as HTML gets a hero section on the top of that downloaded file... Include this also
   as part of the previous topics fix." Asked, the owner chose: what it shows: "Band with the dashboard's name" (the band's logos,
   colour and picture, its text the dashboard's name); with the band off in Settings: "No band then"; which downloads: "HTML and PDF"
   (the interactive file, the information-only file and the PDF report of a dashboard; not a presentation file). Part of step U11.

## Observation 99: a sheet to work on one's data, as in a spreadsheet (13 December 2026; brainstorm, nothing decided, nothing built)

99. The owner ("just the thought process running in the mind. Advise me, correct me, and recommend"): "Now that we have table
   capabilities that we added in the slide, in the dashboard, let me create a new dashboard and add a table. This dashboard is just
   tables. I am thinking this content-to-table can be usable: the user will type, or the user may upload a [spreadsheet] document. We
   should be able to see that as [a spreadsheet] file and allow the user to: modify, change the data, add data, delete data, clean
   data, work with this [spreadsheet] in the [spreadsheet] view, in the table view. The user should feel the screen as [spreadsheet]
   cells and be able to save that and then create charts out of that. What are your thoughts on that? Let's brainstorm. Challenge me
   if it is really stupid or overly complicated."
   **Advised in the brainstorm (for the owner to choose from; none chosen yet):**
   - **Good idea, one correction**: it is not a dashboard made of tables. A table on a slide or a dashboard is for showing (60 rows by
     12 columns, dressed); what the owner describes is working on the data itself (a source: up to 200,000 rows). So it should be
     **the data sheet of a source**: every source (typed, pasted, uploaded) opens as a grid; what is changed there is the source, and
     every chart, table and dashboard drawn from it follows. One place for data, never two copies.
   - **What it would do**: cells typed and pasted, rows and columns added, removed and moved, sort, filter, find and replace, Undo;
     a column's kind in its heading (month, grouping, figure added up or averaged, left out: Bring your figures' own); **cleaning as
     fixed rules** (trim spaces, remove duplicates, fill empty cells, split or join a column, fix dates and figures written oddly,
     put values together under one name); columns worked out (the calculated columns and the common formula set of observation 85);
     "Make a chart" from the columns chosen; saved as it is changed.
   - **The hard question, raised**: what happens to the changes when a newer file replaces the data. Proposed: cleaning and worked-out
     columns are kept as a list of steps and applied again to the newer file by themselves (no one decides anything each month, the
     app's one principle); cells changed by hand are said to be this file's own and listed before a newer file replaces them.
   - **Where it must stop (so it is not a rebuild of a spreadsheet program)**: no formula in any cell referring to any cell, no
     macros, no cell-by-cell dressing, no pivot inside the sheet (the dashboard is the pivot), one table a sheet. Madav's own look
     (observation 51). No new screen (observation 97's rule): the Data tab of a dashboard from a file, also opened from Your data sources.
   **The owner's answers (13 December 2026)**: its shape: "Yes, a data sheet" (of a source; one place for the data, every chart
   follows); a newer file: "Steps reapplied" (cleaning and worked-out columns run again by themselves; cells changed by hand are
   listed before they are replaced); formulas: "Whole columns only"; next: "Mock it".
   **Friendly, not a screen of cells (the owner, while the mock was made)**: "I want this to be super intuitive, friendly, and easy to
   handle. I don't want this to be just a screen of cells." So the sheet opens with a sentence in plain words (rows, months, the
   total), a card for every column that shows what it holds (its values with small bars, or its total and range, and how many cells
   to look at), a meter "Your data is 70% ready", and each thing found said in plain words with an example of before and after and
   one Fix button (and Fix all); the cells come after.
   **The mock**: `docs/history/mocks/data-sheet-mock.html`, published at https://claude.ai/artifact/GG5KhHyYyopS1C5amUzwN5 (slug
   `7b93e671-e9d3-4c8e-a886-26e7c5bf74b6`, version `1797122729-0dec`). Working: cells typed (Enter, Tab, Escape), + Row, Delete row,
   Undo, a column's kind changed in its heading, six cleaning rules found and fixed, the steps list with each step taken out again,
   a worked-out column (Cost per hour), Make a chart from the column chosen, and Newer file (April arrives and the steps run again).
   Not yet in the plan: where it is built waits for the owner's word.
   **Found to be the data plan (13 December 2026)**: asked where it goes, the owner: "Is it a big build? I already have another session
   with the proposal on data management capabilities. Is it the same as what you're proposing?" Checked: it is the same as
   `docs/plan-data.md` (observation 59, steps DT1 to DT8), a big build already sized. New today are only the friendly opening and Make
   a chart from the sheet. The owner chose "Fold into the data plan": no new steps; added there as section 3c (to DT1, DT3a and DT3b).
   The model asked for a separate step ("Fable") is not used: the data plan's own models stand.

## Observation 100: are the charts complete against a spreadsheet program and the dashboard tools (13 December 2026; review, nothing built)

100. The owner, with a screenshot of the Add a KPI window (a red mark round its gallery of charts): "Can you check if we have covered
   every chart type in our application and every capability with regard to charts that [spreadsheet program] offers or that industry
   tools which provide fancy dashboards offer? I want to be in the top frontier application category, where I offer the best of
   capabilities as part of dashboard creation. Can you do a review and see what I am missing out on in offering my users?"
   **Reviewed against the code's own list (`FORMS` in `views/lib/widgets.js`: 32 forms) and what such tools offer.**
   - **Covered**: big figure, columns, bars (stacked, to 100%, side by side), line, area, pie, ring, tree map, table, pivot, map (bubbles
     by country), heat map, scatter, bubble, columns and line, combined (four measures, two scales), waterfall, gauge, bullet, figure
     and trend, funnel, Pareto, radar, histogram, box and whisker, sunburst, slicer, timeline, scorecard, forecast, what changed, text;
     trend line and projection, small charts, running total, share, change on month and year, moving average, year to date, formulas
     and named measures, targets, budget, colour rules, alerts, sentences in words, what if, going deeper by a click, largest only,
     number formats, colours per member, 3D, a click filters the page, a spreadsheet file with its own chart.
   - **Missing chart types** (a) of a spreadsheet program: stock (candlestick), filled map (regions shaded), surface, pie of pie;
     (b) of the dashboard tools: Sankey (flows), Gantt, slope and bump (rank over time), dumbbell and lollipop, Marimekko, calendar heat
     map, waffle and pictogram, violin and density, stream graph, chord and network, word cloud, decomposition tree, control chart,
     cohort table, radial bars, parallel coordinates, a map of points by latitude and longitude.
   - **Missing capabilities**: dates finer or coarser than a month (day, week, quarter, year as one hierarchy), which is the largest
     gap; reference lines and bands (average, median, a constant, a range); error bars; notes on a point; an axis's own title, limits,
     steps and reverse order; a line's form (straight, smooth, stepped) and markers; where figures stand on a chart; the tip under the
     pointer chosen (which fields it shows); zooming and a range slider on a time axis; sorting by another measure; trend lines other
     than straight (exponential, polynomial) and a forecast with its band; small charts for more than six members; tiny charts inside
     a table's cells; a colour palette chosen for a whole dashboard; highlighting instead of filtering on a click; a detail page a
     click leads to. Planned already and not counted as gaps: play through time and racing bars (L4), callouts (section 17), flows and
     animated maps (L4, Y11).
   **The owner's answers (13 December 2026)**: what goes into the plan: "Everything, in three tiers" (tier 1 the capabilities, dates
   first; tier 2 the chart types people expect; tier 3 the specialist ones); where: "Its own round after 17"; next: "Mock the new
   charts". While it was made the owner asked: "In your options, are you covering all these missing capabilities that you listed
   above"; checked, five were not drawn yet and were added (a detail page a click leads to, the tip's fields chosen, an axis's own
   limits and steps, figures inside a column, an exponential trend).
   **The mock**: `docs/history/mocks/charts-missing-mock.html`, published at https://claude.ai/artifact/7s2dQWcycEUW9vMi7aeJfN (slug `37930607-8916-4858-acde-8f69c35933ed`, version `1797124229-5dbd`). Tier 1 on one live chart:
   dates by day, week, month, quarter, year; columns, line, smooth, stepped; average, median, a target range; a straight, curved or
   exponential trend and a forecast with its band; markers, figures above or inside, error bars, a note on a point; fitted, axis
   titles, its own limits and steps, reversed, sorted by another measure; the tip's fields chosen; zoom on the time axis; then a
   palette for the whole dashboard, highlight or filter on a click, tiny charts in a table's cells, a detail page, small charts for
   every member. Tier 2 drawn (12): stock, filled map, pie of pie, Sankey, Gantt, slope, bump, dumbbell, lollipop, calendar heat map,
   waffle and pictogram, map of points. Tier 3 drawn (12): Marimekko, violin and density, stream graph, chord, network, word cloud,
   decomposition tree, control chart, cohort table, radial bars, parallel coordinates, surface. Not yet in the plan as steps.
   **Asked again by the owner with the list of thirteen capabilities pasted ("Are you covering all of the below in your proposal?")**:
   yes, all thirteen are in the proposal and chosen ("Everything, in three tiers"); checked one by one against the mock, a constant
   reference line was the one not drawn, and was added ("A constant").
   **Two rules for it (the owner, 13 December 2026)**: "Make sure we are not duplicating anything that already exists. Also, all of
   these capabilities should be very friendly for users to activate and use." Checked against what stands: already there and not
   built again are a straight trend with its projection and the Forecast form, the scale from zero, fitted or logarithmic, figures
   shown or hidden, the smooth line with its dots, a target and a limit (a constant line), small charts for six members, a pivot's
   data bars, colours per member, going deeper by a click, Order by size or name; planned elsewhere and shared are a note on a point
   (Y2), a detail page (Y12) and the living blocks' flow, timeline, map and pictograms (L4, L5, Y9, Y11). So the mock's "Fitted",
   "Smooth line", "Markers", "Straight" trend and "A constant" show what exists beside what is new. Friendly: a click on a part of a
   chart opens that part's choices; every choice one row of the KPI's options; the app chooses what it can; no new window.
   **In the plan as section 19** (steps C1 to C12 and S20). The owner confirmed the models "As proposed" (Fable for C1, C2 and C10, Opus for the rest) and the friendly way "Yes, click the part".

## Observation 101: a folder the app picks its files up from (13 December 2026; brainstorm, nothing decided, nothing built)

101. The owner: "I want the user to have a capability where the user can store a file, and the application should be able to pick
   from it. It could be a local computer folder, or it could be from [a cloud drive], but I want to give this interface easily. I
   don't want to overcomplicate with MCPs, connectors, and stuff. Let's brainstorm. Help me guide: how can we give the user? This is
   because the user may delegate his or her team members to prepare the file and store it in that location, where the application
   should be able to pick it up and process."
   **Advised in the brainstorm (for the owner to choose from; none chosen yet):**
   - **A. A folder on the computer, watched** (recommended first): the user points a data source at a folder once; each time the app
     opens (and on "Check now") it reads the newest file there by the source's own reader and steps. **This also covers the cloud
     drives with no integration**: their desktop apps keep a shared folder on the computer in step, so the team saves into the shared
     folder and the app finds the file in the local copy. No account, no key, nothing sent anywhere. Limits, said: the browsers that
     can open a folder (Chrome and Edge on a computer; not Safari, Firefox or a phone), one click to allow it again on a visit, only
     while the app is open, and it is that browser's own (each reader links their own folder).
   - **B. A file's share link pasted**: works only for a file published to anyone with the link, and most drives refuse a page's
     request unless it goes through the app's own server; weakest, not recommended beyond a published sheet.
   - **C. "Choose from my drive" with the drive's own sign-in window**: the real thing for a browser or a phone without the drive's
     desktop app; needs the owner to register the app once with each drive's maker (an id, no secret); more to build; second.
   - **D. What exists**: the data repository's inbox (a file put there is built for everyone), and connectors in the build.
   - **The same rules as every file**: the newest file of the folder; Replace or Add by the source's fixed rule; cleaning steps run
     again; a file that cannot be read changes nothing and says why; the source says what it picked up and when.
   - **Where it would live**: "Watch a folder" beside "Newer file" on a data source and in Your data sources; no new screen. The data
     plan named schedules and connectors per data set as not in its first build: this would be its next piece.
   **The owner's answers (13 December 2026)**: which ways: "Watched folder first, drive sign-in later"; when a newer file is found, in
   the owner's words: "Let's give some kind of notification that a new file has been added, and the user confirms it, and that file is
   processed. Also, a capability where the user can auto-put it on autopilot, where any file loaded into that folder is automatically
   uploaded and updated"; for whom: "The person who linked it" (kept in that browser, as uploads are); next: "Mock it".
   **The mock**: `docs/history/mocks/watched-folder-mock.html`, published at https://claude.ai/artifact/A8QsWE7nJWz9Tqq74DDNNJ (slug
   `49eb2a4a-f96f-449d-b02b-2e3a83e2b9c7`, version `1797124895-9e0c`). Working: "Watch a folder" beside "Newer file" on a source; the
   folder's path, Check now, Stop watching; **Autopilot as a switch a source** (off: told and confirm; on: used at once and told, with
   Undo); a newer file found says its name, when it was saved, its rows and months, with Use it, Not now, "Use it, and switch on
   autopilot"; it counts in the bar's Needs attention (a part of that panel, no new icon); a file that cannot be read changes nothing
   and says why; "What happened" lists each pick-up; Your data sources says a line a source (watching, autopilot, last pick-up); how
   a shared cloud drive folder reaches it through the drive's own desktop app; the limits said plainly. Not yet in a plan.
   **Placement (the owner, 13 December 2026)**: "Section 16, dashboards"; model "Opus"; the drive's sign-in: "Plan it as a step now".
   In the plan as steps U12 (the watched folder) and U13 ("Choose from my drive", after U12; model "Opus", confirmed by the owner; the owner registers
   the app with each drive's maker before it starts). Noted in the data plan's section 3c.
   **Two questions of the owner, answered (13 December 2026)**: (1) "I have [the cloud drives] logged in on my laptop, and these and
   their folders are available on my computer. This dashboard can give access to those folders on the local computer, from where the
   file can be picked up, correct?" Yes (U12), in Chrome or Edge; to check in the build: files a drive keeps online only, and a drive's
   own document type, which is a shortcut there and not a file. (2) "Is it too complex to give access to the [drive] app if the folder
   is not available on the computer? Do I need to create a lot of connectors, MCPs, and complicated stuff? As a user, I have a [mail]
   account. I should be able to give access to my [drive]." No: for the user it is the drive's own sign-in window and a pick (U13);
   for the owner one registration of the app with each maker. Said honestly: picking a file is simple with the narrow permission;
   whether a whole folder can be watched under it, or needs a wider permission that the maker reviews, is to be verified from their
   documentation before U13 is built.
   **As the computer, not as an app (the owner, 13 December 2026)**, on "a work account may need the organisation's admin to approve
   the app once": "This is where I want you to handle [the situation]. I am using this application on a browser, and my organization
   computer already has access to [the drive]. Accessing my [drive] should be like accessing via user of this computer, not as an
   app. I want you to build a system where, on a computer, this app is accessing [the drive], not as an app but as a computer."
   Answered and written into the plan: that is the watched folder (U12). The page reads the folder the drive's own program keeps on
   the disk, as the person signed in to the computer: no app registered, no sign-in window, no approval; a team's shared library
   synced to the computer too. Said honestly: a page in a browser cannot use the computer's sign-in to call the drive directly; any
   direct call is "as an app" and is the organization's to approve, and nothing is built to get round that. So on a computer U12 is
   the one way, U13 only where no folder is on the device. An organization may switch folder access off in its browsers: the Upload
   that exists then takes the same file from the same folder, by hand.

## Observation 102: Madav Studio as an iPhone and iPad app for an allowed list (13 December 2026; brainstorm, nothing decided, nothing built)

102. The owner: "I want to convert this into an iPhone and iPad app. For a user to use this app, the user should be one of the
   allowed-list users, which I want to control in Kit. For now, only an email ID or Apple ID mentioned in that list is allowed to log
   in to this app. I have an Expo account at Madav.ai. Using that Expo, I want to create an app and publish it only for those in that
   list, and we call this Madav Studio."
   **Advised in the brainstorm (for the owner to choose from; none chosen yet):**
   - **What the app would be**: an Expo app named Madav Studio whose one screen shows the web app as it is served today (the whole
     product stays one codebase; a change merged is in the app at its next opening, with no new build). The sign-in is the one that
     exists: the web address stands behind the sign-in service's list of allowed emails, a code sent by email. So only a listed email
     gets in, enforced by the server, not by the app.
   - **Publishing only to the list**: through Apple's testing channel (people invited by email; builds last 90 days and are made
     again), later an unlisted or organization-only listing. Each needs the owner's membership of Apple's developer programme. A thin
     wrapper of a website can be refused by Apple's review: a risk said plainly.
   - **Two lists, one source**: who may install (Apple's invitations) and who may sign in (the sign-in service's list). Kept as one
     file in the repository and pushed to both by a job, or managed by hand in each place. An Apple ID that hides its email gives the
     app a relay address that matches no list: so the email is the identity, an Apple ID only by its real email.
   - **Already there today, with no Apple step**: the web app is installable from the phone's browser to the home screen, behind the
     same list.
   - **Limits on a phone or tablet, said**: what is kept lives in the app on that device (not shared with the laptop's browser until
     an account exists; Back up and Restore carry it); no watched folder there (Upload opens the device's Files, which shows the cloud
     drives); the editing screen is cramped on a phone, good on a tablet; the app needs a connection.
   - **Secrets**: the build and the upload to Apple need the owner's Expo and Apple credentials; they are never put in a chat or the
     repository, only as secrets of the build service, entered by the owner.
   **The owner's answers (13 December 2026)**: the list: "A file in the DTCKit repository"; sign-in: "Email and a code"; publishing:
   "Apple's testing channel"; Apple's developer membership: "Yes". In the plan as section 20, steps M1 to M4 (models "As proposed": Fable M2, Opus M1, M3, M4; "Beside the current rounds"; it starts when
   the owner says "start building").
   **"Start building the app" (the owner, 13 December 2026)**: a coordinator of its own was started for section 20, session
   `session_01R7sWUJVp3hWFTWbhonkWBr` ("Coordinator: Madav Studio on iPhone and iPad (plan section 20)"), on **its own branch
   `claude/madav-studio-app`** (not the editor's branch, which its coordinator levels after each merge), main only through pull
   requests. It builds M1 to M4 with a worker a step; it runs nothing that changes who can sign in until the owner confirms the first
   list there, asks for no secret in a chat, and stops where the owner's credentials are needed.
   **Building started (13 December 2026)**: the owner said "start building the app"; section 20 is coordinated by
   `session_01R7sWUJVp3hWFTWbhonkWBr` on branch `claude/madav-studio-app`. Asked by that coordinator which sign-in service stands
   before the web address, the owner chose "Cloudflare Access" (13 December 2026).
   **A real iOS app, not the web app in a frame (13 December 2026, to the coordinator of section 20)**: the owner: "I don't want you to
   build a web version of the app. I want you to build a real iOS app. Let's discuss how the look and feel will appear, and I want it to
   be a really top-notch, super premium, exclusively awesome, user-friendly app." This replaces M2's "one screen showing the web app".
   Being discussed; nothing of it built.
   **The owner's choices for the real iOS app (13 December 2026)**: scope "Everything native" (every screen rebuilt for iOS, the
   editor included; said to the owner: a very long build of many rounds, and two products kept in step from then on); technology
   "Expo (React Native)"; look "Madav look, iOS manners" (the house colours, fonts and 9 px corners, with large titles, sheets from
   below, swipe back, haptics, blur behind the bars, light and dark); M1 "Keep building M1". Next: a mock of the look, for the owner.
   **The mock of the native app (13 December 2026)**: https://claude.ai/artifact/QLktfG8amQkkaKCQABJSdA (a design canvas, private): six
   screens in the house look with iOS manners: (1) iPhone, Your documents (large title, search, All · Presentations · Dashboards,
   Continue card, a grid of documents, a tab bar with blur: Documents, Sources, New, Madav, Settings); (2) sign-in by email and a six-digit
   code filled from Mail; (3) a dashboard (filter chips, two figures, columns read by touch and hold, a ranked list); (4) presenting
   (the slide, large speaker notes, the timer, the strip, Previous, Draw, Laser, Next, AirPlay to a screen); (5) Settings in dark
   (grouped rows, Light · Dark · Auto, Haptics, back up to iCloud Drive); (6) iPad, editing a slide (slides on the left, the slide with
   handles and an adjust handle, a floating action bar, Properties as cards on the right). Waiting for the owner's review.
   **Building on iPad, sharing files in, ease (13 December 2026, to the coordinator of section 20)**: the owner: "1. I want apps to be
   so seamlessly easy to build a dashboard and build slides on, especially on iPad, which is a bigger screen: click, user experience,
   drag and drop, and add buttons. Everything has to be seamless and smooth in such a way that the user should get addicted to this app.
   2. I should be able to transfer a file from Outlook or Google Drive, share it directly into this app, and use it. 3. User experience
   friendliness capability has to be super easy, smooth, and flawless." So: making dashboards and slides on iPad by touch, drag and drop
   and clear add buttons; the app in the device's share sheet, so a file shared from a mail app or a cloud drive opens in Madav Studio
   and is used at once (a dashboard of its figures, a presentation brought in); ease and smoothness the measure of every screen.
   Captured; drawn in the mock as screens 7 and 8.
   **The owner's review of the mock (13 December 2026)**: chosen "Merge M1 and look ok", and: "Yes. Make sure the application or app
   build is very well aligned with Apple and Madav.ai theme, capability, and quality." So every step of the native app is measured
   against Apple's own conventions for iPhone and iPad (its interface guidelines, gestures, haptics, accessibility, Dynamic Type,
   light and dark) and against the Madav house theme and the web app's capabilities and quality.

## Observation 103: away from the first company's names, and a repository shaped for Madav.ai (13 December 2026; brainstorm, nothing decided, nothing built)

103. The owner: "This started as a [first company] project, but now it has moved on to a separate [Madav] capability. A couple of
   things I want to change: 1. I want to change and reduce the dependency on the term DTC and [the first company]. 2. The repo
   structure is not aligned with Claude's best practice repo structure. For example, Claude.md is massive, so I want to restructure
   this into Madav.ai guidelines and Madav.ai repo structure. At some point in time, this will go in as a product inside Madav.ai. I
   want to restructure the repo structure to align seamlessly with the [Madav] application. I want you to review and guide me. This
   is a very sensitive and complex topic. Let's brainstorm, as it changes everything."
   **Measured (13 December 2026)**: `CLAUDE.md` is 531,734 bytes, 4,290 lines, read whole by every session; the old short name stands
   in about 60 files outside the built copies and the first company's name in 29 (mostly sample content, tests and documents), its
   words of the trade in 40 to 65; the repository, its organization, the web address, the data repository, a store binding, a
   template file and old storage keys carry the old name; five script files hold 3.2 MB (`shell.js` 1.1 MB); the repository holds
   the product's code, the first company's real data, sources, inbox and photographs (about 35 MB), the built site (19 MB) and the
   project's history (documents 24 MB) side by side. The owner's account also holds `madavai/madavai` and
   `madavai/madav-product-kit`, not read.
   **Advised (for the owner to choose from; none chosen yet)**:
   - **Three things are mixed and should part**: the product (Madav Studio), the first company's portal (its pages, data and
     words: sample content), and the project's history (observations, plans, handoffs, mocks).
   - **Four pieces of work, by risk**: (1) the instructions: a short root file of rules and a map, the detail moved to reference
     files by area that a session opens when it works there; no code changes; (2) the names: inside the code, then the outside ones
     (repository, organization, web address, bindings), each with what the owner must do in the services; (3) the first company's
     real data and photographs out of the product's repository into a private data repository, a made-up sample in their place;
     (4) the folders and the very large files, shaped as Madav.ai's own repositories are, after reading them.
   - **Said plainly**: two builds are running and write to `CLAUDE.md` after every step, so the order and the moment matter; what
     Madav.ai's structure and guidelines are is not known here until its repositories are read; nothing is renamed outside the
     repository without the owner doing or approving it in each service.
   **The owner's answers (13 December 2026)**: read both Madav repositories: "Yes, read both"; the first company's real data: "Move
   out, made-up sample in"; when: "Plan now, do at a clean point"; how far: "Names, and its pages as a sample pack".
   **What the two repositories say (read 13 December 2026, read only; `madavai/madavai` at 834fe48, `madavai/madav-product-kit`
   main at 8afdb51 and its working branch `claude/kit-step-6`)**:
   - **Madav's own repository**: TypeScript throughout (`packages/`, `apps/`, among them a phone app built with the same app
     service the owner named, and a public site), one page in React; a short root instruction file (12 KB: commands, layout, rules),
     **rules by area in `.claude/rules/*.md`, each naming the paths it applies to**, procedures as skills, two agents, one page a
     decision in `docs/adr/`, shape tests that hold the rules. The Madav House theme is one value file; this repository's
     `themes/house.json` says it was synced from it on 19 November 2026 (the same accent and typefaces).
   - **Madav defines what a product is** (its decisions 0105 to 0113, accepted 10 to 12 December 2026): a product is built **in its
     own repository from the Product Kit** and plugs into Madav **through one door**: a card (`madav.product.json`), **one page shown
     in a closed frame** and **one plugin** the engine loads; found in the Madav Store. Its rules: the page is composed **only of the
     House's pieces** (no tag, style or drawing library of its own); it speaks **only through the door** (start a run, ask a model,
     keep its own texts by key, open a link) and uses **no storage of the browser's and nothing from the internet**; the engine does
     the work; abilities are TypeScript; its instruction file stays **under 120 lines**, with area rules, a capability's own rule
     file in `src/capabilities/<name>/`, procedures as skills, decisions one page each, and requests to Madav in `docs/requests/`.
     The kit is still being built (its main branch holds a README; the work is on a branch); the Store is the team's alone for now.
   - **What follows for this repository, said plainly**: (a) its conventions (instructions, rules, procedures, decisions, names,
     data) can be brought to Madav's now, with no change of what the app does; (b) becoming a product through the door is another
     matter: this app is plain scripts with its own drawing (a slide editor, charts), its own stylesheets, the browser's storage
     for everything it keeps (files of many megabytes) and server functions, each of which the kit's rules refuse today, so it
     would need either a rebuild of its screens on the House's pieces or requests to Madav for what the door and the House lack
     (free drawing, large data), decided in Madav, not here; (c) what is being built now keeps its worth in its rules and values
     (everything kept as values and descriptions, never code), less so in its screens' code; (d) the separate phone app of section
     20 stands beside a phone app Madav already has: to be weighed.
   **The owner's answers to the two jobs (13 December 2026)**: the direction: "A now, study B first"; section 20 (the phone app):
   "Pause it until the direction is clear"; the editor builds: "Keep building all rounds"; where the repository lives: "Decide
   after the study".
   **Done on those answers (nothing built)**: the plan of job A (steps RS1 to RS8) and the study of job B (the kit's rules against
   this app, measured; four ways to go; advice) are `docs/plan-restructure.md`; section 20 of `docs/plan-editor.md` is marked
   paused and its coordinator told to stop after its current step and start no worker; the editor coordinator told that its rounds
   go on and that RS1 will ask it to hold one worker at a clean point once the owner says "start building". Measured for the
   study: the built page is 8,586,195 bytes against the kit's 8,000,000 for a product's page; the door's store keeps texts of
   200,000 characters under 1,000 keys.
   **RS1 started (13 December 2026)**: the owner asked "What are you trying to build? While you are building this, will it impact
   ongoing work?" and, told that RS1 only files the same rules in a short main file and one file an area and that the editor round
   holds one merge for about an hour, chose "Start building RS1". Its session: `session_01R7sWUJAMkxtydayCPPGJeH` (the model the
   plan names), on a branch of its own from main; it asks the editor coordinator to hold one merge when it is ready. The phone
   app's coordinator confirmed its pause: stopped after M1 (merged, DTCKit/DTCKit#189), a plan 20b for a native app written as a
   proposal only, kept as it is on the owner's word ("Keep it").

## Observation 104: the restructuring held to Anthropic's recommended structure and to Madav's guidelines; the repository's coming name (13 December 2026)

The owner: "I want this to be Super Aligned to Anthropic Repo structure best practice recommendation and Madav.ai's application
guidelines and recommendations." And: "We also, at some point in time, will rename DTCKit as MadavStudio. Just keep that in mind."
**Checked, not remembered**: Anthropic's current documentation of Claude Code was read on 13 December 2026 (its pages on memory,
skills, sub-agents, settings, best practices and large codebases); Madav's guidelines are those read for observation 103. What
they ask is written as a checklist in `docs/plan-restructure.md` ("The two yardsticks"), and RS1's session was told of it the
same hour. **What it changes in RS1**: an instruction file is aimed at under 200 lines (Anthropic) and Madav's own product files
at under 120, so a rule file holds the rules of its area, short, and **the long description of how each thing is built moves word
for word to `docs/reference/<area>.md`**, which the rule file names; nothing is lost, and the check covers both. **The name**:
the repository will be renamed MadavStudio at a time the owner chooses (step RS8); until then nothing new is named after the old
name, and RS4 takes the old name out of the code.
**RS1 merged (13 December 2026)**: DTCKit/DTCKit#194, merged into main on the owner's approval in RS1's session. The root
instruction file is 146 lines; 19 rule files by area in `.claude/rules/` (each under 64 lines, the only front matter `paths:`);
the old file's full text word for word in `docs/reference/<area>.md`; `docs/product.md`; `tests/test_rules.py` holds that no line
was lost, the paths and the lengths; the workers' instructions write a step's rules into its area's files. The built page byte
for byte the same (its session's report). **Known**: the short rule lines were made by a fixed rule and read as an index; the
largest script file still belongs to about ten areas until RS7; RS1's session did not read Anthropic's documentation itself.

## Observation 105: the restructuring is managed end to end by the old coordinator (13 December 2026)

The owner: "I will let you manage end to end. It's too technical for me to say yes or no. Do what is best. Make sure other sessions
are not impacted. If it is yes, make sure to communicate to them. You are the master. Make this repo top-notch, aligned with
Anthropic and [Madav.ai]. Do everything that is required carefully to align it. Stop and ask me only absolutely if you need my
decision."
**So, for `docs/plan-restructure.md` (RS2 to RS8)**: the old coordinator starts each step's session without asking, checks its pull
request itself and merges it, and tells the other sessions before and after anything that touches them. **Held to**: one step a
session; nothing the app does changes (the built page compared); a step that moves files other sessions write to (the history
documents, the large scripts, names across many files) is done only between two sections, agreed with the editor coordinator;
**the owner is asked only for what is the owner's alone**: anything outside the repository (its name, organization, web address,
bindings, secrets), where the first company's real data goes, and anything that cannot be taken back. The order now: RS2 at once
(skills and decisions: it meets no other session's files); RS3 to RS7 at the boundaries between sections.
**The owner, the same hour**: "Do not forget all 15, 16, 17, and the data session. Those are pending sessions. Have to be briefed if
there is any impact on them and on how to change their build." **Done**: the briefing "How the restructuring changes a build" is
written at the end of `docs/plan-editor.md` (section 21) and of `docs/plan-data.md`; the editor coordinator (section 15, which hands
over to 16, 17 and 19), the data session and the paused phone coordinator were each sent it. RS2's session:
`session_01R7sWUMFa861HdwbodzWLEt`.
**RS2 merged (13 December 2026)**: DTCKit/DTCKit#196, checked by the old coordinator (a fresh build gives the same page, sha256
equal; 181 unit tests pass) and merged by it under observation 105. Four new skills (capture-observation, check-step,
merge-and-report, full-walk) beside the three there were; `docs/adr/` with its form, a template, an index of where decisions 1 to
1074 stand, and pages 1200 to 1202 (the restructuring holds the numbers 1200 to 1219); `tests/test_adr.py`. **Known**: the
skills repeat the rules' steps in short with no test linking the two; the decision page's form follows this repository's summary
of Madav's, since RS2's session could not read Madav's repository.

## Observation 106: the whole application aligned with the Madav House theme's design principles (13 December 2026)

The owner: "While you are building, I want you to take care of another parameter. The entire application should align with
[Madav house] theme design principles. Wherever it is not aligned, it has to be realigned."
**Read first, not remembered**: Madav's design book and value file (Madav's repository at 834fe48): eight rules (two fonts, four
text sizes, two corners, one button shape, one page layout, one section layout, one card and one row, one menu format) and its
manners (nothing lifts or glows, the accent's tint under the pointer, only floating things cast the floating shadow, one gap
scale, no local design). Written as this repository's yardstick, `docs/reference/house-principles.md`, with the few values that
differ today. This app's values already match on the main ones (accent, typefaces, 30/16/14/12.5, corners 9 and 6, control 32).
**How it is taken care of (under observation 105; nothing asked of the owner unless it is the owner's ruling)**:
- **HT1, an audit, at once, changing nothing**: every screen of the app measured against the yardstick in both faces and at phone
  width (text sizes and weights in use, corners, control and row heights, which font names and which reads, hover and chosen
  states, shadows, gaps, menus, capitals), written as `docs/history/house-audit.md`: each finding with its screen, the rule, how many
  places, and the one place a fix would live; and the steps to realign, in order.
- **HT2 onwards, the realigning**, a step an area, each fix in its one place (a token, a shared rule) so every screen follows,
  with before and after pictures; done at the boundaries between sections like the other steps that touch shared files.
- **Every build from now** (sections 15, 16, 17, 19, the data plan) is held to the same yardstick: its coordinators are told.
- **Not touched**: what a user designs (slides, design themes, a company's logo, a chart's colours).
- **For the owner's ruling, once the audit lists them**: the places where the owner's own earlier words for this app differ from
  Madav's book (a chart's part that lifts under the pointer, charts with a sheen and 3D, a pager's arrows that lift).
**HT1 done (13 December 2026)**: the audit is `docs/history/house-audit.md` with twelve pictures (DTCKit/DTCKit#199, documents only,
merged by the old coordinator). In short: two fonts partly; **four sizes and three weights not** (on screen 1,012 of 1,898 texts
off the four sizes); **two corners not** (199 of 736 in other values); **one button shape not** (155 controls at 32, 468 not);
layouts and cards partly; **one menu format not** (eight families); under the pointer not (379 hover rules, 57 add a shadow, 41
move or grow); gaps not (1,562 of 2,669 off the scale); motion not (22 extra durations); capitals and the chosen thing aligned.
**The owner's rulings on where the owner's earlier words differ from Madav's book (13 December 2026; each a granted exception
where kept)**: charts: "Keep charts as they are" (a part lifts under the pointer, the sheen, 3D a choice per KPI: exceptions);
controls: "Madav's sizes, keep my controls" (14 px text on buttons and fields, 44 px by touch, a pager's arrows do not lift; the
rows of buttons with icons, less-and-more on a figure and a colour as its circle stay, drawn in the house shape: exceptions);
Settings: "Keep both choices" (the font and the text weight stay each reader's own: exceptions; the standard is Madav's);
figures: "Keep figures in the brand colour" (an exception; a figure's font follows Madav's title font).
**The realigning**: steps HT2 to HT9 of `docs/history/house-audit.md`, section 5, with these rulings as HT10's answer, written into
`docs/reference/house-principles.md` as "Exceptions the owner granted". They rewrite the shared stylesheets and change what the
walkthrough measures (a touch control 44, not 36), so they run at the boundary after section 15, one step a session, each with
before and after pictures; nothing of them runs inside a section.
**The gap after section 15 (the owner, 13 December 2026)**: asked "Are you planning to do this after 15?" and for a
recommendation, the owner chose "All in this gap": RS3 to RS7 and HT2 to HT9 run after S17 is merged and before section 16's
first worker starts, two at a time where they share no files (a documents and data lane beside a code and look lane), section 16
held meanwhile (about half a day to a day, an estimate). RS8 (the rename to MadavStudio and the outside names) stays out, for
after the study. **Where the first company's real data goes**: "A new private repository": the owner creates it and says its
name; until it exists and is attached, RS5 and RS6 wait and the other steps run.
**The new private repository for the first company's data (the owner, 13 December 2026)**: `madavai/DTC-kit`: "Access added, it
is private, use it for the data". Checked: private, empty, its default branch `main`, reachable from the coordinating session.
RS5 (the first company's real data, sources, inbox, photographs and snapshots out, a made-up company in their place) and RS6 (its
pages as a sample pack) move them there, in the gap after section 15. The refresh job will read it as it reads the data repository
today; that needs a token of the owner's stored as a secret of this repository, entered by the owner in GitHub, never in a chat:
RS5 lists the exact steps for the owner and changes nothing live until the secret is there (the app keeps building from what is
in this repository until then).
**RS5's first half and the owner's word on the data (13 December 2026)**: DTCKit/DTCKit#218 merged (docs/data-home.md;
tools/make-sample.py writing a made-up company into sample/made-up/, used by nothing); the real data copied whole into
`madavai/DTC-kit` (c573ff8). Asked how the live app should get its data, the owner: "I am thinking of creating fictional data and
uploading it so that users can visualize what this application is capable of doing. For now, we can remove this data and upload
fictional data"; on uploads: "No one is using the application except me today, so there is no risk to anyone"; and then: "Don't
do it yourself I will create and give you data later. Go ahead your build actions and finish it". **So**: the live app keeps its
data as it is until the owner hands over the fictional data; then the real data leaves this repository (a copy stays in
`madavai/DTC-kit`), the owner's fictional data takes its place, and the nightly refresh stops reading real files. RS5's second
half and RS6 wait for that; no hosting change, token or secret is needed for it. The made-up files of #218 stay unused (the
owner may use them or ask to remove them). The gap goes on with HT5 to HT9 and RS7, then a full walk, then it closes.

## Observation 107: the repository's new name and home; the web address to be brainstormed (13 December 2026)

The owner, on RS8: "1. DTCKit/DTCKit to MStudio - YES 2. move into madavai beside Madav's own 3. WEB ADDRESS - with regards to
the web address, this is only temporary. In the long run, this will be accessible only through the Madav.ai application. For my
use, I will use it via the app that we are building. Don't focus too much on the web address, wherein moving becomes very complex.
I want to discuss and brainstorm a bit more on this topic. 4. ... madavai beside Madav's own".
**Decided**: the repository moves into the `madavai` organization, beside Madav's own repositories, and is named after the
product (the name as the owner confirms it; the owner wrote "MStudio"); this answers the open question "where the repository
lives" of observation 103. **Not decided**: the web address stays as it is for now (temporary in the owner's words); the owner
wants to brainstorm it first. **Done with it**: RS8 is planned for a quiet point between two sections, with the owner's clicks in
order; nothing is moved until then.
**The owner's answers (13 December 2026)**: the name: "madav-studio" (the repository becomes `madavai/madav-studio`); the web
address: "Keep it for now" (dtckit.pages.dev stays until Studio lives inside Madav.ai); "the app that we are building" is "The
iPhone and iPad app" (section 20, paused: the owner's own way in until Madav.ai opens Studio).
**The fictional data's scope changed (13 December 2026; the data session's "Observation F1", in the owner's words on
`claude/fictional-data`)**: a made-up premium electric-bicycle maker, presentations and dashboards covering every chart
capability, made only with the studio's own tools; eight line-level files read as pages from files. Two gaps it found are kept here
for planning: a map from a page from a file; ready-made pages and presentations in a user's first open (the owner: "Decide
later"). The skill `swap-in-data` says to plan the swap with the owner on what is approved.

## Observation 108: Studio as a true Madav product: the direction, the phone app, and how new features are built (13 December 2026)

The owner: "If I have to make Studio a true Madav product and work towards ensuring that, at some point in time, this becomes part
of the Madav.ai ecosystem, what are the observations and recommendations? Don't give me half-hearted... Give with clarity."
**Said**: a Madav product is its own repository from the Product Kit (TypeScript), one page of the House's pieces in a closed
frame, speaking only through the door, keeping nothing in the browser, on the person's own computer. Four walls stand between
Studio and that today: no drawing surface is lent, the door keeps short texts only, files in and out and full-screen presenting
are likely refused in the frame, and the built page (8.6 MB) is over the 8 MB limit. What carries over is the rules and values
(the canvas model, the cleaners, the tables' and charts' rules, the readers, the presentation file writer, the house theme); the
screens' code and the multi-user hosting do not. **Recommended**: a phased path (requests to Madav for the four pieces; the core
rules in a TypeScript package; a bridge product in the Store early; the screens rebuilt area by area; the web app retired last).
**The owner chose**: the phased path: "Not yet"; the separate iPhone and iPad app: "Stop it, use Madav's app" (section 20 stops,
its branch `claude/madav-studio-app` kept; this replaces observation 107's "the app that we are building" as the owner's way in);
sections 16, 17 and 19: "Yes, rules first": the same features, built so that what a feature decides is rules and values in pure
functions with their own tests, and as little as possible lives only in screen code, so it moves to TypeScript later.


## Observation 109: every finished step told in the coordinating conversation, and where to read it (14 December 2026)

The owner, after U1's merge: "Every time a session completes, I want you to tell here what it covered as part of that step. For
example, U1 is merged. Where do I see what was done in U1?" So, for sections 16, 17 and 19 (and any round after): **when a worker
session completes and its step is merged, the coordinator writes in its own conversation with the owner, in plain words, what that
step covered**: what the owner now sees in the app, what was moved or replaced, the checks that passed, what is left or limited, and
**where it is written down**: the step's entry with the worker's whole report in `docs/history/round-summary.md` (under its section),
its entry and decisions in `docs/plan-editor.md`, its pull request, and the preview link to try it. Every coordinator's handover passes
this on.

## Observation 110: a table on a dashboard is inserted and changed as on a slide (14 December 2026)

The owner, after U5's merge: "Why is insert table different in dashbaord ? We agreed to have the same as the slide with table insert
with mouse drag and drop and all of its capabilities on the right panel. Is it coming up in later steps?" What was built: U2 made a
dashboard bar's Table drop a table tile at once ("a table of one's own", N15e's tile); U3 gave a table tile a card with "Open the
table", which leaves the dashboard's editing screen for N15e's own table screen. On a slide, Table is drawn with the mouse (as many rows
and columns as the place holds; a click gives three by three), typed in place, and the whole Table panel (N15a to N15f: cells,
formulas, filters, formats, tools, a linked chart) stands on the right. No later step of section 16 (U7 to U10, D5, U11 to U13) covers
it: a gap of U2 and U3 against observation 91's "one table (as N15e)". Chosen (the owner, 14 December 2026): "Its own step after U6": a step **U3b** runs as soon as U6 is merged, before U7: the
dashboard's Table drawn and typed as on a slide, the whole Table panel on the right, no separate screen. Status: planned (U3b).

## Observation 111: when the old studio frame goes (14 December 2026)

The owner sent a screenshot of Chargeback in the preview with the studio frame shown and three red boxes (the Add row with the format
ribbon under it; the strip of hand tools; the column Your documents and Sources): "Which step are we in, cleaning up all these old
capabilities?" Answered: step D5 deletes the frame from the codebase once U1 to U9 have moved all it does (now: after U3b, U7 to U10);
until then it is folded away by default on a dashboard (U1) and shows only when its bar icon is switched on. Asked whether to keep
that order, the owner chose "Keep the order". D5's report must show each of the three boxes gone.

## Observation 112: every table capability of a slide on a dashboard, one engine (14 December 2026)

The owner, after U3b's merge: "I clearly said I need every capability of the table and its related topics that are available in the
slide, in the dashboard. Table formulas, anything related to the table that we built in slides, should be available in the dashboard.
It should be the same engine, not a separate engine. Confirm that you have not developed a different engine. If it's the same engine,
then it should be available here also."
Checked in the code (14 December 2026): one engine. A dashboard's table is drawn by the canvas's own renderer (`tableTile`,
`templates/canvas/renderer.js`), worked out by the canvas's own formulas (`tcalc`, `templates/canvas/tables.js`), its tools
(`templates/canvas/tabletools.js`), and edited by the slide's own Table panel and cell editing (`templates/editor/tables.js`,
`templates/editor/tabletools.js`); `templates/views/lib/widgets/tables.js` (U3b) is 40 lines that only size a drawn table and carry the
tile's table to that engine and back. What a dashboard's table still lacks, held back by `E.dt` checks in the editor: **Make a linked
chart** (its head icon, its cells' menu and the Tools card; U3b's decision 1327) and **Duplicate** in the panel's head. Planned: step
**U3c**, right after U7 (one worker at a time): every table capability of a slide on a dashboard, with no `E.dt` exception left except
what only a dashboard has ("Its filters filter this dashboard"); a linked chart on a dashboard is a chart tile beside the table
following its figures and filters. Status: planned (U3c).

## Observation 113: no new pictures on a dashboard after D5 (14 December 2026)

Asked before D5 how a dashboard gets a new picture once the studio frame is deleted (the frame is the last place that adds one; Picture
left the dashboard's insert bar by observation 94), the owner chose **"No new pictures"**: a dashboard keeps and edits the pictures it
has (changed, moved, removed), but a new one is no longer added; a typed big figure is Chart's "Type or paste" with the Big figure form.

## Observation 114: the map, the budget and the what-if on a dashboard made from a file (14 December 2026)

Relayed by the fictional data session (the owner there chose "Ask coordinator to fix"): make three things that only built-in pages
have today work on a dashboard made from a file (New dashboard / Bring your figures): (1) the map (capability rows 23 and 140; "a
country column should be enough"), (2) setting figures against a budget (rows 69 and 141), (3) the two-slider what-if (row 142). The
Norvelo files on `claude/fictional-data` are the test case (`sales-orders.xlsx` has Country; `finance.xlsx` has budget lines).

Asked here, the owner chose: the budget comes **"Only an uploaded budget file"** (as on the built-in pages: a separate budget file,
matched by month and by the dashboard's groupings); the what-if's two sliders move **"Any two, you pick"** (the tile offers the file's
measures, the user chooses two and the total follows their product); built **"Now, beside section 16"** (one worker on its own
branch, merged when checked; the fictional data session is told when it is merged). Brief: `docs/briefs/FD1.md`. Status: built (FD1).

## Observation 115: finish all steps (14 December 2026)

The owner, while U12 was being merged: "Finish all steps. While I test, I will review and update you efficiently." So section 16 runs to
its end (U12, U13, S18) without stopping for the owner's review; each merged step is still told to the owner (observation 109). For U13,
whose row asks the owner to register the app with each drive's maker before it starts: built ready to switch on, its app ids left as
empty values in the company's settings (no secret, nothing asked in a chat), "Choose from my drive" saying it is not set up until they
are filled; the owner registers when ready.

## Observation 116: no full walk at the end of section 16 (14 December 2026)

The owner: "Skip full walk at end of this session. We will do full walk after 17, 18, and 19 are completed." So S18 (section 16's last
step) runs **no full walk**: it keeps the mock compared, the main link published and the complete list; the older checks noted for S18
(those failing since U1 because the pencil now shows on a dashboard, and the blocks not run alone) are carried to the one full walk after
sections 17 and 19 (section 18 of the plan is the coordination rules, not a round of steps). Every handover until then passes this on.

## Observation 117: sections 17 and 19 finished completely, then the full walk (14 December 2026)

The owner: "Finish 17 and 19, 19 completely, and then we will do a full walk." So after section 16, sections 17 and then 19 run to
their ends (every step, section 19 to its last step), each by its own coordinator (plan section 18's handover chain 16 -> 17 -> 19);
S19 runs no full walk (observation 116), and the **one full walk** runs at the end of section 19 (S20), carrying every older check
noted since U1. Every handover until then passes this on.

## Observation 118: the band in a downloaded file, and the band's text box (14 December 2026)

The owner sent two screenshots: Chargeback downloaded as `madav-chargeback_1.html` with a red box round the band (the Madav logo,
"Chargeback", the M mark), and the front page's band being arranged ("The band" panel open) with a small red box round the text box
"Madav Studio" and a wide red box across the band: "One observation to be fixed as part of 16: when the dashboard or anything is
downloaded as HTML, the hero section does not scroll during the scroll. It stays fixed on the top row. The rest of the data scrolls
underneath while the user is scrolling the window. Also, fix this hero section where the text: I am not able to extend that window
horizontally, so you have limited that text window's proportional expansion. The user should be able to type long text, so I should be
able to expand that window horizontally also. I hope you have understood what I'm saying."
Asked, the owner chose:
- the band in a downloaded file: "Hero section stays pinned in its current size and format. Only the data below scrolls." (the band pinned
  at the top at its size and look; the data scrolls in the room below it, never passing under or behind it);
- the band's text box: "Like the logo, the user should be able to move and position window wherever they want in that space. The widget
  should be able to expand horizontally." (moved and placed anywhere in the band as a logo is, and widened sideways freely, for long text).
Planned as step **U14**, after U13 and before S18 (part of section 16, as the owner asked). Status: planned (U14).

## Observation 119: a document's icon chosen from the icon picker (14 December 2026)

The owner sent a screenshot of the home (Your documents) with red boxes round the icon before each document's name on its tile (Chargeback's
euro, Ops KPIs (Americas)' pulse, MDS7's and New presentation's screen, My dashboard's grid, Projects', People's): "Also, allow the user
to change these icons on all pages. Icons will come from the icon picker. As of now, you will propose the default icons, but the user
should be able to change from the icon picker. Include this also as part of the fix." So, in step U14: every document keeps its default
icon (as today) and the user may change it from the app's one icon picker (`PORTAL.icons`, the picker of R16 with icons of one's own); the
icon chosen is kept with the document as a value and shown wherever that document's icon stands (its tile on the home, in a folder, the
trail, a page's head, Archive and Recently deleted); "As it was" gives the default back. Reached by a click on the icon and by "Change
icon…" in the tile's three dots. Status: planned (U14).

## Observation 120: the home's row above the documents (14 December 2026)

The owner sent a screenshot of the home with a red box round "Your documents 8 documents", a red box round the row "All · Dashboards ·
Presentations" and a red arrow from it to the right, towards "Recently deleted" and "New": "Remove the text "Your Documents, 8
Documents." Just keep the search bar and move the search bar to the left. The option of "All Dashboards, Presentations, Rail": move it
towards the right. They remain next to each other. "Recently Deleted," "New," all of that stays on the right alignment. When the window
of a screen is small, be it iPhone, iPad, or a smaller laptop, only show icons on the right side for: New +, Deleted, Recently Deleted,
Deleted button, Presentation, Dashboard, all. Show only icons and dynamically adjust based on the window size. I don't want them to
appear in two rows, if you understand what I'm saying."
Asked how far the removal goes, the owner chose **"Off the screen only"** (the heading and its count hidden; their code stays).
So, in step U14: one row: the search field at the left; at the right, next to each other, All · Dashboards · Presentations, then Recently
deleted and New; when the window is narrow (a phone, a tablet, a small laptop) the right-hand controls show their icons only (each named
on hover and to a screen reader), shrinking as the window narrows, **never wrapping to a second row**. Status: planned (U14).

**FD1 built** (#242, preview version 73; the owner: "I'll try it first", merged on the owner's word). Asked on its two open points,
the owner chose: a budget file keeps its own columns as groupings, **"Yes, as a follow-up"** (step FD2: the budget reader and its
Python twin keep any column, so revenue meets the revenue budget, not the whole budget); a file's dashboard downloaded as a web page
carries the budget marks and the chosen sliders, **"Yes, as a follow-up"** (step FD3). Both start after FD1 is merged.

## Observation 121: "Manage" becomes "Organize": tiles on or off and their order, nothing fixed (14 December 2026)

The owner, after two screenshots of the Folders window (opened by "Manage" on the home) with a red box round its lower part ("Name of a new
section · Its question (optional) · Add" and "Your slides and pages" with a section chosen for each slide): "What is the purpose of this
section? I'm unable to understand." Then: "Okay, here is what I want: This section: there is nothing fixed. Even organization,
chargeback, projects, people, everything is an example that was created as part of [the first company]'s test case, but as a user, I
should not be able to make anything fixed. Rename this "Manage" as "Organize" (as an icon) and move it to the top right, next to
"Recently Deleted" and "New" in the same row. Clicking on that in this pop-up allows users to switch off a tile or switch on a tile, and
reorganize the sequence of the tile. That's it. Keep it simple. All tiles on the main screen: the user should be able to remove and
delete, even if it's defaulted from an app. Any questions?"
Asked, the owner chose:
- the pop-up's other parts (a new section with its question, "Your slides and pages", the hidden pages' "Put back"): **"Out, still
  reachable"**: deleted from the pop-up's code; a new section is the home's "New folder", a slide is moved by its own three dots, a hidden
  page comes back from Recently deleted;
- a tile that came with the app, deleted: **"To Recently deleted"**: like any document, seven days there to be put back, then gone;
  Settings' "Bring back the original" can still restore the app's version;
- when: **"Its own step after U14"**: step **U15**, before S18.
So: "Organize" is an icon at the home's top right, beside Recently deleted and New (in observation 120's one row); its pop-up lists every
tile of the home, each with its on/off switch and its place (drag or arrows), nothing else; no tile is fixed: every tile, the app's own
included, can be switched off, removed and deleted. Status: planned (U15).
   **Addendum (the owner, 14 December 2026, with a screenshot of the home: a red box round "Manage" and a red arrow to the right, to
   Recently deleted and New)**: "Manage also moves there, but as an icon. Don't include text. Show text when the user hovers the mouse.
   Rename, manage > Arrange Home Page". So the name is **"Arrange Home Page"** (not "Organize"): an icon only at the top right beside
   Recently deleted and New, its name said on hover (and to a screen reader); its pop-up is titled the same.

## Observation 122: the folder cards compact (14 December 2026)

The owner sent a screenshot of the home with a red box round the row of folder cards ("Test · Empty", "+ New folder"): "Also, the
folders Section tiles make it compact, like the Madahouse theme best practice size. The current size is not aligned, and it's too big.
Keep it compact." So, in step U15 (with "Arrange Home Page", which moves "Manage" out of this row): the folder cards and "New folder"
drawn to the house book's sizes (`docs/reference/house-principles.md`: one control height 32 or the row 28, text 14 and 12.5, corner 9,
gaps from `--sp-*`), one compact line each (the folder's icon, its name, its count on the same line), aligned with the row above; no
larger than the book says. Status: planned (U15).

## Observation 123: no "More" on the top bar; every icon shown on every page (14 December 2026)

The owner sent a screenshot of the home's top bar with a red box round its three dots (More): "Lastly, remove this three-dot. I don't
want this more option, its not user friendly. There is enough space on the top. Always show all icons on every page." Asked how far the
removal goes: "Don't hide them under three dots. What I am requesting is to show them: show all available options in that row." On a
phone: "Smaller icons, one row". So, in step U14: the bar's More (U7, decisions 1328 to 1333) is deleted, with nothing hidden behind it;
every icon a page can use stands on the bar itself in its order (pencil, Present, Download, Saved views, Needs attention, Upload, Compare,
Actions and decisions, Full screen, My dashboard on the home, then Theme and Settings), each named on hover; on a narrow screen they
shrink (tighter gaps) and stay one row (the bar may scroll sideways), never a menu. `PORTAL.barplan` decides it (no `more`). This
replaces observation 91's "under one More". Status: planned (U14).

## Observation 124: on a phone and a tablet, icons without words so a row stays one row (14 December 2026)

The owner: "On phone and iPad, based on their screen size, wherever it is possible to show relevant objects as an icon without texts, so
that everything stays in the same row." A standing rule for every row of controls in the app (the top bar, the home's row, a page's
filters and tools, the editing screen's top line and insert bar, a panel's head, the tabs and steps strips): as the window narrows, a
control that has an icon drops its words (still named on hover and to a screen reader) before the row would wrap; a row of controls
never runs onto a second line. Planned: U14 applies it to the rows it builds (the top bar, the home's row); a step **U16** after U15
sweeps every other row of controls in the app with one shared rule. Status: planned (U14, U16).

## Observation 125: Your data sources, a place to act on data (14 December 2026)

The owner sent a screenshot of "Your data sources" with a red box round "The portal's own" (Chargeback lines, Budget, Tickets file, People
roster, Project plan, List of CHRs, each with "Open its page"): "Why do I have these options in Data Sources when I can go to those pages
directly from homepage tiles? Isn't it a duplicate? What is the objective of having them in Data Sources?" Explained: a source is a data
file, not a page (one file feeds several pages; Budget has no tile); its line says what it holds; "Open its page" alone duplicates the
home. Chosen: **"A place to act on data"**: each source keeps its line (the file, its rows, when loaded) and gets its own actions in
place of "Open its page": Newer file (Replace or Add), Watch a folder / Choose from my drive (U12, U13), and the pages that use it (each a
link); one place to keep all data up to date. Planned as step **U17**, after U16 and before S18. Status: planned (U17).

## Observation 126: no special "My dashboard"; "Send to…" any dashboard (14 December 2026)

The owner sent a screenshot of the home with the bar's More open (Actions and decisions, Full screen, a red box round "My dashboard")
and a red box round the tile My dashboard ("0 KPIs and components on it"): "I feel it's a duplication having my dashboard in these two
places when I already have an option called "New" to add a dashboard or a presentation. Do we really need these two options?" Explained
(My dashboard collects tiles sent from other pages; New makes a dashboard one builds; the More entry is only a shortcut), the owner: "I
agree with you. Remove that dashboard option from the top row, and also remove this special at all. I should be able to send any KPI from
any dashboard to the tile I created on the homepage as new. For example, on the homepage, I may create a new dashboard, and from an
existing dashboard, I should be able to send any tile to this one of the dashboards on the homepage (like we have the send-to option in
slides). Let's keep it simple. The separate special My Dashboard is confusing for users." Asked how far: **"Delete from the code"**. On
the existing My dashboard: "What I'm saying is, I don't want this section. If a user wants to join multiple KPIs from different
dashboards, the user can always create a new dashboard. From an existing dashboard, the user should be able to send to an option. I
don't want the special section at all."
So, step **U18**: My dashboard and everything special about it deleted from the code (its tile and page, its bar shortcut, its words,
stored setting and checks); a tile's "Send to…" lists every dashboard of the home (made with New or brought in), as a slide's Send to
lists presentations, the tile landing on the chosen dashboard live from its page; a browser whose My dashboard held tiles keeps them
once as an ordinary dashboard (nothing lost; an empty one simply goes). Planned after U17, before S18. Status: planned (U18).

## Observation 127: a folder linked to any dashboard (14 December 2026)

The owner: "From U13, where is the option to link a folder to a given dashboard to upload a file? I don't see that option. Where is it?"
Answered: as built (U12, U13), "Watch a folder" / "Choose from my drive" stands only on a dashboard made from one's own file and on its
line under "Your figures" in Your data sources; the dashboards that came with the app (Chargeback, Projects, People, Ops KPIs) have only
the Upload icon on their page. So, in step U17 (observation 125): **every source, the portal's own included**, gets Watch a folder /
Choose from my drive in Your data sources, and **every dashboard** has it beside its own Upload (Newer file), through U12's and U13's
rules (`PORTAL.watch`, `PORTAL.drive`) and the source's own reader (the portal's readers for its own sources). Status: planned (U17).
   **The rule (the owner, 14 December 2026)**: "Include this missing as a build. This is an important option for the dashboard. This
   option to upload a file cannot be for a dashboard that consists of KPIs from multiple dashboards." Proposed and chosen ("Yes, build
   it this way"): **a folder or an upload belongs to a source (a data file), never to a collection of tiles.** A dashboard with one source
   (Chargeback, Projects, People, Ops KPIs, a dashboard from one's file) has Newer file and Watch a folder / Choose from my drive beside
   its Upload, acting on that source; a dashboard made of tiles sent from other dashboards (U18) has no upload and shows "Figures from:
   …" with each source a link (each kept up to date where it lives); a mixed one acts on its own file only. Every source has the folder
   link in Your data sources. In step U17.

## Observation 128: a chart block on a home tile is the chart alone (14 December 2026)

The owner sent a screenshot of the home with Chargeback's tile holding two chart blocks: a green box round the bare small chart (the
tile's own), a red box round "Charged back per month" added with "+ Add a block" (its title, Measure as icons, Split by, Chart: Columns ·
Line · Area, the open arrow, the legend): "Thanks, I was able to play with this, but here is my observation. When I add, it is adding the
entire KPI tile. I think it looks overcomplicated. What I wanted is just to add the graph and the numbers, not the filters, not the
selection of chart types, and not the title of the chart. Maybe the title of the chart on the bottom. It's too much to show graphs. What
do you think?" Proposed (the chart with its figures, its name as a small caption underneath, the legend only when split, no controls; a
click opens its dashboard) and the owner chose **"Yes, but no legend either"**: a chart block on a home tile is the chart drawn live with
its figures and its name as a small caption under it; no title on top, no Measure, Split by, chart-type buttons, open arrow or legend; a
click on it opens its dashboard; number blocks unchanged; blocks already added take the bare look by themselves. In step **U15**.

## Observation 129: a figure block added to a home tile counts up as the tile's own (14 December 2026)

The owner sent a screenshot of the home with a green box round two figure blocks added to Chargeback's tile (a change between two
months, an amount): "I added these two blocks. Why are numbers not animating?" Found: the tile's own big figure counts
up (`runTo` in `templates/views/home.js`, which holds back for a reader who asked for reduced motion), but a block added with "+ Add a
block" (N11) is drawn at once. So, in step U15: every figure block of a home tile, added or the tile's own, counts up by the same one
rule (`runTo`), when it comes into view, with the same reduced-motion rule. Status: planned (U15).

## Observation 130: turning blocks of one's own, figures and charts (14 December 2026)

The owner sent a screenshot of Chargeback's tile while arranging, with green boxes round its "Figures, turning" block (the big figure,
a monthly average, and the row of small figures under it): "I need the capability that you have developed in the test scenario
where I have multiple tiles, and as it moves from one tile to another, the top number animates. The user should be able to add any
tiles. This is a very interesting feature. The same with graphs: the user should be able to add multiple graphs where it keeps changing.
You get what I'm saying? Is it too complex to add?" Proposed and chosen ("Yes, its own step after U15"): in "+ Add a block" (N11), several
figures ticked from any dashboards can be a **turning** block (one big figure at a time, each counting up, the small figures under it;
figures added, removed and reordered inside the block); several charts ticked can be a **turning** block (one chart at a time, drawn bare
as in observation 128, on the same beat, small dots to jump); on any home tile, any number of them; reduced motion respected. Step
**U15b**, after U15 and before U16. Status: planned (U15b).

## Observation 131: on a small window controls keep their compact size; only words become icons (14 December 2026)

The owner sent a screenshot of the home in a narrow window: the top bar's icons on a second row under "Madav Studio" as large squares;
the home's row (green box round All · Dashboards · Presentations as large icon squares, "Recently deleted 4" and "New" as tall
buttons); the folder cards ("Test", "New folder", "Manage") large: "When the screen size is small, why are these tiles becoming so big?
They need to remain compact at their original size. Just text becomes icons. They look very odd. Same with folders. Don't change the tile
size and make it look odd. Always, based on the screen size, they should look premium, professional, and organized."
So, everywhere (with observation 124): **as the window narrows a control keeps its compact size (the book's 32 high, its corner, its
gaps); only its words go, leaving its icon**; no control grows taller or wider on a narrow window (a touch screen may keep a larger
touch area without drawing a larger control); a row stays one row (the top bar never drops to a second row under the name); folder
cards and tiles keep their compact size, fewer to a row. In **U15** for the home's row and the folder cards (the home), in **U16** for
the top bar and every other row of the app. Status: planned (U15, U16).

## Observation 132: the band as a small canvas of one's own objects (14 December 2026)

The owner sent a screenshot of the front page's band being arranged (the logo and the M mark each with upload and delete, the text box
"Madav Design Studio" widened across the band): "One small addition to the hero section: I should be able to add more text boxes,
divider lines, and icons. Right now, it only allows me to add or upload a picture and change the text. I should be able to add more
images, more than one icon, divider lines, and more than one text window. The user should be able to organize however they want to show
their hero section. Make it easy to add and modify all the added objects. The user should be able to resize all the objects
horizontally, vertically, and proportionally." Proposed and chosen ("Yes, its own step after U15b"): the band is a small canvas of the
**slide's own engine**: its pencil opens it with a small insert bar (Text · Picture · Icon · Line), any number of each; every object has
the slide's eight handles (sides: horizontally or vertically; corners: proportionally), moves with the smart guides, its card in the
panel (text style, colour, picture, icon, line), Delete, Duplicate, one Undo; the logo, the M mark and the text box become ordinary
objects (nothing lost); downloaded files draw the band as arranged (U11's `PORTAL.filelook.band`). Step **U15c**, after U15b, before
U16. Status: planned (U15c).

## Observation 133: the eye list everywhere, without the editing screen (14 December 2026)

The owner sent a screenshot of People on the dashboard's editing screen with a green box round the top line's layers icon ("Everything
on this dashboard", each tile with its eye): "This is an interesting button which is only available in change mode. Show this icon with
an eye icon even on the previous screen. That way, the user can hide and unhide tiles without going to change mode. Also, bring this
icon even on the home page, where, by clicking on that, the user should be able to hide and unhide the presentation or dashboard tiles on
the home page. It's super easy and quick for the user to unhide and hide temporarily when they're presenting or whatever. Also, once you
go inside the slides or presentation window, the same button where the user can quickly hide and unhide tiles on the screen."
Asked, the owner chose: on the home, **"One icon, one list"** (the home's "Arrange Home Page" icon opens this same list: each tile with
its eye and a grip to reorder); when: **"Its own step after U15c"**: step **U15d**. So: one icon (layers with an eye) and one list
(U3's "Everything on this …", `PORTAL.cards.list`) on a dashboard as it reads, on the home (it is "Arrange Home Page"), and inside a
presentation (its slides; a hidden slide stays in the presentation and is skipped when presented, as a presentation program's "Hide
slide"); each row an eye and a grip; kept; one Undo. Status: planned (U15d).

## Observation 134: Compare deleted (14 December 2026)

The owner sent a screenshot of People with a green box round the top bar's Compare icon and its menu open (Compare with: Nothing, A
year before, The months before, Two values): "Is there a real value of this option? Is it universally applicable for all dashboards, or
is it fixed based on the logic? If it's not a high value, I would like to remove this. Is it comparing files uploaded, different files,
and giving the KPI?" Answered: Compare (`LIVE.cmp`, `cmpSides`, `cmpPanel`, `#wg-cmp`, `#portal-cmp`) compares periods or members within
the same data by fixed rules, on every dashboard of the engine (not files against files); a tile of each measure on both sides with its
change and a ranked list of what moved most; moderate value, much of it already said (a figure's "▲ 1.1% on Sep", the "Compare two months"
chart, Needs attention). The owner chose **"Remove from the code"**: the Compare icon, its tile, its choices, its words in three
languages, its stored values and its checks are deleted; what stays: a figure's change on the month before, the chart form "Compare two
months" (a KPI's own form), Needs attention. In step **U18** (with the special My dashboard). Status: planned (U18).

## Observation 135: full screen readable on any screen (14 December 2026)

The owner sent a screenshot of Organization's page of slides in full screen: the sixteen slides as tiny cards in a narrow column in the
middle of the screen, their words unreadable: "When I click on full screen, why is the content becoming very small? When projected on a
big screen, on a big projector, this looks very, very, very, very tiny. Fix this so that it appropriately presents the data in the
correct pixel, when projected on a big screen projector, projected on a TV, or projected on a laptop, it should be dynamically adjusting.
Currently, it looks like shit."
Found: the bar's Full screen (`#portal-full`, `applyFit` in `templates/shell/views.js`) is "the whole page on one screen, without
scrolling": it shrinks a long page until all of it fits, so a page of sixteen slides becomes tiny. So: **full screen fills the screen
at a readable size**: the page takes the screen's whole width, scaled up on a large screen (a TV, a projector) and never below the size
it reads at on a laptop; a long page scrolls rather than shrinking; text, tiles and charts sized from the screen (one rule of the scale
from the screen's width and height, with a floor and a ceiling), the same on a dashboard, a page of slides and the home. Planned as step
**U15e**, right after U15 (it is what the owner sees when presenting), before U15b. Status: planned (U15e).

## Observation 136: one click adds; stacked bars without seams; a table with room round it (14 December 2026)

The owner sent a screenshot of Chargeback on its editing screen (orange boxes round the insert bar's Table, round two white lines across
stacked columns of "Charged back per month" in May and Jul, and round a new table's icons crowded into the tile's top right corner):
"Few observations: When I'm trying to add a table or a chart, I need to click two times on the icon below, check it, and fix it. If you
look at the graph, why is there a white line? The graphs are inconsistent in that position, or all lines should look super professional
and perfect. Review and fix it. When inserting a table, make sure the table is not inserted very close to the border of the type. If you
see it's difficult to click on those options (the three dots), leave enough space on the left, top, bottom, and right so it's
user-friendly for working on it."
So, step **U15f** (right after U15e):
- **one click adds**: a press of Table, Chart or a Text seed on the insert bar adds the thing at once (a default size in the first free
  place, chosen, its handles to size it); dragging the chip onto the page places it where it is dropped; the same on a dashboard and on a
  slide (D5's decisions 1364 and 1365, "the chip arms drawing; a second press adds", are replaced);
- **stacked bars without seams**: the parts of a stacked column or bar meet exactly at every size (no white line here and not there);
  any line between parts is one deliberate, consistent hairline everywhere or none; checked across forms (stacked columns, bars, areas)
  and in a downloaded file;
- **room round a table on a tile**: a table on a dashboard tile stands with the tile's padding on every side (left, top, right, bottom),
  its head icons and three dots inside it and never under the tile's own corner controls or edge, easy to click. Status: built (U15f).

## Observation 137: the right-hand panel open whenever the editing screen opens (14 December 2026)

The owner: "Also, when a user clicks on Change, always show the right bar. Don't wait until the user clicks on the top-right bar. By
default, show the right bar, but the user can hide it using that icon." So: whenever the pencil opens the editing screen (a dashboard, a
slide, a page), the right-hand panel stands open at once (with nothing chosen: the page's own card, e.g. "Dashboard"); the top line's
panel icon hides it and shows it again; it opens again the next time the editing screen opens. In step **U15f**. Status: built (U15f).

## Observation 138: added figure blocks still not counting up; an Animate choice per block (14 December 2026)

The owner sent a screenshot of the home (after U15, preview version 77) with an orange box round Chargeback's two added figure blocks
(a change between two months, an amount): "I still don't see them getting animated. Also, when adding these blocks,
give a small option to the user about whether he wants animation or not in the same block option. Not all users may want to have
animation, but fix the animation." So, in step **U15f**: find why U15's count-up (decision 1427, `runTo` counting when in view) does not
show on the added blocks in the published app (check in a real browser on the published copy, at the top of the page and below the
fold, light and dark), and fix it; then every figure block gets an **Animate** switch in its own options (where its size icons and cross
stand while arranging, and in "+ Add a block"), on by default, kept with the block; off, the figure stands still. Status: built
(U15f).

## Observation 139: the top bar in full screen the same as everywhere (14 December 2026)

The owner sent a screenshot of Chargeback in full screen (after U15e) with an orange box round the top bar: the bar tall, and in the trail
a huge two-by-two document icon standing over the word "Chargeback", the bar's icons large: "Get this fixed in full screen. All pages are
not consistent. Look at this full screen inside a dashboard. The top hero or top row section looks completely shit. It's not consistent.
Get it fixed." So: in full screen the top bar is the same bar as everywhere (one compact row: the mark, back and forward, the trail with
its small icon inline before the name, the icons at the right), only scaled as a whole by U15e's one rule; the trail's document icon
(U14, `PORTAL.docicon`) is the trail's small size inline on every page, never a large block; the same on the home, a dashboard and a
page of slides, in and out of full screen. In step **U15f**. Status: built (U15f).
   **Addendum (the owner, the same day, a second screenshot after Escape)**: "Even after Escape and exiting from full screen, it's not
   returning to a normal window. Looks like complete shit." Found by the coordinator: not full screen's: U14's trail icon
   (`PORTAL.shell.crumbIcon`, `templates/shell/archive.js`) puts a chosen icon's drawing in the trail with no size set, so it draws at
   its natural size above the name and the bar grows tall, in any window. Sent to U15f first: the trail icon inline at the trail's text
   size, the bar one row everywhere.

## Observation 140: D5's two leftovers deleted from the code (14 December 2026)

Asked at the end of section 16 (S18 described them): two pieces the studio frame left behind, which no screen shows: (1) the hidden
shortcut `PORTAL.shell.bar.add()`, which opens the engine's full "A new chart" window straight from a dashboard being read (no button
reaches it; its button says "Add to the slide", wrong on a dashboard; about 22 lines of the walkthrough use it to reach that window);
(2) `templates/ribbon.js`'s "Size and position" (X, Y, W, H in inches) and "Arrange" (Copy the look, As the theme has it, Copy, Paste,
Duplicate, Remove) sections, which no place shows (the same actions live in the editing screen's panel and top line). The owner chose
**"Delete both from the code"**: their code, words (three languages) and the checks that use them, the walkthrough's lines brought to
reach "A new chart" through the pencil and the insert bar's Chart; nothing on screen changes. A small step in section 17, briefed by its
coordinator. Status: built (D6).
## Observation 141: L1's open questions, what follows and the controllers' looks (14 December 2026)

Asked by section 17's coordinator (`session_01R7sWUNGLHdakHF49a5GkEt`) before L1's worker starts, as plan section
17's row asks ("which properties follow first; the controllers' looks"), the owner chose:
- **What follows first**: "The mock's set": place, size, turn, fade (opacity), colour and text size; a figure that counts; a live
  chart's month and lit member (the location-mix case). A line drawing itself and travelling a path are L2's (recipes); a thing's whole
  look is L3's (looks).
- **The controllers' looks**: "As in the mock": the Slider a thin track with a round knob and the value's name above; the Dial a ring
  with a turning mark; the Play bar a play button and a line of months; Chips a row of the app's chips; in the slide's design theme
  colours. Status: built (L1, DTCKit/DTCKit#256).

## Observation 142: merge each section 17 step once it passes its checks (15 December 2026)

Auto mode refused the coordinator's merge of D6 (#255) into main; asked "May I squash-merge #255, and merge each later section 17 step
the same way once it passes its checks?", the owner chose **"Merge this and later steps"**. So section 17's coordinator merges each
step after its checks, as section 16 did (observation 22, 115), without asking again.

## Observation 143: L2's first lists of When and Then; the insert bar's words in French and Spanish (15 December 2026)

Asked by section 17's coordinator after L1's merge (DTCKit/DTCKit#256), the owner chose:
- **L2's lists** (plan section 17's open question, "the first lists of When and Then"): **"Longer lists"**: When: the pointer is over it,
  it is clicked, the slide comes in, the pointer moves across the slide, a value changes, it is dragged, after another recipe ends; Then:
  grows, glows, counts up, turns, travels a path, changes colour, draws itself, fades, shakes, blinks, shows or hides another thing. Kept
  with the On click there is today. Status: built (L2).
- **The slide's insert bar in French and Spanish** (L1's report: with its ninth chip, Controller, at 1440 with the panel open the bar is
  a few pixels too narrow there, so every chip takes its word's width instead of 64): **"Shorter words"**: shorter French and Spanish
  words for Ask Madav so all nine chips fit at 64. Status: built (L2).

## Observation 144: steps on how to use each new capability of sections 17 and 19 (15 December 2026)

The owner, to section 17's coordinator after L2's merge: "For section 17, since this is not a normal capability, I want you to prepare
steps on how to use these functionalities. This is applicable for all steps or features that you will develop in sections 17 and 19.
Can you take this as part of your instruction?" So every step of sections 17 and 19 that adds something a user does comes with plain
steps on how to use it (where to find it, the clicks in order, what you see), written for the owner and the users; written for the steps
already merged (L1, L2; D6 changed nothing on screen) too. Every brief of sections 17 and 19 asks its worker for them; every handover
passes this on. **Where (the owner's choices, 15 December 2026)**: asked where, the owner chose **"Inside the app too"** (a guide document
and something in the app beside it); asked its look, **"A Help list in More"**; told the top bar has no More since observation 123 and
takes no new icon by observation 91, the owner chose **"A Help icon on the top bar"**: one ? icon at the right of the top bar (an
exception to observation 91 granted by the owner) opening a "How to" list in a panel: each new feature of sections 17 and 19 with its
numbered steps (where to find it, the clicks in order, what you see), in three languages. The same steps stand in a guide document in
`docs/`. Built first as step **H1** of section 17 (the icon, the panel, the entries for L1 and L2); then every later step of sections
17 and 19 adds its own entry. Status: built (H1).

## Observation 145: L3's looks and steps (15 December 2026)

Asked by section 17's coordinator (plan section 17's open question for L3, "how looks relate to steps"), the owner chose **"A step can
show a look"**: Looks stand beside Steps; each step may pick a look, so walking the steps moves between looks; a click or a controller can
also move between looks without steps. Status: built (L3).

## Observation 146: the Help as the application's user manual, interactive and beautiful (15 December 2026)

The owner, while H1's first worker was starting: "Make. Help icon on how to design in such a way that we will capture every capability
of this application in that help. We will start with 17 and 19, but we will go back and update all the past steps, which you don't have
to do now. You focus on 17 and 18, but build it thinking long term, as a user manual with examples, maybe with some real animation
pictures, and how to click. Make it very interactive, intuitive, and realistic, like the user is creating one, so make it really
beautiful. If you need Fable to do that, use Fable, but I want really amazing, super cool help documents."
So H1 is widened (its first worker, started on the narrower brief, was stopped before it pushed anything and archived): the ? opens
**the application's user manual**, designed from the start to hold **every capability of the app** (chapters by area: slides, dashboards,
data, presenting, files, settings, …), filled now for sections 17 and 19 (the owner's "17 and 18" read as the sections being built, 17
and 19; section 18 is the coordination rules), the earlier capabilities added later in a step of their own; each entry with examples,
**animated demonstrations that look real** (the user sees the clicks happen, as if creating it), how to click, and a way to try it;
interactive, intuitive and beautiful. The coordinator chose **Fable** for H1 (the owner: "If you need Fable to do that, use Fable").
Status: built (H1).

## Observation 147: the Help organised by where and what the user does, never by the build's steps (15 December 2026)

The owner, while H1 was being built: "When you are building this help, make sure it is very well organized for the user to understand how
to use it and where to use it. For example, playing with dashboard tiles: you show it in the dashboard. I will leave it to you, but make
sure it is organized well. Don't randomly structure it as each step. It should be user-friendly, and the user should be able to read it,
understand it, and use it. That is the whole purpose."
So the manual is organised by **where the user is and what they want to do** (a dashboard's tiles are explained in the Dashboards
chapter, shown on a dashboard; a slide's motion in the slide's chapter), never by the plan's steps (no "L1", "L2", no section numbers
visible to users); each chapter reads in a natural order (first things first, then deeper); each entry's demonstration is drawn in the
place it is used. The plan step stays only as a hidden value for the guard test. Status: built (H1).

## Observation 148: scatter and bubble on a dashboard, a step of its own in section 17 (15 December 2026)

The owner's request, relayed by the restructuring coordinator (`session_01R7sWULVPJ11Cta4toawnNt`) on 15 December 2026: add the scatter
and bubble fix to section 17's plan as a step of its own (Norvelo faults 4 and 18; the other Norvelo faults stay for after section 19,
"Who owns what" in `docs/handoff.md`). The fault: on a dashboard, scatter and bubble draw every point on one upright line at the left and
the axis words run together ("0Gross profit (EUR) across 28,426,265"). Cause found by the fictional data session: the scorecard's `.wg-sc`
grid in `templates/styles/portal.css` overrides the scatter's `.wg-sc`; one class name used by two forms. Picture:
https://claude.ai/artifact/Q8hYTmcT5r3pnpT15iQbJ3 (fault 4 / 18). Test case: revenue against gross profit by country from the Norvelo
`sales-orders.xlsx` on `claude/fictional-data`, or any file with two measures. When merged, tell the restructuring coordinator and the
fictional data session (`session_01R7sWUKTLV8C1yMD8KhmXwF`). Planned as step **SB** of section 17, after H1. Status: built (SB).

## Observation 149: FD1 handed to section 17 (15 December 2026)

The owner, relayed by the restructuring coordinator (`session_01R7sWULVPJ11Cta4toawnNt`) on 15 December 2026: **"Hand FD1 to 17"**. FD1
(observation 114: on a dashboard made from a file, the map from a column of countries, "Set against: The budget" after an uploaded budget
file, the two-slider what-if on any two measures the user picks; brief `docs/briefs/FD1.md`; pull request DTCKit/DTCKit#242, branch
`claude/fd1-file-dashboard`, last merged main at fa74735, before D6; decision 1400 is FD1's) is now section 17's step to finish and merge:
merge main in (D6 and later touched `widgets/` kpi.js, chead.js, hand.js, heads.js, window.js), rerun the checks, publish the preview,
merge. FD2 (a budget file's own columns as groupings) and FD3 (a downloaded file's dashboard carrying the budget marks and the sliders)
are not part of it and stay on hold with the restructuring coordinator. When merged, tell the fictional data session
(`session_01R7sWUKTLV8C1yMD8KhmXwF`) and the restructuring coordinator. Planned after H1 and SB. Status: built (FD1).

## Observation 150: more Norvelo faults into section 17 (15 December 2026)

The owner's choice, relayed by the restructuring coordinator (`session_01R7sWULVPJ11Cta4toawnNt`) on 15 December 2026: these go into
section 17's plan as steps of section 17's coordinator (order and grouping its own; "wrong figures first" the restructuring coordinator's
advice). Pictures of all with what to look at: https://claude.ai/artifact/Q8hYTmcT5r3pnpT15iQbJ3. Found on the Norvelo dashboards
(`claude/fictional-data`, `sample/fictional/files/` as test data), each reproduced on main at b1d719a:
- **Wrong figures**: (19) split lines and side-by-side columns label each group with the total of all series (`q.v1`, widgets about line
  974): Revenue by channel, Oct 26 reads 13.57M (total) where Dealer is 7.40M; discount % Dealer line reads 15.74 where Dealer is 25.59%.
  (2) an average counts an empty cell as zero (blanks stored as 0 when the file is read; `kpihost.js` averaged measure): 7 rows, 3 blank:
  card 41.4, true 72.5. (3) a column of one's own (`derive`, `views/sheet.js`) turns the averaged Score into a sum (41.4 -> 290) and brings
  back a filter that was switched off (Person).
- **Broken downloads**: (15) "This page as PDF" on a page with tabs opens no print window ("Failed to execute 'getComputedStyle'... not
  of type 'Element'"), and on the live page the last tab disappears, its tile moves under a new tab "Main" with a rename box left open;
  the built report lists "Main1 / Overview1 / Regions1 / + Tab" (shell `savePdf`/`reportHtml`). (16) "This page as a presentation file"
  fails on every dashboard made from a file: present export `exportPage` reads `PAGES[id].title`, which only built-in pages have.
- **Slides**: (13) a live chart's tile head (form button, Measure and By pickers, arrow, "...") shows on a slide and in the show. (14) the
  "What changed" bridge ignores the millions setting everywhere (+29,299,013 instead of +29.3M), on the dashboard and the slide; other
  forms keep it. (12) a presentation has no sections of its own; the slide panel's "Where it stands > Section" lists the home's folders.
- **FD1's follow-ups** (after FD1 merges; brief points in observation 114): FD2, a budget file keeps its own columns as groupings (today
  the budget reader, and its Python twin, keep only seven known ones, so Norvelo's revenue is set against the whole budget, costs
  included: 602M against 279M); FD3, a file's dashboard downloaded as HTML carries the budget marks and the chosen sliders.
Everything else on the Norvelo list stays until after section 19. Tell the restructuring coordinator and the fictional data session
(`session_01R7sWUKTLV8C1yMD8KhmXwF`) as each merges. Planned as steps NF1 to NF4, FD2 and FD3 of section 17. Status: built (NF1 #260, NF2 #261, NF3 #263, NF4 #265, FD2 #266, FD3 #268).

## Observation 151: the Help, the user's bible for every feature (15 December 2026)

The owner, after trying H1: "The help section that was developed is awesome. Every capability that gets developed, which is not
straightforward for the user to understand, add it here. Technically, this help becomes the bible for the user to understand every
feature. I will leave it to your judgment to decide what should go in and what should not. Going to help, don't add. Take care of every
small step. I think what you did with the slider and a couple of examples is a great initiative. Ask me questions if it's not clear."
Asked, the owner chose: **"My judgment, small steps too"**: the coordinator decides what goes in: every capability that is not obvious
gets an entry, and inside each entry every small click is spelled out (as the slider's); obvious things get none. And the features built
before section 17: **"Later, after 19"**: sections 17 and 19 add their entries as they are built; one step after section 19 fills in
everything built earlier. Every brief of sections 17 and 19 and every handover carries this.


## Observation 152: a dashboard kept in one's own drive, saved there on every change, and shared from it (15 December 2026; brainstorm, nothing decided, nothing built)

The owner, in the restructuring coordinator's session: "Why can't a file on Google Drive be accessed, or a dashboard that I create? Why
can't I keep a copy of that in Google Drive? Every time I change something, the change is then stored there. Also, I should be able to
share that dashboard with somebody else, and it should be able to retrieve from that common drive. Just thinking of different ideas."

What stands today: the app runs in the browser; what a user makes is one document with a version (`docs/workspace-contract.md`), kept in
that browser; Settings > Back up and Restore moves it by hand; U12 watches a folder a drive's program syncs and U13 picks a file from a
drive (both read data files in, neither writes). `docs/plan-data.md` does not cover keeping or sharing through a drive. Not planned in any
section. Asked only when the owner wants to take it further.

## Observation 153: Madav Studio at scale: storage, sharing and live co-editing on AWS (15 December 2026; a proposal, nothing decided, nothing built)

The owner: "Propose to me a proposal considering [Madav] Studio is one of the most frontier applications that will be used by 100,000
people... this is going to be part of that AI system... Madav.ai will be hosted on an AWS server, propose to me something: an industry
top-notch approach, not a short-term fix." Asked, the owner chose: many companies (each its own private space); the data in all three
places, the customer choosing (Madav's AWS storage, the customer's drive, the customer's own cloud account); live co-editing; Madav.ai's
sign-in. The proposal (a document): https://claude.ai/artifact/KYJzkb1pEyduAdfDa7rDuQ, in five phases (foundation, together, data at
scale, data choices, enterprise). It meets Madav.ai's rules recorded in `docs/plan-restructure.md` part 2 (a product's data kept on the
person's computer); Madav.ai's side is to be asked first. Builds on observation 152. Not planned; after section 19 at the earliest.

## Observation 154: keep my work in my drive, saved automatically, and continue on the phone (15 December 2026; recorded, built first after section 19)

The owner: "Maybe the simplest first build would be to give the application capability to back up to Google Drive, OneDrive, or any of
these data storage systems, and auto-save every 5 minutes. Next time, when I open this application on the phone, I should be able to
connect to that Google Drive and continue from there." Chosen: "Record it, after 19": the first build after section 19, as phase 0 of
observation 153's proposal.

What stands today: Settings > Back up is an ordinary download of one file (`<company>-backup-<date>.json`, `shell/documents.js`), made only
on a click; Restore replaces what the browser keeps; U13 signs in to a drive and reads files; nothing writes to a drive; the app does not ask
the browser to keep its storage permanently.

The shape proposed (to be asked again before building): connect once in Settings (Google Drive, OneDrive), the narrowest permission (only
the files the app made); save a few seconds after the last change and every 5 minutes as a safety net, only when something changed;
"Continue from my drive" on another device; a newer copy from another device asked about, never silently overwritten; a status line
("Saved to Google Drive, 10:42"); dashboards saved each time, data files only when they change. Needs the one-time registration with each
drive's maker that U13 needs (a public app id, never a secret). About 3 to 5 steps, on U12 and U13.

## Observation 155: the first drive's public ids into the company settings (15 December 2026)

The owner's word, relayed by the restructuring coordinator (`session_01R7sWULVPJ11Cta4toawnNt`) on 15 December 2026: set the first
drive's values in the company settings (`company.drives`, the entry with way "picker"; `docs/company-settings.md`, "Choose from my
drive"): the web client id, the browser key and the project number the owner registered (public by design: the permission `drive.file`
only, the client's origin https://dtckit.pages.dev, the key restricted to https://dtckit.pages.dev/* and the picker API; no secret made
or copied). Leave the second drive's entry as it is (the owner: "Ignore it for now"). Checked by section 17's coordinator: the settings'
rule (`engine/company.py` `drives`) keeps all three and the drive turns ready. Built as step **DR** of section 17, right after NF2 (one
change of `portal.config.json` and the build); then tell the restructuring coordinator so the owner can try "Choose from my drive" on a
phone at dtckit.pages.dev. **The owner's direct word** (asked by section 17's coordinator, since U13's guard `tests/test_drive.py`
said the ids are "never in the repository by a step"): **"Yes, put them in"**; the guard is brought to it (the first drive ready with the
owner's ids, the second unset, a secret's shape still refused). Status: built (DR).


**Observation 154, built now (15 December 2026)**: the owner, after the list of what the build gives ("Perfect, let's proceed. Can you do
this parallel to the 17th section?"): built now, in parallel to section 17, by the restructuring coordinator (step DS1, brief
`docs/briefs/DS1.md`, branch `claude/ds1-drive-save`); only the first drive (Google Drive, registered and set in the settings by step DR).
What the owner was told it gives: one switch in Settings, "Keep my work in Google Drive"; saved into the owner's own drive a few seconds
after each change; "Continue from my drive" on the iPhone; computer and phone each picking up the latest copy; a newer copy from the other
device asked about, never silently overwritten; a status line ("Saved to Google Drive, 10:42" / "Not saved: offline"); the cloud drive's
file picker on computers too (beside Watch a folder); the data going from the browser straight to the owner's drive, never to Madav. Not in
it: two people at once, sharing managed by the app, files over 200,000 rows.

## Observation 156: making things by plain English, without a model (15 December 2026; brainstorm, nothing decided, nothing built)

The owner: "One of my wish lists for this application is to give the user an unbelievable experience and the capability to innovate, which
[the office programs] cannot give in such an intuitive, interactive way. That's my target. What we built is also not easy. The user has to
understand how to just implement a slide bar: go here, click there, click there, do that. It's not that straightforward. What are the
different ways the user can explain in simple English, and this application engine is able to understand and create without using a
model but can use the internet? What are the ideas?"

Ideas proposed (none chosen yet): (1) a sentence box that suggests only the words it knows (the file's own names, things, actions, when)
and shows what it will make before placing it; (2) fill-in-the-blank sentences with chips; (3) every object described in an editable
sentence, both ways; (4) a library of named recipes searched by meaning, with live previews, new recipes and synonyms fetched from Madav's
library; (5) suggestions from the data by fixed rules (dates: a timeline slider; countries: a map; targets: a gauge); (6) do it once,
name it, reuse it; (7) business questions in a fixed grammar ("top 5 products by revenue in 2026 vs 2025"); (8) voice through the device's
own dictation; (9) rough drawings recognised as controls; (10) the internet as a source, not a brain (public tables, a website's colours,
icon libraries, synonym lists); (11) twenty questions; (12) one command bar. Advised: 1, 3, 4 and 5 together. Overlaps section 17's L6
(the phrase box): extend it, never build it twice.

## Observation 157: ideas 3, 4 and 5 chosen; a library that updates itself, offered without annoying (15 December 2026; captured, nothing built)

From observation 156 the owner keeps **3 (every object explained in an editable sentence), 4 (a library of recipes with previews) and 5
(suggestions from the data)**: "3, 4, and 5 are good options where the user just has to select." How the owner wants it managed:

1. "I will continue to add more animation options. Today, we have, I think, a slider and a couple of options, but tomorrow we may have
   many, many. Every time an option is added, these libraries need to be updated with all possible combinations. It should be
   self-updated, even the library, rather than me remembering and doing it."
2. "A very user-friendly way of giving this option to the user without annoying him. At the moment the data is loaded, or the moment the
   dashboard is created, a tile is added. The user should get this in some kind of way where he can pick and choose, see the preview, and
   then cancel it out and continue the regular way. We have to make it a very, very nice user experience."

Proposed (to be confirmed): one register where each capability (a control, an action, a block) describes itself once (its words, what
data it needs, what it can drive, its preview); the build script makes the library, the sentences and the suggestion rules from it, every
valid combination included; a check fails when a capability has no description, so nothing is forgotten. Built on section 17's L2, L4 and
L6, never beside them.

**Observation 157, the owner's choices (15 December 2026)**, on the mock https://claude.ai/artifact/9KAZk8tnw2dFop6exfBZNN: where the ideas
appear, **"Marker on tile"** (a quiet "✦ 3 ideas" on the tile, a short list beside it on a click); how many, **"Top 3, 'more' for the rest"**.
Asked: the preview style (on the real tile, or small cards) and when to build (advised: the self-updating register early in section 17,
before L2; the ideas on screen after L4 and L6).
Then chosen: the preview **"On the real tile"**; and **"Yes, two parts in 17"**: part 1, the self-updating register (each capability
described once; the library, the sentences and the suggestions made from it by the build; a check that fails on a capability without its
description), early in section 17 before L2; part 2, the marker on the tile with the top 3 ideas, previewed on the real tile, with ideas
3, 4 and 5 (the sentence, the library, the suggestions), after L4 and L6. Handed to section 17's coordinator.
The owner asked again (15 December 2026): "Did you take care of updating this library every time I add new animations?" Firm
requirement of part 1: every capability built from then on carries its description in the same step, a check refuses one without it, the
library, sentences and suggestions are made from the descriptions by every build; the capabilities that stand before part 1 are described
once inside part 1. **Planned by section 17's coordinator (15 December 2026)**: part 1 as step **RG1** (after FD3, before L3, since L2 was already built; L1, L2 and FD1 described in it), part 2 as step **RG2** (after L6, Fable). Status: built (RG1, DTCKit/DTCKit#269; RG2, DTCKit/DTCKit#274).
**Part 2: built (RG2), 15 December 2026** (plan section 17, "RG2. Ideas offered without annoying"; decisions 1684 to 1699): the marker on the tile and beside a slide's thing, the top 3 with their reasons, the preview on the real tile, Apply with one Undo, Not now, More ideas with the search, the sentence (idea 3), the library searched (idea 4), the suggestions from the data with their reasons (idea 5), all made from RG1's register.

**Observation 154, a fault found by the owner (15 December 2026)**: a screenshot of the Chargeback page's top line, the red mark around
"Watch a folder" and the new "Choose from my drive" beside it; the owner: "What the hell is this?" The button's cloud icon is drawn
unstyled (a huge black cloud) and its label wraps on three lines and overflows the button. Sent to DS1's worker as a fix (branch
`claude/ds1-fix-drive-button`): the icon through `PORTAL.icons` at the button's size and colours, one line, the same as "Watch a folder",
checked everywhere the button stands, and a walkthrough check that measures it.

## Observation 158: the open questions of Y1 to Y4 (15 December 2026)

Asked by section 17's coordinator after RG2's merge (plan section 17's open questions), the owner chose:
- **Y1** (live figures in sentences), which figures "Insert a figure" offers: **"Any dashboard's"**: every KPI of every dashboard and
  page, this one's first; the figure stays live and follows that page's filters. Status: built (Y1).
- **Y2** (callouts on data points), when a filter removes the point: **"Hide, come back"**: the note hides while its point is filtered
  out and reappears when the point is back; a small mark on the tile says a note is hidden. Status: built (Y2).
- **Y3** (spotlight while presenting), the gesture: **"Double click"**: a double click on a tile spotlights it (enlarged to the middle, the
  rest dimmed); again, or Escape, puts it back; a single click still filters. Status: built (Y3).
- **Y4** (play through time), speed and start: **"1 s a month, on Play"**: about one second a month, playing only when Play is pressed;
  the speed can be changed in its card.
Status: planned (Y1 to Y4).

## Observation 159: pause (15 December 2026)

The owner, to section 17's coordinator at about 14:25 UTC: "Pause sessions". So Y1's worker (`session_01R7sWUMqxq4D7o9j55bSWDr`, started
14:19 UTC) was interrupted before it pushed anything, no other worker runs, the hourly check-in was removed, and nothing starts until the
owner says to go on. On resuming: Y1's worker can be told to carry on with `docs/briefs/Y1.md` (or a fresh worker started), then Y2 to Y4
(briefs written), Y5 to Y16, S19. The owner then (15 December 2026): "I am about to hit my credit limit. Let's wait for tomorrow's reset." So the pause holds until the owner's usage resets; resume only on the owner's word.
The owner, on the fixed pair (15 December 2026): "Change that tile from icon with text just showing the icon. With mouse over, show the
text. Both: Watch folder: show the folder icon. Choose from my drive: show cloud icon." On the page's top line only; added to the fix
(#267) by DS1's worker: icon-only buttons like the line's others, the words on hover and focus through the app's one tooltip.

## Observation 160: the Properties panel's head is too big and unorganised (15 December 2026)

The owner sent a screenshot of a slide's editing screen with an oval chosen and an orange box round the head of the right-hand
Properties panel: a shape icon alone on a row, "Oval", "On this slide", three icon buttons (copy the look, duplicate, remove) on a row of
their own, and a close cross alone on a further row, about 200 px tall; below it the first card's title "Text in the shape" is half hidden
under the head. The owner: "Why is this section so big and so unorganized?" Proposed by section 17's coordinator: the head as one compact
row (the icon and the name at the left with "On this slide" beside it in the small size, the three actions and the close at the right),
about 48 px, nothing of the first card covered, the same head for every thing chosen on a slide and on a dashboard (the one panel rule,
`PORTAL.panel`, observation 81 and N3). Asked when to fix it (see below). Status: captured. **The owner's choice**: "First, before Y1": a small step of its own (**PH1**) as soon as the pause ends, then Y1. Status: built (PH1).
Merged on the owner's word ("Merge it"): DTCKit/DTCKit#267, 414b1e7 (15 December 2026).

## Observation 161: living blocks on dashboards too; whatever can serve both, on both (15 December 2026)

The owner, to section 17's coordinator: "Also, take a note: I need these blocks also in dashboards on the bottom options. Wherever any
developments that you do can be used in both slides and the dashboard, feel free to add it."
So: (1) the living blocks (L4, L5, and the phrase box L6) are offered on a dashboard's editing screen too, on its insert bar at the bottom
(the "bottom options"), placed as tiles, filled from the chart's own chooser, playing and following the dashboard's filters; (2) a standing
rule for sections 17 and 19: **every capability that can serve both a slide and a dashboard is offered on both** (observation 90, one
application), without asking each time. Planned as step **LD1** (blocks and the other living-slides capabilities that fit a dashboard),
after PH1 and before Y1. Status: **built (LD1, 15 December 2026)**: the Blocks chip on a dashboard's insert bar, a block as a tile filled from the dashboard's own figures,
playing and following its filters; what else of the living slides fits a tile, and what does not, is written in LD1's entry of `docs/plan-editor.md`.

## Observation 162: control the speed of the living blocks' animation (15 December 2026)

The owner, to section 17's coordinator: "Also, include that I should be able to control the speed of these living blocks animation."
So every living block's animation has a speed the user sets, in the block's own card (one line: a few presets such as Slow, Normal, Fast,
and the time it takes, e.g. seconds for the whole play or per month/stage), kept with the block, on a slide and on a dashboard tile alike,
followed when read, presented, in Preview and in a downloaded file; one rule on L1's engine (the block's "Plays" follower's time), never a
second. Built in step **LD1** (with the blocks on dashboards). Status: **built (LD1, 15 December 2026)**: the Speed row of the Block card, on a slide and a tile alike.

## Observation 163: more living blocks, every possibility (15 December 2026)

The owner, after L4 and L5 were built, to section 17's coordinator: "I want to discuss more options for living blocks. I want more. This
is truly awesome." A discussion session (brief `docs/briefs/LB-ideas.md`) offered four families (change and comparison, races and
rankings, parts of a whole, time and rhythm) and asked which excite the owner most. The owner chose all four and wrote: "You have
brilliant imagination, and you know what can be achieved in HTML: every possibility. You know all the graphs that have been offered in
this application. I want you to propose every awesome possibility that can be included in the living blocks. I want it." So: the widest
list, not a short one, each block drawn live in one mock (`docs/history/mocks/living-blocks-ideas-mock.html`), in six families, each with
the data it needs and what is hard said plainly; the owner then picks. Touches `PORTAL.blocks` (`templates/blocks.js`, L4 and L5) and the
Blocks gallery. Nothing is built. The owner, while the mock was drawn: "Do not assume and skip any awesome things that you can bring to
life. Every possibility that you can think of can make awesome presentations and tiles." So nothing is left out for being close to a chart
the app already has, the mock grew to fifty-six blocks, and the owner names **tiles** beside presentations: living blocks on a dashboard's
tiles too, which observation 161 already holds (blocks on dashboards too).
**The owner's choices** (the mock, https://claude.ai/artifact/CTnHYUJVr7Qs7c32AqT85f): which blocks: "All 56, in waves": every block, a
family at a time, those that work with the data already there first, those marked in orange (days, hours, pairs, every row's own value,
or little left in a presentation file) last. Which family first: "All of it": no family before another, so the order is the session's
proposal to section 17's coordinator (steps L7 to L13), who plans and builds them after the steps already queued. Status: chosen; proposed
to the coordinator.
The owner then (15 December 2026): "And make sure each of these has the capability to change the color, control the speed, and has more
options for the user to change the design." So every new block, like today's twelve, carries in its own card: **Colour** (its colours
through the one colour component, `PORTAL.colour`), **Speed** (observation 162: Slow, Normal, Fast and the time it takes) and **design
options of its own** (what fits the block: its shape or the way it is drawn, labels and figures shown or hidden, how many members, the
order, the title), on a slide and on a dashboard tile alike (observation 161), each with its Help entry (observation 164). How far the
design options go is asked below. Status: captured.
Asked: how colour works (theme colours with each member's colour changeable; one palette a block; a palette and a highlight) and which
design options a block's card offers (Drawn as, two or three looks a block; Labels and figures, shown or hidden, their size and writing;
Members and order, how many and in which order; Motion style, one by one or together, once or repeating, a pause at the end). **The
owner's choice**: "I want everything you showed to be part of the design. Is it the best? Do you have more ideas?" So all of it: a block
starts in the theme's colours, its palette and any one member's colour can be changed, one member can be made to stand out; and its card
offers Drawn as, Labels and figures, Members and order and Motion style wherever they fit the block. Status: chosen (colour and the four
design options); more ideas offered below.
The owner: "Ask me your questions again." Asked again, with eight more ideas; **chosen, every one**: Colour: "All of it" (theme
colours, the palette and any one member's colour changeable, one member made to stand out). Design: "Drawn as (styles)", "Labels and
figures", "Members and order", "Motion style". More for the look: "One-tap styles" (a row of ready-made looks at the top of the card, one
tap restyles the block), "Colour by a rule" (a mark colours itself by a fixed rule: above or below a target, the largest in the accent),
"Pictures and icons on marks" (a member's own picture or icon on its mark), "Shape details" (roundness, thickness, gaps, and the block's
background). More for the story: "Pinned notes" (a short note on a mark or a moment, shown when the animation reaches it), "Ghost of
last period" (the period before drawn faintly behind), "When it plays" (as the slide opens, on a click, as a tile scrolls into view, with
the presenter's clicks), "Copy the look" (one block's design onto another; a design kept as the default for new blocks). For every living
block, today's twelve and the fifty-six, on slides and tiles, where it fits the block. Status: chosen; sent to the coordinator.
Asked what next, the owner: "More block ideas". A second batch of twenty-four was offered in words (not drawn, to spare the owner's
credit); **chosen**: "Add all 24". They are: change and comparison: a what-if lever (a handle dragged, the figures recalculated by a fixed
formula), a gap that closes, a head-to-head, ranges that breathe, an iceberg; races: balloons that rise, a photo finish, a medal table;
parts of a whole: a donut that pulls out a slice, a puzzle that assembles, a wall built brick by brick, a crowd of a hundred, circles
within circles; time: tree rings, a table of returning customers (hard: needs each customer's first order), a film strip, days since;
places: a globe that turns, a map that fills, countries that swell; stories: a zoom from whole to part, a chart that changes shape, a
story in steps, a checklist that ticks itself. Eighty new blocks in all. Status: chosen; sent to the coordinator as further waves.
Then "A third batch of ideas": twenty-eight more in words; **chosen**: "Add all, cousins as looks" (all planned; one that is a close
cousin of an earlier block becomes a look or an overlay of it, not a block of its own). Work and teams: a queue of tickets, a burn-down,
a board where cards move, a relay of stages, seats on the bench; money: where a euro goes, a budget that drains, the break-even crossing,
a snowball, pace to target; customers: a leaky bucket, a basket that fills, a wall of reviews (hard: needs a column of text); sizes: side
by side to scale, one becomes many, a height chart; time: a week of petals, a weather strip, sun across the quarter, a timeline that
zooms; the show: a curtain, guess then reveal, a flip card, a stamp, a magnifier, a wall of vital signs, signal bars, a crawl of
sentences. The owner then asked for a fourth batch. Status: chosen; sent to the coordinator.
The fourth batch, twenty-four in words; **chosen**: "Add all, cousins as looks". Classic charts brought to life: a box that opens (hard:
every row's own value), lollipops that pop up, layers that pile up, shares that rebalance, a rose that blooms, lines side by side, a
swarm that settles (hard: every row's own value), a punch card (hard: the time of each row), a bullet lane; tables that live: a table
that heats, bars inside a table; pictures: a shape that fills, tally marks, an abacus, a skyline; journeys and goals: a mountain to
climb, levels reached, badges that unlock, a streak, laps of a track, dominoes; maps: pins that drop, a glow of density (hard: many
places); and a style, not a block: Hand-drawn, among the one-tap styles. About 130 new blocks in all. The owner then asked for a fifth
batch. Status: chosen; sent to the coordinator.
The fifth batch; **chosen, all of it**: four last shapes ("Add all four": a live rate, one in so many, a stopwatch race, days of
stock) and ten ideas across every block: "Bring a chart to life" (one click turns a chart into its living block and back), "Save as a
video" (a block or a slide as a short film, so a presentation file plays the motion; hard), "Scenes" (several blocks playing as one
piece), "Blocks that listen" (a member pointed at in one lights in all), "Presenter's remote" (pause, replay, step by month, jump),
"Wall-screen loop" (a dashboard playing on an office screen), "Suit the figures first" (the gallery ranks the blocks that fit the
figures and says why another cannot be used), and "Compare, small form, says itself" (a compare switch on any block, a compact form for
small tiles, a plain sentence under each block). Next the owner chose "Choose the build order".
The owner then (15 December 2026): "Don't limit your innovations and imaginations. Don't just offer me variations. Think out of the box:
how users can create fantastic, beautiful slides and dashboards, something that no other tool provides. I want Model Studio to be an
outstanding and frontier application." (the studio's name as the message wrote it). So: ideas beyond blocks and their variations, for
what slides and dashboards as a whole can do that no other tool does; offered below. Status: captured.
Sixteen frontier ideas offered, all by fixed rules, no model; **chosen, every one**. A stage nobody else has: "Things that travel" (the
same member moves and changes shape from slide to slide, the camera flying through one world), "A slide you can question" (a click on a
figure during a show re-stages the slide around why, again and again), "One handle of time" (one handle moves every slide and tile to a
month; play relives the year), "Direct this slide" (one button stages order, focus, light and pacing). The room joins in: "Audience on
their phones" (a code, a vote or an answer, drawn live; needs the web address), "Draw your guess" (the line drawn by hand, then the real
one over it), "Phone as the remote" (next, back, pause, time, private notes), "Each reader's own figures" (one deck opening on the
reader's own country or team, by role). Beyond the screen: "A data film" (the deck playing itself, captions by rule, the browser's
voice, saved as a film; the hardest), "A scrolling story" (a dashboard as a page whose blocks play on scroll), "A code to the live
version" (on every still of a file or printout), "A deck that writes itself" (each data load, fixed rules pick the week's three things
and stage a slide each). Beauty: "Art made from the figures" (covers and backdrops from the data), "A living miniature" (a small drawn
world of the business moving with the figures), "Depth, weight and material" (real falling and colliding, tilt, glass, paper, neon),
"The sound of the figures" (a line as a melody, a chime at a record; off by default). Status: chosen; sent to the coordinator.
**The build order.** Asked what is built first and which frontier idea is the first showpiece, the owner: "I want everything to be
built in order that you feel appropriate, but I don't want to skip anything for later" and "All of it, I will let you choose the
sequence." So: one sequence holding everything chosen in this observation, nothing set aside or left for a later round; the order is
the session's, proposed to section 17's coordinator: (1) the shared card for every block (colour, speed, one-tap styles, the design
options, notes, ghost, when it plays, copy the look); (2) the first wave of blocks, change and comparison; (3) a slide you can question;
(4) one handle of time and the presenter's remote; (5) the next waves of blocks with bring a chart to life, suit the figures first,
compare, the small form, says itself, blocks that listen; (6) draw your guess, things that travel, direct this slide, scenes; (7) the
further waves of blocks; (8) the room: phone as the remote, the audience on their phones, each reader's own figures, the wall-screen
loop; (9) beyond the screen: a code to the live version, a scrolling story, a deck that writes itself, save as a video and the data
film; (10) beauty: depth, weight and material, art made from the figures, the sound of the figures, a living miniature; (11) the last
waves of blocks, those needing data most files lack among them. Status: chosen; with the coordinator. Nothing is built until the owner
says to start.
**A second round of frontier ideas** (the owner: "More frontier ideas"); sixteen offered, **chosen, every one**. Making: "Sketch to
slide" (rough finger drawings become real, filled blocks and charts; a limited set of simple shapes), "Paste anything" (a pasted table
lands as a finished living slide), "A look from a picture" (a photo's colours and mood become a proposed theme), "A design conscience"
(a score for every slide by fixed rules, a one-click fix, twelve stagings to choose from). Seeing: "The dashboard notices" (rules spot
a spike, a broken trend, a record; the tile pulses and says so), "A lens you drag" (a glass over any tile shows the same figures another
way), "Follow one thing" (one product or customer; the whole dashboard becomes its story), "A dashboard you dive into" (zoom into a tile
for more detail, again and again). Together: "A recorded tour" (the pointer and the voice, replayed on the live figures; needs the
microphone's permission), "A deck with memory" (decisions noted in the meeting; next time, what changed since), "The forecast game" (the
team guesses next month; the deck scores them), "A rehearsal coach" (timing and advice by rule). Reach: "The year, wrapped" (a playful
story of the period's records, streaks and biggest day), "A morning briefing" (sixty spoken seconds on what changed since yesterday),
"A tile that lives anywhere" (one live tile in a website or an internal page; needs the web address), "The weather of the business" (the
dashboard's light and sky showing the overall state). They join the one sequence after its step (10), in this order: making, seeing,
together, reach; nothing set aside. Status: chosen; planned by the coordinator as F17 to F32 in plan section 22, steps (11) to (14) of section 17's build order.
Asked whether mocking everything is a big build (the remaining eighty blocks: medium; the forty-two wider ideas as working demos: large),
the owner chose "Nothing more today": no further mock, the credit kept for building. The discussion rests here.
**LO1's three open questions** (asked by this session, which builds LO1, observation 168). (1) Which options each kind of block takes:
"I will let you decide. Always show, when a user picks a building block, only the relevant chart that that building block can be used
for, so that the user does not pick and choose wrong options." So the builder sets the table of kinds against options, and a block's
card shows only the options that fit its kind: one that does not fit is not shown at all (never greyed), so nothing wrong can be picked;
the table is listed in the step's report for the owner to change. (2) What a presentation file keeps of pictures, notes and the ghost:
"Keep all three, editable": pictures as pictures, notes as text boxes that can be edited, the ghost as faint shapes behind. (3) Where a
member's picture comes from: "Both: a column, else upload": a column of picture addresses in the data is used by itself; otherwise a
picture uploaded or an icon chosen for each member in the card. Status: chosen; sent to the coordinator for LO1's brief.

## Observation 164: the Help covers as many capabilities as possible (15 December 2026)

The owner, to section 17's coordinator: "And make sure to cover a maximum of these capabilities in help. I don't want any awesome
functionality available, but the user does not know how to do it."
So the Help rule (observations 144, 146, 147, 151) is widened: **every capability of sections 17 and 19 a user can use gets its Help entry,
by default**; "no entry" only for a pure fix that adds nothing a user does, with the reason written beside its line in
`tests/help_steps.json` (the guard refuses a `false` without a reason). And the capabilities already built in section 17 that have no entry
yet are covered by a step of their own, **H2** (after LD1, before Y1): among them "Choose from my drive" (DR, U13), a slide chart's "Open its
page" and "Back to the kept view" (NF3), "This page as PDF" with tabs and "This page as a presentation file" (NF2), the "What changed" chart
and the forecast in millions (NF3), a scatter or bubble chart (SB), a column of one's own (NF1), the controllers, and every option of the
cards added since H1, each checked against the manual. Status: built (H2). **Resumed** by the owner the same day ("try again and continue", about 15:55 UTC): PH1, then LD1, H2, Y1.

## Observation 165: carry on; use Fable wherever it helps (15 December 2026)

The owner, to section 17's coordinator: "Continue with your paused actions, and I have a 50% Fable limit reset. Wherever you need, use
Fable." So the pause (observation 159) ends; and the coordinator may choose Fable for any step of sections 17 and 19 where it helps (a
step whose quality rests on design, feel or a hard engine), not only where a row says Fable; Opus stays for small fixes. Written into
every later brief's model line.

## Observation 166: keep the living-blocks session open; a faster pace (15 December 2026)

The owner, to section 17's coordinator: "Don't close the living block session. I need to discuss more. Meanwhile, continue at a faster
pace to complete more in the next 2 days." So the discussion session `session_01R7sWUKaAGAzZ4Rv3VWW3pN` is never archived by the
coordinator; it stays open until the owner says it is done. And the coordinator works faster for the next two days (asked how, below). **The owner's choice (asked how)**: **"Three at once"**: up to three workers in parallel on steps whose files do not overlap, each
fully checked and merged one after the other (the later one merging main first); each worker its own block of decision numbers. This
changes plan section 18's rule 1 ("one worker at a time") for section 17's remaining steps (and is passed on to section 19's coordinator).


## Observation 167: parallel sessions must not mess each other up (15 December 2026)

The owner, to section 17's coordinator: "It is your responsibility to make sure parallel sessions do not mess up each other." The
coordinator found one real risk in its own set-up (three workers pushing to the one shared branch, from which each pull request is made, so
merging one step would carry the others' unfinished work) and changed it before any code was pushed. **The rules for parallel workers**
(written in `docs/handoff.md`, "Parallel workers", and in every parallel brief from now): (1) each worker builds on a branch of its own,
`claude/s17-<step>`, and pushes only there (its documents too); the shared branch `claude/charming-clarke-hi2dzl` holds the
coordinator's documents only; (2) steps run in parallel only when their files do not overlap (the coordinator checks the files each will
touch before starting it, and holds a step back when they would); (3) each has its own block of decision numbers; (4) merges into main one
at a time: before each, the coordinator merges main into that worker's branch (or asks the worker), rebuilds, and reruns the unit tests,
every check, the step's own walkthrough block and the blocks of the steps merged since it started; a conflict or a failure stops that merge
until fixed; (5) no worker publishes the shared preview while others run; the coordinator publishes it from main after each merge; (6) each
worker archived once merged (the owner's standing wish).

## Observation 168: the living-blocks discussion session builds the block steps (15 December 2026)

The owner, to section 17's coordinator: "Can't the session which created this living block proposal develop this in the separate branch?"
Asked how, the owner chose "Yes, after LD1 merges": the living-blocks discussion session (`session_01R7sWUKaAGAzZ4Rv3VWW3pN`) builds LO1 on
`claude/s17-LO1` as soon as LD1 is merged (both change `templates/blocks.js`), then L7 and the later block steps one at a time, each from
the coordinator's brief, each checked and merged by the coordinator; it stays open for the owner's discussions between steps (never
archived, observation 166); when its context grows long, a fresh session takes the next block step. Brief `docs/briefs/LO1.md` (decisions
1850 to 1899). Status: planned.

## Observation 169: every parallel session on its own branch (15 December 2026)

The owner: "Put it in your instructions: every parallel session runs in its own branch. I don't want everything running on main at the
same time." Written as a standing rule in `.claude/rules/checks.md` and `docs/reference/checks.md` ("Every parallel session on its own
branch"), in `docs/handoff.md` and plan section 18, and in every brief; observation 167's rules made permanent for every section and every
coordinator. Status: in force.

## Observation 170: more shapes on slides, a discussion (15 December 2026)

The owner, to section 17's coordinator: "Can you initiate a session where I want to discuss adding more shapes in slides?" So a discussion
session like the living-blocks one (observation 163): it builds nothing, offers what a presentation program has and what is missing from
today's 31 shapes, and ideas beyond them, mocks the candidates, asks the owner to pick, captures the choices, and sends plan rows to the
coordinator. It works on its own branch `claude/s17-shapes-ideas` (observation 169). Brief `docs/briefs/SH-ideas.md`. Status: discussion
started.

## Observation 171: more step options and more controller options, a discussion (15 December 2026)

The owner, to section 17's coordinator: "Also, initiate a separate worker session for me to discuss more step options and more controller
options. Make sure they have a good understanding of what has been developed." So a discussion session (builds nothing) whose brief
(`docs/briefs/SC-ideas.md`) lists what is built (steps, step looks, triggers, steps on a dashboard; L1's four controllers, six drivers,
eleven followers and three easings; L2's seven Whens and twelve Thens; L3's looks) and what is planned (Y6, Y7, F3, F4, F7, LO2's remote
and Scenes), asks it to try them in the preview and to open with a summary of what exists before proposing; it works on its own branch
`claude/s17-steps-controllers-ideas` (observation 169) and sends plan rows to the coordinator. Status: discussion started.

## Observation 191: entrances and exits on a step, the first build of the steps and controllers track (15 December 2026)

Step ST1 (observations 174 and 177; brief `docs/briefs/ST1.md`). Before building, the owner was told what would be visible (a thing that
shows in a step gets "Comes in" under "Steps · Shows in", its side for Fly in, "When": Together, One after another, Overlapping, a delay
and a length; played read, presented, in Preview and in a downloaded HTML page; kept in a presentation file as the format's own effects;
on a dashboard's steps too; Dimmed, Hidden and As they are unchanged) and asked the row's two open questions as selectable prompts:
- Should a thing also have a way of going out when its step is left: **"Both in this build"** (a second line "Goes out" beside "Comes
  in", the same ways reversed).
- Which entrances "Comes in" offers in this first build: **"The five plus more"** (Fade, Fly in from a side, Wipe, Zoom, Typewriter for
  text, and also Split, which opens from the middle, Rise, which comes up with a small bounce, and Draw, a shape's outline drawing
  itself; eight in all; Draw is kept in a presentation file as a wipe, and the download says so).
Status: building.

## Observation 200: a living block's figures cannot be changed where the owner looks (15 December 2026)

The owner, to the session building LO1, with a screenshot of a practice slide's editing screen: a "Before and after" block stands on
the slide (Oct and Jan, six members named by codes), nothing is chosen, and the Properties panel shows the slide's own cards (This
slide, Theme, Slide, Looks, Where it stands); nothing on the screen says how to change what the block counts. The owner: "When a
living block is added to a slide or to a dashboard, I don't have options to change the filters or the dimensions. It's just what was
added initially. Is it possible to give that flexibility?" What exists today: with the block chosen, its Block card has one row,
**Figures**, which opens the chart's own window (figures from, a measure, groupings, the months, filters); the row does not say what it
holds, so it is not found, and a filter or a grouping cannot be changed without that window. Touches the Block card (`blkCard` in
`templates/editor/blocks.js`) and what it asks of the engine (`PORTAL.farNew`, a block's `kpi`). Asked below. Status: captured.
**The owner's choices**. How it works: "Follow the same principles as any other chart that gets added. I don't want you to redesign the
options like we have it in any chart tile, whether it is added on a dashboard or on [a slide of the presentation]. In the top corner and on the left,
you have filters and chart types. Use the same codebase and logic, but only give users options that are relevant for this kind of
living block." So a living block carries a chart tile's own small head (its filters, its kind where a chart has its form, its three
dots), on a slide and on a dashboard's tile, drawn and worked by the chart's own code (`PORTAL.chead`, `PORTAL.farNode.head` and
`.dots`, the engine's filter rows), showing only what fits the block's kind; no head or card of a block's own for this. Which filters:
"Any column, several at once". When: "Now, with the options card". Status: chosen; built with LO1.
The owner then: "Make sure to apply this for all living blocks, not just the one I gave you. What I gave you was a reference example."
So for every kind of living block, on a slide and on a tile.
**The head on a dashboard's tile**. Asked whether a block's tile should also carry a chart tile's small head, the owner: "Can you show
me with a mock? I'm unable to visualize." A mock was drawn (`docs/history/mocks/block-tile-head-mock.html`,
https://claude.ai/artifact/LmPH8j2zaaPKonTzMzJ8ho) and the owner chose **"Add the head"**. Built: Measure and By on the tile, by the
chart's own head, kept on the editing screen and for the moment where the dashboard is read. The mock also showed a filter button; a
chart's tile has none, so none was built on a block's tile (said to the owner; filters stay the dashboard's and the card Filters of
its own).


## Observation 201: in a block's figures window, only the chart forms that fit the block (15 December 2026)

The owner, to the session building LO1, with a screenshot of the window "A new chart" that opens once a living block is placed
(Figures from: Chargeback; Title; the gallery of chart forms; the options at the right; the preview under it). **An orange box is drawn
round the gallery of forms**: Big figure, Columns, Bars (chosen), Line, Area, Pie, Ring, Tree map, Table, Map and more below, every one
of them offered alike. The owner: "Also, while adding a building block, can you filter or show charts, or highlight charts only that
are applicable for this living block? The rest of the charts can be grayed out so that the user doesn't pick something that is not
relevant, making sure the user doesn't make mistakes. Do you get my point?" So: when the chart's own window is opened for a living
block's figures, the forms that fit that kind of block stand as they are and the others are greyed and cannot be picked, each saying
why; the window itself stays the chart's own (`PORTAL.farNew`, observation 200: the same codebase). Which forms fit a kind is one
table of the blocks' rule. For every kind of block, on a slide and on a dashboard. Status: captured; built with LO1.
Built with LO1 (observation 200 too): `PORTAL.farNew` takes `only`, the blocks' rule says which forms a kind reads (`forms`), the window
greys the others ("This living block cannot use that form."); nothing else of the window is changed. Status: built, on
`claude/s17-LO1`, not merged.
The owner then, seeing that the window's title had been changed for a block: "Do not change the chart or the window design. The only
ask is to make non-relevant charts not selectable. Don't change the UI design." So the window keeps its title ("A new chart"), its rows
and its look exactly; the one change is that a form the block's kind cannot read cannot be picked. The title change was taken back.


## Observation 340: the Chargeback dashboard's right-hand strip and the two icons beside the tabs (18 December 2026, BX2)
The owner, from a screenshot of the Chargeback dashboard (BX2's list, captured; nothing built until the owner says "completed"):
- **Green mark** (the strip on the right of the title row: play, list, slide icons and "38,664 lines"): "On the right panel
  highlighted in green, they are not aligned with the Madhouse theme. Change them to icon tiles."
- **Red mark** (the folder and cloud icons beside "Main 8 / + Tab"): "Icons with tiles highlighted in red: remove those. It's a
  duplicate. It's already available as an upload option on the top right [the bar's upload icon, marked in blue]. Validate that
  both do the same functionality. If so, remove these two icons from the dashboard screen."
- The owner: "I remember giving some of these bugs previously. Make sure it is not duplicated if it is part of the upcoming
  sessions later, but either way, I want all of these bugs to be fixed."

## Observation 341: a chart's head, Measure and By as icons, and By told apart from the filter (18 December 2026, BX2)
The owner, from a screenshot of the Chargeback dashboard (a chart's head marked in blue: "By Function" and the filter icon), asked
"What is the difference between the buy [By] and filter options? Are both filters?" Answered: By picks what the bars are split into
(the same money, the total unchanged); the filter icon picks which lines are counted, on this chart only. The owner: "Add it to the
list, make it clearer - also, can we change this measure into icons rather than text? With mouseover on the icon, it should tell what
it is. It saves space, especially when you're viewing this on a small screen or mobile."
So: (a) make the difference between By and the chart's filter clear on screen; (b) the head's Measure (and By) pickers shown as icons
instead of words, their name and value on hover, to save room on small screens and phones.

## Observation 342: Ideas and Bring it to life out of the three dots, as icon tiles in the chart's head (18 December 2026, BX2)
The owner, from a screenshot of a chart's three dots open on the Chargeback dashboard ("Ideas" and "Bring it to life" marked in blue,
an arrow to the head beside the form button, Measure, By and the filter): "Move them. Move these two options from More to Tiles icons
next to Measure by Function Filter. Move them as icons, not text, and give a nice icon and follow Madav house theme guidelines always."
So: Ideas and Bring it to life leave the three dots and stand in the chart's head as icon tiles (house theme), each named on hover,
beside the form button, Measure, By and the filter.

## Observation 343: a shape's plus no longer adds one beside it, and a shape and its frame part when moved, on a tile (18 December 2026, BX2)
The owner, first: "Next one is a serious bug. I want you to look into it. I think the bug is everywhere in dashboards and slides. Since
it's a central engine, make sure everything that you fix is fixed centrally. Don't fix it only for dashboards. This applies to any bug.
If the code is central, you need to fix it at a central level."
Then, from a screenshot of a dashboard tile holding a row of four arrows (1 to 4), the plus on its right and the gap below the arrows
inside the blue frame both marked in red: "When I add a shape and when I click on the plus button, ideally it should auto-add another
shape, which is not working. Then, when I move the shape inside a tile, I haven't checked this on slides, but in a tile in the
dashboard, you see the screenshot: the tile is moving inside the tile window. It is supposed to move as a whole object."
Asked, the owner chose: (a) moving: the shape and its frame part (the arrows slide inside their blue frame, at its top, the frame
reaching below) where they should move together as one object; (b) the plus: "This was working before. It should work like [a spreadsheet program]: a
copy beside it, because that should work for all shapes. It is not specific to this shape." Both fixed in the central canvas, for
slides and dashboards alike.

## Observation 344: editing lags, and a hand button in the rail to select and move only (18 December 2026, BX2)
The owner: "Editing is not smooth. There is a lag of a second or two. I think we should give a hand button in the rail where, when you
click on that, it should be to select that box and move/drag, not edit. Do you get what I'm saying?"
Asked, the owner chose: (a) the hand is a toggle in the rail (Text, Shape, Table, Chart...): while on, a click only selects a box and a
drag moves it, never starts typing; a second click on it (or Esc) goes back to editing; the same on slides and dashboards (central);
(b) the lag is felt everywhere: dragging or moving, clicking to select, and typing.
The owner added: "This toggle mode should be part of the central engine. It should work for slides also." So the hand is one
capability of the core engine (a row of its table, `templates/register.json`, with its Dashboard and Slides switches in Admin Control),
built once for both.

## Observation 345: a block's form grid offers only the forms that work, and marks the block's own (18 December 2026, BX2)
The owner, from a screenshot of a dashboard tile holding a thermometer block (Amount), its form button open on the grid of
every form: "When a block is added, it allows the user to change the block type. Now, not all blocks work for a given type. It creates
more confusion, so only allow blocks that are relevant and can work.
1. In the dropdown list of boxes, highlight the default box that was selected for tile with the selected color, so that user can go
back to that block."
So: (a) the head's form grid of a block lists only the forms that can read that block's figures (central: the same on slides);
(b) the form the tile was made with stays marked in the selected colour, so the way back to it is plain.
Related: observation 201 (step LO1, `claude/s17-LO1`, not merged) does (a) for the block's figures window only ("make non-relevant
charts not selectable", no change to the window's design); this one is the head's grid. Built on the same rule, without clashing.

## Observation 346: a picture shows cut in half while editing, whole after Done (18 December 2026, BX2)
The owner, from a screenshot of a picture (the round logo) just added on a dashboard, its lower part cut off inside its blue frame (the
empty lower part marked in red): "When I add a picture, you see that in the picture, it is showing a half-chopped picture, but once I
click on Done, it shows the full picture. From a user experience perspective, when a picture is added, the full picture should be shown."
So: while editing, a picture is drawn whole inside its frame, as it is after Done; central, the same on slides. Likely the same cause as
observation 343 (a drawn object sitting at the top of its frame, not filling it, while editing): looked at together.

## Observation 347: while a step is being built, everything else stands still and each tile shows a box to pick it (18 December 2026, BX2)
The owner, from a screenshot of the Chargeback dashboard with the Steps panel open (three steps), the step strip and the top right
corner of two tiles marked in red: "When working on a step, it is very annoying with dashboard tiles. When trying to build a step, don't
make dashboards interactive. Make dashboards static, and give dashboards on the top or tiles a checkbox to tell the user this particular
tile has been selected for that step, for the action, so that the user experience is smooth.
Currently, when you're working on a tile and when you click on a dashboard, the dashboard gets filtered, the dashboard becomes
interactive, and the tile is not getting added to the step. It's not intuitive, and the user experience is very, very annoying.
Ask me questions if it is not clear to you. Remember, this applies in slides also. It's a core engine. Behavior should be the same. When
working with a step, the moment the user decides to build a step, the rest of the objects should be static objects so that the user can
select the tile, select whatever object, and decide what action should take place. Is it clear?"
Asked, the owner chose: (a) the still mode starts only once a step is picked (a step row clicked), not while the panel is merely open;
(b) "The moment a user clicks on a step, all available tiles show the user an option to pick. This is to show the user what has been
picked or what is not being picked, so that the user can know what has been chosen. This is helpful, especially when picking multiple
tiles. Currently, it's a bit confusing. The moment a tile is selected, if the user clicks on Done or if the user clicks on Next Step,
that should go back to normal tile view. It is to give the user what tiles are selected as part of this action."
So: once a step is picked, every tile and object is still (no filtering, no clicks on marks, no typing) and each shows a box at its top
right, ticked when it is in that step; a click (or the box) picks or unpicks it; Done or the next step goes back to the normal view.
Central: the same on slides (the core engine's steps).

## Observation 348: a dashboard presented fits the screen like a slide, by one presenting engine (18 December 2026, BX2)
The owner, from a screenshot of the Chargeback dashboard presented: the title and sentence large, the dashboard drawn as a tiny picture
in the middle, two tiles (the thermometer and the logo) apart below it, a wide empty margin: "Presentation view is horrible. The content
of the dashboard, when in presentation view, should dynamically adjust based on the screen size and screen type, like it is managed in
slides. Again, I feel there are two different background engines: one for tiles and one for dashboard. The presentation mode should be a
universal, unified engine. The behavior should work in presenting the information, not based on the capability. Ask me questions if it
is not clear."
Asked, the owner chose: like a slide, scaled to fit: the dashboard laid out once at its designed width and scaled as one to fill the
screen (wide screen, laptop, phone), as a slide is; no shrunken picture in the middle, no tiles left apart. One presenting engine for
slides and dashboards.

## Observation 349: a downloaded dashboard file does not show what the app shows: steps, a chart's form, a block's motion (18 December 2026, BX2)
The owner, first: "Next one is a serious bug. I want you to ask me questions. Don't fix it short." Then, from two screenshots (the app's
Chargeback dashboard on Step 2, "Charged back per month" faded, "Compare two months" a bridge; and its downloaded file on Step 3, every
tile shown in full, both charts drawn as bars): "Screenshot 1 is from the application. Screenshot 2 is the downloaded file. In the
downloaded file, why is the view not the same? The step doesn't work, and the "Compare 2 months" has a different chart. Also, "Compare 2
months" has an animation which is not working in the downloaded file. Can you investigate and tell me what is happening before we decide
what to do?"
Found (BX2, from the code; nothing changed):
- The file is drawn by its own small viewer (the owner's earlier choice: no app logic in the file); each tile goes as a short description
  (`PORTAL.filePanel`, `templates/views/lib/widgets/model.js`).
- "Charged back per month", By Function and split into Internal / External / Other: the rule draws a split chart as stacked columns only
  by month; by any other grouping it falls to a plain list of bars (the last line of `filePanel`: no form when split).
- "Compare two months" is a living block (brought to life: a bridge of what changed, Plays on opening). By plan step LD1 a downloaded
  dashboard file plays no block and shows its finished state as the chart of its figures; that chart comes out as bars, not the bridge.
- The steps: the file keeps of each step only "dim" and "hide" (`PORTAL.filelook.steps` and `lit`, `templates/filelook.js`); the app's
  "faint" (a step already past, Trail) and "lit" (the step's own tiles, outlined) are dropped, so those tiles show in full, unmarked.
  Not yet reproduced in a browser on the owner's dashboard; also possible: a step with no tiles (observation 347) shows everything.
Asked how the file should go, the owner chose "Investigate steps first". Decision open.
Then, the steps fault found, the owner chose "Same view and animation": the downloaded dashboard file shows what the app shows (the steps'
highlighted and faded tiles, stacked columns by any grouping, a living block as its own chart) and also carries the motion and
living-block engine, so blocks animate there as in the app. This reverses plan step LD1's "the file's small viewer carries nothing of
the app and plays nothing" for a dashboard's file; more than a small fix: handed to the coordinator to plan.

## Observation 350: a downloaded dashboard file's bar carries Present, the eye list, Full screen, Play, Read it to me, Tell it as a story, and the tabs (18 December 2026, BX2)
The owner, from a screenshot of a downloaded Chargeback file opened in a browser (the empty room on its bar left of the light/dark icon and
"Download a copy" marked in red): "In the downloaded copy, I want the following options to be included.
* Present ICOn
* Everything on this dashboard ICON
* Full screen Icon
* Play this dashboard, read it to me, tell this as a story, all of that, and tabs to be inlcuded in downloaded file"
So: the file's bar, in the marked room, holds the app's icons Present, Everything on this dashboard (the eye list), Full screen, Play this
dashboard, Read it to me and Tell it as a story, each doing in the file what it does in the app; and the dashboard's tabs stand in the
file as in the app. With observation 349 (the owner's "Same view and animation"), the file carries the app's engines for these: more than
a small fix, handed to the coordinator with 349.
The owner asked how much of the engine goes into the file and whether it can be reverse engineered ("There is a lot more than just the
dashboard. There are slides, there is capability, and there is help... Does all of that go into this file, or only that dashboard's part
of that engine?"), and said sharing is from Madav's side, not by a Claude link. Answered: only the slice that shows and plays this
dashboard (about 1 to 2 MB: charts, living blocks, the mover, the step player, presenting and full screen, the story and read-it-to-me
rules, tabs and the eye list); never slides or their editor, any editing screen, Help, Admin Control's table, the readers and joins, the
shared store, the sign-in or the assistant. The web app already sends its whole program to every signed-in browser; the file adds only
outsiders and only the playing slice. The owner chose "Yes, playing slice only" (observations 349 and 350).
Asked after the owner's "completed" ("Okay, this is a good list for now. Let's work on it."): checked, the bar's Upload and the folder and
drive icons open the same Bring in window and the same reading, but only the folder icon holds a connected folder's menu (Check now,
Autopilot, Stop watching). The owner: "Keep the icons, but move them to the right, and remove the upload option from the top screen.
Let's keep those two folder and drive icon tiles, but move them to the right side, and remove the top row upload option." The bar's Upload
stood on Chargeback, Projects, People (the lines, or a budget file), a dashboard from a file (a budget file) and the Ops KPI blocks (the
block's file). Chosen: the bar's Upload deleted from the codebase; at the right of the title row, beside Play, Read it to me, Tell it as a
story and the lines count, icon tiles Upload (always: phones, Firefox and Safari keep it; it takes a budget file as the bar's did),
Folder and Drive (where the browser or a drive allows), each named on hover; a file's dashboard's own Upload, Folder and Drive there too;
on an Ops block beside its title.

## Observation 351: a status report as a table, always (18 December 2026, BX2)
The owner: "Always give me a status report in table format on what is completed, what that issue is all about, and what is pending."
So: every report to the owner in this session is a table: each item, what it is about, done or pending (and where).

## Observation 352: the Hand does not work as wished (18 December 2026, BX2)
The owner, trying observation 344's Hand: "Hand-in button is not working as completely desired." Asked, the owner ticked: it still starts
typing; it is still slow; charts still react (a click on a chart still filters, a tile still reacts). So, with the Hand on, on slides
and dashboards alike: no text starts typing by any click; no chart, mark or tile control reacts, a click only chooses and a drag moves.
The slowness is the speed steps' (PF1 merged, PF2 to come): said to the coordinator.

## Observation 353: a logo upload takes an HTML file with an animated logo (18 December 2026, BX2)
The owner: "Also, on the hero section and in slides, wherever the logo upload option is, it is not taking an HTML file. It should allow
uploading an HTML file also, which can have an animated logo."
Open: the house rule "values, never code" (what is kept is values, never markup or a script) against an HTML file; asked the owner.
Asked, the owner chose "Both": (a) an .html logo is taken in by reading its drawing (inline SVG or picture) and its CSS animation out of
the file, every script, event attribute and outside link removed, the cleaned drawing kept; an animation that needs a script stands
still and the app says so; (b) animated picture formats with no code: animated SVG, GIF, animated WebP, APNG. Wherever a logo is
uploaded: the front page's band, a dashboard's band, a slide's logo box (and the theme's logos).
The owner then: "Only in slides, do not allow uploading animated logos because the presentation does not support it." So the HTML and
animated logo is taken on the front page's band and a dashboard's band (the hero) only; a slide's logo box and a theme's logos keep
still pictures (SVG, PNG, JPEG, WebP), and say so in words when an animated or HTML file is chosen there.

## Observation 354: the Bring in window's Upload, Folder, Drive row is not the house's design (18 December 2026, BX2)
The owner, from a screenshot of the Bring in window opened from the front page's band (its row of ways, Upload lit, Folder, Drive,
marked in red): "This looks like shit: icons and options inside that tile. Fix it. Everything has to be [Madav house] theme design."
So: the row of ways in the one Bring in window wears the house's own segmented control (as the app's other choices of a few ways), its
icons and words in the house's sizes and colours; central (`templates/bringin.js`), so every place that opens the window gets it.
The owner, after attaching their logo (MStudio2.html: one SVG drawing animated by CSS, two embedded pictures, a script only for its
page's Replay and Loop buttons): "Don't add the logo to the hero section. I will add it myself." and "Only do the task I asked. I said
the hero section upload image should also allow HTML type." So nothing is placed or changed in the app's logos or bands; the one change
is that the band's picture upload takes an HTML file (checked with the owner's file: it plays as a picture in the band, kept after a
reload, nothing of its script kept).

## Observation 355: a downloaded file's tiles differ from the app's; one shared head (19 December 2026, BX2)
The owner, from two screenshots of a downloaded dashboard (the heads of "Charged back per month", "Compare two months" and "Where the
cost builds up, month by month" marked in red; the bar's Everything on this dashboard and its list marked in red): "Why do tiles have
different functionalities in the downloaded file? Every tile's icons and everything are supposed to be consistent. It is supposed to be
a single code. Does it mean there are two separate codes inside the logic? Why do different tiles have different options? Also, the
hide and close option: why is the behavior experience different than the application? Why can't you keep it consistent? Before you
fix, I want to understand why this issue".
Why (as told to the owner): the file's viewer (`templates/viewer.js`) is a second program that draws every tile and its head itself
(kept apart so the file carries no core logic); each head and menu was redrawn there by hand and has drifted: the chart icon only where
its own rule finds forms (none for a comparison), the Measure and By icons only on a tile of the reader's own, the heat map's old Rows
list and Measure buttons, icon shapes copied in by BX2 batch 1, and an eye list of its own (a drop-down, no order, closed and reopened
at each click) in place of the app's Everything on this dashboard.
Chosen: "One shared head": the tile's head, its icons, its three dots and Everything on this dashboard are one piece used by the app
and by the file alike (only the controls go into the file, not the engine that reads sources or makes KPIs), with a check that fails
when the two differ again.
Found (19 December 2026, comparing the app's chargeback page with its downloaded file): in the app every chart tile has one head
(Change the chart, Measure, By, its own Filters, Ideas, More); in the file the built-in tiles carry their old Measure buttons and a
Rows list, a tile of one's own the Measure and By icons, none By or own Filters. The values of a head are already one rule for both
(`PORTAL.chead.head`, carried into the file by `engine/build/slice.py`); what is drawn twice is the head's buttons and pop-ups
(`model.js`/`heads.js` in the app, `pills`/`formsBtn`/the frame's controls in `viewer.js`) and the eye list (`templates/shell/shared.js`
`eyesOpen` in the app, `viewer.js` `eyesOpen` in the file).
Plan, two steps, each checked on its own: (A) the head drawn by one part of the slice (a new `views/lib/widgets/headdraw.js`): every
tile in the app and in the file gets its head from it, the same buttons, icons, words and pop-ups; in a file the Measure and By of a
built-in tile change its figures by the file's own counting, the old Measure buttons and Rows list deleted from the viewer; Filters of
its own and Ideas stay the app's (a file's filters are its own row); a check that the app and a file draw the same head for each tile.
(B) the eye list drawn by one part of the slice: the app's window (each row its icon, name, arrows, eye; Undo, Done) in the file too,
the file's drop-down deleted; in a file nothing is kept after it is closed, as before.
Left after HD1 (19 December 2026, BX2, compared on a fresh build): in the file, "Charged back per month" showed a "Split by" list under
its title that the app's tile does not have. The app's By regroups the trend (Month to a member); nothing in the app's head changes the
split. Chosen: "Delete the file's list (Recommended)": the file's "Split by" list and its drawing (`byDim`) are deleted from the viewer;
the tile keeps the split it was made with (Employee type), as the app's tile does.

## Observation 356: the app on a phone is not a premium phone app (19 December 2026, BX2)
The owner, from seven screenshots of the app on a phone in the dark face: "All the screenshots are from the application on mobile.
The application user experience on mobile is horrible. It doesn't look good and is complicated to use. It's not aligned with the phone
pixels and the screen alignment dynamically. Each icon has a different shape and size. The horizontal scroll, right scroll, everything
is ineffective. Check and go through in detail, every pixel. I want it to be a high-premium [phone] app feeling." And then: "Just a
thought: on the top row, there are too many icons to scroll. Maybe we can move that under one small icon with three lines. Click on
that, and it will list down the options. Think innovative and make it look more premium. Phone user experience".
What the red marks show:
- (a) Chargeback's top: the bar (the mark, Back, Forward, the page's name cut to "Char...", Edit, Present, Download, Everything on this
  dashboard, and more cut off at the right edge) with "+ Add" hanging over the bar's lower edge; the page's title cut to "Charg" with
  the tabs "Main 8" and "+ Tab" lying over it; the filters' row (Month, CoE, Project, a fourth cut off) scrolling sideways.
- (b) The same page: the Ideas button (the sparkle) alone on a row above the first tile, between "+ Sticker", the drag dots and the
  three dots.
- (c) A filter opened (Month): its list opens past the left edge of the screen, the names cut ("ates_...", "oyme...", "Europ..."); the
  keyboard comes up at once and covers the list.
- (d) "Charged back per month": the figures over the columns run into each other; a month
  tapped leaves its hover card standing over the bar at the top right (Sep 2026, Internal, External, Other, Total, "Click to show only
  this"); the tile's title cut to "Charged ba..." beside four large icon boxes.
- (e) A presentation (Organization): the row "Your documents" above the title (a second way back, a row of its own).
- (f) The home: the front page's band (the logo, "Madav Studio", the picture, its pencil lying on the picture).
- (g) The Help (no mark): the search row's close button cut at the right edge, the chapters' rail cut ("Ch...").
Found (19 December 2026, BX2, the app built from main, a phone's window of 393 points, dark face): on Organization the bar
holds 12 buttons, five of them (Review, Full screen, Switch light and dark, Settings, Help) past the right edge, reached only by
scrolling the bar sideways; the buttons are not one size (the mark 43 by 32, Back and Forward 40 by 44, the page's 32 by 44, a tile's
head 42 by 42); everything above holds on Chargeback and the home as the screenshots show.
Chosen (19 December 2026, four selectable prompts, the recommended option each time):
- The bar: "Sheet from below": on a phone the bar keeps the mark, Back, the page's name and one three-line button; it slides up a sheet
  from the bottom (rounded top, a grabber, swiped down to close): the page's actions as a grid of equal icon tiles with their names,
  then the app's own (light or dark, Settings, Help).
- The filters: "One Filters sheet": the row of filters becomes one "Filters" button saying how many are on; it opens a full-width sheet
  from below, each filter a row whose list opens inside the sheet; the keyboard only when Search is tapped.
- A tapped figure: "Card in the tile": the figures in a small card inside the tile, above what was tapped, never over the bar, closed by
  a tap anywhere else, "Show only this" a button in it; the figures over the columns only on the first, last and highest, never colliding.
- How far: "Every screen, planned in steps": every screen at phone sizes, pixel by pixel (the bar, filters, tiles and their heads, the
  band, presentations, the Help, Settings, the editing screen), one set of sizes for every icon and button (a 44-point touch), no
  sideways scrolling; a redesign, so the coordinator plans it as steps for workers; BX2 hands over these answers and its findings.
Added (19 December 2026, the owner): "I want it so beautifully designed that I should be able to convert it to an [phone] app right away.
Every design has to match [a phone maker's app store] app quality." And: "I want these changes and fixes to be developed here as a
dedicated focus session." So BX2 builds observation 356 itself, as the phone's focus session (this replaces "the coordinator plans it as
steps for workers" above); the coordinator is told.
And: "Make sure to align with the Madav house theme design during your build." So every part is the house's own objects and tokens
(`.claude/rules/ui.md`, observation 294): the sheet from below is the one side panel's sheet (step AS1), the tiles, menus and buttons
the house's, sizes 44 by touch, corners 9 and 6, the gap scale, the two durations; no new kind of object.
What depends on it: the rule "No More on the top bar (plan step U14, observation 123): ... on a phone ... one row that scrolls sideways,
never a menu" is replaced on a phone (760 and narrower) by the three-line button and its sheet; a wider window's bar stays as it is;
nothing is removed (every icon of the bar is in the sheet).
Plan (BX2, the phone's focus session, branch `claude/s17-PH`, each step built, checked at 375, 393 and 430 points in light and dark,
pushed and reported before the next):
- PHN1 The bar and the phone's ground: the mark, Back, the page's whole name, the three-line button; its sheet with every action of the
  bar as equal tiles with names (this page, then the app); "Add" under the bar, never over it; the notch and the home bar kept clear;
  nothing wider than the screen.
- PHN2 The filters: one Filters button with its count; its sheet; each filter a row, its list inside; the keyboard only on Search.
- PHN3 A dashboard: the title whole with the tabs under it; a tile's head in one tidy row (its title whole, its icons one size); the
  sticker, ideas and drag row folded into the head; the figures over columns never colliding; a tapped figure's card inside the tile.
- PHN4 The home: the front page's band compact (its pencil off the picture); search, views and New in one row that fits.
- PHN5 Presentations: no "Your documents" row (Back does it); the slides' list and a slide read and presented at a phone's width.
- PHN6 Windows: the Help, Settings, Bring in, Download, Everything on this dashboard, Admin Control as sheets from below, nothing cut.
- PHN7 The editing screen at a phone's width: the rail, the right pane as a sheet, the slide fitted.
- PHN8 The phone walk: every screen at the three widths, light and dark, measured (nothing past an edge, every touch 44, every icon
  centred, nothing colliding), fixed before the handoff.
Chosen before the owner stepped away (19 December 2026, four selectable prompts, the recommended option each time): "Start, all steps"
(each step built, checked, pushed and reported, the next begun at once; the owner reviews on the preview when back); a tile's head on a
phone "Title and one ⋯" (the whole title and one ⋯ that opens the same sheet from below as the bar, with the tile's own choices as equal
tiles); the home's band "Compact band" (about half its height on a phone, the logo and the name on one line, the picture smaller at the
right, its pencil in the band's corner; a computer's unchanged); merging "Coordinator merges each" (after its checks, so the preview
shows it; what the owner dislikes is changed in the next step).

## Observation 358: the phone's top row, the template window, a dashboard's buttons, the home's icons (19 December 2026, BX2)
The owner, from four phone screenshots in the dark face: "Also, have the following observations as shown in the picture: Move the
filter on the top row. When you have template selection, the pop-up scroll doesn't work. In one of the dashboards, the buttons are not
organized. On the main page, the icons are not consistent. Fix this. Make it look very professional."
What the red marks show:
- (a) Chargeback: the Filters button and the line "Showing everything." under the tabs circled, an arrow from them to the top bar,
  beside the three-line button.
- (b) "Start a dashboard" (the template window from the home's New): a line across the window's foot; the foot ("0 templates", Close,
  Create) cut by the screen's bottom edge, the window not scrolling.
- (c) Ops KPIs (Americas): the title squeezed beside the five block buttons and cut under them (the preview the owner used is older
  than step PHN8, merged as #428, which puts the title on its own line and the names under it).
- (d) The home: the arrow button beside the mark, the search field, the three views' control (the chosen one a small filled key) and
  the + (a larger filled key) circled.
Found (19 December 2026, BX2, the app built from `main`): (b) the template window's height on a phone is `min(94vh,880px)`
(`templates/shell.css`, `.pz-card.br-card.tp-card` at 900 and narrower); a phone's `vh` counts the screen behind the browser's bars, so
the window is taller than what shows; PHN6's limit for windows (`100dvh`) did not reach it and left out the home bar's safe area. (d) at
430 the views' control shows "Presentations" in words beside two icons, the search field is cut to "Search your", the chosen view is a
filled key 34 high beside the + filled at 44.
Chosen (19 December 2026, three selectable prompts): Filters "Funnel key, count badge (Recommended)": a funnel key beside the three
lines, as large as the bar's other keys, with a small count when filters are on, opening the same Filters sheet; the line under the tabs
stands only when something is filtered and says what ("Showing everything." goes). The home's row, in the owner's words: "In the
phone, make the search line a search icon, and when clicked, open a search tab for the user to enter. Keep it in the same row as the
rest. That way, you will get enough space." The arrows "Back only (Recommended)": on a phone the bar shows Back alone, only when there is
a page to go back to; Forward is a key of the three-line sheet; a computer's bar keeps both. (b) is a fault, mended without a question;
(c) is step PHN8's, already on `main`.

## Observation 359: the four phone questions left by BX2 (19 December 2026, BX4)
Asked as selectable prompts from `docs/briefs/BX2-handoff.md` section 6a (the recommended option first); the owner's answers:
- (a) Redo on a phone's editing screen: "Back on the top line". The top line reads Back, name, Undo, Redo, Properties, ⋯, Done (PHN7
  had moved Redo into the ⋯ sheet).
- (b) A window on a phone (Download, Settings, Bring in, the Presentation window, Everything on this dashboard, Actions and decisions,
  Review, the Help): "Add grabber and swipe". Each window gets the phone sheet's grabber and closes on a swipe down, as the menu and
  filter sheets do; its × stays (PHN6 left it out).
- (c) A slide in its editing screen while Properties is open on a phone (126 to 275 points wide at 320 to 430): "Sheet low, pull up".
  Properties opens as a short sheet (about a third of the screen), the slide large above it; pulled up, the sheet shows all of it.
- (d) A dashboard's wide table on a phone (12 to 19 columns; it scrolls sideways inside its tile): "Can I see a mock?". Shown on
  19 December 2026: today's table (three columns in view), one card a row with every column, and compact cards (the name, the sorted
  figure, one line; a tap opens every column), at 393 in light and dark, made in the real page on Chargeback's two tables. Then asked again (compact cards, full cards, keep sideways scroll), the owner
  chose "Keep sideways scroll": the table stays as it is, scrolling sideways inside its tile; nothing to build.
The owner then said "Yes" to building (a), (b) and (c) (BX4, branch `claude/s17-BX4`; how it was built: `docs/records.md` section 7l).

## Observation 360: a dashboard with live tiles draws its first tab once per live tile (19 December 2026, BX4)
Found by the Norvelo session (`session_01R7sWUKMS2s3o86vv6x5pbA`, `sample/fictional/HANDOFF.md` 4c on `claude/fictional-data`), sent
with the owner's "Yes" through the coordinator (part 8): "A dashboard with live tiles of other dashboards draws a tab once per live tile
when it is first drawn: the Executive overview opens with its first tab drawn 8 times (1 + its 7 live tiles; the page 21,047 pixels
tall; 'Targets for 2027' 8 times); the How to's new tab 5 times. A second drawing (another tab, then back) stands once. Seen on every
main tried, from #295 to #318". Checked again on main #433 (`d5fbc6c`): 24,908 pixels tall; a reload makes it worse. Repeat: Settings >
Restore of `sample/fictional/showcase/workspace-backup.json`, open the Executive overview, count `.wg-board` (1 + the live tiles, where
one is right). A fault: the tab is drawn once. The coordinator: the most visible of the six; section 19's walk follows its fix.
Correction sent with it (nothing to build): since #316 a text made in the chart window keeps its alignment.
Built (BX4, 19 December 2026, branch `claude/s17-BX4`; the owner's order "360 first, then phone feel"): the dashboard's draw is not
started again inside itself (`templates/views/lib/kpihost.js`); the Executive overview stands once, 3,233 pixels tall, its seven live
tiles drawn as a second drawing has them. `docs/records.md` section 7m.

## Observation 361: a text's Note line is kept but never shown (19 December 2026, BX4)
The Norvelo session, the same way: "a text's Note line (the right pane's Leads to > Note, 'A line under it'): kept in the panel, shown
nowhere when the page reads." A fault: the line stands under the text when the page reads.
Built (20 December 2026, BX6): the fault was on a dashboard's text tile (its pane is the slide's, so it offers Leads to > Note): the tile's
cleaner (`thingClean`, `widgets/window.js`) dropped the Note, and the tile's drawing (`thingTile`, `canvas/renderer.js`) laid it 40 inches
down. Now a text tile keeps `memo`, its Note stands right under its words inside the tile, and the page's file carries it as a small grey
line (`PORTAL.fxFile`); a slide's text was already right. `docs/reference/canvas.md`, "A text's box on a tile".

## Observation 362: the basket's "Add to this dashboard" lands on a new "Main" tab (19 December 2026, BX4)
The Norvelo session: "The basket's 'Add to this dashboard' puts the pieces on a tab 'Main' it makes, not on the tab shown (they were
moved with Move to a tab; the empty 'Main' went away by itself)." A fault: the pieces land on the tab shown.
Built (20 December 2026, BX6): the basket's pieces carried no tab, so they landed on Main, which a dashboard of named tabs then showed
as a new tab. The dashboard's engine now says the tab it shows (`LIVE.eng[view].tabShown`, `widgets/reading.js`) and `bkAddHere`
(`shell/basket.js`) gives each piece that tab (none for Main). `docs/reference/workspace.md`, "Collect while reading, and the basket".

## Observation 363: a new text and a text beside a tall chart (19 December 2026, BX4)
The Norvelo session: "A new text reads 'Your text' and typing on it adds to those words; a text beside a tall chart is as tall as it,
its words at its top", so a click in its middle lands on nothing. Two parts, each asked of the owner: what a new text holds when
typing starts; what a text beside a taller tile does (the house rule "Tiles that stand side by side share their lines" keeps the row's
height).
Asked with two pictures made in the real page (20 December 2026, BX6). Chosen: "Empty, cursor in it" (a new text starts empty, the cursor
in it, a grey hint "Your text" until the first letter) and "Click anywhere types" (the row keeps one height; a click anywhere in a text's
tile puts the cursor at the end of its words). The owner, the same day: "Your task is to finish all bugs identified, one after another.
Don't stop and keep asking me."
Built (20 December 2026, BX6): `docs/reference/studio.md`, "A new text and a text beside a taller tile".

## Observation 364: Add a chart opens on the last source used (19 December 2026, BX4)
The Norvelo session: "Add a chart opens on the source used last, not on the dashboard being edited." A fault against plan step U2 ("Chart
opens the one Add a chart with 'Figures from' this dashboard"): it opens on the dashboard being edited.
Not reproduced on main (20 December 2026, BX6): Add a chart opened on the dashboard being edited every way tried (the editing
screen's Chart and the Add key, on a built-in dashboard and on two dashboards made from files, after placing a chart of another source,
on the next dashboard after it); a dashboard with no file of its own lights no source (it has no figures to give, rule of step OL-SD).
No code changed; the walk block "BX4/BX5" holds the behaviour (BX6's check). If the Norvelo session sees it again, its steps are needed.

## Observation 365: a phone app's quality, not a web page's (19 December 2026, BX4)
The owner, after observation 359 was built: "I need [a phone maker's app store] kind of quality not just web quality". It repeats
observation 356's "Every design has to match [a phone maker's app store] app quality" and asks for more than layout that fits: how the
app feels under a finger. Asked of the owner as selectable prompts (which parts of a native app's feel come first); nothing built until
the owner says so.
Chosen (19 December 2026, multiple choice, all four): "Touch feel" (keys press in under the finger; sheets and windows follow it with a
spring and close on a quick flick; no tap flash, no words selected by a long press, no zoom on a double tap, the page never bounces
behind a sheet); "Moving between pages" (a page slides in from the right, a swipe from the left edge goes back); "Bottom tab bar" (the
main places in a bar at the bottom within thumb reach; the top keeps the page's name and the three lines); "Large titles, glass bars"
(a page's big title shrinks into the top bar on scrolling; the bar and sheets frosted glass). Order chosen: "360 first, then phone
feel": observation 360 first, then this, then 361 to 364, each checked and sent to the coordinator to merge. The phone feel's own open
questions (the bottom bar's places among them) are asked, with a picture, before it is built.
Asked with pictures (19 December 2026, BX5): the four parts made in the real page at 393 wide, light and dark (touch feel; moving between
pages; the bottom tab bar, with Add at the top or floating; large titles and glass bars), sent to the owner. Chosen, each the recommended
option: the house-rule exceptions on a phone only, all three: "Keys press in" (HT8: a key under the finger sinks a little and tints),
"Spring motion" (HT5: sheets and windows follow the finger, spring back or flick shut; a third motion beside 120 and 200 ms), "Frosted
glass" (HT4 and RL1b: the top bar and the sheets frosted glass, the page blurred through them); a computer keeps today's rules. Swipe
back: "Only where none exists" (the phone's browser keeps its own swipe back; the app installed on the home screen gets the app's own; a
page slides in from the right everywhere). The tab bar's places: "Home, Dashboards, Slides, Settings" (Dashboards and Presentations open
the home showing that kind only; the bar hides while editing, presenting and in a downloaded file). The Add button: "Stays at the top".
Then (19 December 2026): "Start building, four steps": step 1 touch feel, step 2 pages sliding and swipe back, step 3 the tab bar, step
4 large titles and glass; each checked, pushed and sent to the coordinator to merge, then the next. Observation 366's place: "After 365,
before 361-364".

## Observation 366: a dashboard's title row with many sources runs over its tabs (19 December 2026, BX4)
Seen while checking observation 360 on the Norvelo Executive overview at 1440 (a screenshot, light): the title row's tools
(`.xp-top`: the page's own keys and the line "Also figures from: Targets for 2027, Suppliers, Service, Production, Finance, People,
Marketing", 1,083 pixels wide) are wider than the room beside the title and tabs, so they run to the left over the tabs: four icons stand
over the second tab "The year at a glance", and the title is cut to "Executive …". On main the same row stands several times over the
title (observation 360's fault). Not built: asked of the owner first (not part of 360).
Chosen (19 December 2026): "Fold into a count": the line reads "Also figures from 7 dashboards" as one chip; a click lists them, each a
link as now; the row then fits beside the title and tabs. Not built yet: its place in the order to be asked (`docs/briefs/BX4-handoff.md`).


## Observation 390: the cosmetics session captures everything first (19 December 2026, CS1)
The owner, to the cosmetics session (CS1): "Take down all observations. Only start once I say 'complete.'" Every cosmetic change the
owner gives is written down here in the owner's words (with what a screenshot's red mark shows) and its open questions are asked as
selectable prompts; nothing is built, no code changed and no worker started until the owner says "complete". CS1 numbers its
observations from 390 (the phone session BX5 numbers from 367).

## Observation 391: the Download window's kinds of file as small tiles; Whole portal and Information only out (19 December 2026, CS1)
The owner, with a screenshot of the presentation's Download window (52 pages, light), the four big tiles of the kinds of file (HTML,
PowerPoint, PDF report, Whole portal) marked in red: "Change these four big tiles into small icons Titles with one-line text: HTML,
PowerPoint, PDF, and remove following option "Whole Portal", "Information Only." and its text. Reset Order".
What the mark shows: the row of kinds (`.pz-kinds`, `templates/present/deck.js` `open`, download mode), today four tall buttons with a
bold name and two to four lines of explanation each, laid two to a row, Whole portal alone on a second row.
What is asked: the kinds become small tiles, each an icon, a title and one line of text, for HTML, PowerPoint and PDF; the Whole portal
tile and the Information only switch with its explanation removed; "Reset order" (the button in the window's foot) named last.
What depends on them (said to the owner before asking how far the removal goes): Whole portal is `PORTAL.shell.savePortal` and its
Share (`sharePortal`, `canShare`, `templates/shell/settings.js`), offered only in this window and only on the home; Information only is
`PORTAL.shell.savePlain` (`templates/shell/views.js`), the same switch also stands in a single page's Download window (`openPage`,
its kind "plain"), and the slides' and tiles' code keeps a finished, still state for it (`data-plain-out`), shared with the PDF report.
Open questions asked as selectable prompts: the tile's look; whether Reset order goes too; how far the removal goes (off the screen
only, or deleted from the codebase); whether a single page's Download window changes the same way.
Chosen (19 December 2026): "Icon and title only" (each kind a small tile with its icon and title, no line under it; its explanation on
hover); Reset order "Remove it" (the Download window's foot keeps the Download button and Close; pages are still reordered by dragging
or their arrows; the Present window keeps its own Reset order); "Delete from the codebase" (Whole portal with its Share and Information
only with its file writer gone everywhere: their code, words in the three languages and checks; HTML and the PDF report keep working);
a single page's Download window "Same small tiles" (one Download window, one look). Not built: waits for the owner's "complete".
Built (19 December 2026, CS1, branch `claude/s17-CS1`): the kinds as small tiles (icon and title, what each makes on hover) in the
portal's window and a page's own; Whole portal with its Share, Information only and the Download window's Reset order deleted from the
codebase (`docs/reference/viewer.md`, "The Download window's kinds as small tiles"); the new window scrolls on a phone and an iPad by
every window's rule of observation 368 (a), held by the walkthrough block "CS1".

## Observation 392: every rail across the app in the house theme, one code (19 December 2026, CS1)
The owner, with a screenshot of the Add a chart window "Bring your figures" (light), two rows marked in red: the steps "1 · Columns
2 · Charts" at the top right and the ways "Upload a file · Paste · Type in" under the title; and a second screenshot of the Bring in
window (its ways Upload, Folder, Drive drawn as three icon tiles, and "What to make: A dashboard · Slides"): "Make sure all rails across
the application follow the Madhouse theme design. I don't want different code for different placeholders. Fix that."
What the marks show: rows of two to six choices (a segmented row, the chosen one lit), each drawn by a style of its own. Today the
stylesheets hold about fifteen families of them (`.wg-seg`, `.co-seg`, `.sel-seg`, `.fo-seg`, `.bi-seg`, `.ac-seg`, `.pn-seg`,
`.op-seg`, `.br-seg`, `.icp-seg`, `.ca-seg`, `.pt-seg`, `.hs-seg`, `.hm-seg`, `.cz-seg`) and the steps rows (`.fi-steps` and others):
the same thing drawn several ways. Asked: one rail, one code, in the house theme, everywhere.

Chosen (19 December 2026): "Lit pill in a tray" (one rail everywhere: a light bordered tray, each choice an icon and a word, the
chosen one filled with the app colour and white text, as the first screenshot's rows; the Bring in window's Upload, Folder, Drive tiles
become it too); the steps rows "Same rail, keep numbers" (a steps row is the one rail's look and code, its numbers kept). One code: one
block in the house's stylesheets, every family above drawn by it and their own styles deleted. Not built: waits for "complete".
Built (19 December 2026, CS1): one block "one rail", word for word in `shell.css` and `styles/portal.css` (`tests/test_rails.py`): the tray
`.seg` and its buttons `.seg-b`, the chosen one in the app colour and white, `.on`, `aria-checked` and `aria-pressed` alike; every family
of a row of choices draws it and its own look is deleted (the KPI engine's, the shell's rows made of a short dropdown, the editing screen
and its panel, Bring your figures with its steps "1 · Columns" "2 · Charts", the Templates screen, the Bring in window's ways no longer
tiles, Actions, the chooser, the Colours window, the icon picker, the show's options, Admin Control's filters, the Download window's Steps
row, Settings' steppers and pairs, the default colour and Pick a colour, a data quality box's tabs, the Ops KPIs' blocks, the capability
map and the Help's pictures); not rails and left alone: a chart's parts (`fo-seg`, `op-seg`), lists of steps (`fi-steps`, `hm-steps`,
`dl-steps` of the Delivery page, `ed-steps`, `wg-steps` of a story, `slv-step`, `st-step`), the steppers of a number (`pl-steps`), the
canvas's steps; the walkthrough block "CS1: one rail of the house for every row of choices"; the rule in `.claude/rules/ui.md` and
`docs/reference/ui.md` ("One rail").

## Observation 393: bringing a file in takes three layers; simplify it (19 December 2026, CS1)
The owner, with the same two screenshots (Add a chart's "Bring your figures" with "Upload a file", then the Bring in window opened over
it, marked in red, with Upload, Folder, Drive and "What to make"): "This is unnecessary: three layers just to upload. We need to
simplify the upload option. In the initial screen, in the previous screen itself, we can give the user the option to upload from a
file, folder, or drive. Simplify this. Propose options to me."
What the marks show: Bring your figures (layer 1) > its drop zone or Upload a file opens the Bring in window (layer 2) with Upload,
Folder, Drive, its own drop zone and What to make > the device's file chooser (layer 3). The house rule (step OL-4,
`.claude/rules/everywhere.md`): `PORTAL.bringin` holds the only file input, folder chooser and way to a drive; so whatever is chosen is
drawn by that one component inside the first screen, never a picker of the place's own.
Chosen (19 December 2026): "All ways in one row" (Bring your figures' top rail reads Upload · Folder · Drive · Paste · Type in; a
click on the drop zone opens the device's file chooser at once; Folder and Drive act at once; no Bring in window and no "What to make",
the place already knows what it makes; drawn by `PORTAL.bringin` inside the screen, the one component); "Everywhere it stacks" (every
screen that today opens the Bring in window on top of itself shows the ways in its own screen instead; the top bar's Upload, with no
screen under it, keeps the Bring in window). Not built: waits for "complete".
Built (19 December 2026, CS1): one engine acts at once, `PORTAL.bringin.go(way, …)` and its rail `buttons` (the same makes, make rule, `done`
and Admin Control switches as the window): Bring your figures' top rail reads Upload · Folder · Drive · Paste · Type in (the one rail, the way
the figures came by lit), Upload and a click on the drop place open the device's file chooser at once, Folder and Drive act at once, no
window and no What to make (a presentation file chosen there is still made as slides); every other place that opened the window over its
screen shows its ways in its own screen, nothing removed (the owner's rule "never remove a capability already built"): the assistant's row
and Templates' slide file and template file places hold the one rail Upload · Folder · Drive (`PORTAL.bringin.rail`); a place whose own
control is one button in a tight spot (the editing screen's Picture, Shape, Table, chart figures, a block's or a place's picture, the end
slide, the right pane's file rows, the home band's picture, Add icon, the Organization page's photo, Settings' Restore) shows the same rail
floating right under the control (`PORTAL.bringin.offer`, the top layer, Escape or a click away puts it away), each way acting at once; where
Admin Control leaves one way, it acts at once with nothing shown. There is no top bar Upload since observation 340; the window stays only
where no screen stands under it, a presentation's file from the Templates screen's Upload card (that screen shut first). The walkthrough block
"CS1: Upload, Folder and Drive act at once; one drop engine"; the rule in `.claude/rules/everywhere.md` and `docs/reference/everywhere.md`.

State (20 December 2026, CS1): done: one engine (`PORTAL.bringin` `go`, `rail`, `offer`, `zone`); every place acts at once, Folder and
Drive kept everywhere (own-screen rail or the rail right under a control of one button), Replace · Add on a source's card, one drop zone;
merged with main to #461, unit suite OK, the CS1 block and the touched walk blocks re-run on the merged tree (main's own failures: HT8, S6's
Fit Crop, U17 phone, PT1 phone, NF2, the downloaded presentation's phone check, filters). Left: the remaining walk blocks of that run to read
back (16 of 74 still running at this note); the owner's look of the floating rail not yet seen by the owner.
## Observation 394: the owner's new logo at the top of the app, without the words (19 December 2026, CS1)
The owner, with an attached logo (`Mstudio.png`, 897 by 819, transparent: a blue folded "M" with "Studio" written across it in script):
"Change the Madav Studio logo on the top of the application to the attached logo, and remove the text "Madav Studio". The Logo also
follow on a phone as well."
What it touches: the bar's brand (`.bar-brand`, `templates/shell/bar.js`: the company setting "mark", `assets/app/mark.png`, beside the
product's name in words); the name in words goes (kept for a screen reader and on hover); on a phone the same logo in the bar's start
(PHN1's mark). The file as given is 658 KB: it is made small for the bar (the page's size budget is tight, BX4's learning 6) and kept
in `assets/app/`. The phone's bar is BX5's fence (`templates/shell/head.js`, the bar): main merged first and the coordinator told.
Chosen (19 December 2026): "Everywhere the M shows" (the top bar on a computer and a phone, the Ask Madav tile, the assistant panel, a
downloaded file's foot and the installed app's home-screen icons all take the new logo); "As tall as the buttons" (32 px in the bar,
the bar's height unchanged). The file as given kept as `assets/app/logo-original.png`, the source the small copies are made from. Not
built: waits for "complete".
Built (19 December 2026, CS1): the bar's start is the new logo alone, 32 px tall (`--ctl-h`), its width by its shape, the product's name
its hover and its accessible name, no words, on a computer, a phone and a downloaded file's bar; the same picture (`assets/app/mark.png`,
96 high, 4.7 KB) in the assistant and on Ask Madav, a file's foot (`mark-full.png`, 72 high) and the home-screen icons (the logo on the
black disc as before); all made once from `logo-original.png` and committed; the page 33 KB lighter. The home's band left as it was.

## Observation 395: Your data sources' Upload, Folder and Drive act at once (19 December 2026, CS1)
The owner, with a screenshot of the window "Your data sources" (a source's card, "Chargeback lines", its three buttons Upload, Folder,
Drive marked in red) and a second of the Bring in window those buttons open (its ways Upload, Folder, Drive again, Folder chosen, two
paragraphs about folders and cloud drives, "When a newer file arrives: Replace the data · Add to the data" with its line, a line on
browsers, "Choose the folder", "Brought in for: Chargeback lines", Cancel): "Here also, there is no need for two layers and a third
layer. * When you click on Upload, take it to Windows Explorer. * When you click on the folder, take it to the folder. * When you click
on Drive, take it to Sign in Drive. Keep it simple: fewer clicks for the user."
What is asked: on a source's card (`templates/shell/documents.js`, through `PORTAL.bringin`, `templates/bringin.js`), Upload opens the
device's own file chooser at once, Folder the device's folder chooser at once, Drive the drive's sign-in (then its own picker) at once;
no Bring in window between. Still the one component (`PORTAL.bringin`), never a picker of the card's own. Open: where "When a newer file
arrives" (Replace or Add) and "When it is saved again" (a drive) go, and what a button says on a browser that cannot watch a folder
(Safari, Firefox, a phone).
Chosen (19 December 2026): Replace or Add "On the source's card" (Folder and Drive act at once and start on Replace the data; once
connected, the source's card shows a small rail Replace · Add, changed at any time; the long explanations move into the Help);
a browser that cannot watch a folder "Greyed, reason on hover" (Folder stays in its place, greyed; a hover or a tap says "Chrome and
Edge on a computer can watch a folder"). Not built: waits for "complete".
Built (19 December 2026, CS1): a source's Upload, Folder and Drive (`srcBring` through `PORTAL.bringin.go`) open the file chooser, the folder
chooser and the drive's sign-in with its picker at once; once connected the source's card shows "When a newer file arrives" (or "When it is
saved again") and the one rail Replace the data · Add to the data, starting on Replace, the watch's own `rule` (`PORTAL.shell.watch.rule`);
Folder stays in its place everywhere, greyed in the house's disabled look where no folder can be watched, "Chrome and Edge on a computer can
watch a folder." on hover and said on a tap; Drive beside it where a drive is set up (or greyed with its words where no folder can be
watched); the window's long explanations are the Help's entries "Bring a file in" and "Choose a newer file from your drive" (three
languages), its keep-only words deleted; the Help's demonstration of the drive no longer draws a window.

State (20 December 2026, CS1): done: one engine (`PORTAL.bringin` `go`, `rail`, `offer`, `zone`); every place acts at once, Folder and
Drive kept everywhere (own-screen rail or the rail right under a control of one button), Replace · Add on a source's card, one drop zone;
merged with main to #461, unit suite OK, the CS1 block and the touched walk blocks re-run on the merged tree (main's own failures: HT8, S6's
Fit Crop, U17 phone, PT1 phone, NF2, the downloaded presentation's phone check, filters). Left: the remaining walk blocks of that run to read
back (16 of 74 still running at this note); the owner's look of the floating rail not yet seen by the owner.
## Observation 396: is bringing a file in one engine everywhere? (19 December 2026, CS1)
The owner: "Upload options are supposed to be a single engine. Do we have different engines in different places? Can you check and
confirm?"
What was found on main (ffc57ca), read in the code:
- Choosing a file, a folder or a drive: one engine. `PORTAL.bringin` (`templates/bringin.js`) holds the app's only file input; the
  watched folder (`templates/shell/watched.js`) and the drive (`templates/shell/drive.js`) plug into it through its seam; every place
  (Add a chart, Your data sources, the editing screen, the home, icons, the assistant, the panel, Organization pages) calls
  `PORTAL.bringin.open`; `tools/check-bringin.mjs` fails the checks if any other file holds a file input, a folder chooser or a
  drive's window.
- Reading what was brought in: one reader per kind, by design (figures `PORTAL.ingest`, presentations `PORTAL.deckIn`, pictures).
- A file dropped on a place: not one engine. About ten places each carry their own drop code (the highlight, the drop, taking the
  first file), and four of them skip the Admin Control switch for Upload that every drop must ask (`PORTAL.bringin.dropWhy`, step
  AF-A): the home's front band (a picture dropped on the band or on a picture, `templates/views/home.js` 534 and 585), the Icons
  window (`templates/icons.js` 449) and the assistant's file box (`templates/assist.js` 593). With Upload switched off, a file dropped
  there is still taken.
Chosen (19 December 2026): "One drop engine too": every place that takes a dropped file uses one drop zone of the Bring in engine
(`PORTAL.bringin`: one highlight, one way of taking the file, always asking the Upload switch through `dropWhy`); a check refuses a
place's drop code of its own; nothing looks different except that a drop is refused with a short message where Upload is off. Built
with 393 and 395 (the same engine). Not built: waits for "complete".
Built (19 December 2026, CS1): one drop zone, `PORTAL.bringin.zone(el, { where, take, at, when, said, stop, veil })`: one highlight class
(`bi-over`), the first file taken, Upload's switch always asked (`dropWhy`) and its words said where it is off, at every place a file is
dropped (the editing screen, the home and its band, Bring your figures, Templates, the right pane, the icons, the assistant, the window's
own); `PORTAL.bringin.drop` deleted; a place of neither surface asks Upload on either (off on both: off there too);
`tools/check-bringin.mjs` refuses any other file that reads a dropped file.

State (20 December 2026, CS1): done: one engine (`PORTAL.bringin` `go`, `rail`, `offer`, `zone`); every place acts at once, Folder and
Drive kept everywhere (own-screen rail or the rail right under a control of one button), Replace · Add on a source's card, one drop zone;
merged with main to #461, unit suite OK, the CS1 block and the touched walk blocks re-run on the merged tree (main's own failures: HT8, S6's
Fit Crop, U17 phone, PT1 phone, NF2, the downloaded presentation's phone check, filters). Left: the remaining walk blocks of that run to read
back (16 of 74 still running at this note); the owner's look of the floating rail not yet seen by the owner.
## Observation 397: the tour deleted; Settings' Help row named "How to" (19 December 2026, CS1)
The owner, with a screenshot of Settings (light), the row Help's two buttons "Help · Tour" marked in red: "Delete the concept of tour,
and in the settings, on the highlighted section, rename that as "How to" instead of "Help"."
What the tour is today (`templates/shell/archive.js` `tourStart`, `tourOffer`): Settings' Tour button (`templates/shell/settings.js`
307), the card "New here?" offered on a first open (`PORTAL.shell.tourOffer`, started from `templates/shell/shared.js`), "Take the
tour" in the manual (`templates/helpview.js` 605), its cards and glow (`.tour-*` in `shell.css`), its kept value `portal.tour` (in the
workspace backup's list, `templates/workspace.js`), its words in three languages, and the walkthrough's lines that set `portal.tour`
to keep it away. The Help row's explanation names it too ("... the keyboard shortcuts and the tour").
Chosen (19 December 2026): the tour "Delete from the codebase" (Settings' Tour button, the "New here?" card on a first open, "Take the
tour" in the manual, its cards and glow, its kept value `portal.tour`, its words in three languages and its checks; the manual, the ?
key and F1 stay; the Help row's explanation no longer names a tour); the rename "Button reads How to" (the row's name stays "Help", its
one button reads "How to"). Not built: waits for "complete".
Built (19 December 2026, CS1): the tour deleted from the codebase (its code, first-open card, Settings' Tour, "Take the tour", styles,
`portal.tour`, words, checks); Settings' Help row's one button reads "How to" (Comment faire, Cómo hacerlo), its line without a tour.

## Observation 398: a page's own Upload, Folder and Drive act at once; one engine behind every one (19 December 2026, CS1)
The owner, with a screenshot of the Chargeback page (1440-wide window, light), the three keys Upload, Folder, Drive in the page's title
row (beside "4,900 lines") marked in red, and a second of the Bring in window the Drive key opens (Upload, Folder, Drive again, Drive
chosen, "Sign in to Google Drive in its own window and choose the file", "When it is saved again: Replace the data · Add to the data"
with its lines, two paragraphs on work accounts and what is read, "Sign in and choose", "Brought in for: Chargeback lines", Cancel):
"Here also, clicking on that should straight away take to the folder upload option, sign option. There is no need to go into a
two-layer setting. All of this has to be a single engine behind it."
What is asked: the page's keys act at once (Upload the device's file chooser, Folder the folder chooser, Drive the drive's sign-in and
its picker), with no Bring in window between; and as a rule for the whole app, as in 393 and 395: wherever Upload, Folder or Drive is
offered, a click acts at once, all through the one engine (`PORTAL.bringin`); the Bring in window stays only for the top bar's Upload,
which has no screen under it.
Chosen (19 December 2026): Replace or Add "Same as data sources" (starts on Replace the data; the one choice is the rail on the
source's card in Your data sources, observation 395, and the page follows it); a browser that cannot watch a folder: the page's Folder
key greyed with its reason, as in 395. Built with 393, 395 and 396 (the same engine). Not built: waits for "complete".
Built (19 December 2026, CS1): a page's own Upload, Folder and Drive (a dashboard made from a file, the built-in pages' title row) act at once
through the same engine, no window; Replace or Add is the source's card's; Folder greyed with its reason where no folder can be watched.

State (20 December 2026, CS1): done: one engine (`PORTAL.bringin` `go`, `rail`, `offer`, `zone`); every place acts at once, Folder and
Drive kept everywhere (own-screen rail or the rail right under a control of one button), Replace · Add on a source's card, one drop zone;
merged with main to #461, unit suite OK, the CS1 block and the touched walk blocks re-run on the merged tree (main's own failures: HT8, S6's
Fit Crop, U17 phone, PT1 phone, NF2, the downloaded presentation's phone check, filters). Left: the remaining walk blocks of that run to read
back (16 of 74 still running at this note); the owner's look of the floating rail not yet seen by the owner.
## Observation 399: a delete icon on every tile while arranging the home (19 December 2026, CS1)
The owner, with a screenshot of the home while it is arranged ("Arranging your front page", 1440-wide window, light), the empty place
in the tool row of the first two tiles (Chargeback, Projects), between the sizes "S M L Wide" and the pin, marked in red: "When in the
change mode on the home screen, add a delete Icon on every tile. The user should be able to delete."
What it touches: the tile's tools while arranging (`frTools`, `templates/views/home.js`: grip, sizes, pin, rename, eye); today Delete
is only in a tile's three-dot menu outside arranging (observation 28e: to Recently deleted for seven days, the line "Moved to Recently
deleted · Undo", through `PORTAL.shell.shelf`). The new icon stands where the mark shows, before the pin, on every tile.
Chosen (19 December 2026): "To Recently deleted, Undo" (the same as the tile menu's Delete: to Recently deleted for seven days, the
line "Moved to Recently deleted · Undo", no pop-up; one delete, the shelf's, never a second one). Not built: waits for "complete".
Built (19 December 2026, CS1): a bin "Delete" among each tile's tools while arranging, before the pin, on every tile; one delete with the
menu (`docDel`), "Moved to Recently deleted · Undo"; a dashboard of one's own made from a file goes to Recently deleted too (a new kind of
the shelf), its three dots gaining Archive and Delete; "Remove" in Your data sources unchanged.

## Observation 400: every input field in the house theme, one code (19 December 2026, CS1)
The owner, with a screenshot of the home (1440-wide window, light) after "New folder": the folder's name field ("Name of the folder",
with its tick) drawn as the browser's own field: a plain system font, a thin grey box and the browser's thick dark-red focus outline.
"This input screen is not as per the Madhav House theme design. Fix it. This is applicable across the application wherever there is
an input screen."
What it shows: the field `#fd-name` (`templates/views/home.js` 1634) has no style of the house at all; elsewhere fields carry styles
of their own family by family (about a dozen rules on text fields in each of `shell.css` and `styles/portal.css`). Asked: one field
of the house theme, one code, for every place a user types (names, searches, numbers, dates, notes) across the app.
The owner, next (19 December 2026), on the same screenshot: "Also, why is Enter shown as a tile? That is also not as per Madhav House
theme design. That is supposed to be a button. Again, don't propose options to me and confuse me. Follow the Madav house theme design."
What it shows: the folder's tick (Enter) is drawn as a small tinted tile, and the field and tick stand together inside a tinted tile
(the "New folder" chip's box), instead of a field and a button.
Decided by the house theme, not asked (the owner's word): every typed field is the house's one field (the reading font at 14,
`--ctl-h` high, corner 9, the line colour's border on the panel, the hint in `--tx2`; typing: the accent edge with `--shadow-focus`,
never the browser's outline; light and dark alike), one block in both stylesheets, every family's own field rules deleted; a field's
Enter is the house's main button (`tb pz-go`), never a tile, and a field never stands inside a tile of its own. Not built: waits for
"complete".
Built (19 December 2026, CS1): one block "one field", word for word in `shell.css` and `styles/portal.css` (`:where()`, so a family keeps only
its place and width; `tests/test_fields.py`); every family's own field look deleted (round ends, the page's ground, 12.5 text, a focus of its
own), the bare fields' boxes made the field (search boxes, the Colours window's figures, the steppers); the home's New folder is the colour, the
field and the main button "Create" (`btn pri`) on the page, a folder renamed in place the field alone; the walkthrough block "CS1: one field of
the house for every place a user types"; the rule in `.claude/rules/ui.md` and `docs/reference/ui.md` ("One field").
**For this session (the owner, 19 December 2026)**: a question of look is never put to the owner as options; the house theme decides
it. Only what the house theme cannot answer (what a thing does, how far a removal goes) is asked.

## Observation 401: the home's tools move down into the row of All, Dashboards, Presentations; the Help icon off the top bar (19 December 2026, CS1)
The owner, introducing it as "important and sensitive", with a screenshot of the home (1440-wide window, light): the Help icon (?) at
the top bar's right marked in red; five icons of the top bar marked in green (the pencil, Present, Download, the data icon, Actions and
decisions), a green arrow from them down to the row above the documents, its tip just left of "All · Dashboards · Presentations" and
"New": "On the main screen, remove the help icon from the top bar and all the sections highlighted in green. Move it below as shown."
What stays on the home's top bar: the mark, Back and Forward, Full screen, Theme and Settings.
What it touches: the bar's plan (`templates/barplan.js`, U7 "the top bar the same on every page", H1's ? "the last icon at the right
of the bar on every page"), the home's row (`PORTAL.barplan.row`, `templates/views/home.js`, observation 120: one row, search left,
controls right). An exception to U7 for the home, the owner's. The phone's bar and its three-line sheet are BX5's fence.
Chosen (19 December 2026): the Help icon "Off the bar on every page" (the ? leaves the top bar on every page, the editing screen's top
line included; the manual still opens from Settings' Help row, its button "How to" (observation 397), the ? key and F1; H1's rule of
the ? on the bar replaced); a phone "Phone stays as today" (on a phone the home keeps its tools in the three-line sheet; a computer and
a tablet show the five in the documents' row). Taken as it stands, not asked: on the home the five stand in the row's controls, at
the left of All · Dashboards · Presentations and New, in the bar's order, each the house's icon button named on hover; their counts
and dots go with them; while the home is arranged, the bar's Undo, Done and Cancel stay where they are today. Not built: waits for
"complete".
Built (19 December 2026, CS1): no ? on the top bar of any page, the phone's sheet or the editing screen's top line (the manual from
Settings' How to, the ? key and F1); on the home the bar's own pencil, Present, Download, eye list and Actions and decisions stand in the
documents' row at the left of All (`PORTAL.barplan.plan`'s `down`, `PORTAL.shell.barDown`), the bar holding the logo, Back, Forward, Full
screen, Theme and Settings; a phone and a tablet unchanged. `docs/reference/ui.md`, the last section.

## Observation 402: a presentation's page of slides as the home and a dashboard: tools down, no "Your documents" (19 December 2026, CS1)
The owner, with a screenshot of a presentation's page of slides ("Organization", 16 slides, 1440-wide window, light): marked in red,
the line "Your documents" (with its round arrow) over the title; the five icons of the top bar (the pencil, Present, Download, Actions
and decisions, Review with its dot); the Help icon (?); a red arrow from the five to the right end of the line under the bar, where
"Your documents" stands, below the ?: "slides page - same / remove your documents sections".
Read as: the same as observation 401 on the home: the page's tools leave the top bar and stand in the page, at the right end of the
line under the bar (as a dashboard's actions stand at the right of its title row since DT1, observation 233); the ? off the bar (401
already, every page); the "Your documents" line removed (the bar's Back and the mark lead home). What draws it: the slide's read view
(`templates/views/lib/slide.js` 614, `.xp-top .back`) and the presentation's page of slides; a dashboard already has neither (DT1).
Chosen (19 December 2026): "Every page of a presentation" (its page of slides, a slide being read, its cover and its closing: the
page's tools leave the top bar for the right end of the line under it, as on a dashboard; a phone keeps them in the three-line sheet,
as in 401); "Your documents" "Delete its code" (the line and its code deleted from a presentation's pages; the bar's Back and the mark
lead home; the editing screen's own trail keeps its "Your documents"). The top bar of a presentation's pages then holds the mark, Back
and Forward, the trail, Full screen, Theme and Settings. Not built: waits for "complete".
Built (19 December 2026, CS1): on a presentation's page of slides (Organization's too), a slide read, its cover and closing the bar's
own tools (with Review and its dot) stand at the right end of the page's first line; "Your documents" deleted from those pages' code (Ops
KPIs' way back and the editing screen's trail kept); a phone and a tablet unchanged. `docs/reference/ui.md`, the last section.

## Observation 367: the phone app's feel on a tablet too (19 December 2026, BX5)
The owner, while observation 365 was being built: "Remember, what you're building should align with [tablet] also." What was built for 365
(touch feel, pages that slide, the tab bar, large titles and glass) takes effect at 640 points and narrower, the phone's width in the
code; a tablet is 744 to 1366 points wide (portrait and landscape), so today it gets none of it and keeps the computer's bar and look.
Open questions asked of the owner as selectable prompts (which parts on a tablet; what counts as a tablet); nothing built until the owner
says so.
Asked with two pictures (a tablet today at 820 by 1180: the computer's bar running off the screen, the name cut to "Charg…"; the phone
after 365). Chosen (19 December 2026): on a tablet all four parts, "Touch feel", "Pages that slide", "Tab bar", "Large titles, glass".
The top bar, in the owner's words: "Navigation has to be Same experience as on the phone, with the pixels and the width aligning to
[tablet], but don't make tiles and icons too big. They will follow the standard house theme design approach. Don't make it look weird."
(read: the phone's navigation, its bar with the three lines and their sheet, Filters and the tab bar, laid out to a tablet's width; tiles
and icons in the house theme's own sizes, never grown.) What counts as a tablet: "Touch screen to 1366" (a screen worked by a finger, up
to 1366 wide, portrait and landscape; never a laptop with a mouse). Order: "Next, before 366", then 366, then 361 to 364. Not built
yet: the owner has not said "start building" for it.
Then (19 December 2026, with observation 368): "Don't stop what you're doing. Once you finish what you're doing, fix these bug fixes
also, and then merge." Read as the go-ahead for 367 (it was next), then 368, each checked and sent to the coordinator to merge.

## Observation 368: six phone faults seen on the owner's phone (19 December 2026, BX5)
The owner, with five phone screenshots marked in red (light and dark, the app as on main after 365's steps 1 to 3):
"I still have the observations in the pop-up. I'm unable to scroll down. When a tile or presentation is in presentation mode, it's very,
very small. Even in presentation mode on a phone, it should appear in the same view as when I click on individual slides. Fix it. Move
the New button to create dashboard slides to the top row of the main page, and increase the dashboard and presentation all icon sizes
within that tile on phone. The icons are very, very small. When I click on search and then when I click somewhere on the phone, it should
cancel the search. Currently, when I click on search, it is expecting me to input something for that search window to go away. Fix it.
On the hero section, the change icon is always showing, and it is making the logo look bad. Only when the user clicks on the hero
section, show that change button quietly. It doesn't have to be persistently showing all the time. And bring dark/light mode from More
to the top bar on the main screen. On the top bar of the main screen, you will have New + Light Mode screen and the three lines, which
take you to the More icons window. Don't stop what you're doing. Once you finish what you're doing, fix these bug fixes also, and then
merge."
What the marks show, part by part:
- (a) The Download window on a phone (dark): the red mark rounds its foot, "Information only", "Title of the cover" and "Presented by"
  cut at the screen's edge: the window does not scroll down to them.
- (b) A presentation presented on a phone (light, "1 / 21"): the slide stands in the middle as a tiny landscape picture, its words
  unreadable; it should read as the same slide does when opened by itself on the phone.
- (c) The home on a phone (light): the row of the search, the three kinds (All, Dashboards, Presentations) and + ringed; an arrow from +
  to the top bar beside the three lines: New moves to the top bar; the three kinds' icons are too small in their keys.
- (d) The search opened (light): the field and its × ringed: a tap anywhere else cancels the search (today only the × or typing closes
  it).
- (e) The band (light): its pencil ringed, standing at the right over the logo: hidden until the band is tapped, then shown quietly.
- (f) The home's top bar: New (+), Switch light and dark (from the three-line sheet) and the three lines.
Nothing asked: the owner said to fix and merge.

## Observation 369: Add on a dashboard's top bar on a phone, the title right under it (19 December 2026, BX5)
The owner, with a phone screenshot of Chargeback (dark) marked in red: the pill "+ Add" under the bar ringed with an arrow to the top bar
beside the three lines; the band of empty room between the bar and the title "Chargeback" ringed. "In a dashboard page, move that add
option to the top row, and you will get enough space between the top row and the title. Remove that space and move the title above, so
this looks more professional." It replaces observation 365's "Stays at the top" for Add on a phone (and a tablet, the phone's
navigation). Built at once (the owner's instruction is to move it).

## Observation 403: the Download window's kinds as the house's rail, centred (19 December 2026, CS1)
The owner, on observation 391 as built (the kinds of file as small tiles, an icon and a title): "391 - change tiles to rail as per house
design and make it centre aligned".
What is asked: the kinds of file (HTML, a presentation file, PDF; a single page's own kinds too) stop being tiles and become the house's one
rail (observation 392: a light bordered tray, each choice an icon and its word, the chosen one filled with the app colour and white
text), the rail centred in the window. Built with observation 392 (the one rail).
Built (19 December 2026, CS1): the kinds of file (the presentation's window and a single page's own) are the one rail, each an icon
and its word, what it makes on hover, centred in the window on a computer and on a phone; the tile look deleted; the walkthrough's 391
block holds the rail and its centre, and the rail block reads it.

## Observation 404: the arranging tile's Delete in the house's delete colour (19 December 2026, CS1)
The owner, on observation 399 as built (the bin drawn in the tools' grey): "Why is the delete icon on tiles different than the house
theme design? As per the house theme design, delete is supposed to be red. Why can't you follow the house theme design for any UI
changes?"
The house: an action that deletes is in the bad colour (`--bad`: the one menu's `.mn-bad`, a source's Remove `.bad`). Built at once:
the bin `.fa-tb.fa-del` in `--bad`, under the pointer too (the tint behind it stays HT8's). For every later change of this session: a
new control is checked against the house's own component for its kind (a delete in `--bad`, a main button `pz-go`, a field the one
field, a row of choices the one rail) before it is reported.

## Observation 370: a wide table's row, once chosen, shown as one card of its details (19 December 2026, BX5)
The owner, with a phone screenshot of Chargeback's "Break down by any dimension" (dark): the table of resources and months, wider than the
screen, its rows ringed in red. "When you have a tile which is too wide and there is wide scrolling, if the user clicks on a row, when
that row gets filtered (especially if it's a table format), instead of just showing the row, can you show the details of that row as one
full tile instead of scrolling wide? In the initial screen, keep wide scrolling always, but if the user clicks on a specific row and the
row gets filtered, I'm thinking that row can be shown as full details rather than scroll. What do you think?"
Answered (BX5): agreed; a phone app's list-to-detail pattern. Proposal: while a table that scrolls sideways is filtered to one row, its
tile shows that row as one card the width of the tile: the row's name as the card's heading, then every column as a line (its name at the
left, its value at the right), the months one under another with their total; a key "All rows" gives the table back (the filter taken
off). Open questions asked as selectable prompts; nothing built until the owner says so (observation 356's "Keep sideways scroll" for
the table at rest stands).
Asked with a picture made in the real page at 393, light and dark, people's names made up (the table at rest; today after a tap; A, a
card a line each; B, the card with its months drawn). Chosen (20 December 2026): "B: card with months drawn" (the name, the total large,
the row's months as small columns, then its other columns as lines, then each month as a line; "All rows" gives the table back) and
"Phone and tablet" (wherever the phone's navigation is; a computer keeps its table). Built (20 December 2026, BX6, on the owner's "Yes, build it now"):
the engine's one table (`table` in `templates/views/lib/widgets/forms.js`, `rowCard`) shows the card where `PORTAL.kpiHost.phone()` matches, the table has
more than four columns or a split, and a click has filtered it to its one row (not on a slide); `docs/reference/pages.md`, "A wide table's chosen row as one card".

## Observation 371: the home's top bar with logos, no kinds row, a long search, a back arrow on every window (19 December 2026, BX5)
The owner, with six phone screenshots (dark) marked in red, taken from a copy of the app older than #445 and #446 (New and Switch light
and dark on the home's bar, observation 368; Add on a dashboard's bar, observation 369, both merged on main at the time):
"I said last time: move Add New Dashboard, New [presentation program], and New Data Source to the top bar. Also bring the icon for light mode and dark
mode to the top bar on the main page. Remove the text "Madav" on the top bar. This is not Madav, so don't add any text there. Let's use
that space to have the Madav logo on the left, the Madav Studio logo on the left, and then a few icons on the right side. In dashboards,
the add button: I told you to move it on the top bar, not above the chargeback title. It is looking very odd. Move it next to filters.
Follow the guidelines. Now that we have a bar on the phone at the bottom (Home, Dashboard, Slides, Settings), when in Home, there is no
need to show Dashboard, Slides, and All again. By default, always show All, and make Search a bigger tile, longer, instead of just icon.
Also, whenever there is a pop-up button or pop-up window (either coming from More or the top corner, but with an icon), always add a back
arrow with the house theme tile format (so that, for the user, back is more smooth and user-friendly than swiping up and down)."
What the marks show: the home bar's word "Madav" ringed; the band's pencil ringed; the row's three kinds ringed; the row's + ringed with an
arrow to the top bar; a dashboard's Add pill ringed with an arrow to the Filters key; Settings' title ringed at its left (where a back
arrow would stand).
Already built and merged: New with its menu (New dashboard, New presentation, Create with Madav, Your data sources) and Switch light and
dark on the home's top bar (#445); Add beside Filters on a dashboard's top bar (#446); the band's pencil only after a tap (#445).
New: (a) the home's bar: no word, the logos at the left, the keys at the right; (b) on a phone and a tablet the home's row without the
three kinds (the tab bar has them), All by default on Home, the search a long field; (c) every sheet and window opened from the bar or the
three-line sheet has a back arrow at its head's left, a house key. Asked: which logos (with a picture).
Asked with a picture of three bars (19 December 2026). Chosen: logos "A: M and MADAV" (the app's M mark, then the MADAV logo); the back
arrow: "Back arrow always takes back to the previous screen from where it was navigated from" (a window opened from the three-line sheet
goes back to the sheet; one opened from the bar or the page goes back to the page; a sheet's own inner list goes back to its rows).
Built at once (the owner's instructions; the coordinator: BX5 owns the phone's and the tablet's bar, the cosmetics session CS1 the
computer's).

## Observation 405: inside a folder, no second "New presentation here" and "New dashboard here" (20 December 2026, CS1)
The owner, with a screenshot of the home inside the folder "Brenvo" (1440-wide window, light), the two buttons "New presentation here"
and "New dashboard here" under "New folder inside" marked in red: "Inside a folder, I have, again, a new presentation and a new
dashboard. This is duplication. Remove it. Creation of new is always on the right side (New button). Clicking on the New button".
What it touches: `folderHead` in `templates/views/home.js` (`#docs-f-deck`, `#docs-f-dash`, in a folder of one's own and a section's
folder). Nothing is lost: the New button at the right (`#docs-new`) already makes a new dashboard or presentation inside the folder
shown (`DOC.newDashboard(DV.folder)`, `DOC.newDeck(DV.folder)`).
Chosen (20 December 2026): "Delete from the codebase" (the two buttons, their code, styles, words and checks; New at the right keeps
making things inside the folder shown).

## Observation 406: inside a folder, the folder's name alone, no "Your documents" before it (20 December 2026, CS1)
The owner, on the same screenshot (the folder "Brenvo", its path "Your documents › Brenvo" at the left of the search): "Also, just in
that slide, remove that text called "Your Documents." Just show the folder name and the tiles inside."
What is asked: inside a folder the path's first step "Your documents" and its arrow go; the folder's name stands alone, then its tiles.
The bar's Back and the mark lead home.
Built (20 December 2026, CS1): 405 and 406 together: the two buttons, `.docs-fhead-own`, `.docs-fh-acts` and their words deleted
(`folderHead` keeps a section's folder head: badge, name, question, figures); inside a folder the path starts at the folder's own name
("Board pack › 2027"). So that nothing is lost, the bar's Back now steps up out of a folder first (`PORTAL.shell.upFirst`, asked by the
shell's own Back in `templates/shell/views.js`), then leaves the home as before.

## Observation 407: the home's row: New, the kinds' rail, then the search; no "Your documents" (20 December 2026, CS1)
The owner, with a screenshot of the home (1440-wide window, light), its row: "Your documents", the search, the five page tools, the rail
"All · Dashboards · Presentations" and "New" (the rail and New marked in red, an arrow from them to the left, before the search, where
"Your documents" stands): "On the main page, move the highlighted section to the left before the search bar, and remove that text:
"Your documents." Sequence will be the following: New Rail , Search".
Taken as it stands (the house decides the look): on a computer and a tablet the home's row reads, from the left, New, the rail All ·
Dashboards · Presentations, the search; the five page tools (observation 401) stay at the row's right; the heading "Your documents"
is deleted from the home's row. The phone's row and bar (BX5's) unchanged.
Built (20 December 2026, CS1): on a computer and a tablet the row reads New, the rail, the search from the left (`.docs-shelfat` holds
what is put away, at the right with the page's tools; CSS `order` above 640 px, so a phone's row is as it was); the root's
"Your documents" heading deleted (`paintPath`); held by the walkthrough block "CS1: the home's row and a folder (observations 405 to
407)" and U14 brought up to the new order.

## CS1's state at the account change (20 December 2026, about 03:45 UTC)
Merged into main from `claude/s17-CS1`: 391 (#447), 397 and 399 (#448), 394 (#449), 400 (#450), 404 (#451), 392 and 403 (#455),
401 and 402 (#454), 405 to 407 (#461). Left, each on its own branch, pushed:
- **393, 395, 396, 398** (Upload, Folder and Drive act at once; Replace or Add on a source's card; one drop engine), branch
  `claude/s17-CS1-bringin` (from 9f850f2c on; main #461 merged in). Done: the engine's direct acts (`PORTAL.bringin.go`, `can`,
  `buttons`, `zone`), Bring your figures' five ways, Your data sources' direct acts with the Replace · Add rail, a page's own keys,
  every place's own drop code replaced by the one zone, Folder and Drive kept at every place that offered them (the engine's rail),
  the HT6 check reading the bar, rules and help entries, the walk block "CS1: Upload, Folder and Drive act at once; one drop engine";
  unit tests 619 OK before its last merge. Left: rerun the unit tests, its block and the Bring in / watched folder / drive / sources
  blocks on the merged tree, then report to the coordinator (its worker may push a later "State" line on that branch).
- **431** (the logo and Back take you home; a back arrow on every page), branch `claude/s17-CS1-431` (started; `wip 431`). The
  observation's text is on the coordinator's branch `claude/charming-clarke-hi2dzl`. To build: (a) the bar's logo opens the home's top
  out of any folder from every page; (b) Back up one folder per click, then the home (already by `PORTAL.shell.upFirst`, observation
  406); (c) the bar's Back on every page, enabled where nothing is earlier (it then leads home); a back arrow at the start of a window
  opened from another window (one shared helper); phone only checked. A walk block "CS1: the logo and Back take you home (observation
  431)".
- **366** (from the coordinator; the owner's choice "Fold into a count"): on a computer, a dashboard's title row's line "Also figures
  from: ..." (`PORTAL.shell.pages.here`, placed by `templates/views/sheet.js`) becomes one chip "Also figures from N dashboards"; a
  click lists them, each a link as now; not started. After 393 and 431.
Working rules for this session (the owner's): build only after "complete" or "start building"; a question of look is never asked, the
house theme decides; every control the house's own component (a delete in `--bad`, observation 404); no product name of another
company (`tests.test_names` before a report); the commit trailer "Co-Authored-By: Claude <noreply@anthropic.com>", no model name;
signed commits; merge origin/main before each report; push after every step.

## Observation 432: the dashboards vanished from the home (20 December 2026, BX7, urgent)
The owner: "What happened to dashboards? They just vanished from my homepage." and "I think dashboards do not exist." In the preview
(the artifact, version 265, from main 575712bc) the home's root showed two folders, "Brenvo" (1 document) and "DTCs" (Empty), "New
folder" and "Every document stands in a folder."; inside "Brenvo" a wide card "Brenvo" with a dashboard's grid icon and the presentation
"Annual performance review…" (14 slides). Earlier that day the example's twelve dashboards were there. Needs attention showed 21.
Cause (the app's, nothing deleted by the owner): a record of the browser's database (a dashboard's figures `page:<id>`, the data set
`budget`, a theme's files `theme:<id>`) was kept under its kind and the page's address (`keyOf`: `<kind>|<location.pathname>` in
`templates/ingest.js`), while the list of dashboards (`portal.pages`), the presentations, the folders and `portal.example` are kept per
origin. Inside the Claude artifact every published version opens at an address of its own on the same origin: the new version found the
list and no figures, and the home lists a dashboard only when its figures are read (`PORTAL.shell.pages.list` asks `pgData`), so all
twelve vanished. The presentation stayed (its list is in the small store, its slides in the `portal-canvas` database, not keyed by
address); the example, given once a browser, was not given again; the 21 is `portal.alerts`, written while the dashboards were open.
The wide "Brenvo" card is no document: it is the folder's own head (`folderHead`), drawn for a folder of one's own once the page is
opened again (the home's sections list the user's folders after a reload), against observation 405; "1 document" is the presentation.
Evidence: the walkthrough block "BX7" reproduces it on main (the example added at one address, the app opened at another: one dashboard
listed, the 14 records left under the first address). Ruled out: a deletion (a deleted dashboard waits seven days in Recently deleted,
which was empty); the shared store (`shared.js`, `mine.js` do nothing inside the artifact); `PORTAL.workspace.add` (it replaces nothing).
Not seen directly: the real runtime's address per version; that the slides still show their content confirms the database was not wiped.
Built (20 December 2026, BX7, branch `claude/s17-BX7`): inside the Claude artifact, as the browser's database opens, a kind with no record
under this address takes the newest kept under another address of this origin and the other copies go (`follow`, `templates/ingest.js`);
a web address or a file keeps each address's own, as before; `folderHead` answers no head for a folder of one's own (one line of
`templates/views/home.js`). Held by the walkthrough block "BX7: what the browser kept follows a new version of the artifact"; the rule in
`docs/reference/ingest.md` and `.claude/rules/ingest.md`.
The owner's way back: nothing is lost. Once this is merged and published, opening the artifact in the same browser carries the figures
from the earlier version's address and the twelve dashboards come back with their figures, folders and tiles; nothing to do. Only if
the browser's site data was cleared: `localStorage.removeItem("portal.example")` in that tab and a reload gives the example again beside
what is kept (a record is kept only where none is, nothing doubled).
## Observation 357: the minimum model for every worker (19 December 2026)
The owner: "Why are you using [the lighter model]? The minimum model should be [the stronger model] Medium." Part 8 had started 17.2's first four workers on the
lighter model, reading part 7's "standard model" that way. **From now on every worker session is started at least on the model the owner
named, at medium effort** (`create_session` with that model and `effort: "medium"`); this replaces "the standard model" in observation 329
and in part 7's handover. The three running workers (SC-store, PF3b, FL1) were stopped and restarted that way from their pushed branches.
DM2 had already finished on the lighter model (asked of the owner whether to merge it or rebuild it).
Then (19 December 2026, ~06:40 UTC): "If the task is complex, feel free to choose effort high extra, but the minimum is [the stronger
model] medium. You can go from [the stronger model] medium all the way till extra." **The coordinator chooses each worker's effort by
its complexity, from medium up to the highest; never below medium, never the lighter model.**

## Observation 430: design at one place: a theme for slides, the hero, dashboards, data and every later capability (20 December 2026, coordinator)
The owner: "I would like to give the user flexibility on the hero section, maybe by design theme. The user may be working on more than one
company, so it makes sense for the user to have more than one hero section, as when the HTML is downloaded, the hero section is copied to
HTML. Current design theme is more focused on [a presentation program]. Propose to me an idea where the design theme for slides, hero section, dashboard,
data, or tomorrow, whatever capability you bring in, I should be able to design at one place (like we design theme for slides in [a
design tool]). Propose to me so that the user designs at one place and everything follows from there. I would like to improve user
experience." (Numbered 430 by the coordinator to keep clear of CS1's 405 onwards.) Today: a design theme acts on slides and, since U8, on a
dashboard's own tiles when it wears one; the hero band is one record per browser (kind `hero`, `PORTAL.shell.hero`), edited in place by
its pencil, and copied into a downloaded file. Captured only; nothing is built until the owner says "start building". The proposal and the
owner's answers follow.
**The coordinator's proposal** (20 December 2026): the design theme becomes a company's whole look, designed at one place. Its editing
screen gains a rail of sections: Basics (colours, fonts, logo) · Slides (cover, closing, layouts) · Hero (the band and today's whole band
editor) · Dashboards (tiles, charts, figures) · Data (tables, lists) · Downloaded file; the preview shows the section chosen. Basics flow
into every section, and a section may set its own value. A theme card in Settings > Design themes shows its cover and its hero. A capability
registered in the core engine's table adds its own section by itself, as it appears in Admin Control. Today's hero record becomes the
default theme's hero; nothing is lost. The app's frame keeps the house theme (replaced on 22 December 2026 by observation 464 for three
values: the theme chosen in Settings gives the app its Brand colour, its Title font and its Reading font; built by step TH-B). **The owner chose:** (a) **"Slides, hero, dashboards, data"**,
and every later capability adds its section by itself; (b) **"The theme each one wears"**: the home shows the default theme's hero; a
dashboard and its downloaded HTML show the hero of the theme that dashboard wears; (c) **"Keep it, edits save to the theme"**: the band's
pencil stays, and what is changed there is saved into the theme the page wears; the same editor stands in the theme's Hero section;
(d) **"Keep 'Design theme'"** as the name. Waiting for "start building"; to be built after S19 unless the owner says otherwise.
The owner then asked to see a mock of the view and the experience: three screens at https://claude.ai/artifact/Jw9DPMFb1ZpFfnBqUEM6L7
(1 Settings > Design themes, one card per company with its hero and cover; 2 the theme's editing screen, clickable: the rail Basics ·
Slides · Hero · Dashboards · Data · Downloaded file, the Brand colour followed by every section; 3 where each theme shows: the home, a
dashboard wearing another company's theme, its downloaded file). A mock only; the app is not changed.
The owner on the mock (20 December 2026): "Looks right". Then: "Design theme proposal is good. Can you include this as part of the handoff? I will start that in a new session in a new account." The brief: `docs/briefs/DT.md`.

## Observation 431: the logo and the back arrow take you home; a back arrow on every page (20 December 2026, coordinator)
The owner: "What happened to dashboards? They just vanished from my homepage." with a screenshot: the home inside the folder "Brenvo"
(the folder's icon and name before New, "New folder inside", the folder's one presentation). Nothing was lost: since observation 406 (#461)
a folder's path starts at its own name, and the only way out was the bar's Back, so the folder looked like the whole home. Asked how the
way out should look, the owner: **"Clicking on the Madav logo or the back arrow should take you to the homepage. Every page should have a
back arrow."** Found: the bar's logo is a link to `#home` (`templates/shell/bar.js`, `#portal-brand`); on the home inside a folder the
address does not change, so a click does nothing; Back steps up one folder (`PORTAL.shell.upFirst`, 406). So: (a) a click on the logo
always opens the home at its top (out of any folder), from every page; (b) the back arrow from a folder goes up to the home (one level
per click in a folder inside a folder: the coordinator's reading, a small choice); (c) every page and window has a back arrow, on a
computer, a tablet and a phone (371 gave the phone's windows one). Numbered 431 by the coordinator (clear of CS1's numbers). For CS1
(406 and the wide bar are its), the phone's part checked with BX. **The owner: "Start building 431"** (20 December 2026); sent to CS1, after its 393 batch, before 366.
Built (20 December 2026, CS1): (a) a click on the bar's logo opens the home at its top from every page, also inside a folder on the home
(`PORTAL.shell.homeTop`, set by the home and asked by `#portal-brand`); (b) Back up one folder a click, then the home's top (406's
`upFirst`, kept); (c) the bar's Back stands on every page and a page opened by its own address has the home before it (`homeFirst`), so
Back leads home; a window opened from another window has a Back at its head's left that shuts it and shows the window it came from (one
code in `templates/win.js`: a window over a window, and `PORTAL.win.from` said by Settings' rows and Your data sources' actions); a
window opened from a page keeps its × alone; the phone's and tablet's bar and windows unchanged (their own back keys, given the same way
back). Held by the walkthrough block "CS1: the logo and Back take you home (observation 431)".
State (20 December 2026, CS1): done (a), (b), (c) as built above, with the rules (`.claude/rules/ui.md`, `docs/reference/ui.md`) and the
walkthrough block "CS1: the logo and Back take you home (observation 431)"; checked: the unit tests (620, OK), the token check, the
blocks CS1 431, CS1 405 to 407, OL0, WIN1, BG1a, CS1 394 and BX4 pass; N9, DM2 and U17 fail the same way on origin/main (N9 still
expects "Your documents" at the root, DM2 clicks the hidden Settings key on a phone, U17's control beside the Upload on a phone): main's,
left for their owners; left: nothing of 431.


## Observation 432: the example's dashboards gone from the preview (20 December 2026, coordinator)
The owner: "What happened to dashboards? They just vanished from my homepage." and, with a screenshot of the home's top (folders "Brenvo",
1 document, and "DTCs", Empty; "Every document stands in a folder."; no dashboard tiles), "I think dashboards do not exist." Inside
"Brenvo": a wide card "Brenvo" with a dashboard's icon and the presentation "Annual performance review" (14 slides). Version 265 in a fresh
local browser lists every dashboard of the example. Sent to the bug session BX6 as urgent (cause, fix, and how the owner gets them back).
- **366 built (20 December 2026, CS1)** on `claude/s17-CS1`: three or more sources fold into one chip "Figures from N dashboards" ("Also figures from ..." with a file of its own), a click lists them in the one menu; one or two stay the line of names; held by the walk block "CS1: many sources fold into one chip (observation 366)".

## Observation 433: the Brenvo deck replaces the annual review in the example (20 December 2026, the Brenvo session)
The owner: "Replace the old presentation with the new presentation." So the example every browser gets (`sample/brenvo/example.json.gz`)
holds the presentation "Brenvo 2026: the year, and what we ask for 2027" (a cover and 19 slides in seven sections, made by clicks:
`sample/brenvo/build/premium-deck.js`) in place of "Annual performance review 2026"; its 12 dashboards and the How to are unchanged.
The annual review was taken off by clicks before the example was made (`sample/brenvo/build/main-example.js`) and is kept on the branch
`claude/fictional-data`. The deck itself is on hold for a rebuild: on its first review the owner said "The presentation is not really
top-notch... Nobody presents such shitty dashboards to an executive committee", chose a "Board-room storyline", then "Skip for now"
(the branch's observation F1, `sample/brenvo/HANDOFF.md` 2.2).


## Observation 434: a round trip with the drive, guided (20 December 2026, session DRV, branch `claude/s17-DRV`)
The coordinator's brief: guide the owner through connecting the drive, opening a file from it as a dashboard, changing something on the
dashboard, writing it back to the drive, and checking the file on the drive shows the change.
**Found in the code before the owner started (main c9f3ede)**:
- **Where it can work: only at https://dtckit.pages.dev.** The drive's app is registered for that address alone (client "Madav Studio web",
  origin https://dtckit.pages.dev; the picker key for https://dtckit.pages.dev/*). The preview (a page inside the Claude app, on another
  address) is refused by the drive's sign-in, and the page there may not load the drive's own scripts. The web address serves main:
  Cloudflare's deploy of c9f3ede succeeded (20 December 2026, 04:29 UTC). Its script rule allows the drive's scripts (`site/_headers`).
- **Reading from the drive works (U13, CS1's Drive way)**: the file chosen is read in this browser and followed: saved again in the drive,
  the app tells (or uses it by autopilot) on opening and on Check now. Only `drive.file`: the app sees only files picked or made by it.
- **Writing back: the app never writes into the file it read.** The only writes to the drive are Keep my work in my drive (Settings, DS1):
  the whole workspace saved as `workspace.json` (and data sets as files of their own) in a folder the app makes in the drive. A change on a
  dashboard therefore reaches the drive only as that copy, not as a change of the spreadsheet chosen.
**The owner's answers (20 December 2026)**: tests at https://dtckit.pages.dev on both the computer and the phone; "write it back" means
**Keep my work in my drive** (the workspace copy in the app's folder), not the spreadsheet itself.
**The guided steps** (computer, Chrome or Edge): (1) + New > New dashboard > the card Upload > Create: "Bring your figures" with the rail
Upload · Folder · Drive · Paste · Type in; (2) Drive: the drive's sign-in window, then its picker; pick a spreadsheet; its columns are
listed; Next: Charts; Make; (3) Settings > Keep my work in my drive: switch on (the status line under it); (4) change something on the
dashboard (the pencil, a title or a tile); a few seconds later the status line says it saved; (5) in the drive, the app's folder holds
`workspace.json` with a newer time.

## Observation 435: Brenvo's dashboards and presentation not seen on the phone (20 December 2026, session DRV)
The owner: "why am I not able to see Brenvo dashboards and presentation on my phone?" Answers: the phone opens **https://dtckit.pages.dev
in the phone's browser** (not the preview), and **had opened it before today**.
**Checked in a stand-in browser at phone size (Chromium, 390 x 844, main c9f3ede's `site/` served with the host's own cache rule
`max-age=0, must-revalidate`)**: a fresh browser gets the example in about 2 s (the deck, the How to and the dashboards on the home); a
browser that first held the app before NV1 (932c7a0^: the old company's built-in pages, `portal.workspace`, `portal.sample` kept) and
then opens the new one gets it too (about 1 s). So neither "opened before" nor the old kept work stops it by itself in that browser.
(A first try without that cache rule showed the old page: the browser's own cache kept it. The host sends `max-age=0`, so that is the
stand-in, not the phone.)
**Not the cause**: the role (roles are off on main: `site/roles.json` `on: false`, everyone an editor, so `exGive` is not stopped as a
viewer); BX7's `follow` (inside the artifact only).
**Facts that matter for a phone**: the example is 6.2 MB packed, **33.3 MB of text unpacked** (its data sets 32.5 MB); `exGive` fetches it,
unpacks it with the browser's `DecompressionStream`, parses it and adds it; **any failure is silent** (`.then(null, function () {})`) and,
since `portal.example` is set only after success, it is tried again on every opening.
Still open: the phone's make and browser, and a screenshot of its home.

**434, the owner's first try (20 December 2026)**: "Nothing was updated in the drive folder, nor are the changes visible on" (the message
ends there). So the dashboard was made from the drive's file and Keep my work was switched on, but the drive shows no change.
**What the code does on that switch (templates/shell/drive.js, `kdSwitch` -> `kdSign` -> `kdSave`)**: the folder is named
"Madav Studio work" (the product's name + " work", `kdFolderName`), not the folder of the spreadsheet chosen. The first save sends
**every data set as a file of its own first, and `workspace.json` last**; a failure on any part stops the save before `workspace.json`
is written, and it is tried again later (`kdFail`, status "failed").
**Likely cause (to confirm with the owner's status line)**: every part is sent as one multipart request (`uploadType=multipart`,
`make`/`update`). The drive's documentation names that way for small files (5 MB or less, from memory; its page could not be read from
this session's network). This browser holds the example, whose two largest data sets are **10.9 MB each** as sent (then 3.8, 2.0, 1.7
MB...). If the drive refuses those two, the save fails every time and `workspace.json` is never written, on every browser that holds the
example. The fix would send a part over 5 MB by the drive's resumable way (`uploadType=resumable`). Not built: waits for the owner.

**434, the owner's expectation (20 December 2026)**: "The dashboard itself is not visible on the phone. I created this dashboard in a
browser on a laptop by taking a file from Google Drive, and I'm expecting the dashboard to be available on the phone, which I don't see."
**Why, from the code (main c9f3ede)**:
- A dashboard made from a file is kept **in that browser alone** (its figures in the browser's database, its tiles in its storage).
  Nothing sends it to another device by itself. The shared store carries a person's own work across devices only for the kinds
  `boards, plans, stickers, comments, sources` (`objects/rules.js` `KINDS`; "decks and dashboards will be lines here later",
  `templates/shell/mine.js`): **dashboards are not carried yet**.
- The one way today is by hand: Keep my work in my drive on the laptop (it saves the whole workspace into "Madav Studio work"), then on
  the phone Settings > **Continue from my drive**, which **replaces** everything the phone keeps with the laptop's copy, once; from then
  on the phone saves there too, and a newer copy from the other device is asked about, not merged.
- And that way is probably broken now: the laptop's save stops on the example's two 10.9 MB data sets (above), so the drive holds no
  `workspace.json` and the phone has nothing to continue from.
- The drive's file itself: the phone could make its own dashboard from the same drive file (Drive on the phone), but that is a second
  dashboard, not the laptop's.

**434, the owner's choice (20 December 2026)**: "Both now" (fix the save, then plan automatic sync), then **"Draft it as a requirement to
be fixed in a new account later."** Nothing built. The requirement, its two parts, open questions and checks: `docs/briefs/DRV-build.md`.

**434, part 1 built (21 December 2026, worker on `claude/s17-DRV1`, decision 5200)**: a file over 4 MB is saved into the drive by its
resumable way (a session, then one `PUT`), one up to 4 MB as before in one request. Waits for the owner's round trip at the app's own address.

**435 and 434's part 2, the owner's answers (21 December 2026, part 9)**: 434 part 2 (dashboards follow the person): "The shared store", "The data travels too", "Deleted on both". 435: "I'll check the phone" (436 is merged and live). Part 1 merged as DRV1 (#603).

**434, part 2 built (21 December 2026, worker on `claude/s17-DRV2`, decision 5210)**: a dashboard made on one device is on every other
device signed in to the same account at the app's own address, by itself, its data set with it (up to 200,000 rows, in parts); a delete
reaches Recently deleted on both; a cleared browser gets its dashboards back; the example is never sent.

## Observation 436: Brenvo for every user, in every browser (20 December 2026, coordinator)
The owner: "My request was: Brenvo used case is like [the first company's] data, appears for all users wherever they access their browser
from. Can you get that fixed?" Today (NV1, #458) the example is a workspace document given **once per browser** (`templates/shell/example.js`,
"portal.example"): a browser that deleted it, lost it (observation 432) or had it before #472 never gets it (again), and the newest deck
only reaches new browsers. The owner wants Brenvo's dashboards and presentation **part of the app itself**, seen by every user in any browser
on any device, as the first company's built-in pages were. Open question for the owner (asked, cut off by the account change): when a user
deletes a Brenvo piece, is it hidden in that browser only (recommended: Put back in Recently deleted; every other browser keeps it; nothing
removes it from the app), or can it not be deleted at all? To build in the new account, after asking that question.

**434, after clearing the browser (20 December 2026)**: the owner asked "By saving that data into a folder, what is the advantage? If I
clear browsing history in Chrome, data will still be available on my browser through this sign-in." Answered: clearing cookies and other
site data empties the app on that device (the Keep my work switch too); the drive keeps the work, but it comes back only through Settings
> Continue from my drive. Chosen: **"Add to requirement"**: it comes back by itself when the app opens empty and the person is signed in
(part 2 of `docs/briefs/DRV-build.md`). Not built.

**436, the delete question answered (20 December 2026, part 9)**: asked "when someone deletes a Brenvo dashboard or presentation, what
should happen?" (options: hidden in that browser, recommended; or cannot be deleted). The owner's own answer: **"Allow complete delete if
user doesn't want it"**. Read as: a person may delete any Brenvo piece completely; once deleted it stays gone for that person (it is not
given back when the app or the example is updated), and it is never impossible to delete. To build after S19; how far "complete" reaches
beyond one browser (no sign-in, nothing is shared between devices today) is asked again before building, with what will be visible.
Not built.

**436, how far a delete reaches (21 December 2026, part 9)**: asked "Without a sign-in, a browser can't tell your other devices. How far
should a delete reach?" Chosen: **"This browser, for good"**: a Brenvo piece deleted is gone in that browser for good (never given back,
also when the example is updated); other devices keep it until deleted there. Building (worker on `claude/s17-OB436`).

**436 built (21 December 2026, worker on `claude/s17-OB436`, decision 5180)**: the build writes the example's version beside it
(`site/example/brenvo.v`); each time the app opens it asks that version, and `portal.example` remembers each piece (dashboard,
presentation) as it was given and the pieces deleted. A browser missing a piece is given it; a newer example replaces the pieces the
person did not change (opening one is no change) and adds the new ones; a piece the person changed is kept as they made it (its newer
version is not given); a piece deleted (Recently deleted, or a Remove) never comes back in that browser; put back from Recently deleted it
is theirs again. Held by the walk block "Observation 436" on the app page.

## Observation 437: a design theme's brand colour is not applied to the app (20 December 2026, part 9 capture)
The owner: "When I apply a theme, the band color of the theme is not applied to the application." ("band color" read as the theme's
Brand colour, the name the owner gave the setting on 11 December 2026, "Band Color in Setting which is applicable across application".)
**Found**: this is what the rules say today, not a fault of the code. Since round step R1 a design theme's colours act on slides only
(`.claude/rules/themes.md`, "A design theme changes the slides only, never the app"; Settings' row says "A design theme's colours are for
slides only"). `templates/brand.js` `split()` (line 1671) moves the default theme's colours to `PORTAL.company.slides` and gives the app
`appOf(accent())`: the colour of Settings > Brand colour (`portal-prefs` `accent`), else the build's. Checked in a browser on `site/`:
a default theme with brand #C0392B leaves the app on #06AEFE, its slides on #C0392B. The app colour is set only in Settings > Brand colour
(`templates/shell/settings.js` `accentRow`, line 203; `accentUse`, line 189). Changing this reverses the R1 rule: asked of the owner.
Not built.

## Observation 438: Settings' colour goes back to the default after "Use it" (20 December 2026, part 9 capture)
The owner: "Also, in the settings, when I select a specific color in the color picker and click on "Use it," it goes back to the default
color. Something is wrong. Can you check and investigate and tell me your observations?"
**Found so far**: not reproduced on the built page (`site/index.html`, Chromium at 1440). Settings > Brand colour > Pick… opens the one
Colours window (`PORTAL.colour.open`, `templates/shell/head.js` line 549 `#cw-ok`); a tone, the field, the hue bar, a typed hash code,
the theme's row and a second pick each give Use it -> `change` -> `prefs.accent` kept, `accentUse(hex, false)` -> `PORTAL.brand.app`,
the bar's `--acc` and the Pick button take it, and it survives a reload; with a default design theme applied too. Places still to look
at, by where the owner saw it: (a) the published artifact or a phone (if the browser's storage is refused there, `applyPrefs` writes
nothing and the colour is lost at the next opening: `settings.js` line 128, `brand.js` `accent()` line 1667); (b) a design theme's own
Colours card, Brand row (`templates/editor/panel.js` line 280, its default "House colour"/"From the settings"), which is also reached
from Settings > Design themes. Asked of the owner where it happened. Not built.

**438, investigated further (20 December 2026, part 9 capture)**: the owner: "I did not ask you to change the design. I requested you to
come back with your observation on the bug I reported. Today, in the settings, if I am trying to change the band color, the application
is not allowing me. I select a color, and I click on the "Use This" button. It reverts back to the default color. Check and come back if
the bug is true or if I am doing something wrong." (Observation 437 is read as part of this bug, not as a design request; nothing about
themes is to change.) **The bug is real, and the owner is doing nothing wrong.** Reproduced on a copy of the published preview
(version 1797786825-8776) once the browser's storage for the page is full: Use it shows the colour for the rest of the visit, but it
is never saved, and the next time the app opens it is back to the default, with no message. Cause: `templates/shell/settings.js`
`applyPrefs` (line 128) writes `portal-prefs` inside `try { ... } catch (e) {}` and drops the failure silently; at the next opening
`templates/brand.js` `accent()` (line 1667) reads no `accent` and the build's colour stands. With storage free, the same steps work
(computer, phone and tablet sizes; the built page and the preview). Why storage fills up: the app keeps a person's work in the same
storage (data, slides, the example's pieces), so a well-used browser can reach the limit. Not confirmed on the owner's own browser
(it cannot be read from here). To fix after S19 (not built): say so when the colour cannot be saved, and keep the setting even when
storage is full.

## Observation 439: the band's logo does not grow in proportion (20 December 2026, part 9 capture)
The owner: "When I increase the size of the logo in the hero section, why is the logo not proportionally increasing its size? The whole
objective of increasing is being defeated." The screenshot: the front page's band (Brenvo's) being arranged, the logo chosen; its box
has been pulled out to most of the band's width and its whole height, but the logo inside is no bigger: it stands at the box's left at
the band's height, with empty box to its right.
**Found**: a corner does size the box proportionally (`templates/filelook.js` `size`, line 184), but the box is then kept inside the
band one side at a time (`put` -> `shareOf` -> `inBand`, line 175): once the box reaches the band's top or bottom, its height stops while
its width keeps growing, so the box loses the logo's shape. The picture is drawn whole inside its box (never stretched), so it can be
no taller than the band, and the extra width is empty. In short, the band's height caps the logo, and the handle keeps widening the box
instead of stopping. Asked of the owner what should happen when the logo reaches the band's height. Not built.

**439, corrected (20 December 2026, part 9 capture)**: the owner: "That is not true. If you see, there is enough space on the logos' top and
bottom. The user should be able to expand the logo size until the band's maximum. In the screenshot, that is not the case. It's a bug."
The owner is right; the reading above (the band's height caps it) was wrong: the logo is about half its box's height. **The cause is a
size cap in the stylesheet**: `templates/styles/portal.css` line 2596 `.brand.front .brand-logo{max-width:240px;...}` (the band's logo
in its plain row) also holds in the arranged band, because `.brand.front .brand-logo` outranks the stage's own rules
(`.hero-stage>.hero-it>img{...max-width:none}`, line 3094, and `.hero-stage>.hero-logo .brand-logo{height:100%}`, line 3095, which
does not lift the cap). So a logo box drawn wider than 240 px keeps a logo of at most 240 px; on a phone the cap is 96 px (line 3079).
The box itself sizes correctly (`templates/filelook.js` `size`). Likely fix (not built): `max-width:none` on the arranged band's logo
(line 3095). It is a bug, as the owner says; no question left.

## Observation 440: a dashboard's tabs and its tools overlap in the title row (20 December 2026, part 9 capture)
The owner: "I think tabs and right column icons are overlapping. Let's move tabs as a row below the title. Below tabs will be filters for
that tab, and the icons stay in the same row as the title." The screenshot (the data build's preview, the dashboard "How to", at about
2000 px): the red box marks the right end of the title row, where the last tabs ("Maps and points 12", a tab cut to "Th… page", "Gathering")
run under the page's icons (Present, Play, Read it to me, zoom, Download, the steps' icon, "Also figures from 4 dashboards", the arrow,
"93,781 records"); their words and the icons are drawn over each other. Under that row stand the filters (Month, Country, Region, Channel,
Product line, Product, +), then "Showing every row".
**Where it lives**: the title row is `.xp-titlerow` (`templates/views/lib/explore.js`; its look `templates/styles/portal.css` lines
2040 to 2063): the title, the tabs strip `.wg-tabs` (made in `templates/views/lib/widgets/kpi.js` line 1126) and the tools `.xp-top`
(`.sm-acts`, `.wg-toolrow`) on one line that never wraps (step PT1, observation 304, line 2052: "one row: the title, its tabs, then the
page's tools as icons... never a second line"). Both the tabs (`flex:0 1 auto;min-width:0`) and the tools may shrink, and the tabs
strip scrolls inside itself, so when both are long they give way into each other. A phone already puts the tabs under the title
(line 2058 on, step PHN3a).
**Asked**: the tabs on a row of their own under the title, the page's filters under the tabs, the icons on the title's row at its
right. This replaces PT1's "one row... never a second line" for the tabs on a computer. Not built.

**440, the owner's choices (20 December 2026, part 9 capture)**: the owner asked "Ask me questions on the tabs and icon section." Chosen:
- the filters: **"Same filters, moved"**: the page's one row of filters stands under the tabs and still filters every tab alike (no
  filters of a tab's own);
- many tabs: **"Wrap to a 2nd line"**: the tabs continue on a second line, every tab always visible (no sideways scroll of the tabs);
- a narrow window: the owner's own answer, **"Move icons under three dots with more options."**: the icons that do not fit on the
  title's row go into a ⋯ menu of more options at its right end (in place of the words giving way or a sideways scroll);
- where: **"Every dashboard"**: title and icons on top, then the tabs (when there are any), then the filters, on every dashboard.
Not built (waiting for "start building" or the coordinator's plan).

## Observation 441: the weather and the KPIs out of range cannot be chosen, and a grey ground behind them (20 December 2026, part 9 capture)
The owner: "Why can I not change the section when I click on it? Also, why is there a grey background behind it?" The screenshot (the data
build's preview, the dashboard "How to" on its editing screen, a tile chosen in the panel): the red box marks the band from "Showing every
row" down to the steps strip: the weather card "Cloudy / Some figures out of range · 11 / 131 out of range" with its cloud, and the
line "11 KPIs out of range · 7 in red, 4 in amber" with its twelve chips, all on a light grey ground.
**Found**: these two are not tiles but the dashboard's own rows, drawn over the tiles by the engine, so a click chooses nothing and no
card opens for them:
- the weather (group FR-S, plan row F32): `wxRow` (`templates/views/lib/widgets/kpi.js` line 407, drawn by `templates/weather.js`) is
  put before the alerts line by `templates/views/lib/widgets/reading.js` line 744; its only control is the switch "The weather of the
  business" in the Dashboard card, shown with nothing chosen (`dWxRow`, `templates/editor/dashpanel.js` line 57);
- the alerts line: `alerts(grid)` (`templates/views/lib/widgets/model.js` line 779), worked out from each tile's own alert rule; it has
  no switch and no card (a tile's rule is changed on the tile).
- **The grey ground** is the weather's "light" on the whole board, by design (FR-S: "the dashboard's light and sky showing the overall
  state"): `PORTAL.weather.light` sets `data-wx` on `.wg-board` and `templates/styles/portal.css` lines 3403 to 3407 tint its top
  360 px (Cloudy: grey, `--tx2` at 7%); the card itself is grey for Cloudy too (`.wx-sky.wx-cloudy`, line 3385).
Asked of the owner what a click on them should do and whether the grey ground stays. Not built.

**441, the owner's choices (20 December 2026, part 9 capture)**: what a click does: **"Choose it, show its card"**: on the editing screen a
click chooses the weather card or the "KPIs out of range" line like a tile, and the right panel shows its card (show or hide it; for the
weather, its look). The grey ground, the owner's own answer: **"The switch should be on the right panel when the user clicks on the
weather card"**: read as the weather's switch (today "The weather of the business" in the Dashboard card, `dWxRow`) and the choice of
its light on the dashboard's ground stand in the weather card's own panel, reached by a click on the card; whether the light starts on
or off is not said (today on, with the weather). Not built.

## Observations 442 to 447: on an iPad (20 December 2026, part 9 capture)
The owner sent six screenshots from an iPad (the app at the web address, dark and light), with the words "iPad issues.maybe same. In
phone", then "Remove madav logo from top". Each is written apart; what a red mark shows is read from the picture; the meaning of a mark
without words is asked.

### Observation 442: the show's corner keys stand over the slide (IMG_0592)
A slide presented (6 / 20, "The flagship carried the growth"), light: the red circle marks the slides' list (≡) and Home keys at the
slide's top left; they stand on the slide itself, over its small heading over the title (one letter "Y" shows between them).
**Where**: the show's corner keys (`templates/present/show.js` line 234, `#pz-home` and the list beside it); on a phone they stand in the
screen's corner off the slide (`.claude/rules/present.md`, step PHN5), but on an iPad the slide fills the screen to the keys' place.

### Observation 443: a row of its own for the slide's pager (IMG_0591)
A slide read ("The year as a road", 3 / 19), dark: the two red lines mark the band between the top bar and the slide, empty but for the
pager "‹ 3 / 19 ›" at its right; the slide starts below it. **Where**: the page of a slide read on a tablet (`PORTAL.phoneNav`; the
slide's reading screen in `templates/shell/slides.js` / `decks.js`); the meaning (the pager on the bar's row, or the row gone) is asked.
**Built** (branch `claude/s17-OB443`, decisions 5110 to 5112; `docs/reference/ui.md` "A slide's pager on a tablet's bar"): on a tablet
the bar shows the page's pager (`#portal-pager`, `templates/shell/bar.js` `pgPaint`) and the first line, which held only the pager, goes;
a phone keeps its first line (it holds the pager alone there too: reported, not changed), a computer's holds the pager and the page's tools.

### Observation 444: an empty place at the right of a presentation's head (IMG_0590)
A presentation's page of slides ("Brenvo 2026: the year, and what we ask for 2027 · 19 slides · Yours"), dark: the red ring marks the
empty right end of its head row. **Where**: on a computer that place holds the page's own tools (step CS1, `PORTAL.shell.barDown`,
`.claude/rules/ui.md` "The page's own tools in the page"); on a phone and a tablet (`PORTAL.phoneNav`) they stand in the three-line sheet
instead, so the row's right end is empty. What should stand there is asked.

### Observation 445: the three-line sheet on the home (IMG_0589)
The home, dark, the bar's three-line sheet open ("Madav": This page: Edit this page, Present, Download, Arrange Home Page, Needs
attention 20, Actions and decisions, Full screen; The app: Settings): the sheet is ringed in red, with a red arrow from it up to the
bar's keys at the top right (between + and the light-and-dark key), and a line on to the band's picture at its right. Read as: on an iPad
these tools should stand on the bar (there is room), not in a sheet; asked. **Where**: `PORTAL.phoneSheet` and the bar's plan
(`PORTAL.barplan.plan` `sheet`, `templates/shell/bar.js`), carried to a tablet by `PORTAL.phoneNav` (observation 367).

### Observation 446: "Remove madav logo from top" (IMG_0588)
The home, dark: the red ring marks "MADAV · built to think with you" on the top bar, beside the M mark. The owner: "Remove madav logo
from top". **Where**: `templates/shell/bar.js` lines 376 to 387 (`#portal-logo`, `lgPaint`, `PORTAL.shell.barLogo`), handed by the home
(`templates/views/home.js` line 518, the band's logo `BV.logo`); shown only on a phone and a tablet's home. It was chosen by the owner in
observation 371 ("A: M and MADAV"); this replaces that choice. How far the removal goes is asked (CLAUDE.md: ask each time).
**Built** (branch `claude/s17-OB446`, decision 5140): `#portal-logo`, `LG`, `lgPaint`, `PORTAL.shell.barLogo`, the home's call and
`.bar-logo` deleted; `html.bar-home` (the word hidden) stays, set by `hmPaint`; the walk's block "Observation 446".

### Observation 447: the band arranged on an iPad (IMG_0587)
The home, dark, the band being arranged, the text "Studio by Madav.ai" chosen: one red ring round the text's box, whose frame is much
taller than its line of words and whose tools (Duplicate, Delete) stand half hidden at the band's top edge; one large red curve round the
side panel "The band" (Text card: Size, Weight, Align, Colour, Order, Duplicate, Delete) and the bar's keys over it (Undo, Done, Cancel,
+, light and dark, ≡): the panel covers the band's right part (its picture) while it is arranged. **Where**: the band's objects
(`templates/views/home.js` `heroCard` line 750, the tools `.hero-tools`, `templates/styles/portal.css` lines 3090 to 3112) and the one
side panel (`PORTAL.sidePane`, `templates/shell/head.js` line 210) on a tablet. Asked.
Not built.

## Observation 448: an empty tab's "No KPIs in this tab yet" is one column narrow on a small window (21 December 2026, part 9 capture)
Found by 440's worker (on main too); the owner, through the coordinator: "Capture and fix it". On a dashboard, a tab with no tile shows
its box "No KPIs in this tab yet. Add one with the plus on top, or move one here with the tabs…" one column of twelve wide at 641 and
390 pixels (measured: 66 px of a grid 609 and 358 px wide; whole at 1440).
**Cause**: the box is `h("div", { cls: "empty wg-none w12" })` (`templates/views/lib/widgets/reading.js` line 718) in the grid of twelve
columns (`.grid`, `templates/styles/portal.css` line 262); a tile is `.wg-row`, which spans twelve at every width (line 1286), but the box
takes its width only from `.wg-grid>.w12{grid-column:span 12}`, which stands inside `@media (min-width:1000px)` (line 1287), so under
1000 px it falls into one column. **Fix**: `.wg-grid>.wg-none{grid-column:1/-1}`: the box is the grid's whole width at every size.

**442 to 447, the owner's choices (21 December 2026, part 9 capture)**:
- **446**: **"Delete from the code"**: the home's wordmark on a phone's and a tablet's top bar goes from the codebase (`#portal-logo`,
  `lgPaint`, `PORTAL.shell.barLogo` in `templates/shell/bar.js`, the home's call in `templates/views/home.js` line 518, its style
  `.bar-logo`, its words and checks); the bar keeps the M mark and its keys. It replaces observation 371's "A: M and MADAV" for the
  wordmark (the M stays).
- **442 and 443**: **"Off the slide, pager up"**: while presenting on a tablet the slides' list and Home keys stand in the screen's
  corner beside the slide, never on it (as on a phone); a slide read shows its pager "‹ n / N ›" on the bar's row, and the row it had
  of its own goes, so the slide starts higher.
- **444 and 445**: **"Tools on the bar"**: on a tablet the page's tools stand on the bar and at a presentation's head's right end as
  icons, as on a computer; the three-line sheet keeps only what does not fit; a phone unchanged. It narrows observation 367 (the
  phone's navigation carried to a tablet) for the bar's tools.
- **447**: **"Fix both"**: in the arranged band a text's box fits its words and its tools stay on the screen; on a tablet the side
  panel no longer covers the band (rising from below as on a phone, or the band narrowing beside it).
Not built.

**After 442 to 447 merged (21 December 2026, part 9)**, two points the workers left, answered by the owner:
- **443 on a phone**: "a slide read on a phone still has a row above the slide holding only the pager"; chosen **"Phone too"**: the
  pager stands on a phone's bar as on a tablet, and that row goes.
- **445 for a dashboard**: "a dashboard's own title-row tools (Play, Read it to me, …) still go into the three-line sheet" on a tablet;
  chosen **"Yes, same as home"**: on a tablet they stand on the page's bar or head where they fit, as the home's do.
Building (one worker on `claude/s17-OB449`, both touch the bar's code).
**Built** (branch `claude/s17-OB449`, decisions 5170 to 5177; `docs/reference/ui.md` "A slide's pager on a phone's bar; a dashboard's own
tools in its head on a tablet"): a phone's slide read, cover or closing shows "‹ n / N ›" on the bar and its pager's row goes (the name
gives way with …, about 42 px at 390, hidden under 380 where it would be a letter); on a tablet a dashboard's own tools stand in its title
row as on a computer, those that do not fit fold, with no ⋯ of the row's own, into the bar's three-line sheet alone; a computer unchanged.

## Observations 450 to 454: on an iPad, again (21 December 2026, part 9 capture)
The owner sent five screenshots from an iPad (dark, the app at the web address), no words, then "Let me explain to you each of the
issues, or ask me questions." Each is written apart; what a mark means is asked.

### Observation 450: a chart's tap card (IMG_0603)
The dashboard "Sales 2", its chart of revenue by month: a tap on Sep 2026 opened the card "Sep 2026 · 22,598,544 revenue (eur) · Show
only this" over the bars; the red ring marks the card. **Where**: the one rule of a chart's hover and tap card, `tipOn` and `TAP`
(`templates/views/lib/kpihost.js` lines 503 to 515: on a touch screen a tap shows the card, "Show only this" in it filters). The meaning
(it covers the bars, its size, its words "revenue (eur)" in small letters, or that a tap should filter at once) is asked.

### Observation 451: Settings opens over the open list of KPIs out of range (IMG_0602)
The data source "Sales" (its rows), the bar's Needs attention list "20 KPIs out of range" open down the right, and Settings opened over
it: two panels stacked, the list showing beside and under Settings; ringed together. **Where**: the bar's Needs attention menu
(`templates/shell/bar.js` line 117, `alMenu`) and Settings (`templates/shell/settings.js`, `openPanel`/`closePanel` line 169): opening
one does not shut the other on a tablet. Read as a fault (one panel at a time); confirmed with the owner.

### Observation 452: the home's top bar (IMG_0600)
The home: a red ring along the whole top bar, from the M mark at the left to the keys at the right (Edit, Present, Download, Saved
views, Needs attention 20, Actions, Full screen, +, light and dark, Settings), touching the device's own status line above it. The
meaning is asked.

### Observation 453: the band's right edge (IMG_0598)
The home: the red ring marks the band's right end, where its picture (the Studio mark) stands and a strip of lighter green runs past the
picture to the band's edge. **Where**: the band's ground and its objects (`templates/views/home.js`, the stage `.hero-stage` scaled to
the band's width, line 562; `templates/styles/portal.css` lines 3088 to 3112). Asked.

### Observation 454: the band's panel on an iPad (IMG_0597)
The home scrolled down, the band being arranged (its text "The name" chosen, the keyboard's bar at the foot): the panel "The band" (Text,
Picture, Icon, Line; Text: Size 28, Weight, Align, Colour) stands in the middle of the screen over the documents' tiles, and the band
itself is out of sight above; ringed. It follows observation 447's fix (#576: the panel no longer covers the band). Asked.
Not built.

**450, the owner's words (21 December 2026)**: "On iPad, when I click on the graph or on a tile, it should behave like a computer. Take
away straight away into the next one. No need to ask. Show only this." Read as: on an iPad a tap on a chart's part filters at once, as a
click does on a computer, with no card asking "Show only this" first (`TAP` in `templates/views/lib/kpihost.js` lines 503 to 515, the
touch screen's card before a filter). Not built.

**451, the owner's words, made a rule for the whole app (21 December 2026)**: "Next, this bug is across all three: laptop, phone, and
iPad. When a user clicks on something, if the user clicks somewhere outside of that window, somewhere on the screen, or clicks on a
different icon, the previous should go away. Currently, across the application, if a user clicks on a specific icon tile, the
expectation is to go back and click on it again to cancel it. It should be seamless, like any other application. If a user clicks
somewhere else, that should go away. Is it clear for you?"
Read as: on a computer, a phone and a tablet, whatever a click or a tap opens (a menu, a list, a card, a pop-up, a bar's panel such as
Settings, Needs attention, Actions and decisions, Saved views, Download, the ≡ sheet, a tile's three dots, a filter's list, a chart's
card) shuts by itself when the person clicks anywhere outside it or presses another key; it never waits for its own key to be pressed
again; opening another one shuts the first (observation 451's two panels stacked is one case of it). Today each place shuts in its own way
(e.g. `closePanel` in `templates/shell/settings.js` line 169, `alMenu` in `templates/shell/bar.js`, `setDrop`'s `away` in settings.js);
the fix is one rule for all, so a new place gets it by itself. What stays open on purpose (the editing screen's right panel, a side
panel docked beside a page) is asked. Not built.
**451, chosen (21 December 2026)**: **"Work panels stay"**: the editing screen's right panel and the Ask Madav side panel stay open while
the person clicks the slide or the dashboard, and close with their ×; everything else closes on a click elsewhere or another key.

**452 and 453, the owner's words (21 December 2026)**: "Top bar: if you see on the top, it's not clearly visible. Also, on the hero
section, why is there a separate color on the iPad hero section, which is not there on phone?"
- **452**: the top bar on an iPad is not clearly visible: in the screenshot the device's status line (the time, the date, the app's name)
  runs into the bar and its M mark, and the bar's keys stand faint on the page. Likely cause: the phone's frosted glass bar carried to a
  tablet (observation 365 step 4, "the top bar ... frosted glass (mostly opaque ...)", by `PORTAL.phoneNav`, observation 367) and the
  bar's room under the device's status line (`env(safe-area-inset-top)`, `templates/shell.css`); to be measured on the iPad's size.
- **453**: on an iPad the band shows a second colour at its right end (a lighter green strip past the picture) that a phone does not.
  Likely cause: a phone draws the compact band (step PHN4, its own row from the band's logo, name and picture), a tablet draws the
  arranged stage scaled to the band's width (`templates/views/home.js` line 562), so the stage's own ground or the band's glow
  (`.brand.front.free.ed::after`, `templates/styles/portal.css` ~3090) shows where the scaled stage does not reach the band's edge; to be
  measured on the iPad's size.
Not built.

**452 and 454, chosen (21 December 2026)**: 452: **"Solid bar"**: on a phone and a tablet the top bar is solid in the page's own colour,
as on a computer, with clear room under the device's status line (it replaces observation 365 step 4's frosted glass for the top bar;
the measured cause: `.bar{background:color-mix(in srgb,var(--bg) 72%,transparent);backdrop-filter:...}`, `templates/shell.css` line
4103). 454: **"Band stays in view"**: while the band is arranged on a tablet, the band stays at the top in view and its panel sits low,
above the keyboard, so each change is seen as it is typed. Not built.

## Observation 455: a pop-up moves the page behind it, and cannot be scrolled (21 December 2026, part 9 capture)
The owner: "Whenever there is a pop-up, for example, the band, when I'm trying to change the pop-up, the background screen also changes.
Also, with the pop-up, I'm unable to scroll. The pop-up screen has to be in the center of the screen, and when the user is working on
that, only that screen changes, not the background. The back screen bubbles."
Read as, for every pop-up (window) of the app: (a) it stands in the middle of the screen; (b) while it is open the page behind it does not
move: no scroll, no bounce ("bubbles"), no change of place as the pop-up is used or typed in; (c) the pop-up itself scrolls when it is
longer than the screen (a finger or the wheel scrolls it, never the page). **Where**: the windows `.pz-card` and the side panel
(`PORTAL.sidePane`, `templates/shell/head.js` ~210); a phone's windows rise from the foot (`.claude/rules/ui.md`, step PHN6) and the page
behind stands still on a phone (observation 365); scroll containment stands only on a few parts (`overscroll-behavior:contain` on
`.bm-body`, `.adm-tbl`, `templates/shell.css` lines 1954, 3676), none on the band's panel. It touches 454's choice ("the band stays in
view, its panel low"): asked.

## Observation 456: a pop-up and the page behind are the same black in dark (21 December 2026, part 9 capture)
The owner: "Also, can you make a little variation in the color of the pop-up and the backend? Both look the same dark black. It's very
difficult to visualize and work on it." **Found**: in the house theme's dark face the page is `canvas` rgb(23,21,18) and a panel or window
is `panel` rgb(32,31,28) (`themes/house.json` `faces.dark`), a step of about 9 out of 255, with a faint line (`line`
rgba(233,228,220,.11)). The fix is a value of the house theme (no stylesheet writes a colour, `.claude/rules/ui.md`): asked how far.
Not built.
**455 and 456, the owner (21 December 2026)**: "Want these issues to be reviewed across the application, not just one case." Both are
rules for every pop-up, window, sheet and panel of the app on a computer, a phone and a tablet (as 451), reviewed place by place, never a
fix of the band's panel alone.
**455 and 456, chosen (21 December 2026)**: 455 for the band: **"Centre, page still"**: the band's panel is centred as every pop-up, the
page behind stays still, and the band's change shows live in a small preview inside the panel; it **replaces 454's "Band stays in view"**.
456: **"Lighter panel, dim page"**: in dark, every pop-up and panel a clearly lighter grey with a firmer edge, and the page behind
dimmed while a pop-up is open (values of the house theme's dark face, `themes/house.json`).
**454 and 455, the owner's choice (21 December 2026, part 9 coordinator)**: "Centred, page still": while the band is arranged on a tablet its panel stands in the middle of the screen, the page behind holds still and the panel scrolls itself (455's rule), replacing 454's "panel low"; built for the band's panel in OB452, as a rule a later step gives to every pop-up.

## Observation 457: a window and the band's panel still wait for their × (21 December 2026, part 9 capture)
The owner: "I clearly said: whenever there is a pop-up or a window, when I click outside of that pop-up or anywhere on the screen, it
should go away. Even now, the system is expecting me to go and click on the cross button to close that window. It should behave like the
industry standard. Clicking anywhere else should take it away. Example: I'm trying to change the band color of the hero section. I have
the pop-up, and I click outside. The pop-up should go. Do we still have confusion?"
**Found**: observation 451's one rule (`PORTAL.away`, `templates/away.js`) was handed every menu, list, card and bar panel, but not the
windows: its own header says "a press inside a window that stands over the page (a dialog with its veil) shuts nothing under it", and
no window (`.pz-back` / `.pz-card`: Download, Admin Control, Web and foot, the start window, Design themes…) nor the band's panel
(`#hero-card`, `heroCard` in `templates/views/home.js` line 799, centred since 455 by `PORTAL.popMid`, `templates/shell/head.js` lines
250 to 276) is handed to it, so they shut only by their ×. (The Colours window alone already cancels on a click on its backdrop.)
**Wanted**: every pop-up and window shuts on a press anywhere outside it, as in any application, the band's panel too; only the two
work panels of 451's choice (the editing screen's right panel, Ask Madav) stay. Asked: what a window with changes not yet saved does on
such a press. Not built.
**457, chosen (21 December 2026)**: **"Keep and close"**: a press outside a window with changes not yet confirmed keeps them and shuts
the window (Undo takes them back); no question before it shuts.

## Observation 458: the band's text has a white frame, and its panel is a panel of its own (21 December 2026, part 9 capture)
The owner: "Hi, there is a border to that text, a white border. When a user enters text on the right panel, the user should be able to
decide if the user wants to add a border or not. The right panel should give all capabilities of text. It should use the same engine
that is used by slides, and dashboards. I don't want a separate right sidebar for each capability. Do we have a separate one currently
for the hero section? Can you check and confirm?" The screenshot (the band arranged, light): the red box marks the text "Design Studio by
Madav.ai" with a thin white frame round it.
**Found, and confirmed: yes, the band has a panel of its own.** `heroCard` (`templates/views/home.js` line 799) builds its own rows through
the panel builder (`PORTAL.panel`): for a text only Size, Weight (three), Align and Colour, then Order, Duplicate, Delete; a picture,
an icon and a line a row or two each. It is not the canvas's text with the one card table (`PORTAL.cards.of`, `paneSecs` in
`templates/editor/pane.js`) that slides and dashboards use, so a band's text has none of a slide's text capabilities (font, italic,
underline, spacing, a fill, a border, effects…). The band's objects are kept by their own kit (`PORTAL.filelook.kit`, `templates/filelook.js`),
not as canvas things. This breaks the rule "one central component per thing" and "one pane builder, one card table"
(`.claude/rules/editor.md`).
**The white frame** is not a border the text keeps: it is the arranging frame, drawn in the text's own colour while the band is arranged
and the pointer is over it (`.brand.front.ed .hero-it:hover … {outline-color:currentColor}`, `templates/styles/portal.css` line 3103;
a chosen thing's frame is the accent, line 3113). It is not saved and not shown once Done is pressed.
Asked how far the change goes. Not built.
**458, chosen (21 December 2026)**: **"Band on the slide engine"**: the band's texts, pictures, icons and lines become the canvas's own
things, edited in the one right panel through the one card table with every capability of a slide's text, picture, icon and line (a
border on or off, fill, font, effects…); the band's own panel (`heroCard`) and its own kit's editing are deleted from the code; a band
made before is carried over into the new form once, nothing lost. And **"Like slides"**: while arranged, an object shows the slide's
editing screen's own hover outline and the accent frame when chosen (the frame in the text's own colour, `portal.css` line 3103, goes).
Not built.
**458, when (21 December 2026)**: the owner: **"After 457 lands"**: 458 starts once 457 is merged.
**458, built (21 December 2026, step OB458, branch `claude/s17-OB458`; decisions 5400 to 5416, `docs/adr/5400-the-band-on-the-slide-engine.md`;
the record `docs/briefs/OB458-build.md`)**: the band's pencil opens the slide's editing screen with the band alone on its stage; a text, a
picture, an icon and a line of the band are the canvas's own things with the slide's own cards in the one right panel (a border on or off,
fill, font, italic, spacing, effects…); the band's ground is set by the screen's own colour and gradient rows; the hover outline and the
accent frame are the screen's; the band's own panel, card, kit editing, menu, tools and keys are deleted from the code; a band made before
is carried over once with every part kept; a downloaded file still shows its band; on a tablet the panel is the pop-up in the middle with
the live preview and a press outside is Done.

## Observation 459: one engine for similar objects, across the app (21 December 2026, part 9 capture)
The owner: "I clearly requested the coordinator that I don't want separate engines. I'm surprised to still know that there are separate
engines. I want one engine for similar objects that is used across. Can you analyze the code and tell me: are there multiple engines for
a similar object? I thought this was covered during unification."
**Found** (a first pass through the page code on 21 December 2026; the unification of steps AF-A to AF-I joined slides and dashboards, not
the places around them):
1. **The band's objects** (text, picture, icon, line): their own kit (`PORTAL.filelook.kit`, `templates/filelook.js`), their own typing
   (`contenteditable` in `templates/views/home.js` line 617) and their own panel (`heroCard`, line 799), not the canvas's things, typing
   and card table (observation 458).
2. **A downloaded file's tiles of words, pictures and shapes**: drawn by the viewer's own code (`templates/viewer.js`: `.v-thing` line
   503, `shapeOf` line 480, `joinsLay`), not by the canvas's renderer (`templates/canvas/renderer.js` `shapeOf` line 676). Kept apart on
   purpose by step OL-3d (observation 271, "the viewer stays apart, no core logic in the file"), although a dashboard's own file carries
   the playing slice since step DF1.
3. **Menus and dropdowns**: one look (`.mn`, step HT7), but several builders of their own: the editing screen's `menuAt`
   (`templates/editor/steps.js` line 685), the templates' `menuAt` and `thDrop` (`templates/shell/templates.js` lines 543, 300),
   Settings' `setDrop` and `fontPick` (`templates/shell/settings.js` lines 248, 455), the sorter's `menuOpen` (`templates/sorter.js`
   line 98), the canvas's `menuOpen` (`templates/canvas/moving.js` line 668), the home's tile menus (`templates/views/home.js`
   `menuAway`), a page filter's list (`templates/views/lib/kpihost.js` `awayList`), the tile head's (`headdraw.js`) and others; each
   builds, places and shuts its own (one closing rule since 451).
4. **Naming in place**: one rule `PORTAL.inplace.edit` (step RN1), used by the editing screen and the dashboard's tabs, but the home's
   tile name (`frRename`, `templates/views/home.js` line 1197) and the band's texts type with their own code.
5. **Right-panel rows**: Settings' rows (`setRow`) and Web and foot use the panel builder or a row of their own; the band's panel (1.).
   Settings is no object's panel, so this one may stay.
6. **An Organization page's texts in place** (`templates/views/leadership.js` line 65, its own `contentEditable`): the older in-place
   editing kept for a downloaded file (`.claude/rules/editor.md`, "An Organization page in the editing screen").
Not built; how to go on is asked.
**459, chosen (21 December 2026)**: **"Full audit, then plan"**: a full sweep of the code finds every duplicate engine (not only the six
above) and the owner gets one list with a plan (what joins which engine, in what order) before any fix. Downloaded files: **"Keep files
apart"**: a file keeps its own small viewer (observation 271 stands); row 2 is not a fault.

## Observation 460: no Animate when a block is added to a home tile (21 December 2026, part 9 capture)
The owner: "We had the capability to animate numbers and tiles. I don't see that when I add a block. What happened to that functionality?
Was it removed?" The screenshot (the home arranged, light, "Your front page" open): the red box marks the first tile "Sales": its block
"As it s…" (As it showed) with its row of sizes and ×, the figure 169k and three rows, and "+ Add a block" under it: no Animate switch.
**Found: not removed.** Animate (plan step U15f, observation 138) stands on a block's own row while arranging (`templates/views/home.js`
line 1457, `.fb-an`) only when the block's kind counts or turns (`PORTAL.homeplan.look`, `templates/homeplan.js` line 66: Big figure,
Small figures, Figures turning, Your figures turning, Charts turning); the default block "As it showed" (kind `own`) is neither, so its
row has no switch, though its figures count up. In "+ Add a block" (`fbPick`) the row Animate ("Count up", "Stand still", line 1570)
shows only once a figure, or a turning set, is ticked, so on opening it is not there. Asked what the owner wants. Not built.
**460, chosen (21 December 2026)**: **"Always shown"**: every block's row has Animate while arranging, the default "As it showed" too (it
counts up its figures, or stands still when off); "+ Add a block" shows the row Animate from its opening, greyed with a hint until a
figure or a turning set is chosen. Built on `claude/s17-OB460` (decision 5370).

**459, the audit's five questions answered (21 December 2026, part 9 capture)** (`docs/briefs/EN1-audit.md`, section 4), asked one by one with
their pros and cons:
1. When: **"After design themes"** (before the cleanup).
2. How far: **"All nine steps"** (EN2 to EN10).
3. "Rename…": **"Type in place"**, everywhere, and a dashboard on the home gets Rename in its three dots.
4. "A new chart": **"Same cards as panel"**, beside the live chart.
5. The built-in pages (rows 24 and 25): neither option; the owner's own words: "Delete that old code. I don't want any such code. That
   should be part of the code cleanup. What stays in the application codebase is what will be used. Remove everything related to the
   organization features and [the first company] example." So rows 24 and 25 join no engine: they are deleted (observation 461).

## Observation 461: the Organization features and the first company's example deleted from the code (21 December 2026, part 9 capture)
The owner's words are under 459, answer 5. Read as: deleted from the codebase (not only off the screen), in the cleanup that follows the
design themes; the rule for what stays: "What stays in the application codebase is what will be used."
**What it covers, as found in the code**:
- the Organization pages (`templates/views/`: overview, vision, impact, capabilities, coverage, services' `catalogue`, delivery, governance,
  raci, sla, operations, finance, executive, benchmark, americas, footprint, evolution, peoplestory, leadership), their builders
  (`engine/build/`), their data (`data/`), their empty forms (`engine/start/`), their readers (`engine/ingest/leadership.py`,
  `worldmap.py`) and what only they use (`templates/views/lib/edit.js`; the canvas's reading of a page into slides, `apart`; the page kind);
- the first company's figure pages: Chargeback, Projects, People and the four operations blocks (`lib/chrkpi.js`, `projectkpi.js`,
  `incidentkpi.js`, `support.js`), their readers and inbox folders, and their own frame (`lib/explore.js`). It replaces observation 322's
  choice to keep the four blocks as they are;
- what is left of the first company's name: only in documents and in the lists of allowed old names.
The scripts of these pages are carried by the app today (`site/js/view-leadership`, `view-people`, `view-finance` and others), though no page
of the app shows them since step NV1: deleting them makes the app smaller.
**What depends on them, to settle before anything is deleted**:
1. **The checks**: the walk runs on the test company, whose pages are these. 199 of the 315 pieces the walk file splits into name one of
   them (a count of words, not of real dependence), and many check capabilities that stay (filters, charts, tabs, downloads). They move
   first to a dashboard made from a file, else those capabilities lose their checks.
2. `lib/explore.js` and `lib/kpihost.js`: what a dashboard from a file still uses of them stays; only the built-in pages' part goes.
3. A build for another company (`--company`) keeps its settings, colours and logo, and has no built-in page any more.
4. Brenvo's example, the user's own dashboards, presentations and data sources are not touched.
Every deletion is listed for the owner first (the plan of 21 December 2026, step 3). Not built.

## Observation 462: the next capabilities after the Data Factory: building blocks, a fourth surface "Boards", projects first (20 December 2026, a brainstorm session)
(Numbered 442 while it was captured, then 449 and 450; the part 9 capture took every number up to 461 on main meanwhile, so it is 462.)
The owner: "Understand what this [Data Factory] is all about and the capabilities. I want to brainstorm with you about the next potential
capabilities to be added. Some of the thoughts I have in mind are project management capability and finance and budget management.
Anything that can use the data factory dashboards, propose more options to me. What more capabilities can be built that are widely used
in different industries today? Ask me questions. Act as my architect, my advisor, and a market research analyst. Bring your best mind
and innovation to propose and challenge me, and ask for my wish list against these recommendations."

**Proposed to the owner** (the session's reading of the codebase at `main` ed62d48): ten capabilities (projects and portfolio; people and
capacity; budget, forecast and scenarios; goals and scorecard; the review loop of decisions and actions; requests and approvals; risk
and compliance; customers and pipeline; contracts, assets and renewals; quality and inspections), and the advice not to build "a project
tool" and "a finance tool" but five building blocks once (records with a life; views of one data source; "when, then" that acts; plans
and versions; people), with each capability a template on them. Three earlier decisions were named as standing in the way: data kept
per browser, "History and stages" not chosen for the data layer (13 December 2026), and "a dashboard only reads" (20 December 2026).

**462, the owner's choices (20 December 2026, selectable prompts, each put with its pros and cons)**:
- who the next capabilities serve first: the owner's own answer, **"Bit of all"** (the session said it will keep management offices in
  mind for the first templates, their words and the sample company unless the owner says otherwise; not confirmed by the owner);
- how project management and finance are built: **"Building blocks first"**;
- on the roadmap: **"Projects and portfolio, People and capacity, Budget and forecast"** and **"Requests and approvals"**; not chosen
  (not built, not shut out): goals and scorecard, the review loop, risk and compliance, customers and pipeline;
- where shared records live: **"One browser first, share later"** (against the session's recommendation of the shared store; the session
  said every change to a record is kept as who, what and when from the first step, so that sharing later sends those changes to the
  store and needs no rebuild);
- history and stages in the data layer: **"Yes, before hand-kept tables"** (before step DA7 of the data build). **This replaces the
  choice of 13 December 2026** (`docs/handoff-data.md`, "The long view": "History and stages was not chosen"); the data build's
  coordinator is to be told, the handoff of the data build is theirs to change;
- where a record is worked on (a task ticked, a card moved, a request approved): **"A fourth surface"**, beside Dashboards,
  Presentations and the Data Factory; "a dashboard only reads" and "the Data Factory is for source files only" stay as they are;
- the order on the building blocks: **"Projects first"**: projects and portfolio, then people and capacity, then budget and forecast,
  then requests and approvals;
- the fourth surface's name: **"Boards"** (one thing in it a board). The session had said the name suggests the card view only and that
  the slides and dashboards already have "A board to decide at" (the core table's row `board`); the ids `board` and `work` are taken in
  `templates/register.json`, so the surface's id in code is asked before it is built;
- its views in the first build: **"List with a record's form, Board, Timeline, Calendar"** (all four);
- the wish list for projects and portfolio: **"Status deck writes itself, Portfolio roll-up and health, Dependencies and critical
  path"**; not chosen: registers of risks, issues and decisions;
- where this is recorded: **"Observation plus a plan draft"**: this observation and `docs/plan-boards.md`.

**462, a mock asked for (20 December 2026)**: the owner, while the choices were being written down: "I need a mock of all to [visualize]
product outcome". Drawn: `docs/briefs/mocks/boards-journey.html`, https://claude.ai/artifact/XMnBrERPfjKJGthEBdihMU (slug
`f5d8e1f9-2354-4468-a0fd-1bbbba05f36b`): fifteen moments in the app's own frame and house theme, light and dark, with Brenvo's made-up
projects: the four surfaces as one chain, the home with the kind Boards, New board, a board as a list with a record's form and its
history, as a board, as a timeline (what depends on what, the chain that decides the end date), as a calendar, the portfolio
dashboard, the status deck that writes itself, people and capacity, budget and forecast with what if, requests and approvals, what
changed, Admin Control's fourth column, a phone, and the points to decide.

**462, the owner's two objectives (21 December 2026)**: after the mock, the owner: "The objective is not to build because I find it
interesting. I have two objectives: 1. Every functionality or capability that we build should be able to interconnect. I don't want any
of the capabilities on this application to be standalone: presentation, slides, data factory, the boards, everything. The data
information should flow seamlessly, with no duplication of work in any capability. 2. In the long run, my objective is to tempt
customers to move from tools like [a service management suite], [a team wiki] and [a work tracking suite's maker], at a small scale,
to this Madav Studio. When you're building, it should be an end-to-end ecosystem. We may start small today, but that's the long-term
goal, so always think from that perspective. Do you have the same vision and visibility?" (the three names the owner said are other
companies' products and are not written here, observation 51.)
**Answered**: the first objective is how the plan was drawn (a board is a data source with a life, dashboards and slides read it, one
record with several faces) but it was held by no rule and no check; the second was not the plan's aim until now. What the three kinds
of tool do and the plan does not yet cover: pages of knowledge (a team's written pages), a service desk (tickets, queues, clocks on a
promised time, a catalogue of what can be asked for), a register of what a company runs, moving in from those tools' exports, and under
all of them several people on the same records with permissions and notices. The session said that "one browser first, share later"
stands against the second objective and asked it again.

**462, the owner on value and agents (21 December 2026)**: "My customers on this application should see value. One of the gifts this
application will have is the capability to connect to Madav.ai and use agent powers when needed, wherever needed. Think from that
perspective also." Read with what stands: the app is whole without an assistant (rules first, no model in the loop of a page), and the
assistant has one seam already (`templates/assistant.json`, `docs/assistant-interface.md`: it hands the app a description of values and
the reader draws it; nothing that exists is changed by it). How far an agent of Madav.ai may go on a board, in the Data Factory, on a
dashboard and in a presentation was asked of the owner.

**462, the owner's choices on the two objectives and the agent (21 December 2026, selectable prompts, each with its pros and cons)**:
- sharing: **"Alone, and shared when connected"**: a board works in one browser with no setup, and once the company's store is
  connected the same records are shared. **This replaces "One browser first, share later" of 20 December 2026.**
- what joins the roadmap beside projects, capacity, budget and requests: **"Knowledge pages, Service desk, Register of what you run,
  Moving in"** (all four): a team's written pages whose figures, tasks and charts are live; tickets with queues, a clock on the promised
  time, a catalogue of what can be asked for, incidents and changes; services, systems, assets and contracts with their owners, linked
  to tickets, projects and costs; an export from the tools a customer leaves becomes boards, pages and history through the Data Factory.
- how far an agent of Madav.ai may go: **"Acts within limits from the start"** (against the session's recommendation of "Proposes now,
  acts later"): an agent can be the owner of a task or the first to answer a ticket, through the same acts a person has, inside limits
  (which boards, which acts, how much), every act in the history and undoable. The session said what it asks: permissions, limits and
  the history of who did what stand before the first board, and the app stays whole where no agent is connected.
- how "no capability standalone, no work done twice" is held: **"A rule and a check"**: a rule among those that hold everywhere and a
  check that fails when a capability keeps a copy of records of its own, or neither reads from nor feeds another surface. Both are
  written by the first step that builds (a step writes its rules; nothing is built yet).

**462, the mock extended (21 December 2026)**: asked whether to extend the mock or merge the capture, the owner: **"Extend the mock"**.
Added to `docs/briefs/mocks/boards-journey.html` (the same link), now twenty moments: 13 the service desk (queues, a clock on the time
promised, a first answer drafted by the agent from a knowledge page), 14 a knowledge page (words, a list and a decision that are live;
a figure typed by hand that has gone out of date), 15 the register of what is run (a service, what it is made of, what is tied to it,
a renewal), 16 moving in (three exports read and shown as what they become), 17 an agent of Madav.ai at work on a task (what it did,
where it stopped to ask, its limits), 18 one record on every surface with one search over everything; the picture at the top names the
eight capabilities and the agent; Admin Control and the phone are 19 and 20. Drawn as a proposal: knowledge pages stand as a place of
their own, which is point 12 of the plan's points to decide.

**462, moving in from the tools customers use, at a small cost, to industry standards (21 December 2026)**: the owner: "As I said, one of
my long-term objectives is to move or tempt customers from [a service management suite], [a work tracking suite's maker], [a sales
suite], or any of the project management tools to [Madav] Studio. Keeping that in mind, they should be able to download their data from
these tools. Customers who are using these tools should be able to download it from there and reuse it seamlessly, or upload it into
Madav Studio and use it. The Madav Studio application has to be built cohesively and coherently, with seamless integration with these
frontier applications. Let's brainstorm a bit more before we build to ensure we are heading that way. We may not build massively at
that scale, but I want to make sure what we build is heading that way: [Madav] Studio should be able to give value to our customers at
a very minimal cost, but as a high-value product." And, while it was being written down: "I want to build to meet industry standards in
the long run." (The app's name came through the owner's dictation as "Mother Studio" twice; read as Madav Studio. The products named are
other companies' and are not written here, observation 51; a sales suite is named for the first time.)

**462, the owner's choices on moving in, cost and standards (21 December 2026, selectable prompts, each with its pros and cons)**:
- how a customer's data comes across: **"Exports, then agent, then live"**: first the tool's own export file, kept fresh by the folder
  and the drive that are watched already; next Madav.ai's agent fetching through its own connections; a live connection of the app's
  own only where customers ask.
- while the old tool is still used beside Madav Studio: **"Read only"**: Madav reads the old tool's data; a record is worked on in one
  place only; nothing is written back.
- how the Move in screen names the tools: **"By shape, names from one list"**: an export is recognised by its columns, and the screen
  says the tool's name from one list of reader descriptions kept as values, never in code. **This is one named exception to observation
  51** (no other company's product name anywhere): the names stand in that one list and nowhere else; where the list is and how the names
  check allows it is asked before it is built.
- which standards shape the design from the first step: all four, **"Security and access, Working practices, Open formats and
  connections, Accessibility and privacy"**.
- a sales capability: **"Yes, the core as boards"**: accounts, contacts, deals by stage, a forecast and an account review deck that
  writes itself; the core only, said so. **This replaces "customers and pipeline" not chosen on 20 December.**
- what comes along in a move: **"History and comments, Links between things, People matched to yours"**; attached files and pictures
  were not chosen (not built, not shut out).
- where a customer's Madav Studio runs: **"On the customer's own account"** (against the session's recommendation of free alone and a
  small host for a team): each company runs it on its own cloud account. The session said what it asks: the start must be made very
  easy for a small company with no technical person; it fits "alone, and shared when connected" (the store connected is the
  company's own).
- how much of the working practices: **"The full practice"**, then asked what was meant beside "we may not build massively at that
  scale": **"The destination, reached core first"**: the data and the building blocks are shaped from the first day so that the full
  practice fits; each capability is first built as its core and grows step by step.

**462, more brainstorming (21 December 2026; asked "merge the capture, or keep brainstorming", the owner: "Keep brainstorming")**. Chosen
(selectable prompts, each with its pros and cons):
- what a knowledge page is: the owner's own answer, **"I will skip the knowledge page for now. It's not my highest priority at the
  moment."** Knowledge pages stay on the roadmap, set aside; what a page is (a record with a written body, a fifth surface, or a
  presentation that scrolls) is not decided.
- what comes right after projects: **"Requests and the service desk together"** (one thing at two sizes: a form, a queue, a clock,
  approval steps). **This replaces the order of 20 December** (people and capacity, then budget, came second and third).
- how people are told, beyond the bell: **"Email, in and out"**: a notice goes out by email, and a reply or a mail to an address
  becomes a comment or a ticket.
- the way in for people outside the company: **"A public form and a private link"**: a form anyone can fill in, and a link by email to
  follow one's own request only.
- what a customer pays for: **"The app is cheap or free, agent powers are paid"**.
- how the agent is offered: the owner's own answer, **"[Madav] Studio will be inside [Madav].ai, so [Madav].ai agents will be available
  as part of the ecosystem."** (dictated as "Mother"; read as Madav.) So the agents are Madav.ai's own, not a set made inside the
  Studio; whether they show as named roles with a job or as one assistant is Madav.ai's to say. New: the Studio stands inside Madav.ai.
- ideas for the roadmap: **"See anything as of any day"** and **"A company in a box"** (starter packs by kind of team, already linked and
  filled with sample content); working without a connection and meetings that run in Madav were not chosen.
- which customer the first starter pack and the first move-in are made for: the owner's own answer, **"all of above"** (a technology
  team of 10 to 100, a small company as a whole, a services firm).

**462, the owner asks to be guided and challenged (21 December 2026)**: "So far, you have agreed to what I requested. I want you to guide
me, challenge me, and recommend if there is a better way to do it. A year or two from now, I should be able to attract customers to move
away from these frontier [tools] to [Madav] Studio. It's easier, economical, friendly, flexible, has a more valuable proposition, and has
no specific vendor lock-in. You have industry experience. I want you to understand what customers are frustrated and suffering from, and
how we can bring that value in [Madav] Studio. Don't just accept everything I say. Act as my advisor and guide me." (Dictated as
"frontier models" and "Mathof Studio"; read as the leading tools and Madav Studio.)

**462, the session's challenge and the owner's answers (21 December 2026)**. The session named what customers of such tools suffer
from (a price per person, so managers and stakeholders are left without access; status reports made by hand from exports; an
administrator or consultants and months before first value; add-ons for basics; the same thing entered in two tools; data hard to get
out) and where it disagrees with the plan: it tries to out-build three large companies at once; Boards first asks a customer to switch
before seeing any value; "on the customer's own account" is harder to start than the tools it replaces; the app today keeps data in one
browser and is not yet a system of record, which is a new foundation. Asked as selectable prompts, each with its pros and cons:
- the path: the session recommended "Read first, then replace" (an export of the customer's current tool gives ready-made dashboards and
  a status deck that writes itself, then new work on Boards, then the history moves in); the owner chose **"Boards first, as planned"**.
- where it runs: **"Inside Madav.ai, own account optional"**: a customer signs in to Madav.ai and the Studio works, shared, with nothing
  to set up; a company that insists runs it on its own account. **This replaces "On the customer's own account"** of earlier the same
  day.
- which one kind of customer for the first ten: the owner's own answer, again, **"All of above"**. The session said it will take a
  technology team of 10 to 100 as its working assumption for the first starter pack and the first move-in (the test company and its
  exports are of that kind) unless the owner says otherwise; not confirmed by the owner.
- what the Studio can rely on from Madav.ai, today or soon: all four, **"Sign-in and people, A shared store for data, Agents with
  connections to other tools, Billing and usage metering"**. So the Studio builds no sign-in, store, agent or metering of its own; what
  each of them offers has not been read by this session (Madav.ai's code is in other repositories).

**462, the mock brought up to the choices of 21 December**: the owner asked: "Are you updating mock". It was behind; brought up to date
(`docs/briefs/mocks/boards-journey.html`, the same link, now twenty-four moments): the picture names what Madav.ai gives (sign-in and
people, the shared store, agents with connections, metering) and knowledge pages as set aside; the service desk's first answer comes
from answers that closed tickets like it, no longer from a page; the knowledge page (14) stays as drawn under a line that says it is set
aside; new: 19 people outside the company and email in and out (the public form, the email and the reply that becomes a comment, the
private page of one's own request), 20 a dashboard as of a day (what stood then beside today, what happened between), 21 starter packs
(a technology team's pack and what is linked inside it), 22 customers and pipeline (deals by stage, the quarter against its target, what
is tied to a customer); Admin Control and the phone are 23 and 24; the notes say the order (requests and the service desk right after
projects).

Touches: nothing built. The draft plan is `docs/plan-boards.md`. Not built (waiting for "start building").
Captured and merged at the owner's word ("Merge the capture", 21 December 2026): pull request 552.

**462, the open points settled, first round (21 December 2026; asked what next after the merge, the owner: "Settle the open points";
selectable prompts, each with its pros and cons)**:
- the phone's bar with Boards: the owner's own answer, **"Six places: all six places will be icons without text."** (Home, Dashboards,
  Slides, Data Factory, Boards, Settings; the session had recommended five with the Data Factory under Home). Each icon still says its
  name to a screen reader, by the owner's choice of accessibility as a standard.
- a project's health: **"Rules, and the owner may override"** (the session had recommended rules alone): late when a task on the chain
  that decides the end date is past due; at risk when the end date moved or cost runs ahead of progress by more than 10 points; each
  company may change the numbers; a project's owner can set the health by hand with a reason, and that is marked wherever the health
  shows and kept in the history.
- how far scheduling goes in the first build: **"The full set"** (the session had recommended the essentials): all four kinds of link
  between tasks, waits and overlaps, working days and holidays, a calendar per person, a saved first plan to compare against. The session
  noted that this makes the first build of projects several times larger, beside "the destination, reached core first" of earlier the
  same day; the owner's answer here is the later one and stands for the timeline.
- the order after projects and after requests with the service desk: **"People, register, budget, customers"**.

**462, the open points settled, second round (21 December 2026; selectable prompts, each with its pros and cons)**:
- an agent's limits: **"Works inside, asks before anything leaves or is lost"**: by itself an agent reads, changes a stage or an owner,
  writes a comment, drafts a message, makes a task; it always asks a person before sending anything outside the company, spending or
  changing a budget, deleting, changing a date that decides an end date, or changing who may see something; a cap a day for each agent.
- where versions of a budget live: **"A board with versions"**: a budget is a board whose records are the cost lines; a version is a
  saved state of it that can be locked, by the same history that gives "as of any day".
- which figures about a person are seen, and by whom: **"Hours for all, cost and leave by role"**: everyone on a board sees who is
  planned on what and how full they are; a person's cost and the reason for leave only the roles a company names, others the totals.
- taking everything out: **"Open files, and a documented way in"**: one download of everything (records as spreadsheet and plain data
  files with their history and links, decks as presentation files, dashboards as pages), and a documented, stable way for other
  programs and agents to read and write records.
Still open, and why: the surface's id in code, how the board view grows "A board to decide at", where a board's records are kept and
where the list of reader descriptions is kept (for the session to propose with the first step's brief); how two people's changes are
merged, the seam to Madav.ai and what security and access ask of the first step (they wait for Madav.ai's own code to be read); the core
of each working practice; the steps.

**462, Madav.ai's own code read (21 December 2026; the owner: "Read Madav.ai")**: the repository `madavai/madavai` (main at c960d89) read,
nothing run; written in full in `docs/plan-boards.md`, section 4b. **It does not match the owner's answer of the same day** ("Sign-in and
people, A shared store for data, Agents with connections to other tools, Billing and usage metering" as things the Studio can rely on
from Madav.ai today or soon). Found: sign-in is one person's, by invitation, with no company, role or group anywhere; there is no
database or server-side store at all (one file of users; the relay keeps nothing; everything else is on the person's own computer); agents
run only on the person's own computer and cannot be called by an ordinary web page; billing answers "billing is not set up yet" and no
usage is metered as a service. Madav.ai's own decisions for holding a product ("a studio, support, a CRM") frame it as one page of at
most 8,000,000 bytes with no network and no storage of its own, a small store on one person's computer (1,000 keys, 200,000 characters
a value, no history), for one person; switched on for nobody yet, and its first version not frozen. Asked of the owner: which side
builds what.

**462, the owner on Madav.ai and on building (22 December 2026)**: "Ignore changes on Madav.ai. It will be taken care of separately. I
recommend starting to continue building on boards and stuff as planned." So: nothing in the Studio's plan waits for Madav.ai or asks a
change of it; what Madav.ai gives is taken care of apart from this repository. The Studio keeps a board's records where it keeps a data
source's today (this browser), behind one seam, so that a shared store can be connected later ("Alone, and shared when connected").
Whether these words are the "start building" of `CLAUDE.md`, and with which step, was asked as a selectable prompt before anything is
built; the first steps are cut in `docs/plan-boards.md`, section 7.

**462, the steps cut to a worker session each (22 December 2026)**: the owner: "Can you bring me the plan? I want the plan to be broken
down into steps. Show me what the current proposed sequence of the build plan is." Shown (ten steps). Then: "I want steps to be broken
down such that one worker session will finish that. I don't want one step to be too big that it goes on forever. Are these steps very
big for one worker session to complete? I want to" (the message ended there). Answered: yes, most of the ten were several sessions each;
cut again into twenty-eight parts by the data build's own measure (`docs/plan-boards.md`, section 7).

**462, Boards waits for the data build (22 December 2026)**: asked whether building Boards beside the two builds that run would disturb
them, the session answered that it would (the built app, the walkthrough, the handoff, the home and the phone's bar are changed by every
build) and advised the parts that are rules in new files first. The owner: "Do not stop. Start building yet. Let us finish all the
data-related activities. Meanwhile, I want to continue discussions with you. Can you again give me a list? What are the next topics that
we are building?" **Read as: do not start building Boards yet; the data build is finished first; the discussion goes on** (the session
said so to the owner and asked to be corrected if the words meant the opposite). Nothing of Boards is built or started.

**462, budget and forecast, a deeper look (22 December 2026)**: the owner: "Let's discuss budgets and forecast. What exactly are we building
here? Is it just another dashboard using data sources? Are we building something that is of real value for our users, something that
costs a lot today in the industry to have, which can be part of this ecosystem, friendly to use, part of the available package, and
flawlessly connected with our existing slides, dashboards, and [data] sources? Let's deep dive a bit more. Now, what I am also looking
at in this budgeting is the finance planner that [an assistant product] is offering, where you connect your bank accounts, and it gives
you a full plan of your accounts and everything. Budget and forecast is something an individual user should be able to use. Also, a
company should be able to use it. They should be able to forecast their budget. Help me understand: what exactly are we building?"
(The session said it does not know the planner the owner names and cannot confirm what it offers.)
Asked three things (how the real figures come in, who it is for, how a plan is made); the owner answered only: **"Again, reading your
three-option proposal, it still appears to me more like: bring your file, put it to a data source, build dashboards. Is it what
companies do today?"** Answered: no; that is reporting, the smallest part. What companies do is make a budget over weeks (targets from
the top, each department's plan of hires and spend, finance putting them together, rounds of "cut and resend", approval and lock, the
monthly comparison with each owner's written reason, the reforecast, what-ifs), and the costly tools exist for that making. So what
would be built is a place where the plan is made: a plan people fill in and a model works out (a hire with a start month and a salary
gives the year's payroll), collection and roll-up against the target, rounds and locking, the monthly sign-off, a forecast that moves
when a project slips, a hire is approved or a deal is won elsewhere in the Studio, and cash ahead; the only file is the actual figures.
For a person: income, fixed costs, goals with dates and the balance projected forward. Said plainly: the parts with several people wait
for sharing. Which parts are the heart was asked and is not answered yet (the question was cut off).

## Observation 463: a slides colour shows on dashboards: the figures blue in a green theme (22 December 2026, the design theme walkthrough)
The owner, looking at Brenvo's theme on Basics, with a screenshot; the red mark is round the three figures of the Dashboards sample
(4.2M, 312, 48), blue, while the Brand colour, the bars and the slide's own 4.2M are green and the sample says "Follows Basics": "Then why
is this font color not the same as the brand color?" Told where the blue comes from, the owner: **"That's clear, but the small text is in
slides, but the screenshot is of the dashboard. Slides' color should be applicable for slides, and dashboard for dashboard. Something is
not aligned."**

Found (read in the code and reproduced on a theme with the example's three colours; nothing changed):
- The example's theme keeps, beside its Brand colour, a blue "Small coloured text" (`ink`) and a dark ground, set by hand among the
  slides' Colours. While the slides follow Basics, a dashboard that follows is handed the slides' **whole** set of colours, not only
  Basics' brand (`PORTAL.dlook.wear`, `base = ... : slides.colours`; the screen's `dashFollows` through `shadesKept`,
  `templates/editor/sections.js`). A dashboard's big figure is drawn in that `ink` (`--acc-ink`, `templates/styles/portal.css`), a slide's
  in "Titles and figures" (`strong`): so blue on one, green on the other. In the dark face the figure takes the brand.
- The section Dashboards says the opposite of what shows: its row "Titles and figures" reads "Follows the chart colour" (`d.strong`) while
  the figures are blue, because the row looks at `strong` only.
- "Set its own" on Dashboards copies the blue along (`shadesKept`), so it stays until "Titles and figures" is chosen there.
- By the code, the section Data has the same leak: a table's figures that follow take the same `ink` (`fig: "ink"`, `dataTheme`).

Asked for: a colour set for the slides acts on the slides alone; a dashboard (and its tables) that follows Basics takes only what Basics
says (Brand colour, the two fonts), and its figures are what its own row "Titles and figures" says. What will look different: Brenvo's
dashboards that wear the theme get green figures in the place of blue. Not built (waiting for "start building").

**The owner's rule** (22 December 2026): "The logic is right. By default, slides and dashboards follow basics. If it follows basics,
dashboard and slides can have their own colors. If the colors are different than the basics, then that has priority. The logic, the way
it's designed now, is fine. Just that **slides sections' color changes should not change dashboards, and dashboards' color changes should
not change slides**. That's the only careful logic we need to respect." So the design stays; only the leak is mended. Asked which green the
figures take when they follow, the owner kept the design as it is: the shade the build works out from Basics' Brand colour, as today.

Tried on the built app (seven themes, the overview's samples read, light face): the slides' **Small coloured text** changes a following
dashboard's figures and a following table's figures (the leak); the slides' Titles and figures, Dark ground and a Brand of their own change
neither; the Dashboards' own colours change nothing on the slides or in Data. The slides' **tile corners** are taken by a following
dashboard too (9 to 0), by the code its lines and shadows as well, as step DT3 built it ("with the slides' tiles"): not a colour, so asked.
The owner chose **"Keep separate"**: the slides' tile corners, lines and shadows never change a dashboard's tiles; those are set in
Dashboards.

## Observation 464: Basics carried to every section, and the theme chosen in Settings dresses the whole app (22 December 2026, the design theme walkthrough)
The owner: "Here are the changes I want: in basics, brand color, title font, and reading font get carried to slides, dashboards, data, and
hero. But the user can set a different font and color in slides, hero, dashboard, and data, and in the respective section, that takes
priority. Also, when in settings, if the user chooses a theme as Brenvo or whatever theme, the band color, title font, and reading font are
what get applied across the application. The user can always change in settings, but this will be applied when the user chooses the theme.
Is that clear to you? Ask me questions." ("Band color" is read as the Brand colour, as in observation 45.)

(a) **Basics' three values reach all four sections**, each section's own colour and fonts winning there. Today: Slides and Dashboards do so.
The hero takes the colour for its ground, but the Title font only for the name of a band never arranged, and no Reading font. Data has its
header tint and figure colour, but no font rows of its own (it takes the dashboard's).
(b) **The theme chosen in Settings > Design themes dresses the app**: its Brand colour, Title font and Reading font are applied across the
application as it is chosen; Settings' own rows can change them after. **This replaces** the owner's choices of 9 December 2026 ("The
application should always, always be Madav design"), of observation 45 (11 December: a theme's brand colour acts on slides only, the app's
colour is set in Settings) and observation 430's choice 1 (the app's frame keeps the house theme), for these three values. Settings' line
"The colour of the application. A design theme's colours never change it." goes with it.
Not built (the owner: "Don't start fixing it now until I say 'complete.'").

**The owner's choices on 464** (22 December 2026):
- The app's look: **"Yes, replace it"**: the theme chosen in Settings dresses the app; Standard brings Madav back; the grounds and the
  Madav logo in the top bar stay (as the question said).
- A later change in the chosen theme's Basics: **"App follows at once"**, unless that colour or font was set by hand in Settings; that stays
  until a theme is chosen again.
- Fonts in Settings, in the owner's words: "In settings, the current font gets defaulted to the theme font. Whenever the user changes the
  theme, the theme font gets defaulted to the settings font, but the user can change and have a different font for the application. If the
  user decides to change to a different font in settings, that has priority." Read as: the one Font row stays; until it is changed the app
  wears the theme's two fonts (titles and text); a font chosen there replaces both, as today, and wins; choosing a theme sets it back to
  that theme's fonts.
- A dashboard set to House: **"Follow the app"**.

**The owner's further choices on 464** (22 December 2026, ~07:05 UTC, asked by section 17's coordinator, part 10, after saying what will be
visible in the app):
- The way back to the theme after a change by hand in Settings: **"An entry in each row"**: the Font list gets a first entry "The theme's
  fonts" and the Brand colour row a small "As the theme"; each row shows whether the app follows the theme or the person's own choice.
- The fonts the app wears while it follows the theme: **"Both: titles and text"**: the app's headings and names take the theme's Title
  font, everything else its Reading font; a font chosen by hand in Settings replaces both, as today.
- Whose choice: **"Yes, keep that split"**: the default theme is the company's, so choosing one dresses the app for everyone who shares the
  store; a colour or font set by hand in Settings is kept per browser and changes only that person's app.
- An app that already has a company theme as its default when the build arrives: **"Stay Madav until chosen again"**: nothing changes by
  itself; the app takes a theme's colour and fonts only when a theme is chosen in Settings after the build (the other choices, one message
  once with Undo, and changing silently, were not taken).
What the owner was told will be visible: the Hero follows Basics' colour and two fonts and gains its own font rows; Data follows Basics' two
fonts (its rows come with 472); choosing a theme in Settings (the dropdown or a theme's star) changes the app's buttons, highlights,
selected tabs and links to its Brand colour, headings to its Title font and text to its Reading font; Settings' rows Brand colour and Font
start as the theme's values and a change by hand wins until a theme is chosen again; a later change of the chosen theme's Basics is followed
at once; Standard brings Madav back; a dashboard set to House wears what the app wears; the app's grounds, the Madav logo in the top bar,
text size and weight stay; a band arranged without choosing a font takes the theme's fonts.

## Observation 465: the logo taken out of Basics (22 December 2026, the design theme walkthrough)
The owner: "Remove the logo from basics. It's confusing." So Basics holds three values: Brand colour, Title font, Reading font. What depends
on the row today: the slides' logo boxes that follow it (`basicsPut("lg")`, `basicsLogo`, a file dropped on Basics), the band of a theme
that follows Basics and so the band of its dashboards' downloaded files (`bandWear`), and the kept value `basics.lg`. A logo can still be
given in a logo box on the slides and on the band in the section Hero. Not built (the owner: until "complete").

**The owner's choices on 465** (22 December 2026): how far: **"Delete it fully"** (the row and its code; logos already on slides and bands
stay). The band's logo until one is given, in the owner's words: **"Don't add the Madav logo. Show a placeholder called "logo" so that the
user gets to know that, in the hero section, a logo can be added."** So a company theme's band never takes the Madav logo, nor the slides'
logo; a band that shows a company logo today keeps it. Open: whether the placeholder also shows on the home page, or only while the band
is edited; the capture's reading is that a downloaded file never shows it.

**465 withdrawn** (22 December 2026, the same session): the owner: **"Let's revert one change. Keep the logo in basics. I will tell you what
to do with that."** So nothing of 465 is to be built: the Logo row stays in Basics with its code. What the logo there should do, and whether
the "logo" placeholder on a band stands, waits for the owner's next words.

## Observation 466: the theme cards made very small, each with its logo from Basics (22 December 2026, the design theme walkthrough)
The owner, with a screenshot of Settings > Design themes (the two cards Standard and Brenvo, each with its band over its slide cover):
"Keep these tiles. Make these tiles small tiles, and in the center section, show the logo from basics for the respective theme. This
current tile size is too big, especially when the user has more than 5 or 10 themes. It becomes a big scroll. Keep it a very small tile,
big enough to show the logo. It will just have: logo; theme name; tile button to make it star, change, copy, and delete; can you give me a
mock of that?" So the logo in Basics (kept, 465 withdrawn) is what a theme's tile shows. It replaces, on the tile, step DT2's band and
slide cover and the line of words under the name. Seen on the same screenshot: the window's line still says "dashboards keep the app's
look", untrue since step DT3 (and 464 changes it again). Not built (until "complete").
The mock (22 December 2026, private): https://claude.ai/artifact/BaZCocbnKLrNyK8F6z5xfU. A tile about 175 by 136 (five in a row on a
computer, two on a phone, twelve themes in three rows with no scrolling): the logo, the name, and star, change, copy and delete always in
sight; a theme with no logo a dashed box "Logo" that opens Basics; a white logo on its theme's own dark colour. The capture's own
proposals in it, for the owner to judge: rename by a double click on the name (today a button), and Standard and the theme in use not
deletable (as today).
The owner on the mock: **"Can you follow the tile size of the Madav house theme design?"** Redrawn at the design system's card (at least 260
wide, 16 inside, 12 between, the corner 9, buttons 32 with 8 between; 300 by 163 in the window): three in a row on a computer, twelve themes
in four rows, one in a row on a phone (twelve about 2,200 pixels tall). The first, smaller tile stays in the mock beside it to compare.
The owner chose **"Madav card size"**.

## Observation 467: the order of the samples in Basics (22 December 2026, the design theme walkthrough)
The owner: "In basics, the order will be: 1. hero 2. dashboard 3. slides 4. data". Today Basics' overview shows Slides (main page, cover,
closing), Hero, Dashboards, Data (`ovPieces`, `templates/editor/sections.js`). The rail at the left stands today as
Basics, Slides, Hero, Dashboards, Data, Downloaded file. The owner: **"Same sequence on the left sidebar too. Basics, Hero, Dashboard,
Slides, Data"**. Downloaded file, not named, is read as staying last. Not built (until "complete").

## Observation 468: animated logos allowed on slides and in Basics (22 December 2026, the design theme walkthrough)
The owner: "In slides, adding a logo: why is it not allowing animated HTML logos to be added?" Told that it was their own choice of 18
December (observation 353: "Only in slides, do not allow uploading animated logos because the presentation does not support it") and what
each way costs, the owner chose **"Allow animated logos"**. **This replaces** that sentence of 353: a slide's logo box and the logo in Basics
(the theme's logos) take what the band's place takes (a logo made as a web page, animated SVG, GIF, APNG, WebP), by the band's one rule
(`PORTAL.filelook.htmlLogo`: the drawing and its CSS animation kept, every script removed), so one upload in Basics serves the slides and a
band that follows. It plays in the app and when presenting there; in a downloaded presentation file it is a still picture, as the owner was
told. The capture's reading, for the builder: the still picture shows the finished logo, never an empty first moment, and the download says
so in words. Today's gates: `coPic("logo")` and `PORTAL.shell.themes.logo` (`templates/shell/themes.js`), the logo rows' `accept`
(`templates/editor/panel.js`, `sections.js`), `logo` in `templates/bringin.js`, the store's copy. Not built (until "complete").

## Observation 469: the section Appearance on the main page, as on the cover and the closing (22 December 2026, the design theme walkthrough)
The owner: "On the Slides main page, where is the option to add a background image or colour for slide?" then: "It is available on the cover
page and closing page. Add the section appearance and the ability to add a background and picture for the main page too."
Found: the main page has it, in the last card of its panel, closed until pressed, under another name: "Ground" (Colour, Picture, Fit,
Transparency, "Band behind the title"; `templates/editor/panel.js`), while the cover and the closing page name it "Appearance" (Background,
Picture, Fit, Transparency; `endlook`, `templates/editor/ends.js`) near the top and open. So: the main page gets the same card,
"Appearance", with the same rows and names, open, near the top; it takes the place of "Ground" (never two of them), "Band behind the title"
kept in it, and what a theme holds there today stays. Not built (until "complete").
The owner then (the same day): **"It's confusing. Move it up. Keep it consistent across three pages: the sequence. Why are you calling it
"ground" here? It should be "background.""** So the panels of the cover, the main page and the closing keep one sequence, and the word is
"Background", never "Ground". The capture's proposal of the sequence, a card a page does not have left out: Basics (Follow Basics / Set its
own); the page's own card (Cover page, Theme, Closing page); **Appearance**; its words and type (Words; Colours, Typefaces, Text sizes);
its things (Areas of the main page, The slides' tiles, Shapes); Animations. Open: whether the same word changes in the theme's other
places (the Hero section's card "Ground", the colour "Dark ground").
The owner then: **"Call it as background, not appearance, in all three pages, and the sequence should be the same. If you are showing it on
the top, show it on the top everywhere."** So the card is named **"Background"** on the cover, the main page and the closing (neither
"Appearance" nor "Ground"), with the same rows (Colour, Picture, Fit, Transparency), open, at the same place at the top of all three. This
replaces "Appearance" and its place in the proposal above; the sequence as the capture reads it now: Basics (the switch every section
starts with), **Background**, the page's own card, its words and type, its things, Animations.
Asked whether the word also changes in the Hero section and the colour's name, the owner chose **"Change it everywhere"**: the Hero's card
"Ground" is "Background", the colour "Dark ground" is "Dark background", and so is every other word "ground" a person reads on the same
editing screen (a living block's row "Ground", the fill "The slide's ground", their hints, in the three languages). Words on the screen
only: the names inside the code and what is kept do not change.

## Observation 470: the same card headers in the right panel on the cover, main and closing pages (22 December 2026, the design theme walkthrough)
The owner: "Cover page, main page, and closing page have different headers for the tiles in the right panel. It has to be consistent, else
the user will get confused." Read off the app (Brenvo's theme, Slides, nothing chosen):
- Cover page (the panel says "Cover page"): Cover page (File, No cover page), Appearance, Words on the cover, Shapes, Animations.
- Main page (the panel says "Look"): Basics, Theme (Name, Title, Slide size, default), Colours, Typefaces, Text sizes, Areas of the main page,
  The slides' tiles, Ground.
- Closing page (the panel says "Closing page"): Closing page (File, No closing page), Appearance, Words, Shapes, This slide (Transition).
The main page's Basics, Theme, Colours, Typefaces, Text sizes and tiles already act on all three pages, but show on the main page alone.
The capture's proposal, taking the place of the sequence under 469 (Background at the top stays, the owner's word): the panel's own title is
the page's name on all three ("Main page", never "Look"); one name per thing and one order: Basics, **Background**, Words, Colours, Fonts,
Text sizes, Areas and shapes, Tiles, Animation, Page file, Theme. "Words on the cover" becomes Words, "Typefaces" Fonts, "Shapes" and "Areas
of the main page" Areas and shapes, "The slides' tiles" Tiles, "Animations" and "This slide" Animation, the page's own card Page file. The
owner chose **"Show on all three"**: the shared cards (Basics, Colours, Fonts, Text sizes, Tiles, Theme) stand on the cover, the main and
the closing page alike; a change there acts on all three, as today. Not built (until "complete").

## Observation 471: one Background section for the hero and the three slide pages: colour, gradient and picture (22 December 2026, the design theme walkthrough)
The owner: "Also, in the hero section background, the user should be able to upload a picture, even for the hero section. For the cover page,
main page, and closing page, also give gradient options like it is there in the hero section. Let's make that background consistent across
all." Today: the Hero's card (`hground`, `templates/editor/hero.js`) has Solid, Linear and Radial with the gradient's angle, presets and
stops, and "As it was", no picture; the three pages have a colour and a picture with Fit and Transparency, no gradient. So: **one card
"Background", the same rows in the same order** on the Hero, the cover, the main page and the closing: Solid, Linear, Radial or Picture;
the colour; the gradient's angle, presets and colours; the picture with Fit and Transparency; back to what the theme gives. One code for
the four, never a second one (`docs/reference/everywhere.md`, one way per capability). It must reach everything that draws them: the home, a
downloaded dashboard's band and PDF, the show, and a downloaded presentation file (a gradient as a real gradient there, not a picture).
What is set today stays. Asked about one slide of a presentation, edited by itself (a colour and a picture today), the owner chose
**"Yes, single slides too"**: the same card, by the same code; what a slide sets wins over its theme, as today. Not built (until "complete").

## Observation 472: in Data, the Total column takes its colour from Dashboards (22 December 2026, the design theme walkthrough)
The owner, with a screenshot of Brenvo's section Data (Set its own, Figure colour navy; the red mark round the column Total, whose figures
are red while the others are navy): "In data, this color is coming from dashboards, I think. Data should be controlled on the right panel
of the data section. As I mentioned previously, slides, hero, dashboards, and data are controlled by what is defined in the right panel of
that section."
Found, the owner is right (tried on the built app, four themes): a table's Total column is drawn by a rule of its own
(`.tbl .b{color:var(--acc-ink)}`, `templates/styles/portal.css`), stronger than Data's figure colour (`--dt-fig`, a `:where` rule), so it
takes the Dashboards' "Titles and figures"; with the Dashboards red it is red, with them following Basics it is green, never Data's navy.
In the same way, by the same trial: **the bars of a ranked list** take the Dashboards' Chart colour, and **the table's and list's fonts**
the Dashboards' fonts. The column Change keeps the house's two meaning colours (up, down) in every theme.
**The rule, the owner's**: what is drawn in a section is controlled by that section's right panel alone, else by Basics; never by another
section (463 says it for slides and dashboards; this adds Data, the hero alike). So Data's panel gains a row for the bars' colour,
its two fonts (464 a) and, asked whether the Total takes the figure colour or a row of its own, the owner: **"Own Total colour"**: a row
"Total colour" in Tables and lists, after Figure colour. The capture's reading: until it is chosen the Total takes Data's figure colour, so
nothing of another section shows. Not built (until "complete").

## Observation 473: the downloaded file without the Madav logos and "Created by"; one copyright line (22 December 2026, the design theme walkthrough)
The owner, with a screenshot of a theme's section Downloaded file; red boxes round the logo at the left of the file's bar, the whole block
"Created by Brenvo" at its foot (the logo, the name, the line about the app) and the words "File made" before the date; a green box round
"© 2026 Madav Studio · Made with Brenvo; all rights reserved": "Remove everything highlighted in the red box: top logo on the bottom,
created by logo in that section. In the dates, just show dates. Remove the text called "file made" and the box in green. Just show
Ccopyright 2026 Madav PLLC".
So the foot is one line: the date alone at the left ("22 December 2026"), "Copyright 2026 Madav PLLC" at the right, the year the file's own;
the bar keeps its light and dark key and Download a copy, without the logo. The words come from the settings (`foot.rights`), never typed in
the code. **It replaces** the owner's wish of 18 December ("Bottom of any page downloaded as HTML: I want the Madav Studio logo shown and
'Created by Madav Studio' details", step BR1). What depends on it: `footHtml` and `fileBar` (`templates/shell/views.js`) write every
downloaded page, a dashboard's and a slide's, the PDF report's last sheet and "Every block in one file"; Settings > Web and foot edits the
foot's words and links. Not built (until "complete").

**The owner's choices on 473** (22 December 2026):
- How far: **"Every download, delete"**: every downloaded file (a dashboard, slides as a web page, the PDF report, every block in one file),
  the logos and "Created by" deleted from the codebase.
- The foot's fields in Settings > Web and foot (About, Website, Rights, up to six links), in the owner's words: **"Good catch. Move this
  footer section from settings into theme download file right panel."** So each design theme has its own footer, set in the right panel of its
  section Downloaded file; Settings keeps the app's web address alone, and its row and window are named for that. The capture's reading: a
  field left empty shows nothing, so by default the foot is the date and "Copyright 2026 Madav PLLC" (Rights filled in with Madav PLLC, the
  line about the app empty); what is typed in the panel shows beside them, never a logo nor "Created by"; words and links somebody typed in
  Settings are carried once into the default theme, never lost; a file takes the footer of the theme its dashboard or slides wear, the
  default theme's when they wear none.

The owner then, with a second screenshot of the same section after filling in the fields (About "Test", a website, a link "Insta"); red
boxes round the logo in the file's bar, the logo at the foot and "File made"; "Created by Brenvo" selected in grey; a green box round the
website and the link, which stand one under the other: "Just to make sure we are aligned, remove top Madav Studio in red and remove
everything in red. On the right side, in green links, instead of showing one below another, show links next to each other."
So the three red things go, as said above ("Created by" too, by the first screenshot's red box), and **the website and the links stand side
by side in one row** at the right, wrapping only where the window is too narrow (a phone). The words of About stay at the left when typed.
Seen on both screenshots and not named by the owner: the sample has a bar for scrolling sideways at its bottom; nothing in it should be wider
than its box.

## Observation 474: Preview in a design theme shows the theme, never a presentation of one's own (22 December 2026, the design theme walkthrough)
The owner: "Last, preview in themes should show a preview of themes, not presentations from the presentation sections. Currently, clicking
on preview takes you to presentations of Brandbo. It's a bug. The preview in themes should show a theme preview only." ("Brandbo" is read as
Brenvo.)
Reproduced on the built app (Brenvo's theme, Preview): it starts the show with three pages, the theme's cover, then **a real slide of a
Brenvo presentation** ("2026: growth through a hard spring"; the address becomes that slide's), then the theme's closing page; the show's
list and home key stand on it as on any presentation. It was built so (step S9: "its cover, the first page of the flow and its closing
slide", `preview` in `templates/editor/head.js`, `templates/present/export.js`).
So: Preview shows only what the theme designs, with sample content, never a slide, a dashboard or a figure of the person's; the address does
not change; shutting it gives the editing screen back as it stood. Open: the whole theme, or its slides alone. Not built (until "complete").
**The owner's choice on 474** (22 December 2026, ~06:53 UTC, asked by section 17's coordinator, part 10): **"The whole theme"**: Preview shows the
hero band, a sample dashboard, the slide pages (cover, main page, closing) and a sample table, each dressed by the theme, with sample
content. The other choice, the slide pages only, was not taken.

## Observation 475: Done on a design theme leads back to where the person came from (22 December 2026, the design theme walkthrough)
The owner: "When the user completes the edit and clicks on Done, the system is taking them back to the main page. It should take them back
to the Themes Manage page, always back to where the user came from."
Found in the code (`templates/editor/screen.js`): the arrow at the left opens Design themes again when a theme is left (`TH.open()`), but
Done is given nothing to open (`null`), so the page under it shows, the home; a theme opened from a slide goes back to that slide with both.
Besides, where the default theme's changes need the page opened afresh (its title, colours or main logo), the page is loaded again and the
way back is lost. So: Done and the arrow lead to the same place, the one the theme was opened from (Settings > Design themes; a slide; any
place to come), also after a fresh load. The section Hero reached from a theme leaves as the theme does. Not built (until "complete").

## Released for building: observations 463, 464 and 466 to 475 (22 December 2026, the design theme walkthrough)
The owner had said "Don't start fixing it now until I say 'complete.'"; on 22 December 2026 the owner said **"complete"**. So every "Not built
(until "complete")" above is released: 463, 464, 466, 467, 468, 469, 470, 471, 472, 473, 474, 475. 465 is withdrawn. Where two of them touch
the same thing, the later one holds: the sequence of cards is 470's, the Background card's rows are 471's. One question of 474 (the whole
theme in Preview, or its slide pages) was still open at that moment. It is answered since ("The whole theme", under 474).

## The owner's choices on the builds of 22 December 2026 (asked by section 17's coordinator, part 10)
- **TH-A's calls (463, 472), about 08:08 UTC: "Keep all five"**: with Figures "As the text" the Total stays in Basics' colour; a tile's
  corner, line and shadow stay under Dashboards, also round a table or a list; the ranked list stands in Data's sample; a chart of
  horizontal bars takes Data's Bar colour; a figure colour set by hand in Dashboards shows in the light face only.
- **The Formula card on a slide's and a dashboard's table (FC1), about 08:08 UTC**: **"Own card: Build a formula"**: a card of its own
  right under the typed "Formula" card. Its switch in the column Data Factory: **"Yes, a switch there too"**: one working switch on
  slides, dashboards and a data source's sheet, each starting on.
- **464, readable on every Brand colour, about 08:12 UTC**: the builder found that a pale brand (a yellow) puts white words on pale
  buttons in the light face and that a very dark brand (a navy) makes figures, links and lit words vanish in the dark face, today already
  with a colour picked by hand in Settings. The owner chose **"Mend the rule"**: the words on a brand-coloured button are white or the
  brand's dark shade, whichever reads; in the dark face a very dark brand is shown lightened until it stands out; Madav's own blue stays
  as it is. Built with 464 (TH-B). Not taken: leaving it noted, keeping Madav's colour when unreadable, mending it as a separate piece.

## Observation 476: a large dashboard opens and changes tab without getting stuck; one rule of speed for the whole app (22 December 2026, the analysis session)
The owner, with a screenshot of the example's dashboard "How to" (twelve tabs, the first of 21 tiles, 93,781 records, "Also figures from 4
dashboards"; no red mark): "This dashboard how-to has more than 10 tabs, and each tab has multiple sections. When I open this dashboard, it
is buggy. It gets stuck. The user experience is not fluid and smooth. Analyze this: what is causing this delay, and what is the remedy for
me? This is one of the good use cases for performance, where the dashboard should be fast, with no lag in the user experience from one
dashboard to another with a click. Currently, the experience is not top-notch. I want you to analyze and come back with a proposal on how
this can be fixed, and that fix should be applicable across the application." And while it was analysed: "Do not make any assumptions."

Analysed, nothing built (the analysis whole, with how each number was measured: `docs/briefs/OB476-analysis.md`). Measured on the app as
committed (main `6438a6e`; the code measured is the same at `ec39f25`), in a browser without a window in the session's container (four
processor cores, 1600 by 900); the seconds differ on another computer, the counts do not:

| What a person does | The page frozen |
|---|---|
| Opens How to (a new browser profile) | 9.5 s, in two stretches (3.7 s, then 5.8 s) |
| Opens How to after a fresh load of the page, the other dashboards opened before | 12.9 s |
| Clicks a tab, also one already seen | 0.6 to 1.2 s |
| Goes home and opens How to again | 1.0 s |
| Opens any of the other eleven dashboards | 0 to 0.3 s |
| Leaves How to alone | the page busy 1.6 s of every 5 s |

Found, each counted and timed in a private copy with timers (1 to 5 and 7), or read in the code where said:
1. **Every draw works out every tile of the other tabs** (`templates/views/lib/widgets/reading.js`, `board`: "a KPI of another tab is
   worked out for its alerts, not shown"): 147 tiles nobody sees, 3.0 s at the first draw, 0.55 to 0.7 s at every later draw and tab click.
2. **The story's steps are made again as the dashboard opens** (`templates/views/lib/widgets/kpi.js`, `remStage`): the figures of all 172
   tiles in one stretch, 7.3 s, and on these openings it changed nothing.
3. **The dashboard is drawn more than once** (`templates/views/sheet.js`): five times after a fresh load, once more in full as each of the
   four dashboards it shows figures from is made ready (`PORTAL.sheetWake`: `draw(id); draw()`); twice when opened again (the view's `show`
   and its own `hashchange`).
4. **No pass over the rows takes the fast way of step PF4** (`templates/views/lib/widgets/lines.js`, `colsOf`: a measure needs `colsum`,
   which a file's measures do not carry, `PORTAL.kpiHost.described`): 556 to 880 passes an opening, 15 to 86 ms each over the whole table;
   the same sum over plain columns took 0.8 ms in the same browser.
5. **Tiles below the fold do not wait where a dashboard has steps or motion** (`reading.js`, `lateFrom`): all 21 tiles of a tab are drawn in
   the click.
6. **Nothing is kept between visits for a dashboard made from a file**: after the browser is opened again all 880 passes are made again
   (measured); the answers kept between visits are named only for the built-in pages' data (`templates/shell/views.js`; read).
7. **The page is never still**: 18 animations without end (tiles that breathe and tremble, the weather) lay the page out at every frame;
   paused, the page is busy 0.33 s of 5 s in place of 1.6 s.
8. **Nothing holds it**: the speed's ceilings (`tools/perf/budgets.json`) measure a dashboard of eight tiles (read).
The same code runs on every dashboard with tabs (Sales works out 27 tiles nobody sees at each draw); it hurts at this size. Not found: why a
new browser profile draws How to once and an older one five times. Not measured: the published link, a phone.

The proposal, one rule set for every dashboard, slide and data page (nothing looks different but the speed, and tiles below the fold
filling in as they come near):
1. Only what shows is drawn; the alerts, the weather and the story read figures, never drawn tiles, after the page shows, in short pieces,
   and only when the data changed (causes 1, 2, 5).
2. One draw a change: a dashboard made ready draws again only the tiles that use it; opening draws once (cause 3).
3. Every data source takes the fast way of the columns, and its answers are kept between visits (causes 4, 6).
4. Animations without end run only for what is in view, and without laying the page out (cause 7).
5. How to becomes a measured case with ceilings (cause 8).

The owner (22 December 2026), asked whether to write down the whole series or its first step only: **"Capture the whole series"**. Not built:
the coordinator decides with the owner when; the steps touch the KPI engine's files (`reading.js`, `kpi.js`, `lines.js`,
`templates/views/lib/kpihost.js`, `templates/views/sheet.js`), so they do not run beside another worker in those.

The owner's choices on 476 (22 December 2026, asked as selectable prompts):
- **How the line of alerts, the weather and the story's steps appear when a dashboard opens**, once tiles nobody sees are no longer worked
  out before the page shows: chosen **"Last reading, then refresh"**: the three show at once as they stood at the last visit and correct
  themselves a moment later if the data changed (on the very first visit they come a moment after the tiles).
- **The ceiling the checks hold for How to**, on the machine the checks run on: chosen **"No freeze over 0.2 s"**: a click shows its
  result and the page never stops answering for more than 0.2 s (measured today: 5.8 s).
- **When it is built**, against the design-theme observations 463 to 475 and the one-engine steps EN2 to EN11: chosen **"After themes,
  before EN"**.

476, found afterwards (22 December 2026; the owner, asked whether an open point should be measured: **"Find the five draws"**): why one
browser draws How to once at its opening and another five times. It is not the browser's age: it is **where two cards stand on the home**.
- Measured: where the cards of Executive overview and Targets for 2027 are in view as the app starts, the home draws them, and these two
  small dashboards show figures from others; so the home has nine dashboards made ready and drawn whole, unseen, while the app starts
  (Executive overview, Targets for 2027, Production, Suppliers, Finance, People, Marketing, Service, Sales: the start busy 2.1 to 2.6 s,
  171 passes over rows). How to then finds its four already made and is drawn once.
- Where those two cards stand below the fold (the home lists what was used last first), nothing is made ready at the start (busy 0.15 s),
  and How to's own opening has the four made ready one after another, drawn again in full after each: five draws.
- Proved in one and the same browser profile by the window's height alone: 900 pixels high, no board at the start and five draws of How
  to; 1,500 pixels high, nine boards at the start and one draw.
- So a ninth cause, of the same kind as 1 and 3: **a tile that shows another dashboard's figure has that whole dashboard made and drawn**
  (`templates/views/lib/widgets/heads.js`, `wake`; `templates/views/sheet.js`, `PORTAL.sheetWake`), on the home too. It belongs to steps
  1 and 2 of the proposal: a borrowed figure asks the other dashboard's data for that figure, never for its board.

476, the published link measured (22 December 2026; the owner: **"Measure the link"**; and, asked meanwhile, "Was the issue fixed?":
no, it is captured only, third in the coordinator's list, the code that causes it unchanged on main `7569c937`).
- What was measured: the link's own files as the artifact service holds them (version `1797939958-619f`: the page 10.6 MB in one file,
  the example 26.3 MB, read back with the Artifact tool), served from a local address with the artifact service stood in for as the
  walk does (`tools/check-served.js`), in the same browser and container as before. **Not** measured: inside the service's own frame
  (it needs the owner's sign-in), the time the 36.9 MB of a first visit take to arrive, the owner's computer, a phone.
- The link behaves as the app on main does, with the same counts:

| On the published copy | The page frozen |
|---|---|
| The app's start, a later visit (the cards of Executive overview and Targets for 2027 in view) | 1.6 to 2.3 s, 171 passes over rows before anything is clicked |
| The app's start with those two cards below the fold | 0.3 s, no pass |
| Opens How to, the two cards in view | 10.0 s (3.8 s, then 5.9 s), 556 passes |
| Opens How to, the two cards below the fold | 14.0 s, 880 passes |
| Clicks a tab | 0.5 to 1.0 s |
| Opens How to again | 1.0 s |
| Opens any of the other eleven dashboards | 0 to 0.3 s |
| Leaves How to alone | busy 1.3 s of every 5 s, a layout a frame |

- So nothing of the freeze is the link's own doing: the nine causes are the app's, and the five steps hold for the link as they are.

476, the owner asks for it to be built (22 and 23 December 2026). Asked "Was the issue fixed?" and again "I asked a simple question:
'Has your proposal been implemented? Is it fixed?'", the owner was told no (22 December, nothing built then), and, asked whether the
coordinator should build it now, ahead of the theme work that remained, said: **"Yes, this performance is critical. I want this to be
implemented."** When these words came, section 17's coordinator had already started the series: step 1 merged (SP1, #756), step 2
building (SP2), steps 3 to 5 next, one after another (`docs/handoff.md`). So the owner's word stands as: the five steps are built
through, none of them waiting behind other work.
- The analysis session's own run after step 1, the same journey, browser and container as before, on main `e710b510` (the link's live
  version `1797979831-c631` is from main `4afd1ea`, which holds step 1):

| What a person does | Before | After step 1 |
|---|---|---|
| Opens How to, the two cards in view on the home | 10.0 s frozen, the longest stop 5.9 s | the longest stop 0.6 s; 4.5 s of work in short pieces, the page answering between them |
| Opens How to, the two cards below the fold | 14.0 s, the longest stop 6.4 s | 3.1 s in ten stretches, the longest 0.64 s |
| Clicks a tab for the first time | 0.8 to 1.0 s | 0.45 s in pieces, the longest 0.11 to 0.22 s |
| Clicks a tab seen before | 0.5 to 0.6 s | 0.07 s |
| Opens How to again | 1.0 s | 0.2 s |
| The app's start, the two cards in view | 1.6 to 2.3 s, 171 passes | 1.0 s, 81 passes |
| Leaves How to alone | busy 1.3 s of every 5 s | the same (step 4) |

- Against the owner's ceiling "No freeze over 0.2 s": not reached yet (0.6 s at the opening, 0.22 s at a tab's first showing); steps 2
  and 3 are what is left for it.

## Observation 477: what is the real value of Needs attention, Actions and decisions, Review and Tell it as a story; if none, remove them (23 December 2026, section 17's coordinator, part 11)

The owner, with a picture of his dashboard "Sales copy" (93,781 records) on the published link: **"What is the real value of these
3-4 items? If not, let's remove it. They also contribute to performance impact."**

What the red marks show: one box around three buttons of the top bar, and one box around one tool of the dashboard's title row.
Named from the page itself (read in a browser on main 6544139, the buttons in their order, and by their icons in the core engine's
table):
- the triangle with the count 14: **Needs attention** (`#portal-attn`, `templates/shell/bar.js`; its hover "17 points need attention
  on this page" on the example's Sales): the KPIs of this page that are out of their range; each page's engine tells the shell
  (`PORTAL.shell.alerts`, `widgets/model.js` `alertsTell`), kept in the browser so the home's tiles and the bar show them before a page
  is opened again; a data source's health stands in it too (step DA5b). No row of its own was found in the core engine's table.
- the clipboard: **Actions and decisions** (`#portal-actions`): a log written by hand of what was agreed while looking at the pages,
  who does it and by when; kept in this browser, carried by a downloaded file, and as a spreadsheet file. No row of its own found.
- the speech bubble with a dot: **Review** (`#portal-review`, `templates/review.js`; the core engine's row `review`, "Review mode"):
  comments pinned to a tile or a slide, replied and resolved, kept in this browser only.
- the screen with two lines, in the dashboard's title row: **Tell it as a story** (`#wg-story`, `widgets/heads.js`,
  `templates/storytell.js`; the row `story`): a dashboard made a presentation by fixed rules (the whole story, the month in five
  slides, what needs attention).

Said to the owner (23 December): Needs attention is the one of the four with a standing cost (the figures of KPIs are read against
their ranges also for dashboards that are not open; since SP1 after the page shows, in short pieces; SP2's record: at the app's start
14 passes, "a presentation's five live figures and four dashboards' alerts"); the other three, by reading the code, work only when
pressed. **None of the four was measured by itself.** Review and Actions and decisions are notes of one browser, seen by nobody
else. Review, Tell it as a story and Follow one thing each have a switch in Settings > Admin Control (off hides the controls and
keeps what was made).

Asked as selectable prompts (the rule: when the owner says "remove", how far it goes is asked, and what depends on it is said
first): for each of the four, keep it, switch it off (off the screen, kept in the code), or out of the code.

**The owner's choices (23 December 2026), each with what speaks for and against it in front of him:**
- Needs attention: chosen **"Out of the code"**. Asked how far ("It reaches further than the button: the home's warning marks, the
  line 'N KPIs out of range' on a dashboard, the red and amber marks on tiles, and the data sources' health points (built yesterday
  in the data build) all use the same alerts"): chosen **"Everything about out of range"**, read to him as: "Also removed: the line 'N
  KPIs out of range' on a dashboard, the red and amber marks on tiles, and the ranges set on a KPI. … Against: a KPI no longer says
  when it is off target anywhere; ranges already set are no longer used; the data sources' health needs a new home (the data build)."
- Actions and decisions: chosen **"Keep it"**.
- Review: chosen **"Out of the code"** ("Against: comments already made are no longer shown; the capability from observation 332 is
  gone until built again").
- Tell it as a story: chosen **"Out of the code"** ("Against: the capability of plan steps Y13 to Y15 is gone until built again;
  presentations already made from it stay as ordinary presentations").
- When: chosen **"With the cleanup at the end"**: "They join the cleanup step that already removes old code by your seven answers,
  after the EN and speed steps." So nothing of it is built before the cleanup; the cleanup's brief lists first everything that hangs
  on each (nothing left half removed), and what is not named above and turns out to hang on the alerts (the weather of the business,
  the notices, the story's steps, a data source's health) is asked before it is cut, never assumed.

## Observation 478: "Follow one thing" and a filter: are they not the same (23 December 2026, section 17's coordinator, part 11)

The owner, with a picture of the same dashboard, the tool "Follow one thing" in the title row boxed in red and its list open
(Country: Germany 81,879,986, Netherlands 57,471,514 …; Region; City): **"Also, what is the difference between 'follow one thing'
and 'filter'? Aren't they the same?"**

What it is (`templates/follow.js`, the core engine's row `follow`; plan row F23; the owner's observation 163: "Follow one thing: one
product or customer; the whole dashboard becomes its story"): the page is narrowed to one member THROUGH ITS OWN FILTER RULE
(`_cvFollow`, `widgets/kpi.js` `followLend`), so underneath it is the same as choosing that member in a filter. What it adds: one
list of the ten largest members of each grouping with their totals; a band over the page that tells the member's story in words (its
share of the whole and its rank, its last month against the month before, what the notices find); "Stop following" gives the
filters back; nothing is kept but for the visit.

Said to the owner: without the story band it repeats the filter bar. Asked as a selectable prompt: keep it, switch it off, or out
of the code. **Chosen (23 December 2026): "Out of the code"** ("For: the title row and the code get smaller; filters remain the one
way to narrow a page. Against: the story band in words (share, rank, last month's move) is gone, also while presenting, until built
again."). Built with the cleanup at the end, as observation 477's removals.

## Observation 479: a row that is full goes on a second line; no row of filters or icons scrolls sideways (23 December 2026, section 17's coordinator, part 11)

The owner, with a picture of his dashboard "Sales copy" on the published link: **"Scrolling is annoying. Change that to: second
line, when there is one first line that is full, show it on the second line. Remove the scrolling option for filters and for the
icons below. If it's more in one row, show it in the second row, but not as scrolling."**

What the red mark shows: one box around the page's row of filters (Month, Country, Region, City, Channel, Dealer, Dealer tier,
Product line, Product, Bought with, Frame size, Colour, Customer type, Payment, Salesperson, Status …: sixteen and more on one
line) with the sideways scroll bar under it and its arrows at both ends.

Where it is: the one rule of a row of controls, plan step U16 (`templates/rowfit.js`, `PORTAL.rowfit`, asked of `PORTAL.barplan.fit`;
`templates/styles/portal.css`: `.xp-headmain .filters{flex-wrap:nowrap}`, `.rf-scroll`, `.panel-head>.wg-hr.rf-scroll{overflow-x:auto}`
for a tile's icons). **It replaces the last resort of the owner's observations 124 and 131 as built by U16** ("A row that does not
fit even as icons scrolls sideways (`rf-scroll`), never runs onto a second line"): the later choice wins. The first part of that
rule (words give way to icons so a row stays one line where it can) is not spoken of and stays.

Asked as selectable prompts: which rows "the icons below" are; a phone, where sixteen filters make many lines; when it is built.

**The owner's choices (23 December 2026):**
- Which rows: chosen **"Filters and a tile's icons"**: "Only the page's row of filters and the small icons in each tile's head (they
  scroll sideways today when a tile is narrow, with no bar showing)"; other rows of the app keep the rule they have.
- On a phone: chosen **"Phone stays as it is"**: "The change holds from a tablet's width up; a phone keeps one line that is swiped
  sideways."
- When: chosen **"With the cleanup at the end"**, together with the removals of observations 477 and 478.

476, measured at the end (23 December 2026; the owner's choice: **"Only at the end"**). The five steps are on main (SP1 #756, SP2 #760,
SP3 #842, SP4 and SP5 #860) and the link carries them (version `1798030077-c97b`). The analysis session ran its journey once more, the
same browser and container as on 22 December, on main `c2fc8571` and on the link's own files read back from the artifact service
(served locally, the service stood in for; not inside the service's own frame, not on the owner's computer, not on a phone):

| What a person does | Before, the longest stop | Now, the longest stop | Passes over rows, before -> now |
|---|---|---|---|
| The app's start (the cards of Executive overview and Targets for 2027 in view) | 0.7 s (frozen 1.6 to 2.3 s in all) | 0.10 to 0.13 s | 171 -> 14, then 1 |
| Opens How to, the two cards in view | 5.9 s (frozen 10.0 s) | 0.18 s; 1.4 s of work in short pieces, the page answering between them | 556 -> 394 |
| Opens How to, the two cards below the fold | 6.4 s (frozen 14.0 s) | 0.13 to 0.16 s (0.3 to 0.4 s in all) | 880 -> 5 |
| Opens How to again, five times | 1.0 s | 0.08 to 0.15 s | 106 -> 2 |
| Each of the other eleven tabs, its first showing | 0.5 to 1.0 s | none to 0.10 s | 57 to 75 -> 33 to 43 |
| A tab seen before | 0.5 to 0.6 s | 0.05 to 0.14 s | 53 -> 4 |
| Any of the other eleven dashboards | none to 0.29 s | none to 0.10 s | |
| Leaves How to alone, thirty seconds | busy 1.3 to 1.6 s of every 5 s, a layout a frame | no stop over 0.05 s, no layout | |
| Goes back to the home, the first time in a visit | 0.18 to 0.29 s | 0.16 to 0.23 s in seven runs, two of them over 0.2 s (0.21, 0.23) | 0 |

- **The owner's ceiling "No freeze over 0.2 s" is reached in every act on How to** in this run, on main and on the link's files alike,
  with the same counts as the builders' own (`docs/briefs/SP5-build.md`).
- **One act stands at the ceiling, not safely under it**: the first return from How to to the home. It was no cause of the freeze
  and is in none of the five steps; the home is drawn again as it comes back. Found, not built: the owner's to decide.
- Right after a tab is shown the page lays itself out for a moment more (busy 0.43 s of the next 5 s, 204 layouts, no stop over
  0.05 s), then it is still.

## Observation 480: each tab of a dashboard stands in a light box of its own; no number at its end (23 December 2026, section 17's coordinator, part 11)

The owner, with a picture of the example's dashboard How to on the published link (in his green Brand colour): **"One observation: I
want each tab to be shown inside a tile box, like it is shown in the KPIs range, it still remains a rail. Selected tabs show the band
color, but non-selected tiles still will have a light tile border. Otherwise, it appears more like text. Remove numbers at the end of
the tab. Just show the tab text."**

What the two green marks show: (1) one box around the row of tabs ("Figures and gauges 21", "Columns and bars 21", "Lines and areas 17"
chosen and filled, "Pies and rings 14" ... "Reading and presenting 11", "+ Tab"): only the chosen one has a shape, the others are plain
words with a grey number; (2) one box around the pill "Bullet with a limit 13.4, in red" of the line "6 KPIs out of range": a rounded
box with a thin border, the look he wants for each tab.

Read so: the tabs stay one rail in its frame; each tab that is not chosen gets the light border and the rounded shape of that pill (on
the plain ground, not red or amber); the chosen one is filled with the Brand colour, as today; the number of tiles at the end of a tab
goes. (That line of pills itself leaves the code with Needs attention, step CL7: only its look is asked for.)

Where it is: `templates/views/lib/widgets/kpi.js` (`.wg-tab`, its `i` the number; the hover says "21 tiles"), `templates/viewer.js` (the same
row in a downloaded file), `templates/styles/portal.css` (`.wg-tabs`, `.wg-tab`, `.wg-tab.on`, `.wg-tab i`). Settled by rules in force, so not
asked: it holds wherever a dashboard's tabs are drawn, the app at every width, the show and a downloaded file (one way of drawing); its
size, border and radius are the theme's steps; the row "Team, Board" (a dashboard's looks) and the other rails of the app are not marked
and stay as they are.

Asked: when it is built.

**The owner's answer (23 December 2026, ~17:52 UTC, asked "Build the tab boxes and the steps' second line now?")**: "Build tabs and steps now". Step FX17 (`docs/briefs/FX17.md`).

## Observation 481: a dashboard's row of steps goes on a second line, never a scroll; a step gets narrower as the room gets smaller (23 December 2026, section 17's coordinator, part 11)

The owner, on the same picture (How to on the published link): **"Also, in the picture, if you see steps, it's a scroll. Even for steps, I
want it on the second line, not a scroll. A scroll is not friendly. When the size becomes smaller, reduce the width of the step."**

What the picture shows: the row of the dashboard's steps under the line of KPIs out of range: an arrow back, "1 DACH is the largest of
C...", "2 South and East rose fast...", to "9 Flags" cut at the right edge, with a scroll bar under it and its arrows at both ends.

Read so: the steps that do not fit go on a second line (and a third), nothing scrolls sideways; as the window gets smaller each step gets
narrower first, its words cut by "...", its number always there. It goes further than observation 479, which named the filters and a
tile's icons; the later word wins for this row too. A phone: he spoke of "when the size becomes smaller", so the same holds there: narrower
steps on further lines, no swipe (479's "Phone stays as it is" was said of the filters and the icons and stays for those).

Where it is: `templates/styles/portal.css` (`.wg-steps`, `.wg-schip`, `.wg-sname`, its rule at 760 and narrower: `flex-wrap:nowrap`), `templates/rowfit.js`
if the row is one of its list, the row's maker in `templates/views/lib/widgets/`, the same row in a downloaded file (`templates/viewer.js`) and in the show.

Asked: when it is built (with observation 480, the same files).

**The owner's answer (23 December 2026, ~17:52 UTC, asked "Build the tab boxes and the steps' second line now?")**: "Build tabs and steps now". In the same step, FX17.

476, the first return to the home (23 December 2026). Told that this one act stood at the ceiling (0.16 to 0.23 s) and asked whether it
should be written down to be mended, the owner said: **"Capture the home return"**. Looked at before writing it as a thing to build, on
main as it stands (`f1a93fd3a`), the same browser and container: **it is already mended and held**. Section 17's coordinator had it built
from the note of the run at the end, as part 9 of step FX14 (#886, merged 15:54 UTC, before the owner's word came).

| The first return from How to to the home in a visit | The longest stop |
|---|---|
| Main of this morning (`c2fc8571`), measured again now, six fresh visits | 0.14 to 0.15 s (0.16 to 0.23 s after longer journeys, this morning) |
| Main now (`f1a93fd3a`), twelve fresh visits, with and without four tabs shown first | none to 0.07 s |

- Checked by measuring the built app of each merge between the two: the build before #886 (`b70faa62a`) reads 0.14 s, #886
  (`cdc3e1749`) 0.05 s. What it was (the builder's record, `docs/briefs/FX14-build.md`): at the first return the home worked out each
  source's small summary from its rows (`pgBrief`, `templates/shell/documents.js`); now it does not.
- Held: the measured case `big.home` of `tools/perf/budgets.json` (no pass over rows, no tile, no board, no summary worked out at
  the return).
- The link's live version (`1798049229-abb7`) is newer than the one the status file names as made from `d9274fd6` (#888), which comes
  after #886; its own files were not measured again (the example beside it is too large to read back whole now).
- So nothing more is to be built for it, and no new observation number is used.

## Observation 482: everything recorded outside section 19 is completed first; the full walk only on the owner's approval (23 December 2026, section 17's coordinator, part 12)

The owner, ~18:35 UTC: **"Finish everything, and before you start the full walk, stop and take my approval. Before we start full work, I want all
actions recorded outside of 19 to be completed. Any confusion?"** Four points were asked, as selectable prompts, each with what speaks for and against:

| Asked | Chosen | What follows |
|---|---|---|
| How much of the data build must be done before the walk | **"The whole data plan"** (against the recommendation "What is running and briefed") | its running and briefed steps, then business rules (DA6), hand-kept tables (DA7), master lists (DA8), things, relations and where a figure comes from (DA9), what the app notices (DA10) and what `docs/handoff-data.md` holds open; their questions are asked by that coordinator |
| Boards (observation 462) | **"No, its own round later"** | not before the walk; it stays a plan until "start building" |
| The choices built as recommended while he was away | his own words: **"Can you give me the list in an understandable description that I can review? Where can I find that in the app so that I can review and give my decision right away?"** | one page with every choice in plain words, where to see it in the app, and his answer on the spot; an answer that changes one becomes a small step |
| The small proposals never built | **"Undo for a deleted theme", "Stay in the themes list", "Rule texts brought up to date"**; not chosen: a Preview button in the section Hero (not built) | step FX19; the rule texts are his yes to name the four shared parts in `CLAUDE.md` and to mend the five sentences of the skills (`docs/briefs/WR.md`) |

Section 20 (the iPhone app) stays stopped, as he said on 13 December (observation 108).

**The review of the choices, answered (23 December 2026, ~19:02 UTC, with the page of 150 choices before him, `docs/history/review-of-choices-2026-12-23.json`)**: "I think this is a big list. If you have
already developed, let's keep it. Whenever I find I want a change during testing, I will let you know. It's too time-consuming to go one by one." So every choice built as recommended until today
stands as built, confirmed; none is asked again. A change he finds while testing is a new observation.

## Observation 483: the home's row: Recently deleted an icon, New at the far right, no second "New data source" (23 December 2026, the capture session)

The owner, with two pictures of the home under Data sources on the published link (a computer, his green Brand colour): **"Recently Deleted: just
show it as a tile, as an icon with hover. On mouse over, show the text as "Recently Deleted", marked in a red box. There is already a left button
option to add new on the left. It's a duplication. Remove that option"**; **"Can you check the new tile on the left? I think the height of that
is not the same as the height of the rest of the tiles, like search or rail. It has to be consistent. It has to be as per the house theme."**;
**"Move this "+ New" to the right side as the rightmost tile next to icons"**.

What the marks show: a green box round "Recently deleted 1" at the row's right end; an orange box round the button "New data source" at the
right of the heading "Your figures"; in the second picture a red box round "+ New" with its menu open (New dashboard, New presentation, Create
with Madav, New data source): the line there does the same as the orange one.

Cosmetic. **What will be visible**: from the left the kinds' rail and the search; at the right the page's icons, then Recently deleted as one more
icon of the same size (its name on hover), then "+ New" as the last. The button "New data source" beside "Your figures" is gone.

- **The height, measured** (the built app, main `d303828`, Playwright, 2000, 1440, 1100 and 820 wide): New, the rail and the search are each
  32 high and stand on the same line, so the difference could not be made to happen. What makes New look taller: it is filled and has a shadow under it,
  while in the rail beside it only the inner, lower part is filled. At its new place it stands beside the icons, also 32: the step holds by a
  check that every control of the row has one height and one line.
- Found beside it: with nothing put away the row's right end stands 12 short of the tiles' right edge (an empty place for Recently deleted). The
  row ends at the edge.
- **It replaces** observation 407's order (New, rail, search) and agrees with 405's words ("Creation of new is always on the right side").
- Settled by rules in force, so not asked: a phone and a tablet with New in the top bar keep it there (observation 368); the button of the same
  name in an empty list ("Nothing brought in yet") stays, as the only thing there to start with; where something is archived the hover says so
  ("Archived", "Archived and deleted", as today); the number goes from the icon, the window it opens shows what is in it.
- Where: `templates/views/home.js` (`docs-shelf`, `docs-new`, `docs-bring` in `drawData`, the row `docs-bar`), `templates/styles/portal.css` (the `order`
  rules of observation 407, `.docs-shelf`, `.docs-gh #docs-bring`); the walk's and Help's steps that press `#docs-bring`.

Questions: none. Not built (the owner has more to say, until "complete").

## Observation 484: every tile of the home one size, on All, Dashboards, Presentations and Data sources (23 December 2026, the capture session)

The owner, on the first of the same pictures (a green box round all the tiles under Data sources): **"In any screen, be it on all, on dashboards,
presentation, or data source, the tile size has to be consistent. If you look at the screen, the finance tile is different than the marketing
tile. Keep standard tile sizes. It is super important for consistency."**

A bug of the look, **made to happen** (the built app, main `d303828`, the example): the height of a tile, by list and width:

| List | 2000 wide | 1440 | 1100 | 820 |
|---|---|---|---|---|
| All | 352, 324, 305 | 352, 324, 305 | 352, 305 | 352, 324, 305 |
| Dashboards | 324, 305 | 324, 305 | 305 | 324, 305 |
| Presentations (one in the example) | 352 | 352 | 352 | 352 |
| Data sources | 170, 149 | 170 | 149 | 170 |

The cause: no tile has a height of its own (`.doc`, `templates/styles/portal.css`); a row of the grid is as tall as its fullest tile. Under
Data sources one long line ("supplier-deliveries.xlsx ... loaded 15 Dec 2026") runs onto a second line and lifts its whole row (Marketing,
Suppliers, People, People roster); on dashboards the same with a long line under the figure; a presentation is taller by its slide's picture.

**What will be visible**: every tile the same height, whatever it holds; a line that is too long ends in "..." with the whole of it on hover. A check
measures it on all four lists and at every width.

Where: `templates/styles/portal.css` (`.doc`, `.doc-fig`, `.doc-slide`, `.doc-src`, `.docs-grid`), `docTile` in `templates/views/home.js`; the pinned
row and Recently opened use the same tile and follow.

Open, asked when the owner says "complete": one height across all four lists, or one for documents and a lower one for data sources (they hold
one line; at a document's height they would stand mostly empty). Not built.

## Observation 485: the Budget under "The portal's own" out of the app, out of the code, everywhere (23 December 2026, the capture session)

The owner, with a picture of the home under Data sources on the published link: **"Remove this budget, which is the portal zone. I don't need this.
Remove this also from the code and everywhere."** ("the portal zone" is read as "The portal's own".)

What the red mark shows: the heading "The portal's own, Each kept up to date here, on its own page" and its one tile, Budget ("Your file:
revenue-plan-2026.xlsx, 12 rows, loaded 15 Dec 2026").

How far it goes is said by the owner: off the screen and out of the code. **It replaces** the choice "Its own tile "Budget"" (`docs/handoff-data.md`,
where the budget lives in the Data Factory). **What will be visible**: the list Data sources ends with the reader's own sources; the heading, its
tile and the Budget's page (`#data-k-budget`) are gone.

**What hangs on it**, found by reading the code (main `d303828`):
- the group "The portal's own" itself: the Budget is its last member once CL8 is in (`BUILT` in `templates/sources.js` on that branch), so the general
  ways kept for it lose their only user (`srcBuilt`, `srcOwnLine`, `record({ built })`, `PORTAL.sources.table` and `template`, the page's Upload,
  Folder, Drive, Restore, "As a template");
- its reader and its twin (`engine/ingest/budget.py`, the kind `budget` and `budgetMeet` in `templates/ingest.js`), the command `ingest budget`, the block
  `bg-data`, `tests/test_budget_own.py`, `tools/check-budget.mjs`, its walk blocks, its messy files, its Help entries ("Set your figures against a
  budget");
- **a chart's "Set against: The budget"** and "Against the budget: more or less is better" (the card Targets and colours; `widgets/options.js`, `model.js`,
  `kpi.js`, `forms.js`; observation 114, steps FD1 to FD3, NF5), which read this Budget alone; with it the sticker "Against the budget", the lens's
  side "the budget", and what a downloaded file keeps of it;
- **ten charts of the example**: nine on How to (Against the budget, Gauge, Columns, Bars, Line, Area, Table, Trend and Bullet against budget;
  they stand in both its looks) and one on Finance ("Revenue 2026 month by month, set against the plan of 150 million").
- **Not part of it, so it stays**: a Target typed on a chart; the living block "A budget that drains" (it reads a typed Target); a column named Budget in a
  file of one's own, as in finance.xlsx, and the charts made from it.

**It touches work that is running**: CL8 (#925) is now bringing the Budget's page and four walk blocks forward and mending its empty hours
column (its point 9); CL9's brief keeps the budget's reader. Both briefs were written on the older choice.

Open, asked when the owner says "complete": whether "Set against: The budget" on a chart goes with it (and so the ten charts of the example), as "everywhere"
reads. Not built.

## Observation 486: the New screen: three ways in the top row, what to pick shown under them on the same screen; Data sources as a third kind; colourful (23 December 2026, the capture session)

The owner, with two pictures of the Templates screen on the published link ("Start a dashboard" and "Start a presentation"): **"I need a bit of
a cosmetic change on this new screen. Here are my thoughts, and I want you to create a mock for me and show: 1. Remove the budget review
template. I don't want that. 2. The user experience is not great. The way a user comes to the screen, the way it should start on the top row: the
user will select "Blank Dashboard", "From Data Sources", or "From Existing Dashboard". Give those three options with a nice, colorful icon based
on the band color. 3. When the user clicks on "From Data Sources", show the available data sources below. 4. When the user clicks on "From
Existing Dashboards", show the existing dashboards below to select. It has to be on one screen so the user can decide, pick, and choose. The
way tiles are presented is very, very, very pale. Make this presentation selection very colorful and intuitive. Same goes for presentation.
Dashboard is an example. The same applies for presentation. All presentations are the same. On the top row: Blank presentation, Upload, Remove,
Bring your own template. Upload is the same as Bring your own template. Existing presentation: when the user clicks on Existing presentation,
slow. Show all the tiles below for all presentations in a very arranged manner: each presentation and their tags, so the user can pick and
choose the tiles to create a new presentation. No need for creating a presentation using dashboards. From what you have, that's a dashboard.
Remove it. And to this new, on the right side, add another option: Data Source, where a data source will have an option: Upload blank data
source; Exit or use existing data source. It is like copying an existing data source. I want a mock of all of these points with a click, and I
have to feel the speech in the mock. I want this to be a really beautiful view. The current design is very, very plain."**

What the marks show: on "Start a dashboard" a red box round the template card "Budget review" and a blue box round "From what you have"; the
second picture is "Start a presentation" with its four cards (Blank presentation, From what you have, Upload, Bring your own template).

Read so ("band color" as the Brand colour; "slow" as "show"; "their tags" as their slides; "Exit" as "existing"; "feel the speech" as feel the
speed; "Upload blank data source" as two ways, Upload and Blank data source):
- **One screen, two steps**: a top row of three large ways, each with an icon filled in the Brand colour; what the chosen way offers stands under
  it at once, nothing opens a second view. The rail at the right reads Dashboards, Presentations, **Data sources**.
- **A dashboard**: Blank dashboard, From a data source (the data sources under it), From an existing dashboard (the dashboards under it).
- **A presentation**: Blank presentation, Upload (one, for a slide file and a template file: "Bring your own template" joins it), From an
  existing presentation (every presentation with its slides under its name, ticked one by one). Tiles of dashboards are no longer offered there.
- **A data source**: Upload, Blank data source (the data build's NE1, "starts empty"), From an existing data source (a copy).
- **"Budget review" goes**: it is a template kept in the example ("Save as a template", `sample/brenvo`, the example's `templates`), not a
  built-in one; it leaves the example (and with it `budget-review` in `sample/brenvo/build/finance-dashboard.js` and the dashboard "Finance by
  department", made from it, keeps its tiles).

Cosmetic, with a change of what is offered. Where: `templates/shell/templates.js` (the window, `ways`, the views `have` and `bring`, the row
"From your data", decisions of steps R4, N7, OL-SD, DA3d2), `templates/chooser.js`, `templates/gallery.js`, `templates/shell/documents.js` (New data
source, `SRC`), `templates/bringin.js` (the data build's), `templates/shell.css`; the walk's blocks of the Templates screen and Help.

**The mock** (23 December 2026, private to the owner, clickable): https://claude.ai/artifact/RBwZSwPNq11V2L6mSh6BJi (slug
`c3e26394-94c6-4624-a65c-fbf7235135d3`); its source `docs/briefs/mocks/new-screen.dc.html`. Drawn with the Madav design system's values and fonts;
the Brand colour and the dark face can be changed in it. Two of its three presentations are samples made up for the mock. A mock only: the app is
not changed.

What the mock had to decide, each open until the owner has seen it:
- A page opens with one way already chosen (a dashboard: From a data source; a presentation: From an existing presentation; a data source: Upload), so the screen is never empty.
- Under Upload of a data source, Connect a folder and Connect a drive stay beside Choose a file (nothing built is removed).
- From an existing dashboard picks whole dashboards, one or several.
- The card at the right says in words what Create will make.

Open, asked when the owner says "complete":
- **Upload and Bring your own template are two things today**: Upload opens a slide file as a presentation; Bring your own template makes a
  template or a theme from a file, or from a description an assistant wrote. One Upload, deciding by the file, or the second kept under it.
- **"From what you have" picks single tiles and charts today**, also for a dashboard (observations 284, 286, 290): whether picking tiles one by
  one stays inside From an existing dashboard, or leaves.
- **Templates saved by the person** (Save as...) stand in today's row: where they go in the new top row.
- Whether the home's New keeps its menu of four lines or opens this screen directly.
Not built.

**486, the owner on the mock (23 December 2026)**, with four pictures (the mock's two views "Pick the dashboards" and "Pick the slides", each
boxed in orange; today's "From what you have" for a dashboard, its row of dashboards boxed; today's for a presentation, the presentation's key
and its slides boxed): **"Two small corrections to your proposal and the mock: 1. When a user is trying to create a dashboard from an existing
dashboard, when you say "pick a dashboard," I want you to show dashboard tiles, not the entire dashboard. Show the dashboard name and, under
that, show all the individual tiles so the user can pick an individual tile from a dashboard, and show the current view of it, like it is being
shown today. 2. Same with presentations. In "pick from an existing presentation," for the slides (the pages), show the pages' serial data like
it is shown on the presentation screen today. Is that clear? Dashboards. Currently, we have that view, which you can see on the third screen.
When a user clicks from existing or current dashboards, that is what I want to see: a top row with all the dashboards and all the tiles below
it, so the user can pick and choose any tiles."** ("serial data" is read as the slides as they really look, each with its name and "Slide N".)

So, and the mock is corrected to it (the same link):
- **From an existing dashboard**: a row with every dashboard as a key; under it the chosen dashboard's name and its tiles, each drawn as it
  looks today, ticked one by one, with Pick all; ticks are kept while going from one dashboard to another, and a dashboard's key shows how many
  of its tiles are ticked. It is today's view "From what you have" (`templates/shell/templates.js`, the view `have`), now inside the one screen.
- **From an existing presentation**: the same with a row of presentations (no dashboards in it) and the chosen one's slides as they really look,
  each with its name and "Slide N".
- This answers the open point on single tiles: **picking tiles one by one stays**. The mock's choice "whole dashboards" is withdrawn.
- Not said, so kept as it is today and not asked: the choice "Live from their dashboard / My own copy" above the tiles (the mock does not draw it).
In the mock the tiles of Sales carry their real names; the other dashboards' tiles and two presentations are samples.

## Observation 487: the front page shown as a list, as small tiles or as big tiles, the person's choice (23 December 2026, the capture session)

The owner, with a picture of the home while it is arranged ("Arranging your front page", the panel "Your front page"; an orange box round the
card Layout with its one row "Density: Roomy, Compact"): **"In this change option, give the user more options to see it as: a list view; a
small tiles view; a big tiles view, which is current. That way, the user can choose how they would like to see the layout, and that applies on
the presentation page, the dashboard page, and the data source page. Also, whatever the user selects here and saves: currently, I consider it as
a big tile. Give the option for a small tile. It's a very small tile, with no animation, nothing, just identification of whether it's a
dashboard or a presentation, and the name of the presentation or a dashboard data source with an icon. List: regular list view, follow house
theme, Madhouse theme design. Big tile, like now. The user can customize however they want to see it. Any questions?"** ("Madhouse" is read as
the Madav house theme.)

Cosmetic, a new choice. **What will be visible**: in the panel's card Layout a row "View" with three choices: List (one line a document, as the
house theme's list row: its kind's icon, its name, its kind, when), Small tiles (a very small tile: the kind's icon and the name, nothing that
moves, no figure, no bars, no slide picture), Big tiles (as today, in force until chosen otherwise). The choice is kept with the front page and
holds under All, Dashboards, Presentations and Data sources.

Where: `templates/views/home.js` (the editor's card `fa-s-look`, key `dense`, `frDo`; `docTile`, `drawData`), `templates/styles/portal.css` (`.doc`,
`.docs-grid`), `templates/workspace.js` if the front page's kept values are cleaned there; a phone follows. It meets observation 484 (one size of
tile): each view has one size.

Open (the owner asked "Any questions?"; asked at once):
**The owner's choices (23 December 2026)**, each with what speaks for and against it in front of him:
- One choice or one per list: chosen **"One choice for all"**: one row in the Layout card; All, Dashboards, Presentations and Data sources look the same.
- S, M, L, Wide and Density: chosen **"Only in Big tiles"**: they stay as they are and show only when Big tiles is chosen; a list and small tiles have one fixed size.
- Where it is changed: his own words: **"Also, as an icon in a row, give this icon on all pages."** So besides the panel, one icon in the home's
  row of icons switches the view at once. "On all pages" is read as: the icon stands under All, Dashboards, Presentations and Data sources alike
  (whether it also means the pages outside the home, such as a presentation's page of slides, is asked at "complete").
Not built.

## Observation 488: a dashboard's title row: three things off the page, two entries off the lens, the bar's icons down into the row (23 December 2026, relayed by section 17's coordinator, part 12)

Said by the owner to the coordinator, who passed it here to stand with the cosmetic points (the owner: "Sorry, I was planning to share this in
cosmetic sections. Maybe you can move this to cosmetic sections to consolidate all the requirements."). Written as the coordinator relayed it;
the picture was not seen by the capture session, and the number 487 named in the relay was already taken.

The owner (~19:30 UTC, with a picture of How to on the published link, about 2000 wide, light): **"As shown on the screen, remove everything
marked in red. I don't need them on the screen. Remove them, and the section marked in green, move them in the same row as the rest of the tile
icons. Ask me questions. In a lens section, remove those bottom two sections that I've mentioned."**

What the marks show (the coordinator's reading). Red: (1) in the title's row the icon "Read it to me"; (2) the button "Also figures from 4
dashboards"; (3) the button "93,781 records"; (4) in the open small card "A lens" its last two entries, "As a table" and "In another form".
Green: a box round the top bar's icons pencil, Present, Download, the eye list, Saved views, About this data, Actions and decisions, with an
arrow to the title's row, left of its first icon. Full screen, the theme switch and Settings stand outside the green box.

**The owner's choices (asked by the coordinator as selectable prompts; not asked again):**
- Read it to me: **"Everywhere, out of the code"** (dashboards, the show, downloaded files, its Help entry, its code).
- The records button: **"Gone; the charts keep theirs"**: the button and the page's list go on every dashboard and in downloaded files; each
  chart's three dots keep "The records behind it".
- Also figures from ... dashboards: **"Move it to About this data"**: the button, and the line shown for one or two dashboards, leave the page;
  the list with its links stands in the window of the shield icon.
- The green icons: on every dashboard in the title's row, left of the icons there, as slides and the home have it (observations 401, 402);
  Full screen, Theme and Settings stay on top; a phone stays as it is.
- When: **"Build it now"**. Released; the coordinator starts the worker.

## Observation 489: "Save as" off a dashboard's title row (23 December 2026, the capture session)

The owner, with a picture of his dashboard "Targets for 2027" on the published link (an orange box round the first icon of the title's row, the
disk): **"Also remove this "Save As" option."**

What it is: the tool "Save as…" (`#sheet-tpl`, `templates/views/sheet.js`; the core engine's row `saveas`, "Save as: the whole as a template, or
this slide or tab as a layout"; its window `PORTAL.shell.templates.saveAs`). It keeps the dashboard as a template of the person's own, or one tab
as a layout; what it saves is what the Templates screen offers as a saved template (the example's "Budget review" was made with it, observation
486). It has a switch in Settings > Admin Control (Dashboard and Slides).

What hangs on it: the saved templates and layouts in the Templates screen (observation 486 asks where they go in the new top row: with no way to
save one, that question falls away for dashboards); the same tool on a presentation's editing screen; its Help entry and walk blocks; templates
already saved.

Cosmetic. Open, asked when the owner says "complete" (the rule: when the owner says "remove", how far it goes is asked): off a dashboard's
title row only (its Admin Control switch off, kept in the code and on slides), or out of the code on dashboards and slides, with the saved
templates. Not built.

## Observation 490: on a dashboard the tiles close up by themselves; no empty band left where a tile was (23 December 2026, the capture session)

The owner, with two pictures of his dashboard Sales on the editing screen (the published link, a computer): **"When working with dashboards,
the space should dynamically adjust. Currently, it is expecting the user to drag and drop tile one below another. The space should be adjusted
by the system if the user wants. The user will change the size of the tile."**

What the marks show: (1) the tile "Revenue 2026 against the plan" (a gauge, chosen, made small) under the wide tile "Revenue, three-month moving
average and its trend", and an orange box round an empty band the page's whole width and about 200 high between the two; (2) the same gauge tile
above the wide tile, the room at its right empty, and an orange box round an empty band about 75 high between them.

Read so: the person only sizes a tile (and may move it); the system places the others: nothing is left as an empty band, the tiles below come
up, and a tile made smaller lets its neighbours close in. A bug of behaviour on the editing screen of a dashboard.

**Not made to happen by the capture session yet** (it needs the steps: which tile was resized or moved, and from where); written from the
pictures. What the rules say today (`docs/reference/editor.md`, `dash().insert`): a new tile goes to "the first free place of the tab shown", and a
tile keeps the place it is given, so a tile dragged down or made smaller leaves its old room empty until the person moves the others. The
worker makes it happen first (resize a wide tile to a third; drag a tile below another; delete a tile in the middle) and names the cause.

Where: the dashboard's part of the editing screen (`templates/editor/**`, `dash()`), the engine's placing (`templates/views/lib/kpihost.js`,
`templates/views/lib/widgets/`), the walk's blocks of arranging a dashboard.

Open, asked when the owner says "complete": whether closing up is always on, or a choice of the person ("if the user wants": a switch or a
button "Tidy"); whether a tile may still be left with empty room on purpose (a spacer). Not built.

## Observation 491: the show's bar comes only on Escape or a click, and fades out after five seconds (23 December 2026, the capture session)

The owner, with a picture of the example's presentation while presenting (its cover, "1 / 20"; an orange box round the bar at the foot: back,
the count, forward, Play, and the other keys to the cross): **"The bottom bar during the presentation mode should only come up if the user
presses Escape or clicks on the screen. Currently, even with right/left scroll on the keyboard, it keeps popping up. It becomes annoying during
the presentation if the user is not doing anything on the screen or not touching the keyboard or mouse. This should slowly fade away after 5
seconds."**

A bug of behaviour, **read in the code** (main `d303828`; not played in a browser): `wake()` (`templates/present/mode.js`) shows the bar (`.pz-ctl`)
and the two keys at the top (`.pz-nav`) and lets them go after 2.6 seconds; it is called at every change of slide (`templates/present/show.js`,
`templates/present/shapes.js`: so the arrow keys bring the bar up each time) and at every move of the pointer. And "gone" is not gone: the idle bar
stays at 12 % (`.pz-ctl.idle{opacity:.12}`), the top keys at 25 % (`templates/shell.css`). To make it happen: present any presentation, press the
right arrow: the bar stands full at every slide.

**What will be visible**: while presenting, the slide alone. The bar comes up on a click (a tap) on the screen or on Escape, stays while it is
used, and five seconds after the last touch of mouse or keyboard fades out slowly, to nothing. The arrow keys and a change of slide no longer
bring it up.

Where: `templates/present/mode.js` (`wake`), `templates/present/show.js`, `templates/present/shapes.js` (the callers, the listener of `pointermove`, the
Escape key), `templates/shell.css` (`.pz-ctl.idle`, `.pz-nav.idle`); the walk's blocks of the show.

Open, asked when the owner says "complete":
- **Escape leaves the show today** (after it has shut a small card or stopped Play). With Escape bringing the bar up: a second Escape while the
  bar shows leaves, or only the bar's cross leaves.
- **A click on a slide does things today** (a step, a trigger, a chart's mark): whether such a click also brings the bar up, or only a click
  on an empty part.
- Whether a move of the mouse alone still brings it up (his words name Escape and a click only), and whether the two keys at the top left
  (the list, the home) follow the same rule.
Not built.

## The owner's answers on 483 to 491, and the word to build (23 December 2026, the capture session)

The owner said **"Complete. Pass the list to the coordinator to take it into consideration, and I will share with you the next set of
observations."** The questions held until then were asked as selectable prompts, each option with what speaks for and against it:

- **484, the tile's size**: chosen **"One per kind"**: in the Big tiles view every dashboard and presentation tile one height, every data source tile one, lower, height.
- **485, the Budget**: chosen **"Yes, all of it"**: the Budget, the chart's "Set against: The budget" (and "Against the budget: more or less is better") and the ten charts of the example go; a Target typed on a chart stays.
- **486, Upload and Bring your own template**: his words: **"Don't change anything on this. Skip this point."** So the two stay two, as they are today; the mock's one joined Upload is withdrawn. A presentation's top row keeps Blank presentation, Upload and Bring your own template, and gets From an existing presentation; "From what you have" with dashboard tiles leaves it, as he said.
- **486, the home's New**: his words: **"I did not ask you to change the option. The ask is only to move Tile to the right."** So New keeps its menu of four lines; only its place changes (observation 483).
- **487, "on all pages"**: chosen **"The home's four lists"**: the view's icon stands in the home's row under All, Dashboards, Presentations and Data sources, nowhere else.
- **489, Save as**: chosen **"Out of the code everywhere"**: gone on dashboards and on presentations, with the saved templates and layouts ("Against: a presentation can no longer be saved as a template; a capability is deleted" stood in front of him). So the question of 486, where saved templates stand in the new top row, falls away. The worker lists first everything that hangs on it (the Templates screen's saved cards, the core row `saveas`, layouts of a slide or a tab, Help, the example's template), nothing left half removed.
- **490, the gaps**: chosen **"Always, by itself"**: whenever a tile is resized, moved or deleted the others close up at once.
- **491, Escape**: his words: **"Keep Escape as it is. Only with a mouse click on the screen or mouse activation on the screen, bring the bottom bar alive, and if no action, after 5 minutes, it fades away."** Asked which of five seconds and five minutes holds: chosen **"5 seconds"**. What brings the bar up: his words: **"Moving a mouse as it is today"**. So: Escape does what it does today and never brings the bar; a click or a move of the mouse brings it; the arrow keys and a change of slide no longer do; five seconds after the last click or move it fades slowly to nothing, not to 12 %. The two keys at the top left follow the bar.
- 483 had no question. The mock of 486 still shows the joined Upload; it is brought to these answers when the step is briefed.

**Released**: asked "Shall everything written down in this round (observations 483 to 487 and 489 to 491) be built now?", the owner chose **"Start building"**. (488 was released by him before, with the coordinator.)

## Observation 492: "Add cover slide" and "Add closing slide" always under the strip, as tall as New slide, bringing the theme's page as it is now (23 December 2026, the capture session)

The owner, with a picture of the example's presentation on the editing screen (a red box round the key "Put the closing back" at the foot of
the strip, under "New slide" and "Add section"; it is taller than those two, its words on two lines): **"Put the closing slide. Tile size should
be the same as New Slide Add Section. Change the text to Add Closing Slide. Similarly, add a tile called Add Cover Slide. There could be a
situation where the user might have created their own cover slide, but since we are using a given theme, the user should be able to put back the
theme's cover slide too. Ask me questions if it is not clear. This is also important because if a user updates the theme after a presentation is
created, the user can create an updated cover slide or a closing slide."**

Cosmetic, with a change of what the key does. Today (`templates/editor/screen.js`, the strip's foot `E.stripF`, `ed-de-back-cover`, `ed-de-back-closing`,
`endDo("back")`): a key stands only after the cover or the closing was deleted, reads "Put the cover back" / "Put the closing back", and brings back
"this presentation's own, as it was when it was deleted".

**The owner's choices** (asked as selectable prompts, each with what speaks for and against it):
- What it brings: chosen **"The theme's page, as now"**: always the cover or the closing of the theme the presentation wears, as the theme
  stands today ("Against: changes you made to the deleted one are not brought back (Undo still does that right after deleting)").
- When the presentation still has a cover or a closing: chosen **"Add as a slide beside it"**: the theme's page comes in as an ordinary slide
  beside the one there (the cover after the present cover, the closing before the present closing); the person deletes the one not wanted;
  nothing is replaced. (Not taken: "Replace it, with Undo", the recommendation; "Show only when deleted".)
- When: **"Start building"**.

**What will be visible**: at the strip's foot four keys of one height, each on one line: New slide, Add section, Add cover slide, Add closing
slide; the last two always there. With no cover (deleted), Add cover slide puts the theme's cover in the cover's place; with one there, as a
slide beside it. "Put the cover back" and "Put the closing back" and their words leave (three languages).

Where: `templates/editor/screen.js` (the strip's foot, `endDo`), `templates/shell/decks.js` or where a deck's ends are kept (`off`), `templates/shell/languages.js`,
`templates/shell.css` (the key's height), Help and the walk's block of a deleted cover. Left to the builder and said in its report: how a theme's cover
drawn as an ordinary slide is kept (a copy at that moment, so a later change of the theme does not move it), and what the show's first page is
when two covers stand.

## Observation 520: the home's kinds in one order: Data sources, Dashboards, Presentations (23 December 2026, said to section 17's coordinator)

The owner, with a picture of the home on the published link (a computer, his green Brand colour): **"A small fix: reorder the sequence in both rail and the list. First comes Data sources, then comes Dashboards, then comes
Presentations."**

What the red marks show: in the home's row the rail's three kinds (Dashboards, Presentations, Data sources; "All" stands outside the box), and in New's open menu its lines New dashboard, New presentation, Create with Madav
(New data source stands under them).

Read so: the rail reads All, Data sources, Dashboards, Presentations; New's menu New data source, New dashboard, New presentation, then Create with Madav. The phone's and the tablet's tab bar follows the same order. The New
screen's own rail stays as he ordered it in observation 486. Released with his words ("a small fix"): built with HO1.

## Observation 521: the logo in the band turns white (23 December 2026, said to section 17's coordinator)

The owner, with a picture of the home on the published link (his green theme; a red box round the band's left end, his logo "Brenvo" with the bicycle, all white on the dark green band; the mark at the right end stands in its own
colours): **"Why is the logo getting changed to white? This is a bug."**

The cause, read in the code: a logo that comes from the design theme or the company (Basics) is drawn all white on a dark band, by a rule as old as the first band; a logo put on the band by hand, and the house's own, keep their
colours. He had asked the same on 9 December of a blue logo; it was mended then for the house's logo alone. **What will be visible**: a logo keeps its own colours, everywhere. Released (a bug): step FX28.

## Observation 493: adding a chart: two ways in one window, Add an existing chart or Create a chart, the same on a slide and on a dashboard (23 December 2026, the capture session)

The owner ("Next one is very important. I want you to ask me if it is not clear to you."), with two pictures from his dashboard Sales on the
editing screen: the window "Add a chart" (a row of dashboards as keys with counts, "+ Bring figures", a row "One of its columns", then a card
"A new chart" among the dashboard's tiles) and the window "A new chart" it leads to (Figures from, Title, the gallery of forms, the chart, and at
the right the cards What it counts, Grouped by, Filters of its own): **"Next one is about adding a chart. The user journey is confusing. When a
user wants to add a chart, the pop-up screen that you have (be it in slides, be it in presentation, be it in dashboard) - following is the user
journey, the same way we created and discussed previously for adding a new dashboard or slides. User journey will be the following: User will
have two options to add or create a chart: 1. Add a chart, meaning adding a chart from an existing dashboard, where you will show the available
dashboards at the top and those dashboard tiles for the user to pick and choose. 2. Create a chart. User clicks on that, and you will show all
chart types, as shown in the second screen, and the data source using which the user wants to create the chart. The right panel will show all
the settings for the user to select. These are the two ways a user will add a chart: add an existing chart or create a chart from scratch. Is
that clear? I want a mock of this one. If you see in the second"** (the message ends there; asked, he chose **"Nothing more, go on"**).

Cosmetic, a change of the journey. **What will be visible**: Chart on the bar at the foot opens one window with two large ways at its top, as the
New screen has them (observation 486): **Add an existing chart** (a row with every dashboard; under it the chosen dashboard's tiles as they look
today, to pick) and **Create a chart** (Figures from, the title, every form of chart, the chart as it will look, and at the right the panel's
cards of settings). Nothing opens a second window; the card "A new chart" hidden among the tiles goes. The same window on a dashboard and on a
slide of a presentation.

**The owner's choices** (asked as selectable prompts, each with what speaks for and against it):
- The row "One of its columns" (one click makes a chart of a column): chosen **"Remove the row"** ("Against: removes a built shortcut; more
  clicks for a common chart"): such a chart is made in Create a chart with "Grouped by".
- "+ Bring figures" at the end of the dashboards' row: chosen **"In Create a chart's source list"**: the list Figures from ends with "New data
  source"; the dashboards' row holds dashboards only.

Where: the window "Add a chart" and "A new chart" (`templates/views/lib/widgets/` with `optrows.js`, the gallery `PORTAL.headDraw.forms`; the editing
screen's `dash().insert` and a slide's Chart, `templates/editor/**`), `PORTAL.chooser`, `PORTAL.bringin`, Help and the walk's blocks EN7 and of adding a chart.

**The mock** (private to the owner, clickable): https://claude.ai/artifact/RBwZSwPNq11V2L6mSh6BJi, the artboard "Add a chart" (the same canvas as
the New screen's mock); its source `docs/briefs/mocks/add-chart.dc.html`. A mock only: the app is not changed. Not built (the word to build is asked
once the owner has seen the mock).

**493, the owner on the mock (23 December 2026)**, with a picture of the mock's "Create a chart" (a red box round the chart, drawn before he had
chosen anything): **"When creating a chart, where is the option to select the data source? It is preselecting an existing data source."**
(Before that he had been shown the earlier mock by the link and asked why; the chart's mock now stands first on the canvas.)
So: in Create a chart **the data source is the first step, chosen by the person, never set beforehand**: every data source as a card (and "New
data source" last); until one is picked the forms, the chart and the settings do not show, and a line says so. The small list "Figures from"
set to the dashboard's own source, as today's window "A new chart" has it, is not enough. The mock is corrected (the same link): 1. Pick the
data source, 2. The form of the chart (with the title), 3. The settings.

**493, the owner on the corrected mock (23 December 2026)**: **"No, I don't want to have an option to create data source. Charts have to be created
either from existing types or through an existing data source. Do not change anything in this screen from how it is today, except by giving an
option to choose a data source. The right panel, the functionalities, the options, everything still remains for the user to decide. The user
comes in, wants to create a chart, decides to pick a data source, and selects the forms of the chart. Then, on the right panel, the user can
change the parameters and create a chart. Is this right ergonomically for the user? I'm just asking for your feedback."**
So, and it replaces his earlier answer on "+ Bring figures" ("In Create a chart's source list"): **no way to make or bring a data source
stands in this window**; a chart is added from an existing chart or made from an existing data source. **Create a chart is today's window "A new
chart" as it is** (the title, the gallery of forms, the chart, the right panel with every card and option), with one change: the data source is
chosen by the person as the first step. "+ Bring figures" leaves the window (bringing data in stays on the home: New, Data source). The mock's
card "New data source" is taken out.

**493, the owner once more (23 December 2026)**: **"move the title before "Pick the data source." As I said, this screen: don't change the look and
feel. This screen, the only screen you're adding, is picking the data source should we make the data source a dropdown rather than tiles?
Because when the list of data sources increases, it may be difficult to work on the screen. What do you think?"**
Answered: yes, a list that opens (a dropdown) is right here: one line however many data sources there are, and it is what today's window already
has ("Figures from"). So Create a chart is today's window "A new chart" with its look and feel untouched, and these three changes only: the
Title stands first; the list of data sources stands under it, named "Data source", **with nothing chosen** ("Choose a data source"; today it is
set to the dashboard's own); the forms, the chart and the right panel show once one is chosen. The mock's cards of data sources are replaced by
the list (the same link). The two suggestions made to him (the dashboard's own source first in the list, marked; the list with a search when
long) are not his words and are not part of the observation unless he says so.

**493, accepted and released (23 December 2026)**: the owner on the mock as it stands (the title first, the data source a list with nothing
chosen): **"This is good. This screen should be a single source engine for selecting or adding a tile beat in a presentation or dashboard."**
("beat" is read as "be it"), then **"Complete."** Asked as selectable prompts:
- What goes through this one window: chosen **"Charts and figures"**: every chart, figure and table of figures, from a dashboard or from a data
  source, by one code on slides and on dashboards; no second window for it anywhere. Text, shapes, pictures, blocks and steps keep their own buttons.
- When: **"Start building"**.
What is built, in short: Chart opens one window with two ways at its top. **Add an existing chart**: a row of every dashboard, the chosen one's
tiles as they look today, picked one or several. **Create a chart**: today's window "A new chart" with its look, its right panel and every option
untouched; the Title first, then "Data source" as a list with nothing chosen, then the forms, the chart and the panel once one is chosen. Out of
the window: the row "One of its columns", the card "A new chart" among the tiles, "+ Bring figures" and any way to make a data source. The mock:
https://claude.ai/artifact/RBwZSwPNq11V2L6mSh6BJi#play-Chart, `docs/briefs/mocks/add-chart.dc.html`.

## Observation 494: the card of slide layouts, a mock shown to the owner (23 December 2026, the capture session)

Asked for by section 17's coordinator for the owner: he released the deep dive's ten steps ("Build the ten steps", `docs/briefs/dive/steps.md`) and
wants a mock first for the new screens. Step 4, "Layouts to choose from" (rows P12, P13, P24, P3, P26 of `docs/briefs/dive/presentations.md`): New
slide opens about eight layouts drawn in the theme, Blank among them; the same card on a slide that has content changes its layout and keeps
its content.

**The mock** (private to the owner, clickable): https://claude.ai/artifact/RBwZSwPNq11V2L6mSh6BJi#play-Layouts, the artboard "Slide layouts" of the
canvas of his other mocks; its source `docs/briefs/mocks/slide-layouts.dc.html`. It shows: eight layouts (Title and text, Two columns, Title and
chart, Chart and text, Three figures, Picture and text, Section title, Blank), each a small drawing in the theme; the chosen one large at the
right; a switch between "New slide" (empty boxes that say what goes in them) and "Change this slide" (the slide's title, text and chart moved into
the layout, and a line that says what was kept); Add the slide or Change the layout. What the mock had to decide: which eight; what happens to
content that has no box in the new layout (said in words: it stays on the slide where it was). The owner's words on it are written under this
observation as they come. Not built.

**494, the owner on seeing it (23 December 2026)**: **"Who requested this change? I don't remember requesting new slide creation with the template
options. Did I?"** (The three questions put to him on the mock and on the presenter view were not answered.) Checked in the record: he did not
ask for it in his own words. It is a proposal of the deep dive's review (row P12, "missing"), put into step 4 of ten; he was told of the steps
in short, the card of slide layouts named among four new screens, and said "Build the ten steps" (~23:22 UTC, `docs/briefs/dive/steps.md`). So
step 4 is **on hold**: nothing of it is built until he says whether he wants it.

**494, kept (23 December 2026)**: told where it came from, with the recommendation to drop it or leave it for later, and asked "Do you want the
card of slide layouts when adding a new slide?", the owner: **"Keep slide layouts"**. So the hold is off: the card is built as the mock he has seen
shows it, inside step 4 he released. He named no change to the eight layouts. Not answered by him, taken as recommended and told to him: what
has no box in the new layout stays on the slide where it was, and a line says so. Only the card was put to him: the other rows of step 4 (ready
designs with sample slides, colour sets, ready dashboards by subject) were neither shown nor asked here.

## Observation 495: the presenter view, a mock shown to the owner (23 December 2026, the capture session)

From step 9 of the deep dive's ten steps (rows P78, P79, P80, P86), not from his own list; told what it is and asked whether he wants it, the owner
chose **"Yes, show me a mock"** ("it is built only after your word"). Today a "Presenter window" exists (`#pz-presenter`, `templates/present/show.js`):
the notes, the count, the clock and the next slide's name, with no picture of a slide.

**The mock** (private to the owner, clickable): https://claude.ai/artifact/RBwZSwPNq11V2L6mSh6BJi#play-Presenter, the artboard "Presenter view"; its
source `docs/briefs/mocks/presenter-view.dc.html`. It shows: this slide large, the next one small with its name, the notes with A- and A+, a clock
with pause and start again, Back and Next, small slides to jump to, and "Blank the screen" with a line that says what the audience sees. Its
notes are samples written for the mock. His words on it are written here as they come. Not built.

**495, released (23 December 2026)**: asked "Shall the presenter view be built as the mock shows it?", the owner: **"Build presenter view"**. Built as
the mock shows it, in place of today's "Presenter window"; what that window does today stays (a step's note, the count, the clock). Which keys
blank the screen was not asked: B, the comma and the full stop have meanings in the show already, so the button is what is released.

## Observation 496: folders on every list of the home, each list showing only its own folders (24 December 2026, the capture session)

The owner: **"Folder option is required in all pages: in dashboards, in presentation, and in data source. It is available in the main page. Make
sure it is available in all pages. Perform this as a quick bug fix."**

**Looked at in the app** (main `68aa9e7`, 1440 wide): the row "New folder" stands under All, Dashboards and Presentations; under Data sources it is
hidden. The cause: `drawData`'s list was built without folders on purpose (`templates/views/home.js`: "a data source is filed in no folder and
pinned nowhere (step DA3b1)", `cards.hidden = true`, and choosing the kind clears `DV.folder`; `.claude/rules/data-page.md` says the same).

Told so, and asked whether Data sources should share the one set of folders (recommended) or have its own, he answered in his own words: **"Only shows
data source-related folders in data soruce page. The presentation page shows only presentation-related folders. Same for dashboards."**

So, and it replaces the rule of DA3b1 that a source is filed in no folder:
- **Data sources gets folders**: New folder, a tile dragged onto a folder's card, Move to a folder in its three dots, open, rename, colour, delete with Undo.
- **Each list shows only its own folders**: under Data sources those of data sources, under Presentations those of presentations, under
  Dashboards those of dashboards. Today the same row stands under all three.

Read so, not said by him: a folder made under a list belongs to it from the start, so it shows there while still empty; a folder that already
holds both presentations and dashboards shows under both, each time with its own kind inside, and nothing is moved or lost; All shows the
folders of what All lists (presentations and dashboards; it lists no data sources); a folder inside another follows the same rule.

Where: `templates/views/home.js` (`paintCards`, `drawData`, `docs-kind`, `openFolder`), `templates/workspace.js` (`sections`: what a folder keeps, `file`),
`PORTAL.sources.menu` in `templates/sources.js` (the data build's), `tools/check-workspace.mjs`, the walk's blocks of folders and DA3b1, the rules of
`workspace.md` and `data-page.md`. **Released**: "Perform this as a quick bug fix."

## Observation 522: data sources under All on the home (24 December 2026, ~07:22 UTC, said to section 17's coordinator)

The owner, with a picture of his home on the link, All marked in red: **"When all is selected, why are data sources not shown?"**

**Looked at in the code** (`templates/views/home.js`, `draw`): no fault and no filter; it is his own choice of 20 December ("Only under Data Factory", plan step DA3b1). Told so and asked; chosen: **"Show them in All"**.

So, and it replaces that choice for All alone: under All the data sources stand after the dashboards and presentations, under their own heading, with the tiles and the three dots they have under Data sources; the search under All finds them, and the
count says them; All shows a data source's folders too, and a folder opened there shows every kind it holds. Dashboards and Presentations stay as they are; the pinned row and Recently opened are not touched.
Where: `draw`, `srcGroups` and `drawData` of `templates/views/home.js`, `PORTAL.homeplan.folders`, the walk's blocks DA3b1, HO1 and HO2, `.claude/rules/workspace.md` and `data-page.md`.
**When**: a small step after section 17's six running ones (he starts no new session before they are finished), so by the data build's coordinator, probably in the new account.

## Observation 523: a new coordinator starts only when the handover is done (25 December 2026, 02:37 to 03:04 UTC, said to the eighth and the ninth coordinator)

The owner, to the eighth: **"Why did you miss reading the skill? How do I make sure this is not repeating with the next coordinate?"** Asked whether a handover lock should be built: **"Yes"**. Then: "build the handover log as an immediate priority, and I want an update." To the ninth, 02:58 UTC: **"Merge the handover lock (HL1) once its review and full tests pass. Then take main into your own branch, so the lock also works for your own handover. Tell me when both are done."**

03:04 UTC: **"Before HL1 merges, add four things. The template `madavai/madav-project-template` has working examples in `tools/handover-lock.mjs` and `tools/one-step.mjs`. 1. Don't guess a coordinator from its wording. Every new session must state its role, or it can't start. 2. Add the template's arrival check, which lists open pull requests missing from the status page. 3. One worker session, one task: refuse its commits after its task is merged or on another branch. Fit this to our branch names, and don't stop workers already running. 4. If I write to an old coordinator, it passes my words to the current one and changes nothing. After the merge, take `main` into your own branch and test that the lock works for you. Then tell me."**

On the list: **W1**. Brief: `docs/briefs/HL1.md`.

## Observation 524: the one list, numbered, readable, approved once a round (25 December 2026, 03:15 UTC, said to the ninth coordinator)

The owner: **"Keep `tests/points.json` as the one list of my requirements. Never start a second one. Don't stop any running worker for this. After the handover lock is merged, add these: 1. When I ask for something, look for a similar point first, then always answer me with its number, new or changed. 2. No worker starts without a point number, and that point must say what good looks like. About 40 unfinished points don't say it yet. Write those before they are built. 3. Make one page in plain words from the list, by script, that I can read on GitHub: what is waiting, being built, done and approved. 4. Ask for my approval once per round, with one list, not after every point. The template `madavai/madav-project-template` has a working example in `tools/cards.mjs`. Tell me when it is merged."**

On the list: **W2, W3, W4, W5** (looked for first: nothing like them stood there). Counted: exactly 40 unfinished points say nothing of what good looks like. Brief: `docs/briefs/LS1.md`; it starts when HL1 is merged.

## Observation 525: the charts to choose from drawn larger, nothing behind them (25 December 2026, about 04:41 UTC, said to the ninth coordinator after CP1a's merge)

The owner: **"This looks great. I just want one small change: in the right panel, when showing different types of charts, remove the background tile and show those charts a little bigger, like it was shown before. Keep it inside the big tile line now. Can I do a mock?"** and **"Can you do a mock of it?"** His picture marks the gallery of the card Chart in a chart's right panel: three rows of tiles (Big figure, Pivot table, Gauge, Figure and trend, Bullet, Scorecard, Forecast to year end, Figures in a row, Every line, and the greyed Columns, Bars, Line), each drawing on a small tinted square.

On the list: **C55**, new (looked for first: C1 is the panel itself, nothing said how large the drawings are). The mock, made from the app itself: `docs/briefs/mocks/chart-tiles.png`: today, A (a little bigger, the tiles as they are), B (bigger, the tiles 12 px taller). Asked which: **"A: a little bigger"**. Brief: `docs/briefs/CT1.md`.

## Observation 526: the repository's name, its folders and TypeScript, after every planned point (25 December 2026, 04:57 and 05:00 UTC, said to the ninth coordinator)

The owner: **"at some safe point, I want to rename this repo structure and revisit the discussion on moving everything to TypeScript. We have been using a lot of Python today. Again, this is just a side discussion. I don't want it to be confusing with our bit."**

**Said to him**: the app is JavaScript already (`templates/`, about 101,000 lines); Python is the build scripts (`engine/`, about 6,400) and part of the tests (`tests/`, about 16,000). The name was decided on 13 December (MadavStudio, step RS8). Recommended: at one safe point, with no builder running, the name and the folders at once; then TypeScript one area at a time, the rules for figures, files and formulas first, the app the same after each; the Python last; never everything at once. Before it: observation 108 ("Not yet"; rules first) and 20 December ("Carry on as today").

**The owner's word**: **"Now let's finish everything that is planned to be completed as part of that 700+ points, and then we will revisit this topic."** So: parked; not on the list, not built, not raised again before every planned point is finished.

## Observation 527: while the owner is away (25 December 2026, about 07:04 UTC, said to the tenth coordinator)

The owner: **"I will be away. I want you to manage these steps very clearly. \* Manage your handoff well. \* When you hit 70%, don't push too much. \* Follow agents.mt guidelines for every step. \* Hand off to the new coordinator, and make sure all current sessions report to the new coordinator. \* Inform them it is your responsibility to do this before handoff. \* Put an instruction: if I don't respond longer for any of the points, go ahead with your recommendation. \* Until I come back and ping you, continue to make a decision based on your recommended option. Any questions?"**

**What follows**: section 0 of `docs/handoff.md`, its four rules, in force for every coordinator until he writes again. It changes how the work is done, not what is built, so no point of the list is new. By it the other right panels go ahead in the form of the text's panel (PN-2), and with Pivot table chosen the panel shows the larger gallery (**C56**, new; looked for first: C55 is the gallery itself).

## Observation 528: the reviewer answers a join in three lines, the status page is short (25 December 2026, about 07:15 UTC, said to the eleventh coordinator)

The owner: **"Close the leak that filled the tenth in 38 minutes. From now on, when a step takes in the newest main, its reviewer compares the change before and after and answers you in three lines: does it hold, what differs, what to watch. You read that answer, not the full change or a transcript. Correct the merge rule on the status page to say so. Put the HF8 check and the two failing checks from HF6's review on the list, if they are not there yet. At your next clean point, shorten the status page to 150 short lines and move the rest to history. I am still away: keep deciding by your recommendation."**

On the list: **W6**, new (the way of working); **F543**, new (HF8's check); **F544**, new (the two failing checks of HF6's review). Looked for first: nothing like them stood there. The merge rule: `docs/handoff.md`, section 6, and `docs/briefs/REVIEW.md`. The page as it stood: `docs/history/status-page-2026-12-25.md`.

## Observation 529: no handover until the owner says so (25 December 2026, about 07:28 UTC, said to the eleventh coordinator)

The owner: **"Until I come back and request, you will continue as coordinator. Do not perform the handoff to the next coordinator until I tell you. When you compact yourself at 80%, make sure to follow the agent start MD guidelines and update your status, everything, which is clearly defined. Any questions?"**

Sent again a few minutes later, with "the agent.MD guidelines": `AGENTS.md` is meant.

**What follows**: the eleventh coordinator stays on. For it, this wins over the handover at 70% (`AGENTS.md`, "Coordinator"; observation 527), which stands unchanged for everyone else, since it was said of this session. The status page is whole on `main` before 80% of the context; after the compaction the steps of `.claude/after-compact.md` come before anything else. On the list: **W6**, changed.

## Observation 530: the handover, on the owner's word (25 December 2026, about 14:18 UTC, said to the eleventh coordinator)

The owner: **"And hand off to the new coordinator at a clean state."**

**What follows**: the word observation 529 waited for. The eleventh starts no new step (HF11's brief is ready, its session is not started), brings the page, the list, the plan and the tracker onto `main`, starts the twelfth, tells every running session and stops. It says nothing on the points marked "To review", so the rules of observation 527 stay in force. The way of working stands on the list as **W6**; nothing new is asked, so no point is new or changed.

## Observation 531: the merge of FM1 (25 December 2026, about 15:41 UTC, said to the twelfth coordinator)

Asked, since the app's auto mode had refused the merge: "Do you want me to merge FM1 into `main` and update your Studio link?" The owner: **"Yes"**

**What follows**: FM1 (#1289, a4debdcf) is on `main` as e39d2319 and on the Studio link. The yes is for that one merge and that update of the link; nothing else was said, so observations 527 and 528 stand as they are. The way of working is **W6**; no point is new or changed.

## Observation 532: on with the remaining steps (25 December 2026, about 15:52 UTC, said to the twelfth coordinator)

Asked first, about the points that are added: "I see that new points are getting added, so is that when you see an observation, you add to the points?" Answered: yes, faults alone, by the rule of 24 December (`docs/briefs/dive/done.md`, point 10), never a new feature. Then the owner: **"Okay, continue with the remaining steps"**

**What follows**: the build goes on step after step as `AGENTS.md` has it, merges of steps that have passed their review included, by the order of `docs/handoff.md`, section 0. TX1 (F185 and F186, asked for first by the owner) and CH1 (the unsteady tests) start beside the running ones. The way of working is **W6**; no point is new or changed. Said again at about 17:23 UTC: **"continue with the remaining steps"**.

## Observation 533: more worker sessions, where it can be managed (25 December 2026, about 15:56 UTC, said to the twelfth coordinator)

The owner asked "What is next in line and not yet started?", then: **"Also, feel free to start more worker sessions if you need, as long as there is no major risk or you can manage the parallel worker sessions."**

**What follows**: as `CLAUDE.md` has it since 24 December ("no limits on how many sessions you can start"), with the measure the owner gives: no major risk, and what can be managed. SW1 (the show) and FN3 (the missing functions) start beside TX1 and CH1, since their files stay clear of the five steps in review. No further ones until some of these are merged: every merge makes each open step join once more. The way of working is **W6**; no point is new or changed.

## Observation 534: each step is merged once its review passes (25 December 2026, about 15:58 UTC, said to the twelfth coordinator)

After the app's auto mode had refused the merge of FM1 (observation 531), the owner: **"merge each step once its review passes"**

**What follows**: the owner's standing yes to every merge of a step whose reviewer has said that it passes, and that its join holds; the Studio link is brought up to date with it, as before. No merge is asked for one by one any more. What stood before a merge stands: the reviewer's word on the joined head, and for a wrong figure or lost work the whole suite on that head (observation 528). It is not a yes to anything else of section 0 of `docs/handoff.md` (`CLAUDE.md`, `AGENTS.md`, a size limit, something built taken away). The way of working is **W6**; no point is new or changed.

## Observation 535: a session on the architecture, on the model the owner names (25 December 2026, about 17:16 UTC, said to the twelfth coordinator)

The owner: **"I want to understand the architecture of this DTC kit repo: how it has been built, where it is a common concept about a single engine, and where it deviates. Before I build more capabilities, can you create a session with Fable AI as a model for me to work with?"**

**What follows**: a session of its own, which works with the owner directly and builds nothing (the role of the capture session): how the app is built, where one engine holds, where it deviates and what that costs, what to put right before more is added. What the owner decides there comes to the coordinator word for word and gets its number here. The model is the owner's choice for this one session; every other new session stays as `docs/handoff.md`, section 3, has it. The running steps go on. No point of the list is new or changed; what the session finds gets its own.

## Observation 536: how the build goes faster (25 December 2026, about 17:50 to 17:57 UTC, said to the twelfth coordinator)

The owner: **"Are there any other options to expedite the build and progress? I see it's very slow."** Asked with four options, each with what speaks for and against it; chosen: **"Merge ready steps together (Recommended), Small finds don't hold a merge (Recommended), Rare faults wait until the end (Recommended)"**; not chosen: the full tests on GitHub's machines. Then: **"Are we doing a full test for every fix?"** Answered: not for every fix, but for each step, and again each time it comes back; recommended: one full run for each group. The owner: **"Yes, put them in place with one full run per group"**, and: **"This is applicable for all worker sessions and coordinator process ahead. Don't limit this to your responsibilities only."**

**What follows**, for every session from now on, so in `AGENTS.md` too ("Everyone", "Coordinator", "Reviewer"):
1. Steps that have passed are joined and merged as one group, by a session of its own: `docs/briefs/JOIN.md`. A mend of lost work that is ready first goes in alone.
2. One full run (the whole unit suite, every finished point) on the joined group, never for one fix or one step. It takes the place of the checker's run after every third merge.
3. A review sends a step back only for a wrong figure, lost work, or something that worked before and is broken now. Everything smaller gets its number on the list; a point that works in part stays open, and the merge's message says so.
4. The rare faults that lose no work and say no wrong figure (59 of them) are a round of their own near the end of the plan. The others that are rare stay in front.

In: `AGENTS.md`, `docs/briefs/JOIN.md`, `REVIEW.md`, `TEN.md`, `docs/briefs/dive/done.md` (point 13), the skill `check-step`, `docs/reference/working.md`, `docs/handoff.md` (section 6), the plan. The way of working is **W6**, changed.

## Observation 537: the architecture is for discussion, nothing is built from it (25 December 2026, about 18:20 UTC, said to the twelfth coordinator)

The owner: **"I need to deep dive more with the architecture session. Ignore that session for now. Once I have a final decision, the architecture document will come back to you, but we will not build anything. That is more for discussion and brainstorming for the future."**

**What follows**: the coordinator leaves the architecture session alone: no messages to it, no mention of its open questions. The owner brings the document when it is decided. It is then kept as a paper for later: no step, no brief and no point of the list comes out of it, until the owner says in so many words that it is to be built. The running steps go on as they are. No point is new or changed.

## Observation 538: the handover to the thirteenth coordinator, now (25 December 2026, about 19:11 UTC, said to the twelfth coordinator)

The owner: **"Okay, now I want you to hand over to the new coordinator from now, as per the rules mentioned in agent start MD. I see you have compacted, but there was no handover done."**

**What follows**: the twelfth hands over at once, as `AGENTS.md` and the skill `handoff` say. The owner is right: `AGENTS.md` asks for the handover at 70% of the context, and the twelfth went past it until the app compacted it. So the status page now says, at the top, that the coordinator looks at its context at every merge and hands over before the app compacts. The way of working is **W6**; no point is new or changed.

## Observation 539: the coordinator merges by itself, it has the ownership (25 December 2026, about 20:30 UTC, said to the thirteenth coordinator)

Asked for a yes to group 1, because the app's auto mode had refused the merge, the owner chose **"Merge group 1"**, and wrote: **"Why are you asking for my permission for March? As a coordinator, when you feel it is an appropriate time to march, you need to march. You have the ownership."** ("March" is how the dictation heard "merge".)

**What follows**: when to merge is the coordinator's own decision, as `AGENTS.md` ("Merges once the review has passed, without waiting for the owner") and observation 534 have it already; no question about a merge is put to him any more. What stands before a merge stands: the reviewers' word and the group's one full run. If the app refuses a merge all the same, the coordinator says so in one line, with what would let it through, and works on; it never does the refused thing another way. It is not a yes to what section 0 of `docs/handoff.md` keeps for his own word (`CLAUDE.md`, `AGENTS.md`, a size limit, something built taken away). The way of working is **W6**; no point is new or changed.

## Observation 540: it does not feel fast (26 December 2026, about 01:03 UTC, said to the thirteenth coordinator)

The owner: **"Why do I feel nothing is progressing fast."**

What the numbers say: from 25 December 12:00 UTC to 26 December 01:00 UTC 112 points were finished (453 to 565) and 126 new faults were found (F567 to F693), so what is left went from 464 to 478. Most of what was merged were mends. Three steps of group 3 were ready for review between 18:24 and 19:14 UTC and were not on his link at 01:03 UTC. Only three steps were being built, though he set no limit.

**What follows** (the coordinator's proposal; the owner, about 01:12 UTC: **"Go ahead with your recommendation."**): larger steps he can see are built beside the mends, no longer after them: CP1b (days, values and order of a chart), FL2 (sort and filter the sheet), PC1 (paste, choose several, right click), each where its files do not meet a running step.

## Observation 541: compacted, and not handed over (26 December 2026, about 01:05 UTC, said to the thirteenth coordinator)

The owner: **"I see you compacted and did not hand off. Why?"**

What happened: the app compacted the thirteenth by itself at 01:00 UTC, at 785,000 tokens. It stands at depth 7 of 8 and could start no coordinator that can start workers. The papers were on `main` and the line to paste was given to him at 22:53 UTC, at about 65%, but at the end of a long message about a merge; it was not said again on its own at 70%, and the work went on.

**What follows**: a coordinator that needs the owner to start the next one says so in a message of its own, with nothing else in it, at 60% and again at 70%, and from 70% starts no new step. After a compaction its first words say that it was compacted.

## Observation 542: only a few sessions, and the approach the thirteenth agreed (26 December 2026, about 01:58 to 02:05 UTC, said to the fourteenth coordinator)

The owner: **"Working. Why are there only a few sessions? Any reason? Read agents.md before starting."** Then: **"are you the coordinator."** And: **"Approach to build was changed by coordinator 13. Do you have all the details about it?"**

Answered: seven steps were being built. The thirteenth started four of them at 01:17 UTC; the fourteenth, in charge since 01:19 UTC, had started none, though `AGENTS.md` says as many as the files allow, and it looked for free files only when he asked. The approach is that of observations 536 and 540 ("Go ahead with your recommendation."): larger steps he can see beside the mends, wrong figures and lost work first, ready steps merged together after one full run. His talk with the thirteenth from 01:03 UTC on was read again beside the papers: they say the same.

**What follows**: six more steps start at once, each where no running step holds its files: RD1, VF2, FL3, SW2, OP1c, BK1. LN1 (the words in French and Spanish) has its brief and waits, since it needs lines in files that others hold; FL2 (sort and filter the sheet) and OUT (download and print a data source) wait for FN2 and DY1. From now on the coordinator looks for free files at every merge and at every check-in, without being asked. The way of working is **W6**; no point is new or changed.

## Observation 543: in parallel what can be, at most 15 sessions (26 December 2026, about 02:13 to 02:15 UTC, said to the fourteenth coordinator)

The owner: **"If you are able to do parallel things in parallel, do it. There's no limit to how many work and review sessions you can start, as long as there's no risk."** Then, a minute later: **"max15"**

**What follows**: the later word wins: at most 15 sessions at once, workers and reviewers counted together (so read by the coordinator; the coordinator itself and his own architecture session are not counted). Fifteen run since 02:15 UTC. As the number is full, the order of who gets a free place is: a reviewer for a step that is ready, then a group's joining, then a new step. A reviewer starts while its step is still in its last checks, so that its own cases are ready when the head is. The way of working is **W6**; no point is new or changed.

## Observation 544: sessions close and more are added; are the faults real? (26 December 2026, about 04:39 UTC, said to the fifteenth coordinator)

The owner: **"Why do I feel that every time a few sessions are closed, more sessions are added? I think agents are hallucinating and just adding to the list. I want to validate. Can you list for me what the last 10 points added were and what the last 10 points closed were?"**

What the list's own history says: from 25 December 08:18 UTC to 26 December 04:39 UTC 142 points were finished (441 to 583) and 207 added; since the fifteenth took over at 03:33 UTC 39 were added (F719 to F757) and none closed, as group 4 was still in its full run. Of the 39, 31 were found by a reviewer who did not build the step, 8 were only named by a builder; the coordinator wrote them down from the reports and pressed none itself.

**What follows**: the checker already running presses the 39 on the app of `main`, each with a picture, before anything else; what cannot be shown is put before him to be taken off. Rare faults wait until the end (observation 536), so OP1d is cut to F719 and F720.

## Observation 545: no new points; finish what is not rare (26 December 2026, about 04:44 UTC, said to the fifteenth coordinator)

The owner: **"Here is what I want you to do: do not add any more new points. Finish everything that is not rare, so do not increase the list. I want a clear plan on how we are going to complete the existing list. Do not add any more to the list. Is that clear?"**

**What follows**: from F757 on nothing is added to `tests/points.json` by anyone, until he says otherwise; this stands over point 10 of `docs/briefs/dive/done.md` and over "a smaller find gets its number on the list" in the status page. A step's own faults are mended in that step before it merges, or it does not merge. What a session meets outside its step and that is a wrong figure or lost work in his app is told to the coordinator, who tells him in the chat and adds nothing without his yes; anything smaller is left alone. Rare points are not built, unless they are wrong figures or lost work already in a running step. Reviewers write no "for the list" any more.

## Observation 546: the typed figure that lands on the next thing (26 December 2026, about 04:51 UTC, said to the fifteenth coordinator)

Asked whether a fault two sessions had seen in the app of today should be mended (a figure typed in the right panel for one text box of a slide lands on the next box pressed, unsaid), the owner: **"Mend typed figures now"**

**What follows**: it is mended inside PN2d (#1332), which holds the panel; no point is added (observation 545).

## Observation 547: finish the sessions that run, start none (26 December 2026, about 04:55 UTC, said to the fifteenth coordinator)

The owner: **"I want you to finish all current workersessions. Do not start any new session."**

**What follows**: no session is created until he says otherwise: no builder, no reviewer, no checker. The steps of round 1 are brought to an end by the sessions there are; a step's own reviewer, asleep, is woken for its mended head; the next group is joined by the session that joined group 4. When they are done, rounds 2 (what the checker has not reached) and 3 wait for his word. A new coordinator is a new session too: at 70% of the context he is asked first.

## Observation 548: one new coordinator, nothing else (26 December 2026, about 04:56 UTC, said to the fifteenth coordinator)

Asked whether one new coordinator may take the fifteenth's place although no new session is to be started, the owner: **"Hand over to a new one"**

**What follows**: the sixteenth coordinator is started and the fifteenth closes; observation 547 holds for every other session.

## Observation 549: close the worker sessions, and wait (26 December 2026, about 05:05 UTC, said to the sixteenth coordinator)

The owner: **"You will act as coordinator until I say stop. Do not start any new worker sessions. Close all existing worker sessions and wait for my confirmation before starting any more."**

**What followed**: the coordinator read "close" as "stop now" and told all running sessions to stop and push; none was closed. The owner's next words (observation 550) put it right within two minutes, and every session was told to carry on; in ten of them the auto mode asks for the owner's own word first.

## Observation 550: what "closing the sessions" means (26 December 2026, about 05:04 UTC, said to the sixteenth coordinator)

The owner: **"When I say "closing the sessions," meaning: make sure sessions have completed the task and you have merged the PR, and then archive the session."** And: **"What I meant is: do not start new sessions until all of the current worker sessions are completed."**

**What follows**: a session is closed (archived for good) only when its task is complete and its pull request is merged. The sessions there are finish their steps; a sleeping one is woken when its own step needs it. No new session of any kind until all of them are done, and then only on his confirmation (observation 549). The sixteenth coordinates until he says stop.

**Confirmed by him (about 05:08 UTC)**, asked whether this is what he asked for: the sixteenth coordinates until he says stop; every current session finishes its own task; when a task is complete its work is merged and then the session is archived; no new session until all are done and he confirms; no more updates about other sessions ("Stop messaging updates from other sessions"). The owner: **"Yes, that is right"**

## Observation 551: finish everything with the sessions there are, and a summary at each merge (26 December 2026, about 05:09 UTC, said to the sixteenth coordinator)

The owner: **"I want you to work with the current sessions and make sure everything is completed, and do not initiate any new worker session. Once a session is merged, give me a summary of that session's accomplishment."**

**What follows**: the coordinator sends every session back to its task and sees each through to its merge. At each merge he gets one summary of what that session accomplished, in plain words, and nothing about the sessions between merges, save a decision that is his.

## Observation 552: an audit from outside, and four rules for how a worker builds, proposed and waiting for his yes (26 December 2026, from about 04:55 UTC, said to a direct session)

The owner, to a direct session that was no part of the build: **"I have given a few tasks to a few agents, and I see they are hallucinating in a loop. [...] I want you to investigate whether agents are really progressing or whether they are working. Also, I want you to validate these numbers."** With it the tracker's page, "Every point, and where it stands", and before it the example's dashboard Finance downloaded as a page.

**What the audit found** (read-only: the repository, GitHub, and the last 70 to 95 minutes of the transcripts of fourteen running sessions; nothing changed, no worker written to):
- **Nothing is invented.** The commits, the pull requests and the reviews named on the status page exist; all 91 pull requests under "On your link" are merged into `main`; the tracker's counts (583 done, 500 left, 55 left out) are those of the list, row by row.
- **The tracker's states were not those of that night**: 58 points of running steps stood as not started or next in line; 14 stood as being built and 15 as sent back and being mended, named by no open pull request; "In work now" still said "Running since 24 December"; the page said 02:35 UTC and held the list of 03:37.
- **Of the 583 done, 354 have a press that can be run again**, 5 are held by unit checks, and 224 rest on one hand check (155 faults, and the 69 that stood before the round).
- **One wrong sentence on the example**: Finance, "Revenue against budget, by quarter", says Dec is "1190% above the average of the 23 months before"; from the page's own rows it is 14.8%. `templates/notice.js`, `pick`: a member made from the month (a quarter, a year) has its other months counted as 0. Not on the list; told to the coordinator, nothing added (observation 545).
- **How the workers build**: within 90 minutes seven of ten changed what a check expects right after it had turned red (FL3, FL2, FM2, OUT, RD1, SW2, VF2; some with a reason, FL2 with none); "ready" or "comparing" was said before it was so (VF2, CP1b, HF13); a builder's own checks did not see its own wrong figures, its reviewer's did (RD1 back three times, SW2 and HF13 twice); HF13 spent about six tenths of its time waiting for suites, each new head owing the full run again; a step changed 35 to 82 files, and every open step the same shared ones; four sessions stood over 700,000 of 1,000,000 tokens, two compacted in the middle of a step.

Asked what to do with it, the owner: **"Tell coordinator 16"**. Done: the facts above, each with where to look, sent once to the sixteenth coordinator.

Then the owner: **"What is your observation? Is anything going wrong in the way worker sessions are building?"** Answered with the lines above and five rules that would mend it. Asked whether they should be written down for his yes, the owner: **"Write as observations"**

**The rules proposed, by the direct session. None is in force: each would change `AGENTS.md` ("Worker", "Coordinator"), which changes only on his yes, and each waits for it.**
1. **A worker never changes what a check that was there before expects.** Where it holds the check to be behind the app, it names the check in its pull request under a heading of its own, and the step's reviewer decides. A check the step itself adds is the step's own.
2. **A step is one to three points.** What is larger is cut into steps before a worker is started.
3. **No step starts from a branch that is not on `main`.**
4. **A session sent back with more than half of its context used is not sent on**: a fresh one takes the step, with the reviewer's findings as its brief. This is a new session, so it waits for observations 547 and 549 to be lifted too.

The fifth, rare faults kept off the plan, is not proposed: observations 536 and 545 decided it already.

**Chosen by him (about 05:24 UTC)**, told that rules 2 to 4 matter only when new steps or sessions are started again, and asked whether rule 1 should hold for the sessions running now, the owner: **"Yes to rule 1 now"**

**What follows**: rule 1 is in force from now, for every worker that runs and every later one. A worker does not change what a check that was there before its step expects; where it holds the check to be behind the app, it names the check in its pull request under a heading of its own and the step's reviewer decides; a check the step itself adds stays the step's own. The checks changed on the night of 26 December (in FL3, FL2, FM2, OUT, RD1, SW2 and VF2, as sent to the sixteenth coordinator) are named to their reviewers before those steps merge. Rules 2, 3 and 4 are not decided: they wait until he allows new sessions again. `AGENTS.md` is not changed by this; writing rule 1 into it is a step of its own.

**Chosen by him (about 05:28 UTC)**, after each of the three was said to him again in plain words, with what it would have spared that night, the owner: **"Yes to rules 2, 3 and 4"**

**What follows**: rules 2, 3 and 4 are in force too, for every step and every session started from now; this replaces "Rules 2, 3 and 4 are not decided" above. They change nothing for the sessions that run: those finish their steps as they were given (observations 550 and 551). A step is one to three points, and what is larger is cut before a worker is started. No step starts from a branch that is not on `main`. A session sent back with more than half of its context used is not sent on: a fresh one takes the step with the reviewer's findings as its brief; a fresh one is a new session, so this waits until he allows new sessions again (observations 547 and 549). `AGENTS.md` is not changed by this; writing the four into it is a step of its own.

**The press of every point, once, on `main` 4973abaf (the same direct session, ended 05:28 UTC)**: 365 of the 369 points that have a press work to their end; every finished one among them is right. The four red are D10, D11, D46 and D81, not finished yet and named as red on the status page.

On the list: nothing. Observation 545 holds ("do not add any more new points"), so no point was written for these; the four rules are in force by his words above.

## Observation 553: the wrong percentage under a chart by quarter waits (26 December 2026, about 05:15 UTC, said to the sixteenth coordinator)

His audit session found it: the example's Finance dashboard, "Revenue against budget, by quarter", says December is 1190% above the average, where the page's own rows give 14.8% (`templates/notice.js`, `pick`: months outside the quarter count as 0). Asked whether FM2 should mend it too, with no new point, the owner: **"Leave it for later"**

**What follows**: nobody mends it now and it gets no number (observation 545). It stands here and in `docs/history/audit-2026-12-26.md`, 1, to be put before him again when the current sessions are done.

## Observation 554: five points come off the list (26 December 2026, about 05:31 UTC, said to the sixteenth coordinator)

The checker pressed F719 to F757 on the app of `main` 7fd7137 (his question of observation 544): 26 real there, 9 only in a step not merged yet, 3 not so, 1 that could not be shown (`docs/history/check-f719-f757-2026-12-26.md`, on `claude/check-points-1`). F745, F749 and F750 are not so; F728 is no fault; F735 needs a web address changed by hand. Asked whether these five come off the list, the owner: **"Take the five off"**

**What follows**: the five stand as taken off (`out`), with his words. What FL3 and VF2 built for F735, F745 and F749 stays in.

## Observation 555: the number of sessions goes down (26 December 2026, about 05:36 UTC, said to the sixteenth coordinator)

He asked why a session called "Reviewer PC1a" was awake with no worker beside it (it reviews OUT; the five sessions whose names no longer fitted are renamed). Then the owner: **"I would like to see these sessions count going down, and make sure you're not adding anything here."**

**What follows**: 15 sessions of the build are awake at 05:36 UTC, and that number only falls. A sleeping reviewer is woken only in the place of a builder that has finished, never beside one; when a review passes, its place stays empty. A session's name always says what it does now.

## Observation 556: the three wrong figures are mended first, in new sessions (26 December 2026, after 15:58 UTC, said to the sixteenth coordinator)

Every session of before was finished, merged and archived (group 6, #1348, at 15:54 UTC). He was told of three wrong figures that stay: a file whose first row holds figures loses that row; merged cells count only once (North 100 for 600); the note under a chart by quarter says 1190% where 14.8% is right. He was told that it means three new sessions, plus a reviewer for each as it finishes. Asked "May I start new sessions for the three wrong figures?", the owner: **"Yes."**

**What follows**: FF1 (F537, F538), FF2 (D102) and FF3 (observation 553; it gets no number, observation 545; with F698, a wrong figure of the same line that is on the list and in the plan already: the guard at the start of a session asks for a point, and the place is opened once) start, each a session of its own with its brief in `docs/briefs/`, and a reviewer for each when it is ready. His yes covers these three and their reviewers, nothing beyond: before any other step he is asked again (observations 549 and 550). The full walk is proposed once at the end of this round.

## Observation 557: a new coordinator finishes what runs (26 December 2026, 16:16 UTC, said to the sixteenth coordinator)

FF1, FF2 and FF3 were running, each a few minutes old. The owner: **"Hand over to the new coordinator to complete the pending session."**

**What follows**: the seventeenth coordinator is started now, on his own word (observation 550 asks for it), and completes FF1, FF2 and FF3: a reviewer for each, one group, one full run, the merge, the summary. Nothing beyond them starts without his yes (observations 549, 550 and 556).

## Observation 558: finish the sessions that run, start no new worker (26 December 2026, about 16:38 UTC, said to the seventeenth coordinator)

He was told that the seventeenth coordinator is in place and that FF1, FF2 and FF3 are still being built. The owner: **"Your focus is to finish the current worker sessions. Do not start any new worker session."**

**What follows**: FF1, FF2 and FF3 are finished, and no new worker starts, also none for the joining: one of the three builders joins them. The review stays (nothing merges without it): a reviewer of before, who knows the ground, is woken in the builder's place, so that no new session is started at all.

Then, a few minutes later: **"Meanwhile, can you create a session where I want to review a few things on the pending steps"**. A capture session of its own was started for it, which builds nothing: `session_01R7sWULTqY97mSVFmGPV9wQ`, branch `claude/capture-pending-steps`. It numbers its observations from 559 to 579; the coordinator goes on from 580.

## Observation 559: his order of priority for what is pending (26 December 2026, about 17:00 UTC, said to the capture session)

He asked whether the rounds of the plan run from high to low priority. Answered: only partly; rounds 1 to 3 do, rounds 4 to 7 are grouped by subject. Then the owner: **"Can you prepare the updated plan for your tracker based on priority for the pending steps?"** And, while it was being prepared: **"What is a priority to me? Fix all the things that are not working the way they should work. Inconsistent formulas, wrong outcome, anything the system is not giving correct output for: that is my top priority. Followed with consistent behavior of a given functionality across the application. New features are my last priority."**

**What follows**, as this session reads it: three levels. First what is not right (wrong results, then lost work, then what does not do its job); second one function behaving the same everywhere; last new features. Inside a level what is met more often stands first. This replaces the order of the rounds in `docs/plan-next.md` once he has approved the new one, and with it the coordinator's proposal of observation 540 that larger new steps are built beside the mends.

**Prepared for him**: `docs/briefs/dive/plan-by-priority.json` (since then `plan.json` itself), in the form of `plan.json`, so that the coordinator can take it over as it is. It holds the same 254 points and the same 139 rare ones, each in exactly one step (checked with the rule of `plan.py`); no point is new, changed or left out. F392, which the list calls rare, moved from the data faults to the rare ones. Rounds: 1 wrong results (44), 2 nothing you made is lost (19), 3 what does not do its job (83), 4 the same everywhere (30), 5 new, for every day (4), 6 new, for every week (42), 7 new, for now and then (31), 8 the last look (1, W6), 9 rare, 10 ideas. The points were sorted by what the list and the checker's last word say of them; none was pressed again for this. Steps of more than three points are cut when they are started (observation 552). `docs/plan-next.md`, `plan.json` and the tracker are unchanged: they are the coordinator's.

**Chosen by him (26 December, after 17:02 UTC)**, asked "Shall this order replace the one in the plan?", the owner: **"Use this order"**. So the order of `docs/briefs/dive/plan-by-priority.json` holds; the coordinator makes the plan and the tracker from it. It is an order, no start: before any step beyond FF1, FF2 and FF3 he is asked again (observations 549, 550, 556 and 558).

**Chosen by him, in a prompt (26 December, about 17:13 UTC)**, asked whether the 30 rare faults that also give a wrong result are mended too: **"Yes, after the others (Recommended)"**. They stand at the end of round 1, after the 44 more common wrong results, and are counted: 284 points are left, 109 rare ones go on waiting. For these 30 this replaces observation 545. They are F92 F208 F271 F274 F276 F285 F303 F304 F305 F307 F341 F404 F405 F415 F500 F508 F518 F540 F578 F601 F602 F622 F644 F666 F669 F671 F674 F694 F695 D109.

Then the owner: **"Update tracker plan as per your proposal."** and **"Give me an updated plan and tracker."** So this session brought both up to date itself, on his word, though its brief leaves them to the coordinator: `docs/briefs/dive/plan.json` holds the new order (`plan-by-priority.json` became it), `docs/plan-next.md` is made from it, and the tracker says for each point that is left its round and its step. For that `plan.py` counts a rare point that he took in, and `track.py` and `track.html` read the plan. `docs/handoff.md` is unchanged.

On the list: the 30 numbers above are changed (his words); nothing new.

## Observation 560: the status report in four sections (26 December 2026, about 17:30 UTC, said to the capture session)

The owner: **"In the status report, I just want: Done. Work in progress. Next steps. Not part of the scope - includes rare and rejected by me. Split it into 4 sections."**

**What follows**: his tracker (page and workbook) has these four sections and no other status. Done: done, or approved by him. Work in progress: being built, checked by hand, sent back, or passed and not on his link yet. Next steps: everything that waits, by the rounds and steps of the plan, also what can be used in part already. Not part of the scope: the rare ones that wait for his word, and what he rejected, under two headings; neither is counted as still to do. The ten finer words of before stay inside (`SAYS` of `track.py`; a point says them under "Where it is now"). The tabs "Decided for you" and "On your link" are off the page; both lists stay in the workbook, so nothing decided for him is lost. The plan's page keeps its form.

On the list: nothing new, nothing changed.

## Observation 561: the priority holds from now on (26 December 2026, after 17:35 UTC, said to the capture session)

The owner: **"Going forward, we will use this priority approach to complete these points. Pass this information to the coordinator."**

**What follows**: the order of observation 559 is the standing way to complete the points, for this coordinator and every later one: what is not right first (wrong results, lost work, what does not do its job), then the same behaviour everywhere, new features last; the rounds of `docs/plan-next.md` in their order. Passed on to the seventeenth coordinator word for word. He did not say "start building", and nothing was said of new sessions, so observations 556 and 558 stand until he says otherwise; whether the next steps may start after FF1, FF2 and FF3 is asked of him.

On the list: nothing new, nothing changed.

## Observation 562: the updated plan is the next coordinator's plan, in force (26 December 2026, after 22:29 UTC, said to the capture session)

He asked whether the updated plan is the one used from coordinator 18 onwards. Answered: yes, checked on `main`; coordinator 18 does not exist yet and starts only with his approval. Then the owner: **"I want an updated plan as the plan for the next coordinator to start once I approve. Make sure your updated plan is merged and is in place with force status."**

**What follows**: `docs/plan-next.md` and the plan's page say themselves that they are in force, for this and every later coordinator, that any older order is replaced, which step is the first to start, and that it starts on his approval. The first step, "A file is read right", is cut into three of one or two points (observation 552), so that the next coordinator can start as soon as he approves: `R-Read-1` D88 and F295, `R-Read-2` D93 and F538, `R-Read-3` D107. The plan's and the tracker's files go back to the coordinator with this. It is no approval yet: neither coordinator 18 nor a step starts by it (observations 550 and 581).

On the list: nothing new, nothing changed.

## Observation 563: the plan and the tracker say the same (26 December 2026, about 22:40 UTC, said to the capture session)

The owner: **"Plan and tracker both need to align with the latest plan."** And: **"When I say "plan," I was referring to the priority reprioritized plan."**

**What was found**: both were made from the latest plan, point by point the same; but they did not say it alike. The plan's page had states of its own (Working on now, Partly built, Pending, Rare) and other sums beside the tracker's four sections, a time of its own, and the tracker did not say which plan holds. **What follows**: both pages have the four sections of observation 560 with the same numbers, the same time and the same line on the plan in force; the tracker's rounds are those of his priority, each with its place in it (first what is not right, second the same everywhere, last new features), and the ten steps of the old order are called old in the workbook; what he rejected stands on the plan's page too. `plan.py` takes the sections from the tracker (`FOUR` of `track.py`), never a second count.

On the list: nothing new, nothing changed.

## Observation 580: why it takes so long (26 December 2026, 20:07 UTC, said to the seventeenth coordinator)

The owner: **"Why is it taking so long to finish these steps?"** FF1, FF2 and FF3 had run for four hours.

**What was found**: the building took one to two hours a step. The rest went into reviews that sent FF1 back once and FF3 twice (two of these three for a rule a coordinator had given), a builder that tested far more widely than its step needs, and the group that waited for FF3. **What follows**: FF3 leaves the group (its mend takes longer than half an hour, `docs/briefs/JOIN.md`, 6), the full run of FF1 and FF2 begins at once, and the reviewers' last look and the owner's workbook run beside it.

## Observation 581: no new session until he approves (26 December 2026, 20:18 UTC, said to the seventeenth coordinator)

The owner: **"Focus on completing the existing sessions. Do not start new sessions until I approve."**

**What follows**: it holds for every kind of session, a reviewer or a checker too, and goes on after FF1, FF2 and FF3 are in. What is still to do is done by the sessions that are awake: group 7's builder, FF3's builder and FF3's reviewer. A sleeping session is not woken for anything else without his word. It answers the capture session's question whether round 1 may go on by itself: not until he approves.

## Observation 582: the new coordinator builds the plan, four worker sessions at a time (26 December 2026, 22:57 UTC, said to the seventeenth coordinator)

The owner: **"Hand over to the new coordinator. The new coordinator starts from the updated plan: only 4 worker sessions at a time, and follows the priority as mentioned in the plan. No additional points to be added to the existing plan until all the current pending points are completed. Whatever has been left out and out of scope, not to be considered during the build"**

**What follows**:
- The eighteenth coordinator starts now, and with it the build of `docs/plan-next.md`, rounds 1 to 8, in its order. This is his approval: it takes the place of "no new session until I approve" (581), and he is not asked again before each step. What a step's row says is to be asked of him first is still asked.
- **At most four sessions of the build at a time.** A reviewer or a joiner comes in a builder's place (555), so it is never more than four. This takes the place of "no limits" (24 December, `CLAUDE.md`) and of the 15 of observation 543.
- **No point is added until all 281 are finished.** What is found on the way is mended where it belongs to the step, else named to the coordinator and left alone. It strengthens observation 545.
- **What is out of the scope is not built and not looked at**: the 109 rare ones that wait, the 60 he rejected, the ideas for later. The 30 rare ones he took in (559) are in the plan and are built. It answers the capture session's open question too: the five rare faults that lose work stay out.

## Observation 583: 1.000 typed in English is one (26 December 2026, 23:24 UTC, said to the eighteenth coordinator)

Asked: "When someone types 1.000 in English in a goal or a filter, should it mean one thousand or one?", one thousand recommended, with what speaks against each. The owner: **"One"**

**What follows** (on the list: F443, changed; its step: R-Typed):
- In English the dot is the decimal sign wherever a figure is typed, in a goal as in a filter: 1.000 is 1, 185.000 is 185, 185,000 is 185,000. Today a goal reads 185.000 as 185,000.
- French and Spanish were not asked: 1.000 stays one thousand there, as a filter reads it today, and a goal follows the same rule.
- He was told that a goal typed as 185.000 then becomes 185. So the field shows the figure as it was read (the coordinator's choice, to review), and a goal kept from before keeps its figure.

## Observation 584: this coordinator compacts once, then hands over at 60% (26 December 2026, 23:27 UTC, said to the eighteenth coordinator)

The owner: **"What I want you to do is: 1. You can compact yourself once. 2. In the second round, when your context reaches 60%, follow the guidelines of the agent. Empty and hand over to a new session. Is it clear? Can you repeat? What did you understand?"**

**What follows**, as it was repeated to him:
- The eighteenth coordinator may be compacted once and carries on after it (`.claude/after-compact.md` first). For it this takes the place of the handover before the first compaction, at 70% (`docs/handoff.md`, section 0).
- After that one compaction it hands over when its context reaches 60%, by `AGENTS.md`, "Coordinator", and the skill `handoff`: everything that only the session knows is written into the repository and is on `main`, then it starts the new coordinator and stops. This is his yes for that new session; he is not asked again (550).
- "The second round" is read as the time after the compaction, not round 2 of the plan.
- `AGENTS.md` stays as it is: his words are to this coordinator, and that file changes only on his yes.

## Observation 585: new data-source capabilities are built in the new Studio only (26 December 2026, 23:26 UTC, said to the architecture session)

Asked there, as a selectable prompt: "Where should the 14 never-built data-source capabilities be built: in the new Studio only, or in DTCKit first?" The owner: **"In the new Studio only"** (read in that session, `session_01R7sWUM12kbxW4A6BTXovUQ`, by the eighteenth coordinator). The option he chose said that this repository stops building new data-source capabilities and only mends faults.

**What it names, by that session's list**: RC1, N-Fx, N-Sheet, N-WB, W-Join, N-DA4, DA10, DA9, DA6, DA8, N-Hand, N-Move, N-Hist: 32 points of `docs/plan-next.md`, rounds 3, 5, 6 and 7. His question named their number, not the list, so the list is shown to him once before the points leave the plan.
- **Until he has answered, none of them is started.** All else of the plan goes on (582): the mending of faults first.
- Asked of him by the coordinator: does W-Join (D76) stay? Joining is there today and does half its job, so it is a mend and stands in round 3. Recommended: it stays, the other twelve steps (31 points) go.
- #1063 and #1096 are merged since 24 December; there is no open pull request of RC1 or N-WB, only what their builders left on `claude/da-pv5-next` and `claude/da-ms1a-next`.

## Observation 586: our task is the pending steps (26 December 2026, 23:33 UTC, said to the eighteenth coordinator)

The owner, on the question of observation 585: **"Just to understand correctly, our task is to finish the pending steps. Why are we discussing functionalities that do not exist today?"**

**What follows**:
- The build goes on with what exists and is not right, in the plan's order. What does not exist today is not discussed with him now.
- The twelve steps of new data-source capabilities (585) are held: not started, and he is not asked about them again until everything before them is finished. They stand in rounds 5 to 7 of the plan and keep their numbers; nothing is taken off without his word.
- Joining two data sources (W-Join, D76) exists and works halfway: it is mended in its place, round 3.

## Observation 587: what is on the list is built and finished, without asking again (26 December 2026, 23:40 UTC, said to the eighteenth coordinator)

The owner: **"Anything that is part of the existing steps, build it, complete it. Don't ask me again. Do not add new steps that are not part of the pending list. Is that clear?"**

**What follows**, for this and every later coordinator:
- **All 281 points of the pending list are built**, rounds 1 to 8 in their order, the twelve steps of new data-source capabilities too: they are part of the list. It takes the place of the hold of 585 and 586; "In the new Studio only" takes nothing off this list.
- **He is not asked again about a step of the list.** What a row said to ask him first is decided by the recommended option, written into the tracker as "To review", and the work goes on.
- **No step and no point is added.** A larger step is still cut into parts that hold its own points (552): that adds nothing.
- As before (`docs/handoff.md`, section 0, 2) nothing already built is taken away, no size limit is raised and `CLAUDE.md` and `AGENTS.md` do not change without his yes: where a step would need one of these, it is built the way that needs none.

## Observation 588: a finished worker makes room for the next, at most four (26 December 2026, 23:52 UTC, said to the eighteenth coordinator)

The owner, after asking how the fixes are tested: **"Okay, every time a worker session completes, you can trigger a new worker session. Always keep 4 worker sessions max."**

**What follows**: as soon as a session of the build has finished, the next one starts, without asking: the reviewer of a step that is ready first, else the next step of the plan. Never more than four at once, reviewers and joiners counted (582).

## Observation 589: why it takes so long, asked again (27 December 2026, 01:34 UTC, said to the eighteenth coordinator)

The owner: **"Why is it taking so long to complete?"** (as on 26 December, observation 580)

**What he was told**: the four builders began at 23:16 UTC and delivered within 45 to 70 minutes; three of the four were sent back once for a real fault, which cost each 15 to 75 minutes more; a group's one full run takes about an hour and a half; four sessions at most.

**What follows**: a brief names from now on the kind of file or list its rule must not turn wrong, and asks for a made family of them before "ready", since that is what the reviews of round 1 found.

## Observation 590: how many sessions at once, and why the list shows more (27 December 2026, 01:47 UTC, said to the eighteenth coordinator)

The owner: **"To focus on stability, I am thinking, at any given time, not to increase or have more than 10 sessions working in parallel. What are your thoughts based on your experience, or should we reduce it to 5?"** And, after the answer: **"Then why do I see more than five sessions on the left screen? I see around ten sessions. Can you explain?"**

**What he was told**: five recommended (four that build or join, one place kept for a reviewer); four stays until he chooses. Of the build's sessions in the list four were at work; seven had finished and slept, kept for a second look.

**What follows**: a session is archived the moment it has said that it is done and `get_session` shows it idle, a reviewer and a builder too. One that is needed again is woken with `unarchive_session`, then `send_message`. So the list on the left shows those at work, the coordinator, and his own sessions.

## Observation 591: five sessions at most, and only those at work in the list (27 December 2026, 01:51 UTC, said to the eighteenth coordinator)

The owner, on the question of observation 590: **"Don't worry about other sessions. This project: when a session is not working, don't show it on the left screen. On the left screen, worker sessions show only the worker sessions that are working to avoid confusion. At any given time, only keep 5 sessions."**

**What follows**:
- At most five sessions of the build at a time, reviewers and joiners counted, the coordinator beside them; it takes the place of the four of 582 and 588. The fifth is kept for a reviewer first.
- A session that is not working is archived at once, a builder that waits for its review too. One that is needed again is woken (`unarchive_session`, then `send_message`).
- His own sessions and those of other projects are left alone.

## Observation 592: hand over at a clean point, go on with the recommendation, add nothing (27 December 2026, 01:52 UTC, said to the eighteenth coordinator)

The owner: **"When you hit your context, look for a clean state to hand over for the new coordinator. If I am not responding, go ahead with your recommendations, but at any given time, do not add more scope to the list. Let's focus on completing the pending task."**

**What follows**:
- With 584: this coordinator compacts once; when its context is at 60% after that, it takes the next clean point (nothing of its own half done, no merge under way, each running session and its step on the page) and hands over by the skill `handoff`, without asking.
- Where he does not answer, the recommended option is taken, marked "To review", and the work goes on (as 561 and 587).
- Never a new step or point: only the 281 of the pending list.

## Observation 593: a status report only at a merge or when a session is completed (27 December 2026, 02:43 UTC, said to the eighteenth coordinator)

The owner: **"Give a status report only when something is merged or a session is completed. Do not waste tokens by giving an unnecessary message."**

**What follows**:
- He is written to at a merge, and when a session has completed its step; nothing at a question of a worker, a choice taken for him, a step sent back or a run that goes on. What was decided stands on the page and comes with the merge.
- A session is completed when its step is finished: a builder's "ready" and a reviewer's answer in between are not told.
- Short: what is done, how to check it, the links.

## Observation 594: a group's test is shorter (27 December 2026, 04:10 UTC, said to the eighteenth coordinator)

The owner: **"I see very, very slow progress. Is there any challenge?"** and **"is it required to go through a full test for every find?"** Told: a find gets the checks of its own part, the full test runs once a group (the automatic tests about 45 minutes, every finished point pressed again about an hour). Asked whether to shorten it: **"Shorten the group test"**.

**What follows**:
- A group's run: the whole unit suite with the budgets, the walk's blocks of its steps, and the finished points of the parts the group touched, never all of them.
- Every finished point is pressed once at the end of each round, before the round is called finished; what it finds is mended first.
- What he was told speaks against it: a change that breaks a part nobody expected may be found only at the end of the round, after it is on his link.
- The review of each step stays as it is. Asked with it and not answered: eight sessions in place of five; it stays at five.

## Observation 595: no groups, each step by itself (27 December 2026, 04:38 UTC, said to the eighteenth coordinator)

The owner asked what a group is, what happens when one of its tests fails, and **"What is the risk in running each step as an independent build, review, deploy?"** Told: two steps can be right alone and wrong together, more test time in total, the link changes more often; recommended after group 9. His word: **"Going forward, don't group them. Treat them as individual steps until I say "testing group" again. This applies to all future coordinators."**

**What follows**:
- `docs/briefs/ALONE.md` holds for every coordinator; `JOIN.md` rests until he says "testing group". One sentence of `AGENTS.md` (Coordinator) says so.
- Groups 8 and 9 were joined before his word and end as he was told; no step is added to group 9: R-Typed, R-Form-1 and every later step go in by themselves.

## Observation 596: how the testing is done (27 December 2026, about 15:20 UTC, said to the twenty-first coordinator)

The owner: **"How was testing done? Is it for every step? The entire 6,000 steps are executed."** Read as a question: are all 6,000 checks run for every step?

**What he was told**: no. Every step is tested by its builder, then pressed by hand by a reviewer who did not build it, then gets one test run of its own: the whole unit suite, and of the browser walk and the finished points the parts the step touched (his word, observation 594). The whole browser walk, some 6,800 checks, ran whole last on 24 December; it runs when round 1 closes, or sooner if he says so.

## Observation 597: why it is slower than a few days ago, and the sequence of build and test (27 December 2026, about 15:25 UTC, said to the twenty-first coordinator)

The owner: **"I want to understand: overall build progress is very slow compared to a few days ago. What exactly is delaying? Is there anything we need to change about the sequence of build and test?"**

**What was measured**: points done at the day's last count 320 (24 December), 565 (25), 712 (26), 733 (27, 15:30 UTC). On 27 December nine steps went in with 21 points; reviewers sent steps back 25 times, three of fourteen steps passed at the first look. R-Read-1 has been sent back seven times in 16 hours for two points. R-Behind's test was right at 11:04 UTC and it is still not in: `main` moved, so it was joined and is tested again. Nearly all steps of round 1 change the same two files.

**What he was offered**, and chose at about 15:35 UTC: **"Make all three changes"** (in force: `docs/briefs/ALONE.md`, its first part):
1. A rare fault no longer holds a step: it goes in, the mend follows at once as that step's second part. Lost or overwritten work still holds it.
2. A step that has passed goes in without its whole test being repeated because `main` moved: only what the two share is pressed again, and the whole suite runs once a day on `main`.
3. At most two steps at a time on the data source's code; the other places go to dashboards and slides (rounds 2 and 3).

## Observation 598: already discussed, not again and again (27 December 2026, about 15:38 UTC, said to the twenty-first coordinator)

The owner: **"This point was already discussed in the past. Why do we need to go back and check this again and again and again?"** It did not say which point; read as: that rare faults hold no step was decided on 25 December (observation 536), and steps were still looked at up to seven times for them.

**What he was told**: he is right. The rule said "a wrong figure" and not how rare, so reviewers went on sending steps back for rare ones.

**What follows**: `docs/briefs/ALONE.md` and `REVIEW.md` say now what holds a step and that a step gets at most two looks. He is not asked about it again, nor about when the full walk runs: when round 1 closes, as recommended.

## Observation 599: no new session, finish those that exist (27 December 2026, 15:46 UTC, said to the twenty-first coordinator)

The owner: **"Do not start any new sessions. Complete all existing sessions."**

**What follows**, until he says otherwise:
- No new session is created: no next step (R-Total-3, W-Daily-P, L-Words and the others wait with their briefs), no daily run of the whole suite, no checker.
- The five steps in hand are brought to their end, on his link: R-Behind, R-Form-2, R-Twice, R-Filter-3, R-Read-1. Where one needs its builder or reviewer again, the session that did it is woken; that is no new one. Never more than five at work.
- When the five are in, he gets the list of what they brought, and nothing starts until his word.

## Observation 600: is an automatic test a full test? (27 December 2026, evening, said to the twenty-first coordinator)

The owner: **"Is an automatic test a full test session?"**

**What he was told**: no. The automatic tests (211 files) are one of three parts; the others are every finished point pressed again and the walk through the whole app in a browser (some 6,800 checks). The full test is all three, once, when round 1 closes. **What follows**: "full test" is said to him for all three together alone, never for the automatic tests.

The owner, on that answer: **"I'm not understanding what you're saying. Which of the three does a full application test end-to-end: individual script, as a group, and whole app as a solution works?"** Told: none alone; the automatic tests are the single parts, the finished points pressed are the parts working together (a file through to dashboard, slide and download), the full walk is the whole app; only the three together are the end-to-end test, and it has not run on the app as it is now. Said to him in his own three words from now on: single parts, together, whole app.

## Observation 601: the full test now (27 December 2026, evening, said to the twenty-first coordinator)

Asked when the full end-to-end test should run, now recommended: **"Run the full test now"**. **What follows**: his yes to new sessions for this test alone (599 holds for everything else): five walkthrough sessions side by side by `docs/briefs/FULL1.md`: the single parts (A), the parts together (B, C), the whole app (D, E). They mend nothing. He gets one answer in his three words: single parts, together, whole app. What is wrong is mended after his word on sessions.

**The full test's result (27 December 2026, 21:51 UTC)**, on `main` f39ba8b6 (code 010c35e0): single parts 211 files, 1,023 tests, none wrong; together 519 points pressed, 514 green, none wrong that was not known as unfinished; whole app 556 blocks, 7,735 of 7,756 checks right, 13 blocks' checks behind, two faults of the app. Nothing from the five steps of the day. Three faults without a number (the list of slides, a figure of a slide's table, the How to notes): `docs/briefs/FULL1-MENDS.md`, on his word.

## Observation 602: finish the remaining four steps (27 December 2026, 22:29 UTC, said to the twenty-first coordinator)

Asked whether the three faults of the full test are mended first, the owner: **"Finish the remaining four steps"**. Read as: the four steps left in round 1 beside the rare ones, R-Read-2, R-Read-3, R-Total-3 and R-Form-3 (told him so, with the other reading, round 2's four steps, named).

**What follows**: his word that sessions start again (it ends 599), for these four; at most two at a time on the data source's code (597), so R-Total-3 and R-Read-2 first, then R-Form-3 and R-Read-3. The mends of the full test (`docs/briefs/FULL1-MENDS.md`) wait until he says so.

## Observation 603: hand off once the four steps are done (28 December 2026, 01:16 UTC, said to the twenty-first coordinator)

The owner, after hearing that R-Total-3 is being mended: **"Once you are done, hand off to a new coordinator."**

**Read as**: the twenty-first coordinator finishes the four steps of observation 602 (R-Total-3, R-Read-3 and R-Form-3 are left) and hands over then, not before. Told him so. **What follows**: it starts nothing after the four; the skill `handoff` at that point. It stands at depth 7 of 8, so a session it starts could start no workers: the owner starts the twenty-second by hand with the line of `docs/handoff.md`, section 8, which he is given again when the four are in.

## Observation 604: why is it not handed over after a compaction (28 December 2026, about 03:16 UTC, said to the twenty-first coordinator)

The owner: **"Why are you not handing over to the new coordinator when your session has already compacted?"**

**What was so**: the twenty-first passed 60% of its context, asked him to start the next one by hand (at depth 7 of 8 it can start none that could start workers), went on with the steps meanwhile and was compacted at about 00:35 UTC. After 603 it waited for the last step. **What follows**: it is ready to hand over now, not after the four steps: the running sessions carry on and report to the twenty-second. It starts no new step (R-Form-3 is the twenty-second's to start) and gives him the line to paste. For every later coordinator: a compaction is no reason to stay on; the handover is then due at once.

## Observation 605: the current worker sessions first, then the handover (28 December 2026, 03:18 UTC, said to the twenty-first coordinator)

The owner: **"Can you complete the current worker sessions, and then I will hand off to the new coordinator? Why is there so much delay in completing the current worker sessions?"**

**What follows**: the twenty-first brings the two steps that run, R-Total-3 and R-Read-3, to their end (reviewed, merged, on the link), starts nothing new, and tells him at once when both are in; he then starts the twenty-second, whose first start is R-Form-3. **What the delay was**, told him: the mend of R-Total-3 stood 80 minutes at a permission prompt that nobody saw, then began afresh; the checks run for a long time and the sessions slept between them; the coordinator looked too seldom. From now until both are in it looks every 15 minutes, and the last look of a step begins while its builder's last checks run.

## Observation 606: are you following the plan? (28 December 2026, 05:44 UTC, said to the twenty-second coordinator)

The owner, a few minutes after starting the twenty-second coordinator: **"Are you following the plan?"**

**What he was told**: yes. The plan's first open step is R-Form-3, the last of the four he named (602); that one alone is started, and nothing outside the plan is started or changed. **What follows**: every message to him names the step of the plan it is about, and a session beyond the steps he named is told him with its reason. Before it, at 05:25 UTC, he had asked the twenty-first whether it had made a new worker session, when he had said to finish those that ran (passed on by the twenty-first).

## Observation 607: continue, at most five sessions (28 December 2026, 05:46 UTC, said to the twenty-second coordinator)

The owner: **"Continue with a maximum of 5 worker sessions."**

**Read as**: the build does not stop after R-Form-3 to ask him how it goes on; the plan's steps follow one another, at most five sessions at a time, reviewers counted as before (591). Told him so. **What follows**: beside R-Form-3 four more are started, lost work first: L-Words, L-Table, W-Daily-P, W-Daily-B1; at most two on the data source's code (597). The question "how does it go on" after the four steps of 602 is answered. The mends of the full test stand in no plan and he did not name them: they still wait for his word.

## Observation 608: the plan and the tracker showed no work in progress (28 December 2026, about 05:50 UTC, said to the twenty-second coordinator)

The owner: **"Why is the plan not showing work in progress? Why are the plan and tracker not updated? I see work in progress: 0."**

**What was so**: five steps had been started from 05:44 UTC on and stood on `main`; his two links still showed the state of 05:38 UTC, since the coordinator had not put the new pages there yet. Put right at 05:51 UTC: 12 points in five steps in progress. **What follows**: whenever a step starts, passes, goes back or goes in, the tracker and the plan go onto his links in the same minute, before the documents are merged and before anything else is begun.

## Observation 609: the sequence of the plan, category 1 alone first (28 December 2026, 05:52 UTC, said to the twenty-second coordinator)

The owner: **"I clearly said, "Follow the sequence of the plan." Why are you activating sessions from categories 2 and 3? Until we fix all sessions of wrong results, no going to steps 2 and 3."**

**What was so**: the coordinator had filled four of the five places with L-Words and L-Table (category 2) and W-Daily-P and W-Daily-B1 (category 3), after the older arrangement of 27 December (597) that let them run beside category 1. **What follows**: the four were stopped at 05:53 UTC, five minutes old, nothing of theirs pushed. No step of category 2 or 3 starts before every step of category 1 is on his link. This stands over 597 and `ALONE.md`, 5, where they said otherwise; what they say of at most two steps on the data source's code holds. The four places went to category 1: R-Rare-F1, R-Rare-C1, R-Rare-C2, R-Rare-C3.

## Observation 610: what are the steps that begin with "rare"? (28 December 2026, about 05:53 UTC, said to the twenty-second coordinator, asked twice)

The owner: **"What are these steps starting with "rare"?"**

**What he was told**: wrong results too, but seldom met: 30 points in 11 steps at the end of category 1, taken in on his own choice of 26 December ("Yes, after the others", observation 559); the other 109 rare ones stay out. He got the list of the 11 steps in plain words. **What follows**: a step is named to him by what it mends, never by its short name alone.

## Observation 611: complete R-Form-3, pause the others (28 December 2026, 06:02 UTC, said to the twenty-second coordinator)

The owner: **"Complete form 3 and pause all other worker sessions."**

**What follows**: R-Rare-F1, R-Rare-C1, R-Rare-C2 and R-Rare-C3 were told at once to push what they have and to stop; the tracker and the plan show them as paused. R-Form-3 is brought to its end: built, reviewed, on his link. Its reviewer is part of completing it. No other session starts until he says so, the evening's whole suite neither. This holds over "Continue with a maximum of 5 worker sessions" (607) until then.

## Observation 612: pause everything (28 December 2026, 06:20 UTC, said to the twenty-second coordinator)

The owner: **"Pause everything."**

**What follows**: R-Form-3, the last step that ran, was told at once to push what it has and to stop; the coordinator's reminder is cancelled; the tracker and the plan show no work in progress and five steps as paused. Nothing starts, no worker, reviewer or test, until he says so. This holds over 607 and 611.
