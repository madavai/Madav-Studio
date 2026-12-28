"""The walk's blocks named, on this repository and on another checkout of it (main's), side by side: the same failing checks, or which differ. python3 reds.py <main's checkout> <names>"""
import concurrent.futures as cf, os, re, subprocess, sys
MAIN = sys.argv[1]
def one(a):
    cwd, k = a; src = open(os.path.join(cwd, 'tools/check-served.js'), encoding='utf-8').read().split('\n'); heads = [l.strip() for l in src if re.match(r'^  // ---- ', l)]
    j = [i for i, l in enumerate(heads) if l.startswith('// ---- ' + k)][0]; cut = lambda t: t.split(' (')[0]
    r = subprocess.run(['node', 'tools/check-block.js', cut(heads[j]), cut(heads[j + 1])], capture_output=True, text=True, cwd=cwd, timeout=900)
    bad = sorted(re.sub(r'  \(.*', '', l)[:140] for l in r.stdout.split('\n') if l.startswith('  FAIL')); return bad if 'Block passed' in r.stdout or bad else ['stopped: ' + (re.findall(r'^\S*(?:Error|page\.\w+).*$', r.stderr, re.M) or ['?'])[0][:140]]
L = sys.argv[2:]
with cf.ThreadPoolExecutor(4) as ex: got = list(ex.map(one, [(c, k) for k in L for c in ('.', MAIN)]))
for i, k in enumerate(L):
    a, b = got[2 * i], got[2 * i + 1]; print(k, '|', len(a), 'here,', len(b), 'on main |', 'the same' if a == b else 'DIFFER\n   here: %s\n   main: %s' % (a, b))
