  // ---- what was changed here (the audit trail): every change a reader makes with the app's tools is written down in this
  // browser with its time and its page: the last 200, shown in Settings and downloaded as a spreadsheet file. It is this browser's own
  // record. What everyone shares is recorded elsewhere: the history of the repository (data and code) and the sign-in log of
  // Cloudflare Access. A record shared between readers needs a store, which the portal does not have.
  var TR_KEY = "portal.trail", TR_MAX = 200, trails = [];
  try { var tr0 = JSON.parse(localStorage.getItem(TR_KEY) || "[]"); if (Array.isArray(tr0)) trails = tr0.filter(function (t) { return t && typeof t.what === "string" && typeof t.at === "string"; }).slice(0, TR_MAX).map(trId); } catch (e) {}
  // a line is known by when, what and where, so two tabs' lines are told apart and both stand (step HF13)
  function trId(t) { var s = t.at + "|" + t.what + "|" + (t.page || ""), h = 5381, i; for (i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; t.id = "t" + h.toString(36) + s.length.toString(36); return t; }
  function trClean(v) { var seen = {}; return (Array.isArray(v) ? v : []).filter(function (t) { return t && typeof t.what === "string" && typeof t.at === "string"; }).map(trId).filter(function (t) { return !seen[t.id] && (seen[t.id] = 1); }).sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; }).slice(0, TR_MAX); }
  tabWay(TR_KEY, { whole: true, now: function () { return trails; }, clean: trClean, take: function (v) { trails = trClean(v); } });
  function wrote(what, page) {
    if (FILE || HOSTED && !what) return;
    var h = page || (location.hash || "#home").slice(1), last = trails[0], now = new Date().toISOString();
    what = String(what || "").slice(0, 160); if (!what) return;
    if (last && last.what === what && last.page === h && now.slice(0, 16) === last.at.slice(0, 16)) return;      // the same thing within a minute is one line
    trails.unshift(trId({ at: now, what: what, page: h, who: who.name || "" })); trails = trails.slice(0, TR_MAX); if (shPend) { shPend.t.unshift(trails[0]); shPend.t = shPend.t.slice(0, 200); }
    try { localStorage.setItem(TR_KEY, JSON.stringify(trails)); } catch (e) {}
    shSoon();
  }
  // a line cleared by hand (step FX2, decision 5282): gone from this browser, and so from what is backed up; where the trail is shared the
  // store keeps its lines, so nothing is offered there
  function trailDrop(t) {
    if (shared.on) return; trails = trails.filter(function (x) { return x.id !== t.id; }); if (shPend) shPend.t = shPend.t.filter(function (x) { return x !== t; });
    try { localStorage.setItem(TR_KEY, JSON.stringify(trails)); } catch (e) {}
  }
