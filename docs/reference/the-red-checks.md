# The red checks of the old Studio

Every check of the old Studio that was red on the copy in `old-studio/` on 28 December 2026, and one found the day after (entry 39), an entry each. 39 were found, and 37 are left.
Gone, because they are mended: entry 1, the block of the walk at line 827 (step 245), and entry 21, the pressed point `F516` (step 265). The other entries keep their numbers.
One of them is red by turns (13823): a green run of it proves nothing.
What was green then stays green: a step of the move is accepted when nothing green turns red (decision 51). What checks there are and what they need: `docs/reference/the-old-checks.md`.

| Kind | How many there are | Red always, or by turns | Red beside others, right alone |
|---|---|---|---|
| Unit check files | 214 | 0 | 6 |
| Check programs no unit check starts, the colours and sizes, the empty start | 4 | 0 | 0 |
| Blocks of the walk | 558 | 16 | 8 |
| Pressed points | 523 | 3 | 4 |
| **Together** | | **19** | **18** |

The app page is walked with 240 of the same 558 blocks. 9 of them are red there, all in the first part below: lines 1034, 1070, 1366, 3486, 6104, 25562, 34389, 37466 and 43841. 38843 and 44504 were red there beside others and right alone.

The old one long run of all 558 blocks was red in 20 of them: the first part below without 13823, and five of the second part (30665, 36387, 40602, 40697 and 41627). Its end is right: no error of the page on any page of the walk.

## How to get this list again

One command, at the top of the project: `node tools/old-red.mjs`. It runs every kind, runs each red one again alone, and ends with the list. It takes about six and a half hours.

- `red, known` is on this page. `red, new` is not, and the command fails for it. In a known block it also names a further line that was red only beside others. `red beside others, right alone` is no fault, and is compared with the second part below.
- On GitHub's machines, all kinds side by side, in about 20 minutes: `docs/reference/how-the-move-goes.md`, "The old Studio's checks on GitHub's machines".
- Some kinds alone: `node tools/old-red.mjs --kind units,points`. The kinds are `page`, `programs`, `units`, `points`, `walk` and `app`.
- One part alone, so that a step checks what it touched: `node tools/old-red.mjs --only test_cells,D2,"EN5: "`. Unit files go by a word of their name, points by their number, blocks by words of their first line. A name that nothing has is refused.
- It changes nothing in `old-studio/`, and it is not part of the gate.
- The command knows the red ones, the skipped one and what stays behind from one file, `tools/old-red-known.json`. A check of its own holds that file and this page to each other.
- A step that mends a cause takes its line out of `tools/old-red-known.json` and its entry off this page, in the same pull request.

## Red always, or by turns

### 2. Block of the walk, line 1034: `on each tile, without the pencil`

- **What it tries**: A reader opens a dashboard and changes nothing. Above it stand its tools: Play this dashboard, the lens, Dive in and the way to its source.
- **What it shows instead**: One tool more, Copy a link to this view. It was added on purpose, and the check does not know it. Nothing is wrong in the app.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-d.md`, there line 1034.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 3. Block of the walk, line 1070: `the further forms and choices of a KPI`

- **What it tries**: A person opens the window that adds a figure and looks at the forms and choices it offers. The check wants Height among the choices for bars.
- **What it shows instead**: Height is not offered for bars, only for other forms. The app was changed on purpose. Nothing is wrong in it.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-d.md`, there line 1070.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 4. Block of the walk, line 1366: `combined charts, trends, small charts`

- **What it tries**: A person puts a histogram and other forms on a dashboard, and filters the page with a slicer and a timeline. The check has fixed figures it wants to see. Two of its lines are red.
- **What it shows instead**: Smaller figures, because an earlier part of the same block leaves one month chosen. With no month chosen every figure is right.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-d.md`, there line 1366.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 5. Block of the walk, line 3486: `reading in parts: a large file`

- **What it tries**: A person brings in untidy files. The app reads them a piece at a time and must give exactly what a second reader, in Python, gives.
- **What it shows instead**: The app's answer has one empty field more (`face`). No figure, day or word differs.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-d.md`, there line 3486.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 6. Block of the walk, line 6104: `A design theme's Look and Main`

- **What it tries**: A person puts a logo into the logo box of a slide and presses Undo. The box is empty again, and the logo is gone from the theme's record too.
- **What it shows instead**: The box is empty, and Redo brings the logo back. The file stays in the theme's record, where nothing shows it. No rule says that it must leave.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-d.md`, there line 6070.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 7. Block of the walk, line 8560: `The slide create screen (plan step S11`

