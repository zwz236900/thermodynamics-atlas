import {createRequire} from 'node:module';
import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const require=createRequire('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1116-1220-0_26.1116.1220.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/package.json');
const {chromium}=require('playwright'),browser=await chromium.connectOverCDP(process.env.ATLAS_CDP_URL||'http://127.0.0.1:59192');
const checks=[],errors=[];
const check=(name,pass)=>{checks.push({name,pass});if(!pass)throw Error(name);};
try{
 for(const preference of ['reduce','no-preference']){
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:preference});
  try{
   const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:4186/');
   check(`${preference}: browser preference emulated`,await p.evaluate(()=>matchMedia('(prefers-reduced-motion:reduce)').matches)===(preference==='reduce'));
   check(`${preference}: autoplay enabled on fresh load`,await p.locator('#carousel-play').getAttribute('aria-pressed')==='true');
   await p.locator('#history-carousel').scrollIntoViewIfNeeded();await p.waitForTimeout(900);
   check(`${preference}: carousel actually playing`,await p.locator('#history-carousel').getAttribute('data-tour-state')==='playing');
   check(`${preference}: play button remains enabled`,!await p.locator('#carousel-play').isDisabled());
   check(`${preference}: card transitions retained`,await p.locator('#event-panel').evaluate(e=>parseFloat(getComputedStyle(e).transitionDuration)>.1));
   check(`${preference}: no reduced effects notice`,!await p.locator('body').textContent().then(t=>t.includes('已减少动态效果')));
   const first=await p.locator('#event-count').textContent();await p.waitForTimeout(7500);
   check(`${preference}: carousel advances automatically`,first!==await p.locator('#event-count').textContent());
   await p.locator('#carousel-play').tap();check(`${preference}: manual carousel pause`,await p.locator('#carousel-play').getAttribute('aria-pressed')==='false');
   await p.locator('#carousel-play').tap();check(`${preference}: manual carousel resume`,await p.locator('#carousel-play').getAttribute('aria-pressed')==='true');
   await p.locator('#lab-panel').scrollIntoViewIfNeeded();await p.waitForTimeout(500);
   for(const lab of ['engine','joule','equilibrium','rumford']){
    await p.locator(`[data-lab="${lab}"]`).tap();await p.waitForTimeout(300);
    check(`${preference}: ${lab} autoplays`,await p.locator('#lab-panel').getAttribute('data-state')==='playing');
    check(`${preference}: ${lab} time advances`,Number(await p.locator('#lab-panel').getAttribute('data-progress'))>0);
   }
   await p.locator('#lab-play').tap();check(`${preference}: manual lab pause`,await p.locator('#lab-panel').getAttribute('data-state')==='paused');
   await p.locator('#lab-play').tap();check(`${preference}: manual lab resume`,await p.locator('#lab-panel').getAttribute('data-state')==='playing');
   if(preference==='reduce'){
    await p.locator('#tab-joule').tap();await p.waitForFunction(()=>Number(document.querySelector('#lab-panel').dataset.runs)>0,{},{timeout:18000});
    check('reduce: experiment automatically repeats after observation interval',await p.locator('#lab-panel').getAttribute('data-state')==='playing');
    await p.screenshot({path:fileURLToPath(new URL('./v10-system-reduce-playing.png',import.meta.url))});
   }
  }finally{await context.close();}
 }
 check('No runtime errors',errors.length===0);
}finally{await writeFile(new URL('./v10-motion-checks.json',import.meta.url),JSON.stringify({checks,errors},null,2));await browser.close();console.log(JSON.stringify({passed:checks.filter(c=>c.pass).length,failed:checks.filter(c=>!c.pass),errors}));}

