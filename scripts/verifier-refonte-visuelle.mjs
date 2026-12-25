import {chromium} from "playwright-core";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
const output="audit-refonte";
await mkdir(output,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
const editions=["universite","grande-ecole","college","lms"];
try{
 for(const [locale,width,height] of [["fr",1440,950],["fr",390,844],["en",768,900]]){
  for(const edition of editions){
   const page=await browser.newPage({viewport:{width,height},reducedMotion:"reduce"});
   try{
    await page.goto(site+"/"+locale+"/"+edition,{waitUntil:"domcontentloaded"});
    await page.evaluate(()=>document.fonts.ready);
    const section=page.getByTestId("institution-journey-"+edition);
    await section.waitFor({state:"visible"});
    await section.scrollIntoViewIfNeeded();
    await page.screenshot({path:output+"/"+locale+"-"+edition+"-"+width+".png"});
    const results=[];
    for(let n=0;n<4;n++){
     const button=section.getByTestId("journey-role-"+n);
     await button.click();
     assert.equal(await button.getAttribute("aria-pressed"),"true");
     results.push(await section.innerText());
    }
    assert.equal(new Set(results).size,4,"all four stages expose distinct visible content");
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    console.log("PASS journey",locale,edition,width);
   }finally{await page.close()}
  }
 }
 for(const [width,height] of [[1440,950],[390,844]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:"no-preference"});
  try{
   await page.goto(site+"/fr",{waitUntil:"domcontentloaded"});
   await page.evaluate(()=>document.fonts.ready);
   const section=page.getByTestId("diagnostic-closing");
   await section.scrollIntoViewIfNeeded();
   await page.waitForFunction(()=>document.querySelector('[data-testid="diagnostic-closing"]')?.dataset.closeAmbient==="playing");
   const mark=()=>section.locator("[data-close-signal]").first().evaluate(el=>[el.getAttribute("cx"),el.getAttribute("cy")].join(","));
   const field=()=>section.locator("[data-close-ambient]").first().evaluate(el=>getComputedStyle(el).transform);
   const a=await mark(),f=await field();
   await page.waitForTimeout(1000);
   assert.notEqual(await mark(),a,"signal moves independently of scrolling");
   assert.notEqual(await field(),f,"ambient background moves independently of scrolling");
   await page.screenshot({path:output+"/closing-"+width+"-a.png"});
   await page.waitForTimeout(1400);
   await page.screenshot({path:output+"/closing-"+width+"-b.png"});
   assert.equal(await section.getByTestId("diagnostic-closing-cta").getAttribute("href"),"/fr/demonstration");
   await page.emulateMedia({reducedMotion:"reduce"});await page.waitForTimeout(300);
   const staticA=await mark();
   await page.waitForTimeout(500);
   assert.equal(await mark(),staticA,"reduced motion stops moving signals");
   await page.emulateMedia({reducedMotion:"no-preference"});
   await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));
   await page.waitForFunction(()=>document.querySelector('[data-testid="diagnostic-closing"]')?.dataset.closeAmbient==="paused");
   const school=page.locator("[data-testimonial-scroll]");
   await school.scrollIntoViewIfNeeded();
   assert.match((await school.innerText()).replace(/\s+/g," "),/École Spéciale du Bâtiment et des Travaux Publics/);
   const logo=school.locator('img[src*="esbtp.png"]');
   assert.equal(await logo.count(),1);
   await logo.evaluate(img=>img.decode());
   assert.ok(await logo.evaluate(img=>img.naturalWidth>0),"authentic school logo loads");
   await school.locator("[data-testimonial-photo] img").evaluate(img=>img.decode());
   await page.waitForTimeout(1100);
   await page.screenshot({path:output+"/temoignage-"+width+".png"});
   console.log("PASS closing and testimonial",width);
  }finally{await page.close()}
 }
 for(const [locale,width,height] of [["fr",1440,950],["en",390,844]]){
  const page=await browser.newPage({viewport:{width,height},colorScheme:"light",reducedMotion:"reduce"});
  try{
   await page.goto(site+"/"+locale+"/nanan",{waitUntil:"domcontentloaded"});
   await page.evaluate(()=>document.fonts.ready);
   const main=page.getByTestId("nanan-page");
   const response=page.getByTestId("nanan-role-response");
   const current=()=>Promise.all([main.evaluate(el=>getComputedStyle(el).backgroundColor),response.evaluate(el=>getComputedStyle(el).backgroundColor)]);
   assert.ok(await main.locator('svg rect[x="2.5"][y="3"][width="19"][height="18"][rx="8"]').count()>0,"source Nanan smiling-face mark rendered");
   const light=await current();
   await page.screenshot({path:output+"/"+locale+"-nanan-"+width+"-light.png"});
   await page.emulateMedia({colorScheme:"dark"});
   await page.waitForFunction(()=>document.documentElement.classList.contains("dark"));
   const dark=await current();
   assert.notEqual(dark[0],light[0],"Nanan page adapts to dark theme");
   assert.notEqual(dark[1],light[1],"interactive Nanan response adapts to dark theme");
   await page.screenshot({path:output+"/"+locale+"-nanan-"+width+"-dark.png"});
   await page.emulateMedia({colorScheme:"light"});
   await page.waitForFunction(()=>!document.documentElement.classList.contains("dark"));
   assert.deepEqual(await current(),light,"theme reverses without reload");
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   console.log("PASS Nanan light/dark",locale,width);
  }finally{await page.close()}
 }
}finally{await browser.close()}
