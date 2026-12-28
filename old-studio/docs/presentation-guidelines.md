# Presentation guidelines

The owner's rules for how every page looks, in normal mode and as a slide. **Read this before adding or changing a
page.** A new page follows these rules from its first version; it does not get a format of its own.

## The objective

The dashboard is used for presenting. In presentation mode the audience should have the experience of a presentation file in
the company's design (its design theme; since plan step D2 there is no slide template), and the normal page should look the
same, only not full screen.

The owner's words: "all pages consistent: same font, same approach, aligned to each other, complementing each other. I
don't want each page having its own format."

## What every page has in common

**The values in this table are those the portal had before 5 December 2026 (the look then called Classic, deleted on
9 December 2026). The app is now always the Madav house theme (`themes/house.json`; `CLAUDE.md`, "The theme"): its font, text
colour, corners and sizes are the house theme's.** The rules themselves hold: one font for reading and one for titles,
sections in tiles, one set of sizes and shapes, figures in the brand's colour. A slide's frame (its logo box, its page number)
follows the house's Main (from step S9 the default design theme's); its title and subtitle are in the house theme's title font.

| Part | Rule |
|---|---|
| Font | Poppins, carried inside the page (`assets/fonts/`). No other font on a page. |
| Text colour | The brand's deep shade (`--brand-deep`, light theme). No black, no grey: secondary text is the same colour, lighter. |
| Title | The brand's strong shade (`--brand-strong`), regular weight, the same in normal mode and on the slide. |
| Figures and accents | The brand's strong shade; fills and bars the brand colour (`--brand`). The shades follow from the brand by contrast (`engine/company.py`). |
| Dark theme | The portal's own black theme. Only the font applies there. |
| Sections | Every section sits inside a tile: border, fill, shadow, 14px corners. Never remove the tiles. |
| Sizes and shapes | The one set in `styles/portal.css` (tile heading 16px, body 14px, note 12.5px, label 12px, written as a name; boxes 10px corners; buttons and bars are pills). A page adds no sizes of its own. |
| Text in a tile | Uses the tile's full width. No width limit on a text inside a tile that leaves part of the tile empty (the owner: "I don't want space like this, empty. If there is enough space in the tile, the text should use maximum space"). No text runs over its tile either: a tile grows to hold its fullest text, and tiles in one row stay one height. |
| Connectors | Straight thin lines with no arrowhead, on every page. The one exception is the Evolution timeline, which keeps its head. |
| Figures and list rows | A big figure is always in the brand's strong shade, on every page (the tiles of Chargeback, Projects and People included). A row of a list is body text: its name in the regular weight (400), its figure in 600 and a softened text colour, never bold or black, so that lists do not look darker than the rest of the page. |
| Charts | Columns, bars, lines and areas, as on Chargeback. The standard pages have no pie or ring chart; the owner lifted that rule for the KPIs a reader adds themselves, where every form is offered (pie, ring and tree map included). |
| Editing | Every text is editable in place with the pencil. |

Every page gets this look (the shell marks every view `data-look="se"`; the rules are at the end of each stylesheet).
The Leadership chart keeps its own colours and sizes, as the owner reviewed them, and takes the font and text colour.

## One view

- A page inside Organization always opens as a slide; it has no normal mode on a laptop or larger screen.
- The arrows, on screen and on the keyboard, go through every Organization page in story order.
- Edit and the theme switch are in the slide's control bar at the bottom; a page is edited on its slide. Download is not there.
- The slide list (the three lines) and Home are in the slide's top left corner, above the title. Escape leaves the presentation.
- A new Organization page joins this automatically. Give it a place in `ORDER` (`templates/shell.js`).
- Chargeback, Projects and People keep a normal page for their detail. A phone shows the normal page.
- The normal layout of a page still matters: it is what a phone shows, and what the slide is made from.

## Title and subtitle

- Every page has a title (`.ev-title`).
- **The subtitle is optional.** Show it only when it has a text. Build it with `E.lead(text, path)` and keep the key in
  the data file (`"lead": ""`), so that in Edit mode an empty one appears as the placeholder "Add a subtitle (optional)",
  which the owner can fill or leave.
- Never invent a subtitle to fill the space.

## The slide

The areas are the house Main's (`themes/house.json` "slides"; the places the owner marked in `assets/template/DTC_Template.pptx`,
which the build no longer reads since plan step D2) and nothing is drawn outside them:

