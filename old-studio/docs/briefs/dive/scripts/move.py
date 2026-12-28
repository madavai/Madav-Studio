"""move.py "<ids>|<status>|<words>" ... ["work:<name>|<words>"]: moves points in the tracker, and makes the owner's page anew"""
import os,sys
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))); sys.path.insert(0,os.path.join(R,'tools'))
import pointsrule as rule
T,K=rule.both(R)
for a in sys.argv[1:]:
    if a.startswith('work:'):
        n,w=a[5:].split('|',1); K['work']=[[r[0],r[1],w] if r[0]==n else r for r in K['work'] if r[0]!=n or w]; continue
    ids,st,w=a.split('|',2); ids=rule.span(ids); rule.leave(K,ids); K['where'][st][' '.join(ids)]=w
try: rule.where(T,K)
except rule.Fault as e: sys.exit('Nothing is written: %s'%e)
rule.keep(T,K,R); os.system('"%s" "%s" --write'%(sys.executable,os.path.join(R,'tools','points-list.py')))
