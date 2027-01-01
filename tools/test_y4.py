"""4th year tab: questions, Teach mode, pictures. python3 tools/test_y4.py [lecture ...]   (site on localhost:8765)"""
import sys, json
from playwright.sync_api import sync_playwright
U = 'http://localhost:8765/'; only = [int(x) for x in sys.argv[1:]] or list(range(1, 20)); bad = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'])
    for w, h in ((1148, 802), (390, 844)):
        c = b.new_context(viewport={'width': w, 'height': h}, has_touch=True); g = c.new_page(); g.on('pageerror', lambda e: bad.append(('js', w, str(e))))
        # a question: answer, explanation, saved, missed list, Back, group view keeps nothing
        g.goto(U + 'course.html#y4/12/q'); g.wait_for_selector('.qq .opt')
        D = json.load(open('data/y4/12.json')); q = D['ai'][0]; wrong = (q['a'] + 1) % len(q['o'])
        g.click(f'.qq .opt[data-x="{wrong}"]'); g.wait_for_selector('.qr')
        if json.loads(g.evaluate("localStorage.getItem('ns:y4')")).get(q['i']) != wrong: bad.append(('not saved', w))
        g.click('[data-go="1"]'); g.wait_for_timeout(250)
        if 'question 2 of' not in g.inner_text('.qh'): bad.append(('next', w))
        g.click('.backb'); g.wait_for_timeout(400)
        if 'question 1 of' not in g.inner_text('.qh'): bad.append(('Back did not undo Next', w, g.inner_text('.qh')))
        g.click('[data-s="past"]'); g.wait_for_timeout(200); 
        if 'Past years, question 1' not in g.inner_text('.qh'): bad.append(('set', w))
        g.click('[data-b="miss"]'); g.wait_for_timeout(200)
        if g.locator('.qn button').count() != 1: bad.append(('missed list', w, g.locator('.qn button').count()))
        g.click('[data-b="miss"]'); g.click('[data-b="big"]'); g.wait_for_timeout(200)
        if g.locator('.qr').count(): bad.append(('group view shows the old answer', w))
        g.click('.qq .opt >> nth=0'); n = len(json.loads(g.evaluate("localStorage.getItem('ns:y4')")))
        if n != 1: bad.append(('group view saved an answer', w, n))
        for k in ('y4', 'y4/q', 'y4/see'):
            g.goto(U + 'index.html'); g.goto(U + 'course.html#' + k); g.wait_for_timeout(700)
            if g.evaluate("document.documentElement.scrollWidth") > w + 1: bad.append(('wide', k, w))
        # Teach mode: every step of every lecture, with what comes on the stage
        for L in only:
            g.goto(U + 'index.html'); g.goto(U + f'course.html#y4/{L}'); g.wait_for_selector('#teach'); g.wait_for_timeout(300); g.click('#teach'); steps = 0
            while steps < 90:
                g.wait_for_timeout(120); steps += 1
                o = g.evaluate("(()=>{const r=document.querySelector('.tc');if(!r)return null;const b=r.querySelector('.tcb');return {h:r.querySelector('h1').textContent,x:b.scrollWidth-b.clientWidth,next:r.querySelector('[data-t=next]').textContent}})()")
                if not o: break
                if o['x'] > 2: bad.append(('teach wide', L, w, o['h'], o['x']))
                if o['next'] in ('Finish', 'Exam questions'): g.click('[data-t=next]'); break
                g.click('[data-t=next]')
            g.wait_for_timeout(400)
            if '/q' not in g.evaluate('location.hash'): bad.append(('teach did not end at the questions', L, w, steps))
        c.close()
    b.close()
print('\n'.join(map(str, bad)) or 'OK: 4th year tab')
