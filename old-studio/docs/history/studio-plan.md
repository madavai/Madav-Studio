# The studio in DTCKit: the plan

**What this is.** The plan for building the studio in this repository, as **a working prototype**: the place where the
studio's ideas are built, tried and shown to the owner on real data before they reach Madav.ai. Written on 6 December
2026. Pieces 1 to 3 are built; **pieces 4 to 9 are to be built here next**, in the order below, each merged on its own.

**What this is not.** The studio of Madav.ai is planned separately, in its own document (`madav-studio-plan.md`, kept with
the Madav.ai repository) and built in another account. That plan does not apply here, and this one does not apply there.
In this repository `CLAUDE.md` and its rules hold as always, among them: **no capability built so far is removed**, every
capability is built once in the engine or the shell, nothing names one company, and every build is premium.

**History.** On 5 December the owner chose nine pieces from a brainstorm and the mock (`docs/mock/`). On 6 December a
second brainstorm changed the shape of the studio; for a short while pieces 3 to 9 were set aside here. The owner then
chose (6 December) to **build them in DTCKit after all, following the decisions of 6 December**, with **today's pages
as the owner's own documents**. The pieces below are therefore cut afresh from the 5 December list; the table at the end
says which old piece each comes from.

## What the owner wants

"What we have on the front page, organization page, the KPIs, the chargeback people, and ops KPI are all use cases...
When I give this dashboard for usage to a completely new user, they may not have any of this... a super premium,
world-class platform where a user can bring his creativity and imagination to create beautiful slides, beautiful
dashboards, and ideas into reality using this app."

**The first user** has data and wants something beautiful from it, without time, design skill or a creative eye:
someone with a spreadsheet or CSV who wants a beautiful dashboard to present; someone with a presentation who wants it
beautiful, or its figures as a dashboard; someone who wants a beautiful output from templates, their data and charts.

**Three ways in**: from scratch (by acting directly on the page), from a file (the studio makes it beautiful), and from a
file, edited, then turned into something else (a deck into a dashboard).

## The decisions these pieces follow (6 December, each chosen by the owner)

