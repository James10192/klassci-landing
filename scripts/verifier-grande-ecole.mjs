import {chromium} from "playwright-core";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
await mkdir("audit-grande-ecole",{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
try{
 for(const locale of ["fr","en"]){
  for(const width of [320,390,768,1440]){
   const id=locale+"-"+width;
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
   const errors=[];page.on("pageerror",e=>errors.push(e.message));
   try{
    await page.goto(site+"/"+locale,{waitUntil:"domcontentloaded"});
    const entry=page.locator('main a[href$="/grande-ecole"]').first();
    await entry.click();
    await page.waitForURL("**/"+locale+"/grande-ecole");
    assert.equal(await page.locator("h1").count(),1);
    // Verify the real link navigation. Require exactly one canonical and
    // the correct alternate, never just a match among duplicate tags.
    await page.waitForFunction(({locale})=>{const canon=[...document.querySelectorAll("link[rel=canonical]")];const alternates=[...document.querySelectorAll("link[rel=alternate][hreflang=en]")];return canon.length===1&&canon[0].href.endsWith("/"+locale+"/grande-ecole")&&alternates.length===1&&alternates[0].href.endsWith("/en/grande-ecole")},{locale});
    assert.equal(await page.locator("link[rel=canonical]").count(),1);
    const illustration=page.getByTestId("grande-ecole-illustration");assert.ok(await illustration.isVisible());assert.equal(await illustration.locator("img").count(),0,"real proof is only mounted after opening");await page.getByTestId("hero-story-proof-open-finance").click();const dialog=page.getByTestId("hero-story-proof-dialog-finance");await dialog.waitFor({state:"visible"});await dialog.locator("img").evaluate(img=>img.decode());await page.keyboard.press("Escape");await dialog.waitFor({state:"hidden"});
    await page.evaluate(()=>document.fonts.ready);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+" overflow");
    assert.equal(await page.getByTestId("grande-ecole-demo").getAttribute("href"),"/"+locale+"/demonstration");
    await page.screenshot({path:"audit-grande-ecole/"+id+".png",fullPage:true,animations:"disabled"});
    const university=page.locator('main a[href$="/universite"]').first();
    await university.click();await page.waitForURL("**/"+locale+"/universite");
    await page.locator('main a[href$="/grande-ecole"]').first().waitFor({state:"visible"});
    await page.waitForFunction(({locale})=>{const canon=[...document.querySelectorAll("link[rel=canonical]")];return canon.length===1&&canon[0].href.endsWith("/"+locale+"/universite")},{locale});
    assert.equal(errors.length,0,errors.join("; "));
    console.log("PASS",id);
   }finally{await page.close()}
  }
 }
}finally{await browser.close()}
