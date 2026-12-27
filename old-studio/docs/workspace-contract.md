# The workspace document

Everything a user keeps is described by **one document with a version**. Today it is written to the browser; later
Madav.ai stores the same document for an account, without a rewrite of the app. This file is the contract: the shape of
the document and the rules for reading and writing it. The code is `templates/workspace.js` (`PORTAL.workspace`).

The document holds **values and descriptions only, never code**: a KPI, a component, a page from a file, a slide and a
theme are all descriptions the app draws. It holds no figure of the build's own data: only what the user brought or made.

## The interface

| Call | What it does |
|---|---|
| `PORTAL.workspace.read()` | A promise of the whole document, put together from what is kept |
| `PORTAL.workspace.write(doc)` | Everything kept here is replaced by what the document holds. The records are written first: if the browser will not keep them, nothing else changes. The page is then opened afresh by the caller |
| `PORTAL.workspace.apart(doc)` | A document taken apart into what is written back (`local`, `kept`, `head`), or nothing when it is no workspace. A backup made before the workspace had a document (`kind: "portal.backup"`) is read the same way |
| `PORTAL.workspace.watch(fn)` | `fn(head)` is called a moment (400 ms) after anything of the workspace changed. **This is where an account listens**: on a change it reads the document and stores it |
| `PORTAL.workspace.head()` | Which workspace this is: `v`, `id`, `name`, `made`, `changed`, `sections` |
| `PORTAL.workspace.sections` | The front page's sections as the user arranged them (below) |
| `PORTAL.workspace.shelf` | The documents put away (plan step S12b): `read()`, `keep(shelf)` (whole or not at all), `left(entry, now)` (the days a deleted one still has) and `sweep(now)` (what is past its seven days is removed, by the clock handed in; it gives back what went). What a kind of document takes out and puts back is the shell's (`PORTAL.shell.shelf`) |

Settings > Back up writes this document as a file; Restore reads it (and the older backup).

## The shape

```json
{
  "kind": "portal.workspace",
  "v": 1,
  "id": "k3x9a2bq",
  "name": "",
  "made": "2026-12-06T00:28:44.589Z",
  "changed": "2026-12-06T00:31:02.120Z",
  "when": "2026-12-06T00:31:05.000Z",
  "app": "the product's name, as the build gives it",
  "sections": { "order": [], "own": [], "hidden": [], "place": {} },
  "company": {}, "themes": {}, "pages": [], "slides": [], "canvas": {}, "layouts": [],
  "decks": [], "shelf": { "v": 1, "archived": [], "deleted": [] },
  "arrangements": {}, "measures": {}, "filters": {}, "bookmarks": [],
  "labels": {}, "show": {}, "notes": {}, "story": {},
  "actions": [], "activity": [], "slideviews": {},
  "settings": { "text": {}, "face": "light", "language": "fr" },
  "datasets": {}, "files": {}, "more": {}
}
```

A part that the user has not used yet is left out. `when` is the moment the document was put together.