| Area | Top | Height |
|---|---|---|
| Title | 0.45 in | 0.37 in |
| Subtitle | 0.92 in | 0.24 in |
| Main | 1.28 in | 3.77 in |

- **One page is one slide.**
- **A slide carries content, not navigation.** The chapter strip, the "More detail" links and the tabs between the service
  pages show on the normal page only; while presenting, the arrow keys and the slide list move between pages.
- **With a subtitle** the content starts at the main area. **Without one** it starts at the subtitle line and uses that
  space too.
- **The emblem** is the same size on every slide and ends above the subtitle line.
- **Optimal size.** A slide is never enlarged beyond the size at which 14px page text shows at about 14px on a laptop
  (`WMIN` in `templates/present.js`).
- **Little content:** the page keeps its own height and stands in the middle of the area. It is not stretched and its
  tiles are not made taller to fill the slide (the owner: "it may look ugly with too much space").
- **Nearly full content:** it spans the full width and is stretched to the bottom edge, so slides line up.
- **Too much content:** the slide's text shrinks, which is the thing to avoid. Rearrange the page so it uses its space
  better (two blocks side by side, tighter rows) until the slide's text is about 12px or more on a laptop. Do not solve
  it by removing tiles or changing the look.
- Rows of a table keep their own height. Do not force equal rows where one row is much taller than the others: it
  shrinks the whole slide.
- Parallel tables or tiles on one slide have their headers on one line.

## Transitions and grounds

