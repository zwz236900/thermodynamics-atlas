import {createRequire} from 'node:module';
import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const require=createRequire('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1116-1220-0_26.1116.1220.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/package.json');
const {chromium}=require('playwright');
const browser=await chromium.connectOverCDP(process.env.ATLAS_CDP_URL||'http://127.0.0.1:59192');
const checks=[],errors=[],context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
const page=await context.newPage();
page.on('pageerror',e=>errors.push(e.message));
const check=(name,pass,detail)=>{checks.push({name,pass,detail});if(!pass)throw Error(name+': '+JSON.stringify(detail));};
try{
 await page.goto('http://127.0.0.1:4186/');
 await page.locator('.hero-art').scrollIntoViewIfNeeded();
 const crank=()=>page.locator('.depth-wheel-spin').first().getAttribute('transform');
 const rod=()=>page.locator('#hero-connecting-rod').getAttribute('d');
 const before=[await crank(),await rod()];await page.waitForTimeout(500);
 check('Mobile hero flywheel turns',before[0]!==await crank());
 check('Mobile hero connecting rod moves',before[1]!==await rod());
 await page.locator('.hero-art').screenshot({path:fileURLToPath(new URL('./v10-hero-mobile.png',import.meta.url))});
 for(const width of [320,360,375,390,430,600,650,651,768,1024,1440]){
  await page.setViewportSize({width,height:960});await page.locator('#thought-map').scrollIntoViewIfNeeded();await page.waitForTimeout(150);
  check(`No horizontal overflow ${width}`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  check(`Full SVG network visible ${width}`,await page.locator('.map-lines').isVisible());
  check(`All 18 edges retained ${width}`,await page.locator('[data-concept-edge]').count()===18);
  check(`Touch targets retained ${width}`,await page.locator('[data-concept],[data-map-person]').evaluateAll(es=>es.every(e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44;})));
  check(`Buttons do not overlap ${width}`,await page.locator('[data-concept],[data-map-person]').evaluateAll(es=>es.every((e,i)=>{const a=e.getBoundingClientRect();return es.slice(i+1).every(other=>{const b=other.getBoundingClientRect();return Math.min(a.right,b.right)-Math.max(a.left,b.left)<=1||Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)<=1;});})));
  check(`Edges follow portrait centers after resize ${width}`,await page.locator('.map-plane').evaluate(plane=>[...plane.querySelectorAll('[data-concept-edge]')].every(path=>{const p=path.getPointAtLength(0),svg=path.ownerSVGElement,r=svg.getBoundingClientRect();return [...plane.querySelectorAll('.map-person img')].some(img=>{const i=img.getBoundingClientRect();return Math.abs(p.x+r.left-i.left-i.width/2)<1&&Math.abs(p.y+r.top-i.top-i.height/2)<1;});})));
  if(width===390||width===1440){await page.locator('[data-concept="entropy"]').click();await page.locator('#thought-map').screenshot({path:fileURLToPath(new URL(`./v10-map-${width}.png`,import.meta.url))});}
 }
 await page.setViewportSize({width:390,height:844});
 for(const key of ['efficiency','energy','entropy','statistics','quantum','nonequilibrium']){
  await page.locator(`[data-concept="${key}"]`).tap();await page.waitForTimeout(300);
  check(`Mobile ${key} highlights correct paths`,await page.locator(`.map-lines path.active[data-concept-edge="${key}"]`).count()===await page.locator('.map-person.connected').count());
  check(`Mobile ${key} flow animated`,await page.locator('.map-lines path.active').first().evaluate(e=>{const s=getComputedStyle(e);return s.animationName==='thought-flow'&&s.animationPlayState==='running';}));
 }
 const dash=()=>page.locator('.map-lines path.active').first().evaluate(e=>getComputedStyle(e).strokeDashoffset);
 const offset=await dash();await page.waitForTimeout(300);check('Connection animation advances on phone',offset!==await dash());
 await page.locator('[data-map-person="onsager"]').tap();check('Mobile graph portrait opens story',await page.locator('#reading-dialog').evaluate(e=>e.open));await page.locator('#dialog-close').tap();
 await page.locator('[data-concept="efficiency"]').tap();await page.locator('#concept-reading [data-open-application]').tap();
 await page.locator('.application-exhibit').scrollIntoViewIfNeeded();await page.waitForTimeout(300);
 check('Mobile application energy flow plays',await page.locator('#applications').getAttribute('data-motion')==='playing');
 await page.emulateMedia({reducedMotion:'reduce'});await page.locator('#thought-map').scrollIntoViewIfNeeded();
 check('Reduced motion keeps complete graph',await page.locator('.map-lines').isVisible());
 check('System preference keeps graph flow',await page.locator('.map-lines path.active').first().evaluate(e=>getComputedStyle(e).animationName==='thought-flow'));
 await page.locator('.hero-art').scrollIntoViewIfNeeded();await page.waitForTimeout(200);const stopped=await crank();await page.waitForTimeout(300);check('System preference keeps hero moving',stopped!==await crank());
 check('No runtime errors',errors.length===0,errors);
}finally{
 await writeFile(new URL('./v10-mobile-checks.json',import.meta.url),JSON.stringify({checks,errors},null,2));
 await context.close();await browser.close();console.log(JSON.stringify({passed:checks.filter(c=>c.pass).length,failed:checks.filter(c=>!c.pass),errors}));
}


