# mergedocs.sh <pr> "<title>": merges the documents' pull request when it is clean at the pushed head
cd /home/user/DTCKit; H=$(git rev-parse HEAD); s=$(gh api repos/dtckit/dtckit/pulls/$1 --jq '"\(.mergeable_state) \(.head.sha)"'); [ "$s" = "clean $H" ] || { echo "NOT YET: $s"; exit 1; }
gh api -X PUT repos/dtckit/dtckit/pulls/$1/merge -f merge_method=squash -f sha=$H -f commit_title="$2 (#$1)" -f commit_message="Documents and the list alone." --jq '"\(.merged) \(.sha[0:8])"'
git fetch -q origin main; git diff --quiet $H origin/main && echo "main holds it"; git merge -q --no-edit origin/main; git push -q origin madavai/confident-cerf-f5vsh8 2>&1 | grep -v remote:
