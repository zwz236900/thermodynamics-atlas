import {createRequire} from 'node:module';
import {writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1116-1220-0_26.1116.1220.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/package.json');
const {chromium}=require('playwright');
const browser=await chromium.connectOverCDP('http://127.0.0.1:65423');
const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
const page=await context.newPage();
const errors=[],checks=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
const folder=path.dirname(fileURLToPath(import.meta.url));
const check=(name,pass,details)=>{checks.push({name,pass,details});if(!pass)throw new Error(`${name}: ${JSON.stringify(details)}`);};
try{
  await page.goto('http://127.0.0.1:4186');
  await page.locator('h1').waitFor();
  await page.evaluate(async()=>{await Promise.all([...document.images].map(async image=>{image.loading='eager';await image.decode();}));});
  await page.screenshot({path:path.join(folder,'desktop.png')});
  await page.screenshot({path:path.join(folder,'desktop-full.png'),fullPage:true});
  check('Timeline has 10 events',await page.locator('[data-event]').count()===10);
  for(let i=0;i<10;i++){
    await page.locator(`[data-event="${i}"]`).click();
    check(`Event ${i+1} changes heading`,(await page.locator(`[data-event="${i}"]`).getAttribute('aria-pressed'))==='true');
    await page.locator('#event-read').click();
    check(`Event ${i+1} opens reading`,await page.locator('#reading-dialog').isVisible());
    await page.keyboard.press('Escape');
  }
  check('Last event disables next',await page.locator('#event-next').isDisabled());
  await page.locator('[data-event="1"]').click();
  await page.locator('#timeline').scrollIntoViewIfNeeded();
  await page.screenshot({path:path.join(folder,'desktop-timeline.png')});
  await page.locator('#hot-temperature').fill('800');
  await page.locator('#cold-temperature').fill('400');
  check('Carnot 800/400K = 50%',await page.locator('#efficiency').textContent()==='50');
  await page.locator('#cold-temperature').fill('790');
  await page.locator('#hot-temperature').fill('400');
  check('Cold temperature remains below hot',await page.locator('#cold-temperature').inputValue()==='390');
  check('Carnot near equal temperatures',await page.locator('#efficiency').textContent()==='2.5');
  await page.locator('#hot-temperature').fill('600');await page.locator('#cold-temperature').fill('300');
  await page.locator('#laboratory').scrollIntoViewIfNeeded();
  await page.screenshot({path:path.join(folder,'desktop-lab.png')});
  await page.locator('#tab-joule').click();
  await page.locator('#drop-height').fill('4');await page.locator('#joule-start').click();
  check('Joule work Mgh=392.4 J',await page.locator('#joule-work').textContent()==='392.4 J');
  check('Joule water rise = 0.94°C',await page.locator('#water-temperature').textContent()==='20.94');
  await page.locator('#joule-reset').click();
  check('Joule reset',await page.locator('#water-temperature').textContent()==='20.00');
  await page.locator('#tab-equilibrium').click();await page.locator('#equilibrium-start').click();
  check('Thermal equilibrium conserves energy',(await page.locator('#body-hot-value').textContent()).trim()==='330 K'&&(await page.locator('#body-cold-value').textContent()).trim()==='330 K');
  check('Thermal total entropy 0.83 J/K',await page.locator('#entropy-change').textContent()==='0.83');
  await page.locator('#equilibrium-reset').click();
  await page.locator('#tab-equilibrium').focus();await page.keyboard.press('ArrowLeft');
  check('Tabs support keyboard navigation',await page.locator('#tab-joule').getAttribute('aria-selected')==='true');
  for(const name of ['carnot','joule','clausius','clapeyron','kelvin']){
    await page.locator(`[data-person="${name}"]`).first().click();
    check(`Person ${name} opens`,await page.locator('#reading-dialog').isVisible());
    await page.locator('#dialog-close').click();
  }
  await page.locator('[data-sources]').first().click();
  check('Sources available',(await page.locator('#dialog-content a').count())>=10);
  await page.screenshot({path:path.join(folder,'sources.png')});await page.keyboard.press('Escape');
  for(let i=1;i<4;i++){
    await page.locator('.law-item summary').nth(i).click();
    check(`Law ${i} expands`,await page.locator('.law-item').nth(i).getAttribute('open')!==null);
  }
  for(const width of [1440,1024,768,600,390,375]){
    await page.setViewportSize({width,height:900});
    const layout=await page.evaluate(()=>({viewport:innerWidth,scroll:document.documentElement.scrollWidth,brokenImages:[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src)}));
    check(`No horizontal overflow at ${width}`,layout.scroll<=layout.viewport,layout);
    check(`Images load at ${width}`,layout.brokenImages.length===0,layout.brokenImages);
  }
  await page.setViewportSize({width:375,height:812});await page.evaluate(()=>scrollTo(0,0));
  await page.screenshot({path:path.join(folder,'mobile.png')});
  await page.locator('#menu-button').click();check('Mobile menu opens',await page.locator('#mobile-nav').isVisible());
  await page.locator('#mobile-nav a[href="#laboratory"]').click();check('Mobile menu closes',await page.locator('#mobile-nav').isHidden());
  await page.locator('#tab-engine').click();await page.locator('#laboratory').scrollIntoViewIfNeeded();
  await page.screenshot({path:path.join(folder,'mobile-lab.png')});
  await page.setViewportSize({width:812,height:375});
  check('Landscape no horizontal overflow',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.setViewportSize({width:375,height:812});await page.evaluate(()=>scrollTo(0,0));
  await page.screenshot({path:path.join(folder,'mobile-full.png'),fullPage:true});
  await page.goto('file:///D:/桌面/CODEX/outputs/thermodynamics-atlas/index.html');
  check('Direct local file works',await page.locator('#efficiency').textContent()==='50');
  await page.locator('#tab-joule').click();await page.locator('#joule-start').click();
  check('Local file experiment works',await page.locator('#joule-work').textContent()==='196.2 J');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.locator('#joule-start').click();
  check('Joule animation disables start while running',await page.locator('#joule-start').isDisabled());
  await page.waitForFunction(()=>document.querySelector('#joule-start').disabled===false);
  check('Joule animation reaches correct final value',await page.locator('#water-temperature').textContent()==='20.47');
  await page.locator('#joule-start').click();await page.waitForTimeout(120);await page.locator('#joule-reset').click();await page.waitForTimeout(180);
  check('Joule reset cancels animation',await page.locator('#water-temperature').textContent()==='20.00');
  await page.locator('#tab-equilibrium').click();await page.locator('#equilibrium-start').click();
  await page.waitForFunction(()=>document.querySelector('#equilibrium-start').disabled===false);
  check('Thermal animation reaches equilibrium',await page.locator('#entropy-change').textContent()==='0.83');
  await page.locator('#equilibrium-start').click();await page.waitForTimeout(100);await page.locator('#tab-engine').click();await page.locator('#tab-equilibrium').click();
  check('Tab change cancels running experiment',await page.locator('#entropy-change').textContent()==='0.00');
  check('No runtime errors',errors.length===0,errors);
}catch(e){checks.push({name:'fatal',pass:false,details:e.message});process.exitCode=1;}
await writeFile(path.join(folder,'checks.json'),JSON.stringify({checks,errors},null,2));
console.log(JSON.stringify({passed:checks.filter(c=>c.pass).length,failed:checks.filter(c=>!c.pass),errors},null,2));
await context.close();await browser.close();
