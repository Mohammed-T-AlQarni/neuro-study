import asyncio
import os; os.makedirs('/tmp/s',exist_ok=True)
from playwright.async_api import async_playwright
B='http://localhost:8765/'
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); E=[]
        for w,h,n in [(1148,802,'ipad'),(390,844,'ph'),(1600,900,'pc')]:
            c=await b.new_context(viewport={'width':w,'height':h},service_workers='block'); g=await c.new_page(); g.on('pageerror',lambda e:E.append(str(e)[:200]))
            await g.goto(B+'index.html'); await g.wait_for_timeout(700); await g.screenshot(path=f'/tmp/s/sh_{n}.png')
            await g.click('.findbar'); await g.wait_for_timeout(900)
            if n=='ipad':
                for q in ['Wallenberg','ptosis','GBS','haematoma','hematoma','extradural','epidural','bells palsy','foot drop','parkinsn','miningitis','tpa','alteplase','Babinski','pronator drift','medulla','triphasic waves','levodopa','ring lesion','papilloedema','bppv treatment','weak leg','double vision','brudzinski','zzzzqq','C7','median nerve','facial palsy','nihss','pain and temperature loss','diplopia']:
                    await g.fill('.srt input',q); await g.wait_for_timeout(160)
                    r=await g.evaluate("[performance.now()|0,document.querySelector('.srn')?.innerText||'',[...document.querySelectorAll('.sri')].slice(0,4).map(a=>a.querySelector('b').innerText+' <'+a.querySelector('small').innerText.slice(0,38)+'>').join(' ; '),document.querySelectorAll('.sri').length]"); print(q,'→',r[3],r[1],'|',r[2])
            await g.fill('.srt input','ptosis'); await g.wait_for_timeout(300); await g.screenshot(path=f'/tmp/s/sr_{n}.png')
            await g.keyboard.press('Enter'); await g.wait_for_timeout(1600); print(n,g.url, await g.evaluate("[scrollY|0,document.querySelector('.srb').hidden]") if 'course' not in g.url else 'arrived', await g.evaluate("document.documentElement.scrollWidth-innerWidth"))
            await g.screenshot(path=f'/tmp/s/sa_{n}.png')
            for pg in ['anat.html#body','stroke.html#cases','epi.html#eeg','lab.html#trauma/ct','course.html#sleep/2']:
                await g.goto(B+pg); await g.wait_for_timeout(900); print(pg,await g.evaluate("(()=>{const r=document.querySelector('.srbtn').getBoundingClientRect(),t=document.querySelector('.top').getBoundingClientRect();return [r.left|0,r.right|0,r.top|0,t.height|0,document.documentElement.scrollWidth-innerWidth]})()"))
                if n!='pc': await g.screenshot(path=f'/tmp/s/st_{n}_{pg[:4]}.png',clip={'x':0,'y':0,'width':w,'height':130})
            await g.keyboard.press('/'); await g.wait_for_timeout(700); print('slash',await g.evaluate("!document.querySelector('.srb')?.hidden")); await g.keyboard.press('Escape'); print('esc',await g.evaluate("document.querySelector('.srb').hidden"))
        print(E); await b.close()
asyncio.run(m())
