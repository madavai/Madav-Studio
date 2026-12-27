import re,subprocess,sys,concurrent.futures as cf
src=open('tools/check-served.js',encoding='utf-8').read().split('\n')
heads=[(i,l.strip()) for i,l in enumerate(src) if re.match(r'^  // ---- ',l)]
want=sys.argv[1:]
def run(k):
    j=k; k=heads[j][1][8:70]; a=heads[j][1]; b=heads[j+1][1] if j+1<len(heads) else ''
    cut=lambda t: t.split(' (')[0] if ' (' in t else t
    try: r=subprocess.run(['node','tools/check-block.js',cut(a),cut(b)],capture_output=True,text=True,timeout=1500)
    except subprocess.TimeoutExpired: return k+': TIMEOUT'
    out=r.stdout+r.stderr; ok=out.count('\n  ok'); bad=[l for l in out.split('\n') if l.startswith('  FAIL')]
    return '%s: %s, %d ok, %d fail %s' % (k, 'passed' if 'Block passed' in out else 'NOT PASSED', ok, len(bad), ' | '.join(x[:220] for x in bad[:3]) + ('' if 'Block passed' in out or bad else out[-300:]))
with cf.ThreadPoolExecutor(4) as ex:
    for k in want:
        if not any(l.startswith('// ---- '+k) for i,l in heads): print(k+': NO SUCH BLOCK')
    for r in ex.map(run,sorted({j for k in want for j,(i,l) in enumerate(heads) if l.startswith('// ---- '+k)})): print(r, flush=True)
