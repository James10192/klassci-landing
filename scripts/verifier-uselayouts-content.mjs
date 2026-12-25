import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {mkdir} from 'node:fs/promises';
const site=process.env.SITE_URL||'http://127.0.0.1:3100';
const output='audit-uselayouts';await mkdir(output,{recursive:true});
const scenarios=[['fr',1440,900,'light','no-preference'],['en',1440,900,'dark','reduce'],['fr',390,844,'dark','no-preference']];
for(const [locale,width,height,theme,motion] of scenarios){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage',...(process.env.CHROMIUM_PATH?['--single-process','--no-zygote']:[])]});
 try{
  const page=await browser.newPage({viewport:{width,height},colorScheme:theme,reducedMotion:motion});
  await page.addInitScript(theme=>localStorage.setItem('theme',theme),theme);
  await page.goto(site+'/'+locale,{waitUntil:'domcontentloaded'});
  await page.locator('[data-navigation-ready=true]').waitFor();
  const bridge=page.getByTestId('home-perspective-text'),layer=bridge.getByTestId('perspective-text-layer');
  await bridge.waitFor();
  const top=await bridge.evaluate(el=>el.getBoundingClientRect().top+scrollY);
  const state=()=>layer.evaluate(el=>getComputedStyle(el).transform);
  if(width>=1024&&motion==='no-preference'){
   await page.waitForFunction(()=>document.querySelector('[data-testid=home-perspective-text]')?.dataset.perspectiveReady==='true');
   await page.evaluate(top=>scrollTo({top:top-innerHeight*.85,behavior:'instant'}),top);
   await page.waitForTimeout(650);const a=await state();
   await page.evaluate(top=>scrollTo({top:top-innerHeight*.25,behavior:'instant'}),top);
   await page.waitForTimeout(650);const b=await state();assert.notEqual(a,b,'Perspective follows scroll');
  }else{await bridge.scrollIntoViewIfNeeded();assert.equal(await state(),'none');}
  await page.screenshot({path:output+'/'+locale+'-'+width+'-perspective.png'});
  const stack=page.getByTestId('approach-rolling-stack');await stack.scrollIntoViewIfNeeded();
  await stack.getByTestId('approach-step-select-1').click();
  await page.waitForFunction(()=>document.querySelector('[data-testid=approach-rolling-stack]')?.getAttribute('data-active-index')==='1');
  await stack.getByTestId('approach-next').click();
  await page.waitForFunction(()=>document.querySelector('[data-testid=approach-rolling-stack]')?.getAttribute('data-active-index')==='2');
  await stack.focus();await page.keyboard.press('Home');
  await page.waitForFunction(()=>document.querySelector('[data-testid=approach-rolling-stack]')?.getAttribute('data-active-index')==='0');
  assert.equal(await page.getByTestId('approach-diagnostic-cta').getAttribute('href'),'/'+locale+'/demonstration');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.screenshot({path:output+'/'+locale+'-'+width+'-stack.png'});
  console.log('PASS',locale,width,theme,motion,'scroll, stack, direct CTA, no overflow');
 }finally{await browser.close();}
}
