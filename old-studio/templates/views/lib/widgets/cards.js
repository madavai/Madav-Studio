/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: cards
*/
// One panel and one formatting model (plan step U3; the owner's observations 90 and 91: "consistent in slides and dashboards when the
// object is of similar nature"; rules first, observation 108). Nothing here names a screen or touches a page: values in, values out, so a
// slide's thing and a dashboard's tile ask the same rules. A look itself (its fields, cleaner, reader and writer) is the canvas's.
//
//   kind(tile)              a dashboard tile's kind, from its description: "chart", "figure" (a big figure), "table" (a table of the
//                           dashboard's figures), "text" (a heading, a text, a list, steps, a statement, a figure typed), "owntable" (a
//                           table of one's own), "lchart" (a chart linked to a table tile, plan step U3c), "picture", "link", "place" (a
//                           place kept for a chart), "shape" and "icon" (the canvas's shape or icon as a tile, plan step OL-3), "std" (a standard KPI of the
//                           page); a chart another source draws is a "chart" like any other (step AF-D, audit finding F2)
//   of(kind, o)             the cards a chosen thing's panel shows, in order, by their names, from THE ONE TABLE of every kind on every
//                           surface (plan step OL1): a chart, a big figure, a table of figures ("pivot"), a linked chart, a living
//                           block, the strip, a controller, a text, a tile of words ("words"), a picture, a table, a shape, a line,
//                           an icon, a theme's parts, a file's own things, several things ("many"), the home's band ("hero"); o { mode: "slide" | "theme" |
//                           "dash", where: the kind of page, own: the slide's own thing }; a card whose capability the core engine's
//                           table does not allow there (PORTAL.core.allowed) is left out; "options" stands for the cards a chart's
//                           own options make (the engine's `optsOf`), in their order
//   brush(k, look)          Copy the look: what is taken from a thing of kind k -> { k, f } (its whole look: its box and its words'
//                           look; never its words, the look of single words, its size or its place)
//   give(b, to)             that look as a thing of kind `to` takes it -> a look, or null (a title keeps no list; a picture and an icon
//                           no paragraph; a tile takes it all)
//   list(arr, o)            everything on a dashboard: the arrangement { items, tabs } in, the rows out, Main first then each tab in its
//                           order: [{ id, kind, name, tab, hidden, on }] (`on`: it stands on the tab shown, o.now); o.name(item) its name
//
// The eye list everywhere (plan step U15d; the owner's observation 133): one list, U3's "Everything on this …", for a dashboard as it
// reads, the home ("Arrange Home Page") and a presentation's slides. One row shape and one set of operations; none of them touches the
// value it is given.
//   rows(kind, src, o)      the rows of the list -> [{ id, name, hidden, n, kind?, tab?, on? }] (`n` its place, 1 the first, kept when
//                           hidden): kind "dash" `src` the arrangement { items, tabs } (as `list`); "home" `src` the home's tiles
//                           ({ key, on, name }, PORTAL.homeplan.tiles); "deck" `src` a presentation's slides ({ id, name, hide })
//   eye(items, ids, on)     items with those ids shown (on true) or hidden (`hide: 1`) -> a new array; nothing else changes
//   place(items, id, to, o) items with that one put at place `to` (0 the first) among the rows of its own tab (o.tabs: the dashboard's
//                           tabs; a tab never changes here) -> a new array
//   drawn(items)            the items drawn where the thing is read: hidden ones left out
//   shown(src)              the slides presented: a hidden one skipped, each keeping its number -> [{ id, n }]
PORTAL.cards = (function () {
  // A tile's look is the canvas's own look (plan step OL2; observation 287): one set of fields, one cleaner (PORTAL.canvas.fmt), one
  // reader and one writer (PORTAL.canvas.lookRead and lookWrite), one rule of colour names. The cleaner, the reader and the writer
  // that stood here since plan step U3 (`clean`, `read`, `write`, their names and limits) are deleted from the codebase.
  function copy(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  // ---- which cards, in order
  var KPI = { figure: 1, spark: 1, score: 1 }, GRID = { table: 1, pivot: 1 };
  function kind(t) {
    if (!t || typeof t !== "object") return "";
    if (t.type === "far") return "chart";                           // a chart of another source: a chart, its row the chart's (step AF-D)
    if (t.type !== "kpi") return "std";
    if (t.form === "text") return t.kind === "table" ? "owntable" : t.kind === "shape" ? "shape" : t.kind === "icon" ? "icon" : t.kind === "ctl" ? "ctl" : t.kind === "pic" ? "picture" : t.kind === "chart" ? "place" : t.kind === "lchart" ? "lchart" : t.kind === "block" ? "block" : "text";
    return KPI[t.form] ? "figure" : GRID[t.form] ? "table" : "chart";
  }
  // ---- THE ONE CARD TABLE (plan step OL1; the owner's observations 244, 247 and 249: "any capability works one way"). One row a kind
  // of thing, whatever surface it stands on: its cards in their one order. A slide and a dashboard read the same row; what differs
  // between them is only what the core engine's table allows there (PORTAL.core.allowed, by the card's row in `CARD`) and a card that
  // belongs to one kind of page (`@`: "own" a slide's own thing, "theme" a design theme's page, "free" not a part of the theme on a
  // slide, "thing" a thing of a canvas, "tile" a tile of a grid). No second table, and no list of cards in a screen.
  // The order everywhere: Steps, Look in hand, the kind's own cards, its look (Typography, Fill, Border, Effects), Size, then In words,
  // When … then, Motion, and Arrange last.
  var HEAD = ["stepsin", "lookin"], TAIL = ["words", "click", "motion", "arrange@thing"], LOOK = ["fill", "border", "fx", "size"];
  var CHART = HEAD.concat(["chart", "options", "notes", "tn", "tplay", "mtr", "shwin", "typo"], LOOK, TAIL);
  var BLOCK = ["blk", "blko-what", "blko-by", "blko-filt", "blks", "blkc", "blkl", "blkm", "blkf", "blkp", "blkn"];
  var FILE = ["lookin", "anim"];
  var SHAPE = ["dials", "shlook", "shfig", "look", "border", "lstyle", "text", "typo", "styles", "letters", "fx", "adv"], PIC = ["pic", "shwin", "size", "look", "fx", "adv"];
  var KINDS = {
    // one engine, one description: a chart, a big figure, a table of figures; a chart linked to a table; a living block
    chart: CHART, figure: CHART, pivot: CHART,
    lchart: HEAD.concat(["lchart"], LOOK, TAIL),
    block: HEAD.concat(BLOCK, ["shwin", "typo"], LOOK, TAIL),
    // a tile a page draws by its own code (the built-in pages' tiles: plan step OL-5); one another source draws is a chart (step AF-D)
    std: HEAD.concat(["chart", "typo"], LOOK),
    // the strip of steps: its steps, the colour of the step in hand, the look a step shows, the looks, its circles' type, what the
    // others do, a spotlight step, a step's own seconds and note, the view a step shows (plan step Y6), how the things of one step follow each other, Play the flow
    strip: ["steps", "stepc", "steplk", "looks", "stfont", "out", "spot", "cam", "stepp", "stepvw", "stepfx", "within", "flow", "size@thing", "arrange@thing"],
    // a controller
    ctl: HEAD.concat(["ctl", "size", "arrange"]),
    // words and a picture are ONE thing each on a slide and on a dashboard's tile (plan step OL2; the owner's observation 253): the
    // canvas's text and picture, one row each. A table of one's own is the canvas's table on both; its tile keeps cards of its own
    // (`owntable`: its title, its box) beside the table's
    text: HEAD.concat(["figs", "lvs", "styles", "typo", "para", "lists", "leads@own", "tbox", "letters", "size", "box", "fx"], TAIL),
    pic: HEAD.concat(PIC, TAIL), picplace: HEAD.concat(["pic", "size", "arrange"]), chplace: HEAD.concat(["chart", "size", "arrange"]),
    // (step TE4a of the one table engine: the cards of every table of cells, PORTAL.tcards with Tidy and Formula, then the one card of what only a table on a page has)
    // its Look first, as the owner chose; Appears, which stands on every thing of a slide since step PS1, beside When … then and Motion
    table: ["lookin", "tlook", "tnumber", "tcst", "tvalue", "tstyle", "tlines", "tcells", "ttidy", "tfc", "table", "fx", "size", "stepsin"].concat(TAIL),
    owntable: HEAD.concat(["table", "typo"], LOOK),
    place: HEAD.concat(["place"], LOOK),
    // shapes, lines and icons (a dashboard's with plan step OL-3)
    shape: HEAD.concat(SHAPE, ["words", "click", "motion", "arrange@thing", "size"]),      // a tile in a grid has no order
    line: HEAD.concat(["line", "lstyle", "size", "fx"], TAIL),
    icon: HEAD.concat(["icon", "size"], TAIL),
    // several things chosen
    many: HEAD.concat(["many", "shwin", "arrange", "size"]),
    // several tiles of a dashboard (step PC1b): lined up and one size, then the look they share
    tiles: ["arrange", "size", "typo", "fill", "border", "fx"],
    // a theme's parts and what a page brings
    head: HEAD.concat(["typo", "para", "size", "box", "fx"]), num: HEAD.concat(["num@theme", "typo", "size"]), foot: HEAD.concat(["foot@theme", "typo", "size"]), logo: HEAD.concat(["logo", "size", "arrange@free"]),
    box: HEAD.concat(["box", "size"]), main: HEAD.concat(["box", "typo", "size"]), art: HEAD.concat(["size"]),
    html: HEAD.concat(["html", "shwin", "size", "arrange"]), live: HEAD.concat(["live", "size", "arrange"]), page: HEAD.concat(["page", "size", "arrange"]),
    // a thing of a file's own slide (step S8): its file's animations first; what the canvas has a twin for keeps its ordinary cards
    fshape: FILE.concat(SHAPE, ["click", "arrange", "size"]), fpic: FILE.concat(PIC, ["click", "arrange"]), fline: FILE.concat(["line", "lstyle", "size", "fx", "click", "arrange"]),
    filepic: FILE.concat(["pic", "fx", "arrange", "size"]), fileline: FILE.concat(["line", "fx", "arrange", "size"]), fileshape: FILE.concat(["look", "border", "fx", "arrange", "size"]),
    fileart: FILE.concat(["size", "arrange"]), filewords: FILE.concat(["typo", "para", "box", "fx", "size", "arrange"]),
    // the home's band on the slide's editing screen, nothing chosen (observation 458): its ground, its two fonts (observation 464,
    // where 470's order puts Fonts), its size and places
    hero: ["hfollow", "bg", "hfaces", "hsize"],
    // a page with nothing chosen (observations 469 to 471): ONE order for a theme's cover, main and closing page (Basics, Background,
    // Words, Colours, Fonts, Text sizes, Areas and shapes, Tiles, Animation, Page file, Theme; a presentation's own cover or closing has
    // none of the theme's shared cards), and a slide of one's own
    tpage: ["follow@theme", "bg", "pwords", "colours@theme", "faces@theme", "sizes@theme", "areas", "foot@theme", "tiles@theme", "anim", "move", "end", "theme@theme"],
    slide: ["slname", "sltheme", "bg", "slide", "looks", "where"],
    // a design theme's section Downloaded file (step TH-F, observation 473): Basics, what stands on top and at the foot, the foot's words and links
    tfile: ["follow", "dfile", "dfoot"]
  };
  // a thing's height above the page and its material (plan rows AL2 and F15) follow its Effects, on every kind with a look of its own
  // (never a table's cells, a line or a thing of a file's own slide)
  ["chart", "figure", "pivot", "lchart", "block", "std", "text", "pic", "owntable", "place", "shape", "head"].forEach(function (k) { var r = KINDS[k], i = r.indexOf("fx"); if (i >= 0 && r.indexOf("depth") < 0) KINDS[k] = r.slice(0, i + 1).concat(["depth", "matl"], r.slice(i + 1)); });
  // where it leads (step PC1, point P39) stands right before what a click on it does, on every thing of a slide a click may act on; a text's has its own place
  ["chart", "figure", "pivot", "lchart", "block", "pic", "table", "shape", "line", "icon"].forEach(function (k) { var r = KINDS[k], i = r.indexOf("click"); if (i >= 0 && r.indexOf("leads@own") < 0) KINDS[k] = r.slice(0, i).concat(["leads@own"], r.slice(i)); });
  // a card that is a capability with a switch: its row of the core engine's table (templates/register.json, `core`)
  var CARD = { notes: "notes", tn: "tn", tplay: "tplay", depth: "depth", matl: "matter", lvs: "lvs", figs: "figin", stepsin: "steps", lookin: "look", steplk: "look", looks: "look", spot: "spot", cam: "camera", stepvw: "stepvw", words: "words", click: "when", motion: "motion", shwin: "shwin", tfc: "fcard" };
  function fits(cond, o) {
    var dash = o.mode === "dash", slide = o.mode === "slide";
    return cond === "own" ? (slide || dash) && !!o.own : cond === "theme" ? !slide && !dash : cond === "free" ? !slide || !!o.own : cond === "thing" ? !dash : cond === "tile" ? dash : true;
  }
  // of(kind, o): o { mode: "slide" | "theme" | "dash", where: the kind of page ("slide", "theme", "end", "dash"; none: by the mode),
  // own: a slide's own thing, allowed(row, where): the core engine's answer (none given: PORTAL.core.allowed, and everything where
  // the core engine is not there) }
  function of(k, o) {
    o = o || {}; var row = KINDS[k]; if (!row) return [];
    var where = o.where || (o.mode === "dash" ? "dash" : o.mode === "slide" ? "slide" : "theme"), core = typeof PORTAL !== "undefined" && PORTAL.core;
    var ok = typeof o.allowed === "function" ? o.allowed : core && core.allowed && core.tab ? function (r, w) { return core.allowed(r, w); } : function () { return true; };
    return row.map(function (c) { return c.split("@"); }).filter(function (c) { return (!c[1] || fits(c[1], o)) && (!CARD[c[0]] || ok(CARD[c[0]], where)); }).map(function (c) { return c[0]; });
  }
  function kinds() { return Object.keys(KINDS); }
  // a tile's row of the core engine's table, by its kind (a chart, a text, a table, a living block): what Admin Control switches
  var ROW = { chart: "chart", figure: "chart", table: "table", std: "chart", lchart: "chart", place: "chart", owntable: "table", text: "text", picture: "pic", block: "blk", shape: "shape", icon: "icon", ctl: "ctl" };
  function row(k) { return ROW[k] || ""; }
  // ---- Copy the look
  var DROP = { title: ["list"], subtitle: ["list"], pic: ["list", "an", "lh", "sb", "sa", "ind", "dir", "fit"], icon: ["list", "an", "lh", "sb", "sa", "ind", "dir", "fit"] };
  function brush(k, look) { return { k: String(k || ""), f: look && typeof look === "object" && Object.keys(look).length ? copy(look) : null }; }
  function give(b, to) {
    var f = (b && copy(b.f)) || {};
    (DROP[to] || []).forEach(function (k) { delete f[k]; });
    return Object.keys(f).length ? f : null;
  }
  // ---- everything on a dashboard
  function list(arr, o) {
    arr = arr || {}; o = o || {};
    var items = (arr.items || []).filter(function (it) { return it && it.id; }), ns = [], seen = {};
    (Array.isArray(arr.tabs) ? arr.tabs : []).forEach(function (t) { if (typeof t === "string" && t && !seen[t]) { seen[t] = 1; ns.push(t); } });
    items.forEach(function (it) { var t = it.tab ? String(it.tab) : ""; if (t && !seen[t]) { seen[t] = 1; ns.push(t); } });
    var now = ns.indexOf(o.now) >= 0 ? o.now : items.some(function (it) { return !it.tab || !seen[it.tab]; }) || !ns.length ? "" : ns[0], out = [];
    [""].concat(ns).forEach(function (t) {
      items.forEach(function (it) {
        var mine = it.tab && seen[it.tab] ? String(it.tab) : ""; if (mine !== t) return;
        out.push({ id: String(it.id), kind: kind(it), name: String(typeof o.name === "function" ? o.name(it) || "" : it.title || it.name || it.id), tab: t, hidden: !!it.hide, on: t === now });
      });
    });
    return out;
  }
  // ---- the eye list everywhere (plan step U15d): one row shape for a dashboard, the home and a presentation
  function rows(k, src, o) {
    var out;
    if (k === "dash") out = list(src, o);
    else if (k === "home") out = (Array.isArray(src) ? src : []).filter(function (t) { return t && t.key; }).map(function (t) { return { id: String(t.key), name: String(t.name || t.key), hidden: t.on === false }; });
    else if (k === "deck") out = (Array.isArray(src) ? src : []).filter(function (t) { return t && t.id; }).map(function (t) { return { id: String(t.id), name: String(t.name || t.id), hidden: !!t.hide }; });
    else out = [];
    out.forEach(function (r, i) { r.n = i + 1; });
    return out;
  }
  function eye(items, ids, on) {
    ids = (Array.isArray(ids) ? ids : [ids]).map(String);
    return (Array.isArray(items) ? items : []).map(function (it) {
      if (!it || ids.indexOf(String(it.id)) < 0) return it;
      var d = copy(it); if (on) delete d.hide; else d.hide = 1; return d;
    });
  }
  function placeAt(items, id, to, o) {
    var arr = (Array.isArray(items) ? items : []).slice(), i = -1, tab = {}; id = String(id);
    arr.forEach(function (it, j) { if (it && String(it.id) === id) i = j; }); if (i < 0) return arr;
    if (o && Array.isArray(o.tabs)) list({ items: arr, tabs: o.tabs }).forEach(function (r) { tab[r.id] = r.tab; });      // the tab each stands on, by the list's own rule
    var t = tab[id] || "", mates = []; arr.forEach(function (it, j) { if (it && it.id && (tab[String(it.id)] || "") === t) mates.push(j); });
    var k = mates.indexOf(i), j = Math.max(0, Math.min(mates.length - 1, Math.round(+to || 0))); if (j === k) return arr;
    var order = mates.map(function (x) { return arr[x]; }), me = order.splice(k, 1)[0]; order.splice(j, 0, me);
    mates.forEach(function (x, n) { arr[x] = order[n]; });      // only the places of its own tab's items change hands
    return arr;
  }
  // the one icon of the list in the three places: layers with an eye (24 by 24 path data, drawn by each place's own icon helper)
  var ICON = ["M9 3l7 4-7 4-7-4z", "M2 11l7 4 2.5-1.4", "M2 15l7 4 1.5-.9", "M13 18s1.8-3.5 4.5-3.5S22 18 22 18s-1.8 3.5-4.5 3.5S13 18 13 18z", "M17.5 19.2a1.2 1.2 0 1 0 0-2.4a1.2 1.2 0 0 0 0 2.4z"];
  function drawn(items) { return (Array.isArray(items) ? items : []).filter(function (it) { return it && !it.hide; }); }
  function shown(src) { return rows("deck", src).filter(function (r) { return !r.hidden; }).map(function (r) { return { id: r.id, n: r.n }; }); }
  return { kind: kind, of: of, kinds: kinds, row: row, CARD: CARD, brush: brush, give: give, list: list,
    rows: rows, eye: eye, place: placeAt, drawn: drawn, shown: shown, ICON: ICON };
})();
