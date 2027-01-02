# Decisions

One line a decision, numbered and dated. A recorded decision is not reopened without the owner.
A big one, hard to undo or long discussed, has a page with its reasons in `docs/adr/`, named at the end of its line (the skill `record-decision`).

1. 25 December 2026: the Studio is sorted into three tiers: the processes on top, the common objects in the middle, the ground below. Six rules hold them. `docs/adr/0001-three-tiers.md`
2. 26 December 2026: living blocks belong inside Chart, as its moving family.
3. 26 December 2026: Text and Typography are two objects. Text borrows Typography, as the table, the chart and the shape do.
4. 26 December 2026: a downloaded file has no restrictions: whatever a person sees on the screen and downloads goes into the file.
5. 26 December 2026: something that is used cannot be deleted. Studio names what uses it.
6. 26 December 2026: a copied dashboard keeps its data source. Its charts point at the same one.
7. 26 December 2026: sharing a dashboard gives its data source too.
8. 26 December 2026: English first. Every sentence stands in one table of words, ready for more languages.
9. 26 December 2026: everything is TypeScript: the app, the page builder, what runs at the web address, and the checks.
10. 26 December 2026: the project is Madav-Studio, a big project. The first word of a part's name is its tier.
11. 27 December 2026: the Studio that exists is moved, not written again ("Finish, then convert"). `docs/adr/0011-moved-not-written-again.md`
12. 27 December 2026: Madav-Studio is the home. The Studio is moved into it.
13. 27 December 2026: the Studio that exists pauses at a clean point. Its running work is finished first, and its remaining points are done after the move.
14. 27 December 2026: every file of the app was read whole, 366 files by five readers, before the plan was written in detail.
15. 27 December 2026: a cut comes before a move. The plan was reworked after the reading: open the knots, cut, then move. `docs/adr/0015-a-cut-before-a-move.md`
16. 27 December 2026: the Studio that exists stays as it is, for reference. The move works on a copy in one folder of its own, `old-studio/`, which is removed when it is empty.
17. 27 December 2026: the copy stays on a side branch until the owner says it goes onto the main branch. (replaced by 41)
18. 27 December 2026: a step is one small move, about ten files or pieces, and carries its own exact list: what is taken from the copy, and where it is put ("Smaller cards").
19. 27 December 2026: what is left of the first reading is kept: seven pages, 460 test cases and the nine reports, in `docs/materials/readers/`.
20. 27 December 2026: rules that draw nothing live with the tool or thing they are about, not in the ground.
21. 27 December 2026: the sheet's own rules get a part of the ground of their own, `ground-sheet`. The ground has fourteen parts.
22. 27 December 2026: the nine things that seem to serve nothing any more are all left behind, not moved. They are listed on the step "The old folder is empty".
23. 27 December 2026: the seven faults seen while reading are mended after the move, each as a step of its own.
24. 27 December 2026: the unit checks become TypeScript at the last stage, so that the proof stays untouched while everything else moves.
25. 27 December 2026: the owner starts the new session in Madav-Studio himself.
26. 27 December 2026: a figure is written the way the sheet of a data source writes it, everywhere. Built after the move.
27. 27 December 2026: "1.000" typed in English is 1. Built after the move.
28. 27 December 2026: Recently deleted keeps a document and a data source 30 days alike. Built after the move.
29. 27 December 2026: deleting a data source that is used is refused, and what uses it is named (decision 5 stands). Built after the move.
30. 27 December 2026: Copy a dashboard is added after the move.
31. 27 December 2026: who may see what stays as it is today: two roles for the whole app.
32. 27 December 2026: the assistant may change what exists later, with Undo, once every action goes through one door.
33. 27 December 2026: Save as stays out (the decision of 23 December 2026 in the old Studio stands).
34. 27 December 2026: a check refuses two abilities with the same words, and the 54 shared names get names of their own. Built after the move.
35. 27 December 2026: an empty cell in "Ranges of a figure" stays counted as 0.
36. 27 December 2026: nothing is built before the owner says so.
37. 28 December 2026: two stop rules, so that the move cannot run without end: a step that fails twice stops and comes to the owner, and a fault found during the move waits as a step for Later. (the second rule is made exact by 38)
38. 28 December 2026: a fault that was already in the old Studio waits as a step for Later. A fault that the move itself causes is mended at once, in the same step, so that the Studio works as before after every step.
39. 28 December 2026: the list of every file's place is one page, `docs/reference/where-every-file-goes.md`, made in step 4. Every step marks its own rows there.
40. 28 December 2026: after a step the quick checks and those of the part it touched are run. All checks and the full walk are run at the end of every stage.
41. 28 December 2026: the copy of the old Studio may go onto the main branch, in step 2, and `old-studio/` is named in the project's layout.
42. 28 December 2026: a worker starts on Opus 5.6 at medium effort at least. For a harder step the coordinator chooses a higher effort, or Fable 5.2 at medium. A start with less is refused.
43. 28 December 2026: a program tells a session how full its context window is, at 60% and at 70%, counted to where it is compacted. From 70% on no new worker is started. (replaced by 48)
44. 28 December 2026: the owner agrees with the blueprint and the move begins: "I agree with the blueprint. Start building." The steps of stage 1 are agreed with these words. A later stage gets its details and his yes when its turn comes.
45. 28 December 2026: the memory check counts wrongly and is repaired in the template. Until then a coordinator does not hand over on its count: it may compact once, and hands over at 70% of the second round, never after a second compact. If the check refuses a new worker, it waits for the repair and merges `main` in. (replaced by 48)
46. 28 December 2026: the tool that turns the TypeScript parts into the page is esbuild (MIT licence), held at one exact version: "take esbuild". The brief of step 6 names the version.
47. 28 December 2026: the places that were not certain are decided, each as step 4 advised. `endless.js`: ground-door. `filelook.js`: tool-hand-on. `shell.css`: apps/studio, for what is left after the cuts. `shell/archive.js`, `shell/shared.js`, `shell/views.js`: apps/studio.
    `shell/drive.js`: ground-keeping, with only "choose a file in the drive" for tool-bring-in (steps 51 and 105 say so now). `styles/portal.css`: object-chart, for what is left after the cuts.
    The new `madav/` and `madav.product.json`: apps/studio, and `madav/madav-connector.js` to ground-host. The old project's own papers stay behind; an area's rule pages are read when its part's page is written.
