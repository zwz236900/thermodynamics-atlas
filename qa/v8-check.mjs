import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {writeFile} from 'node:fs/promises';
const require=createRequire('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1116-1220-0_26.1116.1220.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/package.json');
const {chromium}=require('playwright'),browser=await chromium.connectOverCDP(process.env.ATLAS_CDP_URL||'http://127.0.0.1:60288');
const context=await browser.newContext({viewport:{width:1440,height:1050}}),page=await context.newPage(),checks=[],errors=[];
page.on('pageerror',e=>errors.push(e.message));const check=(name,pass,detail)=>{checks.push({name,pass,detail});if(!pass)throw Error(name+': '+JSON.stringify(detail));};
const shot=name=>page.screenshot({path:fileURLToPath(new URL(`./v8-${name}.png`,import.meta.url))});
async function goSection(id){await page.locator('#'+id).evaluate(el=>scrollTo(0,el.offsetTop-90));await page.waitForTimeout(400);}
try{
 await page.goto('http://127.0.0.1:4186/');check('Six concepts',await page.locator('[data-concept]').count()===6);check('Twelve map portraits',await page.locator('[data-map-person]').count()===12);
 await goSection('connections');await shot('map-desktop');
 for(const [id,count]of Object.entries({efficiency:4,energy:3,entropy:4,statistics:3,quantum:2,nonequilibrium:2})){
  const node=page.locator(`[data-concept="${id}"]`);await node.click();
  check(`${id} selected`,await node.getAttribute('aria-pressed')==='true');check(`${id} people highlight`,await page.locator('.map-person.connected').count()===count);check(`${id} highlighted edges`,await page.locator('.map-lines .active').count()===count);check(`${id} reading links`,await page.locator('#concept-reading [data-person]').count()===count);
  const story=page.locator('#concept-reading [data-person]').first();await story.click();check(`${id} opens detailed person`,await page.locator('#reading-dialog').evaluate(el=>el.open));await page.keyboard.press('Escape');check(`${id} returns focus`,await story.evaluate(el=>el===document.activeElement));
 }
 await page.locator('[data-map-person="prigogine"]').focus();await page.keyboard.press('Enter');check('Map portrait opens by keyboard',await page.locator('#dialog-content>h2').textContent()==='伊利亚·普里高津');await page.keyboard.press('Escape');
 await page.locator('[data-concept="entropy"]').focus();await page.keyboard.press('Enter');check('Concept keyboard activation',await page.locator('#thought-map').getAttribute('data-selected')==='entropy');
 await page.locator('#concept-reading [data-open-application]').click();check('Concept navigates to application',await page.locator('#application-panel').getAttribute('data-current-application')==='heatpump');check('Cross link focus',await page.locator('#applications h2').evaluate(el=>el===document.activeElement));
 await page.locator('[data-pump-mode="cooling"]').click();check('Refrigeration mode COP 3',(await page.locator('#pump-mode-description').textContent()).includes('COP = 3'));await page.locator('[data-pump-mode="heating"]').click();check('Heating mode COP 4',(await page.locator('#pump-mode-description').textContent()).includes('COP = 4'));
 await goSection('applications');await shot('heatpump-desktop');
 check('Application motion plays in view',await page.locator('#applications').getAttribute('data-motion')==='playing');await page.locator('#application-motion').click();check('Motion can pause',await page.locator('#applications').getAttribute('data-motion')==='paused');
 for(const id of ['power','heatpump','battery','infrared','cryogenics','thermoelectric']){
  await page.locator(`[data-application="${id}"]`).click();check(`${id} selected tab`,await page.locator('#application-panel').getAttribute('aria-labelledby')==='application-tab-'+id);check(`${id} unique diagram`,await page.locator('.application-svg').count()===1);check(`${id} flow steps`,await page.locator('.application-flow li').count()===3);check(`${id} model note`,(await page.locator('.application-note').textContent()).length>40);check(`${id} manual pause persists`,await page.locator('#applications').getAttribute('data-motion')==='paused');
  await page.locator('.application-reading summary').click();check(`${id} reference`,await page.locator('.application-reading a').isVisible());await page.locator('.application-exhibit').screenshot({path:fileURLToPath(new URL(`./v8-device-${id}.png`,import.meta.url))});
  const link=page.locator('#application-content [data-person]').first();await link.click();check(`${id} related story opens`,await page.locator('.person-story-section').count()===3);await page.keyboard.press('Escape');check(`${id} story focus returns`,await link.evaluate(el=>el===document.activeElement));
 }
 await page.locator('#application-tab-power').focus();await page.keyboard.press('ArrowRight');check('Application arrow key activates next',await page.locator('#application-tab-heatpump').getAttribute('aria-selected')==='true');await page.keyboard.press('End');check('Application End activates last',await page.locator('#application-tab-thermoelectric').getAttribute('aria-selected')==='true');await page.keyboard.press('Home');check('Application Home activates first',await page.locator('#application-tab-power').getAttribute('aria-selected')==='true');
 await page.locator('#application-content [data-map-jump]').click();check('Application returns to concept',await page.locator('#thought-map').getAttribute('data-selected')==='efficiency');check('Map return focus',await page.locator('#connections h2').evaluate(el=>el===document.activeElement));
 await page.locator('#concept-reading [data-open-lab]').click();check('Lab cross link selects engine',await page.locator('#tab-engine').getAttribute('aria-selected')==='true');
 await goSection('applications');await page.locator('#application-motion').click();check('Motion resumes',await page.locator('#applications').getAttribute('data-motion')==='playing');await page.locator('#application-content [data-person]').first().click();check('Reading pauses flow',await page.locator('#applications').getAttribute('data-motion')==='paused');await page.keyboard.press('Escape');check('Flow resumes after reading',await page.locator('#applications').getAttribute('data-motion')==='playing');await goSection('top');check('Offscreen flow pauses',await page.locator('#applications').getAttribute('data-motion')==='paused');
 for(const width of [375,390,600,768,1024,1440]){
  await page.setViewportSize({width,height:1000});await goSection('connections');check(`No page overflow ${width}`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  check(`Concept touch targets ${width}`,await page.locator('[data-concept]').evaluateAll(els=>els.every(el=>el.getBoundingClientRect().height>=44&&el.getBoundingClientRect().width>=44)));
  check(`Person touch targets ${width}`,await page.locator('[data-map-person]').evaluateAll(els=>els.every(el=>el.getBoundingClientRect().height>=44&&el.getBoundingClientRect().width>=44)));
  if(width===375)await shot('map-mobile');
  for(const id of ['power','heatpump','battery','infrared','cryogenics','thermoelectric']){await page.locator(`[data-application="${id}"]`).click();check(`Application fits ${width}/${id}`,await page.locator('#application-panel').evaluate(el=>el.scrollWidth<=el.clientWidth&&el.getBoundingClientRect().right<=innerWidth));}
  if(width===375){await page.locator('#application-tab-heatpump').click();await goSection('applications');await shot('applications-mobile');await page.locator('#application-content').scrollIntoViewIfNeeded();await shot('application-detail-mobile');}
 }
 await page.setViewportSize({width:375,height:900});await goSection('top');await page.locator('#menu-button').click();check('Mobile map navigation',await page.locator('#mobile-nav a[href="#connections"]').isVisible());await page.locator('#mobile-nav a[href="#applications"]').click();check('Mobile menu closes on navigation',await page.locator('#mobile-nav').isHidden());
 await page.emulateMedia({reducedMotion:'reduce'});await goSection('applications');check('System preference keeps full flow',await page.locator('.energy-dash').first().evaluate(el=>getComputedStyle(el).animationName==='energy-flow'));check('System preference keeps manual control',!await page.locator('#application-motion').isDisabled());
 await page.goto('file:///D:/%E6%A1%8C%E9%9D%A2/CODEX/outputs/thermodynamics-atlas/index.html');check('File URL sections work',await page.locator('[data-concept]').count()===6&&await page.locator('[data-application]').count()===6);check('No runtime errors',errors.length===0,errors);
}finally{await writeFile(new URL('./v8-checks.json',import.meta.url),JSON.stringify({checks,errors},null,2));await context.close();await browser.close();console.log(JSON.stringify({passed:checks.filter(c=>c.pass).length,failed:checks.filter(c=>!c.pass),errors}));}



