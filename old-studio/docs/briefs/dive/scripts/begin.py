"""begin.py <step> "<ids>" "<name for the owner>" "<what it gives>" "<since when>": a step of the plan is begun: its points under being built, its work row, its state in the plan (after that: state.py)"""
import json,os,sys,datetime
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))+'/'; sys.path.insert(0,R+'tools'); import pointsrule as rule
step,ids,name,gives,since=sys.argv[1:6]; ids=ids.split()
K=json.load(open(R+'docs/briefs/dive/track.json',encoding='utf-8')); D=json.load(open(R+'tests/points.json',encoding='utf-8'))
rule.leave(K,ids); K['where']['build'][' '.join(ids)]=step+': being built since '+since
K['work'].append(['%s (%s)'%(name,step),gives,'Being built']); K['asof']=datetime.datetime.now(datetime.timezone.utc).strftime('%-d %B %Y, %H:%M UTC'); rule.keep(D,K,R)
f=R+'docs/briefs/dive/plan.json'; s=open(f,encoding='utf-8').read(); i=s.index('"k": "%s"'%step); e=s.index('    }',i); assert '"state"' not in s[i:e],'IT HAS A STATE'
s=s[:e].rstrip()+',\n     "state": "Running: Being built"\n'+s[e:]; json.loads(s); open(f,'w',encoding='utf-8',newline='\n').write(s); print(step,'begun')
