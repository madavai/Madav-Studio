# OP1: open your own presentation as it is (the record of the build)

Step 3 of the ten; the brief `OP1.md`, the table of what a file can hold `OP1-table.md`, decisions 5970 to 5979 (`docs/adr/5970-your-own-presentation-opens-as-it-is.md`; 5980 to 5989 are for its next two
parts). Branch `claude/s17-OP1`, #1071. It goes in as three pull requests: texts, shapes, pictures and tables (this one); charts, entrances and diagrams; Make it beautiful.

## 1. What a person sees (first part)

- **A presentation file dropped on the home** (or by New, New presentation, Upload) opens one window: how many slides, pictures and tables it holds, its slides' titles, one calm line of what will not come along with its
  slides, and four ways. **Open it as it is** stands first and is chosen; Enter opens it.
- **A presentation under the file's own name**, with as many slides, each under its own title, its sections, hidden slides, speaker's notes and the way each slide comes in.
- **Every slide as the file has it**: texts with their levels, marks, numbers, indents, bold words and links; shapes, free forms, lines and groups; pictures with their cut, form and frame; tables with their style, bands,
  borders, widths and joined cells; grounds. Each can be pressed and changed; a list is one text to type in, and a new line goes on in its look.
- **A link in the words opens** beside the app where the slide is read, presented or stands in a downloaded page.
- **About** in the head of the presentation's page, and "About this presentation" in its tile's three dots: the file it came from and the same list, by slide.
- **A file that cannot be read is said as what it is**: damaged, locked with a password, of the old format.

## 2. How it stands in the code

`docs/reference/deckfile.md`, "Open your own presentation as it is", and `docs/reference/canvas.md`, "A paragraph's own level, mark and indents". New: `templates/deckread.js` (the one reading), `templates/opendeck.js` (the window,
the list, About), `tests/opendecks.py` with its four files, `tools/check-opendeck.mjs`, `tests/test_opendeck.py`. Gone: the reading of a presentation's XML in `templates/deckin.js` and `PORTAL.brand.deck`.

## 3. Speed and size

- 60 slides with pictures, a file of 70 MB (`python3 tests/opendecks.py --sixty <file>`): read and laid out in 0.8 s, its slides made in 2.3 s, on this machine; the brief asks for ten.
- The page before the first screen: see the pull request; all of the new code comes after the shell (`PORTAL.late`), but the canvas's own values.

## 4. What it does not do

- An entrance is named and not yet played, a diagram named: the step's second part. (Its charts are drawn since the second part's first session, P8.)
- The words of a slide number or a date stand as they were written; comments, times, films and sounds are named.
- What a layout or the master draws is one picture behind the slide, not things to press.
- A row put into a table of a file wears the look of the row beside it, as in every table of the app: its turns of colour are then set by hand.
- A file is not kept beside its slides: only its name, the day and the list.
- One text holds 2,000 letters or 60 lines; what is beyond is said with its slide.

## 5. What pressing by hand found, mended before the review

Ten things pressed by hand with the answers worked out first (`docs/briefs/dive/done.md`, point 11; the answers stand in the pull request). Found and mended: words beyond a text's room left out without a word; a form with no size
and no words laid as nothing one could press; the window's count of tables and pictures; a sorted table that took its rows' turns of colour with it, on a slide and on a dashboard; a slide with no title that lost its name in the
presentation file; two buttons under a finger's reach on a phone; "and 7 more" left in English in French and Spanish; a window that said "true" for a file that could not be read.

A reviewer's hand press then found two, each held by a check that fails without its change: a theme's lightened and darkened colours came too dark (F246: `tint` and `shade` are mixed as light is, one rule `PORTAL.brand.core.mixed` for both readers); and a line made
after words with a look of their own was seen plain while typed and took their look once left (F247: it is drawn in it from its first letter).
