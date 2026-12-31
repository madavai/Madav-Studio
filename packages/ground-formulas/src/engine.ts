// What the formula engine and the rules handed to it say to each other: types alone, nothing that runs.

// What is only passed on, or is of a kind the old rules never fixed.
export type Loose = any;
// A mistake a cell says (`e`: "#N/A"), with why where the word alone would say another reason.
export interface Failed { e: string; q?: Loose; why?: string | undefined; form?: string }
// TRUE or FALSE typed in a cell: a yes or a no that keeps its word.
export interface Tick { w: string; on: boolean }
export type One = number | string | boolean | null | Tick | Failed;
// Several cells: `g` row by row; one that goes on past its table's end says how far it was asked. What was once worked out of them is kept with them.
export interface Several { g: One[][]; core?: One[][]; high?: number; wide?: number; [kept: string]: Loose }
// A formula read into a tree: `k` says of what kind a piece is.
export interface Tree { k: string; [more: string]: Loose }
// A cell as a formula names it: its row and column from 0, whether a `$` holds each; `all`: the end of a whole column or of whole rows.
export interface Ref { r: number; c: number; ar?: boolean; ac?: boolean; all?: Loose; [more: string]: Loose }
// A box of cells: its first and last row, its first and last column.
export type Box = [r0: number, r1: number, c0: number, c1: number];
// Where lines went, in order: the lines from..to, as numbered before, now stand `by` further on (null: gone); `still`: every line left keeps its order.
export type Moves = ([from: number, to: number, by: number | null])[] & { still?: Loose };
// How a formula's references are said anew: the new words of one, or of a range's two ends (null: as it stands).
export type SayOne = (ref: Loose, own?: Loose) => string | null;
export type SayTwo = (a: Loose, b: Loose, tokens?: Loose, at?: Loose) => string | null;
// How a value is worked out of a piece of the tree.
export type Work = (x: Tree | Failed) => Loose;
// How large an answer can be at the most: rows, columns.
export type Size = [rows: number, columns: number];

// What the table a formula stands in answers a rule.
export interface Table {
  call(f: Loose, values: Loose[], want?: Loose, written?: Loose[]): Loose;
  days(x: Tree): Loose; like(x: Tree): Loose; said(x: Tree, written: Loose): void; die(): number;
  at(): [row: number, column: number]; box(x: Tree): Loose; far(x: Tree): Loose; farBox(x: Tree): Loose; held(...asked: Loose[]): Loose; many(x: Tree): Loose; own(): string | null; raw(r: number, c: number): Loose;
  real(x: Tree): Loose; seen(...asked: Loose[]): Loose; slice(...asked: Loose[]): Loose; tabs(): Loose; web(address: string): void;
}
// A rule of one function: its values (or, for a lazy one, its pieces of the tree), how a piece is worked out, what the table answers, and its own piece of the tree.
export type Rule = (A: Loose[], ev: Work, T: Table, x: Tree) => Loose;
// One line of the table of functions: the fewest and the most values it takes, its rule, how its values are given to it, its name in a spreadsheet file (`false`: the file has none), which of
// its values take a range, which cells its answer comes from, and how large an answer of several cells can be.
export type FnLine = [
  fewest: number, most: number, rule: Rule | null, given?: string | null, file?: string | false | null, takes?: 1 | (0 | 1)[] | ((i: number) => boolean) | null,
  like?: Loose, size?: ((A: Tree[], of: (x: Tree) => Size, lit: (x: Tree | undefined, none: number) => number) => Size) | null,
];
export type FnLines = Record<string, FnLine>;

// What the engine hands to the rules that come later: its own readers of a value, of a range and of a day.
export interface Hand {
  fE(e: string, q?: Loose, why?: string): Failed; isE(v: unknown): v is Failed; isR(v: unknown): v is Several; isB(v: unknown): v is boolean | Tick; isT(v: unknown): v is Tick;
  fNum(v: Loose): Loose; fStr(v: Loose): Loose; fBool(v: Loose): Loose; fOne(v: Loose): Loose; fInt(v: Loose): Loose; fNums(A: Loose[], days?: boolean): Loose; fSum(x: number[]): number;
  fEach(v: Loose, fn: (x: Loose, inRange: boolean) => void): void; fVec(v: Loose): Loose; fDays(v: Loose): Loose; fFig(v: Loose, x: Loose): number | undefined; fCellDay(v: Loose, x: Loose): number | undefined;
  fWhen(v: Loose): number | null; fGrain(v: Loose): string; fOrder(v: Loose): Loose; fPart(v: Loose, k: Loose): Loose; fRank(x: number, of: Loose, up?: boolean): Loose;
  fWalk(o: Loose, n: number, fn: (i: number) => void): void; fUnder(L: number[], x: number): number; fDaysOff(v: Loose): Loose; fSolve(f: (r: number) => number, r: number): Loose; fTidy(v: number): Loose;
  fCmp(a: Loose, b: Loose): number; fCrit(c: Loose, coded?: boolean): (v: Loose) => boolean; fSeek(rg: Loose, key: Loose, mode: number, plain?: boolean): number; fBack(v: Loose): Loose;
  fFigs(A: Loose[], fn: (...x: Loose[]) => Loose): Loose; fYmd(v: number): [year: number, month: number, day: number]; fDay(y: number, m: number, d: number): Loose; fRound(x: number, d: number): number;
  fNow(): number; fMid(x: number, A: Loose[]): number; fText(v: Loose, form: Loose, names?: Loose): Loose; fGrow(r: number, n: number): number;
  fLeft(r: number, n: number, pmt: number, pv: number, fv: number, start?: Loose): number; fTests(A: Loose[]): Loose; fSpread(whole: boolean, root?: boolean): Loose; fStep(x: number, s: number, up: boolean): Loose;
  fLone(v: Loose): Loose; fHigh(v: Loose): number; fWide(v: Loose): number; fPartOf(v: Loose, r0: number, r1: number, c0: number, c1: number): Several; fEachOf(L: Loose[], fn: (x: Loose[], i: number, j: number) => Loose): Loose;
  keepDay: Record<string, 1>; fF15(v: number): number; fKey(v: Loose): Loose; most: number; FNS: Record<string, Loose>; FERR: string[];
  numSay(v: number): string; colAZ(c: number): string; colNo(s: string): number; refSay(r: Loose): string; sheetSay(n: string): string; tree(text: string): Tree; lex(text: string): Loose[] | null;
  home(text: string, own?: string): string; spoken(text: string, own?: string): string; host(): Loose; limits(): Loose; tnum(t: string): Loose; tdate(t: string): Loose; tdOf(t: string, p?: string): Loose; looked(k: number): void;
}
