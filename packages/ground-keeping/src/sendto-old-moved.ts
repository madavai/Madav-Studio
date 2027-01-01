// The one-time move of an old personal dashboard, whose tiles were kept under "mine" in the store of the charts: one that held tiles becomes an ordinary dashboard that holds them
// ("page-<id>", titled "My dashboard", nothing lost), one that held none simply goes. Run again on its own answer it changes nothing (`moved` false).
type Loose = Record<string, any>;
export interface Moved { widgets: Loose; page: { id: string; title: string } | null; moved: boolean }
export interface MovedAsk { copy(v: any): any }                      // a copy of what is kept, sharing nothing with it

export function oldBoardMoved(ask: MovedAsk) {
  var OLD = "mine";
  function holds(m: any): boolean {
    if (!m || typeof m !== "object") return false;
    if (Array.isArray(m.inbox) && m.inbox.length) return true;
    if (Array.isArray(m.items) && m.items.length) return true;
    return (Array.isArray(m.views) ? m.views : []).some(function (v: any) { return v && Array.isArray(v.items) && v.items.length; });
  }
  return function moveMine(w: any, id: unknown): Moved {
    var all: Loose = w && typeof w === "object" && !Array.isArray(w) ? ask.copy(w) : {};
    if (!Object.prototype.hasOwnProperty.call(all, OLD)) return { widgets: all, page: null, moved: false };
    var m = all[OLD]; delete all[OLD];
    if (!holds(m) || !/^[a-z0-9]{4,12}$/.test(String(id || ""))) return { widgets: all, page: null, moved: true };
    var key = "page-" + id; m.at = "#" + key; m.page = "My dashboard"; m.key = "";
    all[key] = m;
    return { widgets: all, page: { id: String(id), title: "My dashboard" }, moved: true };
  };
}
