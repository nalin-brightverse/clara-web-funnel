#!/usr/bin/env python3
"""Build the Rate My Skin web funnel (Dark Glow).

src/config.js   window.CLARA_CONFIG, inlined into index.html
src/data.js     icons, quiz content, prices
src/tracking.js attribution, pixels, Supabase logging, OneLink, hooks, state
src/ui.js       screens, navigation, handlers
src/styles.css  Dark Glow theme (also used by privacy.html)
src/*.html      page templates

Outputs index.html, privacy.html and content-hashed assets/app.<hash>.{css,js}
(old hashed files are removed) so every deploy busts caches.
"""
import hashlib, pathlib, re, json

ROOT = pathlib.Path(__file__).resolve().parent
SRC, ASSETS = ROOT / "src", ROOT / "assets"
SITE_URL = "https://nalin-brightverse.github.io/clara-web-funnel/"

cfg = (SRC / "config.js").read_text()
VERSION = re.search(r'funnelVersion:\s*"([^"]+)"', cfg).group(1)
DAYS = re.search(r'hookDays:\s*(\d+)', cfg).group(1)
js = ('/*! Rate My Skin web funnel ' + VERSION + ' */\n(function () {\n  "use strict";\n' +
      (SRC / "data.js").read_text() + "\n" + (SRC / "tracking.js").read_text() + "\n" + (SRC / "ui.js").read_text() + "})();\n")
css = (SRC / "styles.css").read_text()

def h(s): return hashlib.sha256(s.encode()).hexdigest()[:10]
# Keep the assets the previous index.html points at, so a CDN-cached old HTML (Pages caches ~10 min) never 404s.
prev = set(re.findall(r"assets/(app\.[0-9a-f]+\.(?:css|js))", (ROOT / "index.html").read_text())) if (ROOT / "index.html").exists() else set()
for old in ASSETS.glob("app.*.*"):
    if old.name not in prev: old.unlink()
css_name, js_name = f"assets/app.{h(css)}.css", f"assets/app.{h(js)}.js"
(ROOT / css_name).write_text(css); (ROOT / js_name).write_text(js)

logo = re.search(r"const LOGO = '(<svg.*?</svg>)'", (SRC / "data.js").read_text()).group(1)
subs = {"{{VERSION}}": VERSION, "{{DAYS}}": DAYS, "{{SITE_URL}}": SITE_URL, "{{CSS}}": css_name, "{{JS}}": js_name,
        "{{CONFIG}}": cfg.strip(), "{{LOGO}}": logo, "{{FONT_SORA}}": "assets/fonts/sora-var-latin.woff2"}
for page in ["index.html", "privacy.html"]:
    out = (SRC / page).read_text()
    for k, v in subs.items(): out = out.replace(k, v)
    assert "{{" not in out, page
    (ROOT / page).write_text(out)

(ROOT / "site.webmanifest").write_text(json.dumps({
    "name": "Rate My Skin: AI Skin Analyser", "short_name": "Rate My Skin", "start_url": "./", "display": "standalone",
    "background_color": "#170D16", "theme_color": "#170D16",
    "icons": [{"src": "apple-touch-icon.png", "sizes": "180x180", "type": "image/png"}, {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"}]}, indent=2) + "\n")
for bad in ["mock", "Mock", "demo", "Demo", "Placeholder", "TBD", "Reminder", "reminder"]:
    for f in [js, css]:
        if bad in f: print("WARN contains", bad)
print(VERSION, css_name, js_name, f"js={len(js)//1024}KB css={len(css)//1024}KB")
