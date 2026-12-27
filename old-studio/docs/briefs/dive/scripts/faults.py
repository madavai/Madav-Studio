"""faults.py <file.json>: adds faults to the one list and to the tracker, and makes the owner's page anew. File: {"where": "back|build|next", "held": "words", "by": "data|slides", "list": [[often, what, today, wanted], ...]}
The way in is the one of tools/points-list.py (tools/pointsrule.py, `put`): the next free number, a twin of the same name refused, nothing written then."""
import json,os,sys
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))); sys.path[:0]=[R,os.path.join(R,'tools')]
import pointsrule as rule
q=json.load(open(sys.argv[1],encoding='utf-8')); T,K=rule.both(R)
try:
    rule.ahead(T,'F',R)
    new=[rule.put(T,'F',w,t,good=g,often=o,by=q['by'],state='work',held=q['held']) for o,w,t,g in q['list']]
except rule.Fault as e: sys.exit('Nothing is written: %s'%e)
K['where'][q['where']]={'%s-%s'%(new[0],new[-1]):q['held'],**K['where'][q['where']]}
rule.keep(T,K,R); os.system('"%s" "%s" --write'%(sys.executable,os.path.join(R,'tools','points-list.py')))
from tests import test_points as t; print(t.faults(T,None,None,K)); print('%s-%s'%(new[0],new[-1]))
