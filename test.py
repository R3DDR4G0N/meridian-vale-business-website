from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as p:
 options={'args':['--no-sandbox']}
 if os.environ.get('CHROMIUM_PATH'): options['executable_path']=os.environ['CHROMIUM_PATH']
 b=p.chromium.launch(**options)
 for w,h in [(1440,1000),(768,1024),(390,844),(320,700)]:
  page=b.new_page(viewport={'width':w,'height':h},accept_downloads=True); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto('http://127.0.0.1:8765/');assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  assert page.locator('.hero-art img').evaluate('(img)=>img.complete && img.naturalWidth > 0')
  if w==1440:page.screenshot(path='Meridian-desktop.png')
  if w==390:page.screenshot(path='Meridian-mobile.png',full_page=True)
  if w<=760:
   page.locator('#menu').click();assert page.locator('#nav').is_visible();page.locator('#nav a').first.click();assert not page.locator('#nav').is_visible()
  page.locator('[data-service=Digital]').click();page.locator('#scope').select_option('3');assert '75,000' in page.locator('#price').inner_text()
  page.locator('summary').first.click();assert page.locator('details').first.get_attribute('open') is not None
  page.locator('#brief button').click();assert not page.locator('#brief').evaluate('(f)=>f.checkValidity()')
  page.locator('#name').fill('Demo Person');page.locator('#email').fill('demo@example.com');page.locator('#message').fill('Example goals');page.locator('#brief button').click();assert 'Nothing has been sent' in page.locator('#status').inner_text()
  with page.expect_download() as d:page.locator('#download').click()
  assert 'Example goals' in Path(d.value.path()).read_text();page.locator('#scope').select_option('2');assert not page.locator('#download').is_visible();assert not errors,errors
  print(f'PASS {w}x{h}: layout, navigation, estimate, FAQ, validation, brief download, no JS errors');page.close()
 b.close()
