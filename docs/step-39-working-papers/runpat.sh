#!/bin/bash
S=/tmp/claude-0/s/159886046245/scratchpad; N=$1; O=$S/old/pat/$N; cd $S/pat2/old-studio; timeout 900 node tools/$N.mjs > $O.out 2>&1; echo $? > $O.end
