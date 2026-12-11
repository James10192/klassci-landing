import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
const site = process.env.SITE_URL || "http://127.0.0.1:3100";
await mkdir("audit-accueil",{recursive:true});
const browser=await chromium.launch({args:["--no-sandbox"]});
try {
 for(const locale of ["fr","en"]){
  for(const [name,width,height] of [["desktop",1440,900],["tablet",768,1024],["mobile",390,844],["small",320,700]]){
   const page=await browser.newPage({viewport:{width,height},reducedMotion:"reduce"});
   const errors=[];page.on("pageerror",e=>errors.push(e.message));
   try{
    const response=await page.goto(site+"/"+locale,{waitUntil:"domcontentloaded"});
    assert.equal(response.status(),200);
    const hero=page.getByTestId("home-demo");
    await hero.waitFor({state:"visible"});
    await page.screenshot({path:"audit-accueil/"+locale+"-"+name+"-hero.png",animations:"disabled"});
    assert.equal(await page.locator("h1").count(),1);
    assert.ok(await page.locator("#benefices-kl").count());
    assert.ok(await page.locator('a[href="/'+locale+'/inscription"]').count());
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"horizontal overflow");
    const navAction=page.locator("nav button").filter({hasText:locale==="fr"?"Démo":"Demo"});
    assert.ok(await navAction.first().isVisible(),"demo nav CTA hidden");
    await hero.click();
    const dialog=page.locator("dialog[open]");
    await dialog.waitFor({state:"visible"});
    await page.screenshot({path:"audit-accueil/"+locale+"-"+name+"-dialog.png",animations:"disabled"});
    await page.keyboard.press("Escape");
    await dialog.waitFor({state:"hidden"});
    assert.equal(errors.length,0,errors.join("; "));
    await page.screenshot({path:"audit-accueil/"+locale+"-"+name+"-full.png",fullPage:true,animations:"disabled"});
    console.log("PASS",locale,name);
   }finally{await page.close()}
  }
 }
}finally{await browser.close()}
