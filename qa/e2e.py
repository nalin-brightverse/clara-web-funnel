#!/usr/bin/env python3
"""Headless click-through of the funnel.
Usage: python3 qa/e2e.py <base_url> <shots_dir> [--desktop] [--onelink TEMPLATE] [--prefix NAME]
Tags the run with utm_source=qa_test so rows can be filtered/deleted."""
import sys, json, time, os, argparse
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright
ap = argparse.ArgumentParser(); ap.add_argument("base"); ap.add_argument("shots")
ap.add_argument("--desktop", action="store_true"); ap.add_argument("--onelink", default=""); ap.add_argument("--prefix", default="")
ap.add_argument("--hook", default="")
a = ap.parse_args(); os.makedirs(a.shots, exist_ok=True)
camp = "qa_test_" + str(int(time.time()))
q = f"utm_source=qa_test&utm_medium=paid&utm_campaign={camp}&utm_content=adset1&utm_term=ad9&ttclid=TTCLID_QA123&fbclid=FBCLID_QA456" + (f"&hook={a.hook}" if a.hook else "")
url = a.base + ("&" if "?" in a.base else "?") + q
res = {"price_hits": [], "campaign": camp, "viewport": "1280x800" if a.desktop else "390x844", "supabase": [], "console_errors": [], "page_errors": [], "bad_responses": [], "failed_requests": []}
P0 = lambda n: f"{a.shots}/{a.prefix}{n}.png"
res["clara_hits"] = []
BRAND_JS = "() => [document.title, document.body.innerText, ...[...document.querySelectorAll('meta[content]')].map(m => m.content), ...[...document.querySelectorAll('[alt],[aria-label],[title]')].map(e => (e.getAttribute('alt')||'') + (e.getAttribute('aria-label')||'') + (e.getAttribute('title')||''))].join('\\n')"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    if a.desktop:
        ctx = b.new_context(viewport={"width": 1280, "height": 800}, device_scale_factor=2)
    else:
        ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=3, is_mobile=True, has_touch=True,
            user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1 ClaraQA")
    if a.onelink: ctx.add_init_script("window.CLARA_CONFIG = {oneLinkTemplateId: '%s'};" % a.onelink)
    nav = []
    def block(r): nav.append(r.request.url); r.abort()
    ctx.route("**/apps.apple.com/**", block); ctx.route("**/*.onelink.me/**", block)
    pg = ctx.new_page()
    pg.on("console", lambda m: res["console_errors"].append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: res["page_errors"].append(str(e)))
    pg.on("response", lambda r: (res["supabase"].append([r.url.split("/rest/v1/")[1], r.status]) if "/rest/v1/" in r.url else None, res["bad_responses"].append([r.status, r.url]) if r.status >= 400 else None))
    pg.on("requestfailed", lambda r: None if ("apps.apple.com" in r.url or "onelink.me" in r.url) else res["failed_requests"].append([r.failure, r.url]))
    def P(n, page=None):
        t = (page or pg).evaluate(BRAND_JS)
        t = t.replace("clara-web-funnel", "")  # repo URL path is intentionally unchanged
        import re as _re
        for m in _re.findall(r"\$\s?\d|\d+(?:\.\d+)?\s?(?:USD|/yr|/wk)|free trial|\btrial\b|save \d+%|per week|/ week", t, _re.I):
            res.setdefault("price_hits", []).append([n, m])
        if "clara" in t.lower(): res["clara_hits"].append([n, [l for l in t.split("\n") if "clara" in l.lower()][:5]])
        return P0(n)
    pg.goto(url, wait_until="networkidle"); pg.wait_for_timeout(500)
    res["title"] = pg.title(); res["h1"] = pg.inner_text("h1").replace("\n", " ")
    pg.screenshot(path=P("landing"))
    pg.click("[data-act=start]")
    pg.wait_for_selector("[data-act=pick][data-key=skin]"); pg.wait_for_timeout(400); pg.screenshot(path=P("quiz"))
    pg.click("[data-act=pick][data-key=skin] >> nth=2")
    pg.wait_for_selector("[data-act=toggle-concern]")
    pg.click("[data-act=toggle-concern] >> nth=3"); pg.click("[data-act=toggle-concern] >> nth=4"); pg.wait_for_timeout(300)
    pg.screenshot(path=P("quiz-concerns"))
    pg.click("[data-act=concerns-next]")
    for key, n in [("age", 1), ("sens", 1), ("routine", 1), ("water", 1), ("goal", 4)]:
        pg.wait_for_selector(f"[data-act=pick][data-key={key}]"); pg.wait_for_timeout(380)
        pg.click(f"[data-act=pick][data-key={key}] >> nth={n}")
    pg.wait_for_timeout(1300); pg.screenshot(path=P("analysis"))
    pg.wait_for_selector("[data-act=to-email]", timeout=10000); pg.wait_for_timeout(400)
    pg.screenshot(path=P("results"))
    pg.click("[data-act=to-email]"); pg.wait_for_selector("input[type=email]")
    pg.fill("input[type=email]", f"qa+{camp}@example.com"); pg.wait_for_timeout(300)
    pg.screenshot(path=P("email"))
    pg.click("[data-act=save-email]")
    pg.wait_for_selector("[data-act=open-store]", timeout=8000); pg.wait_for_timeout(500)
    res["cta_href"] = pg.get_attribute("#store-link", "href")
    res["cta_label"] = pg.inner_text("#store-link")
    res["state_events"] = [e["name"] for e in pg.evaluate("window.__claraFunnel.getState()")["events"]]
    res["session_id"] = pg.evaluate("window.__claraFunnel.sessionId"); res["version"] = pg.evaluate("window.__claraFunnel.version")
    pg.screenshot(path=P("final-cta"))
    res["state_events"].append("(tap)")
    pg.click("[data-act=open-store]")
    time.sleep(1.5)
    res["navigated_to"] = nav
    # privacy page
    pr = ctx.new_page(); pr.on("console", lambda m: res["console_errors"].append("privacy: " + m.text) if m.type == "error" else None)
    pr.on("response", lambda r: res["bad_responses"].append([r.status, r.url]) if r.status >= 400 else None)
    resp = pr.goto(a.base.split("?")[0] + "privacy.html", wait_until="networkidle"); res["privacy_status"] = resp.status
    pr.screenshot(path=P("privacy", pr)); pr.close()
    mf = ctx.request.get(a.base.split("?")[0] + "site.webmanifest"); res["manifest_status"] = mf.status
    if "clara" in mf.text().lower(): res["clara_hits"].append(["manifest", mf.text()])
    b.close()
res["cta_params"] = {k: v[0] for k, v in parse_qs(urlparse(res["cta_href"]).query).items()}
from collections import Counter
res["supabase"] = dict(Counter(f"{t} {s}" for t, s in res["supabase"]))
print(json.dumps(res, indent=1))
