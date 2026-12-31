// Controllers wired by a formula (PORTAL.wired): their rules stand in packages/ground-formulas/src/wired.ts, made here as wired-controllers-follow-formula.js, which stands right before this and is
// reached through the bridge. This one line hangs them: a downloaded file carries those who ask for them (motion.js, canvas/moving.js) and neither of these two, and goes on without them.
PORTAL.wired = PORTAL.cutWiredControllersFollowFormula.wired;
