import {chromium} from "playwright-core";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
await mkdir("audit-lms",{recursive:true});
const browser=await chromium.launch({args:["--no-sandbox"]});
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
}finally{await browser.close()}
