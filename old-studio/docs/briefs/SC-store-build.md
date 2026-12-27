# SC-store with DM1: build notes (section 17.2)

Brief: `docs/briefs/SC-store.md` (on the shared branch). Branch `claude/s17-SC-store`. Decisions 4550 to 4569 (below).

## Where things are
- `objects/rules.js`: the one text of the objects' rules (company object: each action a row, indexed by its change time; person object:
  documents in parts). Run by the host's Worker (`objects/store-object.js`, `objects/wrangler.toml`) and by `tools/check-store.mjs`.
- `functions/api/store.js`: with `STORE_OBJECTS` bound, `objectsAsk` (company lists, `since`/`before`) and `mineAsk` (`?mine=`, `?pic=`);
  with no binding every call is answered from the one key exactly as before.
- `templates/shell/shared.js`: the page's `shSend`/`shTake`/`shJoin` (changes only), `shOlder` (Show older ones in the Actions window).
- `templates/shell/mine.js` (a shell part before `shared.js`, which ends the shell's closure): `MINE`, a person's own work carried.
- `functions/api/store.js` `seedOnce`: what the one key held carried into the objects once.
- Checks: `tools/check-store.mjs` (the objects' rules, stand-in), `tools/check-objects.mjs` (the built page against the store in a
  browser; `tests/test_objects.py`). Host steps: `docs/access.md`, "The store's objects"; `docs/briefs/SEC-build.md` HOST item 10.
- Rules: `.claude/rules/company.md` and `docs/reference/company.md`, "The store's objects".

## The owner's words
Observation 340: one object per company for the shared lists, one per person for their own work, changes only, pushed at once; with DM1.

## Built / not built
Built: the company's object, a person's object, paging, the trail split, changes only on the page, the key carried once, boards, plans,
review comments carried both ways, typed or pasted figures carried up, pictures by key at the store (the page does not yet send any).
Not built: typed or pasted figures brought down to another device (they need a page made there: with dashboards, later); stickers
(they ride on a chart's description: with dashboards); the page sending pictures by key (PF3b's keys, when slides move); slides and
decks (PF3b), what is kept of old pasted sources (DM3), roles (SC-sign).

## Decisions 4550 to 4569
- 4550 The objects live in a Worker of their own (`objects/`), bound to Pages as `STORE_OBJECTS`; Pages Functions cannot hold the class.
- 4551 One text of the rules (`objects/rules.js`) for the Worker and the stand-in check; the store imports its cleaners from it.
- 4552 Each action a row indexed by its change time; "since" reads the newest rows only.
- 4553 What was removed is a row of its own with its time, read since like the actions (600 kept shown).
- 4554 A person's object is named by a SHA-256 of the signed-in address, never the address.
- 4555 A trail line is the company's when it names a shared change (Actions and decisions, Company settings, Settings saved, Design
  theme, Template); any other line is the person's.
- 4556 A document of a person's is kept in parts of 100,000 characters, at most 1.5 MB a kind.
- 4557 A save whose base is not the stamp kept is joined with what is kept (by id, by key, the later `at`), never refused.
- 4558 A person keeps their own work whatever their role; only the company's lists ask for an editor.
- 4559 Pictures by key under the person in `STORE_FILES`, raster pictures only, 1.5 MB each; none: said to stay in the browser.
- 4560 The key's lists are carried once on the first call after the binding (`objects-seeded`); the key is left untouched.
- 4561 The page sends everything on its first send (the carry of this browser's actions), then only what changed, with `since`.
- 4562 A return with nothing changed is `GET ?since=`; with the one key the page behaves exactly as before.
- 4563 What is pending is kept until a send succeeds; a refused send (401, 403) is said and not sent again.
- 4564 Older actions are asked by `before` (the oldest change time shown) from the Actions window's "Show older ones".
- 4565 Adding beyond 300 actions is allowed where the store answers from its objects (they are kept there).
- 4566 A person's own work: `MINE` one line a kind; boards, plans and review comments both ways, typed or pasted figures up only.
- 4567 What was last carried is `portal.mine` (stamp and a short sign per kind), this browser's own, never in a backup.
- 4568 A change of a kind's name is sent three seconds later (the storage's seam); a newer copy is taken when the tab shows again.
- 4569 `mine.js` stands before `shared.js` in the shell's parts (the shell's closure ends in `shared.js`).

## Order of work
1. objects' rules and their stand-in check. 2. the store's doors. 3. the page: changes only. 4. the page: own work and its one carry.
5. rules, Help, host list, report.

## Progress
- [x] 1, 2 (`tools/check-store.mjs` all passed with objects)
- [x] 3 (changes only; `tools/check-objects.mjs`)
- [x] 4 (own work; `tools/check-objects.mjs`)
- [x] 5 (rules, words in three languages, the Help guard's line, the host list)
