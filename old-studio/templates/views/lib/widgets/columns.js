/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: columns
*/
// The lines as columns (plan step PF4) stand in views/lib/widgets-columns-lines-added.js (step 41), reached through the bridge: made once a page, for they remember the columns they read. What they ask of the exact adding,
// how many units make one, is asked each time
PORTAL.columns = PORTAL.cutWidgetsColumnsLinesAdded.columnsRules({ exact: function () { var E = PORTAL.exact; return E ? { S: E.S } : null; } });
