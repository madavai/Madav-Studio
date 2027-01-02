// The view a chart shows, and where "See the detail" stands. A chart that stands far from its page (a live chart on a slide, a tile of another page's figures on a dashboard)
// opens its page at exactly the view it shows here. Going there, laying the view and the way back are the page's own and stay with it.
//
//   view(kpi, lens, alone)  what the chart shows, as a page's saved filters are kept ({ months, F }), or nothing: the page as it stands. A chart with filters of its own (`f`: a column -> its members' names, `month` -> keys of
//                           months) that stands apart (`alone`) gives those; one that does not, those over the view it stands in (`lens.get()`); one with none, that view
//   on(where)               whether "See the detail" stands on that surface ("slide" or "dash"): the row `chap` of the switchboard; where there is no switchboard yet, or no such row, it does
//
// Nothing is remembered between two questions, and nothing of it is kept.
type Loose = Record<string, unknown>;
// A page's filters as a view keeps them: the months, and for each other column what is let through.
export type ShownView = { months: unknown; F: Loose };

// What others know, each asked at the moment it is needed: some of it comes later than this, and a downloaded file has not all of it.
export interface ChartViewsAsk {
  // How a view keeps a filter: the rule of who keeps views, or nothing where that is not there. The stand-in below answers then.
  fOf: () => ((f: unknown) => ShownView | null) | null | undefined;
  // Whether what stands under a column is a rule (the last months, a figure's limits) and no list of names.
  rule: (v: unknown) => unknown;
  // The switchboard once it has its table, by the three names that are asked of it, or nothing.
  core: () => { row: (id: string) => unknown; allowed: (id: string, surface: unknown) => unknown; surface: (where: unknown) => unknown } | null | undefined;
}

export function chartViews(ask: ChartViewsAsk) {
  var NAME = /^[A-Za-z0-9_.:-]{1,80}$/;
  function list(a: unknown): string[] { return Array.isArray(a) ? a.filter(function (x) { return x != null && x !== ''; }).map(String).slice(0, 200) : []; }
  function fOf(f: ShownView | null): ShownView | null {
    var kept = ask.fOf(); if (kept) return kept(f); if (!f) return null;
    var F: Loose = {}, n = 0; Object.keys(f.F || {}).forEach(function (k) { var l = list(f.F[k]); if (l.length) { F[k] = l; n++; } });
    var ms = list(f.months); return n || ms.length ? { months: ms, F: F } : null;
  }
  function view(kpi: { f?: unknown } | null | undefined, lens: { get?: unknown } | null | undefined, alone?: unknown): ShownView | null {
    var f = kpi && typeof kpi === 'object' && kpi.f && typeof kpi.f === 'object' && !Array.isArray(kpi.f) ? kpi.f as Loose : null, out: ShownView = { months: [], F: {} }, n = 0;
    if (f) Object.keys(f).forEach(function (k) { var l = ask.rule(f![k]) ? f![k] : list(f![k]); if ((Array.isArray(l) && !l.length) || !NAME.test(k)) return; n++; if (k === 'month' && Array.isArray(l)) out.months = l; else out.F[k] = l; });
    if (n && alone) return fOf(out);
    var got: ShownView | null = null; try { got = lens && typeof lens.get === 'function' ? lens.get() : null; } catch (e) { got = null; }
    if (n && got) {      // one that does not stand apart: the view it stands under, its own filters in its place where both name a column
      if (!(out.months as unknown[]).length && !out.F.month) { out.months = got.months || []; if (got.F && got.F.month) out.F.month = got.F.month; }
      Object.keys(got.F || {}).forEach(function (k) { if (k !== 'month' && !out.F[k]) out.F[k] = got!.F[k]; });
    }
    return fOf(n ? out : got);
  }
  function on(where: unknown): unknown { var C = ask.core(); return !C || !C.row('chap') ? true : C.allowed('chap', C.surface(where)); }
  return { view: view, on: on };
}
