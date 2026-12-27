# size.py <ref>...: beforeAppKB of the committed site/ of each ref, and the largest scripts before the shell
import re,subprocess,sys
R='/tmp/claude-0/s/188619416276/scratchpad/all'
g=lambda *a:subprocess.run(['git','-C',R]+list(a),capture_output=True).stdout
F=re.compile(r'<script id="([\w-]+)"(?: data-part)? src="js/([\w-]+\.[0-9a-f]{10}\.js)"( defer)?></script>')
def sizes(ref):
    p=g('show',ref+':site/index.html').decode(); kb=lambda t:len(t.encode())/1024
    ids=F.findall(p); at=[i for i,m in enumerate(ids) if m[0]=='shell-app'][0]
    t={l.split('\t')[1][8:]:int(l.split()[3])/1024 for l in g('ls-tree','-l',ref,'site/js/').decode().splitlines()}
    head=kb(p[:p.index('<script id="shell-app"')]); rows=[(t[m[1]],m[0]) for m in ids[:at+1]]
    return head,rows
out={}
for r in sys.argv[1:]:
    h,rows=sizes(r); out[r]=h+sum(x for x,_ in rows); print('%-34s %.1f  (page before the shell %.1f)'%(r,out[r],h))
print('ceiling 6430'); h,rows=sizes(sys.argv[1]); print('largest on',sys.argv[1],', '.join('%s %.0f'%(n,k) for k,n in sorted(rows,reverse=True)[:22]))
