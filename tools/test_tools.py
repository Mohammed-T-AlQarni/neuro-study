# opens every tool and item of the given courses, presses its buttons, reports errors
import asyncio,sys
from playwright.async_api import async_playwright
B=sys.argv[1]; W,H=int(sys.argv[2]),int(sys.argv[3])
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); c=await b.new_context(viewport={'width':W,'height':H},service_workers='block'); g=await c.new_page(); E=[]
        g.on('pageerror',lambda e:E.append(str(e)[:160])); g.on('response',lambda r: r.status>=400 and E.append(f'{r.status} {r.url}'))
        for k in sys.argv[4:]:
            await g.goto(f'{B}lab.html#{k}'); await g.wait_for_timeout(1500)
            T=await g.evaluate(f"Object.entries(LAB['{k}'].tools).map(([t,T])=>[t,T.type,(T.items||T.cases||[]).map(x=>x.id)])"); n=0
            for t,ty,ids in T:
                for h in [t]+[f'{t}/{i}' for i in ids]+([f'{t}/test'] if ty in('stack','trace','pics') else [])+([f'{t}/compare'] if ty=='pics' else []):
                    await g.evaluate(f"location.hash='{k}/{h}'"); await g.wait_for_timeout(260); n+=1
                    r=await g.evaluate("(()=>{const a=document.querySelector('#app');return [a.innerText.length,document.documentElement.scrollWidth-innerWidth,[...document.querySelectorAll('.lcl button')].length]})()")
                    if r[0]<60 or r[1]>1: E.append(f'{h}: text {r[0]} overflow {r[1]}')
                    if ty=='cases' and '/' in h:
                        for q in range(8):
                            o=await g.evaluate("(()=>{const o=[...document.querySelectorAll('.opt:not(:disabled)')];if(!o.length)return 0;o[0].click();return 1})()")
                            if not o: break
                            await g.wait_for_timeout(60)
                        if not await g.evaluate("!!document.querySelector('.lend')"): E.append(h+': case does not finish')
                    if h.endswith('/test'):
                        for q in range(20):
                            if not await g.evaluate("(()=>{const o=document.querySelector('.opt');if(!o)return 0;o.click();return 1})()"): break
                            await g.wait_for_timeout(80); await g.evaluate("document.querySelector('#nx')?.click()"); await g.wait_for_timeout(120)
                        if not await g.evaluate("/right/.test(document.querySelector('.card h3')?.textContent||'')"): E.append(h+': test does not finish')
            L=await g.evaluate(f"NEWC['{k}'][4]")
            for i in range(1,L+1):
                await g.goto(f'{B}course.html#{k}/{i}'); await g.reload(); await g.wait_for_timeout(900); r=await g.evaluate("[document.querySelectorAll('.stp').length,document.documentElement.scrollWidth-innerWidth]"); 
                if r[0]<4 or r[1]>1: E.append(f'lecture {i}: {r}')
            print(k,n,'tool pages',L,'lectures',E or 'ok'); E.clear()
        await b.close()
asyncio.run(m())