- Transitions are chosen in their own window (the Transitions button of the slide's bar): a gallery in a presentation program's three
  groups, a direction where there is one, a speed. A click sets the slide that shows; "Apply to all slides" sets the show.
- Both slides move, as in a presentation program: the one that leaves keeps its fit, moves out while the next comes in, and is put away
  when the motion ends. A slide stays live. Nothing of a transition may stay on a slide once it has played.
- The title and the subtitle move with their slide, out and in. The ground, the logo, the page number and the corner tools stay.
- A ground is one of fourteen swatches or a colour of the reader's own. On a dark ground the words are white and the tiles dark.
- The presentation file carries the ground and each slide's transition; the cover and the closing slide stay the design theme's
  (the house's own unless the theme designs or uploads its own; a presentation's own copies since plan step S12d).
  On a dark ground what the theme's main page draws by itself (words, shapes, the slide number) is white where it could
  not be read, on every page and on the closing slide, which takes the ground; shapes and places do not change. A logo and a
  picture are never recoloured, on any ground (step FX28).
  A slide with a picture of its own behind it, as the cover has, keeps it.

## Phone and laptop

Every page and every menu must work on a phone (390px wide) and on a laptop. The browser walkthrough checks both.

- No page scrolls sideways as a whole. A table or chart that cannot fit scrolls sideways inside its own box, keeps its
  first column in place, and says so ("Swipe sideways to see ...").
- A menu or panel opens under its button and stays whole inside the window (`placeMenu` in `templates/shell.js`).
- A button always shows its words; never squeeze a text button into an icon-sized circle.
- Every icon in the bar is distinct (Settings is two sliders, the theme switch a sun or a moon).
- Check a new page at 390px in both themes, top to bottom, and open every menu on it.

## Never redesign what the owner already has

The owner: "Can you not change the design unless I specifically ask? Don't change the design, or don't recreate your own design."
Where something exists in the template or on a page (the cover, the closing slide, a tile, an emblem), reproduce it as it
is: same picture, fonts, sizes, colours and places. Do not substitute a nicer or animated version. Compare the result
with the original side by side before showing it.

## Working rules

- **Both modes together.** A change to spacing or layout applies in normal mode and on the slide, so they stay alike.
- **Reframing is allowed for a reason.** The owner: "If you need to change the design, how it is framed on a page, to align
  the font size and the alignment, feel free to change. Don't try to adjust in the existing design." Rearrange a page's
  blocks when that is what makes its slide readable and aligned. Do not remove tiles, and do not invent new styles.
- **In batches.** Show the owner a few pages before rolling a change out to all of them.
- **Check every page you touch** in both modes, in light and dark, at laptop size (1366 x 768), and say what you did
  not check.
- **Measure the slide.** For each slide note the size at which 14px text is shown; below about 12px on a laptop the page
  needs rearranging.

## Checklist for a new page

1. The view uses `styles/portal.css`, so it has the look without anything more.
2. Standard frame: back link, `.ev-title`, `E.lead(...)`, then content in tiles from `styles/portal.css`.
3. The data file has `title` and `lead` (empty if there is no subtitle); every text is marked editable.
4. No new font, colour, text size or box shape.
5. As a slide: text at about 12px or more on a laptop, headers aligned, nothing outside the areas.
6. Looked at in both modes, light and dark; tests and the browser walkthrough pass.

## Status

Chargeback, Projects and People were measured against the table above (font, colours, tile shape and padding, heading, body, note and label sizes) and brought into line: the names over their filters and controls are 12px and written as names (first letter only in capitals, the owner's choice), a row of a list is body text, nothing is smaller than 12px. Their dense tables keep the note size (12.5px), and their charts keep a second and third series colour (blue, orange), which the palette above does not have.

Every page follows these guidelines: the front page, the section pages, the eighteen organization pages, the Leadership
chart, Chargeback, Projects and People.

Slide text on a 1366 x 768 laptop (the size at which 14px page text is shown):

| Slide | Size |
|---|---|
| Vision and values, Business impact, Governance, Service level agreement, People story, Leadership team | 14.3px |
| Inside the <product>, People | 13.2px |
| Capabilities, Who owns what, Services by CoE, Finance, Chargeback, Projects | 12.7px |
| Benchmarking with peers | 12.3px |
| Benchmarking: CoE maturity | 11.9px |
| Overview, Operations, The flow, Service catalogue | 12.3px |
| Footprint | 11.9px |
| Evolution | 10.7px (the one dense page: seven periods side by side) |

How the full pages were reframed, as examples for new pages:
- Footprint: map, working days and the two text blocks in one row.
- Operations: the wheel beside three columns of cards.
- Finance: one grid for the whole page. The flow strip runs across the top from the left edge; the statement stands beside the first row of steps and the three takeaways, all one size, beside the second row, so both columns share their row lines and end on one line. Each step's label and title share its header.
- Who owns what, Inside the <product>: "How to read this RACI" under the table, in the same tile.
- Service catalogue: the offering and the definition side by side above the lists.
- Benchmarking (both pages): the statement across the top; under it the chart in one tile, as tall as the tiles beside it, which carry what the owner's slide said in boxes and hexagons. A chart from a slide is drawn again from its figures in the portal's colours (bands in green tints, peers in Dark Green, the company's centre in the company's green), not pasted as a picture.
- Chargeback, Projects, People summaries: figures, chart and short lists on the left; the two long lists full height on the right.

## No upper case

Nothing in the app is written in upper case (the owner: "I don't like all caps anywhere in the app"). Labels, small headings and
page names are written as names, first letter only ("Operations KPIs", "What you can drill into"). No stylesheet uses
`text-transform:uppercase`. Abbreviations (KPIs, CHRs, CoE) and the emblem's artwork keep their capitals.

## KPI pages

- One head: the title, then the filters, each one pill with its name inside, sized to its text, with a cross of its own and a plus at the end; under them the line of what is filtered, with the count of lines at its right. No emblem.
- A page's tools are icons of the top bar, in one group: Compare, Saved views, rows or canvas. Nothing of them stands on the page.
- A saved view keeps the tiles, the filters and which of them show, the tab and the comparison; a star marks the one the page opens with.
- Choices between blocks of one page (Operations KPIs: Summary, Support team, Projects, CHRs) are pills of one size.
- A block that compares two years shows the later year in the brand's strong shade and the earlier in a lighter green.

## Footprint

The map is the page (the owner: three columns made "the world map look very, very small"). It takes two thirds of the width, with
the two text tiles one above the other beside it; "Coverage across the day" runs under both as a compact strip, one line per hub.
The map is shown without its empty polar bands, so it is wide enough to fill its tile, and as a slide it fills the height its row
has. A hub's bubble follows its share of headcount but is never smaller than a size whose figure can be read on a slide.


## presentation program: editable, not a picture

The exported deck holds each page as the presentation format's own shapes and text (`templates/deckfile.js`), so the owner can change any box,
circle, line or word there. The export reads the page as laid out in the browser; a view adds nothing for it. Pictures remain
only for photos, logos, the animated emblem, and the map's land. A page that cannot be written as shapes goes in as one
picture and is named in the message. The text is set in Poppins, which must be installed on the computer for an exact match.
