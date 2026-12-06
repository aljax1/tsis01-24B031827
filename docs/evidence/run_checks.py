# Automated browser checks (Playwright). Run: python3 docs/evidence/run_checks.py <base_url>
import sys, json
from playwright.sync_api import sync_playwright
base = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8123/"
SECS = ["intro","education","subjects","activities","projects","plans","contact","privacy"]
res = {}
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, vp in (("desktop", {"width":1280,"height":800}), ("mobile", {"width":375,"height":700})):
        pg = b.new_page(viewport=vp)
        errs = []
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.goto(base)
        for l in ("kk","ru","en"):
            if name == "mobile":
                pg.click('[data-testid="menu"]') if pg.is_visible('[data-testid="menu"]') else None
            pg.click(f'[data-testid="lang-{l}"]')
            res[f"{name}:html_lang_{l}"] = pg.evaluate("document.documentElement.lang") == l
            res[f"{name}:no_empty_text_{l}"] = pg.evaluate("[...document.querySelectorAll('[data-i18n]')].every(e=>e.textContent.trim().length>0)")
            res[f"{name}:title_{l}"] = pg.title()
        res[f"{name}:sections"] = all(pg.locator(f'[data-section="{s}"]').count() == 1 for s in SECS)
        res[f"{name}:img_alt"] = pg.evaluate("[...document.images].every(i=>i.hasAttribute('alt'))")
        res[f"{name}:no_hscroll"] = pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        res[f"{name}:console_errors"] = errs
        pg.screenshot(path=f"docs/evidence/{name}_en.png", full_page=True)
    pg = b.new_page(); pg.goto(base)
    pg.fill("#cmsg", ""); pg.click("#cform button"); res["form_empty_error"] = pg.is_visible("#cerr")
    pg.fill("#cmsg", "hello"); pg.click("#cform button"); res["form_ok"] = "" != pg.inner_text("#cerr")
    pg.set_viewport_size({"width":375,"height":700}); pg.click('[data-testid="lang-kk"]')
    pg.screenshot(path="docs/evidence/mobile_kk.png", full_page=True)
    b.close()
print(json.dumps(res, ensure_ascii=False, indent=1))
