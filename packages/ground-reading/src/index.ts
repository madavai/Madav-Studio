// The front door of this part. What is not exported here is nobody else's to use.
export { slideReader, type SlideAsk } from './brand-slide-read.ts';
export { deckTexts, type Block, type Deck, type DeckAsk, type Element1, type Line, type Node1, type Page1, type Slide } from './deckin-text-web-page.ts';
export { presentationRead, type PresentationAsk } from './deckread-presentation-read.ts';
export { drawingRead, type DrawingAsk, type Form, type Icon, type Point, type Refused, type Run } from './forms-drawing-file-read.ts';
export { fileFormula, type At, type Book, type Came, type Kept, type Round, type Tab, type Table, type TakenAsk } from './formula-file-taken.ts';
export { workbookLanguage, type Language, type LanguageAsk, type Sheet, type Tongue } from './formula-language-workbook-writes.ts';
export { fileReader, type ReaderAsk } from './ingest.ts';
export { pictureRules, type Brought, type Keep, type Logo, type PictureAsk } from './pictures-brought-in.ts';
export { workbookRead, type WorkbookAsk } from './sheetbook-workbook-read.ts';
export { strokesRead, type Drawing, type Stroke } from './sketch-strokes-read.ts';
export { pastedCells, type Pasted, type PastedAsk } from './tabletools-pasted-cells.ts';
export { copiedWords, type Copied, type CopiedAsk, type Place } from './wordsin-copied-words.ts';
