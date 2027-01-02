from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path('tmp/pdfs')
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--enable-unsafe-swiftshader'])
 page=browser.new_page(viewport={'width':1584,'height':1188})
 page.on('pageerror',lambda e:print('Error',e))
 page.set_content(Path('lounge.html').read_text())
 page.add_style_tag(content='body *:not(#stage):not(canvas){visibility:hidden!important} #stage,canvas{visibility:visible!important}')
 for i,name in [(2,'entry'),(7,'basin'),(4,'mat')]:
  if i==7:page.set_viewport_size({'width':1560,'height':828})
  page.locator('nav button').nth(i).evaluate('(el)=>el.click()')
  page.wait_for_timeout(450)
  page.screenshot(path=str(out/(name+'.png')))
  print(name,flush=True)
 browser.close()
