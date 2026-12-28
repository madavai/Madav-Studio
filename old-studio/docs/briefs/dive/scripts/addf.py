# addf.py <plan step> <by> <often> <held> <what> <today> <wanted>: a fault into the list, tracker, plan and the page's number
import json,os,re,subprocess,sys
S='/tmp/claude-0/s/248258239353/scratchpad/';os.chdir('/home/user/DTCKit')
step,by,often,held,what,today,want=sys.argv[1:]
json.dump({"where":"next","by":by,"held":held,"list":[[often,what,today,want]]},open(S+'f.json','w'),ensure_ascii=False)
o=subprocess.run(['python3','docs/briefs/dive/scripts/faults.py',S+'f.json'],capture_output=True,text=True);n=re.findall(r'^(F\d+)-F\d+$',o.stdout,re.M)
if not n: sys.exit(o.stdout+o.stderr)
n=n[0];f='docs/briefs/dive/plan.json';d=json.load(open(f,encoding='utf-8'))
[s.__setitem__('points',s['points']+' '+n) for r in d['rounds'] for s in r['steps'] if s['k']==step]
open(f,'w',encoding='utf-8',newline='\n').write(json.dumps(d,ensure_ascii=False,indent=1)+'\n')
f='docs/handoff.md';s=open(f,encoding='utf-8').read();k=int(n[1:])
s=s.replace('The next free fault: F%d.'%k,'The next free fault: F%d.'%(k+1)).replace('F590 to F%d, each'%(k-1),'F590 to F%d, each'%k)
open(f,'w',encoding='utf-8',newline='\n').write(s);print(n,o.stdout.split('\n')[-3])
