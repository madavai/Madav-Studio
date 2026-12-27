"""state.py <step> "<ids>" <pass|check|back|build> "<where it stands, in the tracker>" "<the words of its work row>" "<state in the plan, after Running: >": a step changes hands, in the tracker and the plan"""
import json,os,sys,datetime
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))+'/'; sys.path.insert(0,R+'tools'); import pointsrule as rule
step,ids,where,said,work,plan=sys.argv[1:7]; ids=ids.split()
K=json.load(open(R+'docs/briefs/dive/track.json',encoding='utf-8')); D=json.load(open(R+'tests/points.json',encoding='utf-8'))
rule.leave(K,ids); K['where'][where][' '.join(ids)]=step+': '+said
row=[r for r in K['work'] if '('+step+')' in r[0]]; assert len(row)==1,'NO WORK ROW: '+step
row[0][2]=work; K['asof']=datetime.datetime.now(datetime.timezone.utc).strftime('%-d %B %Y, %H:%M UTC'); rule.keep(D,K,R)
f=R+'docs/briefs/dive/plan.json'; s=open(f,encoding='utf-8').read(); i=s.index('"k": "%s"'%step); j=s.index('"state": "',i)+10; e=s.index('"',j)
assert '"k":' not in s[i+5:j],'NO STATE: '+step
open(f,'w',encoding='utf-8',newline='\n').write(s[:j]+'Running: '+plan+s[e:]); print(step,where,'the old state:',s[j:e])
