"""after.py <step> <points finished> <sha8> <pr> "<HH:MM of the merge>" <link version> <file of rows>: after landed.py: the choices taken for the owner (a JSON list of [title, what, why]) into the tracker, the step out of the plan, the counts, the app's head and the link's version into the status page"""
import json,os,re,sys,datetime
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))+'/'; sys.path.insert(0,R+'tools'); import pointsrule as rule
step,n,sha,pr,at,ver,rows=sys.argv[1:8]; n=int(n); now=datetime.datetime.now(datetime.timezone.utc)
K=json.load(open(R+'docs/briefs/dive/track.json',encoding='utf-8')); D=json.load(open(R+'tests/points.json',encoding='utf-8'))
new=[[now.strftime('%-d %b, ')+at,'To review: %s (%s)'%(a,step),b,c] for a,b,c in json.load(open(rows,encoding='utf-8'))]
K['decided'][0:0]=new; rule.keep(D,K,R)
f=R+'docs/briefs/dive/plan.json'; s=open(f,encoding='utf-8').read(); i=s.index('"k": "%s"'%step); a=s.rindex('    {\n',0,i); b=s.index('    },\n',i)+len('    },\n')
s=s[:a]+s[b:]; json.loads(s); open(f,'w',encoding='utf-8',newline='\n').write(s)
p=R+'docs/handoff.md'; t=open(p,encoding='utf-8').read()
def sub(pat,rep):
    global t
    t,k=re.subn(pat,rep,t,count=1,flags=re.S); assert k==1,pat
m=re.search(r'\*\*The score\*\*: (\d+) points done, (\d+) left',t); sub(r'\*\*The score\*\*: \d+ points done, \d+ left','**The score**: %d points done, %d left'%(int(m[1])+n,int(m[2])-n))
old=re.search(r'on the Studio link: (\w{8}) ',t)[1]; sub(r'on the Studio link: .*?\n(?=###)','on the Studio link: %s (%s, #%s, %s %s UTC).\n'%(sha,step,pr,now.strftime('%-d %B'),at))
sub(r'Live version `[\w-]+`, from \w+','Live version `%s`, from %s'%(ver,sha)); sub(r'On `main` \w{8}: the unit suite','On `main` %s: the unit suite'%sha)
i=t.index('  - %s ('%step) if '  - %s ('%step in t else t.index('- **%s ('%step); j=min(x for x in (t.find('\n  - ',i+3),t.find('\n- ',i+3)) if x>0)+1; t=t[:i]+t[j:]
open(p,'w',encoding='utf-8',newline='\n').write(t); print(step,'out;',len(new),'rows;',m[1],'->',int(m[1])+n,'; was',old)
