import re,json,subprocess,sys,urllib.parse as u
def get(url): return subprocess.run(['curl','-sL','-m','25','-H','Accept-Language: en','-A','Mozilla/5.0 (X11; Linux x86_64) Chrome/130',url],capture_output=True,text=True).stdout
def vids(h):
    m=re.search(r'var ytInitialData = (\{.*?\});</script>',h,re.S)
    if not m: return []
    out=[];seen=set()
    def w(o):
        if isinstance(o,dict):
            v=o.get('videoRenderer')
            if v and v.get('videoId') not in seen:
                seen.add(v['videoId']); g=lambda k:(v.get(k)or{}).get('simpleText') or ''.join(r['text'] for r in (v.get(k)or{}).get('runs',[]))
                out.append((v['videoId'],g('title'),g('lengthText'),g('viewCountText').replace(' views',''),g('ownerText') or g('longBylineText')))
            for x in o.values(): w(x)
        elif isinstance(o,list): [w(x) for x in o]
    w(json.loads(m[1])); return out
if __name__=='__main__':
    for q in sys.argv[1:]:
        url=f"https://www.youtube.com/{q.split(' ',1)[0]}/search?query={u.quote(q.split(' ',1)[1])}" if q.startswith('@') else "https://www.youtube.com/results?search_query="+u.quote(q)
        print('##',q)
        for v in vids(get(url))[:22]: print('|'.join(v)[:150])
