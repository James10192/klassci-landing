import {chromium} from "playwright-core";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
await mkdir("audit-demonstration",{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
try{for(const locale of ["fr","en"]){for(const width of [320,390,768,1440]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
 try{await page.goto(site+"/"+locale,{waitUntil:"domcontentloaded"});await page.waitForFunction(()=>document.querySelector('nav[aria-label="Principale"]')?.dataset.navigationReady==="true");await page.evaluate(()=>{window.__klassciSoftNav="same-document"});await page.locator('main a[href$="/demonstration"]').first().click();await page.waitForURL("**/"+locale+"/demonstration");assert.equal(await page.evaluate(()=>window.__klassciSoftNav),"same-document","same-locale navigation must not reload the document");
 assert.equal(await page.locator("h1").count(),1);assert.match(await page.locator("main").innerText(),locale==="fr"?/diagnostic gratuit/i:/free consultation/i);assert.equal(await page.getByTestId("demo-unavailable").count(),1);assert.equal(await page.locator("main form").count(),0);
 assert.ok(await page.locator('main a[href^="mailto:"]').isVisible());assert.ok(await page.locator('main a[href$="/inscription"]').isVisible());
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:"audit-demonstration/"+locale+"-"+width+".png",fullPage:true,animations:"disabled"});
 console.log("PASS demo disabled",locale,width);
 }finally{await page.close()}
}}}finally{await browser.close()}
const unavailable=await fetch(site+"/api/acquisition/leads",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});assert.equal(unavailable.status,503);
