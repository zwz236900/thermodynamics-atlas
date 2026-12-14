const {createRequire}=require('node:module');
const fs=require('node:fs');
const runtimeRequire=createRequire('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1116-1220-0_26.1116.1220.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/package.json');
const {chromium}=runtimeRequire('playwright');
const root=require('node:path').resolve(__dirname,'..');
(async()=>{
 const browser=await chromium.connectOverCDP(process.env.ATLAS_CDP_URL||'http://127.0.0.1:63618');
 const context=await browser.newContext({viewport:{width:1440,height:1000}}),page=await context.newPage(),checks=[],errors=[];
 const check=(name,pass,detail)=>{checks.push({name,pass,detail});if(!pass)throw Error(name+': '+JSON.stringify(detail));};
 page.on('pageerror',e=>errors.push(e.message));
 try{
 await page.goto(process.env.ATLAS_URL||'http://127.0.0.1:4186/');
 await page.locator('#people-grid img').evaluateAll(async imgs=>{await Promise.all(imgs.map(i=>{i.loading='eager';return i.decode();}));});
 for(const width of [320,390,600,768,1024,1440]){
  await page.setViewportSize({width,height:1000});
  check(`No overflow ${width}`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const portraits=await page.locator('#people-grid img').evaluateAll(imgs=>imgs.map(i=>({name:i.alt,loaded:i.naturalWidth>0,position:getComputedStyle(i).objectPosition,fit:getComputedStyle(i).objectFit,origin:getComputedStyle(i).transformOrigin})));
  check(`All 12 portraits fully fitted and top aligned ${width}`,portraits.length===12&&portraits.every(i=>i.loaded&&i.position==='50% 0%'&&i.fit==='contain'),portraits);
  const card=page.locator('#people-grid [data-person="clapeyron"]');
  await card.scrollIntoViewIfNeeded();await page.waitForTimeout(250);
  if(width===390||width===1440)await card.screenshot({path:root+`/qa/v9-clapeyron-${width}.png`});
  if(width===1440){await card.hover();await page.waitForTimeout(600);check('Hover zoom anchored to top',await card.locator('img').evaluate(i=>getComputedStyle(i).transformOrigin.endsWith(' 0px')));await card.screenshot({path:root+'/qa/v9-clapeyron-hover.png'});}
  await card.click();
  check(`Story portrait top aligned ${width}`,await page.locator('.person-dialog-intro img').evaluate(i=>i.complete&&getComputedStyle(i).objectPosition==='50% 0%'&&getComputedStyle(i).objectFit==='contain'));
  if(width===390||width===1440)await page.locator('#reading-dialog').screenshot({path:root+`/qa/v9-clapeyron-story-${width}.png`});
  await page.keyboard.press('Escape');
 }
 await page.setViewportSize({width:1440,height:1000});
 await page.locator('#people-grid').evaluate(e=>e.scrollIntoView({block:'start'}));await page.waitForTimeout(300);
 await page.locator('#people-grid').screenshot({path:root+'/qa/v9-people-desktop.png'});
 check('Map and reading-link portraits top aligned',await page.locator('.map-person img,.connection-person-link img').evaluateAll(imgs=>imgs.length>0&&imgs.every(i=>getComputedStyle(i).objectPosition==='50% 0%')));
 await page.locator('#laboratory').scrollIntoViewIfNeeded();
 await page.locator('#lab-play').click();
 check('Legend uses requested names',(await page.locator('.pv-legend').innerText()).includes('A → B 定温吸热')&&(await page.locator('.pv-legend').innerText()).includes('C → D 定温放热'));
 const phases=['定温吸热','绝热膨胀','定温放热','绝热压缩'];
 for(let i=0;i<4;i++){
  await page.evaluate(i=>{const m=ExperimentStory,id="carnot-cycle",phases=m.phaseSets[id];m.render({id,phases,duration:32},i*8+4);},i);
  check(`Stage ${i+1} uses ${phases[i]}`,(await page.locator('#lab-step-title').innerText())===phases[i]);
 }
 for(const width of [390,1440]){await page.setViewportSize({width,height:1000});await page.evaluate(()=>{const m=ExperimentStory,id="carnot-cycle",phases=m.phaseSets[id];m.render({id,phases,duration:32},4);});await page.locator('#lab-panel').screenshot({path:root+`/qa/v9-carnot-${width}.png`});}
 check('No runtime errors',errors.length===0,errors);
 console.log(JSON.stringify({passed:checks.length,errors}));
 }finally{fs.writeFileSync(root+'/qa/v9-review-checks.json',JSON.stringify({checks,errors},null,2));await context.close();await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
