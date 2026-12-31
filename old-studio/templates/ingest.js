// Reading a chargeback export in the page itself: the same rules as engine/ingest/table.py and chargeback.py, so that a
// file the reader uploads gives exactly what `python3 -m engine ingest chargeback <file>` gives (the browser check
// reads the sample source and the untidy files of tests/messy.py both ways and compares). The file need not be tidy:
// other names for the columns, spreadsheet, any delimiter, European numbers, months written any way. Nothing leaves the device: the file is read here and the result is kept in
// this browser (IndexedDB), per copy of the page. KEEP THE TWO IN STEP: a rule changed in the Python adapter is
// changed here too, and the other way round.
//
//   PORTAL.ingest.read(name, bytes)     -> a promise of { data (data/chargeback.json), notes (how the file was read) }
//   PORTAL.ingest.front(cb)             -> the parts of the front page's data that come from it
//   PORTAL.ingest.kept() / keep(record) / forget()   the reader's own upload, kept in this browser
(function () {
  // The readers that turn any file into plain values stand in packages/ground-reading (its made script comes right before this one, in the same script of the page, so the reader that works
  // beside the page has them too). What they ask of the page's other scripts is asked each time a rule runs: `sources.js` comes later, and beside the page there is neither it nor `names.js`
  var READS = PORTAL.cutIngestFilePlainValues.fileReader({
    words: function () { return PORTAL.words; },
    currency: function () { return PORTAL.currency; },
    year: function () { return new Date().getFullYear(); },
    headAt: function () { return PORTAL.sources && PORTAL.sources.headAt; },
    sources: function () { var S = PORTAL.sources; return S ? { figWords: S.figWords, headAt: S.headAt, labelled: S.labelled } : null; },
    names: function () { var N = PORTAL.names; return N ? { show: N.show, look: N.look, one: N.one, kept: N.kept, sign: N.sign, fig: N.fig } : null; },
    tell: tell, pgBare: pgBare, pgFile: pgFile, pgOthers: pgOthers, pgKept: pgKept, figForm: figForm
  });
  var MATCH = READS.MATCH;      // what a reading of a named file was told of its columns (`told`), and the header row it stood on (`seen`)
  var entire = READS.entire, round = READS.round, clean = READS.clean, RULED = READS.RULED, forgetCells = READS.forgetCells, isNum = READS.isNum, text = READS.text,
    delimiter = READS.delimiter, NS = READS.NS, PLAIN = READS.PLAIN, formatKind = READS.formatKind, formatOf = READS.formatOf, figureKind = READS.figureKind, formats = READS.formats,
    bookForms = READS.bookForms, formatted = READS.formatted, strings = READS.strings, sheet = READS.sheet, worn = READS.worn, sheetNames = READS.sheetNames, beside = READS.beside,
    listed = READS.listed, Unreadable = READS.Unreadable, NOT_BOOK = READS.NOT_BOOK, isRecord = READS.isRecord, starts = READS.starts, OLD = READS.OLD, OTHER = READS.OTHER,
    openDoc = READS.openDoc, readFile = READS.readFile, squeeze = READS.squeeze, TW = READS.TW, findHeader = READS.findHeader, european = READS.european, currencyOf = READS.currencyOf,
    codeOf = READS.codeOf, number = READS.number, unitAt = READS.unitAt, unitFor = READS.unitFor, unitsOf = READS.unitsOf, bareOf = READS.bareOf, figure = READS.figure, pad = READS.pad,
    dayFirst = READS.dayFirst, month = READS.month, dayOf = READS.dayOf, slot = READS.slot, ownSlot = READS.ownSlot, signIn = READS.signIn, coinIn = READS.coinIn, bare1 = READS.bare1,
    coinsOf = READS.coinsOf, coinWord = READS.coinWord, coinSaid = READS.coinSaid, unitIn = READS.unitIn, decs = READS.decs, ownFig = READS.ownFig, ownDays = READS.ownDays,
    kept0 = READS.kept0, faces = READS.faces, pgUnder = READS.pgUnder, pgOver = READS.pgOver, pgNamed = READS.pgNamed, bookOf = READS.bookOf, plainIn = READS.plainIn,
    faceWays = READS.faceWays, faceSet = READS.faceSet, pgCalled = READS.pgCalled, faceKept = READS.faceKept, shown0 = READS.shown0, pgStood = READS.pgStood, byFile = READS.byFile,
    tablesKnown = READS.tablesKnown, tablesNow = READS.tablesNow, pgBides = READS.pgBides, readOnce = READS.readOnce, leftOut = READS.leftOut, toldIn = READS.toldIn, named0 = READS.named0,
    flag = READS.flag, blank = READS.blank, stem = READS.stem, A_KINDS = READS.A_KINDS, totalWord = READS.totalWord, rowsOut = READS.rowsOut, saysNames = READS.saysNames,
    colKind = READS.colKind, mayDate = READS.mayDate, rated = READS.rated, kindOf = READS.kindOf, namesAt = READS.namesAt, twoHeads = READS.twoHeads, linesOf = READS.linesOf,
    sameLine = READS.sameLine, kindOfForm = READS.kindOfForm, keptIn = READS.keptIn, isoOf = READS.isoOf, sheetOnly = READS.sheetOnly, anyRead = READS.anyRead, has = READS.has,
    pgLow = READS.pgLow, I_MON3 = READS.I_MON3;
  // ---- a column of figures averaged by an act on its form (step R-Total-2, decision 10235): made a per cent as a whole, it is averaged as long as that stands. The record holds the act alone, by the column's key, in its
  // look: `per` { key: 1 the act stands, 2 its kind among `kinds` was written down by Add and chosen by nobody, 3 both }. `avg` is what every reader of the record asks: what the reader or a person says, and these beside it.
  //   pgBare(d)    the record as it is without the act: every reading (a Save, a newer file, rows added) is made on this one, so the act is in no choice, no `kinds` and no `waits`, and nothing of it is left once it is taken off
  //   pgNoted(d)   the act laid on again, on the record itself, once it is read; it yields to a kind a person chose for the heading its column comes back under, and to a column averaged by itself
  function pgPer(d) { var p = d && d.look && d.look.per; return p && typeof p === "object" ? p : {}; }
  function pgBare(d) {
    var p = pgPer(d), av = (d && d.avg) || [], l = av.filter(function (k) { return !(has(p, k) && p[k] & 1); }), o; if (l.length === av.length) return d;
    o = Object.assign({}, d); if (l.length) o.avg = l; else delete o.avg; return o;
  }
  function pgNoted(d) { var p = pgPer(d), av = d.avg || [], is = function (k) { return has(p, k) && p[k] & 1; }, on = function (k) { return is(k) && av.indexOf(k) < 0 && !(has(d.kinds || {}, d.labels[k]) && !(p[k] & 2)); }, P1;
    if (d.sums.some(function (k) { return is(k) && !on(k); })) { P1 = Object.assign({}, p); d.sums.forEach(function (k) { if (is(k) && !on(k)) { if (p[k] & 2) P1[k] = 2; else delete P1[k]; } }); d.look = Object.assign({}, d.look, { per: P1 }); if (!Object.keys(P1).length) delete d.look.per; if (!Object.keys(d.look).length) delete d.look; }
    if (d.sums.some(on)) d.avg = d.sums.filter(function (k) { return on(k) || av.indexOf(k) >= 0; }); return d; }
  // ================================================================ the chargeback export (engine/ingest/chargeback.py)
  var FIELDS = [
    ["period", "the month", ["month", "year month", "month year", "posting period", "fiscal period", "calendar month", "date", "posting date"]],
    ["year", "the year", ["fiscal year", "calendar year", "yr"]],
    ["amount_base", "the amount", ["cb in eur", "cb eur", "chargeback in eur", "chargeback eur", "cb amount", "amount", "amount eur", "amount base eur", "base amount", "amount in base currency", "cost", "total cost", "total amount", "chargeback amount", "charge", "value"]],
    ["total_hours", "the hours", ["hours", "hrs", "hours worked", "effort", "effort hours"]],
    ["chargeback", "whether the line is charged back", ["is chargeback", "chargeable", "billable"]],
    ["resource_ref_pid", "the person's ID", ["resource id", "person id", "employee id", "emp id", "sesa", "sesa id", "pid", "{personId}"]],
    ["resource_pid", "the person's name", ["resource", "resource name", "person", "person name", "employee", "employee name", "name"]],
    ["competence_center", "the {coe}", ["competence centre", "coe", "coe bp", "center of excellence", "centre of excellence", "{coe}"]],
    ["resource_type", "internal or external (the resource)", ["e type", "type"]],
    ["employee_type", "internal or external (the employee)", ["employment type"]],
    ["location", "the location", ["site", "city", "office"]],
    ["country", "the country", []],
    ["management_scope_3", "the function", ["managerial scope 3", "management scope", "managerial scope", "scope 3", "function", "business function"]],
    ["project_name", "the project", ["project", "project title"]],
    ["work_id", "the project's ID", ["work id", "project id", "eole id", "wbs", "wbs element", "{workId}", "{projectId}"]],
    ["work_type", "the type of work", ["type of work", "activity type"]],
    ["charged_cost_center", "the cost centre", ["fpc/costcenter", "fpc cost center", "fpc cost centre", "charged cost centre", "cost center", "cost centre", "charged cc"]],      // "FPC/CostCenter" is who is charged; "Cost Center" is where the person belongs
    ["vendor", "the vendor", ["vendor name", "supplier", "supplier name", "partner"]],
    ["resource_manager_pid", "the manager", ["resource manager", "manager", "manager name", "line manager"]],
    ["finance_controller_pid", "the finance controller", ["finance controller", "business finance controller", "controller", "finance controller name", "fc"]]
  ];
  var NEED = ["period", "amount_base"], OPTIONAL = ["year", "work_type", "work_id"];
  var TEXTS = ["resource_ref_pid", "resource_pid", "competence_center", "resource_type", "employee_type", "location", "country",
    "management_scope_3", "project_name", "work_id", "work_type", "charged_cost_center", "vendor", "resource_manager_pid", "finance_controller_pid"];
  function load(name, kind, tables, doc) {                           // -> [meta, rows, notes]
    var h = findHeader(tables, FIELDS, NEED), col = h[2], header = h[3], body = tables[h[0]].slice(h[1] + 1);
    function get(r, f) { return f in col && col[f] < r.length && r[col[f]] !== undefined ? r[col[f]] : null; }
    var figures = [], periods = [];
    body.forEach(function (r) { figures.push(get(r, "amount_base"), get(r, "total_hours")); periods.push(get(r, "period")); });
    var eu = european(figures), dayfirst = dayFirst(periods), rows = [], skipped = 0, noAmount = 0;
    body.forEach(function (r) {
      if (r.every(function (c) { return c == null || (typeof c === "string" && clean(c) === ""); })) return;
      var period = month(get(r, "period"), get(r, "year"), dayfirst);
      if (!period) { skipped++; return; }                            // a total line, a note under the table: no month, no line
      var o = { period: period };
      TEXTS.forEach(function (f) { o[f] = text(get(r, f)); });
      ["resource_type", "employee_type"].forEach(function (f) { if (o[f] && /^(internal|external)$/.test(o[f].toLowerCase())) o[f] = o[f].charAt(0).toUpperCase() + o[f].slice(1).toLowerCase(); });
      if (!("resource_type" in col)) o.resource_type = o.employee_type;      // an export with one type column only: it serves for both
      o.amount_base = number(get(r, "amount_base"), eu); o.total_hours = number(get(r, "total_hours"), eu); o.chargeback = flag(get(r, "chargeback"));
      if (o.amount_base === null) noAmount++;
      rows.push(o);
    });
    if (!rows.length) throw Unreadable("This file has no lines with a month that could be read.");
    var used = {}, k; for (k in col) used[col[k]] = true;
    var months = rows.map(function (r) { return r.period; }).sort(), nn = function (v) { return v === undefined ? null : v; };
    var meta = { view: nn(doc.view), generated: nn(doc.generated), range: nn(doc.range), currency: nn(doc.currency), org: isRecord(doc.brand) ? nn(doc.brand.title) : null };
    if (kind !== "page" && kind !== "json") meta.generated = "";
    if (!meta.currency && "amount_base" in col) meta.currency = currencyOf(header[col.amount_base]);     // "CB in EUR", "Amount (USD)": the amount's own name says it
    meta.view = meta.view || name.replace(/\.[^.]+$/, "");
    meta.range = meta.range || months[0] + " to " + months[months.length - 1];
    return [meta, rows, {
      kind: kind, headerRow: h[1] + 1,
      columns: FIELDS.filter(function (f) { return f[0] in col; }).map(function (f) { return [f[0], clean(header[col[f[0]]])]; }),
      missing: FIELDS.filter(function (f) { return !(f[0] in col) && OPTIONAL.indexOf(f[0]) < 0; }).map(function (f) { return f[0]; }),
      ignored: header.map(function (c, i) { return !used[i] && typeof c === "string" && clean(c) !== "" ? clean(c) : null; }).filter(function (c) { return c !== null; }),
      skipped: skipped, noAmount: noAmount, dates: dayfirst === null ? null : dayfirst ? "day first" : "month first", decimalComma: eu
    }];
  }
  function place(loc, country) {
    var parts = country ? country.split("-") : [], c = country ? parts[parts.length - 1] : "";
    if (!loc) return c || "Location not given";
    var city = loc.indexOf("_") >= 0 ? loc.slice(loc.indexOf("_") + 1) : loc;
    return c && c !== city ? city + ", " + c : city;
  }
  var WORK_RULES = [                                                 // first match wins; anything else is a project
    ["Travel expenses", /travel/],
    ["Change request", /(^|[\s_-])chr($|[\s_-])|change request/],
    ["Run", /(^|[\s_-])run($|[\s_-])|ticketing|monitoring|support|maintenance|licen[sc]e/]
  ];
  function workType(given, project) {
    given = String(given || "").trim();
    if (given) return [given, false];
    var name = String(project || "").toLowerCase(), i;
    for (i = 0; i < WORK_RULES.length; i++) if (WORK_RULES[i][1].test(name)) return [WORK_RULES[i][0], true];
    return ["Project", true];
  }
  function vendorName(v) {
    if (!v || !/[A-Za-z]/.test(v)) return null;
    v = v.replace(/\s+/g, " ").trim();
    v = v.replace(/\b(pvt\.?|private|ltd\.?|limited|inc\.?|llc|corp\.?|\(india\))\b/gi, "");
    v = v.replace(/[.,]+/g, " ").replace(/\b(llp|india)\b/gi, "");
    v = v.replace(/\(\s*\)/g, "");
    return v.replace(/\s+/g, " ").trim().split(" ").map(function (w) {
      var upper = w !== w.toLowerCase() && w === w.toUpperCase();    // has letters, and all of them capitals
      return upper && w.length <= 4 ? w : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();      // short all-caps words are acronyms
    }).join(" ");
  }
  function last(text, sep) { var p = String(text || "").split(sep); return p[p.length - 1]; }
  function build(meta, rows) {
    var KEYS = ["coe", "type", "place", "project", "fn", "cc", "vendor", "person", "manager", "work", "country", "fc", "wid"], dims = {}, index = {}, personIds = [];
    KEYS.forEach(function (k) { dims[k] = []; index[k] = new Map(); });
    function ix(dim, value) {
      value = value || "Unassigned";
      if (!index[dim].has(value)) { index[dim].set(value, dims[dim].length); dims[dim].push(value); }
      return index[dim].get(value);
    }
    function person(r) {                                             // one entry per person, keyed by ID so two people with one name stay apart
      var pid = r.resource_ref_pid, name = r.resource_pid, key = pid || name || "No person (lump charge)";
      if (!index.person.has(key)) { index.person.set(key, dims.person.length); dims.person.push(name || key); personIds.push(pid || ""); }
      return index.person.get(key);
    }
    var groups = new Map(), monthPeople = {}, monthPlace = {}, everyone = new Set(), vendors = new Map(), costCenters = new Map(), guessed = false, given = false;
    rows.forEach(function (r) {
      if (!r.chargeback) return;
      var typ = r.resource_type || "Other"; if (typ !== "Internal" && typ !== "External") typ = "Other";
      var wt = workType(r.work_type, r.project_name), pl = place(r.location, r.country);
      var key = [r.period, ix("coe", r.competence_center), ix("type", typ), ix("place", pl), ix("project", r.project_name),
        ix("fn", last(r.management_scope_3, " - ").trim() || null), ix("cc", r.charged_cost_center),
        ix("vendor", typ === "External" ? (vendorName(r.vendor) || "Vendor not named") : "Not external"),
        person(r), ix("manager", r.resource_manager_pid || "No manager given"), ix("work", wt[0]),
        ix("country", last(r.country, "-").trim() || "Country not given"), ix("fc", r.finance_controller_pid || "No finance controller given"), ix("wid", r.work_id || "No project ID given")];
      guessed = guessed || wt[1]; given = given || !wt[1];
      var id = key.join("\u0001"), g = groups.get(id); if (!g) { g = { key: key, amount: 0, hours: 0 }; groups.set(id, g); }
      g.amount += r.amount_base || 0; g.hours += r.total_hours || 0;
      var pid = r.resource_ref_pid;
      if (pid) {
        var et = r.employee_type, mp = monthPeople[r.period] || (monthPeople[r.period] = { Internal: new Set(), External: new Set() });
        if (et === "Internal" || et === "External") mp[et].add(pid);
        everyone.add(pid);
        var ml = monthPlace[r.period] || (monthPlace[r.period] = new Map()); if (!ml.has(pl)) ml.set(pl, new Set()); ml.get(pl).add(pid);
      }
      if (typ === "External") { var vn = vendorName(r.vendor); if (vn) vendors.set(vn, (vendors.get(vn) || 0) + (r.amount_base || 0)); }
      if (r.charged_cost_center) costCenters.set(r.charged_cost_center, (costCenters.get(r.charged_cost_center) || 0) + (r.amount_base || 0));
    });
    var list = Array.from(groups.values()).sort(function (a, b) {
      if (a.key[0] !== b.key[0]) return a.key[0] < b.key[0] ? -1 : 1;
      for (var i = 1; i < a.key.length; i++) if (a.key[i] !== b.key[i]) return a.key[i] - b.key[i];
      return 0;
    });
    var months = list.map(function (g) { return g.key[0]; }).filter(function (v, i, a) { return i === 0 || a[i - 1] !== v; });
    var headcount = {}; months.forEach(function (m) { var p = monthPeople[m] || { Internal: new Set(), External: new Set() }; headcount[m] = [p.Internal.size, p.External.size]; });
    function ranked(map) { return Array.from(map.entries()).sort(function (a, b) { return b[1] - a[1]; }); }      // largest first; equal ones keep their order
    var lastPlaces = months.length && monthPlace[months[months.length - 1]] ? Array.from(monthPlace[months[months.length - 1]].entries()).map(function (e) { return [e[0], e[1].size]; }).sort(function (a, b) { return b[1] - a[1]; }) : [];
    return {
      source: { kind: "file", name: meta.view || "Chargeback export", org: meta.org === undefined ? null : meta.org, generated: meta.generated === undefined ? null : meta.generated,
        range: meta.range === undefined ? null : meta.range, currency: meta.currency || null, rowsRead: rows.length },      // only what the file says; none: the company's
      months: months, dims: dims, personIds: personIds,
      cols: ["month", "coe", "type", "place", "project", "fn", "cc", "vendor", "person", "manager", "work", "country", "fc", "wid", "amount", "hours"],
      workFromNames: guessed && !given,
      rows: list.map(function (g) { return g.key.concat([round(g.amount, 2), round(g.hours, 1)]); }),
      headcount: headcount, peopleTotal: everyone.size, peopleByPlace: lastPlaces,
      vendors: ranked(vendors).slice(0, 12).map(function (e) { return [e[0], round(e[1], 2)]; }),
      costCenters: ranked(costCenters).map(function (e) { return [e[0], round(e[1], 2)]; })
    };
  }
  // The front page's figures that come from the chargeback data (engine/build/frontpage.py).
  // With `match` (a line passes or not) and `months` (the months that count), the same figures for those lines only: what
  // the front page shows for a page whose filters the reader saved. What the data file counted beforehand (people per month,
  // vendors, cost centres) is then counted again from the lines.
  function front(cb, match, months) {
    var col = {}; cb.cols.forEach(function (n, i) { col[n] = i; });
    var rows = match ? cb.rows.filter(match) : cb.rows, ms = months && months.length ? months : cb.months;
    function total(by) {
      var out = new Map();
      rows.forEach(function (r) { var k = by(r); out.set(k, PORTAL.exact.add(out.get(k), r[col.amount])); });      // exactly (plan step PF9), as engine/exact.py
      return Array.from(out.entries()).sort(function (a, b) { return b[1] - a[1]; });
    }
    function whole(list) { return list.map(function (e) { return [e[0], PORTAL.exact.whole(e[1])]; }); }      // whole units as the page writes them (PF9)
    var monthly = new Map(total(function (r) { return r[col.month]; })), sum = 0;
    monthly.forEach(function (v) { sum = PORTAL.exact.add(sum, v); });
    var head = cb.headcount, all = cb.peopleTotal, places = cb.peopleByPlace, nv = cb.vendors.length, ncc = cb.costCenters.length, np = cb.dims.project.length;
    if (match) {
      var mp = {}, every = new Set(), pl = new Map(), vs = new Set(), ccs = new Set(), ps = new Set(), lastM = ms[ms.length - 1];
      rows.forEach(function (r) {
        var m = r[col.month], t = cb.dims.type[r[col.type]], pid = cb.personIds[r[col.person]], v = cb.dims.vendor[r[col.vendor]];
        ps.add(r[col.project]); ccs.add(r[col.cc]);
        if (t === "External" && v !== "Vendor not named" && v !== "Not external") vs.add(v);
        if (!pid) return;
        var q = mp[m] || (mp[m] = { Internal: new Set(), External: new Set() }); if (q[t]) q[t].add(pid);
        every.add(pid);
        if (m === lastM) { var k = cb.dims.place[r[col.place]]; if (!pl.has(k)) pl.set(k, new Set()); pl.get(k).add(pid); }
      });
      head = {}; ms.forEach(function (m) { var q = mp[m]; head[m] = q ? [q.Internal.size, q.External.size] : [0, 0]; });
      all = every.size; nv = vs.size; ncc = ccs.size; np = ps.size;
      places = Array.from(pl.entries()).map(function (e) { return [e[0], e[1].size]; }).sort(function (a, b) { return b[1] - a[1]; });
    }
    return {
      source: cb.source,
      chargeback: { months: ms, monthly: ms.map(function (m) { return PORTAL.exact.whole(monthly.get(m) || 0); }), total: PORTAL.exact.whole(sum),
        byType: whole(total(function (r) { return cb.dims.type[r[col.type]]; })), byCoe: whole(total(function (r) { return cb.dims.coe[r[col.coe]]; })),
        byFunction: whole(total(function (r) { return cb.dims.fn[r[col.fn]]; })), costCenters: ncc, vendors: nv },
      projects: { count: np, top: whole(total(function (r) { return cb.dims.project[r[col.project]]; }).slice(0, 10)) },
      people: { months: ms, headcount: ms.map(function (m) { return head[m]; }), total: all, byPlace: places }
    };
  }
  // ================================================================ the other files a reader can upload
  // The people roster, the project plan and the list of CHRs, read with the same table reader and the same rules as their
  // Python adapters (engine/ingest/resources.py, projectplan.py, chr.py), function by function. KEEP IN STEP: a rule
  // changed there is changed here too; tests/messy.py gives both readers the same files and the browser check compares.
  var P_DAY_YMD = /^([0-9]{4})[-/.]([0-9]{1,2})[-/.]([0-9]{1,2})/, P_DAY_DMY = /^([0-9]{1,2})[-/.]([0-9]{1,2})[-/.]([0-9]{4}|[0-9]{2})/;
  function iso(y, m, d) {                                            // a real day as "YYYY-MM-DD", or "" when there is no such day
    if (!(y >= 1 && y <= 9999 && m >= 1 && m <= 12 && d >= 1)) return "";
    var t = new Date(Date.UTC(2000, m - 1, d)); t.setUTCFullYear(y);
    return t.getUTCMonth() === m - 1 && t.getUTCDate() === d ? pad(y, 4) + "-" + pad(m, 2) + "-" + pad(d, 2) : "";
  }
  function day(v, dayfirst) {                                        // a cell as "YYYY-MM-DD", or "" when it holds no date
    if (v == null || v === true || v === false) return "";
    if (isNum(v)) {
      if (!(v >= 1 && v < 80000)) return "";
      var t = new Date(Date.UTC(1899, 11, 30) + Math.trunc(v) * 86400000);
      return pad(t.getUTCFullYear(), 4) + "-" + pad(t.getUTCMonth() + 1, 2) + "-" + pad(t.getUTCDate(), 2);
    }
    var s = clean(String(v)), m = P_DAY_YMD.exec(s);
    if (m) return iso(+m[1], +m[2], +m[3]);
    m = P_DAY_DMY.exec(s);
    if (m) { var y = +m[3], a = +m[1], b = +m[2]; return dayfirst !== false ? iso(y < 100 ? y + 2000 : y, b, a) : iso(y < 100 ? y + 2000 : y, a, b); }
    return "";
  }
  function getter(col) { return function (r, f) { return f in col && col[f] < r.length && r[col[f]] !== undefined ? r[col[f]] : null; }; }
  function columnsOf(fields, col, header) { return fields.filter(function (f) { return f[0] in col; }).map(function (f) { return [f[0], clean(header[col[f[0]]])]; }); }
  function missingOf(fields, col) { return fields.filter(function (f) { return !(f[0] in col); }).map(function (f) { return f[0]; }); }
  function indexer(keys) {
    var dims = {}, index = {}; keys.forEach(function (k) { dims[k] = []; index[k] = new Map(); });
    return { dims: dims, ix: function (dim, value) { if (!index[dim].has(value)) { index[dim].set(value, dims[dim].length); dims[dim].push(value); } return index[dim].get(value); } };
  }
  function cmp(a, b) { for (var i = 0; i < a.length; i++) { if (a[i] < b[i]) return -1; if (a[i] > b[i]) return 1; } return 0; }

  // ---- the people roster (engine/ingest/resources.py)
  function colsOf(d) { var c = {}; d.cols.forEach(function (n, i) { c[n] = i; }); return c; }
  function dimOf(d, c, r, k, none) { var v = c[k] === undefined || !d.dims || !d.dims[k] ? undefined : d.dims[k][r[c[k]]]; return v === undefined || v === null || v === "" ? none : v; }
  var T_FIELDS = [
    ["sesa", "the person's ID", ["sesa id", "sesaid", "id", "employee id", "resource id", "person id", "{personId}"]],
    ["consultant", "the person's name", ["name", "resource name", "employee", "employee name", "resource", "person"]],
    ["coe", "the {coe}", ["competence center", "competence centre", "coe bp", "center of excellence", "{coe}"]],
    ["expertise", "the expertise", ["skill", "skills", "technology", "competency"]],
    ["type", "the resource type", ["resource type", "employee type", "e type", "contract", "contract type"]],
    ["status", "the status", ["state", "active"]],
    ["country", "the country", ["location country"]],
    ["manager", "the manager", ["resource manager", "line manager", "manager name"]],
    ["leader", "the leader", ["coe leader", "lead", "head"]],
    ["joined", "the join date", ["join date", "joining date", "date joined", "hire date", "start date", "joined se"]],
    ["left", "the leave date", ["left se", "leave date", "exit date", "end date", "left on", "date left"]],
    ["work", "the work type", ["work type", "type of work", "allocation", "project allocation"]]
  ];
  var T_TEXTS = ["coe", "expertise", "type", "country", "manager", "leader", "work"], T_GONE = ["inactive", "left", "no", "exit", "exited", "terminated", "resigned", "closed", "false", "0"];
  function teamPack(name, list) {                                    // the people, one each -> the data file
    list = list.slice().sort(function (a, b) { return cmp([a.consultant.toLowerCase(), a.sesa], [b.consultant.toLowerCase(), b.sesa]); });
    var X = indexer(T_TEXTS), all = [];
    list.forEach(function (p) { if (p.joined) all.push(p.joined); if (p.left) all.push(p.left); });
    var rows = list.map(function (p) { return [p.sesa, p.consultant].concat(T_TEXTS.map(function (k) { return X.ix(k, p[k]); }), [p.status === "Active" ? 1 : 0, p.joined, p.left]); });
    return { source: { kind: "file", name: stem(name), file: name, people: rows.length }, title: "Resources", asOf: all.length ? all.slice().sort()[all.length - 1] : "", dims: X.dims,
        cols: ["sesa", "name"].concat(T_TEXTS, ["active", "joined", "left"]), rows: rows };
  }
  function teamUnpack(d) {
    var c = colsOf(d);
    return d.rows.map(function (r) {
      var o = { sesa: String(r[c.sesa]), consultant: r[c.name] || String(r[c.sesa]), status: r[c.active] ? "Active" : "Inactive", joined: r[c.joined] || "", left: r[c.left] || "" };
      T_TEXTS.forEach(function (k) { o[k] = dimOf(d, c, r, k, "Not assigned"); });
      return o;
    });
  }
  function teamRead(name, kind, tables) {
    var h = findHeader(tables, T_FIELDS, ["sesa"]), col = h[2], header = h[3], body = tables[h[0]].slice(h[1] + 1), get = getter(col), dates = [];
    body.forEach(function (r) { dates.push(get(r, "joined"), get(r, "left")); });
    var dayfirst = dayFirst(dates), people = new Map(), skipped = 0, twice = 0;
    body.forEach(function (r) {
      if (blank(r)) return;
      var sesa = text(get(r, "sesa"));
      if (!sesa) { skipped++; return; }
      var o = { sesa: sesa, consultant: text(get(r, "consultant")) || sesa };
      T_TEXTS.forEach(function (f) { var t = text(get(r, f)); o[f] = !t || t.toLowerCase() === "(none)" || t.toLowerCase() === "none" ? "Not assigned" : t; });
      o.status = T_GONE.indexOf((text(get(r, "status")) || "").toLowerCase()) >= 0 ? "Inactive" : "Active";
      o.joined = day(get(r, "joined"), dayfirst); o.left = day(get(r, "left"), dayfirst);
      if (people.has(sesa)) {
        twice++; var was = people.get(sesa);
        if (cmp([o.status === "Active" ? 1 : 0, o.joined], [was.status === "Active" ? 1 : 0, was.joined]) <= 0) return;      // the Active row is kept, and of two alike the one that joined last
      }
      people.set(sesa, o);
    });
    if (!people.size) throw Unreadable("This file has no people: no row carries an ID.");
    return { data: teamPack(name, Array.from(people.values())),
      notes: { kind: kind, headerRow: h[1] + 1, columns: columnsOf(T_FIELDS, col, header), missing: missingOf(T_FIELDS, col), skipped: skipped, twice: twice } };
  }

  // ---- the project plan (engine/ingest/projectplan.py)
  var L_FIELDS = [
    ["project", "the project", ["project name", "project title", "program", "programme"]],
    ["wid", "the project's ID", ["eole id", "work id", "project id", "wbs", "wbs element", "{projectId}", "{workId}"]],
    ["sesa", "the person's ID", ["sesa id", "sesaid", "employee id", "resource id", "person id", "{personId}"]],
    ["name", "the person's name", ["consultant", "resource", "resource name", "employee", "person"]],
    ["coe", "the {coe}", ["competence center", "competence centre", "coe bp", "{coe}"]],
    ["app", "the application", ["application", "system", "platform"]],
    ["region", "the region", []],
    ["country", "the country", ["location country"]],
    ["expertise", "the expertise", ["skill", "skills", "role"]],
    ["start", "the start date", ["start date", "from", "begin", "start"]],
    ["end", "the end date", ["end date", "to", "finish", "end"]],
    ["planned", "the planned cost", ["planned cost", "plan", "budget", "planned amount", "planned cost eur"]]
  ];
  var L_TEXTS = ["project", "wid", "coe", "app", "region", "country", "expertise"], L_EMPTY = ["", "tbd", "tba", "na", "n/a", "(none)", "none", "-"];
  function planPack(name, out) {                                     // the plan's lines -> the data file
    out = out.slice().sort(function (a, b) { return cmp([a.project.toLowerCase(), a.wid, a.name.toLowerCase(), a.start], [b.project.toLowerCase(), b.wid, b.name.toLowerCase(), b.start]); });
    var X = indexer(L_TEXTS), rows = out.map(function (o) { return L_TEXTS.map(function (k) { return X.ix(k, o[k]); }).concat([o.sesa, o.name, o.start, o.end, o.planned === null ? null : round(o.planned, 2)]); });
    return { source: { kind: "file", name: stem(name), file: name, rows: rows.length }, dims: X.dims, cols: L_TEXTS.concat(["sesa", "name", "start", "end", "planned"]), rows: rows };
  }
  function planUnpack(d) {
    var c = colsOf(d);
    return d.rows.map(function (r) {
      var o = { sesa: r[c.sesa] || "", name: r[c.name] || "Open position", start: r[c.start] || "", end: r[c.end] || "", planned: typeof r[c.planned] === "number" ? r[c.planned] : null };
      L_TEXTS.forEach(function (k) { o[k] = dimOf(d, c, r, k, k === "wid" ? "No project ID yet" : "Not given"); });
      return o;
    });
  }
  function planRead(name, kind, tables) {
    var h = findHeader(tables, L_FIELDS, ["project", "wid"]), col = h[2], header = h[3], body = tables[h[0]].slice(h[1] + 1), apps = [], group = null;
    header.forEach(function (c, i) { if (typeof c === "string" && squeeze(c) === "application") apps.push(i); });
    if (apps.length > 1) { group = apps[0]; col.app = apps[apps.length - 1]; }      // two Application columns: the first is the group, the last the application
    var get = getter(col);
    function said(v) { var t = text(v); return t === null || L_EMPTY.indexOf(t.toLowerCase()) >= 0 ? null : t; }
    var coeFilled = body.some(function (r) { return !!said(get(r, "coe")); });
    var monthFirst = ["start", "end"].some(function (f) { return f in col && typeof header[col[f]] === "string" && header[col[f]].toLowerCase().indexOf("mm/dd") >= 0; });
    var dates = [], costs = [];
    body.forEach(function (r) { dates.push(get(r, "start"), get(r, "end")); costs.push(get(r, "planned")); });
    var dayfirst = monthFirst ? false : dayFirst(dates), eu = european(costs), out = [], skipped = 0;
    body.forEach(function (r) {
      if (blank(r)) return;
      var project = said(get(r, "project"));
      if (!project) { skipped++; return; }
      var o = { project: project.replace(/\s+/g, " ") };
      o.wid = said(get(r, "wid")) || "No project ID yet";
      o.coe = coeFilled ? said(get(r, "coe")) : (group !== null && group < r.length ? said(r[group]) : null);
      ["app", "region", "country", "expertise"].forEach(function (f) { o[f] = said(get(r, f)); });
      ["coe", "app", "region", "country", "expertise"].forEach(function (f) { o[f] = o[f] || "Not given"; });
      o.name = said(get(r, "name")) || "Open position";
      o.sesa = o.name !== "Open position" ? (said(get(r, "sesa")) || "") : "";
      o.start = day(get(r, "start"), dayfirst); o.end = day(get(r, "end"), dayfirst);
      var cost = get(r, "planned");
      o.planned = cost == null || (typeof cost === "string" && clean(cost) === "") ? null : number(cost, eu);
      out.push(o);
    });
    if (!out.length) throw Unreadable("This file has no projects: no row carries a project name.");
    return { data: planPack(name, out),
      notes: { kind: kind, headerRow: h[1] + 1, columns: columnsOf(L_FIELDS, col, header), missing: missingOf(L_FIELDS, col), skipped: skipped } };
  }

  // ---- the list of CHRs (engine/ingest/chr.py)
  var C_FIELDS = [
    ["no", "the {chr}'s number", ["chr", "chr no", "chr number", "chr id", "number", "id", "{chr}", "{chr} no", "{chr} number", "{chr} id"]],
    ["details", "what the {chr} is", ["chr details", "description", "title", "summary", "{chr} details"]],
    ["gsc", "the GSC ID", ["gsc id", "gsc"]],
    ["region", "the region", []],
    ["domain", "the domain", ["stream", "area"]],
    ["system", "the system", ["application", "platform"]],
    ["country", "the country", []],
    ["consultant", "the consultant", ["functional consultant", "owner"]],
    ["developer", "the developer", ["abap", "dev"]],
    ["integration", "the integration consultant", ["integration consultant"]],
    ["fbp", "the finance business partner", ["finance business partner", "business partner"]],
    ["hfm", "the HFM code", ["hfm code"]],
    ["cc", "the cost centre", ["cost center", "cost centre"]],
    ["days", "the effort in days", ["effort days", "effort", "days", "man days"]],
    ["eur", "the effort in euros", ["effort eur", "effort €", "effort euro", "cost", "amount"]],
    ["date", "the deployed date", ["deployed date", "deployment date", "deployed", "go live", "go live date"]]
  ];
  var C_TEXTS = ["region", "domain", "system", "country", "consultant", "developer", "integration", "fbp", "hfm", "cc"], C_PEOPLE = ["consultant", "developer", "integration", "fbp"];
  var C_EMPTY = ["", "(none)", "none", "na", "n/a", "-", "tbd"], C_USA = ["us", "u.s.", "u.s", "usa", "u.s.a.", "united states", "united states of america"];
  function cased(c) { return c.toLowerCase() !== c.toUpperCase(); }
  function titled(t) { var out = "", prev = false; Array.from(t).forEach(function (c) { out += cased(c) ? (prev ? c.toLowerCase() : c.toUpperCase()) : c; prev = cased(c); }); return out; }      // JOSE -> Jose
  function allCaps(t) { return t === t.toUpperCase() && t !== t.toLowerCase(); }
  function chrOrder(no) { var m = /([0-9]+)[ \t\r\n]*$/.exec(no); return [no.replace(/[0-9]+[ \t\r\n]*$/, "").toLowerCase(), m ? parseInt(m[1], 10) : 0, no]; }
  function chrPack(name, out, cur) {                                 // the CHRs, one each -> the data file
    out = out.slice().sort(function (a, b) { return cmp([a.date || "9999"].concat(chrOrder(a.no)), [b.date || "9999"].concat(chrOrder(b.no))); });
    var X = indexer(C_TEXTS), rows = out.map(function (o) { return [o.no, o.details, o.gsc].concat(C_TEXTS.map(function (f) { return X.ix(f, o[f]); }), [round(o.days, 2), round(o.eur, 2), o.date]); });
    var ds = out.map(function (o) { return o.date; }).filter(Boolean).sort();
    var src = { kind: "file", name: stem(name), file: name, chrs: rows.length }; if (cur) src.currency = cur;     // what the effort's column names; none: the company's
    return { source: src, from: ds.length ? ds[0].slice(0, 7) : "", to: ds.length ? ds[ds.length - 1].slice(0, 7) : "", dims: X.dims,
        cols: ["no", "details", "gsc"].concat(C_TEXTS, ["days", "eur", "date"]), rows: rows };
  }
  function chrUnpack(d) {
    var c = colsOf(d);
    return d.rows.map(function (r) {
      var o = { no: String(r[c.no]), details: r[c.details] || "", gsc: r[c.gsc] || "", days: +r[c.days] || 0, eur: +r[c.eur] || 0, date: r[c.date] || "" };
      C_TEXTS.forEach(function (k) { o[k] = dimOf(d, c, r, k, "Not given"); });
      return o;
    });
  }
  function chrRead(name, kind, tables) {
    var h = findHeader(tables, C_FIELDS, ["no", "date"]), col = h[2], header = h[3], taken = [], k, i;
    if (!("eur" in col)) {                                           // "Effort(€)": the currency is all that tells it from the days
      for (k in col) taken.push(col[k]);
      for (i = 0; i < header.length; i++) if (typeof header[i] === "string" && currencyOf(header[i]) && taken.indexOf(i) < 0) { col.eur = i; break; }
    }
    if ("days" in col && "eur" in col && col.days === col.eur) delete col.eur;
    var body = tables[h[0]].slice(h[1] + 1), get = getter(col), dates = [], figures = [];
    function said(v) { var t = text(v); return t === null || C_EMPTY.indexOf(t.toLowerCase()) >= 0 ? null : t.replace(/\s+/g, " "); }
    body.forEach(function (r) { dates.push(get(r, "date")); figures.push(get(r, "days"), get(r, "eur")); });
    var dayfirst = dayFirst(dates), eu = european(figures), out = [], seen = {}, skipped = 0, twice = 0;
    body.forEach(function (r) {
      if (blank(r)) return;
      var no = said(get(r, "no"));
      if (!no) { skipped++; return; }
      if (Object.prototype.hasOwnProperty.call(seen, no)) { twice++; return; }
      seen[no] = 1;
      var o = { no: no, details: said(get(r, "details")) || "", gsc: said(get(r, "gsc")) || "" };
      C_TEXTS.forEach(function (f) {
        var t = said(get(r, f)) || "Not given";
        if (f === "country" && C_USA.indexOf(t.toLowerCase()) >= 0) t = "USA";
        if (C_PEOPLE.indexOf(f) >= 0 && allCaps(t) && t.length > 3) t = titled(t);
        o[f] = t;
      });
      o.days = number(get(r, "days"), eu) || 0; o.eur = number(get(r, "eur"), eu) || 0; o.date = day(get(r, "date"), dayfirst);
      out.push(o);
    });
    if (!out.length) throw Unreadable(TW("This file has no {chr+}: no row carries a number."));
    var cur = "eur" in col ? currencyOf(header[col.eur]) : null;
    return { data: chrPack(name, out, cur),
      notes: { kind: kind, headerRow: h[1] + 1, columns: columnsOf(C_FIELDS, col, header), missing: missingOf(C_FIELDS, col), skipped: skipped, twice: twice, currency: cur } };
  }
  // ---- the tickets by month (engine/ingest/incidents.py)
  var I_MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  var I_FIELDS = [
    ["year", "the year", ["yr", "calendar year", "fiscal year"]],
    ["type", "the type of ticket", ["ticket type", "issue type", "category"]],
    ["coe", "the {coe}", ["competence center", "competence centre", "coe bp", "{coe}"]],
    ["cluster", "the {_cluster}", ["team", "application", "domain", "group", "{cluster}"]],
    ["wid", "the {workId}", ["work id", "eole id", "project id", "wbs", "{workId}", "{projectId}"]]
  ].concat(I_MONTHS.map(function (m, i) { return ["m" + (i + 1), "the tickets of " + m.charAt(0).toUpperCase() + m.slice(1), [m, m.slice(0, 3)].concat(m === "september" ? ["sept"] : [])]; }));
  var I_TEXTS = ["type", "coe", "cluster"], I_EMPTY = ["", "(none)", "none", "na", "n/a", "-", "tbd"];
  function incYear(v) {
    if (v == null || v === true || v === false) return null;
    if (isNum(v)) return v >= 1990 && v <= 2100 && Math.floor(v) === v ? v : null;
    var m = /^(?:fy)?[ ]?((?:19|20)[0-9]{2})(?:\.0+)?$/.exec(clean(String(v)).toLowerCase());
    return m ? parseInt(m[1], 10) : null;
  }
  function incKey(o) { return [o.year, o.type, o.coe, o.cluster, o.wid].join("\u0001"); }
  function incPack(name, order) {                                    // the rows of tickets -> the data file
    order = order.slice().sort(function (a, b) { return cmp([a.year, a.type.toLowerCase(), a.coe.toLowerCase(), a.cluster.toLowerCase(), a.wid], [b.year, b.type.toLowerCase(), b.coe.toLowerCase(), b.cluster.toLowerCase(), b.wid]); });
    var X = indexer(I_TEXTS), rows = order.map(function (o) { return [o.year].concat(I_TEXTS.map(function (f) { return X.ix(f, o[f]); }), [o.wid, o.m.map(function (v) { return round(v, 2); })]); });
    var ys = {}, years; order.forEach(function (o) { ys[o.year] = 1; }); years = Object.keys(ys).map(Number).sort(function (a, b) { return a - b; });
    var last = 0; order.forEach(function (o) { if (o.year === years[years.length - 1]) o.m.forEach(function (v, j) { if (v && j > last) last = j; }); });
    return { source: { kind: "file", name: stem(name), file: name, rows: rows.length }, years: years, to: years[years.length - 1] + "-" + pad(last + 1, 2), dims: X.dims, cols: ["year"].concat(I_TEXTS, ["wid", "m"]), rows: rows };
  }
  function incUnpack(d) {
    var c = colsOf(d);
    return d.rows.map(function (r) {
      var o = { year: +r[c.year], wid: r[c.wid] || "", m: [] }, k, m = Array.isArray(r[c.m]) ? r[c.m] : [];
      for (k = 0; k < 12; k++) o.m.push(+m[k] || 0);
      I_TEXTS.forEach(function (f) { o[f] = dimOf(d, c, r, f, "Not given"); });
      return o;
    }).filter(function (o) { return o.year; });
  }
  function incRead(name, kind, tables) {
    var h = findHeader(tables, I_FIELDS, ["year", "type"]), col = h[2], header = h[3], body = tables[h[0]].slice(h[1] + 1), get = getter(col), figures = [], i;
    function said(v) { var t = text(v); return t === null || I_EMPTY.indexOf(t.toLowerCase()) >= 0 ? null : t.replace(/\s+/g, " "); }
    body.forEach(function (r) { for (i = 1; i <= 12; i++) figures.push(get(r, "m" + i)); });
    var eu = european(figures), seen = new Map(), order = [], skipped = 0, twice = 0;
    body.forEach(function (r) {
      if (blank(r)) return;
      var year = incYear(get(r, "year"));
      if (year === null) { skipped++; return; }
      var o = { year: year, wid: said(get(r, "wid")) || "" }, k;
      I_TEXTS.forEach(function (f) { o[f] = said(get(r, f)) || "Not given"; });
      o.m = []; for (k = 1; k <= 12; k++) o.m.push(Math.max(0, number(get(r, "m" + k), eu) || 0));
      var key = [o.year, o.type, o.coe, o.cluster, o.wid].join("\u0001");
      if (seen.has(key)) { twice++; var was = seen.get(key); was.m = was.m.map(function (a, j) { return a + o.m[j]; }); return; }
      seen.set(key, o); order.push(o);
    });
    if (!order.length) throw Unreadable("This file has no tickets: no row carries a year.");
    return { data: incPack(name, order),
      notes: { kind: kind, headerRow: h[1] + 1, columns: columnsOf(I_FIELDS, col, header), missing: missingOf(I_FIELDS, col), skipped: skipped, twice: twice } };
  }
  function words(fields) { var w = {}; fields.forEach(function (f) { w[f[0]] = TW(f[1]); }); return w; }
  function mapped(map, fn) {                                         // one read under a reader's own match of the columns; what it stood on goes along
    var m = null, k; if (map && typeof map === "object") { m = {}; for (k in map) if (Object.prototype.hasOwnProperty.call(map, k)) m[squeeze(String(k))] = String(map[k] || ""); }
    MATCH.told = m; MATCH.seen = null;
    try { var got = fn(); if (got && MATCH.seen) Object.defineProperty(got, "match", { value: MATCH.seen, enumerable: false }); return got; } finally { MATCH.told = null; }      // beside what was read, never part of it
  }
  // Every reader is a job on the tables a file holds: given the file's bytes it reads them whole, as always; given the file itself
  // (a Blob) it reads it in parts, in a worker where one can be started (run, below). The same job, the same rules, either way.
  var JOBS = {};
  function job(id, fn) { JOBS[id] = fn; return function (name, src, map) { return run(id, name, src, map).then(cellNames); }; }
  // Another table of a kept sheet counted (step R-Read-1, "Count that table", decision 10204): the sheet as its file gave it (`keptIn`) goes through the one reader with that table chosen, and what it says is put on the source as a newer
  // file is (`pgAlign`), so whatever a person set since goes along as it does there. The sheet stays the one that is kept; its days and per cents alone are written as the table that is counted reads them, as with a file. `k` the table's place in
  // `source.tables`, -1 the sheet as one -> a promise of { data: the record as it is to be kept, notes }. `big`: a sheet with more cells than the page reads by itself (its `PG_BIG`), read by the reading worker
  // What a person chose belongs to the reading it was chosen on (step R-Read-1, the review 8120036553). Each table of a sheet, and the whole sheet, is a reading with columns and choices of its own; as another is counted, all of the one left is put aside as it is,
  // and the one counted takes up what it left itself, or, counted for the first time, stands as if nobody had chosen anything. Nothing goes from one reading to another, in no direction: two columns of one heading are two columns, also where the whole sheet holds both.
  // `data.apart` [{ whole: 1 | none, on: [[which table it is, as `tablesKnown` numbers them, [[name in its file, name on the sheet, how the reading calls it], ...]], ...], and of the record READING, `dims` without their names, `table`: `source.table` }], one entry a reading that is not
  // counted. What they share is the key of a column of the same heading and kind (`pgSleep`), so a chart, its filter and its look go on. A reading is known by its table's names, those of now and those of its file (`file` of `source.tables`: a heading typed anew)
  // -> { d: the record as the reading at `k` left it, for `pgAlign` and the reader, exactly as a newer file finds its source; first: that reading was not counted before }
  var CHOSEN = ["avg", "was", "face", "lost", "kinds", "waits", "alias"], READING = ["cols", "sums", "labels", "month", "said", "told"].concat(CHOSEN);      // of the record, what says what its columns are; CHOSEN: what somebody chose of them, or what followed from it
  var IN_LOOK = ["tot", "per"];      // and of its look, by a column's key: the Kind of a figure of one's own (`tot`) and a column made a per cent as a whole (`per`), which say by the key two readings may share how it is counted (put aside as `look` of the entry; all else of the look is how a thing is drawn, and stays)
  // (the form that act laid on the column, `wear`, goes with it: on the other table nobody made it a per cent). `pgLookOf(look, mine)`: a look with what belongs to a reading taken from `mine` -> null where nothing is left of it
  function pgPerWorn(look) { var p = (look || {}).per || {}, w = (look || {}).wear || {}, o = {}; Object.keys(p).forEach(function (k) { if (p[k] & 1 && has(w, k)) o[k] = w[k]; }); return o; }
  function pgLookOf(look, mine) {
    var l = Object.assign({}, look), w = Object.assign({}, l.wear); Object.keys(pgPerWorn(look)).forEach(function (k) { delete w[k]; }); Object.assign(w, pgPerWorn(mine)); if (Object.keys(w).length) l.wear = w; else delete l.wear;
    IN_LOOK.forEach(function (f) { if ((mine || {})[f]) l[f] = mine[f]; else delete l[f]; }); return Object.keys(l).length ? l : null;
  }
  function pgRaw(x, t) { var l = pgLow(t), m; return x.keys.indexOf(l) >= 0 ? l : (m = l.replace(/ \d+$/, "")) !== l && x.keys.indexOf(m) >= 0 ? m : null; }      // the heading on the sheet of a column called `t` ("Qty 2")
  function pgFile(x, w) { return x.file && has(x.file, w) ? x.file[w] : w; }
  // `e` instead of `k`: the entry of `apart` itself, where a newer file is read whose sheet the source has not (`pgOthers`); `blank`: the source knows that table and it was never counted
  function pgTurn(old, k, e0) {
    old = pgBare(old);      // (a column made a per cent as a whole is averaged by that act alone, which goes with its reading, step R-Total-2)
    var src = old.source || {}, T = src.tables || {}, L = T.list || [], at = L.length ? T.at : -1, gone = src.table && src.table.away === 1, S = old.sheet || {}, ap = (old.apart || []).slice(), o = Object.assign({}, old), e = e0 || null, E;
    if (!e0 && L.length && k === at && !(at < 0 && gone)) return { d: old }; var KN = tablesKnown(old);
    var on = function (x, i) { return [i, x.names.map(function (n) { var w = pgRaw(x, n); return w === null || w.charAt(0) === "#" ? null : [pgFile(x, w), w, pgLow(n)]; }).filter(Boolean)]; };
    // `one`: the record is no table of the list, nor the whole sheet: a file with that table alone, or the table pressed while its sheet is read as one (`away` 1; 2: that is the whole sheet). It is one of `knew`, or becomes one
    var row = Array.isArray(S.at) ? S.at[T.h] : T.h, one = at < 0 && (gone || !L.length), H = (old.cols || []).map(function (c) { return pgLow(old.labels[c]); }), id = one ? (KN.cur !== null ? KN.cur : L.length ? KN.own : null) : at, N1 = L.length && src.table ? src.table.names : H;
    if (one && id === null) { id = -2 - (old.knew || []).length; o.knew = (old.knew || []).concat([{ names: N1, file: N1.map(function (w) { return byFile(old.alias, w); }) }]); }
    E = { on: one ? [[id, N1.map(function (w) { return [byFile(old.alias, w), w, w]; })]] : at >= 0 ? [on(L[at], at)] : L.map(function (x, i) { return x.box && x.box[4] === row ? on(x, i) : null; }).filter(Boolean), table: one ? { names: N1, beside: [] } : src.table, dims: {} }; if (at < 0 && !one) E.whole = 1; if (src.line && !src.names) E.line = src.line;
    READING.forEach(function (f) { if (old[f] != null) E[f] = old[f]; }); E.face = faceWays(old); Object.keys(old.dims || {}).forEach(function (c) { E.dims[c] = []; faceKept(E.face, c, old, null); });
    ap = ap.filter(function (q) { var mine = e0 ? q === e0 : k < 0 ? !!q.whole : !q.whole && q.on[0][0] === k; if (mine && !e) e = q; return !mine; }); ap.push(E); o.given = keysGiven(old); o.apart = ap;
    var l9 = pgLookOf(null, old.look), l8 = pgLookOf(old.look, e && e.look); if (l9) E.look = l9; if (l8) o.look = l8; else delete o.look; CHOSEN.forEach(function (f) { delete o[f]; }); o.source = Object.assign({}, old.source, L.length ? { tables: Object.assign({}, T, { at: e0 ? -1 : k }) } : null); delete o.source.table;
    // counted for the first time it is a new source: its columns' names go by the sheet from the start (`face` there and empty: missing means a source from before that rule) and no name stands yet (`dims`), which one of the other reading would be taken for
    if (!e || e.blank) { o.face = {}; o.dims = {}; Object.keys(old.dims || {}).forEach(function (c) { o.dims[c] = []; }); return { d: o, first: true }; }
    READING.concat(["dims"]).forEach(function (f) { if (e[f] != null) o[f] = e[f]; else delete o[f]; }); if (e.table) o.source.table = e.table;
    // each of its columns goes by the name it has now, whatever came between (typed anew, given back by a file, "Qty 2" that is "Qty"), its choices with it; the name its file gives a column that has another stays beside it (`alias`)
    var to = [], N = {}, A = {}, B = o.alias || {}; e.on.forEach(function (q) { var x = L[q[0]]; if (x) q[1].forEach(function (w) { x.names.forEach(function (t) { var r = pgRaw(x, t); if (r === null || pgFile(x, r) !== w[0] || has(N, w[2])) return; N[w[2]] = t; if (pgLow(t) !== w[2]) to.push([w[2], t, t]); if (r !== w[1] && w[1] === w[0]) A[w[2]] = t; }); }); });
    if (to.length) {
      Object.keys(B).forEach(function (f) { var l = pgLow(B[f]); if (!has(A, f)) A[f] = has(N, l) ? N[l] : B[f]; }); o = calledSo(o, to); if (o.source.table && o.source.table.names && L[k]) { var as = {}, t9 = o.source.table = Object.assign({}, o.source.table, { names: L[k].keys, as: as }); L[k].names.forEach(function (n) { var w = pgRaw(L[k], n); if (w !== null && w !== pgLow(n)) as[w] = n; }); if (!Object.keys(as).length) delete t9.as; }
      if (Object.keys(A).length) o.alias = A; else delete o.alias;
    } return { d: o, first: false };
  }
  // the other tables a source knows, for the reader of a newer file: one that brings another of them alone, or brings the one back that was away, is read by what was chosen on that one, never by what was chosen on the table counted last
  // -> [{ id: as `tablesKnown` has it, k | e: as `pgTurn` takes it, kinds, line, bides }], none for a source of one table
  function pgOthers(d) {
    var T = ((d || {}).source || {}).tables || {}, L = T.list || [], out = [], KN = d && tablesKnown(d), add = function (id, k, e) {
      var o = pgTurn(d, k, e), x = o.d, b = pgBides(x, true), z = b[b.length - 1], w = k < 0 && !e; if (o.first) z = b[b.length - 1] = { table: w ? { whole: 1 } : z.table, heads: w ? [] : KN.l.filter(function (k) { return k.id === id; })[0].names, stood: {}, sheet: z.sheet }; z.known = { l: KN.l, own: KN.own, held: KN.held, cur: w ? null : id };
      out.push({ whole: w ? 1 : 0, id: w ? null : id, k: k, e: e ? (d.apart || []).indexOf(e) : -1, blank: e && e.blank ? e : null, kinds: x.kinds, line: k >= 0 ? L[k].line : e && e.line, bides: b }); };
    if (d && !((d.source || {}).table || {}).whole) { if (T.at >= 0) L.forEach(function (x, i) { if (i !== T.at) add(i, i); }); (d.apart || []).forEach(function (e) { if (!e.whole && e.on[0][0] < 0) add(e.on[0][0], -1, e); }); KN.l.forEach(function (k) { if (k.id < 0 && k.id !== KN.cur && !out.some(function (x) { return x.id === k.id; })) add(k.id, -1, { blank: 1, on: [[k.id, []]], line: k.line }); }); if (out.length) add(null, -1); } return out;
  }
  // the columns of the readings that are not counted, as `lost` has one: a column of the same heading and kind that comes in finds its key here, and nothing else
  function pgSleep(d) {
    var out = {}; (d.apart || []).forEach(function (e) { var l = e.lost || {}, g = Object.keys(e.dims || {}); e.cols.forEach(function (c) { var s = (e.sums || []).indexOf(c) >= 0, q = s ? e.sums : g; if (c !== "month") out[c] = out[c] || { n: String(e.labels[c]), k: s ? "sum" : "dim", a: q[q.indexOf(c) - 1] || "" }; }); Object.keys(l).forEach(function (c) { out[c] = out[c] || { n: l[c].n, k: l[c].k, a: l[c].a }; }); }); return out;
  }
  JOBS.counted = function (name, f, map) { return anyRead(name, f[0], f[1], map, true); };
  function pgCounted(old, k, big, adds) {      // `adds`: the lines of the sheet that add up others by their formulas alone, asked for the table that is counted now (step R-Twice); null: the source has no such list
    var now = old, TN = pgTurn(old, k), src = old.source || {}, s = old.sheet || {}, T = src.tables, at = T.at, want = T.list[k], rows = old.typed, name = src.file || "Figures.csv"; old = TN.d;
    var map = { table: k, kinds: old.kinds, count: old.counted === 1, bides: TN.first ? [] : pgBides(old), kept: { rows: rows, at: Array.isArray(s.at) && s.at.length === rows.length ? s.at : null, wr: s.wr, nf: s.nf, mg: s.mg, fm: (s.fm || []).map(function (q) { return [q[0], q[1]]; }), tables: T } }; if (adds) map.adds = adds; if (src.again) map.again = src.again; if (want && want.line) map.line = want.line;
    return (big ? inParts("counted", name, new Blob(["-"]), map) : Promise.resolve().then(function () { var r = JOBS.counted(name, keptIn(map.kept), map); forgetCells(); return r; })).then(function (got) {
      if (src.sheet) got.data.source.sheet = src.sheet; cellNames(got); var nt = got.notes, G = nt.grid, d = pgAlign(old, got.data, false, nt).data, N = got.data.source, was = src.names ? null : src.line, W = rows, days = [];
      if (TN.first) delete d.lost; d.title = old.title; var hr = Array.isArray(s.at) ? s.at[nt.tables.h] : nt.tables.h;
      // a heading of it typed anew while another reading was counted: the name its file gives stays beside it, as after a Save of its own
      nt.tables.list.forEach(function (x, i) { if (x.file && (k < 0 ? x.box[4] === hr : i === k)) Object.keys(x.file).forEach(function (w) { var n = x.names.filter(function (t) { return pgRaw(x, t) === w; })[0], l = pgLow(x.file[w]); if (n && !has(d.alias || {}, l)) (d.alias = Object.assign({}, d.alias))[l] = n; }); }); d.sheet = old.sheet; d.source = Object.assign({}, src, { rows: N.rows, tables: N.tables || nt.tables }); ["table", "under", "head", "fresh", "missing", "names", "line", "wear"].forEach(function (x) { delete d.source[x]; }); if (adds) d.source.adds = adds; else delete d.source.adds; if (N.table) d.source.table = N.table; if (N.under) d.source.under = N.under; if (N.again) d.source.again = N.again;
      // which line the names of the table left were read by goes with it for the way back, and how the file wrote its figures, which stays with a column until a newer file as it does over a Save (one cell typed "30%" among 25.0%)
      d.source.tables = Object.assign({}, d.source.tables, { list: d.source.tables.list.map(function (x, i) { x = Object.assign({}, x); if (i === at) { if (was) x.line = was; else delete x.line; delete x.forms; Object.keys(now.forms || {}).forEach(function (c) { (x.forms = x.forms || {})[pgLow(now.labels[c])] = now.forms[c]; }); } return x; }) });
      if (want && want.forms) d.sums.forEach(function (c) { var f = want.forms[pgLow(d.labels[c])], n = (d.forms || {})[c]; if (f && !(d.mixed || {})[c] && (n ? n.k === f.k && n.cur === f.cur : f.k !== "pct")) (d.forms = d.forms || {})[c] = f; });
      T.list.forEach(function (x) { x.keys.forEach(function (w, i) { var c = x.box[2] + i; if (days.indexOf(c) < 0 && (x.how["^"] || []).concat(x.how[w] || []).some(function (z) { return /^(day|day time|month|year|pct .*)$/.test(z); })) days.push(c); }); });
      // (a day "5 Jan 2026" or "2026-01-05", and a per cent "25%" or 0.25 that wears one: the same cell, written for the table that is counted)
      var same = function (a, b) { var day = function (t) { return isoOf(t) || /^[0-9]{4}(-[0-9]{2})?$/.test(t); }, p = /%$/; return p.test(a) !== p.test(b) ? PLAIN.test(p.test(a) ? b : a) : !!day(a) && !!day(b); }, gf = null, nf = null;
      if (G && G.rows.length === rows.length) G.rows.forEach(function (g, i) { days.forEach(function (c) {
        var a = rows[i][c], b = g[c], n; if (a === b || !a || !b || !same(a, b)) return; if (W === rows) W = rows.slice(); if (W[i] === rows[i]) W[i] = rows[i].slice(); W[i][c] = b; if (!/%$/.test(a + b) && !/%$/.test(a)) return;
        if (!gf) { gf = new Map(); (G.nf || []).forEach(function (q) { gf.set(q[0] * 16384 + q[1], q); }); nf = new Map(); (s.nf || []).forEach(function (q) { nf.set(q[0] * 16384 + q[1], q); }); } n = G.at[i] * 16384 + c;
        var of = function (l) { var q = (l || []).filter(function (x) { return x[0] === c; })[0]; return (q && q[1] && q[1].nf) || 0; }, wears = gf.has(n) ? gf.get(n)[2] || 0 : of(G.wr); if (JSON.stringify(wears) === JSON.stringify(of(s.wr))) nf["delete"](n); else nf.set(n, [G.at[i], c, wears]);      // (its own form, where the column wears another: never "25%" under dollars)
      }); });
      if (nf) { d.sheet = Object.assign({}, s, { nf: Array.from(nf.values()), pc: 1 }); if (!nf.size) delete d.sheet.nf; }
      d.typed = W; if (nt.tables.h !== namesAt(W.slice(0, 25))) d.source.head = nt.tables.h;
      // which form of a column is the file's (`source.wear`), so one a person chose by hand stays theirs with the next file: the sheet's, where the file wrote it, else the one its reader says
      var wr = (s.wr || []).map(function (q) { var f = q[1] && q[1].nf; return f && T.list.some(function (x) { var w = x.keys[q[0] - x.box[2]]; return w && (x.how[w] || []).indexOf(kindOfForm(f)) >= 0; }) ? q : ((G && G.wr) || []).filter(function (g) { return g[0] === q[0]; })[0]; }).filter(Boolean);
      var we = src.whole && wr.length && typeof PORTAL !== "undefined" && PORTAL.sources ? PORTAL.sources.worn(Object.assign({}, d, { sheet: { wr: wr } })) : null; if (we) d.source.wear = we; return { data: d, notes: nt };
    });
  }
  function cellNames(got) { (Array.isArray(got) ? got : [got]).forEach(function (o) { if (o && o.data && o.notes && o.notes.grid) pgNamed(o.data, o.notes.grid); else if (o && o.data && o.data.dims && !o.data.face) o.data.face = {}; }); return got; }      // on the page, where the one writing of a figure is, never in the reading worker
  function reads(id, fn) { return job(id, function (name, f, map) { return mapped(map, function () { return fn(name, f[0], f[1]); }); }); }
  function count(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  // ---- adding a file to the data that is there (only in the page: the inbox always replaces)
  // The rule is fixed per kind, so nobody decides anything: what the new file holds takes the place of the same thing in the
  // data showing (a month of chargeback, a person, a project, a CHR, a row of tickets) and everything else stays.
  function adder(unpack, pack, join) {
    return function (old, nw, name) {
      var before; try { before = old && old.rows && old.rows.length && old.cols ? unpack(old) : []; } catch (e) { before = []; }
      if (!before.length) return nw;
      var out = pack(name, join(before, unpack(nw))), cur = (nw.source || {}).currency || (old.source || {}).currency;
      if (cur && out.source) out.source.currency = cur;              // the currency a file named goes along
      return out;
    };
  }
  function addChargeback(old, nw) {                                  // the months of the new file take the place of the same months; the other months stay
    if (!old || !old.rows || !old.rows.length || !old.cols || !old.dims || !old.months) return nw;
    var KEYS = nw.cols.filter(function (k) { return k !== "month" && k !== "amount" && k !== "hours"; }), NONE = { manager: "No manager given", country: "Country not given", fc: "No finance controller given", wid: "No project ID given", vendor: "Not external", type: "Other" };
    var dims = {}, index = {}, pids = [], fresh = {}, groups = new Map();
    KEYS.forEach(function (k) { dims[k] = []; index[k] = new Map(); });
    nw.months.forEach(function (m) { fresh[m] = 1; });
    function ix(k, v, pid) {
      var key = k === "person" ? pid || v : v;
      if (!index[k].has(key)) { index[k].set(key, dims[k].length); dims[k].push(v); if (k === "person") pids.push(pid || ""); }
      return index[k].get(key);
    }
    function take(d, keep) {
      var c = colsOf(d), ids = d.personIds || [];
      d.rows.forEach(function (r) {
        if (!keep(r[c.month])) return;
        var key = [r[c.month]].concat(KEYS.map(function (k) { return ix(k, dimOf(d, c, r, k, NONE[k] || "Unassigned"), k === "person" ? ids[r[c[k]]] : null); }));
        var id = key.join("\u0001"), g = groups.get(id); if (!g) { g = { key: key, amount: 0, hours: 0 }; groups.set(id, g); }
        g.amount += +r[c.amount] || 0; g.hours += +r[c.hours] || 0;
      });
    }
    take(old, function (m) { return !fresh[m]; }); take(nw, function () { return true; });
    var list = Array.from(groups.values()).sort(function (a, b) {
      if (a.key[0] !== b.key[0]) return a.key[0] < b.key[0] ? -1 : 1;
      for (var i = 1; i < a.key.length; i++) if (a.key[i] !== b.key[i]) return a.key[i] - b.key[i];
      return 0;
    });
    var months = list.map(function (g) { return g.key[0]; }).filter(function (v, i, a) { return i === 0 || a[i - 1] !== v; }), lastM = months[months.length - 1];
    var at = {}; ["type", "place", "vendor", "person", "cc"].forEach(function (k) { at[k] = 1 + KEYS.indexOf(k); });
    var headcount = {}, everyone = new Set(), places = new Map(), vendors = new Map(), ccs = new Map();
    months.forEach(function (m) { headcount[m] = (fresh[m] ? nw.headcount : old.headcount || {})[m] || [0, 0]; });
    list.forEach(function (g) {
      var pid = pids[g.key[at.person]], t = dims.type[g.key[at.type]], v = dims.vendor[g.key[at.vendor]], cc = dims.cc[g.key[at.cc]], pl = dims.place[g.key[at.place]];
      if (pid) { everyone.add(pid); if (g.key[0] === lastM) { if (!places.has(pl)) places.set(pl, new Set()); places.get(pl).add(pid); } }
      if (t === "External" && v !== "Vendor not named" && v !== "Not external") vendors.set(v, (vendors.get(v) || 0) + g.amount);
      if (cc !== "Unassigned") ccs.set(cc, (ccs.get(cc) || 0) + g.amount);
    });
    function ranked(map) { return Array.from(map.entries()).sort(function (a, b) { return b[1] - a[1]; }); }
    return {
      source: { kind: "file", name: nw.source.name, org: nw.source.org, generated: nw.source.generated, range: months[0] + " to " + lastM, currency: nw.source.currency || (old.source || {}).currency || null,
        rowsRead: ((old.source || {}).rowsRead || 0) + (nw.source.rowsRead || 0), file: nw.source.file },
      months: months, dims: dims, personIds: pids, cols: ["month"].concat(KEYS, ["amount", "hours"]),
      workFromNames: !!(old.workFromNames && nw.workFromNames),
      rows: list.map(function (g) { return g.key.concat([round(g.amount, 2), round(g.hours, 1)]); }),
      headcount: headcount, peopleTotal: everyone.size, peopleByPlace: Array.from(places.entries()).map(function (e) { return [e[0], e[1].size]; }).sort(function (a, b) { return b[1] - a[1]; }),
      vendors: ranked(vendors).slice(0, 12).map(function (e) { return [e[0], round(e[1], 2)]; }),
      costCenters: ranked(ccs).map(function (e) { return [e[0], round(e[1], 2)]; })
    };
  }
  // The template of each file: the header row a reader fills in. Every name is one the readers know, so a filled template is read without a question.
  var CB_TEMPLATE = { period: "Month", amount_base: "Amount", total_hours: "Hours", resource_ref_pid: "Resource ID", resource_pid: "Resource name", competence_center: TW("{coe}"), resource_type: "Resource type",
    employee_type: "Employee type", location: "Location", country: "Country", management_scope_3: "Function", project_name: "Project", work_id: TW("{workId}"), work_type: "Work type",
    charged_cost_center: "FPC/CostCenter", vendor: "Vendor", resource_manager_pid: "Resource manager", finance_controller_pid: "Finance controller" };
  // What each kind of file is: the block of the page it fills, how it is named to the reader, and what the window says it holds.
  var KINDS = {
    inc: { add: adder(incUnpack, incPack, function (old, nw) { var seen = {}; nw.forEach(function (o) { seen[incKey(o)] = 1; }); return old.filter(function (o) { return !seen[incKey(o)]; }).concat(nw); }),
      adds: TW("Rows of the same year, type, {coe}, {cluster} and {workId} are replaced by this file's; every other row stays."), file: "run-support-template.xlsx", sheet: "Run Support",
      template: ["Year", "Type", TW("{coe}"), TW("{cluster}"), TW("{workId}"), "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      block: "in-data", name: "tickets file", what: words(I_FIELDS), need: ["year", "type"], read: reads("inc", incRead), left: "no year (a total, a note)", twice: "rows came twice: their months were added",
      holds: function (d) { var m = d.cols.indexOf("m"), w = d.cols.indexOf("wid"); return [["Years", d.years.join(", ")], ["Rows", count(d.rows.length)], ["Tickets", count(Math.round(d.rows.reduce(function (s, r) { return s + r[m].reduce(function (a, b) { return a + b; }, 0); }, 0)))], ["Latest month", d.to], [TW("{workId+}"), String(Object.keys(d.rows.reduce(function (o, r) { if (r[w]) o[r[w]] = 1; return o; }, {})).length)]]; } },
    team: { add: adder(teamUnpack, teamPack, function (old, nw) { var seen = {}; nw.forEach(function (o) { seen[o.sesa] = 1; }); return old.filter(function (o) { return !seen[o.sesa]; }).concat(nw); }),
      adds: "A person already there (the same ID) is replaced by this file's row; everyone else stays.", file: "people-roster-template.xlsx", sheet: "People",
      template: [TW("{personId}"), "Name", TW("{coe}"), "Expertise", "Resource type", "Status", "Country", "Manager", "Leader", "Join date", "Leave date", "Work type"],
      block: "rs-data", name: "people roster", what: words(T_FIELDS), need: ["sesa"], read: reads("team", teamRead), left: "no ID (an empty row, a total)", twice: "IDs came twice: one row was kept for each",
      holds: function (d) { var a = d.cols.indexOf("active"); return [["People", count(d.rows.length)], ["Active", count(d.rows.filter(function (r) { return r[a]; }).length)], [TW("{coe+}"), String(d.dims.coe.length)], ["Countries", String(d.dims.country.length)], ["As of", d.asOf || "no date in the file"]]; } },
    plan: { add: adder(planUnpack, planPack, function (old, nw) { var k = function (o) { return o.project.toLowerCase() + "\u0001" + o.wid; }, seen = {}; nw.forEach(function (o) { seen[k(o)] = 1; }); return old.filter(function (o) { return !seen[k(o)]; }).concat(nw); }),
      adds: "A project already there (the same name and ID) is replaced by this file's lines; every other project stays.", file: "project-plan-template.xlsx", sheet: "Projects",
      template: ["Project", TW("{projectId}"), TW("{personId}"), "Name", TW("{coe}"), "Application", "Region", "Country", "Expertise", "Start date", "End date"],
      block: "pl-data", name: "project plan", what: words(L_FIELDS), need: ["project", "wid"], read: reads("plan", planRead), left: "no project name",
      holds: function (d) { var n = d.cols.indexOf("name"); return [["Projects", String(d.dims.project.length)], ["Lines", count(d.rows.length)], ["Project IDs", String(d.dims.wid.filter(function (w) { return w !== "No project ID yet"; }).length)], ["Open positions", count(d.rows.filter(function (r) { return r[n] === "Open position"; }).length)]]; } },
    chr: { add: adder(chrUnpack, chrPack, function (old, nw) { var seen = {}; nw.forEach(function (o) { seen[o.no] = 1; }); return old.filter(function (o) { return !seen[o.no]; }).concat(nw); }),
      adds: TW("A {chr} already there (the same number) is replaced by this file's row; every other {chr} stays."), file: "chrs-template.xlsx", sheet: TW("{chr+}"),
      template: [TW("{chr} number"), TW("{chr} details"), "GSC ID", "Region", "Domain", "System", "Country", "Consultant", "Developer", "Integration consultant", "Finance business partner", "HFM code", "Cost center", "Effort (days)", "Effort (EUR)", "Deployed date"],
      block: "ch-data", name: TW("list of {chr+}"), what: words(C_FIELDS), need: ["no", "date"], read: reads("chr", chrRead), left: "no number", twice: "numbers came twice: the first row was kept for each",
      holds: function (d) { var e = d.cols.indexOf("eur"), t = d.cols.indexOf("date"); return [[TW("{chr+}"), count(d.rows.length)], ["Deployed", d.from ? d.from + " to " + d.to : "no deployed date in the file"], ["Not deployed yet", count(d.rows.filter(function (r) { return !r[t]; }).length)], ["Effort", count(Math.round(d.rows.reduce(function (s, r) { return s + r[e]; }, 0))) + " " + codeOf(d)]]; } }
  };

  // ---- a newer file for a page made from a file (the owner chose "refresh a page's file"). A page's KPIs know its columns by
  // their keys, so the new file's columns are put under the keys the page has: a column is the same one when its name and its
  // kind (a grouping, a figure, the month) are the same. What is new gets a key not in use; what is gone is named.
  function pgKind(d, k) { return k === "month" ? "month" : d.sums.indexOf(k) >= 0 ? "sum" : "dim"; }
  // The kinds a person chose stay (step R-Filter-2, the point F492, decision 10239). One rule: a choice belongs to the column it was made on. Every reading leads it once to the heading that column has now: at a Save by the
  // column's place in the sheet (`old.went`: { the heading it had: the one it has }), with a file by the source's own columns. The choice of a column that is not there waits; a column that comes new under its heading takes it
  // up, one that stood in the source never does, whatever it is called now. What waits stands among the kinds as it always did, under the heading its column had; where another column has that heading, in `waits` beside them
  // A column whose heading was typed anew has two names, the one it has now and the one its file gives it, for the program that writes the file knows nothing of the new one: `data.alias` ({ a heading a file gave, in small letters: the
  // one its column has now }). Its choice answers to both until another column has the old heading; a name typed and typed over, which no file ever gave, is forgotten (so a column a file had under two names says both, each its own too)
  // `pgWent(old, was, now, at)`: at a Save, `was` and `now` the sheet's headings as the reader names them, `at(j)` the place the column at `j` stood in -> { went, moved: { its key: the heading it was given } }
  function pgWent(old, was, now, at) {
    var out = { went: {} }; now.forEach(function (t, j) { var c = at(j), k; if (c >= was.length) return; out.went[pgLow(was[c])] = t; k = was[c] !== t ? old.cols.filter(function (x) { return old.labels[x] === was[c]; })[0] : null; if (k) (out.moved = out.moved || {})[k] = t; }); return out;
  }
  // `pgWhere(old)`: a heading as it was kept -> the one its column has now, null where no column stood under it or it is gone
  function pgWhere(old) {
    var W = old.went, M = old.moved || {}, L = {}; (old.cols || []).forEach(function (k) { L[pgLow((old.labels || {})[k])] = M[k] || (old.labels || {})[k]; });
    return function (t) { var l = pgLow(t), O = W || L; return has(O, l) ? O[l] : null; };
  }
  // for the reader, before it knows what each column is: `force` the kinds asked for by heading, of them `mine` a person's kept ones, `there` the headings of columns that stood in the source, `waits` the choices of those away,
  // `other` where this sheet is told another kind than was kept. `map.kinds`: with a Save (`map.old`) what the sheet itself says by the headings it has now (a column under Text), else the source's choices or those of a window
  function pgKept(map) {
    var od = map && map.old, B = ((map && map.bides) || []).filter(function (t) { return t && t.stood; })[0], stood = od ? pgStood(od) : (B && B.stood) || {}, W = (od || map || {}).went, out = { force: {}, mine: {}, there: {}, waits: {}, other: {} };
    var now = od || W ? pgWhere(od || map) : B ? function (t) { return has(stood, pgLow(t)) ? t : null; } : function (t) { return t; }, each = function (o, fn) { if (o && typeof o === "object") Object.keys(o).forEach(function (t) { if (A_KINDS[o[t]]) fn(t, pgLow(t), o[t]); }); };
    Object.keys(W ? {} : stood).forEach(function (t) { out.there[t] = 1; }); Object.keys(W || {}).forEach(function (t) { out.there[pgLow(W[t])] = 1; });
    each(od ? od.kinds : map && map.kinds, function (t, l, k) { var n = now(t); if (n === null) out.waits[l] = k; else { out.force[pgLow(n)] = k; out.mine[pgLow(n)] = 1; } }); each(od ? od.waits : B && B.waits, function (t, l, k) { if (!out.waits[l]) out.waits[l] = k; });
    if (od) each(map.kinds, function (t, l, k) { var w = out.force[l] || (!out.there[l] && out.waits[l]); if (w && w !== k) out.other[l] = 1; out.force[l] = k; });
    var AL = (od ? od.alias : B && B.alias) || {}, KN = {}; each(od ? od.kinds : map && map.kinds, function (t, l, k) { KN[l] = k; });      // the other name of a column: with a file always, in a sheet saved, or another table of it counted, only where its column is not in it
    Object.keys(AL).forEach(function (f) { var k = KN[pgLow(AL[f])]; if (k && !out.waits[f] && !((od || W || (map && map.kept)) && now(AL[f]) !== null)) out.waits[f] = k; }); return out;
  }
  // and for what is kept: the choices of `old`, and the names its columns go by, under the headings `data` has. `now`: what this reading was told and would have read otherwise; it stands before what was kept
  function pgChose(data, old, now) {
    var by = {}, K = {}, W = {}, H = {}, mine = {}, was = {}, at = pgWhere(old), sheet = old.went || old.moved, A = old.alias || {}, late = []; now = now || {};
    data.cols.forEach(function (k) { by[pgLow(data.labels[k])] = data.labels[k]; }); Object.keys(now).forEach(function (t) { if (!has(by, pgLow(t))) by[pgLow(t)] = t; }); Object.keys(old.went || {}).forEach(function (t) { mine[pgLow(old.went[t])] = 1; });
    (old.cols || []).forEach(function (k) { var t = old.labels[k], n = !sheet && data.cols.indexOf(k) >= 0 ? data.labels[k] : at(t); was[pgLow(t)] = n; if (n !== null) mine[pgLow(n)] = 1; });
    // the column kept under `t` -> { h: its heading, to: the same in `data`, undefined where it is away, more: the headings of new columns that are its other names }
    var led = function (t) {
      var l = pgLow(t), n = has(was, l) ? was[l] : at(t), h = n === null ? t : n, to = n === null && mine[l] ? undefined : by[pgLow(h)];
      return { h: h, to: to, more: to !== undefined && old.went ? [] : Object.keys(A).filter(function (f) { return pgLow(A[f]) === l && has(by, f) && !mine[f]; }).map(function (f) { return by[f]; }) };
    }, put = function (h, k) { if (!has(K, h)) K[h] = has(now, h) ? now[h] : k; }, wait = function (h, k) { if (!has(by, pgLow(h)) && !has(K, h)) K[h] = k; else if (!has(W, h)) W[h] = k; };
    [old.kinds, old.waits].forEach(function (o, away) { var last = {}; Object.keys(o || {}).forEach(function (t) { last[pgLow(t)] = t; }); Object.keys(o || {}).forEach(function (t) {
      if (last[pgLow(t)] !== t) return; var q = away ? { h: t, to: mine[pgLow(t)] ? undefined : by[pgLow(t)], more: [] } : led(t); if (q.to !== undefined) put(q.to, o[t]); late.push([q, t, o[t], away]);
    }); });
    late.forEach(function (x) {
      var q = x[0]; q.more.forEach(function (h) { put(h, x[2]); }); if (q.to !== undefined || q.more.length) return; wait(q.h, x[2]);
      if (!x[3] && has(by, pgLow(q.h))) Object.keys(A).forEach(function (f) { if (pgLow(A[f]) === pgLow(x[1]) && !has(by, f)) wait(f, x[2]); });      // another column has its heading now: it waits under its other names by itself
    });
    var Q = {}; Object.keys(now).concat(Object.keys(K)).forEach(function (t) { Q[t] = has(K, t) ? K[t] : now[t]; }); if (Object.keys(Q).length) data.kinds = Q; else delete data.kinds; if (Object.keys(W).length) data.waits = W; else delete data.waits;
    // the names: a heading typed anew leaves the one a file gave beside it, asleep while another column has it and gone once that one goes away with it; the one a file gives is noted too, for a column that has another
    var two = {}; Object.keys(A).forEach(function (f) { var q = led(A[f]), l = pgLow(A[f]), n = q.to !== undefined ? q.to : q.more[0]; two[l] = 1; if ((n === undefined && has(by, pgLow(q.h))) || (l !== f && has(was, f) && (was[f] === null || !has(by, pgLow(was[f]))))) return; H[f] = n || q.h; if (n && !old.went) H[l] = n; });
    Object.keys(old.went || {}).forEach(function (l) { if (l && !two[l] && !has(A, l) && pgLow(old.went[l]) !== l) H[l] = old.went[l]; }); if (!old.went) Object.keys(H).forEach(function (f) { if (has(by, f)) H[f] = by[f]; });
    if (Object.keys(H).length) data.alias = H; else delete data.alias;
  }
  function pgObjs(d) {                                                // every row as { key: a name, a month or a figure }
    return d.rows.map(function (r) { var o = {}; d.cols.forEach(function (k, i) { o[k] = pgKind(d, k) === "dim" ? d.dims[k][r[i]] : r[i]; }); (d.said || []).forEach(function (k, i) { o["~" + k] = r[d.cols.length + i]; }); return o; });      // a date's day (step IN2) under "~" and its column's key
  }
  // `like.said`: the columns whose dates have their day; `like.was`: the record it stands in the place of, whose groupings and figures keep their order beside a new order of columns, so a dashboard keeps the tiles it opens with (F280)
  function pgPack(like, cols, kinds, labels, objs) {
    var W = like.was, old = W ? (W.sums || []).concat(Object.keys(W.dims || {})) : [], stood = old.filter(function (k) { return cols.indexOf(k) >= 0; }), list = stood.concat(cols.filter(function (k) { return stood.indexOf(k) < 0; }));
    var days = (like.said || []).filter(function (k, i, l) { return l.indexOf(k) === i && cols.indexOf(k) >= 0; });
    var out = { title: like.title, source: like.source, dims: {}, cols: cols, sums: list.filter(function (k) { return kinds[k] === "sum"; }), labels: {}, month: cols.indexOf("month") >= 0 ? "month" : "", rows: [] }, at = {};
    cols.forEach(function (k) { out.labels[k] = labels[k]; }); list.forEach(function (k) { if (kinds[k] === "dim") { out.dims[k] = []; at[k] = {}; } });
    if (days.length) { out.said = days; var told = days.filter(function (k) { return kinds[k] === "dim" && !objs.some(function (o) { return typeof o["~" + k] === "number"; }); }); if (told.length) out.told = told; }      // `told`: a grouping's own words, no day among them
    objs.forEach(function (o) {
      out.rows.push(cols.map(function (k) {
        if (kinds[k] === "sum") return typeof o[k] === "number" ? o[k] : null;      // a blank stays no value (plan step NF1)
        if (kinds[k] === "month") return o[k] || "";
        var t = o[k] == null || o[k] === "" ? "Not given" : String(o[k]); if (!has(at[k], t)) { at[k][t] = out.dims[k].length; out.dims[k].push(t); } return at[k][t];
      }).concat(days.map(function (k) { var v = o["~" + k]; return v == null ? null : v; })));
    });
    return out;
  }
  // values by a column's key, put under the keys the columns have now (step DC2): `to` { old key: new key }; a key with none goes
  function pgKeyed(o, to) { var out = {}; Object.keys(o || {}).forEach(function (k) { if (has(to, k)) out[to[k]] = o[k]; }); return out; }
  // `old.keys` as it stands after a file whose columns got new keys: what a formula of another source finds its column by (PORTAL.sources.keyNow)
  function went(old, data, place) {
    var ks = Object.assign({}, old.keys || {}), now = {}; Object.keys(place).forEach(function (k) {
      if (data.cols.indexOf(k) >= 0) return; var to = data.cols.filter(function (n) { return old.cols.indexOf(n) < 0 && pgLow(data.labels[n]) === pgLow(place[k]); })[0]; if (to) { ks[k] = to; now[k] = to; }
    }); if (Object.keys(ks).length) data.keys = ks;
    // what the column wears, its width and its place go with it to its new key (F335): the look is kept by the columns' keys, by its one rule
    var L = PORTAL.sources && PORTAL.sources.look; if (data.look && L && L.follow && Object.keys(now).length) data.look = L.follow(data.look, now);
  }
  // `stays`: the same sheet read again (a Save, a copy), so a day the app wrote ("2 Mar 2026") is still the day it was written as before; a newer file says its own
  // `nt` (step FF1, F538): what the reader said of the file; where the source's names were a row of the list (`nt.places`), each column goes by the name that stands over it now, so its key, its kind and all that reads it stay
  function placed(old, places) {
    var to = {}, L = {}, N = null, K = null; places.forEach(function (q) { to[q[0]] = q[1]; }); Object.keys(old.labels || {}).forEach(function (k) { var t = pgLow(old.labels[k]); L[k] = has(to, t) ? to[t] : old.labels[k]; });
    if (old.names) { N = {}; Object.keys(old.names).forEach(function (k) { var h = old.names[k], t = h && pgLow(h.from); if (!h || !has(to, t)) N[k] = h; else if (pgLow(to[t]) !== pgLow(h.to)) N[k] = { from: to[t], to: h.to }; }); }
    if (old.kinds) { K = {}; Object.keys(old.kinds).forEach(function (t) { K[has(to, pgLow(t)) ? to[pgLow(t)] : t] = old.kinds[t]; }); }
    return Object.assign({}, old, { labels: L }, N ? { names: N } : null, K ? { kinds: K } : null);
  }
  // the same for a name that stood in two tables of a sheet (`nt.called`, step R-Read-1): where its column stood in the sheet (`went`) and its other names (`alias`) go by the new one too, so the kind a person chose stays with it (step R-Filter-2)
  function calledSo(old, l) {
    var to = {}, o = placed(old, l), W, A; l.forEach(function (q) { to[q[0]] = q[1]; }); if (old.went) { W = {}; Object.keys(old.went).forEach(function (t) { if (!has(to, t)) W[t] = old.went[t]; }); Object.keys(old.went).forEach(function (t) { if (has(to, t)) W[pgLow(to[t])] = old.went[t]; }); o.went = W; }
    if (old.waits) { o.waits = {}; Object.keys(old.waits).forEach(function (t) { var h = pgLow(t); o.waits[has(to, h) ? to[h] : t] = old.waits[t]; }); }
    if (old.lost) { o.lost = {}; Object.keys(old.lost).forEach(function (k) { var h = pgLow(old.lost[k].n); o.lost[k] = has(to, h) ? Object.assign({}, old.lost[k], { n: to[h] }) : old.lost[k]; }); }      // (the columns of the table that is away)
    if (old.alias) { A = {}; Object.keys(old.alias).forEach(function (t) { var h = pgLow(old.alias[t]); A[has(to, t) ? pgLow(to[t]) : t] = has(to, h) ? to[h] : old.alias[t]; }); o.alias = A; } return o;
  }
  // what the source goes on knowing of its tables: each is numbered as `tablesKnown` has it from now on, in what was put aside too, and one that is not on this sheet is kept in `knew`. A table once known stays known, so none is taken for another one that
  // shares its headings (the review 8126631718). Its end (10200): one that somebody pressed or chose something on stays, and so does one with the headings of such a one; of all others the last KNEW, the newest first. One let go leaves
  // its columns' keys behind, as a column that is gone does (`lost`), and the note of it goes. A source on whose tables nothing was ever counted by itself keeps none
  var KNEW = 6;
  function tablesKept(data, KN, nt) {
    var M = nt.met, to = {}, ap = data.apart || [], need = {}, knew = [], n = 0, any = ap.length > 0, put = function (id, v) { if (id !== null && id !== undefined) { need[id] = v; any = true; } }; M.from.forEach(function (id, j) { if (id !== null && id !== undefined) to[id] = j; });
    ap.forEach(function (e) { if (!e.whole && ((e.table || {}).by || (e.line || {}).by || ["kinds", "waits", "alias"].some(function (f) { return e[f] && Object.keys(e[f]).length; }) || (e.look && Object.keys(e.look).length))) put(e.on[0][0], 1); }); put(M.own, 1); put(M.here, 1);
    KN.l.forEach(function (k) { if (!need[k.id]) KN.l.some(function (x) { return need[x.id] === 1 && [x.names, x.file].some(function (l) { return String(l) === String(k.file) || String(l) === String(k.names); }) && (need[k.id] = 2); }); });
    KN.l.forEach(function (k) { if (has(to, k.id) || !any || (!need[k.id] && ++n > KNEW)) return; to[k.id] = -2 - knew.length; var x = { names: k.names, file: k.file }; if (k.id === M.here && M.names) { x.names = M.names; x.file = M.names.map(function (w) { return byFile(data.alias, w); }); } if (k.spot) x.spot = k.spot; if (k.line) x.line = k.line; if (k.id === M.own) x.own = 1; if (k.id === M.here) x.here = 1; knew.push(x); });
    var gone = ap.filter(function (e) { return !e.whole && !has(to, e.on[0][0]); }), left = pgSleep({ apart: gone }); ap = ap.filter(function (e) { return gone.indexOf(e) < 0; }); Object.keys(left).forEach(function (c) { if (data.cols.indexOf(c) < 0 && !has(data.lost || {}, c)) data.lost = Object.assign({}, data.lost, function (o) { o[c] = left[c]; return o; }({})); });
    if (ap.length) data.apart = ap.map(function (e) { return Object.assign({}, e, { on: e.on.map(function (q) { return [has(to, q[0]) ? to[q[0]] : -1].concat(q.slice(1)); }) }); }); else delete data.apart; if (knew.length) data.knew = knew; else delete data.knew;
  }
  // rows added, a copy as a free sheet: the sheet is laid anew from the table that is counted and holds it alone from then on; what was put aside of the others waits as over a file without them
  function tablesAlone(data, old) { var KN = tablesKnown(old); if (KN.l.length) tablesKept(data, KN, { met: { from: [], here: KN.cur, own: ((old.source || {}).table || {}).by || KN.held ? KN.own : null } }); return data; }
  function pgAlign(old, nw, stays, nt) {                                      // -> { data: the new file under the page's keys, gone: [names], fresh: [names] }
    var take = {}, taken = {}, gone = [], fresh = [], inUse = {}, kinds = {}, labels = {}, cols = [], G, nd, nm, TN = nt && nt.turned ? pgTurn(old, nt.turned.k, nt.turned.blank || (old.apart || [])[nt.turned.e]) : null; if (TN) old = TN.d; G = keysGiven(old); nd = G.d; nm = G.m; var KN = nt && nt.met ? tablesKnown(old) : null; old = pgBare(old); if (nt && nt.places) old = placed(old, nt.places); if (nt && nt.called) old = calledSo(old, nt.called);      // (never both)
    // a renamed column is found by the file's own name for it, by the name it has now, and by the one it was given (point F239, decision 9901): each column by its own heading first, then those left by the
    // name given, so a file that holds both keeps the file's own as the column and the other is a new one
    // a column this file no longer holds leaves its key behind with its heading and kind (`data.lost`; step HF9, point F408, decision 10038): when the heading comes back, of the same kind, it is the same
    // column under the same key, so the tiles, filters, formulas and links that read it wake up instead of standing dead beside a second one
    var lost = Object.assign({}, old.lost), sleep = pgSleep(old); Object.keys(sleep).forEach(function (k) { if (has(lost, k) || old.cols.indexOf(k) >= 0) delete sleep[k]; else lost[k] = sleep[k]; });      // (`sleep`: of the readings of its sheet that are not counted, step R-Read-1)
    var held = old.names || {}, called = {}, met = {}, other = {}, find = function (k, t) { var kd = pgKind(old, k); if (!met[k]) met[k] = nw.cols.filter(function (n) { return !taken[n] && pgKind(nw, n) === kd && (kd === "month" || pgLow(nw.labels[n]) === pgLow(t)); })[0]; if (met[k]) taken[met[k]] = 1; };
    old.cols.forEach(function (k) { var h = held[k], l = pgLow(old.labels[k]); if (h && h.from && h.to && (l === pgLow(h.from) || l === pgLow(h.to))) called[k] = h; });
    old.cols.forEach(function (k) { inUse[k] = 1; if (called[k]) find(k, called[k].from); }); old.cols.forEach(function (k) { find(k, old.labels[k]); }); old.cols.forEach(function (k) { if (called[k]) find(k, called[k].to); });
    old.cols.forEach(function (k) {
      var hit = met[k]; if (hit) { take[hit] = k; cols.push(k); kinds[k] = pgKind(old, k); labels[k] = nw.labels[hit]; if (called[k] && pgLow(labels[k]) !== pgLow(old.labels[k])) other[k] = 1; } else gone.push(old.labels[k] || k);
    });
    nw.cols.forEach(function (n) {
      if (taken[n]) return; var kd = pgKind(nw, n), k;
      // a renamed column whose header was missing from the file before (step DA3h) comes back under its key, so its rename holds again
      // (its key is given to no other column meanwhile)
      var backBy = function (y) { return Object.keys(held).filter(function (w) { return !inUse[w] && held[w] && pgLow(held[w][y]) === pgLow(nw.labels[n]) && w.charAt(0) === (kd === "sum" ? "m" : "d") && w !== "month" && (y === "from" || !nw.cols.some(function (q) { return !taken[q] && pgLow(nw.labels[q]) === pgLow(held[w].from); })); })[0]; }, back = backBy("from") || backBy("to");
      if (!back && kd !== "month") back = Object.keys(lost).filter(function (w) { return !inUse[w] && lost[w] && lost[w].k === kd && pgLow(lost[w].n) === pgLow(nw.labels[n]); })[0];
      if (kd !== "month" && back) k = back; else
      if (kd === "month") k = "month"; else do { k = kd === "sum" ? "m" + nm++ : "d" + nd++; } while (inUse[k] || has(held, k) || has(lost, k) || has(old.keys || {}, k));
      inUse[k] = 1; take[n] = k; cols.push(k); kinds[k] = kd; labels[k] = nw.labels[n]; fresh.push(nw.labels[n]);
    });
    cols = nw.cols.map(function (n) { return take[n]; });      // in the order of the file that is used now (step IN2)
    (nw.said || []).forEach(function (n) { take["~" + n] = "~" + take[n]; });
    var objs = pgObjs(nw).map(function (o) { var x = {}; Object.keys(o).forEach(function (n) { x[take[n]] = o[n]; }); return x; });
    // the names of its groupings go the way their column goes (step KN1): the older way as the reader read them, else as the sheet shows them; and each by the one name its amount has in this source (`pgCalled`)
    var FW = faceWays(old), AR = nw.asRead, NF = nw.face || {}, plainly = {}; nw.cols.forEach(function (n, j) {
      var k = take[n], l, one, of; if (kinds[k] !== "dim") return; if ((FW[k] === undefined || FW[k] === 3) && NF[n] !== undefined) FW[k] = FW[k] === 3 || (met[k] && plainIn((old.dims || {})[k])) ? 2 : NF[n];
      if ((FW[k] === 0 || FW[k] === 2) && AR && AR.dims[n] !== nw.dims[n]) { plainly[n] = 1; objs.forEach(function (o, i) { var t = AR.dims[n][AR.rows[i][j]]; if (t != null) o[k] = t; }); }
      if (stays && !old.dims) return;      // (a Save, a copy as a sheet: named as its sheet is read, `shown0`)
      l = plainly[n] ? AR.dims[n] : nw.dims[n]; one = pgCalled(FW, k, l, (old.dims || {})[k], stays ? "again" : bookOf(nw) ? "book" : "list"); if (!one) return;
      of = new Map(); l.forEach(function (t, i) { of.set(t, one[i]); }); objs.forEach(function (o) { if (of.has(o[k])) o[k] = of.get(o[k]); }); if (FW[k] === 1 && !FW["~" + k] && NF["~" + n]) FW["~" + k] = NF["~" + n];
    });
    old.cols.forEach(function (k) { if (!met[k] && k !== "month") lost[k] = { n: String(old.labels[k] || k), k: pgKind(old, k), a: stood(k) }; });
    // and it stands where it stood among the figures or the names (`a`: the one before it), so a dashboard built of them leads with it again
    var was = Object.assign({}, old, { sums: (old.sums || []).slice(), dims: Object.assign({}, old.dims) }), names = Object.keys(old.dims || {});
    function stood(k) { var l = pgKind(old, k) === "sum" ? old.sums || [] : Object.keys(old.dims || {}); return l[l.indexOf(k) - 1] || ""; }
    function put(k) { var l = lost[k].k === "sum" ? was.sums : names, a = lost[k].a; if (l.indexOf(k) >= 0) return; l.push(k); while (a && l.indexOf(a) < 0 && lost[a]) { if (cols.indexOf(a) >= 0) put(a); else a = lost[a].a; } l.splice(l.indexOf(k), 1); l.splice(a ? l.indexOf(a) + 1 : 0, 0, k); }
    Object.keys(lost).forEach(function (k) { if (cols.indexOf(k) >= 0) put(k); }); names.forEach(function (k, i) { if (!i) was.dims = {}; was.dims[k] = 1; });
    Object.keys(lost).forEach(function (k) { if (cols.indexOf(k) >= 0) delete lost[k]; });
    var fm1 = pgKeyed(nw.forms, take);
    var data = pgPack({ was: was, title: old.title, source: nw.source, said: (nw.said || []).map(function (n) { return take[n]; }) }, cols, kinds, labels, objs);
    PG_CARRY.forEach(function (k) { if (old[k] != null) data[k] = old[k]; });      // the page's own columns, links and choices stay with it
    Object.keys(sleep).forEach(function (k) { delete lost[k]; }); if (Object.keys(lost).length && !(TN && TN.first)) data.lost = lost; else delete data.lost;
    if (Object.keys(fm1).length) data.forms = fm1;      // how the file writes its figures: the file's that is used now
    var W0 = old.was || {}, W1 = pgKeyed(AR ? Object.keys(nw.was || {}).reduce(function (o, n) { var x = plainly[n] ? (AR.was || {})[n] : nw.was[n]; if (x) o[n] = x; return o; }, {}) : nw.was, take), WS = {}; Object.keys(W0).concat(Object.keys(W1)).forEach(function (k) {      // how each column was written before its kind was changed (step HF4)
      var a = Object.assign({}, W0[k], W1[k]), dy = Object.assign({}, stays && W0[k] && W0[k].days, W1[k] && W1[k].days); delete a.days; if (Object.keys(dy).length) a.days = dy; if (Object.keys(a).length) WS[k] = a;
    }); if (Object.keys(WS).length) data.was = WS; else delete data.was;
    if (old.dims) Object.keys(Object.assign({}, old.dims, data.dims)).forEach(function (k) { faceKept(FW, k, old, data.dims[k]); }); faceSet(data, FW, !!old.face || !!nw.face);
    pgChose(data, old, nw.kinds);
    if (nw.counted) data.counted = 1;                                // the title and total rows counted, as the reader chose (step NE1: a save let the choice go)
    // a formula of another source that reads a column follows it to its new key (step FS2): its kind is another one now, or its heading was typed anew
    // (`old.moved`: { its key: the heading at its place now }, handed by a save of the sheet)
    var place = {}; old.cols.forEach(function (k) { place[k] = (old.moved && old.moved[k]) || old.labels[k]; }); if (gone.length && fresh.length) went(old, data, place);
    if (nw.words) data.words = pgKeyed(nw.words, take); if (nw.mixed) data.mixed = pgKeyed(nw.mixed, take); if (nw.unit) data.unit = pgKeyed(nw.unit, take);
    if (fresh.length) data.source = Object.assign({}, nw.source, { fresh: cols.filter(function (k) { return old.cols.indexOf(k) < 0; }) });      // the columns that came new with this file, by key (step DC2)
    var av = (nw.avg || []).map(function (n) { return take[n]; }).filter(function (k) { return k && data.sums.indexOf(k) >= 0 && !other[k]; }); (old.avg || []).forEach(function (k) { if (other[k] && data.sums.indexOf(k) >= 0) av.push(k); }); if (av.length) data.avg = av; else delete data.avg;      // under its other name an averaged column stays one (F239)
    if (KN && KN.l.length) tablesKept(data, KN, nt);
    data = keepGiven(old, pgNoted(data)); if (nt && nt.places) Object.defineProperty(data, "placed", { value: nt.places, configurable: true }); else if (nt && nt.called) Object.defineProperty(data, "recalled", { value: nt.called, configurable: true });      // said to Add and to the window (`newSaid`), never kept
    return { data: data, gone: gone, fresh: fresh };
  }
  // Add, by one fixed rule: with a month column, the months of the new file take the place of the same months and every other
  // month stays; without one, the new rows are put after the rows that are there. A column only one of the two has stays, empty in the other.
  // two tables joined: what a column's rows are written with now says whether it is added up (F210), never what either table said before. `at`: the place each row of `a` had in the old one
  function pgUnits(old, nw, a, b, at, cols, kinds) {
    var M = {}, one = {}, said = []; cols.forEach(function (k) {
      // rows whose currency is another than that of those that stand: nothing of the column is added up from here on, and each cell keeps its words (step RD1, F286)
      var CC = kinds[k] === "sum" ? pgCoins(old, nw, a, b, at, k) : null; if (CC) { M[k] = { u: coinSaid(CC.codes), w: CC.words }; a.concat(b).forEach(function (o, i) { o[k] = null; o["~" + k] = CC.words[i]; }); said.push(k); return; }
      if (kinds[k] !== "sum" || ![old, nw].some(function (d) { return (d.mixed || {})[k] || (d.unit || {})[k]; })) return;
      var say = function (d, o, i) { var m = (d.mixed || {})[k], u = (d.unit || {})[k]; return m ? m.w[i] : o[k] == null ? null : o[k] + (u ? " " + u : ""); }, L = a.map(function (o, i) { return say(old, o, at[i]); }).concat(b.map(function (o, i) { return say(nw, o, i); }));
      var U = unitsOf(L.filter(function (v) { return v != null; })), all = a.concat(b), many = U.said.length > 1; if (many) M[k] = { u: U.said.slice(0, 4), w: L }; else if (U.said.length) one[k] = U.said[0];
      all.forEach(function (o, i) { o[k] = many || L[i] == null ? null : number(L[i], false); });
    });
    return { mixed: M, unit: one, said: said };
  }
  // the currencies of a column of two tables joined, where there is more than one: { codes, words: every row's cell as it says itself }, else null. A cell's currency is its own words', else its table's form
  function pgCoins(old, nw, a, b, at, k) {
    var T = [[old, a], [nw, b]], S = typeof PORTAL !== "undefined" && PORTAL.sources, words = [], F = T.map(function (t) { return (t[0].forms || {})[k] || null; }), plain = function (f) { return !f || f.k !== "cur"; };
    if (!T.some(function (t, i) { return (t[0].mixed || {})[k] || (t[0].said || []).indexOf(k) >= 0 || !plain(F[i]); })) return null;
    if (!T.some(function (t) { return (t[0].mixed || {})[k] || (t[0].said || []).indexOf(k) >= 0; }) && (plain(F[0]) || plain(F[1]) || F[0].cur === F[1].cur)) return null;
    T.forEach(function (t, i) { var m = (t[0].mixed || {})[k], f = F[i]; t[1].forEach(function (o, n) { var w = o["~" + k]; words.push(typeof w === "string" ? w : m ? m.w[i ? n : at[n]] : o[k] == null ? null : f && S && S.figWords ? S.figWords(o[k], f) : f && f.k === "cur" ? coinWord(o[k], "cur " + f.cur + " " + (f.d || 0)) : String(o[k])); }); });
    var C = coinsOf(words); return C.codes.length > 1 ? { codes: C.codes, words: words } : null;
  }
  // a kept sheet read again (a Save, a working out anew): a workbook's cell of money is typed as its bare figure ("20", drawn $20.00 by its number format), so beside a "\u20ac30.00" it would be read as a figure with no sign, which is the
  // other one's (RD1), and dollars were added to euros (step R-Drawn-1, F502; decision 10220). So where a column holds two currencies the reader is handed each bare figure with the sign its cell wears, and says the rest by its one rule
  // (`coinsOf`). `d` the record as it stood, `keys` the key each column of `g` had, `g` the sheet's rows of words, their headings with them -> [null | { cur, two }] a column: `two`, the record has two currencies in it already, so what a
  // cell wears says which; `cur`, the file's one currency, beside which a cell holds another now. A form chosen by hand only draws (F334): it never says what money a figure is. `coined(t, nf, C)`: the word of one cell for the reader
  function coins2(d, keys, g) {
    return keys.map(function (k, j) {
      if (!k) return null; var f = (d.forms || {})[k], names = (d.dims || {})[k], u = (d.mixed || {})[k], cur = f && f.k === "cur" ? f.cur : "", i, t, c, seen = -1, dig = function (n) { return n >= 48 && n <= 57; };
      if (coinsOf(u ? u.u : Array.isArray(names) ? names : []).codes.length > 1) return { cur: "", two: 1 }; if (!cur) return null;
      for (i = 1; i < g.length; i++) {      // (a sign met before with nothing but its figure after it is not read again: 250,000 rows of "$10.50")
        t = g[i][j]; if (!t || bare1(t) || (t.charCodeAt(0) === seen && dig(t.charCodeAt(1)) && dig(t.charCodeAt(t.length - 1)) && !/[A-Za-z]/.test(t))) continue;
        if ((c = coinIn(t)) && c !== cur) return { cur: cur }; if (c && !/[A-Za-z0-9.,+\-\s(]/.test(t.charAt(0))) seen = t.charCodeAt(0);
      } return null;
    });
  }
  function coined(t, nf, C) {
    var S = typeof PORTAL !== "undefined" && PORTAL.sources, cur = nf && nf.k === "cur" ? (C.two ? nf.cur : C.cur) : ""; return cur && S && t !== "" && PLAIN.test(t) ? S.figWords(+t, { k: "cur", cur: cur, d: nf.d }) : t;
  }
  // how two tables joined write their figures (step HF4, decision 10057): adding rows never changes how a row that stands is drawn, and a new row is drawn as its own cell says. So a column has one form only where every cell of
  // both tables is drawn by it as its own table drew it (`draw`, the sheet's own rule); else it has none, as a file with two signs has none, and each cell keeps the words it showed beside its figure ("$10.50" beside "\u20ac30.00",
  // "25" beside "25%"). A table with no form whose cells hold their words has two signs, never none: its words are asked, not its missing form. In a column that is words by itself (`own`) a cell keeps the words it is named by.
  // A form a person chose for the column (`look.wear`, or by hand on its sheet) stays the one it is drawn by, over these: what its figures are worth and how its cells are named is asked of the files' forms alone (F334), so an
  // added 25% is a quarter under Money, and $10.50 one name whatever it wears. `a`, `b` their rows by key -> { forms, said: the columns whose rows hold words now }
  function pgSigns(old, nw, a, b, cols, kinds, own) {
    var PP = typeof PORTAL !== "undefined" ? PORTAL : {}, S = PP.sources, R = PP.cells && PP.cells.rules, write = S && S.figWords ? S.figWords : function (v) { return String(v); }, draw = R && R.tword ? function (t, f) { return f ? R.tword({ t: t, nf: f }).t : t; } : function (t) { return t; }, F = {}, said = [];
    cols.forEach(function (k) {
      if (kinds[k] !== "sum") return; var tail = "~" + k, raw = (old.forms || {})[k] || null, nums = function (l) { return l.filter(function (o) { return typeof o[k] === "number"; }); };
      var T = [{ f: raw, rows: nums(a) }, { f: (nw.forms || {})[k] || null, rows: nums(b) }], fa = T[0].f, fb = T[1].f, J = null, says = function (o, f) { return o[tail] != null ? String(o[tail]) : write(o[k], f); };
      if (!T[0].rows.length || !T[1].rows.length || JSON.stringify(fa) === JSON.stringify(fb)) J = (T[0].rows.length ? fa : fb) || null;
      else J = [fa, fb, fa && fb && fa.k === "pct" && fb.k === "pct" ? { k: "pct" } : null].filter(function (f) {
        return f && T.every(function (x) { return x.rows.every(function (o) { return draw(says(o, f), f) === draw(says(o, x.f), x.f) && (!own[k] || says(o, f) === says(o, x.f)); }); });
      })[0] || null;
      if (J) { F[k] = J; return; }
      if (!fa && !fb) return;
      T.forEach(function (x, i) { x.rows.forEach(function (o) {      // (a new cell says its words too where the form of what stood, which a kept sheet still wears, would write it otherwise)
        var w = says(o, x.f), t = own[k] ? w : draw(w, x.f), v = t === w ? null : figure(t.replace(/%$/, ""), false, ""); if (t !== w && v !== o[k]) t = w;      // (a form that hides decimals, 1.1 drawn as $1: the words that hold the figure)
        if (t === String(o[k]) && !(i && fa && write(o[k], fa) !== t)) return; if (o[tail] === t) return; o[tail] = t; if (said.indexOf(k) < 0) said.push(k);
      }); });
    });
    return { forms: F, said: said };
  }
  // rows added under a kept sheet are typed as the rows that stand there are (step HF4): a workbook's cell of money or hours holds its bare figure ("10.5", drawn $10.50 by its number format), a list's its words ("$10.50"), and a
  // column is named by what is typed in it, so the two ways side by side would be two names of one amount. `d` the joined record, `g` its sheet's rows with their headings, `from` the first new one; a cell with words of its own keeps them
  function pgTyped(d, g, from) {
    var S = typeof PORTAL !== "undefined" && PORTAL.sources; if (!S) return g; (d.sums || []).forEach(function (k) {
      var f = (d.forms || {})[k], c = d.cols.indexOf(k), j = S.saidAt(d, k), bare = null, r, fig = function (r) { var o = d.rows[r - 1]; return !!o && typeof o[c] === "number" && !(j >= 0 && o[j] != null) && !!g[r] && String(g[r][c]).trim() !== ""; }; if (!f || !/^(cur|dur)$/.test(f.k)) return;
      for (r = 1; r < from && bare === null; r++) if (fig(r)) bare = PLAIN.test(String(g[r][c]).trim());
      if (bare !== null) for (r = from; r < g.length; r++) if (fig(r) && PLAIN.test(String(g[r][c]).trim()) !== bare) g[r][c] = bare ? String(d.rows[r - 1][c]) : S.figWords(d.rows[r - 1][c], f);
    }); return g;
  }
  // A column whose heading both hold and the two files read as another kind (amounts and a word in the one, amounts alone in the other): the rows added follow the kind it has in the source (step DW1, the point F590, decision
  // 10121), by the one rule of a changed kind (`pgRekind`), so no second column of one name comes in beside it and no figure of either is lost: names keep every amount under its name, figures are added up and a word among them keeps
  // its place in its cell. `nw` as `pgAlign` hands it. -> { data: the rows added under the source's kinds, turned: [the columns whose kind follows] }
  function signedAs(names, f) {
    var N = typeof PORTAL !== "undefined" && PORTAL.names, S = (typeof PORTAL !== "undefined" && PORTAL.SIGNS) || {}, w = !f ? null : f.cur ? [String(f.cur).toUpperCase(), String(S[f.cur] || f.cur).trim().toUpperCase()] : { pct: ["%"], dur: [":"] }[f.k] || null, any = false; if (!N || !w || !Array.isArray(names)) return false;
    return names.every(function (t) { var q = N.sign(t); if (q === null) return true; any = true; return w.indexOf(q) >= 0; }) && any;
  }
  var MET = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  function pgMeet(old, nw) {
    var was = MET && MET.get(nw); if (was && was.old === old) return was;
    var kinds = {}, turned = [], names = old.names || {}, faced = faceWays(old), as = null, given = {};
    old.cols.forEach(function (k) {
      if (nw.cols.indexOf(k) >= 0) return; var h = names[k] || {}, heads = [h.from, old.labels[k], h.to].filter(Boolean).map(pgLow), kd = pgKind(old, k), n = null;
      heads.some(function (t) { n = nw.cols.filter(function (q) { return old.cols.indexOf(q) < 0 && !kinds[q] && pgLow(nw.labels[q]) === t; })[0] || null; return !!n; }); if (!n || (kd === "month" && nw.cols.indexOf("month") >= 0)) return;
      kinds[n] = kd === "sum" && (old.avg || []).indexOf(k) >= 0 ? "avg" : kd; turned.push(k);
      // named the older way in the source: so named here (step KN1); a figure the source writes as money, a per cent or an hour is read and written so where the names of the file have that sign and no other
      if (kd === "dim" && faced[k] !== undefined && faced[k] !== 1) given[n] = { older: faced[k] || 1 }; else if (kd === "sum" && signedAs((nw.dims || {})[n], (old.forms || {})[k])) given[n] = { form: old.forms[k] };
    });
    if (turned.length) {
      as = Object.assign({}, nw, { was: Object.assign({}, nw.was) }); Object.keys(given).forEach(function (n) { as.was[n] = Object.assign({}, as.was[n], given[n]); }); as = pgRekind(as, kinds);
      // a list's figures made names are written by the app here, for the file's own words are not kept with them: with their thousands apart, and an amount that has a name in the source by that one. All else of naming is `pgAlign`'s (step KN1)
      var NM = typeof PORTAL !== "undefined" && PORTAL.names; if (NM) turned.forEach(function (k, i) {
        var n = Object.keys(kinds)[i], q = (as.keys || {})[n] || n, l = (as.dims || {})[q], st = (old.dims || {})[k]; if (!Array.isArray(l) || !Array.isArray(st) || (given[n] || {}).older) return;
        as.dims[q] = NM.one(l.map(function (t) { return NM.sign(t) && !/[%:]/.test(NM.sign(t)) && t.indexOf(",") < 0 ? t.replace(/\d+/, function (w) { return w.replace(/\B(?=(\d{3})+$)/g, ","); }) : t; }), st, bookOf(nw) ? "book" : "list");
      });
      as = pgAlign(old, as).data;
    }
    was = { old: old, data: as || nw, turned: turned }; if (MET) MET.set(nw, was); return was;
  }
  // what the rows added hold that their column cannot count, said before they are added: a word where a figure or a date is asked for. -> [{ key, label, kind: "sum" | "month", n: how many cells, words: the first three, each once, turned: 1 }]
  function pgUnread(old, nw) {
    var m = pgMeet(old, nw), d = m.data, out = []; d.cols.forEach(function (k) {
      var kd = pgKind(d, k), at = d.cols.indexOf(k), j = (d.said || []).indexOf(k), n = 0, l = [], add = function (r) { n++; var t = j < 0 ? null : r[d.cols.length + j]; if (typeof t === "string" && l.length < 3 && l.indexOf(t) < 0) l.push(t); }; if (kd === "dim" || old.cols.indexOf(k) < 0) return;
      if (kd === "sum") ((d.words || {})[k] || []).forEach(function (i) { if (d.rows[i]) add(d.rows[i]); }); else if (j >= 0) d.rows.forEach(function (r) { if (!r[at] && typeof r[d.cols.length + j] === "string") add(r); });
      if (n) out.push(Object.assign({ key: k, label: d.labels[k], kind: kd, n: n, words: l }, m.turned.indexOf(k) >= 0 ? { turned: 1 } : null));
    }); return out;
  }
  // days a source kept from before step RD1 has the wrong way round (05.01.2026 as 1 May: `dayFirst`), met by a newer file that reads them right: said, never turned in silence. A column whose days in the source all stand on
  // one day of the month, in several months, as that fault left them, half of them or more days of the file with day and month changed over, and none a day of the file as it is. `nw` as `pgAlign` hands it. -> [{ key, label, was, now: a day's number each }]
  function pgSwapped(old, nw) {
    var out = [], daysOf = function (d, k) {
      var c = d.cols.indexOf(k), j = (d.said || []).indexOf(k), s = new Set(), last = null, names = (d.dims || {})[k]; if (c < 0) return s;
      d.rows.forEach(function (r) { var t = j < 0 ? null : r[d.cols.length + j], m; if (typeof t === "number") { t = Math.floor(t); if (t !== last) s.add(last = t); return; } if (t != null) return; m = /^([0-9]{4})-([0-9]{2})$/.exec(String(names ? names[r[c]] : r[c])); if (m) s.add(Date.UTC(+m[1], m[2] - 1, 1) / 86400000 + 25569); }); return s;
    }, over = function (n) { var x = new Date((n - 25569) * 86400000), d = x.getUTCDate(), m = x.getUTCMonth() + 1; return d > 12 || d === m ? null : Date.UTC(x.getUTCFullYear(), d - 1, m) / 86400000 + 25569; };
    nw.cols.forEach(function (k) {
      if ((nw.said || []).indexOf(k) < 0 || old.cols.indexOf(k) < 0 || (k !== "month" && !(nw.dims || {})[k])) return;
      var was = daysOf(old, k), now = daysOf(nw, k), n = 0, hit = 0, one = null, same = false, on = {}; was.forEach(function (d) { on[new Date((d - 25569) * 86400000).getUTCDate()] = 1; if (over(d) !== null) n++; }); if (Object.keys(on).length !== 1 || was.size < 2) return;
      now.forEach(function (d) { var o = over(d); if (o === null) return; if (was.has(d)) same = true; if (was.has(o)) { hit++; if (one === null) one = [o, d]; } }); if (hit && !same && hit * 2 >= n) out.push({ key: k, label: nw.labels[k], was: one[0], now: one[1] });
    }); return out;
  }
  function pgAdd(old, nw) {
    old = pgBare(old); if (nw.placed) old = placed(old, nw.placed); else if (nw.recalled) old = calledSo(old, nw.recalled);      // (step FF1) the names came right with this file: the rows that stand go under them too
    var met = pgMeet(old, pgBare(nw)); nw = met.data;
    var kinds = {}, labels = {}, cols = old.cols.slice(), a = pgObjs(old), b = pgObjs(nw), seen = {}, stay = {}, n = 0, at = [];
    old.cols.forEach(function (k) { kinds[k] = pgKind(old, k); labels[k] = old.labels[k]; });
    nw.cols.forEach(function (k) { if (!(k in kinds)) { cols.push(k); kinds[k] = pgKind(nw, k); } labels[k] = nw.labels[k]; });
    if (kinds.month) { b.forEach(function (o) { if (o.month) seen[o.month] = 1; }); a = a.filter(function (o, i) { var on = !o.month || !seen[o.month]; if (on) { stay[i] = n++; at.push(i); } return on; }); } else { n = a.length; at = a.map(function (o, i) { return i; }); }
    var WA = Object.assign({}, nw.was, old.was), OW = {}; Object.keys(WA).forEach(function (k) { if (WA[k] && WA[k].words) OW[k] = 1; });
    var FO = pgSigns(old, nw, a, b, cols, kinds, OW), UN = pgUnits(old, nw, a, b, at, cols, kinds);
    var data = pgPack({ was: old, title: old.title, source: { file: nw.source.file, rows: a.length + b.length, sheet: nw.source.sheet }, said: (old.said || []).concat(nw.said || [], FO.said, UN.said) }, cols, kinds, labels, a.concat(b));
    PG_CARRY.forEach(function (k) { if (old[k] != null) data[k] = old[k]; });
    // which way the names go (step KN1): the source's, and of a column that had none what the new rows brought; they were named as the file was put under the source's columns (`pgAlign`)
    var FA = faceWays(old), NF = nw.face || {}; Object.keys(NF).forEach(function (k) { if ((NF[k] === 1 || NF[k] === 2) && (FA[k] === undefined || FA[k] === 3)) { FA[k] = NF[k]; if (NF["~" + k]) FA["~" + k] = NF["~" + k]; } });
    Object.keys(data.dims).forEach(function (k) { faceKept(FA, k, old, data.dims[k]); }); faceSet(data, FA, !!old.face || !!nw.face); UN.said.forEach(function (k) { delete FO.forms[k]; }); if (Object.keys(FO.forms).length) data.forms = FO.forms;
    pgChose(data, old);      // (step R-Filter-2) a column that comes back with these rows has its choice again
    met.turned.forEach(function (k) { if (!has(data.kinds || {}, data.labels[k])) data.look = Object.assign({}, data.look, { per: Object.assign({}, pgPer(data), function (o) { o[k] = pgPer(data)[k] | 2; return o; }({})) });      // (chosen by nobody, step R-Total-2)
      (data.kinds = Object.assign({}, data.kinds))[data.labels[k]] = pgKind(data, k) === "sum" && (old.avg || []).indexOf(k) >= 0 ? "avg" : pgKind(data, k); });      // the column stays what it is here at the next Save and with the next file too, whatever most of its cells hold by then
    var mA = ((old.was || {}).month || {}).days, mB = ((nw.was || {}).month || {}).days, dA = {}; if (mA) a.forEach(function (o) { var id = String(o["~month"]); if (has(mA, id)) dA[id] = mA[id]; });      // the days of the rows that stay as they were written, the new file's as it writes them (step HF4)
    if (WA.month && (mA || mB)) { dA = Object.assign(dA, mB); WA.month = Object.assign({}, WA.month); delete WA.month.days; if (Object.keys(dA).length) WA.month.days = dA; } if (Object.keys(WA).length) data.was = WA;
    Object.defineProperty(data, "stood", { value: old.rows.map(function (r, i) { return !kinds.month ? i : stay[i] == null ? -1 : stay[i]; }) });      // where each row that stood stands now, -1: gone (step GR1); said to the one act that keeps it, never kept
    // (step DC2) the rows of words of both, each where it stands now (known only where both know theirs); the columns new with this file and those it has not
    ["mixed", "unit"].forEach(function (w) { if (Object.keys(UN[w]).length) data[w] = UN[w]; else delete data[w]; });
    var fresh = nw.cols.filter(function (k) { return old.cols.indexOf(k) < 0; }), missing = old.cols.filter(function (k) { return nw.cols.indexOf(k) < 0; });
    if (fresh.length) data.source.fresh = fresh; if (missing.length) data.source.missing = missing;
    data.sums.forEach(function (k) {
      var x = fresh.indexOf(k) >= 0 ? [] : (old.words || {})[k], y = missing.indexOf(k) >= 0 ? [] : (nw.words || {})[k]; if (!x || !y) return;
      (data.words = data.words || {})[k] = x.map(function (i) { return kinds.month ? stay[i] : i; }).filter(function (i) { return i != null; }).concat(y.map(function (i) { return i + n; }));
    });
    var av = (old.avg || []).concat(nw.avg || []).filter(function (k, i, l) { return l.indexOf(k) === i && data.sums.indexOf(k) >= 0; }); if (av.length) data.avg = av; else delete data.avg;
    if (old.counted) data.counted = 1;      // (step R-Twice) "Count them" stands: the rows it was said of stay, so the word for them does
    return keepGiven(old, tablesAlone(pgNoted(data), old));
  }
  var PG_CARRY = ["calc", "calcN", "links", "kinds", "filters", "built", "tpl", "names", "checks", "look", "keys", "given", "was", "lost", "waits", "alias", "apart", "knew"];      // was: how a column made a grouping or the month was written as a figure, by its key (step HF4)      // given: how many keys of a kind were given out where the columns alone do not say it (`keysGiven`)
  // A column's key once given is never given to another, whatever goes and comes back (a newer file, an earlier version: the hand check's F146): charts are drawn by it. -> { d, m } the first
  // numbers never given, from the columns that stand and what is kept beside them
  function keysGiven(d) {
    var g = d.given || {}, o = { d: +g.d || 0, m: +g.m || 0 }; (d.cols || []).concat(Object.keys(d.keys || {}), Object.keys(d.names || {})).forEach(function (k) { var x = /^([dm])(\d+)$/.exec(k); if (x) o[x[1]] = Math.max(o[x[1]], +x[2] + 1); }); return o;
  }
  function keepGiven(old, data) {      // written only where a key was given that no column shows any more
    var a = keysGiven(old), n = Object.assign({}, data, { given: null }), b = keysGiven(n), m = { d: Math.max(a.d, b.d), m: Math.max(a.m, b.m) }; if (m.d > b.d || m.m > b.m) data.given = m; else delete data.given; return data;
  }      // look: the table's look on its page (step DA4e1), by the columns' keys      // tpl: the template the dashboard is laid out by (piece 8)
  // How a column writes its figures (step IN2, decision 9797), one rule: the reader asks it of every figure column of a file, Column kinds of a column made a figure (step HF4). One currency, or per
  // cents, or a workbook's own number format, on every figure that has a sign is the column's own form; with two signs each cell keeps its own words (`fig` 2), and so does a cell that holds words and no figure
  // (`words`: "n/a" too, an empty cell for what is added up, never for what the sheet shows). `cell(v, k, pd)` once a cell that holds something: `v` as it is given, `k` its sign or its format ("cur USD 2",
  // "pct 1", "num 2 1", "" none), `pd` a per cent's decimals where the workbook's format says them, else null (as typed); `end(half)` -> { form | null, fig, words } (`half`: a column half of per cents)
  function figForm(eu) {
    var kinds = {}, most = 0, least = 9, words = false, apart = false;
    return { cell: function (v, k, pd) {
      var p, dd; if (typeof v === "string" && !k && !words && clean(v) && (number(v, eu) === null || unitIn(v))) words = true;
      if (!k) return;
      p = k.split(" "); if (p[0] === "pct") { dd = pd === null ? decs(v, eu) : pd; most = Math.max(most, dd); least = Math.min(least, dd); kinds.pct = 1; } else if (p[0] === "num") { most = Math.max(most, +p[1]); apart = apart || p[2] === "1"; kinds.num = 1; } else { most = Math.max(most, isNum(v) ? +p[2] : decs(v, eu)); kinds[p[1]] = 1; }
    }, end: function (half) {
      var l = Object.keys(kinds); if (l.length > 1 && kinds.num) { delete kinds.num; l = Object.keys(kinds); } if (half) l = ["pct", ""];
      return { form: l.length !== 1 ? null : l[0] === "num" ? (apart ? { k: "num", d: most } : { k: "num", d: most, th: 0 }) : l[0] === "pct" ? (least === most ? { k: "pct", d: most } : { k: "pct" }) : { k: "cur", cur: l[0], d: most }, fig: l.length > 1 ? 2 : 1, words: words };
    } };
  }
  // The kind of a kept column changed (the reader's choice in "Column kinds"): one fixed rule per change, and a kind changed never
  // changes what a cell holds (step HF4, the point F339). Each cell's own words (PORTAL.sources.says: what the sheet shows) are read
  // by the reader's own rules for the new kind, as a file read with that choice is: under a figure's kind a cell that is no figure
  // is no value (null, never 0: plan step NF1); under the month's kind a cell that is no date has no month; a figure that becomes a
  // grouping is named as its cell is written ("$10.50", "25%"); the month that becomes a grouping is written "Mar 2026". Wherever
  // the new kind would write a cell otherwise than it stood ("word", "007", "10.50"), its words stand in the row after its
  // columns, as a day's do, so the sheet shows the cell as it was and the kind set back reads it as it was: every word is back.
  // A date among words made the month keeps its day, as every date does (step IN2), and is written as the app writes a day; how
  // each day was written is kept with the column (`was.days`), so set back it is the word and the name it was ("2026-02-03").
  // A figure made a grouping or the month is given back how it was written (`was`: its money, its per cent, its hours, its
  // unit), so its figures come back as figures. A column left out goes. There is one month: a second one chosen makes the first a
  // grouping. A column whose kind changes gets a new key, so a KPI that used it says so in its tile.
  // `kinds`: { key: "dim" | "sum" | "avg" | "month" | "off" } -> the data, changed.
  function pgRekind(d, kinds) {
    var objs = pgObjs(d), cols = [], kd = {}, labels = {}, inUse = {}, rename = {}, G = keysGiven(d), nd = G.d, nm = G.m, avg = [], chosen = {}, words = {}, forms = {}, units = {}, blends = {}, was = {}, worn = {}, theirs = [], face = Object.assign({}, faceWays(d)), days = (d.said || []).slice(), k0;
    // the one writing of a cell's words, of a figure in its form and of a day (templates/sources.js), and the sheet's own reading of hours and fractions (templates/cells.js); without them (a check of this file alone) a figure is written plainly
    var P = typeof PORTAL !== "undefined" ? PORTAL : null, S = P && P.sources, says = S && S.says, figW = S && S.figWords ? S.figWords : function (v) { return v == null ? "" : String(v); }, dayW = S && S.dayWords ? S.dayWords : String;
    var monW = function (m) { return I_MON3[parseInt(m.slice(5), 10) - 1] + " " + m.slice(0, 4); }, asForm = function (w, nf) { var x = null; try { x = P && P.cells && P.cells.rules && nf && /^(dur|frac|sci)$/.test(nf.k) ? P.cells.rules.tfig({ t: w, nf: nf }) : null; } catch (e) {} return x ? x.v : null; };
    for (k0 in d.kinds || {}) if (has(d.kinds, k0)) chosen[k0] = d.kinds[k0];
    // the record's own sheet (`typed`) is what it shows (step HF4, decision 10056). A figure made a grouping is named by the words the reader reads there (`read`: "1.10", "$10.50" of a list; a workbook's cell by its bare figure, 10.5 and
    // 0.25, as every row it brings later is named); made a figure again, a cell is what its sheet shows (`shows`: "25%", "7:30") and counts as the figure it is (`fig`: 25 for 25%). Where the sheet is not kept beside the record, a workbook's
    // figures made a grouping say so (`was`: `bare`). `put` a word given back is written in the sheet too, so the sheet and what draws on it say the same
    var AT = null, TN = null, book = !!d.source && (!!d.source.whole || !!d.source.sheet || /\.xls[xm]$/i.test(d.source.file || "")), per0 = function (t, eu) { t = t.slice(0, -1); return PLAIN.test(t) ? +t : number(t, eu); }, pct1 = function (t) { return String(+(per0(t, false) / 100).toPrecision(15)); }, typedOf = function (k, H) {
      if (!AT) AT = faces(d, kept0(d)); var F = AT(k), nf = book && !F && S && S.formOf ? S.formOf(d, k) : null, W = F ? d.rows.map(function (r, i) { return F.word(i); }) : null, eu = F && !book ? european(W.filter(function (t) { return !PLAIN.test(t); })) : false, FG = [], KW = [], unit = (d.unit || {})[k], N = P && P.names, sheet = !!N && !H.older;      // `sheet`: made a grouping its names are what the sheet shows (step KN1); a column that was named the older way is so again
      return { form: F ? F.wr : null, face: 0, read: function (oi, v, w, kept) {
        if (sheet && v != null) {
          var n = null, t0 = F ? W[oi] : ""; if (!F && book && N.sign(w)) n = /%$/.test(w) ? w : N.show(String(v), /:/.test(w) ? { k: "dur" } : nf && nf.k === "cur" ? nf : null) || w; else if (/%$/.test(t0)) n = book && per0(t0, eu) === v ? t0 : null; else if (PLAIN.test(t0)) n = Math.abs(F.figure(oi) - v) <= 1e-9 * Math.max(1, Math.abs(v)) ? F.called(oi) : null;
          if (n !== null && N.sign(n)) { this.face = 1; return n; } }
        if (!F) { if (!book || v == null || (kept && !signIn(w))) return w; if (kept) KW[oi] = w; return /%$/.test(w) ? pct1(w) : kept || nf ? String(v) : w; }
        var t = W[oi]; if (!t || v == null) return w; if (/%$/.test(t)) return per0(t, eu) !== v ? w : book ? pct1(t) : t; var x = figure(t, eu, unit ? unitAt(t) : ""); return x !== null && entire(x) === v ? t : w; },
        shows: function (oi, w) { if (sheet && !F && H.form && H.form.k === "cur" && /,/.test(w) && N.sign(w)) return figW(N.fig(w), H.form); if (!F) return !H.bare || !PLAIN.test(w) ? w : H.form.k === "pct" ? String(+(number(w, false) * 100).toPrecision(15)) + "%" : /^(cur|dur)$/.test(H.form.k) ? figW(number(w, false), H.form) : w; var t = W[oi], n; if (!t) return w; n = F.name(oi); if (n === null || (w !== t && !(sheet && (w === n || w === F.called(oi))) && !(/%$/.test(t) && w === pct1(t)))) return w; FG[oi] = F.figure(oi); return n; },
        word: function (oi) { return KW[oi] || null; },      // what a cell with no sheet beside it says otherwise than its name ("25%", named 0.25): told beside the name, so called a figure again it is 25
        fig: function (oi) { var x = FG[oi]; return x === undefined ? null : x; },
        under: F && F.under,
        put: function (oi, w) { var i = F ? F.line(oi) : -1; if (i < 0 || (F.under && F.under.has(oi)) || d.typed[i][F.c] === w) return; if (!TN) TN = d.typed.slice(); if (TN[i] === d.typed[i]) TN[i] = TN[i].slice(); TN[i][F.c] = w; } };
    };
    var toMonth = Object.keys(kinds).filter(function (k) { return kinds[k] === "month" && k !== "month"; })[0];
    d.cols.forEach(function (k) { inUse[k] = 1; });
    d.cols.forEach(function (k) {
      var kind0 = pgKind(d, k), now = kinds[k] || (d.avg && d.avg.indexOf(k) >= 0 ? "avg" : kind0);
      if (k === "month" && toMonth && now === "month") now = "dim";
      var to = now === "avg" ? "sum" : now;
      if (now !== (d.avg && d.avg.indexOf(k) >= 0 ? "avg" : kind0) || (kinds[k] && has(pgPer(d), k))) { chosen[d.labels[k]] = now; theirs.push(k); }      // from now on it is the person's, and no act on its form touches it (step R-Total-2)
      if (to === "off") return;
      var key = k;
      if (to !== kind0) { if (to === "month") key = "month"; else do { key = to === "sum" ? "m" + nm++ : "d" + nd++; } while (inUse[key] || has(d.keys || {}, key)); inUse[key] = 1; }
      rename[k] = key; cols.push(key); kd[key] = to; labels[key] = d.labels[k]; if (now === "avg") avg.push(key);
      var H = (d.was || {})[k] || {}, keep = {};
      if (to !== "dim" && (H.older || (kind0 === "dim" && (face[k] === 0 || face[k] === 2 || face[k] === 3)))) keep.older = H.older || face[k] || 1; if (to === "dim" && H.older) face[key] = H.older > 1 ? H.older : 0;      // which way its names go stays with it while it is no grouping
      if (to === kind0) { if (has(d.was || {}, k) && (to !== "sum" || d.was[k].words || d.was[k].older)) was[key] = d.was[k]; return; }      // how it was written before stays with it while it is no figure
      if (to !== "dim" && H.words) keep.words = 1;      // words by itself, whatever it is called: the next file is read so too (`ownFig`, `ownDays`)
      if (to !== "sum") ["form", "unit", "worn"].forEach(function (x) { if (H[x]) keep[x] = H[x]; });
      var at = d.cols.indexOf(k), tail = "~" + k, any = false, beside = false, held = objs.some(function (o) { return typeof o[tail] === "number"; }), TY = typedOf(k, H), wrote = function (t) { return typeof t !== "number" ? null : H.days && has(H.days, String(t)) ? H.days[String(t)] : H.words ? dayW(t) : null; };      // a day as its cell wrote it before it was the month
      if (kind0 === "sum") { var f0 = (d.forms || {})[k], u0 = (d.unit || {})[k], c0 = (((d.look || {}).wear || {})[k] || {}).nf; if (f0) keep.form = f0; if (u0) keep.unit = u0; if (c0) keep.worn = c0; }      // the file's own form, which says what its figures are worth, and apart from it the one a person chose, which only draws them (F334)
      if (to !== "sum" && keep.form && (H.bare || (kind0 === "sum" && book))) keep.bare = 1;
      if (Object.keys(keep).length) was[key] = keep;
      if (to === "dim" && kind0 === "month") {      // its days stay where they stand, after the row's columns; a cell that holds words and no day, or a day that was a word before, is named by its words
        objs.forEach(function (o, oi) { var w = wrote(o[tail]); if (w === null) return; o[tail] = w; TY.put(oi, w); });
        var dayed = objs.some(function (o) { return typeof o[tail] === "number"; });
        objs.forEach(function (o) { var v = o[k], t = o[tail]; o[k] = typeof t === "string" ? (named0(text(t)) || "Not given").slice(0, 120) : v ? monW(v) : "Not given"; if (!dayed && typeof t === "string") o[tail] = toldIn(t); any = any || o[tail] != null; });
        if (!any && days.indexOf(k) >= 0) days.splice(days.indexOf(k), 1); return;
      }
      // every cell's own words, as the sheet shows them: read by the reader's rules for the kind chosen, and kept wherever that kind would write them otherwise
      var say = says ? says(d.look ? Object.assign({}, d, { look: null }) : d, k) : function (v, r) { var t = r[d.cols.length + (d.said || []).indexOf(k)]; return (d.said || []).indexOf(k) >= 0 && t != null ? String(t) : v == null ? "" : kind0 === "dim" ? (d.dims[k][v] === "Not given" ? "" : String(d.dims[k][v])) : String(v); };
      var W = objs.map(function (o, oi) { var w = wrote(o[tail]), r = d.rows[oi]; if (w !== null) { o[tail] = w; TY.put(oi, w); return w; } w = say(r[at], r); return kind0 === "sum" ? (to === "dim" ? TY.read(oi, r[at], w, o[tail] != null) : w) : to === "sum" ? TY.shows(oi, w) : w; }), full;
      if (TY.under && kind0 === "sum" ? to !== "sum" : TY.under && to === "sum") TY.under.forEach(function (o, oi) { W[oi] = to === "sum" ? "" : W[o]; });      // called a name, what is written in a merged cell counts for each row it covers; called a figure, once (step FF2)
      full = W.filter(function (w) { return w !== ""; });
      if (to === "sum") {
        var eu = european(full), U = unitsOf(full), FF = figForm(eu); full.forEach(function (w) { FF.cell(w, signIn(w), null); });
        var form = H.form || FF.end(false).form, unit = U.unit, write = function (v, f) { return figW(v, f, form || null); }; if (H.worn) worn[key] = H.worn;
        // two currencies are no sum, whoever calls them a figure: each cell keeps its words and the column says why (step RD1, F286)
        var CC = coinsOf(full).codes; if (CC.length > 1) { blends[key] = { u: coinSaid(CC), w: W.map(function (w) { return w === "" ? null : w; }) }; words[key] = []; objs.forEach(function (o, oi) { o[k] = null; o[tail] = W[oi] === "" ? null : W[oi]; any = any || o[tail] != null; }); (was[key] = was[key] || {}).words = 1; if (any && days.indexOf(k) < 0) days.push(k); return; }
        words[key] = []; if (form) forms[key] = form; if (unit) units[key] = U.said[0];      // two units in one column: no cell of them is a figure, each keeps its words (step SV1)
        objs.forEach(function (o, oi) {
          var w = W[oi], x = w === "" ? null : TY.fig(oi); if (x === null && w !== "") x = figure(w, eu, unit); if (x === null && /%\s*$/.test(w)) x = number(w.replace(/%\s*$/, ""), eu); if (x === null && w !== "") x = asForm(w, form && /^(dur|frac|sci)$/.test(form.k) ? form : TY.form);
          if (x === null && w !== "" && text(w) !== null) words[key].push(oi);      // words where a figure was asked for (step DC2): no value, and the column's card says how many
          o[k] = x === null ? null : entire(x); o[tail] = ownFig(w, o[k], TY.form || form, write); any = any || o[tail] != null; beside = beside || (x !== null && o[tail] != null);
        });
        if (!H.form && (beside || !/^(sum|avg)$/.test(colKind(d.labels[k], full, full, false).kind))) (was[key] = was[key] || {}).words = 1;
      } else if (to === "month") {
        var dfk = dayFirst(full), list = [], DO;
        objs.forEach(function (o, oi) {
          var w = W[oi], t; if (typeof o[tail] === "number") { o[k] = (kind0 === "dim" ? month(o[k], null, dfk) : null) || month(w, null, dfk) || ""; any = true; return; }      // a day the reader kept stays the day
          t = w === "" ? null : ownSlot(w, dfk); if (typeof t === "number") list.push([oi, t, w]);      // a day stays the day (step IN2), and how it was written is remembered for the way back
          o[k] = (w === "" ? null : month(w, null, dfk)) || ""; o[tail] = t; any = any || t != null;
        });
        DO = ownDays(list); Object.keys(DO.rows).forEach(function (oi) { objs[oi][tail] = W[oi]; }); if (DO.days) (was[key] = was[key] || {}).days = DO.days;      // one day written two ways, or more days than can be kept beside the column: those cells keep their words in the row instead
        if (DO.days || (kind0 === "dim" && !held && !colKind(d.labels[k], full, full, true).dated)) (was[key] = was[key] || {}).words = 1;
      } else {      // a figure made a grouping: named as its cell is written; where its cells are dates, by their months with the day after the row's columns, as the reader has a second date
        var KD = mayDate(d.labels[k], full) ? colKind(d.labels[k], full, full, false) : { dated: false, df: null };
        objs.forEach(function (o, oi) {
          var w = W[oi], m = KD.dated && w !== "" ? month(w, null, KD.df) : null, t = w === "" ? null : m ? slot(w, KD.df) : TY.word(TY.under && TY.under.has(oi) ? TY.under.get(oi) : oi) || toldIn(w);
          if (m && (t == null ? "" : typeof t === "number" ? dayW(t) : t) !== w) { m = null; t = toldIn(w); }      // a date written otherwise than the app writes a day stays the words it is
          o[k] = (m || named0(text(w)) || "Not given").slice(0, 120); o[tail] = t; any = any || t != null;
        });
        if (TY.face) { var l1 = Array.from(new Set(objs.map(function (o) { return o[k]; }))), t1 = P.names.one(l1, []), of1 = new Map(l1.map(function (t, i) { return [t, t1[i]]; })); face[key] = 1; if (l1 = P.names.look(t1)) face["~" + key] = l1; objs.forEach(function (o) { o[k] = of1.get(o[k]); }); }
      }
      if (any && days.indexOf(k) < 0) days.push(k); if (!any && days.indexOf(k) >= 0) days.splice(days.indexOf(k), 1);
    });
    if (!cols.some(function (k) { return kd[k] === "dim" || kd[k] === "month"; })) throw Unreadable("A page needs something to group its rows by: keep one grouping or the month.");
    var moved = objs.map(function (o) { var x = {}; Object.keys(rename).forEach(function (k) { x[rename[k]] = o[k]; }); days.forEach(function (k) { x["~" + rename[k]] = o["~" + k]; }); return x; });
    var data = pgPack({ was: d, title: d.title, source: d.source, said: days.map(function (k) { return rename[k]; }) }, cols, kd, labels, moved);
    PG_CARRY.forEach(function (k) { if (d[k] != null) data[k] = d[k]; });
    if (Object.keys(was).length) data.was = was; else delete data.was; faceSet(data, face, !!d.face);
    if (Object.keys(worn).length) { var LW = Object.assign({}, (d.look || {}).wear); Object.keys(worn).forEach(function (k) { LW[k] = Object.assign({}, LW[k], { nf: worn[k] }); }); data.look = Object.assign({}, d.look, { wear: LW }); }      // the form a person chose comes back with the figures
    if (d.names) { data.names = {}; Object.keys(d.names).forEach(function (k) { data.names[rename[k] || k] = d.names[k]; }); }      // a rename follows its column to its new key (step DA3h)
    // what is kept by a column's key follows it to its new key (step DC2): the rows of words, the count of cells changed by hand, new and missing columns
    var ws = Object.assign(pgKeyed(d.words, rename), words); Object.keys(ws).forEach(function (k) { if (data.sums.indexOf(k) < 0) delete ws[k]; }); if (Object.keys(ws).length) data.words = ws;
    // how a figure is written, its unit and what two units say follow the column too, and a column made a figure says its own (step HF4): the kind of one column never takes the money or the per cent off another
    [["mixed", blends], ["unit", units], ["forms", forms]].forEach(function (q) { var w = q[0], mx = Object.assign(pgKeyed(d[w], rename), q[1]); Object.keys(mx).forEach(function (k) { if (data.sums.indexOf(k) < 0) delete mx[k]; }); if (Object.keys(mx).length) data[w] = mx; });
    if (d.source && (d.source.fresh || d.source.missing || (d.source.edits && d.source.edits.by))) {
      var sr = data.source = Object.assign({}, d.source); ["fresh", "missing"].forEach(function (w) { if (sr[w]) sr[w] = sr[w].map(function (k) { return rename[k]; }).filter(function (k) { return k; }); });
      if (sr.edits && sr.edits.by) sr.edits = Object.assign({}, sr.edits, { by: pgKeyed(sr.edits.by, rename) });
    }
    if (d.typed) data.typed = TN || d.typed;
    if (d.reads) data.reads = d.reads;
    Object.keys(rename).forEach(function (k) { if (rename[k] !== k) (data.keys = Object.assign({}, data.keys))[k] = rename[k]; });      // where a column went, for a formula of another source (step FS2)
    if (d.sheet) data.sheet = d.sheet;                                   // a handmade sheet's formulas and look stay with its figures (step DA4a2)
    if (avg.length) data.avg = avg;
    if (theirs.some(function (k) { return has(pgPer(d), k); })) { var PR = Object.assign({}, pgPer(d)); theirs.forEach(function (k) { delete PR[k]; }); data.look = Object.assign({}, data.look, { per: PR }); if (!Object.keys(PR).length) delete data.look.per; if (!Object.keys(data.look).length) delete data.look; }
    if (Object.keys(chosen).length) data.kinds = chosen; else delete data.kinds;
    return keepGiven(d, data);
  }
  // ---- reading in parts (the owner chose "read large files in parts": "a very large upload is read a piece at a time, not
  // refused and not freezing the tab"). A file handed over as itself (a Blob) is read a piece at a time: text is decoded piece
  // by piece and cut into lines as it comes, a workbook's sheets are unpacked as a stream and read row by row, so the whole
  // file is never one buffer or one string. The tables are then given to the same job as a file read whole. Where a worker can
  // be started, all of it runs there and only the result comes back, so the page goes on answering; where it cannot (a page
  // that forbids workers), the same reading runs here. Nothing is decided: the tables are word for word those readFile gives
  // (the walkthrough reads every untidy test file both ways, in pieces of a few bytes, and compares).
  var PIECE = 4194304, STOP = null, CACHE = null, CACHE_T = null, STEP = null;
  function isBlob(x) { return typeof Blob !== "undefined" && x instanceof Blob; }
  function run(id, name, src, map) {
    if (isBlob(src)) return inParts(id, name, src, map);
    return Promise.resolve().then(function () { return readFile(name, src); }).then(function (f) { var r0 = ruledNow(); if (src && src.length > READ_HERE) didPart("readHere"); var r = JOBS[id](name, f, map); ruledDid(r0, ruledNow()); return r; }).then(function (r) { forgetCells(); return r; }, function (e) { forgetCells(); throw e; });
  }
  // what a reading cost, counted for the budgets (step HF8; tools/perf/bigsave.js): `cellRule` a cell's rule worked out, `cellAsk` one asked (the page's ledger, also of what the reading worker did:
  // it says its counts with its answer); `readHere`: a text of more than `READ_HERE` bytes read on the page's own thread, where the page stands still meanwhile
  var READ_HERE = 2097152;
  function ruledNow() { return { worked: RULED.worked, asked: RULED.asked }; }
  function ruledDid(a, b) { try { var d = PORTAL.ledger && PORTAL.ledger.done; if (d && a && b) { d.cellRule = (d.cellRule || 0) + (b.worked - a.worked); d.cellAsk = (d.cellAsk || 0) + (b.asked - a.asked); } } catch (e) {} }
  function piece() { var n = PORTAL.ingest && +PORTAL.ingest.piece; return n > 0 ? n : PIECE; }
  function halted() { var e = new Error("Reading was stopped. Nothing was changed."); e.unreadable = true; e.cancelled = true; return e; }
  function tell(s) { var f = STEP || (NOWIN && NOWIN.here && NOWIN.say) || (PORTAL.ingest && PORTAL.ingest.progress); if (typeof f === "function") try { f(s); } catch (e) {} }
  // each file handed over is known by itself, not by its name and size: two files of one name never share what was read
  var BLOBS = typeof WeakMap !== "undefined" ? new WeakMap() : null, BLOB_N = 0;
  function idOf(blob) { if (!BLOBS) return ++BLOB_N; var k = BLOBS.get(blob); if (!k) { k = ++BLOB_N; BLOBS.set(blob, k); } return k; }
  // the same text, held by itself: a piece of a large text would otherwise keep the whole piece in memory; a value that comes
  // back (a country, a month, a type) is kept once per column
  function interner() {
    var maps = [];
    return function (k, s) {
      if (typeof s !== "string") return s;
      var m = maps[k] || (maps[k] = new Map()), v = m.get(s);
      if (v !== undefined) return v;
      v = s.length > 12 ? (" " + s).slice(1) : s;
      if (m.size < 20000) m.set(v, v);
      return v;
    };
  }
  // delimited(), fed a piece at a time: the same states (in quotes or not, the cell, the row), so the same rows. The last
  // character of a piece waits for the next one, which says whether a quote is doubled or a \r is followed by \n.
  function lines(d) {
    var rows = [], row = [], cell = "", q = false, carry = "", keep = interner();
    var SPECIAL = new RegExp('["\\r\\n' + (d === "\t" ? "\\t" : d === "|" ? "\\|" : d) + "]", "g");
    function put() { row.push(keep(row.length, cell)); cell = ""; }
    function brk(t) { for (var x = t.indexOf("\n"); x >= 0; x = t.indexOf("\n", x + 1)) (rows.gap || (rows.gap = [])).push(rows.length + 1); return t; }      // as `delimited` counts them
    function endRow() { put(); if (row.length > 1 || row[0] !== "") rows.push(row); else (rows.gap || (rows.gap = [])).push(rows.length); row = []; }
    rows.sep = d;
    function eat(s, last) {
      s = carry + s; carry = "";
      var n = s.length, lim = last ? n : n - 1, i = 0, j, m, c;
      while (i < lim) {
        if (q) {
          j = s.indexOf('"', i);
          if (j < 0 || j >= lim) { cell += brk(s.slice(i, lim)); i = lim; break; }
          cell += brk(s.slice(i, j));
          if (j + 1 < n && s.charAt(j + 1) === '"') { cell += '"'; i = j + 2; } else { q = false; i = j + 1; }
        } else {
          SPECIAL.lastIndex = i; m = SPECIAL.exec(s); j = m ? m.index : -1;
          if (j < 0 || j >= lim) { cell += s.slice(i, lim); i = lim; break; }
          cell += s.slice(i, j); c = s.charAt(j); i = j + 1;
          if (c === '"') q = true;
          else if (c === d) put();
          else { if (c === "\r" && i < n && s.charAt(i) === "\n") i++; endRow(); }
        }
      }
      carry = s.slice(i);
    }
    return { push: function (s) { eat(s, false); }, end: function () { eat("", true); endRow(); return rows; } };
  }
  // A Blob a piece at a time: each(bytes, the last piece?) for every piece, in order
  function pieces(blob, from, each) {
    var size = blob.size, n = piece();
    function next(at) {
      if (STOP) return Promise.reject(halted());
      if (at >= size) return Promise.resolve();
      return blob.slice(at, Math.min(size, at + n)).arrayBuffer().then(function (buf) {
        var end = Math.min(size, at + n); each(new Uint8Array(buf), end >= size); tell({ phase: "read", done: end, total: size });
        return next(end);
      });
    }
    return next(from);
  }
  function whole(name, blob) { return blob.arrayBuffer().then(function (buf) { if (STOP) throw halted(); tell({ phase: "read", done: blob.size, total: blob.size }); return readFile(name, new Uint8Array(buf)); }); }
  var LONG = '<script type="application/json" id="sed-data">';
  // Text read in parts: decoded as decode() decodes it (its mark, UTF-16 by its zeros, UTF-8, failing that Windows-1252) and
  // cut into rows as delimited() cuts it. Only plain delimited text is read so: JSON, a page's own export and an HTML table
  // are read whole (in the worker all the same), so readFile's choice between them stays exactly as it is.
  function textParts(name, blob) {
    var size = blob.size;
    return blob.slice(0, Math.min(size, 65536)).arrayBuffer().then(function (buf) {
      var b = new Uint8Array(buf);
      if (size === 0) throw Unreadable("This file is empty.");
      if (starts(b, OLD)) return blob.arrayBuffer().then(function (all1) { return readFile(name, new Uint8Array(all1)); });      // the old spreadsheet format, a workbook locked with a password: said at once
      if (starts(b, [0x25, 0x50, 0x44, 0x46])) return readFile(name, b);      // a PDF too
      var enc = "utf-8", skip = 0, fatal = true, i, n = Math.min(size, 2000), odd = 0, even = 0;
      if (b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf) { skip = 3; fatal = false; }
      else if (b[0] === 0xff && b[1] === 0xfe) { enc = "utf-16le"; skip = 2; fatal = false; }
      else if (b[0] === 0xfe && b[1] === 0xff) { enc = "utf-16be"; skip = 2; fatal = false; }
      else if (n >= 4) {
        for (i = 0; i < n; i++) if (b[i] === 0) { if (i % 2) odd++; else even++; }
        if (odd * 10 > n * 3 && even * 10 < n) { enc = "utf-16le"; fatal = false; }
        else if (even * 10 > n * 3 && odd * 10 < n) { enc = "utf-16be"; fatal = false; }
      }
      var isJson = /\.json$/.test(name.toLowerCase());
      function pass(enc, fatal) {                                    // -> the rows, or "whole" when the text must be read whole
        var dec = fatal ? new TextDecoder(enc, { fatal: true, ignoreBOM: true }) : new TextDecoder(enc), head = "", p = null, tail = "", go = "";
        function feed(t, last) {
          if (go) return;
          var look = (tail + t).toLowerCase();
          if (look.indexOf("<table") >= 0 || (tail + t).indexOf(LONG) >= 0) { go = "whole"; return; }      // an HTML table or a page's own export, wherever it stands
          tail = (tail + t).slice(-LONG.length);
          if (!p) {
            head += t; if (head.length < 20000 && !last) return;
            var start = clean(head.slice(0, 200)).slice(0, 1);
            if (isJson || start === "{" || start === "[" || /<html\b|<!doctype/i.test(head.slice(0, 2000))) { go = "whole"; return; }
            p = lines(delimiter(head)); p.push(head); head = "";
            return;
          }
          p.push(t);
        }
        return pieces(blob, skip, function (bytes, last) { if (go) return; feed(dec.decode(bytes, { stream: !last }), last); }).then(function () {
          if (go) return go;
          if (!p) feed("", true); if (go) return go;
          return p.end();
        });
      }
      return pass(enc, fatal).then(null, function (e) {
        if (e && (e.cancelled || e.unreadable)) throw e;
        if (fatal && e instanceof TypeError) return pass("windows-1252", false);      // not UTF-8 after all: the whole text again as Windows-1252
        throw e;
      }).then(function (rows) { return rows === "whole" ? whole(name, blob) : ["text", [rows], {}]; });
    });
  }
  // A workbook read in parts: its table of contents from the end of the file, then each part it needs unpacked as a stream.
  // A sheet is cut after its last complete row and read by sheet(), so its rows are the ones sheet() finds in the whole.
  function xlsxParts(blob) {
    if (typeof DecompressionStream === "undefined") return Promise.reject(Unreadable("This browser cannot open Excel files. Save the sheet as CSV and choose that file."));
    var size = blob.size, from = Math.max(0, size - 66022), files = {}, done = 0;
    return blob.slice(from).arrayBuffer().then(function (buf) {
      var t = new Uint8Array(buf), v = new DataView(buf), end = -1, i;
      for (i = t.length - 22; i >= 0 && from + i >= size - 66000; i--) if (v.getUint32(i, true) === 0x06054b50) { end = i; break; }
      if (end < 0) throw 0;
      var count = v.getUint16(end + 10, true), at = v.getUint32(end + 16, true);
      return blob.slice(at, from + end).arrayBuffer().then(function (cb) {
        var c = new DataView(cb), o = 0;
        for (i = 0; i < count; i++) {
          if (c.getUint32(o, true) !== 0x02014b50) throw 0;
          var nameLen = c.getUint16(o + 28, true), nm = new TextDecoder("utf-8").decode(new Uint8Array(cb, o + 46, nameLen));
          files[nm] = { method: c.getUint16(o + 10, true), size: c.getUint32(o + 20, true), local: c.getUint32(o + 42, true) };
          o += 46 + nameLen + c.getUint16(o + 30, true) + c.getUint16(o + 32, true);
        }
      });
    }).then(null, function () { throw Unreadable(NOT_BOOK); }).then(function () {
      var total = 0; Object.keys(files).forEach(function (k) { total += files[k].size; });
      // a part of the workbook as text, a piece at a time: take(text, the last piece?)
      function open(nm, take) {
        var f = files[nm];
        return blob.slice(f.local, f.local + 30).arrayBuffer().then(function (h) {
          var hv = new DataView(h), start = f.local + 30 + hv.getUint16(26, true) + hv.getUint16(28, true), raw = blob.slice(start, start + f.size);
          if (f.method !== 0 && f.method !== 8) throw 0;
          // (step HF5) a part never holds more than a piece: what the browser hands in one go is cut there, so the checks that read in pieces of a few bytes end a part inside a row, a cell and a word of a workbook too
          var s = raw.stream().pipeThrough(new TransformStream({ transform: function (ch, ctl) { for (var n = piece(), o = 0, part; o < ch.length; o += n) { part = o || ch.length > n ? ch.subarray(o, o + n) : ch; done += part.length; tell({ phase: "read", done: Math.min(done, size), total: Math.max(total, 1) }); ctl.enqueue(part); } } }));      // (how far the reading is, is said a piece at a time: a check counts the pieces by it)
          if (f.method === 8) s = s.pipeThrough(new DecompressionStream("deflate-raw"));
          var rd = s.getReader(), dec = new TextDecoder("utf-8");
          function pump() {
            return rd.read().then(function (r) {
              if (STOP) { try { rd.cancel(); } catch (e) {} throw halted(); }
              if (r.done) { take(dec.decode(), true); return; }
              take(dec.decode(r.value, { stream: true }), false); return pump();
            });
          }
          return pump();
        });
      }
      function text(nm) { var out = []; return open(nm, function (t) { out.push(t); }).then(function () { return out.join(""); }); }
      // the elements of one kind in a stream of XML (rows of a sheet, strings of the shared table): cut after the last whole one
      function each(nm, tag, read) {
        var buf = "", END = new RegExp("</" + NS + tag + ">$");
        function cut(last) {
          if (last) { if (buf) read(buf); buf = ""; return; }
          var k = buf.length, at = -1;
          while ((k = buf.lastIndexOf(tag + ">", k - 1)) >= 0) { if (END.test(buf.slice(Math.max(0, k - 40), k + tag.length + 1))) { at = k + tag.length + 1; break; } if (k === 0) break; }
          if (at > 0) { read(buf.slice(0, at)); buf = buf.slice(at); }
        }
        return open(nm, function (t, last) { buf += t; if (buf.length >= piece() || last) cut(last); });
      }
      var SHEET = /^xl\/worksheets\/sheet([0-9]+)\.xml$/, names = Object.keys(files).filter(function (n) { return SHEET.test(n); }).sort(function (x, y) { return SHEET.exec(x)[1] - SHEET.exec(y)[1]; });
      if (!names.length) throw Unreadable("This file is not an Excel workbook (.xlsx): no sheet was found in it.");
      function titles() {
        if (!files["xl/workbook.xml"]) return Promise.resolve({});
        return Promise.all([text("xl/workbook.xml"), files["xl/_rels/workbook.xml.rels"] ? text("xl/_rels/workbook.xml.rels") : ""]).then(function (x) { return sheetNames(x[0], x[1]); }).then(null, function () { return {}; });
      }
      var shared = [], tables = [], bs = {}, fm = null;
      return beside(names, function (n) { return !!files[n]; }, text).then(function (x) { bs = x; return bookForms(files, text); }).then(function (x) { fm = x; }).then(function () { return files["xl/sharedStrings.xml"] ? each("xl/sharedStrings.xml", "si", function (xml) { var got = strings(xml); for (var i = 0; i < got.length; i++) shared.push(got[i]); }) : null; }).then(function () {
        var k = 0;
        function next() {
          if (k >= names.length) return Promise.resolve();
          var rows = [], keep = interner(); tables.push(rows); rows.fx = []; rows.dy = []; rows.no = []; rows.wk = {}; rows.mg = [];
          return each(names[k++], "row", function (xml) {
            // (step MS1b) every piece keeps its rows' own numbers: a piece cannot know whether a later one holds a formula; a piece's formulas stand by their rows' places in the whole list
            var had = Object.keys(rows.nf = rows.nf || {}), got = sheet(xml, shared, true, fm, rows.nf, rows.no.length ? rows.no[rows.no.length - 1] : -1), base = rows.length, q;
            // (step HF5, point F406) a per cent first met in this part says of the plain figures of that column in the earlier parts too that they are none, as it does of those before it in its own part
            Object.keys(rows.nf).forEach(function (c) { var x = rows.nf[c].x, mine; if (had.indexOf(c) >= 0 || rows.nf[c].k.charAt(0) !== "p" || !base) return; mine = Array.from(x); x.clear(); for (q = 0; q < base; q++) if (isNum(rows[q][c])) x.set(rows[q], ""); mine.forEach(function (e) { x.set(e[0], e[1]); }); }); rows.tm = rows.tm || {}; Object.keys(got.tm).forEach(function (c) { rows.tm[c] = (rows.tm[c] || 0) + got.tm[c]; }); rows.hidR = (rows.hidR || 0) + got.hidR; rows.hidC = (rows.hidC || []).concat(got.hidC);
            for (q = 0; q < got.mg.length; q++) rows.mg.push(got.mg[q]);
            for (q = 0; q < (got.no || []).length; q++) rows.no.push(got.no[q]); for (q = 0; q < got.fx.length; q++) { got.fx[q][0] += base; rows.fx.push(got.fx[q]); } for (q = 0; q < (got.dy || []).length; q++) { got.dy[q][0] += base; rows.dy.push(got.dy[q]); } Object.keys(got.wk).forEach(function (c) { for (q = 0; q < got.wk[c].length; q += 2) worn(rows.wk, c, got.wk[c][q] + base, got.wk[c][q + 1]); });      // (a piece that holds no row has no numbers)
            got.forEach(function (r) { for (var c = 0; c < r.length; c++) if (typeof r[c] === "string") r[c] = keep(c, r[c]); rows.push(r); });
          }).then(next);
        }
        return next();
      }).then(titles).then(function (by) {
        return ["xlsx", listed(names, tables, by, bs), {}];
      }).then(null, function (e) { throw e && e.unreadable ? e : Unreadable(NOT_BOOK); });
    });
  }
  function fileParts(name, blob) {
    if (blob.size === 0) return Promise.reject(Unreadable("This file is empty."));
    return blob.slice(0, 90).arrayBuffer().then(function (b) { if (openDoc(new Uint8Array(b))) throw Unreadable(OTHER); return starts(new Uint8Array(b), [0x50, 0x4b]) ? xlsxParts(blob) : textParts(name, blob); });
  }
  // Here: the tables of the last file read in parts are kept a little while, so a second job on the same file (a match
  // of the columns) does not read it again
  function here(id, name, blob, map, key) {
    if (CACHE_T) { clearTimeout(CACHE_T); CACHE_T = null; }
    STOP = null;
    var got = map && map.kept ? Promise.resolve(keptIn(map.kept)) : CACHE && CACHE.key === key ? Promise.resolve(CACHE.f) : (CACHE = null, fileParts(name, blob).then(function (f) { CACHE = { key: key, f: f }; return f; }));
    return got.then(function (f) { tell({ phase: "build" }); return JOBS[id](name, f, map); }).then(function (r) { forgetSoon(); forgetCells(); return r; }, function (e) { forgetSoon(); forgetCells(); throw e; });
  }
  function forgetSoon() { if (CACHE_T) clearTimeout(CACHE_T); CACHE_T = setTimeout(function () { CACHE = null; CACHE_T = null; }, 120000); }
  // The worker: this very script, started a second time beside the page. One job at a time; it is stopped after two minutes
  // without one, which frees what it held. A page that forbids workers reads here instead (the walkthrough checks both).
  var W = null, W_T = null, WHERE = "";
  function plainErr(e) { return { message: e && e.message ? e.message : String(e), name: e && e.name || "", unreadable: !!(e && e.unreadable), cancelled: !!(e && e.cancelled), match: e && e.match || null }; }
  function fromErr(o) { var e = new Error(o.message); e.unreadable = o.unreadable; if (o.cancelled) e.cancelled = true; if (o.match) e.match = o.match; if (o.name === "RangeError") e.name = "RangeError"; return e; }
  function worker() {
    if (W === false || (PORTAL.ingest && PORTAL.ingest.worker === false)) return Promise.resolve(null);
    if (W) return Promise.resolve(W);
    return new Promise(function (ok) {
      var src = typeof document !== "undefined" && document.getElementById("shell-ingest"), w, url, settled = false;
      function no() { if (settled) return; settled = true; try { if (w) w.terminate(); } catch (e) {} try { if (url) URL.revokeObjectURL(url); } catch (e) {} W = false; ok(null); }
      if (!src || typeof Worker === "undefined" || typeof URL === "undefined" || !URL.createObjectURL) { no(); return; }
      try { url = URL.createObjectURL(new Blob(["var PORTAL = " + JSON.stringify({ company: { terms: (PORTAL.company || {}).terms || {} } }).replace(/</g, "\\u003c") + ";\nPORTAL.words = " + (PORTAL.words ? String(PORTAL.words) : "null") + ";\n" + (PORTAL.code ? PORTAL.code("shell-ingest") : src.textContent)], { type: "text/javascript" })); w = new Worker(url); } catch (e) { no(); return; }
      var t = setTimeout(no, 5000);
      w.onmessage = function (ev) { if (settled || !ev.data || !ev.data.ready) return; settled = true; clearTimeout(t); W = { w: w, url: url, job: null }; w.onmessage = heard; w.onerror = broke; ok(W); };
      w.onerror = function () { clearTimeout(t); no(); };
    });
  }
  function heard(ev) {
    var q = W && W.job, m = ev.data || {}; if (!q) return;
    if (m.step) { if (typeof q.say === "function") try { q.say(m.step); } catch (e) {} else tell(m.step); return; }
    W.job = null; idleSoon();
    if (m.error) q.no(fromErr(m.error));
    else { if (m.ruled) ruledDid(m.ruled[0], m.ruled[1]); var got = m.done; if (got && m.match) Object.defineProperty(got, "match", { value: m.match, enumerable: false }); q.ok(got); }
  }
  function broke(ev) {                                               // the worker stopped (out of memory, as a rule): said in words, and a new one next time
    var q = W && W.job, m = ev && ev.message ? String(ev.message) : "";
    try { W.w.terminate(); URL.revokeObjectURL(W.url); } catch (e) {} W = null;
    if (q) { var e = new Error("The reader stopped while reading this file" + (m ? " (" + m + ")" : "") + ": it is too large for the memory of this device."); e.name = "RangeError"; q.no(e); }
  }
  function idleSoon() { if (W_T) clearTimeout(W_T); W_T = setTimeout(function () { if (W && !W.job) { try { W.w.terminate(); URL.revokeObjectURL(W.url); } catch (e) {} W = null; } }, 120000); }
  // One reading at a time, in the order they were asked (step HF8, decision 10016). The worker answers with no name on its answer, so a second large reading begun while the first still worked (a
  // Save while a copy or a file put away goes on) took the first one's answer as its own: the figures of the one stood in the other, and the first never ended. Each now waits for its turn,
  // gets its own answer, and tells how far it is to the one who asked it (`say`: who listened as it was asked). `LINE` those that wait, `NOWIN` the one that is read
  var LINE = [], NOWIN = null;
  function inParts(id, name, blob, map) {
    return new Promise(function (ok, no) {
      var q = { id: id, name: name, blob: blob, map: map, say: PORTAL.ingest && PORTAL.ingest.progress, off: false };
      q.ok = function (r) { turned(q); ok(r); }; q.no = function (e) { turned(q); no(e); };
      LINE.push(q); nextIn();
    });
  }
  function turned(q) { if (NOWIN === q) { NOWIN = null; setTimeout(nextIn, 0); } }
  function nextIn() {
    if (NOWIN || !LINE.length) return; var q = NOWIN = LINE.shift();
    worker().then(function (w) {
      if (q.off) return;      // stopped while the worker was starting
      WHERE = w ? "worker" : "page";
      if (!w) { var r0 = ruledNow(); q.here = true; if (q.blob.size > READ_HERE) didPart("readHere"); here(q.id, q.name, q.blob, q.map, idOf(q.blob)).then(function (r) { ruledDid(r0, ruledNow()); return r; }).then(q.ok, q.no); return; }      // no worker here: read on the page, in parts, and counted (step HF8)
      if (W_T) { clearTimeout(W_T); W_T = null; }
      w.job = q; w.w.postMessage({ id: q.id, name: q.name, blob: q.blob, map: q.map || null, piece: piece(), key: idOf(q.blob) });
    }).then(null, function (e) { if (W) W.job = null; q.no(e); });
  }
  // The reader's Cancel, of one reading and no other (step HF8, decision 10016): `who`, the one who listens to it (`say`, what `PORTAL.ingest.progress` was as it was asked). Its reading leaves the line, or the
  // worker that reads it is stopped, or the reading here stops at its next piece; every other one in the line goes on. With nobody named: the one that is read now. Nothing of his is read: nothing is stopped
  function stop(who) {
    LINE.filter(function (q) { return !!who && q.say === who; }).forEach(function (q) { LINE.splice(LINE.indexOf(q), 1); q.no(halted()); });
    var q = NOWIN; if (who && (!q || q.say !== who)) return; STOP = true; if (!q || q.here) return; q.off = true;
    if (W && W.job === q) { W.job = null; try { W.w.terminate(); URL.revokeObjectURL(W.url); } catch (e) {} W = null; } q.no(halted());
  }
  // inside the worker: the jobs the page sends, the steps of each, and its result or why it failed
  if (typeof document === "undefined" && typeof importScripts === "function" && typeof postMessage === "function") {
    STEP = (function () { var last = 0; return function (s) { var now = Date.now(); if (s.phase === "read" && s.done < s.total && now - last < 120) return; last = now; postMessage({ step: s }); }; })();
    onmessage = function (ev) {
      var q = ev.data || {}; if (q.piece) PIECE = q.piece;
      var r0 = ruledNow(); here(q.id, q.name, q.blob, q.map, q.key).then(function (got) { postMessage({ done: got, match: got && got.match || null, ruled: [r0, ruledNow()] }); }, function (e) { postMessage({ error: plainErr(e) }); });
    };
    postMessage({ ready: true });
  }
  // the files kept in this browser; kept before under the name dtc-portal-data, they are carried over once (then that store is removed)
  var DB = "portal.data", OLD_DB = "dtc-portal-data", STORE = "uploads", DBP = null;
  // Whose records these are, the end of every key: at a web address and in a file, this address's; inside the Claude artifact, where
  // every published version opens at an address of its own, the whole origin's, one place as the browser's small store is (step FX3)
  var IN_ART = typeof window !== "undefined" && !!(window.claude && window.claude.use), TAIL = "|" + (IN_ART ? "artifact" : typeof location !== "undefined" ? location.pathname : "");
  function keyOf(kind) { return (kind || "chargeback") + TAIL; }
  // A data source is kept in parts (step DA3p2a, decisions 9095 to 9099): the browser's store takes at most about 127 MB as one
  // value, so a record of the kind `page:<id>` is its head under the kind's key and each part (`PORTAL.sources.parts`: slices of
  // its rows, then of a long grouping) under `page:<id>#<n>|<path>`, a form no kind takes. Nobody above this file knows: `kept`
  // and `everything` give the record whole, `keep` and `restore` write it in parts, `forget` deletes them. A record kept before
  // (one value, its rows inside) reads as it is and is written in parts the next time it is kept.
  var PARTED = /^page:/, PART_KEY = /^(page:[^#|]+)#(\d+)$/;
  // a source's small summary for the home's tile goes with its head (step DA3p2b, the owner's DA3p2b-1: "Keep a small summary"),
  // made by the one rule from the whole record as it is kept (`tile`)
  function cutFor(kind, record) {
    var S = PORTAL.sources; if (!(S && S.parts && PARTED.test(kind || ""))) return { head: record, parts: [] };
    var whole = record && record.data && Array.isArray(record.data.rows), t = S.brief && whole ? S.brief(record.data) : null;
    // and its health (step DA5b): the two counts of its kept checks, by the record's own rule (PORTAL.sources.health), none where no check is kept
    var hl = S.health && whole ? S.health(record.data) : null;
    if (t || hl || (whole && record.health)) { var r2 = {}; Object.keys(record).forEach(function (k) { if (k !== "health" && (k !== "tile" || !t)) r2[k] = record[k]; }); if (t) r2.tile = t; if (hl) r2.health = hl; record = r2; }
    return S.parts(record);
  }
  function piecesOf(kind, head) { var S = PORTAL.sources; return S && S.pieces && PARTED.test(kind || "") ? S.pieces(head) : 0; }
  // the store says what it does with parts, as the engines count their work (PF11): `partPut` a part written, `partGet` one read
  function didPart(k) { try { if (PORTAL.ledger && PORTAL.ledger.did) PORTAL.ledger.did(k); } catch (e) {} }
  // (the store, a kind, its record): the head and each part put; the parts a smaller record no longer has deleted (their keys
  // alone are read, never a value).
  // A save that changes no row writes the head alone (step DA3p2d, decision 9146), decided here and never by the caller: the lists
  // a record is cut from (`PORTAL.sources.bulk`: its rows, a long grouping, a handmade sheet's cells) are the very lists this page
  // wrote or read as that kind's parts (HELD, by the rows' list itself, held weakly: no save changes a kept list in place, it hands
  // over a new one), and the head in the store still carries the mark of that writing (`rows.v`, given anew each time the parts
  // are written: another tab that wrote other rows since has left another mark). Then no part is read, cut or written: `headPut`
  // counts it. In any other case everything is written, as before. A record kept before this step has no mark, so its first save
  // writes it whole.
  var HELD = typeof WeakMap === "function" ? new WeakMap() : null;
  function heldAs(kind, of, v) { if (HELD && v && of.length) HELD.set(of[0], { kind: kind, of: of, v: v }); }
  // how a head says its record is cut (each { n, parts } in its place): equal for the head in the store and the head to write, or everything is written
  function cutsOf(head) {
    var d = (head && head.data) || {}, m = function (c) { return c && typeof c === "object" && !Array.isArray(c) ? [c.n, c.parts] : null; }, dm = d.dims && typeof d.dims === "object" ? d.dims : {};
    return JSON.stringify([m(d.rows), Object.keys(dm).map(function (g) { return m(dm[g]) && [g].concat(m(dm[g])); }).filter(Boolean), m(d.typed)].concat(["rows"].concat(PORTAL.sources.SHEET_LISTS).map(function (k) { return m(d.sheet && d.sheet[k]); })).concat(PORTAL.sources.MAPS.map(function (x) { var o = d[x] && typeof d[x] === "object" ? d[x] : {}; return Object.keys(o).map(function (g) { return m(o[g]) && [g].concat(m(o[g])); }).filter(Boolean); })));
  }
  function markOf(head) { var r = head && head.data && head.data.rows; return (r && typeof r.v === "string" && r.v) || ""; }
  // A source with earlier versions (step VS1; PORTAL.versions, read after the shell) is written by their rule, which shares the parts: `o` { was: the record as this page holds it, made: what the
  // save did }. Every write asks the head first, so no part a version still names is written over: where the rule has not come yet, nothing is written and `o.wait` says so
  function putParted(st, kind, record, then, o) {
    if (!PARTED.test(kind || "")) { putPlain(st, kind, record, then); return; }
    if (o.made && PORTAL.versions) { PORTAL.versions.put(st, VT, kind, record, o, then); return; }
    var q = st.get(keyOf(kind)); q.onsuccess = function () { var h = q.result, r = h && h.data && h.data.rows; if (!(h && h.made) && !(r && r.names)) putPlain(st, kind, record, then); else if (PORTAL.versions) PORTAL.versions.put(st, VT, kind, record, o, then); else o.wait = true; };
  }
  var VT = { get tail() { return TAIL; }, key: keyOf, cut: cutFor, mark: markOf, held: function (rows) { var h = HELD && HELD.get(rows); return h ? h.v : ""; }, did: didPart, drop: dropParts, tx: function (mode, fn, once) { return tx(mode, fn, once); } };
  // Whose writing a record in memory is of (step WB1b, after its second review): `when` of the record it was read from or written by, held weakly by its data; and the last writing of each kind this
  // window made. The record in the store is another window's where its `when` is neither: what that window saved is never written over by a copy that is behind (`keep` with `on`, `behind`)
  var WHENS = typeof WeakMap === "function" ? new WeakMap() : null, WROTE = {}, BEHIND = "behind";
  // the kinds whose last reading failed (step HF12; "none": the browser opened no database). A data source has its own guard (`behind`, and its rows said not to be read)
  var LOST = {}, NOTREAD = "This has not been read yet. It is still kept, and nothing was changed.";
  function unreadOf(kind) { return !LOST[kind] || PARTED.test(kind || "") ? null : new Error(LOST[kind] === "none" ? "This browser does not let the page keep files here (a private window, or storage switched off or full)." : NOTREAD); }
  function whenHeld(v) { if (WHENS && v && v.data && typeof v.data === "object") WHENS.set(v.data, String(v.when || "")); return v; }
  function isBehind(kind, h, data) { var w = WHENS && data ? WHENS.get(data) : undefined; return !!h && w !== undefined && String(h.when || "") !== w && String(h.when || "") !== WROTE[kind]; }
  // another tab is told that a record of files was kept (`portal.records-by`, this browser's alone): the kind, whose, when
  function tellAll(kind) { try { localStorage.setItem("portal.records-by", kind + " " + Math.random().toString(36).slice(2, 10)); } catch (e) {} }
  function versed() { return PORTAL.versions || !PORTAL.late ? Promise.resolve() : PORTAL.late.of("shell-versions"); }
  function putPlain(st, kind, record, then) {
    var c = cutFor(kind, record), parted = PARTED.test(kind || ""), S = PORTAL.sources, of = parted && S && S.bulk ? S.bulk(record) : [], h = HELD && of.length ? HELD.get(of[0]) : null;
    var all = function () {
      var v = c.parts.length ? Date.now().toString(36) + Math.random().toString(36).slice(2, 8) : "";
      if (v) c.head.data.rows.v = v;
      st.put(c.head, keyOf(kind)); c.parts.forEach(function (p, i) { st.put(p, kind + "#" + i + TAIL); didPart("partPut"); });
      if (parted) dropParts(st, kind, c.parts.length);
      if (then) then(of, v);
    };
    if (!(h && h.kind === kind && of.length === h.of.length && of.every(function (l, i) { return l === h.of[i]; }))) return all();
    var q = st.get(keyOf(kind));
    q.onsuccess = function () {
      var was = q.result; if (markOf(was) !== h.v || cutsOf(was) !== cutsOf(c.head)) return all();
      c.head.data.rows.v = h.v; st.put(c.head, keyOf(kind)); didPart("headPut");
    };
  }
  function dropParts(st, kind, from) {
    var q = st.getAllKeys(IDBKeyRange.bound(kind + "#", kind + "#\uffff"));
    q.onsuccess = function () { (q.result || []).forEach(function (k) { var s = splitKey(k), m = s && PART_KEY.exec(s.kind); if (m && s.tail === TAIL && m[1] === kind && +m[2] >= from) st["delete"](k); }); };
  }
  function opened(name) { return PORTAL.dbOpen(name, [STORE]); }      // the one opener of the browser's database (templates/dbopen.js, step EN11)
  function carry(d) {
    return opened(OLD_DB).then(function (o) {
      var old = o.d;
      if (o.made) { old.close(); try { indexedDB.deleteDatabase(OLD_DB); } catch (e) {} return; }
      return new Promise(function (ok) {
        var all = [], t = old.transaction(STORE, "readonly"), c = t.objectStore(STORE).openCursor();
        c.onsuccess = function () { var r = c.result; if (r) { all.push([r.key, r.value]); r["continue"](); } };
        t.oncomplete = function () {
          old.close(); if (!all.length) { try { indexedDB.deleteDatabase(OLD_DB); } catch (e) {} ok(); return; }
          var w = d.transaction(STORE, "readwrite"), ws = w.objectStore(STORE);
          all.forEach(function (x) { ws.put(x[1], x[0]); });
          w.oncomplete = function () { try { indexedDB.deleteDatabase(OLD_DB); } catch (e) {} ok(); }; w.onerror = w.onabort = function () { ok(); };
        };
        t.onerror = t.onabort = function () { try { old.close(); } catch (e) {} ok(); };
      });
    }, function () {});
  }
  // Inside the Claude artifact (step BX7, observation 432: "What happened to dashboards? They just vanished from my homepage"; step
  // FX3, the owner: "why is it getting replaced with default every time something is getting merged?") a record kept before FX3 stands
  // under the address of the version that wrote it. As the store opens, a kind whose newest copy (its `when`) stands under an address is
  // moved from there to the one place (TAIL), its parts with it. Nothing else is touched: an older copy under an address stays where it
  // is, never deleted unread, and goes only when the person removes that kind (`forget`) or restores a backup. The keys are read first;
  // values only of the kinds an address holds. Elsewhere (a web address, a file) each address keeps its own records, as before.
  function splitKey(k) { k = String(k); var i = k.lastIndexOf("|"); return i < 0 ? null : { key: k, kind: k.slice(0, i), tail: k.slice(i) }; }
  function follow(d) {
    if (!IN_ART) return Promise.resolve();
    return new Promise(function (ok) {
      var t, any = false; try { t = d.transaction(STORE, "readwrite"); } catch (e) { ok(); return; }
      var st = t.objectStore(STORE), q = st.getAllKeys();
      q.onsuccess = function () {
        var at = {}, away = {};
        (q.result || []).map(splitKey).forEach(function (s) { if (!s || PART_KEY.test(s.kind)) return; (at[s.kind] = at[s.kind] || []).push(s.tail); if (s.tail !== TAIL) away[s.kind] = 1; });
        Object.keys(away).forEach(function (kind) {
          var tails = at[kind].sort(function (a, b) { return (b === TAIL) - (a === TAIL); }), best = null, from = "", when = -1, n = 0;      // the one place first: on the same date it stays
          tails.forEach(function (tail) { var g = st.get(kind + tail); g.onsuccess = function () {
            var v = g.result, s = v && typeof v === "object" ? Date.parse(v.when) || 0 : 0; if (v != null && s > when) { when = s; best = v; from = tail; }
            if (++n < tails.length || best == null || from === TAIL) return;
            any = true; st.put(best, kind + TAIL); st["delete"](kind + from); dropParts(st, kind, piecesOf(kind, best));
            for (var i = 0; i < piecesOf(kind, best); i++) (function (i) { var pg = st.get(kind + "#" + i + from); pg.onsuccess = function () { if (pg.result != null) { st.put(pg.result, kind + "#" + i + TAIL); st["delete"](kind + "#" + i + from); } }; })(i);
          }; });
        });
      };
      t.oncomplete = function () { if (any) moved(); ok(); }; t.onerror = t.onabort = function () { ok(); };
    });
  }
  // the keys the person's own removal reaches: this copy's; inside the artifact, an older copy left under an address too, so that what
  // is removed never comes back
  function mineKey(s) { return !!s && (IN_ART || s.tail === TAIL); }
  function db() {
    if (DBP) return DBP;
    DBP = opened(DB).then(function (o) { return o.made ? carry(o.d).then(function () { return o.d; }) : o.d; }).then(function (d) { return follow(d).then(function () { return d; }, function () { return d; }); }).then(null, function (e) { try { e.none = true; } catch (x) {} throw e; });
    DBP.then(function (d) { d.onversionchange = function () { d.close(); DBP = null; }; }, function () { DBP = null; });
    return DBP;
  }
  function moved() { try { if (PORTAL.workspace && PORTAL.workspace.touch) PORTAL.workspace.touch(); } catch (e) {} }
  function tx(mode, fn, once) {
    return tx1(mode, fn).then(null, function (e) {      // no room: the oldest earlier versions make some, whatever is being kept (step VS1)
      if (once || mode !== "readwrite" || !e || e.name !== "QuotaExceededError") throw e;
      return versed().then(function () { return PORTAL.versions ? PORTAL.versions.room() : 0; }).then(null, function () { return 0; }).then(function (n) { if (!n) throw e; return tx(mode, fn); });
    });
  }
  function tx1(mode, fn) {
    return db().then(function (d) {
      return new Promise(function (ok, no) {
        var t = d.transaction(STORE, mode), q = fn(t.objectStore(STORE));
        t.oncomplete = function () { ok(q && q.result); }; t.onerror = t.onabort = function () { no(t.error); };
      });
    });
  }
  PORTAL.ingest = {
    units: { at: unitAt, one: unitFor, bare: bareOf },
    ruled: function () { return { worked: RULED.worked, asked: RULED.asked, looked: RULED.looked }; },      // how often a cell's rule was worked out, and how often one was asked (step HF8)
    read: job("chargeback", function (name, f, map) {                // (name, bytes or the file, map) -> a promise of { data, notes }; refused with an Error that says why
      return mapped(map, function () {
        var lm = load(name, f[0], f[1], f[2]), data = build(lm[0], lm[1]);
        if (!data.rows.length) throw Unreadable("This file has no chargeback lines: every line says it is not charged back.");
        data.source.file = name;
        return { data: data, notes: lm[2] };
      });
    }),
    need: NEED, name: "chargeback lines",
    what: (function () { var w = {}; FIELDS.forEach(function (f) { w[f[0]] = f[1]; }); return w; })(),   // each column in words, for the window that shows how a file was read
    front: front,
    add: addChargeback,                                              // (the data showing, the data of a new file) -> both together
    adds: "The months in this file take the place of the same months; every other month stays.",
    template: Object.keys(CB_TEMPLATE).map(function (k) { return CB_TEMPLATE[k]; }), file: "chargeback-template.xlsx", sheet: "Chargeback",
    // A workbook with several sheets, sheet by sheet (the owner: "what if a user uploads a spreadsheet with multiple sheets? Our
    // solution should be able to handle that without any hassle, with all possible error handling"): each sheet read by the
    // same fixed rules as a file of one table, or the reason it cannot become a page. A hidden sheet is read too and said so.
    // -> a promise of [{ sheet, hidden, data, notes } | { sheet, hidden, why }]; a file that is no workbook gives one entry.
    sheets: job("sheets", function (name, f, map) {
      {
        // what a sheet's formulas may name beyond its own cells (step WB1b): { names: { WORD: what it stands for }, tables: [the workbook's named tables], sheets: [its sheets' names in their order] }, null where there is nothing
        var bookOf = function (T, i) { var nm = T.defined && T.defined[i], tb = T.tabled && T.tabled.length ? T.tabled : null; return nm || tb || (T.names && T.names.length > 1) ? { names: nm || null, tables: tb, sheets: (T.names || []).slice() } : null; };
        // `map.by` (step MS1a): a data source of several tabs reads each sheet with its own tab's choices, { the sheet's name: { kinds } }
        var tables = f[1] || [], many = f[0] === "xlsx" && tables.length > 1, apart = tables.apart || null, by = map && map.by && typeof map.by === "object" ? map.by : null, mapOf = function (sn) { return by ? (Object.prototype.hasOwnProperty.call(by, sn) ? by[sn] : undefined) : map; };
        // a page of several tables, a JSON file of several lists (step RD1, F389 and F392): each is read by itself; of a page the largest is taken and the others are offered (`offered`), a file's lists are all taken
        // a source kept from a page that was read as one table goes on being read so, every table's rows (step RD1, rule 10: a source in use never loses rows unsaid)
        if (apart && f[0] !== "json" && readOnce(by ? by[""] || by[Object.keys(by)[0]] : map)) apart = null;
        if (apart) {
          // `lost`: what the file holds beside its tables, and a table that cannot be read as one, with its rows: said with the table that stands first
          var got1 = [], top = 0, lost = []; apart.forEach(function (t, i) { var sn = apart.names ? apart.names[i] : "", g; try { g = anyRead(name, f[0], [t], mapOf(sn), true); } catch (e) { if (!e || !e.unreadable || apart.length === 1) throw e; lost.push(sn + " (" + Math.max(0, t.length - 1) + ")"); return; } var n = 0; t.forEach(function (r, k) { if (k || !t.bare) r.forEach(function (c) { if (text(c) !== null) n++; }); }); top = Math.max(top, n); got1.push({ sheet: sn, hidden: false, of: f[0] === "json" ? "json" : "page", n: n, data: g.data, notes: g.notes }); if (t.joined) g.notes.joined = t.joined; if (t.bare) g.notes.bare = 1; if (t.inside && t.inside.length) g.notes.inside = t.inside; });
          if (!got1.length) throw Unreadable("This file holds no table: a page needs a row of column names and at least one row under it.");
          var big = got1.filter(function (o) { return o.n === top; })[0], first = f[0] === "json" ? got1[0] : big; lost = lost.concat(apart.beside || []); if (lost.length) first.notes.values = lost; got1.forEach(function (o) { if (o.of === "page" && o !== big) o.offered = true; delete o.n; if (got1.length > 1) { o.data.title = o.sheet; o.data.source.sheet = o.sheet; } else if (o.sheet) o.data.source.sheet = o.sheet; });      // (one table alone keeps its name too, as a workbook's one sheet does)
          return got1.filter(function (o) { return o === big || !o.offered; }).concat(got1.filter(function (o) { return o !== big && o.offered; }));      // the one taken first: a source kept from a page read as one table goes on with it
        }
        if (!many) { var one = anyRead(name, f[0], tables, mapOf((tables.names && tables.names[0]) || ""), true);
          if (f[0] === "xlsx" && tables.length === 1 && tables.names && tables.names[0]) one.data.source.sheet = tables.names[0];      // a workbook of one sheet keeps its sheet's name too (step MS1a): a newer file of several sheets finds it by name
          var bk1 = bookOf(tables, 0); if (bk1) one.notes.book = bk1;      // the workbook's names and tables (step WB1b)
          var b1 = { pivot: (tables.pivot || [])[0] || null, drawn: (tables.drawn || [])[0] || 0 }; if (b1.pivot || b1.drawn) one.notes.beside = b1;      // a summary or a chart on a file's one sheet is said too (`brRead`)
          return [{ sheet: (tables.names && tables.names[0]) || "", hidden: false, data: one.data, notes: one.notes }]; }
        var out = tables.map(function (t, i) {
          var sn = tables.names[i], o = { sheet: sn, hidden: !!tables.hidden[i] }, hd = tables.hid && tables.hid[i];
          if (hd && (hd.rows || hd.cols)) o.hid = { rows: hd.rows, cols: hd.cols };      // what the file hides on this sheet, read too (step MS1a)
          if (tables.pivot && tables.pivot[i]) o.pivot = tables.pivot[i]; if (tables.drawn && tables.drawn[i]) o.drawn = tables.drawn[i];      // its summaries and its charts (`listed`)
          if (!(t || []).some(function (r) { return r && !blank(r); })) { o.why = "This sheet is empty."; return o; }
          try { var got = anyRead(name, "xlsx", [t], mapOf(sn), true); got.data.title = String(sn).replace(/\s+/g, " ").trim().slice(0, 60) || got.data.title; got.data.source.sheet = sn; o.data = got.data; o.notes = got.notes; }
          catch (e) { if (e && e.unreadable) { var bare = sheetOnly(name, sn, t); o.data = bare.data; o.notes = bare.notes; } else o.why = "This sheet could not be read."; }
          var bk = o.notes ? bookOf(tables, i) : null; if (bk) o.notes.book = bk;      // the workbook round the sheet (step WB1b): its names, its tables, its sheets in their order      // no table on it: it comes in as a sheet (step WB1)
          return o;
        });
        // a sheet of charts alone stands where the workbook has it and says why it is no table (step MS1a)
        (tables.charts || []).slice().reverse().forEach(function (c) { out.splice(Math.min(out.length, c.at), 0, { sheet: c.name, hidden: !!c.hidden, charts: true, why: "This sheet holds charts alone: there is no table to read." }); });
        if (!out.some(function (o) { return o.data && o.data.cols.length; })) throw Unreadable("None of the " + out.length + " sheets of this workbook holds a table: a page needs a row of column names and at least one row under it.");
        return out;
      }
    }),
    counted: pgCounted,
    any: job("any", function (name, f, map) { return anyRead(name, f[0], f[1], map); }),      // any table, as a page of its own
    // (step DA4a3) a sheet's words read as typed figures are and put under the keys the charts already use (`pgAlign`), as one job:
    // where the words are many (handed over as a Blob) both are done by the reading worker, so a save never holds the page.
    // `map.old`: the record as it stood, without its rows. -> a promise of { data, gone, fresh, notes }
    retyped: job("retyped", function (name, f, map) { var got = anyRead(name, f[0], f[1], map), al = pgAlign(map.old, got.data, true, { called: got.notes.called, met: got.notes.met }); al.notes = got.notes; return al; }),
    // (step HF8, decision 10012) a copy as a free sheet: its cells read as typed figures are (`any`'s own reading, the same choices handed in) and put under the original's keys (`pgAlign`), as one
    // job, so that the reading worker does both where the cells are many and a copy never holds the page. `map.old`: the copy's record without its cells; the reader is handed the rest of `map`
    // alone, so it reads as `any` does. -> a promise of { data, gone, fresh }
    copied: job("copied", function (name, f, map) { var m = {}, k; for (k in map) if (has(map, k) && k !== "old") m[k] = map[k]; if (((map.old || {}).source || {}).again) m.again = map.old.source.again; var al = pgAlign(map.old, anyRead(name, f[0], f[1], m).data, true); tablesAlone(al.data, map.old); return al; }),
    totalWord: totalWord, rowsOut: rowsOut,                                                // which rows are not counted (U10): a pure rule, values in and out
    other: OTHER,
    page: { sameLine: sameLine, saysNames: saysNames, given: keysGiven, went: pgWent, bides: pgBides, left: leftOut, named: pgNamed, under: pgUnder, over: pgOver, shown: shown0, faces: faceWays, align: pgAlign, add: pgAdd, meet: pgMeet, unread: pgUnread, swapped: pgSwapped, typed: pgTyped, coins: coins2, coined: coined, tabled: tablesNow, rekind: pgRekind, bare: pgBare, noted: pgNoted, lookOf: pgLookOf, kindOf: kindOf, rated: rated, namesAt: namesAt, twoHeads: twoHeads, rowsIn: linesOf, adds: "With a month column, the months in this file take the place of the same months and every other month stays; without one, its rows are put after the rows that are there." },
    // What was typed and not saved yet (step SV1, PORTAL.unsaved): beside the records and none of them, so no backup, no other device and no list has it. The head under `unsaved:<id>`, each part under
    // `unsaved:<id>#<n>`: `put` writes the head and at most one part and takes away those past it (`going`: the page goes away and the browser may not finish it, so it is written beside the store too, at once,
    // and put in its place before anything is read again; `was`: whose parts it took over); `head`, `get` (with its parts), `heads` every one, the newest first: [{ id, head, live: open in another window now }]; `drop`
    // Each window keeps its own (step IN2, F54): the head's `by` is the window that wrote it, a mark it holds in the browser's list of locks for as long as it is open. What a window that is open has kept is
    // never given to another one nor written over: where it stands under `unsaved:<id>` the next window's stands under `unsaved:<id>~<mark>`. A window loaded again finds its own first (`MINE`: the marks this
    // window had before), else what a closed one left. `room()` false: the browser has no room left beside the store, so the last half second of typing could not be kept (F55)
    unsaved: (function () {
      var OLD = "portal.unsaved", SLOT = "unsaved.last.", ROOM = "unsaved.room", TAB = "unsaved.window", WIN = Math.random().toString(36).slice(2, 10), MINE = [], AT = {}, BY = {}, held = false, more = 0, all = function (k) { return IDBKeyRange.bound(k + "#", k + "#\uffff"); };
      try { MINE = String(sessionStorage.getItem(TAB) || "").split(",").filter(Boolean); } catch (e) {}
      function locks() { try { return typeof navigator === "object" && navigator.locks && navigator.locks.query ? navigator.locks : null; } catch (e) { return null; } }
      function hold() {      // from the first thing kept or asked for on: this window's mark, and room beside the store for its last words
        if (held) return; held = true; var L = locks(); if (L) L.request(SLOT + WIN, function () { return new Promise(function () {}); })["catch"](function () {});
        try { sessionStorage.setItem(TAB, MINE.concat(WIN).slice(-8).join(",")); } catch (e) {} spare();
      }
      function spare() { try { if (localStorage.getItem(ROOM) == null) localStorage.setItem(ROOM, new Array(65537).join(" ")); return true; } catch (e) { return false; } }
      function open() { var L = locks(); return L ? L.query().then(function (q) { var o = {}; q.held.forEach(function (x) { if (x.name.indexOf(SLOT) === 0) o[x.name.slice(SLOT.length)] = 1; }); delete o[WIN]; return o; }, function () { return {}; }) : Promise.resolve({}); }
      function atOnce(id, v) {      // what a page that goes away writes beside the store, a slot for each window and each thing; where there is no room for it, that it was lost
        var k = SLOT + WIN + "." + id, set = function (x) { try { localStorage.setItem(k, JSON.stringify(x)); return true; } catch (e) { return false; } };
        try { if (!v) { if (localStorage.getItem(k) != null) localStorage.removeItem(k); return; } if (set(v)) return; localStorage.removeItem(ROOM); if (!set(v)) set(Object.assign({}, v, { lost: 1, acts: [], keep: v.keep, head: Object.assign({}, v.head, { lost: 1, bar: undefined }) })); } catch (e) {}
      }
      function slots() { var out = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k !== OLD && k.indexOf(SLOT) !== 0) continue; var v = JSON.parse(localStorage.getItem(k) || "null"); out.push({ k: k, t: v && v.id && v.head && Array.isArray(v.acts) ? v : null }); } } catch (e) {} return out; }
      function every() {
        var out = []; return tx("readonly", function (s) {
          var c = s.openCursor(IDBKeyRange.bound("unsaved:", "unsaved:\uffff")); c.onsuccess = function () { var r = c.result, k = r && String(r.key); if (!r) return; if (k.slice(-TAIL.length) === TAIL && k.indexOf("#") < 0) out.push({ id: k.slice(8, -TAIL.length), head: r.value }); r["continue"](); }; return null;
        }).then(function () { return open(); }).then(function (o) { out.forEach(function (x) { x.live = !!o[x.head.by]; }); return out.sort(function (a, b) { return a.head.when < b.head.when ? 1 : -1; }); });
      }
      // what this window goes on with for `id`: its own first, else the newest a closed window left; of a thing that is another one since, only what stands under its very name (it is put aside then). `base`: what the thing is known by now, or a function that says it
      function pick(l, id, base, mine) {
        l = l.filter(function (x) { return !x.live && (x.id === id || x.id.indexOf(id + "~") === 0); }); if (!l.length) return null; var b = typeof base === "function" ? base() : base, rank = function (x) { return mine.lastIndexOf(x.head.by); };
        return l.filter(function (x) { return b == null || x.head.base === b; }).sort(function (x, y) { return rank(y) - rank(x); })[0] || l.filter(function (x) { return x.id === id; })[0] || null;
      }
      function find(id, base) { return first().then(every).then(function (l) { var x = pick(l, id, base, MINE.concat(WIN)); if (x) { AT[id] = x.id; BY[id] = x.head.by; } else delete AT[id]; return x; }); }
      function write(rid, head, keep, acts, was, token) {
        var ok = true; return tx("readwrite", function (s) {
          var k = "unsaved:" + rid, on = !!(acts && acts.length), q = s.get(k + TAIL); q.onsuccess = function () {
            var r = q.result, theirs = r && r.by !== head.by && !(was && (r.by || "-") === was);
            if (keep < 0) { if (r && r.token === token) return; var c0 = s.count(all(k)); c0.onsuccess = function () { if (on) s.put(acts, k + "#" + pad(r ? c0.result : 0, 6) + TAIL); s.put(Object.assign({}, head, { token: token }), k + TAIL); }; return; }      // after whatever is kept there: written as the page went away, before that was known
            if (theirs || (keep && !r)) { ok = false; return; }
            if (on) { s.put(acts, k + "#" + pad(keep, 6) + TAIL); didPart("unsavedPut"); } s.put(head, k + TAIL); s["delete"](IDBKeyRange.bound(k + "#" + pad(keep + (on ? 1 : 0), 6), k + "#\uffff"));
          }; return null;
        }).then(function () { return ok; });
      }
      function nextTo(id, by) { return id + "~" + by + (more++ ? "." + more : ""); }
      function apart(rid) {
        return tx("readwrite", function (s) {
          var k = "unsaved:" + rid, q = s.get(k + TAIL); if (rid.indexOf("~") > 0) return null; q.onsuccess = function () {
            if (!q.result) return; var to = k + "~" + String(q.result.when).replace(/[^0-9]/g, ""), c = s.openCursor(all(k)); s.put(q.result, to + TAIL); s["delete"](k + TAIL);
            c.onsuccess = function () { var r = c.result, key = r && String(r.key); if (!r) return; if (key.slice(-TAIL.length) === TAIL) { s.put(r.value, to + key.slice(k.length)); r["delete"](); } r["continue"](); };
          }; return null;
        });
      }
      function settle(x) {      // one slot into the store
        var t = x.t, id = t && String(t.id), rid = t && String(t.at || t.id), gone = function () { try { localStorage.removeItem(x.k); } catch (e) {} }; if (!t) { gone(); return Promise.resolve(); }
        return (t.keep < 0 ? every().then(function (l) {
          var p = pick(l, id, t.head.base, t.mine || []); if (p && p.head.base === t.head.base) return write(p.id, t.head, -1, t.acts, "", x.k + t.head.when); return write(l.some(function (y) { return y.id === id; }) ? beside(id, t.head.by || "0") : id, t.head, 0, t.acts);
        }) : write(rid, t.head, t.keep | 0, t.acts, t.was).then(function (on) { return on || t.keep ? on : write(nextTo(id, t.head.by || "0"), t.head, 0, t.acts); })).then(gone, function () {});
      }
      // one window at a time puts away what closed ones wrote as they went
      function first() { var go = function () { return slots().reduce(function (p, x) { return p.then(function () { return settle(x); }); }, Promise.resolve()); }, L = locks(); if (!slots().length) return Promise.resolve(); return L ? L.request(SLOT + "put", go).then(null, function () {}) : go(); }
      return { settle: first, room: function () { hold(); return spare(); },
        heads: function () { return first().then(every).then(null, function () { return []; }); },
        // what was kept of a thing that is another one since, put away under `<id>~<when>`, so nothing typed after it is ever written over it: it goes only when it is let go, or with the thing itself (`drop` with `all1`)
        aside: function (id) { var rid = AT[id] || id; delete AT[id]; return first().then(function () { return apart(rid); }).then(null, function () {}); },
        // -> false where another window's stands there: the next one goes beside it, whole. (`keep` -1: after what is kept, written as the page goes away before that is known; into the store as things are read again)
        put: function (id, head, keep, acts, going, was) {
          hold(); head = Object.assign({}, head, { by: WIN }); atOnce(id, going ? { id: id, at: AT[id], head: head, keep: keep, acts: acts || [], was: was, mine: MINE } : null); if (keep < 0) return Promise.resolve(true);
          return write(AT[id] || id, head, keep, acts, was).then(function (on) { if (!on) AT[id] = nextTo(id, WIN); return on; });
        },
        head: function (id, base) { return find(id, base).then(function (x) { return x && x.head; }, function () { return null; }); },
        get: function (id, base) {
          var parts = [], x; hold(); return find(id, base).then(function (y) { x = y; return x && tx("readonly", function (s) {
            var c = s.openCursor(all("unsaved:" + x.id)); c.onsuccess = function () { var r = c.result; if (!r) return; if (String(r.key).slice(-TAIL.length) === TAIL) parts.push(r.value); r["continue"](); }; return null;
          }); }).then(function () { return x ? { head: x.head, parts: parts } : null; }, function () { return null; });
        },
        drop: function (id, all1) { var rid = AT[id] || id, by = AT[id] ? BY[id] : WIN; delete AT[id]; atOnce(id); return tx("readwrite", function (s) {
            var k = "unsaved:" + rid, q = s.get(k + TAIL), away = function (x) { s["delete"](all(x)); s["delete"](x + TAIL); }; if (all1) { s["delete"](IDBKeyRange.bound("unsaved:" + id + "~", "unsaved:" + id + "~\uffff")); away("unsaved:" + id); return null; }
            q.onsuccess = function () { if (q.result && (q.result.by === WIN || q.result.by === by)) away(k); }; return null;      // never what another window keeps there
          }).then(null, function () {}); }
      };
    })(),
    // Everything kept for this copy of the page, by kind, and all of it put back (the backup): { kind: record }
    everything: function () {
      return db().then(function (d) {
        return new Promise(function (ok, no) {
          var out = {}, tail = TAIL, t = d.transaction(STORE, "readonly"), q = t.objectStore(STORE).openCursor();
          var parts = {};                                              // a source's parts are no kind: each kind once, whole (step DA3p2a)
          q.onsuccess = function () { var c = q.result; if (!c) return; var k = String(c.key); if (k.slice(-tail.length) === tail) { k = k.slice(0, -tail.length); var m = PART_KEY.exec(k); if (m) (parts[m[1]] = parts[m[1]] || [])[+m[2]] = c.value; else if (!/^(unsaved|was):/.test(k)) out[k] = c.value; } c.continue(); };
          t.oncomplete = function () { Object.keys(out).forEach(function (k) { if (piecesOf(k, out[k])) out[k] = PORTAL.sources.whole(out[k], parts[k] || []); }); ok(out); }; t.onerror = t.onabort = function () { no(t.error); };
        });
      });
    },
    restore: function (all) {
      // every key of this copy goes, a source's parts with its head (their keys alone are read), then every given kind is put
      return tx("readwrite", function (st) {
        var q = st.getAllKeys();
        q.onsuccess = function () {
          (q.result || []).forEach(function (k) { if (mineKey(splitKey(k))) st["delete"](k); });
          Object.keys(all).forEach(function (k) { var c = cutFor(k, all[k]); st.put(c.head, keyOf(k)); c.parts.forEach(function (p, i) { st.put(p, k + "#" + i + TAIL); didPart("partPut"); }); });
        };
        return null;
      });
    },
    versions: VT,                                                    // what PORTAL.versions keeps with (step VS1)
    kinds: KINDS,                                                                  // the other files: team (the roster), plan (the project plan), chr (the CHRs)
    // reading in parts: progress(step) is told { phase: "read", done, total } (bytes) and { phase: "build" }; cancel() stops the
    // reading. piece (bytes a piece) and worker (false: read on this page) are set only by the checks.
    progress: null, cancel: stop, piece: 0, where: function () { return WHERE; },      // where the last file read in parts was read: "worker" or "page"
    day: dayOf,
    form: { kind: formatKind, fig: figureKind, of: formatOf, formats: formats, said: formatted },      // for the checks: what a workbook's number format says a cell is
    tables: function (name, src) { return isBlob(src) ? (STOP = null, fileParts(name, src)) : Promise.resolve().then(function () { return readFile(name, src); }); },      // for the checks: the tables, read whole or in parts on this page
    // `sure` (step HF12): it fails where the record could not be read, in place of the null that says none is kept: asked by whatever writes the record anew. Either way a record
    // whose reading failed is written over and taken away by nobody (`unreadOf`) until it has been read: not read is never taken for empty
    kept: function (kind, sure) {
      var parts = [];
      return tx("readonly", function (s) {
        var q = s.get(keyOf(kind));
        q.onsuccess = function () { for (var n = piecesOf(kind, q.result), i = 0; i < n; i++) (function (i) { var g = s.get(kind + "#" + i + TAIL); g.onsuccess = function () { parts[i] = g.result; didPart("partGet"); }; })(i); };
        return q;
      }).then(function (v) { if (!v) return null; if (!piecesOf(kind, v)) return whenHeld(v); var w = PORTAL.sources.whole(v, parts); heldAs(kind, PORTAL.sources.bulk ? PORTAL.sources.bulk(w) : [], markOf(v)); return whenHeld(w); }).then(function (v) { delete LOST[kind]; return v; }, function (e) { LOST[kind] = e && e.none ? "none" : 1; if (sure) throw e || new Error(NOTREAD); return null; });
    },
    NOTREAD: NOTREAD, unread: function (kind) { return !!unreadOf(kind); },      // (its last reading failed: a write would be refused)
    // a record's head alone (step DA3p2b, decision 9114): the kind's key and never a part, so a source's rows stay where they are kept
    // until its page or a dashboard of it is opened (`kept` then gives it whole). A record kept before in the single form is its own
    // head, its rows in it. Counted: `headGet` a head read (`partGet` stays the count of parts read)
    // the mark of the writing a list of rows was read from or written by (step SP3, observation 476: the name a file's lines are kept under between visits); "" where it has none
    mark: function (rows) { var h = HELD && rows && typeof rows === "object" ? HELD.get(rows) : null; return h ? h.v : ""; },
    head: function (kind) {
      return tx("readonly", function (s) { didPart("headGet"); return s.get(keyOf(kind)); }).then(function (v) { return v == null ? null : whenHeld(v); }, function () { return null; });
    },
    // whether another window kept this kind since the record in hand (`data`) was read or written here (step WB1b): one head read; a record not kept yet is not behind
    behind: function (kind, data) { return tx("readonly", function (s) { didPart("headGet"); return s.get(keyOf(kind)); }).then(function (h) { return isBehind(kind, h, data); }, function () { return false; }); },
    BEHIND: BEHIND,
    // a source kept before this summary was, read once in a visit (step DA3p2b): its summary written beside its head, nothing else;
    // and a source kept before its health was (step DA5b): `hl` its two counts written beside its head where none stands
    tile: function (kind, t, hl) {
      if (!PARTED.test(kind || "") || !(t || hl)) return Promise.resolve(null);
      return tx("readwrite", function (s) { var q = s.get(keyOf(kind)); q.onsuccess = function () { var h = q.result, ch = false; if (h && typeof h === "object" && h.data) { if (t && !(PORTAL.sources && PORTAL.sources.briefOf(h.tile))) { h.tile = t; ch = true; } if (hl && !h.health) { h.health = hl; ch = true; } if (ch) s.put(h, keyOf(kind)); } }; return null; }).then(null, function () { return null; });
    },
    // the rules a source's formulas are worked out by now, written in its head and nothing else (step DW1, F579): its rows stand, no other tab has anything to read again
    marked: function (kind, mark, data) {
      return tx("readwrite", function (s) { var q = s.get(keyOf(kind)); q.onsuccess = function () { var h = q.result; if (h && h.data && h.data.source && !isBehind(kind, h, data)) { h.data = Object.assign({}, h.data, { source: Object.assign({}, h.data.source, { ruled: mark }) }); s.put(h, keyOf(kind)); } }; return null; }).then(null, function () { return null; });
    },
    // a record kept or forgotten is a change of the workspace (step DS1: what Keep my work in my drive saves). A head alone is never
    // kept as a record (step DA3p2b): it would stand for a source with no rows and its parts would be deleted
    // `o` (step VS1): what the save did, so what stood before it joins the earlier versions
    // `o.join` (step HF13): `join(what stands)` -> the record to put in its place (null: none), asked in the very transaction that writes, so another tab's writing cannot come between the two. The promise
    // then gives what was put; the other tabs of the browser are told (`tellAll`)
    // `o.on` (step WB1b): the record's data the new one was made from. Where the store holds another window's writing since, nothing is written and the promise fails with `BEHIND`: asked in the very transaction that writes
    keep: function (record, kind, o) {
      if (piecesOf(kind, record)) return Promise.reject(new Error("A data source's rows are not read yet: nothing was kept."));
      var no = unreadOf(kind); if (no) return Promise.reject(no);
      var held = null; o = o || {};
      if (o.join) return tx("readwrite", function (s) { var q = s.get(keyOf(kind)); q.onsuccess = function () { record = o.join(q.result || null); if (record) s.put(record, keyOf(kind)); else s["delete"](keyOf(kind)); }; return null; }).then(function () { moved(); tellAll(kind); return record; });
      var go = function () { return tx("readwrite", function (s) {
        var put = function () { putParted(s, kind, record, function (of, v) { held = [of, v]; }, o); }; o.wait = o.late = false; if (!o.on) { put(); return null; }
        var q = s.get(keyOf(kind)); q.onsuccess = function () { if (isBehind(kind, q.result, o.on)) o.late = true; else put(); }; return null;
      }).then(function (v) { if (o.late) throw new Error(BEHIND); if (!o.wait) { whenHeld(record); if (PARTED.test(kind || "")) WROTE[kind] = String((record && record.when) || ""); } if (o.wait) return versed().then(function () { if (!PORTAL.versions) throw new Error("kept"); return go(); }); if (held) heldAs(kind, held[0], held[1]); moved(); return v; }); };
      return o.made ? versed().then(go) : go();
    },
    forget: function (kind) {
      var no = unreadOf(kind); if (no) return Promise.reject(no);
      return tx("readwrite", function (s) {
        if (PARTED.test(kind || "")) { dropParts(s, kind, 0); var w = "was:" + kind, qw = s.getAllKeys(IDBKeyRange.bound(w, w + "\uffff")); qw.onsuccess = function () { (qw.result || []).forEach(function (k) { var x = splitKey(k); if (mineKey(x) && x.kind.split(/[~#]/)[0] === w) s["delete"](k); }); }; }      // its earlier versions with it
        if (IN_ART) { var q = s.getAllKeys(), own = keyOf(kind).slice(0, -TAIL.length); q.onsuccess = function () { (q.result || []).forEach(function (k) { var x = splitKey(k), m = x && PART_KEY.exec(x.kind); if (x && (m ? m[1] : x.kind) === own) s["delete"](k); }); }; }
        return s["delete"](keyOf(kind));
      }).then(function (v) { moved(); return v; });
    }
  };
  // ---- the company's own blocks of Ops KPIs (`ops` in its settings, audit 4.1; the owner chose "app upload only for now"): each
  // takes a file of any shape, read by the rules of a page from a file (anyRead above, so there is no Python twin), kept in this
  // browser as the portal's own blocks' files are (kind "ob-<id>"), with Replace or Add by the rule of a page from a file.
  var OWN = typeof document !== "undefined" && PORTAL.company && Array.isArray(PORTAL.company.ops) ? PORTAL.company.ops : [];
  OWN.forEach(function (b) {
    if (!b || typeof b !== "object" || !/^[a-z0-9-]{1,24}$/.test(b.id || "")) return;
    KINDS["ob-" + b.id] = { own: b, block: "ob-" + b.id, name: "file for " + b.name, what: {}, need: [], template: [], left: "a total of the others", twice: "",
      adds: "With a month column, the months in this file take the place of the same months and every other month stays; without one, its rows are put after the rows that are there.",
      read: function (name, src, map) {
        return PORTAL.ingest.any(name, src, map).then(function (got) {
          var nt = got.notes || {}; got.data.title = b.name;
          return { data: got.data, notes: { columns: [], missing: [], skipped: nt.totals || 0, cols: nt.cols, dims: nt.dims, sums: nt.sums, month: nt.month } };
        });
      },
      add: function (old, nw) { return old && old.cols && old.rows && old.rows.length ? pgAdd(old, pgAlign(old, nw).data) : nw; },
      holds: function (d) {
        var lab = function (ks) { return ks.map(function (k) { return d.labels[k]; }); }, ms = d.cols.indexOf("month") >= 0 ? d.rows.map(function (r) { return r[d.cols.indexOf("month")]; }).filter(Boolean).sort() : [];
        var out = [["Rows", count(d.rows.length)]];
        if (ms.length) out.push(["Months", ms[0] + " to " + ms[ms.length - 1]]);
        if (d.sums.length) out.push(["Figures", lab(d.sums).slice(0, 4).join(", ") + (d.sums.length > 4 ? " and " + (d.sums.length - 4) + " more" : "")]);
        var dims = Object.keys(d.dims); if (dims.length) out.push(["Grouped by", lab(dims).slice(0, 4).join(", ") + (dims.length > 4 ? " and " + (dims.length - 4) + " more" : "")]);
        var J = PORTAL.kpiHost && PORTAL.kpiHost.joinOn ? PORTAL.kpiHost.joinOn(d, b, (function () { try { return JSON.parse(document.getElementById("cb-data").textContent); } catch (e) { return null; } })()) : null;
        if (J) out.push(["Joined on", J.why ? J.why : J.label + ": " + count(J.found) + " of " + count(J.ids) + " in the chargeback lines"]);
        return out;
      } };
  });
})();
