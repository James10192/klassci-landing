import {chromium} from "playwright-core";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
await mkdir("audit-solutions",{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
try{
 for(const locale of ["fr","en"]){
  for(const key of ["finance","scolarite","gouvernance"]){
   for(const width of [320,390,768,1440]){
    const id=locale+"-"+key+"-"+width;
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
    const errors=[];page.on("pageerror",e=>errors.push(e.message));
    try{
     const response=await page.goto(site+"/"+locale+"/solutions/"+key,{waitUntil:"domcontentloaded"});
     assert.equal(response.status(),200);
     assert.equal(await page.locator("h1").count(),1);
     const canonical=await page.locator("link[rel=canonical]").getAttribute("href");
     assert.ok(canonical?.endsWith("/"+locale+"/solutions/"+key));
     assert.equal(await page.locator('link[rel=alternate][hreflang=en]').count(),1);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+" overflow");
     const hero=page.getByTestId("solution-hero-image");
     await hero.getByTestId("illustrative-proof").waitFor({state:"visible"});
     assert.equal(await hero.locator("img[src*='/img/proofs/']").count(),0,"no exposed real capture");
     const opener=hero.getByTestId("hero-story-proof-open-"+key);
     await opener.click();
     const dialog=hero.getByTestId("hero-story-proof-dialog-"+key);
     await dialog.waitFor({state:"visible"});
     await page.waitForFunction(()=>{const img=document.querySelector("dialog[open] img");return img?.complete && img.naturalWidth>0});
     assert.ok((await dialog.locator("img").getAttribute("src"))?.includes("/img/proofs/"),"anonymised product capture on request");
     await page.keyboard.press("Escape");
     await dialog.waitFor({state:"hidden"});
     await dialog.locator("img").waitFor({state:"detached"});
     assert.equal(await hero.locator("img[src*='/img/proofs/']").count(),0,"capture unmounted when closed");
     await page.evaluate(()=>window.scrollTo(0,0));
     await page.evaluate(()=>document.fonts.ready);
     assert.equal(await page.getByTestId("solution-demo").getAttribute("href"),"/"+locale+"/demonstration");
     assert.equal(errors.length,0,errors.join("; "));
     await page.screenshot({path:"audit-solutions/"+id+".png",fullPage:true,animations:"disabled"});
     console.log("PASS",id);
    }finally{await page.close()}
   }
  }
 }
}finally{await browser.close()}
