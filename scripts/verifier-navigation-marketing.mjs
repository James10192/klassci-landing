
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
await mkdir("audit-navigation",{recursive:true});
try{
 for(const locale of ["fr","en"]){
  for(const route of ["","/universite","/grande-ecole","/college","/lms","/nanan","/diagnostic","/demonstration","/outils/recettes","/outils/charge-administrative","/securite","/a-propos","/confidentialite","/mentions-legales",...(locale==="fr"?["/blog"]:[]),"/solutions/finance","/solutions/scolarite","/solutions/gouvernance"]){
   for(const [name,width,height] of [["desktop",1440,900],["mobile",390,844],["small",320,700]]){
    const page=await browser.newPage({viewport:{width,height},reducedMotion:"reduce"});
    const id=locale+"-"+(route.slice(1)||"home")+"-"+name;
    try{
     const response=await page.goto(site+"/"+locale+route,{waitUntil:"domcontentloaded"});
     assert.equal(response.status(),200);
     const nav=page.locator("nav[aria-label=Principale]");
     await nav.waitFor({state:"visible"});
     await page.waitForFunction(()=>document.querySelector('nav[aria-label="Principale"]')?.getAttribute("data-navigation-ready")==="true");
     if(name==="desktop"){
      for(const [group,links] of [["produits",["/universite","/grande-ecole","/college","/lms","/nanan"]],["solutions",["/solutions/finance","/solutions/scolarite","/solutions/gouvernance"]],["ressources",["/docs","/blog","/demonstration","/diagnostic","/outils/recettes","/outils/charge-administrative"]],["entreprise",["/securite"]]]){
       const trigger=nav.locator("button[data-menu-groupe="+group+"]");
       await trigger.click();
       for(const link of links) assert.ok(await nav.locator('a[href$="'+link+'"]').first().isVisible(),id+" "+link);
       if(group==="produits") await page.screenshot({path:"audit-navigation/"+id+".png",animations:"disabled"});
       await page.keyboard.press("Escape");
       assert.equal(await trigger.getAttribute("aria-expanded"),"false");
      }
      assert.ok(await nav.locator('a[href$="/inscription"]').isVisible());assert.ok(await nav.getByTestId("nav-diagnostic").isVisible());
     }else{
      const toggle=nav.locator("button[aria-expanded]:not([data-menu-groupe])");
      await toggle.click();
      const menu=page.locator('[role="dialog"][aria-modal=true]');
      await menu.waitFor({state:"visible"});
      for(const link of ["/universite","/grande-ecole","/college","/lms","/nanan","/docs","/blog","/demonstration","/diagnostic","/outils/recettes","/outils/charge-administrative","/securite","/inscription","/solutions/finance","/solutions/scolarite","/solutions/gouvernance"]){
       assert.ok(await menu.locator('a[href$="'+link+'"]').first().isVisible(),id+" "+link);
      }
      if(route)assert.ok(await menu.locator('a[aria-current="page"]').count()>0,id+" active route");
      await page.screenshot({path:"audit-navigation/"+id+".png",animations:"disabled"});
      await page.keyboard.press("Escape");
      await menu.waitFor({state:"hidden"});
      assert.equal(await toggle.evaluate(el=>document.activeElement===el),true,"mobile escape returns focus");
      await toggle.click();
      await menu.waitFor({state:"visible"});
      await toggle.click();
      await menu.waitFor({state:"hidden"});
      assert.equal(await page.evaluate(()=>document.body.style.overflow),"","menu restores document scroll");
     }
     const overflow=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll("body *")].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1}).slice(0,12).map(e=>({tag:e.tagName,className:String(e.className).slice(0,120),right:e.getBoundingClientRect().right}))}));
     assert.ok(overflow.scroll<=overflow.width,id+" overflow "+JSON.stringify(overflow));
     console.log("PASS",id);
    }finally{await page.close()}
   }
  }
 }
 // Real scroll and client-side route transitions (not just reduced-motion screenshots).
 const moving=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:"no-preference"});
 const errors=[];moving.on("pageerror",error=>errors.push(error.message));
 try{
  for(const route of ["/fr","/fr/universite","/fr/grande-ecole","/fr/college","/fr/lms","/fr/nanan","/en/solutions/finance"]){
   await moving.goto(site+route,{waitUntil:"domcontentloaded"});
   await moving.waitForFunction(()=>document.querySelector("main")?.dataset.gsapReady==="true");
   const progress=moving.getByTestId("home-scroll-progress");
   const start=await progress.evaluate(el=>getComputedStyle(el).transform);
   await moving.evaluate(()=>window.scrollTo(0,Math.floor(document.documentElement.scrollHeight*.45)));
   await moving.waitForTimeout(750);
   assert.notEqual(await progress.evaluate(el=>getComputedStyle(el).transform),start,route+" progress follows scroll");
   assert.ok(Math.abs((await moving.locator('nav[aria-label="Principale"]').boundingBox()).y)<1,route+" fixed navbar");
   assert.ok(await moving.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route+" overflow during animation");
   if(route!=="/fr"){assert.ok(await moving.locator("[data-gsap-scrub]").count(),route+" scroll scene exists");}
  }
  await moving.goto(site+"/fr",{waitUntil:"domcontentloaded"});
  await moving.waitForFunction(()=>document.querySelector("main")?.dataset.gsapReady==="true");
  const nav=moving.locator('nav[aria-label="Principale"]');
  await nav.locator('button[data-menu-groupe="produits"]').click();
  await moving.evaluate(()=>{window.__klassciSoftNav=42});await nav.locator('a[href$="/universite"]').click();
  await moving.waitForURL("**/fr/universite");assert.equal(await moving.evaluate(()=>window.__klassciSoftNav),42,"client transition must preserve window state");
  await moving.waitForFunction(()=>document.querySelector("main")?.dataset.gsapReady==="true");
  assert.equal(await nav.locator('button[data-menu-groupe="produits"]').getAttribute("aria-expanded"),"false");
  await moving.emulateMedia({reducedMotion:"reduce"});
  await moving.waitForFunction(()=>document.querySelector("main")?.dataset.gsapReady==="reduced");
  assert.equal(await moving.getByTestId("home-scroll-progress").isVisible(),false);
  assert.equal(errors.length,0,errors.join("; "));
  console.log("PASS GSAP marketing routes, navigation and live motion preference");
 }finally{await moving.close()}
}finally{await browser.close()}

// Nanan role examples, local validation, shared animated closing.
await import("./verifier-nanan.mjs");
