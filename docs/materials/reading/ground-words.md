# Words and the look: what the reading found

The part `packages/ground-words`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/shell/languages.js` (3,600 lines): The one list of the app's sentences in English, French and Spanish, and the fixed frames round a name, a figure or a date.
  - Uses of a higher tier: The shell.
  - Written twice: sourceout.js and sourcepaper.js carry their own sentences; about 30 English texts stand twice in this list
  - Worth knowing: Words of every process, tool and thing are mixed here: over 7,000 texts, then the frames (2825-3582), whose order matters, the first that fits wins. The last lines (3586-3597) name places on the screen by their style names, so they break if those change. A few
    entries need the company's name while loading, and it hands its list to the shell. It names other makers' programs.
- `engine/company.py` (661 lines): Reads the company's settings (names, colours, words, drives, sign-in, foot, switches), cleans each and hands them to the page.
  - Holds pieces of other parts: How a figure and a date are written: currency signs (lines 184-208); Values and their cleaners: blocks, drives (lines 308-409); Who may see and change: groups (lines 412-458); Values and their cleaners: foot, switches (lines 461-522); Keeping and
    sharing: how long kept (lines 525-538); The page builder: hand-over (lines 541-660).
  - Written twice: brand.js, core.js, filelook.js, drive.js, workspace.js, shell.html, canvas/slides.js, functions/api/store.js
  - Worth knowing: Its four trade blocks name gone scripts.
  - Why this place: A double of the page; words and look are its core, beside seven other cleaners.
- `templates/fwords.js` (235 lines): The French and Spanish of the formula card: what each function does, why an answer does not lie in its cells, and the sentences with a cell's address in them.
  - Uses of a higher tier: The shell.
  - Worth knowing: Words alone. Their English stands in fpicks.js and formula.js and is the key they are found by, so a sentence changed there loses its translation here.
- `templates/shell/speak.js` (216 lines): How the app speaks French and Spanish: it watches every page and puts the listed words in place, leaves names a person gave alone, and brings English back. Also keeps speaker's notes and captions.
  - Holds pieces of other parts: Presentation: notes and captions kept (lines 200-215).
  - Uses of a higher tier: The shell.
  - Written twice: Month names in other languages are also in the reading and figure files
  - Worth knowing: Ground that touches the screen: the rules (1-125) could stand alone, the watcher reads and writes every page. Glued piece.
  - Why this place: The notes and captions at its end are not about words.
- `templates/present/words.js` (53 lines): The show's own sentences in French and Spanish.
  - Uses of a higher tier: The shell.
  - Written twice: templates/shell/languages.js holds the rest of the dictionary
  - Worth knowing: Only a list of words, but glued into the show's script and handed to the shell's dictionary as it loads; it can leave the show freely.

## Its pieces in other files

- The sentences, parts, remedies and groups in three languages: in `templates/fhow.js`, lines 29-322.
- What functions do, examples, reasons: in `templates/fpicks.js`, lines 243-466, 617-650.
- Names, words, colours, look: in `templates/brand.js`, lines 31-74, 1410-1560, 1696-1726.
- A rule as a sentence, read back, its words: in `templates/judge.js`, lines 72-89, 460-644.
- The theme as values and steps: in `engine/theme.py`, lines 41-138.
- The French and Spanish words: in `templates/tcards.js`, lines 582-661.
- The fixed sentences and how amounts are written: in `engine/report.py`, lines 41-100.
- Its sentences in three languages: in `templates/masters.js`, lines 347-403.
- Its sentences in three languages: in `templates/newer.js`, lines 59-78, 247-270, 307.
- It said in sentences: in `templates/pivot.js`, lines 506-543.
- The look of the email: in `engine/report.py`, lines 134-167.
- Its sentences in French and Spanish: in `templates/sourceout.js`, lines 162-194.
- Findings and facts said in sentences: in `templates/profile.js`, lines 178-207.
- The filter said in words: in `templates/filters.js`, lines 183-209.
- The sentences for what is left out: in `templates/deckread.js`, lines 70-94.
- Own words: in `templates/views/lib/kpihost.js`, lines 1410-1433.
- Whether less of a measure is better, read from its name in three languages: in `templates/views/lib/widgets/plot.js`, lines 47-68.
- The working said in sentences: in `templates/working.js`, lines 17-35.
- A check and its result said in sentences: in `templates/datarules.js`, lines 147-163.
- Sentences: in `templates/cells.js`, lines 142-154, 2993-2995.
- Its sentences and search words in three languages: in `templates/tguide.js`, lines 126-141.
- Dates and clock: in `templates/figs.js`, lines 66-78.
- The sentence, by language: in `templates/notice.js`, lines 118-130.
- Its sentences in three languages: in `templates/sortcard.js`, lines 81-93.
- Its sentences in French and Spanish: in `templates/sourcepaper.js`, lines 123-134.
- Its words in French and Spanish: in `templates/filterways.js`, lines 117-127.
- The foot's words in three languages: in `templates/board.js`, lines 87-95.
- French and Spanish: in `templates/gridsheet.js`, lines 1334-1342.
- Its sentences in three languages: in `templates/quickbar.js`, lines 237-245.
- Its sentences in three languages: in `templates/versdiff.js`, lines 159-167.
- A colour's name from its shade: in `templates/dyes.js`, lines 6-13.
- The sentence of a what-if or a plan: in `templates/handle.js`, lines 73-78.
- Sentence patterns, names of data, phrase words: in `templates/register.json`, lines 2-4.
- Its sentences in three languages: in `templates/dyes.js`, lines 22-23.
