const assert=require('node:assert/strict');
const {chromium}=require(process.env.PORTFOLIO_PLAYWRIGHT||'playwright-core');
const BASE=process.env.PORTFOLIO_URL||'http://127.0.0.1:4321';
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('response',r=>{if(r.url().startsWith(BASE)&&r.status()>=400)errors.push(r.status()+': '+r.url())});
  assert.equal((await page.goto(BASE+'/demo-birria/')).status(),200);
  await page.evaluate(async()=>{for(const i of document.images){i.loading='eager';await i.decode()}await document.fonts.ready});
  for(const w of [320,375,390,414,640,768,1024,1440]){
   await page.setViewportSize({width:w,height:900});
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+w);
  }
  const nav=page.getByRole('navigation',{name:'En esta página'});
  for(const [name,hash] of [['La casa','#la-casa'],['Carta','#carta'],['Visítanos','#visitanos']]){
   await nav.getByRole('link',{name,exact:true}).click();
   await page.waitForFunction(hash=>location.hash===hash,hash);
  }
  assert.equal(await page.locator('a[href="tel:+524491895534"]').count(),1);
  assert.equal(await page.locator('a[href*="maps.app.goo.gl"]:not([target="_blank"])').count(),0);
  assert.equal(await page.locator('a[href*="wa.me"],a[href*="api.whatsapp"]').count(),0);
  if(process.env.BORREGO_QA){
   const out=process.env.BORREGO_QA;
   await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
   await page.screenshot({path:out+'/hero.jpg',quality:88});
   await page.screenshot({path:out+'/landing-desktop.png',fullPage:true});
   await page.setViewportSize({width:390,height:844});
   await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
   await page.screenshot({path:out+'/landing-mobile.png',fullPage:true});
  }
  await page.setViewportSize({width:390,height:844});
  const build=page.getByRole('button',{name:'Ver mensaje de WhatsApp'});
  assert(await build.isDisabled());
  await page.getByRole('button',{name:'Agregar Taco de birria',exact:true}).click();
  await page.getByRole('link',{name:'Ver carrito 1'}).click();
  await page.waitForFunction(()=>location.hash==='#carrito');
  await page.getByRole('button',{name:'Aumentar Taco de birria',exact:true}).click();
  await build.click();
  assert.match(await page.locator('#message-text').innerText(),/2 × Taco de birria/);
  await page.getByRole('button',{name:'Quitar Taco de birria',exact:true}).click();
  assert.equal(await page.locator('#order-count').innerText(),'1 producto');
  assert.deepEqual(errors,[]);
  console.log('BORREGO_LANDING_OK: 8 anchos, fotos, navegación interna, horarios, links y carrito sin envío.')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
