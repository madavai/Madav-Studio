// The front door of this part. What is not exported here is nobody else's to use.
export { cellsCleaners, type CleanersAsk, type Edge, type Filter, type Limits, type Offer, type Rule } from './cells-cleaners.ts';
export {
  cellsTableRules, type Asked, type Cover, type FromCanvas, type Group, type Groups, type Hidden, type Lit, type Match, type Shown, type TableAsk, type Value,
} from './cells-table-rules.ts';
export { cellsAppAlone, type AppAloneAsk, type MadeSheet } from './cells-app-alone.ts';
export { cellsSheet, type Act, type Band, type Box, type Change, type Selection, type Sheet, type SheetAsk, type Worn } from './cells.ts';
