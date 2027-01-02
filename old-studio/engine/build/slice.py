"""The playing slice: the parts of the app a downloaded dashboard file carries (step DF1, the owner's observations 349 and 350).

The owner chose "Same view and animation" and "Yes, playing slice only": a dashboard downloaded as HTML shows and plays what the app
shows, and carries only what shows and plays that dashboard. What it carries is said in the one list of the page's scripts
(engine/scripts.json): PARTS, SCRIPTS, ASKED and REFUSED below are made from it (python3 -m engine.scripts --write), never by hand.
Each part is the app's own, carried whole and unchanged (never a copy written a second time), in two ways:

  PARTS    files of templates/ written into the text block `viewer-src` of templates/shell.html, in this order, the file's own viewer last
  SCRIPTS  scripts the page already holds, named by their id: the page hands their own text to the file when it writes one
           (`viewParts` in templates/shell/views.js reads the ids from `data-slice` on `viewer-src`, which the build fills in from here)

REFUSED says what is never in a file, whatever is asked: slides' own screens and their editor, any editing screen, the Help, Admin
Control's table (the register and the core engine), the readers and the joins, the shared store, a drive, the sign-in and the assistant.
tests/test_slice.py holds that the page carries exactly this list and that nothing refused is on it.
"""

# files written into `viewer-src`, in their order (the pure rules a file asks, then the file's own viewer)
PARTS = (
    "presenting.js",                   # is it presented? the app's and a file's one question (FX22)
    "away.js",                         # whatever a click opens shuts at a press elsewhere (observation 451): the app's and a file's one rule
    "menu.js",                         # the one menu (EN2): a tile's Measure, By and three dots, a controller's dropdown, the app's and a file's one
    "ticks.js",                        # the one list of values to tick (EN5): a pivot's own filters in a file (V22)
    "exact.js",                        # a figure added exactly, as whole ten-thousandths (PF9): the app's and a file's one rule
    "exact.for-ground-counting.js",    # exact adding (cut out of exact.js, step 31)
    "howmade.js",                      # how a total is made, its word beside it (R-Total-2): the app's and a file's one rule and drawing
    "names-value-named-ordered.js",
    "names.js",                        # what a name is (KN1): a file finds a kept name by the app's one rule
    "filters-filter-said-words.js",
    "filters.js",                      # what a filter is (FL1): a file ranks its rows by the app's one rule
    "periods.js",                      # a day's week, month, quarter and year: the app's, a chart's axis and a pivot's in a file (PT1, CP1b)
    "views/lib/widgets/chead.js",      # a chart's head and its three dots, one rule for the app and a file (U11)
    "views/lib/widgets/headdraw.js",   # the head drawn: its icons, Measure and By, the three dots, the app's and a file's one drawer (HD1)
    "views/lib/widgets-plot-whether-less-measure.js",
    "views/lib/widgets/plot.js",       # what every drawn chart asks: room for its figures, a rise's colour, the whole (CP1f)
    "views/lib/widgets-figures-rules-right.js",
    "views/lib/widgets/figures.js",
    "views/lib/widgets-order-members-stand.js",
    "views/lib/widgets/order.js",      # the order a chart's members stand in: by another figure, by hand, turned round (CP1b)
    "views/lib/widgets/partcol.js",    # the colour of one part of a chart, of a rise, a fall and what is below zero (CP1b)
    "views/lib/widgets-beside-figures-several-measures.js",
    "views/lib/widgets/beside.js",     # two or three measures of a chart beside each other (CP1a)
    "views/lib/widgets/axes.js",       # the scales of a chart with two, and Combined's one drawing (R-Drawn-3)
    "stack.js",                        # a stacked chart's one rule (U15f)
    "views/lib/widgets/coldraw.js",    # columns, a line and an area drawn, the app's and a file's one drawing (CP1g)
    "views/lib/widgets/tabs.js",       # a dashboard's tabs as values (U1): the file's tabs are the app's
    "views/lib/widgets/cards.js",      # everything on a dashboard: the eye list's rows and its icon (U3, U15d)
    "win.js",                          # the one window (EN6): the eye list stands in it
    "eyelist.js",                      # Everything on this dashboard: the eye list's one window, the app's and a file's (HD1)
    "views/lib/widgets/dsteps.js",     # steps on a dashboard as values (U6): the strip handed as a thing
    "views/lib/widgets-goal-borders-change-same.js",
    "views/lib/widgets/goal.js",       # a figure and its goal: how near, its colour, sign and words, its drawing (GF1)
    "views/lib/widgets-tablook-totals-averages-changes.js",
    "views/lib/widgets/tablook.js",    # a table's Total row and its colours by value (GF1b)
    "stamp.js",                        # when its figures were last brought in (GF1)
    "stamp.for-object-chart.js",       # the line itself (cut out of stamp.js, step 31)
    "filelook-logo-cleaner.js",        # the logo's rule (cut out of filelook.js, step 59)
    "filelook.js",                     # the band, the forms, the count of lines, a strip as values (U11)
    "views/lib/widgets/stock.js",      # a stock chart: its marks and its drawing, one rule for the app and a file (CP2a)
    "views/lib/widgets/pie2.js",       # a pie whose small slices stand in a second one (CP2a)
    "views/lib/widgets-fillmap-name-matched-country.js",
    "views/lib/widgets/fillmap.js",    # a map whose countries are filled by their figure (CP2b)
    "fileplay.js",                     # the what-if's sliders in a file (FD3)
    "motion.js",                       # the motion engine (L1)
    "spotlight.js",                    # the spotlight's rules (Y3)
    "spotbox.js",                      # the spotlight laid on a page (Y3)
    "fullscale.js",                    # the scale of a page in full screen (U15e)
    "dashfit.js",                      # a dashboard presented laid like a slide, the app's and the file's one rule (DP2)
    "scrolly.js",                      # told by scrolling: the steps follow the reader's scroll (ST6, F10)
    "notice-counts-spike-record.js",
    "notice-sentence-language.js",
    "notice.js",                       # the notices read from a chart's figures (FR-N), the app's and the file's one rule (FL1)
    "matter.js",                       # depth, light and material (FR-I): a file wears it flat, with shadows at rest (FL1)
    "timeplay-months-frame-shows.js",
    "timeplay.js",                     # play through time and its one rule of the handle (FR-B), the app's and the file's (FL1)
    "timebar.js",                      # the handle's one bar: the show's and the file's (FL1)
    "viewer.js",                       # the file's own viewer: it counts under the file's filters and draws
)

