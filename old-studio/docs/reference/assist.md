# The assistant: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/assist.md`.

## A place for Madav.ai (the assistant)

The owner (7 December 2026, `docs/history/studio-plan.md`, piece 9; chosen: "all three" ways in and "the simplicity and the interface,
how Claude does with the sheets and whiteboard, where a user can also talk to Claude and build it"; "presentation, dashboard,
one tile"; "show it, then Draw"; "with its figures"; "also Claude at the web address"; "docked on the right"; "all three" extras):
**no model is built; an assistant hands the app a description, the app shows it, and the reader draws it.** The contract is
`docs/assistant-interface.md`; the code is `templates/assist.js` (`PORTAL.assist`, its own script `#shell-assist`, not in a
downloaded file) and the shell's kit (`asRead`, `asSources`, `asSource`, `asPlan`, `asMake`, `KIT` in `shell/`).

- **A description is values, never code** (`clean` in `assist.js`; the `propose` tool's schema in `templates/assistant.json`):
  `make` is `deck` (slides of parts, a look), `dashboard` (a source, or columns and rows, and tiles) or `tile` (one chart or
  part added to the document that shows). What is not understood is left out and said; it is refused only when nothing can
  be drawn. **It never changes what exists.** A new kind of part or form is a line of `KINDS`, `DASH` or `TILE` there, of the
  schema, and of the words (`FORM`, `PART`).
- **One entry point** (`offer`): cleaned, looked at by the page (`plan`: a dashboard's figures read by the rules of Bring your
  figures and laid out by a template "by keys", `fill` in `kpihost.js`; a tile checked by the engine, `assist` on `LIVE.eng`
  in `widgets/`), shown as a **card** (a live preview drawn as the gallery draws, its lines, what is left out, Draw, Not
  now), made only on Draw (`make`), taken back by **Undo**. A presentation's charts become data sets of the user's own;
  what to say becomes each slide's notes; its transition becomes the presentation's. **A presentation's card holds the row of themes**
  (the default chosen; the owner's observation 16b): its slides wear the theme chosen, each drawn from its canvas (plan step S15); a
  ground a description gives is left out and said. **A tile on a slide of one's own** goes through the shell's adapter (`slAssist`,
  returned by `asEng` where the page has no engine): what stands on the slide read as tiles, a part or a chart of another page put on
  its canvas by `slOn`, taken back by the card's Undo.
- **Three ways in**: `PORTAL.assist.draw/read/sources/source/open` in the page; a message `{ type: "portal.assist", op }` from
  a page that holds the app, **only from an origin listed in the company's settings** (`"assistant": { "hosts" }`,
  `engine/company.py`, `HOST`; the same rule in the page), answered to that origin alone; and **Paste a description** on the
  Templates screen's Bring a template (`fromWindow` hosted there since round step R4, `#as-win`), and New > Create with Madav on the home (step N2: the assistant is named Madav wherever the app names it; its "switched off" words wait for the owner, observation 67).
- **The panel** (`#assist`; its bar icon `#portal-assist` is off the bar and hidden since step N2: the panel opens from New > Create with Madav and stays docked from page to page this visit until closed; `mount`, `paint`, `paintCard`, `suggest`): docked on the right on every page and
  the home, the page making room; below 1180px over the page; a sheet from
  below on a phone. **Who answers** (`probe`): the host page when it says it answers; Claude inside the Claude artifact
  (`claude.use("sample")`, the tools running in the page); Claude at the web address once the owner switches it on; else
  nobody; since step AS1 who answers is never shown (no status line, no sentence). **The conversation is kept per document** (`portal.assist`, the workspace part `conversations`; it
  follows a card to the document drawn); **suggestions are fixed rules** by the kind of page; **a microphone** (the Claude
  app's dictation, else the browser's). It reads the page **with its figures**, and says so. Not for a viewer, not in a file,
  not while presenting. **This is not the search the owner removed on 4 December**: that was asking the portal's own rules in
  words; this is an assistant the owner chose on 7 December.
- **The panel as the slides' right pane (step AS1, observation 289)**: the owner, 16 December 2026: "On the top section highlighted,
  replace that with the mother logo. In the center of the assistant, also remove all of that and replace with the big Yum logo
  breathing slowly. This right panel, make it expandable in width... I would prefer to have a similar approach. Very similar to the
  right panel in slides"; on being switched off: "Dont add any line. No one is using it yet". So the panel is the slides' floating
  pane, one component (`.fl-pane`, its head `.fl-ph`, shared with `.ed-pane` / `.ed-ph`): 12 px from the bar, the right edge and the
  bottom, border, corner, resting shadow; on a phone the same sheet, 8 px from the edges. Its width is the app's one divider
  (`PORTAL.divider` "assist-panel", `#as-dv`, at its left edge): 380 to half the window, by the pointer and the keys, kept on this
  device (`portal.dividers`), written to the root as `--as-pw`, the page making room (through `PORTAL.sidePane`, the one side panel of
  every panel docked on the right: `docs/reference/ui.md`). Its head: the app's mark (`PORTAL.mark`, the
  company setting `mark`, never a copied file), then the name; no status line. Its empty middle: only the big mark, breathing slowly
  (a swell and a glow, five seconds a breath; still under reduced motion); a company with no mark keeps the sparkle in its tile there.
  The top bar's assistant button (`#portal-assist`, hidden since N2) wears the mark too (the owner: "Yes, the M there too").
  No line about who answers or about being switched off, anywhere; the reply to a send that nobody answers stays as before. Never put
  `.ed-pane` on the assistant (the editing screen finds its pane by that class).
- **What an assistant is told and its tools are one file**, `templates/assistant.json`: the page carries it (block `as-data`,
  `engine/build/assist.py`) and the build writes it beside the page (`site/assistant.json`) for the function. Change it there.
- **Claude at the web address** is `functions/api/assist.js` (`/api/assist`): **off until the owner adds a secret named
  `ANTHROPIC_API_KEY` in Cloudflare** (never in the repository, never in a chat, never in the page); an editor's only by the
  roles; another site cannot ask; a conversation is checked before it is sent; errors in words, the key never sent back. The
  model is named once, in that file (`MODEL`).
- `tests/test_assist.py`, `tools/check-assist.mjs`, the walkthrough block "piece 9" and `tools/check-start.js`
  check it. Every new text of it speaks French and Spanish (`WORDS`, `PATS`; a card's line is a frame round the names).

## The person's own model in Madav (card 21 of the Madav Store, 28 December 2026)
The owner: "The user has an option called 'Ask Create with Mother' and enters this prompt. The model does the work and creates a data source,
a dashboard, or a presentation in the app"; "Start simple"; and first "ensure the model integration works ... before we focus on the UI feel".
So this step is the model alone: the preview and Draw stay as they were. When the app stands in Madav's window (a frame at
`http://<id>.localhost:<port>/`, `inMadav` in `templates/assist.js`), the panel's question goes to the model the person set in Madav, through
Madav's own connector, which the page loads there and nowhere else: a page that is not Madav's never gets a question, since the question
carries the person's figures. `madav/madav-connector.js` is copied as it is from the Madav Product Kit and written beside the page by
`connector` in `engine/build/assist.py`; the page as one file never carries it. The model has no tools: `brief` puts together what it may
know, `answerShape` asks for a description with `say` beside it, and `clean`, `prepare` and the card do the rest as for every assistant. The
line under the box says there that the data sets are sent too. A no is Madav's own sentence as it is, with where to allow it. In full:
`docs/assistant-interface.md`, "The person's own model in Madav".

## Who asks the assistant (plan step PF0, 18 December 2026; the deep review's S3)
The function takes who is asking from `who(request, env)`, the store's own rule (one text in both files, `docs/reference/company.md`,
"The store's doors"): with the host's two settings set, a request without a sound token gets no answer (401) and the key is not
spent; the roles are then asked about the token's person, whatever a header says. `tools/check-assist.mjs` holds it.

## A meter on the owner's key (step SEC, 19 December 2026; the deep review's S6)
Each person may ask the assistant so many times a day: `PER_DAY` (300) in `functions/api/assist.js`, or the plain setting
`ASSIST_PER_DAY` of the Pages project (a whole number from 1 to 5000; not a secret, never in a chat). The count is kept in the shared
store where one is bound (`DTC_STORE`, key `assist:meter:<day>:<hash>`, two days), else in the address's memory; under a hash of the
address, never the address, and the same hash goes to the API as `metadata.user_id`. Past the limit the request is refused (429) before
the key is spent, in a sentence of the word list: "You have asked the assistant as often as one person may in a day. It answers again
tomorrow." A tool's answer is words alone (a string, or text blocks): a picture or a document inside one is refused. Not changed and
why: the body's limit (1.5 MB; the page's tools' answers are the rows a page reads) and invented assistant turns (the function keeps
nothing between requests, by design). `tools/check-assist.mjs` holds the meter, the hash, the setting and the words.
