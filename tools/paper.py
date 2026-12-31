#!/usr/bin/env python3
"""Find and add openly licensed figures. Licence is read from the paper itself; anything not CC BY / CC BY-SA / CC0 / public domain is refused.
  paper.py search "epidural hematoma CT lens" [n]        papers with CC BY licence (Europe PMC)
  paper.py look PMC123 [PMC456 ...]                      captions + a contact sheet picture (path printed) of every figure
  paper.py text PMC123 [word]                            paper text (or the paragraphs holding a word)
  paper.py add COURSE KEY PMC123 FILE.jpg [--crop x0,y0,x1,y1] [--max 1100] [--dark|--light]
        crop is in fractions 0-1. Writes site/img/co/KEY.webp and work/COURSE/figs.json. KEY must start with the course prefix.
  paper.py wiki COURSE KEY "File:Name.jpg" [--crop ..]   the same from Wikimedia Commons (PD / CC0 / CC BY / CC BY-SA only)
  paper.py sheet COURSE                                  contact sheet of everything you added, to check by eye"""
import sys,os,re,json,subprocess,urllib.parse,html,io
from PIL import Image,ImageDraw
W='.work'; SITE='.'; C=W+'/cache'; os.makedirs(C,exist_ok=True)
def get(u,b=False):
    for _ in range(3):
        r=subprocess.run(['curl','-sL','-m','60','-w','%{http_code}','-o',f'/tmp/p{os.getpid()}',u],capture_output=True,text=True)
        if r.stdout.startswith('200'):
            d=open(f'/tmp/p{os.getpid()}','rb').read(); return d if b else d.decode('utf8','replace')
    raise SystemExit(f'could not fetch {u} ({r.stdout})')
def files(p):
    x=get(f'https://pmc-oa-opendata.s3.amazonaws.com/?list-type=2&prefix={p}.')
    k=re.findall(r'<Key>([^<]+)</Key>',x)
    if not k: raise SystemExit(p+': not in the open-access set')
    v=max(int(re.match(re.escape(p)+r'\.(\d+)/',a)[1]) for a in k); return [a for a in k if a.startswith(f'{p}.{v}/')]
def xml(p):
    f=f'{C}/{p}.xml'
    if not os.path.exists(f):
        k=[a for a in files(p) if a.endswith('.xml')]
        if not k: raise SystemExit(p+': no XML')
        open(f,'w').write(get('https://pmc-oa-opendata.s3.amazonaws.com/'+k[0]))
    return open(f).read()
strip=lambda s: html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',s))).strip()
def meta(p):
    x=xml(p); fm=x.split('<body')[0]
    lic=' '.join(re.findall(r'<(?:license|ali:license_ref)[^>]*>.*?</(?:license|ali:license_ref)>',fm,re.S))+' '.join(re.findall(r'<license[^>]*>',fm))
    m=re.search(r'creativecommons\.org/(licenses|publicdomain)/([a-z-]+)/?(\d\.\d)?',lic,re.I); L=None
    if m: L='CC0' if m[2].lower()=='zero' else 'CC '+m[2].upper()+(' '+m[3] if m[3] else '')
    au=re.findall(r'<contrib [^>]*contrib-type="author".*?</contrib>',fm,re.S); sn=[strip(re.search(r'<surname>(.*?)</surname>',a,re.S)[1]) for a in au if '<surname>' in a]
    j=strip((re.search(r'<journal-title>(.*?)</journal-title>',fm,re.S) or ['',''])[1]); y=(re.search(r'<pub-date[^>]*>.*?<year>(\d{4})</year>',fm,re.S) or [0,'?'])[1]
    d=(re.search(r'<article-id pub-id-type="doi">(.*?)</article-id>',fm) or [0,''])[1]; t=strip((re.search(r'<article-title>(.*?)</article-title>',fm,re.S) or [0,''])[1])
    who=(sn[0]+(' et al.' if len(sn)>2 else f' and {sn[1]}' if len(sn)==2 else '')) if sn else 'Unknown'
    return dict(lic=L,src=f'{who}, {j} {y}',doi=d,title=t)
def ok(L): return bool(L) and re.match(r'CC0|CC BY(-SA)?( |$)',L) is not None
def figs(p):
    x=xml(p); fl={os.path.basename(a):a for a in files(p)}; out=[]
    for f in re.findall(r'<fig[ >].*?</fig>',x,re.S):
        g=re.findall(r'xlink:href="([^"]+)"',f); lab=strip((re.search(r'<label>(.*?)</label>',f,re.S) or [0,''])[1]); cap=strip((re.search(r'<caption.*?</caption>',f,re.S) or [''])[0])
        for h in g:
            for n in fl:
                if n==h or os.path.splitext(n)[0]==os.path.splitext(h)[0]:
                    if n.lower().endswith(('.jpg','.png','.jpeg','.gif','.webp')): out.append((n,fl[n],lab,cap)); break
    return out
def img(k):
    f=f"{C}/{k.replace('/','_')}"
    if not os.path.exists(f): open(f,'wb').write(get('https://pmc-oa-opendata.s3.amazonaws.com/'+urllib.parse.quote(k),True))
    return Image.open(f)
