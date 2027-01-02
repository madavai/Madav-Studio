// A saved view reached from elsewhere: a view of a page (its filters, its tab, what it is compared with) that a slide's Link opens, by the address #bm-<id>. The views themselves are kept by each page's
// engine with its arrangement (`portal.widgets`); here they are only listed for the Link and handed to the page that opens. A bookmark of the older kind (`portal.bookmarks`) counts as one until its page
// has taken it over. The two stores, the address and the fresh start are the page's: it reads and writes, and asks these rules inside the same `try` as it reads. Values in, values out.
export interface SavedView { id: string; name: string; at: string; vid?: string; key?: string; page?: string; eng?: string; now?: any; tab?: string }      // `at`: the page's own address; `eng`: what keeps it; `now`: its filters
export interface Opens { tab: string; vid: string }

// One set a page: a closed function, so none of these short names stands at the top of a script.
export function savedViews() {
  var BM_ID = /^[a-z0-9]{4,12}$/;
  // the bookmarks kept before that count as one: with an id, a name and the address of a page; the first 60
  function counted(kept: any): SavedView[] { return kept.filter(function (b: any) { return b && BM_ID.test(String(b.id)) && typeof b.name === "string" && typeof b.at === "string" && b.at.charAt(0) === "#"; }).slice(0, 60); }
  // a view that waits for its page is opened by that page's address alone; for any other it is let go
  function waiting(view: any, address: string): any { if (view && (typeof view !== "object" || view.at !== address)) view = null; return view; }
  // the views of every page, put into `out` one after another from what the pages keep, so those before one that cannot be read stand
  function listed(out: SavedView[], pages: any): void {
    Object.keys(pages).forEach(function (k) {
      var p = pages[k]; if (!p || typeof p !== "object" || !Array.isArray(p.views) || typeof p.at !== "string" || p.at.charAt(0) !== "#") return;
      p.views.forEach(function (v: any) { if (v && BM_ID.test(String(v.id))) out.push({ id: v.id, vid: v.id, name: String(v.name || ""), at: p.at, key: String(p.key || ""), page: String(p.page || ""), eng: k, now: v.st ? v.f || null : null, tab: v.st ? v.tab || "" : "" }); });
    });
  }
  // the id an address of a saved view names, #bm-<id>; "" for any other address (the sign stands in brackets: bare before a letter it reads as a private name, which an older browser has not)
  function named(address: string): string { var m = /^[#]bm-([a-z0-9]{4,12})$/.exec(address); return m ? m[1] : ""; }
  // what a page opens with where a view waits for it: its filters, as saved filters are given, and what its engine keeps
  function filters(view: any, key: string): any { return view && (view.key === key || view.eng === key) ? view.now || { months: [], F: {} } : null; }
  function opens(view: any, eng: string): Opens | null { return view && view.eng === eng ? { tab: view.tab || "", vid: view.vid || "" } : null; }
  return { counted: counted, filters: filters, listed: listed, named: named, opens: opens, waiting: waiting };
}
