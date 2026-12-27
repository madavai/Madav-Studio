#!/bin/bash
# recall.sh <main's built folder> <the head's built folder> <a folder for the prints> <file> ...: rec.js on each file with both, four at a time, then compared
M=$1; H=$2; O=$3; shift 3; D=$(cd "$(dirname "$0")" && pwd); mkdir -p "$O"; export M H O D
printf '%s\n' "$@" | while read -r f; do echo "main $f"; echo "head $f"; done | xargs -P 4 -L 1 bash -c 'if [ "$0" == main ]; then s=$M; else s=$H; fi; node "$D/rec.js" "$s" "$1" 2>&1 | tail -1 > "$O/$0-$(basename "$1").txt"'
bad=0; for f in "$@"; do n=$(basename "$f"); if cmp -s "$O/main-$n.txt" "$O/head-$n.txt"; then echo "SAME   $(cut -c1-330 "$O/head-$n.txt")"; else bad=1; echo "DIFFER main: $(cat "$O/main-$n.txt")"; echo "       head: $(cat "$O/head-$n.txt")"; fi; done; exit $bad
