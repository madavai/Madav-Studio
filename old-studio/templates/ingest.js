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
  var ASK = {
    words: function () { return PORTAL.words; },
    currency: function () { return PORTAL.currency; },
    year: function () { return new Date().getFullYear(); },
    headAt: function () { return PORTAL.sources && PORTAL.sources.headAt; },
    sources: function () { var S = PORTAL.sources; return S ? { figWords: S.figWords, headAt: S.headAt, labelled: S.labelled } : null; },
    names: function () { var N = PORTAL.names; return N ? { show: N.show, look: N.look, one: N.one, kept: N.kept, sign: N.sign, fig: N.fig } : null; },
    // how a reading goes: who listens to it, and what the checks set (`progress`, `piece` and `worker` of `PORTAL.ingest`, below); what it cost, in the page's ledger; the page's clock
    progress: function () { return PORTAL.ingest && PORTAL.ingest.progress; },
    piece: function () { return PORTAL.ingest && PORTAL.ingest.piece; },
    alone: function () { return !!PORTAL.ingest && PORTAL.ingest.worker === false; },
    did: didPart, ruled: ruledDid,
    after: function (act, ms) { return setTimeout(act, ms); }, unafter: function (t) { clearTimeout(t); },
    // the reader beside the page: both scripts of this tag as one text, with the company's own words before them
    worker: {
      can: function () { return typeof document !== "undefined" && !!document.getElementById("shell-ingest") && typeof Worker !== "undefined" && typeof URL !== "undefined" && !!URL.createObjectURL; },
      text: function () { return URL.createObjectURL(new Blob(["var PORTAL = " + JSON.stringify({ company: { terms: (PORTAL.company || {}).terms || {} } }).replace(/</g, "\\u003c") + ";\nPORTAL.words = " + (PORTAL.words ? String(PORTAL.words) : "null") + ";\n" + (PORTAL.code ? PORTAL.code("shell-ingest") : document.getElementById("shell-ingest").textContent)], { type: "text/javascript" })); },
      start: function (at) { return new Worker(at); },
      drop: function (at) { URL.revokeObjectURL(at); }
    }
  }, READS = PORTAL.cutIngestFilePlainValues.fileReader(ASK);
  var entire = READS.entire, round = READS.round, clean = READS.clean, RULED = READS.RULED, forgetCells = READS.forgetCells, isNum = READS.isNum, text = READS.text,
    PLAIN = READS.PLAIN, formatKind = READS.formatKind, formatOf = READS.formatOf, figureKind = READS.figureKind, formats = READS.formats, formatted = READS.formatted,
    beside = READS.beside, Unreadable = READS.Unreadable, isRecord = READS.isRecord, OTHER = READS.OTHER, squeeze = READS.squeeze, TW = READS.TW, findHeader = READS.findHeader,
    european = READS.european, currencyOf = READS.currencyOf, codeOf = READS.codeOf, number = READS.number, unitAt = READS.unitAt, unitFor = READS.unitFor, unitsOf = READS.unitsOf,
    bareOf = READS.bareOf, figure = READS.figure, pad = READS.pad, dayFirst = READS.dayFirst, month = READS.month, dayOf = READS.dayOf, slot = READS.slot, ownSlot = READS.ownSlot,
    signIn = READS.signIn, coinIn = READS.coinIn, bare1 = READS.bare1, coinsOf = READS.coinsOf, coinWord = READS.coinWord, coinSaid = READS.coinSaid, unitIn = READS.unitIn,
    decs = READS.decs, ownFig = READS.ownFig, ownDays = READS.ownDays, kept0 = READS.kept0, faces = READS.faces, pgUnder = READS.pgUnder, pgOver = READS.pgOver,
    pgNamed = READS.pgNamed, bookOf = READS.bookOf, plainIn = READS.plainIn, faceWays = READS.faceWays, faceSet = READS.faceSet, pgCalled = READS.pgCalled,
    faceKept = READS.faceKept, shown0 = READS.shown0, pgStood = READS.pgStood, byFile = READS.byFile, tablesKnown = READS.tablesKnown, tablesNow = READS.tablesNow,
    pgBides = READS.pgBides, readOnce = READS.readOnce, leftOut = READS.leftOut, toldIn = READS.toldIn, named0 = READS.named0, flag = READS.flag, blank = READS.blank,
    stem = READS.stem, A_KINDS = READS.A_KINDS, totalWord = READS.totalWord, rowsOut = READS.rowsOut, saysNames = READS.saysNames, colKind = READS.colKind, mayDate = READS.mayDate,
    rated = READS.rated, kindOf = READS.kindOf, namesAt = READS.namesAt, twoHeads = READS.twoHeads, linesOf = READS.linesOf, sameLine = READS.sameLine,
    kindOfForm = READS.kindOfForm, keptIn = READS.keptIn, isoOf = READS.isoOf, sheetOnly = READS.sheetOnly, anyRead = READS.anyRead, has = READS.has, pgLow = READS.pgLow,
    I_MON3 = READS.I_MON3, mapped = READS.mapped, JOBS = READS.JOBS, job = READS.job, cellNames = READS.cellNames, inParts = READS.inParts, stop = READS.stop;
  // what a reading cost in cell rules, written into the page's ledger (`ruled`, above): `cellRule` worked out, `cellAsk` asked (step HF8)
  function ruledDid(a, b) { try { var d = PORTAL.ledger && PORTAL.ledger.done; if (d && a && b) { d.cellRule = (d.cellRule || 0) + (b.worked - a.worked); d.cellAsk = (d.cellAsk || 0) + (b.asked - a.asked); } } catch (e) {} }
  // The record's rules (a newer file, rows added, a kind changed, another table counted) stand in packages/ground-values, in the same made script. They ask the reader, and the reader asks five of them:
  // it is told those as soon as they are there, and no file is read before. What they ask of the page is asked each time
  var RECORD = PORTAL.cutIngestFilePlainValues.recordNewerFile({
    has: has, pgLow: pgLow, tablesKnown: tablesKnown, byFile: byFile, faceWays: faceWays, faceKept: faceKept, pgBides: pgBides, JOBS: JOBS, inParts: inParts, keptIn: keptIn, forgetCells: forgetCells, cellNames: cellNames, isoOf: isoOf, PLAIN: PLAIN, namesAt: namesAt, kindOfForm: kindOfForm, pgStood: pgStood, A_KINDS: A_KINDS, plainIn: plainIn, pgCalled: pgCalled, bookOf: bookOf, faceSet: faceSet, coinSaid: coinSaid, unitsOf: unitsOf, number: number, coinWord: coinWord, coinsOf: coinsOf, bare1: bare1, coinIn: coinIn, figure: figure, clean: clean, unitIn: unitIn, decs: decs, isNum: isNum, I_MON3: I_MON3, faces: faces, kept0: kept0, european: european, signIn: signIn, unitAt: unitAt, entire: entire, named0: named0, text: text, toldIn: toldIn, ownFig: ownFig, colKind: colKind, dayFirst: dayFirst, month: month, ownSlot: ownSlot, ownDays: ownDays, mayDate: mayDate, slot: slot, Unreadable: Unreadable,
    sources: function () { return PORTAL.sources; }, names: function () { return PORTAL.names; }, cells: function () { return PORTAL.cells; }, signs: function () { return PORTAL.SIGNS; }
  });
  var pgBare = RECORD.pgBare, pgFile = RECORD.pgFile, pgOthers = RECORD.pgOthers, pgKept = RECORD.pgKept, figForm = RECORD.figForm, pgCounted = RECORD.pgCounted, pgAlign = RECORD.pgAlign, tablesAlone = RECORD.tablesAlone, keysGiven = RECORD.keysGiven, pgWent = RECORD.pgWent, pgAdd = RECORD.pgAdd, pgMeet = RECORD.pgMeet, pgUnread = RECORD.pgUnread, pgSwapped = RECORD.pgSwapped, pgTyped = RECORD.pgTyped, coins2 = RECORD.coins2, coined = RECORD.coined, pgRekind = RECORD.pgRekind, pgNoted = RECORD.pgNoted, pgLookOf = RECORD.pgLookOf;
  ASK.pgBare = pgBare; ASK.pgFile = pgFile; ASK.pgOthers = pgOthers; ASK.pgKept = pgKept; ASK.figForm = figForm;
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
  // Another table of a kept sheet counted (step R-Read-1, "Count that table"): its rules stand in packages/ground-values (`pgCounted`); the reading they ask for is the reader's own job, set here as the script loads
  JOBS.counted = function (name, f, map) { return anyRead(name, f[0], f[1], map, true); };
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

  // The reader beside the page is this very script, started a second time (packages/ground-reading, `worker`): there it hears the page, and answers with its steps and what it read. Everywhere else these lines do nothing
  if (typeof document === "undefined" && typeof importScripts === "function" && typeof postMessage === "function") {
    onmessage = READS.serve(function (m) { postMessage(m); }, function () { return Date.now(); });
    postMessage({ ready: true });
  }
  // what the store and the reader do, counted as the engines count their work (PF11): `partPut` a part written, `partGet` one read
  function didPart(k) { try { if (PORTAL.ledger && PORTAL.ledger.did) PORTAL.ledger.did(k); } catch (e) {} }
  // What is kept in this browser (the files, the sources, what was typed and not saved yet) stands in packages/ground-keeping: its made script comes right before this one, in the same script of
  // the page. What is the page's is asked here, each time it is needed and inside the store's own `try`: a browser that refuses its store stops as the name is said
  var KEEPS = PORTAL.cutIngestFilePlainValues.browserStore({
    inArtifact: typeof window !== "undefined" && !!(window.claude && window.claude.use), path: typeof location !== "undefined" ? location.pathname : "",
    open: function (name, stores) { return PORTAL.dbOpen(name, stores); }, unmake: function (name) { return indexedDB.deleteDatabase(name); }, between: function (from, to) { return IDBKeyRange.bound(from, to); },
    small: function () { return localStorage; }, visit: function () { return sessionStorage; }, locks: function () { return typeof navigator === "object" && navigator.locks; },
    now: function () { return Date.now(); }, chance: function () { return Math.random(); }, read: function (when) { return Date.parse(when); }, pad: pad, beside: beside,
    sources: function () { var S = PORTAL.sources; return S ? { parts: S.parts, pieces: S.pieces, whole: S.whole, bulk: S.bulk, brief: S.brief, briefOf: S.briefOf, health: S.health, SHEET_LISTS: S.SHEET_LISTS, MAPS: S.MAPS } : undefined; },
    versions: function () { var V = PORTAL.versions; return V ? { put: V.put, room: V.room } : undefined; }, late: function () { return PORTAL.late ? PORTAL.late.of("shell-versions") : Promise.resolve(); },
    did: didPart, touch: function () { if (PORTAL.workspace && PORTAL.workspace.touch) PORTAL.workspace.touch(); }
  });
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
    // kept in this browser (packages/ground-keeping, `browserStore`): what was typed and not saved yet; everything kept, and all of it put back; what the earlier versions keep with
    unsaved: KEEPS.unsaved, everything: KEEPS.everything, restore: KEEPS.restore, versions: KEEPS.versions,
    kinds: KINDS,                                                                  // the other files: team (the roster), plan (the project plan), chr (the CHRs)
    // reading in parts: progress(step) is told { phase: "read", done, total } (bytes) and { phase: "build" }; cancel() stops the
    // reading. piece (bytes a piece) and worker (false: read on this page) are set only by the checks.
    progress: null, cancel: stop, piece: 0, where: READS.where,      // where the last file read in parts was read: "worker" or "page"
    day: dayOf,
    form: { kind: formatKind, fig: figureKind, of: formatOf, formats: formats, said: formatted },      // for the checks: what a workbook's number format says a cell is
    tables: READS.readTables,      // for the checks: the tables, read whole or in parts on this page
    // and one record: whole, its head alone, its summary, its mark; whether another window wrote it since; kept, and taken away
    kept: KEEPS.kept, NOTREAD: KEEPS.NOTREAD, unread: KEEPS.unread, mark: KEEPS.mark, head: KEEPS.head, behind: KEEPS.behind, BEHIND: KEEPS.BEHIND,
    tile: KEEPS.tile, marked: KEEPS.marked, keep: KEEPS.keep, forget: KEEPS.forget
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
