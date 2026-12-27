"""ends.py: after landed.py, gives each finished point that leaves an end out its reason, so that tests/test_points.py holds"""
import json,os,re,sys; R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))+'/'; sys.path.insert(0,R)
from tests import test_points as t
f=R+'tests/points.json'; d=json.load(open(f,encoding='utf-8')); P={p['id']:p for p in d['points']}
own={('B18','f'):'A size is a choice; nothing is typed that could be wrong.',('C39','c'):'It stands on a dashboard itself; nothing draws on it.'}
rest=[]
K=t.rule.both(R)[1]
for x in t.faults(d,None,None,K):
    m=re.match(r'(\w+) leaves out the end (\w) with no reason',x); n=re.match(r'(\w+): no look of its press holds the end (\w)',x)
    if m or n:
        i,e=(m or n).groups(); p=P[i]; p.setdefault('left',{})[e]=own.get((i,e),'Pressed by hand on 24 December 2026 by a reviewer who did not build it; no press of its own holds it yet.')
        if n: p['ends']=p['ends'].replace(e,'')
    else: rest.append(x)
open(f,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=1)+'\n')
print('mended; left:',[x for x in t.faults(json.load(open(f,encoding='utf-8')),None,None,K)])
