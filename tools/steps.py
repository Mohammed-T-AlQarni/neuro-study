import sys,asyncio
from playwright.async_api import async_playwright
from PIL import Image
async def main():
    course,a,bb,w,h,wait=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6])
    out=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--no-sandbox'])
        c=await b.new_context(viewport={'width':w,'height':h},service_workers='block'); pg=await c.new_page(); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.on('console',lambda m:errs.append(m.text[:200]) if m.type=='error' else None)
        for n in range(a,bb+1):
            await pg.goto(f'http://localhost:8765/course.html#{course}/{n}'); await pg.reload(); await pg.wait_for_timeout(1500)
            k=await pg.evaluate("document.querySelectorAll('.stp').length")
            for i in range(k):
                await pg.evaluate("i=>document.querySelector('#s'+i).scrollIntoView({block:'start',behavior:'instant'})",i); await pg.wait_for_timeout(wait); f=f'/tmp/s/{course}_{n}_{i}.jpg'; await pg.screenshot(path=f,type='jpeg',quality=70); out.append(f)
            ov=await pg.evaluate("[...document.querySelectorAll('.rd,.chk,.try')].filter(e=>e.scrollWidth>e.clientWidth+2).length"); print(n,k,'overflow',ov,errs); errs.clear()
        await b.close()
    im=[Image.open(f) for f in out]; cols=3; s=.62; ww,hh=int(w*s),int(h*s); W=Image.new('RGB',(ww*cols,hh*((len(im)+cols-1)//cols)))
    for i,x in enumerate(im): W.paste(x.resize((ww,hh)),((i%cols)*ww,(i//cols)*hh))
    W.save('/tmp/s/'+sys.argv[1]+'_steps.jpg',quality=80); print(W.size)
asyncio.run(main())