| Part | Holds | Kept in the browser as |
|---|---|---|
| `id`, `name`, `made`, `changed`, `sections` | The head: which workspace this is and its sections | `portal.workspace` |
| `company` | Names, brand colours and the canvases of the default design theme (a slide plan kept before plan step S9 is carried into them); see `docs/company-settings.md` (a look of the app it held before 9 December 2026, `theme`, is read without it) | `portal.company` |
| `admin` | Settings > Admin Control (plan step OL0): the surfaces each capability of the core engine's one table is switched off on, `{ "<capability>": ["slides" \| "dashboards"] }`; nothing for what is on; see `docs/company-settings.md` | `portal.admin` |
| `site` | Settings > Web address (step DM2): the app's own web address an editor set, `{ "address": "https://…" }` (present is set, also when empty); a document made before step TH-F may hold the foot's words beside it (`foot`), carried once into the default theme's `file` as the page opens; cleaned by `PORTAL.brand.site.clean`; see `docs/company-settings.md` | `portal.site` |
| `themes` | Every design theme other than the default, under its own name (`{ def, list: [{ id, name, co }] }`: `co` holds its values as `company` holds the default's); each one's files are the record `theme:<id>` in `files` | `portal.themes` |
| `pages` | The list of pages made from files (id, title); each one's table is in `datasets` | `portal.pages` |
| `slides` | The list of the user's slides (id, title, subtitle, the theme it wears: `theme`); what stands on each is in `canvas`. A title may be empty (plan step S12, decision 340: the slide is named "New slide" until one is typed) | `portal.slides` |
| `canvas` | What stands on each of the user's slides (`{ v: 1, slides: { "<id>": { objs, own?, bg?, pic?, of? } } }`: objects placed in inches, `docs/canvas-contract.md`; `pic` a slide's own ground picture, kept inside it, since plan step S12c); a slide made before the canvas is carried into it from its arrangement (`arrangements`, `slide-<id>`) once, at boot, and that arrangement is then removed (step D3 of `docs/plan-editor.md`, decision 650); a record under `page-<route>` (the layout of a built-in page laid out as a slide, step S11b, until step CL8) is left unread | `portal.canvas` |
| `layouts` | (Kept before step NW1, observation 489: carried along, read and written by nothing any more.) Slides kept as layouts: `{ id, name, objs, at }`, what stood on the slide as objects and the main area it stood in (plan step S12; one kept before as the engine's `items` is carried into objects the first time the New slide window opens) | `portal.slide-layouts` |
| `decks` | The user's presentations of several slides (id, title, its slides in order, the file it came from, the changes of "Make it beautiful" taken back; since plan step S12d its own `cover` and `closing`, each a canvas with the theme it was copied from, `th`, and `off` when it was deleted: `docs/canvas-contract.md`); the file's slides as read are a record, `deck:<id>` | `portal.decks` |
| `shelf` | The documents of the home put away (plan step S12b; the owner's observation 28e): `{ v: 1, archived: [{ key, kind, name, note, when, doc }], deleted: [the same] }`. An archived one stays for as long as the user likes; a deleted one for seven days, after which it is removed the next time the app is opened. `doc` is the document whole, as values (a presentation: its record, its slides' lines, their canvases, notes, captions and transitions, its folder and its tile's icon), taken out of the parts above while it is put away and put back by Unarchive or Restore | `portal.shelf` |
| `templates` | The user's own templates (piece 8), brought in from a file: each a presentation as a description, its layout and approach, never a figure (`templates/gallery.js`); a dashboard's, kept before step NW1, is carried along unread | `portal.templates` |
| `conversations` | The conversation with the assistant, one per document (piece 9): what the reader asked and what was answered, and each description it handed over with whether it was drawn (a description of a chart or a dashboard carries the figures it was written with; what the assistant read to write it is not kept); "New conversation" clears it (`templates/assist.js`) | `portal.assist` |
| `arrangements` | Per page, block or slide: its saved views, each with tiles, filters, tab and comparison (a slide kept one before its canvas: carried into its canvas at boot and removed since plan step D3) | `portal.widgets` |
| `measures` | Named measures, per page | `portal.measures` |
| `filters` | The filters a page opens with | `portal.saved-filters` |
| `bookmarks` | Bookmarks kept before saved views (carried over) | `portal.bookmarks` |
| `labels` | Names of pages, sections and tiles changed by the user | `portal-labels` |
| `show` | The presentation's options: transitions, ground, speed | `portal.show` |
| `notes`, `story` | Speaker notes and captions, per page | `portal.notes`, `portal.story` |
| `slideviews` | Per slide of one's own, its saved views (plan step U9): `{ "<slide id>": [{ id, name, f, d }] }`, `f` the filters a click set on the charts of each page that stand on it (`{ months, F }` by name, the shape of a dashboard's saved filters), `d` each chart's head changed for the moment, by the chart's id (`templates/views/lib/widgets/sviews.js`) | `portal.slide-views` |
| `actions`, `activity` | Actions and decisions, the activity of this browser | `portal.actions`, `portal.trail` |
| `settings` | `text` (size, weight, font), `face` (light or dark), `language` (the tour and its `portal.tour` deleted, step CS1) | `portal-prefs`, `portal-theme`, `portal.lang` |
| `datasets` | Records by name: an uploaded file per kind (`chargeback`, `team`, `plan`, `chr`, `inc`, `budget`) and a table per page from a file (`page:<id>`) | IndexedDB |
| `files` | The design themes' own files: logos, emblem, a cover's and a closing slide's file, pictures (the default theme's `company`, every other theme's `theme:<id>`; a slide template kept before step D2 of `docs/plan-editor.md` is dropped at its next save); since step DT2 (observation 430) also a waiting theme's band, `hero` inside its `theme:<id>` (the built-in look's under `theme:std`), while the default theme's band is the record `hero` among `datasets`, as the band always was; a template of a slide file's slides, `tpl:<id>` (round step R7) | IndexedDB |
| `more` | Anything else kept under a name that begins `dtc-` or `portal-`, as the text it is (among them `portal.docicons`: the icon of the one picker chosen for a document's tile, step S11c; `portal.one-place`: the slides that stood in a section were carried into "My slides", round step R2; `portal.open-line`: the ids of the old slides looked at for the words "Open <dashboard>" they had lost, step HF10) | that name |

**`more` is the rule that keeps the contract open**: a later feature that keeps something under such a name is carried
by the document without any work. When it deserves a name of its own, it gets a line in `PARTS` (and here); a document
written before still reads, because a part is looked for under its name first and under `more` second.

Never part of the document (this device or this visit only): `portal-normal`, `portal-whole`, `portal.apart`, `portal.bm-go`, `portal.wall`, `portal.presenter`,
`portal.recent` (when each document was last opened here, for the home's "newest first"), `portal.studio` (the studio frame
folded away or shown on this device), `portal.tpl-company` (this device's copy of the company's templates the shared store
holds: the store's, not the user's) and `portal.editor` (the editing screen's Rulers, the unit its lengths are said in since plan step
S15b (`units`: inches, centimetres or points), Grid for a theme and for a slide, Sample content, the panel open or shut, and the
banners put away: `templates/editor.js`) and `portal.icon-last` (the style, weight and colour
chosen last in the one icon picker, which the next icon starts from: `templates/icons.js`, step S11c) and `portal.panel` (which
cards of the editing screen's panel a reader folded or opened, per kind of panel: `templates/panel.js`, round step R3) and `portal.colour-last` (the colours taken lately in the Colours window, newest first, twelve at most: `templates/shell.js`, round step R19) and `portal.dividers` (the widths the app's dividers were dragged to, by
name: the editing screen's strip and panel, the Add a KPI window's options; `PORTAL.divider` in `templates/shell.js`, step N6). The editing screen's took the place of `portal.theme-screen`
(the old theme screen taking the whole window, where its divider stood and With content or Empty layout), which plan step D1
deleted with that screen: the editing screen carries it once as the page opens (an empty layout is Sample content off, unless
the editing screen has a choice of its own) and removes it; `tools/check-workspace.mjs` checks it.
`portal.watch` (a source's watched folder: on, the folder's name, autopilot, Replace or Add, the last pick-up, the files never to take;
the folder's handle itself in a store of its own, `portal-watch`: `templates/shell/watched.js`, plan step U12) is this device's too.

## Sections

The front page's block of sections (`sx-data`) is the page's, empty as it is built: the build's own sections left with the
built-in pages in step CL8. The user's own sections are laid into it **by one fixed rule**, before anything reads the block:

1. the user's **own** sections are added (`{ id: "sec-…", name, ask }`, up to 48 since step N9);
2. the **order** kept is followed; whatever it does not name comes after it.

With nothing arranged the block stays the page's, byte for byte. The part `hidden` (the build's sections switched off, until
step CL8) is kept empty, so the document keeps its shape; one a document still holds is left unread, and so is the browser's
`portal.hidden` (the hidden pages of the build), which is removed as the app starts.

`place` says where a slide or a page of the user's own stands (`"slide-<id>"` or `"page-<id>"` to a section's id). **A slide
lives in one place** (round step R2): one with no place stands nowhere but by itself (a document of its own on the home) or in
its presentation; the older rule "a slide with no place stands in the first section that holds tiles" is gone, and the slides
that stood in a section by it were carried once into a presentation "My slides" (marked by `portal.one-place`, carried under
`more`). A page from a file with no place is on My dashboard only (it is always listed there). What stood in a section that is removed goes back to where it stands by itself.

**Sections are the folders of the documents home** (piece 3 of the studio). The value `"none"` is no folder (a slide or a
document taken out of every folder). A key `"doc-<id>"` (a section of the build as its own document, until step CL8) is no key
any more: a place, a folder, a shelf entry or a recent entry kept under one is dropped as it is read (`PLACED`).
`sections.opened(key)` reads when a document was last opened on this device, `sections.opened(key, true)` writes it.

**Folders (step N9).** The user's own sections are the home's folders, each `{ id, name, ask, c?, in?, k? }` (up to 48; `c` a colour
`#RRGGBB`, none the default; `k` the list of the home it was made under, `data`, `dashboard` or `presentation`, none under All or before step HO2; `in` the folder it stands in, never itself or one below it, six deep at most). Which folder a document stands in is `file` (`{ key: "sec-…" | "none" }`; a data source by its tile's key, `data-<id>`, since step HO2); a presentation or a page from a file
whose `place` is a folder of one's own stands there unless `file` says otherwise; a slide's `place` is never its folder. `fv: 1` says
the carry of a workspace kept before N9 was made (a document whose `place` is a folder of one's own is filed there). `lay` also writes `folders` (`{ list, file }`) into the front page's block, so a
file of the whole portal shows them read-only. The folders are made, named, coloured, nested, ordered and deleted on the home's row of
folder cards.

## Rules

- **The version** (`v`) rises when a part changes its meaning. A document with a higher version than the app knows is
  refused in words; a lower one is read and carried over in `apart`.
- **What is read is cleaned** by the same rule as what is kept (`sound`): ids by their pattern, names cut to length, no
  markup. A tool that reads its part cleans it again as it always did; the document adds no trust.
- **A downloaded file has no workspace**: it carries the sections, slides and arrangements it was saved with.
- **A viewer** reads and changes nothing.
- **Nothing is sent anywhere.** The shared store keeps what it kept before (actions, activity, the company's settings):
  see `CLAUDE.md`, "The shared store".
