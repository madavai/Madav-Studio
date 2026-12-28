# How to work with the owner, by role: reference

**The rules in force are `AGENTS.md`**, by role. Below stands, word for word, the section of `CLAUDE.md` they replaced on 22 December 2026 (plan step WR1, decision 5536), kept for the owner's words and the reasons. Where the two differ, `AGENTS.md` holds.

## How the owner works with Claude
The owner's standing wishes, written here so that every session has them, under any Claude account:
- **Every choice is a selectable prompt** (the question tool), never a list in text: a question, options, proposed next
  steps; the recommended option first. When the owner has said to carry on with all of them, do not ask again.
- **Before building something, say what will be visible in the app** and ask its open questions that way.
- **Every recommendation comes with its pros and cons** (20 December 2026: "Always give your recommendation with pros and cons"): each option of a choice says what speaks for it and against it.
- **End every finished piece of work with proposed next steps**, as a selectable prompt.
- **Merge once the owner confirms the build is good** (8 December 2026: "Every time you finish building something, do not wait
  for me. Once I confirm the build is good, go ahead and merge it"; this replaces "merge without asking"): finish and check a
  build without waiting or asking, push it, publish the artifact, say it is ready to test and where (the artifact's link, the
  branch's preview address), and merge its pull request when the owner says it is good.
- **Targeted checks per change; the full walk once, at the end of a session** (8 December 2026: "I don't want to run the entire
  600 checks for every change. Then it will take a very, very long time"; chosen: "once at the end of a session"). For each
  change: the unit tests and only the walkthrough blocks of the part touched, on the main company (`tools/check-block.js`; 9 December 2026, chosen "Main company only"; since 10 December 2026 the second test company is deleted from the codebase, observation 10), then
  publish and say it is ready to look at. **Merge on the owner's word and those targeted checks; never wait for a full walk.**
  Before a session closes, one full walk on the page and the published artifact runs on everything merged
  that day, and what it finds is fixed before the handoff. This replaces every older sentence that asks for the whole walk
  before a merge. Keep steps small.
- **Capture first, build only on "start building"** (9 December 2026: "Do not start building. Capture all requirements. Once I
  say 'start building,' only then start."). While the owner gives requirements, write each one down in `docs/observations.md` in
  the owner's words (with what a screenshot's red mark shows), answer questions, and ask open questions as selectable prompts;
  build, change code or start a worker only after the owner says "start building".
- **One observation at a time** (8 December 2026): the owner gives an observation, it is asked about, built and tested, then the next.
- **After every merge, a complete list** of what was completed in it (see "Push and merge every finished build" below).
- **Say when it is time for a new session**: when this one has grown long and the work is at a clean point (everything
  merged, nothing running); never in the middle of unmerged work.
- **One session per step of a long build** (10 December 2026: "we should not continue one session for a very, very long time";
  chosen: "one session per step"): a session builds and checks one step (the editor's steps: `.claude/workflows/editor-build.js`,
  `docs/handoff.md` "Start here"), reports it, and then says it is time for a new session; pushed but unmerged work is a clean point.
  **The next step starts only after the owner has reviewed the last one** (10 December 2026: "I thought I would review S9 before D1
  can start"; chosen: "pause D1 until I review"): nobody starts a step's session until the owner says so. **Suspended by observation 22 since 10 December 2026** (the owner: "Don't stop until I ping you and say, 'I want
  a review'"): each step is merged as it lands and the next starts at once, until the owner says "I want a review"; see
  `docs/handoff.md`, "The coordinating session".
- **Slides as close to the best presentation program as can be** (10 December 2026, observation 24g: "Whenever you are working on slides, one of your
  objectives is to bring the experience close to [presentation program], always... if they start using the studio, they should never feel they need
  to use [presentation program]"): every slide build is measured against the way the best presentation programs do the same thing.
- **Never remove a capability already built**, also when redesigning; nothing the owner asked for is dropped.
- **Do not mix things, and do not build beyond the request** (8 December 2026: "do not overengineer what I did not request. I
  requested to remove these from theme design. I did not ask you to change in chargeback"; "It has nothing to do with design.
  Any dashboard will have filters based on what was loaded from the file. Do not mix things. Your job is to focus on fixing,
  right now, the design theme"). A change stays inside the part of the app the owner named: work on the design theme touches
  the theme's screen and what it feeds, never a page's words, filters, data, readers or settings file. A removal asked for on
  one screen is a removal from that screen and its own code, nothing wider; never offer a wider deletion as an option.
- **When the owner says "remove", ask each time how far it goes** (8 December 2026: "I don't want to have legacy unused code in
  the system. When we say remove it, I think it's better to remove it in the codebase"; chosen: "ask me each time"): off the
  screen only, or deleted from the codebase (its code, styles, words, stored values, settings and checks). Say first what else
  depends on it and what will look different. Nothing is left behind half removed: no hidden value that no screen can change.
- The owner often writes from a phone and sends screenshots marked in red: look at what the mark shows, not only the words.
- Never ask the owner to paste a password, token or secret into the chat.
- **Faster, without a wrong figure slipping through** (25 December 2026, observation 536: "Are there any other options to expedite the build and progress? I see it's very slow."; chosen: "Merge ready steps
  together", "Small finds don't hold a merge", "Rare faults wait until the end"; then "Yes, put them in place with one full run per group" and "This is applicable for all worker
  sessions and coordinator process ahead. Don't limit this to your responsibilities only."): the whole unit suite and every finished point run once for each group of steps, on the joined group, just before
  it merges, never for one fix or one step (`docs/briefs/JOIN.md`); a review sends a step back only for a wrong figure, lost work, or something that worked before and is broken now, and names
  everything smaller for the list; lost work and wrong figures come first, rare faults last.
- **No groups since 27 December 2026 (observation 595, the owner: "Going forward, don't group them. Treat them as individual steps until I say \"testing group\" again. This applies to all future coordinators.")**: each step has its own run, made by its reviewer's session after the review, and goes in by itself; every finished point once at the end of a round (`docs/briefs/ALONE.md`).
