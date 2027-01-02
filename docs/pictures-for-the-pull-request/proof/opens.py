# which unit files open assist.js or its made script: every opening noted, every start of a program skipped. python3 opens.py <test file>
import sys, os, subprocess, unittest, io, traceback
seen=set()
def hook(ev,args):
    if ev=='open' and isinstance(args[0],(str,bytes,os.PathLike)):
        p=os.fspath(args[0]); p=p.decode() if isinstance(p,bytes) else p
        if p.endswith(('templates/assist.js','templates/assist-cleaner-description.js')):
            f=[x for x in traceback.extract_stack() if '/tests/' in x.filename]
            seen.add((os.path.basename(p), (os.path.basename(f[-1].filename)+':'+str(f[-1].lineno)) if f else '?'))
sys.addaudithook(hook)
class Skip(unittest.SkipTest): pass
def no(*a,**k): raise unittest.SkipTest('a program')
subprocess.run=subprocess.Popen=subprocess.check_output=subprocess.check_call=subprocess.call=no
os.chdir(sys.argv[1]); sys.path.insert(0,'.')
for name in sys.argv[2:]:
    seen.clear()
    try: unittest.TextTestRunner(stream=io.StringIO()).run(unittest.defaultTestLoader.loadTestsFromName('tests.'+name))
    except BaseException as e: print(name,'stopped',type(e).__name__,str(e)[:60])
    for s in sorted(seen): print(name,*s)