- **What it tries**: A person links a text on a slide to another page and opens the list of pages. Each page stands whole on its line, inside the window.
- **What it shows instead**: Every page does. The check also measures a newer button above the list, Put it, and fails on that.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-d.md`, there line 8526.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 8. Block of the walk, line 13823: `A table's formulas (plan step N15c`

- **What it tries**: A slide's table has a figure that came with its file, 312.4, made by a formula the app cannot work out. A person changes another cell and opens that figure within half a second. The figure stays.
- **What it shows instead**: The figure is lost: the text of the formula is saved over it, and a reload keeps it so. **This is a fault of the app: work is lost, rarely.**
- **When it is red**: By turns, alone too. It was right in both runs here, so a green run of it proves nothing.
- **On the old Studio's own list**: Yes: `full-1-d.md`, there line 13789.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 9. Block of the walk, line 14567: `Charts on a slide stay live`

- **What it tries**: A person adds a chart to a slide with the Chart button. It stands in its place, chosen, with its whole panel. The check wants the row Legend in that panel.
- **What it shows instead**: The panel has no row Legend, because this chart has one series only. That is as it should be.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-d.md`, there line 14533.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 10. Block of the walk, line 15212: `The sweep (plan step D4`

- **What it tries**: A person uses the app in French and Spanish and reads its sentences. The check wants the French sentence for a full tab word for word.
- **What it shows instead**: The sentence says "montrez" where the check wants "affichez". Both are right French. It stands twice in the app's dictionary.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-d.md`, there line 15178.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 11. Block of the walk, line 24749: `One right-pane builder, every capability`

- **What it tries**: A person chooses the big figure of a dashboard and finds every setting of it in the right panel. The check wants a card named A figure.
- **What it shows instead**: That card is now four: Goal, How it shows, Compare with, and Size. Every setting is there.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-e.md`, there line 24715.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 12. Block of the walk, line 25562: `CS1: the tour deleted`

- **What it tries**: A person opens How to and reads its page Keyboard shortcuts. The check wants one sentence there word for word.
- **What it shows instead**: The sentence now also says "on a slide", and the page has one part more. Both are right.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-e.md`, there line 25528.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 13. Block of the walk, line 34389: `FX21: a dashboard's title row holds the page's tools`

- **What it tries**: A person looks at the title row of a dashboard on wide and narrow screens, on a tablet, in the dark, in French and Spanish. The tools stand in a fixed order. Six of its lines are red.
- **What it shows instead**: The row has the newer tool Copy a link to this view, which the check does not know. All six lines are red for that alone.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-e.md`, there line 34355.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 14. Block of the walk, line 34655: `No reload after a save (plan step DA3p2c`

- **What it tries**: A person changes a data source and saves. The dashboard shows it without a reload, and reads the same after a true reload. The check wants a sorted column to be unsorted after that reload.
- **What it shows instead**: The sort stays after the reload. The app was changed on purpose.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-e.md`, there line 34621.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 15. Block of the walk, line 37466: `NE1: a data source started empty`

- **What it tries**: A person starts an empty data source and pastes nine tables into it. What is kept is the very record that the Paste window makes.
- **What it shows instead**: The record has one entry more (`alias`, the name a heading had before). Rows, figures and kinds are the same.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-e.md`, there line 37432.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 16. Block of the walk, line 37680: `TE2f: `

- **What it tries**: A person looks for a word in a sheet of 250,000 rows and replaces one. The right word is found and replaced, and the app reads only the small part of the sheet that holds it: 20,000 values at most.
- **What it shows instead**: The right word is found and replaced. But the app reads 262,406 values. Since the old step R-Read-3 it reads one whole column again after each change (`addNames` in `templates/cells.js`), to find headings that stand again further down. **The check is right, and the app reads too much**: with `addNames` switched off it reads 12,405 values and the check is green. The reviewer of step 3 tried it and decided so. It is an old fault of the app.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: No. The old Studio's full test was made before that step came in.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and what is red is a count, the same in every run here, not a time.

### 17. Block of the walk, line 43841: `BU1: a step the example's notes name`

- **What it tries**: A person opens the example dashboard How to and reads the note under a chart, which says step by step how it was made. Each card it names is in the app under that name.
- **What it shows instead**: Many notes name cards by names they no longer have, for example What it counts and Numbers and dates. **This is a fault of the app: the reader looks for something that is not there.** The old Studio counted 117 of the 128 notes.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `full-1-e.md`, there line 43807.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 18. Pressed point `D10`: A workbook's look

- **What it tries**: A person brings in a workbook with a coloured heading, a bold column, a yellow cell and a wide column. It looks the same here.
- **What it shows instead**: The cells come in right, and none of the look does: no colour, no bold, no width. It was never built.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `docs/handoff.md`, section 7, and `full-1-b.md`, `full-1-c.md`, as unfinished.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 19. Pressed point `D11`: A workbook's rules, lists, notes and links

- **What it tries**: A person brings in a workbook with a list to choose from, a note, a link and a colour rule. One line says "1 list, 1 note, 1 link, 1 rule left out".
- **What it shows instead**: The cells come in right, and nothing says what was left out. It was never built.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `docs/handoff.md`, section 7, and `full-1-b.md`, `full-1-c.md`, as unfinished.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

### 20. Pressed point `F254`: Things left over when a layout is changed

- **What it tries**: A person gives a full slide another layout. What does not fit the new layout stays readable, at a fair size.
- **What it shows instead**: Two things. A picture is cut to a narrow strip, 9 by 0.63 inches: **a fault of the app**, not finished. On another slide a shape is larger than the check wants, and can be read well: there the check is behind.
- **When it is red**: Always, alone too.
- **On the old Studio's own list**: Yes: `docs/handoff.md`, section 7, and `full-1-b.md`, `full-1-c.md`, as unfinished.
- **Red in the old Studio at `0bb31357` too**: Yes. The copy is the same byte for byte, and the old Studio found it red itself, on 27 December 2026.

## Red beside other runs, right alone

No fault of the app made these red. **This part holds what has been seen so far.** On a busy machine another check may fall. One that is right when it runs again alone is added here, and is never called a new fault.

### 22. Unit check file `test_notices`: the line under a chart

- **What it tries**: Files are brought in, and every kind of chart that has a line of words under it is put on a dashboard and on a slide, in three languages. Each line says what the rows say.
- **What it shows instead**: For some charts in Spanish the line was still empty when the check looked.
- **When it is red**: Beside three other files it was red, after 18 minutes. Alone it was right, in 5 minutes.
- **On the old Studio's own list**: Yes: `docs/handoff.md`, section 7, as one that can fall when the machine is busy.
- **Red in the old Studio at `0bb31357` too**: Only while the machine is busy, there as here: the check waits a set time, and a busy machine needs longer. Nothing is wrong in the app as far as this check shows.

### 23. Unit check file `test_charts_file`: the downloaded page says what the app says

- **What it tries**: Every form of a chart is drawn in the app and in the downloaded page, from the same rows, also after a filter is pressed. Both show the same figures and names.
- **What it shows instead**: The page did not load again within 30 seconds, and the check stopped after 56 (`page.reload: Timeout 30000ms exceeded`).
- **When it is red**: Beside other runs, in the review of this step, on a busier machine. Right when it ran again alone. It was right in the builder's own run.
- **On the old Studio's own list**: No.
- **Red in the old Studio at `0bb31357` too**: Not known: the old Studio does not name it. The files are the same, and the check waits a set time that a busy machine does not keep to. Nothing is wrong in the app as far as this check shows.

### 24. Unit check file `test_members`: a name is what the sheet shows

- **What it tries**: A person opens a data source kept from before, brings in a newer file, adds rows and changes a column's kind. Every name in it stays what the sheet shows, and the work for 5,000 names takes under 5 seconds.
- **What it shows instead**: One line was red, about the names that went ("the names that went are bounded: 5,000"). Every value in it was right but the last, the time: the work took longer than 5 seconds.
- **When it is red**: Beside other runs, in the review of this step, on a busier machine. Right when it ran again alone. It was right in the builder's own run.
- **On the old Studio's own list**: Yes: `docs/handoff.md`, section 7, as one that can fall when the machine is busy.
- **Red in the old Studio at `0bb31357` too**: Only while the machine is busy, there as here. The check measures how long the work takes, and on a busy machine it takes longer. Nothing is wrong in the app as far as this check shows.

### 25. Unit check file `test_points`: the list of points holds itself

- **What it tries**: The points finished last and the everyday habits are pressed as a person does, and each works to its end. The rest of the file holds the form of the old list.
- **What it shows instead**: The habit `looktwice`: three cells that should be bold were not bold yet when the check looked.
- **When it is red**: Beside other runs, in the review of this step, on a busier machine. Right when it ran again alone. It was right in the builder's own run.
- **On the old Studio's own list**: No.
- **Red in the old Studio at `0bb31357` too**: Not known: the old Studio does not name it. The files are the same, and the check waits a set time that a busy machine does not keep to. Nothing is wrong in the app as far as this check shows.

### 26. Unit check file `test_presenting`: is it presented?

- **What it tries**: A show runs in the app and in a downloaded page. Everything that asks whether something is being presented asks at one place, and the keys of a show stand where a finger reaches them. To ask 330 words takes a few milliseconds.
- **What it shows instead**: To ask the 330 words took 46.6 milliseconds, longer than the check allows.
- **When it is red**: Beside other runs, in the review of this step, on a busier machine. Right when it ran again alone. It was right in the builder's own run.
- **On the old Studio's own list**: No.
- **Red in the old Studio at `0bb31357` too**: Not known: the old Studio does not name it. The check measures how long the work takes, and on a busy machine it takes longer. Nothing is wrong in the app as far as this check shows.

### 27. Unit check file `test_records`: what is kept beside the slides

- **What it tries**: A cover's files, a design theme's and the band of the front page are kept, and the browser gives them back late or not at all. Nothing is written over before it has been read.
- **What it shows instead**: One line was red. A cover is set as the theme has it while its record is still on its way, and then Undo is pressed. The file's cover was not back, whole, when the check looked.
- **When it is red**: Beside other runs, in the review of this step, on a busier machine. Right when it ran again alone. It was right in the builder's own run.
- **On the old Studio's own list**: Yes: `docs/handoff.md`, section 7, as one that can fall when the machine is busy.
- **Red in the old Studio at `0bb31357` too**: Only while the machine is busy, there as here: the check waits a set time, and a busy machine needs longer. Nothing is wrong in the app as far as this check shows.

### 28. Block of the walk, line 30665: `FX15: the presenter window keeps the show`

- **What it tries**: A person starts the show from the home, as on a screen on the wall. The page reloads, and the show goes on with the same pages.
- **What it shows instead**: The show went on, with four pages where three were counted before the reload: the first count came before the last page was there.
- **When it is red**: In the one long run of the whole walk, with other runs beside it. Right in a process of its own, with two others beside it.
- **On the old Studio's own list**: No.
- **Red in the old Studio at `0bb31357` too**: Not known: the old Studio does not name it. The files are the same, and the check waits a set time that a busy machine does not keep to. Nothing is wrong in the app as far as this check shows.

### 29. Block of the walk, line 33994: `Observation 460`

- **What it tries**: A person rolls the home page until a tile comes into view. Its figure counts up from nought to 169k.
- **What it shows instead**: The counting had begun before the check looked: the first figure it saw was 134k. The last one was right.
- **When it is red**: Beside other runs, four times. Right when it ran alone.
- **On the old Studio's own list**: No.
- **Red in the old Studio at `0bb31357` too**: Not known: the old Studio does not name it. The files are the same, and the check waits a set time that a busy machine does not keep to. Nothing is wrong in the app as far as this check shows.

### 30. Block of the walk, line 36387: `XH1: the everyday habits of a spreadsheet`

- **What it tries**: A person types a figure into a running total. A line says that it stays as the rows are put in order.
- **What it shows instead**: The line under the sheet still had its older words when the check looked.
- **When it is red**: In the one long run of the whole walk, with other runs beside it. Right in a process of its own, with two others beside it.
- **On the old Studio's own list**: No.
- **Red in the old Studio at `0bb31357` too**: Not known: the old Studio does not name it. The files are the same, and the check waits a set time that a busy machine does not keep to. Nothing is wrong in the app as far as this check shows.

### 31. Block of the walk, line 38843: `EN5: one list of values to tick`

- **What it tries**: On a dark screen a person filters a dashboard by a figure, from 110 up, and then presses Clear. Every row comes back.
- **What it shows instead**: Only four of the seven tiles were drawn when the check looked first, so it counted wrongly. The filter and Clear did what they should.
- **When it is red**: Beside other runs. Right when it ran again alone.
- **On the old Studio's own list**: Yes: `docs/handoff.md`, section 7, as EN5, one that can fall when the machine is busy.
- **Red in the old Studio at `0bb31357` too**: Only while the machine is busy, there as here: the check waits a set time, and a busy machine needs longer. Nothing is wrong in the app as far as this check shows.

### 32. Block of the walk, line 40602: `PW1: the presenter's window`

- **What it tries**: A presenter goes on and back, in their own window and in the room. Both windows stand at the same place after each press.
- **What it shows instead**: After one press on Back the two windows did not yet stand at the same place. Before and after it they did.
- **When it is red**: In the one long run of the whole walk, with other runs beside it. Right in a process of its own, with two others beside it.
- **On the old Studio's own list**: No.
- **Red in the old Studio at `0bb31357` too**: Not known: the old Studio does not name it. The files are the same, and the check waits a set time that a busy machine does not keep to. Nothing is wrong in the app as far as this check shows.

### 33. Block of the walk, line 40697: `PS1: presenting and slides as people know them`

- **What it tries**: A presenter presses on, and each press brings the next point of the slide, flying in. Back takes the last one away.
- **What it shows instead**: The first point had not yet flown in when the check looked. The later ones were right.
- **When it is red**: In the one long run of the whole walk, with other runs beside it. Right in a process of its own, with two others beside it.
- **On the old Studio's own list**: No.
- **Red in the old Studio at `0bb31357` too**: Not known: the old Studio does not name it. The files are the same, and the check waits a set time that a busy machine does not keep to. Nothing is wrong in the app as far as this check shows.

### 34. Block of the walk, line 41627: `SV1e: each tab of the browser keeps its own words`

- **What it tries**: A person pastes more than the browser has room for and reloads at once. The app says so, and what was kept before still stands.
- **What it shows instead**: What was kept before stood, and the app offered the changes that were not saved. The sentence the check waits for was not there when it looked.
- **When it is red**: In the one long run of the whole walk, with other runs beside it. Right in a process of its own, with two others beside it.
- **On the old Studio's own list**: No.
- **Red in the old Studio at `0bb31357` too**: Not known: the old Studio does not name it. The files are the same, and the check waits a set time that a busy machine does not keep to. Nothing is wrong in the app as far as this check shows.

### 35. Block of the walk, line 44504: `PN2c: the right panels of living blocks`

- **What it tries**: A person chooses a living block, a strip of steps or a controller. Its right panel stands in the new form, in the light, in the dark and in two languages.
- **What it shows instead**: The page did not answer within 15 seconds, so the panel was not read.
- **When it is red**: On the app page, with other runs beside it. Right when it ran again alone, and right on the test page.
- **On the old Studio's own list**: No.
- **Red in the old Studio at `0bb31357` too**: Not known: the old Studio does not name it. The files are the same, and the check waits a set time that a busy machine does not keep to. Nothing is wrong in the app as far as this check shows.

### 36. Pressed point `B35`: Send a link that opens the page with these filters

- **What it tries**: A person copies a link to a filtered dashboard, and someone opens it. The same filters stand. A link that is damaged opens the page and says "This link could not be read whole".
- **What it shows instead**: That sentence was not there when the check looked.
- **When it is red**: Beside other runs. Right when it ran again alone.
- **On the old Studio's own list**: No.
- **Red in the old Studio at `0bb31357` too**: Not known: the old Studio does not name it. The files are the same, and the check waits a set time that a busy machine does not keep to. Nothing is wrong in the app as far as this check shows.

### 37. Pressed point `P71`: Entrances and exits

- **What it tries**: A person lets a box rise into a slide at the next press. While it comes in, it moves.
- **What it shows instead**: The movement was not to be seen at the moment the check looked.
- **When it is red**: Beside other runs. Right when it ran again alone.
- **On the old Studio's own list**: No.
- **Red in the old Studio at `0bb31357` too**: Not known: the old Studio does not name it. The files are the same, and the check waits a set time that a busy machine does not keep to. Nothing is wrong in the app as far as this check shows.

### 38. Pressed point `V1`: See in one sentence what a pivot shows

- **What it tries**: A person drags the field Shop into the rows of a pivot table. The sentence above it says "for each Country, then Shop".
- **What it shows instead**: The sentence said "for each Country" alone: the drag did not arrive.
- **When it is red**: Beside other runs. Right when it ran again alone.
- **On the old Studio's own list**: No.
- **Red in the old Studio at `0bb31357` too**: Not known: the old Studio does not name it. The files are the same, and the check waits a set time that a busy machine does not keep to. Nothing is wrong in the app as far as this check shows.

### 39. Pressed point `F348`: One click on the More arrow beside an empty Target

- **What it tries**: A person clicks the More arrow beside the empty Target of a chart: 0, then 1, then 2, then Less: 1. An arrow held down counts on after 0.4 seconds, as it should.
- **What it shows instead**: 3 and 4 where 1 and 2 are wanted, or figures near them.
- **When it is red**: Beside other runs. Right alone, 4 of 4, and with only the processor held busy, 10 of 10. With other points starting in the same run it was red in 6 of 9.
- **Why**: The check is behind. It means to lift the button 20 thousandths of a second after pressing it. All points of a group are pressed by one program.
  That program stands still for a second when it starts another point. The lift is then sent too late, so the button is truly held, and the app counts on as it does for a held arrow.
- **Is it the app?**: Not for this red. A click of 0.06 to 0.3 seconds was counted once in 49 of 49, on a page slowed 4 to 12 times or frozen for up to 1.5 seconds while the button was lifted.
- **A fault of the app beside it, not mended (step 292)**: When the browser's own process, not the page, hangs for more than about half a second during a short click, the app counts on by itself.
  Hung for 0.6 seconds, a click of 0.08 seconds counted 2 too many, 6 of 6 times; for 1 second, 5 to 7 too many. For 0.2 seconds it was right, 6 of 6. It was not seen to come by itself.
  The lift carries its true time, and `holdStep` (`old-studio/templates/panel.js`, line 149) does not look at it.
- **To see that fault**: With a figure in the Target, press More, stop the browser's main process 40 thousandths of a second later (`SIGSTOP`), lift at 80, and let it go on after 1 second (`SIGCONT`).
- **To see the red**: Hold the pressing program still for half a second before each lift, with nothing else running. The same presses are red (a, b, d and e). With 0.3 seconds it is right.
- **On the old Studio's own list**: Yes: `docs/handoff.md`, section 7, as one that is right alone and red now and then when the machine is busy.
- **Red in the old Studio at `0bb31357` too**: Only while the machine is busy, there as here. Found on 29 December 2026 by the walkthrough of stage 1 (step 289).

## Skipped, so not passed

A check that is skipped did not pass. The command names each one, never counts it as green, and fails for one that is not known. One is known:

- `test_the_emblem_is_shown_the_same_way`, in the unit check file `test_brand`: no emblem is plugged in, here and in the old Studio.

On a machine with no browser many more are skipped, and the command fails for each. Some checks pass over a part and still say that they passed. The command names those too: with no browser `test_endless` and `test_core_engine`; without LibreOffice `test_deckfile`, the empty start and eleven blocks of the walk.

## Found and mended without an entry

**The block of the walk at line 41164, `FX23: on a dashboard the tiles close up by themselves`** (step 294), red by turns, alone too, on a page that did not change. Its two red lines were always "a tile pasted takes the first hole it fits" and "a table added from the insert bar stands in the first free place", at one of its two widths and never at both.

- **What it was**: the check is behind, and the app is right. No tile ever stood in a wrong place: the pasted tile was missing, 7 tiles where the check wants 8.
  The block opens two pages, 1440 and 1024 wide, side by side in one browser, and one browser has one clipboard. Each page presses Ctrl+C, waits 250 thousandths of a second and presses Ctrl+V.
  When the other page copies in between, the first finds the other's tile there, pastes nothing and says so. That is what was decided: what was copied last is what a paste brings (5916 of the old Studio).
- **When it was red**: on a quiet machine in 22 of 32 runs, beside others and under load in 2 of 22. A busy machine hid it, because the two pages then stand further apart in time.
- **How it was found**: the red words were read for how many tiles there are, not only for where they stand. Then two pages copied and pasted with a set time between the two copies.
  In one browser 30, 100 and 200 thousandths apart was red every time, for the page that copied first; 300 and 400 was never red. With a browser each it was never red.
- **What was done**: the two widths copy and paste in turn, on the reviewer's decision. Nothing else in the block changed. It is still red when a pasted tile takes a wrong place: that was tried with three faults planted in the app's placing.
- **For a new check**: two pages that press Ctrl+C side by side need a browser each, or take turns. Blocks that run side by side do not meet: each has a browser of its own.

## Not on this list

- **A fault with no check**: the old full test found by hand that the list of slides beside a slide being read jumps back to the top (`old-studio/docs/briefs/FULL1-MENDS.md`, half 1, number 1). No check is red for it.
- The six unit files that test only the old rule pages are green. They stay behind, and the command leaves them out: `docs/reference/the-old-checks.md`.
