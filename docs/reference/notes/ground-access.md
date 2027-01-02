# Notes from "Who may see and change" (step 56)

For whoever moves the rest: step 145 (the rest of `shell/shared.js`) and step 148 (the two files of the web address). Only what is new beside the notes of the moves before it; `ground-keeping.md` is read first.

## What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1**, `functions/api/assist.js`, who is asking | Nothing | It runs on a server: the web address takes the file as it lies, and the bridge carries a part into the page alone. It is the same text as row 4, letter for letter, and two checks hold the two the same | Step 148 |
| **2**, `assist.js`, who is an editor | Nothing | The same reason. It is also the first function of row 3 once more | Step 148 |
| **3**, `functions/api/store.js`, roles | Nothing | The same reason | Step 148 |
| **4**, `store.js`, who asks | Nothing | The same reason | Step 148 |
| **5**, `shell/shared.js`, who reads | By hand, in part (`whoReads`, nine functions): by groups or not, the role until the sign-in is known, what each of the two answers says, a mark in letters, the role by the two lists, whose offline copies are cleared, what the page tells | `RO`, `who`, `whoIn`, `viewer`, `whoSet`, the condition of who is asked, both calls, the 1,200 ms, the race and what each failure ends in, every writing of the role, the small store, the offline copies, the two hung names. They run as the script loads, or set what the whole shell reads | Step 145 |

- It stands in `shell-keeping-rules.js`, beside the pieces of `ground-keeping`: no script file, no name that begins with `cut`, no thin line. One line takes it (`WR`), just before `RO`.
- 0.5 KB more before the first screen and in a downloaded presentation; a downloaded dashboard is the same. One nudge and its Undo are `main`'s, 29,773 and 28,388: nothing here is asked by either.

## The refusals of the program

- Rows 1 to 4: "is no script of the old page. The program moves scripts of old-studio/templates/ alone". Right: they stay.
- Row 5: "the file changed after these lines were read". With its lines it could not go either: values the whole shell reads, and lines that run as the script loads. So it was cut by hand, and the two rows of `where-every-file-goes.md` are by hand too, as step 51's were.
- The program did not refuse the carried piece at its first carrying (step 302): the made script's name was on the list already.

## What the next one has to know

- **Nothing is handed in.** Only what takes values and gives one left. Each page thing is asked by the old line at its old moment, so there is no question to get wrong, and `test/values-alone.test.ts` refuses the rest.
- **A rule is asked where its answer was worked out before, never earlier.** The role by the lists is asked after the name and the mark are written down: a list that is no list stops there, and by then the name stands. Asked one line higher, a person whose list is broken would have no name.
- **`viewer` has to stay a declared function.** It is asked while the page is put together, before its own lines have run. As a `var` it stops the page; a test turns red for it.
- **No turn more in a chain of answers.** `.then(WR.letters)` stands where `.then(function (buf) { … })` stood. One turn more, and the role is painted after something it was painted before.
- Strict changes nothing in the piece.
- **Three rules of a role say different things**, and are carried so. Whoever makes them one decides each with the owner:

| Asked | The page (`whoReads`) | The store (`roleOf`) | The assistant (`editor` in `assist.js`) |
|---|---|---|---|
| By the lists, on neither, `others` missing | editor | viewer | no |
| Both lists empty | everybody an editor (`on` is false, nobody is asked) | everybody an editor | everybody |
| By groups | what the store answered; a viewer until then | by the verified token's groups | everybody who is signed in (step 230) |

  The build always writes `others`, so the first row is met only with a block or a `roles.json` written by hand (step 328).

## Every place where it is decided by something the page or the asker could change

None was changed. The page's half decides which tools are shown; the store decides what is kept.

