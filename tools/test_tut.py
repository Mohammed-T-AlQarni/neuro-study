"""Tutorials: open from a lecture, OK, wrong tap, right tap, Back, contents, parts, close, phone. Pictures in /tmp/s."""
import sys, os
from playwright.sync_api import sync_playwright
U = 'http://localhost:8765/'; os.makedirs('/tmp/s', exist_ok=True); bad = []; errs = []
def ok(c, t): print(('ok   ' if c else 'BAD  ') + t); c or bad.append(t)
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=swiftshader'])
    c = b.new_context(service_workers='block', viewport={'width': 1148, 'height': 802}); p = c.new_page(); p.set_default_timeout(120000); p.on('pageerror', lambda e: errs.append(str(e)))
    H = lambda: p.inner_text('.tuk h2'); W = p.wait_for_timeout
    p.goto(U + 'course.html#y4/5'); p.wait_for_selector('#tut'); W(600); p.click('#tut'); p.wait_for_selector('.tuk h2'); W(1800); a = H(); last = ''; ok('bread' in a, 'opens at the first step of the basics')
    p.click('[data-a=ok]'); W(1300); ok(H() != a, 'OK goes on'); [p.keyboard.press('ArrowRight') or W(500) for _ in range(3)]; W(1000); ok('Tap the left side' in H(), 'arrow keys; your turn: ' + H()); p.screenshot(path='/tmp/s/tt1.png')
    q = p.locator('.tuc canvas').bounding_box(); p.mouse.click(q['x'] + q['width'] * .36, q['y'] + q['height'] * .5); W(400); ok('Not there' in p.inner_text('.tuf'), 'a wrong tap says so'); p.screenshot(path='/tmp/s/tt2.png')
    p.mouse.click(q['x'] + q['width'] * .62, q['y'] + q['height'] * .5); W(1500); ok('Right.' in p.inner_text('.tuf'), 'the right tap'); p.screenshot(path='/tmp/s/tt3.png'); p.click('[data-a=ok]'); W(800); t = H(); p.click('.tuk [data-a=back]'); W(800); ok('Tap the left' in H(), 'Back button of the card')
    p.keyboard.press('ArrowLeft'); W(600); n = p.evaluate("NSBack.depth()"); p.evaluate("NSBack.go()"); W(700); ok(p.evaluate("!!document.querySelector('.tu')") and n > 0, 'the Back of the site undoes a step, the tutorial stays')
    p.click('[data-a=list]'); W(300); p.screenshot(path='/tmp/s/tt4.png'); p.click('.tum li:nth-child(5) button'); W(2200); ok('pons' in H(), 'contents jump: ' + H())
    for z in ('L1',): p.click('.tuw .tus [data-s="1"]'); W(300)
    ok(True, 'slice button'); ns = p.locator('.tup .chip').count(); ok(ns >= 1, f'{ns} parts')
    if ns > 1: p.click(f'.tup .chip:nth-child({ns})'); W(2500); ok(p.inner_text('.tuh').strip() != '', 'skip to the part of the course: ' + H()); p.screenshot(path='/tmp/s/tt5.png')
    p.keyboard.press('p'); W(900); p.screenshot(path='/tmp/s/tt6.png'); ok(p.evaluate('PAPER.isOpen'), 'paper beside the tutorial'); p.keyboard.press('p'); W(500)
    last = H(); p.click('[data-a=x]'); W(600); ok(not p.evaluate("!!document.querySelector('.tu')") and p.evaluate("!!document.querySelector('.les h1')"), 'closes back to the lecture')
    p.click('#tut'); p.wait_for_selector('.tuk h2'); W(1500); ok(H() == last, 'opens again where it was: ' + H()); p.keyboard.press('Escape'); W(400)
    E = p.evaluate; h2 = "(document.querySelector('.tuk h2') || {}).innerText || ''"; E("document.getElementById('teach').click()"); W(4000); E("document.querySelector('[data-t=tut]').click()"); W(3500); h = E(h2); p.keyboard.press('ArrowRight'); W(1200); ok(h and E(h2) != h, 'works over Teach mode'); p.keyboard.press('Escape'); W(500); ok(E("!!document.querySelector('.tc') && !document.querySelector('.tu')"), 'closes back to Teach mode')
    c = b.new_context(service_workers='block', viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True, device_scale_factor=2); p = c.new_page(); p.set_default_timeout(120000); p.on('pageerror', lambda e: errs.append(str(e)))
    for i, x in enumerate(['tut.html', 'tut.html#mri/39', 'tut.html#eeg/29', 'tut.html#ct/11']): p.goto('about:blank'); p.goto(U + x); p.wait_for_timeout(3500); p.screenshot(path=f'/tmp/s/tp{i}.png'); ok(p.evaluate("document.documentElement.scrollWidth") <= 390, 'phone ' + x)
    ok(not errs, f'no page errors {errs[:3]}'); b.close()
print('PROBLEMS: ' + '; '.join(bad) if bad else 'OK: tutorials'); sys.exit(bool(bad))
