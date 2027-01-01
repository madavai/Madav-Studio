// A data source kept in parts. A browser's store takes about 127 MB at most as one value, so a record's bulk is cut in pieces, each a value of its own:
//   cut(record) -> { head, parts }: the head is the record with `data.rows` in its place as { n, parts } (the rows, and how many pieces they are cut in) and every longer list likewise; the parts are,
//     in order, the rows' slices and then each such list's (`lists`). A piece of rows holds PART_CELLS cells at most (25,000 rows to 50 columns, fewer where a file is wider, never under one row) and never
//     more than PART rows. Fewer, larger pieces keep faster than many small ones. A record with no rows is its own head with no parts.
//   whole(head, parts) -> the record exactly (the same keys in the same order); a record kept as one value (its rows a list) is whole as it is.
//   pieces(head) -> how many parts a head says it has (0: none, or a record kept as one value).
//   bulk(record) -> the lists a record is cut from, in the parts' order: the lists themselves, so the store can tell a record whose bulk is the one it holds without reading a part.
// Pure: nothing handed in is changed, no row is copied (a slice holds the rows themselves).
// The order of the lists is what is kept: a list that is new goes after those there are, so a record kept before reads as it is.

export type SourceRecord = Record<string, any>;                      // a data source as it is kept: `data` holds its rows, columns, groupings and its sheet
export interface Cut { n: number; parts: number }                    // what stands in a head in a list's place
interface Long { at: string; g?: string; list: any[]; per: number }

