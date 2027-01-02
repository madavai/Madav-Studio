// The name a page's answers are kept under between two visits: what its lines were made of, as a short text. A page made from a file has no text of its own that could be printed, so without this name nothing of it is kept.
// The name is the mark the store gave the writing of its source's rows (given anew each time the rows are written: a newer file, a row changed, figures typed again), TOGETHER WITH a print of everything of the head the lines
// are made from, since a save that changes no row writes the head alone and keeps the mark: its columns in order, which are added up and which averaged, its month, the kinds chosen for its columns, the reader's own columns,
// its renames, its joins with the mark of each joined source's rows, each grouping's names (one long enough to be kept in parts with the rows stands under their mark), a look of its own, and which columns are a division.
// The same text for the same lines, in any visit; for other lines another. It stands in the head before a row is read.
// **A new thing the lines read beside the rows goes into this print in the same step**: a name that stays the same while the lines changed shows yesterday's figures as today's, and nothing says so.
// It is a kept form, letter by letter. It remembers nothing. What is the page's is handed in as a question and asked at each call: the script that makes this is read before the shell hangs the kept answers and the pages.

type Loose = any;                                                    // a source as it lies in the store, or its head alone
export interface PageAnswers { id: string; made: string }            // the record a page's answers are kept under (its source's), and what its lines were made of
export interface PageHeads { data?(id: unknown): Loose }             // the pages from files this browser has
export interface PageAnswersAsk {
  mark(rows: unknown[]): Loose;                                      // the mark the store gave the writing of this list of rows, "" where it gave none or is not there; asked for a list of rows alone
  ledger(): { print?(what: unknown): string; once?(list: unknown[], key: string, work: () => string): string } | null | undefined;      // the page's one ledger: it remembers on the list it is handed
  part(): number | null | undefined;                                 // how many rows are one part
  derive(source: Loose): Loose;                                      // a source with the reader's own columns worked out; may stop with an error
  kept(): { lines?(id: string, made: string): unknown } | null | undefined;      // the answers kept between visits
}

export function pageAnswersNamed(ask: PageAnswersAsk) {
  function markOf(b: Loose): Loose { var r = b && b.rows, m = Array.isArray(r) ? ask.mark(r) : r && typeof r.v === "string" ? r.v : ""; return /^[a-z0-9]{6,30}$/.test(m) ? m : ""; }
  // null where the rows have no mark: nothing is kept then
  function linesOf(id: string, base: Loose, d: Loose, P?: PageHeads | null): PageAnswers | null {
    var L = ask.ledger(), mark = markOf(base); if (!mark || !L || !L.print || !d || !Array.isArray(d.cols)) return null;
    var most = ask.part() || 100000, dims = d.dims && typeof d.dims === "object" ? d.dims : {};
    var names = Object.keys(dims).sort().map(function (k) { var v = dims[k]; return k + ":" + (Array.isArray(v) && v.length <= most ? L!.once!(v, "\u0001names", function () { return L!.print!([v]); }) : ""); });
    var joins = (Array.isArray(base.links) ? base.links : []).map(function (l: Loose) { return [l, l && P && P.data ? markOf(P.data(l.to)) : ""]; });
    return { id: "page-" + (base.of && base.of.id ? base.of.id : id), made: mark + "." + L.print(JSON.stringify([d.cols, d.sums || [], d.avg || [], d.month || "", base.kinds || null, base.calc || [], base.names || null, joins, names].concat(base.look && base.look.mine ? [base.look.mine] : [], d.over ? [d.over] : []))) };
  }
  // its kept answers read ahead, while its rows are still being read (the name stands in the head) -> the record they are kept under, "" where there is none
  function ahead(id: string, P?: PageHeads | null): string { var K = ask.kept(), b = id && P ? P.data!(id) : null, n = null; try { n = b && K && K.lines ? linesOf(id, b, ask.derive(b), P) : null; } catch (e) { n = null; } if (n) K!.lines!(n.id, n.made); return n ? n.id : ""; }
  return { linesOf: linesOf, ahead: ahead };
}
