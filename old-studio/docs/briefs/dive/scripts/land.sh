# land.sh <pr> <sha8> "<title>" [merge]: a step by squash, a group with a merge commit; merges a pull request that is clean at that head, then builds the link's page and tries it
S=/tmp/claude-0/s/248258239353/scratchpad; N=$1
for i in $(seq 1 12); do s=$(gh api repos/dtckit/dtckit/pulls/$N --jq '"\(.mergeable_state) \(.head.sha)"'); case "$s" in unknown*) sleep 3;; *) break;; esac; done
case "$s" in "clean $2"*) ;; *) echo "NOT MERGED: $s"; exit 1;; esac
gh api -X PUT repos/dtckit/dtckit/pulls/$N/merge -f merge_method=${4:-squash} -f sha=${s#clean } -f commit_title="$3 (#$N)" -f commit_message="The details, the checks and the reviews: the pull request." --jq '"\(.merged) \(.sha[0:8])"' || exit 1
cd $S/main; git fetch -q origin main; git checkout -q -f origin/main; (python3 -m engine build && python3 -m engine artifact) 2>&1 | tail -1 | cut -c1-40; cp .artifacts/dtc-portal.html .artifacts/index.html; cat .artifacts/example/brenvo.v; echo
for i in 3 5 9; do (timeout 60 node $S/try$i.js .artifacts/dtc-portal.html > $S/t$i.out 2>&1; echo "try$i: $(tail -1 $S/t$i.out | cut -c1-100)") & done; wait; git log -1 --oneline
