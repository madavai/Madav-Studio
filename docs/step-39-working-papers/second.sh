#!/bin/bash
# every check that is red on my tree, and every one whose lines were changed, in the copy with the lines
S=/tmp/claude-0/s/159886046245/scratchpad; while [ ! -f $S/old/finished ]; do sleep 3; done
(grep -L "^0$" $S/old/mine/*.end | xargs -n1 basename | sed 's/\.end//'; grep -oE "^check-[a-z]+" $S/patched.txt; echo check-panel; echo check-register) | sort -u | grep -vE "^check-(totalacts|twice)$" > $S/old/red
xargs -P 3 -L 1 $S/runpat.sh < $S/old/red; for n in check-totalacts check-twice; do $S/runpat.sh $n; $S/runold.sh main $n; done; echo done > $S/old/finished2
