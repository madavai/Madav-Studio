# The assistant's interface: a place for Madav.ai

Piece 9 of the studio (`docs/history/studio-plan.md`). **No model is built into the portal.** This page writes down how an
assistant (Claude, or Madav.ai when the portal is plugged into it) talks to the app: what it can read, what it can hand
over, and the one entry point where a description becomes a presentation, a dashboard or a tile.

The owner's choices (7 December 2026):

| Question | Chosen |
|---|---|
| Ways in | All three: a call inside the page, a message from the page that holds the app (only from origins the company lists), From a description (on the Templates screen's Bring a template since round step R4). And a panel to talk in, "how Claude does with the sheets and whiteboard" |
| What it makes | A presentation, a dashboard, or one tile added to the document that shows. It never changes what exists |
| Before it is made | Show it, then Draw: a preview with what is left out; one click draws it; Undo after |
| What it reads | The page with its figures |
| Who answers | The page that holds the app, when it says it answers (Madav.ai); the person's own model, when the app stands in Madav's window (28 December 2026); Claude inside the Claude artifact; Claude at the web address, once the owner switches it on |
| The panel | Docked on the right, on every page and the home; a tile's pane takes its place; a sheet from below on a phone |
| Extras | A microphone; the conversation kept per document (a part of the workspace; New conversation clears it); suggestions that fit the page, by fixed rules |

## Everything is a description

The app holds values and descriptions, never code. Four contracts say what each is:

| What | Its contract |
|---|---|
| A document: everything a user keeps, as one versioned document | `docs/workspace-contract.md` |
| A page of figures: its data, groupings, measures and standard tiles | `docs/data-contract.md`; `PORTAL.kpiHost.page` in `CLAUDE.md` |
| A template: a presentation's slides or a dashboard's tiles over roles | `docs/data-contract.md`, "Templates" |
| What an assistant hands over: a presentation, a dashboard or a tile | This page, "A description" |

## A description

One JSON object (`templates/assist.js`, `clean`; the same words are the `propose` tool's schema in
`templates/assistant.json`). `make` says what it is. Whatever is not understood is left out and said; a description is
refused only when nothing of it can be drawn, with a sentence that says why.

```json
{ "make": "deck", "title": "Quarter in review", "look": { "move": "fade" },
  "slides": [
    { "title": "Where we stand", "lead": "Three points", "say": "What the speaker says: the slide's notes",
      "parts": [ { "kind": "list", "w": 12, "text": "On time\nWithin plan\nTwo new teams" } ] },
    { "title": "Costs", "parts": [
      { "kind": "chart", "w": 8, "title": "Cost by quarter", "rows": [["Quarter", "Cost", "Plan"], ["Q1", 120, 110], ["Q2", 140, 130]] },
      { "kind": "fig", "w": 4, "title": "Total", "value": "260 k" } ] } ] }
```

- **A presentation** (`deck`): a title, up to 30 slides, each a title, an optional subtitle (`lead`), what to say (`say`,
  kept as the slide's notes) and up to 12 parts on twelve columns (`w`). A part is a heading (`head`), a text (`para`),
  a list, numbered `steps`, a statement (`quote`), a figure (`fig`: `value` as written), a `table` (`rows`), a `chart`
  (`rows`: the first column names each row, the others are figures; a chart with no column of figures stays a table)
  or a `link` (`to`: the key of a page of the portal). Its `look` is a transition of the show, by name: its
  slides wear the theme the reader chooses on the card (plan step S15: a row of themes, the default
  chosen), that theme's whole look; a `ground` a description still gives is left out and said. Each slide is drawn from its
  canvas (its parts laid in the theme's main area by the canvas's own rule); a chart's figures become a data set of the user's own and the chart is
  drawn live by the engine.
- **A dashboard** (`dashboard`): a title, then either `source` (the id of one of the user's data sets) or `columns` and
  `rows` (up to 20,000 rows of 40 columns; a month as `2026-03`). Its `tiles` (up to 16) each have a form, the figure it
  counts (`m`: a column's name, or `rows`), up to three groupings (`by`), a `split`, a `top` and a width. The figures
  are read by the fixed rules of Bring your figures; the tiles are laid out as described and filled from the figures'
  own columns (a template "by keys", `fill` in `views/lib/kpihost.js`); a tile whose figure or grouping the figures lack
  is left out and said. With no tiles, the portal's fixed rules build the whole dashboard.
- **One tile** (`tile`): added to the document that shows (a dashboard, a slide, a dashboard of sent tiles). `tile` holds a chart of
  the page's own figures (`form`, `m`, `by`, `split`, `top`, `target`, `w`, `title`), on a slide or a dashboard of sent tiles a chart
  of another page's figures (`from`: that page's key), or a part (`kind`, as a slide's part). The page's own rules check
  it (`assist.check` on `LIVE.eng`, in `views/lib/widgets.js`): a measure or grouping the page lacks is refused in words. A
  slide of one's own has no engine: the shell reads it and puts the part on its canvas (`slAssist` in `templates/shell.js`,
  plan step S15: what stands on it read as tiles, a chart of another page checked by that page's own engine, laid by the one
  rule of tiles on a slide, taken back by the card's Undo; refused in words while that slide's editing screen is open).

## The entry point and three ways in

Every way in ends at one entry point, `offer(description, from)` in `templates/assist.js`: the description is cleaned,
the shell looks at what it will really make (`plan` in `templates/shell.js`: a dashboard's figures read, a tile checked),
the panel opens with a **card**: a live preview drawn as the gallery draws a template, the lines of what it holds, what is
left out, and **Draw** and **Not now**. Nothing is made until the reader presses Draw (`make`); then the card says Drawn,
with Open and **Undo**, which takes it back (a presentation and its charts' data sets, a dashboard, a tile). The answer
is `{ made: true, what, key, title }` or `{ made: false, why }`.

1. **A call inside the page**: `PORTAL.assist.draw(description)` (a promise of that answer), `.read()` (what shows, with
   its figures), `.sources()` (every source of figures), `.source(id, rows)` (a data set's first rows),
   `.open()`, `.clean(description)`.
2. **A message from the page that holds the app**, only from an origin the company's settings list
   (`"assistant": { "hosts": [...] }`, `docs/company-settings.md`); every answer goes to that origin alone. Each message
   is `{ type: "portal.assist", op, id }`:

   | From the host | The app answers |
   |---|---|
   | (the app starts in a frame) | `{ op: "ready", v: 1 }` to each listed origin |
   | `hello` (`name`, `answers`: true when the host answers the panel's questions) | `{ op: "hello", ok, v, ops }` |
   | `read` | `{ op: "read", ok, result }`: what shows, with its figures |
   | `sources` | `{ op: "sources", ok, result }` |
   | `source` (`source`: an id, `rows`) | `{ op: "source", ok, result }` |
   | `draw` (`description`) | `{ op: "draw", ok, result }` once the reader has drawn it or said Not now |
   | `open` | the panel opens |
   | `answer` (`id` of an `ask`, `text`, optional `description`) | the answer stands in the panel, with a card for the description |

   When the host said it answers, a question typed in the panel goes to it as `{ op: "ask", id, text, history }`.
   A message from any other origin is not answered, and nothing in a downloaded file or for a viewer is.
3. **Paste a description** on the Templates screen (New presentation or New dashboard > Bring a template; round step R4; Ask the
   assistant stays on the home's New): a window where a description is pasted or its
   file dropped, shown with the same preview and lines, and drawn with Draw. "Show an example" fills in a presentation. A
   description pasted as people paste it (curly quotes, code fences, words around the object, a comma before a closing bracket)
   is read by one lenient rule (`loose`, before `clean`); Draw stays pressable while there is text, what cannot be drawn is said
   beside it, and a drawing the browser does not finish in 20 seconds is said.

## The panel

The sparkle in the bar opens it on every page and the home (`#portal-assist`, `#assist`), docked on the right; the page
makes room. In the studio frame a chosen tile's pane takes its place and the panel comes back when the pane closes;
below 1180px it lies over the page; on a phone it is a sheet from below. Not for a viewer, not in a file, not while
presenting.

- **Who answers** (`probe`): the host page when it said `answers`; in Madav's window the person's own model ("The person's own model in Madav" below); inside the Claude artifact, Claude
  (`window.claude.use("sample")`, with the four tools running in the page); at the web address, Claude through
  `/api/assist` once the owner has switched it on; else nobody, and the panel says so and points to Paste a description on the Templates screen.
- **The tools** an assistant has, and what it is told, are one file: `templates/assistant.json` (`read_page`,
  `list_sources`, `read_source`, `propose`). The page carries it (block `as-data`), and the build writes it beside the
  page (`site/assistant.json`) for the function. Change it there only.
- **The conversation** is kept per document in this browser (`portal.assist`, the workspace part `conversations`; up to 30
  documents and 40 messages each): what was asked, what was answered, and each card with whether it was drawn. When a
  card is drawn, the conversation goes along to the new document. New conversation clears it.
- **Suggestions** are fixed rules by the kind of page: on the home, a presentation of the latest figures, a dashboard,
  what the documents hold; on a dashboard, a chart of its first figure by its first grouping, what stands out, a
  presentation of the page; on a slide, three points, a presentation of five slides, what the slide says.
- **The microphone**: the Claude app's dictation inside the artifact, else the browser's own speech recognition where it
  has one, else no microphone.
- **What it reads**: the page with its figures (the owner's choice); the panel says so under the box. The figures go to
  the assistant only while someone asks.

## The person's own model in Madav

When the app is opened in Madav (the Madav Store), Create with Madav asks the model the person set there.

- **Where**: only in a frame at an address of Madav's (`http://<id>.localhost:<port>/`, `inMadav`). There the page loads Madav's connector,
  `madav-connector.js`, which the build writes beside the page as Madav gives it (`madav/madav-connector.js`, never changed here), and
  greets Madav (`hello`). Anywhere else nothing of it is loaded, asked or sent.
- **One question** (`askMadav`): `madav.model.ask(prompt, { schema })`. The model has no tools and remembers nothing, so all it may know
  goes with the question (`brief`), 50,000 characters at most: what it is told (`alone` in `templates/assistant.json`), the page that is
  open, the data sets with their columns, what was said before, the first rows of the data sets, the app's own pages of figures, and the
  person's words, last and always whole. The data sets the question is about give up to 60 rows, the others five. What has no room is left
  out from the end, and the question says so.
- **The answer** (`answerShape`) is a description of this page, flat, with `say` (the words to the person) and `make: "none"` for an answer
  in words alone. The door takes a shape of twelve levels and 8,000 characters at most. It is cleaned and shown like every other: a card,
  Draw, Undo. An answer that is no description, or holds nothing to draw, is said in words.
- **Figures are never invented**: the model is told so, and that the first rows are not the whole; over a data set it makes a dashboard, and
  the app counts.
- **A no is Madav's own sentence**, shown where the answer would be; when it is not allowed, with where the person allows it: the app's page in
  the Store, Permissions. The card (`madav.product.json`, `uses.model`) says why the app asks. No key is in the app.

## Claude at the web address

`functions/api/assist.js`, a Cloudflare Pages Function at `/api/assist`, behind Cloudflare Access.

- `GET /api/assist` -> `{ kind: "portal.assist", on, why }`. `POST` with `{ messages }` (the conversation in the Messages
  API's own form) -> `{ kind, content, stop_reason, model }`. The tools run in the page, which sends their results with
  the next request (up to eight rounds); nothing is kept by the function.
- **It is off until the owner switches it on**: in Cloudflare's dashboard, Workers & Pages > the project > Settings >
  Variables and Secrets > Add, type **Secret**, name `ANTHROPIC_API_KEY`, the key from the Claude Console as its value.
  The key is never written in the repository, never asked for in a chat, and never reaches the page. Then deploy again
  (or wait for the next deployment) and the panel says "Claude".
- The request names the model in the function (`MODEL`), asks for the server's own fallback when a request is declined,
  and keeps a thinking block that no longer fits out of the conversation instead of failing.
- Who may ask: an editor, by the roles as the page holds them (`site/roles.json`, the rule of `functions/api/store.js`);
  with both lists empty everyone is. Another site cannot ask. A conversation is checked (who speaks, the kinds of blocks,
  sizes, and only the four tools) before it is sent. A refused key, a busy service or one out of reach is said in words;
  the key is never sent back.

## What is checked

- `tests/test_assist.py`: the tools and what the assistant is told (one file, no company named, written beside the
  page as it is), the block `as-data` and its hosts, no key anywhere, the panel not in a downloaded file, and
  `tools/check-assist.mjs`.
- `tools/check-assist.mjs`: the function against stand-ins for Cloudflare and the API (off without the key, the request
  it sends, a tool's round trip, refusals, roles, errors in words) and the page's rule for a description run in Node
  (what is left out and said, the limits, hostile values, the origins kept).
- `tools/check-assist.mjs` and the walkthrough's block "Create with Madav in Madav's window": the app in a frame of a stand-in Madav with the
  real connector: a presentation, words alone, a shape that is none, Madav's sentences; and nothing of it anywhere else.
- The walkthrough (`tools/check-served.js`, block "piece 9", on both companies): the panel, Claude inside the artifact
  with the four tools (a stand-in sampler), a presentation proposed, drawn, kept in the workspace and taken back, a tile
  checked by the page's rules, drawn and taken back, refusals, From a description making a dashboard laid out as
  described, the studio frame, the web address (a stand-in function), a listed host page and an unlisted one, a phone,
  French and Spanish. `tools/check-start.js`: the panel on an empty start, a presentation drawn from nothing, a tile
  refused on a page with no figures, and only the pages that exist read and linked.

## What it does not do

- It builds no model and decides nothing by itself: what an assistant hands over is shown first and drawn only by the
  reader's click; every rule that makes a page from figures is still a fixed rule.
- It changes nothing that exists: it makes a new presentation, a new dashboard, or adds one tile.
- A viewer has no panel; a downloaded file carries none of it (`#shell-assist` is not part of a file).
- It is not a lock: the roles are a convenience of the page; who may open the app at all is Cloudflare Access's list.
