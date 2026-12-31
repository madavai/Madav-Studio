// The front door of this part. What is not exported here is nobody else's to use.
export { boardSays, type BoardWays } from './board-foot-words-three.ts';
export {
  basics, colours, coloursCss, companyWord, contrast, darken, emblem, OPS, opsBlocks, plural, rgbaOf, rgbOf, terms,
  type Basics, type Colours, type Forms, type OpsBlock, type Rgb, type Term,
} from './brand-names-words-colours.ts';
export { COLUMN_WHY, SHEET_WHY } from './cells-sentences.ts';
export { checkFound, checkSaid, checksHead, type Check, type CheckWays } from './datarules-check-result-said.ts';
export { LEFT_OUT } from './deckread-sentences-left-out.ts';
export { colourCalled } from './dyes-colour-name-shade.ts';
export { dyeWords } from './dyes-sentences-three-languages.ts';
export { HOW_ASKS, HOW_CARDS, HOW_GROUPS, HOW_KIND, HOW_KINDS, HOW_MEND, HOW_MORE, HOW_PARTS, HOW_TAKES, type Card, type Group } from './fhow-sentences-parts-remedies.ts';
export { clock, CLOCK_PER, CLOCKS, type ClockFigure, type Moment } from './figs-dates-clock.ts';
export { FILTER_OLD, FILTER_READY, FILTER_TIMES, filterGone, filterSays, period, type FilterRule, type FilterWays, type Ready, type Time } from './filters-filter-said-words.ts';
export { FILTERWAY_FRAMES, FILTERWAY_WORDS } from './filterways-words-french-spanish.ts';
export { FAR_WHY, FN_ABOUT, FN_EXAMPLE, FN_WHY, fnReasons, type Told } from './fpicks-functions-do-examples.ts';
export { FCARD_WORDS, FILLS_FRAMES, FILLS_WORDS } from './fwords.ts';
export { SHEET_FRAMES, SHEET_WORDS } from './gridsheet-french-spanish.ts';
export { handleSays, type Handled } from './handle-sentence-if-plan.ts';
export { JUDGE_WORDS, type JudgeWords } from './judge-rule-sentence-read.ts';
export { ownWords, type OwnColumn, type OwnData, type OwnMeasure } from './kpihost-words.ts';
export { appWords, type AppCompany, type AppFrame, type AppWords, type Frame, type Lang, type PlacedFrame, type Said } from './languages.ts';
export { MASTER_LANGS, MASTER_WORDS, masterFill, masterLang, masterSay, type MasterWays, type MasterWords, type OneMany } from './masters-sentences-three-languages.ts';
export { NEWER_WORDS, newerLine, newerSay, type Finding, type NewerWays, type Piece, type Sentence } from './newer-sentences-three-languages.ts';
export { NOTICE_FRAMES, noticeSay, type Notice, type NoticeWays } from './notice-sentence-language.ts';
export { SHOW_FRAMES, SHOW_WORDS } from './present-words.ts';
export {
  pivotField, pivotNarrows, pivotNotes, pivotSays, pivotValue, type Pivot, type PivotField, type PivotNames, type PivotPiece, type PivotValue, type PivotWorked,
} from './pivot-said-sentences.ts';
export { lessIsBetter } from './plot-whether-less-measure.ts';
// `say` and `line`: what is off in a table, and a column in one line.
export { line, say, type ColumnFacts, type Off, type OffSaid, type ProfileWays } from './profile-findings-facts-said.ts';
export { QUICKBAR_WORDS } from './quickbar-sentences-three-languages.ts';
export { REGISTER_DATA, REGISTER_FRAMES, REGISTER_PHRASE } from './register-json-sentence-patterns-names.ts';
export { SORTCARD_FRAMES, SORTCARD_WORDS } from './sortcard-sentences-three-languages.ts';
export { SOURCEOUT_FRAMES, SOURCEOUT_WORDS } from './sourceout-sentences-french-spanish.ts';
export { SOURCEPAPER_FRAMES, SOURCEPAPER_WORDS } from './sourcepaper-sentences-french-spanish.ts';
export { LANGUAGE_AT, LANGUAGES, longDay, speaker, type Day, type Own, type Place, type Speaker, type SpeakWays } from './speak.ts';
export { TCARDS_FRAMES, TCARDS_WORDS } from './tcards-french-spanish-words.ts';
export { TGUIDE_WORDS } from './tguide-sentences-search-words.ts';
export { VERSDIFF_FRAMES, VERSDIFF_WORDS } from './versdiff-sentences-three-languages.ts';
export { WORK_HOW, workRows, workSay, type Working, type WorkSaid, type WorkWays } from './working-said-sentences.ts';
