/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: ledger
*/
// A figure is asked once: the ledger (plan step PF1) stands in views/lib/widgets-ledger-figure-asked-once.js (step 41), reached through the bridge. It remembers, so it is made once a page, here
PORTAL.ledger = PORTAL.cutWidgetsLedgerFigureAskedOnce.ledgerBook();
