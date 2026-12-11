import {chromium} from "playwright-core";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
await mkdir("audit-outils",{recursive:true});
const browser=await chromium.launch({args:["--no-sandbox"]});
try{for(const locale of ["fr","en"]){for(const key of ["recettes","charge-administrative"]){for(const width of [320,390,768,1440]){
 const id=locale+"-"+key+"-"+width;
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 try{
  await page.goto(site+"/"+locale,{waitUntil:"domcontentloaded"});
  await page.locator('main a[href$="/outils/'+key+'"]').first().click();
  await page.waitForURL("**/"+locale+"/outils/"+key);
  assert.equal(await page.locator("h1").count(),1);
  await page.waitForFunction(({locale,key})=>{const links=[...document.querySelectorAll("link[rel=canonical]")];return links.length===1&&links[0].href.endsWith("/"+locale+"/outils/"+key)},{locale,key});
  const output=i=>page.getByTestId("tool-output-"+i).getAttribute("data-value");
  const input=i=>page.getByTestId("tool-input-"+i);
  assert.equal(await output(0),key==="recettes"?"175000000":"450");
  assert.equal(await output(1),key==="recettes"?"131250000":"112.5");
  assert.equal(await page.locator(".ph-no-capture").getByTestId("tool-input-0").count(),1);
  await input(0).fill("0");assert.equal(await page.getByTestId("tool-output-0").count(),0);
  assert.equal(await input(0).getAttribute("aria-invalid"),"true");
  await input(0).fill("");assert.equal(await page.getByTestId("tool-output-0").count(),0);
  await input(0).fill("2");
  if(key==="recettes"){await input(1).fill("1000");await input(2).fill("90");await input(3).fill("80");assert.equal(await output(4),"-200");}
  else{await input(1).fill("60");await input(2).fill("5");await input(3).fill("40");await input(4).fill("100");assert.equal(await output(2),"0");}
  await page.getByTestId("tool-reset").click();
  assert.equal(await output(0),key==="recettes"?"175000000":"450");
  await page.evaluate(()=>document.fonts.ready);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+" overflow");
  await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
  await page.screenshot({path:"audit-outils/"+id+".png",fullPage:true,animations:"disabled"});
  await page.getByTestId("tool-contact").click();await page.locator("dialog[open]").waitFor({state:"visible"});await page.keyboard.press("Escape");await page.locator("dialog[open]").waitFor({state:"hidden"});
  assert.equal(errors.length,0,errors.join("; "));console.log("PASS outils",id);
 }finally{await page.close()}
}}}}finally{await browser.close()}
