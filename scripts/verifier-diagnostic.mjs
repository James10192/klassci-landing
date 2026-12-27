import {chromium} from "playwright-core";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
await mkdir("audit-diagnostic",{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
try{for(const locale of ["fr","en"]){for(const width of [320,390,768,1440]){
 const id=locale+"-"+width;
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 try{
  const response=await page.goto(site+"/"+locale+"/diagnostic",{waitUntil:"domcontentloaded"});assert.equal(response.status(),200);
  assert.equal(await page.locator("h1").count(),1);
  assert.ok((await page.locator("link[rel=canonical]").getAttribute("href"))?.endsWith("/"+locale+"/diagnostic"));
  await page.evaluate(()=>document.fonts.ready);
  await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
  await page.screenshot({path:"audit-diagnostic/"+id+"-intro.png",fullPage:true,animations:"disabled"});
  assert.equal(await page.locator(".ph-no-capture").getByTestId("diagnostic-start").count(),1);
  await page.getByTestId("diagnostic-type-university").check();await page.getByTestId("diagnostic-start").click();
  assert.ok(await page.getByTestId("diagnostic-next").isDisabled());
  await page.getByTestId("diagnostic-answer-1").check();
  await page.getByTestId("diagnostic-next").click();
  await page.getByTestId("diagnostic-prev").click();
  assert.ok(await page.getByTestId("diagnostic-answer-1").isChecked());
  await page.getByTestId("diagnostic-answer-0").check();
  await page.getByTestId("diagnostic-next").click();
  for(let i=1;i<12;i++){await page.getByTestId("diagnostic-answer-0").check();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+" question "+i+" overflow");if(i===3){await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));await page.screenshot({path:"audit-diagnostic/"+id+"-question.png",fullPage:true,animations:"disabled"});}await page.getByTestId("diagnostic-next").click();}
  assert.equal(await page.getByTestId("diagnostic-score").innerText(),"0/100");
  assert.equal(await page.getByTestId("diagnostic-priorities").locator("article").count(),3);assert.equal(await page.getByTestId("diagnostic-roadmap").locator("article").count(),3);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
  await page.screenshot({path:"audit-diagnostic/"+id+"-result.png",fullPage:true,animations:"disabled"});
  assert.equal(await page.getByTestId("diagnostic-contact").getAttribute("href"),"/"+locale+"/demonstration");
  await page.getByTestId("diagnostic-reset").click();await page.getByTestId("diagnostic-type-university").check();await page.getByTestId("diagnostic-start").click();assert.ok(await page.getByTestId("diagnostic-next").isDisabled());
  assert.equal(errors.length,0,errors.join("; "));console.log("PASS diagnostic",id);
 }finally{await page.close()}
}}}finally{await browser.close()}
