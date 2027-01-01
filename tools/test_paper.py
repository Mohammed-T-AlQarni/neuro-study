"""The slide-over paper: draw, erase, undo, pages, save, reopen, per lecture, list, half and full, phone. Pictures in /tmp/s."""
import sys, os, math
from playwright.sync_api import sync_playwright
U = 'http://localhost:8765/'; os.makedirs('/tmp/s', exist_ok=True); bad = []
def ok(c, t): print(('ok   ' if c else 'BAD  ') + t); c or bad.append(t)
def wave(p, x, y, n=40, w=160, h=18):
    p.mouse.move(x, y); p.mouse.down()
    for i in range(n): p.mouse.move(x + w * i / n, y + h * math.sin(i / 3))
    p.mouse.up()
NOTES = "PAPER.all().then(a=>a.map(n=>[n.key,n.title,n.pages.map(p=>p.length)]))"
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=swiftshader'])
    c = b.new_context(service_workers='block', viewport={'width': 1148, 'height': 802}); p = c.new_page(); errs = []
    p.on('pageerror', lambda e: errs.append(str(e))); p.goto(U + 'course.html#y4/5'); p.wait_for_selector('.les h1')
    p.click('.ptr [data-ptr=paper]'); p.wait_for_selector('.pp.open'); p.wait_for_timeout(500)
    wave(p, 640, 300); wave(p, 640, 380); p.click('[data-c=red]'); wave(p, 640, 460); p.click('.ppp [data-a=h]'); wave(p, 640, 300, h=0); p.wait_for_timeout(800)
    ok(p.evaluate(NOTES)[0][2] == [4], 'four strokes saved by themselves'); ok('Saved' in p.inner_text('.ppsv'), 'says Saved'); p.screenshot(path='/tmp/s/paper1.png')
    p.click('[data-a=undo]'); p.click('[data-a=undo]'); p.click('[data-a=redo]'); p.wait_for_timeout(700); ok(p.evaluate(NOTES)[0][2] == [3], 'undo and redo')
    p.click('.ppp [data-a=e]'); p.mouse.move(720, 270); p.mouse.down(); p.mouse.move(720, 400, steps=12); p.mouse.up(); p.wait_for_timeout(700); n = p.evaluate(NOTES)[0][2][0]; ok(n == 5, f'eraser cuts two lines in two ({n})')
    p.click('.ppp [data-a=p]'); p.mouse.move(620, 600); p.mouse.down(); [p.mouse.move(620 + i * 6, 600 + (i % 3)) for i in range(40)]; p.wait_for_timeout(750); p.mouse.up(); p.wait_for_timeout(700)
    ok(p.evaluate("PAPER.all().then(a=>a[0].pages[0].slice(-1)[0].l===1)"), 'hold still makes a straight line'); p.screenshot(path='/tmp/s/paper2.png')
    p.click('[data-a=addp]'); wave(p, 640, 300); p.wait_for_timeout(700); ok(len(p.evaluate(NOTES)[0][2]) == 2, 'second page')
    p.click('[data-a=more]'); p.click('[data-s=bg][data-v=white]'); p.click('[data-s=rule][data-v=grid]'); p.wait_for_timeout(300); p.screenshot(path='/tmp/s/paper3.png')
    with p.expect_download() as d: p.click('[data-a=png]')
    d.value.save_as('/tmp/s/paper_export.png'); ok(d.value.suggested_filename.endswith('.png'), 'saves a picture: ' + d.value.suggested_filename)
    p.click('.ppp [data-a=full]'); p.wait_for_timeout(400); ok(p.evaluate("document.querySelector('.ppp').getBoundingClientRect().width") == 1148, 'full screen'); p.screenshot(path='/tmp/s/paper4.png')
    p.click('.ppp [data-a=half]'); p.click('.ppp [data-a=side]'); p.wait_for_timeout(400); ok(p.evaluate("document.querySelector('.ppp').getBoundingClientRect().left") == 0, 'other side'); p.click('.ppp [data-a=side]')
    p.evaluate("location.hash='ms/2'"); p.wait_for_timeout(1500); p.wait_for_selector('.pp.open', timeout=60000); p.wait_for_timeout(1500); ok(p.evaluate("document.querySelector('.ppt b').textContent===document.querySelector('.les h1').textContent"), 'next lecture opens its own note'); wave(p, 640, 300); p.wait_for_timeout(700)
    p.click('.ppp [data-a=list]'); p.wait_for_timeout(500); ok(p.locator('.ppl li').count() == 2, 'list shows two notes'); p.screenshot(path='/tmp/s/paper5.png')
    p.click('.ppl li:nth-child(2) [data-del]'); p.wait_for_timeout(200); ok(p.locator('.ppl li').count() == 2, 'delete asks once'); p.click('.ppl li:nth-child(2) [data-del]'); p.wait_for_timeout(600); ok(p.locator('.ppl li').count() == 1, 'deleted')
    p.reload(); p.wait_for_selector('.pp.open'); p.wait_for_timeout(700); ok(p.evaluate(NOTES)[0][2] == [1], 'open again with its note after a reload')
    p.keyboard.press('l'); p.mouse.move(800, 400); p.mouse.down(); p.mouse.move(860, 420, steps=5); p.wait_for_timeout(50); p.screenshot(path='/tmp/s/paper6.png'); p.mouse.up(); p.wait_for_timeout(700); ok(p.evaluate(NOTES)[0][2] == [1], 'the laser does not draw on the paper'); p.keyboard.press('l')
    g = p.locator('.ppg').bounding_box(); p.mouse.move(g['x'] + 13, 400); p.mouse.down(); p.mouse.move(400, 400, steps=8); p.mouse.up(); p.wait_for_timeout(300); w = p.evaluate("document.querySelector('.ppp').getBoundingClientRect().width"); ok(abs(w - 748) < 14, f'drag the edge ({w:.0f})')
    p.click('.ppp [data-a=x]'); p.wait_for_timeout(400); ok(not p.evaluate('PAPER.isOpen'), 'closes')
    p.click('#teach'); p.wait_for_selector('.tc'); p.wait_for_timeout(1500); p.keyboard.press('p'); p.wait_for_timeout(600); ok(p.evaluate('PAPER.isOpen'), 'opens over Teach mode'); wave(p, 640, 500); p.screenshot(path='/tmp/s/paper7.png')
    c.close(); c = b.new_context(service_workers='block', viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True, device_scale_factor=2); p = c.new_page(); p.on('pageerror', lambda e: errs.append(str(e))); p.goto(U + 'course.html#y4/5'); p.wait_for_selector('.les h1'); p.wait_for_timeout(500); p.screenshot(path='/tmp/s/paper8.png')
    p.tap('.ptr [data-ptr=paper]'); p.wait_for_selector('.pp.open'); p.wait_for_timeout(600); cd = c.new_cdp_session(p); T = lambda t, pts: cd.send('Input.dispatchTouchEvent', {'type': t, 'touchPoints': [{'x': x, 'y': y, 'id': i} for i, (x, y) in enumerate(pts)]})
    T('touchStart', [(60, 650)]); [T('touchMove', [(60 + i * 7, 650 + 15 * math.sin(i / 2))]) for i in range(30)]; T('touchEnd', []); p.wait_for_timeout(800); ok(p.evaluate(NOTES)[0][2] == [1], 'finger draws on a phone')
    T('touchStart', [(100, 600), (200, 700)]); [T('touchMove', [(100 - i * 3, 600 - i * 3), (200 + i * 3, 700 + i * 3)]) for i in range(20)]; T('touchEnd', []); p.wait_for_timeout(700); ok(p.evaluate(NOTES)[0][2] == [1], 'two fingers zoom, no stray line'); p.screenshot(path='/tmp/s/paper9.png')
    ok(not errs, f'no page errors {errs[:3]}'); b.close()
print('PROBLEMS: ' + '; '.join(bad) if bad else 'OK: paper'); sys.exit(bool(bad))
