# The proof of step 62, to run again

Copy this folder outside the project. Two built copies of the project are needed, each with its installs: `main` and the branch.

    export OLD=<main>/old-studio NOW=<the branch>/old-studio
    node files.mjs old; node files.mjs now                       # a downloaded dashboard and presentation, laid beside old-studio
    (in each old-studio) python3 -m engine artifact              # then .artifacts/dtc-portal.html as <copy>/artifact.html
    node cases.mjs old old.json; node cases.mjs now now.json     # every case; a third word names groups: good,asked,late,origin,shape,large,often,early,window,nodraw
    node same.mjs old.json now.json                              # each case that differs
    node views.mjs old a; node views.mjs now b; node viewsame.mjs a b
    node many.mjs <the branch> 0 250000                          # made-up stories, the page's old lines beside those of today
    node breaks.mjs <the branch> 0 4                             # the first of four shares of the breaks
