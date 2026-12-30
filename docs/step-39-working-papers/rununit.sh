#!/bin/bash
S=/tmp/claude-0/s/159886046245/scratchpad; W=$1; N=$2; [ $W = pat ] && D=$S/pat2/old-studio || D=$S/main/old-studio; O=$S/old/unit/$W.$N; cd $D; timeout 600 python3 -m unittest tests.$N > $O.out 2>&1; echo $? > $O.end
