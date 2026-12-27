import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import fs from 'node:fs';
const base=process.env.SITE_URL??process.env.BASE_URL??'http://127.0.0.1:3100';
const out=process.env.AUDIT_DIR??'audit-gooey-nav';fs.mkdirSync(out,{recursive:true});
const launch=()=>chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage',...(process.env.CHROMIUM_PATH?['--single-process','--no-zygote']:[])]});

 for(const mode of ['light','dark'])for(const lang of ['fr','en']){
   const browser=await launch();try{
   const page=await browser.newPage({viewport:{width:1440,height:900},colorScheme:mode});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(mode=>localStorage.setItem('theme',mode),mode);
   await page.goto(base+'/'+lang,{waitUntil:'domcontentloaded',timeout:120000});
   await page.locator('[data-navigation-ready=true]').waitFor({timeout:60000});
   const rail=page.getByTestId('gooey-nav-rail');await rail.waitFor();
   const trigger=page.locator('[data-menu-groupe=produits]');
   await trigger.hover();
   await page.waitForFunction(()=>document.querySelector('[data-testid=gooey-nav-bridge]')?.getAttribute('d')?.length>20);
   await page.screenshot({path:`${out}/${lang}-${mode}-hover.png`});
   await trigger.click();
   const panel=page.getByTestId('smooth-nav-panel');await panel.waitFor();
   const triggerBox=await trigger.boundingBox();
   await page.waitForFunction(()=>{const p=document.querySelector('[data-testid=smooth-nav-panel]');return p&&p.getBoundingClientRect().height>=250;});
   await page.waitForTimeout(650);const final=await panel.boundingBox();
   assert.ok(final.width>triggerBox.width&&final.height>=250,'panel unfolds to fit links');
   await panel.locator('a').first().hover();await page.waitForTimeout(300);assert.ok(await panel.isVisible());
   await page.screenshot({path:`${out}/${lang}-${mode}-dropdown.png`});
   assert.equal(await panel.locator('a').count(),5);
   await panel.locator('a').first().focus();await page.keyboard.press('Escape');
   assert.equal(await trigger.getAttribute('aria-expanded'),'false');assert.equal(await trigger.evaluate(e=>e===document.activeElement),true);
   await panel.waitFor({state:'detached'});
   await trigger.focus();await page.keyboard.press('Enter');await panel.locator('a').first().click();
   await page.waitForURL('**/'+lang+'/universite');
   await page.waitForFunction(()=>document.querySelector('[data-gooey-active=true]'));
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   assert.equal(errors.length,0,JSON.stringify(errors));
   }finally{await browser.close();}
 }
 const mobile=await launch();try{const page=await mobile.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});await page.goto(base+'/fr',{waitUntil:'domcontentloaded'});await page.locator('[data-navigation-ready=true]').waitFor();
 await page.getByRole('button',{name:/ouvrir le menu/i}).click();const dialog=page.getByRole('dialog',{name:/ouvrir le menu/i});await dialog.waitFor();assert.ok(await dialog.locator('a[href$="/universite"]').isVisible());await page.screenshot({path:out+'/mobile-menu.png'});await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}finally{await mobile.close();}
 const quiet=await launch();try{const reduced=await quiet.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});await reduced.goto(base+'/fr',{waitUntil:'domcontentloaded'});await reduced.locator('[data-navigation-ready=true]').waitFor();await reduced.locator('[data-menu-groupe=produits]').hover();assert.equal(await reduced.locator('[data-gooey-slot]').first().locator('div').first().evaluate(e=>getComputedStyle(e).transform),'none');}finally{await quiet.close();}
 console.log('PASS: FR/EN, light/dark, real SVG bridge, spring panel, mouse/keyboard, route and active state, mobile, reduced motion.');