# scripts of the page handed to a file by their id, in their order: (id on the page, the part it holds)
SCRIPTS = (
    ("shell-endless", "endless.js"),       # what moves without an end moves only while it is in view (observation 476, SP4), the app's and a file's one watcher
    ("shell-said", "said.js"),             # what is said for a moment, at the foot (EN9): a chart's head says it in the app and in a file by one maker
    ("shell-reorder", "reorder.js"),       # the one drag (EN10): the eye list's rows put in another order, in the app and in a file
    ("shell-looks", "looks.js"),           # a block's and a thing's looks, asked by the canvas
    ("shell-cutblocksrecordspacestock", "blocks-records-pace-stock.js"),
    ("shell-cutblocksbudgetburndown", "blocks-budget-burn-down.js"),
    ("shell-cutblocksforecastoutlier", "blocks-forecast-outlier.js"),
    ("shell-blocks", "blocks.js"),         # the living blocks (L4)
    ("shell-cutfigsdatesclock", "figs-dates-clock.js"),
    ("shell-figs", "figs.js"),             # figures as a thing writes them, asked by the canvas
    ("shell-cutlivingfiguresreadworked", "living-figures-read-worked.js"),
    ("shell-living", "living.js"),         # figures that count by themselves in words
    ("shell-chipf", "chipf.js"),           # a chip's filter rule, asked by the motion engine
    ("shell-recipes", "recipes.js"),       # recipes, "When … then" (L2), asked by the canvas's mover
    ("shell-cutcellstablerules", "cells-table-rules.js"),
    ("shell-cutcanvasmodelrounding", "canvas-model-rounding.js"),
    ("shell-canvas", "canvas.js"),         # the canvas: the one drawer of a block and a strip, the mover, the step player, the thing player
    ("shell-cuthomeplanwrittenfigureread", "homeplan-written-figure-read.js"),
    ("shell-cuthomeplannumberwrittensame", "homeplan-number-written-same.js"),
    ("shell-homeplan", "homeplan.js"),     # how a figure is written, asked by the living figures
)

