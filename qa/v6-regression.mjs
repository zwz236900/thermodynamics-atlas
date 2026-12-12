import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {writeFile} from 'node:fs/promises';
const require=createRequire('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1116-1220-0_26.1116.1220.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/package.json');
const {chromium}=require('playwright');
const browser=await chromium.connectOverCDP(process.env.ATLAS_CDP_URL||'http://127.0.0.1:60288');
const context=await browser.newContext({viewport:{width:1440,height:1000}});
const page=await context.newPage(),checks=[],errors=[];
page.on('pageerror',e=>errors.push(e.message));
const check=(name,pass,detail)=>{checks.push({name,pass,detail});if(!pass)throw Error(name+': '+JSON.stringify(detail));};
try{
 await page.goto('http://127.0.0.1:4186/');await page.mouse.move(0,0);
 await page.screenshot({path:fileURLToPath(new URL('./v6-regression-hero.png',import.meta.url))});
 check('Default carousel enabled',await page.locator('#carousel-play').getAttribute('aria-pressed')==='true');
 await page.locator('#history-carousel').scrollIntoViewIfNeeded();await page.waitForTimeout(900);
 check('Carousel playing in view',await page.locator('#history-carousel').getAttribute('data-tour-state')==='playing');
 const current=await page.locator('#event-count').textContent();await page.waitForTimeout(7600);
 check('Carousel advances',await page.locator('#event-count').textContent()!==current);
 await page.locator('#lab-panel').scrollIntoViewIfNeeded();await page.waitForTimeout(900);
 check('Experiment autoplay',await page.locator('#lab-panel').getAttribute('data-state')==='playing');
 await page.locator('#tab-joule').click();await page.locator('#drop-height').fill('4');
 await page.waitForTimeout(800);await page.screenshot({path:fileURLToPath(new URL('./v6-regression-joule.png',import.meta.url))});
 await page.waitForTimeout(11500);
 check('Joule result 20.94°C',(await page.locator('#water-temp-label').textContent()).includes('20.94'));
 check('Joule W=392.4 J',(await page.locator('#scene-readout').textContent()).includes('392.4 J'));
 check('End dwell',await page.locator('#lab-panel').getAttribute('data-state')==='resting');
 await page.waitForTimeout(3200);
 check('Automatic second run',Number(await page.locator('#lab-panel').getAttribute('data-runs'))>=1);
 await page.locator('#lab-play').click();const p=await page.locator('#lab-panel').getAttribute('data-progress');await page.waitForTimeout(500);
 check('Manual pause persists',await page.locator('#lab-panel').getAttribute('data-progress')===p);
 await page.locator('#tab-equilibrium').click();check('Pause persists across tabs',await page.locator('#lab-panel').getAttribute('data-state')==='paused');
 await page.locator('#lab-play').click();await page.waitForTimeout(12100);
 check('Thermal entropy +0.83',await page.locator('#conduction-entropy').textContent()==='整体熵变 0.83 J/K');
 const temperatures=await page.evaluate(()=>[document.getElementById('body-hot-temp').textContent,document.getElementById('body-cold-temp').textContent].map(parseFloat));
 check('Thermal energy conserved',Math.abs(temperatures[0]+temperatures[1]-660)<.001,temperatures);
 await page.locator('#tab-engine').click();await page.locator('#hot-temperature').fill('800');await page.locator('#cold-temperature').fill('400');
 check('Carnot efficiency 50%',await page.locator('#efficiency').textContent()==='50.0');
 check('Carnot cycle closes',await page.evaluate(()=>{const m=ExperimentStory,a=m.cycleState(0,0),b=m.cycleState(3,1);return Math.abs(a.V-b.V)<1e-8&&Math.abs(a.T-b.T)<1e-8;}));
 check('Dynamic chart stays inside axes at extreme temperatures',await page.evaluate(()=>{const m=ExperimentStory,keep={...m.cycleModel};let ok=true;for(const [hot,cold] of [[450,440],[900,300]]){m.cycleModel.hot=hot;m.cycleModel.cold=cold;document.getElementById('lab-stage').innerHTML=m.arts['carnot-cycle']();for(const path of document.querySelectorAll('[data-family]')){const b=path.getBBox();if(b.x<64||b.x+b.width>507||b.y<42||b.y+b.height>347)ok=false;}}Object.assign(m.cycleModel,keep);document.getElementById('lab-stage').innerHTML=m.arts['carnot-cycle']();return ok;}));
 await page.screenshot({path:fileURLToPath(new URL('./v6-regression-cycle.png',import.meta.url))});
 await page.locator('#tab-rumford').click();await page.waitForTimeout(1000);check('Friction model mounted',await page.locator('#fixed-borer').count()===1);
 await page.locator('#top').scrollIntoViewIfNeeded();await page.waitForTimeout(500);check('Offscreen experiments paused',await page.locator('#lab-panel').getAttribute('data-state')==='paused');
 check('Twelve people',await page.locator('.person-card').count()===12);
 for(const name of ['carnot','joule','clausius','rumford','clapeyron','kelvin','boltzmann','gibbs','planck','nernst','onsager','prigogine']){
  await page.locator(`.person-card[data-person="${name}"]`).click();
  check(`${name} detailed story`,await page.locator('.person-story-section p').count()>=6);
  check(`${name} has question`,await page.locator('.story-question').count()===1);
  if(name==='kelvin')await page.screenshot({path:fileURLToPath(new URL('./v6-regression-reading.png',import.meta.url))});
  await page.keyboard.press('Escape');
 }
 for(const width of [375,390,600,768,1024,1440]){
  await page.setViewportSize({width,height:1000});await page.goto('http://127.0.0.1:4186/');
  check(`No page overflow ${width}`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  for(const name of ['engine','joule','equilibrium','rumford']){
   await page.locator(`[data-lab="${name}"]`).click();
   check(`Lab fits ${width}/${name}`,await page.evaluate(()=>{const r=document.getElementById('lab-stage').getBoundingClientRect();return r.x>=0&&r.right<=innerWidth;}));
  }
  if(width===375){await page.locator('#tab-joule').click();await page.locator('#lab-stage').scrollIntoViewIfNeeded();await page.screenshot({path:fileURLToPath(new URL('./v6-regression-mobile-lab.png',import.meta.url))});await page.locator('#top').scrollIntoViewIfNeeded();await page.screenshot({path:fileURLToPath(new URL('./v6-regression-mobile-hero.png',import.meta.url))});}
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.reload();
 await page.waitForFunction(()=>document.querySelector('#carousel-play').disabled);
 check('Reduced motion carousel disabled',await page.locator('#carousel-play').isDisabled());
 await page.locator('#tab-joule').click();check('Reduced motion experiment paused',await page.locator('#lab-panel').getAttribute('data-state')==='paused');
 await page.locator('#lab-play').click();check('Reduced motion can inspect result',await page.locator('#water-temp-label').textContent()==='20.47 °C');
 await page.goto('file:///D:/%E6%A1%8C%E9%9D%A2/CODEX/outputs/thermodynamics-atlas/index.html');
 check('File URL works',await page.locator('.person-card').count()===12&&await page.locator('#pv-point').count()===1);
 check('No runtime errors',errors.length===0,errors);
}finally{await writeFile(new URL('./v6-regression-checks.json',import.meta.url),JSON.stringify({checks,errors},null,2));await context.close();await browser.close();console.log(JSON.stringify({passed:checks.filter(c=>c.pass).length,failed:checks.filter(c=>!c.pass),errors}));}

