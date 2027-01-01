// Two tabs of one browser, as far as it is rules of this part: which places of a dashboard's tiles are one value, and what stays of a slide that another tab deleted while it was being changed here.
// The joining itself is the rule of two tabs (`PORTAL.join`), and who tells it what is the old lines'.
type Loose = any;
export interface OpenSlide { id: string; end: ArrayLike<string> | null; changed: boolean }      // what an editing screen has open: a slide, or a presentation's own cover or closing (`end`: [whole, "cover" or "closing", the presentation]), and whether something was made on it in this visit
export interface TabsAsk { said(): void }                            // it is said that the slide was kept

export function tabsJoined(ask: TabsAsk) {
  function tile(at: string): boolean { return /^\/[^/]+\/(views|inbox)\/[^/]+\/(items\/[^/]+\/(?!fx$)[^/]+|f|vs|ct|th)$/.test(at) || /^\/[^/]+\/inbox\/[^/]+$/.test(at); }      // of a dashboard: each value of a tile (its place, what it is grouped by) but its look, a view's filters
  // `got`: a list as another tab left it, `mine`: as it stands here. `line`: the list of slides, else the list of presentations
  function hold(T: OpenSlide | null, line: boolean, got: Loose[], mine: Loose[]): Loose[] {
    var has = function (l: Loose[], id: string) { return l.some(function (x) { return x.id === id; }); }; if (!T || !T.changed) return got;
    if (T.end) {
      var end = T.end; if (line || !mine.some(function (d) { return d.id === end[2] && d[end[1]] && !d[end[1]].off; })) return got; var held = false;
      got = got.map(function (x) { var e = x.id === end[2] ? x[end[1]] : null; if (!e || !e.off) return x; var g = Object.assign({}, x); g[end[1]] = Object.assign({}, e); delete g[end[1]].off; held = true; return g; }); if (held) ask.said(); return got;
    }
    if (line) { var at = mine.map(function (x) { return x.id; }).indexOf(T.id); if (at < 0 || has(got, T.id)) return got; got = got.slice(); got.splice(Math.min(at, got.length), 0, mine[at]); ask.said(); return got; }
    if (got.some(function (g) { return g.slides.indexOf(T!.id) >= 0; })) return got;
    mine.forEach(function (d) { var i = d.slides.indexOf(T!.id); if (i < 0) return; got = got.map(function (x) { if (x.id !== d.id) return x; var l = x.slides.slice(); l.splice(Math.min(i, l.length), 0, T!.id); return Object.assign({}, x, { slides: l }); }); });
    return got;
  }
  return { tile: tile, hold: hold };
}
