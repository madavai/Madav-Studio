# The scale review: Madav Studio for 100,000 users (step SC1, section 17.2)

Written by the worker of SC1 on `claude/s17-SC1` (from `origin/main` at `bda30e70`), 19 December 2026. Read-only: nothing is built, no
setting is changed, the live host was never called. Brief: `docs/briefs/SC1.md` on the shared branch. Decisions 4530 to 4549.

The owner's words (19 December 2026, part 7): "As I said, I am targeting more than 100,000 users. Will it handle that?"

## RISKS first (observation 258)
1. **The sign-in is the first wall, and it is a cost, not code.** The sign-in service in front of the app counts each person who signs in
   as a seat. Its free plan covers 50 seats; above that it is priced per seat per month or by contract. At 100,000 people this is the
   largest cost of the whole app, and it is decided by the owner with the host, not by a build. The way people are listed today (one
   address each, written into the sign-in's policy by `engine/access.py`) is not meant for 100,000 addresses either.
2. **The shared store breaks first under load, and it breaks by design, not by size.** Every shared action, the whole activity trail and
   (where no other store is bound) every assistant count of a day live under **one key** (`shared-v1`). The host's key-value store takes
   **one write per second to one key**. Today an editor's browser writes that key on every open and on every return to the tab. At
   100,000 people that is about 55 writes a second on average, 150 at the peak: **50 to 150 times what one key takes**. Writes beyond it
   are refused or overwrite each other; changes come back later only because each browser sends its whole list again.
3. **The shared lists are sized for a team.** The store keeps 300 actions and 500 lines of trail **for the whole company**. At 100,000
   people the trail holds the last few minutes, and the trail shows every person's activity to every editor.
4. **Every reader downloads every figure.** The page is 5.76 MB (2.29 MB compressed); 2.43 MB of it is the chargeback data. Whoever can
   open the page can read all of it, whatever the roles say. Roles are a convenience of the page, not a lock (CLAUDE.md, "Roles").
5. **The roles list grows into the page.** `roles.json` holds a SHA-256 for each address (67 bytes each) and is built into every page
   and read by the store on every save. With 100,000 names: 6.7 MB more in every page, and 6.7 MB read and parsed on every save.
6. **Most of what people make lives in one browser.** Decks, dashboards, slides, pages, templates, stickers, comments, pasted sources:
   about sixty `localStorage` keys (5 to 10 MB per browser). Lost with the browser's data, never on a second device, never shared. At
   100,000 people that is a steady stream of "my work is gone".
7. **The assistant's cost has no company ceiling.** 300 questions per person per day (`PER_DAY`), counted in the store; no limit for the
   whole company, no prompt caching, `max_tokens` 16,000 on the costliest tier. Worst case allowed by today's meter: 30 million questions
   a day. The provider's per-minute limits on the owner's key would refuse long before; people would see failures, not a bill cap.
8. **One app per company.** `build --company` makes a separate page; the store's keys carry no company. Two companies on one address
   would share one store. There is no multi-company setup.
9. **Never load-tested.** Every number below is estimated from the code and the host's published limits. They must be proved on a copy
   (the plan in section 4) before any money or build is committed.
10. **The host's figures are as published, to be checked on the day.** Limits and prices below are those of the host's and the
    provider's public pages as known on 19 December 2026; they change. The load test measures the real ones.

## The short answer
**No, not as it stands.** The pages and their scripts will serve 100,000 people (static files are free and unlimited at the host, cached
for a year in each browser). Five parts will not: the sign-in (cost and lists), the shared store (one key), the roles in the page, the
work kept in one browser, and the assistant's budget. Each has a design below; none changes what a person sees in the app, except that
their work follows them to every device. Order: decide the sign-in with the host first (it decides the cost), then the store (DM1 and the
store design together), then roles, then the assistant's budget, then figures per reader after section 19 (F8). Prove each on a copy.

## 1. What a person does in a day, counted from the code
| What | When (code) | Calls | Store reads / writes |
|---|---|---|---|
| Open the app | the page, network first (`site/sw.js`); scripts in `js/` once, then from the browser for a year (`_headers`) | 1 page (5.76 MB, 2.29 MB compressed; often a 304 on a second open) | — |
| The store on open | `shProbe` → `shSend` (`templates/shell/shared.js:136`) | 1 `/api/store` (an editor POSTs, a viewer GETs) | 3 reads; editor: 1 write of `shared-v1` |
| Back to the tab, focus | `focus`, `visibilitychange` → `shSoon` (`:138`), 0.7 s later | 1 `/api/store` | 3 reads; editor: 1 write |
| An action changed | `acKeep` → `shSoon` (`templates/shell/archive.js:207`) | 1 `/api/store` | 3 reads; editor: 1 write |
| Settings or templates changed by someone | the stamp differs (`coTake`, `tpTake`) | 1-2 GETs (+ file parts) | 1-2 reads |
| The assistant, a question | `templates/assist.js:309`; tools run in the page, so one question is 2 to 4 calls | 2-4 `/api/assist` | 1 read + 1 write each (the meter) |
| A chart on a website | reloads every 30 minutes while seen (`templates/anywhere.js:93`) | 2 a hour | — |

**Assumed day** (to be replaced by the host's analytics once live): 3 opens, 15 returns to the tab, 2 action changes; 10% ask the
assistant 5 questions. Roles as today (`"others": "editor"`: everyone is an editor, so every call writes).

| Per day, 100,000 people | Count | Over 9 working hours (peak ×3) |
|---|---|---|
| Pages opened | 300,000 (~690 GB if never a 304) | 9 / s (28 / s) |
| `/api/store` calls | 2,000,000 | 62 / s (185 / s) |
| Writes of the one key `shared-v1` | 2,000,000 | 62 / s (185 / s) — **the key takes 1 / s** |
| Store reads | 6,000,000 | — |
| Assistant questions | 50,000 (~150,000 calls) | 4.6 calls / s (14 / s) |

## 2. Each part: what holds, what does not, the design proposed

### 2.1 The pages and their files — **holds**
- **Numbers**: `site/index.html` 5,760,448 bytes (2,286,010 compressed); 52 script files in `js/` (7.6 MB), named by their content and
  kept a year (PF6); `chargeback-detail.html` 1.76 MB. Static requests and bandwidth are free and not capped at the host; one file may
  be at most 25 MB; a project holds 20,000 files (free) or more on a paid plan.
- **What does not**: nothing at 100,000 people. Two notes: a phone downloads 2.3 MB at each open where no 304 is given (measure in the
  load test); and the page grows with the company's data, not with people: a company with ten times the chargeback lines passes the
  25 MB per file limit (the data then has to leave the page: 2.3 below).
- **Design**: none needed now. PF12's "the rest of the first visit's data read when first used" makes the first open lighter.

### 2.2 The shared store — **does not hold**
- **Numbers** (the host's published limits for its key-value store): 1 write a second to one key; a change reaches the other places of
  the world in up to 60 seconds; a value up to 25 MB; free plan 100,000 reads and 1,000 writes a day; paid plan 10 million reads and
  1 million writes a month included, then about 0.50 per million reads and 5 per million writes (US dollars). The functions in front of
  it: free 100,000 requests a day; paid 10 million a month included, then about 0.30 per million.
- **What does not hold**: (a) 62 to 185 writes a second to `shared-v1` against 1 (risk 2); (b) a read-then-write that is not atomic
  (`merge` of what each request read, `store.js:826-837`): two saves at once keep only one; the other comes back at that browser's next
  send, an action removed elsewhere meanwhile may come back with it; (c) up to a minute before another person sees a change, more with
  two writes in a minute; (d) 300 actions and 500 trail lines for the whole company; each answer sends all of them (~200 KB) to every
  caller; (e) the free plan's 1,000 writes a day is passed by 50 editors; (f) the assistant's meter where no store is bound counts in one
  server's memory (each of the host's machines counts apart).
- **Cost even if it held**: ~60 million writes a month ≈ 300 a month in writes, ~180 million reads ≈ 85, ~60 million function calls
  ≈ 15 (dollars, the paid plan's prices).
- **Design proposed (SC-store, with DM1)**: the host's **strongly consistent per-object store** (with its own
  database inside each object) in place of the one key:
  1. **One object per company for the shared lists** (actions, decisions, trail): it takes writes one after the other (no lost save,
     no one-a-second cap; hundreds a second per object), answers at once everywhere, and keeps each action as a row, so the caps of 300
     and 500 become paging (the latest 300 shown, the rest kept and searchable). The trail is split: each person's own trail, and a
     company trail of what is shared (actions, settings, templates), never every page visit of everyone.
  2. **Send only what changed**: a browser sends its changes since its last stamp and gets back what changed since; a return to the
     tab with nothing changed is a read, never a write. This alone takes writes from ~2 million to ~200,000 a day.
  3. **One object per person** for their own work (DM1: boards, plans, stickers, comments, pasted sources, then decks and dashboards),
     with pictures as files in the host's file store by key, as PF3b keeps them in the browser; the browser's copy stays as the
     offline copy.
  4. The company's settings and templates stay as they are (few writes, read by stamp) or move to the company's object.
  - **Cost**: at the assumed day about 2 million requests a day to objects (about 0.15 per million plus their run time) and the
    database's rows: estimated well under 100 dollars a month for 100,000 people; measured in the load test. **Build**: Medium-Large
    (the store's code, the page's `shSend`/`shTake`, the check `tools/check-store.mjs`, a carry of what is kept today once).
  - **What changes for the owner**: one more binding at the host (the object class), set once; nothing to see in the app except that a
    change shows for others at once and work follows a person to every device.
- **Smaller alternatives** (choices below): the host's SQL database — one database, simpler to query, 10 GB, writes one after the
  other for the whole company (enough for this load, a single place); or keep the key-value store with a key per action and per person
  — cheapest to build, but still up to 60 seconds and no atomic lists.

### 2.3 The data in the page — **holds for size, not for confidentiality**
- **Numbers**: `cb-data` 2.43 MB, `lt-data` 0.71 MB, `fp-data` 0.62 MB, `ic-data` 0.37 MB, the rest under 0.1 MB each.
- **What does not**: every person who can open the page has every figure (risk 4). At 100,000 people across a company this is a
  question of who may see what, not of speed. A company whose data is ten times today's no longer fits one file (2.1).
- **Design proposed (SC-data, F8 "each reader's own figures", after section 19)**: the build writes each data block once more as a
  file outside the page; a function behind the sign-in serves it cut to the reader's rows (by a rule on the reader's groups: their CoE,
  country, cluster…), cached per group, never per person. The page asks for its blocks as PF12 already plans ("read when first used").
  **Cost**: small at the host (one call per block per open, cached). **Build**: Large (the engine's rule of who sees which rows, the
  build's files, the page's reading, every check of figures). **For the owner**: a list of which group sees which rows, kept in the
  company's settings. **Until then**: write down that every person who may sign in may see every figure.

### 2.4 Companies — **one per deployment**
- **What holds**: `python3 -m engine build --company <settings.json> --out <folder>` makes one company's page; that page and its own
  host project, store and sign-in are fully apart from any other. **What does not**: one address for several companies; the store's
  keys (`shared-v1`, `company-v1`, `templates-v1`, `assist:meter:…`) carry no company.
- **Design proposed (SC-co)**: **one host project per company**, made by a script (a project, its store, its sign-in application, its
  settings), each company's data in its own data repository. Simple, safe (nothing shared can leak), each company's bill apart. The
  host's account holds a limited number of projects (to check with the host for more than about 100). **Build**: Small-Medium (the
  script and a page in `docs/company-settings.md`). The alternative, one app for all companies (every key and every file under a
  company's id, the company found from the address or the sign-in), is Large and only worth it for hundreds of small companies.

### 2.5 The assistant — **holds technically, not as a budget**
- **Numbers** (`functions/api/assist.js`): body up to 1.5 MB, 80 messages, `max_tokens` 16,000, the costliest tier, no prompt caching;
  what it is told and its tools: `site/assistant.json`, 12 KB (~3,000 tokens) sent again with every call. A question is 2 to 4 calls
  (the tools run in the page). Estimated per question: ~60,000 tokens read, ~3,000 written (the figures a tool returns are most of it).
- **At the assumed day**: 50,000 questions → ~3 billion tokens read and ~150 million written a day. The cost is that times the
  provider's published price per million (to read on the provider's price page on the day; not quoted here). At 14 calls a second and
  ~5 million tokens read a minute at the peak, the key needs limits above the provider's standard tiers (a request to the provider).
