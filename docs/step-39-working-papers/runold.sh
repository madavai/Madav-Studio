#!/bin/bash
# runold.sh <mine|main> <check>: one old check program, its words and its end kept
S=/tmp/claude-0/s/159886046245/scratchpad; W=$1; N=$2; [ $W = mine ] && D=/home/user/Madav-Studio/old-studio || D=$S/main/old-studio; O=$S/old/$W/$N; rm -f $O.*; cd $D
A=(); [ $N = check-template ] && A=(); if [ $W = mine ]; then export READS=$O.reads NODE_OPTIONS="--require $S/hook.cjs"; fi
timeout 900 node tools/$N.mjs "${A[@]}" > $O.out 2>&1; echo $? > $O.end
