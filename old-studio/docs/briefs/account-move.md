# Moving the build to another Claude account

Asked by the owner on 24 December 2026 (his words: `docs/handoff-data.md`). The skill `handoff`, "When you cannot start it yourself", holds; this file says what is particular here.

## The owner's three answers (24 December 2026, 07:14 UTC)
- **When**: "At 5%". The owner says it; nobody else can see it.
- **At 5% everything stops, finished or not; until then no new session** (the owner, 24 December 2026, 07:39 UTC): "When remaining credit is at 5%, I want you to stop
  and pause everything if sessions are not completed. I think for now, don't [add] any more sessions. Let's complete the ongoing sessions. We finish, and then we
  move to a new account." So: only the running sessions finish what they have; no new session, no new step; at the word 5% each pushes what it has, writes
  "Where this stands" and stops, half done or not.
- **Now, at the earliest (the owner, 24 December 2026, 08:54 UTC)**: "Good progress. I want you to finish all the worker sessions, and we need to move to a new account at the earliest. Don't delay or add more worker sessions." So the move no longer waits for 5%: it comes as soon as what is built has merged; a step that needs more than its join and a small mend stays on its branch for the new account.
- **The link after the move**: the app's own web address, https://dtckit.pages.dev, behind its sign-in; it follows `main` by itself. The tracker's page is made
  anew in the new account.
- **Safe copies**: "Yes, a second branch". A worker of the data build or of section 17 may push work that waits behind a pull request to
  `<its branch>-next`, at every clean point, from now on; without a pull request of its own until its turn. It is taken in and deleted later.

## What moves by itself
Everything on `main` and on every branch and pull request on GitHub: the code, the list of points, the tracker's source, the briefs, the status pages.

## What does not, and what is done about it
| What | Why | What is done |
|---|---|---|
| The sessions and what they remember | A session belongs to its account | Each worker writes into its pull request: what is done, what is half done, what comes next, what it learnt. New workers read it |
| Work not yet pushed | It stands in a session's own container alone | Pushed before the move, every worker; the coordinator checks each branch |
| The one link and the tracker's page | Artifacts belong to the account that made them; another account cannot bring them up to date | The owner uses the web address from then on; the tracker's page is made anew |
| What the owner keeps in the app (his sources, dashboards, presentations) | It lies in the browser, under the link's own address | Settings, Backup, Back up on the old link; Restore on the new address. Earlier versions of a source are not in a backup |
| The design system "Madav" | It is an artifact of the old account | Its files were given to the owner as one packed file; the new session makes it anew from them. The app's own theme is `themes/house.json`, in the repository |
| His own workbook used for the tests | It holds real names, so it was never in the repository | He uploads it to the new coordinator |
| Check-ins | They belong to the session | Cancelled; the new coordinator sets its own |

## The risks, and what stands against each (the owner's question, 24 December 2026, 15:47 UTC)
| Risk | What stands against it |
|---|---|
| The new coordinator has not lived the talks: it reads what was written, not what was meant | His messages and choices of these three days, word for word: `docs/history/owner-messages-data-build-part5.md`; what is in force: `docs/handoff-data.md`; the check on arrival below |
| It carries on from something wrong | He compares its first report with the old coordinator's answers before any worker starts |
| Two coordinators at once | The old one starts, merges and writes nothing more once the new one has reported |
| What he keeps in the app is lost | It lies in his browser. Backup on the old link, Restore on the new address, and looked at there, before the old link is let go |
| Half-built parts forgotten | Nine safe copies on GitHub, in the table of `docs/handoff-data.md`, each with "Where this stands" in its pull request |
| Pages of the old account (link, tracker, mocks) not to be opened from the new one | The app has its own address, the tracker is made anew, the mocks still to be built stand in `docs/briefs/mocks/`; the rest stays readable while the old account is kept |
| The new session may do less, or asks more | The environment there: full network access, no setup script, no variables, no secrets (as here). Permissions given in the old session do not come along |
| Faults not seen yet: the full walk has not run since the last merges | It is the first thing the new coordinator asks the owner's yes for (his words of 23 December: `docs/handoff.md`) |

**The old account is kept**, not closed, until he has worked in the new one for a while: its sessions and pages stay readable there.

## The check on arrival (the new coordinator answers these in its first report, from the repository alone)
1. The head of `main`, and the score: done, on the link in part, next, open.
2. The nine safe copies: each branch's commit, and what it holds in three words.
3. The figures known to be wrong on the link, and what is built first.
4. The next free fault number and the next free decision number.
5. When a point may be called done, and who may press it.
6. What it may never do without the owner's word, and how every message to him starts.
7. What it could not find or open. It says so; it never fills a gap by guessing.

## The order
0. **From now on, so that a sudden end loses nothing**: every worker pushes at each clean point (`-next` for what waits), and keeps a short part "Where this stands" in its
   pull request's text: done, half done, next, what it learnt.
1. The owner says 5%. No worker begins a new part. What is with a reviewer is finished and merged, or its findings are written on the list.
2. Every worker pushes all it has and writes its handover into its pull request; section 17's coordinator the same for its own. The coordinator checks every branch against what each says it has.
3. Status pages, the list and the tracker brought up to date and merged. The link updated a last time.
4. The owner opens the new account and does what "In the new account" says, then starts one session with the line below.
5. The new coordinator reports here where things stand in its own words; the owner compares. This session stops: starts, merges and writes nothing more, and its workers are told to stop.

**The new coordinator answers (24 December 2026, about 16:35 UTC)**: its report was compared by the old one and is right; it waits for the owner's go. RF1, the last step here, merged at 17:12 UTC (#1123).

**Where it stood (24 December 2026, 11:30 UTC)**: steps 1 to 3 are done. Every step of both teams has merged, every worker session is closed, every safe copy (`-next`) is on GitHub
(`docs/handoff-data.md`, "The state"). Left: step 4, the owner's; then step 5. His test workbook stood in the old container alone.

## In the new account (the owner)
1. GitHub connected at https://claude.ai/connect-github, the Claude app allowed on the repository.
2. An environment with the same network access; his personal preferences and the design system copied over.
3. One new session on the repository, from `main`, with the first message of `docs/handoff-data.md`.
4. His test workbook uploaded there.