- **What does not**: no ceiling for the company; 300 a person a day is far above use; the meter's read-then-write lets a burst pass
  the limit by a few; the provider refuses at its per-minute limit and people see "could not answer".
- **Design proposed (SC-ai)**: (1) a **company budget a day** (tokens or questions), one counter in the company's object (2.2), said in
  the panel when reached; (2) the default per person lowered (30 a day, `ASSIST_PER_DAY` still changes it); (3) **prompt caching** of
  what it is told and its tools (the provider's own option: the fixed part read at a fraction of the price); (4) tool answers cut to
  what was asked (fewer rows); (5) optionally a smaller tier for plain questions. **Build**: Small-Medium. **For the owner**: one number
  to set (the budget a day), and the provider's limits to ask for.

### 2.6 What is kept in one browser — **does not hold for 100,000 people**
- **Numbers**: ~60 `localStorage` keys and one browser database (`templates/ingest.js`); a browser gives 5 to 10 MB per address; some
  browsers clear a site's data after days without a visit unless the app is installed.
- **What does not**: work lost with the browser's data, nothing on a second device, nothing shared without a file. Support load grows
  with people.
- **Design**: DM1 (the brief's step) with the store of 2.2 (one object per person, pictures in the file store), then decks and
  dashboards; the browser's copy stays the offline copy. DM3 sets what is kept. **Build**: as DM1, then Medium for decks and dashboards.

### 2.7 Sign-in and roles — **does not hold**
- **Numbers**: the sign-in service: free for 50 seats, priced per seat a month above (by contract at this size). `engine/access.py`
  writes one include rule per address into one policy. `roles.json` is in every page and read by every save (`store.js:663`).
- **What does not**: the seat cost (risk 1); 100,000 single-address rules in one policy; 6.7 MB of roles in every page and on every save
  (parsing it costs more CPU time a call than the functions' free plan gives).
- **Design proposed (SC-sign)**: (1) the sign-in uses **the company's own identity provider** (its directory) and its **groups**: the
  policy names two or three groups (editors, viewers), never addresses; people are added in the company's directory, not here;
  (2) the role comes from the signed token's groups (the token is already verified, PF0), so `roles.json` and `access.json` stop
  growing (kept for small companies); (3) the page asks `/api/store` who it is (already: `you`) and gets its role, never the whole list.
  **Cost**: the sign-in's seats (the owner's negotiation); **Build**: Medium. **For the owner**: the company's directory connected to
  the sign-in (a setting at the host), two groups named.
- **Alternative**: an own sign-in in the app (no seat cost, Large to build and to keep secure); not recommended.

## 3. Summary table
| Part | At 100,000 | First limit hit | Design | Size |
|---|---|---|---|---|
| Pages and files | holds | 25 MB a file (data growth, not people) | none now; PF12 | — |
| Shared store | **fails** | 1 write/s to one key (62-185 needed) | objects: one per company + one per person; send changes only | Medium-Large |
| Data in the page | holds (size) | everyone sees every figure | data per reader's groups (F8, after 19) | Large |
| Companies | one per deployment | no company in the store's keys | one host project per company, scripted | Small-Medium |
| Assistant | holds (code), **no budget** | provider's per-minute limits; cost | company budget, 30/person, caching | Small-Medium |
| Browser-only work | **fails** (lost work) | 5-10 MB, one device | DM1 on the objects of 2.2 | Medium+ |
| Sign-in and roles | **fails** (cost, lists) | 50 free seats; 6.7 MB roles | the company's directory and groups | Medium + the host's contract |

## 4. The load-test plan (SC-load)
- **Against a copy, never the live host**: a second host project built from the same commit, its own store (a new namespace and, after
  2.2, its own objects), its own sign-in application with **service tokens** for the load machines (they take no person's seat), roles
  with test addresses. The assistant is pointed at a **stand-in** that answers like the provider without calling it (a setting of the
  copy only); the owner's key is never bound to the copy.
- **Tool**: an open-source load tool that runs scripted web calls (scripts in `tools/load/`, run from a CI job by hand or a laptop) for the calls; Playwright (already here)
  for 20 to 50 real browsers opening the page at phone speed.
- **Scenarios** (rates from section 1; peak = 3 × average):
  1. **Today's store, to prove the break**: 200 editors returning to the tab (62/s, then 185/s) for 10 minutes. Expected: refusals
     ("too many requests") and lost saves. Proves risk 2 before money is spent.
  2. **No lost save**: 500 virtual editors each add 10 actions at once; after 60 seconds every one of the 5,000 is read back (on the new
     store; on today's it shows the loss and the cap).
  3. **The new store at the peak**: 185 calls/s for 30 minutes, 10% writes, then a 2-hour soak at 62/s.
  4. **Pages**: 28 opens/s for 10 minutes (static; the host's numbers) and 50 Playwright browsers on a slow phone profile.
  5. **Assistant (stand-in)**: 14 calls/s; one test person asks 31 times with the limit at 30 (exactly one refused); the company budget
     reached (the panel says so).
  6. **Roles**: a save by a viewer refused, by an editor kept, with 100,000 test addresses in the groups (after 2.7).
- **Pass marks**: store p95 under 300 ms and p99 under 1 s; errors under 0.1%; **zero lost saves**; another browser sees a change within
  2 s (new store); page opened (first drawing) under 3 s at p75 on the phone profile, as PF measured; meter exact; no secret in any log;
  the copy's bill for the run under a set amount (asked of the owner before the run).

## 5. The owner's choices (each a selectable prompt; the recommended first)
1. **Sign-in for 100,000 people**: (a) the company's own directory and groups behind today's sign-in service, with a contract from the
   host for the seats **(recommended)**; (b) an own sign-in built in the app; (c) stay a small team for now.
2. **The shared store**: (a) per-object store, one per company and one per person, changes only **(recommended)**; (b) the host's SQL
   database; (c) today's key-value store with a key per action and per person.
3. **Who sees which figures**: (a) everyone who signs in sees every figure until section 19, then figures per reader's groups (F8)
   **(recommended)**; (b) figures per reader now, before 19; (c) every figure for everyone, always.
4. **Several companies**: (a) one host project per company, made by a script **(recommended)**; (b) one app for all companies.
5. **The assistant's budget**: (a) a company budget a day, 30 a person, caching **(recommended)**; (b) keep 300 a person, no company
   budget; (c) editors only.
6. **When to load-test**: (a) build the copy and prove today's limits first, then after each SC build **(recommended)**; (b) once, after
   all SC builds; (c) not before going live.

## 6. The steps this proposes (SCx, for briefs once the owner has chosen)
| Step | What | Size | Depends on |
|---|---|---|---|
| SC-load-0 | The copy at the host and the load scripts; scenario 1 on today's store | Small | the owner's copy project |
| SC-store | The objects' store (2.2), send changes only; carry today's lists once | Medium-Large | choice 2 |
| DM1 (with SC-store) | Boards, plans, stickers, comments, pasted sources into each person's object | Medium | SC-store |
| SC-sign | Roles from the token's groups; the policy by groups; the page gets its own role | Medium | choice 1, the host |
| SC-ai | Company budget, 30 a person, caching, shorter tool answers | Small-Medium | choice 5, SC-store (counter) |
| SC-co | One project per company, the script | Small-Medium | choice 4 |
| SC-data | Figures per reader's groups (F8) | Large | after 19, choice 3 |
| SC-load | Scenarios 2 to 6 on each build | Small each | each build |

## Decisions (4530 to 4549)
- **4530** The study is read-only; nothing built, no host called, no setting changed; every host figure is "as published", checked in
  the load test.
- **4531** The day is modelled from the code's calls (section 1) with stated assumptions; the host's analytics replace them once live.
- **4532** Roles as today (`"others": "editor"`): every call of an open or a return to the tab is a write; with viewers it is less.
- **4533** The store's first wall is the one key `shared-v1` (1 write/s), not size or price.
- **4534** The recommended store is the host's per-object store: one object per company (shared lists), one per person (own work).
- **4535** A browser sends only what changed; a return with nothing changed never writes.
- **4536** The trail splits: a person's own, and the company's of shared changes; never every visit of everyone to every editor.
- **4537** The caps of 300 actions and 500 trail lines become paging on the new store; nothing is dropped.
- **4538** Pictures of a person's work go to the host's file store by key, as PF3b keys them in the browser.
- **4539** The browser's copy stays the offline copy after DM1.
- **4540** Figures per reader is F8, after section 19; until then the rule "who may sign in may see every figure" is written down.
- **4541** Data per reader is cut by groups and cached per group, never per person.
- **4542** One host project per company is recommended over one app for all.
- **4543** Roles come from the company's directory groups in the signed token; `roles.json` and `access.json` stay for small companies.
- **4544** The page gets its own role, never the whole list, at scale.
- **4545** The assistant gets a company budget a day, 30 a person by default, prompt caching; prices are read on the provider's page.
- **4546** The load test runs on a copy with its own store, sign-in (service tokens) and a stand-in assistant; never the owner's key.
- **4547** Tool: an open-source load tool for calls, Playwright for real browsers; scripts in `tools/load/` when built.
- **4548** Pass marks as section 4; zero lost saves is a hard mark.
- **4549** The order: sign-in decision, store with DM1, roles, assistant budget, companies, figures per reader; each proved on the copy.
