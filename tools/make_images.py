#!/usr/bin/env python3
"""Render favicon / touch icons / Open Graph image from the built site. Run after build.py:
   python3 -m http.server 8765 &  python3 tools/make_images.py"""
import pathlib, re, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[1]
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8765/"
logo = re.search(r"const LOGO = '(<svg.*?</svg>)'", (ROOT / "src/data.js").read_text()).group(1)
logo_x = logo.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ', 1).replace(' aria-hidden="true"', '')
(ROOT / "favicon.svg").write_text(logo_x); (ROOT / "icon.svg").write_text(logo_x)
css = next((ROOT / "assets").glob("app.*.css")).name
days = re.search(r'hookDays:\s*(\d+)', (ROOT / "src/config.js").read_text()).group(1)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 390, "height": 844})
    pg.route("**/rest/v1/**", lambda r: r.abort())
    pg.goto(BASE, wait_until="networkidle")
    scan = pg.eval_on_selector(".scan", "e => e.outerHTML")
    def shot(html, w, h, out, scale=1):
        q = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=scale)
        q.goto(BASE + "privacy.html")  # same origin so the CSS + fonts resolve
        q.set_content(f'<html><head><base href="{BASE}"><link rel="stylesheet" href="assets/{css}"></head><body style="margin:0;display:block;background:#170D16">{html}</body></html>')
        q.wait_for_timeout(600); q.screenshot(path=str(ROOT / out)); q.close()
    icon = lambda s, r: f'<div style="width:{s}px;height:{s}px;display:grid;place-items:center;background:radial-gradient(circle at 50% 40%,#3a1d2c,#170D16)"><div style="width:{int(s*.72)}px;height:{int(s*.72)}px;border-radius:{r}px;overflow:hidden;box-shadow:0 0 {int(s*.18)}px rgba(217,119,87,.75)">{logo.replace("<svg ", "<svg width=100% height=100% ", 1)}</div></div>'
    shot(icon(180, 34), 180, 180, "apple-touch-icon.png"); shot(icon(512, 96), 512, 512, "icon-512.png")
    shot(f'<div style="width:32px;height:32px">{logo.replace("<svg ", "<svg width=32 height=32 ", 1)}</div>', 32, 32, "favicon-32.png")
    og = f'''<div style="position:relative;width:1200px;height:630px;overflow:hidden;background:#170D16;font-family:Sora,sans-serif;color:#FFF7F4">
<div style="position:absolute;inset:0;background:radial-gradient(620px 520px at 78% 40%,rgba(217,119,87,.42),transparent 70%),radial-gradient(520px 420px at 6% 100%,rgba(140,60,110,.42),transparent 70%)"></div>
<div style="position:absolute;left:72px;top:64px;display:flex;align-items:center;gap:14px;font-size:30px;font-weight:600"><span class="logo" style="width:48px;height:48px;border-radius:13px">{logo}</span>Rate My Skin</div>
<div style="position:absolute;left:72px;top:178px;width:640px"><div class="mono" style="font-size:18px;color:#FFB38F">// AI skin scan</div>
<div style="font-size:66px;line-height:1.05;font-weight:700;letter-spacing:-.03em;margin-top:18px">Look 5 years younger in <span class="grad">{days} days</span></div>
<div style="font-size:23px;line-height:1.45;color:#B79A93;margin-top:20px;width:560px">Your personalised glow routine, tracked by AI skin scans. Results vary.</div></div>
<div class="mono" style="position:absolute;left:72px;bottom:54px;font-size:15px;color:#FFB38F">1-min skin quiz · 3-day free trial · iPhone</div>
<div style="position:absolute;right:40px;top:40px;width:520px;height:550px;display:flex;align-items:center;justify-content:center">{scan.replace('class="scan"', 'class="scan" style="height:540px;max-height:none;max-width:none"')}</div></div>'''
    og = og.replace('class="scanbar"', 'class="scanbar" style="animation:none;transform:translateY(-20px)"')
    shot(og, 1200, 630, "og-image.png")
    from PIL import Image; Image.open(ROOT / "og-image.png").convert("RGB").save(ROOT / "og-image.jpg", quality=88, optimize=True, progressive=True)
    b.close()
print("images ok")