def save(course,key,im,entry,crop,mx,dark):
    pre=json.load(open(W+'/prefix.json'))[course]
    if not key.startswith(pre+'-'): raise SystemExit(f'KEY must start with {pre}-')
    im=im.convert('RGB')
    if crop: a=[float(v) for v in crop.split(',')]; im=im.crop((int(a[0]*im.width),int(a[1]*im.height),int(a[2]*im.width),int(a[3]*im.height)))
    if max(im.size)>mx: im.thumbnail((mx,mx),Image.LANCZOS)
    if min(im.size)<140 or max(im.size)<300: print('WARNING small picture',im.size)
    im.save(f'{SITE}/img/co/{key}.webp',quality=82,method=6)
    if dark is None: g=im.convert('L').resize((40,40)); e=[g.getpixel(q) for q in [(0,0),(39,0),(0,39),(39,39),(20,0),(0,20),(39,20),(20,39)]]; dark=sorted(e)[4]<110
    d=f'{W}/{course}'; os.makedirs(d,exist_ok=True); p=d+'/figs.json'; J=json.load(open(p)) if os.path.exists(p) else {}
    J[key]=[im.width,im.height,*entry,1 if crop else 0,1 if dark else 0]; json.dump(J,open(p,'w'),indent=0,ensure_ascii=False); print('added',key,J[key])
def opt(a,n,d=None):
    if n in a: i=a.index(n); v=a[i+1]; del a[i:i+2]; return v
    return d
def sheet(items,out,cw=430):
    rows=[];
    for n,im,t in items:
        im=im.convert('RGB'); im.thumbnail((cw-10,340)); rows.append((n,im,t))
    cols=3; R=-(-len(rows)//cols); S=Image.new('RGB',(cols*cw,max(1,R)*385),(60,62,70)); D=ImageDraw.Draw(S)
    for i,(n,im,t) in enumerate(rows): x,y=i%cols*cw,i//cols*385; S.paste(im,(x+5,y+5)); D.text((x+6,y+350),n[:62],fill='white'); D.text((x+6,y+366),t[:66],fill=(200,200,205))
    S.save(out,quality=85); print('PICTURE',out)
if __name__=='__main__':
    a=sys.argv[1:]
    if not a: print(__doc__); sys.exit()
    c=a.pop(0)
    if c=='search':
        n=a[1] if len(a)>1 else 12; q=f'({a[0]}) AND OPEN_ACCESS:y AND (LICENSE:"cc by" OR LICENSE:"cc0" OR LICENSE:"cc by-sa")'
        d=json.loads(get('https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&resultType=core&pageSize=%s&query=%s'%(n,urllib.parse.quote(q))))
        print(d['hitCount'],'papers')
        for r in d['resultList']['result']: print(r.get('pmcid'),r.get('pubYear'),r.get('license'),'|',(r.get('title') or '')[:120],'|',(r.get('journalInfo') or {}).get('journal',{}).get('title','')[:40])
    elif c=='look':
        it=[]
        for p in a:
            try:
                m=meta(p); print(f"\n{p} [{m['lic']}{'' if ok(m['lic']) else '  NOT USABLE'}] {m['title'][:110]} | {m['src']}")
                if not ok(m['lic']): continue
                for n,k,l,cap in figs(p):
                    im=img(k); print(f'  {n} {im.size} {l}: {cap[:330]}'); it.append((p+' '+n,im.copy(),l+' '+cap))
            except SystemExit as e: print(p,e)
        if it: sheet(it[:30],f"{W}/cache/look_{a[0]}_{len(a)}.jpg")
    elif c=='text':
        t=xml(a[0]); b=t[t.find('<body'):]; ps=[strip(p) for p in re.findall(r'<(?:p|td|title)[ >].*?</(?:p|td|title)>',b,re.S)]
        w=a[1].lower() if len(a)>1 else None; o='\n'.join(p for p in ps if not w or w in p.lower()); print(o[:14000])
    elif c=='add':
        cr=opt(a,'--crop'); mx=int(opt(a,'--max',1100)); dk=True if '--dark' in a else False if '--light' in a else None; a=[v for v in a if v not in('--dark','--light')]; co,key,p,f=a; m=meta(p)
        if not ok(m['lic']): raise SystemExit(f"{p} licence is {m['lic']}: not usable")
        k=[q for q in figs(p) if q[0]==f]
        if not k: raise SystemExit('no such figure; run look')
        if re.search(r'(reprinted|reproduced|adapted) (with permission|from)|permission|copyright|©',k[0][3],re.I): print('CHECK the caption for third-party rights:',k[0][3][:300])
        save(co,key,img(k[0][1]),[m['src'],m['doi'],m['lic']],cr,mx,dk)
    elif c=='wiki':
        cr=opt(a,'--crop'); mx=int(opt(a,'--max',1100)); dk=True if '--dark' in a else False if '--light' in a else None; a=[v for v in a if v not in('--dark','--light')]; co,key,t=a
        d=json.loads(get('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1400&titles='+urllib.parse.quote(t))); pg=list(d['query']['pages'].values())[0]
        if 'imageinfo' not in pg: raise SystemExit('not found on Commons')
        i=pg['imageinfo'][0]; e=i['extmetadata']; L=e.get('LicenseShortName',{}).get('value',''); au=strip(e.get('Artist',{}).get('value','Unknown'))[:60]
        if not re.match(r'(CC0|CC BY(-SA)?( |$)|Public domain|PD)',L,re.I): raise SystemExit('licence is '+L+': not usable')
        im=Image.open(io.BytesIO(get(i.get('thumburl') or i['url'],True))); save(co,key,im,[au+', Wikimedia Commons',i['descriptionurl'],L],cr,mx,dk)
    elif c=='sheet':
        J=json.load(open(f'{W}/{a[0]}/figs.json')); sheet([(k,Image.open(f'{SITE}/img/co/{k}.webp'),v[2]) for k,v in J.items()],f'{W}/{a[0]}/sheet.jpg')
