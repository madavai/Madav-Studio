# docs2.sh "<title>" [points]: commit and push the documents branch at once; the guards side by side; then the pull request and its merge
set -e; cd /home/user/DTCKit; S=/tmp/claude-0/s/248258239353/scratchpad; B=madavai/confident-cerf-f5vsh8; T="$1"; L=https://claude.ai/code/session_01R7sWUMReqX6dfR2455aK6p
git add docs tests/points.json .claude/after-compact.md private; git diff --cached --quiet && { echo "NOTHING TO MERGE"; exit 1; }
git commit -qm "$T

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: $L"; git fetch -q origin main $B; git merge -q --no-edit origin/main; git merge -q -s ours --no-edit origin/$B
git push -q -u origin $B 2>&1 | grep -v "^remote:" || true; H=$(git rev-parse HEAD); [ "$(git ls-remote origin refs/heads/$B | cut -f1)" = "$H" ] || { echo "PUSHED IS NOT HERE"; exit 1; }
G="tests.test_rules tests.test_names tests.test_oldnames tests.test_points_list"; [ "$2" = points ] && G="$G tests.test_points"; P=""
for g in $G; do ( python3 -m unittest $g > $S/g-$g.log 2>&1 ) & P="$P $!"; done
for q in $P; do wait $q || { echo "GUARDS FAIL (pushed to the branch, not merged)"; tail -n 5 $S/g-tests.*.log; exit 1; }; done
N=$(gh api repos/dtckit/dtckit/pulls -f title="$T" -f head=$B -f base=main -f body="Documents and the list alone.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

$L" --jq .number)
for i in $(seq 1 150); do s=$(gh api repos/dtckit/dtckit/pulls/$N --jq .mergeable_state 2>/dev/null || true); [ "$s" = clean ] && break; sleep 3; done; [ "$s" = clean ] || { echo "NOT CLEAN: $N $s"; exit 1; }
gh api -X PUT repos/dtckit/dtckit/pulls/$N/merge -f merge_method=squash -f sha=$H -f commit_title="$T (#$N)" -f commit_message="Documents and the list alone." --jq '"\(.merged) \(.sha[0:8])"'
git fetch -q origin main; git diff --quiet $H origin/main && echo "main holds it"; git merge -q --no-edit origin/main; git push -q origin $B 2>&1 | grep -v "^remote:" || true
