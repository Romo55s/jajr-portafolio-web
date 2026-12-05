/* Run against the user's loopback Astro development server. */
const { strict: assert } = require('node:assert');
const { chromium } = require(process.env.PORTFOLIO_PLAYWRIGHT || 'playwright-core');
const browserPath=process.env.PORTFOLIO_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const base='http://127.0.0.1:4321';
const paths=['orbita','galeria','firma','plano','lienzo','retrato','secuencia'];
(async()=>{
 const browser=await chromium.launch({executablePath:browserPath,headless:true});
 try{
 const context=await browser.newContext({viewport:{width:1440,height:900}});
 const page=await context.newPage();
 const errors=[];
 page.on('pageerror',err=>errors.push(err.message));
 await page.goto(base+'/conceptos/');
 assert.equal(await page.locator('.directions .direction').count(),7);
 const popupPromise=page.waitForEvent('popup');
 await page.locator('.directions .direction.secuencia').click();
 const popup=await popupPromise;
 await popup.waitForLoadState('domcontentloaded');
 assert.match(popup.url(),/conceptos\/secuencia\//);
 await popup.close();
 for(const name of paths){
   await page.setViewportSize({width:1440,height:900});
   const response=await page.goto(base+'/conceptos/'+name+'/');
   assert.equal(response.status(),200,name);
   assert.equal(await page.locator('.project').count(),5,name);
   assert.equal(await page.locator('.service').count(),4,name);
   await page.locator('.project-shot img').evaluateAll(imgs=>imgs.forEach(img=>img.loading='eager'));
   await page.waitForFunction(()=>[...document.querySelectorAll('.project-shot img')].every(img=>img.complete&&img.naturalWidth>0));
   const loaded=await page.locator('.project-shot').first().evaluate(el=>{const b=el.getBoundingClientRect();return [b.width,b.height]});
   assert(loaded[0]>100&&loaded[1]>60,name+' screenshot geometry');
   assert.equal(await page.locator('[data-replay-signature]').count(),1,name);
   await page.locator('[data-replay-signature]').click();
   assert.equal(await page.locator('.signature.is-signing').count(),1,name);
   for(const width of [320,375,414,768,1024]){
     await page.setViewportSize({width,height:812});
     assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' '+width+' width');
   }
 }
 await page.setViewportSize({width:1440,height:900});
 await page.goto(base+'/conceptos/secuencia/');
 await page.locator('[data-story-ready]').waitFor({state:'visible'});
 await page.locator('[data-story-chapter]').nth(2).scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>document.querySelector('[data-story-status]')?.textContent.includes('03'));
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.waitForFunction(()=>!document.querySelector('[data-story-ready]'));
 assert.equal(await page.locator('.seq-fallback:visible').count(),4);
 await page.goto(base+'/demo-birria/');
 await page.getByRole('button',{name:'Agregar Taco de birria'}).click();
 await page.getByRole('button',{name:'Ver mensaje de WhatsApp'}).click();
 assert.match(await page.locator('#message-text').innerText(),/1 × Taco de birria/);
 assert.deepEqual(errors,[]);
 console.log('PASS: 7 propuestas, 5 anchos, capturas, nuevas pestañas, SVG, progreso por capítulo, movimiento reducido y carrito.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
