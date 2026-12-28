# Tier 2: the layouts

A layout decides where things stand and how big they are. It does not care what the things are.

## Each layout, opened

### A free page · `packages/layout-free-page` · One today

Things placed where one likes, each with a place and a size.

| About it | In plain words |
|---|---|
| **What it is** | The layout of a slide, of a design theme's pages and of the home's band. |
| **What is inside** | A place and a size in inches for every thing; order front to back; guides and snapping; groups. |
| **How it stands today** | One, in the slide's canvas. |
| **What is not yet right** | It lives inside the slide. Nothing else can use a free page without bringing the slide along. |
| **The aim** | A common layout that knows nothing of slides. Lifted out only when a second process needs it. |
| **How it behaves** | Answers five questions for whatever it holds: where a thing stands and how big; in what order things are read; how it fits a narrow screen; how it is cut into pages for print and the show; what happens when a thing is added or removed. |
| **Where to start** | Leave where it is until Pages or a document asks for a free page inside it. |

#### What it must cover: 2 cards of the right panel

Its own: 10 rows

The words are what must be covered. The pictures show the Studio that exists, so that nothing is forgotten.

##### Size and position all its own

- **Position**
- **Size**
- **Scale**
- **Keep its shape**
- **Rotate**

Shown for: Text box, Shape, Line or connector, Picture, Icon, Logo box, Table on a slide, Controller, Living block, Chart on a slide, Step strip, Several things, Tile: big figure, Tile: chart, Tile: table of figures, Tile: shape, Dashboard tile: text, Dashboard tile: table, Dashboard tile: controller, Living block with figures, Pivot table on a slide, HTML object, Design theme: page number, Dashboard tile: living block, Slide chart: a figure with a goal, Pivot table on a slide: a field in hand, Shape with dials, Shape on a slide with looks, Step strip on a slide with looks, Step strip on a slide: spotlight, Shape whose capability is switched off, Text with a live figure, Dashboard tile: a place for a chart

![The card Size and position as the right panel shows it](pictures/1b6c9329fea4.webp)

##### Arrange all its own

- **Order**: Bring to front · Send to back · Bring forward · Send backward
- **Align**: Left⁠ · Centre · Right · Top · Middle · Bottom
- **Distribute**: Across · Down
- **Group**: Group · Ungroup
- **Merge shapes**: Join⁠ · Combine · Split · Overlap only · Cut out

Shown for: Text box, Shape, Line or connector, Picture, Icon, Logo box, Table on a slide, Controller, Living block, Chart on a slide, Step strip, Several things, Living block with figures, Pivot table on a slide, HTML object, Slide chart: a figure with a goal, Pivot table on a slide: a field in hand, Shape with dials, Shape on a slide with looks, Step strip on a slide with looks, Step strip on a slide: spotlight, Shape whose capability is switched off, Text with a live figure

![The card Arrange as the right panel shows it](pictures/8073bbe6a714.webp)

#### In the Studio that exists

What the reading found in the Studio that exists, file by file: `docs/materials/reading/layout-free-page.md`.

**Its steps in the plan:** 25, 26, 92, 93.

### A grid · `packages/layout-grid` · One today

Tiles in columns and rows that rearrange themselves.

| About it | In plain words |
|---|---|
| **What it is** | The layout of a dashboard. |
| **What is inside** | A column, a row and a span for every tile; what a moved tile lands on; how tiles stack on a phone. |
| **How it stands today** | One, as a part inside the chart's package. |
| **What is not yet right** | The bridges to other layouts were built as special cases: a dashboard laid like a slide for the show, a dashboard cut into pages for print. |
| **The aim** | A common layout. Present it, print it and show it on a phone are answered once for the grid, not once for the dashboard. |
| **How it behaves** | The same five questions as a free page. |
| **Where to start** | Leave where it is until Pages needs a grid. |

#### What it must cover: 1 card of the right panel

Its own: 2 rows

The words are what must be covered. The pictures show the Studio that exists, so that nothing is forgotten.

##### Its size all its own

- **Width on the page**: A quarter · A third · Half · Two thirds · Full width
- **Height**: Low · Standard · Tall

Shown for: Tile: big figure, Tile: chart, Tile: table of figures, Dashboard tile: living block

![The card Its size as the right panel shows it](pictures/48e5e80b9558.webp)

#### In the Studio that exists

What the reading found in the Studio that exists, file by file: `docs/materials/reading/layout-grid.md`.

**Its steps in the plan:** 94, 95.

### Flowing text · `packages/layout-flow` · New, or hardly there

Text that runs from page to page, with things standing between paragraphs.

| About it | In plain words |
|---|---|
| **What it is** | The layout of a document, and later of a page. |
| **What is inside** | Paragraphs in order; a thing standing in the text as if it were one letter; pages worked out from heights, never kept. |
| **How it stands today** | Does not exist. The Documents plan builds it new. |
| **The aim** | Built as a common layout from its first day: it knows text and things standing in it, and nothing of documents. |
| **How it behaves** | The same five questions. A thing in the text is moved by typing above it, taken by one Delete, brought back by one Undo. |
| **What speaks against** | It is the hardest of the three. It should work for Documents before it is asked to be general. |
| **Where to start** | With Documents. No layout inside a layout until a real need names it. |

#### In the Studio that exists

In the Studio that exists: nothing of its own was found by the reading.
