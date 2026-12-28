"""The sizes of a built portal page: the whole, gzipped, and by block (scripts, styles, data), the ten largest, and pictures and
fonts written in as data. Usage: python3 tools/perf/sizes.py site/index.html"""
import re,sys,gzip
s=open(sys.argv[1],encoding='utf-8').read()
b=s.encode()
print("total bytes",len(b),"gzip",len(gzip.compress(b,6)))
items=[]
for m in re.finditer(r'<(script|style)([^>]*)>(.*?)</\1>',s,re.S):
    tag,attr,body=m.groups()
    idm=re.search(r'id="([^"]+)"',attr); tm=re.search(r'type="([^"]+)"',attr)
    items.append((len(body.encode()),tag,(idm.group(1) if idm else ''),(tm.group(1) if tm else ''),body[:60].replace('\n',' ')))
items.sort(reverse=True)
tot={}
for n,tag,i,t,h in items: tot[(tag,t)]=tot.get((tag,t),0)+n
print("by tag/type:",{k:v for k,v in tot.items()})
print("count",len(items))
for it in items[:10]: print(it)
du=re.findall(r'data:[a-z/+.-]+;base64,[A-Za-z0-9+/=]+',s)
print("data URIs",len(du),sum(len(x) for x in du))
kinds={}
for x in du:
    k=x[:x.index(';')]; kinds[k]=kinds.get(k,0)+len(x)
print(sorted(kinds.items(),key=lambda x:-x[1])[:10])
