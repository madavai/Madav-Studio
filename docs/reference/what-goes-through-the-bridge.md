# What goes through the bridge

Every name the old Studio's scripts hang on their one shared name (`PORTAL`), with the script that offers it and the scripts that ask for it.
Made by `node tools/bridge.mjs --write` from `old-studio/templates/`, never by hand. The whole of it, every file named: `apps/bridge/src/names.json`.

## The count

- **613 names** hang on the shared name.
- **613 are still asked for** by an old script: 604 by their own name, 9 because the name they hang under is. This is what shrinks as the parts move.
- 505 are still offered by an old script, 102 have moved. Of those that moved, **102 go through the bridge today**.
- 6 are offered by no script: the old page builder or a check writes them.

## How to read it

- A name is a path under the shared name: `exact` is `PORTAL.exact`, and `shell.lang` is `PORTAL.shell.lang`, hung by another script than `shell` itself.
- What is asked counts for the longest name that is offered: `PORTAL.exact.add(1, 2)` asks for `exact`.
- A script that hands a name on whole (to a function, or `PORTAL.kpiHost[which]`) asks for everything that hangs under it too.
- A name under another stays as long as the name it hangs under is asked for: the reader does not see every way through it. "Through its home" says so.
- "Only where its home stands": the old script hangs it only if the name it hangs under is there (`if (PORTAL.history) PORTAL.history.moved = …`). The bridge hangs it the same way.
- A script does not ask itself. Only `old-studio/templates/` is read: the old checks and the old page builder are not.
- `workspace.js` walks over the whole shared name, so it asks for every name at the first level. It is counted in.

## The names

