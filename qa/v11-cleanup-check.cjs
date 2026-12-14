const {createRequire}=require('node:module');
const fs=require('node:fs'),path=require('node:path');
const req=createRequire('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1116-1220-0_26.1116.1220.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/package.json');
const {chromium}=req('playwright');
(async()=>{
 const browser=await chromium.connectOverCDP(process.env.ATLAS_CDP_URL||'http://127.0.0.1:63618');
 const context=await browser.newContext({viewport:{width:1440,height:1000}}),page=await context.newPage(),checks=[],errors=[];
 const check=(name,pass,detail)=>{checks.push({name,pass,detail});if(!pass)throw Error(name+': '+JSON.stringify(detail));};
 page.on('pageerror',e=>errors.push(e.message));
 try{
 await page.goto(process.env.ATLAS_URL||'http://127.0.0.1:4186/');
 check('Exactly three retained laboratory tabs',JSON.stringify(await page.locator('[data-lab]').evaluateAll(es=>es.map(e=>e.dataset.lab)))===JSON.stringify(['engine','joule','equilibrium']));
 check('Friction demonstration removed from model registry',await page.evaluate(()=>!ExperimentStory.arts.rumford&&!ExperimentStory.phaseSets.rumford));
 check('Rumford historical biography retained',await page.locator('#people-grid [data-person="rumford"]').count()===1);
 await page.locator('.hero-art').scrollIntoViewIfNeeded();await page.waitForTimeout(200);
 const continuity=await page.evaluate(async()=>{
  const link=document.querySelector('#hero-linkage'),samples=[];
  await new Promise(resolve=>{let n=0;function frame(){samples.push(+link.dataset.angle);if(++n===30){const end=performance.now()+250;while(performance.now()<end){}}if(n<61)requestAnimationFrame(frame);else resolve();}requestAnimationFrame(frame);});
  return samples.slice(1).map((a,i)=>a-samples[i]);
 });
 check('Flywheel advances continuously without jumping after a stalled frame',continuity.every(d=>d>0&&d<=Math.PI/120+.000001),{min:Math.min(...continuity),max:Math.max(...continuity)});
 await page.locator('#tab-joule').click();await page.locator('#lab-panel').scrollIntoViewIfNeeded();
 if(await page.locator('#lab-play').getAttribute('aria-pressed')==='true')await page.locator('#lab-play').click();
 check('Top view and its caption removed',await page.locator('#paddle-top').count()===0&&!(await page.locator('#lab-stage').innerText()).includes('俯视'));
 const physics=await page.evaluate(()=>{
  const m=ExperimentStory,id='joule',phases=m.phaseSets[id],c={id,phases,duration:31},states=[],blade=document.querySelector('#paddle-blade-0');
  for(let t=6;t<=18;t+=.1){m.render(c,t);const p=blade.getPointAtLength(0),q=blade.getPointAtLength(blade.getTotalLength());states.push({stable:blade===document.querySelector('#paddle-blade-0'),cx:(p.x+q.x)/2,cy:(p.y+q.y)/2});}
  m.render(c,18);return{states,work:document.querySelector('#joule-work').textContent,temp:document.querySelector('#water-temp-label').textContent};
 });
 check('Paddle blades reuse existing elements and stay on shaft axis',physics.states.every(s=>s.stable&&Math.abs(s.cx-245)<.002&&Math.abs(s.cy-321)<.002));
 check('Joule work and temperature preserved',physics.work==='196.2 J'&&physics.temp==='20.47 °C',physics);
 for(const width of [320,390,600,768,1440]){
  await page.setViewportSize({width,height:1000});
  check(`No page overflow ${width}`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  check(`Three tabs visible ${width}`,await page.locator('[data-lab]').evaluateAll(es=>es.every(e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44;})));
  if(width===390||width===1440)await page.locator('#lab-panel').screenshot({path:path.join(__dirname,`v11-joule-${width}.png`)});
 }
 await page.locator('#tab-equilibrium').focus();await page.keyboard.press('ArrowRight');check('Keyboard wraps across three tabs',await page.locator('#lab-panel').getAttribute('data-experiment')==='engine');
 check('No runtime errors',errors.length===0,errors);
 }finally{fs.writeFileSync(path.join(__dirname,'v11-cleanup-checks.json'),JSON.stringify({checks,errors},null,2));await context.close();await browser.close();console.log(JSON.stringify({passed:checks.filter(c=>c.pass).length,failed:checks.filter(c=>!c.pass),errors}));}
})().catch(e=>{console.error(e);process.exitCode=1;});