| Question | Decision |
|---|---|
| What the user sees first | **Their documents** as large tiles with live previews, a New button, a drop area when a file is dragged in. The web address opens on the owner's own documents |
| Today's pages | **The owner's own documents**: Organization becomes a presentation, Chargeback, People, Projects and Ops KPIs become dashboards. Nothing of them is hidden, made read-only or removed |
| How documents are grouped | **One list, folders optional**: newest first, with search and a filter by kind; a user who wants order makes folders (today's sections become folders); a document in no folder stays in the list |
| Dashboard and presentation | **Two kinds, linked**: "New dashboard" or "New presentation"; a dashboard's tile can stand on a slide and stays live |
| A spreadsheet uploaded for the first time | **Build it, then adjust**: a complete dashboard at once, by fixed rules (the right charts for the columns, a good layout); the user changes what they want |
| A presentation file uploaded | **The user chooses**: make this deck beautiful, or turn its figures into a dashboard |
| How free "make it beautiful" is | **May restructure, by fixed rules**: split a crowded slide in two, turn a long list into figures or steps, add a cover and a closing slide. Every change is listed and can be undone |
| What a template gives | **A look, a layout and an approach (a storyline)**, in the company's own design; the user changes anything afterwards |
| Where templates come from | Built in; the company's own; saved by a user from any document (layout and approach, no figures); taken from an uploaded deck |
| Gestures | **Drag to draw a table; drag a column onto the page to make a chart; click anywhere and type; move, resize and snap to guides**. By mouse and by touch |
| Placing things | Snap to a grid of twelve columns; objects never overlap unless the user lays them so |
| Joining | **When the user asks**: "Link with another file", pick the column, the studio proposes the best match; a third dashboard can draw on two others' data |
| A newer file | **The user's choice, per source**: add to the data or replace it; every document drawn from it follows |
| Files a user brings | spreadsheet, CSV, a presentation program, Markdown, HTML. **Documents and PDF are set aside** |
| How work leaves | Presented live, a presentation program, HTML (as today). No shared link, no editing together, in this phase |
| Help from a model | **Fixed rules decide**; a clear place is left where Madav.ai's model can hand the app a description to draw |
| Look | The theme of piece 1: the Madav house theme by default, the company's design over it; the first face follows the device |

## Built

1. **The theme** (5 December, pull request 93): a theme the user can replace, the Madav house theme as the default.
   Rules in `CLAUDE.md`, "The theme".
2. **One workspace document** (6 December, pull request 94): everything kept as one document with a version; sections
   made, named, ordered, hidden and removed in the app. Rules in `CLAUDE.md`, "The workspace"; contract in
   `docs/workspace-contract.md`.
3. **Your documents** (6 December, pull request 105): the front page is the user's documents, newest first, with search, a filter by
   kind, folders as chips and a New button; today's sections are the owner's first documents and their folders. The
   owner chose: Organization is **one presentation** (its page tiles stay as its contents); **the band stays on top and
   the figures turn in each document's preview**; a document of the user's own has **a live figures card**; **the old
   sections are folders**, each with a head (its question, a few of its figures, "New presentation here", "New
   dashboard here"). Rules in `CLAUDE.md`, "Your documents (the home)".
4. **Bring your figures** (6 December): one window to upload a file, paste cells or type figures, with what was read and
   each column's kind (month, grouping, figure added up, figure averaged, left out) changeable as icons; a file never seen
   becomes **a full dashboard at once** by fixed rules (the owner chose: lead figures with the change on the month before,
   the main figure by month, a ring for a grouping of six values or fewer, bars for longer ones, the main grouping by
   month stacked, a table); **a Sources window** (the owner chose: an icon on the home's tool row and on every dashboard
   from a file; **yours and the built-in ones**); **Link with another file** gives both: the other's figures added here,
   or **a new dashboard of the two** that follows a newer file of either. The gap was measured on three raw files
   (`docs/gap-bring-your-figures.md`, `tools/make-raw.py`) and seven fixed rules were added. Rules in `CLAUDE.md`,
   "Bring your figures".
5. **The studio frame** (6 December): on every document that can be changed (Chargeback, Projects, People, each block of
   Ops KPIs, a page from a file, My dashboard, a slide of the user's own), the documents and sources on the left, the page
   in the middle, an Add row on top and **the pane of the tile chosen docked on the right**. The owner chose: the frame on
   **every document that can be changed**, with an icon that folds it away (the Organization pages, slides kept by hand,
   stay as they were); the pane is **live on the page** (a change shows at once, Undo takes it back, the page is the
   preview; a new chart from the Add row is placed at once and chosen); the Add row on a dashboard offers **everything, as
   on a slide** (Figure, Chart, Table, Text, Picture, Link; under More: Heading, List, Steps, Statement, a figure or a table
   typed); a dashboard and a presentation are linked by **Put on a slide** (on every tile and in its pane: one of the
   user's slides or a new one, where the tile stays live). Rules in `CLAUDE.md`, "The studio frame".
6. **Making things by hand** (7 December, pull request 110): a strip of tools floats on the page, at its left edge (Select, Text, Table,
   Chart, Picture, Undo, Redo, Lay over), on a dashboard and on a slide alike. The owner chose: the strip **floats on the
   page** and the Add row stays; a page in rows **becomes a free canvas at the first gesture** (each tile kept where it
   showed; "In rows" gives rows back); **a column dropped on a chart is added to it** (a figure as a further measure, a
   grouping as its split), on empty space it makes a new chart by the fixed rules of piece 4; **tiles push aside, and
   Alt (or the strip's "Lay over") lays one over another**. A table is dragged out with the rows and columns the drag
   covers and typed or pasted into; a click with Text (or a double click on the page) types where it was; the chosen
   tile has eight handles, moves by its body, sizes with guides where its edges meet others', the arrows nudge it and
   Delete removes it; every step goes back with Ctrl+Z and forward with Ctrl+Shift+Z (fifty steps). Mouse and touch.
   Rules in `CLAUDE.md`, "Making things by hand".
7. **Writing a slide, and decks in** (7 December, pull request 111): a text's **format** (size, weight, alignment, a list or steps, its colour
   from the theme's or any colour) on **a bar that floats over the text while it is typed and in the pane**; **This slide**
   (the slide's own pane: four layouts of what stands on it, the ground of the slides, how this slide comes in); **a
   presentation holds the user's slides** (New presentation, an ordered set with a strip of thumbnails down the left: add,
   drag to reorder, take out, rename; Present shows it all; a single slide can be put into one); **a presentation file, a Markdown
   or an HTML file brought in** (the New menu or dropped on the home): "Make it beautiful" puts every slide in the company's
   template and, by fixed rules, shows a short list as tiles, numbered points as steps, splits a long list or table over
   slides, and turns a table of figures (or a chart's own figures) into a live chart, the table kept as a choice; every
   change listed and switched off or on later; its notes kept; or "Turn its figures into a dashboard". Rules in
   `CLAUDE.md`, "Writing a slide, and decks in".
8. **Templates** (7 December): a gallery of templates, **New > From a template** on the home (what it makes stands in the
   folder chosen), each drawn live from its description: a presentation as its first slide on its own ground (the slides
   turn under the pointer), a dashboard as the map of its tiles; a search, Presentations or Dashboards as a row of buttons,
   and its groups as chips. **The owner chose:** the built-in set covers **"Reviews, Projects, People, Money and operations"
   and any other an industry must have** (Sales and customers): seventeen presentations and six dashboards
   (`gallery/*.json`, in the order and groups of `gallery/index.json`); a template makes **one or the other**, a
   presentation or a dashboard; a presentation template carries **its ground and its transition**, which become the
   presentation's own; **the company's own come both ways**, a folder named in the company's settings
   (`"templates"`) and "Make it the company's" in the gallery, shared through the store. A template's detail shows its
   storyline (each slide's title and what to say there) or what each tile will show in words, its look, and Use this
   template: a presentation of its slides with their hint words and its notes, or a dashboard laid out by its tiles,
   filled by fixed rules from new figures (the Bring your figures window, its map laid out as the template) or from one of
   the user's sources. **Save as a template** on every presentation, slide (its words with each figure a dash, or its
   layout only) and dashboard (its tiles in roles, from the home's three dots, a slide's or a page's line, or Saved views),
   and **Keep its layouts as a template** when a deck is brought in. Download and Add a template file. A template is a
   description, never code, cleaned by the same rule in the build and the page. Rules in `CLAUDE.md`, "Templates".

9. **A place for Madav.ai, and proof** (7 December): the interface written down (`docs/assistant-interface.md`: a document,
   a page, a template and what an assistant hands over are descriptions) and **one entry point** where a description becomes
   a presentation, a dashboard or one tile on the document that shows, shown first as a card (a live preview, its lines, what
   is left out) and made only on **Draw**, with **Undo**. **The owner chose:** all three ways in (a call inside the page, a
   message from a page that holds the app, only from origins the company's settings list, and New > From a description)
   and **a panel to talk in**, "how Claude does with the sheets and whiteboard": docked on the right on every page and the
   home, a sheet from below on a phone; it makes **a presentation, a dashboard or one tile** and never changes what exists;
   it reads the page **with its figures**; who answers: the host page (Madav.ai), Claude inside the Claude artifact, and
   **Claude at the web address** (`functions/api/assist.js`, off until the owner adds a key in Cloudflare); the
   conversation kept per document (a part of the workspace), suggestions by fixed rules, a microphone. The proof: phone
   width, French and Spanish, the walkthrough on both companies and on an empty start, the documents up to date. Rules in
   `CLAUDE.md`, "A place for Madav.ai".

## To build, in this order

Each piece is merged on its own and shown to the owner. **Say at the start of each what will be visible in the app**: the
owner looked for the home page after piece 2 and found nothing new on screen.

**3. Your documents (the home).** *Built (see above).* The front page becomes the user's documents: every presentation and dashboard as a
large tile with a live preview, newest first, with search, a filter by kind (dashboard, presentation) and optional
folders. Today's pages are the owner's first documents (Organization as a presentation; Chargeback, People, Projects and
Ops KPIs as dashboards; My dashboard, the user's own slides and pages from files as documents too). A New button offers
"New dashboard", "New presentation" and "From a template"; a file dropped anywhere starts piece 4's path. Sections become
folders (piece 2's sections window is where they are made); the overlap of My dashboard, sections and pages from files
ends, because all of them are documents. **No address and no capability goes**: `#my-dashboard`, `#organization` and
every page keep working; the front page's figures and band stay available (a document's preview, or the folder's head).
"Make it yours" (name, logo, colours, fonts, slide template: Settings > Your company) is reachable from the home.

**4. Bring your figures.** *Built (see above).* Sources become things a user sees and manages: one screen to upload, paste or type; "what was
read", with each column's kind (month, grouping, figure) changeable; **build it, then adjust**: a file never seen becomes a
complete dashboard at once, by fixed rules that choose the figures that lead, the chart for each kind of column and a
good layout. The list of sources with Edit the figures, Newer file (add or replace) and **Link with another file** (a
join on a shared column, proposed, accepted by the user), so a third dashboard can draw on two others' data. Every
existing reader and rule is used as it is. **Measure the gap**: two or three raw spreadsheet files the portal has never seen,
put through this path, side by side with Chargeback; wherever the result is plainer, a fixed rule is missing.

**5. The studio frame.** *Built (see above).* One frame for making a document: documents and sources on the left, the page in the middle, the
format pane docked on the right (today's Add window and component window, as a pane), an Add row on top. A dashboard and
a presentation are two kinds, linked: a dashboard's tile placed on a slide stays live.

**6. Making things by hand.** *Built (see above).* Direct manipulation on the page, as Claude's whiteboard does it: a tool strip on the canvas;
**drag out a rectangle to draw a table** with the rows and columns the drag covers, then type or paste into it; **drag a
column from the sources panel onto the page to make a chart**; **click anywhere and type**; move, resize and snap to
guides on the twelve-column grid, with undo everywhere. By mouse and by touch. Windows remain only where a gesture cannot
say it (a chart's options).

**7. Writing a slide, and decks in.** *Built (see above).* *The owner's choices of 7 December:* the text's format **both** floating over the text
while it is typed and in the pane; **a deck holds your slides** (New presentation makes a deck, an ordered set of the
user's own slides with a strip of thumbnails down the left; an uploaded deck becomes one; the single slides kept before
stay as they are and can be added to a deck); "make it beautiful" may **also turn tables of figures into charts** (the
table kept as a choice), besides the template and splitting what is crowded, every change listed and undoable; the
colours offered are **the theme's, plus a picker**. A strip to format a text (size, weight, alignment, list, brand colour), the table
grid, layouts, the ground and the transition in the slide's pane, the strip of slides. **A presentation file uploaded**: the
user chooses "make it beautiful" (the same slides in the company's template, restructured by fixed rules where a slide
is crowded, every change listed and undoable) or "turn its figures into a dashboard". Markdown and HTML come in the same
way (headings become slide titles, lists become steps or tiles, tables become tables or charts).

**8. Templates.** *Built (see above).* A gallery of templates, each a look, a layout and an approach (a storyline), always wearing the
company's design: built-in ones (monthly review, project status, team overview, board update and the like), the
company's own, and any document saved as a template (its layout and approach, no figures), or the layouts of an uploaded
deck. A template is a description, never code.

**9. A place for Madav.ai, and proof.** *Built (see above).* No model is built. Write down the interface (a document, a page and an object
are descriptions) and add the one entry point where an assistant could hand the app a description to draw. Then the
proof: phone width, the three languages, the walkthrough on both companies and on an empty start for every new screen,
and the documents brought up to date.

## What must hold in every piece

- No capability is removed; screen 8 of the mock (`docs/mock/`) lists where each one lived in the first design.
- Pages are still made by scripts; suggestions and sentences are fixed rules.
- Nothing names one company; today's pages are data, not code.
- Every capability is built once, in the engine or the shell.
- Premium, as `CLAUDE.md` says: looked at in light and dark, wide and narrow, before it is shown.

## Where each piece comes from

| Piece here | From the 5 December list | What changed on 6 December |
|---|---|---|
| 3. Your documents | 3 (the example workspace) and 4 (the blank start) | The home is the user's documents, not a blank start; today's pages are the owner's own, not a read-only example |
| 4. Bring your figures | 5 (bring your figures) | Build it, then adjust; joining when asked; add or replace a newer file |
| 5. The studio frame | 6 (the studio) | Two kinds, linked, instead of "show as dashboard or slide" |
| 6. Making things by hand | (new) | The whiteboard gestures |
| 7. Writing a slide, and decks in | 7 (writing a slide) | A presentation file, Markdown or HTML uploaded and made beautiful |
| 8. Templates | (part of 4: layouts) | Look, layout and approach; four sources of templates |
| 9. A place for Madav.ai, and proof | 8 and 9 | Unchanged |

## Still open (to ask the owner when the piece comes)

- (Piece 8 answered the first gallery: the owner chose the groups; the storylines are in `gallery/`, to change as the owner wishes.)
