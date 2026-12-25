import {chromium} from "playwright-core";
import assert from "node:assert/strict";
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
try{
 for(const [locale,width,height] of [["fr",1440,900],["en",390,844]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:"no-preference"});const errors=[],writes=[];
  page.on("pageerror",error=>errors.push(error.message));
  page.on("request",r=>{if(r.method()==="POST"&&r.url().startsWith(site+"/api/"))writes.push(r.url())});
  try{
   await page.goto(site+"/"+locale+"/nanan");
   await page.waitForFunction(()=>document.querySelector("main")?.dataset.gsapReady==="true");
   const response=page.getByTestId("nanan-role-response");
   const bodies=[];
   for(const role of ["direction","scolarite","finance"]){
    const button=page.getByTestId("nanan-role-"+role);
    await button.click();
    assert.equal(await button.getAttribute("aria-pressed"),"true");
    bodies.push(await response.innerText());
   }
   assert.equal(new Set(bodies).size,3,"distinct role examples");
   const trigger=page.getByTestId("nanan-proof-open");
   await trigger.click();const dialog=page.getByTestId("nanan-proof-dialog");
   await dialog.waitFor({state:"visible"});
   await dialog.locator("img").evaluate(img=>img.decode());
   await page.keyboard.press("Escape");await dialog.waitFor({state:"hidden"});
   assert.equal(await trigger.evaluate(el=>el===document.activeElement),true);
   await page.getByTestId("nanan-approval-preview").click();
   await page.getByTestId("nanan-approval-approve").click();
   assert.equal(await page.getByTestId("nanan-approval-approve").count(),0);
   assert.deepEqual(writes,[],"illustrative approval must not write any API data");
   const cta=page.getByTestId("diagnostic-closing"),orbit=cta.locator("[data-close-orbit]");
   const at=await cta.evaluate(el=>el.getBoundingClientRect().top+scrollY);
   await page.evaluate(y=>scrollTo({top:y-innerHeight*.98,behavior:"instant"}),at);await page.waitForTimeout(850);
   const before=await orbit.evaluate(el=>getComputedStyle(el).transform);
   await page.evaluate(y=>scrollTo({top:y-innerHeight*.20,behavior:"instant"}),at);await page.waitForTimeout(850);
   assert.notEqual(await orbit.evaluate(el=>getComputedStyle(el).transform),before,"animated shared closing actually responds to scroll");
   await page.emulateMedia({reducedMotion:"reduce"});await page.waitForTimeout(450);
   assert.equal(await orbit.evaluate(el=>getComputedStyle(el).transform),"none");
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.equal(errors.length,0,errors.join("; "));
   console.log("PASS Nanan",locale,width,"three roles, native proof, simulated approval only, scroll and reduced-motion");
  }finally{await page.close()}
 }
}finally{await browser.close()}
