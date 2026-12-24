import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
const site = process.env.SITE_URL || "http://127.0.0.1:3100";
await mkdir("audit-accueil",{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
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
    const navAction=page.locator("nav[aria-label=Principale] a").filter({hasText:locale==="fr"?"Démo":"Demo"});
    assert.ok(await navAction.first().isVisible(),"demo nav CTA hidden");
    const bento=page.getByTestId("hero-bento");
    assert.equal(await bento.locator("a").count(),4);
    for(const key of ["universite","grande-ecole","college","lms"]){
      const card=page.getByTestId("hero-bento-"+key);
      assert.equal(await card.getAttribute("href"),"/"+locale+"/"+key);
      assert.ok(await card.isVisible());
    }
    if(width===1440){
      const card=page.getByTestId("hero-bento-universite");
      const before=await card.boundingBox();
      await card.hover();
      const after=await card.boundingBox();
      assert.ok(after.width>before.width&&after.height>before.height,"hover expands the selected card");
      await page.mouse.move(0,0);
      await hero.focus();
      await card.focus();
      const focused=await card.boundingBox();
      assert.ok(focused.width>before.width,"keyboard focus expands card");
      await hero.focus();
    }
    assert.equal(await hero.getAttribute("href"),"/"+locale+"/demonstration");
    await hero.click();
    await page.waitForURL("**/"+locale+"/demonstration");
    assert.equal(await page.locator("main form").count(),0,"no qualification form");
    await page.screenshot({path:"audit-accueil/"+locale+"-"+name+"-demo.png",animations:"disabled"});
    await page.goto(site+"/"+locale,{waitUntil:"domcontentloaded"});
    assert.equal(errors.length,0,errors.join("; "));
    await page.screenshot({path:"audit-accueil/"+locale+"-"+name+"-full.png",fullPage:true,animations:"disabled"});
    console.log("PASS",locale,name);
   }finally{await page.close()}
  }
 }
}finally{await browser.close()}
