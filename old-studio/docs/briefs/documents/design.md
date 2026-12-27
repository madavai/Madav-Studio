## The design

**One sentence**: a document is one long text with things standing in it, laid out on pages, opened in the editing screen of slides and
dashboards, drawn and changed by the engines they use.

### What is built, what is there

| Piece | Today | For Documents |
|---|---|---|
| The table of tools and Admin Control (`templates/core.js`, `register.json`) | three surfaces | a fourth, Documents |
| The editing screen (`templates/editor/`) | slides, a design theme, a dashboard, the home's band | used: a document opens as a dashboard does, its own store standing in for the slides' (`dashSL`, `heroSL` are the models) |
| Typing (`editor/typing.js`) | caret, words chosen across paragraphs, Undo by words, lists, other keyboards | used; the limit of 2,000 letters lifted for documents alone |
| A paragraph (`canvas/model.js`: `paras`, `runs`, `pf`, `mk`) | words, looks, indents, numbers | used; new: a style of its own, a thing in it |
| The rail, the right panel, the one table engine, the one chart engine, blocks, figures, filters | on slides and dashboards | used |
| Page size, footer, page number, cover, ground, logo, fonts, colours | in the design theme | used |
| Print, PDF, the downloaded page, versions, find, templates, Send to | one of each | used, each taught to read a document |
| **A text that goes on from page to page** | none | **new** (`canvas/flow.js`) |
| **A thing between two paragraphs, words around it** | none | **new** (the same file) |
| **Reading and writing a word processor's file** | a presentation's file | **new** for the text part, on the same ground (`wordread.js`, `wordfile.js`) |

### How a document is made

In the code a document is a **folio** (the word `document` is taken by the home's files); on the screen it is always "document".

- **Its record** `folio:<id>` stands in the browser's store where large data sources stand, never in the small one: a long text does not fit
  there. The list of names is small and stands with the lists of slides and dashboards. Both go through one cleaner, `PORTAL.flow.clean`, and the shared store's rule beside it.
- **Its values**: `{ v, title, theme, page: { w, h, m }, paras: [...], objs: [...], filt }`. `paras` are the canvas's own paragraphs. A
  thing in the text is a paragraph whose words are one stand-in letter and which names an object of `objs`; so choosing, cutting, Undo and
  paste treat it as a letter and nothing in the typing engine has to know of charts. `objs` are the canvas's own objects, live figures and
  charts as references, never a copy.
- **Its pages** are not kept, they are worked out: `PORTAL.flow.pages(heights, page)` is a rule of values, given the heights the browser
  measured. A change works out the pages from its paragraph on.
- **On the screen** it stays one text for the browser, so the caret and the choice cross pages by themselves. The sheets stand behind it;
  the room between two pages is an element inside the text of the kind a list's number is today, which the typing engine passes over (`skip` in `typing.js`).
- **The files** are read and written by rules without a screen: bytes in, a document's values out, and back. They are checked in Node.

### Decided here, for the owner to correct

- **Always live** (his word, 25 December): a figure follows its data; a PDF, a word processor's file and a signed copy keep those of the day.
- **Later, on his word (25 December)**: footnotes, captions, and an imported file that looks exactly the same (DOC20, which needs the footnotes).
  Until then a file comes in with all its content and a close look. **Dropped for now**: importing a PDF. Saving as a PDF stays.
- The typing engine is not copied. Where a document needs more of it, the slide's text gets it too, or a switch says who has it.
- Nothing from outside is taken in: no editor, no reader of files of someone else.

### Where it can go wrong

1. **Typing on pages** (DOC3a to DOC4c). Measured so far: 100,000 letters in one text without pages, about 16 ms a letter, on a computer. Not
   measured: with pages, with charts, on a phone, saving. DOC4c is a trial of its own that ends with a yes or no; nothing is built on it before the yes.
2. **A file of others** (DOC18a to DOC19b). Its content has to arrive whole; its look comes close, and what differs is said.
3. **The slides' files change at the same time** (`templates/editor/`, `templates/canvas/`). Documents gets files of its own (`flow.js`,
   `folio.js`, `folios.js`); a step names the lines it needs in a shared file, and the merges go one at a time.

### The order, and when it starts

- **Up to the trial DOC4c** most steps go one after the other: they touch the same files, and each stands on the one before.
- **Beside them**, from DOC2a on, the reader of a word processor's file (DOC18a, DOC18b): new files that meet nobody.
- **After DOC5a** many steps are free at once; no more than three of those that write in `flow.js` and `folio.js`.
- **A step is one session.** None is larger than medium. One that proves too large is cut early, at a point where what is merged works by itself.
- **When it starts (the owner, 25 December 2026)**: "Don't start anything. Let's approve the plan and keep it ready [...] I want to start these new projects
  after the data topic is completed." So: after the data topic and the fixes of what exists are done, and on his "start building".

