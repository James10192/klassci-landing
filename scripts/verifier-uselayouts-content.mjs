import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {mkdir} from 'node:fs/promises';
const site=process.env.SITE_URL||'http://127.0.0.1:3100';
const output='audit-uselayouts';await mkdir(output,{recursive:true});
const scenarios=[['fr',1440,900,'light','no-preference'],['en',1280,768,'dark','no-preference'],['en',1440,900,'dark','reduce'],['fr',390,844,'dark','no-preference']];
for(const [locale,width,height,theme,motion] of scenarios){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage',...(process.env.CHROMIUM_PATH?['--single-process','--no-zygote']:[])]});
 try{
  const page=await browser.newPage({viewport:{width,height},colorScheme:theme,reducedMotion:motion});
  await page.addInitScript(theme=>localStorage.setItem('theme',theme),theme);
  await page.goto(site+'/'+locale,{waitUntil:'domcontentloaded'});
  await page.locator('[data-navigation-ready=true]').waitFor();
  const bridge=page.getByTestId('home-perspective-text'),layer=bridge.getByTestId('perspective-text-layer');
  await bridge.waitFor();
  const stage=bridge.getByTestId('perspective-text-stage');
  const state=()=>layer.evaluate(el=>getComputedStyle(el).transform);
  if(motion==='no-preference'&&height>=560){
   await page.waitForFunction(()=>document.querySelector('main')?.dataset.gsapReady==='true');
   await page.waitForFunction(()=>document.querySelector('[data-testid=home-perspective-text]')?.dataset.perspectiveReady==='true');
   const geometry=()=>bridge.evaluate(el=>{
    const stage=el.querySelector('[data-testid=perspective-text-stage]');
    const rect=el.getBoundingClientRect(),screen=stage.getBoundingClientRect();
    return {start:rect.top+scrollY,distance:rect.height-screen.height,top:screen.top,height:screen.height,next:el.nextElementSibling.getBoundingClientRect().top,position:getComputedStyle(stage).position};
   });
   const sample=async progress=>{
    const {start,distance}=await geometry();
    await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),start+distance*progress);
    await page.waitForFunction(p=>Math.abs(Number(document.querySelector('[data-testid=home-perspective-text]').dataset.perspectiveProgress)-p)<.012,progress);
    const g=await geometry();
    assert.equal(g.position,'sticky');
    assert.ok(Math.abs(g.height-height)<2,'stage fills the viewport');
    assert.ok(Math.abs(g.top)<3,'stage remains fixed during perspective animation: '+JSON.stringify(g));
    assert.ok(g.next>=height-2,'following section must stay below the viewport');
    return {transform:await state(),opacity:Number(await layer.evaluate(el=>getComputedStyle(el).opacity))};
   };
   const entry=await sample(.08);assert.ok(entry.opacity<.8,'copy animates into the stage');
   const middle=await sample(.5);assert.ok(middle.opacity>.98,'copy is clear and readable in the hold');
   assert.notEqual(entry.transform,middle.transform,'perspective visibly changes');
   const hold=await sample(.62);assert.equal(hold.transform,middle.transform,'reading hold is stable');
   await page.screenshot({path:output+'/'+locale+'-'+width+'-perspective.png'});
   const exit=await sample(.96);assert.ok(exit.opacity<.05,'animation completes before release');
   assert.notEqual(exit.transform,middle.transform);
   const {start,distance}=await geometry();
   await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),start+distance+height*.35);
   await page.waitForTimeout(300);
   const released=await geometry();
   assert.ok(released.top<-height*.3&&released.next<height*.75,'next section moves into view only after pin ends');
   await sample(.5); // reverse scroll must restore the readable middle.
  }else{
   await stage.scrollIntoViewIfNeeded();assert.equal(await state(),'none');
   assert.equal(await stage.evaluate(el=>getComputedStyle(el).position),'relative');
   assert.ok(await stage.evaluate(el=>el.getBoundingClientRect().height>=innerHeight-1),'static stage fills viewport');
   assert.equal(await layer.evaluate(el=>getComputedStyle(el).opacity),'1');
  }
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
