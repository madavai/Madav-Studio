// A dashboard presented, laid like a slide (step DP2; the owner's observation 348: "The presentation mode should be a universal, unified
// engine"). The one fitting rule of a presented dashboard, for the app's present (templates/present/pages.js `dashFit`, `dashOff`,
// `dashStep`) and a downloaded dashboard file's Present (templates/viewer.js `stageFit`, `stageStep`): it names no shell, route, page or
// slide, only an element and a box. Step DP1's picture: the element is laid out once at the designed width W (the width at which a page's
// text is the size the owner judged right) and scaled as one to the box's width, never laid out again at another width. One that is
// taller than the box by no more than TALL is scaled whole to the box's height and stands in the middle; a longer one fills the width and
// moves inside the box (the wheel, a finger, `step`), so it is never a small picture in the middle.
//
//   PORTAL.dashfit.plan(h, box)      -> { k, x, y, long }   pure: the element's height at W, the box { x, y, w, h } in pixels
//   PORTAL.dashfit.lay(el, box, o)   -> { k, long }         lays the element so (o.measure() is called once it stands at W, before it is measured; o.whole: a page, never longer than its box)
//   PORTAL.dashfit.off(el)                                  gives the element back as it stood before `lay`
//   PORTAL.dashfit.step(el, by, calm) -> bool               a long one moves by a screenful (by 1 or -1): whether it moved
//   PORTAL.dashfit.fill(grid)                               a free canvas: each chart as tall as its tile's place
//
// A dashboard page after page (step HD1, the owner's point B81: "a long one in several pages cut between its rows of tiles, no tile cut in
// half"): the one rule that cuts a tab into pages, for the show, its downloaded file's Present, the slides made from it and its print.
//   PORTAL.dashfit.pages(tiles, cap) -> [[id, ...], ...]   pure: tiles [{ id, y, h, head }] as they stand, cap the height of a page's tiles. A
//                         row is what no line across the page can part (a tall tile takes those beside it along); as many rows to a page as
//                         it holds; a heading never ends a page; a row taller than a page has one of its own, scaled whole
//   PORTAL.dashfit.tour(o) -> [{ tab, k, of, ids }]         every page of a dashboard, tab after tab, each tab drawn once: o { el() the element that is
//                         laid, grid() its tiles' grid, box, tabs (their names, none: one page after another of the whole), show(t), measure() },
//                         `tall`: how much taller than the box a page may be (none: TALL; the slides made from it: 1),
//                         `least`: { k, room } on a screen: how many pixels one of the page's is there, and the room its tiles have there: where a page's words
//                         would be smaller than LEAST pixels it holds fewer rows, so it takes a page more (a row by itself is never cut),
//                         `over`: how much stands over a page's tiles, at W (none: measured as the grid stands),
//                         `ids` null: the whole tab (no box: a phone, where a tab stands as it reads); a tab that holds no tile is no page
//   PORTAL.dashfit.PAGE                                    the box a page is cut to where no slide's frame is at hand (a downloaded file, whatever its window: step S17-Fc, point F261): the
//                         house's Main in pixels, and `over`, what stands over the tiles on paper, so a file, the show and the print cut alike
//   PORTAL.dashfit.pack(list, high, gap) -> [[[i, ...], ...], ...]   pure: things [{ w, h }] put side by side in their order, as many to a row as W holds and as many
//                         rows to a page as `high` holds: pages of rows of places in the list (the further parts of a long chart on paper, step S17-Fc, point F265)
//   PORTAL.dashfit.room(el, grid, box)                     the height a page's tiles have in the box, under the tabs and the filters
//   PORTAL.dashfit.cut(grid, ids, room)                    the grid shows these tiles alone, where it laid them, and smaller, laid wider by as much, where they are taller than
//                         `room` (what stands over them, its tabs and filters, keeps its size from page to page); no `ids`: all of them again
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  var W = 1200, TALL = 4 / 3, SCREEN = 0.85, LEAST = 9, PAGE = { x: 0, y: 0, w: 1152, h: 528, over: 20 };
  function plan(h, box, whole) {
    h = Math.max(1, +h || 1); var k = box.w / W, x = box.x, long = !whole && h * k > box.h * TALL;
    if (!long && h * k > box.h) { k = box.h / h; x += (box.w - W * k) / 2; }
    return { k: k, x: x, y: box.y, long: long };
  }
  function lay(el, box, o) {
    if (!el) return null; o = o || {};
    var st = el.style, at = el.scrollTop;
    if (el._dfit == null) el._dfit = st.cssText;
    st.cssText = el._dfit + ";position:absolute;display:block;box-sizing:border-box;margin:0;min-height:0;width:" + W + "px;transform-origin:0 0";
    if (o.measure) o.measure();
    var p = plan(el.offsetHeight, box, o.whole);
    st.left = p.x + "px"; st.top = p.y + "px"; st.transform = "scale(" + p.k + ")";
    if (p.long) { st.height = box.h / p.k + "px"; st.overflowX = "hidden"; st.overflowY = "auto"; st.overscrollBehavior = "contain"; el.scrollTop = at; }
    return { k: p.k, long: p.long };
  }
  function off(el) { if (el && el._dfit != null) { el.style.cssText = el._dfit; el._dfit = null; } }
  function step(el, by, calm) {
    if (!el) return false;
    var to = Math.max(0, Math.min(el.scrollHeight - el.clientHeight, el.scrollTop + by * el.clientHeight * SCREEN));
    if (Math.abs(to - el.scrollTop) < 2) return false;
    if (calm || !el.scrollTo) el.scrollTop = to; else el.scrollTo({ top: to, behavior: "smooth" });
    return true;
  }
  // a dashboard laid freely, in the app and in its file (step FX12): a chart takes the height its tile's place gives it
  function fill(grid) {
    Array.prototype.forEach.call(grid.querySelectorAll(".wg"), function (n) {
      var c = n.querySelector(".cols, .wg-boxes"); if (!c) return;
      var box = n.getBoundingClientRect(), low = 0, pad = parseFloat(getComputedStyle(n).paddingBottom) || 0;
      Array.prototype.forEach.call(n.children, function (k) { var p = getComputedStyle(k).position; if (p === "absolute" || p === "fixed") return; low = Math.max(low, k.getBoundingClientRect().bottom); });
      var spare = Math.floor(box.bottom - pad - low); if (spare < 12) return;
      var now = c.getBoundingClientRect().height, hh = Math.round(now + spare); c.style.setProperty("--h", hh + "px"); if (c.classList.contains("wg-boxes")) c.style.height = hh + "px";
    });
  }
  function pages(list, most) {
    var rows = [], out = [], page = null;
    (list || []).slice().sort(function (a, b) { return a.y - b.y; }).forEach(function (b) {
      var r = rows[rows.length - 1];
      if (r && b.y < r.end - 2) { r.ids.push(b.id); r.end = Math.max(r.end, b.y + b.h); r.head = r.head && !!b.head; }
      else rows.push({ ids: [b.id], y: b.y, end: b.y + b.h, head: !!b.head });
    });
    rows.forEach(function (r) {
      if (page && r.end - page[0].y <= most) { page.push(r); return; }
      var on = page && page.length > 1 && page[page.length - 1].head ? [page.pop()] : []; page = on.concat([r]); out.push(page);
    });
    return out.map(function (p) { return p.reduce(function (a, r) { return a.concat(r.ids); }, []); });
  }
  function pack(list, high, gap) {
    var rows = [], out = [], page = null, y = 0; gap = gap || 0;
    (list || []).forEach(function (b, i) {
      var r = rows[rows.length - 1];
      if (r && r.w + gap + b.w <= W + 2) { r.at.push(i); r.w += gap + b.w; r.h = Math.max(r.h, b.h); } else rows.push({ at: [i], w: b.w, h: b.h });
    });
    rows.forEach(function (r) { if (page && y + gap + r.h <= high) { page.push(r.at); y += gap + r.h; } else { out.push(page = [r.at]); y = r.h; } });
    return out;
  }
  // what stands over the tiles, and the element's own edge under them, taken off the box (all in the element's own pixels, at W)
  function room(el, grid, box, tall) {
    var st = grid.style, m = st.marginTop, f = st.transform, a = el.getBoundingClientRect(), y; st.marginTop = st.transform = ""; y = (grid.getBoundingClientRect().top - a.top) * W / (a.width || W); st.marginTop = m; st.transform = f;      // the page it shows now moves nothing of the measure
    return Math.max(80, box.h * (tall || 1) * W / box.w - Math.max(0, y) - (parseFloat(getComputedStyle(el).paddingBottom) || 0));
  }
  function tour(o) {
    var out = [];
    (o.tabs && o.tabs.length ? o.tabs : [""]).forEach(function (t) {
      o.show(t); var el = o.el(), grid = o.grid(), cuts = []; if (o.box && grid && grid._nt) grid._nt();      // its notices, else laid a moment later, belong to its tiles' height
      if (o.box && el && grid) {
        cut(grid, null); lay(el, o.box, { measure: o.measure }); var most = o.over == null ? room(el, grid, o.box, o.tall || TALL) : (o.tall || TALL) * o.box.h * W / o.box.w - o.over;
        if (o.least) most = Math.min(most, Math.max(o.least.room, o.least.room * o.least.k * words(grid) / LEAST)); cuts = pages(tiles(grid), most);
      }
      if (!cuts.length) { if (grid && !kids(grid).length && (o.tabs || []).length > 1) return; cuts = [null]; }      // an empty tab is no page
      cuts.forEach(function (ids, i) { out.push({ tab: t, k: i + 1, of: cuts.length, ids: ids }); });
    });
    return out.length ? out : [{ tab: (o.tabs || [""])[0], k: 1, of: 1, ids: null }];
  }
  // the smallest words on the tiles, at W, in pixels (a drawing's own are its own)
  function words(grid) {
    var low = 99; kids(grid).forEach(function (t) { Array.prototype.forEach.call(t.querySelectorAll("*"), function (n) {
      if (!n.firstChild || n.closest("svg,.wg-hr,.wg-sks") || !Array.prototype.some.call(n.childNodes, function (c) { return c.nodeType === 3 && c.nodeValue.trim(); }) || !n.getClientRects().length) return; low = Math.min(low, parseFloat(getComputedStyle(n).fontSize) || 99); }); });
    return low;
  }
  function kids(grid) { return Array.prototype.filter.call(grid.children, function (n) { return n.hasAttribute("data-wg") && n.offsetHeight > 0; }); }
  function topOf(grid, n) { return n.offsetParent === grid ? n.offsetTop : n.offsetTop - grid.offsetTop; }
  function tiles(grid) { return kids(grid).map(function (n) { return { id: n.getAttribute("data-wg"), y: topOf(grid, n), h: n.offsetHeight, head: n.classList.contains("wg-p-text") && n.offsetHeight < 120 }; }); }      // a heading: words alone, a line or two
  function cut(grid, ids, room) {
    var st = grid.style, all = kids(grid), low = Infinity, end = 0;
    ["margin-top", "margin-bottom", "width", "transform", "transform-origin", "--cut-t", "--cut-b"].forEach(function (k) { st.removeProperty(k); }); grid.toggleAttribute("data-cut", !!ids);
    all.forEach(function (n) { n.toggleAttribute("data-out", !!ids && ids.indexOf(n.getAttribute("data-wg")) < 0); });
    if (!ids) return;
    function stand() { low = Infinity; end = 0; all.forEach(function (n) { if (n.hasAttribute("data-out")) return; var y = topOf(grid, n); low = Math.min(low, y); end = Math.max(end, y + n.offsetHeight); }); return end - low; }
    if (!(stand() > 0)) return; var k = room > 0 && end - low > room ? room / (end - low) : 1, i;
    for (i = 0; i < 4 && k < 1; i++) { st.width = 100 / k + "%"; if (stand() * k <= room + 1) break; k = room / (end - low); }      // smaller, it is laid as much wider: a page fills its width as well (step S17-Fc, F261)
    var rest = grid.offsetHeight - end;
    st.setProperty("--cut-t", low + "px"); st.setProperty("--cut-b", rest + "px"); st.marginTop = -low + "px"; st.marginBottom = -rest - (1 - k) * (end - low) + "px";
    if (k < 1) { st.transformOrigin = "0 " + low + "px"; st.transform = "scale(" + k + ")"; }
  }
  P.dashfit = { W: W, TALL: TALL, PAGE: PAGE, plan: plan, lay: lay, off: off, step: step, fill: fill, pages: pages, pack: pack, tour: tour, room: room, cut: cut };
})();
