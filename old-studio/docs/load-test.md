# The load test: the copy, the scripts and what each number means

Step SC-load of section 17.2 (observation 340: "Once at the end"). The plan is the scale review's section 4
(`docs/history/scale-review.md`); scenario 6 in detail is `tools/load/roles.md`. **Nothing here has been run against any host.**
The scripts are proved on this computer against a stand-in (`--dry`); the run at the host is the owner's to start, on a copy.

## RISKS first
1. **Never the live app.** The scripts refuse, in words and before anything is sent, the live app's address: the company's settings
   `address`, the report's link (`report.json`) and every name the main company has at the host (its project, store, objects, files,
   sign-in, and any preview address under them). The copy has names of its own.
2. **A bill.** The run makes millions of calls to the copy's functions and stores. Set the amount you accept for the copy before the run
   (the review's pass mark "the copy's bill for the run under a set amount"); the host's usage page shows it during the run.
3. **The sign-in's seats.** Real test accounts each take a seat; the load machines use **service tokens** (they take none).
4. **Today's store breaks under scenario 1 by design** (one write a second to one key). That is what scenario 1 proves; run it on the
   copy only.
5. **What the dry run found already** (decisions 4710 to 4712): (a) one person asking the assistant many times at once passes the
   limit of a day (the meter reads, then writes; 31 asked at once, 31 answered with the limit at 30); (b) a fresh copy's store, carried
   in from the one key at its first call, refused part of its very first burst (`seedOnce` writes one key from every call that comes
   before it is done): the store's fault, mended by step FX18, the mark "a fresh store's first burst" passes; (c) paging back through
   the actions skipped an action whose change had the very same time to the millisecond as the last one of the page before: mended by
   step FX16.
6. **Scenario 6 at 100,000 distinct people needs tokens the copy's sign-in signed for 100,000 test addresses.** A service token names
   no person, and the store answers a token without a person 401. How to sign them is the owner's choice before that run (below).
7. **The assistant is never run against the provider.** The copy cannot yet point its assistant at a stand-in, and the owner's key is
   never bound to the copy: scenario 5 at the copy refuses in words until a later step builds that setting.

## 1. Make the copy (once)
1. **A settings file for the copy**, of the same form as `portal.config.json` (`docs/company-settings.md`, "A new company"), kept
   outside the repository or in a folder you do not commit, for example:
   ```json
   {
    "title": "Studio load copy",
    "company": { "name": "Studio load copy", "short": "studio-load", "product": "Studio load copy", "productShort": "Load copy",
                 "signin": { "groups": [{ "name": "load-editors", "role": "editor" }, { "name": "load-readers", "role": "viewer" }] } },
    "data": "sample/made-up/data",
    "host": { "project": "studio-load", "store": "studio-load-store", "objects": "studio-load-store-objects", "files": "studio-load-files", "signin": "studio-load" }
   }
   ```
   Any names do, as long as none is the live app's (the scripts check). The data is the made-up company's, never the real one.
2. **Make its host folder**: `python3 -m engine host <that file>` (step SC-co). It writes `.hosts/studio-load/` with its own site,
   functions, objects, `wrangler.toml` and `HOST-STEPS.md`.
3. **Follow `HOST-STEPS.md` in that folder**, steps 1 to 7 (its own store, objects, file store, project, sign-in application with the
   two groups, the sign-in's two plain settings). **Skip step 8**: no assistant's key on the copy.
4. **The load machines' service tokens**: in the copy's sign-in application, make one service token for the editors' group and one for
   the readers' group, and a policy rule that lets them in. Type their two values only into the load machine's environment, as
   `LOAD_CLIENT_ID` and `LOAD_CLIENT_SECRET`; never into a file, a flag or a chat.
5. **Before scenario 1**: publish the copy without the object store bound (take the `STORE_OBJECTS` lines out of the copy's
   `wrangler.toml`, `npx wrangler pages deploy`), so it runs on the one key as the live app did before step SC-store. Put them back
   for scenarios 2 to 6.

## 2. Where to run the scripts
On a laptop or a machine of a CI job, from the repository's root, with Node (no package to install; scenario 4's browsers need
`npm ci` for the browser):

| Command | What it does |
|---|---|
| `node tools/load/run.mjs all --dry --quick` | Every scenario against the stand-in on this computer, scaled down: proves the scripts. Nothing is sent anywhere. |
| `node tools/load/run.mjs all --dry --quick --objects` | The same with the object store bound (the store as it is since SC-store). |
| `node tools/load/run.mjs 1 --copy https://<the copy's address>` | Scenario 1 at the copy, at the plan's full rates and times. |
| `node tools/load/run.mjs 2 --copy https://<the copy's address>` | Scenario 2, and so on for 3, 4 and 6 (5 refuses at the copy, risk 7). |
| `... 4 --copy https://<…> --browsers 50` | Scenario 4 with 50 real browsers on a slow phone's network. |
| `... 6 --copy https://<…> --tokens <file>` | Scenario 6 with a file of tokens signed by the copy's sign-in (section 4). |
| `--seconds <n>` | Shortens every timed part to n seconds (a first try at the copy). |
| `--json <file>` | Writes every count and mark to a file, to keep with the run's date. |

Each run prints, per scenario, the calls made, the answers by kind (200 kept, 403 refused by role, 429 or 500 the host refusing), the
times and every pass mark as **pass**, **FAIL** or **skip** with its reason. It never prints an address, a token or a figure.

## 3. What each number means
| Number | Means | Pass mark (section 4) |
|---|---|---|
| p50, p95, p99 | Half, 95 in 100, 99 in 100 of the calls answered within this many milliseconds | p95 under 300 ms, p99 under 1 s |
| errors | Calls that got no answer, a 500, or a 429 (the host refused: too many) | under 0.1% |
| lost saves | Actions answered 200 that are not in the store when read back (after 60 s at the copy) | zero |
| reader's saves kept | Saves by a reader that the store kept (each must be 403 with its sentence) | zero |
| wrong role | `?who=1` answers whose role is not the one the person's group gives | zero |
| first drawing | When a phone's browser first drew the page, 75 in 100 within it | under 3 s |
| roles.json bytes | The size of the roles file the store reads on every save | a few hundred bytes, groups only |

**What to expect**: scenario 1 FAILS (that is its purpose: the one key's limit); scenarios 2, 3 and 6 pass on the object store;
scenario 4's opens pass (static files); scenario 5 refuses at the copy. A run's dry times are this computer's, never the host's.

## 4. Scenario 6 at the copy: the tokens (the owner's choice before that run)
The store takes a person and their groups from the signed token alone. For 100,000 distinct people the copy needs tokens for 100,000
test addresses (`load-<n>@example.com`, 1 in 20 in the editors' group). Two ways, not built: (a) a stand-in sign-in for the copy alone
(its two plain settings point at a stand-in that signs test tokens), or (b) a handful of real test accounts in the two groups, which
proves the rule but not 100,000 distinct people. The file the script reads is one JSON line a token:
`{ "t": "<token>", "group": "editors" | "readers" | "none" }`. Without it scenario 6 is skipped in words.

## 5. After the run
Keep the `--json` file with the date; read the copy's logs for any address or token (the mark "no address and no token in any log"),
the host's usage page for the bill, then take the copy down (`npx wrangler pages project delete <its project>`, its store and objects)
or keep it for the next build's run (choice 6 of the review: after each SC build).
