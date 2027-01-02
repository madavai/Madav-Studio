// Which words are a year or a day, and which a quarter, a half, a month or a week: by them the rows of a newer file are told from those of the year before, in four languages.
// A word more or less here, and a formula shows the figure of another year. What the old Studio's own lines said of each.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sourceLinks } from '../src/index.ts';
import { handed } from './handed.ts';

const L = sourceLinks(handed()), sheet = (rows: string[][]) => ({ typed: rows, cols: rows[0]!.map((_, i) => `c${i}`), source: {} });
// a column of years belongs to the name of a row wherever it stands, beside a column that tells the rows apart by itself
const year = (x: string, head = 'When'): boolean => { const d = sheet([['Name', head, 'Cost'], ['Rent', x, '1'], ['Water', x, '2'], ['Power', x, '3']]); return L.stoodBy(d, d).by!.includes(head); };
// where periods alone name the rows, words beside them that moved on by one are the next year's: the rows are not the ones that stood
const period = (x: string): boolean => { const d = (n: number) => sheet([['Name', 'Plan', 'Cost'], [x, `Room ${n}`, '1'], ['Q2', `Room ${n}`, '2']]), q = L.stoodBy(d(25), d(26)); return q.went === 1 && q.by!.join() === 'Name,Plan'; };
const all = (is: (x: string) => boolean, yes: string[], no: string[]): void => { assert.deepEqual(yes.filter((x) => !is(x)), []); assert.deepEqual(no.filter(is), []); };

test('a year, however it is written, and a day', () => all(year, [
  "1999", "2025", "2100", "FY25", "FY 2025", "fy-25", "FY'25", "FY25A", "CY2024", "AY 24", "GJ2025", "EF 2025", "AF25", "'25",
  "’25", "2025/26", "25/26", "FY25/26", "2025-2026", "2025–26", "2025 / 26", "2025/27", "99/00", "2025/2026", "Q1 2025", "2025-Q1", "Q1 FY25", "Q1/25",
  "Q1'25", "Q12 2025", "H1 25", "T2 2025", "S1 2025", "W12 2025", "CW12 2025", "P03 2025", "M3-2025", "Dec-25", "Dec 25", "Déc-25", "août-25", "März-25",
  "sept-25", "Sept.-25", "2025E", "2025 F", "2025P", "2025 B", "Plan 2025", "2025 plan", "Plan FY25", "Budget (2025)", "Plan 2025,", "2025: actual", "A 2025 b", "31.12.2025",
  "2025-12-31", "31/12/2025", "12/31/25", "2025-12", "2025/12", "12/2025", "12-2025", "March 2026", "March, 2026", "15 March 2026", "March 15, 2026", "15. März 2026", "2026-02-01 10:30", "2026-02-01T10:30:00",
  "Ma 2026", "Mar 26", "2025  Q1",
], [
  "2299", "2300", "1899", "25", "EJ2025", "Q123 2025", "KW 12 2025", "Dec-25E", "2025X", "Plan2025", "Plan 3025", "Plan 25", "Room 26", "A25",
  "PN-2044", "31.12-2025", "2026-02-01 1030", "hello",
]));
test('nothing may stand before or after it', () => all(year, ['fy25/26', 'Plan  2025  final'], ['x31.12.2025', '31.12.2025x', 'x2025-12', '2025-12x', '125', '251']));
test('three digits under that heading are none', () => all((x) => year(x, 'Year'), ['25'], ['125', '251']));
test('two digits alone are a year only under a heading that says so', () => all((h) => year('25', h), [
  "Year", "yr", "FY", "CY", "Fiscal year", "financial yr", "calendar year", "Business year", "school year", "budget year", "Année", "année fiscale", "année budgétaire", "année civile",
  "exercice comptable", "exercice", "Año", "año fiscal", "ejercicio contable", "ejercicio natural",
], [
  "Years", "My year", "Year to date", "Month", "fiscal", "año nuevo",
]));
test('a quarter, a half, a month, a week, by itself', () => all(period, [
  "Q1", "Q 1", "q.1", "Q-1", "Q12", "H1", "T3", "S2", "W52", "KW 7", "CW7", "P12", "M3", "1st quarter",
  "2nd quarter", "3rd half", "4th quarter", "1er trimestre", "2e trimestre", "1. Quartal", "2. Halbjahr", "1º semestre", "2ª semestre", "1 trim.", "3 semester", "January", "jan", "Jan.",
  "janvier", "janv", "Januar", "ene", "enero", "Feb", "febrero", "Februar", "févr", "février", "March", "mars", "marzo", "März",
  "mar", "April", "avril", "avr", "abr", "abril", "May", "mai", "mayo", "June", "Jun", "Juni", "juin", "junio",
  "July", "juli", "juillet", "juil", "julio", "August", "aug", "août", "ago", "agosto", "September", "sept", "septembre", "septiembre",
  "Oct", "October", "octobre", "octubre", "okt", "Oktober", "Nov", "noviembre", "novembre", "Dec", "December", "décembre", "déc", "diciembre",
  "dic", "Dez", "Dezember",
], [
  "Q123", "1st qtr", "fev", "Smarch", "Monday", "Janus", "Q", "1st", "Quarter", "Quarter 1", "Jan 2025",
]));
