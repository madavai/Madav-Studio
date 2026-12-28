# wb.sh <branch> <sha8>: the owner's workbook compared cell by cell on a builder's head; the log stays in this session. $S/all: a light clone with the whole history
# (git clone --filter=blob:none --no-checkout <url> $S/all), so that a branch is read in seconds and $S/main stays free
S=/tmp/claude-0/s/248258239353/scratchpad; W=$S/wb-$2; cd $S/all || exit 1
git fetch -q origin $1 && { [ -d $W ] || git worktree add -q --detach $W FETCH_HEAD; }; cd $W || exit 1; echo "head $(git rev-parse --short=8 HEAD) wanted $2"
python3 -m engine build --test >/dev/null 2>&1; timeout 1500 node tools/check-workbook.mjs $S/owner-book/test-workbook.xlsx > $S/owner-book/check-$2.log 2>&1; echo "exit $?"
sed -n 2p $S/owner-book/check-$2.log | sed -E 's/“[^”]*”/“…”/g' | cut -c1-220; grep -E "^  [^ ].*: [0-9]+ rows" $S/owner-book/check-$2.log | sed -E 's/^  .*: ([0-9]+ rows by [0-9]+ columns there, [0-9]+ by [0-9]+ here).*(every cell the same)?.*/\1 \2/' | cut -c1-120; grep -E "^    (missing|extra|figure|word|spaces|day|dead|result) [0-9]+" $S/owner-book/check-$2.log | sed -E 's/^    ([a-z]+ [0-9]+):.*/\1/' | sort | uniq -c; tail -1 $S/owner-book/check-$2.log | cut -c1-80
