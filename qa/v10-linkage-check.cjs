const {createRequire}=require('node:module');
const fs=require('node:fs'),path=require('node:path');
const runtimeRequire=createRequire('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1116-1220-0_26.1116.1220.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/package.json');
const {chromium}=runtimeRequire('playwright');
(async()=>{
 const browser=await chromium.connectOverCDP(process.env.ATLAS_CDP_URL||'http://127.0.0.1:63618');
 const context=await browser.newContext({viewport:{width:1440,height:1050}}),page=await context.newPage(),checks=[],errors=[];
 const check=(name,pass,detail)=>{checks.push({name,pass,detail});if(!pass)throw Error(name+': '+JSON.stringify(detail));};
 page.on('pageerror',e=>errors.push(e.message));
 try{
  await page.goto(process.env.ATLAS_URL||'http://127.0.0.1:4186/');
  await page.locator('.hero-art').scrollIntoViewIfNeeded();
  const geometry=await page.evaluate(async()=>{
   const results=[],root=document.querySelector('.engine-drawing'),link=document.querySelector('#hero-linkage');
   const local=(x,y)=>({x:(x-232)/.86,y:y-256+Math.tan(Math.PI/20)*(x-232)});
   const end=id=>{const p=document.querySelector('#'+id);return p.getPointAtLength(p.getTotalLength());};
   const start=id=>document.querySelector('#'+id).getPointAtLength(0);
   const near=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)<.002;
   const evaluate=()=>{
    const pin={x:+document.querySelector('#hero-crank-pin').getAttribute('cx'),y:+document.querySelector('#hero-crank-pin').getAttribute('cy')};
    const a=local(pin.x,pin.y),slider=end('hero-connecting-rod'),b=local(slider.x,slider.y),rodEnd=end('hero-piston-rod'),c=local(rodEnd.x,rodEnd.y);
    const piston=document.querySelector('#hero-piston'),pistonCenter=new DOMPoint(0,0).matrixTransform(root.getCTM().inverse().multiply(piston.getCTM()));
    return {angle:+link.dataset.angle,crank:near(end('hero-crank-arm'),pin)&&near(start('hero-crank-arm'),{x:232,y:256}),radius:Math.hypot(a.x,a.y),length:Math.hypot(b.x-a.x,b.y-a.y),sliderY:b.y,pistonY:c.y,rodLength:c.x-b.x,pistonConnected:near(pistonCenter,rodEnd),pistonInside:c.x>212&&c.x<328,rodConnected:near(start('hero-piston-rod'),slider)&&near(start('hero-connecting-rod'),pin)};
   };
   for(let i=0;i<49;i++){results.push(evaluate());await new Promise(r=>setTimeout(r,250));}
   return results;
  });
  check('Full revolution observed',geometry.at(-1).angle-geometry[0].angle>Math.PI*1.9);
  check('Crank arm connects main shaft to crank pin every frame',geometry.every(g=>g.crank));
  check('Rigid crank and connecting rod',geometry.every(g=>Math.abs(g.radius-48)<.002&&Math.abs(g.length-148)<.002));
  check('Crosshead and piston remain on cylinder axis',geometry.every(g=>Math.abs(g.sliderY)<.002&&Math.abs(g.pistonY)<.002));
  check('Piston rod connects crosshead to visible piston every frame',geometry.every(g=>g.rodConnected&&g.pistonConnected&&Math.abs(g.rodLength-116)<.002));
  check('Piston stays inside cylinder for complete stroke',geometry.every(g=>g.pistonInside));
  for(const width of [320,390,768,1440]){
   await page.setViewportSize({width,height:1000});await page.locator('.hero-art').scrollIntoViewIfNeeded();
   check(`No page overflow ${width}`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.locator('.hero-art').screenshot({path:path.join(__dirname,`v10-hero-${width}.png`)});
   await page.locator('#laboratory').scrollIntoViewIfNeeded();
   check(`Four Carnot processes solid ${width}`,await page.locator('#pv-0,#pv-1,#pv-2,#pv-3').evaluateAll(es=>es.length===4&&es.every(e=>getComputedStyle(e).strokeDasharray==='none')));
   check(`All chart paths solid ${width}`,await page.locator('#cycle-chart path').evaluateAll(es=>es.every(e=>getComputedStyle(e).strokeDasharray==='none')));
   check(`All legend samples solid ${width}`,await page.locator('.pv-legend span').evaluateAll(es=>es.length===4&&es.every(e=>getComputedStyle(e).borderTopStyle==='solid')));
   if(width===390||width===1440)await page.locator('.cycle-visual').screenshot({path:path.join(__dirname,`v10-carnot-${width}.png`)});
  }
  check('No runtime errors',errors.length===0,errors);
 }finally{fs.writeFileSync(path.join(__dirname,'v10-linkage-checks.json'),JSON.stringify({checks,errors},null,2));await context.close();await browser.close();console.log(JSON.stringify({passed:checks.filter(c=>c.pass).length,failed:checks.filter(c=>!c.pass),errors}));}
})().catch(e=>{console.error(e);process.exitCode=1;});
