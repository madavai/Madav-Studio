import re,sys,collections
def sm(p):
    t=collections.Counter(); sheets=0; per=[]
    for l in open(p).read().split('\n'):
        m=re.match(r'^    (\w+) ([\d,]+):',l)
        if m: t[m[1]]+=int(m[2].replace(',','')); per[-1][1][m[1]]=int(m[2].replace(',',''))
        elif re.match(r'^  \S',l): sheets+=1; per.append((sheets,{}))
    return t,per
for p in sys.argv[1:]:
    t,per=sm(p); print(p.split('/')[-1],sum(t.values()),dict(t)); print([x for x in per if x[1]])
