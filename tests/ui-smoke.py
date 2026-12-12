"""Optional browser smoke checks. Requires Playwright Python + Chromium; not part of npm check."""
from playwright.sync_api import sync_playwright
import sys, os, shutil

url = sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:4173'
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=os.getenv('CHROMIUM_PATH') or shutil.which('chromium') or shutil.which('google-chrome'), args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 1440, 'height': 900}, device_scale_factor=1, accept_downloads=True, reduced_motion='no-preference')
    errors=[]
    page.on('pageerror', lambda exc:errors.append(str(exc)))
    page.goto(url,wait_until='domcontentloaded',timeout=20000)
    page.locator('#watchdog-status').wait_for()
    assert page.locator('html').get_attribute('data-nw-theme')=='cyber'
    page.locator('#theme-toggle').click()
    assert page.locator('html').get_attribute('data-nw-theme')=='night'
    page.locator('#theme-toggle').click()
    assert page.locator('html').get_attribute('data-nw-theme')=='day'
    for theme in ('nightforge','cyberarch','cyber'):
        page.locator('#theme-toggle').click()
        assert page.locator('html').get_attribute('data-nw-theme')==theme
    # City Grid is an accessible, entirely synthetic node map.
    page.locator('[data-node-id="N-19"]').click()
    assert page.locator('#severity-root').get_attribute('data-severity')=='alert'
    assert page.locator('[data-node-id="N-19"]').get_attribute('aria-pressed')=='true'
    assert 'N-19' in page.locator('[data-intel-selected]').inner_text()
    # A paused console steps deterministically, and can be cleared.
    page.locator('[data-console-step]').click()
    assert page.locator('[data-console-lines] li').count()==1
    page.locator('[data-console-clear]').click()
    assert page.locator('[data-console-lines] li').count()==0
    # Contrast uses locally calculated WCAG ratio, not a certification badge.
    page.locator('[data-contrast-fg]').fill('#000000')
    page.locator('[data-contrast-bg]').fill('#ffffff')
    assert '21:1' in page.locator('[data-contrast-result]').inner_text()
    # Help dialog closes with Escape.
    page.locator('#keyboard-help-trigger').click()
    assert page.locator('#keyboard-help-dialog').evaluate('(d)=>d.open')
    page.keyboard.press('Escape')
    assert not page.locator('#keyboard-help-dialog').evaluate('(d)=>d.open')
    assert page.locator('#shards-results .nw-shard').count()==4, '4 project cards were not rendered'
    page.locator('.nw-shard-open').first.click()
    assert page.locator('#case-dialog').evaluate('(d)=>d.open')
    assert 'EXEMPLO' in page.locator('[data-case-status]').inner_text()
    page.keyboard.press('Escape')
    assert not page.locator('#case-dialog').evaluate('(d)=>d.open')
    page.locator('#shards-query').fill('sensores')
    assert page.locator('#shards-results .nw-shard').count()==1, 'filter did not narrow to one card'
    page.locator('#shards-query').fill('')
    page.get_by_role('button',name='AGENTES',exact=True).click()
    assert page.locator('#shards-results .nw-shard').count()==1, 'category filter failed'
    assert page.get_by_role('button',name='AGENTES',exact=True).get_attribute('aria-pressed')=='true'
    page.get_by_role('button',name='TODOS',exact=True).click()
    # Keyboard palette is operable from the page without mouse.
    page.keyboard.press('Control+k')
    assert page.locator('#command-dialog').evaluate('(d)=>d.open')
    page.locator('#command-input').fill('documentação')
    assert page.locator('#command-results button').count()==1
    page.keyboard.press('Enter')
    assert not page.locator('#command-dialog').evaluate('(d)=>d.open')
    assert page.evaluate('location.hash')=='#docs'
    page.locator('#motion-toggle').click()
    assert page.locator('#motion-toggle').get_attribute('aria-pressed')=='true'
    assert page.evaluate('document.documentElement.dataset.nwMotion')=='reduced'
    assert all(float(item.strip().removesuffix('s')) < .001 for item in page.locator('#motion-toggle').evaluate('(el)=>getComputedStyle(el).transitionDuration').split(','))
    page.locator('#motion-toggle').click()
    assert page.evaluate('document.documentElement.dataset.nwMotion')=='auto'
    page.locator('#simulate-hard-failure').click()
    page.wait_for_function("document.querySelector('#watchdog-status').textContent==='FALHA'",timeout=6500)
    assert page.locator('#watchdog-chip').inner_text()=='AÇÃO NECESSÁRIA'
    assert page.locator('#watchdog-trace li').count()>=1
    page.locator('#manual-reset').click()
    page.wait_for_function("document.querySelector('#watchdog-status').textContent==='OPERACIONAL'",timeout=3500)
    with page.expect_download() as download_info:
        page.locator('#export-log').click()
    download=download_info.value
    assert download.suggested_filename=='nightwatch-watchdog-log.json'
    assert not errors, f'JavaScript errors: {errors}'
    page.screenshot(path='docs/preview-desktop.png',full_page=True)
    # Narrow viewport + reduced motion browser-level preference.
    mobile=browser.new_page(viewport={'width':390,'height':844},device_scale_factor=1,reduced_motion='reduce')
    mobile_errors=[]
    mobile.on('pageerror',lambda exc:mobile_errors.append(str(exc)))
    mobile.goto(url,wait_until='domcontentloaded')
    assert mobile.locator('#shards-results .nw-shard').count()==4
    assert mobile.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1'), 'horizontal page overflow mobile'
    assert float(mobile.locator('.nw-sweep').first.evaluate('(el)=>getComputedStyle(el).animationDuration').removesuffix('s')) < .001
    mobile.screenshot(path='docs/preview-mobile.png',full_page=True)
    assert not mobile_errors, f'Mobile JS errors: {mobile_errors}'
    print('Chromium smoke: temas, City Grid, contrast, console, dialog, DataShards, command palette, watchdog, 390px e reduced-motion: OK')
    browser.close()