| Name | Offered by | Asked by |
|---|---|---|
| `RULES` | no script: the page builder or a check writes it | 2: `shell/documents.js`, `workspace.js` |
| `SIGNS` | `shell.html` | 9: `canvas/files.js`, `canvas/sheetbook.js`, `cells.js` and 6 more |
| `anywhere` | `anywhere.js` | 5: `editor/drawing.js`, `editor/pane.js`, `viewlink.js` and 2 more |
| `assist` | `assist.js` | 6: `shell/bar.js`, `shell/documents.js`, `shell/shared.js` and 3 more |
| `atlas` | `views/lib/widgets/model.js` | 7: `deckcharts.js`, `helpview.js`, `shell/views.js` and 4 more |
| `away` | `away.js` | 9: `canvas/tabletools.js`, `editor/hero.js`, `menu.js` and 6 more |
| `axes` | `views/lib/widgets/axes.js` | 6: `viewer.js`, `views/lib/widgets/coldraw.js`, `views/lib/widgets/kpi.js` and 3 more |
| `barplan` | `barplan.js` | 5: `present/export.js`, `rowfit.js`, `shell/bar.js` and 2 more |
| `beside` | `views/lib/widgets/beside.js` | 10: `viewer.js`, `views/lib/widgets/coldraw.js`, `views/lib/widgets/forms.js` and 7 more |
| `blocks` | `blocks.js` | 27: `canvas/moving.js`, `canvas/objects.js`, `canvas/renderer.js` and 24 more |
| `board` | `board.js` | 5: `views/lib/widgets/forms.js`, `views/lib/widgets/kpi.js`, `views/lib/widgets/lines.js` and 2 more |
| `borders` | `views/lib/widgets/model.js` | 4: `deckcharts.js`, `shell/views.js`, `views/lib/widgets/cforms.js` and 1 more |
| `brand` | `brand.js` | 12: `deckread.js`, `editor/files.js`, `editor/head.js` and 9 more |
| `bringin` | `bringin.js` | 13: `assist.js`, `editor/gestures.js`, `editor/head.js` and 10 more |
| `bringin.seam.drive` (only where its home stands) | `shell/drive.js` | through its home: 13 |
| `bringin.seam.folder` (only where its home stands) | `shell/watched.js` | through its home: 13 |
| `callouts` | `callouts.js` | 8: `canvas/objects.js`, `canvas/renderer.js`, `editor/notes.js` and 5 more |
| `camera` | `camera.js` | 6: `canvas/guides.js`, `canvas/objects.js`, `editor/camstep.js` and 3 more |
| `canvas` | `canvas/guides.js` | 103: `brand.js`, `callouts.js`, `canvas/forms.js` and 100 more |
| `canvas.HAND` | `canvas/ownforms.js` | 7: `cells.js`, `deckfile.js`, `layouts.js` and 4 more |
| `canvas.MERGES` | `canvas/forms.js` | 7: `cells.js`, `deckfile.js`, `layouts.js` and 4 more |
| `canvas.SHADED` | `canvas/ownforms.js` | 9: `brand.js`, `cells.js`, `deckfile.js` and 6 more |
| `canvas.UNITS` | moved, was `canvas-guides-units.js`, `canvas/guides.js` | 9: `cells.js`, `deckfile.js`, `editor/drawing.js` and 6 more |
| `canvas.adjust` | `canvas/forms.js` | 9: `cells.js`, `deckfile.js`, `editor/gestures.js` and 6 more |
| `canvas.grow` | `canvas/grow.js` | 8: `cells.js`, `deckfile.js`, `editor/shapes.js` and 5 more |
| `canvas.hand` | `canvas/ownforms.js` | 7: `cells.js`, `deckfile.js`, `layouts.js` and 4 more |
| `canvas.handFx` | `canvas/ownforms.js` | 8: `cells.js`, `deckfile.js`, `layouts.js` and 5 more |
| `canvas.inUnit` | moved, was `canvas-guides-units.js`, `canvas/guides.js` | 8: `cells.js`, `deckfile.js`, `editor/drawing.js` and 5 more |
| `canvas.join` | `canvas/guides.js` | 9: `cells.js`, `deckfile.js`, `editor/gestures.js` and 6 more |
| `canvas.merge` | `canvas/forms.js` | 8: `cells.js`, `deckfile.js`, `editor/insert.js` and 5 more |
| `canvas.nfCode` | `canvas/guides.js` | 8: `cells.js`, `deckfile.js`, `layouts.js` and 5 more |
| `canvas.ofUnit` | moved, was `canvas-guides-units.js`, `canvas/guides.js` | 8: `cells.js`, `deckfile.js`, `editor/drawing.js` and 5 more |
| `canvas.order` | `canvas/guides.js` | 7: `cells.js`, `deckfile.js`, `layouts.js` and 4 more |
| `canvas.outline` | `canvas/forms.js` | 8: `cells.js`, `deckfile.js`, `editor/insert.js` and 5 more |
| `canvas.own` | `canvas/ownforms.js` | 15: `canvas/renderer.js`, `cells.js`, `deckfile.js` and 12 more |
| `canvas.points` | `canvas/forms.js` | 11: `cells.js`, `deckfile.js`, `editor/gestures.js` and 8 more |
| `canvas.series` | `canvas/guides.js` | 8: `cells.js`, `deckfile.js`, `editor/tables.js` and 5 more |
| `canvas.smooth` | `canvas/forms.js` | 9: `cells.js`, `deckfile.js`, `editor/gestures.js` and 6 more |
| `canvas.snap` | `canvas/guides.js` | 10: `cells.js`, `deckfile.js`, `editor/gestures.js` and 7 more |
| `canvas.svgOf` | `canvas/forms.js` | 9: `cells.js`, `deckfile.js`, `editor/insert.js` and 6 more |
| `canvas.tail` | `canvas/ownforms.js` | 9: `cells.js`, `deckfile.js`, `editor/gestures.js` and 6 more |
| `canvas.unit` | moved, was `canvas-guides-units.js`, `canvas/guides.js` | 8: `cells.js`, `deckfile.js`, `editor/drawing.js` and 5 more |
| `canvas.win` | `canvas/window.js` | 13: `cells.js`, `deckfile.js`, `editor/dashpanel.js` and 10 more |
| `canvas.wordsAt` | `canvas/forms.js` | 9: `cells.js`, `deckfile.js`, `editor/gestures.js` and 6 more |
| `canvas.wordsIns` | `canvas/forms.js` | 8: `cells.js`, `deckfile.js`, `editor/shapes.js` and 5 more |
| `cards` | `views/lib/widgets/cards.js` | 11: `editor/pane.js`, `editor/typing.js`, `shell/bar.js` and 8 more |
| `cells` | `cells.js` | 30: `canvas/files.js`, `canvas/guides.js`, `canvas/objects.js` and 27 more |
| `chapters` | `chapters.js` | 5: `shell/bar.js`, `views/lib/kpihost.js`, `views/lib/widgets/chead.js` and 2 more |
| `chartCards` | `chartcards.js` | 3: `editor/chartpart.js`, `views/lib/widgets/options.js`, `workspace.js` |
| `chead` | `views/lib/widgets/chead.js` | 5: `viewer.js`, `views/lib/widgets/headdraw.js`, `views/lib/widgets/heads.js` and 2 more |
| `chipf` | `chipf.js` | 5: `editor/drawing.js`, `editor/motion.js`, `shell/slides.js` and 2 more |
| `chooser` | `chooser.js` | 13: `editor/blocks.js`, `editor/drawing.js`, `editor/files.js` and 10 more |
| `clearSpot` | `presenting.js` | 2: `present/corner.js`, `workspace.js` |
| `code` | `shell.html` | 3: `ingest.js`, `shell/views.js`, `workspace.js` |
| `code.got` | `shell.html` | through its home: 3 |
| `colDraw` | `views/lib/widgets/coldraw.js` | 3: `viewer.js`, `views/lib/widgets/forms.js`, `workspace.js` |
| `collect` | `collect.js` | 4: `shell/basket.js`, `views/lib/widgets/heads.js`, `views/lib/widgets/reading.js` and 1 more |
| `colour` | `shell/head.js` | 11: `editor/dashpanel.js`, `editor/head.js`, `editor/panel.js` and 8 more |
| `columns` | `views/lib/widgets/columns.js` | 3: `views/lib/widgets/lines.js`, `views/lib/widgets/pivots.js`, `workspace.js` |
| `company` | no script: the page builder or a check writes it | 37: `anywhere.js`, `brand.js`, `canvas/renderer.js` and 34 more |
| `core` | `core.js` | 37: `brand.js`, `bringin.js`, `chapters.js` and 34 more |
| `core.tab` | `core.js` | 8: `chapters.js`, `register.js`, `shell/basket.js` and 5 more |
| `currency` | `shell.html` | 5: `canvas/renderer.js`, `editor/drawing.js`, `ingest.js` and 2 more |
| `cutAnywhereDescriptionCleanedWritten` | moved, was `anywhere-description-cleaned-written.js` | 2: `anywhere.js`, `workspace.js` |
| `cutAssistCleanerDescription` | moved, was `assist-cleaner-description.js` | 2: `assist.js`, `workspace.js` |
| `cutBlocksBudgetBurnDown` | moved, was `blocks-budget-burn-down.js` | 2: `blocks.js`, `workspace.js` |
| `cutBlocksForecastOutlier` | moved, was `blocks-forecast-outlier.js` | 2: `blocks.js`, `workspace.js` |
| `cutBlocksRecordsPaceStock` | moved, was `blocks-records-pace-stock.js` | 2: `blocks.js`, `workspace.js` |
| `cutBoardFootWordsThree` | moved, was `board-foot-words-three.js` | 2: `board.js`, `workspace.js` |
| `cutBrandNamesWordsColours` | moved, was `brand-names-words-colours.js` | 2: `brand.js`, `workspace.js` |
| `cutCalloutsKeptNoteNotes` | moved, was `callouts-kept-note-notes.js` | 2: `callouts.js`, `workspace.js` |
| `cutCanvasModelRounding` | moved, was `canvas/model-rounding.js` | 3: `canvas/model.js`, `canvas/tabletools.js`, `workspace.js` |
| `cutCellsAppAlone` | moved, was `cells-app-alone.js` | 3: `canvas/forms.js`, `cells.js`, `workspace.js` |
| `cutCellsTableRules` | moved, was `cells-table-rules.js` | 6: `canvas/sheetbook.js`, `canvas/tabletools.js`, `canvas/wordsin.js` and 3 more |
| `cutCollectPieceCleaned` | moved, was `collect-piece-cleaned.js` | 2: `collect.js`, `workspace.js` |
| `cutCoreSwitchboard` | moved, was `core-switchboard.js` | 2: `core.js`, `workspace.js` |
| `cutDatarulesCheckResultSaid` | moved, was `datarules-check-result-said.js` | 2: `datarules.js`, `workspace.js` |
| `cutDbopenBrowserDatabaseOpened` | moved, was `dbopen-browser-database-opened.js` | 2: `dbopen.js`, `workspace.js` |
| `cutDeckinTextWebPage` | moved, was `deckin-text-web-page.js` | 2: `deckin.js`, `workspace.js` |
| `cutDeckreadSentencesLeftOut` | moved, was `deckread-sentences-left-out.js` | 2: `deckread.js`, `workspace.js` |
| `cutDiveGroupingComesNext` | moved, was `dive-grouping-comes-next.js` | 2: `dive.js`, `workspace.js` |
| `cutDriveSavedCopyParts` | moved, was `drive-saved-copy-parts.js` | 2: `drive.js`, `workspace.js` |
| `cutDyesColourNameShade` | moved, was `dyes-colour-name-shade.js` | 2: `dyes.js`, `workspace.js` |
| `cutDyesSentencesThreeLanguages` | moved, was `dyes-sentences-three-languages.js` | 2: `dyes.js`, `workspace.js` |
| `cutEditorTabletoolsFormulaTypedSaid` | moved, was `editor-tabletools-formula-typed-said.js` | 3: `editor/hero.js`, `editor/tabletools.js`, `workspace.js` |
| `cutFcardFirstRowsTried` | moved, was `fcard-first-rows-tried.js` | 2: `fcard.js`, `workspace.js` |
| `cutFcardHeadingsValuesPart` | moved, was `fcard-headings-values-part.js` | 2: `fcard.js`, `workspace.js` |
| `cutFhowSentencesPartsRemedies` | moved, was `fhow-sentences-parts-remedies.js` | 2: `fhow.js`, `workspace.js` |
| `cutFigsDatesClock` | moved, was `figs-dates-clock.js` | 2: `figs.js`, `workspace.js` |
| `cutFilelookLogoCleaner` | moved, was `filelook-logo-cleaner.js` | 2: `filelook.js`, `workspace.js` |
| `cutFillfns` | moved, was `fillfns.js` | 2: `fillfns-handed.js`, `workspace.js` |
| `cutFiltersFilterSaidWords` | moved, was `filters-filter-said-words.js` | 2: `filters.js`, `workspace.js` |
| `cutFilterwaysWordsFrenchSpanish` | moved, was `filterways-words-french-spanish.js` | 2: `filterways.js`, `workspace.js` |
| `cutFpicksFunctionsDoExamples` | moved, was `fpicks-functions-do-examples.js` | 2: `fpicks.js`, `workspace.js` |
| `cutFwordsFrenchSpanish` | moved, was `fwords-french-spanish.js` | 2: `fwords.js`, `workspace.js` |
| `cutGridPastedTextSplit` | moved, was `grid-pasted-text-split.js` | 2: `grid.js`, `workspace.js` |
| `cutGridsheetFrenchSpanish` | moved, was `gridsheet-french-spanish.js` | 2: `gridsheet.js`, `workspace.js` |
| `cutHandleSentenceIfPlan` | moved, was `handle-sentence-if-plan.js` | 2: `handle.js`, `workspace.js` |
| `cutHomeplanNumberWrittenSame` | moved, was `homeplan-number-written-same.js` | 2: `homeplan.js`, `workspace.js` |
| `cutHomeplanWrittenFigureRead` | moved, was `homeplan-written-figure-read.js` | 2: `homeplan.js`, `workspace.js` |
| `cutIconsUnpacking` | moved, was `icons-unpacking.js` | 2: `icons.js`, `workspace.js` |
| `cutIngestFilePlainValues` | moved, was `ingest-file-plain-values.js` | 2: `ingest.js`, `workspace.js` |
| `cutJudgeRuleSentenceRead` | moved, was `judge-rule-sentence-read.js` | 2: `judge.js`, `workspace.js` |
| `cutKeepingAppAlone` | moved, was `keeping-app-alone.js` | 7: `assist.js`, `collect.js`, `icons.js` and 4 more |
| `cutKpihostWords` | moved, was `views/lib/kpihost-words.js` | 2: `views/lib/kpihost.js`, `workspace.js` |
| `cutLanguages` | moved, was `shell/languages.js` | 2: `shell-words.js`, `workspace.js` |
| `cutLivingFiguresReadWorked` | moved, was `living-figures-read-worked.js` | 2: `living.js`, `workspace.js` |
| `cutMastersSentencesThreeLanguages` | moved, was `masters-sentences-three-languages.js` | 2: `masters.js`, `workspace.js` |
| `cutMorefns` | moved, was `morefns.js` | 2: `morefns-handed.js`, `workspace.js` |
| `cutNamesValueNamedOrdered` | moved, was `names-value-named-ordered.js` | 2: `names.js`, `workspace.js` |
| `cutNewerSentencesThreeLanguages` | moved, was `newer-sentences-three-languages.js` | 2: `newer.js`, `workspace.js` |
| `cutNoticeCountsSpikeRecord` | moved, was `notice-counts-spike-record.js` | 2: `notice.js`, `workspace.js` |
| `cutNoticeSentenceLanguage` | moved, was `notice-sentence-language.js` | 2: `notice.js`, `workspace.js` |
| `cutPicturesBroughtIn` | moved, was `pictures-brought-in.js` | 2: `pictures.js`, `workspace.js` |
| `cutPivotSaidSentences` | moved, was `pivot-said-sentences.js` | 2: `pivot.js`, `workspace.js` |
| `cutPresentWordsFrenchSpanish` | moved, was `present-words-french-spanish.js` | 2: `present/words.js`, `workspace.js` |
| `cutProfileFindingsFactsSaid` | moved, was `profile-findings-facts-said.js` | 2: `profile.js`, `workspace.js` |
| `cutQuickbarSentencesThreeLanguages` | moved, was `quickbar-sentences-three-languages.js` | 2: `quickbar.js`, `workspace.js` |
| `cutRegisterDescriptions` | moved, was `register-descriptions.js` | 2: `register.js`, `workspace.js` |
| `cutRegisterJsonSentencePatternsNames` | moved, was `register-json-sentence-patterns-names.js` | 2: `register.js`, `workspace.js` |
| `cutRemarkLargestRiserFell` | moved, was `remark-largest-riser-fell.js` | 2: `remark.js`, `workspace.js` |
| `cutSendtoOldMoved` | moved, was `sendto-old-moved.js` | 2: `sendto.js`, `workspace.js` |
| `cutSheetJoinedSource` | moved, was `views/lib/sheet-joined-source.js` | 2: `views/sheet.js`, `workspace.js` |
| `cutSheetfaceColumnFormulaWorked` | moved, was `sheetface-column-formula-worked.js` | 2: `sheetface.js`, `workspace.js` |
| `cutShellKeepingRules` | moved, was `shell-keeping-rules.js` | 10: `shell/archive.js`, `shell/documents.js`, `shell/drive.js` and 7 more |
| `cutShellSpeakRules` | moved, was `shell-speak-rules.js` | 2: `shell/speak.js`, `workspace.js` |
| `cutSketchStrokesRead` | moved, was `sketch-strokes-read.js` | 2: `sketch.js`, `workspace.js` |
| `cutSortcardOrderBegunLaid` | moved, was `sortcard-order-begun-laid.js` | 2: `sortcard.js`, `workspace.js` |
| `cutSortcardSentencesThreeLanguages` | moved, was `sortcard-sentences-three-languages.js` | 2: `sortcard.js`, `workspace.js` |
| `cutSourceoutSentencesFrenchSpanish` | moved, was `sourceout-sentences-french-spanish.js` | 2: `sourceout.js`, `workspace.js` |
| `cutSourcepaperSentencesFrenchSpanish` | moved, was `sourcepaper-sentences-french-spanish.js` | 2: `sourcepaper.js`, `workspace.js` |
| `cutSourcesColumnsChangesHeadings` | moved, was `sources-columns-changes-headings.js` | 2: `sources.js`, `workspace.js` |
| `cutTcardsFrenchSpanishWords` | moved, was `tcards-french-spanish-words.js` | 2: `tcards.js`, `workspace.js` |
| `cutTguideSentencesSearchWords` | moved, was `tguide-sentences-search-words.js` | 2: `tguide.js`, `workspace.js` |
| `cutThennowYearsMonthsMay` | moved, was `thennow-years-months-may.js` | 2: `thennow.js`, `workspace.js` |
| `cutTimeplayMonthsFrameShows` | moved, was `timeplay-months-frame-shows.js` | 2: `timeplay.js`, `workspace.js` |
| `cutUnsavedSheetTypedChanges` | moved, was `unsaved-sheet-typed-changes.js` | 2: `unsaved.js`, `workspace.js` |
| `cutVersdiffSentencesThreeLanguages` | moved, was `versdiff-sentences-three-languages.js` | 2: `versdiff.js`, `workspace.js` |
| `cutVersdiffTwoStatesSheet` | moved, was `versdiff-two-states-sheet.js` | 2: `versdiff.js`, `workspace.js` |
| `cutVersionsRowsColumnsTwo` | moved, was `versions-rows-columns-two.js` | 2: `versions.js`, `workspace.js` |
| `cutWidgetsBesideFiguresSeveralMeasures` | moved, was `views/lib/widgets-beside-figures-several-measures.js` | 2: `views/lib/widgets/beside.js`, `workspace.js` |
| `cutWidgetsColumnsLinesAdded` | moved, was `views/lib/widgets-columns-lines-added.js` | 2: `views/lib/widgets/columns.js`, `workspace.js` |
| `cutWidgetsDctlDoesLinePass` | moved, was `views/lib/widgets-dctl-does-line-pass.js` | 2: `views/lib/widgets/dctl.js`, `workspace.js` |
| `cutWidgetsDctlPressMark` | moved, was `views/lib/widgets-dctl-press-mark.js` | 2: `views/lib/widgets/dctl.js`, `workspace.js` |
| `cutWidgetsFiguresRulesRight` | moved, was `views/lib/widgets-figures-rules-right.js` | 2: `views/lib/widgets/figures.js`, `workspace.js` |
| `cutWidgetsFillmapNameMatchedCountry` | moved, was `views/lib/widgets-fillmap-name-matched-country.js` | 2: `views/lib/widgets/fillmap.js`, `workspace.js` |
| `cutWidgetsGoalBordersChangeSame` | moved, was `views/lib/widgets-goal-borders-change-same.js` | 2: `views/lib/widgets/goal.js`, `workspace.js` |
| `cutWidgetsLedgerFigureAskedOnce` | moved, was `views/lib/widgets-ledger-figure-asked-once.js` | 2: `views/lib/widgets/ledger.js`, `workspace.js` |
| `cutWidgetsLinesLetThroughSums` | moved, was `views/lib/widgets-lines-let-through-sums.js` | 2: `views/lib/widgets/lines.js`, `workspace.js` |
| `cutWidgetsNotedPeriodOverWhether` | moved, was `views/lib/widgets-noted-period-over-whether.js` | 2: `views/lib/widgets/noted.js`, `workspace.js` |
| `cutWidgetsOrderMembersStand` | moved, was `views/lib/widgets-order-members-stand.js` | 2: `views/lib/widgets/order.js`, `workspace.js` |
| `cutWidgetsPlotWhetherLessMeasure` | moved, was `views/lib/widgets-plot-whether-less-measure.js` | 2: `views/lib/widgets/plot.js`, `workspace.js` |
| `cutWidgetsTablookTotalsAveragesChanges` | moved, was `views/lib/widgets-tablook-totals-averages-changes.js` | 2: `views/lib/widgets/tablook.js`, `workspace.js` |
| `cutWidgetsTimesPeriodLine` | moved, was `views/lib/widgets-times-period-line.js` | 2: `views/lib/widgets/times.js`, `workspace.js` |
| `cutWiredControllersFollowFormula` | moved, was `wired-controllers-follow-formula.js` | 2: `wired.js`, `workspace.js` |
| `cutWorkingSaidSentences` | moved, was `working-said-sentences.js` | 2: `working.js`, `workspace.js` |
| `dashfit` | `dashfit.js` | 8: `present/export.js`, `present/pages.js`, `present/paging.js` and 5 more |
| `dataAgain` | `views/data.js` | 5: `shell/documents.js`, `shell/slides.js`, `shell/versions.js` and 2 more |
| `dataAt` | `views/data.js` | 2: `shell/documents.js`, `workspace.js` |
| `dataTyping` | `views/data.js` | 2: `shell/documents.js`, `workspace.js` |
| `datarules` | `datarules.js` | 4: `shell/documents.js`, `sources.js`, `views/data.js` and 1 more |
| `dbOpen` | `dbopen.js` | 6: `ingest.js`, `shell/settings.js`, `shell/slides.js` and 3 more |
| `dctl` | `views/lib/widgets/dctl.js` | 15: `canvas/moving.js`, `chipf.js`, `editor/motion.js` and 12 more |
| `deckAppears` | `deckappears.js` | 2: `deckread.js`, `workspace.js` |
| `deckCharts` | `deckcharts.js` | 4: `canvas/files.js`, `deckread.js`, `opendeck.js` and 1 more |
| `deckIn` | `deckin.js` | 4: `opendeck.js`, `shell/shared.js`, `shell/templates.js` and 1 more |
| `deckOpen` | `opendeck.js` | 3: `editor/files.js`, `shell/templates.js`, `workspace.js` |
| `deckRead` | `deckread.js` | 4: `deckin.js`, `opendeck.js`, `shell/templates.js` and 1 more |
| `deckStrip` | `views/lib/slide.js` | 2: `views/home.js`, `workspace.js` |
| `deckfile` | `deckfile.js` | 3: `present/deck.js`, `present/export.js`, `workspace.js` |
| `deckfind` | `deckfind.js` | 2: `editor/screen.js`, `workspace.js` |
| `decksecs` | `decksecs.js` | 6: `editor/ends.js`, `editor/screen.js`, `filecut.js` and 3 more |
| `dive` | `dive.js` | 6: `present/see.js`, `views/lib/slide.js`, `views/lib/widgets/heads.js` and 3 more |
| `divider` | `shell/head.js` | 3: `editor/screen.js`, `views/lib/widgets/hand.js`, `workspace.js` |
| `dlook` | `views/lib/widgets/dlook.js` | 11: `editor/sections.js`, `shell/slides.js`, `shell/themes.js` and 8 more |
| `dmove` | `views/lib/widgets/dmove.js` | 7: `views/lib/widgets/hand.js`, `views/lib/widgets/heads.js`, `views/lib/widgets/kpi.js` and 4 more |
| `docicon` | `docicon.js` | 3: `shell/archive.js`, `views/home.js`, `workspace.js` |
| `docsAgain` | `views/home.js` | 3: `shell/slides.js`, `shell/watched.js`, `workspace.js` |
| `docsKind` | `views/home.js` | 3: `shell/bar.js`, `shell/documents.js`, `workspace.js` |
| `drive` | `drive.js` | 2: `shell/drive.js`, `workspace.js` |
| `drive.keep` | `drive.js` | 1: `shell/drive.js` |
| `dsteps` | `views/lib/widgets/dsteps.js` | 8: `views/lib/widgets/hand.js`, `views/lib/widgets/heads.js`, `views/lib/widgets/kpi.js` and 5 more |
| `dyes` | `dyes.js` | 3: `gridsheet.js`, `views/data.js`, `workspace.js` |
| `editor` | `editor/files.js` | 16: `deckfind.js`, `editor/ends.js`, `helpview.js` and 13 more |
| `endless` | `endless.js` | 8: `canvas/moving.js`, `editor/blocks.js`, `editor/stepgal.js` and 5 more |
| `exact` | moved, was `exact.js` | 25: `blocks.js`, `canvas/renderer.js`, `cells.js` and 22 more |
| `exact.S` | `exact.for-ground-counting.js` | 5: `cells.js`, `filters.js`, `pivot.js` and 2 more |
| `exact.add` | `exact.for-ground-counting.js` | 19: `cells.js`, `filecut.js`, `filters.js` and 16 more |
| `exact.counts` | `exact.for-ground-counting.js` | 1: `cells.js` |
| `exact.of` | `exact.for-ground-counting.js` | 1: `cells.js` |
| `exact.on` | `exact.for-ground-counting.js` | 2: `cells.js`, `views/lib/widgets/lines.js` |
| `exact.sum` | `exact.for-ground-counting.js` | 1: `cells.js` |
| `exact.units` | `exact.for-ground-counting.js` | 2: `blocks.js`, `cells.js` |
| `eyelist` | `eyelist.js` | 3: `shell/shared.js`, `viewer.js`, `workspace.js` |
| `farCame` | `views/lib/widgets/model.js` | 2: `views/sheet.js`, `workspace.js` |
| `farCols` | `views/lib/widgets/model.js` | 2: `shell/templates.js`, `workspace.js` |
| `farCopy` | `views/lib/widgets/model.js` | 7: `editor/drawing.js`, `editor/figin.js`, `editor/forks.js` and 4 more |
| `farCorner` | `views/lib/widgets/model.js` | 1: `workspace.js` |
| `farDashes` | `views/lib/widgets/model.js` | 2: `editor/drawing.js`, `workspace.js` |
| `farEng` | `views/lib/widgets/model.js` | 3: `editor/drawing.js`, `views/home.js`, `workspace.js` |
| `farField` | `views/lib/widgets/model.js` | 2: `views/lib/widgets/options.js`, `workspace.js` |
| `farGo` | `views/lib/widgets/model.js` | 4: `chapters.js`, `editor/drawing.js`, `editor/figin.js` and 1 more |
| `farNew` | `views/lib/widgets/model.js` | 4: `editor/blocks.js`, `editor/drawing.js`, `editor/shapes.js` and 1 more |
| `farNode` | `views/lib/widgets/model.js` | 10: `anywhere.js`, `editor/drawing.js`, `present/pview.js` and 7 more |
| `farNode.dots` | `views/lib/widgets/model.js` | 1: `views/lib/widgets/heads.js` |
| `farNode.due` | `views/lib/widgets/model.js` | through its home: 10 |
| `farNode.head` | `views/lib/widgets/model.js` | 2: `views/lib/widgets/heads.js`, `views/lib/widgets/window.js` |
| `farNode.held` | `views/lib/widgets/model.js` | 2: `editor/drawing.js`, `views/lib/slide.js` |
| `farNode.stick` | `views/lib/widgets/model.js` | 1: `views/lib/widgets/heads.js` |
| `farNode.touched` | `views/lib/widgets/model.js` | 1: `views/lib/slide.js` |
| `farPages` | `views/lib/widgets/model.js` | 6: `editor/drawing.js`, `editor/figin.js`, `editor/forks.js` and 3 more |
| `farReady` | `views/lib/widgets/model.js` | 2: `editor/drawing.js`, `workspace.js` |
| `farShot` | `views/lib/widgets/model.js` | 3: `editor/drawing.js`, `shell/templates.js`, `workspace.js` |
| `farSources` | `views/lib/widgets/model.js` | 1: `workspace.js` |
| `farTile` | `views/lib/widgets/model.js` | 3: `shell/templates.js`, `views/lib/widgets/hand.js`, `workspace.js` |
| `farTiles` | `views/lib/widgets/model.js` | 5: `editor/drawing.js`, `editor/figin.js`, `editor/forks.js` and 2 more |
| `farTitle` | `views/lib/widgets/model.js` | 10: `canvas/renderer.js`, `editor/blocks.js`, `editor/drawing.js` and 7 more |
| `farTitled` | `views/lib/widgets/model.js` | 5: `deckfile.js`, `editor/blocks.js`, `editor/drawing.js` and 2 more |
| `farWake` | `views/lib/widgets/model.js` | 18: `canvas/moving.js`, `chipf.js`, `editor/motion.js` and 15 more |
| `farWhere` | `views/lib/widgets/model.js` | 4: `chapters.js`, `editor/drawing.js`, `editor/figin.js` and 1 more |
| `fcard` | `fcard.js` | 3: `editor/tabletools.js`, `views/data.js`, `workspace.js` |
| `fieldBoxes` | `fieldboxes.js` | 3: `panel.js`, `views/data.js`, `workspace.js` |
| `figArt` | `figart.js` | 4: `editor/figart.js`, `editor/matter.js`, `matter.js` and 1 more |
| `figs` | `figs.js` | 11: `canvas/model.js`, `canvas/objects.js`, `canvas/renderer.js` and 8 more |
| `figs.under` (only where its home stands) | `views/lib/kpihost.js` | 1: `figs.js` |
| `figures` | `views/lib/widgets/figures.js` | 18: `pivotdraw.js`, `viewer.js`, `views/lib/kpihost.js` and 15 more |
| `figuresWin` | `views/lib/widgets/model.js` | 2: `views/lib/widgets/window.js`, `workspace.js` |
| `filePanel` | `views/lib/widgets/model.js` | 2: `views/lib/kpihost.js`, `workspace.js` |
| `filePlain` | `views/lib/widgets/model.js` | 2: `views/lib/kpihost.js`, `workspace.js` |
| `fileWorn` | `views/lib/widgets/model.js` | 2: `views/lib/kpihost.js`, `workspace.js` |
| `filecut` | `filecut.js` | 2: `shell/views.js`, `workspace.js` |
| `filelook` | `filelook.js` | 15: `brand.js`, `canvas/objects.js`, `editor/ground.js` and 12 more |
| `fileplay` | moved, was `fileplay.js` | 3: `blocks.js`, `viewer.js`, `workspace.js` |
| `fillMap` | `views/lib/widgets/fillmap.js` | 6: `shell/views.js`, `viewer.js`, `views/lib/widgets/cforms.js` and 3 more |
| `filters` | `filters.js` | 28: `cells.js`, `chapters.js`, `filecut.js` and 25 more |
| `filterways` | `filterways.js` | 4: `gridsheet.js`, `views/data.js`, `views/lib/kpihost.js` and 1 more |
| `findbar` | `findbar.js` | 4: `deckfind.js`, `editor/tabletools.js`, `views/data.js` and 1 more |
| `finder` | `finder.js` | 3: `fieldboxes.js`, `tguide.js`, `workspace.js` |
| `flow` | `views/lib/widgets/coldraw.js` | 2: `views/lib/widgets/axes.js`, `workspace.js` |
| `flow.runs` | `views/lib/widgets/coldraw.js` | 3: `viewer.js`, `views/lib/widgets/axes.js`, `views/lib/widgets/forms.js` |
| `foot` | no script: the page builder or a check writes it | 4: `brand.js`, `editor/sections.js`, `shell/views.js` and 1 more |
| `forks` | `forks.js` | 6: `canvas/guides.js`, `canvas/objects.js`, `canvas/renderer.js` and 3 more |
| `formula` | `formula.js` | 27: `canvas/renderer.js`, `canvas/sheetbook.js`, `canvas/tables.js` and 24 more |
| `formula.about` | `fpicks.js` | 3: `cells.js`, `fcard.js`, `views/data.js` |
| `formula.asked` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.box` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.cards` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.column` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.dayed` | `fpicks.js` | 2: `cells.js`, `sources.js` |
| `formula.example` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.farAt` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.farFig` | `fpicks.js` | 1: `cells.js` |
| `formula.farListed` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.farPast` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.fileMeta` | `fpicks.js` | 3: `canvas/tabletools.js`, `cells.js`, `views/lib/kpihost.js` |
| `formula.fixed` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.form` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.full` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.heading` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.hold` | `fpicks.js` | 3: `cells.js`, `gridsheet.js`, `views/data.js` |
| `formula.how` | `fhow.js` | 5: `cells.js`, `editor/tabletools.js`, `fcard.js` and 2 more |
| `formula.inner` | `formula.js` | 2: `cells.js`, `fpicks.js` |
| `formula.insert` | `fpicks.js` | 3: `cells.js`, `gridsheet.js`, `views/data.js` |
| `formula.isAll` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.isFar` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.letter` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.lit` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.nameOf` | `fpicks.js` | 4: `cells.js`, `fcard.js`, `gridsheet.js` and 1 more |
| `formula.namesAt` | `fpicks.js` | 2: `cells.js`, `views/data.js` |
| `formula.others` | `fpicks.js` | 3: `cells.js`, `fcard.js`, `views/data.js` |
| `formula.out` | `fpicks.js` | 3: `canvas/tabletools.js`, `cells.js`, `sources.js` |
| `formula.parts` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.refs` | `fpicks.js` | 3: `cells.js`, `fcard.js`, `views/data.js` |
| `formula.rise` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.sentence` | `fpicks.js` | 2: `cells.js`, `views/data.js` |
| `formula.short` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.shown` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.term` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.told` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.why` | `fpicks.js` | 4: `cells.js`, `editor/tabletools.js`, `fcard.js` and 1 more |
| `formula.whyAway` | `fpicks.js` | 5: `canvas/renderer.js`, `cells.js`, `editor/tabletools.js` and 2 more |
| `formula.whyKept` | `fpicks.js` | 3: `cells.js`, `gridsheet.js`, `views/data.js` |
| `formula.words` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `formula.write` | `fpicks.js` | 2: `cells.js`, `fcard.js` |
| `from` | `shell.html` | 3: `shell/slides.js`, `shell/views.js`, `workspace.js` |
| `fullscale` | `fullscale.js` | 3: `shell/views.js`, `viewer.js`, `workspace.js` |
| `fxFile` | `views/lib/widgets/window.js` | 2: `views/lib/widgets/model.js`, `workspace.js` |
| `fxTone` | `views/lib/widgets/window.js` | 2: `views/lib/kpihost.js`, `workspace.js` |
| `gallery` | `gallery.js` | 5: `shell/documents.js`, `shell/shared.js`, `shell/templates.js` and 2 more |
| `glass` | `glass.js` | 5: `present/see.js`, `views/lib/slide.js`, `views/lib/widgets/heads.js` and 2 more |
| `goal` | `views/lib/widgets/goal.js` | 11: `cells.js`, `tcards.js`, `viewer.js` and 8 more |
| `grid` | `grid.js` | 12: `cells.js`, `editor/tables.js`, `editor/tabletools.js` and 9 more |
| `grid.guesses` | `gridsheet.js` | 2: `cells.js`, `views/data.js` |
| `grid.sheet` | `gridsheet.js` | 2: `cells.js`, `grid.js` |
| `gridWith` | `views/lib/widgets/model.js` | 1: `workspace.js` |
| `handle` | `handle.js` | 2: `views/lib/widgets/forms.js`, `workspace.js` |
| `headDraw` | `views/lib/widgets/headdraw.js` | 6: `viewer.js`, `views/lib/widgets/heads.js`, `views/lib/widgets/markmenu.js` and 3 more |
| `help` | `help.js` | 3: `helpview.js`, `shell.html`, `workspace.js` |
| `helpview` | `helpview.js` | 2: `shell/archive.js`, `workspace.js` |
| `history` | `history.js` | 11: `editor/drawing.js`, `editor/head.js`, `gridsheet.js` and 8 more |
| `history.moved` (only where its home stands) | `said.js` | 1: `history.js` |
| `homeplan` | `homeplan.js` | 5: `living.js`, `motion.js`, `shell/bar.js` and 2 more |
| `howmade` | `howmade.js` | 11: `canvas/renderer.js`, `cells.js`, `deckfile.js` and 8 more |
| `icons` | `icons.js` | 25: `canvas/moving.js`, `canvas/objects.js`, `canvas/renderer.js` and 22 more |
| `icons.keptRules` | `icons.js` | 1: `canvas/objects.js` |
| `icons.mine` | `icons.js` | 1: `canvas/objects.js` |
| `icons.open` | `icons.js` | 4: `canvas/objects.js`, `editor/blocks.js`, `editor/insert.js` and 1 more |
| `icons.shut` | `icons.js` | 1: `canvas/objects.js` |
| `ideabox` | `ideabox.js` | 6: `editor/ideas.js`, `shell/documents.js`, `shell/shared.js` and 3 more |
| `ideas` | `ideas.js` | 6: `editor/ideas.js`, `ideabox.js`, `views/lib/widgets/hand.js` and 3 more |
| `ingest` | `ingest.js` | 16: `bringin.js`, `cells.js`, `formula.js` and 13 more |
| `ingest._ws` (only where its home stands) | `shell/settings.js` | 1: `cells.js` |
| `inplace` | `inplace.js` | 17: `editor/dash.js`, `editor/gestures.js`, `editor/head.js` and 14 more |
| `inserts` | `views/lib/widgets/inserts.js` | 6: `editor/head.js`, `shell/documents.js`, `sources.js` and 3 more |
| `join` | `join.js` | 7: `editor/head.js`, `shell/decks.js`, `shell/slides.js` and 4 more |
| `judge` | `judge.js` | 1: `workspace.js` |
| `keptAnswers` | `shell/views.js` | 6: `views/lib/kpihost.js`, `views/lib/widgets/kpi.js`, `views/lib/widgets/lines.js` and 3 more |
| `kpiHost` | `views/lib/kpihost.js` | 18: `cells.js`, `editor/pagefilt.js`, `eyelist.js` and 15 more |
| `kpiHost.alsoIn` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.api` | `views/lib/kpihost.js` | 5: `cells.js`, `linkcard.js`, `shell/settings.js` and 2 more |
| `kpiHost.auto` | `views/lib/kpihost.js` | 2: `cells.js`, `shell/documents.js` |
| `kpiHost.block` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.byOwn` | `views/lib/kpihost.js` | 2: `cells.js`, `views/lib/widgets/reading.js` |
| `kpiHost.card` | `views/lib/kpihost.js` | 2: `cells.js`, `views/home.js` |
| `kpiHost.carried` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.chips` | `views/lib/kpihost.js` | 3: `cells.js`, `grid.js`, `gridsheet.js` |
| `kpiHost.choose` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.dayIn` | `views/lib/kpihost.js` | 2: `cells.js`, `views/lib/widgets/lines.js` |
| `kpiHost.described` | `views/lib/kpihost.js` | 3: `cells.js`, `shell/documents.js`, `views/sheet.js` |
| `kpiHost.fill` | `views/lib/kpihost.js` | 2: `cells.js`, `shell/documents.js` |
| `kpiHost.filtOn` | `views/lib/kpihost.js` | 3: `cells.js`, `views/lib/slide.js`, `views/lib/widgets/window.js` |
| `kpiHost.filters` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.head` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.hundred` | `views/lib/kpihost.js` | 3: `cells.js`, `shell/views.js`, `views/sheet.js` |
| `kpiHost.iso` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.layouts` | `views/lib/kpihost.js` | 2: `cells.js`, `shell/views.js` |
| `kpiHost.lostSaid` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.missSaid` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.monYear` | `views/lib/kpihost.js` | 2: `cells.js`, `views/home.js` |
| `kpiHost.newest` | `views/lib/kpihost.js` | 2: `cells.js`, `views/lib/widgets/lines.js` |
| `kpiHost.overs` | `views/lib/kpihost.js` | 3: `cells.js`, `views/lib/widgets/heads.js`, `views/lib/widgets/reading.js` |
| `kpiHost.own` | `views/lib/kpihost.js` | 2: `cells.js`, `views/lib/widgets/reading.js` |
| `kpiHost.ownData` | `views/lib/kpihost.js` | 3: `cells.js`, `verslist.js`, `views/data.js` |
| `kpiHost.ownTitle` | `views/lib/kpihost.js` | 3: `cells.js`, `views/lib/widgets/kpi.js`, `views/lib/widgets/model.js` |
| `kpiHost.page` | `views/lib/kpihost.js` | 2: `cells.js`, `views/sheet.js` |
| `kpiHost.percent` | `views/lib/kpihost.js` | 3: `cells.js`, `shell/views.js`, `views/sheet.js` |
| `kpiHost.period` | `views/lib/kpihost.js` | 2: `cells.js`, `views/lib/widgets/lines.js` |
| `kpiHost.phone` | `views/lib/kpihost.js` | 3: `cells.js`, `views/lib/widgets/forms.js`, `views/lib/widgets/reading.js` |
| `kpiHost.picked` | `views/lib/kpihost.js` | 2: `cells.js`, `shell/documents.js` |
| `kpiHost.pinned` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.pop` | `views/lib/kpihost.js` | 2: `cells.js`, `grid.js` |
| `kpiHost.present` | `views/lib/kpihost.js` | 4: `cells.js`, `glass.js`, `views/lib/widgets/goals.js` and 1 more |
| `kpiHost.renew` | `views/lib/kpihost.js` | 3: `cells.js`, `shell/documents.js`, `views/sheet.js` |
| `kpiHost.saysOf` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.seek` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.shownOf` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.slideFilt` | `views/lib/kpihost.js` | 4: `cells.js`, `editor/pagefilt.js`, `shell/slides.js` and 1 more |
| `kpiHost.state` | `views/lib/kpihost.js` | 2: `cells.js`, `views/lib/widgets/reading.js` |
| `kpiHost.tapCard` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.tapOn` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.things` | `views/lib/kpihost.js` | 4: `cells.js`, `shell/documents.js`, `shell/views.js` and 1 more |
| `kpiHost.timeLend` | `views/lib/kpihost.js` | 1: `cells.js` |
| `kpiHost.today` | `views/lib/kpihost.js` | 4: `cells.js`, `grid.js`, `sheetface.js` and 1 more |
| `kpiHost.why` | `views/lib/kpihost.js` | 2: `cells.js`, `views/sheet.js` |
| `kpiHost.words` | `views/lib/kpihost.js` | 4: `cells.js`, `eyelist.js`, `shell/speak.js` and 1 more |
| `kpiLive` | `views/lib/widgets/model.js` | 12: `canvas/moving.js`, `editor/drawing.js`, `shell/archive.js` and 9 more |
| `kpiLive.shown` | `views/lib/kpihost.js` | through its home: 12 |
| `kpiLiveOf` | `views/lib/widgets/model.js` | 6: `editor/drawing.js`, `views/data.js`, `views/home.js` and 3 more |
| `kpiNames` | `shell/documents.js`, `shell/slides.js`, `views/lib/widgets/model.js` | 1: `workspace.js` |
| `land` | `viewer.js`, `views/lib/widgets/model.js` | 5: `canvas/moving.js`, `helpview.js`, `shell/views.js` and 2 more |
| `late` | `shell.html` | 35: `anywhere.js`, `bringin.js`, `deckread.js` and 32 more |
| `lateTiles` | no script: the page builder or a check writes it | 3: `views/lib/widgets/heads.js`, `views/lib/widgets/reading.js`, `workspace.js` |
| `layouts` | `layouts.js` | 3: `editor/layoutcard.js`, `shell/templates.js`, `workspace.js` |
| `ledger` | `views/lib/widgets/ledger.js` | 31: `canvas/renderer.js`, `cells.js`, `datarules.js` and 28 more |
| `ledger.done.cellAsk` (only where its home stands) | `ingest.js` | through its home: 31 |
| `ledger.done.cellRule` (only where its home stands) | `ingest.js` | through its home: 31 |
| `leftAs` | `leftas.js` | 4: `shell/documents.js`, `views/lib/kpihost.js`, `views/lib/widgets/heads.js` and 1 more |
| `linkcard` | `linkcard.js` | 2: `views/lib/widgets/way.js`, `workspace.js` |
| `liveCode` | `shell/views.js` | 3: `present/export.js`, `present/paper.js`, `workspace.js` |
| `livecode` | `livecode.js` | 4: `present/export.js`, `present/paper.js`, `shell/views.js` and 1 more |
| `living` | `living.js` | 4: `canvas/objects.js`, `canvas/renderer.js`, `editor/living.js` and 1 more |
| `logoStill` | `logostill.js` | 6: `pictures.js`, `present/export.js`, `present/paper.js` and 3 more |
| `looks` | `looks.js` | 15: `canvas/moving.js`, `canvas/objects.js`, `editor/head.js` and 12 more |
| `mark` | no script: the page builder or a check writes it | 5: `assist.js`, `editor/head.js`, `shell/bar.js` and 2 more |
| `masters` | `masters.js` | 1: `workspace.js` |
| `matter` | `matter.js` | 12: `canvas/objects.js`, `canvas/renderer.js`, `deckfile.js` and 9 more |
| `menu` | `menu.js` | 44: `bringin.js`, `canvas/moving.js`, `editor/dash.js` and 41 more |
| `mixDraw` | `views/lib/widgets/axes.js` | 3: `viewer.js`, `views/lib/widgets/forms.js`, `workspace.js` |
| `moneyWord` | `shell.html` | 2: `views/lib/widgets/model.js`, `workspace.js` |
| `motion` | `motion.js` | 22: `blocks.js`, `canvas/guides.js`, `canvas/moving.js` and 19 more |
| `names` | `names.js` | 22: `cells.js`, `grid.js`, `gridsheet.js` and 19 more |
| `newer` | `newer.js` | 1: `workspace.js` |
| `notice` | `notice.js` | 5: `viewer.js`, `views/lib/slide.js`, `views/lib/widgets/noted.js` and 2 more |
| `oldLinks` | `oldlinks.js` | 2: `shell/slides.js`, `workspace.js` |
| `optRows` | `views/lib/widgets/optrows.js` | 5: `chartcards.js`, `editor/drawing.js`, `editor/pane.js` and 2 more |
| `order` | `views/lib/widgets/order.js` | 7: `viewer.js`, `views/lib/widgets/forms.js`, `views/lib/widgets/lines.js` and 4 more |
| `overRoot` | `views/lib/widgets/model.js` | 4: `editor/drawing.js`, `views/lib/widgets/pivots.js`, `views/lib/widgets/reading.js` and 1 more |
| `panel` | `panel.js` | 26: `anywhere.js`, `bringin.js`, `chooser.js` and 23 more |
| `partCol` | `views/lib/widgets/partcol.js` | 5: `chartcards.js`, `viewer.js`, `views/lib/widgets/kpi.js` and 2 more |
| `pasteany` | `pasteany.js` | 6: `editor/files.js`, `editor/pastein.js`, `editor/tables.js` and 3 more |
| `periods` | moved, was `periods.js` | 16: `notice.js`, `pivot.js`, `pivotcards.js` and 13 more |
| `phoneNav` | `shell/head.js` | 8: `present/corner.js`, `shell/bar.js`, `shell/rail.js` and 5 more |
| `phoneSheet` | `shell/head.js` | 7: `editor/screen.js`, `present/show.js`, `shell/bar.js` and 4 more |
| `phoneSheet.FLICK` | `shell/head.js` | 2: `editor/screen.js`, `shell/views.js` |
| `phoneSheet.from` | `shell/head.js`, `win.js` | through its home: 7 |
| `phoneSheet.grab` | `shell/head.js` | 1: `editor/screen.js` |
| `phoneSheet.key` | `shell/head.js` | 4: `editor/screen.js`, `present/show.js`, `shell/bar.js` and 1 more |
| `phoneSheet.look` | `shell/head.js` | 1: `win.js` |
| `phoneSheet.swipe` | `shell/head.js` | through its home: 7 |
| `phrase` | `phrase.js` | 8: `editor/blocks.js`, `editor/figin.js`, `editor/phrase.js` and 5 more |
| `pictures` | `pictures.js` | 17: `bringin.js`, `deckread.js`, `editor/blocks.js` and 14 more |
| `pieTwo` | `views/lib/widgets/pie2.js` | 3: `viewer.js`, `views/lib/widgets/cforms.js`, `workspace.js` |
| `pivot` | `pivot.js` | 11: `filecut.js`, `pivotcards.js`, `pivotdraw.js` and 8 more |
| `pivotCards` | `pivotcards.js` | 2: `views/lib/widgets/pivots.js`, `workspace.js` |
| `pivotDraw` | `pivotdraw.js` | 3: `viewer.js`, `views/lib/widgets/pivots.js`, `workspace.js` |
| `places` | `views/lib/widgets/places.js` | 8: `views/lib/widgets/dmove.js`, `views/lib/widgets/hand.js`, `views/lib/widgets/kpi.js` and 5 more |
| `plot` | `views/lib/widgets/plot.js` | 20: `cells.js`, `editor/drawing.js`, `names.js` and 17 more |
| `popMid` | `shell/head.js` | 3: `editor/hero.js`, `win.js`, `workspace.js` |
| `presenting` | `presenting.js` | 27: `chapters.js`, `deckfind.js`, `dive.js` and 24 more |
| `profile` | `profile.js` | 10: `cells.js`, `datarules.js`, `judge.js` and 7 more |
| `profile.alike` | `profile.js` | 3: `cells.js`, `masters.js`, `newer.js` |
| `profile.id` | `profile.js` | 4: `masters.js`, `newer.js`, `sources.js` and 1 more |
| `profile.more` | `profile.js` | 2: `newer.js`, `views/data.js` |
| `profile.rows` | `profile.js` | 2: `newer.js`, `views/data.js` |
| `pvFit` | `views/lib/widgets/pivots.js` | 2: `views/lib/slide.js`, `workspace.js` |
| `quickKept` | `shell/settings.js` | 2: `quickbar.js`, `workspace.js` |
| `quickOn` | `shell/settings.js` | 2: `views/data.js`, `workspace.js` |
| `quickbar` | `quickbar.js` | 2: `views/data.js`, `workspace.js` |
| `recipes` | `editor/recipes.js`, `recipes.js` | 11: `canvas/moving.js`, `canvas/objects.js`, `deckfile.js` and 8 more |
| `register` | `register.js` | 16: `canvas/moving.js`, `editor/blocks.js`, `editor/head.js` and 13 more |
| `register.reg` | `register.js` | 11: `canvas/moving.js`, `editor/blocks.js`, `editor/phrase.js` and 8 more |
| `remark` | `remark.js` | 4: `editor/stepsby.js`, `views/lib/slide.js`, `views/lib/widgets/kpi.js` and 1 more |
| `renamed` | `shell.html` | 2: `shell/documents.js`, `workspace.js` |
| `reorder` | `reorder.js` | 11: `editor/gestures.js`, `editor/screen.js`, `editor/timeline.js` and 8 more |
| `rowfit` | `rowfit.js` | 1: `workspace.js` |
| `said` | `said.js` | 45: `editor/ends.js`, `editor/head.js`, `editor/screen.js` and 42 more |
| `saved` | `shell/bar.js` | 7: `chapters.js`, `shell/slides.js`, `shell/views.js` and 4 more |
| `scenes` | `scenes.js` | 4: `canvas/moving.js`, `editor/motion.js`, `motion.js` and 1 more |
| `scrolly` | `scrolly.js` | 5: `canvas/moving.js`, `viewer.js`, `views/lib/slide.js` and 2 more |
| `sendto` | `sendto.js` | 4: `shell/decks.js`, `shell/documents.js`, `views/lib/widgets/heads.js` and 1 more |
| `shapeArt` | `shapeart.js` | 4: `canvas/renderer.js`, `present/export.js`, `present/shapes.js` and 1 more |
| `sheet` | `views/lib/kpihost.js` | 5: `shell/archive.js`, `shell/documents.js`, `shell/shared.js` and 2 more |
| `sheetAgain` | `views/sheet.js` | 3: `shell/documents.js`, `shell/watched.js`, `workspace.js` |
| `sheetTabs` | `sheettabs.js` | 2: `views/data.js`, `workspace.js` |
| `sheetWake` | `views/sheet.js` | 4: `shell/shared.js`, `shell/templates.js`, `views/lib/widgets/model.js` and 1 more |
| `sheetface` | `sheetface.js` | 4: `shell/documents.js`, `verslist.js`, `views/data.js` and 1 more |
| `sheets` | `shell.html` | 20: `chooser.js`, `editor/hero.js`, `editor/pagefilt.js` and 17 more |
| `sheetviews` | `sheetviews.js` | 2: `views/data.js`, `workspace.js` |
| `shell` | `shell/bar.js` | 96: `anywhere.js`, `bringin.js`, `canvas/guides.js` and 93 more |
| `shell.actions` | `shell/archive.js` | 3: `cells.js`, `shell/documents.js`, `shell/views.js` |
| `shell.admin` | `shell/admin.js` | 2: `cells.js`, `shell/documents.js` |
| `shell.arrange` | `shell/shared.js` | 3: `cells.js`, `shell/documents.js`, `views/home.js` |
| `shell.arrange.home` (only where its home stands) | `views/home.js` | 3: `cells.js`, `shell/documents.js`, `shell/shared.js` |
| `shell.assist` | `shell/shared.js` | 4: `cells.js`, `shell/documents.js`, `shell/templates.js` and 1 more |
| `shell.bar` | `shell/bar.js` | 6: `cells.js`, `helpview.js`, `present/export.js` and 3 more |
| `shell.barDown` | `shell/bar.js` | 5: `cells.js`, `shell/documents.js`, `views/home.js` and 2 more |
| `shell.barFilt` | `shell/bar.js` | 3: `cells.js`, `shell/documents.js`, `views/lib/kpihost.js` |
| `shell.barNew` | `shell/bar.js` | 3: `cells.js`, `shell/documents.js`, `views/home.js` |
| `shell.barNewKey` | `shell/bar.js` | 3: `cells.js`, `shell/documents.js`, `views/home.js` |
| `shell.bookmarks` | `shell/archive.js` | 10: `cells.js`, `editor/files.js`, `shell/bar.js` and 7 more |
| `shell.company` | `shell/themes.js` | 2: `cells.js`, `shell/documents.js` |
| `shell.crumbIcon` | `shell/archive.js` | 4: `cells.js`, `shell/documents.js`, `shell/views.js` and 1 more |
| `shell.dashOpen` | `shell/bar.js` | 3: `cells.js`, `shell/documents.js`, `views/lib/widgets/hand.js` |
| `shell.dashPlan` | `present/paper.js` | 4: `cells.js`, `present/export.js`, `shell/documents.js` and 1 more |
| `shell.decks` | `shell/templates.js` | 20: `cells.js`, `editor/drawing.js`, `editor/ends.js` and 17 more |
| `shell.devFonts` | `shell/settings.js` | 5: `cells.js`, `editor/panel.js`, `shell/documents.js` and 2 more |
| `shell.docIcon` | `shell/archive.js` | 2: `cells.js`, `shell/documents.js` |
| `shell.dock` | `shell/bar.js` | 4: `cells.js`, `shell/documents.js`, `views/data.js` and 1 more |
| `shell.documents` | `shell/shared.js` | 6: `cells.js`, `editor/ends.js`, `shell/documents.js` and 3 more |
| `shell.dress` | `shell/bar.js` | 6: `anywhere.js`, `cells.js`, `editor/screen.js` and 3 more |
| `shell.drive` | `shell/drive.js` | 4: `cells.js`, `shell/documents.js`, `shell/settings.js` and 1 more |
| `shell.edgeBack` | `shell/views.js` | 2: `cells.js`, `shell/documents.js` |
| `shell.editing` | `shell/bar.js` | 8: `cells.js`, `present/map.js`, `present/mode.js` and 5 more |
| `shell.editor` | `shell/bar.js` | 7: `cells.js`, `shell/documents.js`, `views/home.js` and 4 more |
| `shell.eyes` | `shell/shared.js` | 4: `cells.js`, `shell/bar.js`, `shell/documents.js` and 1 more |
| `shell.fileLook` | `shell/views.js` | 3: `cells.js`, `editor/sections.js`, `shell/documents.js` |
| `shell.fontMenu` | `shell/settings.js` | 4: `cells.js`, `panel.js`, `quickbar.js` and 1 more |
| `shell.help` | `shell/archive.js` | 4: `cells.js`, `helpview.js`, `shell/documents.js` and 1 more |
| `shell.hero` | `shell/themes.js` | 6: `cells.js`, `editor/head.js`, `editor/sections.js` and 3 more |
| `shell.homeTop` | `views/home.js` | 3: `cells.js`, `shell/bar.js`, `shell/documents.js` |
| `shell.kept` | `shell/settings.js` | 4: `cells.js`, `shell/documents.js`, `shell/themes.js` and 1 more |
| `shell.keptRules` | `shell/slides.js` | 2: `cells.js`, `shell/documents.js` |
| `shell.keys` | `shell/archive.js` | 3: `cells.js`, `helpview.js`, `shell/documents.js` |
| `shell.lang` | `shell/speak.js` | 85: `anywhere.js`, `canvas/guides.js`, `canvas/moving.js` and 82 more |
| `shell.mine` | `shell/mine.js` | 2: `cells.js`, `shell/documents.js` |
| `shell.navPaint` | `shell/views.js` | 3: `cells.js`, `shell/documents.js`, `views/home.js` |
| `shell.notes` | `shell/speak.for-process-presentation.js` | 11: `cells.js`, `editor/saynotes.js`, `editor/stepsby.js` and 8 more |
| `shell.onRoute` | `present/shapes.js` | 3: `cells.js`, `shell/documents.js`, `shell/views.js` |
| `shell.opened` | `present/shapes.js` | 2: `cells.js`, `shell/documents.js` |
| `shell.pages` | `shell/themes.js` | 25: `canvas/renderer.js`, `cells.js`, `deckfile.js` and 22 more |
| `shell.pages.calculate` | `views/data.js` | 4: `cells.js`, `shell/documents.js`, `views/home.js` and 1 more |
| `shell.pages.copied` | `shell/themes.js` | 5: `cells.js`, `shell/documents.js`, `views/data.js` and 2 more |
| `shell.pages.copy` | `shell/themes.js` | 6: `cells.js`, `shell/documents.js`, `shell/templates.js` and 3 more |
| `shell.pages.copyWays` | `shell/themes.js` | 5: `cells.js`, `shell/documents.js`, `shell/templates.js` and 2 more |
| `shell.pages.fold` | `shell/themes.js` | 5: `cells.js`, `shell/documents.js`, `views/data.js` and 2 more |
| `shell.pages.look` | `shell/themes.js` | 5: `cells.js`, `shell/documents.js`, `views/data.js` and 2 more |
| `shell.pages.tabs` | `shell/themes.js` | 6: `cells.js`, `shell/documents.js`, `sourceout.js` and 3 more |
| `shell.prefCss` | `shell/settings.js` | 3: `cells.js`, `present/export.js`, `shell/documents.js` |
| `shell.present` | `present/export.js` | 16: `cells.js`, `chapters.js`, `editor/drawing.js` and 13 more |
| `shell.printText` | `present/paper.js` | 3: `cells.js`, `shell/documents.js`, `sourcepaper.js` |
| `shell.reframe` | `present/shapes.js` | 5: `cells.js`, `present/export.js`, `present/paper.js` and 2 more |
| `shell.refreshEdit` | `shell/bar.js` | 9: `cells.js`, `editor/dash.js`, `present/export.js` and 6 more |
| `shell.reportDress` | `shell/views.js` | 3: `cells.js`, `present/paper.js`, `shell/documents.js` |
| `shell.reportHtml` | `present/paper.js` | 2: `cells.js`, `shell/documents.js` |
| `shell.saveHtml` | `shell/settings.js` | 3: `cells.js`, `present/deck.js`, `shell/documents.js` |
| `shell.savePdf` | `present/paper.js` | 4: `cells.js`, `present/deck.js`, `shell/documents.js` and 1 more |
| `shell.savePictures` | `present/paper.js` | 3: `cells.js`, `present/deck.js`, `shell/documents.js` |
| `shell.shared` | `shell/shared.js` | 3: `cells.js`, `shell/archive.js`, `shell/documents.js` |
| `shell.shelf` | `shell/archive.js` | 3: `cells.js`, `shell/documents.js`, `views/home.js` |
| `shell.shown` | `shell/views.js` | 7: `cells.js`, `helpview.js`, `present/shapes.js` and 4 more |
| `shell.site` | `shell/settings.js` | 2: `cells.js`, `shell/documents.js` |
| `shell.slideSize` | `shell/settings.js` | 3: `cells.js`, `present/show.js`, `shell/documents.js` |
| `shell.slides` | `shell/templates.js` | 23: `cells.js`, `editor/ends.js`, `editor/head.js` and 20 more |
| `shell.stored` | `shell/slides.js` | 5: `cells.js`, `editor/head.js`, `shell/documents.js` and 2 more |
| `shell.story` | `shell/speak.for-process-presentation.js` | 6: `cells.js`, `editor/ends.js`, `present/shapes.js` and 3 more |
| `shell.tabs` | `shell/slides.js` | 9: `cells.js`, `present/deck.js`, `present/show.js` and 6 more |
| `shell.templates` | `shell/templates.js` | 3: `cells.js`, `editor/files.js`, `shell/documents.js` |
| `shell.themes` | `shell/themes.js` | 10: `cells.js`, `editor/dashpanel.js`, `editor/ends.js` and 7 more |
| `shell.tilePicture` | `present/paper.js` | 3: `cells.js`, `shell/documents.js`, `views/lib/widgets/heads.js` |
| `shell.trail` | `shell/shared.js` | 7: `cells.js`, `present/deck.js`, `shell/archive.js` and 4 more |
| `shell.trailList` | `shell/shared.js` | 2: `cells.js`, `shell/documents.js` |
| `shell.upFirst` | `views/home.js` | 3: `cells.js`, `shell/documents.js`, `shell/views.js` |
| `shell.viewer` | `shell/shared.js` | 10: `cells.js`, `editor/head.js`, `shell/bar.js` and 7 more |
| `shell.watch` | `shell/watched.js` | 3: `cells.js`, `shell/documents.js`, `views/data.js` |
| `shell.who` | `shell/shared.js` | 2: `cells.js`, `shell/documents.js` |
| `showBar` | `presenting.js` | 3: `present/show.js`, `viewer.js`, `workspace.js` |
| `sidePane` | `shell/head.js` | 4: `assist.js`, `editor/screen.js`, `shell/bar.js` and 1 more |
| `sign` | `shell.html` | 4: `cells.js`, `tcards.js`, `views/lib/kpihost.js` and 1 more |
| `sketch` | `sketch.js` | 2: `editor/sketch.js`, `workspace.js` |
| `slideKeys` | `slidekeys.js` | 4: `editor/leads.js`, `editor/steps.js`, `shell/archive.js` and 1 more |
| `slideKit` | `views/lib/slide.js` | 4: `editor/drawing.js`, `present/paper.js`, `shell/slides.js` and 1 more |
| `slideView` | `views/lib/slide.js` | 2: `shell/slides.js`, `workspace.js` |
| `smallChart` | `views/lib/widgets/small.js` | 7: `present/pview.js`, `verslist.js`, `views/data.js` and 4 more |
| `sortcard` | `sortcard.js` | 2: `views/data.js`, `workspace.js` |
| `sorter` | `sorter.js` | 4: `editor/screen.js`, `shell/documents.js`, `views/home.js` and 1 more |
| `sources` | `sources.js` | 37: `canvas/tabletools.js`, `cells.js`, `chartcards.js` and 34 more |
| `sources.PILED` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.PILED_ADD` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.PILED_DOWN` | `sources.js` | 2: `ingest.js`, `sourceout.js` |
| `sources.anewHolds` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.apartRows` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.calledBy` | `sources.js` | 3: `ingest.js`, `sourceout.js`, `views/sheet.js` |
| `sources.calledNext` | `sources.js` | 4: `ingest.js`, `shell/documents.js`, `shell/versions.js` and 1 more |
| `sources.fillsKept` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.follows` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.followsSaid` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.formulas` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.formulasAll` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.formulasOther` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.formulasSaid` | `sources.js` | 4: `ingest.js`, `shell/documents.js`, `sourceout.js` and 1 more |
| `sources.formulasWhy` | `sources.js` | 3: `ingest.js`, `sourceout.js`, `views/data.js` |
| `sources.laidOver` | `sources.js` | 4: `ingest.js`, `shell/documents.js`, `sourceout.js` and 1 more |
| `sources.macros` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.namesNow` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.pastFits` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.pastNext` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.piled` | `sources.js` | 4: `ingest.js`, `shell/documents.js`, `sourceout.js` and 1 more |
| `sources.piledSaid` | `sources.js` | 3: `ingest.js`, `sourceout.js`, `views/data.js` |
| `sources.refilled` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.sameFormula` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.tabs` | `sources.js` | 5: `ingest.js`, `opendeck.js`, `shell/archive.js` and 2 more |
| `sources.tickOnes` | `sources.js` | 3: `ingest.js`, `shell/documents.js`, `sourceout.js` |
| `sources.ticked` | `sources.js` | 2: `ingest.js`, `sourceout.js` |
| `sources.twins` | `sources.js` | 3: `ingest.js`, `sourceout.js`, `views/data.js` |
| `sources.twinsSaid` | `sources.js` | 3: `ingest.js`, `sourceout.js`, `views/data.js` |
| `spark` | `views/lib/widgets/coldraw.js` | 3: `viewer.js`, `views/lib/widgets/forms.js`, `workspace.js` |
| `spotbox` | `spotbox.js` | 7: `canvas/guides.js`, `dive.js`, `present/paging.js` and 4 more |
| `spotlight` | `spotlight.js` | 8: `canvas/guides.js`, `editor/spotstep.js`, `helpview.js` and 5 more |
| `srcout` | `sourceout.js` | 2: `views/data.js`, `workspace.js` |
| `srcpaper` | `sourcepaper.js` | 2: `sourceout.js`, `workspace.js` |
| `stack` | moved, was `stack.js` | 5: `viewer.js`, `views/lib/widgets/coldraw.js`, `views/lib/widgets/forms.js` and 2 more |
| `stamp` | moved, was `stamp.js` | 4: `stamp.for-object-chart.js`, `views/lib/widgets/reading.js`, `views/sheet.js` and 1 more |
| `stamp.draw` | `stamp.for-object-chart.js` | 3: `viewer.js`, `views/lib/kpihost.js`, `views/lib/widgets/reading.js` |
| `stand` | `stand.js` | 3: `chartcards.js`, `views/lib/widgets/options.js`, `workspace.js` |
| `stem` | `shell.html` | 5: `editor/tabletools.js`, `shell/documents.js`, `shell/views.js` and 2 more |
| `stepTime` | `steptime.js` | 6: `canvas/guides.js`, `canvas/objects.js`, `deckfile.js` and 3 more |
| `stepby` | `stepby.js` | 4: `editor/stepsby.js`, `remark.js`, `steptime.js` and 1 more |
| `stickers` | `stickers.js` | 4: `views/lib/widgets/kpi.js`, `views/lib/widgets/lines.js`, `views/lib/widgets/model.js` and 1 more |
| `stock` | `views/lib/widgets/stock.js` | 3: `viewer.js`, `views/lib/widgets/cforms.js`, `workspace.js` |
| `stood` | `shell/slides.js` | 3: `shell/views.js`, `views/lib/slide.js`, `workspace.js` |
| `sviews` | `views/lib/widgets/sviews.js` | 11: `canvas/model.js`, `chapters.js`, `sheetviews.js` and 8 more |
| `sviews.open` | `views/lib/widgets/svpanel.js` | 3: `views/data.js`, `views/lib/slide.js`, `views/lib/widgets/heads.js` |
| `swipe` | `presenting.js` | 4: `present/pview.js`, `present/show.js`, `viewer.js` and 1 more |
| `tables` | `views/lib/widgets/tables.js` | 15: `editor/dashpanel.js`, `editor/dashtable.js`, `editor/drawing.js` and 12 more |
| `tabletNav` | `shell/head.js` | 5: `editor/head.js`, `editor/hero.js`, `editor/screen.js` and 2 more |
| `tablook` | `views/lib/widgets/tablook.js` | 7: `editor/figtable.js`, `viewer.js`, `views/lib/widgets/forms.js` and 4 more |
| `tabs` | `views/lib/widgets/tabs.js` | 6: `viewer.js`, `views/lib/widgets/dsteps.js`, `views/lib/widgets/hand.js` and 3 more |
| `tcards` | `tcards.js` | 4: `editor/figtable.js`, `editor/tabletools.js`, `views/data.js` and 1 more |
| `tguide` | `tguide.js` | 2: `views/data.js`, `workspace.js` |
| `theme` | no script: the page builder or a check writes it | 22: `brand.js`, `canvas/slides.js`, `deckfile.js` and 19 more |
| `thenNow` | `thennow.js` | 8: `canvas/objects.js`, `canvas/renderer.js`, `editor/thennow.js` and 5 more |
| `ticks` | `ticks.js` | 13: `canvas/tabletools.js`, `findbar.js`, `gridsheet.js` and 10 more |
| `tidy` | `tidy.js` | 3: `editor/tabletools.js`, `views/data.js`, `workspace.js` |
| `tilecopy` | `tilecopy.js` | 5: `shell/documents.js`, `shell/templates.js`, `views/lib/widgets/heads.js` and 2 more |
| `timeBar` | `timebar.js` | 3: `present/time.js`, `viewer.js`, `workspace.js` |
| `timePlay` | `timeplay.js` | 12: `canvas/objects.js`, `canvas/renderer.js`, `editor/steptime.js` and 9 more |
| `travel` | `travel.js` | 5: `canvas/renderer.js`, `present/export.js`, `present/shapes.js` and 2 more |
| `unsaved` | `unsaved.js` | 7: `editor/head.js`, `shell/versions.js`, `verslist.js` and 4 more |
| `versdiff` | `versdiff.js` | 4: `shell/versions.js`, `versions.js`, `verslist.js` and 1 more |
| `versions` | `versions.js` | 7: `ingest.js`, `newer.js`, `shell/documents.js` and 4 more |
| `verslist` | `verslist.js` | 2: `shell/versions.js`, `workspace.js` |
| `view` | `shell.html` | 4: `views/data.js`, `views/home.js`, `views/sheet.js` and 1 more |
| `viewlink` | `viewlink.js` | 6: `leftas.js`, `linkcard.js`, `views/lib/kpihost.js` and 3 more |
| `views` | `shell.html` | 4: `shell/bar.js`, `shell/slides.js`, `shell/views.js` and 1 more |
| `watch` | `watch.js` | 3: `shell/watched.js`, `sources.js`, `workspace.js` |
| `wearFace` | `shell/views.js` | 2: `chooser.js`, `workspace.js` |
| `widgets` | `views/lib/widgets/model.js` | 2: `views/lib/kpihost.js`, `workspace.js` |
| `win` | `win.js` | 22: `anywhere.js`, `assist.js`, `bringin.js` and 19 more |
| `wired` | `wired.js` | 4: `canvas/moving.js`, `editor/forks.js`, `motion.js` and 1 more |
| `words` | `shell.html` | 4: `ingest.js`, `shell-words.js`, `shell/speak.js` and 1 more |
| `working` | `working.js` | 3: `views/lib/slide.js`, `views/lib/widgets/reading.js`, `workspace.js` |
| `workspace` | `workspace.js` | 11: `editor/ends.js`, `ingest.js`, `shell/archive.js` and 8 more |
| `zip` | `present/export.js` | 3: `editor/tabletools.js`, `views/lib/kpihost.js`, `workspace.js` |
