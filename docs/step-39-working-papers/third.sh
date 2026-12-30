#!/bin/bash
S=/tmp/claude-0/s/159886046245/scratchpad; mkdir -p $S/walk; while [ ! -f $S/old/finished2 ]; do sleep 3; done; cd /home/user/Madav-Studio
i=0; while IFS= read -r w; do i=$((i+1)); node tools/old-walk.mjs --only "$w" --at-once 3 --results $S/walk/$i.json > $S/walk/$i.log 2>&1; echo "$? $w" >> $S/walk/ends; done <<'L'
VS1
FL2b: 
FR-B: play
FR-N: 
Y-B: a living
FN2: a formula whose
HF5: a sheet that shows
DA5b: 
R-Total-3
OE1c
DW1: a source
CP1a: every
CP1b: a chart
SV1c: 
L
cd old-studio; node tools/points.js D36 D78 F147 F290 F342 F421 C1 C40 F319 F566 D77 F700 F674 F345 > $S/walk/points.log 2>&1; echo "$? points" >> $S/walk/ends; echo done > $S/walk/finished
