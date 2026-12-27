"""landed.py <pr> "<ids done>" "<what it is>" "<what to try>" "<link version>" ["<work row>|<new words>"]: a merge into the tracker and the status page; the lines "how the owner can check it" come from the pull request. The owner's page (docs/points.md) is made anew."""
import json,os,re,sys,subprocess,datetime
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))+'/'; sys.path.insert(0,R+'tools'); import pointsrule as rule
n,ids,what,tryit,ver=sys.argv[1:6]; T=datetime.datetime.utcnow().strftime('%H:%M'); ids=ids.split()
g=lambda q:subprocess.run(['gh','api','repos/dtckit/dtckit/pulls/'+n,'--jq',q],capture_output=True,text=True).stdout.strip()
body,sha=g('.body'),g('.merge_commit_sha')[:8]
f=R+'docs/briefs/dive/track.json'; K=json.load(open(f,encoding='utf-8'))
rule.leave(K,ids)
F=[i for i in ids if i[0]=='F']; D=json.load(open(R+'tests/points.json',encoding='utf-8')); P={p['id']:p for p in D['points']}
if F: K['where']['done'][' '.join(F)]='On your link, #'+n
for i in ids:
    m=re.search(r'^[-*] \**%s\**:?\**:? *(.+)$'%i,body,re.M) or re.search(r'\b%s\**: *(.+)$'%i,body,re.M)
    if i not in K['try']:
        if m: K['try'][i]=m[1].strip().replace('**','')
        else: print('NO LINE FOR',i)
    if i[0]!='F':
        p=P[i]; ok=rule.can_be_done(p); print(i,'done' if ok else 'STAYS '+p['state']); 
        if ok: p['state']='done'
sys.path.insert(0,R); from tests import test_points as TP; print('THE GUARD SAYS',TP.faults(D,None,None,K))      # an end left out needs its reason (`left`) before the documents merge
K['merged'].insert(0,[datetime.datetime.utcnow().strftime('%-d %b, ')+T,'#'+n,what,tryit]); K['asof']=datetime.datetime.utcnow().strftime('%-d %B %Y, ')+T+' UTC'
for a in sys.argv[6:]:
    k,w=a.split('|',1); K['work']=[r if r[0]!=k else [r[0],r[1],w] for r in K['work'] if r[0]!=k or w]
rule.keep(D,K,R); os.system('"%s" "%s" --write'%(sys.executable,R+'tools/points-list.py'))      # the list, the tracker and the owner's page
f=R+'docs/handoff-data.md'; s=open(f,encoding='utf-8').read()
s=re.sub(r'1798\d+-\w{4} of `main` \w+','%s of `main` %s'%(ver,sha),s); s=re.sub(r'(## The state \(24 December 2026, )[\d:]+',r'\g<1>'+T,s); s=re.sub(r'`main` is \w+: ','`main` is %s: %s (#%s); '%(sha,what[0].lower()+what[1:],n),s,1)
s=re.sub(r'#%s(?: \([^)]*\))?, '%n,'',s) if False else s
open(f,'w',encoding='utf-8').write(s)
