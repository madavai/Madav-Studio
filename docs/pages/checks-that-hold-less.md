# Old checks that hold less

- Kind: Guide

On this list: 20 old checks. Each still passes, and sees less than it did before a piece of the Studio moved. No step makes 3 of them whole yet. The Studio itself is not touched by this: it is what nobody would notice if it broke. The list is made from `docs/reference/checks-that-hold-less.md`, never typed here.

## The list

| The check | What it no longer holds | The move that caused it | What makes it whole | The step that does it |
|---|---|---|---|---|
| **test_sec** | A forbidden word (the word for running a text as code) in a NOTE of a moved part's own file: it walks over `templates/` alone; in code it sees the word, through the made script. | Step 62 | When it walks over `packages/*/src` too, as `test_grid.py` does. | **No step yet** |
| **test_sources** | A forbidden word (the deleted window) in a NOTE of a moved part's own file: it walks over `templates/` alone; in code it sees the word, through the made script. | Step 62 | When it walks over `packages/*/src` too, as `test_grid.py` does. | **No step yet** |
| **test_theme** | A forbidden word (the theme's name) in a NOTE of a moved part's own file: it walks over `templates/` alone; in code it sees the word, through the made script. | Step 62 | When it walks over `packages/*/src` too, as `test_grid.py` does. | **No step yet** |
| **test_assist** | That the name of the assistant's secret key stands nowhere in the app's frame: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| **test_canvas** | That deleted names of the shell and the show stay deleted: the moved speaker and the show's words are not looked through. | Step 37 | When the rest of the shell and the show has moved and the check reads `speak.ts` and `present-words.ts` of `packages/ground-words/src/` too. | Step 145 |
| **test_dashreads** | That a dashboard is made in one place: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| **test_deckfile** | That the numbers of a downloaded slide's shapes are given by one rule: the show's moved words are not looked through. | Step 37 | When the rest of the show has moved and the check reads `packages/ground-words/src/present-words.ts` too. | Step 127 |
| **test_dlook** | That the app's frame never wears a dashboard's theme: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| **test_eyes** | That the list of the eye is opened by one rule of the shell: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| **test_filefoot** | That deleted words of a file's foot stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| **test_handon** | That nobody cuts a dashboard's tab into pages by itself: the moved speaker and the show's words are not looked through. | Step 37 | When the rest of the shell and the show has moved and the check reads `speak.ts` and `present-words.ts` of `packages/ground-words/src/` too. | Step 145 |
| **test_headdraw** | That a deleted row of the shell stays deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| **test_homeplan** | That deleted parts of the home stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| **test_join** | That what every tab holds is written in one place (`setItem(` with the key of a kept list): the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and line 28 reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| **test_layouts** | That the old ways to begin a slide stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| **test_menu** | That the old rows of themes stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| **test_portal** | That nothing opens a new tab of the browser: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| **test_presenting** | That the show moves by the one rule of touch, and keeps no rest and no spotlight of its own: the show's moved words are not looked through. | Step 37 | When the rest of the show has moved and the check reads `packages/ground-words/src/present-words.ts` too. | Step 127 |
| **test_slice** | That the show has no second rule for how a dashboard is laid: the show's moved words are not looked through. | Step 37 | When the rest of the show has moved and the check reads `packages/ground-words/src/present-words.ts` too. | Step 127 |
| **check-judge** | That no part of the shell asks for the business rules, which are not offered yet: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
