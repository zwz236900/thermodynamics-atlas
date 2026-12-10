import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {writeFile} from 'node:fs/promises';
const require=createRequire('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1116-1220-0_26.1116.1220.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/package.json');
const {chromium}=require('playwright'),browser=await chromium.connectOverCDP(process.env.ATLAS_CDP_URL||'http://127.0.0.1:60288');
const context=await browser.newContext({viewport:{width:1440,height:1050}}),page=await context.newPage(),checks=[],errors=[];
page.on('pageerror',e=>errors.push(e.message));
const check=(name,pass,detail)=>{checks.push({name,pass,detail});if(!pass)throw Error(name+': '+JSON.stringify(detail));};
try{
 await page.goto('http://127.0.0.1:4186/');
 await page.locator('#people').scrollIntoViewIfNeeded();
 for(const img of await page.locator('.person-image img').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(img=>img.decode());}
 check('All 12 local portraits decode',await page.locator('.person-image img').evaluateAll(imgs=>imgs.length===12&&imgs.every(i=>i.naturalWidth>100&&i.currentSrc.includes('/assets/'))));
 await page.locator('#people').evaluate(el=>window.scrollTo(0,el.offsetTop-90));await page.screenshot({path:fileURLToPath(new URL('./v4-people-desktop.png',import.meta.url))});
 for(const [category,count]of Object.entries({classical:6,statistical:2,quantum:2,nonequilibrium:2,all:12})){
  const filter=page.locator(`[data-people-filter="${category}"]`);await filter.click();
  check(`${category} count`,await page.locator('.person-card:visible').count()===count);
  check(`${category} selected`,await filter.getAttribute('aria-pressed')==='true');
  check(`${category} status`,(await page.locator('#people-count').textContent()).includes(`${count} 位人物`));
 }
 for(const id of ['boltzmann','gibbs','planck','nernst','onsager','prigogine']){
  const card=page.locator(`.person-card[data-person="${id}"]`);await card.click();
  await page.locator('.person-dialog-intro img').evaluate(img=>img.decode());
  check(`${id} portrait in reading`,await page.locator('.person-dialog-intro img').isVisible());
  check(`${id} source and credit`,await page.locator('.person-sources a').count()>=1&&await page.locator('.person-dialog-intro figcaption a').count()===1);
  check(`${id} three story chapters`,await page.locator('.person-story-section').count()===3);
  if(id==='prigogine')await page.screenshot({path:fileURLToPath(new URL('./v4-modern-reading.png',import.meta.url))});
  await page.keyboard.press('Escape');check(`${id} focus restored`,await card.evaluate(el=>el===document.activeElement));
 }
 await page.locator('[data-people-filter="nonequilibrium"]').focus();await page.keyboard.press('Enter');
 check('Keyboard activates filter',await page.locator('.person-card:visible').count()===2);
 await page.locator('#people').evaluate(el=>window.scrollTo(0,el.offsetTop-90));await page.screenshot({path:fileURLToPath(new URL('./v4-modern-filter.png',import.meta.url))});
 for(const width of [375,390,600,768,1024,1440]){
  await page.setViewportSize({width,height:1000});await page.locator('#people').scrollIntoViewIfNeeded();
  check(`Filter fits ${width}`,await page.locator('.people-filters').evaluate(el=>el.getBoundingClientRect().right<=innerWidth&&el.scrollWidth<=el.clientWidth));
  check(`Touch targets ${width}`,await page.locator('[data-people-filter]').evaluateAll(els=>els.every(el=>el.getBoundingClientRect().height>=44)));
  if(width===375){await page.screenshot({path:fileURLToPath(new URL('./v4-mobile-people.png',import.meta.url))});await page.locator('[data-person="prigogine"]').click();check('Mobile reading fits',await page.locator('.reading-dialog').evaluate(el=>el.scrollWidth<=el.clientWidth));await page.screenshot({path:fileURLToPath(new URL('./v4-mobile-reading.png',import.meta.url))});await page.keyboard.press('Escape');}
 }
 check('No runtime errors',errors.length===0,errors);
}finally{await writeFile(new URL('./v4-people-checks.json',import.meta.url),JSON.stringify({checks,errors},null,2));await context.close();await browser.close();console.log(JSON.stringify({passed:checks.filter(c=>c.pass).length,failed:checks.filter(c=>!c.pass),errors}));}
