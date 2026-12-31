  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: nothing
  uses slides.js: FILE, tabKept, TABS, tabText
  */
  // Notes for the speaker, one text per page: kept in this browser, carried by a file, shown while presenting (present.js)
  var NT_KEY = "portal.notes", notes = {};
  try { var nt0 = FILE ? (JSON.parse(document.getElementById("fp-data").textContent || "{}").notes) : JSON.parse(localStorage.getItem(NT_KEY) || "{}"); if (nt0 && typeof nt0 === "object") Object.keys(nt0).slice(0, 200).forEach(function (k) { if (typeof nt0[k] === "string" && nt0[k].trim()) notes[k] = nt0[k].slice(0, 4000); }); } catch (e) {}
  // both are held by every tab and joined as another tab changes them, by their places (step HF6, point F418; decision 6067)
  function tabWords(key, most, now, take) { var clean = function (v) { var o = {}; if (v && typeof v === "object" && !Array.isArray(v)) Object.keys(v).slice(0, 200).forEach(function (k) { if (typeof v[k] === "string" && v[k].trim()) o[k] = v[k].slice(0, most); }); return o; }; if (!FILE) tabKept(key, tabText(key), { now: now, clean: clean, take: function (v) { take(clean(v)); } }); }
  tabWords(NT_KEY, 4000, function () { return notes; }, function (v) { notes = v; });
  PORTAL.shell.notes = { get: function (id) { return notes[id] || ""; }, all: function () { return JSON.parse(JSON.stringify(notes)); }, can: function () { return !FILE; },
    set: function (id, text) { text = String(text || "").slice(0, 4000); if (text.trim()) notes[id] = text; else delete notes[id]; if (!FILE) TABS.keep(NT_KEY); },
    // whether they go into a downloaded page and a presentation file (step SF2): off until switched on in the Download window, then as this device had it; asked by every writer
    files: function (v) { try { if (v === true) localStorage.setItem("portal.file-notes", "1"); else if (v === false) localStorage.removeItem("portal.file-notes"); return localStorage.getItem("portal.file-notes") === "1"; } catch (e) { return false; } } };
  // The story: a caption per page that everyone sees under its slide (present.js): kept in this browser, carried by a file
  var ST_KEY = "portal.story", story = {};
  try { var st0 = FILE ? (JSON.parse(document.getElementById("fp-data").textContent || "{}").story) : JSON.parse(localStorage.getItem(ST_KEY) || "{}"); if (st0 && typeof st0 === "object") Object.keys(st0).slice(0, 200).forEach(function (k) { if (typeof st0[k] === "string" && st0[k].trim()) story[k] = st0[k].slice(0, 300); }); } catch (e) {}
  tabWords(ST_KEY, 300, function () { return story; }, function (v) { story = v; });
  PORTAL.shell.story = { get: function (id) { return story[id] || ""; }, all: function () { return JSON.parse(JSON.stringify(story)); }, can: function () { return !FILE && !(PORTAL.shell.viewer && PORTAL.shell.viewer()); },
    set: function (id, text) { text = String(text || "").replace(/\s+/g, " ").slice(0, 300); if (text.trim()) story[id] = text; else delete story[id]; if (!FILE) TABS.keep(ST_KEY); } };
