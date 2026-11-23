# Usage: python3 e2e.py <base_url> <shots_dir> [onelink_test_template]
import sys, json, time, os
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright
base, shots = sys.argv[1], sys.argv[2]
tpl = sys.argv[3] if len(sys.argv) > 3 else ""
os.makedirs(shots, exist_ok=True)
camp = "qa_test_" + str(int(time.time()))
url = base + ("&" if "?" in base else "?") + f"utm_source=tiktok&utm_medium=paid&utm_campaign={camp}&utm_content=adset1&utm_term=ad9&ttclid=TTCLID_QA123&fbclid=FBCLID_QA456&hook=acne"
res = {"campaign": camp, "sb": []}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True,
        user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1 ClaraQA")
    if tpl:
        ctx.add_init_script("window.CLARA_CONFIG = {oneLinkTemplateId: '%s'};" % tpl)
    nav = []
    ctx.route("**/apps.apple.com/**", lambda r: (nav.append(r.request.url), r.abort()))
    ctx.route("**/*.onelink.me/**", lambda r: (nav.append(r.request.url), r.abort()))
    pg = ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("response", lambda r: res["sb"].append((r.url.split("/rest/v1/")[1], r.status)) if "/rest/v1/" in r.url else None)
    pg.goto(url, wait_until="networkidle")
    pg.screenshot(path=f"{shots}/01-landing.png")
    pg.click("[data-act=start]")
    for key in ["skin"]:
        pg.click(f"[data-act=pick][data-key={key}] >> nth=2")
    pg.wait_for_selector("[data-act=toggle-concern]")
    pg.click("[data-act=toggle-concern] >> nth=3"); pg.click("[data-act=toggle-concern] >> nth=4")
    pg.click("[data-act=concerns-next]")
    for key, n in [("age", 1), ("sens", 1), ("routine", 1), ("water", 1), ("goal", 4)]:
        pg.wait_for_selector(f"[data-act=pick][data-key={key}]")
        pg.click(f"[data-act=pick][data-key={key}] >> nth={n}")
        time.sleep(0.35)
    pg.screenshot(path=f"{shots}/02-loading.png")
    pg.wait_for_selector("[data-act=to-email]", timeout=10000)
    pg.screenshot(path=f"{shots}/03-results.png")
    pg.click("[data-act=to-email]")
    pg.fill("input[type=email]", f"qa+{camp}@example.com")
    pg.screenshot(path=f"{shots}/04-email.png")
    pg.click("[data-act=save-email]")
    pg.wait_for_selector("[data-act=start-trial]", timeout=8000)
    pg.screenshot(path=f"{shots}/05-paywall.png")
    pg.click("[data-act=start-trial]")
    pg.wait_for_selector("#store-link")
    res["cta_href"] = pg.get_attribute("#store-link", "href")
    pg.screenshot(path=f"{shots}/06-final-cta.png")
    res["state_events"] = [e["name"] for e in pg.evaluate("window.__claraFunnel.getState()")["events"]]
    res["session_id"] = pg.evaluate("window.__claraFunnel.sessionId")
    time.sleep(2.0)
    res["navigated_to"] = nav
    res["errors"] = errs
    b.close()
q = parse_qs(urlparse(res["cta_href"]).query)
res["cta_params"] = {k: v[0] for k, v in q.items()}
print(json.dumps(res, indent=1))