export function sourceParts() {
  var PART = 100000, PART_CELLS = 1250000;
  function slices(list: any[], per: number): any[][] { var out: any[][] = [], i; for (i = 0; i < list.length; i += per) out.push(list.slice(i, i + per)); return out; }
  function isCut(v: any): boolean { return !!v && typeof v === "object" && !Array.isArray(v) && v.n >= 0 && v.parts >= 0; }
  // A handmade sheet's own cells are cut as the rows are: `data.typed` (the cells as typed) and `data.sheet.rows` (the same cells with their formulas and look), their slices after the groupings',
  // `typed` first: PART_CELLS cells a piece of `typed`, a quarter of it a piece of the sheet (a cell there is an object). Only where the rows are cut; a record with its `typed` in its head reads as it is.
  var SHEET_LISTS = ["fm", "f", "at", "nf", "bd", "runs", "r", "mg", "hr", "wr", "ov", "fa"], MAPS = ["words", "made"], SHEET_LONG = 25000;
  function wide(list: any[]): number { var w = 1, i; for (i = 0; i < list.length && i < 50; i++) if (Array.isArray(list[i]) && list[i].length > w) w = list[i].length; return w; }
  function lists(d: any): Long[] {
    var out: Long[] = [];
    if (d.dims && typeof d.dims === "object" && !Array.isArray(d.dims)) Object.keys(d.dims).forEach(function (g) { var v = d.dims[g]; if (Array.isArray(v) && v.length > PART) out.push({ at: "dims", g: g, list: v, per: PART }); });
    if (Array.isArray(d.typed) && d.typed.length) out.push({ at: "typed", list: d.typed, per: Math.max(1, Math.floor(PART_CELLS / wide(d.typed))) });
    if (d.sheet && typeof d.sheet === "object" && Array.isArray(d.sheet.rows) && d.sheet.rows.length) out.push({ at: "sheet", list: d.sheet.rows, per: Math.max(1, Math.floor(PART_CELLS / 4 / wide(d.sheet.rows))) });
    // a sheet kept as short lists beside its words (`fm` its formulas, `f` its looks, `at` the sheet's row of each row of words): a list of more than SHEET_LONG entries (a formula filled down 250,000
    // rows) is cut as the rest is, PART entries a piece, in this order after the sheet's rows; a shorter one stays in the head
    if (d.sheet && typeof d.sheet === "object") SHEET_LISTS.forEach(function (j) { var v = d.sheet[j]; if (Array.isArray(v) && v.length > SHEET_LONG) out.push({ at: "sheet", g: j, list: v, per: PART }); });
    // the rows where a figure's cell held words, a list a figure, and what the formula of a column of one's own gives, a list a column: a long one is cut the same way, last
    MAPS.forEach(function (m) { if (d[m] && typeof d[m] === "object") Object.keys(d[m]).forEach(function (g) { var v = d[m][g]; if (Array.isArray(v) && v.length > SHEET_LONG) out.push({ at: m, g: g, list: v, per: PART }); }); });
    return out;
  }
  function bulk(rec: any): any[][] {
    var d = rec && typeof rec === "object" ? rec.data : null, rows = d && typeof d === "object" && Array.isArray(d.rows) ? d.rows : null;
    return rows && rows.length ? [rows].concat(lists(d).map(function (x) { return x.list; })) : [];
  }
  function cut(rec: any): { head: any; parts: any[][] } {
    var d = rec && typeof rec === "object" ? rec.data : null, rows = d && typeof d === "object" && Array.isArray(d.rows) ? d.rows : null;
    if (!rows || !rows.length) return { head: rec, parts: [] };
    var per = Math.max(1, Math.min(PART, Math.floor(PART_CELLS / Math.max(1, Array.isArray(d.cols) ? d.cols.length : (rows[0] || []).length)))), parts = slices(rows, per);
    var head: SourceRecord = {}, data: SourceRecord = {}, n = parts.length, mark: Record<string, Cut> = {};
    lists(d).forEach(function (x) { var sl = slices(x.list, x.per); mark[x.at + (x.g == null ? "" : ":" + x.g)] = { n: x.list.length, parts: sl.length }; parts = parts.concat(sl); });
    Object.keys(d).forEach(function (k) {
      if (k === "rows") { data.rows = { n: rows.length, parts: n }; return; }
      if (k === "typed" && mark.typed) { data.typed = mark.typed; return; }
      if (k === "sheet" && d.sheet && typeof d.sheet === "object" && (mark.sheet || SHEET_LISTS.some(function (j) { return mark["sheet:" + j]; }))) { data.sheet = {}; Object.keys(d.sheet).forEach(function (j) { data.sheet[j] = j === "rows" && mark.sheet ? mark.sheet : mark["sheet:" + j] || d.sheet[j]; }); return; }
      if (MAPS.indexOf(k) >= 0 && d[k] && typeof d[k] === "object") { data[k] = {}; Object.keys(d[k]).forEach(function (g) { data[k][g] = mark[k + ":" + g] || d[k][g]; }); return; }
      if (k !== "dims" || !d.dims || typeof d.dims !== "object" || Array.isArray(d.dims)) { data[k] = d[k]; return; }
      data.dims = {};
      Object.keys(d.dims).forEach(function (g) { data.dims[g] = mark["dims:" + g] || d.dims[g]; });
    });
    Object.keys(rec).forEach(function (k) { head[k] = k === "data" ? data : rec[k]; });
    return { head: head, parts: parts };
  }
  function pieces(head: any): number {
    var d = head && typeof head === "object" ? head.data : null, n = 0;
    if (!d || typeof d !== "object" || !isCut(d.rows)) return 0;
    n = d.rows.parts;
    if (d.dims && typeof d.dims === "object") Object.keys(d.dims).forEach(function (g) { if (isCut(d.dims[g])) n += d.dims[g].parts; });
    if (isCut(d.typed)) n += d.typed.parts;
    if (d.sheet && typeof d.sheet === "object" && isCut(d.sheet.rows)) n += d.sheet.rows.parts;
    if (d.sheet && typeof d.sheet === "object") SHEET_LISTS.forEach(function (j) { if (isCut(d.sheet[j])) n += d.sheet[j].parts; });
    MAPS.forEach(function (m) { if (d[m] && typeof d[m] === "object") Object.keys(d[m]).forEach(function (g) { if (isCut(d[m][g])) n += d[m][g].parts; }); });
    return n;
  }
  function whole(head: any, parts: any[][]): any {
    if (!pieces(head)) return head;
    var d = head.data, at = 0, rec: SourceRecord = {}, data: SourceRecord = {};
    var join = function (c: Cut): any[] { var out: any[] = new Array(c.n), o = 0, i, j, p; for (i = 0; i < c.parts; i++) { p = parts[at++] || []; for (j = 0; j < p.length; j++) out[o++] = p[j]; } out.length = o; return out; };
    var rows = join(d.rows), dims: SourceRecord | null = null, typed: any[] | null = null, sheet: SourceRecord | null = null, maps: Record<string, SourceRecord> = {};
    if (d.dims && typeof d.dims === "object" && !Array.isArray(d.dims)) { dims = {}; Object.keys(d.dims).forEach(function (g) { dims![g] = isCut(d.dims[g]) ? join(d.dims[g]) : d.dims[g]; }); }
    if (isCut(d.typed)) typed = join(d.typed);
    if (d.sheet && typeof d.sheet === "object" && (isCut(d.sheet.rows) || SHEET_LISTS.some(function (j) { return isCut(d.sheet[j]); }))) {
      var got: SourceRecord = {}; if (isCut(d.sheet.rows)) got.rows = join(d.sheet.rows); SHEET_LISTS.forEach(function (j) { if (isCut(d.sheet[j])) got[j] = join(d.sheet[j]); });
      sheet = {}; Object.keys(d.sheet).forEach(function (j) { sheet![j] = got[j] || d.sheet[j]; });
    }
    MAPS.forEach(function (m) { if (d[m] && typeof d[m] === "object") { maps[m] = {}; Object.keys(d[m]).forEach(function (g) { maps[m][g] = isCut(d[m][g]) ? join(d[m][g]) : d[m][g]; }); } });
    Object.keys(d).forEach(function (k) { data[k] = k === "rows" ? rows : maps[k] ? maps[k] : k === "dims" && dims ? dims : k === "typed" && typed ? typed : k === "sheet" && sheet ? sheet : d[k]; });
    Object.keys(head).forEach(function (k) { rec[k] = k === "data" ? data : head[k]; });
    return rec;
  }
  return { PART: PART, SHEET_LISTS: SHEET_LISTS, MAPS: MAPS, isCut: isCut, bulk: bulk, cut: cut, pieces: pieces, whole: whole };
}