48. 28 December 2026: a coordinator is compacted once and carries on. It hands over at 70% of the round after that, counted from where its own session was compacted, and at once after a second compaction. The memory check is repaired and says when.
49. 28 December 2026: the papers of a merge go to the main branch in one pull request. A coordinator looks at a session when it reports or was silent for 30 minutes, and at all of them once after a compaction or a handover.
50. 28 December 2026: five pictures of the old Studio that nothing names stay behind (`labels.svg`, `tab-set-320.png`, `tab-set-393.png`, two in `pics/`). `themes/house.json` and `themes/README.md` stay behind too: the old page builder reads `house.json` until it is replaced.
51. 28 December 2026: a step of stage 2 is accepted when nothing green turns red: every check that was green before it is still green. The old Studio's known red checks stay red and are listed each time; they are mended after the move (decision 13).
52. 28 December 2026: in stage 2 nothing is put on a link. After each round the owner gets the list of what was done and what the checks and the full walk found.
53. 28 December 2026: the owner agrees with stage 2, steps 9 to 28: "Agree, start when stage 1 closes". Building starts by itself once step 3 is merged and stage 1 has passed all checks and the full walk. Step 29 is listed exactly after the doors and read back to him before it is built.
54. 28 December 2026: three lines are written into `CLAUDE.md`: the House theme's date, where the screens are, and the build's command: "Write the first two and the build line". The commands of the guard of the tiers and of the bridge are not written there: they run in the gate and stand in `docs/reference/`.
55. 28 December 2026: the theme's four pictures of other companies, which have no licence beside them (two LinkedIn marks, two Apple logos), are left out of this project: "leave the pictures out". Whoever takes the theme in again leaves them out too.
56. 28 December 2026: the owner gets a private artifact link in this project where he clicks through the real Studio, as with the old Studio's link (step 244): first when stage 1 has closed, renewed after each stage that passed its checks and full walk. It adds to decision 52; the old Studio's own link is not touched.
57. 28 December 2026: every check that step 3 finds red becomes a step of its own, for Later, in stage 11: "Write every red check from step 3 as its own step for Later in stage 11, so that none lives only in a list." One that is red only beside other runs and right alone is a step too.
58. 28 December 2026: decision 57 is changed. Every red check of step 3 is still a step of its own, but not all for stage 11. The coordinator proposes one of three places for each and shows the owner the sorting before anything is mended ("Yes"):
    mended when stage 1 closes (red only by timing); mended at the end of the stage in which its part has moved; stage 11 (what changes what a person sees, needs his decision, or lies half done in the old Studio's paused pull requests).
    A mend is always a step of its own, never inside a step that moves something.
59. 28 December 2026: between stage 1 and stage 2, in this order: the rules are updated from the template (the owner's yes to the change of `AGENTS.md` is given: a session is told at its start that its locks are on, and says so if they are not);
    the coordinator checks whether stage 2 needs anything of the old Studio's repository that is not in `old-studio/`, and tells the owner before going on if it does; it hands over to a new coordinator, whose session has the Madav-Studio repository alone.
    The new coordinator first tells the owner whether it was told "The locks are on"; if not, it starts no worker and tells him. Then it starts stage 2. It and its workers add no second repository to their sessions: with two, the app does not run the project's own locks.
60. 28 December 2026: the owner agrees with where steps 245 to 284 are placed: "Agree with the sorting". Steps 245 and 265 (checks red by turns even alone) are mended at the close of stage 1; step 284 (the unit checks on GitHub) in stage 2;
    steps 252, 254 and 260 at the end of stage 3; step 261 at the end of stage 6; the checks that are behind or red only under load in stage 9; steps 250, 262, 263, 264 and 283 in stage 11. Each later one is read back and agreed when its stage comes.
61. 28 December 2026: the full walk at the end of a stage may be split over three sessions that run side by side, "as long as there is no risk to solution stability": every check still runs exactly once, by sessions that did not build, and the coordinator adds up their counts against the totals on the page of red checks.
    Nothing else of decision 38 changes: the walk runs after every stage, and the next stage does not begin before a fault it finds is mended.
62. 28 December 2026: the full walk at the end of a stage is left out when the built Studio is the same, byte for byte, as when every check last ran on it: "Approved for point 1". Identical files cannot behave differently. The stage then closes on that proof, which is written down with the two marks compared.
    The owner asked that every coordinator follows decisions 61 and 62: they stand in `docs/reference/how-the-move-goes.md`, "Which checks, and when", and in the status file.
63. 28 December 2026: the coordinator may speed the build up wherever that does not risk the stability of the solution, without asking: "I am only worried about time. If there is a way to expedite without compromising the stability risk, you are good to go." What it changes is said to the owner with the next merge.
64. 28 December 2026: the repository is public, by the owner's own hand: "Nothing is private. We are good. I've already made it public, so run everything on Git test wherever you can speed things." GitHub's machines are free for it.
    Step 284 is widened: the old Studio's unit checks for every pull request, and the full walk at the end of a stage, both on GitHub's machines, split over many side by side. When it works, it takes the place of the three sessions of decision 61.
    The coordinator had advised first to look through the copy's old papers, test files and the other branches for real names; the owner said it is not needed.
65. 28 December 2026: the best of both: "if it is better to run faster and efficiently on this or Claude, run it on Claude. Use GitHub wherever you feel it can be done faster. I did not say run everything on GitHub."
    For each kind of check the coordinator takes the place that is faster and as sure, by the times step 284 measures, and writes it on `docs/reference/how-the-move-goes.md`. Building and reviewing stay with sessions.
66. 28 December 2026: the ten steps of stage 1 (1 to 8, 245 and 265) are approved: "Approve all ten". Steps 285 and 286 are agreed: "Agree to both".
    Step 285 gives the guard of older checks the project's own list of files to hold, and the template is not changed by it: "This project's own list".
67. 28 December 2026: step 244 is approved, "Madav Studio link looks good", and the Studio's link stands in `CLAUDE.md` as the link where the owner tries the app: "yes".
68. 29 December 2026: papers are not merged one by one: "my answers, status changes and decisions wait on your own branch, and go to main together with the next merged step". For every coordinator: "This approach applies to all coordinators ahead."
    Only a brief whose worker starts now, or a handover, goes at once. At the end of stage 2 the coordinator tells him how many merges were papers and how many were work.
69. 29 December 2026: three workers at once, where their files do not meet: "Up to 3 for now". In stage 2 one worker a joined script, never two in one; the later doors start once step 10 is merged.
    Five were weighed and wait for the seven-day limit, which resets on 30 December 2026: he can raise the number then. Step 289 is looked at early in stage 2: "Yes".
70. 29 December 2026: the move comes first: "our priority and focus is on first moving and restructuring code to TypeScript. Unless the bug is high priority and high impact, we consider it. If it is rare, we move it last."
    So steps 292 (one short click on an arrow counts more) and 293 (the note after a sort) wait for stage 11: "Move it last, write the exception". The check of the doors lists the one name of step 293 as known.
71. 29 December 2026: what was agreed is applied to every step, not only to the end of a stage: "Even point 1, we had agreed on it. Why is it not implemented?" A step whose built Studio is the same byte for byte as `main`'s runs no block of the walk and no pressed point (decision 62).
    The unit checks are run by GitHub on the pull request, never by hand in a session, once step 284 is on `main` (decisions 64 and 65). A worker and a reviewer run only what reads the files a step changed. The coordinator's briefs of steps 9 and 10 asked for more than that: its fault.
72. 29 December 2026: up to five workers at once: "increase 3 worker sessions to 5 ... It is not mandatory to have 5 sessions all the time. I will leave it to your decision, as long as you are able to run 5 sessions without putting each other at risk and you are able to manage."
    The coordinator chooses how many, never two in the same files or the same joined script, and fewer when the seven-day limit or its own memory calls for it.
73. 29 December 2026: stage 3, "The ground is drawn out", is agreed as read back: the 35 moves of steps 30 to 64 into thirteen parts of the ground, nothing a person sees changed: "yes".
    Its three mends of red checks (steps 252, 254 and 260) go after the move, by decision 70. It starts when stage 2 has closed.
74. 29 December 2026: step 300, a program for the routine part of a move, is the first step of stage 3 and serves every later stage that moves pieces: "do it", then "yes" to the step as read back. It is tried on the smallest part first, and dropped without harm if it does not help.
    A standing word for every coordinator: "Do not propose anything that puts the entire stability at risk. I am not a developer ... act as an architect of this project, guiding me in the right direction. Do not misguide me."
    And: "You are going too fast." He is written to only when a step is merged or a decision is his, in a few plain lines, one thing at a time.
75. 29 December 2026: one brief may hold all the steps of one part: "point 3 is good for me with absolute caution". So: one part a brief and never two; a very large part is cut in two briefs; every step keeps its number, its order and its review; the tests and the refusal of a red merge stay as they are.
76. 29 December 2026: a pull request of papers alone is not let past the unit checks: "Let's not do point 4." Every pull request is tested, with no exception a program judges. And for every proposal of a coordinator: "Always explain the risk to me in detail when you propose something."
77. 29 December 2026: each worker writes what the next one must know into a file of its own, one a part, and the coordinator writes the one line a part on the main page that says where it is: "yes" to point 6. So pull requests built side by side no longer meet on one page.
    A review stays at its full strength also where a program did the work: "Let's skip 5." Of the coordinator's six points, 1, 2, 3 and 6 are agreed, 4 and 5 are dropped.
78. 29 December 2026: the owner's rules stand where every session reads them: "make sure you clearly put these decisions and agreements into the plan so that every agent and coordinator follows these guidelines. Always remember, stability is the key priority."
    Seven lines under "Project rules" in `CLAUDE.md` and the command of the full walk, on his "yes" to the exact lines; the whole table on `docs/reference/how-the-move-goes.md`.
79. 29 December 2026: step 29, "a thing says its own kind", is not built in stage 2 but with each thing, right after that thing has moved: "With each thing later". Its list showed 168 places and 157 lines, and it would have been the first step of stage 2 to change what runs.
    Stage 2 closes with the doors. Step 29 stands in stage 4 and is cut into one small step a thing when that stage's details are read back to him. The list: `docs/reference/where-a-kind-is-named.md`; what he read: `docs/pages/step-29-when.md`.
80. 29 December 2026: a stage closes only on a full walk that passes: "After every stage, one full walk is mandatory." A walk that ends "did not pass" is no passed walk, whatever else is proven, and decision 62 does not overrule a red result. The coordinator had closed stage 2 on two red walks and the proof of the same bytes, and was corrected.
    To put it right: "Mend FX23 first". Step 294 is built now; then the full walk runs until it passes clean; nothing more is merged until then, and the reviews that run finish and wait.
81. 29 December 2026: the bridge gets a small safety step before the next moves: "First". Every script the bridge makes becomes strict, so that a wrong write fails loudly as in the old code, and a check holds that a made script is carried into a downloaded file wherever the script that asks for it is.
    It is step 302, built alone right after "Words" is merged, and reviewed like a move. The risk named to him: it changes all 13 scripts the bridge has made so far. The next moves wait for it.

82. 30 December 2026: a row of a move never stays behind only to save work on checks: "A row never stays only to save work on checks. If that is the only reason, it moves." A step with rows that stayed is "Done in part", and every such row stands on one list (step 305).
83. 30 December 2026: an old check that holds less after a move is named, never passed over: "A reviewer who sees that a check would hold less says so in plain words on the step." Every such check stands on one list, with the step that makes it whole again (step 306).
84. 30 December 2026: the move's temporary helpers, the names that begin with "cut" and the thin lines, are counted on the status page: "Both must be zero before the move is called finished." (step 307).
85. 30 December 2026: where several steps come in one pull request (decision 75), "The reviewer signs each step by its own number, with what was tried for that step".
86. 30 December 2026: the status page carries "An honest forecast: at today's pace, when does stage 3 close, and when does the whole move end?", brought up to date when a stage closes (step 308).
    All five: `docs/materials/2026-12-30-five-observations.md`. The coordinator's answer named no risk to stability in any of them.

87. 31 December 2026: the old checks that hold less since the moves and that no step makes whole are made whole now, in one small step: "Now, one small step". Risk named: none to the Studio, only checks change; about a day of one worker and one reviewer (step 309).
88. 31 December 2026: a worker pushes to its own branch after each finished piece, with no pull request until its step is ready: "After each piece". It replaces "pushes once" for the time before the pull request is open.
89. 31 December 2026: a papers pull request (status, plan, briefs, decisions, the report) is tested by GitHub and merged by the coordinator without a reviewer: "Papers: tested only". Every pull request that changes code or a check is reviewed, with no exception.
    `CLAUDE.md`, "Every pull request is tested and reviewed at full strength, with no exception", still says more than this: its line changes only on his yes to the exact words.
90. 31 December 2026: a highly critical fault found on the way is mended earlier only on the owner's word: "Only on my word".
91. 31 December 2026: the page's weight before the first screen had grown from 6,227 KB to 6,405 KB over stage 3, and the sheet's last cut landed at 6,437 KB over a limit of 6,430 KB. "Raise to 6,600, shorten beside it".
    The limit (`beforeAppKB`) is 6,600 KB until step 310 is merged, which shortens the made scripts and puts it back to 6,430 KB. No move raises it further.
92. 31 December 2026: two parts of the full walk are red on `main` because the walk's own helper is behind (the app is right). It is mended at the end of stage 3, before the stage's walk, not now: "End of stage". It is step 312.
93. 31 December 2026, by the coordinator, told to the owner: the lines that say how TEXT writes a figure (row 7 of the first move of figures)
    stay inside the formula engine in `packages/ground-formulas`, not in `packages/ground-figures` as the plan named: only the engine uses them, and two parts would have handed each other their rules in a ring.
94. 31 December 2026: how many workers build at once is the coordinator's to decide, up to the five `CLAUDE.md` allows: "Whenever it is safe to run 5 worker sessions, go ahead with 5. You said it is riskier now, so I'm leaving it to your decision".
    Safe means: no move starts before the one it waits for is merged, and no two workers are in the same files. Today that gives two or three. `CLAUDE.md` is not changed: "Do not change anything in CLAUDE.md."
    No line of `CLAUDE.md` is proposed to him, for decision 89 neither, unless he asks.
95. 31 December 2026: the Studio's link is renewed with today's build, 20 moves into stage 3, ahead of decision 56 (after a stage has closed): "Renew it now".
    Risk named to him first: no full walk has run on these moves, so a fault could show in the link; none to the project. Decision 56 stands for the close of each stage.
96. 1 January 2027: one full walk runs once both pull requests of step 48 are merged, before stage 3 closes: "Walk after step 48". Risk named to him first: none to the Studio;
    two blocks are known red through the walk's own helper (decision 92, step 312, unchanged), so it says "did not pass" and is brought to him as it is. It does not close the stage: the stage's own walk still runs.
97. 1 January 2027: step 317, the pressed point that expects a stamp without its year and is red since the year changed, is mended with step 312 at the end of stage 3, before the stage's walk: "With step 312, end of stage 3".
    Risk named to him first: none to the Studio, the app is right; any full walk before then shows that one line red again.
98. 1 January 2027: step 323, the shared list of actions that can lose a colleague's change, is mended after the whole move: "After the whole move". It is not held critical (decision 90); the move carries it as it is.
    Risk named to him first: the fault stays for weeks; it needs two people at one shared list behind the sign-in, and no real user is on it yet.
99. 1 January 2027: step 320, the count of helper lines on his page (68 shown, 77 true), is mended with steps 312 and 317 at the end of stage 3, before the stage's walk: "End of stage 3".
    Risk named to him first: none to the Studio; until then his page shows nine lines too few.
100. 2 January 2027: step 327, the viewer whose sign-in answers late and who keeps an editor's buttons for the visit, is mended at the end of stage 3, before the stage's walk: "End of stage 3". The coordinator had advised after the whole move.
    Risk named to him first: it changes what the product does during the move, and costs one worker and one reviewer more before the stage's walk. It is built by a worker and a reviewer of its own, after the last move of stage 3 is merged.
101. 2 January 2027: step 338, the app in Madav's own window that takes the page holding it for Madav without looking, is mended at the end of stage 3, before the stage's walk: "End of stage 3 (Recommended)".
    Risk named to him first: it changes what the product does during the move; it needs a fact from Madav's side first, and a wrong check could lock Madav's own window out of the assistant. Waiting: the repository is public.
    How it is shown stays out of the papers for that reason. It is built by a worker and a reviewer of its own, after the last move of stage 3 is merged.
102. 2 January 2027: step 331, the slide deleted in one tab and changed in another that is lost where the browser gives no database, is mended after the whole move: "After the whole move". The coordinator had advised the end of stage 3.
    Risk named to him first: the loss stays possible for weeks; it is rare and old, and the move neither caused nor changed it.
103. 2 January 2027: the coordinator may use `claude-fable-5-2` for workers and reviewers wherever a task is complex: "Feel free to use Fable wherever necessary for complex tasks, I have enough Fable credits available."
    `CLAUDE.md` allows it already ("or `claude-fable-5-2` at `medium`: the coordinator chooses, and the brief says which and why") and is not changed. Every pull request is still tested and reviewed by a session that did not build it.
