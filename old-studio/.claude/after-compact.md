# After a compaction: read again before anything else

This session has just been compacted, by the app itself or because the owner asked for it (`/compact`): the four steps below hold
for both alike. What stood in the conversation is now a summary. The summary is a memory aid, never the record.
Before any other action (no edit, no merge, no message to a worker, no answer on the task), do these four things, in order.

1. **Read your round's documents again.**
   - Since 24 December 2026 there is one status page and one order for everything, `docs/handoff.md` and `docs/plan-next.md`: the coordinator reads both whole. What follows names the older pages as it did.
   - A session of the data build (Data Factory: the coordinator, or a worker on `claude/da-<step>`): `docs/handoff-data.md`, whole:
     it is short and holds what is in force. The coordinator also reads `docs/briefs/dive/done.md` and `docs/briefs/dive/steps.md`; a
     worker its step's brief (`docs/briefs/<step>.md`) and `docs/briefs/DA.md`, "How a worker works with the coordinator". What stood
     there before (the owner's words D-1 to D-31, every step built) is `docs/history/handover-data-build-2026-12-24.md`: opened when needed.
   - Every other session: `docs/handoff.md` from its top (the part in force, and the running log it names). A worker also reads
     the brief it was started with.
   - `AGENTS.md`, "Everyone" and your own role's section: it is loaded; read it, do not assume it.
2. **Check what is true now**; the documents and the summary can both be behind.
   - Every session: its branch against `origin/main` (`git status`, `git log`), and its open pull requests.
   - A coordinator: every worker the handoff names as running (its session's state and last message, its branch, its pull request),
     the scheduled check-ins, the notifications that wait.
   - A worker: the last message of its coordinator.
3. **Where the summary, the documents and what is true differ, what is true wins**: bring the handoff up to date first.
4. **Say in a few lines where things stand**: what is merged, what is running, what waits for the owner. A coordinator says it to
   the owner; a worker writes it in its own session and sends the coordinator nothing for it. Then carry on where the work stood.

The owner (20 December 2026): "every time a session compact is done, before doing anything, session agents will run through these
documents and brief the entire history so that they start working with a good understanding of the session and the worker sessions."
Chosen: "Rule plus automatic reminder"; "A few lines each time". And: "Four rules of reading context document when compact should
apply even when I, as a user, manually do compact also."