| Where | What decides | What it gives |
|---|---|---|
| `shared.js`, `RO` | The block `ro-data` of the page: `on`, `by`, `others`, `editors`, `viewers` | `on` switches the roles off; a block that cannot be read is no roles; the others say the role |
| `shared.js`, `who.role`, and the attribute `data-viewer` | Values in the page | Every tool asks the first; three files read the attribute (`reading.js`, `hand.js`, `spotbox.js`) |
| `shared.js`, the condition | `SNAP`, `HOSTED`, `FILE` (the attribute `data-file`), `location.protocol`, and whether the browser has `fetch`, `crypto.subtle` and `TextEncoder` | Each of them ends the asking, and everybody is an editor there |
| `shared.js`, the answers | The sign-in's answer, or the store's; one that fails or never comes | The role until then stays: by the lists an editor where `others` is not "viewer", by groups a viewer |
| `shared.js`, a late answer by the lists | It comes after 1,200 ms | The role is right at once, but `whoSet` is not asked, so the attribute stays as it was for the whole visit. By groups it is asked. An old fault, carried: step 327, below |
| `shared-who-reads.ts`, `byLists` | The two lists the page holds | The role is worked out in the page |
| `shared.js`, `signedAs` | `portal.signed`, which the page writes itself | Whether the offline copies of somebody else are cleared; a small store that cannot be read clears nothing, one that is full still does |
| `store.js` and `assist.js`, `who` | Until the host's two settings are set: the header `cf-access-authenticated-user-email` | The address. Once they are set: the signed token alone |
| `store.js`, `maySave` | Roles that cannot be read while the settings are not set | Nobody is refused; once they are set, everybody |
| `store.js` and `assist.js`, `editor` | `roles.json` beside the page: no object, or both lists empty | Everybody is an editor |
| `store.js`, `groupsOf` | The claim named in `roles.json`, at the token's top or under `custom` | The groups, from the verified token alone |
| `store.js`, `whoAsk` | By groups while the settings are not set | A viewer, and the address of the header |
| `assist.js`, `editor` | It does not know groups | Everybody it lets ask is an editor (step 230) |
| `store.js` and `assist.js`, `foreign` | `Origin` and `sec-fetch-site` | Another site is refused; only a browser sends the two truly |

## An old fault, carried: a late answer by the lists (step 327)

Where everybody else is an editor and the sign-in names a viewer after more than 1.2 seconds, `who.role` is "viewer" and the attribute `data-viewer` is never set. The shell asks the first and refuses; the dashboard's tiles ask the second (`canHand` in `hand.js`) and do not.
On `main`, in a browser: 188 buttons on a dashboard instead of 119, and Duplicate in a tile's three dots is done and kept in that browser. Nothing is seen that a viewer does not get anyway, and the store refuses what is shared (403).
The other way round, an editor who comes late lacks tools until the page is opened again. `test/the-page-half.test.ts` holds both as they are ("after the wait"): whoever mends it changes those two tests.

## How it was proved

- **The page's own lines run in a box** (`packages/ground-access/test/the-page-half.ts`): what they ask is handed in by `with`, so a store that refuses throws as its name is said, and everything is written down with the time and the turn of the chain at which it was asked.
  The lines as they stood are kept beside (`test/old/shared-who-reads.js`), the lines of today are read from `shared.js`. Whoever changes either file sees at once what differs.
- 100,000 made-up stories, none differs; 3,000 of them and 9,264 odd answers, two at a time, stay as tests. 42 faults laid in, in the part and in the lines that stay, were each seen: each function emptied once, each refusal made looser by one case, one turn more, the condition in another order.
- **Look whether the stories get as far as the question.** Three in four ask somebody, one in three reads a mark, one in eleven clears a copy.
- In a browser both builds stood at one address behind `page.route`, with the real `store.js` behind them in Node and a signed token made for the test.
- **A copy of `main` in which a snapshot was made is not `main` any more**: Settings shows its row. Keep one copy for what writes, another to compare with.

## Which old checks need what

- **None turned red**: no check looks for one of the moved lines, and none loads `shared.js` by itself.
- **One was right and held less, and has its lines since this pull request**: `tools/check-offline.mjs` lines 47 and 48 hold that only a mark of the address is kept under `portal.signed`. They read `shared-who-reads.ts` too, and that file may hold no `setItem` and no `portal.signed` at all.
  The first line proposed looked there for `.setItem("portal.signed", e)` alone. The reviewer found what it passes over: the piece has the sign-in's address as `j.email`. **Where a rule has a value under another name than the old line did, forbid the act and not the name.**
- The unit checks that say what the shell must not hold read the made script by `moved.left()` or by its name, and so this part's file too: nothing to add.

## The time it took

About an hour and a half in one session, 1 January 2027, by its clock. The cut was made in a copy outside the project before the plan was sent, so it stood, pushed, with its tests and the 100,000 stories, half an hour after the start. The rest was the browser and the long checks.
**Look at the pictures of a walk, not only at "the same"**: one screen of mine was the home twice, for the address was wrong, and both builds agreed on it.
