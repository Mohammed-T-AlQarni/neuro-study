#!/usr/bin/env python3
"""Put every course's figs.json into the site's figs.js (safe to run any time)."""
import json,glob,os,fcntl
S='./figs.js'; L=open('/tmp/figs.lock','w'); fcntl.flock(L,fcntl.LOCK_EX)
b=open(S).read().split('/* new courses */')[0].rstrip()
A={}
for f in sorted(glob.glob('.work/*/figs.json')):
    for k,v in json.load(open(f)).items():
        if os.path.exists(f'./img/co/{k}.webp'): A[k]=v
        else: print('no picture file for',k)
open(S,'w').write(b+'\n/* new courses */\nObject.assign(FIGS, '+json.dumps(A,ensure_ascii=False,separators=(',',':'))+');\n'); print(len(A),'pictures')
