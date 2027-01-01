"""python3 tools/tut_shots.py mri 0 20 [w h]: one picture of each step (questions after the answer) on a sheet, /tmp/s/tut_<part>_<from>.jpg"""
import sys, io
from playwright.sync_api import sync_playwright
from PIL import Image
p0, a, b = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); w, h = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (1148, 802); S = []
with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=swiftshader']); c = br.new_context(service_workers='block', viewport={'width': w, 'height': h}); p = c.new_page(); p.on('pageerror', lambda e: print('ERROR', e))
    p.goto(f'http://localhost:8765/tut.html#{p0}/{a}'); p.wait_for_selector('.tuk h2'); L = p.evaluate(f"TUT.T['{p0}'].list.length")
    for n in range(a, min(b, L)):
        p.wait_for_timeout(1900 if n > a else 6500); p.wait_for_timeout(2600) if p.query_selector(".tu3") else 0
        if p.evaluate(f"!!TUT.T['{p0}'].list[{n}].ask"):
            if p.query_selector('.tub .opt'): p.evaluate(f"[...document.querySelectorAll('.opt')].find(x=>x.dataset.o===TUT.T['{p0}'].list[{n}].a).click()")
            else: p.click('[data-a=ok]')
            p.wait_for_timeout(1700)
        im = Image.open(io.BytesIO(p.screenshot())).convert('RGB'); S.append(im); p.keyboard.press('ArrowRight')
cols = 3 if w > h else 6; z = 620 if w > h else 300; hh = int(h * z / w); W = Image.new('RGB', (cols * z, -(-len(S) // cols) * hh))
for i, im in enumerate(S): W.paste(im.resize((z - 4, hh - 4), Image.LANCZOS), (i % cols * z, i // cols * hh))
W.save(f'/tmp/s/tut_{p0}_{a}.jpg', quality=84); print(len(S), W.size)
