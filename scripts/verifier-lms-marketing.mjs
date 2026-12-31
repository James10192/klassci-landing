import {chromium} from "playwright-core";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
await mkdir("audit-lms",{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
try{
 for(const locale of ["fr","en"]){
  for(const width of [320,390,768,1440]){
   const id=locale+"-"+width;
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
   const errors=[];page.on("pageerror",e=>errors.push(e.message));
   try{
    const response=await page.goto(site+"/"+locale+"/lms",{waitUntil:"domcontentloaded"});
    assert.equal(response.status(),200);
    assert.equal(await page.locator("h1").count(),1);
    assert.equal(await page.getByTestId("edukwe-logo").count(),1);
    assert.equal(await page.getByTestId("edukwe-logo").getAttribute("viewBox"),"0 0 676 168");
    assert.equal(await page.getByTestId("edukwe-logo").getAttribute("aria-label"),"EDUKWE");
    assert.doesNotMatch(await page.locator("body").innerText(),/wewr/i);
    assert.match(await page.title(),/EDUKWE/);
    assert.doesNotMatch(await page.title(),/wewr/i);
    assert.ok(await page.locator("[data-edukwe-mark]").count()>0);
    assert.doesNotMatch(await page.getByTestId("edukwe-page").innerText(),/en développement|in development|en préparation|product in development/i);
    await page.evaluate(()=>document.fonts.ready);
    for(const role of ["etablissement","centre","formateur","apprenant"]){
     const button=page.getByTestId("lms-role-"+role);
     await button.click();
     assert.equal(await button.getAttribute("aria-pressed"),"true");
     assert.equal(await page.locator('[data-testid^=lms-role-][aria-pressed=true]').count(),1);
     const mail=await page.getByTestId("lms-interest").getAttribute("href");
     assert.ok(mail?.startsWith("mailto:"));
     assert.ok(decodeURIComponent(mail).includes((await button.innerText()).trim()));
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+" "+role+" overflow");
    }
    await page.getByTestId("lms-start").click();
    assert.equal(await page.locator("progress").getAttribute("value"),"33");
    await page.getByTestId("lms-quiz").click();
    assert.equal(await page.locator("progress").getAttribute("value"),"66");
    await page.getByTestId("lms-answer-0").click();
    assert.equal(await page.getByTestId("lms-stage").getByRole("status").count(),1);
    await page.getByTestId("lms-answer-1").click();
    assert.equal(await page.locator("progress").getAttribute("value"),"100");
    await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
    await page.screenshot({path:"audit-lms/"+id+"-complete.png",fullPage:true,animations:"disabled"});
    await page.getByTestId("lms-reset").click();
    assert.equal(await page.locator("progress").getAttribute("value"),"0");
    await page.getByTestId("lms-role-formateur").click();
    await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
    await page.screenshot({path:"audit-lms/"+id+"-discovery.png",fullPage:true,animations:"disabled"});
    assert.equal(errors.length,0,errors.join("; "));
    console.log("PASS LMS",id);
   }finally{await page.close()}
  }
 }
 for(const [locale,width] of [["fr",1440],["en",390]]) {
   const page=await browser.newPage({viewport:{width,height:900},colorScheme:"light",reducedMotion:"reduce"});
   try {
    await page.goto(site+"/"+locale+"/lms",{waitUntil:"domcontentloaded"});const main=page.getByTestId("edukwe-page"),hero=page.getByTestId("edukwe-hero"),logo=page.getByTestId("edukwe-logo");
    await logo.waitFor({state:"visible"});
    assert.equal(await main.evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(248, 250, 255)");
    assert.equal(await hero.evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(32, 57, 201)");
    assert.equal(await logo.locator(".horizon-arch").evaluate(el=>getComputedStyle(el).fill),"rgb(218, 228, 255)");
    assert.equal(await page.getByTestId("edukwe-hero-cta").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(255, 193, 139)");
    await page.evaluate(()=>document.fonts.ready);
    assert.match(await hero.locator("h1").evaluate(el=>getComputedStyle(el).fontFamily),/Manrope/);
    assert.match(await hero.locator("p").first().evaluate(el=>getComputedStyle(el).fontFamily),/Montserrat/);
    assert.equal(await page.locator(".learn-whiteboard").evaluate(el=>getComputedStyle(el).backgroundImage),"none");
    assert.equal(await page.locator(".learn-whiteboard").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(23, 26, 48)");
    await page.emulateMedia({colorScheme:"dark"});
    await page.waitForFunction(()=>document.documentElement.classList.contains("dark"));
    assert.equal(await main.evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(23, 26, 48)");
    assert.equal(await logo.locator(".horizon-arch").evaluate(el=>getComputedStyle(el).fill),"rgb(218, 228, 255)");
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.screenshot({path:"audit-lms/"+locale+"-"+width+"-edukwe-dark.png"});
    await page.emulateMedia({colorScheme:"light"});
    await page.waitForFunction(()=>!document.documentElement.classList.contains("dark"));
    await page.screenshot({path:"audit-lms/"+locale+"-"+width+"-edukwe-light.png"});
    await page.goto(site+"/"+locale,{waitUntil:"domcontentloaded"});const home=page.getByTestId("home-learn");
    await home.scrollIntoViewIfNeeded();await page.evaluate(()=>document.fonts.ready);
    assert.equal(await home.getByTestId("edukwe-logo").count(),1);
    assert.doesNotMatch(await home.innerText(),/en développement|in development|en préparation/i);
    assert.ok((await page.getByTestId("hero-bento-lms").innerText()).includes("EDUKWE"));
    assert.doesNotMatch(await page.locator("body").innerText(),/wewr/i);
    assert.equal(await home.evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(32, 57, 201)");
    await page.emulateMedia({colorScheme:"dark"});
    await page.waitForFunction(()=>document.documentElement.classList.contains("dark"));
    assert.equal(await home.evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(32, 57, 201)");
    assert.equal(await home.getByTestId("edukwe-logo").locator(".horizon-arch").evaluate(el=>getComputedStyle(el).fill),"rgb(218, 228, 255)");
    assert.equal(await home.locator(".edukwe-cta").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(255, 193, 139)");
    await page.screenshot({path:"audit-lms/"+locale+"-"+width+"-edukwe-home-dark.png"});
    await page.emulateMedia({colorScheme:"light"});
    await page.waitForFunction(()=>!document.documentElement.classList.contains("dark"));
    const og=await page.request.get(site+"/"+locale+"/lms/opengraph-image");
    assert.equal(og.status(),200);
    assert.match(og.headers()["content-type"],/image\/png/);
    await page.screenshot({path:"audit-lms/"+locale+"-"+width+"-edukwe-home.png"});
    console.log("PASS EDUKWE identity",locale,width);
   }finally{await page.close()}
 }
}finally{await browser.close()}
