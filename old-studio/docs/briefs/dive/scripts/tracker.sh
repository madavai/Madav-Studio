# tracker.sh: the owner's tracker made anew from the working copy, ready to send (index.html in $S/track), and his page docs/points.md with it
S=/tmp/claude-0/s/248258239353/scratchpad; cd /home/user/DTCKit; python3 tools/points-list.py --write; rm -rf $S/track; python3 docs/briefs/dive/track.py $S/track | tail -1; python3 -I - <<'P'
p='/tmp/claude-0/s/248258239353/scratchpad/track/index.html';t=open(p,encoding='utf-8').read();k='<title>Every point and where it stands</title>'
assert t.count(k)==1
t=t.replace(k,k+'\n<meta name="claude:search" content="The tracker of Madav Studio: every point of the build in four sections, Done, Work in progress, Next steps and Not part of the scope. Next steps stand in the order of the plan, each point with what good looks like and how to check it. Search, filter by area, chart or round, and download it all as a workbook. A status report, light and dark.">')
open(p,'w',encoding='utf-8',newline='\n').write(t)
P
