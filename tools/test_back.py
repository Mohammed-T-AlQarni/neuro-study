import asyncio
from playwright.async_api import async_playwright
U='http://localhost:8765/'
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--no-sandbox'])
    for vp in ({'width':1280,'height':860},{'width':390,'height':844}):
      c=await b.new_context(viewport=vp,service_workers='block'); g=await c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200]))
      w=g.wait_for_timeout; T=lambda n,x:print('ok ' if x else 'BAD',n,'' if x else g.url,flush=True)
      back=lambda:g.locator('.backb').click(timeout=15000)
      await g.goto(U+'index.html'); await w(400); T('hidden on home',not await g.locator('.backb').is_visible())
      await g.locator('#crs a').nth(1).click(); await w(700); T('syllabus',g.url.endswith('course.html#stroke'))
      await g.locator('.lecs a').nth(7).scroll_into_view_if_needed(); await w(400); y=await g.evaluate('scrollY'); await g.locator('.lecs a').nth(7).click(); await w(900); T('lecture 8',g.url.endswith('#stroke/8'))
      await back(); await w(900); T('list again',g.url.endswith('#stroke')); y2=await g.evaluate('scrollY'); T(f'same scroll {y} {y2}',abs(y-y2)<6)
      await back(); await w(700); T('home','index' in g.url); T('no back at home',not await g.locator('.backb').is_visible())
      await g.goto(U+'course.html#stroke/3'); await w(1500); i=await g.evaluate("[...document.querySelectorAll('.stp')].findIndex(s=>s.querySelector('.try'))")
      if i>=0:
        await g.locator('.try .btn').first.scroll_into_view_if_needed(); await g.locator('.try .btn').first.click(); await w(2500); T('tool opens in panel',await g.evaluate('PEEK.isOpen')); await g.locator('.pki [data-go]').click(); await w(2500); tool=g.url; T('tool '+tool.split('/')[-1],'course' not in tool)
        await g.locator('.nav a:not(.on)').nth(3).click(); await w(1500); await back(); await w(1200); T('tool view again',g.url==tool)
        await back(); await w(1800); T(f'lesson step {i}',f'#stroke/3@{i}' in g.url); 
        T('step in view',await g.evaluate(f"(()=>{{const r=document.querySelector('#s{i}').getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}})()"))
        await g.locator('.try .btn').first.click(); await w(2500); await g.locator('.pki [data-go]').click(); await w(2500); await g.locator('.nav a:not(.on)').nth(3).click(); await w(1200); await g.locator('.taskbar .btn').click(); await w(1800); T('task bar returns',f'#stroke/3' in g.url)
        await back(); await w(1500); T('then back leaves lecture, not to the tool',g.url!=tool)
      # sheets
      await g.goto(U+'stroke.html#syndromes'); await g.reload(); await w(1000); await g.locator('#st button').nth(1).click(); await w(300); await g.locator('.sign').first.click(); await w(500); h1=await g.locator('#sheetBody h2').first.inner_text(); await g.locator('#sheetBody [data-syn]').first.click(); await w(500); h2=await g.locator('#sheetBody h2').first.inner_text()
      await back(); await w(400); T('sheet back to first',await g.locator('#sheetBody h2').first.inner_text()==h1 and h1!=h2); await back(); await w(400); T('sheet closed',await g.locator('.sheet.open').count()==0); await back(); await w(300); T('cards tab',await g.locator('.card.syn').count()>0)
      # case
      await g.goto(U+'stroke.html#cases'); await g.reload(); await w(900); await g.locator('.case').nth(2).click(); await w(400); t=await g.locator('.file h2').inner_text(); await g.locator('#dh button').nth(0).click(); await g.locator('#dh button').nth(1).click(); await g.locator('#callB').click(); await w(300); await g.locator('.call .opt').first.click(); await g.locator('#go').click(); await w(300)
      T('step 2','Step 2' in await g.locator('.call').inner_text()); await back(); await w(300); x=await g.locator('.call').inner_text(); T('step 1 answered','Step 1' in x and await g.locator('.call .opt[disabled]').count()>0); await back(); await w(300); T('gather',await g.locator('#callB').count()==1 and await g.locator('.clue').count()==2); await back(); await w(300); T('case list',await g.locator('.case').count()>2)
      # drills
      await g.goto(U+'stroke.html#drills'); await g.reload(); await w(700); await g.locator('#start').click(); await w(300)
      q1=await g.locator('.flash .q').inner_text(); await g.locator('.opt').first.click(); await g.locator('#nx').click(); await w(300); await back(); await w(300); T('drill q1',await g.locator('.flash .q').inner_text()==q1 and await g.locator('.opt[disabled]').count()==4); await back(); await w(300); T('drill start',await g.locator('#start').count()==1)
      # lightboxes
      await g.goto(U+'course.html#stroke/1'); await g.reload(); await w(1500); im=g.locator('.fr img').first; await im.scroll_into_view_if_needed(); await w(500); u=g.url.split('@')[0]; await im.click(); await w(300); T('zoom open',await g.locator('.lb.open').count()==1); await back(); await w(300); T('zoom closed, same page',await g.locator('.lb.open').count()==0 and g.url.split('@')[0]==u)
      await g.goto(U+'periph.html#atlas'); await g.reload(); await w(800); await g.locator('.im').first.click(); await w(300); await back(); await w(300); T('plate closed',not await g.locator('#lbp').is_visible() and 'periph' in g.url)
      await g.goto(U+'club.html#quiz'); await g.reload(); await w(700); await g.locator('#qgo').click(); await w(600); await g.locator('#pnext').click(); await w(300); await back(); await w(300); T('club q1',(await g.locator('.stage2 .pill').inner_text()).startswith('1 of')); await back(); await w(300); T('club closed',await g.locator('.stage2').count()==0 and 'club' in g.url)
      # 3D
      await g.goto(U+'anat.html#body'); await g.reload(); await w(9000); await g.locator('.foc [data-f=stem]').click(); await w(1500); await g.locator('[data-t3="bs:Pons"]').click(); await w(300); await g.locator('.under .btn').click(); await w(2500); T('slices','#stem/21' in g.url); await back(); await w(3500); T('back to 3D at brainstem','#body/stem' in g.url)
      print(vp['width'],'errors',er,flush=True); await c.close()
    await b.close()
asyncio.run(main())
