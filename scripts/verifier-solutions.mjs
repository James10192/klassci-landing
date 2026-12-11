import {chromium} from "playwright-core";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
await mkdir("audit-solutions",{recursive:true});
const browser=await chromium.launch({args:["--no-sandbox"]});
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
     await page.getByTestId("solution-hero-image").waitFor({state:"visible"});
     await page.waitForFunction(()=>{const img=document.querySelector("[data-testid=solution-hero-image]");return img?.complete && img.naturalWidth>0});
     await page.evaluate(()=>document.fonts.ready);
     await page.getByTestId("solution-demo").click();
     await page.locator("dialog[open]").waitFor({state:"visible"});
     await page.keyboard.press("Escape");
     await page.locator("dialog[open]").waitFor({state:"hidden"});
     assert.equal(errors.length,0,errors.join("; "));
     await page.screenshot({path:"audit-solutions/"+id+".png",fullPage:true,animations:"disabled"});
     console.log("PASS",id);
    }finally{await page.close()}
   }
  }
 }
}finally{await browser.close()}
