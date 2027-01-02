from pathlib import Path
from playwright.sync_api import sync_playwright
import struct,json,math
from tempfile import TemporaryDirectory
from check_solids import check_solids
from check_editor import check_editor

with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--enable-unsafe-swiftshader'])
 errors=[]
 def window():
  page=browser.new_page(viewport={'width':1350,'height':880})
  page.set_default_timeout(90000)
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
  return page
 for full in [False, True]:
  page=window()
  with page.expect_download(timeout=90000) as d:
   page.evaluate('v=>window.fullModel=v',full)
   page.set_content(Path('test.html').read_text())
  target=Path('complete.glb' if full else 'lounge.glb')
  d.value.save_as(target)
  data=target.read_bytes()
  magic,ver,size,chunk,_=struct.unpack_from('<4sIIII',data)
  assert magic==b'glTF' and ver==2 and size==len(data)
  gltf=json.loads(data[20:20+chunk])
  nodes={n.get('name') for n in gltf['nodes']}
  assert ('Ceiling' in nodes)==full
  assert {'Raised tatami area','Workstations and storage','Calligraphy supplies','Automatic sliding doors','Recessed porcelain basin','Freestanding divider'}.issubset(nodes)
  assert all('uri' not in x for x in gltf['images'])
  check_solids(gltf,data,28+chunk)
  print(target,len(gltf['nodes']),'nodes',size,'bytes',flush=True)
  page.close()
 page=window()
 page.set_content(Path('lounge.html').read_text())
 assert page.locator('canvas').count()==1,errors
 def snap(i):
  page.wait_for_timeout(360)
  page.screenshot(path=str(i)+'.png')
  print('Checked',i,flush=True)
 def views(prefix):
  for i in range(10):
   btn=page.locator('nav button').nth(i)
   btn.click()
   assert btn.get_attribute('aria-pressed')=='true'
   assert btn.evaluate('(b)=>{const r=b.getBoundingClientRect();return r.left>=0 && r.right<=innerWidth && r.bottom<=innerHeight}')
   snap(prefix+str(i))
 assert page.locator('nav button').nth(8).get_attribute('aria-pressed')=='true'
 views('')
 page.locator('#plus').click()
 page.locator('#reset').click()
 page.locator('nav button').first.click()
 page.mouse.move(550,360)
 page.mouse.down()
 page.mouse.move(790,349)
 page.mouse.up()
 snap('rotated')
 page.set_viewport_size({'width':390,'height':844})
 views('phone-')
 page.locator('nav button').first.click()
 page.locator('#labels').click()
 assert page.locator('#labels').get_attribute('aria-pressed')=='false'
 page.locator('#tags').wait_for(state='hidden')
 page.close()
 page=window()
 page.set_content(Path('lounge-editor.html').read_text())
 assert page.locator('#panel').is_visible()
 assert page.locator('#pick option:checked').inner_text()=='Window wall'
 page.select_option('#pick',label='Right window projection')
 assert page.locator('#pick option').count()>45
 def drag(dx,dy):
  box=page.locator('#selection').bounding_box()
  x,y=box['x']+box['width']/2,box['y']+box['height']/2
  page.mouse.move(x,y)
  page.mouse.down()
  page.mouse.move(x+dx,y+dy)
  page.mouse.up()
  return box
 def save(target,button):
  with page.expect_download() as d:page.click(button)
  d.value.save_as(target)
 page.locator('#depth').focus()
 page.keyboard.press('ArrowRight')
 assert page.inner_text('#depthPct')=='101%'
 page.click('#undo')
 assert page.inner_text('#depthPct')=='100%'
 page.click('#redo')
 assert page.inner_text('#depthPct')=='101%'
 box=drag(-38,35)
 new=page.locator('#selection').bounding_box()
 assert abs(new['y']-box['y'])<.1 and abs(new['x']-box['x']+38)<.1
 page.click('#restore')
 assert page.inner_text('#depthPct')=='100%'
 page.click('#undo')
 page.select_option('#pick',label='Chair 1')
 chair=page.locator('#pick').input_value()
 before=drag(-50,-15)
 after=page.locator('#selection').bounding_box()
 assert abs(before['x']-after['x']-50)<.1
 assert abs(before['y']-after['y']-15)<.1
 page.click('#cw')
 page.select_option('#pick',label='Right window projection')
 snap('editor')
 page.set_viewport_size({'width':390,'height':844})
 snap('phone-editor')
 assert page.locator('#panel').evaluate('el=>el.scrollWidth<=el.clientWidth')
 with TemporaryDirectory() as folder:
  copy=Path(folder,'edited.html')
  save(copy,'#save')
  page.close()
  page=window()
  page.set_content(copy.read_text())
  state=json.loads(page.text_content('#layout-data'))
  assert len(state)==2 and state['1'][4]==101 and state[chair][2]==-15,state
  page.click('#edit')
  page.select_option('#pick',label='Right window projection')
  assert page.inner_text('#depthPct')=='101%'
  page.select_option('#pick',label='Chair 1')
  page.keyboard.press('ArrowLeft')
  page.click('#edit')
  assert page.locator('#panel').is_hidden()
  page.click('#edit')
  save(copy,'#save')
  page.close()
  page=window()
  page.set_content(copy.read_text())
  saved=json.loads(page.text_content('#layout-data'))
  assert saved[chair][0]<state[chair][0] and state['1']==saved['1']
  page.click('#edit')
  target=Path(folder,'edited.glb')
  save(target,'#model')
  buf=target.read_bytes()
  gltf=json.loads(buf[20:20+struct.unpack_from('<I',buf,12)[0]])
  nodes={n.get('name'):n for n in gltf['nodes']}
  assert 'Ceiling' in nodes
  assert math.isclose(nodes['Projection - Window right']['scale'][2],1.01)
  chair1=next(n for n in gltf['nodes'] if n.get('name')=='Chair')
  assert math.isclose(chair1['translation'][0],saved[chair][0])
  print('Verified chair movement, wall constraints, undo and redo, two successive HTML saves and GLB placement')
 assert not errors,errors
 page.close()
 check_editor(browser)
 browser.close()
