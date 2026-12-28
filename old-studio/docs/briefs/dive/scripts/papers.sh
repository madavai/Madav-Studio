# papers.sh "<title>": tracker and plan made anew, the two guards, a commit on the coordinator's branch
S=/tmp/claude-0/s/248258239353/scratchpad; cd /home/user/DTCKit; bash docs/briefs/dive/scripts/tracker.sh | tail -1; python3 docs/briefs/dive/plan.py $S/track | tail -1 || exit 1
awk 'length>200{print "LONG",NR} END{if(NR>150)print "LINES",NR}' docs/handoff.md
python3 -m unittest tests.test_points_list > $S/a.log 2>&1 & python3 -m unittest tests.test_rules > $S/b.log 2>&1 & wait; tail -qn1 $S/a.log $S/b.log | sort | uniq -c
git add docs tests/points.json; git commit -qm "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01R7sWUMReqX6dfR2455aK6p"; git push -q origin madavai/confident-cerf-f5vsh8 2>&1 | grep -v "^remote:"; git status -sb | head -2
