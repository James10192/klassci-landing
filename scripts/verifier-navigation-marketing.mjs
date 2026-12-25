
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
await mkdir("audit-navigation",{recursive:true});
try{
 for(const locale of ["fr","en"]){
  for(const route of ["","/universite","/grande-ecole","/college","/lms","/securite"]){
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
      for(const [group,links] of [["produits",["/universite","/grande-ecole","/college","/lms"]],["solutions",["/solutions/finance","/solutions/scolarite","/solutions/gouvernance"]],["ressources",["/docs","/blog","/demonstration","/diagnostic","/outils/recettes","/outils/charge-administrative"]],["entreprise",["/securite"]]]){
       const trigger=nav.locator("button[data-menu-groupe="+group+"]");
       await trigger.click();
       for(const link of links) assert.ok(await nav.locator('a[href$="'+link+'"]').first().isVisible(),id+" "+link);
       if(group==="produits") await page.screenshot({path:"audit-navigation/"+id+".png",animations:"disabled"});
       await page.keyboard.press("Escape");
       assert.equal(await trigger.getAttribute("aria-expanded"),"false");
      }
      assert.ok(await nav.locator('a[href$="/inscription"]').isVisible());
     }else{
      const toggle=nav.locator("button[aria-expanded]:not([data-menu-groupe])");
      await toggle.click();
      const menu=page.locator('[role="dialog"][aria-modal=true]');
      await menu.waitFor({state:"visible"});
      for(const link of ["/universite","/grande-ecole","/college","/lms","/docs","/blog","/demonstration","/diagnostic","/outils/recettes","/outils/charge-administrative","/securite","/inscription","/solutions/finance","/solutions/scolarite","/solutions/gouvernance"]){
       assert.ok(await menu.locator('a[href$="'+link+'"]').first().isVisible(),id+" "+link);
      }
      await page.screenshot({path:"audit-navigation/"+id+".png",animations:"disabled"});
      await toggle.click();
      await menu.waitFor({state:"hidden"});
     }
     const overflow=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll("body *")].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1}).slice(0,12).map(e=>({tag:e.tagName,className:String(e.className).slice(0,120),right:e.getBoundingClientRect().right}))}));
     assert.ok(overflow.scroll<=overflow.width,id+" overflow "+JSON.stringify(overflow));
     console.log("PASS",id);
    }finally{await page.close()}
   }
  }
 }
}finally{await browser.close()}
