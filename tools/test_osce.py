"""NeurOSCE page: every address, video only after a tap, offline note, ticks, Back, layout at two sizes, links to the site.
   Video hosts are replaced by stand-ins, so this does not prove that a clip still exists: check that in a real browser.
   python3 tools/test_osce.py [folder for screenshots]"""
import asyncio, re, sys, os
from playwright.async_api import async_playwright
U = 'http://localhost:8765/'; OUT = sys.argv[1] if len(sys.argv) > 1 else None
SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480"><rect width="640" height="480" fill="#445"/><circle cx="320" cy="200" r="90" fill="#99a"/></svg>'
bad = 0
def T(n, x, more=''):
    global bad; bad += not x; print('ok ' if x else 'BAD', n, '' if x else more, flush=True)
async def main():
  async with async_playwright() as pw:
    b = await pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for w, h in ((1148, 802), (390, 844)):
      c = await b.new_context(viewport={'width': w, 'height': h}, service_workers='block', has_touch=w < 500); g = await c.new_page(); er = []; asked = []
      g.on('pageerror', lambda e: er.append(str(e)[:200]))
      async def ext(r):
        u = r.request.url
        if u.startswith(U): return await r.continue_()
        asked.append(u); fr = r.request.resource_type == 'document'
        await r.fulfill(content_type='text/html' if fr else 'image/svg+xml', body='<body style="background:#234;color:#fff">player</body>' if fr else SVG)
      await c.route('**/*', ext); tag = f'{w}'
      go = lambda a: g.goto(U + 'osce.html' + a)
      async def shot(n, full=False):
        if OUT: os.makedirs(OUT, exist_ok=True); await g.screenshot(path=f'{OUT}/{tag}_{n}.png', full_page=full)
      over = lambda: g.evaluate('document.documentElement.scrollWidth - innerWidth')
      wait = g.wait_for_timeout; back = lambda: g.locator('.backb').click()
      await go(''); await wait(300)
      T(f'{tag} four tabs, no Course link', await g.locator('.nav a').all_inner_texts() == ['Examination', 'Signs', 'History', 'Practice'], str(await g.locator('.nav a').all_inner_texts()))
      T(f'{tag} in the menu', await g.locator('.modlist a[aria-current]').get_attribute('href') == 'osce.html')
      await g.locator('.modmenu summary').click(); await wait(100); await g.locator('.modlist a').last.scroll_into_view_if_needed(); r = await g.locator('.modlist a').last.bounding_box(); T(f'{tag} last menu entry can be reached', r and r['y'] + r['height'] <= h, str(r)); await shot('menu'); await g.keyboard.press('Escape'); await shot('list')
      for k in ('signs', 'history', 'practice'):
        await g.locator(f'.nav a[data-r={k}]').click(); await wait(150); full = await g.evaluate("k=>!!({signs:OSC.sg,history:OSC.hx,practice:OSC.pr})[k]", k); T(f'{tag} {k} ' + ('is filled' if full else 'says Coming next'), ('not ready yet' in await g.locator('#app').inner_text()) != full)
      await back(); await wait(200); T(f'{tag} Back to history', g.url.endswith('#history'))
      ex = await g.evaluate("OSC.ex.map(x=>({id:x.id,s:x.steps.map(s=>s.id)}))")
      links = set()
      for x in ex:
        for s in [''] + ['/' + k for k in x['s'] + ['check', 'present']]:
          await go(f"#exam/{x['id']}{s}"); await g.wait_for_timeout(330 if OUT else 120); n = f"{tag} {x['id']}{s}"
          T(n + ' opens', await g.locator('#app h2').count() > 0 and await over() <= 0, f'overflow {await over()}'); await shot(f"{x['id']}{s.replace('/', '_')}", True)
          T(n + ' loads no player before a tap', await g.locator('iframe').count() == 0)
          links |= set(await g.evaluate("[...document.querySelectorAll('.ogo a')].map(a=>a.getAttribute('href')).filter(h=>h[0]!='#')"))
          if await g.locator('.ov').count():
            v = await g.locator('.ovf, .ovw').first.bounding_box(); t = await g.locator('.ot h2').first.bounding_box()
            T(n + ' video place', (v['x'] > t['x'] + t['width'] - 2) if w > 900 else (v['y'] + v['height'] <= t['y']), f'{v} {t}')
            if w > 900:
              await g.mouse.move(300, 500); await g.mouse.wheel(0, 700); await wait(200); v = await g.locator('.ov').bounding_box(); T(n + ' video stays in view', v['y'] >= 90 and v['y'] + v['height'] <= h + 1, str(v)); await shot(f"{x['id']}{s.replace('/', '_')}_scrolled")
      # signs: every page; on a wide screen the normal test and the patient are both in view
      sg = await g.evaluate("(OSC.sg||[]).map(s=>s.id)"); bads = []
      for k in sg:
        await go('#signs/' + k); await wait(300 if OUT else 60); o = await over(); r = await g.evaluate("(()=>{const f=[...document.querySelectorAll('.ovf')].filter(e=>e.offsetParent).map(e=>e.getBoundingClientRect()),a=document.querySelector('.ov').getBoundingClientRect(),h=document.querySelector('.ot h2').getBoundingClientRect();return {n:f.length,all:document.querySelectorAll('.osl').length,bottom:a.bottom,left:f[0].left,hr:h.right,top:f[0].top,ht:h.top,ifr:document.querySelectorAll('iframe').length}})()")
        links |= set(await g.evaluate("[...document.querySelectorAll('.ogo a')].map(a=>a.getAttribute('href')).filter(h=>h[0]!='#')"))
        if o > 0 or r['ifr'] or (w > 900 and (r['n'] != r['all'] or r['bottom'] > h + 1 or r['left'] < r['hr'] - 2)) or (w < 900 and (r['n'] != 1 or r['top'] > r['ht'])): bads.append((k, o, r))
        if OUT: await shot('sg_' + k)
      if sg: T(f'{tag} {len(sg)} signs', not bads, str(bads[:4]))
      if sg:
        await go('#signs/drift'); await wait(200); await g.locator('.osl.p .ovp').click(); await wait(150); T(f'{tag} sign plays', await g.locator('.osl.p iframe').count() == 1)
        if w < 900: await g.locator('[data-vd=n]').click(); await wait(100); T(f'{tag} Normal on the phone', await g.locator('.osl.n .ovf').is_visible() and not await g.locator('.osl.p').is_visible()); await back(); await wait(100); T(f'{tag} Back to the patient', await g.locator('.osl.p').is_visible())
        await go('#exam/ul/drift'); await wait(150); await g.locator('.ogo a[href="#signs/drift"]').click(); await wait(200); T(f'{tag} step to sign', g.url.endswith('#signs/drift')); await back(); await wait(200); T(f'{tag} Back to the step', g.url.endswith('#exam/ul/drift'))
      # histories: general structure, every complaint and every disease
      hx = await g.evaluate("(OSC.hx||[]).flatMap(x=>[x.id,...x.dz.map(d=>x.id+'/'+d.id)])"); bads = []
      for k in (['general'] + hx if hx else []):
        await go('#history/' + k); await wait(300 if OUT else 60); o = await over(); links |= set(await g.evaluate("[...document.querySelectorAll('.ogo a, .osrc a')].map(a=>a.getAttribute('href')).filter(h=>!/^(#|http)/.test(h))"))
        if o > 0 or await g.locator('#app h2').count() != 1 or await g.locator('iframe').count(): bads.append((k, o))
        if OUT: await shot('hx_' + k.replace('/', '_'), True)
      if hx:
        T(f'{tag} {len(hx)} history pages', not bads, str(bads[:4])); await go('#history/headache'); await wait(150); await g.locator('[data-ck]').first.click(); T(f'{tag} question ticked', (await g.locator('#cn').inner_text()).startswith('Tick what you asked: 1 of')); await back(); await wait(100); T(f'{tag} Back undoes it', await g.locator('[data-ck].on').count() == 0)
      # joined to the site: home card, menu, search, lectures, backup
      ids = set(await g.evaluate("[...OSC.ex.flatMap(e=>['exam/'+e.id,...e.steps.map(s=>`exam/${e.id}/${s.id}`)]),...OSC.sg.map(s=>'signs/'+s.id),...OSC.hx.flatMap(h=>['history/'+h.id,...h.dz.map(d=>`history/${h.id}/${d.id}`)]),'history/general',...OSC.pr.map(p=>'practice/'+p.id)]")); cnt = await g.evaluate("[OSC.ex.length,OSC.sg.length,OSC.hx.length,OSC.pr.length].join()")
      await g.goto(U + 'index.html'); await wait(500); T(f'{tag} home numbers are right', cnt == ','.join(re.findall(r'\d+', x)[0] for x in await g.locator('.od span').all_inner_texts()), cnt); T(f'{tag} home fits', await over() <= 0); await shot('home'); T(f'{tag} home menu', await g.locator('.nav a[href="osce.html"]').count() == 1)
      if tag == '1148':
        await g.click('.findbar'); await wait(800); so = {x[3].split('#')[1] for x in await g.evaluate('SEARCH.o')}; T('search has every page', so == ids, str(list(so ^ ids)[:5]))
        for q, u in [('hoffmann', 'signs/hoff'), ('lower limb examination', 'exam/ll'), ('cauda equina history', 'history/back'), ('spurling', 'signs/spurl'), ('gowers', 'signs/gowers')]:
          await g.fill('.srt input', q); await wait(200); h = await g.evaluate("[...document.querySelectorAll('.sri')].map(a=>a.getAttribute('href'))"); T(f'search {q}', any(x.endswith(u) or x.split('#')[-1].startswith(u + '/') for x in h[:4]), str(h[:4]))
        await shot('search'); await g.goto(U + 'course.html#ms/2'); await g.wait_for_selector('.bed a'); bd = await g.evaluate("Object.values(BED).flatMap(x=>x.split('; ').map(y=>y.split('=')[0]))"); T(f'{len(bd)} lecture links lead somewhere', not set(bd) - ids, str(set(bd) - ids));
        await g.locator('.bed').scroll_into_view_if_needed(); await shot('bed'); await g.locator('.bed a').first.click(); await wait(500); T('lecture opens the sign', 'osce.html#signs/ino' in g.url); await back(); await wait(600); T('Back returns to the lecture', 'course.html#ms/2' in g.url, g.url)
      await g.goto(U + 'osce.html#practice'); await wait(400)
      # practice: every patient from door to result
      prs = await g.evaluate("(OSC.pr||[]).map(p=>[p.id,p.check.map(c=>c[0])])"); bads = []
      for k, ch in prs:
        await go('#practice/' + k); await wait(80); await g.locator('#go').click(); await wait(80); o = await over()
        for q in ch[1:3]: await g.locator(f'[data-q={q}]').click()
        said = await g.locator('.olog p').count(); await g.locator('#fin').click(); await wait(50); await g.locator('#sh').click(); await wait(80); t = await g.locator('#app').inner_text()
        links |= set(await g.evaluate("[...document.querySelectorAll('.ogo a, .osrc a')].map(a=>a.getAttribute('href')).filter(h=>!/^(#|http)/.test(h))"))
        if o > 0 or await over() > 0 or said != 5 or f'You missed {len(ch) - 2} of {len(ch)}' not in t: bads.append((k, o, said))
      if prs:
        T(f'{tag} {len(prs)} practice patients', not bads, str(bads[:4])); await go('#practice'); await wait(100); T(f'{tag} result saved', 'important points missed' in await g.locator('.ocard').first.inner_text())
        await go('#practice/p2'); await wait(100); await g.locator('#ag').click(); await wait(80); await g.locator('[data-tm="1"]').click(); await g.locator('#go').click(); await wait(2300); T(f'{tag} timer runs', (await g.locator('#tl').inner_text()) in ('7:58', '7:57'), await g.locator('#tl').inner_text())
        await g.locator('[data-q=heart]').click(); await wait(60); ans = await g.evaluate("(()=>{const e=innerWidth>900?document.querySelector('.olog p:last-child'):[...document.querySelectorAll('.oans')].find(x=>!x.hidden);const r=e.getBoundingClientRect();return [e.textContent,r.top>0&&r.bottom<=innerHeight&&r.height>0]})()"); T(f'{tag} answer in view', 'No.' in ans[0] and ans[1], str(ans)); await shot('run')
        await back(); await wait(80); T(f'{tag} Back takes the question back', await g.locator('[data-q].on').count() == 0); await back(); await wait(150); T(f'{tag} Back to the door', await g.locator('#go').count() == 1)
      # videos, Back
      await go('#exam/ul/drift'); await wait(300); await g.locator('.ovp').click(); await wait(300); src = await g.locator('iframe').get_attribute('src')
      T(f'{tag} tap plays YouTube at the step', 'youtube-nocookie.com/embed/4uAAjYzi7SY?start=45' in src, src)
      await g.locator('[data-vg=pos]').click(); await wait(150); T(f'{tag} other group stops the film', await g.locator('iframe').count() == 0 and 'patient' in await g.locator('.ovc').inner_text())
      await g.locator('.ovp').click(); await wait(300); T(f'{tag} tap plays Utah', 'entry_id=0_bcb3hac4' in await g.locator('iframe').get_attribute('src'))
      i = await g.evaluate('NSBack.index()'); await back(); await wait(200); T(f'{tag} Back returns to How to do it', await g.locator('[data-vg=how].on').count() == 1 and await g.evaluate('NSBack.index()') == i)
      await g.locator('.orow a').nth(4).click(); await wait(250); T(f'{tag} step row', g.url.endswith('/tone')); await g.locator('.onext .btn').last.click(); await wait(250); T(f'{tag} Next', g.url.endswith('/power')); await back(); await wait(250); await back(); await wait(250); T(f'{tag} Back twice', g.url.endswith('/drift'))
      await g.keyboard.press('ArrowRight'); await wait(200); T(f'{tag} arrow key', g.url.endswith('/tone'))
      # ticks
      await go('#exam/ul/drift'); await wait(200)
      for j in range(3): await g.locator('[data-ck]').nth(j).click()
      T(f'{tag} step ticked in the row', await g.locator('.orow [data-st=drift].ok').count() == 1); await back(); await wait(150); T(f'{tag} Back undoes a tick', await g.locator('[data-ck].on').count() == 2)
      await g.reload(); await wait(300); T(f'{tag} ticks are saved', await g.locator('[data-ck].on').count() == 2 and await g.evaluate("Object.keys(JSON.parse(localStorage['ns:osce']).t).length") == 2)
      await go('#exam/ul/check'); await wait(200); T(f'{tag} checklist count', (await g.locator('#cn').inner_text()).startswith('2 of ')); await g.locator('#cc').click(); await wait(150); T(f'{tag} cleared', await g.locator('[data-ck].on').count() == 0); await back(); await wait(200); T(f'{tag} Back restores ticks', await g.locator('[data-ck].on').count() == 2)
      # offline
      await go('#exam/ul/tone'); await wait(300); await c.set_offline(True); await wait(200); T(f'{tag} offline note', await g.locator('.ovn').inner_text() == 'This video needs internet.'); await g.locator('.ovp').click(force=True, position={'x': 20, 'y': 20}); await wait(100); T(f'{tag} no empty player offline', await g.locator('iframe').count() == 0); await shot('offline'); await c.set_offline(False); await wait(200); T(f'{tag} note goes when online', await g.locator('.ovn').count() == 0)
      if w > 900:
        for l in sorted(links):
          n = len(er); await g.goto('about:blank'); await g.goto(U + l); await g.wait_for_function("document.querySelector('#app') && document.querySelector('#app').innerText.length > 20", timeout=9000); await wait(400); T('link ' + l, len(er) == n and await g.locator('#app').inner_text() != '' , str(er[n:])); 
      T(f'{tag} no errors', not er, str(er)); await c.close()
    await b.close()
  print('ALL GOOD' if not bad else f'{bad} BAD'); sys.exit(bool(bad))
asyncio.run(main())
