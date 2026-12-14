import {createRequire} from 'node:module';
import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const require=createRequire('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1116-1220-0_26.1116.1220.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/package.json');
const {chromium}=require('playwright'),browser=await chromium.connectOverCDP(process.env.ATLAS_CDP_URL||'http://127.0.0.1:59192');
const context=await browser.newContext({viewport:{width:1440,height:1050}}),page=await context.newPage(),checks=[],errors=[];
page.on('pageerror',e=>errors.push(e.message));
const check=(name,pass,detail)=>{checks.push({name,pass,detail});if(!pass)throw Error(name+': '+JSON.stringify(detail));};
const chapter=(model,id)=>{const phases=model.phaseSets[id];return{id,phases,duration:phases.reduce((n,p)=>n+p.seconds,0)};};
try{
 await page.goto('http://127.0.0.1:4186/');
 const linkage=await page.evaluate(async()=>{
  const wheel=[...document.querySelectorAll('.depth-wheel-spin')].at(-1).parentElement,root=document.querySelector('.engine-drawing'),errors=[];
  const toLocal=(x,y)=>new DOMPoint(x,y).matrixTransform(wheel.getCTM().inverse().multiply(root.getCTM()));
  for(let n=0;n<25;n++){
   await new Promise(resolve=>setTimeout(resolve,500));
   const a=toLocal(+document.querySelector('#hero-crank-pin').getAttribute('cx'),+document.querySelector('#hero-crank-pin').getAttribute('cy'));
   const path=document.querySelector('#hero-connecting-rod'),end=path.getPointAtLength(path.getTotalLength()),b=toLocal(end.x,end.y);
   if(Math.abs(Math.hypot(a.x,a.y)-48)>.001||Math.abs(Math.hypot(b.x-a.x,b.y-a.y)-148)>.001||Math.abs(b.y)>.001)errors.push(n);
  }
  return errors;
 });check('Hero crank radius, rigid connecting rod and slider alignment',linkage.length===0,linkage);
 const math=await page.evaluate(()=>{
  const m=ExperimentStory,results=[];const close=(a,b)=>Math.abs(a-b)<1e-7;
  for(const [hot,cold] of [[600,400],[450,440],[900,300],[450,300],[900,440]]){
   m.cycleModel.hot=hot;m.cycleModel.cold=cold;
   const starts=[0,1,2,3].map(i=>m.cycleState(i,.12)),ends=[0,1,2,3].map(i=>m.cycleState(i,.88));
   results.push({name:`Cycle continuity ${hot}/${cold}`,pass:ends.every((s,i)=>['V','P','T'].every(k=>close(s[k],starts[(i+1)%4][k])))});
   results.push({name:`Ideal gas law ${hot}/${cold}`,pass:[0,1,2,3].every(i=>[.2,.4,.6,.8].every(p=>{const s=m.cycleState(i,p);return close(s.P*s.V,s.T/hot);} ))});
   results.push({name:`Adiabatic invariants ${hot}/${cold}`,pass:[1,3].every(i=>[.2,.4,.6,.8].every(p=>{const s=m.cycleState(i,p),a=starts[i];return close(s.P*s.V**(5/3),a.P*a.V**(5/3));}))});
   results.push({name:`Expansion and compression directions ${hot}/${cold}`,pass:ends.every((s,i)=>i<2?s.V>starts[i].V:s.V<starts[i].V)});
   let work=0;for(let i=0;i<4;i++){let prev=starts[i];for(let j=1;j<=2000;j++){const next=m.cycleState(i,.12+.76*j/2000);work+=(prev.P+next.P)/2*(next.V-prev.V);prev=next;}}
   results.push({name:`Positive net work and Carnot efficiency ${hot}/${cold}`,pass:work>0&&Math.abs(work/Math.log(1.5)-(1-cold/hot))<1e-5});
  }
  m.cycleModel.hot=600;m.cycleModel.cold=400;return results;
 });for(const r of math)check(r.name,r.pass);
 for(const [hot,cold] of [[450,440],[900,300],[600,400]]){
  await page.evaluate(({hot,cold})=>{ExperimentStory.cycleModel.hot=hot;ExperimentStory.cycleModel.cold=cold;},{hot,cold});
  await page.locator('#tab-engine').click();
  for(const width of [320,390,1440]){
   await page.setViewportSize({width,height:1050});
   const out=await page.locator('#cycle-chart').evaluate(svg=>[...svg.querySelectorAll('text')].filter(t=>{const b=t.getBBox();return b.x<0||b.y<0||b.x+b.width>540||b.y+b.height>385;}).map(t=>t.textContent));
   check(`Cycle chart labels fit extreme temperatures ${width}/${hot}/${cold}`,out.length===0,out);
  }
 }
 for(const width of [320,375,390,600,768,1440]){
  await page.setViewportSize({width,height:1050});
  for(const lab of ['engine','joule','equilibrium','rumford']){
   await page.locator(`[data-lab="${lab}"]`).click();if(await page.locator('#lab-play').getAttribute('aria-pressed')==='true')await page.locator('#lab-play').click();
   for(const progress of [0,.26,.48,.74,1]){
    const result=await page.evaluate(({lab,progress})=>{
     const m=ExperimentStory,ids={engine:'carnot-cycle',joule:'joule',equilibrium:'clausius',rumford:'rumford'},id=ids[lab],phases=m.phaseSets[id],duration=phases.reduce((n,p)=>n+p.seconds,0);m.render({id,phases,duration},progress*duration);
     const svg=document.querySelector('#lab-stage svg'),view=svg.viewBox.baseVal;
     return [...svg.querySelectorAll('text')].filter(t=>t.textContent.trim()).map(t=>{const b=t.getBBox();return{text:t.textContent,x:b.x,y:b.y,right:b.x+b.width,bottom:b.y+b.height};}).filter(b=>b.x<-.5||b.y<-.5||b.right>view.width+.5||b.bottom>view.height+.5);
    },{lab,progress});check(`Lab labels inside SVG ${width}/${lab}/${progress}`,result.length===0,result);
   }
  }
  for(const app of ['power','heatpump','battery','infrared','cryogenics','thermoelectric']){
   await page.locator(`[data-application="${app}"]`).click();
   const layout=await page.locator('.application-svg').evaluate(svg=>{
    const texts=[...svg.querySelectorAll('text')].filter(t=>t.textContent.trim()),out=[],overlap=[];
    texts.forEach((t,i)=>{const a=t.getBBox();if(a.x<0||a.y<0||a.x+a.width>600||a.y+a.height>450)out.push(t.textContent);texts.slice(i+1).forEach(o=>{const b=o.getBBox();if(Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x)>2&&Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y)>2)overlap.push([t.textContent,o.textContent]);});});return{out,overlap};
   });check(`Application labels fit ${width}/${app}`,layout.out.length===0,layout);check(`Application labels separate ${width}/${app}`,layout.overlap.length===0,layout);
   if(width===390||width===1440)await page.locator('.application-exhibit').screenshot({path:fileURLToPath(new URL(`./v10-${app}-${width}.png`,import.meta.url))});
  }
  check(`No page overflow ${width}`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 await page.locator('[data-application="heatpump"]').click();check('Heat pump has all four connected fluid legs',await page.locator('.flow-fluid').count()===4);check('Heat pump input work goes to compressor',await page.locator('[data-flow="compressor-work"] .energy-pipe').getAttribute('d')==='M300 47V115');
 await page.locator('[data-application="battery"]').click();check('Electron circuit starts at negative and ends at positive terminal',await page.locator('[data-flow="electron-flow"] .energy-pipe').evaluate(p=>{const a=p.getPointAtLength(0),b=p.getPointAtLength(p.getTotalLength());return a.x===181&&a.y===166&&b.x===385&&b.y===166;}));
 await page.locator('#tab-joule').click();if(await page.locator('#lab-play').getAttribute('aria-pressed')==='true')await page.locator('#lab-play').click();
 const joule=await page.evaluate(()=>{const m=ExperimentStory,id='joule',phases=m.phaseSets[id],duration=phases.reduce((n,p)=>n+p.seconds,0);return [1,2,4].map(height=>{m.settings.height=height;m.render({id,phases,duration},duration);return{height,temp:document.querySelector('#water-temp-label').textContent,work:document.querySelector('#joule-work').textContent,drop:document.querySelector('#drop-weight').getAttribute('transform')};});});
 for(const r of joule){check(`Joule energy and temperature agree h=${r.height}`,r.work===`${(10*9.81*r.height).toFixed(1)} J`&&r.temp===`${(20+10*9.81*r.height/418).toFixed(2)} °C`);}
 await page.locator('#tab-equilibrium').click();
 const conduction=await page.evaluate(()=>{const m=ExperimentStory,id='clausius',phases=m.phaseSets[id],duration=phases.reduce((n,p)=>n+p.seconds,0),states=[];for(let t=6;t<=18;t+=.5){m.render({id,phases,duration},t);states.push({h:parseFloat(document.querySelector('#body-hot-temp').textContent),c:parseFloat(document.querySelector('#body-cold-temp').textContent),s:parseFloat(document.querySelector('#conduction-entropy').textContent.replace(/[^\d.-]/g,''))});}return states;});
 check('Conduction energy conserved and hot side remains warmer',conduction.every(s=>Math.abs(s.h+s.c-660)<.11&&s.h>=s.c));check('Total entropy increases throughout conduction',conduction.every((s,i)=>s.s>=0&&(!i||s.s>=conduction[i-1].s)));
 check('No runtime errors',errors.length===0,errors);
}finally{await writeFile(new URL('./v10-svg-checks.json',import.meta.url),JSON.stringify({checks,errors},null,2));await context.close();await browser.close();console.log(JSON.stringify({passed:checks.filter(c=>c.pass).length,failed:checks.filter(c=>!c.pass),errors}));}
