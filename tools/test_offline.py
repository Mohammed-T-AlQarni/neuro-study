import asyncio,subprocess
from playwright.async_api import async_playwright
B='http://localhost:8793/'
async def m():
    srv=subprocess.Popen(['python3','-m','http.server','8793','--bind','127.0.0.1'],cwd='.',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); await asyncio.sleep(1)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); c=await b.new_context(viewport={'width':1148,'height':802}); g=await c.new_page()
        await g.goto(B+'study.html#offline'); await g.wait_for_timeout(5000); print(await g.evaluate("document.getElementById('offx').innerText"),flush=True)
        await g.evaluate("[...document.querySelectorAll('.lc button.btn')].find(x=>/save/i.test(x.textContent)).click()")
        for i in range(40):
            await g.wait_for_timeout(3000); t=await g.evaluate("document.getElementById('offx').innerText")
            if 'Everything is saved' in t: break
        print(t,flush=True); srv.kill(); await asyncio.sleep(1)
        for u,q in [('course.html#trauma/5','canvas'),('course.html#infect/3','img'),('lab.html#sleep/night','canvas'),('osce.html#exam/ul/drift','.ot table, .ovn'),('lab.html#vertigo/eyes','.lgal img')]:
            await g.goto(B+u); await g.wait_for_timeout(2500); print('offline',u,await g.evaluate(f"document.querySelectorAll('{q}').length"),flush=True)
        await g.evaluate("document.querySelector('.lgal a').click()"); await g.wait_for_timeout(3000)
        print('clip offline',await g.evaluate("(()=>{const v=document.querySelector('video');return v&&[v.readyState,v.videoWidth,+v.currentTime.toFixed(1),v.error&&v.error.message]})()"))
        print('range',await g.evaluate("(async()=>{const r=await fetch(document.querySelector('video').src,{headers:{Range:'bytes=0-1'}});return [r.status,r.headers.get('Content-Range'),(await r.arrayBuffer()).byteLength]})()"))
        await b.close()
asyncio.run(m())
