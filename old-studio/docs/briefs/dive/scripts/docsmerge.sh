# docsmerge.sh "<title>": pushes the branch, opens its pull request, merges it, and holds that what was pushed is what stands here
set -e; cd /home/user/DTCKit; B=<your branch>; git fetch -q origin
git merge -q --no-edit origin/main; git merge -q -s ours --no-edit origin/$B
git push -q -u origin $B; H=$(git rev-parse HEAD); [ "$(git ls-remote origin refs/heads/$B | cut -f1)" = "$H" ] || { echo "PUSHED IS NOT HERE"; exit 1; }
[ -n "$(git diff origin/main --stat)" ] || { echo "NOTHING TO MERGE"; exit 1; }
N=$(gh api repos/dtckit/dtckit/pulls -f title="$1" -f head=$B -f base=main -f body="Documents and the list alone.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

<your session>" --jq .number)
for i in $(seq 1 10); do s=$(gh api repos/dtckit/dtckit/pulls/$N --jq .mergeable_state); [ "$s" = clean ] && break; sleep 3; done
gh api -X PUT repos/dtckit/dtckit/pulls/$N/merge -f merge_method=squash -f sha=$H -f commit_title="$1 (#$N)" --jq '"\(.merged) \(.sha[0:8])"'
git fetch -q origin; git diff --quiet $H origin/main && echo "main holds it" || git diff --stat $H origin/main | tail -3
git checkout -q -B $B origin/main; git log -1 --oneline
