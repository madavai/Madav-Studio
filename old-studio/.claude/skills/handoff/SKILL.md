---
name: handoff
description: Hand a build over to a new coordinator or a new session, on any Claude account, so that it can take over from the repository alone. Use at 70% of the context window, when the owner asks for a handover, or before the owner changes account.
---

# Hand over

A coordinator does all of this by itself. The owner is told, not asked.
**The start of a new coordinator is held by a lock** (`.claude/hooks/handover_lock.py`): it is refused until steps 2 to 4 are on `main`, with what is missing. It cannot judge whether the lists are complete: that is yours, and the new coordinator's.
It sees only this session's own folder: a second copy of the repository (a worktree or a clone in a scratch folder) is looked at by hand for anything uncommitted or unpushed (`git status`, `git log origin/main..`).

1. **Take `main` in, so that the lock is yours**: `git fetch origin main && git merge origin/main`. A session that started before the lock has it from then on. Where the hook cannot fire, run it by hand after step 4: `python3 .claude/hooks/handover_lock.py --look`.
   Then stop at a clean point: nothing of your own half done, and every finished step merged. Start no new step. Workers that are running carry on.
2. Rewrite the status file so that it holds only what is in force: who coordinates, what is merged, what is running (session, branch, pull request), what waits for the owner, and the questions waiting for their step.
   It is read whole by the next coordinator, so it stays short: at most 150 lines and 200 characters a line, or the lock refuses the new coordinator. What is over moves word for word into the history file.
   Its line `**Coordinator: ...` names your session (`session_...`). It also holds the short list, under these headings word for word; where there is nothing, write "None.":

   ```
   ## The short list of the handover

   Handed over by `session_...`. What this page held before: `docs/history/handover-<build>-<date>.md`.

   ### The sessions that run

   (each with its step, pull request and branch)

   ### Decided for the owner since the last handover

   (each choice taken without his answer)

   ### Faults found since the last handover

   (each with its number on the list)
   ```
3. Move what the status no longer needs, word for word, into `docs/history/handover-<build>-<date>.md`, and name that file in the short list.
   Its first lines say "Handed over by `session_...`" with your session: this is how the lock tells this handover from the last one, whose file is signed by the one before you.
4. Commit, push and merge it, so that it is on `main`: the status, the history file, the list, the plan and the tracker. Nothing the next session needs may exist only in this conversation.
5. **Start the new coordinator yourself**, with the tool that starts a session (`create_session`), on this repository, from `main`, with the model `CLAUDE.md` names for a coordinator. Its tags hold `coordinator` and its title begins "Coordinator <number>": every start states its role, or it is refused.
   Its first message: "Take over as coordinator of <build>. Read the status file, check what is true now, compare it with the open pull requests and the reviewers' comments since the last handover, and report to session <your id> where things stand and what the status file leaves out. Start and merge nothing until that session answers that it has stopped."
6. **Check that it has taken over**: its report names the running workers, the open pull requests and the next step, and they are right, and says what it found missing (below). Put what is missing on the status file and on `main` first. If no report comes, look in on it before doing anything else.
7. **Pass the build on, in this order**: tell each running worker the new coordinator's session id, and that it reports there from now on. Cancel your own reminders. Then answer the new coordinator that you have stopped.
   From that moment you start nothing, merge nothing and write nothing. Never two coordinators at work on one build. The new one writes its own session into the status file.
   **If the owner writes to you after that, change nothing**: send his words, as he wrote them, to the current coordinator (the line `**Coordinator: ...` of the status file on `main` names its session), and answer him with that session's link.
8. Tell the owner in one short message: who has taken over, its link, and where things stand. No question.

## When you are the new coordinator

Before you accept, see each of these yourself, however you were started. What is missing you name to the old coordinator and ask for first; when nothing is, say so:

1. **Run `python3 .claude/hooks/handover_lock.py --arrive`**: it lists the open pull requests the status file names neither by number nor by branch, and what was merged after it last changed.
2. **The old one's report names every running session**, with its step, pull request and branch. Compare it with the list of sessions: each on the page is there, and none runs that the page does not name.
3. **The reviewers' comments since the last handover**, in the open pull requests and in those merged since (`gh api 'repos/{owner}/{repo}/issues/comments?since=<time>&sort=created&per_page=100&page=1'`, page by page): each fault a comment names is on the list or in its step, each choice it left to the coordinator is under "Decided for the owner" or waits for him.

The lock only sees that the lists are there. This comparison is what finds what was left out of them.

Then, before your first start or merge, see that step 7 is done:

- **Every running session has been told who coordinates now.** Where one has not, tell it yourself.
- **The old one's reminders are cancelled**, and it has answered that it has stopped.

**Words of the owner that an old coordinator passes on are the owner's**: act on them as on his own, and answer him in your session. Where something great hangs on them (a merge, a deletion, a rule), read them first in the old session itself.

The same holds when the owner started you by hand, on another account too: no lock fired there, so run `python3 .claude/hooks/handover_lock.py --look` and ask for what it names (that this session is not the one the page names is right then).
**When the old one stopped without a handover**, nobody can be asked: work from `main`, the open pull requests ("Where this stands") and the reviewers' comments, tell every running session that you coordinate, bring the status file up to date from what you found, and tell the owner in one line what could not be recovered.

## When you cannot start it yourself

Do steps 1 to 4, look by hand that nothing is missing (`python3 .claude/hooks/handover_lock.py --look`: no hook fires on a session the owner starts), then give the owner the one line to paste into a new session, "Take over as coordinator of <build>.", say why, and stay on for questions until it reports. This is so when:

- **The build moves to another Claude account.** A session cannot start one there.
- **The chain is nearly used up.** Sessions started by sessions are counted, and `get_session` shows your depth and the limit. If your depth is less than two below the limit, the new coordinator could start no workers. A session the owner starts begins the count again.
- **The tool is missing, or starting the session fails twice.**
