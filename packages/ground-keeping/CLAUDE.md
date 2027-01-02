# ground-keeping

What this part does: keeps a person's work, on this device and in a drive of their own, and gives it back as it was. It holds the browser's store and twenty-six smaller pieces today:

- this browser's database of a person's files and data sources, with what was typed and not saved yet (`src/ingest-browser-store-unsaved.ts`);
- the talk with the assistant, kept per document (`src/assist-talk-kept.ts`);
- the basket of what was collected while reading (`src/collect-read-kept.ts`);
- icons of one's own, with their one cleaner and their limits (`src/icons.ts`);
- which ideas were looked at or put away (`src/ideabox-kept-this-device.ts`);
- two small choices about a data source's sheet (`src/gridsheet-small-choices-kept.ts`);
- a saved copy of all the work in a drive: its parts, what is sent and when, a newer copy of another device, how it stands in words (`src/drive-saved-copy-parts.ts`);
- the one-time move of an old personal dashboard (`src/sendto-old-moved.ts`);
- how a large data source is cut in parts to be kept, and put together again (`src/sources-parts.ts`);
- a page's answers between two visits, and the last reading of each (`src/views-answers-kept-between.ts`);
- the name those answers are kept under, for a page made from a file (`src/sheet-name-page-answers.ts`);
- the looks used last on a table (`src/tcards-looks-used-last.ts`); a kept record told as a change of the work (`src/settings-kept-record-counts.ts`);
- a backup: which names go along, its form, what it counts, what is one, older names read (`src/documents-backup.ts`);
- the actions and the trail everyone shares: what is sent, how the store's answer is joined, what a refusal says (`src/shared-store.ts`);
- the company's theme shared through the store: what is sent and what is taken (`src/themes-company-theme-shared.ts`);
- a person's slides in this browser's database: a picture's key, a slide's text, all that an open database holds, the journal laid over it, pictures nobody names (`src/slides-database-read-written.ts`);
- two tabs: which places of a dashboard's tiles are one value, what stays of a slide deleted in one and changed in the other (`src/slides-two-tabs-joined.ts`);
- the one rule by which two tabs' work is joined, and what each tells the other of a change (`src/join.ts`);
- what is typed and not saved yet: when it is written, brought back and let go, and who is told as the page goes away (`src/unsaved-typed-kept.ts`);
- how each dashboard was left, for its next opening (`src/leftas-how-dashboard-left.ts`);
- the browser's database opened, the one place that opens one (`src/dbopen-browser-database-opened.ts`);
- everything a person keeps as one document, its way back, one from somebody else cleaned, its pieces and their mark (`src/workspace-one-document.ts`);
- documents put away, Archive and Recently deleted, with their days (`src/workspace-documents-put-away.ts`);
- earlier versions: how many, how they share their parts, and their keeping in the store's own act (`src/versions-earlier-kept.ts`); a person's own work carried to their other device (`src/mine-own-work-carried.ts`);
- the work in a drive, beside the saved copy: its kept record, a request's form, a refusal read, what the drive holds (`src/drive-work-saved-continued.ts`).

What holds for it:

- **What a person has saved opens the same.** The names things are kept under (`portal.…`), the names of a copy's parts in a drive (`partName`, `hash`) and the form of what is kept under them never change, not by a letter.
  `test/kept-names.test.ts`, for the database `test/kept-store.test.ts`, and the other `test/kept-*.test.ts` hold each, written out.
  A new name or a new form needs a way for what is kept already, and the owner's yes.
- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses no part of a higher tier, and names no page, store, database, network, clock or chance (`test/values-alone.test.ts`, `test/handed-in.test.ts`). A store is handed in as a question, `small()` or `visit()`, and asked each time.
- **A store may be full or refused.** Then asking for it, reading or writing stops with an error, so it is asked inside the very `try` that catches it, never before. Each piece says what it said before and loses nothing it holds (`test/stores.test.ts`, `test/store-windows.test.ts`).
- Nine pieces remember something between two calls: the basket what it read last, the ideas what they read once and which tiles stood at a place, the store what it read and wrote and whose typing it goes on with,
  the answers what they read and what waits to be written, the slides which key a picture has, the rule of two tabs all it heard, how a dashboard was left what this tab left, the typed words every keeper and who listens,
  the versions how many parts they named. So a page makes one set of each and keeps it.
- **As the page goes away the last words are sent and nothing is waited for** (`unsavedKept`): what is asked of the store, its order and every waiting point are the keeping. Not one is added, taken away or changed round (`test/typed-kept.test.ts` counts the turns).
- The answers read their database as they are made, before the first page is drawn: the old line makes them where it always did.
- **The name of a page's answers says all its lines are made of** (`pageAnswersNamed`). Whatever its lines come to read beside the rows goes into it in the same step: the same name for other lines shows old figures as today's.
  It is a kept form, letter by letter (`test/kept-page-name.test.ts`). The page's things are questions, asked at each call: they come after the script that makes it.
- The order of a source's parts is what is kept: a new list goes after those there are (`sourceParts`).
- **Two windows never take each other's work.** What another window wrote since is not written over (`keep` with `on`), and what an open one typed is given to no other. Two builds may be open side by side: what one tells the other, by a key, a lock or a slot, is a kept form too.
- **The rule of two tabs (`joinRules`) is made once for the page and brought in by no other file of the part**: it remembers what every other tab told it. It is asked at every nudge of a slide: no function in it is split, wrapped or asked once more.
  Its mark of eight places, its two signs and its sums are a kept form, and every number in it too (`test/two-tabs-forms.test.ts`).
- The store knows no screen and no source: how a source is cut (`sources`) and its earlier versions (`versions`) are handed in by name. It stands in the made script of the file reader, which the reader in the background has too.
- An old fault stands in `settle` on purpose (its note says it), and a test holds it; so do one in `join` of the shared store, one in `three` of the rule of two tabs (step 326), and one habit in `files` of the shared theme.
- What is sent to the shared store is half of a rule: the store has the other half (`old-studio/functions/api/store.js`), change the two together.
- **The sending is never here**: who signs in, calls, writes the settings in their order and opens the page afresh are the old lines. No test meets a real drive.
- What the small pieces keep is cleaned as it is read, and never read raw; the store gives a record back as it lies, and who asks for it cleans it. The cleaner of a piece in the basket and the rule of the ideas stand in other files: they are handed in by name, never brought in.
- A slide asks the ideas at every nudge, and `isPic` and `picKey` for what stands on it: the old file takes these two as they are (`var cvIsPic = …`). How many calls a nudge makes is held by an older check: a question more there is a call more each time.
- **Nothing here opens the slides' database or writes into it.** `all` is handed the open one and reads it in one act; what the page takes the database to hold is written into the records `from` is handed, before the cleaner is asked.
  When a slide is kept, and joined with another tab's, the old lines decide (`cvSave`, `cvSync`, the start, in `shell/slides.js`).
- A written time and the reader's own hours of a day are handed in (`SavedCopyAsk`).
- No answer changes without the owner: `test/old/stories.json`, `test/old/store.json` and `test/old/join.json` hold what the old Studio answered, also with a store that is full or refused. `test/browser.ts` is a browser without a page, for the store.
- Its checks: `node --test "packages/ground-keeping/test/*.test.ts"`