# scripts of the page handed only to a file that holds what asks for them: (id on the page, the parts it holds, what asks)
ASKED = (
    ("shell-pivot", ("pivot-said-sentences.js", "pivot.js", "pivotdraw.js"), "pv"),       # a pivot table: its rules and its one drawing, the app's and a file's (V22)
    ("shell-callouts", ("callouts-kept-note-notes.js", "callouts.js"), "co"),       # notes on a chart's marks, a chart then and now, one drawn as art or as a town: only where the page holds one (step VF2, F687)
    ("shell-thennow", ("thennow-years-months-may.js", "thennow.js"), "tn"),
    ("shell-figart", ("figart.js",), "mt"),
    ("shell-formulas", ("morefns.js", "morefns-handed.js", "fillfns.js", "fillfns-handed.js"), None),       # the later functions of a formula (step FN3), where a table of the file asks one (PORTAL.formula.later)
)

# never in a file: a part whose path starts with one of these, or is one of these
REFUSED = (
    "editor-tabletools-formula-typed-said.js",
    "editor",                          # editing screens, slides' own screens
    "panel.js",
    "inplace.js",
    "sorter.js",
    "chooser.js",
    "gallery.js",
    "views/lib/slide.js",
    "present-words-french-spanish.js",       # presentations and their files
    "present",
    "deckfile.js",
    "deckin-text-web-page.js",
    "deckin.js",
    "deckcharts.js",
    "deckappears.js",
    "deckread-sentences-left-out.js",
    "deckread.js",
    "opendeck.js",
    "decksecs.js",
    "brand-names-words-colours.js",
    "brand.js",
    "help",                            # the Help
    "help.js",
    "helpview.js",
    "register-descriptions.js",
    "register-json-sentence-patterns-names.js",
    "register.js",                     # Admin Control's table, the app's shell
    "register.json",
    "core-switchboard.js",
    "core.js",
    "shell-speak-rules.js",
    "shell",
    "ingest-file-plain-values.js",     # the readers and the joins
    "ingest.js",
    "bringin.js",
    "pictures-brought-in.js",
    "pictures.js",
    "dbopen-browser-database-opened.js",
    "dbopen.js",
    "sources-columns-changes-headings.js",
    "sources.js",
    "sheetface-column-formula-worked.js",
    "sheetface.js",
    "gridsheet-french-spanish.js",
    "gridsheet.js",
    "sheettabs.js",
    "watch.js",
    "views/lib/kpihost-words.js",
    "views/lib/kpihost.js",
    "workspace.js",                    # the shared store, a drive, what is kept
    "drive-saved-copy-parts.js",
    "drive.js",
    "history.js",
    "keeping-app-alone.js",            # what the app alone keeps on this device: the talk, the basket, icons of one's own, ideas looked at
    "assist-cleaner-description.js",
    "assist.js",                       # the assistant
    "assistant.json",
    "ideabox.js",
    "shell-keeping-rules.js",          # what the shell keeps on this device: a page's answers, a kept record told as a change
)

MARK = "@@slice@@"


def refused(part):
    """Whether a part may never go into a file."""
    return any(part == r or part == r + ".js" or part.startswith(r + "/") for r in REFUSED)      # a file, a folder of parts by its joined name, a part of that folder


def ids():
    """The ids of the page's scripts a file carries, as the page reads them (one line, a space between)."""
    return " ".join(i for i, _ in SCRIPTS)
