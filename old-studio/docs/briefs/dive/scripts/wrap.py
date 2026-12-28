"""wrap.py: the status page's paragraphs that hold a line over 200 characters are wrapped again at 199; says how many lines the page has (150 at most)"""
import os,re,textwrap
p=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))+'/docs/handoff.md'
L=open(p,encoding='utf-8').read().split('\n'); out=[]; i=0; ind=lambda l:len(l)-len(l.lstrip())
while i<len(L):
    l=L[i]; j=i+1
    if l.strip() and not l.startswith('#'):
        while j<len(L) and L[j].strip() and not re.match(r'\s*([-*] |\d+\. |#)',L[j]) and ind(L[j])>ind(l): j+=1
    if max(len(x) for x in L[i:j])>200:
        n=ind(l); out+=textwrap.wrap(' '.join(x.strip() for x in L[i:j]),199,initial_indent=' '*n,subsequent_indent=' '*(n+2),break_long_words=False,break_on_hyphens=False)
    else: out+=L[i:j]
    i=j
open(p,'w',encoding='utf-8',newline='\n').write('\n'.join(out)); print(len(out)-1,'lines; over 200:',[k+1 for k,x in enumerate(out) if len(x)>200])
