# what each older check forbids, laid into the moved lines: on main, here as it is, and here with the line proposed
import subprocess, os, sys, re
S=os.getcwd(); TS='packages/ground-host/src/assist-messages-page-holds.ts'; OLD='old-studio/templates/assist.js'; MADE='old-studio/templates/assist-cleaner-description.js'
F={ 'a listener on a window\'s own veil': ('test_away.Away.test_windows', '.target === back', 'if (m.never && m.target === back) return "";', 'if (m.never && m!.target === back) return "";'),
    'a work panel that goes away by itself': ('', '', 'if (m.never) PORTAL.away.open(back, "fl-pane");', 'if (m.never) (globalThis as Raw).PORTAL.away.open(back, "fl-pane");'),
    'a word of the old rows of themes': ('', '', 'if (m.never) return "themeTiles";', "if (m.never) return 'themeTiles';"),
    'the name of a secret': ('', '', 'if (m.never) return "ANTHROPIC_API_KEY";', "if (m.never) return 'ANTHROPIC_API_KEY';"),
    'the name of a secret, in a note': ('', '', '/* ANTHROPIC_API_KEY */', '/* ANTHROPIC_API_KEY */'), 'no fault: the control': ('', '', '', '') }
LINES=[('test_away.py','(read("templates", "assist-cleaner-description.js") + read("..", "packages", "ground-values", "src", "assist-cleaner-description.ts") if p == "assist.js" else "")','(read("templates", "assist-cleaner-description.js") + read("..", "packages", "ground-values", "src", "assist-cleaner-description.ts") + read("..", "packages", "ground-host", "src", "assist-messages-page-holds.ts") if p == "assist.js" else "")'),
 ('test_away.py','''        for p in ["shell/head.js", "editor/panel.js", "assist.js"]:
            s = read("templates", *p.split("/"))
''','''        for p in ["shell/head.js", "editor/panel.js", "assist.js"]:
            s = read("templates", *p.split("/")) + (read("templates", "assist-cleaner-description.js") + read("..", "packages", "ground-host", "src", "assist-messages-page-holds.ts") if p == "assist.js" else "")
'''),
 ('test_menu.py','parts.read("../../packages/ground-values/src/assist-cleaner-description.ts") + ','parts.read("../../packages/ground-values/src/assist-cleaner-description.ts") + parts.read("../../packages/ground-host/src/assist-messages-page-holds.ts") + '),
 ('test_assist.py','"../../packages/ground-values/src/assist-cleaner-description.ts", ','"../../packages/ground-values/src/assist-cleaner-description.ts", "../../packages/ground-host/src/assist-messages-page-holds.ts", ')]
R=lambda p: open(p,encoding='utf-8').read()
def W(p,t): open(p,'w',encoding='utf-8').write(t)
def run(root):
    out=[]
    for t in ('test_away','test_menu','test_assist'):
        r=subprocess.run([sys.executable,'-W','ignore','-c','import unittest,subprocess,sys\ndef no(*a,**k): raise unittest.SkipTest("a program")\nsubprocess.run=no\nunittest.main(module="tests.%s",argv=["x"])'%t],cwd=root+'/old-studio',capture_output=True,text=True)
        bad=re.findall(r'^(?:FAIL|ERROR): (\w+)',r.stderr,re.M); out+= ['%s:%s'%(t,b) for b in bad]
    return ', '.join(out) or 'green'
m0=R('fault-main/'+OLD); t0=R('fault/'+TS); tests={f:R('fault/old-studio/tests/'+f) for f,_,_ in LINES}
for name,(_,_,old,ts) in F.items():
    a='    var m = e.data, src = e.source'; assert m0.count(a)==1; W('fault-main/'+OLD,m0.replace(a,'    '+old.replace('return "themeTiles"','G.x = "themeTiles"').replace('return "ANTHROPIC_API_KEY"','G.x = "ANTHROPIC_API_KEY"').replace('m.never','e.never').replace('m.target','e.target').replace('return ""','return')+'\n'+a)); on=run('fault-main'); W('fault-main/'+OLD,m0)
    a='function idOf(m: Message): string { '; assert t0.count(a)==1; W('fault/'+TS,('declare const back: Raw;\n' if 'back' in ts else '')+t0.replace(a,a+ts+' ') if 'back' not in ts else t0.replace("export type Message","declare const back: Raw;\nexport type Message").replace(a,a+ts+' '))
    b=subprocess.run(['node','tools/bridge.mjs','--write'],cwd='fault',capture_output=True,text=True); here=run('fault')
    for f,x,y in LINES: assert R('fault/old-studio/tests/'+f).count(x)==1,(f,x[:40]); W('fault/old-studio/tests/'+f,R('fault/old-studio/tests/'+f).replace(x,y))
    with_=run('fault'); [W('fault/old-studio/tests/'+f,t) for f,t in tests.items()]; W('fault/'+TS,t0)
    print('-',name,'\n   on main:',on,'\n   as it is:',here,'\n   with the lines:',with_, '' if b.returncode==0 else '\n   BRIDGE '+b.stderr[-200:],flush=True)
subprocess.run(['node','tools/bridge.mjs','--write'],cwd='fault',capture_output=True)
