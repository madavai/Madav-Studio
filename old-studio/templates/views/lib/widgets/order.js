/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: order
uses on PORTAL plot.js: plot
*/
// The order a chart's members stand in (step CP1b) stands in views/lib/widgets-order-members-stand.js (step 42), reached through the bridge: made once, here, and handed the one rule "as in the data" (plot.js)
PORTAL.order = PORTAL.cutWidgetsOrderMembersStand.orderRules({ inData: PORTAL.plot.inData });
